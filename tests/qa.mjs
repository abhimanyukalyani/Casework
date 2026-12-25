// Screenshot QA: every key route at 320, 390, 768 and 1280 px. Flags sideways overflow and console errors.
// Usage: node tests/qa.mjs http://127.0.0.1:8787/ outdir
import { createRequire } from 'node:module';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright-core');
const base = process.argv[2] || 'http://127.0.0.1:8787/';
const out = process.argv[3] || '/tmp/qa';
const only = process.argv[4] ? process.argv[4].split(',') : null;
const routes = [
  ['home', '#/'], ['level1', '#/level/1'], ['level2-fi', '#/level/2/fixed-income'], ['subject-fi', '#/subject/fixed-income'],
  ['topic-bond', '#/topic/l1-bond-duration'], ['topic-curve', '#/topic/l1-spot-forward-par'], ['topic-tree', '#/topic/l2-rate-tree-callable'],
  ['topic-sec', '#/topic/l1-securitization'], ['topic-imm', '#/topic/l3-immunisation'], ['topic-yc', '#/topic/l3-yield-curve-strategies'], ['topic-cr', '#/topic/l3-credit-strategies'], ['topic-fw', '#/topic/l1-forward-pricing'], ['topic-pcp', '#/topic/l1-put-call-parity'], ['topic-vs', '#/topic/l2-valuing-forwards-swaps'], ['topic-ov', '#/topic/l2-option-valuation'], ['topic-fcf', '#/topic/l2-fcff-fcfe'], ['topic-ri', '#/topic/l2-residual-income'], ['topic-reg', '#/topic/l2-regression'], ['topic-fx', '#/topic/l2-fx-translation'], ['topic-pen', '#/topic/l2-pensions'], ['topic-ic', '#/topic/l2-intercorporate'], ['topic-cds', '#/topic/l2-credit-cds'], ['topic-par', '#/topic/l2-parity-conditions'], ['topic-eth', '#/topic/l2-ethics-vignettes'], ['topic-coc', '#/topic/l2-cost-of-capital'], ['topic-ts', '#/topic/l2-time-series'], ['topic-am', '#/topic/l2-active-management'], ['topic-pc', '#/topic/l2-private-company'], ['topic-bb', '#/topic/l2-dividends-buybacks'], ['topic-re', '#/topic/l2-real-estate'], ['topic-ml', '#/topic/l2-machine-learning'], ['topic-bt', '#/topic/l2-backtesting'], ['topic-ga', '#/topic/l2-growth-accounting'], ['topic-sb', '#/topic/l2-share-pay-banks'], ['topic-co', '#/topic/l2-commodities'], ['topic-cm', '#/topic/l1-capm-sml'], ['topic-ta', '#/topic/l1-two-asset-risk'], ['topic-hf', '#/topic/l1-hedge-fund-fees'], ['topic-lv', '#/topic/l1-leverage'], ['topic-nv', '#/topic/l1-npv-irr'], ['topic-wc', '#/topic/l1-working-capital'], ['topic-mg', '#/topic/l1-margin'], ['topic-dd', '#/topic/l1-ddm-multiples'], ['topic-fxc', '#/topic/l1-fx-cross-rates'], ['topic-iv', '#/topic/l1-inventory'], ['topic-cfi', '#/topic/l1-cash-flow-indirect'], ['topic-dt', '#/topic/l1-deferred-tax'], ['topic-ll', '#/topic/l1-long-lived-assets'], ['topic-tv', '#/topic/l1-time-value'], ['topic-ht', '#/topic/l1-hypothesis-testing'], ['topic-e1', '#/topic/l1-ethics'], ['topic-os', '#/topic/l3-option-strategies'], ['topic-at', '#/topic/l3-attribution'], ['topic-tc', '#/topic/l3-trading-costs'], ['topic-bh', '#/topic/l3-behavioural'], ['topic-ips', '#/topic/l3-ips'], ['topic-cr2', '#/topic/l3-constructed-response'], ['topic-cme', '#/topic/l3-cme'], ['topic-ovl', '#/topic/l3-overlay-derivatives'], ['topic-pd', '#/topic/l3-private-debt'], ['topic-bo', '#/topic/l3-buyouts'], ['topic-ps', '#/topic/l3-private-structures'], ['topic-ra', '#/topic/l3-real-assets'], ['topic-tx', '#/topic/l3-taxes-concentrated'], ['topic-as', '#/topic/l3-equity-strategies'], ['topic-cur', '#/topic/l3-currency-management'], ['topic-aa', '#/topic/l3-asset-allocation'], ['topic-eg', '#/topic/l3-ethics-gips'], ['topic-planned', '#/topic/l3-ips'], ['flashcards', '#/flashcards'], ['review', '#/review'], ['search', '#/search?q=duration'], ['about', '#/about'], ['disclaimer', '#/disclaimer'], ['privacy', '#/privacy'], ['notfound', '#/no-such-page'], ['flashcards-due', '#/flashcards?mode=due'], ['search-empty', '#/search'], ['today', '#/today'], ['progress', '#/progress'], ['plan', '#/plan'], ['qbank-history', '#/qbank/history'], ['formulas-3', '#/formulas/3'], ['formulas-2-fi', '#/formulas/2?s=fixed-income']
].filter(r => !only || only.includes(r[0]));
const widths = (process.env.WIDTHS || '320,390,768,1280').split(',').map(Number);
const fs = await import('node:fs'); fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: '/opt/chs/chrome-headless-shell-linux64/chrome-headless-shell', args: ['--proxy-server=' + (process.env.HTTPS_PROXY || ''), '--proxy-bypass-list=127.0.0.1;localhost'] });
const problems = [];
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' }); // no easing-in, so full-page shots show everything
  const page = await ctx.newPage();
  page.on('console', m => { if (m.type() === 'error') problems.push(`[${w}] console: ${m.text()}`); });
  page.on('pageerror', e => problems.push(`[${w}] pageerror: ${e.message}`));
  for (const [name, hash] of routes) {
    await page.goto(base + hash, { waitUntil: 'networkidle' }).catch(() => page.goto(base + hash));
    await page.evaluate(() => document.fonts && document.fonts.ready);
    await page.waitForTimeout(250);
    const o = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth, bad = [];
      document.querySelectorAll('main *, header *, footer *').forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.width && (r.right > vw + 0.5 || r.left < -0.5)) {
          let p = el.parentElement, clipped = false;
          while (p) { const cs = getComputedStyle(p); if (/(auto|scroll|hidden|clip)/.test(cs.overflowX) && p !== document.body && p !== document.documentElement) { clipped = true; break; } p = p.parentElement; }
          if (!clipped) bad.push((el.className || el.tagName) + ' ' + Math.round(r.left) + '..' + Math.round(r.right));
        }
      });
      return { sw: document.documentElement.scrollWidth, vw, bad: bad.slice(0, 6) };
    });
    if (o.sw > o.vw || o.bad.length) problems.push(`[${w}] ${name}: scrollWidth ${o.sw} > ${o.vw}; ${o.bad.join(' | ')}`);
    await page.screenshot({ path: `${out}/${name}-${w}.png`, fullPage: true });
  }
  await ctx.close();
}
await browser.close();
console.log(problems.length ? problems.join('\n') : 'No overflow or console errors.');
