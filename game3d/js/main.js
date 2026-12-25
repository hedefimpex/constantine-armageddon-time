// Masa Macerası: minik kahraman, dev çalışma masası. three.js; düğme ve müzik kutusu Sculta ile (models/), gerisi burada kodla.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import buttonGlb from "../models/button.glb";
import musicboxGlb from "../models/musicbox.glb";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.prepend(renderer.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color("#5b4436"); scene.fog = new THREE.Fog("#5b4436", 38, 95);
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
scene.environmentIntensity = .35;
const camera = new THREE.PerspectiveCamera(48, 1, .1, 200);
const resize = () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); };
addEventListener("resize", resize); resize();

scene.add(new THREE.HemisphereLight("#cfe0ff", "#6b4a30", .8));
const sun = new THREE.DirectionalLight("#ffe2b8", 2.4);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .03; sun.shadow.radius = 3;
Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 70 });
scene.add(sun, sun.target);

// ---------- dokular ve malzemeler ----------
let seed = 3; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function canvasTex(size, draw, rep = 1) {
  const c = document.createElement("canvas"); c.width = c.height = size; draw(c.getContext("2d"), size);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.anisotropy = 8; return t;
}
const grain = canvasTex(256, (g, s) => { g.fillStyle = "#808080"; g.fillRect(0, 0, s, s); for (let i = 0; i < 5000; i++) { const v = 60 + rnd() * 140 | 0; g.fillStyle = `rgba(${v},${v},${v},.5)`; g.beginPath(); g.arc(rnd() * s, rnd() * s, 1 + rnd() * 3, 0, 7); g.fill(); } }, 2);
grain.colorSpace = THREE.NoColorSpace;
const woodTex = (base, dark, rep) => canvasTex(512, (g, s) => {
  g.fillStyle = base; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 170; i++) { const y = rnd() * s; g.strokeStyle = dark; g.globalAlpha = .08 + rnd() * .22; g.lineWidth = 1 + rnd() * 4; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(s * .3, y + rnd() * 16 - 8, s * .7, y + rnd() * 16 - 8, s, y); g.stroke(); }
  g.globalAlpha = .5; g.fillStyle = dark; for (let k = 0; k < 4; k++) g.fillRect(0, k * s / 4, s, 2);
}, rep);
const clay = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: .82, bumpMap: grain, bumpScale: .8, ...extra });
const metal = color => new THREE.MeshStandardMaterial({ color, roughness: .28, metalness: .85 });

// ---------- sahne ve çarpışma ----------
const solids = []; // {min, max} eksen hizalı kutular; move() olanlar oyuncuyu taşır
const add = (mesh, x, y, z, parent = scene) => { mesh.position.set(x, y, z); mesh.castShadow = mesh.receiveShadow = true; parent.add(mesh); return mesh; };
const solid = (x, y, z, w, h, d, extra = {}) => { const s = { min: V(x - w / 2, y - h / 2, z - d / 2), max: V(x + w / 2, y + h / 2, z + d / 2), ...extra }; solids.push(s); return s; };
const rbox = (w, h, d, mat, r = .12) => new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), mat);
const cyl = (r, h, mat, seg = 32, r2 = r) => new THREE.Mesh(new THREE.CylinderGeometry(r2, r, h, seg), mat);
const ball = (r, mat) => new THREE.Mesh(new THREE.SphereGeometry(r, 24, 18), mat);
const block = (x, y, z, w, h, d, mat, r) => { add(rbox(w, h, d, mat, r), x, y, z); return solid(x, y, z, w, h, d); };

// Sculta modelleri: GLB'den yalnızca geometri alınır, malzeme oyundan (parça adına göre)
const model = (bytes, parent, mats) => new GLTFLoader().parse(bytes.slice().buffer, "", gltf => {
  for (const m of gltf.scene.children.slice()) { m.material = mats(m.name); m.castShadow = m.receiveShadow = true; parent.add(m); }
});

