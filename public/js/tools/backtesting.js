/* Topic: Backtesting and simulation (Level II). Plan path: spot the problem, then item set.
   A workbench where each bias in a made-up backtest can be fixed in turn, then four short backtests to diagnose. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const NAIVE = 18.4, MARKET = 8.5;
  const FIXES = [
    { k: 'surv', n: 'Add back companies that were delisted', d: 3.1, why: 'The first run used only companies still listed today. The failures, which a real investor would have held, were missing.' },
    { k: 'look', n: 'Use earnings only once they were published', d: 2.6, why: 'The first run used year-end earnings on the first day of the new year, months before companies reported them.' },
    { k: 'snoop', n: 'Allow for having tried 200 versions', d: 2.4, why: 'The rule shown was the best of 200 tried on the same data. Part of its edge is luck that will not repeat.' },
    { k: 'cost', n: 'Charge trading costs', d: 1.2, why: 'The strategy replaces most of its holdings every year. Commissions and price impact add up.' }
  ];
  const SPOT = [
    { t: 'A momentum backtest on the shares that make up a stock index today, run over the past 20 years.', a: 'surv', why: 'Today’s index members are the survivors. Firms that shrank, failed or were dropped are missing, which flatters the results.' },
    { t: 'A strategy that buys on the day a quarter ends, using that quarter’s reported sales growth.', a: 'look', why: 'Quarterly results come out weeks after the quarter ends, so nobody could have traded on them that day.' },
    { t: 'An analyst tests 500 combinations of signals, keeps the one with the best Sharpe ratio, and reports it with a t-stat of 2.1.', a: 'snoop', why: 'With 500 tries, a t-stat of 2.1 is easy to find by chance. The bar should be much higher, or the rule tested on fresh data.' },
    { t: 'A value strategy is built on data up to 2015 and then tested, unchanged, on 2016 to 2025, using point-in-time data that includes delisted firms.', a: 'none', why: 'Out-of-sample, point-in-time, with failed firms included: this is how a backtest should be run.' }
  ];
  const BIAS = { surv: 'Survivorship bias', look: 'Look-ahead bias', snoop: 'Data snooping', none: 'No obvious bias' };
  window.BT = { NAIVE, MARKET, FIXES, SPOT };

  C['l2-backtesting'] = {
    titles: { spot: 'Strip the biases out of a backtest', practice: 'Item set: Rohan’s value strategy' },
    spot: [mountBench, '<h3 style="margin:28px 0 6px">Name the bias</h3><p class="muted small" style="max-width:62ch">Four short backtests. Each has at most one bias.</p>', mountSpot],
    vignette:
      '<p style="margin-top:0"><strong>Rohan</strong> backtests a value strategy on Indian shares from 2006 to 2025. His universe is the companies in a broad market index today. Each year he forms portfolios on 1 April using earnings for the financial year that ended the day before, 31 March.</p>' +
      '<p style="margin-bottom:0">He tried 150 combinations of value measures and holding periods, and reports the best one, which beat the market by 7% a year.</p>'
  };

  function mountBench(el) {
    const on = {};
    el.innerHTML = '<p style="margin-top:0">Here is a made-up backtest of a strategy that buys the cheapest shares each year. Its first run looks superb. Fix one flaw at a time and watch the return shrink. The numbers are illustrative, but each flaw is real and common.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div style="display:grid;gap:8px" id="btFix"></div><div><div class="results" id="btRes"></div><p class="small" id="btWhy" style="margin-top:10px"></p></div></div></div></div>';
    const q = s => el.querySelector(s);
    const draw = (last) => {
      q('#btFix').innerHTML = FIXES.map(f => '<button type="button" class="btn small" data-f="' + f.k + '" aria-pressed="' + !!on[f.k] + '" style="justify-content:flex-start;text-align:left;white-space:normal;line-height:1.35;padding:8px 12px;min-height:40px;height:auto">' + (on[f.k] ? '✓ ' : '') + f.n + '</button>').join('');
      q('#btFix').querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => { on[b.dataset.f] = !on[b.dataset.f]; draw(b.dataset.f); }));
      const r = NAIVE - FIXES.reduce((a, f) => a + (on[f.k] ? f.d : 0), 0), n = FIXES.filter(f => on[f.k]).length;
      q('#btRes').innerHTML = '<div class="stat hl"><div class="k">Annual return in the backtest</div><div class="v">' + r.toFixed(1) + '%</div><div class="f">first run ' + NAIVE.toFixed(1) + '%; ' + n + ' of 4 flaws fixed</div></div>' +
        '<div class="stat"><div class="k">Edge over the market</div><div class="v">' + (r - MARKET >= 0 ? '+' : '−') + Math.abs(r - MARKET).toFixed(1) + ' points</div><div class="f">market ' + MARKET.toFixed(1) + '% a year</div></div>';
      const f = FIXES.find(x => x.k === last);
      q('#btWhy').textContent = f ? (on[f.k] ? f.why + ' Fixing it costs ' + f.d.toFixed(1) + ' points.' : 'Flaw put back.') + (n === 4 ? ' With every flaw fixed, almost all of the edge is gone.' : '') : 'Each button fixes one flaw.';
    };
    draw();
  }

  function mountSpot(el) {
    const picked = {};
    el.innerHTML = '<div id="btSpot" style="display:grid;gap:10px"></div>';
    const box = el.querySelector('#btSpot');
    const draw = () => {
      box.innerHTML = SPOT.map((s, i) => '<div class="panel" style="padding:12px"><p style="margin:0 0 8px">' + s.t + '</p><div class="btn-row" style="gap:6px">' +
        Object.keys(BIAS).map(k => '<button type="button" class="btn small" data-s="' + i + '" data-b="' + k + '" aria-pressed="' + (picked[i] === k) + '">' + BIAS[k] + '</button>').join('') + '</div>' +
        (picked[i] ? '<p class="small" style="margin:8px 0 0;color:' + (picked[i] === s.a ? '#1e5535' : '#7d2a22') + '">' + (picked[i] === s.a ? '<strong>Right.</strong> ' + s.why : 'Not this one. Ask what an investor could actually have known or held at the time.') + '</p>' : '') + '</div>').join('');
      box.querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => { picked[+b.dataset.s] = b.dataset.b; draw(); }));
    };
    draw();
  }
})();
