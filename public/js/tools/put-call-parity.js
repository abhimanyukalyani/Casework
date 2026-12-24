/* Topic: Option payoffs and put-call parity (Level I). Plan path: builder, then arbitrage game.
   Builder: combine calls, puts, the share and a bond and watch the payoff at expiry. Arbitrage: a parity checker. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const X = 100;
  const PAY = { call: s => Math.max(s - X, 0), put: s => Math.max(X - s, 0), stock: s => s, bond: () => X };
  const NAMES = [
    { k: '1,0,0,1', n: 'Fiduciary call: a call plus a bond that pays the strike' },
    { k: '0,1,1,0', n: 'Protective put: the share plus a put' },
    { k: '1,0,-1,1', n: 'Synthetic put: call, short share, bond' },
    { k: '0,1,1,-1', n: 'Synthetic call: put, share, borrow the strike' },
    { k: '-1,0,1,0', n: 'Covered call: the share, minus a call' },
    { k: '1,-1,0,0', n: 'Synthetic long forward: long call, short put' },
    { k: '1,-1,-1,1', n: 'Nothing left: the parity position nets to zero' }
  ];
  const GOALS = [
    { k: '1,0,0,1', t: 'Build a fiduciary call' },
    { k: '0,1,1,0', t: 'Build a protective put. Does its payoff match the fiduciary call?' },
    { k: '1,0,-1,1', t: 'Build a put without buying a put' }
  ];
  /* Parity check: returns both sides and the arbitrage */
  function parity(c, p, S, Xk, r, T) {
    const pvX = Xk / Math.pow(1 + r, T), fc = c + pvX, pp = p + S;
    return { pvX, fc, pp, gap: pp - fc, cheap: fc < pp ? 'fc' : fc > pp ? 'pp' : 'none' };
  }
  window.PCP = { parity, PAY };

  C['l1-put-call-parity'] = {
    titles: { builder: 'Build payoffs from four pieces', arbitrage: 'Find the arbitrage when parity breaks' },
    builder: [mountBuilder],
    arbitrage: [mountParity]
  };

  function mountBuilder(el) {
    const pos = { call: 0, put: 0, stock: 0, bond: 0 }, done = {};
    el.innerHTML = '<p style="margin-top:0">Every option strategy is built from four pieces: a call and a put with a strike of 100, the share, and a risk-free bond that pays 100 at expiry. Go long or short each one and watch the payoff at expiry.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      ['call', 'put', 'stock', 'bond'].map(k => '<div class="field"><span class="lbl">' + { call: 'Call, strike 100', put: 'Put, strike 100', stock: 'Share', bond: 'Bond paying 100' }[k] + '</span><div class="seg" role="group" aria-label="' + k + '">' +
        [[-1, 'Short'], [0, 'None'], [1, 'Long']].map(([v, l]) => '<button type="button" data-k="' + k + '" data-v="' + v + '" aria-pressed="' + (v === 0) + '">' + l + '</button>').join('') + '</div></div>').join('') +
      '<div class="panel blue" style="padding:12px"><p class="small" style="margin:0 0 6px;font-weight:600">Try these</p><ul id="pcGoals" style="margin:0;padding-left:18px;font-size:14px"></ul></div>' +
      '</div><div><p id="pcName" style="font-weight:600;color:var(--navy);margin:0 0 8px"></p><svg class="chart" id="pcChart" viewBox="0 0 560 280" role="img" aria-label="Payoff at expiry against the share price"></svg><p class="small muted" id="pcNote" style="margin-top:8px"></p></div></div></div></div>';
    el.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => {
      pos[b.dataset.k] = +b.dataset.v;
      el.querySelectorAll('[data-k="' + b.dataset.k + '"]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      draw();
    }));
    function draw() {
      const key = [pos.call, pos.put, pos.stock, pos.bond].join(','), found = NAMES.find(n => n.k === key);
      const any = Object.values(pos).some(Boolean);
      el.querySelector('#pcName').textContent = !any ? 'Pick a position to start.' : found ? found.n : 'Your own combination';
      if (GOALS.some(g => g.k === key)) done[key] = true;
      el.querySelector('#pcGoals').innerHTML = GOALS.map(g => '<li' + (done[g.k] ? ' class="fixed"' : '') + '>' + (done[g.k] ? '✓ ' : '') + g.t + '</li>').join('');
      const f = s => pos.call * PAY.call(s) + pos.put * PAY.put(s) + pos.stock * PAY.stock(s) + pos.bond * PAY.bond(s);
      const svg = el.querySelector('#pcChart'), W = 560, H = 280, L = 46, R = 12, T = 12, B = 34, lo = 50, hi = 150;
      const vals = []; for (let s = lo; s <= hi; s += 1) vals.push(f(s));
      let ymin = Math.min(0, ...vals), ymax = Math.max(20, ...vals); const pad = (ymax - ymin) * 0.08; ymin -= pad; ymax += pad;
      const Xs = s => L + (s - lo) / (hi - lo) * (W - L - R), Y = v => T + (ymax - v) / (ymax - ymin) * (H - T - B);
      let g = '';
      const step = Math.max(10, Math.ceil((ymax - ymin) / 5 / 10) * 10);
      for (let v = Math.ceil(ymin / step) * step; v <= ymax; v += step) g += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="' + (v === 0 ? '#d8ccb6' : '#efe8da') + '"/><text x="' + (L - 6) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + v + '</text>';
      [50, 75, 100, 125, 150].forEach(s => { g += '<text x="' + Xs(s) + '" y="' + (H - 16) + '" text-anchor="middle">' + s + '</text>'; });
      g += '<text x="' + ((L + W - R) / 2) + '" y="' + (H - 2) + '" text-anchor="middle">Share price at expiry</text>';
      g += '<line x1="' + Xs(100) + '" x2="' + Xs(100) + '" y1="' + T + '" y2="' + (H - B) + '" stroke="#c4dcf2" stroke-dasharray="3 3"/>';
      if (any) g += '<path d="' + vals.map((v, i) => (i ? 'L' : 'M') + Xs(lo + i).toFixed(1) + ' ' + Y(v).toFixed(1)).join('') + '" fill="none" stroke="#17324d" stroke-width="2.5"/>';
      svg.innerHTML = g;
      el.querySelector('#pcNote').textContent = !any ? '' : 'Payoff at 80: ' + f(80).toFixed(0) + '. At 100: ' + f(100).toFixed(0) + '. At 120: ' + f(120).toFixed(0) + '. Premiums are left out: this is what each position pays at expiry.';
    }
    draw();
  }

  function mountParity(el) {
    const s = { c: 8, p: 5, S: 100, X: 100, r: 5, T: 1 };
    el.innerHTML = '<p style="margin-top:0">A fiduciary call and a protective put pay the same at expiry, so they must cost the same today: c + PV(X) = p + S. When the prices disagree, buy the cheaper side and sell the dearer one.</p>' +
      '<div class="tool"><div class="tool-body"><div class="results" style="margin-bottom:14px">' +
      [['c', 'Call price'], ['p', 'Put price'], ['S', 'Share price'], ['X', 'Strike'], ['r', 'Risk-free rate (%)'], ['T', 'Years to expiry']].map(([k, l]) => '<div class="field"><label for="pp' + k + '">' + l + '</label><input type="number" id="pp' + k + '" step="any" value="' + s[k] + '"></div>').join('') +
      '</div><div id="ppOut"></div></div></div>';
    ['c', 'p', 'S', 'X', 'r', 'T'].forEach(k => el.querySelector('#pp' + k).addEventListener('input', e => { const v = parseFloat(e.target.value); if (isFinite(v) && v >= 0) { s[k] = v; draw(); } }));
    const m = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
    function draw() {
      const P = parity(s.c, s.p, s.S, s.X, s.r / 100, s.T), lowS = s.X * 0.8, highS = s.X * 1.2;
      let h = '<div class="results"><div class="stat"><div class="k">Fiduciary call: c + PV(X)</div><div class="v">' + m(P.fc) + '</div><div class="f">' + m(s.c) + ' + ' + m(s.X) + ' ÷ ' + (1 + s.r / 100).toFixed(4) + (s.T !== 1 ? '^' + s.T : '') + ' = ' + m(s.c) + ' + ' + m(P.pvX) + '</div></div>' +
        '<div class="stat"><div class="k">Protective put: p + S</div><div class="v">' + m(P.pp) + '</div><div class="f">' + m(s.p) + ' + ' + m(s.S) + '</div></div>' +
        '<div class="stat hl"><div class="k">Riskless profit today</div><div class="v">' + m(Math.abs(P.gap)) + '</div><div class="f">' + (P.cheap === 'none' ? 'parity holds' : 'dearer side − cheaper side') + '</div></div></div>';
      if (P.cheap !== 'none' && Math.abs(P.gap) >= 0.005) {
        const buyFC = P.cheap === 'fc';
        const rows = buyFC
          ? [['Buy the call', -s.c, Math.max(lowS - s.X, 0), Math.max(highS - s.X, 0)], ['Buy the bond (lend PV of X)', -P.pvX, s.X, s.X], ['Sell the put', s.p, -Math.max(s.X - lowS, 0), -Math.max(s.X - highS, 0)], ['Sell the share short', s.S, -lowS, -highS]]
          : [['Buy the put', -s.p, Math.max(s.X - lowS, 0), Math.max(s.X - highS, 0)], ['Buy the share', -s.S, lowS, highS], ['Sell the call', s.c, -Math.max(lowS - s.X, 0), -Math.max(highS - s.X, 0)], ['Borrow PV of X', P.pvX, -s.X, -s.X]];
        const tot = i => rows.reduce((a, r) => a + r[i], 0);
        h += '<p style="margin:14px 0 8px"><strong>' + (buyFC ? 'The fiduciary call is cheaper by ' + m(P.gap) + '. Buy it and sell the protective put.' : 'The protective put is cheaper by ' + m(-P.gap) + '. Buy it and sell the fiduciary call.') + '</strong></p>' +
          '<div class="table-scroll"><table class="data stack"><thead><tr><th>Trade</th><th class="r">Cash today</th><th class="r">At expiry if S = ' + m(lowS) + '</th><th class="r">If S = ' + m(highS) + '</th></tr></thead><tbody>' +
          rows.map(r => '<tr><td data-l="Trade">' + r[0] + '</td><td class="r" data-l="Cash today">' + m(r[1]) + '</td><td class="r" data-l="If S = ' + m(lowS) + '">' + m(r[2]) + '</td><td class="r" data-l="If S = ' + m(highS) + '">' + m(r[3]) + '</td></tr>').join('') +
          '<tr style="font-weight:600"><td data-l="Trade">Total</td><td class="r" data-l="Cash today">' + m(tot(1)) + '</td><td class="r" data-l="If S = ' + m(lowS) + '">' + m(tot(2)) + '</td><td class="r" data-l="If S = ' + m(highS) + '">' + m(tot(3)) + '</td></tr></tbody></table></div>' +
          '<p class="small muted" style="margin-top:8px">You collect the gap today, and every payoff at expiry cancels out, whatever the share does.</p>';
      } else h += '<p class="callout ok small" style="margin-top:12px">Parity holds, so there is no riskless profit.</p>';
      el.querySelector('#ppOut').innerHTML = h;
    }
    draw();
  }
})();
