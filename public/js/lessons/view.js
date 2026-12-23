/* Learn and Practice: two separate sections with the same shape, linked chapter to chapter.
   Learn     #/learn                       pick a level
             #/learn/<level>               pick a subject (the curriculum's topic areas)
             #/learn/<level>/<area>        the subject's chapters in curriculum order (a table of contents)
             #/lesson/<reading id>         a chapter's opening page: why it matters, outcomes, contents
             #/lesson/<reading id>?s=<id>  one section to a page, with the contents down the left; ?s=recap is the last page
   Practice  #/practice ... /<level>/<area>[/<reading id>]   the same chapters, each linked to its questions,
             tools and cases (the topic pages), a question bank quiz and flashcards.
   A chapter's lesson ends with an invitation to that chapter's practice, and its practice links back to the lesson. */
(function () {
  'use strict';
  const Routes = window.Routes = window.Routes || {};
  const LESSONS = window.LESSONS || {};      /* lessons loaded so far, with their text */
  const INDEX = window.LESSON_INDEX || {};   /* every lesson that exists: minutes and section headings */
  const LP = window.LessonProgress;
  /* chapters shown as one numbered path down the page, with the reason each section follows the last (needs parts, q and link in the lesson) */
  const FLOW = window.LESSON_FLOW = window.LESSON_FLOW || { 'r2-fi-01': 1 };
  const ROMAN = { 1: 'I', 2: 'II', 3: 'III' };
  const A = () => window.App;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* `maths` between backticks is typeset; **bold** and *italics* as usual */
  const math = (t, mode) => window.MathText ? window.MathText.html(t, mode) : esc(t);
  const mdIn = mode => s => {
    const kept = [];
    return esc(String(s == null ? '' : s).replace(/`([^`]+)`/g, (_, t) => '\u0001' + (kept.push(t) - 1) + '\u0002'))
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*]+?)\*(?!\*)/g, '$1<i>$2</i>')
      .replace(/\u0001(\d+)\u0002/g, (_, i) => math(kept[i], mode));
  };
  const md = mdIn('inline'), mdStep = mdIn('step');
  /* a label that is all maths unless it reads as words: 'DF_T', 'Recovery rate' */
  const sym = t => /^[A-Za-zÀ-ÿ’' -]{5,}$/.test(t) || t.includes('`') ? md(t) : math(t, 'inline');
  const plural = (n, w, ws) => n + ' ' + (n === 1 ? w : (ws || w + 's'));
  const R = () => window.READINGS || [];
  const reading = id => R().find(r => r.id === id);
  const topic = id => (window.TOPICS || []).find(t => t.id === id);
  const inArea = (l, aid) => R().filter(r => r.level === l && r.area === aid);
  const areas = l => (window.READING_AREAS || {})[l] || [];
  const areaName = (l, aid) => (areas(l).find(a => a[0] === aid) || [])[1];
  const icon = sid => window.SubjIcon ? '<span class="ic">' + window.SubjIcon(sid) + '</span>' : '';
  const crumbs = items => A().crumbs(items);
  const homes = r => (window.ReadingHomes ? window.ReadingHomes(r) : []);

  /* ---------- shared bits ---------- */
  function bar(done, n, label) {
    const p = n ? Math.round(done / n * 100) : 0;
    return '<span class="rd-bar" role="img" aria-label="' + esc(label || (p + '% read')) + '"><i style="width:' + p + '%"></i></span>';
  }
  function levelCards(base, note) {
    return '<div class="rd-levels">' + [1, 2, 3].map(l => {
      const list = R().filter(r => r.level === l), ready = list.filter(r => INDEX[r.id]).length;
      return '<div class="stack"><a class="rd-level" href="#/' + base + '/' + l + '"><span class="lv">Level ' + ROMAN[l] + ' <span class="arrow-go" aria-hidden="true">→</span></span>' +
        '<span class="big tnum">' + list.length + '<small> chapters</small></span>' +
        '<span class="small">' + esc(note(l, list, ready)) + '</span></a></div>';
    }).join('') + '</div>';
  }
  function levelTabs(base, l) {
    return '<nav class="tabs" aria-label="Other levels">' + [1, 2, 3].map(x => '<a href="#/' + base + '/' + x + '" aria-current="' + (x === l) + '">Level ' + ROMAN[x] + '</a>').join('') + '</nav>';
  }
  function sectionSwitch(active, l, aid, id) {
    const learn = '#/' + (id ? 'lesson/' + id : 'learn' + (l ? '/' + l + (aid ? '/' + aid : '') : ''));
    const prac = '#/practice' + (l ? '/' + l + (aid ? '/' + aid + (id ? '/' + id : '') : '') : '');
    return '<nav class="ls-switch" aria-label="Learn or practise"><a href="' + learn + '" aria-current="' + (active === 'learn') + '">Learn</a><a href="' + prac + '" aria-current="' + (active === 'practice') + '">Practice</a></nav>';
  }

  /* ---------- Learn: level, subject, table of contents ---------- */
  function learnIndex() {
    document.title = 'Learn · Casework';
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Learn']]) +
      '<header class="page-head">' + sectionSwitch('learn') + '<h1>Learn the curriculum, chapter by chapter</h1>' +
      '<p class="lede">Each chapter is taught in full: every idea in plain words first, then the formal version, then a worked example with every step shown. No questions get in the way. When you finish a chapter, its practice is one tap away.</p></header>' +
      (co => co ? '<p><a class="btn primary" href="' + co.href + '">' + esc(co.btn) + ': ' + esc(co.text) + ' <span class="arrow-go" aria-hidden="true">→</span></a></p>' : '')(A().carryOn && A().carryOn()) +
      levelCards('learn', (l, list, ready) => readNote(l) + (ready ? ready + ' of ' + list.length + ' chapters taught in full so far' : 'Full lessons coming; short explainers for now')) + '</div>';
  }
  const readNote = l => { const t = window.Progress && window.Progress.lessonTotals(l); return t && t.read ? plural(t.read, 'section') + ' read. ' : ''; };
  function learnLevel(l) {
    if (!areas(l).length) return null;
    document.title = 'Level ' + ROMAN[l] + ' · Learn · Casework';
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Learn', '#/learn'], ['Level ' + ROMAN[l]]]) +
      '<header class="page-head">' + sectionSwitch('learn', l) + '<p class="eyebrow">Level ' + ROMAN[l] + '</p><h1>Pick a subject</h1>' +
      '<p class="lede">Read a subject from its first chapter to its last, in the curriculum’s order.</p>' + levelTabs('learn', l) + '</header>' +
      '<div class="subj-cards rd-areas">' + areas(l).map(([aid, name]) => {
        const list = inArea(l, aid), ready = list.filter(r => INDEX[r.id]);
        const read = ready.reduce((a, r) => a + LP.share(r.id), 0), secs = ready.reduce((a, r) => a + INDEX[r.id].sections.filter(s => LP.read(r.id)[s[0]]).length, 0);
        return '<div class="stack"><a class="subj-card" href="#/learn/' + l + '/' + aid + '">' + icon(list[0].subject) + '<span class="nm">' + esc(name) + '</span>' +
          '<span class="meta"><span>' + plural(list.length, 'chapter') + '</span><span>' + (ready.length ? ready.length + ' taught in full' : 'Lessons coming') + '</span>' + (secs ? '<span>' + plural(secs, 'section') + ' read</span>' : '') + '</span>' +
          bar(read, list.length, Math.round(read) + ' of ' + list.length + ' chapters read') + '</a></div>';
      }).join('') + '</div></div>';
  }
  function learnArea(l, aid) {
    const name = areaName(l, aid); if (!name) return null;
    const list = inArea(l, aid);
    document.title = name + ' · Level ' + ROMAN[l] + ' · Learn · Casework';
    const totalMin = list.reduce((a, r) => a + (INDEX[r.id] ? INDEX[r.id].minutes : 0), 0);
    const first = list.find(r => INDEX[r.id] && LP.share(r.id) < 1) || list.find(r => INDEX[r.id]);
    const strip = '<nav class="subj-strip" aria-label="Subjects at Level ' + ROMAN[l] + '">' + areas(l).map(([id, nm]) =>
      '<a href="#/learn/' + l + '/' + id + '" aria-current="' + (id === aid) + '">' + (window.SubjIcon ? window.SubjIcon(inArea(l, id)[0].subject) : '') + esc(shortName(nm)) + '</a>').join('') + '</nav>';
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Learn', '#/learn'], ['Level ' + ROMAN[l], '#/learn/' + l], [name]]) +
      '<header class="page-head">' + sectionSwitch('learn', l, aid) + '<p class="eyebrow">Level ' + ROMAN[l] + (list[0].pathway ? ' · pathway' : '') + '</p><h1>' + esc(name) + '</h1>' +
      '<p class="lede">' + plural(list.length, 'chapter') + ', in the curriculum’s order.' + (totalMin ? ' The full lessons here take about ' + hours(totalMin) + ' to read carefully.' : '') + '</p>' +
      (first ? '<p><a class="btn primary" href="#/lesson/' + first.id + '">' + (LP.share(first.id) > 0 ? 'Continue' : 'Start') + ' with chapter ' + first.n + ' <span class="arrow-go" aria-hidden="true">→</span></a></p>' : '') +
      strip + '</header>' +
      '<ol class="ls-toc-list">' + list.map(r => tocRow(r)).join('') + '</ol></div>';
  }
  function hours(m) { return m < 90 ? m + ' minutes' : (Math.round(m / 30) / 2) + ' hours'; }
  function tocRow(r) {
    const L = INDEX[r.id];
    if (!L) {
      const h = homes(r)[0];
      return '<li class="ls-ch pending"><span class="rd-lm tnum" aria-label="Chapter ' + r.n + '">' + r.n + '</span><div class="rd-body"><span class="rd-t">' + esc(r.title) + '</span>' +
        '<span class="rd-gist small">' + esc(r.gist) + '</span>' +
        '<span class="small muted">Full lesson being written.' + (h ? ' For now, <a href="#/topic/' + h.id + '">read the short explainer</a>.' : '') + '</span></div></li>';
    }
    const sh = LP.share(r.id);
    return '<li class="ls-ch"><span class="rd-lm tnum" aria-label="Chapter ' + r.n + '">' + r.n + '</span><div class="rd-body"><a class="rd-t" href="#/lesson/' + r.id + '">' + esc(r.title) + '</a>' +
      '<span class="rd-gist small">' + esc(r.gist) + '</span>' +
      '<details class="ls-ch-secs"><summary class="small">' + plural(L.sections.length, 'section') + ' · about ' + L.minutes + ' minutes</summary><ol>' +
        L.sections.map((s, i) => '<li><a href="#/lesson/' + r.id + '?s=' + s[0] + '">' + r.n + '.' + (i + 1) + ' ' + esc(s[1]) + '</a></li>').join('') + '</ol></details>' +
      bar(sh, 1, Math.round(sh * 100) + '% read') + '<span class="small muted">' + (sh >= 1 ? 'Read' : sh > 0 ? Math.round(sh * 100) + '% read' : 'Not started') + '</span></div></li>';
  }
  function shortName(nm) {
    return nm.replace('Ethical and Professional Standards', 'Ethics').replace('Financial Statement Analysis', 'FSA').replace('Quantitative Methods', 'Quant')
      .replace('Alternative Investments', 'Alternatives').replace('Portfolio Construction', 'Portfolio').replace('Derivatives and Risk Management', 'Derivatives')
      .replace('Performance Measurement', 'Performance').replace(' pathway', '').replace('Portfolio Management', 'PM pathway').replace('Private Markets', 'Private markets').replace('Private Wealth', 'Private wealth');
  }

  /* ---------- the lesson pages ---------- */
  const LAB = { eg: 'Everyday example', trap: 'Exam trap', tip: 'Tip' };
  const figList = [];
  function formulaCard(b) {
    const f = b.tex && window.MathText ? window.MathText.render(b.tex, 'display') || esc(b.formula) : null;
    /* "A = B; C = D" is two equations on one card */
    const eqs = f ? [f] : b.formula.split(/;\s+/).map(x => math(x, 'display'));
    return '<figure class="ls-formula' + (b.vars && b.vars.length ? ' has-vars' : '') + '">' + (b.name ? '<figcaption>' + md(b.name) + '</figcaption>' : '') +
      '<div class="ls-eq" role="math" tabindex="0" aria-label="' + esc(b.formula) + '">' + eqs.map(x => '<div>' + x + '</div>').join('') + '</div>' +
      (b.vars && b.vars.length ? '<dl class="ls-vars">' + b.vars.map(([k, d]) => '<div><dt>' + sym(k) + '</dt><dd>' + md(d) + '</dd></div>').join('') + '</dl>' : '') +
      (b.where ? '<p class="ls-where">' + md(b.where) + '</p>' : '') + '</figure>';
  }
  function block(b) {
    if (b.p) return '<p>' + md(b.p) + '</p>';
    if (b.h3) return '<h3 class="ls-h3">' + md(b.h3) + '</h3>';
    for (const k of ['eg', 'trap', 'tip']) if (b[k]) return '<aside class="ls-note ls-' + k + '"><span class="ls-lab">' + LAB[k] + '</span><p>' + md(b[k]) + '</p></aside>';
    if (b.def) return '<aside class="ls-note ls-def"><span class="ls-lab">Definition</span><dfn>' + (/^`?[^ ]{1,14}`?$/.test(b.def[0]) || /^f\(|^F\(/.test(b.def[0]) ? sym(b.def[0].replace(/`/g, '')) : md(b.def[0])) + '</dfn><p>' + md(b.def[1]) + '</p></aside>';
    if (b.formula) return formulaCard(b);
    if (b.fig) return window.Figs ? window.Figs.html(b.fig, figList.push(b.fig) - 1) : '';
    if (b.list) return '<ul class="ls-list">' + b.list.map(x => '<li>' + md(x) + '</li>').join('') + '</ul>';
    if (b.table) {
      const t = b.table;
      return '<div class="ls-table" role="region" tabindex="0" aria-label="' + esc(String(t.caption || 'Table').replace(/`/g, '')) + '"><table>' + (t.caption ? '<caption>' + md(t.caption) + '</caption>' : '') +
        '<thead><tr>' + t.head.map(h => '<th scope="col">' + md(h) + '</th>').join('') + '</tr></thead><tbody>' +
        t.rows.map(r => '<tr>' + r.map((c, i) => i ? '<td' + (String(c).length > 22 && /[a-z]{3}/.test(c) ? ' class="tx"' : '') + '>' + md(c) + '</td>' : '<th scope="row">' + md(c) + '</th>').join('') + '</tr>').join('') + '</tbody></table></div>';
    }
    if (b.worked) {
      const w = b.worked;
      return '<section class="ls-worked"><div class="ls-w-ask"><span class="ls-lab">Worked example</span><h3>' + md(w.title.replace(/^Worked example:\s*/i, '').replace(/^./, c => c.toUpperCase())) + '</h3>' + (w.setup ? '<p>' + md(w.setup) + '</p>' : '') + '</div>' +
        '<ol class="ls-steps">' + w.steps.map(s => '<li><div>' + mdStep(s) + '</div></li>').join('') + '</ol>' + (w.answer ? '<div class="ls-answer"><span class="ls-lab">Answer</span><p>' + md(w.answer) + '</p></div>' : '') + '</section>';
    }
    if (b.key) return '<aside class="ls-key"><span class="ls-lab">Key point</span><p>' + md(b.key) + '</p></aside>';
    return '';
  }
  /* Lays a section out across the whole page: the explanation on the left with what belongs to it (an example, a
     definition, a small table, a diagram, a short formula) beside it, and big things (worked examples, long formulas,
     wide tables) full width. Heights are estimated in lines so the two columns fill evenly.
     --o keeps the order of the text when a phone stacks the columns into one. */
  const len = s => String(s).length;
  function lines(b) {
    if (b.p) return len(b.p) / 58 + 0.9;
    if (b.h3) return 2;
    if (b.list) return b.list.reduce((a, x) => a + Math.ceil(len(x) / 54) + 0.3, 0.5);
    if (b.formula) return 6 + (b.vars || []).reduce((a, v) => a + Math.ceil(len(v[1]) / 36), 0) + (b.where ? len(b.where) / 50 + 1.5 : 0);
    if (b.table) return 3.5 + b.table.rows.length * 1.6;
    if (b.fig) return b.fig.type === 'bars' ? 3 + b.fig.items.length * 1.5 : 12;
    return len(b.eg || b.trap || b.tip || (b.def || []).join('')) / 50 + 3;
  }
  const beside = b => b.eg || b.trap || b.tip || b.def || (b.fig && b.fig.type !== 'flow' && !(b.fig.type === 'tree' && b.fig.levels.length > 3)) ||
    (b.table && b.table.head.length <= 3 && b.table.rows.flat().every(c => len(c) <= 60)) || (b.formula && !b.formula.includes(';') && len(b.formula) <= 40);
  function layout(blocks) {
    const rows = []; let text = [], side = [], tH = 0, sH = 0;
    const put = xs => xs.map(x => '<div class="b" style="--o:' + x.o + '">' + block(x.b) + '</div>').join('');
    const flush = () => {
      if (text.length && side.length) rows.push('<div class="ls-row"><div class="ls-text">' + put(text) + '</div><div class="ls-side-by">' + put(side) + '</div></div>');
      else if (text.length) {
        const lead = text[0].b.h3 ? block(text.shift().b) : '';
        if (text.length) rows.push(lead + '<div class="ls-text ' + (tH > 10 && (text.length > 1 || (text[0].b.list || []).length > 3) ? 'ls-cols' : 'ls-solo') + '">' + text.map(x => block(x.b)).join('') + '</div>');
        else rows.push(lead);
      } else if (side.length) rows.push('<div class="ls-pair n' + Math.min(side.length, 3) + '">' + side.map(x => block(x.b)).join('') + '</div>');
      text = []; side = []; tH = sH = 0;
    };
    blocks.forEach((b, o) => {
      const h = lines(b);
      if (b.p || b.h3 || b.list) {
        if (b.h3 ? (text.length || side.length) && sH - tH < 8 : side.length && sH - tH < 2) flush();
        text.push({ b, o }); tH += h;
      } else if (beside(b)) {
        if (side.length && sH + h > tH + 6) flush();
        side.push({ b, o }); sH += h;
      } else { flush(); rows.push(block(b)); }
    });
    flush();
    return rows.join('');
  }
  /* ---------- the guided path: one step after another, straight down the page ---------- */
  /* A new step starts at each subheading and at each worked example; the closing traps, tips and key point are the last step. */
  function steps(blocks) {
    const out = []; let end = blocks.length;
    while (end > 0 && (blocks[end - 1].key || blocks[end - 1].trap || blocks[end - 1].tip)) end--;
    blocks.slice(0, end).forEach(b => {
      if (b.h3) out.push({ h: b.h3.replace(/^\d+\.\s+/, ''), kind: 'Idea', items: [] });
      else if (b.worked) out.push({ h: b.worked.title.replace(/^Worked example:\s*/i, '').replace(/^./, c => c.toUpperCase()), kind: 'Worked example', items: [b] });
      else { if (!out.length) out.push({ h: 'The idea', kind: 'Idea', items: [] }); out[out.length - 1].items.push(b); }
    });
    const real = out.filter(x => x.items.length);
    if (end < blocks.length) real.push({ h: 'Before you move on', kind: 'Check', items: blocks.slice(end) });
    return real;
  }
  function workedInStep(w) {
    return '<section class="ls-worked">' + (w.setup ? '<div class="ls-w-ask"><span class="ls-lab">The question</span><p>' + md(w.setup) + '</p></div>' : '') +
      '<ol class="ls-steps">' + w.steps.map(x => '<li><div>' + mdStep(x) + '</div></li>').join('') + '</ol>' + (w.answer ? '<div class="ls-answer"><span class="ls-lab">Answer</span><p>' + md(w.answer) + '</p></div>' : '') + '</section>';
  }
  function pathBody(S) {
    const list = steps(S.blocks);
    return (S.link || S.q ? '<div class="ls-bridge">' + (S.link ? '<p>' + md(S.link) + '</p>' : '') + (S.q ? '<p class="ls-q"><span class="ls-lab">The question this section answers</span>' + md(S.q) + '</p>' : '') + '</div>' : '') +
      (list.length > 1 ? '<nav class="ls-onpage" aria-label="Steps on this page"><span class="ls-lab">On this page, in order</span><ol>' + list.map((x, i) => '<li><button type="button" data-jump="' + i + '"><b class="tnum">' + (i + 1) + '</b><span>' + md(x.h) + '</span></button></li>').join('') + '</ol></nav>' : '') +
      '<ol class="ls-path-steps">' + list.map((x, i) => '<li class="ls-st" id="st-' + i + '" tabindex="-1"><div class="ls-st-head"><span class="ls-st-n tnum" aria-hidden="true">' + (i + 1) + '</span><div><span class="ls-lab">' + x.kind + '</span><h2>' + md(x.h) + '</h2></div></div>' +
        '<div class="ls-st-body">' + x.items.map(b => b.worked ? workedInStep(b.worked) : block(b)).join('') + '</div></li>').join('') + '</ol>';
  }
  /* where you are on the way through a chapter: learn, recap, practise, next chapter */
  function wayStrip(r, stage, detail) {
    const nx = siblings(r).next, base = '#/lesson/' + r.id;
    const it = (k, label, href, sub) => '<li' + (k === stage ? ' class="now" aria-current="step"' : '') + '><a href="' + href + '"><b>' + label + '</b>' + (sub ? '<span>' + esc(sub) + '</span>' : '') + '</a></li>';
    return '<nav class="ls-way" aria-label="The way through this chapter"><ol>' + it('learn', 'Learn', base, stage === 'learn' ? detail : plural(INDEX[r.id].sections.length, 'section')) + it('recap', 'Recap', base + '?s=recap', 'One page') +
      it('practice', 'Practise', pracLink(r), 'Questions and cases') + (nx ? it('next', 'Next chapter', chLink(nx), nx.title) : '') + '</ol></nav>';
  }
  /* the chapter as a chain of questions, on its opening page */
  function chapterMap(r, L) {
    const prog = LP.read(r.id), base = '#/lesson/' + r.id, at = p => L.sections.findIndex(x => x.id === p.from);
    return '<section class="ls-map" aria-labelledby="h-map"><h2 class="ls-h2" id="h-map">The path through this chapter</h2><p>' + plural(L.parts.length, 'part') + ', read in order. Each section answers one question, and its answer raises the next.</p><ol>' +
      L.parts.map((p, k) => { const a = at(p), z = k + 1 < L.parts.length ? at(L.parts[k + 1]) : L.sections.length;
        return '<li class="ls-part"><div class="ls-part-h"><span class="ls-lab">Part ' + (k + 1) + '</span><h3>' + md(p.h) + '</h3><p>' + md(p.why) + '</p></div><ol>' +
          L.sections.slice(a, z).map((x, j) => '<li><a href="' + base + '?s=' + x.id + '"><span class="ls-tn tnum">' + (prog[x.id] ? '✓' : r.n + '.' + (a + j + 1)) + '</span><span><b>' + md(x.q || x.h) + '</b><span class="ls-map-t">' + md(x.h) + '</span></span></a></li>').join('') + '</ol></li>'; }).join('') + '</ol></section>';
  }
  function siblings(r) {
    const all = R().filter(x => x.level === r.level);
    const i = all.findIndex(x => x.id === r.id);
    return { prev: all[i - 1], next: all[i + 1] };
  }
  const chLink = x => x ? (INDEX[x.id] ? '#/lesson/' + x.id : '#/learn/' + x.level + '/' + x.area) : '';
  const pracLink = r => '#/practice/' + r.level + '/' + r.area + '/' + r.id;
  /* the contents panel down the left */
  function contents(r, at) {
    const I = INDEX[r.id], prog = LP.read(r.id), done = I.sections.filter(s => prog[s[0]]).length;
    const item = (sid, n, label, cls) => '<li class="' + (cls || '') + (sid === at ? ' here' : '') + '"><a href="#/lesson/' + r.id + (sid ? '?s=' + sid : '') + '"' + (sid === at ? ' aria-current="page"' : '') + '><span class="ls-tn tnum">' + n + '</span><span>' + label + '</span></a></li>';
    const pos = I.sections.findIndex(s => s[0] === at);
    return '<nav class="ls-panel" aria-label="Contents of this chapter"><details class="ls-panel-in" open><summary><span>Contents</span><span class="ls-pos">' + (pos >= 0 ? 'Section ' + (pos + 1) + ' of ' + I.sections.length : at === 'recap' ? 'Recap' : 'Chapter opening') + '</span></summary>' +
      '<div class="ls-panel-top"><button type="button" class="ls-hide" data-focus="1"><span aria-hidden="true">«</span> Hide contents</button><a class="ls-up" href="#/learn/' + r.level + '/' + r.area + '"><span aria-hidden="true">←</span><span>' + esc(r.areaName) + ', <span class=\"nb\">Level ' + ROMAN[r.level] + '</span></span></a>' +
      '<p class="ls-ptitle">' + r.n + '. ' + esc(r.title) + '</p>' + bar(done, I.sections.length, done + ' of ' + I.sections.length + ' sections read') + '<p class="ls-pdone" id="lsDone">' + (done ? done + ' of ' + I.sections.length + ' sections read' : plural(I.sections.length, 'section') + ', about ' + I.minutes + ' minutes') + '</p></div>' +
      '<ol class="ls-toc">' + item('', '', 'Chapter opening') + I.sections.map((s, i) => { const k = FLOW[r.id] && I.parts ? I.parts.findIndex(p => p[1] === i) : -1;
        return (k >= 0 ? '<li class="ls-toc-part"><span>Part ' + (k + 1) + '</span> ' + esc(I.parts[k][0]) + '</li>' : '') + item(s[0], prog[s[0]] ? '✓' : r.n + '.' + (i + 1), esc(s[1]), prog[s[0]] ? 'done' : ''); }).join('') +
      item('recap', '', 'Recap, formulas and terms') + '</ol><a class="ls-toprac" href="' + pracLink(r) + '">Practise this chapter</a></details></nav>';
  }
  /* the row at the end of every page: back on the left, on to the next section on the right */
  const stepNav = (prev, next, mark) => '<nav class="ls-step" aria-label="Move through the chapter">' +
    (prev ? '<a class="ls-prev" href="' + prev[0] + '"><span class="ls-k">← Previous</span><span class="ls-to">' + esc(prev[1]) + '</span></a>' : '<span></span>') +
    (next ? '<a class="ls-next" href="' + next[0] + '"' + (mark ? ' data-read="' + mark + '"' : '') + '><span class="ls-k">' + esc(next[2] || 'Next section') + ' <span class="arrow-go" aria-hidden="true">→</span></span><span class="ls-to">' + esc(next[1]) + '</span>' + (next[3] ? '<span class="ls-to ls-to-q">' + md(next[3]) + '</span>' : '') + '</a>' : '') + '</nav>';

  function lessonPage(id, params) {
    const r = reading(id), L = LESSONS[id];
    if (!r || !L) return null;
    figList.length = 0;
    const name = r.areaName, list = inArea(r.level, r.area), lv = 'Level ' + ROMAN[r.level], base = '#/lesson/' + id;
    const at = params && params.s === 'recap' ? 'recap' : params && L.sections.some(s => s.id === params.s) ? params.s : '';
    const i = L.sections.findIndex(s => s.id === at), S = L.sections[i], N = L.sections.length;
    const link = k => k < 0 ? [base, 'Chapter opening'] : k >= N ? [base + '?s=recap', 'Recap, formulas and terms'] : [base + '?s=' + L.sections[k].id, L.sections[k].h];
    document.title = (S ? S.h : at === 'recap' ? 'Recap: ' + r.title : r.title) + ' · ' + lv + ' · Casework';
    let page;
    const flow = FLOW[id] && L.parts, partOf = k => { let n = 0; L.parts.forEach((p, j) => { if (L.sections.findIndex(x => x.id === p.from) <= k) n = j; }); return n; };
    if (S && flow) {
      const k = partOf(i), nx = L.sections[i + 1], turn = nx && partOf(i + 1) !== k ? L.parts[k + 1] : null;
      page = wayStrip(r, 'learn', 'Section ' + (i + 1) + ' of ' + N) + '<header class="ls-shead"><p class="ls-where-am-i">Part ' + (k + 1) + ' of ' + L.parts.length + ': ' + md(L.parts[k].h) + '</p><h1><span class="ls-sn tnum">' + r.n + '.' + (i + 1) + '</span> ' + md(S.h) + '</h1></header>' +
        '<div class="ls-body ls-flow">' + pathBody(S) + '</div>' + (turn ? '<p class="ls-turn"><b>That completes part ' + (k + 1) + '.</b> Part ' + (k + 2) + ': ' + md(turn.h) + '. ' + md(turn.why) + '</p>' : '') +
        stepNav(link(i - 1), nx ? [link(i + 1)[0], r.n + '.' + (i + 2) + ' ' + nx.h, 'Next section', nx.q] : link(N).concat('Next: recap'), S.id);
    } else if (S) {
      page = '<header class="ls-shead"><p class="ls-where-am-i">Chapter ' + r.n + ' · Section ' + (i + 1) + ' of ' + N + '</p><h1><span class="ls-sn tnum">' + r.n + '.' + (i + 1) + '</span> ' + md(S.h) + '</h1></header>' +
        '<div class="ls-body">' + layout(S.blocks) + '</div>' + stepNav(link(i - 1), link(i + 1), S.id);
    } else if (at === 'recap') {
      const sib = siblings(r), resKey = (window.RESOURCES || {})[id] ? id : (homes(r)[0] || {}).id;
      page = (flow ? wayStrip(r, 'recap') : '') + '<header class="ls-shead"><p class="ls-where-am-i">Chapter ' + r.n + ' · Recap</p><h1>What to take away from this chapter</h1></header><div class="ls-body">' +
        '<ul class="ls-takeaways">' + L.recap.map(x => '<li>' + md(x) + '</li>').join('') + '</ul>' +
        (L.formulas && L.formulas.length ? '<h2 class="ls-h2">Formula sheet</h2><div class="ls-fsheet">' + L.formulas.map(([k, f]) => '<figure class="ls-formula small-card' + (f.length > 58 ? ' wide' : '') + '"><figcaption>' + md(k) + '</figcaption><div class="ls-eq" role="math" tabindex="0" aria-label="' + esc(f) + '">' + f.split(/;\s+/).map(x => '<div>' + math(x, 'display') + '</div>').join('') + '</div></figure>').join('') + '</div>' : '') +
        (L.glossary && L.glossary.length ? '<h2 class="ls-h2">Key terms</h2><dl class="ls-gloss">' + L.glossary.map(([k, d]) => '<div><dt>' + md(k) + '</dt><dd>' + md(d) + '</dd></div>').join('') + '</dl>' : '') +
        '<div data-res="' + esc(resKey || '') + '"></div>' +
        '<aside class="ls-practise" aria-labelledby="h-prac"><div><h2 id="h-prac">Finished the chapter?</h2><p>When you feel ready, test yourself on chapter ' + r.n + ' in the Practice section: questions, worked cases and flashcards, with the mistakes you make saved for review.</p></div>' +
        '<a class="btn primary" href="' + pracLink(r) + '">Practise chapter ' + r.n + ' <span class="arrow-go" aria-hidden="true">→</span></a></aside></div>' +
        stepNav(link(N - 1), flow ? [pracLink(r), 'Questions, worked cases and flashcards on what you have just read', 'Next: practise chapter ' + r.n] : sib.next ? [chLink(sib.next), sib.next.title + (sib.next.area !== r.area ? ' (' + sib.next.areaName + ')' : ''), 'Next chapter'] : null);
    } else {
      const prog = LP.read(id), done = L.sections.filter(s => prog[s.id]).length, k = L.sections.findIndex(s => !prog[s.id]);
      const before = (L.before || []).map(reading).filter(Boolean);
      const go = done && k > 0 ? link(k).concat('Continue') : link(0).concat('Start with the first section');
      const resKey = (window.RESOURCES || {})[id] ? id : (homes(r)[0] || {}).id;
      const intro = '<div class="ls-text ls-why"><p>' + md(L.why) + '</p><p class="ls-facts"><span><b>' + N + '</b> sections, one to a page</span><span><b>' + L.minutes + '</b> minutes to read carefully</span></p>' +
        '<p><a class="btn primary" href="' + go[0] + '">' + go[2] + ' <span class="arrow-go" aria-hidden="true">→</span></a></p>' +
        (resKey ? '<p><span data-vjump="' + esc(resKey) + '"></span></p>' : '') +
        (before.length ? '<p class="small muted">Helps to know first: ' + before.map(b => INDEX[b.id] ? '<a href="#/lesson/' + b.id + '">' + esc(b.title) + '</a>' : '<a href="#/learn/' + b.level + '/' + b.area + '">' + esc(b.title) + '</a> (Level ' + ROMAN[b.level] + ')').join(', ') + '</p>' : '') + '</div>';
      const goals = '<section class="ls-outcomes"><h2>By the end you will be able to</h2><ul>' + L.outcomes.map(o => '<li>' + md(o) + '</li>').join('') + '</ul></section>', res = resKey ? '<div data-res="' + esc(resKey) + '"></div>' : '';
      page = (flow ? wayStrip(r, 'learn', 'Start here') : '') + '<header class="ls-shead ls-open">' + (flow ? '' : sectionSwitch('learn', r.level, r.area, id)) + '<p class="ls-where-am-i">' + lv + ' · ' + esc(name) + ' · Chapter ' + r.n + ' of ' + list.length + '</p><h1>' + esc(r.title) + '</h1></header>' +
        '<div class="ls-body">' + (flow ? intro + chapterMap(r, L) + goals + res : '<div class="ls-row">' + intro + '<div class="ls-side-by">' + goals + res + '</div></div>') + '</div>' +
        stepNav(null, link(0).concat('First section', flow ? L.sections[0].q : ''));
    }
    /* with the contents hidden, this bar is the way back to them */
    const focusBar = '<div class="ls-fbar"><button type="button" class="btn small" data-focus="0"><span aria-hidden="true">☰</span> Show contents</button><span class="ls-fbar-t">' + r.n + '. ' + esc(r.title) + '</span><span class="ls-pos">' + (S ? 'Section ' + (i + 1) + ' of ' + N : at === 'recap' ? 'Recap' : 'Chapter opening') + '</span></div>';
    return focusBar + '<div class="ls-shell">' + contents(r, at) + '<article class="ls-page" data-lesson="' + id + '" data-at="' + at + '">' + page + '</article></div>';
  }
  /* the reader can hide the contents (and the site's own bars) and read the lesson alone; the choice is kept between pages */
  const FKEY = 'casework-lesson-focus';
  let focusOn = false; try { focusOn = localStorage.getItem(FKEY) === '1'; } catch (e) { /* private mode */ }
  function setFocus(on, main) {
    focusOn = on; try { localStorage.setItem(FKEY, on ? '1' : '0'); } catch (e) { /* private mode */ }
    document.body.classList.toggle('ls-focus', on);
    const b = main && main.querySelector('[data-focus="' + (on ? 0 : 1) + '"]'); if (b) b.focus({ preventScroll: true });
  }
  function wireLesson(main) {
    document.body.classList.toggle('ls-focus', focusOn);
    main.querySelectorAll('[data-focus]').forEach(b => b.addEventListener('click', () => {
      /* keep the reader on the same line of the lesson when the page changes shape */
      const art = main.querySelector('.ls-page'), mark = [...art.querySelectorAll('.ls-st, .ls-body > *')].find(x => x.getBoundingClientRect().bottom > 120), y = mark && mark.getBoundingClientRect().top;
      setFocus(b.dataset.focus === '1', main);
      if (mark && window.scrollY > 120) window.scrollBy(0, mark.getBoundingClientRect().top - y);
    }));
    main.querySelectorAll('[data-jump]').forEach(b => b.addEventListener('click', () => {
      const t = main.querySelector('#st-' + b.dataset.jump); if (!t) return;
      t.scrollIntoView({ behavior: window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); t.focus({ preventScroll: true });
    }));
    /* moving on marks the page just read */
    const art = main.querySelector('.ls-page');
    main.querySelectorAll('[data-read]').forEach(a => a.addEventListener('click', () => LP.set(art.dataset.lesson, a.dataset.read, true)));
    if (window.Figs) window.Figs.mount(main, figList.slice());
    main.querySelectorAll('[data-res]').forEach(el => { if (el.dataset.res && window.LearnResources) window.LearnResources(el, el.dataset.res); else el.hidden = true; });
    /* on a phone the contents fold into a bar; on a wide screen keep the current section in view inside the panel */
    const box = main.querySelector('.ls-panel-in'), here = main.querySelector('.ls-toc .here'), panel = main.querySelector('.ls-panel');
    if (window.matchMedia && !window.matchMedia('(min-width: 1000px)').matches) box.open = false;
    else if (here && panel.scrollHeight > panel.clientHeight) panel.scrollTop = Math.max(0, here.offsetTop - panel.clientHeight / 2);
  }
  /* left and right arrow keys turn the page */
  if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || !/^Arrow(Left|Right)$/.test(e.key)) return;
    const t = e.target; if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable || (t.scrollWidth > t.clientWidth + 2 && t !== document.body && t.id !== 'main'))) return;
    const a = document.querySelector(e.key === 'ArrowRight' ? '.ls-step .ls-next' : '.ls-step .ls-prev');
    if (a) a.click();
  });

  /* ---------- Practice: the same chapters, each with its questions ---------- */
  function practiceIndex() {
    document.title = 'Practice · Casework';
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Practice']]) +
      '<header class="page-head">' + sectionSwitch('practice') + '<h1>Practise chapter by chapter</h1>' +
      '<p class="lede">Questions, worked cases, calculators and flashcards for each chapter, kept apart from the lessons. Every miss goes on your review list until you get it right twice. For a mixed quiz or a timed mock, use the <a href="#/qbank">question bank</a>.</p></header>' +
      levelCards('practice', (l, list) => 'Questions and tools for all ' + list.length + ' chapters') + '</div>';
  }
  function practiceLevel(l) {
    if (!areas(l).length) return null;
    document.title = 'Level ' + ROMAN[l] + ' · Practice · Casework';
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Practice', '#/practice'], ['Level ' + ROMAN[l]]]) +
      '<header class="page-head">' + sectionSwitch('practice', l) + '<p class="eyebrow">Level ' + ROMAN[l] + '</p><h1>Pick a subject to practise</h1>' + levelTabs('practice', l) + '</header>' +
      '<div class="subj-cards rd-areas">' + areas(l).map(([aid, name]) => {
        const list = inArea(l, aid);
        return '<div class="stack"><a class="subj-card" href="#/practice/' + l + '/' + aid + '">' + icon(list[0].subject) + '<span class="nm">' + esc(name) + '</span>' +
          '<span class="meta"><span>' + plural(list.length, 'chapter') + '</span></span></a></div>';
      }).join('') + '</div></div>';
  }
  function practiceArea(l, aid, focus) {
    const name = areaName(l, aid); if (!name) return null;
    const list = inArea(l, aid);
    document.title = name + ' · Level ' + ROMAN[l] + ' · Practice · Casework';
    const strip = '<nav class="subj-strip" aria-label="Subjects at Level ' + ROMAN[l] + '">' + areas(l).map(([id, nm]) =>
      '<a href="#/practice/' + l + '/' + id + '" aria-current="' + (id === aid) + '">' + (window.SubjIcon ? window.SubjIcon(inArea(l, id)[0].subject) : '') + esc(shortName(nm)) + '</a>').join('') + '</nav>';
    const P = window.Progress;
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Practice', '#/practice'], ['Level ' + ROMAN[l], '#/practice/' + l], [name]]) +
      '<header class="page-head">' + sectionSwitch('practice', l, aid, focus) + '<p class="eyebrow">Level ' + ROMAN[l] + ' practice</p><h1>' + esc(name) + '</h1>' +
      '<p class="lede">Each chapter’s questions and tools. Read the lesson first if a chapter is new to you.</p>' + strip + '</header>' +
      '<ol class="ls-prac-list">' + list.map(r => {
        const h = homes(r);
        const cards = (window.CARDS || []).filter(c => h.some(t => t.id === c.topic)).length;
        const st = P && h.length ? h.map(t => P.topicStats(t.id)) : [];
        const tried = st.some(s => s.tried || s.done);
        return '<li class="ls-prac' + (r.id === focus ? ' focus' : '') + '" id="pr-' + r.id + '"><span class="rd-lm tnum" aria-label="Chapter ' + r.n + '">' + r.n + '</span><div class="rd-body">' +
          '<span class="rd-t">' + esc(r.title) + '</span>' +
          (INDEX[r.id] ? '<a class="small" href="#/lesson/' + r.id + '">Read the lesson first (' + INDEX[r.id].minutes + ' min)</a>' : '') +
          (h.length ? '<div class="ls-prac-go">' + h.map(t => '<a class="btn small primary" href="#/topic/' + t.id + '/' + practiceStep(t) + '">' + (h.length > 1 || t.id !== r.id ? esc(shortTitle(t)) : 'Questions and cases') + '</a>' +
              '<a class="btn small" href="#/qbank?topic=' + t.id + '">Quiz in the question bank</a>').join('') +
              (cards ? '<a class="btn small blue" href="#/flashcards?topic=' + h[0].id + '">Flashcards (' + cards + ')</a>' : '') + '</div>' +
            (h.some(t => t.level !== r.level) ? '<span class="small muted">Practised with the ' + h.filter(t => t.level !== r.level).map(t => 'Level ' + ROMAN[t.level]).join(', ') + ' topic, which covers the same skills.</span>' : '') +
            (tried ? '<span class="chip blue">Started</span>' : '')
            : '<span class="small muted">Practice for this chapter is being written.</span>') +
          (r.id === focus && FLOW[r.id] && siblings(r).next ? '<a class="ls-onward" href="' + chLink(siblings(r).next) + '">When you are done, go on to the next chapter: <b>' + esc(siblings(r).next.title) + '</b> <span class="arrow-go" aria-hidden="true">→</span></a>' : '') +
          '</div></li>';
      }).join('') + '</ol></div>';
  }
  function shortTitle(t) { return t.title.length > 44 ? t.title.slice(0, 42).replace(/[ ,]+\S*$/, '') + '…' : t.title; }
  /* the first step on a topic page after the teaching */
  function practiceStep(t) { return (t.path || []).find(f => f !== 'explain') || 'practice'; }

  /* ---------- topic pages for chapters taught in full: the teaching step becomes a pointer ---------- */
  (function pointTopicsToLessons() {
    const C = window.TOPIC_CONTENT = window.TOPIC_CONTENT || {};
    (window.TOPICS || []).forEach(t => {
      const rs = R().filter(r => (r.page === 'own' && r.id === t.id) || r.covers.includes(t.id));
      const withLesson = rs.filter(r => INDEX[r.id]);
      if (!withLesson.length || withLesson.length < rs.filter(r => r.level === t.level).length) return;
      if (t.path[0] !== 'explain') t.path.unshift('explain');
      const content = C[t.id] = C[t.id] || {};
      content.titles = Object.assign({}, content.titles, { explain: 'Read the full lesson first' });
      content.explain = '<div class="ls-pointer"><p>This page is for practice. The ideas behind it are taught in full, step by step, in ' +
        (withLesson.length > 1 ? 'these chapters' : 'this chapter') + ':</p><ul>' +
        withLesson.map(r => '<li><a href="#/lesson/' + r.id + '">Chapter ' + r.n + ': ' + esc(r.title) + '</a> <span class="small muted">' + esc(r.areaName) + ', Level ' + ROMAN[r.level] + ', about ' + INDEX[r.id].minutes + ' minutes</span></li>').join('') +
        '</ul><p class="small muted">Already read it? Carry on below.</p><p class="rd-skip small"><span data-vjump="' + esc(t.id) + '"></span></p></div>';
      /* keep this page's videos and free articles under the pointer, as on every other topic page */
      const tid = t.id, pointer = content.explain;
      content.explain = [pointer, el => { if (window.LearnResources) window.LearnResources(el, tid); }];
    });
  })();

  Routes.learn = parts => {
    const l = +parts[1], aid = parts[2];
    let html = !parts[1] ? learnIndex() : aid ? learnArea(l, aid) : learnLevel(l);
    if (!html) html = '<div class="wrap"><h1>Not found</h1><p><a href="#/learn">See every level</a></p></div>';
    return { html, nav: 'learn' };
  };
  Routes.lesson = (parts, params) => {
    const id = parts[1], none = msg => '<div class="wrap"><h1>' + msg + '</h1><p><a href="#/learn">See every chapter</a></p></div>';
    if (!INDEX[id] || !reading(id)) return { html: none('Lesson not found'), nav: 'learn' };
    if (!LESSONS[id]) {
      /* fetch the chapter, then draw the page again */
      const wait = location.hash;
      return { html: '<div class="wrap ls-loading"><p role="status">Opening the chapter…</p></div>', nav: 'learn', after: main => {
        window.loadLesson(id).then(() => { if (location.hash === wait) window.dispatchEvent(new HashChangeEvent('hashchange')); },
          () => { if (location.hash === wait) main.innerHTML = none('This chapter did not load') + '<div class="wrap"><p>Check your connection, then <a href="' + wait + '" onclick="location.reload()">try again</a>.</p></div>'; });
      } };
    }
    return { html: lessonPage(id, params), nav: 'learn', after: wireLesson };
  };
  Routes.practice = parts => {
    const l = +parts[1], aid = parts[2], focus = parts[3];
    let html = !parts[1] ? practiceIndex() : aid ? practiceArea(l, aid, focus) : practiceLevel(l);
    if (!html) html = '<div class="wrap"><h1>Not found</h1><p><a href="#/practice">See every level</a></p></div>';
    return { html, nav: 'practice', after: focus ? main => { const el = main.querySelector('#pr-' + focus); if (el) setTimeout(() => el.scrollIntoView({ block: 'center' }), 30); } : null };
  };
})();
