/* Derivatives maths used by the topic tools. Pure functions, no DOM. Rates are decimals, annual compounding unless named. */
(function (root) {
  'use strict';
  /* No-arbitrage forward price: carry the spot net of the PV of income (or plus the PV of costs) to delivery */
  const forwardPrice = (S, r, T, pvIncome, pvCost) => (S - (pvIncome || 0) + (pvCost || 0)) * Math.pow(1 + r, T);
  /* Value of a long forward at time t, with T - t years left */
  const forwardValue = (St, F0, r, left, pvIncome) => St - (pvIncome || 0) - F0 / Math.pow(1 + r, left);
  /* Covered interest parity, price currency per unit of base currency */
  const fxForward = (spot, iPrice, iBase, T) => spot * Math.pow((1 + iPrice) / (1 + iBase), T);
  /* Discount factors from annual spot rates [z1, z2, ...] */
  const dfs = spots => spots.map((z, i) => 1 / Math.pow(1 + z, i + 1));
  /* Par swap rate for annual payments */
  const swapRate = spots => { const d = dfs(spots); return (1 - d[d.length - 1]) / d.reduce((a, b) => a + b, 0); };
  /* Value of a pay-fixed swap on a coupon date, per notional */
  const payFixedValue = (fixed, spots, notional) => { const d = dfs(spots); return (swapRate(spots) - fixed) * d.reduce((a, b) => a + b, 0) * notional; };
  /* Standard normal CDF (Abramowitz and Stegun 26.2.17, error below 7.5e-8) */
  function N(x) {
    const t = 1 / (1 + 0.2316419 * Math.abs(x));
    const d = 0.3989422804014327 * Math.exp(-x * x / 2);
    const p = d * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return x >= 0 ? 1 - p : p;
  }
  /* Black-Scholes-Merton with continuously compounded r and no dividends */
  function bsm(S, K, r, sigma, T) {
    if (T <= 0) return { call: Math.max(S - K, 0), put: Math.max(K - S, 0), dCall: S > K ? 1 : 0, dPut: S < K ? -1 : 0, d1: NaN, d2: NaN };
    const d1 = (Math.log(S / K) + (r + sigma * sigma / 2) * T) / (sigma * Math.sqrt(T)), d2 = d1 - sigma * Math.sqrt(T);
    const call = S * N(d1) - K * Math.exp(-r * T) * N(d2), put = call - S + K * Math.exp(-r * T);
    return { call, put, dCall: N(d1), dPut: N(d1) - 1, d1, d2 };
  }
  const DV = { forwardPrice, forwardValue, fxForward, dfs, swapRate, payFixedValue, N, bsm };
  if (typeof module !== 'undefined' && module.exports) module.exports = DV; else root.DV = DV;
})(typeof window !== 'undefined' ? window : this);
