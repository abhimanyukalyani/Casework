/* Topic: Defined benefit pensions (Level II). Plan path: builder, then item set.
   Roll the obligation and the plan assets forward one year, then split the cost the IFRS way and the US GAAP way. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const P = { dbo0: 1000, pa0: 900, r: 0.05, svc: 40, paid: 60, actLoss: 20, actual: 63, contrib: 45, expRet: 0.08 };
  function roll(p, expRet) {
    const int = p.r * p.dbo0, dbo1 = p.dbo0 + p.svc + int - p.paid + p.actLoss, pa1 = p.pa0 + p.actual + p.contrib - p.paid;
    const ifrsPL = p.svc + p.r * (p.dbo0 - p.pa0), ifrsOCI = p.actLoss - (p.actual - p.r * p.pa0);
    const er = expRet == null ? p.expRet : expRet, usPL = p.svc + int - er * p.pa0, usOCI = p.actLoss - (p.actual - er * p.pa0);
    return { int, dbo1, pa1, fs0: p.pa0 - p.dbo0, fs1: pa1 - dbo1, ifrsPL, ifrsOCI, usPL, usOCI, total: ifrsPL + ifrsOCI };
  }
  window.PEN = { P, roll };
  const R = roll(P);

  C['l2-pensions'] = {
    titles: { builder: 'Roll Godavari Steel’s pension plan forward a year', practice: 'Item set: Godavari Steel' },
    builder: [el => window.StepCase(el,
      '<p style="margin-top:0">Godavari Steel runs a defined benefit plan. At the start of the year the obligation is 1,000 and the plan assets are 900. The discount rate is 5%. During the year: current service cost 40, benefits paid 60, an actuarial loss of 20 on the obligation, an actual return on plan assets of 63 and employer contributions of 45. For US GAAP the expected return on plan assets is 8%, and there is nothing to amortise.</p>',
      [
        { ask: 'Interest cost on the obligation for the year?', ans: R.int, tol: 0.006, dp: 0,
          wrong: [{ v: 45, msg: 'That is 5% of the plan assets. Interest cost is on the obligation: 5% × 1,000.' }, { v: 5, msg: 'That is IFRS net interest on the deficit. Here we want the interest on the whole obligation.' }],
          hint: 'Interest cost = discount rate × opening obligation.', show: '5% × 1,000' },
        { ask: 'Closing obligation?', ans: R.dbo1, tol: 0.5, dp: 0,
          wrong: [{ v: 1170, tol: 0.5, msg: 'Benefits paid reduce the obligation: the plan has paid what it owed.' }, { v: 1010, tol: 0.5, msg: 'An actuarial loss raises the obligation. The promise now looks more expensive.' }, { v: 1110, tol: 0.5, msg: 'Take off the 60 of benefits paid.' }],
          hint: 'Opening + service cost + interest cost − benefits paid + actuarial loss.', show: '1,000 + 40 + 50 − 60 + 20' },
        { ask: 'Closing plan assets?', ans: R.pa1, tol: 0.5, dp: 0,
          wrong: [{ v: 1068, tol: 0.5, msg: 'Benefits paid come out of the plan assets too.' }, { v: 885, tol: 0.5, msg: 'Add the 63 the assets actually earned.' }, { v: 957, tol: 0.5, msg: 'Use the actual return of 63, not the 8% expected return. Expected return is only a US GAAP income statement number.' }],
          hint: 'Opening + actual return + contributions − benefits paid.', show: '900 + 63 + 45 − 60' },
        { ask: 'Funded status at the year end? Enter a deficit as a negative number.', ans: R.fs1, tol: 0.5, dp: 0,
          wrong: [{ v: 102, tol: 0.5, msg: 'The obligation is larger than the assets, so the plan is underfunded: enter −102.' }],
          hint: 'Funded status = plan assets − obligation.', show: '948 − 1,050: a net pension liability of 102' },
        { ask: 'Under IFRS, the pension cost in profit or loss?', ans: R.ifrsPL, tol: 0.006, dp: 0,
          wrong: [{ v: 40, msg: 'IFRS also charges net interest on the deficit: 5% × (1,000 − 900) = 5.' }, { v: 18, msg: 'That is the US GAAP figure, which uses an expected return on assets.' }, { v: 90, msg: 'IFRS nets the interest: it charges 5% on the deficit, not on the whole obligation.' }],
          hint: 'IFRS profit or loss = service cost + net interest on the opening deficit.', show: '40 + 5% × 100' },
        { ask: 'Under US GAAP, the pension cost in net income?', ans: R.usPL, tol: 0.006, dp: 0,
          wrong: [{ v: 27, msg: 'US GAAP uses the expected return, 8% × 900 = 72, not the actual 63.' }, { v: 45, msg: 'That is IFRS. US GAAP takes service cost plus interest cost, less the expected return on assets.' }],
          hint: 'Service cost + interest cost − expected return on plan assets (plus any amortisation).', show: '40 + 50 − 8% × 900' }
      ], mountAfter)],
    vignette:
      '<p style="margin-top:0"><strong>Godavari Steel</strong> has a defined benefit plan. At the start of the year the obligation was 1,000 and the plan assets 900, with a discount rate of 5%.</p>' +
      '<p style="margin-bottom:0">During the year current service cost was 40, benefits paid 60, the actuarial loss on the obligation 20, the actual return on plan assets 63 and contributions 45. Under US GAAP the expected return on plan assets is 8%, with nothing to amortise.</p>'
  };

  function mountAfter(end) {
    end.innerHTML = '<div style="margin-top:18px"><h3 style="margin:0 0 6px">Same plan, two ways to report the cost</h3>' +
      '<div class="table-scroll"><table class="data tight"><thead><tr><th></th><th class="r">IFRS</th><th class="r">US GAAP</th></tr></thead><tbody id="peTab"></tbody></table></div>' +
      '<div class="field" style="max-width:420px;margin-top:14px"><label for="peEr">US GAAP expected return on assets <output id="peErO"></output></label><input type="range" id="peEr" min="4" max="10" step="0.5" value="8"></div>' +
      '<p class="small" id="peNote" style="margin-top:6px"></p></div>';
    const q = s => end.querySelector(s);
    const f = v => (v < -0.004 ? '−' : '') + Math.abs(v).toFixed(Math.abs(v - Math.round(v)) < 0.004 ? 0 : 1);
    const draw = () => {
      const er = +q('#peEr').value / 100, x = roll(P, er);
      q('#peErO').textContent = (er * 100).toFixed(1) + '%';
      q('#peTab').innerHTML = '<tr><td>In profit or loss</td><td class="r">' + f(x.ifrsPL) + '</td><td class="r"><strong>' + f(x.usPL) + '</strong></td></tr>' +
        '<tr><td>In other comprehensive income</td><td class="r">' + f(x.ifrsOCI) + '</td><td class="r">' + f(x.usOCI) + '</td></tr>' +
        '<tr style="font-weight:600"><td>Total pension cost</td><td class="r">' + f(x.total) + '</td><td class="r">' + f(x.usPL + x.usOCI) + '</td></tr>';
      q('#peNote').textContent = 'The total is 47 either way: the deficit grew by 2 while the company paid in 45. ' +
        (Math.abs(er - P.expRet) < 1e-9 ? 'Move the expected return and watch only the US GAAP split change.' :
          'At ' + (er * 100).toFixed(1) + '%, reported US GAAP expense is ' + f(x.usPL) + ' instead of 18, with the difference pushed into OCI. A more hopeful assumption flatters earnings without changing the plan at all.');
    };
    q('#peEr').addEventListener('input', draw); draw();
  }
})();
