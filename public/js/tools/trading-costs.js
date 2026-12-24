/* Topic: Trading and execution costs (Level III). Plan path: calculator, then practice.
   Implementation shortfall against a paper portfolio, split into delay, execution, opportunity
   (missed trade) and fixed fees, for a buy order. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  function shortfall(o) { /* o: size, decision, arrival, exec, filled, cancel, fee (per share filled) */
    const delay = o.filled * (o.arrival - o.decision), execution = o.filled * (o.exec - o.arrival), opp = (o.size - o.filled) * (o.cancel - o.decision), fees = o.filled * o.fee;
    const paper = o.size * (o.cancel - o.decision), actual = o.filled * (o.cancel - o.exec) - fees;
    return { delay, execution, opp, fees, total: delay + execution + opp + fees, paper, actual, bp: (delay + execution + opp + fees) / (o.size * o.decision) * 10000 };
  }
  window.TRC = { shortfall };
  C['l3-trading-costs'] = {
    titles: { calculator: 'Split the cost of a half-filled order', practice: 'Practice' },
    calculator: [mount],
    vignette: '<p style="margin-top:0">A manager decides to buy 1,000 shares of <strong>Kabini Foods</strong> when the price is ₹20.00. By the time the order reaches the market the price is ₹20.10. 800 shares fill at an average of ₹20.25; the rest is cancelled at the close, when the price is ₹20.60.</p><p style="margin-bottom:0">Commission is ₹0.01 a share filled.</p>'
  };
  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  const r0 = v => (v < -0.5 ? '−' : '') + '₹' + Math.abs(Math.round(v)).toLocaleString('en-IN');

  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">A portfolio manager decides to buy 1,000 shares while the price is ₹50.00 (the decision price). The order reaches the market later, at the arrival price. Part of it fills; the rest is cancelled when the price runs away. Brokerage is ₹0.02 a share filled. <strong>Implementation shortfall</strong> is the gap between the gain on a paper portfolio that bought all 1,000 shares at ₹50.00 and the gain on what was actually done.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      rng('tcA', 'Arrival price (₹)', 49.5, 51.5, 0.1, 50.4) + rng('tcE', 'Average fill price (₹)', 49.5, 52, 0.1, 50.7) + rng('tcF', 'Shares filled', 0, 1000, 100, 500) + rng('tcC', 'Price when the rest is cancelled (₹)', 49, 53, 0.1, 51.5) +
      '</div><div><div class="results" id="tcRes"></div></div></div>' +
      '<div style="margin:12px auto 0;max-width:520px" id="tcBar"></div><p class="small" id="tcNote" style="margin-top:12px"></p></div></div>';
    const q = s => el.querySelector(s);
    const draw = () => {
      const o = { size: 1000, decision: 50, arrival: +q('#tcA').value, exec: +q('#tcE').value, filled: +q('#tcF').value, cancel: +q('#tcC').value, fee: 0.02 }, R = shortfall(o);
      q('#tcAO').textContent = o.arrival.toFixed(2); q('#tcEO').textContent = o.exec.toFixed(2); q('#tcFO').textContent = o.filled.toLocaleString('en-IN'); q('#tcCO').textContent = o.cancel.toFixed(2);
      q('#tcRes').innerHTML = stat('Delay', r0(R.delay), o.filled + ' filled × (arrival − decision)') + stat('Execution', r0(R.execution), o.filled + ' filled × (fill − arrival)') +
        stat('Missed trade', r0(R.opp), (1000 - o.filled) + ' unfilled × (cancel − decision)') + stat('Fees', r0(R.fees), '₹0.02 × ' + o.filled) +
        stat('Implementation shortfall', r0(R.total), (R.bp < 0 ? '−' : '') + Math.abs(R.bp).toFixed(1) + ' bp of the ₹50,000 paper order', true) + stat('Check', r0(R.paper) + ' − ' + r0(R.actual), 'paper gain − actual gain');
      const parts = [['Delay', R.delay, '#a9c6e3'], ['Execution', R.execution, '#2a6096'], ['Missed', R.opp, '#b5473a'], ['Fees', R.fees, '#9aa6b2']], pos = parts.filter(p => p[1] > 0), sum = pos.reduce((s, p) => s + p[1], 0);
      let x = 0;
      q('#tcBar').innerHTML = sum <= 0 ? '' : '<div class="splitbar" style="display:flex;height:26px;border-radius:6px;overflow:hidden" role="img" aria-label="Shares of the shortfall">' + pos.map(p => { const w = p[1] / sum * 100; x += w; return '<span style="width:' + w + '%;background:' + p[2] + '"></span>'; }).join('') + '</div><div class="legend">' + pos.map(p => '<span class="li"><span class="key" style="background:' + p[2] + '"></span>' + p[0] + ' ' + Math.round(p[1] / sum * 100) + '%</span>').join('') + '</div>';
      q('#tcNote').textContent = R.opp > R.delay + R.execution ? 'Most of the cost here is the trade that never happened: the cancelled shares went on to rise to ₹' + o.cancel.toFixed(2) + '. Trading more patiently would not have helped; trading more urgently might have.' :
        'Delay is the price moving before the order reached the market; execution is the price paid to get filled once there. Both count only on the shares that filled. Shares never bought are charged against the decision price, because the paper portfolio owned them from ₹50.00.';
    };
    ['tcA', 'tcE', 'tcF', 'tcC'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
  }
})();
