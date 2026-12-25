// Clicks through the question bank and mocks on a phone-sized screen, then checks the pages at four widths.
// Run with the local server on 8787: node tests/qbank-flow.mjs [outdir]
import { createRequire } from 'node:module';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright-core');
const out = process.argv[2] || '/tmp/qbqa';
const fs = await import('node:fs'); fs.mkdirSync(out, { recursive: true });
const B = 'http://127.0.0.1:8787/';
const b = await chromium.launch({ executablePath: '/opt/chs/chrome-headless-shell-linux64/chrome-headless-shell', args: ['--proxy-server=' + (process.env.HTTPS_PROXY || ''), '--proxy-bypass-list=127.0.0.1;localhost'] });
const errs = [];
const check = (name, ok, extra) => { console.log((ok ? 'ok   ' : 'FAIL ') + name + (extra ? ' · ' + extra : '')); if (!ok) errs.push(name); };
const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
const p = await ctx.newPage();
p.on('pageerror', e => errs.push('pageerror: ' + e.message));
p.on('console', m => { if (m.type() === 'error' && !/fonts|favicon|net::/.test(m.text())) errs.push('console: ' + m.text()); });
p.on('dialog', d => d.accept());
const go = async h => { await p.goto(B + h); await p.waitForTimeout(500); };

// home
await go('#/qbank');
const lede = await p.locator('.qb-lede').innerText();
check('QBank home shows the pool size', /\d[\d,]* different questions/.test(lede), lede.slice(0, 60));
check('three level tabs', await p.locator('.qb-lv').count() === 3);
check('opens neutral: no level picked', await p.locator('.qb-lv[aria-selected="true"]').count() === 0);
check('opens neutral: asks for a level first', (await p.locator('#qbBuilder').innerText()).includes('Choose Level I, II or III'));
await p.screenshot({ path: out + '/home-390.png', fullPage: true });

