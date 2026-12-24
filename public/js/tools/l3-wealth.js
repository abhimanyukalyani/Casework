/* Topics: taxes and concentrated positions; index-based and active equity strategies (Level III). */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  const pc = v => (v * 100).toFixed(2) + '%';

  /* ---------- Taxes ---------- */
  const accrual = (r, t, n) => Math.pow(1 + r * (1 - t), n);
  const deferred = (r, t, n) => Math.pow(1 + r, n) - t * (Math.pow(1 + r, n) - 1);
  const exempt = (r, n) => Math.pow(1 + r, n);
  /* ---------- Active share ---------- */
  const activeShare = (wp, wb) => 0.5 * wp.reduce((s, w, i) => s + Math.abs(w - wb[i]), 0);
  window.L3W = { accrual, deferred, exempt, activeShare };

  C['l3-taxes-concentrated'] = {
    titles: { calculator: 'Compare three accounts over time', casefile: 'Rohan Shetty’s single-stock fortune' },
    calculator: [el => {
      el.innerHTML = '<p style="margin-top:0">₹100 earns the same pre-tax return in three accounts. In a <strong>taxable</strong> account the return is taxed every year. In a <strong>tax-deferred</strong> account the gain is taxed once, when the money comes out. In a <strong>tax-exempt</strong> account it is never taxed. The gap between them grows with time.</p>' +
        '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' + rng('txR', 'Pre-tax return', 2, 14, 0.5, 8) + rng('txT', 'Tax rate', 0, 45, 5, 30) + rng('txN', 'Years', 1, 40, 1, 20) +
        '</div><div><div class="results" id="txRes"></div></div></div><p class="small" id="txNote" style="margin-top:12px"></p></div></div>';
      const q = s => el.querySelector(s);
      const draw = () => {
        const r = +q('#txR').value / 100, t = +q('#txT').value / 100, n = +q('#txN').value;
        q('#txRO').textContent = (r * 100).toFixed(1) + '%'; q('#txTO').textContent = Math.round(t * 100) + '%'; q('#txNO').textContent = n;
        const a = accrual(r, t, n), d = deferred(r, t, n), e = exempt(r, n), ann = x => Math.pow(x, 1 / n) - 1;
        q('#txRes').innerHTML = stat('Taxed every year', '₹' + (100 * a).toFixed(0), 'after-tax return ' + pc(r * (1 - t)) + ' a year') + stat('Tax-deferred', '₹' + (100 * d).toFixed(0), 'works out at ' + pc(ann(d)) + ' a year') + stat('Tax-exempt', '₹' + (100 * e).toFixed(0), pc(r) + ' a year', true);
        q('#txNote').textContent = 'Taxed yearly, ' + pc(r) + ' becomes ' + pc(r * (1 - t)) + ' a year. Deferral lets the untaxed gain keep compounding, so its effective rate beats the taxed account more the longer the money stays in. The tax drag grows faster than the tax rate itself: here the taxable account ends with ' + (100 * (1 - (a - 1) / (e - 1))).toFixed(0) + '% less gain than the exempt one, against a ' + Math.round(t * 100) + '% tax rate.';
      };
      ['txR', 'txT', 'txN'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
    }],
    casefile: [el => window.CaseFile(el, {
      intro: 'A concentrated position mixes three problems: risk, tax and emotion. Read the file, then choose.',
      docs: [
        { title: 'Client profile', html: 'Rohan Shetty, 48, co-founded Udupi Software, now listed. His stake is worth ₹40 crore of his ₹50 crore wealth. He paid almost nothing for the shares, so selling triggers a large capital gains tax. He is still on the board.' },
        { title: 'Meeting notes', html: '“This company is my life’s work. I know it better than any fund manager.” He wants to fund a ₹5 crore house in three years and to be financially secure if the company stumbles.' }
      ],
      questions: [
        { ask: 'What is the main risk in Rohan’s position?', options: [
          { t: 'Concentration: 80% of his wealth rides on one company that also employs him', ok: true, why: 'His wealth and his career depend on the same company. One bad year could hit both.' },
          { t: 'Tax: the low cost basis', ok: false, why: 'The tax is a cost of fixing the problem, not the risk itself. Ignoring the risk to avoid tax is a common mistake.' },
          { t: 'Liquidity: listed shares are hard to sell', ok: false, why: 'Listed shares can be sold. As a board member he may face trading windows, but the deeper issue is concentration.' }
        ] },
        { ask: 'Which approach best reduces the risk without a large immediate tax bill?', options: [
          { t: 'Hedge part of the stake with a zero-cost collar, and sell in stages over several years', ok: true, why: 'The collar limits his downside now; staged sales spread the tax. Board-member trading rules must be followed. Other tools include exchange funds and prepaid variable forwards where available.' },
          { t: 'Sell everything this week and pay the tax', ok: false, why: 'It removes the risk but crystallises the whole tax bill at once, and may clash with insider trading windows. It also ignores his attachment, which makes him unlikely to agree.' },
          { t: 'Do nothing: he knows the company best', ok: false, why: 'Knowing a company well does not protect against risks outside his control. This is the overconfidence and familiarity he showed in the meeting.' }
        ] }
      ] })]
  };

  const BW = [0.25, 0.25, 0.25, 0.25], NAMES = ['Arun Foods', 'Bela Power', 'Chitra Steel', 'Dhruv Pharma'];
  C['l3-equity-strategies'] = {
    titles: { calculator: 'Measure how active a fund really is', written: 'Comment on a fund’s fees' },
    calculator: [el => {
      el.innerHTML = '<p style="margin-top:0">Active share measures how far a fund’s holdings differ from its benchmark: half the sum of the absolute weight differences. 0% is the index itself; 100% shares nothing with it. The benchmark here holds four stocks at 25% each. Set the fund’s weights.</p>' +
        '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' + [0, 1, 2].map(i => rng('as' + i, NAMES[i], 0, 100, 5, [45, 30, 15][i])).join('') + '<p class="small" id="as3" style="margin:4px 0 0"></p>' +
        '</div><div><div class="results" id="asRes"></div></div></div><p class="small" id="asNote" style="margin-top:12px"></p></div></div>';
      const q = s => el.querySelector(s);
      const draw = () => {
        let w = [0, 1, 2].map(i => +q('#as' + i).value / 100), tot = w[0] + w[1] + w[2];
        if (tot > 1) { const k = 1 / tot; w = w.map(x => x * k); }
        const w3 = Math.max(0, 1 - w[0] - w[1] - w[2]), wp = w.concat([w3]);
        [0, 1, 2].forEach(i => { q('#as' + i + 'O').textContent = Math.round(wp[i] * 100) + '%'; });
        q('#as3').textContent = NAMES[3] + ' gets the rest: ' + Math.round(w3 * 100) + '%.';
        const a = activeShare(wp, BW);
        q('#asRes').innerHTML = stat('Active share', Math.round(a * 100) + '%', '½ × Σ |fund weight − benchmark weight|', true) + stat('Overlap with the index', Math.round((1 - a) * 100) + '%', '100% − active share');
        q('#asNote').textContent = a < 0.2 ? 'This fund is close to the index. If it charges active fees, investors pay a lot for very little difference: a “closet indexer”.' : a > 0.8 ? 'This fund looks very different from its benchmark: a concentrated stock picker, which can beat or trail the index by a wide margin.' : 'A moderately active fund. Active share shows how different the holdings are; tracking error would show how much that difference moves returns.';
      };
      [0, 1, 2].forEach(i => q('#as' + i).addEventListener('input', draw)); draw();
    }],
    written: [el => window.Written(el, {
      prompt: 'A large-cap fund charges 1.8% a year. Its active share is 15% and its tracking error is 1.5%. In 50 words or fewer, comment on whether its fee is justified.',
      limit: 50,
      model: 'Probably not. An active share of 15% and tracking error of 1.5% mean it holds nearly the index, so it behaves like a closet indexer. Investors pay 1.8% for what an index fund offers far more cheaply, and the fee will likely leave them behind the benchmark.',
      points: ['Concludes the fee is likely not justified', 'Uses the low active share (15%) as evidence', 'Uses the low tracking error as evidence', 'Names it a closet indexer or compares it with a cheaper index fund', 'Notes the fee is likely to cause underperformance']
    })]
  };
})();
