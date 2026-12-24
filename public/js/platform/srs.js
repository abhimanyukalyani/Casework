/* Spaced repetition for the flashcards, layered on the existing "Knew it / Missed it" marks.
   Leitner boxes worked out from each card's answer history in the Store, so nothing new has to be saved per card:
   - a miss sends the card to box 0 and it is due again straight away (it comes back later in the same session);
   - "Knew it" on a due card moves it up a box; "Knew it" before it is due keeps it in its box;
   - a new card you know on first sight starts in box 2.
   Box intervals in days: 0, 1, 3, 7, 14, 30, 60. When an exam date is set, intervals shrink so every card
   comes back at least once before exam day. */
(function (root) {
  'use strict';
  const INTERVALS = [0, 1, 3, 7, 14, 30, 60];
  const MAX = INTERVALS.length - 1;
  const BOX_NAMES = ['Learning', 'Box 1', 'Box 2', 'Box 3', 'Box 4', 'Box 5', 'Box 6'];
  let D = null;
  function init(deps) { D = deps; return api; }
  function deps() { return D || { CARDS: root.CARDS, Store: root.Store, Progress: root.Progress }; }

  const dayStart = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const addDays = (t, n) => { const d = new Date(t); d.setDate(d.getDate() + n); return d.getTime(); };
  const endOfDay = t => addDays(dayStart(t), 1) - 1;

  function examDay() {
    const P = deps().Progress, plan = P && P.data().plan;
    if (!plan || !plan.exam) return null;
    const t = new Date(plan.exam + 'T00:00:00').getTime();
    return isNaN(t) ? null : t;
  }
  function newPerDay() { const P = deps().Progress; const v = P && P.setting('newPerDay'); return v == null ? 10 : +v; }

  /* Replay one card's history into its box and due time */
  function replay(history, exam) {
    let box = 0, due = null, seen = false, lastT = 0, first = 0, lapses = 0;
    (history || []).forEach(h => {
      const t = h.t;
      if (!seen) first = t;
      if (h.r === 'k') {
        if (!seen) box = 2;
        else if (t >= dayStart(due)) box = Math.min(box + 1, MAX);
        let next = addDays(dayStart(t), INTERVALS[box]);
        if (exam && exam > t) {                    /* come back before the exam */
          const latest = addDays(exam, -1);
          if (next > latest) next = Math.max(addDays(dayStart(t), 1), latest);
        }
        due = next;
      } else {
        if (seen) lapses++;
        box = 0; due = t;
      }
      seen = true; lastT = t;
    });
    return { box, due, seen, lastT, first, lapses };
  }
  function state(cardId, now) {
    const e = deps().Store.get('cards', cardId);
    return replay(e && e.history, examDay());
  }

  /* Today's queue from a list of cards (already filtered by level, subject, topic):
     missed cards first, then other due cards (oldest due first), then new cards up to today's allowance.
     New cards come from the level being studied (the plan's, or the last lesson's) when the list has any of them;
     cards already seen come back whatever their level. */
  function queue(cards, now, opts) {
    now = now || Date.now(); opts = opts || {};
    const eod = endOfDay(now), sod = dayStart(now);
    const learning = [], due = [], fresh = [];
    const P = deps().Progress, lvl = P && P.studyLevel ? P.studyLevel() : null;
    const newLevel = lvl && cards.some(c => c.level === lvl) ? lvl : null;
    let newToday = 0;
    deps().CARDS.forEach(c => { const s = state(c.id, now); if (s.seen && s.first >= sod) newToday++; });
    cards.forEach(c => {
      const s = state(c.id, now);
      if (!s.seen) { if (!newLevel || c.level === newLevel) fresh.push(c); }
      else if (s.box === 0) learning.push({ c, s });
      else if (s.due <= eod) due.push({ c, s });
    });
    learning.sort((a, b) => a.s.lastT - b.s.lastT);
    due.sort((a, b) => a.s.due - b.s.due);
    const allowance = Math.max(0, (opts.newLimit == null ? newPerDay() : opts.newLimit) - newToday);
    const pref = opts.preferTopics || {};
    const freshSorted = fresh.slice().sort((a, b) => (pref[b.topic] ? 1 : 0) - (pref[a.topic] ? 1 : 0));
    const take = freshSorted.slice(0, allowance);
    return { list: learning.map(x => x.c).concat(due.map(x => x.c), take), learning: learning.length, review: due.length, fresh: take.length, freshLeft: fresh.length, newToday, allowance };
  }

  /* Cards due on each of the next n days (today first) */
  function forecast(n, now) {
    now = now || Date.now();
    const out = Array.from({ length: n }, (_, i) => ({ day: addDays(dayStart(now), i), count: 0 }));
    deps().CARDS.forEach(c => {
      const s = state(c.id, now);
      if (!s.seen) return;
      const idx = s.box === 0 || s.due <= endOfDay(now) ? 0 : Math.round((dayStart(s.due) - dayStart(now)) / 864e5);
      if (idx >= 0 && idx < n) out[idx].count++;
    });
    return out;
  }

  /* How many cards sit in each box */
  function boxes(now) {
    const out = { unseen: 0, counts: INTERVALS.map(() => 0) };
    deps().CARDS.forEach(c => { const s = state(c.id, now); if (!s.seen) out.unseen++; else out.counts[s.box]++; });
    return out;
  }

  function when(due, now) {
    now = now || Date.now();
    const d = Math.round((dayStart(due) - dayStart(now)) / 864e5);
    if (d <= 0) return 'today';
    if (d === 1) return 'tomorrow';
    if (d < 14) return 'in ' + d + ' days';
    return 'on ' + new Date(due).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
  }
  /* Short label for a card, shown on the flashcard */
  function label(cardId, now) {
    const s = state(cardId, now);
    if (!s.seen) return 'New card';
    if (s.box === 0) return 'Learning · back this session';
    return BOX_NAMES[s.box] + ' · next ' + when(s.due, now);
  }

  const api = { INTERVALS, BOX_NAMES, init, replay, state, queue, forecast, boxes, label, when, newPerDay, endOfDay, dayStart };
  root.SRS = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
