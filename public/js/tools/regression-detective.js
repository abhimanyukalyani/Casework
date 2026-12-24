/* Topic: Multiple regression and its problems (Level II). Plan path: spot the problem, then item set.
   Five regression printouts, each with one problem (or none). Name the problem from the clues, then pick the fix. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const PROBS = { het: 'Conditional heteroskedasticity', ser: 'Serial correlation', mc: 'Multicollinearity', form: 'Wrong functional form', none: 'No problem' };
  const FIXES = { het: 'Use robust (White-corrected) standard errors', ser: 'Use serial-correlation-consistent (Newey-West) standard errors', mc: 'Drop or combine the correlated variables', form: 'Add a squared term or use logs', none: 'Nothing: trust the t-tests' };
  const CASES = [
    { name: 'Rain, reservoirs and tractor sales', what: 'Monthly tractor sales growth regressed on rainfall and reservoir levels, 48 months.',
      n: 48, r2: 0.71, F: '55.1 (p < 0.001)', coefs: [['Intercept', 0.80, 0.41], ['Rainfall', 0.42, 0.35], ['Reservoir level', 0.31, 0.34]],
      tests: [['Breusch-Pagan', 'p = 0.52'], ['Breusch-Godfrey, 1 lag', 'p = 0.44'], ['VIF, each slope', '11.8']], plot: 'random', axis: 'fitted', a: 'mc',
      clue: 'The model as a whole is strongly significant (F = 55.1, R² 0.71), yet neither slope is. That pattern, with VIFs above 10, means the two variables move together and the model cannot tell their effects apart.',
      effect: 'The coefficients are still unbiased, but their standard errors are inflated, so the t-tests miss real effects.' },
    { name: 'Branch loan losses', what: 'Loan losses at 60 bank branches regressed on average loan size and the share of new customers.',
      n: 60, r2: 0.38, F: '17.5 (p < 0.001)', coefs: [['Intercept', 1.10, 0.52], ['Average loan size', 0.064, 0.021], ['Share of new customers', 2.30, 0.96]],
      tests: [['Breusch-Pagan', '7.20 = 60 × 0.12'], ['Critical χ², 2 df, 5%', '5.99'], ['VIF, each slope', '1.4']], plot: 'fan', axis: 'fitted', a: 'het',
      clue: 'The residuals fan out as the fitted value grows, and the Breusch-Pagan statistic of 7.20 is above the 5.99 critical value. The spread of the errors depends on the independent variables.',
      effect: 'The coefficients are unbiased, but the usual standard errors are unreliable, often too small, so t-stats look better than they are.' },
    { name: 'Fund flows and past returns', what: 'Monthly net flows into a fund regressed on its return over the past three months and the market return, 72 months.',
      n: 72, r2: 0.29, F: '14.1 (p < 0.001)', coefs: [['Intercept', 0.20, 0.09], ['Fund’s past return', 0.55, 0.16], ['Market return', 0.18, 0.08]],
      tests: [['Breusch-Pagan', 'p = 0.41'], ['Breusch-Godfrey, 1 lag', 'p = 0.003'], ['VIF, each slope', '1.2']], plot: 'runs', axis: 'time', a: 'ser',
      clue: 'Plotted in time order, the residuals run in long streaks above and below zero, and the Breusch-Godfrey test rejects no serial correlation (p = 0.003).',
      effect: 'With positive serial correlation the standard errors are too small, so too many slopes look significant. The coefficients stay consistent unless a lagged dependent variable is in the model.' },
    { name: 'Hotel room rates', what: 'Average room rates at 55 city hotels regressed on star rating and distance from the city centre.',
      n: 55, r2: 0.64, F: '46.2 (p < 0.001)', coefs: [['Intercept', 2100, 640], ['Star rating', 1450, 210], ['Distance (km)', -120, 38]],
      tests: [['Breusch-Pagan', 'p = 0.48'], ['Breusch-Godfrey, 1 lag', 'not needed: one period'], ['VIF, each slope', '1.3']], plot: 'random', axis: 'fitted', a: 'none',
      clue: 'The residuals are a shapeless cloud, the Breusch-Pagan test does not reject, the data are one period so serial correlation does not arise, and the VIFs are low.',
      effect: 'The standard errors can be trusted, so the t-tests mean what they say. Both slopes are significant.' },
    { name: 'Ad spend and sales', what: 'Monthly sales at 50 stores regressed on local advertising spend and store size.',
      n: 50, r2: 0.52, F: '25.5 (p < 0.001)', coefs: [['Intercept', 40, 11], ['Advertising spend', 0.85, 0.22], ['Store size', 0.12, 0.05]],
      tests: [['Breusch-Pagan', 'p = 0.38'], ['Breusch-Godfrey, 1 lag', 'not needed: one period'], ['VIF, each slope', '1.1']], plot: 'curve', axis: 'ad spend', a: 'form',
      clue: 'Against advertising spend the residuals form an arch: above zero in the middle, below it at both ends. A straight line is the wrong shape. Sales rise with spend, but each extra rupee adds less.',
      effect: 'The coefficients are biased and inconsistent, because the model is the wrong shape. Fixing the standard errors would not help.' }
  ];
  /* Residual plots from a fixed seed so every visitor sees the same picture */
  function points(kind, seed) {
    let s = 12345 + kind.length * 77 + (seed || 0) * 1009;
    const u = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const z = () => Math.sqrt(-2 * Math.log(u() + 1e-9)) * Math.cos(2 * Math.PI * u());
    const out = [];
    let e = 0;
    for (let i = 0; i < 48; i++) {
      const x = i / 47;
      let y;
      if (kind === 'fan') y = z() * (0.04 + 1.0 * x * x + 0.1 * x);
      else if (kind === 'runs') { e = 0.85 * e + 0.35 * z(); y = e; }
      else if (kind === 'curve') y = 0.3 - 3.6 * (x - 0.5) * (x - 0.5) + 0.09 * z();
      else y = 0.42 * z();
      out.push([x, Math.max(-1.2, Math.min(1.2, y))]);
    }
    return out;
  }
  function plot(kind, axis, seed) {
    const W = 400, H = 200, L = 24, R = 10, T = 10, B = 28, px = x => L + x * (W - L - R), py = y => T + (1 - (y + 1.2) / 2.4) * (H - T - B);
    const pts = points(kind, seed);
    return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Residuals plotted against ' + axis + '">' +
      '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + py(0) + '" y2="' + py(0) + '" stroke="#9fb3c8" stroke-dasharray="4 4"/>' +
      (kind === 'runs' ? '<polyline fill="none" stroke="#c9d6e3" stroke-width="1" points="' + pts.map(p => px(p[0]).toFixed(1) + ',' + py(p[1]).toFixed(1)).join(' ') + '"/>' : '') +
      pts.map(p => '<circle cx="' + px(p[0]).toFixed(1) + '" cy="' + py(p[1]).toFixed(1) + '" r="4" fill="#2a6096" fill-opacity="0.75"/>').join('') +
      '<text x="' + L + '" y="' + (H - 8) + '">Residuals against ' + axis + ' →</text><text x="4" y="' + (py(0) + 4) + '">0</text></svg>';
  }
  window.REG = { CASES, points };

  C['l2-regression'] = {
    titles: { spot: 'Regression detective: find the hidden problem', practice: 'Item set: Tara Iyer’s return model' },
    spot: [mountGame],
    vignette:
      '<p style="margin-top:0"><strong>Tara Iyer</strong> regresses a stock’s quarterly excess return on three independent variables, using 40 quarters of data. The regression has an R² of 0.60.</p>' +
      '<p style="margin-bottom:0">To test for conditional heteroskedasticity she regresses the squared residuals on the three independent variables, which gives an R² of 0.20. The 5% critical values of the chi-square distribution are 7.81 with 3 degrees of freedom and 9.49 with 4. She also regresses her second independent variable on the other two and gets an R² of 0.90.</p>'
  };

  function mountGame(el) {
    let i = 0, stage = 'prob', score = 0, tries = 0;
    el.innerHTML = '<p style="margin-top:0">Each printout below has at most one problem. Read the clues the way an examiner hides them: the F-test against the t-tests, the shape of the residuals, and the test statistics. Name the problem, then choose the fix.</p><div class="tool"><div class="tool-body" id="rgBody"></div></div>';
    const body = el.querySelector('#rgBody');
    const fmt = v => (Math.abs(v) >= 100 ? Math.round(v).toLocaleString('en-US') : v.toFixed(Math.abs(v) < 0.1 ? 3 : 2)).replace('-', '−');
    function draw(msg) {
      if (i >= CASES.length) {
        body.innerHTML = '<h3 style="margin:0 0 6px">You named ' + score + ' of ' + CASES.length + ' problems at the first try</h3><p>The clue usually sits in a contradiction: a strong F-test with weak t-tests, or residuals with a shape. Check the residuals before you trust any t-stat.</p><button class="btn" id="rgAgain">Go through them again</button>';
        body.querySelector('#rgAgain').addEventListener('click', () => { i = 0; score = 0; tries = 0; stage = 'prob'; draw(); });
        return;
      }
      const c = CASES[i];
      let h = '<p class="eyebrow" style="margin:0 0 6px">Printout ' + (i + 1) + ' of ' + CASES.length + ' · ' + c.name + '</p><p style="margin:0 0 10px">' + c.what + '</p>' +
        '<div class="table-scroll"><table class="data tight"><thead><tr><th>Variable</th><th class="r">Coef.</th><th class="r">Std. err.</th><th class="r">t</th></tr></thead><tbody>' +
        c.coefs.map(r => '<tr><td data-l="Variable">' + r[0] + '</td><td class="r" data-l="Coefficient">' + fmt(r[1]) + '</td><td class="r" data-l="Std. error">' + fmt(r[2]) + '</td><td class="r" data-l="t-stat">' + (r[1] / r[2]).toFixed(2).replace('-', '−') + '</td></tr>').join('') +
        '</tbody></table></div>' +
        '<p class="small" style="margin:8px 0">n = ' + c.n + ' · R² = ' + c.r2.toFixed(2) + ' · F = ' + c.F + '</p>' +
        '<div class="table-scroll"><table class="data tight"><tbody>' + c.tests.map(t => '<tr><td data-l="Test">' + t[0] + '</td><td class="r" data-l="Result">' + t[1] + '</td></tr>').join('') + '</tbody></table></div>' +
        '<div style="margin:12px 0;max-width:560px">' + plot(c.plot, c.axis, i) + '</div>';
      if (stage === 'prob') {
        h += '<p class="small muted" style="margin:0 0 6px">What is the problem?</p><div class="btn-row" style="gap:6px">' + Object.keys(PROBS).map(k => '<button type="button" class="btn small" data-p="' + k + '">' + PROBS[k] + '</button>').join('') + '</div>';
      } else if (stage === 'fix') {
        h += '<div class="callout ok" style="margin-bottom:10px"><strong>' + PROBS[c.a] + '.</strong> ' + c.clue + '</div><p class="small muted" style="margin:0 0 6px">What would you do about it?</p><div style="display:grid;gap:6px">' + Object.keys(FIXES).map(k => '<button type="button" class="btn small" style="justify-content:flex-start;text-align:left" data-x="' + k + '">' + FIXES[k] + '</button>').join('') + '</div>';
      } else {
        h += '<div class="callout ok" style="margin-bottom:10px"><strong>' + FIXES[c.a] + '.</strong> ' + c.effect + '</div><button class="btn primary" id="rgNext">' + (i + 1 < CASES.length ? 'Next printout' : 'See how you did') + '</button>';
      }
      if (msg) h += '<p class="small" role="status" style="margin:10px 0 0;color:#7d2a22">' + msg + '</p>';
      body.innerHTML = h;
      body.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => {
        const k = b.dataset.p;
        if (k === c.a) { if (tries === 0) score++; stage = 'fix'; draw(); return; }
        tries++;
        draw(hintFor(c, k));
      }));
      body.querySelectorAll('[data-x]').forEach(b => b.addEventListener('click', () => {
        if (b.dataset.x === c.a) { stage = 'done'; draw(); return; }
        draw(c.a === 'none' ? 'Nothing here needs fixing. Changing a sound model only adds noise.' : 'That fix is for a different problem. ' + FIXES[c.a].replace(/^Use /, 'This one needs ').replace(/^Drop/, 'This one needs you to drop').replace(/^Add/, 'This one needs you to add') + '.');
      }));
      const nx = body.querySelector('#rgNext');
      if (nx) nx.addEventListener('click', () => { i++; tries = 0; stage = 'prob'; draw(); });
    }
    function hintFor(c, k) {
      const look = { het: 'Look at the Breusch-Pagan result and whether the residuals spread out.', ser: 'Look at the Breusch-Godfrey result and whether the residuals run in streaks over time.', mc: 'Compare the F-test with the t-stats, and check the VIFs.', form: 'Look at the shape of the residuals: a curve means a straight line is the wrong model.', none: 'Every check passes here: the residuals have no shape, the tests do not reject and the VIFs are low.' };
      return 'Not this one. ' + (k === 'none' ? 'One of the checks does flag a problem. ' : '') + look[c.a];
    }
    draw();
  }
})();
