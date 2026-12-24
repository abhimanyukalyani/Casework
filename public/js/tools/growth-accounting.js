/* Topic: Economic growth accounting (Level II). Plan path: calculator, then item set.
   Split GDP growth into productivity, capital and labour, then see where growth settles once capital deepening fades. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  function split(tfp, alpha, k, l) {
    const cap = alpha * k, lab = (1 - alpha) * l, gdp = tfp + cap + lab;
    return { cap, lab, gdp, perWorker: tfp + alpha * (k - l), steadyPerWorker: tfp / (1 - alpha), steadyGdp: tfp / (1 - alpha) + l };
  }
  window.GA = { split };

  C['l2-growth-accounting'] = {
    titles: { calculator: 'Where a country’s growth comes from', practice: 'Item set: Mahanadi’s boom' },
    calculator: [mount],
    vignette:
      '<p style="margin-top:0">An economist studies <strong>Mahanadi</strong>, a fast-growing economy. Total factor productivity grows 1.5% a year, the capital stock 7% and the labour force 2%. Capital’s share of income is 0.35.</p>' +
      '<p style="margin-bottom:0">She expects capital to keep growing faster than labour for some years, but asks what will happen once that slows.</p>'
  };
  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';

  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">Output grows when an economy gets better at using what it has (total factor productivity), adds machines and buildings (capital), or adds workers (labour). Capital and labour count in proportion to their shares of income.</p>' +
      '<div class="tool"><div class="tool-body"><div class="btn-row" style="gap:6px;margin-bottom:10px"><button class="btn small" type="button" data-pr="1.5,0.35,7,2">A fast-growing economy</button><button class="btn small" type="button" data-pr="0.8,0.35,2,0">A mature economy</button></div>' +
      '<div class="tool-grid"><div class="fields">' +
      rng('gaA', 'Productivity growth', 0, 3, 0.1, 1) + rng('gaS', 'Capital’s share of income', 0.2, 0.6, 0.05, 0.4) + rng('gaK', 'Capital growth', 0, 10, 0.5, 5) + rng('gaL', 'Labour growth', -1, 3, 0.5, 1) +
      '</div><div><div class="results" id="gaRes"></div><div style="margin-top:12px" id="gaBar"></div></div></div><p class="small" id="gaNote" style="margin-top:12px"></p></div></div>';
    const q = s => el.querySelector(s);
    el.querySelectorAll('[data-pr]').forEach(b => b.addEventListener('click', () => { const v = b.dataset.pr.split(','); ['gaA', 'gaS', 'gaK', 'gaL'].forEach((id, i) => { q('#' + id).value = v[i]; }); draw(); }));
    const pc = v => (v < -0.0005 ? '−' : '') + Math.abs(v).toFixed(2) + '%';
    const draw = () => {
      const a = +q('#gaA').value, s = +q('#gaS').value, k = +q('#gaK').value, l = +q('#gaL').value, x = split(a, s, k, l);
      q('#gaAO').textContent = a.toFixed(1) + '%'; q('#gaSO').textContent = s.toFixed(2); q('#gaKO').textContent = k.toFixed(1) + '%'; q('#gaLO').textContent = l.toFixed(1) + '%';
      q('#gaRes').innerHTML = stat('GDP growth', pc(x.gdp), a.toFixed(1) + ' + ' + s.toFixed(2) + ' × ' + k.toFixed(1) + ' + ' + (1 - s).toFixed(2) + ' × ' + l.toFixed(1), true) +
        stat('Growth per worker', pc(x.perWorker), 'productivity + capital’s share × (capital − labour growth)') +
        stat('Long-run growth per worker', pc(x.steadyPerWorker), 'once capital deepening fades: ' + a.toFixed(1) + ' ÷ (1 − ' + s.toFixed(2) + ')') +
        stat('Long-run GDP growth', pc(x.steadyGdp), 'long-run growth per worker + labour growth');
      const parts = [['Productivity', a, 'var(--navy)'], ['Capital', x.cap, 'var(--blue-600)'], ['Labour', x.lab, 'var(--blue-200)']], tot = parts.reduce((t, p) => t + Math.max(0, p[1]), 0) || 1;
      q('#gaBar').innerHTML = '<div style="display:flex;height:16px;border-radius:8px;overflow:hidden;border:1px solid var(--line-2)">' + parts.map(p => '<span style="width:' + (Math.max(0, p[1]) / tot * 100).toFixed(1) + '%;background:' + p[2] + '"></span>').join('') + '</div>' +
        '<p class="small legend" style="margin:6px 0 0">' + parts.map(p => '<span class="li"><span class="key" style="background:' + p[2] + '"></span>' + p[0] + ' ' + pc(p[1]) + '</span>').join('') + '</p>';
      q('#gaNote').textContent = k - l > 2 ? 'Capital is growing much faster than labour. Diminishing returns mean each extra machine per worker adds less, so this pace cannot last: growth per worker drifts down towards ' + pc(x.steadyPerWorker) + ', set by productivity alone.' :
        'Capital and labour grow at similar rates, so there is little capital deepening. Growth per worker comes mostly from productivity.';
    };
    ['gaA', 'gaS', 'gaK', 'gaL'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
  }
})();
