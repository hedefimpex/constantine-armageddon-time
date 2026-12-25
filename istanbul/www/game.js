"use strict";
const canvas = document.getElementById("c"), ctx = canvas.getContext("2d"), msg = document.getElementById("msg");
const H = Art.H, FLOOR = 190;
const BACK = 171, FRONT = 212; // yürünebilir derinlik şeridi (ayakların ekran y'si)
let W = 468, VH = 216, Y0 = 0, shade; // yatay ekran; VH/Y0 yalnızca sahnenin üstünde boşluk olursa farklılaşır

// Fotoğraf katmanları. s: birim/piksel, row→y: görselin hangi satırı ekranda nereye oturur,
// r0-r1: görselin dolu satırları, f: kaydırma katsayısı.
function photo(name, f, s, row, y, r0, r1) {
  const img = new Image(); img.src = `img/${name}.webp`;
  return { img, f, s, y: y + (r0 - row) * s, r0, r1 };
}
const sky = photo("sky", 0, 1, 0, 0, 0, 672);
const layers = [
  photo("clouds", .03, .3, 27, 24, 20, 300),
  photo("far", .08, .3, 240, 76, 0, 544),
  photo("oldcity", .18, .28, 427, 140, 36, 430),
  photo("bosphorus", .3, .3, 270, 122, 90, 432),
  photo("shore", .5, .275, 339, 166, 0, 345),
  photo("trees", .7, .24, 393, 167, 200, 400)];
const ground = photo("ground", 1, .265, 575, 170, 500, 756);
const front = photo("front_tall", 1.6, 216 / 448, 896, 216, 0, 896);
// 3B modelden render edilmiş karakter ve nesneler (art/render_sprites.py)
const load = name => Object.assign(new Image(), { src: `img/${name}.webp` });
const hero = load("hero"), simitImg = load("simit"), crateImg = load("crate"), gullImg = load("gull");
let ready = false;
Promise.all([...[sky, ...layers, ground, front].map(l => l.img), hero, simitImg, crateImg, gullImg, ...Jungle.images, ...Pine.images].map(i => i.decode())).then(() => { Jungle.ready(); Pine.ready(); ready = true; });

// Ekran çözünürlüğünde çiz (S25 FE: 2340x1080); oyun koordinatları 216 birim yükseklikte.
function resize() {
  // S25 FE yatay: 2340x1080; 216 birim yükseklik (birim başına 5 piksel)
  const h = Math.min(1080, Math.round(innerHeight * devicePixelRatio));
  const w = Math.round(h * innerWidth / innerHeight);
  canvas.width = w; canvas.height = h; W = w * H / h; VH = H;
  Art.setScale(h / H);
  shade = Art.make(W, VH); // köşe gölgesi bir kez üretilir
  const v = shade.getContext("2d");
  v.fillStyle = Art.rad(v, W / 2, VH / 2, W * .66, "#0000", "#0000", pine() ? "#1a2a0838" : "#0a142860"); // çam sahnesi daha aydınlık v.fillRect(0, 0, W, VH);
}
addEventListener("resize", () => resize());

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
// Analog kol: itme miktarı hızı belirler; yatay sağ-sol, dikey derinlik.
const stick = document.getElementById("stick"), knob = document.getElementById("knob"), axis = { x: 0, y: 0, id: null };
function steer(e) {
  const r = stick.getBoundingClientRect(), R = r.width * .34;
  let dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2;
  const len = Math.hypot(dx, dy), k = len > R ? R / len : 1;
  dx *= k; dy *= k; knob.style.transform = `translate(${dx}px,${dy}px)`;
  const m = Math.hypot(dx, dy) / R, dead = .18, g = m > dead ? (m - dead) / (1 - dead) / m : 0;
  axis.x = dx / R * g; axis.y = dy / R * g;
}
function release() { axis.x = axis.y = 0; axis.id = null; knob.style.transform = ""; stick.classList.remove("on"); }
stick.addEventListener("pointerdown", e => {
  if (axis.id !== null) return;
  axis.id = e.pointerId; stick.setPointerCapture(e.pointerId); stick.classList.add("on"); steer(e);
});
stick.addEventListener("pointermove", e => { if (e.pointerId === axis.id) steer(e); });
for (const t of ["pointerup", "pointercancel", "lostpointercapture"]) stick.addEventListener(t, e => { if (e.pointerId === axis.id) release(); });

