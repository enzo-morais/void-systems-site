import { CASE_URL, linkWhatsApp } from "@/config/contato";

const facts = [
  { title: "Site próprio", text: "rápido e bonito no celular" },
  { title: "Agenda online", text: "o cliente marca sozinho" },
  { title: "IA no WhatsApp", text: "responde, marca e remarca" },
];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="titulo-home">
      <div className="wrap">
        <h1 id="titulo-home">
          Seu negócio no ar e atendendo no WhatsApp, <span className="nowrap">24h.</span>
        </h1>
        <div className="g12 hero-row">
          <div className="hero-lead">
            <p>Sites, agendamento online e atendimento com IA pra barbearia, lava-car, lanchonete, loja e outros pequenos negócios.</p>
            <div className="btns">
              <a href={linkWhatsApp()} target="_blank" rel="noopener noreferrer" className="btn p big">
                Pedir orçamento no WhatsApp
              </a>
              <a href={CASE_URL} target="_blank" rel="noopener noreferrer" className="btn s big">
                Ver um exemplo
              </a>
            </div>
          </div>
          <ul className="hero-facts">
            {facts.map((f) => (
              <li key={f.title}>
                <b>{f.title}</b>
                <span>{f.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
