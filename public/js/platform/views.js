/* Study platform screens: Progress and Search, plus the header search suggestions and topic-use tracking.
   Today and the calendar are in today.js.
   Registers routes on window.Routes; app.js checks that map before its own routes. Mobile first: every screen is
   laid out for a 320–430 px phone and spreads into columns from 760 px. */
(function () {
  'use strict';
  const Routes = window.Routes = window.Routes || {};
  const P = window.Progress, SRS = window.SRS, PL = window.Planner, SX = window.Search;
  const A = () => window.App;
  const esc = s => A().esc(s);
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const ROMAN = { 1: 'I', 2: 'II', 3: 'III' };
  const topic = id => window.TOPICS.find(t => t.id === id);
  const subj = id => window.SUBJECTS.find(s => s.id === id) || { short: id, name: id };
  const pct = x => x == null ? '–' : Math.round(x * 100) + '%';
  const plural = (n, w, ws) => n + ' ' + (n === 1 ? w : (ws || w + 's'));
  const dShort = t => new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
  const STATUS_CHIP = { 'not-started': 'plain', started: 'blue', 'needs-work': 'bad', solid: 'ready' };
  const statusChip = s => '<span class="chip ' + STATUS_CHIP[s] + '">' + P.STATUS[s] + '</span>';
  const crumbs = items => A().crumbs ? A().crumbs(items) : '';

  function tabs(active) {
    const t = [['today', 'Today'], ['plan', 'Calendar'], ['progress', 'Progress']];
    return '<nav class="pf-tabs" aria-label="Your study">' + t.map(([k, l]) => '<a href="#/' + k + '"' + (k === active ? ' aria-current="page"' : '') + '>' + l + '</a>').join('') + '</nav>';
  }
  function head(active, eyebrow, title, lede) {
    return '<div class="wrap pf">' + crumbs([['Home', '#/'], [title]]) +
      '<header class="pf-head"><div class="pf-title"><p class="eyebrow">' + eyebrow + '</p><h1>' + esc(title) + '</h1>' + (lede ? '<p class="pf-lede">' + lede + '</p>' : '') + '</div>' + tabs(active) + '</header>';
  }
  function tile(k, v, sub, cls) { return '<div class="pf-tile' + (cls ? ' ' + cls : '') + '"><span class="k">' + k + '</span><span class="v">' + v + '</span>' + (sub ? '<span class="s">' + sub + '</span>' : '') + '</div>'; }
  function examLine() {
    const plan = P.data().plan; if (!plan || !plan.exam) return '';
    const t = PL.parseDay(plan.exam); if (!t) return '';
    const d = Math.round((t - P.dayStart(Date.now())) / 864e5);
    return d > 0 ? ' · Level ' + ROMAN[plan.level] + ' exam in ' + plural(d, 'day') : '';
  }
  function bar(parts, label) {
    const total = parts.reduce((a, p) => a + p[0], 0) || 1;
    return '<span class="pf-bar" role="img" aria-label="' + esc(label) + '">' + parts.map(p => p[0] ? '<i class="' + p[1] + '" style="width:' + (p[0] / total * 100).toFixed(2) + '%"></i>' : '').join('') + '</span>';
  }
  function statusBar(r) {
    const started = r.tried - r.solid - r.needs;
    return bar([[r.solid, 'ok'], [Math.max(0, started), 'mid'], [r.needs, 'bad'], [r.topics - r.tried, 'none']],
      r.solid + ' solid, ' + Math.max(0, started) + ' started, ' + r.needs + ' need work, ' + (r.topics - r.tried) + ' not started');
  }

  function statusText(s) {
    const bits = [];
    if (s.lTotal) bits.push(s.lRead + '/' + s.lTotal + ' sections read');
    if (s.qTotal || s.bAnswered) bits.push((s.qAnswered + s.bAnswered) + (s.bAnswered || !s.qTotal ? '' : '/' + s.qTotal) + ' questions' + (s.answers ? ' · ' + pct(s.acc) : ''));
    if (s.cTotal) bits.push(s.cKnown + '/' + s.cTotal + ' cards known');
    if (!bits.length) bits.push(s.used ? 'opened and used' : 'not started');
    return bits.join(' · ');
  }
  /* ================= Progress ================= */
  function viewProgress() {
    document.title = 'Progress · Casework';
    const now = Date.now();
    const O = P.overview(now), st = P.streak(now), boxes = SRS.boxes(now), mk = P.mistakes();
    const fc = SRS.forecast(7, now), maxF = Math.max(1, ...fc.map(x => x.count));
    const qAns = O.all.qAnswered + O.all.bAnswered, cards = window.CARDS.length, LT = P.lessonTotals();
    let h = head('progress', 'Saved in this browser' + examLine(), 'Progress', null).replace('<div class="wrap pf">', '<div class="wrap pf pfp">');
    /* the overview is the one pale-blue area: six figures without boxes */
    h += '<section class="pfp-sky" aria-label="Your progress at a glance"><div class="pf-tiles six">' +
      tile('Sections read', LT.read + '<small>/' + LT.sections.toLocaleString('en-US') + '</small>', plural(LT.finished, 'chapter') + ' finished · ' + LT.started + ' started') +
      tile('Questions', qAns, plural(O.all.answers, 'answer') + ' · ' + O.all.bAnswered + ' in the question bank') +
      tile('Accuracy', pct(O.all.acc), O.all.hits + ' right · ' + O.all.misses + ' missed') +
      tile('Cards known', O.all.cKnown + '<small>/' + cards + '</small>', (cards - boxes.unseen) + ' seen') +
      tile('Streak', plural(st.current, 'day'), 'Best ' + st.best + ' · ' + plural(st.activeDays, 'day') + ' active') +
      tile('To fix', O.all.weak, 'weak questions and cards', O.all.weak ? 'warn' : '') +
    '</div></section>';
    h += '<p class="pf-legend"><span><i class="ok"></i>Solid</span><span><i class="mid"></i>Started</span><span><i class="bad"></i>Needs work</span><span><i class="none"></i>Not started</span></p>';
    /* each level is one row with its bar and figures; its subjects fold under it (only the level being studied starts open) */
    const studying = P.studyLevel ? P.studyLevel() : 0;
    h += '<div class="pf-levels">' + O.levels.map(L => '<details class="pf-level-d"' + (L.n === studying ? ' open' : '') + '><summary><span class="pfp-lv">Level ' + ROMAN[L.n] + '</span>' +
      '<span class="pfp-lvmeta tnum">' + (L.lTotal ? L.lRead + '/' + L.lTotal.toLocaleString('en-US') + ' sections read · ' : '') + L.tried + '/' + L.topics + ' topics started · ' + L.solid + ' solid · ' + pct(L.acc) + ' right · ' + L.cKnown + '/' + L.cTotal + ' cards</span>' +
      statusBar(L) + '</summary>' +
      '<div class="pf-subs">' + L.subjects.map(S => subjRow(S, L.n)).join('') + '</div><p class="pfp-lvlink"><a class="pf-link" href="#/level/' + L.n + '">All Level ' + ROMAN[L.n] + ' topics</a></p></details>').join('') + '</div>';
    /* weak areas + mistakes */
    const weak = P.weakAreas(now, 6);
    const mkTotal = Object.values(mk).reduce((a, b) => a + b, 0);
    h += '<div class="pf-grid">';
    h += '<section class="pf-card"><div class="pf-card-h"><h2>Weakest topics</h2></div>' + (weak.length ? '<ol class="pf-list num">' + weak.map(s => { const t = topic(s.id); return '<li><a class="pf-item" href="#/topic/' + t.id + (s.qTotal ? '/practice' : '') + '"><span class="t">' + esc(t.title) + '</span><span class="m">' + ROMAN[t.level] + ' · ' + esc(s.why) + '</span></a></li>'; }).join('') + '</ol>'
      : '<p class="pf-p">No weak topics yet. They show here when you miss questions or cards.</p>') + '</section>';
    h += '<section class="pf-card"><div class="pf-card-h"><h2>What goes wrong</h2></div>' + (mkTotal ? '<div class="pf-hbars">' + Object.keys(window.MISTAKES).map(k => '<div class="hb"><span class="l">' + esc(window.MISTAKES[k]) + '</span><span class="b"><i style="width:' + ((mk[k] || 0) / mkTotal * 100).toFixed(1) + '%"></i></span><span class="n tnum">' + (mk[k] || 0) + '</span></div>').join('') + '</div><p class="pf-note">Every wrong answer to a practice question, by the mistake it most likely came from.</p>'
      : '<p class="pf-p">Wrong answers are tagged as a wrong input, wrong formula, wrong sign or misread case, and counted here.</p>') + '</section>';
    /* activity */
    h += '<section class="pf-card"><div class="pf-card-h"><h2>Last 12 weeks</h2><span class="pf-meta">' + plural(Object.keys(st.counts).filter(k => P.dayStart(new Date(k + 'T00:00:00').getTime()) >= P.addDays(P.dayStart(now), -83)).length, 'active day') + '</span></div>' + heatmap(st.counts, now) + '</section>';
    /* boxes */
    const bmax = Math.max(1, boxes.unseen, ...boxes.counts);
    h += '<section class="pf-card"><div class="pf-card-h"><h2>Flashcard boxes</h2><a class="pf-link" href="#/flashcards?mode=due">Review due</a></div><div class="pf-boxes">' +
      [['New', boxes.unseen]].concat(boxes.counts.map((n, i) => [i === 0 ? 'Learning' : SRS.INTERVALS[i] + 'd', n])).map(([l, n]) => '<div class="bx"><span class="n tnum">' + n + '</span><i style="height:' + Math.round(n / bmax * 100) + '%"></i><span class="d">' + l + '</span></div>').join('') +
      '</div><p class="pf-note">A card moves one box up each time you know it when it is due, and back to Learning when you miss it. Labels show how long until it comes back' + (P.data().plan ? ', and always before your exam' : '') + '.</p>' +
      '<h3 class="pf-h3">Due this week</h3><div class="pf-fore" aria-label="Cards due over the next 7 days">' + fc.map(x => '<div class="f"><span class="n">' + x.count + '</span><i style="height:' + Math.round(x.count / maxF * 100) + '%"></i><span class="d">' + new Date(x.day).toLocaleDateString(undefined, { weekday: 'narrow' }) + '</span></div>').join('') + '</div>' +
      '<div class="pf-row"><label for="pfNew">New cards a day</label><select id="pfNew" class="pf-sel">' + [0, 5, 10, 15, 20, 30].map(n => '<option' + (n === SRS.newPerDay() ? ' selected' : '') + '>' + n + '</option>').join('') + '</select></div></section>';
    h += '</div>';
    /* move progress */
    h += '<section class="pf-card pf-move"><div class="pf-card-h"><h2>Move your progress</h2></div><p class="pf-p">There is no sign-in, so progress stays in this browser. Download it as a file and load it on your other device. The file holds the lesson sections you have read, your answers, flashcards, plan, quizzes and notes.</p>' +
      '<div class="btn-row"><button class="btn small" id="pfExport">Download progress</button><label class="btn small" for="pfImport">Load a progress file</label><input type="file" id="pfImport" accept="application/json,.json" class="sr"></div><p class="pf-note" id="pfMoveMsg" aria-live="polite"></p></section>';
    h += '</div>';
    return { html: h, nav: 'study', after: root => {
      $('#pfNew', root).addEventListener('change', e => P.setting('newPerDay', +e.target.value));
      $('#pfExport', root).addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(P.exportAll(), null, 1)], { type: 'application/json' });
        download(blob, 'casework-progress-' + P.dayKey(Date.now()) + '.json');
        $('#pfMoveMsg', root).textContent = 'Downloaded. Open this site on your other device, then use “Load a progress file”.';
      });
      $('#pfImport', root).addEventListener('change', e => {
        const f = e.target.files[0]; if (!f) return;
        f.text().then(txt => {
          P.importAll(JSON.parse(txt));
          $('#pfMoveMsg', root).textContent = 'Loaded. Reloading…';
          setTimeout(() => location.reload(), 400);
        }).catch(err => { $('#pfMoveMsg', root).textContent = 'That file didn’t load: ' + (err.message || 'unreadable file') + '. Nothing was changed.'; });
      });
    } };
  }
  function subjRow(S, level) {
    return '<details class="pf-sub"><summary><span class="nm">' + esc(S.short) + '</span>' + statusBar(S) +
      '<span class="nums tnum"><b>' + S.tried + '/' + S.topics + '</b><span>' + pct(S.acc) + '</span>' + (S.weak ? '<span class="wk">' + S.weak + ' weak</span>' : '<span class="nil">0 weak</span>') + '</span></summary>' +
      '<ul class="pf-topics">' + S.list.map(s => { const t = topic(s.id); return '<li><a href="#/topic/' + t.id + '">' + esc(t.title) + '</a>' + statusChip(s.status) + '<span class="m tnum">' + statusText(s) + '</span></li>'; }).join('') + '</ul></details>';
  }
  function heatmap(counts, now) {
    const end = P.dayStart(now), dow = (new Date(end).getDay() + 6) % 7; /* Monday = 0 */
    const start = P.addDays(end, -(7 * 11 + dow));
    let cells = '';
    for (let t = start; t <= end; t = P.addDays(t, 1)) {
      const n = counts[P.dayKey(t)] || 0, lv = n === 0 ? 0 : n < 5 ? 1 : n < 15 ? 2 : n < 30 ? 3 : 4;
      cells += '<i class="l' + lv + '" title="' + dShort(t) + ': ' + n + '"></i>';
    }
    return '<div class="pf-heat" role="img" aria-label="Activity over the last 12 weeks">' + cells + '</div><p class="pf-legend small"><span>Less</span><span class="heat-key"><i class="l0"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i></span><span>More</span></p>';
  }
  function download(blob, name) {
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  /* ================= Search ================= */
  const KIND = { lesson: 'Lesson', topic: 'Practice', card: 'Flashcard', question: 'Question' };
  const POPULAR = ['duration', 'WACC', 'goodwill', 'put-call parity', 'residual income', 'GIPS', 'regression', 'immunisation', 'deferred tax', 'CDS'];
  function viewSearch(parts, params) {
    document.title = 'Search · Casework';
    const q = params.q || '', kind = params.kind || '', level = +params.level || 0;
    let h = '<div class="wrap pf">' + crumbs([['Home', '#/'], ['Search']]) +
      '<header class="pf-head"><div class="pf-title"><h1>Search</h1></div></header>' +
      '<form class="pf-search" role="search" id="sxForm"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
      '<input type="search" name="q" id="sxQ" autocomplete="off" aria-label="Search lessons, practice, flashcards and questions" placeholder="Try duration, WACC or level 2 goodwill" value="' + esc(q) + '"></form>' +
      '<div class="pf-filters"><div class="pf-chipset" role="group" aria-label="Show" id="sxKind"></div><div class="seg pf-lvseg" role="group" aria-label="Level" id="sxLevel">' +
      [0, 1, 2, 3].map(n => '<button type="button" data-lv="' + n + '" aria-pressed="' + (level === n) + '">' + (n ? ROMAN[n] : 'All') + '</button>').join('') + '</div></div>' +
      '<div id="sxOut" aria-live="polite"></div></div>';
    return { html: h, nav: 'search', after: root => {
      const st = { q, kind, level, shown: 30 };
      const input = $('#sxQ', root);
      const draw = () => {
        const all = SX.search(st.q, { level: st.level || null });
        const list = all.results.filter(r => !st.kind || r.d.kind === st.kind);
        const n = all.results.length;
        $('#sxKind', root).innerHTML = [['', 'All', n], ['lesson', 'Lessons', all.counts.lesson], ['topic', 'Practice', all.counts.topic], ['card', 'Flashcards', all.counts.card], ['question', 'Questions', all.counts.question]]
          .map(([k, l, c]) => '<button type="button" class="chip' + (st.kind === k ? ' on' : '') + '" data-kind="' + k + '" aria-pressed="' + (st.kind === k) + '">' + l + (all.terms.length ? ' <b class="tnum">' + c + '</b>' : '') + '</button>').join('');
        $$('[data-kind]', root).forEach(b => b.addEventListener('click', () => { st.kind = b.dataset.kind; st.shown = 30; sync(); draw(); }));
        if (!all.terms.length) {
          $('#sxOut', root).innerHTML = '<p class="pf-p">Search every lesson, practice page, flashcard and question. Shorthand works too: FCFF, YTM, OAS, IPS.</p><div class="pf-chipset">' + POPULAR.map(p => '<button type="button" class="chip" data-pop="' + esc(p) + '">' + esc(p) + '</button>').join('') + '</div>';
          $$('[data-pop]', root).forEach(b => b.addEventListener('click', () => { input.value = st.q = b.dataset.pop; sync(); draw(); }));
          return;
        }
        if (!list.length) {
          $('#sxOut', root).innerHTML = '<p class="empty-note">Nothing matches “' + esc(st.q) + '”' + (st.level ? ' at Level ' + ROMAN[st.level] : '') + (st.kind ? ' in ' + (st.kind === 'topic' ? 'practice' : esc(KIND[st.kind].toLowerCase()) + 's') : '') + '. Try fewer words' + (st.level || st.kind ? ' or clear the filters' : '') + '.</p>';
          return;
        }
        $('#sxOut', root).innerHTML = '<p class="pf-meta">' + plural(list.length, 'result') + (all.level && !st.level ? ' at Level ' + ROMAN[all.level] : '') + '</p><ul class="sx-list">' + list.slice(0, st.shown).map(r => resultRow(r.d, all.terms)).join('') + '</ul>' +
          (list.length > st.shown ? '<button type="button" class="btn small pf-wide" id="sxMore">Show ' + Math.min(30, list.length - st.shown) + ' more</button>' : '');
        const more = $('#sxMore', root); if (more) more.addEventListener('click', () => { st.shown += 30; draw(); });
      };
      const sync = () => {
        const p = []; if (st.q) p.push('q=' + encodeURIComponent(st.q)); if (st.kind) p.push('kind=' + st.kind); if (st.level) p.push('level=' + st.level);
        try { history.replaceState(null, '', '#/search' + (p.length ? '?' + p.join('&') : '')); } catch (e) { /* sandboxed preview */ }
      };
      let timer = null;
      input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => { st.q = input.value.trim(); st.shown = 30; sync(); draw(); }, 120); });
      $('#sxForm', root).addEventListener('submit', e => { e.preventDefault(); st.q = input.value.trim(); sync(); draw(); input.blur(); });
      $$('[data-lv]', root).forEach(b => b.addEventListener('click', () => { st.level = +b.dataset.lv; $$('[data-lv]', root).forEach(x => x.setAttribute('aria-pressed', String(x === b))); sync(); draw(); }));
      draw();
      if (!q && window.matchMedia('(min-width: 861px)').matches) input.focus();
    } };
  }
  function resultRow(d, terms) {
    const t = d.topic ? topic(d.topic) : (d.kind === 'topic' ? topic(d.id) : null);
    const meta = [KIND[d.kind], d.level ? 'Level ' + ROMAN[d.level] : '', subj(d.subject).short].filter(Boolean).join(' · ');
    const sub = d.kind === 'question' ? (t ? 'In ' + t.title : '') : SX.snippet(d.sub, terms, 150);
    return '<li><a class="sx-row k-' + d.kind + '" href="' + SX.href(d) + '"><span class="m">' + esc(meta) + '</span><span class="t">' + SX.highlight(d.kind === 'topic' ? d.title : SX.snippet(d.title, terms, 160), terms, esc) + '</span>' +
      (sub ? '<span class="d">' + (d.kind === 'question' ? esc(sub) : SX.highlight(sub, terms, esc)) + '</span>' : '') + '</a></li>';
  }

  /* ---------- header suggestions ---------- */
  let pop = null, popForm = null, sel = -1, items = [];
  function closePop() { if (pop) { pop.remove(); pop = null; popForm = null; sel = -1; items = []; } }
  function openPop(form, q) {
    const res = SX.search(q, { limit: 7 });
    if (!res.terms.length) { closePop(); return; }
    if (!pop || popForm !== form) { closePop(); pop = document.createElement('div'); pop.className = 'sx-pop'; pop.id = 'sxPop' + Math.random().toString(36).slice(2, 6); pop.setAttribute('role', 'listbox'); form.appendChild(pop); popForm = form; }
    items = res.results.map(r => ({ href: SX.href(r.d), d: r.d }));
    const total = SX.search(q).results.length;
    items.push({ href: '#/search?q=' + encodeURIComponent(q), all: true });
    sel = -1;
    pop.innerHTML = (res.results.length ? '' : '<p class="sx-none">No match for “' + esc(q) + '”</p>') + items.map((it, i) => it.all
      ? '<a role="option" id="' + pop.id + '-' + i + '" class="sx-opt all" href="' + it.href + '">See all ' + total + ' results</a>'
      : '<a role="option" id="' + pop.id + '-' + i + '" class="sx-opt" href="' + it.href + '"><span class="k">' + KIND[it.d.kind] + (it.d.level ? ' · ' + ROMAN[it.d.level] : '') + '</span><span class="t">' + SX.highlight(SX.snippet(it.d.title, res.terms, 90), res.terms, esc) + '</span></a>').join('');
    const input = form.querySelector('input[name=q]');
    input.setAttribute('aria-controls', pop.id); input.setAttribute('aria-expanded', 'true');
  }
  function move(dir) {
    if (!pop || !items.length) return;
    sel = (sel + dir + items.length) % items.length;
    $$('.sx-opt', pop).forEach((a, i) => a.setAttribute('aria-selected', String(i === sel)));
    const input = popForm.querySelector('input[name=q]'); input.setAttribute('aria-activedescendant', pop.id + '-' + sel);
  }
  document.addEventListener('input', e => {
    const input = e.target;
    if (!input.matches || !input.matches('form[data-search] input[name=q]')) return;
    const v = input.value.trim();
    if (v.length < 2) { closePop(); return; }
    openPop(input.form, v);
  });
  document.addEventListener('keydown', e => {
    const t = e.target;
    if (t.matches && t.matches('form[data-search] input[name=q]') && pop) {
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'Enter' && sel >= 0) { e.preventDefault(); const h = items[sel].href; closePop(); t.blur(); location.hash = h; }
      else if (e.key === 'Escape') { closePop(); }
      return;
    }
    if (e.key === '/' && !/INPUT|SELECT|TEXTAREA/.test(t.tagName) && !e.metaKey && !e.ctrlKey) {
      const vis = $$('form[data-search] input[name=q]').find(i => i.offsetParent !== null);
      if (vis) { e.preventDefault(); vis.focus(); }
      else if (location.hash.indexOf('#/search') !== 0) { e.preventDefault(); location.hash = '#/search'; }
    }
  });
  document.addEventListener('focusout', e => { if (pop && popForm && popForm.contains(e.target)) setTimeout(() => { if (popForm && !popForm.contains(document.activeElement)) closePop(); }, 150); });
  document.addEventListener('click', e => { if (pop && !(popForm && popForm.contains(e.target))) closePop(); else if (e.target.closest && e.target.closest('.sx-opt')) setTimeout(() => { closePop(); const i = document.activeElement; if (i && i.blur) i.blur(); }, 0); });
  window.addEventListener('hashchange', closePop);

  /* ---------- topic use: typing or pressing buttons inside a topic counts as trying it ---------- */
  const useHandler = e => {
    const m = location.hash.match(/^#\/topic\/([\w-]+)/); if (!m) return;
    const el = e.target; if (!el.closest || !el.closest('.topic-main')) return;
    if (e.type === 'click' && !el.closest('button, .opt, summary, [role=button]')) return;
    if (topic(m[1])) P.markUsed(m[1]);
  };
  document.addEventListener('input', useHandler, true);
  document.addEventListener('click', useHandler, true);

  Routes.progress = viewProgress;
  Routes.search = viewSearch;
  window.PlatformViews = { tabs };
})();
