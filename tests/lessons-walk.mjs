// Clicks through the full lessons in a real browser: every chapter's opening and recap, and one whole chapter per
// subject with Next section, at laptop and phone widths. Looks for maths or diagrams that failed to render or run off
// the screen, broken Next section or contents links, missing videos and page errors.
// Run with the local server on 8787: node tests/lessons-walk.mjs [level]
import { createRequire } from 'node:module';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright-core');
const BASE = 'http://127.0.0.1:8787/';
const level = +(process.argv[2] || 2);
const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/chs/chrome-headless-shell-linux64/chrome-headless-shell', args: ['--proxy-bypass-list=127.0.0.1;localhost'] });
const problems = [];
let pages = 0;
const probe = async (p, where, w) => {
  pages++;
  const r = await p.evaluate(() => {
    const page = document.querySelector('.ls-page'); if (!page) return { missing: true, h1: (document.querySelector('h1') || {}).innerText };
    const vw = document.documentElement.clientWidth, txt = page.innerText;
    const raw = (txt.match(/.{0,20}(`|\\frac|\\times|\$\$|[A-Za-z]_\{).{0,20}/) || [])[0];
    const kerr = [...page.querySelectorAll('.katex-error, .ls-math-error')].map(e => e.textContent.slice(0, 40));
    /* anything wider than the screen that is not inside something that scrolls */
    const scrolls = el => { for (let e = el; e && e !== page; e = e.parentElement) { const o = getComputedStyle(e).overflowX; if (o === 'auto' || o === 'scroll' || o === 'hidden') return true; } return false; };
    const wide = [...page.querySelectorAll('*')].filter(e => { const bx = e.getBoundingClientRect(); return bx.width && bx.right > vw + 2 && !scrolls(e); }).slice(0, 2).map(e => e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0]);
    /* diagrams are drawn as SVG or as HTML (flows, side-by-side panels), so only an empty one counts as undrawn */
    const figs = [...page.querySelectorAll('[data-fig], .ls-fig')].filter(f => !f.children.length && !f.textContent.trim()).length;
    return { h1: (page.querySelector('h1') || {}).innerText, raw, kerr, wide, figs, over: document.documentElement.scrollWidth > vw + 1 };
  });
  const tag = w + 'px ' + where;
  if (r.missing) { problems.push(tag + ': no lesson page (' + r.h1 + ')'); return r; }
  if (r.raw) problems.push(tag + ': maths shown as code: "' + r.raw + '"');
  if (r.kerr.length) problems.push(tag + ': formula failed to typeset: ' + r.kerr.join(' | '));
  if (r.over || r.wide.length) problems.push(tag + ': runs off the screen: ' + r.wide.join(', '));
  if (r.figs) problems.push(tag + ': ' + r.figs + ' diagram(s) did not draw');
  return r;
};
const ids = await (async () => { const p = await b.newPage(); await p.goto(BASE + '#/', { waitUntil: 'networkidle' }); const x = await p.evaluate(l => (window.READINGS || []).filter(r => r.level === l).map(r => ({ id: r.id, area: r.area })), level); await p.close(); return x; })();
const firstOf = {}; ids.forEach(r => { if (!firstOf[r.area]) firstOf[r.area] = r.id; });
for (const w of [1366, 390]) {
  const p = await b.newPage({ viewport: { width: w, height: w > 700 ? 820 : 844 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  for (const { id } of ids) {
    await p.goto(BASE + '#/lesson/' + id, { waitUntil: 'networkidle' }); await p.waitForTimeout(250);
    const o = await probe(p, id + ' opening', w);
    if (o.missing) continue;
    const vj = await p.locator('.vid-jump').count(), vids = await p.locator('.rd-vids:not(.rd-arts) li').count(), arts = await p.locator('.rd-arts li').count();
    const vjText = vj ? (await p.locator('.vid-jump').first().innerText()).replace(/[^\w ]/g, '').trim() : '';
    if (!vj || vids < 3 || arts < 2) problems.push(w + 'px ' + id + ' opening: video button ' + vj + ', videos ' + vids + ', articles ' + arts);
    if (vj && !/^\d+ videos? and \d+ articles?$/.test(vjText)) problems.push(w + 'px ' + id + ' opening: button reads "' + vjText + '"');
    if (/(^|[^a-z])book chapter|wiley/i.test(await p.locator('main').innerText())) problems.push(w + 'px ' + id + ' opening: book text left');
    /* every contents link opens a page with that section's heading */
    if (w > 700) {
      const links = await p.$$eval('.ls-toc a', as => as.map(a => a.getAttribute('href')));
      for (const h of links) { await p.goto(BASE + h); await p.waitForTimeout(120); const ok = await p.locator('.ls-page h1').count(); if (!ok) problems.push(w + 'px ' + id + ': contents link ' + h + ' opens no section'); }
    }
    await p.goto(BASE + '#/lesson/' + id + '?s=recap', { waitUntil: 'networkidle' }); await p.waitForTimeout(250);
    await probe(p, id + ' recap', w);
    if (!(await p.locator('.rd-vids:not(.rd-arts) li').count()) || !(await p.locator('.rd-arts li').count())) problems.push(w + 'px ' + id + ' recap: videos or articles missing');
    if (!(await p.locator('.ls-practise a').count())) problems.push(w + 'px ' + id + ' recap: no link to practice');
  }
  /* one whole chapter per subject, by Next section */
  for (const id of Object.values(firstOf)) {
    await p.goto(BASE + '#/lesson/' + id, { waitUntil: 'networkidle' }); await p.waitForTimeout(250);
    let url = p.url(), n = 0;
    for (; n < 40; n++) {
      const nx = p.locator('.ls-next').last();
      if (!(await nx.count())) { problems.push(w + 'px ' + id + ': no Next button at ' + url.split('#')[1]); break; }
      if (!(await nx.isVisible())) problems.push(w + 'px ' + id + ': Next button hidden at ' + url.split('#')[1]);
      await nx.click(); await p.waitForTimeout(250);
      if (p.url() === url) { problems.push(w + 'px ' + id + ': Next did not move at ' + url.split('#')[1]); break; }
      url = p.url();
      if (!url.includes('#/lesson/' + id)) break; /* moved on to the next chapter */
      await probe(p, url.split('#/lesson/')[1], w);
      if (url.includes('s=recap') && !(await p.locator('.ls-next').count())) break;
    }
  }
  if (errs.length) problems.push(w + 'px page errors: ' + [...new Set(errs)].slice(0, 4).join(' | '));
  await p.close();
}
await b.close();
console.log(problems.length ? problems.join('\n') + '\n' + problems.length + ' problems in ' + pages + ' pages' : 'Lessons walk: ' + pages + ' pages at 1366 and 390 px, no problems.');
process.exit(problems.length ? 1 : 0);
