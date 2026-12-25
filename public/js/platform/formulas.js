/* #/formulas and #/formulas/<level>: one printable formula sheet per level.
   The formulas come from js/lessons/formulas-<level>.js, made by build/formulas-index.mjs from the lessons, so the sheet grows
   as chapters are written. The file is fetched when a sheet is opened. The maths is typeset a few chapters at a time, from the
   top, so the page can be read at once. Choices live in the address: ?s=<subject>&n=0 (n=0 leaves the symbol meanings out). */
(function () {
  'use strict';
  const Routes = window.Routes = window.Routes || {}, ROMAN = { 1: 'I', 2: 'II', 3: 'III' };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const math = (t, mode) => window.MathText ? window.MathText.html(t, mode) : esc(t);
  const text = s => String(s).split('`').map((t, i) => i % 2 ? math(t, 'inline') : esc(t)).join('');
  const sym = k => /_[+−]$/.test(k) && window.MathText ? window.MathText.render(k.replace(/_([+−])$/, (_, c) => '_{' + (c === '+' ? '+' : '-') + '}'), 'inline') : / \)$/.test(k) ? math(k.split('(')[0], 'inline') + '( )' : math(k, 'inline');
  const plural = (n, w) => n.toLocaleString('en-US') + ' ' + w + (n === 1 ? '' : 's');
  const LEGAL = 'Not endorsed by CFA Institute. CFA Institute does not endorse, promote or warrant the accuracy or quality of Casework. CFA® and Chartered Financial Analyst® are registered trademarks owned by CFA Institute.';

  let loading = {};
  function load(l) {
    if (window.FORMULAS && window.FORMULAS[l]) return Promise.resolve();
    return loading[l] = loading[l] || new Promise((ok, no) => {
      const s = document.createElement('script'); s.src = 'js/lessons/formulas-' + l + '.js';
      s.onload = () => window.FORMULAS && window.FORMULAS[l] ? ok() : no(); s.onerror = () => { delete loading[l]; s.remove(); no(); };
      document.head.appendChild(s);
    });
  }
  /* subjects of a level in the curriculum's order; the three Level III pathways are subjects of their own */
  function subjects(l) {
    const out = [];
    window.FORMULAS[l].forEach(c => { let s = out.find(x => x.id === c.area); if (!s) out.push(s = { id: c.area, name: c.areaName, chapters: [] }); s.chapters.push(c); });
    return out;
  }
  const link = (l, s, n) => { const q = [s && 's=' + s, n && 'n=0'].filter(Boolean).join('&'); return '#/formulas/' + l + (q ? '?' + q : ''); };
  const chLink = c => c.full ? '#/lesson/' + c.id : '#/learn/' + c.id[1] + '/' + c.area;
/* a formula too long for half the page takes the full width; measured, because a fraction is shorter than its text */
  const wide = eq => { const em = parseFloat(getComputedStyle(eq).fontSize) || 18; return [...eq.children].some(d => [...d.querySelectorAll('.base')].reduce((n, b) => n + b.getBoundingClientRect().width, 0) / em > 26); };

  function row(f, notes) {
    return '<div class="fs-f"><h4>' + text(f[0]) + '</h4><div class="fs-eq" role="math" tabindex="0" aria-label="' + esc(f[1]) + '">' + (f[3] && window.MathText ? '<div>' + window.MathText.render(f[3], 'display') + '</div>' : f[1].split(/;\s+/).map(x => '<div>' + math(x, 'display') + '</div>').join('')) + '</div>' +
      (notes && f[2] ? '<p class="fs-v">' + f[2].map(([k, m]) => '<span><b>' + sym(k) + '</b> ' + text(m) + '</span>').join('') + '</p>' : '') + '</div>';
  }
  const chapterHead = (c, some) => '<h3><a href="' + chLink(c) + '">' + esc(c.title) + '</a>' + (c.full || !some ? '' : '<small>main formulas only</small>') + '</h3>';
  function toCome(list) {
    const short = list.filter(c => !c.full && c.f.length), none = list.filter(c => !c.full && !c.f.length && c.area !== 'ethics');
    if (!short.length && !none.length) return '';
    const names = a => a.map(c => esc(c.title)).join('; ') + '.';
    return '<section class="d-full fs-next"><h2 class="d-h">Not complete yet</h2><div class="d-cols">' +
      (short.length ? '<p>' + (short.length === 1 ? 'One chapter shows' : short.length + ' chapters show') + ' only the main formulas until the full lesson is written: ' + names(short) + '</p>' : '') +
      (none.length ? '<p>' + (none.length === 1 ? 'One chapter has' : none.length + ' chapters have') + ' no lesson and no formulas here yet: ' + names(none) + '</p>' : '') + '</div></section>';
  }
  function sheet(l, params) {
    const subs = subjects(l), notes = params.n !== '0', pick = subs.find(s => s.id === params.s && s.chapters.some(c => c.f.length));
    const shown = pick ? [pick] : subs, chapters = shown.flatMap(s => s.chapters), total = chapters.reduce((n, c) => n + c.f.length, 0), some = chapters.some(c => c.full);
    const chip = (href, name, on) => '<a class="d-pick on-cream" href="' + href + '"' + (on ? ' aria-current="true"' : '') + '>' + esc(name) + '</a>';
    return '<div class="d-page fs" data-level="' + l + '"><header class="d-top"><div class="d-row"><h1>Level ' + ROMAN[l] + ' formulas</h1><button type="button" class="d-go fs-print">Print</button></div>' +
      '<p class="d-lede">' + (pick ? esc(pick.name) + ': ' : '') + (some ? plural(total, 'formula') : 'the main ' + plural(total, 'formula') + ' until the full lessons are written').replace(/^the/, pick ? 'the' : 'The') + (notes ? ', with every symbol explained the first time a chapter uses it.' : '.') + '</p>' +
      '<nav class="fs-pick" aria-label="Subject">' + chip(link(l, '', !notes), 'All', !pick) + subs.filter(s => s.chapters.some(c => c.f.length)).map(s => chip(link(l, s.id, !notes), s.name, pick === s)).join('') + '</nav>' +
      '<p class="fs-opt"><a href="' + link(l, pick && pick.id, notes) + '">' + (notes ? 'Hide' : 'Show') + ' what the symbols mean</a>' + [1, 2, 3].filter(n => n !== +l).map(n => '<a href="#/formulas/' + n + '">Level ' + ROMAN[n] + '</a>').join('') + '</p></header>' +
      shown.map(s => { const cs = s.chapters.filter(c => c.f.length); return cs.length ? '<section class="d-full fs-s" aria-labelledby="fs-' + s.id + '"><h2 class="d-h" id="fs-' + s.id + '">' + esc(s.name) + '</h2>' +
        cs.map(c => '<section class="fs-c" data-ch="' + c.id + '">' + chapterHead(c, some) + '<div class="fs-g" aria-busy="true"></div></section>').join('') + '</section>' : ''; }).join('') +
      toCome(chapters) + '<p class="fs-legal">' + LEGAL + ' Lessons are still being checked for accuracy.</p></div>';
  }
  function wire(main, l, params) {
    const page = main.querySelector('.fs'); if (!page) return;
    const all = {}; window.FORMULAS[l].forEach(c => { all[c.id] = c; });
    const todo = [...page.querySelectorAll('.fs-c')], notes = params.n !== '0';
    const fill = el => { const g = el.lastElementChild; g.innerHTML = all[el.dataset.ch].f.map(f => row(f, notes)).join(''); g.removeAttribute('aria-busy'); g.querySelectorAll('.fs-eq').forEach(q => { if (wide(q)) q.parentNode.classList.add('wide'); }); };
    const some = () => { if (!page.isConnected) return; const end = Date.now() + 40; while (todo.length && Date.now() < end) fill(todo.shift()); if (todo.length) setTimeout(some, 0); };
    const rest = () => { while (todo.length) fill(todo.shift()); };
    some();
    page.querySelector('.fs-print').addEventListener('click', () => { rest(); window.print(); });
    window.addEventListener('beforeprint', function once() { if (page.isConnected) rest(); else window.removeEventListener('beforeprint', once); });
  }
  const none = msg => '<div class="wrap"><h1>' + msg + '</h1><p><a href="#/formulas">See every level</a></p></div>';
  Routes.formulas = (parts, params) => {
    const l = +parts[1];
    if (!parts[1]) return { nav: 'formulas', html: '<div class="d-page fs"><header class="d-top"><h1>Formula sheets</h1><p class="d-lede">One sheet per level, by subject, ready to print.</p></header><section class="d-full fs-levels">' +
      [1, 2, 3].map(n => '<a class="d-pick on-cream" href="#/formulas/' + n + '">Level ' + ROMAN[n] + '</a>').join('') + '</section></div>' };
    if (![1, 2, 3].includes(l)) return { nav: 'formulas', html: none('Not found') };
    if (window.FORMULAS && window.FORMULAS[l]) return { nav: 'formulas', html: sheet(l, params), after: main => wire(main, l, params) };
    const wait = location.hash;
    return { nav: 'formulas', html: '<div class="wrap"><p role="status">Opening the sheet…</p></div>', after: main => {
      load(l).then(() => { if (location.hash === wait) window.dispatchEvent(new HashChangeEvent('hashchange')); },
        () => { if (location.hash === wait) main.innerHTML = none('The sheet did not load') + '<div class="wrap"><p>Check your connection and open it again.</p></div>'; });
    } };
  };
})();
