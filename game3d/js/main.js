// Masa Macerası: minik kahraman, dev çalışma masası. three.js; nesneler ve kahraman Sculta ile (models/build.mjs), yüzey dokuları burada.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import GLB from "../models/out/index.js";
import { makeToys } from "./toys.js";
import { mood, post } from "./fx.js";
import { sfx, wake } from "./sound.js";
import { materials, boxUV, skyTex, puffTex, label } from "./materials.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .95;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.prepend(renderer.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color("#171022"); scene.fog = new THREE.Fog("#171022", 30, 80);
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
scene.environmentIntensity = .14;
const camera = new THREE.PerspectiveCamera(48, 1, .1, 200);
const resize = () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); };
addEventListener("resize", resize); resize();

scene.add(new THREE.HemisphereLight("#7d93ff", "#24120e", .42));
const sun = new THREE.DirectionalLight("#ffa85c", 2.5);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .03; sun.shadow.radius = 3;
Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 70 });
scene.add(sun, sun.target);

const MAT = materials(scene.environment, renderer);

// ---------- sahne ve çarpışma ----------
const solids = []; // {min, max} eksen hizalı kutular; move() olanlar oyuncuyu taşır
const add = (mesh, x, y, z, parent = scene) => { mesh.position.set(x, y, z); mesh.castShadow = mesh.receiveShadow = true; parent.add(mesh); return mesh; };
const solid = (x, y, z, w, h, d, extra = {}) => { const s = { min: V(x - w / 2, y - h / 2, z - d / 2), max: V(x + w / 2, y + h / 2, z + d / 2), ...extra }; solids.push(s); return s; };
const rbox = (w, h, d, mat, r = .12) => new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), mat);
const cyl = (r, h, mat, seg = 32, r2 = r) => new THREE.Mesh(new THREE.CylinderGeometry(r2, r, h, seg), mat);
const ball = (r, mat) => new THREE.Mesh(new THREE.SphereGeometry(r, 24, 18), mat);
const P = { pos: V(), vel: V(), face: Math.PI / 2, head: Math.PI / 2, ground: null, jumps: 0, dash: 0, dashCool: 0, safe: V(), got: 0, won: false, time: 0, step: 0, squash: 0 };
// ---------- Sculta modelleri ----------
// GLB'den yalnızca geometri alınır; parça adının "_" öncesi malzemeyi seçer
function parseGlb(bytes) {
  const b = bytes.slice().buffer, dv = new DataView(b), n = dv.getUint32(12, true), j = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 20, n))), bin = 28 + n, out = {};
  const read = i => {
    const a = j.accessors[i], v = j.bufferViews[a.bufferView], T = { 5126: Float32Array, 5125: Uint32Array, 5123: Uint16Array, 5121: Uint8Array }[a.componentType], k = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }[a.type];
    const start = bin + (v.byteOffset || 0) + (a.byteOffset || 0), step = v.byteStride || k * T.BYTES_PER_ELEMENT, res = new T(a.count * k);
    for (let e = 0; e < a.count; e++) res.set(new T(b, start + e * step, k), e * k);
    return new THREE.BufferAttribute(res, k);
  };
  const walk = (i, parent) => {
    const node = j.nodes[i], m = new THREE.Matrix4();
    if (node.matrix) m.fromArray(node.matrix); else m.compose(V(...node.translation || []), new THREE.Quaternion(...node.rotation || []), V(...node.scale || [1, 1, 1]));
    m.premultiply(parent);
    if (node.mesh !== undefined) for (const p of j.meshes[node.mesh].primitives) {
      const g = new THREE.BufferGeometry(); g.setAttribute("position", read(p.attributes.POSITION)); g.setAttribute("normal", read(p.attributes.NORMAL)); g.setIndex(read(p.indices));
      const key = node.name.split("_")[0], flat = g.toNonIndexed(); flat.applyMatrix4(m); (out[key] ||= []).push(flat);
    }
    for (const c of node.children || []) walk(c, m);
  };
  for (const i of j.scenes[j.scene || 0].nodes) walk(i, new THREE.Matrix4());
  return Object.entries(out).map(([key, list]) => [key, boxUV(mergeGeometries(list))]);
}
const cache = {};
const still = new THREE.Group(); // kımıldamayan her şey; sonda malzemeye göre birleştirilir
function model(name, x = 0, y = 0, z = 0, parent = still, swap = {}) {
  const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
  for (const [key, geo] of cache[name] ||= parseGlb(GLB[name])) {
    const mat = swap[key] || MAT[key]; if (!mat) throw new Error(`malzeme yok: ${name}/${key}`);
    const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; g.add(m);
  }
  return g;
}
const slab = (w, h, d, mat, x, y, z, r = .12) => add(new THREE.Mesh(boxUV(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1)).toNonIndexed()), mat), x, y, z, still);