// masa, duvar, zemin
block(10, -.6, 0, 48, 1.2, 24, new THREE.MeshStandardMaterial({ map: woodTex("#a8713f", "#4a2a12", 2), roughness: .55 }), .3);
for (const [x, z] of [[-12, -10], [-12, 10], [32, -10], [32, 10]]) add(rbox(2, 17, 2, clay("#5a3518"), .4), x, -9.6, z);
add(new THREE.Mesh(new THREE.PlaneGeometry(160, 80), clay("#8a6650")), 10, 10, -12.6).castShadow = false;
add(new THREE.Mesh(new THREE.PlaneGeometry(160, 100), new THREE.MeshStandardMaterial({ map: woodTex("#6a4a34", "#2a170a", 8) })), 10, -18, 8).rotation.x = -Math.PI / 2;
add(rbox(9, 9, .3, clay("#d8b25a"), .1), -2, 9, -12.3); // pencere
add(new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshBasicMaterial({ color: "#bfe3ff" })), -2, 9, -12.1).castShadow = false;
for (const [w, h] of [[.3, 8], [8, .3]]) add(rbox(w, h, .2, clay("#d8b25a"), .05), -2, 9, -12);
// kesme matı ve kâğıtlar
add(rbox(9, .03, 7, clay("#2f6f5a"), .01), -7, .015, 3);
for (const [x, z, a] of [[9, 6, .3], [11, 7, -.2], [25, 5, .5]]) add(rbox(4, .03, 5.4, clay("#f1ead8"), .01), x, .02 + a * .01, z).rotation.y = a;

// kitap merdiveni
function book(x, y, z, w, h, d, color) {
  add(rbox(w, h * .22, d, clay(color), .06), x, y + h * .39, z); add(rbox(w, h * .22, d, clay(color), .06), x, y - h * .39, z);
  add(rbox(w - .25, h * .6, d - .25, clay("#f3e9d2"), .03), x + .06, y, z);
  add(rbox(.2, h, d, clay(color), .08), x - w / 2 + .1, y, z);
  return solid(x, y, z, w, h, d);
}
book(-1, .45, -2, 4.2, .9, 5, "#a23b3b");
book(2.6, .45, -2, 3.2, .9, 4.6, "#2f5f8f"); book(2.7, 1.35, -2, 2.9, .9, 4.2, "#d08a2c");
book(5.6, .45, -2, 3, .9, 4.4, "#57803a"); book(5.5, 1.35, -2, 2.8, .9, 4, "#6c4a8c"); book(5.6, 2.25, -2, 2.9, .9, 4.2, "#2c7c7c");

