/* A worked case that checks each step before the next one opens.
   steps: [{ ask, unit, ans, tol, dp, wrong: [{ v, tol, msg }], hint, show }]. After two misses a step offers its working.
   onDone(el) runs when the last step is right. Returns nothing; all state lives in the closure. */
(function () {
  'use strict';
  const num = s => { const t = String(s).replace(/[,\s%]/g, '').replace(/[−–]/g, '-'); return t === '' ? NaN : Number(t); };
  window.StepCase = function (el, intro, steps, onDone) {
    let at = 0;
    const misses = steps.map(() => 0);
    el.innerHTML = (intro || '') + '<div class="tool"><div class="tool-body"><ol class="scase" style="list-style:none;margin:0;padding:0;display:grid;gap:14px"></ol><div class="scase-end"></div></div></div>';
    const list = el.querySelector('.scase'), end = el.querySelector('.scase-end');
    const fmt = (v, dp) => v.toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp }).replace('-', '−');
    function draw() {
      list.innerHTML = steps.map((s, i) => {
        if (i > at) return '';
        const done = i < at, id = 'sc' + i;
        return '<li class="panel" style="padding:14px' + (done ? ';background:var(--blue-50)' : '') + '"><p class="eyebrow" style="margin:0 0 4px">Step ' + (i + 1) + ' of ' + steps.length + '</p>' +
          '<p style="margin:0 0 8px;font-weight:500">' + s.ask + '</p>' +
          (done ? '<p class="small" style="margin:0"><span aria-hidden="true" style="color:#1e5535">✓ </span><strong>' + fmt(s.ans, s.dp) + (s.unit || '') + '</strong> · ' + s.show + '</p>'
            : '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><label class="sr-only" for="' + id + '">Your answer</label><input class="inp" id="' + id + '" type="text" inputmode="decimal" placeholder="' + (s.ph || 'Your answer') + '" style="flex:1;min-width:120px;max-width:220px">' + (s.unit ? '<span class="muted">' + s.unit.trim() + '</span>' : '') +
              '<button class="btn primary small" type="button" data-check="' + i + '">Check</button>' + (misses[i] >= 2 ? '<button class="btn small" type="button" data-show="' + i + '">Show the working</button>' : '') + '</div>' +
              '<p class="small" role="status" id="' + id + 'Fb" style="margin:8px 0 0"></p>') + '</li>';
      }).join('');
      const b = list.querySelector('[data-check]');
      if (b) {
        const i = +b.dataset.check, inp = list.querySelector('#sc' + i);
        const go = () => check(i, inp.value);
        b.addEventListener('click', go);
        inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
      }
      const sh = list.querySelector('[data-show]');
      if (sh) sh.addEventListener('click', () => { at++; draw(); finish(); });
    }
    function check(i, raw) {
      const s = steps[i], v = num(raw), fb = list.querySelector('#sc' + i + 'Fb');
      if (!isFinite(v)) { fb.textContent = 'Enter a number' + (s.unit && s.unit.includes('%') ? ', in percent (for example 6 for 6%).' : '.'); return; }
      if (Math.abs(v - s.ans) <= s.tol) { at++; draw(); finish(); const nx = list.querySelector('#sc' + at); if (nx) nx.focus(); return; }
      misses[i]++;
      const w = (s.wrong || []).find(x => Math.abs(v - x.v) <= (x.tol != null ? x.tol : s.tol));
      fb.textContent = (w ? w.msg : 'Not quite. ' + s.hint) + (misses[i] >= 2 ? ' You can also see the working.' : '');
      if (misses[i] === 2) { draw(); list.querySelector('#sc' + i + 'Fb').textContent = (w ? w.msg : 'Not quite. ' + s.hint) + ' You can also see the working.'; list.querySelector('#sc' + i).value = raw; }
    }
    function finish() { if (at >= steps.length && onDone) onDone(end); }
    draw();
  };
})();
