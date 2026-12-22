/* Topic: CAPM and the security market line (Level I). Plan path: calculator, then practice.
   Plot four stocks against the SML, read each one's alpha, then switch to the CML view to see why
   judging a single stock by total risk gives the wrong answer. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const req = (rf, rm, beta) => rf + beta * (rm - rf);
  const alpha = (forecast, rf, rm, beta) => forecast - req(rf, rm, beta);
  const cml = (rf, rm, sm, s) => rf + (rm - rf) / sm * s;
  window.CAPM = { req, alpha, cml };

  const STOCKS = [
    { n: 'Arun Foods', b: 1.2, f: 0.13, s: 0.30 },
    { n: 'Bela Power', b: 0.8, f: 0.09, s: 0.18 },
    { n: 'Chitra Steel', b: 1.5, f: 0.135, s: 0.35 },
    { n: 'Dhruv Pharma', b: 0.5, f: 0.09, s: 0.25 }
  ];
  const SM = 0.20;

  C['l1-capm-sml'] = {
    titles: { calculator: 'Plot four stocks on the security market line', practice: 'Practice' },
    calculator: [mount]
  };
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  const pc = v => (v * 100).toFixed(1) + '%';
  const sp = v => (v < -0.00005 ? '−' : v > 0.00005 ? '+' : '') + Math.abs(v * 100).toFixed(2) + '%';

  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">CAPM says a stock should earn the risk-free rate plus beta times the market risk premium. The security market line (SML) draws that rule against beta. A stock whose forecast return sits <strong>above</strong> the line offers more than its risk needs, so it looks undervalued. One <strong>below</strong> the line looks overvalued.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      rng('cmRf', 'Risk-free rate', 2, 9, 0.5, 6) + rng('cmRm', 'Expected market return', 8, 15, 0.5, 11) +
      '<div class="field"><span class="lbl">Plot the stocks against</span><div class="seg" role="group" aria-label="Which line"><button type="button" id="cmSml" aria-pressed="true">SML: beta</button><button type="button" id="cmCml" aria-pressed="false">CML: total risk</button></div></div>' +
      '</div><div id="cmPlot"></div></div>' +
      '<table class="data tight" style="margin-top:12px"><thead><tr><th>Stock</th><th>Beta</th><th>Forecast</th><th id="cmHReq">Required</th><th>Gap</th></tr></thead><tbody id="cmRows"></tbody></table>' +
      '<p class="small" id="cmNote" style="margin-top:12px"></p></div></div>';
    const q = s => el.querySelector(s);
    let view = 'sml';
    const draw = () => {
      const rf = +q('#cmRf').value / 100, rm = Math.max(+q('#cmRm').value / 100, rf + 0.005);
      q('#cmRfO').textContent = pc(rf); q('#cmRmO').textContent = pc(rm);
      const byB = view === 'sml', xmax = byB ? 2 : 0.4, ymin = 0, ymax = 0.2;
      const W = 360, H = 232, L = 38, R = 14, T = 10, B = 42, px = x => L + x / xmax * (W - L - R), py = y => T + (1 - (y - ymin) / (ymax - ymin)) * (H - T - B);
      const line = x => byB ? req(rf, rm, x) : cml(rf, rm, SM, x);
      let svg = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (byB ? 'Security market line' : 'Capital market line') + ' with four stocks">';
      [0, 0.05, 0.1, 0.15, 0.2].forEach(y => { svg += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + py(y) + '" y2="' + py(y) + '" stroke="#e3e9f0"/><text x="4" y="' + (py(y) + 4) + '">' + Math.round(y * 100) + '%</text>'; });
      (byB ? [0, 0.5, 1, 1.5, 2] : [0, 0.1, 0.2, 0.3, 0.4]).forEach(x => { svg += '<text x="' + px(x) + '" y="' + (H - 26) + '" text-anchor="middle">' + (byB ? x.toFixed(1) : Math.round(x * 100) + '%') + '</text>'; });
      svg += '<text x="' + ((L + W - R) / 2) + '" y="' + (H - 6) + '" text-anchor="middle">' + (byB ? 'beta' : 'standard deviation') + '</text>';
      svg += '<line x1="' + px(0) + '" y1="' + py(line(0)) + '" x2="' + px(xmax) + '" y2="' + py(Math.min(line(xmax), 0.4)) + '" stroke="#2a6096" stroke-width="2"/>';
      svg += '<circle cx="' + px(byB ? 1 : SM) + '" cy="' + py(rm) + '" r="4" fill="#fff" stroke="#2a6096" stroke-width="2"/><text x="' + (px(byB ? 1 : SM) - 6) + '" y="' + (py(rm) - 8) + '" text-anchor="end">Market</text>';
      let rows = '';
      STOCKS.forEach(s => {
        const x = byB ? s.b : s.s, need = line(x), gap = s.f - need, up = gap > 0.00005, dn = gap < -0.00005;
        svg += '<circle cx="' + px(x).toFixed(1) + '" cy="' + py(s.f).toFixed(1) + '" r="5" fill="' + (up ? '#2f7d4f' : dn ? '#b5473a' : '#6b7785') + '"/><text x="' + (px(x) + 7).toFixed(1) + '" y="' + (py(s.f) - 6).toFixed(1) + '">' + s.n.charAt(0) + '</text>';
        rows += '<tr><td>' + s.n + '</td><td>' + s.b.toFixed(1) + '</td><td>' + pc(s.f) + '</td><td>' + pc(need) + '</td><td>' + sp(gap) + '</td></tr>';
      });
      q('#cmPlot').innerHTML = svg + '</svg>';
      q('#cmRows').innerHTML = rows;
      q('#cmHReq').textContent = byB ? 'Required' : 'CML says';
      const a = STOCKS[0], ga = a.f - req(rf, rm, a.b), gc = a.f - cml(rf, rm, SM, a.s);
      q('#cmNote').textContent = byB
        ? 'Required return = ' + pc(rf) + ' + beta × (' + pc(rm) + ' − ' + pc(rf) + '). The gap is the stock’s alpha: forecast minus required. Arun Foods: ' + pc(a.f) + ' − ' + pc(req(rf, rm, a.b)) + ' = ' + sp(ga) + ', so it sits ' + (ga >= 0 ? 'above' : 'below') + ' the line.'
        : 'This is the trap. The CML measures total risk and only holds for efficient portfolios, mixes of the market (standard deviation 20%) and the risk-free asset. A single stock carries risk that diversification removes, and the market does not pay for that. Here Arun Foods shows a gap of ' + sp(gc) + ' against ' + sp(ga) + ' on the SML. Judge single stocks on the SML.';
    };
    const setView = v => { view = v; q('#cmSml').setAttribute('aria-pressed', v === 'sml'); q('#cmCml').setAttribute('aria-pressed', v === 'cml'); draw(); };
    q('#cmSml').addEventListener('click', () => setView('sml'));
    q('#cmCml').addEventListener('click', () => setView('cml'));
    ['cmRf', 'cmRm'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
  }
})();
