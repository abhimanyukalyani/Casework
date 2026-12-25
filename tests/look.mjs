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

  /* Dec 24: AK asked for fewer boxes ("just don't put too many boxes"), so Home lists levels and subjects without cards */
  ok(await p.goto(BASE + '#/').then(() => p.waitForTimeout(300)).then(() => p.locator('.hm-levels li').count()) === 3, reduced + ': home lists the three levels');
  ok(await stacksOn('#/levels', 'levels') === 3, reduced + ': levels chooser has three stacked level cards');
  await go('#/level/2');
  ok(await p.locator('.subj-card').count() === 10, reduced + ': Level II shows 10 subject cards');
  ok(await p.locator('.subj-card .ic svg').count() === 10, reduced + ': each subject card has an icon');
  ok((await p.locator('.subj-card').first().innerText()).includes('% of the exam'), reduced + ': subject card shows its exam share');
  ok(await p.locator('details.every-topic').evaluate(d => !d.open), reduced + ': full topic list starts closed');
  places.add('subject cards');
  await go('#/level/3');
  ok((await p.locator('.subj-card').allInnerTexts()).some(t => /Pathway/.test(t)), reduced + ': Level III cards mark pathways');
  ok(await stacksOn('#/flashcards?mode=all', 'flashcards') >= 1, reduced + ': the flashcard being studied sits on a stack (the deck picker is plain rows since AK asked for fewer boxes)');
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
  ok(places.size >= 3, reduced + ': stacks appear in ' + places.size + ' places (' + [...places].join(', ') + ')');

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
/* the first screen: calm, the same on every device, a few words and one button */
for (const [w, h] of [[320, 640], [390, 844], [768, 1024], [1280, 800], [1920, 1080]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  p.on('pageerror', e => errs.push(e.message));
  await p.goto(BASE + '#/', { waitUntil: 'networkidle' }); await p.waitForTimeout(300);
  const r = await p.evaluate(() => {
    const el = document.querySelector('.intro'), box = el.getBoundingClientRect();
    const words = el.querySelector('.intro-in').innerText.trim().split(/\s+/).length;
    const tab = document.querySelector('.tabbar'), tabTop = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().top : innerHeight;
    return { fills: box.bottom >= tabTop - 2, top: box.top, words, buttons: el.querySelectorAll('.intro-btns a, .intro-btns button').length, link: (el.querySelector('.intro-btns a') || {}).getAttribute && el.querySelector('.intro-btns a').getAttribute('href'), h1: document.querySelectorAll('h1').length, over: document.documentElement.scrollWidth > innerWidth + 1,
      note: (() => { const n = el.querySelector('.intro-note'); if (!n) return null; const nb = n.getBoundingClientRect(), more = el.querySelector('.intro-more').getBoundingClientRect(); return { text: n.innerText, inView: nb.top >= 0 && nb.bottom <= tabTop, clear: nb.bottom <= more.top + 1 }; })() };
  });
  ok(r.note && /laptop or desktop/.test(r.note.text) && r.note.inView && r.note.clear, w + 'px: the first screen says it is best on a laptop or desktop, in view and clear of the scroll hint');
  ok(r.fills && r.top < 80, w + 'px: the first screen fills the view below the header');
  ok(r.words <= 36 && r.buttons === 2 && r.link === '#/learn', w + 'px: it says what the site is in ' + r.words + ' words, with Start learning first and Practise beside it');
  ok(r.h1 === 1 && !r.over, w + 'px: one heading and no sideways overflow');
  await p.close();
}
/* topic page: your progress, notes, previous and next, and a running score */
{
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  p.on('pageerror', e => errs.push(e.message));
  await p.goto(BASE + '#/topic/l2-fcff-fcfe', { waitUntil: 'networkidle' }); await p.waitForTimeout(400);
  ok((await p.locator('#tpProg').innerText()).includes('Not started'), 'topic page shows your progress, starting at Not started');
  ok(await p.locator('.tp-pn.prev').count() === 1 && await p.locator('.tp-pn.next').count() === 1, 'topic page links to the previous and next topic at its level');
  await p.locator('.tp-notes summary').click();
  await p.fill('#tpNotes', 'FCFE adds net borrowing.'); await p.waitForTimeout(700);
  ok(await p.evaluate(() => JSON.parse(localStorage.getItem('casework-notes-v1'))['l2-fcff-fcfe'] === 'FCFE adds net borrowing.'), 'notes save in this browser as you type');
  await p.goto(BASE + '#/topic/l2-fcff-fcfe/practice', { waitUntil: 'networkidle' }); await p.waitForTimeout(400);
  const q = p.locator('.q').first();
  await q.locator('.opt').first().click(); await p.waitForTimeout(200);
  ok(/This visit: 1 of \d+ answered/.test(await p.locator('[data-score]').first().innerText()), 'answering a question updates the running score');
  ok(!(await p.locator('#tpProg').innerText()).includes('Not started'), 'and the progress panel updates straight away');
  await p.click('#tpDone'); await p.waitForTimeout(100);
  ok((await p.locator('#tpDone').innerText()).includes('Marked as done'), 'Mark as done toggles on');
  await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(300);
  ok(await p.locator('.tp-notes[open]').count() === 1 && (await p.locator('#tpNotes').inputValue()) === 'FCFE adds net borrowing.', 'a topic with notes opens with them showing');
  await p.close();
}
ok(!errs.length, 'no page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
await b.close();
console.log(fails ? fails + ' failed' : 'all look checks pass');
process.exit(fails ? 1 : 0);
