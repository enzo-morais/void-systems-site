"use client";

import { useState } from "react";
import { Building2, CupSoda, Footprints, House, Pizza, Sandwich, Scissors, Shirt, ShoppingBag, Sparkles, Trees, User, type LucideIcon } from "lucide-react";

const kinds: { nome: string; titulo: string; botao: string; itens: { nome: string; icon: LucideIcon }[] }[] = [
  { nome: "Lanchonete", titulo: "Bateu a fome? Pede aqui.", botao: "Ver cardápio", itens: [{ nome: "Lanches", icon: Sandwich }, { nome: "Pizzas", icon: Pizza }, { nome: "Bebidas", icon: CupSoda }] },
  { nome: "Loja", titulo: "A coleção nova chegou.", botao: "Ver catálogo", itens: [{ nome: "Camisetas", icon: Shirt }, { nome: "Calçados", icon: Footprints }, { nome: "Acessórios", icon: ShoppingBag }] },
  { nome: "Imobiliária", titulo: "Ache o seu próximo lar.", botao: "Ver imóveis", itens: [{ nome: "Casas", icon: House }, { nome: "Apartamentos", icon: Building2 }, { nome: "Terrenos", icon: Trees }] },
  { nome: "Barbearia", titulo: "Seu corte, na sua hora.", botao: "Agendar", itens: [{ nome: "Corte", icon: Scissors }, { nome: "Barba", icon: User }, { nome: "Combo", icon: Sparkles }] },
];

/** Miniatura de site que muda conforme o tipo de negócio escolhido. */
export function SitePreview() {
  const [active, setActive] = useState(0);
  const k = kinds[active];
  return (
    <>
      <div className="pv-tabs" role="group" aria-label="Ver exemplo de site para">
        {kinds.map((o, i) => (
          <button key={o.nome} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            {o.nome}
          </button>
        ))}
      </div>
      <div className="pv" key={k.nome}>
        <p className="pv-title">{k.titulo}</p>
        <span className="pv-btn">{k.botao}</span>
        <ul>
          {k.itens.map(({ nome, icon: Icon }) => (
            <li key={nome}>
              <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
              {nome}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
