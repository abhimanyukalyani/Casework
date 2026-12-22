/* Learn and Practice: two separate sections with the same shape, linked chapter to chapter.
   Learn     #/learn                       pick a level
             #/learn/<level>               pick a subject (the curriculum's topic areas)
             #/learn/<level>/<area>        the subject's chapters in curriculum order (a table of contents)
             #/lesson/<reading id>         one chapter, taught in full: no questions on the page
   Practice  #/practice ... /<level>/<area>[/<reading id>]   the same chapters, each linked to its questions,
             tools and cases (the topic pages), a question bank quiz and flashcards.
   A chapter's lesson ends with an invitation to that chapter's practice, and its practice links back to the lesson. */
(function () {
  'use strict';
  const Routes = window.Routes = window.Routes || {};
  const LESSONS = window.LESSONS || {};
  const LP = window.LessonProgress;
  const ROMAN = { 1: 'I', 2: 'II', 3: 'III' };
  const A = () => window.App;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* plain-text maths written in the lessons (S_T, (1 + S_T)^T, e^(−rT)) shown as real subscripts and superscripts */
  const maths = h => h
    .replace(/([A-Za-zσ])_([A-Za-z0-9]{1,6})(?![A-Za-z0-9])/g, '$1<sub>$2</sub>')
    .replace(/\^\(([^()]{1,24})\)/g, '<sup>$1</sup>')
    .replace(/\^([−\-]?[A-Za-z0-9.]{1,6})/g, '<sup>$1</sup>');
  const md = s => maths(esc(s)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
  const plural = (n, w, ws) => n + ' ' + (n === 1 ? w : (ws || w + 's'));
  const R = () => window.READINGS || [];
  const reading = id => R().find(r => r.id === id);
  const topic = id => (window.TOPICS || []).find(t => t.id === id);
  const inArea = (l, aid) => R().filter(r => r.level === l && r.area === aid);
  const areas = l => (window.READING_AREAS || {})[l] || [];
  const areaName = (l, aid) => (areas(l).find(a => a[0] === aid) || [])[1];
  const icon = sid => window.SubjIcon ? '<span class="ic">' + window.SubjIcon(sid) + '</span>' : '';
  const crumbs = items => A().crumbs(items);
  const homes = r => (window.ReadingHomes ? window.ReadingHomes(r) : []);
  const words = L => JSON.stringify(L.sections).split(/\s+/).length;

  /* ---------- shared bits ---------- */
  function bar(done, n, label) {
    const p = n ? Math.round(done / n * 100) : 0;
    return '<span class="rd-bar" role="img" aria-label="' + esc(label || (p + '% read')) + '"><i style="width:' + p + '%"></i></span>';
  }
  function levelCards(base, note) {
    return '<div class="rd-levels">' + [1, 2, 3].map(l => {
      const list = R().filter(r => r.level === l), ready = list.filter(r => LESSONS[r.id]).length;
      return '<div class="stack"><a class="rd-level" href="#/' + base + '/' + l + '"><span class="lv">Level ' + ROMAN[l] + ' <span class="arrow-go" aria-hidden="true">→</span></span>' +
        '<span class="big tnum">' + list.length + '<small> chapters</small></span>' +
        '<span class="small">' + esc(note(l, list, ready)) + '</span></a></div>';
    }).join('') + '</div>';
  }
  function levelTabs(base, l) {
    return '<nav class="tabs" aria-label="Other levels">' + [1, 2, 3].map(x => '<a href="#/' + base + '/' + x + '" aria-current="' + (x === l) + '">Level ' + ROMAN[x] + '</a>').join('') + '</nav>';
  }
  function sectionSwitch(active, l, aid, id) {
    const learn = '#/' + (id ? 'lesson/' + id : 'learn' + (l ? '/' + l + (aid ? '/' + aid : '') : ''));
    const prac = '#/practice' + (l ? '/' + l + (aid ? '/' + aid + (id ? '/' + id : '') : '') : '');
    return '<nav class="ls-switch" aria-label="Learn or practise"><a href="' + learn + '" aria-current="' + (active === 'learn') + '">Learn</a><a href="' + prac + '" aria-current="' + (active === 'practice') + '">Practice</a></nav>';
  }

  /* ---------- Learn: level, subject, table of contents ---------- */
  function learnIndex() {
    document.title = 'Learn · Casework';
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Learn']]) +
      '<header class="page-head">' + sectionSwitch('learn') + '<h1>Learn the curriculum, chapter by chapter</h1>' +
      '<p class="lede">Each chapter is taught in full: every idea in plain words first, then the formal version, then a worked example with every step shown. No questions get in the way. When you finish a chapter, its practice is one tap away.</p></header>' +
      levelCards('learn', (l, list, ready) => ready ? ready + ' of ' + list.length + ' chapters taught in full so far' : 'Full lessons coming; short explainers for now') + '</div>';
  }
  function learnLevel(l) {
    if (!areas(l).length) return null;
    document.title = 'Level ' + ROMAN[l] + ' · Learn · Casework';
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Learn', '#/learn'], ['Level ' + ROMAN[l]]]) +
      '<header class="page-head">' + sectionSwitch('learn', l) + '<p class="eyebrow">Level ' + ROMAN[l] + '</p><h1>Pick a subject</h1>' +
      '<p class="lede">Read a subject from its first chapter to its last, in the curriculum’s order.</p>' + levelTabs('learn', l) + '</header>' +
      '<div class="subj-cards rd-areas">' + areas(l).map(([aid, name]) => {
        const list = inArea(l, aid), ready = list.filter(r => LESSONS[r.id]);
        const read = ready.reduce((a, r) => a + LP.share(r.id), 0);
        return '<div class="stack"><a class="subj-card" href="#/learn/' + l + '/' + aid + '">' + icon(list[0].subject) + '<span class="nm">' + esc(name) + '</span>' +
          '<span class="meta"><span>' + plural(list.length, 'chapter') + '</span><span>' + (ready.length ? ready.length + ' taught in full' : 'Lessons coming') + '</span></span>' +
          bar(read, list.length, Math.round(read) + ' of ' + list.length + ' chapters read') + '</a></div>';
      }).join('') + '</div></div>';
  }
  function learnArea(l, aid) {
    const name = areaName(l, aid); if (!name) return null;
    const list = inArea(l, aid);
    document.title = name + ' · Level ' + ROMAN[l] + ' · Learn · Casework';
    const totalMin = list.reduce((a, r) => a + (LESSONS[r.id] ? LESSONS[r.id].minutes : 0), 0);
    const first = list.find(r => LESSONS[r.id] && LP.share(r.id) < 1) || list.find(r => LESSONS[r.id]);
    const strip = '<nav class="subj-strip" aria-label="Subjects at Level ' + ROMAN[l] + '">' + areas(l).map(([id, nm]) =>
      '<a href="#/learn/' + l + '/' + id + '" aria-current="' + (id === aid) + '">' + (window.SubjIcon ? window.SubjIcon(inArea(l, id)[0].subject) : '') + esc(shortName(nm)) + '</a>').join('') + '</nav>';
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Learn', '#/learn'], ['Level ' + ROMAN[l], '#/learn/' + l], [name]]) +
      '<header class="page-head">' + sectionSwitch('learn', l, aid) + '<p class="eyebrow">Level ' + ROMAN[l] + (list[0].pathway ? ' · pathway' : '') + '</p><h1>' + esc(name) + '</h1>' +
      '<p class="lede">' + plural(list.length, 'chapter') + ', in the curriculum’s order.' + (totalMin ? ' The full lessons here take about ' + hours(totalMin) + ' to read carefully.' : '') + '</p>' +
      (first ? '<p><a class="btn primary" href="#/lesson/' + first.id + '">' + (LP.share(first.id) > 0 ? 'Continue' : 'Start') + ' with chapter ' + first.n + ' <span class="arrow-go" aria-hidden="true">→</span></a></p>' : '') +
      strip + '</header>' +
      '<ol class="ls-toc-list">' + list.map(r => tocRow(r)).join('') + '</ol></div>';
  }
  function hours(m) { return m < 90 ? m + ' minutes' : (Math.round(m / 30) / 2) + ' hours'; }
  function tocRow(r) {
    const L = LESSONS[r.id];
    if (!L) {
      const h = homes(r)[0];
      return '<li class="ls-ch pending"><span class="rd-lm tnum" aria-label="Chapter ' + r.n + '">' + r.n + '</span><div class="rd-body"><span class="rd-t">' + esc(r.title) + '</span>' +
        '<span class="rd-gist small">' + esc(r.gist) + '</span>' +
        '<span class="small muted">Full lesson being written.' + (h ? ' For now, <a href="#/topic/' + h.id + '">read the short explainer</a>.' : '') + '</span></div></li>';
    }
    const sh = LP.share(r.id);
    return '<li class="ls-ch"><span class="rd-lm tnum" aria-label="Chapter ' + r.n + '">' + r.n + '</span><div class="rd-body"><a class="rd-t" href="#/lesson/' + r.id + '">' + esc(r.title) + '</a>' +
      '<span class="rd-gist small">' + esc(r.gist) + '</span>' +
      '<details class="ls-ch-secs"><summary class="small">' + plural(L.sections.length, 'section') + ' · about ' + L.minutes + ' minutes</summary><ol>' +
        L.sections.map((s, i) => '<li><a href="#/lesson/' + r.id + '?s=' + s.id + '">' + r.n + '.' + (i + 1) + ' ' + esc(s.h) + '</a></li>').join('') + '</ol></details>' +
      bar(sh, 1, Math.round(sh * 100) + '% read') + '<span class="small muted">' + (sh >= 1 ? 'Read' : sh > 0 ? Math.round(sh * 100) + '% read' : 'Not started') + '</span></div></li>';
  }
  function shortName(nm) {
    return nm.replace('Ethical and Professional Standards', 'Ethics').replace('Financial Statement Analysis', 'FSA').replace('Quantitative Methods', 'Quant')
      .replace('Alternative Investments', 'Alternatives').replace('Portfolio Construction', 'Portfolio').replace('Derivatives and Risk Management', 'Derivatives')
      .replace('Performance Measurement', 'Performance').replace(' pathway', '').replace('Portfolio Management', 'PM pathway').replace('Private Markets', 'Private markets').replace('Private Wealth', 'Private wealth');
  }

  /* ---------- the lesson page ---------- */
  function block(b) {
    if (b.p) return '<p>' + md(b.p) + '</p>';
    if (b.h3) return '<h3 class="ls-h3">' + md(b.h3) + '</h3>';
    if (b.eg) return '<div class="ls-eg"><span class="ls-lab">Everyday example</span><p>' + md(b.eg) + '</p></div>';
    if (b.def) return '<div class="ls-def"><dfn>' + md(b.def[0]) + '</dfn><p>' + md(b.def[1]) + '</p></div>';
    if (b.formula) return '<div class="ls-formula"><p class="ls-f" role="math">' + md(b.formula) + '</p>' + (b.where ? '<p class="ls-where">' + md(b.where) + '</p>' : '') + '</div>';
    if (b.list) return '<ul class="ls-list">' + b.list.map(x => '<li>' + md(x) + '</li>').join('') + '</ul>';
    if (b.table) {
      const t = b.table;
      return '<div class="ls-table" role="region" tabindex="0" aria-label="' + esc(t.caption || 'Table') + '"><table>' + (t.caption ? '<caption>' + md(t.caption) + '</caption>' : '') +
        '<thead><tr>' + t.head.map(h => '<th scope="col">' + md(h) + '</th>').join('') + '</tr></thead><tbody>' +
        t.rows.map(r => '<tr>' + r.map((c, i) => i ? '<td>' + md(c) + '</td>' : '<th scope="row">' + md(c) + '</th>').join('') + '</tr>').join('') + '</tbody></table></div>';
    }
    if (b.worked) {
      const w = b.worked;
      return '<div class="ls-worked"><p class="ls-lab">Worked example</p><h3>' + md(w.title.replace(/^Worked example:\s*/i, '')) + '</h3>' + (w.setup ? '<p class="ls-setup">' + md(w.setup) + '</p>' : '') +
        '<ol class="ls-steps">' + w.steps.map(s => '<li>' + md(s) + '</li>').join('') + '</ol>' + (w.answer ? '<p class="ls-answer"><span class="ls-lab">So</span>' + md(w.answer) + '</p>' : '') + '</div>';
    }
    if (b.trap) return '<div class="ls-trap"><span class="ls-lab">Exam trap</span><p>' + md(b.trap) + '</p></div>';
    if (b.tip) return '<div class="ls-tip"><span class="ls-lab">Tip</span><p>' + md(b.tip) + '</p></div>';
    if (b.key) return '<p class="ls-key"><span class="ls-lab">Key point</span>' + md(b.key) + '</p>';
    return '';
  }
  function siblings(r) {
    const all = R().filter(x => x.level === r.level);
    const i = all.findIndex(x => x.id === r.id);
    return { prev: all[i - 1], next: all[i + 1] };
  }
  function lessonPage(id, params) {
    const r = reading(id), L = LESSONS[id];
    if (!r || !L) return null;
    const name = r.areaName, list = inArea(r.level, r.area), lv = 'Level ' + ROMAN[r.level];
    document.title = r.title + ' · ' + lv + ' · Casework';
    const prog = LP.read(id);
    const done = L.sections.filter(s => prog[s.id]).length;
    const resumeSec = L.sections.find(s => !prog[s.id]);
    const toc = '<ol class="ls-toc">' + L.sections.map((s, i) => '<li data-sec="' + s.id + '"' + (prog[s.id] ? ' class="done"' : '') + '><a href="#/lesson/' + id + '?s=' + s.id + '"><span class="ls-tn tnum">' + r.n + '.' + (i + 1) + '</span><span>' + esc(s.h) + '</span><span class="ls-tick" aria-hidden="true"></span></a></li>').join('') +
      '<li><a href="#/lesson/' + id + '?s=recap"><span class="ls-tn"></span><span>Recap, formulas and terms</span></a></li></ol>';
    const before = (L.before || []).map(reading).filter(Boolean);
    const sib = siblings(r);
    const chLink = x => x ? (LESSONS[x.id] ? '#/lesson/' + x.id : '#/learn/' + x.level + '/' + x.area) : '';
    const resKey = (window.RESOURCES || {})[id] ? id : (homes(r)[0] || {}).id;
    const pracHref = '#/practice/' + r.level + '/' + r.area + '/' + id;
    const head = '<header class="ls-head">' + sectionSwitch('learn', r.level, r.area, id) +
      '<p class="eyebrow">' + lv + ' · ' + esc(name) + ' · Chapter ' + r.n + ' of ' + list.length + '</p>' +
      '<h1>' + esc(r.title) + '</h1><p class="lede">' + md(L.why) + '</p>' +
      '<p class="ls-meta small"><span>About ' + L.minutes + ' minutes</span><span>' + plural(L.sections.length, 'section') + '</span><span id="lsDone">' + (done ? done + ' of ' + L.sections.length + ' understood' : 'Not started') + '</span></p>' +
      '<span data-vjump="' + resKey + '"></span>' +
      (done && resumeSec ? '<p><a class="btn primary" href="#/lesson/' + id + '?s=' + resumeSec.id + '">Continue at ' + r.n + '.' + (L.sections.indexOf(resumeSec) + 1) + ' <span class="arrow-go" aria-hidden="true">→</span></a></p>' : '') +
      '<div class="ls-outcomes"><h2>By the end you will be able to</h2><ul>' + L.outcomes.map(o => '<li>' + md(o) + '</li>').join('') + '</ul>' +
      (before.length ? '<p class="small muted">Helps to know first: ' + before.map(b => LESSONS[b.id] ? '<a href="#/lesson/' + b.id + '">' + esc(b.title) + '</a>' : '<a href="#/learn/' + b.level + '/' + b.area + '">' + esc(b.title) + '</a> (Level ' + ROMAN[b.level] + ')').join(', ') + '</p>' : '') + '</div></header>';
    const body = L.sections.map((s, i) =>
      '<section class="ls-sec" id="sec-' + s.id + '" data-sec="' + s.id + '" aria-labelledby="h-' + s.id + '"><h2 id="h-' + s.id + '"><span class="ls-sn tnum">' + r.n + '.' + (i + 1) + '</span>' + md(s.h) + '</h2>' +
      s.blocks.map(block).join('') +
      '<div class="ls-sec-end"><button type="button" class="btn small ls-mark" data-mark="' + s.id + '" aria-pressed="' + !!prog[s.id] + '">' + (prog[s.id] ? '✓ Understood' : 'I understand this') + '</button>' +
      (L.sections[i + 1] ? '<a class="small" href="#/lesson/' + id + '?s=' + L.sections[i + 1].id + '" data-next="' + s.id + '">Next: ' + esc(L.sections[i + 1].h) + ' →</a>' : '<a class="small" href="#/lesson/' + id + '?s=recap" data-next="' + s.id + '">Next: the recap →</a>') + '</div></section>').join('');
    const end = '<section class="ls-sec ls-recap" id="sec-recap" aria-labelledby="h-recap"><h2 id="h-recap">Recap</h2><ul class="ls-list">' + L.recap.map(x => '<li>' + md(x) + '</li>').join('') + '</ul>' +
      (L.formulas && L.formulas.length ? '<details class="ls-more" open><summary>Formula sheet for this chapter</summary><dl class="ls-fsheet">' + L.formulas.map(([k, f]) => '<div><dt>' + md(k) + '</dt><dd>' + md(f) + '</dd></div>').join('') + '</dl></details>' : '') +
      (L.glossary && L.glossary.length ? '<details class="ls-more"><summary>Key terms (' + L.glossary.length + ')</summary><dl class="ls-gloss">' + L.glossary.map(([k, d]) => '<div><dt>' + md(k) + '</dt><dd>' + md(d) + '</dd></div>').join('') + '</dl></details>' : '') +
      '<div data-res="' + esc(resKey || '') + '"></div></section>' +
      '<aside class="ls-practise" aria-labelledby="h-prac"><h2 id="h-prac">Finished the chapter?</h2><p>When you feel ready, test yourself on chapter ' + r.n + ' in the Practice section: questions, worked cases and flashcards, with the mistakes you make saved for review.</p>' +
      '<p><a class="btn primary" href="' + pracHref + '">Practise chapter ' + r.n + ' <span class="arrow-go" aria-hidden="true">→</span></a></p></aside>' +
      '<nav class="ls-pn" aria-label="Chapters">' +
      (sib.prev ? '<a href="' + chLink(sib.prev) + '"><span class="small muted">Previous chapter</span><span>' + esc(sib.prev.title) + '</span></a>' : '<span></span>') +
      (sib.next ? '<a class="nx" href="' + chLink(sib.next) + '"><span class="small muted">Next chapter' + (sib.next.area !== r.area ? ' · ' + esc(sib.next.areaName) : '') + '</span><span>' + esc(sib.next.title) + '</span></a>' : '<span></span>') + '</nav>';
    return '<div class="ls-progress" aria-hidden="true"><i id="lsBar"></i></div><div class="wrap">' +
      crumbs([['Home', '#/'], ['Learn', '#/learn'], [lv, '#/learn/' + r.level], [shortName(name), '#/learn/' + r.level + '/' + r.area], ['Chapter ' + r.n]]) +
      '<div class="ls-grid"><nav class="ls-side" aria-label="Sections in this chapter"><details class="ls-side-in" open><summary>Contents <span class="small muted">' + plural(L.sections.length, 'section') + '</span></summary>' + toc + '</details></nav>' +
      '<article class="ls-main" data-lesson="' + id + '">' + head + body + end + '</article></div></div>';
  }
  function wireLesson(main, id, params) {
    const L = LESSONS[id];
    const updateHead = () => {
      const p = LP.read(id), n = L.sections.filter(s => p[s.id]).length;
      const d = main.querySelector('#lsDone'); if (d) d.textContent = n ? n + ' of ' + L.sections.length + ' understood' : 'Not started';
      main.querySelectorAll('.ls-toc li[data-sec]').forEach(li => li.classList.toggle('done', !!p[li.dataset.sec]));
    };
    main.querySelectorAll('[data-mark]').forEach(b => b.addEventListener('click', () => {
      const on = b.getAttribute('aria-pressed') !== 'true';
      LP.set(id, b.dataset.mark, on);
      b.setAttribute('aria-pressed', on); b.textContent = on ? '✓ Understood' : 'I understand this';
      updateHead();
    }));
    /* moving to the next section marks this one as understood */
    main.querySelectorAll('[data-next]').forEach(a => a.addEventListener('click', () => {
      const sid = a.dataset.next;
      if (!LP.read(id)[sid]) { LP.set(id, sid, true); const b = main.querySelector('[data-mark="' + sid + '"]'); if (b) { b.setAttribute('aria-pressed', 'true'); b.textContent = '✓ Understood'; } updateHead(); }
    }));
    /* section links inside the lesson only scroll; the address keeps the section so it can be shared or reopened */
    main.addEventListener('click', e => {
      const a = e.target.closest && e.target.closest('a[href^="#/lesson/' + id + '?s="]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const sid = a.getAttribute('href').split('?s=')[1], el = document.getElementById('sec-' + sid);
      if (!el) return;
      e.preventDefault();
      history.replaceState(null, '', a.getAttribute('href'));
      if (window.Motion && window.Motion.scrollTo) window.Motion.scrollTo(el); else el.scrollIntoView({ behavior: 'smooth' });
      el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true });
      if (side && !window.matchMedia('(min-width: 1000px)').matches && a.closest('.ls-side')) side.open = false;
    });
    main.querySelectorAll('[data-res]').forEach(el => { if (el.dataset.res && window.LearnResources) window.LearnResources(el, el.dataset.res); else el.hidden = true; });
    /* contents fold shut on phones */
    const side = main.querySelector('.ls-side-in');
    if (side && window.matchMedia && !window.matchMedia('(min-width: 1000px)').matches) side.open = false;
    /* reading bar and current-section highlight */
    const barEl = document.getElementById('lsBar'), art = main.querySelector('.ls-main');
    const secs = Array.from(main.querySelectorAll('.ls-sec[data-sec]'));
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (!document.body.contains(art)) { window.removeEventListener('scroll', onScroll); return; }
        const r = art.getBoundingClientRect(), h = r.height - window.innerHeight;
        if (barEl) barEl.style.width = Math.max(0, Math.min(100, (-r.top / Math.max(1, h)) * 100)) + '%';
        let cur = null; secs.forEach(s => { if (s.getBoundingClientRect().top < 140) cur = s.dataset.sec; });
        main.querySelectorAll('.ls-toc li[data-sec]').forEach(li => li.classList.toggle('here', li.dataset.sec === cur));
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    const target = params && params.s && document.getElementById('sec-' + params.s);
    if (target) setTimeout(() => { target.scrollIntoView(); target.focus && target.setAttribute('tabindex', '-1'); }, 30);
  }

  /* ---------- Practice: the same chapters, each with its questions ---------- */
  function practiceIndex() {
    document.title = 'Practice · Casework';
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Practice']]) +
      '<header class="page-head">' + sectionSwitch('practice') + '<h1>Practise chapter by chapter</h1>' +
      '<p class="lede">Questions, worked cases, calculators and flashcards for each chapter, kept apart from the lessons. Every miss goes on your review list until you get it right twice. For a mixed quiz or a timed mock, use the <a href="#/qbank">question bank</a>.</p></header>' +
      levelCards('practice', (l, list) => 'Questions and tools for all ' + list.length + ' chapters') + '</div>';
  }
  function practiceLevel(l) {
    if (!areas(l).length) return null;
    document.title = 'Level ' + ROMAN[l] + ' · Practice · Casework';
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Practice', '#/practice'], ['Level ' + ROMAN[l]]]) +
      '<header class="page-head">' + sectionSwitch('practice', l) + '<p class="eyebrow">Level ' + ROMAN[l] + '</p><h1>Pick a subject to practise</h1>' + levelTabs('practice', l) + '</header>' +
      '<div class="subj-cards rd-areas">' + areas(l).map(([aid, name]) => {
        const list = inArea(l, aid);
        return '<div class="stack"><a class="subj-card" href="#/practice/' + l + '/' + aid + '">' + icon(list[0].subject) + '<span class="nm">' + esc(name) + '</span>' +
          '<span class="meta"><span>' + plural(list.length, 'chapter') + '</span></span></a></div>';
      }).join('') + '</div></div>';
  }
  function practiceArea(l, aid, focus) {
    const name = areaName(l, aid); if (!name) return null;
    const list = inArea(l, aid);
    document.title = name + ' · Level ' + ROMAN[l] + ' · Practice · Casework';
    const strip = '<nav class="subj-strip" aria-label="Subjects at Level ' + ROMAN[l] + '">' + areas(l).map(([id, nm]) =>
      '<a href="#/practice/' + l + '/' + id + '" aria-current="' + (id === aid) + '">' + (window.SubjIcon ? window.SubjIcon(inArea(l, id)[0].subject) : '') + esc(shortName(nm)) + '</a>').join('') + '</nav>';
    const P = window.Progress;
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Practice', '#/practice'], ['Level ' + ROMAN[l], '#/practice/' + l], [name]]) +
      '<header class="page-head">' + sectionSwitch('practice', l, aid, focus) + '<p class="eyebrow">Level ' + ROMAN[l] + ' practice</p><h1>' + esc(name) + '</h1>' +
      '<p class="lede">Each chapter’s questions and tools. Read the lesson first if a chapter is new to you.</p>' + strip + '</header>' +
      '<ol class="ls-prac-list">' + list.map(r => {
        const h = homes(r);
        const cards = (window.CARDS || []).filter(c => h.some(t => t.id === c.topic)).length;
        const st = P && h.length ? h.map(t => P.topicStats(t.id)) : [];
        const tried = st.some(s => s.tried || s.done);
        return '<li class="ls-prac' + (r.id === focus ? ' focus' : '') + '" id="pr-' + r.id + '"><span class="rd-lm tnum" aria-label="Chapter ' + r.n + '">' + r.n + '</span><div class="rd-body">' +
          '<span class="rd-t">' + esc(r.title) + '</span>' +
          (LESSONS[r.id] ? '<a class="small" href="#/lesson/' + r.id + '">Read the lesson first (' + LESSONS[r.id].minutes + ' min)</a>' : '') +
          (h.length ? '<div class="ls-prac-go">' + h.map(t => '<a class="btn small primary" href="#/topic/' + t.id + '/' + practiceStep(t) + '">' + (h.length > 1 || t.id !== r.id ? esc(shortTitle(t)) : 'Questions and cases') + '</a>' +
              '<a class="btn small" href="#/qbank?topic=' + t.id + '">Quiz in the question bank</a>').join('') +
              (cards ? '<a class="btn small blue" href="#/flashcards?topic=' + h[0].id + '">Flashcards (' + cards + ')</a>' : '') + '</div>' +
            (h.some(t => t.level !== r.level) ? '<span class="small muted">Practised with the ' + h.filter(t => t.level !== r.level).map(t => 'Level ' + ROMAN[t.level]).join(', ') + ' topic, which covers the same skills.</span>' : '') +
            (tried ? '<span class="chip blue">Started</span>' : '')
            : '<span class="small muted">Practice for this chapter is being written.</span>') +
          '</div></li>';
      }).join('') + '</ol></div>';
  }
  function shortTitle(t) { return t.title.length > 44 ? t.title.slice(0, 42).replace(/[ ,]+\S*$/, '') + '…' : t.title; }
  /* the first step on a topic page after the teaching */
  function practiceStep(t) { return (t.path || []).find(f => f !== 'explain') || 'practice'; }

  /* ---------- topic pages for chapters taught in full: the teaching step becomes a pointer ---------- */
  (function pointTopicsToLessons() {
    const C = window.TOPIC_CONTENT = window.TOPIC_CONTENT || {};
    (window.TOPICS || []).forEach(t => {
      const rs = R().filter(r => (r.page === 'own' && r.id === t.id) || r.covers.includes(t.id));
      const withLesson = rs.filter(r => LESSONS[r.id]);
      if (!withLesson.length || withLesson.length < rs.filter(r => r.level === t.level).length) return;
      if (t.path[0] !== 'explain') t.path.unshift('explain');
      const content = C[t.id] = C[t.id] || {};
      content.titles = Object.assign({}, content.titles, { explain: 'Read the full lesson first' });
      content.explain = '<div class="ls-pointer"><p>This page is for practice. The ideas behind it are taught in full, step by step, in ' +
        (withLesson.length > 1 ? 'these chapters' : 'this chapter') + ':</p><ul>' +
        withLesson.map(r => '<li><a href="#/lesson/' + r.id + '">Chapter ' + r.n + ': ' + esc(r.title) + '</a> <span class="small muted">' + esc(r.areaName) + ', Level ' + ROMAN[r.level] + ', about ' + LESSONS[r.id].minutes + ' minutes</span></li>').join('') +
        '</ul><p class="small muted">Already read it? Carry on below.</p></div>';
    });
  })();

  Routes.learn = parts => {
    const l = +parts[1], aid = parts[2];
    let html = !parts[1] ? learnIndex() : aid ? learnArea(l, aid) : learnLevel(l);
    if (!html) html = '<div class="wrap"><h1>Not found</h1><p><a href="#/learn">See every level</a></p></div>';
    return { html, nav: 'learn' };
  };
  Routes.lesson = (parts, params) => {
    const html = lessonPage(parts[1], params);
    if (!html) return { html: '<div class="wrap"><h1>Lesson not found</h1><p><a href="#/learn">See every chapter</a></p></div>', nav: 'learn' };
    return { html, nav: 'learn', after: main => wireLesson(main, parts[1], params) };
  };
  Routes.practice = parts => {
    const l = +parts[1], aid = parts[2], focus = parts[3];
    let html = !parts[1] ? practiceIndex() : aid ? practiceArea(l, aid, focus) : practiceLevel(l);
    if (!html) html = '<div class="wrap"><h1>Not found</h1><p><a href="#/practice">See every level</a></p></div>';
    return { html, nav: 'practice', after: focus ? main => { const el = main.querySelector('#pr-' + focus); if (el) setTimeout(() => el.scrollIntoView({ block: 'center' }), 30); } : null };
  };
  window.LessonWords = words;
})();
