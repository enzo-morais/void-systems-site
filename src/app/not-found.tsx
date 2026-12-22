import Link from "next/link";
import { PageHead } from "@/components/site/PageHead";
import { SiteShell } from "@/components/site/SiteShell";

export default function NotFound() {
  return (
    <SiteShell>
      <PageHead title="Página não encontrada" lead="O endereço não existe ou mudou de lugar." />
      <div className="wrap btns">
        <Link href="/" className="btn p big">
          Voltar ao início
        </Link>
      </div>
    </SiteShell>
  );
}
