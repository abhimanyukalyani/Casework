// Uses the site the way a learner does and checks that it remembers: lessons, practice, plan, flashcards, download.
// Runs the real pages in a simulated browser, so it needs jsdom but no Chrome:
//   npm i --no-save jsdom && node tests/learner-dom.mjs            (all parts)
//   node tests/learner-dom.mjs chapters 2                          (one part, one level)
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const req = createRequire(process.env.JSDOM_FROM ? process.env.JSDOM_FROM + '/x.js' : import.meta.url);
const { JSDOM, VirtualConsole } = req('jsdom');
let fails = 0, n = 0;
const ok = (name, cond, extra) => { n++; if (!cond) fails++; console.log((cond ? 'ok   ' : 'FAIL ') + name + (extra !== undefined ? ': ' + JSON.stringify(extra) : '')); };
const wait = ms => new Promise(r => setTimeout(r, ms));
const DAY = 864e5;

export async function open(hash = '#/', saved = {}) {
  const errs = [], vc = new VirtualConsole();
  vc.on('jsdomError', e => { if (!/Not implemented|navigation/.test(e.message)) errs.push(e.message.slice(0, 200)); });
  const d = await JSDOM.fromFile(ROOT + '/index.html', { url: 'http://localhost/' + hash, runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc });
  const W = d.window;
  W.matchMedia = q => ({ matches: /reduced-motion: *reduce/.test(q), addEventListener() {}, addListener() {}, removeEventListener() {} });
  W.scrollTo = () => {}; W.Element.prototype.scrollIntoView = () => {};
  W.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} }; W.ResizeObserver = W.IntersectionObserver;
  W.SVGElement.prototype.getBBox = () => ({ x: 0, y: 0, width: 50, height: 14 }); W.fetch = () => Promise.reject(new Error('offline'));
  Object.keys(saved).forEach(k => W.localStorage.setItem(k, typeof saved[k] === 'string' ? saved[k] : JSON.stringify(saved[k])));
  const load = src => W.eval(fs.readFileSync(ROOT + '/' + src.split('?')[0], 'utf8'));
  const add = W.Node.prototype.appendChild;
  W.Node.prototype.appendChild = function (x) { const r = add.call(this, x); if (x.tagName === 'SCRIPT' && x.getAttribute('src')) setTimeout(() => { try { load(x.getAttribute('src')); x.onload && x.onload(); } catch (e) { errs.push(e.message); } }, 0); return r; };
  [...W.document.querySelectorAll('script[src]')].forEach(s => { try { load(s.getAttribute('src')); } catch (e) { errs.push(s.getAttribute('src') + ': ' + e.message); } });
  W.document.dispatchEvent(new W.Event('DOMContentLoaded')); W.dispatchEvent(new W.Event('load'));
  await wait(150);
  const main = () => W.document.querySelector('main') || W.document.body;
  return { W, errs, $: s => W.document.querySelector(s), $$: s => [...W.document.querySelectorAll(s)], text: () => main().textContent.replace(/\s+/g, ' '),
    go: async (h, ms = 60) => { if (W.location.hash === h) W.dispatchEvent(new W.HashChangeEvent('hashchange')); else W.location.hash = h; await wait(ms); } };
}
const key = t => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const examIn = days => key(Date.now() + days * DAY);
const planFor = (level, o) => ({ 'casework-platform-v1': { used: {}, settings: {}, done: {}, plan: Object.assign({ level, exam: examIn(150), hours: 20, days: [0, 1, 2, 3, 4, 5, 6], time: '19:00', since: Date.now() - 10 * DAY }, o) } });

