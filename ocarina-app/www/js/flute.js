// Desenho da OCARINA de 12 furos (SVG), deitada como é segurada, com os furos tampados
// destacados, e a nota na pauta. Os furos dos polegares (embaixo) aparecem abaixo do corpo.

const SVGNS = 'http://www.w3.org/2000/svg';
let uid = 0;

const HOLES = [
  { id: 'L1', hand: 'left', x: 176, y: 96, r: 13, label: 'Ind.', finger: '1' },
  { id: 'L2', hand: 'left', x: 218, y: 82, r: 13, label: 'Méd.', finger: '2' },
  { id: 'LS', hand: 'left', x: 222, y: 112, r: 5.5, label: 'sub', small: true },
  { id: 'L3', hand: 'left', x: 260, y: 80, r: 12, label: 'Anel.', finger: '3' },
  { id: 'L4', hand: 'left', x: 298, y: 90, r: 10, label: 'Mín.', finger: '4' },
  { id: 'R1', hand: 'right', x: 346, y: 100, r: 13, label: 'Ind.', finger: '1' },
  { id: 'R2', hand: 'right', x: 388, y: 92, r: 13, label: 'Méd.', finger: '2' },
  { id: 'RS', hand: 'right', x: 392, y: 122, r: 5.5, label: 'sub', small: true },
  { id: 'R3', hand: 'right', x: 428, y: 98, r: 12, label: 'Anel.', finger: '3' },
  { id: 'R4', hand: 'right', x: 462, y: 114, r: 10, label: 'Mín.', finger: '4' },
  { id: 'LT', hand: 'left', x: 236, y: 206, r: 12, label: 'Polegar esq.', back: true },
  { id: 'RT', hand: 'right', x: 380, y: 206, r: 12, label: 'Polegar dir.', back: true },
];

function el(name, attrs = {}, parent) {
  const e = document.createElementNS(SVGNS, name);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (parent) parent.appendChild(e);
  return e;
}

