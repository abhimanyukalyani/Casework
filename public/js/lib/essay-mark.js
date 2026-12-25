/* The AI marker for written answers, in the question bank's essays and the Written tool on topic pages.
   It fills in the same tick boxes a reader uses to mark their own answer, so every mark can be overruled, and the page works
   as before when the free allowance is used up or the model fails. Nothing is sent until the button is pressed.
     EssayMark.bar(ai)       the button, or the estimate once there is one
     EssayMark.note(ai, k)   what the marker said about guide point k
     EssayMark.wire(el, { input, done })   el holds the bar; input() gives { prompt, model, guide, essay }; done(ai) shows the marks */
(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const sum = ai => ai.points.reduce((n, p) => n + p.got, 0), of = ai => ai.points.reduce((n, p) => n + p.of, 0);
  const bar = ai => '<div class="em">' + (ai
    ? '<p class="em-sum"><b>AI estimate: ' + sum(ai) + ' of ' + of(ai) + ' points.</b> It can be wrong. Check it against the guide and change any tick.</p>'
    : '<button type="button" class="d-pick on-cream" data-em-go>Mark it with AI</button><p class="em-say" role="status">An estimate, point by point. Sends only this question, its guide and your answer. Or tick the points yourself.</p>') + '</div>';
  function note(ai, k) {
    const p = ai && ai.points[k]; if (!p) return '';
    return '<span class="em-note ' + (p.got === p.of ? 'yes' : p.got ? 'part' : 'no') + '">' + (p.got === p.of ? 'Earned' : p.got ? p.got + ' of ' + p.of : 'Missing') + (p.quote ? ': “' + esc(p.quote) + '”' : '') + (p.why ? (p.quote ? '. ' : ': ') + esc(p.why) : '') + '</span>';
  }
  function wire(el, o) {
    const b = el && el.querySelector('[data-em-go]'); if (!b) return;
    const say = el.querySelector('.em-say');
    b.addEventListener('click', async () => {
      if (b.disabled) return;
      let x; try { x = window.AskMark.clean(o.input()); } catch (e) { say.textContent = e.message; return; }
      b.disabled = true; b.textContent = 'Marking…'; say.textContent = '';
      try {
        const none = window.AskMark.quick(x), r = none ? { marks: none, model: '' } : await window.Ask.mark(x);
        o.done({ points: r.marks.map((m, i) => ({ got: m.got, of: x.guide[i].pts, quote: m.quote, why: m.why })), by: r.model || '' });
      } catch (e) {
        if (!el.isConnected) return;
        b.disabled = false; b.textContent = 'Try again'; b.hidden = !!(e && e.stop);
        say.innerHTML = esc((e && e.message) || 'The marker did not answer.') + ' You can still tick the points yourself.' + (e && e.own ? ' <button type="button" class="ask-link" data-em-key>Use your own key</button>' : '');
        const k = say.querySelector('[data-em-key]'); if (k) k.addEventListener('click', () => { b.hidden = false; window.Ask.ownKey(); });
      }
    });
  }
  window.EssayMark = { bar, note, wire };
})();
