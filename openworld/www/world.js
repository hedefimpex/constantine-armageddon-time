"use strict";
// Dünyanın yerleşimi. Koordinatlar zemin düzlemindedir (x sağa, y aşağı/güneye).
const World = (() => {
  const SIZE = 2400, TOTAL = 30;
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const rr = (a, b) => a + rnd() * (b - a);

  const home = { x: 1200, y: 1150 }, pond = { x: 690, y: 760, rx: 170, ry: 125 };
  const glade = { x: 1800, y: 1760, r: 190 }, quarry = { x: 1870, y: 650, r: 170 }, camp = { x: 1345, y: 1235 };
  const paths = [
    [[1200, 1185], [1180, 1290], [1000, 1270], [870, 1100], [860, 930], [830, 850]],
    [[1180, 1290], [1330, 1340], [1450, 1500], [1650, 1560], [1780, 1700]],
    [[1330, 1340], [1520, 1190], [1560, 970], [1700, 820], [1840, 690]],
    [[1000, 1270], [860, 1450], [620, 1560], [480, 1780]],
  ];
  const segDist = (px, py, [ax, ay], [bx, by]) => {
    const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
    return Math.hypot(px - ax - dx * t, py - ay - dy * t);
  };
  const pathDist = (x, y) => Math.min(...paths.flatMap(p => p.slice(1).map((b, i) => segDist(x, y, p[i], b))));
  const inPond = (x, y, pad = 0) => ((x - pond.x) / (pond.rx + pad)) ** 2 + ((y - pond.y) / (pond.ry + pad)) ** 2 < 1;
  const nearHome = (x, y) => Math.hypot((x - home.x - 40) / 1.4, y - home.y - 40) < 150;

  const objects = [];
  // c: çarpışma daireleri [dx, dy, r]; h: üstünden atlanabilecek yükseklik
  const add = (n, x, y, extra = {}) => { const o = { n, x, y, ...extra }; objects.push(o); return o; };
  const pine = (x, y) => { const k = rnd(), n = k < .35 ? "pine1" : k < .72 ? "pine2" : "pine3"; add(n, x, y, { tree: true, c: [[0, -2, n === "pine3" ? 6 : 10]] }); };

  add("cabin", home.x, home.y, { c: [[-30, -2, 26], [0, -2, 26], [30, -2, 26]] });
  add("sign", 1140, 1262, { c: [[0, 0, 5]] });
  add("fire", camp.x, camp.y, { c: [[0, 0, 13]], h: 10 });
  add("log", camp.x - 2, camp.y + 46, { c: [[-16, 1, 8], [0, 0, 8], [16, -1, 8]], h: 13 });
  add("log", camp.x + 62, camp.y - 4, { c: [[-16, 1, 8], [0, 0, 8], [16, -1, 8]], h: 13 });
  for (let i = 0; i < 26; i++) { // gölet kıyısı
    const a = i / 26 * 6.283 + rr(-.08, .08);
    if (i % 2) add("rock2", pond.x + Math.cos(a) * (pond.rx + 10), pond.y + Math.sin(a) * (pond.ry + 10), { c: [[0, 0, 8]], h: 9 });
    else add("fern", pond.x + Math.cos(a) * (pond.rx + 18), pond.y + Math.sin(a) * (pond.ry + 18));
  }
  for (let i = 0; i < 46; i++) { // taş ocağı
    const a = rnd() * 6.283, r = Math.sqrt(rnd()) * quarry.r, x = quarry.x + Math.cos(a) * r, y = quarry.y + Math.sin(a) * r;
    if (pathDist(x, y) < 30) continue;
    if (rnd() < .4) add("rock1", x, y, { c: [[0, -2, 15]], h: 18 }); else add("rock2", x, y, { c: [[0, 0, 8]], h: 9 });
  }
  for (let i = 0; i < 60; i++) { // mantarlı açıklık
    const a = rnd() * 6.283, r = Math.sqrt(rnd()) * glade.r;
    add(rnd() < .55 ? "mush" : rnd() < .5 ? "flowerp" : "flowery", glade.x + Math.cos(a) * r, glade.y + Math.sin(a) * r);
  }
  // orman: ızgara üzerinde kaydırılmış noktalar, gürültüyle öbeklenir
  const clump = (x, y) => Math.sin(x / 190) * Math.cos(y / 230) + Math.sin((x + y) / 310 + 2) + Math.sin((x - 2 * y) / 420);
  for (let gy = 0; gy < SIZE; gy += 62) for (let gx = 0; gx < SIZE; gx += 62) {
    const x = gx + rr(-22, 22), y = gy + rr(-22, 22), edge = Math.min(x, y, SIZE - x, SIZE - y);
    if (edge < 130) { pine(x, y); if (rnd() < .5) pine(x + 30, y + 28); continue; } // dünya sınırı: sık orman
    if (inPond(x, y, 50) || nearHome(x, y) || pathDist(x, y) < 48 || Math.hypot(x - glade.x, y - glade.y) < glade.r || Math.hypot(x - quarry.x, y - quarry.y) < quarry.r) continue;
    const k = clump(x, y), p = rnd();
    if (k > .25 && p < .78) pine(x, y);
    else if (p < .04) add("stump", x, y, { c: [[0, -2, 12]], h: 18, chop: true });
    else if (p < .09) add("bush", x, y, { chop: true });
    else if (p < .12) add("rock1", x, y, { c: [[0, -2, 15]], h: 18 });
    else if (p < .145) add("log", x, y, { c: [[-16, 1, 8], [0, 0, 8], [16, -1, 8]], h: 13 });
    else if (p < .25) add("fern", x, y);
    else if (p < .33) add(rnd() < .5 ? "flowerp" : "flowery", x, y);
    else if (p < .35) add("mush", x, y);
    else if (k > -.6 && p > .965) pine(x, y);
  }

  // çarpışma için kaba ızgara
  const CELL = 100, grid = new Map(), key = (x, y) => Math.floor(x / CELL) + "," + Math.floor(y / CELL);
  for (const o of objects) if (o.c) { const k = key(o.x, o.y); (grid.get(k) || grid.set(k, []).get(k)).push(o); }
  function blocked(x, y, z) {
    if (x < 30 || y < 40 || x > SIZE - 30 || y > SIZE - 30 || inPond(x, y, -6)) return true;
    const cx = Math.floor(x / CELL), cy = Math.floor(y / CELL);
    for (let j = cy - 1; j <= cy + 1; j++) for (let i = cx - 1; i <= cx + 1; i++)
      for (const o of grid.get(i + "," + j) || []) {
        if (o.gone || (o.h && z > o.h)) continue;
        for (const [dx, dy, r] of o.c) if ((x - o.x - dx) ** 2 + (y - o.y - dy) ** 2 < (r + 5) ** 2) return true;
      }
    return false;
  }

  // 30 kozalak: birbirinden uzak, ulaşılabilir noktalar (ilk birkaçı simge yerlerde)
  const cones = [];
  for (const [x, y] of [[1150, 1240], [860, 920], [1800, 1760], [1885, 670], [1380, 1290], [480, 1790]]) cones.push({ x, y });
  for (let tries = 0; cones.length < TOTAL && tries < 20000; tries++) {
    const x = rr(180, SIZE - 180), y = rr(180, SIZE - 180);
    if (!blocked(x, y, 0) && !blocked(x + 16, y, 0) && !blocked(x - 16, y, 0) && !blocked(x, y + 20, 0) && cones.every(c => Math.hypot(c.x - x, c.y - y) > 230)) cones.push({ x, y });
  }
  cones.forEach((c, i) => c.id = i);
  objects.sort((a, b) => a.y - b.y);
  return { SIZE, home, pond, glade, quarry, camp, paths, objects, cones, blocked, inPond, rnd };
})();
