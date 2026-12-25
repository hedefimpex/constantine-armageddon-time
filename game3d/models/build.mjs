// Sculta model üreticisi: her nesne için models/out/<ad>.glb yazar.  npm run models
// Sculta Z yukarı -> oyunda (x, z, -y). Parça adının "_" öncesi oyundaki malzemeyi seçer.
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";

const dir = new URL("./out/", import.meta.url).pathname;
mkdirSync(dir, { recursive: true });
const n = v => +v.toFixed(4);
const only = process.argv[2];
function emit(name, lines) {
  if (only && name !== only) return;
  const src = dir + name + ".sculta";
  writeFileSync(src, ["smooth(38)", ...lines].join("\n") + "\n");
  try {
    const log = execFileSync("sculta", ["eval", src, "--strict", "--scene", "--out", dir + name + ".glb"], { encoding: "utf8" });
    const faces = [...log.matchAll(/ F=(\d+)/g)].reduce((s, m) => s + +m[1], 0);
    console.log(name.padEnd(12), "yüz:", faces);
  } catch (e) { console.error(name, "HATA\n" + e.stdout + e.stderr); process.exitCode = 1; }
}
// köşeleri yuvarlatılmış dikdörtgen (2B)
const rr = (w, h, r, cx = 0, cy = 0) => `fillet2d([(${n(cx - w / 2)},${n(cy - h / 2)},${r}),(${n(cx + w / 2)},${n(cy - h / 2)},${r}),(${n(cx + w / 2)},${n(cy + h / 2)},${r}),(${n(cx - w / 2)},${n(cy + h / 2)},${r})], segs=4)`;
// her kenarı pahlı kutu (merkezli): üst/alt halkaları içeri çekilmiş loft
const soft = (w, d, h, r, e = r * .5) => {
  const R = (k, rr_) => rr(n(w - 2 * k), n(d - 2 * k), n(Math.max(.004, rr_)));
  return `loft([(${n(-h / 2)}, ${R(e, r - e * .6)}), (${n(-h / 2 + e * .3)}, ${R(e * .3, r - e * .2)}), (${n(-h / 2 + e)}, ${R(0, r)}), (${n(h / 2 - e)}, ${R(0, r)}), (${n(h / 2 - e * .3)}, ${R(e * .3, r - e * .2)}), (${n(h / 2)}, ${R(e, r - e * .6)})])`;
};
const at = (p, ...v) => `${p} | move(${v.map(n).join(",")})`;

// ---------- altın düğme ve yıldız ----------
emit("button", [
  `_holes = cyl(0.052, 1, segs=16)`,
  `_disc = cyl(0.41, 0.13, segs=32) | cut(cyl(0.3, 0.1, segs=32), at=[(0,0,0.085),(0,0,-0.085)])`,
  `_rim = torus(0.385, 0.062, segs=36, rings=10)`,
  `_h = [(0.085,0.085,0),(-0.085,0.085,0),(0.085,-0.085,0),(-0.085,-0.085,0)]`,
  `gold_body = _disc | add(_rim, at=[(0,0,0.022),(0,0,-0.022)]) | cut(_holes, at=_h)`,
  `_lip = torus(0.062, 0.012, segs=12, rings=5)`,
  `gold_lips = union([_lip | move(x, y, z) for (x,y,z) in [(a, b, c) for a in [0.085,-0.085] for b in [0.085,-0.085] for c in [0.035,-0.035]]])`,
  `_bead = sphere(0.019, segs=6, rings=4)`,
  `gold_beads = union([_bead | move(0.335*cos(2*pi*i/36), 0.335*sin(2*pi*i/36), c) for i in range(24) for c in [0.04,-0.04]])`,
  `_th = tube([(-0.085,-0.085,0.035),(0,0,0.075),(0.085,0.085,0.035)], r=0.018, segs=8)`,
  `thread_x = _th | add(_th | rot(0,0,90))`,
]);
const star = k => `[(${n(k)}*(0.85 if i % 2 == 0 else 0.38)*sin(i*pi/5), ${n(k)}*(0.85 if i % 2 == 0 else 0.38)*cos(i*pi/5)) for i in range(10)]`;
emit("star", [
  `gold_star = loft([(-0.22, ${star(.12)}), (-0.075, ${star(.97)}), (0, ${star(1.04)}), (0.075, ${star(.97)}), (0.22, ${star(.12)})]) | rot(90,0,0)`,
  `_g = sphere(0.075, segs=12)`,
  `ruby_tips = union([_g | move(0.9*sin(i*2*pi/5), 0, 0.9*cos(i*2*pi/5)) for i in range(5)])`,
  `ruby_heart = sphere(0.15, segs=20) | scale(1,0.7,1) | move(0,-0.17,0)`,
]);

// ---------- müzik kutusu (gövde 2.2 x 2.2 x 1) ----------
emit("musicbox", [
  `lacquer_body = ${soft(2.14, 2.14, .96, .2, .05)}`,
  `lacquer_panel = union([ ${at(soft(1.6, .06, .52, .02, .015), 0, -1.075, 0)}, ${at(soft(1.6, .06, .52, .02, .015), 0, 1.075, 0)}, ${at(soft(.06, 1.6, .52, .02, .015), -1.075, 0, 0)}, ${at(soft(.06, 1.6, .52, .02, .015), 1.075, 0, 0)} ])`,
  `_band = ${soft(2.22, 2.22, .1, .23, .03)} | cut(${soft(1.9, 1.9, .4, .12, .01)})`,
  `brass_bands = union([_band | move(0,0,0.43), _band | move(0,0,-0.43)])`,
  `_frame = extrude2d(${rr(1.74, .66, .08)}, -0.02, 0.02, holes=[${rr(1.62, .54, .05)}], plane="xz")`,
  `brass_frames = union([_frame | move(0,-1.11,0), _frame | move(0,1.11,0)])`,
  `_foot = sphere(0.14, segs=16) | scale(1,1,0.6)`,
  `brass_feet = union([_foot | move(x, y, -0.5) for x in [-0.86,0.86] for y in [-0.86,0.86]])`,
  `_scroll = arc_tube(center=(0,0,0), rx=0.14, rz=0.14, start=-90, end=200, r=0.018)`,
  `brass_lock = union([ ${at(soft(.34, .05, .26, .06, .012), 0, -1.12, .12)}, _scroll | move(-0.46,-1.115,-0.02), _scroll | scale(-1,1,1) | move(0.46,-1.115,-0.02) ])`,
  `dark_keyhole = union([cyl(0.035, 0.03, axis=y, at=(0,-1.15,0.15), segs=16), box(0.03,0.03,0.09, at=(0,-1.15,0.09))])`,
  `velvet_top = ${at(soft(1.82, 1.82, .05, .1, .012), 0, 0, .49)}`,
  `_lid = ${soft(2.16, 2.0, .16, .14, .04)} | rot(90,0,0)`,
  `lacquer_lid = ${at("_lid", 0, 1.2, 1.45)}`,
  `brass_lidframe = extrude2d(${rr(1.86, 1.68, .12)}, -0.025, 0.025, holes=[${rr(1.68, 1.5, .07)}], plane="xz") | move(0,1.105,1.47)`,
  `mirror_glass = box(1.7, 0.03, 1.52, at=(0,1.115,1.47))`,
  `_hinge = cyl(0.055, 0.34, axis=x, segs=16)`,
  `brass_hinges = union([_hinge | move(x, 1.12, 0.49) for x in [-0.66,0.66]])`,
  `_sc = sphere(0.028, segs=10, rings=6) | scale(1,0.5,1)`,
  `steel_screws = union([_sc | move(x, 1.08, z) for x in [-0.89,0.89] for z in [0.69,2.25]])`,
  `brass_crank = cyl(0.07, 0.42, axis=x, at=(1.3,0,0), segs=20) | add(cyl(0.12, 0.05, axis=x, at=(1.13,0,0), segs=24)) | add(tube([(1.5,0,0),(1.56,0,-0.1),(1.56,0,-0.4),(1.62,0,-0.45)], r=0.04, segs=12))`,
  `wood_knob = cyl(0.085, 0.22, axis=x, at=(1.71,0,-0.45), segs=20) | add(sphere(0.085, at=(1.82,0,-0.45), segs=16))`,
]);

