/* Topic: Residual income and choosing a model (Level II). Plan path: worked case, then item set.
   Case: Kestrel Housing Finance valued two ways step by step, an ROE explorer, then a model-choice sorter. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const K = { b0: 20, roe: 0.15, r: 0.10, payout: 0.6 };
  /* Single-stage residual income with g = retention × ROE, ROE earned on opening book value */
  function ri(b0, roe, r, payout) {
    const g = (1 - payout) * roe, e1 = roe * b0, ri1 = e1 - r * b0, v = b0 + ri1 / (r - g), d1 = payout * e1;
    return { g, e1, ri1, v, d1, ddm: d1 / (r - g), pb: v / b0 };
  }
  window.RI = { K, ri };
  const base = ri(K.b0, K.roe, K.r, K.payout);

  const FITS = [
    { n: 'Nilgiri Power', d: 'A regulated utility. It pays out most of its earnings, and its dividends have tracked its profits for 20 years.', a: 'div',
      why: { div: 'Right. Steady dividends tied to profits are what the dividend model needs.', fcf: 'It would work, but here the dividends already show the cash shareholders get, so the simpler model fits.', ri: 'It would work, but there is no need: the dividends are steady and tied to profits.' } },
    { n: 'Orbit Labs', d: 'A software company. It pays no dividends and will spend more cash than it makes for at least five years. Analysts forecast its earnings and book value.', a: 'ri',
      why: { ri: 'Right. With no dividends and years of negative cash flow, residual income still works from book value and earnings.', div: 'There are no dividends to discount for years, so almost all the value would sit in a distant guess.', fcf: 'Free cash flow is negative for years, so the value would rest almost entirely on a far-off terminal value.' } },
    { n: 'Sahyadri Cement', d: 'It pays no dividends but makes steady, positive cash flow. A private equity firm is looking at buying control.', a: 'fcf',
      why: { fcf: 'Right. A buyer with control can take out the free cash flow, whatever the dividend policy.', div: 'A controlling buyer is not limited to the dividends the board happens to pay.', ri: 'It would work, but cash flow is positive and steady, and a control buyer thinks in cash.' } },
    { n: 'Konkan Shipping', d: 'It is about to take on much more debt to buy ships, so its leverage will change a lot over the next three years.', a: 'fcf',
      why: { fcf: 'Right. FCFF discounted at the WACC, less debt, avoids forecasting the swings in net borrowing that FCFE would need.', div: 'Dividends will tell you little while the balance sheet is being rebuilt.', ri: 'Residual income needs a clean book value and required return on equity, both moving as leverage changes.' } }
  ];
  const MODEL = { div: 'Dividends', fcf: 'Free cash flow', ri: 'Residual income' };

  C['l2-residual-income'] = {
    titles: { case: 'Value Kestrel two ways, then choose the model', practice: 'Item set: Kestrel Housing Finance' },
    case: [el => window.StepCase(el,
      '<p style="margin-top:0">Kestrel Housing Finance has a book value of 20.00 per share. It is expected to earn a 15% return on its opening book value for ever and pay out 60% of its earnings as dividends. Shareholders require 10%. Residual income asks one question: does the company earn more than its shareholders require?</p>',
      [
        { ask: 'Expected earnings per share next year?', ans: base.e1, tol: 0.006, dp: 2,
          wrong: [{ v: 2, msg: 'That uses the 10% required return. Earnings come from the 15% return on equity.' }],
          hint: 'Earnings = return on equity × opening book value.', show: '15% × 20.00' },
        { ask: 'Residual income next year?', ans: base.ri1, tol: 0.006, dp: 2,
          wrong: [{ v: 3, msg: 'That is earnings. Residual income takes off a charge for shareholders’ money: 10% × 20.00 = 2.00.' }, { v: 2, msg: 'That is the equity charge itself. Residual income is earnings minus the charge.' }],
          hint: 'Residual income = earnings − required return × opening book value.', show: '3.00 − 10% × 20.00' },
        { ask: 'Sustainable growth rate, in percent?', unit: '%', ans: base.g * 100, tol: 0.006, dp: 2,
          wrong: [{ v: 9, msg: 'Growth comes from the earnings kept, not paid out: retention of 40% × 15%.' }, { v: 15, msg: 'Only the 40% of earnings kept in the business grows book value.' }],
          hint: 'g = retention ratio × ROE.', show: '(1 − 60%) × 15%' },
        { ask: 'Value per share with the single-stage residual income model?', ans: base.v, tol: 0.006, dp: 2,
          wrong: [{ v: 25, msg: 'That is the value of future residual income alone. Add today’s book value of 20.00.' }, { v: 30, msg: 'That treats residual income as flat. It grows at 6%, so divide by 10% − 6%.' }],
          hint: 'Value = book value + residual income next year ÷ (r − g).', show: '20.00 + 1.00 ÷ (0.10 − 0.06)' },
        { ask: 'Now the Gordon growth model: next year’s dividend is 60% of earnings. Value per share?', ans: base.ddm, tol: 0.006, dp: 2,
          wrong: [{ v: 30, msg: 'Divide by r − g = 10% − 6% = 4%.' }, { v: 75, msg: 'The dividend is 60% of earnings: 1.80, not all of the 3.00.' }],
          hint: 'Value = next year’s dividend ÷ (r − g).', show: '60% × 3.00 = 1.80, then 1.80 ÷ 0.04' }
      ], mountAfter)],
    vignette:
      '<p style="margin-top:0">An analyst covers <strong>Kestrel Housing Finance</strong>, a home lender. Its book value is 20.00 per share. She expects it to earn 15% on its opening book value each year for the foreseeable future and to pay out 60% of its earnings. Shareholders require a 10% return.</p>' +
      '<p style="margin-bottom:0">Her colleague wants to value Kestrel with free cash flow to equity instead.</p>'
  };

  function mountAfter(end) {
    const bShare = K.b0 / base.v;
    end.innerHTML = '<div style="margin-top:18px"><h3 style="margin:0 0 6px">Same answer, different source</h3>' +
      '<p class="small" style="margin:0 0 8px">Both models give 45.00 because the inputs agree. Residual income books part of the value today: the 20.00 of book value. The dividend model waits for all of it.</p>' +
      '<div class="splitbar" role="img" aria-label="Residual income: book value 44 percent, future residual income 56 percent"><span class="a" style="width:' + (bShare * 100).toFixed(1) + '%">' + Math.round(bShare * 100) + '%</span><span class="b" style="flex:1">' + Math.round((1 - bShare) * 100) + '%</span></div>' +
      '<p class="small legend" style="margin:6px 0 0"><span class="li"><span class="key a"></span>Book value today: 20.00</span><span class="li"><span class="key b"></span>Future residual income: 25.00</span></p>' +
      '<h3 style="margin:18px 0 6px">What if Kestrel earns less?</h3>' +
      '<div class="tool-grid"><div class="fields"><div class="field"><label for="riRoe">Return on equity <output id="riRoeO"></output></label><input type="range" id="riRoe" min="6" max="20" step="1" value="15"></div><p class="small muted">Required return 10% and payout 60% stay fixed.</p></div><div><div class="results" id="riRes"></div><p class="small muted" id="riNote" style="margin-top:8px"></p></div></div>' +
      '<h3 style="margin:22px 0 6px">Which model fits?</h3><p class="small" style="margin:0 0 10px">For each company, pick the model you would start with.</p><div id="riFit" style="display:grid;gap:12px"></div></div>';
    const q = s => end.querySelector(s);
    const draw = () => {
      const roe = +q('#riRoe').value / 100, x = ri(K.b0, roe, K.r, K.payout);
      q('#riRoeO').textContent = Math.round(roe * 100) + '%';
      q('#riRes').innerHTML = '<div class="stat hl"><div class="k">Value per share</div><div class="v">' + x.v.toFixed(2) + '</div><div class="f">20.00 + ' + x.ri1.toFixed(2) + ' ÷ (0.10 − ' + x.g.toFixed(3) + ')</div></div>' +
        '<div class="stat"><div class="k">Price to book</div><div class="v">' + x.pb.toFixed(2) + '</div><div class="f">value ÷ 20.00 book</div></div>';
      q('#riNote').textContent = Math.abs(roe - K.r) < 1e-9 ? 'ROE equals the required return: residual income is zero and the share is worth exactly its book value.' :
        roe > K.r ? 'ROE above the required return: each rupee kept in the business is worth more than a rupee, so the share trades above book.' : 'ROE below the required return: the company destroys value on every rupee it keeps, so the share is worth less than book.';
    };
    q('#riRoe').addEventListener('input', draw); draw();
    const fit = q('#riFit'), picked = {};
    const drawFit = () => {
      fit.innerHTML = FITS.map((f, i) => '<div class="panel" style="padding:12px"><p style="margin:0 0 4px;font-weight:600">' + f.n + '</p><p class="small" style="margin:0 0 8px">' + f.d + '</p>' +
        '<div class="btn-row" style="gap:6px">' + Object.keys(MODEL).map(k => '<button type="button" class="btn small" data-f="' + i + '" data-m="' + k + '" aria-pressed="' + (picked[i] === k) + '">' + MODEL[k] + '</button>').join('') + '</div>' +
        (picked[i] ? '<p class="small" style="margin:8px 0 0;color:' + (picked[i] === f.a ? '#1e5535' : '#7d2a22') + '">' + f.why[picked[i]] + '</p>' : '') + '</div>').join('');
      fit.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => { picked[+b.dataset.f] = b.dataset.m; drawFit(); }));
    };
    drawFit();
  }
})();
