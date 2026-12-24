// Independent checks for public/js/qbank/gen-sets-l3.js.
// Item-set families return one value per question (null = judgement); essay families return their `answers` list.
const bondPrice = (c, n, y) => { let p = 0; for (let t = 1; t <= n; t++) p += (c + (t === n ? 100 : 0)) / Math.pow(1 + y / 100, t); return p; };
export default {
  'l3s-attribution': i => {
    const RB = i.wb.reduce((s, w, k) => s + w / 100 * i.rb[k], 0);
    const alloc = (i.wp[i.k] - i.wb[i.k]) / 100 * (i.rb[i.k] - RB);
    let sel = 0, inter = 0;
    for (let k = 0; k < i.wb.length; k++) { sel += i.wb[k] / 100 * (i.rp[k] - i.rb[k]); inter += (i.wp[k] - i.wb[k]) / 100 * (i.rp[k] - i.rb[k]); }
    return [alloc, sel, inter, null];
  },
  'l3s-shortfall': i => {
    const sign = i.m === 1 ? 1 : -1; // 1 = buy order
    const unfilled = i.S - i.f;
    const delay = sign * (i.P0 - i.Pd) * i.f;
    const exec = sign * (i.Pe - i.P0) * i.f;
    const opp = sign * (i.Pn - i.Pd) * unfilled;
    const fees = i.c * i.f;
    const paper = i.S * i.Pd;
    return [delay, opp, (delay + exec + opp + fees) / paper * 10000, null];
  },
  'l3s-currency': i => {
    const rfx = i.S1 / i.S0 - 1;
    const unhedged = (1 + i.Rfc / 100) * (1 + rfx) - 1;
    // hedge: sell the starting USD value forward at F0, buy it back at S1
    const startUSD = 1, endINR = startUSD * (1 + i.Rfc / 100) * i.S1 + startUSD * (i.F0 - i.S1);
    const hedged = endINR / (startUSD * i.S0) - 1;
    return [rfx * 100, unhedged * 100, (hedged - unhedged) * 100, null];
  },
  'l3s-overlay': i => {
    const eqContracts = (i.bT - i.bP) * i.VE * 1e6 / (i.bF * i.Fp * i.mult);
    const bpvNow = i.VB * 1e6 * i.DP / 10000, bpvTarget = i.VB * 1e6 * i.DT / 10000;
    const futBPV = i.bpvCTD / i.CF;
    const gain = i.VE * i.bT * i.mv / 100;
    return [eqContracts, (bpvTarget - bpvNow) / futBPV, gain, null];
  },
  'l3s-rolldown': i => {
    const p0 = bondPrice(i.c, i.N, i.yN), p1 = bondPrice(i.c, i.N - 1, i.yM);
    const roll = (p1 - p0) / p0 * 100;
    const rolling = i.c / p0 * 100 + roll;
    const dy = i.dy / 100;
    const expected = rolling + (-i.MD * dy + 0.5 * i.CX * dy * dy) * 100;
    return [roll, rolling, expected, null];
  },
  'l3s-pe-waterfall': i => {
    const proceeds = i.x.reduce((a, b) => a + b, 0);
    const carry = Math.max(0, proceeds - i.CC) * i.c / 100;
    const tvpi = (proceeds - carry) / i.CC;
    const dealCarry = i.x.reduce((s, x, k) => s + Math.max(0, x - i.a[k]) * i.c / 100, 0);
    return [carry, tvpi, dealCarry - carry, null];
  },
  'l3s-ips-return': i => {
    const investable = i.V - i.G;
    const spend = i.Sp / (investable * 1e6) * 100;
    const req = ((1 + (spend + i.phi) / 100) * (1 + i.pi / 100) - 1) * 100;
    return [investable, spend, req];
  },
  'l3s-goals': i => {
    const zOf = p => i.z[String(p)];
    const best = (p, n) => i.mods.map(([m, s]) => m - zOf(p) * s / Math.sqrt(n)).reduce((a, b) => Math.max(a, b), -Infinity);
    const r1 = best(i.p1, i.n1y), r2 = best(i.p2, i.n2y);
    return [r1, i.G1 / Math.pow(1 + r1 / 100, i.n1y), r2, i.G2 / Math.pow(1 + r2 / 100, i.n2y)];
  },
  'l3s-cme-gk': i => {
    const dPE = (Math.pow(i.PEt / i.PE0, 1 / i.n) - 1) * 100;
    const income = i.DY - i.dS, growth = i.inf + i.g;
    const er = income + growth + dPE;
    return [dPE, er, income, growth, er + i.dS];
  },
  'l3s-tax-location': i => {
    const grow = (r, n) => Math.pow(1 + r / 100, n);
    const bondTax = i.V * grow(i.rb * (1 - i.ti / 100), i.n);
    const bondDef = i.V * grow(i.rb, i.n) * (1 - i.ti / 100);
    const eqEnd = i.V * grow(i.re, i.n);
    const eqTax = eqEnd - (eqEnd - i.V) * i.tg / 100;
    const eqDef = eqEnd * (1 - i.ti / 100);
    return [bondTax, bondDef, eqTax, eqDef, bondDef + eqTax, eqDef + bondTax];
  },
  'l3s-ldi-bpv': i => {
    const L = i.Lv * 1e6 * i.DL / 10000, A = i.A * 1e6 * i.DA / 10000;
    const gap = i.h / 100 * L - A;
    return [L, A, gap, gap / (i.ctd / i.CF)];
  },
  'l3s-ethics': () => []
};