// ---------- kitaplar ----------
export const BOOKS = [[4.2, .9, 5, "a23b3b"], [3.2, .9, 4.6, "2f5f8f"], [2.9, .9, 4.2, "d08a2c"], [3, .9, 4.4, "57803a"], [2.8, .9, 4, "6c4a8c"], [2.9, .9, 4.2, "2c7c7c"], [1.2, .9, 2.4, "57803a"]];
BOOKS.forEach(([w, h, d, c], i) => {
  const t = h * .15, plate = soft(w, d, t, .09, .035), x0 = -w / 2;
  const groove = [];
  for (let k = 1; k < 7; k++) groove.push(-h / 2 + t + k * (h - 2 * t) / 7);
  emit("book" + i, [
    `cloth${i}_top = ${at(plate, 0, 0, h / 2 - t / 2)}`,
    `cloth${i}_bottom = ${at(plate, 0, 0, -h / 2 + t / 2)}`,
    // yuvarlak sırt (profil x-z, derinlik boyunca)
    `cloth${i}_spine = extrude2d([(${n(x0 + .3)},${n(-h / 2 + .01)}), (${n(x0 + .12)},${n(-h / 2 + .03)}), (${n(x0 + .03)},${n(-h * .3)}), (${n(x0)},0), (${n(x0 + .03)},${n(h * .3)}), (${n(x0 + .12)},${n(h / 2 - .03)}), (${n(x0 + .3)},${n(h / 2 - .01)})], ${n(-d / 2 + .01)}, ${n(d / 2 - .01)}, plane="xz")`,
    `paper_block = ${at(soft(w - .34, d - .22, h - 2 * t + .01, .05, .02), .08, 0, 0)}`,
    `paper_leaves = union([ ${groove.map(z => at(`box(${n(w - .33)}, ${n(d - .205)}, 0.012)`, .08, 0, z)).join(", ")} ])`,
    `_rib = extrude2d([(${n(x0 + .14)},${n(-h / 2 - .004)}), (${n(x0 - .004)},${n(-h * .3)}), (${n(x0 - .028)},0), (${n(x0 - .004)},${n(h * .3)}), (${n(x0 + .14)},${n(h / 2 + .004)})], -0.045, 0.045, plane="xz")`,
    `gold_ribs = union([_rib | move(0, y, 0) for y in [${[-.38, -.33, .2, .38].map(k => n(k * d)).join(",")}]])`,
    `gold_title = box(${n(w * .5)}, 0.03, ${n(h * .09)}, at=(0.1, ${n(-d / 2 - .002)}, ${n(h / 2 - t / 2)}))`,
    `_cor = extrude2d([(0,0),(-0.42,0),(0,0.42)], 0, 0.014)`,
    `gold_corners = union([_cor | move(${n(w / 2 - .03)}, ${n(-d / 2 + .03)}, ${n(h / 2 - .006)}), _cor | rot(0,0,-90) | move(${n(w / 2 - .03)}, ${n(d / 2 - .03)}, ${n(h / 2 - .006)})])`,
    `ribbon_mark = sheet([[(x, y, z) for y in [-0.3, -0.1]] for (x, z) in [(${n(w / 2 - .3)}, 0.02), (${n(w / 2 - .02)}, 0.0), (${n(w / 2 + .08)}, -0.14), (${n(w / 2 + .09)}, -0.5)]], t=0.012)`,
  ]);
});

// ---------- cetvel (6.4 x 1.3 x 0.24) ----------
emit("ruler", [
  `yellow_body = ${soft(6.4, 1.3, .22, .08, .05)}`,
  `dark_ticks = union([box(0.022, (0.36 if i % 10 == 0 else (0.27 if i % 5 == 0 else 0.17)), 0.016, at=(-3.0 + i*0.075, -0.6 + (0.18 if i % 10 == 0 else (0.135 if i % 5 == 0 else 0.085)), 0.112)) for i in range(81)])`,
  `steel_edge = box(6.2, 0.09, 0.03, at=(0, 0.52, 0.11))`,
  `dark_hole = torus(0.13, 0.025, segs=32, rings=8) | move(2.85, 0.28, 0.11)`,
]);

