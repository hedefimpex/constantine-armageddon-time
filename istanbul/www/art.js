"use strict";
// Vektör çizim fırçaları (karakter, nesneler, arayüz). Koordinatlar 216 birim yükseklikte.
const Art = (() => {
  const H = 216, TAU = Math.PI * 2;
  let S = 5;
  function make(w, h) {
    const c = document.createElement("canvas"); c.width = Math.ceil(w * S); c.height = Math.ceil(h * S);
    c.lw = w; c.lh = h; const g = c.getContext("2d"); g.scale(c.width / w, c.height / h); g.lineJoin = g.lineCap = "round";
    return c;
  }
  // --- fırçalar ---
  const lin = (g, x0, y0, x1, y1, ...cols) => { const gr = g.createLinearGradient(x0, y0, x1, y1); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; };
  const rad = (g, x, y, r, ...cols) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; };
  function paint(g, fill, ink, w = .8) { if (fill) { g.fillStyle = fill; g.fill(); } if (ink) { g.strokeStyle = ink; g.lineWidth = w; g.stroke(); } }
  function path(g, pts, fill, ink, w) { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); paint(g, fill, ink, w); }
  function box(g, x, y, w, h, r, fill, ink, lw) { g.beginPath(); g.roundRect(x, y, w, h, r); paint(g, fill, ink, lw); }
  function oval(g, x, y, rx, ry, fill, ink, w) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); paint(g, fill, ink, w); }
  function line(g, col, w, ...pts) { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.strokeStyle = col; g.lineWidth = w; g.stroke(); }
  return { H, TAU, make, lin, rad, paint, path, box, oval, line,
    setScale: s => { S = s; }, get scale() { return S; } };
})();
