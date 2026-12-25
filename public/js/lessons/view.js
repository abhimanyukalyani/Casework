/* Learn and Practice: two separate sections with the same shape, linked chapter to chapter.
   Learn     #/learn                       pick a level
             #/learn/<level>               pick a subject (the curriculum's topic areas)
             #/learn/<level>/<area>        the subject's chapters in curriculum order (a table of contents)
             #/lesson/<reading id>         a chapter's opening page: why it matters, outcomes, contents
             #/lesson/<reading id>?s=<id>  one section to a page, with the contents down the left; ?s=recap is the last page
   Practice  #/practice ... /<level>/<area>[/<reading id>]   the same chapters, each linked to its questions,
             tools and cases (the topic pages), a question bank quiz and flashcards.
   A chapter's lesson ends with an invitation to that chapter's practice, and its practice links back to the lesson. */
(function () {
  'use strict';
  const Routes = window.Routes = window.Routes || {};
  const LESSONS = window.LESSONS || {};      /* lessons loaded so far, with their text */
  const INDEX = window.LESSON_INDEX || {};   /* every lesson that exists: minutes and section headings */
  const LP = window.LessonProgress;
  const ROMAN = { 1: 'I', 2: 'II', 3: 'III' };
  const A = () => window.App;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const C = window.Compose, md = C.md, sym = C.sym, math = C.math;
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

  /* ---------- shared bits ---------- */
  function bar(done, n, label) {
    const p = n ? Math.round(done / n * 100) : 0;
    return '<span class="rd-bar" role="img" aria-label="' + esc(label || (p + '% read')) + '"><i style="width:' + p + '%"></i></span>';
  }
  function levelCards(base, note) {
    return '<div class="rd-levels">' + [1, 2, 3].map(l => {
      const list = R().filter(r => r.level === l), ready = list.filter(r => INDEX[r.id]).length;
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
    return '<nav class="d-switch" aria-label="Learn or practise"><a href="' + learn + '"' + (active === 'learn' ? ' aria-current="page"' : '') + '>Learn</a><a href="' + prac + '"' + (active === 'practice' ? ' aria-current="page"' : '') + '>Practise</a></nav>';
  }

  /* ---------- Learn: level, subject, table of contents ---------- */
  function learnIndex() {
    document.title = 'Learn · Casework';
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Learn']]) +
      '<header class="page-head">' + sectionSwitch('learn') + '<h1>Learn the curriculum, chapter by chapter</h1>' +
      '<p class="lede">Each chapter is taught in full: every idea in plain words first, then the formal version, then a worked example with every step shown. No questions get in the way. When you finish a chapter, its practice is one tap away.</p></header>' +
      (co => co ? '<p><a class="btn primary" href="' + co.href + '">' + esc(co.btn) + ': ' + esc(co.text) + ' <span class="arrow-go" aria-hidden="true">→</span></a></p>' : '')(A().carryOn && A().carryOn()) +
      levelCards('learn', (l, list, ready) => readNote(l) + (ready ? ready + ' of ' + list.length + ' chapters taught in full so far' : 'Full lessons coming; short explainers for now')) + '</div>';
  }
  const readNote = l => { const t = window.Progress && window.Progress.lessonTotals(l); return t && t.read ? plural(t.read, 'section') + ' read. ' : ''; };
  function learnLevel(l) {
    if (!areas(l).length) return null;
    document.title = 'Level ' + ROMAN[l] + ' · Learn · Casework';
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Learn', '#/learn'], ['Level ' + ROMAN[l]]]) +
      '<header class="page-head">' + sectionSwitch('learn', l) + '<p class="eyebrow">Level ' + ROMAN[l] + '</p><h1>Pick a subject</h1>' +
      '<p class="lede">Read a subject from its first chapter to its last, in the curriculum’s order.</p>' + levelTabs('learn', l) + '</header>' +
      '<div class="subj-cards rd-areas">' + areas(l).map(([aid, name]) => {
        const list = inArea(l, aid), ready = list.filter(r => INDEX[r.id]);
        const read = ready.reduce((a, r) => a + LP.share(r.id), 0), secs = ready.reduce((a, r) => a + INDEX[r.id].sections.filter(s => LP.read(r.id)[s[0]]).length, 0);
        return '<div class="stack"><a class="subj-card" href="#/learn/' + l + '/' + aid + '">' + icon(list[0].subject) + '<span class="nm">' + esc(name) + '</span>' +
          '<span class="meta"><span>' + plural(list.length, 'chapter') + '</span><span>' + (ready.length ? ready.length + ' taught in full' : 'Lessons coming') + '</span>' + (secs ? '<span>' + plural(secs, 'section') + ' read</span>' : '') + '</span>' +
          bar(read, list.length, Math.round(read) + ' of ' + list.length + ' chapters read') + '</a></div>';
      }).join('') + '</div><p class="fs-link"><a href="#/formulas/' + l + '">Level ' + ROMAN[l] + ' formula sheet</a></p></div>';
  }
  function learnArea(l, aid) {
    const name = areaName(l, aid); if (!name) return null;
    const list = inArea(l, aid);
    document.title = name + ' · Level ' + ROMAN[l] + ' · Learn · Casework';
    const totalMin = list.reduce((a, r) => a + (INDEX[r.id] ? INDEX[r.id].minutes : 0), 0);
    const first = list.find(r => INDEX[r.id] && LP.share(r.id) < 1) || list.find(r => INDEX[r.id]);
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
    const L = INDEX[r.id];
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
        L.sections.map((s, i) => '<li><a href="#/lesson/' + r.id + '?s=' + s[0] + '">' + r.n + '.' + (i + 1) + ' ' + esc(s[1]) + '</a></li>').join('') + '</ol></details>' +
      bar(sh, 1, Math.round(sh * 100) + '% read') + '<span class="small muted">' + (sh >= 1 ? 'Read' : sh > 0 ? Math.round(sh * 100) + '% read' : 'Not started') + '</span></div></li>';
  }
  function shortName(nm) {
    return nm.replace('Ethical and Professional Standards', 'Ethics').replace('Financial Statement Analysis', 'FSA').replace('Quantitative Methods', 'Quant')
      .replace('Alternative Investments', 'Alternatives').replace('Portfolio Construction', 'Portfolio').replace('Derivatives and Risk Management', 'Derivatives')
      .replace('Performance Measurement', 'Performance').replace(' pathway', '').replace('Portfolio Management', 'PM pathway').replace('Private Markets', 'Private markets').replace('Private Wealth', 'Private wealth');
  }

  /* ---------- the lesson pages ---------- */
  let figList = [];
  function siblings(r) {
    const all = R().filter(x => x.level === r.level);
    const i = all.findIndex(x => x.id === r.id);
    return { prev: all[i - 1], next: all[i + 1] };
  }
  const chLink = x => x ? (INDEX[x.id] ? '#/lesson/' + x.id : '#/learn/' + x.level + '/' + x.area) : '';
  const pracLink = r => '#/practice/' + r.level + '/' + r.area + '/' + r.id;
  /* the contents panel down the left: the part you are in is open, the others fold to their names */
  const turn = (id, s) => window.Turn ? window.Turn.onLesson(id, s) : '';
  function contents(r, at) {
    const I = INDEX[r.id], prog = LP.read(r.id), done = I.sections.filter(s => prog[s[0]]).length, N = I.sections.length;
    const item = (sid, label, cls) => '<li class="' + (cls || '') + (sid === at ? ' here' : '') + '"><a href="#/lesson/' + r.id + (sid ? '?s=' + sid : '') + '"' + (sid === at ? ' aria-current="page"' : '') + '><span>' + label + '</span></a></li>';
    const pos = I.sections.findIndex(s => s[0] === at), P = I.parts || [];
    const li = s => item(s[0], esc(s[1]) + (prog[s[0]] ? '<span class="sr"> (read)</span>' : ''), prog[s[0]] ? 'done' : '');
    const list = P.length ? P.map((p, k) => { const a = p[1], z = k + 1 < P.length ? P[k + 1][1] : N, now = pos < 0 ? k === 0 && at !== 'recap' : pos >= a && pos < z;
      return '<li class="ls-part"><details' + (now ? ' open' : '') + '><summary>' + esc(p[0]) + '</summary><ol>' + I.sections.slice(a, z).map(li).join('') + '</ol></details></li>'; }).join('') : I.sections.map(li).join('');
    return '<div class="ls-panel"><div class="ls-turnbar">' + turn(r.id, at) + '</div><nav aria-label="Contents of this chapter"><details class="ls-panel-in" open><summary><span>' + (pos >= 0 ? 'Section ' + (pos + 1) + ' of ' + N : at === 'recap' ? 'Recap' : 'Contents') + '</span></summary>' +
      '<div class="ls-panel-top"><div class="ls-tools">' + turn(r.id, at) + '<button type="button" class="ls-hide" data-focus="1">Hide contents</button></div><a class="ls-up" href="#/learn/' + r.level + '/' + r.area + '">' + esc(r.areaName) + ', <span class="nb">Level ' + ROMAN[r.level] + '</span></a>' +
      '<p class="ls-ptitle"><a href="#/lesson/' + r.id + '"' + (at === '' ? ' aria-current="page"' : '') + '>' + r.n + '. ' + esc(r.title) + '</a></p>' + bar(done, N, done + ' of ' + N + ' sections read') + '</div>' +
      '<ol class="ls-toc">' + list + item('recap', 'Recap, formulas and terms', 'ls-end') + '</ol></details></nav></div>';
  }
  /* the row at the end of every page: back on the left, on to the next section on the right */
  const stepNav = (prev, next, mark, tries) => '<nav class="ls-step" aria-label="Move through the chapter">' +
    (prev ? '<a class="ls-prev" href="' + prev[0] + '" title="' + esc(prev[1]) + '">Previous</a>' : '<span></span>') + (tries || '') +
    (next ? '<a class="ls-next" href="' + next[0] + '"' + (mark ? ' data-read="' + mark + '"' : '') + '><b>' + esc(next[2] || 'Next section') + '</b><span>' + esc(next[1]) + '</span></a>' : '') + '</nav>';

  function lessonPage(id, params) {
    const r = reading(id), L = LESSONS[id];
    if (!r || !L) return null;
    figList = [];
    if (window.MathText) window.MathText.setInk(L.ink);
    const name = r.areaName, list = inArea(r.level, r.area), lv = 'Level ' + ROMAN[r.level], base = '#/lesson/' + id;
    const at = params && params.s === 'recap' ? 'recap' : params && L.sections.some(s => s.id === params.s) ? params.s : '';
    const i = L.sections.findIndex(s => s.id === at), S = L.sections[i], N = L.sections.length;
    const link = k => k < 0 ? [base, 'Chapter opening'] : k >= N ? [base + '?s=recap', 'Recap, formulas and terms'] : [base + '?s=' + L.sections[k].id, L.sections[k].h];
    const resKey = (window.RESOURCES || {})[id] ? id : (homes(r)[0] || {}).id;
    document.title = (S ? S.h : at === 'recap' ? 'Recap: ' + r.title : r.title) + ' · ' + lv + ' · Casework';
    let page;
    if (S) {
      const parts = L.parts || [], k = parts.findIndex(p => i + 1 < N && p.from === L.sections[i + 1].id), body = C.section(S), v = ((window.SECTION_VIDEOS || {})[id] || {})[S.id];
      figList = body.figs;
      page = '<header class="d-top"><div class="d-row"><h1>' + md(S.h) + '</h1>' + C.watch(v) + '</div>' + (S.link || S.q ? '<p class="d-lede">' + md(S.link || S.q) + '</p>' : '') + '</header>' + body.html +
        '<footer class="ls-foot">' + (k > 0 ? '<p class="ls-turn">Next part: <b>' + md(parts[k].h) + '.</b> ' + md(parts[k].why) + '</p>' : '') + stepNav(link(i - 1), i + 1 < N ? link(i + 1) : link(N).concat('Next: recap'), S.id, (n => n ? '<a class="d-pick ls-try" href="#/try/' + id + '/' + S.id + '">' + (n === 1 ? 'Try a question on this' : 'Try ' + n + ' questions on this') + '</a>' : '')(window.Turn ? window.Turn.count(id, S.id) : 0)) + C.more(resKey) + '</footer>';
    } else if (at === 'recap') {
      const sib = siblings(r);
      page = '<header class="d-top"><h1>What to take away</h1><p class="d-lede">' + r.n + '. ' + esc(r.title) + '</p></header>' +
        '<section class="d-full ls-takeaways"><ul>' + L.recap.map(x => '<li>' + md(x) + '</li>').join('') + '</ul></section>' +
        (L.formulas && L.formulas.length ? '<section class="d-full"><div class="d-card"><h2 class="d-h">Formula sheet</h2><dl class="ls-fsheet">' + L.formulas.map(([k, f]) => '<div class="' + (f.length > 58 ? 'wide' : '') + '"><dt>' + md(k) + '</dt><dd class="d-eq" role="math" tabindex="0" aria-label="' + esc(f) + '">' + f.split(/;\s+/).map(x => '<div>' + math(x, 'display') + '</div>').join('') + '</dd></div>').join('') + '</dl><p class="d-where"><a href="#/formulas/' + r.level + '?s=' + r.area + '">All formulas for this subject, ready to print</a></p></div></section>' : '') +
        (L.glossary && L.glossary.length ? '<section class="d-full"><h2 class="d-h">Key terms</h2><dl class="ls-gloss">' + L.glossary.map(([k, d]) => '<div><dt>' + md(k) + '</dt><dd>' + md(d) + '</dd></div>').join('') + '</dl></section>' : '') +
        '<section class="d-keep ls-practise" aria-labelledby="h-prac"><h2 class="d-h" id="h-prac">Finished the chapter?</h2><p class="ls-pp">When you feel ready, test yourself on it.</p>' +
        '<p class="ls-go"><a class="d-go" href="' + (window.Turn && window.Turn.count(id) ? '#/try/' + id : pracLink(r)) + '">Practise chapter ' + r.n + '</a><a href="' + pracLink(r) + '">Cases, tools and flashcards</a></p></section>' +
        '<footer class="ls-foot">' + stepNav(link(N - 1), sib.next ? [chLink(sib.next), sib.next.title + (sib.next.area !== r.area ? ' (' + sib.next.areaName + ')' : ''), 'Next chapter'] : null) + C.more(resKey) + '</footer>';
    } else {
      const prog = LP.read(id), done = L.sections.filter(s => prog[s.id]).length, k = L.sections.findIndex(s => !prog[s.id]);
      const before = (L.before || []).map(reading).filter(Boolean), parts = L.parts || [];
      const go = done && k > 0 ? link(k).concat('Continue') : link(0).concat('Start reading');
      const at0 = p => L.sections.findIndex(x => x.id === p.from), sec = (x, j) => '<li' + (prog[x.id] ? ' class="done"' : '') + '><a href="' + base + '?s=' + x.id + '">' + md(x.h) + '</a>' + (x.q ? '<span>' + md(x.q) + '</span>' : '') + '</li>';
      const path = parts.length > 1 && window.Figs ? '<section class="d-sky">' + window.Figs.html({ type: 'flow', title: 'The path through this chapter', quiet: true, steps: parts.map(p => ({ t: p.h, d: parts.length < 5 ? p.why : '' })) }, 0) + '</section>' : '';
      page = '<header class="d-top"><p class="ls-where">' + lv + ' ' + esc(name) + ', chapter ' + r.n + ' of ' + list.length + '</p><h1>' + esc(r.title) + '</h1><p class="d-lede">' + md(L.why) + '</p>' +
        '<p class="ls-go"><a class="d-go" href="' + go[0] + '">' + go[2] + '</a><span class="d-soft">' + plural(N, 'section') + ', about ' + L.minutes + ' minutes</span></p></header>' + path +
        '<section class="d-full"><h2 class="d-h">' + (parts.length ? 'Each section answers one question' : 'The sections') + '</h2>' + (parts.length ? '<div class="ls-map">' + parts.map((p, n) => '<div><h3>' + md(p.h) + '</h3><ol>' + L.sections.slice(at0(p), n + 1 < parts.length ? at0(parts[n + 1]) : N).map(sec).join('') + '</ol></div>').join('') + '</div>' : '<ol class="ls-map ls-flat">' + L.sections.map(sec).join('') + '</ol>') + '</section>' +
        '<section class="d-full"><h2 class="d-h">By the end you will be able to</h2><ul class="d-list ls-goals">' + L.outcomes.map(o => '<li>' + md(o) + '</li>').join('') + '</ul></section>' +
        '<footer class="ls-foot">' + (before.length ? '<p class="d-soft">Helps to know first: ' + before.map(b => INDEX[b.id] ? '<a href="#/lesson/' + b.id + '">' + esc(b.title) + '</a>' : '<a href="#/learn/' + b.level + '/' + b.area + '">' + esc(b.title) + '</a> (Level ' + ROMAN[b.level] + ')').join(', ') + '.</p>' : '') +
        stepNav(null, link(0).concat('First section')) + C.more(resKey) + '</footer>';
    }
    /* with the contents hidden, this button is the way back to them */
    return '<div class="ls-shell">' + contents(r, at) + '<article class="ls-page d-page" data-lesson="' + id + '" data-at="' + at + '"><div class="ls-fbar"><button type="button" class="ls-hide" data-focus="0">Show contents</button>' + turn(id, at) + '</div>' + page + '</article></div>';
  }
  /* the reader can hide the contents (and the site's own bars) and read the lesson alone; the choice is kept between pages */
  const FKEY = 'casework-lesson-focus';
  let focusOn = false; try { focusOn = localStorage.getItem(FKEY) === '1'; } catch (e) { /* private mode */ }
  function setFocus(on, main) {
    focusOn = on; try { localStorage.setItem(FKEY, on ? '1' : '0'); } catch (e) { /* private mode */ }
    document.body.classList.toggle('ls-focus', on);
    const b = main && main.querySelector('[data-focus="' + (on ? 0 : 1) + '"]'); if (b) b.focus({ preventScroll: true });
  }
  function wireLesson(main) {
    document.body.classList.toggle('ls-focus', focusOn);
    main.querySelectorAll('[data-focus]').forEach(b => b.addEventListener('click', () => {
      /* keep the reader on the same line of the lesson when the page changes shape */
      const art = main.querySelector('.ls-page'), mark = [...art.children].find(x => x.getBoundingClientRect().bottom > 120), y = mark && mark.getBoundingClientRect().top;
      setFocus(b.dataset.focus === '1', main);
      if (mark && window.scrollY > 120) window.scrollBy(0, mark.getBoundingClientRect().top - y);
    }));
    C.wireWatch(main);
    if (window.Turn) window.Turn.wire(main);
    /* moving on marks the page just read */
    const art = main.querySelector('.ls-page');
    main.querySelectorAll('[data-read]').forEach(a => a.addEventListener('click', () => LP.set(art.dataset.lesson, a.dataset.read, true)));
    if (window.Figs) window.Figs.mount(main, figList.slice());
    /* on a phone the contents fold into a bar; on a wide screen keep the current section in view inside the panel */
    const box = main.querySelector('.ls-panel-in'), here = main.querySelector('.ls-toc .here'), panel = main.querySelector('.ls-panel');
    if (window.matchMedia && !window.matchMedia('(min-width: 1000px)').matches) box.open = false;
    else if (here && panel.scrollHeight > panel.clientHeight) panel.scrollTop = Math.max(0, here.offsetTop - panel.clientHeight / 2);
  }
  /* left and right arrow keys turn the page */
  if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || !/^Arrow(Left|Right)$/.test(e.key)) return;
    const t = e.target; if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable || (t.scrollWidth > t.clientWidth + 2 && t !== document.body && t.id !== 'main'))) return;
    const a = document.querySelector(e.key === 'ArrowRight' ? '.ls-step .ls-next' : '.ls-step .ls-prev');
    if (a) a.click();
  });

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
          (INDEX[r.id] ? '<a class="small" href="#/lesson/' + r.id + '">Read the lesson first (' + INDEX[r.id].minutes + ' min)</a>' : '') +
          (h.length ? '<div class="ls-prac-go">' + h.map(t => '<a class="btn small primary" href="#/topic/' + t.id + '/' + practiceStep(t) + '">' + (h.length > 1 ? 'Questions: ' + esc(shortTitle(t)) : 'Questions and cases') + '</a>' +
              '<a class="btn small" href="#/qbank?topic=' + t.id + '">Quiz in the question bank</a>').join('') +
              (cards ? '<a class="btn small blue" href="#/flashcards?topic=' + h[0].id + '">Flashcards (' + cards + ')</a>' : '') + '</div>' +
            (h.some(t => t.level !== r.level) ? '<span class="small muted">Practised with the ' + h.filter(t => t.level !== r.level).map(t => 'Level ' + ROMAN[t.level]).join(', ') + ' topic, which covers the same skills.</span>' : '') +
            (tried ? '<span class="chip blue">Started</span>' : '')
            : '<span class="small muted">Practice for this chapter is being written.</span>') +
          (r.id === focus && INDEX[r.id] && siblings(r).next ? '<a class="ls-onward" href="' + chLink(siblings(r).next) + '">When you are done, go on to the next chapter: <b>' + esc(siblings(r).next.title) + '</b></a>' : '') +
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
      const withLesson = rs.filter(r => INDEX[r.id]);
      if (!withLesson.length || withLesson.length < rs.filter(r => r.level === t.level).length) return;
      if (t.path[0] !== 'explain') t.path.unshift('explain');
      const content = C[t.id] = C[t.id] || {};
      content.titles = Object.assign({}, content.titles, { explain: 'Read the full lesson first' });
      content.explain = '<div class="ls-pointer"><p>This page is for practice. The ideas behind it are taught in full, step by step, in ' +
        (withLesson.length > 1 ? 'these chapters' : 'this chapter') + ':</p><ul>' +
        withLesson.map(r => '<li><a href="#/lesson/' + r.id + '">Chapter ' + r.n + ': ' + esc(r.title) + '</a> <span class="small muted">' + esc(r.areaName) + ', Level ' + ROMAN[r.level] + ', about ' + INDEX[r.id].minutes + ' minutes</span></li>').join('') +
        '</ul><p class="small muted">Already read it? Carry on below.</p><p class="rd-skip small"><span data-vjump="' + esc(t.id) + '"></span></p></div>';
      /* keep this page's videos and free articles under the pointer, as on every other topic page */
      const tid = t.id, pointer = content.explain;
      content.explain = [pointer, el => { if (window.LearnResources) window.LearnResources(el, tid); }];
    });
  })();

  Routes.learn = parts => {
    const l = +parts[1], aid = parts[2];
    let html = !parts[1] ? learnIndex() : aid ? learnArea(l, aid) : learnLevel(l);
    if (!html) html = '<div class="wrap"><h1>Not found</h1><p><a href="#/learn">See every level</a></p></div>';
    return { html, nav: 'learn' };
  };
  Routes.lesson = (parts, params) => {
    const id = parts[1], none = msg => '<div class="wrap"><h1>' + msg + '</h1><p><a href="#/learn">See every chapter</a></p></div>';
    if (!INDEX[id] || !reading(id)) return { html: none('Lesson not found'), nav: 'learn' };
    if (!LESSONS[id]) {
      /* fetch the chapter, then draw the page again */
      const wait = location.hash;
      return { html: '<div class="wrap ls-loading"><p role="status">Opening the chapter…</p></div>', nav: 'learn', after: main => {
        window.loadLesson(id).then(() => { if (location.hash === wait) window.dispatchEvent(new HashChangeEvent('hashchange')); },
          () => { if (location.hash === wait) main.innerHTML = none('This chapter did not load') + '<div class="wrap"><p>Check your connection, then <a href="' + wait + '" onclick="location.reload()">try again</a>.</p></div>'; });
      } };
    }
    return { html: lessonPage(id, params), nav: 'learn', after: wireLesson };
  };
  Routes.practice = parts => {
    const l = +parts[1], aid = parts[2], focus = parts[3];
    let html = !parts[1] ? practiceIndex() : aid ? practiceArea(l, aid, focus) : practiceLevel(l);
    if (!html) html = '<div class="wrap"><h1>Not found</h1><p><a href="#/practice">See every level</a></p></div>';
    return { html, nav: 'practice', after: focus ? main => { const el = main.querySelector('#pr-' + focus); if (el) setTimeout(() => el.scrollIntoView({ block: 'center' }), 30); } : null };
  };
})();
