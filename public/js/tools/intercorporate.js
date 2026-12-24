/* Topic: Intercorporate investments and business combinations (Level II). Plan path: builder, then item set.
   Narmada Textiles buys 15%, 30% or 80% of Tapti Dyes. Predict the method, then see each statement change. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  /* Tapti Dyes: book net assets 800, fair value 1,000 (plant worth 200 more, 10 years left). Net income 150, dividends 50. */
  const T = { book: 800, fv: 1000, uplift: 200, life: 10, ni: 150, div: 50 };
  const STAKES = {
    15: { pct: 0.15, paid: 150, method: 'fv' },
    30: { pct: 0.30, paid: 330, method: 'eq' },
    80: { pct: 0.80, paid: 900, method: 'con', nciFair: 225 }
  };
  function calc(k) {
    const s = STAKES[k], p = s.pct;
    if (s.method === 'fv') return { divInc: p * T.div, endFV: 165, gain: 165 - s.paid };
    if (s.method === 'eq') {
      const shareFV = p * T.fv, gw = s.paid - shareFV, extraDep = p * T.uplift / T.life, inc = p * T.ni - extraDep, divRec = p * T.div;
      return { shareFV, gw, extraDep, inc, divRec, end: s.paid + inc - divRec };
    }
    const gwPartial = s.paid - p * T.fv, gwFull = s.paid + s.nciFair - T.fv, niAdj = T.ni - T.uplift / T.life;
    return { gwPartial, gwFull, nciPartial: (1 - p) * T.fv, nciFull: s.nciFair, niAdj, nciNI: (1 - p) * niAdj, parentNI: p * niAdj };
  }
  window.ICI = { T, STAKES, calc };

  const METHODS = { fv: 'Fair value (a financial asset)', eq: 'Equity method', con: 'Consolidation' };
  const WHY = {
    fv: 'At 15% there is usually no significant influence. The stake is a financial asset carried at fair value; Narmada books dividends and, here, changes in fair value through profit or loss.',
    eq: 'At 30% Narmada usually has significant influence (20% to 50%), so it uses the equity method: one line on the balance sheet, and its share of Tapti’s profit, less the extra depreciation on the fair value uplift, in its income.',
    con: 'Above 50% Narmada controls Tapti, so it consolidates: all of Tapti’s assets and liabilities at fair value, goodwill, and a non-controlling interest for the 20% it does not own.'
  };

  C['l2-intercorporate'] = {
    titles: { builder: 'Raise the stake and watch the method change', practice: 'Item set: Narmada buys into Tapti' },
    builder: [mount],
    vignette:
      '<p style="margin-top:0"><strong>Narmada Textiles</strong> is buying into <strong>Tapti Dyes</strong>, whose net assets have a book value of 800 and a fair value of 1,000. The 200 difference is plant with 10 years of life left. This year Tapti will earn 150 and pay dividends of 50.</p>' +
      '<p style="margin-bottom:0">Option A: pay 330 for 30%, giving significant influence. Option B: pay 900 for 80%, giving control. Under option B the fair value of the 20% non-controlling interest is 225.</p>'
  };

  function mount(el) {
    const st = { k: null, guessed: {}, full: false };
    el.innerHTML = '<p style="margin-top:0">Tapti Dyes has net assets with a book value of 800 and a fair value of 1,000; the 200 difference is plant with 10 years left. This year Tapti earns 150 and pays dividends of 50. Choose how much Narmada buys. Before the numbers appear, say which method it must use.</p>' +
      '<div class="tool"><div class="tool-body"><div class="field"><span class="lbl">Narmada buys</span><div class="seg" role="group" aria-label="Stake"><button type="button" data-k="15" aria-pressed="false">15% for 150</button><button type="button" data-k="30" aria-pressed="false">30% for 330</button><button type="button" data-k="80" aria-pressed="false">80% for 900</button></div></div><div id="icBody" style="margin-top:12px"><p class="muted small">Pick a stake to start.</p></div></div></div>';
    const body = el.querySelector('#icBody');
    el.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => { st.k = b.dataset.k; el.querySelectorAll('[data-k]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); draw(); }));
    const n = v => (v < -0.004 ? '−' : '') + Math.abs(v).toLocaleString('en-US', { maximumFractionDigits: 2 });
    function draw(msg) {
      const k = st.k, s = STAKES[k];
      if (!st.guessed[k]) {
        body.innerHTML = '<p style="margin:0 0 8px;font-weight:500">Narmada now owns ' + (s.pct * 100) + '% of Tapti. Which method?</p><div class="btn-row" style="gap:6px">' +
          Object.keys(METHODS).map(m => '<button type="button" class="btn small" data-g="' + m + '">' + METHODS[m] + '</button>').join('') + '</div>' +
          (msg ? '<p class="small" role="status" style="margin:8px 0 0;color:#7d2a22">' + msg + '</p>' : '');
        body.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => {
          if (b.dataset.g === s.method) { st.guessed[k] = true; draw(); }
          else draw('Not at ' + (s.pct * 100) + '%. ' + (s.pct < 0.2 ? 'Below 20% there is usually no significant influence.' : s.pct <= 0.5 ? 'Between 20% and 50% there is usually significant influence but not control.' : 'Above 50% Narmada controls Tapti.'));
        }));
        return;
      }
      const c = calc(k);
      let h = '<div class="callout ok" style="margin-bottom:12px"><strong>' + METHODS[s.method] + '.</strong> ' + WHY[s.method] + '</div>';
      const tbl = rows => '<div class="table-scroll"><table class="data tight"><tbody>' + rows.map(r => '<tr' + (r[2] ? ' style="font-weight:600"' : '') + '><td>' + r[0] + '</td><td class="r">' + r[1] + '</td></tr>').join('') + '</tbody></table></div>';
      if (s.method === 'fv') {
        h += '<div class="tool-grid"><div><h3 style="margin:0 0 6px;font-size:17px">Balance sheet</h3>' + tbl([['Investment in Tapti, at fair value', '165'], ['(cost 150; the stake is now worth 165)', '']]) + '</div>' +
          '<div><h3 style="margin:0 0 6px;font-size:17px">Profit or loss</h3>' + tbl([['Dividend income, 15% × 50', n(c.divInc)], ['Gain in fair value', n(c.gain)], ['Total', n(c.divInc + c.gain), 1]]) + '</div></div>' +
          '<p class="small" style="margin-top:10px">Tapti’s profit of 150 never reaches Narmada’s income. Only cash dividends and the stake’s price do.</p>';
      } else if (s.method === 'eq') {
        h += '<div class="tool-grid"><div><h3 style="margin:0 0 6px;font-size:17px">At purchase</h3>' + tbl([['Price paid', '330'], ['30% of fair value of net assets, 30% × 1,000', n(c.shareFV)], ['Goodwill, inside the investment', n(c.gw), 1]]) + '</div>' +
          '<div><h3 style="margin:0 0 6px;font-size:17px">This year</h3>' + tbl([['30% of Tapti’s profit, 30% × 150', '45'], ['Less extra depreciation, 30% × 200 ÷ 10', '−' + n(c.extraDep)], ['Equity income', n(c.inc), 1], ['Investment: 330 + ' + n(c.inc) + ' − dividends ' + n(c.divRec), n(c.end), 1]]) + '</div></div>' +
          '<p class="small" style="margin-top:10px">Dividends do not count as income here. They return part of the investment, so they lower its carrying amount.</p>';
      } else {
        const gw = st.full ? c.gwFull : c.gwPartial, nci = st.full ? c.nciFull : c.nciPartial;
        h += '<div class="field"><span class="lbl">Goodwill method</span><div class="seg" role="group" aria-label="Goodwill method"><button type="button" data-gw="0" aria-pressed="' + !st.full + '">Partial</button><button type="button" data-gw="1" aria-pressed="' + st.full + '">Full</button></div></div>' +
          '<div class="tool-grid" style="margin-top:10px"><div><h3 style="margin:0 0 6px;font-size:17px">At purchase</h3>' + tbl(st.full
            ? [['Price paid for 80%', '900'], ['Fair value of the 20% NCI', '225'], ['Less fair value of net assets', '−1,000'], ['Full goodwill', n(gw), 1], ['Non-controlling interest', n(nci)]]
            : [['Price paid for 80%', '900'], ['Less 80% × 1,000', '−800'], ['Partial goodwill', n(gw), 1], ['Non-controlling interest, 20% × 1,000', n(nci)]]) + '</div>' +
          '<div><h3 style="margin:0 0 6px;font-size:17px">This year</h3>' + tbl([['Tapti’s profit', '150'], ['Less depreciation on the 200 uplift', '−20'], ['Consolidated profit from Tapti', n(c.niAdj), 1], ['To the non-controlling interest, 20%', n(c.nciNI)], ['To Narmada’s shareholders, 80%', n(c.parentNI)]]) + '</div></div>' +
          '<p class="small" style="margin-top:10px">Every line of Tapti’s statements now sits in Narmada’s, at 100%. The non-controlling interest is part of equity. ' + (st.full ? 'Full goodwill, allowed under IFRS and required under US GAAP, uses the NCI’s fair value, so goodwill and NCI are both larger.' : 'Partial goodwill, an IFRS choice, measures NCI at its share of net assets, so goodwill covers only Narmada’s 80%.') + '</p>';
      }
      body.innerHTML = h;
      body.querySelectorAll('[data-gw]').forEach(b => b.addEventListener('click', () => { st.full = b.dataset.gw === '1'; draw(); }));
    }
  }
})();