addEventListener("pointerdown", e => { start(); if (e.pointerId === axis.id) return; fingers.set(e.pointerId, keyAt(e)); sync(); });
addEventListener("pointermove", e => { if (fingers.has(e.pointerId)) { fingers.set(e.pointerId, keyAt(e)); sync(); } });
for (const t of ["pointerup", "pointercancel"]) addEventListener(t, e => { fingers.delete(e.pointerId); sync(); });
addEventListener("contextmenu", e => e.preventDefault());
const map = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down", c: "duck", " ": "jump", x: "attack", z: "dash", Shift: "run" };
addEventListener("keydown", e => { if (map[e.key]) { start(); setKey(map[e.key], true); } });
addEventListener("keyup", e => { if (map[e.key]) setKey(map[e.key], false); });
addEventListener("blur", () => { release(); fingers.clear(); for (const k in keys) setKey(k, false); });

let best = +localStorage.getItem("best") || 0, started = false, s;
const THEMES = {
  pine: { title: "Çam Ormanı", label: "Çam", score: "KOZALAK", intro: "Altın kozalakları topla. Kütükleri VUR ile parçala ya da üstünden atla, kuşların altından eğil." },
  jungle: { title: "Vahşi Orman", label: "Orman", score: "SPOR", intro: "Işıklı sporları topla. Et yiyen çiçekleri VUR ile kes ya da üstünden atla, sarkanların altından eğil." },
  city: { title: "İstanbul Koşusu", label: "İstanbul", score: "SİMİT", intro: "Simitleri topla, sandıkları VUR ile kır ya da üstünden atla." },
};
let theme = localStorage.getItem("atmosfer"); if (!THEMES[theme]) theme = "pine";
const jungle = () => theme === "jungle", pine = () => theme === "pine";
const themeBtn = document.getElementById("theme");
function showIntro() {
  resize();
  themeBtn.textContent = `Atmosfer: ${THEMES[theme].label} ⇄`;
  msg.innerHTML = `<b>${THEMES[theme].title}</b>${THEMES[theme].intro}<br>Analog kolla yürü. Başlamak için bir tuşa bas.`; msg.hidden = false;
}
themeBtn.addEventListener("pointerdown", e => {
  e.stopPropagation();
  const names = Object.keys(THEMES); theme = names[(names.indexOf(theme) + 1) % names.length]; localStorage.setItem("atmosfer", theme);
  release(); reset(); started = false; showIntro();
});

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
showIntro();

function spawn() {
  while (s.next < s.x + W * 1.5) {
    const n = Math.random();
    const d = BACK + 3 + Math.random() * (FRONT - BACK - 6); // her nesnenin kendi derinliği var
    s.items.push(n < .62 ? { t: "simit", x: s.next, d, y: Math.random() < .5 ? -10 : -62 }
      : n < .85 ? { t: "box", x: s.next, d, y: 0 } : { t: "gull", x: s.next, d, y: -41 });
    s.next += 70 + Math.random() * 90;
  }
  s.items = s.items.filter(i => i.x > s.x - W * 2);
}

