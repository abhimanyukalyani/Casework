/* Topic: Binomial rate trees, callable and putable bonds, OAS (Level II). Plan path: builder, then item set.
   The builder step has two parts: node by node, then the same tree with inputs to change. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const PAR = [0.03, 0.035, 0.04];
  const pc = (x, d) => (x * 100).toFixed(d == null ? 4 : d) + '%';
  const yr = ['Today', 'Year 1', 'Year 2', 'Year 3', 'Year 4'];

  C['l2-rate-tree-callable'] = {
    titles: { builder: 'Value a callable bond node by node', practice: 'Item set: Harbour Utilities 5% bond' },
    vignette:
      '<p style="margin-top:0"><strong>Harbour Utilities</strong> has issued a 3-year bond with a 5% annual coupon. It is callable at 100 on each coupon date from year 1. An analyst builds a binomial tree calibrated to par yields of 3.0%, 3.5% and 4.0%, assuming 15% interest rate volatility. Each branch has a probability of one half.</p>' +
      '<div class="table-scroll"><table class="data" style="background:#fff"><thead><tr><th>Node</th><th class="r">Today</th><th class="r">Year 1</th><th class="r">Year 2</th></tr></thead><tbody>' +
      '<tr><td>High</td><td class="r"></td><td class="r">4.6226%</td><td class="r">6.7148%</td></tr>' +
      '<tr><td>Middle</td><td class="r">3.0000%</td><td class="r"></td><td class="r">4.9744%</td></tr>' +
      '<tr><td>Low</td><td class="r"></td><td class="r">3.4245%</td><td class="r">3.6851%</td></tr></tbody></table></div>' +
      '<p class="small muted" style="margin:8px 0 0">One-year rates at each node. The questions use this tree.</p>',
    builder: [mountBuilder, '<h3 style="margin:28px 0 6px">Now change the inputs</h3><p class="muted small" style="max-width:62ch">Same tree and bond. Change the volatility, switch to a putable bond, or type a market price to find the option-adjusted spread (OAS).</p>', mountCalc]
  };

  /* Render a tree of nodes as a CSS grid. info(t, j) returns {html, cls} */
  function treeGrid(N, info) {
    let h = '<div class="tree" style="grid-template-columns:repeat(' + (N + 1) + ',minmax(0,1fr))">';
    for (let t = 0; t <= N; t++) h += '<div class="yr" style="grid-column:' + (t + 1) + ';grid-row:1">' + yr[t] + '</div>';
    for (let t = 0; t <= N; t++) for (let j = 0; j <= t; j++) {
      const row = 2 + (N - (2 * j - t)), x = info(t, j);
      h += '<div class="node ' + (x.cls || '') + '" style="grid-column:' + (t + 1) + ';grid-row:' + row + '"' + (x.attr || '') + '>' + x.html + '</div>';
    }
    return h + '</div>';
  }

  function mountBuilder(el) {
    const FI = window.FI, tree = FI.calibrateTree(PAR, 0.15), N = tree.length, cpn = 5;
    const res = FI.valueBond(tree, cpn, 100, { type: 'call', price: 100, from: 1 });
    const straight = FI.valueBond(tree, cpn, 100, null).value;
    const steps = res.steps; // in backward order
    let k = -1; // index of last revealed step
    el.innerHTML = '<div class="tool"><div class="tool-body">' +
      '<p style="margin-top:0">The tree below is calibrated to par yields of 3%, 3.5% and 4% with 15% volatility. The bond pays a 5% annual coupon for 3 years and can be called at 100 from year 1. Work back from maturity: at each node, average the two values ahead plus the coupon, discount one year at that node’s rate, then apply the call.</p>' +
      '<div id="rtTree"></div>' +
      '<div class="panel blue" style="margin-top:14px" id="rtExplain" aria-live="polite"></div>' +
      '<div class="answer-row" id="rtTry"></div>' +
      '<div class="btn-row" style="margin-top:12px"><button class="btn primary" id="rtNext">Next node</button><button class="btn" id="rtAll">Fill the rest</button><button class="btn" id="rtReset">Start over</button></div>' +
      '</div></div>';
    function draw() {
      const shown = {};
      steps.forEach((s, i) => { if (i <= k) shown[s.t + ',' + s.j] = s; });
      const cur = k >= 0 && k < steps.length ? steps[k] : null;
      el.querySelector('#rtTree').innerHTML = treeGrid(N, (t, j) => {
        if (t === N) return { cls: 'mat', html: '<span class="r">pays</span><br><span class="v">' + (100 + cpn).toFixed(2) + '</span>' };
        const s = shown[t + ',' + j], r = tree[t][j];
        const isCur = cur && cur.t === t && cur.j === j;
        if (!s) return { cls: 'pending' + (k + 1 < steps.length && steps[k + 1].t === t && steps[k + 1].j === j ? ' current' : ''), html: '<span class="r">' + pc(r, 4) + '</span><br><span class="v">?</span>' };
        return { cls: (s.exercised ? 'ex ' : '') + (isCur ? 'current' : ''), html: '<span class="r">' + pc(r, 4) + '</span><br><span class="v">' + s.v.toFixed(2) + '</span>' + (s.exercised ? '<span class="tag">called</span>' : '') };
      });
      const ex = el.querySelector('#rtExplain'), tryEl = el.querySelector('#rtTry');
      const next = steps[k + 1];
      if (k < 0) ex.innerHTML = '<strong>Start at the year-2 nodes.</strong> Each one is a year before maturity, so both paths ahead pay 105. Press <em>Next node</em>, or type the node’s value first to test yourself.';
      else if (cur) {
        ex.innerHTML = '<strong>' + yr[cur.t] + ', ' + (cur.t === 0 ? 'root' : ['low', 'middle', 'high'][cur.t === 1 ? cur.j * 2 : cur.j]) + ' node (rate ' + pc(cur.r) + ')</strong><div class="formula" style="margin-top:8px">½ × [(' + cur.up.toFixed(2) + ' + ' + cur.coupon + ') + (' + cur.down.toFixed(2) + ' + ' + cur.coupon + ')] ÷ ' + (1 + cur.r).toFixed(6) + ' = ' + cur.raw.toFixed(4) + '</div>' +
          (cur.t === 0 ? '<p style="margin:8px 0 0">This is today’s value of the callable bond: <strong>' + cur.v.toFixed(4) + '</strong>. The straight bond is worth ' + straight.toFixed(4) + ', so the call is worth <strong>' + (straight - cur.v).toFixed(4) + '</strong>.</p>'
            : cur.exercised ? '<p style="margin:8px 0 0">' + cur.raw.toFixed(4) + ' is above the call price, so the issuer calls. The node is capped at <strong>100.00</strong>.</p>'
            : '<p style="margin:8px 0 0">' + cur.raw.toFixed(4) + ' is below the call price, so the issuer doesn’t call. The node keeps <strong>' + cur.v.toFixed(4) + '</strong>.</p>');
      }
      if (next) {
        const nm = n => yr[n.t] + ', ' + (n.t === 0 ? 'root' : ['low', 'middle', 'high'][n.t === 1 ? n.j * 2 : n.j]) + ' node';
        ex.innerHTML += '<p class="small" style="margin:10px 0 0;padding-top:10px;border-top:1px dashed var(--blue-200)"><strong>Next: ' + nm(next) + '</strong> at ' + pc(next.r) + '. The two values ahead of it are ' + next.up.toFixed(2) + ' and ' + next.down.toFixed(2) + ', plus the ' + next.coupon + ' coupon on each path.</p>';
        tryEl.innerHTML = '<label for="rtGuess" class="small" style="font-weight:600">Your value for the ' + nm(next).toLowerCase() + '</label><input id="rtGuess" type="number" step="0.01" inputmode="decimal"><button class="btn small" id="rtCheck">Check</button><span class="small" id="rtFb" aria-live="polite"></span>';
        el.querySelector('#rtCheck').addEventListener('click', () => {
          const v = parseFloat(el.querySelector('#rtGuess').value), fb = el.querySelector('#rtFb');
          if (!isFinite(v)) { fb.textContent = 'Enter a value such as 100.50.'; return; }
          if (Math.abs(v - next.v) < 0.015) { k++; draw(); return; }
          if (next.exercised && Math.abs(v - next.raw) < 0.015) fb.innerHTML = '<span class="weak">That is the value before the call.</span> Compare it with the call price.';
          else fb.innerHTML = '<span class="weak">Not quite.</span> Average the two values ahead, add the coupon, then discount at this node’s rate.';
        });
      } else tryEl.innerHTML = '<p class="callout ok small" style="margin:0">Done. Callable bond ' + res.value.toFixed(4) + ', straight bond ' + straight.toFixed(4) + ', call option ' + (straight - res.value).toFixed(4) + '.</p>';
      el.querySelector('#rtNext').disabled = !next; el.querySelector('#rtAll').disabled = !next;
    }
    el.querySelector('#rtNext').addEventListener('click', () => { if (k < steps.length - 1) { k++; draw(); } });
    el.querySelector('#rtAll').addEventListener('click', () => { k = steps.length - 1; draw(); });
    el.querySelector('#rtReset').addEventListener('click', () => { k = -1; draw(); });
    draw();
  }

  function mountCalc(el) {
    const FI = window.FI;
    const s = { sigma: 15, coupon: 5, opt: 'call', strike: 100, market: '' };
    el.innerHTML = '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      '<div class="field"><label for="rcSig">Interest rate volatility <output id="rcSigO"></output></label><input type="range" id="rcSig" min="1" max="40" step="1" value="15"></div>' +
      '<div class="field"><label for="rcCpn">Coupon rate <output id="rcCpnO"></output></label><input type="range" id="rcCpn" min="2" max="8" step="0.25" value="5"></div>' +
      '<div class="field"><span class="lbl">Embedded option</span><div class="seg" role="group" aria-label="Embedded option"><button type="button" data-opt="none" aria-pressed="false">None</button><button type="button" data-opt="call" aria-pressed="true">Callable</button><button type="button" data-opt="put" aria-pressed="false">Putable</button></div></div>' +
      '<div class="field"><label for="rcK">Call or put price <output id="rcKO"></output></label><input type="range" id="rcK" min="95" max="105" step="0.5" value="100"></div>' +
      '<div class="field"><label for="rcMkt">Market price, to find the OAS</label><input type="number" id="rcMkt" step="0.01" placeholder="for example 101.00"></div>' +
      '</div><div><div class="results" id="rcRes"></div><div id="rcTree" style="margin-top:14px"></div><p class="small muted" id="rcNote" style="margin-top:10px"></p></div></div></div></div>';
    const q = id => el.querySelector(id);
    q('#rcSig').addEventListener('input', e => { s.sigma = +e.target.value; draw(); });
    q('#rcCpn').addEventListener('input', e => { s.coupon = +e.target.value; draw(); });
    q('#rcK').addEventListener('input', e => { s.strike = +e.target.value; draw(); });
    q('#rcMkt').addEventListener('input', e => { s.market = e.target.value; draw(); });
    el.querySelectorAll('[data-opt]').forEach(b => b.addEventListener('click', () => { s.opt = b.dataset.opt; el.querySelectorAll('[data-opt]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); draw(); }));
    function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
    function draw() {
      q('#rcSigO').textContent = s.sigma + '%'; q('#rcCpnO').textContent = s.coupon.toFixed(2) + '%'; q('#rcKO').textContent = s.strike.toFixed(1);
      q('#rcK').disabled = s.opt === 'none';
      const tree = FI.calibrateTree(PAR, s.sigma / 100);
      const opt = s.opt === 'none' ? null : { type: s.opt, price: s.strike, from: 1 };
      const st = FI.valueBond(tree, s.coupon, 100, null).value, wo = FI.valueBond(tree, s.coupon, 100, opt);
      const optV = s.opt === 'call' ? st - wo.value : s.opt === 'put' ? wo.value - st : 0;
      let html = stat('Straight bond', st.toFixed(4), 'same as pricing with the spot curve') +
        (opt ? stat(s.opt === 'call' ? 'Callable bond' : 'Putable bond', wo.value.toFixed(4), s.opt === 'call' ? 'each node capped at ' + s.strike.toFixed(1) : 'each node floored at ' + s.strike.toFixed(1), true) +
          stat(s.opt === 'call' ? 'Call option' : 'Put option', optV.toFixed(4), s.opt === 'call' ? 'straight − callable' : 'putable − straight', true) : '');
      const mkt = parseFloat(s.market);
      let oasTxt = '';
      if (isFinite(mkt) && mkt > 50 && mkt < 150) {
        const val = sp => FI.valueBond(tree.map(l => l.map(r => r + sp)), s.coupon, 100, opt).value;
        let lo = -0.05, hi = 0.10;
        if ((val(lo) - mkt) * (val(hi) - mkt) > 0) oasTxt = 'No spread between −5% and +10% matches that price.';
        else { for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (val(m) > mkt) lo = m; else hi = m; } const oas = (lo + hi) / 2; html += stat('Option-adjusted spread', (oas * 10000).toFixed(1) + ' bp', 'spread added to every node rate so value = ' + mkt.toFixed(2)); }
      }
      q('#rcRes').innerHTML = html;
      q('#rcTree').innerHTML = treeGrid(tree.length, (t, j) => {
        if (t === tree.length) return { cls: 'mat', html: '<span class="r">pays</span><br><span class="v">' + (100 + s.coupon).toFixed(2) + '</span>' };
        const step = wo.steps.find(x => x.t === t && x.j === j);
        return { cls: step.exercised ? 'ex' : '', html: '<span class="r">' + pc(tree[t][j], 2) + '</span><br><span class="v">' + step.v.toFixed(2) + '</span>' + (step.exercised ? '<span class="tag">' + (s.opt === 'call' ? 'called' : 'put') + '</span>' : '') };
      });
      q('#rcNote').textContent = (oasTxt ? oasTxt + ' ' : '') + 'Raise the volatility: the straight bond doesn’t move, because the tree is rebuilt to the same par curve, but the option is worth more. That lowers a callable bond’s value and raises a putable bond’s.';
    }
    draw();
  }
})();
