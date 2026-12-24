/* Level I question templates, part B: equity, fixed income, derivatives, alternative investments and portfolio management.
   Every answer and every wrong option is computed from the drawn inputs. tests/checks/l1-b.mjs recomputes each answer
   a second way. All names are invented. */
(function () {
  'use strict';
  const QB = window.QB, F = QB.fmt;

  /* ---------- shared bits ---------- */
  const PEOPLE = ['Priya Menon', 'Arjun Rao', 'Meera Iyer', 'Kabir Shah', 'Ananya Das', 'Rohan Kulkarni', 'Sofia Lindqvist', 'Daniel Okafor',
    'Hannah Weber', 'Lucas Moreau', 'Aiko Tanaka', 'Mateo Garcia', 'Fatima Haddad', 'Liam Byrne', 'Ishaan Verma', 'Nisha Pillai',
    'Tomas Silva', 'Grace Mwangi', 'Vikram Bose', 'Elena Rossi'];
  const FIRMS = ['Tarnwell Industries', 'Quillora Systems', 'Varneth Logistics', 'Solvanta Chemicals', 'Anvika Textiles', 'Rudrani Steelworks',
    'Tejomaya Foods', 'Navrika Pharma', 'Pellmont Ceramics', 'Kestrova Energy', 'Halvard Marine', 'Ombrisa Retail', 'Sundarvel Motors',
    'Lumora Telecom', 'Brightmoor Cement', 'Zentara Software', 'Corvane Paper', 'Ilvanta Hotels'];
  const FUNDS = ['Banyan Ridge Partners', 'Copperleaf Macro Fund', 'Monsoon Peak Capital', 'Silverfen Opportunities Fund', 'Northwake Long/Short Fund',
    'Indigo Crest Capital', 'Saltmarsh Global Fund', 'Aravalli Event Fund', 'Halcyon Reef Partners', 'Tundra Arc Fund'];
  const CUR = ['₹', '$', '€', '£'];
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const sup = k => String(k).split('').map(ch => SUP[+ch]).join('');
  /* trimmed number for stems: 5 -> "5", 5.250 -> "5.25", grouped thousands, true minus sign */
  const num = (v, d) => QB.fmt.trim(v, d == null ? 4 : d);
  const pc = v => num(v) + '%';
  const fac = x => 1 + x / 100;
  const one = x => num(1 + x / 100, 6);
  const n2 = v => F.n(v, 2), n3 = v => F.n(v, 3), n4 = v => F.n(v, 4), p2 = v => F.pct(v, 2), p3 = v => F.pct(v, 3);
  const sp2 = v => (v > 0 ? '+' : '') + F.pct(v, 2), sp3 = v => (v > 0 ? '+' : '') + F.pct(v, 3);
  const mon = k => k === 1 ? '1 month' : k + ' months';
  const person = r => { const nm = r.pick(PEOPLE); return { nm, fn: nm.split(' ')[0] }; };

  /* =====================================================================
     EQUITY
     ===================================================================== */

  QB.family({ id: 'l1b-eq-margin-call', level: 1, subject: 'equity', topic: 'l1-margin', difficulty: 2, count: 40,
    make(r) {
      const P0 = r.step(20, 150, 0.5), im = r.pick([40, 45, 50, 55, 60, 65]), mm = r.pick([25, 30, 35]);
      const mode = r.pick(['price', 'price', 'fall']);
      const who = person(r), firm = r.pick(FIRMS);
      const loan = P0 * (1 - im / 100), call = loan / (1 - mm / 100);
      const lead = r.pick([
        `${who.nm} buys shares of ${firm} at ${n2(P0)} each in a margin account. The initial margin requirement is ${im}% and the maintenance margin is ${mm}%.`,
        `A broker sets an initial margin of ${im}% and a maintenance margin of ${mm}%. ${who.nm} uses the account to buy ${firm} shares at ${n2(P0)}.`,
        `${who.nm} borrows from a broker to buy ${firm} stock at ${n2(P0)} a share, putting up the minimum ${im}% initial margin. The broker's maintenance margin is ${mm}%.`
      ]);
      const work = `Loan per share = ${n2(P0)} × (1 − ${im}%) = ${n2(loan)}. A margin call comes when equity ÷ price falls to ${mm}%, which happens at ${n2(loan)} ÷ (1 − ${mm}%) = ${n2(call)}.`;
      if (mode === 'price') {
        return { inputs: { P0, im, mm, mode },
          stem: lead + ' ' + r.pick([`The share price below which ${who.fn} receives a margin call is closest to:`, `${who.fn} first gets a margin call if the price falls below a level closest to:`]),
          answer: call, fmt: n2,
          distractors: [
            { value: P0 * (1 - mm / 100), tag: 'formula', why: `This takes ${mm}% off the purchase price. The call price is the loan per share divided by (1 − maintenance margin).` },
            { value: loan, tag: 'misread', why: 'This is the loan per share, the price at which the equity would be zero. The broker calls well before that.' }
          ], explain: work };
      }
      const fall = (1 - call / P0) * 100;
      return { inputs: { P0, im, mm, mode },
        stem: lead + ` The percentage fall in the share price that would trigger a margin call is closest to:`,
        answer: fall, fmt: p2,
        distractors: [
          { value: im - mm, tag: 'formula', why: 'Subtracting the two margins does not work. The price must fall until equity ÷ price equals the maintenance margin.' },
          { value: im, tag: 'misread', why: `A ${im}% fall would wipe out the equity entirely. The margin call comes earlier.` }
        ], explain: work + ` Fall = 1 − ${n2(call)} ÷ ${n2(P0)} = ${p2(fall)}.` };
    } });

  QB.family({ id: 'l1b-eq-margin-return', level: 1, subject: 'equity', topic: 'l1-margin', difficulty: 2, count: 40,
    make(r) {
      const N = r.pick([100, 200, 250, 300, 400, 500, 800, 1000]), P0 = r.step(20, 90, 0.5);
      const P1 = +(P0 * (1 + r.step(-12, 30, 1) / 100)).toFixed(2);
      if (P1 === P0) return null;
      const im = r.step(40, 70, 5), rate = r.step(4, 10, 0.5);
      const D = r.bool() ? 0 : +(P0 * r.step(1, 4, 0.5) / 100).toFixed(2);
      const who = person(r), firm = r.pick(FIRMS);
      const cost = N * P0, own = cost * im / 100, loan = cost - own, interest = loan * rate / 100;
      const gain = N * (P1 - P0) + N * D - interest, ret = gain / own * 100;
      const divTxt = D ? ` The shares pay a dividend of ${n2(D)} per share during the year.` : ' The shares pay no dividend.';
      const stem = r.pick([
        `${who.nm} buys ${N} shares of ${firm} at ${n2(P0)} on margin, paying ${im}% of the cost and borrowing the rest at ${pc(rate)} a year.${divTxt} A year later ${who.fn} sells all the shares at ${n2(P1)}. Ignoring commissions, the return on ${who.fn}'s own money is closest to:`,
        `${who.nm} opens a margin position in ${firm}: ${N} shares bought at ${n2(P0)} with ${im}% initial margin. The broker charges ${pc(rate)} a year on the loan, paid when the position is closed.${divTxt} After one year the shares are sold at ${n2(P1)}. Ignoring transaction costs, ${who.fn}'s one-year return on equity is closest to:`
      ]);
      const ds = [{ value: (N * (P1 - P0) + N * D) / own * 100, tag: 'formula', why: `This leaves out the interest of ${n2(interest)} on the loan of ${n2(loan)}.` }];
      if (D && r.bool()) ds.push({ value: (N * (P1 - P0) - interest) / own * 100, tag: 'input', why: `This leaves out the dividends of ${N} × ${n2(D)} = ${n2(N * D)}.` });
      else ds.push({ value: (P1 - P0 + D) / P0 * 100, tag: 'input', why: `This is the return on the full purchase price, as if nothing were borrowed. ${who.fn} put up only ${im}% of it.` });
      return { inputs: { N, P0, P1, im, rate, D }, stem, answer: ret, fmt: p2, distractors: ds,
        explain: `Cost = ${N} × ${n2(P0)} = ${n2(cost)}; own money = ${im}% of that = ${n2(own)}; loan = ${n2(loan)}. Interest = ${n2(loan)} × ${pc(rate)} = ${n2(interest)}. Gain = ${N} × (${n2(P1)} − ${n2(P0)}${D ? ' + ' + n2(D) : ''}) − ${n2(interest)} = ${n2(gain)}. Return = ${n2(gain)} ÷ ${n2(own)} = ${p2(ret)}.` };
    } });

  QB.family({ id: 'l1b-eq-gordon', level: 1, subject: 'equity', topic: 'l1-ddm-multiples', difficulty: 2, count: 40,
    make(r) {
      const mode = r.pick(['paid', 'next']), D = r.step(0.8, 5, 0.05), req = r.step(7, 14, 0.25), g = r.step(1.5, 7, 0.25);
      if (req - g < 2) return null;
      const firm = r.pick(FIRMS);
      const D1 = mode === 'paid' ? D * fac(g) : D, k = (req - g) / 100, V = D1 / k;
      if (mode === 'paid') {
        return { inputs: { mode, D, req, g }, difficulty: 2,
          stem: r.pick([
            `${firm} has just paid an annual dividend of ${n2(D)} per share. Dividends are expected to grow at ${pc(g)} a year indefinitely, and shareholders require a return of ${pc(req)}. Using the Gordon growth model, the value of one share is closest to:`,
            `${firm}'s most recent annual dividend, paid yesterday, was ${n2(D)}. An analyst expects constant dividend growth of ${pc(g)} and uses a required return of ${pc(req)}. The intrinsic value per share is closest to:`
          ]), answer: V, fmt: n2,
          distractors: [
            { value: D / k, tag: 'input', why: `This uses the dividend just paid. The model needs next year's dividend: ${n2(D)} × ${one(g)} = ${n4(D1)}.` },
            { value: D1 / (req / 100), tag: 'formula', why: 'This divides by the required return alone. The denominator is r − g.' }
          ],
          explain: `D₁ = ${n2(D)} × ${one(g)} = ${n4(D1)}. Value = ${n4(D1)} ÷ (${pc(req)} − ${pc(g)}) = ${n4(D1)} ÷ ${num(k, 6)} = ${n2(V)}.` };
      }
      return { inputs: { mode, D, req, g }, difficulty: 1,
        stem: r.pick([
          `${firm} is expected to pay a dividend of ${n2(D)} per share next year. Dividends should then grow at ${pc(g)} a year for ever, and the required return is ${pc(req)}. The value of one share today is closest to:`,
          `An analyst forecasts a dividend of ${n2(D)} for ${firm} at the end of the coming year, growing at ${pc(g)} a year after that. With a required return of ${pc(req)}, the constant-growth value per share is closest to:`
        ]), answer: V, fmt: n2,
        distractors: [
          { value: D * fac(g) / k, tag: 'input', why: `This grows the dividend again, but ${n2(D)} is already next year's dividend.` },
          { value: V / fac(req), tag: 'formula', why: 'This discounts the result one more year. D₁ ÷ (r − g) already gives the value today.' }
        ],
        explain: `Value = D₁ ÷ (r − g) = ${n2(D)} ÷ (${pc(req)} − ${pc(g)}) = ${n2(D)} ÷ ${num(k, 6)} = ${n2(V)}.` };
    } });

  QB.family({ id: 'l1b-eq-justified-pe', level: 1, subject: 'equity', topic: 'l1-ddm-multiples', difficulty: 2, count: 40,
    make(r) {
      const p = r.pick([25, 30, 35, 40, 45, 55, 60, 65, 70, 75]), req = r.step(8, 14, 0.5);
      const src = r.pick(['g', 'g', 'roe']);
      let g, roe = null;
      if (src === 'roe') { roe = r.step(6, 16, 0.5); g = (100 - p) * roe / 100; } else g = r.step(2, 7, 0.5);
      if (req - g < 2 || g < 1.5) return null;
      const type = r.pick(['forward', 'trailing']), firm = r.pick(FIRMS);
      const k = (req - g) / 100, fwd = (p / 100) / k, trl = fwd * fac(g);
      const ans = type === 'forward' ? fwd : trl;
      const ret = (100 - p) / 100 / k * (type === 'forward' ? 1 : fac(g));
      const growTxt = src === 'roe'
        ? ` and reinvests the rest at a return on equity of ${pc(roe)}, which it expects to sustain`
        : `, and its dividends are expected to grow at a constant ${pc(g)} a year`;
      const what = type === 'forward' ? "justified forward P/E (price ÷ next year's earnings)" : "justified trailing P/E (price ÷ the latest year's earnings)";
      return { inputs: { p, req, src, g, roe, type }, difficulty: src === 'roe' ? 3 : 2,
        stem: `${firm} pays out ${p}% of its earnings as dividends${growTxt}. Investors require a return of ${pc(req)}. The ${what} is closest to:`,
        answer: ans, fmt: n2,
        distractors: [
          { value: type === 'forward' ? trl : fwd, tag: 'misread', why: type === 'forward' ? 'This is the trailing P/E. The forward P/E divides by next year\'s earnings, so it leaves out the (1 + g) factor.' : 'This is the forward P/E. The trailing P/E divides by this year\'s earnings, so multiply by (1 + g).' },
          { value: ret, tag: 'input', why: `This uses the retention ratio, ${100 - p}%, in place of the payout ratio, ${p}%.` }
        ],
        explain: (src === 'roe' ? `g = retention × ROE = ${100 - p}% × ${pc(roe)} = ${pc(g)}. ` : '') +
          `Forward P/E = payout ÷ (r − g) = ${num(p / 100)} ÷ ${num(k, 6)} = ${n2(fwd)}.` +
          (type === 'trailing' ? ` Trailing P/E = ${n2(fwd)} × (1 + g) = ${n2(fwd)} × ${one(g)} = ${n2(trl)}.` : '') };
    } });

  QB.family({ id: 'l1b-eq-sustainable-g', level: 1, subject: 'equity', topic: 'l1-ddm-multiples', difficulty: 2, count: 40,
    make(r) {
      const firm = r.pick(FIRMS), p = r.pick([20, 25, 30, 35, 40, 45, 55, 60, 65, 70]);
      if (r.bool()) {
        const EPS = r.step(1.5, 12, 0.05), DPS = +(EPS * p / 100).toFixed(2), roe = r.step(8, 24, 0.5);
        const b = 1 - DPS / EPS, g = b * roe;
        return { inputs: { mode: 'eps', EPS, DPS, roe }, difficulty: 1,
          stem: r.pick([
            `${firm} earned ${n2(EPS)} per share last year and paid a dividend of ${n2(DPS)} per share. Its return on equity is ${pc(roe)} and is expected to stay at that level. The sustainable growth rate is closest to:`,
            `Last year ${firm} reported earnings per share of ${n2(EPS)} and paid out ${n2(DPS)} per share in dividends. If its ${pc(roe)} return on equity and its payout policy both hold steady, its sustainable growth rate is closest to:`
          ]), answer: g, fmt: p2,
          distractors: [
            { value: (DPS / EPS) * roe, tag: 'input', why: 'This multiplies ROE by the payout ratio. Growth comes from the earnings the firm keeps, the retention ratio.' },
            { value: roe, tag: 'formula', why: 'This is ROE itself, which would be the growth rate only if the firm kept all of its earnings.' }
          ],
          explain: `Retention ratio = 1 − ${n2(DPS)} ÷ ${n2(EPS)} = ${num(b, 4)}. g = ${num(b, 4)} × ${pc(roe)} = ${p2(g)}.` };
      }
      const nm = r.step(4, 15, 0.5), at = r.step(0.6, 2, 0.1), em = r.step(1.3, 3, 0.1);
      const roe = nm * at * em, g = (1 - p / 100) * roe;
      if (g < 2 || g > 18) return null;
      return { inputs: { mode: 'dupont', nm, at, em, p }, difficulty: 2,
        stem: r.pick([
          `${firm} has a net profit margin of ${pc(nm)}, asset turnover of ${num(at)} and a financial leverage ratio (assets ÷ equity) of ${num(em)}. It pays out ${p}% of its earnings as dividends. Its sustainable growth rate is closest to:`,
          `An analyst gathers these figures for ${firm}: net margin ${pc(nm)}, total asset turnover ${num(at)}, equity multiplier ${num(em)} and dividend payout ratio ${p}%. The company's sustainable growth rate is closest to:`
        ]), answer: g, fmt: p2,
        distractors: [
          { value: (1 - p / 100) * nm * at, tag: 'formula', why: 'This uses return on assets (margin × turnover) and leaves out leverage. ROE = margin × turnover × leverage.' },
          { value: (p / 100) * roe, tag: 'input', why: `This multiplies ROE by the payout ratio, ${p}%. Growth comes from retained earnings, ${100 - p}%.` }
        ],
        explain: `ROE = ${pc(nm)} × ${num(at)} × ${num(em)} = ${p2(roe)}. Retention = 1 − ${p}% = ${100 - p}%. g = ${100 - p}% × ${p2(roe)} = ${p2(g)}.` };
    } });

  QB.family({ id: 'l1b-eq-two-stage', level: 1, subject: 'equity', topic: 'l1-ddm-multiples', difficulty: 3, count: 40,
    make(r) {
      const D0 = r.step(1, 4, 0.1), g1 = r.step(8, 20, 1), g2 = r.step(2, 6, 0.5), req = r.step(9, 14, 0.5);
      if (req - g2 < 3) return null;
      const firm = r.pick(FIRMS);
      const D1 = D0 * fac(g1), D2 = D1 * fac(g1), D3 = D2 * fac(g2), k = (req - g2) / 100, P2 = D3 / k, R = fac(req);
      const V = D1 / R + (D2 + P2) / (R * R);
      return { inputs: { D0, g1, g2, req },
        stem: r.pick([
          `${firm} has just paid a dividend of ${n2(D0)} per share. Analysts expect dividends to grow at ${pc(g1)} a year for each of the next two years and at ${pc(g2)} a year for ever after that. The required return is ${pc(req)}. The value of one share today is closest to:`,
          `An analyst values ${firm} with a two-stage dividend model: growth of ${pc(g1)} in each of years 1 and 2, then ${pc(g2)} a year indefinitely. The dividend just paid was ${n2(D0)} and the required return is ${pc(req)}. The estimated value per share is closest to:`
        ]), answer: V, fmt: n2,
        distractors: [
          { value: D1 / R + D2 / (R * R) + P2 / (R * R * R), tag: 'formula', why: 'This discounts the terminal value for three years. D₃ ÷ (r − g) is a value at the end of year 2, so discount it for two years.' },
          { value: D1 / R + (D2 + D2 / k) / (R * R), tag: 'input', why: 'This builds the year-2 value from D₂. The value at year 2 needs the next dividend, D₃ = D₂ × (1 + g).' }
        ],
        explain: `D₁ = ${n2(D0)} × ${one(g1)} = ${n4(D1)}; D₂ = ${n4(D2)}; D₃ = ${n4(D2)} × ${one(g2)} = ${n4(D3)}. Value at year 2 = ${n4(D3)} ÷ ${num(k, 6)} = ${n2(P2)}. Value today = ${n4(D1)} ÷ ${one(req)} + (${n4(D2)} + ${n2(P2)}) ÷ ${one(req)}² = ${n2(V)}.` };
    } });

  QB.family({ id: 'l1b-eq-implied-return', level: 1, subject: 'equity', topic: 'l1-ddm-multiples', difficulty: 2, count: 40,
    make(r) {
      const mode = r.pick(['paid', 'next']), P = r.step(20, 160, 0.5), g = r.step(2, 8, 0.25);
      const D = +(P * r.step(1.5, 6, 0.25) / 100).toFixed(2);
      const firm = r.pick(FIRMS);
      const D1 = mode === 'paid' ? D * fac(g) : D, req = D1 / P * 100 + g;
      const close = r.pick([`The required return implied by the market price is closest to:`, `If the market prices the shares correctly with the Gordon growth model, the implied cost of equity is closest to:`]);
      if (mode === 'paid') {
        return { inputs: { mode, P, D, g }, difficulty: 2,
          stem: `${firm} shares trade at ${n2(P)}. The company has just paid a dividend of ${n2(D)}, and dividends are expected to grow at ${pc(g)} a year for ever. ${close}`,
          answer: req, fmt: p2,
          distractors: [
            { value: D / P * 100 + g, tag: 'input', why: `This uses the dividend just paid. The model needs next year's dividend, ${n2(D)} × ${one(g)} = ${n4(D1)}.` },
            { value: D1 / P * 100, tag: 'formula', why: 'This is only the dividend yield. The required return adds the growth rate.' }
          ],
          explain: `D₁ = ${n2(D)} × ${one(g)} = ${n4(D1)}. r = D₁ ÷ P + g = ${n4(D1)} ÷ ${n2(P)} + ${pc(g)} = ${p2(D1 / P * 100)} + ${pc(g)} = ${p2(req)}.` };
      }
      return { inputs: { mode, P, D, g }, difficulty: 1,
        stem: `${firm} shares trade at ${n2(P)}. Next year's dividend is expected to be ${n2(D)}, and dividends should grow at ${pc(g)} a year after that. ${close}`,
        answer: req, fmt: p2,
        distractors: [
          { value: D * fac(g) / P * 100 + g, tag: 'input', why: `This grows the dividend again, but ${n2(D)} is already next year's dividend.` },
          { value: D / P * 100, tag: 'formula', why: 'This is only the dividend yield. The required return adds the growth rate.' }
        ],
        explain: `r = D₁ ÷ P + g = ${n2(D)} ÷ ${n2(P)} + ${pc(g)} = ${p2(D / P * 100)} + ${pc(g)} = ${p2(req)}.` };
    } });

  /* =====================================================================
     FIXED INCOME
     ===================================================================== */

  function bondPrice(c, y, n) { const v = 1 / fac(y); return c * (1 - Math.pow(v, n)) / (y / 100) + 100 * Math.pow(v, n); }

  QB.family({ id: 'l1b-fi-annual-price', level: 1, subject: 'fixed-income', topic: 'l1-bond-duration', difficulty: 2, count: 40,
    make(r) {
      const n = r.int(3, 10), c = r.step(2, 9, 0.25), y = r.step(2, 9, 0.25);
      if (Math.abs(c - y) < 0.5) return null;
      const firm = r.pick(FIRMS);
      const vn = Math.pow(1 / fac(y), n), pvC = c * (1 - vn) / (y / 100), pvF = 100 * vn, P = pvC + pvF;
      const d2 = r.bool()
        ? { value: 100, tag: 'input', why: `This discounts at the coupon rate. Price the bond at its yield to maturity, ${pc(y)}.` }
        : { value: bondPrice(y, c, n), tag: 'input', why: 'This swaps the coupon rate and the yield to maturity.' };
      return { inputs: { n, c, y },
        stem: r.pick([
          `A ${n}-year bond issued by ${firm} pays a ${pc(c)} coupon once a year. Its yield to maturity is ${pc(y)}. The bond's price per 100 of par value is closest to:`,
          `${firm} has an annual-pay bond with ${n} years left to maturity and a coupon rate of ${pc(c)}. If the market discount rate for the bond is ${pc(y)}, its price per 100 of par is closest to:`,
          `An investor is pricing a ${pc(c)} annual-coupon ${firm} bond that matures in exactly ${n} years. Comparable bonds yield ${pc(y)}. The price per 100 of par value is closest to:`
        ]), answer: P, fmt: n2,
        distractors: [
          { value: P - c * vn, tag: 'formula', why: `This leaves out the final coupon. The last payment is 100 plus a coupon of ${num(c)}.` },
          d2
        ],
        explain: `PV of the coupons = ${num(c)} × [1 − ${one(y)}⁻${sup(n)}] ÷ ${num(y / 100, 6)} = ${n2(pvC)}. PV of the 100 at maturity = 100 ÷ ${one(y)}${sup(n)} = ${n2(pvF)}. Price = ${n2(P)}. The coupon is ${c < y ? 'below' : 'above'} the yield, so the bond trades at a ${c < y ? 'discount' : 'premium'}.` };
    } });

  QB.family({ id: 'l1b-fi-semi-price', level: 1, subject: 'fixed-income', topic: 'l1-bond-duration', difficulty: 2, count: 40,
    make(r) {
      const n = r.int(2, 15), c = r.step(2, 9, 0.25), y = r.step(2, 9, 0.25);
      if (Math.abs(c - y) < 0.5) return null;
      const firm = r.pick(FIRMS), N = 2 * n, cp = c / 2, i = y / 200;
      const pv = (cpn, rate, per) => cpn * (1 - Math.pow(1 + rate, -per)) / rate + 100 * Math.pow(1 + rate, -per);
      const P = pv(cp, i, N), pvC = cp * (1 - Math.pow(1 + i, -N)) / i, pvF = 100 * Math.pow(1 + i, -N);
      const d2 = r.bool()
        ? { value: pv(c, i, N), tag: 'input', why: `This pays the full annual coupon of ${num(c)} every six months. Each payment is half of it, ${num(cp)}.` }
        : { value: pv(cp, y / 100, N), tag: 'input', why: `This discounts each half-year at the full annual yield. The rate per period is ${pc(y / 2)}.` };
      return { inputs: { n, c, y },
        stem: r.pick([
          `A ${n}-year bond issued by ${firm} pays a ${pc(c)} coupon semiannually. Its yield to maturity, quoted on a semiannual bond basis, is ${pc(y)}. The price per 100 of par value is closest to:`,
          `${firm} has a bond with ${n} years to maturity and a ${pc(c)} annual coupon rate, paid in two equal instalments each year. The yield is ${pc(y)} (a stated annual rate with semiannual compounding). The bond's price per 100 of par is closest to:`
        ]), answer: P, fmt: n2,
        distractors: [
          { value: pv(cp, i, n), tag: 'formula', why: `This uses ${n} periods. With coupons every six months there are ${N} half-year periods.` },
          d2
        ],
        explain: `Coupon per half-year = ${num(cp)}, rate per period = ${pc(y / 2)}, periods = ${N}. Price = ${num(cp)} × [1 − ${num(1 + i, 6)}⁻${sup(N)}] ÷ ${num(i, 6)} + 100 ÷ ${num(1 + i, 6)}${sup(N)} = ${n2(pvC)} + ${n2(pvF)} = ${n2(P)}.` };
    } });

  QB.family({ id: 'l1b-fi-dur-convexity', level: 1, subject: 'fixed-income', topic: 'l1-bond-duration', difficulty: 2, count: 40,
    make(r) {
      const D = r.step(2, 14, 0.1), C = Math.round(D * D * r.step(0.8, 1.3, 0.1) + D);
      const mode = r.pick(['pct', 'pct', 'price']);
      const bp = (mode === 'price' ? r.pick([75, 100, 125, 150, 200]) : r.pick([10, 20, 25, 30, 40, 50, 60, 75, 80, 100, 120, 150])) * (r.bool() ? 1 : -1);
      const dy = bp / 10000, durE = -D * dy * 100, convE = 0.5 * C * dy * dy * 100, pct = durE + convE;
      const firm = r.pick(FIRMS), move = bp > 0 ? 'rises' : 'falls';
      const cands = r.shuffle([
        { v: durE, tag: 'formula', why: `This leaves out the convexity adjustment, ½ × ${C} × (${num(Math.abs(dy), 4)})² = +${num(convE, 4)}%.` },
        { v: -durE + convE, tag: 'sign', why: `This gets the direction of the duration effect wrong. When yields ${bp > 0 ? 'rise, prices fall' : 'fall, prices rise'}.` },
        { v: durE + 2 * convE, tag: 'formula', why: 'This leaves out the ½ in the convexity term.' }
      ]).slice(0, 2);
      const work = `Duration effect = −${num(D)} × ${bp > 0 ? '' : '(−'}${num(Math.abs(dy), 4)}${bp > 0 ? '' : ')'} = ${sp3(durE)}. Convexity effect = ½ × ${C} × (${num(Math.abs(dy), 4)})² = +${num(convE, 4)}%. Total = ${sp3(pct)}.`;
      if (mode === 'pct') {
        return { inputs: { D, C, bp, mode },
          stem: r.pick([
            `A bond has an annual modified duration of ${num(D)} and an annual convexity of ${C}. If its yield ${move} by ${Math.abs(bp)} basis points, the estimated percentage change in its price, including the convexity adjustment, is closest to:`,
            `${firm}'s long bond has a modified duration of ${num(D)} and convexity of ${C}. Using both measures, the estimated percentage price change for a ${Math.abs(bp)} basis point ${bp > 0 ? 'increase' : 'decrease'} in yield is closest to:`
          ]), answer: pct, fmt: sp3,
          distractors: cands.map(x => ({ value: x.v, tag: x.tag, why: x.why })), explain: work };
      }
      const P0 = r.step(90, 110, 0.25), ans = P0 * (1 + pct / 100);
      return { inputs: { D, C, bp, mode, P0 },
        stem: `A ${firm} bond is priced at ${n2(P0)} per 100 of par. Its annual modified duration is ${num(D)} and its annual convexity is ${C}. If its yield ${move} by ${Math.abs(bp)} basis points, the estimated new price, including the convexity adjustment, is closest to:`,
        answer: ans, fmt: n2,
        distractors: cands.map(x => ({ value: P0 * (1 + x.v / 100), tag: x.tag, why: x.why })),
        explain: work + ` New price ≈ ${n2(P0)} × (1 ${pct >= 0 ? '+' : '−'} ${num(Math.abs(pct) / 100, 6)}) = ${n2(ans)}.` };
    } });

  QB.family({ id: 'l1b-fi-mac-mod', level: 1, subject: 'fixed-income', topic: 'l1-bond-duration', difficulty: 1, count: 40,
    make(r) {
      const mac = r.step(2, 12, 0.05), y = r.step(2, 10, 0.25), m = r.pick([1, 2]);
      const mode = r.pick(['mod', 'mod', 'chg']);
      const per = y / 100 / m, mod = mac / (1 + per), firm = r.pick(FIRMS);
      const desc = m === 2 ? `pays coupons semiannually and yields ${pc(y)} (a stated annual rate compounded twice a year)` : `pays an annual coupon and yields ${pc(y)}`;
      const work = `Modified duration = ${num(mac)} ÷ (1 + ${num(per, 6)}) = ${n3(mod)}.`;
      if (mode === 'mod') {
        return { inputs: { mac, y, m, mode }, difficulty: 1,
          stem: r.pick([
            `A bond with a Macaulay duration of ${num(mac)} years ${desc}. Its modified duration is closest to:`,
            `${firm}'s bond ${desc}, and its Macaulay duration is ${num(mac)} years. The bond's modified duration is closest to:`
          ]), answer: mod, fmt: n3,
          distractors: [
            { value: mac * (1 + per), tag: 'formula', why: 'This multiplies by one plus the yield. Modified duration divides by it.' },
            m === 2
              ? { value: mac / (1 + y / 100), tag: 'input', why: `This divides by one plus the full annual yield. With semiannual coupons use the rate per period, ${pc(y / 2)}.` }
              : { value: mac, tag: 'misread', why: 'This is the Macaulay duration itself. Modified duration divides it by one plus the yield.' }
          ], explain: work };
      }
      const bp = r.pick([10, 15, 20, 25, 30, 40, 50, 75, 100]) * (r.bool() ? 1 : -1), chg = -mod * bp / 100;
      return { inputs: { mac, y, m, mode, bp }, difficulty: 2,
        stem: `A bond with a Macaulay duration of ${num(mac)} years ${desc}. If its yield ${bp > 0 ? 'rises' : 'falls'} by ${Math.abs(bp)} basis points, the approximate percentage change in its price, using duration only, is closest to:`,
        answer: chg, fmt: sp3,
        distractors: [
          { value: -mac * bp / 100, tag: 'formula', why: 'This uses Macaulay duration directly. Convert to modified duration first.' },
          { value: -chg, tag: 'sign', why: `This has the wrong sign. Bond prices move opposite to yields.` }
        ],
        explain: work + ` %ΔP ≈ −${n3(mod)} × ${bp > 0 ? '' : '(−'}${num(Math.abs(bp) / 100, 4)}%${bp > 0 ? '' : ')'} = ${sp3(chg)}.` };
    } });

  QB.family({ id: 'l1b-fi-money-dur', level: 1, subject: 'fixed-income', topic: 'l1-bond-duration', difficulty: 2, count: 40,
    make(r) {
      const cur = r.pick(CUR), par = r.pick([2, 4, 5, 10, 15, 20, 25, 50]) * 1e6, price = r.step(88, 112, 0.25);
      if (Math.abs(price - 100) < 1) return null;
      const D = r.step(2, 12, 0.1), MV = par * price / 100, MD = D * MV, PVBP = MD * 1e-4;
      const mode = r.pick(['money', 'pvbp', 'loss']), firm = r.pick(FIRMS);
      const fm = v => cur + F.int(v);
      const lead = `A portfolio manager holds ${cur}${F.int(par)} par value of a ${firm} bond priced at ${n2(price)} per 100 of par (full price). The bond's annual modified duration is ${num(D)}.`;
      const work = `Market value = ${F.int(par)} × ${n2(price)} ÷ 100 = ${F.int(MV)}. Money duration = ${num(D)} × ${F.int(MV)} = ${F.int(MD)}.`;
      if (mode === 'money') {
        return { inputs: { par, price, D, mode }, stem: lead + ' The money duration of the position is closest to:', answer: MD, fmt: fm,
          distractors: [
            { value: D * par, tag: 'input', why: `This uses par value. Money duration uses the market value, ${n2(price)} per 100.` },
            { value: PVBP, tag: 'misread', why: 'This is the PVBP, money duration × 0.0001. Money duration itself is modified duration × market value.' }
          ], explain: work };
      }
      if (mode === 'pvbp') {
        return { inputs: { par, price, D, mode }, stem: lead + ' The price value of a basis point (PVBP) of the position is closest to:', answer: PVBP, fmt: fm,
          distractors: [
            { value: D * par * 1e-4, tag: 'input', why: `This uses par value. PVBP uses the market value, ${n2(price)} per 100.` },
            { value: MD * 0.01, tag: 'formula', why: 'This is the change for a 1% (100 basis point) move. A basis point is 0.01%.' }
          ], explain: work + ` PVBP = ${F.int(MD)} × 0.0001 = ${n2(PVBP)}.` };
      }
      const bp = r.pick([5, 10, 15, 20, 25, 30, 40, 50]), loss = MD * bp / 1e4;
      return { inputs: { par, price, D, mode, bp }, stem: lead + ` If the bond's yield rises by ${bp} basis points, the estimated fall in the value of the position is closest to:`, answer: loss, fmt: fm,
        distractors: [
          { value: D * par * bp / 1e4, tag: 'input', why: `This uses par value. Use the market value, ${n2(price)} per 100.` },
          { value: MD * bp / 100, tag: 'formula', why: `This treats ${bp} basis points as ${bp}%. One basis point is 0.0001.` }
        ], explain: work + ` Fall ≈ ${F.int(MD)} × ${num(bp / 1e4, 4)} = ${F.int(loss)}.` };
    } });

  QB.family({ id: 'l1b-fi-forward-rate', level: 1, subject: 'fixed-income', topic: 'l1-spot-forward-par', difficulty: 2, count: 40,
    make(r) {
      const z1 = r.step(1.5, 6, 0.25), z2 = +(z1 + r.step(-0.5, 1.5, 0.25)).toFixed(2), z3 = +(z2 + r.step(-0.5, 1.5, 0.25)).toFixed(2);
      if (z2 < 0.5 || z3 < 0.5) return null;
      const mode = r.pick(['1y1y', '2y1y', '1y2y']);
      const lead = r.pick([
        `Spot rates on government zero-coupon bonds (annual compounding) are ${pc(z1)} for 1 year, ${pc(z2)} for 2 years and ${pc(z3)} for 3 years.`,
        `The current spot curve, with annual compounding, is: 1-year ${pc(z1)}, 2-year ${pc(z2)}, 3-year ${pc(z3)}.`
      ]);
      const f11 = (fac(z2) ** 2 / fac(z1) - 1) * 100, f21 = (fac(z3) ** 3 / fac(z2) ** 2 - 1) * 100, f12 = (Math.sqrt(fac(z3) ** 3 / fac(z1)) - 1) * 100;
      if (mode === '1y1y') {
        if (z1 === z2) return null;
        return { inputs: { z1, z2, z3, mode }, difficulty: 2,
          stem: lead + ' The one-year rate one year from now (the 1y1y forward rate) is closest to:', answer: f11, fmt: p2,
          distractors: [
            { value: (z1 + z2) / 2, tag: 'formula', why: 'Averaging the spot rates does not give a forward rate.' },
            { value: z2, tag: 'misread', why: 'This is the 2-year spot rate, not the rate for year 2 alone.' }
          ],
          explain: `1 + f = ${one(z2)}² ÷ ${one(z1)} = ${num(fac(z2) ** 2 / fac(z1), 6)}, so 1y1y = ${p2(f11)}.` };
      }
      if (mode === '2y1y') {
        if (z2 === z3) return null;
        return { inputs: { z1, z2, z3, mode }, difficulty: 2,
          stem: lead + ' The one-year rate two years from now (the 2y1y forward rate) is closest to:', answer: f21, fmt: p2,
          distractors: [
            { value: (fac(z3) ** 2 / fac(z2) - 1) * 100, tag: 'formula', why: 'This uses the wrong powers. The 3-year rate compounds for three years and the 2-year rate for two.' },
            { value: z3, tag: 'misread', why: 'This is the 3-year spot rate, not the rate for year 3 alone.' }
          ],
          explain: `1 + f = ${one(z3)}³ ÷ ${one(z2)}² = ${num(fac(z3) ** 3 / fac(z2) ** 2, 6)}, so 2y1y = ${p2(f21)}.` };
      }
      if (z1 === z3) return null;
      return { inputs: { z1, z2, z3, mode }, difficulty: 3,
        stem: lead + ' The two-year rate one year from now (the 1y2y forward rate, as an annual rate) is closest to:', answer: f12, fmt: p2,
        distractors: [
          { value: (fac(z3) ** 3 / fac(z1) - 1) * 100, tag: 'formula', why: 'This is the total growth over the two years. Take the square root to get an annual rate.' },
          { value: f21, tag: 'misread', why: 'This is the one-year rate two years from now (2y1y), not the two-year rate one year from now.' }
        ],
        explain: `(1 + f)² = ${one(z3)}³ ÷ ${one(z1)} = ${num(fac(z3) ** 3 / fac(z1), 6)}, so 1y2y = √${num(fac(z3) ** 3 / fac(z1), 6)} − 1 = ${p2(f12)}.` };
    } });

  QB.family({ id: 'l1b-fi-spot-price', level: 1, subject: 'fixed-income', topic: 'l1-spot-forward-par', difficulty: 2, count: 40,
    make(r) {
      const n = r.int(2, 4), c = r.step(2, 8, 0.5), z = [r.step(1.5, 6, 0.25)];
      for (let k = 1; k < n; k++) z.push(+(z[k - 1] + r.step(-0.5, 1, 0.25)).toFixed(2));
      if (z.some(v => v < 0.5) || z[n - 1] === z[0]) return null;
      const firm = r.pick(FIRMS);
      const cf = t => c + (t === n ? 100 : 0);
      const pvs = z.map((zt, k) => cf(k + 1) / Math.pow(fac(zt), k + 1));
      const P = pvs.reduce((a, b) => a + b, 0);
      const at = rate => z.reduce((s, _, k) => s + cf(k + 1) / Math.pow(fac(rate), k + 1), 0);
      const list = z.map((zt, k) => `${pc(zt)} for ${k + 1} year${k ? 's' : ''}`).join(', ');
      return { inputs: { c, z },
        stem: r.pick([
          `Spot rates (annual compounding) are ${list}. A ${n}-year bond issued by ${firm} pays a ${pc(c)} annual coupon. Its price per 100 of par value is closest to:`,
          `An analyst values a ${pc(c)} annual-coupon ${firm} bond that matures in ${n} years, using these spot rates (annual compounding): ${list}. The no-arbitrage price per 100 of par is closest to:`
        ]), answer: P, fmt: n2,
        distractors: [
          { value: at(z[n - 1]), tag: 'formula', why: `This discounts every cash flow at the ${n}-year spot rate. Each cash flow takes the spot rate for its own date.` },
          { value: at(z[0]), tag: 'input', why: 'This discounts every cash flow at the 1-year spot rate. Each cash flow takes the spot rate for its own date.' }
        ],
        explain: z.map((zt, k) => `${num(cf(k + 1))} ÷ ${one(zt)}${k ? sup(k + 1) : ''}`).join(' + ') + ' = ' + pvs.map(n2).join(' + ') + ` = ${n2(P)}.` };
    } });

  QB.family({ id: 'l1b-fi-current-yield', level: 1, subject: 'fixed-income', topic: 'l1-bond-duration', difficulty: 1, count: 40,
    make(r) {
      const c = r.step(2, 9, 0.25), price = r.step(85, 115, 0.25), n = r.int(2, 12), semi = r.bool();
      if (Math.abs(price - 100) < 1) return null;
      const firm = r.pick(FIRMS), cy = c / price * 100;
      return { inputs: { c, price },
        stem: r.pick([
          `A ${firm} bond with ${n} years to maturity pays a ${pc(c)} coupon ${semi ? 'semiannually' : 'annually'} and trades at ${n2(price)} per 100 of par. Its current yield is closest to:`,
          `${firm}'s ${pc(c)} bond (coupons paid ${semi ? 'twice a year' : 'once a year'}) matures in ${n} years and is quoted at ${n2(price)}. The bond's current yield is closest to:`
        ]), answer: cy, fmt: p2,
        distractors: [
          { value: c, tag: 'input', why: 'This is the coupon rate, coupon ÷ par. Current yield divides the annual coupon by the price.' },
          semi
            ? { value: c / 2 / price * 100, tag: 'misread', why: 'This uses one semiannual coupon. Current yield uses the full year\'s coupons.' }
            : { value: (c + (100 - price) / n) / price * 100, tag: 'misread', why: 'This adds a yearly pull to par, which belongs in an estimate of yield to maturity, not in the current yield.' }
        ],
        explain: `Current yield = annual coupon ÷ price = ${num(c)} ÷ ${n2(price)} = ${p2(cy)}.` };
    } });

  QB.family({ id: 'l1b-fi-waterfall', level: 1, subject: 'fixed-income', topic: 'l1-securitization', difficulty: 2, count: 40,
    make(r) {
      const P = r.pick([200, 250, 300, 400, 500, 600, 800, 1000]), sp = r.pick([70, 75, 80, 85]), mp = r.pick([8, 10, 12, 15]), jp = 100 - sp - mp;
      if (jp < 3) return null;
      const S = P * sp / 100, M = P * mp / 100, J = P * jp / 100, cur = r.pick(CUR);
      const coll = r.pick(['auto loans', 'credit card receivables', 'equipment leases', 'student loans', 'non-agency residential mortgages', 'small-business loans']);
      const m = v => num(v, 1);
      const lead = `A ${cur}${P} million pool of ${coll} backs an asset-backed deal with three tranches: senior ${cur}${m(S)} million, mezzanine ${cur}${m(M)} million and equity (first loss) ${cur}${m(J)} million. Losses are absorbed in reverse order of seniority.`;
      if (r.pick(['mezz', 'mezz', 'senior']) === 'mezz') {
        const L = r.int(Math.ceil(J + 1), Math.floor(J + M - 1)), ml = L - J, ans = ml / M * 100;
        return { inputs: { P, sp, mp, L, mode: 'mezz' },
          stem: lead + ` If the pool suffers credit losses of ${cur}${L} million, the loss on the mezzanine tranche as a percentage of its par value is closest to:`,
          answer: ans, fmt: p2,
          distractors: [
            { value: L / P * 100, tag: 'formula', why: 'This spreads the losses pro rata over the whole pool. Losses hit the most junior tranche first.' },
            { value: ml / P * 100, tag: 'misread', why: 'This expresses the mezzanine loss as a share of the whole pool, not of the tranche.' }
          ],
          explain: `The equity tranche absorbs the first ${m(J)}, leaving ${L} − ${m(J)} = ${m(ml)} for the mezzanine. As a share of its ${m(M)}: ${m(ml)} ÷ ${m(M)} = ${p2(ans)}.` };
      }
      const L = r.int(Math.ceil(J + M + 1), Math.floor(J + M + P * 0.12)), ans = L - J - M;
      return { inputs: { P, sp, mp, L, mode: 'senior' },
        stem: lead + ` If the pool suffers credit losses of ${cur}${L} million, the loss borne by the senior tranche is closest to:`,
        answer: ans, fmt: v => cur + F.n(v, 1) + ' million',
        distractors: [
          { value: L * sp / 100, tag: 'formula', why: `This spreads the losses pro rata (${sp}% to the senior tranche). The junior tranches absorb losses first.` },
          { value: L - J, tag: 'misread', why: `This lets only the equity tranche absorb losses before the senior tranche. The mezzanine takes the next ${m(M)}.` }
        ],
        explain: `Equity absorbs ${m(J)} and mezzanine ${m(M)}, ${m(J + M)} in all. The senior tranche takes the rest: ${L} − ${m(J + M)} = ${m(ans)} million.` };
    } });

  QB.family({ id: 'l1b-fi-smm', level: 1, subject: 'fixed-income', topic: 'l1-securitization', difficulty: 2, count: 40,
    make(r) {
      const cpr = r.step(2, 18, 0.5), smm = (1 - Math.pow(1 - cpr / 100, 1 / 12)) * 100;
      const work = `SMM = 1 − (1 − ${num(cpr / 100, 4)})^(1/12) = ${num(smm, 4)}%.`;
      if (r.bool()) {
        return { inputs: { cpr, mode: 'smm' },
          stem: r.pick([
            `A mortgage pass-through security is priced assuming a conditional prepayment rate (CPR) of ${pc(cpr)} a year. The equivalent single monthly mortality rate (SMM) is closest to:`,
            `An analyst models an agency mortgage pool at ${pc(cpr)} CPR. The monthly prepayment rate (SMM) that matches this assumption is closest to:`
          ]), answer: smm, fmt: p3,
          distractors: [
            { value: cpr / 12, tag: 'formula', why: 'Dividing the CPR by 12 ignores compounding. SMM = 1 − (1 − CPR)^(1/12).' },
            { value: (Math.pow(1 + cpr / 100, 1 / 12) - 1) * 100, tag: 'sign', why: 'This compounds the CPR upwards. Work from the share of the balance that survives, 1 − CPR.' }
          ], explain: work };
      }
      const cur = r.pick(CUR), B = r.step(40, 400, 5), SP = +(B * r.step(0.6, 1.6, 0.1) / 100).toFixed(2), pre = smm / 100 * (B - SP);
      return { inputs: { cpr, mode: 'prepay', B, SP },
        stem: `A residential mortgage pool has a balance of ${cur}${num(B)} million at the start of the month, and scheduled principal repayments for the month are ${cur}${n2(SP)} million. If prepayments run at ${pc(cpr)} CPR, the prepayment expected this month is closest to:`,
        answer: pre, fmt: v => cur + F.n(v, 3) + ' million',
        distractors: [
          { value: smm / 100 * B, tag: 'input', why: 'This applies the SMM to the whole starting balance. Prepayments come out of the balance left after scheduled principal.' },
          { value: cpr / 1200 * (B - SP), tag: 'formula', why: 'This uses CPR ÷ 12 as the monthly rate. Convert with SMM = 1 − (1 − CPR)^(1/12).' }
        ],
        explain: work + ` Prepayment = ${num(smm, 4)}% × (${num(B)} − ${n2(SP)}) = ${F.n(pre, 3)} million.` };
    } });

  /* =====================================================================
     DERIVATIVES
     ===================================================================== */

  QB.family({ id: 'l1b-dv-forward-price', level: 1, subject: 'derivatives', topic: 'l1-forward-pricing', difficulty: 2, count: 40,
    make(r) {
      const mode = r.pick(['none', 'income', 'income', 'cost']);
      const S0 = r.step(20, 250, 0.5), rf = r.step(2, 8, 0.25), T = mode === 'none' ? r.pick([3, 6, 9]) : r.pick([6, 9, 12]), tau = T / 12;
      const firm = r.pick(FIRMS);
      let t = 0, I = 0;
      if (mode !== 'none') { t = r.int(1, T - 1); I = +(S0 * r.step(1, 4, 0.5) / 100).toFixed(2); }
      const grow = fac(rf) ** tau, pvI = I / fac(rf) ** (t / 12);
      const F0 = (mode === 'income' ? S0 - pvI : mode === 'cost' ? S0 + pvI : S0) * grow;
      const rateTxt = `The risk-free rate is ${pc(rf)} a year with annual compounding.`;
      if (mode === 'none') {
        return { inputs: { mode, S0, rf, T }, difficulty: 1,
          stem: `Shares of ${firm}, which pay no dividends, trade at ${n2(S0)}. ${rateTxt} The no-arbitrage price of a ${T}-month forward contract on one share is closest to:`,
          answer: F0, fmt: n2,
          distractors: [
            { value: S0 * fac(rf), tag: 'input', why: `This compounds for a full year. The contract runs ${T} months, so use (1 + r)^(${T}/12).` },
            { value: S0 / grow, tag: 'sign', why: 'This discounts the spot price. The forward price compounds it at the risk-free rate.' }
          ],
          explain: `F₀ = ${n2(S0)} × ${one(rf)}^(${T}/12) = ${n2(F0)}.` };
      }
      if (mode === 'income') {
        return { inputs: { mode, S0, rf, T, t, I }, difficulty: 2,
          stem: r.pick([
            `Shares of ${firm} trade at ${n2(S0)}. A dividend of ${n2(I)} per share will be paid in ${mon(t)}. ${rateTxt} The no-arbitrage price of a ${T}-month forward contract on one share is closest to:`,
            `A dealer is quoting a ${T}-month forward on ${firm} stock, now at ${n2(S0)}. The company will pay a dividend of ${n2(I)} in ${mon(t)}. ${rateTxt} The arbitrage-free forward price is closest to:`
          ]), answer: F0, fmt: n2,
          distractors: [
            { value: S0 * grow, tag: 'formula', why: 'This ignores the dividend. Subtract its present value from the spot price before compounding.' },
            { value: (S0 + pvI) * grow, tag: 'sign', why: 'This adds the dividend. Income paid to the holder of the asset lowers the forward price.' }
          ],
          explain: `PV of the dividend = ${n2(I)} ÷ ${one(rf)}^(${t}/12) = ${n4(pvI)}. F₀ = (${n2(S0)} − ${n4(pvI)}) × ${one(rf)}^(${T}/12) = ${n2(F0)}.` };
      }
      const good = r.pick(['copper', 'cocoa', 'platinum', 'crude palm oil', 'coffee']);
      return { inputs: { mode, S0, rf, T, t, I }, difficulty: 2,
        stem: `Spot ${good} trades at ${n2(S0)} per unit. Storage and insurance of ${n2(I)} per unit must be paid in ${mon(t)}. ${rateTxt} The no-arbitrage price of a ${T}-month forward contract for one unit is closest to:`,
        answer: F0, fmt: n2,
        distractors: [
          { value: S0 * grow, tag: 'formula', why: 'This ignores the storage cost. Add its present value to the spot price before compounding.' },
          { value: (S0 - pvI) * grow, tag: 'sign', why: 'This subtracts the storage cost. Costs of holding the asset raise the forward price.' }
        ],
        explain: `PV of the storage cost = ${n2(I)} ÷ ${one(rf)}^(${t}/12) = ${n4(pvI)}. F₀ = (${n2(S0)} + ${n4(pvI)}) × ${one(rf)}^(${T}/12) = ${n2(F0)}.` };
    } });

  QB.family({ id: 'l1b-dv-forward-value', level: 1, subject: 'derivatives', topic: 'l1-forward-pricing', difficulty: 2, count: 40,
    make(r) {
      const S0 = r.step(30, 200, 0.5), rf = r.step(2, 8, 0.25), T = r.pick([6, 9, 12]), t = r.int(1, T - 1);
      const F0 = +(S0 * fac(rf) ** (T / 12)).toFixed(2), St = +(S0 * (1 + r.step(-12, 12, 1) / 100)).toFixed(2);
      const side = r.pick(['long', 'short']), who = person(r), firm = r.pick(FIRMS);
      const rem = T - t, pvF = F0 / fac(rf) ** (rem / 12), Vl = St - pvF, V = side === 'long' ? Vl : -Vl;
      if (Math.abs(V) < 0.5) return null;
      const stem = r.pick([
        `${mon(t)[0].toUpperCase() + mon(t).slice(1)} ago, ${who.nm} entered a ${side} ${T}-month forward contract to ${side === 'long' ? 'buy' : 'sell'} one ${firm} share at ${n2(F0)}. The share now trades at ${n2(St)} and pays no dividends. The risk-free rate is ${pc(rf)} with annual compounding. The value of ${who.fn}'s position today is closest to:`,
        `A fund ${side === 'long' ? 'bought' : 'sold'} ${firm} stock forward at ${n2(F0)} for delivery in ${T} months. After ${mon(t)} the stock trades at ${n2(St)}; it pays no dividends. With a risk-free rate of ${pc(rf)} (annual compounding), the value of the fund's ${side} forward position is closest to:`
      ]);
      return { inputs: { F0, St, rf, T, t, side }, stem, answer: V, fmt: n2,
        distractors: [
          { value: side === 'long' ? St - F0 : F0 - St, tag: 'formula', why: `This compares the spot price with the forward price without discounting. The forward price is paid in ${mon(rem)}, so use its present value.` },
          { value: -V, tag: 'sign', why: 'This is the value to the other side of the contract.' }
        ],
        explain: `PV of the forward price = ${n2(F0)} ÷ ${one(rf)}^(${rem}/12) = ${n2(pvF)}. Long value = ${n2(St)} − ${n2(pvF)} = ${n2(Vl)}${side === 'short' ? `, so the short position is worth ${n2(V)}` : ''}.` };
    } });

  QB.family({ id: 'l1b-dv-put-call-parity', level: 1, subject: 'derivatives', topic: 'l1-put-call-parity', difficulty: 2, count: 40,
    make(r) {
      const S = r.step(20, 150, 0.5), X = Math.round(S * r.step(0.85, 1.15, 0.05)), rf = r.step(1, 7, 0.25), T = r.pick([3, 6, 9, 12]);
      const pvX = X / fac(rf) ** (T / 12), tv = +(S * r.step(1.5, 6, 0.5) / 100).toFixed(2), firm = r.pick(FIRMS);
      const tail = `The risk-free rate is ${pc(rf)} a year (annual compounding) and the stock pays no dividends.`;
      const pvTxt = `PV(X) = ${X} ÷ ${one(rf)}^(${T}/12) = ${n4(pvX)}.`;
      if (r.bool()) {
        const c = +(Math.max(0, S - pvX) + tv).toFixed(2), p = c - S + pvX;
        const sw = c + S - pvX;
        const d2 = sw > 0.5 ? { value: sw, tag: 'sign', why: 'This puts the share on the wrong side. From c + PV(X) = p + S, p = c − S + PV(X).' }
          : T !== 12 ? { value: c - S + X / fac(rf), tag: 'input', why: `This discounts the exercise price for a full year. The options expire in ${T} months.` } : null;
        if (!d2) return null;
        return { inputs: { S, X, rf, T, given: c, find: 'put' },
          stem: `${firm} shares trade at ${n2(S)}. A European call option with an exercise price of ${X}, expiring in ${T} months, is priced at ${n2(c)}. ${tail} Using put–call parity, the price of a European put with the same exercise price and expiry is closest to:`,
          answer: p, fmt: n2,
          distractors: [
            { value: c - S + X, tag: 'formula', why: `This uses the exercise price itself. Parity uses its present value, ${n2(pvX)}.` }, d2
          ],
          explain: `${pvTxt} From c + PV(X) = p + S: p = ${n2(c)} − ${n2(S)} + ${n4(pvX)} = ${n2(p)}.` };
      }
      const p = +(Math.max(0, pvX - S) + tv).toFixed(2), c = p + S - pvX;
      const sw = p - S + pvX;
      const d2 = sw > 0.5 ? { value: sw, tag: 'sign', why: 'This puts the share on the wrong side. From c + PV(X) = p + S, c = p + S − PV(X).' }
        : T !== 12 ? { value: p + S - X / fac(rf), tag: 'input', why: `This discounts the exercise price for a full year. The options expire in ${T} months.` } : null;
      if (!d2) return null;
      return { inputs: { S, X, rf, T, given: p, find: 'call' },
        stem: `${firm} shares trade at ${n2(S)}. A European put option with an exercise price of ${X}, expiring in ${T} months, is priced at ${n2(p)}. ${tail} Using put–call parity, the price of a European call with the same exercise price and expiry is closest to:`,
        answer: c, fmt: n2,
        distractors: [
          { value: p + S - X, tag: 'formula', why: `This uses the exercise price itself. Parity uses its present value, ${n2(pvX)}.` }, d2
        ],
        explain: `${pvTxt} From c + PV(X) = p + S: c = ${n2(p)} + ${n2(S)} − ${n4(pvX)} = ${n2(c)}.` };
    } });

  QB.family({ id: 'l1b-dv-option-profit', level: 1, subject: 'derivatives', topic: 'l1-put-call-parity', difficulty: 1, count: 40,
    make(r) {
      const X = r.int(20, 150), prem = +(X * r.step(2, 8, 0.5) / 100).toFixed(2);
      const type = r.pick(['call', 'put']), side = r.pick(['long', 'short']), who = person(r), firm = r.pick(FIRMS);
      const open = side === 'long'
        ? `${who.nm} buys a ${type} option on ${firm} with an exercise price of ${X}, paying a premium of ${n2(prem)}.`
        : `${who.nm} writes (sells) a ${type} option on ${firm} with an exercise price of ${X}, receiving a premium of ${n2(prem)}.`;
      if (r.int(1, 4) === 1) {
        const S0 = +(X * (1 + r.step(-8, 8, 1) / 100)).toFixed(2);
        if (S0 === X) return null;
        const be = type === 'call' ? X + prem : X - prem;
        return { inputs: { X, prem, type, side, mode: 'be', S0 }, difficulty: 1,
          stem: `The share price of ${firm} is ${n2(S0)}. ${open} The share price at expiry at which ${who.fn} breaks even is closest to:`,
          answer: be, fmt: n2,
          distractors: [
            { value: type === 'call' ? X - prem : X + prem, tag: 'sign', why: `This moves the wrong way from the exercise price. A ${type} breaks even at the exercise price ${type === 'call' ? 'plus' : 'minus'} the premium.` },
            { value: type === 'call' ? S0 + prem : S0 - prem, tag: 'misread', why: `This starts from today's share price, ${n2(S0)}. Break-even starts from the exercise price.` }
          ],
          explain: `Break-even = ${X} ${type === 'call' ? '+' : '−'} ${n2(prem)} = ${n2(be)}, for buyer and writer alike.` };
      }
      const ST = +(X * (1 + r.step(-25, 25, 1) / 100)).toFixed(2);
      const payoff = type === 'call' ? Math.max(0, ST - X) : Math.max(0, X - ST), longP = payoff - prem, P = side === 'long' ? longP : -longP;
      if (Math.abs(P) < 0.01) return null;
      return { inputs: { X, prem, type, side, mode: 'profit', ST }, difficulty: side === 'long' ? 1 : 2,
        stem: `${open} At expiry the share price is ${n2(ST)}. ${who.fn}'s profit per share (negative for a loss) is closest to:`,
        answer: P, fmt: n2,
        distractors: [
          { value: side === 'long' ? payoff : -payoff, tag: 'formula', why: `This is the payoff only. Profit also counts the premium of ${n2(prem)} ${side === 'long' ? 'paid' : 'received'}.` },
          { value: -P, tag: 'sign', why: `This is the profit to the ${side === 'long' ? 'writer' : 'buyer'} of the option.` }
        ],
        explain: `Payoff = max(0, ${type === 'call' ? n2(ST) + ' − ' + X : X + ' − ' + n2(ST)}) = ${n2(payoff)}. Buyer's profit = ${n2(payoff)} − ${n2(prem)} = ${n2(longP)}${side === 'short' ? `, so the writer's profit is ${n2(P)}` : ''}.` };
    } });

  QB.family({ id: 'l1b-dv-binomial', level: 1, subject: 'derivatives', topic: 'l1-put-call-parity', difficulty: 3, count: 40,
    make(r) {
      const S = r.int(20, 120), u = r.step(1.1, 1.4, 0.05), d = r.step(0.7, 0.95, 0.05), rf = r.step(2, 8, 0.5);
      if (!(d < fac(rf) && fac(rf) < u)) return null;
      const type = r.pick(['call', 'call', 'put']), X = Math.round(S * r.step(0.9, 1.1, 0.05)), firm = r.pick(FIRMS);
      const Su = S * u, Sd = S * d;
      const pay = s => type === 'call' ? Math.max(0, s - X) : Math.max(0, X - s);
      const vu = pay(Su), vd = pay(Sd);
      if (vu === vd) return null;
      const q = (fac(rf) - d) / (u - d), V = (q * vu + (1 - q) * vd) / fac(rf);
      const cands = r.shuffle([
        { value: q * vu + (1 - q) * vd, tag: 'formula', why: `This leaves the expected payoff undiscounted. Divide by ${one(rf)}.` },
        { value: 0.5 * (vu + vd) / fac(rf), tag: 'input', why: `This weights the up and down moves equally. Use the risk-neutral probability, q = ${num(q, 4)}.` },
        { value: ((1 - q) * vu + q * vd) / fac(rf), tag: 'sign', why: 'This attaches q to the down move. q is the risk-neutral probability of the up move.' }
      ]).slice(0, 2);
      const lead = r.bool()
        ? `${firm} shares trade at ${S}. Over the next year the price will either rise by a factor of ${num(u)} or fall by a factor of ${num(d)}.`
        : `${firm} stock trades at ${S}. In one year it will be worth either ${n2(Su)} or ${n2(Sd)}.`;
      return { inputs: { S, u, d, rf, X, type },
        stem: `${lead} The risk-free rate is ${pc(rf)} a year. Using a one-period binomial model, the value of a one-year European ${type} option with an exercise price of ${X} is closest to:`,
        answer: V, fmt: n2, distractors: cands,
        explain: `Up price ${n2(Su)}, down price ${n2(Sd)}; the ${type} pays ${n2(vu)} and ${n2(vd)}. q = (${one(rf)} − ${num(d)}) ÷ (${num(u)} − ${num(d)}) = ${num(q, 4)}. Value = (${num(q, 4)} × ${n2(vu)} + ${num(1 - q, 4)} × ${n2(vd)}) ÷ ${one(rf)} = ${n2(V)}.` };
    } });

  /* =====================================================================
     ALTERNATIVE INVESTMENTS
     ===================================================================== */

  /* o: { basis: 'begin' | 'end', net: incentive fee on the value after the management fee, hurdle: %, soft: bool, hwm: value } */
  function hf(B, G, m, inc, o) {
    const E = B * fac(G), M = m / 100 * (o.basis === 'begin' ? B : E), after = o.net ? E - M : E;
    let base;
    if (o.hurdle) { const hv = B * fac(o.hurdle); base = after > hv ? (o.soft ? after - B : after - hv) : 0; }
    else if (o.hwm) base = Math.max(0, after - Math.max(B, o.hwm));
    else base = Math.max(0, after - B);
    const I = inc / 100 * base, V = E - M - I;
    return { E, M, I, V, after, ret: (V - B) / B * 100 };
  }

  QB.family({ id: 'l1b-alt-hf-fees', level: 1, subject: 'alternatives', topic: 'l1-hedge-fund-fees', difficulty: 2, count: 40,
    make(r) {
      const B = r.pick([50, 80, 100, 120, 150, 200, 250, 400]), G = r.step(6, 30, 1), m = r.pick([1, 1.5, 2]), inc = r.pick([15, 20, 25]);
      const mode = r.pick(['A', 'B', 'C', 'D']), fund = r.pick(FUNDS), cur = r.pick(CUR);
      let o, fee, ds, diff = 2;
      if (mode === 'A') {
        o = { basis: 'end', net: true };
        fee = `It charges a ${pc(m)} management fee based on year-end assets and a ${inc}% incentive fee on the gain after the management fee.`;
        ds = [[{ basis: 'end', net: false }, 'formula', 'This charges the incentive fee on the gross gain. Here it is charged on the gain after the management fee.'],
          [{ basis: 'begin', net: true }, 'input', 'This charges the management fee on starting assets. This fund charges it on year-end assets.']];
      } else if (mode === 'B') {
        o = { basis: 'begin', net: false };
        fee = `It charges a ${pc(m)} management fee based on assets at the start of the year and a ${inc}% incentive fee on the gross gain, with the two fees calculated independently.`;
        ds = [[{ basis: 'begin', net: true }, 'misread', 'This deducts the management fee before working out the incentive fee. Here the two fees are calculated independently.'],
          [{ basis: 'end', net: false }, 'input', 'This charges the management fee on year-end assets. This fund charges it on starting assets.']];
      } else if (mode === 'C') {
        const h = r.step(4, 10, 1);
        if ((B * fac(G) * (1 - m / 100) - B) / B * 100 < h + 1) return null;
        o = { basis: 'end', net: true, hurdle: h }; diff = 3;
        fee = `It charges a ${pc(m)} management fee on year-end assets and a ${inc}% incentive fee on returns above a ${pc(h)} hard hurdle rate. Both the hurdle test and the incentive fee use the value after the management fee.`;
        ds = [[{ basis: 'end', net: true }, 'misread', `This ignores the hurdle. The incentive fee applies only to the return above ${pc(h)}.`],
          [{ basis: 'end', net: true, hurdle: h, soft: true }, 'formula', 'This treats the hurdle as soft, charging the fee on the whole gain once the hurdle is cleared. A hard hurdle charges it only on the excess.']];
      } else {
        const H = +(B * fac(r.step(4, 15, 1))).toFixed(1);
        o = { basis: 'end', net: true, hwm: H }; diff = 3;
        fee = `Its high-water mark is ${cur}${num(H, 1)} million, set before a loss two years ago. It charges a ${pc(m)} management fee on year-end assets and a ${inc}% incentive fee, net of the management fee, on any value above the high-water mark.`;
        ds = [[{ basis: 'end', net: true }, 'misread', `This charges the incentive fee on all gains above the starting value. The fund must first get back above its high-water mark of ${num(H, 1)}.`],
          [{ basis: 'end', net: false, hwm: H }, 'formula', 'This measures the gain above the high-water mark before deducting the management fee. Here the incentive fee is net of it.']];
      }
      const x = hf(B, G, m, inc, o);
      let baseTxt;
      if (mode === 'A') baseTxt = `(${n2(x.E)} − ${n2(x.M)} − ${B})`;
      else if (mode === 'B') baseTxt = `(${n2(x.E)} − ${B})`;
      else if (mode === 'C') baseTxt = `(${n2(x.after)} − ${n2(B * fac(o.hurdle))}), the value above the hurdle of ${B} × ${one(o.hurdle)}`;
      else baseTxt = x.after > o.hwm ? `(${n2(x.after)} − ${num(o.hwm, 1)})` : `0, because the value after the management fee, ${n2(x.after)}, is still below the high-water mark`;
      return { inputs: Object.assign({ B, G, m, inc }, o), difficulty: diff,
        stem: `${fund} began the year with ${cur}${B} million of assets and earned a gross return of ${pc(G)} before fees. ${fee} The investors' net return for the year is closest to:`,
        answer: x.ret, fmt: p2,
        distractors: ds.map(dd => ({ value: hf(B, G, m, inc, dd[0]).ret, tag: dd[1], why: dd[2] })),
        explain: `Value before fees = ${B} × ${one(G)} = ${n2(x.E)}. Management fee = ${pc(m)} × ${o.basis === 'begin' ? B : n2(x.E)} = ${n2(x.M)}. Incentive fee = ${inc}% × ${baseTxt} = ${n2(x.I)}. Net value = ${n2(x.E)} − ${n2(x.M)} − ${n2(x.I)} = ${n2(x.V)}, a net return of (${n2(x.V)} − ${B}) ÷ ${B} = ${p2(x.ret)}.` };
    } });

  QB.family({ id: 'l1b-alt-cap-rate', level: 1, subject: 'alternatives', topic: null, difficulty: 2, count: 40,
    make(r) {
      const cur = r.pick(CUR), PGI = r.step(1.5, 20, 0.1), vac = r.step(3, 12, 1), opex = +(PGI * r.step(20, 40, 1) / 100).toFixed(2), cap = r.step(4.5, 9, 0.25);
      const noise = r.pick(['interest', 'depreciation']), nAmt = +(PGI * r.step(10, 25, 1) / 100).toFixed(2);
      const prop = r.pick(['a suburban office building', 'a logistics warehouse', 'a neighbourhood shopping centre', 'a 60-unit apartment block', 'a business park']);
      const city = r.pick(['Pune', 'Hyderabad', 'Lisbon', 'Leeds', 'Austin', 'Kochi', 'Lyon', 'Nagpur']);
      const NOI = PGI * (1 - vac / 100) - opex, V = NOI / (cap / 100);
      const noiseTxt = noise === 'interest'
        ? `The mortgage on the property costs ${cur}${n2(nAmt)} million a year in interest.`
        : `Annual depreciation on the building is ${cur}${n2(nAmt)} million.`;
      return { inputs: { PGI, vac, opex, cap, noise, nAmt },
        stem: `An investor is valuing ${prop} in ${city} by direct capitalisation. Next year's potential gross rental income is ${cur}${num(PGI)} million, vacancy and collection losses are expected to be ${vac}% of that, and operating expenses are ${cur}${n2(opex)} million. ${noiseTxt} Similar properties have recently sold at a cap rate of ${pc(cap)}. The value of the property is closest to:`,
        answer: V, fmt: v => cur + F.n(v, 2) + ' million',
        distractors: [
          { value: (NOI - nAmt) / (cap / 100), tag: 'misread', why: noise === 'interest' ? 'This deducts interest. NOI is measured before financing costs.' : 'This deducts depreciation. NOI is a cash operating figure before depreciation.' },
          { value: (PGI - opex) / (cap / 100), tag: 'input', why: `This ignores the vacancy and collection loss of ${vac}%.` }
        ],
        explain: `NOI = ${num(PGI)} × (1 − ${vac}%) − ${n2(opex)} = ${n4(NOI)} million. Value = ${n4(NOI)} ÷ ${num(cap / 100, 4)} = ${n2(V)} million. ${noise === 'interest' ? 'Interest' : 'Depreciation'} is not deducted in NOI.` };
    } });

  /* =====================================================================
     PORTFOLIO MANAGEMENT
     ===================================================================== */

  QB.family({ id: 'l1b-pm-two-asset', level: 1, subject: 'portfolio', topic: 'l1-two-asset-risk', difficulty: 2, count: 40,
    make(r) {
      const w1p = r.step(20, 80, 5), s1 = r.step(10, 32, 1), s2 = r.step(4, 24, 1), rho = r.step(-0.5, 0.8, 0.1);
      if (Math.abs(rho) < 0.05) return null;
      const w1 = w1p / 100, w2 = 1 - w1;
      const a = w1 * w1 * s1 * s1, b = w2 * w2 * s2 * s2, cv = 2 * w1 * w2 * rho * s1 * s2, vp = a + b + cv, sd = Math.sqrt(vp);
      const pair = r.pick([['an Indian large-cap equity fund', 'a global government bond fund'], ['a small-cap equity fund', 'a gold exchange-traded fund'],
        ['an emerging-market equity fund', 'an investment-grade corporate bond fund'], ['a technology sector fund', 'a utilities sector fund']]);
      let lead;
      if (r.bool()) {
        const who = person(r), cur = r.pick(CUR), tot = r.pick([100000, 250000, 500000, 1000000, 2000000]);
        lead = `${who.nm} invests ${cur}${F.int(tot * w1)} in ${pair[0]} and ${cur}${F.int(tot * w2)} in ${pair[1]}.`;
      } else lead = `A portfolio holds ${w1p}% in ${pair[0]} and ${100 - w1p}% in ${pair[1]}.`;
      const cands = r.shuffle([
        { value: w1 * s1 + w2 * s2, tag: 'formula', why: 'This is the weighted average of the two standard deviations, which holds only if the correlation is +1.' },
        { value: Math.sqrt(a + b), tag: 'input', why: `This leaves out the covariance term, as if the correlation were 0. Here it is ${num(rho)}.` },
        { value: Math.sqrt(a + b + cv / 2), tag: 'formula', why: 'This counts the covariance term once. It appears twice: 2 × w₁ × w₂ × ρ × σ₁ × σ₂.' }
      ]).slice(0, 2);
      return { inputs: { w1p, s1, s2, rho },
        stem: `${lead} The first has a standard deviation of returns of ${pc(s1)} and the second ${pc(s2)}, and the correlation between their returns is ${num(rho)}. The standard deviation of the portfolio is closest to:`,
        answer: sd, fmt: p2, distractors: cands,
        explain: `Weights are ${num(w1)} and ${num(w2)}. Variance = ${num(w1)}² × ${s1}² + ${num(w2)}² × ${s2}² + 2 × ${num(w1)} × ${num(w2)} × ${num(rho)} × ${s1} × ${s2} = ${num(a, 2)} + ${num(b, 2)} + ${num(cv, 2)} = ${num(vp, 2)} (in %²). Standard deviation = √${num(vp, 2)} = ${p2(sd)}.` };
    } });

  QB.family({ id: 'l1b-pm-capm', level: 1, subject: 'portfolio', topic: 'l1-capm-sml', difficulty: 1, count: 40,
    make(r) {
      const rf = r.step(1.5, 6, 0.25), beta = r.step(0.4, 1.9, 0.05), mrp = r.step(3, 8, 0.25), Rm = rf + mrp;
      if (Math.abs(beta - 1) < 0.1) return null;
      const firm = r.pick(FIRMS), sd = r.step(18, 45, 1), ans = rf + beta * mrp;
      const extra = r.bool() ? ` The standard deviation of its returns is ${sd}%.` : '';
      if (r.bool()) {
        return { inputs: { rf, beta, mrp },
          stem: `${firm} shares have a beta of ${num(beta)}.${extra} The risk-free rate is ${pc(rf)} and the expected return on the market portfolio is ${pc(Rm)}. Using the CAPM, the required return on ${firm} shares is closest to:`,
          answer: ans, fmt: p2,
          distractors: [
            { value: rf + beta * Rm, tag: 'formula', why: 'This applies beta to the whole market return. Beta multiplies the market risk premium, Rm − Rf.' },
            { value: Rm, tag: 'input', why: `This is the market's expected return, which fits only a beta of 1. This beta is ${num(beta)}.` }
          ],
          explain: `Required return = ${pc(rf)} + ${num(beta)} × (${pc(Rm)} − ${pc(rf)}) = ${pc(rf)} + ${num(beta)} × ${pc(mrp)} = ${p2(ans)}.` };
      }
      return { inputs: { rf, beta, mrp },
        stem: `An analyst estimates the beta of ${firm} at ${num(beta)}.${extra} The risk-free rate is ${pc(rf)} and the equity market risk premium is ${pc(mrp)}. The required return on ${firm} shares under the CAPM is closest to:`,
        answer: ans, fmt: p2,
        distractors: [
          { value: rf + beta * (mrp - rf), tag: 'misread', why: `This treats the ${pc(mrp)} premium as the market return and subtracts the risk-free rate again.` },
          { value: rf + mrp, tag: 'input', why: `This ignores beta. The premium must be scaled by the beta of ${num(beta)}.` }
        ],
        explain: `Required return = ${pc(rf)} + ${num(beta)} × ${pc(mrp)} = ${p2(ans)}.` };
    } });

  QB.family({ id: 'l1b-pm-sml-judge', level: 1, subject: 'portfolio', topic: 'l1-capm-sml', difficulty: 2, count: 40,
    make(r) {
      const rf = r.step(1.5, 5, 0.25), mrp = r.step(4, 7, 0.25), Rm = rf + mrp, beta = r.step(0.6, 1.6, 0.05);
      const req = rf + beta * mrp, P0 = r.step(25, 150, 0.5), D1 = +(P0 * r.step(1, 4, 0.5) / 100).toFixed(2);
      const target = req + (r.bool() ? 1 : -1) * r.step(1, 4, 0.25);
      const P1 = +(P0 * (1 + target / 100) - D1).toFixed(2), E = (P1 + D1 - P0) / P0 * 100;
      if (Math.abs(E - req) < 0.75) return null;
      const firm = r.pick(FIRMS), wrong = rf + beta * Rm, under = E > req, under2 = E > wrong;
      const txt = (u, q, pos) => `${u ? 'Undervalued' : 'Overvalued'}: its expected return of ${p2(E)} is ${pos ? 'above' : 'below'} its required return of ${p2(q)}, so it plots ${pos ? 'above' : 'below'} the SML`;
      return { inputs: { rf, mrp, beta, P0, P1, D1 },
        stem: r.pick([
          `An analyst expects ${firm} shares, now at ${n2(P0)}, to trade at ${n2(P1)} in one year and to pay a dividend of ${n2(D1)} during the year. The stock's beta is ${num(beta)}, the risk-free rate is ${pc(rf)} and the expected market return is ${pc(Rm)}. Based on the CAPM, the stock is most likely:`,
          `${firm} trades at ${n2(P0)}. Your one-year forecasts are a price of ${n2(P1)} and a dividend of ${n2(D1)}. With a beta of ${num(beta)}, a risk-free rate of ${pc(rf)} and an expected market return of ${pc(Rm)}, the stock is most likely:`
        ]),
        options: [
          { text: txt(under, req, under), correct: true },
          { text: txt(!under, req, under), tag: 'sign', why: under ? 'A stock above the SML offers more return than its risk requires, so it is undervalued, not overvalued.' : 'A stock below the SML offers less return than its risk requires, so it is overvalued, not undervalued.' },
          { text: txt(under2, wrong, under2), tag: 'formula', why: `This applies beta to the whole market return. The required return is ${pc(rf)} + ${num(beta)} × (${pc(Rm)} − ${pc(rf)}) = ${p2(req)}.` }
        ],
        explain: `Expected return = (${n2(P1)} + ${n2(D1)} − ${n2(P0)}) ÷ ${n2(P0)} = ${p2(E)}. Required return = ${pc(rf)} + ${num(beta)} × (${pc(Rm)} − ${pc(rf)}) = ${p2(req)}. ${under ? 'Expected beats required, so the stock plots above the SML and is undervalued.' : 'Expected falls short of required, so the stock plots below the SML and is overvalued.'}` };
    } });

  QB.family({ id: 'l1b-pm-perf-ratios', level: 1, subject: 'portfolio', topic: 'l1-capm-sml', difficulty: 1, count: 40,
    make(r) {
      const rf = r.step(1.5, 5, 0.25), Rp = r.step(6, 18, 0.1), sp = r.step(8, 28, 0.5), beta = r.step(0.6, 1.6, 0.05), sm = r.step(12, 22, 0.5);
      if (Rp - rf < 1.5) return null;
      const fund = r.pick(FUNDS), mode = r.pick(['sharpe', 'treynor', 'm2']), ex = Rp - rf;
      const lead = `Over the last year ${fund} returned ${pc(Rp)} with a standard deviation of ${pc(sp)} and a beta of ${num(beta)}. The risk-free rate was ${pc(rf)} and the market portfolio's standard deviation was ${pc(sm)}.`;
      if (mode === 'sharpe') {
        const ans = ex / sp;
        return { inputs: { rf, Rp, sp, beta, sm, mode }, difficulty: 1, stem: lead + ' The fund\'s Sharpe ratio is closest to:', answer: ans, fmt: n3,
          distractors: [
            { value: Rp / sp, tag: 'formula', why: 'This leaves out the risk-free rate. The Sharpe ratio uses the excess return.' },
            { value: ex / beta, tag: 'input', why: 'This divides by beta, which gives the Treynor ratio. The Sharpe ratio divides by standard deviation.' }
          ], explain: `Sharpe = (${pc(Rp)} − ${pc(rf)}) ÷ ${pc(sp)} = ${num(ex)} ÷ ${num(sp)} = ${n3(ans)}.` };
      }
      if (mode === 'treynor') {
        const ans = ex / beta;
        return { inputs: { rf, Rp, sp, beta, sm, mode }, difficulty: 1, stem: lead + ' Using returns in percent, the fund\'s Treynor ratio is closest to:', answer: ans, fmt: n2,
          distractors: [
            { value: Rp / beta, tag: 'formula', why: 'This leaves out the risk-free rate. The Treynor ratio uses the excess return.' },
            { value: ex / sp, tag: 'input', why: 'This divides by standard deviation, which gives the Sharpe ratio. The Treynor ratio divides by beta.' }
          ], explain: `Treynor = (${pc(Rp)} − ${pc(rf)}) ÷ ${num(beta)} = ${num(ex)} ÷ ${num(beta)} = ${n2(ans)}.` };
      }
      const ans = rf + ex * sm / sp;
      return { inputs: { rf, Rp, sp, beta, sm, mode }, difficulty: 2,
        stem: lead + ' The fund\'s M-squared (M²) measure, the return it would have earned at the market\'s level of total risk, is closest to:', answer: ans, fmt: p2,
        distractors: [
          { value: rf + ex * sp / sm, tag: 'formula', why: 'This scales by σp ÷ σm. M² rescales the fund to the market\'s risk, so multiply the excess return by σm ÷ σp.' },
          { value: ex * sm / sp, tag: 'input', why: 'This forgets to add back the risk-free rate.' }
        ], explain: `M² = ${pc(rf)} + (${pc(Rp)} − ${pc(rf)}) × ${pc(sm)} ÷ ${pc(sp)} = ${pc(rf)} + ${num(ex)} × ${num(sm / sp, 4)} = ${p2(ans)}.` };
    } });

  QB.family({ id: 'l1b-pm-jensen', level: 1, subject: 'portfolio', topic: 'l1-capm-sml', difficulty: 2, count: 40,
    make(r) {
      const rf = r.step(1.5, 5, 0.25), mrp = r.step(3, 9, 0.25), Rm = rf + mrp, beta = r.step(0.5, 1.8, 0.05), Rp = r.step(4, 20, 0.1);
      const capm = rf + beta * mrp, alpha = Rp - capm;
      if (Math.abs(alpha) < 0.4 || Math.abs(beta - 1) < 0.1) return null;
      const fund = r.pick(FUNDS);
      const cands = r.shuffle([
        { value: Rp - Rm, tag: 'formula', why: 'This ignores beta. The benchmark is the CAPM return, Rf + β × (Rm − Rf).' },
        { value: Rp - (rf + beta * Rm), tag: 'formula', why: 'This applies beta to the whole market return. Beta multiplies the market risk premium, Rm − Rf.' },
        { value: -alpha, tag: 'sign', why: 'This subtracts the actual return from the CAPM return. Alpha is actual minus required.' }
      ]).slice(0, 2);
      return { inputs: { rf, mrp, beta, Rp },
        stem: r.pick([
          `${fund} earned ${pc(Rp)} last year. Its beta against the market index is ${num(beta)}. The index returned ${pc(Rm)} and the risk-free rate was ${pc(rf)}. Jensen's alpha for the fund is closest to:`,
          `A consultant reviews ${fund}: return ${pc(Rp)}, beta ${num(beta)}. Over the same year the market returned ${pc(Rm)} and Treasury bills yielded ${pc(rf)}. The fund's Jensen's alpha is closest to:`
        ]), answer: alpha, fmt: sp2, distractors: cands,
        explain: `CAPM return = ${pc(rf)} + ${num(beta)} × (${pc(Rm)} − ${pc(rf)}) = ${p2(capm)}. Alpha = ${pc(Rp)} − ${p2(capm)} = ${sp2(alpha)}.` };
    } });
})();
