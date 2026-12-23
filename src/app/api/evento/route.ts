import { createHash, createHmac, randomUUID } from "node:crypto";
import { after, type NextRequest } from "next/server";
import { TIPOS, type EventoNavegador, type Tipo } from "@/config/medicao";

// Recebe visitas e cliques do próprio site e repassa ao dashboard da equipe, assinados (docs/API_DASHBOARD.md).
// O site não guarda nada. Sem DASHBOARD_WEBHOOK_URL e DASHBOARD_WEBHOOK_SECRET, o evento é descartado.

/** Cabe o envio com a segunda tentativa. */
export const maxDuration = 15;

const URL_DASHBOARD = process.env.DASHBOARD_WEBHOOK_URL;
const SEGREDO = process.env.DASHBOARD_WEBHOOK_SECRET;

const MAX_BYTES = 2_000;
const ESPERA_MS = 5_000;
const ROBO = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|headless|lighthouse|monitor|curl|wget|python/i;

// freio simples contra abuso, por instância do servidor: 60 eventos por minuto por visitante
const LIMITE = 60;
const contagem = new Map<string, number>();
let minutoAtual = 0;
function passou(visitante: string): boolean {
  const minuto = Math.floor(Date.now() / 60_000);
  if (minuto !== minutoAtual) {
    contagem.clear();
    minutoAtual = minuto;
  }
  const n = (contagem.get(visitante) ?? 0) + 1;
  contagem.set(visitante, n);
  return n > LIMITE;
}

const texto = (v: unknown, max: number) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null);

/** Só o domínio de onde a pessoa veio, e nunca o próprio site. */
function dominio(v: unknown, host: string | null): string | null {
  try {
    const h = new URL(String(v)).hostname.replace(/^www\./, "");
    return h && h !== host?.replace(/^www\./, "").split(":")[0] ? h.slice(0, 100) : null;
  } catch {
    return null;
  }
}

function aparelho(ua: string): "celular" | "tablet" | "computador" {
  if (/ipad|tablet|android(?!.*mobile)/i.test(ua)) return "tablet";
  return /mobi|iphone|android/i.test(ua) ? "celular" : "computador";
}

function navegador(ua: string): string {
  if (/instagram/i.test(ua)) return "Instagram";
  if (/fban|fbav/i.test(ua)) return "Facebook";
  if (/edg/i.test(ua)) return "Edge";
  if (/opr\/|opera/i.test(ua)) return "Opera";
  if (/samsungbrowser/i.test(ua)) return "Samsung Internet";
  if (/firefox|fxios/i.test(ua)) return "Firefox";
  if (/chrome|crios/i.test(ua)) return "Chrome";
  return /safari/i.test(ua) ? "Safari" : "Outro";
}

async function enviar(url: string, segredo: string, corpo: string): Promise<void> {
  // uma nova tentativa se o dashboard estiver fora do ar; o `id` do evento permite ignorar repetidos
  for (let tentativa = 1; tentativa <= 2; tentativa++) {
    const enviadoEm = Math.floor(Date.now() / 1000).toString();
    const assinatura = createHmac("sha256", segredo).update(`${enviadoEm}.${corpo}`).digest("hex");
    try {
      const r = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Void-Timestamp": enviadoEm, "X-Void-Signature": `sha256=${assinatura}` },
        body: corpo,
        redirect: "error",
        signal: AbortSignal.timeout(ESPERA_MS),
      });
      if (r.ok) return;
      console.warn(`[evento] dashboard respondeu HTTP ${r.status}`);
      if (r.status < 500 && r.status !== 429) return; // recusado: repetir não adianta
    } catch (e) {
      console.warn("[evento] dashboard não respondeu:", e instanceof Error ? e.message : e);
    }
    if (tentativa === 1) await new Promise((ok) => setTimeout(ok, 1_000));
  }
}

const nada = (status = 204) => new Response(null, { status });

export async function POST(req: NextRequest) {
  const h = req.headers;
  const host = h.get("host");

  // só aceita o próprio site
  const origin = h.get("origin");
  try {
    if (!origin || new URL(origin).host !== host) return nada(403);
  } catch {
    return nada(403);
  }

  const ua = h.get("user-agent") ?? "";
  if (!URL_DASHBOARD || !SEGREDO || !ua || ROBO.test(ua)) return nada();

  const bruto = await req.text();
  if (bruto.length > MAX_BYTES) return nada(413);
  let e: Partial<EventoNavegador>;
  try {
    e = JSON.parse(bruto);
  } catch {
    return nada(400);
  }
  const pagina = texto(e?.pagina, 200);
  if (!e || !TIPOS.includes(e.tipo as Tipo) || !pagina || !/^\/[\w\-/]*$/.test(pagina)) return nada(400);

  // código anônimo que muda todo dia: conta pessoas diferentes sem saber quem são. O IP não é guardado nem enviado.
  const agora = new Date();
  const ip = h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0].trim() ?? "";
  const visitante = createHash("sha256").update(`${SEGREDO}|${agora.toISOString().slice(0, 10)}|${ip}|${ua}`).digest("hex").slice(0, 20);
  if (passou(visitante)) return nada(429);

  const corpo = JSON.stringify({
    versao: 1,
    id: randomUUID(),
    tipo: e.tipo,
    data: agora.toISOString(),
    pagina,
    visitante,
    origem: dominio(e.origem, host),
    mensagem: e.tipo === "clique_whatsapp" ? texto(e.mensagem, 200) : null,
    exemplo: e.tipo === "clique_exemplo" ? texto(e.exemplo, 60) : null,
    campanha: { fonte: texto(e.campanha?.fonte, 60), meio: texto(e.campanha?.meio, 60), nome: texto(e.campanha?.nome, 60) },
    pais: texto(h.get("x-vercel-ip-country"), 2),
    estado: texto(h.get("x-vercel-ip-country-region"), 3),
    aparelho: aparelho(ua),
    navegador: navegador(ua),
  });

  // responde ao visitante na hora e envia depois
  after(() => enviar(URL_DASHBOARD, SEGREDO, corpo));
  return nada();
}
