// Bundles public/ into one self-contained HTML file for previewing (dist/preview.html).
// The live site serves public/ as separate files; this is only for the private preview page.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');
let html = readFileSync(join(pub, 'index.html'), 'utf8');
/* Fonts and files the single page cannot fetch: inline the fonts, drop the rest */
const inlineFonts = css => css.replace(/url\(\.\.\/fonts\/([^)]+)\)/g, (_, f) => 'url(data:font/woff2;base64,' + readFileSync(join(pub, 'fonts', f)).toString('base64') + ')');
html = html.replace(/<link rel="(preload|manifest|apple-touch-icon)"[^>]*>\n?/g, '').replace(/<meta property="og:image[^>]*>\n?/g, '');
html = html.replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, href) => '<style>\n' + inlineFonts(readFileSync(join(pub, href), 'utf8')) + '\n</style>');
html = html.replace(/<script src="([^"]+)"><\/script>/g, (_, src) => '<script>\n' + readFileSync(join(pub, src), 'utf8').replace(/<\/script/gi, '<\\/script') + '\n</script>');
html = html.replace(/<link rel="icon"[^>]*>/, '<link rel="icon" href="data:image/svg+xml,' + encodeURIComponent(readFileSync(join(pub, 'favicon.svg'), 'utf8').trim()) + '">');
html = html.replace('</title>', '</title>\n<meta name="claude:search" content="A private preview of Casework, a study site where CFA Program candidates learn hard Level I to III topics by applying them. Try a live callable-bond question on the home page, then work through 64 interactive topics with calculators, step-by-step builders, client cases, flashcards and a review list. Cream white with light blue accents, smooth page transitions and a phone tab bar.">');
mkdirSync(join(root, 'dist'), { recursive: true });
writeFileSync(join(root, 'dist', 'preview.html'), html);
console.log('dist/preview.html', html.length, 'bytes');
