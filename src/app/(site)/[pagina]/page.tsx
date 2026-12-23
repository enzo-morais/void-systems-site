import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Cta } from "@/components/site/Cta";
import { Exemplos } from "@/components/site/Exemplos";
import { FaqList } from "@/components/site/Faq";
import { JsonLd } from "@/components/site/JsonLd";
import { PageHead } from "@/components/site/PageHead";
import { SiteMini } from "@/components/site/SitePreview";
import { WhatsAppDemo } from "@/components/site/WhatsAppDemo";
import { negocios } from "@/config/negocios";
import { buildMetadata, ORGANIZACAO_ID } from "@/config/seo";
import { SITE_URL } from "@/config/store";

type Props = { params: Promise<{ pagina: string }> };

// só existem as páginas de config/negocios.ts; qualquer outro endereço é 404
export const dynamicParams = false;
export const generateStaticParams = () => negocios.map((n) => ({ pagina: n.slug }));

const achar = async (params: Props["params"]) => {
  const { pagina } = await params;
  return negocios.find((n) => n.slug === pagina);
};

export async function generateMetadata({ params }: Props) {
  const n = await achar(params);
  return n ? buildMetadata(n.seo, `/${n.slug}`) : {};
}

export default async function NegocioPage({ params }: Props) {
  const n = await achar(params);
  if (!n) notFound();
  const url = `${SITE_URL}/${n.slug}`;

  return (
    <>
      <JsonLd data={{ "@type": "Service", name: n.titulo, serviceType: n.titulo, description: n.seo.description, url, areaServed: { "@type": "Country", name: "Brasil" }, provider: { "@id": ORGANIZACAO_ID } }} />
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Por negócio", item: `${SITE_URL}/negocios` },
            { "@type": "ListItem", position: 3, name: n.nome, item: url },
          ],
        }}
      />
      <PageHead title={n.titulo} lead={n.lead} />

      <div className="wrap">
        <section className="g12 ft" aria-labelledby="titulo-dor">
          <div className="ft-text">
            <h2 id="titulo-dor">{n.dor.titulo}</h2>
            <p>{n.dor.texto}</p>
            <ul className="checks">
              {n.dor.pontos.map((p) => (
                <li key={p}>
                  <Check size={18} aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          {n.mini ? (
            <div className="glass acc ft-show">
              <SiteMini tipo={n.mini} />
            </div>
          ) : (
            <Recursos itens={n.recursos} className="ft-show" />
          )}
        </section>
      </div>

      {n.mini && (
        <section className="sec" aria-labelledby="titulo-recursos">
          <div className="wrap g12 split">
            <div className="split-head">
              <h2 id="titulo-recursos">O que dá pra ter</h2>
              <p>Você escolhe o que faz sentido. O resto fica de fora.</p>
            </div>
            <Recursos itens={n.recursos} className="split-body" />
          </div>
        </section>
      )}

      <WhatsAppDemo negocio={n.cenario} titulo={n.mini ? "E no WhatsApp" : undefined} />
      {n.exemplo && <Exemplos so={n.exemplo} />}

      <section className="sec" aria-labelledby="titulo-duvidas">
        <div className="wrap g12 split">
          <div className="split-head">
            <h2 id="titulo-duvidas">Dúvidas</h2>
            <p>
              Prazo, preço e pagamento estão nas{" "}
              <Link href="/faq" className="lk">
                dúvidas gerais
              </Link>
              .
            </p>
          </div>
          <div className="split-body">
            <FaqList items={n.duvidas} />
          </div>
        </div>
      </section>

      <Cta title="Bora fazer o seu?" inicial={n.mini ? 0 : 1} mensagem={n.mensagem} />
    </>
  );
}

function Recursos({ itens, className }: { itens: { titulo: string; desc: string }[]; className: string }) {
  return (
    <dl className={`glass acc pairs ${className}`}>
      {itens.map((r) => (
        <div key={r.titulo}>
          <dt>{r.titulo}</dt>
          <dd>{r.desc}</dd>
        </div>
      ))}
    </dl>
  );
}
