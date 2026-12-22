# Tema Liquid Glass Escuro

Tema visual que eu (Enzo / VØID Systems) uso nos meus sites: fundo preto com um **líquido animado** em WebGL e cartões de **vidro transparente** no estilo do Liquid Glass da Apple, com contorno brilhante, números grandes e muito contraste.

Pode usar à vontade. No fim tem um **modelo HTML completo**, que funciona sozinho: copia pra um `index.html`, abre no navegador e já sai com o fundo, o vidro e os botões. Se você usa IA pra programar, manda este arquivo junto e pede pra ela seguir.

---

## 1. A ideia em 5 regras

1. **Vidro transparente, não fosco.** O cartão deixa ver o líquido atrás. Quase não tem cor de fundo (`rgba(255,255,255,.025)`); quem desenha o vidro é a borda clara e o brilho na quina de cima. Nada de `backdrop-filter: blur(30px)` deixando tudo leitoso.
2. **Fundo escuro e vivo.** Preto `#0a0a0a` com um líquido cinza se mexendo bem devagar. O fundo é o único "efeito"; o resto é limpo.
3. **Usa a tela inteira.** Nada de conteúdo espremido numa coluna estreita no meio. Grade de 12 colunas, largura máxima de 2200px, margens laterais que crescem com a tela.
4. **Números e títulos grandes.** Título de 52px a 128px, com letras juntinhas (`letter-spacing: -.055em`). Números importantes enormes. Rótulos pequenos e cinza.
5. **Movimento com mola, e sempre suave.** Toda animação usa a mesma curva `cubic-bezier(.22, 1, .36, 1)`. O efeito do mouse é **muito** sutil.

## 2. Cores

Regra 60-30-10: 60% preto do fundo, 30% vidro e cinzas, 10% branco nos botões principais e no que está selecionado.

| Nome | Valor | Uso |
|---|---|---|
| `--bg` | `#0a0a0a` | Fundo da página |
| `--ink` | `#f4f4f4` | Texto principal e botão principal |
| `--soft` | `#a8a8a8` (dentro do vidro `#c6c6c6`) | Texto secundário, rótulos |
| `--line` | `rgba(255,255,255,.1)` | Divisórias |
| Borda do vidro | `rgba(255,255,255,.18)` (passando o mouse `.28`) | Contorno dos cartões |
| Brilho de cima | `inset 0 1px 0 rgba(255,255,255,.55)` | A "quina" iluminada do vidro |

Quer outra cor? Mude o **destaque** (botão principal, item selecionado) e a função `pal()` do shader, que pinta o líquido. Mantenha o fundo bem escuro, senão o vidro some.

## 3. Tipografia

- Fonte: SF Pro (Apple) com Inter de reserva: `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", Inter, system-ui, sans-serif`.
- Pesos: só **400** e **500**. Nada de negrito 700.
- Títulos: `font-weight: 500; line-height: 1.05; letter-spacing: -.035em` (o título principal vai até `-.055em`).
- Números: `font-variant-numeric: tabular-nums`, pra eles não "dançarem" quando mudam.
- Texto normal: 16px, `line-height: 1.6`.

## 4. Formas e espaçamento

- Cantos: **24px** nos cartões, **32px** nos cartões de destaque (`.glass.acc`), **9999px** (pílula) em botões e na barra do topo.
- **Cantos concêntricos:** o que está dentro de um cartão tem o canto igual ao do cartão menos o espaçamento entre eles. Ex.: cartão de 32px com 8px de espaço, item dentro com 24px.
- Espaço entre cartões: 20px. Margem lateral: `clamp(16px, 4vw, 80px)`.
- Botões e alvos de toque com pelo menos **44px** de altura.

## 5. Componentes

**Vidro (`.glass`)** é o cartão base. Ele precisa de `position: relative` e funciona por camadas de sombra interna:
```css
.glass{
  border-radius:24px;
  background:rgba(255,255,255,.025);
  border:1px solid rgba(255,255,255,.18);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.55),   /* brilho na quina de cima */
    inset 0 -1px 0 rgba(255,255,255,.18),  /* reflexo embaixo */
    inset 1px 0 0 rgba(255,255,255,.08),
    inset -1px 0 0 rgba(255,255,255,.08),
    0 20px 40px -15px rgba(0,0,0,.45);     /* sombra que descola do fundo */
}
```

