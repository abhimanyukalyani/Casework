// Flashcards: opens on a choice of decks, and a finished round offers the cards missed in it.
// Run with the local server on 8787: node tests/fc-picker.mjs
import { createRequire } from 'node:module';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright-core');
const base = process.argv[2] || 'http://127.0.0.1:8787/';
const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/chs/chrome-headless-shell-linux64/chrome-headless-shell', args: ['--proxy-bypass-list=127.0.0.1;localhost'] });
let fails = 0;
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(base + '#/flashcards', { waitUntil: 'networkidle' }); await p.waitForTimeout(300);
ok(await p.locator('#fcCard').count() === 0, 'Flashcards opens on a choice of decks, not on a card');
ok(await p.locator('.fc-deck').count() === 3 && await p.locator('.fc-lv').count() === 3, 'study-now decks and the three levels are shown');
ok(await p.locator('.subj-cards .subj-card .ic svg').count() >= 10, 'subject decks are cards with icons');
ok((await p.locator('.fc-lv').first().innerText()).includes('0 of'), 'each level deck shows how many cards are known');
await p.click('.fc-lv >> nth=1'); await p.waitForTimeout(300);
ok(p.url().includes('level=2') && await p.locator('#fcCard').count() === 1, 'a level deck opens straight into its cards');
const total = +((await p.locator('#fcPos').innerText()).match(/of (\d+)/) || [])[1];
/* run a small deck: the first subject deck at Level II, mark two missed and the rest known */
await p.selectOption('#fcSubject', { index: 1 }); await p.waitForTimeout(200);
const n = +((await p.locator('#fcPos').innerText()).match(/of (\d+)/) || [])[1];
ok(n > 2 && n < total, 'narrowing to a subject gives a smaller deck (' + n + ' cards)');
for (let i = 0; i < n; i++) { await p.click(i < 2 ? '#fcMiss' : '#fcGot'); await p.waitForTimeout(30); }
ok(!(await p.locator('#fcDone').isHidden()), 'the round finishes');
ok((await p.locator('#fcPct').innerText()).includes(Math.round((n - 2) / n * 100) + '% known'), 'the summary shows the share known this round');
ok((await p.locator('#fcRound').innerText()).includes('2 cards'), 'it offers the 2 cards missed this round');
await p.click('#fcRound'); await p.waitForTimeout(200);
ok((await p.locator('#fcPos').innerText()).includes('of 2'), 'going over the missed cards starts a 2-card round');
await p.click('text=← All decks'); await p.waitForTimeout(300);
ok(await p.locator('.fc-deck').count() === 3, 'All decks goes back to the choice');
ok((await p.locator('.fc-deck >> nth=1').innerText()).includes('2'), 'the Still weak deck now counts the 2 missed cards');
await p.goto(base + '#/flashcards?mode=all', { waitUntil: 'networkidle' }); await p.waitForTimeout(200);
ok(p.url().includes('mode=all') && await p.locator('#fcCard').count() === 1, 'Every card stays in the deck on reload');
for (const w of [320, 1280]) { await p.goto(base + '#/flashcards'); await p.setViewportSize({ width: w, height: 900 }); await p.waitForTimeout(200); ok(!(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), 'no sideways overflow at ' + w); }
ok(!errs.length, 'no page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
await b.close();
console.log(fails ? fails + ' failed' : 'Flashcard decks: all pass');
process.exit(fails ? 1 : 0);
