/* Topic: Private company valuation (Level II). Plan path: worked case, then item set.
   Malnad Coffee Roasters: normalise earnings, capitalise them, then stack the discounts for a 10% stake. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const M = { ni: 12.0, ownerPay: 1.2, oneOff: 0.8, r: 0.14, g: 0.04, stake: 0.10, prem: 0.25, dlom: 0.25 };
  function value(m) {
    const norm = m.ni + m.ownerPay + m.oneOff, ctrl = norm / (m.r - m.g), pro = ctrl * m.stake, dloc = 1 - 1 / (1 + m.prem), total = 1 - (1 - dloc) * (1 - m.dlom);
    return { norm, ctrl, pro, dloc, total, afterDloc: pro * (1 - dloc), stakeVal: pro * (1 - total) };
  }
  window.PCV = { M, value };
  const V = value(M);

  C['l2-private-company'] = {
    titles: { case: 'Value a 10% stake in Malnad Coffee Roasters', practice: 'Item set: Malnad Coffee Roasters' },
    case: [el => window.StepCase(el,
      '<p style="margin-top:0">Malnad Coffee Roasters is family-owned. A buyer wants a 10% stake, with no say in running the company and no easy way to sell it. Figures are in crore rupees. Next year’s reported net income is expected to be 12.0. That is after paying the founder 1.2 more than a hired chief executive would cost, and after a one-off legal cost of 0.8 (both after tax). The required return on equity is 14% and long-run growth 4%. Deals in the sector show a 25% premium for control, and studies of similar firms suggest a 25% discount for lack of marketability.</p>',
      [
        { ask: 'Normalised net income for next year?', ans: V.norm, tol: 0.006, dp: 1,
          wrong: [{ v: 10, msg: 'Both items are added back: the extra pay and the one-off cost would not recur under normal ownership.' }, { v: 13.2, msg: 'Add back the one-off legal cost too: 0.8.' }, { v: 12.8, msg: 'Add back the founder’s extra pay of 1.2 as well.' }],
          hint: 'Reported income + the founder’s excess pay + the one-off cost.', show: '12.0 + 1.2 + 0.8' },
        { ask: 'Value of the whole company, capitalising next year’s normalised income?', ans: V.ctrl, tol: 0.06, dp: 1,
          wrong: [{ v: 100, tol: 0.06, msg: 'The capitalisation rate is the required return minus growth: 14% − 4% = 10%.' }, { v: 120, tol: 0.06, msg: 'Use the normalised 14.0, not the reported 12.0.' }],
          hint: 'Value = normalised income ÷ (r − g).', show: '14.0 ÷ (0.14 − 0.04)' },
        { ask: 'Discount for lack of control implied by a 25% control premium, in percent?', unit: '%', ans: V.dloc * 100, tol: 0.06, dp: 1,
          wrong: [{ v: 25, tol: 0.06, msg: 'A premium and a discount are measured from different bases: 1 − 1 ÷ 1.25.' }, { v: 80, tol: 0.06, msg: 'That is what is left after the discount. The discount is 1 − 0.80.' }],
          hint: 'DLOC = 1 − 1 ÷ (1 + control premium).', show: '1 − 1 ÷ 1.25' },
        { ask: 'Total discount, combining that with the 25% marketability discount, in percent?', unit: '%', ans: V.total * 100, tol: 0.06, dp: 1,
          wrong: [{ v: 45, tol: 0.06, msg: 'Discounts multiply, they do not add: the marketability discount applies to a value already cut for control.' }, { v: 5, tol: 0.06, msg: 'That multiplies the two discounts. Multiply what is left: 1 − 0.80 × 0.75.' }],
          hint: 'Total = 1 − (1 − DLOC) × (1 − DLOM).', show: '1 − 0.80 × 0.75' },
        { ask: 'Value of the 10% stake?', ans: V.stakeVal, tol: 0.006, dp: 2,
          wrong: [{ v: 7.7, msg: 'This applies 45%. The discounts combine to 40%.' }, { v: 14, msg: 'That is 10% of the control value before any discounts.' }, { v: 11.2, msg: 'That applies only the control discount. Apply the marketability discount too.' }],
          hint: '10% of 140, less the 40% total discount.', show: '14.0 × 0.80 × 0.75' }
      ], mountAfter)],
    vignette:
      '<p style="margin-top:0">An investor is offered a 10% stake in <strong>Malnad Coffee Roasters</strong>, a family company, with no board seat and no ready market for the shares. Amounts are in crore rupees. Next year’s reported net income is expected to be 12.0, after paying the founder 1.2 more than a market salary and a one-off legal cost of 0.8, both after tax.</p>' +
      '<p style="margin-bottom:0">The required return on equity is 14% and long-run growth 4%. Comparable deals imply a 25% control premium, and the marketability discount is estimated at 25%.</p>'
  };

  function mountAfter(end) {
    end.innerHTML = '<div style="margin-top:18px"><h3 style="margin:0 0 6px">The discount stack</h3>' +
      '<div class="tool-grid"><div class="fields">' +
      '<div class="field"><label for="pcP">Control premium in comparable deals <output id="pcPO"></output></label><input type="range" id="pcP" min="0" max="60" step="5" value="25"></div>' +
      '<div class="field"><label for="pcM">Marketability discount <output id="pcMO"></output></label><input type="range" id="pcM" min="0" max="45" step="5" value="25"></div>' +
      '</div><div id="pcStack"></div></div></div>';
    const q = s => end.querySelector(s);
    const draw = () => {
      const m = Object.assign({}, M, { prem: +q('#pcP').value / 100, dlom: +q('#pcM').value / 100 }), x = value(m);
      q('#pcPO').textContent = Math.round(m.prem * 100) + '%'; q('#pcMO').textContent = Math.round(m.dlom * 100) + '%';
      const bar = (lbl, v, cls) => '<div style="margin-bottom:8px"><div class="small" style="display:flex;justify-content:space-between"><span>' + lbl + '</span><strong class="tnum">' + v.toFixed(2) + '</strong></div><div style="height:12px;border-radius:6px;background:var(--line)"><div style="height:12px;border-radius:6px;width:' + (v / x.pro * 100).toFixed(1) + '%;background:' + cls + '"></div></div></div>';
      q('#pcStack').innerHTML = bar('10% of the control value', x.pro, 'var(--navy)') + bar('After the ' + (x.dloc * 100).toFixed(1) + '% control discount', x.afterDloc, 'var(--blue-600)') + bar('After the ' + Math.round(m.dlom * 100) + '% marketability discount', x.stakeVal, 'var(--blue-200)') +
        '<p class="small" style="margin:6px 0 0">Total discount ' + (x.total * 100).toFixed(1) + '%, not ' + ((x.dloc + m.dlom) * 100).toFixed(1) + '%: the second discount applies to a value the first has already cut.</p>';
    };
    q('#pcP').addEventListener('input', draw); q('#pcM').addEventListener('input', draw); draw();
  }
})();
