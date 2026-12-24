/* Topic: Dividends and share buybacks (Level II). Plan path: calculator, then item set.
   A debt-funded buyback simulator: EPS rises only when the earnings yield beats the after-tax cost of debt. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  function buyback(E, N, P, BV, amt, kd, t) {
    const sh = amt / P, ni = E - amt * kd * (1 - t);
    return { sh, ni, eps0: E / N, eps: ni / (N - sh), bv0: BV / N, bv: (BV - amt) / (N - sh), ey: E / N / P, kdat: kd * (1 - t), breakeven: E / N / (kd * (1 - t)) };
  }
  window.BB = { buyback };
  const BASE = { E: 100, N: 50, BV: 1000, amt: 400 };

  C['l2-dividends-buybacks'] = {
    titles: { calculator: 'Borrow to buy back shares: does EPS rise?', practice: 'Item set: Krishna Mills' },
    calculator: [mount],
    vignette:
      '<p style="margin-top:0"><strong>Krishna Mills</strong> earns 60 a year and has 30 shares in issue, trading at 25 each. Its book value is 900.</p>' +
      '<p style="margin-bottom:0">The board plans to borrow 150 at 8% a year, before tax, and use it all to buy back shares at the market price. The tax rate is 25%.</p>'
  };
  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';

  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">A company earns 100, has 50 shares and a book value of 1,000. It borrows 400 to buy back shares at the market price. Fewer shares push EPS up; the new interest pulls earnings down. Which wins depends on one comparison.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      rng('bbP', 'Share price', 15, 80, 1, 40) + rng('bbK', 'Pre-tax cost of debt', 2, 12, 0.5, 5) + rng('bbT', 'Tax rate', 0, 40, 1, 25) +
      '</div><div><div class="results" id="bbRes"></div></div></div><p class="small" id="bbNote" style="margin-top:12px"></p></div></div>';
    const q = s => el.querySelector(s);
    const draw = () => {
      const P = +q('#bbP').value, kd = +q('#bbK').value / 100, t = +q('#bbT').value / 100, x = buyback(BASE.E, BASE.N, P, BASE.BV, BASE.amt, kd, t);
      q('#bbPO').textContent = P; q('#bbKO').textContent = (kd * 100).toFixed(1) + '%'; q('#bbTO').textContent = Math.round(t * 100) + '%';
      const d = x.eps - x.eps0;
      q('#bbRes').innerHTML = stat('Earnings yield vs after-tax cost of debt', (x.ey * 100).toFixed(2) + '% vs ' + (x.kdat * 100).toFixed(2) + '%', '2.00 ÷ ' + P + ' against ' + (kd * 100).toFixed(1) + '% × (1 − ' + Math.round(t * 100) + '%)') +
        stat('EPS after the buyback', x.eps.toFixed(3), '(100 − 400 × ' + (x.kdat * 100).toFixed(2) + '%) ÷ ' + (50 - x.sh).toFixed(2) + ' shares left; was 2.000', true) +
        stat('Book value per share', x.bv.toFixed(2), '(1,000 − 400) ÷ ' + (50 - x.sh).toFixed(2) + '; was 20.00') +
        stat('Break-even share price', x.breakeven.toFixed(2), 'where 2.00 ÷ price equals the after-tax cost of debt');
      q('#bbNote').textContent = (Math.abs(d) < 0.0005 ? 'EPS is unchanged: the earnings yield equals the after-tax cost of debt. ' : d > 0 ? 'EPS rises: each share bought back yields more than the after-tax interest it costs. ' : 'EPS falls: the shares are dear, so the after-tax interest costs more than the earnings the buyback removes. ') +
        (P > 20 ? 'Book value per share falls, because the shares are bought above their book value of 20.' : P < 20 ? 'Book value per share rises, because the shares are bought below their book value of 20.' : 'Book value per share is unchanged at a price equal to book value.') +
        ' A higher EPS does not by itself make shareholders richer: the company now carries more debt and more risk.';
    };
    ['bbP', 'bbK', 'bbT'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
  }
})();
