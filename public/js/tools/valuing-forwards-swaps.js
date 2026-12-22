/* Topic: Valuing forwards, futures and swaps mid-life (Level II). Plan path: calculator, then item set.
   Mark-to-market dashboard for a forward and a pay-fixed swap already on the books. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  C['l2-valuing-forwards-swaps'] = {
    titles: { calculator: 'Mark contracts already on the books', practice: 'Item set: Pune Logistics’ hedges' },
    calculator: [mountForward, '<h3 style="margin:28px 0 6px">A swap one year in</h3><p class="muted small" style="max-width:62ch">The same idea for a swap: on a reset date the floating leg is worth par, so the swap’s value is par minus the value of the fixed leg. Move the curve and watch who gains.</p>', mountSwap],
    vignette:
      '<p style="margin-top:0"><strong>Pune Logistics</strong> hedges with two contracts.</p>' +
      '<ul style="margin:0 0 8px;padding-left:20px"><li><strong>Forward:</strong> six months ago it agreed to buy a share in one year at 105. The share now trades at 104, and the risk-free rate is 5% a year. It pays no dividends.</li>' +
      '<li><strong>Swap:</strong> a year ago it entered a 4-year swap on 10 million, paying a fixed 3% a year and receiving floating, settled annually. A reset has just happened, so 3 years are left.</li></ul>' +
      '<div class="table-scroll"><table class="data" style="background:#fff"><thead><tr><th>Maturity</th><th class="r">1 year</th><th class="r">2 years</th><th class="r">3 years</th></tr></thead><tbody><tr><td>Spot rate today</td><td class="r">3.5%</td><td class="r">4.0%</td><td class="r">4.5%</td></tr></tbody></table></div>'
  };

  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  const sg = (x, d) => (x < 0 ? '−' : x > 0 ? '+' : '') + Math.abs(x).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

  function mountForward(el) {
    const s = { m: 6, St: 104, r: 5 };
    el.innerHTML = '<p style="margin-top:0">Pricing sets the forward price when the contract starts, so it is worth zero. <strong>Valuing</strong> asks what the contract is worth later, once the share price has moved. A long forward entered a while ago at F₀ = 105 on a share then at 100, with one year to delivery:</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      rng('vfM', 'Months since the contract started', 0, 12, 1, 6) + rng('vfS', 'Share price now', 80, 130, 1, 104) + rng('vfR', 'Risk-free rate', 1, 10, 0.5, 5) +
      '</div><div><div class="results" id="vfRes"></div><p class="small muted" id="vfNote" style="margin-top:10px"></p></div></div></div></div>';
    const q = id => el.querySelector(id);
    [['vfM', 'm'], ['vfS', 'St'], ['vfR', 'r']].forEach(([id, k]) => q('#' + id).addEventListener('input', e => { s[k] = +e.target.value; draw(); }));
    function draw() {
      q('#vfMO').textContent = s.m + (s.m === 1 ? ' month' : ' months'); q('#vfSO').textContent = s.St; q('#vfRO').textContent = s.r.toFixed(1) + '%';
      const left = (12 - s.m) / 12, r = s.r / 100, pvF = 105 / Math.pow(1 + r, left), V = window.DV.forwardValue(s.St, 105, r, left);
      q('#vfRes').innerHTML = stat('Time left', (12 - s.m) + ' months', 'T − t = ' + left.toFixed(3) + ' years') +
        stat('PV of the 105 you’ll pay', pvF.toFixed(2), '105 ÷ ' + (1 + r).toFixed(3) + '^' + left.toFixed(3)) +
        stat('Value to the long', sg(V, 2), 'S now − PV(F₀) = ' + s.St + ' − ' + pvF.toFixed(2), true) +
        stat('Value to the short', sg(-V, 2), 'the other side of the same contract');
      q('#vfNote').textContent = s.m === 12 ? 'At delivery the value is simply the share price minus 105.' :
        V > 0 ? 'The long gains: it can buy at 105 a share whose cost of carry to delivery is now higher.' : V < 0 ? 'The long is losing: it has agreed to pay more than it now costs to buy and carry the share.' : 'The contract is worth nothing to either side.';
    }
    draw();
  }

  function mountSwap(el) {
    const s = { fixed: 3, z: [3.5, 4.0, 4.5] };
    el.innerHTML = '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      rng('vsF', 'Fixed rate you pay', 1, 7, 0.25, 3) + rng('vs1', '1-year spot rate', 0.5, 8, 0.25, 3.5) + rng('vs2', '2-year spot rate', 0.5, 8, 0.25, 4) + rng('vs3', '3-year spot rate', 0.5, 8, 0.25, 4.5) +
      '<div class="btn-row" style="gap:6px"><button class="btn small" type="button" id="vsFlat">Curve flat at 3%</button><button class="btn small" type="button" id="vsCase">Back to the case</button></div>' +
      '</div><div><div class="results" id="vsRes"></div><div class="table-scroll" style="margin-top:12px"><table class="data stack"><thead><tr><th>Year</th><th class="r">Discount factor</th><th class="r">Fixed leg pays</th><th class="r">Its PV</th></tr></thead><tbody id="vsTab"></tbody></table></div><p class="small muted" style="margin:6px 0 0">Year 3 includes the 10 million notional, which the floating leg also pays back, so the two cancel.</p><p class="small muted" id="vsNote" style="margin-top:10px"></p></div></div></div></div>';
    const q = id => el.querySelector(id);
    q('#vsF').addEventListener('input', e => { s.fixed = +e.target.value; draw(); });
    [1, 2, 3].forEach(n => q('#vs' + n).addEventListener('input', e => { s.z[n - 1] = +e.target.value; draw(); }));
    const set = (f, z) => { s.fixed = f; s.z = z.slice(); q('#vsF').value = f; [1, 2, 3].forEach(n => { q('#vs' + n).value = z[n - 1]; }); draw(); };
    q('#vsFlat').addEventListener('click', () => set(s.fixed, [3, 3, 3]));
    q('#vsCase').addEventListener('click', () => set(3, [3.5, 4, 4.5]));
    function draw() {
      q('#vsFO').textContent = s.fixed.toFixed(2) + '%'; [1, 2, 3].forEach(n => { q('#vs' + n + 'O').textContent = s.z[n - 1].toFixed(2) + '%'; });
      const N = 1e7, spots = s.z.map(x => x / 100), d = window.DV.dfs(spots), sum = d.reduce((a, b) => a + b, 0), par = window.DV.swapRate(spots), V = window.DV.payFixedValue(s.fixed / 100, spots, N);
      const pvFixed = s.fixed / 100 * N * sum + N * d[2];
      q('#vsRes').innerHTML = stat('Swap rate today', (par * 100).toFixed(4) + '%', '(1 − ' + d[2].toFixed(6) + ') ÷ ' + sum.toFixed(6)) +
        stat('Fixed leg, with notional', Math.round(pvFixed).toLocaleString('en-US'), 'PV of the fixed payments + 10m × DF₃') +
        stat('Value to you, the fixed payer', sg(Math.round(V), 0), '10m − fixed leg = (swap rate − fixed) × ΣDF × 10m', true) +
        stat('Value to the fixed receiver', sg(-Math.round(V), 0), 'the other side');
      q('#vsTab').innerHTML = d.map((x, i) => '<tr><td data-l="Year">' + (i + 1) + '</td><td class="r" data-l="Discount factor">' + x.toFixed(6) + '</td><td class="r" data-l="Fixed leg pays">' + Math.round(s.fixed / 100 * N + (i === 2 ? N : 0)).toLocaleString('en-US') + '</td><td class="r" data-l="Its PV">' + Math.round((s.fixed / 100 * N + (i === 2 ? N : 0)) * x).toLocaleString('en-US') + '</td></tr>').join('');
      q('#vsNote').textContent = Math.abs(V) < 1 ? 'The swap rate equals your fixed rate, so the swap is worth nothing to either side.' :
        V > 0 ? 'Rates have risen above the 3% you lock in, so paying fixed has become valuable: you pay less than a new swap would cost.' : 'Rates have fallen below your fixed rate, so you are paying more than a new swap would cost, and the swap is a liability.';
    }
    draw();
  }
})();
