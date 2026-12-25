"use strict";
const canvas = document.getElementById("c"), ctx = canvas.getContext("2d"), msg = document.getElementById("msg");
const VH = 216, K = Math.SQRT1_2, RES = 4; // K: 45° bakışta zeminin ekrandaki sıkışması
let W = 468;
const load = n => Object.assign(new Image(), { src: `img/${n}.webp` });
const img = Object.fromEntries(Object.keys(META).map(n => [n, load(n)]));
let ready = false, dirt;
Promise.all(Object.values(img).map(i => i.decode())).then(() => {
  dirt = ctx.createPattern(img.dirt, "repeat"); dirt.setTransform(new DOMMatrix().scale(1 / RES));
  ready = true;
});
function resize() {
  const h = Math.min(1080, Math.round(innerHeight * devicePixelRatio)), w = Math.round(h * innerWidth / innerHeight);
  canvas.width = w; canvas.height = h; W = w * VH / h;
}
addEventListener("resize", resize); resize();

// ---------- giriş ----------
const keys = {}, pressed = {};
function setKey(k, v) {
  if (v && !keys[k]) pressed[k] = true;
  keys[k] = v;
  const b = document.querySelector(`[data-k=${k}]`); if (b) b.classList.toggle("on", v);
}
const fingers = new Map();
const keyAt = e => document.elementFromPoint(e.clientX, e.clientY)?.dataset?.k;
function sync() { for (const b of document.querySelectorAll("button")) setKey(b.dataset.k, [...fingers.values()].includes(b.dataset.k)); }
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
stick.addEventListener("pointerdown", e => { if (axis.id !== null) return; axis.id = e.pointerId; stick.setPointerCapture(e.pointerId); stick.classList.add("on"); steer(e); });
stick.addEventListener("pointermove", e => { if (e.pointerId === axis.id) steer(e); });
for (const t of ["pointerup", "pointercancel", "lostpointercapture"]) stick.addEventListener(t, e => { if (e.pointerId === axis.id) release(); });
addEventListener("pointerdown", e => { start(); if (e.pointerId === axis.id) return; fingers.set(e.pointerId, keyAt(e)); sync(); });
addEventListener("pointermove", e => { if (fingers.has(e.pointerId)) { fingers.set(e.pointerId, keyAt(e)); sync(); } });
for (const t of ["pointerup", "pointercancel"]) addEventListener(t, e => { fingers.delete(e.pointerId); sync(); });
addEventListener("contextmenu", e => e.preventDefault());
const map = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down", " ": "jump", x: "attack", Shift: "run" };
addEventListener("keydown", e => { if (map[e.key]) { start(); setKey(map[e.key], true); } });
addEventListener("keyup", e => { if (map[e.key]) setKey(map[e.key], false); });
addEventListener("blur", () => { release(); fingers.clear(); for (const k in keys) setKey(k, false); });

// ---------- durum ----------
let s, started = false;
const seen = new Set(), MAP = 24;
function reset(saved) {
  s = { x: World.home.x, y: World.home.y + 62, z: 0, vz: 0, dir: 2, step: 0, attack: 0, moving: false,
        got: new Set(), time: 0, saveIn: 2, ...saved };
  if (World.blocked(s.x, s.y, 0)) { s.x = World.home.x; s.y = World.home.y + 62; }
  s.camx = s.x - W / 2; s.camy = s.y * K - VH / 2 - 10;
}
function save() { localStorage.setItem("world", JSON.stringify({ x: s.x, y: s.y, got: [...s.got], time: s.time, seen: [...seen] })); }
{
  let d = null; try { d = JSON.parse(localStorage.getItem("world")); } catch {}
  if (d && d.got.length < World.cones.length) { d.seen.forEach(k => seen.add(k)); reset({ x: d.x, y: d.y, got: new Set(d.got), time: d.time }); }
  else reset();
}
const total = World.cones.length;
msg.innerHTML = `<b>Açık Dünya</b>Ormana dağılmış ${total} altın kozalağı bul.<br>Kolla her yöne yürü, KOŞ ile hızlan. ZIPLA ile kütüklerin üstünden geç,<br>VUR ile çalı ve kütükleri parçala. Başlamak için dokun.`;
function start() {
  if (s.got.size >= total) { if (s.wait > 0) return; seen.clear(); reset(); }
  started = true; msg.hidden = true;
}

