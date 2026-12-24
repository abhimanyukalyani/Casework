/* Site-wide search across lessons (chapters and their sections), practice topics, flashcards and questions.
   Ranked: a word in a title or card front counts most; whole words beat word starts; every word you type has to match.
   Knows common exam shorthand (FCFF, WACC, YTM, OAS, CDS, IPS...). Also drives the live suggestions under the header search box. */
(function (root) {
  'use strict';
  const ALIASES = {
    ytm: 'yield to maturity', fcff: 'free cash flow to the firm', fcfe: 'free cash flow to equity', wacc: 'weighted average cost of capital|cost of capital',
    capm: 'capital asset pricing model|capm', sml: 'security market line', cml: 'capital market line', bsm: 'black scholes', oas: 'option adjusted spread',
    cds: 'credit default swap', ips: 'investment policy statement|ips', cme: 'capital market expectations', gips: 'global investment performance standards|gips',
    dol: 'degree of operating leverage', dfl: 'degree of financial leverage', dtl: 'deferred tax liability', dta: 'deferred tax asset', npv: 'net present value',
    irr: 'internal rate of return', ppp: 'purchasing power parity', irp: 'interest rate parity', cta: 'cumulative translation adjustment',
    ri: 'residual income', dbo: 'defined benefit obligation', pbo: 'projected benefit obligation', mbs: 'mortgage backed', abs: 'asset backed',
    var: 'value at risk', ddm: 'dividend discount model', ffo: 'funds from operations', affo: 'adjusted funds from operations', nav: 'net asset value',
    cfo: 'cash flow from operations', fifo: 'first in first out', lifo: 'last in first out', nci: 'non controlling interest', cva: 'credit valuation adjustment',
    lbo: 'leveraged buyout', reit: 'real estate investment trust', ir: 'information ratio', tc: 'transfer coefficient', ic: 'information coefficient',
    pcp: 'put call parity', ccr: 'cash conversion', roe: 'return on equity', eps: 'earnings per share', bvps: 'book value per share', cet1: 'common equity tier 1',
    lcr: 'liquidity coverage ratio', npl: 'non performing loan', ar: 'autoregressive', ml: 'machine learning', tvm: 'time value of money', dcf: 'discounted cash flow'
  };
  const STOP = new Set(['the', 'a', 'an', 'of', 'and', 'or', 'to', 'in', 'on', 'for', 'is', 'how', 'what', 'vs', 'v']);
  let D = null, INDEX = null;
  function init(deps) { D = deps; INDEX = null; return api; }
  function deps() { return D || { TOPICS: root.TOPICS, CARDS: root.CARDS, QUESTIONS: root.QUESTIONS, SUBJECTS: root.SUBJECTS, CONTENT: root.TOPIC_CONTENT, READINGS: root.READINGS, LESSON_INDEX: root.LESSON_INDEX }; }

  const norm = s => String(s == null ? '' : s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[’'`]/g, '').replace(/[^a-z0-9%.]+/g, ' ').replace(/\s\.|\.\s|\.$/g, ' ').trim();
  const words = s => norm(s).split(' ').filter(Boolean);

  function build() {
    const { TOPICS, CARDS, QUESTIONS, SUBJECTS } = deps();
    const subj = id => (SUBJECTS.find(s => s.id === id) || {});
    const docs = [];
    /* lessons: a chapter by its title and gist, and each of its sections by its heading */
    const IX = deps().LESSON_INDEX || {};
    (deps().READINGS || []).forEach(r => {
      const L = IX[r.id]; if (!L) return;
      const base = { kind: 'lesson', level: r.level, subject: r.subject, ch: r.id };
      docs.push(Object.assign({}, base, { id: r.id, whole: true, title: r.title, sub: 'Chapter ' + r.n + ' of ' + r.areaName + ', ' + L.sections.length + ' sections. ' + r.gist, head: words(r.title), body: words(r.gist + ' ' + r.areaName) }));
      L.sections.forEach(x => docs.push(Object.assign({}, base, { id: r.id + '/' + x[0], sid: x[0], title: x[1], sub: 'In chapter ' + r.n + ', ' + r.title, head: words(x[1]), body: words(r.title + ' ' + r.areaName) })));
    });
    TOPICS.forEach(t => {
      const S = subj(t.subject);
      docs.push({ kind: 'topic', id: t.id, level: t.level, subject: t.subject, title: t.title, sub: t.struggle,
        head: words(t.title + ' ' + (S.name || '') + ' ' + (S.short || '')), body: words([t.struggle, t.method, t.example, t.pathway || ''].join(' ')) });
    });
    CARDS.forEach(c => {
      docs.push({ kind: 'card', id: c.id, level: c.level, subject: c.subject, topic: c.topic, title: c.front, sub: c.back, head: words(c.front), body: words(c.back) });
    });
    QUESTIONS.forEach(q => {
      const t = TOPICS.find(x => x.id === q.topic) || {};
      docs.push({ kind: 'question', id: q.id, level: t.level, subject: t.subject, topic: q.topic, title: q.stem, sub: t.title || '',
        head: words(q.stem), body: words(q.options.map(o => o.text).join(' ') + ' ' + (q.explain || '') + ' ' + (t.title || '')) });
    });
    docs.forEach(d => { d.headSet = new Set(d.head); d.bodySet = new Set(d.body); });
    INDEX = docs;
    return docs;
  }

  /* score one query term against a doc: 0 means no match */
  function termScore(d, w) {
    if (d.headSet.has(w)) return 6;
    if (d.bodySet.has(w)) return 2;
    if (w.length >= 2) {
      if (d.head.some(x => x.startsWith(w))) return 4;
      if (d.body.some(x => x.startsWith(w))) return 1.2;
    }
    if (w.length >= 4) {
      if (d.head.some(x => x.includes(w))) return 2;
      if (d.body.some(x => x.includes(w))) return 0.6;
    }
    return 0;
  }
  function phraseScore(d, phrase) {
    const ws = words(phrase); if (!ws.length) return 0;
    const hj = ' ' + d.head.join(' ') + ' ', bj = ' ' + d.body.join(' ') + ' ';
    const p = ' ' + ws.join(' ');
    if (hj.includes(p)) return 6;
    if (bj.includes(p)) return 2.5;
    return 0;
  }

  /* Parse "level 2", "l2", "LII" into a level filter */
  function parse(q) {
    let level = null;
    let s = ' ' + norm(q) + ' ';
    s = s.replace(/ (?:level|lvl|l) ?(1|2|3|i{1,3}) /g, (_, n) => { level = { 1: 1, 2: 2, 3: 3, i: 1, ii: 2, iii: 3 }[n]; return ' '; });
    const terms = s.trim().split(' ').filter(w => w && !STOP.has(w));
    return { terms, level };
  }

  /* query -> ranked results. opts: { kind, level, limit } */
  function search(q, opts) {
    opts = opts || {};
    if (!INDEX) build();
    const P = parse(q);
    const level = opts.level || P.level;
    if (!P.terms.length) return { terms: [], level, results: [], counts: { lesson: 0, topic: 0, card: 0, question: 0 } };
    const res = [];
    INDEX.forEach(d => {
      if (level && d.level !== level) return;
      if (opts.kind && opts.kind !== d.kind) return;
      let total = 0;
      for (const w of P.terms) {
        let s = termScore(d, w);
        const alias = ALIASES[w];
        if (alias) alias.split('|').forEach(a => { s = Math.max(s, phraseScore(d, a)); });
        if (!s) { total = 0; break; }
        total += s;
      }
      if (!total) return;
      if (P.terms.length > 1) total += phraseScore(d, P.terms.join(' '));
      total *= d.kind === 'lesson' ? (d.whole ? 1.7 : 1.5) : d.kind === 'topic' ? 1.6 : (d.kind === 'card' ? 1 : 0.9);
      res.push({ d, score: total });
    });
    res.sort((a, b) => b.score - a.score || (a.d.level || 0) - (b.d.level || 0));
    const counts = { lesson: 0, topic: 0, card: 0, question: 0 };
    res.forEach(r => counts[r.d.kind]++);
    return { terms: P.terms, level, results: opts.limit ? res.slice(0, opts.limit) : res, counts };
  }

  /* Wrap matching words in <mark>. Takes plain text, returns escaped HTML. */
  function highlight(text, terms, esc) {
    const safe = esc(text);
    const ts = terms.concat(...terms.map(t => ALIASES[t] ? words(ALIASES[t].replace(/\|/g, ' ')) : [])).filter(t => t.length >= 2).sort((a, b) => b.length - a.length);
    if (!ts.length) return safe;
    const re = new RegExp('(^|[^a-z0-9])(' + ts.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi');
    return safe.replace(re, (m, pre, w) => pre + '<mark>' + w + '</mark>');
  }
  /* A short piece of text around the first match */
  function snippet(text, terms, len) {
    len = len || 140; const s = String(text || '');
    if (s.length <= len) return s;
    const lower = s.toLowerCase();
    let at = -1;
    terms.forEach(t => { const i = lower.indexOf(t); if (i >= 0 && (at < 0 || i < at)) at = i; });
    if (at < 0) return s.slice(0, len - 1) + '…';
    const start = Math.max(0, at - Math.round(len / 3));
    return (start ? '…' : '') + s.slice(start, start + len).trim() + (start + len < s.length ? '…' : '');
  }
  function href(d) {
    if (d.kind === 'lesson') return '#/lesson/' + d.ch + (d.sid ? '?s=' + encodeURIComponent(d.sid) : '');
    if (d.kind === 'topic') return '#/topic/' + d.id;
    if (d.kind === 'card') return '#/flashcards?' + (d.topic ? 'topic=' + d.topic : 'level=' + d.level);
    return '#/topic/' + d.topic + '/practice';
  }

  const api = { ALIASES, init, build, search, parse, highlight, snippet, href, norm };
  root.Search = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
