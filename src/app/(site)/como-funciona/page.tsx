import { Cta } from "@/components/site/Cta";
import { PageHead } from "@/components/site/PageHead";
import { paraComecar, passos } from "@/config/site";
import { pageMetadata } from "@/config/seo";

export const metadata = pageMetadata("como-funciona");

export default function ComoFuncionaPage() {
  return (
    <>
      <PageHead title="Da conversa ao site no ar" lead="Quatro passos, sempre pelo WhatsApp. Você acompanha tudo e aprova antes de publicar." />

      <div className="wrap">
        <ol className="rows">
          {passos.map((p, i) => (
            <li key={p.titulo} className="g12">
              <span className="rows-n" aria-hidden="true">
                {i + 1}
              </span>
              <h2>{p.titulo}</h2>
              <div>
                <p className="rows-lead">{p.resumo}</p>
                <p>{p.detalhe}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <section className="sec" aria-labelledby="titulo-comecar">
        <div className="wrap g12 split">
          <div className="split-head">
            <h2 id="titulo-comecar">Pra começar</h2>
            <p>O que ajuda ter em mãos. Se faltar alguma coisa, a gente resolve no caminho.</p>
          </div>
          <dl className="split-body glass acc pairs">
            {paraComecar.map((p) => (
              <div key={p.titulo}>
                <dt>{p.titulo}</dt>
                <dd>{p.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Cta title="Vamos começar pela conversa." />
    </>
  );
}
