// Yüzey dokuları (kodla çizilir) ve oyundaki malzemeler.
import * as THREE from "three";

let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const canvas = (s, draw) => { const c = document.createElement("canvas"); c.width = c.height = s; const g = c.getContext("2d"); draw(g, s); return c; };
function texture(c, color = true) {
  const t = new THREE.CanvasTexture(c); t.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
}
// yükseklik görüntüsünden normal haritası (kenarlardan sarar)
function normalFrom(c, k) {
  const s = c.width, src = c.getContext("2d").getImageData(0, 0, s, s).data, h = (x, y) => src[(((y + s) % s) * s + (x + s) % s) * 4] / 255;
  return texture(canvas(s, g => {
    const img = g.createImageData(s, s);
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
      const dx = (h(x - 1, y) - h(x + 1, y)) * k, dy = (h(x, y + 1) - h(x, y - 1)) * k, l = Math.hypot(dx, dy, 1), i = (y * s + x) * 4;
      img.data[i] = (dx / l * .5 + .5) * 255; img.data[i + 1] = (dy / l * .5 + .5) * 255; img.data[i + 2] = (1 / l * .5 + .5) * 255; img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  }), false);
}
const fill = (g, s, c) => { g.fillStyle = c; g.fillRect(0, 0, s, s); };
const specks = (g, s, n, r0, r1, a) => { for (let i = 0; i < n; i++) { const v = rnd() < .5 ? 0 : 255; g.fillStyle = `rgba(${v},${v},${v},${a * rnd()})`; g.beginPath(); g.arc(rnd() * s, rnd() * s, r0 + rnd() * (r1 - r0), 0, 7); g.fill(); } };
// gri ayrıntı dokuları: renk malzemeden, desen buradan
const DETAIL = {
  weave: (g, s) => { fill(g, s, "#d8d8d8"); for (let y = 0; y < s; y += 6) for (let x = 0; x < s; x += 6) { const h = ((x + y) / 6) % 2, v = 190 + rnd() * 60 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x + (h ? 0 : 1), y + (h ? 1 : 0), h ? 6 : 4, h ? 4 : 6); } specks(g, s, 900, .5, 2, .25); },
  knit: (g, s) => { fill(g, s, "#9a9a9a"); g.lineCap = "round"; g.lineWidth = 7; for (let y = 0; y < s; y += 16) for (let x = 0; x < s; x += 16) { const v = 205 + rnd() * 50 | 0; g.strokeStyle = `rgb(${v},${v},${v})`; g.beginPath(); g.moveTo(x + 3, y + 2); g.lineTo(x + 8, y + 14); g.lineTo(x + 13, y + 2); g.stroke(); } },
  denim: (g, s) => { fill(g, s, "#cfcfcf"); g.lineWidth = 2; for (let i = -s; i < s * 2; i += 5) { const v = 140 + rnd() * 110 | 0; g.strokeStyle = `rgb(${v},${v},${v})`; g.beginPath(); g.moveTo(i, 0); g.lineTo(i - s, s); g.stroke(); } specks(g, s, 2500, .5, 1.5, .5); },
  leather: (g, s) => { fill(g, s, "#b8b8b8"); for (let i = 0; i < 1400; i++) { const v = 170 + rnd() * 75 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.beginPath(); g.ellipse(rnd() * s, rnd() * s, 4 + rnd() * 9, 3 + rnd() * 7, rnd() * 3, 0, 7); g.fill(); } specks(g, s, 1500, .5, 1.5, .3); },
  paint: (g, s) => { fill(g, s, "#ececec"); specks(g, s, 900, 2, 9, .025); specks(g, s, 120, .5, 1.5, .18); g.strokeStyle = "rgba(255,255,255,.35)"; for (let i = 0; i < 26; i++) { const x = rnd() * s, y = rnd() * s; g.beginPath(); g.moveTo(x, y); g.lineTo(x + rnd() * 40 - 20, y + rnd() * 40 - 20); g.stroke(); } },
  brushed: (g, s) => { fill(g, s, "#d5d5d5"); for (let i = 0; i < 1600; i++) { const v = 160 + rnd() * 95 | 0, y = rnd() * s, x = rnd() * s; g.strokeStyle = `rgba(${v},${v},${v},.6)`; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 30 + rnd() * 150, y); g.stroke(); } specks(g, s, 220, .5, 2, .35); },
  paper: (g, s) => { fill(g, s, "#ececec"); specks(g, s, 6000, .4, 1.4, .18); g.strokeStyle = "rgba(90,70,40,.12)"; for (let i = 0; i < 700; i++) { const x = rnd() * s, y = rnd() * s; g.beginPath(); g.moveTo(x, y); g.lineTo(x + rnd() * 12 - 6, y + rnd() * 3); g.stroke(); } },
  grainy: (g, s) => { fill(g, s, "#cccccc"); specks(g, s, 7000, .6, 2.6, .35); },
};
function wood(base, dark, planks = 0) {
  return canvas(1024, (g, s) => {
    fill(g, s, base); g.strokeStyle = dark; g.fillStyle = dark;
    for (let i = 0; i < 520; i++) { const y = rnd() * s, a = rnd() * 16 - 8; g.globalAlpha = .05 + rnd() * .2; g.lineWidth = .6 + rnd() * rnd() * 7; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(s * .3, y + a, s * .65, y - a, s, y); g.stroke(); }
    for (let k = 0; k < 5; k++) { const x = 80 + rnd() * (s - 160), y = 40 + rnd() * (s - 80); for (let r = 26; r > 2; r -= 3.5) { g.globalAlpha = .12 + (26 - r) / 70; g.lineWidth = 1.6; g.beginPath(); g.ellipse(x, y, r * 2.6, r * .6, 0, 0, 7); g.stroke(); } }
    g.globalAlpha = .3; for (let i = 0; i < 5000; i++) g.fillRect(rnd() * s, rnd() * s, 1 + rnd() * 9, 1);
    if (planks) for (let k = 0; k < planks; k++) { const y = k * s / planks; g.globalAlpha = .65; g.fillRect(0, y, s, 3); g.fillRect((k * 397) % s, y, 3, s / planks); g.globalAlpha = .1; g.fillStyle = k % 2 ? "#fff" : "#000"; g.fillRect(0, y, s, s / planks); g.fillStyle = dark; }
    g.globalAlpha = 1;
  });
}

