// Independent checks for public/js/qbank/gen-l1-a.js. Each one recomputes the answer from the meaning of the stem,
// using a different route where one exists (loops instead of closed forms, simulation instead of shortcuts).
const sum = a => a.reduce((s, x) => s + x, 0);

// Grow a balance period by period.
function compound(pv, ratePerPeriod, periods) { let b = pv; for (let k = 0; k < periods; k++) b += b * ratePerPeriod; return b; }

// Present value of a list of [time, amount] cash flows.
function pvAt(flows, i) { return flows.reduce((s, [t, c]) => s + c * Math.exp(-t * Math.log(1 + i)), 0); }

// Simulate a loan balance for a trial payment; find the payment that leaves exactly zero by bisection.
function loanPayment(P, i, N) {
  const end = pmt => { let b = P; for (let k = 0; k < N; k++) b = b * (1 + i) - pmt; return b; };
  let lo = 0, hi = P * (1 + i);
  for (let j = 0; j < 200; j++) { const mid = (lo + hi) / 2; if (end(mid) > 0) lo = mid; else hi = mid; }
  return (lo + hi) / 2;
}

// Internal rate of return by the secant method (the generator uses bisection).
function irrSecant(flows) { // flows[0] at t = 0
  const npv = x => flows.reduce((s, c, t) => s + c / Math.pow(1 + x, t), 0);
  let a = 0.05, b = 0.15, fa = npv(a), fb = npv(b);
  for (let j = 0; j < 100 && fb !== 0 && fb !== fa; j++) { const c = b - fb * (b - a) / (fb - fa); a = b; fa = fb; b = c; fb = npv(b); }
  return b;
}

// Time at which cumulative cash (spread evenly within each year) first covers the outlay, found by bisection on t.
function recoveryTime(I, flows) {
  const cum = t => { let s = 0; for (let y = 0; y < flows.length; y++) s += flows[y] * Math.min(1, Math.max(0, t - y)); return s; };
  let lo = 0, hi = flows.length;
  for (let j = 0; j < 200; j++) { const mid = (lo + hi) / 2; if (cum(mid) >= I) hi = mid; else lo = mid; }
  return (lo + hi) / 2;
}

