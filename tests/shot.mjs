// node tests/shot.mjs <hash> <width> <selector> <out.png> [clickSelector,...]
import { createRequire } from 'node:module';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright-core');
const [hash, w, sel, out, clicks] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/chs/chrome-headless-shell-linux64/chrome-headless-shell', args: ['--proxy-server=' + (process.env.HTTPS_PROXY || ''), '--proxy-bypass-list=127.0.0.1;localhost'] });
const p = await b.newPage({ viewport: { width: +w, height: 900 }, deviceScaleFactor: 2 });
p.on('pageerror', e => console.log('pageerror', e.message));
await p.goto('http://127.0.0.1:8787/' + hash, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
for (const c of (clicks || '').split(',').filter(Boolean)) { await p.click(c); await p.waitForTimeout(150); }
await p.waitForTimeout(500);
await p.locator(sel).first().screenshot({ path: out });
await b.close();
