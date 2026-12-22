import { SmoothScroll } from "@/components/void/SmoothScroll";
import { LiquidBackground, PauseButton } from "./LiquidBackground";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import "./theme.css";
import "./sections.css";

/** Casca do site público e da área do cliente: fundo líquido, barra do topo, conteúdo e rodapé. O painel da equipe não usa. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="lg">
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <SmoothScroll />
      <LiquidBackground />
      <div className="fade" aria-hidden="true" />
      <SiteHeader />
      <main id="conteudo" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
      <PauseButton />
    </div>
  );
}
