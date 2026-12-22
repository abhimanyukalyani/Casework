// Independent checks for public/js/qbank/gen-l1-b.js, written from what each stem asks.
// Bonds are priced cash flow by cash flow; percentages are returned in percent.
const pv = (cfs, rate) => cfs.reduce((s, cf, i) => s + cf / Math.pow(1 + rate, i + 1), 0);
const pct = x => x * 100;
export default {
  'l1b-eq-margin-call': i => i.mode === 'price'
    ? (() => { const loan = i.P0 * (1 - i.im / 100); let lo = 0, hi = i.P0; for (let k = 0; k < 200; k++) { const m = (lo + hi) / 2; ((m - loan) / m > i.mm / 100) ? hi = m : lo = m; } return (lo + hi) / 2; })()
    : (() => { const loan = 1 - i.im / 100; const trigger = loan / (1 - i.mm / 100); return pct(1 - trigger); })(),
  'l1b-eq-margin-return': i => {
    const cost = i.N * i.P0, equity = cost * i.im / 100, loan = cost - equity;
    const end = i.N * i.P1 + i.N * i.D - loan * (1 + i.rate / 100);
    return pct(end / equity - 1);
  },
  'l1b-eq-gordon': i => { const D1 = i.mode === 'paid' ? i.D * (1 + i.g / 100) : i.D; return D1 / (i.req / 100 - i.g / 100); },
  'l1b-eq-justified-pe': i => {
    const g = i.src === 'roe' ? (1 - i.p / 100) * i.roe / 100 : i.g / 100;
    const fwd = (i.p / 100) / (i.req / 100 - g);
    return i.type === 'forward' ? fwd : fwd * (1 + g);
  },
  'l1b-eq-sustainable-g': i => i.mode === 'dupont'
    ? (1 - i.p / 100) * (i.nm / 100 * i.at * i.em) * 100
    : ((i.EPS - i.DPS) / i.EPS) * i.roe,
  'l1b-eq-two-stage': i => {
    const r = i.req / 100, D1 = i.D0 * (1 + i.g1 / 100), D2 = D1 * (1 + i.g1 / 100), D3 = D2 * (1 + i.g2 / 100);
    const P2 = D3 / (r - i.g2 / 100);
    return D1 / (1 + r) + (D2 + P2) / Math.pow(1 + r, 2);
  },
  'l1b-eq-implied-return': i => { const D1 = i.mode === 'paid' ? i.D * (1 + i.g / 100) : i.D; return pct(D1 / i.P) + i.g; },
  'l1b-fi-annual-price': i => { const cfs = Array.from({ length: i.n }, (_, k) => i.c + (k === i.n - 1 ? 100 : 0)); return pv(cfs, i.y / 100); },
  'l1b-fi-semi-price': i => { const n = i.n * 2; const cfs = Array.from({ length: n }, (_, k) => i.c / 2 + (k === n - 1 ? 100 : 0)); return pv(cfs, i.y / 200); },
  'l1b-fi-dur-convexity': i => {
    const dy = i.bp / 10000, ch = -i.D * dy + 0.5 * i.C * dy * dy;
    return i.mode === 'pct' ? pct(ch) : i.P0 * (1 + ch);
  },
  'l1b-fi-mac-mod': i => {
    const mod = i.mac / (1 + i.y / 100 / i.m);
    return i.mode === 'mod' ? mod : -mod * (i.bp / 10000) * 100;
  },
  'l1b-fi-money-dur': i => {
    const value = i.par * i.price / 100, md = i.D * value;
    if (i.mode === 'money') return md;
    if (i.mode === 'pvbp') return md / 10000;
    return md * i.bp / 10000;
  },
  'l1b-fi-forward-rate': i => {
    const g = z => 1 + z / 100;
    if (i.mode === '1y1y') return pct(g(i.z2) ** 2 / g(i.z1) - 1);
    if (i.mode === '2y1y') return pct(g(i.z3) ** 3 / g(i.z2) ** 2 - 1);
    return pct(Math.pow(g(i.z3) ** 3 / g(i.z1), 1 / 2) - 1);
  },
  'l1b-fi-spot-price': i => i.z.reduce((s, z, k) => s + (i.c + (k === i.z.length - 1 ? 100 : 0)) / Math.pow(1 + z / 100, k + 1), 0),
  'l1b-fi-current-yield': i => pct(i.c / i.price),
  'l1b-fi-waterfall': i => {
    const sen = i.P * i.sp / 100, mez = i.P * i.mp / 100, eq = i.P - sen - mez;
    let left = i.L; const eqL = Math.min(eq, left); left -= eqL; const mzL = Math.min(mez, left); left -= mzL; const snL = Math.min(sen, left);
    return i.mode === 'mezz' ? pct(mzL / mez) : snL;
  },
  'l1b-fi-smm': i => {
    // the monthly rate that, survived for 12 months, leaves (1 - CPR)
    let lo = 0, hi = 1; for (let k = 0; k < 200; k++) { const m = (lo + hi) / 2; (Math.pow(1 - m, 12) > 1 - i.cpr / 100) ? lo = m : hi = m; }
    const smm = (lo + hi) / 2;
    return i.mode === 'smm' ? pct(smm) : smm * (i.B - i.SP);
  },
  'l1b-dv-forward-price': i => {
    const r = i.rf / 100, grow = x => x * Math.pow(1 + r, i.T / 12);
    if (i.mode === 'none') return grow(i.S0);
    // carry the cash flow forward to expiry instead of discounting it to today
    const cfAtT = i.I * Math.pow(1 + r, (i.T - i.t) / 12);
    return i.mode === 'income' ? grow(i.S0) - cfAtT : grow(i.S0) + cfAtT;
  },
  'l1b-dv-forward-value': i => { const long = i.St - i.F0 / Math.pow(1 + i.rf / 100, (i.T - i.t) / 12); return i.side === 'long' ? long : -long; },
  'l1b-dv-put-call-parity': i => {
    const pvX = i.X / Math.pow(1 + i.rf / 100, i.T / 12);
    return i.find === 'call' ? i.given + i.S - pvX : i.given - i.S + pvX;
  },
  'l1b-dv-option-profit': i => {
    if (i.mode === 'be') return i.type === 'call' ? i.X + i.prem : i.X - i.prem;
    const payoff = i.type === 'call' ? Math.max(0, i.ST - i.X) : Math.max(0, i.X - i.ST);
    const longProfit = payoff - i.prem;
    return i.side === 'long' ? longProfit : -longProfit;
  },
  'l1b-dv-binomial': i => {
    // replicate with shares and borrowing instead of risk-neutral probabilities
    const Su = i.S * i.u, Sd = i.S * i.d, pay = s => i.type === 'call' ? Math.max(0, s - i.X) : Math.max(0, i.X - s);
    const h = (pay(Su) - pay(Sd)) / (Su - Sd);
    const B = (pay(Su) - h * Su) / (1 + i.rf / 100);
    return h * i.S + B;
  },
  'l1b-alt-hf-fees': i => {
    const end = i.B * (1 + i.G / 100);
    const mgmt = (i.basis === 'end' ? end : i.B) * i.m / 100;
    const after = i.net ? end - mgmt : end;
    // the incentive fee starts above the start value, the hard hurdle or the high-water mark
    const floor = i.hwm != null ? i.hwm : i.hurdle != null ? i.B * (1 + i.hurdle / 100) : i.B;
    const base = after - floor;
    const inc = Math.max(0, base) * i.inc / 100;
    return pct((end - mgmt - inc) / i.B - 1);
  },
  'l1b-alt-cap-rate': i => (i.PGI - i.PGI * i.vac / 100 - i.opex) / (i.cap / 100),
  'l1b-pm-two-asset': i => {
    const w1 = i.w1p / 100, w2 = 1 - w1, s1 = i.s1 / 100, s2 = i.s2 / 100;
    const cov = i.rho * s1 * s2;
    return pct(Math.sqrt(w1 * w1 * s1 * s1 + w2 * w2 * s2 * s2 + 2 * w1 * w2 * cov));
  },
  'l1b-pm-capm': i => i.rf + i.beta * i.mrp,
  'l1b-pm-perf-ratios': i => {
    const ex = i.Rp - i.rf;
    if (i.mode === 'treynor') return ex / i.beta;
    if (i.mode === 'sharpe') return ex / i.sp;
    return i.rf + ex * (i.sm / i.sp);
  },
  'l1b-pm-jensen': i => i.Rp - (i.rf + i.beta * i.mrp)
};