**Botões:** `.btn.p` (principal) é branco sólido com texto preto. `.btn.s` (secundário) é vidro com borda clara. Ambos em pílula, crescem 2% no hover e encolhem pra 96% no clique.

**Barra do topo:** **uma peça só**, em pílula, grudada no topo (`position: sticky`). No Chrome e no Edge ela tem uma **lente** de verdade, que entorta o que passa por trás dela nas bordas (filtro SVG `#lens` com mapa de deslocamento gerado no tamanho da barra). Nos outros navegadores fica um vidro leve. Embaixo dela tem uma faixa `.fade` que escurece o conteúdo que rola por baixo, pra barra nunca ficar ilegível.

**Brilho do mouse:** dentro do vidro aparece uma luz radial bem fraca que segue o ponteiro (variáveis `--mx` e `--my`). Só em quem tem mouse (`@media (hover:hover)`).

**Materializar:** os cartões que estão abaixo da tela entram com fade e um leve zoom (`.mz` vira `.mz.in`) quando aparecem.

## 6. O fundo líquido (WebGL)

É um shader de *domain warping*, ou seja, ruído distorcido por outro ruído, o que dá o aspecto de fumaça ou tinta na água. O que ele faz:

- Se mexe devagar sozinho e acelera um pouco quando você rola a página.
- Gira o líquido de leve em volta do mouse e solta devagar quando o mouse para.
- **Refração nos cartões:** o JavaScript manda pro shader a posição e o canto de cada `.glass` (até 24 por vez). Dentro de cada cartão o líquido é desenhado entortado nas bordas, como se fosse vidro grosso. É isso que faz o vidro parecer de verdade sem usar blur.
- Roda em resolução reduzida (55% no celular, 80% no PC) pra ficar leve.

Cuidados que já estão no código:
- Usa o tamanho real do canvas (`clientWidth`), não `innerWidth`. Senão, no Windows, a barra de rolagem de 17px desloca o vidro em relação ao cartão.
- Se o navegador não tiver WebGL, a página ganha a classe `nogl` e os cartões viram vidro fosco escuro, legível.
- Botão **"Pausar fundo"** (lembra a escolha no `localStorage`) e respeito a `prefers-reduced-motion`.

## 7. Acessibilidade (não pule)

- Contraste alto: texto `#f4f4f4` em fundo quase preto, secundário no mínimo `#a8a8a8`.
- Texto em cima do vidro ganha uma sombra leve (`text-shadow: 0 1px 10px rgba(0,0,0,.45)`), pra continuar legível quando o líquido passa claro atrás. Tire a sombra do texto que fica em cima de fundo branco.
- Foco visível em tudo: `outline: 3px solid #fff`.
- Link "Pular para o conteúdo", `aria-hidden` no canvas e alvos de 44px.
- `prefers-reduced-transparency` deixa o vidro sólido; `forced-colors` (alto contraste do Windows) esconde o fundo.
- Efeitos de hover só dentro de `@media (hover:hover)`, pra não grudar no celular.

## 8. O que NÃO fazer

- Vidro fosco e leitoso (blur alto com fundo branco translúcido).
- Barra do topo quebrada em várias cápsulas separadas.
- Borda dupla: `border` mais `outline` mais `box-shadow` desenhando o contorno de novo.
- Conteúdo centralizado numa coluna fina com espaço vazio dos lados.
- Cartão grande com só um ícone e uma palavra (cartão vazio).
- Efeito de mouse forte ou rápido.
- Cores saturadas no fundo. O fundo é escuro e neutro, a cor vai no detalhe.

## 9. Checklist antes de entregar

- [ ] Testei no celular (390px) e no PC (1920px), sem rolagem pro lado.
- [ ] O vidro está transparente e dá pra ver o líquido atrás.
- [ ] Os números importantes estão grandes.
- [ ] A navegação com Tab mostra o foco em tudo.
- [ ] O botão "Pausar fundo" funciona.
- [ ] Abri no Windows e o vidro não ficou deslocado do cartão.

## 10. Prompt pronto pra IA

