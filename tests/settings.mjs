// Settings page: study preferences, download and load all data (never Ask AI keys), delete everything.
// Run with the local server on 8787: node tests/settings.mjs
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright-core');
const base = process.argv[2] || 'http://127.0.0.1:8787/';
const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/chs/chrome-headless-shell-linux64/chrome-headless-shell', args: ['--proxy-bypass-list=127.0.0.1;localhost'] });
let fails = 0;
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, acceptDownloads: true });
const p = await ctx.newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(base + '#/settings', { waitUntil: 'networkidle' }); await p.waitForTimeout(300);
ok((await p.locator('h1').innerText()) === 'Settings', 'the settings page opens');
ok((await p.locator('main').innerText()).includes('Not set up'), 'with nothing saved, the plan reads as not set up');
ok(await p.locator('a[href="#/settings"]').count() >= 1, 'settings is linked from the menu or footer');
/* some of everything a visitor builds up, plus a saved key */
await p.evaluate(() => {
  localStorage.setItem('casework-notes-v1', JSON.stringify({ 'l1-duration': { text: 'convexity is the curve', at: Date.now() } }));
  const qb = { sessions: { s1: { id: 's1', created: Date.now(), qids: [], answers: {} } }, flags: { x: 1 }, prefs: {} };
  localStorage.setItem('casework-qbank-v1', JSON.stringify(qb));
  localStorage.setItem('casework-ask-key-openai', 'sk-test-not-real');
});
await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(300);
const txt = await p.locator('main').innerText();
ok(/1\s+question bank sessions/.test(txt) && /1\s+topics with notes/.test(txt), 'the page counts what is saved');
ok(txt.includes('Keys saved in this browser: OpenAI'), 'saved Ask AI keys are named');
await p.selectOption('#setNew', '20');
ok(await p.evaluate(() => window.SRS.newPerDay()) === 20, 'new cards a day is saved');
const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#setExport')]);
const file = await dl.path(); const data = JSON.parse(readFileSync(file, 'utf8'));
const keys = Object.keys(data.data || {});
ok(keys.includes('casework-qbank-v1') && keys.includes('casework-notes-v1') && keys.includes('casework-platform-v1'), 'the download holds question bank sessions, notes and the plan');
ok(!JSON.stringify(data).includes('sk-test-not-real'), 'the download never includes Ask AI keys');
await p.click('#setForget'); await p.waitForTimeout(300);
ok(await p.evaluate(() => localStorage.getItem('casework-ask-key-openai')) === null && (await p.locator('main').innerText()).includes('No keys saved'), 'Forget all keys removes them');
await p.click('#setWipe'); await p.waitForTimeout(100);
ok((await p.locator('#setWipe').innerText()).includes('Tap again'), 'delete asks once more first');
ok(await p.evaluate(() => !!localStorage.getItem('casework-notes-v1')), 'nothing is deleted on the first tap');
await p.click('#setWipe'); await p.waitForTimeout(1200);
ok(await p.evaluate(() => Object.keys(localStorage).filter(k => /^casework-(notes|qbank|progress)/.test(k)).length) === 0, 'a second tap deletes everything');
/* load the downloaded file back */
await p.goto(base + '#/settings', { waitUntil: 'networkidle' }); await p.waitForTimeout(300);
await p.setInputFiles('#setImport', file); await p.waitForTimeout(1500);
ok(await p.evaluate(() => !!localStorage.getItem('casework-notes-v1') && !!localStorage.getItem('casework-qbank-v1')), 'loading the file brings notes and sessions back');
ok(await p.evaluate(() => localStorage.getItem('casework-ask-key-openai')) === null, 'loading never brings a key');
await p.goto(base + '#/settings', { waitUntil: 'networkidle' });
await p.setInputFiles('#setImport', { name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('not json') }); await p.waitForTimeout(400);
ok((await p.locator('#setMsg').innerText()).includes('didn’t load'), 'a bad file says so and changes nothing');
for (const w of [320, 1280]) { await p.setViewportSize({ width: w, height: 900 }); await p.waitForTimeout(150); ok(!(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), 'no sideways overflow at ' + w); }
ok(!errs.length, 'no page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
await b.close();
console.log(fails ? fails + ' failed' : 'settings: all pass');
process.exit(fails ? 1 : 0);
