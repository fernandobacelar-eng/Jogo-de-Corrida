// Bateria Guia — ritmos.
// Cada linha é uma peça; cada caractere é uma subdivisão do tempo:
//   X = forte · x = normal · g = fraco (nota fantasma) · . = pausa
// Na linha do chimbal (h), "o" é chimbal aberto. Na linha da condução (r), "b" é a cúpula.
// "|" separa os tempos (só para facilitar a leitura).
// beats = tempos por compasso · div = subdivisões por tempo · bars = compassos da levada.

export const CATEGORIES = [
  'Rock e Pop',
  'Brasileiros',
  'Black music',
  'Latinos',
  'Jazz e Blues',
  'Compassos ternários',
  'Treino',
];

export const PATTERNS = [
  // ---------------- Rock e Pop ----------------
  {
    id: 'rock', name: 'Rock básico', cat: 'Rock e Pop', sig: '4/4', beats: 4, div: 4, bpm: 110,
    desc: 'A levada mais usada: chimbal em colcheias, caixa no 2 e no 4.',
    tracks: {
      h: 'X.x.|x.x.|X.x.|x.x.',
      s: '....|X...|....|X...',
      k: 'x...|....|x.x.|....',
    },
  },
  {
    id: 'poprock', name: 'Pop rock', cat: 'Rock e Pop', sig: '4/4', beats: 4, div: 4, bpm: 104,
    desc: 'Bumbo com antecipação, ótimo para pop e pop rock.',
    tracks: {
      h: 'X.x.|x.x.|X.x.|x.x.',
      s: '....|X...|....|X...',
      k: 'x...|...x|x.x.|....',
    },
  },
  {
    id: 'rock16', name: 'Rock em semicolcheias', cat: 'Rock e Pop', sig: '4/4', beats: 4, div: 4, bpm: 92,
    desc: 'Chimbal em semicolcheias, mais movimento.',
    tracks: {
      h: 'Xxxx|Xxxx|Xxxx|Xxxx',
      s: '....|X...|....|X...',
      k: 'x...|..x.|x.x.|....',
    },
  },
  {
    id: 'hardrock', name: 'Hard rock', cat: 'Rock e Pop', sig: '4/4', beats: 4, div: 4, bpm: 124,
    desc: 'Condução no prato e caixa forte.',
    tracks: {
      r: 'X.x.|X.x.|X.x.|X.x.',
      s: '....|X...|....|X...',
      k: 'x..x|....|x.x.|....',
      p: '....|x...|....|x...',
    },
  },
  {
    id: 'metal', name: 'Metal (pedal duplo)', cat: 'Rock e Pop', sig: '4/4', beats: 4, div: 4, bpm: 150,
    desc: 'Bumbo em semicolcheias contínuas.',
    tracks: {
      r: 'b...|b...|b...|b...',
      s: '....|X...|....|X...',
      k: 'xxxx|xxxx|xxxx|xxxx',
    },
  },
  {
    id: 'punk', name: 'Punk rock', cat: 'Rock e Pop', sig: '4/4', beats: 4, div: 2, bpm: 180,
    desc: 'Rápido e direto: caixa em todos os contratempos.',
    tracks: {
      h: 'xx|xx|xx|xx',
      s: '.X|.X|.X|.X',
      k: 'x.|x.|x.|x.',
    },
  },
  {
    id: 'balada', name: 'Balada pop', cat: 'Rock e Pop', sig: '4/4', beats: 4, div: 4, bpm: 72,
    desc: 'Lenta e cheia, para músicas românticas.',
    tracks: {
      h: 'x.x.|x.x.|x.x.|x.x.',
      s: '....|X...|....|X...',
      k: 'x...|...x|..x.|....',
    },
  },
  {
    id: 'baladaaro', name: 'Balada no aro', cat: 'Rock e Pop', sig: '4/4', beats: 4, div: 4, bpm: 66,
    desc: 'Toque suave com aro da caixa, ideal para voz e violão.',
    tracks: {
      h: 'x.x.|x.x.|x.x.|x.x.',
      st: '....|x...|....|x...',
      k: 'x...|....|x..x|....',
    },
  },
  {
    id: 'louvor', name: 'Louvor (tom groove)', cat: 'Rock e Pop', sig: '4/4', beats: 4, div: 4, bpm: 74,
    desc: 'Levada no surdo, muito usada em música gospel e worship.',
    tracks: {
      t3: 'x.x.|x.x.|x.x.|x.x.',
      s: '....|X...|....|X...',
      k: 'x...|....|x.x.|....',
      p: '..x.|..x.|..x.|..x.',
    },
  },
  {
    id: 'country', name: 'Country (trem)', cat: 'Rock e Pop', sig: '4/4', beats: 4, div: 4, bpm: 112,
    desc: 'Caixa contínua com acentos no 2 e no 4.',
    tracks: {
      s: 'gggg|Xggg|gggg|Xggg',
      k: 'x...|....|x...|....',
      p: '....|x...|....|x...',
    },
  },
  {
    id: 'rocknroll', name: 'Rock anos 50', cat: 'Rock e Pop', sig: '4/4', beats: 4, div: 3, bpm: 160,
    desc: 'Balanço (shuffle) do rock and roll.',
    tracks: {
      h: 'x.x|x.x|x.x|x.x',
      s: '...|X..|...|X..',
      k: 'x..|..x|x..|...',
    },
  },

  // ---------------- Brasileiros ----------------
  {
    id: 'samba', name: 'Samba', cat: 'Brasileiros', sig: '2/4', beats: 4, div: 4, bpm: 100,
    desc: 'Bumbo imitando o surdo, aro fazendo o tamborim.',
    tracks: {
      h: 'xgxx|xgxx|xgxx|xgxx',
      st: 'x.x.|.x.x|.x.x|.x.x',
      k: 'x..x|X..x|x..x|X..x',
    },
  },
  {
    id: 'pagode', name: 'Pagode', cat: 'Brasileiros', sig: '2/4', beats: 4, div: 4, bpm: 92,
    desc: 'Samba mais cadenciado, com o aro marcando o partido-alto.',
    tracks: {
      h: 'g.x.|g.x.|g.x.|g.x.',
      st: '.x..|x..x|.x.x|..x.',
      k: 'x..x|X...|x..x|X...',
    },
  },
  {
    id: 'bossa', name: 'Bossa nova', cat: 'Brasileiros', sig: '2/4', beats: 4, div: 4, bars: 2, bpm: 132,
    desc: 'Aro fazendo a clave da bossa, bumbo leve.',
    tracks: {
      h: 'x.x.|x.x.|x.x.|x.x.|x.x.|x.x.|x.x.|x.x.',
      st: 'x..x|..x.|..x.|.x..|..x.|.x..|x...|....',
      k: 'x..x|x..x|x..x|x..x|x..x|x..x|x..x|x..x',
    },
  },
  {
    id: 'baiao', name: 'Baião', cat: 'Brasileiros', sig: '2/4', beats: 4, div: 4, bpm: 92,
    desc: 'Bumbo fazendo a zabumba, chimbal imitando o triângulo.',
    tracks: {
      h: 'xxox|xxox|xxox|xxox',
      s: '....|..X.|....|..X.',
      k: 'x..x|....|x..x|....',
    },
  },
  {
    id: 'xote', name: 'Xote', cat: 'Brasileiros', sig: '4/4', beats: 4, div: 4, bpm: 82,
    desc: 'Forró cadenciado, para dançar agarradinho.',
    tracks: {
      h: 'x.x.|x.x.|x.x.|x.x.',
      s: '....|X..g|....|X...',
      k: 'x..x|....|x..x|..x.',
    },
  },
  {
    id: 'arrasta', name: 'Arrasta-pé', cat: 'Brasileiros', sig: '2/4', beats: 4, div: 2, bpm: 140,
    desc: 'Forró rápido de festa junina.',
    tracks: {
      h: '.x|.x|.x|.x',
      s: '.X|.X|.X|.X',
      k: 'x.|x.|x.|x.',
    },
  },
  {
    id: 'sertanejo', name: 'Sertanejo', cat: 'Brasileiros', sig: '4/4', beats: 4, div: 4, bpm: 88,
    desc: 'Levada pop do sertanejo atual.',
    tracks: {
      h: 'x.x.|x.x.|x.x.|x.x.',
      s: '....|X...|....|X...',
      k: 'x..x|....|x..x|..x.',
    },
  },
  {
    id: 'axe', name: 'Axé', cat: 'Brasileiros', sig: '4/4', beats: 4, div: 4, bpm: 130,
    desc: 'Pulsação forte do carnaval baiano.',
    tracks: {
      h: '..x.|..x.|..x.|..x.',
      s: '....|X..x|....|X.x.',
      k: 'x...|x..x|x...|x..x',
    },
  },
  {
    id: 'marchinha', name: 'Marchinha', cat: 'Brasileiros', sig: '2/4', beats: 2, div: 4, bpm: 130,
    desc: 'Marcha de carnaval.',
    tracks: {
      s: 'g.Xg|g.Xg',
      k: 'x...|x...',
      p: '..x.|..x.',
    },
  },

  // ---------------- Black music ----------------
  {
    id: 'funk', name: 'Funk', cat: 'Black music', sig: '4/4', beats: 4, div: 4, bpm: 100,
    desc: 'Semicolcheias no chimbal e notas fantasmas na caixa.',
    tracks: {
      h: 'Xxxx|Xxxx|Xxxx|Xxox',
      s: '....|X..g|.g..|X..g',
      k: 'x.x.|....|..x.|.x..',
    },
  },
  {
    id: 'soul', name: 'Soul / Motown', cat: 'Black music', sig: '4/4', beats: 4, div: 4, bpm: 112,
    desc: 'Caixa em todos os tempos, bem dançante.',
    tracks: {
      h: 'x.x.|x.x.|x.x.|x.x.',
      s: 'X...|X...|X...|X...',
      k: 'x.x.|....|x.x.|....',
    },
  },
  {
    id: 'disco', name: 'Disco', cat: 'Black music', sig: '4/4', beats: 4, div: 4, bpm: 118,
    desc: 'Bumbo em todos os tempos e chimbal aberto no contratempo.',
    tracks: {
      h: 'x.o.|x.o.|x.o.|x.o.',
      s: '....|X...|....|X...',
      k: 'x...|x...|x...|x...',
    },
  },
  {
    id: 'hiphop', name: 'Hip hop', cat: 'Black music', sig: '4/4', beats: 4, div: 4, bpm: 90,
    desc: 'Levada "boom bap" pesada.',
    tracks: {
      h: 'x.x.|x.x.|x.x.|x.x.',
      s: '....|X...|....|X...',
      k: 'x...|...x|..x.|.x..',
    },
  },
  {
    id: 'reggae', name: 'Reggae', cat: 'Black music', sig: '4/4', beats: 4, div: 4, bpm: 76,
    desc: '"One drop": bumbo e aro juntos no tempo 3.',
    tracks: {
      h: 'x.x.|x.x.|x.x.|x.xo',
      st: '....|....|X...|....',
      k: '....|....|X...|....',
    },
  },
  {
    id: 'reggaeton', name: 'Reggaeton', cat: 'Black music', sig: '4/4', beats: 4, div: 4, bpm: 95,
    desc: 'O ritmo "dembow".',
    tracks: {
      h: 'x.x.|x.x.|x.x.|x.x.',
      s: '...X|..X.|...X|..X.',
      k: 'x...|x...|x...|x...',
    },
  },

  // ---------------- Latinos ----------------
  {
    id: 'bolero', name: 'Bolero', cat: 'Latinos', sig: '4/4', beats: 4, div: 4, bpm: 80,
    desc: 'Romântico, com aro e surdo.',
    tracks: {
      h: 'x.x.|x.x.|x.x.|x.x.',
      st: '....|x...|....|x.x.',
      t3: '....|....|....|..x.',
      k: 'x...|....|x..x|....',
    },
  },
  {
    id: 'chacha', name: 'Cha-cha-chá', cat: 'Latinos', sig: '4/4', beats: 4, div: 4, bpm: 120,
    desc: 'Cúpula do prato marcando os tempos e o "cha-cha-chá" no fim.',
    tracks: {
      r: 'b...|b...|b...|b...',
      st: '....|x...|....|x.x.',
      t2: '....|....|....|x...',
      t3: '....|....|....|..x.',
      k: 'x...|....|x...|....',
    },
  },
  {
    id: 'salsa', name: 'Salsa', cat: 'Latinos', sig: '4/4', beats: 4, div: 2, bars: 2, bpm: 180,
    desc: 'Clave de son 2-3 no aro e cúpula conduzindo.',
    tracks: {
      r: 'b.|b.|b.|b.|b.|b.|b.|b.',
      st: '..|x.|x.|..|x.|.x|..|x.',
      k: '..|.x|..|x.|..|.x|..|x.',
    },
  },
  {
    id: 'rumba', name: 'Rumba / Tango', cat: 'Latinos', sig: '4/4', beats: 4, div: 4, bpm: 104,
    desc: 'Marcação "3-3-2" típica.',
    tracks: {
      h: 'x.x.|x.x.|x.x.|x.x.',
      st: 'x..x|..x.|x..x|..x.',
      k: 'x..x|..x.|x..x|..x.',
    },
  },

  // ---------------- Jazz e Blues ----------------
  {
    id: 'shuffle', name: 'Shuffle / Blues', cat: 'Jazz e Blues', sig: '4/4', beats: 4, div: 3, bpm: 92,
    desc: 'Balanço em tercinas, base do blues.',
    tracks: {
      h: 'x.x|x.x|x.x|x.x',
      s: '...|X.g|...|X.g',
      k: 'x..|...|x.x|...',
    },
  },
  {
    id: 'blues128', name: 'Blues lento 12/8', cat: 'Jazz e Blues', sig: '12/8', beats: 4, div: 3, bpm: 60,
    desc: 'Tercinas contínuas no chimbal.',
    tracks: {
      h: 'xxx|xxx|xxx|xxx',
      s: '...|X..|...|X..',
      k: 'x..|...|x.x|...',
    },
  },
  {
    id: 'swing', name: 'Swing / Jazz', cat: 'Jazz e Blues', sig: '4/4', beats: 4, div: 3, bpm: 140,
    desc: 'Condução de jazz no prato, chimbal com o pé no 2 e no 4.',
    tracks: {
      r: 'X..|x.x|X..|x.x',
      p: '...|x..|...|x..',
      k: 'g..|g..|g..|g..',
    },
  },

  // ---------------- Compassos ternários ----------------
  {
    id: 'valsa', name: 'Valsa', cat: 'Compassos ternários', sig: '3/4', beats: 3, div: 2, bpm: 120,
    desc: 'Bumbo no 1, chimbal e aro no 2 e no 3.',
    tracks: {
      h: 'x.|x.|x.',
      st: '..|x.|x.',
      k: 'x.|..|..',
    },
  },
  {
    id: 'valsajazz', name: 'Valsa jazz', cat: 'Compassos ternários', sig: '3/4', beats: 3, div: 3, bpm: 150,
    desc: 'Condução de jazz em três tempos.',
    tracks: {
      r: 'X..|x.x|x..',
      p: '...|x..|...',
      k: 'g..|...|...',
    },
  },
  {
    id: 'balada68', name: 'Balada 6/8', cat: 'Compassos ternários', sig: '6/8', beats: 6, div: 1, bars: 2, bpm: 132, accents: [0, 3],
    desc: 'Toada lenta em seis por oito (andamento em colcheias).',
    tracks: {
      h: 'x|x|x|x|x|x|x|x|x|x|x|x',
      s: '.|.|.|X|.|.|.|.|.|X|.|.',
      k: 'x|.|.|.|.|.|x|.|x|.|.|.',
    },
  },
  {
    id: 'rock68', name: 'Rock 6/8', cat: 'Compassos ternários', sig: '6/8', beats: 6, div: 1, bpm: 160, accents: [0, 3],
    desc: 'Seis por oito com pegada de rock.',
    tracks: {
      r: 'X|x|x|X|x|x',
      s: '.|.|.|X|.|.',
      k: 'x|.|x|.|.|.',
    },
  },

  // ---------------- Treino ----------------
  {
    id: 'clique', name: 'Metrônomo no aro', cat: 'Treino', sig: '4/4', beats: 4, div: 1, bpm: 80,
    desc: 'Só o aro marcando os tempos, como um metrônomo.',
    tracks: { st: 'X|x|x|x' },
  },
  {
    id: 'clique3', name: 'Metrônomo 3/4', cat: 'Treino', sig: '3/4', beats: 3, div: 1, bpm: 80,
    desc: 'Aro marcando três tempos.',
    tracks: { st: 'X|x|x' },
  },
  {
    id: 'chimbal', name: 'Só chimbal', cat: 'Treino', sig: '4/4', beats: 4, div: 2, bpm: 90,
    desc: 'Chimbal em colcheias, acento no primeiro tempo.',
    tracks: { h: 'Xx|xx|xx|xx' },
  },
  {
    id: 'bumbocaixa', name: 'Bumbo e caixa', cat: 'Treino', sig: '4/4', beats: 4, div: 1, bpm: 90,
    desc: 'Bumbo no 1 e no 3, caixa no 2 e no 4.',
    tracks: { k: 'x|.|x|.', s: '.|X|.|X' },
  },
];

