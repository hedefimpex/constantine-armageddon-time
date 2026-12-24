"use strict";
const canvas = document.getElementById("c"), ctx = canvas.getContext("2d"), msg = document.getElementById("msg");
const H = Art.H, FLOOR = 190;
const BACK = 171, FRONT = 212; // yürünebilir derinlik şeridi (ayakların ekran y'si)
const LIFT = 22; // arka katmanlar kaldırıma yer açmak için yukarı alınır
let W = 468, sky, shade, layers, ground, drawTrees, drawFront;
function build() {
  Art.setScale(canvas.height / H);
  layers = [ // [karo, kaydırma katsayısı]
    [Art.clouds(), .03], [Art.far(), .08], [Art.oldCity(), .18], [Art.bosphorus(), .3], [Art.shore(), .5]];
  ground = Art.ground();
  drawTrees = chunked(Art.trees, 200); drawFront = chunked(Art.front, 260);
}
// Ekran çözünürlüğünde çiz (S25 FE: 2340x1080); oyun koordinatları 216 birim yükseklikte.
function resize() {
  const h = Math.min(1080, Math.round(innerHeight * devicePixelRatio));
  const w = Math.round(h * innerWidth / innerHeight), rebuild = h !== canvas.height || !layers;
  canvas.width = w; canvas.height = h; W = w * H / h;
  ctx.imageSmoothingQuality = "high";
  if (rebuild) build();
  // gökyüzü + güneş ışıması ve köşe gölgesi
  sky = Art.make(W, H); shade = Art.make(W, H);
  const g = sky.getContext("2d"), sx = W * .7, sy = 112;
  g.drawImage(Art.sky(), 0, 0, W, H);
  Art.oval(g, sx, sy, 150, 150, Art.rad(g, sx, sy, 150, "#fffbd0ee", "#ffdf8855", "#ffc06000"));
  Art.oval(g, sx, sy, 17, 17, "#fffce0");
  const v = shade.getContext("2d");
  v.fillStyle = Art.rad(v, W / 2, H / 2, W * .66, "#0000", "#0000", "#3a0f2870"); v.fillRect(0, 0, W, H);
}

// Parça geri dönüşümü: yalnızca kameraya yakın parçalar bellekte tutulur.
function chunked(build, width) {
  const live = new Map();
  return (scroll, lo, hi) => {
    const a = Math.floor((scroll + lo) / width), b = Math.floor((scroll + hi) / width);
    for (const k of live.keys()) if (k < a - 1 || k > b + 1) live.delete(k);
    for (let i = a; i <= b; i++) { if (!live.has(i)) live.set(i, build(i)); ctx.drawImage(live.get(i), i * width - scroll, 0, width, H); }
  };
}
addEventListener("resize", resize); resize();

const keys = {}, pressed = {};
function setKey(k, v) {
  if (v && !keys[k]) pressed[k] = true;
  keys[k] = v;
  const b = document.querySelector(`[data-k=${k}]`); if (b) b.classList.toggle("on", v);
}
// Çoklu dokunma: her parmak ayrı izlenir, yön tuşları arasında kaydırılabilir.
const fingers = new Map();
const keyAt = e => document.elementFromPoint(e.clientX, e.clientY)?.dataset?.k;
function sync() { for (const b of document.querySelectorAll("button")) setKey(b.dataset.k, [...fingers.values()].includes(b.dataset.k)); }
addEventListener("pointerdown", e => { start(); fingers.set(e.pointerId, keyAt(e)); sync(); });
addEventListener("pointermove", e => { if (fingers.has(e.pointerId)) { fingers.set(e.pointerId, keyAt(e)); sync(); } });
for (const t of ["pointerup", "pointercancel"]) addEventListener(t, e => { fingers.delete(e.pointerId); sync(); });
addEventListener("contextmenu", e => e.preventDefault());
const map = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down", c: "duck", " ": "jump", x: "attack", z: "dash", Shift: "run" };
addEventListener("keydown", e => { if (map[e.key]) { start(); setKey(map[e.key], true); } });
addEventListener("keyup", e => { if (map[e.key]) setKey(map[e.key], false); });
addEventListener("blur", () => { fingers.clear(); for (const k in keys) setKey(k, false); });