// masa, duvar, zemin
slab(48, 1.2, 24, MAT.table, 10, -.6, 0, .3); solid(10, -.6, 0, 48, 1.2, 24);
for (const [x, z] of [[-12, -10], [-12, 10], [32, -10], [32, 10]]) model("leg", x, -9.6, z);
add(new THREE.Mesh(boxUV(new THREE.PlaneGeometry(160, 80).toNonIndexed()), MAT.plaster), 10, 10, -12.6).castShadow = false;
add(new THREE.Mesh(boxUV(new THREE.PlaneGeometry(160, 100).rotateX(-Math.PI / 2).toNonIndexed()), MAT.floor), 10, -18, 8).castShadow = false;
model("window", -2, 9, -12.3);
add(new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshBasicMaterial({ map: skyTex() })), -2, 9, -12.25).castShadow = false;
// kesme matı ve kâğıtlar
add(new THREE.Mesh(new THREE.BoxGeometry(9, .03, 7), MAT.cutmat), -7, .015, 3).castShadow = false;
for (const [x, z, a] of [[9, 6, .3], [11, 7, -.2], [25, 5, .5]]) { const m = add(new THREE.Mesh(new THREE.BoxGeometry(4, .025, 5.4), MAT.note), x, .02 + a * .01, z); m.rotation.y = a; m.castShadow = false; }

// kitap merdiveni
let bookNo = 0;
function book(x, y, z, w, h, d) { model("book" + bookNo++, x, y, z); return solid(x, y, z, w, h, d); }
book(-1, .45, -2, 4.2, .9, 5);
book(2.6, .45, -2, 3.2, .9, 4.6); book(2.7, 1.35, -2, 2.9, .9, 4.2);
book(5.6, .45, -2, 3, .9, 4.4); book(5.5, 1.35, -2, 2.8, .9, 4); book(5.6, 2.25, -2, 2.9, .9, 4.2);

// cetvel köprü (kitaplardan küp kulesine)
model("ruler", 10.1, 2.58, -2); solid(10.1, 2.58, -2, 6.4, .24, 1.3);
// harfli küpler
[[14.2, .9, -2, 1.8], [14.2, 2.25, -2, .9], [16, .9, -2, 1.8], [12.6, .45, 2.5, .9]].forEach(([x, y, z, s], i) => { model("cube" + i, x, y, z); solid(x, y, z, s, s, s); });

// baskılar (cetvel sayıları, kibrit etiketi, silgi yazısı)
const decal = (w, h, text, o, x, y, z, parent = still, turn = 0) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h).rotateX(-Math.PI / 2).rotateY(turn), label(w, h, text, o));
  m.position.set(x, y, z); m.receiveShadow = true; parent.add(m); return m;
};
for (let i = 0; i <= 8; i++) decal(.3, .24, String(i), {}, 7.1 + i * .75, 2.702, -1.9);

// silgi trambolin
const pad = { x: 19.5, z: -1 };
model("eraser", pad.x, .25, pad.z);
decal(1.2, .36, "SİLGİ", { color: "#f4ecd4" }, pad.x + .53, .517, pad.z, still, Math.PI / 2);
solid(pad.x, .25, pad.z, 2.2, .5, 1.5, { bounce: 19 });

// raflar
function shelf(name, x, y, w) { model(name, x, y - .25, -8.5); solid(x, y - .25, -8.5, w, .5, 8); }
shelf("shelfA", 22, 5.6, 9); shelf("shelfB", 36, 6.8, 6);
book(20, 6.05, -10, 1.2, .9, 2.4);
// kibrit kutusu: raflar arasında gidip gelen platform
const lift = solid(28.5, 5.85, -7, 2.6, .5, 2.6);
const liftMesh = model("matchbox", 28.5, 5.85, -7, scene);
lift.move = t => { const k = .5 - .5 * Math.cos(t * .9); return V(28 + k * 3.6, 5.85 + k * .7, -7.5); };
lift.mesh = liftMesh;
decal(1.45, .46, "KİBRİT", { color: "#3a1c10" }, 0, .267, .34, liftMesh);

