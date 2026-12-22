/* Topic: Performance attribution (Level III). Plan path: builder, then practice.
   Brinson-Fachler attribution: allocation = (wp − wb)(Rb,i − Rb), selection = wb(Rp,i − Rb,i),
   interaction = (wp − wb)(Rp,i − Rb,i). The three add up to the excess return. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  function attribute(S) {
    const Rb = S.reduce((s, x) => s + x.wb * x.rb, 0), Rp = S.reduce((s, x) => s + x.wp * x.rp, 0);
    const rows = S.map(x => ({ n: x.n, alloc: (x.wp - x.wb) * (x.rb - Rb), sel: x.wb * (x.rp - x.rb), inter: (x.wp - x.wb) * (x.rp - x.rb) }));
    const tot = k => rows.reduce((s, r) => s + r[k], 0);
    return { Rb, Rp, rows, alloc: tot('alloc'), sel: tot('sel'), inter: tot('inter') };
  }
  window.ATT = { attribute };
  const BASE = [
    { n: 'Banks', wb: 0.40, rb: 0.12, rp: 0.13 },
    { n: 'IT services', wb: 0.35, rb: 0.06, rp: 0.05 },
    { n: 'Energy', wb: 0.25, rb: 0.044, rp: 0.07 }
  ];
  window.ATT.BASE = BASE;
  C['l3-attribution'] = {
    titles: { builder: 'Split a fund’s excess return by sector', practice: 'Practice' },
    builder: [mount]
  };
  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  const sp = v => (v < -0.000005 ? '−' : v > 0.000005 ? '+' : '') + Math.abs(v * 100).toFixed(2) + '%';
  const pc = v => (v * 100).toFixed(1) + '%';
  const p0 = v => Math.round(v * 100) + '%';

  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">An Indian equity fund holds three sectors. Its benchmark returned 8.0% (Banks 12%, IT services 6%, Energy 4.4%). The fund beat it. Was that because it held more of the right sectors (<strong>allocation</strong>), because it picked better stocks within each sector (<strong>selection</strong>), or both at once (<strong>interaction</strong>)? Move the fund’s sector weights and watch each effect change.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      rng('atB', 'Fund weight in Banks (benchmark 40%)', 20, 60, 5, 45) + rng('atI', 'Fund weight in IT services (benchmark 35%)', 15, 55, 5, 35) +
      '<p class="small" id="atE" style="margin:4px 0 0"></p></div><div><div class="results" id="atRes"></div></div></div>' +
      '<table class="data tight" style="margin-top:12px"><thead><tr><th>Sector</th><th>Allocation</th><th>Selection</th><th>Interaction</th></tr></thead><tbody id="atRows"></tbody></table>' +
      '<p class="small" style="margin:6px 0 0">Under each sector: the fund’s figure first, then the benchmark’s.</p><p class="small" id="atNote" style="margin-top:12px"></p></div></div>';
    const q = s => el.querySelector(s);
    const draw = () => {
      let wB = +q('#atB').value / 100, wI = +q('#atI').value / 100;
      if (wB + wI > 1) { wI = 1 - wB; q('#atI').value = Math.round(wI * 100); }
      const wE = 1 - wB - wI;
      q('#atBO').textContent = p0(wB); q('#atIO').textContent = p0(wI); q('#atE').textContent = 'Energy gets the rest: ' + p0(wE) + ' (benchmark 25%).';
      const S = BASE.map((x, i) => Object.assign({}, x, { wp: [wB, wI, wE][i] })), A = attribute(S);
      q('#atRes').innerHTML = stat('Excess return', sp(A.Rp - A.Rb), 'fund ' + pc(A.Rp) + ' − benchmark ' + pc(A.Rb), true) + stat('Allocation', sp(A.alloc), 'Σ (fund weight − index weight) × (sector − index return)') +
        stat('Selection', sp(A.sel), 'Σ index weight × (fund − index sector return)') + stat('Interaction', sp(A.inter), 'Σ weight gap × return gap');
      q('#atRows').innerHTML = A.rows.map((r, i) => '<tr><td>' + r.n + '<br><span class="small muted">weight ' + p0(S[i].wp) + ' vs ' + p0(S[i].wb) + '; return ' + pc(S[i].rp) + ' vs ' + pc(S[i].rb) + '</span></td><td>' + sp(r.alloc) + '</td><td>' + sp(r.sel) + '</td><td>' + sp(r.inter) + '</td></tr>').join('') +
        '<tr style="font-weight:700"><td>Total</td><td>' + sp(A.alloc) + '</td><td>' + sp(A.sel) + '</td><td>' + sp(A.inter) + '</td></tr>';
      const b = A.rows[0];
      q('#atNote').textContent = 'Banks beat the benchmark (12% against 8%), so every point overweight in Banks adds 0.04% of allocation: here ' + sp(b.alloc) + '. Selection does not depend on the fund’s weights at all, because it is measured on the benchmark weights: the fund’s stock picks added ' + sp(A.sel) + ' whatever the sector bets. The three effects always add up to the excess return. This is the Brinson-Fachler form, which measures each sector against the whole benchmark. The older Brinson-Hood-Beebower form uses the sector return alone: it splits allocation differently between sectors, but the total is the same, because the weight bets add up to zero.';
    };
    ['atB', 'atI'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
  }
})();
