// Clicks through the main flows and checks the results. Run with the local server on 8787.
import { createRequire } from 'node:module';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright-core');
const b = await chromium.launch({ executablePath: '/opt/chs/chrome-headless-shell-linux64/chrome-headless-shell', args: ['--proxy-server=' + (process.env.HTTPS_PROXY || ''), '--proxy-bypass-list=127.0.0.1;localhost'] });
// Reduced motion: numbers show their final value at once, so the checks read settled results.
const p = await b.newPage({ viewport: { width: 390, height: 900 }, reducedMotion: 'reduce' });
const errs = []; p.on('pageerror', e => errs.push(e.message));
const check = (name, ok) => { console.log((ok ? 'ok   ' : 'FAIL ') + name); if (!ok) errs.push(name); };
await p.goto('http://127.0.0.1:8787/#/topic/l1-bond-duration', { waitUntil: 'networkidle' });
// answer q-bd-1 wrongly: find a wrong option (not the +2.65% one)
const wrong = p.locator('[data-q="q-bd-1"] .opt', { hasNotText: '+2.65%' }).first();
await wrong.click();
check('wrong answer shows mistake tag', (await p.locator('[data-q="q-bd-1"] .fb').innerText()).length > 20);
check('right option highlighted', await p.locator('[data-q="q-bd-1"] .opt.right').count() === 1);
await p.goto('http://127.0.0.1:8787/#/review'); await p.waitForTimeout(200);
check('review lists the missed question', await p.locator('[data-q="q-bd-1"]').count() === 1);
check('review badge shows count', (await p.locator('.mobile-panel [data-review-count]').innerText()).includes('1'));
await p.locator('[data-q="q-bd-1"] .opt', { hasText: '+2.65%' }).click();
await p.goto('http://127.0.0.1:8787/#/topic/l1-bond-duration'); await p.waitForTimeout(200);
await p.locator('[data-q="q-bd-1"] .opt', { hasText: '+2.65%' }).click();
await p.goto('http://127.0.0.1:8787/#/review'); await p.waitForTimeout(200);
check('two right answers clear it', await p.locator('[data-q="q-bd-1"]').count() === 0);
// flashcards
await p.goto('http://127.0.0.1:8787/#/flashcards?level=3'); await p.waitForTimeout(200);
const l3Cards = await p.evaluate(() => window.CARDS.filter(c => c.level === 3).length);
check('level filter gives every Level III card (' + l3Cards + ')', l3Cards > 62 && (await p.locator('#fcPos').innerText()).includes('of ' + l3Cards));
await p.keyboard.press('Space'); await p.waitForTimeout(100);
check('space flips', await p.locator('#fcCard.flip').count() === 1);
await p.keyboard.press('m'); await p.waitForTimeout(100);
check('miss goes to log', (await p.locator('#logT tbody tr').count()) === 1 && (await p.locator('#logT .weak').count()) === 1);
await p.selectOption('#fcMode', 'weak'); await p.waitForTimeout(100);
check('weak mode has 1 card', (await p.locator('#fcPos').innerText()).includes('of 1'));
// curve builder check
await p.goto('http://127.0.0.1:8787/#/topic/l1-spot-forward-par'); await p.waitForTimeout(200);
await p.fill('#z2', '3.015'); await p.click('[data-check="2"]'); await p.waitForTimeout(100);
check('correct z2 unlocks step 3', await p.locator('#z3').count() === 1);
await p.fill('#z3', '4'); await p.click('[data-check="3"]');
check('par-yield mistake explained', (await p.locator('#fb3').innerText()).includes('par yield'));
// tree
await p.goto('http://127.0.0.1:8787/#/topic/l2-rate-tree-callable'); await p.waitForTimeout(200);
await p.fill('#rtGuess', '100'); await p.click('#rtCheck'); await p.waitForTimeout(100);
check('typing a node value advances', (await p.locator('#rtExplain').innerText()).includes('Year 2'));
await p.click('#rtAll');
check('fill the rest shows call value', (await p.locator('#rtTry').innerText()).includes('1.0485'));
await p.fill('#rcMkt', '101.00'); await p.waitForTimeout(100);
const oas = await p.locator('#rcRes').innerText();
check('OAS computed', /Option-adjusted spread\s*[\d.]+ bp/.test(oas));
console.log(oas.match(/Option-adjusted spread\s*([\d.\-]+) bp/));
// securitization: 70/20/10 with loss 15 -> 0, 5, 10
await p.goto('http://127.0.0.1:8787/#/topic/l1-securitization'); await p.waitForTimeout(200);
await p.fill('#scG0', '10.5'); await p.fill('#scG1', '3'); await p.fill('#scG2', '1.5'); await p.click('#scCheck');
check('pro-rata guess explained', (await p.locator('#scFb').innerText()).includes('in proportion'));
await p.fill('#scG0', '0'); await p.fill('#scG1', '5'); await p.fill('#scG2', '10'); await p.click('#scCheck');
check('right loss split accepted', (await p.locator('#scFb').innerText()).startsWith('Right'));
// immunisation: steepening twist leaves barbell short
await p.goto('http://127.0.0.1:8787/#/topic/l3-immunisation'); await p.waitForTimeout(200);
await p.locator('#imTw').fill('100'); await p.waitForTimeout(100);
check('twist shows shortfall of 24,796', (await p.locator('#imRes').innerText()).includes('−24,796'));
await p.click('[data-k="bullet"]'); await p.waitForTimeout(100);
check('bullet survives the twist', (await p.locator('#imNote').innerText()).includes('exactly matches'));
// yield curve: flattening button narrows the gap to 0.39
await p.goto('http://127.0.0.1:8787/#/topic/l3-yield-curve-strategies'); await p.waitForTimeout(200);
await p.click('[data-s="0,-50,0"]'); await p.waitForTimeout(100);
check('flattening: bullet minus barbell +0.39%', (await p.locator('#ycRes').innerText()).includes('+0.39%'));
// credit: same-for-all +40bp gives positive excess return and a breakeven note
await p.goto('http://127.0.0.1:8787/#/topic/l3-credit-strategies'); await p.waitForTimeout(200);
check('credit excess return shown', /Excess return\s*[+−]\d/.test(await p.locator('#crRes').innerText()));
// forward game: round 1 is quoted too high, so carry; round 3 is fair
await p.goto('http://127.0.0.1:8787/#/topic/l1-forward-pricing'); await p.waitForTimeout(200);
await p.click('[data-pick="carry"]'); await p.waitForTimeout(100);
check('forward round 1: carry trade is right, profit 3.00', (await p.locator('#fgBody').innerText()).includes('Right') && (await p.locator('#fgBody').innerText()).includes('3.00'));
await p.click('#fgNext'); await p.click('[data-pick="carry"]'); await p.waitForTimeout(100);
check('forward round 2: carry is wrong', (await p.locator('#fgBody').innerText()).includes('Not this time'));
// put-call parity: builder names the fiduciary call; checker finds 1.76
await p.goto('http://127.0.0.1:8787/#/topic/l1-put-call-parity'); await p.waitForTimeout(200);
await p.click('[data-k="call"][data-v="1"]'); await p.click('[data-k="bond"][data-v="1"]'); await p.waitForTimeout(100);
check('builder names fiduciary call', (await p.locator('#pcName').innerText()).startsWith('Fiduciary call'));
check('parity checker shows 1.76', (await p.locator('#ppOut').innerText()).includes('1.76'));
// swaps mid-life: case values
await p.goto('http://127.0.0.1:8787/#/topic/l2-valuing-forwards-swaps'); await p.waitForTimeout(200);
check('forward value +1.53', (await p.locator('#vfRes').innerText()).includes('+1.53'));
check('swap value +406,923', (await p.locator('#vsRes').innerText()).includes('+406,923'));
await p.click('#vsFlat'); await p.waitForTimeout(100);
check('flat 3% curve: swap worth nothing', (await p.locator('#vsNote').innerText()).includes('worth nothing'));
// option hedging: four weeks at delta
await p.goto('http://127.0.0.1:8787/#/topic/l2-option-valuation'); await p.waitForTimeout(200);
check('BSM call 6.89', (await p.locator('#oeRes').innerText()).includes('6.89'));
await p.click('#hgGo'); check('empty share entry refused', (await p.locator('#hgMsg').innerText()).includes('whole number'));
for (let w = 0; w < 4; w++) { await p.click('#hgDelta'); await p.click('#hgGo'); await p.waitForTimeout(80); }
const end = await p.locator('#hgEnd').innerText();
check('hedged total −3,017.28', end.includes('−3,017.28'));
check('unhedged total +4,010.72', end.includes('+4,010.72'));
// FCF case: a tax slip gets its own hint, then the full chain to 196.29
await p.goto('http://127.0.0.1:8787/#/topic/l2-fcff-fcfe'); await p.waitForTimeout(200);
await p.fill('#sc0', '9.5'); await p.click('[data-check="0"]');
check('FCFF tax slip explained', (await p.locator('#sc0Fb').innerText()).includes('after tax'));
for (const [i, v] of [[0, '9'], [1, '8'], [2, '13.99'], [3, '244.86'], [4, '196.29']]) { await p.fill('#sc' + i, v); await p.click('[data-check="' + i + '"]'); await p.waitForTimeout(60); }
check('FCF case done: 82% from terminal value', (await p.locator('.splitbar').first().innerText()).includes('82%') && (await p.locator('.legend').first().innerText()).includes('161.30'));
await p.locator('#fvR').fill('12'); await p.waitForTimeout(80);
check('FCF sensitivity at 12%: 167.58', (await p.locator('#fvRes').innerText()).includes('167.58'));
// RI case: two misses offer the working; finish; sorter feedback
await p.goto('http://127.0.0.1:8787/#/topic/l2-residual-income'); await p.waitForTimeout(200);
await p.fill('#sc0', '5'); await p.click('[data-check="0"]'); await p.fill('#sc0', '6'); await p.click('[data-check="0"]');
check('two misses offer the working', await p.locator('[data-show="0"]').count() === 1);
await p.click('[data-show="0"]');
for (const [i, v] of [[1, '1'], [2, '6%'], [3, '45'], [4, '45']]) { await p.fill('#sc' + i, v); await p.click('[data-check="' + i + '"]'); await p.waitForTimeout(60); }
await p.locator('#riRoe').fill('10'); await p.waitForTimeout(80);
check('ROE 10%: value equals book', (await p.locator('#riRes').innerText()).includes('20.00'));
await p.click('[data-f="1"][data-m="ri"]'); await p.waitForTimeout(60);
check('sorter: Orbit Labs residual income is right', (await p.locator('#riFit').innerText()).includes('Right. With no dividends'));
// regression detective: wrong pick gets a clue, right pick then fix
await p.goto('http://127.0.0.1:8787/#/topic/l2-regression'); await p.waitForTimeout(200);
await p.click('[data-p="het"]'); await p.waitForTimeout(60);
check('regression: wrong pick points at the VIFs', (await p.locator('#rgBody').innerText()).includes('VIFs'));
await p.click('[data-p="mc"]'); await p.click('[data-x="mc"]'); await p.waitForTimeout(60);
check('regression: multicollinearity fix accepted', (await p.locator('#rgBody').innerText()).includes('standard errors are inflated'));
for (const k of ['het', 'ser', 'none', 'form']) { await p.click('#rgNext'); await p.click('[data-p="' + k + '"]'); await p.click('[data-x="' + k + '"]'); await p.waitForTimeout(40); }
await p.click('#rgNext');
check('regression: score 4 of 5 at first try', (await p.locator('#rgBody').innerText()).includes('4 of 5'));
// FX translation: default shows −30.90 in OCI; temporal shows +20.40 in NI
await p.goto('http://127.0.0.1:8787/#/topic/l2-fx-translation'); await p.waitForTimeout(200);
check('current rate CTA −30.90', (await p.locator('#fxRes').innerText()).includes('−30.90'));
await p.click('[data-m="tmp"]'); await p.waitForTimeout(60);
check('temporal gain +20.40, net income 148.80', (await p.locator('#fxRes').innerText()).includes('+20.40') && (await p.locator('#fxRes').innerText()).includes('148.80'));
check('note gives the other method', (await p.locator('#fxNote').innerText()).includes('−30.90 in other comprehensive income'));
// pensions: steps through, then the expected-return slider moves only US GAAP
await p.goto('http://127.0.0.1:8787/#/topic/l2-pensions'); await p.waitForTimeout(200);
await p.fill('#sc0', '50'); await p.click('[data-check="0"]');
await p.fill('#sc1', '1010'); await p.click('[data-check="1"]');
check('pension: actuarial-loss sign slip explained', (await p.locator('#sc1Fb').innerText()).includes('raises the obligation'));
for (const [i, v] of [[1, '1,050'], [2, '948'], [3, '-102'], [4, '45'], [5, '18']]) { await p.fill('#sc' + i, v); await p.click('[data-check="' + i + '"]'); await p.waitForTimeout(50); }
check('pension totals 47 both ways', (await p.locator('#peTab').innerText()).includes('47\t47'));
await p.locator('#peEr').fill('9'); await p.waitForTimeout(60);
check('9% expected return: US GAAP expense 9', (await p.locator('#peNote').innerText()).includes('expense is 9 instead of 18'));
// intercorporate: a wrong method guess is explained, then numbers appear
await p.goto('http://127.0.0.1:8787/#/topic/l2-intercorporate'); await p.waitForTimeout(200);
await p.click('[data-k="30"]'); await p.click('[data-g="con"]'); await p.waitForTimeout(50);
check('30%: consolidation guess corrected', (await p.locator('#icBody').innerText()).includes('significant influence but not control'));
await p.click('[data-g="eq"]'); await p.waitForTimeout(50);
check('30%: equity income 39, investment 354', (await p.locator('#icBody').innerText()).includes('39') && (await p.locator('#icBody').innerText()).includes('354'));
await p.click('[data-k="80"]'); await p.click('[data-g="con"]'); await p.click('[data-gw="1"]'); await p.waitForTimeout(50);
check('80% full goodwill 125', (await p.locator('#icBody').innerText()).includes('Full goodwill\t125'));
// credit: defaults give CVA 3.56 and fair value 102.10; CDS upfront 108,000
await p.goto('http://127.0.0.1:8787/#/topic/l2-credit-cds'); await p.waitForTimeout(200);
check('credit: CVA 3.56, fair value 102.10', (await p.locator('#cdRes').innerText()).includes('3.56') && (await p.locator('#cdRes').innerText()).includes('102.10'));
check('CDS upfront 108,000 and gain +135,000', (await p.locator('#csRes').innerText()).includes('108,000') && (await p.locator('#csRes').innerText()).includes('+135,000'));
await p.locator('#cdH').fill('0'); await p.waitForTimeout(50);
check('no default risk: spread 0', (await p.locator('#cdRes').innerText()).includes('0 bp'));
// parity lab: forward 85.39, carry +1.73% at 84
await p.goto('http://127.0.0.1:8787/#/topic/l2-parity-conditions'); await p.waitForTimeout(200);
check('parity: forward 85.39', (await p.locator('#paRes').innerText()).includes('85.39'));
check('carry +1.73% at 84', (await p.locator('#paCarry').innerText()).includes('+1.73%'));
await p.locator('#paE').fill('87'); await p.waitForTimeout(50);
check('carry loses at 87', (await p.locator('#paCarry').innerText()).includes('−1.92%'));
// ethics vignette: flag two breaches and one fine line, name one right
await p.goto('http://127.0.0.1:8787/#/topic/l2-ethics-vignettes'); await p.waitForTimeout(200);
for (const i of [2, 3, 8]) await p.click('[data-i="' + i + '"]');
await p.click('#evGo'); await p.waitForTimeout(50);
await p.selectOption('#evS2', 'ib'); await p.selectOption('#evS8', 'vb'); await p.click('#evShow'); await p.waitForTimeout(50);
const ev = await p.locator('#evBody').innerText();
check('ethics: found 2 of 5, named 1, one false flag', ev.includes('found 2 of 5') && ev.includes('named 1 correctly') && ev.includes('flagged 1 sentence'));
check('ethics: missed fair dealing shown', ev.includes('Missed: III(B) Fair dealing'));
// cost of capital: 0.800, 1.100, 13.60%, 11.32%; abroad 16.90%
await p.goto('http://127.0.0.1:8787/#/topic/l2-cost-of-capital'); await p.waitForTimeout(200);
const ccr = await p.locator('#ccRes').innerText();
check('coc: betas 0.800 and 1.100, WACC 11.32%', ccr.includes('0.800') && ccr.includes('1.100') && ccr.includes('11.32%'));
await p.click('[data-c="1"]'); await p.waitForTimeout(50);
check('coc abroad: cost of equity 16.90%', (await p.locator('#ccRes').innerText()).includes('16.90%'));
// time series: level 2.00, unit root note at slope 1, spot game score
await p.goto('http://127.0.0.1:8787/#/topic/l2-time-series'); await p.waitForTimeout(200);
check('ts: level 2.00 and forecast 3.200', (await p.locator('#tsRes').innerText()).includes('2.00') && (await p.locator('#tsRes').innerText()).includes('3.200'));
await p.locator('#tsB1').fill('1'); await p.waitForTimeout(50);
check('ts: slope 1 is a unit root', (await p.locator('#tsNote').innerText()).includes('unit root'));
await p.click('[data-p="none"]'); await p.waitForTimeout(40);
check('ts spot: wrong pick hints Dickey-Fuller', (await p.locator('#tsBody').innerText()).includes('Dickey-Fuller'));
for (const k of ['unit', 'seas', 'spur', 'arch', 'none']) { await p.click('[data-p="' + k + '"]'); await p.click('[data-x="' + k + '"]'); await p.click('#tsNext'); await p.waitForTimeout(30); }
check('ts spot: 4 of 5 first try', (await p.locator('#tsBody').innerText()).includes('4 of 5'));
// active management: IR 1.00 by default; long-only quant preset halves it
await p.goto('http://127.0.0.1:8787/#/topic/l2-active-management'); await p.waitForTimeout(200);
check('am: IR 1.00', (await p.locator('#amRes').innerText()).includes('1.00'));
await p.click('[data-pr="0.03,500,0.5"]'); await p.waitForTimeout(50);
check('am: long-only quant IR 0.34', (await p.locator('#amRes').innerText()).includes('0.34') && (await p.locator('#amNote').innerText()).includes('Constraints'));
// private company: additive-discount slip explained, stack shows 8.40
await p.goto('http://127.0.0.1:8787/#/topic/l2-private-company'); await p.waitForTimeout(200);
for (const [i, v] of [[0, '14'], [1, '140'], [2, '20']]) { await p.fill('#sc' + i, v); await p.click('[data-check="' + i + '"]'); await p.waitForTimeout(40); }
await p.fill('#sc3', '45'); await p.click('[data-check="3"]');
check('private: adding discounts explained', (await p.locator('#sc3Fb').innerText()).includes('multiply'));
await p.fill('#sc3', '40%'); await p.click('[data-check="3"]'); await p.fill('#sc4', '8.40'); await p.click('[data-check="4"]'); await p.waitForTimeout(50);
check('private: stack ends at 8.40', (await p.locator('#pcStack').innerText()).includes('8.40'));
// buyback: EPS 2.125 at 40; above the 53.33 break-even, EPS falls
await p.goto('http://127.0.0.1:8787/#/topic/l2-dividends-buybacks'); await p.waitForTimeout(200);
check('buyback EPS 2.125', (await p.locator('#bbRes').innerText()).includes('2.125'));
await p.locator('#bbP').fill('70'); await p.waitForTimeout(50);
check('buyback at 70: EPS falls', (await p.locator('#bbNote').innerText()).startsWith('EPS falls'));
// real estate: case through to FFO, then cap rate 8% gives NAV 19.75
await p.goto('http://127.0.0.1:8787/#/topic/l2-real-estate'); await p.waitForTimeout(200);
await p.fill('#sc0', '9'); await p.click('[data-check="0"]');
check('real estate: vacancy slip explained', (await p.locator('#sc0Fb').innerText()).includes('empty space'));
for (const [i, v] of [[0, '8.55'], [1, '6'], [2, '80'], [3, '21.83'], [4, '2.25']]) { await p.fill('#sc' + i, v); await p.click('[data-check="' + i + '"]'); await p.waitForTimeout(40); }
await p.locator('#reC').fill('8'); await p.waitForTimeout(50);
check('real estate: NAV 19.75 at 8%', (await p.locator('#reRes').innerText()).includes('19.75'));
// machine learning: example matrix, then threshold extremes
await p.goto('http://127.0.0.1:8787/#/topic/l2-machine-learning'); await p.waitForTimeout(200);
check('ml: precision 0.800, F1 0.727', (await p.locator('#mlRes').innerText()).includes('0.800') && (await p.locator('#mlRes').innerText()).includes('0.727'));
await p.locator('#mlTh').fill('0.9'); await p.waitForTimeout(50);
check('ml: high threshold means high precision, low recall', (await p.locator('#mlNote').innerText()).includes('High precision'));
// backtesting: fixing all four flaws leaves 9.1%; spot game feedback
await p.goto('http://127.0.0.1:8787/#/topic/l2-backtesting'); await p.waitForTimeout(200);
for (const k of ['surv', 'look', 'snoop', 'cost']) { await p.click('[data-f="' + k + '"]'); await p.waitForTimeout(30); }
check('backtest: 9.1% after all fixes', (await p.locator('#btRes').innerText()).includes('9.1%'));
await p.click('[data-s="0"][data-b="surv"]'); await p.click('[data-s="3"][data-b="snoop"]'); await p.waitForTimeout(40);
const bts = await p.locator('#btSpot').innerText();
check('backtest spot: right and wrong feedback', bts.includes('Right. Today') && bts.includes('Not this one'));
// growth accounting: 3.60% default; fast-growing preset 5.25%
await p.goto('http://127.0.0.1:8787/#/topic/l2-growth-accounting'); await p.waitForTimeout(200);
check('growth: 3.60%', (await p.locator('#gaRes').innerText()).includes('3.60%'));
await p.click('[data-pr="1.5,0.35,7,2"]'); await p.waitForTimeout(40);
check('growth: Mahanadi 5.25% and long run 2.31%', (await p.locator('#gaRes').innerText()).includes('5.25%') && (await p.locator('#gaRes').innerText()).includes('2.31%'));
// share pay and banks: lump-sum slip explained, then through to the table
await p.goto('http://127.0.0.1:8787/#/topic/l2-share-pay-banks'); await p.waitForTimeout(200);
await p.fill('#sc0', '1,200,000'); await p.click('[data-check="0"]');
check('sharepay: spread over vesting explained', (await p.locator('#sc0Fb').innerText()).includes('spread over the 4 years'));
for (const [i, v] of [[0, '300,000'], [1, '9'], [2, '5'], [3, '60'], [4, '125']]) { await p.fill('#sc' + i, v); await p.click('[data-check="' + i + '"]'); await p.waitForTimeout(40); }
check('sharepay: Kosi table shows LCR 125%', (await p.locator('.scase-end').innerText()).includes('125%'));
// commodities: contango default −3.00%, backwardation note
await p.goto('http://127.0.0.1:8787/#/topic/l2-commodities'); await p.waitForTimeout(200);
check('commodities: roll −3.00%, total +6.00%', (await p.locator('#coRes').innerText()).includes('−3.00%') && (await p.locator('#coRes').innerText()).includes('+6.00%'));
await p.locator('#coF').fill('97'); await p.waitForTimeout(40);
check('commodities: backwardation explained', (await p.locator('#coNote').innerText()).startsWith('Backwardation'));
// CAPM: SML default shows Arun +1.00%, CML view shows the trap
await p.goto('http://127.0.0.1:8787/#/topic/l1-capm-sml'); await p.waitForTimeout(200);
check('capm: Arun alpha +1.00% on SML', (await p.locator('#cmRows').innerText()).includes('+1.00%'));
await p.click('#cmCml'); await p.waitForTimeout(100);
check('capm: CML view explains the trap', (await p.locator('#cmNote').innerText()).startsWith('This is the trap') && (await p.locator('#cmNote').innerText()).includes('−0.50%'));
// two-asset risk: default 11.18%, correlation -1 note
await p.goto('http://127.0.0.1:8787/#/topic/l1-two-asset-risk'); await p.waitForTimeout(200);
check('two-asset: default risk 11.18%', (await p.locator('#taRes').innerText()).includes('11.18%'));
await p.locator('#taR').evaluate(e => { e.value = -1; e.dispatchEvent(new Event('input')); }); await p.waitForTimeout(100);
check('two-asset: correlation -1 removes risk at 33.3%', (await p.locator('#taNote').innerText()).includes('33.3%'));
// hedge fund fees: default 114.40, hard hurdle 115.40, then the Kaveri case's high-water mark step
await p.goto('http://127.0.0.1:8787/#/topic/l1-hedge-fund-fees'); await p.waitForTimeout(200);
check('hedge fund fees: plan example 114.40', (await p.locator('#hfRes').innerText()).includes('114.40'));
await p.click('[data-g="hurdle"][data-v="hard"]'); await p.waitForTimeout(100);
check('hedge fund fees: hard hurdle 115.40', (await p.locator('#hfRes').innerText()).includes('115.40'));
for (const [i, v] of [[0, '3.6'], [1, '176.4'], [2, '4.3']]) { await p.fill('#case #sc' + i, v); await p.click('#case [data-check="' + i + '"]'); await p.waitForTimeout(50); }
await p.fill('#case #sc3', '6.86'); await p.click('#case [data-check="3"]'); await p.waitForTimeout(50);
check('hedge fund fees: ignoring the high-water mark is caught', (await p.locator('#case #sc3Fb').innerText()).includes('high-water mark'));
// leverage: own plant DTL 2.67, buy in DOL 1.00
await p.goto('http://127.0.0.1:8787/#/topic/l1-leverage'); await p.waitForTimeout(200);
check('leverage: own plant DTL 2.67, profit +26.7%', (await p.locator('#lvRes').innerText()).includes('2.67') && (await p.locator('#lvRes').innerText()).includes('+26.7%'));
await p.click('[data-p="buy"]'); await p.waitForTimeout(100);
check('leverage: buy in DOL 1.00', (await p.locator('#lvRes').innerText()).includes('1.00'));
// NPV and IRR: at 10% the measures disagree; at 12% they agree on A
await p.goto('http://127.0.0.1:8787/#/topic/l1-npv-irr'); await p.waitForTimeout(200);
check('npv: plan example NPV 4.13, IRR 13.07%', (await p.locator('#nvRes').innerText()).includes('4.13') && (await p.locator('#nvRes').innerText()).includes('13.07%'));
check('npv: rankings conflict at 10%', (await p.locator('#nvNote').innerText()).startsWith('The measures disagree'));
await p.locator('#nvR').evaluate(e => { e.value = 12; e.dispatchEvent(new Event('input')); }); await p.waitForTimeout(100);
check('npv: both pick A at 12%', (await p.locator('#nvNote').innerText()).startsWith('Both measures pick Project A'));
await p.fill('#case #sc0', '62.96'); await p.click('#case [data-check="0"]'); await p.waitForTimeout(50);
check('npv case: discounting year 2 once is caught', (await p.locator('#case #sc0Fb').innerText()).includes('1.08²'));
// working capital: story total 35, calculator 35 days and 3.5 lakh, negative cycle note
await p.goto('http://127.0.0.1:8787/#/topic/l1-working-capital'); await p.waitForTimeout(200);
check('working capital: story shows a 35-day cycle', (await p.locator('#story').innerText()).includes('35 days'));
check('working capital: 35 days, 3.5 lakh', (await p.locator('#wcRes').innerText()).includes('35 days') && (await p.locator('#wcRes').innerText()).includes('3.5 lakh'));
await p.locator('#wcP').evaluate(e => { e.value = 90; e.dispatchEvent(new Event('input')); }); await p.waitForTimeout(100);
check('working capital: negative cycle explained', (await p.locator('#wcNote').innerText()).startsWith('A negative cycle'));
// margin: call at 33.33; price 30 triggers a call
await p.goto('http://127.0.0.1:8787/#/topic/l1-margin'); await p.waitForTimeout(200);
check('margin: call price 33.33', (await p.locator('#mgRes').innerText()).includes('33.33'));
await p.locator('#mgP').evaluate(e => { e.value = 30; e.dispatchEvent(new Event('input')); }); await p.waitForTimeout(100);
check('margin: price 30 triggers a call', (await p.locator('#mgNote').innerText()).startsWith('Margin call'));
// DDM basics: value 40, P/E 10; g = r gives no answer
await p.goto('http://127.0.0.1:8787/#/topic/l1-ddm-multiples'); await p.waitForTimeout(200);
check('ddm: value 40.00 and P/E 10.00', (await p.locator('#ddRes').innerText()).includes('40.00') && (await p.locator('#ddRes').innerText()).includes('10.00×'));
await p.locator('#ddG').evaluate(e => { e.value = 9; e.dispatchEvent(new Event('input')); }); await p.locator('#ddR').evaluate(e => { e.value = 9; e.dispatchEvent(new Event('input')); }); await p.waitForTimeout(100);
check('ddm: growth at the required return gives no answer', (await p.locator('#ddRes').innerText()).includes('no answer'));
// FX cross: 89.64 and +209.7 points; equal rates give zero points
await p.goto('http://127.0.0.1:8787/#/topic/l1-fx-cross-rates'); await p.waitForTimeout(200);
check('fx: EUR/INR 89.64', (await p.locator('#fxRes').innerText()).includes('89.64'));
check('fx: forward points +209.7', (await p.locator('#fxFwd').innerText()).includes('+209.7'));
await p.locator('#fxIe').evaluate(e => { e.value = 5; e.dispatchEvent(new Event('input')); }); await p.waitForTimeout(100);
check('fx: equal rates, zero points', (await p.locator('#fxNote').innerText()).includes('zero points'));
// inventory: story 1,600/1,700/1,650; LIFO switch shows 1,700
await p.goto('http://127.0.0.1:8787/#/topic/l1-inventory'); await p.waitForTimeout(200);
check('inventory: story shows all three COGS', (await p.locator('#story').innerText()).includes('₹1,650'));
await p.click('[data-m="lifo"]'); await p.waitForTimeout(100);
check('inventory: LIFO COGS 1,700', (await p.locator('#ivRes').innerText()).includes('₹1,700'));
// cash flow indirect: right signs give 57; flipped receivables caught in the case
await p.goto('http://127.0.0.1:8787/#/topic/l1-cash-flow-indirect'); await p.waitForTimeout(200);
await p.click('[data-l="dep"][data-s="1"]'); await p.click('[data-l="rec"][data-s="-1"]'); await p.click('[data-l="pay"][data-s="1"]'); await p.click('#cfCheck'); await p.waitForTimeout(100);
check('cash flow builder: all signs right gives 57', (await p.locator('#cfOut').innerText()).includes('3 of 3') && (await p.locator('#cfOut').innerText()).includes('57'));
await p.fill('#case #sc0', '24'); await p.click('#case [data-check="0"]'); await p.waitForTimeout(50);
await p.fill('#case #sc1', '15'); await p.click('#case [data-check="1"]'); await p.waitForTimeout(50);
check('cash flow case: receivables sign flip caught', (await p.locator('#case #sc1Fb').innerText()).includes('subtraction'));
// deferred tax: 12.5 liability; slower gives an asset
await p.goto('http://127.0.0.1:8787/#/topic/l1-deferred-tax'); await p.waitForTimeout(200);
check('deferred tax: 12.5 liability in year 1', (await p.locator('#dtRows').innerText()).includes('12.5 liability'));
await p.click('[data-t="slow"]'); await p.waitForTimeout(100);
check('deferred tax: slower tax depreciation gives an asset', (await p.locator('#dtRows').innerText()).includes('12.5 asset'));
// long-lived assets: expensed year 1 loss; impairment step catches the IFRS slip
await p.goto('http://127.0.0.1:8787/#/topic/l1-long-lived-assets'); await p.waitForTimeout(200);
await p.click('[data-c="exp"]'); await p.waitForTimeout(100);
check('long-lived: expensed shows a year 1 loss of 200', (await p.locator('#llRows').innerText()).includes('−200'));
for (const [i, v] of [[0, '200'], [1, '300']]) { await p.fill('#case #sc' + i, v); await p.click('#case [data-check="' + i + '"]'); await p.waitForTimeout(50); }
await p.fill('#case #sc2', '220'); await p.click('#case [data-check="2"]'); await p.waitForTimeout(50);
check('long-lived: using sale value alone is caught', (await p.locator('#case #sc2Fb').innerText()).includes('higher of'));
// time value: 3,992.71 ordinary, 4,312.13 due
await p.goto('http://127.0.0.1:8787/#/topic/l1-time-value'); await p.waitForTimeout(200);
check('time value: ordinary annuity 3,992.71', (await p.locator('#tvRes').innerText()).includes('3,992.71'));
await p.click('[data-due="1"]'); await p.waitForTimeout(100);
check('time value: annuity due 4,312.13', (await p.locator('#tvRes').innerText()).includes('4,312.13'));
// hypothesis testing: no skill shows Type I errors; skill shows Type II
await p.goto('http://127.0.0.1:8787/#/topic/l1-hypothesis-testing'); await p.waitForTimeout(400);
check('hypothesis: no-skill passes are Type I errors', (await p.locator('#htRes').innerText()).includes('Type I'));
await p.locator('#htA').evaluate(e => { e.value = 0.5; e.dispatchEvent(new Event('input')); }); await p.waitForTimeout(300);
check('hypothesis: skilled managers missed are Type II errors', (await p.locator('#htRes').innerText()).includes('Type II'));
// L1 ethics: four scenes, score shown at the end
await p.goto('http://127.0.0.1:8787/#/topic/l1-ethics'); await p.waitForTimeout(200);
for (const k of [0, 1, 1, 1]) { await p.click('#branching [data-k="' + k + '"]'); await p.waitForTimeout(50); await p.click('#e1Next'); await p.waitForTimeout(50); }
check('l1 ethics: all right choices score 4 of 4', (await p.locator('#branching').innerText()).includes('4 of 4'));
// option strategies: collar max loss 10; straddle two breakevens
await p.goto('http://127.0.0.1:8787/#/topic/l3-option-strategies'); await p.waitForTimeout(200);
check('options: collar max loss 10', (await p.locator('#osRes').innerText()).includes('Maximum loss\n10'));
await p.click('[data-st="straddle"]'); await p.waitForTimeout(100);
check('options: straddle breakevens 89 and 111', (await p.locator('#osRes').innerText()).includes('89 and 111'));
// attribution: excess +1.00%, Banks allocation +0.20%
await p.goto('http://127.0.0.1:8787/#/topic/l3-attribution'); await p.waitForTimeout(200);
check('attribution: excess return +1.00%', (await p.locator('#atRes').innerText()).includes('+1.00%'));
check('attribution: Banks allocation +0.20%', (await p.locator('#atRows').innerText()).includes('+0.20%'));
// trading costs: shortfall 1,110
await p.goto('http://127.0.0.1:8787/#/topic/l3-trading-costs'); await p.waitForTimeout(200);
check('trading costs: shortfall ₹1,110', (await p.locator('#tcRes').innerText()).includes('₹1,110'));
// behavioural: case file feedback and written marking guide
await p.goto('http://127.0.0.1:8787/#/topic/l3-behavioural'); await p.waitForTimeout(200);
await p.click('#casefile [data-q="0"][data-o="1"]'); await p.waitForTimeout(50);
check('behavioural: anchoring is marked not quite', (await p.locator('#cfFb0').innerText()).startsWith('Not quite'));
await p.fill('#written textarea', 'Loss aversion, an emotional bias. Adapt, since his wealth is high.'); await p.click('#written .btn'); await p.waitForTimeout(50);
await p.locator('#written [data-pt]').first().check(); await p.locator('#written [data-pt]').nth(1).check(); await p.waitForTimeout(50);
check('behavioural: written answer shows model and marks', (await p.locator('#written').innerText()).includes('Model answer') && (await p.locator('#written').innerText()).includes('2 of 5 points'));
// IPS and constructed response
await p.goto('http://127.0.0.1:8787/#/topic/l3-ips'); await p.waitForTimeout(200);
await p.click('#casefile [data-q="1"][data-o="1"]'); await p.waitForTimeout(50);
check('ips: above-average risk is marked not quite', (await p.locator('#cfFb1').innerText()).startsWith('Not quite'));
await p.goto('http://127.0.0.1:8787/#/topic/l3-constructed-response'); await p.waitForTimeout(200);
check('constructed response: two written prompts', (await p.locator('#written textarea').count()) === 2);
// CME and overlay
await p.goto('http://127.0.0.1:8787/#/topic/l3-cme'); await p.waitForTimeout(200);
check('cme: expected return +9.0%', (await p.locator('#cmRows').innerText()).includes('+9.0%'));
await p.goto('http://127.0.0.1:8787/#/topic/l3-overlay-derivatives'); await p.waitForTimeout(200);
check('overlay: buy 50 bond futures and 150 index futures', (await p.locator('#ovRes1').innerText()).includes('Buy 50') && (await p.locator('#ovRes2').innerText()).includes('Buy 150'));
// private markets
await p.goto('http://127.0.0.1:8787/#/topic/l3-private-debt'); await p.waitForTimeout(200);
check('private debt: junior recovers 50%', (await p.locator('#pdRes').innerText()).includes('50%'));
await p.goto('http://127.0.0.1:8787/#/topic/l3-buyouts'); await p.waitForTimeout(200);
check('buyouts: equity 520 and 2.60x', (await p.locator('#boRes').innerText()).includes('520') && (await p.locator('#boRes').innerText()).includes('2.60×'));
await p.goto('http://127.0.0.1:8787/#/topic/l3-private-structures'); await p.waitForTimeout(200);
check('private structures: DPI 1.80x', (await p.locator('#psRes').innerText()).includes('1.80×'));
await p.goto('http://127.0.0.1:8787/#/topic/l3-real-assets'); await p.waitForTimeout(200);
await p.fill('#case #sc0', '0.83'); await p.click('#case [data-check="0"]'); await p.waitForTimeout(50);
check('real assets: inverted coverage caught', (await p.locator('#case #sc0Fb').innerText()).includes('income over debt service'));
// taxes and equity strategies
await p.goto('http://127.0.0.1:8787/#/topic/l3-taxes-concentrated'); await p.waitForTimeout(200);
check('taxes: 5.60% after tax a year', (await p.locator('#txRes').innerText()).includes('5.60%'));
await p.goto('http://127.0.0.1:8787/#/topic/l3-equity-strategies'); await p.waitForTimeout(200);
check('equity strategies: active share 25%', (await p.locator('#asRes').innerText()).includes('25%'));
// currency, asset allocation, ethics and GIPS
await p.goto('http://127.0.0.1:8787/#/topic/l3-currency-management'); await p.waitForTimeout(200);
await p.click('#casefile [data-q="0"][data-o="0"]'); await p.waitForTimeout(50);
check('currency: −3% marked right', (await p.locator('#cfFb0').innerText()).startsWith('Yes'));
await p.goto('http://127.0.0.1:8787/#/topic/l3-asset-allocation'); await p.waitForTimeout(200);
await p.click('#casefile [data-q="1"][data-o="1"]'); await p.waitForTimeout(50);
check('asset allocation: 111% marked not quite', (await p.locator('#cfFb1').innerText()).startsWith('Not quite'));
await p.goto('http://127.0.0.1:8787/#/topic/l3-ethics-gips'); await p.waitForTimeout(200);
for (const i of [0, 1, 3, 5]) await p.click('#spot [data-f="' + i + '"]');
await p.click('#egCheck'); await p.waitForTimeout(50);
check('ethics and GIPS: all four breaches flagged, 6 of 6', (await p.locator('#egOut').innerText()).startsWith('6 of 6'));
// search
await p.goto('http://127.0.0.1:8787/#/search?q=goodwill'); await p.waitForTimeout(200);
check('search finds goodwill topic', (await p.locator('main').innerText()).includes('Intercorporate'));
await b.close();
console.log(errs.length ? 'ERRORS: ' + errs.join(' | ') : 'All flows pass.');
