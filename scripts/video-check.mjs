// Teste de comportamento dos vídeos de prévia dos combos no Chrome real (headless). Rodar com o site no ar:
//   node scripts/video-check.mjs http://localhost:3002   (use 'npm run build' + 'npx next start -p 3002')
// Confere: nada baixa no topo, só metadados perto da tela, play, pausa dos outros, pausa ao sair da tela, teclado e fallback.
import { spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { setTimeout as sleep } from "node:timers/promises";

const BASE = process.argv[2];
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 9700 + Math.floor(Math.random() * 200);
const chrome = spawn(CHROME, [`--remote-debugging-port=${PORT}`, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--autoplay-policy=no-user-gesture-required", `--user-data-dir=${mkdtempSync(tmpdir() + "/vc-")}`, "about:blank"], { stdio: "ignore" });

const results = [];
const check = (nome, ok, extra = "") => {
  results.push(ok);
  console.log(`${ok ? "PASSOU" : "FALHOU"}  ${nome}${extra ? "  → " + extra : ""}`);
};

async function json(path) {
  for (let i = 0; i < 40; i++) {
    try {
      return await (await fetch(`http://127.0.0.1:${PORT}${path}`)).json();
    } catch {
      await sleep(250);
    }
  }
  throw new Error("Chrome não respondeu");
}

function cdp(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let id = 0;
  const pending = new Map();
  const listeners = [];
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) {
      pending.get(m.id)(m);
      pending.delete(m.id);
    } else if (m.method) listeners.forEach((l) => l(m));
  };
  const ready = new Promise((r) => (ws.onopen = r));
  const send = (method, params = {}) =>
    new Promise((res, rej) => {
      const i = ++id;
      pending.set(i, (m) => (m.error ? rej(new Error(m.error.message)) : res(m.result)));
      ws.send(JSON.stringify({ id: i, method, params }));
    });
  return { ready, send, on: (l) => listeners.push(l), close: () => ws.close() };
}

try {
  await json("/json/version");
  const page = (await json("/json/list")).find((t) => t.type === "page");
  const c = cdp(page.webSocketDebuggerUrl);
  await c.ready;
  await c.send("Page.enable");
  await c.send("Network.enable");
  await c.send("Emulation.setDeviceMetricsOverride", { width: 1366, height: 768, deviceScaleFactor: 1, mobile: false });

  // rede: bytes dos mp4
  const mp4 = new Map(); // requestId -> {url, bytes}
  c.on((m) => {
    if (m.method === "Network.requestWillBeSent" && /\.mp4/.test(m.params.request.url)) mp4.set(m.params.requestId, { url: m.params.request.url, bytes: 0 });
    if (m.method === "Network.dataReceived" && mp4.has(m.params.requestId)) mp4.get(m.params.requestId).bytes += m.params.dataLength;
  });
  const ev = async (expression, gesture = false) => (await c.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true, userGesture: gesture })).result.value;
  const totalBytes = () => [...mp4.values()].reduce((a, b) => a + b.bytes, 0);
  const state = (id) => ev(`(()=>{const v=document.querySelector('#previa-${id} video');return v?{paused:v.paused,t:v.currentTime,rs:v.readyState,preload:v.preload,controls:v.controls}:null})()`);
  const scrollTo = (id) => ev(`document.querySelector('#previa-${id}').scrollIntoView({block:'center'})`);

  await c.send("Page.navigate", { url: BASE + "/" });
  await sleep(4000);

  // 1) carregamento lento: no topo da página nenhum mp4 é baixado
  check("topo da página: nenhum vídeo foi baixado ainda", mp4.size === 0 && totalBytes() === 0, `${mp4.size} pedidos`);
  const poster = await ev(`(()=>{const v=document.querySelector('#previa-simples video');return v.getAttribute('poster')})()`);
  check("a capa (poster) está configurada", poster === "/videos/combo-simples.jpg");

  // 2) perto da tela: só metadados (muito menos que o arquivo de ~4 MB)
  await scrollTo("simples");
  await sleep(3500);
  const near = await state("simples");
  check("perto da tela: metadados carregados, mas o vídeo inteiro NÃO", near && near.rs >= 1 && totalBytes() < 1024 * 1024, `readyState ${near?.rs}, ${Math.round(totalBytes() / 1024)} KB baixados`);
  check("antes do play: não está tocando e o botão de play grande aparece", near && near.paused === true && (await ev(`!!document.querySelector('#previa-simples .cv-play')`)));

  // 3) clicar no play toca e mostra os controles
  await ev(`document.querySelector('#previa-simples .cv-play').click()`, true);
  await sleep(2500);
  const playing = await state("simples");
  check("clicar no play: o vídeo toca (tempo avança) e o botão grande some", playing && playing.paused === false && playing.t > 0.5 && !(await ev(`!!document.querySelector('#previa-simples .cv-play')`)), `t=${playing?.t?.toFixed(1)}s`);
  check("vídeo tem controles e aria-label", playing && playing.controls === true && (await ev(`document.querySelector('#previa-simples video').getAttribute('aria-label')`)) === "Prévia do combo Simples");

  // 4) tocar outro pausa o primeiro
  await scrollTo("community");
  await sleep(2500);
  // o primeiro já pode ter pausado por sair da tela; garante o teste da regra "tocar um pausa os outros"
  await ev(`document.querySelector('#previa-simples video').play().catch(()=>{})`, true);
  await ev(`document.querySelector('#previa-community .cv-play').click()`, true);
  await sleep(2500);
  const a = await state("simples");
  const b = await state("community");
  check("ao tocar o Community, o Simples pausa", a.paused === true && b.paused === false, `simples.paused=${a.paused} community.paused=${b.paused}`);

  // 5) saiu da tela: pausa
  await ev(`window.scrollTo(0,0)`);
  await sleep(2500);
  const b2 = await state("community");
  check("saiu da tela: o vídeo pausa sozinho", b2.paused === true);

  // 6) teclado: foca o botão de play e aperta Enter
  await scrollTo("dayz");
  await sleep(2500);
  const kb = await ev(`(()=>{const b=document.querySelector('#previa-dayz .cv-play');b.focus();return {focused:document.activeElement===b,label:b.getAttribute('aria-label'),tag:b.tagName}})()`);
  check("botão de play é um <button> focável com aria-label", kb.focused && kb.tag === "BUTTON" && /Reproduzir a prévia do combo DayZ/.test(kb.label), JSON.stringify(kb));
  await c.send("Input.dispatchKeyEvent", { type: "keyDown", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13, text: "\r" });
  await c.send("Input.dispatchKeyEvent", { type: "keyUp", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13 });
  await sleep(2500);
  const d = await state("dayz");
  check("Enter no botão de play toca o vídeo (acessível pelo teclado)", d.paused === false, `paused=${d.paused}`);

  // 7) só 1 toca por vez
  const playingNow = await ev(`[...document.querySelectorAll('video')].filter(v=>!v.paused).length`);
  check("no máximo 1 vídeo tocando por vez", playingNow <= 1, `${playingNow} tocando`);

  // 8) falha de carregamento: bloqueia um mp4 e confere o fallback (só a capa, layout intacto)
  await c.send("Fetch.enable", { patterns: [{ urlPattern: "*combo-server-games.mp4*" }] });
  c.on(async (m) => {
    if (m.method === "Fetch.requestPaused") await c.send("Fetch.failRequest", { requestId: m.params.requestId, errorReason: "Failed" }).catch(() => {});
  });
  await c.send("Page.navigate", { url: BASE + "/" });
  await sleep(4000);
  const before = await ev(`(()=>{const r=document.querySelector('#previa-server-games .cv').getBoundingClientRect();return {w:r.width,h:r.height}})()`);
  await scrollTo("server-games");
  await sleep(3000);
  // clicar no play dispara o carregamento, que falha
  await ev(`(document.querySelector('#previa-server-games .cv-play')||{click(){}}).click()`, true);
  await sleep(3000);
  const f = await ev(`(()=>{const cv=document.querySelector('#previa-server-games .cv');const r=cv.getBoundingClientRect();return {failed:cv.classList.contains('cv--failed'),video:!!cv.querySelector('video'),play:!!cv.querySelector('.cv-play'),img:!!cv.querySelector('img'),w:r.width,h:r.height,label:cv.getAttribute('aria-label')}})()`);
  check("vídeo que falha: mostra só a capa, sem play e sem <video>", f.failed && !f.video && !f.play && f.img, JSON.stringify(f));
  check("vídeo que falha: o quadro mantém o mesmo tamanho (layout não quebra)", Math.abs(f.w - before.w) < 2 && Math.abs(f.h - before.h) < 2, `antes ${Math.round(before.w)}x${Math.round(before.h)} depois ${Math.round(f.w)}x${Math.round(f.h)}`);
  const hs = await ev(`document.documentElement.scrollWidth > innerWidth`);
  check("vídeo que falha: sem rolagem horizontal", hs === false);

  // 9) "Tentar de novo": tira o bloqueio, clica no botão do quadro com falha e o vídeo passa a tocar
  await c.send("Fetch.disable");
  const hasRetry = await ev(`!!document.querySelector('#previa-server-games .cv-fail button')`);
  const hasLink = await ev(`(document.querySelector('#previa-server-games .cv-fail a')||{}).getAttribute?.('href')`);
  check("vídeo que falha: mostra 'Tentar de novo' e um link direto para o arquivo", hasRetry === true && hasLink === "/videos/combo-server-games.mp4", `link ${hasLink}`);
  await ev(`document.querySelector('#previa-server-games .cv-fail button').click()`, true);
  await sleep(1500);
  await ev(`document.querySelector('#previa-server-games .cv-play').click()`, true);
  await sleep(3500);
  const rt = await state("server-games");
  check("depois do 'Tentar de novo' o vídeo toca (tempo avança)", rt && rt.paused === false && rt.t > 0.5, `t=${rt?.t?.toFixed(1)}s`);
  await ev(`document.querySelectorAll('video').forEach(v=>v.pause())`);

  // 10) o botão de play volta quando o vídeo é pausado por fora (outro vídeo começou)
  await scrollTo("simples");
  await sleep(2500);
  await ev(`document.querySelector('#previa-simples .cv-play').click()`, true);
  await sleep(2500);
  await ev(`document.querySelector('#previa-community video').play().catch(()=>{})`, true);
  await sleep(1500);
  const back = await ev(`(()=>({paused:document.querySelector('#previa-simples video').paused,play:!!document.querySelector('#previa-simples .cv-play')}))()`);
  check("pausado por outro vídeo: o botão de play volta no primeiro", back.paused === true && back.play === true, JSON.stringify(back));
  await ev(`document.querySelectorAll('video').forEach(v=>v.pause())`);

  // 11) rede lenta: depois do clique aparece o indicador de carregamento (nunca fica só a capa parada) e então toca
  await c.send("Network.setCacheDisabled", { cacheDisabled: true }); // sem cache: o vídeo precisa baixar de verdade
  await c.send("Page.navigate", { url: BASE + "/" });
  await sleep(4000);
  await c.send("Network.emulateNetworkConditions", { offline: false, latency: 2500, downloadThroughput: 200 * 1024, uploadThroughput: 200 * 1024 });
  await scrollTo("dayz");
  await sleep(1500);
  await ev(`document.querySelector('#previa-dayz .cv-play').click()`, true);
  await sleep(700);
  const slow = await ev(`(()=>({spinner:!!document.querySelector('#previa-dayz .cv-loading'),play:!!document.querySelector('#previa-dayz .cv-play'),paused:document.querySelector('#previa-dayz video').paused}))()`);
  check("rede lenta: logo após o clique aparece o indicador de carregamento e some o botão", slow.spinner === true && slow.play === false, JSON.stringify(slow));
  await c.send("Network.emulateNetworkConditions", { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  await sleep(9000);
  const slowEnd = await state("dayz");
  check("rede lenta: quando os dados chegam, o vídeo toca", slowEnd && slowEnd.paused === false && slowEnd.t > 0.3 && (await ev(`!document.querySelector('#previa-dayz .cv-loading')`)), `t=${slowEnd?.t?.toFixed(1)}s`);
  c.close();
} finally {
  chrome.kill();
}
const falhas = results.filter((x) => !x).length;
console.log(`\n${results.length - falhas}/${results.length} verificações passaram.`);
process.exit(falhas ? 1 : 0);
