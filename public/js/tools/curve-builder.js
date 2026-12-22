/* Topic: Spot, forward and par rates (Level I). Plan path: builder, then short items.
   The worked example sits under the builder in the same step. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const p = (x, d) => (x * 100).toFixed(d == null ? 4 : d) + '%';

  C['l1-spot-forward-par'] = {
    titles: { builder: 'Bootstrap the spot curve yourself', practice: 'Three short items' },
    builder: [mountBuilder,
      '<h3 style="margin:28px 0 10px">Worked example: price one bond three ways</h3><div class="panel"><p><strong>The bond.</strong> 3 years, 5% annual coupon, using the curve from the builder: par yields of 2%, 3% and 4%, which bootstrap to spot rates of 2.0000%, 3.0152% and 4.0550%.</p>' +
      '<div class="table-scroll"><table class="data"><thead><tr><th>Year</th><th class="r">Cash flow</th><th class="r">Spot rate</th><th class="r">Discount factor</th><th class="r">Present value</th></tr></thead><tbody>' +
      '<tr><td>1</td><td class="r">5</td><td class="r">2.0000%</td><td class="r">0.980392</td><td class="r">4.9020</td></tr>' +
      '<tr><td>2</td><td class="r">5</td><td class="r">3.0152%</td><td class="r">0.942319</td><td class="r">4.7116</td></tr>' +
      '<tr><td>3</td><td class="r">105</td><td class="r">4.0550%</td><td class="r">0.887588</td><td class="r">93.1967</td></tr>' +
      '<tr><th colspan="4">Price</th><th class="r">102.8103</th></tr></tbody></table></div>' +
      '<p style="margin-top:12px"><strong>Now find its yield to maturity.</strong> The single rate that gives 102.8103 is <strong>3.9876%</strong>. Discount all three cash flows at 3.9876% and you get 102.8103 again, so both methods agree on the price.</p>' +
      '<p><strong>Three different “3-year rates”.</strong> The spot rate is 4.0550%, the par yield is 4.0000% and this bond’s yield is 3.9876%. They differ because the yield to maturity is a blend of all the spot rates, weighted by when the cash flows arrive. A higher coupon puts more weight on the cheaper early years, so its yield sits lower.</p>' +
      '<div class="callout info small"><strong>Exam trap:</strong> discounting every cash flow at the 3-year spot rate gives 102.62, and discounting at the 4% par yield gives 102.78. Neither is the bond’s price.</div></div>']
  };

  function mountBuilder(el) {
    const FI = window.FI;
    const par = [2, 3, 4];
    el.innerHTML =
      '<div class="tool"><div class="tool-body">' +
      '<p style="margin-top:0">Start from par yields, the coupon rates at which bonds of each maturity price at 100. Then back out each spot rate in turn, using the ones you already have. Change the par yields to make your own curve.</p>' +
      '<div class="results" style="margin-bottom:16px">' + [1, 2, 3].map(n =>
        '<div class="field"><label for="par' + n + '">' + n + '-year par yield (%)</label><input type="number" id="par' + n + '" step="0.05" min="0" max="15" value="' + par[n - 1] + '"></div>').join('') + '</div>' +
      '<div class="steps" id="cbSteps"></div>' +
      '<div id="cbFwd" style="margin-top:16px"></div>' +
      '</div></div>';
    const state = { solved: [true, false, false] };
    [1, 2, 3].forEach(n => el.querySelector('#par' + n).addEventListener('change', e => {
      const v = parseFloat(e.target.value); if (!isFinite(v) || v < 0 || v > 15) { e.target.value = par[n - 1]; return; }
      par[n - 1] = v; state.solved = [true, false, false]; draw();
    }));
    function draw() {
      const c = par.map(x => x / 100), z = FI.bootstrap(c);
      let html = '<div class="bstep" data-state="done"><h4>Step 1 · 1-year spot rate</h4><p class="small" style="margin:0">A 1-year par bond has one cash flow, so its yield is already a spot rate: <strong>z₁ = ' + p(z[0]) + '</strong>.</p></div>';
      for (let n = 2; n <= 3; n++) {
        const k = n - 1, cpn = par[k], earlier = [];
        let pv = 0;
        for (let j = 1; j < n; j++) { const v = cpn / Math.pow(1 + z[j - 1], j); pv += v; earlier.push(cpn.toFixed(2) + ' ÷ ' + (1 + z[j - 1]).toFixed(6) + (j > 1 ? '^' + j : '') + ' = ' + v.toFixed(4)); }
        const rest = 100 - pv, growth = (100 + cpn) / rest;
        const locked = !state.solved[k - 1], done = state.solved[k];
        html += '<div class="bstep" data-state="' + (done ? 'done' : locked ? 'locked' : 'open') + '" data-n="' + n + '"><h4>Step ' + n + ' · ' + n + '-year spot rate</h4>' +
          (locked ? '<p class="small muted" style="margin:0">Finish step ' + (n - 1) + ' first.</p>' :
          '<p class="small" style="margin:0 0 8px">A ' + n + '-year par bond pays ' + cpn.toFixed(2) + ' a year and ' + (100 + cpn).toFixed(2) + ' at the end, and prices at 100.</p>' +
          '<div class="formula">' + earlier.map((t, i) => 'PV of year-' + (i + 1) + ' coupon: ' + t).join('\n') + '\n' +
          (100 + cpn).toFixed(2) + ' ÷ (1 + z' + sub(n) + ')^' + n + ' = 100 − ' + pv.toFixed(4) + ' = ' + rest.toFixed(4) + '\n' +
          '(1 + z' + sub(n) + ')^' + n + ' = ' + (100 + cpn).toFixed(2) + ' ÷ ' + rest.toFixed(4) + ' = ' + growth.toFixed(6) + '</div>' +
          (done ? '<p class="callout ok small" style="margin:10px 0 0">z' + sub(n) + ' = ' + growth.toFixed(6) + '^(1/' + n + ') − 1 = <strong>' + p(z[k]) + '</strong></p>'
            : '<div class="answer-row"><label for="z' + n + '" class="small" style="font-weight:600">Your z' + sub(n) + '</label><input id="z' + n + '" type="number" step="0.001" inputmode="decimal" placeholder="e.g. 3.015" aria-describedby="fb' + n + '"><span class="unit">%</span><button class="btn small" data-check="' + n + '">Check</button><button class="btn small" data-show="' + n + '">Show me</button></div><p class="small" id="fb' + n + '" aria-live="polite" style="margin:8px 0 0"></p>')) +
          '</div>';
      }
      el.querySelector('#cbSteps').innerHTML = html;
      el.querySelectorAll('[data-check]').forEach(b => b.addEventListener('click', () => {
        const n = +b.dataset.check, fb = el.querySelector('#fb' + n), truth = z[n - 1] * 100;
        let v = parseFloat(el.querySelector('#z' + n).value);
        /* Accept a decimal such as 0.03015 as well as a percent such as 3.015 */
        if (isFinite(v) && v > 0 && v < 0.5 && truth > 0.5) v *= 100;
        if (!isFinite(v)) { fb.textContent = 'Enter the rate in percent, for example 3.015.'; return; }
        if (Math.abs(v - truth) < 0.006) { state.solved[n - 1] = true; draw(); return; }
        fb.innerHTML = '<span class="weak">Not quite.</span> ' + (Math.abs(v - par[n - 1]) < 0.006 ? 'That is the par yield. When the curve slopes, the spot rate differs from it.' : 'Take the growth factor above to the power 1/' + n + ', then subtract 1.');
      }));
      el.querySelectorAll('[data-show]').forEach(b => b.addEventListener('click', () => { state.solved[+b.dataset.show - 1] = true; draw(); }));
      const allDone = state.solved.every(Boolean);
      const fwd = (a, b) => FI.forward(z, a, b);
      el.querySelector('#cbFwd').innerHTML = !allDone ? '' :
        '<h3 style="margin-bottom:8px">Forward rates from your curve</h3><div class="table-scroll"><table class="data"><thead><tr><th>Forward</th><th>Working</th><th class="r">Rate</th></tr></thead><tbody>' +
        '<tr><td>1y1y: 1-year rate in 1 year</td><td>(1 + z₂)² ÷ (1 + z₁) − 1</td><td class="r">' + p(fwd(1, 2)) + '</td></tr>' +
        '<tr><td>2y1y: 1-year rate in 2 years</td><td>(1 + z₃)³ ÷ (1 + z₂)² − 1</td><td class="r">' + p(fwd(2, 3)) + '</td></tr>' +
        '<tr><td>1y2y: 2-year rate in 1 year</td><td>[(1 + z₃)³ ÷ (1 + z₁)]^(1/2) − 1</td><td class="r">' + p(fwd(1, 3)) + '</td></tr>' +
        '</tbody></table></div><p class="small muted" style="margin-top:8px">Check: a ' + par[2].toFixed(2) + '% 3-year bond priced with these spot rates comes to ' + FI.priceWithSpots(100, par[2] / 100, z).toFixed(4) + ', which is par, as it should be.</p>';
    }
    function sub(n) { return '₀₁₂₃₄₅₆₇₈₉'[n]; }
    draw();
  }
})();
