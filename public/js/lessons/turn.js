/* Going from a lesson to its questions and back without losing your place.
   One control, always worded the same: Learn | Practise. On a lesson, Practise opens the questions that this chapter teaches, the
   current section's first. On a question, Learn goes back to the exact line you left. After a miss, "See where this is taught"
   opens the section that explains it, and the lesson's switch then reads "Question 3" and takes you back to that question.

   Links any page can use
     #/try/<reading id>                 this chapter's questions (carries on with them if some are open)
     #/try/<reading id>/<section id>    the same, starting with that section's questions
     #/lesson/<reading id>?s=<section>  the section that teaches something
   Which section teaches a question: js/data/taught-in.js, { 'question key': 'r2-fi-01/forward-rates' }, where the key is QB.sameKey(q).
   Pieces for other pages: Turn.bar(session), Turn.taughtLink(q), Turn.finish(session). Everything degrades to nothing when a chapter
   has no lesson or a question has no known section. */
(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const INDEX = () => window.LESSON_INDEX || {}, sessions = () => window.QBank ? window.QBank._load().sessions : {};
  const reading = id => (window.READINGS || []).find(r => r.id === id);

  /* ---------- the map, fetched once when a page needs it ---------- */
  let wait;
  /* two maps: taught-in.js for the topic pages' questions, taught-in-bank.js for the written bank (built from bank/) */
  const fetchMap = f => new Promise(ok => {
    const s = document.createElement('script'); s.src = 'js/data/' + f; s.onload = s.onerror = () => ok(); document.head.appendChild(s);
  });
  const ready = () => wait = wait || Promise.all([window.TAUGHT_IN ? 0 : fetchMap('taught-in.js'), window.TAUGHT_IN_BANK ? 0 : fetchMap('taught-in-bank.js')])
    .then(() => { window.TAUGHT_IN = Object.assign(window.TAUGHT_IN || {}, window.TAUGHT_IN_BANK); byChapter = null; });
  /* where a question is taught: { id, s } or null, and only if that section really exists */
  function taught(q) {
    const at = q && window.TAUGHT_IN && window.TAUGHT_IN[window.QB.sameKey(q)]; if (!at) return null;
    const k = at.indexOf('/'), id = at.slice(0, k), s = at.slice(k + 1), L = INDEX()[id];
    return L && L.sections.some(x => x[0] === s) ? { id, s } : null;
  }
  let byChapter;
  function keys(id) {
    if (!byChapter && window.TAUGHT_IN) { byChapter = {}; Object.entries(window.TAUGHT_IN).forEach(([k, at]) => { const c = at.split('/')[0]; (byChapter[c] = byChapter[c] || []).push([k, at.slice(c.length + 1)]); }); }
    return (byChapter || {})[id] || [];
  }
  const count = (id, s) => keys(id).filter(k => !s || k[1] === s).length;

  /* ---------- where the reader was, on both sides ---------- */
  const KEY = 'casework-turn';
  let spot = {}; try { spot = JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch (e) { /* private mode */ }
  const keep = () => { try { sessionStorage.setItem(KEY, JSON.stringify(spot)); } catch (e) { /* private mode */ } };
  let from = '';
  if (window.addEventListener) window.addEventListener('hashchange', e => { const h = u => (String(u).split('#')[1] || ''); if (h(e.oldURL) !== h(e.newURL)) from = h(e.oldURL); });
  const cameFromPractice = () => /^\/(qbank\/run|try|topic|practice)\b/.test(from);

  /* on a lesson page: remember the block at the top of the screen and how far into it, so it holds when the page changes shape */
  function wire(main) {
    const art = main.querySelector('.ls-page'); if (!art) return;
    const id = art.dataset.lesson, s = art.dataset.at, top = 120;
    if (spot.read && spot.read.id === id && spot.read.s === s && cameFromPractice()) {
      const want = spot.read, go = () => { const el = art.children[want.i]; if (el && art.isConnected) window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - top + want.off, behavior: 'instant' }); };
      let moved = false; ['wheel', 'touchstart', 'keydown'].forEach(n => window.addEventListener(n, () => { moved = true; }, { once: true, passive: true }));
      requestAnimationFrame(() => requestAnimationFrame(go)); setTimeout(() => { if (!moved) go(); }, 300);
    }
    let t = 0; const note = () => { t = 0; if (!art.isConnected) return window.removeEventListener('scroll', later);
      const kids = [...art.children], i = Math.max(0, kids.findIndex(x => x.getBoundingClientRect().bottom > top));
      spot.read = { id, s, i, off: Math.round(top - kids[i].getBoundingClientRect().top) }; keep(); };
    const later = () => { if (!t) t = setTimeout(note, 150); };
    window.addEventListener('scroll', later, { passive: true }); setTimeout(note, 400);
  }

  /* ---------- a chapter's questions ---------- */
  const open = id => Object.values(sessions()).filter(x => !x.done && x.from && x.from.id === id).sort((a, b) => b.created - a.created)[0];
  const answered = (x, it) => it.q ? x.answers[it.q] != null : !!x.revealed['cr:' + it.cr + ':' + it.i];
  function start(id, s) {
    const P = window.QB.build(), secs = INDEX()[id].sections.map(x => x[0]), rank = at => at === s ? -1 : secs.indexOf(at);
    let x = open(id);
    if (!x) {
      /* one question for each key; a question that belongs to a case brings its whole case */
      const units = new Map();
      P.questions.forEach(q => { const w = taught(q); if (!w || w.id !== id) return;
        const S = q.set && P.sIndex.get(q.set), k = S ? 'case ' + (S.fam || S.id) : window.QB.sameKey(q), u = units.get(k) || { r: Infinity, all: new Set() };
        u.r = Math.min(u.r, rank(w.s)); u.all.add(S || q); units.set(k, u); });
      if (!units.size) return null;
      const list = [...units.values()].sort((a, b) => a.r - b.r).map(u => [...u.all][Math.floor(Math.random() * u.all.size)]);
      const items = []; let si = 0;
      list.forEach(u => { if (!u.qids) return items.push({ q: u.id });
        const n = u.qids.length + (u.cr || []).length; u.qids.forEach((q, j) => items.push({ q, set: u.id, si, sj: j, sn: n })); (u.cr || []).forEach((c, j) => items.push({ cr: u.id, i: j, si, sj: u.qids.length + j, sn: n })); si++; });
      const r = reading(id);
      x = window.QBank.newSession({ kind: 'quiz', level: r.level, mode: 'tutor', items, limit: 0, from: { id, s: s || '' }, title: r.n + '. ' + r.title });
    } else if (s && x.from.s !== s) {
      /* asked from another section: go to its first open question, and leave the rest as it was */
      const k = x.items.findIndex(it => { const w = it.q && taught(P.qIndex.get(it.q)); return w && w.s === s && !answered(x, it); });
      if (k >= 0) x.pos = k; x.from.s = s; window.QBank.save();
    }
    return x;
  }

  /* ---------- the control ---------- */
  const pill = (learn, prac, on, label) => '<nav class="d-switch" aria-label="Learn or practise"><a href="' + learn + '"' + (on === 'learn' ? ' aria-current="page"' : '') + '>Learn</a><a href="' + prac + '"' + (on === 'practise' ? ' aria-current="page"' : '') + '>' + (label || 'Practise') + '</a></nav>';
  const lessonHref = w => '#/lesson/' + w.id + (w.s ? '?s=' + w.s : '');
  /* on a lesson: the way to its questions, or back to the question the reader came from */
  function onLesson(id, s) {
    const b = spot.back && spot.back.id === id ? spot.back : null, x = b && b.run ? sessions()[b.run] : null;
    if (x && !x.done) return pill(lessonHref({ id, s }), '#/qbank/run/' + x.id, 'learn', 'Question ' + (x.pos + 1));
    if (b && b.hash) return pill(lessonHref({ id, s }), b.hash, 'learn', 'Back to question');
    const o = window.QBank && open(id);
    return pill(lessonHref({ id, s }), '#/try/' + id + (s && s !== 'recap' ? '/' + s : ''), 'learn', o ? 'Question ' + (o.pos + 1) : '');
  }
  /* on a question: back to the lesson, at the line the reader left */
  function bar(x) {
    const r = spot.read, id = x.from ? x.from.id : r && spot.back && spot.back.run === x.id ? r.id : '';
    if (!id) return '';
    return pill(lessonHref(r && r.id === id ? r : { id, s: x.from && x.from.s }), '#/qbank/run/' + x.id, 'practise');
  }
  /* after an answer: the section that explains it. `strong` after a miss */
  function taughtLink(q, strong) {
    const w = taught(q); if (!w) return '';
    const L = INDEX()[w.id], h = (L.sections.find(x => x[0] === w.s) || [])[1];
    return '<a class="' + (strong ? 'd-pick on-cream' : '') + '" data-taught="' + w.id + '" href="' + lessonHref(w) + '">' + (strong ? 'See where this is taught' : 'Taught in: ' + esc(h)) + '</a>';
  }
  /* results of a chapter's questions: on with the reading */
  function finish(x) {
    if (!x.from || !INDEX()[x.from.id]) return '';
    const r = spot.read && spot.read.id === x.from.id ? spot.read : { id: x.from.id, s: x.from.s };
    return '<a class="d-go" href="' + lessonHref(r) + '">Back to the lesson</a>';
  }
  /* remember the question a reader leaves for a lesson */
  if (document.addEventListener) document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[data-taught]'); if (!a) return;
    const run = (/^#\/qbank\/run\/([^/?]+)/.exec(location.hash) || [])[1]; spot.back = { id: a.dataset.taught, run: run || '', hash: run ? '' : location.hash }; keep(); });

  window.Routes = window.Routes || {};
  window.Routes.try = parts => {
    const id = parts[1], s = parts[2] || '', r = reading(id), here = location.hash;
    if (!r || !INDEX()[id]) return { html: '<div class="wrap"><h1>Not found</h1><p><a href="#/practice">See every chapter’s practice</a></p></div>', nav: 'practice' };
    if (spot.back && spot.back.id === id) { delete spot.back; keep(); }
    return { nav: 'practice', html: '<div class="wrap ls-loading"><p role="status">Opening the questions…</p></div>', after: () => ready().then(() => {
      if (location.hash !== here) return;
      const x = start(id, s); location.replace(x ? '#/qbank/run/' + x.id : '#/practice/' + r.level + '/' + r.area + '/' + id);
    }) };
  };
  window.Turn = { ready, taught, count, start, wire, onLesson, bar, taughtLink, finish, _spot: () => spot };
})();
