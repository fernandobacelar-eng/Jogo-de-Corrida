// Dados das notas e digitações da OCARINA de 12 furos em Dó (alto).
// Extensão: Lá4 (MIDI 69) a Fá6 (MIDI 89). Soa como escrito.
//
// Furos:
//   L1 L2 L3 L4  indicador, médio, anelar e mínimo esquerdos (frente)
//   R1 R2 R3 R4  indicador, médio, anelar e mínimo direitos (frente)
//   LT RT        polegares esquerdo e direito (furos de baixo)
//   LS RS        subfuros esquerdo e direito (pequenos, ao lado dos médios;
//                tampados escorregando o dedo médio para a frente)
//
// Naturais: a partir do Dó5 (os 10 furos principais tampados) abre-se um furo por vez:
// mínimo dir., anelar dir., médio dir., indicador dir., mínimo esq., anelar esq.,
// médio esq., indicador esq., polegar esq., polegar dir.
// Sustenidos: digitações cruzadas (variam um pouco conforme o fabricante).

export const INSTRUMENT = 'ocarina';
export const SOUNDING_OFFSET = 0;
// Nota usada para afinar: Lá5 (880 Hz), confortável de tocar.
export const TUNING_NOTE = 81;

export const KEY_INFO = {
  LT: { hand: 'L', name: 'Polegar (furo de baixo)' },
  L1: { hand: 'L', name: 'Indicador' },
  L2: { hand: 'L', name: 'Médio' },
  LS: { hand: 'L', name: 'Subfuro (médio, mais à frente)' },
  L3: { hand: 'L', name: 'Anelar' },
  L4: { hand: 'L', name: 'Mínimo' },
  RT: { hand: 'R', name: 'Polegar (furo de baixo)' },
  R1: { hand: 'R', name: 'Indicador' },
  R2: { hand: 'R', name: 'Médio' },
  RS: { hand: 'R', name: 'Subfuro (médio, mais à frente)' },
  R3: { hand: 'R', name: 'Anelar' },
  R4: { hand: 'R', name: 'Mínimo' },
};

export const KEY_ORDER = ['LT', 'L1', 'L2', 'LS', 'L3', 'L4', 'RT', 'R1', 'R2', 'RS', 'R3', 'R4'];

const NAMES = ['Dó', 'Dó♯', 'Ré', 'Ré♯', 'Mi', 'Fá', 'Fá♯', 'Sol', 'Sol♯', 'Lá', 'Lá♯', 'Si'];
const ALT_NAMES = [null, 'Ré♭', null, 'Mi♭', null, null, 'Sol♭', null, 'Lá♭', null, 'Si♭', null];
const LETTERS = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
const JIANPU = ['1', '♯1', '2', '♯2', '3', '4', '♯4', '5', '♯5', '6', '♯6', '7'];
const STEP = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6];

const ALL10 = ['LT', 'RT', 'L1', 'L2', 'L3', 'L4', 'R1', 'R2', 'R3', 'R4'];
const without = (...open) => ALL10.filter((k) => !open.includes(k));
// Naturais
const D5 = without('R4');
const E5 = without('R4', 'R3');
const F5 = without('R4', 'R3', 'R2');
const G5 = without('R4', 'R3', 'R2', 'R1');
const A5 = ['LT', 'RT', 'L1', 'L2', 'L3'];
const B5 = ['LT', 'RT', 'L1', 'L2'];
const C6 = ['LT', 'RT', 'L1'];
const D6 = ['LT', 'RT'];
const E6 = ['RT'];
const F = {
  69: [...ALL10, 'LS', 'RS'],
  70: [...ALL10, 'LS'],
  71: [...ALL10, 'RS'],
  72: [...ALL10],
  73: [...D5, 'RS'],
  74: D5,
  75: [...E5, 'RS'],
  76: E5,
  77: F5,
  78: [...G5, 'R3'],
  79: G5,
  80: [...A5, 'R3'],
  81: A5,
  82: [...B5, 'R3'],
  83: B5,
  84: C6,
  85: [...D6, 'R3'],
  86: D6,
  87: [...E6, 'R3'],
  88: E6,
  89: [],
};

