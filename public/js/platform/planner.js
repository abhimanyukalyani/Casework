/* Study planner: lays out this site's topics week by week from today to the exam.
   Order: the subjects worth the most marks, and the ones you have missed most, come first. Topics inside a
   subject keep their natural order. If the hours don't cover everything, the lowest-priority topics are left out
   and listed, with the hours a week that would fit them. The last weeks are kept for revision.
   A topic's hours are its chapters' lessons still to read plus its practice. Reading is counted section by section from
   what the reader has marked read, so nothing about it is saved in the plan; practice is credited in plan.credit.
   Exam weights: midpoints of CFA Institute's published 2027 topic weight ranges (checked on cfainstitute.org, 22 Dec 2026). */
(function (root) {
  'use strict';
  const WEIGHTS = {
    1: { ethics: 12.5, quant: 12.5, economics: 7.5, fsa: 12.5, corporate: 7.5, equity: 12.5, 'fixed-income': 12.5, derivatives: 7.5, alternatives: 7.5, portfolio: 10 },
    2: { ethics: 12.5, quant: 7.5, economics: 7.5, fsa: 12.5, corporate: 7.5, equity: 12.5, 'fixed-income': 12.5, derivatives: 7.5, alternatives: 7.5, portfolio: 12.5 },
    3: { ethics: 12.5, derivatives: 12.5, performance: 7.5, construction: 17.5, allocation: 17.5, pathway: 32.5, skills: 7.5 }
  };
  const RANGES = {
    1: { ethics: '10–15%', quant: '11–14%', economics: '6–9%', fsa: '11–14%', corporate: '6–9%', equity: '11–14%', 'fixed-income': '11–14%', derivatives: '6–9%', alternatives: '6–9%', portfolio: '8–12%' },
    2: { ethics: '10–15%', quant: '5–10%', economics: '5–10%', fsa: '10–15%', corporate: '5–10%', equity: '10–15%', 'fixed-income': '10–15%', derivatives: '5–10%', alternatives: '5–10%', portfolio: '10–15%' },
    3: { ethics: '10–15%', derivatives: '10–15%', performance: '5–10%', construction: '15–20%', allocation: '15–20%', pathway: '30–35%', skills: 'all papers' }
  };
  const L3_AREA_NAMES = { ethics: 'Ethics', derivatives: 'Derivatives and risk management', performance: 'Performance measurement', construction: 'Portfolio construction', allocation: 'Asset allocation', pathway: 'Your pathway', skills: 'Exam skills' };
  /* Level III topics mapped to the 2027 exam areas (core) or a pathway */
  const L3_AREA = {
    'l3-constructed-response': 'skills', 'l3-cme': 'allocation', 'l3-asset-allocation': 'allocation', 'l3-behavioural': 'allocation',
    'l3-immunisation': 'construction', 'l3-trading-costs': 'construction', 'l3-attribution': 'performance',
    'l3-overlay-derivatives': 'derivatives', 'l3-option-strategies': 'derivatives', 'l3-currency-management': 'derivatives',
    'l3-ethics-gips': 'ethics',
    'l3-ips': 'pw', 'l3-taxes-concentrated': 'pw',
    'l3-equity-strategies': 'pm', 'l3-yield-curve-strategies': 'pm', 'l3-credit-strategies': 'pm',
    'l3-private-structures': 'pmk', 'l3-buyouts': 'pmk', 'l3-private-debt': 'pmk', 'l3-real-assets': 'pmk'
  };
  const PATHWAYS = { pm: 'Portfolio management', pmk: 'Private markets', pw: 'Private wealth' };
  /* Rough hours for each teaching format, first pass */
  const HOURS = { explain: 0.5, story: 0.25, calculator: 0.75, builder: 1, case: 1, branching: 0.75, casefile: 1, written: 1, spot: 0.5, arbitrage: 0.5, practice: 0.75 };

  /* Exam windows, first and last day, as published on cfainstitute.org (dates and fees page, read 23 Dec 2026).
     A plan aims for the first day until the candidate enters the day they booked. Add new windows here each year. */
  const EXAMS = {
    1: [['2027-02-22', '2027-02-28'], ['2027-05-11', '2027-05-17'], ['2027-08-15', '2027-08-22'], ['2027-11-13', '2027-11-19']],
    2: [['2027-05-18', '2027-05-22'], ['2027-08-23', '2027-08-27'], ['2027-11-20', '2027-11-24']],
    3: [['2027-02-18', '2027-02-21'], ['2027-08-11', '2027-08-14']]
  };
  const windows = (level, now) => (EXAMS[level] || []).filter(w => parseDay(w[0]) > dayStart(now || Date.now()));
  const windowOf = (level, exam) => (EXAMS[level] || []).find(w => w[0] <= exam && exam <= w[1]) || null;

  let D = null;
  function init(deps) { D = deps; return api; }
  function deps() { return D || { TOPICS: root.TOPICS, SUBJECTS: root.SUBJECTS, Progress: root.Progress }; }

  const dayStart = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const addDays = (t, n) => { const d = new Date(t); d.setDate(d.getDate() + n); return d.getTime(); };
  const parseDay = s => { const t = new Date(String(s) + 'T00:00:00').getTime(); return isNaN(t) ? null : t; };
  const r25 = x => Math.max(0.25, Math.round(x * 4) / 4);

  const chaptersFor = id => { const P = deps().Progress; return P && P.chapters ? P.chapters(id) : []; };
  /* practice hours for a topic: every step on its page, less the "explain" step where a full lesson teaches it */
  function practiceHours(t, taught) {
    return t.path.filter(f => !(taught && f === 'explain')).reduce((a, f) => a + (HOURS[f] || 0.75), 0) * (t.level === 1 ? 1 : 1.15);
  }
  /* What a topic still takes. `before`: sections read from that moment on still count as unread, so today's
     own reading doesn't reshuffle today. credit: practice hours already done. */
  function topicWork(t, credit, before) {
    const ch = chaptersFor(t.id), taught = ch.filter(c => c.taught);
    const secs = [].concat(...taught.map(c => c.sections));
    const unread = secs.filter(s => !(s.at && (before == null || s.at < before)));
    const sum = a => a.reduce((x, s) => x + s.min, 0) / 60;
    const practice = practiceHours(t, taught.length > 0);
    const readLeft = sum(unread), practiceLeft = Math.max(0, practice - (credit || 0));
    return { chapters: ch, taught: taught.length, sections: secs.length, unread, read: sum(secs), readLeft, practice, practiceLeft: practiceLeft < 0.2 ? 0 : practiceLeft, full: sum(secs) + practice, left: readLeft + (practiceLeft < 0.2 ? 0 : practiceLeft) };
  }
  function topicHours(t) { return r25(topicWork(t, 0, 0).full); }
  /* The sections and practice inside one slice (from..to hours) of a topic's remaining work */
  function slice(work, from, to) {
    const read = []; let c = 0;
    work.unread.forEach(s => { const mid = c + s.min / 120; c += s.min / 60; if (mid >= from - 1e-6 && mid < to - 1e-6) read.push(s); });
    const practice = Math.max(0, Math.min(to, work.left) - Math.max(from, work.readLeft));
    return { read, practice: practice < 0.05 ? 0 : practice };
  }
  function areaOf(t, pathway) {
    if (t.level !== 3) return t.subject;
    const a = L3_AREA[t.id] || 'construction';
    if (a === 'pm' || a === 'pmk' || a === 'pw') return a === pathway ? 'pathway' : null;
    return a;
  }
  function areaName(level, area) {
    if (level === 3) return area === 'pathway' ? 'Your pathway' : L3_AREA_NAMES[area];
    const S = deps().SUBJECTS.find(s => s.id === area);
    return S ? S.short : area;
  }

  /* The topics a plan covers, with weight, weakness and priority */
  function candidates(level, pathway, stats, credit, today) {
    credit = credit || {};
    const ts = deps().TOPICS.filter(t => t.level === level).map(t => ({ t, area: areaOf(t, pathway) })).filter(x => x.area);
    const per = {};
    ts.forEach(x => { per[x.area] = (per[x.area] || 0) + 1; });
    return ts.map(({ t, area }) => {
      const s = stats[t.id] || { status: 'not-started', answers: 0, weak: 0 };
      const weight = (WEIGHTS[level][area] || 7.5) / per[area];
      let weakness = 0.5;
      if (s.answers) weakness = 1 - s.acc;
      if (s.weak) weakness = Math.min(1, weakness + 0.3);
      if (s.status === 'solid') weakness = 0.1;
      const work = topicWork(t, credit[t.id] || 0, today);
      const full = r25(work.full), left = work.left;
      /* a topic finished by today's own work stays on today's list until tomorrow; a bare tick leaves it out at once */
      const finished = s.status === 'solid' || !!s.done;
      const byToday = finished && today != null && Math.max(s.pLast || 0, s.lLast || 0) >= today && left >= 0.25;
      return { id: t.id, title: t.title, area, areaName: areaName(level, area), examWeight: WEIGHTS[level][area], weight, weakness, status: s.status, done: (finished && !byToday) || left < 0.25, hours: r25(left), fullHours: full, work, priority: weight * (0.6 + weakness) };
    });
  }

  const roadSig = s => [s.level, s.exam, s.pathway || ''].join('|');
  /* settings: { level, exam: 'YYYY-MM-DD', hours: per week, pathway } */
  function build(settings, now) {
    now = now || Date.now();
    const out = { ok: false, weeks: [], dropped: [], warnings: [], revise: [] };
    const level = +settings.level, hours = +settings.hours;
    const exam = parseDay(settings.exam);
    if (![1, 2, 3].includes(level)) { out.error = 'Choose your level.'; return out; }
    if (level === 3 && !PATHWAYS[settings.pathway]) { out.error = 'Choose your Level III pathway.'; return out; }
    if (!exam) { out.error = 'Enter your exam date.'; return out; }
    if (!(hours > 0)) { out.error = 'Enter the hours a week you can give this site.'; return out; }
    const today = dayStart(now);
    const days = Math.round((exam - today) / 864e5);
    if (days < 1) { out.error = 'That exam date has passed. Enter your next exam date.'; return out; }
    if (hours > 60) { out.error = 'That is more than 60 hours a week on this site alone. Try the hours you can really keep up.'; return out; }

    const stats = deps().Progress ? deps().Progress.allTopicStats(now) : {};
    /* hours already put into a topic on earlier days (a long topic is done over several sessions) */
    const dk = t => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
    const credit = {}, todayKey = dk(today);
    Object.keys(settings.credit || {}).forEach(id => { const byDay = settings.credit[id] || {}; credit[id] = Object.keys(byDay).filter(k => k < todayKey).reduce((a, k) => a + (+byDay[k] || 0), 0); });
    const all = candidates(level, settings.pathway, stats, credit, today);
    const todo = all.filter(c => !c.done);
    const solid = all.filter(c => c.done);

    /* weeks from today up to the day before the exam */
    for (let i = 0, s = today; s < exam; i++, s = addDays(s, 7)) {
      const e = Math.min(addDays(s, 6), addDays(exam, -1));
      const n = Math.round((e - s) / 864e5) + 1;
      /* the day before the exam is left out: it stays light */
      const eve = e >= addDays(exam, -1) && n > 1 ? 1 : 0;
      out.weeks.push({ i, start: s, end: e, days: n, cap: hours * (n - eve) / 7, used: 0, items: [] });
    }
    const W = out.weeks.length;
    /* the last week is always for going over what you know; two weeks when there is time */
    const reserveWeeks = W >= 10 ? 2 : 1, last = W === 1;
    const learnWeeks = out.weeks.slice(0, W - reserveWeeks);
    const learnCap = learnWeeks.reduce((a, w) => a + w.cap, 0);
    const need = todo.reduce((a, c) => a + c.hours, 0);

    /* choose what fits, highest priority first */
    const byPriority = todo.slice().sort((a, b) => b.priority - a.priority);
    let used = 0; const keep = new Set();
    byPriority.forEach(c => { if (used + c.hours <= learnCap + 1e-9) { keep.add(c.id); used += c.hours; } else out.dropped.push(c); });

    /* order: areas by total priority, topics inside an area in site order */
    const areaScore = {};
    todo.forEach(c => { areaScore[c.area] = (areaScore[c.area] || 0) + c.priority; });
    /* once a plan is running its subjects keep their order (settings.road), so a subject is finished before the next begins
       and the calendar doesn't rearrange itself after every answer */
    const road = settings.road && settings.road.sig === roadSig(settings) ? settings.road.areas : [];
    const place = a => { const i = road.indexOf(a); return i < 0 ? road.length : i; };
    /* chapters in the order the curriculum teaches them */
    const reading = root.READINGS || [], firstCh = c => { const x = c.work.chapters[0]; return x ? reading.findIndex(r => r.id === x.id) : -1; };
    const pos = {}; all.forEach((c, i) => { const f = firstCh(c); pos[c.id] = f >= 0 ? f : 1000 + i; });
    const order = todo.filter(c => keep.has(c.id)).sort((a, b) => (place(a.area) - place(b.area)) || (areaScore[b.area] - areaScore[a.area]) || (pos[a.id] - pos[b.id]));
    out.road = road.concat(Object.keys(areaScore).filter(a => !road.includes(a)).sort((a, b) => areaScore[b] - areaScore[a]));

    /* fill the learning weeks; a topic can run over into the next week */
    let wi = 0;
    order.forEach(c => {
      let left = c.hours, part = 0;
      const parts = [];
      const place = (w, h) => {
        const item = { id: c.id, title: c.title, hours: h, from: c.hours - left, kind: 'learn', area: c.areaName, examWeight: c.examWeight, weakness: c.weakness, status: c.status };
        w.items.push(item); parts.push(item); w.used += h; left -= h; part++;
      };
      while (left > 1e-9 && wi < learnWeeks.length) {
        const w = learnWeeks[wi], room = w.cap - w.used;
        const last = wi === learnWeeks.length - 1;
        /* no slivers: a piece is at least 45 minutes (or the whole topic), and never leaves a tail under 30 minutes */
        if (!last && room < Math.min(left, 0.75) - 1e-9) { wi++; continue; }
        let h = Math.min(left, room);
        if (!last && left - h > 1e-9 && left - h < 0.5) {
          if (left - 0.5 >= 0.75) h = left - 0.5; else { wi++; continue; }
        }
        if (h <= 1e-9) { if (last) break; wi++; continue; }
        place(w, h);
      }
      if (left > 1e-9 && learnWeeks.length) place(learnWeeks[learnWeeks.length - 1], left);   /* rounding leftovers */
      if (parts.length > 1) parts.forEach((p, k) => { p.part = (k + 1) + ' of ' + parts.length; });
    });
    const lastLearn = out.weeks.slice().reverse().find(w => w.items.length);
    out.firstPassEnd = lastLearn ? lastLearn.end : today;

    /* revision: weakest, heaviest topics first, then solid ones, in the reserved weeks and any spare room */
    const known = all.filter(c => keep.has(c.id) || c.done || c.status !== 'not-started');
    const revisePool = (known.length ? known : all).map(c => ({ c, score: c.examWeight * (0.4 + c.weakness) }))
      .sort((a, b) => b.score - a.score).map(x => x.c);
    let ri = 0;
    const revStartIdx = Math.max(0, W - reserveWeeks);
    const lastIdx = lastLearn ? out.weeks.indexOf(lastLearn) : -1;
    out.weeks.forEach((w, idx) => {
      if (idx < revStartIdx && idx <= lastIdx) return;     /* still a learning week */
      w.revision = true;
      let guard = 0;
      while (w.cap - w.used >= 0.5 && revisePool.length && guard++ < revisePool.length * 2) {
        const c = revisePool[ri % revisePool.length]; ri++;
        if (w.items.some(it => it.id === c.id)) continue;
        const h = Math.min(w.cap - w.used, r25(Math.max(0.5, c.hours * 0.4)));
        w.items.push({ id: c.id, title: c.title, hours: h, kind: 'revise', area: c.areaName, examWeight: c.examWeight, weakness: c.weakness, status: c.status });
        w.used += h;
      }
    });

    out.weeks.forEach(w => w.items.forEach(it => { if (it.kind === 'learn') detail(it, all.find(c => c.id === it.id)); }));
    out.work = {}; all.forEach(c => { out.work[c.id] = c; });
    const chs = [].concat(...all.map(c => c.work.chapters)).filter(x => x.level === level);
    const fitHours = last ? null : Math.ceil((need / Math.max(1, learnWeeks.reduce((a, w) => a + w.days, 0) / 7)) * 2) / 2;
    out.summary = {
      level, pathway: settings.pathway || null, exam, days, weeks: W, hours, need: Math.round(need * 4) / 4, learnCap: Math.round(learnCap * 4) / 4,
      topics: all.length, todo: todo.length, solid: solid.length, scheduled: keep.size, fitHours,
      chapters: chs.length, taught: chs.filter(x => x.taught).length, chaptersLeft: [].concat(...todo.map(c => c.work.chapters)).filter(x => x.taught && x.sections.some(q => !(q.at && q.at < today))).length,
      readHours: todo.reduce((a, c) => a + c.work.readLeft, 0), practiceHours: todo.reduce((a, c) => a + c.work.practiceLeft, 0),
      reserveWeeks, last, revisionFrom: reserveWeeks ? out.weeks[W - reserveWeeks].start : null
    };
    if (last) out.warnings.push('Your exam is close, so the plan goes over what you know, heaviest and weakest first. No new chapters.');
    else if (out.dropped.length) out.warnings.push(out.dropped.length + ' topic' + (out.dropped.length === 1 ? '' : 's') + ' won’t fit at ' + hours + ' hours a week. About ' + fitHours + ' hours a week would fit everything.');
    out.areas = Object.keys(WEIGHTS[level]).filter(a => all.some(c => c.area === a)).map(a => ({ area: a, name: areaName(level, a), weight: WEIGHTS[level][a], range: RANGES[level][a], topics: all.filter(c => c.area === a).length }));
    out.ok = true;
    return out;
  }

  /* fill in what an item covers: which sections to read, how much practice */
  function detail(it, c) {
    if (!c) return it;
    const k = c.work.left / Math.max(c.hours, 1e-9);        /* hours are rounded to quarters; map back to the real work */
    const s = slice(c.work, it.from * k, (it.from + it.hours) * k + (it.from + it.hours >= c.hours - 1e-6 ? 1 : 0));
    it.read = s.read; it.practice = s.practice;
    return it;
  }

  /* Calendar file (.ics) with one all-day event per week listing that week's topics */
  function ics(plan, siteUrl) {
    const fmt = t => { const d = new Date(t); return d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0'); };
    const esc = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
    const fold = line => { const out = []; let s = line; while (s.length > 74) { out.push(s.slice(0, 74)); s = ' ' + s.slice(74); } out.push(s); return out.join('\r\n'); };
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Casework//Study plan//EN', 'CALSCALE:GREGORIAN'];
    plan.weeks.forEach(w => {
      if (!w.items.length) return;
      const h = Math.round(w.used * 4) / 4;
      const desc = w.items.map(it => '- ' + it.title + ' (' + (it.kind === 'revise' ? 'revise, ' : '') + it.hours + ' h' + (it.part ? ', part ' + it.part : '') + ')').join('\n') + (siteUrl ? '\n\n' + siteUrl : '');
      lines.push('BEGIN:VEVENT', 'UID:casework-week-' + fmt(w.start) + '@casework', 'DTSTAMP:' + stamp,
        'DTSTART;VALUE=DATE:' + fmt(w.start), 'DTEND;VALUE=DATE:' + fmt(addDays(w.end, 1)),
        fold('SUMMARY:' + esc((w.revision ? 'Revision week' : 'Study week') + ' ' + (w.i + 1) + ': ' + h + ' h on hard CFA topics')),
        fold('DESCRIPTION:' + esc(desc)), 'TRANSP:TRANSPARENT', 'END:VEVENT');
    });
    lines.push('BEGIN:VEVENT', 'UID:casework-exam-' + fmt(plan.summary.exam) + '@casework', 'DTSTAMP:' + stamp, 'DTSTART;VALUE=DATE:' + fmt(plan.summary.exam), 'DTEND;VALUE=DATE:' + fmt(addDays(plan.summary.exam, 1)), 'SUMMARY:CFA Level ' + ['', 'I', 'II', 'III'][plan.summary.level] + ' exam', 'END:VEVENT');
    lines.push('END:VCALENDAR');
    return lines.join('\r\n') + '\r\n';
  }


  /* ---------- days: the plan spread over the days you study ---------- */
  const DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const dayKey = t => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const dowOf = t => (new Date(t).getDay() + 6) % 7;     /* Monday = 0 */
  function studyDays(settings) {
    const d = Array.isArray(settings.days) ? settings.days.filter(x => x >= 0 && x <= 6) : null;
    return d && d.length ? d : [0, 1, 2, 3, 4, 5, 6];
  }
  /* res: build()'s result. Returns every day from today to the day before the exam, each with its items and hours.
     Rebuilt from today every time, so a skipped day or a topic finished early reshuffles the rest by itself.
     done: work already finished, as hours by 'learn:<topic>' or 'revise:<topic>' (use Infinity for all of it).
     fixedToday: today's list, once it is set; the remaining work then goes on the days after today. */
  function schedule(res, settings, done, fixedToday) {
    const sd = studyDays(settings), skips = settings.skips || {};
    const spent = Object.assign({}, done || {});
    const days = [];
    let carry = [];                       /* work from a week with no study day left moves to the next one */
    res.weeks.forEach(w => {
      const ds = [];
      for (let t = w.start; t <= w.end; t = addDays(t, 1)) {
        const key = dayKey(t), dow = dowOf(t);
        ds.push({ t, key, dow, week: w.i, revision: !!w.revision, study: sd.includes(dow) && !skips[key], skipped: !!skips[key], items: [], hours: 0 });
      }
      const setToday = w.i === 0 && fixedToday;
      if (setToday) { ds[0].items = fixedToday; ds[0].hours = fixedToday.reduce((a, it) => a + it.hours, 0); }
      let open = ds.filter((d, i) => d.study && !(setToday && i === 0));
      /* the day before the exam stays light */
      const eve = ds[ds.length - 1];
      if (w === res.weeks[res.weeks.length - 1] && w.revision && (open.length > 2 || ds.length === 1)) { eve.light = true; open = open.filter(d => d !== eve); }
      const items = [];
      carry.concat(w.items).forEach(it => {
        const k = it.kind + ':' + it.id, take = Math.min(it.hours, spent[k] || 0);
        if (take) spent[k] -= take;
        if (it.hours - take >= 0.2) items.push(take ? Object.assign({}, it, { hours: it.hours - take, from: (it.from || 0) + take }) : it);
      });
      carry = [];
      if (!open.length) {
        if (items.length) { if (w.i < res.weeks.length - 1) carry = items.filter(it => it.kind === 'learn'); w.unplaced = items; }
        days.push(...ds); return;
      }
      const total = items.reduce((a, it) => a + it.hours, 0);
      const cap = Math.max(0.5, total / open.length);
      let di = 0;
      items.forEach(it => {
        /* revision topics are whole: each goes to the lightest day */
        if (it.kind === 'revise') { const d = open.reduce((a, b) => (b.hours < a.hours - 1e-9 ? b : a)); d.items.push(Object.assign({}, it)); d.hours += it.hours; return; }
        let left = it.hours, from = it.from || 0;
        const pieces = [];
        while (left > 1e-9) {
          const d = open[Math.min(di, open.length - 1)], last = di >= open.length - 1;
          const room = cap - d.hours;
          if (!last && room < Math.min(left, 0.5) - 1e-9) { di++; continue; }
          let h = last ? left : Math.min(left, room);
          if (!last && left - h > 1e-9 && left - h < 0.5) h = left;      /* no tail under 30 minutes */
          const piece = Object.assign({}, it, { hours: Math.round(h * 4) / 4 || 0.25, from });
          if (it.kind === 'learn' && res.work) detail(Object.assign(piece, { hours: h }), res.work[it.id]), piece.hours = Math.round(h * 4) / 4 || 0.25;
          d.items.push(piece); pieces.push(piece); d.hours += h; left -= h; from += h;
          if (!last && d.hours >= cap - 1e-9) di++;
        }
        if (pieces.length > 1) pieces.forEach((p, k) => { p.daypart = (k + 1) + ' of ' + pieces.length; });
      });
      days.push(...ds);
    });
    return days;
  }

  /* ---------- calendar: fixed study blocks, so the calendar never goes stale ---------- */
  const two = n => String(n).padStart(2, '0');
  const ymd = t => { const d = new Date(t); return d.getFullYear() + two(d.getMonth() + 1) + two(d.getDate()); };
  function blockLength(settings) {
    const n = studyDays(settings).length;
    const mins = Math.round((+settings.hours || 0) * 60 / n / 15) * 15;
    return Math.max(15, Math.min(8 * 60, mins));
  }
  function blockTimes(settings, day) {
    const [hh, mm] = String(settings.time || '19:00').split(':').map(Number);
    const s = new Date(day); s.setHours(hh || 0, mm || 0, 0, 0);
    const e = new Date(s.getTime() + blockLength(settings) * 60e3);
    const f = d => ymd(d.getTime()) + 'T' + two(d.getHours()) + two(d.getMinutes()) + '00';
    return { start: f(s), end: f(e) };
  }
  const BYDAY = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];
  function firstStudyDay(settings, now) {
    const sd = studyDays(settings);
    for (let i = 0, t = new Date(now).setHours(0, 0, 0, 0); i < 7; i++, t = addDays(t, 1)) if (sd.includes(dowOf(t))) return t;
    return new Date(now).setHours(0, 0, 0, 0);
  }
  /* One repeating event for the study block (local time, no time zone, so it stays at the hour you chose wherever you are),
     plus the exam day. The tasks themselves live on the Today page, which reshuffles by itself. */
  function icsBlocks(settings, now, todayUrl) {
    const esc = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
    const fold = line => { const out = []; let s = line; while (s.length > 74) { out.push(s.slice(0, 74)); s = ' ' + s.slice(74); } out.push(s); return out.join('\r\n'); };
    const stamp = new Date(now).toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
    const exam = parseDay(settings.exam);
    const first = firstStudyDay(settings, now), bt = blockTimes(settings, first);
    const until = ymd(addDays(exam, -1)) + 'T235959';
    const L = ['', 'I', 'II', 'III'][+settings.level] || '';
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Casework//Study plan//EN', 'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT', 'UID:casework-block-' + ymd(exam) + '@casework', 'DTSTAMP:' + stamp,
      'DTSTART:' + bt.start, 'DTEND:' + bt.end,
      'RRULE:FREQ=WEEKLY;BYDAY=' + studyDays(settings).map(d => BYDAY[d]).join(',') + ';UNTIL=' + until,
      fold('SUMMARY:' + esc('CFA Level ' + L + ' study')),
      fold('DESCRIPTION:' + esc('Open Today for this session\'s tasks. They update by themselves from what you did.' + (todayUrl ? '\n' + todayUrl : ''))),
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:CFA study', 'TRIGGER:-PT10M', 'END:VALARM',
      'END:VEVENT',
      'BEGIN:VEVENT', 'UID:casework-exam-' + ymd(exam) + '@casework', 'DTSTAMP:' + stamp,
      'DTSTART;VALUE=DATE:' + ymd(exam), 'DTEND;VALUE=DATE:' + ymd(addDays(exam, 1)),
      'SUMMARY:CFA Level ' + L + ' exam', 'END:VEVENT', 'END:VCALENDAR'];
    return lines.join('\r\n') + '\r\n';
  }
  /* Google Calendar's "add event" link for the same repeating block */
  function googleLink(settings, now, todayUrl) {
    const exam = parseDay(settings.exam);
    const first = firstStudyDay(settings, now), bt = blockTimes(settings, first);
    const L = ['', 'I', 'II', 'III'][+settings.level] || '';
    const q = [
      ['action', 'TEMPLATE'],
      ['text', 'CFA Level ' + L + ' study'],
      ['dates', bt.start + '/' + bt.end],
      ['details', 'Open Today for this session\'s tasks. They update by themselves from what you did.' + (todayUrl ? '\n' + todayUrl : '')],
      ['recur', 'RRULE:FREQ=WEEKLY;BYDAY=' + studyDays(settings).map(d => BYDAY[d]).join(',') + ';UNTIL=' + ymd(addDays(exam, -1))]
    ];
    return 'https://calendar.google.com/calendar/render?' + q.map(([k, v]) => k + '=' + encodeURIComponent(v)).join('&');
  }

  const api = { roadSig, EXAMS, windows, windowOf, WEIGHTS, RANGES, PATHWAYS, HOURS, L3_AREA, init, build, candidates, topicHours, topicWork, practiceHours, areaOf, areaName, ics, parseDay, schedule, studyDays, blockLength, icsBlocks, googleLink, dayKey, DOW };
  root.Planner = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
