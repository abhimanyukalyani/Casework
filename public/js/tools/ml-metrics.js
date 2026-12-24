/* Topic: Machine learning and big data projects (Level II). Plan path: calculator, then item set.
   A confusion-matrix calculator, then a default model's threshold slider that trades precision for recall. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  function metrics(tp, fp, fn, tn) {
    const p = tp / (tp + fp), r = tp / (tp + fn);
    return { precision: p, recall: r, accuracy: (tp + tn) / (tp + fp + fn + tn), f1: 2 * p * r / (p + r) };
  }
  /* 100 loan applications with fixed model scores: 40 later defaulted, 60 did not */
  const LOANS = (function () {
    let s = 2024; const u = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    const out = [];
    for (let i = 0; i < 100; i++) { const bad = i < 40, base = bad ? 0.62 : 0.36; out.push({ bad, score: Math.max(0.01, Math.min(0.99, base + (u() + u() + u() - 1.5) * 0.34)) }); }
    return out;
  })();
  function atThreshold(th) { let tp = 0, fp = 0, fn = 0, tn = 0; LOANS.forEach(l => { const flag = l.score >= th; if (flag && l.bad) tp++; else if (flag) fp++; else if (l.bad) fn++; else tn++; }); return { tp, fp, fn, tn }; }
  window.ML = { metrics, atThreshold, LOANS };

  C['l2-machine-learning'] = {
    titles: { calculator: 'Read a confusion matrix, then move the threshold', practice: 'Item set: a fraud model' },
    calculator: [mountMatrix, '<h3 style="margin:28px 0 6px">The threshold trade-off</h3><p class="muted small" style="max-width:62ch">A default model gives each of 100 loan applications a score; 40 of them later defaulted. You choose the score above which an application is flagged. Watch precision and recall pull against each other.</p>', mountThreshold],
    vignette:
      '<p style="margin-top:0">A bank tests a fraud-detection model on 1,000 card transactions, of which 60 were fraudulent. The model flags 75 transactions: 45 of them are fraud and 30 are not. It misses the other 15 frauds and correctly clears 910 genuine transactions.</p>'
  };
  function stat(k, v, f, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="f">' + f + '</div></div>'; }

  function mountMatrix(el) {
    el.innerHTML = '<p style="margin-top:0">A classifier’s results fit in a two-by-two table: what it predicted against what really happened. Every measure of its performance is built from these four cells: true positives (TP), false positives (FP), false negatives (FN) and true negatives (TN). Type your own counts or keep the example.</p>' +
      '<div class="tool"><div class="tool-body"><div class="tool-grid"><div>' +
      '<div class="table-scroll"><table class="data tight" style="background:#fff"><thead><tr><th></th><th class="r">Actual yes</th><th class="r">Actual no</th></tr></thead><tbody>' +
      '<tr><th scope="row" style="text-align:left">Said yes</th><td class="r"><label class="sr-only" for="mlTP">True positives</label><input id="mlTP" type="number" min="0" value="40" style="width:64px;text-align:right"><div class="small muted">TP</div></td><td class="r"><label class="sr-only" for="mlFP">False positives</label><input id="mlFP" type="number" min="0" value="10" style="width:64px;text-align:right"><div class="small muted">FP</div></td></tr>' +
      '<tr><th scope="row" style="text-align:left">Said no</th><td class="r"><label class="sr-only" for="mlFN">False negatives</label><input id="mlFN" type="number" min="0" value="20" style="width:64px;text-align:right"><div class="small muted">FN</div></td><td class="r"><label class="sr-only" for="mlTN">True negatives</label><input id="mlTN" type="number" min="0" value="30" style="width:64px;text-align:right"><div class="small muted">TN</div></td></tr>' +
      '</tbody></table></div></div><div class="results" id="mlRes"></div></div></div></div>';
    const q = s => el.querySelector(s);
    const draw = () => {
      const v = ['TP', 'FP', 'FN', 'TN'].map(k => Math.max(0, Math.round(+q('#ml' + k).value || 0))), [tp, fp, fn, tn] = v;
      if (tp + fp === 0 || tp + fn === 0) { q('#mlRes').innerHTML = '<p class="small">Enter at least one true positive so precision and recall exist.</p>'; return; }
      const m = metrics(tp, fp, fn, tn);
      q('#mlRes').innerHTML = stat('Precision', m.precision.toFixed(3), 'TP ÷ (TP + FP) = ' + tp + ' ÷ ' + (tp + fp) + ': of those flagged, how many were right') +
        stat('Recall', m.recall.toFixed(3), 'TP ÷ (TP + FN) = ' + tp + ' ÷ ' + (tp + fn) + ': of the real cases, how many were caught') +
        stat('Accuracy', m.accuracy.toFixed(3), '(TP + TN) ÷ all = ' + (tp + tn) + ' ÷ ' + (tp + fp + fn + tn)) +
        stat('F1 score', m.f1.toFixed(3), '2 × P × R ÷ (P + R): the harmonic mean, pulled towards the weaker of the two', true);
    };
    ['TP', 'FP', 'FN', 'TN'].forEach(k => q('#ml' + k).addEventListener('input', draw)); draw();
  }

  function mountThreshold(el) {
    el.innerHTML = '<div class="tool"><div class="tool-body"><div class="tool-grid"><div class="fields"><div class="field"><label for="mlTh">Flag applications scoring at least <output id="mlThO"></output></label><input type="range" id="mlTh" min="0.1" max="0.9" step="0.05" value="0.5"></div><p class="small" id="mlCounts" style="margin:0"></p></div><div class="results" id="mlTr"></div></div><p class="small" id="mlNote" style="margin-top:10px"></p></div></div>';
    const q = s => el.querySelector(s);
    const draw = () => {
      const th = +q('#mlTh').value, c = atThreshold(th);
      q('#mlThO').textContent = th.toFixed(2);
      q('#mlCounts').textContent = 'Flagged ' + (c.tp + c.fp) + ': ' + c.tp + ' later defaulted, ' + c.fp + ' did not. Missed ' + c.fn + ' defaulters.';
      if (c.tp + c.fp === 0) { q('#mlTr').innerHTML = stat('Precision', '–', 'nothing flagged') + stat('Recall', '0.000', 'every defaulter missed'); q('#mlNote').textContent = 'Set the bar so high that nothing is flagged and you catch no defaulters at all.'; return; }
      const m = metrics(c.tp, c.fp, c.fn, c.tn);
      q('#mlTr').innerHTML = stat('Precision', m.precision.toFixed(3), c.tp + ' ÷ ' + (c.tp + c.fp)) + stat('Recall', m.recall.toFixed(3), c.tp + ' ÷ ' + (c.tp + c.fn)) + stat('F1 score', m.f1.toFixed(3), 'balances the two', true);
      q('#mlNote').textContent = th <= 0.3 ? 'A low bar catches nearly every defaulter but turns away many good borrowers: high recall, low precision.' : th >= 0.7 ? 'A high bar flags only the clearest cases: they are usually right, but many defaulters slip through. High precision, low recall.' : 'In between, you trade one kind of mistake for the other. Which matters more depends on the cost of a bad loan against the cost of a lost good customer.';
    };
    q('#mlTh').addEventListener('input', draw); draw();
  }
})();
