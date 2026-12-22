import Link from "next/link";
import { linkWhatsApp, MENSAGENS, WHATSAPP_EXIBICAO } from "@/config/contato";
import { DISCORD_DISCLAIMER } from "@/config/legal";
import { DISCORD_INVITE_URL } from "@/config/store";

const columns = [
  {
    title: "Empresa",
    links: [
      { href: "/#servicos", label: "Serviços" },
      { href: "/como-funciona", label: "Como funciona" },
      { href: "/clientes", label: "Clientes" },
      { href: "/faq", label: "Dúvidas" },
      { href: "/sobre", label: "Sobre" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/termos", label: "Termos de uso" },
      { href: "/privacidade", label: "Privacidade" },
      { href: "/reembolso", label: "Reembolso" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <p className="logo">
              VØID <span>Systems</span>
            </p>
            <p className="foot-about">Sites e automação de WhatsApp para pequenos negócios.</p>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="lbl">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <nav aria-label="Contato">
            <p className="lbl">Contato</p>
            <ul>
              <li>
                <a href={linkWhatsApp(MENSAGENS.duvida)} target="_blank" rel="noopener noreferrer">
                  WhatsApp {WHATSAPP_EXIBICAO}
                </a>
              </li>
              <li>
                <a href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer">
                  Discord
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <p className="foot-end">© 2026 VØID Systems. {DISCORD_DISCLAIMER}</p>
      </div>
    </footer>
  );
}