let best = +localStorage.getItem("best") || 0, started = false, s;
function reset() {
  s = { x: 0, d: FLOOR, y: 0, vx: 0, vd: 0, vy: 0,   // d: derinlik, y: zıplama yüksekliği (yukarı negatif)
        face: 1, step: 0, attack: 0, dash: 0, cool: 0, hurt: 0, hp: 3, score: 0,
        cam: -W * .4, zoom: 1.04, next: 260, items: [], over: false };
}
function start() {
  if (s.over) { if (s.hurt > 0) return; reset(); }
  started = true; msg.hidden = true;
}
reset();

function spawn() {
  while (s.next < s.x + W * 1.5) {
    const n = Math.random();
    const d = BACK + 3 + Math.random() * (FRONT - BACK - 6); // her nesnenin kendi derinliği var
    s.items.push(n < .62 ? { t: "simit", x: s.next, d, y: Math.random() < .5 ? -10 : -46 }
      : n < .85 ? { t: "box", x: s.next, d, y: 0 } : { t: "gull", x: s.next, d, y: -29 });
    s.next += 70 + Math.random() * 90;
  }
  s.items = s.items.filter(i => i.x > s.x - W * 2);
}

function update(dt) {
  if (s.over) { s.hurt -= dt; return; }
  const duck = keys.duck && s.y >= 0, move = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
  const depth = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
  if (move) s.face = move;
  s.cool -= dt; s.attack -= dt; s.dash -= dt; s.hurt -= dt;
  if (pressed.attack && s.attack <= -.1) s.attack = .22;
  if (pressed.dash && s.cool <= 0) { s.dash = .2; s.cool = .8; }
  if (pressed.jump && s.y >= 0) s.vy = -265;
  const speed = duck ? 35 : keys.run ? 165 : 95;
  s.vx = s.dash > 0 ? s.face * 330 : move * speed;
  s.vd = depth * speed * .6;
  s.x += s.vx * dt; s.d = Math.max(BACK, Math.min(FRONT, s.d + s.vd * dt));
  s.vy += 700 * dt; s.y = Math.min(0, s.y + s.vy * dt); if (s.y >= 0) s.vy = 0;
  s.step += Math.hypot(s.vx, s.vd) * dt / 11;
  spawn();
  const top = s.y - (duck ? 20 : 34);
  for (const i of s.items) {
    if (i.t === "gull") i.x -= 28 * dt;
    const dx = i.x - s.x, near = Math.abs(i.d - s.d) < 8;
    if (near && i.t !== "simit" && s.attack > 0 && dx * s.face > -4 && dx * s.face < 30 && i.y > top - 8 && i.y - 14 < s.y) { i.gone = true; s.score += 5; continue; }
    const h = i.t === "box" ? 16 : 9;
    if (near && Math.abs(dx) < 11 && i.y > top && i.y - h < s.y) {
      if (i.t === "simit") { i.gone = true; s.score += 10; }
      else if (s.hurt <= 0) {
        i.gone = true; s.hp--; s.hurt = 1;
        if (!s.hp) {
          s.over = true; best = Math.max(best, s.score); localStorage.setItem("best", best);
          msg.innerHTML = `<b>Oyun bitti</b>Puan: ${s.score} · En iyi: ${best}<br>Yeniden oynamak için dokun.`; msg.hidden = false;
        }
      }
    }
  }
  s.items = s.items.filter(i => !i.gone);
  s.cam += (s.x - W * (s.face > 0 ? .38 : .62) - s.cam) * Math.min(1, dt * 4);
  // zoom paralaksı: 1'in altına inmez, yoksa katman kenarları görünür
  const want = s.dash > 0 || (keys.run && move) ? 1 : duck ? 1.11 : 1.04;
  s.zoom += (want - s.zoom) * Math.min(1, dt * 5);
}

