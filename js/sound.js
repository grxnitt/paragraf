// Звуки собираются на лету, без файлов. На айфоне молчат вместе с переключателем звука.

let ctx = null;
let out = null;
let muted = false;

export const mute = (v) => { muted = v; };
export function wake() {
  if (muted) return;
  try {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      out = ctx.createGain();
      out.gain.value = 0.5;
      out.connect(ctx.destination);
    }
    if (ctx.state !== 'running') ctx.resume();
  } catch { ctx = null; }
}

function tone({ f = 440, to = f, type = 'sine', at = 0, dur = 0.2, gain = 0.2, attack = 0.006, bend = null }) {
  const t = ctx.currentTime + at;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  if (bend) bend.forEach(([k, v]) => o.frequency.linearRampToValueAtTime(v, t + dur * k));
  else if (to !== f) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + dur + 0.03);
}
let noiseBuf = null;
function noise({ at = 0, dur = 0.3, gain = 0.2, type = 'lowpass', f = 900, to = f, q = 0.7, attack = 0.01 }) {
  if (!noiseBuf) {
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const t = ctx.currentTime + at;
  const s = ctx.createBufferSource();
  s.buffer = noiseBuf;
  s.loop = true;
  const b = ctx.createBiquadFilter();
  b.type = type;
  b.Q.value = q;
  b.frequency.setValueAtTime(f, t);
  if (to !== f) b.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(b).connect(g).connect(out);
  s.start(t, Math.random());
  s.stop(t + dur + 0.05);
}

const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const BANK = {
  click: () => { noise({ dur: 0.03, gain: 0.22, type: 'highpass', f: 2500 }); tone({ f: 1500, to: 900, dur: 0.04, gain: 0.05 }); },
  latch: () => { noise({ dur: 0.05, gain: 0.3, type: 'bandpass', f: 1800, q: 2 }); noise({ at: 0.07, dur: 0.05, gain: 0.25, type: 'bandpass', f: 1100, q: 2 }); },
  creak: () => tone({ type: 'sawtooth', f: 150, dur: 0.75, gain: 0.035, attack: 0.08, bend: [[0.2, 210], [0.35, 180], [0.6, 260], [0.8, 235], [1, 320]] }),
  whoosh: () => noise({ dur: 0.55, gain: 0.22, type: 'bandpass', f: 260, to: 1300, q: 0.8, attack: 0.16 }),
  knock: () => { tone({ f: 170, to: 70, dur: 0.16, gain: 0.55 }); noise({ dur: 0.05, gain: 0.3, f: 1400 }); },
  gavel: () => { tone({ f: 330, to: 140, dur: 0.12, gain: 0.5, type: 'triangle' }); noise({ dur: 0.05, gain: 0.4, type: 'bandpass', f: 1900, q: 1.4 }); },
  boom: () => { tone({ f: 110, to: 34, dur: 0.55, gain: 0.8 }); noise({ dur: 0.4, gain: 0.4, f: 700, to: 120 }); },
  rattle: () => [0, 0.06, 0.12, 0.18, 0.24].forEach((at) => noise({ at, dur: 0.035, gain: 0.24, type: 'bandpass', f: 1500 + Math.random() * 700, q: 3 })),
  meow: () => { tone({ type: 'triangle', f: 520, dur: 0.55, gain: 0.16, attack: 0.05, bend: [[0.25, 880], [0.55, 760], [1, 430]] }); tone({ type: 'sine', f: 1040, dur: 0.5, gain: 0.05, attack: 0.05, bend: [[0.25, 1760], [0.55, 1500], [1, 860]] }); },
  squeak: () => [0, 0.13].forEach((at) => tone({ at, f: 1900, to: 2700, dur: 0.09, gain: 0.1 })),
  hoot: () => [0, 0.28].forEach((at) => tone({ at, type: 'sine', f: 390, to: 330, dur: 0.24, gain: 0.2, attack: 0.04 })),
  ding: () => { tone({ f: 1318, dur: 0.9, gain: 0.2 }); tone({ at: 0.16, f: 1046, dur: 1.1, gain: 0.18 }); },
  beep: () => tone({ f: 740, dur: 0.07, gain: 0.08, type: 'square' }),
  pop: () => { tone({ f: 320, to: 900, dur: 0.08, gain: 0.25 }); noise({ dur: 0.22, gain: 0.2, type: 'highpass', f: 1800 }); },
  shine: () => [784, 988, 1175, 1568, 1976].forEach((f, i) => tone({ at: i * 0.07, f, dur: 0.6, gain: 0.09 })),
  splash: () => { noise({ dur: 1.7, gain: 0.5, f: 400, to: 1700, attack: 0.25 }); noise({ at: 0.9, dur: 1.4, gain: 0.25, f: 1500, to: 260, attack: 0.2 }); },
  drip: () => tone({ f: 900, to: 1700, dur: 0.07, gain: 0.13 }),
  gulp: () => [0, 0.1, 0.19].forEach((at, i) => tone({ at, f: 260 + i * 90, to: 520 + i * 120, dur: 0.08, gain: 0.13 })),
  paper: () => [0, 0.08, 0.17, 0.3, 0.42].forEach((at) => noise({ at, dur: 0.12, gain: 0.16, type: 'highpass', f: 2600 })),
  step: () => tone({ f: 210, to: 110, dur: 0.05, gain: 0.25 }),
  stamp: () => { tone({ f: 140, to: 55, dur: 0.2, gain: 0.7 }); noise({ dur: 0.07, gain: 0.3, f: 1000 }); },
  drone: () => { tone({ type: 'sawtooth', f: 55, to: 52, dur: 2.6, gain: 0.07, attack: 0.7 }); tone({ type: 'sawtooth', f: 58.3, to: 55, dur: 2.6, gain: 0.06, attack: 0.9 }); tone({ f: 233, to: 220, dur: 2.2, gain: 0.03, attack: 0.8 }); },
  thunder: () => { noise({ dur: 0.12, gain: 0.5, type: 'highpass', f: 1200 }); noise({ at: 0.06, dur: 1.5, gain: 0.6, f: 420, to: 60, attack: 0.03 }); },
  zip: () => noise({ dur: 0.55, gain: 0.2, type: 'bandpass', f: 900, to: 4200, q: 5, attack: 0.03 }),
  saw: () => { tone({ type: 'sawtooth', f: 92, dur: 1.15, gain: 0.09, attack: 0.05, bend: [[0.2, 150], [0.5, 128], [0.8, 158], [1, 96]] }); tone({ type: 'square', f: 47, dur: 1.15, gain: 0.05, attack: 0.05, bend: [[0.2, 76], [0.8, 80], [1, 48]] }); noise({ dur: 1.1, gain: 0.08, type: 'bandpass', f: 2600, q: 1.5, attack: 0.08 }); },
  scream: () => [[0, 1180], [0.05, 1420], [0.09, 990]].forEach(([at, f]) => tone({ at, type: 'triangle', f: f * 0.7, dur: 0.75, gain: 0.07, attack: 0.04, bend: [[0.15, f], [0.35, f * 0.97], [0.55, f * 1.03], [0.75, f * 0.96], [1, f * 0.72]] })),
  gas: () => noise({ dur: 0.42, gain: 0.26, type: 'highpass', f: 1500, to: 5200, attack: 0.02 }),
  slash: () => { noise({ dur: 0.18, gain: 0.3, type: 'bandpass', f: 5200, to: 1500, q: 1.2, attack: 0.01 }); tone({ f: 2900, to: 2500, dur: 0.4, gain: 0.05 }); },
  engine: () => { tone({ type: 'sawtooth', f: 62, dur: 1.4, gain: 0.1, attack: 0.06, bend: [[0.3, 128], [0.36, 92], [0.8, 190], [1, 120]] }); noise({ dur: 1.3, gain: 0.08, f: 300, to: 900, attack: 0.1 }); },
  siren: () => tone({ type: 'triangle', f: 620, dur: 1, gain: 0.07, attack: 0.05, bend: [[0.25, 1060], [0.5, 620], [0.75, 1060], [1, 620]] }),
  skid: () => noise({ dur: 0.5, gain: 0.2, type: 'bandpass', f: 1900, to: 1100, q: 7, attack: 0.03 }),
  mission: () => [[0, 392], [0.13, 523], [0.26, 659], [0.42, 784], [0.42, 523], [0.42, 1047]].forEach(([at, f]) => tone({ at, type: 'triangle', f, dur: at > 0.4 ? 1.2 : 0.22, gain: 0.13 })),
  scribble: () => [0, 0.09, 0.17, 0.29, 0.38].forEach((at) => noise({ at, dur: 0.07, gain: 0.1, type: 'bandpass', f: 3400 + Math.random() * 1400, q: 2 })),
  ring: () => seq(12, (i) => tone({ at: i * 0.06, f: i % 2 ? 1480 : 1180, dur: 0.09, gain: 0.12, type: 'triangle' })),
  static: () => { noise({ dur: 0.44, gain: 0.16, type: 'highpass', f: 900 }); noise({ at: 0.52, dur: 0.28, gain: 0.16, type: 'highpass', f: 900 }); },
  jingle: () => [[0, 523], [0.12, 659], [0.24, 784], [0.36, 659], [0.48, 784], [0.6, 1047]].forEach(([at, f]) => { tone({ at, type: 'square', f, dur: 0.14, gain: 0.045 }); tone({ at, type: 'triangle', f: f / 2, dur: 0.14, gain: 0.1 }); }),
  slide: () => { noise({ dur: 0.6, gain: 0.2, f: 500, to: 900, attack: 0.12 }); tone({ at: 0.56, f: 190, to: 90, dur: 0.12, gain: 0.35 }); },
  koto: () => [[0, 440], [0.16, 466], [0.32, 587], [0.52, 659], [0.72, 880], [0.86, 659]].forEach(([at, f]) => { tone({ at, type: 'triangle', f: f * 1.02, to: f, dur: 0.9, gain: 0.13, attack: 0.003 }); tone({ at, f: f * 2, dur: 0.35, gain: 0.04 }); }),
  crank: () => [0, 0.05, 0.1, 0.17].forEach((at) => noise({ at, dur: 0.03, gain: 0.28, type: 'bandpass', f: 1300, q: 4 })),
  dig: () => [0, 0.07].forEach((at) => noise({ at, dur: 0.09, gain: 0.3, type: 'bandpass', f: 700 + Math.random() * 500, q: 1.2 })),
  woof: () => [0, 0.2].forEach((at) => { tone({ at, type: 'sawtooth', f: 420, dur: 0.13, gain: 0.11, attack: 0.008, bend: [[0.3, 620], [1, 260]] }); noise({ at, dur: 0.08, gain: 0.16, type: 'bandpass', f: 1100, q: 1.5 }); }),
  rope: () => { noise({ dur: 0.16, gain: 0.2, type: 'bandpass', f: 500, to: 1500, q: 3 }); tone({ f: 190, to: 260, dur: 0.16, gain: 0.12 }); },
  groan: () => { tone({ type: 'sawtooth', f: 92, dur: 1.1, gain: 0.07, attack: 0.2, bend: [[0.3, 124], [0.6, 104], [1, 74]] }); tone({ type: 'triangle', f: 184, dur: 1, gain: 0.07, attack: 0.25, bend: [[0.3, 250], [0.6, 205], [1, 140]] }); },
  type: () => { noise({ dur: 0.03, gain: 0.34, type: 'bandpass', f: 2400, q: 1.6 }); tone({ f: 420, to: 210, dur: 0.05, gain: 0.12, type: 'square' }); },
  surf: () => { noise({ dur: 2, gain: 0.26, f: 300, to: 1300, attack: 0.7 }); noise({ at: 1.1, dur: 1.5, gain: 0.16, type: 'highpass', f: 1400, attack: 0.5 }); },
  bell: () => [[0, 784], [0.28, 988], [0.56, 1175], [1.5, 784], [1.78, 988], [2.06, 1175]].forEach(([at, f]) => { tone({ at, f, dur: 1.3, gain: 0.24 }); tone({ at, f: f * 2.01, dur: 0.7, gain: 0.05 }); }),
};

export function sfx(name) {
  if (muted || !ctx || ctx.state !== 'running') return;
  try { BANK[name]?.(); } catch { /* звук не обязателен */ }
}
