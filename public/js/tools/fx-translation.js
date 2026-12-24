/* Topic: Multinational operations, currency translation (Level II). Plan path: calculator, then item set.
   One euro subsidiary, one year, two methods. Move the closing rate and see where the currency effect lands. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  /* Lisbon Tiles, in euros. Formed at the start of the year at the historical rate H (USD per EUR). */
  const S = { H: 1.20, open: { cash: 50, ppe: 450, debt: 300, cap: 200 }, sales: 500, cashExp: 340, dep: 45 };
  S.ni = S.sales - S.cashExp - S.dep;
  S.end = { cash: S.open.cash + S.sales - S.cashExp, ppe: S.open.ppe - S.dep, debt: S.open.debt, cap: S.open.cap, re: S.ni };
  /* The average rate is taken as the midpoint, as if the euro moved steadily through the year */
  function translate(Cl) {
    const A = (S.H + Cl) / 2, e = S.end;
    const cur = { A, sales: S.sales * A, cashExp: S.cashExp * A, dep: S.dep * A, ni: S.ni * A, cash: e.cash * Cl, ppe: e.ppe * Cl, debt: e.debt * Cl, cap: e.cap * S.H };
    cur.re = cur.ni; cur.cta = cur.cash + cur.ppe - cur.debt - cur.cap - cur.re;
    const tmp = { A, sales: S.sales * A, cashExp: S.cashExp * A, dep: S.dep * S.H, cash: e.cash * Cl, ppe: e.ppe * S.H, debt: e.debt * Cl, cap: e.cap * S.H };
    tmp.pre = tmp.sales - tmp.cashExp - tmp.dep; tmp.re = tmp.cash + tmp.ppe - tmp.debt - tmp.cap; tmp.gain = tmp.re - tmp.pre; tmp.ni = tmp.re;
    return { cur, tmp };
  }
  window.FXT = { S, translate };

  C['l2-fx-translation'] = {
    titles: { calculator: 'Translate one subsidiary two ways', practice: 'Item set: Lisbon Tiles' },
    calculator: [mount],
    vignette:
      '<p style="margin-top:0">A US company set up <strong>Lisbon Tiles</strong> in Portugal at the start of the year, when the rate was 1.20 dollars per euro. Lisbon started with cash of €50 and a factory of €450, funded by €300 of debt and €200 of capital.</p>' +
      '<p style="margin-bottom:0">During the year it had cash sales of €500 and cash expenses of €340, and depreciated the factory by €45, so it earned €115. It paid no dividend. By the year end the euro had weakened to 1.08 dollars, and the average rate for the year was 1.14.</p>'
  };

  function mount(el) {
    const st = { m: 'cur', Cl: 1.08 };
    el.innerHTML = '<p style="margin-top:0">Lisbon Tiles is a euro subsidiary of a US company, set up at the start of the year at 1.20 dollars per euro. It borrowed more than it holds in cash, so it has net monetary liabilities but positive net assets. That one fact decides which way each method swings.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      '<div class="field"><span class="lbl">Lisbon’s functional currency</span><div class="seg" role="group" aria-label="Method"><button type="button" data-m="cur" aria-pressed="true">Euro: current rate</button><button type="button" data-m="tmp" aria-pressed="false">Dollar: temporal</button></div></div>' +
      '<div class="field"><label for="fxC">Closing rate, dollars per euro <output id="fxCO"></output></label><input type="range" id="fxC" min="0.96" max="1.44" step="0.02" value="1.08"></div>' +
      '<p class="small muted" id="fxRates" style="margin:0"></p>' +
      '</div><div><div class="results" id="fxRes"></div><div class="panel blue" style="padding:12px;margin-top:12px"><p class="small" style="margin:0" id="fxWhy"></p></div></div></div>' +
      '<div class="tool-grid" style="margin-top:16px"><div><h3 style="margin:0 0 6px;font-size:17px">Income statement</h3><div class="table-scroll"><table class="data tight" id="fxIS"></table></div></div>' +
      '<div><h3 style="margin:0 0 6px;font-size:17px">Balance sheet at the year end</h3><div class="table-scroll"><table class="data tight" id="fxBS"></table></div></div></div>' +
      '<p class="small" id="fxNote" style="margin-top:12px"></p></div></div>';
    const q = s => el.querySelector(s);
    const m2 = v => (v < -0.004 ? '−' : '') + Math.abs(v).toFixed(2);
    const sg = v => Math.abs(v) < 0.005 ? '0.00' : (v > 0 ? '+' : '−') + Math.abs(v).toFixed(2);
    el.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { st.m = b.dataset.m; el.querySelectorAll('[data-m]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); draw(); }));
    q('#fxC').addEventListener('input', e => { st.Cl = +e.target.value; draw(); });
    function draw() {
      const r = translate(st.Cl), t = st.m === 'cur' ? r.cur : r.tmp, A = t.A, e = S.end, cur = st.m === 'cur';
      q('#fxCO').textContent = st.Cl.toFixed(2);
      q('#fxRates').textContent = 'Historical 1.20 · average ' + A.toFixed(2) + ' · closing ' + st.Cl.toFixed(2) + (st.Cl < S.H ? ' (euro weaker)' : st.Cl > S.H ? ' (euro stronger)' : ' (no change)');
      q('#fxWhy').innerHTML = cur ? '<strong>Current rate method.</strong> Used when the subsidiary runs on its own in euros. Assets and liabilities at the closing rate, income at the average rate. Exposure is <strong>net assets</strong> (€200 at the start), and the effect goes to <strong>other comprehensive income</strong>.'
        : '<strong>Temporal method.</strong> Used when the subsidiary is really an extension of the parent, so its functional currency is the dollar. Monetary items at the closing rate; the factory and its depreciation at the historical rate. Exposure is <strong>net monetary assets</strong> (−€250 at the start), and the effect goes to <strong>net income</strong>.';
      const fx = cur ? t.cta : t.gain;
      q('#fxRes').innerHTML = '<div class="stat"><div class="k">Net income in dollars</div><div class="v">' + t.ni.toFixed(2) + '</div><div class="f">€115 ' + (cur ? '× ' + A.toFixed(2) : 'remeasured, gain included') + '</div></div>' +
        '<div class="stat hl"><div class="k">' + (cur ? 'Translation adjustment, in OCI' : 'Remeasurement gain or loss, in net income') + '</div><div class="v">' + sg(fx) + '</div><div class="f">' + (cur ? '200 × (' + st.Cl.toFixed(2) + ' − 1.20) + 115 × (' + st.Cl.toFixed(2) + ' − ' + A.toFixed(2) + ')' : '−250 × (' + st.Cl.toFixed(2) + ' − 1.20) + 160 × (' + st.Cl.toFixed(2) + ' − ' + A.toFixed(2) + ')') + '</div></div>';
      const row = (a, eur, rate, usd, strong) => '<tr' + (strong ? ' style="font-weight:600"' : '') + '><td>' + a + '</td><td class="r">' + eur + '</td><td class="r">' + rate + '</td><td class="r">' + usd + '</td></tr>';
      const head = '<thead><tr><th></th><th class="r">€</th><th class="r">Rate</th><th class="r">$</th></tr></thead>';
      q('#fxIS').innerHTML = head + '<tbody>' + row('Sales', '500', A.toFixed(2), m2(t.sales)) + row('Cash expenses', '−340', A.toFixed(2), m2(-t.cashExp)) +
        row('Depreciation', '−45', (cur ? A : S.H).toFixed(2), m2(-t.dep)) + (cur ? '' : row('Remeasurement', '', '', sg(t.gain))) + row('Net income', '115', '', m2(t.ni), true) + '</tbody>';
      q('#fxBS').innerHTML = head + '<tbody>' + row('Cash', e.cash, st.Cl.toFixed(2), m2(t.cash)) + row('Factory', e.ppe, (cur ? st.Cl : S.H).toFixed(2), m2(t.ppe)) +
        row('Debt', e.debt, st.Cl.toFixed(2), m2(t.debt)) + row('Capital', e.cap, '1.20', m2(t.cap)) + row('Retained earnings', e.re, '', m2(t.re)) +
        (cur ? row('Translation adjustment', '', '', sg(t.cta)) : '') + '</tbody>';
      const o = cur ? r.tmp : r.cur, ofx = cur ? o.gain : o.cta;
      q('#fxNote').textContent = Math.abs(st.Cl - S.H) < 1e-9 ? 'With no change in the rate, both methods give the same dollars and no currency effect.' :
        'Under the other method the same move gives ' + sg(ofx) + ' in ' + (cur ? 'net income' : 'other comprehensive income') + '. ' +
        (st.Cl < S.H ? 'A weaker euro hurts net assets but helps a net monetary liability, so the two methods swing in opposite directions.' : 'A stronger euro helps net assets but hurts a net monetary liability, so the two methods swing in opposite directions.');
    }
    draw();
  }
})();
