import { CalendarCheck, Check, Shirt } from "lucide-react";
import { CASE_URL, linkWhatsApp } from "@/config/contato";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="titulo-home">
      <div className="wrap">
        <h1 id="titulo-home">Seu negócio no ar.</h1>
        <p>Sites, automações e sistemas feitos sob medida.</p>
        <div className="btns">
          <a href={linkWhatsApp()} target="_blank" rel="noopener noreferrer" className="btn p">
            Pedir orçamento
          </a>
          <a href={CASE_URL} target="_blank" rel="noopener noreferrer" className="btn s">
            Ver um exemplo
          </a>
        </div>

        {/* um exemplo de cada serviço (site, automação, sistema), só decorativo */}
        <div className="hero-bits" aria-hidden="true">
          <div className="glass bit bit-site">
            <span className="bit-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="bit-photo">
              <Shirt size={56} strokeWidth={1.1} />
            </span>
            <span className="bit-buy">Comprar</span>
          </div>
          <div className="glass bit bit-chat">
            <span>Quero 2 pizzas</span>
            <span>
              <Check size={16} /> Pedido confirmado!
            </span>
          </div>
          <div className="glass bit bit-system">
            <span className="bit-icon">
              <CalendarCheck size={20} strokeWidth={1.7} />
            </span>
            <span>
              <b>Horário marcado</b>
              Hoje, 14:30
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
