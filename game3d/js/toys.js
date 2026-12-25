// Karakterle etkileşen oyuncaklar: itilen zarlar, top, domino, ksilofon, davul, ördek, saat, tren, lamba, mum.
import * as THREE from "three";
import { sfx } from "./sound.js";

export function makeToys({ scene, still, model, solid, solids, MAT, P, V, addButton, lights }) {
  const updates = [], resets = [], uses = [];
  const near = (x, z, r, y = P.pos.y) => Math.hypot(P.pos.x - x, P.pos.z - z) < r && y < 2.5;
  const speed = () => Math.hypot(P.vel.x, P.vel.z);
  const overlap = (a, b) => a.min.x < b.max.x && a.max.x > b.min.x && a.min.y < b.max.y - .02 && a.max.y > b.min.y + .02 && a.min.z < b.max.z && a.max.z > b.min.z;
  const moveBox = (s, d) => { s.min.add(d); s.max.add(d); };

  // ---------- itilen zarlar ----------
  for (const [x, z, turn] of [[0, 4.6, .5], [21, 8.4, -.3]]) {
    const g = model("die", x, .55, z, scene), s = solid(x, .55, z, 1.1, 1.1, 1.1), v = V(), home = V(x, .55, z), pos = home.clone();
    g.rotation.y = turn;
    s.push = (k, vel) => { v[k] = vel * .9; };
    updates.push(dt => {
      for (const k of ["x", "z"]) {
        if (Math.abs(v[k]) < .05) continue;
        const d = V(); d[k] = v[k] * dt; moveBox(s, d);
        if (solids.some(o => o !== s && overlap(s, o) && o.max.y > s.min.y + .05)) { moveBox(s, d.negate()); v[k] *= -.3; sfx.thud(); } else { pos.add(d); g.rotation.y += d[k] * .25; }
        v[k] *= Math.pow(.02, dt);
      }
      // masadan düşerse başa döner
      if (Math.abs(pos.x - 10) > 24 || Math.abs(pos.z) > 12) { v.y -= 24 * dt; const d = V(0, v.y * dt, 0); moveBox(s, d); pos.add(d); if (pos.y < -15) back(); }
      g.position.copy(pos);
    });
    const back = () => { const d = home.clone().sub(pos); moveBox(s, d); pos.copy(home); v.set(0, 0, 0); g.position.copy(pos); };
    resets.push(back);
  }

  // ---------- tekmelenen top ----------
  {
    const R = .75, home = V(-10.5, R, 8), g = model("ball", home.x, R, home.z, scene), v = V(), axisR = V();
    updates.push(dt => {
      const p = g.position, dx = p.x - P.pos.x, dz = p.z - P.pos.z, d = Math.hypot(dx, dz);
      if (d < R + .4 && P.pos.y < p.y + R) {
        const k = P.dash > 0 ? 15 : Math.max(3, speed() * 1.35), l = d || 1;
        v.set(dx / l * k, P.dash > 0 ? 7 : Math.max(v.y, speed() * .35), dz / l * k); sfx.thud();
      }
      v.y -= 22 * dt; p.addScaledVector(v, dt);
      const onTable = Math.abs(p.x - 10) < 24 && Math.abs(p.z) < 12;
      if (onTable && p.y < R && p.y > -.5) { p.y = R; v.y = v.y < -3 ? -v.y * .55 : 0; v.x *= Math.pow(.35, dt); v.z *= Math.pow(.35, dt); }
      for (const s of solids) {
        const cx = THREE.MathUtils.clamp(p.x, s.min.x, s.max.x), cy = THREE.MathUtils.clamp(p.y, s.min.y, s.max.y), cz = THREE.MathUtils.clamp(p.z, s.min.z, s.max.z);
        const n = V(p.x - cx, p.y - cy, p.z - cz), l = n.length();
        if (l >= R || l < 1e-4 || s.max.y <= .01) continue;
        n.divideScalar(l); p.addScaledVector(n, R - l);
        const into = v.dot(n); if (into < 0) v.addScaledVector(n, -1.6 * into);
      }
      const sp = Math.hypot(v.x, v.z); if (sp > .02) g.rotateOnWorldAxis(axisR.set(v.z / sp, 0, -v.x / sp), sp * dt / R);
      if (p.y < -15) { p.copy(home); v.set(0, 0, 0); }
    });
    resets.push(() => { g.position.copy(home); v.set(0, 0, 0); });
  }

  // ---------- domino koşusu: sonunda ödül düğmesi ----------
  {
    const run = [], N = 14, x0 = -7, gap = .74, z = 10.2;
    for (let i = 0; i < N; i++) {
      const hinge = new THREE.Group(); hinge.position.set(x0 + i * gap, 0, z); scene.add(hinge);
      const body = model("domino", 0, .65, 0, hinge);
      run.push({ hinge, body, dir: 0, a: 0, w: 0 });
    }
    const prize = addButton(x0 + N * gap + .9, .8, z, true);
    const push = (i, dir) => {
      const d = run[i]; if (!d || d.dir) return;
      d.dir = dir; d.w = 1.2; d.hinge.position.x += dir * .11; d.body.position.x = -dir * .11; sfx.clack();
    };
    updates.push(dt => {
      run.forEach((d, i) => {
        if (!d.dir) { if (near(d.hinge.position.x, z, .55)) push(i, P.pos.x < d.hinge.position.x ? 1 : -1); return; }
        const last = !run[i + d.dir], stop = last ? Math.PI / 2 : 1.22;
        if (d.a < stop) {
          d.w += 9 * dt; d.a = Math.min(stop, d.a + d.w * dt); d.hinge.rotation.z = -d.dir * d.a;
          if (d.a > .5) push(i + d.dir, d.dir);
          if (d.a >= stop && last && !prize.shown) { prize.shown = true; prize.visible = true; sfx.bell(); }
        }
      });
    });
    resets.push(() => { run.forEach((d, i) => { d.dir = d.a = d.w = 0; d.hinge.rotation.z = 0; d.hinge.position.x = x0 + i * gap; d.body.position.x = 0; }); prize.shown = false; prize.visible = false; });
  }

  // ---------- ksilofon: tuşlara basınca nota ----------
  {
    const notes = [523, 587, 659, 698, 784, 880, 988, 1047], colors = ["#d83a34", "#ee7a22", "#f2bd2c", "#62a83a", "#1f9e90", "#2f7ac6", "#5a52b4", "#b0408e"];
    const cx = 14.6, cz = 9.2;
    model("xyframe", cx, 0, cz);
    notes.forEach((f, i) => {
      const mat = MAT.key.clone(); mat.color.set(colors[i]); mat.emissive = new THREE.Color(colors[i]); mat.emissiveIntensity = 0;
      const x = cx - 2.52 + i * .72, g = model("key", x, .2, cz, scene, { key: mat });
      g.scale.z = 1 - i * .045;
      const s = solid(x, .14, cz, .66, .28, 2 * g.scale.z);
      let was = false, glow = 0;
      updates.push(dt => {
        const on = P.ground === s;
        if (on && !was) { sfx.note(f); glow = 1; }
        was = on; glow = Math.max(0, glow - dt * 1.6);
        g.position.y = .2 - glow * .07; mat.emissiveIntensity = glow * 1.4;
      });
    });
  }

  // ---------- davul (zıplatır) ve ördek (vaklar) ----------
  const squashy = (g, s, boing) => { let k = 0; updates.push(dt => { if (boing()) k = .35; k = Math.max(0, k - dt); const q = Math.sin(k * 26) * k * .7; g.scale.set(1 + q * .5, 1 - q, 1 + q * .5); }); };
  {
    const g = model("drum", 3.4, 0, 6.2, scene), s = solid(3.4, .53, 6.2, 2.2, 1.06, 2.2, { bounce: 14 });
    let was = 0;
    squashy(g, s, () => { const hitNow = P.vel.y === 14 && was !== 14 && near(3.4, 6.2, 1.8); was = P.vel.y; if (hitNow) sfx.boom(); return hitNow; });
  }
  {
    const g = model("duck", -5, 0, 6.8, scene), s = solid(-5, .5, 6.8, 1.35, 1, 1.1);
    g.rotation.y = -.5;
    let was = false;
    squashy(g, s, () => { const on = P.ground === s, fresh = on && !was; was = on; if (fresh) sfx.quack(); return fresh; });
    uses.push({ x: -5, z: 6.8, r: 1.6, label: "VAKLA", act: () => sfx.quack() });
  }

  // ---------- çalar saat ----------
  {
    const g = model("clock", 16, 0, -7.2, scene); solid(16, 1.2, -7.2, 1.9, 2.4, .7);
    let ring = 0;
    uses.push({ x: 16, z: -7.2, r: 2.2, label: "ÇAL", act: () => { if (ring <= 0) { ring = 2.6; sfx.ring(); } } });
    updates.push(dt => { ring -= dt; g.rotation.z = ring > 0 ? Math.sin(ring * 70) * .09 : 0; g.position.y = ring > 0 ? Math.abs(Math.sin(ring * 35)) * .12 : 0; });
  }

  // ---------- oyuncak tren: kolla çalışır, vagona binilir ----------
  {
    const cx = 29, cz = 6.2, R = 3;
    model("track", cx, 0, cz);
    const cars = [{ name: "loco", off: 0, h: 1.6, w: 1.2 }, { name: "wagon", off: -.66, h: .9, w: 1.3 }].map(c => ({
      ...c, g: model(c.name, cx, .1, cz, scene), s: solid(cx + R, .1 + c.h / 2, cz, c.w, c.h, c.w),
    }));
    let a = 0, v = 0, on = false, puffT = 0;
    const place = () => cars.forEach(c => {
      const t = a + c.off, x = cx + Math.cos(t) * R, z = cz - Math.sin(t) * R, d = V((c.s.min.x + c.s.max.x) / 2, 0, (c.s.min.z + c.s.max.z) / 2);
      d.set(x - d.x, 0, z - d.z); moveBox(c.s, d); if (P.ground === c.s) P.pos.add(d);
      c.g.position.set(x, .1, z); c.g.rotation.y = t + Math.PI / 2;
    });
    place();
    const lever = model("lever", 24.6, 0, 8.6, scene);
    uses.push({ x: 24.6, z: 8.6, r: 1.8, label: "KOL", act: () => { on = !on; lever.scale.x = on ? -1 : 1; sfx.click(); if (on) sfx.whistle(); } });
    updates.push(dt => { v += ((on ? .75 : 0) - v) * Math.min(1, dt * 1.5); if (v > .001) { a += v * dt; place(); } });
    resets.push(() => { on = false; v = a = 0; lever.scale.x = 1; place(); });
  }

  // ---------- lamba anahtarı ve mum ----------
  {
    let lamp = true, lit = true;
    const flame = model("flame", -12, 2.05, -2, scene);
    flame.traverse(o => { o.castShadow = false; });
    model("candle", -12, 0, -2); solid(-12, 1, -2, 1, 2, 1);
    uses.push({ x: 11, z: -7.4, r: 2.6, label: "LAMBA", act: () => { lamp = !lamp; lights.lamp(lamp); sfx.click(); } });
    uses.push({ x: -12, z: -2, r: 2, label: "MUM", act: () => { lit = !lit; flame.visible = lit; sfx.click(); } });
    updates.push((dt, t) => { const f = 1 + Math.sin(t * 13) * .08 + Math.sin(t * 31) * .06; flame.scale.set(1, f, 1); lights.candle.intensity = lit ? 10 * f : 0; });
    resets.push(() => { lamp = lit = flame.visible = true; lights.lamp(true); });
  }

  // ---------- yapraklar: yanından geçince sallanır ----------
  for (const [x, z] of [[-12.4, 8.4], [31.8, -3]]) {
    model("pot", x, 0, z); solid(x, .8, z, 1.9, 1.6, 1.9);
    const leaves = Array.from({ length: 11 }, (_, i) => {
      const g = new THREE.Group(); g.position.set(x, 1.4, z); g.rotation.y = i * 2.4; scene.add(g);
      model("leaf", 0, (i % 3) * .14, 0, g).scale.setScalar(.75 + (i % 4) * .14);
      g.rotation.z = (i % 3) * .28;
      return g;
    });
    let shake = 0;
    updates.push((dt, t) => {
      if (near(x, z, 1.9) && speed() > 1) shake = 1;
      shake = Math.max(0, shake - dt * .8);
      leaves.forEach((g, i) => { g.rotation.x = Math.sin(t * (shake ? 11 : 1.3) + i) * (.025 + shake * .12); });
    });
  }

  // ---------- duran süsler ----------
  model("globe", 30.6, 0, 1.2); solid(30.6, 1.2, 1.2, 1.9, 2.4, 1.9);
  model("scissors", 18.6, 0, 6.2).rotation.y = .4;
  [["#d83a34", -10, 10.6, .3], ["#2f7ac6", -9.2, 9.6, -.5], ["#f2bd2c", 19.5, 10.3, .15], ["#62a83a", -2.5, -8, 1.2]].forEach(([c, x, z, a]) => {
    const mat = MAT.label.clone(); mat.color.set(c); model("tube", x, 0, z, still, { label: mat }).rotation.y = a;
  });
  for (let i = 0; i < 16; i++) { const x = -5 + (i * 7.31) % 33, z = 3.4 + (i * 3.17) % 7.8; model("clip", x, 0, z).rotation.y = i * 2.2; }

  let current = null;
  return {
    update(dt, t) { for (const u of updates) u(dt, t); current = uses.find(u => near(u.x, u.z, u.r)) || null; return current; },
    use() { if (current) current.act(); },
    reset() { resets.forEach(r => r()); },
  };
}
