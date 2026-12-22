/* Look checks: subject cards, stacked cards in at least five places, neutral starts.
   Run with the site served at http://127.0.0.1:8787/ (see README). */
import { createRequire } from 'node:module';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright-core');
const BASE = process.env.BASE || 'http://127.0.0.1:8787/';
const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/chs/chrome-headless-shell-linux64/chrome-headless-shell', args: ['--proxy-bypass-list=127.0.0.1;localhost'] });
let fails = 0;
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const errs = [];

for (const reduced of ['no-preference', 'reduce']) {
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: reduced, hasTouch: true, isMobile: true });
  p.on('pageerror', e => errs.push(e.message));
  const go = async h => { await p.goto(BASE + h, { waitUntil: 'networkidle' }); await p.waitForTimeout(350); };
  const places = new Set();
  const stacksOn = async (h, name) => { await go(h); const n = await p.locator('.stack').count(); if (n) places.add(name); return n; };

  ok(await stacksOn('#/', 'home') >= 3, reduced + ': home shows level cards and subject cards as stacks');
  ok(await stacksOn('#/levels', 'levels') === 3, reduced + ': levels chooser has three stacked level cards');
  await go('#/level/2');
  ok(await p.locator('.subj-card').count() === 10, reduced + ': Level II shows 10 subject cards');
  ok(await p.locator('.subj-card .ic svg').count() === 10, reduced + ': each subject card has an icon');
  ok((await p.locator('.subj-card').first().innerText()).includes('% of the exam'), reduced + ': subject card shows its exam share');
  ok(await p.locator('details.every-topic').evaluate(d => !d.open), reduced + ': full topic list starts closed');
  places.add('subject cards');
  await go('#/level/3');
  ok((await p.locator('.subj-card').allInnerTexts()).some(t => /Pathway/.test(t)), reduced + ': Level III cards mark pathways');
  ok(await stacksOn('#/flashcards', 'flashcards') >= 1, reduced + ': flashcard deck is a stack');
  ok(await stacksOn('#/today', 'today') >= 1, reduced + ': Today shows the due-cards stack');
  await go('#/qbank');
  ok(await p.locator('.qb-subj').count() === 0, reduced + ': question bank starts with no level and no subject cards');
  await go('#/qbank?level=1');
  ok(await p.locator('.qb-subj').count() >= 10, reduced + ': Level I subject picker shows cards');
  ok(await p.locator('.qb-stack').count() === 3, reduced + ': three stacked mock exam buttons');
  places.add('mocks');
  await p.locator('.qb-subj').first().click(); await p.waitForTimeout(150);
  ok(await p.locator('#qbSubClear').count() === 1, reduced + ': picking a subject offers Clear subjects');
  await p.locator('#qbSubClear').click(); await p.waitForTimeout(150);
  ok(await p.locator('.qb-subj[aria-pressed="true"]').count() === 0, reduced + ': Clear subjects clears them');
  ok(places.size >= 5, reduced + ': stacks appear in ' + places.size + ' places (' + [...places].join(', ') + ')');

  /* motion: scrolled into view fans out on touch screens, stays still with reduced motion */
  await go('#/qbank?level=1');
  await p.locator('.qb-stack').first().scrollIntoViewIfNeeded(); await p.waitForTimeout(700);
  const tf = await p.locator('.qb-stack').first().evaluate(e => getComputedStyle(e, '::after').transform);
  const rotated = tf !== 'none' && !/^matrix\([\d.]+, 0, 0, /.test(tf);
  ok(reduced === 'reduce' ? !rotated : rotated, reduced + ': stack ' + (reduced === 'reduce' ? 'stays still' : 'fans out on scroll') + ' (' + tf + ')');
  await go('#/review');
  ok(await p.locator('.rv-subj .chip svg').count() >= 10, reduced + ': review subject filter uses icon chips');
  await p.close();
}
ok(!errs.length, 'no page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
await b.close();
console.log(fails ? fails + ' failed' : 'all look checks pass');
process.exit(fails ? 1 : 0);
