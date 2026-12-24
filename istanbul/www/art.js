"use strict";
// Özgün piksel çizimleri. Bütün katmanlar kodla üretilir ve yatayda dikişsiz tekrar eder.
const Art = (() => {
  const H = 216;
  const make = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
  const rng = s => () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
  function pen(g) {
    const R = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
    const disc = (c, x, y, r) => { for (let i = -r; i <= r; i++) { const d = Math.round(Math.sqrt(r * r - i * i)); R(c, x - d, y + i, d * 2 + 1, 1); } };
    // Yarım (soğan olmayan, basık Osmanlı) kubbe
    const dome = (c, x, base, rx, ry) => { for (let i = 0; i <= ry; i++) { const d = rx * Math.sqrt(1 - (i / ry) ** 2); R(c, x - d, base - i, d * 2 + 1, 1); } };
    const tri = (c, x, base, w, h) => { for (let i = 0; i < h; i++) { const d = w / 2 * (1 - i / h); R(c, x - d, base - i, d * 2 + 1, 1); } };
    return { R, disc, dome, tri };
  }
  // Bir katman: genişliği P olan karo; taşan parçalar diğer kenardan devam eder.
  function layer(P, paint, haze = 0, hazeColor = "#a9d4f2") {
    const c = make(P, H), g = c.getContext("2d");
    for (const off of [-P, 0, P]) { g.save(); g.translate(off, 0); paint(pen(g), rng(7919)); g.restore(); }
    if (haze) { g.globalCompositeOperation = "source-atop"; g.globalAlpha = haze; g.fillStyle = hazeColor; g.fillRect(0, 0, P, H); }
    return c;
  }
  function minaret(p, x, base, h, stone, cap) {
    p.R(stone, x - 1, base - h, 3, h);
    for (const f of [.62, .82]) p.R(stone, x - 3, base - h * f, 7, 2);
    p.tri(cap, x, base - h, 5, 12); p.R("#f2d477", x, base - h - 14, 1, 3);
  }
  function mosque(p, x, base, s, minarets, stone, shade, lead) {
    p.R(stone, x - 34 * s, base - 20 * s, 68 * s, 20 * s);
    p.R(shade, x - 26 * s, base - 28 * s, 52 * s, 9 * s);
    for (const d of [-23, 23]) p.dome(lead, x + d * s, base - 27 * s, 11 * s, 9 * s);
    p.dome(lead, x, base - 29 * s, 20 * s, 18 * s);
    p.R("#f2d477", x, base - 52 * s, 1, 6 * s);
    for (let i = -28; i <= 28; i += 8) p.R(shade, x + i * s, base - 14 * s, 2, 7 * s);
    minarets.forEach(([dx, h]) => minaret(p, x + dx * s, base, h * s, stone, lead));
  }
  function sky() {
    const c = make(8, H), g = c.getContext("2d"), grad = g.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "#1667c9"); grad.addColorStop(.45, "#5fb2ee"); grad.addColorStop(.72, "#d5efff");
    g.fillStyle = grad; g.fillRect(0, 0, 8, H); return c;
  }
  const clouds = () => layer(620, (p, r) => {
    for (let k = 0; k < 8; k++) {
      const x = k * 78 + r() * 40, y = 18 + r() * 48;
      for (let i = 0; i < 7; i++) p.disc("#eef7ff", x + i * 7, y - (i % 3) * 3, 5 + Math.floor(r() * 6));
      p.R("#c4def5", x - 4, y + 5, 52, 3);
    }
  });
  const hill = (p, color, base, amp, P, phase) => {
    for (let x = 0; x < P; x += 2) p.R(color, x, base - amp * (Math.sin(x / P * Math.PI * 4 + phase) + Math.sin(x / P * Math.PI * 10) * .4), 2, H);
  };
  // Uzak: Anadolu yakası, Büyük Çamlıca Camii ve Çamlıca Kulesi
  const far = () => layer(760, (p, r) => {
    mosque(p, 200, 108, 1, [[-44, 62], [44, 62], [-34, 48], [34, 48]], "#e7e4dc", "#b9bcc0", "#6f8298");
    p.R("#dfe6ec", 548, 30, 4, 90); p.dome("#dfe6ec", 550, 66, 9, 14); p.R("#5c7590", 542, 61, 17, 5);
    p.R("#d9534a", 549, 12, 2, 20);
    hill(p, "#4d7f78", 116, 9, 760, 1);
    for (let i = 0; i < 90; i++) p.R(r() > .5 ? "#e8e1d0" : "#c97c5d", r() * 760, 114 + r() * 14, 4, 3);
  }, .42);
  // Tarihi Yarımada: Süleymaniye, Ayasofya, Sultanahmet, Topkapı
  const oldCity = () => layer(980, (p, r) => {
    mosque(p, 130, 135, 1.05, [[-42, 66], [42, 66], [-30, 52], [30, 52]], "#d9cdb4", "#a99c87", "#566b7d");
    // Ayasofya: pembe gövde, payandalar
    p.R("#c9836a", 340, 108, 92, 28); p.R("#b36d58", 330, 118, 14, 18); p.R("#b36d58", 428, 118, 14, 18);
    p.R("#d7967a", 358, 96, 56, 14); p.dome("#7b8c99", 386, 96, 28, 19); p.R("#f2d477", 386, 70, 1, 8);
    p.dome("#7b8c99", 350, 108, 14, 9); p.dome("#7b8c99", 422, 108, 14, 9);
    for (let x = 346; x < 428; x += 8) p.R("#6d4038", x, 120, 3, 8);
    for (const x of [318, 454]) minaret(p, x, 136, 68, "#e3d6bd", "#566b7d");
    mosque(p, 620, 135, 1.1, [[-52, 68], [52, 68], [-41, 56], [41, 56], [-68, 46], [68, 46]], "#cfd2d6", "#9ea6b0", "#4d6a86");
    // Topkapı: Adalet Kulesi ve Babüsselam
    p.R("#ddd0b6", 790, 116, 90, 20); p.R("#e8ddc6", 826, 80, 14, 40); p.tri("#4f6273", 833, 80, 18, 24);
    for (const x of [795, 870]) { p.R("#ddd0b6", x, 104, 10, 16); p.tri("#4f6273", x + 5, 104, 14, 15); }
    hill(p, "#3f7560", 140, 6, 980, 2.5);
    for (let i = 0; i < 70; i++) { const x = r() * 980, y = 138 + r() * 16; p.tri("#2e5c48", x, y, 6, 8 + r() * 8); }
  }, .24);
  // Boğaz: 15 Temmuz Şehitler Köprüsü, Kız Kulesi, vapur
  const bosphorus = () => layer(900, (p, r) => {
    p.R("#2a84bd", 0, 146, 900, H);
    for (let i = 0; i < 330; i++) p.R(r() > .6 ? "#a6ddf2" : "#1d6a9f", r() * 900, 148 + r() * 42, 3 + r() * 10, 1);
    const top = 70, deck = 132;
    for (const x of [90, 330]) { p.R("#d8dde2", x - 4, top, 3, 90); p.R("#d8dde2", x + 3, top, 3, 90); for (const y of [top + 4, top + 34]) p.R("#d8dde2", x - 4, y, 10, 3); }
    p.R("#c9ced4", 20, deck, 380, 4); p.R("#7d8a96", 20, deck + 4, 380, 1);
    for (let x = 20; x <= 400; x += 2) {
      const y = x < 90 ? deck - (x - 20) / 70 * (deck - top) : x > 330 ? top + (x - 330) / 70 * (deck - top) : deck - 4 - (deck - 4 - top) * ((x - 210) / 120) ** 2;
      p.R("#eef1f4", x, y, 2, 1); if (x % 10 === 0) p.R("#c9ced4", x, y, 1, deck - y);
    }
    // Kız Kulesi
    p.dome("#8b8778", 560, 172, 30, 6); p.R("#efe6d2", 540, 154, 40, 13); p.R("#b5523f", 538, 151, 44, 3);
    p.R("#efe6d2", 553, 128, 16, 26); p.R("#c9bfa8", 551, 136, 20, 3); p.dome("#5d6f7e", 561, 128, 9, 9);
    p.R("#5d6f7e", 561, 108, 1, 12); p.R("#d62f2f", 562, 108, 8, 5);
    for (const x of [547, 559, 571]) p.R("#4a3b36", x, 158, 3, 5);
    // Şehir hatları vapuru
    p.R("#20262d", 720, 170, 74, 7); p.R("#a5342c", 724, 177, 66, 2); p.R("#f4f1e8", 728, 160, 56, 10);
    p.R("#f4f1e8", 738, 152, 36, 8); p.R("#e8a73a", 752, 141, 9, 11); p.R("#20262d", 752, 141, 9, 3);
    for (let x = 732; x < 780; x += 7) p.R("#35536b", x, 163, 3, 4);
  }, .1);
  // Yakın kıyı: Galata Kulesi, Ortaköy Camii, Dolmabahçe Saat Kulesi, evler
  const shore = () => layer(1100, (p, r) => {
    const house = x => {
      const w = 20 + r() * 14, h = 22 + r() * 24, col = ["#e9a15b", "#d9675a", "#efd9a3", "#7fb2a6", "#c98db0"][Math.floor(r() * 5)];
      p.R(col, x, 180 - h, w, h); p.tri("#a8482f", x + w / 2, 180 - h, w + 4, 9);
      for (let y = 185 - h; y < 172; y += 10) for (let i = 3; i < w - 4; i += 8) p.R(r() > .7 ? "#ffe08a" : "#33465e", x + i, y, 4, 5);
    };
    for (let x = 0; x < 150; x += 26) house(x);
    // Galata Kulesi
    p.R("#cbb89a", 189, 86, 34, 96); p.R("#a8957a", 213, 86, 10, 96);
    p.R("#8f7c63", 185, 98, 42, 3); p.R("#e4d5b8", 186, 84, 40, 4);
    p.R("#cbb89a", 192, 68, 28, 16); for (let x = 195; x < 218; x += 6) p.R("#3b3344", x, 72, 3, 9);
    p.tri("#4a5568", 206, 68, 34, 36); p.R("#f2d477", 206, 24, 1, 10);
    for (let y = 108; y < 170; y += 17) { p.R("#54463c", 196, y, 3, 7); p.R("#54463c", 208, y + 6, 3, 7); }
    for (let x = 228; x < 390; x += 27) house(x);
    // Ortaköy Camii
    p.R("#e9dfca", 450, 140, 52, 40); p.R("#cdbfa4", 446, 138, 60, 4); p.dome("#8fa0ae", 476, 137, 18, 15);
    p.R("#f2d477", 476, 115, 1, 7);
    for (let x = 455; x < 498; x += 10) { p.R("#5a6478", x, 152, 5, 16); p.dome("#5a6478", x + 2, 152, 2, 3); }
    for (const x of [438, 514]) minaret(p, x, 180, 78, "#efe7d4", "#6b7d8c");
    for (let x = 540; x < 700; x += 28) house(x);
    // Dolmabahçe Saat Kulesi
    [[730, 34, 40], [736, 22, 30], [739, 16, 24]].reduce((y, [x, w, h]) => {
      p.R("#eee3cc", x, y - h, w, h); p.R("#bfae8d", x - 2, y - h, w + 4, 3); return y - h; }, 180);
    p.disc("#fbf7ea", 747, 120, 5); p.R("#222", 747, 116, 1, 5); p.R("#222", 747, 120, 4, 1); p.dome("#8b7a5e", 747, 86, 8, 8);
    for (let x = 1045; x < 1090; x += 27) house(x); // arada açık deniz: Kız Kulesi ve vapur görünür
  });
  // Ağaçlar ve çalılar: erguvan, çınar, servi (parça parça üretilir)
  function trees(i) {
    const c = make(200, H), p = pen(c.getContext("2d")), r = rng(100 + i * 2654435761 >>> 0);
    for (let k = 0; k < 3; k++) {
      const x = 30 + k * 62 + r() * 20, type = Math.floor(r() * 3);
      if (type === 2) { p.R("#5b3a24", x, 170, 2, 14); for (let y = 0; y < 44; y += 2) { const w = Math.sin((y + 4) / 50 * Math.PI) * 7; p.R(y % 4 ? "#1f6b3c" : "#2a8148", x + 1 - w, 130 + y, w * 2, 2); } continue; }
      const col = type ? ["#1f6f34", "#35a03e", "#86d94a"] : ["#8e2f73", "#c9489a", "#f28cc8"];
      p.R("#5b3a24", x - 2, 165, 5, 20);
      for (let n = 0; n < 9; n++) { const dx = (r() - .5) * 34, dy = (r() - .5) * 20; p.disc(col[0], x + dx, 162 + dy, 9); p.disc(col[1], x + dx - 1, 159 + dy, 7); p.disc(col[2], x + dx - 3, 156 + dy, 2); }
    }
    return c;
  }
  // Zemin: rıhtım korkuluğu ve derinliğe göre büyüyen arnavut kaldırımı
  const ground = () => layer(192, (p, r) => {
    for (let x = 0; x < 192; x += 24) { p.R("#1e2b3a", x, 150, 3, 15); p.disc("#1e2b3a", x + 1, 149, 2); }
    p.R("#1e2b3a", 0, 153, 192, 2); p.R("#1e2b3a", 0, 159, 192, 1);
    p.R("#d8c9a8", 0, 164, 192, 4); p.R("#4a4650", 0, 168, 192, 48);
    let y = 169;
    [[4, 8], [5, 12], [6, 12], [7, 16], [9, 16], [11, 24]].forEach(([h, w], j) => {
      for (let x = -(j % 2) * w / 2; x < 192; x += w) {
        p.R(["#8d8790", "#9d949a", "#7b7682"][Math.floor(r() * 3)], x + 1, y, w - 2, h); p.R("#bdb4b8", x + 2, y, w - 6, 1);
      }
      y += h + 1;
    });
    for (let i = 0; i < 16; i++) { const x = r() * 192; p.R("#3f9a3c", x, 163, 1, 3); p.R("#5cc24a", x + 2, 164, 1, 2); }
  });
  // Ön plan: çınar gövdesi, sokak lambası, sarkan sarmaşık
  function front(i) {
    const c = make(260, H), p = pen(c.getContext("2d")), r = rng(31 + i * 2246822519 >>> 0);
    for (let k = 0; k < 6; k++) {
      let x = r() * 250 + 5; const len = 8 + r() * 26;
      for (let y = 0; y < len; y += 4) { x += r() > .5 ? 1 : -1; p.R("#123d25", x, y, 1, 5); p.disc(r() > .5 ? "#1d5c30" : "#2b7a37", x + (y % 8 ? 2 : -2), y + 2, 2); }
    }
    const x = 60 + r() * 100;
    if (((i % 2) + 2) % 2) { // lamba
      p.R("#141c28", x, 80, 4, 136); p.R("#141c28", x - 3, 200, 10, 16); p.R("#141c28", x - 7, 76, 18, 4);
      p.R("#ffd97a", x - 4, 64, 12, 12); p.tri("#141c28", x + 2, 64, 18, 8);
    } else { // çınar
      p.R("#4a3020", x, 0, 24, 216); p.R("#2e1d14", x + 17, 0, 7, 216);
      for (let n = 0; n < 45; n++) p.R(r() > .5 ? "#6b4a2e" : "#2e1d14", x + r() * 20, r() * 210, 2, 6 + r() * 10);
      for (let n = 0; n < 8; n++) p.disc("#1d5c30", x + r() * 40 - 8, r() * 18, 10);
    }
    return c;
  }
  return { H, make, pen, sky, clouds, far, oldCity, bosphorus, shore, trees, ground, front };
})();
