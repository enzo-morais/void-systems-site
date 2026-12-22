// TEXTOS JURÍDICOS: o único arquivo para editar os Termos, a Política de Privacidade e a Política de Reembolso.
//
// Versão 2.0: foco em sites e automação de WhatsApp. As regras de bots continuam, só para quem já é cliente.
//
// ATENÇÃO: os textos abaixo são um MODELO e precisam de revisão de advogado antes de serem publicados.
// Prazos e números dos textos (7 dias, 5 dias úteis...) ficam em POLICY, logo abaixo.

import { WHATSAPP_EXIBICAO } from "./contato";

/** Prazos e números usados nos textos (edite aqui, as páginas acompanham). */
export const POLICY = {
  /** Direito de arrependimento (CDC, art. 49). A lei fixa 7 dias corridos para compras fora do estabelecimento. */
  ARREPENDIMENTO_DIAS: 7,
  /** Prazo para devolver o valor pelo Pix depois do pedido. MODELO: confirme se a operação consegue cumprir. */
  DEVOLUCAO_DIAS_UTEIS: 5,
  /** "Tempo relevante" fora do ar, por culpa da VØID, a partir do qual há proporcional ou crédito. MODELO. */
  FALHA_RELEVANTE_HORAS: 24,
  /** Prazo dado no aviso antes de suspender por falta de pagamento. MODELO. */
  AVISO_SUSPENSAO_DIAS: 3,
  /** Prazo para responder pedidos de titulares (LGPD). */
  RESPOSTA_TITULAR_DIAS: 15,
  /** Guarda de dados de pedidos e comprovantes (prazo fiscal). MODELO: confirme com o contador. */
  GUARDA_FISCAL_ANOS: 5,
};

export const LEGAL_VERSION = "2.0";
export const LEGAL_UPDATED = "22/12/2026";

/** Aviso do rodapé: sem vínculo com as plataformas. */
export const DISCLAIMER = "VØID Systems não é afiliada ao WhatsApp nem ao Discord Inc.";

// ---------------------------------------------------------------- estrutura dos documentos

export type LegalBlock = { p: string } | { ul: string[] };
export interface LegalSection {
  title: string;
  blocks: LegalBlock[];
}
export interface LegalDoc {
  slug: string;
  title: string;
  sections: LegalSection[];
}

const P = (p: string): LegalBlock => ({ p });
const UL = (ul: string[]): LegalBlock => ({ ul });

// ---------------------------------------------------------------- TERMOS DE USO

