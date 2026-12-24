/* Learn it first on topic pages: the teaching before the tools.
   Same structure and look as the reading pages (rd- classes): the big picture, the idea with an everyday example,
   the exam traps, a worked walk-through that matches the topic's own tool or case, and where it connects.
   It becomes Step 1 of each topic's path. Content is in js/data/learn-l*.js (window.LEARN).
   Videos and free articles come from window.RESOURCES[id] when that data exists; until then the slot stays hidden. */
(function () {
  'use strict';
  const FORMATS = window.FORMATS, TOPICS = window.TOPICS || [], LEARN = window.LEARN || {};
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  if (!FORMATS.explain) FORMATS.explain = { name: 'Learn it first', does: 'The ideas in plain words, each with an everyday example and the exam trap, then a worked walk-through, before any practice' };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* light formatting in the written content: **bold** and *italic*, nothing else */
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
  const byId = id => TOPICS.find(t => t.id === id);
  const LV = ['', 'Level I', 'Level II', 'Level III'];

  function html(t, L, practiceHref) {
    const ideas = [{ h: L.h || 'How it works', p: L.idea.slice(1).join(' '), eg: L.everyday, trap: L.traps[0] }];
    if (L.traps.length > 1) ideas.push({ h: 'More exam traps', traps: L.traps.slice(1) });
    const links = (L.links || []).filter(([id]) => byId(id));
    return '<details class="rd-lif" open><summary><span>The explanation</span><span class="small muted rd-lif-n">The idea, ' + L.traps.length + ' exam traps and a walk-through</span></summary>' +
      '<p class="rd-skip small">' + '<span data-vjump="' + t.id + '"></span>' + '<a href="' + practiceHref + '">Skip to practice</a></p>' +
      '<p class="rd-flow"><b>The big picture:</b> ' + md(L.idea[0]) + '</p>' +
      '<ol class="rd-ideas">' + ideas.map((x, i) =>
        '<li class="rd-idea"><p class="rd-n" aria-hidden="true">' + (i + 1) + '</p><div><h3>' + esc(x.h) + '</h3>' +
        (x.p ? '<p><span class="rd-lab">In plain words</span>' + md(x.p) + '</p>' : '') +
        (x.eg ? '<p class="rd-eg"><span class="rd-lab">Everyday example</span>' + md(x.eg) + '</p>' : '') +
        (x.trap ? '<p class="rd-trap"><span class="rd-lab">Exam trap</span>' + md(x.trap) + '</p>' : '') +
        (x.traps ? x.traps.map(tr => '<p class="rd-trap">' + md(tr) + '</p>').join('') : '') + '</div></li>').join('') + '</ol>' +
      '<div class="rd-walk"><h3>Walk through it</h3>' + (L.setup ? '<p>' + md(L.setup) + '</p>' : '') +
        '<ol>' + L.steps.map(x => '<li>' + md(x) + '</li>').join('') + '</ol>' + (L.result ? '<p class="rd-walk-end">' + md(L.result) + '</p>' : '') + '</div>' +
      (links.length ? '<div class="rd-place"><p class="small muted" style="margin:0 0 6px">How it connects</p><ul>' +
        links.map(([id, why]) => { const x = byId(id); return '<li><span class="rd-lab">' + LV[x.level] + '</span><a href="#/topic/' + id + '">' + esc(x.title) + '</a>: ' + md(why) + '</li>'; }).join('') + '</ul></div>' : '') +
      '</details>';
  }

  /* the same "Watch and read" slot as the reading pages: { videos: [{ title, url, channel }], book: { title, author, part, note, url } } */
  function resourcesSlot(el, id) {
    if (window.ReadingResources) return window.ReadingResources(el, id);
    const R = (window.RESOURCES || {})[id];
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
  window.LearnResources = resourcesSlot;

  /* A button near the top of every lesson, reading and topic page that jumps to its videos and free articles */
  window.VideoJump = function (id) {
    const R = (window.RESOURCES || {})[id]; if (!R) return '';
    const n = (R.videos || []).filter(v => v && /^https:\/\//.test(v.url || '')).length;
    const a = (R.articles || []).filter(x => x && /^https:\/\//.test(x.url || '')).length;
    if (!n && !a) return '';
    return '<button type="button" class="vid-jump" data-jump="res-' + esc(id) + '"><span class="vid-play" aria-hidden="true">▶</span>' +
      (n ? n + ' video' + (n > 1 ? 's' : '') : '') + (n && a ? ' and ' + a + ' article' + (a > 1 ? 's' : '') : a ? a + ' article' + (a > 1 ? 's' : '') : '') + '</button>';
  };
  window.VideoJumpFill = id => document.querySelectorAll('[data-vjump="' + id + '"]').forEach(el => { el.outerHTML = window.VideoJump(id); });
  if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-jump]'); if (!b) return;
    const t = document.getElementById(b.dataset.jump); if (!t) return;
    const lif = t.closest('details'); if (lif && !lif.open) lif.open = true;
    (t.closest('.rd-res') || t).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  });

  TOPICS.forEach(t => {
    const L = LEARN[t.id];
    if (!L || t.kind === 'reading') return;
    if (t.path[0] !== 'explain') t.path.unshift('explain');
    const content = C[t.id] = C[t.id] || {};
    content.titles = Object.assign({}, content.titles, { explain: 'The idea, then a worked walk-through' });
    const first = t.path.find(f => f !== 'explain') || 'practice';
    content.explain = [html(t, L, '#/topic/' + t.id + '/' + first), el => resourcesSlot(el, t.id)];
  });
})();
