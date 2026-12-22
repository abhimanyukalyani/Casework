/* Topic: Hedge fund fees (Level I). Plan path: calculator, then case.
   A fee calculator with a switch for each fee term, then a two-year case where a high-water mark bites. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  /* o: start, end (gross, before fees), mgmt, inc, basis 'start'|'end', afterMgmt bool, hurdle (rate), hurdleType 'none'|'soft'|'hard', hwm (number or 0) */
  function fees(o) {
    const mgmtFee = o.mgmt * (o.basis === 'end' ? o.end : o.start);
    const base = o.end - (o.afterMgmt ? mgmtFee : 0);
    const ref = Math.max(o.start, o.hwm || 0);
    let from = ref;
    if (o.hurdleType === 'hard') from = ref + o.hurdle * o.start;
    let incFee = o.inc * Math.max(0, base - from);
    if (o.hurdleType === 'soft' && base - ref <= o.hurdle * o.start) incFee = 0;
    const net = o.end - mgmtFee - incFee;
    return { mgmtFee, incFee, net, ret: net / o.start - 1 };
  }
  window.HFF = { fees };
  const KAV = { mgmt: 0.02, inc: 0.2, basis: 'end', afterMgmt: true, hurdle: 0, hurdleType: 'none' };
  const y1 = fees(Object.assign({ start: 200, end: 180, hwm: 200 }, KAV));
  const y2 = fees(Object.assign({ start: y1.net, end: 215, hwm: 200 }, KAV));
  window.HFF.kaveri = { y1, y2 };

  C['l1-hedge-fund-fees'] = {
    titles: { calculator: 'Switch each fee term on and off', case: 'Two years at Kaveri Partners' },
    calculator: [mount],
    case: [el => window.StepCase(el,
      '<p style="margin-top:0">An investor puts 200 (₹ lakh) into <strong>Kaveri Partners</strong>, a hedge fund that charges a 2% management fee on end-of-year assets and a 20% incentive fee on gains after the management fee, subject to a high-water mark. There is no hurdle. In year 1 the portfolio falls to 180 before fees. In year 2 it rises to 215 before fees.</p>',
      [
        { ask: 'Management fee in year 1?', ans: y1.mgmtFee, tol: 0.006, dp: 2,
          wrong: [{ v: 4, msg: 'Kaveri charges on end-of-year assets, 180, not the 200 at the start.' }],
          hint: '2% of the assets at the end of the year, before fees.', show: '0.02 × 180' },
        { ask: 'Investor’s holding at the end of year 1, after all fees?', ans: y1.net, tol: 0.006, dp: 2,
          wrong: [{ v: 180, msg: 'Take off the management fee. It is charged even in a losing year.' }],
          hint: 'No gain, so no incentive fee. Only the management fee comes off.', show: '180 − 3.60' },
        { ask: 'Management fee in year 2?', ans: y2.mgmtFee, tol: 0.006, dp: 2,
          wrong: [{ v: 3.528, tol: 0.006, msg: 'That is 2% of the starting 176.40. Kaveri charges on end-of-year assets: 215.' }],
          hint: '2% of 215.', show: '0.02 × 215' },
        { ask: 'Incentive fee in year 2?', ans: y2.incFee, tol: 0.006, dp: 2,
          wrong: [{ v: 6.86, tol: 0.006, msg: 'This charges on the whole gain from 176.40. The high-water mark means the fund earns nothing until the holding is back above 200.' }, { v: 3, tol: 0.006, msg: 'This measures the gain before the management fee. Kaveri’s incentive fee is on gains after it: 210.70 − 200.' }, { v: 7.72, tol: 0.006, msg: 'This ignores both the high-water mark and the management fee. Start from 210.70 and measure above 200.' }],
          hint: 'After the management fee the holding is 210.70. Only the part above the high-water mark of 200 earns the 20% fee.', show: '0.20 × (215 − 4.30 − 200)' },
        { ask: 'Investor’s two-year return after all fees, in percent?', unit: '%', ans: (y2.net / 200 - 1) * 100, tol: 0.006, dp: 2,
          wrong: [{ v: 7.5, tol: 0.006, msg: 'That is the return before fees, 215 ÷ 200 − 1.' }, { v: 18.23, tol: 0.006, msg: 'That is year 2 alone, from 176.40. Measure from the 200 first invested.' }],
          hint: 'End holding 215 − 4.30 − 2.14 = 208.56, measured against the 200 first invested.', show: '208.56 ÷ 200 − 1' }
      ], end => { end.innerHTML = '<p class="small" style="margin:0">Fees took 3.60 + 4.30 + 2.14 = 10.04 over two years, while the portfolio gained 15 before fees. Without the high-water mark, the year 2 incentive fee would have been 6.86.</p>'; })]
  };

  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  const seg = (name, label, opts) => '<div class="field"><span class="lbl">' + label + '</span><div class="seg" role="group" aria-label="' + label + '">' + opts.map((o, i) => '<button type="button" data-g="' + name + '" data-v="' + o[0] + '" aria-pressed="' + (i === 0) + '">' + o[1] + '</button>').join('') + '</div></div>';
  const f2 = v => v.toFixed(2);
  const sp = v => (v < -0.00005 ? '−' : '') + Math.abs(v * 100).toFixed(2) + '%';

  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">An investor puts 100 into a fund. Before fees it grows to the value you set. The fund first takes its management fee, then an incentive fee on the gain. Each switch below changes one term of the deal, so you can see which ones move the investor’s result most.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      rng('hfE', 'Value before fees (started at 100)', 80, 140, 1, 120) + rng('hfM', 'Management fee', 0, 3, 0.5, 2) + rng('hfI', 'Incentive fee', 0, 30, 5, 20) +
      seg('basis', 'Management fee charged on', [['start', 'Starting assets'], ['end', 'Ending assets']]) +
      seg('after', 'Incentive fee charged on gains', [['1', 'After the management fee'], ['0', 'Before it']]) +
      seg('hurdle', 'Hurdle rate', [['none', 'None'], ['soft', '5% soft'], ['hard', '5% hard']]) +
      seg('hwm', 'High-water mark', [['0', 'None'], ['110', 'Earlier peak of 110']]) +
      '</div><div><div class="results" id="hfRes"></div></div></div><p class="small" id="hfNote" style="margin-top:12px"></p></div></div>';
    const q = s => el.querySelector(s);
    const st = { basis: 'start', after: '1', hurdle: 'none', hwm: '0' };
    const draw = () => {
      const end = +q('#hfE').value, m = +q('#hfM').value / 100, inc = +q('#hfI').value / 100;
      q('#hfEO').textContent = end; q('#hfMO').textContent = (m * 100).toFixed(1) + '%'; q('#hfIO').textContent = Math.round(inc * 100) + '%';
      const r = fees({ start: 100, end, mgmt: m, inc, basis: st.basis, afterMgmt: st.after === '1', hurdle: 0.05, hurdleType: st.hurdle, hwm: +st.hwm });
      const gain = end - 100, share = gain > 0 ? (r.mgmtFee + r.incFee) / gain : null;
      q('#hfRes').innerHTML = stat('Management fee', f2(r.mgmtFee), m * 100 + '% of ' + (st.basis === 'end' ? end : 100)) + stat('Incentive fee', f2(r.incFee), r.incFee > 0 ? Math.round(inc * 100) + '% of the gain that counts' : 'no gain that counts') +
        stat('Investor ends with', f2(r.net), end + ' − ' + f2(r.mgmtFee) + ' − ' + f2(r.incFee), true) + stat('Investor’s return', sp(r.ret), share === null ? 'against a gross return of ' + sp(gain / 100) : 'fees took ' + Math.round(share * 100) + '% of the gross gain');
      const ref = Math.max(100, +st.hwm), base = end - (st.after === '1' ? r.mgmtFee : 0);
      q('#hfNote').textContent = st.hwm !== '0' && base <= ref ? 'The high-water mark holds the incentive fee back: the fund must first lift the holding above its earlier peak of 110.' :
        st.hurdle === 'soft' && r.incFee > 0 ? 'A soft hurdle only decides whether a fee is paid. Once the gain clears 5%, the fee applies to the whole gain.' :
        st.hurdle === 'hard' && r.incFee > 0 ? 'A hard hurdle charges the fee only on the gain above the 5% hurdle.' :
        st.hurdle !== 'none' && r.incFee === 0 ? 'The gain does not clear the 5% hurdle, so no incentive fee is paid.' :
        'Order matters: the management fee comes off first, and with “after the management fee” the incentive fee is charged on what remains.';
    };
    el.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => {
      st[b.dataset.g] = b.dataset.v;
      el.querySelectorAll('[data-g="' + b.dataset.g + '"]').forEach(x => x.setAttribute('aria-pressed', x === b));
      draw();
    }));
    ['hfE', 'hfM', 'hfI'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
  }
})();
