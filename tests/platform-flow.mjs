// Clicks through the study platform: Today, spaced-repetition flashcards, study plan, progress and search.
// Run with the local server on 8787: node tests/platform-flow.mjs
import { createRequire } from 'node:module';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright-core');
const base = process.argv[2] || 'http://127.0.0.1:8787/';
const b = await chromium.launch({ executablePath: '/opt/chs/chrome-headless-shell-linux64/chrome-headless-shell', args: ['--proxy-server=' + (process.env.HTTPS_PROXY || ''), '--proxy-bypass-list=127.0.0.1;localhost'] });
const errs = [];
const check = (name, ok, extra) => { console.log((ok ? 'ok   ' : 'FAIL ') + name + (extra !== undefined ? ': ' + extra : '')); if (!ok) errs.push(name); };
const go = async (p, h) => { await p.goto(base + h, { waitUntil: 'networkidle' }); await p.waitForTimeout(150); };
const iso = d => { const x = new Date(Date.now() + d * 864e5); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };

/* phone */
const ctx = await b.newContext({ viewport: { width: 390, height: 860 }, acceptDownloads: true });
const p = await ctx.newPage(); p.on('pageerror', e => errs.push('pageerror ' + e.message));
await go(p, '#/today');
check('Today shows 10 new cards due on a fresh start', (await p.locator('.pf-tile').first().innerText()).includes('10'));
check('Today offers to make a plan', await p.locator('a[href="#/plan"]').count() > 0);
await p.click('text=Review 10 cards'); await p.waitForTimeout(150);
check('Review button opens the due queue', (await p.locator('#fcPos').innerText()).includes('of 10') && await p.locator('#fcMode').inputValue() === 'due');
check('card shows its box label', (await p.locator('#fcBackTag').innerText()).includes('New card'));
await p.keyboard.press('m'); await p.waitForTimeout(80);
check('a missed card comes back later in the session (deck grows to 11)', (await p.locator('#fcPos').innerText()).includes('of 11'));
for (let i = 0; i < 10; i++) { await p.keyboard.press('k'); await p.waitForTimeout(40); }
check('deck finishes after the missed card is known', !(await p.locator('#fcDone').isHidden()) && (await p.locator('#fcDoneTxt').innerText()).includes('due tomorrow'));
await go(p, '#/today');
check('after the session nothing is due today', (await p.locator('.pf-tile').first().innerText()).match(/\n0\n/) !== null);
check('streak shows 1 day', (await p.locator('.pf-tile').nth(1).innerText()).includes('1 day'));
check('the 7-day forecast shows cards tomorrow', Number((await p.locator('.pf-fore .f').nth(1).locator('.n').innerText())) > 0);

/* plan */
await go(p, '#/plan');
await p.click('[data-level="2"]');
await p.fill('#pfExam', iso(120)); await p.locator('#pfExam').dispatchEvent('change');
await p.fill('#pfHours', '5'); await p.locator('#pfHours').dispatchEvent('input'); await p.waitForTimeout(150);
check('plan shows weeks', await p.locator('.pf-week').count() >= 17);
check('pathway field hidden below Level III', await p.locator('#pathF').isHidden());
const firstTopic = await p.locator('.pf-week.now .pf-plan .t').first().innerText();
await p.locator('.pf-week.now .pf-plan input').first().check(); await p.waitForTimeout(100);
check('ticking a topic marks it done', await p.locator('.pf-week.now .pf-plan.done').count() === 1);
await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(150);
check('plan is remembered and the ticked topic has moved to revision', await p.locator('[data-level="2"][aria-pressed="true"]').count() === 1 && !(await p.locator('.pf-week.now .pf-plan .t').allInnerTexts()).slice(0, 1).includes(firstTopic));
const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#planIcs')]);
check('calendar file downloads', dl.suggestedFilename() === 'casework-study-plan.ics');
await p.click('[data-level="3"]'); await p.waitForTimeout(100);
check('Level III asks for a pathway', (await p.locator('#planErr').innerText()).includes('pathway') && !(await p.locator('#pathF').isHidden()));
await p.click('[data-path="pw"]'); await p.waitForTimeout(100);
check('Level III private wealth plan builds', await p.locator('.pf-week').count() > 3 && (await p.locator('#planOut').innerText()).includes('Investment policy'));
await p.click('[data-level="2"]'); await p.waitForTimeout(100);
await go(p, '#/today');
check('Today shows this week from the plan', (await p.locator('.pf-card').nth(1).innerText()).includes('This week') && await p.locator('.pf-card').nth(1).locator('.pf-plan').count() > 0);
check('exam countdown in the header line', (await p.locator('.pf-head .eyebrow').innerText()).includes('exam in'));

