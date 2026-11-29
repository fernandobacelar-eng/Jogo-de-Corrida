// Bateria Guia — tela principal e sequenciador.
import { audioContext, loadKit, hit, setVolume } from './drums.js';
import { PATTERNS, CATEGORIES, TRACK_ORDER, TRACK_LABEL, compile, makeFill } from './patterns.js';

const $ = (id) => document.getElementById(id);

// ---------- Preferências ----------
const store = {
  get(k, d) { try { const v = localStorage.getItem('bg:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('bg:' + k, JSON.stringify(v)); } catch { /* sem armazenamento */ } },
};

const BPM_MIN = 30, BPM_MAX = 260;
const opts = Object.assign({ count: true, crash: true, fill: 0, vol: 80, mute: {} }, store.get('opts', {}));
let patIndex = Math.max(0, PATTERNS.findIndex((p) => p.id === store.get('pattern', 'rock')));
let cp = compile(PATTERNS[patIndex]);
let bpm = store.get('bpm', cp.bpm);

const MUTE_GROUPS = { k: ['k'], s: ['s', 'st'], h: ['h', 'o', 'p'], c: ['c', 'r', 'b'], t: ['t1', 't2', 't3'] };
const isMuted = (id) => Object.entries(MUTE_GROUPS).some(([g, ids]) => opts.mute[g] && ids.includes(id));
const saveOpts = () => store.set('opts', opts);

// ---------- Andamentos ----------
const TEMPOS = [
  [40, 'Grave'], [60, 'Largo'], [66, 'Larghetto'], [76, 'Adagio'], [108, 'Andante'],
  [120, 'Moderato'], [156, 'Allegro'], [176, 'Vivace'], [200, 'Presto'], [999, 'Prestissimo'],
];
const tempoName = (b) => TEMPOS.find(([lim]) => b < lim)[1];
const CHIPS = [60, 70, 80, 90, 100, 110, 120, 130, 140, 160, 180];

// ---------- Sequenciador (agendador preciso com Web Audio) ----------
const seq = {
  playing: false, timer: 0, next: 0, step: 0, measure: 0, barSteps: null,
  countLeft: 0, countBeat: 0, crashNext: false, pending: null, queue: [],
};

function stepDur() { return 60 / bpm / cp.div; }
const perBar = () => cp.beats * cp.div;

function scheduleStep(when) {
  const per = perBar();
  const inBar = seq.step % per;
  if (inBar === 0) {
    if (seq.pending) {
      cp = seq.pending; seq.pending = null; seq.step = 0;
      renderPatternInfo();
    }
    const barInPat = Math.floor(seq.step / perBar());
    const fill = opts.fill && (seq.measure + 1) % opts.fill === 0;
    seq.barSteps = fill ? makeFill(cp, barInPat) : cp.steps.slice(barInPat * perBar(), (barInPat + 1) * perBar());
    seq.isFill = fill;
  }
  const i = seq.step % perBar();
  const events = seq.barSteps[i].slice();
  if (i === 0 && seq.crashNext) {
    if (opts.crash) events.push({ id: 'c', vel: 0.9 });
    seq.crashNext = false;
  }
  const lit = [];
  for (const e of events) {
    if (isMuted(e.id)) continue;
    hit(e.id, when, e.vel);
    lit.push(e.id);
  }
  seq.queue.push({ t: when, lit, step: seq.step, beat: Math.floor(i / cp.div), sub: i % cp.div, measure: seq.measure, fill: seq.isFill });
  if (i === perBar() - 1) {
    if (seq.isFill) seq.crashNext = true;
    seq.measure++;
  }
  seq.step = (seq.step + 1) % cp.n;
  seq.next += stepDur();
}

function scheduleCount(when) {
  const b = seq.countBeat;
  hit('st', when, b === 0 ? 1 : 0.75);
  seq.queue.push({ t: when, lit: ['st'], count: b + 1, beat: b, sub: 0 });
  seq.countBeat++;
  seq.countLeft--;
  // No 6/8 conta em colcheias; nos demais, um tempo por clique.
  seq.next += 60 / bpm;
}

function tick() {
  const ac = audioContext();
  while (seq.next < ac.currentTime + 0.12) {
    if (seq.countLeft > 0) scheduleCount(seq.next);
    else scheduleStep(seq.next);
  }
}

function start() {
  const ac = audioContext();
  seq.playing = true;
  seq.step = 0; seq.measure = 0; seq.queue = [];
  seq.countLeft = opts.count ? cp.beats : 0;
  seq.countBeat = 0;
  seq.crashNext = true;
  seq.next = ac.currentTime + 0.08;
  tick();
  seq.timer = setInterval(tick, 25);
  setPlayUi(true);
  keepAwake(true);
}

function stop() {
  seq.playing = false;
  clearInterval(seq.timer);
  seq.queue = [];
  setPlayUi(false);
  $('beats').querySelectorAll('i').forEach((d) => d.classList.remove('on'));
  $('grid').querySelectorAll('.now').forEach((c) => c.classList.remove('now'));
  $('count').style.opacity = 0;
  $('bar-info').textContent = '';
  keepAwake(false);
}

// ---------- Desenho: acender peças ----------
const PIECE_EL = { k: 'k', s: 's', st: 's', h: 'h', o: 'h', p: 'h', c: 'c', r: 'r', b: 'r', t1: 't1', t2: 't2', t3: 't3' };

function flash(id, vel = 1) {
  const g = $('pc-' + PIECE_EL[id]);
  if (!g) return;
  const glow = g.querySelector('.glow');
  glow.animate([{ opacity: Math.min(1, 0.45 + vel * 0.55) }, { opacity: 0 }], { duration: id === 'c' ? 420 : 240, easing: 'ease-out' });
  g.classList.add('on');
  clearTimeout(g._t);
  g._t = setTimeout(() => g.classList.remove('on'), 140);
  const wob = g.querySelector('.wob');
  if (wob) {
    const a = id === 'c' ? 6 : 2.5;
    wob.animate([{ transform: `rotate(${a}deg)` }, { transform: `rotate(${-a / 2}deg)` }, { transform: 'rotate(0)' }], { duration: id === 'c' ? 600 : 300, easing: 'ease-out' });
  }
  if (id === 'h' || id === 'p' || id === 'o') {
    const top = g.querySelector('.hh-top');
    if (id === 'o') top.animate([{ transform: 'translateY(-7px)' }, { transform: 'translateY(-7px)', offset: 0.7 }, { transform: 'translateY(0)' }], { duration: 300 });
    else top.animate([{ transform: 'translateY(1.5px)' }, { transform: 'translateY(0)' }], { duration: 90 });
  }
  if (id === 'k') {
    g.animate([{ transform: 'scale(1.025)' }, { transform: 'scale(1)' }], { duration: 160, easing: 'ease-out' });
  }
}

let acRef = null;
function frame() {
  const now = acRef.currentTime;
  while (seq.queue.length && seq.queue[0].t <= now) {
    const ev = seq.queue.shift();
    ev.lit.forEach((id) => flash(id));
    showBeat(ev);
  }
  requestAnimationFrame(frame);
}

function showBeat(ev) {
  if (ev.sub !== 0 && !ev.count) { markGrid(ev.step); return; }
  const dots = $('beats').querySelectorAll('i');
  dots.forEach((d, i) => d.classList.toggle('on', i === ev.beat));
  const cnt = $('count');
  if (ev.count) {
    cnt.textContent = ev.count;
    cnt.animate([{ opacity: 1, transform: 'scale(1.15)' }, { opacity: 0, transform: 'scale(.9)' }], { duration: Math.min(600, 60000 / bpm), fill: 'forwards' });
    $('bar-info').innerHTML = 'Contagem…';
    return;
  }
  markGrid(ev.step);
  $('bar-info').innerHTML = `Compasso <b>${ev.measure + 1}</b>${ev.fill ? ' · <b>virada</b>' : ''}`;
}

function markGrid(step) {
  const g = $('grid');
  g.querySelectorAll('.now').forEach((c) => c.classList.remove('now'));
  g.querySelectorAll(`[data-s="${step}"]`).forEach((c) => c.classList.add('now'));
}

// Tocar as peças com o dedo
document.querySelectorAll('#kit .pc').forEach((g) => {
  g.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    const pc = g.dataset.pc;
    let id = pc;
    if (pc === 'r' && e.target.classList.contains('bell')) id = 'b';
    if (pc === 's' && e.target.classList.contains('rim')) id = 's';
    hit(id, 0, 0.9);
    flash(id);
  });
});

// ---------- Ritmo ----------
function renderPatternInfo() {
  $('r-cat').textContent = `${cp.cat} · ${cp.sig}`;
  $('r-name').textContent = cp.name;
  $('r-desc').textContent = cp.desc;
  const acc = cp.accents || [0];
  $('beats').innerHTML = Array.from({ length: cp.beats }, (_, i) => `<i class="${acc.includes(i) ? 'acc' : ''}"></i>`).join('');
  renderGrid();
  renderSuggest();
}

function selectPattern(i) {
  patIndex = (i + PATTERNS.length) % PATTERNS.length;
  const next = compile(PATTERNS[patIndex]);
  store.set('pattern', next.id);
  if (seq.playing) {
    seq.pending = next;
    // mostra já o nome do novo ritmo; o som troca no próximo compasso
    $('r-name').textContent = next.name;
    $('r-cat').textContent = `${next.cat} · ${next.sig} · entra no próximo compasso`;
    $('r-desc').textContent = next.desc;
  } else {
    cp = next;
    renderPatternInfo();
  }
  renderSuggest(next);
  renderSheet();
  renderHome();
}

$('prev').addEventListener('click', () => selectPattern(patIndex - 1));
$('next').addEventListener('click', () => selectPattern(patIndex + 1));

function renderGrid() {
  const rows = TRACK_ORDER.filter((t) => cp.tracks[t]);
  const n = cp.n;
  const g = $('grid');
  g.style.gridTemplateColumns = `auto repeat(${n}, 14px)`;
  let html = '<span class="lab"></span>';
  for (let i = 0; i < n; i++) html += `<span class="num">${i % cp.div === 0 ? (Math.floor(i / cp.div) % cp.beats) + 1 : ''}</span>`;
  for (const t of rows) {
    const line = cp.tracks[t].replace(/[|\s]/g, '');
    html += `<span class="lab">${TRACK_LABEL[t]}</span>`;
    for (let i = 0; i < n; i++) {
      const ch = line[i] || '.';
      let cls = i % cp.div === 0 ? 'beat' : '';
      if (ch === 'X' || ch === 'b') cls = 'v1';
      else if (ch === 'x') cls = 'v2';
      else if (ch === 'g') cls = 'v3';
      else if (ch === 'o') cls = 'op';
      html += `<span class="c ${cls}" data-s="${i}"></span>`;
    }
  }
  g.innerHTML = html;
}

// Lista de ritmos (tela Ritmos)
function renderSheet() {
  $('rhythm-list').innerHTML = CATEGORIES.map((cat) => {
    const items = PATTERNS.map((p, i) => ({ p, i })).filter(({ p }) => p.cat === cat);
    return `<div class="cat-title">${cat}</div>` + items.map(({ p, i }) => `
      <button class="lesson-item r-item ${i === patIndex ? 'current' : ''}" data-i="${i}">
        <span class="lesson-num">${p.sig}</span>
        <span class="lesson-body"><b>${p.name}</b><small>${p.desc} · ${p.bpm} BPM</small></span>
        <span class="lesson-go">›</span>
      </button>`).join('');
  }).join('');
  $('rhythm-list').querySelectorAll('.r-item').forEach((b) => b.addEventListener('click', () => {
    selectPattern(+b.dataset.i);
    showScreen('tocar');
  }));
}
$('open-list').addEventListener('click', () => showScreen('ritmos'));

// ---------- Andamento ----------
function setBpm(b) {
  bpm = Math.max(BPM_MIN, Math.min(BPM_MAX, Math.round(b)));
  $('bpm').textContent = bpm;
  $('tempo-name').textContent = tempoName(bpm);
  $('slider').value = bpm;
  $('chips').querySelectorAll('button').forEach((c) => c.classList.toggle('current', +c.dataset.v === bpm));
  store.set('bpm', bpm);
  renderSuggest();
  renderHome();
}

function renderSuggest(p = seq.pending || cp) {
  const s = $('suggest');
  s.dataset.v = p.bpm;
  if (p.bpm === bpm) { s.textContent = `✓ Andamento sugerido`; s.disabled = true; }
  else { s.textContent = `Sugerido: ${p.bpm} BPM`; s.disabled = false; }
}
$('suggest').addEventListener('click', () => setBpm(+$('suggest').dataset.v));

$('chips').innerHTML = CHIPS.map((v) => `<button class="chip" data-v="${v}">${v}</button>`).join('');
$('chips').querySelectorAll('button').forEach((c) => c.addEventListener('click', () => setBpm(+c.dataset.v)));
$('slider').addEventListener('input', (e) => setBpm(+e.target.value));

function holdRepeat(el, fn) {
  let t1 = 0, t2 = 0;
  const end = () => { clearTimeout(t1); clearInterval(t2); };
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    fn();
    t1 = setTimeout(() => { t2 = setInterval(fn, 70); }, 400);
  });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => el.addEventListener(ev, end));
}
holdRepeat($('minus'), () => setBpm(bpm - 1));
holdRepeat($('plus'), () => setBpm(bpm + 1));

