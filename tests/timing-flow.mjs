// Times questions in a real browser with a pretend clock: a Level I exam quiz, a tutor quiz, a Level II case and a topic page.
// Run with the local server on 8787: node tests/timing-flow.mjs [outdir]
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
const { chromium } = createRequire('/opt/node-tools/node_modules/')('playwright-core');
const out = process.argv[2] || '/tmp/timing'; mkdirSync(out, { recursive: true });
const B = 'http://127.0.0.1:8787/'; let fails = 0;
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const b = await chromium.launch({ executablePath: '/opt/chs/chrome-headless-shell-linux64/chrome-headless-shell' });
for (const w of [390, 1366]) {
  const p = await (await b.newContext({ viewport: { width: w, height: 860 }, reducedMotion: 'reduce' })).newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('dialog', d => d.accept());
  await p.clock.install({ time: new Date('2026-12-24T09:00:00') });
  const wait = async s => { await p.clock.runFor(s * 1000); };
  const over = () => p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  const quiz = async o => { const id = await p.evaluate(o => { const s = window.QBank.startQuiz(Object.assign({ subjects: [], topic: '', diff: '', status: 'all', kind: 'both', timed: false }, o)); location.hash = '#/qbank/run/' + s.id; return s.id; }, o); await p.waitForSelector('.qb-stem'); await wait(1); return id; };
  await p.goto(B + '#/qbank'); await wait(1);
  /* exam mode, Level I: question 1 fast, 2 and 3 slow, back to 1 */
  await quiz({ level: 1, count: 5, mode: 'exam' });
  const secs = [40, 150, 130, 70, 30];
  for (let i = 0; i < 5; i++) { await wait(secs[i]); await p.locator('.qb-opt').first().click(); if (i < 4) await p.click('#qbNext'); }
  await p.click('#qbNext'); await p.waitForSelector('.qb-res-score'); await wait(1);
  ok((await p.locator('.tm h2').innerText()) === '2 of 5 questions ran past exam pace', w + ': results count the slow questions');
  const tags = await p.locator('.tm-t').allInnerTexts(); ok(/^0:4[0-2]$/.test(tags[0]) && /^2:3[0-2] of 1:30$/.test(tags[1]), w + ': each question shows its time (' + tags.join(', ') + ')');
  await p.click('[data-show="slow"]'); ok(await p.locator('.qb-ri:visible').count() === 2, w + ': the slow filter leaves the two slow questions'); await p.click('[data-show="all"]');
  ok(!(await over()), w + ': results do not scroll sideways'); await p.screenshot({ path: out + '/results-l1-' + w + '.png', fullPage: true });
  /* tutor mode: the clock stops at the answer; leaving and coming back keeps the time */
  await quiz({ level: 1, count: 10, mode: 'tutor' });
  const run = await p.evaluate(() => location.hash); await wait(30);
  await p.evaluate(() => { location.hash = '#/learn'; }); await wait(300); await p.evaluate(h => { location.hash = h; }, run); await p.waitForSelector('.qb-stem'); await wait(31);
  await p.locator('.qb-opt').first().click(); const line = await p.locator('.tm-line').innerText();
  ok(/You took 1 min( [1-4] s)?\. Exam pace is 1 min 30 s\./.test(line), w + ': tutor mode says the time taken, without the time away (' + line + ')');
  await wait(400); await p.click('#qbNext'); await p.click('#qbPrev'); ok((await p.locator('.tm-line').innerText()) === line, w + ': reading the explanation is not counted');
  await p.screenshot({ path: out + '/tutor-' + w + '.png' });
  /* Level II case */
  await quiz({ level: 2, count: 2, mode: 'exam' }); for (let i = 0; i < 8; i++) { await wait(i === 0 ? 500 : 120); await p.locator('.qb-opt').first().click(); await p.click('#qbNext'); }
  await p.waitForSelector('.qb-res-score'); await wait(1);
  ok((await p.locator('.tm h2').innerText()) === '1 of 2 cases ran past exam pace', w + ': cases are judged as a whole'); await p.screenshot({ path: out + '/results-l2-' + w + '.png', fullPage: true });
  /* topic page */
  await p.goto(B + '#/topic/l1-bond-duration/practice'); await wait(2);
  const q = p.locator('.q').first(); await q.scrollIntoViewIfNeeded(); await wait(20); await q.locator('.opt').first().click();
  const tl = await q.locator('.tm-line').innerText(); ok(/You took (1\d|2\d) s/.test(tl), w + ': a topic page times the question on screen (' + tl + ')');
  const saved = await p.evaluate(() => Object.values(JSON.parse(localStorage.getItem('casework-progress-v1')).qs).flatMap(e => e.history).filter(h => h.s).length); ok(saved >= 14, w + ': times are saved with the answers (' + saved + ')');
  await p.goto(B + '#/qbank'); await wait(1); await p.click('.qb-lv[data-lv="1"]'); await wait(1); ok(await p.locator('.tm-all').count() === 1, w + ': the question bank shows your pace'); await p.locator('#qbPerf').screenshot({ path: out + '/perf-' + w + '.png' });
  ok(!errs.length, w + ': no page errors ' + errs.join(' | ')); await p.close();
}
await b.close(); console.log(fails ? fails + ' failed' : 'Timing flow passes.'); process.exit(fails ? 1 : 0);
