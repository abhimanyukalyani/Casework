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
  FORMATS.explain = { name: 'Learn it first', does: 'The ideas in plain words, each with an everyday example and the exam trap, then a worked walk-through, before any practice' };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const byId = {};
  (window.READINGS || []).forEach(r => { byId[r.id] = r; });
  window.READING_BUILT = window.READING_BUILT || {};

  /* Learn it first: the big picture, each idea (plain words, everyday example, exam trap), a worked walk-through,
     and where the reading sits. On phones the whole section folds, with a link that skips to practice. */
  function walkHtml(w) {
    if (!w) return '';
    return '<div class="rd-walk"><h3>Walk through it</h3>' + (w.intro ? '<p>' + w.intro + '</p>' : '') +
      '<ol>' + w.steps.map(x => '<li>' + x + '</li>').join('') + '</ol>' + (w.end ? '<p class="rd-walk-end">' + w.end + '</p>' : '') + '</div>';
  }
  function placeHtml(r) {
    const same = (window.READINGS || []).filter(x => x.level === r.level && x.area === r.area);
    const i = same.findIndex(x => x.id === r.id), prev = same[i - 1], next = same[i + 1];
    const T = id => (window.TOPICS || []).find(t => t.id === id);
    const rel = r.related.map(T).filter(Boolean);
    const link = x => '<a href="#/readings/' + x.level + '/' + x.area + '">' + esc(x.title) + '</a>';
    const bits = [];
    if (prev) bits.push('<li><span class="rd-lab">Reading before</span>' + link(prev) + '</li>');
    if (next) bits.push('<li><span class="rd-lab">Reading after</span>' + link(next) + '</li>');
    if (rel.length) bits.push('<li><span class="rd-lab">Practise alongside</span>' + rel.map(t => '<a href="#/topic/' + t.id + '">' + esc(t.title) + '</a>').join(', ') + '</li>');
    return '<div class="rd-place"><p class="small muted" style="margin:0 0 6px">Learning module ' + r.n + ' of ' + same.length + ' in ' + esc(r.areaName) + ', Level ' + ['', 'I', 'II', 'III'][r.level] + '</p>' +
      (bits.length ? '<ul>' + bits.join('') + '</ul>' : '') + '</div>';
  }
  function ideasHtml(d, r, practiceHref) {
    return '<details class="rd-lif" open><summary><span>The explanation</span><span class="small muted rd-lif-n">' + d.ideas.length + ' ideas' + (d.walk ? ' and a walk-through' : '') + '</span></summary>' +
      '<p class="rd-skip small">' + '<span data-vjump="' + r.id + '"></span>' + '<a href="' + practiceHref + '">Skip to practice</a></p>' +
      (d.flow ? '<p class="rd-flow"><b>The big picture:</b> ' + d.flow + '</p>' : '') +
      '<ol class="rd-ideas">' + d.ideas.map((x, i) =>
        '<li class="rd-idea"><p class="rd-n" aria-hidden="true">' + (i + 1) + '</p><div><h3>' + x.h + '</h3><p><span class="rd-lab">In plain words</span>' + x.p + '</p>' +
        (x.eg ? '<p class="rd-eg"><span class="rd-lab">Everyday example</span>' + x.eg + '</p>' : '') +
        (x.trap ? '<p class="rd-trap"><span class="rd-lab">Exam trap</span>' + x.trap + '</p>' : '') + '</div></li>').join('') + '</ol>' +
      walkHtml(d.walk) + placeHtml(r) + '</details>';
  }
  function qaCase(c) {
    return (c.intro ? '<div class="rd-case-intro">' + c.intro + '</div>' : '') +
      '<p class="small muted" style="margin:10px 0 8px">Answer each in your head first, then open it.</p>' +
      '<div class="rd-qa">' + c.qa.map((x, i) => '<details class="rd-q"><summary><span class="rd-qn">' + (i + 1) + '</span><span>' + x.q + '</span></summary><div class="rd-a">' + x.a + '</div></details>').join('') + '</div>';
  }

  /* "Watch and read": three videos and two free articles per page, filled from window.RESOURCES[id] when that data
     exists (another part of the site curates it). Accepts { videos: [{ title, url, channel }], articles: [{ title, url, site, why }] }.
     Only https links are shown. With no data the slot stays hidden. */
  function resourcesSlot(el, id) {
    const all = window.RESOURCES || {}, R = all[id];
    const safe = u => typeof u === 'string' && /^https:\/\/[^\s"'<>]+$/.test(u);
    if (window.VideoJumpFill) setTimeout(() => window.VideoJumpFill(id), 0);
    if (!R) { el.hidden = true; return; }
    const vids = (R.videos || R.youtube || []).filter(v => v && safe(v.url)).slice(0, 3);
    const arts = (R.articles || []).filter(a => a && safe(a.url)).slice(0, 3);
    if (!vids.length && !arts.length) { el.hidden = true; return; }
    el.innerHTML = '<section class="rd-res" aria-labelledby="res-' + id + '"><h3 id="res-' + id + '">Watch and read</h3>' +
      (vids.length ? '<ul class="rd-vids">' + vids.map(v => '<li><a href="' + esc(v.url) + '" target="_blank" rel="noopener">' + esc(v.title || 'Video') + '<span class="sr-only"> (opens in a new tab)</span></a>' + (v.channel || v.length ? '<span class="small muted"> · ' + esc([v.channel, v.length].filter(Boolean).join(' · ')) + '</span>' : '') + (v.why ? '<span class="small rd-why">' + esc(v.why) + '</span>' : '') + '</li>').join('') + '</ul>' : '') +
      (arts.length ? '<h4 class="rd-more-h">Read more</h4><ul class="rd-vids rd-arts">' + arts.map(a => '<li><a href="' + esc(a.url) + '" target="_blank" rel="noopener">' + esc(a.title || 'Article') + '<span class="sr-only"> (opens in a new tab)</span></a>' + (a.site ? '<span class="small muted"> · ' + esc(a.site) + '</span>' : '') + (a.why ? '<span class="small rd-why">' + esc(a.why) + '</span>' : '') + '</li>').join('') + '</ul>' : '') +
      '<p class="small muted rd-ext">Videos open on YouTube and articles on their own sites, in a new tab. All are free; none is made by this site or by CFA Institute.</p>' +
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
    const titles = { explain: 'The ideas, then a worked walk-through' };
    const firstPractice = path.find(f => f !== 'explain') || 'explain';
    const content = { titles, explain: [ideasHtml(d, r, '#/topic/' + r.id + '/' + firstPractice), el => resourcesSlot(el, r.id)] };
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
