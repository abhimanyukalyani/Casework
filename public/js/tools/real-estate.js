/* Topic: Real estate and REIT valuation (Level II). Plan path: worked case, then item set.
   One warehouse valued by direct capitalisation, then a REIT's net asset value and funds from operations. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const W = { rent: 9.0, vacancy: 0.05, opex: 2.55, cap: 0.075 };
  const R = { noi: 50, cap: 0.075, cash: 20, debt: 250, shares: 20, ni: 30, dep: 18, gain: 3, capex: 5 };
  function warehouse(w) { const egi = w.rent * (1 - w.vacancy), noi = egi - w.opex; return { egi, noi, value: noi / w.cap }; }
  function reit(r) {
    const prop = r.noi / r.cap, nav = prop + r.cash - r.debt, ffo = r.ni + r.dep - r.gain;
    return { prop, nav, navps: nav / r.shares, ffo, ffops: ffo / r.shares, affops: (ffo - r.capex) / r.shares };
  }
  window.RE = { W, R, warehouse, reit };
  const w0 = warehouse(W), r0 = reit(R);

  C['l2-real-estate'] = {
    titles: { case: 'Value a warehouse, then a REIT', practice: 'Item set: Deccan Logistics REIT' },
    case: [el => window.StepCase(el,
      '<p style="margin-top:0">Hampi Logistics Park is a warehouse let to several tenants. Figures are in crore rupees a year. Full rent would be 9.0, but about 5% of the space is usually empty. Operating costs (maintenance, insurance, property tax) are 2.55. Similar warehouses have recently sold at a cap rate of 7.5%: buyers paid about 13.3 times their net operating income.</p>' +
      '<p>Deccan Logistics REIT owns many such warehouses. Next year’s net operating income is 50 and the same 7.5% cap rate applies. The REIT holds cash of 20, owes debt of 250 and has 20 crore units. Its net income was 30, after depreciation of 18 and including a gain of 3 on a property it sold.</p>',
      [
        { ask: 'The warehouse’s effective gross income, after vacancy?', ans: w0.egi, tol: 0.006, dp: 2,
          wrong: [{ v: 9, msg: 'Take off the 5% of rent lost to empty space: 9.0 × 0.95.' }],
          hint: 'Potential rent × (1 − vacancy rate).', show: '9.0 × 0.95' },
        { ask: 'Its net operating income?', ans: w0.noi, tol: 0.006, dp: 2,
          wrong: [{ v: 6.45, msg: 'Start from the rent actually collected, 8.55, not the full 9.0.' }],
          hint: 'Effective gross income − operating costs. Interest and depreciation are not operating costs here.', show: '8.55 − 2.55' },
        { ask: 'The warehouse’s value at a 7.5% cap rate?', ans: w0.value, tol: 0.06, dp: 2,
          wrong: [{ v: 45, tol: 0.06, msg: 'Divide by the cap rate; do not multiply. A cap rate is income ÷ value.' }, { v: 0.45, msg: 'Divide NOI by the cap rate as a decimal: 6.00 ÷ 0.075.' }],
          hint: 'Value = NOI ÷ cap rate.', show: '6.00 ÷ 0.075' },
        { ask: 'Deccan Logistics REIT’s net asset value per unit?', ans: r0.navps, tol: 0.006, dp: 2,
          wrong: [{ v: 34.33, tol: 0.006, msg: 'Subtract the 250 of debt: unitholders own what is left after lenders.' }, { v: 33.33, tol: 0.006, msg: 'That is property value per unit. Add cash and subtract debt first.' }, { v: 20.83, tol: 0.006, msg: 'Add the 20 of cash too.' }],
          hint: '(NOI ÷ cap rate + cash − debt) ÷ units.', show: '(50 ÷ 0.075 + 20 − 250) ÷ 20 = 436.67 ÷ 20' },
        { ask: 'Its funds from operations (FFO) per unit?', ans: r0.ffops, tol: 0.006, dp: 2,
          wrong: [{ v: 2.4, msg: 'Take out the 3 gain on the property sale: it is not recurring.' }, { v: 1.5, msg: 'That is net income per unit. Add back depreciation, which overstates the wear on buildings that often hold their value.' }],
          hint: 'FFO = net income + depreciation − gains on property sales.', show: '(30 + 18 − 3) ÷ 20' }
      ], mountAfter)],
    vignette:
      '<p style="margin-top:0"><strong>Deccan Logistics REIT</strong> expects net operating income of 50 crore rupees next year. Warehouses like its own sell at a 7.5% cap rate. It holds cash of 20, owes debt of 250 and has 20 crore units in issue.</p>' +
      '<p style="margin-bottom:0">Last year’s net income was 30, after depreciation of 18 and including a gain of 3 on a property sale. Recurring capital spending to keep its buildings lettable is 5 a year.</p>'
  };

  function mountAfter(end) {
    end.innerHTML = '<div style="margin-top:18px"><h3 style="margin:0 0 6px">Small cap rate moves, big value moves</h3>' +
      '<div class="tool-grid"><div class="fields"><div class="field"><label for="reC">Market cap rate <output id="reCO"></output></label><input type="range" id="reC" min="5.5" max="10" step="0.25" value="7.5"></div></div><div class="results" id="reRes"></div></div>' +
      '<p class="small" id="reNote" style="margin-top:8px"></p></div>';
    const q = s => end.querySelector(s);
    const draw = () => {
      const c = +q('#reC').value / 100, w = warehouse(Object.assign({}, W, { cap: c })), r = reit(Object.assign({}, R, { cap: c }));
      q('#reCO').textContent = (c * 100).toFixed(2) + '%';
      q('#reRes').innerHTML = '<div class="stat"><div class="k">Warehouse value</div><div class="v">' + w.value.toFixed(2) + '</div><div class="f">6.00 ÷ ' + c.toFixed(4) + '</div></div>' +
        '<div class="stat hl"><div class="k">REIT NAV per unit</div><div class="v">' + r.navps.toFixed(2) + '</div><div class="f">(' + r.prop.toFixed(1) + ' + 20 − 250) ÷ 20</div></div>';
      const ch = r.navps / r0.navps - 1;
      q('#reNote').textContent = Math.abs(ch) < 1e-9 ? 'Move the cap rate. Debt magnifies the effect on NAV, because lenders are owed the same 250 whatever the buildings are worth.' :
        'NAV per unit moves ' + (ch > 0 ? '+' : '−') + Math.abs(ch * 100).toFixed(1) + '% while the buildings move ' + (w.value / w0.value - 1 > 0 ? '+' : '−') + Math.abs((w.value / w0.value - 1) * 100).toFixed(1) + '%: debt magnifies the swing.';
    };
    q('#reC').addEventListener('input', draw); draw();
  }
})();
