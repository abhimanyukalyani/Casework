/* Topic: Forward pricing and no-arbitrage (Level I). Plan path: arbitrage game, then short items.
   Five fixed rounds, each hand-checked in tests. The player decides the trade, then the profit. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const ROUNDS = [
    { name: 'A share that pays nothing', S: 100, r: 0.05, T: 1, pvIncome: 0, mkt: 108, unit: '',
      facts: 'Share price 100. Borrowing and lending at 5% a year. One-year forward quoted at 108.',
      working: '100 × 1.05 = 105.00' },
    { name: 'A six-month forward', S: 50, r: 0.04, T: 0.5, pvIncome: 0, mkt: 50.5, unit: '',
      facts: 'Share price 50, no dividends. 4% a year. Six-month forward quoted at 50.50.',
      working: '50 × 1.04^0.5 = 50.99' },
    { name: 'A share with a dividend', S: 200, r: 0.06, T: 1, pvIncome: 4 / Math.pow(1.06, 0.5), mkt: 207.88, unit: '',
      facts: 'Share price 200. It pays a dividend of 4 in six months. 6% a year. One-year forward quoted at 207.88.',
      working: '(200 − 4 ÷ 1.06^0.5) × 1.06 = (200 − 3.885) × 1.06 = 207.88' },
    { name: 'An equity index', S: 1000, r: 0.03, T: 1, pvIncome: 15, mkt: 1030, unit: '',
      facts: 'Index at 1,000. Dividends worth 15 today will be paid over the year. 3% a year. One-year futures price 1,030.',
      working: '(1,000 − 15) × 1.03 = 1,014.55' },
    { name: 'A currency forward', S: 83, rPrice: 0.07, rBase: 0.04, T: 1, mkt: 84.5, unit: ' INR',
      facts: 'Spot USD/INR 83.00 (rupees per dollar). Rupee rate 7%, dollar rate 4%. One-year forward quoted at 84.50.',
      working: '83 × 1.07 ÷ 1.04 = 85.39' }
  ];
  const fair = R => R.rPrice != null ? window.DV.fxForward(R.S, R.rPrice, R.rBase, R.T) : window.DV.forwardPrice(R.S, R.r, R.T, R.pvIncome);
  window.FWDGAME = { ROUNDS, fair };

  C['l1-forward-pricing'] = {
    titles: { arbitrage: 'Spot the mispriced forward', practice: 'Three short items' },
    arbitrage: [mountGame]
  };

  function mountGame(el) {
    let i = 0, score = 0, stage = 'pick';
    el.innerHTML = '<p style="margin-top:0">A forward price isn’t a guess about the future. It is the cost of buying the asset today and carrying it to delivery. When the quoted price differs from that cost, you can lock in a riskless profit. Five rounds: decide the trade, then the profit.</p>' +
      '<div class="tool"><div class="tool-body" id="fgBody"></div></div>';
    const body = el.querySelector('#fgBody');
    const money = x => x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    function draw(msg) {
      if (i >= ROUNDS.length) {
        body.innerHTML = '<h3 style="margin:0 0 6px">You got ' + score + ' of ' + ROUNDS.length + ' trades right</h3><p>The rule never changes: compare the quoted price with the cost of carry. Quoted too high, buy the asset and sell the forward. Quoted too low, sell the asset short and buy the forward.</p><button class="btn" id="fgAgain">Play again</button>';
        body.querySelector('#fgAgain').addEventListener('click', () => { i = 0; score = 0; stage = 'pick'; draw(); });
        return;
      }
      const R = ROUNDS[i], F = fair(R), gap = R.mkt - F, side = Math.abs(gap) < 0.005 ? 'none' : gap > 0 ? 'carry' : 'reverse';
      let h = '<p class="eyebrow" style="margin:0 0 6px">Round ' + (i + 1) + ' of ' + ROUNDS.length + ' · ' + R.name + '</p><p style="font-weight:500">' + R.facts + '</p>';
      if (stage === 'pick') {
        h += '<p class="small muted">Which trade locks in a profit?</p><div class="opts" style="display:grid;gap:8px">' +
          [['carry', 'Buy the asset with borrowed money and sell the forward'], ['reverse', 'Sell the asset short, invest the cash and buy the forward'], ['none', 'Neither: the forward is fairly priced']]
            .map(([k, t]) => '<button type="button" class="btn" style="justify-content:flex-start;text-align:left" data-pick="' + k + '">' + t + '</button>').join('') + '</div>';
      } else {
        h += '<div class="callout ' + (msg.ok ? 'ok' : 'bad') + '" style="margin-bottom:12px">' + msg.text + '</div>' +
          '<div class="table-scroll"><table class="data"><tbody>' +
          '<tr><td>No-arbitrage forward price</td><td class="formula" style="border:0;background:none;padding:9px 10px">' + R.working + '</td><td class="r"><strong>' + money(F) + R.unit + '</strong></td></tr>' +
          '<tr><td>Quoted price</td><td></td><td class="r">' + money(R.mkt) + R.unit + '</td></tr>' +
          '<tr><td>' + (side === 'none' ? 'Gap' : 'Profit at delivery, per unit') + '</td><td>' + (side === 'carry' ? 'quoted − fair' : side === 'reverse' ? 'fair − quoted' : '') + '</td><td class="r"><strong>' + money(Math.abs(gap)) + R.unit + '</strong></td></tr>' +
          '</tbody></table></div>' +
          (side === 'carry' ? '<p class="small" style="margin-top:10px">At delivery you hand over the asset for the quoted price, then repay the loan and its interest' + (R.pvIncome ? ', which the dividends you received have partly paid down' : '') + '. What is left is the gap.</p>'
            : side === 'reverse' ? '<p class="small" style="margin-top:10px">' + (R.rPrice != null ? 'Here you borrow dollars, sell them for rupees and invest the rupees at 7%, then buy the dollars back cheaply through the forward to repay the loan.' : 'Your invested cash grows to the fair price, and you buy the asset back through the forward for less to close the short.') + '</p>' : '') +
          '<button class="btn primary" id="fgNext" style="margin-top:6px">' + (i + 1 < ROUNDS.length ? 'Next round' : 'See your score') + '</button>';
      }
      body.innerHTML = h;
      body.querySelectorAll('[data-pick]').forEach(b => b.addEventListener('click', () => {
        const ok = b.dataset.pick === side;
        if (ok) score++;
        const why = side === 'none' ? 'The quoted price equals the cost of carry, so there is nothing to lock in.' :
          side === 'carry' ? 'The forward is quoted above the cost of carrying the asset, so sell the expensive forward and buy the cheap asset.' :
          'The forward is quoted below the cost of carry, so buy the cheap forward and sell the asset.';
        stage = 'result'; draw({ ok, text: (ok ? '<strong>Right.</strong> ' : '<strong>Not this time.</strong> ') + why });
      }));
      const nx = body.querySelector('#fgNext');
      if (nx) nx.addEventListener('click', () => { i++; stage = 'pick'; draw(); });
    }
    draw();
  }
})();
