// Fundo líquido do tema Liquid Glass (docs/TEMA_LIQUID_GLASS.md, seção 6), adaptado para React:
// liga e desliga com o componente e acompanha os cartões .glass quando a página muda.

/** Máximo de cartões com refração por quadro. */
const MAX = 24;

const VERTEX = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FRAGMENT = `precision highp float;
#define MAX ${MAX}
uniform vec3 ac;uniform vec2 r,mo;uniform float t,dpr,sc,vel,mi;uniform int N;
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
/* paleta: preto com veios cinza bem escuros e a cor de destaque (--accent, em theme.css) só nas cristas (troque aqui pra mudar a cor do líquido) */
vec3 pal(float l){
 vec3 base=vec3(.03);
 vec3 c=mix(base,vec3(.13),smoothstep(.05,.85,l));
 c=mix(c,ac,smoothstep(.61,.88,l)); /* a crista chega na cor exata dos botões */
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

/**
 * Inicia o fundo no canvas e devolve a função que desliga tudo. Com prefers-reduced-motion o fundo fica parado.
 * onUnsupported: sem WebGL (ou contexto perdido), os cartões viram vidro escuro sólido.
 */
export function startLiquid(canvas: HTMLCanvasElement, onUnsupported: () => void): () => void {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power" });
  if (!gl) {
    onUnsupported();
    return () => {};
  }

  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  };
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    onUnsupported();
    return () => {};
  }

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const u = (name: string) => gl.getUniformLocation(program, name);
  const U = { r: u("r"), t: u("t"), dpr: u("dpr"), N: u("N"), R: u("R"), K: u("K"), sc: u("sc"), vel: u("vel"), mo: u("mo"), mi: u("mi"), ac: u("ac") };

  const abort = new AbortController();
  const { signal } = abort;

  // tamanho real do canvas (sem a barra de rolagem), senão o vidro sai do lugar no Windows
  const width = () => canvas.clientWidth || window.innerWidth;
  const height = () => canvas.clientHeight || window.innerHeight;
  let scale = 1;
  let dirty = true;
  let radii = new WeakMap<Element, number>();
  const resize = () => {
    scale = Math.min(window.devicePixelRatio || 1, 1.25) * (window.innerWidth < 700 ? 0.45 : 0.55); // a imagem é difusa: resolução menor não aparece e pesa bem menos
    canvas.width = Math.round(width() * scale);
    canvas.height = Math.round(height() * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const accent = getComputedStyle(canvas).getPropertyValue("--accent").trim();
    const rgb = /^#[0-9a-f]{6}$/i.test(accent) ? parseInt(accent.slice(1), 16) : 0;
    gl.uniform3f(U.ac, (rgb >> 16) / 255, ((rgb >> 8) & 255) / 255, (rgb & 255) / 255);
    radii = new WeakMap();
    dirty = true;
  };
  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);

  // lista de cartões: refeita só quando o conteúdo da página muda
  let cards: Element[] = [];
  let stale = true;
  const mutations = new MutationObserver(() => {
    stale = true;
  });
  mutations.observe(document.body, { childList: true, subtree: true });
  const radius = (el: Element) => {
    let value = radii.get(el);
    if (value === undefined) {
      value = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
      radii.set(el, value);
    }
    return value;
  };

  const rects = new Float32Array(MAX * 4);
  const kinds = new Float32Array(MAX * 2);
  let mx = -1e4, my = -1e4, tx = -1e4, ty = -1e4;
  let mouse = 0, lastMove = 0, time = 0, velocity = 0;
  let last = performance.now();
  let lastY = window.scrollY, softY = window.scrollY;
  let signature = "";
  let wasPaused = reduced.matches;

  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch") return;
      tx = e.clientX;
      ty = e.clientY;
      if (mx < -9e3) {
        mx = tx;
        my = ty;
      }
      lastMove = performance.now();
    },
    { passive: true, signal },
  );
  document.documentElement.addEventListener("pointerleave", () => (lastMove = 0), { signal });
  canvas.addEventListener(
    "webglcontextlost",
    (e) => {
      e.preventDefault();
      onUnsupported();
    },
    { signal },
  );

  let raf = 0;
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (gl.isContextLost()) return;
    // parado, 30 quadros por segundo bastam; rolando, acompanha a tela para o vidro não atrasar
    if (window.scrollY === lastY && now - last < 30) return;
    const dt = Math.min(now - last, 100);
    last = now;
    const paused = reduced.matches;
    if (paused !== wasPaused) {
      wasPaused = paused;
      dirty = true;
    }
    const y = window.scrollY;
    const dy = y - lastY;
    lastY = y;
    const moving = !paused;
    const target = moving ? Math.min((Math.abs(dy) / Math.max(dt, 1)) * 0.18, 1) : 0;
    velocity += (target - velocity) * (1 - Math.pow(1 - (target > velocity ? 0.05 : 0.025), dt / 16.7));
    if (moving) softY += (y - softY) * (1 - Math.pow(0.92, dt / 16.7));
    if (!paused) time += (dt / 1000) * (1 - velocity * 2.4);
    // o mouse segue com atraso e some devagar quando para
    const follow = 1 - Math.pow(0.965, dt / 16.7);
    mx += (tx - mx) * follow;
    my += (ty - my) * follow;
    const mouseTarget = moving && now - lastMove < 2200 ? 1 : 0;
    mouse += (mouseTarget - mouse) * (1 - Math.pow(mouseTarget > mouse ? 0.985 : 0.992, dt / 16.7));

    if (stale) {
      stale = false;
      cards = [...document.querySelectorAll(".lg .glass")].filter((el) => !el.closest("header"));
    }
    const H = height();
    let count = 0;
    let next = "";
    for (const el of cards) {
      if (count >= MAX) break;
      const b = el.getBoundingClientRect();
      if (b.width < 1 || b.height < 1 || b.bottom < -60 || b.top > H + 60) continue;
      rects[count * 4] = (b.left + b.width / 2) * scale;
      rects[count * 4 + 1] = (H - (b.top + b.height / 2)) * scale;
      rects[count * 4 + 2] = (b.width / 2) * scale;
      rects[count * 4 + 3] = (b.height / 2) * scale;
      kinds[count * 2] = Math.min(radius(el), b.width / 2, b.height / 2) * scale;
      kinds[count * 2 + 1] = el.classList.contains("acc") ? 1 : 0;
      next += `${Math.round(b.left)},${Math.round(b.top)},${Math.round(b.width)},${Math.round(b.height)};`;
      count++;
    }

    // pausado e sem nada mudando na tela, não redesenha
    if (paused && next === signature && !dirty && velocity <= 0.002) return;
    signature = next;
    dirty = false;
    gl.uniform2f(U.r, canvas.width, canvas.height);
    gl.uniform1f(U.t, time + 20);
    gl.uniform1f(U.dpr, scale);
    gl.uniform1f(U.sc, -softY * 0.3 * scale);
    gl.uniform1f(U.vel, velocity);
    gl.uniform2f(U.mo, mx * scale, (H - my) * scale);
    gl.uniform1f(U.mi, mouse);
    gl.uniform1i(U.N, count);
    gl.uniform4fv(U.R, rects);
    gl.uniform2fv(U.K, kinds);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    abort.abort();
    resizeObserver.disconnect();
    mutations.disconnect();
  };
}
