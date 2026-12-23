import { Bell, CalendarDays, Check, CircleHelp, Plug, ShoppingBag, UserRound, UtensilsCrossed } from "lucide-react";
import Link from "next/link";
import { SitePreview } from "./SitePreview";

const respostas = [
  { icon: CircleHelp, titulo: "Tira a dúvida" },
  { icon: ShoppingBag, titulo: "Anota o pedido" },
  { icon: CalendarDays, titulo: "Marca o horário" },
  { icon: UserRound, titulo: "Chama você" },
];

const painel = [
  { titulo: "Pedido novo", origem: "Site", estado: "Agora", novo: true },
  { titulo: "Orçamento pedido", origem: "WhatsApp", estado: "Responder" },
  { titulo: "Horário marcado", origem: "Site", estado: "Confirmado" },
  { titulo: "Pedido entregue", origem: "WhatsApp", estado: "Concluído" },
];

const extras = [
  { icon: UtensilsCrossed, titulo: "Cardápio e catálogo", texto: "Fácil de atualizar." },
  { icon: ShoppingBag, titulo: "Pedidos", texto: "Do site direto pra você." },
  { icon: CalendarDays, titulo: "Agenda online", texto: "O cliente marca sozinho." },
  { icon: Bell, titulo: "Avisos", texto: "Lembretes e confirmações." },
  { icon: Plug, titulo: "Integrações", texto: "Liga o que você já usa." },
];

function Checks({ items }: { items: string[] }) {
  return (
    <ul className="checks">
      {items.map((i) => (
        <li key={i}>
          <Check size={18} aria-hidden="true" />
          {i}
        </li>
      ))}
    </ul>
  );
}

/** As três frentes (sites, automações e sistemas), cada uma com um exemplo visual, e o que mais dá pra incluir. */
export function Services() {
  return (
    <section id="servicos" className="sec" aria-labelledby="titulo-servicos">
      <div className="wrap">
        <div className="sec-top">
          <h2 id="titulo-servicos">O que a gente faz</h2>
          <p>Cada negócio precisa de uma coisa. A gente monta a sua.</p>
        </div>

        <div className="fts">
          <article className="g12 ft">
            <div className="ft-text">
              <h3>Sites</h3>
              <p>Pra apresentar, vender ou receber pedidos, com a cara da sua marca.</p>
              <Checks items={["Design próprio, sem modelo pronto", "Feito primeiro pro celular"]} />
              <p>
                <Link href="/negocios" className="lk">
                  Veja por tipo de negócio
                </Link>
              </p>
            </div>
            <div className="glass acc ft-show">
              <SitePreview />
            </div>
          </article>

          <article className="g12 ft">
            <div className="ft-text">
              <h3>Automações</h3>
              <p>O que você repete todo dia no WhatsApp passa a andar sozinho.</p>
              <Checks items={["Responde a qualquer hora", "Passa pra você quando precisar"]} />
              <p>
                <Link href="/automacao-de-whatsapp" className="lk">
                  Como funciona a automação
                </Link>
              </p>
            </div>
            <div className="glass acc ft-show flow">
              <p className="flow-in">Chegou uma mensagem</p>
              <ul>
                {respostas.map(({ icon: Icon, titulo }) => (
                  <li key={titulo}>
                    <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                    {titulo}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className="g12 ft">
            <div className="ft-text">
              <h3>Sistemas</h3>
              <p>Um painel seu pra acompanhar pedidos, clientes e agenda num lugar só.</p>
              <Checks items={["Atualiza na hora", "No celular ou no computador"]} />
            </div>
            <div className="glass acc ft-show">
              <ul className="feed">
                {painel.map((p) => (
                  <li key={p.titulo} className={p.novo ? "new" : undefined}>
                    <span>
                      <b>{p.titulo}</b>
                      <small>{p.origem}</small>
                    </span>
                    <span>{p.estado}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>

        <h3 className="ex-title">E o que mais fizer sentido</h3>
        <ul className="ex">
          {extras.map(({ icon: Icon, titulo, texto }) => (
            <li key={titulo} className="glass">
              <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
              <b>{titulo}</b>
              <span>{texto}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
