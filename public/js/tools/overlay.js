/* Topic: Changing duration and beta with derivatives (Level III). Plan path: calculator, then practice.
   An overlay desk: size bond futures to a target basis point value, and equity futures to a target beta. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const bpvContracts = (bpvP, bpvT, bpvF) => (bpvT - bpvP) / bpvF;
  const betaContracts = (value, betaP, betaT, betaF, contractValue) => (betaT - betaP) / betaF * value / contractValue;
  window.OVL = { bpvContracts, betaContracts };
  C['l3-overlay-derivatives'] = {
    titles: { calculator: 'Size the futures to hit a target', practice: 'Practice' },
    calculator: [mount]
  };
  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  const n0 = v => Math.round(v).toLocaleString('en-IN');
  const act = n => Math.abs(n) < 0.5 ? 'No trade' : (n > 0 ? 'Buy ' : 'Sell ') + n0(Math.abs(n));
  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">Selling or buying bonds and shares to change a portfolio’s risk is slow and costly. Futures do it in one trade: buying them adds exposure, selling them removes it. The number of contracts is the gap between where you are and where you want to be, divided by what one contract brings.</p>' +
      '<div class="tool"><div class="tool-body"><h3 style="margin:0 0 8px;font-size:17px">1. Bond portfolio: basis point value</h3><div class="tool-grid"><div class="fields">' +
      rng('ovP', 'Portfolio BPV (₹ per basis point)', 20000, 100000, 5000, 50000) + rng('ovT', 'Target BPV', 0, 120000, 5000, 70000) + rng('ovF', 'BPV of one futures contract', 200, 800, 50, 400) +
      '</div><div><div class="results" id="ovRes1"></div></div></div>' +
      '<h3 style="margin:18px 0 8px;font-size:17px">2. Equity portfolio: beta</h3><div class="tool-grid"><div class="fields">' +
      rng('ovB', 'Portfolio beta now (₹50 crore portfolio)', 0.5, 1.5, 0.05, 0.9) + rng('ovBT', 'Target beta', 0, 1.6, 0.05, 1.2) +
      '<p class="small" style="margin:0">One index futures contract controls ₹10 lakh, with a beta of 1.</p></div><div><div class="results" id="ovRes2"></div></div></div>' +
      '<p class="small" id="ovNote" style="margin-top:12px"></p></div></div>';
    const q = s => el.querySelector(s);
    const draw = () => {
      const p = +q('#ovP').value, t = +q('#ovT').value, f = +q('#ovF').value, b = +q('#ovB').value, bt = +q('#ovBT').value;
      q('#ovPO').textContent = n0(p); q('#ovTO').textContent = n0(t); q('#ovFO').textContent = n0(f); q('#ovBO').textContent = b.toFixed(2); q('#ovBTO').textContent = bt.toFixed(2);
      const n1 = bpvContracts(p, t, f), n2 = betaContracts(500000000, b, bt, 1, 1000000);
      q('#ovRes1').innerHTML = stat('Futures to trade', act(n1), '(' + n0(t) + ' − ' + n0(p) + ') ÷ ' + n0(f), true) + stat('Duration move', t > p ? 'Longer' : t < p ? 'Shorter' : 'Unchanged', t > p ? 'more sensitive to rates' : t < p ? 'less sensitive to rates' : '');
      q('#ovRes2').innerHTML = stat('Futures to trade', act(n2), '(' + bt.toFixed(2) + ' − ' + b.toFixed(2) + ') × ₹50 crore ÷ ₹10 lakh', true) + stat('Market exposure', bt > b ? 'More' : bt < b ? 'Less' : 'Unchanged', 'beta ' + b.toFixed(2) + ' to ' + bt.toFixed(2));
      q('#ovNote').textContent = 'Raising duration or beta means buying futures; lowering it means selling. Setting beta to zero hedges out the market entirely: the portfolio then earns roughly the risk-free rate plus whatever its stock picks add.';
    };
    ['ovP', 'ovT', 'ovF', 'ovB', 'ovBT'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
  }
})();
