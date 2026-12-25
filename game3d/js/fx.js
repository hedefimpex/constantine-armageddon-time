// Akşam atmosferi: ışıklar, ışık huzmeleri, toz, parıltı ve renk düzeni.
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";

export function mood(scene, model, MAT) {
  // lamba: gölge veren spot + sıcak nokta ışık
  const spot = new THREE.SpotLight("#ffc36b", 200, 34, .72, .55, 2);
  spot.position.set(5.3, 8.6, -7); spot.target.position.set(4, 0, 0);
  spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.bias = -.0005; spot.shadow.normalBias = .03;
  const glow = new THREE.PointLight("#ffb35c", 12, 16, 2); glow.position.set(5.3, 8.2, -6.8);
  const candle = new THREE.PointLight("#ff9436", 10, 12, 2); candle.position.set(-12, 2.7, -2);
  const fill = new THREE.PointLight("#4f7dff", 190, 34, 2); fill.position.set(30, 8, 6);
  const rose = new THREE.PointLight("#ff5f9e", 45, 18, 2); rose.position.set(36, 10, -6);
  scene.add(spot, spot.target, glow, candle, fill, rose);
  const bulbOn = MAT.bulb.emissiveIntensity = 3;

  // ip ışıklar (duvar boyunca sarkar)
  const colors = ["#ffcf6a", "#ff6f61", "#6ad1ff", "#9dff8a", "#ff8ad4"].map(c => new THREE.MeshStandardMaterial({ color: "#222", emissive: c, emissiveIntensity: 3 }));
  const sag = x => 3.9 - Math.abs(Math.sin((x + 14) / 8 * Math.PI)) * .9, wire = [];
  for (let x = -14, i = 0; x <= 40; x += 1.15, i++) { model("bulb", x, sag(x), -12.3, undefined, { glow: colors[i % 5] }); }
  for (let x = -14; x <= 40; x += .5) wire.push(new THREE.Vector3(x, sag(x) + .25, -12.35));
  scene.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(wire), 220, .035, 5), new THREE.MeshStandardMaterial({ color: "#1c140e" })));

  // pencereden süzülen ışık
  const beam = document.createElement("canvas"); beam.width = 64; beam.height = 256;
  const g = beam.getContext("2d"), down = g.createLinearGradient(0, 0, 0, 256);
  down.addColorStop(0, "rgba(255,190,120,.55)"); down.addColorStop(1, "rgba(255,190,120,0)"); g.fillStyle = down; g.fillRect(0, 0, 64, 256);
  g.globalCompositeOperation = "destination-in"; const side = g.createLinearGradient(0, 0, 64, 0); side.addColorStop(0, "#0000"); side.addColorStop(.5, "#000f"); side.addColorStop(1, "#0000"); g.fillStyle = side; g.fillRect(0, 0, 64, 256);
  const shaft = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(beam), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, opacity: .11, fog: false });
  for (const [dx, w, lean] of [[-2.2, 2.4, -.12], [.4, 1.5, 0], [2.6, 2, .1]]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 17), shaft);
    m.position.set(-2 + dx + 2.4, 5, -6.6); m.rotation.set(-.78, 0, lean + .28); scene.add(m);
  }

  // havada toz
  const n = 320, pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) pos.set([-13 + (i * 7.919) % 50, .4 + (i * 3.137) % 10, -11 + (i * 5.393) % 21], i * 3);
  const dg = new THREE.BufferGeometry(); dg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: "#ffd9a0", size: .045, transparent: true, opacity: .55, blending: THREE.AdditiveBlending, depthWrite: false }));
  scene.add(dust);

  return {
    candle,
    lamp(on) { spot.intensity = on ? 200 : 0; glow.intensity = on ? 12 : 0; MAT.bulb.emissiveIntensity = on ? bulbOn : .15; },
    update(t) { dust.position.set(Math.sin(t * .13) * .8, Math.sin(t * .21) * .4, Math.cos(t * .17) * .5); colors.forEach((m, i) => m.emissiveIntensity = 2.6 + Math.sin(t * 2.2 + i * 1.3) * .9); },
  };
}

// renk düzeni: kontrast, doygunluk, gölgede mavi / ışıkta turuncu, kenar karartma, hafif minyatür bulanıklığı
const GRADE = {
  uniforms: { tDiffuse: { value: null }, texel: { value: new THREE.Vector2() } },
  vertexShader: "varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 texel; varying vec2 v;
    void main() {
      float blur = smoothstep(.2, .5, abs(v.y - .47)) * 3.2;
      vec3 c = texture2D(tDiffuse, v).rgb;
      if (blur > .05) {
        for (int i = 0; i < 8; i++) { float a = float(i) * .785398; c += texture2D(tDiffuse, v + vec2(cos(a), sin(a)) * texel * blur * (mod(float(i), 2.) + 1.)).rgb; }
        c /= 9.;
      }
      float l = dot(c, vec3(.299, .587, .114));
      c = mix(vec3(l), c, 1.14);
      c += mix(vec3(-.018, .0, .045), vec3(.035, .012, -.03), smoothstep(.1, .75, l));
      c = mix(c, c * c * (3. - 2. * c), .55);
      c *= 1. - .42 * smoothstep(.28, .9, length((v - .5) * vec2(1.15, 1.)));
      gl_FragColor = vec4(c, 1.);
    }`,
};

export function post(renderer, scene, camera) {
  const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
  const composer = new EffectComposer(renderer, target);
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .34, .45, 1.05), grade = new ShaderPass(GRADE);
  composer.addPass(new RenderPass(scene, camera)); composer.addPass(bloom); composer.addPass(new OutputPass()); composer.addPass(grade);
  let ratio = Math.min(devicePixelRatio, 1.6), slow = 0, level = 0;
  const resize = () => {
    renderer.setPixelRatio(ratio); renderer.setSize(innerWidth, innerHeight); composer.setPixelRatio(ratio); composer.setSize(innerWidth, innerHeight);
    bloom.setSize(innerWidth * ratio / 2, innerHeight * ratio / 2); grade.uniforms.texel.value.set(1 / (innerWidth * ratio), 1 / (innerHeight * ratio));
  };
  resize(); addEventListener("resize", resize);
  return {
    render: () => composer.render(),
    // kare hızı düşerse önce çözünürlük, sonra parıltı kısılır
    pace(dt) {
      slow = dt > 1 / 40 ? slow + dt : Math.max(0, slow - dt);
      if (slow > 3 && level < 2) { slow = 0; level++; if (level === 1) ratio = Math.min(ratio, 1.15); else bloom.enabled = false; resize(); }
    },
  };
}
