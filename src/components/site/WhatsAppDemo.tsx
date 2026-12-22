"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Bell, RotateCcw, SkipForward } from "lucide-react";

interface Message {
  from: "cliente" | "ia";
  text: string;
  /** Horários oferecidos, mostrados como botões. */
  slots?: string[];
  /** Passo em que a mensagem aparece (na IA, o passo anterior mostra "digitando"). */
  at: number;
}

const messages: Message[] = [
  { from: "cliente", at: 1, text: "Oi, tem horário sexta de tarde pra cortar o cabelo?" },
  { from: "ia", at: 3, text: "Oi! Na sexta à tarde estes estão livres. Qual fica melhor?", slots: ["14:00", "15:30", "17:00"] },
  { from: "cliente", at: 4, text: "15:30" },
  { from: "ia", at: 6, text: "Corte na sexta, às 15:30. Posso confirmar?" },
  { from: "cliente", at: 7, text: "Pode sim" },
  { from: "ia", at: 9, text: "Marcado! Sexta, às 15:30. Uma hora antes eu te lembro por aqui." },
];

const agenda = [
  { time: "13:00", busy: true },
  { time: "14:00" },
  { time: "15:30", booked: true },
  { time: "17:00" },
  { time: "18:00", busy: true },
];

/** Tempo (ms) de espera antes de cada passo, do 1 ao último. */
const DELAYS = [500, 1100, 1600, 1900, 1000, 1500, 1700, 900, 1500, 1200];
const END = DELAYS.length;
const BOOKED_AT = 9;

/**
 * Simulação da conversa: o cliente pede, a IA oferece horários, confirma e a agenda do dono se preenche ao lado.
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
          <h2 id="titulo-demo">Do &ldquo;oi&rdquo; ao horário marcado</h2>
          <p>O cliente escreve do jeito dele. A IA resolve e a sua agenda se preenche sozinha.</p>
        </div>

        <div className="g12 demo">
          <div className="glass acc demo-chat" ref={chat}>
            <div className="demo-head">
              <p>Conversa no WhatsApp</p>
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
                          <span key={s} className={s === "15:30" && step >= 4 ? "on" : undefined}>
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
                <p>Sua agenda, sexta</p>
              </div>
              <ul>
                {agenda.map((a) => {
                  const filled = a.booked && booked;
                  return (
                    <li key={a.time} className={filled ? "new" : a.busy ? "busy" : undefined}>
                      <b>{a.time}</b>
                      <span>{filled ? "Corte, pelo WhatsApp" : a.busy ? "Ocupado" : "Livre"}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <p className="glass demo-notice">
              <Bell size={18} aria-hidden="true" />
              {step >= END ? (
                <span>
                  Aviso pra você: <b>horário novo, sexta às 15:30</b>
                </span>
              ) : (
                <span>Nenhum aviso novo</span>
              )}
            </p>
            <p className="demo-note">Simulação, pra mostrar como funciona.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
