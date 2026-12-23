"use client";

import { useEffect, useRef, useState } from "react";
import { BedDouble, Building2, Car, Cookie, CupSoda, Droplets, Footprints, Gem, House, Pizza, Plus, Sandwich, Search, Shirt, ShoppingBag, Wrench, type LucideIcon } from "lucide-react";

/** Tempo (ms) que cada exemplo fica na tela antes de passar para o próximo. */
const TROCA = 4500;

type Item = { nome: string; icon: LucideIcon };

function Lista({ titulo, itens, botao }: { titulo: string; itens: Item[]; botao: string }) {
  return (
    <>
      <p className="pv-title">{titulo}</p>
      <ul className="pv-menu">
        {itens.map(({ nome, icon: Icon }) => (
          <li key={nome}>
            <Icon size={22} strokeWidth={1.6} />
            {nome}
            <Plus size={18} />
          </li>
        ))}
      </ul>
      <span className="pv-btn">{botao}</span>
    </>
  );
}

const Lanchonete = () => <Lista titulo="Bateu a fome?" botao="Fazer pedido" itens={[{ nome: "Lanches", icon: Sandwich }, { nome: "Pizzas", icon: Pizza }, { nome: "Bebidas", icon: CupSoda }]} />;
const Pizzaria = () => <Lista titulo="Monte a sua pizza." botao="Fazer pedido" itens={[{ nome: "Tradicionais", icon: Pizza }, { nome: "Doces", icon: Cookie }, { nome: "Bebidas", icon: CupSoda }]} />;
const Oficina = () => <Lista titulo="Seu carro em dia." botao="Pedir orçamento" itens={[{ nome: "Revisão", icon: Wrench }, { nome: "Troca de óleo", icon: Droplets }, { nome: "Lavagem", icon: Car }]} />;

function Loja() {
  return (
    <>
      <div className="pv-bar">
        <b>Nova coleção</b>
        <span>
          <ShoppingBag size={20} strokeWidth={1.6} />
        </span>
      </div>
      <ul className="pv-shop">
        <li>
          <Shirt size={72} strokeWidth={1} />
          Camisetas
        </li>
        <li>
          <Footprints size={34} strokeWidth={1.3} />
          Calçados
        </li>
        <li>
          <Gem size={34} strokeWidth={1.3} />
          Acessórios
        </li>
      </ul>
    </>
  );
}

function Imobiliaria() {
  return (
    <>
      <p className="pv-title">Ache o seu lar.</p>
      <div className="pv-search">
        <Search size={18} />
        Bairro ou cidade
        <span>Buscar</span>
      </div>
      <ul className="pv-homes">
        <li>
          <House size={40} strokeWidth={1.1} />
          <b>Casa</b>
          <small>
            <BedDouble size={15} /> 3 <Car size={15} /> 2
          </small>
        </li>
        <li>
          <Building2 size={40} strokeWidth={1.1} />
          <b>Apartamento</b>
          <small>
            <BedDouble size={15} /> 2 <Car size={15} /> 1
          </small>
        </li>
      </ul>
    </>
  );
}

function Agenda({ titulo }: { titulo: string }) {
  return (
    <>
      <p className="pv-title">{titulo}</p>
      <ul className="pv-days">
        {["Ter", "Qua", "Qui", "Sex", "Sáb"].map((d) => (
          <li key={d} className={d === "Qui" ? "on" : undefined}>
            {d}
          </li>
        ))}
      </ul>
      <ul className="pv-hours">
        {["9:00", "10:30", "13:00", "14:30", "16:00", "17:30"].map((h) => (
          <li key={h} className={h === "14:30" ? "on" : undefined}>
            {h}
          </li>
        ))}
      </ul>
    </>
  );
}

const Barbearia = () => <Agenda titulo="Seu corte, na sua hora." />;
const Clinica = () => <Agenda titulo="Marque a sua consulta." />;

const minis = {
  barbearia: { classe: "pv-barber", Site: Barbearia },
  clinica: { classe: "pv-barber", Site: Clinica },
  pizzaria: { classe: "pv-food", Site: Pizzaria },
  oficina: { classe: "pv-food", Site: Oficina },
  loja: { classe: "pv-store", Site: Loja },
  imobiliaria: { classe: "pv-estate", Site: Imobiliaria },
};
export type Mini = keyof typeof minis;

/** Uma miniatura só, para as páginas por tipo de negócio. */
export function SiteMini({ tipo }: { tipo: Mini }) {
  const { classe, Site } = minis[tipo];
  return (
    <div className={`pv ${classe} on`} role="img" aria-label="Exemplo de site">
      <Site />
    </div>
  );
}

const exemplos = [
  { nome: "Lanchonete", classe: "pv-food", Site: Lanchonete },
  { nome: "Loja", classe: "pv-store", Site: Loja },
  { nome: "Imobiliária", classe: "pv-estate", Site: Imobiliaria },
  { nome: "Barbearia", classe: "pv-barber", Site: Barbearia },
];

/**
 * Miniaturas de site, uma com layout próprio para cada negócio. Trocam sozinhas enquanto estão na tela;
 * param com o mouse ou o foco em cima, quando a pessoa escolhe uma aba e com movimento reduzido.
 */
export function SitePreview() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [held, setHeld] = useState(false);
  const [chosen, setChosen] = useState(false);

  useEffect(() => {
    if (!root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || held || chosen) return;
    const t = window.setTimeout(() => setActive((active + 1) % exemplos.length), TROCA);
    return () => window.clearTimeout(t);
  }, [active, visible, held, chosen]);

  return (
    <div ref={root} onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      <div className="pv-tabs" role="group" aria-label="Ver exemplo de site para">
        {exemplos.map((e, i) => (
          <button
            key={e.nome}
            type="button"
            aria-pressed={i === active}
            onClick={() => {
              setActive(i);
              setChosen(true);
            }}
          >
            {e.nome}
          </button>
        ))}
      </div>
      {/* todos ocupam a mesma célula: a altura não muda na troca */}
      <div className="pvs">
        {exemplos.map(({ nome, classe, Site }, i) => (
          <div key={nome} className={`pv ${classe}${i === active ? " on" : ""}`} role="img" aria-label={`Exemplo de site para ${nome.toLowerCase()}`}>
            <Site />
          </div>
        ))}
      </div>
    </div>
  );
}
