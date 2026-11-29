// Bateria Guia — sons da bateria sintetizados com Web Audio.
// Cada peça é "gravada" uma única vez (OfflineAudioContext) e depois tocada
// como amostra, o que deixa o som estável e leve para o celular.

let ac = null;
let master = null;
const buffers = {};
let noise = null;
let openHat = null; // chimbal aberto soando (para ser abafado pelo fechado)

export const PIECES = {
  k:  { name: 'Bumbo',           pan: 0, lvl: 0.9 },
  s:  { name: 'Caixa',           pan: -0.05, lvl: 0.72 },
  st: { name: 'Aro da caixa',    pan: -0.05, lvl: 0.9 },
  h:  { name: 'Chimbal',         pan: -0.35, lvl: 1.7 },
  o:  { name: 'Chimbal aberto',  pan: -0.35, lvl: 1.45 },
  p:  { name: 'Chimbal (pé)',    pan: -0.3, lvl: 1.7 },
  c:  { name: 'Prato de ataque', pan: -0.45, lvl: 0.72 },
  r:  { name: 'Prato de condução', pan: 0.4, lvl: 1.6 },
  b:  { name: 'Cúpula do prato', pan: 0.4, lvl: 1.05 },
  t1: { name: 'Tom 1',           pan: -0.15, lvl: 0.85 },
  t2: { name: 'Tom 2',           pan: 0.12, lvl: 0.85 },
  t3: { name: 'Surdo',           pan: 0.35, lvl: 0.85 },
};

export function audioContext() {
  if (!ac) {
    ac = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
    const comp = ac.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.knee.value = 8;
    comp.ratio.value = 4;
    comp.attack.value = 0.003;
    comp.release.value = 0.15;
    master = ac.createGain();
    master.gain.value = 0.8;
    master.connect(comp).connect(ac.destination);
  }
  if (ac.state === 'suspended') ac.resume();
  return ac;
}

export function setVolume(v) {
  audioContext();
  master.gain.setTargetAtTime(v, ac.currentTime, 0.02);
}

