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

/* plan: set it once */
await go(p, '#/plan');
check('plan starts empty: nothing planned until set up', await p.locator('.pf-week').count() === 0 && (await p.locator('#planOut').innerText()).includes('What you’ll get'));
await p.click('[data-level="2"]');
await p.fill('#pfExam', iso(120)); await p.locator('#pfExam').dispatchEvent('change');
await p.fill('#pfHours', '5'); await p.locator('#pfHours').dispatchEvent('input'); await p.waitForTimeout(150);
check('plan shows a month calendar first', await p.locator('.mcal .mc.on').count() > 3 && await p.locator('#calWeeks').isHidden());
check('the first study day opens with its topics', await p.locator('#mDay .pf-plan').count() > 0);
await p.click('[data-calview="weeks"]'); await p.waitForTimeout(100);
check('plan shows weeks', await p.locator('.pf-week').count() >= 17);
check('pathway field hidden below Level III', await p.locator('#pathF').isHidden());
/* study only Mon, Wed, Sat */
for (const d of [1, 3, 4, 6]) await p.click('[data-dow="' + d + '"]');
await p.waitForTimeout(150);
check('session length follows the days picked', (await p.locator('#pfBlock').innerText()).includes('3 study days'));
check('no study set on days you do not study', await p.evaluate(() => [...document.querySelectorAll('.mcal button.mc.on')].every(b => { const d = new Date(b.dataset.day + 'T00:00:00').getDay(); return [1, 3, 6].includes(d); })));
await p.click('[data-calview="weeks"]'); await p.waitForTimeout(100);
const firstTopic = await p.locator('.pf-week.now .pf-plan .t').first().innerText();
await p.locator('.pf-week.now .pf-plan input').first().check(); await p.waitForTimeout(100);
check('ticking a topic marks it done', await p.locator('.pf-week.now .pf-plan.done').count() >= 1);
await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(150);
await p.click('[data-calview="weeks"]'); await p.waitForTimeout(100);
check('plan is remembered and the ticked topic has moved on', await p.locator('[data-level="2"][aria-pressed="true"]').count() === 1 && await p.locator('[data-dow="1"][aria-pressed="false"]').count() === 1 && !(await p.locator('.pf-week.now .pf-plan .t').allInnerTexts()).slice(0, 1).includes(firstTopic));
const gl = await p.locator('#planGoogle').getAttribute('href');
check('Google Calendar link adds one repeating block until the exam', gl.startsWith('https://calendar.google.com/calendar/render?action=TEMPLATE') && decodeURIComponent(gl).includes('RRULE:FREQ=WEEKLY;BYDAY=MO,WE,SA'));
const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#planIcs')]);
const icsText = require('node:fs').readFileSync(await dl.path(), 'utf8');
check('calendar file downloads with the repeating block and the exam', dl.suggestedFilename() === 'cfa-study-block.ics' && icsText.includes('RRULE:FREQ=WEEKLY;BYDAY=MO,WE,SA') && icsText.includes('exam'));
await p.click('[data-level="3"]'); await p.waitForTimeout(100);
check('Level III asks for a pathway', (await p.locator('#planErr').innerText()).includes('pathway') && !(await p.locator('#pathF').isHidden()));
await p.click('[data-path="pw"]'); await p.waitForTimeout(100);
await p.click('[data-calview="weeks"]'); await p.waitForTimeout(100);
check('Level III private wealth plan builds', await p.locator('.pf-week').count() > 3 && (await p.locator('#planOut').innerText()).includes('Investment policy'));
await p.click('[data-level="2"]'); await p.waitForTimeout(100);
for (const d of [1, 3, 4, 6]) await p.click('[data-dow="' + d + '"]');   /* back to every day */
await p.waitForTimeout(150);
await go(p, '#/today');
check('Today opens on today’s session with planned topics', (await p.locator('.ss h2').innerText()).includes('Today’s session') && await p.locator('.ss .pf-plan input[data-done]').count() > 0);
check('Today shows the next 7 days', await p.locator('.ss-strip li').count() === 7);
const todayTopics = await p.locator('.ss .pf-plan:not(.done) .t').allInnerTexts();
await p.click('[data-skip]'); await p.waitForTimeout(300);
check('skipping today moves its topics to later days', (await p.locator('.ss').innerText()).includes('took today off') && await p.locator('[data-unskip]').count() === 1);
await p.click('[data-unskip]'); await p.waitForTimeout(300);
check('undo skip brings today back', JSON.stringify(await p.locator('.ss .pf-plan:not(.done) .t').allInnerTexts()) === JSON.stringify(todayTopics));

/* the plan keeps itself up to date from what you do */
const planned = await p.locator('.ss .pf-plan:not(.done) input[data-done]').first().getAttribute('data-done');
await p.evaluate(id => window.Progress.markUsed(id), planned);
await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(200);
check('practising part of a long topic counts today’s share', (await p.locator('.ss').innerText()).includes('today’s share') && await p.locator('.ss .pf-plan:not(.done) input[data-done="' + planned + '"]').count() === 0);
check('the rest of that topic stays planned for later days', (await p.locator('.ss-strip').innerText()).length > 0 && await p.evaluate(id => { const s = window.Planner.build(window.Progress.data().plan, Date.now()); return s.weeks.some(w => w.items.some(it => it.id === id)); }, planned));
/* earlier sessions covered all but the last half hour, so today's practice finishes it */
await p.evaluate(id => { const pl = window.Progress.data().plan; pl.credit = { [id]: { '2000-01-01': window.Planner.topicHours(window.TOPICS.find(t => t.id === id)) - 0.5 } }; window.Progress.save(); }, planned);
await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(200);
check('finishing a topic’s last share ticks it for you', (await p.locator('.ss').innerText()).includes('Ticked for you') && await p.locator('.ss .pf-plan.done input[data-done="' + planned + '"]').count() === 1);
await p.locator('.ss .pf-plan.done input[data-done="' + planned + '"]').uncheck(); await p.waitForTimeout(100);
await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(200);
check('unticking sticks until you practise it again', await p.locator('.ss .pf-plan.done input[data-done="' + planned + '"]').count() === 0 && !(await p.locator('.ss').innerText()).includes('Ticked for you'));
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