export default {
  'l1a-fv-compound': ({ pv, rate, m, n }) => compound(pv, rate / 100 / m, m * n),

  'l1a-pv-annuity': ({ pmt, rate, n }) => pvAt(Array.from({ length: n }, (_, k) => [k + 1, pmt]), rate / 100),

  'l1a-annuity-due': ({ mode, pmt, rate, n }) => {
    const i = rate / 100;
    if (mode === 'pv') return pvAt(Array.from({ length: n }, (_, k) => [k, pmt]), i);       // payments at t = 0 .. n−1
    let bal = 0; for (let y = 0; y < n; y++) bal = (bal + pmt) * (1 + i);                    // deposit at start, then a year of interest
    return bal;
  },

  'l1a-ear': ({ mode, rate, ear, m }) => mode === 'ear'
    ? (Math.exp(m * Math.log(1 + rate / 100 / m)) - 1) * 100
    : m * (Math.exp(Math.log(1 + ear / 100) / m) - 1) * 100,

  'l1a-hpr': ({ p0, p1, inc }) => ((p1 + inc) / p0 - 1) * 100,

  'l1a-mean-return': ({ R, ask }) => ask === 'ari'
    ? sum(R) / R.length
    : (Math.exp(sum(R.map(x => Math.log(1 + x / 100))) / R.length) - 1) * 100,

  'l1a-loan-payment': ({ mode, P, rate, years }) => mode === 'annual'
    ? loanPayment(P, rate / 100, years)
    : loanPayment(P, rate / 1200, years * 12),

  'l1a-t-stat': ({ n, s, xbar, mu0 }) => (xbar - mu0) / Math.sqrt(s * s / n),

  'l1a-corr-test': ({ n, rho }) => Math.sign(rho) * Math.sqrt(rho * rho * (n - 2) / (1 - rho * rho)),

  // Convert one unit of the second currency into USD, then into the first currency.
  'l1a-fx-cross': ({ q1, a1, q2, b1 }) => {
    const usdPerB = b1 ? 1 / q2 : q2;
    const aPerUsd = a1 ? q1 : 1 / q1;
    return usdPerB * aPerUsd;
  },

  // Money trip: one unit of base currency deposited for the period must equal converting at spot,
  // depositing the price currency, and converting back at the forward.
  'l1a-fx-forward': ({ S, ip, ib, days }) => {
    const growB = 1 + ib / 100 * days / 360, growP = 1 + ip / 100 * days / 360;
    const priceAtEnd = S * growP;           // price currency from 1 base unit converted today
    return priceAtEnd / growB;              // forward = price units per base unit at the end
  },

  'l1a-fx-points': ({ mode, S, pts, Fw, d }) => {
    const tick = d === 2 ? 0.01 : 0.0001;
    return mode === 'outright' ? S + pts * tick : (Fw - S) / tick;
  },

  // Value of one base unit is the quote; value of one price unit is its reciprocal.
  'l1a-fx-pct-change': ({ S0, S1, ask }) => ask === 'base' ? (S1 - S0) / S0 * 100 : ((1 / S1) - (1 / S0)) / (1 / S0) * 100,

  // Build the stock unit by unit and take units off the front (FIFO) or back (LIFO).
  'l1a-inventory': ({ u, c, sold, ask }) => {
    const units = [];
    for (let k = 0; k < 3; k++) for (let j = 0; j < u[k]; j++) units.push(c[k]);
    const total = sum(units), method = ask.split('-')[0], cogsWanted = ask.endsWith('cogs');
    let cogs;
    if (method === 'fifo') cogs = sum(units.slice(0, sold));
    else if (method === 'lifo') cogs = sum(units.slice(units.length - sold));
    else cogs = total * sold / units.length;
    return cogsWanted ? cogs : total - cogs;
  },

  'l1a-depreciation': ({ ask, C, S, n, k }) => {
    let ca = C, dep = 0;
    for (let y = 1; y <= k; y++) { dep = Math.min(ca * 2 / n, ca - S); ca -= dep; }
    return ask === 'dep' ? dep : ca;
  },

  'l1a-impairment': ({ ask, C, n, k, fvlcs, viu }) => {
    let ca = C; for (let y = 0; y < k; y++) ca -= C / n;
    const recoverable = fvlcs > viu ? fvlcs : viu;
    const after = Math.min(ca, recoverable);
    return ask === 'loss' ? ca - after : after / (n - k);
  },

  // Signed: positive = deferred tax liability, negative = deferred tax asset.
  'l1a-deferred-tax': inp => {
    if (inp.kind === 'warranty') {
      const closing = inp.O + inp.E - inp.Pd;          // liability carrying amount; tax base 0
      return -(closing - 0) * inp.t / 100;
    }
    const { C, na, nt, k, t } = inp;
    let book = C, tax = C;
    for (let y = 0; y < k; y++) { book -= C / na; tax -= C / nt; }
    return (book - tax) * t / 100;
  },

  'l1a-cfo-indirect': ({ NI, D, g, AR, INV, AP }) => {
    const opAssets = [AR, INV], opLiabs = [AP];
    let cash = NI + D - g;
    opAssets.forEach(([o, c]) => { cash += o - c; });
    opLiabs.forEach(([o, c]) => { cash += c - o; });
    return cash;
  },

  'l1a-npv': ({ I, cf, k }) => {
    let df = 1, v = -I;
    for (const c of cf) { df /= 1 + k / 100; v += c * df; }
    return v;
  },

  'l1a-irr': ({ I, cf, S }) => {
    const flows = [-I].concat(cf); flows[flows.length - 1] += S;
    return irrSecant(flows) * 100;
  },

  'l1a-payback': ({ ask, I, cf, k }) => {
    const flows = ask === 'disc' ? cf.map((c, t) => c * Math.pow(1 + k / 100, -(t + 1))) : cf;
    return recoveryTime(I, flows);
  },

  'l1a-ccc': ({ Rev, COGS, Pur, AR, INV, AP }) => {
    const invTurn = COGS / INV, arTurn = Rev / AR, apTurn = Pur / AP;
    return 365 / invTurn + 365 / arTurn - 365 / apTurn;
  },

  // Pay (100 − d) on day x, or 100 on day y: the extra credit costs 100 / (100 − d) − 1 per (y − x) days.
  'l1a-trade-discount': ({ d, x, y }) => (Math.exp((365 / (y - x)) * Math.log(100 / (100 - d))) - 1) * 100,

  // Push unit sales up by 10% and measure the knock-on changes.
  'l1a-leverage': ({ ask, Q, P, V, Fc, Int, t, x }) => {
    const ebit = q => q * (P - V) - Fc;
    const ni = q => (ebit(q) - Int) * (1 - t / 100);
    const q0 = Q, q1 = Q * 1.1;
    const gE = ebit(q1) / ebit(q0) - 1, gN = ni(q1) / ni(q0) - 1;
    const dol = gE / 0.1, dfl = gN / gE, dtl = gN / 0.1;
    return { dol, dfl, dtl, ni: dtl * x, ebit: dol * x }[ask];
  },

  'l1a-wacc': ({ Dm, Em, Pm, rd, re, rp, t }) => {
    const parts = [[Dm, rd * (1 - t / 100)], [Pm, rp], [Em, re]];
    const cost = sum(parts.map(([v, c]) => v * c)), value = sum(parts.map(([v]) => v));
    return cost / value;
  }
};