// Level I tutor quiz, 10 questions, quant only
await p.click('.qb-lv[data-lv="1"]');
await p.click('[data-sub="quant"]');
await p.click('[data-qbk="count"][data-qbv="10"]');
await p.click('[data-qbk="mode"][data-qbv="tutor"]');
const m1 = await p.locator('.qb-match b').innerText();
check('quant filter matches many questions', +m1.replace(/,/g, '') > 40, m1);
await p.click('#qbStart'); await p.waitForTimeout(400);
check('runner opens in focus mode', await p.evaluate(() => document.body.classList.contains('qb-focus')));
check('position reads Q 1 of 10', (await p.locator('#qbPos').innerText()).includes('Q 1 of 10'));
// pick a wrong answer if one is visible: try options until one is wrong
await p.locator('.qb-opt').first().click(); await p.waitForTimeout(200);
const fb = await p.locator('.qb-fb').innerText();
check('tutor feedback appears', fb.length > 20);
/* since b5a54f1 a question taught in a lesson links to that section; others still link to their topic page */
check('feedback links to the section that teaches it, or its topic page', await p.locator('.qb-fb a[href^="#/lesson/"], .qb-fb a[href^="#/topic/"]').count() >= 1);
await p.screenshot({ path: out + '/run-tutor-390.png', fullPage: true });
await p.click('#qbFlag');
check('flag toggles', (await p.locator('#qbFlag').getAttribute('aria-pressed')) === 'true');
await p.click('#qbNext'); await p.waitForTimeout(150);
check('next moves on', (await p.locator('#qbPos').innerText()).includes('Q 2 of 10'));
// answer the rest wrongly where possible to fill the review list: choose the option marked wrong after clicking
for (let k = 2; k <= 10; k++) {
  await p.locator('.qb-opt').nth(1).click(); await p.waitForTimeout(80);
  if (k < 10) { await p.click('#qbNext'); await p.waitForTimeout(80); }
}
await p.click('#qbNavBtn'); await p.waitForTimeout(100);
check('navigator shows 10 dots, one flagged', await p.locator('.qb-dot').count() === 10 && await p.locator('.qb-dot.flag').count() === 1);
await p.click('#qbSubmitTop'); await p.waitForTimeout(500);
check('results page opens', /#\/qbank\/results\//.test(p.url()));
const score = await p.locator('.qb-res-score').innerText();
check('score shown', /\d+%/.test(score), score.replace(/\s+/g, ' '));
check('every question listed', await p.locator('.qb-ri').count() === 10);
await p.screenshot({ path: out + '/results-390.png', fullPage: true });
const misses = await p.locator('.qb-ri[data-miss="1"]').count();
await go('#/review');
const rv = await p.locator('main').innerText();
check('review list has a question bank block', rv.includes('From the question bank'));
// misses on topic-page questions show in the list above; template and hand-written ones are counted in this block
const qbMiss = await p.evaluate(() => Object.entries(JSON.parse(localStorage.getItem('casework-progress-v1')).qs).filter(([id, e]) => /^(g-|gs-|h-|hs-)/.test(id) && e.misses > 0 && e.streak < 2).length);
check('review block counts question bank misses', qbMiss ? rv.includes(qbMiss + ' question') : rv.includes('No question bank misses'), qbMiss + ' of ' + misses);
const badge = await p.locator('.mobile-panel [data-review-count]').first().innerText();
check('review badge includes QBank misses', misses ? /\d/.test(badge) : true, badge);

// Retry misses from the review list link
if (misses) {
  await go('#/qbank?level=1&status=missed');
  const mm = await p.locator('.qb-match b').innerText();
  check('“missed” filter finds them', +mm >= 1, mm);
}

// Level II mock session: 11 sets, 44 questions, timed, case shown
await go('#/qbank');
await p.click('.qb-lv[data-lv="2"]');
await p.click('[data-mock="s1"]'); await p.waitForTimeout(500);
check('L2 mock has 44 questions', (await p.locator('#qbPos').innerText()).includes('of 44'));
check('L2 mock shows a case', await p.locator('.qb-case').count() === 1);
check('L2 mock is timed at 2:12:00', /2:1[12]:\d\d/.test(await p.locator('#qbClock').innerText()), await p.locator('#qbClock').innerText());
check('exam mode gives no feedback', (await p.locator('.qb-opt').first().click().then(() => p.locator('.qb-fb').innerText())) === '');
await p.screenshot({ path: out + '/mock-l2-390.png', fullPage: true });
await p.click('#qbNavBtn'); await p.click('#qbSubmitTop'); await p.waitForTimeout(500);
check('L2 mock results', /#\/qbank\/results\//.test(p.url()));

// Level II single questions (the standalone templates)
await go('#/qbank');
await p.click('.qb-lv[data-lv="2"]');
await p.click('[data-qbk="kind"][data-qbv="single"]');
const m2 = +(await p.locator('.qb-match b').innerText()).replace(/,/g, '');
check('Level II single questions available', m2 > 60, m2 + '');
await p.click('#qbStart'); await p.waitForTimeout(300);
check('single-question quiz has no case panel', await p.locator('.qb-case').count() === 0 && (await p.locator('#qbPos').innerText()).includes('of 20'));
await go('#/qbank');

// Level III session: item sets and essays
await go('#/qbank');
await p.click('.qb-lv[data-lv="3"]');
await p.click('[data-mock="s1"]'); await p.waitForTimeout(500);
let essays = 0;
for (let k = 0; k < 80; k++) {
  if (await p.locator('#qbCr').count()) { essays++; if (essays === 1) { await p.fill('#qbCr', 'Required return 6.1%; below-average risk tolerance.'); await p.screenshot({ path: out + '/essay-390.png', fullPage: true }); } }
  const last = (await p.locator('#qbNext').innerText()).includes('Finish');
  if (last) break;
  await p.click('#qbNext'); await p.waitForTimeout(40);
}
check('L3 session includes essay items', essays >= 5, essays + ' essay items');
await p.click('#qbNext'); await p.waitForTimeout(600);
check('L3 results', /#\/qbank\/results\//.test(p.url()));
const cb = p.locator('.qb-ri.essay details').first();
await cb.locator(':scope > summary').click();
await cb.locator('input[type=checkbox]').first().check(); await p.waitForTimeout(100);
check('essay self-marking updates the points', /You gave yourself [1-9]/.test(await cb.locator('[data-markout]').innerText()));
await p.screenshot({ path: out + '/results-l3-390.png', fullPage: true });

// Level I full mock assembles 180 questions
await go('#/qbank'); await p.click('.qb-lv[data-lv="1"]');
await p.click('[data-mock="full"]'); await p.waitForTimeout(800);
check('L1 full mock has 180 questions', (await p.locator('#qbPos').innerText()).includes('of 180'));
check('L1 full mock timed at 4:30:00', /4:(30|29):\d\d/.test(await p.locator('#qbClock').innerText()));
const mix = await p.evaluate(() => { const m = JSON.parse(localStorage.getItem('casework-qbank-v1')); const s = Object.values(m.sessions).sort((a, b) => b.created - a.created)[0]; return { eth: s.items.filter(i => window.QB.q(i.q).subject === 'ethics').length, short: s.short }; });
check('L1 full mock carries its full ethics share', mix.eth >= 18 && !mix.short, mix.eth + ' ethics questions, ' + mix.short + ' short');
const l3eth = await p.evaluate(() => { const m = JSON.parse(localStorage.getItem('casework-qbank-v1')); return Object.values(m.sessions).filter(s => s.level === 3).map(s => s.items.filter(i => window.QB.set(i.set || i.cr).subject === 'ethics').length)[0]; });
check('L3 session includes ethics', l3eth > 0, l3eth + ' ethics items');
await go('#/qbank');
check('unfinished mock offered to resume', await p.locator('.qb-resume-row').count() >= 1);

// layout at four widths
for (const w of [320, 390, 768, 1280]) {
  const c2 = await b.newContext({ viewport: { width: w, height: 900 } });
  const p2 = await c2.newPage();
  p2.on('pageerror', e => errs.push('[' + w + '] pageerror: ' + e.message));
  // copy saved progress so the views have data
  await p2.goto(B + '#/');
  const state = await p.evaluate(() => JSON.stringify({ a: localStorage.getItem('casework-qbank-v1'), b: localStorage.getItem('casework-progress-v1') }));
  await p2.evaluate(s => { const o = JSON.parse(s); if (o.a) localStorage.setItem('casework-qbank-v1', o.a); if (o.b) localStorage.setItem('casework-progress-v1', o.b); }, state);
  const ids = await p2.evaluate(() => { const m = JSON.parse(localStorage.getItem('casework-qbank-v1')); const all = Object.values(m.sessions); return { run: (all.find(s => !s.done && s.level === 2) || all.find(s => !s.done) || {}).id, res: (all.find(s => s.done && s.level === 3) || {}).id }; });
  for (const [name, h] of [['home', '#/qbank'], ['run', '#/qbank/run/' + ids.run], ['results', '#/qbank/results/' + ids.res], ['review', '#/review']]) {
    await p2.goto(B + h); await p2.waitForTimeout(450);
    const o = await p2.evaluate(() => ({ sw: document.documentElement.scrollWidth, vw: document.documentElement.clientWidth }));
    check(`[${w}] ${name} has no sideways overflow`, o.sw <= o.vw, o.sw + ' vs ' + o.vw);
    await p2.screenshot({ path: `${out}/${name}-${w}.png`, fullPage: name !== 'run' });
  }
  await c2.close();
}
await b.close();
console.log(errs.length ? '\n' + errs.length + ' problem(s):\n' + errs.join('\n') : '\nall QBank checks pass');
process.exit(errs.length ? 1 : 0);
