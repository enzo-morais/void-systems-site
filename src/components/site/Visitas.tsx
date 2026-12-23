"use client";

import { useEffect } from "react";
import { pageview } from "@vercel/analytics";
import { Analytics } from "@vercel/analytics/next";

/**
 * Contagem de visitas sem cookies (Vercel Web Analytics; precisa ser ligada no painel da Vercel).
 * Eventos próprios só existem no plano pago, então cada clique no WhatsApp conta como uma visita a
 * /clique-no-whatsapp/<página>. Assim aparece na lista de páginas em qualquer plano.
 */
export function Visitas() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element | null)?.closest?.('a[href^="https://wa.me/"]')) return;
      const path = `/clique-no-whatsapp${location.pathname === "/" ? "/inicio" : location.pathname}`;
      pageview({ route: path, path });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return <Analytics />;
}
