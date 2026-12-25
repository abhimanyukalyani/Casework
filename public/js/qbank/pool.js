/* QBank question pool.
   Three sources, all original:
   1. The exam-style questions already on the topic pages (window.QUESTIONS), with their item-set cases.
   2. Hand-written questions and item sets (QB.addQuestion, QB.addSet).
   3. Question templates (QB.family, QB.setFamily): fixed wording with inputs drawn from a seeded random
      generator, so every variant is the same on every device. The answer and each wrong option are computed
      by code, and tests/qbank.test.mjs checks every variant against a separately written calculation.

   Question shape: { id, level, subject, topic, difficulty (1 easy, 2 medium, 3 hard), stem,
     options: [{ text, correct, tag, why }], explain, set?, src: 'topic' | 'hand' | 'gen', fam?, inputs? }
   Set shape: { id, level, subject, topic, difficulty, title, kind: 'item' | 'essay', vignette: [blocks],
     qids: [...], cr: [{ prompt, points, model, guide: [{ pts, text }] }] }
   A vignette block is a paragraph string or { table: { head: [], rows: [[]] } }. */
(function () {
  'use strict';
  const QB = window.QB = window.QB || {};
  const famDefs = [], setFamDefs = [], handQs = [], handSets = [];
  QB.family = d => famDefs.push(d);
  QB.setFamily = d => setFamDefs.push(d);
  QB.addQuestion = q => handQs.push(q);
  QB.addSet = s => handSets.push(s);

  /* The written bank (bank/*.mjs, built into bank-l1.js to bank-l3.js): one entry per reading, each question written once.
     The files load only when the bank is needed; QB.loadBank() resolves once all three are in and the pool is rebuilt. */
  const bankDefs = [], bankIn = new Set();
  QB.bank = (reading, d) => bankDefs.push([reading, d]);
  QB.bankLoaded = l => { bankIn.add(l); QB.reset(); };
  QB.bankReady = () => bankIn.size === 3;
  let bankP = null;
  QB.loadBank = () => bankP || (bankP = Promise.all([1, 2, 3].filter(l => !bankIn.has(l)).map(l => new Promise(done => {
    const s = document.createElement('script');
    s.src = 'js/qbank/bank-l' + l + '.js'; s.onload = done;
    /* offline or blocked: carry on with the rest of the bank */
    s.onerror = () => { bankIn.add(l); done(); };
    document.head.appendChild(s);
  }))));
  /* how many different questions a list holds: a template counts once, whatever numbers it is given */
  QB.different = list => new Set(list.map(QB.sameKey)).size;

  /* ---------- seeded random numbers ---------- */
  function hash(str) { let h = 2166136261 >>> 0; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h; }
  function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function rng(seedStr) {
    const f = mulberry(hash(seedStr));
    const r = {
      next: f,
      int: (lo, hi) => lo + Math.floor(f() * (hi - lo + 1)),
      /* a value from lo to hi in steps of `step`, without floating dust */
      step: (lo, hi, step) => { const n = Math.round((hi - lo) / step); const k = Math.floor(f() * (n + 1)); return +(lo + k * step).toFixed(6); },
      pick: arr => arr[Math.floor(f() * arr.length)],
      bool: () => f() < 0.5,
      shuffle: arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
    };
    return r;
  }
  QB.rng = rng;

  /* ---------- number formats used in stems and options ---------- */
  const F = QB.fmt = {
    /* fixed decimals with thousands commas; hand-rolled because Intl formatting is slow on phones */
    n: (v, d) => {
      const dd = d == null ? 2 : d;
      let s = (Math.abs(v) < 0.5 * Math.pow(10, -dd) ? 0 : v).toFixed(dd);
      const neg = s[0] === '-'; if (neg) s = s.slice(1);
      const k = s.indexOf('.'), int = k < 0 ? s : s.slice(0, k), dec = k < 0 ? '' : s.slice(k);
      return (neg ? '−' : '') + int.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + dec;
    },
    /* up to d decimals, trailing zeros dropped */
    trim: (v, d) => { const s = F.n(v, d == null ? 4 : d); return s.indexOf('.') < 0 ? s : s.replace(/\.?0+$/, ''); },
    pct: (v, d) => F.n(v, d == null ? 2 : d) + '%',          /* v already in percent, e.g. 5.25 -> "5.25%" */
    money: (v, d) => F.n(v, d == null ? 2 : d),
    x: (v, d) => F.n(v, d == null ? 2 : d) + 'x',
    int: v => F.n(v, 0)
  };

  /* ---------- turning a template's output into options ---------- */
  function numericOptions(o, minRel) {
    const fmt = o.fmt || (v => F.n(v, 2));
    const right = { text: fmt(o.answer), correct: true };
    const wrong = o.distractors.map(d => ({ text: fmt(d.value), tag: d.tag, why: d.why, value: d.value }));
    const texts = [right.text].concat(wrong.map(w => w.text));
    if (new Set(texts).size !== texts.length) return null;
    const scale = Math.max(Math.abs(o.answer), 1e-9);
    if (wrong.some(w => !isFinite(w.value) || Math.abs(w.value - o.answer) / scale < (o.minRel != null ? o.minRel : minRel))) return null;
    return [right].concat(wrong.map(w => ({ text: w.text, tag: w.tag, why: w.why })));
  }
  function toOptions(o, minRel) {
    if (o.options) {
      const t = o.options.map(x => x.text);
      if (new Set(t).size !== t.length || o.options.filter(x => x.correct).length !== 1) return null;
      return o.options;
    }
    if (!isFinite(o.answer)) return null;
    return numericOptions(o, minRel);
  }

  function expandFamily(d) {
    const out = [], want = d.count || 40, minRel = d.minRel != null ? d.minRel : 0.004, seen = new Set();
    for (let s = 1; out.length < want && s <= want * 6; s++) {
      const o = d.make(rng(d.id + '#' + s));
      if (!o) continue;
      const opts = toOptions(o, minRel);
      if (!opts) continue;
      const key = o.stem + '|' + opts.map(x => x.text).join('|');
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ id: 'g-' + d.id + '-' + s, level: d.level, subject: d.subject, topic: d.topic, difficulty: o.difficulty || d.difficulty || 2,
        stem: o.stem, options: opts, explain: o.explain, src: 'gen', fam: d.id, inputs: o.inputs, answer: o.answer });
    }
    return out;
  }
  function expandSetFamily(d) {
    const sets = [], qs = [], want = d.count || 12, minRel = d.minRel != null ? d.minRel : 0.004;
    for (let s = 1; sets.length < want && s <= want * 6; s++) {
      const o = d.make(rng(d.id + '#' + s));
      if (!o) continue;
      const sid = 'gs-' + d.id + '-' + s;
      const items = [];
      let ok = true;
      (o.questions || []).forEach((qq, i) => {
        const opts = toOptions(qq, minRel);
        if (!opts) { ok = false; return; }
        items.push({ id: sid + '-' + (i + 1), level: d.level, subject: d.subject, topic: qq.topic || d.topic, difficulty: qq.difficulty || d.difficulty || 2,
          stem: qq.stem, options: opts, explain: qq.explain, set: sid, src: 'gen', fam: d.id, inputs: o.inputs, answer: qq.answer, qi: i });
      });
      if (!ok) continue;
      sets.push({ id: sid, level: d.level, subject: d.subject, topic: d.topic, difficulty: d.difficulty || 2, title: o.title, kind: d.kind || (items.length ? 'item' : 'essay'),
        vignette: o.vignette, qids: items.map(q => q.id), cr: o.cr || [], answers: o.answers || null, src: 'gen', fam: d.id, inputs: o.inputs });
      items.forEach(q => qs.push(q));
    }
    return { sets, qs };
  }

  /* ---------- "a" before a vowel sound, for names and numbers dropped into templates ---------- */
  function article(t) {
    if (typeof t !== 'string') return t;
    return t
      .replace(/\b([Aa]) (?=(?:[AEIOaeio])(?!ne\b|nce\b|uro)[A-Za-z])/g, (m, a) => a + 'n ')
      .replace(/\b([Aa]) (?=(?:8|11(?![\d.])|18(?![\d.]))[^%]?)/g, (m, a) => a + 'n ');
  }
  function tidy(q) {
    if (q.src === 'topic') return q;
    q.stem = article(q.stem); q.explain = article(q.explain);
    q.options = q.options.map(o => Object.assign({}, o, { text: article(o.text), why: article(o.why) }));
    return q;
  }
  function tidySet(s) {
    if (Array.isArray(s.vignette)) s.vignette = s.vignette.map(b => typeof b === 'string' ? article(b) : b);
    s.cr = (s.cr || []).map(c => Object.assign({}, c, { prompt: article(c.prompt), model: article(c.model) }));
    return s;
  }
  QB.article = article;

  /* ---------- building the pool once ---------- */
  let built = null;
  function build() {
    if (built) return built;
    const TOPICS = window.TOPICS || [], byTopic = id => TOPICS.find(t => t.id === id);
    const questions = [], sets = [];
    /* 1. topic-page questions */
    const content = window.TOPIC_CONTENT || {};
    const pageSets = {};
    const seenIds = new Set();
    (window.QUESTIONS || []).forEach(q => {
      const t = byTopic(q.topic); if (!t) return;
      /* two topic pages share some question ids; keep the pool's ids unique */
      const id = seenIds.has(q.id) ? q.topic + ':' + q.id : q.id; seenIds.add(id);
      const item = Object.assign({}, q, { id, pageId: q.id, level: t.level, subject: t.subject, difficulty: q.difficulty || (q.set ? 3 : 2), src: 'topic' });
      if (q.set) {
        const sid = 'ps-' + q.topic + '-' + q.set;
        item.set = sid;
        if (!pageSets[sid]) pageSets[sid] = { id: sid, level: t.level, subject: t.subject, topic: t.id, difficulty: 3, title: t.title, kind: 'item', vignetteHtml: () => (content[t.id] && content[t.id].vignette) || '', qids: [], cr: [], src: 'topic' };
        pageSets[sid].qids.push(id);
      }
      questions.push(item);
    });
    Object.values(pageSets).forEach(s => sets.push(s));
    /* 2. hand-written */
    handQs.forEach(q => questions.push(Object.assign({ src: 'hand', difficulty: 2 }, q)));
    handSets.forEach(s => {
      const qids = [];
      (s.questions || []).forEach((q, i) => {
        const id = q.id || (s.id + '-' + (i + 1));
        qids.push(id);
        questions.push(Object.assign({ level: s.level, subject: s.subject, topic: s.topic, difficulty: s.difficulty || 2, src: 'hand' }, q, { id, set: s.id }));
      });
      sets.push({ id: s.id, level: s.level, subject: s.subject, topic: s.topic, difficulty: s.difficulty || 2, title: s.title, kind: s.kind || (qids.length ? 'item' : 'essay'), vignette: s.vignette, qids, cr: s.cr || [], src: 'hand' });
    });
    bankDefs.forEach(([rid, d]) => {
      const r = (window.READINGS || []).find(x => x.id === rid); if (!r) return;
      const base = tp => { const topic = tp || (r.page === 'own' ? r.id : r.covers[0]); return { level: r.level, subject: r.subject, topic, reading: r.id, src: 'hand' }; };
      const one = (q, id, b, set) => questions.push(Object.assign({}, b, { id, difficulty: q.d, stem: q.s, explain: q.e,
        options: [{ text: q.a, correct: true }].concat(q.w.map(x => ({ text: x[0], tag: x[1], why: x[2] }))) }, set ? { set } : {}));
      (d.qs || []).forEach((q, i) => one(q, 'h-' + rid + '-' + (i + 1), base()));
      (d.sets || []).forEach((s, i) => {
        const sid = 'h-' + rid + '-s' + (i + 1), b = base(s.topic);
        s.q.forEach((q, j) => one(q, sid + '-' + (j + 1), b, sid));
        sets.push(Object.assign({}, b, { id: sid, difficulty: s.d, title: s.t, kind: 'item', vignette: s.v, qids: s.q.map((_, j) => sid + '-' + (j + 1)), cr: [] }));
      });
      (d.essays || []).forEach((s, i) => sets.push(Object.assign({}, base(s.topic), { id: 'h-' + rid + '-e' + (i + 1), difficulty: s.d, title: s.t, kind: 'essay', vignette: s.v, qids: [],
        cr: s.cr.map(c => ({ prompt: c.p, points: c.pts, model: c.m, guide: c.g.map(g => ({ pts: g[0], text: g[1] })) })) })));
    });
    /* 3. templates */
    famDefs.forEach(d => expandFamily(d).forEach(q => questions.push(q)));
    setFamDefs.forEach(d => { const r = expandSetFamily(d); r.sets.forEach(s => sets.push(s)); r.qs.forEach(q => questions.push(q)); });
    questions.forEach(tidy); sets.forEach(tidySet);
    const qIndex = new Map(questions.map(q => [q.id, q]));
    const sIndex = new Map(sets.map(s => [s.id, s]));
    built = { questions, sets, qIndex, sIndex, families: famDefs.length + setFamDefs.length };
    return built;
  }
  /* Which question this really is: every variant of one template asks the same thing with new numbers */
  QB.sameKey = q => q.src === 'gen' ? q.fam + '#' + (q.qi == null ? '' : q.qi) : q.pageId || q.id;
  /* How many different questions and cases there are, by level: each template counts once, however many
     sets of numbers it can make. Worked out from the templates, without building the pool. */
  let counted = null;
  QB.counts = () => {
    if (counted) return counted;
    const c = counted = { all: 0, sets: 0, level: { 1: 0, 2: 0, 3: 0 }, setLevel: { 1: 0, 2: 0, 3: 0 } };
    const add = (lv, q, s) => { c.all += q; c.level[lv] += q; c.sets += s; c.setLevel[lv] += s; };
    const T = {}; (window.TOPICS || []).forEach(t => { T[t.id] = t; });
    const ids = new Set(), pageSets = new Set();
    (window.QUESTIONS || []).forEach(q => { const t = T[q.topic]; if (!t) return; const sk = q.set && q.topic + '|' + q.set; add(t.level, ids.has(q.id) ? 0 : 1, sk && !pageSets.has(sk) ? 1 : 0); ids.add(q.id); if (sk) pageSets.add(sk); });
    handQs.forEach(q => add(q.level, 1, 0));
    handSets.forEach(s => add(s.level, (s.questions || []).length, 1));
    /* the written bank is counted when it is built, so its size shows before the files load */
    Object.entries(window.BANK_COUNTS || {}).forEach(([lv, b]) => add(+lv, b.questions, b.sets));
    famDefs.forEach(d => add(d.level, 1, 0));
    setFamDefs.forEach(d => { let o = null; for (let s = 1; !o && s < 40; s++) o = d.make(rng(d.id + '#' + s)); add(d.level, ((o && o.questions) || []).length, 1); });
    return c;
  };
  QB.build = build;
  QB.reset = () => { built = null; };
  QB.q = id => build().qIndex.get(id);
  QB.set = id => build().sIndex.get(id);
  QB.questions = () => build().questions;
  QB.sets = () => build().sets;
  QB.defs = () => ({ famDefs, setFamDefs, handQs, handSets });
})();
