"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { Menu, X } from "lucide-react";
import { linkWhatsApp } from "@/config/contato";
import { installLens } from "./lens";

const navLinks = [
  { href: "/#servicos", label: "Serviços" },
  { href: "/#exemplo", label: "Exemplo" },
  { href: "/como-funciona", label: "Como funciona" },
  { href: "/clientes", label: "Clientes" },
  { href: "/faq", label: "Dúvidas" },
];

export function SiteHeader() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isStaff = (session?.user as { isStaff?: boolean } | undefined)?.isStaff === true;
  const account = session ? { href: "/perfil", label: "Perfil" } : { href: "/login", label: "Entrar" };

  useEffect(() => (bar.current ? installLens(bar.current) : undefined), []);

  // no topo a barra é solta e larga; ao rolar vira a peça de vidro flutuante
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);
  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <header className={scrolled ? "top scrolled" : "top"}>
      {/* lente da barra: o mapa de deslocamento é gerado em lens.ts, no tamanho dela */}
      <svg width="0" height="0" className="lens" aria-hidden="true" focusable="false">
        <filter id="lens" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" colorInterpolationFilters="sRGB" x="0" y="0" width="100" height="60">
          <feImage id="lensmap" x="0" y="0" width="100" height="60" preserveAspectRatio="none" result="m" />
          <feDisplacementMap in="SourceGraphic" in2="m" scale="70" xChannelSelector="R" yChannelSelector="G" result="d" />
          <feGaussianBlur in="d" stdDeviation="1.2" />
        </filter>
      </svg>

      <div className="bar" ref={bar}>
        <Link href="/" className="logo" aria-label="VØID Systems, início" onClick={close}>
          VØID <span>Systems</span>
        </Link>

        <nav className="bar-nav" aria-label="Principal">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} aria-current={current(l.href)}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="bar-right">
          {isStaff && (
            <Link href="/dashboard" className="bar-link">
              Painel
            </Link>
          )}
          <Link href={account.href} className="bar-link" aria-current={current(account.href)}>
            {account.label}
          </Link>
          <a href={linkWhatsApp()} target="_blank" rel="noopener noreferrer" className="btn p">
            <span className="only-wide">Pedir orçamento</span>
            <span className="only-narrow">Orçamento</span>
          </a>
          <button ref={toggle} type="button" className="menu-btn" aria-expanded={open} aria-controls="menu-celular" aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen(!open)}>
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav id="menu-celular" className="drop" aria-label="Menu do celular" hidden={!open}>
        {[...navLinks, ...(isStaff ? [{ href: "/dashboard", label: "Painel da equipe" }] : []), account].map((l) => (
          <Link key={l.href} href={l.href} onClick={close} aria-current={current(l.href)}>
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
