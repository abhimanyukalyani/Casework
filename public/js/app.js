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
  window.App = { esc, $, $$, crumbs, topicList, lvlName, plural, refreshReviewBadge, carryOn: () => carryOn(), lessonsFor: t => lessonsFor(t), lessonLink: (id, text) => lessonLink(id, text) };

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

  /* ---------- subject cards: icon, exam weight, topic count, progress ---------- */
  const icon = sid => window.SubjIcon(sid);
  /* Exam weight ranges from the 2027 topic outlines (Level III shows the areas that map onto one subject) */
  const WEIGHT = {
    1: { ethics: '10–15%', quant: '11–14%', economics: '6–9%', fsa: '11–14%', corporate: '6–9%', equity: '11–14%', 'fixed-income': '11–14%', derivatives: '6–9%', alternatives: '6–9%', portfolio: '8–12%' },
    2: { ethics: '10–15%', quant: '5–10%', economics: '5–10%', fsa: '10–15%', corporate: '5–10%', equity: '10–15%', 'fixed-income': '10–15%', derivatives: '5–10%', alternatives: '5–10%', portfolio: '10–15%' },
    3: { ethics: '10–15%', derivatives: '10–15%', 'private-wealth': '30–35% if chosen', 'private-markets': '30–35% if chosen' }
  };
  function subjProgress(list) {
    const P = window.Progress; if (!P || !list.length) return null;
    let solid = 0, started = 0, weak = 0;
    list.forEach(t => { const s = P.topicStats(t.id); if (s.status === 'solid') solid++; else if (s.status !== 'not-started') started++; weak += s.weak; });
    return { solid, started, weak, total: list.length };
  }
  function progressBits(p) {
    if (!p) return '';
    const pct = Math.round(100 * (p.solid + p.started * 0.4) / p.total);
    const txt = !p.solid && !p.started ? 'Not started' : (p.solid ? p.solid + ' solid' : '') + (p.solid && p.started ? ', ' : '') + (p.started ? p.started + ' in progress' : '') + (p.weak ? ' · ' + p.weak + ' to review' : '');
    return '<span class="bar" role="img" aria-label="Your progress: ' + esc(txt) + '"><i style="width:' + pct + '%"></i></span><span class="pr">' + esc(txt) + '</span>';
  }
  /* One card. n = level (or null for all levels) */
  function subjectCard(s, n, href) {
    const list = byLS(n || null, s.id);
    const w = n && WEIGHT[n] ? WEIGHT[n][s.id] : null;
    const meta = [plural(list.length, 'topic')];
    if (n === 3) meta.push(s.note ? 'Pathway' : 'Core');
    if (w) meta.push(w + ' of the exam');
    if (!n) meta.push([1, 2, 3].filter(l => byLS(l, s.id).length).map(l => ROMAN[l]).join(' · ') || 'No topics yet');
    return '<div class="stack"><a class="subj-card" href="' + href + '"><span class="ic">' + icon(s.id) + '</span><span class="nm">' + esc(s.name) + '</span>' +
      '<span class="meta">' + meta.map(m => '<span>' + esc(m) + '</span>').join('') + '</span>' + progressBits(subjProgress(list)) + '</a></div>';
  }
  function subjectCards(n, hrefOf) {
    const subs = SUBJECTS.filter(s => byLS(n || null, s.id).length);
    return '<div class="subj-cards">' + subs.map(s => subjectCard(s, n, hrefOf(s))).join('') + '</div>';
  }
  function subjectStrip(n, sid) {
    const subs = SUBJECTS.filter(s => byLS(n, s.id).length);
    return '<nav class="subj-strip" aria-label="Subjects at ' + lvlName(n) + '"><a href="#/level/' + n + '" aria-current="false">All subjects</a>' +
      subs.map(s => '<a href="#/level/' + n + '/' + s.id + '" aria-current="' + (sid === s.id) + '">' + icon(s.id) + esc(s.short) + '</a>').join('') + '</nav>';
  }

  /* the header's real height, for layouts that fill the rest of the screen */
  (function headHeight() {
    const h = document.querySelector('.site-head'); if (!h) return;
    const set = () => document.documentElement.style.setProperty('--head-h', h.offsetHeight + 'px');
    set();
    if (window.ResizeObserver) new ResizeObserver(set).observe(h); else window.addEventListener('resize', set);
  })();

  /* ---------- views ---------- */
  function viewHome() {
    document.title = SITE + ': learn the CFA® Program curriculum, then practise it';
    const picks = ['l1-bond-duration', 'l2-rate-tree-callable', 'l3-ips'].map(topic).filter(Boolean);
    const IX = window.LESSON_INDEX || {}, chaps = n => (window.READINGS || []).filter(r => !n || r.level === n), full = n => chaps(n).filter(r => IX[r.id]).length;
    const LT = window.Progress ? window.Progress.lessonTotals() : { read: 0 }, plan = window.Progress && window.Progress.data().plan;
    const nq = window.QB && window.QB.counts ? window.QB.counts().all : QUESTIONS.length;
    const co = carryOn();
    return '<section class="intro" aria-labelledby="introH"><div class="intro-in">' +
        '<p class="intro-eyebrow">CFA® Program · Levels I–III</p>' +
        '<h1 id="introH">Learn the CFA curriculum chapter by chapter, then practise it.</h1>' +
        '<p class="intro-sub">Full lessons with every step worked, then questions, tools and flashcards to practise. Free, no sign-up.</p>' +
        (co ? '<div class="intro-btns"><a class="btn primary" href="' + co.href + '">' + co.btn + ' <span class="arrow-go" aria-hidden="true">→</span></a>' + (plan ? '<a class="btn" href="#/today">Today’s plan</a>' : '<a class="btn" href="#/learn">All chapters</a>') + '</div>' +
              '<p class="intro-carry">' + esc(co.text) + ' · ' + esc(co.sub) + (LT.read ? ' · ' + plural(LT.read, 'section') + ' read so far' : '') + '</p>'
            : '<div class="intro-btns"><a class="btn primary" href="#/learn">Start learning <span class="arrow-go" aria-hidden="true">→</span></a><a class="btn" href="#/practice">Practise</a></div>') +
      '</div><p class="intro-note"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>Best viewed and learned on a laptop or desktop.</p><button type="button" class="intro-more" data-scroll="tryit" aria-label="See what the site does"><span>See how it works</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button></section>' +
      '<div class="wrap home">' +
      '<section class="hero" id="tryit" tabindex="-1"><div class="hero-copy">' +
        '<h2 class="hero-h">Move the inputs. Build the model. Make the call.</h2>' +
        '<p class="lede">Read a chapter, then use it. The practice suits the topic, and every miss comes back until you get it right twice.</p>' +
        '<div class="btn-row"><button class="btn primary" type="button" data-scroll="levels">Pick your level <span class="arrow-go" aria-hidden="true">→</span></button><a class="btn blue" href="#/flashcards">Practise flashcards</a></div>' +
        '<ul class="stat-strip" aria-label="What is here">' +
          '<li class="stat-tile"><b class="tnum" data-count="' + full() + '">' + full() + '</b><span>of ' + chaps().length + ' chapters taught in full so far</span></li>' +
          '<li class="stat-tile"><b class="tnum" data-count="' + nq + '">' + nq + '</b><span>different exam-style questions</span></li>' +
          '<li class="stat-tile"><b class="tnum" data-count="' + CARDS.length + '">' + CARDS.length + '</b><span>flashcards</span></li>' +
          '<li class="stat-tile"><b>Free</b><span>no sign-up, nothing to install</span></li>' +
        '</ul>' +
      '</div>' +
      '<div class="hero-demo" role="group" aria-labelledby="demoQ">' +
        '<p class="eyebrow">Try it now · Level II fixed income</p>' +
        '<p class="hero-q" id="demoQ">A callable bond will pay 105 next year, and the issuer can call it today at 100. Does the issuer call?</p>' +
        '<div class="field"><label for="demoRate">Interest rate at this node <output id="demoRateO" for="demoRate">4.97%</output></label>' +
          '<input type="range" id="demoRate" min="2" max="8" step="0.01" value="4.97" aria-describedby="demoVerdict"></div>' +
        '<div class="results">' +
          '<div class="stat"><div class="k">Worth if not called</div><div class="v" id="demoVal">100.03</div><div class="f" id="demoF">105 ÷ 1.0497</div></div>' +
          '<div class="stat hl"><div class="k">Worth to the holder</div><div class="v" id="demoHold">100.00</div><div class="f">the lower of the two</div></div>' +
        '</div>' +
        '<div class="meter" aria-hidden="true"><i id="demoBar"></i><span class="call-line"><span>call price 100</span></span></div>' +
        '<p class="verdict called" id="demoVerdict" aria-live="polite"><b>Called.</b> The bond is worth more than 100, so the issuer buys it back at 100.</p>' +
        '<a class="btn small" href="#/topic/l2-rate-tree-callable">Build the whole tree <span class="arrow-go" aria-hidden="true">→</span></a>' +
      '</div></section>' +

      '<section class="section how" aria-labelledby="howH"><h2 id="howH" class="sr">How it works</h2><ol class="how-steps">' +
        '<li class="how-step"><span class="n" aria-hidden="true">1</span><div><h3>Read the chapter</h3><p>One idea at a time in plain words, then the formal version, then an example with every step worked.</p></div></li>' +
        '<li class="how-step"><span class="n" aria-hidden="true">2</span><div><h3>Practise it</h3><p>Exam-style questions for every chapter, with calculators, builders, cases and written answers where they suit the topic.</p></div></li>' +
        '<li class="how-step"><span class="n" aria-hidden="true">3</span><div><h3>Mistakes come back</h3><p>Every miss is tagged with what went wrong and waits on your review list until you get it right twice.</p></div></li>' +
      '</ol></section>' +

      '<section class="section" id="levels" tabindex="-1"><h2>Choose your level</h2><p class="sub">Pick yours, then a subject, and start at its first chapter.</p><div class="level-cards">' +
        LEVELS.map(L => {
          const n = full(L.n), rd = window.Progress ? window.Progress.lessonTotals(L.n).read : 0;
          return '<div class="stack"><a class="level-card" href="#/learn/' + L.n + '"><span class="lv">' + L.name + ' <span class="arrow-go" aria-hidden="true">→</span></span><span>' + esc(L.blurb) + '</span>' +
            '<span class="meta"><span>' + plural(chaps(L.n).length, 'chapter') + '</span><span>' + (n ? n + ' taught in full' : 'Full lessons coming') + '</span>' + (rd ? '<span>' + plural(rd, 'section') + ' read</span>' : '') + '</span></a></div>';
        }).join('') +
      '</div></section>' +

      '<section class="section"><h2>Try some practice first</h2><p class="sub">One practice page from each level, to see how it works.</p><ul class="picks">' +
        picks.map(t => '<li><a class="pick" href="#/topic/' + t.id + '"><span class="chips"><span class="chip blue">' + lvlName(t.level) + '</span><span class="chip">' + esc(subj(t.subject).short) + '</span></span>' +
          '<span class="t">' + esc(t.title) + '</span><span class="d">' + esc(t.struggle) + '</span>' +
          '<span class="fmt">' + (t.path || []).map(f => esc(fmtName(f, t.level))).join(' → ') + '</span></a></li>').join('') +
      '</ul></section>' +

      '<section class="section"><h2>Browse by subject</h2><p class="sub">Levels sit inside each subject, so you can drop back a level on the same idea in one tap.</p>' +
        subjectCards(null, s => '#/subject/' + s.id) +
      '</section>' +

      '<section class="section split">' +
        '<div class="panel blue"><h3>Practice that suits the topic</h3><p class="small" style="margin-top:8px">A bond calculator suits duration. A step-by-step builder suits bootstrapping. Ethics needs branching choices and Level III needs written answers. Each practice page picks from these formats.</p><div class="chips">' +
          Object.keys(FORMATS).map(k => '<span class="chip">' + esc(FORMATS[k].name) + '</span>').join('') + '</div></div>' +
        '<div class="panel"><h3>Your progress stays with you</h3><p class="small" style="margin-top:8px">Every wrong answer is tagged with what went wrong: a wrong input, a wrong formula, a wrong sign or a misread case. It stays on your review list until you get it right twice in a row. The chapters you have read are saved in this browser too, with no sign-in.</p><div class="btn-row"><a class="btn small" href="#/review">Open your review list</a><a class="btn small" href="#/privacy">How progress is stored</a></div></div>' +
      '</section></div>';
  }
  function wireHome(root) {
    const r = $('#demoRate', root); if (!r) return;
    let was = null;
    const upd = () => {
      const rate = +r.value, v = 105 / (1 + rate / 100), called = v > 100;
      $('#demoRateO', root).textContent = rate.toFixed(2) + '%';
      $('#demoVal', root).textContent = v.toFixed(2);
      $('#demoF', root).textContent = '105 ÷ ' + (1 + rate / 100).toFixed(4);
      $('#demoHold', root).textContent = Math.min(v, 100).toFixed(2);
      const bar = $('#demoBar', root); bar.style.width = Math.max(4, Math.min(100, (v - 96) / 8 * 100)) + '%'; bar.className = called ? 'over' : '';
      const vd = $('#demoVerdict', root);
      vd.className = 'verdict ' + (called ? 'called' : 'kept');
      vd.innerHTML = called ? '<b>Called.</b> The bond is worth more than 100, so the issuer buys it back at 100.' : '<b>Not called.</b> The bond is worth less than 100, so calling it would cost the issuer money.';
      if (was !== null && was !== called) { vd.classList.add('flip'); }
      was = called;
    };
    r.addEventListener('input', upd); upd();
    $$('[data-scroll]', root).forEach(b => b.addEventListener('click', () => { const t = document.getElementById(b.dataset.scroll); if (t) { window.Motion ? window.Motion.scrollTo(t) : t.scrollIntoView(); t.focus({ preventScroll: true }); } }));
  }

  function viewLevel(n, sid) {
    const L = LEVELS.find(x => x.n === n);
    if (!L) return notFound();
    const subjects = SUBJECTS.filter(s => byLS(n, s.id).length);
    const otherLv = '<nav class="tabs" aria-label="Other levels">' + LEVELS.map(x => '<a href="#/level/' + x.n + (sid && byLS(x.n, sid).length ? '/' + sid : '') + '" aria-current="' + (x.n === n) + '">' + x.name + '</a>').join('') + '</nav>';
    if (sid) {
      const S = subj(sid);
      if (!S) return notFound();
      document.title = L.name + ' ' + S.name + ' · ' + SITE;
      const list = byLS(n, sid);
      const other = [1, 2, 3].filter(x => x !== n && byLS(x, sid).length);
      return '<div class="wrap">' + crumbs([['Home', '#/'], ['Levels', '#/levels'], [L.name, '#/level/' + n], [S.name]]) +
        '<header class="page-head"><h1>' + esc(S.name) + ' at ' + L.name + '</h1><p class="lede">' + plural(list.length, 'topic') + '. ' +
        (other.length ? 'Also at ' + other.map(x => '<a href="#/level/' + x + '/' + sid + '">' + lvlName(x) + '</a>').join(' and ') + '.' : '') + '</p>' + subjectStrip(n, sid) + otherLv + '</header>' +
        '<section class="section" style="margin-top:20px">' + (list.length ? topicList(list) : '<p class="empty-note">This subject has no practice topics listed at ' + L.name + ' yet. <a href="#/subject/' + sid + '">See it at every level</a>.</p>') + '</section></div>';
    }
    document.title = L.name + ' · ' + SITE;
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Levels', '#/levels'], [L.name]]) +
      '<header class="page-head"><p class="eyebrow">' + plural(byLS(n).length, 'topic') + '</p><h1>' + L.name + '</h1><p class="lede">' + esc(L.blurb) + '</p>' + otherLv + '</header>' +
      '<section class="section" style="margin-top:12px" aria-labelledby="pickSubj"><h2 id="pickSubj">Pick a subject</h2>' +
        '<p class="sub">' + (n < 3 ? 'Each card shows the share of the exam from the 2027 topic outline, so you can see where the marks are.' : 'Level III has core subjects for everyone and one pathway you choose. Shares come from the 2027 topic outline where one subject maps onto one area.') + '</p>' +
        subjectCards(n, s => '#/level/' + n + '/' + s.id) + '</section>' +
      '<details class="every-topic section"><summary>Or see every ' + L.name + ' topic in one list</summary>' +
      subjects.map(s => '<section class="subject-block"><h3><a href="#/level/' + n + '/' + s.id + '">' + esc(s.name) + '</a><span class="n">' + plural(byLS(n, s.id).length, 'topic') + '</span></h3>' + topicList(byLS(n, s.id)) + '</section>').join('') + '</details></div>';
  }

  function viewSubject(sid) {
    const S = subj(sid);
    if (!S) return notFound();
    document.title = S.name + ' · ' + SITE;
    const total = byLS(null, sid).length;
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Subjects', '#/subjects'], [S.name]]) +
      '<header class="page-head"><p class="eyebrow">' + plural(total, 'topic') + (S.note ? ' · ' + esc(S.note) : '') + '</p><h1>' + esc(S.name) + '</h1>' +
      '<p class="lede">The same ideas get harder at each level. Start at your level, or drop back one to rebuild the basics.</p>' +
      '<nav class="subj-strip" aria-label="Other subjects">' + SUBJECTS.map(s => '<a href="#/subject/' + s.id + '" aria-current="' + (s.id === sid) + '">' + icon(s.id) + esc(s.short) + '</a>').join('') + '</nav></header>' +
      '<div class="cols3 section" style="margin-top:20px">' + [1, 2, 3].map(l => '<section><h3><a href="#/level/' + l + '/' + sid + '" style="text-decoration:none;color:inherit">' + lvlName(l) + '</a></h3>' +
        (byLS(l, sid).length ? topicList(byLS(l, sid)) : '<p class="empty-note">No practice topics listed at this level.</p>') + '</section>').join('') + '</div></div>';
  }

  /* ---------- Settings: study preferences, your data, Ask AI ---------- */
  function viewSettings() {
    document.title = 'Settings · ' + SITE;
    const P = window.Progress, srs = window.SRS;
    const ls = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
    const store = ls('casework-progress-v1') || {}, qb = ls('casework-qbank-v1') || {}, notes = ls('casework-notes-v1') || {};
    const n = o => o ? Object.keys(o).length : 0;
    const plan = P && P.data().plan;
    const keys = ['openrouter', 'anthropic', 'openai'].filter(v => { try { return sessionStorage.getItem('casework-ask-key-' + v) || localStorage.getItem('casework-ask-key-' + v); } catch (e) { return false; } });
    const VN = { openrouter: 'OpenRouter', anthropic: 'Anthropic', openai: 'OpenAI' };
    const perDay = srs && srs.newPerDay ? srs.newPerDay() : 10;
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Settings']]) +
      '<header class="page-head"><h1>Settings</h1><p class="lede">Everything here is saved in this browser only. There is no account.</p></header>' +
      '<div class="set-grid">' +
      '<section class="panel set" aria-labelledby="setStudyH"><h2 id="setStudyH">Study</h2>' +
        '<div class="set-row"><label for="setNew">New flashcards a day</label><select id="setNew">' + [0, 5, 10, 15, 20, 30].map(x => '<option' + (x === perDay ? ' selected' : '') + '>' + x + '</option>').join('') + '</select></div>' +
        '<div class="set-row"><span>Study plan</span><span>' + (plan ? 'Level ' + ROMAN[plan.level] + ' · exam ' + new Date(PL_parse(plan.exam)).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) + ' · ' + plan.hours + ' h a week · <a href="#/plan">Change</a>' : 'Not set up · <a href="#/plan">Set it up</a>') + '</span></div>' +
      '</section>' +
      '<section class="panel set" aria-labelledby="setDataH"><h2 id="setDataH">Your data</h2>' +
        '<ul class="set-list"><li><b>' + (P ? P.lessonTotals().read : 0) + '</b> lesson sections read</li><li><b>' + n(store.qs) + '</b> questions answered</li><li><b>' + n(store.cards) + '</b> flashcards seen</li><li><b>' + n(qb.sessions) + '</b> question bank sessions and <b>' + n(qb.flags) + '</b> flags</li><li><b>' + n(notes) + '</b> topics with notes</li></ul>' +
        '<div class="btn-row"><button type="button" class="btn small" id="setExport">Download everything</button><label class="btn small" for="setImport">Load a file</label><input type="file" id="setImport" accept="application/json,.json" class="sr"></div>' +
        '<p class="small muted">Use the file to move your progress to another device. It never includes Ask AI keys.</p>' +
        '<button type="button" class="btn small danger-btn" id="setWipe">Delete everything in this browser</button>' +
        '<p class="small" id="setMsg" aria-live="polite"></p>' +
      '</section>' +
      '<section class="panel set" aria-labelledby="setAskH"><h2 id="setAskH">Ask AI</h2>' +
        '<p class="small">' + (keys.length ? 'Keys saved in this browser: ' + keys.map(v => VN[v]).join(', ') + '.' : 'No keys saved. The free model needs none.') + '</p>' +
        '<div class="btn-row">' + (keys.length ? '<button type="button" class="btn small" id="setForget">Forget all keys</button>' : '') + '<button type="button" class="btn small" id="setChat">Clear the chat</button></div>' +
      '</section>' +
      '</div><p class="small muted section">How data is stored: <a href="#/privacy">Privacy</a>.</p></div>';
  }
  function PL_parse(s) { const t = new Date(String(s) + 'T00:00:00').getTime(); return isNaN(t) ? Date.now() : t; }
  function wireSettings(root) {
    const P = window.Progress, msg = $('#setMsg', root);
    const sel = $('#setNew', root); if (sel) sel.addEventListener('change', () => { P.setting('newPerDay', +sel.value); msg.textContent = ''; });
    $('#setExport', root).addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(P.exportAll(), null, 1)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'casework-progress-' + P.dayKey(Date.now()) + '.json';
      document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
      msg.textContent = 'Downloaded. On your other device, open Settings and use Load a file.';
    });
    $('#setImport', root).addEventListener('change', e => {
      const f = e.target.files[0]; if (!f) return;
      f.text().then(t => { P.importAll(JSON.parse(t)); msg.textContent = 'Loaded. Reloading…'; setTimeout(() => location.reload(), 400); })
        .catch(err => { msg.textContent = 'That file didn’t load: ' + (err.message || 'unreadable file') + '. Nothing was changed.'; });
    });
    const wipe = $('#setWipe', root);
    wipe.addEventListener('click', () => {
      if (wipe.dataset.confirm !== '1') { wipe.dataset.confirm = '1'; wipe.textContent = 'Tap again to delete everything'; msg.textContent = 'This removes the lesson sections you have read, your answers, cards, plan, quiz sessions, notes and saved keys from this browser. It can’t be undone, so download a copy first if you may want it.'; return; }
      try { Object.keys(localStorage).filter(k => /^casework-/.test(k)).forEach(k => localStorage.removeItem(k)); Object.keys(sessionStorage).filter(k => /^casework-/.test(k)).forEach(k => sessionStorage.removeItem(k)); } catch (e) { /* storage blocked */ }
      msg.textContent = 'Deleted. Reloading…'; setTimeout(() => { location.hash = '#/'; location.reload(); }, 400);
    });
    const fg = $('#setForget', root);
    if (fg) fg.addEventListener('click', () => { ['openrouter', 'anthropic', 'openai'].forEach(v => { try { sessionStorage.removeItem('casework-ask-key-' + v); localStorage.removeItem('casework-ask-key-' + v); } catch (e) { /* nothing */ } }); window.dispatchEvent(new HashChangeEvent('hashchange')); });
    $('#setChat', root).addEventListener('click', () => { try { sessionStorage.removeItem('casework-ask-chat'); } catch (e) { /* nothing */ } if (window.Ask && window.Ask._state) window.Ask._state.msgs = []; msg.textContent = ''; $('#setChat', root).textContent = 'Chat cleared'; });
  }

  /* Levels chooser: nothing is picked for the visitor */
  const EXAM_SHAPE = {
    1: '180 multiple-choice questions in two sessions of 2 h 15 min.',
    2: 'Item sets: a case followed by four questions, 88 questions over two sessions.',
    3: 'Item sets and constructed-response (written) answers over two sessions.'
  };
  function viewLevels() {
    const cardsAt = n => CARDS.filter(c => c.level === n).length;
    document.title = 'Levels · ' + SITE;
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Levels']]) +
      '<header class="page-head"><h1>Choose a level</h1><p class="lede">Each level tests the same subjects in a different way. Pick the one you are studying for. You can switch at any time, and nothing is saved until you answer something.</p></header>' +
      '<div class="levels-choose section" style="margin-top:16px">' + LEVELS.map(L => {
        const subs = SUBJECTS.filter(s => byLS(L.n, s.id).length);
        const qs = QUESTIONS.filter(q => { const t = topic(q.topic); return t && t.level === L.n; }).length;
        return '<div class="stack"><section class="panel level-choice" aria-labelledby="lvH' + L.n + '">' +
          '<h2 id="lvH' + L.n + '"><a href="#/level/' + L.n + '">' + L.name + ' <span class="arrow-go" aria-hidden="true">→</span></a></h2>' +
          '<p>' + esc(L.blurb) + '</p>' +
          '<p class="small muted">The exam: ' + esc(EXAM_SHAPE[L.n]) + '</p>' +
          '<p class="meta small"><span>' + plural(byLS(L.n).length, 'topic') + '</span> · <span>' + plural(qs, 'practice question') + '</span> · <span>' + plural(cardsAt(L.n), 'flashcard') + '</span></p>' +
          '<div class="chips" aria-label="Subjects at ' + L.name + '">' + subs.map(sx => '<a class="chip" href="#/level/' + L.n + '/' + sx.id + '">' + esc(sx.short) + '</a>').join('') + '</div>' +
          '<a class="btn small" href="#/level/' + L.n + '">Open ' + L.name + '</a>' +
        '</section></div>';
      }).join('') + '</div>' +
      '<p class="small muted section">Not sure yet? Browse by <a href="#/subjects">subject</a> to see each one across all three levels, or <a href="#/search">search</a> for a topic.</p></div>';
  }

  function viewSubjects() {
    document.title = 'Subjects · ' + SITE;
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Subjects']]) +
      '<header class="page-head"><h1>Subjects</h1><p class="lede">Every topic is tagged with its subject and level. Pick a subject to see it across Levels I, II and III.</p></header>' +
      '<div class="section" style="margin-top:4px">' + subjectCards(null, s => '#/subject/' + s.id) + '</div></div>';
  }

  /* Topic page */
  /* ---------- links between practice pages and the full lessons ---------- */
  /* chapters taught in full that cover a topic, in curriculum order */
  function lessonsFor(t) {
    const IX = window.LESSON_INDEX || {};
    return (window.READINGS || []).filter(r => IX[r.id] && ((r.page === 'own' && r.id === t.id) || (r.covers || []).includes(t.id)));
  }
  /* After a miss: the chapter that teaches it. A topic can span chapters, so pick the one whose title and headings
     share the most words with the question. */
  function lessonLink(id, text) {
    const t = topic(id), list = t ? lessonsFor(t) : []; if (!list.length) return '';
    const W = s => new Set((String(s || '').toLowerCase().match(/[a-z]{4,}/g) || []));
    const q = W(text), fit = r => { const w = W(r.title + ' ' + window.LESSON_INDEX[r.id].sections.map(s => s[1]).join(' ')); let n = 0; q.forEach(x => { if (w.has(x)) n++; }); return n / Math.sqrt(w.size); };
    const r = list.length > 1 && q.size ? list.slice().sort((a, b) => fit(b) - fit(a))[0] : list[0];
    return '<a href="#/lesson/' + r.id + '">Read the lesson: ' + esc(r.title) + '</a>';
  }
  /* the next chapter at the same level that is taught in full */
  function nextChapterAfter(r) {
    const IX = window.LESSON_INDEX || {}, R = window.READINGS || [], i = R.findIndex(x => x.id === r.id);
    return R.slice(i + 1).find(x => x.level === r.level && IX[x.id]) || null;
  }
  const httpsOk = u => /^https:\/\//.test(u || '');
  /* one small Watch button: the first video, nothing else */
  function watchPill(id, what) {
    const R = (window.RESOURCES || {})[id], v = R && (R.videos || []).find(x => x && httpsOk(x.url));
    return v ? '<a class="watch-pill" href="' + esc(v.url) + '" target="_blank" rel="noopener" aria-label="Watch a video on ' + esc(what || 'this topic') + ', opens YouTube"><svg viewBox="0 0 12 14" aria-hidden="true"><path d="M0 0L12 7L0 14Z"/></svg>Watch</a>' : '';
  }
  /* everything else to watch or read, folded into one quiet line */
  function moreToWatch(id) {
    const R = (window.RESOURCES || {})[id]; if (!R) return '';
    const items = [].concat(R.videos || [], R.articles || []).filter(x => x && httpsOk(x.url));
    if (!items.length) return '';
    return '<details class="more-links"><summary>More to watch and read</summary><ul>' + items.map(x => '<li><a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.title || 'Link') + '<span class="sr-only"> (opens in a new tab)</span></a></li>').join('') + '</ul></details>';
  }
  /* where a returning reader left off in the lessons */
  function carryOn() {
    const LP = window.LessonProgress, IX = window.LESSON_INDEX || {};
    const last = LP && LP.last && LP.last(); if (!last || !IX[last.id]) return null;
    const r = (window.READINGS || []).find(x => x.id === last.id); if (!r) return null;
    const secs = IX[last.id].sections, i = secs.findIndex(s => s[0] === last.sid);
    const read = LP.read(r.id), un = secs.map((s, k) => k).filter(k => !read[secs[k][0]]);
    if (un.length) {
      const k = un.find(x => x > i); const n = k === undefined ? un[0] : k;     /* the next unread section, or one skipped earlier */
      return { href: '#/lesson/' + r.id + '?s=' + secs[n][0], text: r.title, sub: 'Section ' + (n + 1) + ' of ' + secs.length, btn: 'Carry on reading' };
    }
    /* chapter read: its practice next, then the next chapter */
    const P = window.Progress, hs = window.ReadingHomes ? window.ReadingHomes(r) : [], at = Math.max(...secs.map(s => +read[s[0]] || 0));
    if (P && hs.length && hs.every(h => P.topicStats(h.id).pLast < at)) return { href: '#/practice/' + r.level + '/' + r.area + '/' + r.id, text: r.title, sub: 'Chapter read. Practise it next', btn: 'Practise it' };
    const nx = nextChapterAfter(r);
    return nx ? { href: '#/lesson/' + nx.id, text: nx.title, sub: 'Next chapter', btn: 'Start the next chapter' } : { href: '#/learn/' + r.level, text: r.title, sub: 'Chapter finished', btn: 'Pick a chapter' };
  }

  function viewTopic(id) {
    const t = topic(id);
    if (!t) return notFound();
    const S = subj(t.subject), C = CONTENT[id] || {};
    document.title = t.title + ' · ' + lvlName(t.level) + ' · ' + SITE;
    const siblings = byLS(null, t.subject).filter(x => x.level !== t.level);
    const cards = CARDS.filter(c => c.topic === id);
    /* a topic whose chapter is taught in full: this page is the practice; the lesson is linked, not repeated as a step */
    const taught = C.titles && C.titles.explain === 'Read the full lesson first' ? lessonsFor(t) : [];
    const path = taught.length ? t.path.filter(f => f !== 'explain') : t.path;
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
      '<section class="panel tp-progress" id="tpProg" aria-labelledby="tpProgH"></section>' +
      (cards.length ? '<a class="btn blue" href="#/flashcards?topic=' + id + '">Flashcards for this topic (' + cards.length + ')</a>' : '') +
      '<button type="button" class="btn ask-topic" data-ask-topic="' + id + '">Ask AI about this topic</button>' +
      '<details class="panel tp-notes"' + (topicNote(id) ? ' open' : '') + '><summary>My notes <span class="small muted" id="tpNoteState">' + (topicNote(id) ? 'saved' : '') + '</span></summary>' +
        '<label class="sr-only" for="tpNotes">My notes on ' + esc(t.title) + '</label><textarea id="tpNotes" rows="5" maxlength="4000" placeholder="Your own summary, a formula you keep forgetting, a question to ask…">' + esc(topicNote(id)) + '</textarea>' +
        '<p class="small muted" style="margin:6px 0 0">Saved in this browser as you type. Only you can see it.</p></details>' +
      (t.lab ? '<a class="lab-link" href="' + LAB + '" target="_blank" rel="noopener"><span aria-hidden="true">↗</span><span><b>Go deeper in the Duration &amp; Derivatives Lab</b><span class="small muted">Free fixed income and derivatives tools, in a new tab</span></span></a>' : '') +
      (siblings.length ? '<div class="panel"><p class="eyebrow" style="margin:0 0 6px">' + esc(S.short) + ' at other levels</p><ul class="topic-list" style="gap:4px">' + siblings.map(x => '<li><a href="#/topic/' + x.id + '" style="font-size:14px">' + lvlName(x.level) + ': ' + esc(x.title) + '</a></li>').join('') + '</ul></div>' : '') +
      '</aside>';
    return '<div class="wrap">' + crumbs([['Home', '#/'], [lvlName(t.level), '#/level/' + t.level], [S.short, '#/level/' + t.level + '/' + t.subject], [t.title]]) +
      '<header class="topic-head"><div class="chips"><a class="chip blue" href="#/level/' + t.level + '" style="text-decoration:none">' + lvlName(t.level) + '</a><a class="chip" href="#/subject/' + t.subject + '" style="text-decoration:none">' + esc(S.name) + '</a>' +
      (t.pathway ? '<span class="chip">' + esc(t.pathway) + '</span>' : '') + (t.added ? '<span class="chip plain">' + (t.added === 'hard' ? 'Added for 2027: a reported-hard area' : 'Added for 2027: suits hands-on practice') + '</span>' : '') + '</div>' +
      (taught.length ? '<div class="tp-title"><h1>' + esc(t.title) + '</h1>' + watchPill(id, t.title) + '</div>' +
        '<p class="tp-taught">Practice for ' + taught.map(r => '<a href="#/lesson/' + r.id + '">Chapter ' + r.n + ': ' + esc(r.title) + '</a>').join(' and ') + '. New to it? Read the chapter first.</p>'
        : '<h1>' + esc(t.title) + '</h1>') +
      '<p class="why"><b>Why it’s hard:</b> ' + esc(t.struggle) + '</p>' +
      (t.built ? '<nav class="path-inline mobile-path" aria-label="Your path for this topic">' + path.map((f, i) => (i ? '<span class="arrow" aria-hidden="true">→</span>' : '') + '<a class="chip blue" href="#/topic/' + id + '/' + f + '">' + (i + 1) + '. ' + esc(fmtName(f, t.level)) + '</a>').join('') + '</nav>' : '') + '</header>' +
      '<div class="topic-grid"><div class="topic-main">' + body + (taught.length ? moreToWatch(id) + chapterNext(taught) : prevNext(t)) + '</div>' + aside + '</div></div>';
  }
  /* after practising a chapter: on to the next chapter, or back to the one just practised */
  function chapterNext(taught) {
    const last = taught[taught.length - 1], nx = nextChapterAfter(last);
    return '<nav class="tp-pns" aria-label="Where to go next">' +
      '<a class="tp-pn prev" href="#/lesson/' + last.id + '"><span class="small muted">← Back to the chapter</span><span class="t">' + esc(last.title) + '</span></a>' +
      (nx ? '<a class="tp-pn next" href="#/lesson/' + nx.id + '"><span class="small muted">Next chapter →</span><span class="t">' + esc(nx.title) + (nx.area !== last.area ? ' <span class="small muted">(' + esc(nx.areaName) + ')</span>' : '') + '</span></a>' : '<span></span>') + '</nav>';
  }
  /* the topics either side of this one at the same level, in the site's order */
  function prevNext(t) {
    const list = byLS(t.level), i = list.findIndex(x => x.id === t.id);
    const p = list[i - 1], n = list[i + 1];
    if (!p && !n) return '';
    const a = (x, dir) => x ? '<a class="tp-pn ' + dir + '" href="#/topic/' + x.id + '"><span class="small muted">' + (dir === 'prev' ? '← Previous' : 'Next →') + ' in ' + lvlName(t.level) + '</span><span class="t">' + esc(x.title) + '</span></a>' : '<span></span>';
    return '<nav class="tp-pns" aria-label="Other ' + lvlName(t.level) + ' topics">' + a(p, 'prev') + a(n, 'next') + '</nav>';
  }
  /* personal notes, one per topic, kept in this browser */
  const NOTES_KEY = 'casework-notes-v1';
  function notesAll() { try { return JSON.parse(localStorage.getItem(NOTES_KEY) || '{}') || {}; } catch (e) { return {}; } }
  function topicNote(id) { return notesAll()[id] || ''; }
  function saveNote(id, text) {
    const all = notesAll();
    if (text.trim()) all[id] = text; else delete all[id];
    try { localStorage.setItem(NOTES_KEY, JSON.stringify(all)); return true; } catch (e) { return false; }
  }
  /* "Your progress on this topic": what the visitor has done here, and where to go next */
  function topicProgressHtml(id) {
    const P = window.Progress; if (!P) return '';
    const st = P.topicStats(id), t = topic(id);
    const label = P.STATUS[st.status], tone = { 'not-started': 'plain', started: 'blue', 'needs-work': 'bad', solid: 'ready' }[st.status];
    const bank = window.QB && window.QB.built ? new Set(window.QB.build().questions.filter(q => q.topic === id).map(window.QB.sameKey)).size : null;
    const lines = [];
    if (st.lTotal) lines.push(st.lRead + ' of ' + st.lTotal + ' lesson sections read');
    if (st.qTotal) lines.push(st.qAnswered + ' of ' + st.qTotal + ' page questions answered' + (st.answers && !st.bAnswered ? ' · ' + Math.round(st.acc * 100) + '% right' : ''));
    if (st.bAnswered) lines.push(st.bAnswered + ' answered in the question bank · ' + Math.round(st.acc * 100) + '% right overall');
    if (st.cTotal) lines.push(st.cKnown + ' of ' + st.cTotal + ' flashcards known');
    if (st.weak) lines.push('<a href="#/review?level=' + t.level + '&subject=' + t.subject + '">' + plural(st.weak, 'item') + ' on your review list</a>');
    if (st.pLast) lines.push('Last practised ' + new Date(st.pLast).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }));
    return '<div class="tp-ph"><h2 id="tpProgH">Your progress</h2><span class="chip ' + tone + '">' + esc(label) + '</span></div>' +
      (lines.length ? '<ul class="tp-lines">' + lines.map(l => '<li>' + l + '</li>').join('') + '</ul>' : '<p class="small muted" style="margin:6px 0 0">Nothing yet. Work through the path, then the questions; your progress shows here.</p>') +
      '<div class="tp-acts"><a class="btn small" href="#/qbank?topic=' + id + '" id="tpBank">Practise in the question bank' + (bank ? ' (' + bank.toLocaleString() + ')' : '') + '</a>' +
      '<button type="button" class="btn small" id="tpDone" aria-pressed="' + !!st.done + '">' + (st.done ? '✓ Marked as done' : 'Mark as done') + '</button></div>';
  }
  function wireTopicExtras(root, id) {
    const box = $('#tpProg', root);
    const draw = () => {
      if (!box) return;
      box.innerHTML = topicProgressHtml(id);
      const d = $('#tpDone', box);
      if (d) d.addEventListener('click', () => { const on = d.getAttribute('aria-pressed') !== 'true'; window.Progress.setDone(id, on); if (!on) { const pl = window.Progress.data().plan; if (pl) { pl.untick = pl.untick || {}; pl.untick[id] = Date.now(); window.Progress.save(); } } draw(); });
    };
    draw();
    /* the bank count needs the question bank built; do it when the browser is idle */
    if (window.QB && !window.QB.built) (window.requestIdleCallback || (f => setTimeout(f, 300)))(() => window.QB.loadBank().then(() => { try { window.QB.build(); window.QB.built = true; } catch (e) { /* bank not available */ } if (document.contains(box)) draw(); }));
    const score = () => {
      $$('[data-score]', root).forEach(el => {
        const qs = $$('.q', el.parentElement), done = qs.filter(q => $('.opt[disabled]', q)), right = done.filter(q => $('.opt.right:not(.wrong)', q) && !$('.opt.wrong', q));
        el.textContent = done.length ? 'This visit: ' + done.length + ' of ' + qs.length + ' answered, ' + right.length + ' right.' : '';
      });
    };
    root.addEventListener('casework:answered', () => { draw(); score(); });
    const ta = $('#tpNotes', root), state = $('#tpNoteState', root);
    let tm;
    if (ta) ta.addEventListener('input', () => { clearTimeout(tm); state.textContent = 'saving…'; tm = setTimeout(() => { state.textContent = saveNote(id, ta.value) ? (ta.value.trim() ? 'saved' : '') : 'couldn’t save: storage is blocked'; }, 400); });
  }

  /* ---------- Practice (exam-style questions) ---------- */
  function renderPractice(id, vignette) {
    const qs = QUESTIONS.filter(q => q.topic === id);
    if (!qs.length) return '<p class="planned">Questions for this topic are being written.</p>';
    return (vignette ? '<div class="vignette">' + vignette + '</div>' : '<p class="muted small">Commit to an answer before you look. Misses go to your review list.</p>') +
      '<p class="pr-score small" data-score aria-live="polite"></p>' +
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
            '<p class="small muted" style="margin-top:8px">Added to your <a href="#/review">review list</a>. It stays there until you get it right twice in a row.' + (rd => rd ? ' ' + rd + '.' : '')(lessonLink(q.topic, q.stem + ' ' + q.explain)) + '</p>' +
            '<button type="button" class="btn small ask-why" data-ask-why="topic" data-qid="' + q.id + '" data-pick="' + btn.dataset.k + '">Ask AI to explain my mistake</button>';
        refreshReviewBadge();
        box.dispatchEvent(new CustomEvent('casework:answered', { bubbles: true, detail: { id: q.id, correct: !!o.correct } }));
      }));
    });
  }

  /* ---------- Flashcards ---------- */
  const fc = { deck: [], i: 0, got: 0, miss: 0, missed: [], shuffle: true, reverse: false, filters: { level: '', subject: '', topic: '', mode: 'all' } };
  /* Flashcards opens on a choice of decks, not on card 1 of 200: due today, still weak, a level, or a subject */
  function cardKnown(c) {
    if (window.SRS) return window.SRS.state(c.id).box >= 2;
    const e = window.Store.get('cards', c.id); return !!e && e.streak >= 2;
  }
  function viewFcPicker() {
    document.title = 'Flashcards · ' + SITE;
    const due = window.SRS ? window.SRS.queue(CARDS).list.length : 0;
    const weak = CARDS.filter(c => window.Store.isWeak(window.Store.get('cards', c.id))).length;
    const seen = CARDS.filter(c => window.Store.get('cards', c.id)).length;
    const deck = (href, title, n, note, tone) => '<div class="stack"><a class="fc-deck' + (tone ? ' ' + tone : '') + '" href="' + href + '"' + (n === 0 ? ' aria-disabled="true"' : '') + '><span class="n">' + n.toLocaleString() + '</span><span class="t">' + esc(title) + '</span><span class="small muted">' + esc(note) + '</span></a></div>';
    const bar = list => { const k = list.filter(cardKnown).length; return '<span class="pbar" aria-hidden="true"><i style="width:' + (list.length ? Math.round(k / list.length * 100) : 0) + '%"></i></span><span class="small muted">' + k + ' of ' + list.length + ' known</span>'; };
    const subs = SUBJECTS.filter(sb => CARDS.some(c => c.subject === sb.id));
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Flashcards']]) +
      '<header class="page-head"><h1>Flashcards</h1><p class="lede">' + CARDS.length + ' original cards. Pick a deck: say your answer before you flip, then mark it honestly.</p></header>' +
      '<section aria-labelledby="fcStartH"><h2 id="fcStartH" class="h3">Study now</h2><div class="fc-decks">' +
        (window.SRS ? deck('#/flashcards?mode=due', 'Due today', due, due ? (window.Progress && window.Progress.studyLevel() ? 'Spaced repetition picks these, with new Level ' + ROMAN[window.Progress.studyLevel()] + ' cards' : 'Spaced repetition picks these, new cards included') : 'Nothing due. New cards come tomorrow', due ? 'hl' : '') : '') +
        deck('#/flashcards?mode=weak', 'Still weak', weak, weak ? 'Missed and not yet right twice in a row' : 'Cards you miss land here') +
        deck('#/flashcards?mode=all', 'Every card, shuffled', CARDS.length, seen ? seen + ' seen so far' : 'A mixed run across all levels') +
      '</div></section>' +
      '<section class="section" aria-labelledby="fcLvH"><h2 id="fcLvH" class="h3">By level</h2><div class="fc-levels">' +
        LEVELS.map(L => { const list = CARDS.filter(c => c.level === L.n); return '<div class="stack"><a class="fc-lv" href="#/flashcards?level=' + L.n + '"><span class="t">' + esc(L.name) + '</span><span class="small muted">' + plural(list.length, 'card') + '</span>' + bar(list) + '</a></div>'; }).join('') +
      '</div></section>' +
      '<section class="section" aria-labelledby="fcSubH"><h2 id="fcSubH" class="h3">By subject</h2><div class="subj-cards">' +
        subs.map(sb => { const list = CARDS.filter(c => c.subject === sb.id); return '<div class="stack"><a class="subj-card" href="#/flashcards?subject=' + sb.id + '"><span class="ic">' + icon(sb.id) + '</span><span class="nm">' + esc(sb.name) + '</span><span class="meta"><span>' + plural(list.length, 'card') + '</span><span>' + [1, 2, 3].filter(l => list.some(c => c.level === l)).map(l => ROMAN[l]).join(' · ') + '</span></span>' + bar(list) + '</a></div>'; }).join('') +
      '</div></section>' +
      (seen ? '<p class="section"><a href="#/flashcards?mode=missed">Every card you’ve missed, with the log</a></p>' : '') +
      '<p class="small muted section">Topic decks are on each topic page. Keys while studying: Space flips, K knew it, M missed it.</p></div>';
  }

  function viewFlashcards(params) {
    document.title = 'Flashcards · ' + SITE;
    const f = fc.filters;
    f.level = params.level || ''; f.subject = params.subject || ''; f.topic = params.topic || ''; f.mode = params.mode || 'all';
    if (f.topic && topic(f.topic)) { f.level = String(topic(f.topic).level); f.subject = topic(f.topic).subject; }
    const opt = (v, l, cur) => '<option value="' + esc(v) + '"' + (String(cur) === String(v) ? ' selected' : '') + '>' + esc(l) + '</option>';
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Flashcards']]) +
      '<header class="page-head"><h1>Flashcards</h1><p class="lede"><a href="#/flashcards">← All decks</a> · Say your answer before you flip, then mark it honestly. A card stays weak until you get it right twice in a row.</p></header>' +
      '<div class="fc-bar" role="group" aria-label="Choose cards">' +
        '<div class="field"><label for="fcLevel">Level</label><select id="fcLevel">' + opt('', 'All levels', f.level) + LEVELS.map(L => opt(L.n, L.name, f.level)).join('') + '</select></div>' +
        '<div class="field"><label for="fcSubject">Subject</label><select id="fcSubject"></select></div>' +
        '<div class="field"><label for="fcTopic">Topic</label><select id="fcTopic"></select></div>' +
        '<div class="field"><label for="fcMode">Cards</label><select id="fcMode">' + opt('all', 'All cards', f.mode) + (window.SRS ? opt('due', 'Due today', f.mode) : '') + opt('weak', 'Still weak', f.mode) + opt('missed', 'Ever missed', f.mode) + '</select></div>' +
      '</div>' +
      '<div class="fc-toggles" style="margin-bottom:16px"><button class="btn small" id="fcShuf" aria-pressed="' + fc.shuffle + '">Shuffle</button><button class="btn small" id="fcRev" aria-pressed="' + fc.reverse + '">Answer first</button><button class="btn small" id="fcRestart">Restart</button></div>' +
      '<div class="fc-meta"><span id="fcPos"></span><span id="fcScore"></span></div><div class="prog"><i id="fcBar"></i></div>' +
      '<div class="stage stack fc-stack" id="fcStage"><div class="fcard" id="fcCard" role="group" aria-label="Flashcard">' +
        '<div class="face front"><div class="top"><span id="fcFrontLbl"></span><span id="fcFrontTag"></span></div><div class="txt" id="fcFront"></div></div>' +
        '<div class="face back" aria-hidden="true"><div class="top"><span id="fcBackLbl"></span><span id="fcBackTag"></span></div><div class="txt" id="fcBack"></div></div>' +
        '<span class="sr" id="fcSay" aria-live="polite"></span>' +
      '</div></div>' +
      '<div class="panel done-box" id="fcDone" hidden><h2>Deck finished</h2><p class="fc-pct" id="fcPct" hidden></p><p id="fcDoneTxt"></p><div class="btn-row" style="justify-content:center"><button class="btn primary" id="fcRound">Go over the ones I missed</button><button class="btn" id="fcAgain">Go again</button><button class="btn" id="fcWeak">Drill the weak cards</button><a class="btn" href="#/flashcards">Choose another deck</a></div></div>' +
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
      fc.deck = list; fc.i = 0; fc.got = 0; fc.miss = 0; fc.missed = []; show();
    };
    const syncUrl = () => {
      const p = []; ['level', 'subject', 'topic', 'mode'].forEach(k => { if (f[k] && !(k === 'mode' && f[k] === 'all')) p.push(k + '=' + encodeURIComponent(f[k])); });
      if (!p.length) p.push('mode=all');
      try { history.replaceState(null, '', '#/flashcards' + '?' + p.join('&')); } catch (e) { /* sandboxed preview */ }
    };
    const score = () => {
      const all = Object.values(window.Store.all('cards')).filter(e => e.misses > 0);
      $('#fcScore').textContent = 'This round: knew ' + fc.got + ', missed ' + fc.miss + ' · ' + all.filter(window.Store.isWeak).length + ' weak cards in total';
    };
    function show() {
      const end = fc.i >= fc.deck.length;
      $('#fcStage').hidden = end; $('#fcAns').hidden = end; $('#fcDone').hidden = !end;
      const card = $('#fcCard');
      if (card.classList.contains('flip')) { card.classList.add('instant'); card.classList.remove('flip'); void card.offsetWidth; card.classList.remove('instant'); }
      card.classList.remove('enter'); void card.offsetWidth; card.classList.add('enter');
      $('#fcSay').textContent = ''; $('.face.front', card).setAttribute('aria-hidden', 'false'); $('.face.back', card).setAttribute('aria-hidden', 'true');
      $('#fcBar').style.width = (fc.deck.length ? Math.min(fc.i, fc.deck.length) / fc.deck.length * 100 : 0) + '%';
      score();
      if (!fc.deck.length) {
        $('#fcPos').textContent = 'No cards match';
        $('#fcDoneTxt').textContent = f.mode === 'due' ? 'Nothing due today for these filters. Cards come back here when they are due.' : f.mode === 'all' ? 'No cards match these filters yet.' : 'Nothing here yet. Cards you mark “Missed it” appear in this list.';
        return;
      }
      const pct = $('#fcPct'), rb = $('#fcRound');
      pct.hidden = !end || !(fc.got + fc.miss); rb.hidden = !end || !fc.missed.length;
      if (end) { const tot = fc.got + fc.miss; if (tot) pct.textContent = Math.round(fc.got / tot * 100) + '% known this round'; rb.textContent = 'Go over the ' + plural(fc.missed.length, 'card') + ' I missed'; }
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
    const faces = () => {
      const c = $('#fcCard'), on = c.classList.contains('flip');
      $('#fcSay').textContent = on ? 'Answer: ' + $('#fcBack').textContent : '';
      $('.face.front', c).setAttribute('aria-hidden', String(on)); $('.face.back', c).setAttribute('aria-hidden', String(!on));
    };
    const flip = () => { if (fc.i < fc.deck.length) { $('#fcCard').classList.toggle('flip'); faces(); } };
    const mark = right => {
      if (fc.i >= fc.deck.length) return;
      window.Store.record('cards', fc.deck[fc.i].id, right);
      if (right) fc.got++; else { fc.miss++; if (!fc.missed.includes(fc.deck[fc.i])) fc.missed.push(fc.deck[fc.i]); }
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
    $('#fcRound').addEventListener('click', () => { const again = fc.missed.slice(); fc.deck = again; fc.i = 0; fc.got = 0; fc.miss = 0; fc.missed = []; show(); });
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
  /* Review: one place for everything to go back over. It opens on everything, with no level, subject or
     kind picked; the visitor narrows it with the filters, which live in the address so Back works. */
  function viewReview(params) {
    document.title = 'Review · ' + SITE;
    params = params || {};
    const f = { level: [1, 2, 3].includes(+params.level) ? +params.level : 0, subject: subj(params.subject) ? params.subject : '',
      what: ['topic', 'bank', 'cards'].includes(params.what) ? params.what : '', why: MISTAKES[params.why] ? params.why : '', n: ['5', '10'].includes(params.n) ? +params.n : 0 };
    const qdb = window.Store.all('qs'), cdb = window.Store.all('cards'), weak = id => window.Store.isWeak(qdb[id]);
    const inScope = (lv, sid) => (!f.level || lv === f.level) && (!f.subject || sid === f.subject);
    const hasTag = id => !f.why || ((qdb[id] && qdb[id].tags) || {})[f.why] > 0;
    /* topic-page questions */
    const topicQ = QUESTIONS.filter(q => { const t = topic(q.topic); return t && weak(q.id) && inScope(t.level, t.subject) && hasTag(q.id); });
    /* question-bank questions (resolved through the pool when it is loaded) */
    const QBk = window.QB && window.QB.q ? window.QB : null;
    const bankQ = QBk ? Object.keys(qdb).filter(id => /^(g-|gs-|h-|hs-)/.test(id) && weak(id)).map(id => QBk.q(id)).filter(q => q && inScope(q.level, q.subject) && hasTag(q.id)) : [];
    /* flashcards */
    const cardsIn = CARDS.filter(c => inScope(c.level, c.subject));
    const weakC = cardsIn.filter(c => window.Store.isWeak(cdb[c.id]));
    const dueC = window.SRS ? window.SRS.queue(cardsIn, Date.now(), { newLimit: 0 }).list : [];
    let flagged = 0;
    if (window.QBank && window.QBank._load && QBk) { const fl = window.QBank._load().flags || {}; flagged = Object.keys(fl).filter(id => fl[id]).map(id => QBk.q(id) || (QBk.set && QBk.set(id))).filter(x => x && inScope(x.level, x.subject)).length; }
    const show = k => !f.what || f.what === k;
    /* mistake tags across everything in scope (before the mistake filter) */
    const tagCount = {};
    Object.keys(qdb).forEach(id => {
      const q = QUESTIONS.find(x => x.id === id), t = q && topic(q.topic), bq = !q && QBk && /^(g-|gs-|h-|hs-)/.test(id) ? QBk.q(id) : null;
      const lv = t ? t.level : bq ? bq.level : null, sid = t ? t.subject : bq ? bq.subject : null;
      if (!lv || !inScope(lv, sid)) return;
      Object.keys(qdb[id].tags || {}).forEach(k => { tagCount[k] = (tagCount[k] || 0) + qdb[id].tags[k]; });
    });
    const totalTags = Object.values(tagCount).reduce((x, y) => x + y, 0);
    /* by topic */
    const byT = {};
    const bump = (tid, k) => { if (!tid) return; byT[tid] = byT[tid] || { q: 0, b: 0, c: 0 }; byT[tid][k]++; };
    if (show('topic')) topicQ.forEach(q => bump(q.topic, 'q'));
    if (show('bank')) bankQ.forEach(q => bump(q.topic, 'b'));
    if (show('cards')) weakC.forEach(c => bump(c.topic, 'c'));
    const topicRows = Object.keys(byT).filter(topic).sort((x, y) => (byT[y].q + byT[y].b + byT[y].c) - (byT[x].q + byT[x].b + byT[x].c));
    /* links that keep the current filters */
    const href = ch => { const o = Object.assign({ level: f.level || '', subject: f.subject, what: f.what, why: f.why, n: f.n || '' }, ch); const qs = Object.keys(o).filter(k => o[k]).map(k => k + '=' + encodeURIComponent(o[k])).join('&'); return '#/review' + (qs ? '?' + qs : ''); };
    const chip = (label, ch, on) => '<a class="chip' + (on ? ' on' : '') + '" href="' + href(ch) + '"' + (on ? ' aria-current="true"' : '') + '>' + label + '</a>';
    const lvQ = (f.level ? '&level=' + f.level : '') + (f.subject ? '&subject=' + f.subject : '');
    const anyFilter = f.level || f.subject || f.what || f.why;
    const tile = (n, label, sub) => '<div class="rv-tile"><b>' + n + '</b><span>' + label + '</span>' + (sub ? '<small>' + sub + '</small>' : '') + '</div>';
    const subjectsHere = SUBJECTS.filter(sx => TOPICS.some(t => t.subject === sx.id && (!f.level || t.level === f.level)));
    const shownQ = f.n ? topicQ.slice(0, f.n) : topicQ;
    const bankLevels = [1, 2, 3].filter(l => bankQ.some(q => q.level === l));
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Review']]) +
      '<header class="page-head"><h1>Review</h1><p class="lede">Everything you have missed, due or flagged, in one place. It shows all levels and subjects until you narrow it. An item leaves once you get it right twice in a row. Saved in this browser only.</p></header>' +
      '<div class="rv-tiles">' +
        tile(topicQ.length + bankQ.length, 'questions to retry', topicQ.length + ' on topic pages · ' + bankQ.length + ' from the question bank') +
        tile(weakC.length, 'weak flashcards', 'marked “Missed it”, not yet right twice') +
        tile(dueC.length, 'flashcards due today', window.SRS ? 'from spaced repetition' : '') +
        tile(flagged, 'flagged in the question bank', 'questions you marked to come back to') +
      '</div>' +
      '<section class="panel rv-filters" aria-label="Narrow the review">' +
        '<div class="rv-row"><span class="rv-lbl">Level</span><div class="pf-chipset">' + chip('All levels', { level: '', subject: '' }, !f.level) + [1, 2, 3].map(l => chip('Level ' + ROMAN[l], { level: l, subject: f.subject && TOPICS.some(t => t.level === l && t.subject === f.subject) ? f.subject : '' }, f.level === l)).join('') + '</div></div>' +
        '<div class="rv-row"><span class="rv-lbl">Subject</span><div class="pf-chipset rv-subj">' + chip('All subjects', { subject: '' }, !f.subject) + subjectsHere.map(sx => chip(icon(sx.id) + esc(sx.short), { subject: sx.id }, f.subject === sx.id)).join('') + '</div></div>' +
        '<div class="rv-row"><span class="rv-lbl">Show</span><div class="pf-chipset">' + chip('Everything', { what: '' }, !f.what) + chip('Topic questions', { what: 'topic' }, f.what === 'topic') + chip('Question bank', { what: 'bank' }, f.what === 'bank') + chip('Flashcards', { what: 'cards' }, f.what === 'cards') + '</div></div>' +
        (f.what !== 'cards' ? '<div class="rv-row"><span class="rv-lbl">Mistake</span><div class="pf-chipset">' + chip('Any', { why: '' }, !f.why) + Object.keys(MISTAKES).map(k => chip(esc(MISTAKES[k]) + (tagCount[k] ? ' <b>' + tagCount[k] + '</b>' : ''), { why: k }, f.why === k)).join('') + '</div></div>' : '') +
        (anyFilter ? '<p class="small" style="margin:8px 0 0"><a href="#/review">Clear all filters</a></p>' : '') +
      '</section>' +
      (topicRows.length ? '<section class="section"><h2>By topic</h2><p class="sub">Where your misses sit, most first. Read the lesson again, or practise it.</p><ul class="rv-topics">' + topicRows.slice(0, 12).map(id => { const t = topic(id), r = byT[id];
        return '<li><div><a href="#/topic/' + id + '">' + esc(t.title) + '</a><span class="small muted"> ' + lvlName(t.level) + ' · ' + [r.q ? plural(r.q, 'topic question') : '', r.b ? plural(r.b, 'bank question') : '', r.c ? plural(r.c, 'weak card') : ''].filter(Boolean).join(' · ') + '</span></div>' +
          '<div class="btn-row">' + (r.b && QBk ? '<a class="btn small" href="#/qbank?topic=' + id + '&status=missed">Retry bank misses</a>' : '') + (r.c ? '<a class="btn small" href="#/flashcards?topic=' + id + '&mode=weak">Drill cards</a>' : '') + (lessonsFor(t).length ? '<a class="btn small" href="#/lesson/' + lessonsFor(t)[0].id + '">Read the lesson</a>' : '') + '<a class="btn small" href="#/topic/' + id + '">Practise it</a></div></li>'; }).join('') +
        (topicRows.length > 12 ? '<li class="small muted">And ' + plural(topicRows.length - 12, 'more topic') + '. Narrow by level or subject to see them.</li>' : '') + '</ul></section>' : '') +
      (show('cards') ? '<section class="section"><h2>Flashcards</h2><div class="btn-row">' +
        '<a class="btn' + (dueC.length ? ' primary' : '') + '" href="#/flashcards?mode=due' + lvQ + '">' + (dueC.length ? 'Review ' + plural(dueC.length, 'due card') : 'No cards due') + '</a>' +
        '<a class="btn' + (weakC.length ? ' primary' : '') + '" href="#/flashcards?mode=weak' + lvQ + '">' + (weakC.length ? 'Drill ' + plural(weakC.length, 'weak card') : 'No weak cards') + '</a>' +
        '<a class="btn" href="#/flashcards?mode=missed' + lvQ + '">Every card you ever missed</a></div></section>' : '') +
      (show('bank') && QBk ? '<section class="section"><h2>From the question bank</h2>' + (bankQ.length
        ? '<p class="sub">' + plural(bankQ.length, 'question') + ' missed in quizzes and mocks' + (f.why ? ' with this mistake' : '') + '. They open as a quiz, one level at a time.</p><div class="btn-row">' + bankLevels.map(l => '<a class="btn primary" href="#/qbank?level=' + l + '&status=missed">Retry ' + plural(bankQ.filter(q => q.level === l).length, 'Level ' + ROMAN[l] + ' miss', 'Level ' + ROMAN[l] + ' misses') + '</a>').join('') + (flagged ? '' : '') + '</div>'
        : '<p class="empty-note">No question bank misses ' + (anyFilter ? 'for these filters' : 'waiting') + '. <a href="#/qbank">Build a quiz</a> or sit a mock.</p>') +
        (flagged ? '<p class="small" style="margin-top:8px">You have ' + plural(flagged, 'flagged item') + '. In the question bank, choose a level, then “Flagged” under Questions.</p>' : '') + '</section>' : '') +
      (show('topic') ? '<section class="section"><h2>Retry topic questions here</h2>' + (topicQ.length
        ? '<p class="sub">Answer each one again. Two right answers in a row clears it.</p>' +
          '<div class="pf-chipset" style="margin-bottom:12px" aria-label="How many at once">' + chip('All ' + topicQ.length, { n: '' }, !f.n) + (topicQ.length > 5 ? chip('5 at a time', { n: '5' }, f.n === 5) : '') + (topicQ.length > 10 ? chip('10 at a time', { n: '10' }, f.n === 10) : '') + '</div>' +
          shownQ.map(q => { const t = topic(q.topic), V = q.set && CONTENT[t.id] && CONTENT[t.id].vignette; const rd = lessonLink(t.id, q.stem + ' ' + q.explain); return '<p class="small muted" style="margin:14px 0 6px"><a href="#/topic/' + t.id + '">' + esc(t.title) + '</a> · ' + lvlName(t.level) + (rd ? ' · ' + rd : '') + '</p>' +
            (V ? '<details class="vignette" style="margin-bottom:8px"><summary style="cursor:pointer;font-weight:600">Show the case this question uses</summary><div style="margin-top:10px">' + V + '</div></details>' : '') + renderQ(q); }).join('')
        : '<p class="empty-note">Nothing to retry ' + (anyFilter ? 'for these filters. <a href="#/review">Clear them</a> to see everything.' : 'yet. Every topic page ends in exam-style questions; a miss there lands here.') + '</p>') + '</section>' : '') +
    '</div>';
  }
  function wireReview(root) {
    const sel = $('#rvSubject', root);
    if (sel) sel.addEventListener('change', () => { const u = new URL('http://x/' + location.hash.slice(1)); const p = u.searchParams; if (sel.value) p.set('subject', sel.value); else p.delete('subject'); const qs = p.toString(); location.hash = '#/review' + (qs ? '?' + qs : ''); });
    wirePractice(root);
  }
  function refreshReviewBadge() {
    const n = QUESTIONS.filter(q => window.Store.isWeak(window.Store.get('qs', q.id))).length + CARDS.filter(c => window.Store.isWeak(window.Store.get('cards', c.id))).length + (window.QBank ? window.QBank.weakCount() : 0);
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

  /* ---------- About, disclaimer, privacy ---------- */
  const DISCLAIMER = 'CFA Institute does not endorse, promote or warrant the accuracy or quality of ' + SITE + '. CFA® and Chartered Financial Analyst® are registered trademarks owned by CFA Institute.';
  function pageNav(cur) {
    return '<nav class="tabs page-tabs" aria-label="About this site">' + [['about', 'About'], ['disclaimer', 'Disclaimer'], ['privacy', 'Privacy']].map(p =>
      '<a href="#/' + p[0] + '" aria-current="' + (p[0] === cur) + '">' + p[1] + '</a>').join('') + '</nav>';
  }
  function viewAbout() {
    document.title = 'About · ' + SITE;
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['About']]) +
      '<header class="page-head"><h1>About ' + SITE + '</h1><p class="lede">A free place to learn the CFA® Program curriculum chapter by chapter and practise it the way the exam tests, built by a candidate.</p>' + pageNav('about') + '</header>' +
      '<div class="page-body">' +
        '<section class="split"><div class="panel"><h2 class="h3">Who it’s for</h2><p class="small">Candidates at Levels I, II and III, whether you are starting a chapter for the first time or know the formulas and don’t yet trust them under time pressure.</p></div>' +
          '<div class="panel"><h2 class="h3">How it teaches</h2><p class="small">Each chapter has a full lesson: plain words, then the formal version, then worked examples. Its practice uses what suits it: calculators, builders, client cases, ethics scenarios or written answers. ' + (() => { const IX = window.LESSON_INDEX || {}, R = window.READINGS || []; return R.filter(r => IX[r.id]).length + ' of ' + R.length; })() + ' chapters are taught in full so far.</p></div></section>' +
        '<section class="split"><div class="panel"><h2 class="h3">How the numbers are checked</h2><p class="small">The numbers behind the calculators, worked answers and questions are checked by automated tests before they go up. If something still looks wrong, check it against your official curriculum, which is always the final word.</p></div>' +
          '<div class="panel"><h2 class="h3">Written from scratch</h2><p class="small">All cases, cards and questions are original. None is copied from the official curriculum, its Learning Outcome Statements or any question bank. Topic names describe what candidates study so you can find your place.</p></div></section>' +
        '<section class="panel blue"><h2 class="h3">The fine print</h2><p class="small">' + esc(DISCLAIMER) + ' Read the <a href="#/disclaimer">full disclaimer</a> and how <a href="#/privacy">your progress is stored</a>.</p></section>' +
      '</div></div>';
  }
  function viewDisclaimer() {
    document.title = 'Disclaimer · ' + SITE;
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Disclaimer']]) +
      '<header class="page-head"><h1>Disclaimer</h1><p class="lede">' + SITE + ' is an independent study aid. It is not part of CFA Institute and is not one of its prep providers.</p>' + pageNav('disclaimer') + '</header>' +
      '<div class="page-body prose">' +
        '<section class="panel blue"><h2 class="h3">Not endorsed by CFA Institute</h2><p>' + esc(DISCLAIMER) + '</p></section>' +
        '<section><h2 class="h3">Original material</h2><p>Every case, question, flashcard and worked answer on this site was written for it. Nothing is copied from the CFA Program curriculum, its Learning Outcome Statements, past or sample exam questions, or any other provider’s materials. Topic names describe the areas candidates study, so you can find what you are working on.</p></section>' +
        '<section><h2 class="h3">A study aid, not advice</h2><p>The examples use made-up companies, clients and numbers to teach exam methods. Nothing here is investment, tax, legal or financial advice, and none of it is a recommendation to buy or sell anything.</p></section>' +
        '<section><h2 class="h3">Accuracy</h2><p>Numbers are checked by automatic tests, and the methods follow the published curriculum topics as closely as an outsider can. Mistakes can still happen, and curriculum details change from year to year. Your official CFA Program curriculum is always the final word.</p></section>' +
        '<section><h2 class="h3">Other sites</h2><p>Links to other sites, such as the Duration &amp; Derivatives Lab, open sites run separately. This site is not responsible for their content.</p></section>' +
      '</div></div>';
  }
  function viewPrivacy() {
    document.title = 'Privacy · ' + SITE;
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Privacy']]) +
      '<header class="page-head"><h1>Privacy</h1><p class="lede">Your progress stays in your own browser. There is no account, no sign-in, no tracking and no advertising. Only Ask AI sends anything, and only when you use it.</p>' + pageNav('privacy') + '</header>' +
      '<div class="page-body prose">' +
        '<section><h2 class="h3">What is saved, and where</h2><p>Everything you do here is saved in your browser’s local storage on this device: the lesson sections you have read and when, the questions and flashcards you answered and when, your study plan and the days you studied, your question bank sessions and flags, and any notes you write on topic pages. It is never sent to us. To move it to another device, download it from <a href="#/settings">Settings</a> and load the file there.</p></section>' +
        '<section><h2 class="h3">Ask AI</h2><p>Ask AI is the only part of the site that sends anything. When you ask a question, your question, the last few messages of the chat and the topic or lesson section you are on (and, when you ask about a mistake, that question and your answer) go to the model you picked. With the free model that is Cloudflare Workers AI, through this site; the site counts how many questions each visitor asks today using a scrambled (hashed) form of the IP address, kept for two days, and keeps no questions. With your own key, the question goes straight from your browser to that company under its own privacy terms. Your key stays in this browser: only for this tab unless you tick Remember, and you can forget it in <a href="#/settings">Settings</a>. The chat itself is kept only until you close the tab.</p></section>' +
        '<section><h2 class="h3">What is not collected</h2><p>No name, email address or account. No cookies, analytics, tracking pixels or adverts. Fonts are served from this site, so loading a page does not contact a font service.</p></section>' +
        '<section><h2 class="h3">The web host</h2><p>Like any website, the service that delivers these pages may keep short-lived technical logs, such as your IP address, browser and the page requested, to keep the site secure and running. The site itself adds nothing to them.</p></section>' +
        '<section class="panel"><h2 class="h3">Clear your progress</h2><p>This removes the lesson sections you have read, your answered questions, flashcards, plan and study days from this browser. It cannot be undone. To remove notes, quiz sessions and saved keys too, use <a href="#/settings">Settings</a>.</p><button class="btn small" id="resetBtn" type="button">Clear my progress in this browser</button><p class="small muted" id="resetMsg" role="status" style="margin-top:8px"></p></section>' +
        '<p class="small muted">Last updated 23 December 2026.</p>' +
      '</div></div>';
  }

  function notFound() {
    document.title = 'Not found · ' + SITE;
    return '<div class="wrap"><header class="page-head nf"><p class="eyebrow">Page not found</p><h1>That page isn’t here</h1><p class="lede">The link may be old, or the topic may have moved. These will get you back on track.</p></header>' +
      '<div class="level-cards" style="margin-top:20px">' + LEVELS.map(L => '<a class="level-card" href="#/level/' + L.n + '"><span class="lv">' + L.name + ' <span class="arrow-go" aria-hidden="true">→</span></span><span>' + esc(L.blurb) + '</span></a>').join('') + '</div>' +
      '<form class="head-search" role="search" style="margin:20px 0 0;width:100%;max-width:520px" data-search><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><input type="search" name="q" aria-label="Search topics and flashcards" placeholder="Search topics and cards"></form>' +
      '<p style="margin-top:20px"><a class="btn primary" href="#/">Go to the home page</a></p></div>';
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
  const DESC = {
    home: 'Learn the CFA® Program curriculum free, chapter by chapter, with every step worked. Then practise with questions, tools, cases and flashcards at Levels I, II and III.',
    levels: 'Practice for each level of the CFA® Program: calculators, builders, cases and item sets.',
    subjects: 'Browse CFA® Program practice by subject, with every level of the same idea side by side.',
    flashcards: 'Original flashcards for CFA® Program candidates. Say your answer, flip, and missed cards come back until you get them right twice.',
    review: 'Your review list: every question and flashcard you missed, until you get it right twice in a row.',
    search: 'Search every lesson, practice topic, flashcard and question.',
    about: 'Who built this site, who it is for and how it teaches.',
    disclaimer: 'This site is an independent study aid and is not endorsed by CFA Institute.',
    privacy: 'Your progress stays in your own browser. No account, no tracking.'
  };
  function setMeta(desc) {
    const m = document.querySelector('meta[name="description"]'); if (m && desc) m.setAttribute('content', desc);
  }
  function render() {
    const { parts, params } = parse();
    const main = $('#main');
    /* Moving between steps of the same topic only scrolls, so tool inputs are kept */
    if (parts[0] === 'topic' && current === 'topic/' + parts[1] && parts[2]) {
      const el = document.getElementById(parts[2]);
      if (el) { if (window.Motion) window.Motion.scrollTo(el); else el.scrollIntoView(); return; }
    }
    current = parts.slice(0, 2).join('/');
    keyHandler = null;
    let html, after = null, anchor = null, nav = '', desc = '';
    const [a, b, c] = parts;
    /* the written question bank is large, so it loads the first time a page needs it */
    if (['qbank', 'try', 'review'].includes(a) && window.QB && window.QB.loadBank && !window.QB.bankReady()) {
      main.innerHTML = '<div class="wrap"><p class="empty-note" role="status">Loading the questions…</p></div>';
      const at = location.hash; window.QB.loadBank().then(() => { if (location.hash === at) render(); });
      return;
    }
    const wireReset = () => $('#resetBtn').addEventListener('click', e => {
      const b = e.currentTarget;
      if (b.dataset.confirm !== '1') { b.dataset.confirm = '1'; b.textContent = 'Tap again to clear my progress'; $('#resetMsg').textContent = 'This can’t be undone. To keep a copy, download it from Settings first.'; return; }
      window.Store.reset(); if (window.LessonProgress) window.LessonProgress.reset(); if (window.Progress) window.Progress.reset();
      b.dataset.confirm = ''; b.textContent = 'Clear my progress in this browser';
      $('#resetMsg').textContent = 'Cleared. Your lessons, plan and review list start again.'; refreshReviewBadge();
    });
    /* Routes added by other modules (platform/views.js) come first */
    const ext = a && window.Routes && window.Routes[a];
    if (ext) { const r = ext(parts, params) || {}; html = r.html; nav = r.nav || ''; if (r.after) after = () => r.after(main); }
    else if (!a) { html = viewHome(); nav = 'home'; after = () => wireHome(main); }
    else if (a === 'levels') { html = viewLevels(); nav = 'levels'; }
    else if (a === 'level') { html = viewLevel(+b, c); nav = 'levels'; }
    else if (a === 'subjects') { html = viewSubjects(); nav = 'subjects'; }
    else if (a === 'settings') { html = viewSettings(); nav = 'settings'; after = () => wireSettings(main); }
    else if (a === 'subject') { html = viewSubject(b); nav = 'subjects'; }
    else if (a === 'topic') {
      html = viewTopic(b); anchor = c; nav = 'topic';
      const T = topic(b); if (T) desc = T.title + ' (' + lvlName(T.level) + '): ' + T.struggle;
      after = () => {
        const C = CONTENT[b] || {};
        $$('[data-mount]', main).forEach(el => { const [f, k] = el.dataset.mount.split(':'); const fn = [].concat(C[f])[+k]; if (typeof fn === 'function') fn(el); });
        wirePractice(main);
        wireTopicExtras(main, b);
      };
    }
    else if (a === 'flashcards') { const any = ['level', 'subject', 'topic', 'mode'].some(k => params[k]); html = any ? viewFlashcards(params) : viewFcPicker(); nav = 'flashcards'; if (any) after = () => wireFlashcards(main); }
    else if (a === 'review') { html = viewReview(params); nav = 'review'; after = () => wireReview(main); }
    else if (a === 'search') { html = viewSearch(params.q); nav = 'search'; }
    else if (a === 'about') { html = viewAbout(); nav = 'about'; }
    else if (a === 'disclaimer') { html = viewDisclaimer(); nav = 'disclaimer'; }
    else if (a === 'privacy') { html = viewPrivacy(); nav = 'privacy'; after = wireReset; }
    else { html = notFound(); nav = 'notfound'; }
    const apply = () => {
      document.body.classList.toggle('ls-wide', ['learn', 'lesson', 'practice', 'today', 'plan'].includes(a)); /* these use the whole screen */
      if (a !== 'lesson') document.body.classList.remove('ls-focus');
      main.innerHTML = html;
      $$('[data-nav]').forEach(l => { if (l.dataset.nav === nav) l.setAttribute('aria-current', 'page'); else l.removeAttribute('aria-current'); });
      setMeta(desc || DESC[nav] || DESC.home);
      closeMenu();
      if (after) after();
      wireSearchForms();
      refreshReviewBadge();
      if (anchor && document.getElementById(anchor)) document.getElementById(anchor).scrollIntoView();
      else window.scrollTo({ top: 0, behavior: 'instant' });
      if (!anchor) main.focus({ preventScroll: true });
      if (window.Motion) window.Motion.enter(main);
    };
    if (window.Motion) window.Motion.swap(apply); else apply();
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
