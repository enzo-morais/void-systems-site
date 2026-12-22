"use client";

import { usePathname } from "next/navigation";
import "./mesh-background.css";

const ROUTES = ["/dashboard", "/discloud", "/login"];

/**
 * Fundo do painel da equipe e do login: gradient mesh preto e branco, só CSS. Base #050505 e algumas manchas grandes e
 * desfocadas que flutuam bem devagar. O site público usa o fundo líquido (src/components/site/LiquidBackground.tsx).
 */
export function MeshBackground() {
  const pathname = usePathname();
  if (!ROUTES.some((r) => pathname.startsWith(r))) return null;
  return (
    <div className="mesh" aria-hidden="true">
      <i className="mesh-blob mesh-b1" />
      <i className="mesh-blob mesh-b2" />
      <i className="mesh-blob mesh-b3" />
      <i className="mesh-blob mesh-b4" />
      <i className="mesh-blob mesh-b5" />
      <i className="mesh-blob mesh-b6" />
      <span className="mesh-noise" />
    </div>
  );
}