export function createFlute(container, { onKeyTap } = {}) {
  const id = 'oc' + (++uid);
  const W = 560, H = 240;
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'flute-svg ocarina' + (onKeyTap ? ' interactive' : ''), role: 'img', 'aria-label': 'Desenho da ocarina com os furos' });
  const defs = el('defs', {}, svg);
  const clay = el('radialGradient', { id: id + 'clay', cx: '45%', cy: '30%', r: '75%' }, defs);
  [['0%', '#e9c39a'], ['45%', '#c98a55'], ['100%', '#7a4a26']].forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, clay));
  for (const hand of ['left', 'right']) {
    const g = el('radialGradient', { id: `${id}${hand}`, cx: '38%', cy: '30%', r: '80%' }, defs);
    el('stop', { offset: '0%', style: `stop-color: var(--${hand}-hi)` }, g);
    el('stop', { offset: '100%', style: `stop-color: var(--${hand})` }, g);
  }
  const glow = el('filter', { id: id + 'glow', x: '-60%', y: '-60%', width: '220%', height: '220%' }, defs);
  el('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: 3 }, glow);
  const shadow = el('filter', { id: id + 'sh', x: '-10%', y: '-20%', width: '120%', height: '150%' }, defs);
  el('feDropShadow', { dx: 0, dy: 5, stdDeviation: 5, 'flood-opacity': 0.4 }, shadow);

  // Rótulos das mãos
  const lh = el('g', { class: 'hand-bracket left' }, svg);
  el('path', { d: 'M160 30 h154', class: 'bracket-line' }, lh);
  el('text', { x: 237, y: 22, 'text-anchor': 'middle', class: 'hand-label' }, lh).textContent = 'MÃO ESQUERDA';
  const rh = el('g', { class: 'hand-bracket right' }, svg);
  el('path', { d: 'M330 30 h148', class: 'bracket-line' }, rh);
  el('text', { x: 404, y: 22, 'text-anchor': 'middle', class: 'hand-label' }, rh).textContent = 'MÃO DIREITA';

  // Corpo ("batata-doce") e bocal à esquerda
  const g = el('g', { filter: `url(#${id}sh)` }, svg);
  el('path', { d: 'M18 104 q-6 0 -6 8 v14 q0 8 6 8 h96 v-30 z', fill: `url(#${id}clay)`, class: 'oc-edge' }, g); // bocal
  el('path', { d: 'M100 120 C 100 62, 200 46, 330 52 C 450 58, 540 96, 540 128 C 540 168, 450 178, 330 176 C 210 174, 100 170, 100 120 z', fill: `url(#${id}clay)`, class: 'oc-edge' }, g); // corpo
  el('ellipse', { cx: 300, cy: 74, rx: 150, ry: 12, fill: '#fff', opacity: 0.12 }, g); // brilho
  el('rect', { x: 120, y: 98, width: 18, height: 12, rx: 2, fill: '#2b170a' }, svg); // janela
  el('path', { d: 'M120 110 h18 l-4 -4 h-10 z', fill: '#e9c39a' }, svg);
  el('rect', { x: 16, y: 114, width: 20, height: 6, rx: 3, fill: '#2b170a', opacity: 0.7 }, svg); // entrada de ar
  el('text', { x: 300, y: 228, 'text-anchor': 'middle', class: 'tiny-label' }, svg).textContent = '(furos dos polegares, embaixo da ocarina)';

  const nodes = {};
  for (const h of HOLES) {
    const grp = el('g', { class: `key ${h.hand}${h.back ? ' back' : ''}`, 'data-key': h.id }, svg);
    el('circle', { cx: h.x, cy: h.y, r: h.r + 5, class: 'halo', filter: `url(#${id}glow)` }, grp);
    el('circle', { cx: h.x, cy: h.y, r: h.r + 1.8, class: 'oc-rim' }, grp);
    el('circle', { cx: h.x, cy: h.y, r: h.r, class: 'oc-hole' + (h.back ? ' back' : '') }, grp);
    const fill = el('circle', { cx: h.x, cy: h.y, r: h.r, fill: `url(#${id}${h.hand})`, class: 'oc-fill' }, grp);
    if (h.finger) el('text', { x: h.x, y: h.y + 4.5, 'text-anchor': 'middle', class: 'finger-num' }, grp).textContent = h.finger;
    if (h.back) el('text', { x: h.x, y: h.y - h.r - 6, 'text-anchor': 'middle', class: 'key-label' }, grp).textContent = h.label;
    else if (h.small) el('text', { x: h.x + h.r + 4, y: h.y + 4, class: 'key-label tiny' }, grp).textContent = h.label;
    else el('text', { x: h.x, y: h.y - h.r - 6, 'text-anchor': 'middle', class: 'key-label' }, grp).textContent = h.label;
    if (onKeyTap) {
      const w = h.small ? 11 : h.r + 7;
      el('circle', { cx: h.x, cy: h.y, r: w, class: 'hit' }, grp);
      grp.addEventListener('click', () => onKeyTap(h.id));
    }
    nodes[h.id] = { grp, fill };
  }
  // subfuros por cima (recebem o toque antes dos furos grandes vizinhos)
  ['LS', 'RS'].forEach((k) => svg.appendChild(nodes[k].grp));

  container.innerHTML = '';
  container.appendChild(svg);

  return {
    show(keys) {
      const set = new Set(keys || []);
      for (const [kid, n] of Object.entries(nodes)) {
        const on = set.has(kid);
        n.grp.classList.toggle('pressed', on);
        n.fill.style.opacity = on ? 1 : 0;
      }
      const left = ['LT', 'L1', 'L2', 'LS', 'L3', 'L4'];
      svg.querySelector('.hand-bracket.left').classList.toggle('dim', ![...set].some((k) => left.includes(k)));
      svg.querySelector('.hand-bracket.right').classList.toggle('dim', ![...set].some((k) => !left.includes(k)));
    },
  };
}

// ---------- Pauta ----------

// Desenha a nota na clave de Sol. step = degrau diatônico absoluto (Dó4 = 28).
export function renderStaff(container, info) {
  const W = 120, H = 150;
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'staff-svg', role: 'img', 'aria-label': 'Nota na pauta' });
  const gap = 10;
  const bottomLineY = 100; // linha do Mi4 (step 30)
  const yOf = (step) => bottomLineY - (step - 30) * (gap / 2);
  for (let i = 0; i < 5; i++) {
    el('line', { x1: 8, x2: W - 8, y1: bottomLineY - i * gap, y2: bottomLineY - i * gap, class: 'staff-line' }, svg);
  }
  el('text', { x: 12, y: bottomLineY - 4, class: 'clef' }, svg).textContent = '𝄞';

  const step = info.step;
  const y = yOf(step);
  const x = 78;
  for (let s = 28; s >= step; s -= 2) if (s < 30) el('line', { x1: x - 12, x2: x + 12, y1: yOf(s), y2: yOf(s), class: 'staff-line' }, svg);
  for (let s = 40; s <= step; s += 2) el('line', { x1: x - 12, x2: x + 12, y1: yOf(s), y2: yOf(s), class: 'staff-line' }, svg);
  el('ellipse', { cx: x, cy: y, rx: 7, ry: 5, transform: `rotate(-20 ${x} ${y})`, class: 'note-head' }, svg);
  if (info.sharp) el('text', { x: x - 22, y: y + 6, class: 'accidental' }, svg).textContent = '♯';

  const top = Math.min(0, y - 12);
  const bottom = Math.max(H, y + 14);
  svg.setAttribute('viewBox', `0 ${top} ${W} ${bottom - top}`);
  container.innerHTML = '';
  container.appendChild(svg);
}