// ---------- harfli küpler ----------
function sGlyph() {
  const R = .235, mid = [], arc = (cy, a0, a1) => { for (let k = 0; k <= 16; k++) { const a = (a0 + (a1 - a0) * k / 16) * Math.PI / 180; mid.push([1.25 * R * Math.cos(a), cy + R * Math.sin(a) * .98]); } };
  arc(.235, 25, 270); arc(-.235, 90, -155);
  const pts = mid.filter((q, k) => !k || Math.hypot(q[0] - mid[k - 1][0], q[1] - mid[k - 1][1]) > 1e-3);
  const side = w => pts.map((q, k) => { const a = pts[Math.max(0, k - 1)], b = pts[Math.min(pts.length - 1, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return `(${n(q[0] - (b[1] - a[1]) / l * w)},${n(q[1] + (b[0] - a[0]) / l * w)})`; });
  return `[${[...side(.095), ...side(-.095).reverse()].join(",")}]`;
}
const GLYPH = {
  M: [`[(-0.5,-0.5),(-0.27,-0.5),(-0.27,0.12),(-0.07,-0.24),(0.07,-0.24),(0.27,0.12),(0.27,-0.5),(0.5,-0.5),(0.5,0.5),(0.26,0.5),(0,0.05),(-0.26,0.5),(-0.5,0.5)]`],
  A: [`[(-0.48,-0.5),(-0.22,-0.5),(-0.14,-0.25),(0.14,-0.25),(0.22,-0.5),(0.48,-0.5),(0.13,0.5),(-0.13,0.5)]`, `[(-0.08,-0.06),(0.08,-0.06),(0,0.22)]`],
  S: [sGlyph()],
};
export const CUBES = [["M", 1.8], ["A", .9], ["S", 1.8], ["A2", .9]];
CUBES.forEach(([l, s], i) => {
  const L = l[0], half = s / 2, f = `extrude2d(${rr(s * .8, s * .8, n(s * .06))}, 0, 0.03, holes=[${rr(s * .68, s * .68, n(s * .03))}])`;
  emit("cube" + i, [
    `paint${i}_body = ${soft(s - .01, s - .01, s - .01, n(s * .1), n(s * .06))}`,
    `_fr = ${f}`,
    `_tx = extrude2d(${GLYPH[L][0]}, 0, 0.05${GLYPH[L][1] ? `, holes=[${GLYPH[L][1]}]` : ""}) | scale(${n(s * .46)}, ${n(s * .46)}, 1)`,
    `_face = _fr | move(0,0,0)`,
    `cream_frames = union([ _face | move(0,0,${n(half - .012)}), _face | rot(90,0,0) | move(0,${n(-half + .012)},0), _face | rot(90,0,180) | move(0,${n(half - .012)},0), _face | rot(90,0,90) | move(${n(half - .012)},0,0), _face | rot(90,0,-90) | move(${n(-half + .012)},0,0) ])`,
    `cream_letters = union([ _tx | move(0,0,${n(half - .02)}), _tx | rot(90,0,0) | move(0,${n(-half + .02)},0), _tx | rot(90,0,180) | move(0,${n(half - .02)},0), _tx | rot(90,0,90) | move(${n(half - .02)},0,0), _tx | rot(90,0,-90) | move(${n(-half + .02)},0,0) ])`,
  ]);
});

// ---------- trambolin (yarıçap 1.2, yükseklik 0.55) ----------
emit("tramp", [
  `steel_frame = torus(1.1, 0.085, segs=64, rings=12) | move(0,0,0.45)`,
  `blue_pad = torus(1.02, 0.14, segs=64, rings=14) | scale(1,1,0.45) | move(0,0,0.5)`,
  `iron_legs = union([tube([(1.02*cos(i*pi/3), 1.02*sin(i*pi/3), 0.44), (1.2*cos(i*pi/3), 1.2*sin(i*pi/3), 0.04)], r=0.065, segs=10) for i in range(6)])`,
  `dark_feet = union([sphere(0.09, segs=12) | scale(1,1,0.6) | move(1.2*cos(i*pi/3), 1.2*sin(i*pi/3), 0.055) for i in range(6)])`,
  `_sp = tube([(0.8 + 0.3*i/48, 0.035*sin(i*pi/4), 0.45 + 0.035*cos(i*pi/4)) for i in range(49)], r=0.011, segs=5)`,
  `steel_springs = union([_sp | rot(0,0,i*18 + 9) for i in range(20)])`,
]);
emit("trampmat", [ // zıplama yüzeyi ayrı: basınca esner
  `dark_mat = cyl(0.84, 0.045, segs=56)`,
  `yellow_ring = torus(0.5, 0.028, segs=56, rings=8) | scale(1,1,0.5) | move(0,0,0.024)`,
  `yellow_dot = cyl(0.13, 0.052, segs=28)`,
]);

// ---------- raflar ----------
for (const [name, w] of [["shelfA", 9], ["shelfB", 6]]) {
  const xs = [-(w / 2 - .8), w / 2 - .8];
  emit(name, [
    `plank_board = ${soft(w, 8, .48, .1, .06)}`,
    `plank_lip = ${at(soft(w - .5, .12, .3, .05, .03), 0, -4.03, 0)}`,
    // L destek: duvar plakası, kol ve çapraz (duvar +y)
    `iron_brackets = union([ ${xs.map(x => `box(0.36, 6.2, 0.16, at=(${n(x)}, 0.7, -0.34)), box(0.36, 0.16, 2.6, at=(${n(x)}, 3.95, -1.6)), tube([(${n(x)},-1.6,-0.42),(${n(x)},0.6,-0.9),(${n(x)},2.6,-1.9),(${n(x)},3.9,-2.7)], r=0.11, segs=12)`).join(", ")} ])`,
    `_sc = cyl(0.1, 0.05, segs=16) | cut(box(0.15,0.03,0.04), at=(0,0,0.025))`,
    `steel_screws = union([ ${xs.flatMap(x => [-1.8, .4, 2.6].map(y => `_sc | rot(180,0,0) | move(${n(x)}, ${y}, -0.44)`)).join(", ")}, ${xs.flatMap(x => [-.6, -2.6].map(z => `_sc | rot(90,0,0) | move(${n(x)}, 3.85, ${z})`)).join(", ")} ])`,
  ]);
}

// ---------- kibrit kutusu platformu (2.6 x 2.6 x 0.5) ----------
emit("matchbox", [
  `red_sleeve = ${soft(2.6, 2.34, .5, .05, .03)} | cut(box(2.8, 2.14, 0.34))`,
  `card_tray = ${soft(2.58, 2.12, .33, .03, .015)} | cut(box(2.4, 1.94, 0.3), at=(0,0,0.08))`,
  `card_ends = union([ ${at(soft(.12, 2.32, .46, .04, .02), -1.24, 0, 0)}, ${at(soft(.12, 2.32, .46, .04, .02), 1.24, 0, 0)} ])`,
  `striker_side = union([ box(2.3, 0.02, 0.36, at=(0,-1.175,0)), box(2.3, 0.02, 0.36, at=(0,1.175,0)) ])`,
  `cream_label = ${at(soft(1.9, 1.7, .03, .1, .008), 0, 0, .25)}`,
  `red_frame = extrude2d(${rr(1.72, 1.52, .08)}, 0, 0.012, holes=[${rr(1.6, 1.4, .05)}]) | move(0,0,0.262)`,
  `flame_icon = loft([(0, ${rr(.2, .02, .008)}), (0.012, ${rr(.2, .02, .008)})]) | move(0,0,0.262) | add(extrude2d([(0.19*sin(a*pi/12)*(1 - 0.5*max(0, cos(a*pi/12))), 0.24*cos(a*pi/12) + (0.14 if a == 0 else 0)) for a in range(24)], 0, 0.012) | move(0,0.25,0.262))`,
]);

// ---------- kupa ----------
emit("mug", [
  `glaze_body = revolve([(0,0.02),(1.38,0),(1.55,0.04),(1.66,0.2),(1.7,0.6),(1.68,2.9),(1.67,3.02),(1.62,3.09),(1.54,3.11),(1.47,3.08),(1.43,3.0),(1.41,0.7),(1.36,0.5),(1.2,0.42),(0,0.4)], segs=72)`,
  `glaze_handle = tube([(1.6 + 1.02*sin(pi*i/28), 0, 1.58 + 0.9*cos(pi*i/28)) for i in range(29)], r=0.2, segs=24)`,
  `cream_bands = union([torus(1.695, 0.022, segs=72, rings=8) | move(0,0,z) for z in [0.62,0.76,2.52,2.66]])`,
  `cream_dots = union([sphere(0.09, segs=12) | scale(0.35,1,1) | move(1.69,0,0) | rot(0,0,i*22.5 + 11) | move(0,0,1.62 + 0.3*(i % 2)) for i in range(1,16)])`,
  `ceramic_foot = torus(1.4, 0.05, segs=64, rings=8) | move(0,0,0.04)`,
  `coffee_top = cyl(1.425, 0.04, segs=72, at=(0,0,2.6))`,
  `foam_ring = torus(1.36, 0.045, segs=64, rings=8) | move(0,0,2.615)`,
  `foam_bubbles = union([sphere(0.016 + 0.007*(i % 4), segs=8, rings=5) | move((1.28 - 0.05*(i % 3))*cos(i*0.37), (1.28 - 0.05*(i % 3))*sin(i*0.37), 2.62) for i in range(34)])`,
]);

// ---------- kalemlik ve kalemler ----------
emit("cup", [
  `purple_body = revolve([(0,-1.3),(1.16,-1.3),(1.25,-1.26),(1.3,-1.14),(1.3,1.2),(1.34,1.26),(1.33,1.32),(1.25,1.34),(1.18,1.3),(1.17,-1.05),(1.1,-1.12),(0,-1.14)], segs=64)`,
  `purple_ribs = union([cyl(0.035, 1.9, segs=8) | move(1.3*cos(i*2*pi/48), 1.3*sin(i*2*pi/48), 0) for i in range(48)])`,
  `brass_rings = union([torus(1.32, 0.04, segs=64, rings=8) | move(0,0,z) for z in [-1.02,1.02]])`,
]);
export const PENCILS = [["d8473a", 3.4], ["f0b429", 3.4], ["3a7ac2", 3.4], ["57a05a", 3.4], ["e8737f", 3.4], ["f0b429", 5], ["3a7ac2", 5]];
PENCILS.forEach(([c, len], i) => {
  const h = len / 2, hex = `[(0.23*cos(k*pi/3), 0.23*sin(k*pi/3)) for k in range(6)]`;
  emit("pencil" + i, [
    `pen${i}_body = loft([(${n(-h)}, ${hex}), (${n(h)}, ${hex})])`,
    `pen${i}_stripe = union([box(0.012, 0.06, ${n(len * .96)}, at=(0.2, 0, 0)) | rot(0,0,k*60+30) for k in range(6)])`,
    `woodtip_cone = cone(0.2, 0.062, 0.52, segs=18) | move(0,0,${n(h + .26)})`,
    `woodtip_scallop = union([sphere(0.07, segs=10, rings=6) | scale(0.6,1,1.5) | move(0.165,0,${n(h - .01)}) | rot(0,0,k*60) for k in range(6)])`,
    `graphite_tip = cone(0.066, 0.004, 0.17, segs=18) | move(0,0,${n(h + .6)})`,
    `steel_ferrule = cyl(0.232, 0.34, segs=28, at=(0,0,${n(-h - .15)}))`,
    `steel_crimps = union([torus(0.232, 0.016, segs=28, rings=6) | move(0,0,z) for z in [${[-.01, -.06, -.24, -.29].map(k => n(-h + k)).join(",")}]])`,
    `rubber_end = revolve([(0,${n(-h - .66)}),(0.14,${n(-h - .65)}),(0.2,${n(-h - .6)}),(0.218,${n(-h - .52)}),(0.218,${n(-h - .3)}),(0,${n(-h - .3)})], segs=28)`,
    `gold_brand = box(0.014, 0.07, 1.1, at=(0.202,0,${n(len * .12)})) | rot(0,0,-90)`,
  ]);
});

// ---------- lamba (dünya koordinatında, taban x=11 z=-9 -> Sculta y=9) ----------
const P3 = (x, y, z) => `(${n(x - 11)},${n(-(z + 9))},${n(y)})`;
const joints = [[10.55, .55, -9], [9.85, 7.2, -9], [6.02, 10.72, -7.45]];
const ball = (p, r) => `sphere(${r}, segs=20, at=${P3(...p)})`;
emit("lamp", [
  `lampy_base = revolve([(0,0),(1.72,0),(1.8,0.08),(1.78,0.22),(1.6,0.34),(0.9,0.42),(0.5,0.5),(0,0.52)], segs=64)`,
  `dark_felt = torus(1.66, 0.05, segs=64, rings=8) | move(0,0,0.05)`,
  `dark_switch = cyl(0.16, 0.1, segs=24, at=(-0.2,-1.1,0.42))`,
  ...[0, 1].flatMap(i => {
    const a = joints[i], b = joints[i + 1], rod = o => `tube([${P3(a[0], a[1], a[2] + o)}, ${P3(b[0], b[1], b[2] + o)}], r=0.085, segs=14)`;
    const mix = t => P3(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t);
    const d = b.map((v, k) => v - a[k]), L = Math.hypot(...d), u = d.map(v => v / L), ul = Math.hypot(u[1], -u[0]) || 1, p = [u[1] / ul, -u[0] / ul, 0], q2 = [u[1] * p[2] - u[2] * p[1], u[2] * p[0] - u[0] * p[2], u[0] * p[1] - u[1] * p[0]];
    const coil = Array.from({ length: 113 }, (_, k) => { const t = .12 + k / 112 * .3, q = k / 16 * 2 * Math.PI; return P3(...a.map((v, j) => v + d[j] * t + .25 * (Math.cos(q) * p[j] + Math.sin(q) * q2[j]))); });
    return [`steel_arm${i} = union([${rod(.17)}, ${rod(-.17)}])`, `dark_spring${i} = tube([${coil.join(",")}], r=0.022, segs=6)`];
  }),
  `brass_joints = union([ ${joints.map(p => `${ball(p, .24)}, cyl(0.1, 0.62, axis=y, segs=16, at=${P3(...p)})`).join(", ")} ])`,
  // abajur: içi boş döner profil, ağzı aşağı
  `_sh = revolve([(0,0.92),(0.38,0.89),(0.73,0.7),(1.19,0.24),(1.52,-0.39),(1.7,-0.92),(1.73,-1.0),(1.82,-1.0),(1.8,-0.9),(1.62,-0.35),(1.28,0.3),(0.8,0.78),(0.42,0.98),(0,1.02)], segs=64)`,
  `_rim = torus(1.785, 0.05, segs=72, rings=10) | move(0,0,-0.98)`,
  `lampy_shade = _sh | rot(0,20,0) | move(${n(5.6 - 11)}, ${n(-(-7.4 + 9))}, 9.6)`,
  `brass_rim = _rim | rot(0,20,0) | move(${n(5.6 - 11)}, ${n(-(-7.4 + 9))}, 9.6)`,
  `brass_neck = union([cyl(0.3, 0.45, segs=24, at=(0,0,1.15)), cyl(0.36, 0.08, segs=24, at=(0,0,1.0))]) | rot(0,20,0) | move(${n(5.6 - 11)}, ${n(-(-7.4 + 9))}, 9.6)`,
  `bulb_glass = sphere(0.5, segs=24) | scale(1,1,1.15) | move(0,0,-0.45) | rot(0,20,0) | move(${n(5.6 - 11)}, ${n(-(-7.4 + 9))}, 9.6)`,
]);

// ---------- pencere ----------
emit("window", [
  `white_frame = extrude2d(${rr(9, 9, .15)}, -0.18, 0.18, holes=[${rr(7.9, 7.9, .05)}], plane="xz")`,
  `white_inner = extrude2d(${rr(8, 8, .06)}, -0.27, -0.05, holes=[${rr(7.6, 7.6, .03)}], plane="xz")`,
  `white_bars = union([ box(0.22, 0.14, 7.7, at=(0,-0.12,0)), box(7.7, 0.14, 0.22, at=(0,-0.125,0)) ])`,
  `white_sill = ${at(soft(10, 1.1, .34, .15, .08), 0, -.42, -4.6)}`,
  `white_head = ${at(soft(9.7, .5, .34, .08, .05), 0, -.12, 4.6)}`,
  `brass_handle = union([cyl(0.09, 0.14, axis=y, at=(0.28,-0.24,0), segs=20), tube([(0.28,-0.3,0),(0.28,-0.32,-0.5)], r=0.055, segs=12)])`,
]);

// ---------- masa ayağı ----------
emit("leg", [
  `walnut_leg = revolve([(0,-8.5),(0.55,-8.5),(0.72,-8.2),(0.6,-7.8),(0.5,-7.5),(0.62,-7.2),(0.82,-5.0),(0.98,2.0),(1.0,4.6),(0.8,5.0),(1.05,5.4),(1.08,6.0),(0.9,6.2),(0,6.2)], segs=40)`,
  `walnut_block = ${at(soft(2.3, 2.3, 2.3, .18, .1), 0, 0, 7.3)}`,
]);

// ---------- bilye süsü ----------
emit("marble", [
  `glass_ball = sphere(0.55, segs=40, rings=28)`,
  `white_swirl = tube([(0.552*sin(pi*(0.12+0.76*i/60))*cos(i*0.16), 0.552*sin(pi*(0.12+0.76*i/60))*sin(i*0.16), 0.552*cos(pi*(0.12+0.76*i/60))) for i in range(61)], r=0.022, segs=8)`,
  `white_swirl2 = white_swirl | rot(0,0,180)`,
]);

// ---------- kahraman ----------
emit("head", [ // merkez = kafa merkezi, yüz -Y
  `_skull = sphere(0.34, segs=40, rings=28) | scale(1,0.96,0.99)`,
  `_nose = sphere(0.055, segs=20) | scale(1,1.1,0.9) | move(0,-0.33,-0.06)`,
  `_chin = sphere(0.16, segs=24) | move(0,-0.14,-0.17)`,
  `skin_head = _skull | smooth_add(_chin, 0.1) | smooth_add(_nose, 0.035)`,
  `_ear = sphere(0.085, segs=20) | scale(0.5,0.85,1.15) | cut(sphere(0.045, segs=12), at=(0.035,-0.02,0))`,
  `skin_ears = union([_ear | move(0.335,0.01,-0.03), _ear | scale(-1,1,1) | move(-0.335,0.01,-0.03)])`,
  `_w = sphere(0.062, segs=20) | scale(1,0.45,1.12)`,
  `eyewhite_eyes = union([_w | move(x,-0.3,0.025) for x in [-0.118,0.118]])`,
  `iris_eyes = union([sphere(0.038, segs=18) | scale(1,0.45,1.08) | move(x,-0.324,0.02) for x in [-0.114,0.114]])`,
  `eye_pupils = union([sphere(0.022, segs=14) | scale(1,0.5,1) | move(x,-0.337,0.02) for x in [-0.113,0.113]])`,
  `eyewhite_glints = union([sphere(0.009, segs=8) | move(x,-0.35,0.036) for x in [-0.103,0.124]])`,
  `_brow = tube([(-0.065,0.012,-0.008),(-0.02,-0.008,0.014),(0.03,-0.006,0.012),(0.062,0.01,-0.004)], r=0.015, segs=10)`,
  `hair_brows = union([_brow | move(-0.122,-0.31,0.125), _brow | scale(-1,1,1) | move(0.122,-0.31,0.125)])`,
  `lip_mouth = tube([(-0.075,-0.306,-0.152),(-0.038,-0.322,-0.175),(0,-0.328,-0.182),(0.038,-0.322,-0.175),(0.075,-0.306,-0.152)], r=0.013, segs=10)`,
  `def _lock(a, z, l) = tube([(0.325*sin(a), 0.318*cos(a), z), (0.338*sin(a+0.07), 0.33*cos(a+0.07), z - l*0.55), (0.31*sin(a+0.15), 0.303*cos(a+0.15), z - l)], r=0.032, segs=8)`,
  `hair_back = sphere(0.355, segs=40, rings=28) | scale(1.01,0.99,0.98) | cut(box(1,0.6,1), at=(0,-0.33,-0.1)) | cut(box(1,1,0.4), at=(0,0,-0.37))`,
  ...Array.from({ length: 21 }, (_, k) => `hair_lock${k} = _lock(${n(-1.5 + k * .15)}, ${n(-.1 - (k % 3) * .012)}, ${n(.11 + (k % 2) * .035)})`),
  `hair_fringe = union([tube([(x*0.8,-0.22,0.27),(x,-0.315,0.215),(x*1.12+0.03,-0.335,0.165)], r=0.033, segs=8) for x in [-0.19,-0.11,-0.035,0.045,0.12,0.19]])`,
  `cap_dome = sphere(0.375, segs=40, rings=28) | cut(box(1,1,1), at=(0,0,-0.42)) | move(0,0.005,0.075)`,
  `_seam = arc_tube(center=(0,0.005,0.075), rx=0.375, rz=0.375, start=26, end=154, r=0.004)`,
  `cap_seams = union([_seam, _seam | rot(0,0,60), _seam | rot(0,0,120)])`,
  `cap_band = torus(0.368, 0.02, segs=56, rings=8) | move(0,0.005,0.155)`,
  `cap_brim = extrude2d([(0.27*cos(pi + k*pi/20), -0.3 + 0.27*sin(pi + k*pi/20)) for k in range(21)], 0.15, 0.185)`,
  `cap_button = sphere(0.042, segs=16) | scale(1,1,0.6) | move(0,0.005,0.45)`,
  `cream_badge = cyl(0.075, 0.02, axis=y, segs=24, at=(0,-0.362,0.27))`,
]);
emit("torso", [ // kalça = 0 (oyunda y 0.55)
  `shirt_body = loft([(0, ${rr(.42, .3, .13)}), (0.08, ${rr(.46, .33, .15)}), (0.24, ${rr(.48, .34, .15)}), (0.38, ${rr(.54, .36, .17)}), (0.47, ${rr(.48, .32, .15)}), (0.53, ${rr(.3, .24, .11)})])`,
  `shirt_hem = extrude2d(${rr(.45, .325, .14)}, -0.02, 0.05)`,
  `skin_neck = cyl(0.1, 0.14, segs=24, at=(0,0,0.55))`,
  `steel_zip = tube([(0,-0.165,0.04),(0,-0.182,0.22),(0,-0.19,0.38),(0,-0.166,0.47)], r=0.01, segs=8)`,
  `steel_pull = box(0.025,0.012,0.07, at=(0,-0.2,0.34))`,
  `shirt_pockets = union([tube([(x-0.06,-0.158,0.12),(x,-0.176,0.19),(x+0.02,-0.17,0.24)], r=0.011, segs=8) for x in [-0.12,0.14]])`,
  `scarf_wrap = torus(0.165, 0.07, segs=48, rings=16) | move(0,0,0.52)`,
  `scarf_wrap2 = torus(0.14, 0.05, segs=40, rings=12) | rot(6,-8,0) | move(0,0,0.59)`,
  `scarf_knot = sphere(0.07, segs=20) | scale(1.2,0.8,0.9) | move(-0.08,0.19,0.52)`,
  `pack_body = ${at(soft(.42, .24, .48, .09, .05), 0, .29, .25)}`,
  `pack_flap = ${at(soft(.44, .27, .14, .09, .05), 0, .295, .47)}`,
  `pack_pocket = ${at(soft(.3, .09, .2, .04, .025), 0, .43, .15)}`,
  `leather_straps = union([tube([(x,0.2,0.46),(x,0.06,0.54),(x,-0.1,0.5),(x*1.1,-0.19,0.36),(x*1.2,-0.19,0.18),(x*1.35,-0.05,0.08),(x*1.2,0.2,0.08)], r=0.028, segs=10) for x in [-0.14,0.14]])`,
  `leather_tabs = union([box(0.055,0.02,0.16, at=(x,0.44,0.38)) for x in [-0.11,0.11]])`,
  `brass_buckles = union([torus(0.033, 0.009, segs=20, rings=6) | rot(90,0,0) | move(x,0.452,0.32) for x in [-0.11,0.11]])`,
]);
emit("leg_hero", [ // pivot kalça, ayak -0.55'te
  `jeans_leg = revolve([(0,-0.41),(0.1,-0.41),(0.108,-0.3),(0.118,-0.2),(0.128,-0.05),(0.118,0.02),(0,0.06)], segs=32)`,
  `jeans_cuff = torus(0.103, 0.022, segs=40, rings=10) | move(0,0,-0.39)`,
  `jeans_seam = tube([(0.12,0,-0.03),(0.114,0,-0.2),(0.104,0,-0.37)], r=0.008, segs=8)`,
  `shoe_upper = sphere(0.125, segs=28) | scale(1,1.45,0.85) | cut(box(0.4,0.6,0.2), at=(0,0,-0.15)) | move(0,-0.05,-0.47)`,
  `sole_base = loft([(-0.55, ${rr(.25, .37, .11, 0, -.05)}), (-0.53, ${rr(.27, .39, .12, 0, -.05)}), (-0.505, ${rr(.26, .38, .115, 0, -.05)})])`,
  `cream_toe = sphere(0.085, segs=20) | scale(1.15,0.8,0.62) | move(0,-0.155,-0.47)`,
  `cream_laces = union([tube([(-0.05,y,z),(0,y-0.008,z+0.022),(0.05,y,z)], r=0.009, segs=8) for (y,z) in [(-0.14,-0.38),(-0.095,-0.368),(-0.05,-0.364)]])`,
]);
emit("arm_hero", [ // pivot omuz, sağ kol (+x dış)
  `shirt_shoulder = sphere(0.105, segs=24)`,
  `shirt_sleeve = revolve([(0,-0.34),(0.075,-0.34),(0.082,-0.22),(0.092,-0.1),(0.1,0),(0,0.02)], segs=28)`,
  `shirt_cuff = torus(0.073, 0.02, segs=32, rings=8) | move(0,0,-0.335)`,
  `skin_palm = sphere(0.075, segs=24) | scale(0.85,1,1.15) | move(0,0,-0.415)`,
  `skin_fingers = union([tube([(0,y,-0.44),(-0.006,y,-0.495),(-0.03,y,-0.525)], r=0.019, segs=10) for y in [-0.045,-0.015,0.016,0.045]])`,
  `skin_tips = union([sphere(0.019, segs=10) | move(-0.03,y,-0.525) for y in [-0.045,-0.015,0.016,0.045]])`,
  `skin_thumb = tube([(-0.02,-0.05,-0.39),(-0.045,-0.078,-0.43),(-0.06,-0.08,-0.47)], r=0.023, segs=10) | add(sphere(0.023, segs=10, at=(-0.06,-0.08,-0.47)))`,
]);
emit("tail", [ // atkı ucu: düğümden arkaya
  `scarf_cloth = sheet([[(x*(1+0.25*i/8), 0.04*sin(i*1.1), -0.07*i) for x in [-0.07,-0.023,0.023,0.07]] for i in range(8)], t=0.03)`,
  `scarf_fringe = union([tube([(x,0.04*sin(7*1.1),-0.49),(x*1.05,0.04*sin(7*1.1),-0.57)], r=0.009, segs=6) for x in [-0.075,-0.045,-0.015,0.015,0.045,0.075]])`,
]);

// ---------- oyuncaklar ve süsler (merkez ya da taban orijinde) ----------
emit("domino", [ // 0.22 (x) x 0.7 (derinlik) x 1.3 (boy), merkez
  `lacquerblack_body = ${soft(.22, .7, 1.3, .05, .03)}`,
  `cream_line = box(0.232, 0.56, 0.035)`,
  `_pip = sphere(0.06, segs=10, rings=6) | scale(0.35,1,1)`,
  `cream_pips = union([_pip | move(x, y, z) for x in [-0.108, 0.108] for (y, z) in [(-0.17,0.47),(0.17,0.19),(0,0.33),(-0.17,-0.47),(0.17,-0.19),(-0.17,-0.19),(0.17,-0.47)]])`,
]);
emit("die", [
  `white_body = ${soft(1.1, 1.1, 1.1, .22, .16)}`,
  `_p = sphere(0.1, segs=12, rings=8) | scale(1,1,0.3)`,
  `_q = 0.27`,
  `dark_pips = union([_p | move(0,0,0.548), _p | move(_q,_q,-0.548), _p | move(-_q,-_q,-0.548), _p | rot(90,0,0) | move(-_q,-0.548,_q), _p | rot(90,0,0) | move(0,-0.548,0), _p | rot(90,0,0) | move(_q,-0.548,-_q), _p | rot(0,90,0) | move(0.548,_q,_q), _p | rot(0,90,0) | move(0.548,-_q,-_q)])`,
]);
emit("ball", [
  `red_skin = sphere(0.75, segs=40, rings=28)`,
  `_band = torus(0.742, 0.03, segs=56, rings=8)`,
  `white_bands = union([_band | rot(90,0,0), _band | rot(90,0,90)])`,
  `yellow_belt = torus(0.73, 0.075, segs=56, rings=10)`,
  `blue_caps = union([cyl(0.2, 0.05, segs=28, at=(0,0,0.73)), cyl(0.2, 0.05, segs=28, at=(0,0,-0.73))])`,
]);
emit("duck", [ // taban 0, bakış +x
  `_body = sphere(0.62, segs=32) | scale(1.15,0.9,0.72) | move(0,0,0.45)`,
  `_tail = cone(0.26, 0.02, 0.5, segs=20) | rot(0,-55,0) | move(-0.68,0,0.66)`,
  `_head = sphere(0.36, segs=32) | move(0.45,0,1.12)`,
  `duckie_body = _body | smooth_add(_tail, 0.16) | smooth_add(_head, 0.14) | decimate(0.45)`,
  `duckie_wings = union([sphere(0.33, segs=24) | scale(1.2,0.3,0.6) | move(-0.08, y, 0.52) for y in [-0.53,0.53]])`,
  `beak_top = sphere(0.19, segs=24) | scale(1.15,0.9,0.38) | move(0.84,0,1.09)`,
  `beak_low = sphere(0.14, segs=20) | scale(1.1,0.85,0.3) | move(0.81,0,0.99)`,
  `eyewhite_eyes = union([sphere(0.085, segs=16) | move(0.7,y,1.24) for y in [-0.18,0.18]])`,
  `eye_pupils = union([sphere(0.05, segs=14) | move(0.768,y,1.25) for y in [-0.19,0.19]])`,
]);
emit("drum", [ // yarıçap 1.3, boy 1.1, taban 0
  `red_shell = cyl(1.22, 0.86, segs=48, at=(0,0,0.55))`,
  `brass_hoops = union([torus(1.24, 0.085, segs=64, rings=12) | move(0,0,z) for z in [0.12,1.0]])`,
  `cream_skin = cyl(1.19, 0.07, segs=48, at=(0,0,1.02))`,
  `_rope = union([tube([(1.27*cos(i*pi/8), 1.27*sin(i*pi/8), 0.14), (1.27*cos((i+0.5)*pi/8), 1.27*sin((i+0.5)*pi/8), 0.98), (1.27*cos((i+1)*pi/8), 1.27*sin((i+1)*pi/8), 0.14)], r=0.03, segs=6) for i in [0,2,4,6,8,10,12,14]])`,
  `cream_rope = _rope`,
]);
emit("key", [ // ksilofon tuşu: 0.62 x 2 x 0.2
  `key_bar = ${soft(.62, 2, .2, .2, .07)}`,
  `steel_pins = union([sphere(0.085, segs=14) | scale(1,1,0.55) | move(0,y,0.1) for y in [-0.66,0.66]])`,
]);
emit("xyframe", [ // 8 tuş, aralık 0.72
  `wood_rails = union([box(5.9, 0.24, 0.2, at=(0,y,0.1)) for y in [-0.64,0.64]])`,
  `wood_ends = union([ ${at(soft(.24, 1.7, .26, .08, .05), -2.98, 0, .13)}, ${at(soft(.24, 1.7, .26, .08, .05), 2.98, 0, .13)} ])`,
]);
emit("clock", [ // taban 0, yüz -y
  `mint_body = cyl(1.0, 0.62, axis=y, segs=56, at=(0,0,1.25))`,
  `brass_bezel = torus(0.9, 0.09, segs=64, rings=12) | rot(90,0,0) | move(0,-0.32,1.25)`,
  `cream_face = cyl(0.86, 0.04, axis=y, segs=56, at=(0,-0.32,1.25))`,
  `dark_ticks = union([box(0.04, 0.02, 0.14 if i % 3 == 0 else 0.07, at=(0,0,0.7)) | rot(0,i*30,0) | move(0,-0.345,1.25) for i in range(12)])`,
  `dark_hour = box(0.075, 0.025, 0.46, at=(0,0,0.18)) | rot(0,-55,0) | move(0,-0.36,1.25)`,
  `dark_minute = box(0.05, 0.025, 0.66, at=(0,0,0.27)) | rot(0,62,0) | move(0,-0.38,1.25)`,
  `red_pin = sphere(0.075, segs=16) | move(0,-0.39,1.25)`,
  `brass_bells = union([sphere(0.4, segs=32) | cut(box(1,1,1), at=(0,0,-0.45)) | rot(0,a,0) | move(x,0,2.2) for (x,a) in [(-0.62,-28),(0.62,28)]])`,
  `steel_hammer = union([cyl(0.04, 0.42, at=(0,0,2.38)), sphere(0.11, segs=16, at=(0,0,2.62))])`,
  `steel_legs = union([tube([(x*0.6,0,0.6),(x*0.95,0,0.02)], r=0.085, segs=12) for x in [-1,1]])`,
]);
emit("loco", [ // uzunluk x, taban 0
  `green_boiler = cyl(0.48, 1.2, axis=x, segs=40, at=(0.3,0,0.82))`,
  `green_cab = ${at(soft(.8, 1.05, 1.0, .1, .05), -.62, 0, 1.02)}`,
  `red_roof = ${at(soft(1.0, 1.2, .16, .12, .05), -.62, 0, 1.6)}`,
  `iron_base = ${at(soft(2.15, .9, .2, .06, .04), -.02, 0, .42)}`,
  `brass_bands = union([torus(0.49, 0.035, segs=48, rings=8) | rot(0,90,0) | move(x,0,0.82) for x in [-0.14,0.34,0.8]])`,
  `dark_door = cyl(0.36, 0.07, axis=x, segs=36, at=(0.93,0,0.82))`,
  `brass_lamp = sphere(0.14, segs=20, at=(1.0,0,1.12))`,
  `dark_chimney = revolve([(0,0),(0.13,0),(0.11,0.34),(0.2,0.5),(0.19,0.55),(0,0.55)], segs=28) | move(0.62,0,1.22)`,
  `brass_dome = sphere(0.2, segs=24) | scale(1,1,1.2) | move(0.14,0,1.27)`,
  `dark_windows = union([box(0.42, 0.03, 0.36, at=(-0.62,y,1.18)) for y in [-0.525,0.525]])`,
  `red_wheels = union([torus(0.25, 0.07, segs=32, rings=10) | rot(90,0,0) | move(x,y,0.32) for x in [-0.68,0.06,0.72] for y in [-0.52,0.52]])`,
  `steel_hubs = union([cyl(0.09, 0.14, axis="y", segs=16, at=(x,y,0.32)) for x in [-0.68,0.06,0.72] for y in [-0.53,0.53]])`,
  `red_cowcatcher = extrude2d([(1.05,0.08),(1.45,0.08),(1.05,0.46)], -0.42, 0.42, plane="xz")`,
]);
emit("wagon", [
  `iron_base = ${at(soft(1.5, .9, .16, .06, .04), 0, 0, .42)}`,
  `red_tub = ${soft(1.42, .98, .52, .09, .04)} | cut(${soft(1.24, .8, .5, .06, .02)}, at=(0,0,0.1)) | move(0,0,0.76)`,
  `brass_trim = extrude2d(${rr(1.46, 1.02, .1)}, 0.99, 1.04, holes=[${rr(1.26, .82, .06)}])`,
  `dark_wheels = union([torus(0.23, 0.065, segs=28, rings=10) | rot(90,0,0) | move(x,y,0.3) for x in [-0.46,0.46] for y in [-0.52,0.52]])`,
  `steel_hubs = union([cyl(0.08, 0.13, axis="y", segs=14, at=(x,y,0.3)) for x in [-0.46,0.46] for y in [-0.53,0.53]])`,
  `iron_hitch = box(0.4, 0.14, 0.09, at=(0.9,0,0.42))`,
]);
emit("track", [ // yarıçap 3
  `steel_rails = union([torus(r, 0.05, segs=128, rings=8) | move(0,0,0.11) for r in [2.56,3.44]])`,
  `_tie = box(1.2, 0.26, 0.07)`,
  `wood_ties = union([_tie | move(3,0,0.04) | rot(0,0,i*7.5) for i in range(48)])`,
]);
emit("lever", [
  `iron_base = ${at(soft(.9, .7, .3, .14, .08), 0, 0, .15)}`,
  `steel_rod = tube([(0,0,0.25),(0.32,0,1.05)], r=0.065, segs=14)`,
  `red_grip = sphere(0.17, segs=20, at=(0.35,0,1.12))`,
]);
emit("pot", [ // taban 0
  `terra_body = revolve([(0,0),(0.72,0),(0.8,0.06),(1.02,1.35),(1.16,1.38),(1.17,1.6),(1.05,1.63),(0.96,1.58),(0.9,1.36),(0,1.36)], segs=48)`,
  `soil_top = sphere(0.9, segs=32) | scale(1,1,0.12) | move(0,0,1.4)`,
  `_stone = icosphere(0.1, subdiv=1)`,
  `soil_stones = union([_stone | move(0.55*cos(i*2.1)*(0.5+0.1*(i%5)), 0.55*sin(i*2.1)*(0.5+0.1*(i%5)), 1.5) for i in range(9)])`,
]);
emit("leaf", [ // sap orijinde, +x yönünde yukarı kıvrılır
  `leafgreen_blade = sheet([[(u*1.9, v*0.5*sin(pi*(0.06+0.9*u))*(1-0.25*u), 1.5*u - 0.9*u*u + 0.1*v*v) for v in [-1,-0.66,-0.33,0,0.33,0.66,1]] for u in [i/12 for i in range(13)]], t=0.02)`,
  `leafvein_mid = tube([(u*1.9, 0, 1.5*u - 0.9*u*u + 0.014) for u in [i/12 for i in range(12)]], r=0.022, segs=6)`,
]);
emit("globe", [ // taban 0
  `walnut_stand = revolve([(0,0),(0.9,0),(0.92,0.12),(0.5,0.24),(0.16,0.4),(0.12,0.8),(0,0.8)], segs=40)`,
  `ocean_sphere = sphere(1.15, segs=40, rings=30) | move(0,0,2.0)`,
  `brass_meridian = arc_tube(center=(0,0,2.0), rx=1.26, rz=1.26, start=-100, end=110, r=0.055) | add(cyl(0.07, 0.35, at=(0,0,0.82)))`,
  `_land = icosphere(0.3, subdiv=2) | scale(1,1,0.35)`,
  `leafgreen_lands = union([_land | scale(0.7+0.12*(i%5), 0.55+0.1*(i%3), 0.5) | move(0,0,1.125) | rot(35 + (i*47)%115, 0, i*83) | move(0,0,2.0) for i in range(16)])`,
]);
emit("candle", [
  `brass_holder = revolve([(0,0),(0.85,0),(0.92,0.1),(0.82,0.16),(0.4,0.14),(0.42,0.34),(0,0.34)], segs=48)`,
  `wax_body = revolve([(0,0.3),(0.36,0.3),(0.35,1.9),(0.3,1.98),(0.2,1.92),(0,1.9)], segs=40)`,
  `wax_drips = union([tube([(0.34*cos(a),0.34*sin(a),1.9),(0.385*cos(a),0.385*sin(a),1.5 - 0.1*a)], r=0.05, segs=8) | add(sphere(0.07, segs=10, at=(0.385*cos(a),0.385*sin(a),1.5 - 0.1*a))) for a in [0.4,2.1,3.0,4.6]])`,
  `dark_wick = cyl(0.025, 0.22, at=(0,0,2.0))`,
]);
emit("flame", [`fire_body = revolve([(0,0),(0.09,0.05),(0.13,0.18),(0.09,0.34),(0.03,0.5),(0,0.56)], segs=24)`]);
emit("scissors", [
  `steel_blades = union([extrude2d([(0,0.02),(3.0,0.0),(3.05,0.06),(0.2,0.34),(-0.1,0.2)], 0.06, 0.12) | rot(0,0,9), extrude2d([(0,-0.02),(3.0,0.0),(3.05,-0.06),(0.2,-0.34),(-0.1,-0.2)], 0.0, 0.06) | rot(0,0,-9)])`,
  `steel_screw = cyl(0.11, 0.2, segs=20, at=(0.12,0,0.09))`,
  `red_grips = union([torus(0.48, 0.12, segs=40, rings=12) | scale(1.25,0.95,0.7) | move(-1.25,y,0.08) for y in [-0.62,0.62]])`,
  `steel_necks = union([tube([(-0.02,y*0.1,z),(-0.75,y*0.4,z)], r=0.075, segs=10) for (y,z) in [(1,0.06),(-1,0.1)]])`,
]);
emit("tube", [ // boya tüpü, x ekseni
  `steel_body = loft([(-1.1, ${rr(.06, .72, .02)}), (-0.6, ${rr(.3, .66, .14)}), (0.5, ${rr(.52, .56, .25)}), (0.72, ${rr(.3, .3, .14)})]) | rot(0,90,0) | move(0,0,0.28)`,
  `label_band = loft([(-0.35, ${rr(.395, .655, .18)}), (0.25, ${rr(.505, .59, .24)})]) | rot(0,90,0) | move(0,0,0.28)`,
  `white_neck = cyl(0.12, 0.2, axis=x, segs=20, at=(0.8,0,0.28))`,
  `label_cap = cyl(0.19, 0.28, axis=x, segs=10, at=(1.02,0,0.28))`,
]);
emit("clip", [
  `steel_wire = tube([(0.15,-0.1,0.03),(-0.45,-0.1,0.03),(-0.55,0,0.03),(-0.45,0.1,0.03),(0.5,0.1,0.03),(0.66,-0.03,0.03),(0.5,-0.19,0.03),(-0.55,-0.19,0.03),(-0.74,0,0.03),(-0.55,0.19,0.03),(0.3,0.19,0.03)], r=0.027, segs=8)`,
]);
emit("bulb", [
  `dark_socket = cyl(0.09, 0.17, segs=12, at=(0,0,0.14))`,
  `glow_glass = sphere(0.13, segs=14, rings=10) | scale(1,1,1.35) | move(0,0,-0.08)`,
]);

if (!only) {
  const names = readdirSync(dir).filter(f => f.endsWith(".glb")).map(f => f.slice(0, -4)).sort();
  writeFileSync(dir + "index.js", names.map(x => `import ${x} from "./${x}.glb";`).join("\n") + `\nexport default { ${names.join(", ")} };\n`);
}
