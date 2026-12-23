"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { pageview } from "@vercel/analytics";
import { Analytics } from "@vercel/analytics/next";
import { exemplos } from "@/config/exemplos";
import type { EventoNavegador } from "@/config/medicao";

const ATIVO = process.env.NODE_ENV === "production";

/** Manda o evento para /api/evento sem atrasar a página nem o clique. Se falhar, o visitante não percebe. */
function registrar(evento: EventoNavegador) {
  const corpo = JSON.stringify(evento);
  if (navigator.sendBeacon?.("/api/evento", new Blob([corpo], { type: "application/json" }))) return;
  fetch("/api/evento", { method: "POST", headers: { "Content-Type": "application/json" }, body: corpo, keepalive: true }).catch(() => {});
}

/**
 * Medição do site, sem cookies: visitas e cliques vão para o dashboard da equipe (docs/API_DASHBOARD.md) e para o
 * Vercel Web Analytics, que precisa ser ligado no painel da Vercel. Lá, eventos próprios só existem no plano pago,
 * então o clique no WhatsApp conta como uma visita a /clique-no-whatsapp/<página>.
 */
export function Visitas() {
  const pathname = usePathname();
  const anterior = useRef<string | null>(null);

  useEffect(() => {
    if (!ATIVO || anterior.current === pathname) return;
    const primeira = anterior.current === null;
    anterior.current = pathname;
    const q = new URLSearchParams(primeira ? location.search : "");
    registrar({
      tipo: "visita",
      pagina: pathname,
      origem: primeira ? document.referrer || undefined : undefined,
      campanha: { fonte: q.get("utm_source") ?? undefined, meio: q.get("utm_medium") ?? undefined, nome: q.get("utm_campaign") ?? undefined },
    });
  }, [pathname]);

  useEffect(() => {
    if (!ATIVO) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a");
      if (!link) return;
      const pagina = location.pathname;
      if (link.href.startsWith("https://wa.me/")) {
        registrar({ tipo: "clique_whatsapp", pagina, mensagem: new URL(link.href).searchParams.get("text") ?? undefined });
        const path = `/clique-no-whatsapp${pagina === "/" ? "/inicio" : pagina}`;
        pageview({ route: path, path });
        return;
      }
      const exemplo = Object.values(exemplos).find((x) => link.href.startsWith(x.url));
      if (exemplo) registrar({ tipo: "clique_exemplo", pagina, exemplo: exemplo.nome });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return <Analytics />;
}
