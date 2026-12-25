"use strict";
// Çam Ormanı: kil dokulu, yumuşak 3B üslup. Görseller art/render_pine.py ile üretilir.
const Pine = (() => {
  const img = n => Object.assign(new Image(), { src: `img/p_${n}.webp` });
  const stump = img("stump"), cone = img("cone"), bird = img("bird");
  const layer = (n, f, s, y = 0) => ({ img: img(n), f, s, y, r0: 0 });
  const far = layer("far", .1, 1 / 3.5), mid = layer("mid", .3, .25), near = layer("near", .6, .25),
        ground = layer("ground", 1, .2, 162), front = layer("front", 1.5, 1 / 3, 26); // aşağıda dursun, karakteri kapatmasın
  const all = [far, mid, near, ground, front];
  const images = [...all.map(l => l.img), stump, cone, bird];
  const ready = () => { for (const l of all) l.r1 = l.img.height; };
  const wrap = (v, span) => ((v % span) + span) % span;

  function fog(ctx, W, t, scroll, y, alpha) {
    for (let i = 0; i < 5; i++) {
      const x = wrap(i * 151 - scroll + t * (6 + i), W + 260) - 130;
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 90);
      g.addColorStop(0, `rgba(205,222,140,${alpha})`); g.addColorStop(1, "rgba(205,222,140,0)");
      ctx.save(); ctx.translate(x, y + Math.sin(t * .4 + i) * 6); ctx.scale(1.7, .3);
      ctx.fillStyle = g; ctx.fillRect(-90, -90, 180, 180); ctx.restore();
    }
  }
  function drawBird(ctx, x, y, frame, w) { ctx.drawImage(bird, frame * 280, 0, 280, 224, x - w / 2, y - w * .4, w, w * .8); }

  function background(ctx, W, t, cam, zoomed, tile, top) {
    const g = ctx.createLinearGradient(0, top, 0, 216);
    g.addColorStop(0, "#4a662a"); g.addColorStop(.55, "#b9cf7c"); g.addColorStop(1, "#8ca550");
    ctx.fillStyle = g; ctx.fillRect(0, top, W, 216 - top);
    const l = ctx.createRadialGradient(W * .5, 95, 0, W * .5, 95, W * .55);
    l.addColorStop(0, "rgba(238,248,180,.35)"); l.addColorStop(1, "rgba(238,248,180,0)");
    ctx.fillStyle = l; ctx.fillRect(0, top, W, 216 - top);
    zoomed(far.f, () => tile(far, cam * far.f));
    ctx.globalAlpha = .55; // uzaktan süzülen kuşlar
    for (let i = 0; i < 3; i++) drawBird(ctx, W + 30 - wrap(t * (14 + i * 4) + cam * .15 + i * 190, W + 60), 34 + i * 17 + Math.sin(t * 2 + i) * 4, Math.floor(t * 6 + i) & 1, 15 - i * 2);
    ctx.globalAlpha = 1;
    fog(ctx, W, t, cam * .2, 150, .28);
    zoomed(mid.f, () => tile(mid, cam * mid.f));
    fog(ctx, W, t, cam * .45, 162, .2);
    zoomed(near.f, () => tile(near, cam * near.f));
  }

  function foreground(ctx, W, t, cam, zoomed, tile) {
    ctx.save(); // süzülen polenler
    for (let i = 0; i < 22; i++) {
      const x = wrap(i * 137.5 + t * (5 + i % 4) - cam * (.7 + i % 3 * .2), W + 20) - 10, y = 30 + (i * 47) % 165 + Math.sin(t * .8 + i) * 8;
      const r = .7 + i % 3 * .4;
      ctx.fillStyle = `rgba(244,250,190,${.35 + .3 * Math.sin(t * 2 + i * 3)})`; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    }
    ctx.restore();
    zoomed(front.f, () => tile(front, cam * front.f));
  }

  function drawStump(ctx, x, y) { ctx.drawImage(stump, x - 24, y - 32, 48, 36); }
  function drawCone(ctx, x, y, t, i) {
    const cy = y - 9 + Math.sin(t * 3.5 + i.x) * 2, g = ctx.createRadialGradient(x, cy, 0, x, cy, 15);
    g.addColorStop(0, "#fff3a8aa"); g.addColorStop(1, "#fff3a800");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, cy, 15, 0, 7); ctx.fill();
    ctx.drawImage(cone, x - 9.5, cy - 9.5, 19, 19);
  }
  const drawFlyer = (ctx, x, y, t, i) => drawBird(ctx, x, y - 8 + Math.sin(t * 5 + i.x) * 1.5, Math.floor(t * 8 + i.x) & 1, 32);

  return { images, ready, ground, background, foreground, drawStump, drawCone, drawFlyer };
})();