// Yakın katmanlar uzaktakilerden daha çok yakınlaşır.
function zoomed(depth, draw) {
  const z = 1 + (s.zoom - 1) * depth;
  ctx.save(); ctx.translate(W / 2, FLOOR); ctx.scale(z, z); ctx.translate(-W / 2, -FLOOR); draw(); ctx.restore();
}
function tile(img, scroll, y0 = 0, y1 = H) { // yalnızca görünen satırlar çizilir
  const k = img.height / H;
  const P = img.lw; let x = -(((scroll % P) + P) % P) - P;
  for (; x < W + 40; x += P) ctx.drawImage(img, 0, y0 * k, img.width, (y1 - y0) * k, x, y0, P + .4, y1 - y0);
}

const { TAU, lin, rad, paint, path, box, oval, line } = Art;
const INK = "#2b1424";
// kalın dış çizgili uzuv
function limb(g, col, w, ...pts) { line(g, INK, w + 1.8, ...pts); line(g, col, w, ...pts); }

// Özgün karakter: kasketli, turuncu atkılı genç gezgin
function drawHero(duck) {
  const g = ctx, moving = Math.hypot(s.vx, s.vd) > 1, air = s.y < 0;
  const sw = air ? .7 : moving ? Math.sin(s.step) : 0, bob = moving && !air ? Math.abs(Math.cos(s.step)) * 1.5 : 0;
  const t = performance.now() / 1000;
  g.save(); g.translate(s.x - s.cam, s.d + s.y); g.scale(s.face, 1);
  if (s.hurt > 0 && !(Math.floor(s.hurt * 12) % 2)) g.globalAlpha = .35;
  if (s.dash > 0) for (let i = 1; i < 4; i++) oval(g, -i * 10, -18, 9, 13, `rgba(255,214,150,${.28 - i * .06})`);
  const hip = duck ? -8 : -14 - bob, top = hip - (duck ? 10 : 14);
  const leg = (k, col) => {
    const fx = sw * k * 8, fy = air ? -4 - k * 2 : -Math.max(0, Math.cos(s.step) * k) * 4 * (moving ? 1 : 0) - 1.5;
    limb(g, col, 4.2, [k, hip], [fx * .5 + (duck ? 6 : 2.5), (hip + fy) / 2], [fx + k * 2, fy - 1]);
    box(g, fx + k * 2 - 3, fy - 2.6, 8.4, 4.4, 2, lin(g, 0, fy - 3, 0, fy + 2, "#c4713a", "#6b3326"), INK, .9);
  };
  leg(-1, "#2c3a5e");
  limb(g, "#176b6e", 3.4, [-1, top + 4], [-5 + sw * 3, top + 9], [-4 + sw * 7, top + 13]);
  leg(1, "#465a86");
  // atkının uçuşan ucu
  const wave = Math.sin(t * 9) * (moving ? 3 : 1);
  path(g, [[-2, top], [-12, top - 1 + wave], [-20, top + 2 - wave], [-18, top + 6], [-11, top + 3 + wave * .5], [-2, top + 4]], lin(g, -20, 0, 0, 0, "#c94a25", "#ff9b34"), INK, .9);
  box(g, -6.5, top, 13, hip - top + 2, 5, lin(g, -6, 0, 7, 0, "#14525f", "#1f8f8a", "#67c9a4"), INK, 1);
  line(g, "#f7ecd0", 1.6, [2.5, top + 3], [2, hip - 1]); box(g, -6.5, hip - 2, 13, 2.8, 1, "#e0a63f", INK, .6);
  box(g, -9.5, top + 3, 5.5, 8, 2.5, lin(g, -9, 0, -4, 0, "#5d3526", "#a8683a"), INK, .9); // sırt çantası
  // baş
  const hy = top - 7;
  oval(g, 1, hy, 8, 8.2, rad(g, 4, hy - 2, 13, "#ffd3a6", "#e8a075", "#b96a58"), INK, 1);
  path(g, [[-7, hy - 2], [-8, hy + 4], [-4.5, hy + 6], [-3.5, hy + 1]], "#5a2c22", INK, .6);
  g.beginPath(); g.moveTo(-8, hy - 2); g.bezierCurveTo(-8, hy - 13, 10, hy - 13, 9.5, hy - 3.5); g.closePath();
  paint(g, lin(g, -8, hy - 10, 9, hy - 4, "#4b2338", "#a8434a", "#e2714d"), INK, 1);
  box(g, 5, hy - 5, 8.5, 2.6, 1.3, "#7a2e3e", INK, .8);
  const blink = t % 3.2 < .12;
  oval(g, 5, hy + .2, 1.9, blink ? .3 : 2.4, "#fff8ea", INK, .5); if (!blink) oval(g, 5.6, hy + .5, 1, 1.4, "#2b1424");
  oval(g, 9, hy + 2.5, 1.7, 1.4, "#e8966e"); line(g, INK, .7, [4.5, hy + 5], [7, hy + 4.5]);
  oval(g, -1, hy + 1.5, 1.8, 2.4, "#e8a075", INK, .6);
  box(g, -5.5, top - 1.5, 13, 4.6, 2.2, lin(g, -5, 0, 7, 0, "#b63f27", "#ffa23a"), INK, .9);
  // ön kol
  if (s.attack > 0) {
    limb(g, "#2aa093", 3.8, [1, top + 4], [8, top + 6], [14, top + 5]); oval(g, 15, top + 5, 2.6, 2.6, "#f0b083", INK, .8);
    g.beginPath(); g.arc(8, top + 6, 17, -1.1, 1.1); g.strokeStyle = "#fff2b8cc"; g.lineWidth = 3.5; g.stroke();
  } else {
    const hx = 3 - sw * 7, hand = top + 13 - (air ? 7 : 0);
    limb(g, "#2aa093", 3.8, [1, top + 4], [-sw * 3 + 2, top + 9], [hx, hand]); oval(g, hx, hand + 1, 2.3, 2.3, "#f0b083", INK, .8);
  }
  g.restore();
}

