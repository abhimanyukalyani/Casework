/* Time per question, judged against the exam's own pace. Kept in this browser with the rest of the progress.
   Pace, from CFA Institute's exam pages (read 23 Dec 2026):
     Level I    180 questions in two 135-minute sessions; the page says to allow about 90 seconds each.
     Level II   22 cases, 88 questions, two 132-minute sessions: 3 minutes a question, 12 a case.
     Level III  11 cases and 11 essay sets of 12 points each, two 132-minute sessions: 1 minute a point.
   A case is judged as a whole, because reading it lands on its first question.
   A question's clock runs only while it is on screen, and stops after ten minutes without a touch, key or scroll. */
(function (root) {
  'use strict';
  const PACE = { 1: { q: 90 }, 2: { q: 180 }, 3: { q: 180, pt: 60 } };
  const IDLE = 600;
  const paceOf = (level, points) => points && PACE[3].pt ? points * PACE[3].pt : (PACE[level] || PACE[1]).q;
  const mmss = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s % 60).padStart(2, '0'); };
  const words = s => { s = Math.max(0, Math.round(s)); const m = Math.floor(s / 60), x = s % 60; return (m ? m + ' min' : '') + (m && x ? ' ' : '') + (x || !m ? x + ' s' : ''); };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* A stopwatch that moves between questions. add(key, seconds) is called with each stretch of looking. */
  function clock(add, o) {
    o = o || {};
    const now = o.now || (() => Date.now()), doc = o.doc === undefined ? (typeof document !== 'undefined' ? document : null) : o.doc;
    let key = null, since = 0, touched = now(), off = false;
    const hidden = () => !!(doc && doc.visibilityState === 'hidden');
    function tick() {
      const t = now();
      if (key != null && !off) { const s = (Math.min(t, touched + IDLE * 1000) - since) / 1000; if (s > 0) add(key, s); }
      since = t; off = hidden();
    }
    const touch = () => { if (now() - touched > IDLE * 1000) tick(); touched = now(); };
    const vis = () => { tick(); if (!hidden()) touched = now(); };
    const EV = ['pointerdown', 'keydown', 'scroll', 'pointermove', 'input'];
    if (doc && doc.addEventListener) { EV.forEach(e => doc.addEventListener(e, touch, { passive: true, capture: true })); doc.addEventListener('visibilitychange', vis); }
    return {
      on(k) { tick(); if (k !== key) { key = k; touched = now(); } },
      tick,
      stop() { tick(); key = null; if (doc && doc.removeEventListener) { EV.forEach(e => doc.removeEventListener(e, touch, { capture: true })); doc.removeEventListener('visibilitychange', vis); } }
    };
  }

  /* One session's timing. s: the saved session (times: { key: seconds }); P: the pool; keyOf(item) names an item. */
  const keyOf = it => it.q || ('cr:' + it.cr + ':' + it.i);
  function session(s, P) {
    const T = s.times; if (!T || !Object.keys(T).length) return null;
    const rows = s.items.map((it, k) => {
      const set = it.set ? P.sIndex.get(it.set) : it.cr ? P.sIndex.get(it.cr) : null, q = it.q ? P.qIndex.get(it.q) : null, key = keyOf(it);
      const pts = it.cr && set ? set.cr[it.i].points : 0;
      return { k, key, set, secs: T[key] || 0, pace: paceOf(s.level, pts), topic: q ? q.topic : set && set.topic,
        done: it.q ? s.answers[it.q] != null : !!(s.cr[key] || '').trim(), group: set ? 's' + it.si : null };
    });
    const units = [], by = {};
    rows.forEach(r => {
      if (!r.group) { units.push({ rows: [r], topic: r.topic }); return; }
      if (!by[r.group]) units.push(by[r.group] = { rows: [], topic: r.topic, set: r.set });
      by[r.group].rows.push(r);
    });
    units.forEach(u => {
      const d = u.rows.filter(r => r.done);
      u.n = d.length; u.secs = u.rows.reduce((a, r) => a + r.secs, 0); u.pace = d.reduce((a, r) => a + r.pace, 0);
      u.slow = u.n > 0 && Math.round(u.secs) > u.pace;
      u.rows.forEach(r => { r.unit = u; r.slow = u.slow; });
    });
    const used = units.filter(u => u.n), topics = {};
    used.forEach(u => { const t = topics[u.topic] = topics[u.topic] || { id: u.topic, secs: 0, pace: 0, n: 0, units: 0 }; t.secs += u.secs; t.pace += u.pace; t.n += u.n; t.units++; });
    const list = Object.values(topics).map(t => Object.assign(t, { ratio: t.secs / t.pace, slow: Math.round(t.secs) > t.pace })).sort((a, b) => b.ratio - a.ratio);
    return { rows, units: used, topics: list, slow: used.filter(u => u.slow).length, secs: used.reduce((a, u) => a + u.secs, 0), pace: used.reduce((a, u) => a + u.pace, 0), n: used.reduce((a, u) => a + u.n, 0), cases: used.some(u => u.set) };
  }

  /* Bars against the exam's pace: the upright line is the pace, orange runs past it */
  function bars(list, label) {
    const top = Math.max(1.5, Math.min(3, Math.max.apply(null, list.map(t => t.ratio))));
    return '<ul class="tm-bars" style="--pace:' + (100 / top).toFixed(2) + '%">' + list.map(t => {
      const w = Math.min(100, t.ratio / top * 100), p = 100 / top;
      return '<li' + (t.slow ? ' class="slow"' : '') + '><span class="l">' + label(t) + '</span><span class="track" aria-hidden="true"><i style="width:' + Math.min(w, p).toFixed(2) + '%"></i>' +
        (w > p ? '<b style="left:' + p.toFixed(2) + '%;width:' + (w - p).toFixed(2) + '%"></b>' : '') + '</span><span class="v">' + mmss(t.secs / t.units) + '<small> of ' + mmss(t.pace / t.units) + '</small></span></li>';
    }).join('') + '</ul>';
  }
  const titleOf = id => { const t = (root.TOPICS || []).find(x => x.id === id); return t ? t.title : 'Other'; };

  function resultsHtml(s, P) {
    const R = session(s, P); if (!R || !R.units.length) return '';
    const unit = R.cases ? 'case' : 'question', nU = R.units.length;
    const head = R.slow ? (R.slow === nU && nU > 1 ? 'Every ' + unit + ' ran past exam pace' : R.slow + ' of ' + nU + ' ' + unit + (nU === 1 ? '' : 's') + ' ran past exam pace') : 'You kept to exam pace';
    const SHOW = 6, first = R.topics.slice(0, SHOW), rest = R.topics.slice(SHOW);
    const link = t => (t.id && t.slow ? '<a href="#/topic/' + esc(t.id) + '">' + esc(titleOf(t.id)) + '</a>' : esc(titleOf(t.id)));
    return '<section class="section tm" aria-labelledby="tmH"><h2 id="tmH">' + head + '</h2>' +
      '<p class="tm-sum">You took <b>' + words(R.secs / nU) + '</b> a ' + unit + '. The exam allows ' + words(R.pace / nU) + '.</p>' +
      bars(first, link) + (rest.length ? '<details class="tm-more"><summary>' + rest.length + ' more topic' + (rest.length === 1 ? '' : 's') + '</summary>' + bars(rest, link) + '</details>' : '') +
      '<p class="tm-key"><i></i>Exam pace. ' + (R.cases ? 'A case’s time includes reading it.' : 'Time counts only while a question is on screen.') + '</p></section>';
  }
  /* the small time beside each question in the review list */
  function rowTag(R, k) {
    const r = R && R.rows[k]; if (!r || !r.secs) return '';
    const u = r.unit, first = u.set && u.rows[0] === r;
    if (u.set) return '<span class="tm-t' + (first && u.slow ? ' slow' : '') + '">' + (first ? 'Case ' + mmss(u.secs) + (u.pace ? ' of ' + mmss(u.pace) : '') : mmss(r.secs)) + '</span>';
    return '<span class="tm-t' + (u.slow ? ' slow' : '') + '">' + mmss(r.secs) + (u.slow ? ' of ' + mmss(r.pace) : '') + '</span>';
  }
  const answerLine = (secs, pace) => secs ? '<p class="tm-line' + (Math.round(secs) > pace ? ' slow' : '') + '">You took ' + words(secs) + '. Exam pace is ' + words(pace) + '.</p>' : '';

  /* All your timed answers at one level, from the shared progress store */
  function overall(level, qs, store) {
    const T = {}; let secs = 0, pace = 0, n = 0;
    qs.forEach(q => {
      if (level && q.level !== +level) return;
      const e = store.get('qs', q.pageId || q.id); if (!e) return;
      (e.history || []).forEach(h => { if (!h.s) return; const p = paceOf(q.level), t = T[q.topic] = T[q.topic] || { id: q.topic, secs: 0, pace: 0, units: 0 }; t.secs += h.s; t.pace += p; t.units++; secs += h.s; pace += p; n++; });
    });
    const topics = Object.values(T).filter(t => t.units >= 3).map(t => Object.assign(t, { ratio: t.secs / t.pace, slow: Math.round(t.secs) > t.pace })).sort((a, b) => b.ratio - a.ratio);
    return { n, secs, pace, topics };
  }
  function overallHtml(level, qs, store) {
    const O = overall(level, qs, store); if (O.n < 5) return '';
    const slow = O.topics.filter(t => t.slow).slice(0, 5);
    return '<div class="tm tm-all"><h3>' + (slow.length ? 'Slowest topics' : 'Your pace') + '</h3><p class="tm-sum">You take <b>' + words(O.secs / O.n) + '</b> a question. The exam allows ' + words(O.pace / O.n) + '.</p>' +
      (slow.length ? bars(slow, t => t.id ? '<a href="#/qbank?topic=' + esc(t.id) + '">' + esc(titleOf(t.id)) + '</a>' : 'Other') + '<p class="tm-key"><i></i>Exam pace</p>' : '') + '</div>';
  }

  /* Topic pages show all their questions on one page, so the clock follows the unanswered one filling most of the screen */
  let page = null;
  function watch(main) {
    unwatch();
    const boxes = Array.from(main.querySelectorAll('.q[data-q]')); if (!boxes.length) return;
    const T = {}, c = clock((k, s) => { T[k] = (T[k] || 0) + s; }), done = new Set(), vig = main.querySelector('.vignette');
    const seen = el => { const r = el.getBoundingClientRect(), H = window.innerHeight; return Math.max(0, Math.min(r.bottom, H) - Math.max(r.top, 0)); };
    const pick = () => {
      if (!document.contains(boxes[0])) { unwatch(); return; }
      const open = boxes.filter(b => !done.has(b.dataset.q)); let best = null, most = 40;
      open.forEach(b => { const v = seen(b); if (v > most) { most = v; best = b; } });
      if (!best && vig && open.length && seen(vig) > 120) best = open[0];
      c.on(best ? best.dataset.q : null);
    };
    page = { T, c, done, timer: setInterval(pick, 400) }; pick();
  }
  function unwatch() { if (page) { clearInterval(page.timer); page.c.stop(); page = null; } }
  /* seconds spent on a question before it was answered; asking also ends its clock */
  function answered(id) { if (!page) return 0; page.c.tick(); page.done.add(id); page.c.on(null); return page.T[id] || 0; }
  if (typeof window !== 'undefined' && window.addEventListener) window.addEventListener('hashchange', () => { if (page && !/^#\/topic\//.test(location.hash)) unwatch(); });

  root.Timing = { PACE, IDLE, paceOf, clock, session, resultsHtml, rowTag, answerLine, overall, overallHtml, watch, unwatch, answered, mmss, words };
})(typeof window !== 'undefined' ? window : globalThis);
