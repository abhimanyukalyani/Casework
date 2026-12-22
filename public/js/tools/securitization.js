/* Topic: Securitization: ABS and MBS (Level I). Plan path: builder, then worked case.
   Builder: send losses through credit tranches, then prepayments through time tranches. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const n2 = x => (Math.round(x * 100) / 100).toLocaleString(undefined, { maximumFractionDigits: 2 });

  /* Losses hit the most junior tranche first. tranches: [{name, size}] from senior to junior */
  function allocateLosses(tranches, loss) {
    let left = loss;
    const out = tranches.map(t => ({ name: t.name, size: t.size, loss: 0 }));
    for (let i = out.length - 1; i >= 0 && left > 0; i--) { const hit = Math.min(out[i].size, left); out[i].loss = hit; left -= hit; }
    return out;
  }
  /* Principal (scheduled or prepaid) pays the shortest tranche first */
  function allocatePrincipal(tranches, principal) {
    let left = principal;
    return tranches.map(t => { const pay = Math.min(t.size, left); left -= pay; return { name: t.name, size: t.size, paid: pay }; });
  }
  window.SEC = { allocateLosses, allocatePrincipal };

  C['l1-securitization'] = {
    titles: { builder: 'Send losses and prepayments through the tranches', case: 'A loan pool goes bad, then rates fall' },
    builder: [mountBuilder],
    case:
      '<div class="panel"><p><strong>The deal.</strong> A bank pools 100 million of car loans and sells them to a trust. The trust issues a senior tranche of 80 million and a junior tranche of 20 million. Investors in the junior tranche earn a higher yield because they take the first losses.</p>' +
      '<div class="table-scroll"><table class="data"><thead><tr><th>Pool losses</th><th class="r">Junior loses</th><th class="r">Senior loses</th><th>What it means</th></tr></thead><tbody>' +
      '<tr><td>5 million</td><td class="r">5 (25%)</td><td class="r">0</td><td>Junior absorbs it all. The senior holders don’t notice.</td></tr>' +
      '<tr><td>15 million</td><td class="r">15 (75%)</td><td class="r">0</td><td>The junior tranche is badly hit, the senior is still whole.</td></tr>' +
      '<tr><td>25 million</td><td class="r">20 (100%)</td><td class="r">5 (6.25%)</td><td>The junior is wiped out; only then does the senior lose.</td></tr>' +
      '</tbody></table></div>' +
      '<p style="margin-top:12px"><strong>Why the senior tranche gets a high rating.</strong> The 20 million below it is its <em>credit enhancement</em>: pool losses must pass 20% before the senior loses anything. That protection is called subordination.</p>' +
      '<p><strong>Now rates fall.</strong> Borrowers refinance, so principal comes back early. In a sequential-pay structure it goes to the shortest tranche first. Its holders get their money back sooner than planned and must reinvest at the new, lower rates. That is <em>contraction risk</em>. When rates rise, prepayments slow down and the longer tranches wait longer than planned: <em>extension risk</em>.</p>' +
      '<div class="callout info small"><strong>Exam trap:</strong> losses and prepayments run in opposite directions. Losses start at the bottom (junior) of the credit structure. Principal starts at the front (shortest) of the time structure.</div></div>'
  };

  function mountBuilder(el) {
    const s = { senior: 70, mezz: 20, loss: 15, prepay: 30, guessed: false };
    el.innerHTML = '<p style="margin-top:0">A pool of 100 is split into a senior, a mezzanine and an equity (junior) tranche. Pick a loss, predict which tranches pay for it, then check.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      '<div class="field"><label for="scSen">Senior tranche <output id="scSenO"></output></label><input type="range" id="scSen" min="40" max="90" step="5" value="70"></div>' +
      '<div class="field"><label for="scMez">Mezzanine tranche <output id="scMezO"></output></label><input type="range" id="scMez" min="0" max="40" step="5" value="20"></div>' +
      '<p class="small muted" id="scEq" style="margin:0"></p>' +
      '<div class="field"><label for="scLoss">Pool losses <output id="scLossO"></output></label><input type="range" id="scLoss" min="0" max="60" step="1" value="15"></div>' +
      '</div><div><div id="scBars"></div>' +
      '<div class="panel blue" style="margin-top:12px"><p style="margin:0 0 8px"><strong>Your prediction:</strong> how much does each tranche lose?</p><div class="answer-row" style="margin-top:0" id="scGuess"></div><p class="small" id="scFb" aria-live="polite" style="margin:8px 0 0"></p></div>' +
      '</div></div></div></div>' +
      '<h3 style="margin:28px 0 6px">Then: prepayments in a sequential-pay deal</h3><p class="muted small" style="max-width:62ch">Same three tranches, now ordered by when they get principal back: A (senior) first, then B, then C. Move the principal that comes back early.</p>' +
      '<div class="tool"><div class="tool-body"><div class="field" style="max-width:420px"><label for="scPre">Principal returned early <output id="scPreO"></output></label><input type="range" id="scPre" min="0" max="100" step="5" value="30"></div><div id="scPay" style="margin-top:12px"></div><p class="small muted" id="scPayNote" style="margin:10px 0 0"></p></div></div>';
    const q = id => el.querySelector(id);
    ['scSen', 'scMez', 'scLoss', 'scPre'].forEach(id => q('#' + id).addEventListener('input', () => {
      s.senior = +q('#scSen').value; s.mezz = +q('#scMez').value;
      if (s.senior + s.mezz > 100) { s.mezz = 100 - s.senior; q('#scMez').value = s.mezz; }
      s.loss = +q('#scLoss').value; s.prepay = +q('#scPre').value;
      if (id !== 'scPre') s.guessed = false;
      draw();
    }));
    function tranches() { return [{ name: 'Senior', size: s.senior }, { name: 'Mezzanine', size: s.mezz }, { name: 'Equity', size: 100 - s.senior - s.mezz }]; }
    function bars(rows, key, label) {
      return rows.map(r => {
        const pct = r.size ? r[key] / r.size * 100 : 0;
        return '<div style="margin-bottom:10px"><div style="display:flex;justify-content:space-between;gap:8px;font-size:14px"><strong>' + r.name + ' · ' + n2(r.size) + '</strong><span class="tnum">' + (s.guessed || key === 'paid' ? label + ' ' + n2(r[key]) + (r.size ? ' (' + pct.toFixed(1) + '%)' : '') : '?') + '</span></div>' +
          '<div style="height:16px;background:var(--blue-50);border:1px solid var(--blue-200);border-radius:4px;overflow:hidden"><i style="display:block;height:100%;width:' + ((s.guessed || key === 'paid') ? pct : 0) + '%;background:' + (key === 'loss' ? '#e7b3ab' : 'var(--blue-300)') + '"></i></div></div>';
      }).join('');
    }
    function draw() {
      const T = tranches(), L = allocateLosses(T, s.loss), P = allocatePrincipal(T, s.prepay);
      q('#scSenO').textContent = s.senior; q('#scMezO').textContent = s.mezz; q('#scLossO').textContent = s.loss; q('#scPreO').textContent = s.prepay;
      q('#scEq').textContent = 'Equity tranche: ' + T[2].size + '. Credit enhancement for the senior tranche: ' + (T[1].size + T[2].size) + '% of the pool.';
      q('#scBars').innerHTML = bars(L, 'loss', 'loses');
      if (!s.guessed) {
        q('#scGuess').innerHTML = T.map((t, i) => '<label class="small" for="scG' + i + '" style="font-weight:600">' + t.name + '</label><input id="scG' + i + '" type="number" min="0" step="1" placeholder="0" style="width:84px">').join('') + '<button class="btn small" id="scCheck">Check</button><button class="btn small" id="scShow">Show me</button>';
        q('#scFb').textContent = '';
        q('#scCheck').addEventListener('click', () => {
          const g = T.map((_, i) => parseFloat(q('#scG' + i).value));
          if (g.some(v => !isFinite(v))) { q('#scFb').textContent = 'Enter a loss for each tranche, using 0 where it loses nothing.'; return; }
          if (g.every((v, i) => Math.abs(v - L[i].loss) < 0.01)) { s.guessed = true; draw(); q('#scFb').innerHTML = '<span class="fixed">Right.</span> ' + explain(T, L); return; }
          const prorata = T.every((t, i) => Math.abs(g[i] - s.loss * t.size / 100) < 0.6);
          q('#scFb').innerHTML = '<span class="weak">Not quite.</span> ' + (prorata ? 'Losses aren’t shared in proportion. They start with the most junior tranche.' : g[0] > 0 && L[0].loss === 0 ? 'The senior tranche only loses once everything below it is gone.' : 'Fill the equity tranche first, then the mezzanine, then the senior.');
        });
        q('#scShow').addEventListener('click', () => { s.guessed = true; draw(); q('#scFb').innerHTML = explain(T, L); });
      } else q('#scGuess').innerHTML = '';
      q('#scPay').innerHTML = bars(P.map((r, i) => Object.assign(r, { name: ['A', 'B', 'C'][i] + ' (' + r.name.toLowerCase() + ')' })), 'paid', 'repaid');
      const first = P.find(r => r.paid < r.size);
      q('#scPayNote').textContent = s.prepay === 0 ? 'With no early principal, every tranche waits for its scheduled date.' :
        'Tranche A is repaid first' + (first && first !== P[0] ? ', then the next in line' : '') + '. Faster prepayments shorten the front tranches most: that is contraction risk for their holders.';
    }
    function explain(T, L) {
      const hit = L.filter(r => r.loss > 0).reverse();
      if (!hit.length) return 'No losses, so no tranche loses anything.';
      return hit.map(r => r.name + ' loses ' + n2(r.loss) + (r.loss >= r.size - 1e-9 ? ' (wiped out)' : '')).join(', then ') + '.';
    }
    draw();
  }
})();
