// Gera imagens PROVISÓRIAS do Ocarina Guia (logotipo, apresentação e Início).
// Uso (na pasta doce-app): node tools/gerar-provisorias.cjs
const { chromium } = require('playwright');
const path = require('path');
const IMG = path.join(__dirname, '../www/img');
const SRC = path.join(__dirname, '../assets-src');

// Ocarina estilizada (deitada), centrada na origem, ~250 de largura.
function ocarina(colors = {}) {
  const holes = colors.holes || [];
  const hs = [[-62, -12, 9], [-34, -21, 9], [-6, -22, 8], [20, -16, 7], [46, -8, 9], [74, -12, 9], [100, -8, 8], [122, 2, 7]];
  return `
    <path d="M-150 -14 q-5 0 -5 6 v12 q0 6 5 6 h50 v-24z" fill="url(#clay)" stroke="#6a3a18"/>
    <path d="M-110 0 C -110 -40, -40 -52, 30 -50 C 110 -48, 150 -20, 150 2 C 150 30, 100 42, 20 40 C -50 38, -110 36, -110 0z" fill="url(#clay)" stroke="#6a3a18" stroke-width="1.2"/>
    <rect x="-98" y="-10" width="13" height="9" rx="2" fill="#2b170a"/>
    ${hs.map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${holes[i] || '#24120a'}" stroke="#e0b285" stroke-width="1.5"/>`).join('')}
    <circle cx="-30" cy="4" r="3.5" fill="#24120a"/><circle cx="78" cy="10" r="3.5" fill="#24120a"/>`;
}
const DEFS = `<defs>
  <radialGradient id="clay" cx=".45" cy=".3" r=".8"><stop offset="0" stop-color="#e9c39a"/><stop offset=".45" stop-color="#c98a55"/><stop offset="1" stop-color="#7a4a26"/></radialGradient>
  <linearGradient id="ivory" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b89a66"/><stop offset=".25" stop-color="#fbf1da"/><stop offset=".5" stop-color="#efe0bd"/><stop offset="1" stop-color="#a8875a"/></linearGradient>
  <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9b8"/><stop offset=".45" stop-color="#f5b13a"/><stop offset="1" stop-color="#b8740a"/></linearGradient>
  <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3a1e"/><stop offset=".35" stop-color="#a0703f"/><stop offset="1" stop-color="#3e2612"/></linearGradient>
  <radialGradient id="bg" cx=".65" cy=".35" r=".9"><stop offset="0" stop-color="#1f3170"/><stop offset=".55" stop-color="#0f1733"/><stop offset="1" stop-color="#070b17"/></radialGradient>
  <radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#3f7bff" stop-opacity=".55"/><stop offset="1" stop-color="#3f7bff" stop-opacity="0"/></radialGradient>
  <filter id="sh"><feDropShadow dx="0" dy="8" stdDeviation="8" flood-opacity=".5"/></filter>
</defs>`;
const TAG = `<text x="626" y="350" text-anchor="end" font-family="system-ui,Roboto,sans-serif" font-size="11" fill="#8e98b3" opacity=".7">imagem provisória</text>`;
const BL = '#3f7bff', GD = '#f5a524';
const scene = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">${DEFS}<rect width="640" height="360" fill="url(#bg)"/><circle cx="320" cy="180" r="200" fill="url(#glow)"/>${inner}${TAG}</svg>`;

