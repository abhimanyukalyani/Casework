// Opens the formula sheets in a real browser at phone and laptop width, and prints one. Serve public/ on 8787 first.
import { createRequire } from 'node:module';
const { chromium } = createRequire('/opt/node-tools/')('playwright-core');
let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; };
const b = await chromium.launch({ executablePath: '/opt/chs/chrome-headless-shell-linux64/chrome-headless-shell' }), U = 'http://127.0.0.1:8787/#/';
const ready = p => p.waitForFunction(() => document.querySelector('.fs-f') && !document.querySelector('.fs-g[aria-busy]'), null, { timeout: 60000 });
await Promise.all([[390, 844], [1366, 900]].map(async ([w, h]) => {
  const p = await b.newPage({ viewport: { width: w, height: h } }), errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(U + 'formulas'); await p.click('.fs-levels a:nth-child(2)'); await ready(p);
  const all = await p.locator('.fs-f').count(); ok(all > 600, w + ': Level II opens from the first page (' + all + ' formulas)');
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), w + ': no sideways scroll');
  await p.click('.fs-pick a:has-text("Fixed Income")'); await p.waitForFunction(() => document.querySelectorAll('.fs-s').length === 1); await ready(p);
  ok(await p.locator('.fs-s').count() === 1 && await p.locator('.fs-pick [aria-current]').innerText() === 'Fixed Income', w + ': one subject at a time');
  await p.click('.fs-opt a:has-text("Hide")'); await p.waitForSelector('.fs-opt a:has-text("Show")'); await ready(p); ok(await p.locator('.fs-v').count() === 0, w + ': symbol meanings can be left out');
  ok(await p.locator('.fs-s').count() === 1, w + ': the subject is kept');
  await p.goto(U + 'formulas/3'); await p.waitForSelector('.fs[data-level="3"]'); await ready(p); ok(/Not complete yet/.test(await p.innerText('.fs-next')), w + ': Level III says what is missing');
  await p.evaluate(() => { window.__printed = 0; window.print = () => { window.__printed++; }; }); await p.click('.fs-print'); ok(await p.evaluate(() => window.__printed) === 1, w + ': Print prints');
  await p.emulateMedia({ media: 'print' });
  const pr = await p.evaluate(() => { const v = s => { const e = document.querySelector(s); return !!e && getComputedStyle(e).display !== 'none'; }; return { bars: v('.site-head') || v('.site-foot') || v('.tabbar') || v('.fs-print') || v('.fs-pick'), legal: v('.fs-legal') && /Not endorsed by CFA Institute/.test(document.querySelector('.fs-legal').textContent) }; });
  ok(!pr.bars && pr.legal, w + ': on paper only the sheet, with the notice');
  if (w > 1000) { const pdf = await p.pdf({ format: 'A4' }); ok(pdf.length > 20000, 'Level III prints (' + Math.round(pdf.length / 1024) + ' KB)'); }
  await p.emulateMedia({ media: 'screen' }); await p.goto(U + 'learn/2'); await p.waitForSelector('.subj-card'); ok(await p.locator('.fs-link a').count() === 1, w + ': the Learn page links to the sheet');
  ok(!errs.length, w + ': no page errors ' + errs.join('; ')); await p.close();
}));
await b.close(); console.log(bad ? bad + ' failed' : 'Formula sheet flow passes.'); process.exit(bad ? 1 : 0);
