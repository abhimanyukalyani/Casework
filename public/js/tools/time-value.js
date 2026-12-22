/* Topic: Time value of money (Level I). Plan path: story, builder, practice.
   A home loan story shows why payment timing matters; a cash flow timeline shows every discount step,
   with switches for payment timing and compounding. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const pvAnnuity = (pmt, r, n, due) => pmt * (1 - Math.pow(1 + r, -n)) / r * (due ? 1 + r : 1);
  const payment = (pv, r, n, due) => pv * r / (1 - Math.pow(1 + r, -n)) / (due ? 1 + r : 1);
  const ear = (stated, m) => Math.pow(1 + stated / m, m) - 1;
  const fv = (pv, stated, m, years) => pv * Math.pow(1 + stated / m, m * years);
  window.TVM = { pvAnnuity, payment, ear, fv };
  const emiEnd = payment(5000000, 0.0075, 240, false), emiStart = payment(5000000, 0.0075, 240, true);
  window.TVM.loan = { emiEnd, emiStart };
  const rs = v => '₹' + Math.round(v).toLocaleString('en-IN');
  const row = (a, b, c, strong) => '<div class="tally-row' + (strong ? ' total' : '') + '"><span>' + a + '</span><span class="tnum">' + b + '</span><small>' + c + '</small></div>';

  C['l1-time-value'] = {
    titles: { story: 'Priya chooses when to pay her home loan', builder: 'Lay out the cash flows and discount each one', practice: 'Practice' },
    story: ['<div class="story"><p style="margin-top:0">Priya borrows ₹50 lakh to buy a flat, at 9% a year charged monthly (0.75% a month), over 20 years: 240 monthly payments. The bank asks one question she had not thought about: does she want to pay at the end of each month, or at the start?</p>' +
      '<div class="tally" aria-label="Monthly payment on a 50 lakh loan">' +
      row('Pay at the end of each month', rs(emiEnd), 'An ordinary annuity: the first payment is one month after she gets the money') +
      row('Pay at the start of each month', rs(emiStart), 'An annuity due: every payment is one month earlier, so each is worth 0.75% more to the bank') +
      row('Difference each month', rs(emiEnd - emiStart), 'The start-of-month payment is the end-of-month one divided by 1.0075', true) +
      '</div>' +
      '<p>Nothing else changed: same loan, same rate, same 240 payments. Paying earlier means the bank gets its money sooner, so it asks for less each time. That is the whole of time value: a rupee today is worth more than a rupee next month, because today’s rupee can earn interest in the meantime.</p>' +
      '<p style="margin-bottom:0">Three questions settle almost every time-value problem: when does each cash flow happen, what is the rate for one period, and how many periods are there? Mixing a yearly rate with monthly periods, or end-of-period with start-of-period payments, causes most wrong answers.</p></div>'],
    builder: [mount]
  };
  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  const n2 = v => v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">Five yearly payments of 1,000. Choose when they fall and how the rate compounds, and the table discounts each payment back to today, one step at a time.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      '<div class="field"><span class="lbl">Payments fall at</span><div class="seg" role="group" aria-label="Payments fall at"><button type="button" data-due="0" aria-pressed="true">End of each year</button><button type="button" data-due="1" aria-pressed="false">Start of each year</button></div></div>' +
      '<div class="field"><span class="lbl" id="tvLbl">The stated rate compounds</span><div class="seg" role="group" aria-label="Compounding"><button type="button" data-m="1" aria-pressed="true">Yearly</button><button type="button" data-m="4" aria-pressed="false">Quarterly</button><button type="button" data-m="12" aria-pressed="false">Monthly</button></div></div>' +
      rng('tvR', 'Stated annual rate', 2, 14, 0.5, 8) +
      '</div><div><div class="results" id="tvRes"></div></div></div>' +
      '<table class="data tight" style="margin-top:12px"><thead><tr><th>Year</th><th>Amount</th><th>Discount factor</th><th>Value today</th></tr></thead><tbody id="tvRows"></tbody></table>' +
      '<p class="small" id="tvNote" style="margin-top:12px"></p></div></div>';
    const q = s => el.querySelector(s);
    let due = false, m = 1;
    const draw = () => {
      const stated = +q('#tvR').value / 100, e = ear(stated, m);
      q('#tvRO').textContent = (stated * 100).toFixed(1) + '%';
      q('#tvLbl').textContent = 'The ' + (stated * 100).toFixed(1) + '% stated rate compounds';
      let tot = 0, rows = '';
      for (let i = 0; i < 5; i++) { const t = due ? i : i + 1, df = Math.pow(1 + e, -t), v = 1000 * df; tot += v; rows += '<tr><td>' + (t === 0 ? '0 (now)' : t) + '</td><td>1,000</td><td>' + df.toFixed(4) + '</td><td>' + n2(v) + '</td></tr>'; }
      q('#tvRows').innerHTML = rows + '<tr style="font-weight:700"><td>Total</td><td>5,000</td><td></td><td>' + n2(tot) + '</td></tr>';
      q('#tvRes').innerHTML = stat('Value today', n2(tot), due ? 'annuity due' : 'ordinary annuity', true) + stat('Effective annual rate', (e * 100).toFixed(3) + '%', m === 1 ? 'same as the stated rate' : '(1 + ' + (stated * 100).toFixed(1) + '% ÷ ' + m + ')^' + m + ' − 1');
      q('#tvNote').textContent = (due ? 'Paid at the start of each year, every payment is one year closer, so the total is the end-of-year value × (1 + rate): ' + n2(pvAnnuity(1000, e, 5, false)) + ' × ' + (1 + e).toFixed(4) + '.' : 'Paid at the end of each year, the first payment is discounted for a full year.') +
        (m > 1 ? ' Compounding ' + (m === 4 ? 'quarterly' : 'monthly') + ' lifts the effective rate above the stated rate, so each payment is discounted a little more.' : '');
    };
    el.querySelectorAll('[data-due]').forEach(b => b.addEventListener('click', () => { due = b.dataset.due === '1'; el.querySelectorAll('[data-due]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }));
    el.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { m = +b.dataset.m; el.querySelectorAll('[data-m]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }));
    q('#tvR').addEventListener('input', draw); draw();
  }
})();
