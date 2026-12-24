/* Topic: Inventory: FIFO, LIFO and weighted average (Level I). Plan path: story, calculator, practice.
   A paint shop's two batches show how one cost-flow choice moves COGS, profit and ending stock at once. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  function cogs(method, batches, sold) {
    const units = batches.reduce((s, b) => s + b[0], 0), cost = batches.reduce((s, b) => s + b[0] * b[1], 0);
    const n = Math.min(sold, units);
    let c = 0;
    if (method === 'avg') c = cost / units * n;
    else { const order = method === 'fifo' ? batches : batches.slice().reverse(); let left = n; order.forEach(b => { const k = Math.min(left, b[0]); c += k * b[1]; left -= k; }); }
    return { cogs: c, ending: cost - c, units, cost };
  }
  window.INV = { cogs };
  const row = (a, b, c, strong) => '<div class="tally-row' + (strong ? ' total' : '') + '"><span>' + a + '</span><span class="tnum">' + b + '</span><small>' + c + '</small></div>';

  C['l1-inventory'] = {
    titles: { story: 'Sana sells 150 tins of paint', calculator: 'Switch the method and watch three numbers move', practice: 'Practice' },
    story: ['<div class="story"><p style="margin-top:0">Sana runs a paint shop. In March she buys 100 tins at ₹10 each. In April the price rises and she buys 100 more at ₹12. By the end of the quarter she has sold 150 tins. The tins are identical, so which ones did she sell? The accounts have to assume an order, and the assumption changes her profit.</p>' +
      '<div class="tally" aria-label="Cost of the 150 tins sold">' +
      row('FIFO: first in, first out', '₹1,600', 'All 100 March tins at 10, then 50 April tins at 12. The 50 left on the shelf cost 12 each: ₹600') +
      row('LIFO: last in, first out', '₹1,700', 'All 100 April tins at 12, then 50 March tins at 10. The 50 left cost 10 each: ₹500') +
      row('Weighted average', '₹1,650', 'All 200 tins cost ₹2,200, so ₹11 each. 150 × 11; the 50 left are worth ₹550') +
      '</div>' +
      '<p>Whatever the method, the total is the same: cost of goods sold plus ending stock always equals the ₹2,200 she paid. The method only decides how that total splits between this quarter’s expense and the stock carried forward.</p>' +
      '<p style="margin-bottom:0">When prices are rising, FIFO matches old, cheap costs with today’s sales, so profit and ending stock look higher. LIFO charges the newest, dearer costs, so profit is lower, and so is the tax bill where LIFO is allowed. IFRS does not allow LIFO; US GAAP does.</p></div>'],
    calculator: [mount]
  };
  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  const r0 = v => '₹' + Math.round(v).toLocaleString('en-IN');
  const NAMES = { fifo: 'FIFO', lifo: 'LIFO', avg: 'Weighted average' };

  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">Sana’s first batch is 100 tins at ₹10. Set the price of the second batch of 100 and how many tins she sells at ₹20 each, then switch the method.</p>' +
      '<div class="tool"><div class="tool-body"><div class="field" style="margin-bottom:14px"><span class="lbl">Cost-flow method</span><div class="seg" role="group" aria-label="Cost-flow method">' +
      ['fifo', 'lifo', 'avg'].map((k, i) => '<button type="button" data-m="' + k + '" aria-pressed="' + (i === 0) + '">' + (k === 'avg' ? 'Average' : NAMES[k]) + '</button>').join('') + '</div></div>' +
      '<div class="tool-grid"><div class="fields">' + rng('ivP', 'Price of the second batch (₹)', 6, 16, 0.5, 12) + rng('ivS', 'Tins sold', 0, 200, 10, 150) +
      '</div><div><div class="results" id="ivRes"></div></div></div>' +
      '<table class="data tight" style="margin-top:12px"><thead><tr><th>Method</th><th>COGS</th><th>Ending stock</th><th>Gross profit</th></tr></thead><tbody id="ivRows"></tbody></table>' +
      '<p class="small" id="ivNote" style="margin-top:12px"></p></div></div>';
    const q = s => el.querySelector(s);
    let m = 'fifo';
    const draw = () => {
      const p2 = +q('#ivP').value, sold = +q('#ivS').value, B = [[100, 10], [100, p2]], rev = sold * 20;
      q('#ivPO').textContent = p2.toFixed(1); q('#ivSO').textContent = sold;
      const r = cogs(m, B, sold);
      q('#ivRes').innerHTML = stat('Cost of goods sold', r0(r.cogs), NAMES[m]) + stat('Ending stock', r0(r.ending), (200 - sold) + ' tins left') + stat('Gross profit', r0(rev - r.cogs), r0(rev) + ' sales − COGS', true) +
        stat('COGS + ending stock', r0(r.cogs + r.ending), 'always what she paid');
      q('#ivRows').innerHTML = ['fifo', 'lifo', 'avg'].map(k => { const x = cogs(k, B, sold); return '<tr' + (k === m ? ' style="font-weight:700;background:var(--blue-50)"' : '') + '><td>' + NAMES[k] + '</td><td>' + r0(x.cogs) + '</td><td>' + r0(x.ending) + '</td><td>' + r0(rev - x.cogs) + '</td></tr>'; }).join('');
      q('#ivNote').textContent = sold === 0 || sold === 200 ? 'When she sells none or all of the tins, every method gives the same answer: the order only matters for what is left on the shelf.' :
        p2 > 10 ? 'Prices rose, so FIFO shows the highest profit and the most valuable ending stock, and LIFO the lowest. LIFO’s ending stock is valued at old prices, which can leave the balance sheet out of date.' :
        p2 < 10 ? 'Prices fell, so the order reverses: LIFO now shows the higher profit and FIFO the lower.' :
        'With no change in price, all three methods agree.';
    };
    el.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { m = b.dataset.m; el.querySelectorAll('[data-m]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }));
    ['ivP', 'ivS'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
  }
})();