// Peças que aparecem no desenho para cada linha.
export const TRACK_ORDER = ['c', 'r', 'h', 'p', 't1', 't2', 't3', 's', 'st', 'k'];
export const TRACK_LABEL = { c: 'Ataque', r: 'Condução', h: 'Chimbal', p: 'Chimbal pé', t1: 'Tom 1', t2: 'Tom 2', t3: 'Surdo', s: 'Caixa', st: 'Aro', k: 'Bumbo' };
export const VEL = { X: 1, x: 0.78, o: 0.8, b: 0.85, g: 0.34 };

// Converte as linhas de texto em passos: steps[i] = [{ id, vel }]
export function compile(p) {
  const bars = p.bars || 1;
  const n = p.beats * p.div * bars;
  const steps = Array.from({ length: n }, () => []);
  for (const [tr, line] of Object.entries(p.tracks)) {
    const s = line.replace(/[|\s]/g, '');
    if (s.length !== n) console.warn(`Ritmo ${p.id}: linha ${tr} tem ${s.length} passos (esperado ${n})`);
    for (let i = 0; i < n && i < s.length; i++) {
      const ch = s[i];
      if (ch === '.') continue;
      let id = tr;
      if (tr === 'h' && ch === 'o') id = 'o';
      if (tr === 'r' && ch === 'b') id = 'b';
      steps[i].push({ id, vel: VEL[ch] ?? 0.78, tr });
    }
  }
  return { ...p, bars, n, steps };
}

// Virada genérica no fim do compasso: caixa descendo pelos tons.
export function makeFill(cp, barIndexInPattern) {
  const per = cp.beats * cp.div;
  const base = barIndexInPattern * per;
  const fillBeats = cp.div === 1 ? Math.max(1, Math.floor(cp.beats / 2)) : (cp.beats >= 4 ? 2 : 1);
  const len = fillBeats * cp.div;
  const start = base + per - len;
  const steps = cp.steps.slice(base, base + per).map((s) => s.slice());
  const seq = ['s', 't1', 't2', 't3'];
  for (let i = 0; i < len; i++) {
    const idx = start - base + i;
    steps[idx] = steps[idx].filter((e) => e.id === 'k' || e.id === 'p');
    const piece = seq[Math.min(3, Math.floor((i * 4) / len))];
    const onBeat = i % cp.div === 0;
    steps[idx].push({ id: piece, vel: onBeat ? 0.95 : 0.75, tr: piece });
    if (i === 0 && !steps[idx].some((e) => e.id === 'k')) steps[idx].push({ id: 'k', vel: 0.8, tr: 'k' });
  }
  return steps;
}
