// Bundles public/ into one HTML file for previewing (dist/preview.html). Lesson chapters stay separate and are fetched
// when opened, as on the live site: publish dist/preview.html as index.html beside js/lessons/*.js.
// With --all the chapters go inside the one file too (it grows by about 90 KB a chapter).
// The live site serves public/ as separate files; this is only for the private preview page.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');
let html = readFileSync(join(pub, 'index.html'), 'utf8');
/* Fonts and files the single page cannot fetch: inline the fonts, drop the rest */
const inlineFonts = css => css.replace(/url\(\.\.\/fonts\/([^)]+)\)/g, (_, f) => 'url(data:font/woff2;base64,' + readFileSync(join(pub, 'fonts', f)).toString('base64') + ')');
html = html.replace(/<link rel="(preload|manifest|apple-touch-icon)"[^>]*>\n?/g, '').replace(/<meta property="og:image[^>]*>\n?/g, '');
html = html.replace('<link rel="stylesheet" href="vendor/katex/katex.min.css">', '<style>\n' + readFileSync(join(pub, 'vendor/katex/katex.min.css'), 'utf8').replace(/url\(fonts\/([^)]+)\)/g, (_, f) => 'url(data:font/woff2;base64,' + readFileSync(join(pub, 'vendor/katex/fonts', f)).toString('base64') + ')') + '\n</style>');
if (process.argv.includes('--all')) html = html.replace('<script src="js/lessons/view.js"></script>', m => readdirSync(join(pub, 'js/lessons')).filter(f => /^l[123]-/.test(f)).map(f => '<script src="js/lessons/' + f + '"></script>').join('\n') + '\n' + m);
/* the written question bank loads on demand on the site; the single file carries it */
html = html.replace('<script src="js/qbank/qbank.js"></script>', m => [1, 2, 3].map(l => '<script src="js/qbank/bank-l' + l + '.js"></script>').join('\n') + '\n' + m);
html = html.replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, href) => '<style>\n' + inlineFonts(readFileSync(join(pub, href), 'utf8')) + '\n</style>');
html = html.replace(/<script src="([^"]+)"><\/script>/g, (_, src) => '<script>\n' + readFileSync(join(pub, src), 'utf8').replace(/<\/script/gi, '<\\/script') + '\n</script>');
html = html.replace(/<link rel="icon"[^>]*>/, '<link rel="icon" href="data:image/svg+xml,' + encodeURIComponent(readFileSync(join(pub, 'favicon.svg'), 'utf8').trim()) + '">');
/* the preview cannot show videos from another site inside the page, so Watch opens YouTube there */
html = html.replace('</head>', '<script>window.NO_EMBED = true;</script>\n</head>');
html = html.replace('</title>', '</title>\n<meta name="claude:search" content="A private preview of Casework, a study site where CFA Program candidates read the curriculum chapter by chapter in full lessons, then practise with questions, tools, cases and flashcards at Levels I to III. A study plan opens the next section each day and the site remembers what was read and answered. Cream white with light blue. Not endorsed by CFA Institute.">');
mkdirSync(join(root, 'dist'), { recursive: true });
writeFileSync(join(root, 'dist', 'preview.html'), html);
console.log('dist/preview.html', html.length, 'bytes');
