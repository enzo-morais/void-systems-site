import { linkWhatsApp, WHATSAPP_EXIBICAO } from "@/config/contato";
import { DISCORD_INVITE_URL } from "@/config/store";

interface CtaProps {
  title?: string;
  text?: string;
  button?: string;
  message?: string;
}

/** Chamada final para o WhatsApp, no fim de todas as páginas. */
export function Cta({
  title = "Conta como é o seu negócio.",
  text = "A gente responde no WhatsApp com ideias e um orçamento, sem compromisso.",
  button = "Pedir orçamento no WhatsApp",
  message,
}: CtaProps) {
  return (
    <section className="sec cta" aria-labelledby="titulo-cta">
      <div className="wrap">
        <h2 id="titulo-cta">{title}</h2>
        <div className="cta-row">
          <p>{text}</p>
          <div>
            <a href={linkWhatsApp(message)} target="_blank" rel="noopener noreferrer" className="btn p big">
              {button}
            </a>
            <p className="cta-alt">
              {WHATSAPP_EXIBICAO}, ou pelo{" "}
              <a href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer" className="lk">
                Discord
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