function drawItem(i, t) {
  const g = ctx, x = i.x - s.cam, y = i.d + i.y;
  if (x < -30 || x > W + 30) return;
  if (i.t === "simit") {
    const cy = y - 8 + Math.sin(t * 4 + i.x) * 1.5;
    oval(g, x, cy, 15, 15, rad(g, x, cy, 15, "#ffe98a77", "#ffd05a00"));
    g.beginPath(); g.arc(x, cy, 5.6, 0, TAU);
    g.strokeStyle = INK; g.lineWidth = 6.2; g.stroke();
    g.strokeStyle = lin(g, x - 7, cy + 7, x + 7, cy - 7, "#8a3f1c", "#d67a25", "#ffc456"); g.lineWidth = 4.4; g.stroke();
    for (let k = 0; k < 11; k++) oval(g, x + Math.cos(k * 1.9) * (4.6 + k % 3), cy + Math.sin(k * 1.9) * (4.6 + k % 3), .7, .5, "#fff0c4");
  } else if (i.t === "box") {
    box(g, x - 9.5, y - 18, 19, 18, 2, lin(g, x - 9, 0, x + 10, 0, "#6b3026", "#b4672f", "#eaa04c"), INK, 1.2);
    for (const k of [-3.5, 3]) line(g, "#5a2a22", .7, [x + k, y - 15], [x + k, y - 3]);
    limb(g, "#b96c32", 2.4, [x - 6.5, y - 15], [x + 6.5, y - 3]);
    for (const yy of [y - 18, y - 3.5]) box(g, x - 10.5, yy, 21, 3.5, 1, lin(g, x - 10, 0, x + 10, 0, "#7b3a28", "#f2ac55"), INK, .9);
  } else {
    const f = Math.sin(t * 10) * 7;
    path(g, [[x - 1, y - 7], [x + 9, y - 8 - f * .6], [x + 4, y - 4]], "#8d93a8", INK, .8);
    oval(g, x + 1, y - 5, 8, 4.2, lin(g, 0, y - 9, 0, y, "#fffaf0", "#c9b8bc"), INK, 1);
    path(g, [[x + 7, y - 6], [x + 14, y - 8], [x + 8, y - 3]], "#e8dcd4", INK, .7);
    oval(g, x - 6, y - 8, 4, 3.8, "#fffaf0", INK, .9); path(g, [[x - 9.5, y - 9], [x - 15, y - 7], [x - 9, y - 6]], "#ffa530", INK, .6); oval(g, x - 7, y - 9, .8, .8, INK);
    path(g, [[x - 3, y - 7], [x + 3, y - 10 - f], [x + 13, y - 9 - f * 1.2], [x + 5, y - 5]], lin(g, x - 3, 0, x + 13, 0, "#fffaf0", "#9b9fb4"), INK, .9);
  }
}

