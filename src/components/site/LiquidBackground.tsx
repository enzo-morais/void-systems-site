"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { startLiquid } from "./liquid";

/** Canvas do fundo líquido, mais os dois efeitos do vidro: brilho que segue o mouse e cartões que se materializam. */
export function LiquidBackground() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-transparency: reduce)").matches) root.classList.add("solid");
    if (!canvas.current) return;
    return startLiquid(canvas.current, () => root.classList.add("nogl"));
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      let el = (e.target as Element | null)?.closest?.<HTMLElement>(".glass, .bar") ?? null;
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
