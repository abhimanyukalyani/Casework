/* QBank templates: Level II and Level III standalone questions (families 'l2x-' and 'l3x-').
   Written by the audit thread to add depth beside the item-set templates. Every answer is checked
   by a separately written calculation in tests/checks/l23-x.mjs. All names and figures are invented. */
(function () {
  'use strict';
  const QB = window.QB; if (!QB || !QB.family) return;
  const F = QB.fmt;
  const n2 = v => F.n(v, 2), n0 = v => F.n(v, 0), p2 = v => F.pct(v, 2), p1 = v => F.pct(v, 1), n4 = v => F.n(v, 4);
  const PEOPLE = ['Ananya Rao', 'Daniel Okafor', 'Meera Pillai', 'Lucas Brandt', 'Sana Qureshi', 'Tomás Ibarra', 'Ritika Bhat', 'Hannah Lindqvist', 'Kabir Sethi', 'Grace Mwangi'];
  const FIRMS = ['Tungabhadra Foods', 'Velmont Logistics', 'Saraswati Cement', 'Aurelia Biotech', 'Konkan Ports', 'Halvorsen Marine', 'Nilgiri Tea Estates', 'Pemberton Retail', 'Ganga Textiles', 'Orvieto Motors'];
  const FUNDS = ['Mahanadi Capital', 'Westbrook Partners', 'Coromandel Asset Management', 'Alder Point Advisors', 'Kaveri Wealth', 'Fjord Street Investors'];

  /* ---------------- Level II ---------------- */

  QB.family({ id: 'l2x-fcfe-from-fcff', level: 2, subject: 'equity', topic: 'l2-fcff-fcfe', difficulty: 2, count: 40,
    make(r) {
      const fcff = r.step(80, 900, 5), int = r.step(10, 120, 1), t = r.pick([20, 25, 25.17, 30]), nb = r.step(-60, 80, 5);
      if (nb === 0 || int >= fcff / 2) return null;
      const ans = fcff - int * (1 - t / 100) + nb;
      const firm = r.pick(FIRMS);
      const stem = `${firm} has free cash flow to the firm of ${n0(fcff)} million. Interest expense is ${n0(int)} million, the tax rate is ${p2(t)}, and net borrowing for the year is ${nb >= 0 ? '+' : '−'}${n0(Math.abs(nb))} million. Free cash flow to equity is closest to:`;
      return { inputs: { fcff, int, t, nb }, stem, answer: ans, fmt: v => n2(v) + ' million',
        distractors: [
          { value: fcff - int + nb, tag: 'formula', why: 'This takes off the full interest. Only the after-tax interest is removed, because the tax shield already sits in FCFF.' },
          { value: fcff - int * (1 - t / 100) - nb, tag: 'sign', why: 'Net borrowing adds cash for shareholders, and net repayment takes it away. The sign is reversed here.' }
        ],
        explain: `FCFE = FCFF − interest × (1 − t) + net borrowing = ${n0(fcff)} − ${n0(int)} × ${F.n(1 - t / 100, 4)} ${nb >= 0 ? '+' : '−'} ${n0(Math.abs(nb))} = ${n2(ans)} million.` };
    } });

  QB.family({ id: 'l2x-ri-single-stage', level: 2, subject: 'equity', topic: 'l2-residual-income', difficulty: 2, count: 40,
    make(r) {
      const B = r.step(40, 400, 5), roe = r.step(8, 22, 0.5), k = r.step(8, 13, 0.5), g = r.step(1, 6, 0.5);
      if (k - g < 2 || Math.abs(roe - k) < 1) return null;
      const ans = B + (roe - k) / 100 * B / ((k - g) / 100);
      const firm = r.pick(FIRMS);
      const stem = `${firm} has book value per share of ${n2(B)}. Analysts expect a steady return on equity of ${p1(roe)} and long-run growth of ${p1(g)}, and the cost of equity is ${p1(k)}. Using the single-stage residual income model, value per share is closest to:`;
      return { inputs: { B, roe, k, g }, stem, answer: ans, fmt: n2,
        distractors: [
          { value: B + (roe - k) / 100 * B / (k / 100), tag: 'formula', why: 'This divides by the cost of equity alone. With growing residual income, divide by r − g.' },
          { value: roe / 100 * B / ((k - g) / 100), tag: 'formula', why: 'This capitalises all of earnings and drops book value. Only the earnings above the equity charge are residual income.' }
        ],
        explain: `Residual income = (${p1(roe)} − ${p1(k)}) × ${n2(B)} = ${n2((roe - k) / 100 * B)}. Value = ${n2(B)} + ${n2((roe - k) / 100 * B)} ÷ (${p1(k)} − ${p1(g)}) = ${n2(ans)}.` };
    } });

  QB.family({ id: 'l2x-relever-beta', level: 2, subject: 'corporate', topic: 'l2-cost-of-capital', difficulty: 2, count: 40,
    make(r) {
      const be = r.step(0.8, 1.8, 0.05), dec = r.step(0.2, 1.2, 0.05), det = r.step(0.1, 1.5, 0.05), t = r.pick([20, 25, 30]);
      if (Math.abs(dec - det) < 0.2) return null;
      const ba = be / (1 + (1 - t / 100) * dec), ans = ba * (1 + (1 - t / 100) * det);
      const firm = r.pick(FIRMS), comp = r.pick(FIRMS.filter(x => x !== firm));
      const stem = `An analyst values ${firm}, which plans a debt-to-equity ratio of ${n2(det)}. A listed peer, ${comp}, has an equity beta of ${n2(be)} and a debt-to-equity ratio of ${n2(dec)}. Both pay tax at ${t}%. ${firm}’s equity beta is closest to:`;
      return { inputs: { be, dec, det, t }, stem, answer: ans, fmt: v => n2(v),
        distractors: [
          { value: be * (1 + (1 - t / 100) * det), tag: 'input', why: 'This relevers the peer’s equity beta without first removing the peer’s own leverage.' },
          { value: be / (1 + dec) * (1 + det), tag: 'formula', why: 'This leaves out the tax shield. Each D/E is multiplied by (1 − t).' }
        ],
        explain: `Asset beta = ${n2(be)} ÷ [1 + ${F.n(1 - t / 100, 2)} × ${n2(dec)}] = ${n4(ba)}. Relevered = ${n4(ba)} × [1 + ${F.n(1 - t / 100, 2)} × ${n2(det)}] = ${n2(ans)}.` };
    } });

  QB.family({ id: 'l2x-forward-value', level: 2, subject: 'derivatives', topic: 'l2-valuing-forwards-swaps', difficulty: 2, count: 40,
    make(r) {
      const F0 = r.step(80, 400, 1), m = r.pick([3, 4, 6, 9]), S = +(F0 * r.step(0.9, 1.1, 0.005)).toFixed(2), rf = r.step(2, 8, 0.25);
      if (Math.abs(S - F0) < 1) return null;
      const tau = m / 12, ans = S - F0 / Math.pow(1 + rf / 100, tau);
      const who = r.pick(PEOPLE);
      const stem = `${who} is long a forward to buy a non-dividend-paying share at ${n2(F0)}. The contract has ${m} months to run, the share now trades at ${n2(S)}, and the risk-free rate is ${p2(rf)} a year (annual compounding). The value of the long position per share is closest to:`;
      return { inputs: { F0, S, rf, m }, stem, answer: ans, fmt: n2,
        distractors: [
          { value: S - F0, tag: 'formula', why: 'This compares the share price with the undiscounted forward price. The forward price is paid at expiry, so discount it.' },
          { value: F0 / Math.pow(1 + rf / 100, tau) - S, tag: 'sign', why: 'This is the value to the short. The long gains when the share is worth more than the present value of the price it will pay.' }
        ],
        explain: `V = S − F₀ ÷ (1 + r)^(${m}/12) = ${n2(S)} − ${n2(F0)} ÷ ${n4(Math.pow(1 + rf / 100, tau))} = ${n2(ans)}.` };
    } });

  QB.family({ id: 'l2x-swap-rate', level: 2, subject: 'derivatives', topic: 'l2-valuing-forwards-swaps', difficulty: 3, count: 40,
    make(r) {
      const z1 = r.step(2, 6, 0.25), z2 = z1 + r.step(-0.5, 1, 0.25), z3 = z2 + r.step(-0.5, 1, 0.25);
      if (z2 <= 0.5 || z3 <= 0.5 || (z1 === z2 && z2 === z3)) return null;
      const d = [1 / (1 + z1 / 100), 1 / Math.pow(1 + z2 / 100, 2), 1 / Math.pow(1 + z3 / 100, 3)];
      const ans = 100 * (1 - d[2]) / (d[0] + d[1] + d[2]);
      const firm = r.pick(FIRMS);
      const stem = `${firm} wants a 3-year swap with annual payments. Spot rates are ${p2(z1)} for 1 year, ${p2(z2)} for 2 years and ${p2(z3)} for 3 years. The fixed swap rate is closest to:`;
      return { inputs: { z1, z2, z3 }, stem, answer: ans, fmt: v => p2(v), minRel: 0.01,
        distractors: [
          { value: (z1 + z2 + z3) / 3, tag: 'formula', why: 'This averages the spot rates. The swap rate is the par rate: (1 − last discount factor) ÷ sum of discount factors.' },
          { value: z3, tag: 'input', why: 'This is the 3-year spot rate. A coupon-paying par instrument’s rate sits slightly below an upward-sloping zero curve.' }
        ],
        explain: `Discount factors ${n4(d[0])}, ${n4(d[1])}, ${n4(d[2])} sum to ${n4(d[0] + d[1] + d[2])}. Swap rate = (1 − ${n4(d[2])}) ÷ ${n4(d[0] + d[1] + d[2])} = ${p2(ans)}.` };
    } });

  QB.family({ id: 'l2x-covered-parity', level: 2, subject: 'economics', topic: 'l2-parity-conditions', difficulty: 2, count: 40,
    make(r) {
      const pair = r.pick([['USD', 'INR', 70, 95, 2], ['EUR', 'INR', 80, 105, 2], ['GBP', 'USD', 1.15, 1.45, 4], ['USD', 'JPY', 120, 160, 2]]);
      const [base, price, lo, hi, dp] = pair;
      const S = r.step(lo, hi, dp === 4 ? 0.0005 : 0.05), ip = r.step(0.5, 9, 0.25), ib = r.step(0.5, 9, 0.25), m = r.pick([3, 6, 12]);
      if (Math.abs(ip - ib) < 1) return null;
      const T = m / 12, ans = S * (1 + ip / 100 * T) / (1 + ib / 100 * T);
      const stem = `${base}/${price} spot is ${F.n(S, dp)} (${price} per ${base}). ${m}-month interest rates, quoted on a simple annual basis, are ${p2(ip)} in ${price} and ${p2(ib)} in ${base}. The no-arbitrage ${m}-month forward rate is closest to:`;
      return { inputs: { S, ip, ib, m }, stem, answer: ans, fmt: v => F.n(v, dp), minRel: 0.001,
        distractors: [
          { value: S * (1 + ib / 100 * T) / (1 + ip / 100 * T), tag: 'formula', why: 'The ratio is upside down. The price currency’s rate goes on top: F = S × (1 + i_price × t) ÷ (1 + i_base × t).' },
          { value: S * (1 + ip / 100) / (1 + ib / 100), tag: 'input', why: 'This uses full-year rates. Scale each rate by ' + m + '/12 first.' }
        ],
        explain: `F = ${F.n(S, dp)} × (1 + ${p2(ip)} × ${m}/12) ÷ (1 + ${p2(ib)} × ${m}/12) = ${F.n(ans, dp)}.` };
    } });

  QB.family({ id: 'l2x-fundamental-law', level: 2, subject: 'portfolio', topic: 'l2-active-management', difficulty: 2, count: 40,
    make(r) {
      const ic = r.step(0.02, 0.12, 0.005), br = r.pick([16, 25, 36, 49, 64, 100, 144, 200, 400]), tc = r.step(0.4, 0.95, 0.05), ar = r.step(3, 8, 0.5);
      const ir = tc * ic * Math.sqrt(br), ans = ir * ar;
      const fund = r.pick(FUNDS);
      const stem = `${fund} runs an active equity strategy with an information coefficient of ${F.n(ic, 3)}, ${br} independent bets a year and a transfer coefficient of ${n2(tc)}. With active risk of ${p1(ar)}, its expected active return is closest to:`;
      return { inputs: { ic, br, tc, ar }, stem, answer: ans, fmt: v => p2(v),
        distractors: [
          { value: ic * Math.sqrt(br) * ar, tag: 'formula', why: 'This leaves out the transfer coefficient, which scales the IR down when constraints stop the manager acting fully on views.' },
          { value: tc * ic * br * ar / 10, tag: 'formula', why: 'This does not take the square root of breadth (and rescales). The law uses √BR.' }
        ],
        explain: `IR = ${n2(tc)} × ${F.n(ic, 3)} × √${br} = ${n4(ir)}. Expected active return = IR × active risk = ${n4(ir)} × ${p1(ar)} = ${p2(ans)}.` };
    } });

  QB.family({ id: 'l2x-cds-upfront', level: 2, subject: 'fixed-income', topic: 'l2-credit-cds', difficulty: 2, count: 40,
    make(r) {
      const cpn = r.pick([1, 5]), spr = r.step(0.4, 6, 0.05), dur = r.step(3.5, 7.5, 0.1), N = r.pick([5, 10, 20, 25, 50]);
      if (Math.abs(spr - cpn) < 0.15) return null;
      const pct = (spr - cpn) * dur, ans = pct / 100 * N * 1e6;
      const firm = r.pick(FIRMS);
      const stem = `A fund buys ${N} million of 5-year CDS protection on ${firm}. The standard coupon is ${cpn}% a year, the market credit spread is ${p2(spr)} and the CDS duration is ${F.n(dur, 1)}. The approximate upfront payment from the protection buyer (negative means the buyer receives it) is closest to:`;
      return { inputs: { cpn, spr, dur, N }, stem, answer: ans, fmt: v => n0(v), minRel: 0.02,
        distractors: [
          { value: -ans, tag: 'sign', why: 'The direction is reversed. The buyer pays upfront when the spread is above the coupon and receives it when below.' },
          { value: (spr - cpn) / 100 * N * 1e6, tag: 'formula', why: 'This uses one year’s spread gap. Multiply the gap by the CDS duration to cover the life of the contract.' }
        ],
        explain: `Upfront ≈ (spread − coupon) × duration × notional = (${p2(spr)} − ${cpn}%) × ${F.n(dur, 1)} × ${N} million = ${n0(ans)}.` };
    } });

  QB.family({ id: 'l2x-adjusted-r2', level: 2, subject: 'quant', topic: 'l2-regression', difficulty: 2, count: 40,
    make(r) {
      const n = r.int(24, 120), k = r.int(2, 6), R2 = r.step(0.2, 0.85, 0.01);
      const ans = 1 - (1 - R2) * (n - 1) / (n - k - 1);
      const who = r.pick(PEOPLE);
      const stem = `${who} regresses monthly fund returns on ${k} factors using ${n} observations and gets an R² of ${n2(R2)}. The adjusted R² is closest to:`;
      return { inputs: { n, k, R2 }, stem, answer: ans, fmt: v => F.n(v, 3),
        distractors: [
          { value: 1 - (1 - R2) * (n - 1) / (n - k), tag: 'input', why: 'The residual degrees of freedom are n − k − 1, which counts the intercept too.' },
          { value: 1 - (1 - R2) * n / (n - k - 1), tag: 'formula', why: 'The top of the ratio is n − 1, not n.' }
        ],
        explain: `Adjusted R² = 1 − (1 − ${n2(R2)}) × (${n} − 1) ÷ (${n} − ${k} − 1) = ${F.n(ans, 3)}.` };
    } });

  QB.family({ id: 'l2x-roll-return', level: 2, subject: 'alternatives', topic: 'l2-commodities', difficulty: 1, count: 40,
    make(r) {
      const near = r.step(40, 220, 0.5), far = +(near * r.step(0.9, 1.1, 0.005)).toFixed(2);
      if (Math.abs(far - near) / near < 0.005) return null;
      const ans = 100 * (near - far) / near;
      const c = r.pick(['crude oil', 'copper', 'wheat', 'natural gas', 'soybeans', 'aluminium']);
      const stem = `A fund holds the expiring ${c} future at ${n2(near)} and rolls into the next contract at ${n2(far)}. The roll return on this roll is closest to:`;
      return { inputs: { near, far }, stem, answer: ans, fmt: v => p2(v),
        distractors: [
          { value: -ans, tag: 'sign', why: 'Rolling into a cheaper contract (backwardation) earns a positive roll return; into a dearer one (contango) it costs.' },
          { value: 100 * (near - far) / far, tag: 'formula', why: 'This divides by the new contract’s price. The roll return is measured on the contract being sold.' }
        ],
        explain: `Roll return = (${n2(near)} − ${n2(far)}) ÷ ${n2(near)} = ${p2(ans)}. The curve is in ${far < near ? 'backwardation' : 'contango'}.` };
    } });

  QB.family({ id: 'l2x-reit-nav', level: 2, subject: 'alternatives', topic: 'l2-real-estate', difficulty: 2, count: 40,
    make(r) {
      const noi = r.step(20, 150, 1), cap = r.step(5, 9, 0.25), cash = r.step(5, 60, 1), debt = r.step(50, 600, 5), units = r.step(10, 80, 1);
      const val = noi / (cap / 100), nav = val + cash - debt;
      if (nav <= 0) return null;
      const ans = nav / units, firm = r.pick(['Deccan Office REIT', 'Brightwater Logistics REIT', 'Malabar Malls REIT', 'Northgate Residential REIT']);
      const stem = `${firm} expects net operating income of ${n0(noi)} million next year. Similar properties trade at a ${p2(cap)} cap rate. It holds ${n0(cash)} million of cash, owes ${n0(debt)} million and has ${n0(units)} million units. NAV per unit is closest to:`;
      return { inputs: { noi, cap, cash, debt, units }, stem, answer: ans, fmt: n2, minRel: 0.01,
        distractors: [
          { value: (val + cash) / units, tag: 'formula', why: 'This forgets to subtract the debt. NAV is assets less liabilities.' },
          { value: (val - debt) / units, tag: 'input', why: 'This leaves out the cash, which is an asset of the REIT too.' }
        ],
        explain: `Property value = ${n0(noi)} ÷ ${p2(cap)} = ${n2(val)} million. NAV = ${n2(val)} + ${n0(cash)} − ${n0(debt)} = ${n2(nav)} million, or ${n2(ans)} per unit.` };
    } });

  QB.family({ id: 'l2x-dbo-rollforward', level: 2, subject: 'fsa', topic: 'l2-pensions', difficulty: 2, count: 40,
    make(r) {
      const open = r.step(400, 3000, 10), sc = r.step(10, 120, 1), dr = r.step(3, 7, 0.25), ben = r.step(20, 200, 1), al = r.step(-60, 80, 1);
      if (al === 0) return null;
      const ic = open * dr / 100, ans = open + sc + ic - ben + al;
      const firm = r.pick(FIRMS);
      const stem = `${firm}’s defined benefit obligation was ${n0(open)} million at the start of the year. Current service cost was ${n0(sc)} million, the discount rate is ${p2(dr)}, benefits paid were ${n0(ben)} million, and there was an actuarial ${al > 0 ? 'loss' : 'gain'} of ${n0(Math.abs(al))} million. The closing obligation is closest to:`;
      return { inputs: { open, sc, dr, ben, al }, stem, answer: ans, fmt: v => n2(v) + ' million', minRel: 0.005,
        distractors: [
          { value: open + sc - ben + al, tag: 'formula', why: 'This leaves out interest cost, the unwinding of the discount at ' + p2(dr) + ' on the opening obligation.' },
          { value: open + sc + ic + ben + al, tag: 'sign', why: 'Benefits paid reduce the obligation. They are subtracted.' }
        ],
        explain: `Closing DBO = ${n0(open)} + ${n0(sc)} + ${p2(dr)} × ${n0(open)} (${n2(ic)}) − ${n0(ben)} ${al > 0 ? '+' : '−'} ${n0(Math.abs(al))} = ${n2(ans)} million.` };
    } });

  QB.family({ id: 'l2x-combined-discount', level: 2, subject: 'equity', topic: 'l2-private-company', difficulty: 2, count: 40,
    make(r) {
      const prem = r.step(15, 40, 1), dlom = r.step(10, 35, 1);
      const dloc = 100 * (1 - 1 / (1 + prem / 100)), ans = 100 * (1 - (1 - dloc / 100) * (1 - dlom / 100));
      const stem = `A valuation of ${r.pick(FIRMS)} uses comparable control transactions. The analyst applies a control premium of ${prem}% when working out the discount for lack of control, and a discount for lack of marketability of ${dlom}%. The combined discount for a small minority stake is closest to:`;
      return { inputs: { prem, dlom }, stem, answer: ans, fmt: v => p2(v), minRel: 0.02,
        distractors: [
          { value: prem + dlom, tag: 'formula', why: 'Discounts are not added. They compound: 1 − (1 − DLOC)(1 − DLOM), and DLOC comes from the premium as 1 − 1 ÷ (1 + premium).' },
          { value: 100 * (1 - (1 - prem / 100) * (1 - dlom / 100)), tag: 'input', why: 'This uses the control premium as if it were the discount for lack of control. DLOC = 1 − 1 ÷ (1 + premium).' }
        ],
        explain: `DLOC = 1 − 1 ÷ ${F.n(1 + prem / 100, 2)} = ${p2(dloc)}. Combined = 1 − (1 − ${p2(dloc)}) × (1 − ${dlom}%) = ${p2(ans)}.` };
    } });

  QB.family({ id: 'l2x-f1-score', level: 2, subject: 'quant', topic: 'l2-machine-learning', difficulty: 2, count: 40,
    make(r) {
      const tp = r.int(20, 120), fp = r.int(5, 90), fn = r.int(5, 90), tn = r.int(300, 900);
      const p = tp / (tp + fp), rc = tp / (tp + fn), ans = 2 * p * rc / (p + rc), acc = (tp + tn) / (tp + fp + fn + tn);
      if (Math.abs(p - rc) < 0.05) return null;
      const stem = `A model that flags ${r.pick(['fraudulent card payments', 'loan defaults', 'earnings restatements', 'insider-trading alerts'])} produces ${tp} true positives, ${fp} false positives, ${fn} false negatives and ${tn} true negatives on a test set. Its F1 score is closest to:`;
      return { inputs: { tp, fp, fn, tn }, stem, answer: ans, fmt: v => F.n(v, 3), minRel: 0.01,
        distractors: [
          { value: acc, tag: 'misread', why: 'This is accuracy, which the many true negatives inflate. F1 combines precision and recall on the rare class.' },
          { value: (p + rc) / 2, tag: 'formula', why: 'This is the simple average. F1 is the harmonic mean: 2PR ÷ (P + R).' }
        ],
        explain: `Precision = ${tp} ÷ ${tp + fp} = ${F.n(p, 3)}. Recall = ${tp} ÷ ${tp + fn} = ${F.n(rc, 3)}. F1 = 2 × ${F.n(p, 3)} × ${F.n(rc, 3)} ÷ (${F.n(p, 3)} + ${F.n(rc, 3)}) = ${F.n(ans, 3)}.` };
    } });

  QB.family({ id: 'l2x-growth-accounting', level: 2, subject: 'economics', topic: 'l2-growth-accounting', difficulty: 2, count: 40,
    make(r) {
      const tfp = r.step(0.3, 2.5, 0.1), a = r.step(0.25, 0.45, 0.05), gk = r.step(2, 9, 0.5), gl = r.step(0, 3, 0.25);
      if (Math.abs(gk - gl) < 1) return null;
      const ans = tfp + a * gk + (1 - a) * gl;
      const c = r.pick(['Kaveria', 'Norland', 'Estavia', 'Sundara', 'Pelagos']);
      const stem = `In ${c}, total factor productivity grows ${p1(tfp)} a year, the capital stock ${p1(gk)} and labour ${p2(gl)}. Capital’s share of income is ${n2(a)}. Potential GDP growth is closest to:`;
      return { inputs: { tfp, a, gk, gl }, stem, answer: ans, fmt: v => p2(v), minRel: 0.01,
        distractors: [
          { value: tfp + (1 - a) * gk + a * gl, tag: 'input', why: 'The shares are swapped. Capital growth is weighted by capital’s share, ' + n2(a) + '.' },
          { value: a * gk + (1 - a) * gl, tag: 'formula', why: 'This leaves out total factor productivity growth.' }
        ],
        explain: `${p1(tfp)} + ${n2(a)} × ${p1(gk)} + ${n2(1 - a)} × ${p2(gl)} = ${p2(ans)}.` };
    } });

  QB.family({ id: 'l2x-buyback-eps', level: 2, subject: 'corporate', topic: 'l2-dividends-buybacks', difficulty: 3, count: 40,
    make(r) {
      const sh = r.step(20, 200, 5), eps = r.step(1, 12, 0.25), px = r.step(10, 200, 1), amt = r.step(50, 800, 10), kd = r.step(4, 11, 0.25), t = r.pick([25, 30]);
      const bought = amt / px; if (bought > sh * 0.3) return null;
      const E = sh * eps, ans = (E - amt * kd / 100 * (1 - t / 100)) / (sh - bought);
      if (Math.abs(ans - eps) / eps < 0.01) return null;
      const firm = r.pick(FIRMS);
      const stem = `${firm} has ${n0(sh)} million shares and earnings of ${n2(eps)} per share. It borrows ${n0(amt)} million at ${p2(kd)} pre-tax to buy back shares at ${n2(px)}. The tax rate is ${t}%. EPS after the buyback is closest to:`;
      return { inputs: { sh, eps, px, amt, kd, t }, stem, answer: ans, fmt: n2, minRel: 0.005,
        distractors: [
          { value: E / (sh - bought), tag: 'formula', why: 'This ignores the after-tax interest on the new debt, which reduces earnings.' },
          { value: (E - amt * kd / 100) / (sh - bought), tag: 'input', why: 'Interest is tax-deductible: use the after-tax cost, ' + p2(kd * (1 - t / 100)) + '.' }
        ],
        explain: `Shares bought = ${n0(amt)} ÷ ${n2(px)} = ${n2(bought)} million. Earnings = ${n2(E)} − ${n0(amt)} × ${p2(kd)} × ${F.n(1 - t / 100, 2)} = ${n2(E - amt * kd / 100 * (1 - t / 100))} million. EPS = that ÷ ${n2(sh - bought)} = ${n2(ans)}.` };
    } });

  /* ---------------- Level III ---------------- */

  QB.family({ id: 'l3x-grinold-kroner', level: 3, subject: 'portfolio', topic: 'l3-cme', difficulty: 2, count: 40,
    make(r) {
      const dy = r.step(1, 4, 0.1), ds = r.step(-2, 2, 0.25), inf = r.step(1.5, 5, 0.25), g = r.step(0.5, 4, 0.25), dpe = r.step(-1.5, 1.5, 0.25);
      if (ds === 0) return null;
      const ans = dy - ds + inf + g + dpe;
      const mkt = r.pick(['Indian', 'US', 'euro-area', 'Japanese', 'UK']);
      const stem = `For the ${mkt} equity market, a strategist expects a dividend yield of ${p1(dy)}, inflation of ${p2(inf)}, real earnings growth of ${p2(g)}, a ${ds < 0 ? 'fall' : 'rise'} in shares outstanding of ${p2(Math.abs(ds))} a year and a change in the P/E of ${dpe >= 0 ? '+' : '−'}${p2(Math.abs(dpe))} a year. Using Grinold-Kroner, the expected return is closest to:`;
      return { inputs: { dy, ds, inf, g, dpe }, stem, answer: ans, fmt: v => p2(v), minRel: 0.01,
        distractors: [
          { value: dy + ds + inf + g + dpe, tag: 'sign', why: 'The share-count term enters as −ΔS: buybacks (a fall) add to return and issuance (a rise) subtracts.' },
          { value: dy - ds + g + dpe, tag: 'formula', why: 'This leaves out inflation. Nominal earnings growth is inflation plus real growth.' }
        ],
        explain: `E(R) = ${p1(dy)} − (${ds < 0 ? '−' : ''}${p2(Math.abs(ds))}) + ${p2(inf)} + ${p2(g)} ${dpe >= 0 ? '+' : '−'} ${p2(Math.abs(dpe))} = ${p2(ans)}.` };
    } });

  QB.family({ id: 'l3x-surplus-change', level: 3, subject: 'portfolio', topic: 'l3-asset-allocation', difficulty: 2, count: 40,
    make(r) {
      const A = r.step(500, 3000, 10), fr = r.step(0.8, 1.3, 0.01), ra = r.step(-12, 15, 0.5), rl = r.step(-6, 10, 0.5);
      const L = A / fr; if (Math.abs(ra - rl) < 1) return null;
      const s0 = A - L, s1 = A * (1 + ra / 100) - L * (1 + rl / 100), ans = s1 - s0;
      const plan = r.pick(['A university endowment-style pension plan', 'A state electricity board pension fund', 'A shipping company’s retirement plan', 'A hospital group’s pension scheme']);
      const stem = `${plan} has assets of ${n0(A)} million and liabilities with a present value of ${n0(L)} million. Over the year assets return ${p1(ra)} and the liabilities’ present value grows ${p1(rl)}. The change in surplus is closest to:`;
      return { inputs: { A, L, ra, rl }, stem, answer: ans, fmt: v => n2(v) + ' million', minRel: 0.01,
        distractors: [
          { value: A * (ra - rl) / 100, tag: 'input', why: 'This applies the liability return to the asset base. The liabilities are ' + n0(L) + ' million, not ' + n0(A) + '.' },
          { value: A * ra / 100 + L * rl / 100, tag: 'sign', why: 'This treats the rise in liabilities as a gain. Growing liabilities reduce the surplus.' }
        ],
        explain: `Assets go to ${n2(A * (1 + ra / 100))} and liabilities to ${n2(L * (1 + rl / 100))}. Surplus moves from ${n2(s0)} to ${n2(s1)}: a change of ${n2(ans)} million.` };
    } });

  QB.family({ id: 'l3x-beta-futures', level: 3, subject: 'derivatives', topic: 'l3-overlay-derivatives', difficulty: 2, count: 40,
    make(r) {
      const V = r.step(50, 2000, 10), bp = r.step(0.7, 1.4, 0.05), bt = r.step(0.2, 1.6, 0.05), bf = r.step(0.95, 1.05, 0.01), fpx = r.step(15000, 26000, 50), mult = r.pick([25, 50, 75]);
      if (Math.abs(bt - bp) < 0.15) return null;
      const cv = fpx * mult / 1e6, ans = (bt - bp) / bf * V / cv;
      const fund = r.pick(FUNDS);
      const stem = `${fund} manages a ${n0(V)} million equity portfolio with a beta of ${n2(bp)}. It wants a beta of ${n2(bt)} using index futures priced at ${n0(fpx)} with a multiplier of ${mult} and a beta of ${n2(bf)}. The number of contracts to trade (positive = buy) is closest to:`;
      return { inputs: { V, bp, bt, bf, fpx, mult }, stem, answer: ans, fmt: v => n0(v), minRel: 0.02,
        distractors: [
          { value: -ans, tag: 'sign', why: 'The direction is reversed: buy futures to raise beta, sell them to lower it.' },
          { value: bt / bf * V / cv, tag: 'formula', why: 'This uses the target beta alone. The trade covers the gap between target and current beta.' }
        ],
        explain: `Contract value = ${n0(fpx)} × ${mult} = ${n2(cv)} million. N = (${n2(bt)} − ${n2(bp)}) ÷ ${n2(bf)} × ${n0(V)} ÷ ${n2(cv)} = ${n0(ans)}.` };
    } });

  QB.family({ id: 'l3x-domestic-return', level: 3, subject: 'portfolio', topic: 'l3-currency-management', difficulty: 1, count: 40,
    make(r) {
      const rfc = r.step(-10, 20, 0.5), rfx = r.step(-12, 12, 0.5);
      if (Math.abs(rfc) < 1 || Math.abs(rfx) < 1) return null;
      const ans = 100 * ((1 + rfc / 100) * (1 + rfx / 100) - 1);
      const who = r.pick(PEOPLE), cur = r.pick(['euro', 'yen', 'dollar', 'sterling', 'Swiss franc']);
      const stem = `${who}, an Indian investor, holds a ${cur} bond fund that returns ${p1(rfc)} in ${cur} terms. Over the same year the ${cur} ${rfx >= 0 ? 'rises' : 'falls'} ${p1(Math.abs(rfx))} against the rupee. Her return in rupees is closest to:`;
      return { inputs: { rfc, rfx }, stem, answer: ans, fmt: v => p2(v), minRel: 0.005,
        distractors: [
          { value: rfc + rfx, tag: 'formula', why: 'This adds the two returns. They compound: (1 + R_FC)(1 + R_FX) − 1.' },
          { value: 100 * ((1 + rfc / 100) * (1 - rfx / 100) - 1), tag: 'sign', why: 'This reverses the currency move. A foreign currency that rises adds to a home-currency return.' }
        ],
        explain: `(1 ${rfc >= 0 ? '+' : '−'} ${F.n(Math.abs(rfc) / 100, 3)}) × (1 ${rfx >= 0 ? '+' : '−'} ${F.n(Math.abs(rfx) / 100, 3)}) − 1 = ${p2(ans)}.` };
    } });

  QB.family({ id: 'l3x-tax-deferral', level: 3, subject: 'private-wealth', topic: 'l3-taxes-concentrated', difficulty: 2, count: 40,
    make(r) {
      const P = r.step(10, 500, 5), ret = r.step(5, 12, 0.5), t = r.pick([15, 20, 25, 30, 35]), n = r.int(5, 25);
      const acc = P * Math.pow(1 + ret / 100 * (1 - t / 100), n), def = P * (Math.pow(1 + ret / 100, n) - t / 100 * (Math.pow(1 + ret / 100, n) - 1));
      const mode = r.bool() ? 'deferred' : 'annual';
      const ans = mode === 'deferred' ? def : acc;
      const who = r.pick(PEOPLE);
      const stem = mode === 'deferred'
        ? `${who} invests ${n0(P)} lakh at ${p1(ret)} a year for ${n} years in an account where gains are taxed only on withdrawal, at ${t}%. The after-tax value at the end is closest to:`
        : `${who} invests ${n0(P)} lakh at ${p1(ret)} a year for ${n} years, with all returns taxed every year at ${t}%. The after-tax value at the end is closest to:`;
      return { inputs: { P, ret, t, n, mode }, stem, answer: ans, fmt: v => n2(v) + ' lakh', minRel: 0.01,
        distractors: mode === 'deferred' ? [
          { value: acc, tag: 'misread', why: 'This taxes returns every year. Here tax is deferred, so the full return compounds.' },
          { value: P * Math.pow(1 + ret / 100, n) * (1 - t / 100), tag: 'formula', why: 'This taxes the principal too. Only the gain is taxed at the end.' }
        ] : [
          { value: def, tag: 'misread', why: 'This defers the tax to the end. Here returns are taxed every year, so they compound at the after-tax rate.' },
          { value: P * Math.pow(1 + ret / 100, n), tag: 'misread', why: 'This ignores tax altogether.' }
        ],
        explain: mode === 'deferred'
          ? `${n0(P)} × (1 + ${p1(ret)})^${n} = ${n2(P * Math.pow(1 + ret / 100, n))}. Tax of ${t}% on the gain of ${n2(P * Math.pow(1 + ret / 100, n) - P)} leaves ${n2(def)} lakh.`
          : `${n0(P)} × [1 + ${p1(ret)} × (1 − ${t}%)]^${n} = ${n0(P)} × ${n4(1 + ret / 100 * (1 - t / 100))}^${n} = ${n2(acc)} lakh.` };
    } });

  QB.family({ id: 'l3x-bf-allocation', level: 3, subject: 'portfolio', topic: 'l3-attribution', difficulty: 2, count: 40,
    make(r) {
      const wp = r.step(5, 45, 1), wb = r.step(5, 45, 1), rbi = r.step(-10, 25, 0.5), rb = r.step(-5, 15, 0.5), rpi = r.step(-12, 28, 0.5);
      if (Math.abs(wp - wb) < 2 || Math.abs(rbi - rb) < 1 || Math.abs(rpi - rbi) < 1) return null;
      const ask = r.bool() ? 'allocation' : 'selection';
      const alloc = (wp - wb) / 100 * (rbi - rb), sel = wb / 100 * (rpi - rbi);
      const ans = ask === 'allocation' ? alloc : sel;
      const sector = r.pick(['banks', 'IT services', 'energy', 'consumer staples', 'healthcare', 'industrials']);
      const stem = `In the ${sector} sector, the fund weight is ${wp}% against a benchmark weight of ${wb}%. The fund’s ${sector} stocks returned ${p1(rpi)}, the benchmark’s ${sector} stocks ${p1(rbi)}, and the whole benchmark ${p1(rb)}. Using Brinson-Fachler, the ${ask} effect for ${sector} is closest to:`;
      return { inputs: { wp, wb, rbi, rb, rpi, ask }, stem, answer: ans, fmt: v => p2(v), minRel: 0.02,
        distractors: ask === 'allocation' ? [
          { value: (wp - wb) / 100 * rbi, tag: 'formula', why: 'This is the Brinson-Hood-Beebower form. Brinson-Fachler compares the sector with the whole benchmark: (Rb,i − Rb).' },
          { value: (wp - wb) / 100 * (rpi - rb), tag: 'input', why: 'Allocation uses the benchmark’s sector return, not the fund’s.' }
        ] : [
          { value: wp / 100 * (rpi - rbi), tag: 'input', why: 'Selection uses the benchmark weight. Using the fund weight mixes in the interaction effect.' },
          { value: wb / 100 * (rpi - rb), tag: 'formula', why: 'Selection compares the fund’s sector stocks with the benchmark’s stocks in the same sector, not with the whole benchmark.' }
        ],
        explain: ask === 'allocation'
          ? `Allocation = (${wp}% − ${wb}%) × (${p1(rbi)} − ${p1(rb)}) = ${p2(alloc)}.`
          : `Selection = ${wb}% × (${p1(rpi)} − ${p1(rbi)}) = ${p2(sel)}.` };
    } });

  QB.family({ id: 'l3x-shortfall', level: 3, subject: 'portfolio', topic: 'l3-trading-costs', difficulty: 3, count: 40,
    make(r) {
      const size = r.step(1000, 20000, 500), dec = r.step(100, 900, 1), drift = r.step(0.2, 2.5, 0.1), slip = r.step(0.1, 1.5, 0.1), fillPct = r.pick([70, 75, 80, 90]), up = r.step(1, 6, 0.5), fee = r.pick([0.02, 0.05, 0.1]);
      const arr = dec * (1 + drift / 100), ex = arr * (1 + slip / 100), cancel = dec * (1 + up / 100);
      if (cancel <= ex) return null;
      const filled = size * fillPct / 100;
      const total = filled * (arr - dec) + filled * (ex - arr) + (size - filled) * (cancel - dec) + filled * fee;
      const ans = total / (size * dec) * 1e4;
      const fund = r.pick(FUNDS);
      const stem = `${fund} decides to buy ${n0(size)} shares at ${n2(dec)}. The order reaches the market when the price is ${n2(arr)}, ${n0(filled)} shares fill at an average of ${n2(ex)}, fees are ${n2(fee)} per share filled, and the rest is cancelled when the price is ${n2(cancel)}. Implementation shortfall, in basis points of the paper portfolio, is closest to:`;
      return { inputs: { size, dec, arr, ex, filled, cancel, fee }, stem, answer: ans, fmt: v => F.n(v, 1) + ' bp', minRel: 0.02,
        distractors: [
          { value: (filled * (ex - dec) + filled * fee) / (size * dec) * 1e4, tag: 'formula', why: 'This leaves out the missed-trade cost on the ' + n0(size - filled) + ' shares never bought.' },
          { value: (filled * (ex - arr) + (size - filled) * (cancel - dec) + filled * fee) / (size * dec) * 1e4, tag: 'input', why: 'This measures execution from the arrival price and drops the delay cost between decision and arrival.' }
        ],
        explain: `Delay ${n2(filled * (arr - dec))} + execution ${n2(filled * (ex - arr))} + missed trade ${n2((size - filled) * (cancel - dec))} + fees ${n2(filled * fee)} = ${n2(total)}, on a paper portfolio of ${n0(size * dec)}: ${F.n(ans, 1)} bp.` };
    } });

  QB.family({ id: 'l3x-buyout-irr', level: 3, subject: 'private-markets', topic: 'l3-buyouts', difficulty: 2, count: 40,
    make(r) {
      const e0 = r.step(40, 200, 1), m0 = r.step(7, 13, 0.5), dpct = r.step(40, 70, 5), e1 = +(e0 * r.step(1.1, 2.2, 0.05)).toFixed(1), m1 = m0 + r.step(-2, 2, 0.5), pay = r.step(10, 60, 5), n = r.int(3, 7);
      const ev0 = e0 * m0, debt0 = ev0 * dpct / 100, eq0 = ev0 - debt0, debt1 = debt0 * (1 - pay / 100), eq1 = e1 * m1 - debt1;
      if (eq1 <= eq0 * 1.05) return null;
      const ans = 100 * (Math.pow(eq1 / eq0, 1 / n) - 1);
      const firm = r.pick(FIRMS), fund = r.pick(FUNDS);
      const stem = `${fund} buys ${firm} at ${F.n(m0, 1)}× EBITDA of ${n0(e0)} million, funding ${dpct}% with debt. It repays ${pay}% of the debt and sells after ${n} years at ${F.n(m1, 1)}× EBITDA of ${F.n(e1, 1)} million. With no interim distributions, the equity IRR is closest to:`;
      return { inputs: { e0, m0, dpct, e1, m1, pay, n }, stem, answer: ans, fmt: v => p1(v), minRel: 0.02,
        distractors: [
          { value: 100 * (eq1 / eq0 - 1) / n, tag: 'formula', why: 'This spreads the total gain evenly over the years. IRR compounds: MOIC^(1/n) − 1.' },
          { value: 100 * (Math.pow((e1 * m1) / ev0, 1 / n) - 1), tag: 'misread', why: 'This is the growth in enterprise value. The fund’s return is on its equity, after debt.' }
        ],
        explain: `Entry equity = ${n2(ev0)} − ${n2(debt0)} = ${n2(eq0)}. Exit equity = ${n2(e1 * m1)} − ${n2(debt1)} = ${n2(eq1)}. MOIC ${F.n(eq1 / eq0, 2)}×, so IRR = ${F.n(eq1 / eq0, 3)}^(1/${n}) − 1 = ${p1(ans)}.` };
    } });

  QB.family({ id: 'l3x-credit-excess', level: 3, subject: 'fixed-income', topic: 'l3-credit-strategies', difficulty: 2, count: 40,
    make(r) {
      const s = r.step(0.8, 6, 0.05), sd = r.step(2, 8, 0.1), ds = r.step(-0.8, 1.2, 0.05), pd = r.step(0, 4, 0.1), lgd = r.pick([40, 50, 60, 70]);
      if (Math.abs(ds) < 0.05) return null;
      const ans = s - sd * ds - pd * lgd / 100;
      const fund = r.pick(FUNDS);
      const stem = `${fund} holds a credit portfolio with a spread of ${p2(s)} and a spread duration of ${F.n(sd, 1)}. Over one year spreads ${ds > 0 ? 'widen' : 'tighten'} by ${F.n(Math.abs(ds) * 100, 0)} bp, the annual default rate is ${p1(pd)} and loss given default is ${lgd}%. The expected excess return is closest to:`;
      return { inputs: { s, sd, ds, pd, lgd }, stem, answer: ans, fmt: v => p2(v), minRel: 0.02,
        distractors: [
          { value: s + sd * ds - pd * lgd / 100, tag: 'sign', why: 'Widening spreads cause a price loss: the term is −spread duration × change in spread.' },
          { value: s - sd * ds - pd, tag: 'formula', why: 'Expected credit loss is the default rate times loss given default, not the default rate alone.' }
        ],
        explain: `${p2(s)} − ${F.n(sd, 1)} × ${ds >= 0 ? '' : '−'}${p2(Math.abs(ds))} − ${p1(pd)} × ${lgd}% = ${p2(ans)}.` };
    } });

  QB.family({ id: 'l3x-active-share', level: 3, subject: 'portfolio', topic: 'l3-equity-strategies', difficulty: 2, count: 40,
    make(r) {
      const wb = [r.int(15, 40), r.int(15, 40), r.int(10, 30)]; wb.push(100 - wb[0] - wb[1] - wb[2]); if (wb[3] < 5) return null;
      const wp = [r.int(0, 50), r.int(0, 50), r.int(0, 40)]; wp.push(100 - wp[0] - wp[1] - wp[2]); if (wp[3] < 0) return null;
      const ans = 0.5 * wb.reduce((s, w, i) => s + Math.abs(wp[i] - w), 0);
      if (ans < 5) return null;
      const names = r.shuffle(['Arjun Steel', 'Brighton Foods', 'Chola Finance', 'Delmar Pharma', 'Ellora Telecom', 'Fenwick Power']).slice(0, 4);
      const stem = `A benchmark holds ${names.map((nm, i) => nm + ' ' + wb[i] + '%').join(', ')}. A fund holds the same four stocks at ${wp.map(w => w + '%').join(', ')} respectively. The fund’s active share is closest to:`;
      return { inputs: { wp, wb }, stem, answer: ans, fmt: v => p1(v), minRel: 0.05,
        distractors: [
          { value: 2 * ans, tag: 'formula', why: 'This forgets to halve the sum of absolute weight differences.' },
          { value: Math.max(...wb.map((w, i) => Math.abs(wp[i] - w))), tag: 'formula', why: 'This takes only the biggest single bet. Active share adds every absolute weight difference and halves the total.' }
        ],
        explain: `½ × (${wb.map((w, i) => '|' + wp[i] + ' − ' + w + '|').join(' + ')}) = ½ × ${F.n(2 * ans, 0)} = ${p1(ans)}.` };
    } });

  QB.family({ id: 'l3x-fund-multiples', level: 3, subject: 'private-markets', topic: 'l3-private-structures', difficulty: 1, count: 40,
    make(r) {
      const paid = r.step(50, 500, 5), dist = r.step(0, 1.6, 0.05) * paid, nav = r.step(0.2, 1.4, 0.05) * paid;
      const ask = r.pick(['DPI', 'TVPI', 'RVPI']);
      const val = { DPI: dist / paid, TVPI: (dist + nav) / paid, RVPI: nav / paid };
      if (dist === 0 && ask === 'DPI') return null;
      const ans = val[ask], fund = r.pick(FUNDS) + ' Fund ' + r.pick(['II', 'III', 'IV']);
      const others = Object.keys(val).filter(k => k !== ask);
      const stem = `${fund} has called ${n0(paid)} million from investors, distributed ${n2(dist)} million and holds investments valued at ${n2(nav)} million. Its ${ask} is closest to:`;
      return { inputs: { paid, dist, nav, ask }, stem, answer: ans, fmt: v => n2(v) + '×', minRel: 0.02,
        distractors: others.map(k => ({ value: val[k], tag: 'misread', why: 'This is ' + k + '. ' + ask + ' = ' + (ask === 'DPI' ? 'distributions' : ask === 'RVPI' ? 'remaining value' : 'distributions + remaining value') + ' ÷ paid-in capital.' })),
        explain: `DPI = ${n2(dist)} ÷ ${n0(paid)} = ${n2(val.DPI)}. RVPI = ${n2(nav)} ÷ ${n0(paid)} = ${n2(val.RVPI)}. TVPI = DPI + RVPI = ${n2(val.TVPI)}.` };
    } });

  QB.family({ id: 'l3x-required-return', level: 3, subject: 'private-wealth', topic: 'l3-ips', difficulty: 1, count: 40,
    make(r) {
      const pf = r.step(50, 2000, 10), spend = r.step(2, 8, 0.1) / 100 * pf, inf = r.step(2, 6, 0.25), fee = r.pick([0.25, 0.5, 0.75, 1]);
      const s = 100 * spend / pf, add = r.bool();
      const ans = add ? s + inf + fee : 100 * ((1 + s / 100) * (1 + inf / 100) * (1 + fee / 100) - 1);
      const who = r.pick(PEOPLE);
      const stem = `${who} has a portfolio of ${n0(pf)} lakh and needs ${n2(spend)} lakh in the coming year, rising with inflation of ${p2(inf)}. Fees are ${p2(fee)} a year. Using the ${add ? 'additive' : 'multiplicative'} method, the required nominal return to keep the portfolio’s real value is closest to:`;
      return { inputs: { pf, spend, inf, fee, add }, stem, answer: ans, fmt: v => p2(v), minRel: 0.004,
        distractors: [
          { value: s + fee, tag: 'misread', why: 'This leaves out inflation, so the portfolio would shrink in real terms.' },
          { value: add ? s + inf : 100 * ((1 + s / 100) * (1 + inf / 100) - 1), tag: 'formula', why: 'This leaves out the fees, which also come out of the portfolio each year.' }
        ],
        explain: add
          ? `${p2(s)} spending + ${p2(inf)} inflation + ${p2(fee)} fees = ${p2(ans)}.`
          : `(1 + ${p2(s)}) × (1 + ${p2(inf)}) × (1 + ${p2(fee)}) − 1 = ${p2(ans)}.` };
    } });
})();