// ---------- hayvanlar ----------
const R = World.rnd;
const rabbits = Array.from({ length: 22 }, () => {
  let x, y; do { x = 300 + R() * 1800; y = 300 + R() * 1800; } while (World.blocked(x, y, 0));
  return { x, y, vx: 0, vy: 0, t: R() * 3, face: 1, hop: R() };
});
rabbits.push({ x: World.home.x - 95, y: World.home.y + 80, vx: 0, vy: 0, t: 1, face: 1, hop: 0 });
const birds = Array.from({ length: 7 }, (_, i) => ({ x: R() * World.SIZE, y: 500 + R() * 1400, v: 35 + R() * 25, a: i % 2 ? 0 : Math.PI, z: 75 + R() * 30, p: R() * 6 }));
const puffs = [];
const puff = (x, y, color, n = 8, spread = 30) => { for (let i = 0; i < n; i++) puffs.push({ x, y, z: 4 + Math.random() * 8, vx: (Math.random() - .5) * spread * 2, vy: (Math.random() - .5) * spread, vz: 20 + Math.random() * 40, life: .5 + Math.random() * .4, color }); };

function update(dt) {
  if (s.got.size >= total) { s.wait -= dt; return; }
  s.time += dt;
  const clamp = v => Math.max(-1, Math.min(1, v));
  let ax = clamp(axis.x + (keys.right ? 1 : 0) - (keys.left ? 1 : 0)), ay = clamp(axis.y + (keys.down ? 1 : 0) - (keys.up ? 1 : 0));
  const m = Math.hypot(ax, ay); if (m > 1) { ax /= m; ay /= m; }
  const speed = keys.run ? 135 : 75, vx = ax * speed, vy = ay * speed;
  s.moving = m > .05;
  if (s.moving) s.dir = (Math.round(Math.atan2(ay, ax) / (Math.PI / 4)) + 8) % 8;
  if (pressed.jump && s.z <= 0) s.vz = 130;
  s.vz -= 380 * dt; s.z = Math.max(0, s.z + s.vz * dt); if (!s.z) s.vz = 0;
  const free = (x, y) => !World.blocked(x, y, s.z) || World.blocked(s.x, s.y, s.z); // içine düşmüşse çıkabilsin
  if (vx && free(s.x + vx * dt, s.y)) s.x += vx * dt; // eksen eksen: engel boyunca kayar
  if (vy && free(s.x, s.y + vy * dt)) s.y += vy * dt;
  if (s.moving) { s.step += Math.hypot(vx, vy) * dt; if (keys.run && !s.z && Math.random() < dt * 14) puff(s.x, s.y, "#c9d68a99", 1, 8); }
  s.attack -= dt;
  if (pressed.attack && s.attack <= -.1) {
    s.attack = .24;
    const a = s.dir * Math.PI / 4, hx = s.x + Math.cos(a) * 18, hy = s.y + Math.sin(a) * 18;
    for (const o of World.objects) if (o.chop && !o.gone && Math.hypot(o.x - hx, o.y - hy) < 24) { o.gone = true; puff(o.x, o.y, o.n === "bush" ? "#6f9a1e" : "#8a5528", 16, 50); }
  }
  for (const c of World.cones) if (!s.got.has(c.id) && Math.hypot(c.x - s.x, c.y - s.y) < 17) {
    s.got.add(c.id); puff(c.x, c.y, "#ffd858", 14, 40);
    if (s.got.size >= total) {
      s.wait = 1.5; save();
      msg.innerHTML = `<b>Hepsini buldun!</b>${total} kozalak · ${Math.floor(s.time / 60)} dk ${Math.floor(s.time % 60)} sn<br>Yeniden başlamak için dokun.`; msg.hidden = false;
    }
  }
  // tavşanlar: gezinir, yaklaşınca kaçar
  for (const r of rabbits) {
    const dx = r.x - s.x, dy = r.y - s.y, d = Math.hypot(dx, dy);
    r.t -= dt;
    if (d < 55) { r.vx = dx / d * 95; r.vy = dy / d * 95; r.t = .5; }
    else if (r.t <= 0) { const go = Math.random() < .5, a = Math.random() * 6.283; r.vx = go ? Math.cos(a) * 28 : 0; r.vy = go ? Math.sin(a) * 28 : 0; r.t = .6 + Math.random() * 2; }
    if (r.vx || r.vy) {
      const nx = r.x + r.vx * dt, ny = r.y + r.vy * dt;
      if (!World.blocked(nx, ny, 0)) { r.x = nx; r.y = ny; } else { r.vx = -r.vx; r.vy = -r.vy; }
      r.hop += dt * 5; if (Math.abs(r.vx) > 4) r.face = Math.sign(r.vx);
    } else r.hop = 0;
  }
  for (const b of birds) { b.x += Math.cos(b.a) * b.v * dt; if (b.x > World.SIZE + 100) b.x = -100; if (b.x < -100) b.x = World.SIZE + 100; }
  for (const p of puffs) { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z = Math.max(0, p.z + p.vz * dt); p.vz -= 140 * dt; }
  for (let i = puffs.length - 1; i >= 0; i--) if (puffs[i].life <= 0) puffs.splice(i, 1);
  // kamera yumuşak takip eder, yürüme yönüne biraz bakar
  const tx = s.x + ax * 35 - W / 2, ty = (s.y + ay * 30) * K - VH / 2 - 10, k = Math.min(1, dt * 4);
  s.camx += (Math.max(0, Math.min(World.SIZE - W, tx)) - s.camx) * k;
  s.camy += (Math.max(0, Math.min(World.SIZE * K - VH, ty)) - s.camy) * k;
  for (let j = -3; j <= 3; j++) for (let i = -4; i <= 4; i++) if (i * i / 16 + j * j / 9 <= 1.1)
    seen.add((Math.floor(s.x / World.SIZE * MAP) + i) + "," + (Math.floor(s.y / World.SIZE * MAP) + j));
  if ((s.saveIn -= dt) <= 0) { s.saveIn = 2; save(); }
}

