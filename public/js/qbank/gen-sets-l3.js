/* QBank templates, Level III: item sets (a case and exactly four linked questions) and essay sets
   (constructed-response items with a model answer and a marking guide), the two formats of the Level III exam.
   Every number is computed from the drawn inputs; tests/checks/sets-l3.mjs recomputes each answer a different way.
   Essay sets list their numeric results in `answers` so the check can compare them. All names are invented. */
(function () {
  'use strict';
  const QB = window.QB, F = QB.fmt;
  const pc = (v, d) => F.pct(v, d == null ? 2 : d);
  const n0 = v => F.n(v, 0), n1 = v => F.n(v, 1), n2 = v => F.n(v, 2);
  const sg = (v, d) => (v > 0 ? '+' : '') + F.n(v, d == null ? 2 : d);
  const sgp = (v, d) => sg(v, d) + '%';
  const sum = a => a.reduce((s, x) => s + x, 0);
  const rd = (v, d) => +(Math.round(v * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d);
  /* every pair of values at least `abs` apart and at least `rel` apart relative to the larger */
  function apart(vals, abs, rel) {
    for (let i = 0; i < vals.length; i++) {
      if (!isFinite(vals[i])) return false;
      for (let j = i + 1; j < vals.length; j++) {
        const d = Math.abs(vals[i] - vals[j]);
        if (d < abs || d < rel * Math.max(Math.abs(vals[i]), Math.abs(vals[j]))) return false;
      }
    }
    return true;
  }
  const PEOPLE = ['Ananya Rao', 'Marcus Feld', 'Priyanka Menon', 'Tobias Lindqvist', 'Farah Siddiqui', 'Kwame Asante',
    'Rohan Deshpande', 'Elena Vasquez', 'Meera Pillai', 'Jonas Brandt', 'Ishita Kapoor', 'Daniel Okoye', 'Sanjay Iyer',
    'Clara Holm', 'Neha Bhatt', 'Oliver Grant', 'Aditi Kulkarni', 'Mateo Rossi', 'Leila Haddad', 'Vikram Nair',
    'Hana Sato', 'Arjun Mehta', 'Sofia Andersen', 'Kabir Sethi'];
  const cast = (r, k) => r.shuffle(PEOPLE).slice(0, k).map(full => ({ full, last: full.split(' ')[1] }));
  const FIRMS = ['Velmora Asset Management', 'Kestrin Capital', 'Tarsen Investment Advisers', 'Halvane Wealth Partners',
    'Ostrova Partners', 'Brightmere Investments', 'Nilaya Asset Management', 'Corvane Advisory', 'Ambrel Capital',
    'Sarandi Investment Counsel', 'Pellworth Asset Managers', 'Quintara Capital'];
  const PLANS = ['Ashgrove Municipal Employees’ Pension Plan', 'Northvale University Endowment', 'Kalinda Engineering Staff Pension Fund',
    'Larkspur Charitable Foundation', 'Varnell Teachers’ Retirement Fund', 'Saptagiri Hospital Trust Pension Plan',
    'Morwen Port Workers’ Pension Scheme', 'Elstead Family Foundation'];
  const COMPANIES = ['Pranit Diagnostics', 'Halvane Foods', 'Kestrin Logistics', 'Ostrova Software', 'Velmora Packaging',
    'Tarsen Clinics', 'Brightmere Labs', 'Ambrel Tools', 'Quillon Fasteners', 'Rasika Textiles', 'Dunmore Batteries', 'Sevaka Hospitals'];

  /* bond price per 100 of par, annual coupon c% and yield y%, n whole years */
  function bondPrice(c, n, y) { let p = 0; for (let t = 1; t <= n; t++) p += c / Math.pow(1 + y / 100, t); return p + 100 / Math.pow(1 + y / 100, n); }
  function durConv(c, n, y) {
    const k = 1 + y / 100; let P = 0, D = 0, C = 0;
    for (let t = 1; t <= n; t++) { const pv = (c + (t === n ? 100 : 0)) / Math.pow(k, t); P += pv; D += t * pv; C += t * (t + 1) * pv; }
    return { md: D / P / k, conv: C / P / (k * k) };
  }

  /* =========================================================================================
     ITEM SETS
     ========================================================================================= */

  /* 1. Brinson-Fachler attribution with three sectors */
  QB.setFamily({ id: 'l3s-attribution', level: 3, subject: 'portfolio', topic: 'l3-attribution', difficulty: 3, count: 10, kind: 'item',
    make(r) {
      const SEC = r.pick([['Financials', 'Technology', 'Consumer staples'], ['Energy', 'Healthcare', 'Industrials'],
        ['Banks', 'Software', 'Utilities'], ['Materials', 'Telecoms', 'Consumer discretionary']]);
      const wb = [r.step(25, 45, 5), r.step(20, 40, 5)]; wb.push(100 - wb[0] - wb[1]);
      if (wb[2] < 15) return null;
      const d0 = r.pick([-10, -5, 5, 10]), d1 = r.pick([-10, -5, 0, 5, 10]);
      const wp = [wb[0] + d0, wb[1] + d1, wb[2] - d0 - d1];
      if (wp.some(w => w < 5)) return null;
      const rb = [r.step(-4, 14, 0.5), r.step(-4, 14, 0.5), r.step(-4, 14, 0.5)];
      const rp = rb.map(x => rd(x + r.step(-3, 3, 0.5), 2));
      const B = sum(rb.map((x, i) => wb[i] * x)) / 100, P = sum(rp.map((x, i) => wp[i] * x)) / 100;
      const dw = i => (wp[i] - wb[i]) / 100;
      const al = [0, 1, 2].map(i => dw(i) * (rb[i] - B)), se = [0, 1, 2].map(i => wb[i] / 100 * (rp[i] - rb[i])), it = [0, 1, 2].map(i => dw(i) * (rp[i] - rb[i]));
      const A = sum(al), S = sum(se), I = sum(it);
      const dev = wp.map((w, i) => Math.abs(w - wb[i])), k = dev.indexOf(Math.max(...dev));
      const q1 = al[k], q1a = dw(k) * rb[k], q1b = dw(k) * (rp[k] - B);
      if (Math.abs(q1) < 0.05 || !apart([q1, q1a, q1b], 0.03, 0.03)) return null;
      if (Math.abs(S) < 0.05 || !apart([S, S + I, P - B], 0.03, 0.03)) return null;
      if (Math.abs(I) < 0.04 || !apart([I, -I, I + A], 0.03, 0.03)) return null;
      const tot = [A, S, I], best = tot.indexOf(Math.max(...tot)), srt = tot.slice().sort((a, b) => b - a);
      if (tot[best] < 0.05 || srt[0] - srt[1] < 0.1) return null;
      const [chair, analyst] = cast(r, 2), plan = r.pick(PLANS), mgr = r.pick(FIRMS);
      const region = r.pick(['Asian', 'European', 'emerging-market', 'global']);
      const process = r.pick(['we rotate between sectors as the economic cycle turns', 'we pick undervalued companies one at a time and let sector weights follow',
        'we combine top-down sector views with bottom-up company research']);
      const w = x => n2(x / 100), r1 = x => pc(x, 1);
      const bTerms = rb.map((x, i) => w(wb[i]) + ' × ' + r1(x)).join(' + ');
      const names = ['Sector allocation', 'Security selection within sectors', 'The interaction of allocation and selection'];
      const label = ['allocation', 'selection', 'interaction'];
      const opts = [0, 1, 2].map(i => i === best ? { text: names[i], correct: true }
        : { text: names[i], tag: i === 2 ? 'formula' : 'misread', why: `${label[i][0].toUpperCase() + label[i].slice(1)} totalled ${sgp(tot[i])}, less than ${label[best]} at ${sgp(tot[best])}.` });
      return { inputs: { wb, wp, rb, rp, k }, title: `Attribution review (${mgr})`,
        vignette: [
          `${chair.full}, CFA, chairs the investment committee of the ${plan}. The plan hires ${mgr} to run a ${region} equity mandate measured against a three-sector custom benchmark. The mandate lets the manager move each sector weight up to 10 percentage points away from its benchmark weight, and the manager describes its process as “${process}”.`,
          `For the year just ended, the portfolio returned ${pc(P)} against ${pc(B)} for the benchmark. Management fees of ${n2(r.step(0.35, 0.75, 0.05))}% a year are billed separately and are not part of these returns, and turnover was ${r.int(30, 90)}%. ${chair.last} asks an analyst, ${analyst.full}, to explain the difference with the Brinson-Fachler model and to report the interaction effect separately rather than folding it into selection.`,
          { table: { head: ['Sector', 'Portfolio weight', 'Benchmark weight', 'Portfolio return', 'Benchmark return'],
            rows: [0, 1, 2].map(i => [SEC[i], wp[i] + '%', wb[i] + '%', r1(rp[i]), r1(rb[i])]) } },
          `${analyst.last} also notes that the plan dismissed its previous ${region} manager three years ago after two years of weak stock picking, and that the committee meets next month to decide whether to renew ${mgr}’s mandate.`
        ],
        questions: [
          { stem: `Using the Brinson-Fachler model, the allocation effect for ${SEC[k]} is closest to:`, difficulty: 2,
            answer: q1, fmt: v => pc(v),
            distractors: [
              { value: q1a, tag: 'formula', why: `This multiplies the weight difference by the sector’s own return (the Brinson-Hood-Beebower version). Brinson-Fachler uses the sector’s return minus the total benchmark return of ${pc(B)}.` },
              { value: q1b, tag: 'input', why: `This uses the portfolio’s return in ${SEC[k]}, which mixes the stock picks into the allocation decision. Allocation uses the sector’s benchmark return.` }
            ],
            explain: `Benchmark return = ${bTerms} = ${pc(B)}. Allocation = (${w(wp[k])} − ${w(wb[k])}) × (${r1(rb[k])} − ${pc(B)}) = ${pc(q1)}.` },
          { stem: 'The total security selection effect is closest to:', difficulty: 2,
            answer: S, fmt: v => pc(v),
            distractors: [
              { value: S + I, tag: 'formula', why: `This weights each return gap by the portfolio’s weights, which folds the interaction effect of ${sgp(I)} into selection.` },
              { value: P - B, tag: 'misread', why: 'That is the total excess return, which also includes the allocation and interaction effects.' }
            ],
            explain: `Selection = Σ benchmark weight × (portfolio sector return − benchmark sector return) = ${[0, 1, 2].map(i => w(wb[i]) + ' × (' + r1(rp[i]) + ' − ' + r1(rb[i]) + ')').join(' + ')} = ${pc(S)}.` },
          { stem: 'The total interaction effect is closest to:', difficulty: 2,
            answer: I, fmt: v => pc(v),
            distractors: [
              { value: -I, tag: 'sign', why: 'This takes the weight difference the wrong way round. Use portfolio weight minus benchmark weight.' },
              { value: I + A, tag: 'formula', why: `This multiplies each weight difference by the portfolio’s sector return instead of the gap between portfolio and benchmark sector returns, which adds in the allocation effect of ${sgp(A)}.` }
            ],
            explain: `Interaction = Σ (portfolio weight − benchmark weight) × (portfolio sector return − benchmark sector return) = ${[0, 1, 2].map(i => '(' + w(wp[i]) + ' − ' + w(wb[i]) + ') × (' + r1(rp[i]) + ' − ' + r1(rb[i]) + ')').join(' + ')} = ${pc(I)}.` },
          { stem: 'Which source contributed most to the portfolio’s return relative to the benchmark?', difficulty: 3,
            options: opts,
            explain: `Allocation ${sgp(A)} + selection ${sgp(S)} + interaction ${sgp(I)} = ${sgp(P - B)}, the excess return of ${pc(P)} − ${pc(B)}. ${names[best]} is the largest.` }
        ], cr: [] };
    } });

  /* 2. Implementation shortfall */
  QB.setFamily({ id: 'l3s-shortfall', level: 3, subject: 'portfolio', topic: 'l3-trading-costs', difficulty: 3, count: 10, kind: 'item',
    make(r) {
      const buy = r.bool(), m = buy ? 1 : -1;
      const inr = r.bool(), cur = inr ? '₹' : '$', tick = inr ? 0.05 : 0.01;
      const tk = v => rd(Math.round(v / tick) * tick, 2);
      const Pd = inr ? r.step(150, 950, 0.5) : r.step(25, 160, 0.05);
      const P0 = tk(Pd * (1 + m * r.step(0.1, 0.8, 0.05) / 100));
      const Pe = rd(P0 * (1 + m * r.step(0.05, 0.6, 0.05) / 100), 2);
      const Pn = tk(Pd * (1 + m * r.step(0.5, 2.5, 0.1) / 100));
      if (P0 === Pd || Pe === P0 || Pn === Pd) return null;
      const S = r.step(20000, 120000, 5000), f = S * r.step(50, 90, 5) / 100, u = S - f;
      const c = inr ? r.step(0.05, 0.4, 0.05) : r.step(0.005, 0.03, 0.005);
      const delay = m * f * (P0 - Pd), exec = m * f * (Pe - P0), opp = m * u * (Pn - Pd), fees = f * c;
      const IS = delay + exec + opp + fees, paper = S * Pd, bp = IS / paper * 1e4;
      const q1a = m * S * (P0 - Pd), q1b = m * f * (Pe - Pd);
      const q2a = m * u * (Pn - P0), q2b = m * S * (Pn - Pd);
      const q3a = (IS - fees) / paper * 1e4, q3b = IS / (f * Pd) * 1e4;
      if (!apart([delay, q1a, q1b], 2, 0.02) || !apart([opp, q2a, q2b], 2, 0.02) || !apart([bp, q3a, q3b], 0.2, 0.02)) return null;
      const comp = [delay, exec, opp], best = comp.indexOf(Math.max(...comp)), srt = comp.slice().sort((a, b) => b - a);
      if (srt[0] < 1.3 * srt[1]) return null;
      const [trader, pm] = cast(r, 2), firm = r.pick(FIRMS), co = r.pick(COMPANIES), dp = inr ? 2 : 2;
      const px = v => cur + F.n(v, dp), mon = v => cur + n0(v), cps = inr ? cur + n2(c) : cur + F.n(c, 3);
      const side = buy ? 'buy' : 'sell', diff = (a, b) => buy ? `(${px(a)} − ${px(b)})` : `(${px(b)} − ${px(a)})`;
      const vwap = rd(P0 + (Pe - P0) * r.step(0.4, 0.9, 0.1), 2);
      const t1 = r.pick(['9:20', '9:35', '9:50']), t2 = r.pick(['11:05', '11:40', '12:15']);
      const fixes = ['Get orders to the trading desk faster, because the delay cost is the largest part of the shortfall',
        'Trade more patiently to reduce market impact, because the execution cost is the largest part of the shortfall',
        'Complete more of the order, for example with a more aggressive algorithm, because the missed-trade cost is the largest part of the shortfall'];
      const cname = ['delay', 'execution', 'missed-trade'];
      const opts = [0, 1, 2].map(i => i === best ? { text: fixes[i], correct: true }
        : { text: fixes[i], tag: 'misread', why: `The ${cname[i]} cost was ${mon(comp[i])}, smaller than the ${cname[best]} cost of ${mon(comp[best])}.` });
      return { inputs: { m, S, f, Pd, P0, Pe, Pn, c }, title: `Order review (${co})`,
        vignette: [
          `${trader.full} is a senior equity trader at ${firm}. At ${t1} a.m., portfolio manager ${pm.full}, CFA, decides to ${side} ${n0(S)} shares of ${co}, a mid-cap company, when the share price is ${px(Pd)}. Because the desk is busy with a large client rebalancing, the order reaches ${trader.last} only at ${t2}, when the price has moved to ${px(P0)}.`,
          `${trader.last} works the order through a volume-weighted algorithm and ${buy ? 'buys' : 'sells'} ${n0(f)} shares at an average price of ${px(Pe)}, paying a commission of ${cps} a share. With the price still moving against the order, ${pm.last} cancels the rest at the close, when the stock ends the day at ${px(Pn)}. The stock’s average daily volume is about ${n0(r.step(400000, 2000000, 50000))} shares, and the day’s volume-weighted average price was ${px(vwap)}.`,
          { table: { head: ['Item', 'Value'], rows: [['Shares ordered', n0(S)], ['Decision price', px(Pd)], ['Arrival price (order reaches desk)', px(P0)],
            ['Shares filled', n0(f)], ['Average execution price', px(Pe)], ['Closing price (rest cancelled)', px(Pn)], ['Commission per share', cps], ['Day’s VWAP', px(vwap)]] } },
          `${firm}’s best-execution committee measures every large order by its implementation shortfall against the decision price and has asked ${trader.last} for a breakdown of this one.`
        ],
        questions: [
          { stem: 'The delay cost of the order is closest to:', difficulty: 2, answer: delay, fmt: mon,
            distractors: [
              { value: q1a, tag: 'input', why: `This charges delay on all ${n0(S)} shares ordered. Delay is counted only on the ${n0(f)} shares that were traded; the rest are a missed trade.` },
              { value: q1b, tag: 'formula', why: 'This measures from the decision price to the execution price, which also includes the execution cost.' }
            ],
            explain: `Delay = shares filled × change from decision to arrival price = ${n0(f)} × ${diff(P0, Pd)} = ${mon(delay)}.` },
          { stem: 'The missed-trade (opportunity) cost is closest to:', difficulty: 2, answer: opp, fmt: mon,
            distractors: [
              { value: q2a, tag: 'input', why: `This measures from the arrival price. Unfilled shares are measured from the decision price, ${px(Pd)}.` },
              { value: q2b, tag: 'formula', why: `This charges all ${n0(S)} shares. Only the ${n0(u)} unfilled shares are a missed trade.` }
            ],
            explain: `Missed trade = unfilled shares × move from decision price to cancellation price = ${n0(u)} × ${diff(Pn, Pd)} = ${mon(opp)}.` },
          { stem: 'Total implementation shortfall, in basis points of the paper portfolio, is closest to:', difficulty: 3, answer: bp, fmt: v => n1(v) + ' bp',
            distractors: [
              { value: q3a, tag: 'formula', why: `This leaves out the commission of ${n0(f)} × ${cps} = ${mon(fees)}.` },
              { value: q3b, tag: 'input', why: `This divides by the value of the shares filled. Shortfall is measured against the whole paper portfolio: ${n0(S)} × ${px(Pd)}.` }
            ],
            explain: `Delay ${mon(delay)} + execution ${n0(f)} × ${diff(Pe, P0)} = ${mon(exec)} + missed trade ${mon(opp)} + commission ${mon(fees)} = ${mon(IS)}. Divide by the paper portfolio of ${n0(S)} × ${px(Pd)} = ${mon(paper)}: ${n1(bp)} bp.` },
          { stem: 'Which change to the trading process would most likely have cut this order’s shortfall the most?', difficulty: 2, options: opts,
            explain: `Delay ${mon(delay)}, execution ${mon(exec)} and missed trade ${mon(opp)}: the ${cname[best]} cost is the largest, so that is where a change pays off most.` }
        ], cr: [] };
    } });

  /* 3. Currency: unhedged return, value of a hedge, and a tactical hedge decision */
  const PAIRS = [
    { dc: 'Indian rupee', dcc: 'INR', fc: 'US dollar', fcc: 'USD', lo: 82, hi: 90, st: 0.05, dp: 2, city: 'Mumbai', mkt: 'US' },
    { dc: 'Indian rupee', dcc: 'INR', fc: 'euro', fcc: 'EUR', lo: 88, hi: 98, st: 0.05, dp: 2, city: 'Bengaluru', mkt: 'eurozone' },
    { dc: 'US dollar', dcc: 'USD', fc: 'euro', fcc: 'EUR', lo: 1.05, hi: 1.2, st: 0.0005, dp: 4, city: 'Boston', mkt: 'eurozone' },
    { dc: 'Singapore dollar', dcc: 'SGD', fc: 'US dollar', fcc: 'USD', lo: 1.3, hi: 1.4, st: 0.0005, dp: 4, city: 'Singapore', mkt: 'US' },
    { dc: 'British pound', dcc: 'GBP', fc: 'euro', fcc: 'EUR', lo: 0.83, hi: 0.89, st: 0.0005, dp: 4, city: 'Edinburgh', mkt: 'eurozone' }
  ];
  QB.setFamily({ id: 'l3s-currency', level: 3, subject: 'portfolio', topic: 'l3-currency-management', difficulty: 3, count: 10, kind: 'item',
    make(r) {
      const p = r.pick(PAIRS), q = v => F.n(v, p.dp);
      const S0 = r.step(p.lo, p.hi, p.st), fxT = r.step(-7, 7, 0.5), fT = r.step(-3, 3, 0.25);
      if (Math.abs(fxT) < 1.5 || Math.abs(fT) < 0.5) return null;
      const S1 = rd(S0 * (1 + fxT / 100), p.dp), F0 = rd(S0 * (1 + fT / 100), p.dp);
      const Rfx = (S1 / S0 - 1) * 100, f = (F0 / S0 - 1) * 100;
      const Rfc = r.step(-6, 16, 0.5); if (Math.abs(Rfc) < 2) return null;
      const Rdc = ((1 + Rfc / 100) * (1 + Rfx / 100) - 1) * 100, gap = f - Rfx;
      if (!apart([Rfx, (S0 / S1 - 1) * 100, (S1 - S0) / S1 * 100], 0.02, 0.01)) return null;
      if (!apart([Rdc, Rfc + Rfx, Rfc - Rfx], 0.02, 0.005)) return null;
      if (!apart([gap, -gap, -Rfx], 0.1, 0.05)) return null;
      const E = r.step(-4, 4, 0.5), f1T = r.step(-3, 3, 0.25);
      const F1 = rd(S1 * (1 + f1T / 100), p.dp), f1 = (F1 / S1 - 1) * 100;
      if (E === 0 || Math.abs(f1) < 0.25 || Math.abs(f1 - E) < 1) return null;
      const hedge = f1 > E;
      const [pm, analyst] = cast(r, 2), fund = r.pick(PLANS);
      const amt = p.dcc + ' ' + n0(r.step(200, 900, 10)) + ' million';
      const fxw = v => (v >= 0 ? 'appreciate' : 'depreciate') + ' by ' + n1(Math.abs(v)) + '%';
      const pp = v => n2(Math.abs(v)) + ' percentage points ' + (v >= 0 ? 'higher' : 'lower');
      const avg = rd((S0 + S1) / 2 + (r.next() - 0.5) * Math.abs(S1 - S0) * 0.4, p.dp);
      const prem = v => (v >= 0 ? 'premium' : 'discount') + ' of ' + n2(Math.abs(v)) + '%';
      const opts = hedge ? [
        { text: 'Raise the hedge ratio to 100%', correct: true },
        { text: 'Cut the hedge ratio to 0%', tag: 'misread', why: `Staying unhedged earns the ${p.fc}’s expected ${sgp(E, 1)} move, less than the ${sgp(f1)} a forward sale locks in.` },
        { text: 'Keep the 50% strategic hedge ratio', tag: 'formula', why: `The mandate lets the manager act on a view, and this view favours hedging: the forward locks in ${sgp(f1)}, more than the ${sgp(E, 1)} expected from the currency.` }
      ] : [
        { text: 'Cut the hedge ratio to 0%', correct: true },
        { text: 'Raise the hedge ratio to 100%', tag: 'misread', why: `Hedging locks in the forward ${prem(f1)}, worse than the ${sgp(E, 1)} the strategist expects the ${p.fc} to return.` },
        { text: 'Keep the 50% strategic hedge ratio', tag: 'formula', why: `The mandate lets the manager act on a view, and this view favours staying unhedged: the currency is expected to return ${sgp(E, 1)}, more than the ${sgp(f1)} a forward locks in.` }
      ];
      return { inputs: { S0, S1, F0, Rfc }, title: `Currency hedging review (${fund})`,
        vignette: [
          `${pm.full}, CFA, manages the international equity sleeve of the ${fund}, a ${p.city}-based fund that reports in ${p.dc}s (${p.dcc}). A year ago the sleeve put the equivalent of ${amt} into ${p.mkt} equities. The fund’s policy sets a strategic hedge ratio of 50%, but the manager may move it anywhere from 0% to 100% to act on currency views. Last year ${pm.last} chose to leave the position unhedged.`,
          `Over the year the ${p.mkt} equity index returned ${pc(Rfc, 1)} in ${p.fcc} terms, including dividends. An analyst, ${analyst.full}, collects the exchange rates below. All rates are quoted as ${p.dcc}/${p.fcc}, the number of ${p.dcc} per ${p.fcc}.`,
          { table: { head: ['Rate', p.dcc + '/' + p.fcc], rows: [['Spot rate a year ago', q(S0)], ['One-year forward rate a year ago', q(F0)], ['Average spot rate over the year', q(avg)],
            ['Spot rate today', q(S1)], ['One-year forward rate today', q(F1)]] } },
          `For the coming year, the fund’s currency strategist expects the ${p.fc} to ${fxw(E)} against the ${p.dc}. The trustees review the hedge ratio quarterly, and the cost of trading forwards is small enough to ignore.`
        ],
        questions: [
          { stem: `The return on the ${p.fc} in ${p.dcc} terms over the past year is closest to:`, difficulty: 1, answer: Rfx, fmt: v => pc(v),
            distractors: [
              { value: (S0 / S1 - 1) * 100, tag: 'sign', why: `This measures the change in the ${p.dc}’s value against the ${p.fc}, not the ${p.fc}’s value in ${p.dcc}.` },
              { value: (S1 - S0) / S1 * 100, tag: 'formula', why: 'This divides the change by today’s rate. A return divides by the starting rate.' }
            ],
            explain: `The quote is ${p.dcc} per ${p.fcc}, so the ${p.fc}’s return is ${q(S1)} ÷ ${q(S0)} − 1 = ${pc(Rfx)}.` },
          { stem: `The sleeve’s unhedged return in ${p.dcc} over the past year is closest to:`, difficulty: 2, answer: Rdc, fmt: v => pc(v),
            distractors: [
              { value: Rfc + Rfx, tag: 'formula', why: 'This adds the two returns. They compound: (1 + local return) × (1 + currency return) − 1.' },
              { value: Rfc - Rfx, tag: 'sign', why: `This subtracts the currency return. A ${Rfx >= 0 ? 'stronger' : 'weaker'} ${p.fc} ${Rfx >= 0 ? 'adds to' : 'takes away from'} the return in ${p.dcc}.` }
            ],
            explain: `(1 + ${pc(Rfc, 1)}) × (1 + ${pc(Rfx)}) − 1 = ${pc(Rdc)}.` },
          { stem: `Had ${pm.last} hedged the sleeve’s full starting value a year ago with the one-year forward, the sleeve’s ${p.dcc} return would have been, compared with the unhedged return:`, difficulty: 3,
            answer: gap, fmt: pp,
            distractors: [
              { value: -gap, tag: 'sign', why: 'This reverses the comparison. The hedge swaps the currency’s actual return for the forward premium or discount.' },
              { value: -Rfx, tag: 'formula', why: `This assumes the hedge locks in last year’s spot rate. It locks in the forward rate, ${q(F0)}, so it also earns the forward ${prem(f)}.` }
            ],
            explain: `Selling ${p.fcc} forward at ${q(F0)} locks in ${q(F0)} ÷ ${q(S0)} − 1 = ${pc(f)} on the starting value instead of the ${pc(Rfx)} the currency actually returned. The difference is ${pc(f)} − ${pc(Rfx)} = ${sg(gap)} percentage points.` },
          { stem: 'Given the strategist’s view and today’s rates, which hedge ratio is most appropriate for the coming year?', difficulty: 3, options: opts,
            explain: `A forward sale locks in today’s forward ${prem(f1)} (${q(F1)} ÷ ${q(S1)} − 1), while staying unhedged earns the expected ${sgp(E, 1)}. ${hedge ? 'The forward offers more, so hedge fully' : 'The currency is expected to earn more, so leave it unhedged'}, even though ${E > 0 === hedge ? 'the currency’s expected move alone points the other way' : 'the decision turns on the gap between the two, not the direction of the view alone'}.` }
        ], cr: [] };
    } });

  /* 4. Futures overlay: change equity beta and bond duration */
  const IDXS = [{ name: 'Larkfield 500', lo: 3200, hi: 6400, st: 0.5, mult: 250 }, { name: 'Ashvale 50', lo: 15000, hi: 26000, st: 5, mult: 50 },
    { name: 'Corrin 100', lo: 7000, hi: 9500, st: 0.5, mult: 100 }];
  QB.setFamily({ id: 'l3s-overlay', level: 3, subject: 'derivatives', topic: 'l3-overlay-derivatives', difficulty: 3, count: 10, kind: 'item',
    make(r) {
      const cur = r.pick(['$', '€', '£']), ix = r.pick(IDXS);
      const VE = r.step(200, 800, 10), bP = r.step(0.8, 1.3, 0.05), bT = r.step(0.6, 1.4, 0.05), bF = r.step(0.96, 1.04, 0.01);
      if (Math.abs(bT - bP) < 0.15 || Math.abs(bT - 1) < 0.05 || Math.abs(bP - 1) < 0.05) return null;
      const Fp = r.step(ix.lo, ix.hi, ix.st), mult = ix.mult, cv = Fp * mult;
      const Ne = (bT - bP) / bF * VE * 1e6 / cv, NeA = bT / bF * VE * 1e6 / cv;
      const VB = r.step(150, 600, 10), DP = r.step(4, 9, 0.1), DT = rd(DP + r.pick([-3, -2.5, -2, -1.5, -1, 1, 1.5, 2, 2.5, 3]), 1);
      if (DT < 1.5) return null;
      const bpvCTD = r.step(55, 95, 0.05), CF = r.step(0.7, 0.95, 0.001);
      const bpvP = DP * VB * 100, bpvT = DT * VB * 100, bpvF = bpvCTD / CF, Nb = (bpvT - bpvP) / bpvF, NbA = (bpvT - bpvP) / bpvCTD;
      const mv = r.pick([-6, -5, -4, -3, 3, 4, 5]), dq3 = bT * VE * mv / 100;
      const dy = r.pick([-75, -50, -40, -25, 25, 40, 50, 75]);
      const ctr = v => (v < 0 ? 'Sell ' : 'Buy ') + F.int(Math.abs(v)) + ' contracts';
      if (Math.abs(Ne) < 15 || Math.round(Math.abs(Ne)) === Math.round(Math.abs(NeA)) || Math.abs(Nb) < 15) return null;
      if (!apart([dq3, bP * VE * mv / 100, VE * mv / 100], 0.3, 0.03)) return null;
      const [cio, analyst] = cast(r, 2), plan = r.pick(PLANS);
      const mil = v => cur + n0(v) + ' million', gl = v => (v < 0 ? 'A loss of ' : 'A gain of ') + cur + n1(Math.abs(v)) + ' million';
      const lower = DT < DP, rise = dy > 0, verb = rise ? 'lose' : 'gain';
      const opts = [
        { text: `The bonds and futures together ${verb} ${lower ? 'less' : 'more'} than the bonds alone would have`, correct: true },
        { text: `The bonds and futures together ${verb} ${lower ? 'more' : 'less'} than the bonds alone would have`, tag: 'sign',
          why: `${lower ? 'Selling' : 'Buying'} futures ${lower ? 'cuts' : 'raises'} duration from ${n1(DP)} to ${n1(DT)}, so the combined position moves ${lower ? 'less' : 'more'} with yields.` },
        { text: `The bonds and futures together ${verb} the same as the bonds alone, because no bonds were traded`, tag: 'formula',
          why: 'The bonds are unchanged, but the futures gain or lose as yields move, and that changes the total.' }
      ];
      const move = Math.abs(dy) / 100;
      return { inputs: { VE, bP, bT, bF, Fp, mult, VB, DP, DT, bpvCTD, CF, mv }, title: `Futures overlay (${plan})`,
        vignette: [
          `${cio.full}, CFA, is chief investment officer of the ${plan}. The plan holds a ${mil(VE)} equity portfolio with a beta of ${n2(bP)} against the ${ix.name} index and a ${mil(VB)} government bond portfolio with a modified duration of ${n1(DP)}. The equity portfolio has a dividend yield of ${n1(r.step(1.2, 3.2, 0.1))}%, and the bonds have an average coupon of ${n2(r.step(2.5, 6, 0.25))}%.`,
          `Ahead of a period the committee expects to be unusually uncertain, it approves a temporary change: equity beta to ${n2(bT)} and bond duration to ${n1(DT)}. Selling and later buying back the holdings would cost about ${r.int(15, 40)} bp in trading costs, so ${cio.last} asks an analyst, ${analyst.full}, to make both changes with exchange-traded futures instead.`,
          { table: { head: ['Futures data', 'Value'], rows: [['Equity index futures price', n2(Fp)], ['Equity futures multiplier', cur + n0(mult) + ' per index point'],
            ['Beta of equity futures', n2(bF)], ['Bond futures: BPV of cheapest-to-deliver bond, per contract', cur + n2(bpvCTD)], ['Bond futures: conversion factor of cheapest-to-deliver bond', F.n(CF, 4)]] } },
          `${analyst.last} notes that both futures contracts expire in three months, that the plan’s custodian charges a flat fee per contract, and that the overlay will be reviewed at the next quarterly meeting.`
        ],
        questions: [
          { stem: 'To reach the target beta, the plan should trade equity index futures closest to:', difficulty: 2, answer: Ne, fmt: ctr,
            distractors: [
              { value: -Ne, tag: 'sign', why: `Beta must go ${bT > bP ? 'up' : 'down'} from ${n2(bP)} to ${n2(bT)}, which needs ${bT > bP ? 'long' : 'short'} futures.` },
              { value: NeA, tag: 'formula', why: `This uses the target beta of ${n2(bT)} alone. The futures only need to supply the change in beta, ${n2(bT)} − ${n2(bP)}.` }
            ],
            explain: `N = (${n2(bT)} − ${n2(bP)}) ÷ ${n2(bF)} × ${n0(VE * 1e6)} ÷ (${n2(Fp)} × ${n0(mult)}) = ${n1(Ne)}: ${ctr(Ne).toLowerCase()}.` },
          { stem: 'To reach the target duration, the plan should trade bond futures closest to:', difficulty: 3, answer: Nb, fmt: ctr,
            distractors: [
              { value: -Nb, tag: 'sign', why: `Duration must go ${lower ? 'down' : 'up'}, which needs ${lower ? 'short' : 'long'} bond futures.` },
              { value: NbA, tag: 'formula', why: `This uses the cheapest-to-deliver bond’s BPV directly. The futures’ BPV is that BPV divided by the conversion factor, ${F.n(CF, 4)}.` }
            ],
            explain: `Portfolio BPV = ${n1(DP)} × ${n0(VB * 1e6)} × 0.0001 = ${n0(bpvP)}; target BPV = ${n1(DT)} × ${n0(VB * 1e6)} × 0.0001 = ${n0(bpvT)}. Futures BPV = ${n2(bpvCTD)} ÷ ${F.n(CF, 4)} = ${n2(bpvF)}. N = (${n0(bpvT)} − ${n0(bpvP)}) ÷ ${n2(bpvF)} = ${n1(Nb)}: ${ctr(Nb).toLowerCase()}.` },
          { stem: `Straight after the equity overlay is in place, the ${ix.name} index ${mv > 0 ? 'rises' : 'falls'} by ${Math.abs(mv)}%. The change in value of the equity portfolio and its futures together is closest to:`, difficulty: 2,
            answer: dq3, fmt: gl,
            distractors: [
              { value: bP * VE * mv / 100, tag: 'misread', why: `This uses the portfolio’s original beta of ${n2(bP)}, ignoring the futures.` },
              { value: VE * mv / 100, tag: 'formula', why: 'This assumes the position moves one for one with the index. Its beta is now the target beta.' }
            ],
            explain: `With the futures, the position behaves like a beta of ${n2(bT)}: ${n2(bT)} × ${mil(VE)} × ${sg(mv, 0)}% = ${sg(dq3, 1)} million.` },
          { stem: `Shortly after both overlays are in place, government bond yields ${rise ? 'rise' : 'fall'} by ${Math.abs(dy)} bp across the curve. Compared with having no bond futures, which outcome is most likely?`, difficulty: 2,
            options: opts,
            explain: `The futures change duration from ${n1(DP)} to ${n1(DT)}. A ${Math.abs(dy)} bp ${rise ? 'rise' : 'fall'} moves the bonds and futures by about ${n1(DT)} × ${n2(move)}% = ${n2(DT * move)}% of the bond portfolio, against ${n1(DP)} × ${n2(move)}% = ${n2(DP * move)}% for the bonds alone.` }
        ], cr: [] };
    } });

  /* 5. Rolling yield and expected return of a government bond */
  QB.setFamily({ id: 'l3s-rolldown', level: 3, subject: 'fixed-income', topic: 'l3-yield-curve-strategies', difficulty: 3, count: 10, kind: 'item',
    make(r) {
      const N = r.int(5, 10), c = r.step(2, 7, 0.25), yN = r.step(2.5, 6.5, 0.1), slope = r.pick([0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.5]);
      const yM = rd(yN - slope, 2);
      if (Math.abs(c - yN) < 0.75) return null;
      const P0 = bondPrice(c, N, yN), P1 = bondPrice(c, N - 1, yM);
      const inc = c / P0 * 100, roll = (P1 / P0 - 1) * 100, RY = inc + roll;
      const dc = durConv(c, N, yN), MD = rd(dc.md, 2), CX = rd(dc.conv, 1);
      const dy = r.pick([-1, -0.75, -0.6, -0.5, 0.5, 0.6, 0.75, 1]);
      const ER = RY - MD * dy + 0.5 * CX * dy * dy / 100;
      const q1a = (bondPrice(c, N - 1, yN) / P0 - 1) * 100, q1b = (bondPrice(c, N, yM) / P0 - 1) * 100;
      if (!apart([roll, q1a, q1b], 0.02, 0.03)) return null;
      if (!apart([RY, c + roll, yN + roll], 0.02, 0.01)) return null;
      if (!apart([ER, RY - MD * dy, RY + MD * dy + 0.5 * CX * dy * dy / 100], 0.02, 0.005)) return null;
      const lo = Math.min(RY, ER), hi = Math.max(RY, ER);
      const H = rd(Math.round((lo + (hi - lo) * r.step(0.3, 0.7, 0.1)) * 20) / 20, 2);
      if (H - lo < 0.15 || hi - H < 0.15 || H <= 0.25) return null;
      const keep = ER > H, rise = dy > 0;
      const [pm, analyst] = cast(r, 2), fund = r.pick(['Halvane Sovereign Bond Fund', 'Kestrin Government Income Fund', 'Tarsen Gilt and Treasury Fund', 'Nilaya Sovereign Plus Fund']);
      const cur = r.pick(['$', '€', '£', '₹']);
      const mats = [1, 2, N - 1, N, N + 5].filter((x, i, a) => a.indexOf(x) === i).sort((a, b) => a - b);
      const ycv = t => t === N ? yN : t === N - 1 ? yM : t < N - 1 ? Math.max(0.3, rd(yM - slope * 0.6 * (N - 1 - t), 2)) : rd(yN + slope * 1.5, 2);
      const opts = [
        { text: keep ? `Yes, because the expected return of ${pc(ER)} is above the ${pc(H)} hurdle` : `No, because the expected return of ${pc(ER)} is below the ${pc(H)} hurdle`, correct: true },
        { text: keep ? `No, because the rolling yield of ${pc(RY)} is below the ${pc(H)} hurdle` : `Yes, because the rolling yield of ${pc(RY)} is above the ${pc(H)} hurdle`, tag: 'misread',
          why: `The rolling yield assumes the curve does not move. ${pm.last} expects yields to ${rise ? 'rise' : 'fall'}, which ${rise ? 'lowers' : 'raises'} the expected return to ${pc(ER)}.` },
        { text: keep ? 'No, because falling yields will lower the bond’s price' : 'Yes, because rising yields will raise the bond’s price', tag: 'sign',
          why: 'Bond prices move opposite to yields.' }
      ];
      return { inputs: { c, N, yN, yM, MD, CX, dy }, title: `Riding the curve (${fund})`,
        vignette: [
          `${pm.full}, CFA, manages the ${fund}, a ${cur}${n0(r.step(400, 2500, 50))} million fund that holds only government bonds. One of its largest positions is a ${N}-year government bond with an annual coupon of ${n2(c)}%, priced to yield ${pc(yN)}. The next coupon is a full year away. ${pm.last}’s analyst, ${analyst.full}, estimates the bond’s modified duration at ${n2(MD)} and its convexity at ${n1(CX)}.`,
          `The government yield curve is below. Assume a bond with the same coupon would be priced at the curve’s yield for its maturity.`,
          { table: { head: ['Maturity (years)', 'Yield'], rows: mats.map(t => [String(t), pc(ycv(t))]) } },
          `${pm.last} expects the whole curve to ${rise ? 'rise' : 'fall'} by ${Math.round(Math.abs(dy) * 100)} bp over the next year. The investment committee will keep the position only if its expected one-year return beats a hurdle of ${pc(H)}, the return it expects from the alternative it is considering, a short-dated credit fund. The fund’s expense ratio is ${n2(r.step(0.15, 0.45, 0.05))}%.`
        ],
        questions: [
          { stem: 'If the yield curve does not change over the next year, the bond’s rolldown return is closest to:', difficulty: 2, answer: roll, fmt: v => pc(v),
            distractors: [
              { value: q1a, tag: 'misread', why: `This reprices the bond at its current yield of ${pc(yN)}. Rolldown reprices it at the ${N - 1}-year yield of ${pc(yM)}.` },
              { value: q1b, tag: 'input', why: `This uses the ${N - 1}-year yield but forgets that the bond is one year shorter.` }
            ],
            explain: `Price today at ${pc(yN)} for ${N} years = ${n2(P0)}. In a year it is a ${N - 1}-year bond at ${pc(yM)}: ${n2(P1)}. Rolldown = ${n2(P1)} ÷ ${n2(P0)} − 1 = ${pc(roll)}.` },
          { stem: 'The bond’s rolling yield over the next year is closest to:', difficulty: 2, answer: RY, fmt: v => pc(v),
            distractors: [
              { value: c + roll, tag: 'input', why: `This uses the coupon rate. Coupon income is the coupon divided by the price paid: ${n2(c)} ÷ ${n2(P0)}.` },
              { value: yN + roll, tag: 'formula', why: 'This adds the yield to maturity, which already includes the bond’s pull to par, so the price effect is counted twice.' }
            ],
            explain: `Coupon income = ${n2(c)} ÷ ${n2(P0)} = ${pc(inc)}. Rolling yield = ${pc(inc)} + ${pc(roll)} = ${pc(RY)}.` },
          { stem: `Including ${pm.last}’s view of the curve, the bond’s expected one-year return is closest to:`, difficulty: 3, answer: ER, fmt: v => pc(v),
            distractors: [
              { value: RY - MD * dy, tag: 'formula', why: `This leaves out convexity, which adds ½ × ${n1(CX)} × (${n2(dy / 100 * 100)}%)² = ${pc(0.5 * CX * dy * dy / 100, 3)}.` },
              { value: RY + MD * dy + 0.5 * CX * dy * dy / 100, tag: 'sign', why: `This adds the duration effect the wrong way. Yields ${rise ? 'rising' : 'falling'} ${rise ? 'lowers' : 'raises'} the price.` }
            ],
            explain: `Price effect = −${n2(MD)} × ${sg(dy)}% + ½ × ${n1(CX)} × (${n2(Math.abs(dy))}%)² = ${pc(-MD * dy + 0.5 * CX * dy * dy / 100)}. Expected return = ${pc(RY)} + ${pc(-MD * dy + 0.5 * CX * dy * dy / 100)} = ${pc(ER)}.` },
          { stem: 'Should the committee keep the position?', difficulty: 2, options: opts,
            explain: `The committee compares the expected return, ${pc(ER)}, with its hurdle of ${pc(H)}. The rolling yield of ${pc(RY)} is the return only if the curve stays put.` }
        ], cr: [] };
    } });

  /* 6. Private equity: whole-of-fund waterfall, net multiple, clawback, DPI and RVPI */
  QB.setFamily({ id: 'l3s-pe-waterfall', level: 3, subject: 'private-markets', topic: 'l3-private-structures', difficulty: 3, count: 10, kind: 'item',
    make(r) {
      const cur = r.pick(['$', '€', '£']);
      const CC = r.pick([300, 400, 500, 600]), fee = r.pick([1.5, 2]), Fees = CC * fee * 5 / 100, I = CC - Fees;
      const w0 = r.step(25, 45, 5), w1 = r.step(25, 40, 5), w2 = 100 - w0 - w1;
      if (w2 < 20) return null;
      const a = [rd(I * w0 / 100, 1), rd(I * w1 / 100, 1)]; a.push(rd(I - a[0] - a[1], 1));
      const L = r.int(0, 2);
      const x = a.map((ai, i) => rd(ai * (i === L ? r.step(0.1, 0.7, 0.1) : r.step(1.6, 3.4, 0.1)), 1));
      const X = sum(x), c = r.pick([20, 20, 15, 25]), profit = X - CC;
      if (profit < 0.1 * CC) return null;
      const carry = c / 100 * profit, dbd = c / 100 * sum(x.map((xi, i) => Math.max(0, xi - a[i])));
      const lp = X - carry, tvpi = lp / CC, claw = dbd - carry;
      const q1b = c / 100 * (X - I), q3a = c / 100 * (a[L] - x[L]);
      if (!apart([carry, dbd, q1b], 0.2, 0.02) || !apart([claw, q3a, dbd], 0.2, 0.02)) return null;
      const D = rd(CC * r.step(0.3, 1.1, 0.05), 1), Nav = rd(CC * r.step(0.3, 1.1, 0.05), 1);
      if (Math.abs(D - Nav) < 0.15 * CC) return null;
      const tv = (D + Nav) / CC, dpi = D / CC, rvpi = Nav / CC, unreal = Nav > D;
      const [lpm] = cast(r, 1), plan = r.pick(PLANS), co = r.shuffle(COMPANIES).slice(0, 3);
      const fund = r.pick(['Kestrin Buyout Fund III', 'Ostrova Growth Partners II', 'Ambrel Mid-Market Fund IV', 'Tarsen Capital Partners II']);
      const mil = v => cur + n1(v) + ' million', mx = v => n2(v) + 'x';
      const word = u => u ? 'most of that value was still unrealised' : 'most of that value had already been distributed';
      const opts = [
        { text: `TVPI was ${mx(tv)}, and ${word(unreal)}`, correct: true },
        { text: `TVPI was ${mx(tv)}, and ${word(!unreal)}`, tag: 'sign', why: `DPI was ${mx(dpi)} and RVPI ${mx(rvpi)}, so the ${unreal ? 'unrealised NAV' : 'distributions'} made up the larger part.` },
        { text: `TVPI was ${mx(dpi)}, because only cash returned to investors counts`, tag: 'formula', why: `${mx(dpi)} is the DPI. TVPI adds the NAV still held: (${n1(D)} + ${n1(Nav)}) ÷ ${n0(CC)}.` }
      ];
      return { inputs: { CC, fee, a, x, c, L }, title: `Fund wind-up (${fund})`,
        vignette: [
          `${lpm.full}, CFA, monitors private equity holdings for the ${plan}. One holding is ${fund}, a buyout fund with ${cur}${n0(CC)} million of committed capital that has sold its last company and is being wound up. All committed capital was called. Of it, ${mil(Fees)} paid management fees (${n1(fee)}% of commitments a year for five years) and ${mil(I)} was invested in three companies.`,
          `The general partner earns carried interest of ${c}% of profits under a whole-of-fund (European) waterfall with no preferred return: limited partners must first get back all the capital they paid in, fees included, before any carry is paid. The fund’s agreement includes a clawback clause. The general partner is now raising a successor fund with a target of ${cur}${n0(CC * r.step(1.2, 2, 0.1))} million.`,
          { table: { head: ['Company', 'Invested', 'Exit proceeds'], rows: [0, 1, 2].map(i => [co[i], mil(a[i]), mil(x[i])]) } },
          `Two years before the final sale, with all capital already called, limited partners had received ${mil(D)} in distributions and the fund reported a net asset value of ${mil(Nav)}.`
        ],
        questions: [
          { stem: `The general partner’s carried interest at wind-up is closest to:`, difficulty: 2, answer: carry, fmt: mil,
            distractors: [
              { value: dbd, tag: 'misread', why: `This takes carry company by company and ignores the loss on ${co[L]}. The fund uses a whole-of-fund waterfall.` },
              { value: q1b, tag: 'input', why: `This measures profit against the ${mil(I)} invested. Limited partners must first get back all ${cur}${n0(CC)} million paid in, fees included.` }
            ],
            explain: `Total proceeds ${mil(X)} − capital paid in ${cur}${n0(CC)} million = profit ${mil(profit)}. Carry = ${c}% × ${n1(profit)} = ${mil(carry)}.` },
          { stem: 'The limited partners’ net multiple of capital paid in (TVPI) at wind-up is closest to:', difficulty: 2, answer: tvpi, fmt: mx,
            distractors: [
              { value: X / I, tag: 'misread', why: 'That is the gross multiple on invested capital, before fees and carry.' },
              { value: lp / I, tag: 'input', why: `This divides by the ${mil(I)} invested. Limited partners paid in ${cur}${n0(CC)} million, fees included.` }
            ],
            explain: `Limited partners receive ${n1(X)} − ${n1(carry)} = ${mil(lp)}. TVPI = ${n1(lp)} ÷ ${n0(CC)} = ${mx(tvpi)}.` },
          { stem: `Suppose instead the fund had used a deal-by-deal (American) waterfall, paying ${c}% carry on each profitable company’s gain over its own cost when it was sold, with ${co[L]} sold last. At wind-up, the clawback would require the general partner to return closest to:`, difficulty: 3,
            answer: claw, fmt: mil,
            distractors: [
              { value: q3a, tag: 'formula', why: 'This only reverses carry on the loss. The whole-fund test also requires limited partners to get back the fees they paid in.' },
              { value: dbd, tag: 'misread', why: `That is all the carry paid deal by deal. The general partner keeps the ${mil(carry)} it is entitled to on the whole fund.` }
            ],
            explain: `Deal-by-deal carry = ${c}% × gains on the profitable companies (${n1(sum(x.map((xi, i) => Math.max(0, xi - a[i]))))}) = ${mil(dbd)}. Whole-fund entitlement = ${mil(carry)}. Clawback = ${n1(dbd)} − ${n1(carry)} = ${mil(claw)}.` },
          { stem: 'Which statement about the fund two years before the final sale is most accurate?', difficulty: 2, options: opts,
            explain: `DPI = ${n1(D)} ÷ ${n0(CC)} = ${mx(dpi)}; RVPI = ${n1(Nav)} ÷ ${n0(CC)} = ${mx(rvpi)}; TVPI = ${mx(dpi)} + ${mx(rvpi)} = ${mx(tv)}.` }
        ], cr: [] };
    } });

  /* =========================================================================================
     ESSAY (CONSTRUCTED-RESPONSE) SETS
     ========================================================================================= */

  /* 1. Required return and risk tolerance for a private client */
  QB.setFamily({ id: 'l3s-ips-return', level: 3, subject: 'private-wealth', topic: 'l3-ips', difficulty: 2, count: 10, kind: 'essay',
    make(r) {
      const ab = r.bool() ? 'above' : 'below', wi = r.bool() ? 'above' : 'below';
      const overall = ab === 'above' && wi === 'above' ? 'above' : 'below';
      const cur = r.pick(['$', '£', '€', 'SGD ']);
      const V = r.step(4, 20, 0.5), G = r.step(0.25, 2, 0.25);
      if (G > 0.15 * V) return null;
      const inv = V - G;
      const sT = ab === 'above' ? r.step(2, 3, 0.1) : r.step(4.4, 5.6, 0.1);
      const Sp = Math.round(sT * inv * 1e4 / 1000) * 1000;   /* sT% of inv million, to the nearest thousand */
      const s = Sp / (inv * 1e6) * 100;
      const pi = r.step(2, 5, 0.25), phi = r.step(0.4, 1, 0.1);
      const req = ((1 + (s + phi) / 100) * (1 + pi / 100) - 1) * 100, add = s + phi + pi;
      const [cl, adv] = cast(r, 2), L = cl.last;
      const age = ab === 'above' ? r.int(46, 57) : r.int(68, 79);
      const gift = r.pick(['give a child money towards a first home', 'make a one-off gift to a hospital charity', 'pay for a grandchild’s full degree up front']);
      const abTxt = ab === 'above'
        ? r.pick([`${L} sold a family logistics business last year and has retired early. A pension from a former employer starts at age 62 and will cover basic living costs from then on.`,
          `${L} stepped back from a medical practice last year. Rental income from two flats covers about half of ${L}’s basic costs, and the portfolio has to last for a long time.`])
        : r.pick([`${L} retired from teaching many years ago. A small state pension covers only a fraction of costs, so the portfolio pays for almost everything, and ${L} expects higher healthcare bills in the coming years.`,
          `${L} was widowed recently and lives on the portfolio, which pays for nearly all living costs. ${L} has no other assets apart from the family home and wants the money to last.`]);
      const wiTxt = wi === 'above'
        ? r.pick([`${L} describes market falls as “a chance to buy cheaply” and added to equities during the last sell-off.`,
          `${L} has held a volatile technology fund for fifteen years and says a 25% fall in a single year would not be a worry.`,
          `${L} asks whether the portfolio could hold more small-company and emerging-market shares “to make the most of the long run”.`])
        : r.pick([`${L} sold every equity holding after a 15% market fall three years ago and stayed in bank deposits for two years.`,
          `${L} says that losing more than 5% in any year would cause sleepless nights.`,
          `${L} checks the portfolio every day and calls the adviser whenever its value falls.`]);
      const abWhy = ab === 'above' ? `spending is only ${pc(s)} of investable assets, there is other income (a pension or rent), and the time horizon is long (${L} is ${age})`
        : `spending is a high ${pc(s)} of investable assets, the portfolio is almost the only source of income, and at ${age} the horizon is shorter`;
      const wiWhy = wi === 'above' ? 'the client’s own words and past behaviour show comfort with large swings in value'
        : 'the client’s own words and past behaviour show a strong dislike of losses';
      const combine = ab === wi ? `Ability and willingness agree, so overall risk tolerance is ${overall} average.`
        : wi === 'below' ? 'When willingness is lower than ability, the lower one sets the overall level. The adviser can explain how much risk the client could bear but should not override the client’s attitude.'
          : 'When ability is lower than willingness, ability limits the risk the portfolio can take, whatever the client’s attitude.';
      const M = v => cur + n2(v) + ' million';
      return { inputs: { V, G, Sp, pi, phi }, answers: [inv, s, req], title: `Client review (${cl.full})`,
        vignette: [
          `${adv.full}, CFA, is preparing an investment policy statement for a new client, ${cl.full}, aged ${age}. ${abTxt}`,
          `${L}’s investment portfolio is worth ${M(V)}. ${L} plans to ${gift}, which will take ${M(G)} out of the portfolio this month. From what remains, ${L} needs ${cur}${n0(Sp)} a year for living costs, withdrawn at the end of each year, and wants the portfolio to keep its real value. The adviser expects inflation of ${n2(pi)}% a year, and management and custody fees total ${n1(phi)}% of assets a year. ${L} also owns the family home outright, valued at about ${M(r.step(1, 4, 0.25))}.`,
          `In the first meeting, ${wiTxt} ${L} has no debts and does not expect any other large expenses.`
        ],
        questions: [],
        cr: [
          { prompt: `Calculate the nominal return ${L}’s portfolio must earn next year to pay for spending and fees while keeping its real value. Compound the spending-plus-fee rate with inflation. Show your calculations.`, points: 4,
            model: `Investable assets = ${n2(V)} − ${n2(G)} = ${M(inv)}.\nSpending rate = ${cur}${n0(Sp)} ÷ ${M(inv)} = ${pc(s)}.\nRequired return = (1 + ${pc(s)} + ${pc(phi, 1)}) × (1 + ${pc(pi)}) − 1 = ${pc(req)}.\n(Simply adding the rates gives ${pc(add)}, which slightly understates it.)`,
            guide: [{ pts: 1, text: `Takes the gift out first: investable assets of ${M(inv)}` }, { pts: 1, text: `Spending rate of ${pc(s)}` },
              { pts: 2, text: `Required return of ${pc(req)}, compounding (spending + fees) with inflation` }] },
          { prompt: `Determine ${L}’s overall risk tolerance (below average or above average). Justify your response with reference to both ability and willingness to take risk.`, points: 4,
            model: `Overall risk tolerance: ${overall} average.\nAbility: ${ab} average, because ${abWhy}.\nWillingness: ${wi} average, because ${wiWhy}.\n${combine}`,
            guide: [{ pts: 1, text: `Overall risk tolerance ${overall} average` }, { pts: 1, text: `Ability ${ab} average, with a reason from the case (spending rate, other income or horizon)` },
              { pts: 1, text: `Willingness ${wi} average, with a reason from the client’s words or behaviour` },
              { pts: 1, text: ab === wi ? 'Notes that the two agree' : 'Explains that the lower of ability and willingness sets the overall level' }] }
        ] };
    } });

  /* 2. Goals-based allocation: module choice and funding for two goals */
  const ZS = { 75: 0.674, 80: 0.842, 85: 1.036, 90: 1.282, 95: 1.645 };
  QB.setFamily({ id: 'l3s-goals', level: 3, subject: 'portfolio', topic: 'l3-asset-allocation', difficulty: 3, count: 10, kind: 'essay',
    make(r) {
      const mods = [{ n: 'A', mu: r.step(3, 4, 0.1), sd: r.step(3, 5, 0.5) }, { n: 'B', mu: r.step(4.5, 5.5, 0.1), sd: r.step(6, 8, 0.5) },
        { n: 'C', mu: r.step(6, 7, 0.1), sd: r.step(10, 12, 0.5) }, { n: 'D', mu: r.step(7.5, 8.5, 0.1), sd: r.step(14, 17, 0.5) }];
      const p1 = r.pick([90, 95]), n1y = r.int(4, 10), p2 = r.pick([75, 80]), n2y = r.int(15, 25);
      const rate = (m, p, n) => m.mu - ZS[p] * m.sd / Math.sqrt(n);
      const r1 = mods.map(m => rate(m, p1, n1y)), r2 = mods.map(m => rate(m, p2, n2y));
      const b1 = r1.indexOf(Math.max(...r1)), b2 = r2.indexOf(Math.max(...r2));
      const top = a => a.slice().sort((x, y) => y - x);
      if (b1 === b2 || top(r1)[0] - top(r1)[1] < 0.05 || top(r2)[0] - top(r2)[1] < 0.05 || r1[b1] <= 0.2) return null;
      const u = r.pick([{ c: '$', u: 'million' }, { c: '₹', u: 'crore' }, { c: '£', u: 'million' }, { c: '€', u: 'million' }]);
      const G1 = r.step(1, 5, 0.25), G2 = r.step(2, 8, 0.5);
      const PV1 = G1 / Math.pow(1 + r1[b1] / 100, n1y), PV2 = G2 / Math.pow(1 + r2[b2] / 100, n2y);
      const [adv, cl] = cast(r, 2), L = cl.last, firm = r.pick(FIRMS);
      const goal1 = r.pick(['pay for a child’s university education', 'clear the mortgage on the family home', 'top up retirement income in the first years after stopping work']);
      const goal2 = r.pick(['endow a scholarship at a former school', 'buy a holiday home in the hills', 'leave a gift to grandchildren']);
      const amt = v => u.c + n2(v) + ' ' + u.u;
      const line = (m, p, n, v) => `${m.n}: ${n1(m.mu)}% − ${F.n(ZS[p], 3)} × ${n1(m.sd)}% ÷ √${n} = ${pc(v)}`;
      return { inputs: { mods: mods.map(m => [m.mu, m.sd]), p1, n1y, p2, n2y, G1, G2, z: ZS }, answers: [r1[b1], PV1, r2[b2], PV2], title: `Goals-based plan (${cl.full})`,
        vignette: [
          `${adv.full}, CFA, an adviser at ${firm}, uses a goals-based approach for ${cl.full}. Each goal is funded from its own sub-portfolio, and each sub-portfolio is invested in one of four model modules.`,
          `${L} must have ${amt(G1)} in ${n1y} years to ${goal1}; this is an essential goal, and the firm requires a ${p1}% probability of meeting it. ${L} would also like ${amt(G2)} in ${n2y} years to ${goal2}; this is an aspirational goal, for which the firm requires a ${p2}% probability.`,
          `The firm sets each goal’s planning rate as a module’s expected annual return minus z × its standard deviation ÷ √(years to the goal), and funds the goal from the module with the highest planning rate. Whatever is left after funding both goals goes into a long-term growth sub-portfolio.`,
          { table: { head: ['Module', 'Expected return', 'Standard deviation'], rows: mods.map(m => [m.n, pc(m.mu, 1), pc(m.sd, 1)]) } },
          { table: { head: ['Required probability', 'z'], rows: [75, 80, 85, 90, 95].map(p => [p + '%', F.n(ZS[p], 3)]) } },
          `${L}’s total investable assets are about ${amt(r.step(12, 30, 1))}, and ${L} pays tax at a flat rate that the firm treats as already reflected in the module returns.`
        ],
        questions: [],
        cr: [
          { prompt: `Determine which module ${adv.last} should use for the essential goal and its planning rate. Justify your response with calculations.`, points: 3,
            model: `Module ${mods[b1].n}, planning rate ${pc(r1[b1])}.\n${mods.map((m, i) => line(m, p1, n1y, r1[i])).join('.\n')}.\n${mods[b1].n} gives the highest return that can be achieved with ${p1}% probability over ${n1y} years.`,
            guide: [{ pts: 1, text: `Planning rates for the modules (z = ${F.n(ZS[p1], 3)}, √${n1y})` }, { pts: 1, text: `Chooses module ${mods[b1].n}` }, { pts: 1, text: `Planning rate of ${pc(r1[b1])}` }] },
          { prompt: 'Calculate the amount to place in the essential goal’s sub-portfolio today. Show your calculations.', points: 2,
            model: `${amt(G1)} ÷ (1 + ${pc(r1[b1])})^${n1y} = ${amt(PV1)}.`,
            guide: [{ pts: 1, text: `Discounts the goal at module ${mods[b1].n}’s planning rate over ${n1y} years` }, { pts: 1, text: `Amount of ${amt(PV1)}` }] },
          { prompt: `Determine which module should fund the aspirational goal, and calculate the amount to place in it today. Justify your response.`, points: 3,
            model: `Module ${mods[b2].n}, planning rate ${pc(r2[b2])}.\n${mods.map((m, i) => line(m, p2, n2y, r2[i])).join('.\n')}.\nA lower required probability and a longer horizon favour the riskier module.\nAmount = ${amt(G2)} ÷ (1 + ${pc(r2[b2])})^${n2y} = ${amt(PV2)}.`,
            guide: [{ pts: 1, text: `Chooses module ${mods[b2].n} with planning rate ${pc(r2[b2])}` }, { pts: 1, text: 'Explains that the lower probability and longer horizon favour a riskier module' }, { pts: 1, text: `Amount of ${amt(PV2)}` }] }
        ] };
    } });

  /* 3. Capital market expectations: Grinold-Kroner */
  QB.setFamily({ id: 'l3s-cme-gk', level: 3, subject: 'portfolio', topic: 'l3-cme', difficulty: 2, count: 10, kind: 'essay',
    make(r) {
      const DY = r.step(1, 3.5, 0.1), bb = r.bool(), dS = bb ? -r.step(0.5, 2, 0.1) : r.step(0.3, 1.5, 0.1);
      const inf = r.step(2, 5, 0.1), g = r.step(1, 4.5, 0.1), PE0 = r.step(14, 28, 0.5), PEt = r.step(14, 24, 0.5), n = r.pick([5, 7, 10]);
      if (Math.abs(PE0 - PEt) < 1.5) return null;
      const dPE = (Math.pow(PEt / PE0, 1 / n) - 1) * 100;
      const income = DY - dS, nominal = inf + g, ER = income + nominal + dPE, ERx = DY + nominal + dPE;
      const [strat, col] = cast(r, 2), firm = r.pick(FIRMS);
      const market = r.pick(['Indian', 'Japanese', 'German', 'Australian', 'Canadian', 'Brazilian']);
      const claim = bb ? `${col.full}, a colleague, argues that the change in shares can be left out because buybacks are just another way of paying cash to shareholders, and the dividend yield already captures the cash paid out.`
        : `${col.full}, a colleague, argues that the change in shares can be left out because new share issuance is small and does not affect what existing shareholders earn.`;
      const reply = bb ? `Not correct.\nNet buybacks are part of the expected income return, on top of dividends: shrinking the share count by ${n1(-dS)}% a year raises each remaining share’s slice of earnings by about that much.\nLeaving it out would understate the expected return: ${pc(ERx)} instead of ${pc(ER)}.`
        : `Not correct.\nNet issuance of ${n1(dS)}% a year dilutes existing shareholders: earnings are spread over more shares, so earnings per share grow more slowly than total earnings.\nLeaving it out would overstate the expected return: ${pc(ERx)} instead of ${pc(ER)}.`;
      return { inputs: { DY, dS, inf, g, PE0, PEt, n }, answers: [dPE, ER, income, nominal, ERx], title: `Equity market expectations (${market} market)`,
        vignette: [
          `${strat.full}, CFA, sets long-term capital market expectations at ${firm}. For the ${market} equity market, ${strat.last} uses the Grinold-Kroner model over a ${n}-year horizon and has gathered the estimates below.`,
          { table: { head: ['Estimate', 'Value'], rows: [['Dividend yield', pc(DY, 1)], ['Net change in shares outstanding, a year', sgp(dS, 1) + (bb ? ' (net buybacks)' : ' (net issuance)')],
            ['Expected inflation, a year', pc(inf, 1)], ['Expected real earnings growth, a year', pc(g, 1)], ['Current P/E', n1(PE0)], [`P/E expected in ${n} years`, n1(PEt)],
            ['10-year government bond yield', pc(r.step(2.5, 7, 0.1), 1)], ['Survey estimate of the equity risk premium', pc(r.step(3, 6, 0.5), 1)]] } },
          `${strat.last} expects the P/E to move ${PEt < PE0 ? 'down' : 'up'} towards its long-run average evenly over the ${n} years. The bond yield and the survey figure are used elsewhere in the firm’s process.`,
          claim
        ],
        questions: [],
        cr: [
          { prompt: `Calculate the expected annual return on the ${market} equity market over the next ${n} years using the Grinold-Kroner model. Show your calculations.`, points: 4,
            model: `Change in P/E a year = (${n1(PEt)} ÷ ${n1(PE0)})^(1/${n}) − 1 = ${pc(dPE)}.\nE(R) = dividend yield − change in shares + inflation + real growth + change in P/E.\nE(R) = ${pc(DY, 1)} − (${sgp(dS, 1)}) + ${pc(inf, 1)} + ${pc(g, 1)} + (${sgp(dPE)}) = ${pc(ER)}.`,
            guide: [{ pts: 1, text: `Annual change in P/E of ${pc(dPE)}` }, { pts: 1, text: `Subtracts the change in shares with the right sign (${bb ? 'buybacks add' : 'issuance subtracts'})` },
              { pts: 2, text: `Expected return of ${pc(ER)}` }] },
          { prompt: 'Calculate the expected income return, nominal earnings growth return and repricing return.', points: 3,
            model: `Income return = ${pc(DY, 1)} − (${sgp(dS, 1)}) = ${pc(income)}.\nNominal earnings growth = ${pc(inf, 1)} + ${pc(g, 1)} = ${pc(nominal)}.\nRepricing return = ${pc(dPE)}.`,
            guide: [{ pts: 1, text: `Income return of ${pc(income)}` }, { pts: 1, text: `Nominal earnings growth of ${pc(nominal)}` }, { pts: 1, text: `Repricing return of ${pc(dPE)}` }] },
          { prompt: `Determine whether ${col.last} is correct. Justify your response.`, points: 3, model: reply,
            guide: [{ pts: 1, text: 'States that the colleague is not correct' }, { pts: 1, text: bb ? 'Explains that buybacks raise each share’s claim on earnings, adding to income return' : 'Explains that issuance dilutes per-share earnings growth' },
              { pts: 1, text: `Shows the effect: ${pc(ERx)} instead of ${pc(ER)}` }] }
        ] };
    } });

  /* 4. Taxes: accumulation by account type and asset location */
  QB.setFamily({ id: 'l3s-tax-location', level: 3, subject: 'private-wealth', topic: 'l3-taxes-concentrated', difficulty: 3, count: 10, kind: 'essay',
    make(r) {
      const cur = r.pick(['$', '£', '€']), V = r.pick([250000, 400000, 500000, 750000, 1000000]), n = r.pick([10, 15, 20, 25]);
      const rb = r.step(4, 7, 0.25), re = r.step(6.5, 10, 0.25), ti = r.pick([30, 35, 40, 45]), tg = r.pick([10, 15, 20, 25]);
      if (tg > ti - 10 || re - rb < 1.5) return null;
      const bT = V * Math.pow(1 + rb / 100 * (1 - ti / 100), n), bD = V * Math.pow(1 + rb / 100, n) * (1 - ti / 100);
      const eT = V * (Math.pow(1 + re / 100, n) * (1 - tg / 100) + tg / 100), eD = V * Math.pow(1 + re / 100, n) * (1 - ti / 100);
      const A = bD + eT, B = eD + bT;
      if (A - B < 0.02 * V) return null;   /* keep cases where the textbook location wins clearly */
      const [cl, adv] = cast(r, 2), L = cl.last;
      const m = v => cur + n0(v);
      return { inputs: { V, n, rb, re, ti, tg }, answers: [bT, bD, eT, eD, A, B], title: `Asset location (${cl.full})`,
        vignette: [
          `${cl.full} has two investment accounts, each worth ${m(V)} today: an ordinary taxable account and a tax-deferred retirement account. Nothing will be added to or taken from either account for ${n} years, when ${L} plans to withdraw everything.`,
          `${L}’s adviser, ${adv.full}, CFA, has picked two funds and wants one in each account. The bond fund is expected to return ${n2(rb)}% a year, all of it interest. The equity fund is expected to return ${n2(re)}% a year, all of it price growth: it pays no dividends and does not distribute gains.`,
          { table: { head: ['Tax rule', 'Rate'], rows: [['Interest income, taxed every year in the taxable account', ti + '%'],
            ['Capital gains, taxed only when sold, in the taxable account', tg + '%'], ['Withdrawals from the tax-deferred account (whole amount)', ti + '%'],
            ['Dividends (none expected)', r.pick([15, 20, 25]) + '%']] } },
          `Assume the equity fund is sold at the end of the ${n} years and its starting value is its cost for tax purposes. ${L} is in good health, has a secure salary, and does not need either account for living costs.`
        ],
        questions: [],
        cr: [
          { prompt: `Calculate the after-tax value after ${n} years of each fund in each account (four values). Show your calculations.`, points: 4,
            model: `Bond fund, taxable: ${m(V)} × (1 + ${n2(rb)}% × (1 − ${ti}%))^${n} = ${m(bT)}.\nBond fund, tax-deferred: ${m(V)} × (1 + ${n2(rb)}%)^${n} × (1 − ${ti}%) = ${m(bD)}.\nEquity fund, taxable: ${m(V)} × [(1 + ${n2(re)}%)^${n} × (1 − ${tg}%) + ${tg}%] = ${m(eT)}.\nEquity fund, tax-deferred: ${m(V)} × (1 + ${n2(re)}%)^${n} × (1 − ${ti}%) = ${m(eD)}.`,
            guide: [{ pts: 1, text: `Bond fund in the taxable account: ${m(bT)}` }, { pts: 1, text: `Bond fund in the tax-deferred account: ${m(bD)}` },
              { pts: 1, text: `Equity fund in the taxable account: ${m(eT)} (tax on the gain only, at sale)` }, { pts: 1, text: `Equity fund in the tax-deferred account: ${m(eD)}` }] },
          { prompt: `Determine which fund ${L} should hold in the tax-deferred account. Justify your response.`, points: 3,
            model: `Hold the bond fund in the tax-deferred account and the equity fund in the taxable account.\nBonds deferred + equity taxable: ${m(bD)} + ${m(eT)} = ${m(A)}.\nEquity deferred + bonds taxable: ${m(eD)} + ${m(bT)} = ${m(B)}, which is ${m(A - B)} less.\nBond interest is taxed every year at ${ti}% in a taxable account, so sheltering it removes the biggest tax drag. The equity fund’s gains are taxed only at sale and at ${tg}%; putting it in the deferred account would turn those gains into withdrawals taxed at ${ti}%.`,
            guide: [{ pts: 1, text: 'Recommends the bond fund for the tax-deferred account' }, { pts: 1, text: `Supports it with the totals: ${m(A)} against ${m(B)}` },
              { pts: 1, text: 'Explains it: interest taxed yearly at the high rate gains most from deferral; equity gains are already lightly taxed and deferred' }] }
        ] };
    } });

  /* 5. Liability-driven investing: BPV gap and futures */
  QB.setFamily({ id: 'l3s-ldi-bpv', level: 3, subject: 'fixed-income', topic: 'l3-immunisation', difficulty: 3, count: 10, kind: 'essay',
    make(r) {
      const cur = r.pick(['$', '€', '£']);
      const Lv = r.step(400, 1500, 10), DL = r.step(10, 18, 0.5), fr = r.step(0.85, 1.1, 0.01), A = rd(Lv * fr, 0), DA = r.step(5, 12, 0.5);
      const h = r.pick([60, 70, 80, 90, 100]), ctd = r.step(60, 110, 0.05), CF = r.step(0.65, 0.95, 0.001);
      const bL = Lv * DL * 100, bA = A * DA * 100, tgt = h / 100 * bL, gap = tgt - bA, bF = ctd / CF, N = gap / bF;
      if (Math.abs(gap) < 0.05 * bL) return null;
      const [cio, adv] = cast(r, 2), plan = r.pick(PLANS);
      const curve = r.pick(['a high-quality corporate bond curve', 'the swap curve']);
      const mil = v => cur + n0(v) + ' million', buy = N > 0;
      return { inputs: { Lv, DL, A, DA, h, ctd, CF }, answers: [bL, bA, gap, N], title: `Liability hedge (${plan})`,
        vignette: [
          `${cio.full}, CFA, runs the liability-driven programme of the ${plan}, a defined benefit plan closed to new members. The present value of its liabilities, discounted on ${curve}, is ${mil(Lv)}, with an effective duration of ${n1(DL)}. Its assets are a ${mil(A)} bond portfolio with an effective duration of ${n1(DA)}; the plan sold its last equities two years ago.`,
          `The trustees’ policy is to hedge ${h}% of the liabilities’ interest rate risk, measured by basis point value (BPV), and to use futures rather than sell bonds when the hedge needs adjusting. A consultant, ${adv.full}, provides the futures data below.`,
          { table: { head: ['Item', 'Value'], rows: [['Liabilities (present value)', mil(Lv)], ['Liability effective duration', n1(DL)], ['Assets', mil(A)], ['Asset effective duration', n1(DA)],
            ['Hedge ratio (policy)', h + '%'], ['BPV of the cheapest-to-deliver bond, per futures contract', cur + n2(ctd)], ['Conversion factor of the cheapest-to-deliver bond', F.n(CF, 4)]] } },
          `The plan’s funded ratio is ${n0(A / Lv * 100)}%, and the sponsor has said it will make no extra contributions this year.`
        ],
        questions: [],
        cr: [
          { prompt: 'Calculate the gap between the BPV the hedge policy requires and the assets’ BPV. Show your calculations.', points: 3,
            model: `Liability BPV = ${n0(Lv * 1e6)} × ${n1(DL)} × 0.0001 = ${cur}${n0(bL)}.\nAsset BPV = ${n0(A * 1e6)} × ${n1(DA)} × 0.0001 = ${cur}${n0(bA)}.\nRequired BPV = ${h}% × ${n0(bL)} = ${cur}${n0(tgt)}.\nGap = ${n0(tgt)} − ${n0(bA)} = ${cur}${F.n(gap, 0)}.`,
            guide: [{ pts: 1, text: `Liability BPV of ${cur}${n0(bL)}` }, { pts: 1, text: `Asset BPV of ${cur}${n0(bA)}` }, { pts: 1, text: `Gap of ${cur}${F.n(gap, 0)} after applying the ${h}% hedge ratio` }] },
          { prompt: 'Calculate the number of futures contracts needed to close the gap, and state whether the plan should buy or sell them.', points: 3,
            model: `Futures BPV = ${n2(ctd)} ÷ ${F.n(CF, 4)} = ${cur}${n2(bF)}.\nContracts = ${F.n(gap, 0)} ÷ ${n2(bF)} = ${F.n(N, 1)}.\n${buy ? 'Buy' : 'Sell'} about ${n0(Math.abs(N))} contracts: the assets have ${buy ? 'too little' : 'too much'} BPV, and ${buy ? 'long futures add' : 'short futures remove'} interest rate sensitivity.`,
            guide: [{ pts: 1, text: 'Futures BPV = cheapest-to-deliver BPV ÷ conversion factor' }, { pts: 1, text: `About ${n0(Math.abs(N))} contracts` }, { pts: 1, text: `${buy ? 'Buy' : 'Sell'}, with the reason` }] },
          { prompt: 'Describe two risks that remain after the futures hedge is in place.', points: 2,
            model: `Curve risk: matching BPV protects only against parallel shifts. The liabilities (duration ${n1(DL)}) sit further out the curve than the assets (duration ${n1(DA)}) and the futures, so a twist in which long yields fall more would widen the deficit.\nSpread (basis) risk: the liabilities are discounted on ${curve}, but the futures track government bonds, so a change in the spread between the two is not hedged.${h < 100 ? `\nBy policy, ${100 - h}% of the liabilities’ rate risk is deliberately left unhedged.` : ''}`,
            guide: [{ pts: 1, text: 'Curve (non-parallel shift) risk, explained' }, { pts: 1, text: 'Spread or basis risk between the liability discount curve and government futures, explained' }] }
        ] };
    } });

  /* 6. Ethics: identify the standard and the action required. One scenario type per variant, with a compliant
     version of each in about a third of draws, so candidates must decide whether there is a violation at all. */
  const ETH = [
    (r, p, firm, co) => ({ who: p[0].last, std: 'Standard III(B) Fair Dealing',
      text: ok => `${p[0].full}, CFA, manages discretionary equity accounts for ${r.int(40, 90)} private clients at ${firm}. The firm receives ${n0(r.step(20000, 60000, 5000))} shares in the heavily oversubscribed share offering of ${co}, which suits most of ${p[0].last}’s clients. ` +
        (ok ? `${p[0].last} leaves out ${r.int(4, 9)} clients whose policy statements allow only bonds and income funds, and splits the shares among all other accounts in proportion to their size, as the firm’s written allocation policy requires.`
          : `${p[0].last} gives the whole allocation to the ${r.int(5, 9)} largest accounts, explaining that “they generate most of our fees and will notice if they miss out”. The other clients receive no shares and are not told about the offering.`),
      why: ok => ok ? 'Fair dealing does not require identical treatment: leaving out clients for whom the issue is unsuitable is right, and allocating pro rata among the rest treats suitable clients fairly.'
        : 'All clients for whom the offering was suitable had to be treated fairly. Allocating by account size and fees favours some clients over others.',
      act: ok => 'Keep allocating new issues pro rata, or by another pre-set fair method, across all accounts for which they are suitable.\nDisclose the allocation policy to clients and keep records showing it was followed.',
      actG: ['Pro rata (or other pre-set, fair) allocation across all suitable accounts', 'A written allocation policy, disclosed to clients'] }),
    (r, p, firm, co) => ({ who: p[0].last, std: 'Standard VI(B) Priority of Transactions',
      text: ok => `${p[0].full}, CFA, decides to add ${co} to all of ${firm}’s model portfolios, an order of about ${n0(r.step(200000, 600000, 50000))} shares across client accounts. ` +
        (ok ? `${p[0].last} also wants ${n0(r.step(200, 1000, 100))} shares for a personal account. ${p[0].last} waits until all client orders are filled, gets pre-clearance from compliance, and then buys the shares.`
          : `Before releasing the client orders, ${p[0].last} buys ${n0(r.step(200, 1000, 100))} shares for a personal account, reasoning that such a small trade “cannot move the price”.`),
      why: ok => ok ? 'Client transactions came first and the personal trade was pre-cleared, so clients were not disadvantaged.'
        : 'Client transactions must take priority over personal ones. The size of the personal trade does not matter: trading ahead of a known client order is not allowed.',
      act: ok => 'Place client orders first and trade personally only afterwards.\nFollow the firm’s pre-clearance and blackout rules for personal trades in stocks the firm is buying or selling.',
      actG: ['Client orders before personal trades', 'Pre-clearance or blackout period for personal trades'] }),
    (r, p, firm, co, co2) => ({ who: p[0].last, std: 'Standard II(A) Material Nonpublic Information',
      text: ok => ok
        ? `${p[0].full}, CFA, an analyst at ${firm}, covers ${co2}. Combining public filings, comments at an industry conference and an analysis of its low valuation compared with peers, ${p[0].last} concludes that ${co2} is a likely takeover target and recommends buying it. No one at either company has told ${p[0].last} anything that is not public.`
        : `${p[0].full}, CFA, an analyst at ${firm}, covers ${co}. At a family dinner, ${co}’s finance director mentions that the board will announce a takeover offer for ${co2} next week at a large premium. The next morning ${p[0].last} buys ${co2} shares for several client accounts.`,
      why: ok => ok ? 'This is the mosaic theory: a conclusion built from public information and non-material nonpublic information is not a violation, even if it points to a material event.'
        : 'A takeover offer at a large premium is material, and it has not been made public. Trading, or causing others to trade, on it is a violation.',
      act: ok => ok ? 'No change needed.\nKeep records of the research behind the recommendation, so the conclusion can be shown to rest on the mosaic of public information.'
        : 'Do not trade or cause anyone else to trade on the information; reverse nothing that would spread it further.\nEncourage the company to make the information public, and tell compliance, which may put both stocks on a restricted list.',
      actG: ok => ok ? ['Keep going: no change to the recommendation is needed', 'Document the research that supports the conclusion'] : ['Do not act or cause others to act on the information', 'Seek public disclosure by the company and inform compliance'] }),
    (r, p, firm) => ({ who: p[0].last, std: 'Standard III(C) Suitability',
      text: ok => `${p[1].full}, ${r.int(70, 78)}, is a client of ${p[0].full}, CFA, at ${firm}. ${p[1].last}’s investment policy statement sets income and preservation of capital as the main objectives and limits equities to ${r.pick([20, 25, 30])}% of the portfolio. ` +
        (ok ? `${p[1].last} asks, in writing and without any prompting, to buy a speculative mining stock with about 2% of the portfolio. ${p[0].last} explains that the trade does not fit the policy statement, records the discussion, and then places the order as instructed.`
          : `Expecting markets to fall, ${p[0].last} moves ${r.pick([30, 35, 40])}% of the portfolio into a leveraged fund that profits from falling share prices, without discussing it with ${p[1].last}.`),
      why: ok => ok ? 'For an unsolicited trade that is small relative to the portfolio, it is enough to explain that it is unsuitable, document the discussion and then follow the client’s instruction.'
        : 'Investment actions must fit the client’s written objectives and constraints. A large leveraged position does not fit an income-and-preservation policy for this client.',
      act: ok => ok ? 'No change needed.\nKeep the written record, and update the policy statement if the client starts asking for such trades regularly.'
        : 'Reverse the position and invest only in line with the policy statement.\nIf a change in strategy seems right, discuss it with the client and update the policy statement first.',
      actG: ok => ok ? ['Recognises the trade can be placed after explaining and documenting', 'Updates the policy statement if such requests become a pattern'] : ['Bring the portfolio back in line with the policy statement', 'Discuss and update the policy statement before any change in strategy'] }),
    (r, p, firm) => ({ who: p[0].last, std: 'Standard IV(B) Additional Compensation Arrangements',
      text: ok => `${p[0].full}, CFA, an employee of ${firm}, manages the portfolio of the ${p[1].last} family. The family offers ${p[0].last} a personal bonus of ${r.pick(['$', '€', '£'])}${n0(r.step(10000, 50000, 5000))} if the portfolio beats its benchmark by more than two percentage points this year. ` +
        (ok ? `Before accepting, ${p[0].last} describes the offer in writing to a supervisor at ${firm}, including its terms, and receives written consent.`
          : `${p[0].last} accepts and does not mention the arrangement to anyone at ${firm}.`),
      why: ok => ok ? 'The arrangement was disclosed in writing with its terms, and the employer consented before it was accepted.'
        : 'Compensation from a client that could create a conflict with the employer’s interest must be disclosed to the employer, with written consent obtained, before it is accepted.',
      act: ok => ok ? 'No change needed.\nKeep managing the account in line with its mandate and keep the consent on file.'
        : 'Describe the arrangement, including its terms, to the employer in writing.\nAccept it only after receiving written consent from the employer.',
      actG: ok => ok ? ['States that no change is needed', 'Notes that the account must still be managed within its mandate'] : ['Written disclosure of the terms to the employer', 'Written consent before accepting'] }),
    (r, p, firm) => ({ who: p[0].last, std: 'Standard VI(C) Referral Fees',
      text: ok => `${p[0].full}, CFA, an adviser at ${firm}, often refers clients who need estate planning to a law firm run by ${p[1].full}. For each client who signs up, the law firm pays ${p[0].last} ${r.pick(['$', '€', '£'])}${n0(r.step(500, 3000, 250))}. ` +
        (ok ? `${p[0].last} told ${firm} about the arrangement when it began, and each client’s referral letter states the payment and its amount before the client decides.`
          : `${p[0].last} has not told clients or ${firm} about the payments, reasoning that the law firm is “the best in town anyway”.`),
      why: ok => ok ? 'The referral payment was disclosed to the employer and to clients, with its nature and amount, before clients made their decision.'
        : 'Any compensation received for referrals must be disclosed to the employer, clients and prospective clients, so they can judge any bias in the recommendation.',
      act: ok => ok ? 'No change needed.\nKeep disclosing the payment and its amount to each client before the referral.'
        : 'Disclose to the employer, and to each client before they agree, the nature and value of the referral payment.\nKeep a record of the disclosures.',
      actG: ok => ok ? ['States that no change is needed', 'Keeps disclosing before each referral'] : ['Discloses the payment and its value to clients before they decide', 'Discloses it to the employer'] }),
    (r, p, firm) => ({ who: firm, std: 'Standard III(D) Performance Presentation',
      text: ok => `${firm} claims compliance with the Global Investment Performance Standards (GIPS). Its Balanced Growth composite shows an annualised five-year return of ${n1(r.step(7, 12, 0.1))}%. Last year three clients in the composite left the firm after a period of poor results. ` +
        (ok ? `${p[0].full}, CFA, head of performance, removes the three portfolios from the composite from the month after they left, keeping their results in the history for the periods the firm managed them.`
          : `${p[0].full}, CFA, head of performance, removes the three portfolios from the composite’s whole history, saying they “no longer represent the strategy”. The reported five-year return rises as a result.`),
      why: ok => ok ? 'Terminated portfolios must stay in the composite’s history for the periods they were managed; removing them only from the date they left is correct.'
        : 'Removing terminated portfolios from past periods makes performance look better than it was: the presentation is not fair, accurate and complete, and breaks the GIPS rule on composite history.',
      act: ok => ok ? 'No change needed.\nKeep including every terminated portfolio in the composite for the periods it was managed.'
        : 'Restore the three portfolios to the composite for every period the firm managed them and correct the reported return.\nPresent all performance fairly, accurately and completely, including terminated portfolios.',
      actG: ok => ok ? ['States that no change is needed', 'Notes the rule: terminated portfolios stay in history for the periods managed'] : ['Restore the terminated portfolios for the periods managed', 'Correct and re-issue the composite returns'] }),
    (r, p, firm, co) => ({ who: p[0].last, std: 'Standard I(B) Independence and Objectivity',
      text: ok => `${p[0].full}, CFA, an equity analyst at ${firm}, is invited by ${co} to visit its new factory. ` +
        (ok ? `${firm} pays for ${p[0].last}’s economy flights and hotel. At the site, ${p[0].last} accepts a working lunch in the staff canteen and a company notebook.`
          : `${co} offers to pay for business-class flights and four nights at a beach resort near the factory, including a round of golf. ${p[0].last} accepts all of it and, a month later, raises the stock’s rating from hold to buy.`),
      why: ok => ok ? 'Paying one’s own way and accepting only modest, ordinary hospitality keeps the analyst’s judgement independent.'
        : 'Lavish travel and leisure paid for by the company being rated could reasonably be expected to compromise the analyst’s independence and objectivity.',
      act: ok => ok ? 'No change needed.\nKeep having the employer pay for research travel and accept only modest gifts.'
        : 'Have the employer pay for travel on ordinary commercial terms and decline the resort stay and golf.\nAccept only modest, customary hospitality from companies being covered.',
      actG: ok => ok ? ['States that no change is needed', 'Employer-paid travel and modest gifts only'] : ['Employer pays for the travel; decline the lavish extras', 'Accept only modest hospitality'] }),
    (r, p, firm) => ({ who: p[0].last, std: 'Standard IV(C) Responsibilities of Supervisors',
      text: ok => `${p[0].full}, CFA, head of trading at ${firm}, learns that ${p[1].full}, a trader in the team, has been placing personal trades just ahead of large client orders. ` +
        (ok ? `${p[0].last} immediately restricts ${p[1].last}’s personal trading, reports the matter to compliance, starts an investigation and increases review of the team’s trades while it runs.`
          : `${p[0].last} tells ${p[1].last} to stop but takes no further action and does not report it, saying “it’s a first offence”.`),
      why: ok => ok ? 'The supervisor responded promptly: limited the employee’s activity, reported it, investigated and increased supervision.'
        : 'A supervisor who learns of a possible violation must respond promptly and effectively; a verbal warning alone does not stop it happening again.',
      act: ok => ok ? 'No change needed.\nComplete the investigation and review whether the firm’s procedures need strengthening.'
        : 'Investigate promptly, limit the trader’s activity (for example, suspend personal trading) and increase supervision while it runs.\nReport the matter under the firm’s compliance procedures.',
      actG: ok => ok ? ['States that no change is needed', 'Completes the investigation and reviews procedures'] : ['Investigate and limit the employee’s activity', 'Report under compliance procedures and increase supervision'] }),
    (r, p, firm) => ({ who: p[0].last, std: 'Standard V(B) Communication with Clients and Prospective Clients',
      text: ok => `${firm} has always run its Asian equity fund as a long-only fund. Over the last six months ${p[0].full}, CFA, its manager, has added short positions and index futures that now make up about ${r.pick([20, 25, 30])}% of the fund’s exposure. ` +
        (ok ? `Before making the change, ${p[0].last} sent clients a letter explaining the new approach and its risks, and the fund’s fact sheet was updated.`
          : `Client reports and the fund’s fact sheet still describe the fund as long-only.`),
      why: ok => ok ? 'Clients were told about the change in process and its risks before it took effect.'
        : 'A significant change to the investment process, and the risks it adds, must be disclosed promptly to clients and prospective clients.',
      act: ok => ok ? 'No change needed.\nKeep client documents up to date as the strategy evolves.'
        : 'Tell clients promptly about the change in process and the risks of short positions and futures.\nUpdate the fact sheet and reports so they describe the strategy accurately.',
      actG: ok => ok ? ['States that no change is needed', 'Keeps documents current'] : ['Prompt disclosure of the change and its risks to clients', 'Corrects the fact sheet and reports'] })
  ];
  /* Spread the scenario types across variants: the pool calls make() with rng seeds '#1', '#2', ... in order, so map each
     seed's first draw to its position and give seed k scenario k. Falls back to a random pick if the seed is unknown. */
  const ETH_SEED = new Map();
  for (let s = 1; s <= 60; s++) ETH_SEED.set(QB.rng('l3s-ethics#' + s).next(), s - 1);
  QB.setFamily({ id: 'l3s-ethics', level: 3, subject: 'ethics', topic: 'l3-ethics-gips', difficulty: 2, count: 10, kind: 'essay',
    make(r) {
      const v = r.next(), pos = ETH_SEED.get(v), k = pos == null ? Math.floor(v * ETH.length) : pos % ETH.length;
      const ok = r.next() < 0.3;
      const p = cast(r, 2), firm = r.pick(FIRMS), cos = r.shuffle(COMPANIES), co = cos[0], co2 = cos[1];
      const s = ETH[k](r, p, firm, co, co2);
      const actG = typeof s.actG === 'function' ? s.actG(ok) : s.actG;
      const bg = r.pick([`${firm} is a mid-sized investment firm with offices in ${r.pick(['Pune and Singapore', 'Dublin and Mumbai', 'Toronto and Hyderabad', 'Zurich and Chennai'])}. Its compliance manual follows the CFA Institute Code and Standards.`,
        `${firm} manages about ${r.pick(['$', '€', '£'])}${r.int(4, 30)} billion for private clients and institutions. All its investment staff are CFA charterholders or candidates and must follow the CFA Institute Code and Standards.`]);
      const who = s.who;
      return { inputs: { k, ok }, answers: [], title: `Professional conduct review (${firm})`,
        vignette: [bg, s.text(ok), `${firm}’s compliance team reviews the matter as part of its annual review of investment staff.`],
        questions: [],
        cr: [
          { prompt: `Determine whether ${who === firm ? firm : who} violated the CFA Institute Code of Ethics and Standards of Professional Conduct. If so, identify the standard. Justify your response.`, points: 3,
            model: ok ? `No violation.\n${s.why(true)}` : `Yes: ${s.std}.\n${s.why(false)}`,
            guide: ok ? [{ pts: 1, text: 'States that there is no violation' }, { pts: 2, text: `Explains why the conduct meets ${s.std}` }]
              : [{ pts: 1, text: `Identifies ${s.std}` }, { pts: 2, text: 'Explains, from the facts of the case, why the conduct breaks it' }] },
          { prompt: `Recommend the action ${who === firm ? firm : who} should take to comply with the Standards.`, points: 2,
            model: s.act(ok), guide: actG.map(t => ({ pts: 1, text: t })) }
        ] };
    } });
})();