// cetvel köprü (kitaplardan küp kulesine)
const rulerTex = canvasTex(512, (g, s) => { g.fillStyle = "#e8c464"; g.fillRect(0, 0, s, s); g.fillStyle = "#4a3510"; for (let i = 0; i <= 40; i++) g.fillRect(i * s / 40, 0, 2, i % 5 ? 70 : 140); g.font = "bold 46px sans-serif"; for (let i = 1; i < 8; i++) g.fillText(i * 5, i * s / 8 - 24, 210); });
block(10.1, 2.58, -2, 6.4, .24, 1.3, new THREE.MeshStandardMaterial({ map: rulerTex, roughness: .4 }), .05);
// harfli küpler
function cube(x, y, z, s, color, letter) {
  const face = canvasTex(256, (g, n) => { g.fillStyle = color; g.fillRect(0, 0, n, n); g.strokeStyle = "#f7efd9"; g.lineWidth = 16; g.strokeRect(24, 24, n - 48, n - 48); g.fillStyle = "#f7efd9"; g.font = "bold 150px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(letter, n / 2, n / 2 + 8); });
  return block(x, y, z, s, s, s, new THREE.MeshStandardMaterial({ map: face, roughness: .7, bumpMap: grain, bumpScale: .5 }), .18);
}
cube(14.2, .9, -2, 1.8, "#c24a3a", "M"); cube(14.2, 1.8 + .45, -2, .9, "#3a7ac2", "A");
cube(16, .9, -2, 1.8, "#3a9a5a", "S"); cube(12.6, .45, 2.5, .9, "#c2913a", "A");

// silgi trambolin
const pad = { x: 19.5, z: -1 };
add(rbox(2.2, .5, 1.5, clay("#e8737f"), .15), pad.x, .25, pad.z); add(rbox(.9, .54, 1.54, clay("#3f66b0"), .1), pad.x + .72, .25, pad.z);
solid(pad.x, .25, pad.z, 2.2, .5, 1.5, { bounce: 19 });

// raflar
const shelfMat = new THREE.MeshStandardMaterial({ map: woodTex("#c08a52", "#5a3518", 1), roughness: .6 });
function shelf(x, y, w) {
  block(x, y - .25, -8.5, w, .5, 8, shelfMat, .12);
  for (const s of [-1, 1]) add(rbox(.35, .35, 7, metal("#4a4a52"), .08), x + s * (w / 2 - .8), y - 1.3, -9).rotation.x = -.28;
}
shelf(22, 5.6, 9); shelf(36, 6.8, 6);
block(20, 6.05, -10, 1.2, .9, 2.4, clay("#57803a"), .1);
// kibrit kutusu: raflar arasında gidip gelen platform
const lift = solid(28.5, 5.85, -7, 2.6, .5, 2.6);
const liftMesh = add(rbox(2.6, .5, 2.6, clay("#d8473a"), .1), 28.5, 5.85, -7);
add(rbox(1.8, .02, 1.8, clay("#f3e9d2"), .005), 0, .26, 0, liftMesh);
lift.move = t => { const k = .5 - .5 * Math.cos(t * .9); return V(28 + k * 3.6, 5.85 + k * .7, -7.5); };
lift.mesh = liftMesh;

// dev kupa (içinden buhar tüter)
const mugMat = new THREE.MeshPhysicalMaterial({ color: "#2e86a0", roughness: .18, clearcoat: 1 });
add(new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [1.5, 0], [1.65, .25], [1.68, 3], [1.56, 3.08], [1.44, 3], [1.4, .5], [0, .45]].map(p => new THREE.Vector2(...p)), 40), mugMat), 8, 0, 4);
add(new THREE.Mesh(new THREE.TorusGeometry(.8, .24, 14, 28, Math.PI), mugMat), 9.6, 1.6, 4).rotation.z = -Math.PI / 2;
add(cyl(1.42, .05, new THREE.MeshStandardMaterial({ color: "#4a2410", roughness: .15 })), 8, 2.6, 4);
solid(8, 1.55, 4, 2.9, 3.1, 2.9);
const steam = Array.from({ length: 14 }, () => { const m = ball(.3, new THREE.MeshBasicMaterial({ color: "#fff6ea", transparent: true, depthWrite: false })); scene.add(m); return m; });

// kalemlik ve kalemler
add(cyl(1.3, 2.6, clay("#6c4a8c")), -11, 1.3, -6); solid(-11, 1.3, -6, 2.3, 2.6, 2.3);
function pencil(len, color) {
  const g = new THREE.Group(), body = add(cyl(.22, len, clay(color), 6), 0, 0, 0, g);
  add(cyl(.22, .55, clay("#e2b27a"), 6, .05), 0, len / 2 + .27, 0, g); add(ball(.07, clay("#222")), 0, len / 2 + .54, 0, g);
  add(cyl(.23, .3, metal("#c8ccd2"), 16), 0, -len / 2 - .15, 0, g); add(cyl(.22, .3, clay("#e8737f"), 16), 0, -len / 2 - .45, 0, g); body.castShadow = true;
  scene.add(g); return g;
}
["#d8473a", "#f0b429", "#3a7ac2", "#57a05a", "#e8737f"].forEach((c, i) => { const p = pencil(3.4, c); p.position.set(-11 + (i - 2) * .36, 3.6, -6 + (i % 2) * .5 - .25); p.rotation.set((i % 2 - .5) * .3, 0, (i - 2) * -.14); });
for (const [x, z, c, a] of [[-4, 5, "#f0b429", .25], [23, 4.5, "#3a7ac2", -.4]]) { const p = pencil(5, c); p.position.set(x, .2, z); p.rotation.set(0, a, Math.PI / 2); }
solid(-4, .2, 5, 5, .4, .7); solid(23, .2, 4.5, 4.8, .4, 1.2);

