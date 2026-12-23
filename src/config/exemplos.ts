import type { StaticImageData } from "next/image";
import fornoCelular from "@/assets/exemplo-forno-celular.jpg";
import fornoDesktop from "@/assets/exemplo-forno-desktop.jpg";
import navalhaCelular from "@/assets/case-navalha-celular.jpg";
import navalhaDesktop from "@/assets/case-navalha-desktop.jpg";

// SITES DE EXEMPLO. Para pôr outro (ex.: o lava-car), publique, tire as fotos (1600x1000 e 390x844) e adicione aqui.

export interface Exemplo {
  nome: string;
  tipo: string;
  url: string;
  texto: string;
  desktop: StaticImageData;
  celular: StaticImageData;
  /** Descrição da foto do computador, para quem usa leitor de tela. */
  alt: string;
}

export const exemplos = {
  navalha: {
    nome: "Navalha Studio",
    tipo: "Barbearia",
    url: "https://navalha-studio-seven.vercel.app",
    texto: "Agenda online. Abre e marca um horário pra testar.",
    desktop: navalhaDesktop,
    celular: navalhaCelular,
    alt: "Site da Navalha Studio no computador: título “Corte certo, sem fila.” ao lado do formulário de agendamento, com serviços, dias e horários.",
  },
  forno: {
    nome: "Forno Norte",
    tipo: "Pizzaria",
    url: "https://forno-norte.vercel.app",
    texto: "Cardápio com pedido pelo WhatsApp. Abre e monta uma pizza pra testar.",
    desktop: fornoDesktop,
    celular: fornoCelular,
    alt: "Site da Forno Norte no computador: título “Monte a sua pizza.”, o desenho da pizza e as opções de tamanho, sabor e borda com os preços.",
  },
} satisfies Record<string, Exemplo>;

export type ExemploId = keyof typeof exemplos;