export function materials(env) {
  const detail = {};
  const get = (name, rep, depth) => {
    const d = detail[name] ||= (c => ({ c, map: texture(c), normal: normalFrom(c, 2.2) }))(canvas(256, DETAIL[name]));
    const map = d.map.clone(), normalMap = d.normal.clone(); map.repeat.set(rep, rep); normalMap.repeat.set(rep, rep);
    return { map, normalMap, normalScale: new THREE.Vector2(depth, depth) };
  };
  const std = (color, name, rep = 1, depth = .5, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .75, ...get(name, rep, depth), ...o });
  const gloss = (color, name, rep, depth, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: .3, clearcoat: 1, clearcoatRoughness: .08, envMap: env, envMapIntensity: .6, ...get(name, rep, depth), ...o });
  const metal = (color, o = {}) => new THREE.MeshStandardMaterial({ color, metalness: .95, roughness: .3, envMap: env, envMapIntensity: .95, ...get("brushed", 1.2, .25), ...o });
  const woody = (c, rep, o = {}, depth = .35) => { const map = texture(c), normalMap = normalFrom(c, 1.6); map.repeat.set(rep, rep); normalMap.repeat.set(rep, rep); return new THREE.MeshPhysicalMaterial({ map, normalMap, normalScale: new THREE.Vector2(depth, depth), roughness: .5, clearcoat: .35, clearcoatRoughness: .25, ...o }); };
  const printed = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); return new THREE.MeshStandardMaterial({ map: texture(c), roughness: .85 }); };

  const M = {
    table: woody(wood("#a96f3c", "#3f2008", 6), 1 / 12),
    floor: woody(wood("#6e4c33", "#1f0f06", 8), 1 / 14, { clearcoat: .1 }),
    plank: woody(wood("#c08c52", "#53300f"), 1 / 5),
    walnut: woody(wood("#5f3a1d", "#1d0c03"), 1 / 4),
    wood: woody(wood("#8a5a30", "#331a06"), 1),
    woodtip: std("#e2b680", "paper", 3, .6),
    plaster: std("#9a7864", "paper", .12, .25, { roughness: .95 }),
    cutmat: printed(1024, 796, (g, w, h) => { g.fillStyle = "#2c6a55"; g.fillRect(0, 0, w, h); g.strokeStyle = "#a9d8c4"; for (let i = 0; i <= 44; i++) { const x = 16 + i * (w - 32) / 44; g.globalAlpha = i % 4 ? .2 : .65; g.beginPath(); g.moveTo(x, 16); g.lineTo(x, h - 16); g.stroke(); } for (let i = 0; i <= 34; i++) { const y = 16 + i * (h - 32) / 34; g.globalAlpha = i % 4 ? .2 : .65; g.beginPath(); g.moveTo(16, y); g.lineTo(w - 16, y); g.stroke(); } g.globalAlpha = .8; g.fillStyle = "#cfeee0"; g.font = "20px sans-serif"; for (let i = 1; i < 11; i++) g.fillText(i * 4, 16 + i * 4 * (w - 32) / 44 - 8, 34); specks(g, w, 2600, .5, 1.6, .2); g.globalAlpha = .18; g.strokeStyle = "#e8fff5"; for (let i = 0; i < 60; i++) { const x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + rnd() * 120 - 60, y + rnd() * 60 - 30); g.stroke(); } }),
    note: printed(512, 690, (g, w, h) => { g.fillStyle = "#f3ecd9"; g.fillRect(0, 0, w, h); specks(g, h, 5000, .4, 1.3, .1); g.strokeStyle = "#8fb2d6"; g.lineWidth = 2; for (let y = 90; y < h - 20; y += 36) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } g.strokeStyle = "#d9736c"; g.beginPath(); g.moveTo(68, 0); g.lineTo(68, h); g.stroke(); g.strokeStyle = "#33405e"; g.lineWidth = 2.4; for (let y = 122; y < 470; y += 36) { let x = 82; while (x < w - 60 - rnd() * 140) { const len = 18 + rnd() * 46; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < len; k += 6) g.quadraticCurveTo(x + k + 3, y - 6 - rnd() * 14, x + k + 6, y - rnd() * 4); g.stroke(); x += len + 12; } } }),
    paper: std("#efe4ca", "paper", 1.2, .4, { roughness: .9 }),
    card: std("#c9a878", "paper", 1, .8, { roughness: .9 }),
    striker: std("#4a2c22", "grainy", 3, 1.5, { roughness: .95 }),
    red: std("#c23c2e", "paper", 1, .5, { roughness: .6 }),
    yellow: gloss("#e8bd4c", "paint", 1, .2, { roughness: .35 }),
    cream: std("#f4ecd4", "paint", 2, .2, { roughness: .5 }),
    dark: std("#2a2118", "grainy", 3, .3, { roughness: .45 }),
    white: gloss("#eae4d6", "paint", .8, .35),
    rubber: std("#e47886", "grainy", 2.4, .9, { roughness: .85 }),
    sleeve: std("#3d65ae", "paper", 2, .5, { roughness: .55 }),
    gold: metal("#ffc445", { roughness: .26, emissive: "#3a2400" }),
    brass: metal("#d5a646"),
    steel: metal("#cfd3d9", { roughness: .24 }),
    iron: metal("#54545e", { roughness: .48, ...get("grainy", 2, .6) }),
    thread: std("#8a2f22", "knit", 14, 1),
    ruby: gloss("#c4163c", "paint", 2, .05, { roughness: .06, metalness: .25, emissive: "#40000c" }),
    lacquer: gloss("#8e2a58", "paint", 1, .1, { roughness: .2 }),
    velvet: new THREE.MeshPhysicalMaterial({ color: "#4c1230", roughness: 1, sheen: 1, sheenColor: new THREE.Color("#e0689c"), sheenRoughness: .4, ...get("grainy", 4, .8) }),
    mirror: new THREE.MeshStandardMaterial({ color: "#dcefff", metalness: 1, roughness: .03, envMap: env, envMapIntensity: 1.2 }),
    ribbon: std("#b21f34", "weave", 5, .6, { roughness: .45, side: THREE.DoubleSide }),
    glaze: gloss("#287f98", "paint", .9, .25, { roughness: .14 }),
    ceramic: std("#cbb391", "grainy", 3, .7),
    coffee: gloss("#2a1205", "paint", .6, .05, { roughness: .12, envMapIntensity: .12, clearcoat: .3 }),
    foam: std("#c99a68", "grainy", 5, .8, { roughness: .5 }),
    purple: gloss("#6d4b92", "paint", 1, .25),
    graphite: std("#3a3a40", "brushed", 4, .4, { metalness: .6, roughness: .35 }),
    lampy: gloss("#e0a524", "paint", .8, .2, { roughness: .24 }),
    bulb: new THREE.MeshStandardMaterial({ color: "#fff6da", emissive: "#ffd98a", emissiveIntensity: 1.6, roughness: .2 }),
    glass: gloss("#ffffff", "paint", 1, .02, { roughness: .03, metalness: .3, envMapIntensity: 1.3 }),
    // kahraman
    skin: new THREE.MeshPhysicalMaterial({ color: "#e6a67c", roughness: .55, sheen: .3, sheenColor: new THREE.Color("#ff9a80"), ...get("grainy", 5, .12), map: null }),
    eyewhite: new THREE.MeshStandardMaterial({ color: "#f4efe8", roughness: .12 }),
    iris: new THREE.MeshStandardMaterial({ color: "#6a3e1c", roughness: .08 }),
    eye: new THREE.MeshStandardMaterial({ color: "#0b0b10", roughness: .05 }),
    lip: new THREE.MeshStandardMaterial({ color: "#a9524a", roughness: .4 }),
    hair: std("#4b2d18", "brushed", 4, 1.2, { roughness: .5 }),
    cap: std("#b4362f", "weave", 4.5, .8),
    shirt: std("#1f7d79", "weave", 4, .7),
    jeans: std("#38578f", "denim", 4, .8),
    scarf: std("#ee8128", "knit", 4.5, 1.3),
    pack: std("#8d6235", "weave", 3, 1),
    leather: std("#5a331c", "leather", 3.5, 1, { roughness: .5 }),
    shoe: std("#6a2f22", "leather", 4, .8, { roughness: .42 }),
    sole: std("#d9cdb6", "grainy", 4, .8),
    flame: std("#f2a01e", "paper", 2, .3),
    lacquerblack: gloss("#1c1a24", "paint", 1, .1, { roughness: .2 }),
    duckie: gloss("#ffcc1f", "paint", 1.5, .1, { roughness: .28 }),
    wings: gloss("#f2b400", "paint", 1.5, .2),
    beak: gloss("#f2701d", "paint", 2, .1),
    blue: gloss("#2b62c4", "paint", 1, .15),
    green: gloss("#2f8a4a", "paint", 1.2, .2),
    mint: gloss("#57b8a4", "paint", 1.2, .15),
    key: gloss("#ffffff", "paint", 1.2, .12),
    glow: std("#ffe9b0", "paint", 1, 0),
    terra: std("#c0663f", "grainy", 2.4, .9, { roughness: .85 }),
    soil: std("#3a2417", "grainy", 3, 2, { roughness: 1 }),
    leafgreen: std("#3f9148", "leather", 2, .7, { roughness: .55, side: THREE.DoubleSide }),
    leafvein: std("#8cc46a", "paint", 2, .1),
    ocean: gloss("#2b7fb8", "paint", 1, .3, { roughness: .35 }),
    wax: new THREE.MeshPhysicalMaterial({ color: "#f3e2c0", roughness: .45, emissive: "#3a2008", ...get("paint", 2, .2), map: null }),
    fire: new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 1.6, .5), toneMapped: true }),
    label: gloss("#d83a34", "paint", 2, .1, { roughness: .45 }),
  };
  ["#a23b3b", "#2f5f8f", "#d08a2c", "#57803a", "#6c4a8c", "#2c7c7c", "#57803a"].forEach((c, i) => M["cloth" + i] = std(c, "weave", 2.6, .9, { roughness: .7 }));
  ["#c24a3a", "#3a7ac2", "#3a9a5a", "#c2913a"].forEach((c, i) => M["paint" + i] = gloss(c, "paint", 1, .5, { roughness: .4, clearcoat: .6 }));
  ["#d8473a", "#f0b429", "#3a7ac2", "#57a05a", "#e8737f", "#f0b429", "#3a7ac2"].forEach((c, i) => M["pen" + i] = gloss(c, "paint", 1.5, .15));
  return M;
}