export const termos = (): LegalDoc => ({
  slug: "termos",
  title: "Termos de Uso",
  sections: [
    {
      title: "Identificação, aceitação e idade",
      blocks: [
        P(`Estes Termos valem para o uso deste site e dos serviços da VØID Systems ("nós"). Contato: WhatsApp ${WHATSAPP_EXIBICAO}.`),
        P("A VØID Systems não é afiliada ao WhatsApp, à Meta nem ao Discord Inc. Essas marcas pertencem aos seus titulares."),
        P("Ao contratar ou usar os serviços, você aceita estes Termos, a Política de Privacidade e a Política de Reembolso."),
        P("O serviço é para maiores de 18 anos. Menores de idade só podem contratar com autorização e acompanhamento do responsável legal, que responde pela contratação."),
      ],
    },
    {
      title: "Serviços",
      blocks: [
        P("Criamos sites e automação de WhatsApp para negócios: site, agendamento online, atendimento com inteligência artificial no WhatsApp, avisos automáticos e painel para acompanhar a agenda."),
        P("O que está incluído em cada projeto, o prazo e o valor ficam descritos no orçamento, enviado antes de qualquer cobrança. O orçamento aceito faz parte da contratação."),
        P("Bots de Discord: não aceitamos projetos novos. Quem já contratou continua com a hospedagem do bot e o suporte pelo Discord, nas condições combinadas."),
        P("Mudanças relevantes no serviço serão avisadas pelo WhatsApp (ou pelo Discord, para clientes de bots) com antecedência razoável."),
      ],
    },
    {
      title: "Preço, pagamento e cobrança",
      blocks: [
        UL([
          "O preço é o do orçamento aceito por você, em reais.",
          "O pagamento é feito por Pix. O orçamento diz se o valor é cobrado uma vez, por mês ou das duas formas.",
          "Bots de Discord já contratados continuam com cobrança mensal, a cada 30 dias, por Pix.",
          `Se um pagamento não for feito, avisamos pelo canal de atendimento. Depois do prazo dado no aviso (modelo: ${POLICY.AVISO_SUSPENSAO_DIAS} dias), podemos suspender o serviço até a regularização. Nada é apagado durante a suspensão sem novo aviso.`,
          "Pedidos de devolução seguem a Política de Reembolso.",
        ]),
      ],
    },
    {
      title: "O que depende de você",
      blocks: [
        UL([
          "Enviar as informações do projeto (serviços, preços, horários, textos e imagens) e mantê-las corretas.",
          "Ter direito de usar os textos, as fotos e as marcas que nos enviar.",
          "Ter um número de WhatsApp para o atendimento e seguir as regras do WhatsApp ao usá-lo.",
          "Conferir e aprovar o projeto antes da publicação.",
        ]),
      ],
    },
    {
      title: "Atendimento com inteligência artificial",
      blocks: [
        P("As respostas no WhatsApp são geradas por inteligência artificial. Ela consulta a agenda e pede confirmação antes de marcar, remarcar ou cancelar, mas pode interpretar mal uma mensagem ou responder errado."),
        P("Por isso, acompanhe os agendamentos pelo painel e nos avise se notar algo fora do esperado, para corrigirmos."),
      ],
    },
    {
      title: "Uso aceitável",
      blocks: [
        P("Você se compromete a não usar nossos sites e sistemas para:"),
        UL([
          "atividades ilegais, fraude, spam, assédio ou qualquer prática que viole as regras do WhatsApp ou do Discord;",
          "invadir, sobrecarregar ou tentar burlar a segurança dos sites e sistemas;",
          "revender, redistribuir ou fazer engenharia reversa dos produtos.",
        ]),
        P("Em caso de violação, podemos suspender ou cancelar o serviço. Sempre que possível, avisamos antes; em violações graves, a suspensão pode ser imediata, sem prejuízo dos seus direitos de consumidor."),
      ],
    },
    {
      title: "Propriedade intelectual e licença de uso",
      blocks: [
        P("O seu conteúdo (textos, imagens, nomes, marcas e a lista de clientes) continua sendo seu."),
        P("Os sistemas da VØID Systems (como as automações, o painel e os bots) continuam sendo nossos. Você recebe uma licença de uso, limitada, não exclusiva e intransferível, enquanto o serviço estiver ativo."),
        P("O orçamento diz o que é entregue a você em definitivo, como o domínio e os arquivos do site. O que não estiver descrito como entregue segue a licença de uso acima."),
      ],
    },
    {
      title: "Disponibilidade e serviços de terceiros",
      blocks: [
        P("Fazemos esforço razoável para manter o serviço disponível. Manutenções programadas são avisadas com antecedência quando possível. Não prometemos um percentual fixo de disponibilidade."),
        P("Os serviços dependem de plataformas de terceiros, como WhatsApp, Multchats, OpenAI, Supabase, provedores de hospedagem e Discord (no caso dos bots). Não respondemos por indisponibilidade, bloqueios ou mudanças dessas plataformas fora do nosso controle."),
        P("Se o serviço ficar fora do ar por tempo relevante por culpa da VØID Systems, você tem direito ao proporcional ou a crédito, como explica a Política de Reembolso."),
      ],
    },
    {
      title: "Cancelamento e reembolso",
      blocks: [
        P(`Você pode desistir em até ${POLICY.ARREPENDIMENTO_DIAS} dias corridos da contratação, sem justificar, e receber o valor pago de volta. Depois disso, pode cancelar quando quiser: serviços mensais são desativados ao fim do período já pago, sem multa. Todos os detalhes estão na Política de Reembolso.`),
      ],
    },
    {
      title: "Dados dos seus clientes",
      blocks: [
        P("Quando o site, o atendimento no WhatsApp ou um bot trata dados dos seus clientes ou membros (por exemplo nome, telefone, mensagens e agendamentos), você é o controlador desses dados e a VØID Systems age como operadora: trata só para prestar o serviço contratado."),
        P("Você é responsável por informar essas pessoas sobre o tratamento. Quando você pedir, ou ao cancelar, apagamos ou entregamos esses dados. Veja os detalhes na Política de Privacidade."),
      ],
    },
    {
      title: "Responsabilidade",
      blocks: [
        P("Nada nestes Termos exclui ou limita direitos que a lei garante ao consumidor nem responsabilidades que a lei não permite limitar."),
        P("Dentro do que a lei permite, não respondemos por danos causados por uso indevido do serviço, por conteúdo enviado por você ou pelos seus clientes, por falhas de terceiros, nem por lucros que você deixou de ter por esses motivos."),
      ],
    },
    {
      title: "Alterações destes Termos",
      blocks: [
        P("Podemos atualizar estes Termos. Mudanças relevantes serão avisadas pelos nossos canais de atendimento com antecedência razoável. A data e a versão ficam no topo da página. Se você não concordar com uma mudança, pode cancelar, sem multa."),
      ],
    },
    {
      title: "Lei aplicável e foro",
      blocks: [
        P("Estes Termos seguem a lei brasileira. Em caso de conflito, o foro é o do domicílio do consumidor."),
      ],
    },
    {
      title: "Contato",
      blocks: [
        P(`Dúvidas sobre estes Termos: WhatsApp ${WHATSAPP_EXIBICAO}. Clientes de bots também podem abrir um ticket no nosso Discord.`),
      ],
    },
  ],
});

