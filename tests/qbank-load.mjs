// Loads the site's data and the QBank pool into a sandbox, the same way the browser does, and returns window.
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'js');
export function loadPool() {
  const window = { localStorage: { getItem: () => null, setItem: () => {} }, FORMATS: {}, TOPIC_CONTENT: {} };
  const ctx = vm.createContext({ window, console, Math, JSON, Date, Number, String, Array, Object, Set, Map, isFinite, parseFloat, setTimeout });
  /* the reading pages add their own topics and questions, so load them as the site does */
  const readings = readdirSync(join(root, 'readings')).filter(f => /^l[123]-/.test(f)).sort().map(f => 'readings/' + f);
  const files = ['data/subjects.js', 'data/topics.js', 'data/cards.js', 'data/questions.js', 'data/readings.js', 'readings/core.js'].concat(readings, ['qbank/bank-counts.js', 'qbank/pool.js']);
  const extra = readdirSync(join(root, 'qbank')).filter(f => f !== 'pool.js' && f !== 'qbank.js' && f !== 'bank-counts.js' && f.endsWith('.js')).sort().map(f => 'qbank/' + f);
  for (const f of files.concat(extra)) vm.runInContext(readFileSync(join(root, f), 'utf8'), ctx, { filename: f });
  return window;
}
