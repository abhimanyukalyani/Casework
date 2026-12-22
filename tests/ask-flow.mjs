// Clicks through the Ask panel with the free model and a provider stood in for, so no real AI is called.
// Run with the local server on 8787: node tests/ask-flow.mjs
import { createRequire } from 'node:module';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright-core');
const base = process.argv[2] || 'http://127.0.0.1:8787/';
const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/chs/chrome-headless-shell-linux64/chrome-headless-shell', args: ['--proxy-bypass-list=127.0.0.1;localhost'] });
let fails = 0;
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };

for (const w of [390, 1280]) {
  const p = await b.newPage({ viewport: { width: w, height: w < 800 ? 844 : 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  const sent = [];
  let left = 5, freeMode = 'on';
  await p.route('**/api/ask/status', r => freeMode === 'off' ? r.fulfill({ status: 404, body: '{}' }) : r.fulfill({ json: { model: 'Free test model', remainingToday: left } }));
  await p.route('**/api/ask', async r => {
    const body = JSON.parse(r.request().postData()); sent.push(body);
    if (left <= 0) return r.fulfill({ status: 429, json: { error: 'You’ve used today’s 5 free questions. They reset at midnight UTC, or you can use your own key.', limit: 'visitor', remainingToday: 0 } });
    left--; return r.fulfill({ json: { answer: '**Duration** measures price sensitivity.\n\n- Step one\n- Step two', model: 'Free test model', remainingToday: left } });
  });
  const orCalls = [];
  await p.route('https://openrouter.ai/api/v1/models', r => r.fulfill({ json: { data: [{ id: 'test/model-a' }, { id: 'test/model-b' }] }, headers: { 'Access-Control-Allow-Origin': '*' } }));
  await p.route('https://openrouter.ai/api/v1/chat/completions', r => {
    if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*' } });
    orCalls.push({ auth: r.request().headers().authorization, body: JSON.parse(r.request().postData()) });
    return r.fulfill({ json: { model: 'test/model-a', choices: [{ message: { content: 'Answer from your own key.' } }] }, headers: { 'Access-Control-Allow-Origin': '*' } });
  });

  await p.goto(base + '#/topic/l1-bond-duration', { waitUntil: 'networkidle' }); await p.waitForTimeout(300);
  ok(await p.locator('#askPanel').isHidden(), w + ': Ask panel starts closed');
  ok(await p.locator('#askBtn').isVisible(), w + ': Ask AI button sits in the header');
  await p.click('#askBtn'); await p.waitForTimeout(200);
  ok(await p.locator('#askPanel').isVisible() && await p.locator('#askBtn[aria-expanded="true"]').count() === 1, w + ': the button opens the panel');
  ok((await p.locator('.ask-ctx').innerText()).includes('Bond pricing') || (await p.locator('.ask-ctx').innerText()).includes('Level I'), w + ': the panel knows the topic on screen');
  ok(await p.evaluate(() => document.activeElement && document.activeElement.id === 'askQ'), w + ': focus goes to the question box');
  ok((await p.locator('.ask-dis').innerText()).includes('not endorsed by CFA Institute') && (await p.locator('.ask-dis').innerText()).includes('AI can be wrong'), w + ': disclaimer and accuracy note shown');
  ok((await p.locator('.ask-mode [data-mode="free"]').innerText()).includes('5 left today'), w + ': free questions left today are shown');
  ok(await p.locator('.ask-mode [data-mode="own"]').isVisible(), w + ': the own-key choice is in view before the free answers run out');
  await p.locator('.ask-starters .chip').first().click(); await p.waitForTimeout(400);
  ok(await p.locator('.ask-m.assistant b').first().innerText() === 'Duration' && await p.locator('.ask-m.assistant li').count() === 2, w + ': a starter question gets a formatted answer');
  ok(sent[0] && sent[0].context.page === 'topic' && /duration/i.test(sent[0].context.topic), w + ': the topic goes along as context');
  await p.fill('#askQ', 'And convexity?'); await p.press('#askQ', 'Enter'); await p.waitForTimeout(400);
  ok(sent[1] && sent[1].history.length === 2 && sent[1].question === 'And convexity?', w + ': a follow-up carries the earlier exchange');
  await p.keyboard.press('Escape'); await p.waitForTimeout(100);
  ok(await p.locator('#askPanel').isHidden() && await p.evaluate(() => document.activeElement && document.activeElement.id === 'askBtn'), w + ': Escape closes and returns focus');

  /* explain a wrong answer on a topic page's practice question */
  await p.goto(base + '#/topic/l1-bond-duration/practice', { waitUntil: 'networkidle' }); await p.waitForTimeout(300);
  const q = p.locator('.q').first();
  const qid = await q.getAttribute('data-q');
  const wrongK = await p.evaluate(id => { const qq = window.QUESTIONS.find(x => x.id === id); return qq.options.findIndex(o => !o.correct); }, qid);
  await q.locator('.opt[data-k="' + wrongK + '"]').click(); await p.waitForTimeout(150);
  ok(await q.locator('.ask-why').count() === 1, w + ': a wrong answer offers “Ask AI to explain my mistake”');
  const before = sent.length;
  await q.locator('.ask-why').click(); await p.waitForTimeout(500);
  const last = sent[sent.length - 1];
  ok(sent.length === before + 1 && last.context.question && last.context.question.yourAnswer && last.context.question.correctAnswer && /wrong/.test(last.question), w + ': it sends the question, your answer and the right one');
  ok((await p.locator('.ask-ctx').innerText()).includes('question you just answered'), w + ': the panel says it is about that question');

  /* daily cap reached */
  left = 0;
  await p.fill('#askQ', 'One more'); await p.press('#askQ', 'Enter'); await p.waitForTimeout(400);
  ok((await p.locator('.ask-m.err').last().innerText()).includes('own key') && await p.locator('.ask-m.err [data-mode="own"]').count() === 1, w + ': the daily cap shows a clear message and a button to use your own key');
  ok((await p.locator('.ask-mode [data-mode="free"]').innerText()).includes('used up today'), w + ': the free choice says it is used up');

  /* own key: OpenRouter */
  await p.locator('.ask-m.err [data-mode="own"]').click(); await p.waitForTimeout(150);
  ok(await p.locator('.ask-mode [data-mode="own"][aria-pressed="true"]').count() === 1, w + ': the button switches to your own key');
  ok(await p.locator('#askKey').count() === 1 && await p.locator('#askQ').isDisabled(), w + ': picking OpenRouter asks for a key first');
  await p.fill('#askKey', 'not-a-key'); await p.click('.ask-key button[type=submit]'); await p.waitForTimeout(100);
  ok((await p.locator('#askKeyErr').innerText()).includes('doesn’t look like'), w + ': an obvious paste mistake is caught');
  await p.fill('#askKey', 'sk-or-v1-' + 'a'.repeat(40)); await p.click('.ask-key button[type=submit]'); await p.waitForTimeout(500);
  const where = await p.evaluate(() => ({ s: !!sessionStorage.getItem('casework-ask-key-openrouter'), l: !!localStorage.getItem('casework-ask-key-openrouter') }));
  ok(where.s && !where.l, w + ': the key is kept for this tab only unless you tick Remember');
  ok(await p.locator('#askModel option').count() >= 2, w + ': your account’s models are listed');
  await p.fill('#askQ', 'Explain DV01'); await p.press('#askQ', 'Enter'); await p.waitForTimeout(500);
  ok(orCalls.length === 1 && orCalls[0].auth === 'Bearer sk-or-v1-' + 'a'.repeat(40) && orCalls[0].body.messages[0].role === 'system', w + ': the question goes straight to OpenRouter with your key and the same instructions');
  ok((await p.locator('.ask-m.assistant').last().innerText()).includes('Answer from your own key'), w + ': the answer from your key is shown');
  await p.click('.ask-foot [data-a="forget"]'); await p.waitForTimeout(100);
  ok(await p.evaluate(() => !sessionStorage.getItem('casework-ask-key-openrouter') && !localStorage.getItem('casework-ask-key-openrouter')), w + ': Forget key removes it');
  await p.click('[data-a="clear"]'); await p.waitForTimeout(100);
  ok(await p.locator('.ask-m').count() === 0, w + ': Clear chat empties the conversation');
  /* free model switched off */
  await p.evaluate(() => { localStorage.setItem('casework-ask-provider', 'free'); sessionStorage.clear(); });
  freeMode = 'off';
  await p.goto(base + '#/', { waitUntil: 'networkidle' }); await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(300);
  await p.click('#askBtn'); await p.waitForTimeout(400);
  ok((await p.locator('.ask-note').innerText()).includes('isn’t switched on'), w + ': with no free model the panel says so and offers your own key');
  const over = await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  ok(!over, w + ': no sideways overflow with the panel open');
  ok(!errs.length, w + ': no page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
  await p.close();
}
await b.close();
console.log(fails ? fails + ' failed' : 'All Ask flows pass.');
process.exit(fails ? 1 : 0);
