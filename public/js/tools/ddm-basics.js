/* Topic: Dividend discount and multiples basics (Level I). Plan path: calculator, then practice.
   Valuation sliders for the dividend, required return and growth, with a sensitivity grid that shows
   how much value hangs on the gap between them. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const gordon = (d1, r, g) => (r > g ? d1 / (r - g) : NaN);
  const fwdPE = (payout, r, g) => (r > g ? payout / (r - g) : NaN);
  window.DDM = { gordon, fwdPE };
  C['l1-ddm-multiples'] = {
    titles: { calculator: 'Value a steady dividend payer', practice: 'Practice' },
    calculator: [mount]
  };
  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  const pc = v => (v * 100).toFixed(1) + '%';

  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">A company pays a dividend that grows at a steady rate for ever. Its value today is next year’s dividend divided by the gap between the return investors require and the growth rate: V = D₁ ÷ (r − g). The smaller that gap, the higher the value, and the more a small change in either input moves it.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      rng('ddD', 'Next year’s dividend, D₁', 0.5, 5, 0.1, 2) + rng('ddR', 'Required return, r', 6, 16, 0.5, 10) + rng('ddG', 'Growth for ever, g', 0, 9, 0.5, 5) + rng('ddE', 'Next year’s earnings per share', 2, 8, 0.5, 4) +
      '</div><div><div class="results" id="ddRes"></div></div></div>' +
      '<p class="small" style="margin:14px 0 4px">Value at nearby inputs (the middle cell is your case)</p><table class="data tight"><thead><tr id="ddHead"></tr></thead><tbody id="ddGrid"></tbody></table>' +
      '<p class="small" id="ddNote" style="margin-top:12px"></p></div></div>';
    const q = s => el.querySelector(s);
    const draw = () => {
      const d = +q('#ddD').value, r = +q('#ddR').value / 100, g = +q('#ddG').value / 100, e = +q('#ddE').value, v = gordon(d, r, g), pay = d / e;
      q('#ddDO').textContent = d.toFixed(2); q('#ddRO').textContent = pc(r); q('#ddGO').textContent = pc(g); q('#ddEO').textContent = e.toFixed(2);
      q('#ddRes').innerHTML = isNaN(v)
        ? stat('Value', 'no answer', 'growth must be below the required return: no company can outgrow the economy for ever', true)
        : stat('Value per share', v.toFixed(2), d.toFixed(2) + ' ÷ (' + pc(r) + ' − ' + pc(g) + ')', true) + stat('Dividend yield', pc(d / v), 'D₁ ÷ value = r − g') +
          stat('Payout ratio', Math.round(pay * 100) + '%', 'dividend ÷ earnings') + stat('Justified forward P/E', fwdPE(pay, r, g).toFixed(2) + '×', 'payout ÷ (r − g)');
      const gs = [g - 0.01, g, g + 0.01], rs = [r - 0.01, r, r + 0.01];
      q('#ddHead').innerHTML = '<th>r \\ g</th>' + gs.map(x => '<th>' + pc(x) + '</th>').join('');
      q('#ddGrid').innerHTML = rs.map((rr, i) => '<tr><th>' + pc(rr) + '</th>' + gs.map((gg, j) => { const x = gordon(d, rr, gg); return '<td' + (i === 1 && j === 1 ? ' style="font-weight:700;background:var(--blue-50)"' : '') + '>' + (isNaN(x) || gg < 0 ? '–' : x.toFixed(2)) + '</td>'; }).join('') + '</tr>').join('');
      q('#ddNote').textContent = isNaN(v) ? 'Lower the growth rate below the required return to get a value.' :
        'A one-point change in r or g moves the value from ' + Math.min(gordon(d, r + 0.01, g), gordon(d, r, g - 0.01)).toFixed(2) + ' to ' + (r - g > 0.01 ? Math.max(gordon(d, r - 0.01, g), gordon(d, r, g + 0.01)).toFixed(2) : 'no answer at all') + '. That is why analysts check the growth assumption against the economy and the firm’s own return on equity before trusting the answer.';
    };
    ['ddD', 'ddR', 'ddG', 'ddE'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
  }
})();