function update(dt) {
  if (s.over) { s.hurt -= dt; return; }
  const duck = keys.duck && s.y >= 0, clamp = v => Math.max(-1, Math.min(1, v));
  const ax = clamp(axis.x + (keys.right ? 1 : 0) - (keys.left ? 1 : 0)), ay = clamp(axis.y + (keys.down ? 1 : 0) - (keys.up ? 1 : 0));
  if (Math.abs(ax) > .15) s.face = Math.sign(ax);
  s.cool -= dt; s.attack -= dt; s.dash -= dt; s.hurt -= dt;
  if (pressed.attack && s.attack <= -.1) s.attack = .22;
  if (pressed.dash && s.cool <= 0) { s.dash = .2; s.cool = .8; }
  if (pressed.jump && s.y >= 0) s.vy = -265;
  const speed = duck ? 35 : keys.run ? 165 : 95;
  s.vx = s.dash > 0 ? s.face * 330 : ax * speed;
  s.vd = ay * speed * .6;
  s.x += s.vx * dt; s.d = Math.max(BACK, Math.min(FRONT, s.d + s.vd * dt));
  s.vy += 700 * dt; s.y = Math.min(0, s.y + s.vy * dt); if (s.y >= 0) s.vy = 0;
  s.step += Math.hypot(s.vx, s.vd) * dt; // yürüme animasyonu alınan yola bağlı
  spawn();
  const top = s.y - (duck ? 36 : 54);
  for (const i of s.items) {
    if (i.t === "gull" && !jungle()) i.x -= 28 * dt; // sarkan kapan yerinde durur
    const dx = i.x - s.x, near = Math.abs(i.d - s.d) < 8;
    if (near && i.t !== "simit" && s.attack > 0 && dx * s.face > -4 && dx * s.face < 30 && i.y > top - 8 && i.y - 14 < s.y) { i.gone = true; s.score += 5; continue; }
    const h = i.t === "box" ? (jungle() ? 26 : pine() ? 20 : 16) : 9;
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
  const want = s.dash > 0 || (keys.run && Math.abs(ax) > .15) ? 1 : duck ? 1.11 : 1.04;
  s.zoom += (want - s.zoom) * Math.min(1, dt * 5);
}

// Yakın katmanlar uzaktakilerden daha çok yakınlaşır.
function zoomed(depth, draw) {
  const z = 1 + (s.zoom - 1) * depth;
  ctx.save(); ctx.translate(W / 2, FLOOR); ctx.scale(z, z); ctx.translate(-W / 2, -FLOOR); draw(); ctx.restore();
}
function tile(l, scroll) {
  const P = l.img.width * l.s; let x = -(((scroll % P) + P) % P) - P; // yalnızca ekrana giren kopyalar
  for (; x < W + 40; x += P) if (x + P > -40)
    ctx.drawImage(l.img, 0, l.r0, l.img.width, l.r1 - l.r0, x, l.y, P + .3, (l.r1 - l.r0) * l.s);
}

const { lin, rad, oval, box } = Art;

function drawHero(duck) {
  const g = ctx, moving = Math.hypot(s.vx, s.vd) > 4;
  const f = s.y < 0 ? 9 : duck ? 10 : s.attack > 0 ? 11 : moving ? Math.floor(s.step / 52 * 8) % 8 : 8;
  const k = .205, fw = 368 * k; // kare 368 px; tabanlar 346. satırda
  g.save(); g.translate(s.x - s.cam, s.d + s.y); g.scale(s.face, 1);
  if (s.hurt > 0 && !(Math.floor(s.hurt * 12) % 2)) g.globalAlpha = .35;
  const paint = dx => g.drawImage(hero, f % 4 * 368, Math.floor(f / 4) * 368, 368, 368, -fw / 2 + dx, -346 * k, fw, fw);
  if (s.dash > 0) { const a = g.globalAlpha; for (let i = 3; i; i--) { g.globalAlpha = a * (.3 - i * .07); paint(-i * 11); } g.globalAlpha = a; }
  paint(0);
  if (s.attack > 0) { g.beginPath(); g.arc(10, -36, 20, -.9, .9); g.strokeStyle = "#fff6d0bb"; g.lineWidth = 2.5; g.stroke(); }
  g.restore();
}

function drawItem(i, t) {
  const x = i.x - s.cam, y = i.d + i.y;
  if (x < -40 || x > W + 40) return;
  if (pine()) {
    if (i.t === "simit") Pine.drawCone(ctx, x, y, t, i);
    else if (i.t === "box") Pine.drawStump(ctx, x, y);
    else Pine.drawFlyer(ctx, x, y, t, i);
  } else if (jungle()) {
    if (i.t === "simit") Jungle.drawSpore(ctx, x, y, t, i);
    else if (i.t === "box") Jungle.drawTrap(ctx, x, y, t, i, i.x - s.x);
    else Jungle.drawHanging(ctx, x, y, t, i, -Y0);
  } else if (i.t === "simit") {
    const cy = y - 8 + Math.sin(t * 4 + i.x) * 1.5;
    oval(ctx, x, cy, 16, 16, rad(ctx, x, cy, 16, "#ffe98a88", "#ffd05a00"));
    ctx.drawImage(simitImg, x - 9.5, cy - 9.5, 19, 19);
  } else if (i.t === "box") {
    ctx.drawImage(crateImg, x - 13.6, y - 169 * .142, 192 * .142, 192 * .142);
  } else {
    const f = Math.floor(t * 6 + i.x) & 1;
    ctx.drawImage(gullImg, f * 256, 0, 256, 224, x - 16.5, y - 21, 33, 28.9);
  }
}

// Yolun altı: zemin dokusunun alt bandı aşağı doğru tekrarlanır ve koyulaşır.
function underground(g) {
  const bottom = VH - Y0, band = 34, src = band / g.s, sy = g.img.height - src - 2, P = g.img.width * g.s;
  const x0 = -((s.cam % P) + P) % P;
  for (let n = 0, y = 217; y < bottom; y += band, n++) {
    ctx.save(); ctx.translate(0, n % 2 ? y : y + band); ctx.scale(1, n % 2 ? 1 : -1); // sırayla aynalanır: dikiş olmaz
    for (let x = x0; x < W; x += P) ctx.drawImage(g.img, 0, sy, g.img.width, src, x, 0, P + .3, band + .3);
    ctx.restore();
  }
  const deep = jungle() ? ["#0d0a0600", "#0d0a06d8", "#0d0a06fa", "#0d0a06ff"] : ["#0a060800", "#0a060866", "#0a0608aa", "#0a0608cc"];
  ctx.fillStyle = lin(ctx, 0, 214, 0, bottom, ...deep); ctx.fillRect(0, 214, W, bottom - 214);
}

function shadow(x, d, w) {
  oval(ctx, x - s.cam - 2, d - .5, w * .65, 2.8, "#2a0c1c66");
}

function render(t) {
  const k = canvas.width / W, top = -Y0;
  ctx.setTransform(k, 0, 0, k, 0, Y0 * k); // oyun koordinatları (0..216) ekranın ortasında
  ctx.lineJoin = ctx.lineCap = "round";
  ctx.imageSmoothingQuality = "medium";
  if (pine()) Pine.background(ctx, W, t, s.cam, zoomed, tile, top);
  else if (jungle()) Jungle.background(ctx, W, t, s.cam, zoomed, tile, top);
  else {
    // gökyüzü tüm üst alanı doldurur; güneş görünsün diye fotoğraf sağ kısmından kırpılır
    if (top) ctx.drawImage(sky.img, 640, 0, 700, 672, 0, top, W, H - top); else ctx.drawImage(sky.img, 0, 0, W, H);
    if (top) {
      ctx.save(); ctx.translate(0, top * .72); tile(layers[0], s.cam * .02 + t * 5 + 200); ctx.restore();
      ctx.save(); ctx.translate(0, top * .36); tile(layers[0], s.cam * .025 + t * 2 + 60); ctx.restore();
      for (let i = 0; i < 4; i++) { // uzaktan geçen martılar
        const x = (i * 97 + t * (9 + i * 3)) % (W + 60) - 30, w = 16 - i * 2;
        ctx.drawImage(gullImg, (Math.floor(t * 5 + i) & 1) * 256, 0, 256, 224, W - x, top * (.62 - i * .09) + 20, w, w * .875);
      }
    }
    layers.forEach((l, n) => zoomed(l.f, () => tile(l, s.cam * l.f + (n === 0 ? t * 3 : 0))));
  }
  zoomed(1, () => {
    const g = pine() ? Pine.ground : jungle() ? Jungle.ground : ground;
    if (VH - Y0 > 218) underground(g);
    tile(g, s.cam);
    for (const i of s.items) shadow(i.x, i.d, i.t === "box" ? 20 : 12);
    shadow(s.x, s.d, 17);
    // Öndeki (büyük d) sonra çizilir: karakter nesnelerin önünden ve arkasından geçer.
    const order = [...s.items.map(i => [i.d, () => drawItem(i, t)]), [s.d, () => drawHero(keys.duck && s.y >= 0)]];
    for (const [, draw] of order.sort((a, b) => a[0] - b[0])) draw();
  });
  if (pine()) Pine.foreground(ctx, W, t, s.cam, zoomed, tile);
  else if (jungle()) Jungle.foreground(ctx, W, t, s.cam, zoomed, tile, top);
  else {
    // güneşte süzülen toz zerreleri
    for (let i = 0; i < 26; i++) {
      const x = ((i * 137.5 + t * (4 + i % 5) - s.cam * 1.2) % (W + 20) + W + 20) % (W + 20) - 10, y = 40 + (i * 53) % 160 + Math.sin(t + i) * 5;
      oval(ctx, x, y, .7 + i % 3 * .35, .7 + i % 3 * .35, "#fff0b477");
    }
    zoomed(1.6, () => tile(front, s.cam * 1.6));
  }
  ctx.drawImage(shade, 0, top, W, VH);
  ctx.translate(0, top); // puan tablosu ekranın en üstünde
  box(ctx, W / 2 - 84, 5, 168, 17, 8, lin(ctx, 0, 5, 0, 22, "#fff0cc", "#e7b980"), "#4e2c22", 1.6);
  ctx.textAlign = "center"; ctx.font = "bold 10px serif";
  ctx.fillStyle = "#b3402b"; ctx.fillText(`${"♥".repeat(s.hp)}${"♡".repeat(3 - s.hp)}`, W / 2 - 52, 17);
  ctx.fillStyle = "#4e2c22"; ctx.fillText(`${THEMES[theme].score} PUANI ${s.score}`, W / 2 + 20, 17);
}

let last = performance.now(), clock = 0;
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (!document.hidden && ready) { clock += dt; if (started) update(dt); render(clock); }
  for (const k in pressed) delete pressed[k];
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
