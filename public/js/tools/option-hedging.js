/* Topic: Option valuation and hedging (Level II). Plan path: calculator, then item set.
   Calculator 1: a Black-Scholes-Merton explorer. Calculator 2: delta-hedge 1,000 short calls over four weeks. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const K = 100, R = 0.05, SIG = 0.2, T0 = 0.5, WEEK = 1 / 52, PATH = [100, 102, 99, 107, 93];
  window.HEDGE = { PATH, K, R, SIG, T0, WEEK };

  C['l2-option-valuation'] = {
    titles: { calculator: 'Price an option, then hedge it', practice: 'Item set: the Kaveri Bank options desk' },
    calculator: [mountExplorer, '<h3 style="margin:28px 0 6px">Hedge 1,000 calls you sold</h3><p class="muted small" style="max-width:62ch">You sold 1,000 of the calls priced above (share 100, strike 100, six months, volatility 20%). Each week, choose how many shares to hold, then move the stock. The aim is not to profit from the direction, but to stay flat whichever way it goes.</p>', mountHedge],
    vignette:
      '<p style="margin-top:0">The options desk at <strong>Kaveri Bank</strong> has just sold 1,000 six-month calls on a share trading at 100. The strike is 100, volatility is 20%, and the continuously compounded risk-free rate is 5%. The share pays no dividends.</p>' +
      '<p style="margin-bottom:0">The desk’s Black-Scholes-Merton model gives a call value of 6.89 and a call delta of 0.60. The head of the desk wants the position delta-neutral by the close and rebalanced daily.</p>'
  };

  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  const money = x => (x < 0 ? '−' : x > 0 ? '+' : '') + Math.abs(x).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  function mountExplorer(el) {
    const s = { S: 100, X: 100, v: 20, t: 6, r: 5 };
    el.innerHTML = '<p style="margin-top:0">Black-Scholes-Merton turns five inputs into a price. Move one at a time and see which way the call, the put and delta go. The rate is continuously compounded and the share pays no dividends.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      rng('oeS', 'Share price', 60, 140, 1, 100) + rng('oeX', 'Strike', 60, 140, 1, 100) + rng('oeV', 'Volatility', 5, 60, 1, 20) + rng('oeT', 'Time to expiry', 0, 24, 1, 6) + rng('oeR', 'Risk-free rate', 0, 10, 0.5, 5) +
      '</div><div><div class="results" id="oeRes"></div><p class="small muted" id="oeNote" style="margin-top:10px"></p></div></div></div></div>';
    const q = id => el.querySelector(id);
    [['oeS', 'S'], ['oeX', 'X'], ['oeV', 'v'], ['oeT', 't'], ['oeR', 'r']].forEach(([id, k]) => q('#' + id).addEventListener('input', e => { s[k] = +e.target.value; draw(); }));
    function draw() {
      q('#oeSO').textContent = s.S; q('#oeXO').textContent = s.X; q('#oeVO').textContent = s.v + '%'; q('#oeTO').textContent = s.t + (s.t === 1 ? ' month' : ' months'); q('#oeRO').textContent = s.r.toFixed(1) + '%';
      const T = s.t / 12, b = window.DV.bsm(s.S, s.X, s.r / 100, s.v / 100, T), pvX = s.X * Math.exp(-s.r / 100 * T);
      q('#oeRes').innerHTML = stat('Call', b.call.toFixed(2), T > 0 ? 'S·N(d₁) − X·e^(−rT)·N(d₂), d₁ = ' + b.d1.toFixed(3) : 'at expiry: max(S − X, 0)', true) +
        stat('Put', b.put.toFixed(2), 'call − S + PV(X), from put-call parity') +
        stat('Call delta', b.dCall.toFixed(3), T > 0 ? 'N(d₁): shares to hold per call sold' : 'at expiry: 1 if in the money') +
        stat('Put delta', b.dPut.toFixed(3), 'call delta − 1') +
        stat('Parity check', (b.call - b.put).toFixed(2) + ' = ' + (s.S - pvX).toFixed(2), 'c − p = S − X·e^(−rT)');
      q('#oeNote').textContent = T === 0 ? 'With no time left, each option is worth only what it pays now.' :
        s.v <= 8 && s.S < s.X ? 'Low volatility and out of the money: the call is cheap because the share is unlikely to pass the strike.' :
        'Higher volatility or more time raises both the call and the put, because a holder keeps the upside and is protected on the downside.';
    }
    draw();
  }

  function mountHedge(el) {
    let wk = 0, held = null, rows = [], tot = { opt: 0, sh: 0 };
    el.innerHTML = '<div class="tool"><div class="tool-body"><div id="hgNow"></div>' +
      '<div class="field" style="max-width:420px;margin-top:12px"><label for="hgIn">Shares to hold this week</label><div style="display:flex;gap:8px;flex-wrap:wrap"><input id="hgIn" type="text" inputmode="numeric" placeholder="e.g. 598" style="flex:1;min-width:120px"><button class="btn small" type="button" id="hgDelta">Hold the delta</button></div></div>' +
      '<div class="btn-row" style="margin-top:12px;gap:8px"><button class="btn primary" type="button" id="hgGo">Move the stock one week</button><button class="btn small" type="button" id="hgReset">Start again</button></div>' +
      '<p class="small" id="hgMsg" role="status" style="margin-top:10px"></p>' +
      '<div class="table-scroll" style="margin-top:12px"><table class="data stack"><thead><tr><th>Week</th><th class="r">Share</th><th class="r">Shares held</th><th class="r">Calls (short)</th><th class="r">Shares</th><th class="r">Net</th></tr></thead><tbody id="hgTab"><tr><td colspan="6" class="muted empty-cell">Your weeks will appear here. Gains and losses ignore interest on the cash.</td></tr></tbody></table></div>' +
      '<div id="hgEnd"></div></div></div>';
    const q = id => el.querySelector(id);
    const at = i => window.DV.bsm(PATH[i], K, R, SIG, T0 - i * WEEK);
    function now() {
      const b = at(wk), need = Math.round(1000 * b.dCall);
      q('#hgNow').innerHTML = '<div class="results">' + stat('Week', wk < 4 ? (wk + 1) + ' of 4' : 'All 4 done', (26 - wk) + ' weeks to expiry') + stat('Share price', PATH[wk], wk ? 'was ' + PATH[wk - 1] + ' last week' : 'where the desk sold the calls') +
        stat('Call value', b.call.toFixed(2), '1,000 calls are worth ' + Math.round(1000 * b.call).toLocaleString('en-US')) + stat('Delta now', b.dCall.toFixed(4), 'a hedge needs ' + need.toLocaleString('en-US') + ' shares', true) + '</div>' +
        (held !== null ? '<p class="small muted" style="margin:8px 0 0">You hold ' + held.toLocaleString('en-US') + ' shares from last week. ' + (need > held ? 'Buy ' + (need - held) : need < held ? 'Sell ' + (held - need) : 'Trade no') + ' shares to be delta-neutral again.</p>' : '');
      q('#hgIn').value = ''; q('#hgIn').disabled = wk >= 4; q('#hgGo').disabled = wk >= 4; q('#hgDelta').disabled = wk >= 4;
    }
    q('#hgDelta').addEventListener('click', () => { q('#hgIn').value = Math.round(1000 * at(wk).dCall); });
    q('#hgGo').addEventListener('click', () => {
      const raw = q('#hgIn').value.replace(/[,\s]/g, ''), n = Number(raw);
      if (raw === '' || !isFinite(n) || n < 0 || n > 5000 || Math.round(n) !== n) { q('#hgMsg').textContent = 'Enter a whole number of shares between 0 and 5,000, or press Hold the delta.'; return; }
      const b0 = at(wk), b1 = at(wk + 1), opt = -1000 * (b1.call - b0.call), sh = n * (PATH[wk + 1] - PATH[wk]), net = opt + sh, need = Math.round(1000 * b0.dCall);
      tot.opt += opt; tot.sh += sh; rows.push([wk + 1, PATH[wk + 1], n, opt, sh, net]); held = n; wk++;
      q('#hgTab').innerHTML = rows.map(r => '<tr><td data-l="Week">' + r[0] + '</td><td class="r" data-l="Share">' + r[1] + '</td><td class="r" data-l="Shares held">' + r[2].toLocaleString('en-US') + '</td><td class="r" data-l="Short calls">' + money(r[3]) + '</td><td class="r" data-l="Shares">' + money(r[4]) + '</td><td class="r" data-l="Net"><strong>' + money(r[5]) + '</strong></td></tr>').join('');
      const big = Math.abs(PATH[wk] - PATH[wk - 1]) >= 5, off = Math.abs(n - need) > 20;
      q('#hgMsg').textContent = 'The share moved from ' + PATH[wk - 1] + ' to ' + PATH[wk] + '. ' +
        (off ? 'You held ' + n.toLocaleString('en-US') + ' shares against a delta of ' + need.toLocaleString('en-US') + ', so part of the result is a bet on direction. ' : '') +
        (big ? 'A big move: delta changed a lot during the week, so a hedge set at the start fell behind. This is the cost of being short gamma: delta moves against you as the share moves.' : 'A small move: the hedge kept pace, and the calls lost a week of time value, which the desk keeps.');
      now();
      if (wk === 4) q('#hgEnd').innerHTML = '<div class="callout info" style="margin-top:14px"><strong>Four weeks done.</strong> Hedged result ' + money(tot.opt + tot.sh) + ', against ' + money(tot.opt) + ' if you had held no shares. ' +
        'Unhedged, the result depends on where the share ends up. Hedged, it depends on how far the share moves each week: quiet weeks pay the desk, wild weeks cost it, whichever way they go.</div>';
    });
    q('#hgReset').addEventListener('click', () => { wk = 0; held = null; rows = []; tot = { opt: 0, sh: 0 }; q('#hgMsg').textContent = ''; q('#hgEnd').innerHTML = ''; q('#hgTab').innerHTML = '<tr><td colspan="6" class="muted empty-cell">Your weeks will appear here. Gains and losses ignore interest on the cash.</td></tr>'; now(); });
    now();
  }
})();
