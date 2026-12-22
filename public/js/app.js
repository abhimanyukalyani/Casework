/* App shell: hash router and the browse, topic, flashcard, review, search and about views. */
(function () {
  'use strict';
  const SUBJECTS = window.SUBJECTS, LEVELS = window.LEVELS, TOPICS = window.TOPICS, FORMATS = window.FORMATS;
  const CARDS = window.CARDS, QUESTIONS = window.QUESTIONS, MISTAKES = window.MISTAKES;
  const CONTENT = window.TOPIC_CONTENT || {};
  const LAB = 'https://duration-derivatives-lab.abhimanyukalyani-ak.workers.dev/';
  const SITE = 'Casework';
  const ROMAN = { 1: 'I', 2: 'II', 3: 'III' };

  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const subj = id => SUBJECTS.find(s => s.id === id);
  const topic = id => TOPICS.find(t => t.id === id);
  const lvlName = n => 'Level ' + ROMAN[n];
  const byLS = (l, s) => TOPICS.filter(t => (!l || t.level === l) && (!s || t.subject === s));
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
  /* Exam-style practice is short items at Level I and item sets at Levels II and III */
  const fmtName = (f, level) => f === 'practice' ? (level === 1 ? 'Short items' : 'Item set') : FORMATS[f].name;
  window.App = { esc, $, $$, crumbs, topicList, lvlName, plural, refreshReviewBadge };

  /* ---------- small renderers ---------- */
  function crumbs(items) {
    return '<ol class="crumbs" aria-label="Breadcrumb">' + items.map((it, i) =>
      '<li>' + (it[1] && i < items.length - 1 ? '<a href="' + it[1] + '">' + esc(it[0]) + '</a>' : '<span aria-current="page">' + esc(it[0]) + '</span>') + '</li>').join('') + '</ol>';
  }
  function topicChips(t, opts) {
    opts = opts || {};
    let h = '';
    if (opts.level) h += '<span class="chip blue">' + lvlName(t.level) + '</span>';
    if (opts.subject) h += '<span class="chip">' + esc(subj(t.subject).short) + '</span>';
    h += t.built ? '<span class="chip ready">Interactive</span>' : '<span class="chip plain">Planned</span>';
    return '<span class="chips">' + h + '</span>';
  }
  function topicRow(t, opts) {
    return '<li><a class="topic-row" href="#/topic/' + t.id + '"><span class="t">' + esc(t.title) + '</span>' + topicChips(t, opts) +
      '<span class="d">' + esc(t.struggle) + '</span></a></li>';
  }
  function topicList(list, opts) {
    if (!list.length) return '<p class="empty-note">No topics here yet.</p>';
    const sorted = list.slice().sort((a, b) => (b.built ? 1 : 0) - (a.built ? 1 : 0));
    return '<ul class="topic-list">' + sorted.map(t => topicRow(t, opts)).join('') + '</ul>';
  }
  function lvlDots(sid) {
    return '<span class="lvl-dots">' + [1, 2, 3].map(l => {
      const n = byLS(l, sid).length;
      return '<span class="' + (n ? 'on' : '') + '">' + ROMAN[l] + ' · ' + n + '</span>';
    }).join('') + '</span>';
  }

  /* ---------- views ---------- */
  function viewHome() {
    const built = TOPICS.filter(t => t.built);
    document.title = SITE + ': learn hard CFA topics by applying them';
    return '<div class="wrap">' +
      '<section class="hero"><div>' +
        '<p class="eyebrow">For CFA Program candidates at Levels I, II and III</p>' +
        '<h1>Learn the hard topics by using them.</h1>' +
        '<p class="lede">Move the inputs, build the model a step at a time, make the call on a client case. Each topic is taught the way that suits it, and every miss comes back until you get it right twice.</p>' +
        '<div class="btn-row"><a class="btn primary" href="#/topic/l1-bond-duration">Start with bond duration</a><a class="btn blue" href="#/flashcards">Practise flashcards</a></div>' +
      '</div>' +
      '<div class="hero-card" aria-label="Example of how a topic works"><p class="eyebrow" style="margin:6px 0 0">Level II · Fixed income</p>' +
        '<p class="hero-q">Is the callable bond called at the middle node, where the rate is 4.97%?</p>' +
        '<div class="step"><b>1</b><span>Discount the year-3 cash flow: 105 ÷ 1.0497 = <strong class="tnum">100.02</strong></span></div>' +
        '<div class="step"><b>2</b><span>Compare with the call price of 100. It is higher, so the issuer calls.</span></div>' +
        '<div class="step"><b>3</b><span>Cap the node at 100 and carry on back through the tree.</span></div>' +
        '<a class="btn small" style="margin-top:8px" href="#/topic/l2-rate-tree-callable">Build the tree yourself</a>' +
      '</div></section>' +

      '<section class="section"><h2>Choose your level</h2><p class="sub">Each level has its own kind of hard. Pick yours, then a subject.</p><div class="level-cards">' +
        LEVELS.map(L => {
          const all = byLS(L.n), ready = all.filter(t => t.built).length;
          return '<a class="level-card" href="#/level/' + L.n + '"><span class="lv">' + L.name + '</span><span>' + esc(L.blurb) + '</span>' +
            '<span class="meta"><span>' + plural(all.length, 'topic') + '</span><span>' + ready + ' interactive now</span></span></a>';
        }).join('') +
      '</div></section>' +

      '<section class="section"><h2>Browse by subject</h2><p class="sub">Levels sit inside each subject, so you can drop back a level on the same idea in one tap.</p><div class="subject-grid">' +
        SUBJECTS.map(s => '<a class="subject-tile" href="#/subject/' + s.id + '"><span class="nm">' + esc(s.name) + '</span>' + (s.note ? '<span class="small muted">' + esc(s.note) + '</span>' : '') + lvlDots(s.id) + '</a>').join('') +
      '</div></section>' +

      '<section class="section"><h2>Ready to use now</h2><p class="sub">' + built.length + ' topics across all three levels, every one interactive.</p>' + topicList(built, { level: true, subject: true }) + '</section>' +

      '<section class="section split">' +
        '<div class="panel blue"><h3>No fixed lesson plan</h3><p class="small" style="margin-top:8px">A bond calculator suits duration. A step-by-step builder suits bootstrapping. Ethics needs branching choices and Level III needs written answers. Each topic picks its own path from these formats.</p><div class="chips">' +
          Object.keys(FORMATS).map(k => '<span class="chip">' + esc(FORMATS[k].name) + '</span>').join('') + '</div></div>' +
        '<div class="panel"><h3>Mistakes come back</h3><p class="small" style="margin-top:8px">Every wrong answer is tagged with what went wrong: a wrong input, a wrong formula, a wrong sign or a misread case. It stays on your review list until you get it right twice in a row. Progress is saved in this browser, with no sign-in.</p><a class="btn small" href="#/review">Open your review list</a></div>' +
      '</section></div>';
  }

  function viewLevel(n, sid) {
    const L = LEVELS.find(x => x.n === n);
    if (!L) return notFound();
    const subjects = SUBJECTS.filter(s => byLS(n, s.id).length);
    const tabs = '<nav class="tabs" aria-label="Subjects at ' + L.name + '"><a href="#/level/' + n + '" aria-current="' + (!sid) + '">All subjects</a>' +
      subjects.map(s => '<a href="#/level/' + n + '/' + s.id + '" aria-current="' + (sid === s.id) + '">' + esc(s.short) + '</a>').join('') + '</nav>' +
      '<nav class="tabs" aria-label="Other levels">' + LEVELS.map(x => '<a href="#/level/' + x.n + (sid && byLS(x.n, sid).length ? '/' + sid : '') + '" aria-current="' + (x.n === n) + '">' + x.name + '</a>').join('') + '</nav>';
    if (sid) {
      const S = subj(sid);
      if (!S) return notFound();
      document.title = L.name + ' ' + S.name + ' · ' + SITE;
      const list = byLS(n, sid);
      const other = [1, 2, 3].filter(x => x !== n && byLS(x, sid).length);
      return '<div class="wrap">' + crumbs([['Home', '#/'], [L.name, '#/level/' + n], [S.name]]) +
        '<header class="page-head"><h1>' + esc(S.name) + ' at ' + L.name + '</h1><p class="lede">' + plural(list.length, 'topic') + '. ' +
        (other.length ? 'Also at ' + other.map(x => '<a href="#/level/' + x + '/' + sid + '">' + lvlName(x) + '</a>').join(' and ') + '.' : '') + '</p>' + tabs + '</header>' +
        '<section class="section" style="margin-top:20px">' + (list.length ? topicList(list) : '<p class="empty-note">This subject has no hard topics listed at ' + L.name + ' yet. <a href="#/subject/' + sid + '">See it at every level</a>.</p>') + '</section></div>';
    }
    document.title = L.name + ' · ' + SITE;
    return '<div class="wrap">' + crumbs([['Home', '#/'], [L.name]]) +
      '<header class="page-head"><p class="eyebrow">' + plural(byLS(n).length, 'topic') + '</p><h1>' + L.name + '</h1><p class="lede">' + esc(L.blurb) + '</p>' + tabs + '</header>' +
      subjects.map(s => '<section class="subject-block"><h3><a href="#/level/' + n + '/' + s.id + '">' + esc(s.name) + '</a><span class="n">' + plural(byLS(n, s.id).length, 'topic') + '</span></h3>' + topicList(byLS(n, s.id)) + '</section>').join('') + '</div>';
  }

  function viewSubject(sid) {
    const S = subj(sid);
    if (!S) return notFound();
    document.title = S.name + ' · ' + SITE;
    const total = byLS(null, sid).length;
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Subjects', '#/subjects'], [S.name]]) +
      '<header class="page-head"><p class="eyebrow">' + plural(total, 'topic') + (S.note ? ' · ' + esc(S.note) : '') + '</p><h1>' + esc(S.name) + '</h1>' +
      '<p class="lede">The same ideas get harder at each level. Start at your level, or drop back one to rebuild the basics.</p>' +
      '<nav class="tabs" aria-label="Other subjects">' + SUBJECTS.map(s => '<a href="#/subject/' + s.id + '" aria-current="' + (s.id === sid) + '">' + esc(s.short) + '</a>').join('') + '</nav></header>' +
      '<div class="cols3 section" style="margin-top:20px">' + [1, 2, 3].map(l => '<section><h3><a href="#/level/' + l + '/' + sid + '" style="text-decoration:none;color:inherit">' + lvlName(l) + '</a></h3>' +
        (byLS(l, sid).length ? topicList(byLS(l, sid)) : '<p class="empty-note">No hard topics listed at this level.</p>') + '</section>').join('') + '</div></div>';
  }

  function viewSubjects() {
    document.title = 'Subjects · ' + SITE;
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Subjects']]) +
      '<header class="page-head"><h1>Subjects</h1><p class="lede">Every topic is tagged with its subject and level. Pick a subject to see it across Levels I, II and III.</p></header>' +
      '<div class="subject-grid section" style="margin-top:16px">' + SUBJECTS.map(s => '<a class="subject-tile" href="#/subject/' + s.id + '"><span class="nm">' + esc(s.name) + '</span>' + (s.note ? '<span class="small muted">' + esc(s.note) + '</span>' : '') + lvlDots(s.id) + '</a>').join('') + '</div></div>';
  }

  /* Topic page */
  function viewTopic(id) {
    const t = topic(id);
    if (!t) return notFound();
    const S = subj(t.subject), C = CONTENT[id] || {};
    document.title = t.title + ' · ' + lvlName(t.level) + ' · ' + SITE;
    const siblings = byLS(null, t.subject).filter(x => x.level !== t.level);
    const cards = CARDS.filter(c => c.topic === id);
    const path = t.path;
    let body = '';
    if (t.built) {
      body = path.map((f, i) => {
        const F = FORMATS[f];
        let inner = '';
        if (f === 'practice') inner = renderPractice(id, C.vignette);
        else if (C[f]) inner = [].concat(C[f]).map((part, k) => typeof part === 'function' ? '<div data-mount="' + f + ':' + k + '"></div>' : part).join('');
        else inner = '<p class="planned">This part is being written.</p>';
        const title = (C.titles && C.titles[f]) || fmtName(f, t.level);
        return '<section class="block" id="' + f + '"><div class="block-head"><span class="step-n">Step ' + (i + 1) + ' · ' + esc(fmtName(f, t.level)) + '</span><h2>' + esc(title) + '</h2></div>' + inner + '</section>';
      }).join('');
    } else {
      body = '<section class="block"><div class="planned"><b>Interactive version coming.</b> This topic is in the plan and gets built in order. Here is how it will be taught.</div>' +
        '<dl class="kv" style="margin-top:14px">' +
        '<div><dt>How it will be taught</dt><dd>' + esc(t.method) + '</dd></div>' +
        '<div><dt>Example you will work through</dt><dd>' + esc(t.example) + '</dd></div>' +
        '<div><dt>Its path</dt><dd><span class="path-inline">' + path.map((f, i) => (i ? '<span class="arrow" aria-hidden="true">→</span>' : '') + '<span class="chip">' + esc(fmtName(f, t.level)) + '</span>').join('') + '</span></dd></div>' +
        '</dl></section>';
    }
    const aside = '<aside class="topic-aside">' +
      (t.built ? '<div class="panel path-panel"><p class="eyebrow" style="margin:0 0 6px">Your path for this topic</p><ol class="path">' + path.map(f => '<li><a href="#/topic/' + id + '/' + f + '">' + esc((C.titles && C.titles[f]) || fmtName(f, t.level)) + '</a></li>').join('') + '</ol></div>' : '') +
      (cards.length ? '<a class="btn blue" href="#/flashcards?topic=' + id + '">Flashcards for this topic (' + cards.length + ')</a>' : '') +
      (t.lab ? '<a class="lab-link" href="' + LAB + '" target="_blank" rel="noopener"><span aria-hidden="true">↗</span><span><b>Go deeper in the Duration &amp; Derivatives Lab</b><span class="small muted">Free fixed income and derivatives tools, in a new tab</span></span></a>' : '') +
      (siblings.length ? '<div class="panel"><p class="eyebrow" style="margin:0 0 6px">' + esc(S.short) + ' at other levels</p><ul class="topic-list" style="gap:4px">' + siblings.map(x => '<li><a href="#/topic/' + x.id + '" style="font-size:14px">' + lvlName(x.level) + ': ' + esc(x.title) + '</a></li>').join('') + '</ul></div>' : '') +
      '</aside>';
    return '<div class="wrap">' + crumbs([['Home', '#/'], [lvlName(t.level), '#/level/' + t.level], [S.short, '#/level/' + t.level + '/' + t.subject], [t.title]]) +
      '<header class="topic-head"><div class="chips"><a class="chip blue" href="#/level/' + t.level + '" style="text-decoration:none">' + lvlName(t.level) + '</a><a class="chip" href="#/subject/' + t.subject + '" style="text-decoration:none">' + esc(S.name) + '</a>' +
      (t.pathway ? '<span class="chip">' + esc(t.pathway) + '</span>' : '') + (t.added ? '<span class="chip plain">' + (t.added === 'hard' ? 'Added for 2027: a reported-hard area' : 'Added for 2027: suits hands-on practice') + '</span>' : '') + '</div>' +
      '<h1>' + esc(t.title) + '</h1><p class="why"><b>Why it’s hard:</b> ' + esc(t.struggle) + '</p>' +
      (t.built ? '<nav class="path-inline mobile-path" aria-label="Your path for this topic">' + path.map((f, i) => (i ? '<span class="arrow" aria-hidden="true">→</span>' : '') + '<a class="chip blue" href="#/topic/' + id + '/' + f + '">' + (i + 1) + '. ' + esc(fmtName(f, t.level)) + '</a>').join('') + '</nav>' : '') + '</header>' +
      '<div class="topic-grid"><div class="topic-main">' + body + '</div>' + aside + '</div></div>';
  }

  /* ---------- Practice (exam-style questions) ---------- */
  function renderPractice(id, vignette) {
    const qs = QUESTIONS.filter(q => q.topic === id);
    if (!qs.length) return '<p class="planned">Questions for this topic are being written.</p>';
    return (vignette ? '<div class="vignette">' + vignette + '</div>' : '<p class="muted small">Commit to an answer before you look. Misses go to your review list.</p>') +
      qs.map((q, i) => renderQ(q, i + 1)).join('');
  }
  /* Fixed, per-question shuffle so the right answer isn't always in the same place */
  function order(q) {
    let h = 17; for (const ch of q.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const idx = q.options.map((_, k) => k);
    for (let j = idx.length - 1; j > 0; j--) { h = (h * 1103515245 + 12345) >>> 0; const r = (h >>> 16) % (j + 1); [idx[j], idx[r]] = [idx[r], idx[j]]; }
    return idx;
  }
  function renderQ(q, n) {
    const e = window.Store.get('qs', q.id);
    const status = e ? (window.Store.isWeak(e) ? '<span class="chip" style="color:var(--bad)">On your review list</span>' : '<span class="chip ready">Right ' + e.streak + '× in a row</span>') : '';
    return '<div class="q" data-q="' + q.id + '"><div class="stem">' + (n ? '<span class="muted">' + n + '. </span>' : '') + esc(q.stem) + ' ' + status + '</div><div class="opts">' +
      order(q).map((k, pos) => '<button type="button" class="opt" data-k="' + k + '"><span class="l">' + 'ABCD'[pos] + '</span><span>' + esc(q.options[k].text) + '</span></button>').join('') +
      '</div><div class="fb" aria-live="polite"></div></div>';
  }
  function wirePractice(root) {
    $$('.q', root).forEach(box => {
      const q = QUESTIONS.find(x => x.id === box.dataset.q);
      $$('.opt', box).forEach(btn => btn.addEventListener('click', () => {
        const o = q.options[+btn.dataset.k];
        $$('.opt', box).forEach(b => { b.disabled = true; if (q.options[+b.dataset.k].correct) b.classList.add('right'); });
        if (!o.correct) btn.classList.add('wrong');
        const e = window.Store.record('qs', q.id, !!o.correct, o.tag);
        $('.fb', box).innerHTML = o.correct
          ? '<div class="callout ok"><span class="tag">Right</span><br>' + esc(q.explain) + (window.Store.isWeak(e) ? '<br><span class="small">Get it right once more to clear it from your review list.</span>' : '') + '</div>'
          : '<div class="callout bad"><span class="tag">' + esc(MISTAKES[o.tag] || 'Not quite') + '</span><br>' + esc(o.why || '') + '<br><br>' + esc(q.explain) + '</div>' +
            '<p class="small muted" style="margin-top:8px">Added to your <a href="#/review">review list</a>. It stays there until you get it right twice in a row.</p>';
        refreshReviewBadge();
      }));
    });
  }

  /* ---------- Flashcards ---------- */
  const fc = { deck: [], i: 0, got: 0, miss: 0, shuffle: true, reverse: false, filters: { level: '', subject: '', topic: '', mode: 'all' } };
  function viewFlashcards(params) {
    document.title = 'Flashcards · ' + SITE;
    const f = fc.filters;
    f.level = params.level || ''; f.subject = params.subject || ''; f.topic = params.topic || ''; f.mode = params.mode || 'all';
    if (f.topic && topic(f.topic)) { f.level = String(topic(f.topic).level); f.subject = topic(f.topic).subject; }
    const opt = (v, l, cur) => '<option value="' + esc(v) + '"' + (String(cur) === String(v) ? ' selected' : '') + '>' + esc(l) + '</option>';
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Flashcards']]) +
      '<header class="page-head"><h1>Flashcards</h1><p class="lede">' + CARDS.length + ' original cards across the three levels. Say your answer before you flip, then mark it honestly. A card stays weak until you get it right twice in a row.</p></header>' +
      '<div class="fc-bar" role="group" aria-label="Choose cards">' +
        '<div class="field"><label for="fcLevel">Level</label><select id="fcLevel">' + opt('', 'All levels', f.level) + LEVELS.map(L => opt(L.n, L.name, f.level)).join('') + '</select></div>' +
        '<div class="field"><label for="fcSubject">Subject</label><select id="fcSubject"></select></div>' +
        '<div class="field"><label for="fcTopic">Topic</label><select id="fcTopic"></select></div>' +
        '<div class="field"><label for="fcMode">Cards</label><select id="fcMode">' + opt('all', 'All cards', f.mode) + (window.SRS ? opt('due', 'Due today', f.mode) : '') + opt('weak', 'Still weak', f.mode) + opt('missed', 'Ever missed', f.mode) + '</select></div>' +
      '</div>' +
      '<div class="fc-toggles" style="margin-bottom:16px"><button class="btn small" id="fcShuf" aria-pressed="' + fc.shuffle + '">Shuffle</button><button class="btn small" id="fcRev" aria-pressed="' + fc.reverse + '">Answer first</button><button class="btn small" id="fcRestart">Restart</button></div>' +
      '<div class="fc-meta"><span id="fcPos"></span><span id="fcScore"></span></div><div class="prog"><i id="fcBar"></i></div>' +
      '<div class="stage" id="fcStage"><div class="fcard" id="fcCard" role="button" tabindex="0" aria-label="Flip card">' +
        '<div class="face front"><div class="top"><span id="fcFrontLbl"></span><span id="fcFrontTag"></span></div><div class="txt" id="fcFront"></div></div>' +
        '<div class="face back"><div class="top"><span id="fcBackLbl"></span><span id="fcBackTag"></span></div><div class="txt" id="fcBack"></div></div>' +
      '</div></div>' +
      '<div class="panel done-box" id="fcDone" hidden><h2>Deck finished</h2><p id="fcDoneTxt"></p><div class="btn-row" style="justify-content:center"><button class="btn" id="fcAgain">Go again</button><button class="btn primary" id="fcWeak">Drill the weak cards</button></div></div>' +
      '<div class="fc-ans" id="fcAns"><button class="btn miss" id="fcMiss">Missed it (M)</button><button class="btn flipb" id="fcFlip">Flip (Space)</button><button class="btn got" id="fcGot">Knew it (K)</button></div>' +
      '<p class="kbd">Keys: Space flips, K = knew it, M = missed it, ← → move between cards.</p>' +
      '<section class="section"><h2>Missed-card log</h2><p class="sub" id="fcLogSum"></p>' +
        '<div class="fc-bar" style="margin-top:0"><div class="field"><label for="logF">Show</label><select id="logF"><option value="all">All missed cards</option><option value="weak">Still weak</option></select></div>' +
        '<div class="field"><label for="logS">Sort</label><select id="logS"><option value="last">Latest miss</option><option value="count">Most misses</option></select></div>' +
        '<button class="btn small" id="logCopy" style="align-self:flex-end;min-height:44px">Copy log</button></div>' +
        '<div class="table-scroll"><table class="data stack" id="logT"><thead><tr><th>Card</th><th>Level</th><th class="r">Times missed</th><th>Last missed</th><th>Since then</th></tr></thead><tbody></tbody></table></div>' +
      '</section></div>';
  }
  function wireFlashcards(root) {
    const f = fc.filters;
    const fillSubjects = () => {
      const lv = +f.level || null;
      const subs = SUBJECTS.filter(s => CARDS.some(c => c.subject === s.id && (!lv || c.level === lv)));
      if (f.subject && !subs.some(s => s.id === f.subject)) f.subject = '';
      $('#fcSubject').innerHTML = '<option value="">All subjects</option>' + subs.map(s => '<option value="' + s.id + '"' + (f.subject === s.id ? ' selected' : '') + '>' + esc(s.short) + '</option>').join('');
      fillTopics();
    };
    const fillTopics = () => {
      const lv = +f.level || null;
      const tids = [...new Set(CARDS.filter(c => c.topic && (!lv || c.level === lv) && (!f.subject || c.subject === f.subject)).map(c => c.topic))];
      if (f.topic && !tids.includes(f.topic)) f.topic = '';
      $('#fcTopic').innerHTML = '<option value="">All topics</option>' + tids.map(id => '<option value="' + id + '"' + (f.topic === id ? ' selected' : '') + '>' + esc(topic(id).title) + '</option>').join('');
    };
    const build = () => {
      const lv = +f.level || null;
      let list = CARDS.filter(c => (!lv || c.level === lv) && (!f.subject || c.subject === f.subject) && (!f.topic || c.topic === f.topic));
      /* Due today: the spaced-repetition queue (platform/srs.js), in its own order */
      if (f.mode === 'due' && window.SRS) list = window.SRS.queue(list).list;
      else {
        if (f.mode !== 'all') list = list.filter(c => { const e = window.Store.get('cards', c.id); return e && e.misses > 0 && (f.mode === 'missed' || window.Store.isWeak(e)); });
        if (fc.shuffle) for (let j = list.length - 1; j > 0; j--) { const r = Math.floor(Math.random() * (j + 1)); [list[j], list[r]] = [list[r], list[j]]; }
      }
      fc.deck = list; fc.i = 0; fc.got = 0; fc.miss = 0; show();
    };
    const syncUrl = () => {
      const p = []; ['level', 'subject', 'topic', 'mode'].forEach(k => { if (f[k] && !(k === 'mode' && f[k] === 'all')) p.push(k + '=' + encodeURIComponent(f[k])); });
      try { history.replaceState(null, '', '#/flashcards' + (p.length ? '?' + p.join('&') : '')); } catch (e) { /* sandboxed preview */ }
    };
    const score = () => {
      const all = Object.values(window.Store.all('cards')).filter(e => e.misses > 0);
      $('#fcScore').textContent = 'This round: knew ' + fc.got + ', missed ' + fc.miss + ' · ' + all.filter(window.Store.isWeak).length + ' weak cards in total';
    };
    function show() {
      const end = fc.i >= fc.deck.length;
      $('#fcStage').hidden = end; $('#fcAns').hidden = end; $('#fcDone').hidden = !end;
      $('#fcCard').classList.remove('flip');
      $('#fcBar').style.width = (fc.deck.length ? Math.min(fc.i, fc.deck.length) / fc.deck.length * 100 : 0) + '%';
      score();
      if (!fc.deck.length) {
        $('#fcPos').textContent = 'No cards match';
        $('#fcDoneTxt').textContent = f.mode === 'due' ? 'Nothing due today for these filters. Cards come back here when they are due.' : f.mode === 'all' ? 'No cards match these filters yet.' : 'Nothing here yet. Cards you mark “Missed it” appear in this list.';
        return;
      }
      if (end) { $('#fcPos').textContent = fc.deck.length + ' of ' + fc.deck.length; $('#fcDoneTxt').textContent = 'You knew ' + fc.got + ' and missed ' + fc.miss + ' of ' + fc.deck.length + '. ' + (f.mode === 'due' && window.SRS ? 'That’s everything due today. ' + window.SRS.forecast(2)[1].count + ' due tomorrow.' : 'Every miss is in the log below.'); return; }
      const c = fc.deck[fc.i], t = c.topic ? topic(c.topic) : null, e = window.Store.get('cards', c.id);
      $('#fcPos').textContent = 'Card ' + (fc.i + 1) + ' of ' + fc.deck.length;
      const q = fc.reverse ? c.back : c.front, a = fc.reverse ? c.front : c.back;
      $('#fcFront').textContent = q; $('#fcBack').textContent = a;
      $('#fcFrontLbl').textContent = fc.reverse ? 'What is this the answer to?' : 'Answer before you flip';
      $('#fcBackLbl').textContent = lvlName(c.level) + ' · ' + subj(c.subject).short + (t ? ' · ' + t.title : '');
      const tag = e && e.misses ? '<span class="chip ' + (window.Store.isWeak(e) ? '' : 'ready') + '">' + (window.Store.isWeak(e) ? 'Weak · missed ' + e.misses + '×' : 'Fixed') + '</span>' : '';
      $('#fcFrontTag').innerHTML = tag; $('#fcBackTag').innerHTML = tag + (window.SRS ? ' <span class="chip blue srs-tag">' + esc(window.SRS.label(c.id)) + '</span>' : '');
    }
    const flip = () => { if (fc.i < fc.deck.length) $('#fcCard').classList.toggle('flip'); };
    const mark = right => {
      if (fc.i >= fc.deck.length) return;
      window.Store.record('cards', fc.deck[fc.i].id, right);
      if (right) fc.got++; else fc.miss++;
      if (!right && f.mode === 'due') fc.deck.push(fc.deck[fc.i]); /* a missed card comes back later this session */
      fc.i++; show(); renderLog(); refreshReviewBadge();
    };
    function since(e) { return e.lastResult === 'miss' ? 'Not yet right' : (window.Store.isWeak(e) ? 'Right once' : 'Right ' + e.streak + '× in a row'); }
    function logRows() {
      const db = window.Store.all('cards');
      let r = CARDS.filter(c => db[c.id] && db[c.id].misses > 0).map(c => ({ c, e: db[c.id] }));
      if ($('#logF').value === 'weak') r = r.filter(x => window.Store.isWeak(x.e));
      r.sort($('#logS').value === 'count' ? (a, b) => b.e.misses - a.e.misses || b.e.last - a.e.last : (a, b) => b.e.last - a.e.last);
      return r;
    }
    function renderLog() {
      const db = window.Store.all('cards'), ever = CARDS.filter(c => db[c.id] && db[c.id].misses > 0), r = logRows();
      $('#fcLogSum').textContent = ever.length ? plural(ever.length, 'card') + ' missed so far, ' + ever.filter(c => window.Store.isWeak(db[c.id])).length + ' still weak.' : 'No misses yet. Every card you mark “Missed it” is added here and stays here.';
      $('#logT').tBodies[0].innerHTML = r.length ? r.map(x => '<tr><td data-l="Card">' + esc(x.c.front) + '</td><td data-l="Level">' + ROMAN[x.c.level] + '</td><td class="r" data-l="Times missed">' + x.e.misses + '</td><td data-l="Last missed">' + new Date(x.e.last).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) + '</td><td data-l="Since then" class="' + (window.Store.isWeak(x.e) ? 'weak' : 'fixed') + '">' + since(x.e) + '</td></tr>').join('')
        : '<tr><td colspan="5" class="muted empty-cell">Nothing to show for this filter.</td></tr>';
    }
    $('#fcLevel').addEventListener('change', e => { f.level = e.target.value; f.topic = ''; fillSubjects(); syncUrl(); build(); });
    $('#fcSubject').addEventListener('change', e => { f.subject = e.target.value; f.topic = ''; fillTopics(); syncUrl(); build(); });
    $('#fcTopic').addEventListener('change', e => { f.topic = e.target.value; syncUrl(); build(); });
    $('#fcMode').addEventListener('change', e => { f.mode = e.target.value; syncUrl(); build(); });
    $('#fcShuf').addEventListener('click', e => { fc.shuffle = !fc.shuffle; e.currentTarget.setAttribute('aria-pressed', fc.shuffle); build(); });
    $('#fcRev').addEventListener('click', e => { fc.reverse = !fc.reverse; e.currentTarget.setAttribute('aria-pressed', fc.reverse); show(); });
    $('#fcRestart').addEventListener('click', build); $('#fcAgain').addEventListener('click', build);
    $('#fcWeak').addEventListener('click', () => { f.mode = 'weak'; $('#fcMode').value = 'weak'; syncUrl(); build(); });
    $('#fcCard').addEventListener('click', flip);
    $('#fcFlip').addEventListener('click', flip);
    $('#fcGot').addEventListener('click', () => mark(true));
    $('#fcMiss').addEventListener('click', () => mark(false));
    $('#logF').addEventListener('change', renderLog); $('#logS').addEventListener('change', renderLog);
    $('#logCopy').addEventListener('click', async e => {
      const b = e.currentTarget, txt = 'card\tlevel\ttimes missed\tstatus\tanswer\n' + logRows().map(x => [x.c.front, ROMAN[x.c.level], x.e.misses, since(x.e), x.c.back].join('\t')).join('\n');
      try { await navigator.clipboard.writeText(txt); b.textContent = 'Copied'; } catch (err) { b.textContent = 'Copy blocked here'; }
      setTimeout(() => { b.textContent = 'Copy log'; }, 1600);
    });
    keyHandler = e => {
      if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
      if (e.key === ' ' || e.key === 'Enter') { if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A') return; e.preventDefault(); flip(); }
      else if (e.key === 'k' || e.key === 'K') mark(true);
      else if (e.key === 'm' || e.key === 'M') mark(false);
      else if (e.key === 'ArrowRight') { if (fc.i < fc.deck.length) { fc.i++; show(); } }
      else if (e.key === 'ArrowLeft') { if (fc.i > 0) { fc.i--; show(); } }
    };
    fillSubjects(); build(); renderLog();
  }

  /* ---------- Review ---------- */
  function viewReview() {
    document.title = 'Review · ' + SITE;
    const qdb = window.Store.all('qs'), cdb = window.Store.all('cards');
    const weakQ = QUESTIONS.filter(q => window.Store.isWeak(qdb[q.id]));
    const weakC = CARDS.filter(c => window.Store.isWeak(cdb[c.id]));
    const tagCount = {};
    Object.values(qdb).forEach(e => Object.keys(e.tags || {}).forEach(k => { tagCount[k] = (tagCount[k] || 0) + e.tags[k]; }));
    const totalTags = Object.values(tagCount).reduce((a, b) => a + b, 0);
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Review']]) +
      '<header class="page-head"><h1>Your review list</h1><p class="lede">Everything you have missed, in one place. An item leaves the list once you get it right twice in a row. It is saved in this browser only.</p></header>' +
      '<div class="split section" style="margin-top:16px">' +
        '<div class="panel"><p class="eyebrow">Flashcards</p><p style="font:600 28px var(--serif);color:var(--navy);margin:0">' + plural(weakC.length, 'weak card') + '</p>' +
          '<p class="small muted">Cards you marked “Missed it” and have not yet got right twice.</p><a class="btn' + (weakC.length ? ' primary' : '') + '" href="#/flashcards?mode=weak">' + (weakC.length ? 'Drill the weak cards' : 'Open flashcards') + '</a></div>' +
        '<div class="panel"><p class="eyebrow">What went wrong</p>' + (totalTags ? '<table class="data"><tbody>' + Object.keys(MISTAKES).map(k => '<tr><td>' + esc(MISTAKES[k]) + '</td><td class="r">' + (tagCount[k] || 0) + '</td></tr>').join('') + '</tbody></table><p class="small muted" style="margin-top:8px">Counts every wrong answer to an exam-style question, by the mistake it most likely came from.</p>'
          : '<p class="small muted">No wrong answers yet. When you miss an exam-style question, it is tagged here as a wrong input, wrong formula, wrong sign or misread case.</p>') + '</div>' +
      '</div>' +
      '<section class="section"><h2>Questions to try again</h2>' + (weakQ.length ? '<p class="sub">Answer each one again. Two right answers in a row clears it.</p>' +
        weakQ.map(q => { const t = topic(q.topic), V = q.set && CONTENT[t.id] && CONTENT[t.id].vignette; return '<p class="small muted" style="margin:14px 0 6px"><a href="#/topic/' + t.id + '">' + esc(t.title) + '</a> · ' + lvlName(t.level) + '</p>' +
          (V ? '<details class="vignette" style="margin-bottom:8px"><summary style="cursor:pointer;font-weight:600">Show the case this question uses</summary><div style="margin-top:10px">' + V + '</div></details>' : '') + renderQ(q); }).join('')
        : '<p class="empty-note">Nothing to try again yet. Try the exam-style questions on <a href="#/topic/l1-bond-duration">bond duration</a>, <a href="#/topic/l1-spot-forward-par">spot and forward rates</a> or <a href="#/topic/l2-rate-tree-callable">callable bonds</a>.</p>') +
      '</section></div>';
  }
  function refreshReviewBadge() {
    const n = QUESTIONS.filter(q => window.Store.isWeak(window.Store.get('qs', q.id))).length + CARDS.filter(c => window.Store.isWeak(window.Store.get('cards', c.id))).length;
    $$('[data-review-count]').forEach(el => { el.textContent = n ? ' (' + n + ')' : ''; });
  }

  /* ---------- Search ---------- */
  function viewSearch(q) {
    document.title = 'Search · ' + SITE;
    const terms = (q || '').toLowerCase().split(/\s+/).filter(Boolean);
    const hit = s => terms.every(w => s.toLowerCase().includes(w));
    const topics = terms.length ? TOPICS.filter(t => hit([t.title, t.struggle, t.method, t.example, subj(t.subject).name, lvlName(t.level), t.pathway || ''].join(' '))) : [];
    const cards = terms.length ? CARDS.filter(c => hit(c.front + ' ' + c.back)) : [];
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Search']]) +
      '<header class="page-head"><h1>Search</h1><form class="head-search" role="search" style="margin:14px 0 0;width:100%;max-width:520px" data-search><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><input type="search" name="q" aria-label="Search topics and flashcards" placeholder="Try duration, goodwill or bias" value="' + esc(q || '') + '"></form></header>' +
      (terms.length ? '<section class="section" style="margin-top:20px"><h2>' + plural(topics.length, 'topic') + '</h2>' + (topics.length ? topicList(topics, { level: true, subject: true }) : '<p class="empty-note">No topics match. Try a shorter word.</p>') + '</section>' +
        '<section class="section"><h2>' + plural(cards.length, 'flashcard') + '</h2>' + (cards.length ? '<ul class="topic-list">' + cards.slice(0, 30).map(c => '<li><a class="topic-row" href="#/flashcards?' + (c.topic ? 'topic=' + c.topic : 'level=' + c.level) + '"><span class="t">' + esc(c.front) + '</span><span class="chips"><span class="chip blue">' + lvlName(c.level) + '</span></span><span class="d">' + esc(c.back) + '</span></a></li>').join('') + '</ul>' : '<p class="empty-note">No flashcards match.</p>') + '</section>'
        : '<p class="muted section" style="margin-top:20px">Search every topic, subject and flashcard.</p>') + '</div>';
  }

  /* ---------- About ---------- */
  function viewAbout() {
    document.title = 'About · ' + SITE;
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['About']]) +
      '<header class="page-head"><h1>About this site</h1><p class="lede">A free place for CFA Program candidates to learn the hardest topics by applying them, built by a candidate.</p></header>' +
      '<div class="split section" style="margin-top:16px">' +
        '<div class="panel"><h3>How it teaches</h3><p class="small" style="margin-top:8px">Each topic uses the formats that suit it, from calculators and step-by-step builders to branching ethics scenarios and written Level III answers. Flashcards and the review list run across the whole site.</p>' +
          '<p class="small">Every number in a calculator or worked answer is checked by hand before it goes up. All cases, cards and questions are written from scratch. None is copied from the official curriculum or any question bank.</p></div>' +
        '<div class="panel"><h3>Your progress</h3><p class="small" style="margin-top:8px">There is no sign-in. Your misses and streaks are saved in this browser, so they do not move between devices yet.</p><button class="btn small" id="resetBtn">Clear my progress in this browser</button><p class="small muted" id="resetMsg" style="margin-top:8px"></p></div>' +
      '</div>' +
      '<section class="section panel"><h3>Not endorsed by CFA Institute</h3><p class="small" style="margin-top:8px">CFA Institute does not endorse, promote or warrant the accuracy or quality of this site. CFA® and Chartered Financial Analyst® are registered trademarks owned by CFA Institute. Topic names follow the public exam outlines so you can find what you are studying.</p></section></div>';
  }

  function notFound() {
    document.title = 'Not found · ' + SITE;
    return '<div class="wrap"><header class="page-head" style="padding-top:48px"><h1>That page isn’t here</h1><p class="lede">The link may be old. Try <a href="#/">the home page</a> or <a href="#/search">search</a>.</p></header></div>';
  }

  /* ---------- Router ---------- */
  let keyHandler = null;
  function parse() {
    const raw = location.hash.replace(/^#/, '') || '/';
    const [path, qs] = raw.split('?');
    const params = {};
    (qs || '').split('&').filter(Boolean).forEach(p => { const [k, v] = p.split('='); params[decodeURIComponent(k)] = decodeURIComponent((v || '').replace(/\+/g, ' ')); });
    return { parts: path.split('/').filter(Boolean), params };
  }
  let current = '';
  function render() {
    const { parts, params } = parse();
    const main = $('#main');
    /* Moving between steps of the same topic only scrolls, so tool inputs are kept */
    if (parts[0] === 'topic' && current === 'topic/' + parts[1] && parts[2]) {
      const el = document.getElementById(parts[2]);
      if (el) { el.scrollIntoView(); return; }
    }
    current = parts.slice(0, 2).join('/');
    keyHandler = null;
    let html, after = null, anchor = null, nav = '';
    const [a, b, c] = parts;
    /* Routes added by other modules (platform/views.js) come first */
    const ext = a && window.Routes && window.Routes[a];
    if (ext) { const r = ext(parts, params) || {}; html = r.html; nav = r.nav || ''; if (r.after) after = () => r.after(main); }
    else if (!a) { html = viewHome(); nav = 'home'; }
    else if (a === 'level') { html = viewLevel(+b, c); nav = 'levels'; }
    else if (a === 'subjects') { html = viewSubjects(); nav = 'subjects'; }
    else if (a === 'subject') { html = viewSubject(b); nav = 'subjects'; }
    else if (a === 'topic') {
      html = viewTopic(b); anchor = c;
      after = () => {
        const C = CONTENT[b] || {};
        $$('[data-mount]', main).forEach(el => { const [f, k] = el.dataset.mount.split(':'); const fn = [].concat(C[f])[+k]; if (typeof fn === 'function') fn(el); });
        wirePractice(main);
      };
    }
    else if (a === 'flashcards') { html = viewFlashcards(params); nav = 'flashcards'; after = () => wireFlashcards(main); }
    else if (a === 'review') { html = viewReview(); nav = 'review'; after = () => wirePractice(main); }
    else if (a === 'search') { html = viewSearch(params.q); nav = 'search'; }
    else if (a === 'about') { html = viewAbout(); nav = 'about'; after = () => $('#resetBtn').addEventListener('click', () => { window.Store.reset(); if (window.Progress) window.Progress.reset(); $('#resetMsg').textContent = 'Cleared. Your review list is empty.'; refreshReviewBadge(); }); }
    else html = notFound();
    main.innerHTML = html;
    $$('[data-nav]').forEach(l => { if (l.dataset.nav === nav) l.setAttribute('aria-current', 'page'); else l.removeAttribute('aria-current'); });
    closeMenu();
    if (after) after();
    wireSearchForms();
    refreshReviewBadge();
    if (anchor && document.getElementById(anchor)) document.getElementById(anchor).scrollIntoView();
    else window.scrollTo(0, 0);
    if (!anchor) main.focus({ preventScroll: true });
  }
  function wireSearchForms() {
    $$('form[data-search]').forEach(f => {
      if (f.dataset.wired) return; f.dataset.wired = '1';
      f.addEventListener('submit', e => { e.preventDefault(); const v = f.q.value.trim(); location.hash = '#/search?q=' + encodeURIComponent(v); });
    });
  }
  function closeMenu() { const p = $('#mobilePanel'); if (p) { p.dataset.open = 'false'; $('#menuBtn').setAttribute('aria-expanded', 'false'); } }

  document.addEventListener('keydown', e => { if (keyHandler) keyHandler(e); });
  window.addEventListener('hashchange', render);
  document.addEventListener('DOMContentLoaded', () => {
    $('#menuBtn').addEventListener('click', () => {
      const p = $('#mobilePanel'), open = p.dataset.open !== 'true';
      p.dataset.open = String(open); $('#menuBtn').setAttribute('aria-expanded', String(open));
    });
    $('#year').textContent = new Date().getFullYear();
    render();
  });
})();
