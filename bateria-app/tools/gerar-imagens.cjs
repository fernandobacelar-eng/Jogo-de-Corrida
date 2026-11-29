// Gera as imagens do app (logotipo, fundo da abertura e imagem da tela Início)
// a partir do desenho da bateria em www/index.html e de assets-src/logo.svg.
// Uso (na pasta bateria-app): node tools/gerar-imagens.cjs
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const IMG = path.join(__dirname, '../www/img');
const html = fs.readFileSync(path.join(__dirname, '../www/index.html'), 'utf8');
const a = html.indexOf('<svg id="kit"');
const kit = html.slice(a, html.indexOf('</svg>', html.indexOf('<!-- Chimbal -->')) + 6)
  .replace(/<text[^>]*class="lbl"[^>]*>[^<]*<\/text>/g, '');
const logo = fs.readFileSync(path.join(__dirname, '../assets-src/logo.svg'), 'utf8');

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  async function shot(body, w, h, file, type = 'png') {
    await p.setViewportSize({ width: w, height: h });
    await p.setContent(`<html><body style="margin:0;width:${w}px;height:${h}px;overflow:hidden;background:transparent">${body}</body></html>`);
    await p.screenshot({ path: file, type, quality: type === 'jpeg' ? 82 : undefined, omitBackground: type === 'png', clip: { x: 0, y: 0, width: w, height: h } });
  }
  // Logotipo
  await shot(`<div style="width:256px;height:256px">${logo}</div>`, 256, 256, `${IMG}/logo.png`);

  // Fundo da abertura e da apresentação
  const dots = Array.from({ length: 34 }, (_, i) => {
    const x = (i * 137) % 1080, y = (i * 241) % 1920, r = 6 + (i * 7) % 26, o = 0.08 + ((i * 13) % 10) / 60;
    const c = i % 3 ? '245,165,36' : '63,123,255';
    return `<div style="position:absolute;left:${x}px;top:${y}px;width:${r * 2}px;height:${r * 2}px;border-radius:50%;background:rgba(${c},${o});filter:blur(${r / 3}px)"></div>`;
  }).join('');
  await shot(`<div style="position:relative;width:1080px;height:1920px;background:radial-gradient(70% 45% at 70% 20%,#1f3170,#0f1733 55%,#070b17)">
    ${dots}
    <div style="position:absolute;left:-60px;right:-60px;bottom:120px;opacity:.22;filter:blur(3px)">${kit.replace('id="kit"', 'width="100%"')}</div>
  </div>`, 1080, 1920, `${IMG}/fundo.jpg`, 'jpeg');

  // Imagem do Início (bateria à direita, fundo transparente)
  await shot(`<div style="width:900px;height:520px;display:flex;justify-content:flex-end;align-items:center">
    <div style="width:560px;filter:drop-shadow(0 20px 40px rgba(0,0,0,.5))">${kit.replace('id="kit"', 'width="100%"')}</div></div>`, 900, 520, `${IMG}/inicio-hero.png`);
  await b.close();
})();
