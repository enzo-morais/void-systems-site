import { PageHead } from "@/components/site/PageHead";
import { LEGAL_UPDATED, LEGAL_VERSION, type LegalDoc } from "@/config/legal";

/** Página de documento jurídico: índice à esquerda, texto numerado à direita. O conteúdo vem de src/config/legal.ts. */
export function LegalDocument({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <PageHead title={doc.title} lead={`Versão ${LEGAL_VERSION}, atualizada em ${LEGAL_UPDATED}.`} />
      <div className="wrap g12 legal">
        <nav aria-label="Nesta página">
          <ol>
            {doc.sections.map((s, i) => (
              <li key={s.title}>
                <a href={`#s${i + 1}`}>
                  {i + 1}. {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="panel legal-text">
          {doc.sections.map((section, i) => (
            <section key={section.title} id={`s${i + 1}`}>
              <h2>
                {i + 1}. {section.title}
              </h2>
              {section.blocks.map((block, j) =>
                "p" in block ? (
                  <p key={j}>{block.p}</p>
                ) : (
                  <ul key={j}>
                    {block.ul.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
