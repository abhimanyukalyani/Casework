/* Topic: Credit analysis and credit default swaps (Level II). Plan path: calculator, then item set.
   A default table that turns a hazard rate and recovery into a credit valuation adjustment and a spread, then a CDS. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  /* A 3-year 5% annual-coupon bond, face 100, with a flat 3% risk-free curve */
  const B = { c: 5, n: 3, rf: 0.03 };
  function table(h, R) {
    let pos = 1, cva = 0, vnd = 0;
    const rows = [];
    for (let t = 1; t <= B.n; t++) {
      let ex = B.c;
      for (let u = t + 1; u <= B.n; u++) ex += (u === B.n ? B.c + 100 : B.c) / Math.pow(1 + B.rf, u - t);
      if (t === B.n) ex = B.c + 100;
      const lgd = ex * (1 - R), pod = h * pos;
      pos *= 1 - h;
      const el = lgd * pod, df = 1 / Math.pow(1 + B.rf, t);
      cva += el * df; vnd += (t === B.n ? B.c + 100 : B.c) * df;
      rows.push({ t, ex, lgd, pod, pos, el, df, pvel: el * df });
    }
    const fv = vnd - cva;
    let lo = 0, hi = 0.5;
    for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; let p = 0; for (let t = 1; t <= B.n; t++) p += (t === B.n ? B.c + 100 : B.c) / Math.pow(1 + m, t); if (p > fv) lo = m; else hi = m; }
    return { rows, cva, vnd, fv, ytm: lo, spread: lo - B.rf };
  }
  const upfront = (spreadBp, couponBp, dur, notional) => (spreadBp - couponBp) / 1e4 * dur * notional;
  window.CDS = { B, table, upfront };

  C['l2-credit-cds'] = {
    titles: { calculator: 'From default odds to a price and a spread', practice: 'Item set: Hooghly Power' },
    calculator: [mountTable, '<h3 style="margin:28px 0 6px">Buying protection with a CDS</h3><p class="muted small" style="max-width:62ch">A credit default swap pays out if the issuer defaults. Standard contracts carry a fixed coupon, so when the issuer’s credit spread differs from it, one side pays the other upfront.</p>', mountCds],
    vignette:
      '<p style="margin-top:0">An analyst values a 3-year bond issued by <strong>Hooghly Power</strong>. It pays a 5% annual coupon on a face value of 100. The risk-free rate is 3% for every maturity. She assumes a hazard rate (the probability of default in a year, given no default before) of 2% and a recovery rate of 40%.</p>' +
      '<p style="margin-bottom:0">A client also wants to buy 10 million of 5-year CDS protection on Hooghly. The standard coupon is 1% a year, Hooghly’s credit spread is 1.24%, and the CDS duration is 4.5.</p>'
  };

  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }

  function mountTable(el) {
    el.innerHTML = '<p style="margin-top:0">Hooghly Power’s 3-year bond pays a 5% annual coupon. Risk-free rates are 3%. Each year the bond might default; if it does, holders recover a share of what they are owed. Set the odds and the recovery, and the table works out what default risk costs.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      '<div class="field"><label for="cdH">Hazard rate (yearly default odds) <output id="cdHO"></output></label><input type="range" id="cdH" min="0" max="6" step="0.25" value="2"></div>' +
      '<div class="field"><label for="cdR">Recovery rate <output id="cdRO"></output></label><input type="range" id="cdR" min="0" max="80" step="5" value="40"></div>' +
      '</div><div class="results" id="cdRes"></div></div>' +
      '<div class="table-scroll" style="margin-top:14px"><table class="data tight"><thead><tr><th>Year</th><th class="r">Owed</th><th class="r">Loss</th><th class="r">Odds</th><th class="r">PV of loss</th></tr></thead><tbody id="cdTab"></tbody></table></div>' +
      '<p class="small" id="cdNote" style="margin-top:10px"></p></div></div>';
    const q = s => el.querySelector(s);
    const draw = () => {
      const h = +q('#cdH').value / 100, R = +q('#cdR').value / 100, x = table(h, R);
      q('#cdHO').textContent = (h * 100).toFixed(2) + '%'; q('#cdRO').textContent = Math.round(R * 100) + '%';
      q('#cdRes').innerHTML = stat('Value with no default risk', x.vnd.toFixed(2), 'cash flows at 3%') +
        stat('Credit valuation adjustment', x.cva.toFixed(2), 'sum of the PVs of expected loss') +
        stat('Fair value', x.fv.toFixed(2), x.vnd.toFixed(2) + ' − ' + x.cva.toFixed(2), true) +
        stat('Credit spread', Math.round(x.spread * 1e4) + ' bp', 'yield ' + (x.ytm * 100).toFixed(2) + '% − 3%; quick check hazard × (1 − recovery) = ' + Math.round(h * (1 - R) * 1e4) + ' bp');
      q('#cdTab').innerHTML = x.rows.map(r => '<tr><td>' + r.t + '</td><td class="r">' + r.ex.toFixed(2) + '</td><td class="r">' + r.lgd.toFixed(2) + '</td><td class="r">' + (r.pod * 100).toFixed(2) + '%</td><td class="r">' + r.pvel.toFixed(3) + '</td></tr>').join('');
      q('#cdNote').textContent = h === 0 ? 'With no chance of default the bond is worth its risk-free value and the spread is zero.' :
        'Owed is the exposure if default happens that year, including the coupon due. Loss is what is lost after recovery; odds are that year’s default probability; PV of loss is loss × odds, discounted at 3%. The odds fall a little each year (' + x.rows.map(r => (r.pod * 100).toFixed(2) + '%').join(', ') + ') because the bond has to survive to default later.';
    };
    q('#cdH').addEventListener('input', draw); q('#cdR').addEventListener('input', draw); draw();
  }

  function mountCds(el) {
    el.innerHTML = '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      '<div class="field"><label for="csS">Credit spread when you buy <output id="csSO"></output></label><input type="range" id="csS" min="25" max="400" step="1" value="124"></div>' +
      '<div class="field"><label for="csN">Credit spread a month later <output id="csNO"></output></label><input type="range" id="csN" min="25" max="400" step="1" value="154"></div>' +
      '<p class="small muted" style="margin:0">Protection on 10 million for 5 years. Standard coupon 100 bp. CDS duration 4.5.</p>' +
      '</div><div class="results" id="csRes"></div></div></div></div>';
    const q = s => el.querySelector(s);
    const draw = () => {
      const s0 = +q('#csS').value, s1 = +q('#csN').value, up = upfront(s0, 100, 4.5, 1e7), mtm = (s1 - s0) / 1e4 * 4.5 * 1e7;
      q('#csSO').textContent = s0 + ' bp'; q('#csNO').textContent = s1 + ' bp';
      q('#csRes').innerHTML = stat('Upfront payment', Math.abs(Math.round(up)).toLocaleString('en-US'), up > 0 ? 'the buyer pays: (' + s0 + ' − 100) bp × 4.5 × 10m' : up < 0 ? 'the seller pays the buyer: the 100 bp coupon is more than the risk is worth' : 'none: the spread equals the coupon', true) +
        stat('CDS price per 100', (100 - (s0 - 100) / 100 * 4.5).toFixed(2), '100 − upfront as a % of notional') +
        stat('Buyer’s gain a month later', (mtm < 0 ? '−' : mtm > 0 ? '+' : '') + Math.abs(Math.round(mtm)).toLocaleString('en-US'), 'spread change × 4.5 × 10m: protection is worth more when credit worsens');
    };
    q('#csS').addEventListener('input', draw); q('#csN').addEventListener('input', draw); draw();
  }
})();
