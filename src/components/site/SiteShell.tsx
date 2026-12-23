import { LiquidBackground } from "./LiquidBackground";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import "./theme.css";
import "./sections.css";

/** Casca do site: fundo líquido, barra do topo, conteúdo e rodapé. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="lg">
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <LiquidBackground />
      <div className="fade" aria-hidden="true" />
      <SiteHeader />
      <main id="conteudo" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
