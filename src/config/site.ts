// Conteúdo editável do site: passos, dúvidas e clientes. Altere aqui, sem mexer nos componentes.
import { POLICY } from "./legal";

/** "Como funciona": a home usa título e resumo; a página /como-funciona usa também o detalhe. */
export const passos = [
  {
    titulo: "Conversa",
    resumo: "Você conta o que precisa.",
    detalhe: "A gente entende como você atende hoje, o que dá trabalho e o que faz sentido automatizar. Daí sai um orçamento com o que está incluído e o prazo.",
  },
  {
    titulo: "Protótipo",
    resumo: "Você testa uma primeira versão.",
    detalhe: "Em vez de explicar no papel, a gente mostra: um link que você abre, clica e testa como se fosse um cliente seu.",
  },
  {
    titulo: "Ajustes",
    resumo: "Você diz o que mudar e a gente acerta.",
    detalhe: "Textos, fotos, serviços, preços, horários e o jeito das mensagens. É aqui que o projeto fica com a cara do seu negócio.",
  },
  {
    titulo: "No ar",
    resumo: "O site é publicado.",
    detalhe: "A gente publica, testa um agendamento de ponta a ponta com você e mostra como usar o painel no dia a dia.",
  },
];

/** O que ajuda ter em mãos para começar (página /como-funciona). */
export const paraComecar = [
  { titulo: "Serviços e preços", desc: "A lista do que você oferece e quanto tempo leva cada um." },
  { titulo: "Dias e horários", desc: "Quando você atende, com pausas e folgas." },
  { titulo: "Fotos e logo", desc: "Se tiver. Se não tiver, a gente começa sem." },
  { titulo: "Um número de WhatsApp", desc: "O que vai conversar com os seus clientes." },
];

/** Dúvidas. As marcadas com `home` aparecem na página inicial; todas aparecem em /faq. */
export const duvidas: { q: string; a: string; home?: boolean }[] = [
  { home: true, q: "Quanto tempo leva pra ficar pronto?", a: "Depende do que entra no projeto: um site simples sai antes de um site com agendamento. O prazo é combinado no orçamento, antes de começar." },
  { home: true, q: "Preciso já ter um site?", a: "Não. A gente faz do zero. Se você já tem um, manda o link na conversa e a gente vê o que dá pra aproveitar." },
  { home: true, q: "Quanto custa?", a: "É sob orçamento, porque cada negócio precisa de uma coisa. Você recebe o valor e o que está incluído antes de decidir, sem compromisso." },
  { home: true, q: "Como eu pago?", a: "Por Pix, cartão, boleto e outras formas." },
  { q: "O WhatsApp marca horário sozinho?", a: "Sim, com inteligência artificial. Ela consulta os horários livres da sua agenda e sempre pede a confirmação do cliente antes de marcar, remarcar ou cancelar." },
  { q: "O meu cliente precisa criar conta?", a: "Não. Ele coloca o número do WhatsApp e um código, e faz isso uma vez só. Sem senha e sem aplicativo." },
  { q: "Como eu acompanho os agendamentos?", a: "Pelo painel do dono, que mostra a agenda do dia ao vivo. Você também recebe um aviso no WhatsApp quando alguém marca um horário novo." },
  { q: "Posso contratar só o site?", a: "Pode. Agenda e WhatsApp automático entram se fizerem sentido pra você." },
  { q: "Posso desistir depois de contratar?", a: `Sim. Você tem ${POLICY.ARREPENDIMENTO_DIAS} dias corridos pra desistir sem dar motivo e receber o valor de volta. Os detalhes estão na Política de Reembolso.` },
];

/** Quem faz a VØID (página /sobre). `funcao` e `texto` são opcionais: aparecem quando forem preenchidos. */
export const equipe: { nome: string; funcao?: string; texto?: string }[] = [{ nome: "Enzo" }, { nome: "Eduardo" }, { nome: "Ryan" }];

/** Clientes atendidos (página /clientes). Só clientes reais. */
export const clientes = [
  { nome: "Rust Brasil", oque: "Site" },
  { nome: "Junin", oque: "Vídeos de Rust" },
];
