// Independent checks for public/js/qbank/gen-l23-x.js. Each one works the answer out again from the meaning
// of the stem, by a different route where one exists (loops, bisection, Hamada weights, paper-minus-actual).
const bisect = (f, lo, hi) => { for (let i = 0; i < 300; i++) { const m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; };
export default {
  'l2x-fcfe-from-fcff': ({ fcff, int, t, nb }) => { const shield = int * t / 100; return fcff - int + shield + nb; },
  'l2x-ri-single-stage': ({ B, roe, k, g }) => { // sum of growing residual income, year by year
    let v = B, ri = (roe - k) / 100 * B, df = 1;
    for (let y = 1; y <= 6000; y++) { df /= 1 + k / 100; v += ri * df; ri *= 1 + g / 100; }
    return v; },
  'l2x-relever-beta': ({ be, dec, det, t }) => { // Hamada as weights: beta_A = beta_E × E ÷ (E + D(1 − t))
    const E = 1, D = dec, ba = be * E / (E + D * (1 - t / 100));
    return ba * (1 + det * (1 - t / 100)); },
  'l2x-forward-value': ({ F0, S, rf, m }) => S - F0 * Math.exp(-(m / 12) * Math.log(1 + rf / 100)),
  'l2x-swap-rate': ({ z1, z2, z3 }) => { // the coupon that prices a 3-year bond at par on the spot curve
    const z = [z1, z2, z3].map(x => x / 100);
    const price = c => z.reduce((s, zz, i) => s + (c + (i === 2 ? 100 : 0)) / Math.pow(1 + zz, i + 1), 0) - 100;
    return bisect(price, 0, 20); },
  'l2x-covered-parity': ({ S, ip, ib, m }) => { // invest one unit of base currency, or convert, invest and sell forward
    const T = m / 12, baseEnd = 1 + ib / 100 * T, priceEnd = S * (1 + ip / 100 * T);
    return priceEnd / baseEnd; },
  'l2x-fundamental-law': ({ ic, br, tc, ar }) => tc * ic * Math.exp(0.5 * Math.log(br)) * ar,
  'l2x-cds-upfront': ({ cpn, spr, dur, N }) => { let pv = 0; const gap = (spr - cpn) / 100 * N * 1e6; pv = gap * dur; return pv; },
  'l2x-adjusted-r2': ({ n, k, R2 }) => { const SST = 1, SSE = 1 - R2; return 1 - (SSE / (n - k - 1)) / (SST / (n - 1)); },
  'l2x-roll-return': ({ near, far }) => 100 * (1 - far / near),
  'l2x-reit-nav': ({ noi, cap, cash, debt, units }) => { let v = 0, df = 1; for (let y = 1; y <= 4000; y++) { df /= 1 + cap / 100; v += noi * df; } return (v + cash - debt) / units; },
  'l2x-dbo-rollforward': ({ open, sc, dr, ben, al }) => { let b = open; b *= 1 + dr / 100; b += sc - ben + al; return b; },
  'l2x-combined-discount': ({ prem, dlom }) => { const minorityShare = 1 / (1 + prem / 100); return 100 * (1 - minorityShare * (1 - dlom / 100)); },
  'l2x-f1-score': ({ tp, fp, fn }) => 2 * tp / (2 * tp + fp + fn),
  'l2x-growth-accounting': ({ tfp, a, gk, gl }) => tfp + gl + a * (gk - gl),
  'l2x-buyback-eps': ({ sh, eps, px, amt, kd, t }) => { const newSh = sh - amt / px, earn = sh * eps - amt * (kd / 100) + amt * (kd / 100) * (t / 100); return earn / newSh; },
  'l3x-grinold-kroner': ({ dy, ds, inf, g, dpe }) => { const nominalGrowth = inf + g; return dy + nominalGrowth + dpe - ds; },
  'l3x-surplus-change': ({ A, L, ra, rl }) => A * ra / 100 - L * rl / 100,
  'l3x-beta-futures': ({ V, bp, bt, bf, fpx, mult }) => (bt - bp) * V * 1e6 / (bf * fpx * mult),
  'l3x-domestic-return': ({ rfc, rfx }) => 100 * (Math.exp(Math.log1p(rfc / 100) + Math.log1p(rfx / 100)) - 1),
  'l3x-tax-deferral': ({ P, ret, t, n, mode }) => {
    if (mode === 'annual') { let b = P; for (let y = 0; y < n; y++) b += b * ret / 100 * (1 - t / 100); return b; }
    let b = P; for (let y = 0; y < n; y++) b *= 1 + ret / 100; return b - (b - P) * t / 100; },
  'l3x-bf-allocation': ({ wp, wb, rbi, rb, rpi, ask }) => ask === 'allocation' ? (wp / 100) * (rbi - rb) - (wb / 100) * (rbi - rb) : (wb / 100) * rpi - (wb / 100) * rbi,
  'l3x-shortfall': ({ size, dec, ex, filled, cancel, fee }) => { const paper = size * (cancel - dec), actual = filled * (cancel - ex) - filled * fee; return (paper - actual) / (size * dec) * 1e4; },
  'l3x-buyout-irr': ({ e0, m0, dpct, e1, m1, pay, n }) => {
    const ev0 = e0 * m0, eq0 = ev0 * (1 - dpct / 100), eq1 = e1 * m1 - ev0 * dpct / 100 * (1 - pay / 100);
    return 100 * bisect(r => eq1 / Math.pow(1 + r, n) - eq0, -0.5, 2); },
  'l3x-credit-excess': ({ s, sd, ds, pd, lgd }) => { const carry = s, price = -sd * ds, loss = pd * (lgd / 100); return carry + price - loss; },
  'l3x-active-share': ({ wp, wb }) => wp.reduce((acc, w, i) => acc + Math.max(0, w - wb[i]), 0),
  'l3x-fund-multiples': ({ paid, dist, nav, ask }) => ({ DPI: dist, RVPI: nav, TVPI: dist + nav })[ask] / paid,
  'l3x-required-return': ({ pf, spend, inf, fee, add }) => { const s = spend / pf; return add ? 100 * (s + inf / 100 + fee / 100) : 100 * (Math.exp(Math.log1p(s) + Math.log1p(inf / 100) + Math.log1p(fee / 100)) - 1); },
};
