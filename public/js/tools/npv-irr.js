/* Topic: Capital investment: NPV and IRR (Level I). Plan path: calculator, then case.
   A project screen with two projects and an NPV profile, so the candidate sees where IRR and NPV
   rankings cross, then a worked case where choosing by IRR costs value. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const npv = (r, cf) => cf.reduce((s, c, t) => s + c / Math.pow(1 + r, t), 0);
  function root(cf, lo, hi) { const s0 = Math.sign(npv(lo, cf)); if (s0 === Math.sign(npv(hi, cf))) return NaN; for (let k = 0; k < 200; k++) { const m = (lo + hi) / 2; if (Math.sign(npv(m, cf)) === s0) lo = m; else hi = m; } return (lo + hi) / 2; }
  const irr = cf => root(cf, -0.99, 1);
  function cross(a, b) { const n = Math.max(a.length, b.length), d = []; for (let i = 0; i < n; i++) d.push((a[i] || 0) - (b[i] || 0)); return root(d, 0, 1); }
  window.NPV = { npv, irr, cross };
  const X = [-400, 250, 250], Y = [-400, 0, 0, 580];
  const T = { X, Y, npvX: npv(0.08, X), irrX: irr(X), npvY: npv(0.08, Y), irrY: irr(Y), cross: cross(X, Y) };
  window.NPV.tunga = T;

  C['l1-npv-irr'] = {
    titles: { calculator: 'Screen two projects as the discount rate moves', case: 'Tunga Textiles picks a loom' },
    calculator: [mount],
    case: [el => window.StepCase(el,
      '<p style="margin-top:0">Tunga Textiles can buy one of two looms. Each costs ₹400 lakh, and the cost of capital is 8%. <strong>Loom X</strong> earns ₹250 lakh a year for two years. <strong>Loom Y</strong> earns nothing for two years while it is set up, then ₹580 lakh at the end of year 3. Tunga can only buy one.</p>',
      [
        { ask: 'NPV of Loom X, in ₹ lakh?', ans: T.npvX, tol: 0.006, dp: 2,
          wrong: [{ v: 100, msg: 'This adds the cash flows without discounting. Discount each year’s 250 at 8%.' }, { v: 62.96, tol: 0.006, msg: 'This discounts both years once, at 1.08. Year 2 is discounted twice: 1.08².' }],
          hint: '250 ÷ 1.08 + 250 ÷ 1.08² − 400.', show: '231.48 + 214.33 − 400' },
        { ask: 'IRR of Loom X, in percent?', unit: '%', ans: T.irrX * 100, tol: 0.006, dp: 2,
          wrong: [{ v: 25, tol: 0.006, msg: 'That is the total gain over cost, 100 ÷ 400. IRR is the rate that makes NPV zero.' }, { v: 12.5, tol: 0.006, msg: 'That is the average yearly gain, not the rate that makes NPV zero.' }],
          hint: 'Find the rate where 250 ÷ (1 + r) + 250 ÷ (1 + r)² = 400. On a calculator: CF0 −400, CF1 250, CF2 250, IRR.', show: 'NPV = 0 at r = 16.26%' },
        { ask: 'NPV of Loom Y, in ₹ lakh?', ans: T.npvY, tol: 0.006, dp: 2,
          wrong: [{ v: 137.04, tol: 0.006, msg: 'This discounts for one year only. The 580 arrives at the end of year 3: divide by 1.08³.' }, { v: 180, msg: 'This leaves out discounting altogether.' }],
          hint: '580 ÷ 1.08³ − 400.', show: '460.42 − 400' },
        { ask: 'IRR of Loom Y, in percent?', unit: '%', ans: T.irrY * 100, tol: 0.006, dp: 2,
          wrong: [{ v: 45, tol: 0.006, msg: 'That is the three-year gain, 580 ÷ 400 − 1. Spread it over three years: (580 ÷ 400)^(1/3) − 1.' }, { v: 15, tol: 0.006, msg: 'That divides the three-year gain by 3. Compounding means the yearly rate is lower: (1.45)^(1/3) − 1.' }],
          hint: 'A single cash flow: (580 ÷ 400)^(1/3) − 1.', show: '1.45^(1/3) − 1' },
        { ask: 'How much value, in ₹ lakh, would Tunga give up by choosing the loom with the higher IRR?', ans: T.npvY - T.npvX, tol: 0.006, dp: 2,
          wrong: [{ v: 3.07, tol: 0.006, msg: 'That is the gap between the IRRs in percentage points. Value is measured by NPV.' }],
          hint: 'X has the higher IRR, Y the higher NPV. The cost of choosing X is the NPV given up.', show: '60.423 − 45.816' }
      ], end => { end.innerHTML = '<p class="small" style="margin:0">Choose Loom Y. The rankings conflict because Y’s cash comes later, so its value is more sensitive to the discount rate. IRR also assumes each project’s cash can be reinvested at its own IRR, while NPV assumes the cost of capital, which is the more realistic assumption. Above a crossover rate of about ' + (T.cross * 100).toFixed(2) + '%, X would have the higher NPV too.</p>'; })]
  };

  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  const n2 = v => (v < -0.005 ? '−' : '') + Math.abs(v).toFixed(2);

  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">Two projects each cost 100. <strong>Project A</strong> pays back quickly: 60 a year for two years. <strong>Project B</strong> pays one lump of 140 at the end of year 3. NPV says how much value a project adds at your discount rate. IRR is the rate at which NPV falls to zero. Move the rate and watch where the two measures agree and where they don’t.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      rng('nvR', 'Discount rate', 0, 20, 0.5, 10) + rng('nvA', 'Project A: yearly cash flow (2 years)', 50, 70, 1, 60) + rng('nvB', 'Project B: lump at end of year 3', 110, 170, 5, 140) +
      '</div><div><div class="results" id="nvRes"></div></div></div><div style="margin:12px auto 0;max-width:520px" id="nvPlot"></div><p class="small" id="nvNote" style="margin-top:12px"></p></div></div>';
    const q = s => el.querySelector(s);
    const draw = () => {
      const r = +q('#nvR').value / 100, a = +q('#nvA').value, b = +q('#nvB').value, A = [-100, a, a], B = [-100, 0, 0, b];
      q('#nvRO').textContent = (r * 100).toFixed(1) + '%'; q('#nvAO').textContent = a; q('#nvBO').textContent = b;
      const nA = npv(r, A), nB = npv(r, B), iA = irr(A), iB = irr(B), cr = cross(A, B), hasCross = cr > 0.0001 && cr < 0.2;
      q('#nvRes').innerHTML = stat('Project A: NPV', n2(nA), 'IRR ' + (iA * 100).toFixed(2) + '%', nA >= nB) + stat('Project B: NPV', n2(nB), 'IRR ' + (iB * 100).toFixed(2) + '%', nB > nA);
      const W = 360, H = 220, L = 38, R = 14, T2 = 10, Bm = 42, xmax = 0.2, ymin = -30, ymax = Math.max(80, npv(0, B) + 5, npv(0, A) + 5);
      const px = x => L + x / xmax * (W - L - R), py = y => T2 + (1 - (y - ymin) / (ymax - ymin)) * (H - T2 - Bm);
      const line = cf => { const p = []; for (let i = 0; i <= 40; i++) { const x = i / 40 * xmax; p.push(px(x).toFixed(1) + ',' + py(Math.max(ymin, npv(x, cf))).toFixed(1)); } return p.join(' '); };
      let svg = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="NPV profiles of the two projects">';
      for (let y = -20; y <= ymax; y += 20) svg += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + py(y) + '" y2="' + py(y) + '" stroke="' + (y === 0 ? '#9aa6b2' : '#e3e9f0') + '"/><text x="4" y="' + (py(y) + 4) + '">' + (y < 0 ? '−' + -y : y) + '</text>';
      [0, 0.05, 0.10, 0.15, 0.20].forEach(x => { svg += '<text x="' + px(x) + '" y="' + (H - 26) + '" text-anchor="middle">' + Math.round(x * 100) + '%</text>'; });
      svg += '<text x="' + ((L + W - R) / 2) + '" y="' + (H - 6) + '" text-anchor="middle">discount rate</text>';
      svg += '<line x1="' + px(r) + '" x2="' + px(r) + '" y1="' + T2 + '" y2="' + (H - Bm) + '" stroke="#c7d3df" stroke-dasharray="3 3"/>';
      svg += '<polyline fill="none" stroke="#2a6096" stroke-width="2.5" points="' + line(A) + '"/><polyline fill="none" stroke="#b5473a" stroke-width="2.5" points="' + line(B) + '"/>';
      svg += '<text x="' + (px(0) + 4) + '" y="' + (py(npv(0, A)) - 6) + '" fill="#2a6096">A</text><text x="' + (px(0) + 4) + '" y="' + (py(npv(0, B)) - 6) + '" fill="#b5473a">B</text>';
      if (hasCross) svg += '<circle cx="' + px(cr).toFixed(1) + '" cy="' + py(npv(cr, A)).toFixed(1) + '" r="4" fill="#fff" stroke="#1f2b38" stroke-width="2"/>';
      q('#nvPlot').innerHTML = svg + '</svg><p class="small" style="margin:4px 0 0">Blue: Project A. Red: Project B. Each line crosses zero at that project’s IRR.' + (hasCross ? ' Open dot: the crossover rate, ' + (cr * 100).toFixed(2) + '%.' : '') + '</p>';
      const byNpv = nA >= nB ? 'A' : 'B', byIrr = iA >= iB ? 'A' : 'B';
      q('#nvNote').textContent = nA < 0 && nB < 0 ? 'At this rate both projects destroy value: reject both.' :
        byNpv === byIrr ? 'Both measures pick Project ' + byNpv + ' at ' + (r * 100).toFixed(1) + '%.' + (hasCross ? ' Move the rate across ' + (cr * 100).toFixed(2) + '% to see them disagree.' : '') :
        'The measures disagree: IRR prefers ' + byIrr + ', but NPV prefers ' + byNpv + ' at ' + (r * 100).toFixed(1) + '%. B’s cash comes later, so its value falls faster as the rate rises. When projects exclude each other, follow NPV: it measures the value added at your actual cost of capital.';
    };
    ['nvR', 'nvA', 'nvB'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
  }
})();
