/* Topic: Option strategies (Level III). Plan path: builder, then practice.
   A strategy builder that draws the profit at expiry of each combination, with its maximum profit,
   maximum loss and breakevens. Premiums are illustrative, chosen for round numbers. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  /* leg: { type: 'stock'|'call'|'put', k, prem, qty } ; qty +1 long, -1 short. Stock bought at 100. */
  function profit(legs, s) {
    return legs.reduce((sum, l) => {
      if (l.type === 'stock') return sum + l.qty * (s - l.k);
      const pay = l.type === 'call' ? Math.max(0, s - l.k) : Math.max(0, l.k - s);
      return sum + l.qty * (pay - l.prem);
    }, 0);
  }
  function summary(legs, lo, hi) {
    let maxP = -Infinity, maxL = Infinity; const be = [];
    let prev = profit(legs, lo);
    for (let s = lo; s <= hi + 1e-9; s += 0.5) {
      const v = profit(legs, s); maxP = Math.max(maxP, v); maxL = Math.min(maxL, v);
      if (s > lo && Math.sign(v) !== Math.sign(prev) && v !== 0) { const s0 = s - 0.5; be.push(s0 + 0.5 * (0 - prev) / (v - prev)); }
      if (v === 0 && prev !== 0) be.push(s);
      prev = v;
    }
    const slopeHi = profit(legs, hi + 1) - profit(legs, hi);
    return { maxP: slopeHi > 0 ? Infinity : maxP, maxL: slopeHi < 0 ? -Infinity : maxL, be: be.filter((x, i, a) => i === 0 || Math.abs(x - a[i - 1]) > 0.01) };
  }
  const S = {
    collar: { n: 'Zero-cost collar', legs: [{ type: 'stock', k: 100, qty: 1 }, { type: 'put', k: 90, prem: 3, qty: 1 }, { type: 'call', k: 110, prem: 3, qty: -1 }], d: 'Own the stock, buy a 90 put for 3 and sell a 110 call for 3. The premiums cancel: the stock’s value is fenced between 90 and 110.' },
    covered: { n: 'Covered call', legs: [{ type: 'stock', k: 100, qty: 1 }, { type: 'call', k: 110, prem: 3, qty: -1 }], d: 'Own the stock and sell a 110 call for 3. The premium cushions a fall by 3, but gains stop at 110.' },
    protective: { n: 'Protective put', legs: [{ type: 'stock', k: 100, qty: 1 }, { type: 'put', k: 90, prem: 3, qty: 1 }], d: 'Own the stock and buy a 90 put for 3: insurance. The most you can lose is 10 on the stock plus the 3 premium.' },
    bull: { n: 'Bull call spread', legs: [{ type: 'call', k: 95, prem: 8, qty: 1 }, { type: 'call', k: 105, prem: 3, qty: -1 }], d: 'Buy a 95 call for 8 and sell a 105 call for 3: a cheaper bet on a rise, with the gain capped.' },
    straddle: { n: 'Long straddle', legs: [{ type: 'call', k: 100, prem: 6, qty: 1 }, { type: 'put', k: 100, prem: 5, qty: 1 }], d: 'Buy a 100 call for 6 and a 100 put for 5: a bet on a big move either way. Small moves lose the 11 paid.' }
  };
  window.OPT = { profit, summary, S };
  C['l3-option-strategies'] = {
    titles: { builder: 'Build a strategy and read its payoff', practice: 'Practice' },
    builder: [mount]
  };
  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const n2 = v => v === Infinity ? 'unlimited' : v === -Infinity ? 'unlimited' : (v < -0.005 ? '−' : '') + Math.abs(v).toFixed(2).replace(/\.00$/, '');
  const legTxt = l => (l.type === 'stock' ? 'Own the stock (bought at 100)' : (l.qty > 0 ? 'Buy' : 'Sell') + ' a ' + l.k + ' ' + l.type + ' for ' + l.prem);

  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">Each strategy combines a few simple pieces. Pick one, then read its profit at expiry from the chart: where it gains, where it loses, and where it breaks even. Prices are for one share, and the option premiums are illustrative.</p>' +
      '<div class="tool"><div class="tool-body"><div class="field"><span class="lbl">Strategy</span><div class="seg" role="group" aria-label="Strategy" style="flex-wrap:wrap">' +
      Object.keys(S).map((k, i) => '<button type="button" data-st="' + k + '" aria-pressed="' + (i === 0) + '">' + S[k].n + '</button>').join('') + '</div></div>' +
      '<p class="small" id="osDesc" style="margin:10px 0"></p><ul class="small" id="osLegs" style="margin:0 0 10px;padding-left:18px"></ul>' +
      '<div class="tool-grid"><div style="max-width:520px" id="osPlot"></div><div><div class="results" id="osRes"></div></div></div></div></div>';
    const q = s => el.querySelector(s);
    let st = 'collar';
    const draw = () => {
      const X = S[st], sm = summary(X.legs, 0, 300);
      q('#osDesc').textContent = X.d;
      q('#osLegs').innerHTML = X.legs.map(l => '<li>' + legTxt(l) + '</li>').join('');
      q('#osRes').innerHTML = stat('Maximum profit', n2(sm.maxP), 'at expiry, per share') + stat('Maximum loss', sm.maxL === -Infinity ? 'unlimited' : n2(-sm.maxL), X.legs.some(l => l.type === 'stock' && l.qty > 0) && !X.legs.some(l => l.type === 'put' && l.qty > 0) ? 'per share, if the price falls to zero' : 'per share') +
        stat(sm.be.length > 1 ? 'Breakevens' : 'Breakeven', sm.be.map(b => b.toFixed(2).replace(/\.00$/, '')).join(' and ') || 'none', 'share price at expiry where profit is zero', true);
      const W = 360, H = 220, L = 34, R = 12, T = 10, B = 36, lo = 60, hi = 140, vals = []; for (let s2 = lo; s2 <= hi; s2++) vals.push(profit(X.legs, s2)); const ymin = Math.floor(Math.min.apply(null, vals) / 10) * 10 - 5, ymax = Math.ceil(Math.max.apply(null, vals) / 10) * 10 + 5, step = ymax - ymin > 60 ? 20 : 10;
      const px = s => L + (s - lo) / (hi - lo) * (W - L - R), py = v => T + (1 - (Math.max(ymin, Math.min(ymax, v)) - ymin) / (ymax - ymin)) * (H - T - B);
      let svg = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Profit at expiry of the ' + X.n + '">';
      const ticks = []; for (let v = Math.ceil(ymin / step) * step; v <= ymax; v += step) ticks.push(v); ticks.forEach(v => { svg += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + py(v) + '" y2="' + py(v) + '" stroke="' + (v === 0 ? '#9aa6b2' : '#e3e9f0') + '"/><text x="2" y="' + (py(v) + 4) + '">' + (v < 0 ? '−' + -v : v) + '</text>'; });
      [60, 80, 100, 120, 140].forEach(s => { svg += '<text x="' + px(s) + '" y="' + (H - 20) + '" text-anchor="middle">' + s + '</text>'; });
      svg += '<text x="' + ((L + W - R) / 2) + '" y="' + (H - 4) + '" text-anchor="middle">share price at expiry</text>';
      const pts = []; for (let s = lo; s <= hi; s += 1) pts.push(px(s).toFixed(1) + ',' + py(profit(X.legs, s)).toFixed(1));
      svg += '<polyline fill="none" stroke="#2a6096" stroke-width="2.5" points="' + pts.join(' ') + '"/>';
      sm.be.forEach(b => { svg += '<circle cx="' + px(b).toFixed(1) + '" cy="' + py(0).toFixed(1) + '" r="4" fill="#fff" stroke="#1f2b38" stroke-width="2"/>'; });
      q('#osPlot').innerHTML = svg + '</svg>';
    };
    el.querySelectorAll('[data-st]').forEach(b => b.addEventListener('click', () => { st = b.dataset.st; el.querySelectorAll('[data-st]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }));
    draw();
  }
})();
