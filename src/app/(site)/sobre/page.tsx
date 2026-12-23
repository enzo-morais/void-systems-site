import { Cta } from "@/components/site/Cta";
import { PageHead } from "@/components/site/PageHead";
import { pageMetadata } from "@/config/seo";
import { equipe } from "@/config/site";

export const metadata = pageMetadata("sobre");

const blocos = [
  {
    titulo: "O que a gente faz",
    texto: [
      "A VØID Systems cria sites e automação de WhatsApp para pequenos negócios: barbearia, lava-car, lanchonete, loja e quem mais atende gente todo dia.",
      "Pode ser um cardápio, um catálogo, uma agenda ou um sistema de pedidos: a gente monta o que o seu negócio precisa.",
    ],
  },
  {
    titulo: "Por que VØID",
    texto: ["O nome vem de vazio: tirar o que sobra e deixar só o que resolve. Por isso os nossos sites são limpos, rápidos e fáceis de usar, pra você e pro seu cliente."],
  },
  {
    titulo: "Com o que a gente trabalha",
    texto: ["n8n para as automações, Supabase para guardar a agenda, OpenAI para a conversa e Multchats, nossa empresa parceira de WhatsApp. Você não precisa entender nada disso pra usar."],
  },
];

export default function SobrePage() {
  return (
    <>
      <PageHead title="Só o que o seu negócio precisa" lead="Somos a VØID Systems. A gente cuida do site e do WhatsApp pra você cuidar de quem está na sua frente." />
      <div className="wrap">
        <div className="rows">
          {blocos.map((b) => (
            <section key={b.titulo} className="g12 rows-text">
              <h2>{b.titulo}</h2>
              <div>
                {b.texto.map((t) => (
                  <p key={t} className="rows-lead">
                    {t}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
      <section className="sec" aria-labelledby="titulo-equipe">
        <div className="wrap">
          <div className="sec-top">
            <h2 id="titulo-equipe">Quem faz</h2>
            <p>Três pessoas. É com a gente que você fala, do começo ao fim.</p>
          </div>
          <ul className="team">
            {equipe.map((p) => (
              <li key={p.nome} className="glass acc">
                <h3>{p.nome}</h3>
                {p.funcao && <p>{p.funcao}</p>}
                {p.texto && <p>{p.texto}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Cta />
    </>
  );
}