// ---------------------------------------------------------------- POLÍTICA DE REEMBOLSO

export const reembolso = (): LegalDoc => ({
  slug: "reembolso",
  title: "Política de Reembolso",
  sections: [
    {
      title: `Você pode desistir em até ${POLICY.ARREPENDIMENTO_DIAS} dias`,
      blocks: [
        P(`Você pode desistir da contratação em até ${POLICY.ARREPENDIMENTO_DIAS} dias corridos, contados da data da contratação, sem precisar dar motivo, e receber de volta todo o valor pago (Código de Defesa do Consumidor, art. 49).`),
      ],
    },
    {
      title: "Como pedir",
      blocks: [
        UL([`Mande uma mensagem no WhatsApp ${WHATSAPP_EXIBICAO} e diga que quer desistir`, "Se você é cliente de bot, também pode abrir um ticket no nosso Discord"]),
        P("Confirmamos o pedido na mesma conversa."),
      ],
    },
    {
      title: "Como devolvemos o valor",
      blocks: [
        P(`A devolução é feita pelo mesmo meio de pagamento (Pix), em até ${POLICY.DEVOLUCAO_DIAS_UTEIS} dias úteis depois do seu pedido. O valor devolvido é o valor total que você pagou.`),
      ],
    },
    {
      title: `Cancelamento depois dos ${POLICY.ARREPENDIMENTO_DIAS} dias`,
      blocks: [
        P("Serviços mensais, incluindo bots: você pode cancelar a qualquer momento, sem multa. O serviço continua funcionando até o fim do período que você já pagou e é desativado depois disso. Não cobramos nada a mais."),
        P("Projetos com valor único: se você cancelar antes da entrega, conversamos sobre o que já foi feito e devolvemos a parte paga que corresponde ao que ainda não foi feito."),
      ],
    },
    {
      title: "Se o serviço falhar",
      blocks: [
        P(`Se um serviço mensal ficar fora do ar por mais de ${POLICY.FALHA_RELEVANTE_HORAS} horas seguidas por culpa da VØID Systems, você tem direito ao valor proporcional ao tempo parado ou a crédito para o próximo mês, como preferir. Falhas de terceiros (como WhatsApp, Discord ou provedores de hospedagem), que não dependem de nós, não entram nessa regra.`),
      ],
    },
    {
      title: "Fale com a gente",
      blocks: [
        P(`WhatsApp ${WHATSAPP_EXIBICAO} ou, para clientes de bots, ticket no nosso Discord.`),
      ],
    },
  ],
});

// ---------------------------------------------------------------- POLÍTICA DE PRIVACIDADE (LGPD)

