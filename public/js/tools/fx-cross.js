/* Topic: Currency cross rates and forward points (Level I). Plan path: calculator, then practice.
   A mini currency desk: chain two quotes into a cross rate so the middle currency cancels, then turn
   an interest rate gap into forward points. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const cross = (baseInMid, midInPrice) => baseInMid * midInPrice;
  const forward = (spot, iPrice, iBase, t) => spot * (1 + iPrice * t) / (1 + iBase * t);
  const points = (f, s, scale) => (f - s) * scale;
  window.FXC = { cross, forward, points };
  C['l1-fx-cross-rates'] = {
    titles: { calculator: 'Work a small currency desk', practice: 'Practice' },
    calculator: [mount]
  };
  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  const sg = v => (v < -0.05 ? '−' : v > 0.05 ? '+' : '') + Math.abs(v).toFixed(1);

  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">Quotes here use the market convention: the <strong>base</strong> currency comes first. EUR/USD 1.08 means one euro costs 1.08 dollars. The CFA curriculum writes the same quote the other way round, price currency first, as USD/EUR. Either way, ask one question: how many units of which currency buy one unit of which?</p>' +
      '<div class="tool"><div class="tool-body"><h3 style="margin:0 0 8px;font-size:17px">1. A cross rate</h3><div class="tool-grid"><div class="fields">' +
      rng('fxA', 'USD/INR: rupees per dollar', 78, 88, 0.25, 83) + rng('fxB', 'EUR/USD: dollars per euro', 0.95, 1.25, 0.01, 1.08) +
      '</div><div><div class="results" id="fxRes"></div></div></div><p class="small" id="fxChain" style="margin-top:10px"></p>' +
      '<h3 style="margin:18px 0 8px;font-size:17px">2. Forward points</h3><div class="tool-grid"><div class="fields">' +
      rng('fxIu', 'One-year dollar interest rate', 0, 8, 0.25, 5) + rng('fxIe', 'One-year euro interest rate', 0, 8, 0.25, 3) +
      '</div><div><div class="results" id="fxFwd"></div></div></div><p class="small" id="fxNote" style="margin-top:10px"></p></div></div>';
    const q = s => el.querySelector(s);
    const draw = () => {
      const a = +q('#fxA').value, b = +q('#fxB').value, iu = +q('#fxIu').value / 100, ie = +q('#fxIe').value / 100;
      q('#fxAO').textContent = a.toFixed(2); q('#fxBO').textContent = b.toFixed(2); q('#fxIuO').textContent = (iu * 100).toFixed(2) + '%'; q('#fxIeO').textContent = (ie * 100).toFixed(2) + '%';
      const x = cross(b, a);
      q('#fxRes').innerHTML = stat('EUR/INR: rupees per euro', x.toFixed(2), b.toFixed(2) + ' × ' + a.toFixed(2), true) + stat('INR/EUR: euros per rupee', (1 / x).toFixed(5), '1 ÷ ' + x.toFixed(2));
      q('#fxChain').textContent = 'Why multiply: (dollars per euro) × (rupees per dollar) = rupees per euro. The dollars cancel. If the middle currency does not cancel, one quote has to be turned upside down first.';
      const f = forward(b, iu, ie, 1), pts = points(f, b, 10000);
      q('#fxFwd').innerHTML = stat('One-year forward EUR/USD', f.toFixed(4), b.toFixed(4) + ' × ' + (1 + iu).toFixed(4) + ' ÷ ' + (1 + ie).toFixed(4), true) + stat('Forward points', sg(pts), '(forward − spot) × 10,000');
      q('#fxNote').textContent = Math.abs(iu - ie) < 1e-9 ? 'With equal interest rates the forward equals spot: zero points.' :
        'The euro is the base currency. Its interest rate is ' + (ie < iu ? 'lower' : 'higher') + ', so it trades at a forward ' + (ie < iu ? 'premium' : 'discount') + ': the points are ' + (ie < iu ? 'added to' : 'taken off') + ' spot. Otherwise you could borrow in one currency, invest in the other and lock in a riskless profit.';
    };
    ['fxA', 'fxB', 'fxIu', 'fxIe'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
  }
})();
