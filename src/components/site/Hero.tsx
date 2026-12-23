import { linkWhatsApp } from "@/config/contato";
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
          <a href="#exemplo" className="btn s">
            Ver exemplos
          </a>
        </div>
      </div>
    </section>
  );
}
