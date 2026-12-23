"use client";

import { useState } from "react";
import { ArrowUp } from "lucide-react";
import { linkWhatsApp, PEDIDOS } from "@/config/contato";

/** Chamada final: a pessoa escolhe o que precisa e a mensagem já sai pronta para o WhatsApp. */
export function Cta({ title = "O que você precisa?", inicial = 0, mensagem: propria }: { title?: string; inicial?: number; mensagem?: string }) {
  const [escolha, setEscolha] = useState(inicial);
  // `mensagem` troca o texto da opção que já vem marcada (páginas por tipo de negócio)
  const mensagem = propria && escolha === inicial ? propria : PEDIDOS[escolha].mensagem;
  return (
    <section className="sec cta" aria-labelledby="titulo-cta">
      <div className="wrap">
        <h2 id="titulo-cta">{title}</h2>
        <div className="cta-opts" role="group" aria-label="Escolha o assunto da mensagem">
          {PEDIDOS.map((p, i) => (
            <button key={p.nome} type="button" aria-pressed={i === escolha} onClick={() => setEscolha(i)}>
              {p.nome}
            </button>
          ))}
        </div>
        <a href={linkWhatsApp(mensagem)} target="_blank" rel="noopener noreferrer" className="glass cta-send">
          <span className="cta-msg">{mensagem}</span>
          <span className="cta-go">
            <span className="only-wide">Enviar no WhatsApp</span>
            <span className="only-narrow">Enviar</span>
            <ArrowUp size={18} aria-hidden="true" />
          </span>
        </a>
      </div>
    </section>
  );
}
