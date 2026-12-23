import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Cta } from "@/components/site/Cta";
import { PageHead } from "@/components/site/PageHead";
import { negocios } from "@/config/negocios";
import { pageMetadata } from "@/config/seo";

export const metadata = pageMetadata("negocios");

export default function NegociosPage() {
  return (
    <>
      <PageHead title="Feito pro seu tipo de negócio" lead="Escolha o seu e veja o que dá pra fazer. Não achou? A gente faz também." />
      <div className="wrap">
        <ul className="names">
          {negocios.map((n) => (
            <li key={n.slug}>
              <h2>
                <Link href={`/${n.slug}`}>{n.nome}</Link>
              </h2>
              <ArrowUpRight size={24} strokeWidth={1.6} aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
      <Cta />
    </>
  );
}
