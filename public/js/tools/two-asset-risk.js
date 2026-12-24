/* Topic: Two-asset portfolio risk (Level I). Plan path: calculator, then practice.
   A correlation slider redraws the risk-return curve of every mix of two assets, so the candidate
   sees risk fall below the weighted average whenever correlation is under +1. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const sd = (w, s1, s2, rho) => Math.sqrt(w * w * s1 * s1 + (1 - w) * (1 - w) * s2 * s2 + 2 * w * (1 - w) * rho * s1 * s2);
  const minVarW = (s1, s2, rho) => { const d = s1 * s1 + s2 * s2 - 2 * rho * s1 * s2; return d === 0 ? 0.5 : Math.min(1, Math.max(0, (s2 * s2 - rho * s1 * s2) / d)); };
  window.TWO = { sd, minVarW };

  const A = { n: 'Growth fund', r: 0.12, s: 0.20 }, B = { n: 'Bond fund', r: 0.06, s: 0.10 };
  C['l1-two-asset-risk'] = {
    titles: { calculator: 'Mix two funds and move the correlation', practice: 'Practice' },
    calculator: [mount]
  };
  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  const pc = v => (v * 100).toFixed(2) + '%';
  const mn = v => (v < 0 ? '−' : '') + Math.abs(v).toFixed(2);

  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">A growth fund expects 12% with risk (standard deviation) of 20%. A bond fund expects 6% with risk of 10%. Expected return of a mix is just the weighted average. Risk is not, unless the two move in perfect step: the lower the correlation, the more their ups and downs cancel.</p>' +
      '<p class="small">Portfolio variance = w₁²σ₁² + w₂²σ₂² + 2w₁w₂ρσ₁σ₂. Risk is its square root.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      rng('taW', 'Weight in the growth fund', 0, 100, 5, 50) + rng('taR', 'Correlation between the funds', -1, 1, 0.1, 0) +
      '</div><div><div class="results" id="taRes"></div></div></div><div style="margin:12px auto 0;max-width:520px" id="taPlot"></div><p class="small" id="taNote" style="margin-top:12px"></p></div></div>';
    const q = s => el.querySelector(s);
    const draw = () => {
      const w = +q('#taW').value / 100, rho = Math.round(+q('#taR').value * 10) / 10;
      q('#taWO').textContent = Math.round(w * 100) + '%'; q('#taRO').textContent = mn(rho);
      const r = w * A.r + (1 - w) * B.r, s = sd(w, A.s, B.s, rho), avg = w * A.s + (1 - w) * B.s, wm = minVarW(A.s, B.s, rho), sm = sd(wm, A.s, B.s, rho);
      q('#taRes').innerHTML = stat('Expected return', pc(r), 'weighted average of 12% and 6%') + stat('Weighted-average risk', pc(avg), 'what risk would be at a correlation of +1') +
        stat('Portfolio risk', pc(s), 'the formula above', true) + stat('Risk removed by diversifying', pc(avg - s), 'weighted average − portfolio risk');
      const W = 360, H = 220, L = 38, R = 14, T = 10, B2 = 42, xmax = 0.22, ymin = 0.05, ymax = 0.13;
      const px = x => L + x / xmax * (W - L - R), py = y => T + (1 - (y - ymin) / (ymax - ymin)) * (H - T - B2);
      const curve = rh => { const pts = []; for (let i = 0; i <= 40; i++) { const ww = i / 40; pts.push(px(sd(ww, A.s, B.s, rh)).toFixed(1) + ',' + py(ww * A.r + (1 - ww) * B.r).toFixed(1)); } return pts.join(' '); };
      let svg = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Risk and return of every mix of the two funds">';
      [0.06, 0.08, 0.10, 0.12].forEach(y => { svg += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + py(y) + '" y2="' + py(y) + '" stroke="#e3e9f0"/><text x="4" y="' + (py(y) + 4) + '">' + Math.round(y * 100) + '%</text>'; });
      [0, 0.05, 0.10, 0.15, 0.20].forEach(x => { svg += '<text x="' + px(x) + '" y="' + (H - 26) + '" text-anchor="middle">' + Math.round(x * 100) + '%</text>'; });
      svg += '<text x="' + ((L + W - R) / 2) + '" y="' + (H - 6) + '" text-anchor="middle">risk (standard deviation)</text>';
      svg += '<polyline fill="none" stroke="#9aa6b2" stroke-width="1.5" stroke-dasharray="4 4" points="' + curve(1) + '"/>';
      svg += '<polyline fill="none" stroke="#2a6096" stroke-width="2.5" points="' + curve(rho) + '"/>';
      svg += '<circle cx="' + px(sm).toFixed(1) + '" cy="' + py(wm * A.r + (1 - wm) * B.r).toFixed(1) + '" r="4" fill="#fff" stroke="#2a6096" stroke-width="2"/>';
      svg += '<circle cx="' + px(s).toFixed(1) + '" cy="' + py(r).toFixed(1) + '" r="6" fill="#2f7d4f"/>';
      svg += '<text x="' + (px(A.s) - 6) + '" y="' + (py(A.r) - 8) + '" text-anchor="end">Growth</text><text x="' + (px(B.s) + 8) + '" y="' + (py(B.r) + 14) + '">Bonds</text>';
      q('#taPlot').innerHTML = svg + '</svg><p class="small" style="margin:4px 0 0">Solid line: every mix at a correlation of ' + mn(rho) + '. Dashed line: the same mixes at +1. Green dot: your mix. Open dot: the lowest-risk mix.</p>';
      q('#taNote').textContent = rho >= 0.999 ? 'At a correlation of +1 the funds move in perfect step, so nothing cancels: risk is just the weighted average and the curve is a straight line.' :
        rho <= -0.999 ? 'At a correlation of −1 the funds move in exact opposite. With ' + Math.round(wm * 1000) / 10 + '% in the growth fund, the swings cancel completely and risk falls to zero.' :
        'The lowest-risk mix holds ' + Math.round(wm * 1000) / 10 + '% in the growth fund, with risk of ' + pc(sm) + ', below even the bond fund’s 10%. Any correlation under +1 bends the curve to the left of the dashed line: that bend is the benefit of diversifying.';
    };
    ['taW', 'taR'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
  }
})();
