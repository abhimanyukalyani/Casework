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
      await p.go('#/', 15); if (!p.$('.intro a.primary') || p.$('.intro a.primary').getAttribute('href') !== want) bad.home.push(r.id);
      await p.go('#/today', 15); if (!p.$$('.pf-item').some(a => a.getAttribute('href') === want) || !/Sections read1\//.test(p.text())) bad.today.push(r.id);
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
    Object.keys(bad).forEach(k => ok(list.length + ' chapters, ' + { home: 'Home opens the next section', today: 'Today lists it and counts the section', learn: 'Learn shows it', count: 'it counts for the chapter’s topic, as reading and not as practice', plan: 'the plan drops exactly that section’s time', done: 'a finished chapter leaves nothing to read', practice: 'a finished chapter offers its practice', next: 'then the next chapter', file: 'the progress file carries it' }[k], !bad[k].length, bad[k].length ? bad[k].slice(0, 6) : undefined));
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
    ok('the plan page says how much is reading and how much is practice', /reading 51 chapters/.test(t) && /practice/.test(t) && !/not your whole course/.test(t));
    const low = await open('#/plan', planFor(2, { hours: 5 }));
    ok('too few hours: says so, with one button to fix it', /won’t fit at 5 hours/.test(low.text()) && !!low.$('[data-fit]'));
    low.$('[data-fit]').click(); await wait(80);
    ok('the button fits everything', !/won’t fit/.test(low.text()) && low.W.Progress.data().plan.hours === +low.$('#pfHours').value, low.$('#pfHours').value);
    const l1 = await open('#/plan', planFor(1));
    ok('Level I says which chapters have no lesson yet', /60 of 102 chapters/.test(l1.text()));
  },

  /* a day of study: today's list stays put, fills in, and tomorrow carries on */
  async day() {
    const p = await open('#/today', planFor(2)), { W } = p, P = W.Progress, LP = W.LessonProgress;
    const rows = () => p.$$('.ss .pf-plan:not(.ss-row):not(.done) a').map(a => a.getAttribute('href'));
    const first = rows()[0], m = first.match(/lesson\/([\w-]+)\?s=(.+)$/);
    ok('today’s first task opens a lesson section', !!m, first);
    await p.go(first, 200); ok('and that section is there', p.$('article[data-lesson="' + m[1] + '"]') !== null || /Section/.test(p.text()));
    const r = W.Planner.build(P.data().plan, Date.now()), day0 = W.Planner.schedule(r, P.data().plan)[0].items[0];
    LP.set(day0.read[0].ch, day0.read[0].id, true); await p.go('#/today');
    ok('after one section the task shows it and opens the next', /1 done/.test(p.text()) && rows()[0].endsWith(day0.read[1].id), rows()[0]);
    day0.read.forEach(x => LP.set(x.ch, x.id, true)); await p.go('#/today');
    if (day0.practice) { ok('after all of them the task turns to practice', rows()[0] === '#/topic/' + day0.id, rows()[0]); P.markUsed(day0.id); await p.go('#/today'); }
    ok('reading and practice done: today’s share is done', /Today’s share done|Done today/.test(p.text()));
    const again = p.$('.ss').textContent; await p.go('#/today');
    ok('reloading changes nothing', p.$('.ss').textContent === again);
    /* move everything a day back: tomorrow starts where today stopped */
    const L = JSON.parse(W.localStorage.getItem(LP.KEY)); Object.keys(L).forEach(k => { if (k !== '_last') Object.keys(L[k]).forEach(s => { L[k][s] -= DAY; }); });
    const plat = JSON.parse(W.localStorage.getItem(P.KEY)); plat.plan.lastToday = Object.assign({}, plat.plan.lastToday, { key: key(Date.now() - DAY), t: Date.now() - DAY });
    const q = await open('#/today', { 'casework-lessons-v1': L, 'casework-platform-v1': plat });
    const nx = q.$('.ss .pf-plan:not(.ss-row):not(.done) a').getAttribute('href'), all = q.W.Progress.chapters(day0.id).flatMap(c => c.sections), want = all.find(s => !s.at);
    ok('the next day starts at the next section', want ? nx.endsWith(want.id) : true, nx);
    ok('nothing is reported as skipped', !/moved into the coming days/.test(q.text()));
    const sk = p.$('[data-skip]'); if (sk) { sk.click(); await wait(80); ok('a day off spreads its work over later days', /took today off/.test(p.text())); }
    /* finish a topic: ticked by itself; untick sticks */
    const t = await open('#/today', planFor(2)), TP = t.W.Progress, id = t.W.Planner.schedule(t.W.Planner.build(TP.data().plan, Date.now()), TP.data().plan)[0].items[0].id;
    TP.chapters(id).forEach(c => c.sections.forEach(s => t.W.LessonProgress.set(c.id, s.id, true)));
    TP.data().plan.credit = { [id]: { '2000-01-01': 99 } }; TP.save(); await wait(5); TP.markUsed(id); await t.go('#/today');
    ok('last section read and practice covered: ticked for you', /Ticked for you/.test(t.text()) && !!TP.data().done[id]);
    const cb = t.$('.ss [data-done="' + id + '"]'); cb.checked = false; cb.dispatchEvent(new t.W.Event('change', { bubbles: true })); await t.go('#/today');
    ok('unticking sticks', !TP.data().done[id] && !/Ticked for you/.test(t.text()));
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
    ok('an old plan opens on Today', /Today’s session|Rest day/.test(p.text()) && !p.errs.length, p.errs);
    ok('its settings are untouched', (({ level, hours, time, days }) => JSON.stringify([level, hours, time, days]))(P.data().plan) === '[2,6,"06:45",[0,2,4,5]]' && P.setting('newPerDay') === 5);
    ok('a topic ticked done stays done', !!P.data().done['l2-intercorporate'] && !W.Planner.build(P.data().plan, Date.now()).weeks.some(w => w.items.some(i => i.id === 'l2-intercorporate' && i.kind === 'learn')));
    const w = W.Planner.build(P.data().plan, Date.now()).work['l2-pensions'].work;
    ok('earlier practice still counts', Math.abs(w.practice - w.practiceLeft - 1) < 1e-6);
    ok('old question bank answers now count for their topic', P.topicStats('l1-time-value').bAnswered === 1 && P.topicStats('l1-time-value').status === 'needs-work', P.topicOfBankId('g-l1a-fv-compound-57'));
    for (const h of ['#/plan', '#/progress', '#/', '#/settings', '#/review', '#/flashcards', '#/qbank']) { await p.go(h, 150); ok('old progress: ' + h + ' opens', p.text().length > 200 && !p.errs.length, p.errs[0]); }
    await p.go('#/plan', 80); ok('the old plan shows on the plan page', p.$('#pfHours').value === '6' && !!p.$('.pf-weeks'));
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
const [which, arg] = process.argv.slice(2);
for (const k of which ? [which] : Object.keys(parts)) { console.log('\n' + k); await parts[k](arg); }
console.log(fails ? '\n' + fails + ' of ' + n + ' FAILED' : '\nAll ' + n + ' checks pass.');
process.exit(fails ? 1 : 0);
