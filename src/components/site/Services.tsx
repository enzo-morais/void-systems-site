const slots = [
  { t: "09:00", off: true },
  { t: "10:00" },
  { t: "11:00", on: true },
  { t: "14:00" },
  { t: "15:30", off: true },
  { t: "17:00" },
];

/** Os 5 serviços. Cada cartão traz um pedaço do produto (só ilustração, por isso aria-hidden). */
export function Services() {
  return (
    <section id="servicos" className="sec" aria-labelledby="titulo-servicos">
      <div className="wrap">
        <div className="sec-top">
          <h2 id="titulo-servicos">O que a gente faz</h2>
          <p>Dá pra contratar tudo junto ou só o que faz sentido agora. Sempre sob orçamento.</p>
        </div>

        <div className="g12">
          <article className="glass acc sv sv-7">
            <div>
              <h3>Sites</h3>
              <p>Um site profissional com a cara do seu negócio, que abre rápido e funciona bem no celular, onde o seu cliente está.</p>
            </div>
            <ul className="sv-kinds">
              <li>Barbearia</li>
              <li>Lava-car</li>
              <li>Lanchonete</li>
              <li>Loja</li>
            </ul>
          </article>

          <article className="glass acc sv sv-5">
            <div>
              <h3>Agendamento online</h3>
              <p>O cliente marca pelo site e entra só com o número do WhatsApp e um código. Sem senha.</p>
            </div>
            <div className="sv-slots" aria-hidden="true">
              {slots.map((s) => (
                <span key={s.t} className={s.on ? "on" : s.off ? "off" : undefined}>
                  {s.t}
                </span>
              ))}
            </div>
          </article>

          <article className="glass acc sv sv-5">
            <div>
              <h3>Atendimento com IA no WhatsApp</h3>
              <p>Entende texto livre, consulta os horários livres, marca, remarca e cancela. Sempre pede confirmação antes.</p>
            </div>
            <div className="sv-says" aria-hidden="true">
              <span>tem vaga amanhã depois das 4?</span>
              <span>preciso passar pra sexta</span>
            </div>
          </article>

          <article className="glass acc sv sv-4">
            <div>
              <h3>Avisos automáticos</h3>
              <p>Ninguém precisa lembrar de mandar mensagem.</p>
            </div>
            <ul className="sv-list">
              <li>
                Confirmação <span>pro cliente</span>
              </li>
              <li>
                Horário novo <span>pra você</span>
              </li>
              <li>
                Lembrete <span>1 hora antes</span>
              </li>
            </ul>
          </article>

          <article className="glass acc sv sv-3">
            <div>
              <h3>Painel do dono</h3>
              <p>A agenda do dia ao vivo, no celular ou no computador.</p>
            </div>
            <p className="sv-next" aria-hidden="true">
              <span>próximo</span>
              15:30
            </p>
          </article>
        </div>

        <p className="sv-stack">Por trás: n8n, Supabase, OpenAI e Multchats, nossa parceira de WhatsApp.</p>
      </div>
    </section>
  );
}
