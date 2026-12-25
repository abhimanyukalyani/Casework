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
check('Today asks one question on a first visit', await p.locator('[data-ask-level]').count() === 3 && await p.locator('.td [aria-pressed="true"]').count() === 0);
check('the phone bar opens Today', await p.locator('.tabbar a[href="#/today"]').isVisible());
await go(p, '#/flashcards?mode=due');
check('the due queue opens', (await p.locator('#fcPos').innerText()).includes('of 10') && await p.locator('#fcMode').inputValue() === 'due');
check('card shows its box label', (await p.locator('#fcBackTag').innerText()).includes('New card'));
await p.keyboard.press('m'); await p.waitForTimeout(80);
check('a missed card comes back later in the session (deck grows to 11)', (await p.locator('#fcPos').innerText()).includes('of 11'));
for (let i = 0; i < 10; i++) { await p.keyboard.press('k'); await p.waitForTimeout(40); }
check('deck finishes after the missed card is known', !(await p.locator('#fcDone').isHidden()) && (await p.locator('#fcDoneTxt').innerText()).includes('due tomorrow'));
await go(p, '#/progress');
check('the 7-day forecast shows cards tomorrow', Number((await p.locator('.pf-fore .f').nth(1).locator('.n').innerText())) > 0);

/* plan: three taps */
await go(p, '#/today');
await p.click('[data-ask-level="2"]'); await p.fill('#tdDate', iso(120)); await p.click('[data-ask-date]'); await p.click('[data-ask-hours="5"]'); await p.waitForTimeout(200);
check('three answers leave one next step', await p.locator('.td-go').count() === 1 && /#\/lesson\//.test(await p.locator('.td-go').getAttribute('href')));
check('nothing is wider than the phone', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
check('Start is on the first screen, above the bar', await p.evaluate(() => { const r = document.querySelector('.td-go').getBoundingClientRect(), t = document.querySelector('.tabbar').getBoundingClientRect(); return r.bottom < t.top; }));
await p.click('[data-mins="15"]'); await p.waitForTimeout(100);
check('15 minutes re-cuts the session', await p.locator('[data-mins="15"][aria-pressed="true"]').count() === 1);
await go(p, '#/plan');
check('the calendar opens on weeks on a phone', await p.locator('.td-list .td-lw').count() > 0);
check('no sideways scroll on the calendar', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
await p.click('#planEdit');
for (const d of [1, 3, 4, 6]) { await p.click('[data-dow="' + d + '"]'); await p.waitForTimeout(80); }
check('no study set on days you do not study', await p.evaluate(() => { const pl = window.Progress.data().plan; return window.Planner.schedule(window.Planner.build(pl, Date.now()), pl).every(d => !d.items.length || [0, 2, 5].includes(d.dow)); }));
const gl = await p.locator('#planGoogle').getAttribute('href');
check('Google Calendar link adds one repeating block until the exam', gl.startsWith('https://calendar.google.com/calendar/render?action=TEMPLATE') && decodeURIComponent(gl).includes('RRULE:FREQ=WEEKLY;BYDAY=MO,WE,SA'));
const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#planIcs')]);
const icsText = require('node:fs').readFileSync(await dl.path(), 'utf8');
check('calendar file downloads with the repeating block and the exam', dl.suggestedFilename() === 'cfa-study-block.ics' && icsText.includes('RRULE:FREQ=WEEKLY;BYDAY=MO,WE,SA') && icsText.includes('exam'));
for (const d of [1, 3, 4, 6]) { await p.click('[data-dow="' + d + '"]'); await p.waitForTimeout(80); }   /* back to every day */
await go(p, '#/today');
await p.click('[data-skip]'); await p.waitForTimeout(200);
check('not today: a day off, and it can be undone', /Day off/.test(await p.locator('.td h1').innerText()) && await p.locator('[data-unskip]').count() === 1);
await p.click('[data-unskip]'); await p.waitForTimeout(200);
check('undo brings today back', await p.locator('.td-go').count() === 1);
/* the plan's memory and every other situation: tests/learner-dom.mjs today, without a browser */

/* topic use and progress */
await go(p, '#/topic/l1-bond-duration');
const wrong = p.locator('[data-q="q-bd-1"] .opt', { hasNotText: '+2.65%' }).first(); await wrong.click();
await go(p, '#/progress');
check('progress counts the answer', (await p.locator('.pf-tile').nth(1).innerText()).includes('1 answer'));
check('weakest topics lists bond duration', (await p.locator('.pf-list.num').innerText()).includes('Bond pricing'));
check('mistake bars show', await p.locator('.pf-hbars .hb').count() === 4);
const lv1 = p.locator('.pf-level-d').first(); if (!(await lv1.evaluate(d => d.open))) { await lv1.locator(':scope > summary').click(); await p.waitForTimeout(300); }
await lv1.locator('.pf-sub', { hasText: 'Fixed income' }).locator('summary').click();
await p.waitForTimeout(400); // the motion layer animates <details> open
check('subject opens to its topics with status', (await p.locator('.pf-sub[open] .pf-topics').innerText()).includes('Needs work'));
const [ex] = await Promise.all([p.waitForEvent('download'), p.click('#pfExport')]);
check('progress file downloads', /casework-progress-.*\.json/.test(ex.suggestedFilename()));
const exPath = await ex.path();

/* search page */
await go(p, '#/search?q=wacc');
check('search page finds WACC across kinds', (await p.locator('.sx-row').count()) >= 3);
await p.click('[data-kind="topic"]'); await p.waitForTimeout(100);
check('practice filter keeps only practice pages', (await p.locator('.sx-row').allInnerTexts()).every(t => /^practice/i.test(t)));
await p.fill('#sxQ', 'level 3 currency'); await p.waitForTimeout(300);
check('typing updates results live and the level words filter', (await p.locator('.sx-row').allInnerTexts()).every(t => /LEVEL III|Level III/.test(t)) && p.url().includes('q=level'));
await p.fill('#sxQ', 'qqzzxx'); await p.waitForTimeout(300);
check('no match says so', (await p.locator('#sxOut').innerText()).includes('Nothing matches'));

/* load the saved progress file into a clean browser */
const ctx2 = await b.newContext({ viewport: { width: 390, height: 860 } });
const p2 = await ctx2.newPage(); p2.on('pageerror', e => errs.push('pageerror2 ' + e.message));
await go(p2, '#/progress');
await p2.setInputFiles('#pfImport', exPath); await p2.waitForTimeout(1200);
check('loading the file brings the progress across', (await p2.locator('.pf-tile').nth(1).innerText()).includes('1 answer'));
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
await go(d, '#/plan');
check('laptop calendar opens on the month', await d.locator('.td, .td-setup').count() > 0);
await go(d, '#/today');
check('Today nav link is marked current', await d.locator('.nav a[data-nav="study"][aria-current="page"]').count() === 1);
await c3.close();

await b.close();
console.log(errs.length ? '\nFAILED: ' + errs.join('; ') : '\nAll platform flows pass.');
process.exit(errs.length ? 1 : 0);
