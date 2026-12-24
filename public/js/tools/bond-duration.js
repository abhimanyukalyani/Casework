/* Topic: Bond pricing, yields, duration and convexity (Level I). Plan path: calculator, then short items.
   The worked example sits under the calculator in the same step. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const f2 = (x, d) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(d == null ? 2 : d);
  const pct = (x, d) => (x > 0 ? '+' : '') + f2(x * 100, d == null ? 2 : d) + '%';

  C['l1-bond-duration'] = {
    titles: { calculator: 'Price, duration and convexity, live', practice: 'Three short items' },
    calculator: [mountCalc,
      '<h3 style="margin:28px 0 10px">Worked example: a rate rise hits a family office</h3><div class="panel"><p><strong>The situation.</strong> Meera manages the bond holdings of a family office. One holding is a 10-year bond with a 5% annual coupon, yielding 6%, with a face value of 10 million. The central bank surprises the market and yields jump by 0.75 percentage points. Her client asks how much the holding just lost.</p>' +
      '<div class="table-scroll"><table class="data"><thead><tr><th>Step</th><th>Working</th><th class="r">Result</th></tr></thead><tbody>' +
      '<tr><td>Price today</td><td>5 × annuity factor at 6% for 10 years + 100 ÷ 1.06¹⁰</td><td class="r">92.64</td></tr>' +
      '<tr><td>Market value</td><td>10,000,000 × 92.64 ÷ 100</td><td class="r">9,263,991</td></tr>' +
      '<tr><td>Modified duration</td><td>Macaulay 8.0225 ÷ 1.06</td><td class="r">7.5684</td></tr>' +
      '<tr><td>Duration effect</td><td>−7.5684 × 0.0075</td><td class="r">−5.68%</td></tr>' +
      '<tr><td>Convexity effect</td><td>½ × 72.57 × 0.0075²</td><td class="r">+0.20%</td></tr>' +
      '<tr><td>Estimated change</td><td>−5.68% + 0.20%</td><td class="r">−5.47%</td></tr>' +
      '<tr><td>Actual change</td><td>Reprice at 6.75%: 87.57 ÷ 92.64 − 1</td><td class="r">−5.48%</td></tr>' +
      '</tbody></table></div>' +
      '<p style="margin-top:12px"><strong>What Meera tells the client.</strong> The holding lost about 507,000, or 5.5% of its value. Duration alone would have said about 526,000; convexity takes about 19,000 off that loss.</p>' +
      '<p class="small muted" style="margin:0">Try it: set the calculator to a 5% coupon, 10 years, annual payments, a 6% yield and a +75 basis point shock.</p></div>']
  };

  function mountCalc(el) {
    const FI = window.FI;
    const s = { coupon: 5, years: 10, freq: 1, ytm: 6, shock: 100 };
    el.innerHTML =
      '<p style="margin-top:0">A bond’s price falls when its yield rises. <strong>Duration</strong> says by roughly how much; <strong>convexity</strong> corrects for the curve, and for a plain bond it always works in the holder’s favour. Move the inputs and watch both estimates against the actual price.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid">' +
      '<div class="fields">' +
        field('coupon', 'Coupon rate', 0, 12, 0.25, '%') +
        field('years', 'Years to maturity', 1, 30, 1, ' yrs') +
        '<div class="field"><span class="lbl">Coupons per year</span><div class="seg" role="group" aria-label="Coupons per year"><button type="button" data-freq="1" aria-pressed="true">Once</button><button type="button" data-freq="2" aria-pressed="false">Twice</button></div></div>' +
        field('ytm', 'Yield to maturity', 0.25, 12, 0.05, '%') +
        field('shock', 'Yield change to test (100 bp = 1%)', -300, 300, 5, ' bp') +
      '</div>' +
      '<div><div class="results" id="bdRes"></div>' +
      '<svg class="chart" id="bdChart" viewBox="0 0 560 300" role="img" aria-label="Price against yield, with the duration line and the duration plus convexity curve" style="margin-top:12px"></svg>' +
      '<div class="legend"><span><i style="background:#17324d"></i>Actual price</span><span><i style="background:#9cc3e8"></i>Duration only (straight line)</span><span><i style="background:#2a6096;height:2px;border-top:2px dashed #2a6096;background:none"></i>Duration + convexity</span></div>' +
      '<p class="small muted" style="margin-top:10px" id="bdNote"></p></div>' +
      '</div></div></div>';
    function field(k, label, min, max, step, unit) {
      return '<div class="field"><label for="bd-' + k + '">' + label + ' <output id="bd-' + k + '-o"></output></label>' +
        '<input type="range" id="bd-' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + s[k] + '" data-k="' + k + '" data-unit="' + unit + '"></div>';
    }
    el.querySelectorAll('input[type=range]').forEach(inp => inp.addEventListener('input', () => { s[inp.dataset.k] = +inp.value; draw(); }));
    el.querySelectorAll('[data-freq]').forEach(b => b.addEventListener('click', () => {
      s.freq = +b.dataset.freq; el.querySelectorAll('[data-freq]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); draw();
    }));
    function draw() {
      el.querySelectorAll('input[type=range]').forEach(inp => {
        const v = +inp.value, u = inp.dataset.unit;
        el.querySelector('#' + inp.id + '-o').textContent = (u === ' bp' && v > 0 ? '+' : '') + (u === ' yrs' ? v : u === ' bp' ? v : v.toFixed(2)) + u;
      });
      const y = s.ytm / 100, dy = s.shock / 10000, cr = s.coupon / 100;
      const r = FI.risk(100, cr, s.years, s.freq, y);
      const e = FI.estimate(r.modified, r.convexity, dy);
      const yNew = y + dy;
      const actual = yNew > -0.99 ? FI.price(100, cr, s.years, s.freq, yNew) / r.price - 1 : NaN;
      const rate = (s.freq === 1 ? 'y' : 'y/2');
      el.querySelector('#bdRes').innerHTML =
        stat('Price per 100', f2(r.price), 'PV of each cash flow at ' + s.ytm.toFixed(2) + '%') +
        stat('Macaulay duration', f2(r.macaulay, 3) + ' yrs', 'Σ t × PV(CF) ÷ price') +
        stat('Modified duration', f2(r.modified, 3), 'Macaulay ÷ (1 + ' + rate + ')') +
        stat('Convexity', f2(r.convexity, 2), 'use with Δy as a decimal: 1% = 0.01') +
        stat('Duration estimate', pct(e.durPart), '−' + f2(r.modified, 3) + ' × ' + f2(dy, 4)) +
        stat('With convexity', pct(e.total), '+ ½ × ' + f2(r.convexity, 2) + ' × ' + f2(dy, 4) + '²', true) +
        stat('Actual change', pct(actual), 'reprice at ' + (yNew * 100).toFixed(2) + '%', true);
      const gap = Math.abs(actual - e.durPart) * 100, gap2 = Math.abs(actual - e.total) * 100;
      el.querySelector('#bdNote').textContent = s.shock === 0 ? 'Move the yield shock to see the estimates and the actual price split apart.' :
        'Duration alone is off by ' + gap.toFixed(2) + ' percentage points; adding convexity cuts the error to ' + gap2.toFixed(3) + '. The bigger the shock, the more convexity matters.';
      chart(r, cr, y, dy);
    }
    function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
    function chart(r, cr, y, dy) {
      const svg = el.querySelector('#bdChart'), W = 560, H = 300, L = 52, R = 14, T = 14, B = 40;
      const lo = Math.max(0.0005, y - 0.04), hi = y + 0.04, n = 60;
      const pts = [];
      for (let i = 0; i <= n; i++) { const yy = lo + (hi - lo) * i / n; pts.push([yy, FI.price(100, cr, s.years, s.freq, yy)]); }
      const durP = yy => r.price * (1 - r.modified * (yy - y));
      const convP = yy => r.price * (1 - r.modified * (yy - y) + 0.5 * r.convexity * (yy - y) * (yy - y));
      const allP = pts.map(p => p[1]).concat([durP(lo), durP(hi)]);
      let pMin = Math.min.apply(null, allP), pMax = Math.max.apply(null, allP);
      const pad = (pMax - pMin) * 0.06; pMin -= pad; pMax += pad;
      const X = yy => L + (yy - lo) / (hi - lo) * (W - L - R), Y = p => T + (pMax - p) / (pMax - pMin) * (H - T - B);
      const line = f => { let d = ''; for (let i = 0; i <= n; i++) { const yy = lo + (hi - lo) * i / n; d += (i ? 'L' : 'M') + X(yy).toFixed(1) + ' ' + Y(f(yy)).toFixed(1); } return d; };
      let g = '';
      for (let k = 0; k <= 4; k++) { const p = pMin + (pMax - pMin) * k / 4; g += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(p) + '" y2="' + Y(p) + '" stroke="#efe8da"/><text x="' + (L - 8) + '" y="' + (Y(p) + 4) + '" text-anchor="end">' + p.toFixed(0) + '</text>'; }
      for (let k = 0; k <= 4; k++) { const yy = lo + (hi - lo) * k / 4; g += '<text x="' + X(yy) + '" y="' + (H - 18) + '" text-anchor="middle">' + (yy * 100).toFixed(1) + '%</text>'; }
      g += '<text x="' + ((L + W - R) / 2) + '" y="' + (H - 3) + '" text-anchor="middle">Yield to maturity</text>';
      g += '<path d="' + line(durP) + '" fill="none" stroke="#9cc3e8" stroke-width="2.5"/>';
      g += '<path d="' + line(convP) + '" fill="none" stroke="#2a6096" stroke-width="2" stroke-dasharray="6 5"/>';
      g += '<path d="' + line(yy => FI.price(100, cr, s.years, s.freq, yy)) + '" fill="none" stroke="#17324d" stroke-width="2.5"/>';
      g += '<circle cx="' + X(y) + '" cy="' + Y(r.price) + '" r="5" fill="#17324d"/>';
      const yN = y + dy;
      if (dy !== 0 && yN >= lo && yN <= hi) {
        const pa = FI.price(100, cr, s.years, s.freq, yN);
        g += '<line x1="' + X(yN) + '" x2="' + X(yN) + '" y1="' + T + '" y2="' + (H - B) + '" stroke="#c4dcf2" stroke-dasharray="3 3"/>';
        g += '<circle cx="' + X(yN) + '" cy="' + Y(durP(yN)) + '" r="4" fill="#9cc3e8"/><circle cx="' + X(yN) + '" cy="' + Y(pa) + '" r="5" fill="#fff" stroke="#17324d" stroke-width="2"/>';
      }
      svg.innerHTML = g;
    }
    draw();
  }
})();
