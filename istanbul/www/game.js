"use strict";
const canvas = document.getElementById("c"), ctx = canvas.getContext("2d"), msg = document.getElementById("msg");
const H = Art.H, FLOOR = 190;
const BACK = 171, FRONT = 212; // yürünebilir derinlik şeridi (ayakların ekran y'si)
const LIFT = 22; // arka katmanlar kaldırıma yer açmak için yukarı alınır
let W = 468; // S25 FE yatay: 2340x1080 = 468x216 piksel, 5 kat büyütme
function resize() {
  W = Math.round(H * innerWidth / innerHeight);
  canvas.width = W; canvas.height = H; ctx.imageSmoothingEnabled = false;
}
addEventListener("resize", resize); resize();

const sky = Art.sky();
const layers = [ // [karo, kaydırma katsayısı]
  [Art.clouds(), .03], [Art.far(), .08], [Art.oldCity(), .18], [Art.bosphorus(), .3], [Art.shore(), .5]];
const ground = Art.ground();

// Parça geri dönüşümü: yalnızca kameraya yakın parçalar bellekte tutulur.
function chunked(build, width) {
  const live = new Map();
  return (scroll, lo, hi) => {
    const a = Math.floor((scroll + lo) / width), b = Math.floor((scroll + hi) / width);
    for (const k of live.keys()) if (k < a - 1 || k > b + 1) live.delete(k);
    for (let i = a; i <= b; i++) { if (!live.has(i)) live.set(i, build(i)); ctx.drawImage(live.get(i), Math.round(i * width - scroll), 0); }
  };
}
const drawTrees = chunked(Art.trees, 200), drawFront = chunked(Art.front, 260);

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
        cam: -W * .4, zoom: 1, next: 260, items: [], over: false };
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
  const want = s.dash > 0 || (keys.run && move) ? .96 : duck ? 1.08 : 1; // zoom paralaksı
  s.zoom += (want - s.zoom) * Math.min(1, dt * 5);
}

// Yakın katmanlar uzaktakilerden daha çok yakınlaşır.
function zoomed(depth, draw) {
  const z = 1 + (s.zoom - 1) * depth;
  ctx.save(); ctx.translate(W / 2, FLOOR); ctx.scale(z, z); ctx.translate(-W / 2, -FLOOR); draw(); ctx.restore();
}
function tile(img, scroll) {
  const P = img.width; let x = -(((Math.round(scroll) % P) + P) % P) - P;
  for (; x < W + 40; x += P) ctx.drawImage(img, x, 0);
}

const hero = Art.make(32, 40), hp = Art.pen(hero.getContext("2d"));
const outline = Art.make(32, 40); // koyu dış çizgi karakteri arka plandan ayırır
function drawHero(duck) {
  const g = hero.getContext("2d"), R = hp.R; g.clearRect(0, 0, 32, 40);
  const moving = Math.hypot(s.vx, s.vd) > 1, air = s.y < 0, a = air ? 4 : moving ? Math.round(Math.sin(s.step) * 5) : 0;
  const d = duck ? 8 : 0;
  R("#1d2942", 12 - a / 2, 28 + d / 2, 4, 10 - d / 2); R("#2c3d63", 17 + a / 2, 28 + d / 2, 4, 10 - d / 2);
  R("#6b3b22", 11 - a, 37, 6, 3); R("#84492a", 17 + a, 37, 6, 3);
  R("#1f8f8a", 10, 17 + d, 13, 13 - d / 2); R("#f3efe2", 15, 17 + d, 3, 8); R("#d9a441", 10, 27 + d / 2, 13, 2);
  R("#e8b08a", 11, 6 + d, 11, 11); R("#3a2318", 9, 4 + d, 13, 5); R("#3a2318", 9, 8 + d, 3, 7); R("#1b1b1b", 18, 10 + d, 2, 2);
  R("#f08a24", 10, 16 + d, 13, 3); R("#f08a24", 10 - (moving ? 7 : 2), 17 + d + (moving ? Math.round(Math.sin(s.step * 2)) : 2), 8, 3);
  if (s.attack > 0) { R("#e8b08a", 21, 20 + d, 8, 3); R("#fff6c4", 29, 15 + d, 2, 13); R("#ffd34d", 27, 14 + d, 2, 2); R("#ffd34d", 27, 28 + d, 2, 2); }
  else R("#e8b08a", 16 - a / 2, 23 + d, 3, 5);
  const o = outline.getContext("2d"); o.globalCompositeOperation = "source-over"; o.clearRect(0, 0, 32, 40);
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) o.drawImage(hero, dx, dy);
  o.globalCompositeOperation = "source-in"; o.fillStyle = "#14101f"; o.fillRect(0, 0, 32, 40);
  o.globalCompositeOperation = "source-over"; o.drawImage(hero, 0, 0);
  ctx.save(); ctx.translate(Math.round(s.x - s.cam), Math.round(s.d + s.y)); ctx.scale(s.face, 1);
  if (s.dash > 0) { ctx.globalAlpha = .3; ctx.drawImage(outline, -34, -40); ctx.globalAlpha = 1; }
  if (s.hurt <= 0 || Math.floor(s.hurt * 12) % 2) ctx.drawImage(outline, -16, -40);
  ctx.restore();
}

