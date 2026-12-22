/* Topic: Immunisation and liability-driven investing (Level III). Plan path: calculator, then item set.
   Liability matcher: one liability, a bullet or a barbell of zero-coupon bonds, then shift and twist the curve. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const money = x => (x < 0 ? '−' : '') + Math.round(Math.abs(x)).toLocaleString('en-US');
  const pv = (cf, t, y) => cf / Math.pow(1 + y, t);
  const zconv = (t, y) => t * (t + 1) / Math.pow(1 + y, 2);

  /* Portfolio of zero-coupon bonds bought at a flat yield y, with total value = PV of the liability.
     legs: [{t, w}] weights summing to 1. Returns faces, duration, convexity and a revalue(shift) function. */
  function build(L, T, y, legs) {
    const PL = pv(L, T, y);
    const faces = legs.map(l => ({ t: l.t, w: l.w, face: PL * l.w * Math.pow(1 + y, l.t) }));
    const dur = legs.reduce((s, l) => s + l.w * l.t, 0);
    const conv = legs.reduce((s, l) => s + l.w * zconv(l.t, y), 0);
    const surplus = shift => faces.reduce((s, f) => s + pv(f.face, f.t, y + shift(f.t)), 0) - pv(L, T, y + shift(T));
    return { PL, faces, dur, conv, liabConv: zconv(T, y), surplus };
  }
  window.IMM = { build };

  C['l3-immunisation'] = {
    titles: { calculator: 'Match a liability, then move the curve', practice: 'Item set: the Okafor pension promise' },
    calculator: [mountCalc],
    vignette:
      '<p style="margin-top:0"><strong>Okafor Family Trust</strong> must pay 1,000,000 in exactly 7 years to fund a pension promise. The yield curve is flat at 5% (annual compounding). The trust’s adviser compares two ways to immunise the payment:</p>' +
      '<ul style="margin:0 0 8px;padding-left:20px"><li><strong>Bullet:</strong> one 7-year zero-coupon bond.</li><li><strong>Barbell:</strong> a 3-year and a 12-year zero-coupon bond, weighted so the portfolio’s Macaulay duration is 7.</li></ul>' +
      '<p class="small muted" style="margin:0">Both portfolios cost the present value of the liability today.</p>'
  };

  function mountCalc(el) {
    const s = { T: 7, y: 5, kind: 'barbell', a: 3, b: 12, match: true, wa: 5 / 9, par: 0, twist: 0 };
    el.innerHTML = '<p style="margin-top:0">A liability of 1,000,000 is due on a fixed date. Fund it with zero-coupon bonds, check the three conditions, then shift and twist the curve to see whether the money is still there.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      rng('imT', 'Liability due in', 3, 12, 1, s.T) + rng('imY', 'Flat yield today', 1, 9, 0.25, s.y) +
      '<div class="field"><span class="lbl">Portfolio</span><div class="seg" role="group" aria-label="Portfolio"><button type="button" data-k="bullet" aria-pressed="false">Bullet</button><button type="button" data-k="barbell" aria-pressed="true">Barbell</button></div></div>' +
      '<div id="imLegs" class="fields"></div>' +
      rng('imPar', 'Parallel shift', -200, 200, 10, 0) + rng('imTw', 'Steepening twist', -200, 200, 10, 0) +
      '<p class="small muted" style="margin:0">The twist pivots at the liability date: +100 bp lifts yields 5 years later by 1% and cuts yields 5 years earlier by 1%.</p>' +
      '</div><div><div class="results" id="imRes"></div><div id="imChecks" style="margin-top:12px"></div><p class="small muted" id="imNote" style="margin-top:10px"></p></div></div></div></div>';
    function rng(id, label, min, max, step, val) { return '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>'; }
    const q = id => el.querySelector(id);
    el.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => { s.kind = b.dataset.k; el.querySelectorAll('[data-k]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); legs(); draw(); }));
    q('#imT').addEventListener('input', e => { s.T = +e.target.value; s.a = Math.min(s.a, s.T - 1); s.b = Math.max(s.b, s.T + 1); legs(); draw(); });
    q('#imY').addEventListener('input', e => { s.y = +e.target.value; draw(); });
    q('#imPar').addEventListener('input', e => { s.par = +e.target.value; draw(); });
    q('#imTw').addEventListener('input', e => { s.twist = +e.target.value; draw(); });
    function legs() {
      const box = q('#imLegs');
      if (s.kind === 'bullet') { box.innerHTML = '<p class="small" style="margin:0">One zero-coupon bond maturing in ' + s.T + ' years.</p>'; return; }
      box.innerHTML = rng('imA', 'Short bond matures in', 1, s.T - 1, 1, s.a) + rng('imB', 'Long bond matures in', s.T + 1, 20, 1, s.b) +
        '<label class="small" style="display:flex;gap:8px;align-items:center;font-weight:600"><input type="checkbox" id="imMatch"' + (s.match ? ' checked' : '') + '> Weight the bonds to match the duration</label>' +
        rng('imW', 'Weight in the short bond (%)', 0, 100, 1, Math.round(s.wa * 100));
      q('#imA').addEventListener('input', e => { s.a = +e.target.value; draw(); });
      q('#imB').addEventListener('input', e => { s.b = +e.target.value; draw(); });
      q('#imMatch').addEventListener('change', e => { s.match = e.target.checked; draw(); });
      q('#imW').addEventListener('input', e => { s.wa = +e.target.value / 100; s.match = false; q('#imMatch').checked = false; draw(); });
    }
    function stat(k, v, f, cls) { return '<div class="stat ' + (cls || '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
    function draw() {
      const y = s.y / 100;
      q('#imTO').textContent = s.T + ' yrs'; q('#imYO').textContent = s.y.toFixed(2) + '%';
      q('#imParO').textContent = (s.par > 0 ? '+' : '') + s.par + ' bp'; q('#imTwO').textContent = (s.twist > 0 ? '+' : '') + s.twist + ' bp';
      let legsArr;
      if (s.kind === 'bullet') legsArr = [{ t: s.T, w: 1 }];
      else {
        if (s.match) s.wa = (s.b - s.T) / (s.b - s.a);
        if (q('#imAO')) { q('#imAO').textContent = s.a + ' yrs'; q('#imBO').textContent = s.b + ' yrs'; q('#imW').value = Math.round(s.wa * 100); q('#imWO').textContent = (s.wa * 100).toFixed(1) + '%'; }
        legsArr = [{ t: s.a, w: s.wa }, { t: s.b, w: 1 - s.wa }];
      }
      const P = build(1e6, s.T, y, legsArr);
      const shift = t => s.par / 10000 + (s.twist / 10000) * (t - s.T) / 5;
      const sur = P.surplus(shift);
      const durOk = Math.abs(P.dur - s.T) < 0.005, convOk = P.conv >= P.liabConv - 1e-9;
      q('#imRes').innerHTML =
        stat('PV of the liability', money(P.PL), '1,000,000 ÷ ' + (1 + y).toFixed(4) + '^' + s.T) +
        stat('Portfolio duration', P.dur.toFixed(2) + ' yrs', s.kind === 'bullet' ? 'a zero’s duration is its maturity' : (s.wa * 100).toFixed(1) + '% × ' + s.a + ' + ' + ((1 - s.wa) * 100).toFixed(1) + '% × ' + s.b) +
        stat('Portfolio convexity', P.conv.toFixed(1), 'liability: ' + P.liabConv.toFixed(1)) +
        stat('Surplus after the move', money(sur), 'assets − liability, revalued', sur < -0.5 ? 'hl' : 'hl');
      q('#imChecks').innerHTML = '<table class="data"><tbody>' +
        row(true, 'Portfolio value at least the PV of the liability', 'Bought for exactly ' + money(P.PL)) +
        row(durOk, 'Macaulay duration equals the ' + s.T + '-year horizon', durOk ? 'Matched' : 'Off by ' + (P.dur - s.T).toFixed(2) + ' years') +
        row(convOk, 'Convexity above the liability’s, but as low as possible', s.kind === 'bullet' ? 'Lowest possible: same as the liability' : 'Higher by ' + (P.conv - P.liabConv).toFixed(1) + ', so more twist risk') +
        '</tbody></table>';
      const twistNote = s.twist !== 0 && s.kind === 'barbell' ? ' The twist moves the two ends of the barbell in opposite directions, and the liability sits at the pivot, so the barbell can fall short even with matched duration.' : '';
      q('#imNote').textContent = (Math.abs(sur) < 0.5 ? 'No move yet, or the portfolio exactly matches the liability.' :
        sur >= 0 ? 'The assets still cover the payment, with ' + money(sur) + ' to spare.' : 'The assets fall short of the payment by ' + money(-sur) + '.') + twistNote;
    }
    function row(ok, label, detail) { return '<tr><td style="width:28px" class="' + (ok ? 'fixed' : 'weak') + '">' + (ok ? '✓' : '✗') + '</td><td>' + label + '<br><span class="small muted">' + detail + '</span></td></tr>'; }
    legs(); draw();
  }
})();
