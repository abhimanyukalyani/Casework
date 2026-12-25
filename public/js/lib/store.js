/* Progress saved in this browser only (no sign-in yet).
   Each record: { misses, hits, streak, first, last, lastResult, tags:{}, history:[{t, r}] }
   A record is "weak" when it has been missed and not yet answered right twice in a row. */
(function () {
  'use strict';
  const KEY = 'casework-progress-v1';
  let mem = null;
  function load() {
    if (mem) return mem;
    try { mem = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { mem = null; }
    if (!mem || typeof mem !== 'object') mem = {};
    mem.cards = mem.cards || {};
    mem.qs = mem.qs || {};
    return mem;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { /* storage blocked: keep in memory */ } }
  /* secs: how long the question took, when it was timed (js/qbank/timing.js) */
  function record(kind, id, right, tag, secs) {
    const db = load()[kind], now = Date.now();
    const e = db[id] || { misses: 0, hits: 0, streak: 0, first: null, last: null, lastResult: null, tags: {}, history: [] };
    if (right) { e.hits++; e.streak++; e.lastResult = 'right'; }
    else {
      e.misses++; e.streak = 0; e.lastResult = 'miss'; e.last = now; if (!e.first) e.first = now;
      if (tag) e.tags[tag] = (e.tags[tag] || 0) + 1;
    }
    e.seen = now;
    e.history = (e.history || []).concat([Object.assign({ t: now, r: right ? 'k' : 'm' }, secs >= 1 ? { s: Math.round(secs) } : null)]).slice(-40);
    db[id] = e; save();
    return e;
  }
  const isWeak = e => !!e && e.misses > 0 && (e.streak || 0) < 2;
  function get(kind, id) { return load()[kind][id] || null; }
  function all(kind) { return load()[kind]; }
  function reset() { mem = { cards: {}, qs: {} }; save(); }
  window.Store = { record, get, all, isWeak, reset };
})();
