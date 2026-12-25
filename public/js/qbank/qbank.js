/* Question bank and mock exams: the quiz builder, the exam runner, results and performance.
   Phone first: one question per screen, a sticky timer bar, thumb-reach Prev/Flag/Next, the case folds away.
   Every answer is recorded in the shared progress store (Store.record('qs', ...)), so misses join the review list.
   Saved in this browser only (localStorage). Routes: #/qbank, #/qbank/run/<id>, #/qbank/results/<id>, #/qbank/history. */
(function () {
  'use strict';
  const KEY = 'casework-qbank-v1';
  const ROMAN = { 1: 'I', 2: 'II', 3: 'III' };
  const LETTERS = 'ABCD';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const QB = () => window.QB.build();
  const subj = id => (window.SUBJECTS || []).find(s => s.id === id) || { id, name: id, short: id };
  const topic = id => (window.TOPICS || []).find(t => t.id === id);
  const MISTAKES = () => window.MISTAKES || {};
  const plural = (n, w, ws) => n.toLocaleString('en-US') + ' ' + (n === 1 ? w : (ws || w + 's'));

  /* Exam facts from CFA Institute's public exam pages (2027 outlines). Used only to shape mocks. */
  const EXAM = {
    1: { name: 'Level I', sessionQ: 90, sessionMin: 135, secPerQ: 90,
      sessions: [
        { ethics: 12.5, quant: 12.5, economics: 7.5, fsa: 12.5, corporate: 7.5 },
        { equity: 12.5, 'fixed-income': 12.5, derivatives: 7.5, alternatives: 7.5, portfolio: 10 }
      ] },
    2: { name: 'Level II', sessionSets: 11, sessionMin: 132, secPerQ: 180,
      weights: { quant: 7.5, economics: 7.5, fsa: 12.5, corporate: 7.5, equity: 12.5, 'fixed-income': 12.5, derivatives: 7.5, alternatives: 7.5, portfolio: 12.5, ethics: 12.5 } },
    /* Level III areas mapped onto the site's subjects: ethics, derivatives and risk, portfolio construction,
       asset allocation and performance (portfolio, fixed income), and the pathways (private wealth, private markets) */
    3: { name: 'Level III', sessionSets: 11, sessionMin: 132, secPerQ: 180,
      weights: { ethics: 12.5, derivatives: 12.5, portfolio: 35, 'fixed-income': 10, 'private-wealth': 15, 'private-markets': 15 } }
  };

  /* ---------- saved state ---------- */
  let mem = null;
  function load() {
    if (mem) return mem;
    try { mem = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { mem = null; }
    if (!mem || typeof mem !== 'object') mem = {};
    mem.sessions = mem.sessions || {}; mem.flags = mem.flags || {}; mem.prefs = mem.prefs || {};
    return mem;
  }
  function save() {
    const m = load();
    /* keep the newest 60 sessions so storage stays small */
    const ids = Object.keys(m.sessions).sort((a, b) => m.sessions[b].created - m.sessions[a].created);
    ids.slice(60).forEach(id => delete m.sessions[id]);
    try { localStorage.setItem(KEY, JSON.stringify(m)); } catch (e) { /* storage full or blocked: keep in memory */ }
  }
  const storeId = q => q.pageId || q.id;
  const rec = q => window.Store.get('qs', storeId(q));
  const isWeak = q => window.Store.isWeak(rec(q));
  const seen = q => !!rec(q);
  const flagged = q => !!load().flags[q.id];

  /* ---------- small renderers ---------- */
  function vignetteHtml(s) {
    if (!s) return '';
    if (s.vignetteHtml) return s.vignetteHtml();
    return (s.vignette || []).map(b => typeof b === 'string'
      ? '<p>' + esc(b) + '</p>'
      : b.table ? '<div class="table-scroll"><table class="data qb-tbl"><thead><tr>' + b.table.head.map(h => '<th>' + esc(h) + '</th>').join('') + '</tr></thead><tbody>' +
        b.table.rows.map(r => '<tr>' + r.map((c, k) => '<td' + (k ? ' class="r"' : '') + '>' + esc(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>' : '').join('');
  }
  /* Fixed per-question shuffle, the same order every time a question is shown */
  function order(q) {
    let h = 17; for (const ch of q.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const idx = q.options.map((_, k) => k);
    for (let j = idx.length - 1; j > 0; j--) { h = (h * 1103515245 + 12345) >>> 0; const r = (h >>> 16) % (j + 1); [idx[j], idx[r]] = [idx[r], idx[j]]; }
    return idx;
  }
  /* where to go after a question: the lesson that teaches it, then its practice page */
  const topicLink = (tid, label, q) => {
    const t = topic(tid), A = window.App, rd = q && A && A.lessonLink ? A.lessonLink(tid, q.stem + ' ' + q.explain) : '';
    return t ? (rd ? rd + ' · ' : '') + '<a class="qb-topic-link" href="#/topic/' + t.id + '">' + esc(label || ('Practise “' + t.title + '” on its page')) + ' →</a>' : '';
  };
  const mmss = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
  const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  /* new material first, then the rest, each part in random order */
  const freshFirst = (list, seenFn) => shuffle(list.filter(x => !seenFn(x))).concat(shuffle(list.filter(seenFn)));

  /* ---------- choosing questions ---------- */
  /* One quiz never asks the same thing twice with new numbers: at most one variant of each template, and one case
     from each case template. The pool's numbers still change from quiz to quiz. */
  const sameKey = x => x.qids ? (x.fam || x.id) : window.QB.sameKey(x);
  function different(list, taken) {
    const got = taken || new Set(), out = [];
    list.forEach(x => { const k = sameKey(x); if (!got.has(k)) { got.add(k); out.push(x); } });
    return out;
  }
  function setSeen(s) { return s.qids.some(id => seen(QB().qIndex.get(id))) || (load().crDone || {})[s.id]; }
  function setWeak(s) { return s.qids.some(id => isWeak(QB().qIndex.get(id))); }
  function setFlagged(s) { return s.qids.some(id => load().flags[id]) || !!load().flags[s.id]; }
  function match(f) {
    const P = QB(), lv = +f.level;
    const okS = x => (!f.subjects.length || f.subjects.includes(x.subject)) && (!f.topic || x.topic === f.topic) && (!f.diff || x.difficulty === +f.diff);
    if (lv === 1 || f.kind === 'single') {
      let qs = P.questions.filter(q => q.level === lv && !q.set && okS(q));
      if (f.status === 'new') { const met = new Set(P.questions.filter(seen).map(sameKey)); qs = qs.filter(q => !met.has(sameKey(q))); }
      if (f.status === 'missed') qs = qs.filter(isWeak);
      if (f.status === 'flagged') qs = qs.filter(flagged);
      return { unit: 'question', list: qs };
    }
    let sets = P.sets.filter(s => s.level === lv && okS(s) && (f.kind === 'both' || !f.kind || s.kind === f.kind || (f.kind === 'item' && s.kind === 'item')));
    if (lv === 2) sets = sets.filter(s => s.kind === 'item');
    if (f.status === 'new') { const met = new Set(P.sets.filter(setSeen).map(sameKey)); sets = sets.filter(s => !met.has(sameKey(s))); }
    if (f.status === 'missed') sets = sets.filter(setWeak);
    if (f.status === 'flagged') sets = sets.filter(setFlagged);
    return { unit: 'set', list: sets };
  }
  function itemsForSets(sets) {
    const items = [];
    sets.forEach((s, k) => {
      s.qids.forEach((id, j) => items.push({ q: id, set: s.id, si: k, sj: j, sn: s.qids.length }));
      (s.cr || []).forEach((c, j) => items.push({ cr: s.id, i: j, si: k, sj: s.qids.length + j, sn: s.qids.length + s.cr.length }));
    });
    return items;
  }
  function newSession(o) {
    const id = 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const sess = Object.assign({ id, created: Date.now(), answers: {}, cr: {}, crMarks: {}, revealed: {}, pos: 0, elapsed: 0, done: false }, o);
    load().sessions[id] = sess; save();
    return sess;
  }
  function startQuiz(f) {
    const m = match(f), lv = +f.level;
    if (!m.list.length) return null;
    /* a template you have answered with any numbers counts as seen, so questions you haven't met come first */
    const met = new Set(m.list.filter(m.unit === 'set' ? setSeen : seen).map(sameKey));
    const pick = different(freshFirst(m.list, x => met.has(sameKey(x)))).slice(0, +f.count);
    const items = m.unit === 'set' ? itemsForSets(pick) : pick.map(q => ({ q: q.id }));
    const nQ = items.length;
    const per = EXAM[lv].secPerQ;
    return newSession({ kind: 'quiz', level: lv, mode: f.mode, items, limit: f.timed ? nQ * per : 0,
      title: (f.mode === 'exam' ? 'Exam-mode quiz' : 'Practice quiz') + ' · ' + EXAM[lv].name + ' · ' + (m.unit === 'set' ? plural(pick.length, 'set') : plural(nQ, 'question')) });
  }
  /* Split n slots across weights by largest remainder, then cap by what the pool holds */
  function allocate(n, weights) {
    const keys = Object.keys(weights), tot = keys.reduce((a, k) => a + weights[k], 0);
    const raw = keys.map(k => ({ k, v: n * weights[k] / tot }));
    raw.forEach(r => { r.n = Math.floor(r.v); r.rem = r.v - r.n; });
    let left = n - raw.reduce((a, r) => a + r.n, 0);
    raw.slice().sort((a, b) => b.rem - a.rem).forEach(r => { if (left > 0) { r.n++; left--; } });
    const out = {}; raw.forEach(r => { out[r.k] = r.n; }); return out;
  }
  function mockL1(sessionIdx, used, asked) {
    const P = QB(), w = EXAM[1].sessions[sessionIdx], want = allocate(EXAM[1].sessionQ, w);
    let picked = [], short = 0;
    Object.keys(want).forEach(sid => {
      const pool = freshFirst(P.questions.filter(q => q.level === 1 && !q.set && q.subject === sid && !used.has(q.id)), seen);
      /* one variant of each template, so a mock never asks the same thing twice */
      const got = different(pool, asked).slice(0, want[sid]);
      pool.forEach(q => { if (!got.includes(q)) asked.delete(sameKey(q)); });
      got.forEach(q => asked.add(sameKey(q)));
      short += want[sid] - got.length;
      got.forEach(q => used.add(q.id)); picked = picked.concat(got);
    });
    if (short > 0) { /* fill from the session's other subjects rather than leave gaps */
      const extra = different(freshFirst(P.questions.filter(q => q.level === 1 && !q.set && w[q.subject] && !asked.has(sameKey(q))), seen)).slice(0, short);
      extra.forEach(q => { used.add(q.id); asked.add(sameKey(q)); }); picked = picked.concat(extra);
    }
    return { items: shuffle(picked).map(q => ({ q: q.id })), short };
  }
  function pickSets(level, n, weights, used, kindWanted, fams) {
    const P = QB(), out = [];
    const ok = s => s.level === level && !used.has(s.id) && (!kindWanted || s.kind === kindWanted) && !(s.fam && fams.has(s.fam));
    const take = s => { out.push(s); used.add(s.id); if (s.fam) fams.add(s.fam); };
    if (weights) {
      const want = allocate(n, weights);
      Object.keys(want).forEach(sid => freshFirst(P.sets.filter(s => s.subject === sid), setSeen).forEach(s => { if (want[sid] > 0 && ok(s)) { take(s); want[sid]--; } }));
    }
    freshFirst(P.sets, setSeen).forEach(s => { if (out.length < n && ok(s)) take(s); });
    /* only when every different case is used: a case again with new numbers beats a short mock */
    freshFirst(P.sets.filter(s => s.level === level && (!kindWanted || s.kind === kindWanted)), setSeen).forEach(s => { if (out.length < n && !used.has(s.id)) { out.push(s); used.add(s.id); } });
    return shuffle(out);
  }
  function startMock(level, which) {
    const used = new Set(), asked = new Set(), fams = new Set(), sessions = which === 'full' ? [0, 1] : [which === 's2' ? 1 : 0];
    let items = [], short = 0, sets = 0;
    sessions.forEach(si => {
      if (level === 1) { const r = mockL1(si, used, asked); items = items.concat(r.items); short += r.short; }
      else if (level === 2) { const s = pickSets(2, 11, EXAM[2].weights, used, 'item', fams); sets += s.length; items = items.concat(itemsForSets(s)); }
      else {
        const nItem = si === 0 ? 6 : 5, nEss = 11 - nItem;
        const s = pickSets(3, nItem, EXAM[3].weights, used, 'item', fams).concat(pickSets(3, nEss, EXAM[3].weights, used, 'essay', fams));
        sets += s.length; items = items.concat(itemsForSets(s));
      }
    });
    const min = (level === 1 ? EXAM[1].sessionMin : EXAM[level].sessionMin) * sessions.length;
    const label = which === 'full' ? 'Full mock' : 'Mock session ' + (which === 's2' ? 2 : 1);
    return newSession({ kind: 'mock', level, mode: 'exam', items, limit: min * 60, short, which,
      title: label + ' · ' + EXAM[level].name + ' · ' + (level === 1 ? plural(items.length, 'question') : plural(sets, 'set')) + ' · ' + mmss(min * 60).replace(/:00$/, '') + (min >= 60 ? ' h' : ' min') });
  }

  /* ---------- performance from the shared progress store ---------- */
  function perf(level) {
    const P = QB(), by = {}, byT = {};
    let att = 0, right = 0;
    P.questions.forEach(q => {
      if (level && q.level !== +level) return;
      const e = rec(q); if (!e) return;
      const a = (e.hits || 0) + (e.misses || 0); if (!a) return;
      att += a; right += e.hits || 0;
      const S = by[q.subject] = by[q.subject] || { a: 0, r: 0, n: 0 }; S.a += a; S.r += e.hits || 0; S.n++;
      if (q.topic) { const T = byT[q.topic] = byT[q.topic] || { a: 0, r: 0, weak: 0 }; T.a += a; T.r += e.hits || 0; if (window.Store.isWeak(e)) T.weak++; }
    });
    return { att, right, by, byT };
  }
  const weakCountFast = () => {
    /* counts weak QBank questions without building the pool, for the header badge */
    const all = window.Store ? window.Store.all('qs') : {};
    return Object.keys(all).filter(id => /^(g-|gs-|h-|hs-)/.test(id) && window.Store.isWeak(all[id])).length;
  };

  /* ---------- the QBank home ---------- */
  const FRESH = { level: null, subjects: [], topic: '', diff: '', status: 'all', count: 20, mode: 'tutor', timed: false, kind: 'both' };
  const F = Object.assign({}, FRESH);
  function viewHome(params) {
    const m = load(), P = QB();
    /* Every visit starts neutral: no level, subject or filter is picked for the visitor.
       A link can still choose (for example "Drill it" from a topic page), and choices made on this page hold while it is open. */
    Object.assign(F, FRESH, { subjects: [] });
    if (params.level && [1, 2, 3].includes(+params.level)) F.level = +params.level;
    if (params.status) F.status = params.status;
    if (params.topic && topic(params.topic)) { F.topic = params.topic; F.level = topic(params.topic).level; F.subjects = [topic(params.topic).subject]; }
    document.title = 'Question bank · Casework';
    const C = window.QB.counts(), lvCount = l => C.level[l], setCount = l => C.setLevel[l];
    const unfinished = Object.values(m.sessions).filter(s => !s.done).sort((a, b) => b.created - a.created);
    const doneList = Object.values(m.sessions).filter(s => s.done).sort((a, b) => b.finished - a.finished).slice(0, 8);
    return '<div class="d-page qb qbd"><div class="d-top qb-top">' +
      '<ol class="crumbs" aria-label="Breadcrumb"><li><a href="#/">Home</a></li><li><span aria-current="page">Question bank</span></li></ol>' +
      '<header class="qb-head"><h1>Question bank</h1>' +
        '<p class="qb-lede">' + plural(C.all, 'different question') + ', ' + plural(C.sets, 'case') + ' among them. The number questions come back with fresh numbers in later quizzes, never twice in one. Every miss links to the lesson and joins your review list.</p>' +
      '</header></div>' +
      (unfinished.length ? '<section class="d-full qb-resume"><p class="eyebrow">Carry on' + (unfinished.length > 3 ? ' · <a href="#/qbank/history">all ' + unfinished.length + '</a>' : '') + '</p>' + unfinished.slice(0, 3).map(s => '<a class="qb-resume-row" href="#/qbank/run/' + s.id + '"><span>' + esc(s.title) + '</span><span class="muted small">' + Object.keys(s.answers).length + ' of ' + s.items.filter(i => i.q).length + ' answered' + (s.limit ? ' · ' + mmss(s.limit - s.elapsed) + ' left' : '') + '</span></a>').join('') + '</section>' : '') +
      /* the one pale-blue area: pick a level, then build a quiz or start a mock */
      '<section class="d-sky qb-sky" aria-label="Start a quiz or a mock">' +
      '<p class="qb-pick" id="qbPickH">' + (F.level ? 'Level' : 'Start by choosing a level') + '</p>' +
      '<div class="qb-levels" role="tablist" aria-labelledby="qbPickH">' + [1, 2, 3].map(l => '<button role="tab" class="qb-lv" data-lv="' + l + '" aria-selected="' + (F.level === l) + '">Level ' + ROMAN[l] + '<small>' + lvCount(l).toLocaleString('en-US') + ' questions' + (l > 1 ? ', ' + setCount(l) + ' cases' : '') + '</small></button>').join('') + '</div>' +
      '<div class="qb-grid">' +
        '<section class="qb-build" aria-labelledby="qbBuildH"><h2 id="qbBuildH">Build a quiz</h2><div id="qbBuilder"></div></section>' +
        '<section class="qb-mocks" aria-labelledby="qbMockH"><h2 id="qbMockH">Mock exams</h2><div id="qbMocks"></div></section>' +
      '</div></section>' +
      '<section class="d-full qb-perf" aria-labelledby="qbPerfH"><h2 id="qbPerfH" class="d-h">How you’re doing</h2><div id="qbPerf"></div></section>' +
      (doneList.length ? '<section class="d-full"><div class="qb-past-h"><h2 class="d-h">Past sessions</h2><a href="#/qbank/history">All ' + Object.values(m.sessions).length + ' with your score trend</a></div><ul class="qb-past">' + doneList.map(s => '<li><a href="#/qbank/results/' + s.id + '"><span>' + esc(s.title) + '</span><span class="qb-score ' + (s.score.pct >= 70 ? 'ok' : s.score.pct >= 60 ? 'mid' : 'low') + '">' + s.score.pct + '%</span></a></li>').join('') + '</ul></section>' : '') +
      '<p class="d-full qb-fine">Questions are original and follow the 2027 curriculum outlines. Numeric questions come from templates with fresh numbers each time; every answer is checked by a second, separately written calculation. Not endorsed by CFA Institute.</p>' +
    '</div>';
  }
  function wireHome(root) {
    const savePrefs = () => { load().prefs.filters = Object.assign({}, F); save(); };
    function builder() {
      const lv = F.level, P = QB();
      if (!lv) { $('#qbBuilder', root).innerHTML = '<p class="empty-note">Choose Level I, II or III above. You then pick subjects, a topic, difficulty, how many questions and whether it’s timed.</p>'; return; }
      const subs = (window.SUBJECTS || []).filter(s => P.questions.some(q => q.level === lv && q.subject === s.id));
      F.subjects = F.subjects.filter(s => subs.some(x => x.id === s));
      const topics = (window.TOPICS || []).filter(t => t.level === lv && (!F.subjects.length || F.subjects.includes(t.subject)) && P.questions.some(q => q.topic === t.id));
      if (F.topic && !topics.some(t => t.id === F.topic)) F.topic = '';
      const m = match(F), unitW = m.unit === 'set' ? 'case' : 'question', nDiff = different(m.list).length;
      const counts = m.unit === 'question' ? [10, 20, 30, 60, 90] : [1, 2, 3, 5, 11];
      if (!counts.includes(+F.count)) F.count = counts[1];
      /* data-qbk/data-qbv, not data-count: the motion layer animates any [data-count] as a number */
      const seg = (name, val, opts) => '<div class="qb-seg" role="radiogroup" aria-label="' + esc(name) + '">' + opts.map(o => '<button type="button" role="radio" data-qbk="' + val + '" data-qbv="' + o[0] + '" aria-checked="' + (String(F[val]) === String(o[0])) + '">' + esc(o[1]) + '</button>').join('') + '</div>';
      $('#qbBuilder', root).innerHTML =
        '<div class="qb-field"><span class="qb-lbl">Subjects <span class="muted">' + (F.subjects.length ? F.subjects.length + ' picked' : 'all') + '</span></span><div class="qb-chips qb-subjs">' +
          subs.map(s => { const n = different(P.questions.filter(q => q.level === lv && q.subject === s.id)).length; return '<button type="button" class="qb-chip qb-subj" data-sub="' + s.id + '" aria-pressed="' + F.subjects.includes(s.id) + '">' + (window.SubjIcon ? window.SubjIcon(s.id) : '') + '<span class="t">' + esc(s.short) + '</span><span class="c">' + n.toLocaleString() + ' questions</span></button>'; }).join('') + '</div>' +
          (F.subjects.length ? '<button type="button" class="qb-clear" id="qbSubClear">Clear subjects</button>' : '') + '</div>' +
        '<div class="qb-row2"><div class="field"><label for="qbTopic">Topic</label><select id="qbTopic"><option value="">All topics</option>' + topics.map(t => '<option value="' + t.id + '"' + (F.topic === t.id ? ' selected' : '') + '>' + esc(t.title) + '</option>').join('') + '</select></div>' +
        '<div class="field"><label for="qbStatus">Questions</label><select id="qbStatus">' + [['all', 'All, new ones first'], ['new', 'Only ones I haven’t tried'], ['missed', 'Missed and not yet fixed'], ['flagged', 'Flagged']].map(o => '<option value="' + o[0] + '"' + (F.status === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select></div></div>' +
        '<div class="qb-field"><span class="qb-lbl">Difficulty</span>' + seg('Difficulty', 'diff', [['', 'Any'], ['1', 'Easy'], ['2', 'Medium'], ['3', 'Hard']]) + '</div>' +
        (lv === 3 ? '<div class="qb-field"><span class="qb-lbl">Format</span>' + seg('Format', 'kind', [['both', 'Cases'], ['item', 'Item sets'], ['essay', 'Essays'], ['single', 'Single Qs']]) + '</div>'
          : lv === 2 ? '<div class="qb-field"><span class="qb-lbl">Format</span>' + seg('Format', 'kind', [['both', 'Item sets'], ['single', 'Single questions']]) + '</div>' : '') +
        '<div class="qb-field"><span class="qb-lbl">How many ' + unitW + 's</span>' + seg('How many', 'count', counts.map(c => [c, String(c)])) + '</div>' +
        '<div class="qb-field"><span class="qb-lbl">Mode</span>' + seg('Mode', 'mode', [['tutor', 'Tutor: answer after each'], ['exam', 'Exam: answers at the end']]) + '</div>' +
        '<label class="qb-switch"><input type="checkbox" id="qbTimed"' + (F.timed ? ' checked' : '') + '><span>Timed at exam pace (' + (lv === 1 ? '90 seconds a question' : '3 minutes a question, 12 a case') + ')</span></label>' +
        '<div class="qb-go"><p class="qb-match" aria-live="polite"><b>' + nDiff.toLocaleString('en-US') + '</b> different ' + unitW + (nDiff === 1 ? '' : 's') + ' match' + (nDiff === 1 ? 'es' : '') + '</p>' +
        '<button class="d-go" id="qbStart"' + (nDiff ? '' : ' disabled') + '>Start ' + Math.min(+F.count, nDiff) + ' ' + unitW + (Math.min(+F.count, nDiff) === 1 ? '' : 's') + '</button></div>' +
        (nDiff && nDiff < +F.count ? '<p class="small muted">Only ' + nDiff + ' different ' + (nDiff === 1 ? unitW + ' matches' : unitW + 's match') + ' these filters, so the quiz has ' + nDiff + ' and nothing repeats.</p>' : '') +
        (!m.list.length && F.status !== 'all' ? '<p class="small muted">Nothing matches that filter yet. Try “All, new ones first”.</p>' : '');
      const clr = $('#qbSubClear', root); if (clr) clr.addEventListener('click', () => { F.subjects = []; F.topic = ''; savePrefs(); builder(); });
      $$('[data-sub]', root).forEach(b => b.addEventListener('click', () => { const s = b.dataset.sub; F.subjects = F.subjects.includes(s) ? F.subjects.filter(x => x !== s) : F.subjects.concat(s); F.topic = ''; savePrefs(); builder(); }));
      $$('[data-qbk]', root).forEach(b => b.addEventListener('click', () => { F[b.dataset.qbk] = b.dataset.qbv; savePrefs(); builder(); }));
      $('#qbTopic', root).addEventListener('change', e => { F.topic = e.target.value; savePrefs(); builder(); });
      $('#qbStatus', root).addEventListener('change', e => { F.status = e.target.value; savePrefs(); builder(); });
      $('#qbTimed', root).addEventListener('change', e => { F.timed = e.target.checked; savePrefs(); });
      $('#qbStart', root).addEventListener('click', () => { const s = startQuiz(F); if (s) location.hash = '#/qbank/run/' + s.id; });
    }
    function mocks() {
      const lv = F.level, P = QB();
      let h = '';
      if (!lv) { $('#qbMocks', root).innerHTML = '<p class="empty-note">Each level’s exam has its own shape: 180 short questions at Level I, item sets at Level II, item sets and essays at Level III. Choose a level to see its timed mocks.</p>'; return; }
      if (lv === 1) {
        const ethics = P.questions.filter(q => q.level === 1 && q.subject === 'ethics').length;
        h = '<p class="small muted">Like the exam: 180 multiple-choice questions with three options, in two sessions of 90 questions and 2 h 15 min, weighted by the 2027 topic outline.</p>' +
          mockBtn(1, 's1', 'Session 1', 'Ethics, quant, economics, FSA, corporate · 90 questions · 2 h 15 min') +
          mockBtn(1, 's2', 'Session 2', 'Equity, fixed income, derivatives, alternatives, portfolio · 90 questions · 2 h 15 min') +
          mockBtn(1, 'full', 'Full mock', 'Both sessions back to back · 180 questions · 4 h 30 min') +
          (ethics < 23 ? '<p class="small muted">Ethics has ' + ethics + ' questions so far, short of its 10 to 15% share; the gap is filled from the session’s other subjects.</p>' : '');
      } else if (lv === 2) {
        h = '<p class="small muted">Like the exam: item sets of a case and four questions, 11 sets in each 2 h 12 min session, weighted by the 2027 topic outline.</p>' +
          mockBtn(2, 's1', 'One session', '11 item sets · 44 questions · 2 h 12 min') +
          mockBtn(2, 'full', 'Full mock', '22 item sets · 88 questions · 4 h 24 min');
      } else {
        h = '<p class="small muted">Like the exam: each 2 h 12 min session mixes item sets with essay (constructed-response) sets. You mark the essays against a model answer and marking guide, yourself or with an AI estimate.</p>' +
          mockBtn(3, 's1', 'Session 1', '6 item sets + 5 essay sets · 2 h 12 min') +
          mockBtn(3, 's2', 'Session 2', '5 item sets + 6 essay sets · 2 h 12 min') +
          mockBtn(3, 'full', 'Full mock', '22 sets · 4 h 24 min');
      }
      $('#qbMocks', root).innerHTML = h;
      $$('[data-mock]', root).forEach(b => b.addEventListener('click', () => { const s = startMock(+b.dataset.lv, b.dataset.mock); if (s) location.hash = '#/qbank/run/' + s.id; }));
    }
    const mockBtn = (lv, which, name, sub) => '<span class="stack qb-stack"><button class="qb-mock" data-lv="' + lv + '" data-mock="' + which + '"><span class="n">' + esc(name) + '</span><span class="s">' + esc(sub) + '</span><span class="go" aria-hidden="true">→</span></button></span>';
    function perfView() {
      if (!F.level) { const tot = [1, 2, 3].map(l => ({ l, p: perf(l) })).filter(x => x.p.att); $('#qbPerf', root).innerHTML = tot.length ? '<div class="qb-perf-top">' + tot.map(x => '<div><b>' + pct(x.p.right, x.p.att) + '%</b><span>Level ' + ROMAN[x.l] + ' · ' + x.p.att.toLocaleString('en-US') + ' answers</span></div>').join('') + '</div><p class="small muted">Choose a level for accuracy by subject and your weakest topics.</p>' : '<p class="empty-note">No answers yet. Your accuracy by subject and your weakest topics show up here after your first quiz.</p>'; return; }
      const p = perf(F.level);
      if (!p.att) { $('#qbPerf', root).innerHTML = '<p class="empty-note">No answers at Level ' + ROMAN[F.level] + ' yet. Your accuracy by subject and your weakest topics show up here after your first quiz.</p>'; return; }
      const subs = Object.keys(p.by).sort((a, b) => p.by[a].r / p.by[a].a - p.by[b].r / p.by[b].a);
      const weakT = Object.keys(p.byT).filter(t => p.byT[t].a >= 3).sort((a, b) => p.byT[a].r / p.byT[a].a - p.byT[b].r / p.byT[b].a).slice(0, 5);
      $('#qbPerf', root).innerHTML = '<div class="qb-perf-top"><div><b>' + pct(p.right, p.att) + '%</b><span>right first time and since</span></div><div><b>' + p.att.toLocaleString('en-US') + '</b><span>answers at Level ' + ROMAN[F.level] + '</span></div></div>' +
        '<div class="qb-bars">' + subs.map(s => { const a = p.by[s], v = pct(a.r, a.a); return '<div class="qb-bar"><span class="l">' + esc(subj(s).short) + '</span><span class="track"><i style="width:' + v + '%" class="' + (v >= 70 ? 'ok' : v >= 55 ? 'mid' : 'low') + '"></i></span><span class="v">' + v + '%<small> of ' + a.a + '</small></span></div>'; }).join('') + '</div>' +
        (weakT.length ? '<h3 style="margin-top:18px">Weakest topics</h3><ul class="qb-weak">' + weakT.map(t => { const a = p.byT[t], T = topic(t); return '<li><div><b>' + esc(T ? T.title : t) + '</b><span class="muted small"> ' + pct(a.r, a.a) + '% of ' + a.a + (a.weak ? ' · ' + a.weak + ' still missed' : '') + '</span></div><div class="btn-row"><a class="btn small" href="#/topic/' + t + '">Open the topic</a><a class="btn small blue" href="#/qbank?topic=' + t + '&status=' + (a.weak ? 'missed' : 'all') + '">Drill it</a></div></li>'; }).join('') + '</ul>' : '') +
        window.Timing.overallHtml(F.level, QB().questions, window.Store);
    }
    $$('.qb-lv', root).forEach(b => b.addEventListener('click', () => {
      F.level = +b.dataset.lv; F.subjects = []; F.topic = ''; F.kind = 'both'; savePrefs();
      $$('.qb-lv', root).forEach(x => x.setAttribute('aria-selected', x === b)); const h = $('#qbPickH', root); if (h) h.textContent = 'Level'; builder(); mocks(); perfView();
    }));
    builder(); mocks(); perfView();
  }

  /* ---------- the runner ---------- */
  let tick = null;
  function stopTick() { if (tick) { clearInterval(tick); tick = null; } }
  function viewRun(id) {
    const s = load().sessions[id];
    if (!s) return '<div class="wrap"><header class="page-head"><h1>That quiz isn’t here</h1><p class="lede">It may have been cleared from this browser. <a href="#/qbank">Back to the question bank</a>.</p></header></div>';
    if (s.done) { location.replace('#/qbank/results/' + id); return ''; }
    document.title = s.title + ' · Casework';
    return '<div class="qb-run" data-sid="' + s.id + '">' +
      '<div class="qb-bar-top"><div class="wrap qb-bar-in">' +
        (window.Turn && window.Turn.bar(s) || '<a class="qb-x" href="#/qbank" aria-label="Pause and leave">✕</a>') +
        '<div class="qb-where"><span id="qbPos"></span><span class="qb-prog"><i id="qbProg"></i></span></div>' +
        '<span class="qb-clock" id="qbClock" aria-live="off"></span>' +
        '<button class="qb-navbtn" id="qbNavBtn" aria-expanded="false" aria-controls="qbNav">All</button>' +
      '</div></div>' +
      '<div class="qb-sheet" id="qbNav" hidden><div class="wrap"><div class="qb-legend small muted"><span><i class="ans"></i> answered</span><span><i class="flag"></i> flagged</span><span><i class="cur"></i> current</span></div><div class="qb-dots" id="qbDots"></div><button class="btn primary" id="qbSubmitTop">Finish and see results</button></div></div>' +
      '<div class="wrap qb-stage" id="qbStage"></div>' +
      '<div class="qb-bar-bot"><div class="wrap qb-bot-in">' +
        '<button class="btn" id="qbPrev">← Back</button>' +
        '<button class="btn qb-flag" id="qbFlag" aria-pressed="false">⚑ Flag</button>' +
        '<button class="btn primary" id="qbNext">Next →</button>' +
      '</div></div></div>';
  }
  function wireRun(root) {
    const el = $('.qb-run', root); if (!el) return;
    const m = load(), s = m.sessions[el.dataset.sid], P = QB();
    document.body.classList.add('qb-focus');
    let started = Date.now();
    const elapsed = () => s.elapsed + (Date.now() - started) / 1000;
    /* seconds on each question (timing.js): the clock moves with the question on screen */
    const TM = window.Timing; s.times = s.times || {};
    const watch = TM.clock((k, x) => { s.times[k] = +((s.times[k] || 0) + x).toFixed(1); });
    const persist = () => { watch.tick(); s.elapsed = elapsed(); started = Date.now(); save(); };
    const mcItems = s.items.filter(i => i.q);
    function clock() {
      const c = $('#qbClock'); if (!c) { stopTick(); return; }
      if (s.limit) {
        const left = s.limit - elapsed();
        c.textContent = mmss(left); c.classList.toggle('low', left < 300);
        if (left <= 0) { finish(true); }
      } else c.textContent = mmss(elapsed());
    }
    stopTick(); tick = setInterval(() => { clock(); if (Math.round(elapsed()) % 10 === 0) persist(); }, 1000);
    document.addEventListener('visibilitychange', persist, { once: true });
    window.addEventListener('hashchange', () => { watch.stop(); if (s && !s.done) persist(); }, { once: true });

    function itemQ(it) { return it.q ? P.qIndex.get(it.q) : null; }
    function show() {
      const it = s.items[s.pos], q = itemQ(it), set = it.set ? P.sIndex.get(it.set) : it.cr ? P.sIndex.get(it.cr) : null;
      const n = s.items.length, ans = q ? s.answers[q.id] : null, isTutorShown = q && s.mode === 'tutor' && ans != null;
      $('#qbPos').textContent = (set && s.level > 1 ? 'Case ' + (it.si + 1) + ' · ' : '') + 'Q ' + (s.pos + 1) + ' of ' + n;
      $('#qbProg').style.width = (Object.keys(s.answers).length + Object.keys(s.cr).length) / n * 100 + '%';
      const flagId = q ? q.id : 'cr:' + it.cr + ':' + it.i;
      $('#qbFlag').setAttribute('aria-pressed', !!m.flags[flagId]);
      $('#qbPrev').disabled = s.pos === 0;
      $('#qbNext').textContent = s.pos === n - 1 ? 'Finish' : 'Next →';
      let h = '';
      if (set) {
        /* open on a case's first question; after that folded, so the question sits near the top, unless you keep it open */
        const open = it.sj === 0 ? s.caseOpen !== false : s.caseOpen === true;
        h += '<details class="qb-case"' + (open ? ' open' : '') + '><summary><span>Case · ' + esc(set.title || '') + '</span><span class="muted small">' + (it.sj + 1) + ' of ' + it.sn + '</span></summary><div class="qb-case-body">' + vignetteHtml(set) + '</div></details>';
      }
      if (q) {
        const meta = '<div class="qb-meta">' + '<span class="chip">' + esc(subj(q.subject).short) + '</span>' + (topic(q.topic) ? '<span class="chip plain">' + esc(topic(q.topic).title) + '</span>' : '') + '</div>';
        h += '<div class="qb-q">' + (s.mode === 'tutor' ? meta : '') + '<p class="qb-stem">' + esc(q.stem) + '</p><div class="qb-opts">' +
          order(q).map((k, pos) => {
            const o = q.options[k], picked = ans === k;
            let cls = picked ? ' picked' : '';
            if (isTutorShown) cls += o.correct ? ' right' : picked ? ' wrong' : '';
            return '<button type="button" class="qb-opt' + cls + '" data-k="' + k + '"' + (isTutorShown ? ' disabled' : '') + ' aria-pressed="' + picked + '"><span class="l">' + LETTERS[pos] + '</span><span class="t">' + esc(o.text) + '</span></button>';
          }).join('') + '</div><div class="qb-fb" aria-live="polite">' + (isTutorShown ? feedback(q, ans) + (q.set ? '' : TM.answerLine(s.times[q.id], TM.paceOf(q.level))) : '') + '</div></div>';
      } else {
        const c = set.cr[it.i], txt = s.cr[flagId] || '', rev = s.mode === 'tutor' && s.revealed[flagId];
        h += '<div class="qb-q qb-essay"><p class="qb-stem">' + esc(c.prompt) + ' <span class="muted small">(' + c.points + ' points)</span></p>' +
          '<label class="sr" for="qbCr">Your answer</label><textarea id="qbCr" class="qb-cr" rows="7" placeholder="Write your answer as you would on the exam: short lines, numbers shown.">' + esc(txt) + '</textarea>' +
          (s.mode === 'tutor' ? (rev ? essayMarking(s, flagId, c) : '<button class="btn" id="qbReveal">Show the model answer and mark yours</button>') : '<p class="small muted">The model answer and marking guide appear with your results.</p>') + '</div>';
      }
      $('#qbStage').innerHTML = h;
      watch.on(isTutorShown || (!q && s.mode === 'tutor' && s.revealed[flagId]) ? null : flagId);   /* reading the answer is not answering time */
      /* remember only what the reader chose (a click fires before the panel changes state) */
      const det = $('.qb-case'); if (det) $('summary', det).addEventListener('click', () => { s.caseOpen = !det.open; save(); });
      $$('.qb-opt').forEach(b => b.addEventListener('click', () => pick(q, +b.dataset.k)));
      const ta = $('#qbCr'); if (ta) ta.addEventListener('input', () => {
        s.cr[flagId] = ta.value;
        if (s.crAI && s.crAI[flagId]) { delete s.crAI[flagId]; const box = $('#qbStage .qb-model'); if (box) { box.outerHTML = essayMarking(s, flagId, set.cr[it.i]); wireMarks(s, $('#qbStage .qb-model')); } }   /* that estimate was of the earlier words */
        save();
      });
      const rv = $('#qbReveal'); if (rv) rv.addEventListener('click', () => { s.revealed[flagId] = true; save(); show(); });
      wireMarks(s, $('#qbStage'));
      dots();
      window.scrollTo(0, 0);
    }
    function pick(q, k) {
      s.answers[q.id] = k; watch.tick();
      if (s.mode === 'tutor') {
        const o = q.options[k];
        window.Store.record('qs', storeId(q), !!o.correct, o.tag, s.times[q.id]);
        s.recorded = s.recorded || {}; s.recorded[q.id] = true;
      }
      persist(); show();
    }
    function dots() {
      $('#qbDots').innerHTML = s.items.map((it, k) => {
        const id = it.q || ('cr:' + it.cr + ':' + it.i), a = it.q ? s.answers[it.q] != null : !!(s.cr[id] || '').trim();
        const newCase = s.level > 1 && k > 0 && it.si !== s.items[k - 1].si;
        return (newCase ? '<span class="qb-case-gap" aria-hidden="true"></span>' : '') + '<button class="qb-dot' + (a ? ' ans' : '') + (m.flags[id] ? ' flag' : '') + (k === s.pos ? ' cur' : '') + '" data-go="' + k + '" aria-label="Question ' + (k + 1) + (a ? ', answered' : '') + (m.flags[id] ? ', flagged' : '') + '">' + (k + 1) + '</button>';
      }).join('');
      $$('[data-go]').forEach(b => b.addEventListener('click', () => { s.pos = +b.dataset.go; toggleNav(false); persist(); show(); }));
    }
    function toggleNav(open) { const nav = $('#qbNav'); nav.hidden = !open; $('#qbNavBtn').setAttribute('aria-expanded', open); }
    $('#qbNavBtn').addEventListener('click', () => toggleNav($('#qbNav').hidden));
    $('#qbPrev').addEventListener('click', () => { if (s.pos > 0) { s.pos--; persist(); show(); } });
    $('#qbNext').addEventListener('click', () => { if (s.pos < s.items.length - 1) { s.pos++; persist(); show(); } else confirmFinish(); });
    $('#qbFlag').addEventListener('click', () => {
      const it = s.items[s.pos], id = it.q || ('cr:' + it.cr + ':' + it.i);
      if (m.flags[id]) delete m.flags[id]; else m.flags[id] = Date.now();
      save(); $('#qbFlag').setAttribute('aria-pressed', !!m.flags[id]); dots();
    });
    $('#qbSubmitTop').addEventListener('click', confirmFinish);
    function confirmFinish() {
      const un = mcItems.filter(i => s.answers[i.q] == null).length;
      const fl = s.items.filter(i => m.flags[i.q || ('cr:' + i.cr + ':' + i.i)]).length;
      const msg = (un ? un + ' unanswered. ' : '') + (fl ? fl + ' flagged. ' : '') + 'Finish and see your results?';
      if (!un && !fl && s.pos === s.items.length - 1) { finish(false); return; }
      if (window.confirm(msg)) finish(false);
    }
    function finish(timeUp) {
      persist(); watch.stop(); stopTick();
      s.recorded = s.recorded || {};
      let right = 0;
      mcItems.forEach(it => {
        const q = P.qIndex.get(it.q), a = s.answers[it.q];
        const ok = a != null && q.options[a].correct; if (ok) right++;
        if (!s.recorded[q.id] && a != null) { window.Store.record('qs', storeId(q), !!ok, q.options[a].tag, s.times[q.id]); s.recorded[q.id] = true; }
        else if (!s.recorded[q.id] && a == null && s.kind === 'mock') { window.Store.record('qs', storeId(q), false, null); s.recorded[q.id] = true; }
      });
      s.score = { right, total: mcItems.length, pct: pct(right, mcItems.length) };
      s.done = true; s.finished = Date.now(); s.timeUp = !!timeUp; save();
      document.body.classList.remove('qb-focus');
      location.hash = '#/qbank/results/' + s.id;
    }
    show(); clock();
  }
  function feedback(q, k) {
    const o = q.options[k];
    return (o.correct ? '<div class="callout ok"><span class="tag">Right</span><br>' + esc(q.explain) + '</div>'
      : '<div class="callout bad"><span class="tag">' + esc(MISTAKES()[o.tag] || 'Not quite') + '</span><br>' + esc(o.why || '') + '<br><br>' + esc(q.explain) + '</div>') +
      (window.Turn && window.Turn.taughtLink(q) ? '<p style="margin-top:14px">' + window.Turn.taughtLink(q, !o.correct) + '</p>' : q.topic ? '<p class="small" style="margin-top:8px">' + (o.correct ? topicLink(q.topic) : topicLink(q.topic, 'Practise it on its page', q)) + '</p>' : '') +
      (o.correct ? '' : '<button type="button" class="btn small ask-why" data-ask-why="bank" data-qid="' + esc(q.id) + '" data-pick="' + k + '">Ask AI to explain my mistake</button>');
  }
  function essayMarking(s, key, c) {
    const marks = s.crMarks[key] || [], ai = (s.crAI || {})[key];
    return '<div class="qb-model"><p class="eyebrow">Model answer</p><div class="qb-model-txt">' + esc(c.model).replace(/\n/g, '<br>') + '</div>' +
      '<p class="eyebrow" style="margin-top:12px">Mark your answer</p><div data-em="' + esc(key) + '">' + (window.EssayMark ? window.EssayMark.bar(ai) : '') + '</div><ul class="qb-guide">' + c.guide.map((g, k) => '<li><label><input type="checkbox" data-mark="' + esc(key) + '" data-k="' + k + '"' + (ptsOf(g, marks[k]) === g.pts ? ' checked' : '') + '><span><b>' + g.pts + ' pt' + (g.pts === 1 ? '' : 's') + '</b> ' + esc(g.text) + (window.EssayMark ? window.EssayMark.note(ai, k) : '') + '</span></label></li>').join('') + '</ul>' +
      '<p class="small muted" data-markout="' + esc(key) + '">' + markSum(c, marks, ai) + '</p></div>';
  }
  /* a mark is true for all of a point, or a number when the AI marker gave part of it */
  const ptsOf = (g, m) => m === true ? g.pts : +m || 0;
  const crSum = (c, marks) => c.guide.reduce((a, g, k) => a + ptsOf(g, marks[k]), 0);
  const markSum = (c, marks, ai) => ai && c.guide.every((g, k) => ptsOf(g, marks[k]) === ai.points[k].got) ? '' : 'You gave yourself ' + crSum(c, marks) + ' of ' + c.points + ' points.';
  function wireMarks(s, root) {
    $$('[data-mark]', root).forEach(cb => cb.addEventListener('change', () => {
      const key = cb.dataset.mark, k = +cb.dataset.k, arr = s.crMarks[key] = s.crMarks[key] || [];
      arr[k] = cb.checked; save();
      const [, sid, i] = key.split(':'), c = QB().sIndex.get(sid).cr[+i];
      const out = root.querySelector('[data-markout="' + key + '"]'); if (out) out.textContent = markSum(c, arr, (s.crAI || {})[key]);
    }));
    $$('[data-em]', root).forEach(el => {
      const key = el.dataset.em, [, sid, i] = key.split(':'), c = QB().sIndex.get(sid).cr[+i];
      if (window.EssayMark) window.EssayMark.wire(el, { input: () => ({ prompt: c.prompt, model: c.model, guide: c.guide, essay: s.cr[key] || '' }), done: ai => {
        s.crAI = s.crAI || {}; s.crAI[key] = ai; s.crMarks[key] = ai.points.map(p => p.got === p.of ? true : p.got); save();
        const box = el.closest('.qb-model'); if (!box) return;
        box.outerHTML = essayMarking(s, key, c); wireMarks(s, root.querySelector('[data-em="' + key + '"]').parentNode);
      } });
    });
  }

  /* ---------- results ---------- */
  function viewResults(id) {
    const s = load().sessions[id], P = QB();
    if (!s) return '<div class="wrap"><header class="page-head"><h1>Those results aren’t here</h1><p class="lede"><a href="#/qbank">Back to the question bank</a>.</p></header></div>';
    document.title = 'Results · ' + s.title;
    const mc = s.items.filter(i => i.q).map(i => ({ it: i, q: P.qIndex.get(i.q) }));
    const by = {}, byT = {};
    mc.forEach(({ q }) => {
      const a = s.answers[q.id], ok = a != null && q.options[a].correct;
      const B = by[q.subject] = by[q.subject] || { r: 0, n: 0 }; B.n++; if (ok) B.r++;
      if (q.topic) { const T = byT[q.topic] = byT[q.topic] || { r: 0, n: 0 }; T.n++; if (ok) T.r++; }
    });
    const essays = s.items.filter(i => i.cr), TR = window.Timing.session(s, P);
    const crPts = essays.reduce((a, i) => a + P.sIndex.get(i.cr).cr[i.i].points, 0);
    const crGot = essays.reduce((a, i) => { const c = P.sIndex.get(i.cr).cr[i.i], mk = s.crMarks['cr:' + i.cr + ':' + i.i] || []; return a + crSum(c, mk); }, 0), crAI = essays.filter(i => (s.crAI || {})['cr:' + i.cr + ':' + i.i]).length;
    const missed = mc.filter(({ q }) => { const a = s.answers[q.id]; return a == null || !q.options[a].correct; });
    const band = s.score.pct >= 70 ? 'ok' : s.score.pct >= 60 ? 'mid' : 'low';
    const weakT = Object.keys(byT).filter(t => byT[t].r < byT[t].n).sort((a, b) => byT[a].r / byT[a].n - byT[b].r / byT[b].n).slice(0, 6);
    return '<div class="wrap qb qb-results">' +
      '<ol class="crumbs" aria-label="Breadcrumb"><li><a href="#/">Home</a></li><li><a href="#/qbank">Question bank</a></li><li><span aria-current="page">Results</span></li></ol>' +
      '<header class="qb-res-head"><p class="eyebrow">' + esc(s.title) + '</p>' +
        '<div class="qb-res-score ' + (s.score.total ? band : 'mid') + '">' + (s.score.total ? '<b>' + s.score.pct + '%</b>' : '') + '<span>' + (s.score.total ? s.score.right + ' of ' + s.score.total + ' right' : '') + (crPts ? (s.score.total ? ' · essays ' : 'Essays ') + crGot + ' of ' + crPts + ' points, ' + (crAI ? 'AI estimate' + (crAI < essays.length ? ' for ' + crAI + ' of ' + essays.length : '') : 'self-marked') : '') + '</span></div>' +
        '<p class="small muted">' + (s.timeUp ? 'Time ran out. ' : '') + 'Time used ' + mmss(s.elapsed) + (s.limit ? ' of ' + mmss(s.limit) : '') + '. ' + (s.kind === 'mock' ? 'There is no published pass mark; many candidates aim for 70% or more on mocks.' : '') + '</p>' +
        '<div class="btn-row">' + (window.Turn ? window.Turn.finish(s) : '') + (missed.length ? '<button class="btn' + (s.from ? '' : ' primary') + '" id="qbRetry">Retry the ' + plural(missed.length, 'miss', 'misses') + '</button>' : '') + '<a class="btn" href="#/qbank">Back to the question bank</a><a class="btn" href="#/review">Your review list</a></div>' +
      '</header>' +
      (s.short ? '<p class="callout info small">The pool ran short in one subject, so ' + s.short + ' of this mock’s places were filled from the session’s other subjects.</p>' : '') +
      '<div class="qb-grid section">' +
        '<section class="panel"><h2>By subject</h2><div class="qb-bars">' + Object.keys(by).sort((a, b) => by[a].r / by[a].n - by[b].r / by[b].n).map(k => { const v = pct(by[k].r, by[k].n); return '<div class="qb-bar"><span class="l">' + esc(subj(k).short) + '</span><span class="track"><i style="width:' + v + '%" class="' + (v >= 70 ? 'ok' : v >= 55 ? 'mid' : 'low') + '"></i></span><span class="v">' + by[k].r + '/' + by[k].n + '</span></div>'; }).join('') + '</div></section>' +
        '<section class="panel"><h2>Go back over</h2>' + (weakT.length ? '<ul class="qb-weak">' + weakT.map(t => '<li><div><b>' + esc(topic(t).title) + '</b><span class="muted small"> ' + byT[t].r + ' of ' + byT[t].n + ' right</span></div><a class="btn small" href="#/topic/' + t + '">Open the topic</a></li>').join('') + '</ul>' : '<p class="empty-note">Nothing missed. Try a harder filter or a full mock.</p>') + '</section>' +
      '</div>' +
      window.Timing.resultsHtml(s, P) +
      '<section class="section"><h2>Every question</h2><p class="sub">Tap a question to see your answer, the right one and the working. Misses are on your <a href="#/review">review list</a> until you get them right twice in a row.</p>' +
      '<div class="qb-filter btn-row"><button class="btn small" data-show="all" aria-pressed="true">All</button><button class="btn small" data-show="miss" aria-pressed="false">Missed only</button>' + (TR && TR.slow ? '<button class="btn small" data-show="slow" aria-pressed="false">Past exam pace</button>' : '') + '</div>' +
      '<ol class="qb-review" id="qbReview">' + s.items.map((it, k) => reviewItem(s, it, k, TR)).join('') + '</ol></section></div>';
  }
  function reviewItem(s, it, k, TR) {
    const P = QB(), slow = TR && TR.rows[k].slow ? 1 : 0, took = window.Timing.rowTag(TR, k);
    if (it.cr) {
      const set = P.sIndex.get(it.cr), c = set.cr[it.i], key = 'cr:' + it.cr + ':' + it.i;
      return '<li class="qb-ri essay" data-miss="0" data-slow="' + slow + '"><details><summary><span class="n">' + (k + 1) + '</span><span class="st">✎</span><span class="tx">' + esc(c.prompt) + '</span>' + took + '</summary>' +
        '<div class="qb-ri-body"><details class="qb-case"><summary>Case · ' + esc(set.title || '') + '</summary><div class="qb-case-body">' + vignetteHtml(set) + '</div></details>' +
        '<p class="eyebrow">Your answer</p><div class="qb-yours">' + (esc(s.cr[key] || '') || '<span class="muted">No answer written.</span>').replace(/\n/g, '<br>') + '</div>' + essayMarking(s, key, c) + (set.topic ? '<p class="small">' + topicLink(set.topic) + '</p>' : '') + '</div></details></li>';
    }
    const q = P.qIndex.get(it.q), a = s.answers[q.id], ok = a != null && q.options[a].correct, set = it.set ? P.sIndex.get(it.set) : null;
    const opts = order(q).map((kk, pos) => { const o = q.options[kk]; return '<li class="' + (o.correct ? 'right' : a === kk ? 'wrong' : '') + '"><span class="l">' + LETTERS[pos] + '</span>' + esc(o.text) + (o.correct ? ' <b>✓</b>' : a === kk ? ' <b>your answer</b>' : '') + '</li>'; }).join('');
    const wrongWhy = a != null && !ok ? '<div class="callout bad small"><span class="tag">' + esc(MISTAKES()[q.options[a].tag] || 'Not quite') + '</span><br>' + esc(q.options[a].why || '') + '</div>' : a == null ? '<div class="callout bad small">Not answered.</div>' : '';
    return '<li class="qb-ri" data-miss="' + (ok ? 0 : 1) + '" data-slow="' + slow + '"><details><summary><span class="n">' + (k + 1) + '</span><span class="st ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✓' : '✕') + '</span><span class="tx">' + esc(q.stem) + '</span>' + took + '</summary>' +
      '<div class="qb-ri-body">' + (set ? '<details class="qb-case"><summary>Case · ' + esc(set.title || '') + '</summary><div class="qb-case-body">' + vignetteHtml(set) + '</div></details>' : '') +
      '<ul class="qb-ri-opts">' + opts + '</ul>' + wrongWhy + '<div class="callout info small">' + esc(q.explain) + '</div>' + (window.Turn && window.Turn.taughtLink(q) ? '<p>' + window.Turn.taughtLink(q, !ok) + '</p>' : q.topic ? '<p class="small">' + topicLink(q.topic, null, q) + '</p>' : '') + '</div></details></li>';
  }
  function wireResults(root) {
    const id = location.hash.split('/')[3], s = load().sessions[id]; if (!s) return;
    document.body.classList.remove('qb-focus');
    wireMarks(s, root);
    $$('[data-show]', root).forEach(b => b.addEventListener('click', () => {
      $$('[data-show]', root).forEach(x => x.setAttribute('aria-pressed', x === b));
      $$('.qb-ri', root).forEach(li => { li.hidden = b.dataset.show !== 'all' && li.dataset[b.dataset.show] !== '1'; });
    }));
    const r = $('#qbRetry', root);
    if (r) r.addEventListener('click', () => {
      const P = QB();
      const miss = s.items.filter(i => i.q).filter(i => { const q = P.qIndex.get(i.q), a = s.answers[q.id]; return a == null || !q.options[a].correct; });
      const items = miss.map(i => i.set ? { q: i.q, set: i.set, si: i.si, sj: i.sj, sn: i.sn } : { q: i.q });
      const ns = newSession({ kind: 'quiz', level: s.level, mode: 'tutor', items, limit: 0, title: 'Retry of your misses · ' + EXAM[s.level].name + ' · ' + plural(items.length, 'question') });
      location.hash = '#/qbank/run/' + ns.id;
    });
  }

  /* ---------- review list block and badge (used by app.js) ---------- */
  function reviewHtml() {
    const n = weakCountFast();
    return '<section class="section"><h2>From the question bank</h2>' + (n
      ? '<p class="sub">' + plural(n, 'question') + ' you missed in quizzes and mocks, not yet right twice in a row.</p><a class="btn primary" href="#/qbank?status=missed">Retry them in the question bank</a>'
      : '<p class="empty-note">No question bank misses waiting. <a href="#/qbank">Build a quiz</a> or sit a mock.</p>') + '</section>';
  }

  /* ---------- history: every session, a score trend, and unfinished ones to resume or discard ---------- */
  function viewHistory(params) {
    const m = load(), lv = [1, 2, 3].includes(+params.level) ? +params.level : 0, kind = ['quiz', 'mock'].includes(params.kind) ? params.kind : '';
    document.title = 'Your sessions · Question bank · Casework';
    const all = Object.values(m.sessions).filter(x => (!lv || x.level === lv) && (!kind || x.kind === kind));
    const done = all.filter(x => x.done).sort((a, b) => b.finished - a.finished);
    const open = all.filter(x => !x.done).sort((a, b) => b.created - a.created);
    const chip = (label, q, on) => '<a class="chip' + (on ? ' on' : '') + '" href="#/qbank/history' + (q ? '?' + q : '') + '"' + (on ? ' aria-current="true"' : '') + '>' + label + '</a>';
    const qs = (l, k) => [l ? 'level=' + l : '', k ? 'kind=' + k : ''].filter(Boolean).join('&');
    const d = t => new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
    const mins = sec => sec >= 3600 ? Math.floor(sec / 3600) + ' h ' + Math.round(sec % 3600 / 60) + ' min' : Math.max(1, Math.round(sec / 60)) + ' min';
    const avg = done.length ? Math.round(done.reduce((a, x) => a + x.score.pct, 0) / done.length) : null;
    const last5 = done.slice(0, 5), prev5 = done.slice(5, 10);
    const avgOf = l => l.length ? Math.round(l.reduce((a, x) => a + x.score.pct, 0) / l.length) : null;
    const trendTxt = last5.length && prev5.length ? (avgOf(last5) - avgOf(prev5) >= 0 ? 'up ' : 'down ') + Math.abs(avgOf(last5) - avgOf(prev5)) + ' points on the five before' : '';
    return '<div class="wrap qb">' +
      '<ol class="crumbs" aria-label="Breadcrumb"><li><a href="#/">Home</a></li><li><a href="#/qbank">Question bank</a></li><li><span aria-current="page">Your sessions</span></li></ol>' +
      '<header class="qb-head"><h1>Your sessions</h1><p class="qb-lede">Every quiz and mock you have started in this browser, newest first.</p></header>' +
      '<div class="pf-chipset qb-hf" aria-label="Level">' + chip('All levels', qs(0, kind), !lv) + [1, 2, 3].map(l => chip('Level ' + ROMAN[l], qs(l, kind), lv === l)).join('') + '</div>' +
      '<div class="pf-chipset qb-hf" aria-label="Kind">' + chip('Quizzes and mocks', qs(lv, ''), !kind) + chip('Quizzes', qs(lv, 'quiz'), kind === 'quiz') + chip('Mocks', qs(lv, 'mock'), kind === 'mock') + '</div>' +
      (done.length ? '<section class="panel qb-trend" aria-labelledby="qbTrH"><div class="qb-trend-h"><h2 id="qbTrH">Score trend</h2><span class="muted small">' + plural(done.length, 'finished session') + ' · average ' + avg + '%' + (trendTxt ? ' · last five ' + trendTxt : '') + '</span></div>' + spark(done.slice(0, 30).reverse()) + '</section>' : '') +
      (open.length ? '<section class="section"><h2>Not finished</h2><ul class="qb-hist">' + open.map(x => '<li><a href="#/qbank/run/' + x.id + '"><span class="t">' + esc(x.title) + '</span><span class="muted small">Started ' + d(x.created) + ' · ' + Object.keys(x.answers).length + ' of ' + x.items.filter(i => i.q).length + ' answered</span></a>' +
        '<button type="button" class="btn small" data-discard="' + x.id + '">Discard</button></li>').join('') + '</ul></section>' : '') +
      '<section class="section"><h2>Finished</h2>' + (done.length ? '<ul class="qb-hist">' + done.map(x => '<li><a href="#/qbank/results/' + x.id + '"><span class="t">' + esc(x.title) + '</span><span class="muted small">' + d(x.finished) + ' · ' + x.score.right + ' of ' + x.score.total + ' right · ' + mins(x.elapsed || 0) + (x.timeUp ? ' · time ran out' : '') + '</span></a>' +
        '<span class="qb-score ' + (x.score.pct >= 70 ? 'ok' : x.score.pct >= 60 ? 'mid' : 'low') + '">' + x.score.pct + '%</span></li>').join('') + '</ul>'
        : '<p class="empty-note">No finished sessions ' + (lv || kind ? 'for these filters. <a href="#/qbank/history">Show all</a>.' : 'yet. <a href="#/qbank">Build a quiz</a> to start.') + '</p>') + '</section>' +
      '<p class="small muted section">Sessions are saved in this browser only. Results pages keep every answer, so you can go back to any of them.</p></div>';
  }
  /* a small line of scores, oldest on the left, with the 70% mark */
  function spark(list) {
    if (list.length < 2) return '<p class="small muted">Finish one more session to see a trend.</p>';
    const W = 600, H = 120, pad = 8, n = list.length;
    const x = i => pad + i * (W - 2 * pad) / (n - 1), y = v => H - pad - v / 100 * (H - 2 * pad);
    const pts = list.map((s, i) => x(i).toFixed(1) + ',' + y(s.score.pct).toFixed(1)).join(' ');
    return '<svg class="qb-spark" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Scores of your last ' + n + ' sessions, oldest first: ' + list.map(s => s.score.pct + '%').join(', ') + '" preserveAspectRatio="none">' +
      '<line x1="0" x2="' + W + '" y1="' + y(70) + '" y2="' + y(70) + '" class="ref"/><polyline points="' + pts + '" class="ln"/>' +
      list.map((s, i) => '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(s.score.pct).toFixed(1) + '" r="4" class="' + (s.score.pct >= 70 ? 'ok' : 'low') + '"/>').join('') + '</svg><p class="small muted qb-spark-k"><span class="k"></span> 70%, a common pass guide for practice scores</p>';
  }
  function wireHistory(root) {
    $$('[data-discard]', root).forEach(b => b.addEventListener('click', () => {
      if (b.dataset.confirm !== '1') { b.dataset.confirm = '1'; b.textContent = 'Tap again to discard'; b.classList.add('danger'); return; }
      const m = load(); delete m.sessions[b.dataset.discard]; save();
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    }));
  }

  /* ---------- routes ---------- */
  window.Routes = window.Routes || {};
  window.Routes.qbank = (parts, params) => {
    stopTick(); if (window.Turn) window.Turn.ready();
    if (parts[1] === 'run') return { html: viewRun(parts[2]), nav: 'qbank', after: root => wireRun(root) };
    document.body.classList.remove('qb-focus');
    if (parts[1] === 'results') return { html: viewResults(parts[2]), nav: 'qbank', after: root => wireResults(root) };
    if (parts[1] === 'history') return { html: viewHistory(params || {}), nav: 'qbank', after: root => wireHistory(root) };
    return { html: viewHome(params), nav: 'qbank', after: root => wireHome(root) };
  };
  window.addEventListener('hashchange', () => { if (!/^#\/qbank\/run\//.test(location.hash)) { document.body.classList.remove('qb-focus'); stopTick(); } });
  window.QBank = { weakCount: weakCountFast, reviewHtml, startQuiz, startMock, match, perf, allocate, newSession, save, _load: load };
})();
