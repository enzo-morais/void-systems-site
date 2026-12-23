import Link from "next/link";
import { linkWhatsApp, MENSAGENS, WHATSAPP_EXIBICAO } from "@/config/contato";
import { DISCLAIMER } from "@/config/legal";

const links = [
  { href: "/negocios", label: "Por negócio" },
  { href: "/sobre", label: "Sobre" },
  { href: "/termos", label: "Termos" },
  { href: "/privacidade", label: "Privacidade" },
  { href: "/reembolso", label: "Reembolso" },
];

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-row">
          <p className="logo">
            VØID <span>Systems</span>
          </p>
          <nav aria-label="Rodapé">
            {links.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
            <a href={linkWhatsApp(MENSAGENS.duvida)} target="_blank" rel="noopener noreferrer">
              <span className="sr-only">WhatsApp </span>
              {WHATSAPP_EXIBICAO}
            </a>
          </nav>
        </div>
        <p className="foot-end">© 2026 {DISCLAIMER}</p>
      </div>
    </footer>
  );
}