// masa lambası
const lampMat = new THREE.MeshPhysicalMaterial({ color: "#e0a92a", roughness: .25, clearcoat: .8 });
add(cyl(1.8, .4, lampMat, 40, 1.5), 11, .2, -9); solid(11, .2, -9, 3, .4, 3);
add(cyl(.18, 7, metal("#d8d8de"), 16), 10.2, 3.8, -9).rotation.z = .2;
add(cyl(.18, 5, metal("#d8d8de"), 16), 7.9, 8.9, -8.4).rotation.z = 1.1;
const head = add(new THREE.Mesh(new THREE.ConeGeometry(1.8, 2, 32, 1, true), lampMat), 5.6, 9.6, -7.4); head.rotation.z = -.35; lampMat.side = THREE.DoubleSide;
add(ball(.55, new THREE.MeshBasicMaterial({ color: "#fff1c4" })), 5.4, 9, -7.4).castShadow = false;
const bulb = new THREE.PointLight("#ffd28a", 60, 22, 2); bulb.position.set(5.3, 8.4, -7); scene.add(bulb);

// yuvarlanan bilyeler (çarparsa geri iter)
const marbles = [[1, 2.5, 6, 2.4, "#4fc3f7"], [23, 3, 5, 3.1, "#ff7eb6"], [-3, 8, 7, 1.7, "#9ccc65"]].map(([x, z, span, v, c]) => ({
  x, z, span, v, mesh: add(ball(.55, new THREE.MeshPhysicalMaterial({ color: c, roughness: .05, clearcoat: 1, transmission: 0, metalness: .2 })), x, .55, z) }));
for (const m of marbles) add(new THREE.Mesh(new THREE.TorusGeometry(.33, .08, 8, 24), clay("#fff")), 0, 0, 0, m.mesh).castShadow = false;

// müzik kutusu (hedef) ve altın yıldız
const box = new THREE.Group(); box.position.set(36, 7.3, -8.5); scene.add(box);
const lacquer = new THREE.MeshPhysicalMaterial({ color: "#8e2f5a", roughness: .3, clearcoat: 1 }), brass = metal("#d9a93c");
const boxMats = { body: lacquer, lid: lacquer, trim: brass, crank: brass, mirror: new THREE.MeshStandardMaterial({ color: "#cfe6ff", metalness: .9, roughness: .08 }) };
model(musicboxGlb, box, name => boxMats[name]);
solid(36, 7.3, -8.5, 2.2, 1, 2.2); solid(36, 8.75, -9.7, 2.16, 2, .18); // gövde ve açık kapak
const starShape = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283, r = i % 2 ? .38 : .85; starShape[i ? "lineTo" : "moveTo"](Math.sin(a) * r, Math.cos(a) * r); }
const star = add(new THREE.Mesh(new THREE.ExtrudeGeometry(starShape, { depth: .2, bevelSize: .08, bevelThickness: .08 }), new THREE.MeshStandardMaterial({ color: "#ffd34d", metalness: .7, roughness: .25, emissive: "#6a4600" })), 36, 9.3, -8.5);

// toplanacak altın düğmeler
const gold = new THREE.MeshStandardMaterial({ color: "#ffcb45", metalness: .75, roughness: .25, emissive: "#5a3a00" });
const buttons = [[-6, .8, 1], [-1, 1.7, -1], [2.6, 2.6, -2], [5.6, 3.5, -2], [10, 3.5, -2], [14.2, 3.5, -2], [8, .8, 7.5], [19.5, 4.8, -1], [23, 6.4, -6], [20, 7.3, -10], [30, 7.3, -7.5], [34.5, 7.6, -8.5]].map(([x, y, z]) => {
  const g = new THREE.Group(), face = new THREE.Group(); face.rotation.x = Math.PI / 2; g.add(face);
  model(buttonGlb, face, () => gold);
  g.position.set(x, y, z); scene.add(g); return g;
});

