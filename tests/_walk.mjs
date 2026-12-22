import { createRequire } from 'node:module';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright-core');
const b = await chromium.launch({ executablePath: '/opt/chs/chrome-headless-shell-linux64/chrome-headless-shell', args: ['--proxy-server=' + (process.env.HTTPS_PROXY || ''), '--proxy-bypass-list=127.0.0.1;localhost'] });
const w = +process.argv[2] || 390;
const p = await b.newPage({ viewport: { width: w, height: w < 800 ? 844 : 900 }, reducedMotion: 'reduce' });
const errs = []; p.on('pageerror', e => errs.push(e.message));
const pages = (process.argv[3] || 'home:#/,levels:#/levels,level2:#/level/2,qbank:#/qbank,fc:#/flashcards,review:#/review,today:#/today,progress:#/progress,plan:#/plan,search:#/search,subjects:#/subjects,topic:#/topic/l2-fcff-fcfe').split(',');
for (const pr of pages) { const [n, h] = pr.split(/:(.*)/); await p.goto('http://127.0.0.1:8787/' + h, { waitUntil: 'networkidle' }); await p.waitForTimeout(500); await p.screenshot({ path: `/tmp/walk/${n}-${w}.png`, fullPage: true }); }
console.log('errors', errs);
await b.close();
