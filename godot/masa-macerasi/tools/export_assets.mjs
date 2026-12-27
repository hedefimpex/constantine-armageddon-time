// three.js sürümündeki (game3d/js/materials.js) kodla çizilen dokuları ve malzeme ayarlarını Godot'ya aktarır.
// Çalıştır: cd game3d && npm install && node ../godot/masa-macerasi/tools/export_assets.mjs
import { createRequire } from "node:module";
import { writeFileSync, mkdirSync, copyFileSync, readdirSync } from "node:fs";
const root = new URL("../../../", import.meta.url).pathname, out = new URL("../assets/", import.meta.url).pathname;
const req = createRequire(root + "game3d/package.json"), esbuild = req("esbuild");
let playwright; try { playwright = req("playwright"); } catch { playwright = createRequire("/opt/node22/lib/node_modules/")("playwright"); }
const entry = `
import * as THREE from "three";
import { materials, label, skyTex, puffTex } from "./js/materials.js";
const M = materials(null), png = {}, seen = new Map();
const save = (tex, name) => { if (!tex) return null; if (!seen.has(tex.source)) { seen.set(tex.source, name); png[name] = tex.image.toDataURL("image/png"); } return seen.get(tex.source); };
const list = {};
for (const [k, m] of Object.entries(M)) list[k] = {
  color: "#" + m.color.getHexString(), rough: m.roughness ?? 1, metal: m.metalness ?? 0,
  coat: m.clearcoat ?? 0, coatRough: m.clearcoatRoughness ?? 0,
  emit: m.emissive ? "#" + m.emissive.getHexString() : "#000000", emitPower: m.emissive ? m.emissiveIntensity : 0,
  map: save(m.map, k + "_c"), normal: save(m.normalMap, k + "_n"), depth: m.normalScale?.x ?? 0,
  repeat: m.map?.repeat.x ?? m.normalMap?.repeat.x ?? 1,
  double: m.side === THREE.DoubleSide, unshaded: !!m.isMeshBasicMaterial,
};
for (let i = 0; i <= 8; i++) save(label(.3, .24, String(i)).map, "label_" + i);
save(label(1.45, .46, "KİBRİT", { color: "#3a1c10" }).map, "label_kibrit");
save(skyTex(), "sky"); save(puffTex(), "puff");
window.OUT = { list, png };
`;
const js = (await esbuild.build({ stdin: { contents: entry, resolveDir: root + "game3d" }, bundle: true, format: "iife", write: false })).outputFiles[0].text;
const browser = await playwright.chromium.launch(), page = await browser.newPage();
await page.setContent("<body></body>"); await page.addScriptTag({ content: js });
const { list, png } = await page.evaluate(() => window.OUT);
await browser.close();
mkdirSync(out + "textures", { recursive: true }); mkdirSync(out + "models", { recursive: true });
for (const [n, url] of Object.entries(png)) writeFileSync(out + "textures/" + n + ".png", Buffer.from(url.split(",")[1], "base64"));
writeFileSync(out + "materials.json", JSON.stringify(list, null, 1));
for (const f of readdirSync(root + "game3d/models/out")) if (f.endsWith(".glb")) copyFileSync(root + "game3d/models/out/" + f, out + "models/" + f);
console.log(Object.keys(list).length, "malzeme,", Object.keys(png).length, "doku");
