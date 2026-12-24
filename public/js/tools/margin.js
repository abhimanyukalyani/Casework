/* Topic: Buying on margin and margin calls (Level I). Plan path: calculator, then practice.
   A margin account simulator: the share price falls, equity shrinks faster, and the call price shows
   exactly where the broker steps in. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const callPrice = (p0, im, mm) => p0 * (1 - im) / (1 - mm);
  const leverage = im => 1 / im;
  function ret(p0, p1, im, rate) { const eq = p0 * im, loan = p0 - eq; return (p1 - p0 - loan * rate) / eq; }
  window.MARGIN = { callPrice, leverage, ret };
  C['l1-margin'] = {
    titles: { calculator: 'Watch a margin account as the price moves', practice: 'Practice' },
    calculator: [mount]
  };
  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  const sp = v => (v < -0.00005 ? '−' : v > 0.00005 ? '+' : '') + Math.abs(v * 100).toFixed(1) + '%';
  const m2 = v => (v < 0 ? '−' : '') + Math.abs(v).toFixed(2);

  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">You buy a share at 50, paying part with your own money (the initial margin) and borrowing the rest from your broker. The loan stays fixed while the price moves, so every rupee of gain or loss lands on your slice. If your slice shrinks below the maintenance margin, the broker asks for more cash: a margin call.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      rng('mgI', 'Initial margin', 40, 100, 5, 50) + rng('mgM', 'Maintenance margin', 15, 40, 5, 25) + rng('mgP', 'Share price now (bought at 50)', 20, 80, 0.5, 50) + rng('mgR', 'Interest on the loan, for a year', 0, 12, 1, 0) +
      '</div><div><div class="results" id="mgRes"></div></div></div><div style="margin:12px auto 0;max-width:520px" id="mgPlot"></div><p class="small" id="mgNote" style="margin-top:12px"></p></div></div>';
    const q = s => el.querySelector(s);
    const draw = () => {
      const im = +q('#mgI').value / 100, mm = Math.min(+q('#mgM').value / 100, im), p = +q('#mgP').value, rate = +q('#mgR').value / 100;
      q('#mgIO').textContent = Math.round(im * 100) + '%'; q('#mgMO').textContent = Math.round(mm * 100) + '%'; q('#mgPO').textContent = p.toFixed(1); q('#mgRO').textContent = Math.round(rate * 100) + '%';
      const loan = 50 * (1 - im), eq = p - loan, mNow = eq / p, cp = callPrice(50, im, mm), r = ret(50, p, im, rate), called = im < 1 && p < cp - 1e-9;
      q('#mgRes').innerHTML = stat('Loan per share', loan.toFixed(2), '50 × ' + Math.round((1 - im) * 100) + '%') + stat('Your equity per share', m2(eq), p.toFixed(2) + ' − ' + loan.toFixed(2)) +
        stat('Margin now', (mNow * 100).toFixed(1) + '%', 'equity ÷ price', called) + stat('Margin call below', im >= 1 ? 'never' : cp.toFixed(2), im >= 1 ? 'no loan, no call' : '50 × (1 − ' + im.toFixed(2) + ') ÷ (1 − ' + mm.toFixed(2) + ')') +
        stat('Return on your money', sp(r), 'leverage ' + leverage(im).toFixed(2) + '×' + (rate > 0 ? ', after interest' : ''), !called) + stat('Without borrowing', sp(p / 50 - 1), 'price change alone');
      const W = 360, H = 110, L = 10, R = 10, sx = v => L + (v - 20) / 60 * (W - L - R);
      let svg = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Price scale with the margin call price">';
      if (im < 1) svg += '<rect x="' + sx(20) + '" y="30" width="' + Math.max(0, sx(Math.max(20, Math.min(80, cp))) - sx(20)) + '" height="24" fill="#b5473a" opacity="0.2"/>';
      svg += '<line x1="' + sx(20) + '" x2="' + sx(80) + '" y1="42" y2="42" stroke="#9aa6b2" stroke-width="2"/>';
      [20, 30, 40, 50, 60, 70, 80].forEach(v => { svg += '<line x1="' + sx(v) + '" x2="' + sx(v) + '" y1="38" y2="46" stroke="#9aa6b2"/><text x="' + sx(v) + '" y="70" text-anchor="middle">' + v + '</text>'; });
      if (im < 1 && cp >= 20) svg += '<line x1="' + sx(cp) + '" x2="' + sx(cp) + '" y1="22" y2="58" stroke="#b5473a" stroke-width="2"/><text x="' + sx(cp) + '" y="16" text-anchor="middle">call ' + cp.toFixed(2) + '</text>';
      svg += '<circle cx="' + sx(p) + '" cy="42" r="7" fill="' + (called ? '#b5473a' : '#2f7d4f') + '"/><text x="' + sx(p) + '" y="96" text-anchor="middle">now ' + p.toFixed(1) + '</text></svg>';
      q('#mgPlot').innerHTML = svg;
      q('#mgNote').textContent = im >= 1 ? 'With no borrowing there is no leverage and no margin call: your return is just the price change.' :
        called ? 'Margin call. Your equity is ' + (mNow * 100).toFixed(1) + '% of the position, below the ' + Math.round(mm * 100) + '% maintenance margin. You must add cash, or the broker can sell the share to repay the loan.' :
        'Borrowing ' + Math.round((1 - im) * 100) + '% multiplies your return by ' + leverage(im).toFixed(2) + ' in both directions. The price can fall to ' + cp.toFixed(2) + ' before the broker calls.';
    };
    ['mgI', 'mgM', 'mgP', 'mgR'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
  }
})();
