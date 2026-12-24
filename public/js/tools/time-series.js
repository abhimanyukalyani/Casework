/* Topic: Time-series analysis (Level II). Plan path: calculator, then spot the problem.
   An AR(1) forecast lab that shows mean reversion (or its absence), then five model printouts to diagnose. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  function forecast(b0, b1, x0, n) { const out = []; let x = x0; for (let i = 0; i < n; i++) { x = b0 + b1 * x; out.push(x); } return out; }
  const mrl = (b0, b1) => Math.abs(b1) < 1 ? b0 / (1 - b1) : null;
  const PROBS = { unit: 'Unit root', seas: 'Seasonality', spur: 'Spurious regression', arch: 'ARCH errors', none: 'Model looks valid' };
  const FIXES = { unit: 'First-difference the series and model the changes', seas: 'Add a seasonal lag, such as x(t − 4) for quarterly data', spur: 'Test for cointegration; if there is none, do not use this regression', arch: 'Model the changing variance, for example with generalised least squares', none: 'Use the model to forecast' };
  const CASES = [
    { name: 'A share price on its own past', what: 'AR(1) on the month-end price of a share, 120 months: price(t) = 0.40 + 0.998 price(t − 1).',
      rows: [['Slope on the lag', '0.998'], ['Dickey-Fuller t-stat for slope − 1', '−0.60'], ['5% critical value', '−2.89']], a: 'unit',
      clue: 'The slope is almost exactly 1 and the Dickey-Fuller test cannot reject a unit root (−0.60 is not below −2.89). The series is a random walk, with no mean to revert to, so the usual t-tests are invalid.' },
    { name: 'Quarterly ice cream sales', what: 'AR(1) on quarterly sales growth, 40 quarters. Residual autocorrelations, standard error 1 ÷ √40 = 0.158:',
      rows: [['Lag 1', '0.05 (t = 0.32)'], ['Lag 2', '−0.09 (t = −0.57)'], ['Lag 3', '0.12 (t = 0.76)'], ['Lag 4', '0.49 (t = 3.10)']], a: 'seas',
      clue: 'Only the fourth lag is significant, and the data are quarterly: each quarter echoes the same quarter last year. The model is missing a seasonal term.' },
    { name: 'Two trending series', what: 'Regression of a country’s exports on its money supply, 30 years of levels. R² 0.94.',
      rows: [['Dickey-Fuller, exports', 'cannot reject a unit root'], ['Dickey-Fuller, money supply', 'cannot reject a unit root'], ['Engle-Granger test on the residuals', 'cannot reject a unit root']], a: 'spur',
      clue: 'Both series have unit roots and the residuals do too, so they are not cointegrated. The high R² comes from two unrelated trends, not a real link.' },
    { name: 'Daily index returns', what: 'AR(1) on daily index returns. Then the squared residuals are regressed on their own first lag: ε²(t) = 0.0002 + 0.38 ε²(t − 1).',
      rows: [['Slope on the lagged squared residual', '0.38'], ['Its t-stat', '4.20']], a: 'arch',
      clue: 'The size of today’s error depends on yesterday’s: calm and wild spells cluster. That is ARCH, which makes the standard errors unreliable, though it also lets you forecast next period’s variance.' },
    { name: 'Monthly inflation', what: 'AR(1) on monthly inflation, 60 months: x(t) = 0.12 + 0.40 x(t − 1). Residual autocorrelations, standard error 1 ÷ √60 = 0.129:',
      rows: [['Lag 1', '0.08 (t = 0.62)'], ['Lag 2', '−0.11 (t = −0.85)'], ['Lag 3', '0.05 (t = 0.39)'], ['Lag 4', '0.09 (t = 0.70)']], a: 'none',
      clue: 'The slope is well below 1, so the series reverts to 0.12 ÷ 0.60 = 0.20% a month, and no residual autocorrelation is significant. The model is well specified.' }
  ];
  window.TS = { forecast, mrl, CASES };

  C['l2-time-series'] = {
    titles: { calculator: 'Forecast with an AR(1) model', spot: 'Diagnose five time-series models' },
    calculator: [mountLab],
    spot: [mountSpot]
  };
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }

  function mountLab(el) {
    el.innerHTML = '<p style="margin-top:0">An AR(1) model forecasts a series from its own last value: x(t) = b₀ + b₁ × x(t − 1). Chain it forward one period at a time. When the slope is below 1 in size, the forecasts drift towards a fixed level; at 1 they never settle.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      rng('tsB0', 'Intercept b₀', -1, 3, 0.1, 1.2) + rng('tsB1', 'Slope b₁', -0.9, 1.1, 0.05, 0.4) + rng('tsX', 'Latest value x(t)', -2, 8, 0.5, 5) +
      '</div><div><div class="results" id="tsRes"></div></div></div><div style="margin-top:12px;max-width:620px" id="tsPlot"></div><p class="small" id="tsNote" style="margin-top:10px"></p></div></div>';
    const q = s => el.querySelector(s);
    const draw = () => {
      const b0 = +q('#tsB0').value, b1 = +q('#tsB1').value, x0 = +q('#tsX').value, f = forecast(b0, b1, x0, 8), m = mrl(b0, b1);
      q('#tsB0O').textContent = b0.toFixed(1); q('#tsB1O').textContent = b1.toFixed(2); q('#tsXO').textContent = x0.toFixed(1);
      q('#tsRes').innerHTML = stat('Mean-reverting level', m == null ? 'none' : m.toFixed(2), m == null ? '|b₁| ≥ 1: no level to return to' : 'b₀ ÷ (1 − b₁) = ' + b0.toFixed(1) + ' ÷ ' + (1 - b1).toFixed(2), true) +
        stat('Forecast, one period ahead', f[0].toFixed(3), b0.toFixed(1) + ' + ' + b1.toFixed(2) + ' × ' + x0.toFixed(1)) +
        stat('Forecast, two periods ahead', f[1].toFixed(3), b0.toFixed(1) + ' + ' + b1.toFixed(2) + ' × ' + f[0].toFixed(3) + ': chain the forecasts');
      const pts = [x0].concat(f), lo = Math.min.apply(null, pts.concat(m == null ? [] : [m])) - 0.5, hi = Math.max.apply(null, pts.concat(m == null ? [] : [m])) + 0.5;
      const W = 420, H = 180, L = 34, R = 10, T = 10, B = 26, px = i => L + i * (W - L - R) / 8, py = v => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);
      q('#tsPlot').innerHTML = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Forecast path">' +
        (m == null ? '' : '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + py(m).toFixed(1) + '" y2="' + py(m).toFixed(1) + '" stroke="#9fb3c8" stroke-dasharray="4 4"/><text x="' + (W - R - 4) + '" y="' + (py(m) - 5).toFixed(1) + '" text-anchor="end">level ' + m.toFixed(2) + '</text>') +
        '<polyline fill="none" stroke="#2a6096" stroke-width="2" points="' + pts.map((v, i) => px(i).toFixed(1) + ',' + py(v).toFixed(1)).join(' ') + '"/>' +
        pts.map((v, i) => '<circle cx="' + px(i).toFixed(1) + '" cy="' + py(v).toFixed(1) + '" r="3.5" fill="' + (i ? '#2a6096' : '#17324d') + '"/>').join('') +
        '<text x="' + L + '" y="' + (H - 7) + '">now</text><text x="' + (W - R) + '" y="' + (H - 7) + '" text-anchor="end">8 periods ahead</text></svg>';
      q('#tsNote').textContent = Math.abs(b1 - 1) < 1e-9 ? 'With a slope of exactly 1 the series has a unit root: each forecast just adds b₀ to the last. There is no level to revert to, and the regression’s t-tests cannot be trusted. Model the changes instead.' :
        Math.abs(b1) > 1 ? 'With a slope above 1 in size the forecasts run away. A series like that is not covariance stationary, so an AR model cannot be used on it as it is.' :
        b1 < 0 ? 'A negative slope makes the forecasts zigzag around the level as they close in on it.' : 'Each forecast closes ' + Math.round((1 - b1) * 100) + '% of the gap to the level.';
    };
    ['tsB0', 'tsB1', 'tsX'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
  }

  function mountSpot(el) {
    let i = 0, stage = 'prob', score = 0, tries = 0;
    el.innerHTML = '<p style="margin-top:0">Each printout has at most one problem. Name it, then choose what to do.</p><div class="tool"><div class="tool-body" id="tsBody"></div></div>';
    const body = el.querySelector('#tsBody');
    function draw(msg) {
      if (i >= CASES.length) {
        body.innerHTML = '<h3 style="margin:0 0 6px">You named ' + score + ' of ' + CASES.length + ' at the first try</h3><p>Before trusting any time-series model, ask three things: is the series stationary, are the residuals free of autocorrelation, and is their size stable over time?</p><button class="btn" id="tsAgain">Go through them again</button>';
        body.querySelector('#tsAgain').addEventListener('click', () => { i = 0; score = 0; tries = 0; stage = 'prob'; draw(); });
        return;
      }
      const c = CASES[i];
      let h = '<p class="eyebrow" style="margin:0 0 6px">Printout ' + (i + 1) + ' of ' + CASES.length + ' · ' + c.name + '</p><p style="margin:0 0 10px">' + c.what + '</p>' +
        '<div class="table-scroll"><table class="data tight"><tbody>' + c.rows.map(r => '<tr><td>' + r[0] + '</td><td class="r">' + r[1] + '</td></tr>').join('') + '</tbody></table></div>';
      if (stage === 'prob') h += '<p class="small muted" style="margin:12px 0 6px">What is the problem?</p><div class="btn-row" style="gap:6px">' + Object.keys(PROBS).map(k => '<button type="button" class="btn small" data-p="' + k + '">' + PROBS[k] + '</button>').join('') + '</div>';
      else if (stage === 'fix') h += '<div class="callout ok" style="margin:12px 0 10px"><strong>' + PROBS[c.a] + '.</strong> ' + c.clue + '</div><p class="small muted" style="margin:0 0 6px">What would you do?</p><div style="display:grid;gap:6px">' + Object.keys(FIXES).map(k => '<button type="button" class="btn small" style="justify-content:flex-start;text-align:left" data-x="' + k + '">' + FIXES[k] + '</button>').join('') + '</div>';
      else h += '<div class="callout ok" style="margin:12px 0 10px"><strong>' + FIXES[c.a] + '.</strong></div><button class="btn primary" id="tsNext">' + (i + 1 < CASES.length ? 'Next printout' : 'See how you did') + '</button>';
      if (msg) h += '<p class="small" role="status" style="margin:10px 0 0;color:#7d2a22">' + msg + '</p>';
      body.innerHTML = h;
      const look = { unit: 'Look at how close the slope is to 1 and at the Dickey-Fuller test.', seas: 'Look at which lag stands out, and how often the data are measured.', spur: 'Both series trend. Check whether the residuals are stationary.', arch: 'Look at whether the size of the errors depends on the last error.', none: 'Every check passes here: slope well below 1 and no significant residual autocorrelation.' };
      body.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { if (b.dataset.p === c.a) { if (!tries) score++; stage = 'fix'; draw(); } else { tries++; draw('Not this one. ' + look[c.a]); } }));
      body.querySelectorAll('[data-x]').forEach(b => b.addEventListener('click', () => { if (b.dataset.x === c.a) { stage = 'done'; draw(); } else draw('That would not fix this problem.'); }));
      const nx = body.querySelector('#tsNext');
      if (nx) nx.addEventListener('click', () => { i++; tries = 0; stage = 'prob'; draw(); });
    }
    draw();
  }
})();
