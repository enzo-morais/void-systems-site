"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw, Shuffle } from "lucide-react";
import { cenarios } from "@/config/demo";

/** Passo em que cada fala aparece (nas do atendimento, o passo anterior mostra "digitando"). */
const FALAS = [1, 3, 4, 6, 7, 9];
/** Tempo (ms) de espera antes de cada passo, do 1 ao último. */
const DELAYS = [500, 1000, 1500, 1700, 900, 1400, 1500, 800, 1400];
const END = DELAYS.length;
/** Tempo (ms) com a conversa pronta antes de passar para outro negócio. */
const PAUSA = 5000;

/** Sorteia outro cenário, nunca o mesmo duas vezes seguidas. */
const outro = (atual: number) => (atual + 1 + Math.floor(Math.random() * (cenarios.length - 1))) % cenarios.length;

/**
 * Simulação da conversa: o cliente escreve, a automação resolve e o resultado aparece no quadro do dono.
 * O negócio é sorteado e troca sozinho enquanto a seção está na tela; com o mouse ou o foco em cima, a conversa termina e fica parada.
 * O HTML já sai completo: sem JavaScript ou com movimento reduzido, nada fica escondido.
 */
export function WhatsAppDemo({ negocio, titulo }: { negocio?: string; titulo?: string }) {
  // com um negócio definido (páginas por tipo de negócio), a conversa é sempre a dele e toca uma vez
  const fixo = cenarios.findIndex((x) => x.negocio === negocio);
  const unico = fixo >= 0;
  const root = useRef<HTMLDivElement>(null);
  const [{ cena, step }, setState] = useState({ cena: Math.max(fixo, 0), step: END });
  const [visible, setVisible] = useState(false);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        // a cada vez que a seção entra na tela, começa outro negócio
        if (e.isIntersecting) setState((s) => ({ cena: unico ? s.cena : outro(s.cena), step: 0 }));
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [unico]);

  useEffect(() => {
    if (!visible || ((held || unico) && step >= END)) return;
    const t = window.setTimeout(
      () => setState((s) => (s.step >= END ? { cena: outro(s.cena), step: 0 } : { ...s, step: s.step + 1 })),
      step >= END ? PAUSA : DELAYS[step],
    );
    return () => window.clearTimeout(t);
  }, [cena, step, visible, held, unico]);

  const c = cenarios[cena];
  const pronto = step >= END;

  return (
    <section className="sec" aria-labelledby="titulo-demo">
      <div className="wrap">
        <div className="sec-top">
          <h2 id="titulo-demo">{titulo ?? "Do “oi” ao “tudo certo”"}</h2>
          <p>O cliente escreve, você recebe resolvido.</p>
        </div>

        <div className="g12 demo" ref={root} onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
          <div className="glass acc demo-chat">
            <div className="demo-head">
              <p>{c.negocio}</p>
              <button type="button" className="demo-btn" onClick={() => setState({ cena: unico ? cena : outro(cena), step: visible ? 0 : END })}>
                {unico ? <RotateCcw size={16} aria-hidden="true" /> : <Shuffle size={16} aria-hidden="true" />}
                {unico ? "Ver de novo" : "Outro negócio"}
              </button>
            </div>
            <ol className="msgs" key={cena}>
              {c.falas.map((texto, i) => {
                const at = FALAS[i];
                const ia = i % 2 === 1;
                return (
                  <li key={at} className={`msg msg-${ia ? "ia" : "cliente"}${step >= at ? " on" : ""}`}>
                    {ia && step === at - 1 && (
                      <span className="typing" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                    )}
                    <div className="bubble">
                      <span className="sr-only">{ia ? "Atendimento: " : "Cliente: "}</span>
                      {texto}
                      {i === 1 && (
                        <span className="msg-slots">
                          {c.opcoes.map((o) => (
                            <span key={o} className={o === c.falas[2] && step >= FALAS[2] ? "on" : undefined}>
                              {o}{" "}
                            </span>
                          ))}
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="demo-side">
            <div className="glass acc demo-agenda">
              <div className="demo-head">
                <p>{c.quadro}</p>
              </div>
              <ul key={cena}>
                {[...c.linhas, c.novo].map(([item, estado], i) => (
                  <li key={item} className={i === c.linhas.length ? (pronto ? "new" : "wait") : undefined}>
                    <b>{item}</b>
                    <span>{estado}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="demo-note">Simulação.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
