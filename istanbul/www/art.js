"use strict";
// Özgün vektör boyama çizimleri. Koordinatlar 216 birim yükseklikte; S ile ekran çözünürlüğünde üretilir.
const Art = (() => {
  const H = 216, TAU = Math.PI * 2;
  let S = 5;
  const rng = s => () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
  function make(w, h) {
    const c = document.createElement("canvas"); c.width = Math.ceil(w * S); c.height = Math.ceil(h * S);
    c.lw = w; c.lh = h; const g = c.getContext("2d"); g.scale(c.width / w, c.height / h); g.lineJoin = g.lineCap = "round";
    return c;
  }
  // --- fırçalar ---
  const lin = (g, x0, y0, x1, y1, ...cols) => { const gr = g.createLinearGradient(x0, y0, x1, y1); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; };
  const rad = (g, x, y, r, ...cols) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; };
  function paint(g, fill, ink, w = .8) { if (fill) { g.fillStyle = fill; g.fill(); } if (ink) { g.strokeStyle = ink; g.lineWidth = w; g.stroke(); } }
  function path(g, pts, fill, ink, w) { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); paint(g, fill, ink, w); }
  function box(g, x, y, w, h, r, fill, ink, lw) { g.beginPath(); g.roundRect(x, y, w, h, r); paint(g, fill, ink, lw); }
  function oval(g, x, y, rx, ry, fill, ink, w) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); paint(g, fill, ink, w); }
  function line(g, col, w, ...pts) { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.strokeStyle = col; g.lineWidth = w; g.stroke(); }
  // duvar: güneş sağdan vurur
  const wall = (g, x, y, w, h, [lit, mid, dark], ink) => box(g, x, y, w, h, .8, lin(g, x, 0, x + w, 0, dark, mid, lit), ink, .7);
  function dome(g, x, base, rx, ry, [lit, mid, dark], ink) {
    g.beginPath(); g.moveTo(x - rx, base); g.bezierCurveTo(x - rx, base - ry * 1.3, x + rx, base - ry * 1.3, x + rx, base); g.closePath();
    paint(g, rad(g, x + rx * .45, base - ry * .7, rx * 1.7, lit, mid, dark), ink, .7);
    for (const k of [-.55, 0, .55]) { g.beginPath(); g.moveTo(x + rx * k, base); g.quadraticCurveTo(x + rx * k * .8, base - ry * .8, x, base - ry * .97); g.strokeStyle = "#0000001c"; g.lineWidth = .6; g.stroke(); }
    line(g, "#ffd36b", .8, [x, base - ry * .97], [x, base - ry - 5]); oval(g, x, base - ry - 5.5, 1, 1, "#ffd36b");
  }
  const cone = (g, x, base, w, h, [lit, mid, dark], ink) => path(g, [[x - w / 2, base], [x, base - h], [x + w / 2, base]], lin(g, x - w / 2, 0, x + w / 2, 0, dark, mid, lit), ink, .7);
  const arch = (g, x, y, w, h, fill) => { g.beginPath(); g.moveTo(x, y + h); g.lineTo(x, y + w / 2); g.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); g.lineTo(x + w, y + h); g.closePath(); paint(g, fill); };
  function minaret(g, x, base, h, stone, cap, ink) {
    path(g, [[x - 2.2, base], [x - 1.5, base - h], [x + 1.5, base - h], [x + 2.2, base]], lin(g, x - 2, 0, x + 2, 0, stone[2], stone[0]), ink, .6);
    for (const f of [.6, .82]) { path(g, [[x - 1.8, base - h * f + 4], [x - 4, base - h * f], [x + 4, base - h * f], [x + 1.8, base - h * f + 4]], stone[1], ink, .5); box(g, x - 3.8, base - h * f - 2, 7.6, 2, .5, stone[0], ink, .4); }
    cone(g, x, base - h, 5, 14, cap, ink); line(g, "#ffd36b", .7, [x, base - h - 14], [x, base - h - 18]);
  }
  function mosque(g, x, base, k, mins, stone, lead, ink, glass) {
    mins.filter(m => m[1] >= 56).forEach(([dx, h]) => minaret(g, x + dx * k, base, h * k, stone, lead, ink));
    wall(g, x - 36 * k, base - 20 * k, 72 * k, 20 * k, stone, ink);
    wall(g, x - 27 * k, base - 29 * k, 54 * k, 9 * k, stone, ink);
    for (const d of [-25, 25]) dome(g, x + d * k, base - 20 * k, 10 * k, 11 * k, lead, ink);
    for (const d of [-15, 15]) dome(g, x + d * k, base - 29 * k, 9 * k, 9 * k, lead, ink);
    wall(g, x - 18 * k, base - 36 * k, 36 * k, 7 * k, stone, ink);
    dome(g, x, base - 36 * k, 19 * k, 18 * k, lead, ink);
    for (let i = -32; i <= 28; i += 8.5) arch(g, x + i * k, base - 15 * k, 4 * k, 9 * k, glass);
    for (let i = -15; i <= 12; i += 6.5) arch(g, x + i * k, base - 35 * k, 3 * k, 5 * k, glass);
    mins.filter(m => m[1] < 56).forEach(([dx, h]) => minaret(g, x + dx * k, base, h * k, stone, lead, ink));
  }
  // Karo: genişliği P; taşan parçalar diğer kenardan devam eder. haze = alta doğru yoğunlaşan pus.
  function layer(P, draw, haze, base, over) {
    const c = make(P, H), g = c.getContext("2d");
    if (base) base(g);
    for (const off of [-P, 0, P]) { g.save(); g.translate(off, 0); draw(g, rng(7919)); g.restore(); }
    if (haze) {
      g.globalCompositeOperation = "source-atop";
      g.fillStyle = lin(g, 0, 60, 0, 175, `rgba(255,196,140,${haze[0]})`, `rgba(255,214,150,${haze[1]})`); g.fillRect(0, 0, P, H);
      g.globalCompositeOperation = "source-over";
    }
    if (over) over(g);
    return c;
  }
  // --- katmanlar ---
  function sky() {
    const c = make(8, H), g = c.getContext("2d");
    g.fillStyle = lin(g, 0, 0, 0, H, "#5d7f94", "#a79d92", "#f2b183", "#ffd682", "#fff0ae", "#ffc879"); g.fillRect(0, 0, 8, H); return c;
  }
  // Kıvrımlı, boyama bulutlar
  const clouds = () => layer(700, (g, r) => {
    const curl = (x, y, R, dir) => {
      for (let i = 0; i < 46; i++) { const t = i / 45, a = dir * t * 9, d = R * (1 - t * .8); oval(g, x + Math.cos(a) * d, y + Math.sin(a) * d * .7, R * .36 * (1 - t * .65), R * .28 * (1 - t * .65), "#ffd9c4"); }
      g.beginPath(); for (let i = 0; i < 50; i++) { const t = i / 49, a = dir * t * 9, d = R * (.95 - t * .8); g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d * .7 - 1); }
      g.strokeStyle = "#fff0df"; g.lineWidth = 2.2; g.stroke();
    };
    g.globalAlpha = .88;
    for (let k = 0; k < 6; k++) {
      const x = k * 117 + r() * 40, y = 24 + r() * 34, R = 13 + r() * 12, dir = k % 2 ? 1 : -1;
      for (let i = 0; i < 16; i++) oval(g, x - dir * i * 4.5, y + R * .55 + Math.sin(i / 2.3) * 3, 11 * (1 - i / 19), 6 * (1 - i / 19), "#ffd1bb");
      curl(x, y, R, dir);
    }
    for (let i = 0; i < 16; i++) oval(g, r() * 700, 88 + r() * 24, 18 + r() * 34, 1.5 + r() * 2.5, "#ffe6c8");
  });
  const PALE = ["#f7e2c6", "#dcc0b0", "#b39aa0"], LEAD = ["#c5c3c9", "#8d8fa3", "#676a86"], INK = "#7a566899";
  const hill = (g, P, base, amp, phase, top, bot) => {
    g.beginPath(); g.moveTo(-2, H);
    for (let x = -2; x <= P + 2; x += 4) g.lineTo(x, base - amp * (Math.sin(x / P * TAU * 2 + phase) + Math.sin(x / P * TAU * 5) * .4));
    g.lineTo(P + 2, H); g.closePath(); paint(g, lin(g, 0, base - amp, 0, base + 40, top, bot));
  };
  const scrub = (g, r, n, P, y, spread, cols) => { for (let i = 0; i < n; i++) { const x = r() * P, s = 2 + r() * 4; oval(g, x, y + r() * spread, s * 1.3, s, cols[0]); oval(g, x + 1, y + r() * spread - 1, s * .8, s * .6, cols[1]); } };
  const far = () => layer(760, (g, r) => {
    mosque(g, 200, 112, 1, [[-48, 66], [48, 66], [-37, 52], [37, 52]], PALE, LEAD, INK, "#8d7389");
    path(g, [[545, 122], [548, 34], [553, 34], [556, 122]], lin(g, 545, 0, 556, 0, "#b79aa0", "#f7e2c6"), INK, .6);
    oval(g, 550.5, 60, 11, 6, lin(g, 540, 0, 562, 0, "#8d8fa3", "#e8d5cc"), INK); box(g, 543, 66, 15, 4, 2, "#b9a0a4", INK);
    line(g, "#c9685c", 1.6, [550.5, 34], [550.5, 8]);
    hill(g, 760, 118, 11, 1, "#b98a82", "#d9a07c");
    scrub(g, r, 150, 760, 114, 16, ["#a37b7c", "#bf938a"]);
    for (let i = 0; i < 60; i++) { const x = r() * 760, y = 118 + r() * 14; box(g, x, y, 5, 4, .5, "#f3d6b8"); cone(g, x + 2.5, y, 6, 3, ["#d8805f", "#c56e56", "#a85a50"]); }
  }, [.18, .5]);
  const oldCity = () => layer(980, (g, r) => {
    const ink = "#6b3f4a";
    mosque(g, 130, 138, 1.05, [[-46, 70], [46, 70], [-33, 56], [33, 56]], ["#f3dcb8", "#cfa98f", "#9c7476"], ["#b9bac4", "#7b7e98", "#545778"], ink, "#6d4558");
    // Ayasofya
    const rose = ["#eaa083", "#c9745f", "#93505a"], lead = ["#bdb9be", "#83819a", "#57567a"];
    for (const x of [322, 452]) minaret(g, x, 138, 72, ["#f0d5b0", "#c99f86", "#96676c"], lead, ink);
    for (const d of [-1, 1]) path(g, [[386 + d * 66, 138], [386 + d * 52, 102], [386 + d * 40, 102], [386 + d * 40, 138]], rose[1], ink, .7);
    wall(g, 338, 112, 96, 26, rose, ink); wall(g, 352, 100, 68, 13, rose, ink);
    for (const x of [352, 420]) dome(g, x, 112, 17, 13, lead, ink);
    wall(g, 358, 92, 56, 9, rose, ink); dome(g, 386, 92, 31, 24, lead, ink);
    for (let x = 361; x < 410; x += 6) arch(g, x, 93, 3, 6, "#5d3346");
    for (let x = 344; x < 428; x += 9) arch(g, x, 118, 4.5, 11, "#6b3b4b");
    // Sultanahmet
    mosque(g, 620, 138, 1.12, [[-55, 70], [55, 70], [-43, 58], [43, 58], [-72, 48], [72, 48]], ["#f1e0c6", "#c6ae9f", "#927a85"], ["#aebbc6", "#6d8098", "#485876"], ink, "#57445e");
    // Topkapı
    const sand = ["#f6dfb4", "#d3ae8c", "#a07a74"], roof = ["#8e9ab0", "#5f6888", "#454b6c"];
    wall(g, 786, 116, 100, 22, sand, ink); wall(g, 827, 82, 15, 36, sand, ink); box(g, 824, 92, 21, 4, 1, sand[1], ink); cone(g, 834.5, 82, 19, 26, roof, ink);
    for (const x of [792, 868]) { wall(g, x, 103, 12, 18, sand, ink); cone(g, x + 6, 103, 15, 16, roof, ink); }
    for (let x = 794; x < 880; x += 10) arch(g, x, 122, 4, 10, "#74505a");
    hill(g, 980, 141, 7, 2.5, "#8f6a50", "#b9774f");
    scrub(g, r, 190, 980, 137, 14, ["#6f6445", "#948049"]);
    for (let i = 0; i < 46; i++) { const x = r() * 980, y = 138 + r() * 16; path(g, [[x - 3, y], [x - 1.5, y - 10], [x, y - 14], [x + 1.5, y - 10], [x + 3, y]], lin(g, x - 3, 0, x + 3, 0, "#4f4a38", "#8b7a45")); }
  }, [.08, .34]);
  const bosphorus = () => layer(900, (g, r) => {
    g.fillStyle = lin(g, 0, 144, 0, H, "#e9a97c", "#6f9a98", "#2d5f73"); g.fillRect(-1, 144, 902, H);
    for (let i = 0; i < 420; i++) { const x = r() * 900, y = 146 + r() * 48, w = 2 + r() * 12; line(g, r() > .55 ? "#ffe3a8aa" : "#24536888", .5 + (y - 146) / 70, [x, y], [x + w, y]); }
    const top = 66, deck = 132, red = ["#e8c0a8", "#b98e8c", "#86687a"];
    for (const x of [90, 330]) { for (const d of [-4, 3]) wall(g, x + d, top, 2.6, 92, red); for (const y of [top + 4, top + 32, top + 60]) box(g, x - 4, y, 9.6, 2.4, 1, red[1]); }
    box(g, 14, deck, 392, 3.6, 1.5, lin(g, 0, deck, 0, deck + 4, "#f0cbb0", "#8a6677"));
    const cy = x => x < 90 ? deck - ((x - 14) / 76) ** 1.3 * (deck - top) : x > 330 ? deck - ((406 - x) / 76) ** 1.3 * (deck - top) : deck - 5 - (deck - 5 - top) * ((x - 210) / 120) ** 2;
    g.beginPath(); for (let x = 14; x <= 406; x += 2) g.lineTo(x, cy(x)); g.strokeStyle = "#8a6273"; g.lineWidth = 1.3; g.stroke();
    for (let x = 20; x < 406; x += 8) line(g, "#8a627388", .45, [x, cy(x)], [x, deck]);
    // Kız Kulesi
    const ink = "#5b3443", stone = ["#ffe9c4", "#dcb99a", "#a57f7c"];
    oval(g, 562, 176, 36, 6, lin(g, 526, 0, 598, 0, "#5a4446", "#a57a5e"), ink);
    wall(g, 538, 156, 46, 17, stone, ink); cone(g, 561, 156, 52, 7, ["#e07a55", "#b9533f", "#86394a"], ink);
    wall(g, 552, 128, 18, 27, stone, ink); box(g, 549, 136, 24, 3.4, 1, stone[1], ink); box(g, 554, 122, 14, 7, 1, stone[0], ink);
    dome(g, 561, 122, 9, 9, ["#b9bac4", "#77798f", "#4d4e6c"], ink); line(g, ink, .8, [561, 108], [561, 96]);
    path(g, [[561, 96], [572, 98], [561, 102]], "#d6403a");
    for (const x of [544, 554, 564, 574]) arch(g, x, 161, 3.6, 8, "#5d3346"); for (const x of [555, 563]) arch(g, x, 142, 3.4, 8, "#5d3346");
    for (let i = 0; i < 16; i++) line(g, "#ffd9a0aa", .8, [545 + r() * 30, 183 + i], [556 + r() * 26, 183 + i]);
    // vapur
    path(g, [[712, 168], [800, 168], [790, 180], [722, 180]], lin(g, 0, 168, 0, 180, "#3d3a4c", "#211f30"), ink);
    line(g, "#c9483c", 2, [718, 175], [794, 175]); box(g, 726, 157, 60, 11, 2, lin(g, 726, 0, 786, 0, "#c9b7ae", "#fff4dc"), ink);
    box(g, 736, 148, 40, 9, 2, lin(g, 736, 0, 776, 0, "#c9b7ae", "#fff4dc"), ink); box(g, 752, 135, 10, 14, 1.5, "#e8953a", ink); box(g, 752, 135, 10, 4, 1, "#2a2434");
    for (let x = 731; x < 780; x += 8) box(g, x, 160, 4, 4.5, 1, "#4d5a78"); for (let x = 741; x < 772; x += 8) box(g, x, 150, 4, 4, 1, "#4d5a78");
    for (let i = 0; i < 7; i++) oval(g, 757 - i * 9, 129 - i * 3.5, 4 + i * 1.3, 3 + i, `rgba(255,232,210,${.6 - i * .075})`);
  }, [0, .12]);
  function sign(g, x, base, title, sub) {
    for (const d of [-19, 19]) wall(g, x + d - 2, base - 36, 4, 36, ["#a8713f", "#7b4a2e", "#4e2c22"], "#3a1f1c");
    path(g, [[x - 30, base - 52], [x - 12, base - 54], [x, base - 60], [x + 12, base - 54], [x + 30, base - 52], [x + 28, base - 30], [x - 29, base - 28]], lin(g, x - 30, 0, x + 30, 0, "#e5c496", "#fff1cd"), "#4e2c22", 1.4);
    g.textAlign = "center"; g.fillStyle = "#b3402b"; g.font = "bold 10px serif"; g.fillText(title, x, base - 41);
    g.fillStyle = "#56662e"; g.font = "bold 7px serif"; g.fillText(sub, x, base - 32);
  }
  const shore = () => layer(1100, (g, r) => {
    const ink = "#4c2632";
    const COL = [["#ffc16a", "#dd8c47", "#9d5539"], ["#f59170", "#c95f50", "#893b49"], ["#ffe6b0", "#dcb47c", "#a27762"], ["#b9d2b0", "#7fa593", "#55727a"], ["#eab0ac", "#bd7f8d", "#85566f"]];
    const house = x => {
      const w = 21 + r() * 12, h = 25 + r() * 24, y = 180 - h, col = COL[Math.floor(r() * 5)], tile = ["#e9764a", "#bd4a36", "#83303a"];
      if (r() > .5) wall(g, x + w * .6, y - 12, 5, 10, col, ink);
      wall(g, x, y, w, h + 6, col, ink);
      path(g, [[x - 3, y + 1], [x + w * .2, y - 9], [x + w * .8, y - 9], [x + w + 3, y + 1]], lin(g, x, 0, x + w, 0, tile[2], tile[1], tile[0]), ink, .8);
      for (let ry = y - 6; ry < y; ry += 3) line(g, "#ffffff2a", .5, [x + w * .12, ry], [x + w * .88, ry]);
      for (let wy = y + 5; wy < 166; wy += 12) for (let i = 3.5; i < w - 6; i += 9) {
        const lit = r() > .65; arch(g, x + i - .8, wy - .8, 6.6, 9, "#fff0cf"); arch(g, x + i, wy, 5, 7.6, lit ? lin(g, 0, wy, 0, wy + 8, "#fff3a8", "#ff9f43") : "#54405e");
        box(g, x + i - 1.4, wy + 7.8, 7.8, 1.4, .5, col[2]);
      }
    };
    for (let x = 0; x < 150; x += 27) house(x);
    // Galata Kulesi
    const stone = ["#ffd9a0", "#cf9e78", "#8d6265"];
    wall(g, 188, 84, 38, 102, stone, ink);
    for (let i = 0; i < 90; i++) box(g, 190 + r() * 30, 88 + r() * 92, 4 + r() * 4, 2, .5, r() > .5 ? "#00000014" : "#fff2d028");
    box(g, 184, 98, 46, 4, 1.5, stone[1], ink); box(g, 182, 82, 50, 5, 1.5, stone[0], ink); wall(g, 192, 66, 30, 16, stone, ink);
    for (let x = 195; x < 218; x += 6.5) arch(g, x, 69, 4, 12, "#4a2b40");
    box(g, 190, 63, 34, 4, 1, stone[1], ink); cone(g, 207, 63, 34, 40, ["#8692a8", "#535a7c", "#353456"], ink); line(g, "#ffd36b", 1, [207, 23], [207, 13]);
    for (let y = 108; y < 170; y += 17) { arch(g, 197, y, 4, 9, "#57323f"); arch(g, 210, y + 6, 4, 9, "#57323f"); }
    arch(g, 201, 164, 12, 22, "#4a2835");
    for (let x = 232; x < 390; x += 28) house(x);
    // Ortaköy Camii
    const cream = ["#fff0cc", "#e0bf9b", "#a8807a"], lead = ["#b9c2cc", "#75859c", "#4a5476"];
    for (const x of [436, 516]) minaret(g, x, 180, 86, cream, lead, ink);
    wall(g, 449, 138, 54, 44, cream, ink); box(g, 445, 134, 62, 6, 2, cream[1], ink); wall(g, 460, 126, 32, 9, cream, ink); dome(g, 476, 126, 19, 18, lead, ink);
    for (let x = 454; x < 498; x += 11) arch(g, x, 146, 7, 24, lin(g, 0, 146, 0, 170, "#ffd98a", "#8a4a58"));
    for (let x = 540; x < 690; x += 29) house(x);
    // Saat kulesi
    [[729, 36, 42], [735, 24, 32], [739, 16, 24]].reduce((y, [x, w, h]) => { wall(g, x, y - h, w, h, cream, ink); box(g, x - 3, y - h - 1, w + 6, 4, 1.5, cream[1], ink); return y - h; }, 180);
    dome(g, 747, 81, 9, 10, ["#d0a878", "#9a7458", "#664a4c"], ink); oval(g, 747, 118, 6.5, 6.5, "#fff9e6", ink, 1); line(g, ink, .9, [747, 113], [747, 118], [751, 119]);
    arch(g, 741, 156, 12, 24, "#5d3346");
    for (let x = 1045; x < 1085; x += 27) house(x);
  });
  function canopy(g, r, x, y, R, [dark, mid, light]) {
    const puffs = Array.from({ length: 11 }, () => [x + (r() - .5) * R * 2, y + (r() - .5) * R, R * (.42 + r() * .3)]).sort((a, b) => a[1] - b[1]);
    for (const [px, py, pr] of puffs) oval(g, px, py, pr + 1.1, pr + 1.1, "#3a2130");
    for (const [px, py, pr] of puffs) {
      oval(g, px, py, pr, pr, rad(g, px + pr * .5, py - pr * .5, pr * 1.8, light, mid, dark));
      for (let i = 0; i < 9; i++) { const a = r() * TAU, d = r() * pr * .85; oval(g, px + Math.cos(a) * d, py + Math.sin(a) * d, 1.5, .9, i % 3 ? light : dark); }
    }
  }
  const trunk = (g, x, base, h, w) => path(g, [[x - w, base], [x - w * .45, base - h], [x + w * .45, base - h], [x + w * .8, base]], lin(g, x - w, 0, x + w, 0, "#492631", "#7b4630", "#c57a42"), "#3a2130", .8);
  function trees(i) {
    const c = make(200, H), g = c.getContext("2d"), r = rng(100 + i * 2654435761 >>> 0);
    for (let k = 0; k < 3; k++) {
      const x = 30 + k * 62 + r() * 18, type = Math.floor(r() * 3);
      if (type === 2) {
        trunk(g, x, 186, 18, 3);
        g.beginPath(); g.moveTo(x, 118); g.bezierCurveTo(x + 13, 138, x + 11, 172, x, 176); g.bezierCurveTo(x - 11, 172, x - 13, 138, x, 118);
        paint(g, lin(g, x - 10, 0, x + 10, 0, "#2f3b35", "#56693a", "#a89a48"), "#3a2130", 1);
        for (let n = 0; n < 34; n++) { const y = 130 + r() * 42, dx = (r() - .5) * 13; line(g, n % 2 ? "#c2ad5166" : "#1d2a2c66", 1, [x + dx, y], [x + dx + 1, y - 4]); }
        continue;
      }
      trunk(g, x, 188, 30, 4.5);
      canopy(g, r, x, 155 + r() * 5, 15, type ? ["#3f4a30", "#7c8a32", "#e3c94f"] : ["#7a2a57", "#c74c78", "#ffab8c"]);
    }
    if (((i % 4) + 4) % 4 === 1) sign(g, 100, 188, "EMİNÖNÜ", "vapur iskelesi ➜");
    return c;
  }
  const ground = () => layer(384, (g, r) => {
    for (let x = 0; x < 384; x += 24) { wall(g, x, 148, 3.4, 18, ["#8a5a48", "#54323a", "#331e2e"], "#2a1726"); oval(g, x + 1.7, 147, 3, 3, rad(g, x + 3, 146, 4, "#c98a58", "#3a2130")); }
    line(g, "#402533", 2.6, [-2, 153], [386, 153]); line(g, "#ffb8708c", .8, [-2, 152], [386, 152]); line(g, "#402533", 1.3, [-2, 159.5], [386, 159.5]);
    g.fillStyle = lin(g, 0, 163, 0, 170, "#ffe2a6", "#c58a63"); g.fillRect(0, 163.5, 384, 6);
    for (const y of [163.5, 169.5]) line(g, "#6c3b35", .8, [-2, y], [386, y]);
    let y = 170.5;
    [[4.5, 12], [5.2, 16], [6.4, 16], [7.4, 24], [8.6, 24], [11, 32]].forEach(([h, w], j) => {
      for (let x = (j % 2) * w / 2; x < 384; x += w) { // karo başına tam sayıda taş
        const t = r(), a = ["#d98d5c", "#c67a52", "#e19a63"][Math.floor(t * 3)], b = ["#8f4c42", "#7e4040", "#9b5845"][Math.floor(t * 3)];
        box(g, x + .9, y + r() * .5, w - 1.8, h - .6, 2.4, lin(g, 0, y, 0, y + h, a, b), "#4a2029", .6);
        line(g, "#ffd59a77", .7, [x + 3, y + 1.2], [x + w - 4, y + 1.2]);
      }
      y += h + .9;
    });
    for (let i = 0; i < 60; i++) { const x = r() * 384, py = 172 + r() * 42; oval(g, x, py, .8 + r() * 1.4, .6 + r(), "#5a2a2c"); oval(g, x + .3, py - .4, .6, .4, "#f0b274"); }
    for (let i = 0; i < 18; i++) { const x = r() * 384; for (let k = -2; k <= 2; k++) line(g, k % 2 ? "#8d8a35" : "#c7ad45", .8, [x + k, 164.5], [x + k * 2.2, 158 + Math.abs(k) + r() * 2]); }
  }, null,
    g => { g.fillStyle = lin(g, 0, 169, 0, H, "#8f4a37", "#5b2a2c", "#391a26"); g.fillRect(0, 169.5, 384, 47); },
    g => { g.fillStyle = lin(g, 0, 185, 0, H, "#0000", "#2a0c1c99"); g.fillRect(0, 185, 384, 32); });
  function front(i) {
    const c = make(260, H), g = c.getContext("2d"), r = rng(31 + i * 2246822519 >>> 0);
    const leaf = (x, y, s, a, col) => { g.save(); g.translate(x, y); g.rotate(a); oval(g, 0, s, s * .55, s, col, "#2a1420", .5); line(g, "#ffd98a66", .4, [0, 1], [0, s * 1.7]); g.restore(); };
    for (let k = 0; k < 5; k++) {
      let x = r() * 240 + 10; const len = 10 + r() * 26, pts = [[x, -2]];
      for (let y = 4; y < len; y += 5) { x += (r() - .5) * 4; pts.push([x, y]); }
      line(g, "#3c2a22", 1.1, ...pts);
      for (const [px, py] of pts) leaf(px, py - 2, 3.4, (r() - .5) * 2.4, r() > .5 ? "#4c4a24" : "#77672a");
    }
    const x = 70 + r() * 90;
    if (((i % 2) + 2) % 2) {
      wall(g, x, 82, 4.5, 134, ["#8a5a55", "#3d2538", "#1f1224"], "#1b0f1e"); wall(g, x - 3.5, 196, 11.5, 20, ["#8a5a55", "#3d2538", "#1f1224"], "#1b0f1e");
      oval(g, x + 2, 70, 26, 26, rad(g, x + 2, 70, 26, "#fff0a866", "#ffc86000"));
      path(g, [[x - 4, 64], [x + 8, 64], [x + 6, 80], [x - 2, 80]], lin(g, 0, 64, 0, 80, "#fff8c0", "#ffab45"), "#2a1726", 1.6);
      cone(g, x + 2, 64, 20, 10, ["#8a5a55", "#3d2538", "#1f1224"], "#1b0f1e"); box(g, x - 4, 79, 12, 3.5, 1, "#2a1726");
    } else {
      path(g, [[x - 3, -4], [x + 24, -4], [x + 21, 90], [x + 25, 190], [x + 36, 218], [x - 12, 218], [x + 1, 188], [x + 3, 80]], lin(g, x - 3, 0, x + 27, 0, "#271325", "#4c2830", "#a0603a"), "#1e0e1c", 1.4);
      for (let n = 0; n < 34; n++) { const bx = x + 3 + r() * 16, by = r() * 205; line(g, r() > .5 ? "#cf8a4a77" : "#1e0e1caa", 1.2, [bx, by], [bx + (r() - .5) * 3, by + 7 + r() * 12]); }
      for (let n = 0; n < 26; n++) leaf(x - 18 + r() * 56, -8 + r() * 20, 5 + r() * 2, (r() - .5) * 2.6, ["#3b3a22", "#5b5226", "#8a742c"][n % 3]);
    }
    return c;
  }
  return { H, TAU, make, rng, lin, rad, paint, path, box, oval, line, sky, clouds, far, oldCity, bosphorus, shore, trees, ground, front,
    setScale: s => { S = s; }, get scale() { return S; } };
})();
