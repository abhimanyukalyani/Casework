/* Shared Level III formats.
   CaseFile(el, { intro, docs: [{ title, html }], questions: [{ ask, options: [{ t, ok, why }] }] })
     Notes and documents first, then one choice at a time with feedback.
   Written(el, { prompt, limit, model, points: [string] })
     Write an answer, then compare it with a model answer and tick the marking points it earns, or have the AI marker
     (js/lib/essay-mark.js) suggest the ticks. */
(function () {
  'use strict';
  window.CaseFile = function (el, cfg) {
    el.innerHTML = (cfg.intro ? '<p style="margin-top:0">' + cfg.intro + '</p>' : '') +
      '<div class="tool"><div class="tool-body">' + cfg.docs.map(d => '<details class="cf-doc" style="border:1px solid var(--line);border-radius:8px;background:#fff;margin:0 0 8px;padding:10px 14px"><summary style="cursor:pointer;font-weight:600">' + d.title + '</summary><div class="small" style="margin-top:8px">' + d.html + '</div></details>').join('') +
      cfg.questions.map((Q, i) => '<div class="cf-q" style="margin-top:16px"><p style="margin:0 0 8px;font-weight:600">' + (i + 1) + '. ' + Q.ask + '</p><div class="btn-row" style="flex-direction:column;align-items:stretch;gap:8px">' +
        Q.options.map((o, k) => '<button type="button" class="btn small" data-q="' + i + '" data-o="' + k + '" style="justify-content:flex-start;text-align:left;white-space:normal;line-height:1.35;padding:10px 12px;height:auto;min-height:44px">' + o.t + '</button>').join('') + '</div><div id="cfFb' + i + '" style="margin-top:8px"></div></div>').join('') +
      '</div></div>';
    el.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.q, o = cfg.questions[i].options[+b.dataset.o];
      el.querySelectorAll('[data-q="' + i + '"]').forEach(x => x.setAttribute('aria-pressed', x === b));
      el.querySelector('#cfFb' + i).innerHTML = '<div class="panel' + (o.ok ? ' blue' : '') + '" style="padding:10px 14px"><p style="margin:0 0 4px;font-weight:600">' + (o.ok ? 'Yes.' : 'Not quite.') + '</p><p class="small" style="margin:0">' + o.why + '</p></div>';
    }));
  };
  window.Written = function (el, cfg) {
    const id = 'wr' + Math.random().toString(36).slice(2, 8);
    el.innerHTML = '<div class="tool"><div class="tool-body"><p style="margin:0 0 8px">' + cfg.prompt + '</p>' +
      '<label class="sr-only" for="' + id + '">Your answer</label><textarea id="' + id + '" rows="6" class="inp" style="height:auto;padding:10px 12px;resize:vertical;width:100%;font:15px/1.5 var(--sans)" placeholder="Write your answer here, as you would in the exam."></textarea>' +
      '<p class="small muted" id="' + id + 'C" style="margin:4px 0 0">0 words' + (cfg.limit ? ' (aim for ' + cfg.limit + ' or fewer)' : '') + '</p>' +
      '<div class="btn-row" style="margin-top:10px"><button type="button" class="btn small" id="' + id + 'B">Compare with the model answer</button></div><div id="' + id + 'O" style="margin-top:12px"></div></div></div>';
    const ta = el.querySelector('#' + id), cnt = el.querySelector('#' + id + 'C');
    ta.addEventListener('input', () => { const n = (ta.value.trim().match(/\S+/g) || []).length; cnt.textContent = n + ' words' + (cfg.limit ? (n > cfg.limit ? ': over the ' + cfg.limit + '-word aim' : ' (aim for ' + cfg.limit + ' or fewer)') : ''); });
    el.querySelector('#' + id + 'B').addEventListener('click', () => {
      const out = el.querySelector('#' + id + 'O');
      out.innerHTML = '<div class="panel blue" style="padding:12px 14px"><p style="margin:0 0 6px;font-weight:600">Model answer</p><p class="small" style="margin:0">' + cfg.model + '</p></div>' +
        '<p style="margin:12px 0 6px;font-weight:600">Marking guide: tick each point your answer makes</p><div data-em></div>' +
        cfg.points.map((p, k) => '<label class="small" style="display:flex;gap:8px;align-items:flex-start;margin-bottom:6px"><input type="checkbox" data-pt="' + k + '" style="margin-top:2px;flex:none;width:18px;height:18px"> <span>' + p + '<span data-emn="' + k + '"></span></span></label>').join('') +
        '<p class="small" id="' + id + 'S" style="margin:8px 0 0;font-weight:600">0 of ' + cfg.points.length + ' points</p>';
      out.querySelectorAll('[data-pt]').forEach(c => c.addEventListener('change', () => { const n = out.querySelectorAll('[data-pt]:checked').length; out.querySelector('#' + id + 'S').textContent = n + ' of ' + cfg.points.length + ' points' + (n === cfg.points.length ? ': full marks.' : ''); }));
      const E = window.EssayMark, em = out.querySelector('[data-em]'), plain = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent; };
      if (E) {
        em.innerHTML = E.bar();
        E.wire(em, { input: () => ({ prompt: plain(cfg.prompt), model: plain(cfg.model), guide: cfg.points.map(p => ({ pts: 1, text: plain(p) })), essay: ta.value }), done: ai => {
          em.innerHTML = E.bar(ai);
          ai.points.forEach((p, k) => { out.querySelector('[data-pt="' + k + '"]').checked = p.got === p.of; out.querySelector('[data-emn="' + k + '"]').innerHTML = E.note(ai, k); });
          out.querySelector('[data-pt]').dispatchEvent(new Event('change'));
        } });
      }
    });
  };
})();