> Faça a interface seguindo o arquivo `tema-liquid-glass.md`: fundo preto `#0a0a0a` com o shader de líquido do modelo, cartões `.glass` transparentes (não foscos) com borda clara e brilho na quina de cima, cantos de 24/32px e botões em pílula, curva de animação `cubic-bezier(.22,1,.36,1)`, títulos e números grandes com letter-spacing negativo, layout usando a tela inteira numa grade de 12 colunas, barra do topo em uma peça só e acessibilidade completa (foco visível, alvos de 44px, reduced-motion e botão de pausar o fundo). Use o modelo HTML do arquivo como base.

---

## 11. Modelo completo

Copie tudo abaixo pra um arquivo `index.html` e abra no navegador. Troque o conteúdo do `<main>` pelo seu. Você pode manter os blocos de CSS e os dois `<script>` como estão.

```html
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Meu projeto</title>
<style>
:root{color-scheme:dark;--bg:#0a0a0a;--ink:#f4f4f4;--soft:#a8a8a8;--line:rgba(255,255,255,.1);--sf:-apple-system,BlinkMacSystemFont,"SF Pro Text","SF Pro Display",Inter,system-ui,sans-serif;--mono:var(--sf);--spring:cubic-bezier(.22,1,.36,1);--g:clamp(16px,4vw,80px)}
*{box-sizing:border-box;min-width:0}
html{scroll-padding-top:90px}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 var(--sf);font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;overflow-x:clip}
h1,h2,h3,p{margin:0}
h1,h2,h3{font-weight:500;line-height:1.05;letter-spacing:-.035em}
a{color:inherit}
ul,ol{list-style:none;margin:0;padding:0}
.wrap{max-width:2200px;margin:0 auto;padding:0 var(--g)}
.grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:20px}
.sr{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
.lbl{font:500 13px var(--sf);color:var(--soft);letter-spacing:-.005em}
#bg{position:fixed;inset:0;width:100%;height:100%;z-index:-1;display:block}
.glass{--spec:.55;border-radius:24px;position:relative;background:rgba(255,255,255,.025);border:1px solid rgba(255,255,255,.18);box-shadow:inset 0 1px 0 rgba(255,255,255,var(--spec)),inset 0 -1px 0 rgba(255,255,255,.18),inset 1px 0 0 rgba(255,255,255,.08),inset -1px 0 0 rgba(255,255,255,.08),0 20px 40px -15px rgba(0,0,0,.45);transition:box-shadow .5s var(--spring),border-color .5s var(--spring),background .5s var(--spring)}
.glass{--soft:#c6c6c6}
@media(hover:hover){.glass:hover{--spec:.8;border-color:rgba(255,255,255,.28)}}
@property --spec{syntax:"<number>";inherits:false;initial-value:.55}
.glass.acc{border-radius:32px}
.pause.glass{-webkit-backdrop-filter:blur(6px) brightness(.55) saturate(160%);backdrop-filter:blur(6px) brightness(.55) saturate(160%)}
.glass,.glass *{text-shadow:0 1px 10px rgba(0,0,0,.45)}
.opt input:checked+label,.opt input:checked+label *,.btn.p{text-shadow:none}
.nogl .glass,.solid .glass{background:rgba(20,20,20,.92);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 22px;border-radius:9999px;text-decoration:none;font-weight:500;font-size:15px;border:0;cursor:pointer;font-family:inherit;white-space:nowrap;transition:transform .45s var(--spring),box-shadow .45s var(--spring),background .3s var(--spring),opacity .3s}
@media(hover:hover){.btn:hover{transform:translateY(-1px) scale(1.02)}}
.btn:active{transform:scale(.96);transition-duration:.15s}
.btn.p{background:#f4f4f4;color:#0a0a0a;box-shadow:inset 0 1px 1px rgba(255,255,255,.9),inset 0 -1px 1px rgba(0,0,0,.08),0 10px 24px -10px rgba(0,0,0,.5)}
.btn.p:hover{background:#fff;box-shadow:inset 0 1px 1px #fff,inset 0 -1px 1px rgba(0,0,0,.08),0 14px 30px -10px rgba(255,255,255,.25)}
.btn.s{background:rgba(255,255,255,.05);color:var(--ink);border:1px solid rgba(255,255,255,.22);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 -1px 0 rgba(255,255,255,.14)}
.btn.s:hover{background:rgba(255,255,255,.12);box-shadow:inset 0 1px 1px rgba(255,255,255,.65),inset 0 -1px 1px rgba(255,255,255,.14)}
.btn[disabled]{opacity:.35;cursor:not-allowed;transform:none}
:focus-visible{outline:3px solid #fff;outline-offset:3px;border-radius:6px}
.skip{position:fixed;left:16px;top:-80px;z-index:50;background:#fff;color:#0a0a0a;padding:12px 18px;border-radius:12px;font-weight:600;text-decoration:none}
.skip:focus{top:16px}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
@media (forced-colors:active){#bg{display:none}.glass{border:1px solid CanvasText;background:Canvas}.btn{border:1px solid ButtonText}}
.fade{position:fixed;inset:0 0 auto 0;height:96px;z-index:15;pointer-events:none;background:linear-gradient(rgba(10,10,10,.85),rgba(10,10,10,0));backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);-webkit-mask-image:linear-gradient(#000 35%,transparent);mask-image:linear-gradient(#000 35%,transparent)}
header.top{position:sticky;top:12px;z-index:20;margin:12px auto 0;max-width:2200px;padding:0 var(--g)}
.bar{position:relative;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;min-height:60px;padding:8px 8px 8px 22px;border-radius:9999px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.2);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 -1px 0 rgba(255,255,255,.16),0 20px 40px -15px rgba(0,0,0,.45);-webkit-backdrop-filter:blur(6px) brightness(.55) saturate(160%);backdrop-filter:blur(6px) brightness(.55) saturate(160%)}
.glass::after,.bar::after,.btn::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(260px circle at var(--mx,50%) var(--my,-30%),rgba(255,255,255,.12),transparent 62%);opacity:0;transition:opacity .6s var(--spring)}
@media(hover:hover){.glass:hover::after,.bar:hover::after,.btn:hover::after{opacity:1}}
.btn{position:relative}
.btn.p::after{background:radial-gradient(120px circle at var(--mx,50%) var(--my,-30%),rgba(255,255,255,.9),transparent 70%)}
.mz{opacity:0;transform:translateY(16px) scale(.97)}
.mz.in{opacity:1;transform:none;transition:opacity .9s var(--spring),transform 1.1s var(--spring),box-shadow .5s var(--spring),border-color .5s var(--spring),background .5s var(--spring)}
.pause{position:fixed;right:16px;bottom:16px;z-index:30;display:flex;align-items:center;gap:8px;min-height:44px;padding:0 16px 0 12px;border-radius:999px;border:0;color:var(--ink);font:500 14px var(--sf);cursor:pointer}
.pause.glass{-webkit-backdrop-filter:blur(6px) brightness(.55) saturate(160%);backdrop-filter:blur(6px) brightness(.55) saturate(160%)}
/* exemplo de layout */
main{padding:clamp(48px,8vh,96px) 0 120px}
.hero h1{font-size:clamp(52px,8vw,128px);letter-spacing:-.055em;line-height:.92}
.card{grid-column:span 4;padding:28px;min-height:220px;display:flex;flex-direction:column;justify-content:space-between}
.card .num{font-size:clamp(40px,4vw,72px);font-weight:500;letter-spacing:-.05em;line-height:1}
@media(max-width:900px){.card{grid-column:1/-1}}
</style>
</head>
<body>
<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<canvas id="bg" aria-hidden="true"></canvas>
<div class="fade" aria-hidden="true"></div>
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><filter id="lens" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB" x="0" y="0" width="100" height="60"><feImage id="lensmap" x="0" y="0" width="100" height="60" preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="70" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation="1.2"/></filter></svg>
<header class="top">
  <div class="bar" id="bar" style="grid-template-columns:1fr auto">
    <a href="#" style="text-decoration:none;font-weight:500">Meu projeto</a>
    <a class="btn p" href="#" style="min-height:44px">Ação principal</a>
  </div>
</header>
<main id="conteudo" tabindex="-1"><div class="wrap">
  <section class="hero" style="margin-bottom:64px"><p class="lbl">rótulo pequeno</p><h1>Título grande,<br>direto.</h1></section>
  <div class="grid">
    <article class="glass card"><p class="lbl">indicador</p><p class="num">R$ 12.480</p></article>
    <article class="glass card"><p class="lbl">indicador</p><p class="num">318</p></article>
    <article class="glass acc card"><p class="lbl">destaque</p><p class="num">+14%</p><a class="btn s" href="#" style="align-self:flex-start">Ver mais</a></article>
  </div>
</div></main>
<button class="pause glass" id="pause" aria-pressed="false"><svg id="pi" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg><span id="pt">Pausar fundo</span></button>
<script>
{
const rm=matchMedia('(prefers-reduced-motion: reduce)');
if(matchMedia('(prefers-reduced-transparency: reduce)').matches)document.documentElement.classList.add('solid');
let paused=rm.matches;
try{if(localStorage.getItem('lg-paused')!==null)paused=localStorage.getItem('lg-paused')==='1';}catch(e){}
const pb=document.getElementById('pause'),pt=document.getElementById('pt'),pi=document.getElementById('pi');
const syncPause=()=>{document.documentElement.classList.toggle('paused',paused);pb.setAttribute('aria-pressed',paused);pt.textContent=paused?'Animar fundo':'Pausar fundo';pi.innerHTML=paused?'<path d="M7 5l12 7-12 7z"/>':'<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>';};
syncPause();

const MAX=24;
const cv=document.getElementById('bg');
let gl=null;
try{gl=cv.getContext('webgl',{antialias:false,powerPreference:'low-power'});}catch(e){}
if(!gl){document.documentElement.classList.add('nogl');pb.hidden=true;}
else{
const vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const fs=`precision highp float;
#define MAX ${MAX}
uniform vec2 r,mo;uniform float t,dpr,sc,vel,mi;uniform int N;
uniform vec4 R[MAX];uniform vec2 K[MAX];
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);
 for(int i=0;i<5;i++){v+=a*n(p);p=m*p;a*=.5;}return v;}
