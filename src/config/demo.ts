// Conversas de exemplo da demonstração da home. São simulações: sem preços e sem nomes de pessoas.

export interface Cenario {
  negocio: string;
  /** Seis falas, alternando cliente e atendimento (começa pelo cliente). A terceira é a opção escolhida. */
  falas: [string, string, string, string, string, string];
  /** Opções oferecidas na segunda fala. Uma delas precisa ser igual à terceira fala. */
  opcoes: [string, string];
  /** Quadro do dono, ao lado da conversa. */
  quadro: string;
  linhas: [string, string][];
  /** Linha que entra no quadro quando a conversa termina. */
  novo: [string, string];
}

export const cenarios: Cenario[] = [
  {
    negocio: "Imobiliária",
    falas: ["Oi, vi a casa do centro no site", "Ela está disponível! Quer visitar?", "Sábado", "Sábado às 10h. Posso marcar?", "Pode sim", "Visita marcada! Até sábado."],
    opcoes: ["Sexta", "Sábado"],
    quadro: "Suas visitas",
    linhas: [["Apartamento novo", "Feita"], ["Sobrado", "Hoje, 15h"], ["Terreno", "Sexta, 9h"]],
    novo: ["Casa do centro", "Sábado, 10h"],
  },
  {
    negocio: "Loja de roupas",
    falas: ["Tem a jaqueta preta no M?", "Tem sim! Como prefere receber?", "Retirar", "Separo uma no M pra você?", "Separa, por favor", "Separada! É só passar na loja."],
    opcoes: ["Entrega", "Retirar"],
    quadro: "Suas vendas",
    linhas: [["Vestido azul", "Entregue"], ["Tênis branco", "A caminho"], ["2 camisetas", "Separando"]],
    novo: ["Jaqueta preta M", "Pra retirar"],
  },
  {
    negocio: "Oficina",
    falas: ["Meu carro tá com barulho", "Vamos ver isso. Qual período?", "Manhã", "Amanhã às 8h. Posso marcar?", "Pode marcar", "Marcado! Te esperamos amanhã."],
    opcoes: ["Manhã", "Tarde"],
    quadro: "Sua oficina",
    linhas: [["Troca de óleo", "Pronto"], ["Freios", "Em serviço"], ["Alinhamento", "Hoje, 16h"]],
    novo: ["Verificar barulho", "Amanhã, 8h"],
  },
  {
    negocio: "Clínica",
    falas: ["Oi, queria marcar uma consulta", "Claro! É a sua primeira vez?", "Sim", "Tenho terça às 14h. Serve?", "Serve sim", "Consulta marcada! Até terça."],
    opcoes: ["Sim", "Não"],
    quadro: "Sua agenda",
    linhas: [["Retorno", "Atendido"], ["Avaliação", "Hoje, 11h"], ["Consulta", "Hoje, 15h"]],
    novo: ["Primeira consulta", "Terça, 14h"],
  },
  {
    negocio: "Pizzaria",
    falas: ["Oi, quero uma pizza grande", "Boa! Entrega ou retirada?", "Entrega", "Meia calabresa, meia queijo?", "Isso mesmo", "Pedido feito! Aviso quando sair."],
    opcoes: ["Entrega", "Retirada"],
    quadro: "Seus pedidos",
    linhas: [["2 pizzas médias", "Entregue"], ["1 pizza doce", "Saiu"], ["3 esfihas", "No forno"]],
    novo: ["1 pizza grande", "Pedido novo"],
  },
];
