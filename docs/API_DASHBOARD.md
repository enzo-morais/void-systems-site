# Dados do site da VØID para o dashboard

O site da VØID Systems envia cada visita e cada clique importante para o dashboard, na hora em que acontece. O site **não guarda nada**: quem salva e monta os gráficos é o dashboard.

```
visitante → site (/api/evento) → POST assinado → seu endpoint → seu banco → gráficos
```

## O que você precisa fazer

1. Criar um endpoint `POST` público em HTTPS, por exemplo `https://SEU-DASHBOARD/api/eventos-site`.
2. Gerar um segredo: `openssl rand -hex 32`. Guardar como variável de ambiente no dashboard.
3. Passar **a URL e o segredo** para o Enzo por um canal privado. Não coloque o segredo em grupo, print nem no Git.
4. No endpoint: conferir a assinatura, salvar e responder `200` em até 5 segundos.
5. Rodar o teste do fim deste arquivo.

Do lado do site, a URL e o segredo entram na Vercel como `DASHBOARD_WEBHOOK_URL` e `DASHBOARD_WEBHOOK_SECRET`, seguidos de um novo deploy. Sem as duas, o site não envia nada.

## A requisição

`POST`, com corpo em JSON (UTF-8) e estes cabeçalhos:

| Cabeçalho | Exemplo | Para que serve |
|---|---|---|
| `Content-Type` | `application/json` | |
| `X-Void-Timestamp` | `1798060800` | Quando foi enviado, em segundos (Unix) |
| `X-Void-Signature` | `sha256=9f2b…` | HMAC-SHA256 de `timestamp + "." + corpo`, em hexadecimal |

Exemplo de corpo:

```json
{
  "versao": 1,
  "id": "3f0c2c1e-6a55-4d0e-9a0b-0d4b0f6f1c11",
  "tipo": "clique_whatsapp",
  "data": "2026-12-23T21:15:04.120Z",
  "pagina": "/site-para-barbearia",
  "visitante": "a81f03c29be4475d10ce",
  "origem": null,
  "mensagem": "Oi! Quero um site pra minha barbearia.",
  "exemplo": null,
  "campanha": { "fonte": null, "meio": null, "nome": null },
  "pais": "BR",
  "estado": "PR",
  "aparelho": "celular",
  "navegador": "Instagram"
}
```

### Campos

| Campo | Tipo | O que é |
|---|---|---|
| `versao` | número | Versão deste formato. Hoje é `1` |
| `id` | texto (UUID) | Único por evento. **Use como chave única**: o mesmo evento pode chegar duas vezes |
| `tipo` | texto | Veja a tabela abaixo |
| `data` | texto (ISO 8601, UTC) | Quando aconteceu. Converta para `America/Sao_Paulo` ao mostrar |
| `pagina` | texto | Caminho da página, sem o que vem depois de `?` |
| `visitante` | texto | Código anônimo que **muda todo dia** (à meia-noite UTC, 21h de Brasília) |
| `origem` | texto ou `null` | Domínio de onde a pessoa veio, como `google.com`. Só na primeira página. `null` = acesso direto ou desconhecido |
| `mensagem` | texto ou `null` | Mensagem pronta do botão clicado. Só em `clique_whatsapp` |
| `exemplo` | texto ou `null` | Nome do site de demonstração aberto, como `Forno Norte`. Só em `clique_exemplo` |
| `campanha` | objeto | `utm_source`, `utm_medium` e `utm_campaign` do link. Só na primeira página |
| `pais` | texto ou `null` | Sigla de 2 letras, como `BR` |
| `estado` | texto ou `null` | Sigla da região, como `PR` |
| `aparelho` | texto | `celular`, `tablet` ou `computador` |
| `navegador` | texto | `Chrome`, `Safari`, `Edge`, `Firefox`, `Opera`, `Samsung Internet`, `Instagram`, `Facebook` ou `Outro` |

### Tipos de evento

| `tipo` | Quando acontece |
|---|---|
| `visita` | Uma página foi aberta |
| `clique_whatsapp` | Clicou em um botão que abre o WhatsApp. É o número mais importante: indica interesse em contratar |
| `clique_exemplo` | Abriu um dos sites de demonstração. O campo `exemplo` diz qual |

Podem surgir campos e tipos novos. Ignore o que não conhecer em vez de dar erro.

O clique mostra que a pessoa abriu o WhatsApp, não que ela mandou a mensagem.

## O que responder

| Resposta | O que o site faz |
|---|---|
| `2xx` | Considera entregue |
| `429`, `5xx` ou sem resposta em 5 s | Tenta mais uma vez, 1 segundo depois |
| Outro `4xx` | Desiste daquele evento |
| Redirecionamento (`3xx`) | Conta como falha. Use a URL final |

Não há fila: se o dashboard ficar fora do ar, os eventos daquele período se perdem.

## Código pronto (Node.js 18+)

`receber-evento.mjs`: confere a assinatura e devolve o evento. Usa só o que já vem no Node.

```js receber-evento.mjs
import { createHmac, timingSafeEqual } from "node:crypto";

/** Devolve o evento, ou null se a assinatura não bater. `corpo` é o texto original, antes do JSON.parse. */
export function lerEvento(corpo, timestamp, assinatura, segredo) {
  // recusa o que foi enviado há mais de 5 minutos, para ninguém reenviar uma requisição antiga
  if (!timestamp || !assinatura || !(Math.abs(Date.now() / 1000 - Number(timestamp)) <= 300)) return null;
  const certa = Buffer.from("sha256=" + createHmac("sha256", segredo).update(`${timestamp}.${corpo}`).digest("hex"));
  const veio = Buffer.from(assinatura);
  if (certa.length !== veio.length || !timingSafeEqual(certa, veio)) return null;
  return JSON.parse(corpo);
}
```