const TIPS = {
  69: 'A nota mais grave: os 10 furos e os dois subfuros. Escorregue os médios para a frente para tampar furo e subfuro juntos. Sopro bem suave.',
  70: 'Os 10 furos e só o subfuro esquerdo. Digitação cruzada: confira na tabela da sua ocarina.',
  71: 'Os 10 furos e só o subfuro direito.',
  72: 'Dó: todos os 10 furos principais tampados (subfuros abertos). É a nota de referência da ocarina.',
  73: 'Sustenido cruzado: igual ao Ré, com o subfuro direito. Pode variar conforme o fabricante.',
  75: 'Sustenido cruzado: igual ao Mi, com o subfuro direito. Pode variar conforme o fabricante.',
  78: 'Fá♯ cruzado: igual ao Sol, com o anelar direito tampado.',
  80: 'Sol♯ cruzado: igual ao Lá, com o anelar direito tampado.',
  82: 'Si♭ cruzado: igual ao Si, com o anelar direito tampado.',
  85: 'Dó♯ agudo cruzado: só os polegares e o anelar direito.',
  86: 'Ré agudo: só os dois polegares tampados.',
  87: 'Ré♯ agudo cruzado: polegar direito e anelar direito.',
  88: 'Mi agudo: só o polegar direito.',
  89: 'Fá agudo: todos os furos abertos. Segure a ocarina com firmeza e sopre um pouco mais forte.',
};

export const MIN_MIDI = 69;
export const MAX_MIDI = 89;

export function register(midi) {
  if (midi <= 71) return { id: 1, name: 'grave (subfuros)', hint: 'Sopro muito suave: na ocarina, soprar forte sobe a afinação.' };
  if (midi <= 83) return { id: 2, name: 'média', hint: 'Sopro suave e constante. Ocarina desafina se você soprar forte demais.' };
  return { id: 3, name: 'aguda', hint: 'Sopro um pouco mais firme, sem exagerar. Segure bem a ocarina com os polegares.' };
}

export function noteInfo(midi) {
  const pc = ((midi % 12) + 12) % 12;
  const octave = Math.floor(midi / 12) - 1;
  const jOct = octave - 4;
  return {
    midi,
    pc,
    octave,
    name: NAMES[pc],
    altName: ALT_NAMES[pc],
    letter: LETTERS[pc] + octave,
    jianpu: JIANPU[pc],
    jianpuDots: jOct,
    step: STEP[pc] + octave * 7,
    sharp: NAMES[pc].includes('♯'),
    fingering: F[midi] || null,
    tip: TIPS[midi] || '',
    register: register(midi),
  };
}

export function fullName(midi) {
  const n = noteInfo(midi);
  return `${n.name}${n.octave}`;
}

export function allNotes() {
  const list = [];
  for (let m = MIN_MIDI; m <= MAX_MIDI; m++) list.push(noteInfo(m));
  return list;
}

export function midiToFreq(midi, a4 = 440) {
  return a4 * Math.pow(2, (midi + SOUNDING_OFFSET - 69) / 12);
}

export function freqToMidiFloat(freq, a4 = 440) {
  return 69 + 12 * Math.log2(freq / a4) - SOUNDING_OFFSET;
}

export function describeFingering(keys) {
  const left = [];
  const right = [];
  for (const k of KEY_ORDER) {
    if (!keys.includes(k)) continue;
    (KEY_INFO[k].hand === 'L' ? left : right).push(KEY_INFO[k].name);
  }
  return { left, right };
}

// Alternativas comuns de sustenidos (fabricantes diferentes).
export const ALT_FINGERINGS = [
  { midi: 73, keys: [...ALL10.filter((k) => k !== 'R4'), 'LS'], label: 'variante com o subfuro esquerdo' },
  { midi: 75, keys: [...ALL10.filter((k) => k !== 'R4' && k !== 'R3'), 'LS'], label: 'variante com o subfuro esquerdo' },
];

export function findByFingering(keys) {
  const sel = new Set(keys);
  const candidates = [];
  for (let m = MIN_MIDI; m <= MAX_MIDI; m++) candidates.push({ midi: m, keys: noteInfo(m).fingering, label: '' });
  candidates.push(...ALT_FINGERINGS);
  const results = candidates.map((c) => {
    const ref = new Set(c.keys);
    const missing = [...ref].filter((k) => !sel.has(k));
    const extra = [...sel].filter((k) => !ref.has(k));
    return { ...c, missing, extra, diff: missing.length + extra.length };
  });
  const exact = [];
  for (const r of results) if (r.diff === 0 && !exact.some((e) => e.midi === r.midi)) exact.push(r);
  const exactMidis = new Set(exact.map((r) => r.midi));
  const near = results
    .filter((r) => r.diff > 0 && r.diff <= 2 && !exactMidis.has(r.midi))
    .sort((a, b) => a.diff - b.diff || a.midi - b.midi);
  const nearUnique = [];
  const seen = new Set();
  for (const r of near) if (!seen.has(r.midi)) { seen.add(r.midi); nearUnique.push(r); }
  return { exact: exact.sort((a, b) => a.midi - b.midi), near: nearUnique.slice(0, 4) };
}
