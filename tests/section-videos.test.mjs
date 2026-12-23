// Checks public/js/data/section-videos.js against the lessons index.
// node tests/section-videos.test.mjs            offline checks
// node tests/section-videos.test.mjs --online   also asks YouTube whether each video is public and embeddable
import fs from 'node:fs';
import vm from 'node:vm';
const root = new URL('..', import.meta.url).pathname;
const ctx = { window: { LESSON_INDEX: {} } };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(root + 'public/js/lessons/index.js', 'utf8'), ctx);
vm.runInContext(fs.readFileSync(root + 'public/js/data/section-videos.js', 'utf8'), ctx);
const IDX = ctx.window.LESSON_INDEX, SV = ctx.window.SECTION_VIDEOS;
const BANNED = /let me explain/i;
const secs = t => { const p = String(t).split(':').map(Number); return p.reduce((a, b) => a * 60 + b, 0); };
let fail = 0, n = 0; const ids = new Set();
const bad = m => { fail++; console.error('FAIL', m); };
if (!SV || typeof SV !== 'object') bad('window.SECTION_VIDEOS missing');
for (const [c, m] of Object.entries(SV || {})) {
  const chapter = IDX[c];
  if (!chapter) { bad(`${c}: no such chapter in the lessons index`); continue; }
  const known = new Set(chapter.sections.map(s => s[0]));
  for (const [s, v] of Object.entries(m)) {
    n++;
    if (!known.has(s)) bad(`${c}/${s}: no such section`);
    if (!/^[A-Za-z0-9_-]{11}$/.test(v.id || '')) bad(`${c}/${s}: bad video id ${v.id}`);
    if (!v.title || !v.channel) bad(`${c}/${s}: title and channel are required`);
    if (BANNED.test(v.channel || '')) bad(`${c}/${s}: channel ${v.channel} is not allowed`);
    if (v.length && !/^\d+(:\d\d){1,2}$/.test(v.length)) bad(`${c}/${s}: bad length ${v.length}`);
    if (v.start !== undefined && !(Number.isInteger(v.start) && v.start >= 0)) bad(`${c}/${s}: bad start ${v.start}`);
    if (v.start && v.length && v.start >= secs(v.length)) bad(`${c}/${s}: start is past the end`);
    if (v.embed !== undefined && typeof v.embed !== 'boolean') bad(`${c}/${s}: embed must be true or false`);
    ids.add(v.id);
  }
}
if (process.argv.includes('--online')) {
  for (const id of ids) {
    const r = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`);
    if (r.status === 401) console.warn('note', id, 'is public but cannot be embedded: set embed: false');
    else if (!r.ok) bad(`${id}: YouTube answered ${r.status}`);
  }
}
console.log(`${n} section videos, ${ids.size} distinct, ${Object.keys(SV || {}).length} chapters${fail ? '' : ' ... ok'}`);
process.exit(fail ? 1 : 0);