Se o dashboard for em Next.js (`app/api/eventos-site/route.ts`):

```ts
import { lerEvento } from "@/lib/receber-evento.mjs";

export async function POST(req: Request) {
  const corpo = await req.text(); // texto puro: usar req.json() aqui quebra a assinatura
  const evento = lerEvento(corpo, req.headers.get("x-void-timestamp"), req.headers.get("x-void-signature"), process.env.VOID_SITE_SECRET);
  if (!evento) return new Response(null, { status: 401 });

  // salve no banco aqui (veja o SQL abaixo)

  return new Response(null, { status: 200 });
}
```

Dois erros comuns:

- **Assinatura nunca bate:** o corpo foi lido como JSON e montado de novo. Use o texto original.
- **Sempre 401 ou 302:** o login do dashboard está bloqueando a rota. Libere só ela, porque quem protege é a assinatura.

## Banco (PostgreSQL)

```sql
create table eventos_site (
  id         uuid primary key,
  tipo       text not null,
  data       timestamptz not null,
  pagina     text not null,
  visitante  text not null,
  origem     text,
  mensagem   text,
  exemplo    text,
  utm_fonte  text,
  utm_meio   text,
  utm_nome   text,
  pais       text,
  estado     text,
  aparelho   text,
  navegador  text
);
create index on eventos_site (data);
create index on eventos_site (tipo, data);
```

Ao salvar, use parâmetros (`$1, $2…`) e `on conflict (id) do nothing`, que descarta os repetidos. No Supabase, ligue o RLS nessa tabela e grave pelo servidor.

### Consultas para os gráficos

```sql
-- visitas, pessoas e cliques no WhatsApp por dia (últimos 30 dias)
select (data at time zone 'America/Sao_Paulo')::date as dia,
       count(*) filter (where tipo = 'visita') as visitas,
       count(distinct visitante) as pessoas,
       count(*) filter (where tipo = 'clique_whatsapp') as cliques_whatsapp
from eventos_site
where data > now() - interval '30 days'
group by 1 order by 1;

-- páginas que mais levam ao WhatsApp
select pagina,
       count(*) filter (where tipo = 'visita') as visitas,
       count(*) filter (where tipo = 'clique_whatsapp') as cliques,
       round(100.0 * count(*) filter (where tipo = 'clique_whatsapp')
             / nullif(count(*) filter (where tipo = 'visita'), 0), 1) as porcentagem
from eventos_site
where data > now() - interval '30 days'
group by 1 order by cliques desc;

-- de onde as pessoas vêm
select coalesce(utm_fonte, origem, 'direto') as origem, count(distinct visitante) as pessoas
from eventos_site e
where tipo = 'visita' and data > now() - interval '30 days'
  and not exists (
    select 1 from eventos_site a
    where a.visitante = e.visitante and a.tipo = 'visita' and a.data < e.data
  )
group by 1 order by 2 desc;
```

Como `visitante` muda todo dia, `count(distinct visitante)` vale por dia. Em um período maior, quem voltou em outro dia conta de novo: escreva "visitantes por dia somados", não "pessoas únicas no mês".

### Sugestão para a tela

- Cartões: visitas hoje, visitantes hoje, cliques no WhatsApp hoje e a porcentagem de cliques.
- Linha: visitas e cliques por dia.
- Listas: páginas, origens e mensagens mais clicadas (mostram se procuram site, automação ou sistema).
- Barras: aparelho e estado.

## Privacidade

- O site não envia nome, telefone, IP nem cookie. O IP serve só para gerar o código do dia e é descartado.
- Não tente ligar o `visitante` a uma pessoa ou juntar códigos de dias diferentes: a Política de Privacidade do site diz que isso não é feito.
- Deixe esses dados visíveis só para a equipe.

## Testar sem depender do site

Salve como `testar.mjs` e rode `node testar.mjs https://SEU-DASHBOARD/api/eventos-site SEU_SEGREDO`:

```js testar.mjs
import { createHmac, randomUUID } from "node:crypto";

const [url, segredo] = process.argv.slice(2);
const corpo = JSON.stringify({
  versao: 1, id: randomUUID(), tipo: "clique_whatsapp", data: new Date().toISOString(),
  pagina: "/teste", visitante: "teste", origem: "google.com", mensagem: "Oi! Isto é um teste.", exemplo: null,
  campanha: { fonte: null, meio: null, nome: null },
  pais: "BR", estado: "PR", aparelho: "celular", navegador: "Chrome",
});
const enviar = async (nome, assinarCom, espera) => {
  const t = Math.floor(Date.now() / 1000).toString();
  const s = "sha256=" + createHmac("sha256", assinarCom).update(`${t}.${corpo}`).digest("hex");
  const r = await fetch(url, { method: "POST", redirect: "manual", headers: { "Content-Type": "application/json", "X-Void-Timestamp": t, "X-Void-Signature": s }, body: corpo });
  console.log(espera(r.status) ? "OK    " : "FALHOU", nome, "→ HTTP", r.status);
};
await enviar("evento certo", segredo, (c) => c >= 200 && c < 300);
await enviar("mesmo evento de novo (não pode duplicar)", segredo, (c) => c >= 200 && c < 300);
await enviar("assinatura errada (tem que recusar)", "segredo-errado", (c) => c === 401);
```

Depois do teste, confira se entrou **uma** linha com a página `/teste` e apague.