const scenes = {
  'onb-afinar': scene(`
    <g transform="translate(220 240)"><path d="M-120 0 A120 120 0 0 1 120 0" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="26" stroke-linecap="round"/>
    <path d="M-120 0 A120 120 0 0 1 120 0" fill="none" stroke="#34d399" stroke-width="8" stroke-dasharray="40 400" stroke-dashoffset="-168" stroke-linecap="round"/>
    <path d="M-120 0 A120 120 0 0 1 120 0" fill="none" stroke="#3f7bff" stroke-width="5" opacity=".6"/>
    <line x1="0" y1="0" x2="10" y2="-104" stroke="url(#gold)" stroke-width="6" stroke-linecap="round"/><circle r="12" fill="#1c2542" stroke="#f5a524" stroke-width="3"/></g>
    <g transform="translate(455 255) scale(.95)" filter="url(#sh)">${ocarina()}</g>`),
  'onb-digitacao': scene(`<g transform="translate(320 255) scale(.95)" filter="url(#sh)">${ocarina({ holes: [BL, BL, BL, GD, GD] })}</g>
    `),
  'onb-escuta': scene(`<g transform="translate(200 255) scale(.95)" filter="url(#sh)">${ocarina()}</g>
    <g fill="none" stroke-linecap="round"><path d="M300 150 a40 40 0 0 1 0 60" stroke="#3f7bff" stroke-width="6"/><path d="M325 130 a70 70 0 0 1 0 100" stroke="#9dbeff" stroke-width="5" opacity=".7"/><path d="M350 112 a100 100 0 0 1 0 136" stroke="#f5a524" stroke-width="4" opacity=".6"/></g>
    <rect x="400" y="90" width="110" height="200" rx="18" fill="#141c35" stroke="#5e6678" stroke-width="3" filter="url(#sh)"/><rect x="410" y="104" width="90" height="172" rx="10" fill="#1d2a52"/>
    <path d="M436 170 l14 14 l28 -30" fill="none" stroke="#34d399" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`),
  'onb-musicas': scene(`<g transform="translate(60 0)"><g stroke="rgba(220,230,255,.55)" stroke-width="2" fill="none">${[0, 1, 2, 3, 4].map((i) => `<path d="M20 ${120 + i * 14} C 160 ${70 + i * 14}, 300 ${190 + i * 14}, 470 ${110 + i * 14}"/>`).join('')}</g>
    ${[[70, 128], [130, 112], [190, 138], [250, 150], [310, 136], [370, 118], [430, 112]].map(([x, y], i) => `<g fill="${i < 4 ? GD : '#e8ecf6'}"><ellipse cx="${x}" cy="${y}" rx="9" ry="7" transform="rotate(-20 ${x} ${y})"/><rect x="${x + 7}" y="${y - 40}" width="3" height="40"/></g>`).join('')}</g>
    <g transform="translate(455 255) scale(.95)" filter="url(#sh)">${ocarina()}</g>`),
  'onb-ritmo': scene(`<g filter="url(#sh)"><path d="M250 60 h80 l45 220 h-170z" fill="#1d2a5a" stroke="#9dbeff" stroke-opacity=".4" stroke-width="2"/><rect x="215" y="230" width="150" height="10" rx="5" fill="rgba(255,255,255,.1)"/>
    <line x1="290" y1="250" x2="330" y2="90" stroke="url(#gold)" stroke-width="7" stroke-linecap="round"/><rect x="310" y="128" width="22" height="18" rx="4" fill="url(#gold)" transform="rotate(14 321 137)"/><circle cx="290" cy="250" r="10" fill="#f5a524"/></g>
    <g fill="none" stroke="#f5a524" stroke-linecap="round" opacity=".6"><path d="M390 110 a60 60 0 0 1 0 90" stroke-width="5"/><path d="M415 90 a95 95 0 0 1 0 130" stroke-width="4" opacity=".6"/></g>
    <g transform="translate(455 255) scale(.95)" filter="url(#sh)">${ocarina()}</g>`),
  'onb-leitura': scene(`<g stroke="rgba(230,236,255,.7)" stroke-width="2.4">${[0, 1, 2, 3, 4].map((i) => `<line x1="150" x2="490" y1="${90 + i * 22}" y2="${90 + i * 22}"/>`).join('')}</g>
    <g fill="url(#gold)"><ellipse cx="340" cy="135" rx="24" ry="17" transform="rotate(-20 340 135)"/><rect x="359" y="40" width="6" height="96"/></g>
    <g transform="translate(455 255) scale(.95)" filter="url(#sh)">${ocarina({ holes: [BL, BL] })}</g>`),
  'inicio-hero': scene(`<g fill="none" stroke-linecap="round">${[60, 95, 130, 165].map((r, i) => `<circle cx="470" cy="180" r="${r}" stroke="${i % 2 ? '#f5a524' : '#3f7bff'}" stroke-width="2" opacity="${0.6 - i * 0.1}"/>`).join('')}</g>
    <g transform="translate(455 255) scale(.95)" filter="url(#sh)">${ocarina()}</g>`),
};

const logo = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 512 512">${DEFS}
  <rect width="512" height="512" fill="url(#bg)"/><circle cx="330" cy="170" r="230" fill="url(#glow)"/>
  <g fill="none" stroke="#f5a524" stroke-linecap="round"><path d="M300 40 a60 60 0 0 1 60 60" stroke-width="16"/><path d="M310 0 a100 100 0 0 1 100 100" stroke-width="12" opacity=".6"/></g>
  <g transform="translate(256 290) scale(1.45)" filter="url(#sh)">${ocarina()}</g>
  <text x="500" y="500" text-anchor="end" font-family="system-ui,Roboto,sans-serif" font-size="13" fill="#8e98b3" opacity=".6">provisório</text></svg>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  for (const [name, svg] of Object.entries(scenes)) {
    await p.setViewportSize({ width: 640, height: 360 });
    await p.setContent(`<body style="margin:0">${svg}</body>`);
    await p.screenshot({ path: path.join(IMG, name + '.png'), clip: { x: 0, y: 0, width: 640, height: 360 } });
  }
  await p.setViewportSize({ width: 1024, height: 1024 });
  await p.setContent(`<body style="margin:0">${logo}</body>`);
  await p.screenshot({ path: path.join(SRC, 'logo-1024.jpg'), type: 'jpeg', quality: 92, clip: { x: 0, y: 0, width: 1024, height: 1024 } });
  await b.close();
})();