// her üçgeni baktığı eksene göre düzlemsel kaplar: doku her nesnede aynı sıklıkta olur
export function boxUV(g) {
  const p = g.attributes.position, uv = new Float32Array(p.count * 2), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), n = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2);
    n.subVectors(c, b).cross(a.clone().sub(b));
    const x = Math.abs(n.x), y = Math.abs(n.y), z = Math.abs(n.z);
    [a, b, c].forEach((v, k) => uv.set(y >= x && y >= z ? [v.x, v.z] : x >= z ? [v.z, v.y] : [v.x, v.y], (i + k) * 2));
  }
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return g;
}
// saydam zemine basılı yazı
export function label(w, h, text, { color = "#2a2118" } = {}) {
  const c = document.createElement("canvas"); c.width = Math.round(w * 220); c.height = Math.round(h * 220); const g = c.getContext("2d");
  g.fillStyle = color; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `800 ${c.height * .82}px Georgia, serif`; g.fillText(text, c.width / 2, c.height * .55, c.width * .96);
  return new THREE.MeshStandardMaterial({ map: texture(c), transparent: true, roughness: .6, polygonOffset: true, polygonOffsetFactor: -2 });
}
export const skyTex = () => texture(canvas(512, (g, s) => {
  const sky = g.createLinearGradient(0, 0, 0, s); sky.addColorStop(0, "#1b2257"); sky.addColorStop(.55, "#8a4a86"); sky.addColorStop(.85, "#ff9a56"); sky.addColorStop(1, "#ffd27a"); fill(g, s, sky);
  g.fillStyle = "#fff"; for (let i = 0; i < 90; i++) { g.globalAlpha = .3 + rnd() * .6; g.fillRect(rnd() * s, rnd() * s * .45, 2, 2); }
  g.globalAlpha = 1; g.fillStyle = "#fff4cf"; g.beginPath(); g.arc(s * .7, s * .22, 26, 0, 7); g.fill();
  g.fillStyle = "#1d1330"; for (let i = 0; i < 46; i++) { g.beginPath(); g.arc(rnd() * s, s - 4 - rnd() * 30, 22 + rnd() * 34, 0, 7); g.fill(); }
}));
export const puffTex = () => texture(canvas(128, (g, s) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(255,255,255,.8)"); r.addColorStop(1, "rgba(255,255,255,0)"); fill(g, s, r); }));
