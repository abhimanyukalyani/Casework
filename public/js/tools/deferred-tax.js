/* Topic: Income taxes: deferred tax (Level I). Plan path: builder, then case.
   A book-versus-tax ledger for one machine that builds the deferred tax balance year by year,
   then a worked case. For an asset: carrying amount above tax base means a liability. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  function ledger(cost, book, tax, rate, profitBeforeDep) {
    let ca = cost, tb = cost, prev = 0;
    return book.map((b, i) => {
      ca -= b; tb -= tax[i];
      const diff = ca - tb, dt = diff * rate, change = dt - prev;
      const payable = (profitBeforeDep - tax[i]) * rate, expense = payable + change;
      prev = dt;
      return { year: i + 1, ca, tb, diff, dt, change, payable, expense };
    });
  }
  window.DTX = { ledger };
  const P = ledger(800, [200, 200, 200, 200], [400, 200, 200, 0], 0.3, 1200);
  window.DTX.pamba = P;
  const PATTERNS = { fast: [150, 150, 0], same: [100, 100, 100], slow: [50, 100, 150] };

  C['l1-deferred-tax'] = {
    titles: { builder: 'Keep two ledgers for one machine', case: 'Pamba Logistics buys a truck' },
    builder: [mount],
    case: [el => window.StepCase(el,
      '<p style="margin-top:0">Pamba Logistics buys a truck for 800 (₹ lakh). In its accounts it depreciates the truck by 200 a year over four years. The tax rules allow 400 in year 1, then 200, 200 and nothing. The tax rate is 30%. Profit before tax in the accounts for year 1 is 1,000, after the book depreciation of 200.</p>',
      [
        { ask: 'Carrying amount of the truck in the accounts at the end of year 1?', ans: P[0].ca, tol: 0.006, dp: 0,
          wrong: [{ v: 400, msg: 'That is the tax base, after the tax depreciation of 400. The accounts take off 200.' }],
          hint: 'Cost less book depreciation.', show: '800 − 200' },
        { ask: 'Tax base of the truck at the end of year 1?', ans: P[0].tb, tol: 0.006, dp: 0,
          wrong: [{ v: 600, msg: 'That is the carrying amount. The tax base uses the tax depreciation of 400.' }],
          hint: 'Cost less tax depreciation.', show: '800 − 400' },
        { ask: 'Deferred tax balance at the end of year 1 (a liability, as a positive number)?', ans: P[0].dt, tol: 0.006, dp: 0,
          wrong: [{ v: 200, msg: 'That is the temporary difference itself. Multiply by the 30% tax rate.' }, { v: 120, tol: 0.006, msg: 'That uses the tax base. The difference is carrying amount minus tax base: 600 − 400 = 200.' }],
          hint: '(Carrying amount − tax base) × tax rate. The asset is worth more in the accounts than for tax, so tax is owed later: a liability.', show: '(600 − 400) × 0.30' },
        { ask: 'Income tax payable to the government for year 1?', ans: P[0].payable, tol: 0.006, dp: 0,
          wrong: [{ v: 300, msg: 'That is 30% of accounting profit. Tax payable uses taxable profit, after the tax depreciation of 400.' }],
          hint: 'Taxable profit = 1,000 + book depreciation 200 − tax depreciation 400 = 800.', show: '800 × 0.30' },
        { ask: 'Income tax expense in the income statement for year 1?', ans: P[0].expense, tol: 0.006, dp: 0,
          wrong: [{ v: 180, msg: 'The new deferred tax liability adds to the expense; it does not reduce it.' }, { v: 240, msg: 'This is only the tax payable. Add the increase in the deferred tax liability, 60.' }],
          hint: 'Tax expense = tax payable + increase in the deferred tax liability.', show: '240 + 60' }
      ], end => { end.innerHTML = '<p class="small" style="margin:0">Tax expense of 300 is exactly 30% of the accounting profit of 1,000, which is the point: deferred tax lines up the expense with the profit in the accounts. The liability stays at 60 through years 2 and 3, then unwinds to zero in year 4, when the books take 200 of depreciation and the tax rules take none.</p>'; })]
  };

  const n1 = v => (v < -0.05 ? '−' : '') + Math.abs(v).toFixed(1).replace(/\.0$/, '');
  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">A firm buys a machine for 300 and depreciates it by 100 a year in its accounts. The tax rules may allow a different pattern. Each year, compare the machine’s <strong>carrying amount</strong> in the accounts with its <strong>tax base</strong>. For an asset, if the carrying amount is higher, the firm has had its tax deductions early and owes tax later: a deferred tax <strong>liability</strong>. If it is lower, the firm has paid tax early: a deferred tax <strong>asset</strong>. Profit before depreciation is 500 a year.</p>' +
      '<div class="tool"><div class="tool-body"><div class="field"><span class="lbl">Tax depreciation pattern</span><div class="seg" role="group" aria-label="Tax depreciation pattern">' +
      '<button type="button" data-t="fast" aria-pressed="true">Faster: 150, 150, 0</button><button type="button" data-t="same" aria-pressed="false">Same: 100 a year</button><button type="button" data-t="slow" aria-pressed="false">Slower: 50, 100, 150</button></div></div>' +
      '<div class="field" style="max-width:360px;margin-top:14px"><label for="dtR">Tax rate <output id="dtRO"></output></label><input type="range" id="dtR" min="10" max="40" step="5" value="25"></div>' +
      '<table class="data tight" style="margin-top:12px"><thead><tr><th>Year</th><th>Carrying amount</th><th>Tax base</th><th>Deferred tax</th><th>Tax expense</th></tr></thead><tbody id="dtRows"></tbody></table>' +
      '<p class="small" id="dtNote" style="margin-top:12px"></p></div></div>';
    const q = s => el.querySelector(s);
    let pat = 'fast';
    const draw = () => {
      const rate = +q('#dtR').value / 100; q('#dtRO').textContent = Math.round(rate * 100) + '%';
      const L = ledger(300, [100, 100, 100], PATTERNS[pat], rate, 500);
      q('#dtRows').innerHTML = L.map(r => '<tr><td>' + r.year + '</td><td>' + n1(r.ca) + '</td><td>' + n1(r.tb) + '</td><td>' + (Math.abs(r.dt) < 0.05 ? '0' : n1(Math.abs(r.dt)) + (r.dt > 0 ? ' liability' : ' asset')) + '</td><td>' + n1(r.payable) + (Math.abs(r.change) < 0.05 ? '' : (r.change > 0 ? ' + ' : ' − ') + n1(Math.abs(r.change))) + ' = ' + n1(r.expense) + '</td></tr>').join('');
      const y1 = L[0];
      q('#dtNote').textContent = pat === 'same' ? 'With the same pattern in the books and for tax, the two values match every year: no deferred tax.' :
        'Year 1: carrying amount ' + n1(y1.ca) + ' against a tax base of ' + n1(y1.tb) + '. The difference of ' + n1(Math.abs(y1.diff)) + ' × ' + Math.round(rate * 100) + '% gives a deferred tax ' + (y1.dt > 0 ? 'liability' : 'asset') + ' of ' + n1(Math.abs(y1.dt)) + '. Tax expense is tax payable ' + (y1.change > 0 ? 'plus' : 'less') + ' the change in deferred tax, so it stays at ' + n1(y1.expense) + ', ' + Math.round(rate * 100) + '% of the 400 profit in the accounts, every year. By year 3 the difference has reversed to zero.';
    };
    el.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => { pat = b.dataset.t; el.querySelectorAll('[data-t]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }));
    q('#dtR').addEventListener('input', draw); draw();
  }
})();
