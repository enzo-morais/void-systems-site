// PREVIEW DE LINK (Open Graph / Twitter card) E TÍTULOS DAS PÁGINAS: o único arquivo para editar.
//
// O que está aqui aparece quando o link do site é enviado no Discord, WhatsApp, Telegram, X etc., e nos resultados do Google.
// Nada disso mexe no layout nem nas cores do site.
//
// Como editar:
//  - Textos de cada página: `pages` (título e descrição). A home usa `pages.home`.
//  - O preview é só texto (título e descrição): o site não usa imagem de compartilhamento.
//  - Endereço do site: SITE_URL em src/config/store.ts (o canonical e as URLs absolutas saem dele).
//  - Cor da barrinha do embed no Discord: `themeColor`.
//
// Páginas privadas (painel, perfil, login, meus bots, bots hospedados) NÃO usam este arquivo: ficam com noindex e sem preview.

import type { Metadata } from "next";
import { SITE_URL } from "./store";

export const SITE_NAME = "VØID Systems";

/** Cor da barrinha do embed no Discord e da barra do navegador no celular. */
export const themeColor = "#0a0a0a";

export interface PageSeo {
  title: string;
  description: string;
}

/** Título e descrição de cada página pública. A chave é o nome usado em pageMetadata("..."). */
export const pages = {
  home: {
    title: "VØID Systems: sites e atendimento com IA no WhatsApp",
    description: "Sites, agendamento online e atendimento com IA no WhatsApp para pequenos negócios. O cliente marca sozinho e você acompanha pelo painel. Peça um orçamento.",
  },
  bots: {
    title: "Bots de Discord | VØID Systems",
    description: "Informações para quem já é cliente de bots da VØID Systems. Não estamos pegando projetos novos de bot.",
  },
  "como-funciona": {
    title: "Como funciona | VØID Systems",
    description: "Da conversa no WhatsApp ao site no ar em quatro passos: conversa, protótipo, ajustes e publicação.",
  },
  clientes: {
    title: "Clientes | VØID Systems",
    description: "Quem já trabalhou com a VØID Systems e a Navalha Studio, projeto demonstrativo com site, agendamento e IA no WhatsApp.",
  },
  faq: {
    title: "Dúvidas | VØID Systems",
    description: "Prazo, pagamento, agendamento online e atendimento com IA no WhatsApp: as dúvidas mais comuns antes de contratar.",
  },
  sobre: {
    title: "Sobre | VØID Systems",
    description: "A VØID Systems cria sites e automação de WhatsApp para pequenos negócios: barbearia, lava-car, lanchonete, loja e outros.",
  },
  equipe: {
    title: "Trabalhe com a gente | VØID Systems",
    description: "Candidate-se para vender sites e automação de WhatsApp da VØID Systems: comissão por venda e horário flexível.",
  },
  termos: {
    title: "Termos de Uso | VØID Systems",
    description: "Termos de uso dos sites e da automação de WhatsApp da VØID Systems: contratação, pagamento, cancelamento e responsabilidades.",
  },
  privacidade: {
    title: "Política de Privacidade | VØID Systems",
    description: "Como a VØID Systems trata dados pessoais, para quê, por quanto tempo e como você exerce os seus direitos (LGPD).",
  },
  reembolso: {
    title: "Política de Reembolso | VØID Systems",
    description: "Direito de arrependimento em até 7 dias, cancelamento e o que acontece se o serviço falhar.",
  },
} satisfies Record<string, PageSeo>;

export type PageKey = keyof typeof pages;

/** Caminho (canonical) de cada página. */
const paths: Record<PageKey, string> = {
  home: "/",
  bots: "/bots",
  "como-funciona": "/como-funciona",
  clientes: "/clientes",
  faq: "/faq",
  sobre: "/sobre",
  equipe: "/equipe",
  termos: "/termos",
  privacidade: "/privacidade",
  reembolso: "/reembolso",
};

/** Metadados completos de uma página pública: título, descrição, canonical, Open Graph e Twitter card (só texto). `index = false` tira a página do Google. */
export function buildMetadata(seo: PageSeo, path: string, index = true): Metadata {
  const url = `${SITE_URL}${path === "/" ? "/" : path}`;
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: url },
    ...(index ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      title: seo.title,
      description: seo.description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: "pt_BR",
    },
    twitter: {
      card: "summary", // sem imagem: o cartão grande ficaria vazio
      title: seo.title,
      description: seo.description,
    },
  };
}

/** Atalho para as páginas da lista `pages`. */
export const pageMetadata = (key: PageKey): Metadata => buildMetadata(pages[key], paths[key], key !== "bots");
