/* Progress across the whole site: what each topic, subject and level looks like from your answers, cards and tool use.
   Reads the shared Store (cards and questions) and keeps its own small record of topic use, settings and the plan.
   Nothing leaves the browser. Works in Node too (for tests): pass the data in with Progress.init(). */
(function (root) {
  'use strict';
  const KEY = 'casework-platform-v1';
  /* everything a visitor builds up here: answers and cards, plan and use, question bank sessions, notes.
     Ask AI keys are never included. */
  const DATA_KEYS = ['casework-progress-v1', KEY, 'casework-qbank-v1', 'casework-notes-v1', 'casework-lessons-v1'];
  const DAY = 864e5;
  let D = null;           /* data: TOPICS, CARDS, QUESTIONS, SUBJECTS, Store */
  let mem = null;

  function init(deps) { D = deps; return api; }
  function deps() { return D || { TOPICS: root.TOPICS, CARDS: root.CARDS, QUESTIONS: root.QUESTIONS, SUBJECTS: root.SUBJECTS, Store: root.Store }; }
  function ls() { try { return root.localStorage || null; } catch (e) { return null; } }

  /* ---------- own storage ---------- */
  function data() {
    if (mem) return mem;
    try { const s = ls(); mem = s ? JSON.parse(s.getItem(KEY) || 'null') : null; } catch (e) { mem = null; }
    if (!mem || typeof mem !== 'object') mem = {};
    mem.used = mem.used || {};       /* topicId -> [timestamps] of real use (typing, pressing buttons) */
    mem.settings = mem.settings || {};
    mem.plan = mem.plan || null;
    mem.done = mem.done || {};       /* topicId -> timestamp the candidate ticked it done in the plan */
    return mem;
  }
  function save() { try { const s = ls(); if (s) s.setItem(KEY, JSON.stringify(mem)); } catch (e) { /* storage blocked */ } }
  function setting(k, v) { const d = data(); if (v === undefined) return d.settings[k]; d.settings[k] = v; save(); return v; }
  function markUsed(topicId, now) {
    now = now || Date.now();
    const d = data(), list = d.used[topicId] || [];
    if (list.length && now - list[list.length - 1] < 60e3) return false;   /* at most once a minute */
    d.used[topicId] = list.concat([now]).slice(-30); save(); return true;
  }
  function setDone(topicId, on, now) { const d = data(); if (on) d.done[topicId] = now || Date.now(); else delete d.done[topicId]; save(); }
  function reset() { mem = { used: {}, settings: {}, plan: null, done: {} }; save(); }
  function exportAll() {
    const s = ls(), out = { app: 'casework', version: 1, exported: new Date().toISOString(), data: {} };
    if (s) DATA_KEYS.forEach(k => { const v = s.getItem(k); if (v) out.data[k] = JSON.parse(v); });
    return out;
  }
  function importAll(obj) {
    if (!obj || obj.app !== 'casework' || !obj.data) throw new Error('This file is not a Casework progress file.');
    const s = ls(); if (!s) throw new Error('This browser is blocking saved data.');
    Object.keys(obj.data).forEach(k => { if (DATA_KEYS.includes(k)) s.setItem(k, JSON.stringify(obj.data[k])); });
    mem = null;
  }

  /* ---------- dates (local days) ---------- */
  const dayKey = t => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const dayStart = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const addDays = (t, n) => { const d = new Date(t); d.setDate(d.getDate() + n); return d.getTime(); };

  /* ---------- per-topic stats ---------- */
  function topicStats(id, now) {
    const { CARDS, QUESTIONS, Store } = deps();
    const SRS = root.SRS;
    const qs = QUESTIONS.filter(q => q.topic === id), cs = CARDS.filter(c => c.topic === id);
    const s = { id, qTotal: qs.length, qAnswered: 0, hits: 0, misses: 0, weakQ: 0, cTotal: cs.length, cSeen: 0, cWeak: 0, cKnown: 0, cDue: 0, used: 0, last: 0 };
    qs.forEach(q => {
      const e = Store.get('qs', q.id); if (!e) return;
      s.qAnswered++; s.hits += e.hits; s.misses += e.misses; if (Store.isWeak(e)) s.weakQ++;
      s.last = Math.max(s.last, e.seen || e.last || 0);
    });
    cs.forEach(c => {
      const e = Store.get('cards', c.id); if (!e) return;
      s.cSeen++; if (Store.isWeak(e)) s.cWeak++;
      s.last = Math.max(s.last, e.seen || e.last || 0);
      if (SRS) { const st = SRS.state(c.id, now); if (st.box >= 2) s.cKnown++; if (st.seen && st.due <= SRS.endOfDay(now)) s.cDue++; }
      else if (e.streak >= 2) s.cKnown++;
    });
    const u = data().used[id] || [];
    s.used = u.length; if (u.length) s.last = Math.max(s.last, u[u.length - 1]);
    s.answers = s.hits + s.misses;
    s.acc = s.answers ? s.hits / s.answers : null;
    s.tried = s.qAnswered > 0 || s.cSeen > 0 || s.used > 0;
    s.weak = s.weakQ + s.cWeak;
    s.done = !!data().done[id];
    s.status = statusOf(s);
    return s;
  }
  /* not-started | started | needs-work | solid */
  function statusOf(s) {
    if (!s.tried && !s.done) return 'not-started';
    if (s.weak > 0 || (s.answers >= 2 && s.acc < 0.7)) return 'needs-work';
    const qOk = s.qTotal === 0 || (s.qAnswered === s.qTotal && s.acc >= 0.75);
    const cOk = s.cTotal === 0 || s.cKnown >= Math.ceil(s.cTotal / 2);
    const usedOk = s.used > 0 || s.qAnswered > 0;
    if ((qOk && cOk && usedOk) || (s.done && s.weak === 0)) return 'solid';
    return 'started';
  }
  const STATUS = { 'not-started': 'Not started', started: 'Started', 'needs-work': 'Needs work', solid: 'Solid' };

  function allTopicStats(now) { const out = {}; deps().TOPICS.forEach(t => { out[t.id] = topicStats(t.id, now); }); return out; }

  /* Sum a list of topic stats */
  function roll(list) {
    const r = { topics: list.length, tried: 0, solid: 0, needs: 0, hits: 0, misses: 0, qTotal: 0, qAnswered: 0, cTotal: 0, cSeen: 0, cKnown: 0, weak: 0, cDue: 0 };
    list.forEach(s => {
      if (s.tried) r.tried++; if (s.status === 'solid') r.solid++; if (s.status === 'needs-work') r.needs++;
      r.hits += s.hits; r.misses += s.misses; r.qTotal += s.qTotal; r.qAnswered += s.qAnswered;
      r.cTotal += s.cTotal; r.cSeen += s.cSeen; r.cKnown += s.cKnown; r.weak += s.weak; r.cDue += s.cDue;
    });
    r.answers = r.hits + r.misses; r.acc = r.answers ? r.hits / r.answers : null;
    return r;
  }

  /* Overview: whole site, each level, each subject inside each level */
  function overview(now) {
    const { TOPICS, SUBJECTS } = deps();
    const st = allTopicStats(now);
    const levels = [1, 2, 3].map(n => {
      const ts = TOPICS.filter(t => t.level === n);
      const subjects = SUBJECTS.map(S => {
        const list = ts.filter(t => t.subject === S.id);
        return list.length ? Object.assign({ id: S.id, name: S.name, short: S.short, list: list.map(t => st[t.id]) }, roll(list.map(t => st[t.id]))) : null;
      }).filter(Boolean);
      return Object.assign({ n, subjects }, roll(ts.map(t => st[t.id])));
    });
    return { all: roll(TOPICS.map(t => st[t.id])), levels, topics: st };
  }

  /* Topics to fix next: tried topics with misses or weak items, worst first */
  function weakAreas(now, limit, level) {
    const { TOPICS } = deps();
    const st = allTopicStats(now);
    return TOPICS.filter(t => !level || t.level === level).map(t => st[t.id]).filter(s => s.status === 'needs-work').map(s => {
      const missRate = s.answers ? 1 - s.acc : 0;
      s.score = missRate * Math.min(s.answers, 6) / 6 + 0.15 * s.weakQ + 0.08 * s.cWeak;
      const why = [];
      if (s.answers) why.push(s.misses + ' of ' + s.answers + ' answers missed');
      if (s.weakQ) why.push(s.weakQ + ' question' + (s.weakQ === 1 ? '' : 's') + ' to retry');
      if (s.cWeak) why.push(s.cWeak + ' weak card' + (s.cWeak === 1 ? '' : 's'));
      s.why = why.join(' · ');
      return s;
    }).sort((a, b) => b.score - a.score).slice(0, limit || 5);
  }

  /* ---------- activity, streaks ---------- */
  function activity() {
    const { Store } = deps();
    const counts = {};
    const add = t => { if (!t) return; const k = dayKey(t); counts[k] = (counts[k] || 0) + 1; };
    ['cards', 'qs'].forEach(kind => Object.values(Store.all(kind)).forEach(e => (e.history || []).forEach(h => add(h.t))));
    Object.values(data().used).forEach(list => list.forEach(add));
    return counts;
  }
  function streak(now) {
    now = now || Date.now();
    const c = activity(), today = dayKey(now), yest = dayKey(addDays(dayStart(now), -1));
    let cur = 0, start = c[today] ? dayStart(now) : (c[yest] ? addDays(dayStart(now), -1) : null);
    for (let t = start; t !== null && c[dayKey(t)]; t = addDays(t, -1)) cur++;
    const days = Object.keys(c).sort();
    let best = 0, run = 0, prev = null;
    days.forEach(k => {
      const t = new Date(k + 'T00:00:00').getTime();
      run = prev !== null && dayKey(addDays(prev, 1)) === k ? run + 1 : 1;
      best = Math.max(best, run); prev = t;
    });
    return { current: cur, best, today: !!c[today], activeDays: days.length, counts: c };
  }

  /* Mistake types across every wrong answer */
  function mistakes() {
    const { Store } = deps(), out = {};
    Object.values(Store.all('qs')).forEach(e => Object.keys(e.tags || {}).forEach(k => { out[k] = (out[k] || 0) + e.tags[k]; }));
    return out;
  }

  const api = { KEY, DATA_KEYS, init, data, save, setting, markUsed, setDone, reset, exportAll, importAll, topicStats, allTopicStats, overview, weakAreas, activity, streak, mistakes, statusOf, STATUS, dayKey, dayStart, addDays, DAY };
  root.Progress = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
