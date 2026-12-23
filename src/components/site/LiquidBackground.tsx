"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Pause, Play } from "lucide-react";
import { startLiquid } from "./liquid";

const STORAGE_KEY = "lg-paused";

// Estado do botão "Pausar fundo": lembra a escolha; sem escolha, segue o prefers-reduced-motion.
let paused: boolean | null = null;
const listeners = new Set<() => void>();
function readPaused(): boolean {
  if (paused === null) {
    paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved !== null) paused = saved === "1";
    } catch { /* armazenamento bloqueado */ }
  }
  return paused;
}
function togglePaused() {
  paused = !readPaused();
  try {
    localStorage.setItem(STORAGE_KEY, paused ? "1" : "0");
  } catch { /* armazenamento bloqueado */ }
  listeners.forEach((l) => l());
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

/** Canvas do fundo líquido, mais os dois efeitos do vidro: brilho que segue o mouse e cartões que se materializam. */
export function LiquidBackground() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-transparency: reduce)").matches) root.classList.add("solid");
    if (!canvas.current) return;
    return startLiquid(canvas.current, { isPaused: readPaused, onUnsupported: () => root.classList.add("nogl") });
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      let el = (e.target as Element | null)?.closest?.<HTMLElement>(".glass, .bar, .btn") ?? null;
      while (el) {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
        el = el.parentElement?.closest<HTMLElement>(".glass, .bar") ?? null;
      }
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  // só os cartões que ainda estão abaixo da tela entram com fade
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add("in");
          io.unobserve(en.target);
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    const waiting = [...document.querySelectorAll<HTMLElement>(".lg main .glass")].filter((el) => el.getBoundingClientRect().top >= window.innerHeight * 0.9);
    waiting.forEach((el) => {
      el.classList.add("mz");
      io.observe(el);
    });
    return () => {
      io.disconnect();
      waiting.forEach((el) => el.classList.remove("mz", "in"));
    };
  }, [pathname]);

  return <canvas ref={canvas} className="liquid" aria-hidden="true" />;
}

export function PauseButton() {
  const isPaused = useSyncExternalStore(subscribe, readPaused, () => false);
  const Icon = isPaused ? Play : Pause;
  return (
    <button type="button" className="pause glass" data-paused={isPaused || undefined} onClick={togglePaused}>
      <Icon size={16} fill="currentColor" strokeWidth={0} aria-hidden="true" />
      {isPaused ? "Animar fundo" : "Pausar fundo"}
    </button>
  );
}