// Toque o tempo
const taps = [];
$('tap').addEventListener('pointerdown', () => {
  const t = performance.now();
  if (taps.length && t - taps[taps.length - 1] > 2000) taps.length = 0;
  taps.push(t);
  if (taps.length > 6) taps.shift();
  $('tap').classList.add('flash');
  setTimeout(() => $('tap').classList.remove('flash'), 90);
  if (!seq.playing) { hit('st', 0, 0.7); flash('st'); }
  if (taps.length >= 2) {
    const d = (taps[taps.length - 1] - taps[0]) / (taps.length - 1);
    setBpm(60000 / d);
  }
});

// ---------- Opções ----------
function renderOpts() {
  $('opt-count').classList.toggle('on', opts.count);
  $('opt-crash').classList.toggle('on', opts.crash);
  $('opt-count').setAttribute('aria-checked', opts.count);
  $('opt-crash').setAttribute('aria-checked', opts.crash);
  $('opt-fill').querySelectorAll('button').forEach((b) => b.classList.toggle('on', +b.dataset.v === opts.fill));
  $('mutes').querySelectorAll('button').forEach((b) => b.classList.toggle('off', !!opts.mute[b.dataset.g]));
  $('vol').value = opts.vol;
}
$('opt-count').addEventListener('click', () => { opts.count = !opts.count; saveOpts(); renderOpts(); });
$('opt-crash').addEventListener('click', () => { opts.crash = !opts.crash; saveOpts(); renderOpts(); });
$('opt-fill').querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { opts.fill = +b.dataset.v; saveOpts(); renderOpts(); }));
$('mutes').querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
  opts.mute[b.dataset.g] = !opts.mute[b.dataset.g]; saveOpts(); renderOpts();
}));
$('vol').addEventListener('input', (e) => { opts.vol = +e.target.value; setVolume((opts.vol / 100) * 1.0); saveOpts(); });

