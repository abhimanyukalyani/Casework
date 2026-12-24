// Renders public/og-image.png (social preview) and the app icons from build/art/*.html.
// Run after renaming the site: node build/art.mjs (it copies the two fonts it needs next to og.html).
import { createRequire } from 'node:module';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright-core');
const here = new URL('.', import.meta.url).pathname;
const out = here + '../public';
const art = here + 'art/';
const fs = await import('node:fs'); fs.mkdirSync(out + '/icons', { recursive: true });
const b = await chromium.launch({ executablePath: '/opt/chs/chrome-headless-shell-linux64/chrome-headless-shell' });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
fs.copyFileSync(out + '/fonts/newsreader-latin.woff2', art + 'newsreader-latin.woff2'); fs.copyFileSync(out + '/fonts/inter-latin.woff2', art + 'inter-latin.woff2');
await p.goto('file://' + art + 'og.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
await p.screenshot({ path: out + '/og-image.png' });
for (const s of [180, 192, 512]) {
  const q = await b.newPage({ viewport: { width: s, height: s } });
  await q.goto('file://' + art + 'icon.html');
  await q.evaluate(s => { const i = document.getElementById('i'); i.setAttribute('width', s); i.setAttribute('height', s); }, s);
  await q.screenshot({ path: out + '/icons/' + (s === 180 ? 'apple-touch-icon' : 'icon-' + s) + '.png' });
}
await b.close(); console.log('ok');
