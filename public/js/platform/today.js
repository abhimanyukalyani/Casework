/* Today and the study calendar.
   Today answers one question first: what do I do now? One next step with one button, then the rest of the session as a
   short path. "I have" re-cuts the same session to 15, 30 or 60 minutes. The calendar shows chapters running across the
   days they take, what was done on past days, and whether the exam date still works.
   Nothing here needs upkeep: the plan is rebuilt from what was read and answered every time a page opens. */
(function () {
  'use strict';
  const Routes = window.Routes = window.Routes || {};
  const P = window.Progress, SRS = window.SRS, PL = window.Planner;
  const A = () => window.App;
  const esc = s => A().esc(s);
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const ROMAN = { 1: 'I', 2: 'II', 3: 'III' };
  const topic = id => window.TOPICS.find(t => t.id === id);
  const plural = (n, w, ws) => n + ' ' + (n === 1 ? w : (ws || w + 's'));
  const sum = a => a.reduce((x, y) => x + y, 0);
  /* hours as people say them; quarter hours, whole hours from ten up */
  const fmtH = h => {
    if (h >= 10) return Math.round(h) + ' h';
    const m = Math.max(15, Math.round(h * 4) * 15);
    return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + (m % 60) : '');
  };
  /* minutes of a single step, to the nearest five once past ten */
  const fmtM = m => { const x = m < 10 ? Math.max(1, Math.round(m)) : Math.round(m / 5) * 5; return x < 60 ? x + ' min' : Math.floor(x / 60) + ' h' + (x % 60 ? ' ' + (x % 60) : ''); };
  const dfmt = o => t => new Date(t).toLocaleDateString(undefined, o);
  const dShort = dfmt({ day: 'numeric', month: 'short' }), dLong = dfmt({ weekday: 'long', day: 'numeric', month: 'long' }), dDay = dfmt({ weekday: 'short' }), dFull = dfmt({ weekday: 'short', day: 'numeric', month: 'short' });
  const range = (a, b) => {
    try { return new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'short' }).formatRange(new Date(a), new Date(b)); }
    catch (e) { return dShort(a) + ' – ' + dShort(b); }
  };
  const gapDays = (a, b) => Math.round((P.dayStart(b) - P.dayStart(a)) / 864e5);
  const icon = sid => window.SubjIcon ? '<span class="td-ic">' + window.SubjIcon(sid) + '</span>' : '';
  const TICK = '<svg class="td-tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7"/></svg>';
  const LOOP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.4-5.3M5 4v4h4"/></svg>', FLAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4h12l-3 4.5 3 4.5H6"/></svg>';
  const tabs = active => window.PlatformViews.tabs(active);
  const sections = n => plural(n, 'section');

  /* What one planned slice asks for: the chapter sections to read, then the practice */
  const inChapter = (id, sid) => '#/lesson/' + id + (sid ? '?s=' + encodeURIComponent(sid) : '');
  function planTask(it) {
    const t = topic(it.id), read = it.kind === 'learn' && it.read || [], chs = it.kind === 'learn' ? P.chapters(it.id) : [];
    if (!read.length || read.every(x => x.at)) {        /* nothing left to read: its practice */
      const taught = chs.some(c => c.taught);
      return { title: t.title, href: '#/topic/' + t.id, what: it.kind === 'learn' && taught ? 'Practise' : '', read: [] };
    }
    const ids = read.map(x => x.ch).filter((x, i, l) => l.indexOf(x) === i), ch = ids.map(x => chs.find(c => c.id === x));
    const next = read.find(x => !x.at) || read[0], c0 = ch[0];
    const whole = ch.length === 1 && read.length === c0.sections.length;
    const what = (whole ? 'Read the chapter, ' + plural(read.length, 'section') : 'Read ' + plural(read.length, 'section')) + (it.practice >= 0.2 ? ', then practise' : '');
    return { title: ch.map(c => c.title).join(', then '), href: inChapter(next.ch, next.id), what, read };
  }
  /* the chapter a slice is about, read or not */
  const pieceName = it => { const x = (it.read || [])[0], c = x && P.chapters(it.id).find(y => y.id === x.ch); return c ? c.title : topic(it.id).title; };
  /* ================= The self-running plan: today's session ================= */
  /* The plan keeps itself up to date from what you do:
     - each section you mark read counts by itself, whichever day it was planned for;
     - practising a topic on its page or in the question bank counts today's share of its practice;
     - when a topic's last section and last practice share are done, it is ticked for you (untick it and it stays
       unticked until you work on it again);
     - anything you skip simply moves to the next study days, because the plan is rebuilt from today every time. */
  function sessionModel(now) {
    const plan = P.data().plan;
    if (!plan) return null;
    const res = PL.build(plan, now);
    if (!res.ok) return { plan, res, error: res.error };
    const today = P.dayStart(now), todayKey = P.dayKey(now);
    const doneMap = P.data().done;
    const st = id => P.topicStats(id, now);
    const mins = a => a.reduce((x, y) => x + y.min, 0) / 60;
    const readToday = id => [].concat(...P.chapters(id).map(c => c.sections)).filter(x => x.at >= today);
    const unticked = id => { const un = plan.untick && plan.untick[id]; const s = st(id); return un && un >= Math.max(s.pLast, s.lLast); };
    let changed = false;
    if (!plan.road || plan.road.sig !== PL.roadSig(plan)) { plan.road = { sig: PL.roadSig(plan), areas: res.road }; changed = true; }
    const plain = PL.schedule(res, plan), first = plain[0];
    /* studying on a rest day borrows the next study day's work */
    const sit = P.setting('sitting'), anyway = !!(sit && sit.key === todayKey && sit.anyway);
    const own = first && first.study && first.items.length;
    const borrow = anyway && !own ? plain.find(d => d.study && d.items.length) : null;
    let list = own ? first.items : borrow ? borrow.items : [];
    /* today's list is set the first time it is seen, so finishing it means finished */
    const sig = [plan.level, plan.exam, plan.hours, PL.studyDays(plan).join(''), plan.pathway || '', (plan.skips || {})[todayKey] ? 1 : 0, anyway ? 1 : 0].join('|');
    if (plan.day && plan.day.key === todayKey && plan.day.sig === sig) list = plan.day.list.filter(it => topic(it.id)).map(it => Object.assign({}, it, { read: it.read ? it.read.map(x => fresh(it.id, x)) : undefined }));
    else if (list.length) { plan.day = { key: todayKey, sig, list: list.map(it => Object.assign({}, it, { read: it.read ? it.read.map(x => ({ ch: x.ch, id: x.id, min: x.min })) : undefined })) }; changed = true; }
    const ticked = [], doneHours = {}, rows = [], finished = [];
    const spend = (k, h) => { doneHours[k] = (doneHours[k] || 0) + h; };
    list.forEach(it => {
      const s = st(it.id), practised = s.pLast >= today;
      if (it.kind === 'revise') {
        spend('revise:' + it.id, it.hours);
        if (practised || s.lLast >= today) finished.push({ it, how: 'revised' }); else rows.push(it);
        return;
      }
      const left = (it.read || []).filter(x => !x.at), un = unticked(it.id);
      if (it.practice > 0 && practised && !un) {
        plan.credit = plan.credit || {};
        const c = plan.credit[it.id] = plan.credit[it.id] || {}, h = Math.round(it.practice * 100) / 100;
        if (c[todayKey] !== h) { c[todayKey] = h; changed = true; }
      }
      spend('learn:' + it.id, it.hours);
      const practiceDone = !(it.practice > 0) || (practised && !un);
      if (doneMap[it.id]) finished.push({ it, how: 'done' });
      else if (!left.length && practiceDone) finished.push({ it, how: 'share' });
      else rows.push(Object.assign({}, it, { hours: PL_r25(mins(left) + (practiceDone ? 0 : it.practice)), practice: practiceDone ? 0 : it.practice }));
    });
    /* a topic is finished when every section is read and its practice is covered */
    Object.keys(res.work).forEach(id => {
      const c = res.work[id], cr = (plan.credit && plan.credit[id]) || {}, s = st(id);
      if (doneMap[id] || c.done || unticked(id) || Math.max(s.pLast, s.lLast) < today) return;
      const practice = Object.keys(cr).reduce((a, k) => a + (+cr[k] || 0), 0);
      if (c.work.unread.every(x => x.at) && practice >= c.work.practice - 0.25 && s.pLast) { P.setDone(id, true, Math.max(s.pLast, s.lLast)); ticked.push(id); const f = finished.find(x => x.it.id === id); if (f) f.how = 'done'; else { const i = rows.findIndex(r => r.id === id); if (i >= 0) finished.push({ it: rows.splice(i, 1)[0], how: 'done' }); } }
    });
    if (changed) P.save();
    /* read ahead of today's list: those sections come off the later days */
    const ahead = [];
    Object.keys(res.work).forEach(id => {
      const mine = list.filter(it => it.id === id && it.kind === 'learn'), planned = [].concat(...mine.map(it => it.read || [])).map(x => x.ch + x.id);
      const extra = readToday(id).filter(x => !planned.includes(x.ch + x.id));
      if (extra.length) { ahead.push({ id, n: extra.length, ch: extra[0].ch }); spend('learn:' + id, mins(extra)); }
      if (doneMap[id]) spend('learn:' + id, 1e6);
    });
    const days = PL.schedule(res, plan, doneHours, rows);
    const nextStudy = days.find(d => d.t > today && d.study && d.items.length);
    return { plan, res, days, list, borrowed: !!borrow, today: days[0], todayKey, finished, ahead, ticked, nextStudy };
  }
  const PL_r25 = x => Math.max(0.25, Math.round(x * 4) / 4);

  /* ================= One sitting: the path from here to done ================= */
  /* `mins`: 0 for the whole session, or how long the visitor has. A short sitting is mostly the next sections,
     then as many due cards as fit; what is left stays in the plan. */
  const doneToday = (kind, now, test) => {
    const from = P.dayStart(now), all = window.Store.all(kind);
    return Object.keys(all).filter(id => (all[id].history || []).some((h, i, l) => h.t >= from && (!test || test(l, i)))).length;
  };
  const practiceHref = id => '#/topic/' + id;
  function sitting(now, m, mins) {
    const nodes = [], list = m ? m.list : [];
    const lasting = !!(m && m.res.summary.last);
    /* reading: what was read today first, then what the plan has next */
    const from = P.dayStart(now), seen = {};
    let secs = [];
    const push = x => { const k = x.ch + '/' + x.id; if (!seen[k]) { seen[k] = 1; secs.push(x); } };
    if (m) {
      m.ahead.forEach(a => [].concat(...P.chapters(a.id).map(c => c.sections)).filter(x => x.at >= from).forEach(push));
      list.forEach(it => { if (it.kind === 'learn') (it.read || []).forEach(x => push(fresh(it.id, x))); });
    } else {
      const c = openChapter(); if (c) c.sections.filter(x => !x.at || x.at >= from).forEach(push);
    }
    secs.sort((a, b) => (a.at || 9e15) - (b.at || 9e15));
    let used = 0;
    if (mins || !m) {
      const room = mins ? (mins <= 15 ? 12.5 : mins * 0.65) : 60, cut = [];
      secs.forEach(x => { if (!cut.length || (used + x.min <= room && cut.length < 30)) { cut.push(x); used += x.min; } });
      secs = cut.slice(); used = sum(secs.map(x => x.min));
    } else used = sum(secs.map(x => x.min));
    if (secs.length) {
      const left = secs.filter(x => !x.at), next = left[0], c = chapterOf((next || secs[secs.length - 1]).ch);
      const n = next ? c.sections.findIndex(x => x.id === next.id) + 1 : 0, begun = c.sections.some(x => x.at);
      nodes.push({ k: 'read', name: 'Read', done: !left.length, got: secs.length - left.length, of: secs.length, min: sum((left.length ? left : secs).map(x => x.min)),
        sub: left.length && left.length < secs.length ? (secs.length - left.length) + ' of ' + secs.length + ' read' : sections(secs.length),
        href: next ? inChapter(next.ch, next.id) : inChapter(c.id), subject: c.subject, over: c.title, title: next ? next.title : c.title,
        line: next ? 'Section ' + n + ' of ' + c.sections.length + ' · ' + fmtM(next.min) : '', btn: begun ? 'Carry on' : 'Start reading' });
    }
    /* practice and revision */
    const work = list.filter(it => it.kind === 'revise' || it.practice > 0.05).map(it => {
      const s = P.topicStats(it.id), un = m.plan.untick && m.plan.untick[it.id] >= Math.max(s.pLast, s.lLast);
      return { it, s, done: s.pLast >= from && !un, min: (it.kind === 'revise' ? it.hours : it.practice) * 60 };
    });
    const room = mins ? mins - used : Infinity;
    if (work.length && (!mins || !secs.length || room >= 15)) {
      let w = work, t = 0;
      if (mins) { const cap = secs.length ? room : mins * 0.7; w = []; work.forEach(x => { if (!w.length || t + x.min <= cap) { w.push(x); t += x.min; } }); }
      const left = w.filter(x => !x.done), next = left[0] || w[w.length - 1], T = topic(next.it.id), rev = next.it.kind === 'revise';
      const need = sum((left.length ? left : w).map(x => x.min)), min = mins ? Math.min(need, secs.length ? room : mins * 0.7) : need;
      nodes.push({ k: 'do', name: rev ? 'Revise' : 'Practise', done: !left.length, got: w.length - left.length, of: w.length, min,
        sub: w.length > 1 ? (left.length && left.length < w.length ? (w.length - left.length) + ' of ' + w.length + ' done' : plural(w.length, 'topic')) : secs.length ? 'What you just read' : T.title,
        href: practiceHref(T.id), subject: T.subject, over: (rev ? 'Revise' : 'Practise') + ' · ' + next.it.area, title: T.title,
        line: next.s.answers ? next.s.misses + ' of ' + next.s.answers + ' answers missed so far' : fmtM(Math.min(min, next.min)), btn: 'Start' });
      used += min;
    }
    /* cards that are due, then misses */
    const Q = SRS.queue(window.CARDS, now, { preferTopics: tried() }), cd = doneToday('cards', now);
    const canCards = mins ? Math.floor((mins - used) / 0.4) : 30, cards = Math.min(Q.list.length + cd, Math.max(cd, canCards < 5 && nodes.length ? 0 : Math.min(mins && mins <= 30 ? 15 : 30, Math.max(5, canCards))));
    if (cards && (m || Q.learning + Q.review + cd)) {
      const left = Math.max(0, Math.min(Q.list.length, cards - cd));
      nodes.push({ k: 'cards', name: 'Recall', done: !left, got: Math.min(cd, cards), of: cards, min: (left || cards) * 0.4, sub: cd && left ? cd + ' of ' + cards + ' cards' : plural(cards, 'card'),
        href: '#/flashcards?mode=due', over: 'Flashcards', title: 'Recall ' + plural(left || cards, 'card'), line: Q.list.length > left && left ? Q.list.length + ' are due. ' + left + ' is enough for today' : 'Due today', btn: 'Start' });
      used += (left || cards) * 0.4;
    }
    const fixed = doneToday('qs', now, (l, i) => i > 0 && l.slice(0, i).some(h => h.r === 'm')), weakQ = window.QUESTIONS.filter(q => window.Store.isWeak(window.Store.get('qs', q.id))).length;
    if ((weakQ || fixed) && (!mins || mins - used >= 6 || !nodes.length)) {
      const of = Math.min(5, weakQ + fixed), left = Math.max(0, Math.min(weakQ, of - fixed));
      nodes.push({ k: 'miss', name: 'Retry', done: !left, got: of - left, of, min: (left || of) * 2, sub: fixed && left ? (of - left) + ' of ' + of + ' misses' : plural(of, 'miss', 'misses'),
        href: '#/review?what=topic&n=5', over: 'Questions you missed', title: 'Retry ' + plural(left || of, 'question'), line: 'Two right in a row clears each one', btn: 'Start' });
    }
    if (lasting) nodes.sort((a, b) => ['do', 'miss', 'cards', 'read'].indexOf(a.k) - ['do', 'miss', 'cards', 'read'].indexOf(b.k));
    const left = nodes.filter(x => !x.done);
    return { nodes, left, next: left[0] || null, min: sum(left.map(x => x.min)), secs };
  }
  function tried() { const o = {}, st = P.allTopicStats(Date.now()); Object.keys(st).forEach(id => { if (st[id].tried) o[id] = 1; }); return o; }
  /* the schedule holds sections as they were when it was built; take the live one */
  const fresh = (tid, x) => { const c = P.chapters(tid).find(y => y.id === x.ch); return (c && c.sections.find(y => y.id === x.id)) || x; };
  function chapterOf(ch) {
    const tid = P.topicOfChapter(ch), c = tid && P.chapters(tid).find(x => x.id === ch), r = (window.READINGS || []).find(x => x.id === ch);
    return Object.assign({ sections: [], title: r ? r.title : '' }, c, { subject: tid ? topic(tid).subject : 'exam-skills' });
  }
  /* no plan: the chapter being read, or the one after it */
  function openChapter() {
    const co = A().carryOn && A().carryOn(), k = co && /^#\/lesson\/([\w-]+)/.exec(co.href);
    return k ? chapterOf(k[1]) : null;
  }

  /* ================= Will it work? ================= */
  function health(m, now) {
    const S = m.res.summary, plan = m.plan, exam = S.exam, days = gapDays(now, exam);
    const lastLearn = m.days.filter(d => d.items.some(i => i.kind === 'learn')).pop();
    const end = lastLearn ? lastLearn.t : null, rev = end ? gapDays(end, exam) - 1 : days;
    /* where the plan stood when it was set up, to say honestly how it has moved */
    const sig = [plan.exam, plan.hours, (plan.days || []).join(''), plan.pathway || ''].join('|');
    if (end && !m.res.dropped.length && (!plan.base || plan.base.sig !== sig)) { plan.base = { sig, end: P.dayKey(end) }; P.save(); }
    const late = end && plan.base && plan.base.sig === sig ? gapDays(PL.parseDay(plan.base.end), end) : 0;
    const wk = n => n >= 14 ? plural(Math.round(n / 7), 'week') : plural(n, 'day');
    if (S.last) return { k: 'last', h: days === 1 ? 'Exam tomorrow' : plural(days, 'day') + ' to go', p: days === 1 ? 'A light look over what you know, then an early night.' : 'No new chapters now. Go over what you know, weakest first.' };
    if (m.res.dropped.length) return { k: 'over', h: 'Not everything fits', p: 'At ' + S.hours + ' h a week the plan keeps the heaviest subjects and leaves out ' + plural(m.res.dropped.length, 'topic') + '.', fit: S.fitHours <= 60 ? S.fitHours : null, later: laterWindow(plan, now), end };
    if (!end) return { k: 'rev', h: 'First pass done', p: wk(days) + ' left to revise.' };
    const moved = late > 3 ? ' That is ' + plural(late, 'day') + ' later than you set out' + (rev >= 21 ? ', and it still works.' : '.') : '';
    if (rev < 14) return { k: 'tight', h: 'Tight, but it fits', p: 'You finish on ' + dShort(end) + ', with ' + wk(rev) + ' to revise.' + moved, fit: null, end };
    return { k: 'ok', h: 'On track', p: 'At ' + S.hours + ' h a week you finish by ' + dShort(end) + ', then have ' + wk(rev) + ' to revise.' + moved, end };
  }
  /* the first later exam window where everything fits at the same hours */
  function laterWindow(plan, now) {
    const w = PL.windows(plan.level, now).find(x => { if (x[0] <= plan.exam) return false; const r = PL.build(Object.assign({}, plan, { exam: x[0] }), now); return r.ok && !r.dropped.length; });
    return w ? w[0] : null;
  }
  const laterHtml = g => g.later ? '<button type="button" class="td-quiet" data-later="' + g.later + '">Or sit it in ' + dfmt({ month: 'long' })(PL.parseDay(g.later)) + '</button>' : '';
  const healthHtml = (g, tag) => '<div class="td-health ' + g.k + '"><' + (tag || 'h2') + '><i aria-hidden="true"></i>' + g.h + '</' + (tag || 'h2') + '><p>' + g.p + '</p>' +
    (g.fit || g.later ? '<div class="td-act">' + (g.fit ? '<button type="button" class="td-btn" data-fit="' + g.fit + '">Make it ' + g.fit + ' h a week</button>' : '') + laterHtml(g) + '</div>' : '') + '</div>';

  /* ================= Today ================= */
  const sit = now => { const s = P.setting('sitting'); return s && s.key === P.dayKey(now) ? s : null; };
  const setSit = (now, o) => P.setting('sitting', Object.assign({ key: P.dayKey(now) }, sit(now), o));
  function lastSeen(now) {           /* days since anything was done before today */
    const t = P.dayKey(now), keys = Object.keys(P.activity()).sort(), before = keys.filter(k => k < t).pop();
    return { gap: before ? gapDays(PL.parseDay(before), now) : 0, today: keys.includes(t) };
  }
  function todayHtml(now) {
    const m = sessionModel(now), plan = P.data().plan, eyebrow = dLong(now);
    const passed = !!(plan && m && m.error && plan.exam && PL.parseDay(plan.exam) <= P.dayStart(now));
    if (passed && PL.parseDay(plan.exam) === P.dayStart(now)) return hero(eyebrow, '', 'Exam day', 'Nothing to study. Good luck.', '') + '</section>';
    if (!m || m.error) return noPlan(now, passed ? 'Your exam date has passed. When is the next one?' : '');
    const days = gapDays(now, m.res.summary.exam), when = eyebrow + ' · ' + plural(days, 'day') + ' to Level ' + ROMAN[plan.level];
    const d = m.today, working = m.list.length > 0, seen = lastSeen(now), back = seen.gap >= 5 && !seen.today;
    const full = sitting(now, m, 0), s = sit(now), pick = s && s.mins != null ? s.mins : (back && full.min > 40 ? 15 : 0);
    const S = pick ? sitting(now, m, pick) : full, g = health(m, now);
    let h;
    const hello = back ? 'Welcome back. Nothing is lost: the plan has moved your work forward.' : '';
    if (days === 1) {
      const due = SRS.queue(window.CARDS, now, { newLimit: 0 }).list.length;
      h = hero(when, '', 'Exam tomorrow', due ? 'A few cards, then an early night.' : 'Nothing left to do. Get an early night.', due ? '<a class="td-btn" href="#/flashcards?mode=due">Recall cards</a>' : '');
    } else if (!working && !m.ahead.length) {
      const nx = m.nextStudy, first = nx && nx.items[0];
      h = hero(when, '', d && d.skipped ? 'Day off' : 'Rest day', nx ? 'Next: ' + relDay(nx.t, now) + ', ' + esc(names(nx)[0]) + '.' : '',
        (first ? '<button type="button" class="td-btn" data-anyway>Study anyway</button>' : '') + (d && d.skipped ? '<button type="button" class="td-quiet" data-unskip="' + m.todayKey + '">Undo the day off</button>' : ''), hello);
    } else if (!S.next) {
      h = doneHero(now, m, when, S, full, pick);
    } else {
      const n = S.next;
      h = hero(when, icon(n.subject || 'exam-skills') + esc(n.over), esc(n.title), esc(n.line), '<a class="td-go" href="' + n.href + '">' + n.btn + '</a>', hello);
    }
    if (days > 1 && (working || m.ahead.length)) {
      h += chooser(pick, full, S) + path(S) +
        aside(S) + '<div class="td-under"><details class="td-more"><summary>Everything planned today</summary><ul class="td-rows">' + rowsToday(m) + '</ul></details>' +
        (d && d.study && d.items.length && !m.borrowed ? '<button type="button" class="td-quiet" data-skip="' + m.todayKey + '">Not today</button>' : '') + '</div>';
    }
    h += '</section>';
    if (m.ticked.length) h += '<p class="td-note">' + esc(topic(m.ticked[0]).title) + (m.ticked.length > 1 ? ' and ' + (m.ticked.length - 1) + ' more are' : ' is') + ' finished: ticked for you. Untick it in today’s list if you want it back.</p>';
    if (days === 1) return h;        /* the day before: nothing else to weigh up */
    h += '<section class="td-pad td-week"><div class="td-two">' + healthHtml(g) + '<a class="td-link" href="#/plan">Open the calendar</a></div>' + weekHtml(m, now) + '</section>';
    return h + again(now, m);
  }
  /* a chapter opened outside the plan is one tap away too */
  function aside(S) {
    if (!S.next) return '';
    const co = A().carryOn && A().carryOn(), ch = co && (/^#\/(?:lesson|practice\/\d\/[\w-]+)\/([\w-]+)/.exec(co.href) || [])[1];
    if (!co || !ch || S.secs.some(x => !x.at && x.ch === ch) || (S.next && S.next.href === co.href)) return '';
    return '<p class="td-aside">Or carry on where you were: <a href="' + co.href + '">' + esc(co.text) + '</a>, ' + esc(co.sub.charAt(0).toLowerCase() + co.sub.slice(1)) + '</p>';
  }
  const relDay = (t, now) => { const n = gapDays(now, t); return n === 1 ? 'tomorrow' : n < 7 ? new Date(t).toLocaleDateString(undefined, { weekday: 'long' }) : dShort(t); };
  function hero(top, over, title, line, act, hello) {
    return '<section class="td-sky"><div class="td-bar"><p class="td-when">' + top + '</p>' + tabs('today') + '</div>' + (hello ? '<p class="td-hello">' + hello + '</p>' : '') +
      '<div class="td-hero"><div>' + (over ? '<p class="td-over">' + over + '</p>' : '') + '<h1>' + title + '</h1>' + (line ? '<p class="td-line">' + line + '</p>' : '') + '</div>' + (act ? '<div class="td-act">' + act + '</div>' : '') + '</div>';
  }
  function doneHero(now, m, when, S, full, pick) {
    const st = P.streak(now), n = S.secs.filter(x => x.at).length, cd = doneToday('cards', now), nx = m.nextStudy;
    const more = pick && full.next ? full.next : null, bits = [n ? sections(n) : '', cd ? plural(cd, 'card') : '', st.current > 1 ? st.current + ' days in a row' : ''].filter(Boolean).join(' · ');
    const go = more ? more.href : nx ? (planTask(nx.items[0]).href) : '';
    return hero(when, TICK + esc(bits || 'Session done'), 'Done for today', nx ? 'Next: ' + relDay(nx.t, now) + ', ' + esc(names(nx)[0]) + '.' : '', go ? '<a class="td-btn" href="' + go + '">Keep going</a>' : '');
  }
  function chooser(pick, full, S) {
    const total = full.min, opts = [15, 30, 60].filter(x => x < total * 0.85);
    if (!opts.length && !pick) return '';
    return '<div class="td-have" role="group" aria-label="How long have you got?"><span>I have</span>' + opts.concat(opts.includes(pick) || !pick ? [] : [pick]).map(x => '<button type="button" data-mins="' + x + '" aria-pressed="' + (pick === x) + '">' + (x === 60 ? '1 h' : x + ' min') + '</button>').join('') +
      '<button type="button" data-mins="0" aria-pressed="' + !pick + '">' + (total ? '<i>Full, </i>' + fmtM(total) : 'Full session') + '</button></div>';
  }
  function path(S) {
    if (S.nodes.length < 2) {        /* only reading: say how far it goes */
      const l = S.next && S.next.k === 'read' ? S.secs.filter(x => !x.at) : [];
      return l.length > 1 ? '<p class="td-reach">' + sections(l.length) + ', to “' + esc(l[l.length - 1].title) + '”</p>' : '';
    }
    return '<ol class="td-path n' + S.nodes.length + '" aria-label="This session">' + S.nodes.map((n, i) => (i ? '<li class="td-join" aria-hidden="true" style="--k:' + i + '"><i></i></li>' : '') +
      '<li class="td-node' + (n.done ? ' done' : S.next === n ? ' now' : '') + '"><a href="' + n.href + '"><b>' + (n.done ? TICK : '') + n.name + '</b><span>' + esc(n.sub) + '</span><small>' + (n.done ? 'done' : fmtM(n.min)) + '</small></a></li>').join('') + '</ol>';
  }
  /* what a day is about, as chapter names: the same names the calendar shows */
  const names = d => pieces(d).map(p => p.label);
  function weekHtml(m, now) {
    return '<ol class="td-days">' + m.days.slice(0, 7).map((d, i) => {
      const on = d.items.length > 0, n = names(d);
      const body = on ? esc(n[0]) : i === 0 && m.list.length ? 'Done' : d.skipped ? 'Day off' : d.light ? 'Light day' : d.study ? 'Free' : 'Rest';
      return '<li class="' + (i === 0 ? 'now' : '') + (on ? '' : ' off') + '"><a href="#/plan?day=' + d.key + '"><span class="d">' + (i === 0 ? 'Today' : dDay(d.t)) + '</span><b>' + new Date(d.t).getDate() + '</b><span class="t">' + body + '</span><span class="h">' + (on && i ? fmtH(d.hours) : '') + '</span></a></li>';
    }).join('') + '</ol>';
  }
  /* weak topics, and an exam-length sitting in the revision weeks */
  function again(now, m) {
    const plan = P.data().plan, weak = P.weakAreas(now, 3, plan && +plan.level), items = [];
    if (m && m.days[0] && m.res.weeks[0].revision && m.res.summary.days >= 3) {
      const ss = window.QBank && window.QBank._load ? Object.values(window.QBank._load().sessions || {}) : [], recent = ss.some(x => x.kind === 'mock' && now - x.created < 6 * P.DAY);
      if (!recent) items.push(['#/qbank?level=' + plan.level, 'Sit a timed session', 'Exam length, exam mix. None in the last week']);
    }
    weak.forEach(s => { const t = topic(s.id); items.push(['#/topic/' + t.id + (s.qTotal ? '/practice' : ''), t.title, s.why]); });
    if (!items.length) return '';
    return '<section class="td-pad td-again"><h2>Worth another look</h2><ul>' + items.slice(0, 3).map(x => '<li><a href="' + x[0] + '"><b>' + esc(x[1]) + '</b><span>' + esc(x[2]) + '</span></a></li>').join('') + '</ul></section>';
  }
  /* today's list in full, with the boxes to tick or untick a topic by hand */
  function rowsToday(m) {
    return (m.today ? m.today.items : []).map(planRow).join('') +
      m.finished.map(f => f.how === 'done' ? doneRow(f.it.id, 'Finished') : doneRow(f.it.id, f.how === 'revised' ? 'Revised today' : 'Today’s share done', true, f.how === 'revised' ? null : pieceName(f.it))).join('') +
      m.ahead.map(a => doneRow(a.id, sections(a.n) + ' read ahead', true, (P.chapters(a.id).find(c => c.id === a.ch) || {}).title)).join('');
  }
  function planRow(it) {
    const t = topic(it.id), on = !!P.data().done[it.id], k = planTask(it), got = k.read.filter(x => x.at).length;
    const what = it.kind === 'revise' ? 'Revise' : k.what || 'Practise';
    /* a slice that is only reading fills itself in from the lesson; the box is for a topic's last slice, or one with no lesson here */
    const box = k.read.length && !(it.practice >= 0.2) ? '<span class="td-dot" aria-hidden="true"></span>'
      : '<input type="checkbox" data-done="' + it.id + '"' + (on ? ' checked' : '') + ' aria-label="Mark ' + esc(t.title) + ' done">';
    return '<li class="td-row' + (on ? ' done' : '') + '">' + box + '<a href="' + k.href + '"><b>' + esc(k.title) + '</b><span>' + what + (got ? ' · ' + got + ' done' : '') + (it.status === 'needs-work' ? ' · <em>weak</em>' : '') + '</span></a><span class="h">' + fmtH(it.hours) + '</span></li>';
  }
  function doneRow(id, label, noBox, title) {
    const t = topic(id); if (!t) return '';
    return '<li class="td-row done">' + (noBox ? TICK : '<input type="checkbox" checked data-done="' + id + '" aria-label="Untick ' + esc(t.title) + '">') + '<a href="#/topic/' + id + '"><b>' + esc(title || t.title) + '</b><span>' + label + '</span></a></li>';
  }

  /* ================= No plan yet ================= */
  /* Three questions, one at a time, each answered with one tap. Nothing is chosen for the visitor. */
  let ask = null;
  const newAsk = () => { const p = P.data().plan || {}; return { step: 'level', level: 0, pathway: '', exam: '', other: false, hours: 0, days: p.days, time: p.time }; };
  function noPlan(now, why) {
    if (!ask) ask = newAsk();
    const reading = openChapter();
    if (reading && !why && ask.step === 'level' && !ask.open) {
      const s = sit(now), pick = s && s.mins != null ? s.mins : 30, S = sitting(now, null, pick);
      const n = S.next;
      return (n ? hero(dLong(now), icon(n.subject || 'exam-skills') + esc(n.over), esc(n.title), esc(n.line), '<a class="td-go" href="' + n.href + '">' + n.btn + '</a>') + chooserFree(pick) + path(S)
        : hero(dLong(now), TICK + sections(S.secs.length), 'Done for today', '', '<a class="td-btn" href="' + (A().carryOn() || { href: '#/learn' }).href + '">Keep going</a>') + chooserFree(pick)) +
        '</section><section class="td-pad td-setup" id="tdAsk">' + askHtml(now, 'h2') + '</section>' + again(now, null);
    }
    /* a chapter just finished: its practice, or the next chapter */
    const co = !why && ask.step === 'level' && !ask.open && A().carryOn && A().carryOn();
    if (co) return hero(dLong(now), esc(co.sub), esc(co.text), '', '<a class="td-go" href="' + co.href + '">' + co.btn + '</a>') + '</section><section class="td-pad td-setup" id="tdAsk">' + askHtml(now, 'h2') + '</section>' + again(now, null);
    return '<section class="td-sky td-tall"><div class="td-bar"><p class="td-when">' + dLong(now) + '</p>' + tabs('today') + '</div>' + (why ? '<p class="td-hello">' + why + '</p>' : '') + '<div class="td-setup" id="tdAsk">' + askHtml(now, 'h1') + '</div></section>' + again(now, null);
  }
  const chooserFree = pick => '<div class="td-have" role="group" aria-label="How long have you got?"><span>I have</span>' + [15, 30, 60].map(x => '<button type="button" data-mins="' + x + '" aria-pressed="' + (pick === x) + '">' + (x === 60 ? '1 h' : x + ' min') + '</button>').join('') + '</div>';
  function askHtml(now, tag) {
    const a = ask, H = t => '<' + tag + ' tabindex="-1" class="td-q">' + t + '</' + tag + '>';
    const crumbs = [];
    if (a.level && a.step !== 'level') crumbs.push('<button type="button" data-back="level">Level ' + ROMAN[a.level] + '</button>');
    if (a.pathway && a.step !== 'pathway' && a.step !== 'level') crumbs.push('<button type="button" data-back="pathway">' + PL.PATHWAYS[a.pathway] + '</button>');
    if (a.exam && a.step === 'hours') crumbs.push('<button type="button" data-back="exam">' + dShort(PL.parseDay(a.exam)) + '</button>');
    const got = crumbs.length ? '<p class="td-got">' + crumbs.join('') + '</p>' : '';
    const opt = (attr, b, s) => '<li><button type="button" ' + attr + '><b>' + b + '</b>' + (s ? '<span>' + s + '</span>' : '') + '</button></li>';
    if (a.step === 'level') return H('Which exam are you sitting?') + '<ul class="td-opts three">' + [1, 2, 3].map(n => opt('data-ask-level="' + n + '"', 'Level ' + ROMAN[n])).join('') + '</ul><p class="td-out">Three taps and this page tells you what to do each day.' + (tag === 'h1' ? ' <a href="#/learn">Or just start reading</a>' : '') + '</p>';
    if (a.step === 'pathway') return got + H('Which pathway?') + '<ul class="td-opts three">' + Object.keys(PL.PATHWAYS).map(k => opt('data-ask-path="' + k + '"', PL.PATHWAYS[k])).join('') + '</ul>';
    if (a.step === 'exam') {
      const ws = PL.windows(a.level, now);
      return got + H('When is it?') + '<ul class="td-opts' + (ws.length === 3 ? ' three' : ws.length === 2 ? ' two' : '') + '">' + ws.map(w => opt('data-ask-exam="' + w[0] + '"', dfmt({ month: 'long', year: 'numeric' })(PL.parseDay(w[0])), range(PL.parseDay(w[0]), PL.parseDay(w[1])) + ' · ' + plural(gapDays(now, PL.parseDay(w[0])), 'day'))).join('') +
        '</ul><div class="td-other"><label for="tdDate">' + (ws.length ? 'Or the day you booked' : 'The day you booked') + '</label><input type="date" id="tdDate" min="' + P.dayKey(P.addDays(now, 1)) + '"><button type="button" class="td-btn" data-ask-date>Use this day</button></div>';
    }
    return got + H('How many hours a week, honestly?') + '<ul class="td-opts wide">' + [5, 10, 15, 20].map(n => { const c = consequence(n, now); return opt('data-ask-hours="' + n + '" class="' + c.k + '"', n + ' hours', c.t); }).join('') + '</ul><p class="td-out">You can change this any time.</p>';
  }
  function consequence(hours, now) {
    const a = ask, set = { level: a.level, pathway: a.pathway || null, exam: a.exam, hours, days: a.days }, r = PL.build(set, now);
    if (!r.ok) return { k: '', t: '' };
    if (r.summary.last) return { k: 'ok', t: 'Goes over what you know' };
    if (r.dropped.length) return { k: 'over', t: r.dropped.length + ' of ' + r.summary.topics + ' topics won’t fit' };
    const l = PL.schedule(r, set).filter(d => d.items.some(i => i.kind === 'learn')).pop(), end = l ? l.t : now, n = Math.round(gapDays(end, r.summary.exam) / 7);
    return { k: 'ok', t: 'Done by ' + dShort(end) + ', ' + plural(n, 'week') + ' to revise' };
  }
  function wireAsk(root, redraw) {
    const box = $('#tdAsk', root); if (!box) return;
    const step = s => { ask.step = s; ask.open = true; const big = !!$('h1', box); box.innerHTML = askHtml(Date.now(), big ? 'h1' : 'h2'); wireAsk(root, redraw); const q = $('.td-q', box); if (q) q.focus({ preventScroll: true }); };
    const on = (sel, f) => $$(sel, box).forEach(b => b.addEventListener('click', () => f(b)));
    on('[data-back]', b => { ask.open = false; step(b.dataset.back); });
    on('[data-ask-level]', b => { ask.level = +b.dataset.askLevel; ask.pathway = ''; ask.exam = ''; step(ask.level === 3 ? 'pathway' : 'exam'); });
    on('[data-ask-path]', b => { ask.pathway = b.dataset.askPath; step('exam'); });
    on('[data-ask-exam]', b => { ask.exam = b.dataset.askExam; step('hours'); });
    on('[data-ask-date]', () => { const v = $('#tdDate', box).value, t = PL.parseDay(v); if (!t || t <= P.dayStart(Date.now())) { $('#tdDate', box).focus(); return; } ask.exam = v; step('hours'); });
    on('[data-ask-hours]', b => {
      const old = P.data().plan || {};
      P.data().plan = { level: ask.level, exam: ask.exam, hours: +b.dataset.askHours, pathway: ask.pathway || null, days: ask.days || [0, 1, 2, 3, 4, 5, 6], time: ask.time || '19:00', since: Date.now(), credit: old.credit || {}, untick: old.untick || {}, skips: {} };
      P.setting('sitting', null); P.save(); ask = null; redraw(true);
    });
  }

  function viewToday() {
    document.title = 'Today · Casework';
    return { html: '<div class="td">' + todayHtml(Date.now()) + '</div>', nav: 'study', after: wireToday };
  }
  function wireToday(root) {
    const redraw = top => { $('.td', root).innerHTML = todayHtml(Date.now()); $('.td', root).classList.add('still'); wire(); keepFocus(root); if (top) window.scrollTo({ top: 0, behavior: 'instant' }); };
    const wire = () => {
      $$('[data-mins]', root).forEach(b => b.addEventListener('click', () => { setSit(Date.now(), { mins: +b.dataset.mins }); redraw(); const x = $('[data-mins="' + b.dataset.mins + '"]', root); if (x) x.focus({ preventScroll: true }); }));
      $$('[data-anyway]', root).forEach(b => b.addEventListener('click', () => { setSit(Date.now(), { mins: 15, anyway: true }); redraw(true); }));
      wirePlan(root, redraw); wireAsk(root, redraw);
    };
    wire();
  }
  /* a redraw removes the button that was pressed: put the reader back at the top of the page's content */
  function keepFocus(root) { const h = $('h1', root); if (h && (!document.activeElement || document.activeElement === document.body)) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
  /* buttons shared by both pages: tick a topic, take or undo a day off, set the hours that fit */
  function wirePlan(root, redraw) {
    $$('[data-done]', root).forEach(cb => cb.addEventListener('change', () => {
      P.setDone(cb.dataset.done, cb.checked);
      const pl = P.data().plan;
      if (pl && !cb.checked) { pl.untick = pl.untick || {}; pl.untick[cb.dataset.done] = Date.now(); P.save(); }
      $$('[data-done="' + cb.dataset.done + '"]', root).forEach(x => { x.checked = cb.checked; x.closest('.td-row').classList.toggle('done', cb.checked); });
    }));
    $$('[data-skip]', root).forEach(b => b.addEventListener('click', () => { const pl = P.data().plan; pl.skips = pl.skips || {}; pl.skips[b.dataset.skip] = 1; P.save(); redraw(); }));
    $$('[data-unskip]', root).forEach(b => b.addEventListener('click', () => { const pl = P.data().plan; if (pl.skips) delete pl.skips[b.dataset.unskip]; P.save(); redraw(); }));
    $$('[data-later]', root).forEach(b => b.addEventListener('click', () => { P.data().plan.exam = b.dataset.later; P.save(); redraw(); }));
    $$('[data-fit]', root).forEach(b => b.addEventListener('click', () => { P.data().plan.hours = +b.dataset.fit; P.save(); redraw(); }));
  }

  /* ================= Calendar ================= */
  /* What each past day held, from what was saved as it happened */
  function history(now) {
    const out = {}, at = t => (out[P.dayKey(t)] = out[P.dayKey(t)] || { ch: {}, q: 0, c: 0 });
    (window.READINGS || []).forEach(r => { if (!(window.LESSON_INDEX || {})[r.id]) return; const got = window.LessonProgress.read(r.id); Object.keys(got).forEach(s => { if (+got[s]) { const d = at(+got[s]); d.ch[r.id] = (d.ch[r.id] || 0) + 1; } }); });
    [['qs', 'q'], ['cards', 'c']].forEach(([kind, k]) => Object.values(window.Store.all(kind)).forEach(e => (e.history || []).forEach(h => { at(h.t)[k]++; })));
    return out;
  }
  /* the chapters a day touches, as { key, label, kind } */
  function pieces(d) {
    const o = [], add = x => { if (!o.some(y => y.key === x.key)) o.push(x); };
    d.items.forEach(it => {
      const sid = topic(it.id).subject;
      if (it.kind === 'revise') return add({ key: 'revise', label: 'Revision', kind: 'rev' });
      const chs = P.chapters(it.id).filter(c => c.taught), ids = [...new Set((it.read || []).filter(x => !x.at).map(x => x.ch))];
      ids.forEach(id => add({ key: id, label: chs.find(c => c.id === id).title, kind: 'plan', sid }));
      if (!ids.length) add({ key: chs.length ? chs[chs.length - 1].id : it.id, label: chs.length ? chs[chs.length - 1].title : topic(it.id).title, kind: 'plan', sid });
    });
    return o;
  }
  function pastPieces(x) {
    if (!x) return [];
    const o = Object.keys(x.ch).map(id => ({ key: id, label: chapterOf(id).title, kind: 'was', n: x.ch[id] }));
    if (!o.length && x.q + x.c) o.push({ key: 'answers', label: 'Practice', kind: 'was' });
    return o;
  }
  /* one row of seven days, with every chapter as a bar across the days it takes */
  function weekModel(start, m, hist, now) {
    const by = m.byKey, today = P.dayStart(now), exam = PL.parseDay(m.plan.exam), win = PL.windowOf(m.plan.level, m.plan.exam), days = [];
    for (let i = 0; i < 7; i++) {
      const t = P.addDays(start, i), key = P.dayKey(t), d = by[key], x = hist[key];
      const past = t < today, isExam = t === exam;
      let ps = past ? pastPieces(x) : d ? pieces(d) : [];
      if (t === today && x) { const w = pastPieces(x).filter(p => !ps.some(q => q.key === p.key)); ps = w.concat(ps); }
      days.push({ t, key, d, x, past, isExam, window: !isExam && win && key > win[0] && key <= win[1], today: t === today, ps });
    }
    const bars = [];
    days.forEach((c, i) => c.ps.forEach(p => {
      const prev = bars.find(b => b.key === p.key && b.kind === p.kind && b.to === i - 1);
      if (prev) { prev.to = i; prev.n = (prev.n || 0) + (p.n || 0); } else bars.push(Object.assign({ from: i, to: i }, p));
    }));
    const lanes = [];
    bars.forEach(b => { let l = lanes.findIndex(end => end < b.from); if (l < 0) l = lanes.push(-1) - 1; lanes[l] = b.to; b.lane = l; });
    return { days, bars, lanes: lanes.length, start, hours: sum(days.map(c => c.d ? c.d.hours : 0)) };
  }
  const barHtml = b => '<span class="td-run ' + b.kind + '" style="grid-column:' + (b.from + 1) + '/' + (b.to + 2) + ';grid-row:' + (b.lane + 1) + '" aria-hidden="true"><span>' + (b.kind === 'was' ? TICK : '') + esc(b.label) + '</span></span>';
  function cellLabel(c) {
    return dFull(c.t) + ', ' + (c.isExam ? 'exam day' : c.past ? (c.ps.length ? 'done: ' + c.ps.map(p => p.label).join(', ') : 'nothing recorded')
      : !c.d ? 'after the exam' : c.d.skipped ? 'day off' : c.d.light ? 'light day before the exam' : c.d.items.length ? fmtH(c.d.hours) + ': ' + names(c.d).join(', ') : c.d.study ? 'free' : 'rest day');
  }
  const cellHtml = (c, sel, extra) => '<button type="button" class="td-day' + (c.today ? ' now' : '') + (c.past ? ' past' : '') + (c.isExam ? ' exam' : '') + (c.window ? ' win' : '') + (!c.past && !(c.d && c.d.items.length) && !c.today ? ' rest' : '') + (c.out ? ' out' : '') + (sel === c.key ? ' sel' : '') + '" data-day="' + c.key + '" aria-label="' + esc(cellLabel(c)) + '"' + (extra || '') + '><b>' + new Date(c.t).getDate() + '</b><span>' + (c.isExam ? 'Exam' : c.d && c.d.skipped ? 'Off' : c.d && c.d.items.length ? fmtH(c.d.hours) : '') + '</span></button>';
  function weeksOf(ym, m, hist, now) {
    const y = Math.floor(ym / 12), mo = ym % 12, first = new Date(y, mo, 1).getTime(), out = [];
    for (let s = P.addDays(first, -((new Date(first).getDay() + 6) % 7)); new Date(s) < new Date(y, mo + 1, 1); s = P.addDays(s, 7)) { const w = weekModel(s, m, hist, now); w.days.forEach(c => { c.out = new Date(c.t).getMonth() !== mo; }); out.push(w); }
    return out;
  }
  function monthHtml(ws, sel) {
    return '<div class="td-month"><div class="td-dow" aria-hidden="true">' + PL.DOW.map(x => '<span>' + x + '</span>').join('') + '</div>' +
      ws.map(w => '<div class="td-wk"><div class="td-cells">' + w.days.map(c => cellHtml(c, sel)).join('') + '</div><div class="td-bars">' + w.bars.map(barHtml).join('') + '</div></div>' + (w.days.some(c => c.key === sel) ? '<div class="td-detail" id="tdDetail" aria-live="polite"></div>' : '')).join('') + '</div>';
  }
  /* the same chapter on Mon and Wed is one line */
  function perChapter(bars) {
    const o = [], say = b => PL.DOW[b.from] + (b.to > b.from ? ' to ' + PL.DOW[b.to] : '');
    bars.slice().sort((a, b) => a.from - b.from || a.to - b.to).forEach(b => { const x = o.find(y => y.key === b.key && y.kind === b.kind); if (x) x.when += ', ' + say(b); else o.push(Object.assign({ when: say(b) }, b)); });
    return o;
  }
  function listHtml(ws, sel, now) {
    const today = P.dayStart(now);
    const one = w => {
      const isNow = today >= w.start && today < P.addDays(w.start, 7), end = P.addDays(w.start, 6);
      return '<section class="td-lw"><h3>' + (isNow ? 'This week' : range(w.start, end)) + '<span>' + (w.hours ? fmtH(w.hours) : '') + '</span></h3><div class="td-strip">' + w.days.map((c, i) => cellHtml(c, sel, ' data-l="' + PL.DOW[i][0] + '"')).join('') + '</div>' +
        '<ul class="td-runs">' + perChapter(w.bars).map(b => '<li class="' + b.kind + '"><span class="d">' + b.when + '</span><span class="t">' + (b.kind === 'was' ? TICK : '') + esc(b.label) + '</span></li>').join('') + '</ul>' +
        (w.days.some(c => c.key === sel) ? '<div class="td-detail" id="tdDetail" aria-live="polite"></div>' : '') + '</section>';
    };
    /* weeks already behind you fold away, so the list opens on this one */
    const old = ws.filter(w => P.addDays(w.start, 7) <= today), rest = ws.filter(w => !old.includes(w));
    return '<div class="td-list">' + (old.length && rest.length ? '<details class="td-more"' + (old.some(w => w.days.some(c => c.key === sel)) ? ' open' : '') + '><summary>Earlier this month</summary>' + old.map(one).join('') + '</details>' : old.map(one).join('')) + rest.map(one).join('') + '</div>';
  }
  function detailHtml(key, m, hist, now) {
    const d = m.byKey[key], x = hist[key], t = PL.parseDay(key), past = t < P.dayStart(now), exam = key === m.plan.exam;
    let h = '<div class="td-dh"><h3>' + dLong(t) + '</h3>';
    if (exam) return h + '</div><p>Exam day. Nothing to study.</p>';
    if (past) {
      const bits = x ? [x.q ? plural(x.q, 'answer') : '', x.c ? plural(x.c, 'card') : ''].filter(Boolean).join(' · ') : '';
      return h + (bits ? '<span>' + bits + '</span>' : '') + '</div>' + (x ? '<ul class="td-rows">' + Object.keys(x.ch).map(id => '<li class="td-row was">' + TICK + '<a href="' + inChapter(id) + '"><b>' + esc(chapterOf(id).title) + '</b><span>' + sections(x.ch[id]) + ' read</span></a></li>').join('') + '</ul>' : '<p>Nothing recorded. Its work moved on to later days.</p>');
    }
    if (!d) return h + '</div><p>After your exam.</p>';
    const today = key === m.todayKey;
    h += (d.items.length ? '<span>' + fmtH(d.hours) + '</span>' : '') +
      (d.skipped ? '<button type="button" class="td-quiet" data-unskip="' + key + '">Undo the day off</button>' : d.study && (d.items.length || today) ? '<button type="button" class="td-quiet" data-skip="' + key + '">Take this day off</button>' : '') + '</div>';
    const rows = today ? rowsToday(m) : d.items.map(planRow).join('');
    return h + (rows ? '<ul class="td-rows">' + rows + '</ul>' : '<p>' + (d.skipped ? 'Day off. Its work is spread over your next study days.' : d.light ? 'The day before your exam. A few cards, then an early night.' : d.study ? 'Nothing planned.' : 'Rest day.') + '</p>') + (today ? '<a class="td-btn" href="#/today">Go to today</a>' : '');
  }
  /* the way to the exam: one stop per subject, in the order the plan takes them */
  function roadHtml(m, now) {
    const S = m.res.summary, stops = [], items = [];
    m.days.forEach(d => d.items.forEach(i => { if (i.kind === 'learn') { let a = items.find(x => x.area === i.area); if (!a) items.push(a = { area: i.area, from: d.t, to: d.t }); a.to = d.t; } }));
    m.res.areas.forEach(a => {
      const w = Object.values(m.res.work).filter(c => c.area === a.area), r = sum(w.map(c => c.work.sections - c.work.chapters.reduce((n, ch) => n + ch.sections.filter(x => !x.at).length, 0))), of = sum(w.map(c => c.work.sections));
      const it = items.find(x => x.area === a.name), sid = w.length ? topic(w[0].id).subject : 'exam-skills';
      const gone = m.res.dropped.filter(x => x.area === a.area).length;
      stops.push({ at: items.indexOf(it), name: a.name, sid, r, of, from: it ? it.from : null, to: it ? it.to : null, done: !it && !gone, left: !it && gone });
    });
    if (S.last) stops.splice(0, stops.length, ...stops.filter(s => s.done));      /* in the last week, only what is known */
    stops.sort((a, b) => (b.done ? 1 : 0) - (a.done ? 1 : 0) || (a.left ? 1 : 0) - (b.left ? 1 : 0) || a.at - b.at);
    const rv = m.days.find(d => d.t > P.dayStart(now) - 1 && d.items.length && d.items.every(i => i.kind === 'revise'));
    const li = (cls, ic, name, sub, day) => '<li class="' + cls + '">' + (day ? '<button type="button" data-jump="' + P.dayKey(day) + '">' : '<span class="b">') + '<i>' + ic + '</i><b>' + name + '</b><span>' + sub + '</span>' + (day ? '</button>' : '</span>') + '</li>';
    const nowAt = stops.findIndex(s => s.from);
    const l3 = { 'Portfolio construction': 'Construction', 'Performance measurement': 'Performance', 'Derivatives and risk management': 'Derivatives' };
    return '<ol class="td-road" aria-label="The way to your exam">' + stops.map((s, i) => li((s.done ? 'done' : '') + (i === nowAt ? ' now' : '') + (s.left ? ' left' : ''), s.done ? TICK : window.SubjIcon(s.sid), esc(l3[s.name] || s.name), s.done ? 'Done' : s.left ? 'Won’t fit' : i === nowAt ? 'To ' + dShort(s.to) : dShort(s.from), s.from)).join('') +
      (rv ? li('rev' + (nowAt < 0 ? ' now' : ''), LOOP, 'Revision', dShort(rv.t), rv.t) : '') + li('exam', FLAG, 'Exam', dShort(S.exam), S.exam) + '</ol>';
  }
  function formHtml(p) {
    const seg = (l, items) => '<div class="td-f wide"><span class="lbl">' + l + '</span><div class="td-seg" role="group" aria-label="' + l + '">' + items + '</div></div>', b = (at, on, t) => '<button type="button" ' + at + ' aria-pressed="' + !!on + '">' + t + '</button>';
    const days = PL.studyDays(p), ws = PL.windows(p.level, Date.now());
    return '<form id="planForm" novalidate>' + seg('Level', [1, 2, 3].map(n => b('data-level="' + n + '"', +p.level === n, ROMAN[n])).join('')) +
      (+p.level === 3 ? seg('Pathway', Object.keys(PL.PATHWAYS).map(k => b('data-path="' + k + '"', p.pathway === k, PL.PATHWAYS[k])).join('')) : '') +
      '<div class="td-f"><label class="lbl" for="pfExam">Exam day</label><input type="date" id="pfExam" min="' + P.dayKey(P.addDays(Date.now(), 1)) + '" value="' + esc(p.exam) + '"></div>' +
      '<div class="td-f"><label class="lbl" for="pfHours">Hours a week</label><input type="number" id="pfHours" min="1" max="60" step="0.5" inputmode="decimal" value="' + esc(p.hours) + '"></div>' +
      seg('Days you study', PL.DOW.map((d, i) => b('data-dow="' + i + '"', days.includes(i), d)).join('')) +
      '<div class="td-f"><label class="lbl" for="pfTime">Start time</label><input type="time" id="pfTime" value="' + esc(p.time || '19:00') + '" step="900"></div>' +
      '<p class="td-help">' + (PL.windowOf(p.level, p.exam) && ws.some(w => w[0] === p.exam) ? 'This is the first day of your exam window. Put in your own day once you have booked it. ' : '') + 'That is about ' + fmtH(PL.blockLength(p) / 60) + ' on each study day. If you also study from other material, count only the hours you spend here.</p></form><p class="td-err" id="planErr" aria-live="polite"></p>';
  }

  const cal = { ym: null, sel: null, view: null, open: false };
  const wide = () => window.matchMedia('(min-width: 860px)').matches;
  function planPage(now) {
    const plan = P.data().plan, m = sessionModel(now);
    if (!m || m.error) {
      if (!ask) ask = newAsk();
      const passed = plan && plan.exam && PL.parseDay(plan.exam) <= P.dayStart(now);
      return '<section class="td-sky td-tall"><div class="td-bar"><p class="td-when">Calendar</p>' + tabs('plan') + '</div>' + (passed ? '<p class="td-hello">Your exam date has passed. When is the next one?</p>' : '') + '<div class="td-setup" id="tdAsk">' + askHtml(now, 'h1') + '</div></section>';
    }
    m.byKey = {}; m.days.forEach(d => { m.byKey[d.key] = d; });
    const S = m.res.summary, g = health(m, now), set = m.plan, days = PL.studyDays(set);
    let h = '<section class="td-sky"><div class="td-bar"><p class="td-when">Level ' + ROMAN[set.level] + ' · ' + dShort(S.exam) + '</p>' + tabs('plan') + '</div>' +
      '<div class="td-two"><div class="td-health ' + g.k + '"><h1>' + (g.k === 'last' ? g.h : plural(S.days, 'day') + ' to go') + '</h1><p>' + (g.k === 'last' ? '' : '<b><i aria-hidden="true"></i>' + g.h + '.</b> ') + g.p + '</p></div>' +
      '<div class="td-act">' + (g.fit ? '<button type="button" class="td-go" data-fit="' + g.fit + '">Make it ' + g.fit + ' h a week</button>' : '') + laterHtml(g) + '<button type="button" class="td-btn" id="planEdit" aria-expanded="' + cal.open + '" aria-controls="planSet">Change the plan</button></div></div>' +
      '<div class="td-set" id="planSet"' + (cal.open ? '' : ' hidden') + '>' + formHtml(set) + '</div>' + roadHtml(m, now) + '</section>';
    h += '<section class="td-pad td-cal" aria-labelledby="mTitle"><div class="td-nav"><button type="button" data-mstep="-1" aria-label="Previous month">‹</button><h2 id="mTitle" aria-live="polite"></h2><button type="button" data-mstep="1" aria-label="Next month">›</button>' +
      '<div class="td-seg td-view" role="group" aria-label="Calendar view"><button type="button" data-calview="month">Month</button><button type="button" data-calview="list">Weeks</button></div></div><div id="mGrid"></div></section>';
    h += '<section class="td-pad td-out2"><div class="td-two"><div><h2>Hold the time in your own calendar</h2><p>One repeating ' + fmtH(PL.blockLength(set) / 60) + ' block at ' + esc(set.time || '19:00') + (days.length === 7 ? ' every day' : ' on ' + days.slice().sort().map(i => PL.DOW[i]).join(', ')) + ', until the exam. It opens Today, so it never needs editing.</p></div>' +
      '<div class="td-act"><a class="td-btn" id="planGoogle" href="#" target="_blank" rel="noopener">Google Calendar</a><button class="td-btn" id="planIcs" type="button">Apple or Outlook</button><button class="td-btn" id="planPrint" type="button">Print</button></div></div></section>';
    h += '<section class="td-pad td-fold">' +
      (m.res.dropped.length ? '<details class="td-more"><summary>' + (S.last ? 'Not covered' : 'What won’t fit') + ' (' + m.res.dropped.length + ')</summary><ul class="td-rows">' + m.res.dropped.map(c => '<li class="td-row"><span class="td-dot"></span><a href="#/topic/' + c.id + '"><b>' + esc(c.title) + '</b><span>' + esc(c.areaName) + '</span></a><span class="h">' + fmtH(c.hours) + '</span></li>').join('') + '</ul></details>' : '') +
      '<details class="td-more" id="planAll"><summary>Every week to the exam</summary><div></div></details>' +
      '<details class="td-more"><summary>How the order is set</summary><p>Subjects with the most marks come first, raised by what you miss and what you haven’t started. Chapters keep the curriculum’s order inside a subject. The last ' + (S.reserveWeeks === 1 ? 'week is' : S.reserveWeeks + ' weeks are') + ' for revision.</p><table class="td-table"><thead><tr><th>Subject</th><th>Exam weight</th><th>Topics here</th></tr></thead><tbody>' +
        m.res.areas.map(a => '<tr><td>' + esc(a.name) + '</td><td>' + esc(a.range) + '</td><td>' + a.topics + '</td></tr>').join('') + '</tbody></table></details>' +
      (S.taught < S.chapters ? '<p class="td-note">' + (S.taught ? S.taught + ' of ' + S.chapters + ' chapters at this level have a full lesson here so far. For the others' : 'The full lessons for this level aren’t written yet. For now') + ' the plan counts practice only, so leave time to read those chapters elsewhere.</p>' : '') + '</section>';
    return h;
  }
  const allWeeks = m => '<ol class="td-all">' + m.res.weeks.map(w => '<li><h3>' + (w.i === 0 ? 'This week' : range(w.start, w.end)) + '<span>' + (w.revision ? 'Revision · ' : '') + fmtH(w.used) + '</span></h3>' + (w.items.length ? '<ul class="td-rows">' + w.items.map(planRow).join('') + '</ul>' : '<p>Free week.</p>') + '</li>').join('') + '<li><h3>Exam<span>' + dFull(m.res.summary.exam) + '</span></h3></li></ol>';
  function viewPlan(parts, params) {
    document.title = 'Calendar · Casework';
    if (params && params.day) { cal.sel = params.day; cal.ym = null; }
    return { html: '<div class="td">' + planPage(Date.now()) + '</div>', nav: 'study', after: root => wireCalendar(root, params && params.day) };
  }
  const ymOf = t => { const d = new Date(t); return d.getFullYear() * 12 + d.getMonth(); };
  function wireCalendar(root, asked) {
    const now = Date.now(), box = $('.td', root);
    const redraw = top => { box.innerHTML = planPage(Date.now()); box.classList.add('still'); wire(); keepFocus(root); if (top) window.scrollTo({ top: 0, behavior: 'instant' }); };
    const wire = () => {
      wireAsk(root, redraw);
      const m = sessionModel(now); if (!m || m.error) return;
      m.byKey = {}; m.days.forEach(d => { m.byKey[d.key] = d; });
      const hist = history(now), seenDays = Object.keys(hist).sort(), minYM = Math.min(ymOf(now), seenDays.length ? Math.max(ymOf(PL.parseDay(seenDays[0])), ymOf(now) - 12) : ymOf(now)), maxYM = ymOf(PL.parseDay(m.plan.exam));
      if (cal.ym == null) cal.ym = cal.sel && PL.parseDay(cal.sel) ? ymOf(PL.parseDay(cal.sel)) : ymOf(now);
      if (!cal.view) cal.view = wide() ? 'month' : 'list';
      const draw = keep => {
        cal.ym = Math.max(minYM, Math.min(maxYM, cal.ym));
        const ws = weeksOf(cal.ym, m, hist, now), g = $('#mGrid', root);
        $('#mTitle', root).textContent = new Date(Math.floor(cal.ym / 12), cal.ym % 12, 1).toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
        g.innerHTML = cal.view === 'month' ? monthHtml(ws, cal.sel) : listHtml(ws, cal.sel, now);
        $$('[data-mstep]', root).forEach(b => { const n = cal.ym + +b.dataset.mstep; b.disabled = n < minYM || n > maxYM; });
        $$('[data-calview]', root).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.calview === cal.view)));
        const det = $('#tdDetail', g); if (det) { det.innerHTML = detailHtml(cal.sel, m, hist, now); wirePlan(det, redraw); }
        $$('[data-day]', g).forEach(b => b.addEventListener('click', () => { const k = b.dataset.day; cal.sel = cal.sel === k ? null : k; draw(); const x = $('[data-day="' + k + '"]', g); if (x) x.focus({ preventScroll: true }); }));
      };
      draw();
      $$('[data-mstep]', root).forEach(b => b.addEventListener('click', () => { cal.ym += +b.dataset.mstep; cal.sel = null; draw(); }));
      $$('[data-calview]', root).forEach(b => b.addEventListener('click', () => { cal.view = b.dataset.calview; draw(); }));
      $$('[data-jump]', root).forEach(b => b.addEventListener('click', () => { cal.sel = b.dataset.jump; cal.ym = ymOf(PL.parseDay(cal.sel)); draw(); const c = $('.td-cal', root); if (window.Motion) window.Motion.scrollTo(c); else c.scrollIntoView(); }));
      const road = $('.td-road', root), at = road && $('.now', road); if (at && road.scrollWidth > road.clientWidth) road.scrollLeft = Math.max(0, at.offsetLeft - 20);
      wirePlan(root, redraw); wireForm(root, redraw);
      const todayUrl = location.origin + location.pathname + '#/today';
      $('#planIcs', root).addEventListener('click', () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([PL.icsBlocks(P.data().plan, Date.now(), todayUrl)], { type: 'text/calendar' })); a.download = 'cfa-study-block.ics'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); });
      $('#planGoogle', root).href = PL.googleLink(P.data().plan, Date.now(), todayUrl);
      const all = $('#planAll', root), fill = () => { const d = $('div', all); if (!d.innerHTML) { d.innerHTML = allWeeks(m); wirePlan(d, redraw); } };
      all.addEventListener('toggle', () => { if (all.open) fill(); });
      $('#planPrint', root).addEventListener('click', () => { fill(); all.open = true; window.print(); });
      if (asked) { const x = $('#tdDetail', root); asked = null; if (x) setTimeout(() => x.scrollIntoView({ block: 'center' }), 60); }
    };
    wire();
  }
  function wireForm(root, redraw) {
    const ed = $('#planEdit', root), set = $('#planSet', root), err = $('#planErr', root), pl = () => P.data().plan;
    ed.addEventListener('click', () => { cal.open = set.hidden; set.hidden = !cal.open; ed.setAttribute('aria-expanded', String(cal.open)); });
    /* nothing is saved until it makes a plan that works */
    const change = o => {
      const next = Object.assign({}, pl(), o), r = PL.build(next, Date.now());
      if (!next.days || !next.days.length) { err.textContent = 'Pick at least one day.'; return false; }
      if (!r.ok) { err.textContent = r.error; return false; }
      P.data().plan = next; P.save();
      const id = document.activeElement && document.activeElement.id; redraw(); if (id && document.getElementById(id)) document.getElementById(id).focus({ preventScroll: true });
      return true;
    };
    const on = (sel, f) => $$(sel, set).forEach(b => b.addEventListener('click', () => f(b)));
    on('[data-level]', b => { const level = +b.dataset.level, w = PL.windows(level, Date.now()), same = PL.windowOf(pl().level, pl().exam);
      /* another level sits on other days: move to its first window on or after the old date */
      const exam = same ? ((w.find(x => x[1] >= pl().exam) || w[w.length - 1] || [pl().exam])[0]) : pl().exam;
      change({ level, exam, pathway: level === 3 ? pl().pathway || 'pm' : null }); });
    on('[data-path]', b => change({ pathway: b.dataset.path }));
    on('[data-dow]', b => { const i = +b.dataset.dow, d = PL.studyDays(pl()); change({ days: (d.includes(i) ? d.filter(x => x !== i) : d.concat(i)).sort() }); });
    $('#pfExam', set).addEventListener('change', e => change({ exam: e.target.value }));
    $('#pfTime', set).addEventListener('change', e => change({ time: e.target.value || '19:00' }));
    $('#pfHours', set).addEventListener('change', e => change({ hours: +e.target.value }));
    $('#planForm', set).addEventListener('submit', e => { e.preventDefault(); });
  }

  Routes.today = viewToday;
  Routes.plan = viewPlan;
})();
