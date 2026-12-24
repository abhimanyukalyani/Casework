/* Topic: Free cash flow valuation, FCFF and FCFE (Level II). Plan path: story, worked case, item set.
   Story: a bakery's cash, line by line. Case: Deccan Foods, built step by step, then the terminal-value lesson. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  /* Deccan Foods, per share. FCFE0 is the cash flow for the year just ended. */
  const D = { ni: 10, dep: 3, int: 2, tax: 0.25, fc: 4.5, wc: 1, nb: 0.5, g1: 0.15, n: 4, g2: 0.05, r: 0.11 };
  function value(fcfe0, g1, n, g2, r) {
    let f = fcfe0, pv1 = 0;
    const flows = [];
    for (let t = 1; t <= n; t++) { f *= 1 + g1; flows.push(f); pv1 += f / Math.pow(1 + r, t); }
    const tv = f * (1 + g2) / (r - g2), pvTv = tv / Math.pow(1 + r, n);
    return { flows, pv1, tv, pvTv, v: pv1 + pvTv, share: pvTv / (pv1 + pvTv) };
  }
  const fcff = D.ni + D.dep + D.int * (1 - D.tax) - D.fc - D.wc, fcfe = fcff - D.int * (1 - D.tax) + D.nb;
  window.FCF = { D, value, fcff, fcfe };
  const base = value(fcfe, D.g1, D.n, D.g2, D.r);

  const row = (a, b, c, strong) => '<div class="tally-row' + (strong ? ' total' : '') + '"><span>' + a + '</span><span class="tnum">' + b + '</span><small>' + c + '</small></div>';
  C['l2-fcff-fcfe'] = {
    titles: { story: 'The bakery’s spare cash', case: 'Value Deccan Foods one step at a time', practice: 'Item set: Deccan Foods' },
    story: ['<div class="story"><p style="margin-top:0">Meera runs a bakery. Last year it made a profit of 6 lakh rupees. All amounts below are in lakh. Her bank asks a simple question: how much cash could the bakery hand back to the people who fund it, and still keep running and growing? Profit is not the answer. Free cash flow is.</p>' +
      '<div class="tally" aria-label="Free cash flow to the firm, in lakh rupees">' +
      row('Profit', '6.00', 'What the accounts say she earned') +
      row('Add back depreciation', '+2.00', 'The oven wore out on paper, but no cash left the till for it this year') +
      row('Add back interest, after tax', '+0.75', 'Interest of 1.00 went to the bank, a funder. It saved 25% tax, so add back 1.00 × 0.75') +
      row('Less the new oven', '−3.00', 'Cash spent to keep baking and to grow') +
      row('Less extra flour and café credit', '−0.50', 'Cash tied up in stock and in tabs customers have not paid yet') +
      row('Free cash flow to the firm', '5.25', 'Cash for everyone who funds the bakery: the bank and Meera', true) +
      '</div>' +
      '<p>Now look from Meera’s side alone. The bank has to be paid first, so take its after-tax interest back out (−0.75). This year the bank also lent her an extra 1.00, which she can keep (+1.00).</p>' +
      '<div class="tally">' + row('Free cash flow to equity', '5.50', '5.25 − 0.75 + 1.00: what Meera could take out', true) + '</div>' +
      '<p>That is the whole idea. FCFF values the whole bakery, so you discount it at the cost of all its funding (the WACC) and subtract the debt. FCFE values Meera’s share directly, so you discount it at her required return. Both should land on the same answer when the inputs agree.</p>' +
      '<p class="small muted" style="margin-bottom:0">The usual slips are all in this table: forgetting the tax on interest, adding working capital instead of subtracting it, and leaving borrowing out of FCFE.</p></div>'],
    case: [el => window.StepCase(el,
      '<p style="margin-top:0">Deccan Foods, per share, for the year just ended: net income 10.00, depreciation 3.00, interest expense 2.00, tax rate 25%, fixed capital investment 4.50, working capital investment 1.00, net borrowing 0.50. FCFE is expected to grow 15% a year for 4 years, then 5% a year for ever. Shareholders require 11%.</p>',
      [
        { ask: 'Free cash flow to the firm (FCFF) per share?', ans: fcff, tol: 0.006, dp: 2, ph: 'e.g. 8.25',
          wrong: [{ v: 9.5, msg: 'Close. Interest goes back in after tax: 2.00 × (1 − 0.25) = 1.50, not 2.00.' }, { v: 11, msg: 'Working capital investment uses cash, so subtract it.' }, { v: 7.5, msg: 'That is FCFF without adding back interest. FCFF is cash for lenders too, so add back 1.50.' }],
          hint: 'FCFF = net income + depreciation + interest × (1 − tax) − fixed capital − working capital.',
          show: '10.00 + 3.00 + 2.00 × 0.75 − 4.50 − 1.00' },
        { ask: 'Free cash flow to equity (FCFE) per share for the year just ended?', ans: fcfe, tol: 0.006, dp: 2,
          wrong: [{ v: 9.5, msg: 'Lenders are paid before shareholders, so take the after-tax interest of 1.50 out of FCFF.' }, { v: 7.5, msg: 'Add the net borrowing of 0.50: new debt is cash shareholders can use.' }, { v: 8.5, msg: 'Net borrowing adds to FCFE, and only after-tax interest of 1.50 comes out.' }],
          hint: 'FCFE = FCFF − interest × (1 − tax) + net borrowing.', show: '9.00 − 1.50 + 0.50' },
        { ask: 'FCFE in year 4, after four years of 15% growth?', ans: base.flows[3], tol: 0.006, dp: 2,
          wrong: [{ v: 12.8, msg: 'That adds 15% of 8.00 four times. Growth compounds: 8.00 × 1.15⁴.' }, { v: 12.17, msg: 'That is year 3. One more year of growth.' }],
          hint: 'Grow 8.00 by 15% four times.', show: '8.00 × 1.15⁴ = 13.99' },
        { ask: 'Terminal value at the end of year 4?', ans: base.tv, tol: 0.06, dp: 2,
          wrong: [{ v: 233.2, tol: 0.06, msg: 'The Gordon model needs next year’s cash flow. Grow year 4’s FCFE by 5% first.' }, { v: 268.18, tol: 0.06, msg: 'After year 4 growth drops to 5%, so year 5 is 13.99 × 1.05, not × 1.15.' }],
          hint: 'Terminal value = FCFE in year 5 ÷ (r − g), and year 5 is year 4 × 1.05.', show: '13.99 × 1.05 ÷ (0.11 − 0.05)' },
        { ask: 'Value per share today?', ans: base.v, tol: 0.06, dp: 2,
          wrong: [{ v: 180.3, tol: 0.06, msg: 'The terminal value sits at the end of year 4, so discount it 4 years, not 5.' }, { v: 279.85, tol: 0.06, msg: 'The terminal value is a year-4 amount. Discount it to today before you add.' }, { v: 161.3, tol: 0.06, msg: 'That is the terminal value alone. Add the present value of the first four years’ FCFE.' }],
          hint: 'Discount each of years 1 to 4 and the terminal value at 11%, then add.', show: '34.99 from years 1 to 4, plus 244.86 ÷ 1.11⁴ = 161.30' }
      ], mountAfter)],
    vignette:
      '<p style="margin-top:0">An analyst is valuing <strong>Deccan Foods</strong>. Per share, for the year just ended: net income 10.00, depreciation 3.00, interest expense 2.00, fixed capital investment 4.50, working capital investment 1.00 and net borrowing 0.50. The tax rate is 25%.</p>' +
      '<p style="margin-bottom:0">She expects FCFE to grow 15% a year for four years and 5% a year after that. Shareholders require 11%.</p>'
  };

  function mountAfter(end) {
    end.innerHTML = '<div style="margin-top:18px"><h3 style="margin:0 0 6px">Where the 196.29 comes from</h3>' +
      '<div class="splitbar" role="img" aria-label="Years 1 to 4: 18 percent. Terminal value: 82 percent."><span class="a" style="width:' + (100 - base.share * 100).toFixed(1) + '%">' + Math.round(100 - base.share * 100) + '%</span><span class="b" style="flex:1">' + Math.round(base.share * 100) + '%</span></div>' +
      '<p class="small legend" style="margin:6px 0 0"><span class="li"><span class="key a"></span>Years 1 to 4: 34.99</span><span class="li"><span class="key b"></span>Terminal value: 161.30</span></p>' +
      '<p class="small" style="margin:8px 0 14px">About four-fifths of the value rests on one number: the growth rate after year 4, set against the required return. Move them and watch.</p>' +
      '<div class="tool-grid"><div class="fields">' +
      '<div class="field"><label for="fvR">Required return <output id="fvRO"></output></label><input type="range" id="fvR" min="8" max="14" step="0.5" value="11"></div>' +
      '<div class="field"><label for="fvG">Growth after year 4 <output id="fvGO"></output></label><input type="range" id="fvG" min="2" max="7" step="0.5" value="5"></div>' +
      '</div><div class="results" id="fvRes"></div></div></div>';
    const q = s => end.querySelector(s);
    const draw = () => {
      const r = +q('#fvR').value / 100, g = +q('#fvG').value / 100;
      q('#fvRO').textContent = (r * 100).toFixed(1) + '%'; q('#fvGO').textContent = (g * 100).toFixed(1) + '%';
      const v = value(fcfe, D.g1, D.n, g, r), ch = v.v / base.v - 1;
      q('#fvRes').innerHTML = '<div class="stat hl"><div class="k">Value per share</div><div class="v">' + v.v.toFixed(2) + '</div><div class="f">' + (Math.abs(ch) < 0.00005 ? 'the case' : (ch > 0 ? '+' : '−') + Math.abs(ch * 100).toFixed(1) + '% against the case') + '</div></div>' +
        '<div class="stat"><div class="k">From the terminal value</div><div class="v">' + Math.round(v.share * 100) + '%</div><div class="f">PV ' + v.pvTv.toFixed(2) + ' of ' + v.v.toFixed(2) + '</div></div>';
    };
    q('#fvR').addEventListener('input', draw); q('#fvG').addEventListener('input', draw);
    draw();
  }
})();
