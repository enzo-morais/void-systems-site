// PREVIEW DE LINK (Open Graph / Twitter card) E TÍTULOS DAS PÁGINAS: o único arquivo para editar.
//
// O que está aqui aparece quando o link do site é enviado no WhatsApp, Telegram, X etc., e nos resultados do Google.
// Nada disso mexe no layout nem nas cores do site.
//
// Como editar:
//  - Textos de cada página: `pages` (título e descrição). A home usa `pages.home`.
//  - A imagem do preview é public/compartilhar.jpg (1200x630), a mesma em todas as páginas.
//  - As páginas por tipo de negócio têm o título e a descrição em src/config/negocios.ts.
//  - Endereço do site: SITE_URL em src/config/store.ts (o canonical e as URLs absolutas saem dele).
//  - Cor da barra do navegador no celular: `themeColor`.

import type { Metadata } from "next";
import { WHATSAPP_CONTATO } from "./contato";
import { equipe } from "./site";
import { SITE_URL } from "./store";

export const SITE_NAME = "VØID Systems";

/** Cor da barra do navegador no celular. */
export const themeColor = "#0a0a0a";

/** Imagem que aparece quando o link é compartilhado. */
const IMAGEM = { url: "/compartilhar.jpg", width: 1200, height: 630, alt: "Seu negócio no ar. Sites, automações e sistemas, VØID Systems" };

export const ORGANIZACAO_ID = `${SITE_URL}/#empresa`;

/** Quem somos, para o Google (schema.org). "VOID Systems" entra porque muita gente digita sem o Ø. */
export const organizacao = {
  "@type": "Organization",
  "@id": ORGANIZACAO_ID,
  name: SITE_NAME,
  alternateName: ["VOID Systems", "Void Systems"],
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  image: `${SITE_URL}${IMAGEM.url}`,
  description: "Criação de sites, automação de WhatsApp e sistemas sob medida para pequenos negócios.",
  areaServed: { "@type": "Country", name: "Brasil" },
  member: equipe.map((p) => ({ "@type": "Person", name: p.nome })),
  contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: `+${WHATSAPP_CONTATO}`, availableLanguage: "Portuguese" },
};

export const website = { "@type": "WebSite", name: SITE_NAME, alternateName: "VOID Systems", url: SITE_URL, inLanguage: "pt-BR", publisher: { "@id": ORGANIZACAO_ID } };

export interface PageSeo {
  title: string;
  description: string;
}

/** Título e descrição de cada página pública. A chave é o nome usado em pageMetadata("..."). */
export const pages = {
  home: {
    title: "Criação de sites e automação de WhatsApp | VØID Systems",
    description: "Sites, automação de WhatsApp e sistemas feitos sob medida para o seu negócio: agenda online, cardápio, catálogo e mais. Peça um orçamento sem compromisso.",
  },
  negocios: {
    title: "Site para o seu tipo de negócio | VØID Systems",
    description: "Sites para barbearia, pizzaria, loja, clínica, imobiliária e oficina, e automação de WhatsApp. Veja o que dá pra fazer no seu.",
  },
  "como-funciona": {
    title: "Como funciona | VØID Systems",
    description: "Da conversa no WhatsApp ao site no ar em quatro passos: conversa, protótipo, ajustes e publicação.",
  },
  clientes: {
    title: "Clientes | VØID Systems",
    description: "Quem já trabalhou com a VØID Systems e a Navalha Studio, projeto demonstrativo de site com agenda online.",
  },
  faq: {
    title: "Dúvidas | VØID Systems",
    description: "Prazo, preço, pagamento e agenda online: as dúvidas mais comuns antes de contratar.",
  },
  sobre: {
    title: "Sobre | VØID Systems",
    description: "A VØID Systems cria sites e automação de WhatsApp para pequenos negócios: barbearia, lava-car, lanchonete, loja e outros.",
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
  negocios: "/negocios",
  "como-funciona": "/como-funciona",
  clientes: "/clientes",
  faq: "/faq",
  sobre: "/sobre",
  termos: "/termos",
  privacidade: "/privacidade",
  reembolso: "/reembolso",
};

/** Metadados completos de uma página pública: título, descrição, canonical, Open Graph e Twitter card. */
export function buildMetadata(seo: PageSeo, path: string): Metadata {
  const url = `${SITE_URL}${path === "/" ? "/" : path}`;
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: url },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: "pt_BR",
      images: [IMAGEM],
    },
    twitter: {
      card: "summary_large_image",
      images: [IMAGEM.url],
      title: seo.title,
      description: seo.description,
    },
  };
}

/** Atalho para as páginas da lista `pages`. */
export const pageMetadata = (key: PageKey): Metadata => buildMetadata(pages[key], paths[key]);
