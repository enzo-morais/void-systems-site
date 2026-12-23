// PÁGINAS POR TIPO DE NEGÓCIO (e a de automação): o que aparece no Google para cada busca.
// Cada página precisa ter texto próprio. Copiar uma e trocar só o nome do negócio faz o Google ignorar ou punir o site.
// O endereço da página é o `slug`. Página nova entra sozinha no sitemap e em /negocios.

import type { ExemploId } from "./exemplos";
import type { Mini } from "@/components/site/SitePreview";

export interface Negocio {
  slug: string;
  /** Nome curto, usado em listas e links. */
  nome: string;
  /** Título no Google (até uns 60 caracteres) e descrição (até uns 155). */
  seo: { title: string; description: string };
  titulo: string;
  lead: string;
  /** O problema do dia a dia e o que o site resolve. */
  dor: { titulo: string; texto: string; pontos: string[] };
  mini?: Mini;
  recursos: { titulo: string; desc: string }[];
  /** Nome do cenário em config/demo.ts. Sem ele, a conversa é sorteada. */
  cenario?: string;
  duvidas: { q: string; a: string }[];
  /** Mensagem que vai pronta para o WhatsApp. */
  mensagem: string;
  /** Site demonstrativo mostrado na página (config/exemplos.ts). */
  exemplo?: ExemploId;
}