// ---------- kahraman ----------
const hero = new THREE.Group(), rig = new THREE.Group(); scene.add(hero); hero.add(rig);
const M = { skin: clay("#e8ab7c"), shirt: clay("#23807f"), jeans: clay("#34528a"), cap: clay("#b23a34"), scarf: clay("#f0852c"), pack: clay("#8a6036"), hair: clay("#4a2f1c"), shoe: clay("#54291f"), eye: new THREE.MeshStandardMaterial({ color: "#14141a", roughness: .15 }) };
const part = (geo, mat, x, y, z, p = rig) => add(new THREE.Mesh(geo, mat), x, y, z, p);
const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 6, 14), sph = r => new THREE.SphereGeometry(r, 24, 18);
part(cap(.27, .22), M.shirt, 0, .78, 0);
const legs = [-1, 1].map(s => { const g = new THREE.Group(); g.position.set(s * .15, .55, 0); rig.add(g); part(cap(.12, .24), M.jeans, 0, -.22, 0, g); part(sph(.14), M.shoe, 0, -.43, .05, g).scale.set(1, .75, 1.35); return g; });
const arms = [-1, 1].map(s => { const g = new THREE.Group(); g.position.set(s * .33, .95, 0); g.rotation.z = s * .25; rig.add(g); part(cap(.085, .24), M.shirt, 0, -.2, 0, g); part(sph(.09), M.skin, 0, -.42, 0, g); return g; });
part(sph(.34), M.skin, 0, 1.38, 0);
part(sph(.35), M.hair, 0, 1.43, -.07).scale.set(1, .92, 1);
part(new THREE.SphereGeometry(.365, 24, 12, 0, 6.283, 0, 1.35), M.cap, 0, 1.47, -.01);
part(sph(.2), M.cap, 0, 1.57, .32).scale.set(1.1, .22, 1);
for (const s of [-1, 1]) part(sph(.048), M.eye, s * .12, 1.4, .31);
part(sph(.055), M.skin, 0, 1.3, .34);
part(new THREE.TorusGeometry(.23, .085, 10, 24), M.scarf, 0, 1.08, 0).rotation.x = Math.PI / 2;
const tail = part(cap(.07, .42), M.scarf, -.12, 1.02, -.36);
part(new RoundedBoxGeometry(.42, .5, .24, 3, .1), M.pack, 0, .8, -.33);

// ---------- giriş ----------
const axis = { x: 0, y: 0, id: null }, keys = {}, input = { jump: false, dash: false };
const stick = document.getElementById("stick"), knob = document.getElementById("knob"), msg = document.getElementById("msg"), hud = document.getElementById("hud");
function steer(e) {
  const r = stick.getBoundingClientRect(), R = r.width * .34; let dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2;
  const len = Math.hypot(dx, dy), k = len > R ? R / len : 1; dx *= k; dy *= k; knob.style.transform = `translate(${dx}px,${dy}px)`;
  const m = Math.hypot(dx, dy) / R, g = m > .16 ? (m - .16) / .84 / m : 0; axis.x = dx / R * g; axis.y = dy / R * g;
}
const release = () => { axis.x = axis.y = 0; axis.id = null; knob.style.transform = ""; };
stick.addEventListener("pointerdown", e => { if (axis.id !== null) return; axis.id = e.pointerId; stick.setPointerCapture(e.pointerId); steer(e); });
stick.addEventListener("pointermove", e => { if (e.pointerId === axis.id) steer(e); });
for (const t of ["pointerup", "pointercancel", "lostpointercapture"]) stick.addEventListener(t, e => { if (e.pointerId === axis.id) release(); });
for (const n of ["jump", "dash"]) {
  const b = document.getElementById(n);
  b.addEventListener("pointerdown", e => { b.setPointerCapture(e.pointerId); input[n] = true; b.classList.add("on"); });
  for (const t of ["pointerup", "pointercancel", "lostpointercapture"]) b.addEventListener(t, () => b.classList.remove("on"));
}
// ekranın boş yerini sürükle: kamerayı döndür
let yaw = -.35, pitch = .42, drag = null, idle = 9;
renderer.domElement.addEventListener("pointerdown", e => { drag = { id: e.pointerId, x: e.clientX, y: e.clientY }; renderer.domElement.setPointerCapture(e.pointerId); });
renderer.domElement.addEventListener("pointermove", e => { if (drag?.id !== e.pointerId) return; yaw -= (e.clientX - drag.x) * .006; pitch = Math.max(.08, Math.min(1.1, pitch + (e.clientY - drag.y) * .004)); drag.x = e.clientX; drag.y = e.clientY; idle = 0; });
for (const t of ["pointerup", "pointercancel"]) renderer.domElement.addEventListener(t, () => drag = null);
addEventListener("contextmenu", e => e.preventDefault());
addEventListener("keydown", e => { if (e.repeat) return; keys[e.key] = true; if (e.key === " ") input.jump = true; if (e.key === "z") input.dash = true; start(); });
addEventListener("keyup", e => keys[e.key] = false);
addEventListener("blur", () => { release(); for (const k in keys) keys[k] = false; });
addEventListener("pointerdown", () => start(), true);

