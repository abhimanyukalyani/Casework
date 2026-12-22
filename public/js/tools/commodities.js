/* Topic: Commodities and roll yield (Level II). Plan path: calculator, then item set.
   A futures curve roller: shape the curve, then split a fully collateralised position's return into its parts.
   Roll return follows the curriculum convention: (near − far) ÷ near. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const roll = (near, far) => (near - far) / near;
  const total = (priceRet, rollRet, collat) => priceRet + rollRet + collat;
  window.COM = { roll, total };

  C['l2-commodities'] = {
    titles: { calculator: 'Roll a futures position along the curve', practice: 'Item set: a copper position' },
    calculator: [mount],
    vignette:
      '<p style="margin-top:0">A fund holds a fully collateralised long position in <strong>copper futures</strong>. When it rolls, the expiring contract trades at 200 and the next contract at 196.</p>' +
      '<p style="margin-bottom:0">Over the year, copper futures prices rise 3%, and the collateral earns 5%.</p>'
  };
  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  const pc = v => (v < -0.00005 ? '−' : v > 0.00005 ? '+' : '') + Math.abs(v * 100).toFixed(2) + '%';

  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">A commodity investor holds futures, not the commodity, and must sell the expiring contract and buy the next one before delivery. Where the next contract is dearer (contango), each roll loses a little; where it is cheaper (backwardation), each roll gains. Roll return = (expiring price − next price) ÷ expiring price.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      rng('coF', 'Next contract’s price (expiring contract at 100)', 94, 106, 0.5, 103) + rng('coP', 'Change in futures prices over the year', -10, 10, 0.5, 5) + rng('coC', 'Return on the collateral', 0, 8, 0.5, 4) +
      '</div><div><div class="results" id="coRes"></div><div style="margin-top:12px" id="coCurve"></div></div></div><p class="small" id="coNote" style="margin-top:12px"></p></div></div>';
    const q = s => el.querySelector(s);
    const draw = () => {
      const far = +q('#coF').value, p = +q('#coP').value / 100, c = +q('#coC').value / 100, r = roll(100, far), t = total(p, r, c);
      q('#coFO').textContent = far.toFixed(1); q('#coPO').textContent = pc(p); q('#coCO').textContent = (c * 100).toFixed(1) + '%';
      q('#coRes').innerHTML = stat('Roll return', pc(r), '(100 − ' + far.toFixed(1) + ') ÷ 100') + stat('Price return', pc(p), 'change in futures prices') + stat('Collateral return', pc(c), 'interest on the cash held against the position') +
        stat('Total return', pc(t), 'price + roll + collateral', true);
      const pts = [0, 1, 2, 3].map(i => 100 + i * (far - 100)), lo = Math.min.apply(null, pts.concat([100])) - 3, hi = Math.max.apply(null, pts.concat([100])) + 3;
      const W = 360, H = 150, L = 34, R = 10, T = 10, B = 26, px = i => L + i * (W - L - R) / 3, py = v => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);
      q('#coCurve').innerHTML = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Futures curve">' +
        '<polyline fill="none" stroke="#2a6096" stroke-width="2" points="' + pts.map((v, i) => px(i).toFixed(1) + ',' + py(v).toFixed(1)).join(' ') + '"/>' +
        pts.map((v, i) => '<circle cx="' + px(i).toFixed(1) + '" cy="' + py(v).toFixed(1) + '" r="4" fill="#2a6096"/><text x="' + px(i).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle">' + ['Expiring', 'Next', '+2', '+3'][i] + '</text>').join('') +
        '<text x="4" y="' + (py(pts[0]) + 4).toFixed(1) + '">' + pts[0].toFixed(0) + '</text></svg>';
      q('#coNote').textContent = far > 100 ? 'Contango: the curve slopes up. It is usual when stocks are ample and storage is costly, so buyers pay up for later delivery. A long investor loses on every roll.' :
        far < 100 ? 'Backwardation: the curve slopes down. It tends to appear when supplies are tight and having the commodity now is worth a lot (a high convenience yield). A long investor gains on every roll.' :
        'A flat curve: rolling neither gains nor loses.';
    };
    ['coF', 'coP', 'coC'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
  }
})();
