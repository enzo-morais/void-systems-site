import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { exemplos, type Exemplo, type ExemploId } from "@/config/exemplos";

const NOTA = "com nomes e preços de exemplo.";

/** Sites demonstrativos (config/exemplos.ts): todos lado a lado, ou um só em destaque nas páginas por negócio. */
export function Exemplos({ so }: { so?: ExemploId }) {
  if (so) return <Destaque e={exemplos[so]} />;
  return (
    <section id="exemplo" className="sec" aria-labelledby="titulo-exemplo">
      <div className="wrap">
        <h2 id="titulo-exemplo">Abre e testa</h2>
        <ul className="demos">
          {Object.values(exemplos).map((e) => (
            <li key={e.nome}>
              <a href={e.url} target="_blank" rel="noopener noreferrer">
                <Image src={e.desktop} alt="" sizes="(max-width: 800px) 92vw, 46vw" />
                <div className="demos-t">
                  <div>
                    <h3>{e.nome}</h3>
                    <span className="demos-k">{e.tipo}</span>
                  </div>
                  <span className="btn p big">
                    Abrir o site <ArrowUpRight size={20} aria-hidden="true" />
                  </span>
                </div>
              </a>
              <p>{e.texto}</p>
            </li>
          ))}
        </ul>
        <p className="case-note">Projetos demonstrativos, {NOTA}</p>
      </div>
    </section>
  );
}

function Destaque({ e }: { e: Exemplo }) {
  return (
    <section id="exemplo" className="sec" aria-labelledby="titulo-exemplo">
      <div className="wrap g12 case">
        <div className="case-shots">
          <Image src={e.desktop} alt={e.alt} sizes="(max-width: 1000px) 92vw, 62vw" className="case-desktop" />
          <Image src={e.celular} alt="O mesmo site aberto no celular." sizes="(max-width: 1000px) 26vw, 15vw" className="case-mobile" />
        </div>
        <div className="case-text">
          <h2 id="titulo-exemplo">{e.nome}</h2>
          <p>{e.texto}</p>
          <a href={e.url} target="_blank" rel="noopener noreferrer" className="btn p">
            Abrir o site <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <p className="case-note">Projeto demonstrativo, {NOTA}</p>
        </div>
      </div>
    </section>
  );
}
