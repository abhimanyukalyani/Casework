/* Topic: Operating and financial leverage (Level I). Plan path: calculator, then practice.
   A cost-structure slider: two firms with the same profit today swing very differently when sales move. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  function lev(o) { /* o: q units, p price, v variable cost per unit, f fixed costs, i interest */
    const cm = o.q * (o.p - o.v), ebit = cm - o.f, ebt = ebit - o.i;
    return { cm, ebit, ebt, dol: cm / ebit, dfl: ebit / ebt, dtl: cm / ebt };
  }
  window.LEV = { lev };
  C['l1-leverage'] = {
    titles: { calculator: 'Set the cost structure, then move sales', practice: 'Practice' },
    calculator: [mount]
  };
  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  const n0 = v => (v < 0 ? '−' : '') + Math.abs(Math.round(v)).toLocaleString('en-IN');
  const sp = v => (v < -0.00005 ? '−' : v > 0.00005 ? '+' : '') + Math.abs(v * 100).toFixed(1) + '%';

  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">A firm sells 20,000 units a year at ₹10 each. It can make them in its own plant (high fixed costs, low cost per unit) or buy them in (no fixed costs, higher cost per unit). Both choices can give the same operating profit today. What differs is how hard profit swings when sales move. Debt adds a second layer: interest is a fixed cost too.</p>' +
      '<div class="tool"><div class="tool-body"><div class="field" style="margin-bottom:14px"><span class="lbl">Start from</span><div class="seg" role="group" aria-label="Start from"><button type="button" data-p="plant" aria-pressed="true">Own plant</button><button type="button" data-p="buy" aria-pressed="false">Buy in</button></div></div>' +
      '<div class="tool-grid"><div class="fields">' +
      rng('lvF', 'Fixed operating costs (₹)', 0, 60000, 5000, 40000) + rng('lvV', 'Variable cost per unit (₹)', 4, 9, 0.5, 6) + rng('lvI', 'Interest on debt (₹)', 0, 30000, 5000, 10000) + rng('lvS', 'Change in sales volume', -20, 20, 1, 10) +
      '</div><div><div class="results" id="lvRes"></div></div></div>' +
      '<table class="data tight" style="margin-top:12px"><thead><tr><th></th><th>Today</th><th id="lvHNew">After</th><th>Change</th></tr></thead><tbody id="lvRows"></tbody></table>' +
      '<p class="small" id="lvNote" style="margin-top:12px"></p></div></div>';
    const q = s => el.querySelector(s);
    const draw = () => {
      const f = +q('#lvF').value, v = +q('#lvV').value, i = +q('#lvI').value, ds = +q('#lvS').value / 100;
      q('#lvFO').textContent = n0(f); q('#lvVO').textContent = v.toFixed(1); q('#lvIO').textContent = n0(i); q('#lvSO').textContent = sp(ds);
      const a = lev({ q: 20000, p: 10, v, f, i }), b = lev({ q: 20000 * (1 + ds), p: 10, v, f, i });
      const ok = a.ebit > 0 && a.ebt > 0;
      q('#lvRes').innerHTML = ok
        ? stat('Operating leverage (DOL)', a.dol.toFixed(2), 'contribution ÷ operating profit') + stat('Financial leverage (DFL)', a.dfl.toFixed(2), 'operating profit ÷ profit after interest') +
          stat('Total leverage (DTL)', a.dtl.toFixed(2), 'DOL × DFL', true) + stat('Profit after interest moves', sp(ds * a.dtl), sp(ds) + ' sales × ' + a.dtl.toFixed(2))
        : stat('Leverage', 'not meaningful', 'the firm makes a loss at today’s sales, so the ratios have no useful reading', true);
      const row = (k, x, y) => '<tr><td>' + k + '</td><td>' + n0(x) + '</td><td>' + n0(y) + '</td><td>' + (x > 0 ? sp(y / x - 1) : '–') + '</td></tr>';
      q('#lvHNew').textContent = 'Sales ' + sp(ds);
      q('#lvRows').innerHTML = row('Sales (₹)', 200000, 200000 * (1 + ds)) + row('Contribution', a.cm, b.cm) + row('Operating profit', a.ebit, b.ebit) + row('After interest', a.ebt, b.ebt);
      q('#lvNote').textContent = !ok ? 'Lower the fixed costs, the cost per unit or the interest until today’s profit is positive.' :
        f === 0 && i === 0 ? 'With no fixed costs and no interest, profit moves exactly in line with sales: every ratio is 1.' :
        'Fixed costs do not shrink when sales fall or grow when sales rise, so every 1% change in sales moves operating profit by ' + a.dol.toFixed(2) + '% and profit after interest by ' + a.dtl.toFixed(2) + '%. The same lever works in both directions.';
    };
    el.querySelectorAll('[data-p]').forEach(btn => btn.addEventListener('click', () => {
      el.querySelectorAll('[data-p]').forEach(x => x.setAttribute('aria-pressed', x === btn));
      const plant = btn.dataset.p === 'plant'; q('#lvF').value = plant ? 40000 : 0; q('#lvV').value = plant ? 6 : 8; draw();
    }));
    ['lvF', 'lvV', 'lvI', 'lvS'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
  }
})();