float lit(vec2 px){
 vec2 dm=px-mo;float rr2=260.*dpr;float fo=exp(-dot(dm,dm)/(rr2*rr2))*mi;
 float an=fo*.42;px=mo+mat2(cos(an),-sin(an),sin(an),cos(an))*dm+dm*fo*.04;
 vec2 uv=(px+vec2(0.,sc))/r.y*1.6;float T=t*.06;
 vec2 q=vec2(fbm(uv+vec2(0.,T)),fbm(uv+vec2(5.2,1.3)-T));
 vec2 w=vec2(fbm(uv+3.*q+vec2(1.7,9.2)+.7*T),fbm(uv+3.*q+vec2(8.3,2.8)-.5*T));
 float f=fbm(uv+(3.5+vel*.7)*w);
 float bands=.5+.5*sin(f*12.+length(w)*6.);
 return smoothstep(.45,.8,f)*.5+smoothstep(.4,0.,bands)*.5;}
/* paleta: preto com veios cinza e brilho quase branco nas cristas (troque aqui pra mudar a cor do líquido) */
vec3 pal(float l){
 vec3 base=vec3(.03);
 vec3 c=mix(base,vec3(.22),smoothstep(.05,.85,l));
 c+=vec3(1.)*pow(smoothstep(.6,1.,l),3.)*.07;
 return c*(1.+vel*.08);}