export const negocios: Negocio[] = [
  {
    slug: "site-para-barbearia",
    nome: "Barbearia",
    seo: {
      title: "Site para barbearia com agenda online | VØID Systems",
      description: "Site para barbearia com agendamento online e WhatsApp automático: o cliente escolhe serviço, dia e horário sozinho. Teste um exemplo e peça o seu.",
    },
    titulo: "Site para barbearia",
    lead: "O cliente marca sozinho, e você não para o corte pra responder mensagem.",
    dor: {
      titulo: "Chega de marcar no meio do corte",
      texto: "Quem quer cortar o cabelo pergunta se tem horário, espera, e às vezes desiste. Com a agenda no site, ele vê o que está livre e marca na hora.",
      pontos: ["Só aparece horário livre de verdade", "Funciona até com a barbearia fechada", "Lembrete no WhatsApp antes do corte"],
    },
    mini: "barbearia",
    recursos: [
      { titulo: "Escolha do barbeiro", desc: "Cada um com a sua agenda, os seus serviços e as suas folgas." },
      { titulo: "Serviços com tempo certo", desc: "Corte, barba e combo ocupam o tempo que levam, sem horário encavalado." },
      { titulo: "Remarcar sem ligar", desc: "O cliente muda ou cancela pelo WhatsApp, e o horário volta a ficar livre." },
      { titulo: "Agenda do dia no celular", desc: "Você abre o painel e vê quem é o próximo." },
    ],
    cenario: "Barbearia",
    exemplo: "navalha",
    duvidas: [
      { q: "Funciona pra quem trabalha sozinho?", a: "Funciona. Com um barbeiro só, o cliente nem vê a escolha de profissional: vai direto pro serviço e o horário." },
      { q: "E quem prefere marcar pelo WhatsApp?", a: "Continua marcando. A automação consulta a mesma agenda do site, então os dois nunca dão o mesmo horário." },
      { q: "Consigo bloquear um horário?", a: "Sim. Almoço, folga e feriado saem da agenda, e ninguém consegue marcar ali." },
    ],
    mensagem: "Oi! Quero um site pra minha barbearia.",
  },
  {
    slug: "site-para-pizzaria",
    nome: "Pizzaria e lanchonete",
    exemplo: "forno",
    seo: {
      title: "Site para pizzaria e lanchonete com cardápio | VØID Systems",
      description: "Cardápio online próprio para pizzaria e lanchonete: o cliente monta o pedido no site e ele chega organizado pra você. Peça um orçamento.",
    },
    titulo: "Site para pizzaria e lanchonete",
    lead: "Um cardápio seu, onde o cliente monta o pedido e você recebe tudo escrito certinho.",
    dor: {
      titulo: "Pedido que chega pronto pra cozinha",
      texto: "Na hora do movimento, ler áudio, perguntar o sabor e confirmar o endereço toma o tempo de quem devia estar montando pizza. No site, o cliente responde tudo antes de enviar.",
      pontos: ["Tamanho, sabores e borda já escolhidos", "Entrega ou retirada definida no pedido", "Item em falta some do cardápio"],
    },
    mini: "pizzaria",
    recursos: [
      { titulo: "Cardápio fácil de mudar", desc: "Trocou um preço ou acabou um ingrediente? Você atualiza e já vale pro próximo pedido." },
      { titulo: "Meio a meio e adicionais", desc: "As combinações da sua casa, do jeito que você vende." },
      { titulo: "QR code na mesa", desc: "O mesmo cardápio serve pra quem está no salão." },
      { titulo: "Aviso de cada etapa", desc: "O cliente recebe no WhatsApp quando o pedido sai." },
    ],
    cenario: "Pizzaria",
    duvidas: [
      { q: "Preciso sair dos aplicativos de entrega?", a: "Não. O site é mais um canal, e é seu: dá pra usar os dois e mandar o link pra quem já é cliente." },
      { q: "Dá pra fechar o pedido fora do horário?", a: "Você define os dias e os horários. Com a casa fechada, o cardápio aparece, mas o pedido fica bloqueado." },
      { q: "Tenho muitos sabores. Tem limite?", a: "Não. A gente organiza por categoria pra ficar fácil de achar no celular." },
    ],
    mensagem: "Oi! Quero um site com cardápio pra minha pizzaria.",
  },
  {
    slug: "site-para-loja",
    nome: "Loja",
    seo: {
      title: "Site para loja com catálogo e WhatsApp | VØID Systems",
      description: "Site para loja de roupas, calçados e acessórios: catálogo com fotos, tamanhos e pedido direto no WhatsApp. Feito sob medida. Peça um orçamento.",
    },
    titulo: "Site para loja",
    lead: "Uma vitrine aberta o dia todo, com o pedido chegando direto pra você.",
    dor: {
      titulo: "Sua vitrine não cabe nos stories",
      texto: "Na rede social, a peça de ontem já sumiu e o cliente precisa perguntar preço e tamanho de tudo. No site, a coleção inteira fica organizada e com um link só.",
      pontos: ["Busca por categoria e tamanho", "Preço e estoque à vista", "Link de cada produto pra mandar no WhatsApp"],
    },
    mini: "loja",
    recursos: [
      { titulo: "Catálogo organizado", desc: "Fotos, cores e tamanhos separados, sem o cliente se perder." },
      { titulo: "Sacola", desc: "Ele junta as peças e manda um pedido só." },
      { titulo: "Retirada ou entrega", desc: "Você decide o que oferece e até onde entrega." },
      { titulo: "Coleção nova sem complicação", desc: "Você cadastra o produto pelo celular, com foto e preço." },
    ],
    cenario: "Loja de roupas",
    duvidas: [
      { q: "Tenho loja física. Vale a pena?", a: "Vale: muita gente olha antes de ir. O site mostra o que tem, o endereço e o horário, e o cliente já chega sabendo o que quer." },
      { q: "Preciso de fotos profissionais?", a: "Não pra começar. Foto de celular com boa luz e fundo limpo resolve, e a gente ajusta o tamanho." },
      { q: "Dá pra receber o pagamento pelo site?", a: "Dá. É uma parte do projeto que a gente combina no orçamento, conforme as formas de pagamento que você quer aceitar." },
    ],
    mensagem: "Oi! Quero um site pra minha loja.",
  },
  {
    slug: "site-para-clinica",
    nome: "Clínica e consultório",
    seo: {
      title: "Site para clínica com agendamento online | VØID Systems",
      description: "Site para clínica e consultório: apresente a equipe e as especialidades e deixe o paciente marcar pelo site ou WhatsApp. Peça um orçamento.",
    },
    titulo: "Site para clínica e consultório",
    lead: "O paciente conhece a equipe, tira as dúvidas básicas e marca sem precisar ligar.",
    dor: {
      titulo: "A recepção respira",
      texto: "Endereço, convênio, preparo e horário são as mesmas perguntas o dia inteiro. O site responde isso e deixa a recepção livre pra quem está na frente dela.",
      pontos: ["Convênios e preparo sempre à mão", "Agenda separada por profissional", "Confirmação no WhatsApp pra reduzir faltas"],
    },
    mini: "clinica",
    recursos: [
      { titulo: "Página de cada profissional", desc: "Formação, registro e o que atende, pra passar confiança antes da consulta." },
      { titulo: "Primeira vez ou retorno", desc: "Cada tipo de consulta com a sua duração." },
      { titulo: "Como chegar", desc: "Mapa, estacionamento e telefone num toque." },
      { titulo: "Só o dado necessário", desc: "Pra marcar bastam nome e contato. Informação de saúde fica pra consulta." },
    ],
    cenario: "Clínica",
    duvidas: [
      { q: "A automação dá orientação médica?", a: "Não. Ela cuida de horário, endereço e dúvidas de atendimento. Qualquer assunto de saúde é passado pra sua equipe." },
      { q: "Serve pra dentista, psicólogo e fisioterapeuta?", a: "Serve. O que muda são os serviços, a duração e o que cada conselho permite divulgar, e isso é visto com você antes de publicar." },
      { q: "E os dados dos pacientes?", a: "A gente pede o mínimo pra marcar, e só quem você autorizar acessa a agenda. Os detalhes estão na nossa Política de Privacidade." },
    ],
    mensagem: "Oi! Quero um site pra minha clínica.",
  },
  {
    slug: "site-para-imobiliaria",
    nome: "Imobiliária e corretor",
    seo: {
      title: "Site para imobiliária e corretor de imóveis | VØID Systems",
      description: "Site para imobiliária e corretor: imóveis com fotos e filtros, e visita marcada pelo WhatsApp. Feito sob medida pro seu jeito de vender.",
    },
    titulo: "Site para imobiliária",
    lead: "Seus imóveis num lugar só, com filtro de verdade e visita marcada pelo WhatsApp.",
    dor: {
      titulo: "O interessado certo, com o imóvel certo",
      texto: "Nos portais, o seu imóvel aparece ao lado do concorrente. No seu site, quem gostou de um imóvel vê os outros da sua carteira, e a conversa já chega dizendo qual ele quer.",
      pontos: ["Filtro por bairro, tipo e valor", "Link próprio de cada imóvel", "Mensagem que já diz qual é o imóvel"],
    },
    mini: "imobiliaria",
    recursos: [
      { titulo: "Página do imóvel", desc: "Galeria de fotos, medidas, quartos, vagas e o que tem por perto." },
      { titulo: "Venda e aluguel", desc: "Separados, cada um com as informações que importam." },
      { titulo: "Visita agendada", desc: "O interessado escolhe o dia, e o corretor recebe o aviso." },
      { titulo: "Captação de imóveis", desc: "Uma área pra quem quer anunciar com você." },
    ],
    cenario: "Imobiliária",
    duvidas: [
      { q: "Sou corretor autônomo. Serve pra mim?", a: "Serve. O site fica com o seu nome, a sua foto e o seu CRECI, e cresce junto com a sua carteira." },
      { q: "Quem cadastra os imóveis?", a: "Você ou a sua equipe, por um painel simples. Se vendeu, é só marcar, e ele sai da busca." },
      { q: "Já uso um sistema de imóveis. Dá pra ligar?", a: "Depende do sistema: muitos permitem. Manda o nome dele na conversa que a gente verifica antes do orçamento." },
    ],
    mensagem: "Oi! Quero um site pra minha imobiliária.",
  },
  {
    slug: "site-para-oficina",
    nome: "Oficina e lava-car",
    seo: {
      title: "Site para oficina mecânica e lava-car | VØID Systems",
      description: "Site para oficina e lava-car: serviços, pedido de orçamento com foto e aviso no WhatsApp quando o carro fica pronto. Peça um orçamento.",
    },
    titulo: "Site para oficina e lava-car",
    lead: "O cliente pede o orçamento, marca o dia e sabe quando o carro ficou pronto.",
    dor: {
      titulo: "Menos \u201cjá tá pronto?\u201d no telefone",
      texto: "Com a mão na graxa não dá pra atender toda ligação. O site recebe o pedido com placa, modelo e o que está acontecendo, e o WhatsApp avisa o cliente a cada etapa.",
      pontos: ["Pedido já com modelo, ano e problema", "Dia de entrada marcado, sem fila na porta", "Aviso automático de carro pronto"],
    },
    mini: "oficina",
    recursos: [
      { titulo: "Lista de serviços", desc: "Revisão, freio, suspensão, lavagem: o cliente vê se você faz antes de ir." },
      { titulo: "Orçamento com foto", desc: "Ele manda a imagem do problema e você já tem uma ideia." },
      { titulo: "Situação do carro", desc: "Na fila, em serviço ou pronto, num painel que a equipe toda vê." },
      { titulo: "Lembrete de revisão", desc: "Uma mensagem na hora de voltar pra troca de óleo ou a próxima lavagem." },
    ],
    cenario: "Oficina",
    duvidas: [
      { q: "O site passa o preço sozinho?", a: "Só se você quiser. Lavagem pode ter preço fechado; conserto costuma ir como pedido de orçamento, pra você avaliar antes." },
      { q: "Dá pra limitar quantos carros por dia?", a: "Dá. Você define quantos cabem em cada período, e o que lotar para de aparecer." },
      { q: "Minha equipe não é de computador. Complica?", a: "O painel funciona no celular e a gente mostra como usar antes de entregar." },
    ],
    mensagem: "Oi! Quero um site pra minha oficina.",
  },
  {
    slug: "automacao-de-whatsapp",
    nome: "Automação de WhatsApp",
    seo: {
      title: "Automação de WhatsApp para empresas | VØID Systems",
      description: "Automação de WhatsApp com inteligência artificial: responde dúvidas, anota pedidos, marca horários e passa pra você quando precisa. Peça um orçamento.",
    },
    titulo: "Automação de WhatsApp",
    lead: "Seu WhatsApp responde, anota e marca. Você entra só quando faz falta.",
    dor: {
      titulo: "Conversa de verdade, sem \u201cdigite 1\u201d",
      texto: "O cliente escreve do jeito dele, e a inteligência artificial entende o pedido, consulta o que você cadastrou e confirma antes de fechar qualquer coisa.",
      pontos: ["Responde na hora, de madrugada também", "Pede confirmação antes de marcar ou fechar", "Chama uma pessoa quando não souber"],
    },
    recursos: [
      { titulo: "Dúvidas repetidas", desc: "Preço, endereço, horário e formas de pagamento, com as suas respostas." },
      { titulo: "Pedidos e orçamentos", desc: "Pergunta o que falta e te entrega o resumo pronto." },
      { titulo: "Agenda", desc: "Consulta os horários livres, marca, remarca e cancela." },
      { titulo: "Avisos", desc: "Lembrete, confirmação e pedido a caminho saem sozinhos." },
    ],
    duvidas: [
      { q: "Preciso trocar o meu número?", a: "Na maioria dos casos dá pra usar o que você já tem. A gente confere isso na conversa, antes de começar." },
      { q: "E se ela responder errado?", a: "Pode acontecer, como em qualquer inteligência artificial. Por isso ela trabalha só com o que você cadastrou, confirma antes de fechar e passa pra você quando não tem certeza." },
      { q: "Posso assumir a conversa?", a: "Pode, a qualquer momento. Quando você entra, ela para de responder aquele cliente." },
      { q: "Funciona sem site?", a: "Funciona. Muita coisa dá pra resolver só no WhatsApp, e o site pode vir depois." },
    ],
    mensagem: "Oi! Quero automatizar o WhatsApp do meu negócio.",
  },
];
