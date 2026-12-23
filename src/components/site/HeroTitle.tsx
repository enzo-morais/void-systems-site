"use client";

import { useEffect, useState } from "react";

const NEGOCIOS = ["Seu negócio", "Sua loja", "Sua pizzaria", "Sua clínica", "Sua barbearia", "Sua imobiliária"];
/** Tempo (ms) de cada negócio na tela. */
const TROCA = 1900;

/** Título da home: passa uma vez pelos tipos de negócio e para em "Seu negócio". Leitor de tela e movimento reduzido recebem a frase fixa. */
export function HeroTitle() {
  const [passo, setPasso] = useState(0);

  useEffect(() => {
    if (passo >= NEGOCIOS.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setPasso(passo + 1), TROCA);
    return () => window.clearTimeout(t);
  }, [passo]);

  return (
    <h1 id="titulo-home">
      <span className="sr-only">Seu negócio no ar.</span>
      <span aria-hidden="true">
        <span key={passo} className={passo ? "hero-word in" : "hero-word"}>
          {NEGOCIOS[passo % NEGOCIOS.length]}
        </span>
        <span className="hero-word">no ar.</span>
      </span>
    </h1>
  );
}
