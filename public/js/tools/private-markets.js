/* Topics: private debt, buyouts, private fund structures and real assets (Level III, private markets pathway).
   Each registers its own content. All figures are worked by hand in tests/fi.test.mjs. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  const pc = v => (v * 100).toFixed(1).replace(/\.0$/, '') + '%';

  /* ---------- Private debt: absolute priority waterfall ---------- */
  function waterfall(value, claims) { let left = value; return claims.map(c => { const paid = Math.min(Math.max(left, 0), c); left -= paid; return { paid, rec: c ? paid / c : 0 }; }).concat([{ paid: Math.max(left, 0), rec: null }]); }
  /* ---------- Buyouts: equity value bridge ---------- */
  function buyout(o) { /* entryEbitda, entryMult, entryDebt, exitEbitda, exitMult, exitDebt, years */
    const entryEV = o.entryEbitda * o.entryMult, eq0 = entryEV - o.entryDebt, exitEV = o.exitEbitda * o.exitMult, eq1 = exitEV - o.exitDebt;
    return { entryEV, eq0, exitEV, eq1, moic: eq1 / eq0, irr: Math.pow(eq1 / eq0, 1 / o.years) - 1,
      growth: (o.exitEbitda - o.entryEbitda) * o.entryMult, multiple: (o.exitMult - o.entryMult) * o.exitEbitda, paydown: o.entryDebt - o.exitDebt };
  }
  /* ---------- Fund structures: multiples and IRR ---------- */
  const npv = (r, cf) => cf.reduce((s, c, t) => s + c / Math.pow(1 + r, t), 0);
  function irr(cf) { let lo = -0.99, hi = 2; const s0 = Math.sign(npv(lo, cf)); for (let k = 0; k < 200; k++) { const m = (lo + hi) / 2; if (Math.sign(npv(m, cf)) === s0) lo = m; else hi = m; } return (lo + hi) / 2; }
  /* ---------- Real assets: coverage and value ---------- */
  const dscr = (noi, ds) => noi / ds;
  window.PM = { waterfall, buyout, irr, npv, dscr };

  C['l3-private-debt'] = {
    titles: { builder: 'Pay the claims in order', practice: 'Practice' },
    builder: [el => {
      el.innerHTML = '<p style="margin-top:0">When a distressed company is sold or restructured, its value is paid out in order of priority: senior lenders first, then junior lenders, then shareholders. Each class gets nothing until the one above is paid in full. Special situations investors buy the class where the value is likely to run out, because that is where prices are lowest and the outcome is most sensitive to what the firm is worth.</p>' +
        '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' + rng('pdV', 'Value of the company', 0, 600, 10, 300) + rng('pdS', 'Senior secured claims', 0, 300, 10, 200) + rng('pdJ', 'Junior claims', 0, 300, 10, 200) +
        '</div><div><div class="results" id="pdRes"></div></div></div><div id="pdBar" style="margin-top:12px"></div><p class="small" id="pdNote" style="margin-top:12px"></p></div></div>';
      const q = s => el.querySelector(s);
      const draw = () => {
        const v = +q('#pdV').value, s = +q('#pdS').value, j = +q('#pdJ').value, W = waterfall(v, [s, j]);
        q('#pdVO').textContent = v; q('#pdSO').textContent = s; q('#pdJO').textContent = j;
        q('#pdRes').innerHTML = stat('Senior recovers', s ? pc(W[0].rec) : '–', W[0].paid + ' of ' + s) + stat('Junior recovers', j ? pc(W[1].rec) : '–', W[1].paid + ' of ' + j, true) + stat('Shareholders get', String(W[2].paid), 'whatever is left');
        const tot = Math.max(v, s + j, 1);
        q('#pdBar').innerHTML = '<div style="display:flex;height:26px;border-radius:6px;overflow:hidden;background:#eef2f6" role="img" aria-label="Value split between claims"><span style="width:' + (W[0].paid / tot * 100) + '%;background:#2a6096"></span><span style="width:' + (W[1].paid / tot * 100) + '%;background:#a9c6e3"></span><span style="width:' + (W[2].paid / tot * 100) + '%;background:#2f7d4f"></span></div><div class="legend"><span class="li"><span class="key" style="background:#2a6096"></span>Senior</span><span class="li"><span class="key" style="background:#a9c6e3"></span>Junior</span><span class="li"><span class="key" style="background:#2f7d4f"></span>Shareholders</span><span class="li"><span class="key" style="background:#eef2f6"></span>Unpaid claims</span></div>';
        q('#pdNote').textContent = v >= s + j ? 'The company is worth more than all its debt, so every lender is paid in full and shareholders keep the rest.' : v <= s ? 'The value runs out inside the senior class: juniors and shareholders get nothing, and the senior lenders become the new owners in effect.' : 'The value runs out inside the junior class. This is the “fulcrum” security: its recovery swings with every change in the company’s value, and in a restructuring its holders usually end up owning the company.';
      };
      ['pdV', 'pdS', 'pdJ'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
    }]
  };

  C['l3-buyouts'] = {
    titles: { builder: 'Build a buyout from entry to exit', written: 'Explain where the return came from' },
    builder: [el => {
      el.innerHTML = '<p style="margin-top:0">A private equity fund buys Konkan Packaging for 500 (₹ crore), 8 times its EBITDA of 62.5, paying 200 of equity and borrowing 300. Five years later it sells. The equity gain comes from three places: higher EBITDA, a higher exit multiple, and debt paid down from the company’s own cash.</p>' +
        '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' + rng('boE', 'EBITDA at exit', 50, 120, 2.5, 90) + rng('boM', 'Exit multiple of EBITDA', 6, 10, 0.5, 8) + rng('boD', 'Debt left at exit', 100, 300, 10, 200) +
        '</div><div><div class="results" id="boRes"></div></div></div><table class="data tight" style="margin-top:12px"><tbody id="boRows"></tbody></table></div></div>';
      const q = s => el.querySelector(s);
      const draw = () => {
        const o = { entryEbitda: 62.5, entryMult: 8, entryDebt: 300, exitEbitda: +q('#boE').value, exitMult: +q('#boM').value, exitDebt: +q('#boD').value, years: 5 }, B = buyout(o);
        q('#boEO').textContent = o.exitEbitda; q('#boMO').textContent = o.exitMult + '×'; q('#boDO').textContent = o.exitDebt;
        const ok = B.eq1 > 0;
        q('#boRes').innerHTML = stat('Equity at exit', B.eq1.toFixed(0), o.exitMult + ' × ' + o.exitEbitda + ' − ' + o.exitDebt + ' debt') + stat('Multiple of money', ok ? B.moic.toFixed(2) + '×' : 'wiped out', 'against 200 invested', true) + stat('IRR over 5 years', ok ? pc(B.irr) : '–', ok ? '(' + B.moic.toFixed(2) + ')^(1/5) − 1' : '');
        q('#boRows').innerHTML = '<tr><td>Equity invested</td><td style="text-align:right">200</td></tr><tr><td>EBITDA growth × entry multiple</td><td style="text-align:right">' + (B.growth >= 0 ? '+' : '−') + Math.abs(B.growth).toFixed(0) + '</td></tr><tr><td>Change in multiple × exit EBITDA</td><td style="text-align:right">' + (B.multiple >= 0 ? '+' : '−') + Math.abs(B.multiple).toFixed(0) + '</td></tr><tr><td>Debt paid down</td><td style="text-align:right">' + (B.paydown >= 0 ? '+' : '−') + Math.abs(B.paydown).toFixed(0) + '</td></tr><tr style="font-weight:700;background:var(--blue-50)"><td>Equity at exit</td><td style="text-align:right">' + B.eq1.toFixed(0) + '</td></tr>';
      };
      ['boE', 'boM', 'boD'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
    }],
    written: [el => window.Written(el, {
      prompt: 'With EBITDA rising to 90, an exit at 8 times and 200 of debt left, the fund turns 200 into 520. In 60 words or fewer, explain which source created most of the gain and name one risk to that source.',
      limit: 60,
      model: 'EBITDA growth created most of the gain: rising from 62.5 to 90 at 8 times added 220 of the 320 gain; debt paydown added 100 and the multiple added nothing. The main risk is that the growth does not happen, for example if margins or sales fall short, and with 300 of debt the equity would absorb any shortfall.',
      points: ['Identifies EBITDA growth as the largest source', 'Quantifies it (220 of 320) or compares it with debt paydown (100)', 'Notes the exit multiple added nothing', 'Names a specific risk to EBITDA growth', 'Links the risk to leverage magnifying losses for equity']
    })]
  };

  C['l3-private-structures'] = {
    titles: { builder: 'Follow a fund’s cash flows year by year', practice: 'Practice' },
    builder: [el => {
      el.innerHTML = '<p style="margin-top:0">An investor commits 100 to a private equity fund. The manager calls the money over the first three years (30, 40, 30) and pays it back as investments are sold. Early on, money goes out before any comes back, so the investor’s cumulative cash dips before it climbs: the J-curve. (Fees, left out here, deepen the dip.) Set how much the fund returns and how fast.</p>' +
        '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' + rng('psM', 'Total distributions as a multiple of paid-in capital', 0.8, 3, 0.1, 1.8) + rng('psY', 'First year of distributions', 3, 6, 1, 4) +
        '</div><div><div class="results" id="psRes"></div></div></div><div style="margin:12px auto 0;max-width:520px" id="psPlot"></div><p class="small" style="margin-top:10px">Distributions are spread evenly over four years. DPI (distributed to paid-in) counts only cash returned; TVPI (total value to paid-in) would also count the value still held.</p></div></div>';
      const q = s => el.querySelector(s);
      const draw = () => {
        const m = +q('#psM').value, y0 = +q('#psY').value, cf = new Array(11).fill(0);
        [30, 40, 30].forEach((c, i) => { cf[i] -= c; }); for (let k = 0; k < 4; k++) cf[y0 + k] += m * 100 / 4;
        q('#psMO').textContent = m.toFixed(1) + '×'; q('#psYO').textContent = 'Year ' + (y0 + 1);
        const r = irr(cf); let cum = 0; const cums = cf.map(c => (cum += c));
        q('#psRes').innerHTML = stat('DPI at the end', m.toFixed(2) + '×', (m * 100).toFixed(0) + ' ÷ 100 paid in', true) + stat('IRR', isFinite(r) && m > 0 ? pc(r) : '–', 'the rate that makes the cash flows worth zero') + stat('Deepest point', '−' + Math.abs(Math.min.apply(null, cums)).toFixed(0), 'cumulative cash, the bottom of the J');
        const W = 360, H = 180, L = 34, R = 10, T = 10, B = 30, lo = Math.min(-100, Math.min.apply(null, cums)) - 10, hi = Math.max(20, Math.max.apply(null, cums)) + 10;
        const px = i => L + i / 10 * (W - L - R), py = v => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);
        let svg = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Cumulative cash flow, the J-curve"><line x1="' + L + '" x2="' + (W - R) + '" y1="' + py(0) + '" y2="' + py(0) + '" stroke="#9aa6b2"/>';
        svg += '<text x="2" y="' + (py(0) + 4) + '">0</text><text x="2" y="' + (py(-100) + 4) + '">−100</text>';
        svg += '<polyline fill="none" stroke="#2a6096" stroke-width="2.5" points="' + cums.map((v, i) => px(i).toFixed(1) + ',' + py(v).toFixed(1)).join(' ') + '"/>';
        [0, 2, 4, 6, 8, 10].forEach(i => { svg += '<text x="' + px(i) + '" y="' + (H - 12) + '" text-anchor="middle">' + (i + 1) + '</text>'; });
        q('#psPlot').innerHTML = svg + '<text x="' + ((L + W - R) / 2) + '" y="' + (H - 1) + '" text-anchor="middle">year</text></svg>';
      };
      ['psM', 'psY'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
    }]
  };

  const RA = { noi: 1.2, ds: 1.0, cov: 1.25, cap: 0.08, loan: 10 };
  window.PM.ra = RA;
  C['l3-real-assets'] = {
    titles: { case: 'Test a warehouse loan’s coverage', practice: 'Practice' },
    case: [el => window.StepCase(el,
      '<p style="margin-top:0">An infrastructure fund owns a logistics warehouse near Chennai with net operating income of ₹1.2 crore a year. Its loan of ₹10 crore costs ₹1.0 crore a year in interest and repayments (debt service). The lender requires a debt service coverage ratio of at least 1.25. Similar warehouses sell at a cap rate of 8%.</p>',
      [
        { ask: 'Debt service coverage ratio?', ans: dscr(RA.noi, RA.ds), tol: 0.006, dp: 2, wrong: [{ v: 0.83, tol: 0.006, msg: 'This divides debt service by income. Coverage is income over debt service.' }],
          hint: 'Net operating income ÷ debt service.', show: '1.2 ÷ 1.0' },
        { ask: 'Largest debt service, in ₹ crore, that would still meet the 1.25 covenant?', ans: RA.noi / RA.cov, tol: 0.006, dp: 2, wrong: [{ v: 1.5, msg: 'This multiplies by 1.25. Divide income by the required coverage.' }],
          hint: 'Income ÷ required coverage.', show: '1.2 ÷ 1.25' },
        { ask: 'By what percentage could income fall before coverage drops to 1.0?', unit: '%', ans: (1 - RA.ds / RA.noi) * 100, tol: 0.06, dp: 1, wrong: [{ v: 20, tol: 0.06, msg: 'That is the fall measured against debt service. Measure the fall from today’s income of 1.2: 0.2 ÷ 1.2.' }],
          hint: 'Income can fall from 1.2 to 1.0.', show: '(1.2 − 1.0) ÷ 1.2' },
        { ask: 'Value of the warehouse at an 8% cap rate, in ₹ crore?', ans: RA.noi / RA.cap, tol: 0.006, dp: 2, wrong: [{ v: 9.6, msg: 'This multiplies by the cap rate. Value = income ÷ cap rate.' }],
          hint: 'Net operating income ÷ cap rate.', show: '1.2 ÷ 0.08' },
        { ask: 'Loan-to-value ratio, in percent?', unit: '%', ans: RA.loan / (RA.noi / RA.cap) * 100, tol: 0.06, dp: 1, wrong: [{ v: 150, tol: 0.06, msg: 'This is value over loan. Loan-to-value is the loan divided by the value.' }],
          hint: 'Loan ÷ value.', show: '10 ÷ 15' }
      ], end => { end.innerHTML = '<p class="small" style="margin:0">At 1.20 the loan already breaches the 1.25 covenant, so the lender can demand action, typically cash held back from distributions until coverage recovers. Income has room to fall 16.7% before it no longer covers the payments at all.</p>'; })]
  };
})();