// ---------- oyun ----------
const P = { pos: V(), vel: V(), face: Math.PI / 2, ground: null, jumps: 0, dash: 0, dashCool: 0, safe: V(), got: 0, won: false, time: 0, step: 0, squash: 0 };
let started = false, clock = 0;
const RAD = .34, TALL = 1.7;
function respawn(p) { P.pos.copy(p); P.vel.set(0, 0, 0); P.ground = null; P.dash = 0; }
function reset() {
  Object.assign(P, { got: 0, won: false, time: 0 }); P.safe.set(-8.5, .05, 3); respawn(P.safe); buttons.forEach(b => b.visible = true); yaw = -.35; showHud();
}
const showHud = () => hud.textContent = `● ${P.got} / ${buttons.length}  ·  Yıldıza ulaş`;
msg.innerHTML = `<b>Masa Macerası</b>Dev çalışma masasında altın düğmeleri topla, en yüksek raftaki yıldıza ulaş.<br>Sol kolla yürü, ekranı sürükleyip kamerayı çevir.<br>ZIPLA'ya havada tekrar basarsan çift zıplarsın. Silgi seni fırlatır.<br><br>Başlamak için dokun.`;
function start() { if (P.won && P.time > 0) { if (clock - P.wonAt < 1.5) return; reset(); } started = true; msg.hidden = true; }
const hit = s => P.pos.x + RAD > s.min.x && P.pos.x - RAD < s.max.x && P.pos.z + RAD > s.min.z && P.pos.z - RAD < s.max.z && P.pos.y + TALL > s.min.y && P.pos.y < s.max.y;
function slide(k, d) {
  P.pos[k] += d;
  for (const s of solids) if (hit(s)) {
    const up = s.max.y - P.pos.y;
    if (up < .3 && P.ground) { P.pos.y = s.max.y; continue; } // küçük basamak
    if (s.bounce && up <= .55) { P.pos.y = s.max.y; P.vel.y = s.bounce; P.jumps = 1; P.squash = .25; P.ground = null; continue; } // silgiye yandan çarpınca da fırlat
    P.pos[k] = d > 0 ? s.min[k] - RAD - 1e-3 : s.max[k] + RAD + 1e-3;
  }
}
function step(dt) {
  clock += dt;
  // hareketli platform: üstündeki oyuncuyu taşır
  const to = lift.move(clock), from = lift.min.clone().add(lift.max).multiplyScalar(.5), d = to.clone().sub(from);
  lift.min.add(d); lift.max.add(d); lift.mesh.position.copy(to);
  if (P.ground === lift) P.pos.add(d);
  if (started && !P.won) {
    P.time += dt;
    let ix = axis.x + (keys.ArrowRight || keys.d ? 1 : 0) - (keys.ArrowLeft || keys.a ? 1 : 0), iy = axis.y + (keys.ArrowDown || keys.s ? 1 : 0) - (keys.ArrowUp || keys.w ? 1 : 0);
    const m = Math.hypot(ix, iy); if (m > 1) { ix /= m; iy /= m; }
    const c = Math.cos(yaw), s = Math.sin(yaw), wx = ix * c + iy * s, wz = -ix * s + iy * c; // kameraya göre yön
    P.dash -= dt; P.dashCool -= dt;
    if (input.dash && P.dashCool <= 0) { P.dash = .18; P.dashCool = .7; }
    if (P.dash > 0) { P.vel.x = Math.sin(P.face) * 17; P.vel.z = Math.cos(P.face) * 17; P.vel.y = 0; }
    else {
      const k = Math.min(1, dt * (P.ground ? 14 : 6));
      P.vel.x += (wx * 6.2 - P.vel.x) * k; P.vel.z += (wz * 6.2 - P.vel.z) * k;
      P.vel.y -= 24 * dt;
    }
    if (input.jump && (P.ground || P.jumps < 2)) { if (!P.ground && P.jumps === 0) P.jumps = 1; P.jumps++; P.vel.y = P.jumps > 1 ? 8.2 : 9.2; P.ground = null; P.squash = .18; }
    if (m > .05) { const want = Math.atan2(wx, wz); P.face += Math.atan2(Math.sin(want - P.face), Math.cos(want - P.face)) * Math.min(1, dt * 14); }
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
    for (const b of buttons) if (b.visible && b.position.distanceTo(V(P.pos.x, P.pos.y + .8, P.pos.z)) < 1.05) { b.visible = false; P.got++; showHud(); }
    if (star.position.distanceTo(V(P.pos.x, P.pos.y + .9, P.pos.z)) < 1.6) {
      P.won = true; P.wonAt = clock;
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
  buttons.forEach((b, i) => b.rotation.y = clock * 2 + i);
  star.rotation.y = clock * 1.5; star.position.y = 9.3 + Math.sin(clock * 2) * .15;
  steam.forEach((m, i) => { const k = (clock * .25 + i / steam.length) % 1; m.position.set(8 + Math.sin(k * 7 + i) * .5 * k, 2.8 + k * 3.6, 4 + Math.cos(k * 5 + i * 2) * .4 * k); m.scale.setScalar(.5 + k * 1.8); m.material.opacity = .16 * Math.sin(k * Math.PI); });
  follow(dt);
}
// kamera: omuz üstü takip; araya nesne girerse yaklaşır
const look = V(-8, 1.4, 3);
function follow(dt) {
  idle += dt;
  if (idle > 2.5 && started && Math.hypot(P.vel.x, P.vel.z) > 2) { const behind = P.face + Math.PI, d = Math.atan2(Math.sin(behind - yaw), Math.cos(behind - yaw)); if (Math.abs(d) < 2) yaw += d * Math.min(1, dt * .5); }
  look.lerp(V(P.pos.x, P.pos.y + 1.4, P.pos.z), Math.min(1, dt * 9));
  const dir = V(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
  let dist = 9;
  for (let d = 1.5; d < 9; d += .25) { const p = look.clone().addScaledVector(dir, d); if (solids.some(s => p.x > s.min.x - .2 && p.x < s.max.x + .2 && p.y > s.min.y - .2 && p.y < s.max.y + .2 && p.z > s.min.z - .2 && p.z < s.max.z + .2) || p.z < -12) { dist = Math.max(2.5, d - .3); break; } }
  camera.position.copy(look).addScaledVector(dir, dist); camera.lookAt(look);
  sun.position.set(P.pos.x - 9, P.pos.y + 20, P.pos.z + 12); sun.target.position.copy(P.pos);
}
reset();
let last = performance.now();
renderer.setAnimationLoop(now => { const dt = Math.min(.1, (now - last) / 1000); last = now; if (document.hidden || window.G.manual) return; for (let left = dt; left > 1e-4; left -= 1 / 60) step(Math.min(1 / 60, left)); renderer.render(scene, camera); });
// test kancası
window.G = { P, axis, input, buttons, renderer, step, get liftX() { return lift.mesh.position.x; }, draw: () => renderer.render(scene, camera), setYaw: v => { yaw = v; idle = 0; }, start, manual: false };
