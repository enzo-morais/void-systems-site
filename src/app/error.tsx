"use client";

import Link from "next/link";
import { PageHead } from "@/components/site/PageHead";
import { SiteShell } from "@/components/site/SiteShell";

/** Erro inesperado em uma página: mesmo tema do site, sem mostrar detalhes técnicos. */
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <SiteShell>
      <PageHead title="Algo deu errado" lead="Não conseguimos carregar esta página. Tente de novo; se continuar, fale com a gente no WhatsApp." />
      <div className="wrap btns">
        <button type="button" onClick={reset} className="btn p big">
          Tentar de novo
        </button>
        <Link href="/" className="btn s big">
          Voltar ao início
        </Link>
      </div>
    </SiteShell>
  );
}
