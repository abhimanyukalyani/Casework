// Marks essays in a real browser: the question bank (tutor and exam mode) and a topic page. The page's calls to /api/ask/mark are
// answered by the real Worker code with a stand-in model, because the real one cannot be reached from here.
// Run with the local server on 8787: node tests/mark-flow.mjs [outdir]
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { handleAsk } from '../worker/index.js';
const { chromium } = createRequire('/opt/node-tools/node_modules/')('playwright-core');
const out = process.argv[2] || '/tmp/mark'; mkdirSync(out, { recursive: true });
const B = 'http://127.0.0.1:8787/'; let fails = 0;
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
/* earns the first point with the answer's own first line, and nothing after it */
const model = msgs => { const u = msgs[1].content, n = (u.split('<guide>')[1].split('</guide>')[0].match(/^\d+\. /gm) || []).length, line = u.split('<essay>\n')[1].split('\n')[0];
  return JSON.stringify({ points: Array.from({ length: n }, (_, i) => ({ n: i + 1, got: i ? 0 : 1, quote: i ? '' : line, why: i ? 'You left this out.' : '' })) }); };
const makeEnv = over => { const kv = new Map(); return Object.assign({ AI: { run: async (m, i) => ({ response: model(i.messages) }) }, ASK_KV: { get: async k => kv.get(k) ?? null, put: async (k, v) => { kv.set(k, v); } }, ASK_LIMITER: { limit: async () => ({ success: true }) }, DEFAULT_MODEL: '@cf/google/gemma-4-26b-a4b-it', DEFAULT_MODEL_LABEL: 'Test model', PER_VISITOR_DAILY: '15' }, over || {}); };
const b = await chromium.launch({ executablePath: '/opt/chs/chrome-headless-shell-linux64/chrome-headless-shell' });
await Promise.all([390, 1366].map(async w => {
  const p = await (await b.newContext({ viewport: { width: w, height: 860 }, reducedMotion: 'reduce' })).newPage(), errs = [], sent = []; let env = makeEnv();
  p.on('pageerror', e => errs.push(e.message)); p.on('dialog', d => d.accept());
  await p.route('**/api/ask/mark', async r => { const body = r.request().postData(); sent.push(JSON.parse(body)); const res = await handleAsk(new Request(B + 'api/ask/mark', { method: 'POST', body, headers: { 'Content-Type': 'application/json' } }), env); await r.fulfill({ status: res.status, contentType: 'application/json', body: await res.text() }); });
  const over = () => p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  const quiz = async o => { await p.evaluate(o => { const s = window.QBank.startQuiz(Object.assign({ level: 3, subjects: [], topic: '', diff: '', status: 'all', kind: 'essay', timed: false, count: 1 }, o)); location.hash = '#/qbank/run/' + s.id; }, o); await p.waitForSelector('.qb-stem'); };
  const answer = () => p.evaluate(() => { const s = Object.values(JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k => /qbank/.test(k)))).sessions).sort((a, b) => b.created - a.created)[0], it = s.items[s.pos], c = window.QB.build().sIndex.get(it.cr).cr[it.i]; return c.model.replace(/\s+/g, ' ').slice(0, 160); });
  await p.goto(B + '#/qbank'); await p.waitForFunction(() => window.QBank && window.QB);
  await quiz({ mode: 'tutor' });
  await p.fill('#qbCr', await answer()); ok(await p.locator('[data-em-go]').count() === 0, w + ': no marker before the model answer is shown');
  await p.click('#qbReveal'); await p.click('[data-em-go]'); await p.waitForSelector('.em-sum');
  const sum = await p.innerText('.em-sum'); ok(/^AI estimate: 1 of \d+ points\. It can be wrong/.test(sum), w + ': the mark says it is an AI estimate (' + sum.slice(0, 34) + ')');
  ok(await p.locator('.em-note.yes').count() === 1 && /Earned: “/.test(await p.innerText('.em-note.yes')) && (await p.innerText('.em-note.no >> nth=0')) === 'Missing: You left this out.', w + ': each point says what earned it or what is missing');
  ok(await p.locator('.qb-guide input:checked').count() === 1, w + ': the tick boxes follow the estimate');
  ok(Object.keys(sent[0]).sort().join() === 'essay,guide,model,prompt', w + ': only the question, model answer, guide and essay are sent');
  await p.screenshot({ path: out + '/tutor-' + w + '.png', fullPage: true }); ok(!(await over()), w + ': no sideways scroll');
  await p.locator('.qb-guide input').nth(1).check(); ok(/You gave yourself [2-9] of/.test(await p.innerText('[data-markout]')), w + ': the reader can overrule a mark');
  await p.fill('#qbCr', 'Something else entirely.'); ok(await p.locator('.em-sum').count() === 0 && await p.locator('[data-em-go]').count() === 1, w + ': changing the answer clears the old estimate');
  /* exam mode: marked from the results */
  await quiz({ mode: 'exam' }); const n = +(await p.evaluate(() => Object.values(JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k => /qbank/.test(k)))).sessions).sort((a, b) => b.created - a.created)[0].items.length));
  await p.fill('#qbCr', await answer()); for (let i = 0; i < n; i++) await p.click('#qbNext');
  await p.waitForSelector('.qb-res-score'); ok(/self-marked/.test(await p.innerText('.qb-res-score')), w + ': results start self-marked');
  await p.click('.qb-ri.essay summary >> nth=0'); await p.locator('.qb-ri.essay').first().locator('[data-em-go]').click(); await p.waitForSelector('.em-sum');
  await p.reload(); await p.waitForSelector('.qb-res-score'); ok(new RegExp('1 of \\d+ points, AI estimate' + (n > 1 ? ' for 1 of ' + n : '')).test(await p.innerText('.qb-res-score')), w + ': the estimate is kept and the score says so (' + (await p.innerText('.qb-res-score')).replace(/\s+/g, ' ') + ')');
  /* limits and failures: self-marking stays */
  const fresh = async (e, re, m) => { env = e; await quiz({ mode: 'tutor' }); await p.fill('#qbCr', await answer()); await p.click('#qbReveal'); await p.click('[data-em-go]'); await p.waitForFunction(() => /tick the points yourself/.test(document.querySelector('.em-say').textContent) && document.querySelector('.em-say').textContent.length > 20 && !/Marking/.test((document.querySelector('[data-em-go]') || {}).textContent)); const t = await p.innerText('.em-say'); ok(re.test(t) && await p.locator('.qb-guide input:enabled').count() > 0, w + ': ' + m + ' (' + t.slice(0, 80) + ')'); };
  await fresh(makeEnv({ PER_VISITOR_DAILY: '0' }), /used up.*own key/s, 'when the free allowance is used up it says so and ticks still work');
  await p.screenshot({ path: out + '/limit-' + w + '.png', fullPage: true });
  await p.click('[data-em-key]'); ok(await p.locator('#askPanel:visible #askKey').count() === 1, w + ': your own key is one press away'); await p.evaluate(() => { document.querySelector('#askPanel [data-mode="free"]').click(); window.Ask.close(); });
  await fresh(makeEnv({ ASK_KV: undefined }), /not switched on yet/, 'before the owner switches it on it says so');
  await fresh(makeEnv({ AI: { run: async () => ({ response: 'Nice answer!' }) } }), /could not be read/, 'an unreadable reply is not shown as a mark');
  env = makeEnv();
  /* a topic page */
  await p.goto(B + '#/topic/l3-ips'); const wr = p.locator('.tool:has(textarea)').first(); await wr.locator('textarea').fill('Return: about 9.2% a year, (1.04 × 1.05) − 1.\nBelow average risk.'); await wr.locator('.btn', { hasText: 'Compare' }).click(); await wr.locator('[data-em-go]').click(); await wr.locator('.em-sum').waitFor();
  ok(/1 of 6 points/.test(await wr.innerText()) && await wr.locator('[data-pt]:checked').count() === 1, w + ': the same marker works on topic pages'); await wr.screenshot({ path: out + '/written-' + w + '.png' });
  ok(!errs.length, w + ': no page errors ' + errs.join(' | ')); await p.close();
}));
await b.close(); console.log(fails ? fails + ' failed' : 'Essay marking flow passes.'); process.exit(fails ? 1 : 0);