function drawItem(i, t) {
  const p = Art.pen(ctx), x = Math.round(i.x - s.cam), y = Math.round(i.d + i.y);
  if (x < -30 || x > W + 30) return;
  if (i.t === "simit") {
    const cy = y - 6 + Math.round(Math.sin(t * 4 + i.x));
    p.disc("#7a3d12", x, cy, 7); p.disc("#d98a2b", x, cy, 6); p.disc("#7a3d12", x, cy, 2); p.disc("#4f8fc4", x, cy, 1);
    for (const [a, b] of [[-4, -2], [0, -5], [4, -1], [-2, 4], [3, 3]]) p.R("#fff0c0", x + a, cy + b, 1, 1);
  } else if (i.t === "box") {
    p.R("#3d2414", x - 9, y - 17, 18, 17); p.R("#a9713d", x - 7, y - 15, 14, 13);
    for (let k = 0; k < 12; k++) p.R("#5c3820", x - 6 + k, y - 14 + k, 2, 2);
  } else {
    const f = Math.sin(t * 10) > 0 ? -5 : 2;
    p.R("#f7f9fb", x - 7, y - 8, 13, 5); p.R("#f7f9fb", x - 10, y - 10, 5, 5); p.R("#f2a62c", x - 14, y - 8, 4, 2); p.R("#111", x - 9, y - 9, 1, 1);
    p.R("#a9bccb", x - 3, y - 8 + f, 7, 4); p.R("#3b4656", x + 2, y - 8 + f, 4, 2);
  }
}

function shadow(x, d, w) {
  const p = Art.pen(ctx); ctx.globalAlpha = .35;
  p.R("#0b0913", x - s.cam - w / 2, d - 2, w, 3); p.R("#0b0913", x - s.cam - w / 2 + 2, d - 3, w - 4, 5);
  ctx.globalAlpha = 1;
}

function render(t) {
  ctx.drawImage(sky, 0, 0, W, H);
  Art.pen(ctx).disc("#fff3b0", Math.round(W * .82), 30, 13);
  layers.forEach(([img, f], n) => zoomed(f, () => {
    ctx.save(); if (n) ctx.translate(0, -LIFT); tile(img, s.cam * f + (n === 0 ? t * 3 : 0)); ctx.restore();
  }));
  zoomed(.7, () => { ctx.save(); ctx.translate(0, -LIFT); drawTrees(s.cam * .7, -40, W + 40); ctx.restore(); });
  zoomed(1, () => {
    tile(ground, s.cam);
    for (const i of s.items) shadow(i.x, i.d, i.t === "box" ? 20 : 12);
    shadow(s.x, s.d, 16);
    // Öndeki (büyük d) sonra çizilir: karakter nesnelerin önünden ve arkasından geçer.
    const order = [...s.items.map(i => [i.d, () => drawItem(i, t)]), [s.d, () => drawHero(keys.duck && s.y >= 0)]];
    for (const [, draw] of order.sort((a, b) => a[0] - b[0])) draw();
  });
  // Ön plan karakteri kapatırken yarı saydam kalır.
  ctx.globalAlpha = .88; zoomed(1.6, () => drawFront(s.cam * 1.6, -60, W + 60)); ctx.globalAlpha = 1;
  ctx.font = "bold 10px monospace"; ctx.fillStyle = "#101a2ccc"; ctx.fillRect(W / 2 - 80, 5, 160, 15);
  ctx.textAlign = "center"; ctx.fillStyle = "#fff";
  ctx.fillText(`${"♥".repeat(s.hp)}${"♡".repeat(3 - s.hp)}  SİMİT PUANI ${s.score}`, W / 2, 16);
}

let last = performance.now(), clock = 0;
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (!document.hidden) { clock += dt; if (started) update(dt); render(clock); }
  for (const k in pressed) delete pressed[k];
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
