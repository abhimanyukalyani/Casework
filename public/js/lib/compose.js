/* Turns a list of lesson blocks into page rows in the shared design (css/design.css, docs/DESIGN.md).
     Compose.section({ open, blocks })   the rows of one page, top to bottom
     Compose.table(t) / .formula([b]) / .worked([w]) / .more(id) / .watch(v)   single pieces, for any page
   What the composer decides, so writers only choose the order and the content:
     words with one drawing or small table sit beside it, and the side changes from row to row;
     long words on their own run in two columns; wide tables and wide flow charts take the full width;
     formulas or worked examples that follow each other share one card; the key point closes the page as a sentence. */
(function (root) {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const math = (t, mode) => root.MathText ? root.MathText.html(t, mode) : esc(t);
  const mdIn = mode => s => {
    const kept = [];
    return esc(String(s == null ? '' : s).replace(/`([^`]+)`/g, (_, t) => '\u0001' + (kept.push(t) - 1) + '\u0002'))
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*]+?)\*(?!\*)/g, '$1<i>$2</i>')
      .replace(/\u0001(\d+)\u0002/g, (_, i) => math(kept[i], mode));
  };
  const md = mdIn('inline'), mdStep = mdIn('step');
  const sym = t => /^[A-Za-zÀ-ÿ’' -]{5,}$/.test(t) || t.includes('`') ? md(t) : math(t, 'inline');
  const cap = s => s.replace(/^./, c => c.toUpperCase());
  const len = s => String(s).replace(/[`*]/g, '').length;
  let figs = [];

  /* ---------- words ---------- */
  const dot = s => /[.!?:]$/.test(String(s).replace(/`$/, '')) ? '' : '.';
  function words(b) {
    if (b.p) return '<p>' + md(b.p) + '</p>';
    if (b.eg) return '<p>' + md(b.eg) + '</p>';
    if (b.trap) return '<p><b class="d-w">Watch out.</b> ' + md(b.trap) + '</p>';
    if (b.tip) return '<p><b class="d-t">Tip.</b> ' + md(b.tip) + '</p>';
    if (b.def) { const t = b.def[0]; return '<p><dfn>' + (/^`?[^ ]{1,14}`?$/.test(t) || /^f\(|^F\(/.test(t) ? sym(t.replace(/`/g, '')) : md(t)) + dot(t) + '</dfn> ' + md(b.def[1]) + '</p>'; }
    if (b.list) return '<ul class="d-list">' + b.list.map(x => '<li>' + md(x) + '</li>').join('') + '</ul>';
    if (b.key) return '<p>' + md(b.key) + '</p>';
    return '';
  }
  const size = b => b.list ? b.list.reduce((a, x) => a + len(x) + 30, 0) : len(b.p || b.eg || b.trap || b.tip || (b.def || []).join(' ') || '');
  const isWords = b => b.p || b.eg || b.trap || b.tip || b.def || b.list;

  /* ---------- cards ---------- */
  const eq = (f, tex) => '<div class="d-eq" role="math" tabindex="0" aria-label="' + esc(f) + '">' + (tex && root.MathText ? '<div>' + root.MathText.render(root.MathText.tint ? root.MathText.tint(tex) : tex, 'display') + '</div>' : f.split(/;\s+/).map(x => '<div>' + math(x, 'display') + '</div>').join('')) + '</div>';
  const lead = s => s ? '<p class="d-lead' + (len(s) > 230 ? ' d-long' : '') + '">' + md(s) + '</p>' : '';
  /* an equation on the page's own ground: for small formulas on a page that already has its cards */
  const bare = b => '<div class="d-bare">' + (b.name ? '<h3>' + md(b.name) + '</h3>' : '') + (b.say ? '<p class="d-lead">' + md(b.say) + '</p>' : '') + eq(b.formula, b.tex) +
    (b.vars && b.vars.length ? '<p class="d-where">' + b.vars.map(([k, d]) => sym(k) + ' is ' + md(d).replace(/^(The|An?) /, m => m.toLowerCase())).join('; ') + '.</p>' : '') + (b.where ? '<p class="d-where">' + md(b.where) + '</p>' : '') + '</div>';
  function oneFormula(b, h) {
    return '<section class="d-formula">' + (b.name ? '<' + h + (h === 'h2' ? ' class="d-h"' : '') + '>' + md(b.name) + '</' + h + '>' : '') + lead(b.say) + eq(b.formula, b.tex) +
      (b.vars && b.vars.length ? '<dl class="d-vars">' + b.vars.map(([k, d]) => '<div><dt>' + sym(k) + '</dt><dd>' + md(d) + '</dd></div>').join('') + '</dl>' : '') +
      (b.where ? '<p class="d-where">' + md(b.where) + '</p>' : '') +
      (b.forms && b.forms.length ? '<div class="d-forms">' + b.forms.map(([s, f]) => '<div><p>' + md(s) + '</p>' + eq(f) + '</div>').join('') + '</div>' : '') + '</section>';
  }
  function formula(list) {
    const small = list.length > 1 && list.length < 5 && list.every(b => len(b.formula) <= 46 && !(b.vars || []).length && !b.forms && len(b.where || '') < 130);
    return '<div class="d-card' + (small ? ' d-eqs' : '') + '">' + list.map((b, i) => oneFormula(b, i || small ? 'h3' : 'h2')).join('') + '</div>';
  }
  function grid(g, cls) {
    return '<div class="d-scroll" role="region" tabindex="0" aria-label="' + esc(String(g.caption || 'Table').replace(/[`*]/g, '')) + '"><table class="d-table' + (cls ? ' ' + cls : '') + '">' + (g.caption ? '<caption>' + md(g.caption) + '</caption>' : '') +
      '<thead><tr>' + g.head.map(h => '<th scope="col">' + md(h) + '</th>').join('') + '</tr></thead><tbody>' +
      g.rows.map(r => '<tr>' + r.map((c, i) => i ? '<td' + (len(c) > 26 && /[a-z]{3}/.test(c) && !/`/.test(c) ? ' class="tx"' : '') + '>' + mdStep(c) + '</td>' : '<th scope="row">' + md(c) + '</th>').join('') + '</tr>').join('') + '</tbody></table></div>';
  }
  function worked(list) {
    return '<div class="d-card">' + list.map((w, i) => { const h = i ? 'h3' : 'h2', t = cap(w.title.replace(/^Worked example:\s*/i, ''));
      return '<section class="d-worked"><' + h + (i ? '' : ' class="d-h"') + '>' + (i ? '' : 'Worked example: ') + md(i ? t : t.replace(/^[A-Z](?=[a-z ])/, c => c.toLowerCase()).replace(/^(i|cfa)\b/, c => c.toUpperCase())) + '</' + h + '>' + lead(w.setup) +
        (w.grid ? '<div style="margin-top:22px">' + grid(w.grid) + '</div>' : '') + (w.steps && w.steps.length ? '<ol class="d-steps">' + w.steps.map(s => '<li><div>' + mdStep(s) + '</div></li>').join('') + '</ol>' : '') +
        (w.answer ? '<p class="d-answer">' + md(w.answer) + '</p>' : '') + '</section>'; }).join('') + '</div>';
  }

  /* ---------- drawings ---------- */
  const draw = f => root.Figs ? root.Figs.html(f, figs.push(f) - 1) : '';
  const wideFig = f => f.wide || ['flow', 'split', 'chain', 'sides'].includes(f.type) || (f.type === 'tree' && f.levels.length > 3) || (f.type === 'timeline' && f.to - f.from > 6);
  const smallTable = t => t.head.length <= 3 && t.rows.length <= 9 && t.rows.flat().every(c => len(c) <= 44);
  const isSide = b => (b.fig && !wideFig(b.fig)) || (b.table && smallTable(b.table));
  const visual = b => b.fig ? draw(b.fig) : grid(b.table);

  /* ---------- rows ---------- */
  function section(S) {
    figs = [];
    const blocks = S.blocks.slice(), out = []; let key = null, flip = false;
    if (blocks.length && blocks[blocks.length - 1].key) key = blocks.pop();
    if (S.open) out.push('<section class="d-sky">' + draw(S.open) + '</section>');
    /* how many cards this page would have; past three, the smaller formulas sit on the page itself */
    let cards = 0, prev = ''; blocks.forEach(b => { const k = b.formula ? 'f' : b.worked ? 'w' : ''; if (k && k !== prev) cards++; prev = k; });
    const lead1 = blocks.find(b => b.formula), small = b => b.formula && (b.bare || (b.bare !== false && cards > 3 && b !== lead1 && (b.vars || []).length < 3 && !b.forms && len(b.formula) < 70));
    const groups = [];
    blocks.forEach(b => { if (b.h3) groups.push({ h: b.h3.replace(/^\d+\.\s+/, ''), xs: [] }); else { if (!groups.length) groups.push({ h: '', xs: [] }); groups[groups.length - 1].xs.push(b); } });
    /* short steps that are only words, one after another, stand two to a row */
    const brief = g => g.h && g.xs.length && g.xs.every(isWords) && g.xs.reduce((a, b) => a + size(b), 0) < 560;
    for (let n = 0; n < groups.length; n++) {
      let z = n; while (z < groups.length && brief(groups[z])) z++;
      if (z - n > 1) { groups.splice(n, z - n, { grid: groups.slice(n, z) }); }
    }
    groups.forEach(g => {
      if (g.grid) { out.push('<section class="d-full"><div class="d-steps2' + (g.grid.length % 3 === 0 && g.grid.every(x => x.xs.reduce((a, b) => a + size(b), 0) < 330) ? ' three' : '') + '">' + g.grid.map(x => '<div class="d-text"><h2 class="d-h d-h3">' + md(x.h) + '</h2>' + x.xs.map(words).join('') + '</div>').join('') + '</div></section>'); return; }
      /* a step that is only a card is named by the card */
      let h = g.xs.length && g.xs.every(b => b.formula || b.worked) ? '' : g.h, first = true;
      const H = () => { const x = h ? '<h2 class="d-h">' + md(h) + '</h2>' : ''; h = ''; return x; };
      const row = (cls, body) => { out.push('<section class="' + cls + (first ? '' : ' d-near') + '">' + body + '</section>'); first = false; };
      const text = xs => xs.map(words).join('');
      const alone = xs => { /* words with no drawing */
        const n = xs.reduce((a, b) => a + size(b), 0);
        if (h && n < 460) return row('d-idea d-top-align', '<div>' + H() + '</div><div class="d-text">' + text(xs) + '</div>');
        if (!h && xs.length === 1 && !xs[0].list) return row('d-full', '<div class="d-say' + (n > 300 ? ' d-left' : '') + '">' + text(xs) + '</div>');
        if (h && xs.length === 1 && !xs[0].list) return row('d-idea d-top-align', '<div>' + H() + '</div><div class="d-text">' + text(xs) + '</div>');
        if (xs.length === 1 && xs[0].list && xs[0].list.length < 4 && n < 420) return row('d-full', H() + '<div class="d-text">' + text(xs) + '</div>');
        /* a list runs in two columns of its own; what follows it (a warning, a tip) is centred under it */
        const at = xs.findIndex(b => b.list && b.list.length > 3 && size(b) > 420);
        if (at >= 0) {
          const pre = xs.slice(0, at), post = xs.slice(at + 1);
          if (pre.length) alone(pre);
          row('d-full', H() + words(xs[at]).replace('class="d-list"', 'class="d-list d-wide"'));
          if (post.length) alone(post); return;
        }
        row('d-full', H() + '<div class="d-cols">' + text(xs) + '</div>');
      };
      const pair = (xs, v) => { row('d-idea' + (flip ? ' d-flip' : ''), '<div class="d-text">' + H() + text(xs) + '</div>' + visual(v)); flip = !flip; };
      const xs = g.xs; let i = 0;
      while (i < xs.length) {
        const b = xs[i];
        if (isWords(b) || isSide(b)) {
          /* the run up to the next card or full-width drawing: words in order, and the drawings they go with */
          let j = i; const run = []; while (j < xs.length && (isWords(xs[j]) || isSide(xs[j]))) run.push(xs[j++]);
          i = j;
          const vis = run.filter(isSide);
          if (!vis.length) { alone(run); continue; }
          if (vis.length === 1) {
            const T = run.filter(isWords), n = T.reduce((a, x) => a + size(x), 0), at = run.indexOf(vis[0]);
            if (!T.length) { row('d-full', H() + '<div class="d-solo">' + visual(vis[0]).replace('class="d-fig', 'class="d-small d-fig') + '</div>'); continue; }
            if (n <= 1150) { pair(T, vis[0]); continue; }
            /* too many words for one side: those nearest the drawing stay with it */
            const before = run.slice(0, at), after = run.slice(at + 1); let near = []; let m = 0;
            if (before.length) { while (before.length && (m < 300 || m + size(before[before.length - 1]) <= 900)) { m += size(before[before.length - 1]); near.unshift(before.pop()); } }
            else while (after.length && (m < 300 || m + size(after[0]) <= 900)) { m += size(after[0]); near.push(after.shift()); }
            if (before.length) alone(before);
            pair(near, vis[0]);
            if (after.length) alone(after);
            continue;
          }
          /* several drawings: each with the words before it; two in a row share a row */
          let T = [];
          for (let k = 0; k < run.length; k++) {
            if (isWords(run[k])) { T.push(run[k]); continue; }
            if (run[k + 1] && isSide(run[k + 1]) && !(T.length && run[k + 2] && isSide(run[k + 2]))) { if (T.length) alone(T); T = []; if (h) row('d-full', H().replace('class="d-h"', 'class="d-h d-c"')); row('d-idea', visual(run[k]) + visual(run[++k])); }
            else if (T.length) { pair(T, run[k]); T = []; }
            else if (run[k + 1]) { const nx = []; while (run[k + 1] && isWords(run[k + 1]) && nx.reduce((a, x) => a + size(x), 0) < 700) nx.push(run[++k]); pair(nx, run[k - nx.length]); }
            else row('d-full', H() + '<div class="d-solo">' + visual(run[k]).replace('class="d-fig', 'class="d-small d-fig') + '</div>');
          }
          if (T.length) alone(T);
          continue;
        }
        if (small(b)) { row('d-full', H().replace('class="d-h"', 'class="d-h d-c"') + bare(b)); i++; continue; }
        const kind = b.formula ? 'formula' : b.worked ? 'worked' : '';
        if (kind) {
          const run = [b]; while (xs[i + 1] && xs[i + 1][kind] && !small(xs[i + 1])) run.push(xs[++i]);
          i++;
          if (h) row('d-full', H().replace('class="d-h"', 'class="d-h d-c"') + (kind === 'formula' ? formula(run) : worked(run.map(x => x.worked))));
          else row('d-full', kind === 'formula' ? formula(run) : worked(run.map(x => x.worked)));
          continue;
        }
        if (b.fig || b.table) { row('d-full', H().replace('class="d-h"', 'class="d-h d-c"') + visual(b)); i++; continue; }
        if (b.key) { row('d-full', '<div class="d-say">' + words(b) + '</div>'); }
        i++;
      }
    });
    if (key) out.push('<section class="d-keep">' + words(key) + '</section>');
    return { html: out.join(''), figs: figs.slice() };
  }

  /* ---------- links: few words, out of the way ---------- */
  const PLAY = '<svg viewBox="0 0 12 14" aria-hidden="true"><path d="M0 0L12 7L0 14Z" fill="currentColor"/></svg>';
  const okId = v => v && /^[\w-]{11}$/.test(v.id || '');
  const ytUrl = v => 'https://www.youtube.com/watch?v=' + v.id + (v.start ? '&t=' + (+v.start) + 's' : '');
  const watch = v => okId(v) ? '<a class="d-watch d-pick on-cream" href="' + esc(ytUrl(v)) + '" target="_blank" rel="noopener" data-watch="' + v.id + '" data-start="' + (+v.start || 0) + '"' + (v.embed === false ? ' data-link' : '') + ' aria-label="' + esc('Watch a video on this section: ' + (v.title || '')) + '" title="' + esc(v.title || '') + '">' + PLAY + 'Watch</a>' : '';
  const short = t => { let s = String(t || '').replace(/\s*[([](?:20\d\d|CFA|FRM|SOA|Level|LI|L\d)[^)\]]*[)\]]/gi, '').replace(/\s*[|–—].*$/, '').replace(/^(?:CFA®?|FRM|Level [I1-3]+|L[I1-3]+|CFA Level [I1-3]+)[^:]{0,24}:\s*/i, '').trim(); if (s.length < 6) s = String(t); return s.length > 58 ? s.slice(0, 56).replace(/[\s,;:]+\S*$/, '') + '…' : s; };
  function more(id) {
    const R = (root.RESOURCES || {})[id]; if (!R) return '';
    const ok = x => x && /^https:\/\/[^\s"'<>]+$/.test(x.url || ''), xs = (R.videos || []).filter(ok).concat((R.articles || []).filter(ok));
    return xs.length ? '<details class="d-more"><summary>More to watch and read</summary><ul>' + xs.map(x => '<li><a href="' + esc(x.url) + '" target="_blank" rel="noopener" title="' + esc(x.title) + '">' + esc(short(x.title)) + '</a></li>').join('') + '</ul></details>' : '';
  }
  /* pressing Watch plays the video in the page where the site allows it; anywhere else the link opens YouTube */
  function wireWatch(main) {
    main.querySelectorAll('[data-watch]').forEach(a => a.addEventListener('click', e => {
      if (root.NO_EMBED || a.hasAttribute('data-link') || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      const top = a.closest('.d-top'), old = main.querySelector('.d-player'); if (old) { old.remove(); a.setAttribute('aria-expanded', 'false'); return; }
      const box = document.createElement('div'); box.className = 'd-player';
      const f = document.createElement('iframe'); f.title = a.title || 'Video'; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin';
      f.src = 'https://www.youtube-nocookie.com/embed/' + a.dataset.watch + '?autoplay=1&rel=0&enablejsapi=1&start=' + a.dataset.start;
      box.appendChild(f); top.insertAdjacentElement('afterend', box); a.setAttribute('aria-expanded', 'true');
      /* a video its owner will not let other sites play: open it on YouTube instead */
      const listen = ev => { if (!box.isConnected) return root.removeEventListener('message', listen); if (!/youtube(-nocookie)?\.com$/.test(ev.origin)) return; let d; try { d = JSON.parse(ev.data); } catch (x) { return; }
        if (d.event === 'onError' || (d.event === 'infoDelivery' && d.info && [100, 101, 150].includes(d.info.errorCode))) { box.innerHTML = '<p class="d-c">This one only plays on YouTube. <a href="' + esc(a.href) + '" target="_blank" rel="noopener">Open it there</a></p>'; a.setAttribute('data-link', ''); } };
      root.addEventListener('message', listen);
      f.addEventListener('load', () => { try { f.contentWindow.postMessage(JSON.stringify({ event: 'listening' }), '*'); } catch (x) { /* player not ready */ } });
    }));
  }
  const api = { section, table: grid, formula, worked, watch, more, wireWatch, md, mdStep, sym, math };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Compose = api;
})(typeof window !== 'undefined' ? window : this);