// ---------- Tela sempre acesa enquanto toca ----------
let wake = null;
async function keepAwake(on) {
  try {
    if (on && 'wakeLock' in navigator) wake = await navigator.wakeLock.request('screen');
    else if (!on && wake) { await wake.release(); wake = null; }
  } catch { /* não suportado */ }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && seq.playing) keepAwake(true); });

// ---------- Telas ----------
const SCREEN_TITLES = { inicio: 'Início', tocar: 'Bateria', ritmos: 'Ritmos', ajustes: 'Ajustes', guia: 'Guia' };
let screen = 'inicio';
function showScreen(name) {
  screen = name;
  document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('active', s.id === 'screen-' + name));
  document.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.screen === name));
  $('topbar-sub').textContent = SCREEN_TITLES[name];
  if (name === 'ritmos') {
    const on = $('rhythm-list').querySelector('.current');
    if (on) on.scrollIntoView({ block: 'center' });
  } else window.scrollTo(0, 0);
}
document.querySelectorAll('.nav-btn').forEach((b) => b.addEventListener('click', () => showScreen(b.dataset.screen)));
document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => showScreen(b.dataset.go)));

function toast(msg, ms = 3000) {
  const t = $('toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { t.hidden = true; }, ms);
}

function setPlayUi(on) {
  $('play').textContent = on ? '⏹ Parar' : '▶ Tocar';
  $('play').classList.toggle('on', on);
  $('home-continue').classList.toggle('on', on);
  $('home-continue').querySelector('.bc-kicker').textContent = on ? 'Tocando agora · toque para parar' : 'Continuar tocando';
}

// ---------- Início ----------
const TIPS = [
  'Comece mais devagar do que a música original e vá subindo de 5 em 5 BPM.',
  'Não sabe o andamento? Toque quatro vezes em "Toque o tempo" acompanhando a música.',
  'Bateristas: desligue em Ajustes a peça que vocês querem treinar e toquem no lugar dela.',
  'A virada a cada 4 ou 8 compassos ajuda a sentir onde começam as partes da música.',
  'Use fone de ouvido para ouvir bem o bumbo e a caixa.',
  'O samba, o pagode e a bossa nova são contados em 2, mas aqui aparecem em 4 tempos (dois compassos de 2/4).',
  'No 6/8, o andamento é contado em colcheias: seis batidas por compasso.',
  'Toque nas peças do desenho para ouvir o som de cada uma.',
];
function renderHome() {
  const p = seq.pending || cp;
  $('home-continue-title').textContent = `${p.name} · ${bpm} BPM`;
  const h = new Date().getHours();
  $('home-greet').textContent = h < 12 ? 'Bom dia!' : h < 18 ? 'Boa tarde!' : 'Boa noite!';
}
$('home-tip').textContent = TIPS[Math.floor(Date.now() / 86400000) % TIPS.length];
$('home-count').textContent = `${PATTERNS.length} levadas`;
$('home-continue').addEventListener('click', () => {
  if (seq.playing) { stop(); return; }
  showScreen('tocar');
  start();
});
$('home-metro').addEventListener('click', () => {
  selectPattern(PATTERNS.findIndex((p) => p.id === 'clique'));
  showScreen('tocar');
});

// ---------- Abertura e apresentação ----------
function runIntro() {
  const intro = $('intro');
  intro.classList.add('play');
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    intro.classList.add('out');
    setTimeout(() => {
      intro.hidden = true;
      startOnboarding(); // a apresentação aparece sempre que o app abre
    }, 450);
  };
  intro.addEventListener('click', finish);
  Promise.all([kitReady, new Promise((ok) => setTimeout(ok, 2800))]).then(finish);
}