// dev kupa (içinden buhar tüter)
model("mug", 8, 0, 4);
solid(8, 1.55, 4, 2.9, 3.1, 2.9);
const puff = puffTex();
const steam = Array.from({ length: 14 }, () => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: puff, color: "#fff6ea", transparent: true, depthWrite: false })); scene.add(m); return m; });

// kalemlik ve kalemler
model("cup", -11, 1.3, -6); solid(-11, 1.3, -6, 2.3, 2.6, 2.3);
for (let i = 0; i < 5; i++) model("pencil" + i, -11 + (i - 2) * .27, 3.6, -6 + (i % 2) * .5 - .25).rotation.set((i % 2 - .5) * .3, i * .9, (i - 2) * -.09);
for (const [i, x, z, a] of [[5, -4, 5, .25], [6, 23, 4.5, -.4]]) model("pencil" + i, x, .2, z).rotation.set(0, a, Math.PI / 2);
solid(-4, .2, 5, 5, .4, .7); solid(23, .2, 4.5, 4.8, .4, 1.2);

// masa lambası
model("lamp", 11, 0, -9); solid(11, .2, -9, 3, .4, 3);
const bulb = new THREE.PointLight("#ffd28a", 60, 22, 2); bulb.position.set(5.3, 8.4, -7); scene.add(bulb);

// yuvarlanan bilyeler (çarparsa geri iter)
const marbles = [[1, 2.5, 6, 2.4, "#1f8fd0"], [23, 3, 5, 3.1, "#d63b84"], [-3, 8, 7, 1.7, "#5fa02c"]].map(([x, z, span, v, c]) => {
  const glass = MAT.glass.clone(); glass.color.set(c);
  return { x, z, span, v, mesh: model("marble", x, .55, z, scene, { glass }) };
});

// müzik kutusu (hedef) ve altın yıldız
model("musicbox", 36, 7.3, -8.5);
solid(36, 7.3, -8.5, 2.2, 1, 2.2); solid(36, 8.75, -9.7, 2.16, 2, .18); // gövde ve açık kapak
const star = model("star", 36, 9.3, -8.5, scene);

// toplanacak altın düğmeler
function addButton(x, y, z, hidden) {
  const g = new THREE.Group(); model("button", 0, 0, 0, g).rotation.x = Math.PI / 2;
  g.position.set(x, y, z); g.visible = !hidden; g.hidden0 = !!hidden; scene.add(g); return g;
}
const buttons = [[-6, .8, 1], [-1, 1.7, -1], [2.6, 2.6, -2], [5.6, 3.5, -2], [10, 3.5, -2], [14.2, 3.5, -2], [8, .8, 7.5], [19.5, 4.8, -1], [23, 6.4, -6], [20, 7.3, -10], [30, 7.3, -7.5], [34.5, 7.6, -8.5]].map(([x, y, z]) => addButton(x, y, z));

// atmosfer ve oyuncaklar
const lights = mood(scene, (name, x, y, z, parent, swap) => model(name, x, y, z, parent || still, swap), MAT);
const toys = makeToys({ scene, still, model, solid, solids, MAT, P, V, lights, addButton: (...a) => { const g = addButton(...a); buttons.push(g); return g; } });

// duran nesneleri malzeme ve bölgeye göre tek çizimde birleştir
{
  still.updateMatrixWorld(true);
  const groups = new Map();
  still.traverse(o => {
    if (!o.isMesh) return;
    const g = o.geometry.clone().applyMatrix4(o.matrixWorld), key = o.material.uuid + Math.floor(o.getWorldPosition(V()).x / 14);
    (groups.get(key) || groups.set(key, { mat: o.material, list: [] }).get(key)).list.push(g);
  });
  for (const { mat, list } of groups.values()) add(new THREE.Mesh(mergeGeometries(list), mat), 0, 0, 0);
}

