import Link from "next/link";
import { DISCORD_SUPPORT_URL } from "@/config/store";

/** Aviso das páginas de bot: não há projetos novos, mas quem já é cliente continua atendido. */
export function BotsNotice() {
  return (
    <div className="glass acc notice">
      <div>
        <p className="notice-t">Não estamos pegando projetos novos de bot.</p>
        <p>Hoje o nosso foco são sites e automação de WhatsApp. Se você já é cliente, nada muda: o seu bot e o suporte continuam.</p>
      </div>
      <div className="btns">
        <Link href="/meus-bots" className="btn p">
          Meus bots
        </Link>
        <a href={DISCORD_SUPPORT_URL} target="_blank" rel="noopener noreferrer" className="btn s">
          Suporte no Discord
        </a>
      </div>
    </div>
  );
}