// ---------- çizim ----------
const oval = (x, y, rx, ry, fill) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fillStyle = fill; ctx.fill(); };
function sprite(name, x, y, flip) { // x,y: çapanın ekran (kamera öncesi) konumu
  const i = img[name], [ax, ay] = META[name];
  if (flip) { ctx.save(); ctx.translate(x, 0); ctx.scale(-1, 1); ctx.drawImage(i, -ax / RES, y - ay / RES, i.width / RES, i.height / RES); ctx.restore(); }
  else ctx.drawImage(i, x - ax / RES, y - ay / RES, i.width / RES, i.height / RES);
}
function pathLine(p) { // yumuşatılmış patika (ekran düzleminde)
  ctx.moveTo(p[0][0], p[0][1] * K);
  for (let i = 1; i < p.length - 1; i++) ctx.quadraticCurveTo(p[i][0], p[i][1] * K, (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2 * K);
  ctx.lineTo(p.at(-1)[0], p.at(-1)[1] * K);
}
function ground(t) {
  const T = img.grass.width / RES;
  for (let y = Math.floor(s.camy / T) * T; y < s.camy + VH; y += T)
    for (let x = Math.floor(s.camx / T) * T; x < s.camx + W; x += T) ctx.drawImage(img.grass, x, y, T + .5, T + .5);
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.beginPath(); for (const p of World.paths) pathLine(p);
  ctx.strokeStyle = "#3a4a1066"; ctx.lineWidth = 42; ctx.stroke();
  ctx.strokeStyle = "#7a6a2a99"; ctx.lineWidth = 36; ctx.stroke();
  ctx.strokeStyle = dirt; ctx.lineWidth = 30; ctx.stroke();
  const p = World.pond, y = p.y * K, ry = p.ry * K;
  if (p.x + p.rx + 20 > s.camx && p.x - p.rx - 20 < s.camx + W && y + ry + 20 > s.camy && y - ry - 20 < s.camy + VH) {
    oval(p.x, y, p.rx + 10, ry + 8, "#6b5a2c");
    const g = ctx.createRadialGradient(p.x, y - 10, 10, p.x, y, p.rx);
    g.addColorStop(0, "#1f6f86"); g.addColorStop(.75, "#3d9aa6"); g.addColorStop(1, "#86c9b8");
    oval(p.x, y, p.rx, ry, g);
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 9; i++) {
      const k = (t * .25 + i * .37) % 1, x = p.x + Math.sin(i * 2.4) * p.rx * .65, yy = y + Math.cos(i * 3.1) * ry * .6;
      ctx.strokeStyle = `rgba(220,250,240,${.5 * (1 - k)})`; ctx.beginPath(); ctx.ellipse(x, yy, 3 + k * 14, (3 + k * 14) * .5, 0, 0, 7); ctx.stroke();
    }
    for (let i = 0; i < 7; i++) { const x = p.x + Math.sin(i * 1.9 + 1) * p.rx * .7, yy = y + Math.cos(i * 2.7) * ry * .65 + Math.sin(t + i); ctx.beginPath(); ctx.moveTo(x, yy); ctx.arc(x, yy, 6, .5, 6.1); ctx.fillStyle = "#5f9a2a"; ctx.fill(); }
  }
}
function drawFire(o, t) {
  const x = o.x, y = o.y * K - 4;
  ctx.save(); ctx.globalCompositeOperation = "lighter";
  const g = ctx.createRadialGradient(x, y - 4, 0, x, y - 4, 48);
  g.addColorStop(0, `rgba(255,150,40,${.35 + .08 * Math.sin(t * 11)})`); g.addColorStop(1, "rgba(255,120,20,0)"); oval(x, y - 4, 48, 40, g);
  ctx.restore();
  for (const [col, w, h, f] of [["#e2521c", 7, 17, 9], ["#ff9a22", 5, 13, 13], ["#ffe27a", 2.6, 8, 17]]) {
    const hh = h * (1 + .22 * Math.sin(t * f) + .1 * Math.sin(t * f * 2.3)), sw = Math.sin(t * f * .7) * 2;
    ctx.beginPath(); ctx.moveTo(x - w, y); ctx.quadraticCurveTo(x - w, y - hh * .5, x + sw, y - hh); ctx.quadraticCurveTo(x + w, y - hh * .5, x + w, y); ctx.quadraticCurveTo(x, y + 4, x - w, y); ctx.fillStyle = col; ctx.fill();
  }
}
function drawHero() {
  const f = s.attack > 0 ? 9 : s.moving || s.z > 0 ? Math.floor(s.step / 44 * 8) % 8 : 8;
  const fw = 224, [ax, ay] = META.hero, x = s.x, y = s.y * K - s.z * K;
  ctx.drawImage(img.hero, f * fw, s.dir * fw, fw, fw, x - ax / RES, y - ay / RES, fw / RES, fw / RES);
}
function render(t) {
  const k = canvas.height / VH;
  ctx.setTransform(k, 0, 0, k, 0, 0);
  ctx.save(); ctx.translate(-Math.round(s.camx * k) / k, -Math.round(s.camy * k) / k);
  ground(t);
  if (s.z > 0) oval(s.x, s.y * K, 8, 4, "#1a2a0655");
  const list = [], hx = s.x, hy = s.y * K;
  const visible = (x, y) => x > s.camx - 80 && x < s.camx + W + 80 && y > s.camy - 40 && y < s.camy + VH + 120;
  for (const o of World.objects) {
    const y = o.y * K;
    if (o.gone || !visible(o.x, y)) continue;
    list.push([o.y, () => {
      // karakter ağacın / kulübenin arkasında kalırsa o nesne saydamlaşır
      const [ax, ay] = META[o.n], w = img[o.n].width / RES;
      const hides = (o.tree || o.n === "cabin") && o.y > s.y && Math.abs(hx - o.x) < w * .32 && hy - 12 > y - ay / RES + 8;
      if (hides) ctx.globalAlpha = .4;
      sprite(o.n, o.x, y);
      ctx.globalAlpha = 1;
      if (o.n === "fire") drawFire(o, t);
    }]);
  }
  for (const c of World.cones) if (!s.got.has(c.id) && visible(c.x, c.y * K)) list.push([c.y, () => {
    const y = c.y * K, bob = Math.sin(t * 3 + c.id) * 2 - 3, g = ctx.createRadialGradient(c.x, y - 9 + bob, 0, c.x, y - 9 + bob, 17);
    g.addColorStop(0, "#fff3a8cc"); g.addColorStop(1, "#fff3a800");
    oval(c.x, y, 7, 3.5, "#1a2a0655"); oval(c.x, y - 9 + bob, 17, 17, g); sprite("cone", c.x, y + bob);
  }]);
  for (const r of rabbits) if (visible(r.x, r.y * K)) list.push([r.y, () => {
    const up = r.vx || r.vy ? Math.abs(Math.sin(r.hop * 1.6)) : 0;
    sprite(up > .4 ? "rabbit1" : "rabbit0", r.x, r.y * K - up * 5, r.face < 0);
  }]);
  list.push([s.y, drawHero]);
  for (const [, draw] of list.sort((a, b) => a[0] - b[0])) draw();
  for (const p of puffs) oval(p.x, p.y * K - p.z * K, 1.8, 1.8, p.color);
  // kulübe bacasından duman
  for (let i = 0; i < 6; i++) { const q = (t * .22 + i / 6) % 1; oval(World.home.x + 23 + Math.sin(q * 5 + i) * 5 + q * 14, World.home.y * K - 58 - q * 46, 2.5 + q * 7, 2.5 + q * 6, `rgba(235,235,220,${.45 * (1 - q)})`); }
  // kelebekler
  for (let i = 0; i < 10; i++) {
    const bx = World.glade.x + Math.sin(t * .4 + i * 1.7) * 140 + Math.sin(t * 2 + i) * 9, by = World.glade.y * K + Math.cos(t * .3 + i * 2.3) * 80 + Math.sin(t * 3 + i) * 5 - 16;
    const b = i < 3 ? [World.home.x + bx - World.glade.x, World.home.y * K + by - World.glade.y * K + 60] : [bx, by], w = 2.8 * Math.abs(Math.sin(t * 12 + i)) + .4;
    oval(b[0] - w * .8, b[1], w, 2, i % 2 ? "#ffd24a" : "#f07ba0"); oval(b[0] + w * .8, b[1], w, 2, i % 2 ? "#ffd24a" : "#f07ba0");
  }
  for (const b of birds) {
    const y = b.y * K;
    if (!visible(b.x, y)) continue;
    oval(b.x, y, 7, 3, "#1a2a0633");
    sprite(Math.floor(t * 7 + b.p) & 1 ? "bird1" : "bird0", b.x, y - b.z * K, Math.cos(b.a) > 0);
  }
  ctx.restore();
  const v = ctx.createRadialGradient(W / 2, VH / 2, VH * .4, W / 2, VH / 2, W * .62);
  v.addColorStop(0, "rgba(20,30,5,0)"); v.addColorStop(1, "rgba(20,30,5,.34)"); ctx.fillStyle = v; ctx.fillRect(0, 0, W, VH);
  hud(t);
}
function hud() {
  ctx.beginPath(); ctx.roundRect(W / 2 - 48, 6, 96, 18, 9); ctx.fillStyle = "#24330fd9"; ctx.fill(); ctx.strokeStyle = "#e7b980"; ctx.lineWidth = 1.2; ctx.stroke();
  sprite("cone", W / 2 - 30, 21);
  ctx.fillStyle = "#fff0cf"; ctx.font = "bold 10px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(`${s.got.size} / ${total}`, W / 2 + 8, 15.5);
  // mini harita: yalnızca gezilen yerler açılır
  const S = 62, x0 = W - S - 10, y0 = 8, k = S / World.SIZE, c = S / MAP;
  ctx.fillStyle = "#1b260c"; ctx.fillRect(x0 - 2, y0 - 2, S + 4, S + 4);
  ctx.save(); ctx.beginPath();
  for (const id of seen) { const [i, j] = id.split(",").map(Number); if (i >= 0 && j >= 0 && i < MAP && j < MAP) ctx.rect(x0 + i * c, y0 + j * c, c + .4, c + .4); }
  ctx.clip();
  ctx.fillStyle = "#6f9a2c"; ctx.fillRect(x0, y0, S, S);
  oval(x0 + World.pond.x * k, y0 + World.pond.y * k, World.pond.rx * k, World.pond.ry * k, "#3d9aa6");
  ctx.strokeStyle = "#c9a56a"; ctx.lineWidth = 1.2; ctx.beginPath();
  for (const p of World.paths) p.forEach(([x, y], i) => ctx[i ? "lineTo" : "moveTo"](x0 + x * k, y0 + y * k));
  ctx.stroke();
  ctx.fillStyle = "#b4512f"; ctx.fillRect(x0 + World.home.x * k - 2.5, y0 + World.home.y * k - 2.5, 5, 5);
  for (const q of World.cones) if (!s.got.has(q.id)) oval(x0 + q.x * k, y0 + q.y * k, 1.5, 1.5, "#ffd858");
  ctx.restore();
  ctx.strokeStyle = "#e7b980"; ctx.lineWidth = 1; ctx.strokeRect(x0 - 2, y0 - 2, S + 4, S + 4);
  oval(x0 + s.x * k, y0 + s.y * k, 2.2, 2.2, "#fff");
}

let last = performance.now(), clock = 0;
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (!document.hidden && ready) { clock += dt; if (started) update(dt); render(clock); }
  for (const k in pressed) delete pressed[k];
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
