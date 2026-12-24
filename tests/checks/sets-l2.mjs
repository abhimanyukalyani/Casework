// Independent checks for public/js/qbank/gen-sets-l2.js. Each returns one value per question (null = judgement question).
const df = (z, t) => 1 / Math.pow(1 + z / 100, t);
export default {
  'l2s-fcff': i => {
    const t = i.t / 100;
    const nopat = i.ebit - i.ebit * t;
    const fcff = nopat + i.dep - i.fcinv - i.wcinv;
    const fcfe = fcff - i.intr * (1 - t) + i.nb;
    // firm value = PV of growing FCFF, by summing a long horizon instead of the closed form
    let firm = 0, cf = fcff; const r = i.wacc / 100, g = i.g / 100;
    for (let y = 1; y <= 4000; y++) { cf *= 1 + g; firm += cf / Math.pow(1 + r, y); }
    return [fcff, fcfe, (firm - i.debt) / i.shares, null];
  },
  'l2s-ri': i => {
    const r = (i.rf + i.beta * i.erp) / 100;
    const ri1 = i.B0 * (i.roe / 100) - i.B0 * r;
    const value = i.B0 + ri1 / (r - i.g / 100);
    // solve P0 = B0 + RI1 / (r - g) for g by bisection
    let lo = -0.5, hi = r - 1e-9;
    for (let k = 0; k < 300; k++) { const m = (lo + hi) / 2; (i.B0 + ri1 / (r - m) > i.P0) ? hi = m : lo = m; }
    return [ri1, value, (lo + hi) / 2 * 100, null];
  },
  'l2s-swap': i => {
    const d = [1, 2, 3].map(t => df([i.z1, i.z2, i.z3][t - 1], t));
    // fixed rate that makes PV(fixed) = PV(floating) = 1 - last discount factor
    const sfr = (1 - d[2]) / (d[0] + d[1] + d[2]);
    const f11 = i.which === '2y1y' ? (Math.pow(1 + i.z3 / 100, 3) / Math.pow(1 + i.z2 / 100, 2) - 1) * 100 : (Math.pow(1 + i.z2 / 100, 2) / (1 + i.z1 / 100) - 1) * 100;
    const dn = [df(i.z1n, 1), df(i.z2n, 2)];
    // value as PV(floating leg) - PV(fixed leg) for the payer, floating leg worth par after the reset
    const pvFixed = i.N * (sfr * dn[0] + sfr * dn[1] + dn[1]);
    const pvFloat = i.N;
    const payer = pvFloat - pvFixed;
    return [sfr * 100, f11, i.side === 'pay' ? payer : -payer, null];
  },
  'l2s-credit': i => {
    const h = i.h / 100, rf = i.rf / 100, lgdRate = 1 - i.R / 100;
    const exposure = t => { let v = 0; for (let k = t; k <= 3; k++) v += (i.c + (k === 3 ? 100 : 0)) / Math.pow(1 + rf, k - t); return v; };
    let survive = 1, cva = 0, el3 = 0;
    for (let t = 1; t <= 3; t++) {
      const pd = survive * h; survive -= pd;
      const el = pd * exposure(t) * lgdRate;
      if (t === 3) el3 = el;
      cva += el / Math.pow(1 + rf, t);
    }
    const upfront = (i.S - i.C) / 100 * i.D;
    return [el3, cva, upfront, null];
  },
  'l2s-regress': i => {
    const sst = i.ssr + i.sse, dfe = i.n - i.k - 1;
    const r2 = i.ssr / sst, adj = 1 - (1 - r2) * (i.n - 1) / dfe;
    const msr = i.ssr / i.k, mse = i.sse / dfe;
    return [adj, i.q2 === 'F' ? msr / mse : Math.sqrt(mse), (i.b - 1) / i.se, null];
  },
  'l2s-parity': i => {
    const fwd = i.S0 * (1 + i.ip / 100 * i.days / 360) / (1 + i.ib / 100 * i.days / 360);
    const eurBorrowed = 100, inr = eurBorrowed * i.S0 * (1 + i.ip / 100);
    const back = inr / i.S1, owe = eurBorrowed * (1 + i.ib / 100);
    const carry = (back - owe) / eurBorrowed * 100;
    const uip = i.S0 * (1 + i.ip / 100) / (1 + i.ib / 100);
    return [fwd, carry, uip, null];
  },
  'l2s-wacc': i => {
    const asset = i.bP / (1 + (1 - i.tP / 100) * i.deP);
    const be = asset * (1 + (1 - i.tT / 100) * i.deT);
    const crp = i.spr * i.sEq / i.sB;
    const ke = i.rf + be * i.erp + crp;
    const D = i.deT, E = 1;
    const wacc = (E * ke + D * i.rd * (1 - i.tT / 100)) / (D + E);
    return [null, be, ke, wacc];
  },
  'l2s-pension': i => {
    const interest = i.dbo0 * i.rate / 100;
    const dbo1 = i.dbo0 + i.sc + i.psc + interest - i.bp + i.al;
    const pa1 = i.pa0 + i.contrib + i.ar - i.bp;
    const netInterest = (i.dbo0 - i.pa0) * i.rate / 100;
    return [dbo1, pa1, i.sc + i.psc + netInterest, null];
  },
  'l2s-interco': i => {
    const share = i.s / 100;
    const extraDep = i.ex * share / i.L;
    const income = i.NI * share - extraDep;
    const carry = i.P + income - i.Div * share;
    const wholeFV = i.N * i.X;
    const paid = wholeFV * i.q / 100;
    const gw = i.method === 'full' ? wholeFV - i.FVNA : paid - i.FVNA * i.q / 100;
    return [income, carry, gw, null];
  },
  'l2s-active': i => {
    const ir = (ic, br, tc) => tc * ic * Math.sqrt(br);
    const srB = (i.erb - i.rf) / i.sb;
    const irX = ir(i.icX, i.brX, i.tcX), irY = ir(i.icY, i.brY, i.tcY);
    return [irX, irY / srB * i.sb, Math.sqrt(srB * srB + irY * irY), null];
  },
  'l2s-reit': i => {
    const value = i.noi0 * (1 + i.gN / 100) / (i.cap / 100);
    const nav = value + i.cash + i.oth - i.debt - i.ol;
    const ffo = i.ni + i.dep - i.gain;
    const affo = ffo - i.sl - i.capex;
    return [value, nav / i.sh, affo / i.sh, null];
  },
  'l2s-ts': i => {
    // iterate the forecast many steps to find the level it settles at
    let x = i.xT; for (let k = 0; k < 5000; k++) x = i.b0 + i.b1 * x;
    const f1 = i.b0 + i.b1 * i.xT, f2 = i.b0 + i.b1 * f1;
    return [x, f2, i.rL * Math.sqrt(i.T), null];
  }
};