function shadow(x, d, w) {
  oval(ctx, x - s.cam - 2, d - .5, w * .65, 2.8, "#2a0c1c66");
}

function render(t) {
  ctx.setTransform(canvas.height / H, 0, 0, canvas.height / H, 0, 0);
  ctx.lineJoin = ctx.lineCap = "round";
  ctx.drawImage(sky, 0, 0, W, H);
  layers.forEach(([img, f], n) => zoomed(f, () => {
    ctx.save(); if (n) ctx.translate(0, -LIFT); tile(img, s.cam * f + (n === 0 ? t * 3 : 0), 0, n ? 194 : 120); ctx.restore();
  }));
  zoomed(.7, () => { ctx.save(); ctx.translate(0, -LIFT); drawTrees(s.cam * .7, -40, W + 40); ctx.restore(); });
  zoomed(1, () => {
    tile(ground, s.cam, 142);
    for (const i of s.items) shadow(i.x, i.d, i.t === "box" ? 20 : 12);
    shadow(s.x, s.d, 17);
    // Öndeki (büyük d) sonra çizilir: karakter nesnelerin önünden ve arkasından geçer.
    const order = [...s.items.map(i => [i.d, () => drawItem(i, t)]), [s.d, () => drawHero(keys.duck && s.y >= 0)]];
    for (const [, draw] of order.sort((a, b) => a[0] - b[0])) draw();
  });
  // güneşte süzülen toz zerreleri
  for (let i = 0; i < 26; i++) {
    const x = ((i * 137.5 + t * (4 + i % 5) - s.cam * 1.2) % (W + 20) + W + 20) % (W + 20) - 10, y = 40 + (i * 53) % 160 + Math.sin(t + i) * 5;
    oval(ctx, x, y, .7 + i % 3 * .35, .7 + i % 3 * .35, "#fff0b477");
  }
  zoomed(1.6, () => drawFront(s.cam * 1.6, -60, W + 60));
  ctx.drawImage(shade, 0, 0, W, H);
  box(ctx, W / 2 - 84, 5, 168, 17, 8, lin(ctx, 0, 5, 0, 22, "#fff0cc", "#e7b980"), "#4e2c22", 1.6);
  ctx.textAlign = "center"; ctx.font = "bold 10px serif";
  ctx.fillStyle = "#b3402b"; ctx.fillText(`${"♥".repeat(s.hp)}${"♡".repeat(3 - s.hp)}`, W / 2 - 52, 17);
  ctx.fillStyle = "#4e2c22"; ctx.fillText(`SİMİT PUANI ${s.score}`, W / 2 + 20, 17);
}

let last = performance.now(), clock = 0;
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (!document.hidden) { clock += dt; if (started) update(dt); render(clock); }
  for (const k in pressed) delete pressed[k];
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
