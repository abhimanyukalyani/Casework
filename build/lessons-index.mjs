// Lists every lesson in public/js/lessons/ in index.js (minutes and section headings), so the Learn pages can show
// chapters without loading them. Run after adding or editing a lesson: node build/lessons-index.mjs   (--check only compares)
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'js', 'lessons');
const rows = [];
for (const f of readdirSync(dir).filter(f => /^l[123]-[a-z]+-\d\d\.js$/.test(f)).sort())
  vm.runInNewContext(readFileSync(join(dir, f), 'utf8'), { LESSON: (id, L) => {
    if ('l' + id.slice(1) + '.js' !== f) throw new Error(f + ' holds ' + id);
    rows.push('  ' + JSON.stringify(id) + ': ' + JSON.stringify({ minutes: L.minutes, sections: L.sections.map(s => [s.id, s.h]), parts: L.parts && L.parts.map(p => [p.h, L.sections.findIndex(s => s.id === p.from)]) }));
  } });
const out = '/* Made by build/lessons-index.mjs from the lesson files. Do not edit by hand. */\nObject.assign(window.LESSON_INDEX, {\n' + rows.join(',\n') + '\n});\n';
const file = join(dir, 'index.js');
if (process.argv.includes('--check')) {
  let now = ''; try { now = readFileSync(file, 'utf8'); } catch (e) { /* missing */ }
  if (now !== out) { console.log('FAIL js/lessons/index.js is out of date: run node build/lessons-index.mjs'); process.exit(1); }
  console.log('Lesson index is up to date: ' + rows.length + ' lessons.');
} else { writeFileSync(file, out); console.log('index.js: ' + rows.length + ' lessons'); }
// the printable formula sheets are made from the same lessons
const { execFileSync } = await import('node:child_process');
try { execFileSync(process.execPath, [join(dirname(fileURLToPath(import.meta.url)), 'formulas-index.mjs'), ...process.argv.slice(2)], { stdio: 'inherit' }); } catch (e) { process.exit(1); }
