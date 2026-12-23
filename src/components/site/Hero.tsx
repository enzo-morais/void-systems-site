import { CASE_URL, linkWhatsApp } from "@/config/contato";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="titulo-home">
      <div className="wrap">
        <h1 id="titulo-home">Seu negócio no ar.</h1>
        <p>Sites com agenda online, feitos sob medida para pequenos negócios.</p>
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
