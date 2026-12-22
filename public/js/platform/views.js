/* Study platform screens: Today, Progress, Plan and Search, plus the header search suggestions and topic-use tracking.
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
  const fmtH = h => {
    if (h >= 10) return Math.round(h) + ' h';
    const m = Math.round(h * 4) * 15;
    if (m < 60) return Math.max(15, m) + ' min';
    return Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + (m % 60) + ' min' : '');
  };
  const dShort = t => new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
  const dLong = t => new Date(t).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
  const range = (a, b) => {
    try { return new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'short' }).formatRange(new Date(a), new Date(b)); }
    catch (e) { return dShort(a) + ' – ' + dShort(b); }
  };
  const STATUS_CHIP = { 'not-started': 'plain', started: 'blue', 'needs-work': 'bad', solid: 'ready' };
  const statusChip = s => '<span class="chip ' + STATUS_CHIP[s] + '">' + P.STATUS[s] + '</span>';
  const crumbs = items => A().crumbs ? A().crumbs(items) : '';

  function tabs(active) {
    const t = [['today', 'Today'], ['progress', 'Progress'], ['plan', 'Study plan']];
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

  /* ================= Today ================= */
  function viewToday() {
    document.title = 'Today · Casework';
    const now = Date.now();
    const O = P.overview(now), st = P.streak(now);
    const Q = SRS.queue(window.CARDS, now, { preferTopics: triedMap(O) });
    const dueN = Q.list.length;
    const plan = P.data().plan;
    const weak = P.weakAreas(now, 4, plan && +plan.level);
    const weakQ = window.QUESTIONS.filter(q => window.Store.isWeak(window.Store.get('qs', q.id))).length;
    const fc = SRS.forecast(7, now), maxF = Math.max(1, ...fc.map(x => x.count));
    let h = head('today', dLong(now) + examLine(), 'Today', null);
    h += '<div class="pf-tiles">' +
      tile('Cards due', dueN, Q.learning + ' learning · ' + Q.review + ' review · ' + Q.fresh + ' new', dueN ? 'hl' : '') +
      tile('Streak', plural(st.current, 'day'), st.current && !st.today ? 'Study today to keep it' : 'Best ' + plural(st.best, 'day'), st.current && !st.today ? 'warn' : '') +
      tile('Accuracy', pct(O.all.acc), O.all.answers ? plural(O.all.answers, 'answer') + ' so far' : 'Answer a question to start') +
      tile('Topics tried', O.all.tried + '<small>/' + O.all.topics + '</small>', O.all.solid + ' solid · ' + O.all.needs + ' need work') +
    '</div>';
    h += '<div class="pf-grid">';
    /* due cards */
    h += '<div class="stack pf-stack"><section class="pf-card"><div class="pf-card-h"><h2>Flashcards due</h2><span class="pf-count">' + dueN + '</span></div>' +
      (dueN ? '<p class="pf-p">' + [Q.learning ? Q.learning + ' you missed' : '', Q.review ? Q.review + ' to review' : '', Q.fresh ? Q.fresh + ' new' : ''].filter(Boolean).join(', ') + '. About ' + Math.max(1, Math.round(dueN * 0.4)) + ' minutes.</p>' +
        '<a class="btn primary pf-wide" href="#/flashcards?mode=due">Review ' + plural(dueN, 'card') + '</a>'
        : '<p class="pf-p">Nothing due. ' + (Q.freshLeft ? 'You have had today’s ' + Q.allowance + ' new cards, or set more below.' : 'You have seen every card.') + '</p><a class="btn pf-wide" href="#/flashcards">Browse all cards</a>') +
      '<div class="pf-fore" aria-label="Cards due over the next 7 days">' + fc.map((x, i) => '<div class="f"><span class="n">' + x.count + '</span><i style="height:' + Math.round(x.count / maxF * 100) + '%"></i><span class="d">' + new Date(x.day).toLocaleDateString(undefined, { weekday: 'narrow' }) + '</span></div>').join('') + '</div>' +
      '<p class="pf-note pf-fore-cap">Cards due each day this week, today first.</p><div class="pf-row"><label for="pfNew">New cards a day</label><select id="pfNew" class="pf-sel">' + [0, 5, 10, 15, 20, 30].map(n => '<option' + (n === SRS.newPerDay() ? ' selected' : '') + '>' + n + '</option>').join('') + '</select></div>' +
      '<p class="pf-note">Missed cards come back the same session. Cards you know come back after 1, 3, 7, 14, 30 and 60 days' + (plan && plan.exam ? ', and always before your exam' : '') + '.</p></section></div>';
    /* this week's plan */
    h += '<section class="pf-card">' + weekCard(plan, now) + '</section>';
    /* fix next */
    h += '<section class="pf-card"><div class="pf-card-h"><h2>Fix next</h2>' + (weakQ ? '<a class="pf-link" href="#/review">' + plural(weakQ, 'question') + ' to retry</a>' : '') + '</div>' +
      (weak.length ? '<ul class="pf-list">' + weak.map(s => { const t = topic(s.id); return '<li><a class="pf-item" href="#/topic/' + t.id + (s.qTotal ? '/practice' : '') + '"><span class="t">' + esc(t.title) + '</span><span class="m">' + ROMAN[t.level] + ' · ' + esc(subj(t.subject).short) + ' · ' + esc(s.why) + '</span></a></li>'; }).join('') + '</ul>'
        : '<p class="pf-p">' + (O.all.answers ? 'Nothing weak right now. Keep going with your plan.' : 'Your weakest topics show here once you answer some practice questions or mark some cards.') + '</p>') +
      '</section>';
    /* keep going */
    const recent = Object.values(O.topics).filter(s => s.tried && s.status !== 'solid').sort((a, b) => b.last - a.last).slice(0, 3);
    h += '<section class="pf-card"><div class="pf-card-h"><h2>Pick up where you left off</h2></div>' +
      (recent.length ? '<ul class="pf-list">' + recent.map(s => { const t = topic(s.id); return '<li><a class="pf-item" href="#/topic/' + t.id + '"><span class="t">' + esc(t.title) + '</span><span class="m">' + ROMAN[t.level] + ' · ' + statusText(s) + '</span></a></li>'; }).join('') + '</ul>'
        : '<p class="pf-p">Topics you start show here. A good first one: <a href="#/topic/l1-bond-duration">bond duration</a>, <a href="#/topic/l2-fcff-fcfe">FCFF and FCFE</a> or <a href="#/topic/l3-ips">the IPS case file</a>.</p>') +
      '</section>';
    h += '</div></div>';
    return { html: h, nav: 'study', after: root => {
      wirePlanTicks(root);
      const sel = $('#pfNew', root); if (sel) sel.addEventListener('change', () => { P.setting('newPerDay', +sel.value); window.dispatchEvent(new HashChangeEvent('hashchange')); });
    } };
  }
  function triedMap(O) { const m = {}; Object.values(O.topics).forEach(s => { if (s.tried) m[s.id] = 1; }); return m; }
  function statusText(s) {
    const bits = [];
    if (s.qTotal) bits.push(s.qAnswered + '/' + s.qTotal + ' questions' + (s.answers ? ' · ' + pct(s.acc) : ''));
    if (s.cTotal) bits.push(s.cKnown + '/' + s.cTotal + ' cards known');
    if (!bits.length) bits.push(s.used ? 'opened and used' : 'not started');
    return bits.join(' · ');
  }
  function weekCard(plan, now) {
    if (!plan) return '<div class="pf-card-h"><h2>This week</h2></div><p class="pf-p">Set your exam date and weekly hours, and this site lays out its topics week by week, heaviest and weakest first.</p><a class="btn blue pf-wide" href="#/plan">Make my study plan</a>';
    const res = PL.build(plan, now);
    if (!res.ok) return '<div class="pf-card-h"><h2>This week</h2></div><p class="pf-p">' + esc(res.error) + '</p><a class="btn pf-wide" href="#/plan">Update my plan</a>';
    const w = res.weeks[0];
    const done = Object.keys(P.data().done).filter(id => P.data().done[id] >= w.start && topic(id));
    return '<div class="pf-card-h"><h2>This week</h2><a class="pf-link" href="#/plan">Full plan</a></div>' +
      '<p class="pf-p">' + range(w.start, w.end) + ' · ' + fmtH(w.used) + ' planned' + (w.revision ? ' · revision week' : '') + '</p>' +
      (w.items.length ? '<ul class="pf-list">' + w.items.map(it => planRow(it)).join('') + '</ul>' : '<p class="pf-p">Nothing planned this week.</p>') +
      (done.length ? '<p class="pf-note">Done this week: ' + done.map(id => esc(topic(id).title)).join(', ') + '</p>' : '');
  }
  function planRow(it) {
    const t = topic(it.id), on = !!P.data().done[it.id];
    return '<li class="pf-plan' + (on ? ' done' : '') + '"><input type="checkbox" data-done="' + it.id + '" id="pd-' + it.id + '-' + Math.random().toString(36).slice(2, 7) + '"' + (on ? ' checked' : '') + ' aria-label="Mark ' + esc(t.title) + ' done">' +
      '<a href="#/topic/' + t.id + '"><span class="t">' + esc(t.title) + '</span><span class="m">' + (it.kind === 'revise' ? '<b class="rv">Revise</b> · ' : '') + esc(it.area) + (it.part ? ' · part ' + it.part : '') + (it.status === 'needs-work' ? ' · <b class="wk">weak</b>' : '') + '<span class="hm"> · ' + fmtH(it.hours) + '</span>' + '</span></a>' +
      '<span class="h">' + fmtH(it.hours) + '</span></li>';
  }
  function wirePlanTicks(root) {
    $$('[data-done]', root).forEach(cb => cb.addEventListener('change', () => {
      P.setDone(cb.dataset.done, cb.checked);
      $$('[data-done="' + cb.dataset.done + '"]', root).forEach(x => { x.checked = cb.checked; x.closest('.pf-plan').classList.toggle('done', cb.checked); });
    }));
  }

  /* ================= Progress ================= */
  function viewProgress() {
    document.title = 'Progress · Casework';
    const now = Date.now();
    const O = P.overview(now), st = P.streak(now), boxes = SRS.boxes(now), mk = P.mistakes();
    const qAns = O.all.qAnswered, cards = window.CARDS.length;
    let h = head('progress', 'Saved in this browser' + examLine(), 'Progress', null);
    h += '<div class="pf-tiles six">' +
      tile('Topics tried', O.all.tried + '<small>/' + O.all.topics + '</small>', O.all.solid + ' solid') +
      tile('Questions', qAns + '<small>/' + O.all.qTotal + '</small>', plural(O.all.answers, 'answer')) +
      tile('Accuracy', pct(O.all.acc), O.all.hits + ' right · ' + O.all.misses + ' missed') +
      tile('Cards known', O.all.cKnown + '<small>/' + cards + '</small>', (cards - boxes.unseen) + ' seen') +
      tile('Streak', plural(st.current, 'day'), 'Best ' + st.best + ' · ' + plural(st.activeDays, 'day') + ' active') +
      tile('To fix', O.all.weak, 'weak questions and cards', O.all.weak ? 'warn' : '') +
    '</div>';
    h += '<p class="pf-legend"><span><i class="ok"></i>Solid</span><span><i class="mid"></i>Started</span><span><i class="bad"></i>Needs work</span><span><i class="none"></i>Not started</span></p>';
    h += '<div class="pf-levels">' + O.levels.map(L => '<section class="pf-card pf-level"><div class="pf-card-h"><h2>Level ' + ROMAN[L.n] + '</h2><a class="pf-link" href="#/level/' + L.n + '">Topics</a></div>' +
      statusBar(L) +
      '<p class="pf-meta tnum">' + L.tried + '/' + L.topics + ' tried · ' + L.solid + ' solid · ' + pct(L.acc) + ' right · ' + L.cKnown + '/' + L.cTotal + ' cards</p>' +
      '<div class="pf-subs">' + L.subjects.map(S => subjRow(S, L.n)).join('') + '</div></section>').join('') + '</div>';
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
      '</div><p class="pf-note">A card moves one box up each time you know it when it is due, and back to Learning when you miss it. Labels show how long until it comes back.</p></section>';
    h += '</div>';
    /* move progress */
    h += '<section class="pf-card pf-move"><div class="pf-card-h"><h2>Move your progress</h2></div><p class="pf-p">There is no sign-in, so progress stays in this browser. Download it as a file and load it on your other device.</p>' +
      '<div class="btn-row"><button class="btn small" id="pfExport">Download progress</button><label class="btn small" for="pfImport">Load a progress file</label><input type="file" id="pfImport" accept="application/json,.json" class="sr"></div><p class="pf-note" id="pfMoveMsg" aria-live="polite"></p></section>';
    h += '</div>';
    return { html: h, nav: 'study', after: root => {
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

  /* ================= Plan ================= */
  function viewPlan() {
    document.title = 'Study plan · Casework';
    const now = Date.now();
    const saved = P.data().plan || {};
    const s = { level: saved.level || '', exam: saved.exam || '', hours: saved.hours || 5, pathway: saved.pathway || '' };
    const minDate = P.dayKey(P.addDays(now, 1));
    let h = head('plan', 'Week by week to your exam', 'Study plan', 'Covers the hard topics on this site, not your whole course. It rebuilds from your progress each time you open it.');
    h += '<section class="pf-card pf-form"><form id="planForm" novalidate>' +
      '<div class="pf-f"><span class="lbl" id="lvlLbl">Level</span><div class="seg" role="group" aria-labelledby="lvlLbl">' + [1, 2, 3].map(n => '<button type="button" data-level="' + n + '" aria-pressed="' + (+s.level === n) + '">Level ' + ROMAN[n] + '</button>').join('') + '</div></div>' +
      '<div class="pf-f" id="pathF"' + (+s.level === 3 ? '' : ' hidden') + '><span class="lbl" id="pwLbl">Pathway</span><div class="seg" role="group" aria-labelledby="pwLbl">' + Object.keys(PL.PATHWAYS).map(k => '<button type="button" data-path="' + k + '" aria-pressed="' + (s.pathway === k) + '">' + PL.PATHWAYS[k] + '</button>').join('') + '</div></div>' +
      '<div class="pf-f2"><div class="pf-f"><label class="lbl" for="pfExam">Exam date</label><input class="inp" type="date" id="pfExam" min="' + minDate + '" value="' + esc(s.exam) + '"></div>' +
      '<div class="pf-f"><label class="lbl" for="pfHours">Hours a week on this site</label><input class="inp" type="number" id="pfHours" min="1" max="60" step="0.5" inputmode="decimal" value="' + esc(s.hours) + '"></div></div>' +
      '<div class="pf-quick" aria-label="Quick hours">' + [3, 5, 8, 12].map(n => '<button type="button" class="chip" data-hours="' + n + '">' + n + ' h</button>').join('') + '</div>' +
      '<p class="pf-note">Most candidates study 15 to 20 hours a week in all. Give this site the share you’ll use for hard topics.</p>' +
      '<p class="pf-err" id="planErr" aria-live="polite"></p></form></section>';
    h += '<div id="planOut" aria-live="polite"></div></div>';
    return { html: h, nav: 'study', after: root => wirePlan(root, s) };
  }
  function wirePlan(root, s) {
    const out = $('#planOut', root), err = $('#planErr', root);
    const draw = () => {
      s.exam = $('#pfExam', root).value; s.hours = $('#pfHours', root).value;
      $('#pathF', root).hidden = +s.level !== 3;
      const res = PL.build(s, Date.now());
      if (!res.ok) { err.textContent = (s.level || s.exam) ? res.error : ''; out.innerHTML = s.level || s.exam ? '' : emptyPlan(); return; }
      err.textContent = '';
      P.data().plan = { level: +s.level, exam: s.exam, hours: +s.hours, pathway: s.pathway || null }; P.save();
      out.innerHTML = planHtml(res);
      wirePlanTicks(out);
      const ic = $('#planIcs', out); if (ic) ic.addEventListener('click', () => download(new Blob([PL.ics(res, location.origin + location.pathname + '#/plan')], { type: 'text/calendar' }), 'casework-study-plan.ics'));
      const pr = $('#planPrint', out); if (pr) pr.addEventListener('click', () => { $$('.pf-week details', out).forEach(d => { d.open = true; }); window.print(); });
      const oa = $('#planOpenAll', out); if (oa) oa.addEventListener('click', () => { const all = $$('.pf-week details', out), open = all.some(d => !d.open); all.forEach(d => { d.open = open; }); oa.textContent = open ? 'Close later weeks' : 'Open all weeks'; if (!open) all.slice(0, 3).forEach(d => { d.open = true; }); });
    };
    $$('[data-level]', root).forEach(b => b.addEventListener('click', () => { s.level = +b.dataset.level; $$('[data-level]', root).forEach(x => x.setAttribute('aria-pressed', String(x === b))); draw(); }));
    $$('[data-path]', root).forEach(b => b.addEventListener('click', () => { s.pathway = b.dataset.path; $$('[data-path]', root).forEach(x => x.setAttribute('aria-pressed', String(x === b))); draw(); }));
    $$('[data-hours]', root).forEach(b => b.addEventListener('click', () => { $('#pfHours', root).value = b.dataset.hours; draw(); }));
    $('#pfExam', root).addEventListener('change', draw);
    $('#pfHours', root).addEventListener('input', draw);
    $('#planForm', root).addEventListener('submit', e => { e.preventDefault(); draw(); });
    draw();
  }
  function emptyPlan() {
    return '<section class="pf-card pf-empty"><h2>What you’ll get</h2><ul class="pf-ticks"><li>Each week’s topics with hours, heaviest exam weight and weakest first</li><li>A revision block before the exam</li><li>A calendar file for Google Calendar, Apple or Outlook</li><li>Ticks that carry into your Today page</li></ul></section>';
  }
  function planHtml(res) {
    const S = res.summary;
    let h = '<div class="pf-tiles">' +
      tile('Exam', dShort(S.exam), plural(S.days, 'day') + ' · ' + plural(S.weeks, 'week')) +
      tile('Hours needed', fmtH(S.need), S.todo + ' of ' + S.topics + ' topics to learn') +
      tile('Hours you have', fmtH(S.learnCap), S.hours + ' h a week' + (S.reserveWeeks ? ' · ' + plural(S.reserveWeeks, 'week') + ' kept for revision' : ''), res.dropped.length ? 'warn' : '') +
      tile('First pass done', S.scheduled ? dShort(res.firstPassEnd) : '–', S.revisionFrom ? 'Revision from ' + dShort(S.revisionFrom) : 'Then revise', 'hl') +
    '</div>';
    h += res.warnings.map(w => '<p class="callout info pf-warn">' + esc(w) + '</p>').join('');
    if (!res.dropped.length && S.todo && S.fitHours + 1 < S.hours) h += '<p class="callout info pf-warn">About ' + S.fitHours + ' hours a week would cover every topic once before your revision weeks. At ' + S.hours + ' hours, the spare weeks go to revising your heaviest and weakest topics.</p>';
    h += '<div class="btn-row pf-actions"><button class="btn small blue" id="planIcs" type="button">Add to my calendar (.ics)</button><button class="btn small" id="planPrint" type="button">Print</button></div>';
    h += '<details class="pf-card pf-why"><summary>How the order is set</summary><p class="pf-p">Each area’s share of the exam (midpoint of CFA Institute’s 2027 range) is split across its topics here, then raised for topics you miss or haven’t started. Areas with the most marks at stake go first. Topics you’ve made solid move to revision.</p>' +
      '<div class="table-scroll"><table class="data tight"><thead><tr><th>Area</th><th class="r">Exam weight</th><th class="r">Topics here</th></tr></thead><tbody>' +
      res.areas.map(a => '<tr><td>' + esc(a.name) + '</td><td class="r">' + esc(a.range) + '</td><td class="r">' + a.topics + '</td></tr>').join('') + '</tbody></table></div></details>';
    h += '<div class="pf-weeks-bar"><h2>Week by week</h2><button type="button" class="pf-link pf-btnlink" id="planOpenAll">Open all weeks</button></div>';
    h += '<ol class="pf-weeks">' + res.weeks.map(w => '<li class="pf-card pf-week' + (w.revision ? ' rev' : '') + (w.i === 0 ? ' now' : '') + '"><details' + (w.i < 3 ? ' open' : '') + '><summary class="pf-week-h"><h3>' + (w.i === 0 ? 'This week' : 'Week ' + (w.i + 1)) + '</h3><span class="d">' + range(w.start, w.end) + '</span>' +
      (w.revision ? '<span class="chip blue">Revision</span>' : '') + '<span class="hrs tnum">' + plural(w.items.length, 'topic') + ' · ' + fmtH(w.used) + '</span></summary>' +
      (w.items.length ? '<ul class="pf-list">' + w.items.map(planRow).join('') + '</ul>' : '<p class="pf-note">Free week. Keep up your due flashcards.</p>') + '</details></li>').join('') +
      '<li class="pf-card pf-week exam"><div class="pf-week-h"><h3>Exam day</h3><span class="d">' + dLong(S.exam) + '</span></div></li></ol>';
    if (res.dropped.length) h += '<section class="pf-card"><div class="pf-card-h"><h2>Won’t fit at ' + S.hours + ' h a week</h2></div><ul class="pf-list">' + res.dropped.map(c => '<li><a class="pf-item" href="#/topic/' + c.id + '"><span class="t">' + esc(c.title) + '</span><span class="m">' + esc(c.areaName) + ' · ' + fmtH(c.hours) + '</span></a></li>').join('') + '</ul></section>';
    return h;
  }

  /* ================= Search ================= */
  const KIND = { topic: 'Topic', card: 'Flashcard', question: 'Question' };
  const POPULAR = ['duration', 'WACC', 'goodwill', 'put-call parity', 'residual income', 'GIPS', 'regression', 'immunisation', 'deferred tax', 'CDS'];
  function viewSearch(parts, params) {
    document.title = 'Search · Casework';
    const q = params.q || '', kind = params.kind || '', level = +params.level || 0;
    let h = '<div class="wrap pf">' + crumbs([['Home', '#/'], ['Search']]) +
      '<header class="pf-head"><div class="pf-title"><h1>Search</h1></div></header>' +
      '<form class="pf-search" role="search" id="sxForm"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
      '<input type="search" name="q" id="sxQ" autocomplete="off" aria-label="Search topics, flashcards and questions" placeholder="Try duration, WACC or level 2 goodwill" value="' + esc(q) + '"></form>' +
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
        $('#sxKind', root).innerHTML = [['', 'All', n], ['topic', 'Topics', all.counts.topic], ['card', 'Flashcards', all.counts.card], ['question', 'Questions', all.counts.question]]
          .map(([k, l, c]) => '<button type="button" class="chip' + (st.kind === k ? ' on' : '') + '" data-kind="' + k + '" aria-pressed="' + (st.kind === k) + '">' + l + (all.terms.length ? ' <b class="tnum">' + c + '</b>' : '') + '</button>').join('');
        $$('[data-kind]', root).forEach(b => b.addEventListener('click', () => { st.kind = b.dataset.kind; st.shown = 30; sync(); draw(); }));
        if (!all.terms.length) {
          $('#sxOut', root).innerHTML = '<p class="pf-p">Search every topic, flashcard and practice question. Shorthand works too: FCFF, YTM, OAS, IPS.</p><div class="pf-chipset">' + POPULAR.map(p => '<button type="button" class="chip" data-pop="' + esc(p) + '">' + esc(p) + '</button>').join('') + '</div>';
          $$('[data-pop]', root).forEach(b => b.addEventListener('click', () => { input.value = st.q = b.dataset.pop; sync(); draw(); }));
          return;
        }
        if (!list.length) {
          $('#sxOut', root).innerHTML = '<p class="empty-note">Nothing matches “' + esc(st.q) + '”' + (st.level ? ' at Level ' + ROMAN[st.level] : '') + (st.kind ? ' in ' + esc(KIND[st.kind].toLowerCase()) + 's' : '') + '. Try fewer words' + (st.level || st.kind ? ' or clear the filters' : '') + '.</p>';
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

  Routes.today = viewToday;
  Routes.progress = viewProgress;
  Routes.plan = viewPlan;
  Routes.search = viewSearch;
  window.PlatformViews = { planRow, fmtH, tabs };
})();
