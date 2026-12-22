// Adds blocks to a lesson file: node build/insert-figs.mjs public/js/lessons/l2-fi-01.js figs.json
// figs.json: [[section id, position, { fig: {...} }], ...]  where position is the block it goes in front of (counted before any insert).
import { readFileSync, writeFileSync } from 'node:fs';
const [file, spec] = process.argv.slice(2);
let src = readFileSync(file, 'utf8');
/* positions of the top-level blocks of a section */
function blocks(sid) {
  const at = src.indexOf("id: '" + sid + "'"); if (at < 0) throw new Error('no section ' + sid);
  let i = src.indexOf('blocks: [', at) + 9; const out = []; let depth = 0, str = false;
  for (; ; i++) {
    const c = src[i];
    if (str) { if (c === '\\') i++; else if (c === "'") str = false; continue; }
    if (c === "'") str = true;
    else if ('{['.includes(c)) { if (!depth && c === '{') out.push(i); depth++; }
    else if ('}]'.includes(c)) { if (!depth) { out.push(i); return out; } depth--; }
  }
}
const js = v => typeof v === 'string' ? "'" + v.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'" : Array.isArray(v) ? '[' + v.map(js).join(', ') + ']' : v && typeof v === 'object' ? '{ ' + Object.entries(v).map(([k, x]) => k + ': ' + js(x)).join(', ') + ' }' : String(v);
const list = JSON.parse(readFileSync(spec, 'utf8')).map(([s, k, b]) => { const p = blocks(s); if (k >= p.length - 1) throw new Error(s + ' has only ' + (p.length - 1) + ' blocks'); return [p[k], b]; }).sort((a, b) => b[0] - a[0]);
for (const [p, b] of list) src = src.slice(0, p) + js(b) + ',\n      ' + src.slice(p);
writeFileSync(file, src); console.log(file + ': ' + list.length + ' added');
