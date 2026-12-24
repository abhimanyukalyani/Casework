/* Topic: Active management and risk (Level II). Plan path: calculator, then item set.
   A manager simulator built on the fundamental law: skill, breadth and constraints set the information ratio. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const ir = (ic, br, tc) => tc * ic * Math.sqrt(br);
  const optRisk = (irv, srB, sdB) => irv / srB * sdB;
  const maxSharpe = (irv, srB) => Math.sqrt(srB * srB + irv * irv);
  window.AM = { ir, optRisk, maxSharpe };
  const SR_B = 0.40, SD_B = 0.15;

  C['l2-active-management'] = {
    titles: { calculator: 'Skill, breadth and the information ratio', practice: 'Item set: choosing a manager' },
    calculator: [mount],
    vignette:
      '<p style="margin-top:0">The <strong>Tungabhadra Staff Pension Fund</strong> is choosing between two equity managers. Manager P makes 30 independent bets a year with an information coefficient of 0.09 and no constraints. Manager Q makes 600 independent bets a year with an information coefficient of 0.03, but a long-only rule gives a transfer coefficient of 0.5. Each would run 5% active risk.</p>' +
      '<p style="margin-bottom:0">The fund’s benchmark has a Sharpe ratio of 0.35 and a volatility of 16%.</p>'
  };
  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';

  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">The fundamental law says a manager’s information ratio comes from three things: how good each call is (the information coefficient, IC), how many independent calls a year (breadth), and how much of each view survives the portfolio’s rules (the transfer coefficient). A little skill across many bets can beat a lot of skill across a few.</p>' +
      '<div class="tool"><div class="tool-body"><div class="btn-row" style="gap:6px;margin-bottom:10px"><button class="btn small" type="button" data-pr="0.10,25,1">Stock picker: IC 0.10, 25 bets</button><button class="btn small" type="button" data-pr="0.03,500,1">Quant: IC 0.03, 500 bets</button><button class="btn small" type="button" data-pr="0.03,500,0.5">Quant, long-only: TC 0.5</button></div>' +
      '<div class="tool-grid"><div class="fields">' +
      rng('amIc', 'Information coefficient (skill per bet)', 0, 0.15, 0.005, 0.05) + rng('amBr', 'Independent bets a year (breadth)', 1, 1000, 1, 400) + rng('amTc', 'Transfer coefficient', 0.2, 1, 0.05, 1) + rng('amSa', 'Active risk', 1, 10, 0.5, 4) +
      '</div><div><div class="results" id="amRes"></div></div></div><p class="small" id="amNote" style="margin-top:12px"></p></div></div>';
    const q = s => el.querySelector(s);
    el.querySelectorAll('[data-pr]').forEach(b => b.addEventListener('click', () => { const [a, c, d] = b.dataset.pr.split(','); q('#amIc').value = a; q('#amBr').value = c; q('#amTc').value = d; draw(); }));
    const draw = () => {
      const ic = +q('#amIc').value, br = +q('#amBr').value, tc = +q('#amTc').value, sa = +q('#amSa').value / 100, x = ir(ic, br, tc);
      q('#amIcO').textContent = ic.toFixed(3); q('#amBrO').textContent = br; q('#amTcO').textContent = tc.toFixed(2); q('#amSaO').textContent = (sa * 100).toFixed(1) + '%';
      q('#amRes').innerHTML = stat('Information ratio', x.toFixed(2), tc.toFixed(2) + ' × ' + ic.toFixed(3) + ' × √' + br + ' = ' + tc.toFixed(2) + ' × ' + ic.toFixed(3) + ' × ' + Math.sqrt(br).toFixed(2), true) +
        stat('Expected active return', (x * sa * 100).toFixed(2) + '%', 'IR × active risk: ' + x.toFixed(2) + ' × ' + (sa * 100).toFixed(1) + '%') +
        stat('Best active risk to take', (optRisk(x, SR_B, SD_B) * 100).toFixed(1) + '%', 'IR ÷ benchmark Sharpe 0.40 × benchmark volatility 15%') +
        stat('Best Sharpe ratio, mixed with the benchmark', maxSharpe(x, SR_B).toFixed(2), '√(0.40² + IR²)');
      q('#amNote').textContent = tc < 1 ? 'Constraints throw away part of every view: the information ratio falls in step with the transfer coefficient.' :
        br >= 100 && ic <= 0.05 ? 'Modest skill across many bets: breadth is doing the work. The catch is that the bets must really be independent; ten bets on the same theme count as one.' :
        br < 50 ? 'Few bets: even real skill gives a modest information ratio, because each call is a big share of the result.' : 'Move skill and breadth to see which adds more. Doubling skill doubles the IR; doubling breadth adds only about 41%.';
    };
    ['amIc', 'amBr', 'amTc', 'amSa'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
  }
})();
