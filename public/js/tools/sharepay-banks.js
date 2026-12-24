/* Topic: Share-based pay and financial institutions (Level II). Plan path: worked case, then item set.
   Two short cases with each key figure rebuilt from raw numbers: an option grant's expense, then a small bank's ratios. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const K = { options: 100000, fv: 12, years: 4, cet1: 90, rwa: 1000, loans: 1200, npl: 60, prov: 36, hqla: 150, outflows: 120, minCet1: 0.045, buffer: 0.025 };
  function figures(k) {
    return { expense: k.options * k.fv / k.years, cet1: k.cet1 / k.rwa, need: k.minCet1 + k.buffer, nplRatio: k.npl / k.loans, cover: k.prov / k.npl, lcr: k.hqla / k.outflows };
  }
  window.SPB = { K, figures };
  const F = figures(K);
  const intro = '<p style="margin-top:0"><strong>Kosi Cooperative Bank</strong> grants its managers 100,000 share options. Each has a fair value of 12 on the grant date, and they vest after 4 years of service. They will be settled in shares.</p>' +
    '<p>At the year end Kosi has common equity tier 1 (CET1) capital of 90 and risk-weighted assets of 1,000 (crore rupees). Its minimum CET1 ratio is 4.5%, plus a 2.5% buffer. Loans total 1,200, of which 60 are non-performing, with provisions of 36 against them. It holds 150 of high-quality liquid assets against expected net cash outflows of 120 over the next 30 days.</p>';

  C['l2-share-pay-banks'] = {
    titles: { case: 'An option grant, then a small bank’s health check', practice: 'Item set: Kosi Cooperative Bank' },
    case: [el => window.StepCase(el, intro,
      [
        { ask: 'Expense for the options in each of the 4 years?', ans: F.expense, tol: 0.5, dp: 0, ph: 'e.g. 250,000',
          wrong: [{ v: 1200000, tol: 0.5, msg: 'The cost is spread over the 4 years managers must work to earn the options.' }, { v: 12, msg: 'That is per option. Multiply by 100,000 and spread over 4 years.' }],
          hint: 'Options × grant-date fair value ÷ vesting years.', show: '100,000 × 12 ÷ 4' },
        { ask: 'Kosi’s CET1 ratio, in percent?', unit: '%', ans: F.cet1 * 100, tol: 0.06, dp: 1,
          wrong: [{ v: 7.5, tol: 0.06, msg: 'Divide by risk-weighted assets, not total loans: capital is measured against risk.' }],
          hint: 'CET1 capital ÷ risk-weighted assets.', show: '90 ÷ 1,000: above the 7.0% it needs (4.5% + 2.5% buffer)' },
        { ask: 'Non-performing loan ratio, in percent?', unit: '%', ans: F.nplRatio * 100, tol: 0.06, dp: 1,
          wrong: [{ v: 6, tol: 0.06, msg: 'Divide by total loans of 1,200, not risk-weighted assets.' }],
          hint: 'Non-performing loans ÷ total loans.', show: '60 ÷ 1,200' },
        { ask: 'Provision coverage of non-performing loans, in percent?', unit: '%', ans: F.cover * 100, tol: 0.06, dp: 0,
          wrong: [{ v: 3, tol: 0.06, msg: 'Coverage compares provisions with bad loans, not with all loans: 36 ÷ 60.' }, { v: 166.7, tol: 0.1, msg: 'Turn it the other way up: provisions ÷ non-performing loans.' }],
          hint: 'Provisions ÷ non-performing loans.', show: '36 ÷ 60: 40% of bad loans not yet provided for' },
        { ask: 'Liquidity coverage ratio, in percent?', unit: '%', ans: F.lcr * 100, tol: 0.06, dp: 0,
          wrong: [{ v: 80, tol: 0.06, msg: 'That is upside down: liquid assets ÷ 30-day net outflows.' }],
          hint: 'High-quality liquid assets ÷ net cash outflows over 30 days.', show: '150 ÷ 120: above the 100% minimum' }
      ], mountAfter)],
    vignette: intro.replace('<p>At', '<p style="margin-bottom:0">At')
  };

  function mountAfter(end) {
    const ok = (v, need) => v >= need;
    end.innerHTML = '<div style="margin-top:18px"><h3 style="margin:0 0 6px">Kosi at a glance</h3><div class="table-scroll"><table class="data tight"><thead><tr><th>Check</th><th class="r">Kosi</th><th class="r">Bar</th><th>Verdict</th></tr></thead><tbody>' +
      '<tr><td>Capital: CET1 ratio</td><td class="r">' + (F.cet1 * 100).toFixed(1) + '%</td><td class="r">7.0%</td><td>' + (ok(F.cet1, F.need) ? 'Passes, with 2 points to spare' : 'Short') + '</td></tr>' +
      '<tr><td>Asset quality: bad loans</td><td class="r">' + (F.nplRatio * 100).toFixed(1) + '%</td><td class="r">–</td><td>High enough to watch; 60% provided for</td></tr>' +
      '<tr><td>Liquidity: LCR</td><td class="r">' + Math.round(F.lcr * 100) + '%</td><td class="r">100%</td><td>Passes</td></tr></tbody></table></div>' +
      '<p class="small" style="margin-top:8px">If the 24 of bad loans not yet provided for had to be written off, CET1 would fall to about 66, roughly 6.6% of risk-weighted assets (ignoring tax and the small fall in risk-weighted assets), below the 7.0% Kosi needs. That is why coverage matters as much as the headline ratio.</p></div>';
  }
})();
