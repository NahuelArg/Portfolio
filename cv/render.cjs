/*
 * Genera public/CV_Nahuel_Arganaraz_{ES,EN}.pdf a partir de cv-es.html y cv-en.html.
 *
 * Uso (desde la raíz del repo):  node cv/render.cjs
 * Requiere Playwright (npm i -D playwright && npx playwright install chromium).
 * Alternativa sin instalar nada: abrir el HTML en Chrome → Imprimir →
 * "Guardar como PDF", tamaño A4, márgenes "Predeterminados".
 *
 * Por qué Playwright y no una librería de PDF: Chromium respeta el CSS de
 * impresión (@page, saltos de página) igual que el navegador, de modo que
 * lo que ves al abrir el HTML es lo que sale en el PDF.
 */
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const VERSIONS = [
  { html: 'cv/cv-es.html', pdf: 'public/CV_Nahuel_Arganaraz_ES.pdf' },
  { html: 'cv/cv-en.html', pdf: 'public/CV_Nahuel_Arganaraz_EN.pdf' },
];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const { html, pdf } of VERSIONS) {
    await page.goto('file://' + path.join(ROOT, html));
    // preferCSSPageSize: usa el tamaño y márgenes definidos en @page (cv.css).
    await page.pdf({ path: path.join(ROOT, pdf), preferCSSPageSize: true, printBackground: true });
    console.log('✔', pdf);
  }
  await browser.close();
})();