export const privacidade = (): LegalDoc => ({
  slug: "privacidade",
  title: "Política de Privacidade",
  sections: [
    {
      title: "Quem somos",
      blocks: [
        P(`A controladora dos dados tratados neste site é a VØID Systems. Contato e assuntos de privacidade: WhatsApp ${WHATSAPP_EXIBICAO}.`),
        P("A VØID Systems não é afiliada ao WhatsApp, à Meta nem ao Discord Inc."),
      ],
    },
    {
      title: "Dados que coletamos e como",
      blocks: [
        UL([
          "Conversa com a gente no WhatsApp: o seu número, o nome do perfil e o que você nos mandar para montar o orçamento e o projeto.",
          "Conta no site: nome, e-mail e senha. A senha é guardada só como hash (bcrypt), nunca em texto puro. O código de verificação por e-mail também é guardado só como hash e vale 15 minutos.",
          "Login com Discord: ID, nome de usuário, avatar e os cargos que você tem no nosso servidor do Discord (usados para liberar o acesso certo). O Discord também nos disponibiliza a sua lista de servidores, mas só consultamos o nosso. Quando alguém entra, um aviso de login (nome e ID do Discord ou e-mail) é enviado a um canal interno da nossa equipe no Discord.",
          "Pedidos: nome do cliente, produto, valor, observações, vendedor e o comprovante do Pix (imagem ou PDF), guardado em armazenamento privado.",
          "Cadastro de clientes: nome, ID do Discord, e-mail e observações da equipe.",
          "Bots hospedados: o vínculo entre o dono (ID do Discord ou da conta), o bot e o seu estado.",
          "Candidaturas à equipe: nome, idade, Discord e as respostas do formulário.",
          "Navegação e segurança: endereço IP e e-mail usados para limitar tentativas de login e cadastro (guardados só por alguns minutos) e registros técnicos do provedor de hospedagem.",
          "Registros de ações da equipe no painel (quem fez o quê e quando).",
          "Nos sites, no atendimento por WhatsApp e nos bots que operamos para os nossos clientes: veja a seção \"Dados tratados para os nossos clientes\".",
        ]),
        P("Coletamos esses dados diretamente de você, do Discord (quando você entra com Discord) e da nossa equipe (pedidos e cadastros)."),
      ],
    },
    {
      title: "Para que usamos e qual a base legal",
      blocks: [
        UL([
          "Criar e manter a sua conta, fazer o login e verificar o seu e-mail: execução de contrato (LGPD, art. 7º, V).",
          "Montar orçamentos, prestar o serviço contratado e dar suporte: execução de contrato (art. 7º, V).",
          "Cobrança, comprovantes, controle de pedidos e obrigações fiscais e contábeis: execução de contrato e cumprimento de obrigação legal (art. 7º, V e II).",
          "Segurança do site, prevenção a fraude e abuso e limite de tentativas: legítimo interesse (art. 7º, IX).",
          "Avisos essenciais sobre o serviço (código de verificação, cobrança, manutenção): execução de contrato (art. 7º, V).",
          "Análise de candidaturas à equipe: procedimentos preliminares ligados a contrato (art. 7º, V).",
          "Defesa em processos e exercício regular de direitos: art. 7º, VI.",
          "Qualquer outro uso só acontece com o seu consentimento (art. 7º, I), que você pode retirar quando quiser.",
        ]),
      ],
    },
    {
      title: "Com quem compartilhamos",
      blocks: [
        P("Compartilhamos dados só com quem precisa deles para o serviço funcionar:"),
        UL([
          "WhatsApp (Meta): conversas de atendimento.",
          "Multchats: envio e recebimento das mensagens de WhatsApp nos projetos dos clientes.",
          "OpenAI: interpretação das mensagens no atendimento com inteligência artificial.",
          "n8n: execução das automações.",
          "Vercel: hospedagem do site.",
          "Supabase: banco de dados (incluindo agendamentos) e armazenamento dos comprovantes.",
          "Discord: login e funcionamento dos bots.",
          "Resend: envio dos e-mails (códigos e avisos).",
          "Discloud: hospedagem dos bots.",
          "GitHub: armazenamento privado dos transcripts de tickets, quando o seu bot usa a página web de transcripts.",
          "Instituições de pagamento envolvidas no Pix e serviços contábeis ou fiscais, quando necessário para cumprir obrigações legais.",
          "Autoridades públicas, quando a lei exigir.",
        ]),
        P("Não vendemos seus dados. Alguns desses provedores podem tratar dados fora do Brasil (por exemplo nos Estados Unidos). Quando isso acontece, a transferência segue o art. 33 da LGPD, com as garantias oferecidas pelos próprios provedores."),
      ],
    },
    {
      title: "Por quanto tempo guardamos",
      blocks: [
        UL([
          "Conta no site (nome, e-mail, hash da senha): enquanto a conta existir. Depois de um pedido de exclusão, apagamos ou anonimizamos, exceto o que a lei exigir guardar.",
          "Código de verificação: 15 minutos. Sessão de login: 24 horas.",
          "Contadores de limite de tentativas (IP e e-mail): poucos minutos, apagados automaticamente.",
          `Pedidos, comprovantes e dados fiscais: ${POLICY.GUARDA_FISCAL_ANOS} anos, pelo prazo fiscal.`,
          "Candidaturas: pelo tempo do processo seletivo.",
          "Registros de ações da equipe: pelo tempo necessário para segurança e auditoria.",
          "Conversas de orçamento: enquanto durar a negociação e o projeto.",
          "Agendamentos, mensagens e dados de bots tratados para os nossos clientes: conforme combinado com cada cliente, durante o contrato. No cancelamento ou a pedido, apagamos ou entregamos ao cliente.",
        ]),
        P("Terminado o prazo, apagamos ou anonimizamos os dados, salvo se a lei exigir guardar por mais tempo."),
      ],
    },
    {
      title: "Seus direitos",
      blocks: [
        P("Pela LGPD (art. 18) você pode pedir, a qualquer momento:"),
        UL([
          "confirmação de que tratamos seus dados;",
          "acesso aos dados;",
          "correção de dados incompletos, inexatos ou desatualizados;",
          "anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados fora da lei;",
          "portabilidade dos dados;",
          "eliminação dos dados tratados com o seu consentimento;",
          "informação sobre com quem compartilhamos os dados;",
          "informação sobre a possibilidade de não dar consentimento e as consequências;",
          "revogação do consentimento.",
        ]),
        P(`Para exercer qualquer direito, fale com a gente no WhatsApp ${WHATSAPP_EXIBICAO}. É gratuito e respondemos em até ${POLICY.RESPOSTA_TITULAR_DIAS} dias. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).`),
      ],
    },
    {
      title: "Segurança",
      blocks: [
        P("Medidas que usamos hoje:"),
        UL([
          "conexão protegida por HTTPS;",
          "senhas e códigos de verificação guardados só como hash;",
          "limite de tentativas de login, cadastro e recuperação de senha;",
          "sessões de 24 horas e conferência periódica dos cargos de quem acessa o painel;",
          "comprovantes em armazenamento privado, abertos só pela equipe autorizada, por links temporários;",
          "painel restrito à equipe e cabeçalhos de segurança no site.",
        ]),
        P("Nenhum sistema é totalmente imune a falhas. Se houver um incidente que possa causar risco ou dano relevante, avisamos os titulares afetados e a ANPD, em prazo razoável e conforme a regulamentação."),
      ],
    },
    {
      title: "Cookies",
      blocks: [
        P("Usamos apenas cookies essenciais: os de login e segurança (sessão, proteção contra CSRF e endereço de retorno). Sem eles o login não funciona. Não usamos cookies de análise, publicidade ou rastreamento, e por isso não mostramos banner de cookies."),
        P("Se um dia usarmos cookies não essenciais, vamos pedir o seu consentimento antes, com opção de aceitar, recusar e gerenciar. Algumas imagens do site, como avatares, vêm do Discord e podem expor o seu IP a eles."),
      ],
    },
    {
      title: "Menores de idade",
      blocks: [
        P("O serviço é para maiores de 18 anos. Adolescentes só podem usar com autorização e acompanhamento do responsável legal, e não direcionamos o serviço a crianças. Se soubermos que tratamos dados de uma criança sem o consentimento de um responsável, vamos apagá-los."),
      ],
    },
    {
      title: "Dados tratados para os nossos clientes",
      blocks: [
        P("Quando você marca um horário em um site feito por nós, conversa com o atendimento de um negócio que usa a nossa automação ou participa de um servidor com um bot nosso, tratamos dados como nome, telefone, mensagens, agendamentos e tickets. Nesses casos, o dono do negócio ou do servidor é o CONTROLADOR desses dados e a VØID Systems é a OPERADORA."),
        UL([
          "O cliente decide quais dados são guardados e é responsável por avisar as pessoas sobre isso.",
          "No atendimento com inteligência artificial, o texto das mensagens é enviado à OpenAI para ser interpretado.",
          "A VØID Systems trata esses dados só para prestar o serviço contratado e seguindo as instruções do cliente.",
          "Quando o cliente pedir, ou ao cancelar o serviço, apagamos esses dados ou os entregamos ao cliente.",
          "Se você quiser exercer direitos sobre esses dados, fale primeiro com o negócio ou o dono do servidor; nós ajudamos o cliente a atender o pedido.",
        ]),
      ],
    },
    {
      title: "Alterações e versão",
      blocks: [
        P("Podemos atualizar esta Política. Mudanças relevantes serão avisadas pelos nossos canais de atendimento com antecedência razoável. A versão e a data ficam no topo da página."),
      ],
    },
  ],
});