// ---------- kahraman ----------
const hero = new THREE.Group(), rig = new THREE.Group(); scene.add(hero); hero.add(rig);
const pivot = (x, y) => { const g = new THREE.Group(); g.position.set(x, y, 0); rig.add(g); return g; };
model("torso", 0, .55, 0, rig);
model("head", 0, 1.38, 0, rig);
const legs = [-1, 1].map(s => { const g = pivot(s * .15, .55); model("leg_hero", 0, 0, 0, g); return g; });
const arms = [-1, 1].map(s => { const g = pivot(s * .33, .95); g.rotation.z = s * .25; model("arm_hero", 0, 0, 0, g).scale.x = s; return g; });
const tail = model("tail", -.1, 1.1, -.22, rig);

// ---------- giriş ----------
const axis = { x: 0, y: 0, id: null }, keys = {}, input = { jump: false, dash: false };
let walking = null, touch = null; // YÜRÜ düğmesini tutan parmak; yön gösteren parmak
const msg = document.getElementById("msg"), hud = document.getElementById("hud"), walkButton = document.getElementById("walk");
const stopWalk = () => { walking = null; walkButton.classList.remove("on"); };
walkButton.addEventListener("pointerdown", e => { walking = e.pointerId; walkButton.setPointerCapture(e.pointerId); walkButton.classList.add("on"); });
let slid = null;
walkButton.addEventListener("pointermove", e => {
  if (e.pointerId !== walking) return;
  const over = ["jump", "dash"].find(n => { const r = document.getElementById(n).getBoundingClientRect(); return Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) < r.width / 2; }) || null;
  if (over && over !== slid) input[over] = true;
  slid = over;
});
for (const t of ["pointerup", "pointercancel", "lostpointercapture"]) walkButton.addEventListener(t, e => { if (e.pointerId === walking) stopWalk(); });
for (const n of ["jump", "dash", "use"]) {
  const b = document.getElementById(n);
  b.addEventListener("pointerdown", e => { b.setPointerCapture(e.pointerId); input[n] = true; b.classList.add("on"); });
  for (const t of ["pointerup", "pointercancel", "lostpointercapture"]) b.addEventListener(t, () => b.classList.remove("on"));
}
addEventListener("pointerdown", wake, true); addEventListener("keydown", wake);
const useButton = document.getElementById("use");
// ekrana basılı tut ve sürükle: ilk basılan noktaya göre 360° yön. İki parmakla sürükle: kamera döner.
let yaw = -.35, pitch = .42, idle = 9;
const fingers = new Map(), dial = document.getElementById("dial"), dot = document.getElementById("dot");
const arrow = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([[0, .42], [.3, -.05], [0, .08], [-.3, -.05]].map(p => new THREE.Vector2(...p)))).rotateX(Math.PI / 2),
  new THREE.MeshBasicMaterial({ color: new THREE.Color(.6, 1.5, 2), transparent: true, opacity: .75, side: THREE.DoubleSide, depthWrite: false }));
scene.add(arrow);
const DEAD = 14, RIM = 52; // piksel
function steer(e, from) {
  const dx = e.clientX - from.ox, dy = e.clientY - from.oy, len = Math.hypot(dx, dy), k = len > RIM ? RIM / len : 1;
  dot.style.transform = `translate(${dx * k}px,${dy * k}px)`;
  if (len < DEAD) return;
  // ekranda yukarı = dokunma başladığında baktığın yön; kamera dönerken seçilen yön kaymaz
  const c = Math.cos(from.yaw), s = Math.sin(from.yaw), ix = dx / len, iy = dy / len;
  P.aimed = true; P.head = Math.atan2(ix * c + iy * s, -ix * s + iy * c);
}
const endSteer = () => { touch = null; dial.hidden = true; dot.style.transform = ""; };
const canvas = renderer.domElement;
canvas.addEventListener("pointerdown", e => {
  canvas.setPointerCapture(e.pointerId); fingers.set(e.pointerId, { x: e.clientX, ox: e.clientX, oy: e.clientY, yaw });
  if (fingers.size === 1) { touch = e.pointerId; dial.style.left = e.clientX + "px"; dial.style.top = e.clientY + "px"; dial.hidden = !started; } else endSteer();
});
canvas.addEventListener("pointermove", e => {
  const f = fingers.get(e.pointerId); if (!f) return;
  if (fingers.size > 1) { yaw -= (e.clientX - f.x) * .004; idle = 0; }
  f.x = e.clientX;
  if (e.pointerId === touch) steer(e, f);
});
for (const t of ["pointerup", "pointercancel", "lostpointercapture"]) canvas.addEventListener(t, e => { fingers.delete(e.pointerId); if (e.pointerId === touch) endSteer(); });
addEventListener("contextmenu", e => e.preventDefault());
addEventListener("keydown", e => { if (e.repeat) return; keys[e.key] = true; if (e.key === " ") input.jump = true; if (e.key === "z") input.dash = true; if (e.key === "e") input.use = true; start(); });
addEventListener("keyup", e => keys[e.key] = false);
addEventListener("blur", () => { stopWalk(); fingers.clear(); endSteer(); for (const k in keys) keys[k] = false; });
addEventListener("pointerdown", () => start(), true);

