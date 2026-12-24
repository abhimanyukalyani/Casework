/* Topic: Capital market expectations (Level III). Plan path: builder, then practice.
   A Grinold-Kroner builder that adds each piece of the expected equity return:
   E(R) ≈ dividend yield − % change in shares + inflation + real earnings growth + % change in P/E. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const gk = o => o.dy - o.dS + o.infl + o.g + o.dPE;
  window.CME = { gk };
  C['l3-cme'] = {
    titles: { builder: 'Build an expected equity return piece by piece', practice: 'Practice' },
    builder: [mount]
  };
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  const sp = v => (v < -0.00005 ? '−' : v > 0.00005 ? '+' : '') + Math.abs(v * 100).toFixed(1) + '%';
  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">An equity market’s long-run return comes from three sources: the cash it pays out (dividends, plus buybacks that shrink the share count), earnings growth (inflation plus real growth), and any change in how much investors pay for those earnings (the P/E). Set each piece and see them stack up.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      rng('cmD', 'Dividend yield', 0, 5, 0.25, 2) + rng('cmS', 'Yearly change in shares outstanding (buybacks negative)', -3, 3, 0.25, 0) + rng('cmI', 'Expected inflation', 0, 8, 0.25, 3) + rng('cmG', 'Real earnings growth', 0, 7, 0.25, 4) + rng('cmP', 'Yearly change in the P/E', -3, 3, 0.25, 0) +
      '</div><div><table class="data tight"><tbody id="cmRows"></tbody></table></div></div><p class="small" id="cmNote" style="margin-top:12px"></p></div></div>';
    const q = s => el.querySelector(s);
    const draw = () => {
      const o = { dy: +q('#cmD').value / 100, dS: +q('#cmS').value / 100, infl: +q('#cmI').value / 100, g: +q('#cmG').value / 100, dPE: +q('#cmP').value / 100 };
      ['cmD', 'cmS', 'cmI', 'cmG', 'cmP'].forEach((id, i) => { q('#' + id + 'O').textContent = sp([o.dy, o.dS, o.infl, o.g, o.dPE][i]); });
      const rows = [['Income: dividend yield', o.dy], ['Income: fewer shares (− change in shares)', -o.dS], ['Earnings growth: inflation', o.infl], ['Earnings growth: real growth', o.g], ['Repricing: change in P/E', o.dPE]];
      q('#cmRows').innerHTML = rows.map(r => '<tr><td>' + r[0] + '</td><td style="text-align:right">' + sp(r[1]) + '</td></tr>').join('') + '<tr style="font-weight:700;background:var(--blue-50)"><td>Expected return</td><td style="text-align:right">' + sp(gk(o)) + '</td></tr>';
      q('#cmNote').textContent = 'Expected return = ' + sp(o.dy) + ' − (' + sp(o.dS) + ') + ' + sp(o.infl) + ' + ' + sp(o.g) + ' + (' + sp(o.dPE) + ') = ' + sp(gk(o)) + '. Of these, the repricing term is the hardest to forecast and the one most often wished for: assuming P/Es keep rising for ever is how optimistic forecasts are built.';
    };
    ['cmD', 'cmS', 'cmI', 'cmG', 'cmP'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
  }
})();
