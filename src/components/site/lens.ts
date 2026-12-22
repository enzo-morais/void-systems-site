// Lente da barra do topo (docs/TEMA_LIQUID_GLASS.md, seção 5). Só no Chrome e no Edge: os outros não aceitam
// filtro SVG em backdrop-filter e ficam com o vidro leve do theme.css.

function draw(bar: HTMLElement) {
  const box = bar.getBoundingClientRect();
  const w = Math.max(1, Math.round(box.width));
  const h = Math.max(1, Math.round(box.height));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const filter = document.getElementById("lens");
  const map = document.getElementById("lensmap");
  if (!ctx || !filter || !map) return;

  const image = ctx.createImageData(w, h);
  const r = h / 2;
  const band = Math.min(h / 2, 26);
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const px = i + 0.5 - w / 2;
      const py = j + 0.5 - h / 2;
      const qx = Math.abs(px) - (w / 2 - r);
      const qy = Math.abs(py) - (h / 2 - r);
      const ox = Math.max(qx, 0);
      const oy = Math.max(qy, 0);
      const len = Math.hypot(ox, oy);
      const d = len + Math.min(Math.max(qx, qy), 0) - r;
      let nx = 0;
      let ny = 0;
      if (len > 0) {
        nx = (ox / len) * Math.sign(px);
        ny = (oy / len) * Math.sign(py);
      } else if (qx > qy) nx = Math.sign(px);
      else ny = Math.sign(py);
      const k = Math.max(0, 1 - Math.min(1, -d / band));
      const bend = k * k * (3 - 2 * k) * k;
      image.data.set([128 - nx * bend * 127, 128 - ny * bend * 127, 128, 255], (j * w + i) * 4);
    }
  }
  ctx.putImageData(image, 0, 0);
  for (const el of [filter, map]) {
    el.setAttribute("width", String(w));
    el.setAttribute("height", String(h));
  }
  map.setAttribute("href", canvas.toDataURL());
  bar.style.backdropFilter = "url(#lens) brightness(.55) saturate(160%)";
}

/** Liga a lente na barra e devolve a função que desliga. */
export function installLens(bar: HTMLElement): () => void {
  const solid = window.matchMedia("(prefers-reduced-transparency: reduce)").matches;
  if (!("chrome" in window) || /Firefox/.test(navigator.userAgent) || solid) return () => {};
  let timer = 0;
  const observer = new ResizeObserver(() => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => draw(bar), 150);
  });
  observer.observe(bar);
  return () => {
    window.clearTimeout(timer);
    observer.disconnect();
  };
}
