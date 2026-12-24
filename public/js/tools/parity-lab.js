/* Topic: Exchange rate parity conditions (Level II). Plan path: calculator, then item set.
   A currency lab for USD/INR: one set of rates and inflation, four parity conditions, and a carry trade. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const SPOT = 83;
  /* Quotes are rupees per dollar (INR is the price currency, USD the base) */
  function lab(iInr, iUsd, pInr, pUsd, endSpot) {
    const fwd = SPOT * (1 + iInr) / (1 + iUsd), ppp = SPOT * (1 + pInr) / (1 + pUsd);
    const carry = (1 + iInr) * SPOT / endSpot - (1 + iUsd);
    return { fwd, uip: fwd, ppp, prem: fwd / SPOT - 1, realInr: (1 + iInr) / (1 + pInr) - 1, realUsd: (1 + iUsd) / (1 + pUsd) - 1, carry };
  }
  window.PAR = { SPOT, lab };

  C['l2-parity-conditions'] = {
    titles: { calculator: 'One set of rates, four parity conditions', practice: 'Item set: the rupee desk' },
    calculator: [mount],
    vignette:
      '<p style="margin-top:0">A treasury analyst in Mumbai sees the US dollar at <strong>83.00 rupees</strong>. One-year interest rates are 7% in India and 4% in the US. Expected inflation is 5% in India and 2% in the US.</p>' +
      '<p style="margin-bottom:0">A colleague proposes a carry trade: borrow dollars for a year, change them into rupees and invest them in India.</p>'
  };

  const pc = v => (v < -0.00005 ? '−' : v > 0.00005 ? '+' : '') + Math.abs(v * 100).toFixed(2) + '%';
  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';

  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">The dollar costs 83.00 rupees today. Set interest rates and expected inflation in both countries, and see what each parity condition says the rate should be in a year. Only one of them is enforced by arbitrage.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      rng('paIi', 'Rupee interest rate', 2, 12, 0.5, 7) + rng('paIu', 'Dollar interest rate', 0, 8, 0.5, 4) + rng('paPi', 'Indian inflation', 1, 10, 0.5, 5) + rng('paPu', 'US inflation', 0, 8, 0.5, 2) +
      '</div><div><div class="results" id="paRes"></div></div></div>' +
      '<div class="table-scroll" style="margin-top:14px"><table class="data tight"><thead><tr><th>Condition</th><th>What it says</th><th>Holds?</th></tr></thead><tbody id="paTab"></tbody></table></div>' +
      '<h3 style="margin:18px 0 6px;font-size:17px">Carry trade: borrow dollars, invest in rupees</h3>' +
      '<div class="tool-grid"><div class="fields">' + rng('paE', 'Where the dollar actually ends the year, in rupees', 78, 92, 0.5, 84) + '</div><div class="results" id="paCarry"></div></div>' +
      '<p class="small" id="paNote" style="margin-top:10px"></p></div></div>';
    const q = s => el.querySelector(s);
    const draw = () => {
      const iI = +q('#paIi').value / 100, iU = +q('#paIu').value / 100, pI = +q('#paPi').value / 100, pU = +q('#paPu').value / 100, E = +q('#paE').value, x = lab(iI, iU, pI, pU, E);
      [['paIi', iI], ['paIu', iU], ['paPi', pI], ['paPu', pU]].forEach(([id, v]) => { q('#' + id + 'O').textContent = (v * 100).toFixed(1) + '%'; });
      q('#paEO').textContent = E.toFixed(2);
      q('#paRes').innerHTML = stat('One-year forward', x.fwd.toFixed(2), '83 × ' + (1 + iI).toFixed(3) + ' ÷ ' + (1 + iU).toFixed(3) + ': covered interest parity', true) +
        stat('Forward ' + (x.prem >= 0 ? 'premium' : 'discount') + ' on the dollar', pc(x.prem), 'close to the rate gap of ' + pc(iI - iU)) +
        stat('Expected spot, by PPP', x.ppp.toFixed(2), '83 × ' + (1 + pI).toFixed(3) + ' ÷ ' + (1 + pU).toFixed(3)) +
        stat('Real rates, India and US', (x.realInr * 100).toFixed(2) + '% · ' + (x.realUsd * 100).toFixed(2) + '%', 'Fisher: (1 + i) ÷ (1 + inflation) − 1');
      const gapReal = Math.abs(x.realInr - x.realUsd) < 0.001;
      q('#paTab').innerHTML =
        '<tr><td>Covered interest parity</td><td>Forward = ' + x.fwd.toFixed(2) + '</td><td>Yes: otherwise traders lock in a riskless profit</td></tr>' +
        '<tr><td>Uncovered interest parity</td><td>Expected spot = ' + x.uip.toFixed(2) + ', so the dollar gains ' + pc(x.uip / SPOT - 1) + '</td><td>Often not, in the short run: that gap is why carry trades exist</td></tr>' +
        '<tr><td>Relative purchasing power parity</td><td>Expected spot = ' + x.ppp.toFixed(2) + '</td><td>Roughly, over many years</td></tr>' +
        '<tr><td>International Fisher effect</td><td>Real rates equal: ' + (gapReal ? 'they are here, near enough' : 'here they differ by ' + pc(x.realInr - x.realUsd)) + '</td><td>Roughly, in the long run' + (gapReal ? '; with equal real rates, UIP and PPP point to about the same rate' : '') + '</td></tr>';
      q('#paCarry').innerHTML = stat('Return on each dollar borrowed', pc(x.carry), (1 + iI).toFixed(3) + ' × 83 ÷ ' + E.toFixed(2) + ' − ' + (1 + iU).toFixed(3), true) +
        stat('Break-even dollar rate', x.fwd.toFixed(2), 'the forward: if the rupee falls further, the trade loses');
      q('#paNote').textContent = x.carry > 0 ? 'The rupee fell less than the forward implied, so the higher rupee rate more than paid for the currency move. That is the carry trade’s bet: that uncovered interest parity fails.' :
        x.carry < 0 ? 'The rupee fell more than the rate gap covered, so the trade lost. Carry trades tend to earn small amounts steadily and lose large amounts in a crisis.' : 'The rupee fell exactly as the forward implied: no gain, no loss.';
    };
    ['paIi', 'paIu', 'paPi', 'paPu', 'paE'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
  }
})();
