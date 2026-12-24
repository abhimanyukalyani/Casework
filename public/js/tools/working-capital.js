/* Topic: Working capital and the cash conversion cycle (Level I). Plan path: story, then calculator.
   A shopkeeper's timeline shows which days add and which subtract, then a cash-cycle simulator. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const ccc = (dio, dso, dpo) => dio + dso - dpo;
  const days = (bal, annual) => bal / annual * 365;
  const tied = (annualCost, cycle) => annualCost / 365 * cycle;
  window.WC = { ccc, days, tied };
  const row = (a, b, c, strong) => '<div class="tally-row' + (strong ? ' total' : '') + '"><span>' + a + '</span><span class="tnum">' + b + '</span><small>' + c + '</small></div>';

  C['l1-working-capital'] = {
    titles: { story: 'Ravi’s hardware shop waits for its cash', calculator: 'Run the shop’s cash cycle' },
    story: ['<div class="story"><p style="margin-top:0">Ravi runs a hardware shop. On day 0 a lorry delivers a batch of tools. His supplier gives him 40 days to pay. The tools sit on his shelves for 45 days before they sell, and his building-contractor customers then take 30 days to pay him.</p>' +
      '<div class="tally" aria-label="Ravi’s cash cycle, in days">' +
      row('Tools sit on the shelf', '45 days', 'Days of inventory: cash is tied up in stock') +
      row('Customers take to pay', '+30 days', 'Days of receivables: the sale is made, but the cash has not arrived') +
      row('Supplier lets him wait', '−40 days', 'Days of payables: the supplier funds part of the wait') +
      row('Cash conversion cycle', '35 days', 'From the day Ravi pays the supplier (day 40) to the day his customers pay him (day 75)', true) +
      '</div>' +
      '<p>Inventory days and receivable days <strong>add</strong>, because each one is time Ravi waits for cash. Payable days <strong>subtract</strong>, because each one is time the supplier waits instead of Ravi. For those 35 days Ravi has paid out but not yet been paid, and he has to fund the gap himself, from his own cash or a bank overdraft.</p>' +
      '<p style="margin-bottom:0">A shorter cycle frees cash. But each way of shortening it has a cost: thin stock can mean lost sales, tight credit can drive customers away, and paying suppliers late can cost an early-payment discount or the relationship.</p></div>'],
    calculator: [mount]
  };
  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  const sg = v => (v < 0 ? '−' : '') + Math.abs(v);

  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">Ravi’s cost of goods is ₹36.5 lakh a year, about ₹10,000 a day. Each day added to the cycle ties up roughly another day’s cost of goods. Move the three levers and watch the cash gap open or close.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      rng('wcI', 'Days of inventory', 10, 90, 1, 45) + rng('wcR', 'Days of receivables', 0, 60, 1, 30) + rng('wcP', 'Days of payables', 0, 90, 1, 40) +
      '</div><div><div class="results" id="wcRes"></div></div></div><div style="margin:12px auto 0;max-width:560px" id="wcPlot"></div><p class="small" id="wcNote" style="margin-top:12px"></p></div></div>';
    const q = s => el.querySelector(s);
    const draw = () => {
      const i = +q('#wcI').value, r = +q('#wcR').value, p = +q('#wcP').value, c = ccc(i, r, p), t = tied(3650000, c);
      q('#wcIO').textContent = i; q('#wcRO').textContent = r; q('#wcPO').textContent = p;
      q('#wcRes').innerHTML = stat('Cash conversion cycle', sg(c) + ' days', i + ' + ' + r + ' − ' + p, true) + stat('Cash tied up, roughly', (t < 0 ? '−' : '') + '₹' + Math.abs(t / 100000).toFixed(1) + ' lakh', '₹10,000 a day × ' + sg(c) + ' days');
      const end = Math.max(i + r, p, 1), W = 300, L = 8, R = 8, sx = d => L + d / end * (W - L - R);
      let svg = '<svg class="chart" viewBox="0 0 ' + W + ' 150" role="img" aria-label="Timeline of the cash cycle">';
      svg += '<rect x="' + sx(0) + '" y="20" width="' + (sx(i) - sx(0)) + '" height="22" fill="#d6e4f2"/><text x="' + sx(i / 2) + '" y="35" text-anchor="middle">On the shelf</text>';
      svg += '<rect x="' + sx(i) + '" y="20" width="' + (sx(i + r) - sx(i)) + '" height="22" fill="#a9c6e3"/>' + (r >= 12 ? '<text x="' + sx(i + r / 2) + '" y="35" text-anchor="middle">Credit</text>' : '');
      svg += '<rect x="' + sx(0) + '" y="58" width="' + (sx(p) - sx(0)) + '" height="22" fill="#e8e2d4"/><text x="' + sx(Math.min(p, end) / 2) + '" y="73" text-anchor="middle">' + (p >= 20 ? 'Supplier waits' : '') + '</text>';
      if (c > 0) svg += '<rect x="' + sx(p) + '" y="96" width="' + (sx(i + r) - sx(p)) + '" height="22" fill="#b5473a" opacity="0.85"/><text x="' + sx(p + c / 2) + '" y="111" text-anchor="middle" style="fill:#fff;font-weight:600">' + c + ' days</text>';
      else if (c < 0) svg += '<rect x="' + sx(i + r) + '" y="96" width="' + (sx(p) - sx(i + r)) + '" height="22" fill="#2f7d4f" opacity="0.85"/><text x="' + sx(i + r - c / 2) + '" y="111" text-anchor="middle" style="fill:#fff;font-weight:600">' + -c + ' days</text>';
      svg += '<text x="' + sx(0) + '" y="140">Day 0</text><text x="' + (W - R) + '" y="140" text-anchor="end">Day ' + end + '</text></svg>';
      q('#wcPlot').innerHTML = svg + '<p class="small" style="margin:4px 0 0">Top: stock on the shelf, then customer credit. Middle: the supplier’s credit. Bottom: ' + (c > 0 ? 'the cash gap Ravi has to fund.' : c < 0 ? 'customers pay before the supplier has to be paid, so suppliers fund the shop.' : 'no gap: customers pay on the day the supplier is due.') + '</p>';
      q('#wcNote').textContent = c < 0 ? 'A negative cycle means suppliers are funding the business, which is how many supermarkets work: they sell for cash in days but pay suppliers in weeks.' :
        'Every day cut from the cycle frees about ₹10,000. Selling stock faster and collecting sooner both shorten it; paying suppliers later does too, but at the cost of any early-payment discount.';
    };
    ['wcI', 'wcR', 'wcP'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
  }
})();
