/* Study planner: lays out this site's topics week by week from today to the exam.
   Order: the subjects worth the most marks, and the ones you have missed most, come first. Topics inside a
   subject keep their natural order. If the hours don't cover everything, the lowest-priority topics are left out
   and listed, with the hours a week that would fit them. The last weeks are kept for revision.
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

  let D = null;
  function init(deps) { D = deps; return api; }
  function deps() { return D || { TOPICS: root.TOPICS, SUBJECTS: root.SUBJECTS, Progress: root.Progress }; }

  const dayStart = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const addDays = (t, n) => { const d = new Date(t); d.setDate(d.getDate() + n); return d.getTime(); };
  const parseDay = s => { const t = new Date(String(s) + 'T00:00:00').getTime(); return isNaN(t) ? null : t; };
  const r25 = x => Math.max(0.25, Math.round(x * 4) / 4);

  function topicHours(t) {
    const base = t.path.reduce((a, f) => a + (HOURS[f] || 0.75), 0) * (t.level === 1 ? 1 : 1.15);
    return r25(base);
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
  function candidates(level, pathway, stats, credit) {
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
      const full = topicHours(t), left = full - (credit[t.id] || 0);
      return { id: t.id, title: t.title, area, areaName: areaName(level, area), examWeight: WEIGHTS[level][area], weight, weakness, status: s.status, done: s.status === 'solid' || !!s.done || left < 0.25, hours: left < full ? r25(left) : full, fullHours: full, priority: weight * (0.6 + weakness) };
    });
  }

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
    const all = candidates(level, settings.pathway, stats, credit);
    const todo = all.filter(c => !c.done);
    const solid = all.filter(c => c.done);

    /* weeks from today up to the day before the exam */
    for (let i = 0, s = today; s < exam; i++, s = addDays(s, 7)) {
      const e = Math.min(addDays(s, 6), addDays(exam, -1));
      const n = Math.round((e - s) / 864e5) + 1;
      out.weeks.push({ i, start: s, end: e, days: n, cap: hours * n / 7, used: 0, items: [] });
    }
    const W = out.weeks.length;
    const reserveWeeks = W >= 10 ? 2 : (W >= 4 ? 1 : 0);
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
    const order = todo.filter(c => keep.has(c.id)).sort((a, b) => (areaScore[b.area] - areaScore[a.area]) || (all.indexOf(a) - all.indexOf(b)));

    /* fill the learning weeks; a topic can run over into the next week */
    let wi = 0;
    order.forEach(c => {
      let left = c.hours, part = 0;
      const parts = [];
      const place = (w, h) => {
        const item = { id: c.id, title: c.title, hours: h, kind: 'learn', area: c.areaName, examWeight: c.examWeight, weakness: c.weakness, status: c.status };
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
    const revisePool = all.filter(c => keep.has(c.id) || c.done).map(c => ({ c, score: c.examWeight * (0.4 + c.weakness) }))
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

    const fitHours = Math.ceil((need / Math.max(1, learnWeeks.reduce((a, w) => a + w.days, 0) / 7)) * 2) / 2;
    out.summary = {
      level, pathway: settings.pathway || null, exam, days, weeks: W, hours, need: Math.round(need * 4) / 4, learnCap: Math.round(learnCap * 4) / 4,
      topics: all.length, todo: todo.length, solid: solid.length, scheduled: keep.size, fitHours,
      reserveWeeks, revisionFrom: reserveWeeks ? out.weeks[W - reserveWeeks].start : null
    };
    if (out.dropped.length) out.warnings.push(out.dropped.length + ' topic' + (out.dropped.length === 1 ? '' : 's') + ' won’t fit at ' + hours + ' hours a week. About ' + fitHours + ' hours a week would fit everything.');
    if (days < 14) out.warnings.push('Your exam is close, so the plan goes straight to your heaviest and weakest topics.');
    out.areas = Object.keys(WEIGHTS[level]).filter(a => all.some(c => c.area === a)).map(a => ({ area: a, name: areaName(level, a), weight: WEIGHTS[level][a], range: RANGES[level][a], topics: all.filter(c => c.area === a).length }));
    out.ok = true;
    return out;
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
  /* res: build()'s result; isDone(item) says whether an item no longer needs a slot.
     Returns every day from today to the day before the exam, each with its items and hours.
     Rebuilt from today every time, so a skipped day or a topic finished early reshuffles the rest by itself. */
  function schedule(res, settings, isDone, usedToday) {
    isDone = isDone || (() => false);
    usedToday = usedToday || 0;
    const sd = studyDays(settings), skips = settings.skips || {};
    const days = [];
    res.weeks.forEach(w => {
      const ds = [];
      for (let t = w.start; t <= w.end; t = addDays(t, 1)) {
        const key = dayKey(t), dow = dowOf(t);
        ds.push({ t, key, dow, week: w.i, revision: !!w.revision, study: sd.includes(dow) && !skips[key], skipped: !!skips[key], items: [], hours: 0 });
      }
      const open = ds.filter(d => d.study);
      const items = w.items.filter(it => !isDone(it));
      if (!open.length) { if (items.length) w.unplaced = items; days.push(...ds); return; }
      if (w.i === 0 && open[0] && open[0].t === ds[0].t) open[0].hours = usedToday;   /* work already done today fills today's share first */
      const total = items.reduce((a, it) => a + it.hours, 0) + (w.i === 0 ? usedToday : 0);
      const cap = Math.max(0.5, total / open.length);
      let di = 0;
      items.forEach(it => {
        let left = it.hours;
        const pieces = [];
        while (left > 1e-9) {
          const d = open[Math.min(di, open.length - 1)], last = di >= open.length - 1;
          const room = cap - d.hours;
          if (!last && room < Math.min(left, 0.5) - 1e-9) { di++; continue; }
          let h = last ? left : Math.min(left, room);
          if (!last && left - h > 1e-9 && left - h < 0.5) h = left;      /* no tail under 30 minutes */
          const piece = Object.assign({}, it, { hours: Math.round(h * 4) / 4 || 0.25 });
          d.items.push(piece); pieces.push(piece); d.hours += h; left -= h;
          if (!last && d.hours >= cap - 1e-9) di++;
        }
        if (pieces.length > 1) pieces.forEach((p, k) => { p.daypart = (k + 1) + ' of ' + pieces.length; });
      });
      ds.forEach(d => { if (d.t === ds[0].t && w.i === 0) d.hours = Math.max(0, d.hours - usedToday); });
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

  const api = { WEIGHTS, RANGES, PATHWAYS, HOURS, L3_AREA, init, build, candidates, topicHours, areaOf, areaName, ics, parseDay, schedule, studyDays, blockLength, icsBlocks, googleLink, dayKey, DOW };
  root.Planner = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