const parts = {
  /* every chapter with a lesson: read one section, then all of it, and look at what the site remembers */
  async chapters(only) {
    const p = await open('#/', planFor(+only || 2)), { W } = p, P = W.Progress, LP = W.LessonProgress, IX = W.LESSON_INDEX;
    const list = W.READINGS.filter(r => IX[r.id] && (!only || r.level === +only));
    const bad = { home: [], today: [], learn: [], count: [], plan: [], done: [], practice: [], next: [], file: [] };
    for (const r of list) {
      LP.reset(); P.reset(); P.data().plan = planFor(r.level)['casework-platform-v1'].plan; P.save(); W.Store.reset();
      const secs = IX[r.id].sections, home = W.TOPICS.find(t => P.chapters(t.id).some(c => c.id === r.id));
      if (!home) { bad.count.push(r.id); continue; }
      const full = W.Planner.topicWork(home, 0).left;
      LP.set(r.id, secs[0][0], true);
      const want = '#/lesson/' + r.id + '?s=' + secs[1][0];
      await p.go('#/', 15); if (!p.$('.intro a.d-go, .intro a.primary') || p.$('.intro a.d-go, .intro a.primary').getAttribute('href') !== want) bad.home.push(r.id);
      await p.go('#/today', 15); if (!p.$$('.td-sky a').some(a => a.getAttribute('href') === want)) bad.today.push(r.id);
      await p.go('#/learn/' + r.level, 15); if (!/1 section read/.test(p.text())) bad.learn.push(r.id);
      const s = P.topicStats(home.id); if (s.lRead !== 1 || !s.tried || s.pLast) bad.count.push(r.id);
      const drop = full - W.Planner.topicWork(home, 0).left; if (Math.abs(drop - IX[r.id].minutes / secs.length / 60) > 1e-6) bad.plan.push(r.id);
      const f = P.exportAll(); LP.reset(); P.importAll(JSON.parse(JSON.stringify(f))); if (!LP.read(r.id)[secs[0][0]]) bad.file.push(r.id);
      secs.forEach(x => LP.set(r.id, x[0], true));
      if (W.Planner.topicWork(home, 0).unread.some(x => x.ch === r.id) || P.lessonTotals(r.level).finished !== 1) bad.done.push(r.id);
      let c = W.App.carryOn(); if (!/^#\/practice\//.test(c.href)) bad.practice.push(r.id);
      await p.go(c.href, 15); if (!p.$('#pr-' + r.id)) bad.practice.push(r.id + ' page');
      await wait(2); P.markUsed(W.ReadingHomes(r)[0].id, Date.now() + 5);
      c = W.App.carryOn(); if (/^#\/practice\//.test(c.href) || c.href.includes(r.id + '?')) bad.next.push(r.id);
    }
    Object.keys(bad).forEach(k => ok(list.length + ' chapters, ' + { home: 'Home opens the next section', today: 'Today has it one tap away, planned or not', learn: 'Learn shows it', count: 'it counts for the chapter’s topic, as reading and not as practice', plan: 'the plan drops exactly that section’s time', done: 'a finished chapter leaves nothing to read', practice: 'a finished chapter offers its practice', next: 'then the next chapter', file: 'the progress file carries it' }[k], !bad[k].length, bad[k].length ? bad[k].slice(0, 6) : undefined));
    ok('no script errors', !p.errs.length, p.errs.slice(0, 3));
  },

  async plan() {
    for (const [level, o] of [[1, {}], [2, {}], [3, { pathway: 'pw' }], [2, { days: [1, 3], hours: 9 }]]) {
      const { W } = await open('#/plan', planFor(level, o)), PL = W.Planner, pl = W.Progress.data().plan;
      let r = PL.build(pl, Date.now());
      const name = 'Level ' + level + (o.days ? ', two days a week' : '');
      const fit = PL.build(Object.assign({}, pl, { hours: r.summary.fitHours }), Date.now());
      ok(name + ': the suggested hours fit every topic', fit.ok && !fit.dropped.length, { need: r.summary.need, fit: r.summary.fitHours });
      r = fit;
      const kept = new Set(r.weeks.flatMap(w => w.items.filter(i => i.kind === 'learn').map(i => i.id))), seen = {};
      const days = PL.schedule(r, pl); days.forEach(d => d.items.forEach(i => (i.kind === 'learn' && i.read || []).forEach(x => { const k = x.ch + '/' + x.id; seen[k] = (seen[k] || 0) + 1; })));
      let want = 0, practice = 0; kept.forEach(id => { want += r.work[id].work.unread.length; practice += r.work[id].work.practiceLeft; });
      const got = days.reduce((a, d) => a + d.items.reduce((b, i) => b + (i.kind === 'learn' && i.practice || 0), 0), 0);
      ok(name + ': every section is planned exactly once', Object.keys(seen).length === want && Object.values(seen).every(x => x === 1), { planned: Object.keys(seen).length, want });
      ok(name + ': all the practice is planned', Math.abs(got - practice) < practice * 0.05 + 0.5, { got: +got.toFixed(1), practice: +practice.toFixed(1) });
      const order = []; days.forEach(d => d.items.forEach(i => (i.kind === 'learn' && i.read || []).forEach(x => { if (!order.includes(x.ch)) order.push(x.ch); })));
      const idx = id => W.READINGS.findIndex(x => x.id === id), area = id => W.READINGS.find(x => x.id === id).area;
      const wrong = order.filter((id, k) => order.slice(0, k).some(y => area(y) === area(id) && idx(y) > idx(id)));
      ok(name + ': chapters come in curriculum order inside a subject', level === 3 || wrong.length <= 3, wrong);
    }
    const taught = await open('#/plan', planFor(2)), t = taught.text();
    ok('the calendar says whether the date works', /days to go/.test(t) && /On track|Tight|Not everything fits/.test(t));
    const low = await open('#/plan', planFor(2, { hours: 5 }));
    ok('too few hours: says so, with one button to fix it', /Not everything fits/.test(low.text()) && /leaves out/.test(low.text()) && !!low.$('[data-fit]'));
    low.$('[data-fit]').click(); await wait(80);
    ok('the button fits everything', !/Not everything fits/.test(low.text()) && low.W.Progress.data().plan.hours === +low.$('#pfHours').value, low.$('#pfHours').value);
    const l1 = await open('#/plan', planFor(1));
    ok('Level I says which chapters have no lesson yet', /42 chapters at this level have no lesson here yet|leaves out/.test(l1.text()));
  },

  /* a day of study: today's list stays put, fills in, and tomorrow carries on */
  async day() {
    const p = await open('#/today', planFor(2)), { W } = p, P = W.Progress, LP = W.LessonProgress;
    const rows = () => p.$$('.td-under .td-row:not(.done) a').map(a => a.getAttribute('href')), next = () => (p.$('.td-hero .td-go') || { getAttribute: () => '' }).getAttribute('href');
    const first = next(), m = first.match(/lesson\/([\w-]+)\?s=(.+)$/);
    ok('the one button opens a lesson section, the first in today’s list', !!m && first === rows()[0], first);
    await p.go(first, 200); ok('and that section is there', p.$('article[data-lesson="' + m[1] + '"]') !== null || /Section/.test(p.text()));
    const r = W.Planner.build(P.data().plan, Date.now()), day0 = W.Planner.schedule(r, P.data().plan)[0].items[0];
    LP.set(day0.read[0].ch, day0.read[0].id, true); await p.go('#/today');
    ok('after one section the task shows it and opens the next', /1 of \d+ read/.test(p.text()) && next().endsWith(day0.read[1].id), next());
    day0.read.forEach(x => LP.set(x.ch, x.id, true)); await p.go('#/today');
    if (day0.practice) { ok('after all of them the button turns to practice', next() === '#/topic/' + day0.id, next()); P.markUsed(day0.id); await p.go('#/today'); }
    ok('reading and practice done: today’s share is done', /Today’s share done|Finished/.test(p.text()));
    const again = p.$('.td').textContent; await p.go('#/today');
    ok('reloading changes nothing', p.$('.td').textContent === again);
    /* move everything a day back: tomorrow starts where today stopped */
    const L = JSON.parse(W.localStorage.getItem(LP.KEY)); Object.keys(L).forEach(k => { if (k !== '_last') Object.keys(L[k]).forEach(s => { L[k][s] -= DAY; }); });
    const plat = JSON.parse(W.localStorage.getItem(P.KEY)); plat.plan.lastToday = Object.assign({}, plat.plan.lastToday, { key: key(Date.now() - DAY), t: Date.now() - DAY });
    const q = await open('#/today', { 'casework-lessons-v1': L, 'casework-platform-v1': plat });
    const nx = q.$('.td-go').getAttribute('href'), all = q.W.Progress.chapters(day0.id).flatMap(c => c.sections), want = all.find(s => !s.at);
    ok('the next day starts at the next section', want ? nx.endsWith(want.id) : true, nx);
    ok('nothing is reported as late', !/later than you set out|Welcome back/.test(q.text()));
    const sk = p.$('[data-skip]'); if (sk) { sk.click(); await wait(80); ok('a day off spreads its work over later days', /Day off/.test(p.$('h1').textContent) && !!p.$('[data-unskip]')); }
    /* finish a topic: ticked by itself; untick sticks */
    const t = await open('#/today', planFor(2)), TP = t.W.Progress, id = t.W.Planner.schedule(t.W.Planner.build(TP.data().plan, Date.now()), TP.data().plan)[0].items[0].id;
    TP.chapters(id).forEach(c => c.sections.forEach(s => t.W.LessonProgress.set(c.id, s.id, true)));
    TP.data().plan.credit = { [id]: { '2000-01-01': 99 } }; TP.save(); await wait(5); TP.markUsed(id); await t.go('#/today');
    ok('last section read and practice covered: ticked for you', /ticked for you/.test(t.text()) && !!TP.data().done[id]);
    const cb = t.$('.td-under [data-done="' + id + '"]'); cb.checked = false; cb.dispatchEvent(new t.W.Event('change', { bubbles: true })); await t.go('#/today');
    ok('unticking sticks', !TP.data().done[id] && !/ticked for you/.test(t.text()));
    ok('no script errors', !p.errs.length && !t.errs.length, p.errs.concat(t.errs).slice(0, 3));
  },

  /* progress saved by the site before this change must still load and mean the same thing */
  async saved() {
    const T = Date.now() - 3 * DAY, hist = r => [{ t: T, r }];
    const old = {
      'casework-progress-v1': { cards: { 'c1-01': { misses: 0, hits: 1, streak: 1, first: null, last: null, lastResult: 'right', tags: {}, seen: T, history: hist('k') } }, qs: { 'g-l1a-fv-compound-57': { misses: 1, hits: 0, streak: 0, first: T, last: T, lastResult: 'miss', tags: { input: 1 }, seen: T, history: hist('m') } } },
      'casework-platform-v1': { used: { 'l2-pensions': [T] }, settings: { newPerDay: 5 }, done: { 'l2-goodwill-x': T, 'l2-intercorporate': T }, plan: { level: 2, exam: examIn(120), hours: 6, days: [0, 2, 4, 5], time: '06:45', since: T, skips: {}, pathway: null, credit: { 'l2-pensions': { [key(T)]: 1 } }, untick: {}, lastToday: { key: key(T), t: T, ids: ['l2-pensions', 'l2-gone-topic'] } } },
      'casework-notes-v1': { 'l2-pensions': 'my note' }, 'casework-qbank-v1': { sessions: {}, flags: { 'g-l1a-fv-compound-3': 1 }, prefs: {} }
    };
    const p = await open('#/today', old), { W } = p, P = W.Progress;
    ok('an old plan opens on Today', /I have|Rest day/.test(p.text()) && !p.errs.length, p.errs);
    ok('its settings are untouched', (({ level, hours, time, days }) => JSON.stringify([level, hours, time, days]))(P.data().plan) === '[2,6,"06:45",[0,2,4,5]]' && P.setting('newPerDay') === 5);
    ok('a topic ticked done stays done', !!P.data().done['l2-intercorporate'] && !W.Planner.build(P.data().plan, Date.now()).weeks.some(w => w.items.some(i => i.id === 'l2-intercorporate' && i.kind === 'learn')));
    const w = W.Planner.build(P.data().plan, Date.now()).work['l2-pensions'].work;
    ok('earlier practice still counts', Math.abs(w.practice - w.practiceLeft - 1) < 1e-6);
    ok('old question bank answers now count for their topic', P.topicStats('l1-time-value').bAnswered === 1 && P.topicStats('l1-time-value').status === 'needs-work', P.topicOfBankId('g-l1a-fv-compound-57'));
    for (const h of ['#/plan', '#/progress', '#/', '#/settings', '#/review', '#/flashcards', '#/qbank']) { await p.go(h, 150); ok('old progress: ' + h + ' opens', p.text().length > 200 && !p.errs.length, p.errs[0]); }
    await p.go('#/plan', 80); ok('the old plan shows on the plan page', p.$('#pfHours').value === '6' && !!p.$('.td-list, .td-month') && !!p.$('.td-road'));
    const file = { app: 'casework', version: 1, exported: 'x', data: Object.fromEntries(Object.entries(old).filter(([k]) => k !== 'casework-lessons-v1')) };
    const q = await open('#/progress', { 'casework-lessons-v1': { 'r2-fi-01': { [W.LESSON_INDEX['r2-fi-01'].sections[0][0]]: T } } });
    q.W.Progress.importAll(file);
    ok('loading a file made before lessons were in it keeps the lessons already read here', q.W.Progress.lessonTotals().read === 1 && q.W.Progress.data().plan.hours === 6);
    const junk = await open('#/today', { 'casework-lessons-v1': 'not json', 'casework-platform-v1': 'broken{' });
    ok('damaged saved data doesn’t break the page', junk.text().length > 100 && !junk.errs.length, junk.errs[0]);
    await p.go('#/privacy', 80); W.LessonProgress.set('r2-fi-01', 'x', true); p.$('#resetBtn').click();
    ok('clearing asks first', Object.keys(W.Store.all('qs')).length === 1);
    p.$('#resetBtn').click();
    ok('then clears lessons, answers and plan, and leaves notes', !Object.keys(W.LessonProgress.read('r2-fi-01')).length && !W.LessonProgress.last() && !P.data().plan && !Object.keys(W.Store.all('qs')).length && !!W.localStorage.getItem('casework-notes-v1'));
  },

  async bank() {
    const p = await open('#/qbank'), { W } = p, P = W.Progress, pool = W.QB.build();
    const off = pool.questions.filter(q => q.src !== 'topic' && P.topicOfBankId(q.id) !== q.topic);
    ok('every question bank answer finds its topic (' + pool.questions.filter(q => q.src !== 'topic').length + ' questions)', !off.length, off.slice(0, 5).map(q => q.id));
    const C = W.QB.counts(), real = l => new Set(pool.questions.filter(q => !l || q.level === l).map(W.QB.sameKey)).size;
    ok('the counts shown are the different questions', C.all === real() && [1, 2, 3].every(l => C.level[l] === real(l)), { shown: C.all, real: real(), levels: C.level });
    ok('the question bank page shows that count', p.text().includes(C.all.toLocaleString('en-US') + ' different questions'));
    /* build many quizzes through the page */
    let rep = 0, runs = 0, short = 0;
    for (const [lv, topic, count] of [[1, '', 90], [1, '', 20], [1, 'l1-time-value', 20], [1, 'l1-bond-duration', 60], [2, '', 5], [2, 'l2-fcff-fcfe', 11], [3, '', 11]]) for (let k = 0; k < 8; k++) {
      await p.go('#/qbank?level=' + lv + (topic ? '&topic=' + topic : '') + '&x=' + runs, 8);
      const b = p.$('[data-qbk="count"][data-qbv="' + count + '"]'); if (b) b.click();
      const say = +p.$('#qbStart').textContent.match(/\d+/)[0]; p.$('#qbStart').click(); await wait(8);
      const s = Object.values(W.QBank._load().sessions).sort((a, z) => z.created - a.created).find(x => W.location.hash.includes(x.id));
      const keys = lv === 1 ? s.items.map(i => W.QB.sameKey(W.QB.q(i.q))) : [...new Set(s.items.map(i => i.set || i.cr))].map(id => W.QB.set(id).fam || id);
      if (new Set(keys).size !== keys.length) rep++; if (keys.length !== say) short++; runs++;
    }
    ok(runs + ' quizzes: none asks the same thing twice', rep === 0, rep); ok('each quiz has as many as its button says', short === 0, short);
    let mrep = 0; const lens = [];
    for (const [lv, w] of [[1, 'full'], [1, 's1'], [2, 'full'], [3, 'full']]) for (let k = 0; k < 4; k++) {
      await p.go('#/qbank?level=' + lv + '&m=' + k + w, 8); p.$('[data-mock="' + w + '"]').click(); await wait(8);
      const s = Object.values(W.QBank._load().sessions).find(x => W.location.hash.includes(x.id)); lens.push(s.items.filter(i => i.q).length);
      const keys = s.items.filter(i => i.q).map(i => W.QB.sameKey(W.QB.q(i.q))); if (new Set(keys).size !== keys.length) { mrep++; lens.push(lv + w + ' repeats ' + (keys.length - new Set(keys).size)); }
    }
    ok('16 mocks: none asks the same thing twice', mrep === 0, { mrep, lens });
    /* answer one wrong in the runner and see it everywhere */
    await p.go('#/qbank?level=2&topic=l2-fcff-fcfe', 30); p.$('#qbStart').click(); await wait(60);
    const s = Object.values(W.QBank._load().sessions).find(x => W.location.hash.includes(x.id)), q = W.QB.q(s.items[0].q), wrongText = q.options.find(o => !o.correct).text;
    const opt = p.$$('.qb-stage button').find(b => b.textContent.includes(wrongText)); opt.click(); await wait(30);
    ok('a miss links to the lesson that teaches it', !!p.$('.qb-stage a[href^="#/lesson/r2-"]'), p.$('.qb-stage a[href^="#/lesson/"]')?.textContent);
    ok('the answer counts for its topic', P.topicStats(q.topic).bAnswered + P.topicStats(q.topic).qAnswered === 1, q.topic);
    await p.go('#/progress', 60); ok('Progress shows it', /Questions1/.test(p.text()));
    await p.go('#/today', 60); ok('Today shows the topic to fix', /1 of 1 answers missed/.test(p.text()));
    ok('no script errors', !p.errs.length, p.errs.slice(0, 3));
  },

  async rest() {
    const p = await open('#/today', planFor(2)), { W } = p;
    ok('a Level II plan gets Level II flashcards', W.SRS.queue(W.CARDS).list.every(c => c.level === 2) && W.SRS.queue(W.CARDS).list.length === 10);
    await p.go('#/flashcards?level=1&mode=due', 60); ok('choosing Level I still gives Level I cards', W.SRS.queue(W.CARDS.filter(c => c.level === 1)).list.length === 10);
    const fresh = await open('#/'), fw = fresh.W;
    ok('a new visitor sees no level picked and no progress', fw.Progress.studyLevel() === null && /Start learning/.test(fresh.text()) && !/read so far/.test(fresh.text()));
    ok('Home leads with chapters and honest counts', /111of 203 chapters taught in full/.test(fresh.text().replace(/(\d) of/, '$1of')) || /of 203 chapters taught in full/.test(fresh.text()));
    ok('level cards open the lessons', fresh.$$('.level-card').every(a => /^#\/learn\/[123]$/.test(a.getAttribute('href'))));
    const S = (q, o) => W.Search.search(q, o);
    const has = (q, id) => S(q).results.slice(0, 5).some(r => r.d.kind === 'lesson' && r.d.ch === id);
    ok('search finds lessons', has('forward rate model', 'r2-fi-01') && has('term structure interest rate dynamics', 'r2-fi-01') && has('economic growth', 'r2-econ-02'), S('forward rate model').results.slice(0, 3).map(r => W.Search.href(r.d)));
    const dead = W.READINGS.filter(r => W.LESSON_INDEX[r.id] && !S(r.title, { level: r.level }).results.slice(0, 5).some(x => x.d.ch === r.id && x.d.whole));
    ok('all 111 chapters come up under their own title', !dead.length, dead.map(r => r.title));
    await p.go('#/search?q=forward%20rate%20model', 200); ok('the search page lists a lesson first and opens the section', /^#\/lesson\/r2-fi-01/.test(p.$('.sx-row').getAttribute('href')), p.$('.sx-row').getAttribute('href'));
    /* Ask AI knows the lesson */
    const sec = W.LESSON_INDEX['r2-fi-01'].sections[2]; await p.go('#/lesson/r2-fi-01?s=' + sec[0], 250);
    if (W.Ask && W.Ask.open) { W.Ask.open(); await wait(60); const c = p.$('.ask-ctx'); ok('Ask AI names the open section', !!c && c.textContent.includes(sec[1]), c && c.textContent); }
    /* links in every page we changed lead somewhere */
    const bad = new Set();
    for (const h of ['#/', '#/learn', '#/learn/2', '#/today', '#/progress', '#/plan', '#/review', '#/about', '#/privacy', '#/settings']) { await p.go(h, 80); p.$$('main a[href^="#/lesson/"]').forEach(a => { const m = a.getAttribute('href').match(/lesson\/([\w-]+)(?:\?s=(.+))?$/); if (!m || !W.LESSON_INDEX[m[1]] || (m[2] && m[2] !== 'recap' && !W.LESSON_INDEX[m[1]].sections.some(s => s[0] === decodeURIComponent(m[2])))) bad.add(h + ' ' + a.getAttribute('href')); }); }
    ok('every lesson link opens a real section', !bad.size, [...bad].slice(0, 5));
    ok('no script errors', !p.errs.length && !fresh.errs.length, p.errs.concat(fresh.errs).slice(0, 3));
  }
};
/* Today and the calendar in the situations people are really in */
parts.today = async () => {
  const D7 = [0, 1, 2, 3, 4, 5, 6], h1 = p => p.$('.td h1').textContent, B = await open('#/'), BW = B.W;
  /* a plan `started` days old with the first `read` sections of it done, the last of them `gap` days ago */
  const studied = ({ level = 2, exam = 150, hours = 20, days = D7, started = 20, read = 40, gap = 1, plan = {} }) => {
    BW.Progress.reset(); BW.LessonProgress.reset(); const now = Date.now(), t0 = now - started * DAY;
    const pl = Object.assign({ level, exam: examIn(exam), hours, days, time: '19:00', pathway: null, since: t0, credit: {}, skips: {} }, plan), L = {}, r = BW.Planner.build(pl, t0), sch = BW.Planner.schedule(r, pl), secs = sch.flatMap(d => d.items.flatMap(i => i.kind === 'learn' && i.read || []));
    pl.road = { sig: BW.Planner.roadSig(pl), areas: r.road }; pl.base = { sig: [pl.exam, pl.hours, pl.days.join(''), ''].join('|'), end: sch.filter(d => d.items.some(i => i.kind === 'learn')).pop().key };
    secs.slice(0, read).forEach((x, k) => { const t = now - (gap + (1 - k / read) * (started - gap)) * DAY; (L[x.ch] = L[x.ch] || {})[x.id] = t; L._last = { id: x.ch, sid: x.id, t }; });
    return { 'casework-platform-v1': { used: {}, settings: {}, done: {}, plan: pl }, 'casework-lessons-v1': L };
  };
  /* first visit: three questions, nothing chosen */
  let p = await open('#/today'), P = p.W.Progress;
  ok('a first visit asks one question and picks no level', /Which exam/.test(h1(p)) && !p.$('[aria-pressed="true"]') && !!p.$('.td-out a[href="#/learn"]'));
  ok('the phone’s bottom bar opens Today', !!p.$('.tabbar a[href="#/today"][aria-current="page"]'));
  p.$('[data-ask-level="2"]').click(); await wait(20);
  const wins = p.$$('[data-ask-exam]').map(b => b.dataset.askExam); ok('then the exam windows still ahead', wins.length > 0 && wins.every(w => w > key(Date.now())), wins);
  p.$('[data-ask-exam]').click(); await wait(20);
  ok('then hours, each with what it leads to', p.$$('[data-ask-hours] span').length === 4 && p.$$('[data-ask-hours] span').every(s => /to revise|won’t fit|what you know/.test(s.textContent)), p.$$('[data-ask-hours]').map(b => b.textContent));
  p.$('[data-back="level"]').click(); await wait(20); ok('and you can go back', !!p.$('[data-ask-level]'));
  p.$('[data-ask-level="3"]').click(); await wait(20); ok('Level III asks for the pathway', p.$$('[data-ask-path]').length === 3);
  p.$('[data-back="level"]').click(); await wait(20); p.$('[data-ask-level="2"]').click(); await wait(20); p.$('[data-ask-exam]').click(); await wait(20); p.$('[data-ask-hours="15"]').click(); await wait(60);
  ok('the last tap leaves one thing to do', !!P.data().plan && P.data().plan.hours === 15 && p.$$('.td-go').length === 1 && /^#\/lesson\//.test(p.$('.td-go').getAttribute('href')));
  /* 20 minutes on a phone */
  p = await open('#/today', studied({ read: 24 })); const secsFull = +p.$('.td-node span').textContent.match(/\d+/)[0];
  p.$('[data-mins="15"]').click(); await wait(30); const s15 = +p.$('.td-node span, .td-reach').textContent.match(/\d+/)[0];
  ok('15 minutes cuts the session to a couple of sections', s15 < secsFull && s15 <= 3 && p.$('[data-mins="15"]').getAttribute('aria-pressed') === 'true', { full: secsFull, short: s15 });
  await p.go('#/learn'); await p.go('#/today'); ok('and stays chosen for the day', p.$('[data-mins="15"]').getAttribute('aria-pressed') === 'true');
  const hrefs = []; for (let i = 0; i < s15; i++) { const m = p.$('.td-go').getAttribute('href').match(/lesson\/([\w-]+)\?s=(.+)$/); hrefs.push(m && m[2]); p.W.LessonProgress.set(m[1], decodeURIComponent(m[2]), true); await p.go('#/today', 30); }
  ok('each section read moves the button on', new Set(hrefs).size === s15);
  /* finishing: done means done, and tomorrow carries on in the same subject */
  p = await open('#/today', studied({ read: 24 })); { const w = p.W, d0 = w.Progress.data().plan.day.list, area = d0[0].area;
    d0.forEach(i => { i.read.forEach(x => w.LessonProgress.set(x.ch, x.id, true)); w.Progress.markUsed(i.id, Date.now() + 2); }); await wait(5);
    const t = Date.now(), hit = { t, r: 'k' }, qs = w.SRS.queue(w.CARDS, t).list, st = w.Store.all('cards'); await p.go('#/today');
    ok('with the work done only the cards are left', p.$$('.td-node:not(.done)').length === (qs.length ? 1 : 0), p.$$('.td-node').map(n => n.textContent));
    const saved = { 'casework-platform-v1': w.localStorage.getItem('casework-platform-v1'), 'casework-lessons-v1': w.localStorage.getItem('casework-lessons-v1'), 'casework-progress-v1': { qs: {}, cards: Object.assign({}, st, Object.fromEntries(qs.map(c => [c.id, { misses: 0, hits: 1, streak: 1, first: t, last: t, lastResult: 'right', tags: {}, seen: t, history: [hit] }]))) } };
    const q = await open('#/today', saved); ok('then the page says done', h1(q) === 'Done for today', h1(q)); ok('and tomorrow stays in the same subject', q.W.Planner.schedule(q.W.Planner.build(q.W.Progress.data().plan, Date.now() + DAY), q.W.Progress.data().plan)[0].items[0].area === area, area); }
  /* on time, late, and away for a while */
  p = await open('#/today', studied({ read: 60, started: 2 })); ok('on schedule says so, with the date it ends', /On track/.test(p.text()) && /finish by/.test(p.text()) && !/later than you set out/.test(p.text()));
  p = await open('#/today', studied({ read: 25, started: 34, gap: 15, hours: 14 }));
  ok('two weeks away: welcomed back, short sitting ready, honest about the slip', /Welcome back/.test(p.text()) && p.$('[data-mins="15"]').getAttribute('aria-pressed') === 'true' && /later than you set out/.test(p.text()), p.$('.td-health').textContent);
  /* more than fits */
  p = await open('#/today', studied({ hours: 5, read: 5, exam: 120 })); ok('too much for the hours: one tap raises them', /Not everything fits/.test(p.text()) && !!p.$('[data-fit]'));
  const ex0 = p.W.Progress.data().plan.exam, lt = p.$('[data-later]'); if (lt) { lt.click(); await wait(40); ok('or moves the exam to a window where it fits', p.W.Progress.data().plan.exam > ex0 && !/Not everything fits/.test(p.text())); }
  /* rest day, day off */
  const dow = (new Date().getDay() + 6) % 7; p = await open('#/today', studied({ days: D7.filter(x => x !== dow) }));
  ok('a rest day says so and names what is next', h1(p) === 'Rest day' && /Next: /.test(p.text())); p.$('[data-anyway]').click(); await wait(40); ok('studying anyway opens the next section', /^#\/(lesson|topic)/.test(p.$('.td-go').getAttribute('href')), p.$('.td-go').getAttribute('href'));
  /* the last days */
  p = await open('#/today', studied({ exam: 6, read: 300, started: 90 })); ok('six days out: no new chapters', !p.$('.td-sky a[href^="#/lesson/"].td-go') && /No new chapters/.test(p.text()), h1(p));
  const lastW = p.W.Planner.schedule(p.W.Planner.build(p.W.Progress.data().plan, Date.now()), p.W.Progress.data().plan); ok('and the day before stays light', lastW[lastW.length - 1].light && !lastW[lastW.length - 1].items.length);
  p = await open('#/today', studied({ exam: 1, read: 300, started: 90 })); ok('the day before says to rest', h1(p) === 'Exam tomorrow' && !/On track|Worth another look/.test(p.text()));
  p = await open('#/today', { 'casework-platform-v1': { plan: { level: 2, exam: examIn(0), hours: 9, days: D7 } } }); ok('exam day has nothing to study', h1(p) === 'Exam day');
  p = await open('#/today', { 'casework-platform-v1': { plan: { level: 2, exam: examIn(-3), hours: 9, days: D7 } } }); ok('after it, the page asks for the next date', /When is the next one/.test(p.text()) && !!p.$('[data-ask-level]') && !p.errs.length, p.errs[0]);
  /* reading with no plan */
  p = await open('#/today', { 'casework-lessons-v1': { 'r2-fi-01': { [BW.LESSON_INDEX['r2-fi-01'].sections[0][0]]: Date.now() - DAY }, _last: { id: 'r2-fi-01', sid: BW.LESSON_INDEX['r2-fi-01'].sections[0][0], t: Date.now() - DAY } } });
  ok('a reader with no plan gets the next section first, and the plan as an offer', p.$('.td-go').getAttribute('href').endsWith(BW.LESSON_INDEX['r2-fi-01'].sections[1][0]) && /Which exam/.test(p.text()) && !p.$('[data-ask-level][aria-pressed]'));

  /* calendar */
  p = await open('#/plan', studied({ read: 60 })); const W = p.W; p.$('[data-calview="month"]').click(); const cal = () => p.$$('.td-run:not(.was)').map(b => b.textContent);
  ok('the month shows chapters by name, and what was done', p.$('.td-month') && cal().length > 0 && p.$$('.td-run.was').length > 0 && cal().every(t => W.READINGS.some(r => r.title === t) || W.TOPICS.some(t2 => t2.title === t) || t === 'Revision'), cal().slice(0, 3));
  const tomorrow = key(Date.now() + DAY); let btn = p.$('[data-day="' + tomorrow + '"]'); if (!btn) { p.$('[data-mstep="1"]').click(); btn = p.$('[data-day="' + tomorrow + '"]'); } btn.click(); await wait(20);
  ok('a day opens to its work', p.$$('#tdDetail .td-row').length > 0); p.$('#tdDetail [data-skip]').click(); await wait(60);
  ok('any day can be taken off, and its work moves on', !!W.Progress.data().plan.skips[tomorrow] && !!p.$('#tdDetail [data-unskip]') && !W.Planner.schedule(W.Planner.build(W.Progress.data().plan, Date.now()), W.Progress.data().plan).find(d => d.key === tomorrow).items.length);
  p.$('#tdDetail [data-unskip]').click(); await wait(60); ok('and put back', !W.Progress.data().plan.skips[tomorrow]);
  const past = p.$('.td-day.past'); if (past) { past.click(); await wait(20); ok('a past day opens to what was read', /read|Nothing recorded/.test(p.$('#tdDetail').textContent)); }
  p.$('[data-calview="list"]').click(); ok('the week list names the same chapters', p.$$('.td-runs li').length > 0);
  let steps = 0; while (!p.$('[data-mstep="1"]').disabled && steps < 14) { p.$('[data-mstep="1"]').click(); steps++; } p.$('[data-calview="month"]').click();
  ok('the last month ends at the exam', !!p.$('.td-day.exam')); ok('the way to the exam has a stop for every subject', p.$$('.td-road li').length === 12, p.$$('.td-road b').map(b => b.textContent));
  const g = decodeURIComponent(p.$('#planGoogle').getAttribute('href')); ok('the calendar export still makes one repeating block', /RRULE:FREQ=WEEKLY/.test(g) && !!p.$('#planIcs') && !!p.$('#planPrint'));
  p.$('#planEdit').click(); p.$('[data-dow="0"]').click(); await wait(40); ok('changing the study days saves and stays open', !W.Progress.data().plan.days.includes(0) && !p.$('#planSet').hidden);
  p.$('[data-level="3"]').click(); await wait(60); ok('changing the level moves to that level’s own window', W.Progress.data().plan.level === 3 && !!W.Progress.data().plan.pathway && !p.$('#planErr').textContent, W.Progress.data().plan.exam);
  const e = p.$('#pfExam'), keep = W.Progress.data().plan.exam; e.value = '2020-01-01'; e.dispatchEvent(new W.Event('change')); ok('a date that has passed is refused and nothing is lost', /passed/.test(p.$('#planErr').textContent) && W.Progress.data().plan.exam === keep);
  const all = p.$('#planAll'); all.open = true; all.dispatchEvent(new W.Event('toggle')); ok('every week can be read in full', p.$$('.td-all li').length > 5);
  p = await open('#/plan'); ok('with no plan the calendar asks the same three questions', !!p.$('[data-ask-level]'));
  ok('no script errors', !p.errs.length && !B.errs.length, p.errs.concat(B.errs).slice(0, 3));
};
const [which, arg] = process.argv.slice(2);
for (const k of which ? [which] : Object.keys(parts)) { console.log('\n' + k); await parts[k](arg); }
console.log(fails ? '\n' + fails + ' of ' + n + ' FAILED' : '\nAll ' + n + ' checks pass.');
process.exit(fails ? 1 : 0);
