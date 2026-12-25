// Ses dosyası yok: tüm efektler WebAudio ile üretilir.
let ac = null, out = null;
export function wake() {
  if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); out = ac.createGain(); out.gain.value = .5; out.connect(ac.destination); }
  if (ac.state === "suspended") ac.resume();
}
export function tone(freq, { dur = .25, type = "sine", vol = .4, to = freq, delay = 0 } = {}) {
  if (!ac) return;
  const t = ac.currentTime + delay, o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(g).connect(out); o.start(t); o.stop(t + dur + .05);
}
export const sfx = {
  coin: () => { tone(988, { dur: .09, type: "square", vol: .12 }); tone(1319, { dur: .22, type: "square", vol: .12, delay: .08 }); },
  note: f => { tone(f, { dur: .9, vol: .45 }); tone(f * 4, { dur: .18, vol: .08 }); },
  boom: () => { tone(150, { to: 45, dur: .4, vol: .8 }); },
  quack: () => { tone(520, { to: 260, dur: .16, type: "sawtooth", vol: .22 }); tone(470, { to: 220, dur: .16, type: "sawtooth", vol: .18, delay: .17 }); },
  clack: () => tone(1400 + Math.random() * 500, { to: 400, dur: .05, type: "triangle", vol: .3 }),
  thud: () => tone(120, { to: 60, dur: .12, type: "triangle", vol: .4 }),
  bell: () => { tone(1568, { dur: 1.2, vol: .25 }); tone(2349, { dur: .8, vol: .12 }); },
  ring: () => { for (let i = 0; i < 40; i++) tone(i % 2 ? 2100 : 1750, { dur: .06, type: "square", vol: .08, delay: i * .065 }); },
  click: () => tone(700, { to: 300, dur: .06, type: "square", vol: .2 }),
  whistle: () => { tone(740, { dur: .7, type: "triangle", vol: .2 }); tone(932, { dur: .7, type: "triangle", vol: .2 }); },
  boing: () => { tone(140, { to: 560, dur: .3, type: "triangle", vol: .5 }); tone(280, { to: 900, dur: .22, vol: .15, delay: .03 }); },
  jump: () => tone(300, { to: 620, dur: .12, vol: .15 }),
  win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, { dur: .5, type: "triangle", vol: .25, delay: i * .13 })),
};
