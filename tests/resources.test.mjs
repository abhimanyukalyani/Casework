// Watch and read (videos + free articles): shape of every entry in public/js/data/resources.js, and (with --online) a live check of every link.
// Usage: node tests/resources.test.mjs            offline: ids, counts, link formats
//        node tests/resources.test.mjs --online   also asks YouTube whether each video is still public and opens each article
// The online check needs a network that can reach youtube.com; a video that has gone private or been removed fails.
import fs from 'node:fs'; import vm from 'node:vm';
const root = new URL('..', import.meta.url).pathname;
const ctx = { window: {}, console }; ctx.window.window = ctx.window; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(root + 'public/' + f, 'utf8'), ctx, { filename: f });
['js/data/topics.js', 'js/data/resources.js'].forEach(run);
if (fs.existsSync(root + 'public/js/data/readings.js')) run('js/data/readings.js');
const W = ctx.window, R = W.RESOURCES, fail = [], warn = [];
const topicIds = W.TOPICS.filter(t => t.kind !== 'reading').map(t => t.id);
const readingIds = (W.READINGS || []).filter(r => r.page === 'own').map(r => r.id);
const known = new Set([...W.TOPICS.map(t => t.id), ...readingIds]);
for (const id of [...topicIds, ...readingIds]) if (!R[id]) fail.push(id + ' has no Watch and read entry');
for (const id of Object.keys(R)) if (!known.has(id) && W.READINGS) fail.push('unknown id ' + id);
const allVids = new Map(), allArts = new Set();
let nv = 0;
for (const [id, e] of Object.entries(R)) {
  const v = e.videos || [];
  if (v.length > 3) fail.push(id + ' has more than three videos');
  if (v.length < 3) warn.push(id + ' has ' + v.length + ' video' + (v.length === 1 ? '' : 's'));
  const seen = new Set();
  for (const x of v) {
    nv++;
    const m = /^https:\/\/www\.youtube\.com\/watch\?v=([\w-]{11})$/.exec(x.url || '');
    if (!m) { fail.push(id + ' video url not a plain watch link: ' + x.url); continue; }
    if (seen.has(m[1])) fail.push(id + ' lists ' + m[1] + ' twice');
    seen.add(m[1]);
    if (!x.title || !x.channel) fail.push(id + ' video ' + m[1] + ' needs a title and channel');
    if (x.why && x.why.split(/\s+/).length > 22) fail.push(id + ' video ' + m[1] + ' why-line too long');
    allVids.set(m[1], x);
  }
  const a = e.articles || [];
  if (e.book) fail.push(id + ' still has a book entry (books were dropped)');
  if (a.length < 2) warn.push(id + ' has ' + a.length + ' article' + (a.length === 1 ? '' : 's'));
  if (a.length > 3) fail.push(id + ' has more than three articles');
  const seenA = new Set();
  for (const x of a) {
    let u; try { u = new URL(x.url); } catch { fail.push(id + ' article url invalid: ' + x.url); continue; }
    if (u.protocol !== 'https:') fail.push(id + ' article not https: ' + x.url);
    if (/youtube\.com|youtu\.be/.test(u.hostname)) fail.push(id + ' article is a video link');
    if (/(^|\.)wikipedia\.org$|oceanofpdf|libgen|z-lib|scribd\.com|amazon\.|wiley\.com|wiley-vch\.de/.test(u.hostname)) fail.push(id + ' article from a site we do not link: ' + u.hostname);
    if (/[?&](utm_|fbclid|gclid)/.test(u.search)) fail.push(id + ' article url has tracking: ' + x.url);
    if (!x.title || !x.site) fail.push(id + ' article needs a title and site');
    if (x.why && x.why.split(/\s+/).length > 20) fail.push(id + ' article why-line too long');
    if (seenA.has(x.url)) fail.push(id + ' lists an article twice');
    seenA.add(x.url); allArts.add(x.url);
  }
}

if (process.argv.includes('--online')) {
  const ua = { 'user-agent': 'Mozilla/5.0 (link check)' };
  const check = async (url, ok) => { try { const r = await fetch(url, { headers: ua, redirect: 'follow' }); return ok(r) ? null : 'HTTP ' + r.status; } catch (e) { return String(e.message || e); } };
  for (const [vid, x] of allVids) {
    // oEmbed: 200 = public; 401 = public but the owner turned embedding off (the link still works); 400/403/404 = removed or private
    const why = await check('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + vid), r => r.ok || r.status === 401);
    if (why) fail.push('dead or private video ' + vid + ' (' + x.title + '): ' + why);
  }
  for (const u of allArts) { const why = await check(u, r => r.status < 400); if (why) fail.push('article did not open: ' + u + ' ' + why); }
  console.log('online: checked ' + allVids.size + ' videos and ' + allArts.size + ' articles');
}

console.log((Object.keys(R).length) + ' entries, ' + nv + ' video links (' + allVids.size + ' distinct), ' + allArts.size + ' articles, ' + topicIds.length + ' topics' + (readingIds.length ? ', ' + readingIds.length + ' reading pages' : ''));
if (warn.length) console.log('fewer than three videos (' + warn.length + '): ' + warn.slice(0, 12).join('; ') + (warn.length > 12 ? '; …' : ''));
if (fail.length) { console.log('FAIL\n' + fail.join('\n')); process.exit(1); }
console.log('ok');
