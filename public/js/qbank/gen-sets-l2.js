/* QBank item sets, Level II: a case (vignette) followed by exactly four linked questions, the format of the Level II exam.
   Every number in a case is drawn from a seeded generator, and every answer and wrong option is computed by code.
   tests/checks/sets-l2.mjs recomputes each numeric answer a different way. All names and companies are invented. */
(function () {
  'use strict';
  const QB = window.QB, F = QB.fmt;
  const n0 = v => F.int(v), n1 = v => F.n(v, 1), n2 = v => F.n(v, 2), n3 = v => F.n(v, 3), n4 = v => F.n(v, 4);
  const p2 = v => F.pct(v, 2), p3 = v => F.pct(v, 3);
  const pc = v => v + '%';                       /* a drawn rate shown exactly as drawn */
  const poss = s => s + (s.endsWith('s') ? '’' : '’s');
  const tooClose = (a, b, rel) => Math.abs(a - b) <= (rel || 0.006) * Math.max(Math.abs(a), Math.abs(b), 1e-9);
  const PEOPLE = [['Priya', 'Raman'], ['Arjun', 'Mehta'], ['Sofia', 'Lindqvist'], ['Kwame', 'Mensah'], ['Meera', 'Iyer'],
    ['Daniel', 'Okafor'], ['Ananya', 'Rao'], ['Lucas', 'Moreau'], ['Rohan', 'Kapoor'], ['Hannah', 'Becker'], ['Vikram', 'Sethi'],
    ['Aisha', 'Rahman'], ['Tomás', 'Herrera'], ['Neha', 'Joshi'], ['Kenji', 'Watanabe'], ['Isabel', 'Duarte'], ['Farhan', 'Qureshi'],
    ['Leah', 'Goldberg'], ['Siddharth', 'Nair'], ['Chloe', 'Tan']].map(([f, l]) => ({ f, l, full: f + ' ' + l }));
  const FIRMS = ['Coromandel Capital', 'Harbourline Advisors', 'Saffron Peak Investments', 'Northgate Asset Management',
    'Vardhan & Rowe', 'Bluewater Research', 'Tidewell Capital', 'Monsoon Ridge Partners', 'Kestrel Point Advisors',
    'Aravalli Asset Management', 'Lindenhall Securities', 'Sagarmala Wealth'];
  const UNITS = [{ label: '₹ crore', sh: 'crore' }, { label: 'USD millions', sh: 'million' },
    { label: 'EUR millions', sh: 'million' }, { label: 'SGD millions', sh: 'million' }];

  /* ======================= 1. FCFF and FCFE valuation ======================= */
  QB.setFamily({ id: 'l2s-fcff', level: 2, subject: 'equity', topic: 'l2-fcff-fcfe', difficulty: 3, count: 12, kind: 'item',
    make(r) {
      const a = r.pick(PEOPLE), firm = r.pick(FIRMS), u = r.pick(UNITS);
      const co = r.pick([{ n: 'Brightmoor Foods', i: 'packaged-food' }, { n: 'Tarangini Telecom', i: 'telecom-tower' },
        { n: 'Halvorsen Marine Works', i: 'ship-repair' }, { n: 'Kaveriyan Agritech', i: 'farm-equipment' },
        { n: 'Lumenor Ceramics', i: 'tiles and sanitaryware' }, { n: 'Sahyadri Cementworks', i: 'cement' },
        { n: 'Ostrel Rail Systems', i: 'rail-signalling' }, { n: 'Pinewick Packaging', i: 'paper-packaging' }]);
      const ebit = r.int(60, 200) * 10, t = r.pick([22, 25, 28, 30]), tt = t / 100;
      const dep = Math.round(ebit * r.step(0.15, 0.3, 0.01));
      const fcinv = Math.round(dep * r.step(1.2, 1.8, 0.05));
      const wcinv = r.int(2, 12) * 10, intr = r.int(4, 15) * 10, nb = r.int(2, 15) * 10;
      const fcff = ebit * (1 - tt) + dep - fcinv - wcinv;
      if (fcff < 0.15 * ebit) return null;
      const fcfe = fcff - intr * (1 - tt) + nb;
      const wacc = r.step(8, 11, 0.25), g = r.step(2, 4.5, 0.25), re = +(wacc + r.step(2, 4, 0.25)).toFixed(2);
      if (wacc - g < 4) return null;
      const firmV = fcff * (1 + g / 100) / ((wacc - g) / 100);
      const debt = Math.round(firmV * r.step(0.2, 0.45, 0.01) / 10) * 10;
      const shares = r.int(5, 40) * 10;
      const eqV = firmV - debt, vps = eqV / shares;
      const vpsNoDebt = firmV / shares;
      const vpsRe = (fcff * (1 + g / 100) / ((re - g) / 100) - debt) / shares;
      const dps = r.step(0.25, 1.5, 0.25), price = Math.round(vps * r.step(0.8, 1.2, 0.05) * 2) / 2;
      const dNow = Math.round(debt / firmV * 100), scen = r.pick(['lev', 'stable']);
      const rating = r.pick(['BBB', 'BBB+', 'A−']);
      const p2txt = scen === 'lev'
        ? `${poss(co.n)} board has approved a plan to raise debt from about ${dNow}% to about ${dNow + r.int(15, 25)}% of total capital over the next three years to pay for a new plant. The company pays a dividend of ${n2(dps)} per share, its bonds are rated ${rating}, and its shares trade at ${n2(price)}.`
        : `${poss(co.n)} debt has stayed close to ${dNow}% of total capital for a decade, and management intends to keep it there. The company pays a token dividend of ${n2(dps)} per share, far below the free cash flow available to shareholders, and ${a.l} is valuing the shares for a client that is weighing a bid for a controlling stake. The shares trade at ${n2(price)}.`;
      const q4 = scen === 'lev'
        ? { stem: `A colleague suggests valuing ${poss(co.n)} equity directly by discounting FCFE at the required return on equity. Which response is most appropriate?`,
            options: [
              { text: 'Keep the FCFF approach, because the planned rise in debt will change FCFE and the cost of equity from year to year', correct: true },
              { text: 'Switch to FCFE, because FCFE is the cash flow that belongs to shareholders', tag: 'misread', why: 'FCFE works well when leverage is stable, but the case says debt will rise sharply, which makes FCFE and the cost of equity unstable.' },
              { text: 'Switch to a dividend discount model, because dividends are the only cash shareholders actually receive', tag: 'formula', why: `The dividend of ${n2(dps)} is set by the board and is not tied to free cash flow, so a dividend model would miss much of the company’s value.` }
            ],
            explain: 'When leverage is about to change a lot, FCFE and the required return on equity both shift. Valuing the whole firm with FCFF at the WACC and then subtracting debt is more reliable.', difficulty: 2 }
        : { stem: `A colleague suggests using a dividend discount model for ${co.n} instead. Which response is most appropriate?`,
            options: [
              { text: 'Use a free cash flow model, because dividends are far below the cash available and the client takes a control view', correct: true },
              { text: 'Use the dividend discount model, because the company has paid a dividend every year', tag: 'misread', why: 'A steady dividend is not enough: here dividends are far below free cash flow, and a controlling owner could change the payout.' },
              { text: 'Use FCFF only, because FCFE cannot be used when a company has any debt', tag: 'formula', why: 'FCFE works well with debt as long as leverage is stable, as it is here.' }
            ],
            explain: 'Dividends here are far below what the company could pay, and a buyer of control decides the payout, so a free cash flow model fits better than a dividend model.', difficulty: 2 };
      return {
        inputs: { ebit, t, dep, fcinv, wcinv, intr, nb, wacc, re, g, debt, shares },
        title: `Free cash flow valuation (${co.n})`,
        vignette: [
          `${a.full}, an equity analyst at ${firm}, is valuing ${co.n}, a listed ${co.i} company. The figures below are for the year just ended (amounts in ${u.label}, shares in ${u.sh}). ${a.l} expects free cash flow to grow at ${g}% a year from now on, close to long-run nominal GDP growth, and plans to value the firm by discounting FCFF at the WACC and then subtracting the market value of debt.`,
          { table: { head: ['Item', 'Value'], rows: [
            ['Earnings before interest and taxes (EBIT)', n0(ebit)], ['Depreciation', n0(dep)],
            ['Capital spending (fixed capital investment)', n0(fcinv)], ['Increase in working capital', n0(wcinv)],
            ['Interest expense', n0(intr)], ['Net borrowing during the year', n0(nb)], ['Tax rate', pc(t)],
            ['Weighted average cost of capital (WACC)', p2(wacc)], ['Required return on equity', p2(re)],
            ['Market value of debt', n0(debt)], ['Shares outstanding', n0(shares)]] } },
          p2txt,
          `${a.l} notes that the company’s capital spending runs well ahead of depreciation because it is still adding capacity, and expects that pattern to continue at the same rate of growth as cash flow.`
        ],
        questions: [
          { stem: 'Free cash flow to the firm (FCFF) for the year just ended is closest to:', answer: fcff, fmt: n1, difficulty: 2,
            distractors: [
              { value: fcff + intr * (1 - tt), tag: 'formula', why: 'This adds back after-tax interest. That step is only needed when you start from net income; EBIT is already before interest.' },
              { value: ebit * (1 - tt) + dep - fcinv + wcinv, tag: 'sign', why: 'An increase in working capital uses cash, so it is subtracted, not added.' }],
            explain: `FCFF = EBIT × (1 − t) + depreciation − capital spending − increase in working capital = ${n0(ebit)} × (1 − ${t}%) + ${n0(dep)} − ${n0(fcinv)} − ${n0(wcinv)} = ${n1(fcff)}.` },
          { stem: 'Free cash flow to equity (FCFE) for the year just ended is closest to:', answer: fcfe, fmt: n1, difficulty: 2,
            distractors: [
              { value: fcff - intr + nb, tag: 'formula', why: 'This subtracts interest before tax. Interest is tax-deductible, so its cash cost to shareholders is interest × (1 − t).' },
              { value: fcff - intr * (1 - tt) - nb, tag: 'sign', why: 'Net borrowing is cash coming in that shareholders can use, so it is added.' }],
            explain: `FCFE = FCFF − interest × (1 − t) + net borrowing = ${n1(fcff)} − ${n0(intr)} × (1 − ${t}%) + ${n0(nb)} = ${n1(fcfe)}.` },
          { stem: `Using the FCFF approach, the value of ${poss(co.n)} equity per share is closest to:`, answer: vps, fmt: n2, difficulty: 3,
            distractors: [
              { value: vpsNoDebt, tag: 'formula', why: 'This is firm value per share. Subtract the market value of debt to get the value of equity.' },
              { value: vpsRe, tag: 'input', why: 'This discounts FCFF at the required return on equity. FCFF belongs to all capital providers, so discount it at the WACC.' }],
            explain: `Firm value = ${n1(fcff)} × (1 + ${g}%) ÷ (${p2(wacc)} − ${p2(g)}) = ${n1(firmV)}. Equity = ${n1(firmV)} − ${n0(debt)} = ${n1(eqV)}, and ${n1(eqV)} ÷ ${n0(shares)} = ${n2(vps)} per share.` },
          q4
        ],
        cr: [] };
    } });

  /* ======================= 2. Residual income ======================= */
  QB.setFamily({ id: 'l2s-ri', level: 2, subject: 'equity', topic: 'l2-residual-income', difficulty: 3, count: 12, kind: 'item',
    make(r) {
      const a = r.pick(PEOPLE), firm = r.pick(FIRMS);
      const co = r.pick(['Nandika Housing Finance', 'Marlowe Mutual Insurance', 'Kestrova Industrial', 'Ambara Consumer Brands',
        'Ridgefield Tools', 'Pallavan Lenders', 'Varenna Logistics', 'Sitapur Sugar Mills']);
      const B0 = r.step(12, 40, 0.5), roe = r.step(12, 22, 0.5), rf = r.step(3, 5, 0.25), beta = r.step(0.8, 1.4, 0.05), erp = r.step(4.5, 6, 0.5);
      const req = rf + beta * erp;
      if (roe - req < 2) return null;
      const g = r.step(2, 5, 0.5);
      if (req - g < 3) return null;
      const ri1 = (roe - req) / 100 * B0;
      const V0 = B0 + ri1 / ((req - g) / 100);
      const P0 = Math.round(V0 * r.pick([0.82, 0.86, 0.9, 1.1, 1.15, 1.2]) * 2) / 2;
      if (P0 < B0 * 1.05) return null;
      const gimp = req - (roe - req) * B0 / (P0 - B0);
      if (gimp < 0.5 || gimp > req - 1) return null;
      const dps = r.step(0.2, 1.2, 0.1), pe = r.step(9, 18, 0.5), scen = r.pick(['nodiv', 'oci']);
      const ptxt = scen === 'nodiv'
        ? `${co} has not paid a dividend for six years and reinvests all its earnings. Its free cash flow has been negative over that period because of a large expansion programme, which management expects to continue for several more years.`
        : `${co} reports under IFRS and pays a regular dividend, ${n2(dps)} per share last year. Each year it records sizeable foreign-currency translation losses on its overseas subsidiaries directly in other comprehensive income, so these losses never pass through net income.`;
      const q4 = scen === 'nodiv'
        ? { stem: `Which statement about using a residual income model for ${co} is most accurate?`,
            options: [
              { text: 'Residual income suits the company, because it relies on neither dividends nor positive free cash flow', correct: true },
              { text: 'Residual income is unsuitable, because the model needs a dividend record to forecast growth', tag: 'misread', why: 'Residual income works from book value and earnings; the lack of dividends is a reason to use it, not to avoid it.' },
              { text: 'An FCFE model suits the company better, because free cash flow is the most direct measure of value', tag: 'formula', why: 'The case says free cash flow has been negative for years and will stay so, which makes a free cash flow model hard to apply.' }],
            explain: 'With no dividends and negative free cash flow, dividend and cash flow models are hard to use. Residual income starts from book value and earnings, so it still works.', difficulty: 2 }
        : { stem: `Which statement about using a residual income model for ${co} is most accurate?`,
            options: [
              { text: 'Residual income can be used, but earnings or book value should first be adjusted because the clean surplus relation does not hold', correct: true },
              { text: 'Residual income needs no adjustment, because book value already includes every item taken to equity', tag: 'formula', why: 'Book value includes the losses, but net income does not, so ROE and residual income are overstated unless adjusted.' },
              { text: 'Residual income cannot be used, because the company pays a dividend', tag: 'misread', why: 'Paying dividends does not rule out residual income; the issue in the case is the losses that bypass net income.' }],
            explain: 'Clean surplus means book value changes only by earnings less dividends. Losses taken straight to OCI break that link, so earnings overstate the return to owners until adjusted.', difficulty: 2 };
      return {
        inputs: { B0, roe, rf, beta, erp, g, P0 },
        title: `Residual income valuation (${co})`,
        vignette: [
          `${a.full} of ${firm} is valuing ${co} with a residual income model. ${a.l} forecasts a return on equity of ${roe}% on beginning book value for next year and expects residual income to grow at a constant ${g}% a year after that, indefinitely. The required return on equity comes from the CAPM.`,
          { table: { head: ['Item', 'Value'], rows: [
            ['Book value per share, start of year', n2(B0)], ['Forecast ROE (on beginning book value)', pc(roe)],
            ['Risk-free rate', p2(rf)], ['Equity risk premium', p2(erp)], ['Beta', n2(beta)],
            ['Long-term growth in residual income', pc(g)], ['Current share price', n2(P0)], ['Trailing P/E', F.x(pe, 1)]] } },
          ptxt,
          `${a.l} wants to compare the model’s value with the market price and to see what growth the price implies, holding the ROE forecast and required return fixed.`
        ],
        questions: [
          { stem: `${poss(co)} residual income per share for next year is closest to:`, answer: ri1, fmt: n3, difficulty: 2,
            distractors: [
              { value: (roe - rf) / 100 * B0, tag: 'input', why: `This charges equity at the risk-free rate. The equity charge uses the CAPM required return of ${p2(req)}.` },
              { value: roe / 100 * B0 - req / 100 * P0, tag: 'misread', why: 'This charges the required return on the market price. The equity charge is on beginning book value.' }],
            explain: `Required return = ${p2(rf)} + ${n2(beta)} × ${p2(erp)} = ${p2(req)}. Residual income = (ROE − r) × B0 = (${pc(roe)} − ${p2(req)}) × ${n2(B0)} = ${n3(ri1)}.` },
          { stem: 'Using a single-stage residual income model, the intrinsic value per share is closest to:', answer: V0, fmt: n2, difficulty: 2,
            distractors: [
              { value: ri1 / ((req - g) / 100), tag: 'formula', why: 'This leaves out current book value. Value = book value now + present value of future residual income.' },
              { value: B0 + ri1 / (req / 100), tag: 'misread', why: `This treats residual income as flat. The case says it grows at ${g}% a year, so divide by (r − g).` }],
            explain: `V0 = B0 + RI ÷ (r − g) = ${n2(B0)} + ${n3(ri1)} ÷ (${p2(req)} − ${p2(g)}) = ${n2(V0)}.` },
          { stem: `Holding the ROE forecast and required return fixed, the market price of ${n2(P0)} implies a constant growth rate in residual income closest to:`, answer: gimp, fmt: p2, difficulty: 3,
            distractors: [
              { value: req - (roe - req) * B0 / P0, tag: 'formula', why: 'This divides by the price. The premium over book, P0 − B0, is what must equal RI ÷ (r − g).' },
              { value: req + (roe - req) * B0 / (P0 - B0), tag: 'sign', why: 'Growth must be below the required return: g = r − (ROE − r) × B0 ÷ (P0 − B0).' }],
            explain: `Set ${n2(P0)} = ${n2(B0)} + ${n3(ri1)} ÷ (r − g). Then r − g = ${n3(ri1)} ÷ ${n2(P0 - B0)} = ${p2((roe - req) * B0 / (P0 - B0))}, so g = ${p2(req)} − ${p2((roe - req) * B0 / (P0 - B0))} = ${p2(gimp)}.` },
          q4
        ],
        cr: [] };
    } });

  /* ======================= 3. Interest rate swap: pricing and valuing mid-life ======================= */
  QB.setFamily({ id: 'l2s-swap', level: 2, subject: 'derivatives', topic: 'l2-valuing-forwards-swaps', difficulty: 3, count: 12, kind: 'item',
    make(r) {
      const a = r.pick(PEOPLE), firm = r.pick(FIRMS);
      const cl = r.pick(['Nilgiri Textiles', 'Arcturus Shipping', 'Pallava Hospitals', 'Fenwick Utilities', 'Corvina Logistics', 'Sitara Hotels']);
      const cur = r.pick(['USD', 'EUR', 'GBP']), N = r.pick([25, 40, 50, 75, 100]) * 1e6;
      const z1 = r.step(1.5, 4, 0.25), z2 = +(z1 + r.step(0.25, 1, 0.05)).toFixed(2), z3 = +(z2 + r.step(0.25, 1, 0.05)).toFixed(2);
      const d1 = 1 / (1 + z1 / 100), d2 = 1 / Math.pow(1 + z2 / 100, 2), d3 = 1 / Math.pow(1 + z3 / 100, 3);
      const s0 = (1 - d3) / (d1 + d2 + d3) * 100;
      const side = r.pick(['pay', 'receive']), dir = r.bool() ? 1 : -1;
      const base = Math.round(s0 * 4) / 4;
      const z1n = +(base + dir * r.step(0.5, 1.5, 0.25) - r.step(0.1, 0.5, 0.05)).toFixed(2);
      const z2n = +(z1n + r.step(0.1, 0.6, 0.05)).toFixed(2);
      if (z1n < 0.25) return null;
      const e1 = 1 / (1 + z1n / 100), e2 = 1 / Math.pow(1 + z2n / 100, 2);
      const sNew = (1 - e2) / (e1 + e2) * 100;
      if (dir * (sNew - s0) < 0.3) return null;
      const vPay = (sNew - s0) / 100 * (e1 + e2) * N;
      const sg = side === 'pay' ? 1 : -1, v = sg * vPay;
      const which = r.pick(['1y1y', '2y1y']);
      const fwd = which === '1y1y' ? (d1 / d2 - 1) * 100 : (d2 / d3 - 1) * 100;
      const fwdNaive = which === '1y1y' ? ((1 + z2 / 100) / (1 + z1 / 100) - 1) * 100 : ((1 + z3 / 100) / (1 + z2 / 100) - 1) * 100;
      const zSpot = which === '1y1y' ? z2 : z3;
      const why = side === 'pay' ? 'to hedge a floating-rate bank loan' : 'to turn part of its fixed-rate bonds into floating-rate debt';
      const recv = side === 'pay' ? 'receiving' : 'paying', same = side === 'pay' ? 'paying' : 'receiving';
      return {
        inputs: { z1, z2, z3, z1n, z2n, N, side, which },
        title: `Interest rate swap for ${cl}`,
        vignette: [
          `${a.full}, a derivatives specialist at ${firm}, is arranging a 3-year interest rate swap for ${cl} with a notional principal of ${cur} ${n0(N)}. ${cl} will ${side === 'pay' ? 'pay fixed and receive floating' : 'receive fixed and pay floating'}, ${why}. Payments are annual; each floating rate is set at the start of a year and paid at its end. The swap is priced so that it has zero value at inception.`,
          { table: { head: ['Maturity', 'Spot rate today'], rows: [['1 year', p2(z1)], ['2 years', p2(z2)], ['3 years', p2(z3)]] } },
          `${poss(cl)} treasurer expects rates to ${dir > 0 ? 'rise' : 'fall'} over the coming year, and ${poss(firm)} credit desk has set a counterparty limit for ${cl} of ${cur} ${n0(N * r.pick([0.1, 0.15, 0.2]))}, which ${a.l} notes is well above the swap’s likely exposure.`,
          `One year later, just after the first payments have been exchanged, ${a.l} revalues the swap using the new spot curve below.`,
          { table: { head: ['Maturity', 'Spot rate one year later'], rows: [['1 year', p2(z1n)], ['2 years', p2(z2n)]] } }
        ],
        questions: [
          { stem: 'The fixed rate on the swap at inception is closest to:', answer: s0, fmt: p3, difficulty: 2,
            distractors: [
              { value: (z1 + z2 + z3) / 3, tag: 'formula', why: 'Averaging spot rates does not give the swap rate. The fixed rate must make the fixed leg, priced with each date’s discount factor, worth par.' },
              { value: (1 - d3) / (d1 + d2) * 100, tag: 'input', why: 'This leaves the year-3 discount factor out of the sum. The fixed rate is paid on all three dates.' }],
            explain: `Discount factors: 1 ÷ ${n4(1 + z1 / 100)} = ${n4(d1)}, 1 ÷ ${n4(1 + z2 / 100)}² = ${n4(d2)}, 1 ÷ ${n4(1 + z3 / 100)}³ = ${n4(d3)}. Fixed rate = (1 − ${n4(d3)}) ÷ (${n4(d1)} + ${n4(d2)} + ${n4(d3)}) = ${p3(s0)}.` },
          { stem: which === '1y1y'
              ? 'The implied one-year rate one year from now (1y1y), which sets the expected floating payment for year 2, is closest to:'
              : 'The implied one-year rate two years from now (2y1y), which sets the expected floating payment for year 3, is closest to:',
            answer: fwd, fmt: p3, difficulty: 2,
            distractors: [
              { value: fwdNaive, tag: 'formula', why: 'This divides (1 + longer spot rate) by (1 + shorter spot rate) without raising each to its number of years.' },
              { value: zSpot, tag: 'misread', why: `That is the ${which === '1y1y' ? '2-year' : '3-year'} spot rate, not the forward rate for a single later year.` }],
            explain: which === '1y1y'
              ? `1y1y = (1 + ${p2(z2)})² ÷ (1 + ${p2(z1)}) − 1 = ${p3(fwd)}.`
              : `2y1y = (1 + ${p2(z3)})³ ÷ (1 + ${p2(z2)})² − 1 = ${p3(fwd)}.` },
          { stem: `The value of the swap to ${cl} one year after inception is closest to:`, answer: v, fmt: n0, difficulty: 3,
            distractors: [
              { value: -v, tag: 'sign', why: `This is the value to the other side. ${cl} ${side === 'pay' ? 'pays' : 'receives'} fixed.` },
              { value: sg * (sNew - s0) / 100 * 2 * N, tag: 'formula', why: 'This multiplies the rate difference by the two remaining payments without discounting them.' }],
            explain: `New 2-year swap rate = (1 − ${n4(e2)}) ÷ (${n4(e1)} + ${n4(e2)}) = ${p3(sNew)}. Value to the fixed payer = (${p3(sNew)} − ${p3(s0)}) × (${n4(e1)} + ${n4(e2)}) × ${n0(N)} = ${n0(vPay)}. ${cl} ${side === 'pay' ? 'pays' : 'receives'} fixed, so its value is ${n0(v)}.` },
          { stem: `${a.l} wants to remove the swap’s exposure to further rate changes for ${cl} one year after inception. Which action is most appropriate?`,
            options: [
              { text: `Enter a new 2-year swap ${recv} fixed at the current 2-year swap rate of ${p3(sNew)}`, correct: true },
              { text: `Enter a new 2-year swap ${same} fixed at the current 2-year swap rate of ${p3(sNew)}`, tag: 'sign', why: `${cl} already ${side === 'pay' ? 'pays' : 'receives'} fixed; doing the same again doubles the exposure instead of offsetting it.` },
              { text: `Enter a new 3-year swap ${recv} fixed at the original rate of ${p3(s0)}`, tag: 'misread', why: 'Only two years remain, and new swaps are priced at today’s 2-year rate, not the original fixed rate.' }],
            explain: `${cl} ${side === 'pay' ? 'pays' : 'receives'} fixed, so the offset must ${side === 'pay' ? 'receive' : 'pay'} fixed for the remaining two years at today’s rate of ${p3(sNew)}. That locks in the ${v > 0 ? 'gain' : 'loss'} of about ${cur} ${n0(Math.abs(v))}.`, difficulty: 2 }
        ],
        cr: [] };
    } });

  /* ======================= 4. Credit valuation adjustment and CDS ======================= */
  QB.setFamily({ id: 'l2s-credit', level: 2, subject: 'fixed-income', topic: 'l2-credit-cds', difficulty: 3, count: 12, kind: 'item',
    make(r) {
      const a = r.pick(PEOPLE), firm = r.pick(FIRMS);
      const iss = r.pick(['Vantara Steel', 'Orinoco Paper', 'Mahanadi Power', 'Greystone Retail', 'Saranga Airways', 'Belmont Chemicals', 'Kosala Realty']);
      const c = r.step(3, 7, 0.5), rf = r.step(2, 4.5, 0.25), h = r.step(1, 3.5, 0.25), R = r.pick([30, 35, 40, 45, 55, 60]);
      const df = t => Math.pow(1 + rf / 100, -t);
      const E3 = 100 + c, E2 = c + E3 / (1 + rf / 100), E1 = c + E2 / (1 + rf / 100);
      const hh = h / 100, lgdR = 1 - R / 100;
      const pod = [hh, hh * (1 - hh), hh * (1 - hh) * (1 - hh)], E = [E1, E2, E3];
      const el = E.map((x, k) => x * lgdR * pod[k]);
      const el3 = el[2];
      const cva = el.reduce((s, x, k) => s + x * df(k + 1), 0);
      const cvaUndisc = el.reduce((s, x) => s + x, 0);
      const cvaFlat = E.reduce((s, x, k) => s + x * lgdR * hh * df(k + 1), 0);
      const C = r.pick([100, 500]), S = C === 100 ? r.int(14, 60) * 5 : r.int(70, 140) * 5;
      if (Math.abs(S - C) < 40) return null;
      const D = r.step(4, 4.6, 0.05);
      const up = (S - C) / 100 * D;
      const notional = r.pick([10, 20, 25, 50]) * 1e6, side = r.pick(['buyer', 'seller']), widen = r.bool(), mv = r.int(4, 16) * 5;
      const rating = r.pick(['BB+', 'BBB−', 'BB']), gain = (side === 'buyer') === widen;
      const right = {
        'buyer,true': 'A gain: the protection it bought is worth more now that the spread has widened',
        'buyer,false': 'A loss: the protection it bought is worth less now that the spread has narrowed',
        'seller,true': 'A loss: the protection it sold is worth more to the buyer now that the spread has widened',
        'seller,false': 'A gain: the protection it sold is worth less to the buyer now that the spread has narrowed' }[side + ',' + widen];
      const wrong = {
        'buyer,true': 'A loss: a wider spread means it must pay a higher premium on the contract',
        'buyer,false': 'A gain: a narrower spread cuts the premium it pays on the contract',
        'seller,true': 'A gain: a wider spread means it now earns a higher premium on the contract',
        'seller,false': 'A loss: a narrower spread cuts the premium it earns on the contract' }[side + ',' + widen];
      return {
        inputs: { c, rf, h, R, S, C, D },
        title: `Credit risk and CDS (${iss})`,
        vignette: [
          `${a.full} manages credit risk at ${firm}. The firm’s fund holds a 3-year bond issued by ${iss}, with a face value of 100 and an annual coupon of ${c}%. Government bond yields are flat at ${rf}% for all maturities. ${a.l} assumes a constant hazard rate of ${h}% a year (the probability of default in a year, given no earlier default) and a recovery rate of ${R}% of exposure. ${iss} is rated ${rating}, and its bonds trade with a bid–ask spread of about 0.4 points.`,
          { table: { head: ['Year', 'Exposure at default (per 100 face)'], rows: [['1', n4(E1)], ['2', n4(E2)], ['3', n4(E3)]] } },
          `Exposure is the value, at that date, of the bond’s remaining cash flows at the risk-free rate, including the coupon then due. Default is assumed to occur only on coupon dates.`,
          `The fund is also ${side === 'buyer' ? 'buying' : 'selling'} 5-year CDS protection on ${iss} with a notional of ${n0(notional)}. The contract pays a standard coupon of ${C} bps a year; the current CDS spread is ${S} bps and the contract’s effective duration is ${n2(D)}. A month later, ${iss} ${widen ? 'issues a profit warning and its CDS spread widens' : 'wins a large long-term contract and its CDS spread narrows'} by ${mv} bps.`
        ],
        questions: [
          { stem: 'The expected loss on the bond in year 3 is closest to:', answer: el3, fmt: n3, difficulty: 2,
            distractors: [
              { value: E3 * lgdR * hh, tag: 'formula', why: 'This uses the hazard rate as the probability of default in year 3. Multiply by the chance of surviving years 1 and 2, (1 − h)².' },
              { value: E3 * (R / 100) * pod[2], tag: 'misread', why: 'This uses the recovery rate as the loss rate. Loss given default = exposure × (1 − recovery rate).' }],
            explain: `Probability of default in year 3 = ${pc(h)} × (1 − ${pc(h)})² = ${F.pct(pod[2] * 100, 4)}. Loss given default = ${n2(E3)} × (1 − ${R}%) = ${n3(E3 * lgdR)}. Expected loss = ${n3(E3 * lgdR)} × ${F.n(pod[2], 6)} = ${n3(el3)}.` },
          { stem: 'The credit valuation adjustment (CVA) for the bond is closest to:', answer: cva, fmt: n3, difficulty: 3,
            distractors: [
              { value: cvaUndisc, tag: 'formula', why: 'This adds the expected losses without discounting them at the risk-free rate.' },
              { value: cvaFlat, tag: 'input', why: 'This uses the hazard rate as the probability of default in every year. Later years need the probability of surviving to that year.' }],
            explain: `Expected losses are ${el.map(n3).join(', ')} for years 1 to 3 (exposure × ${100 - R}% × probability of default that year). Discounting at ${rf}% and adding gives CVA = ${n3(cva)}.` },
          { stem: 'The upfront payment made by the protection buyer, as a percentage of notional, is closest to (a negative value means the buyer receives it):', answer: up, fmt: p2, difficulty: 2,
            distractors: [
              { value: -up, tag: 'sign', why: `The buyer pays upfront when the CDS spread is above the coupon, because the coupon alone is ${S > C ? 'too little' : 'too much'} for the risk.` },
              { value: (S - C) / 100, tag: 'formula', why: 'This is one year’s spread difference. The upfront payment covers the whole life, so multiply by the duration.' }],
            explain: `Upfront ≈ (CDS spread − coupon) × duration = (${S} − ${C}) bps × ${n2(D)} = ${p2(up)} of notional. ${S > C ? 'The protection buyer pays it.' : 'The protection buyer receives it.'}` },
          { stem: `After the spread ${widen ? 'widens' : 'narrows'}, the fund’s CDS position shows:`,
            options: [
              { text: right, correct: true },
              { text: wrong, tag: 'sign', why: 'The premium on an existing contract is fixed at the standard coupon. What changes is the value of the protection: it rises when spreads widen and falls when they narrow.' },
              { text: 'No gain or loss, because a CDS pays out only if a credit event occurs', tag: 'formula', why: 'A CDS is marked to market. When spreads move, the value of protection changes even without a default.' }],
            explain: `The fund ${side === 'buyer' ? 'bought' : 'sold'} protection. A ${widen ? 'wider' : 'narrower'} spread makes protection ${widen ? 'more' : 'less'} valuable, which is a ${gain ? 'gain' : 'loss'} for the fund, roughly ${mv} bps × ${n2(D)} × notional.`, difficulty: 2 }
        ],
        cr: [] };
    } });

  /* ======================= 5. Multiple regression: ANOVA, tests and problems ======================= */
  const CHI5 = { 2: 5.991, 3: 7.815, 4: 9.488 };
  QB.setFamily({ id: 'l2s-regress', level: 2, subject: 'quant', topic: 'l2-regression', difficulty: 3, count: 12, kind: 'item',
    make(r) {
      const a = r.pick(PEOPLE), firm = r.pick(FIRMS);
      const n = r.int(48, 84), k = r.int(2, 4), sst = r.int(200, 900), r2t = r.step(0.35, 0.8, 0.01);
      const ssr = Math.round(sst * r2t * 10) / 10, sse = +(sst - ssr).toFixed(1);
      const R2 = ssr / (ssr + sse), dfe = n - k - 1;
      const adj = 1 - (n - 1) / dfe * (1 - R2);
      const ctx = r.pick(['fund', 'yield']);
      const fund = r.pick(['Monsoon Opportunities', 'Granite Value', 'Lotus Small-Cap', 'Aurora Dividend']);
      const vars = ctx === 'fund'
        ? ['Market excess return', 'Size factor (small minus big)', 'Value factor (high minus low)', 'Momentum factor']
        : ['Change in policy rate', 'Change in expected inflation', 'Change in US 10-year yield', 'Change in fiscal deficit (% of GDP)'];
      const b = r.step(0.6, 1.5, 0.01), se = r.step(0.04, 0.18, 0.01);
      if (Math.abs(b - 1) < 0.05) return null;
      const t = (b - 1) / se;
      if (Math.abs(t) < 0.5) return null;
      const rows = [['Intercept', n3(r.step(-0.4, 0.4, 0.01)), n3(r.step(0.1, 0.3, 0.01))], [vars[0], n2(b), n2(se)]];
      for (let j = 1; j < k; j++) rows.push([vars[j], n2(r.step(-0.6, 0.6, 0.01)), n2(r.step(0.05, 0.25, 0.01))]);
      const q2 = r.pick(['F', 'SEE']);
      const Fst = (ssr / k) / (sse / dfe), see = Math.sqrt(sse / dfe);
      const scen = r.pick(['multi', 'hetero', 'serial']);
      const vifHi = [r.step(10.5, 16, 0.1), r.step(10.5, 16, 0.1)];
      const bp = scen === 'hetero' ? r.step(CHI5[k] + 2, CHI5[k] + 8, 0.01) : r.step(0.5, CHI5[k] - 2, 0.01);
      const bg = scen === 'serial' ? r.step(6, 14, 0.1) : r.step(0.2, 2.5, 0.1);
      const vifTxt = scen === 'multi'
        ? `The variance inflation factors for ${vars[0].toLowerCase()} and ${vars[1].toLowerCase()} are ${n1(vifHi[0])} and ${n1(vifHi[1])}${k > 2 ? '; the others are below 2' : ''}.`
        : `All variance inflation factors are below ${n1(r.step(1.6, 2.4, 0.1))}.`;
      const ctxTxt = ctx === 'fund'
        ? `${a.full}, a quantitative analyst at ${firm}, regresses the monthly excess returns of the ${fund} fund on ${k} factors over the last ${n} months. ${a.l} wants to know whether the fund moves one-for-one with the market, that is, whether the coefficient on market excess return differs from 1.`
        : `${a.full}, an economist at ${firm}, regresses monthly changes in an emerging economy’s 10-year government bond yield on ${k} explanatory variables over the last ${n} months. ${a.l} wants to know whether changes in the policy rate pass through fully, that is, whether the coefficient on the policy rate change differs from 1.`;
      const opts = {
        multi: 'Multicollinearity: the coefficients are unbiased but their standard errors are inflated, so drop or combine the highly correlated variables',
        hetero: 'Conditional heteroskedasticity: the standard errors are unreliable, so re-estimate them with robust (White-corrected) standard errors',
        serial: 'Serial correlation: the standard errors are too small, so use serial-correlation-consistent (Newey–West) standard errors' };
      const whyNot = {
        multi: 'The variance inflation factors are all low, so multicollinearity is not the problem here.',
        hetero: `The Breusch–Pagan statistic of ${n2(bp)} is below the critical value of ${n3(CHI5[k])}, so there is no evidence of conditional heteroskedasticity.`,
        serial: `The Breusch–Godfrey statistic of ${n1(bg)} is below the critical value of 4.00, so there is no evidence of serial correlation.` };
      const others = ['multi', 'hetero', 'serial'].filter(s => s !== scen);
      const finding = { multi: `two variance inflation factors are above 10 (${n1(vifHi[0])} and ${n1(vifHi[1])})`,
        hetero: `the Breusch–Pagan statistic of ${n2(bp)} is above the critical value of ${n3(CHI5[k])}`,
        serial: `the Breusch–Godfrey statistic of ${n1(bg)} is above the critical value of 4.00` }[scen];
      return {
        inputs: { n, k, ssr, sse, b, se, q2 },
        title: ctx === 'fund' ? `Factor regression (${fund} fund)` : 'Bond yield regression',
        vignette: [
          ctxTxt,
          { table: { head: ['Variable', 'Coefficient', 'Standard error'], rows } },
          { table: { head: ['Source', 'Degrees of freedom', 'Sum of squares'], rows: [['Regression', String(k), n1(ssr)], ['Residual', String(dfe), n1(sse)], ['Total', String(n - 1), n1(ssr + sse)]] } },
          `${a.l} also runs three diagnostic checks. ${vifTxt} A Breusch–Pagan test gives a statistic of ${n2(bp)}, against a 5% critical value of ${n3(CHI5[k])}. A Breusch–Godfrey test for first-order serial correlation gives a statistic of ${n1(bg)}, against a 5% critical value of 4.00. ${a.l} uses a critical t-value of 2.00 for all coefficient tests.`
        ],
        questions: [
          { stem: 'The adjusted R² of the regression is closest to:', answer: adj, fmt: n3, difficulty: 2,
            distractors: [
              { value: R2, tag: 'formula', why: 'This is the unadjusted R², SSR ÷ SST. Adjusted R² penalises each extra variable.' },
              { value: 1 - (n - 1) / (n - k) * (1 - R2), tag: 'formula', why: `This uses n − k = ${n - k} for the residual degrees of freedom. It is n − k − 1 = ${dfe}.` }],
            explain: `R² = ${n1(ssr)} ÷ ${n1(ssr + sse)} = ${F.n(R2, 4)}. Adjusted R² = 1 − [(${n} − 1) ÷ (${n} − ${k} − 1)] × (1 − ${F.n(R2, 4)}) = ${n3(adj)}.` },
          q2 === 'F'
            ? { stem: 'The F-statistic for the test that all slope coefficients are zero is closest to:', answer: Fst, fmt: n2, difficulty: 2,
                distractors: [
                  { value: ssr / sse, tag: 'formula', why: 'This divides the sums of squares without first dividing each by its degrees of freedom.' },
                  { value: (ssr / dfe) / (sse / k), tag: 'input', why: 'This swaps the degrees of freedom. The regression has k, the residual has n − k − 1.' }],
                explain: `F = (SSR ÷ k) ÷ (SSE ÷ (n − k − 1)) = (${n1(ssr)} ÷ ${k}) ÷ (${n1(sse)} ÷ ${dfe}) = ${n2(ssr / k)} ÷ ${n3(sse / dfe)} = ${n2(Fst)}.` }
            : { stem: 'The standard error of estimate (SEE) of the regression is closest to:', answer: see, fmt: n3, difficulty: 2,
                distractors: [
                  { value: sse / dfe, tag: 'formula', why: 'This is the mean squared error. The standard error of estimate is its square root.' },
                  { value: Math.sqrt(sse / n), tag: 'input', why: `This divides by n. Divide by the residual degrees of freedom, n − k − 1 = ${dfe}.` }],
                explain: `SEE = √(SSE ÷ (n − k − 1)) = √(${n1(sse)} ÷ ${dfe}) = √${n3(sse / dfe)} = ${n3(see)}.` },
          { stem: `The t-statistic for ${poss(a.l)} test of whether the coefficient on ${vars[0].toLowerCase()} differs from 1 is closest to:`, answer: t, fmt: n2, difficulty: 2,
            distractors: [
              { value: b / se, tag: 'misread', why: 'This tests the coefficient against zero. The hypothesis in the case is a coefficient of 1.' },
              { value: (1 - b) / se, tag: 'sign', why: 'This subtracts the estimate from the hypothesised value. t = (estimate − hypothesised value) ÷ standard error.' }],
            explain: `t = (${n2(b)} − 1) ÷ ${n2(se)} = ${n2(t)}. ${Math.abs(t) > 2 ? 'Its size is above 2.00, so the coefficient differs significantly from 1.' : 'Its size is below 2.00, so the test cannot reject a coefficient of 1.'}` },
          { stem: `Based on ${poss(a.l)} diagnostic checks, which conclusion is most accurate?`,
            options: [
              { text: opts[scen], correct: true },
              { text: opts[others[0]], tag: 'misread', why: whyNot[others[0]] },
              { text: opts[others[1]], tag: 'misread', why: whyNot[others[1]] }],
            explain: `Only one check fails: ${finding}. ${scen === 'multi' ? 'Highly correlated variables inflate standard errors without biasing the coefficients.' : scen === 'hetero' ? 'Robust standard errors fix the inference without changing the coefficients.' : 'Newey–West standard errors correct the understated standard errors.'}`, difficulty: 2 }
        ],
        cr: [] };
    } });

  /* ======================= 6. Exchange rate parity and the carry trade ======================= */
  const PAIRS = [
    { p: 'INR', b: 'USD', pn: 'rupees', bn: 'US dollar', lo: 80, hi: 88, d: 2, ip: [6, 7.5], ib: [3.5, 4.75] },
    { p: 'MXN', b: 'USD', pn: 'Mexican pesos', bn: 'US dollar', lo: 16.5, hi: 20, d: 4, ip: [8, 10.5], ib: [3.5, 4.75] },
    { p: 'INR', b: 'EUR', pn: 'rupees', bn: 'euro', lo: 88, hi: 96, d: 2, ip: [6, 7.5], ib: [2, 3.25] },
    { p: 'ZAR', b: 'GBP', pn: 'rand', bn: 'pound', lo: 22, hi: 25, d: 4, ip: [7, 9], ib: [3.5, 4.75] },
    { p: 'BRL', b: 'USD', pn: 'reais', bn: 'US dollar', lo: 5, hi: 6, d: 4, ip: [9, 12], ib: [3.5, 4.75] }];
  QB.setFamily({ id: 'l2s-parity', level: 2, subject: 'economics', topic: 'l2-parity-conditions', difficulty: 3, count: 12, kind: 'item',
    make(r) {
      const a = r.pick(PEOPLE), firm = r.pick(FIRMS), P = r.pick(PAIRS);
      const fund = r.pick(['Halcyon Macro Fund', 'Ridgeback Global', 'Banyan Currency Partners', 'Westerly Macro']);
      const S0 = r.step(P.lo, P.hi, Math.pow(10, -P.d)), ip = r.step(P.ip[0], P.ip[1], 0.25), ib = r.step(P.ib[0], P.ib[1], 0.25);
      if (ip - ib < 2) return null;
      const days = r.pick([90, 180, 270]), fr = days / 360;
      const fwd = S0 * (1 + ip / 100 * fr) / (1 + ib / 100 * fr);
      const E = S0 * (1 + ip / 100) / (1 + ib / 100);
      const outcome = r.pick(['gain', 'loss']), diff = ip - ib;
      const rnd = v => +v.toFixed(P.d);
      let S1;
      if (outcome === 'gain') S1 = r.bool() || diff < 2.5 ? rnd(S0 * (1 - r.step(1, 4, 0.5) / 100)) : rnd(S0 * (1 + r.step(1, diff - 1.25, 0.25) / 100));
      else S1 = rnd(E * (1 + r.step(1.5, 5, 0.5) / 100));
      if (Math.abs(E / S1 - 1) < 0.01 || Math.abs(S1 / S0 - 1) < 0.008) return null;
      const ret = (S0 * (1 + ip / 100) / S1 - (1 + ib / 100)) * 100;
      if (Math.abs(ret) < 1 || (ret > 0) !== (outcome === 'gain')) return null;
      const fs = v => F.n(v, P.d), f4 = n4;
      const better = `The trade made money because the ${P.pn} did better than uncovered interest parity predicted: the spot rate ended at ${fs(S1)}, below the parity forecast of ${f4(E)}`;
      const worse = `The trade lost money because the ${P.pn} weakened by more than uncovered interest parity predicted: the spot rate ended at ${fs(S1)}, above the parity forecast of ${f4(E)}`;
      const betterShort = `The trade made money because the ${P.pn} did better than uncovered interest parity predicted`;
      const worseShort = `The trade lost money because the ${P.pn} weakened by more than uncovered interest parity predicted`;
      return {
        inputs: { S0, ip, ib, days, S1 },
        title: `Parity conditions and a carry trade (${P.p} and ${P.b})`,
        vignette: [
          `${a.full}, a currency strategist at ${firm}, is reviewing a trade that ${fund} put on exactly one year ago. At that time the spot rate was ${fs(S0)} ${P.pn} per ${P.bn}. One-year interest rates were ${p2(ip)} in ${P.p} and ${p2(ib)} in ${P.b}. Rates are annual and quoted on a 360-day basis, so a ${days}-day deposit earns the annual rate × ${days}/360, and a one-year deposit earns the full annual rate.`,
          { table: { head: ['Item', 'One year ago', 'Today'], rows: [
            [`Spot rate (${P.pn} per ${P.bn})`, fs(S0), fs(S1)], [`One-year ${P.p} interest rate`, p2(ip), '—'], [`One-year ${P.b} interest rate`, p2(ib), '—'],
            [`${P.p} inflation, past year`, '—', p2(+(ip - r.step(1, 2.5, 0.25)).toFixed(2))]] } },
          `${fund} borrowed ${P.b} for one year at the ${P.b} rate, converted the money into ${P.p} at the spot rate, and invested it for one year at the ${P.p} rate, leaving the currency position unhedged. The fund’s manager believed that high-yield currencies tend not to weaken as much as interest rate differences suggest.`,
          `${a.l} also wants to check what covered interest parity implied a year ago for a ${days}-day forward contract, which the fund considered as a hedge but did not use.`
        ],
        questions: [
          { stem: `One year ago, the ${days}-day forward rate (${P.pn} per ${P.bn}) implied by covered interest parity was closest to:`, answer: fwd, fmt: f4, difficulty: 2,
            distractors: [
              { value: S0 * (1 + ib / 100 * fr) / (1 + ip / 100 * fr), tag: 'formula', why: `This puts the ${P.b} rate on top. The price currency’s rate (${P.p}) goes in the numerator, so the ${P.bn} trades at a forward premium.` },
              { value: E, tag: 'misread', why: `This uses the full annual rates. For a ${days}-day contract, scale each rate by ${days}/360.` }],
            explain: `F = S × (1 + i${P.p} × ${days}/360) ÷ (1 + i${P.b} × ${days}/360) = ${fs(S0)} × ${F.n(1 + ip / 100 * fr, 6)} ÷ ${F.n(1 + ib / 100 * fr, 6)} = ${f4(fwd)}.` },
          { stem: `The return on the carry trade over the year, as a percentage of the ${P.b} amount borrowed, is closest to:`, answer: ret, fmt: p2, difficulty: 3,
            distractors: [
              { value: ip - ib, tag: 'formula', why: 'This is just the interest rate difference. It ignores the change in the exchange rate when converting back.' },
              { value: (S1 * (1 + ip / 100) / S0 - (1 + ib / 100)) * 100, tag: 'sign', why: `This converts the wrong way. ${P.p} is turned back into ${P.b} by dividing by the new spot rate of ${fs(S1)}.` }],
            explain: `Each 1 ${P.b} becomes ${fs(S0)} × (1 + ${p2(ip)}) = ${f4(S0 * (1 + ip / 100))} ${P.p}, worth ${f4(S0 * (1 + ip / 100))} ÷ ${fs(S1)} = ${f4(S0 * (1 + ip / 100) / S1)} ${P.b} today. Less the ${f4(1 + ib / 100)} owed, the return is ${p2(ret)}.` },
          { stem: `One year ago, the spot rate expected for today under uncovered interest parity was closest to:`, answer: E, fmt: f4, difficulty: 2,
            distractors: [
              { value: S0 * (1 + ib / 100) / (1 + ip / 100), tag: 'formula', why: `This puts the ${P.b} rate on top. Under uncovered parity the higher-yield ${P.p} is expected to weaken, so the number of ${P.pn} per ${P.bn} rises.` },
              { value: S0, tag: 'misread', why: 'This assumes the spot rate will not change. That is the carry trader’s bet, not what uncovered interest parity predicts.' }],
            explain: `Expected spot = ${fs(S0)} × (1 + ${p2(ip)}) ÷ (1 + ${p2(ib)}) = ${f4(E)}. The higher-yield currency is expected to weaken by the interest rate difference.` },
          { stem: 'Which statement best explains the result of the carry trade?',
            options: outcome === 'gain'
              ? [{ text: better, correct: true },
                 { text: worseShort, tag: 'sign', why: `The spot rate ended at ${fs(S1)}, below the parity forecast of ${f4(E)}, so the ${P.pn} did better than parity predicted.` },
                 { text: 'The trade earned about zero, because uncovered interest parity held over the year', tag: 'formula', why: `If uncovered parity had held, the spot rate would be ${f4(E)}; it ended at ${fs(S1)}, so parity did not hold.` }]
              : [{ text: worse, correct: true },
                 { text: betterShort, tag: 'sign', why: `The spot rate ended at ${fs(S1)}, above the parity forecast of ${f4(E)}, so the ${P.pn} weakened by more than parity predicted.` },
                 { text: 'The trade earned about zero, because uncovered interest parity held over the year', tag: 'formula', why: `If uncovered parity had held, the spot rate would be ${f4(E)}; it ended at ${fs(S1)}, so parity did not hold.` }],
            explain: `A carry trade gains when the high-yield currency weakens by less than uncovered parity predicts and loses when it weakens by more. Here the spot rate ended ${S1 < E ? 'below' : 'above'} the parity forecast of ${f4(E)}, so the return was ${p2(ret)}.`, difficulty: 2 }
        ],
        cr: [] };
    } });

  /* ======================= 7. Cost of capital: pure-play beta, country risk and WACC ======================= */
  QB.setFamily({ id: 'l2s-wacc', level: 2, subject: 'corporate', topic: 'l2-cost-of-capital', difficulty: 3, count: 12, kind: 'item',
    make(r) {
      const a = r.pick(PEOPLE);
      const ind = r.pick([
        { proj: 'solar-module factory', biz: 'solar modules', pure: 'Heliora Solar', div: 'Bharatvarsha Holdings' },
        { proj: 'cold-chain warehouse network', biz: 'cold-chain storage', pure: 'Frostlane Cold Chain', div: 'Meridale Group' },
        { proj: 'specialty chemicals plant', biz: 'specialty chemicals', pure: 'Chemora Specialty', div: 'Gangotri Industries' },
        { proj: 'data-centre campus', biz: 'data centres', pure: 'Nimbara Data Centres', div: 'Saraswal Enterprises' }]);
      const co = r.pick(['Aranya Infrastructure', 'Kovalam Ventures', 'Tamarind Industrial', 'Ellora Projects', 'Pemberton Emerging']);
      const bP = r.step(0.9, 1.6, 0.05), deP = r.step(0.2, 0.9, 0.05), tP = r.pick([21, 25, 28, 30]);
      const deT = r.step(0.3, 1, 0.05), tT = r.pick([25, 30]);
      if (Math.abs(deP - deT) < 0.15) return null;
      const bD = r.step(0.7, 1.3, 0.05), deD = +(deT + r.step(-0.05, 0.05, 0.05)).toFixed(2), tD = r.pick([25, 28, 30]);
      const share = r.pick(['a fifth', 'a sixth', 'about 15%']);
      const rf = r.step(3.5, 4.75, 0.25), erp = r.step(4.5, 6, 0.25), spr = r.step(1.5, 3.5, 0.25), sEq = r.int(20, 30), sB = r.int(10, 16);
      const rd = +(rf + spr + r.step(1, 3, 0.25)).toFixed(2);
      const unl = (be, de, t) => be / (1 + (1 - t / 100) * de);
      const bA = unl(bP, deP, tP), bE = bA * (1 + (1 - tT / 100) * deT);
      const bEdiv = unl(bD, deD, tD) * (1 + (1 - tT / 100) * deT);
      const bEnotax = bP / (1 + deP) * (1 + deT);
      if (tooClose(bE, bEdiv, 0.01) || tooClose(bE, bEnotax, 0.006)) return null;
      const crp = spr * sEq / sB;
      const re = rf + bE * erp + crp;
      const wd = deT / (1 + deT), we = 1 - wd;
      const wacc = wd * rd * (1 - tT / 100) + we * re;
      const order = r.bool();
      const compRows = [[ind.pure, `Only ${ind.biz}`, n2(bP), n2(deP), pc(tP)], [ind.div, `Many businesses; ${ind.biz} is ${share} of revenue`, n2(bD), n2(deD), pc(tD)]];
      return {
        inputs: { bP, deP, tP, deT, tT, rf, erp, spr, sEq, sB, rd },
        title: `Cost of capital for a new project (${co})`,
        vignette: [
          `${a.full}, the finance director of ${co}, is estimating the cost of capital for a ${ind.proj}. ${co} has no listed business like it, so ${a.l} looks at two listed comparables. The project will be financed at a debt-to-equity ratio of ${n2(deT)}, and the project’s tax rate is ${tT}%.`,
          { table: { head: ['Comparable', 'Business', 'Equity beta', 'Debt-to-equity', 'Tax rate'], rows: order ? compRows : [compRows[1], compRows[0]] } },
          `The project is in an emerging market. ${a.l} builds the cost of equity with the CAPM using a risk-free rate of ${p2(rf)} and an equity risk premium of ${p2(erp)}, then adds a country risk premium equal to the sovereign yield spread of ${p2(spr)} multiplied by the ratio of the local equity market’s volatility (${sEq}%) to the volatility of the sovereign bond (${sB}%). The pre-tax cost of debt for the project is ${p2(rd)}.`,
          `${poss(co)} existing businesses have an average beta of ${n2(r.step(0.7, 1.1, 0.05))}, and its board wants every project to clear a hurdle of at least ${r.int(11, 14)}%.`
        ],
        questions: [
          { stem: 'Which comparable should Patel use to estimate the project’s beta?'.replace('Patel', a.l),
            options: [
              { text: `${ind.pure}, because its business matches the project’s`, correct: true },
              { text: `${ind.div}, because its debt-to-equity ratio is closest to the project’s`, tag: 'misread', why: `Leverage can be adjusted by unlevering and relevering a beta; business risk cannot, and only ${share} of ${poss(ind.div)} revenue comes from ${ind.biz}.` },
              { text: 'Either one, because unlevering a beta removes the differences between the businesses', tag: 'formula', why: 'Unlevering removes financial risk only. The asset beta still reflects each company’s mix of businesses.' }],
            explain: `A pure-play comparable carries the project’s business risk. ${ind.pure} does only ${ind.biz}, and its different leverage is handled by unlevering and relevering.`, difficulty: 1 },
          { stem: 'The equity beta for the project is closest to:', answer: bE, fmt: n3, difficulty: 2,
            distractors: [
              { value: bEdiv, tag: 'misread', why: `This starts from ${poss(ind.div)} beta. Its beta mixes in businesses unrelated to the project.` },
              { value: bEnotax, tag: 'formula', why: 'This ignores taxes when unlevering and relevering. Use 1 + (1 − t) × D/E each time.' }],
            explain: `Asset beta = ${n2(bP)} ÷ [1 + (1 − ${tP}%) × ${n2(deP)}] = ${n3(bA)}. Project equity beta = ${n3(bA)} × [1 + (1 − ${tT}%) × ${n2(deT)}] = ${n3(bE)}.` },
          { stem: 'The project’s cost of equity is closest to:', answer: re, fmt: p2, difficulty: 3,
            distractors: [
              { value: rf + bE * erp + spr, tag: 'formula', why: 'This adds the sovereign yield spread as it is. The case scales it by the equity-to-bond volatility ratio.' },
              { value: rf + bA * erp + crp, tag: 'input', why: 'This uses the asset beta. The cost of equity needs the beta relevered at the project’s leverage.' }],
            explain: `Country risk premium = ${p2(spr)} × ${sEq} ÷ ${sB} = ${p2(crp)}. Cost of equity = ${p2(rf)} + ${n3(bE)} × ${p2(erp)} + ${p2(crp)} = ${p2(re)}.` },
          { stem: 'The project’s weighted average cost of capital is closest to:', answer: wacc, fmt: p2, difficulty: 3,
            distractors: [
              { value: wd * rd + we * re, tag: 'formula', why: 'This uses the pre-tax cost of debt. Interest is tax-deductible, so use rd × (1 − t).' },
              { value: Math.min(deT, 0.9) * rd * (1 - tT / 100) + (1 - Math.min(deT, 0.9)) * re, tag: 'misread', why: `This uses the debt-to-equity ratio as the weight of debt. The weight is D ÷ (D + E) = ${n2(deT)} ÷ ${n2(1 + deT)}.` }],
            explain: `Weight of debt = ${n2(deT)} ÷ ${n2(1 + deT)} = ${n3(wd)}. WACC = ${n3(wd)} × ${p2(rd)} × (1 − ${tT}%) + ${n3(we)} × ${p2(re)} = ${p2(wacc)}.` }
        ],
        cr: [] };
    } });

  /* ======================= 8. Defined benefit pensions under IFRS ======================= */
  QB.setFamily({ id: 'l2s-pension', level: 2, subject: 'fsa', topic: 'l2-pensions', difficulty: 3, count: 12, kind: 'item',
    make(r) {
      const a = r.pick(PEOPLE), firm = r.pick(FIRMS), u = r.pick(UNITS);
      const co = r.pick(['Rajputana Engineering', 'Ellison Freight', 'Velachery Auto Parts', 'Morland Chemicals', 'Coastal Steelworks', 'Brindavan Textiles']);
      const dbo0 = r.int(20, 60) * 100, pa0 = Math.round(dbo0 * r.step(0.8, 1.15, 0.01));
      const rate = r.step(3.5, 6, 0.25);
      const sc = Math.round(dbo0 * r.step(0.02, 0.04, 0.0025)), psc = r.bool() ? r.int(1, 5) * 10 : 0;
      const bp = Math.round(dbo0 * r.step(0.03, 0.06, 0.005)), alMag = Math.round(dbo0 * r.step(0.01, 0.05, 0.005));
      const loss = r.bool(), al = loss ? alMag : -alMag;
      const contrib = Math.round(dbo0 * r.step(0.02, 0.06, 0.005));
      const arPct = r.step(-4, 12, 0.5), ar = Math.round(pa0 * arPct / 100);
      const ic = rate / 100 * dbo0, ii = rate / 100 * pa0;
      if (Math.abs(ar - ii) < 0.01 * pa0) return null;
      const dbo1 = dbo0 + sc + psc + ic + al - bp;
      const pa1 = pa0 + ar + contrib - bp;
      const pl = sc + psc + rate / 100 * (dbo0 - pa0);
      if (pl < 0.01 * dbo0) return null;
      const fs1 = pa1 - dbo1, fs0 = pa0 - dbo0;
      if (Math.abs(fs1) < 0.02 * dbo1 || Math.abs(fs0) < 0.01 * dbo0 || tooClose(Math.abs(fs0), Math.abs(fs1), 0.02)) return null;
      const lab = v => v < 0 ? `A net pension liability of ${n2(-v)}` : `A net pension asset of ${n2(v)}`;
      const labFlip = v => v < 0 ? `A net pension asset of ${n2(-v)}` : `A net pension liability of ${n2(v)}`;
      const rows = [['Defined benefit obligation, start of year', n0(dbo0)], ['Plan assets at fair value, start of year', n0(pa0)],
        ['Discount rate', p2(rate)], ['Current service cost', n0(sc)]];
      if (psc) rows.push(['Past service cost (plan amendment during the year)', n0(psc)]);
      rows.push(['Benefits paid', n0(bp)], ['Employer contributions', n0(contrib)], ['Actual return on plan assets', n0(ar)],
        [`Actuarial ${loss ? 'loss' : 'gain'} on the obligation (change in assumptions)`, n0(alMag)],
        ['Expected rate of salary increases', p2(r.step(3, 6, 0.5))]);
      return {
        inputs: { dbo0, pa0, rate, sc, psc, bp, al, contrib, ar },
        title: `Defined benefit pension plan (${co})`,
        vignette: [
          `${a.full}, an analyst at ${firm}, is reviewing the defined benefit pension plan of ${co}, which reports under IFRS. The plan covers about ${n0(r.int(18, 60) * 100)} current and former employees; ${co} also runs a defined contribution plan for staff hired after ${r.int(2008, 2016)}. Amounts are in ${u.label}.`,
          { table: { head: ['Plan data for the year', 'Value'], rows } },
          `The actuarial ${loss ? 'loss arose because the discount rate fell' : 'gain arose because the discount rate rose'} at year-end after the interest cost for the year had been set using the opening rate shown. ${a.l} wants to roll the obligation and plan assets forward, measure the pension cost in profit or loss, and see what the balance sheet will show. No asset ceiling applies.`
        ],
        questions: [
          { stem: 'The defined benefit obligation at the end of the year is closest to:', answer: dbo1, fmt: n2, difficulty: 2,
            distractors: [
              { value: dbo0 + sc + psc + ic - al - bp, tag: 'sign', why: `An actuarial ${loss ? 'loss raises' : 'gain lowers'} the obligation, so it is ${loss ? 'added' : 'subtracted'}.` },
              { value: dbo0 + sc + psc + al - bp, tag: 'formula', why: `This leaves out interest cost, the discount rate × the opening obligation = ${n2(ic)}.` }],
            explain: `Closing obligation = ${n0(dbo0)} + service cost ${n0(sc)}${psc ? ' + past service cost ' + n0(psc) : ''} + interest ${n2(ic)} ${loss ? '+ actuarial loss ' : '− actuarial gain '}${n0(alMag)} − benefits ${n0(bp)} = ${n2(dbo1)}.` },
          { stem: 'The fair value of plan assets at the end of the year is closest to:', answer: pa1, fmt: n2, difficulty: 1,
            distractors: [
              { value: pa0 + ii + contrib - bp, tag: 'input', why: `This uses interest income at the discount rate (${n2(ii)}). The plan assets grow by the actual return of ${n0(ar)}.` },
              { value: pa0 + ar + contrib, tag: 'formula', why: 'Benefits are paid out of plan assets, so they reduce the assets.' }],
            explain: `Closing plan assets = ${n0(pa0)} ${ar < 0 ? '− ' + n0(-ar) : '+ ' + n0(ar)} actual return + ${n0(contrib)} contributions − ${n0(bp)} benefits = ${n2(pa1)}.` },
          { stem: `The pension cost ${co} reports in profit or loss for the year is closest to:`, answer: pl, fmt: n2, difficulty: 3,
            distractors: [
              { value: pl + al, tag: 'misread', why: 'This puts the actuarial change in profit or loss. Under IFRS remeasurements go to other comprehensive income.' },
              { value: sc + psc + ic - ar, tag: 'formula', why: 'This nets the actual return against interest cost. Under IFRS profit or loss uses interest income at the discount rate; the rest of the return goes to OCI.' }],
            explain: `IFRS profit or loss = service cost${psc ? ' (current + past)' : ''} + net interest = ${n0(sc + psc)} + ${p2(rate)} × (${n0(dbo0)} − ${n0(pa0)}) = ${n0(sc + psc)} ${rate / 100 * (dbo0 - pa0) < 0 ? '− ' + n2(-rate / 100 * (dbo0 - pa0)) : '+ ' + n2(rate / 100 * (dbo0 - pa0))} = ${n2(pl)}.` },
          { stem: `${poss(co)} year-end balance sheet will show:`,
            options: [
              { text: lab(fs1), correct: true },
              { text: labFlip(fs1), tag: 'sign', why: `Plan assets of ${n2(pa1)} ${fs1 < 0 ? 'fall short of' : 'exceed'} the obligation of ${n2(dbo1)}, so the plan is in ${fs1 < 0 ? 'deficit' : 'surplus'}.` },
              { text: lab(fs0), tag: 'misread', why: 'This uses the opening balances. The balance sheet shows the funded status at year-end.' }],
            explain: `Funded status = plan assets − obligation = ${n2(pa1)} − ${n2(dbo1)} = ${n2(fs1)}. A deficit is reported as a net liability and a surplus as a net asset.`, difficulty: 2 }
        ],
        cr: [] };
    } });

  /* ======================= 9. Equity method and goodwill ======================= */
  QB.setFamily({ id: 'l2s-interco', level: 2, subject: 'fsa', topic: 'l2-intercorporate', difficulty: 3, count: 12, kind: 'item',
    make(r) {
      const a = r.pick(PEOPLE), firm = r.pick(FIRMS), u = r.pick(UNITS);
      const acq = r.pick(['Indravati Holdings', 'Ashdown Group', 'Mahagiri Industries', 'Calder & Finch', 'Tulsi Consumer']);
      const asc = r.pick(['Sona Glassworks', 'Riverbend Plastics', 'Kalinga Foods', 'Wexford Instruments']);
      const sub = r.pick(['Pemberton Snacks', 'Nalanda Pharma', 'Ostrander Tools', 'Chandni Apparel']);
      const s = r.pick([20, 25, 30, 35, 40]), BV = r.int(20, 60) * 100, ex = r.int(4, 20) * 100, L = r.pick([5, 8, 10]);
      const P = s / 100 * (BV + ex) + r.int(0, 10) * 10;
      const NI = Math.round(BV * r.step(0.08, 0.18, 0.01)), Div = Math.round(NI * r.step(0.2, 0.6, 0.05));
      if (ex / L > 0.4 * NI) return null;
      const ei = s / 100 * NI - s / 100 * ex / L;
      if (tooClose(ei, s / 100 * Div, 0.02)) return null;
      const bal = P + ei - s / 100 * Div;
      const q = r.pick([60, 70, 75, 80, 90]), N = r.int(10, 50), X = r.int(20, 80);
      const C = q / 100 * N * X, total = N * X;
      const FVNA = Math.round(total * r.step(0.6, 0.85, 0.01)), BVNA = Math.round(FVNA * r.step(0.7, 0.9, 0.01));
      const fw = r.pick(['IFRS', 'US GAAP']), method = fw === 'US GAAP' ? 'full' : r.pick(['full', 'partial']);
      const gwFull = total - FVNA, gwPart = C - q / 100 * FVNA;
      const gw = method === 'full' ? gwFull : gwPart;
      const gwBV = method === 'full' ? total - BVNA : C - q / 100 * BVNA;
      const methTxt = fw === 'US GAAP'
        ? `${acq} reports under US GAAP.`
        : `${acq} reports under IFRS and has chosen to measure the non-controlling interest ${method === 'full' ? 'at fair value (the full goodwill method)' : 'at its share of the fair value of identifiable net assets (the partial goodwill method)'} for this acquisition.`;
      return {
        inputs: { s, BV, ex, L, P, NI, Div, q, N, X, FVNA, BVNA, method },
        title: `Intercorporate investments (${acq})`,
        vignette: [
          `${a.full}, an analyst at ${firm}, is reviewing two investments that ${acq} made on the first day of the year. Amounts are in ${u.label}; shares are in ${u.sh}.`,
          `First, ${acq} paid ${n0(P)} for ${s}% of ${asc} and gained two of seven board seats, giving it significant influence. At that date ${poss(asc)} net assets had a book value of ${n0(BV)}; the fair value of its plant and equipment exceeded book value by ${n0(ex)}, and that plant has a remaining life of ${L} years (straight line). Any remaining excess is goodwill. During the year ${asc} earned net income of ${n0(NI)} and paid dividends of ${n0(Div)}.`,
          `Second, ${acq} bought ${q}% of the ${N} ${u.sh} shares of ${sub} at ${X} per share, gaining control. ${methTxt}`,
          { table: { head: [sub + ' at acquisition', 'Value'], rows: [['Book value of identifiable net assets', n0(BVNA)], ['Fair value of identifiable net assets', n0(FVNA)],
            ['Price paid per share', n0(X)], ['Shares acquired', `${q}% of ${N}`], [`${sub} revenue last year`, n0(Math.round(total * r.step(0.8, 1.6, 0.1)))]] } },
          `The price per share paid is a fair measure of the value of all of ${poss(sub)} shares.`
        ],
        questions: [
          { stem: `${poss(acq)} equity income from ${asc} for the year is closest to:`, answer: ei, fmt: n2, difficulty: 3,
            distractors: [
              { value: s / 100 * NI, tag: 'formula', why: `This leaves out the extra depreciation on the fair value uplift: ${s}% × ${n0(ex)} ÷ ${L} = ${n2(s / 100 * ex / L)}.` },
              { value: s / 100 * Div, tag: 'misread', why: 'This records dividends as income, as under fair value accounting. Under the equity method dividends reduce the investment instead.' }],
            explain: `Equity income = ${s}% × ${n0(NI)} − ${s}% × ${n0(ex)} ÷ ${L} = ${n2(s / 100 * NI)} − ${n2(s / 100 * ex / L)} = ${n2(ei)}.` },
          { stem: `The carrying amount of the investment in ${asc} at year-end is closest to:`, answer: bal, fmt: n2, difficulty: 2,
            distractors: [
              { value: P + ei + s / 100 * Div, tag: 'sign', why: 'Dividends received return part of the investment, so they reduce the carrying amount.' },
              { value: P + ei, tag: 'formula', why: `This leaves out the dividends received, ${s}% × ${n0(Div)} = ${n2(s / 100 * Div)}, which reduce the carrying amount.` }],
            explain: `Carrying amount = cost ${n0(P)} + equity income ${n2(ei)} − dividends ${s}% × ${n0(Div)} = ${n2(bal)}.` },
          { stem: `The goodwill ${acq} recognises on the acquisition of ${sub} is closest to:`, answer: gw, fmt: n2, difficulty: 3,
            distractors: [
              { value: method === 'full' ? gwPart : gwFull, tag: 'misread', why: method === 'full'
                ? (fw === 'US GAAP' ? 'This is partial goodwill. US GAAP requires the full goodwill method.' : 'This is partial goodwill. The case says the company chose the full goodwill method.')
                : 'This is full goodwill. The case says the company chose the partial goodwill method.' },
              { value: gwBV, tag: 'input', why: 'This uses the book value of net assets. Goodwill is measured against their fair value.' }],
            explain: method === 'full'
              ? `Full goodwill = fair value of the whole company − fair value of identifiable net assets = ${N} × ${X} − ${n0(FVNA)} = ${n0(total)} − ${n0(FVNA)} = ${n2(gw)}.`
              : `Partial goodwill = price paid − ${q}% × fair value of identifiable net assets = ${n0(C)} − ${q}% × ${n0(FVNA)} = ${n2(gw)}.` },
          { stem: `Under the accounting standards ${acq} uses, which goodwill method or methods may it apply to the ${sub} acquisition?`,
            options: fw === 'US GAAP'
              ? [{ text: 'Only the full goodwill method', correct: true },
                 { text: 'Either the full or the partial goodwill method', tag: 'misread', why: 'The case says US GAAP, which requires full goodwill. The choice exists only under IFRS.' },
                 { text: 'Only the partial goodwill method', tag: 'formula', why: 'Neither framework requires partial goodwill; US GAAP requires the full method.' }]
              : [{ text: 'Either the full or the partial goodwill method', correct: true },
                 { text: 'Only the full goodwill method', tag: 'misread', why: 'That is the US GAAP rule. The case says IFRS, which allows either method for each acquisition.' },
                 { text: 'Only the partial goodwill method', tag: 'formula', why: 'IFRS allows both methods; neither framework requires partial goodwill.' }],
            explain: fw === 'US GAAP' ? 'US GAAP measures the non-controlling interest at fair value, so only full goodwill is allowed.' : 'IFRS lets the acquirer choose, acquisition by acquisition, between full and partial goodwill.', difficulty: 1 }
        ],
        cr: [] };
    } });

  /* ======================= 10. Active management: the fundamental law ======================= */
  QB.setFamily({ id: 'l2s-active', level: 2, subject: 'portfolio', topic: 'l2-active-management', difficulty: 3, count: 12, kind: 'item',
    make(r) {
      const a = r.pick(PEOPLE);
      const client = r.pick(['the Kaveri University endowment', 'the Halden Municipal Pension Plan', 'the Marwar Family Office', 'the Ashford Teachers’ Fund']);
      const names = r.shuffle(['Alder Quant', 'Banyan Capital', 'Cedar Point Equity', 'Deodar Partners', 'Elmstead Investors', 'Fernhill Advisors']).slice(0, 3);
      const hiIC = { name: names[0], ic: r.step(0.09, 0.14, 0.01), br: r.int(12, 30), tc: r.step(0.85, 0.95, 0.05), style: 'a concentrated stock picker' };
      const hiBR = { name: names[1], ic: r.step(0.015, 0.03, 0.005), br: r.int(10, 24) * 50, tc: r.step(0.4, 0.6, 0.05), style: 'a high-turnover quantitative manager with tight position limits' };
      const bal = { name: names[2], ic: r.step(0.04, 0.07, 0.005), br: r.int(10, 25) * 10, tc: r.step(0.7, 0.9, 0.05), style: 'a sector-rotation manager' };
      const M = [hiIC, hiBR, bal];
      M.forEach(m => { m.ir = m.tc * m.ic * Math.sqrt(m.br); });
      if (bal.ir < hiIC.ir + 0.03 || bal.ir < hiBR.ir + 0.03) return null;
      const erb = r.step(7, 10, 0.25), rf = r.step(2.5, 4.5, 0.25), sb = r.step(14, 20, 0.5);
      const srb = (erb - rf) / sb, srRaw = erb / sb;
      const X = r.pick(M), Y = r.pick(M);
      const sa = X.ir, saNoTc = X.ic * Math.sqrt(X.br), saNoSqrt = X.tc * X.ic * X.br;
      const act = Y.ir / srb * sb, sh = Math.sqrt(srb * srb + Y.ir * Y.ir);
      const shown = r.shuffle(M);
      return {
        inputs: { erb, rf, sb, icX: X.ic, brX: X.br, tcX: X.tc, icY: Y.ic, brY: Y.br, tcY: Y.tc },
        title: `Choosing an active manager (${client.replace(/^the /, '')})`,
        vignette: [
          `${a.full}, a consultant, is advising ${client} on adding one active equity manager to a passive holding of its benchmark index. The benchmark has an expected return of ${p2(erb)} and a volatility of ${p2(sb)}; the risk-free rate is ${p2(rf)}. Each manager’s active returns are expected to be uncorrelated with the benchmark, and the client can scale any manager’s active risk up or down by changing the size of the allocation.`,
          { table: { head: ['Manager', 'Information coefficient (IC)', 'Independent bets a year (breadth)', 'Transfer coefficient (TC)'], rows: shown.map(m => [m.name, n3(m.ic), n0(m.br), n2(m.tc)]) } },
          `${shown[0].name} is ${shown[0].style}, ${shown[1].name} is ${shown[1].style}, and ${shown[2].name} is ${shown[2].style}. ${hiIC.name} points to its strong record of picking winners, and ${hiBR.name} stresses the number of positions it trades. Management fees are similar across the three, and all three have been in business for more than ten years.`
        ],
        questions: [
          { stem: `Using the full fundamental law of active management, the expected information ratio of ${X.name} is closest to:`, answer: sa, fmt: n3, difficulty: 2,
            distractors: [
              { value: saNoTc, tag: 'misread', why: `This leaves out the transfer coefficient of ${n2(X.tc)}. Constraints stop a manager’s forecasts from passing fully into the portfolio.` },
              { value: saNoSqrt, tag: 'formula', why: `This multiplies by breadth itself. The fundamental law uses the square root of breadth, √${X.br}.` }],
            explain: `IR = TC × IC × √breadth = ${n2(X.tc)} × ${n3(X.ic)} × √${X.br} = ${n3(sa)}.` },
          { stem: `If ${client} hires ${Y.name}, the optimal amount of active risk is closest to:`, answer: act, fmt: p2, difficulty: 3,
            distractors: [
              { value: Y.ir / srb, tag: 'formula', why: 'This stops at IR ÷ Sharpe ratio. Multiply by the benchmark’s volatility to get active risk.' },
              { value: Y.ir / srRaw * sb, tag: 'input', why: `This uses the benchmark’s total return in the Sharpe ratio. Use its excess return over the ${p2(rf)} risk-free rate.` }],
            explain: `Benchmark Sharpe ratio = (${p2(erb)} − ${p2(rf)}) ÷ ${p2(sb)} = ${n3(srb)}. ${poss(Y.name)} IR = ${n2(Y.tc)} × ${n3(Y.ic)} × √${Y.br} = ${n3(Y.ir)}. Optimal active risk = ${n3(Y.ir)} ÷ ${n3(srb)} × ${p2(sb)} = ${p2(act)}.` },
          { stem: `With ${Y.name} at its optimal active risk, the highest Sharpe ratio ${client} can reach is closest to:`, answer: sh, fmt: n3, difficulty: 2,
            distractors: [
              { value: srb + Y.ir, tag: 'formula', why: 'This adds the two ratios. Squared Sharpe ratios add: SR² = SR(benchmark)² + IR².' },
              { value: Math.sqrt(srRaw * srRaw + Y.ir * Y.ir), tag: 'input', why: `This uses the benchmark’s total return in its Sharpe ratio. Use its excess return over the ${p2(rf)} risk-free rate.` }],
            explain: `SR = √(${n3(srb)}² + ${n3(Y.ir)}²) = ${n3(sh)}.` },
          { stem: `${client.charAt(0).toUpperCase() + client.slice(1)} wants the highest possible Sharpe ratio. Which manager should ${a.l} recommend?`,
            options: [
              { text: bal.name, correct: true },
              { text: hiIC.name, tag: 'misread', why: `${hiIC.name} has the highest IC, but it makes only ${hiIC.br} bets a year, so its IR is just ${n3(hiIC.ir)} against ${n3(bal.ir)} for ${bal.name}.` },
              { text: hiBR.name, tag: 'formula', why: `${hiBR.name} makes the most bets, but its low IC and tight constraints (TC ${n2(hiBR.tc)}) give an IR of only ${n3(hiBR.ir)} against ${n3(bal.ir)}.` }],
            explain: `Because active risk can be scaled, the best manager is the one with the highest information ratio. The IRs are ${M.map(m => m.name + ' ' + n3(m.ir)).join(', ')}, so ${bal.name} adds the most.`, difficulty: 3 }
        ],
        cr: [] };
    } });

  /* ======================= 11. REIT valuation: NAV, FFO, AFFO ======================= */
  QB.setFamily({ id: 'l2s-reit', level: 2, subject: 'alternatives', topic: 'l2-real-estate', difficulty: 3, count: 12, kind: 'item',
    make(r) {
      const a = r.pick(PEOPLE), firm = r.pick(FIRMS), u = r.pick(UNITS);
      const re = r.pick([{ n: 'Sundaram Office REIT', t: 'office' }, { n: 'Godavari Logistics REIT', t: 'warehouse' },
        { n: 'Marigold Retail REIT', t: 'shopping-centre' }, { n: 'Harborview Residential REIT', t: 'apartment' }]);
      const noi0 = r.int(40, 120) * 5, gN = r.step(1, 3, 0.5), cap = r.step(5, 8, 0.25);
      const noi1 = noi0 * (1 + gN / 100), val = noi1 / (cap / 100);
      const cash = r.int(10, 60) * 5, oth = r.int(5, 30) * 5;
      const debt = Math.round(val * r.step(0.3, 0.5, 0.01) / 5) * 5, ol = r.int(5, 30) * 5, sh = r.int(5, 30) * 10;
      const bvp = Math.round(val * r.step(0.55, 0.8, 0.01));
      const nav = (val + cash + oth - debt - ol) / sh;
      const navBV = (bvp + cash + oth - debt - ol) / sh, navNoOL = (val + cash + oth - debt) / sh;
      if (navBV <= 0) return null;
      const dep = Math.round(noi0 * r.step(0.2, 0.3, 0.01)), ni = Math.round(noi0 * r.step(0.35, 0.5, 0.01));
      const gain = r.int(2, 10) * 5, sl = r.int(1, 6) * 5, capex = Math.round(noi0 * r.step(0.04, 0.08, 0.005));
      const ffo = (ni + dep - gain) / sh, affo = (ni + dep - gain - sl - capex) / sh, affoGain = (ni + dep + gain - sl - capex) / sh;
      const M = r.step(14, 20, 0.5), V = affo * M, Vf = ffo * M;
      const scen = r.pick(['trap', 'cheap', 'rich']);
      const price = Math.round((scen === 'trap' ? (V + Vf) / 2 : scen === 'cheap' ? V * r.step(0.8, 0.92, 0.01) : Vf * r.step(1.08, 1.2, 0.01)) * 20) / 20;
      if (Math.abs(price / V - 1) < 0.03 || Math.abs(price / Vf - 1) < 0.02) return null;
      const verdict = (v, rightWay) => (price < v) === rightWay
        ? `Undervalued: the implied value of ${n2(v)} per share is above the price of ${n2(price)}`
        : `Overvalued: the implied value of ${n2(v)} per share is below the price of ${n2(price)}`;
      return {
        inputs: { noi0, gN, cap, cash, oth, debt, ol, sh, ni, dep, gain, sl, capex },
        title: `REIT valuation (${re.n})`,
        vignette: [
          `${a.full}, a real estate analyst at ${firm}, is valuing ${re.n}, which owns ${re.t} properties. Amounts are in ${u.label}; shares are in ${u.sh}. Net operating income (NOI) for the year just ended was ${n0(noi0)}, and ${a.l} expects it to grow by ${gN}% next year. Recent sales of similar ${re.t} properties point to a capitalisation rate of ${p2(cap)}.`,
          { table: { head: ['Balance sheet item', 'Value'], rows: [['Investment property, carrying amount (net of depreciation)', n0(bvp)], ['Cash', n0(cash)],
            ['Receivables and other assets', n0(oth)], ['Total debt', n0(debt)], ['Other liabilities', n0(ol)], ['Shares outstanding', n0(sh)]] } },
          { table: { head: ['Income item for the year', 'Value'], rows: [['Net income', n0(ni)], ['Depreciation of real estate', n0(dep)],
            ['Gain on sale of a property', n0(gain)], ['Straight-line rent adjustment (non-cash rent)', n0(sl)], ['Recurring maintenance capital spending', n0(capex)]] } },
          `${poss(re.n)} shares trade at ${n2(price)}, and listed peers trade at an average of ${n1(M)} times AFFO. ${a.l} notes that the REIT’s occupancy is ${r.int(88, 97)}% and that its sponsor plans to list a second REIT next year.`
        ],
        questions: [
          { stem: `Using direct capitalisation, the value of ${poss(re.n)} operating properties is closest to:`, answer: val, fmt: n1, difficulty: 2,
            distractors: [
              { value: noi0 / (cap / 100), tag: 'misread', why: 'This capitalises the NOI just earned. Direct capitalisation uses next year’s expected NOI.' },
              { value: noi1 / ((cap - gN) / 100), tag: 'formula', why: 'This subtracts growth from the cap rate. The cap rate already reflects expected growth.' }],
            explain: `Next year’s NOI = ${n0(noi0)} × (1 + ${gN}%) = ${n2(noi1)}. Value = ${n2(noi1)} ÷ ${p2(cap)} = ${n1(val)}.` },
          { stem: 'Net asset value (NAV) per share is closest to:', answer: nav, fmt: n2, difficulty: 2,
            distractors: [
              { value: navBV, tag: 'misread', why: 'This uses the carrying amount of the properties. NAV uses their estimated market value.' },
              { value: navNoOL, tag: 'input', why: 'This subtracts debt but not the other liabilities. NAV deducts all liabilities.' }],
            explain: `NAV = (${n1(val)} + ${n0(cash)} + ${n0(oth)} − ${n0(debt)} − ${n0(ol)}) ÷ ${n0(sh)} = ${n1(nav * sh)} ÷ ${n0(sh)} = ${n2(nav)} per share.` },
          { stem: 'Adjusted funds from operations (AFFO) per share is closest to:', answer: affo, fmt: n2, difficulty: 2,
            distractors: [
              { value: ffo, tag: 'formula', why: 'This is FFO per share. AFFO also subtracts non-cash rent and recurring capital spending.' },
              { value: affoGain, tag: 'sign', why: 'This adds the gain on sale. FFO removes gains on property sales because they do not recur.' }],
            explain: `FFO = ${n0(ni)} + ${n0(dep)} − ${n0(gain)} = ${n0(ni + dep - gain)}. AFFO = ${n0(ni + dep - gain)} − ${n0(sl)} − ${n0(capex)} = ${n0(ni + dep - gain - sl - capex)}, or ${n2(affo)} per share.` },
          { stem: `Using the peer P/AFFO multiple, ${poss(re.n)} shares appear:`,
            options: [
              { text: verdict(V, true), correct: true },
              { text: verdict(V, false), tag: 'sign', why: `The implied value is ${n2(V)} and the price is ${n2(price)}, so the comparison points the other way.` },
              { text: verdict(Vf, true), tag: 'formula', why: `This applies the P/AFFO multiple to FFO per share (${n2(ffo)}). A multiple must be used with the measure it is based on.` }],
            explain: `Implied value = AFFO per share × multiple = ${n2(affo)} × ${n1(M)} = ${n2(V)}, against a price of ${n2(price)}, so the shares look ${price < V ? 'undervalued' : 'overvalued'}.`, difficulty: 2 }
        ],
        cr: [] };
    } });

  /* ======================= 12. Time series: AR(1) forecasting and residual checks ======================= */
  QB.setFamily({ id: 'l2s-ts', level: 2, subject: 'quant', topic: 'l2-time-series', difficulty: 3, count: 12, kind: 'item',
    make(r) {
      const a = r.pick(PEOPLE), firm = r.pick(FIRMS);
      const ser = r.pick([
        { name: 'quarterly real GDP growth (%) of a mid-sized economy', freq: 'quarterly', lag: 4, unit: 'quarter' },
        { name: 'quarterly same-store sales growth (%) at a retail chain', freq: 'quarterly', lag: 4, unit: 'quarter' },
        { name: 'monthly growth in electricity demand (%) in a large state', freq: 'monthly', lag: 12, unit: 'month' },
        { name: 'monthly change in consumer prices (%) in a large city', freq: 'monthly', lag: 12, unit: 'month' }]);
      const b0 = r.step(0.2, 2, 0.05), b1 = r.step(0.3, 0.85, 0.01);
      const mu = b0 / (1 - b1);
      const xT = +(mu * r.pick([0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 1.2, 1.25, 1.3, 1.35, 1.4, 1.5])).toFixed(2);
      const x1 = b0 + b1 * xT, x2 = b0 + b1 * x1;
      if (tooClose(x1, x2, 0.006)) return null;
      const T = ser.freq === 'quarterly' ? r.int(60, 100) : r.int(96, 180), rt = Math.sqrt(T);
      const sampleMean = +(mu * r.pick([0.88, 0.92, 1.08, 1.12])).toFixed(2);
      const scen = r.pick(['seasonal', 'clean']);
      const lags = ser.freq === 'quarterly' ? [1, 2, 3, 4] : [1, 2, 3, 12];
      const small = () => { let v; do { v = r.step(-0.12, 0.12, 0.01); } while (Math.abs(v) * rt > 1.5 || Math.abs(v) < 0.02); return v; };
      const rho = lags.map(() => small());
      if (scen === 'seasonal') { let v; do { v = r.step(0.3, 0.55, 0.01); } while (v * rt < 2.3); rho[3] = v; }
      else { let v; do { v = r.step(0.03, 0.12, 0.01); } while (v * rt > 1.5); rho[3] = v; }
      if (Math.abs(rho[0] - rho[3]) < 0.02) return null;
      const L = ser.lag, rL = rho[3], tL = rL * rt;
      const se = 1 / rt;
      const sig = scen === 'seasonal';
      return {
        inputs: { b0, b1, xT, T, rL, r1: rho[0] },
        title: `Time-series forecast (${ser.freq} data)`,
        vignette: [
          `${a.full}, an economist at ${firm}, models the ${ser.name} using ${T} ${ser.freq} observations. A Dickey–Fuller test rejects a unit root, so ${a.l} treats the series as covariance stationary and fits an AR(1) model: x(t) = b0 + b1 × x(t − 1) + error. The estimates are b0 = ${n2(b0)} and b1 = ${n2(b1)}, both significant. The sample average of the series is ${n2(sampleMean)}, and its latest value is ${n2(xT)}.`,
          { table: { head: ['Lag', 'Autocorrelation of residuals', 'Standard error'], rows: lags.map((l, i) => [String(l), n2(rho[i]), n4(se)]) } },
          `${a.l} uses a critical t-value of 2.00 for the residual autocorrelations. A colleague mentions that the series tends to be weak in the same ${ser.unit} every year, and that a Durbin–Watson statistic of ${n2(r.step(1.7, 2.3, 0.01))} from an earlier version of the model looked fine.`
        ],
        questions: [
          { stem: 'The mean-reverting level of the series implied by the AR(1) model is closest to:', answer: mu, fmt: n3, difficulty: 1,
            distractors: [
              { value: b0 / (1 + b1), tag: 'sign', why: 'The mean-reverting level is b0 ÷ (1 − b1), not b0 ÷ (1 + b1).' },
              { value: sampleMean, tag: 'misread', why: 'That is the sample average. The question asks for the level the model says the series reverts to, b0 ÷ (1 − b1).' }],
            explain: `Mean-reverting level = b0 ÷ (1 − b1) = ${n2(b0)} ÷ (1 − ${n2(b1)}) = ${n3(mu)}.` },
          { stem: `The two-${ser.unit}-ahead forecast of the series is closest to:`, answer: x2, fmt: n3, difficulty: 2,
            distractors: [
              { value: x1, tag: 'misread', why: `That is the one-${ser.unit}-ahead forecast. Feed it back into the model once more.` },
              { value: b0 + b1 * b1 * xT, tag: 'formula', why: 'This drops the intercept from the first step. Forecast one step at a time: x(t + 1) = b0 + b1 × x(t), then repeat.' }],
            explain: `One step: ${n2(b0)} + ${n2(b1)} × ${n2(xT)} = ${n3(x1)}. Two steps: ${n2(b0)} + ${n2(b1)} × ${n3(x1)} = ${n3(x2)}. The forecast moves toward the mean-reverting level of ${n3(mu)}.` },
          { stem: `The t-statistic for the residual autocorrelation at lag ${L} is closest to:`, answer: tL, fmt: n2, difficulty: 2,
            distractors: [
              { value: rL / rt, tag: 'formula', why: `This divides by √T. The standard error is 1 ÷ √T, so t = autocorrelation × √T.` },
              { value: rho[0] * rt, tag: 'misread', why: `This uses the lag-1 autocorrelation. The question asks about lag ${L}.` }],
            explain: `t = autocorrelation ÷ standard error = ${n2(rL)} ÷ (1 ÷ √${T}) = ${n2(rL)} × ${n3(rt)} = ${n2(tL)}.` },
          { stem: `Based on the residual autocorrelations, is ${poss(a.l)} AR(1) model correctly specified?`,
            options: sig
              ? [{ text: `No: the lag-${L} residual autocorrelation is significant, so a seasonal lag, x(t − ${L}), should be added`, correct: true },
                 { text: 'Yes: no residual autocorrelation is significant, so the model is correctly specified', tag: 'misread', why: `The lag-${L} t-statistic of ${n2(tL)} is above the critical value of 2.00.` },
                 { text: 'The Durbin–Watson statistic should decide, because t-tests on residual autocorrelations are not valid for AR models', tag: 'formula', why: 'It is the other way round: the Durbin–Watson test is not valid when the model includes a lagged dependent variable, so the residual autocorrelation t-tests are the right tool.' }]
              : [{ text: 'Yes: no residual autocorrelation is significant, so the model is correctly specified', correct: true },
                 { text: `No: the lag-${L} residual autocorrelation is significant, so a seasonal lag, x(t − ${L}), should be added`, tag: 'misread', why: `The lag-${L} t-statistic is only ${n2(tL)}, below the critical value of 2.00, despite the colleague’s remark.` },
                 { text: 'The Durbin–Watson statistic should decide, because t-tests on residual autocorrelations are not valid for AR models', tag: 'formula', why: 'It is the other way round: the Durbin–Watson test is not valid when the model includes a lagged dependent variable, so the residual autocorrelation t-tests are the right tool.' }],
            explain: sig
              ? `The lag-${L} t-statistic of ${n2(tL)} is above 2.00, a sign of seasonality the AR(1) model misses. Adding x(t − ${L}) as a second regressor should remove it.`
              : `Every residual autocorrelation has a t-statistic below 2.00 in size (lag ${L}: ${n2(tL)}), so there is no evidence of autocorrelation left in the errors.`, difficulty: 2 }
        ],
        cr: [] };
    } });
})();