// ---------- Síntese ----------
function makeNoise(o) {
  const len = Math.floor(o.sampleRate * 2.5);
  const buf = o.createBuffer(1, len, o.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  return buf;
}

function env(o, peak, attack, decay, t = 0) {
  const g = o.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  return g;
}

function noiseSrc(o) {
  const n = o.createBufferSource();
  n.buffer = noise || (noise = makeNoise(o));
  return n;
}

function filt(o, type, freq, Q = 0.7) {
  const f = o.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = Q;
  return f;
}

// Banco metálico (osciladores quadrados em razões inarmônicas) para pratos.
function metal(o, base, dur, out) {
  const ratios = [2, 3, 4.16, 5.43, 6.79, 8.21];
  ratios.forEach((r) => {
    const os = o.createOscillator();
    os.type = 'square';
    os.frequency.value = base * r;
    os.connect(out);
    os.start(0);
    os.stop(dur);
  });
}

const SYNTH = {
  k(o) {
    const os = o.createOscillator();
    os.type = 'sine';
    os.frequency.setValueAtTime(170, 0);
    os.frequency.exponentialRampToValueAtTime(58, 0.06);
    os.frequency.exponentialRampToValueAtTime(42, 0.45);
    const g = env(o, 1, 0.002, 0.5);
    os.connect(g).connect(o.destination);
    os.start(0); os.stop(0.6);
    // ataque do batedor
    const n = noiseSrc(o);
    const ng = env(o, 0.35, 0.001, 0.018);
    n.connect(filt(o, 'lowpass', 2800)).connect(ng).connect(o.destination);
    n.start(0); n.stop(0.05);
    const os2 = o.createOscillator();
    os2.type = 'triangle';
    os2.frequency.setValueAtTime(110, 0);
    os2.frequency.exponentialRampToValueAtTime(50, 0.1);
    const g2 = env(o, 0.35, 0.002, 0.12);
    os2.connect(g2).connect(o.destination);
    os2.start(0); os2.stop(0.2);
  },
  s(o) {
    const os = o.createOscillator();
    os.type = 'triangle';
    os.frequency.setValueAtTime(205, 0);
    os.frequency.exponentialRampToValueAtTime(170, 0.06);
    const g = env(o, 0.7, 0.001, 0.12);
    os.connect(g).connect(o.destination);
    os.start(0); os.stop(0.2);
    const os2 = o.createOscillator();
    os2.type = 'sine';
    os2.frequency.value = 335;
    const g2 = env(o, 0.3, 0.001, 0.07);
    os2.connect(g2).connect(o.destination);
    os2.start(0); os2.stop(0.12);
    // esteira
    const n = noiseSrc(o);
    const hp = filt(o, 'highpass', 1400);
    const pk = filt(o, 'peaking', 4500, 1); pk.gain.value = 5;
    const ng = env(o, 0.85, 0.001, 0.24);
    n.connect(hp).connect(pk).connect(ng).connect(o.destination);
    n.start(0); n.stop(0.32);
  },
  st(o) {
    const n = noiseSrc(o);
    const ng = env(o, 1, 0.0008, 0.03);
    n.connect(filt(o, 'bandpass', 2300, 3)).connect(ng).connect(o.destination);
    n.start(0); n.stop(0.06);
    const os = o.createOscillator();
    os.type = 'triangle';
    os.frequency.value = 520;
    const g = env(o, 0.55, 0.0008, 0.05);
    os.connect(g).connect(o.destination);
    os.start(0); os.stop(0.1);
    const os2 = o.createOscillator();
    os2.type = 'square';
    os2.frequency.value = 1580;
    const g2 = env(o, 0.08, 0.0008, 0.02);
    os2.connect(g2).connect(o.destination);
    os2.start(0); os2.stop(0.05);
  },
  h(o) { hat(o, 0.055, 0.5, 7200); },
  o(o) { hat(o, 0.55, 0.45, 6800); },
  p(o) { hat(o, 0.04, 0.32, 5200); },
  c(o) {
    const g = env(o, 0.55, 0.002, 2.0);
    const hp = filt(o, 'highpass', 4200);
    metal(o, 61, 2.1, hp);
    hp.connect(g).connect(o.destination);
    const n = noiseSrc(o);
    const ng = env(o, 0.6, 0.001, 1.6);
    n.connect(filt(o, 'highpass', 3500)).connect(ng).connect(o.destination);
    n.start(0); n.stop(2.1);
    const n2 = noiseSrc(o);
    const ng2 = env(o, 0.5, 0.001, 0.08);
    n2.connect(filt(o, 'bandpass', 2500, 0.8)).connect(ng2).connect(o.destination);
    n2.start(0); n2.stop(0.1);
  },
  r(o) {
    const g = env(o, 0.28, 0.001, 1.1);
    const bp = filt(o, 'bandpass', 7000, 0.9);
    metal(o, 52, 1.2, bp);
    bp.connect(g).connect(o.destination);
    [3150, 4210, 5480].forEach((f, i) => {
      const os = o.createOscillator();
      os.type = 'sine'; os.frequency.value = f;
      const gg = env(o, 0.05 / (i + 1), 0.001, 1.0);
      os.connect(gg).connect(o.destination);
      os.start(0); os.stop(1.2);
    });
    const n = noiseSrc(o);
    const ng = env(o, 0.35, 0.0008, 0.035);
    n.connect(filt(o, 'highpass', 5000)).connect(ng).connect(o.destination);
    n.start(0); n.stop(0.06);
  },
  b(o) {
    [2350, 3540, 5180, 6990].forEach((f, i) => {
      const os = o.createOscillator();
      os.type = 'sine'; os.frequency.value = f;
      const gg = env(o, 0.28 / (i + 1), 0.001, 1.3 - i * 0.2);
      os.connect(gg).connect(o.destination);
      os.start(0); os.stop(1.4);
    });
    const g = env(o, 0.2, 0.001, 0.4);
    const hp = filt(o, 'highpass', 5000);
    metal(o, 70, 0.5, hp);
    hp.connect(g).connect(o.destination);
  },
  t1(o) { tom(o, 215, 0.42); },
  t2(o) { tom(o, 158, 0.5); },
  t3(o) { tom(o, 98, 0.7); },
};

function hat(o, decay, peak, hpf) {
  const g = env(o, peak, 0.001, decay);
  const bp = filt(o, 'bandpass', 10000, 0.8);
  const hp = filt(o, 'highpass', hpf);
  metal(o, 40, decay + 0.1, bp);
  bp.connect(hp).connect(g).connect(o.destination);
  const n = noiseSrc(o);
  const ng = env(o, peak * 0.45, 0.001, decay * 0.9);
  n.connect(filt(o, 'highpass', 8000)).connect(ng).connect(o.destination);
  n.start(0); n.stop(decay + 0.1);
}

function tom(o, f, dur) {
  const os = o.createOscillator();
  os.type = 'sine';
  os.frequency.setValueAtTime(f * 1.45, 0);
  os.frequency.exponentialRampToValueAtTime(f, 0.035);
  os.frequency.exponentialRampToValueAtTime(f * 0.78, dur);
  const g = env(o, 0.95, 0.002, dur);
  os.connect(g).connect(o.destination);
  os.start(0); os.stop(dur + 0.05);
  const os2 = o.createOscillator();
  os2.type = 'triangle';
  os2.frequency.setValueAtTime(f * 2.3, 0);
  os2.frequency.exponentialRampToValueAtTime(f * 1.6, 0.1);
  const g2 = env(o, 0.18, 0.002, 0.12);
  os2.connect(g2).connect(o.destination);
  os2.start(0); os2.stop(0.2);
  const n = noiseSrc(o);
  const ng = env(o, 0.3, 0.001, 0.04);
  n.connect(filt(o, 'lowpass', 2500)).connect(ng).connect(o.destination);
  n.start(0); n.stop(0.08);
}

const LEN = { k: 0.65, s: 0.35, st: 0.12, h: 0.18, o: 0.7, p: 0.15, c: 2.2, r: 1.25, b: 1.45, t1: 0.5, t2: 0.6, t3: 0.8 };

export async function loadKit() {
  const rate = audioContext().sampleRate;
  await Promise.all(Object.keys(SYNTH).map(async (id) => {
    const o = new OfflineAudioContext(1, Math.ceil(rate * LEN[id]), rate);
    noise = null;
    SYNTH[id](o);
    buffers[id] = await o.startRendering();
  }));
}

// Toca uma peça no instante "when" (tempo do AudioContext) com intensidade 0..1.
export function hit(id, when, vel = 1) {
  if (!buffers[id]) return;
  const a = audioContext();
  const t = Math.max(a.currentTime, when);
  const src = a.createBufferSource();
  src.buffer = buffers[id];
  const g = a.createGain();
  const v = Math.min(1.2, vel * (0.94 + Math.random() * 0.12));
  g.gain.value = v * v * PIECES[id].lvl;
  let node = src.connect(g);
  if (a.createStereoPanner) {
    const pn = a.createStereoPanner();
    pn.pan.value = PIECES[id].pan;
    node = node.connect(pn);
  }
  node.connect(master);
  if (id === 'h' || id === 'p') {
    if (openHat && openHat.t < t) openHat.g.gain.setTargetAtTime(0, t, 0.012);
    openHat = null;
  }
  if (id === 'o') openHat = { g, t };
  src.start(t);
}

// Para testes: pico de cada som gerado.
export function kitInfo() {
  return Object.fromEntries(Object.entries(buffers).map(([k, b]) => {
    const d = b.getChannelData(0); let m = 0; let e = 0;
    for (let i = 0; i < d.length; i++) { const a = Math.abs(d[i]); if (a > m) m = a; e += d[i] * d[i]; }
    return [k, { peak: +m.toFixed(2), rms: +Math.sqrt(e / d.length).toFixed(3) }];
  }));
}
