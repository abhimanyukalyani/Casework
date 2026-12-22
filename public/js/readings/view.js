/* Readings: every learning module of the 2027 curriculum in the curriculum's own order, and where to study each one.
   #/readings                  pick a level (nothing picked until you choose)
   #/readings/<level>          pick a topic area (cards, not a list of words)
   #/readings/<level>/<area>   the numbered readings in that area, each linked to its hands-on topic or reading page */
(function () {
  'use strict';
  const Routes = window.Routes = window.Routes || {};
  const ROMAN = { 1: 'I', 2: 'II', 3: 'III' };
  const A = () => window.App;
  const esc = s => A().esc(s);
  const plural = (n, w, ws) => n + ' ' + (n === 1 ? w : (ws || w + 's'));
  const topic = id => window.TOPICS.find(t => t.id === id);
  const R = () => window.READINGS || [];
  const byLevel = l => R().filter(r => r.level === l);
  const icon = sid => window.SubjIcon ? '<span class="ic">' + window.SubjIcon(sid) + '</span>' : '';
  const crumbs = items => A().crumbs(items);
  const LEVEL_NOTE = {
    1: 'Ten topic areas and 102 readings, from returns and time value to ethics.',
    2: 'Ten topic areas and 51 readings, built around valuation and item sets.',
    3: 'Twenty-eight core readings plus one pathway of seven or eight readings.'
  };

  /* where a reading is studied: its own page, or the topic pages that cover it */
  function homes(r) {
    if (r.page === 'own') return topic(r.id) ? [topic(r.id)] : [];
    return r.covers.map(topic).filter(Boolean);
  }
  function status(r) {
    const P = window.Progress; if (!P) return null;
    const h = homes(r); if (!h.length) return null;
    const st = h.map(t => P.topicStats(t.id));
    if (st.every(s => s.done || s.status === 'solid')) return 'done';
    if (st.some(s => s.tried || s.done)) return 'started';
    return 'new';
  }
  function tally(list) {
    let done = 0, ready = 0;
    list.forEach(r => { if (homes(r).length) ready++; if (status(r) === 'done') done++; });
    return { n: list.length, done, ready };
  }
  function bar(t) {
    const p = t.n ? Math.round(t.done / t.n * 100) : 0;
    return '<span class="rd-bar" role="img" aria-label="' + t.done + ' of ' + t.n + ' done"><i style="width:' + p + '%"></i></span>' +
      '<span class="rd-bar-l small muted">' + (t.done ? t.done + ' of ' + t.n + ' done' : 'None done yet') + '</span>';
  }

  function viewIndex() {
    const all = R(), t = tally(all);
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Readings']]) +
      '<header class="page-head"><h1>Every reading, in curriculum order</h1>' +
      '<p class="lede">All ' + all.length + ' learning modules in the 2027 CFA® Program curriculum. Pick a level to see its topic areas; each reading opens the page where you practise it.</p></header>' +
      '<div class="rd-levels">' + [1, 2, 3].map(l => {
        const list = byLevel(l), tl = tally(list);
        const own = list.filter(r => r.page === 'own').length;
        return '<div class="stack"><a class="rd-level" href="#/readings/' + l + '"><span class="lv">Level ' + ROMAN[l] + ' <span class="arrow-go" aria-hidden="true">→</span></span>' +
          '<span class="big tnum">' + list.length + '<small> readings</small></span>' +
          '<span class="small">' + esc(LEVEL_NOTE[l]) + '</span>' +
          '<span class="rd-split small muted">' + plural(list.length - own, 'reading') + ' taught in hands-on topics · ' + plural(own, 'reading page') + '</span>' +
          bar(tl) + '</a></div>';
      }).join('') + '</div>' +
      '<p class="small muted section">Readings that a hands-on topic already teaches go straight to that topic, so nothing is taught twice. The rest have a reading page: the ideas in plain words with everyday examples, a worked case, exam-style questions and flashcards.' +
      (t.ready < t.n ? ' ' + plural(t.n - t.ready, 'reading page is', 'reading pages are') + ' still being written; they show as “Being written”.' : '') + '</p></div>';
  }

  function viewLevel(l) {
    const areas = window.READING_AREAS[l];
    if (!areas) return null;
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Readings', '#/readings'], ['Level ' + ROMAN[l]]]) +
      '<header class="page-head"><p class="eyebrow">Level ' + ROMAN[l] + ' readings</p><h1>Pick a topic area</h1>' +
      '<p class="lede">' + esc(LEVEL_NOTE[l]) + '</p>' + levelTabs(l) + '</header>' +
      '<div class="subj-cards rd-areas">' + areas.map(([aid, name]) => {
        const list = byLevel(l).filter(r => r.area === aid), sid = list[0].subject;
        const tl = tally(list);
        return '<div class="stack"><a class="subj-card" href="#/readings/' + l + '/' + aid + '">' + icon(sid) + '<span class="nm">' + esc(name) + '</span>' +
          '<span class="meta"><span>' + plural(list.length, 'reading') + '</span>' + (list[0].pathway ? '<span>Pathway</span>' : (l === 3 ? '<span>Core</span>' : '')) + '</span>' + bar(tl) + '</a></div>';
      }).join('') + '</div></div>';
  }
  function levelTabs(l) {
    return '<nav class="tabs" aria-label="Other levels">' + [1, 2, 3].map(x => '<a href="#/readings/' + x + '" aria-current="' + (x === l) + '">Level ' + ROMAN[x] + '</a>').join('') + '</nav>';
  }

  function viewArea(l, aid) {
    const areas = window.READING_AREAS[l]; if (!areas) return null;
    const a = areas.find(x => x[0] === aid); if (!a) return null;
    const list = byLevel(l).filter(r => r.area === aid);
    const strip = '<nav class="subj-strip" aria-label="Topic areas at Level ' + ROMAN[l] + '">' + areas.map(([id, nm]) => {
      const s = byLevel(l).find(r => r.area === id).subject;
      return '<a href="#/readings/' + l + '/' + id + '" aria-current="' + (id === aid) + '">' + (window.SubjIcon ? window.SubjIcon(s) : '') + esc(shortName(nm)) + '</a>';
    }).join('') + '</nav>';
    return '<div class="wrap">' + crumbs([['Home', '#/'], ['Readings', '#/readings'], ['Level ' + ROMAN[l], '#/readings/' + l], [a[1]]]) +
      '<header class="page-head"><p class="eyebrow">Level ' + ROMAN[l] + (list[0].pathway ? ' · pathway' : '') + '</p><h1>' + esc(a[1]) + '</h1>' +
      '<p class="lede">' + plural(list.length, 'reading') + ', in curriculum order.</p>' + strip + '</header>' +
      '<ol class="rd-list">' + list.map(row).join('') + '</ol></div>';
  }
  function shortName(nm) {
    return nm.replace('Ethical and Professional Standards', 'Ethics').replace('Financial Statement Analysis', 'FSA').replace('Quantitative Methods', 'Quant')
      .replace('Alternative Investments', 'Alternatives').replace('Portfolio Construction', 'Portfolio').replace('Derivatives and Risk Management', 'Derivatives')
      .replace('Performance Measurement', 'Performance').replace(' pathway', '').replace('Portfolio Management', 'PM pathway').replace('Private Markets', 'Private markets').replace('Private Wealth', 'Private wealth');
  }
  function row(r) {
    const h = homes(r), st = status(r);
    const kind = r.page === 'own' ? (h.length ? '<span class="chip">Reading page</span>' : '<span class="chip plain">Being written</span>') : '<span class="chip blue">Hands-on topic</span>';
    const stc = st === 'done' ? '<span class="chip ready">Done</span>' : st === 'started' ? '<span class="chip blue">Started</span>' : '';
    const main = h[0];
    const rel = r.related.map(id => topic(id)).filter(Boolean).filter(t => !h.includes(t));
    const linkList = h.length > 1 ? '<span class="rd-also small">Taught in ' + h.map(t => '<a href="#/topic/' + t.id + '">' + esc(t.title) + (t.level !== r.level ? ' (Level ' + ROMAN[t.level] + ')' : '') + '</a>').join(' and ') + '</span>' : '';
    const relList = rel.length ? '<span class="rd-also small muted">See also ' + rel.map(t => '<a href="#/topic/' + t.id + '">' + esc(t.title) + '</a>').join(', ') + '</span>' : '';
    const lesson = (window.LESSON_INDEX || {})[r.id];
    const title = lesson ? '<a class="rd-t" href="#/lesson/' + r.id + '">' + esc(r.title) + '</a>' : main && h.length === 1 ? '<a class="rd-t" href="#/topic/' + main.id + '">' + esc(r.title) + '</a>' : '<span class="rd-t">' + esc(r.title) + '</span>';
    return '<li class="rd-row' + (h.length ? '' : ' pending') + '" id="' + r.id + '"><span class="rd-lm tnum" aria-label="Learning module ' + r.n + '">' + r.n + '</span><div class="rd-body">' + title +
      '<span class="rd-gist small">' + esc(r.gist) + '</span>' +
      (h.length === 1 && main.id !== r.id ? '<span class="rd-also small">Taught in <a href="#/topic/' + main.id + '">' + esc(main.title) + (main.level !== r.level ? ' (Level ' + ROMAN[main.level] + ')' : '') + '</a></span>' : '') +
      linkList + relList + '<span class="chips">' + (lesson ? '<a class="chip ready" href="#/lesson/' + r.id + '" style="text-decoration:none">Full lesson · ' + lesson.minutes + ' min</a>' : '') + kind + stc + '</span></div></li>';
  }

  Routes.readings = (parts) => {
    const l = +parts[1], aid = parts[2];
    document.title = 'Readings · Casework';
    let html = null;
    if (!parts[1]) html = viewIndex();
    else if (aid) html = viewArea(l, aid);
    else html = viewLevel(l);
    if (!html) html = '<div class="wrap"><h1>Not found</h1><p><a href="#/readings">See every reading</a></p></div>';
    return { html, nav: 'readings' };
  };
  /* where a reading lives, for other pages */
  window.ReadingHomes = homes;
})();
