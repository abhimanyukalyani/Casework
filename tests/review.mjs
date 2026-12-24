// End-to-end check of the shared review list at phone width (320px). Run with the local server on 8787.
// Misses the first exam-style question on every topic, then checks each one lands on #/review,
// that every wrong option carries a mistake tag, that the page fits at 320px, and that two right answers clear an item.
import { createRequire } from 'node:module';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright-core');
const b = await chromium.launch({ executablePath: '/opt/chs/chrome-headless-shell-linux64/chrome-headless-shell', args: ['--proxy-server=' + (process.env.HTTPS_PROXY || ''), '--proxy-bypass-list=127.0.0.1;localhost'] });
const p = await b.newPage({ viewport: { width: 320, height: 800 } });
const errs = []; p.on('pageerror', e => errs.push(e.message));
const fails = [];
const check = (name, ok) => { if (!ok) { fails.push(name); console.log('FAIL ' + name); } };
const base = 'http://127.0.0.1:8787/';
await p.goto(base + '#/', { waitUntil: 'networkidle' });
await p.evaluate(() => localStorage.clear());
const info = await p.evaluate(() => ({
  topics: window.TOPICS.filter(t => t.built).map(t => t.id),
  qs: window.QUESTIONS.map(q => ({ id: q.id, topic: q.topic, opts: q.options.map(o => ({ ok: !!o.correct, tag: o.tag })) })),
  tags: Object.keys(window.MISTAKES)
}));
check('every question id is unique', new Set(info.qs.map(q => q.id)).size === info.qs.length);
for (const q of info.qs) {
  check(q.id + ' has exactly one right option', q.opts.filter(o => o.ok).length === 1);
  q.opts.filter(o => !o.ok).forEach((o, i) => check(q.id + ' wrong option ' + i + ' has a known mistake tag', info.tags.includes(o.tag)));
}
const missed = [];
for (const id of info.topics) {
  const first = info.qs.find(q => q.topic === id);
  if (!first) { check(id + ' has practice questions', false); continue; }
  await p.goto(base + '#/topic/' + id); await p.waitForTimeout(150);
  const box = p.locator('[data-q="' + first.id + '"]');
  if (!(await box.count())) { check(id + ' shows its questions', false); continue; }
  const wrongK = first.opts.findIndex(o => !o.ok);
  await box.locator('.opt[data-k="' + wrongK + '"]').click();
  check(id + ' shows feedback after a miss', (await box.locator('.fb').innerText()).includes('review list'));
  missed.push(first.id);
}
await p.goto(base + '#/review'); await p.waitForTimeout(300);
for (const qid of missed) check(qid + ' is on the review list', await p.locator('#main [data-q="' + qid + '"]').count() === 1);
const over = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
check('review page fits at 320px (overflow ' + over + 'px)', over <= 1);
const badge = await p.locator('[data-review-count]').first().textContent();
check('review badge counts ' + missed.length + ' (shows' + badge + ')', badge.includes(String(missed.length)));
// two right answers in a row clear an item
const q0 = info.qs.find(q => q.id === missed[0]); const rightK = q0.opts.findIndex(o => o.ok);
await p.locator('#main [data-q="' + q0.id + '"] .opt[data-k="' + rightK + '"]').click();
await p.goto(base + '#/topic/' + q0.topic); await p.waitForTimeout(150);
await p.locator('[data-q="' + q0.id + '"] .opt[data-k="' + rightK + '"]').click();
await p.goto(base + '#/review'); await p.waitForTimeout(200);
check('two right answers clear ' + q0.id, await p.locator('#main [data-q="' + q0.id + '"]').count() === 0);
errs.forEach(e => check('console error: ' + e, false));
await b.close();
console.log(missed.length + ' topics missed once, ' + info.qs.length + ' questions checked for tags.');
console.log(fails.length ? fails.length + ' FAILED' : 'Review list works for every topic.');
process.exit(fails.length ? 1 : 0);
