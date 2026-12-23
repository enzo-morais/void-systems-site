import { CASE_URL, linkWhatsApp } from "@/config/contato";
import { HeroTitle } from "./HeroTitle";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="titulo-home">
      <div className="wrap">
        <HeroTitle />
        <p>Sites, automações e sistemas feitos sob medida.</p>
        <div className="btns">
          <a href={linkWhatsApp()} target="_blank" rel="noopener noreferrer" className="btn p">
            Pedir orçamento
          </a>
          <a href={CASE_URL} target="_blank" rel="noopener noreferrer" className="btn s">
            Ver um exemplo
          </a>
        </div>
      </div>
    </section>
  );
}
