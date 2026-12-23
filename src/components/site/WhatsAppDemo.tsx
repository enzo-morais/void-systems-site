"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw, SkipForward } from "lucide-react";

interface Message {
  from: "cliente" | "ia";
  text: string;
  /** Opções oferecidas, mostradas como botões. */
  slots?: string[];
  /** Passo em que a mensagem aparece (na IA, o passo anterior mostra "digitando"). */
  at: number;
}

const messages: Message[] = [
  { from: "cliente", at: 1, text: "Oi, queria 2 x-salada" },
  { from: "ia", at: 3, text: "Anotado! Como prefere?", slots: ["Entrega", "Retirada"] },
  { from: "cliente", at: 4, text: "Entrega" },
  { from: "ia", at: 6, text: "2 x-salada pra entrega. Posso confirmar?" },
  { from: "cliente", at: 7, text: "Pode sim" },
  { from: "ia", at: 9, text: "Pedido confirmado! Aviso quando sair." },
];

const pedidos = [
  { item: "1 combo família", estado: "Entregue" },
  { item: "2 sucos", estado: "Entregue" },
  { item: "1 x-bacon", estado: "Saiu pra entrega" },
  { item: "3 pastéis", estado: "Em preparo" },
  { item: "2 x-salada", estado: "Pedido novo", novo: true },
];

/** Tempo (ms) de espera antes de cada passo, do 1 ao último. */
const DELAYS = [500, 1100, 1600, 1900, 1000, 1500, 1700, 900, 1500, 1200];
const END = DELAYS.length;
const BOOKED_AT = 9;

/**
 * Simulação da conversa: o cliente pede, a automação anota, confirma e o pedido aparece no painel do dono ao lado.
 * Roda uma vez, quando entra na tela. O HTML já sai completo: sem JavaScript ou com movimento reduzido, nada fica escondido.
 */
export function WhatsAppDemo() {
  const chat = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const [step, setStep] = useState(END);

  const play = useCallback(() => {
    window.clearTimeout(timer.current);
    setStep(0);
    const next = (n: number) => {
      if (n > END) return;
      timer.current = window.setTimeout(() => {
        setStep(n);
        next(n + 1);
      }, DELAYS[n - 1]);
    };
    next(1);
  }, []);

  const finish = () => {
    window.clearTimeout(timer.current);
    setStep(END);
  };

  useEffect(() => {
    const el = chat.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          play();
        } else setStep(0);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer.current);
    };
  }, [play]);

  const booked = step >= BOOKED_AT;
  const running = step < END;

  return (
    <section className="sec" aria-labelledby="titulo-demo">
      <div className="wrap">
        <div className="sec-top">
          <h2 id="titulo-demo">Do &ldquo;oi&rdquo; ao pedido feito</h2>
          <p>O cliente escreve, o pedido chega pronto.</p>
        </div>

        <div className="g12 demo">
          <div className="glass acc demo-chat" ref={chat}>
            <div className="demo-head">
              <p>Conversa</p>
              <button type="button" className="demo-btn" onClick={running ? finish : play}>
                {running ? <SkipForward size={16} aria-hidden="true" /> : <RotateCcw size={16} aria-hidden="true" />}
                {running ? "Mostrar tudo" : "Ver de novo"}
              </button>
            </div>
            <ol className="msgs">
              {messages.map((m) => (
                <li key={m.at} className={`msg msg-${m.from}${step >= m.at ? " on" : ""}`}>
                  {m.from === "ia" && step === m.at - 1 && (
                    <span className="typing" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  )}
                  <div className="bubble">
                    <span className="sr-only">{m.from === "ia" ? "Atendimento: " : "Cliente: "}</span>
                    {m.text}
                    {m.slots && (
                      <span className="msg-slots">
                        {m.slots.map((s) => (
                          <span key={s} className={s === "Entrega" && step >= 4 ? "on" : undefined}>
                            {s}{" "}
                          </span>
                        ))}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="demo-side">
            <div className="glass acc demo-agenda">
              <div className="demo-head">
                <p>Seus pedidos</p>
              </div>
              <ul>
                {pedidos.map((p) => (
                  <li key={p.item} className={p.novo ? (booked ? "new" : "wait") : undefined}>
                    <b>{p.item}</b>
                    <span>{p.estado}</span>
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
