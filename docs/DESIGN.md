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

## Layout
AK, 25 December 2026: apply Apple's Human Interface Guidelines on layout to the website
(developer.apple.com/design/human-interface-guidelines/layout). These are its rules, put for a web page. Layout only: the colours
above stay, and Apple's own materials and its watch, TV and headset parts are left out. Where a rule meets one AK set, AK's wins
(full laptop width; Next section at the bottom right; the contents panel on the left; text in boxes only where it helps).

- **Most important first.** People read top to bottom and from the start of the line. The answer, the main action or the thing the
  page is for sits at the top and on the left. The pale-blue area is near the top.
- **Align, and indent only to show what belongs to what.** Shared left edges; a block is indented only when it is part of the one above
  (a level's topics under the level, a step's working under the step). No indenting for looks.
- **Group with space first.** Related things sit close; unrelated things get more space. A rule or a light shape groups only when
  space alone is not enough. Never a box per item in a list.
- **Show a little, open the rest.** Long lists, filters, extra links and detail start closed (`details` with a count in its row:
  "Level I, 14 topics") and open in place. Everything stays one or two taps away; nothing is removed to save space.
- **Controls look different from content.** Buttons (`.d-go`, `.d-pick`) look pressable and sit together, apart from the reading.
  A link in running text stays a link; a row that opens a page looks like a row, with an arrow.
- **Adapt to the space, not the device.** Layout follows the width the content has (container queries on `.d-page`, or media
  queries on width), never a guess about phone or laptop. Check 320, 390, 768 and 1440 wide, and a phone on its side (about 844 by
  390): wide rows split into columns, narrow ones stack; nothing scrolls sideways except a table in `.d-scroll`.
- **Ready for bigger text.** At 200 % text (browser zoom or the phone's text size) side-by-side pieces stack, rows grow taller instead of
  clipping, and nothing overlaps or hides. Sizes in `rem` or `em` for text; no fixed heights on anything that holds words.
- **Same things at every size.** A smaller screen shows less at once, never less to do. The phone's bottom bar and the laptop's top
  menu lead to the same places; anything folded away on a phone is still there.
- **Margins, reading width and safe areas.** Keep the page's side margins (`--d-pad`); reading text stays near 70 characters a line
  inside full-width rows (two columns or a drawing beside it, as above); use `env(safe-area-inset-*)` so the notch and the home bar
  never cover content or controls.
- **Test the largest and smallest first.** Look at 1440 and 320, then the sizes between, before calling a page done.

### How the lessons do it
- Text sizes, breakpoints and column widths in `css/design.css` and `css/lessons.css` are in `rem`, so enlarged text stacks the columns by itself.
- `js/lib/figs.js` redraws every drawing for the width it gets, in the reader's text size. A sketch on a phone is drawn closer together
  sideways instead of smaller, as far as its labels allow (`fit`). `tests/figs-check.mjs` fails a sketch whose words end under 9.8 px on a 390 phone.
  Draw new sketches at most 420 wide with text of 15 or 16.
- On a phone on its side, and when text is enlarged a lot, the bar with the section number scrolls away with the page.
