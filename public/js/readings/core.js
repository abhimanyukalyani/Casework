/* Reading pages: one page for each 2027 curriculum reading that no hands-on topic already covers.
   A reading page is added to window.TOPICS (kind: 'reading'), so the topic page, practice, review list, flashcards,
   question bank, search and progress all treat it like any other topic.

   window.Reading({ id, struggle, flow, ideas, case, questions, cards }) — written in public/js/readings/<level>-<area>.js
   - ideas: [{ h, p, eg, trap }]  one idea each: a heading, the idea in plain words, an everyday example, the exam trap
   - case:  { title, intro, steps: [StepCase steps] }   a checked step-by-step case (calculation readings)
        or  { title, intro, qa: [{ q, a }] }            a think-then-open case (descriptive readings)
   - questions: [{ stem, options: [{ text, correct } | { text, tag, why }], explain }]  ids are made here
   - cards: [[front, back], ...] */
(function () {
  'use strict';
  const FORMATS = window.FORMATS;
  FORMATS.explain = { name: 'Plain-English explainer', does: 'The reading’s ideas in plain words, each with an everyday example and the trap the exam sets' };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const byId = {};
  (window.READINGS || []).forEach(r => { byId[r.id] = r; });
  window.READING_BUILT = window.READING_BUILT || {};

  function ideasHtml(d) {
    return (d.flow ? '<p class="rd-flow"><b>How it fits together:</b> ' + d.flow + '</p>' : '') +
      '<ol class="rd-ideas">' + d.ideas.map((x, i) =>
        '<li class="rd-idea"><p class="rd-n" aria-hidden="true">' + (i + 1) + '</p><div><h3>' + x.h + '</h3><p>' + x.p + '</p>' +
        (x.eg ? '<p class="rd-eg"><span class="rd-lab">Everyday example</span>' + x.eg + '</p>' : '') +
        (x.trap ? '<p class="rd-trap"><span class="rd-lab">Exam trap</span>' + x.trap + '</p>' : '') + '</div></li>').join('') + '</ol>';
  }
  function qaCase(c) {
    return (c.intro ? '<div class="rd-case-intro">' + c.intro + '</div>' : '') +
      '<p class="small muted" style="margin:10px 0 8px">Answer each in your head first, then open it.</p>' +
      '<div class="rd-qa">' + c.qa.map((x, i) => '<details class="rd-q"><summary><span class="rd-qn">' + (i + 1) + '</span><span>' + x.q + '</span></summary><div class="rd-a">' + x.a + '</div></details>').join('') + '</div>';
  }

  /* "Watch and read": three videos and one book reading per page, filled from window.RESOURCES[id] when that data
     exists (another part of the site curates it). Accepts { videos: [{ title, url, channel }], book: { title, author, part, note } }.
     Only https links are shown. With no data the slot stays hidden. */
  function resourcesSlot(el, id) {
    const all = window.RESOURCES || {}, R = all[id];
    const safe = u => typeof u === 'string' && /^https:\/\/[^\s"'<>]+$/.test(u);
    if (!R) { el.hidden = true; return; }
    const vids = (R.videos || R.youtube || []).filter(v => v && safe(v.url)).slice(0, 3);
    const b = R.book || R.reading || null;
    if (!vids.length && !b) { el.hidden = true; return; }
    el.innerHTML = '<section class="rd-res" aria-labelledby="res-' + id + '"><h3 id="res-' + id + '">Watch and read</h3>' +
      (vids.length ? '<ul class="rd-vids">' + vids.map(v => '<li><a href="' + esc(v.url) + '" target="_blank" rel="noopener">' + esc(v.title || 'Video') + '<span class="sr-only"> (opens in a new tab)</span></a>' + (v.channel ? '<span class="small muted"> · ' + esc(v.channel) + '</span>' : '') + '</li>').join('') + '</ul>' : '') +
      (b ? '<p class="rd-book"><span class="rd-lab">Book reading</span>' + (b.url && safe(b.url) ? '<a href="' + esc(b.url) + '" target="_blank" rel="noopener">' + esc(b.title) + '</a>' : esc(b.title || '')) + (b.author ? ', ' + esc(b.author) : '') + (b.part ? ' · ' + esc(b.part) : '') + (b.note ? '<span class="small muted" style="display:block">' + esc(b.note) + '</span>' : '') + '</p>' : '') +
      '</section>';
  }

  window.Reading = function (d) {
    const r = byId[d.id];
    if (!r) { console.warn('Reading not in the map:', d.id); return; }
    if (r.page !== 'own') { console.warn('Reading is covered by a topic, not its own page:', d.id); return; }
    const hasCase = !!d.case;
    const path = ['explain'].concat(hasCase ? [d.case.steps ? 'builder' : 'case'] : [], d.questions && d.questions.length ? ['practice'] : []);
    window.TOPICS.push({
      id: r.id, level: r.level, subject: r.subject, title: r.title, kind: 'reading', reading: r,
      pathway: r.pathway || undefined,
      struggle: d.struggle, method: r.gist, example: hasCase ? d.case.title : r.gist,
      path, built: true
    });
    const titles = { explain: 'The ideas in plain words' };
    const content = { titles, explain: [ideasHtml(d), el => resourcesSlot(el, r.id)] };
    if (hasCase) {
      const f = d.case.steps ? 'builder' : 'case';
      titles[f] = d.case.title;
      content[f] = d.case.steps ? [el => window.StepCase(el, d.case.intro, d.case.steps, end => { end.innerHTML = d.case.done ? '<p class="small" style="margin:12px 0 0"><b>Done.</b> ' + d.case.done + '</p>' : ''; })] : qaCase(d.case);
    }
    if (d.titles) Object.assign(titles, d.titles);
    C[r.id] = content;
    (d.questions || []).forEach((q, i) => window.QUESTIONS.push(Object.assign({ id: 'q-' + r.id + '-' + (i + 1), topic: r.id }, q)));
    (d.cards || []).forEach(([front, back], i) => window.CARDS.push({ id: 'c-' + r.id + '-' + (i + 1), level: r.level, subject: r.subject, topic: r.id, front, back }));
    window.READING_BUILT[r.id] = true;
  };
  window.ReadingEsc = esc;
  window.ReadingResources = resourcesSlot;
})();
