/* Topic: Long-lived assets: capitalise vs expense, impairment (Level I). Plan path: case, then practice.
   A five-year timeline of one printing press, toggled between capitalised and expensed, then a worked
   impairment test on the capitalised press. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  function timeline(cost, life, cashBefore, mode) {
    const rows = [];
    for (let y = 1; y <= life; y++) {
      const cap = mode === 'cap', dep = cap ? cost / life : 0, exp = !cap && y === 1 ? cost : 0;
      rows.push({ y, profit: cashBefore - dep - exp, asset: cap ? cost - dep * y : 0, cfo: cashBefore - exp, cfi: cap && y === 1 ? -cost : 0 });
    }
    return rows;
  }
  const impairment = (carrying, fvlcts, viu) => Math.max(0, carrying - Math.max(fvlcts, viu));
  window.LLA = { timeline, impairment };
  const G = { cost: 500, life: 5, carrying2: 300, fv: 220, viu: 250 };
  G.loss = impairment(G.carrying2, G.fv, G.viu); G.dep3 = (G.carrying2 - G.loss) / 3;
  window.LLA.ganga = G;

  C['l1-long-lived-assets'] = {
    titles: { case: 'Ganga Printers buys a press', practice: 'Practice' },
    case: [mount, el => window.StepCase(el,
      '<p style="margin-top:18px">Now work the numbers, then test the press for impairment. Ganga capitalises the press (cost 500, five years, straight line, no salvage value). At the end of year 2, demand for printed brochures collapses. The press could be sold for 220 after selling costs, and the cash it will now earn is worth 250 today (its value in use). Ganga reports under IFRS.</p>',
      [
        { ask: 'Year 1 profit if the press is capitalised?', ans: 200, tol: 0.006, dp: 0,
          wrong: [{ v: -200, msg: 'That is the profit if the whole 500 is expensed in year 1. Capitalised, only one year of depreciation (100) is charged.' }],
          hint: '300 operating cash less one year of depreciation, 500 ÷ 5.', show: '300 − 100' },
        { ask: 'Carrying amount of the press at the end of year 2, before any impairment?', ans: G.carrying2, tol: 0.006, dp: 0,
          wrong: [{ v: 400, msg: 'That is after one year. Two years of depreciation have been charged by the end of year 2.' }],
          hint: 'Cost less two years of depreciation.', show: '500 − 2 × 100' },
        { ask: 'Recoverable amount under IFRS?', ans: Math.max(G.fv, G.viu), tol: 0.006, dp: 0,
          wrong: [{ v: 220, msg: 'IFRS uses the higher of the sale value (less costs) and value in use: Ganga would choose the better option.' }],
          hint: 'The higher of fair value less costs to sell (220) and value in use (250).', show: 'max(220, 250)' },
        { ask: 'Impairment loss in year 2?', ans: G.loss, tol: 0.006, dp: 0,
          wrong: [{ v: 80, msg: 'This writes the press down to its sale value of 220. IFRS writes it down to the recoverable amount, 250.' }, { v: 250, msg: 'That is the recoverable amount. The loss is the carrying amount less that: 300 − 250.' }],
          hint: 'Carrying amount less recoverable amount.', show: '300 − 250' },
        { ask: 'Depreciation in year 3, after the impairment?', ans: G.dep3, tol: 0.006, dp: 2,
          wrong: [{ v: 100, msg: 'Depreciation is recalculated on the written-down value of 250 over the three years left.' }],
          hint: 'New carrying amount spread over the remaining life.', show: '250 ÷ 3' }
      ], end => { end.innerHTML = '<p class="small" style="margin:0">The impairment cuts year 2 profit by 50 but lowers depreciation from 100 to 83.33 in each later year, so the total charged over five years is still the 500 the press cost. No cash moves: the impairment is a non-cash charge, added back in operating cash flow. Under US GAAP the test differs: the asset is impaired only if its undiscounted future cash flows fall below the carrying amount, and the loss is measured against fair value.</p>'; })]
  };

  const n0 = v => (v < 0 ? '−' : '') + Math.abs(Math.round(v));
  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">Ganga Printers buys a press for 500 (₹ lakh) that will last five years. Before counting the press, the business brings in 300 of operating cash a year. Should the 500 be <strong>capitalised</strong> (shown as an asset and depreciated) or <strong>expensed</strong> at once? Accounting standards decide that, but flip the switch to see what each choice would show. Tax is ignored.</p>' +
      '<div class="tool"><div class="tool-body"><div class="field"><span class="lbl">Treat the 500 as</span><div class="seg" role="group" aria-label="Treat the 500 as"><button type="button" data-c="cap" aria-pressed="true">Capitalised</button><button type="button" data-c="exp" aria-pressed="false">Expensed</button></div></div>' +
      '<p class="small" style="margin:12px 0 4px">Asset: the press on the balance sheet. Operating and investing: cash flows.</p><table class="data tight"><thead><tr><th>Year</th><th>Profit</th><th>Asset</th><th>Operating</th><th>Investing</th></tr></thead><tbody id="llRows"></tbody></table>' +
      '<p class="small" id="llNote" style="margin-top:12px"></p></div></div>';
    let mode = 'cap';
    const draw = () => {
      const R = timeline(500, 5, 300, mode), tot = k => R.reduce((s, r) => s + r[k], 0);
      el.querySelector('#llRows').innerHTML = R.map(r => '<tr><td>' + r.y + '</td><td>' + n0(r.profit) + '</td><td>' + n0(r.asset) + '</td><td>' + n0(r.cfo) + '</td><td>' + n0(r.cfi) + '</td></tr>').join('') +
        '<tr style="font-weight:700"><td>Total</td><td>' + n0(tot('profit')) + '</td><td></td><td>' + n0(tot('cfo')) + '</td><td>' + n0(tot('cfi')) + '</td></tr>';
      el.querySelector('#llNote').textContent = mode === 'cap'
        ? 'Capitalised: profit is smooth at 200 a year, the press sits on the balance sheet and shrinks by 100 a year, and the 500 shows up as investing cash, so operating cash looks strong at 300 every year.'
        : 'Expensed: year 1 shows a loss of 200, then profit jumps to 300 a year. Nothing goes on the balance sheet, and the 500 cuts operating cash in year 1. Total profit and total cash over five years are the same either way: only the timing and the labels change.';
    };
    el.querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', () => { mode = b.dataset.c; el.querySelectorAll('[data-c]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }));
    draw();
  }
})();