/* topic use and progress */
await go(p, '#/topic/l1-bond-duration');
const wrong = p.locator('[data-q="q-bd-1"] .opt', { hasNotText: '+2.65%' }).first(); await wrong.click();
await go(p, '#/progress');
check('progress counts the answer', (await p.locator('.pf-tile').nth(1).innerText()).includes('1/'));
check('weakest topics lists bond duration', (await p.locator('.pf-list.num').innerText()).includes('Bond pricing'));
check('mistake bars show', await p.locator('.pf-hbars .hb').count() === 4);
await p.locator('.pf-level').first().locator('.pf-sub', { hasText: 'Fixed income' }).locator('summary').click();
await p.waitForTimeout(400); // the motion layer animates <details> open
check('subject opens to its topics with status', (await p.locator('.pf-sub[open] .pf-topics').innerText()).includes('Needs work'));
const [ex] = await Promise.all([p.waitForEvent('download'), p.click('#pfExport')]);
check('progress file downloads', /casework-progress-.*\.json/.test(ex.suggestedFilename()));
const exPath = await ex.path();

/* search page */
await go(p, '#/search?q=wacc');
check('search page finds WACC across kinds', (await p.locator('.sx-row').count()) >= 3);
await p.click('[data-kind="topic"]'); await p.waitForTimeout(100);
check('topic filter keeps only topics', (await p.locator('.sx-row').allInnerTexts()).every(t => t.startsWith('TOPIC') || t.startsWith('Topic')));
await p.fill('#sxQ', 'level 3 currency'); await p.waitForTimeout(300);
check('typing updates results live and the level words filter', (await p.locator('.sx-row').allInnerTexts()).every(t => /LEVEL III|Level III/.test(t)) && p.url().includes('q=level'));
await p.fill('#sxQ', 'qqzzxx'); await p.waitForTimeout(300);
check('no match says so', (await p.locator('#sxOut').innerText()).includes('Nothing matches'));

/* load the saved progress file into a clean browser */
const ctx2 = await b.newContext({ viewport: { width: 390, height: 860 } });
const p2 = await ctx2.newPage(); p2.on('pageerror', e => errs.push('pageerror2 ' + e.message));
await go(p2, '#/progress');
await p2.setInputFiles('#pfImport', exPath); await p2.waitForTimeout(1200);
check('loading the file brings the progress across', (await p2.locator('.pf-tile').nth(1).innerText()).includes('1/'));
await ctx2.close();
await ctx.close();

/* laptop: header suggestions */
const c3 = await b.newContext({ viewport: { width: 1280, height: 900 } });
const d = await c3.newPage(); d.on('pageerror', e => errs.push('pageerror3 ' + e.message));
await go(d, '#/');
await d.keyboard.press('/');
check('"/" focuses the header search', await d.evaluate(() => document.activeElement && document.activeElement.name === 'q'));
await d.keyboard.type('convex'); await d.waitForTimeout(150);
check('suggestions open under the header search', await d.locator('.sx-pop .sx-opt').count() >= 3);
await d.keyboard.press('ArrowDown'); await d.keyboard.press('Enter'); await d.waitForTimeout(250);
check('arrow and Enter open the first suggestion', d.url().includes('#/topic/') || d.url().includes('#/flashcards'), d.url());
check('suggestions close after choosing', await d.locator('.sx-pop').count() === 0);
await d.fill('.head-row input[name=q]', 'gips'); await d.waitForTimeout(150);
await d.locator('.sx-opt.all').click(); await d.waitForTimeout(250);
check('"See all" opens the search page', d.url().includes('#/search?q=gips') && await d.locator('.sx-row').count() > 0);
await go(d, '#/today');
check('Today nav link is marked current', await d.locator('.nav a[data-nav="study"][aria-current="page"]').count() === 1);
await c3.close();

await b.close();
console.log(errs.length ? '\nFAILED: ' + errs.join('; ') : '\nAll platform flows pass.');
process.exit(errs.length ? 1 : 0);
