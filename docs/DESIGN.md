# The shared design

One look for the whole site, in `public/css/design.css` (classes start with `d-`), `public/js/lib/compose.js` (turns lesson blocks into rows) and
`public/js/lib/figs.js` (drawings). Approved by AK on the forward rates page (23 December 2026); colours from the Today page (24 December).
Try a change in rounds: look at very different real pages as a reader, write down what is weak, change the shared files, look again.

## Where each colour goes
AK: "Don't just put it everywhere. Add it where it will make the most impact."

| Colour | Token | Where it goes | Where it doesn't |
|---|---|---|---|
| Cream | `--d-ground` | The base of every page: header, menus, titles, reading, tables | |
| Pale blue | `--d-sky` | The one area that matters most on the page (`.d-sky`). A lesson has two, screens apart: the chart that opens it, and the sentence to keep with the way on (`.d-keep`) | Behind a title alone, long reading, tables, lists, the menu, or two areas a reader sees at once |
| Navy | `--d-navy` | The one main action of the page (`.d-go`). Headings are navy text | A second button. Everything else you can press is white or a plain link |
| Mid blue | `--d-1d` | What is selected (`.d-pick` with `aria-pressed="true"`, `aria-current` or `aria-expanded="true"`; the current section in the contents), and links | Buttons that are not selected, decoration |
| White | `#fff` | Choices that are not selected (`.d-pick`, plus `on-cream` when it stands on cream) and cards | Page backgrounds |
| Blue, orange, green | `--d-1`, `--d-2`, `--d-3` | Meaning inside a lesson: a chapter gives each one an idea (`ink`) and keeps to it in words, formulas and drawings | Decoration. A warning's two words use orange text |

Body text is `--d-ink`, quiet text `--d-soft`. Both keep at least 4.5 to 1 contrast on cream, pale blue and white.

## The page
- Flows down the page, one idea to a row, words beside the drawing they belong to; the side changes from row to row. Long words without a drawing run in two columns. Never one narrow column with empty sides.
- Layout follows the width the content has (container queries on `.d-page`), so it holds with the contents panel open, hidden, or on a phone.
- Cards only for formulas and worked examples: two or three on a page. Tables, drawings, warnings and tips stand on the page itself.
- Every table is `.d-table`: text centred, no box, one rule under the head.
- One small Watch button beside the title. Other links wait in one closed line at the foot. No source names.
- One short movement at most: the opening chart's arrows draw once, and not for readers who ask for less motion.

## Pieces for any page
`.d-go`, `.d-pick`, `.d-top` with `.d-row` and `.d-lede`, `.d-sky`, `.d-keep`, `.d-idea`, `.d-full`, `.d-cols`, `.d-card`, `.d-table` in `.d-scroll`, `.d-more`; and from script
`Compose.table`, `.formula`, `.worked`, `.watch`, `.more`, `Figs.html({ type: 'flow', ... })`. Wrap them in `.d-page`.
