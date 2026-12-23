/* Lessons: the full teaching text for each chapter (curriculum learning module), kept apart from practice.
   Each data file calls LESSON('<reading id>', { why, minutes, outcomes, sections, recap, formulas, glossary, checks }).
   Reading ids come from js/data/readings.js (for example r2-fi-01 is Level II Fixed Income, chapter 1).
   js/lessons/index.js lists every lesson that exists (made by build/lessons-index.mjs), and a lesson's own file is only
   fetched when a reader opens it, so the site stays quick however many chapters it holds.
   Lesson progress (which sections a reader has read) lives under its own localStorage key. */
(function () {
  'use strict';
  const LESSONS = window.LESSONS = window.LESSONS || {};
  const INDEX = window.LESSON_INDEX = window.LESSON_INDEX || {};
  window.LESSON = function (id, L) { L.id = id; LESSONS[id] = L; };
  /* r2-fi-01 lives in js/lessons/l2-fi-01.js */
  window.lessonFile = id => 'js/lessons/' + id.replace(/^r/, 'l') + '.js';
  const waiting = {};
  window.loadLesson = function (id) {
    if (LESSONS[id]) return Promise.resolve(LESSONS[id]);
    if (!INDEX[id]) return Promise.reject(new Error('no lesson ' + id));
    return waiting[id] = waiting[id] || videos().then(() => new Promise((ok, no) => {
      const s = document.createElement('script');
      s.src = window.lessonFile(id);
      s.onload = () => LESSONS[id] ? ok(LESSONS[id]) : no(new Error('empty lesson'));
      s.onerror = () => { delete waiting[id]; s.remove(); no(new Error('could not load')); };
      document.head.appendChild(s);
    }));
  };
  /* one video for a section, by chapter and section id: js/data/section-videos.js, fetched once with the first chapter */
  let vids;
  const videos = () => vids = vids || Promise.all([window.Turn ? window.Turn.ready() : 0, window.SECTION_VIDEOS ? 0 : new Promise(ok => {
    const s = document.createElement('script'); s.src = 'js/data/section-videos.js'; s.onload = s.onerror = () => ok(); document.head.appendChild(s);
  })]);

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
    /* share of a lesson's sections read, 0 to 1 */
    share(id) {
      const L = INDEX[id]; if (!L) return 0;
      const r = load()[id] || {};
      return L.sections.filter(s => r[s[0]]).length / L.sections.length;
    },
    reset() { save({}); }
  };
})();
