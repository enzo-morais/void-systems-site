import { Cta } from "@/components/site/Cta";
import { PageHead } from "@/components/site/PageHead";
import { pageMetadata } from "@/config/seo";

export const metadata = pageMetadata("sobre");

const blocos = [
  {
    titulo: "O que a gente faz",
    texto: [
      "A VØID Systems cria sites e automação de WhatsApp para pequenos negócios: barbearia, lava-car, lanchonete, loja e quem mais atende gente todo dia.",
      "O site mostra o seu trabalho e deixa o cliente marcar horário. No WhatsApp, a IA responde, marca, remarca e cancela, sempre pedindo confirmação. E você acompanha a agenda pelo painel.",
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
  {
    titulo: "De onde a gente veio",
    texto: ["Começamos fazendo bots e sistemas para comunidades no Discord. Hoje não pegamos projetos novos de bot, mas quem já é cliente continua sendo atendido."],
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
      <Cta />
    </>
  );
}
