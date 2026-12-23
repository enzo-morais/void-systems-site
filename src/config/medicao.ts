// O QUE O SITE MEDE. O contrato completo com o dashboard está em docs/API_DASHBOARD.md: mudou aqui, mude lá.
// Nada aqui identifica a pessoa: sem nome, telefone, IP ou cookie.

export const TIPOS = ["visita", "clique_whatsapp", "clique_exemplo"] as const;
export type Tipo = (typeof TIPOS)[number];

/** O que o navegador manda para /api/evento. */
export interface EventoNavegador {
  tipo: Tipo;
  /** Caminho da página, sem o que vem depois de "?". */
  pagina: string;
  /** Endereço de onde a pessoa veio (só na primeira página da visita). */
  origem?: string;
  /** Mensagem pronta do botão clicado (só em clique_whatsapp). */
  mensagem?: string;
  /** Nome do site de exemplo aberto (só em clique_exemplo). */
  exemplo?: string;
  /** Marcação de campanha do link (?utm_source=...), se houver. */
  campanha?: { fonte?: string; meio?: string; nome?: string };
}
