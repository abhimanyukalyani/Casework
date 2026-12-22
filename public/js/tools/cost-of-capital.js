/* Topic: Cost of capital, levering beta and country risk (Level II). Plan path: calculator, then item set.
   Unlever a listed comparable's beta, relever it for the project, then build the cost of equity and the WACC. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const unlever = (be, de, t) => be / (1 + (1 - t) * de);
  const relever = (ba, de, t) => ba * (1 + (1 - t) * de);
  function build(o) {
    const ba = unlever(o.compBeta, o.compDE, o.t), be = relever(ba, o.de, o.t), crp = o.useCrp ? o.spread * o.volRatio : 0;
    const ke = o.rf + be * (o.erp + crp), wd = o.de / (1 + o.de), we = 1 - wd, kd = o.kd * (1 - o.t);
    return { ba, be, crp, ke, wd, we, kdAfter: kd, wacc: we * ke + wd * kd };
  }
  const BASE = { compBeta: 1.28, compDE: 0.8, t: 0.25, de: 0.5, rf: 0.07, erp: 0.06, kd: 0.09, spread: 0.02, volRatio: 1.5, useCrp: false };
  window.COC = { unlever, relever, build, BASE };

  C['l2-cost-of-capital'] = {
    titles: { calculator: 'Borrow a beta, then build the hurdle rate', practice: 'Item set: Satpura Valves' },
    calculator: [mount],
    vignette:
      '<p style="margin-top:0"><strong>Satpura Valves</strong> is unlisted, so its analyst borrows a beta from Vindhya Pipes, a listed company in the same business. Vindhya’s equity beta is 1.28 and its debt-to-equity ratio is 0.8. Both companies pay tax at 25%. Satpura’s debt-to-equity ratio is 0.5.</p>' +
      '<p style="margin-bottom:0">The risk-free rate is 7%, the equity risk premium 6% and Satpura’s pre-tax cost of debt 9%. Satpura is also weighing a plant abroad, where the government’s dollar bonds yield 2% more than comparable US Treasuries and the local stock market is 1.5 times as volatile as its government bond market.</p>'
  };

  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }
  const rng = (id, label, min, max, step, val) => '<div class="field"><label for="' + id + '">' + label + ' <output id="' + id + 'O"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  const pc = v => (v * 100).toFixed(2) + '%';

  function mount(el) {
    el.innerHTML = '<p style="margin-top:0">An unlisted company has no beta of its own. Take a listed comparable’s beta, strip out its debt to get the business risk alone (the asset beta), then add back your own debt. Leverage raises equity beta, so the comparable’s beta cannot be used as it stands.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields">' +
      rng('ccB', 'Comparable’s equity beta', 0.6, 2, 0.02, 1.28) + rng('ccCD', 'Comparable’s debt-to-equity', 0, 2, 0.1, 0.8) + rng('ccD', 'Your debt-to-equity', 0, 2, 0.1, 0.5) + rng('ccT', 'Tax rate', 0, 40, 1, 25) +
      '<div class="field"><span class="lbl">Where is the project?</span><div class="seg" role="group" aria-label="Country risk"><button type="button" data-c="0" aria-pressed="true">At home</button><button type="button" data-c="1" aria-pressed="false">Abroad, with country risk</button></div></div>' +
      '<p class="small muted" style="margin:0">Risk-free 7%, equity risk premium 6%, pre-tax cost of debt 9%. Abroad: sovereign spread 2%, stock market 1.5 times as volatile as bonds.</p>' +
      '</div><div><div class="results" id="ccRes"></div></div></div><p class="small" id="ccNote" style="margin-top:12px"></p></div></div>';
    const q = s => el.querySelector(s), o = Object.assign({}, BASE);
    el.querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', () => { o.useCrp = b.dataset.c === '1'; el.querySelectorAll('[data-c]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); draw(); }));
    const draw = () => {
      o.compBeta = +q('#ccB').value; o.compDE = +q('#ccCD').value; o.de = +q('#ccD').value; o.t = +q('#ccT').value / 100;
      q('#ccBO').textContent = o.compBeta.toFixed(2); q('#ccCDO').textContent = o.compDE.toFixed(1); q('#ccDO').textContent = o.de.toFixed(1); q('#ccTO').textContent = Math.round(o.t * 100) + '%';
      const x = build(o), tt = (1 - o.t).toFixed(2);
      q('#ccRes').innerHTML = stat('1. Asset beta', x.ba.toFixed(3), o.compBeta.toFixed(2) + ' ÷ [1 + ' + tt + ' × ' + o.compDE.toFixed(1) + ']') +
        stat('2. Your equity beta', x.be.toFixed(3), x.ba.toFixed(3) + ' × [1 + ' + tt + ' × ' + o.de.toFixed(1) + ']') +
        stat('3. Cost of equity', pc(x.ke), '7% + ' + x.be.toFixed(3) + ' × (6%' + (o.useCrp ? ' + country premium ' + pc(x.crp) : '') + ')', true) +
        stat('4. WACC', pc(x.wacc), pc(x.we) + ' × ' + pc(x.ke) + ' + ' + pc(x.wd) + ' × 9% × ' + tt, true);
      q('#ccNote').textContent = (o.useCrp ? 'Country risk premium = sovereign spread × equity volatility ÷ bond volatility = 2% × 1.5 = 3%. It is added to the equity risk premium, so beta scales it too. ' : '') +
        (o.de > o.compDE ? 'You carry more debt than the comparable, so your equity beta is higher than its ' + o.compBeta.toFixed(2) + '.' : o.de < o.compDE ? 'You carry less debt than the comparable, so your equity beta is lower than its ' + o.compBeta.toFixed(2) + '.' : 'Same leverage as the comparable, so the same equity beta.');
    };
    ['ccB', 'ccCD', 'ccD', 'ccT'].forEach(id => q('#' + id).addEventListener('input', draw)); draw();
  }
})();
