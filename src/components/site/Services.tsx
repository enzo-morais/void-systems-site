const slots = [{ t: "10:00" }, { t: "11:00", on: true }, { t: "14:00" }];

/** Os serviços em três cartões. As ilustrações são só visuais, por isso aria-hidden. */
export function Services() {
  return (
    <section id="servicos" className="sec" aria-labelledby="titulo-servicos">
      <div className="wrap">
        <div className="sec-top">
          <h2 id="titulo-servicos">O que a gente faz</h2>
        </div>

        <div className="g12">
          <article className="glass sv">
            <div>
              <h3>Sites</h3>
              <p>Com a cara do seu negócio, rápidos no celular.</p>
            </div>
            <p className="sv-kinds">Barbearia, lava-car, lanchonete, loja</p>
          </article>

          <article className="glass sv">
            <div>
              <h3>Agenda online</h3>
              <p>O cliente marca sozinho. Você vê tudo num painel.</p>
            </div>
            <div className="sv-slots" aria-hidden="true">
              {slots.map((s) => (
                <span key={s.t} className={s.on ? "on" : undefined}>
                  {s.t}
                </span>
              ))}
            </div>
          </article>

          <article className="glass sv">
            <div>
              <h3>WhatsApp automático</h3>
              <p>Responde, marca e avisa, mesmo com você ocupado.</p>
            </div>
            <div className="sv-says" aria-hidden="true">
              <span>Seu horário é daqui a 1 hora</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
