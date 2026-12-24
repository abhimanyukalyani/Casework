/* Topic: Credit strategies (Level III, portfolio management pathway). Plan path: calculator, then item set.
   Spread shock tool: excess return over one year ≈ spread carry − spread duration × Δspread − expected loss. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  /* Sample portfolio written for this site. spread in bp, sd = effective spread duration, pd and lgd in % */
  const BUCKETS = [
    { name: 'AA', w: 40, spread: 60, sd: 6, pd: 0.02, lgd: 60 },
    { name: 'BBB', w: 40, spread: 150, sd: 5, pd: 0.3, lgd: 60 },
    { name: 'BB', w: 20, spread: 350, sd: 4, pd: 1.5, lgd: 60 }
  ];
  /* Excess return in % for a holding period of t years and a spread change ds (bp) */
  function excess(b, ds, t) {
    const carry = b.spread / 100 * t, spreadMove = -b.sd * ds / 100, loss = t * b.pd * b.lgd / 100;
    return { carry, spreadMove, loss, total: carry + spreadMove - loss };
  }
  window.CR = { BUCKETS, excess };

  C['l3-credit-strategies'] = {
    titles: { calculator: 'Shock the spreads on a credit portfolio', practice: 'Item set: the Halden credit sleeve' },
    calculator: [mountCalc],
    vignette:
      '<p style="margin:0"><strong>Halden Pension</strong> holds a credit sleeve with an average spread of 2.50% over government bonds and an effective spread duration of 4. The manager plans to hold it for one year and expects a 1% default rate with 60% loss given default. Ignore changes in government yields.</p>'
  };

  function mountCalc(el) {
    const s = { ds: 40, prop: false, t: 1 };
    const bk = BUCKETS.map(b => Object.assign({}, b));
    el.innerHTML = '<p style="margin-top:0">A credit bond earns its spread while you hold it, loses value when spreads widen, and loses money when issuers default. Shock the spreads and see which part wins.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      '<div class="field"><label for="crDs">Spread change <output id="crDsO"></output></label><input type="range" id="crDs" min="-100" max="300" step="5" value="40"></div>' +
      '<div class="field"><span class="lbl">How spreads move</span><div class="seg" role="group" aria-label="How spreads move"><button type="button" data-p="0" aria-pressed="true">Same for all</button><button type="button" data-p="1" aria-pressed="false">In proportion</button></div></div>' +
      '<p class="small muted" style="margin:0">“In proportion” scales each rating’s move by its spread, so lower-rated bonds widen more, as they usually do in a sell-off. The slider then sets the move for the portfolio’s average spread.</p>' +
      '<div class="field"><label for="crT">Holding period <output id="crTO"></output></label><input type="range" id="crT" min="0.25" max="2" step="0.25" value="1"></div>' +
      '</div><div><div class="results" id="crRes"></div><div class="table-scroll" style="margin-top:12px"><table class="data stack" id="crTab"><thead><tr><th>Rating</th><th class="r">Weight</th><th class="r">Spread</th><th class="r">Spread duration</th><th class="r">Spread move</th><th class="r">Excess return</th></tr></thead><tbody></tbody></table></div><p class="small muted" id="crNote" style="margin-top:10px"></p></div></div></div></div>';
    const q = id => el.querySelector(id);
    q('#crDs').addEventListener('input', e => { s.ds = +e.target.value; draw(); });
    q('#crT').addEventListener('input', e => { s.t = +e.target.value; draw(); });
    el.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { s.prop = b.dataset.p === '1'; el.querySelectorAll('[data-p]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); draw(); }));
    const pc = x => (x >= 0 ? '+' : '−') + Math.abs(x).toFixed(2) + '%';
    function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
    function draw() {
      q('#crDsO').textContent = (s.ds > 0 ? '+' : '') + s.ds + ' bp'; q('#crTO').textContent = s.t + (s.t === 1 ? ' year' : ' years');
      const W = bk.reduce((a, b) => a + b.w, 0), avgS = bk.reduce((a, b) => a + b.w * b.spread, 0) / W;
      const rows = bk.map(b => { const ds = s.prop ? s.ds * b.spread / avgS : s.ds; return { b, ds, x: excess(b, ds, s.t) }; });
      const port = k => rows.reduce((a, r) => a + r.b.w * r.x[k], 0) / W;
      const sd = bk.reduce((a, b) => a + b.w * b.sd, 0) / W;
      q('#crRes').innerHTML =
        stat('Spread carry', pc(port('carry')), avgS.toFixed(0) + ' bp × ' + s.t + ' yr') +
        stat('Spread move', pc(port('spreadMove')), '− spread duration × Δspread') +
        stat('Expected credit loss', pc(-port('loss')), 'time × default rate × loss given default') +
        stat('Excess return', pc(port('total')), 'over government bonds', true);
      q('#crTab').tBodies[0].innerHTML = rows.map(r => '<tr><td data-l="Rating"><strong>' + r.b.name + '</strong></td><td class="r" data-l="Weight">' + r.b.w + '%</td><td class="r" data-l="Spread">' + r.b.spread + ' bp</td><td class="r" data-l="Spread duration">' + r.b.sd + '</td><td class="r" data-l="Spread move">' + (r.ds > 0 ? '+' : '') + r.ds.toFixed(0) + ' bp</td><td class="r" data-l="Excess return">' + pc(r.x.total) + '</td></tr>').join('');
      const breakeven = (avgS * s.t - port('loss') * 100) / sd;
      q('#crNote').textContent = 'Portfolio spread duration ' + sd.toFixed(2) + '. Spreads can widen by about ' + breakeven.toFixed(0) + ' bp across the portfolio before the extra spread and the expected losses wipe out the gain over government bonds. ' +
        (s.prop ? 'In proportion, the BB bucket takes the biggest hit, even though its spread duration is the shortest.' : 'With the same move for all, the AA bucket loses most per bp, because its spread duration is the longest.');
    }
    draw();
  }
})();
