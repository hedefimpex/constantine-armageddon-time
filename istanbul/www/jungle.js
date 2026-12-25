"use strict";
// Orman atmosferi: hareketli paralaks. Görseller art/render_jungle.py ile üretilir.
const Jungle = (() => {
  const img = n => Object.assign(new Image(), { src: `img/j_${n}.webp` });
  const TALL = 216 - 440; // uzun katmanların üst kenarı (dünya y)
  const vine = img("vine"), trapImg = img("trap");
  const layer = (n, f, s, y = 0) => ({ img: img(n), f, s, y, r0: 0 });
  const far = layer("far", .08, 1 / 3, TALL), mid = layer("mid", .25, 1 / 3, TALL), near = layer("near", .55, .25),
        ground = layer("ground", 1, .2, 162), front = layer("front", 1.6, 1 / 3, TALL);
  const all = [far, mid, near, ground, front];
  const images = [...all.map(l => l.img), vine, trapImg];
  const ready = () => { for (const l of all) l.r1 = l.img.height; };
  const hash = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

  // Sarmaşık dilimlenerek çizilir: uca doğru artan salınım. (x, top): asıldığı nokta.
  function swing(ctx, x, top, len, width, t, phase, amp) {
    const N = 14, sh = vine.height / N, dh = len / N;
    for (let i = 0; i < N; i++) {
      const k = (i + .5) / N, dx = Math.sin(t * 1.4 + phase + k * 2.2) * amp * k * k;
      ctx.drawImage(vine, 0, i * sh, vine.width, sh, x - width / 2 + dx, top + i * dh, width, dh + .6);
    }
  }
  // Dünya boyunca tekrar eden, yalnızca görünürken çizilen sarmaşıklar.
  function vines(ctx, W, t, scroll, gap, minLen, maxLen, width, amp, top) {
    for (let k = Math.floor((scroll - 60) / gap); k * gap < scroll + W + 60; k++) {
      const len = minLen + hash(k) * (maxLen - minLen);
      swing(ctx, k * gap + hash(k + 9) * gap * .6 - scroll, top, len, width, t, hash(k + 3) * 6, amp);
    }
  }

  function background(ctx, W, t, cam, zoomed, tile, top) { // top: ekranın üst kenarı (dünya y)
    const g = ctx.createLinearGradient(0, top, 0, 170);
    g.addColorStop(0, "#08262e"); g.addColorStop(.45, "#2f6f69"); g.addColorStop(1, "#a9dcb4");
    ctx.fillStyle = g; ctx.fillRect(0, top, W, 216 - top);
    zoomed(far.f, () => tile(far, cam * far.f));
    // ağaçların arasından süzülen, yavaşça kayan ışık huzmeleri
    ctx.save(); ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 5; i++) {
      const x = ((i * 130 - cam * .12) % (W + 160) + W + 160) % (W + 160) - 80 + Math.sin(t * .3 + i) * 12;
      const a = .05 + .04 * Math.sin(t * .8 + i * 2), ray = ctx.createLinearGradient(0, top, 0, 180);
      ray.addColorStop(0, `rgba(220,255,200,${a * 1.8})`); ray.addColorStop(1, "rgba(220,255,200,0)");
      ctx.fillStyle = ray; ctx.beginPath(); ctx.moveTo(x + 60, top); ctx.lineTo(x + 82 + i * 4, top); ctx.lineTo(x - 26 + i * 4, 180); ctx.lineTo(x - 72, 180); ctx.fill();
    }
    ctx.restore();
    zoomed(mid.f, () => tile(mid, cam * mid.f));
    zoomed(.4, () => vines(ctx, W, t, cam * .4, 120, 130, 300, 26, 9, top - 12));
    fog(ctx, W, t, cam * .45, 140, .16);
    zoomed(near.f, () => tile(near, cam * near.f));
  }

  function fog(ctx, W, t, scroll, y, alpha) {
    for (let i = 0; i < 6; i++) {
      const span = W + 260, x = ((i * 137 - scroll + t * (7 + i)) % span + span) % span - 130;
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 90);
      g.addColorStop(0, `rgba(190,240,215,${alpha})`); g.addColorStop(1, "rgba(190,240,215,0)");
      ctx.save(); ctx.translate(x, y + Math.sin(t * .5 + i) * 8); ctx.scale(1.6, .28);
      ctx.fillStyle = g; ctx.fillRect(-90, -90, 180, 180); ctx.restore();
    }
  }

  function foreground(ctx, W, t, cam, zoomed, tile, top) {
    // düşen yapraklar
    for (let i = 0; i < 16; i++) {
      const span = W + 40, x = ((hash(i) * span - cam * (.6 + hash(i + 1)) + Math.sin(t * 1.3 + i) * 14) % span + span) % span - 20;
      const y = (hash(i + 5) * (230 - top) + t * (12 + hash(i + 2) * 18)) % (230 - top) + top - 10;
      ctx.save(); ctx.translate(x, y); ctx.rotate(t * (1 + hash(i)) + i); ctx.fillStyle = i % 3 ? "#8fbf3a" : "#d5a32c";
      ctx.beginPath(); ctx.ellipse(0, 0, 3.2, 1.3 * Math.abs(Math.cos(t * 2 + i)) + .3, 0, 0, 7); ctx.fill(); ctx.restore();
    }
    // ateş böcekleri
    ctx.save(); ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 28; i++) {
      const span = W + 30, x = ((hash(i + 40) * span - cam * .8 + Math.sin(t * .7 + i * 3) * 22) % span + span) % span - 15;
      const y = top + 60 + hash(i + 50) * (130 - top) + Math.cos(t * .9 + i) * 12, a = .5 + .5 * Math.sin(t * 3 + i * 5);
      ctx.fillStyle = `rgba(190,255,90,${a * .22})`; ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill();
      ctx.fillStyle = `rgba(240,255,170,${a})`; ctx.beginPath(); ctx.arc(x, y, .9, 0, 7); ctx.fill();
    }
    ctx.restore();
    zoomed(1.25, () => vines(ctx, W, t * 1.2, cam * 1.25, 210, 60, 150, 17, 8, top - 10));
    zoomed(front.f, () => tile(front, cam * front.f));
  }

  const frame = open => Math.max(0, Math.min(5, Math.round(open * 5)));
  function drawTrap(ctx, x, y, t, i, heroDx) {
    const near = Math.abs(heroDx) < 75; // yaklaşınca hızla kapanıp açılır
    const open = near ? Math.abs(Math.sin(t * 7 + i.x)) : .72 + .28 * Math.sin(t * 2 + i.x);
    ctx.save(); ctx.translate(x, y + 2);
    if (heroDx < 0) ctx.scale(-1, 1); // ağzı hep karaktere döner
    ctx.rotate(Math.sin(t * 2.2 + i.x) * .05 - (near ? .1 * (1 - open) : 0));
    ctx.drawImage(trapImg, frame(open) * 300, 0, 300, 320, -33, -68, 66, 70.4); // insan boyuna yakın dev kapan
    ctx.restore();
  }
  // Tavandan sarkan kapan: altından eğilerek geçilir.
  function drawHanging(ctx, x, y, t, i, top) {
    const k = .155, sway = Math.sin(t * 1.6 + i.x) * 2.5, cx = x + sway, cy = y - 8;
    const sx = cx + 105 * k, sy = cy - 118 * k;
    swing(ctx, sx - sway * .5, top - 14, sy + 18 - top, 15, t, i.x, sway);
    ctx.save(); ctx.translate(cx, cy); ctx.scale(1, -1);
    ctx.drawImage(trapImg, frame(.55 + .45 * Math.sin(t * 3 + i.x)) * 300, 0, 300, 236, -130 * k, -115 * k, 300 * k, 236 * k);
    ctx.restore();
  }
  function drawSpore(ctx, x, y, t, i) {
    const cy = y - 8 + Math.sin(t * 3 + i.x) * 2.5, g = ctx.createRadialGradient(x, cy, 0, x, cy, 16);
    g.addColorStop(0, "#f4ffdd"); g.addColorStop(.22, "#8dffd9cc"); g.addColorStop(1, "#2fd8c000");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, cy, 16, 0, 7); ctx.fill();
    ctx.fillStyle = "#e9ffc8";
    for (let k = 0; k < 4; k++) { const a = t * 2.4 + k * 1.57 + i.x; ctx.beginPath(); ctx.arc(x + Math.cos(a) * 9, cy + Math.sin(a) * 5, 1.1, 0, 7); ctx.fill(); }
  }

  return { images, ready, ground, background, foreground, drawTrap, drawHanging, drawSpore };
})();
