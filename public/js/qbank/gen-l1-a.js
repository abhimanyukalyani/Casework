/* QBank templates, Level I: Quantitative methods, Economics, Financial statement analysis and Corporate finance.
   Every answer and wrong option is computed from the drawn inputs; tests/checks/l1-a.mjs recomputes each answer
   a different way. All names and companies are invented. */
(function () {
  'use strict';
  const QB = window.QB, F = QB.fmt;
  const PEOPLE = ['Ananya', 'Rohan', 'Meera', 'Kabir', 'Priya', 'Arjun', 'Sofia', 'Lukas', 'Hannah', 'Daniel', 'Aisha', 'Kenji',
    'Chloe', 'Vikram', 'Ishaan', 'Nadia', 'Tomás', 'Leila', 'Farhan', 'Grace', 'Divya', 'Mateo', 'Ingrid', 'Siddharth'];
  const FIRMS = ['Kaveri Looms', 'Nilgiri Spice Works', 'Ostrava Toolworks', 'Haldane Marine', 'Saritsa Pharma', 'Tamarind Retail',
    'Corvel Instruments', 'Deccan Polymers', 'Lindqvist Furniture', 'Morrow Packaging', 'Varuna Cables', 'Aldmere Foods',
    'Pellucid Optics', 'Rangoli Crafts', 'Quillon Steel', 'Brisa Ceramics', 'Tezpur Tea Estates', 'Kestrel Valves',
    'Marlowe Printworks', 'Shivalik Agro', 'Oberlin Medical', 'Coromandel Freight'];
  const CCYS = ['USD', 'EUR', 'GBP', 'INR', 'SGD', 'CHF'];
  const rd = (v, d) => Math.round(v * Math.pow(10, d)) / Math.pow(10, d);
  const n0 = v => F.n(v, 0), n2 = v => F.n(v, 2), p2 = v => F.pct(v, 2);
  const ordinal = k => ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth'][k];
  const poss = s => s + (s.endsWith('s') ? '’' : '’s');
  const andList = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  const tooClose = (a, b, rel) => Math.abs(a - b) <= (rel || 0.006) * Math.max(Math.abs(a), Math.abs(b), 1e-9);

  /* ======================= QUANTITATIVE METHODS ======================= */

  /* 1. Future value with non-annual compounding */
  QB.family({ id: 'l1a-fv-compound', level: 1, subject: 'quant', topic: 'l1-time-value', difficulty: 2, count: 40,
    make(r) {
      const pv = r.step(5000, 200000, 2500), rate = r.step(3, 12, 0.25), n = r.int(2, 12);
      const [m, how, per] = r.pick([[2, 'semiannually', 'half-year'], [4, 'quarterly', 'quarter'], [12, 'monthly', 'month']]);
      const i = rate / 100 / m, N = m * n;
      const fv = pv * Math.pow(1 + i, N);
      const annual = pv * Math.pow(1 + rate / 100, n);
      const short = pv * Math.pow(1 + i, n);
      if (tooClose(fv, annual)) return null;
      const who = r.pick(PEOPLE), cur = r.pick(CCYS);
      const stem = r.pick([
        `${who} deposits ${cur} ${n0(pv)} in an account that pays a stated annual rate of ${p2(rate)}, compounded ${how}. The balance after ${n} years is closest to:`,
        `A savings plan credits interest at ${p2(rate)} a year, compounded ${how}. If ${who} invests ${cur} ${n0(pv)} today and adds nothing, the value in ${n} years is closest to:`,
        `${r.pick(FIRMS)} places ${cur} ${n0(pv)} in a deposit paying ${p2(rate)} per year with ${how} compounding. The amount it will have after ${n} years is closest to:`
      ]);
      return { inputs: { pv, rate, m, n }, stem, answer: fv, fmt: n2,
        distractors: [
          { value: annual, tag: 'misread', why: `This compounds once a year at ${p2(rate)}. The rate compounds ${how}, so interest earns interest every ${per}.` },
          { value: short, tag: 'formula', why: `This uses the ${per}ly rate but only ${n} periods. There are ${m} × ${n} = ${N} periods.` }
        ],
        explain: `Periodic rate = ${p2(rate)} ÷ ${m} = ${F.pct(rate / m, 4)}; periods = ${m} × ${n} = ${N}. FV = ${n0(pv)} × (1 + ${F.n(i, 6)})^${N} = ${n2(fv)}.` };
    } });

  /* 2. Present value of an ordinary annuity */
  QB.family({ id: 'l1a-pv-annuity', level: 1, subject: 'quant', topic: 'l1-time-value', difficulty: 1, count: 40,
    make(r) {
      const pmt = r.step(1000, 60000, 500), rate = r.step(3, 12, 0.25), n = r.int(3, 25);
      const i = rate / 100;
      const factor = (1 - Math.pow(1 + i, -n)) / i;
      const pv = pmt * factor;
      const due = pv * (1 + i);
      const fv = pmt * (Math.pow(1 + i, n) - 1) / i;
      const who = r.pick(PEOPLE), cur = r.pick(CCYS), firm = r.pick(FIRMS);
      const stem = r.pick([
        `${who} will receive ${cur} ${n0(pmt)} at the end of each year for ${n} years. At a discount rate of ${p2(rate)}, the present value of these payments is closest to:`,
        `${firm} is offered a contract that pays ${cur} ${n0(pmt)} at the end of every year for the next ${n} years. If its required return is ${p2(rate)}, the contract is worth today closest to:`,
        `How much must ${who} deposit today, in an account earning ${p2(rate)} a year, to withdraw ${cur} ${n0(pmt)} at the end of each of the next ${n} years and leave nothing at the end? The amount is closest to:`
      ]);
      return { inputs: { pmt, rate, n }, stem, answer: pv, fmt: n2,
        distractors: [
          { value: due, tag: 'misread', why: 'This treats the first payment as made today (an annuity due). Here the payments come at the end of each year.' },
          { value: fv, tag: 'formula', why: 'This is the future value of the payments at year ' + n + ', not their value today.' }
        ],
        explain: `PV = ${n0(pmt)} × [1 − (1 + ${F.n(i, 4)})^−${n}] ÷ ${F.n(i, 4)} = ${n0(pmt)} × ${F.n(factor, 4)} = ${n2(pv)}.` };
    } });

  /* 3. Annuity due: payments at the start of each period */
  QB.family({ id: 'l1a-annuity-due', level: 1, subject: 'quant', topic: 'l1-time-value', difficulty: 2, count: 40,
    make(r) {
      const pmt = r.step(1000, 50000, 500), rate = r.step(3, 11, 0.25), n = r.int(3, 20);
      const i = rate / 100, who = r.pick(PEOPLE), cur = r.pick(CCYS);
      const ordPV = k => pmt * (1 - Math.pow(1 + i, -k)) / i;
      const ordFV = k => pmt * (Math.pow(1 + i, k) - 1) / i;
      if (r.bool()) {
        const ans = ordPV(n) * (1 + i);
        const stem = r.pick([
          `${who} signs a ${n}-year lease on a shop. Rent of ${cur} ${n0(pmt)} is paid at the start of each year, beginning today. At a discount rate of ${p2(rate)}, the present value of the rent is closest to:`,
          `School fees of ${cur} ${n0(pmt)} are due at the beginning of each year for ${n} years, with the first payment due now. Using a discount rate of ${p2(rate)}, the present value of the fees is closest to:`,
          `An insurance policy needs ${n} annual premiums of ${cur} ${n0(pmt)}, the first one payable immediately. At ${p2(rate)}, the present value of the premiums is closest to:`
        ]);
        return { inputs: { mode: 'pv', pmt, rate, n }, stem, answer: ans, fmt: n2,
          distractors: [
            { value: ordPV(n), tag: 'misread', why: 'This assumes each payment comes at the end of the year. The first payment is made today.' },
            { value: ordPV(n) + pmt, tag: 'formula', why: `This adds a payment today on top of ${n} end-of-year payments, which counts ${n + 1} payments.` }
          ],
          explain: `Ordinary annuity PV = ${n0(pmt)} × [1 − ${F.n(1 + i, 4)}^−${n}] ÷ ${F.n(i, 4)} = ${n2(ordPV(n))}. Payments start today, so multiply by ${F.n(1 + i, 4)}: ${n2(ans)}.` };
      }
      const ans = ordFV(n) * (1 + i);
      const stem = r.pick([
        `${who} saves ${cur} ${n0(pmt)} at the start of each year for ${n} years, beginning today, in an account earning ${p2(rate)} a year. The balance at the end of year ${n} is closest to:`,
        `${r.pick(FIRMS)} sets aside ${cur} ${n0(pmt)} at the beginning of each year for ${n} years into a fund earning ${p2(rate)}. The fund's value at the end of the ${n}th year is closest to:`
      ]);
      return { inputs: { mode: 'fv', pmt, rate, n }, stem, answer: ans, fmt: n2,
        distractors: [
          { value: ordFV(n), tag: 'misread', why: 'This assumes each deposit is made at the end of the year. Deposits at the start earn one extra year of interest.' },
          { value: ordFV(n + 1), tag: 'formula', why: `This counts ${n + 1} end-of-year deposits, one deposit too many.` }
        ],
        explain: `Ordinary annuity FV = ${n0(pmt)} × [${F.n(1 + i, 4)}^${n} − 1] ÷ ${F.n(i, 4)} = ${n2(ordFV(n))}. Each deposit is made a year earlier, so multiply by ${F.n(1 + i, 4)}: ${n2(ans)}.` };
    } });

  /* 4. Effective annual rate and the reverse */
  QB.family({ id: 'l1a-ear', level: 1, subject: 'quant', topic: 'l1-time-value', difficulty: 2, count: 40,
    make(r) {
      const freq = { 2: 'semiannual', 4: 'quarterly', 12: 'monthly', 365: 'daily' };
      const m = r.pick([2, 4, 12, 365]), who = r.pick(PEOPLE), bank = r.pick(['a bank', 'a credit union', 'a finance company', 'a broker']);
      if (r.bool()) {
        const rate = r.step(7, 16, 0.1);
        const ear = (Math.pow(1 + rate / 100 / m, m) - 1) * 100;
        const wm = { 2: 12, 4: 12, 12: 2, 365: 4 }[m];
        const wrong = (Math.pow(1 + rate / 100 / wm, wm) - 1) * 100;
        const stem = r.pick([
          `${who} is quoted a stated annual rate of ${p2(rate)} with ${freq[m]} compounding by ${bank}. The effective annual rate is closest to:`,
          `A loan carries a stated annual interest rate of ${p2(rate)}, compounded ${freq[m] === 'semiannual' ? 'semiannually' : freq[m] === 'daily' ? 'daily (365 days)' : freq[m]}. The effective annual rate the borrower pays is closest to:`
        ]);
        return { inputs: { mode: 'ear', rate, m }, stem, answer: ear, fmt: p2,
          distractors: [
            { value: rate, tag: 'misread', why: 'This is the stated rate. With more than one compounding period a year, the effective rate is higher.' },
            { value: wrong, tag: 'input', why: `This uses ${freq[wm]} compounding (${wm} periods). The rate compounds ${m} times a year.` }
          ],
          explain: `EAR = (1 + ${p2(rate)} ÷ ${m})^${m} − 1 = (1 + ${F.n(rate / 100 / m, 6)})^${m} − 1 = ${p2(ear)}.` };
      }
      const ear = r.step(6, 15, 0.05);
      const per = Math.pow(1 + ear / 100, 1 / m) - 1;
      const stated = m * per * 100;
      const stem = r.pick([
        `${who} wants an effective annual return of ${p2(ear)}. The stated annual rate, with ${freq[m]} compounding, that delivers this is closest to:`,
        `An investment earns an effective annual rate of ${p2(ear)}. Expressed as a stated annual rate with ${freq[m]} compounding, this is closest to:`
      ]);
      return { inputs: { mode: 'stated', ear, m }, stem, answer: stated, fmt: p2,
        distractors: [
          { value: ear, tag: 'misread', why: 'This is the effective rate itself. A stated rate with compounding during the year must be lower.' },
          { value: per * 100, tag: 'formula', why: `This is the rate for one period. Multiply it by ${m} to get the stated annual rate.` }
        ],
        explain: `Periodic rate = ${F.n(1 + ear / 100, 4)}^(1/${m}) − 1 = ${F.pct(per * 100, 4)}. Stated annual rate = ${m} × ${F.pct(per * 100, 4)} = ${p2(stated)}.` };
    } });

  /* 5. Holding period return with income */
  QB.family({ id: 'l1a-hpr', level: 1, subject: 'quant', topic: 'l1-time-value', difficulty: 1, count: 40,
    make(r) {
      const who = r.pick(PEOPLE), firm = r.pick(FIRMS);
      const [asset, income, unit, lo, hi, yLo, yHi, mvLo, mvHi] = r.pick([
        ['shares of ' + firm, 'a dividend', 'share', 20, 250, 0.5, 5, -15, 25],
        ['units of a bond fund', 'a distribution', 'unit', 10, 60, 2, 6, -8, 8],
        ['a bond issued by ' + firm, 'coupons', 'bond', 85, 112, 2, 7, -8, 8],
        ['shares of ' + firm, 'a special dividend', 'share', 20, 250, 2, 8, -15, 25]]);
      const p0 = r.step(lo, hi, 0.5), chg = r.step(mvLo, mvHi, 0.5);
      if (Math.abs(chg) < 1) return null;
      const p1 = rd(p0 * (1 + chg / 100), 2), inc = rd(p0 * r.step(yLo, yHi, 0.25) / 100, 2);
      if (inc <= 0) return null;
      const hpr = (p1 - p0 + inc) / p0 * 100, priceOnly = (p1 - p0) / p0 * 100, onEnd = (p1 - p0 + inc) / p1 * 100;
      const stem = r.pick([
        `${who} buys ${asset} at ${n2(p0)} per ${unit}. Over the next year the holding pays ${income} of ${n2(inc)} per ${unit}, and ${who} then sells at ${n2(p1)}. The holding period return is closest to:`,
        `A year ago an investor paid ${n2(p0)} per ${unit} for ${asset}. Today the price is ${n2(p1)}, and ${income} of ${n2(inc)} per ${unit} ${income === 'coupons' ? 'were' : 'was'} received during the year. The holding period return is closest to:`
      ]);
      return { inputs: { p0, p1, inc }, stem, answer: hpr, fmt: p2,
        distractors: [
          { value: priceOnly, tag: 'formula', why: 'This counts only the price change and leaves out the income received.' },
          { value: onEnd, tag: 'input', why: 'This divides by the ending price. The return is measured on the amount invested at the start.' }
        ],
        explain: `HPR = (${n2(p1)} − ${n2(p0)} + ${n2(inc)}) ÷ ${n2(p0)} = ${n2(p1 - p0 + inc)} ÷ ${n2(p0)} = ${p2(hpr)}.` };
    } });

  /* 6. Geometric vs arithmetic mean return */
  QB.family({ id: 'l1a-mean-return', level: 1, subject: 'quant', topic: 'l1-time-value', difficulty: 2, count: 40,
    make(r) {
      const n = r.int(3, 4), R = [];
      for (let k = 0; k < n; k++) R.push(r.step(-20, 32, 0.5));
      if (!R.some(x => x < 0) || !R.some(x => x > 0)) return null;
      const prod = R.reduce((a, x) => a * (1 + x / 100), 1);
      const geo = (Math.pow(prod, 1 / n) - 1) * 100, ari = R.reduce((a, x) => a + x, 0) / n;
      const list = R.map(x => F.pct(x, 1)).join(', ');
      const fund = r.pick(['A fund', 'An equity portfolio', `${poss(r.pick(FIRMS))} pension plan`, `${poss(r.pick(PEOPLE))} account`]);
      const wantGeo = r.next() < 0.6;
      const lead = `${fund} returned ${list} in years 1 to ${n}.`;
      if (tooClose(geo, (prod - 1) / n * 100, 0.06) || tooClose(geo, ari, 0.04)) return null;
      if (wantGeo) {
        const stem = lead + ' ' + r.pick(['The compound annual (geometric mean) return is closest to:', 'The average annual return that, compounded, gives the same ending wealth is closest to:']);
        return { inputs: { R, ask: 'geo' }, stem, answer: geo, fmt: p2, difficulty: 2,
          distractors: [
            { value: ari, tag: 'misread', why: 'This is the arithmetic mean. With volatile returns it overstates the compound growth rate.' },
            { value: (prod - 1) / n * 100, tag: 'formula', why: `This divides the total ${n}-year return by ${n}. Take the ${n}th root of the growth factor instead.` }
          ],
          explain: `Growth factor = ${R.map(x => F.n(1 + x / 100, 3)).join(' × ')} = ${F.n(prod, 4)}. Geometric mean = ${F.n(prod, 4)}^(1/${n}) − 1 = ${p2(geo)}.` };
      }
      const stem = lead + ' The arithmetic mean annual return is closest to:';
      return { inputs: { R, ask: 'ari' }, stem, answer: ari, fmt: p2, difficulty: 1,
        distractors: [
          { value: geo, tag: 'misread', why: 'This is the geometric (compound) mean, which is lower when returns vary.' },
          { value: ari * n / (n - 1), tag: 'formula', why: `This divides the sum by ${n - 1}, as for a sample variance. A mean divides by ${n}.` }
        ],
        explain: `Sum of returns = ${F.pct(ari * n, 1)}; divide by ${n} years: ${p2(ari)}.` };
    } });

  /* 7. Amortising loan payment */
  QB.family({ id: 'l1a-loan-payment', level: 1, subject: 'quant', topic: 'l1-time-value', difficulty: 2, count: 40,
    make(r) {
      const who = r.pick(PEOPLE), cur = r.pick(CCYS);
      if (r.bool()) {
        const P = r.step(50000, 600000, 5000), rate = r.step(4, 12, 0.25), n = r.int(3, 10), i = rate / 100;
        const pmt = P * i / (1 - Math.pow(1 + i, -n));
        const flat = P / n + P * i;
        const due = pmt / (1 + i);
        const stem = r.pick([
          `${r.pick(FIRMS)} borrows ${cur} ${n0(P)} for ${n} years at ${p2(rate)} a year. The loan is repaid in equal annual instalments at the end of each year. Each instalment is closest to:`,
          `${who} takes a ${n}-year business loan of ${cur} ${n0(P)} at an annual rate of ${p2(rate)}, fully amortising with equal end-of-year payments. The annual payment is closest to:`
        ]);
        return { inputs: { mode: 'annual', P, rate, years: n }, stem, answer: pmt, fmt: n2,
          distractors: [
            { value: flat, tag: 'formula', why: 'This charges interest on the original balance every year. Interest falls as the balance is paid down.' },
            { value: due, tag: 'misread', why: 'This assumes the first payment is made today. Payments come at the end of each year.' }
          ],
          explain: `PMT = ${n0(P)} × ${F.n(i, 4)} ÷ [1 − ${F.n(1 + i, 4)}^−${n}] = ${n2(pmt)}.` };
      }
      const [thing, yrsList, Plo, Phi] = r.pick([['home loan', [10, 15, 20, 25, 30], 200000, 1500000], ['car loan', [3, 4, 5, 7], 20000, 150000],
        ['mortgage', [10, 15, 20, 25, 30], 200000, 1500000], ['education loan', [5, 7, 10, 15], 30000, 300000]]);
      const P = r.step(Plo, Phi, 5000), rate = r.step(6, 12, 0.25), yrs = r.pick(yrsList);
      const i = rate / 100 / 12, N = 12 * yrs;
      const pmt = P * i / (1 - Math.pow(1 + i, -N));
      const annual = P * (rate / 100) / (1 - Math.pow(1 + rate / 100, -yrs)) / 12;
      const flat = P / N + P * i;
      const stem = r.pick([
        `${who} takes a ${thing} of ${cur} ${n0(P)} at a stated annual rate of ${p2(rate)}, repaid in equal monthly instalments over ${yrs} years. The monthly payment is closest to:`,
        `A ${yrs}-year ${thing} of ${cur} ${n0(P)} has a stated annual rate of ${p2(rate)}, compounded monthly, with equal end-of-month payments. Each payment is closest to:`
      ]);
      return { inputs: { mode: 'monthly', P, rate, years: yrs }, stem, answer: pmt, fmt: n2,
        distractors: [
          { value: annual, tag: 'input', why: 'This finds an annual payment with annual compounding and splits it by 12. Work in months: rate ÷ 12 and years × 12.' },
          { value: flat, tag: 'formula', why: 'This charges interest on the original balance every month. Interest falls as the balance is paid down.' }
        ],
        explain: `Monthly rate = ${p2(rate)} ÷ 12 = ${F.pct(rate / 12, 4)}; N = ${N}. PMT = ${n0(P)} × ${F.n(i, 6)} ÷ [1 − (1 + ${F.n(i, 6)})^−${N}] = ${n2(pmt)}.` };
    } });

  /* Hypothesis-test contexts: a quantity measured on a sample, with a benchmark */
  const T_CONTEXTS = [
    { who: 'analyst', lead: (n, f) => `An analyst looks at ${n} monthly returns of the ${f} fund.`, mean: 'mean monthly return', unit: '%', mu: [0.2, 1.0, 0.05], s: [1.5, 5.0, 0.05] },
    { who: 'researcher', lead: (n, f) => `A researcher studies ${n} quarterly earnings surprises for ${f}.`, mean: 'mean earnings surprise', unit: '%', mu: [0.0, 2.0, 0.1], s: [2.0, 8.0, 0.1] },
    { who: 'trader', lead: (n, f) => `A trader records the bid-ask spread of ${f} shares on ${n} randomly chosen days.`, mean: 'mean spread', unit: ' bps', mu: [8, 20, 0.5], s: [3, 12, 0.5] },
    { who: 'consultant', lead: (n, f) => `A consultant samples ${n} invoices of ${f} to measure the days taken to collect cash.`, mean: 'mean collection period', unit: ' days', mu: [30, 60, 1], s: [6, 20, 0.5] }
  ];
  const TCRIT = { 25: [1.711, 2.064], 31: [1.697, 2.042], 36: [1.690, 2.030], 41: [1.684, 2.021], 61: [1.671, 2.000] };
  const u = (v, unit) => unit === '%' ? F.pct(v, 2) : F.n(v, 2) + unit;
  function drawSample(r, tLo, tHi) {
    const c = r.pick(T_CONTEXTS), n = r.pick([25, 31, 36, 41, 61]), f = r.pick(FIRMS);
    const mu0 = r.step(c.mu[0], c.mu[1], c.mu[2]), s = r.step(c.s[0], c.s[1], c.s[2]);
    const tTarget = tLo + (tHi - tLo) * r.next();
    const xbar = rd(mu0 + tTarget * s / Math.sqrt(n), 2);
    const se = s / Math.sqrt(n), t = (xbar - mu0) / se;
    return { c, n, f, mu0, s, xbar, se, t };
  }

  /* 8. t-statistic for a mean */
  QB.family({ id: 'l1a-t-stat', level: 1, subject: 'quant', topic: 'l1-hypothesis-testing', difficulty: 2, count: 40,
    make(r) {
      const sgn = r.bool() ? 1 : -1;
      const x = drawSample(r, 0.8, 4.0);
      if (sgn < 0) { x.xbar = rd(2 * x.mu0 - x.xbar, 2); x.t = (x.xbar - x.mu0) / x.se; }
      const { c, n, f, mu0, s, xbar, se, t } = x;
      if (Math.abs(t) < 0.6 || (c.unit !== '%' && xbar <= 0)) return null;
      const stem = `${c.lead(n, f)} The sample ${c.mean} is ${u(xbar, c.unit)} with a sample standard deviation of ${u(s, c.unit)}. ` +
        r.pick([`To test H0: μ = ${u(mu0, c.unit)}, the t-statistic is closest to:`, `The t-statistic for testing whether the population mean equals ${u(mu0, c.unit)} is closest to:`]);
      return { inputs: { n, s, xbar, mu0 }, stem, answer: t, fmt: n2,
        distractors: [
          { value: (xbar - mu0) / s, tag: 'formula', why: `This divides by the standard deviation. Divide by the standard error, s ÷ √n = ${F.n(se, 4)}.` },
          { value: (xbar - mu0) / (s / n), tag: 'input', why: 'This divides s by n instead of √n, which inflates the statistic.' }
        ],
        explain: `Standard error = ${F.n(s, 2)} ÷ √${n} = ${F.n(se, 4)}. t = (${F.n(xbar, 2)} − ${F.n(mu0, 2)}) ÷ ${F.n(se, 4)} = ${n2(t)}.` };
    } });

  /* 9. Reject or fail to reject: one-tailed vs two-tailed critical values (conceptual, worked from numbers) */
  QB.family({ id: 'l1a-t-decision', level: 1, subject: 'quant', topic: 'l1-hypothesis-testing', difficulty: 3, count: 40,
    make(r) {
      const kind = r.pick(['two', 'upper', 'lower']);
      const n = r.pick([25, 31, 36, 41, 61]), [c1, c2] = TCRIT[n];
      const c = r.pick(T_CONTEXTS), f = r.pick(FIRMS);
      const mu0 = r.step(c.mu[0], c.mu[1], c.mu[2]), s = r.step(c.s[0], c.s[1], c.s[2]);
      const se = s / Math.sqrt(n);
      let tT;
      if (kind === 'lower') tT = -(c1 + 0.08 + (c2 + 0.5 - c1) * r.next());
      else tT = (c1 + 0.04 + (c2 - c1 - 0.08) * r.next()) * (kind === 'two' && r.bool() ? -1 : 1);
      const xbar = rd(mu0 + tT * se, 2), t = (xbar - mu0) / se;
      if (c.unit !== '%' && xbar <= 0) return null;
      const at = Math.abs(t), tS = (xbar - mu0) / s, tB = (xbar - mu0) / (s / n);
      if (kind === 'lower' ? !(t < -c1 - 0.02) : !(at > c1 + 0.02 && at < c2 - 0.02)) return null;
      const T = n2(t), df = n - 1;
      const h = kind === 'two' ? `H0: μ = ${u(mu0, c.unit)} against Ha: μ ≠ ${u(mu0, c.unit)}` :
        kind === 'upper' ? `H0: μ ≤ ${u(mu0, c.unit)} against Ha: μ > ${u(mu0, c.unit)}` : `H0: μ ≥ ${u(mu0, c.unit)} against Ha: μ < ${u(mu0, c.unit)}`;
      const stem = `${c.lead(n, f)} The sample ${c.mean} is ${u(xbar, c.unit)} and the sample standard deviation is ${u(s, c.unit)}. ` +
        `The ${c.who} tests ${h} at the 5% significance level. With ${df} degrees of freedom, the critical t-values are ${F.n(c1, 3)} for a one-tailed test and ${F.n(c2, 3)} for a two-tailed test. The ${c.who} should most likely:`;
      const work = `t = (${F.n(xbar, 2)} − ${F.n(mu0, 2)}) ÷ (${F.n(s, 2)} ÷ √${n}) = ${T}.`;
      let options, explain;
      if (kind === 'two') {
        options = [
          { text: `Fail to reject H0, because |t| = ${n2(at)} is below ${F.n(c2, 3)}`, correct: true },
          { text: `Reject H0, because |t| = ${n2(at)} is above ${F.n(c1, 3)}`, tag: 'misread', why: `${F.n(c1, 3)} is the one-tailed value. A two-tailed test puts 2.5% in each tail, so the cut-off is ${F.n(c2, 3)}.` },
          { text: `Reject H0, because |t| = ${n2(Math.abs(tB))} is above ${F.n(c2, 3)}`, tag: 'input', why: 'This divides s by n instead of √n, which inflates the t-statistic.' }
        ];
        explain = `${work} The test is two-tailed, so compare |t| with ${F.n(c2, 3)}. ${n2(at)} is inside it: fail to reject H0.`;
      } else if (kind === 'upper') {
        options = [
          { text: `Reject H0, because t = ${T} is above ${F.n(c1, 3)}`, correct: true },
          { text: `Fail to reject H0, because t = ${T} is below ${F.n(c2, 3)}`, tag: 'misread', why: `${F.n(c2, 3)} is the two-tailed value. This test is one-tailed, so all 5% sits in the upper tail and the cut-off is ${F.n(c1, 3)}.` },
          { text: `Fail to reject H0, because t = ${n2(tS)} is below ${F.n(c1, 3)}`, tag: 'formula', why: 'This divides by the standard deviation, not the standard error s ÷ √n.' }
        ];
        explain = `${work} Ha points up, so the test is one-tailed with a cut-off of ${F.n(c1, 3)}. ${T} is above it: reject H0.`;
      } else {
        options = [
          { text: `Reject H0, because t = ${T} is below −${F.n(c1, 3)}`, correct: true },
          { text: `Fail to reject H0, because t = ${T} is below ${F.n(c1, 3)}`, tag: 'sign', why: `For a lower-tail test the critical value is −${F.n(c1, 3)}, and ${T} lies beyond it.` },
          { text: `Fail to reject H0, because t = ${n2(tS)} is above −${F.n(c1, 3)}`, tag: 'formula', why: 'This divides by the standard deviation, not the standard error s ÷ √n.' }
        ];
        explain = `${work} Ha points down, so the test is one-tailed with a cut-off of −${F.n(c1, 3)}. ${T} is below it: reject H0.`;
      }
      return { inputs: { kind, n, s, xbar, mu0, c1, c2 }, stem, options, explain };
    } });

  /* 10. Test of a correlation coefficient */
  QB.family({ id: 'l1a-corr-test', level: 1, subject: 'quant', topic: 'l1-hypothesis-testing', difficulty: 2, count: 40,
    make(r) {
      const n = r.pick([20, 24, 30, 36, 48, 60]), rho = r.step(-0.65, 0.65, 0.01);
      if (Math.abs(rho) < 0.15) return null;
      const t = rho * Math.sqrt(n - 2) / Math.sqrt(1 - rho * rho);
      const a = r.pick(FIRMS); let b = r.pick(FIRMS); if (b === a) return null;
      const pair = r.pick([
        `monthly returns on ${a} and ${b} shares over ${n} months`,
        `quarterly sales growth of ${a} and changes in consumer confidence over ${n} quarters`,
        `weekly returns on a gold fund and an equity index over ${n} weeks`,
        `annual GDP growth and earnings growth of ${a} across ${n} years`
      ]);
      const stem = `The sample correlation between ${pair} is ${F.n(rho, 2)}. ` +
        r.pick(['The t-statistic for testing whether the population correlation is zero is closest to:', 'To test H0: ρ = 0, the test statistic is closest to:']);
      return { inputs: { n, rho }, stem, answer: t, fmt: n2,
        distractors: [
          { value: rho * Math.sqrt(n) / Math.sqrt(1 - rho * rho), tag: 'input', why: `This uses n = ${n}. The test has n − 2 = ${n - 2} degrees of freedom.` },
          { value: rho * Math.sqrt(n - 2) / (1 - rho * rho), tag: 'formula', why: 'This leaves out the square root in the denominator: divide by √(1 − r²).' }
        ],
        explain: `t = ${F.n(rho, 2)} × √${n - 2} ÷ √(1 − ${F.n(Math.abs(rho), 2)}²) = ${F.n(rho * Math.sqrt(n - 2), 4)} ÷ ${F.n(Math.sqrt(1 - rho * rho), 4)} = ${n2(t)}.` };
    } });

  /* ============================ ECONOMICS ============================ */
  /* Approximate units per USD, and whether the market quotes the currency as "X per USD" (true) or "USD per X" (false) */
  const FXL = { EUR: [0.92, false], GBP: [0.79, false], AUD: [1.52, false], INR: [83.2, true], JPY: [149.5, true], CHF: [0.88, true], SGD: [1.34, true], CAD: [1.36, true] };
  const fxd = v => v >= 20 ? 2 : v >= 0.1 ? 4 : 6;
  const fx = v => F.n(v, fxd(Math.abs(v)));

  /* 11. Cross rates */
  QB.family({ id: 'l1a-fx-cross', level: 1, subject: 'economics', topic: 'l1-fx-cross-rates', difficulty: 2, count: 40,
    make(r) {
      const names = Object.keys(FXL), A = r.pick(names), B = r.pick(names);
      if (A === B) return null;
      const quote = X => { const per = FXL[X][0] * (1 + r.step(-4, 4, 0.1) / 100); const xPerUsd = r.next() < 0.75 ? FXL[X][1] : !FXL[X][1]; const v = xPerUsd ? per : 1 / per; return { v: rd(v, fxd(v)), xPerUsd }; };
      const qa = quote(A), qb = quote(B), q1 = qa.v, q2 = qb.v;
      const aPerUsd = qa.xPerUsd ? q1 : 1 / q1, bPerUsd = qb.xPerUsd ? q2 : 1 / q2;
      const ans = aPerUsd / bPerUsd;
      const cands = [q1 * q2, q1 / q2, q2 / q1, 1 / (q1 * q2)];
      const others = cands.filter(v => !tooClose(v, ans, 1e-9) && !tooClose(v, 1 / ans, 1e-9));
      const wrongOp = others.find(v => tooClose(v, q1 * q2, 1e-9)) || others[0];
      if (wrongOp == null) return null;
      const say = (X, q) => q.xPerUsd ? `${fx(q.v)} ${X} per USD` : `${fx(q.v)} USD per ${X}`;
      const who = r.pick(PEOPLE), firm = r.pick(FIRMS);
      const stem = r.pick([
        `A dealer quotes ${say(A, qa)} and ${say(B, qb)}. The ${A}/${B} cross rate, in ${A} per ${B}, is closest to:`,
        `${poss(firm)} treasury desk sees spot rates of ${say(A, qa)} and ${say(B, qb)}. The number of ${A} needed to buy one ${B} is closest to:`,
        `${who} is paid in ${B} and spends in ${A}. Spot quotes are ${say(A, qa)} and ${say(B, qb)}. The spot rate in ${A} per ${B} is closest to:`
      ]);
      const how = (X, q) => q.xPerUsd ? `${X} per USD = ${fx(q.v)}` : `${X} per USD = 1 ÷ ${fx(q.v)} = ${F.n(1 / q.v, 4)}`;
      return { inputs: { q1, a1: qa.xPerUsd, q2, b1: qb.xPerUsd }, stem, answer: ans, fmt: fx,
        distractors: [
          { value: 1 / ans, tag: 'misread', why: `This is the rate the other way round: ${B} per ${A}, not ${A} per ${B}.` },
          { value: wrongOp, tag: 'formula', why: 'The two quotes are combined the wrong way, so the US dollar does not cancel. Write each quote with its units first.' }
        ],
        explain: `${how(A, qa)}; ${how(B, qb)}. ${A} per ${B} = (${A} per USD) ÷ (${B} per USD) = ${fx(ans)}; the USD cancels.` };
    } });

  /* Pairs for forwards: price currency per base currency, spot level, interest-rate ranges (%) */
  const FWD = [
    { p: 'USD', b: 'EUR', s: 1.08, ip: [4.0, 5.5], ib: [2.0, 3.5] },
    { p: 'INR', b: 'USD', s: 83.2, ip: [6.0, 7.5], ib: [4.0, 5.5] },
    { p: 'JPY', b: 'USD', s: 149.5, ip: [0.1, 1.0], ib: [4.0, 5.5] },
    { p: 'USD', b: 'GBP', s: 1.26, ip: [3.5, 5.5], ib: [3.5, 5.5] },
    { p: 'CHF', b: 'USD', s: 0.88, ip: [0.25, 1.5], ib: [4.0, 5.5] },
    { p: 'SGD', b: 'USD', s: 1.34, ip: [2.5, 3.75], ib: [4.0, 5.5] },
    { p: 'USD', b: 'AUD', s: 0.66, ip: [4.0, 5.5], ib: [3.25, 4.5] },
    { p: 'INR', b: 'EUR', s: 90.1, ip: [6.0, 7.5], ib: [2.0, 3.5] }
  ];

  /* 12. Forward rate from covered interest parity (actual/360) */
  QB.family({ id: 'l1a-fx-forward', level: 1, subject: 'economics', topic: 'l1-fx-cross-rates', difficulty: 2, count: 40,
    make(r) {
      const P = r.pick(FWD), d = fxd(P.s);
      const S = rd(P.s * (1 + r.step(-4, 4, 0.1) / 100), d);
      const ip = r.step(P.ip[0], P.ip[1], 0.05), ib = r.step(P.ib[0], P.ib[1], 0.05);
      const days = r.pick([30, 60, 90, 180, 270]), tau = days / 360;
      if (Math.abs(ip - ib) * tau < 0.3) return null;
      const Fw = S * (1 + ip / 100 * tau) / (1 + ib / 100 * tau);
      const inv = S * (1 + ib / 100 * tau) / (1 + ip / 100 * tau);
      const full = S * (1 + ip / 100) / (1 + ib / 100);
      const term = { 30: 'one-month', 60: 'two-month', 90: 'three-month', 180: 'six-month', 270: 'nine-month' }[days];
      const stem = r.pick([
        `The spot rate is ${F.n(S, d)} ${P.p} per ${P.b}. ${term[0].toUpperCase() + term.slice(1)} (${days}-day) interest rates are ${p2(ip)} for ${P.p} and ${p2(ib)} for ${P.b}, both annualised on an actual/360 basis. The ${days}-day forward rate, in ${P.p} per ${P.b}, is closest to:`,
        `${r.pick(FIRMS)} must pay ${P.b} in ${days} days and wants to lock in the rate. Spot is ${F.n(S, d)} ${P.p} per ${P.b}; ${days}-day rates are ${p2(ib)} (${P.b}) and ${p2(ip)} (${P.p}), quoted annually on an actual/360 basis. The no-arbitrage forward rate in ${P.p} per ${P.b} is closest to:`
      ]);
      return { inputs: { S, ip, ib, days }, stem, answer: Fw, fmt: v => F.n(v, d),
        distractors: [
          { value: inv, tag: 'sign', why: `This puts the ${P.b} rate on top. The price currency's rate (${P.p}) goes in the numerator.` },
          { value: full, tag: 'formula', why: `This uses full-year rates. Scale each rate by ${days}/360 first.` }
        ],
        explain: `F = ${F.n(S, d)} × (1 + ${F.n(ip / 100, 4)} × ${days}/360) ÷ (1 + ${F.n(ib / 100, 4)} × ${days}/360) = ${F.n(S, d)} × ${F.n(1 + ip / 100 * tau, 6)} ÷ ${F.n(1 + ib / 100 * tau, 6)} = ${F.n(Fw, d)}.` };
    } });

  /* 13. Forward points: points to outright, or outright to points */
  QB.family({ id: 'l1a-fx-points', level: 1, subject: 'economics', topic: 'l1-fx-cross-rates', difficulty: 1, count: 40,
    make(r) {
      const P = r.pick(FWD), d = fxd(P.s), tick = Math.pow(10, -d), wrongTick = d === 4 ? 1e-3 : 1e-4;
      const S = rd(P.s * (1 + r.step(-4, 4, 0.1) / 100), d);
      const [term, T] = r.pick([['one-month', 1 / 12], ['three-month', 0.25], ['six-month', 0.5], ['one-year', 1]]);
      const pts = Math.round(S * (r.bool() ? 1 : -1) * r.step(0.5, 6, 0.25) / 100 * T / tick);
      if (Math.abs(pts) < 5) return null;
      const pair = `${P.p} per ${P.b}`;
      if (r.bool()) {
        const Fw = S + pts * tick;
        const stem = r.pick([
          `Spot is ${F.n(S, d)} ${pair}, and the ${term} forward points are ${pts > 0 ? '+' : '−'}${n0(Math.abs(pts))}. The ${term} outright forward rate is closest to:`,
          `A bank quotes ${pair} at ${F.n(S, d)} spot with ${term} forward points of ${pts > 0 ? '+' : '−'}${n0(Math.abs(pts))}. The ${term} forward rate is closest to:`
        ]);
        return { inputs: { mode: 'outright', S, pts, d }, stem, answer: Fw, fmt: v => F.n(v, d),
          distractors: [
            { value: S - pts * tick, tag: 'sign', why: `The points are ${pts > 0 ? 'positive, so they are added to' : 'negative, so they are taken off'} spot.` },
            { value: S + pts * wrongTick, tag: 'input', why: `Points are in the last quoted decimal place of this pair: one point = ${F.n(tick, d)}.` }
          ],
          explain: `${n0(Math.abs(pts))} points × ${F.n(tick, d)} = ${F.n(Math.abs(pts) * tick, d)}. Forward = ${F.n(S, d)} ${pts > 0 ? '+' : '−'} ${F.n(Math.abs(pts) * tick, d)} = ${F.n(Fw, d)}.` };
      }
      const Fw = rd(S + pts * tick, d);
      const points = (Fw - S) / tick;
      const stem = `${r.pick(['A dealer', `${poss(r.pick(FIRMS))} bank`, 'A currency broker'])} quotes ${pair} at ${F.n(S, d)} spot and ${F.n(Fw, d)} for ${term} delivery. The ${term} forward points are closest to:`;
      return { inputs: { mode: 'points', S, Fw, d }, stem, answer: points, fmt: v => (v > 0 ? '+' : '') + F.n(v, 1),
        distractors: [
          { value: -points, tag: 'sign', why: 'This takes forward from spot. Points = forward − spot.' },
          { value: (Fw - S) / wrongTick, tag: 'input', why: `Points are in the last quoted decimal place of this pair: one point = ${F.n(tick, d)}.` }
        ],
        explain: `Points = (${F.n(Fw, d)} − ${F.n(S, d)}) ÷ ${F.n(tick, d)} = ${(points > 0 ? '+' : '') + F.n(points, 1)}.` };
    } });

  /* 14. Percentage change in a currency's value: the sign and base trap */
  QB.family({ id: 'l1a-fx-pct-change', level: 1, subject: 'economics', topic: 'l1-fx-cross-rates', difficulty: 3, count: 40,
    make(r) {
      const P = r.pick(FWD), d = fxd(P.s);
      const S0 = rd(P.s * (1 + r.step(-4, 4, 0.1) / 100), d), mv = r.step(-12, 12, 0.5);
      if (Math.abs(mv) < 2) return null;
      const S1 = rd(S0 * (1 + mv / 100), d);
      const lead = r.pick([`Over the year, the spot rate moved from ${F.n(S0, d)} to ${F.n(S1, d)} ${P.p} per ${P.b}.`,
        `${r.pick(PEOPLE)} notes that ${P.p} per ${P.b} went from ${F.n(S0, d)} at the start of the quarter to ${F.n(S1, d)} at the end.`]);
      if (r.bool()) {
        const ans = (S1 / S0 - 1) * 100;
        return { inputs: { S0, S1, ask: 'base' }, stem: `${lead} The percentage change in the value of the ${P.b} against the ${P.p} is closest to:`, answer: ans, fmt: p2, difficulty: 2,
          distractors: [
            { value: (S0 / S1 - 1) * 100, tag: 'misread', why: `This is the change for the ${P.p}. The quote is ${P.p} per ${P.b}, so the ${P.b} gains when the number rises.` },
            { value: (S1 - S0) / S1 * 100, tag: 'input', why: 'This divides by the ending rate. Measure the change from the starting rate.' }
          ],
          explain: `The ${P.b} is the base currency, so its value moves with the quote: ${F.n(S1, d)} ÷ ${F.n(S0, d)} − 1 = ${p2(ans)}.` };
      }
      const ans = (S0 / S1 - 1) * 100;
      return { inputs: { S0, S1, ask: 'price' }, stem: `${lead} The percentage change in the value of the ${P.p} against the ${P.b} is closest to:`, answer: ans, fmt: p2,
        distractors: [
          { value: (S1 / S0 - 1) * 100, tag: 'misread', why: `This is the change for the ${P.b}, the base currency. The ${P.p} moves the other way.` },
          { value: -(S1 / S0 - 1) * 100, tag: 'sign', why: `This just flips the sign of the ${P.b}’s change. Invert the quotes: (1 ÷ ${F.n(S1, d)}) ÷ (1 ÷ ${F.n(S0, d)}) − 1.` }
        ],
        explain: `The ${P.p} is the price currency, so invert the quote: ${F.n(S0, d)} ÷ ${F.n(S1, d)} − 1 = ${p2(ans)}.` };
    } });

  /* ===================== FINANCIAL STATEMENT ANALYSIS ===================== */

  /* 15. Inventory: FIFO, weighted average, LIFO (US GAAP) */
  QB.family({ id: 'l1a-inventory', level: 1, subject: 'fsa', topic: 'l1-inventory', difficulty: 2, count: 40,
    make(r) {
      const u = [r.step(100, 800, 50), r.step(100, 900, 50), r.step(100, 900, 50)];
      const up = r.next() < 0.75 ? 1 : -1;
      const c0 = r.step(8, 40, 0.5), c = [c0, rd(c0 + up * r.step(0.5, 4, 0.25), 2)]; c.push(rd(c[1] + up * r.step(0.5, 4, 0.25), 2));
      if (c.some(x => x <= 0)) return null;
      const tot = u[0] + u[1] + u[2], sold = r.step(u[0] + 50, tot - 50, 50);
      if (sold <= u[0] || sold >= tot) return null;
      const cost = u[0] * c[0] + u[1] * c[1] + u[2] * c[2];
      const fifoC = (() => { let left = sold, s = 0; for (let k = 0; k < 3; k++) { const q = Math.min(left, u[k]); s += q * c[k]; left -= q; } return s; })();
      const lifoC = (() => { let left = sold, s = 0; for (let k = 2; k >= 0; k--) { const q = Math.min(left, u[k]); s += q * c[k]; left -= q; } return s; })();
      const avg = cost / tot, wacC = avg * sold, simple = (c[0] + c[1] + c[2]) / 3;
      const end = tot - sold;
      const V = { 'fifo-cogs': fifoC, 'fifo-ei': cost - fifoC, 'wac-cogs': wacC, 'wac-ei': cost - wacC, 'lifo-cogs': lifoC, 'lifo-ei': cost - lifoC };
      const ask = r.pick(['fifo-cogs', 'fifo-ei', 'wac-cogs', 'wac-ei', 'lifo-cogs']);
      const firm = r.pick(FIRMS), [m1, m2] = r.pick([['March', 'September'], ['February', 'July'], ['April', 'October'], ['May', 'November']]);
      const method = { fifo: 'first-in, first-out (FIFO)', wac: 'weighted average cost', lifo: 'last-in, first-out (LIFO)' }[ask.split('-')[0]];
      const gaap = ask.startsWith('lifo') ? 'US GAAP' : r.pick(['IFRS', 'IFRS', 'US GAAP']);
      const what = ask.endsWith('cogs') ? 'cost of goods sold' : 'ending inventory';
      const stem = `${firm} reports under ${gaap} and uses the ${method} method with a periodic system. It began the year with ${n0(u[0])} units costing ${n2(c[0])} each, ` +
        `bought ${n0(u[1])} units at ${n2(c[1])} in ${m1} and ${n0(u[2])} units at ${n2(c[2])} in ${m2}, and sold ${n0(sold)} units. Its ${what} for the year is closest to:`;
      const isC = ask.endsWith('cogs');
      const dist = {
        'fifo-cogs': [{ value: V['wac-cogs'], tag: 'input', why: `This uses the weighted-average cost of ${F.n(avg, 4)} a unit. FIFO charges the oldest costs first.` },
                      { value: V['lifo-cogs'], tag: 'misread', why: 'This takes the newest units first, which is LIFO.' }],
        'fifo-ei': [{ value: V['lifo-ei'], tag: 'misread', why: 'This keeps the oldest units in stock, which is LIFO. FIFO leaves the newest units.' },
                    { value: V['wac-ei'], tag: 'input', why: `This values the ${n0(end)} units left at the weighted-average cost of ${F.n(avg, 4)}.` }],
        'wac-cogs': [{ value: simple * sold, tag: 'formula', why: 'This averages the three unit prices without weighting by units bought.' },
                     { value: V['fifo-cogs'], tag: 'misread', why: 'This charges the oldest costs first, which is FIFO.' }],
        'wac-ei': [{ value: simple * end, tag: 'formula', why: 'This averages the three unit prices without weighting by units bought.' },
                   { value: V['fifo-ei'], tag: 'misread', why: 'This keeps the newest costs in stock, which is FIFO.' }],
        'lifo-cogs': [{ value: V['fifo-cogs'], tag: 'misread', why: 'This takes the oldest units first, which is FIFO.' },
                      { value: V['wac-cogs'], tag: 'input', why: `This uses the weighted-average cost of ${F.n(avg, 4)} a unit.` }]
      }[ask];
      let explain;
      const layers = order => { let left = isC ? sold : end, parts = []; for (const k of order) { const q = Math.min(left, u[k]); if (q > 0) parts.push(`${n0(q)} × ${n2(c[k])}`); left -= q; } return parts.join(' + '); };
      if (ask === 'fifo-cogs') explain = `FIFO sells the oldest units first: ${layers([0, 1, 2])} = ${n2(fifoC)}.`;
      else if (ask === 'fifo-ei') explain = `FIFO leaves the newest ${n0(end)} units in stock: ${layers([2, 1, 0])} = ${n2(cost - fifoC)}.`;
      else if (ask === 'lifo-cogs') explain = `LIFO sells the newest units first: ${layers([2, 1, 0])} = ${n2(lifoC)}.`;
      else explain = `Total cost ${n2(cost)} ÷ ${n0(tot)} units = ${F.n(avg, 4)} a unit. ${isC ? 'COGS' : 'Ending inventory'} = ${n0(isC ? sold : end)} × ${F.n(avg, 4)} = ${n2(V[ask])}.`;
      return { inputs: { u, c, sold, ask }, stem, answer: V[ask], fmt: n2, distractors: dist, explain };
    } });

  /* 16. Double-declining-balance vs straight-line */
  function ddbSteps(C, rate, years) {
    let ca = C, out = '';
    for (let y = 1; y <= years; y++) { const dep = ca * rate; out += `Year ${y}: ${n0(ca)} × ${F.pct(rate * 100, 2)} = ${n0(dep)}, leaving ${n0(ca - dep)}. `; ca -= dep; }
    return out;
  }
  QB.family({ id: 'l1a-depreciation', level: 1, subject: 'fsa', topic: 'l1-long-lived-assets', difficulty: 2, count: 40,
    make(r) {
      const C = r.step(50000, 900000, 10000), n = r.int(4, 10), S = rd(C * r.step(0.05, 0.2, 0.01) / 1000, 0) * 1000, rate = 2 / n;
      const k = r.pick([2, 2, 3]);
      const ca = j => C * Math.pow(1 - rate, j);
      if (ca(k) < S) return null;
      const ddbK = ca(k - 1) * rate, sl = (C - S) / n;
      const asset = r.pick(['a machine', 'delivery vehicles', 'a packaging line', 'IT servers', 'a kiln', 'testing equipment']);
      const firm = r.pick(FIRMS), cur = r.pick(CCYS);
      const lead = `${firm} buys ${asset} for ${cur} ${n0(C)}, with a useful life of ${n} years and a residual value of ${cur} ${n0(S)}. It uses the double-declining-balance method.`;
      if (r.bool()) {
        return { inputs: { ask: 'dep', C, S, n, k }, stem: `${lead} Depreciation in year ${k} is closest to:`, answer: ddbK, fmt: n0,
          distractors: [
            { value: sl, tag: 'misread', why: 'This is the straight-line charge, (cost − residual) ÷ life.' },
            { value: C * rate, tag: 'formula', why: 'This applies the rate to the original cost again. DDB applies it to the opening carrying amount each year.' }
          ],
          explain: `Rate = 2 ÷ ${n} = ${F.pct(rate * 100, 2)}. ${ddbSteps(C, rate, k - 1)}Year ${k}: ${n0(ca(k - 1))} × ${F.pct(rate * 100, 2)} = ${n0(ddbK)}.` };
      }
      const ddbWrong = C - (C - S) * (1 - Math.pow(1 - rate, k));
      return { inputs: { ask: 'ca', C, S, n, k }, stem: `${lead} Its carrying amount at the end of year ${k} is closest to:`, answer: ca(k), fmt: n0,
        distractors: [
          { value: C - k * sl, tag: 'misread', why: 'This uses straight-line depreciation of (cost − residual) ÷ life each year.' },
          { value: ddbWrong, tag: 'formula', why: 'This deducts the residual value before applying the rate. DDB ignores residual value until the floor.' }
        ],
        explain: `Rate = 2 ÷ ${n} = ${F.pct(rate * 100, 2)}. ${ddbSteps(C, rate, k)}That is still above the residual value of ${n0(S)}, which DDB ignores until the floor.` };
    } });

  /* 17. Impairment under IFRS */
  QB.family({ id: 'l1a-impairment', level: 1, subject: 'fsa', topic: 'l1-long-lived-assets', difficulty: 2, count: 40,
    make(r) {
      const n = r.int(5, 12), dep = r.step(5000, 80000, 1000), C = n * dep, k = r.int(1, n - 2);
      const CA = C - k * dep;
      const rec = rd(CA * r.step(0.55, 0.92, 0.01) / 1000, 0) * 1000;
      const low = rd(rec * r.step(0.72, 0.96, 0.01) / 1000, 0) * 1000;
      if (!(rec < CA) || !(low < rec)) return null;
      const fvFirst = r.bool();
      const fvlcs = fvFirst ? rec : low, viu = fvFirst ? low : rec;
      const firm = r.pick(FIRMS), asset = r.pick(['a production line', 'a fleet of trucks', 'a cold-storage unit', 'a factory building', 'mining equipment']);
      const lead = `${firm} reports under IFRS. It bought ${asset} ${k} year${k > 1 ? 's' : ''} ago for ${n0(C)}, depreciating it straight-line over ${n} years with no residual value. ` +
        `At the year-end it has a fair value less costs to sell of ${n0(fvlcs)} and a value in use of ${n0(viu)}.`;
      if (r.bool()) {
        return { inputs: { ask: 'loss', C, n, k, fvlcs, viu }, stem: `${lead} The impairment loss is closest to:`, answer: CA - rec, fmt: n0, difficulty: 2,
          distractors: [
            { value: CA - low, tag: 'input', why: 'This writes the asset down to the lower of the two values. The recoverable amount is the higher one.' },
            { value: C - rec, tag: 'misread', why: 'This starts from the original cost. Compare the recoverable amount with the carrying amount after depreciation.' }
          ],
          explain: `Carrying amount = ${n0(C)} − ${k} × ${n0(dep)} = ${n0(CA)}. Recoverable amount = higher of ${n0(fvlcs)} and ${n0(viu)} = ${n0(rec)}. Loss = ${n0(CA)} − ${n0(rec)} = ${n0(CA - rec)}.` };
      }
      const left = n - k;
      return { inputs: { ask: 'dep', C, n, k, fvlcs, viu }, stem: `${lead} After recognising any impairment, depreciation for next year is closest to:`, answer: rec / left, fmt: n0, difficulty: 3,
        distractors: [
          { value: dep, tag: 'formula', why: 'This keeps the old charge. After an impairment, the new carrying amount is spread over the remaining life.' },
          { value: low / left, tag: 'input', why: 'This writes the asset down to the lower of the two values. The recoverable amount is the higher one.' }
        ],
        explain: `Carrying amount = ${n0(C)} − ${k} × ${n0(dep)} = ${n0(CA)}, above the recoverable amount of ${n0(rec)}, so write down to ${n0(rec)}. Next year: ${n0(rec)} ÷ ${left} remaining years = ${n0(rec / left)}.` };
    } });

  /* 18. Deferred tax from carrying amount vs tax base (signed: + liability, − asset) */
  const dtFmt = v => (v >= 0 ? 'Deferred tax liability of ' : 'Deferred tax asset of ') + n0(Math.abs(v));
  QB.family({ id: 'l1a-deferred-tax', level: 1, subject: 'fsa', topic: 'l1-deferred-tax', difficulty: 2, count: 40,
    make(r) {
      const firm = r.pick(FIRMS);
      if (r.next() < 0.65) {
        const na = r.pick([4, 5, 6, 8, 10]), nt = r.pick([2, 3, 4, 5, 6, 8, 10, 12]);
        if (na === nt) return null;
        const k = r.int(2, Math.min(na, nt) - 1);
        if (k < 2) return null;
        const C = r.step(40000, 960000, 10000);
        const tNow = r.pick([25, 30, 21, 28]), change = r.next() < 0.35, tFut = change ? tNow + r.pick([-5, -3, 2, 4]) : tNow;
        const CA = C - k * C / na, TB = C - k * C / nt, dt = (CA - TB) * tFut / 100;
        const oneYear = (C / nt - C / na) * tFut / 100;
        const rateTxt = change ? `The current tax rate is ${tNow}%, and a rate of ${tFut}% has been enacted for future years.` : `The tax rate is ${tNow}%.`;
        const stem = `${firm} buys equipment for ${n0(C)}. In its accounts it depreciates the equipment straight-line over ${na} years with no residual value; ` +
          `the tax authority allows straight-line deductions over ${nt} years. ${rateTxt} At the end of year ${k}, the company's deferred tax position on the equipment is closest to:`;
        const second = change
          ? { value: (CA - TB) * tNow / 100, tag: 'input', why: `This uses the current rate of ${tNow}%. Deferred tax is measured at the rate enacted for when the difference reverses, ${tFut}%.` }
          : { value: oneYear, tag: 'formula', why: `This uses only one year's difference in depreciation. The balance reflects the cumulative difference over ${k} years.` };
        return { inputs: { kind: 'asset', C, na, nt, k, t: tFut }, stem, answer: dt, fmt: dtFmt, difficulty: change ? 3 : 2,
          distractors: [
            { value: -dt, tag: 'sign', why: CA > TB ? 'The carrying amount is above the tax base, so more tax is due later: a liability.' : 'The tax base is above the carrying amount, so less tax is due later: an asset.' },
            second
          ],
          explain: `Carrying amount = ${n0(C)} − ${k} × ${n0(C / na)} = ${n0(CA)}; tax base = ${n0(C)} − ${k} × ${n0(C / nt)} = ${n0(TB)}. ` +
            `Difference ${n0(Math.abs(CA - TB))} × ${tFut}% = ${n0(Math.abs(dt))}; ${CA > TB ? 'carrying amount above tax base for an asset gives a liability' : 'tax base above carrying amount for an asset gives an asset'}.` };
      }
      const O = r.step(0, 300, 10) * 100, E = r.step(100, 900, 10) * 100, Pd = r.step(50, 700, 10) * 100, t = r.pick([25, 30, 21, 28]);
      const L = O + E - Pd;
      if (L <= 0 || Pd >= O + E || Math.abs(L - E) < 100) return null;
      const dt = -L * t / 100;
      const stem = `${firm} sells products with a two-year warranty. Its warranty provision was ${n0(O)} at the start of the year; it recognised a warranty expense of ${n0(E)} and paid claims of ${n0(Pd)} during the year. ` +
        `Warranty costs are tax-deductible only when paid, and the tax rate is ${t}%. The deferred tax position arising from the warranty provision at the year-end is closest to:`;
      return { inputs: { kind: 'warranty', O, E, Pd, t }, stem, answer: dt, fmt: dtFmt, difficulty: 2,
        distractors: [
          { value: -dt, tag: 'sign', why: 'The provision will give tax deductions when the claims are paid, so it reduces future tax: an asset, not a liability.' },
          { value: -E * t / 100, tag: 'input', why: `This uses the year's expense. Deferred tax depends on the closing provision, ${n0(L)}.` }
        ],
        explain: `Closing provision = ${n0(O)} + ${n0(E)} − ${n0(Pd)} = ${n0(L)}; its tax base is 0 because the deduction comes on payment. Deferred tax asset = ${n0(L)} × ${t}% = ${n0(-dt)}.` };
    } });

  /* 19. Cash flow from operations, indirect method */
  QB.family({ id: 'l1a-cfo-indirect', level: 1, subject: 'fsa', topic: 'l1-cash-flow-indirect', difficulty: 2, count: 40,
    make(r) {
      const NI = r.step(40, 900, 5), D = r.step(10, 200, 5), g = r.step(-30, 40, 1);
      if (g === 0) return null;
      const bal = () => { const o = r.step(50, 600, 5); return [o, o + r.step(-60, 60, 5)]; };
      const AR = bal(), INV = bal(), AP = bal();
      if (AR[1] <= 0 || INV[1] <= 0 || AP[1] <= 0) return null;
      const dAR = AR[1] - AR[0], dI = INV[1] - INV[0], dAP = AP[1] - AP[0];
      const wc = -dAR - dI + dAP;
      if (wc === 0) return null;
      const cfo = NI + D - g + wc;
      const gl = g > 0 ? `a gain of ${n0(g)} on the sale of equipment` : `a loss of ${n0(-g)} on the sale of equipment`;
      const mv = (name, x) => `${name} ${x[1] > x[0] ? 'rose' : x[1] < x[0] ? 'fell' : 'stayed'} ${x[1] === x[0] ? 'at ' + n0(x[0]) : 'from ' + n0(x[0]) + ' to ' + n0(x[1])}`;
      const firm = r.pick(FIRMS);
      const parts = r.shuffle([mv('accounts receivable', AR), mv('inventory', INV), mv('accounts payable', AP)]);
      const stem = `${firm} reported net income of ${n0(NI)} (in millions), after depreciation of ${n0(D)} and ${gl}. During the year ${andList(parts)}. ` +
        r.pick(['Cash flow from operating activities is closest to:', 'Using the indirect method, operating cash flow is closest to:']);
      const sg = v => (v >= 0 ? '+ ' : '− ') + n0(Math.abs(v));
      return { inputs: { NI, D, g, AR, INV, AP }, stem, answer: cfo, fmt: n0,
        distractors: [
          { value: NI + D - g - wc, tag: 'sign', why: 'This flips the working-capital signs. More receivables or inventory use cash; more payables provide it.' },
          { value: NI + D + g + wc, tag: 'formula', why: g > 0 ? 'This adds the gain back like depreciation. A gain is taken out, because the sale proceeds belong in investing activities.' : 'This takes the loss off again. A loss is added back, because it used no operating cash.' }
        ],
        explain: `${n0(NI)} + ${n0(D)} ${g > 0 ? '− ' + n0(g) + ' gain' : '+ ' + n0(-g) + ' loss'} ${sg(-dAR)} (receivables) ${sg(-dI)} (inventory) ${sg(dAP)} (payables) = ${n0(cfo)}.` };
    } });

  /* ========================= CORPORATE FINANCE ========================= */

  /* 20. NPV of a project */
  QB.family({ id: 'l1a-npv', level: 1, subject: 'corporate', topic: 'l1-npv-irr', difficulty: 2, count: 40,
    make(r) {
      const n = r.int(3, 4), I = r.step(100, 2000, 10), k = r.step(6, 16, 0.5), i = k / 100;
      const cf = []; for (let t = 0; t < n; t++) cf.push(rd(I / n * r.step(0.85, 1.6, 0.01), 0));
      const pv = cf.reduce((a, c, t) => a + c / Math.pow(1 + i, t + 1), 0);
      const npv = pv - I;
      if (Math.abs(npv) < 0.02 * I) return null;
      const late = cf.reduce((a, c, t) => a + c / Math.pow(1 + i, t + 2), 0) - I;
      const plain = cf.reduce((a, c) => a + c, 0) - I;
      const firm = r.pick(FIRMS), proj = r.pick(['a new warehouse', 'an automated packing line', 'a solar installation', 'a software platform', 'a second retail outlet', 'a fleet upgrade']);
      const stem = `${firm} is considering ${proj} costing ${n0(I)} today (in thousands). Expected after-tax cash flows are ${andList(cf.map((c, t) => n0(c) + ' in year ' + (t + 1)))}. ` +
        r.pick([`At a cost of capital of ${F.pct(k, 1)}, the project’s NPV is closest to:`, `If the required return is ${F.pct(k, 1)}, the net present value is closest to:`]);
      return { inputs: { I, cf, k }, stem, answer: npv, fmt: n2,
        distractors: [
          { value: plain, tag: 'formula', why: 'This adds the cash flows without discounting them.' },
          { value: late, tag: 'misread', why: 'This discounts each cash flow one year too many. The year-1 flow is discounted once.' }
        ],
        explain: `PV of inflows = ${cf.map((c, t) => n0(c) + ' ÷ ' + F.n(1 + i, 3) + (t ? '^' + (t + 1) : '')).join(' + ')} = ${n2(pv)}. NPV = ${n2(pv)} − ${n0(I)} = ${n2(npv)}.` };
    } });

  /* 21. IRR with a salvage value in the final year */
  function irrOf(I, flows) {
    let lo = -0.9, hi = 1.5;
    const npv = x => flows.reduce((a, c, t) => a + c / Math.pow(1 + x, t + 1), 0) - I;
    if (npv(lo) * npv(hi) > 0) return NaN;
    for (let j = 0; j < 200; j++) { const mid = (lo + hi) / 2; if (npv(mid) > 0) lo = mid; else hi = mid; }
    return (lo + hi) / 2 * 100;
  }
  QB.family({ id: 'l1a-irr', level: 1, subject: 'corporate', topic: 'l1-npv-irr', difficulty: 3, count: 40,
    make(r) {
      const n = r.int(3, 4), I = r.step(200, 3000, 10);
      const cf = []; for (let t = 0; t < n; t++) cf.push(rd(I / n * r.step(0.85, 1.5, 0.01), 0));
      const S = rd(I * r.step(0.1, 0.35, 0.01), 0);
      const flows = cf.slice(); flows[n - 1] += S;
      const irr = irrOf(I, flows), noS = irrOf(I, cf);
      if (!isFinite(irr) || !isFinite(noS) || irr < 4 || irr > 40 || noS < 0.5) return null;
      const avg = ((cf.reduce((a, c) => a + c, 0) + S) / I - 1) / n * 100;
      const firm = r.pick(FIRMS);
      const stem = `${firm} can buy equipment for ${n0(I)}. It is expected to generate cash flows of ${andList(cf.map(c => n0(c)))} in years 1 to ${n}, ` +
        `and to be sold for ${n0(S)} at the end of year ${n}. The project's internal rate of return is closest to:`;
      return { inputs: { I, cf, S }, stem, answer: irr, fmt: p2,
        distractors: [
          { value: noS, tag: 'misread', why: `This leaves out the ${n0(S)} sale proceeds in year ${n}.` },
          { value: avg, tag: 'formula', why: 'This is the average yearly gain on the outlay, which ignores when the cash arrives. The IRR sets NPV to zero.' }
        ],
        explain: `Year ${n} cash flow = ${n0(cf[n - 1])} + ${n0(S)} = ${n0(flows[n - 1])}. Solve ${n0(I)} = ${flows.map((c, t) => n0(c) + ' ÷ (1 + IRR)' + (t ? '^' + (t + 1) : '')).join(' + ')}: IRR = ${p2(irr)}.` };
    } });

  /* 22. Payback and discounted payback */
  QB.family({ id: 'l1a-payback', level: 1, subject: 'corporate', topic: 'l1-npv-irr', difficulty: 2, count: 40,
    make(r) {
      const I = r.step(200, 2000, 10), k = r.step(6, 14, 0.5), i = k / 100;
      const cf = []; for (let t = 0; t < 5; t++) cf.push(rd(I / 3.2 * r.step(0.6, 1.4, 0.01), 0));
      const pb = flows => { let left = I; for (let t = 0; t < flows.length; t++) { if (flows[t] >= left) return t + left / flows[t]; left -= flows[t]; } return NaN; };
      const dcf = cf.map((c, t) => c / Math.pow(1 + i, t + 1));
      const simple = pb(cf), disc = pb(dcf);
      if (!isFinite(simple) || !isFinite(disc)) return null;
      const fr = x => x - Math.floor(x);
      const firm = r.pick(FIRMS);
      const lead = `${firm} is weighing a project that costs ${n0(I)} today and returns ${andList(cf.map(c => n0(c)))} in years 1 to 5.`;
      if (r.bool()) {
        if (fr(simple) < 0.05 || fr(simple) > 0.95) return null;
        const avgPb = I / (cf.reduce((a, c) => a + c, 0) / 5);
        return { inputs: { ask: 'simple', I, cf, k }, stem: `${lead} Its payback period, in years, is closest to:`, answer: simple, fmt: n2, difficulty: 1,
          distractors: [
            { value: Math.ceil(simple), tag: 'formula', why: 'This counts whole years only. The outlay is recovered partway through the year, so add the fraction.' },
            { value: avgPb, tag: 'input', why: 'This divides the cost by the average yearly cash flow, which works only when the flows are level.' }
          ],
          explain: `After year ${Math.floor(simple)}, ${n0(I - cf.slice(0, Math.floor(simple)).reduce((a, c) => a + c, 0))} is still to recover; year ${Math.floor(simple) + 1} brings ${n0(cf[Math.floor(simple)])}. Payback = ${Math.floor(simple)} + ${n0(I - cf.slice(0, Math.floor(simple)).reduce((a, c) => a + c, 0))} ÷ ${n0(cf[Math.floor(simple)])} = ${n2(simple)} years.` };
      }
      if (fr(disc) < 0.05 || fr(disc) > 0.95) return null;
      const yrs = Math.floor(disc), rec = dcf.slice(0, yrs).reduce((a, c) => a + c, 0);
      return { inputs: { ask: 'disc', I, cf, k }, stem: `${lead} At a discount rate of ${F.pct(k, 1)}, its discounted payback period, in years, is closest to:`, answer: disc, fmt: n2, difficulty: 2,
        distractors: [
          { value: simple, tag: 'misread', why: 'This is the ordinary payback with undiscounted cash flows. Discount each flow first.' },
          { value: Math.ceil(disc), tag: 'formula', why: 'This counts whole years only. Add the fraction of the last year needed.' }
        ],
        explain: `Discounted flows: ${dcf.slice(0, yrs + 1).map(v => n2(v)).join(', ')}. After year ${yrs}, ${n2(I - rec)} is still to recover, so payback = ${yrs} + ${n2(I - rec)} ÷ ${n2(dcf[yrs])} = ${n2(disc)} years.` };
    } });

  /* 23. Cash conversion cycle from statement data */
  QB.family({ id: 'l1a-ccc', level: 1, subject: 'corporate', topic: 'l1-working-capital', difficulty: 2, count: 40,
    make(r) {
      const Rev = r.step(500, 6000, 10), COGS = rd(Rev * r.step(0.55, 0.8, 0.01), 0), Pur = rd(COGS * r.step(0.95, 1.08, 0.01), 0);
      const AR = rd(Rev * r.int(20, 75) / 365, 0), INV = rd(COGS * r.int(20, 120) / 365, 0), AP = rd(Pur * r.int(20, 90) / 365, 0);
      const dio = 365 * INV / COGS, dso = 365 * AR / Rev, dpo = 365 * AP / Pur;
      const ccc = dio + dso - dpo;
      if (Math.abs(ccc) < 5) return null;
      const firm = r.pick(FIRMS);
      const stem = `${firm} reports (in millions) revenue of ${n0(Rev)}, cost of goods sold of ${n0(COGS)} and purchases of ${n0(Pur)}. Average receivables are ${n0(AR)}, average inventory ${n0(INV)} and average payables ${n0(AP)}. ` +
        `Using a 365-day year, its cash conversion cycle is closest to:`;
      const days = v => F.n(v, 1) + ' days';
      return { inputs: { Rev, COGS, Pur, AR, INV, AP }, stem, answer: ccc, fmt: days,
        distractors: [
          { value: dio + dso + dpo, tag: 'sign', why: 'This adds the payables days. Supplier credit shortens the cycle, so subtract it.' },
          { value: 365 * INV / Rev + dso - dpo, tag: 'input', why: 'This measures inventory days against revenue. Inventory is held at cost, so use cost of goods sold.' }
        ],
        explain: `Inventory days = 365 × ${n0(INV)} ÷ ${n0(COGS)} = ${F.n(dio, 1)}; receivable days = 365 × ${n0(AR)} ÷ ${n0(Rev)} = ${F.n(dso, 1)}; payable days = 365 × ${n0(AP)} ÷ ${n0(Pur)} = ${F.n(dpo, 1)}. Cycle = ${F.n(dio, 1)} + ${F.n(dso, 1)} − ${F.n(dpo, 1)} = ${F.n(ccc, 1)} days.` };
    } });

  /* 24. Cost of forgoing a trade discount */
  QB.family({ id: 'l1a-trade-discount', level: 1, subject: 'corporate', topic: 'l1-working-capital', difficulty: 2, count: 40,
    make(r) {
      const d = r.pick([1, 1.5, 2, 2.5, 3]), x = r.pick([10, 15, 20]), y = r.pick([30, 40, 45, 60, 75, 90]);
      if (y - x < 15) return null;
      const per = d / (100 - d);
      const ear = (Math.pow(1 + per, 365 / (y - x)) - 1) * 100;
      const simple = per * 365 / (y - x) * 100;
      const useY = (Math.pow(1 + per, 365 / y) - 1) * 100;
      const firm = r.pick(FIRMS), sup = r.pick(FIRMS);
      if (firm === sup) return null;
      const terms = `${F.n(d, d % 1 ? 1 : 0)}/${x}, net ${y}`;
      const stem = r.pick([
        `${sup} sells to ${firm} on terms of ${terms}. Using a 365-day year, the cost to ${firm} of not taking the discount, as an effective annual rate, is closest to:`,
        `A supplier offers ${firm} credit terms of ${terms}. If ${firm} pays on day ${y} instead of day ${x}, the implied effective annual cost of the extra credit (365-day year) is closest to:`
      ]);
      return { inputs: { d, x, y }, stem, answer: ear, fmt: p2,
        distractors: [
          { value: simple, tag: 'formula', why: 'This annualises without compounding. The cost compounds every ' + (y - x) + ' days.' },
          { value: useY, tag: 'input', why: `This uses the full ${y} days. Skipping the discount buys only ${y - x} extra days of credit.` }
        ],
        explain: `Cost per period = ${F.n(d, 1)} ÷ ${F.n(100 - d, 1)} = ${F.pct(per * 100, 4)}; periods a year = 365 ÷ ${y - x} = ${F.n(365 / (y - x), 4)}. EAR = (1 + ${F.n(per, 6)})^${F.n(365 / (y - x), 4)} − 1 = ${p2(ear)}.` };
    } });

  /* 25. Operating, financial and total leverage */
  QB.family({ id: 'l1a-leverage', level: 1, subject: 'corporate', topic: 'l1-leverage', difficulty: 2, count: 40,
    make(r) {
      const Q = r.step(10000, 200000, 1000), P = r.step(20, 200, 1), V = rd(P * r.step(0.3, 0.75, 0.01) * 2, 0) / 2;
      const CM = Q * (P - V);
      const Fc = rd(CM * r.step(0.3, 0.75, 0.01) / 1000, 0) * 1000;
      const EBIT = CM - Fc;
      const Int = rd(EBIT * r.step(0.1, 0.6, 0.01) / 1000, 0) * 1000;
      if (EBIT <= 0 || Int <= 0 || EBIT - Int <= 0) return null;
      const t = r.pick([25, 30]);
      const DOL = CM / EBIT, DFL = EBIT / (EBIT - Int), DTL = DOL * DFL;
      const firm = r.pick(FIRMS);
      const lead = `${firm} sells ${n0(Q)} units a year at ${n2(P)} each. Variable cost is ${n2(V)} a unit, fixed operating costs are ${n0(Fc)}, interest expense is ${n0(Int)} and the tax rate is ${t}%.`;
      const ask = r.pick(['dol', 'dfl', 'dtl', 'ni', 'ebit']);
      const x = r.step(5, 20, 1);
      if (ask === 'dol') return { inputs: { ask, Q, P, V, Fc, Int, t }, stem: `${lead} Its degree of operating leverage is closest to:`, answer: DOL, fmt: n2,
        distractors: [
          { value: Q * P / EBIT, tag: 'formula', why: 'This divides sales by EBIT. Use the contribution margin, sales less variable costs.' },
          { value: DTL, tag: 'misread', why: 'This also includes interest, which gives total leverage. Operating leverage stops at EBIT.' }
        ],
        explain: `Contribution = ${n0(Q)} × (${n2(P)} − ${n2(V)}) = ${n0(CM)}; EBIT = ${n0(CM)} − ${n0(Fc)} = ${n0(EBIT)}. DOL = ${n0(CM)} ÷ ${n0(EBIT)} = ${n2(DOL)}.` };
      if (ask === 'dfl') return { inputs: { ask, Q, P, V, Fc, Int, t }, stem: `${lead} Its degree of financial leverage is closest to:`, answer: DFL, fmt: n2,
        distractors: [
          { value: EBIT / ((EBIT - Int) * (1 - t / 100)), tag: 'input', why: 'This divides by net income after tax. DFL uses EBIT − interest; the tax rate cancels out.' },
          { value: DOL, tag: 'misread', why: 'This is the degree of operating leverage, driven by fixed operating costs rather than interest.' }
        ],
        explain: `EBIT = ${n0(Q)} × (${n2(P)} − ${n2(V)}) − ${n0(Fc)} = ${n0(EBIT)}. DFL = ${n0(EBIT)} ÷ (${n0(EBIT)} − ${n0(Int)}) = ${n2(DFL)}.` };
      if (ask === 'dtl') return { inputs: { ask, Q, P, V, Fc, Int, t }, stem: `${lead} Its degree of total leverage is closest to:`, answer: DTL, fmt: n2, difficulty: 3,
        distractors: [
          { value: DOL + DFL, tag: 'formula', why: 'This adds DOL and DFL. Total leverage multiplies them.' },
          { value: DOL, tag: 'misread', why: 'This stops at operating leverage and ignores the interest cost.' }
        ],
        explain: `DOL = ${n0(CM)} ÷ ${n0(EBIT)} = ${F.n(DOL, 4)}; DFL = ${n0(EBIT)} ÷ ${n0(EBIT - Int)} = ${F.n(DFL, 4)}. DTL = ${F.n(DOL, 4)} × ${F.n(DFL, 4)} = ${n2(DTL)}.` };
      if (ask === 'ni') return { inputs: { ask, Q, P, V, Fc, Int, t, x }, stem: `${lead} If unit sales rise by ${x}%, net income will rise by closest to:`, answer: DTL * x, fmt: p2, difficulty: 3,
        distractors: [
          { value: DOL * x, tag: 'misread', why: 'This is the rise in EBIT. Interest is fixed too, so net income rises faster.' },
          { value: (DOL + DFL) * x, tag: 'formula', why: 'This adds DOL and DFL. Total leverage multiplies them.' }
        ],
        explain: `DOL = ${n0(CM)} ÷ ${n0(EBIT)} = ${F.n(DOL, 4)}; DFL = ${n0(EBIT)} ÷ ${n0(EBIT - Int)} = ${F.n(DFL, 4)}. Net income rises by ${F.n(DOL, 4)} × ${F.n(DFL, 4)} × ${x}% = ${p2(DTL * x)}.` };
      return { inputs: { ask, Q, P, V, Fc, Int, t, x }, stem: `${lead} If unit sales rise by ${x}%, operating income (EBIT) will rise by closest to:`, answer: DOL * x, fmt: p2,
        distractors: [
          { value: DTL * x, tag: 'misread', why: 'This also includes financial leverage, which affects net income, not EBIT.' },
          { value: Q * P / EBIT * x, tag: 'formula', why: 'This uses sales ÷ EBIT. Operating leverage is contribution margin ÷ EBIT.' }
        ],
        explain: `Contribution = ${n0(Q)} × (${n2(P)} − ${n2(V)}) = ${n0(CM)}; EBIT = ${n0(CM)} − ${n0(Fc)} = ${n0(EBIT)}. DOL = ${n0(CM)} ÷ ${n0(EBIT)} = ${F.n(DOL, 4)}, so EBIT rises by ${F.n(DOL, 4)} × ${x}% = ${p2(DOL * x)}.` };
    } });

  /* 26. WACC with market-value weights */
  QB.family({ id: 'l1a-wacc', level: 1, subject: 'corporate', topic: 'l1-npv-irr', difficulty: 2, count: 40,
    make(r) {
      const Db = r.step(100, 2000, 10), Dm = rd(Db * r.step(0.9, 1.08, 0.01), 0);
      const Eb = r.step(200, 3000, 10), Em = rd(Eb * r.step(1.3, 3.5, 0.1), 0);
      const hasP = r.next() < 0.35, Pm = hasP ? r.step(50, 400, 10) : 0;
      const rd_ = r.step(4, 10, 0.25), re = r.step(9, 18, 0.25), rp = hasP ? r.step(6, 10, 0.25) : 0, t = r.pick([21, 25, 30, 34]);
      if (re <= rd_ + 1) return null;
      const V = Dm + Pm + Em, Vb = Db + Pm + Eb;
      const w = (Dm * rd_ * (1 - t / 100) + Pm * rp + Em * re) / V;
      const pre = (Dm * rd_ + Pm * rp + Em * re) / V;
      const book = (Db * rd_ * (1 - t / 100) + Pm * rp + Eb * re) / Vb;
      const firm = r.pick(FIRMS);
      const pref = hasP ? ` It also has preferred stock with a market value of ${n0(Pm)} and a cost of ${p2(rp)}.` : '';
      const stem = `${poss(firm)} debt has a book value of ${n0(Db)} and a market value of ${n0(Dm)}; its equity has a book value of ${n0(Eb)} and a market value of ${n0(Em)} (in millions).${pref} ` +
        `The pre-tax cost of debt is ${p2(rd_)}, the cost of equity is ${p2(re)} and the tax rate is ${t}%. The weighted average cost of capital to use as the hurdle rate for its projects is closest to:`;
      return { inputs: { Dm, Em, Pm, rd: rd_, re, rp, t }, stem, answer: w, fmt: p2,
        distractors: [
          { value: pre, tag: 'formula', why: 'This uses the pre-tax cost of debt. Interest is tax-deductible, so use cost of debt × (1 − tax rate).' },
          { value: book, tag: 'input', why: 'This weights by book values. WACC uses market values, which reflect what investors would pay today.' }
        ],
        explain: `Weights: debt ${n0(Dm)} ÷ ${n0(V)} = ${F.pct(Dm / V * 100, 1)}${hasP ? ', preferred ' + F.pct(Pm / V * 100, 1) : ''}, equity ${F.pct(Em / V * 100, 1)}. ` +
          `WACC = ${F.n(Dm / V, 4)} × ${p2(rd_)} × (1 − ${F.n(t / 100, 2)})${hasP ? ' + ' + F.n(Pm / V, 4) + ' × ' + p2(rp) : ''} + ${F.n(Em / V, 4)} × ${p2(re)} = ${p2(w)}.` };
    } });
})();
