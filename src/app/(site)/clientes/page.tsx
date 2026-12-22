import { CaseNavalha } from "@/components/site/CaseNavalha";
import { Cta } from "@/components/site/Cta";
import { PageHead } from "@/components/site/PageHead";
import { clientes } from "@/config/site";
import { pageMetadata } from "@/config/seo";

export const metadata = pageMetadata("clientes");

export default function ClientesPage() {
  return (
    <>
      <PageHead title="Quem já trabalhou com a gente" />
      <div className="wrap">
        <ul className="names">
          {clientes.map((c) => (
            <li key={c.nome}>
              <h2>{c.nome}</h2>
              <p>{c.oque}</p>
            </li>
          ))}
        </ul>
      </div>
      <CaseNavalha />
      <Cta title="O próximo pode ser o seu." />
    </>
  );
}
