/* Topic: Yield curve strategies (Level III, portfolio management pathway). Plan path: simulator, then item set.
   One-year horizon returns of a bullet and a duration-matched barbell of zero-coupon bonds,
   under an unchanged curve (rolldown) and under level, slope and curvature moves. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  /* Today's zero-coupon curve, % by maturity in years (sample data written for this site) */
  const CURVE = { 1: 2.0, 2: 2.5, 3: 3.0, 4: 3.5, 5: 4.0, 6: 4.3, 7: 4.55, 8: 4.75, 9: 4.9, 10: 5.0 };
  const yAt = t => { if (t <= 1) return CURVE[1] / 100; const lo = Math.floor(t), hi = Math.ceil(t); return lo === hi ? CURVE[lo] / 100 : (CURVE[lo] + (CURVE[hi] - CURVE[lo]) * (t - lo)) / 100; };
  const price = (t, y) => 100 / Math.pow(1 + y, t);
  /* Curve move at the horizon: level + slope (pivot at 5 years) + curvature (belly at 5 years) */
  const move = (t, m) => (m.level + m.slope * (t - 5) / 5 + m.curve * Math.max(0, 1 - Math.abs(t - 5) / 5)) / 10000;
  /* One-year return of a money-weighted set of zeros */
  function horizonReturn(legs, m) {
    return legs.reduce((s, l) => {
      const p0 = price(l.t, yAt(l.t)), t1 = l.t - 1;
      const p1 = t1 <= 0 ? 100 : price(t1, yAt(t1) + move(t1, m));
      return s + l.w * (p1 / p0 - 1);
    }, 0);
  }
  const BULLET = [{ t: 5, w: 1 }], BARBELL = [{ t: 2, w: 5 / 8 }, { t: 10, w: 3 / 8 }];
  window.YC = { CURVE, yAt, horizonReturn, BULLET, BARBELL };

  C['l3-yield-curve-strategies'] = {
    titles: { calculator: 'Hold a bullet and a barbell for a year', practice: 'Item set: Meridian Fund’s curve call' },
    calculator: [mountSim],
    vignette:
      '<p style="margin-top:0"><strong>Meridian Fund</strong> holds bonds for one year at a time. Its manager compares two positions, each costing 100 today, made of zero-coupon government bonds:</p>' +
      '<ul style="margin:0 0 8px;padding-left:20px"><li><strong>Bullet:</strong> a 5-year zero.</li><li><strong>Barbell:</strong> a 2-year zero and a 10-year zero, weighted so the portfolio’s duration is 5 years.</li></ul>' +
      '<div class="table-scroll"><table class="data" style="background:#fff"><thead><tr><th>Maturity (years)</th><th class="r">1</th><th class="r">2</th><th class="r">4</th><th class="r">5</th><th class="r">9</th><th class="r">10</th></tr></thead><tbody>' +
      '<tr><td>Zero-coupon yield</td><td class="r">2.00%</td><td class="r">2.50%</td><td class="r">3.50%</td><td class="r">4.00%</td><td class="r">4.90%</td><td class="r">5.00%</td></tr></tbody></table></div>' +
      '<p class="small muted" style="margin:8px 0 0">Annual compounding. Today’s curve; the questions say how it moves.</p>'
  };

  function mountSim(el) {
    const m = { level: 0, slope: 0, curve: 0 };
    el.innerHTML = '<p style="margin-top:0">Both positions cost 100 and have a duration of 5 years. Over one year each bond gets a year shorter and is repriced on the curve. If the curve doesn’t move, the bonds “roll down” it, and the return differs from the yield. Then move the curve’s level, slope and belly.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      '<div class="field"><span class="lbl">Try a scenario</span><div class="btn-row" role="group" aria-label="Scenarios" style="gap:6px"><button type="button" class="btn small" data-s="0,0,0" aria-pressed="true">Unchanged</button><button type="button" class="btn small" data-s="0,-50,0" aria-pressed="false">Flattens</button><button type="button" class="btn small" data-s="0,50,0" aria-pressed="false">Steepens</button><button type="button" class="btn small" data-s="100,0,0" aria-pressed="false">Up 1%</button></div></div>' +
      rng('ycL', 'Level: all yields move', -200, 200, 10) + rng('ycS', 'Slope: long end up, short end down', -100, 100, 10) + rng('ycC', 'Belly: 5-year area moves', -100, 100, 10) +
      '<p class="small muted" style="margin:0">Slope pivots at 5 years. The belly move fades to nothing at 0 and 10 years.</p>' +
      '</div><div><div class="results" id="ycRes"></div><svg class="chart" id="ycChart" viewBox="0 0 560 240" role="img" aria-label="Yield curve today and after the move" style="margin-top:12px"></svg>' +
      '<div class="legend"><span><i style="background:#9cc3e8"></i>Curve today</span><span><i style="background:#17324d"></i>Curve in one year</span></div><p class="small muted" id="ycNote" style="margin-top:10px"></p></div></div></div></div>';
    function rng(id, label, min, max, step) { return '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="0"></div>'; }
    const q = id => el.querySelector(id);
    [['ycL', 'level'], ['ycS', 'slope'], ['ycC', 'curve']].forEach(([id, k]) => q('#' + id).addEventListener('input', e => { m[k] = +e.target.value; el.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', 'false')); draw(); }));
    el.querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => {
      const [a, s, c] = b.dataset.s.split(',').map(Number); m.level = a; m.slope = s; m.curve = c;
      q('#ycL').value = a; q('#ycS').value = s; q('#ycC').value = c;
      el.querySelectorAll('[data-s]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); draw();
    }));
    const pc = x => (x >= 0 ? '+' : '−') + Math.abs(x * 100).toFixed(2) + '%';
    function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
    function draw() {
      ['ycL', 'ycS', 'ycC'].forEach(id => { const v = +q('#' + id).value; q('#' + id + 'O').textContent = (v > 0 ? '+' : '') + v + ' bp'; });
      const zero = { level: 0, slope: 0, curve: 0 };
      const b0 = horizonReturn(BULLET, zero), r0 = horizonReturn(BARBELL, zero), b = horizonReturn(BULLET, m), r = horizonReturn(BARBELL, m);
      q('#ycRes').innerHTML =
        stat('Bullet, one-year return', pc(b), 'rolldown alone: ' + pc(b0), b >= r) +
        stat('Barbell, one-year return', pc(r), 'rolldown alone: ' + pc(r0), r > b) +
        stat('Bullet minus barbell', pc(b - r), 'with no move: ' + pc(b0 - r0));
      const moved = m.level || m.slope || m.curve;
      const shiftB = (b - b0) - (r - r0);
      q('#ycNote').textContent = !moved
        ? 'With an unchanged curve the bullet earns 6.02%, well above its 4% yield: its bond rolls from the 5-year point at 4.0% to the 4-year point at 3.5%. The barbell’s 10-year bond rolls down only 0.1%.'
        : 'Compared with an unchanged curve, this move ' + (shiftB >= 0 ? 'helps the bullet more' : 'helps the barbell more') + ', by ' + Math.abs(shiftB * 100).toFixed(2) + ' percentage points. ' +
          (m.slope < 0 ? 'Flattening favours the barbell: its long bond gains as long yields fall. ' : m.slope > 0 ? 'Steepening favours the bullet over the barbell. ' : '') +
          (m.curve > 0 ? 'A rising belly hurts the bullet most. ' : m.curve < 0 ? 'A falling belly helps the bullet most. ' : '') +
          (m.level && !m.slope && !m.curve ? 'For a parallel move the barbell’s higher convexity helps it a little either way.' : '');
      chart();
    }
    function chart() {
      const svg = q('#ycChart'), W = 560, H = 240, L = 44, R = 12, T = 12, B = 34;
      const ts = []; for (let t = 1; t <= 10; t += 0.25) ts.push(t);
      const today = ts.map(t => yAt(t) * 100), after = ts.map(t => (yAt(t) + move(t, m)) * 100);
      let lo = Math.min.apply(null, today.concat(after)), hi = Math.max.apply(null, today.concat(after)); lo = Math.floor(lo - 0.3); hi = Math.ceil(hi + 0.3);
      const X = t => L + (t - 1) / 9 * (W - L - R), Y = v => T + (hi - v) / (hi - lo) * (H - T - B);
      const path = arr => arr.map((v, i) => (i ? 'L' : 'M') + X(ts[i]).toFixed(1) + ' ' + Y(v).toFixed(1)).join('');
      let g = '';
      for (let v = lo; v <= hi; v += 1) g += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="#efe8da"/><text x="' + (L - 6) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + v + '%</text>';
      [1, 2, 4, 5, 9, 10].forEach(t => { g += '<text x="' + X(t) + '" y="' + (H - 14) + '" text-anchor="middle">' + t + 'y</text>'; });
      g += '<path d="' + path(today) + '" fill="none" stroke="#9cc3e8" stroke-width="3"/><path d="' + path(after) + '" fill="none" stroke="#17324d" stroke-width="2"/>';
      [[5, '#17324d'], [2, '#2a6096'], [10, '#2a6096']].forEach(([t, c]) => { g += '<circle cx="' + X(t) + '" cy="' + Y(yAt(t) * 100) + '" r="4" fill="' + c + '"/>'; });
      svg.innerHTML = g;
    }
    draw();
  }
})();
