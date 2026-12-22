/* Topic: Cash flow statement: indirect method (Level I). Plan path: builder, case, practice.
   First pick the sign of each adjustment yourself; then build a full CFO from two balance sheets. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  /* adj: { ni, dep, gain, dRec, dInv, dPay, dAccr }, changes as end minus start */
  const cfo = a => a.ni + (a.dep || 0) - (a.gain || 0) - (a.dRec || 0) - (a.dInv || 0) + (a.dPay || 0) + (a.dAccr || 0);
  window.CFI = { cfo };
  const N = { ni: 120, dep: 30, gain: 6, dRec: 95 - 80, dInv: 52 - 60, dPay: 49 - 40, dAccr: 10 - 12 };
  window.CFI.nila = N;
  const LINES = [
    { k: 'dep', t: 'Depreciation', v: 10, sign: 1, why: 'Depreciation is an expense that used no cash this year, so add it back.' },
    { k: 'rec', t: 'Accounts receivable went up', v: 8, sign: -1, why: 'Customers owe 8 more: sales were booked but the cash has not come in. Subtract.' },
    { k: 'pay', t: 'Accounts payable went up', v: 5, sign: 1, why: 'The firm owes suppliers 5 more: costs were booked but not yet paid in cash. Add.' }
  ];

  C['l1-cash-flow-indirect'] = {
    titles: { builder: 'Choose the sign of each adjustment', case: 'Build Nila Electricals’ operating cash flow', practice: 'Practice' },
    builder: [mountBuilder],
    case: [el => window.StepCase(el,
      '<p style="margin-top:0">Nila Electricals reported net income of 120 (₹ lakh) this year, after depreciation of 30 and a gain of 6 on selling an old machine. Its balance sheets show, from last year to this year:</p>' +
      '<table class="data tight"><thead><tr><th></th><th>Last year</th><th>This year</th></tr></thead><tbody><tr><td>Accounts receivable</td><td>80</td><td>95</td></tr><tr><td>Inventory</td><td>60</td><td>52</td></tr><tr><td>Accounts payable</td><td>40</td><td>49</td></tr><tr><td>Wages owed to staff</td><td>12</td><td>10</td></tr></tbody></table>',
      [
        { ask: 'Total of the non-cash adjustments (depreciation and the gain)?', ans: N.dep - N.gain, tol: 0.006, dp: 0,
          wrong: [{ v: 36, msg: 'The gain is subtracted. The cash from the sale belongs in investing activities, so take the gain out of net income.' }, { v: 30, msg: 'Take out the gain on the machine as well: it is in net income but is not operating cash.' }],
          hint: 'Add back depreciation; subtract the gain on sale.', show: '30 − 6' },
        { ask: 'Effect of the change in receivables on cash flow?', ans: -N.dRec, tol: 0.006, dp: 0,
          wrong: [{ v: 15, msg: 'Receivables rose, so cash collected was less than sales. That is a subtraction.' }],
          hint: 'An increase in a current asset uses cash.', show: '−(95 − 80)' },
        { ask: 'Effect of the change in inventory?', ans: -N.dInv, tol: 0.006, dp: 0,
          wrong: [{ v: -8, msg: 'Inventory fell, so the firm sold stock it had already paid for. That releases cash: add it.' }],
          hint: 'A decrease in a current asset frees cash.', show: '−(52 − 60)' },
        { ask: 'Combined effect of payables and wages owed?', ans: N.dPay + N.dAccr, tol: 0.006, dp: 0,
          wrong: [{ v: -7, msg: 'The signs are flipped. A rise in payables keeps cash in the firm (+9); a fall in wages owed means it paid out more (−2).' }, { v: 11, msg: 'Wages owed fell, so the firm paid staff more cash than the expense: that is −2, not +2.' }],
          hint: 'An increase in a current liability adds cash; a decrease uses it.', show: '(49 − 40) + (10 − 12)' },
        { ask: 'Cash flow from operations?', ans: cfo(N), tol: 0.006, dp: 0,
          wrong: [{ v: 156, msg: 'This adds the gain instead of subtracting it.' }, { v: 120, msg: 'Start from net income of 120, then make all the adjustments above.' }],
          hint: 'Net income + non-cash adjustments + working-capital changes.', show: '120 + 24 − 15 + 8 + 7' }
      ], end => { end.innerHTML = '<p class="small" style="margin:0">Nila’s operating cash flow of 144 beats its net income of 120, mostly thanks to depreciation. Its working-capital changes happened to cancel out: the 15 tied up in customer credit was matched by stock run down (8) and extra supplier credit (9, less 2 paid to staff).</p>'; })]
  };

  function mountBuilder(el) {
    el.innerHTML = '<p style="margin-top:0">The indirect method starts from net income and asks of each line: did this move cash the way the income statement says? Choose Add or Less for each line, then check. Net income is 50.</p>' +
      '<div class="tool"><div class="tool-body"><table class="data tight"><thead><tr><th>Line</th><th>Amount</th><th>Add or less?</th></tr></thead><tbody>' +
      '<tr><td>Net income</td><td>50</td><td>start here</td></tr>' +
      LINES.map(l => '<tr><td>' + l.t + '</td><td>' + l.v + '</td><td><div class="seg" role="group" aria-label="' + l.t + '"><button type="button" data-l="' + l.k + '" data-s="1" aria-pressed="false">Add</button><button type="button" data-l="' + l.k + '" data-s="-1" aria-pressed="false">Less</button></div></td></tr>').join('') +
      '</tbody></table><div class="btn-row" style="margin-top:12px"><button type="button" class="btn" id="cfCheck">Check my signs</button></div><div id="cfOut" style="margin-top:12px"></div></div></div>';
    const pick = {};
    el.querySelectorAll('[data-l]').forEach(b => b.addEventListener('click', () => {
      pick[b.dataset.l] = +b.dataset.s;
      el.querySelectorAll('[data-l="' + b.dataset.l + '"]').forEach(x => x.setAttribute('aria-pressed', x === b));
    }));
    el.querySelector('#cfCheck').addEventListener('click', () => {
      const out = el.querySelector('#cfOut');
      if (LINES.some(l => !pick[l.k])) { out.innerHTML = '<p class="small" style="margin:0">Choose add or subtract for every line first.</p>'; return; }
      const total = 50 + LINES.reduce((s, l) => s + pick[l.k] * l.v, 0), right = LINES.filter(l => pick[l.k] === l.sign).length;
      out.innerHTML = '<p style="margin:0 0 8px"><strong>' + right + ' of ' + LINES.length + ' signs right.</strong> Your total: ' + (total < 0 ? '−' : '') + Math.abs(total) + '. ' + (right === LINES.length ? 'Cash flow from operations is 57.' : 'The right total is 57.') + '</p>' +
        '<ul class="small" style="margin:0;padding-left:0;list-style:none">' + LINES.map(l => '<li style="margin-bottom:4px">' + (pick[l.k] === l.sign ? '✓ ' : '✗ ') + l.why + '</li>').join('') + '</ul>' +
        '<p class="small" style="margin:8px 0 0">The rule that settles every working-capital line: a rise in a current asset uses cash (subtract); a rise in a current liability provides cash (add). Falls work the other way.</p>';
    });
  }
})();
