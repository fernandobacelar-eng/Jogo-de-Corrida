// Gera os ícones e a tela de abertura do Android (desenho em SVG, sem imagem externa).
// Uso (na pasta bateria-app): node tools/gerar-icone.cjs
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const RES = path.join(__dirname, '../android/app/src/main/res');
const BG = '#0b1020';

const LOGO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%">
  <defs>
    <radialGradient id="bg" cx=".6" cy=".3" r=".9"><stop offset="0" stop-color="#22357a"/><stop offset=".6" stop-color="#0f1733"/><stop offset="1" stop-color="#070b17"/></radialGradient>
    <linearGradient id="sh" x1="0" x2="1"><stop offset="0" stop-color="#5b0f12"/><stop offset=".4" stop-color="#c0262d"/><stop offset=".6" stop-color="#e2474d"/><stop offset="1" stop-color="#4a0b0e"/></linearGradient>
    <radialGradient id="cy" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#fff3c4"/><stop offset=".25" stop-color="#e9b44c"/><stop offset="1" stop-color="#7a4f0c"/></radialGradient>
  </defs>
  <rect width="100" height="100" fill="url(#bg)"/>
  <ellipse cx="50" cy="26" rx="34" ry="7" fill="url(#cy)" transform="rotate(-6 50 26)"/>
  <path d="M20 46 v26 a30 9 0 0 0 60 0 v-26z" fill="url(#sh)"/>
  <path d="M20 48 l10 30 M80 48 l-10 30 M36 54 l14 26 14 -26" stroke="#ffd88a" stroke-width="2" fill="none"/>
  <ellipse cx="50" cy="46" rx="30" ry="9" fill="#f4f1e6" stroke="#c9ced8" stroke-width="2.5"/>
  <line x1="22" y1="30" x2="48" y2="44" stroke="#eef1f8" stroke-width="4.5" stroke-linecap="round"/>
  <line x1="80" y1="32" x2="54" y2="44" stroke="#eef1f8" stroke-width="4.5" stroke-linecap="round"/>
  <circle cx="48" cy="44" r="2.8" fill="#eef1f8"/><circle cx="54" cy="44" r="2.8" fill="#eef1f8"/>
</svg>`;

(async () => {
  fs.mkdirSync(path.join(__dirname, '../assets-src'), { recursive: true });
  fs.writeFileSync(path.join(__dirname, '../assets-src/logo.svg'), LOGO);
  const b = await chromium.launch();
  const p = await b.newPage();
  async function shot(html, w, h, file) {
    await p.setViewportSize({ width: w, height: h });
    await p.setContent(`<html><body style="margin:0;background:transparent;width:${w}px;height:${h}px;overflow:hidden">${html}</body></html>`);
    await p.screenshot({ path: file, omitBackground: true, clip: { x: 0, y: 0, width: w, height: h } });
  }
  const logo = (s, style = '') => `<div style="width:${s}px;height:${s}px;overflow:hidden;${style}">${LOGO}</div>`;
  await shot(logo(1024), 1024, 1024, path.join(__dirname, '../assets-src/logo-1024.png'));
  const dens = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
  for (const [d, k] of Object.entries(dens)) {
    const s = 48 * k, f = 108 * k;
    await shot(logo(s, `border-radius:${s * 0.22}px`), s, s, `${RES}/mipmap-${d}/ic_launcher.png`);
    await shot(logo(s, 'border-radius:50%'), s, s, `${RES}/mipmap-${d}/ic_launcher_round.png`);
    const inner = Math.round(f * 0.72), off = Math.round((f - inner) / 2);
    await shot(`<div style="width:${f}px;height:${f}px;background:${BG};position:relative">
      <div style="position:absolute;left:${off}px;top:${off}px">${logo(inner)}</div></div>`, f, f, `${RES}/mipmap-${d}/ic_launcher_foreground.png`);
  }
  for (const dir of fs.readdirSync(RES).filter((n) => n.startsWith('drawable'))) {
    const file = `${RES}/${dir}/splash.png`;
    if (!fs.existsSync(file)) continue;
    const buf = fs.readFileSync(file);
    const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
    const s = Math.round(Math.min(w, h) * 0.45);
    await shot(`<div style="width:${w}px;height:${h}px;background:${BG};display:grid;place-items:center">
      <div style="text-align:center;font-family:system-ui,Roboto,sans-serif">${logo(s, `border-radius:${s * 0.22}px;margin:0 auto`)}
      <div style="color:#ffd88a;font-weight:800;font-size:${Math.round(s * 0.16)}px;margin-top:${Math.round(s * 0.08)}px">Bateria Guia</div></div></div>`, w, h, file);
  }
  await b.close();
})();
