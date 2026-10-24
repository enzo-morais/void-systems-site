// Mede, no Chrome real, se a cena fica "sticky" (grudada em ~100px do topo) enquanto o texto rola ao lado.
import { spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { setTimeout as sleep } from "node:timers/promises";
const BASE = process.argv[2];
const W = Number(process.argv[3] || 1920), H = Number(process.argv[4] || 1080);
const PORT = 9300 + Math.floor(Math.random() * 300);
const chrome = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", [`--remote-debugging-port=${PORT}`, "--headless=new", "--disable-gpu", "--hide-scrollbars", `--user-data-dir=${mkdtempSync(tmpdir() + "/sc-")}`, "about:blank"], { stdio: "ignore" });
const json = async (p) => { for (let i = 0; i < 40; i++) { try { return await (await fetch(`http://127.0.0.1:${PORT}${p}`)).json(); } catch { await sleep(250); } } throw new Error("sem Chrome"); };
try {
  await json("/json/version");
  const page = (await json("/json/list")).find((t) => t.type === "page");
  const ws = new WebSocket(page.webSocketDebuggerUrl); let id = 0; const pend = new Map();
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } };
  await new Promise((r) => (ws.onopen = r));
  const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pend.set(i, (m) => (m.error ? rej(new Error(m.error.message)) : res(m.result))); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (expression) => (await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true })).result.value;
  await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: BASE + "/" });
  await sleep(4000);
  // posiciona a página com o topo do bloco do Simples a 10px do topo da janela e mede a cena em 4 posições de rolagem
  const base = await ev(`(()=>{const s=document.querySelector('#combo-simples');return s.getBoundingClientRect().top+scrollY})()`);
  const rows = [];
  for (const off of [0, 60, 120, 200, 320]) {
    await ev(`window.scrollTo(0, ${base} - 10 + ${off})`);
    await sleep(500);
    rows.push(await ev(`(()=>{const sc=document.querySelector('#combo-simples .sp-scene').getBoundingClientRect();const tx=document.querySelector('#combo-simples .sp-text').getBoundingClientRect();return {scrolled:${off},sceneTop:Math.round(sc.top),sceneH:Math.round(sc.height),textTop:Math.round(tx.top),textH:Math.round(tx.height),pos:getComputedStyle(document.querySelector('#combo-simples .sp-scene')).position}})()`));
  }
  console.log(JSON.stringify(rows, null, 1));
  ws.close();
} finally { chrome.kill(); }
process.exit(0);