function startOnboarding() {
  const onb = $('onb');
  onb.hidden = false;
  const slides = onb.querySelectorAll('.onb-slide');
  const dots = onb.querySelectorAll('#onb-dots i');
  let idx = 0;
  const go = (i) => {
    idx = Math.max(0, Math.min(slides.length - 1, i));
    $('onb-track').style.transform = `translateX(${-idx * 100}%)`;
    dots.forEach((dot, k) => dot.classList.toggle('on', k === idx));
    $('onb-next').textContent = idx === slides.length - 1 ? 'Começar' : 'Próximo';
  };
  const end = () => {
    store.set('onboarded', true);
    onb.classList.add('out');
    setTimeout(() => { onb.hidden = true; }, 400);
  };
  $('onb-next').onclick = () => (idx === slides.length - 1 ? end() : go(idx + 1));
  $('onb-skip').onclick = end;
  let x0 = null;
  onb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  onb.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) go(idx + (dx < 0 ? 1 : -1));
    x0 = null;
  });
}

// ---------- Começo ----------
$('play').addEventListener('click', () => (seq.playing ? stop() : start()));
document.addEventListener('keydown', (e) => { if (e.code === 'Space') { e.preventDefault(); $('play').click(); } });

renderPatternInfo();
renderSheet();
renderOpts();
setBpm(bpm);

const kitReady = loadKit().then(() => {
  setVolume(opts.vol / 100);
  acRef = audioContext();
  requestAnimationFrame(frame);
}).catch((err) => {
  toast('Não foi possível carregar os sons: ' + err.message, 8000);
});
runIntro();
