/* Fixed income maths used by the topic tools. Pure functions, no DOM.
   Rates are decimals (0.05 = 5%). Periodic coupon bonds, priced on a coupon date. */
(function (root) {
  'use strict';

  /* Cash flows of a plain bond: returns [{t (years), cf}] */
  function cashFlows(face, couponRate, years, freq) {
    const n = Math.round(years * freq), c = face * couponRate / freq, out = [];
    for (let k = 1; k <= n; k++) out.push({ t: k / freq, k, cf: c + (k === n ? face : 0) });
    return out;
  }

  /* Price from a yield to maturity quoted as a periodic-compounding annual rate */
  function price(face, couponRate, years, freq, ytm) {
    const r = ytm / freq;
    return cashFlows(face, couponRate, years, freq)
      .reduce((s, x) => s + x.cf / Math.pow(1 + r, x.k), 0);
  }

  /* Yield from price by bisection */
  function yieldFromPrice(face, couponRate, years, freq, p) {
    let lo = -0.99 * freq, hi = 1.0;
    for (let i = 0; i < 200; i++) {
      const mid = (lo + hi) / 2;
      if (price(face, couponRate, years, freq, mid) > p) lo = mid; else hi = mid;
    }
    return (lo + hi) / 2;
  }

  /* Macaulay duration (years), modified duration, convexity (annual, analytic) */
  function risk(face, couponRate, years, freq, ytm) {
    const r = ytm / freq, flows = cashFlows(face, couponRate, years, freq);
    const p = flows.reduce((s, x) => s + x.cf / Math.pow(1 + r, x.k), 0);
    let mac = 0, conv = 0;
    flows.forEach(x => {
      const pv = x.cf / Math.pow(1 + r, x.k);
      mac += x.t * pv;
      conv += x.cf * x.k * (x.k + 1) / Math.pow(1 + r, x.k + 2);
    });
    mac /= p;
    const mod = mac / (1 + r);
    const convexity = conv / (p * freq * freq);
    return { price: p, macaulay: mac, modified: mod, convexity };
  }

  /* Percentage price change estimates for a yield change dy (decimal) */
  function estimate(mod, convexity, dy) {
    const durPart = -mod * dy, convPart = 0.5 * convexity * dy * dy;
    return { durPart, convPart, total: durPart + convPart };
  }

  /* Bootstrap annual spot rates from annual-pay par yields [y1, y2, ...] */
  function bootstrap(par) {
    const spots = [];
    par.forEach((c, i) => {
      const n = i + 1;
      let pvCoupons = 0;
      for (let k = 1; k < n; k++) pvCoupons += (c * 100) / Math.pow(1 + spots[k - 1], k);
      const z = Math.pow((100 + c * 100) / (100 - pvCoupons), 1 / n) - 1;
      spots.push(z);
    });
    return spots;
  }

  /* Implied forward rate from year a to year b, from annual spots (index = year - 1; spot for year 0 is 0) */
  function forward(spots, a, b) {
    const ga = a === 0 ? 1 : Math.pow(1 + spots[a - 1], a);
    const gb = Math.pow(1 + spots[b - 1], b);
    return Math.pow(gb / ga, 1 / (b - a)) - 1;
  }

  /* Price annual-pay bond with spot rates */
  function priceWithSpots(face, couponRate, spots) {
    let p = 0;
    spots.forEach((z, i) => {
      const k = i + 1, cf = face * couponRate + (k === spots.length ? face : 0);
      p += cf / Math.pow(1 + z, k);
    });
    return p;
  }

  /* ---- Binomial interest rate tree (annual steps, lognormal, adjacent nodes differ by exp(2 sigma)) ----
     tree[t] = array of one-year rates at time t, index 0 = lowest rate. Calibrated to annual par yields. */
  function calibrateTree(par, sigma) {
    const tree = [];
    for (let t = 0; t < par.length; t++) {
      const n = t + 1; // bond maturity used to fit level t
      const c = par[t] * 100;
      const fit = low => {
        const level = [];
        for (let j = 0; j <= t; j++) level.push(low * Math.exp(2 * sigma * j));
        const trial = tree.concat([level]);
        return valueBond(trial, c, 100, null).value - 100;
      };
      let lo = 0.000001, hi = 0.5;
      for (let i = 0; i < 200; i++) {
        const mid = (lo + hi) / 2;
        if (fit(mid) > 0) lo = mid; else hi = mid; // value falls as rate rises
      }
      const low = (lo + hi) / 2, level = [];
      for (let j = 0; j <= t; j++) level.push(low * Math.exp(2 * sigma * j));
      tree.push(level);
    }
    return tree;
  }

  /* Value an annual-coupon bond on a tree by backward induction.
     opt: null | {type:'call'|'put', price, from: first year the option can be exercised}
     The option is exercised at a node if it is in the bond issuer's (call) or holder's (put) interest:
     callable node value = min(value, call price); putable = max(value, put price).
     Exercise allowed at years from..N-1 (coupon dates, ex-coupon value compared). */
  function valueBond(tree, coupon, face, opt) {
    const N = tree.length; // maturity in years
    // values[t][j] = ex-coupon value at time t node j
    const values = new Array(N + 1);
    const steps = [];
    values[N] = new Array(N + 1).fill(face);
    for (let t = N - 1; t >= 0; t--) {
      values[t] = [];
      for (let j = 0; j <= t; j++) {
        const r = tree[t][j];
        const up = values[t + 1][j + 1], down = values[t + 1][j];
        const raw = 0.5 * ((up + coupon) + (down + coupon)) / (1 + r);
        let v = raw, exercised = false;
        if (opt && t >= 1 && t >= (opt.from || 1)) {
          if (opt.type === 'call' && raw > opt.price) { v = opt.price; exercised = true; }
          if (opt.type === 'put' && raw < opt.price) { v = opt.price; exercised = true; }
        }
        values[t][j] = v;
        steps.push({ t, j, r, up, down, coupon, raw, v, exercised });
      }
    }
    return { value: values[0][0], values, steps };
  }

  const FI = { cashFlows, price, yieldFromPrice, risk, estimate, bootstrap, forward, priceWithSpots, calibrateTree, valueBond };
  if (typeof module !== 'undefined' && module.exports) module.exports = FI; else root.FI = FI;
})(typeof window !== 'undefined' ? window : this);
