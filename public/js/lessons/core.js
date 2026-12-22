/* Lessons: the full teaching text for each chapter (curriculum learning module), kept apart from practice.
   Each data file calls LESSON('<reading id>', { why, minutes, outcomes, sections, recap, formulas, glossary, checks }).
   Reading ids come from js/data/readings.js (for example r2-fi-01 is Level II Fixed Income, chapter 1).
   Lesson progress (which sections a reader has marked as understood) lives under its own localStorage key. */
(function () {
  'use strict';
  const LESSONS = window.LESSONS = window.LESSONS || {};
  window.LESSON = function (id, L) { L.id = id; LESSONS[id] = L; };

  const KEY = 'casework-lessons-v1';
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { /* private mode */ } }
  window.LessonProgress = {
    KEY,
    read(id) { return load()[id] || {}; },
    set(id, sid, on) {
      const d = load(); d[id] = d[id] || {};
      if (on) d[id][sid] = Date.now(); else delete d[id][sid];
      d._last = { id, sid, at: Date.now() };
      save(d);
    },
    last() { return load()._last || null; },
    /* share of a lesson's sections marked as understood, 0 to 1 */
    share(id) {
      const L = LESSONS[id]; if (!L) return 0;
      const r = load()[id] || {};
      return L.sections.filter(s => r[s.id]).length / L.sections.length;
    },
    reset() { save({}); }
  };
})();