float sdb(vec2 p,vec2 b,float rr){vec2 q=abs(p)-b+rr;return length(max(q,0.))+min(max(q.x,q.y),0.)-rr;}
void main(){
 vec2 p=gl_FragCoord.xy;
 float inside=0.;vec4 B=vec4(0.);vec2 BK=vec2(0.);float bd=0.;float sh=1e5;
 for(int i=0;i<MAX;i++){if(i>=N)break;
  float d=sdb(p-R[i].xy,R[i].zw,K[i].x)+2.*dpr;
  if(d<0.){inside=1.;B=R[i];BK=K[i];bd=d;}
  sh=min(sh,sdb(p-R[i].xy+vec2(0,12.*dpr),R[i].zw,K[i].x));}
 vec3 col;
 if(inside>.5){
  vec2 c=B.xy,hb=B.zw;float rr=BK.x;float e=1.5;
  vec2 g=vec2(sdb(p+vec2(e,0)-c,hb,rr)-sdb(p-vec2(e,0)-c,hb,rr),sdb(p+vec2(0,e)-c,hb,rr)-sdb(p-vec2(0,e)-c,hb,rr));
  vec2 nrm=normalize(g+1e-5);
  float depth=-bd;
  float bw=min(min(hb.x,hb.y)*.6,46.*dpr);
  float k=1.-clamp(depth/bw,0.,1.);
  float bend=k*k*k;
  vec2 sp=c+(p-c)*.97-nrm*bend*42.*dpr;
  float l=lit(sp);
  col=pal(l)*.86+vec3(.012);
  if(BK.y>.5)col=col*.92;
  vec2 ld=normalize(mix(vec2(-.55,.85),normalize(mo-c+vec2(.001)),mi*.8));float L=max(dot(nrm,ld),0.);
  col+=vec3(1.)*bend*(.03+L*.12);
 }else{
  col=pal(lit(p));
  vec2 dq=p-mo;col+=vec3(1.)*exp(-dot(dq,dq)/pow(300.*dpr,2.))*mi*.014;
 }
 col+=(h(p+fract(t*7.))-.5)*.018;
 gl_FragColor=vec4(clamp(col,0.,1.),1.);
}`;
const mk=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);return s;};
const pr=gl.createProgram();
gl.attachShader(pr,mk(gl.VERTEX_SHADER,vs));gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,fs));
gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){document.documentElement.classList.add('nogl');pb.hidden=true;}
else{
gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const loc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
const U=k=>gl.getUniformLocation(pr,k);
const ur=U('r'),ut=U('t'),ud=U('dpr'),un=U('N'),uR=U('R'),uK=U('K'),us=U('sc'),uv=U('vel'),umo=U('mo'),umi=U('mi');
let d=1,dirty=true;
const size=()=>{d=Math.min(devicePixelRatio||1,1.25)*(innerWidth<700?.55:.8);/* usa o tamanho real do canvas (sem a barra de rolagem), senão o vidro desloca */
 const W=cv.clientWidth||innerWidth,Hh=cv.clientHeight||innerHeight;cv.width=Math.round(W*d);cv.height=Math.round(Hh*d);gl.viewport(0,0,cv.width,cv.height);dirty=true;};
addEventListener('resize',size);size();
if('ResizeObserver' in window){const cvro=new ResizeObserver(size);cvro.observe(cv);}
const top=[...document.querySelectorAll('#pause')];
const els=[...document.querySelectorAll('.glass')].filter(e=>!e.closest('header.top')&&!top.includes(e)).concat(top);
const rad=new Map();
const radius=el=>{if(!rad.has(el))rad.set(el,parseFloat(getComputedStyle(el).borderTopLeftRadius)||0);return rad.get(el);};
addEventListener('resize',()=>rad.clear());
const RA=new Float32Array(MAX*4),KA=new Float32Array(MAX*2);
let mx=-1e4,my=-1e4,tx=-1e4,ty=-1e4,mint=0,mtar=0,lastMove=0,time=0,last=performance.now(),sig='',lastY=scrollY,v=0,sy=scrollY;
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;tx=e.clientX;ty=e.clientY;if(mx<-9e3){mx=tx;my=ty;}lastMove=performance.now();},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{lastMove=0;});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();document.documentElement.classList.add('nogl');});
const frame=now=>{
 const dt=Math.min(now-last,100);last=now;
 const y=scrollY,dy=y-lastY;lastY=y;
 const moving=!paused&&!rm.matches;
 const target=moving?Math.min(Math.abs(dy)/Math.max(dt,1)*.18,1):0;
 v+=(target-v)*(1-Math.pow(1-(target>v?.05:.025),dt/16.7));
 if(moving)sy+=(y-sy)*(1-Math.pow(.92,dt/16.7));
 if(!paused)time+=dt/1000*(1-v*2.4);
 /* mouse: segue com atraso e some devagar quando para */
 const fol=1-Math.pow(.965,dt/16.7);mx+=(tx-mx)*fol;my+=(ty-my)*fol;
 mtar=moving&&now-lastMove<2200?1:0;
 mint+=(mtar-mint)*(1-Math.pow(mtar>mint?.985:.992,dt/16.7));
 if(!gl.isContextLost()){
  let c=0,s='';const H=cv.clientHeight||innerHeight;
  const behind=[],front=[];
  for(const el of els){
   const b=el.getBoundingClientRect();
   if(b.width<1||b.height<1||b.bottom<-60||b.top>H+60)continue;
   (top.includes(el)?front:behind).push([el,b]);
  }
  const list=behind.slice(-(MAX-front.length)).concat(front);
  for(const [el,b] of list){
   const rr=Math.min(radius(el),b.width/2,b.height/2);
   RA[c*4]=(b.left+b.width/2)*d;RA[c*4+1]=(H-(b.top+b.height/2))*d;RA[c*4+2]=b.width/2*d;RA[c*4+3]=b.height/2*d;
   KA[c*2]=rr*d;KA[c*2+1]=el.classList.contains('acc')?1:0;
   s+=Math.round(b.left)+','+Math.round(b.top)+','+Math.round(b.width)+','+Math.round(b.height)+';';c++;
  }
  if(!paused||s!==sig||dirty||v>.002||(moving&&Math.abs(y-sy)>.5)){
   sig=s;dirty=false;
   gl.uniform2f(ur,cv.width,cv.height);gl.uniform1f(ut,time+20.);gl.uniform1f(ud,d);gl.uniform1f(us,-sy*.3*d);gl.uniform1f(uv,v);gl.uniform2f(umo,mx*d,((cv.clientHeight||innerHeight)-my)*d);gl.uniform1f(umi,mint);
   gl.uniform1i(un,c);gl.uniform4fv(uR,RA);gl.uniform2fv(uK,KA);
   gl.drawArrays(gl.TRIANGLES,0,3);
  }
 }
 requestAnimationFrame(frame);
};
requestAnimationFrame(frame);
pb.addEventListener('click',()=>{paused=!paused;dirty=true;syncPause();try{localStorage.setItem('lg-paused',paused?'1':'0');}catch(e){}});
}
}
}
</script>
<script>
{
const rm=matchMedia('(prefers-reduced-motion: reduce)');
/* lente da barra: mapa de deslocamento gerado no tamanho dela (Chrome/Edge); nos outros fica o vidro leve */
const bar=document.getElementById('bar');
const chromium=!!window.chrome&&!/Firefox/.test(navigator.userAgent);
const mkLens=()=>{
 const r=bar.getBoundingClientRect(),w=Math.max(1,Math.round(r.width)),h=Math.max(1,Math.round(r.height));
 const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),im=x.createImageData(w,h),D=im.data;
 const rr=h/2,band=Math.min(h/2,26),cx=w/2,cy=h/2,bx=w/2-rr,by=h/2-rr;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const px=i+.5-cx,py=j+.5-cy,qx=Math.abs(px)-bx,qy=Math.abs(py)-by;
  const ox=Math.max(qx,0),oy=Math.max(qy,0),ol=Math.hypot(ox,oy);
  const d=ol+Math.min(Math.max(qx,qy),0)-rr;
  let nx=0,ny=0;if(ol>0){nx=ox/ol*Math.sign(px);ny=oy/ol*Math.sign(py);}else if(qx>qy)nx=Math.sign(px);else ny=Math.sign(py);
  const k=Math.max(0,1-Math.min(1,-d/band)),b=k*k*(3-2*k)*k;
  const o=(j*w+i)*4;D[o]=128-nx*b*127;D[o+1]=128-ny*b*127;D[o+2]=128;D[o+3]=255;
 }
 x.putImageData(im,0,0);
 const f=document.getElementById('lens'),m=document.getElementById('lensmap');
 for(const el of [f,m]){el.setAttribute('width',w);el.setAttribute('height',h);}
 m.setAttribute('href',c.toDataURL());
 const v='url(#lens) brightness(.55) saturate(160%)';
 bar.style.backdropFilter=v;bar.style.webkitBackdropFilter=v;
};
if(chromium&&!document.documentElement.classList.contains('solid')){mkLens();let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(mkLens,150);});}
/* brilho segue o ponteiro dentro do vidro */
document.addEventListener('pointermove',e=>{let el=e.target.closest&&e.target.closest('.glass,.bar,.btn');while(el){const r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px');el=el.parentElement&&el.parentElement.closest('.glass,.bar');}},{passive:true});
/* materializar os vidros quando entram na tela */
if(!rm.matches&&'IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}}),{threshold:.12});
 document.querySelectorAll('main .glass').forEach((g,i)=>{const r=g.getBoundingClientRect();if(r.top<innerHeight*.9)return;g.classList.add('mz');g.style.transitionDelay=(i%3)*70+'ms';io.observe(g);});
}
}
</script>
</body>
</html>```

_Feito por Enzo Morais · VØID Systems_
