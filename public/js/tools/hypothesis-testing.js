/* Topic: Hypothesis testing (Level I). Plan path: calculator, then practice.
   Simulates thousands of fund managers so Type I and Type II errors happen in front of you.
   One-tailed z-test of H0: true monthly alpha = 0 against Ha: alpha > 0, with known monthly volatility. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  function N(x) { const t = 1 / (1 + 0.2316419 * Math.abs(x)), d = 0.3989422804014327 * Math.exp(-x * x / 2), p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return x >= 0 ? 1 - p : p; }
  const CRIT = { 0.01: 2.326, 0.05: 1.645, 0.10: 1.282 };
  const z = (mean, sd, n) => mean / (sd / Math.sqrt(n));
  const power = (alpha, sd, n, sig) => 1 - N(CRIT[sig] - alpha / (sd / Math.sqrt(n)));
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function simulate(alpha, sd, n, sig, managers, seed) {
    const r = rng(seed), gauss = () => { let u = 0, v = 0; while (u === 0) u = r(); v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
    const zs = []; let pass = 0;
    for (let m = 0; m < managers; m++) { let s = 0; for (let i = 0; i < n; i++) s += alpha + sd * gauss(); const zz = z(s / n, sd, n); zs.push(zz); if (zz > CRIT[sig]) pass++; }
    return { pass, rate: pass / managers, zs };
  }
  window.HYP = { N, CRIT, z, power, simulate };
  C['l1-hypothesis-testing'] = {
    titles: { calculator: 'Test 2,000 fund managers for skill', practice: 'Practice' },
    calculator: [mount]
  };
  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const rg = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  const pc = v => (v * 100).toFixed(1) + '%';

  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">You test whether a fund manager has skill. The null hypothesis says the manager’s true monthly alpha is zero; the alternative says it is positive. Each month’s return swings by 4% (the volatility). Below, 2,000 managers all share the true alpha you set, and each is tested on their own track record. With no skill, every manager who passes is a Type I error: luck mistaken for skill. With real skill, every manager who fails is a Type II error: skill that went unnoticed.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      rg('htA', 'True monthly alpha', 0, 1, 0.1, 0) + rg('htN', 'Months of track record', 12, 120, 12, 36) +
      '<div class="field"><span class="lbl">Significance level</span><div class="seg" role="group" aria-label="Significance level"><button type="button" data-s="0.01" aria-pressed="false">1%</button><button type="button" data-s="0.05" aria-pressed="true">5%</button><button type="button" data-s="0.10" aria-pressed="false">10%</button></div></div>' +
      '<div class="btn-row" style="margin-top:6px"><button type="button" class="btn small" id="htRun">Run the 2,000 managers again</button></div>' +
      '</div><div><div class="results" id="htRes"></div></div></div><div style="margin:12px auto 0;max-width:520px" id="htPlot"></div><p class="small" id="htNote" style="margin-top:12px"></p></div></div>';
    const q = s => el.querySelector(s);
    let sig = 0.05, seed = 2;
    const draw = () => {
      const a = +q('#htA').value / 100, n = +q('#htN').value, cr = CRIT[sig];
      q('#htAO').textContent = (a * 100).toFixed(1) + '%'; q('#htNO').textContent = n;
      const S = simulate(a, 0.04, n, sig, 2000, seed + n * 31 + Math.round(a * 1000) * 7);
      const theory = a === 0 ? sig : power(a, 0.04, n, sig);
      q('#htRes').innerHTML = a === 0
        ? stat('Managers who pass', S.pass.toLocaleString('en-IN') + ' of 2,000', 'all of them Type I errors', true) + stat('Type I error rate', pc(S.rate), 'expected: the significance level, ' + pc(sig))
        : stat('Managers who pass', S.pass.toLocaleString('en-IN') + ' of 2,000', 'correctly spotted: the power of the test, ' + pc(S.rate), true) + stat('Type II error rate', pc(1 - S.rate), 'expected ' + pc(1 - theory) + ' from the formula');
      const W = 360, H = 170, L = 10, R = 10, B = 30, lo = -4, hi = 8, bins = 48, w = (hi - lo) / bins, cnt = new Array(bins).fill(0);
      S.zs.forEach(v => { const k = Math.floor((v - lo) / w); if (k >= 0 && k < bins) cnt[k]++; });
      const mx = Math.max.apply(null, cnt) || 1, sx = v => L + (v - lo) / (hi - lo) * (W - L - R), bw = (W - L - R) / bins;
      let svg = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Spread of the 2,000 test statistics">';
      cnt.forEach((c, k) => { const x0 = lo + k * w, h = c / mx * (H - B - 20); svg += '<rect x="' + sx(x0).toFixed(1) + '" y="' + (H - B - h).toFixed(1) + '" width="' + (bw - 1).toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + (x0 + w / 2 > cr ? '#b5473a' : '#a9c6e3') + '"/>'; });
      svg += '<line x1="' + sx(cr) + '" x2="' + sx(cr) + '" y1="8" y2="' + (H - B) + '" stroke="#1f2b38" stroke-width="2" stroke-dasharray="4 3"/><text x="' + (sx(cr) + 4) + '" y="16">critical value ' + cr.toFixed(3) + '</text>';
      [-4, -2, 0, 2, 4, 6, 8].forEach(v => { svg += '<text x="' + sx(v) + '" y="' + (H - 12) + '" text-anchor="middle">' + (v < 0 ? '−' + -v : v) + '</text>'; });
      q('#htPlot').innerHTML = svg + '</svg><p class="small" style="margin:4px 0 0">Each bar counts managers by their z-statistic, the average alpha divided by its standard error (4% ÷ √months). Red bars pass the test.</p>';
      q('#htNote').textContent = a === 0
        ? 'None of these managers has any skill, yet about ' + pc(sig) + ' of them pass, every time you run it. That is what the significance level means. Pick the best-looking manager from a big field and you will usually find luck. Lowering the level to 1% cuts the false passes but, once there is real skill, lets more of it slip through.'
        : 'Each of these managers really adds ' + (a * 100).toFixed(1) + '% a month, but with only ' + n + ' months of noisy returns, ' + pc(1 - S.rate) + ' of them fail the test. A longer track record shrinks the standard error and raises the power; a stricter significance level lowers it.';
    };
    el.querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => { sig = +b.dataset.s; el.querySelectorAll('[data-s]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }));
    q('#htRun').addEventListener('click', () => { seed += 101; draw(); });
    ['htA', 'htN'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
  }
})();
