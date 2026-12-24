// Your sessions page in the question bank: filters, score trend, resume and discard.
// Run with the local server on 8787: node tests/qbank-history.mjs
import { createRequire } from 'node:module';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright-core');
const base = process.argv[2] || 'http://127.0.0.1:8787/';
const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/chs/chrome-headless-shell-linux64/chrome-headless-shell', args: ['--proxy-bypass-list=127.0.0.1;localhost'] });
let fails = 0;
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(base + '#/qbank/history', { waitUntil: 'networkidle' }); await p.waitForTimeout(300);
ok((await p.locator('main').innerText()).includes('No finished sessions yet'), 'with nothing done, the page says so and offers a quiz');
/* make sessions through the site's own quiz builder, then finish some of them */
const ids = await p.evaluate(() => {
  const out = [];
  for (let i = 0; i < 4; i++) out.push(window.QBank.startQuiz({ level: 1 + (i % 2), subjects: [], topic: '', diff: '', status: 'all', count: 10, mode: 'exam', timed: false, kind: 'both' }));
  return out.map(x => (x && x.id) || x);
});
ok(ids.every(Boolean), 'four quizzes started');
await p.evaluate(ids => {
  const m = window.QBank._load();
  ids.slice(0, 3).forEach((id, k) => { const s = m.sessions[id]; s.done = true; s.finished = Date.now() - (3 - k) * 864e5; s.elapsed = 600 + k * 60; s.score = { right: 5 + k, total: 10, pct: 50 + k * 10 }; });
  localStorage.setItem(Object.keys(localStorage).find(k => /qbank/.test(k)), JSON.stringify(m));
}, ids);
await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(300);
ok(await p.locator('.qb-hist').last().locator('li').count() === 3, 'three finished sessions listed');
ok(await p.locator('.qb-spark circle').count() === 3, 'the score trend plots each finished session');
ok((await p.locator('.qb-trend').innerText()).includes('average 60%'), 'the average score is shown');
ok(await p.locator('[data-discard]').count() === 1, 'the unfinished quiz can be resumed or discarded');
await p.click('[data-discard]'); await p.waitForTimeout(100);
ok((await p.locator('[data-discard]').innerText()).includes('Tap again'), 'discard asks once more first');
await p.click('[data-discard]'); await p.waitForTimeout(300);
ok(await p.locator('[data-discard]').count() === 0, 'a second tap discards it');
await p.click('.qb-hf >> text=Level II'); await p.waitForTimeout(300);
ok(await p.locator('.qb-hist li').count() === 1, 'the level filter narrows the list');
await p.goto(base + '#/qbank', { waitUntil: 'networkidle' }); await p.waitForTimeout(300);
ok(await p.locator('.qb-past-h a[href="#/qbank/history"]').count() === 1, 'the question bank links to all sessions');
const over = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
ok(!over && !errs.length, 'no sideways overflow or page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
await b.close();
console.log(fails ? fails + ' failed' : 'All session history checks pass.');
process.exit(fails ? 1 : 0);
