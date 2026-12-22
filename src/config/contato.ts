// CONTATO PRINCIPAL: WhatsApp. Troque o número aqui e o site todo acompanha.
// O Discord (contato secundário) fica em src/config/store.ts.

/** Só dígitos: 55 (Brasil) + DDD + número. */
export const WHATSAPP_CONTATO = "5543920036280";

/** O mesmo número do jeito que aparece na tela. */
export const WHATSAPP_EXIBICAO = WHATSAPP_CONTATO.replace(/^55(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");

/** Site demonstrativo mostrado como exemplo. */
export const CASE_URL = "https://navalha-studio-seven.vercel.app";

/** Mensagens que já vão escritas quando a pessoa abre a conversa. */
export const MENSAGENS = {
  orcamento: "Oi! Vi o site da VØID e quero um orçamento.",
  duvida: "Oi! Vi o site da VØID e tenho uma dúvida.",
} as const;

/** Link que abre a conversa no WhatsApp com a mensagem pronta. */
export function linkWhatsApp(mensagem: string = MENSAGENS.orcamento): string {
  return `https://wa.me/${WHATSAPP_CONTATO}?text=${encodeURIComponent(mensagem)}`;
}