// ---------- oyun ----------
let started = false, clock = 0, keyYaw = null;
const RAD = .34, TALL = 1.7;
function respawn(p) { P.pos.copy(p); P.vel.set(0, 0, 0); P.ground = null; P.dash = 0; }
function reset() {
  Object.assign(P, { got: 0, won: false, time: 0 }); P.safe.set(-8.5, .05, 3); respawn(P.safe); buttons.forEach(b => b.visible = !b.hidden0); toys.reset(); yaw = -.35; P.head = P.face = Math.PI / 2; P.aimed = false; keyYaw = null; showHud();
}
const showHud = () => hud.textContent = `● ${P.got} / ${buttons.length}  ·  Yıldıza ulaş`;
msg.innerHTML = `<b>Masa Macerası</b>Dev çalışma masasında altın düğmeleri topla, en yüksek raftaki yıldıza ulaş.<br>Ekrana basılı tutup sürükleyerek yön ver (kamera arkana döner), YÜRÜ ile yürü. Zıplamak için başparmağını ZIPLA'ya kaydırabilirsin.<br>ZIPLA'ya havada tekrar basarsan çift zıplarsın. Silgi ve davul seni fırlatır.<br>Zarları it, topu tekmele, dominoları devir, KULLAN düğmesiyle eşyaları çalıştır.<br><br>Başlamak için dokun.`;
function start() { if (P.won && P.time > 0) { if (clock - P.wonAt < 1.5) return; reset(); } started = true; msg.hidden = true; }
const hit = s => P.pos.x + RAD > s.min.x && P.pos.x - RAD < s.max.x && P.pos.z + RAD > s.min.z && P.pos.z - RAD < s.max.z && P.pos.y + TALL > s.min.y && P.pos.y < s.max.y;
function slide(k, d) {
  // bu hareketten önce de iç içe olunan kutu itmez (yoksa karakter kutunun öbür ucuna ışınlanır)
  const inside = solids.filter(hit);
  P.pos[k] += d;
  for (const s of solids) if (hit(s) && !inside.includes(s)) {
    const up = s.max.y - P.pos.y;
    if (up < .3 && P.ground) { P.pos.y = s.max.y; continue; } // küçük basamak
    if (s.bounce && up <= .55) { P.pos.y = s.max.y; P.vel.y = s.bounce; P.jumps = 1; P.squash = .25; P.ground = null; continue; } // silgiye yandan çarpınca da fırlat
    if (s.push) s.push(k, P.vel[k]);
    P.pos[k] = d > 0 ? s.min[k] - RAD - 1e-3 : s.max[k] + RAD + 1e-3;
  }
}
function step(dt) {
  clock += dt;
  // hareketli platform: üstündeki oyuncuyu taşır
  const to = lift.move(clock), from = lift.min.clone().add(lift.max).multiplyScalar(.5), d = to.clone().sub(from);
  lift.min.add(d); lift.max.add(d); lift.mesh.position.copy(to);
  if (P.ground === lift) P.pos.add(d);
  const can = toys.update(dt, clock); lights.update(clock);
  if (input.use) { input.use = false; if (started) toys.use(); }
  useButton.hidden = !can || !started; if (can) useButton.textContent = can.label;
  if (started && !P.won) {
    P.time += dt;
    let ix = axis.x + (keys.ArrowRight || keys.d ? 1 : 0) - (keys.ArrowLeft || keys.a ? 1 : 0), iy = axis.y + (keys.ArrowDown || keys.s ? 1 : 0) - (keys.ArrowUp || keys.w ? 1 : 0);
    const m = Math.hypot(ix, iy); if (m > 1) { ix /= m; iy /= m; }
    if (m <= .05) keyYaw = null; else keyYaw ??= yaw;
    const c = Math.cos(keyYaw ?? yaw), s = Math.sin(keyYaw ?? yaw); let wx = ix * c + iy * s, wz = -ix * s + iy * c; // klavye: kameraya göre yön
    if (m > .05) { P.head = Math.atan2(wx, wz); P.aimed = true; }
    else if (walking !== null) { P.aimed = true; wx = Math.sin(P.head); wz = Math.cos(P.head); }
    P.dash -= dt; P.dashCool -= dt;
    if (input.dash && P.dashCool <= 0) { P.dash = .18; P.dashCool = .7; }
    if (P.dash > 0) { P.vel.x = Math.sin(P.face) * 17; P.vel.z = Math.cos(P.face) * 17; P.vel.y = 0; }
    else {
      // havada yön verilmiyorsa hız korunur: YÜRÜ'yü bırakıp ZIPLA'ya basınca ileri atlanır
      const k = !P.ground && !wx && !wz ? 0 : Math.min(1, dt * (P.ground ? 14 : 6));
      P.vel.x += (wx * 6.2 - P.vel.x) * k; P.vel.z += (wz * 6.2 - P.vel.z) * k;
      P.vel.y -= 24 * dt;
    }
    if (input.jump && (P.ground || P.jumps < 2)) { if (!P.ground && P.jumps === 0) P.jumps = 1; P.jumps++; P.vel.y = P.jumps > 1 ? 8.2 : 9.2; sfx.jump(); P.ground = null; P.squash = .18; }
    { const want = P.head; P.face += Math.atan2(Math.sin(want - P.face), Math.cos(want - P.face)) * Math.min(1, dt * 14); }
    slide("x", P.vel.x * dt); slide("z", P.vel.z * dt);
    const was = P.ground; P.ground = null; P.pos.y += P.vel.y * dt;
    for (const o of solids) if (hit(o)) {
      if (P.vel.y <= 0 && P.pos.y - P.vel.y * dt >= o.max.y - .35) {
        P.pos.y = o.max.y;
        if (o.bounce) { P.vel.y = o.bounce; P.jumps = 1; P.squash = .25; } else { if (!was && P.vel.y < -8) P.squash = .2; P.vel.y = 0; P.ground = o; P.jumps = 0; if (!o.move) P.safe.set((o.min.x + o.max.x) / 2, o.max.y, (o.min.z + o.max.z) / 2).lerp(P.pos, o.max.x - o.min.x > 3 ? .85 : .3).setY(o.max.y); }
      } else if (P.vel.y > 0) { P.pos.y = o.min.y - TALL; P.vel.y = 0; }
    }
    if (P.pos.y < -7) respawn(P.safe);
    for (const mb of marbles) {
      const dx = P.pos.x - mb.mesh.position.x, dz = P.pos.z - mb.mesh.position.z;
      if (Math.hypot(dx, dz) < .85 && P.pos.y < 1) { const l = Math.hypot(dx, dz) || 1; P.vel.set(dx / l * 9, 6, dz / l * 9); P.pos.y += .05; P.ground = null; P.dash = 0; }
    }
    for (const b of buttons) if (b.visible && b.position.distanceTo(V(P.pos.x, P.pos.y + .8, P.pos.z)) < 1.05) { b.visible = false; P.got++; showHud(); sfx.coin(); }
    if (star.position.distanceTo(V(P.pos.x, P.pos.y + .9, P.pos.z)) < 1.6) {
      P.won = true; sfx.win(); P.wonAt = clock;
      msg.innerHTML = `<b>Yıldıza ulaştın!</b>${P.got} / ${buttons.length} düğme · ${Math.floor(P.time)} sn<br>Yeniden oynamak için dokun.`; msg.hidden = false;
    }
    P.step += Math.hypot(P.vel.x, P.vel.z) * dt;
  }
  input.jump = input.dash = false;
  // animasyon
  const run = Math.min(1, Math.hypot(P.vel.x, P.vel.z) / 6), sw = Math.sin(P.step * 3.4) * .9 * run, air = !P.ground && started;
  legs[0].rotation.x = air ? -.7 : sw; legs[1].rotation.x = air ? .35 : -sw;
  arms[0].rotation.x = air ? -2.2 : -sw; arms[1].rotation.x = air ? -2.2 : sw;
  tail.rotation.x = 1 + run * .5 + Math.sin(clock * 12) * .12 * run;
  P.squash = Math.max(0, P.squash - dt); const q = Math.sin(P.squash * 18) * .18; rig.scale.set(1 - q * .6, 1 + q, 1 - q * .6);
  rig.position.y = P.ground ? Math.abs(Math.cos(P.step * 3.4)) * .07 * run : 0;
  hero.position.copy(P.pos); hero.rotation.y = P.face;
  for (const mb of marbles) { const x = mb.x + Math.sin(clock * mb.v / mb.span * 2) * mb.span / 2; mb.mesh.rotation.z -= (x - mb.mesh.position.x) / .55; mb.mesh.position.x = x; }
  buttons.forEach((b, i) => b.rotation.y = Math.sin(clock * 1.4 + i) * 1.1);
  star.rotation.y = clock * 1.5; star.position.y = 9.3 + Math.sin(clock * 2) * .15;
  steam.forEach((m, i) => { const k = (clock * .25 + i / steam.length) % 1; m.position.set(8 + Math.sin(k * 7 + i) * .5 * k, 2.8 + k * 3.6, 4 + Math.cos(k * 5 + i * 2) * .4 * k); m.scale.setScalar(.5 + k * 1.6); m.material.opacity = .2 * Math.sin(k * Math.PI); });
  follow(dt);
}
// kamera: omuz üstü takip; araya nesne girerse yaklaşır
const look = V(-8, 1.4, 3);
let camDist = 9;
function follow(dt) {
  idle += dt;
  if (started && !P.won && P.aimed && idle > 2) {
    const d = Math.atan2(Math.sin(P.head + Math.PI - yaw), Math.cos(P.head + Math.PI - yaw)), most = dt * 3.2; // en çok ~180°/sn
    yaw += THREE.MathUtils.clamp(d * Math.min(1, dt * 3.5), -most, most);
  }
  arrow.position.set(P.pos.x + Math.sin(P.head) * 1.05, P.pos.y + .06, P.pos.z + Math.cos(P.head) * 1.05); arrow.rotation.y = P.head; arrow.visible = started && !P.won;
  look.lerp(V(P.pos.x, P.pos.y + 1.4, P.pos.z), Math.min(1, dt * 9));
  const dir = V(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
  let dist = 9;
  for (let d = 1.5; d < 9; d += .25) { const p = look.clone().addScaledVector(dir, d); if (solids.some(s => !s.push && s.max.y - s.min.y > .5 && p.x > s.min.x - .2 && p.x < s.max.x + .2 && p.y > s.min.y - .2 && p.y < s.max.y + .2 && p.z > s.min.z - .2 && p.z < s.max.z + .2) || p.z < -12) { dist = Math.max(2.5, d - .3); break; } }
  camDist += (dist - camDist) * Math.min(1, dt * (dist < camDist ? 12 : 3));
  camera.position.copy(look).addScaledVector(dir, camDist); camera.lookAt(look);
  sun.position.set(P.pos.x - 9, P.pos.y + 20, P.pos.z + 12); sun.target.position.copy(P.pos);
}
reset();
let last = performance.now();
renderer.setAnimationLoop(now => { const dt = Math.min(.1, (now - last) / 1000); last = now; if (document.hidden || window.G.manual) return; for (let left = dt; left > 1e-4; left -= 1 / 60) step(Math.min(1 / 60, left)); fx.pace(dt); fx.render(); });
// test kancası
const fx = post(renderer, scene, camera);
window.G = { toys, solids, camera, scene, P, axis, get walking() { return walking !== null; }, input, buttons, renderer, step, get liftX() { return lift.mesh.position.x; }, draw: () => fx.render(), setYaw: v => { yaw = v; idle = 0; }, get yaw() { return yaw; }, start, manual: false };
