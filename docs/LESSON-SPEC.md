# Writing a lesson chapter

One file per chapter: `public/js/lessons/l2-fi-01.js` holds the chapter whose reading id is `r2-fi-01`
(ids and titles are in `public/js/data/readings.js`). Copy the shape of an existing file. `l2-fi-01.js` and `l2-fi-03.js` are the models to match.

## What a chapter must do
The reader is a CFA candidate at that level learning the topic for the first time, with no other book. When they finish, they can answer
any exam question on it. So: **teach every concept the 2027 curriculum has in that learning module, skip no step, assume nothing beyond earlier levels.**
Length follows the content. A technical chapter needs 12 to 18 sections and about 9,000 to 12,000 words; a short or qualitative one needs 7 to 11 sections and 4,500 to 7,500.

- Write it all yourself. Never copy or closely paraphrase the CFA curriculum, a prep provider, or any book. Invent the companies, numbers and stories.
- Start each section with the idea in plain words, then the formal version, then a worked example with every line of arithmetic shown.
- Say what each result means and why it is true, not only how to compute it. Say how the exam tests it and which slip people make.
- Keep one running example through a chapter where you can, so numbers build up.
- Voice: a calm, friendly teacher. Short sentences, plain words, British spelling (favourable, amortise). No hype, no "let's dive in". No questions to the reader as practice: practice lives elsewhere.
- No em or en dashes, no HTML, no emoji. Use `−` (U+2212) for minus, `×`, `÷`, and curly apostrophes `’`.
- Facts about real institutions, standards or laws must be ones you are sure of. If a detail may have changed, describe it in general terms.
- 2027 names: use the current curriculum's wording for outcomes in your own phrasing.

## File shape
```js
/* Level II Quantitative Methods, Learning Module 1: Basics of Multiple Regression and Underlying Assumptions.
   Original teaching text written for this site. */
LESSON('r2-quant-01', {
  minutes: 80,                       // words ÷ 125, rounded to 5
  why: 'Two to four sentences: what this chapter is for and what it leads to.',
  before: ['r1-quant-10'],           // reading ids that help first (must exist in readings.js), or []
  outcomes: ['Verb-first outcomes in your own words, one for each learning outcome of the module', ...],
  sections: [
    { id: 'short-slug', h: 'Plain heading, no maths symbols', los: [0, 1], blocks: [ ... ] },   // los: which outcomes it teaches, from 0
  ],
  recap: ['6 to 14 one-sentence takeaways'],
  formulas: [['Name', 'formula'], ...],        // every formula in the chapter; [] if none
  glossary: [['Term', 'meaning in a sentence'], ...],   // 10 to 25
  checks: [['4*0.975610', '3.9024'], ...]      // see below
});
```
Every outcome is taught by at least one section, and every section ends with a `key` block.

## Blocks
| Block | Use |
|---|---|
| `{ p: '...' }` | A paragraph: 2 to 5 sentences, under about 450 characters. **bold** the term being introduced. |
| `{ h3: '...' }` | A heading inside a section, when it covers two or three things. |
| `{ list: ['...', ...] }` | Parallel points. Open each with a **bold** name where it has one. |
| `{ eg: '...' }` | An everyday example that makes the idea click. Several per chapter. |
| `{ def: ['Term', 'meaning'] }` | A formal definition worth its own card. |
| `{ formula: '...', name: 'Name', vars: [['S_T', 'T-year spot rate'], ...], where: 'optional sentence' }` | A formula card. `name` is required; label every symbol a reader could not guess. |
| `{ table: { caption, head: [...], rows: [[...]] } }` | Comparisons and data. Keep cells short. |
| `{ worked: { title, setup, steps: [...], answer } }` | A worked example. One action a step. `answer` says what the number means. |
| `{ fig: { type, title, ... } }` | A diagram, 3 to 6 a chapter where one helps. Title says what it shows. Types and fields: top of `public/js/lib/figs.js` (line, bars, timeline, tree, flow, sides). Values must match the text. |
| `{ trap: '...' }` | The mistake the exam sets up. |
| `{ tip: '...' }` | A shortcut, memory aid or calculator tip. |
| `{ key: '...' }` | Last block of every section: the one sentence to keep. |

The page places blocks for you: text on the left with the next `eg`, `def`, `trap`, `tip`, small table, short formula or diagram beside it, and long formulas,
worked examples and wide tables full width. So follow a paragraph or two with the aside that belongs to it, and avoid runs of three or more asides.

## Maths
Write maths in plain notation and the page typesets it (`public/js/lib/mathtext.js`):
- `formula` strings are all maths: `'DF_T = 1 ÷ (1 + S_T)^T'`, `'V = Σ_(t=1)^n CF_t ÷ (1 + r)^t'`, `'r_upper = r_lower × e^(2σ)'`, `'F = ((SSE_R − SSE_U) ÷ q) ÷ (SSE_U ÷ (n − k − 1))'`.
- In sentences, steps, table cells and notes, put maths between backticks: `` '`4 × 0.975610 = 3.9024`' ``, `` 'the slope `b₁`' ``. Bold an answer inside them: `` '`= **101.7473**`' `` is written `` '`3.9 + 97.8 = **101.7**`' ``.
- `÷` becomes a fraction (it takes the one thing before and after it, so bracket sums: `(a − b) ÷ c`). `^` and `_` take one symbol, or brackets: `b_(j,t)`, `x^(1/2)`. Subscript digits `₁` work too.
- Greek letters, `√(...)`, `½`, `...`, `Σ`, `ln(...)`, `max(...)`, `≈ ≤ ≥ ≠ ±` work. Whole words stay as words: `'Payout = Notional × (1 − Recovery rate)'`. A hat or bar: write `ŷ` as `Y_hat` only if you add `tex` instead: `{ formula: 'Y_hat = ...', tex: '\\hat{Y}_i = b_0 + b_1 X_{1i}', name: ... }`.
- Two equations on one card: separate with `; `.
- Do not put currency words or long phrases inside backticks. `$` amounts are fine: `` `$250,000 ÷ 125 = $2,000` ``.
- Run `node build/mathify.mjs FILE --dry` to see maths you forgot to mark; without `--dry` it marks it.

## Checks
For every calculated number shown in the text, add `[JavaScript expression, 'the number as shown']`: the expression works it out again from the inputs, by a
different route where one exists (not a copy of rounded intermediate values, unless the text says it uses them). The checker rounds to the decimals shown.
The shown number must appear in the text exactly, without its `%` or `$` if those are outside.

Then run, from the repo root:
```
node tests/lessons-check.mjs public/js/lessons/l2-quant-01.js
```
Fix everything it reports, and read the chapter once more as a candidate would: is any step missing, any term used before it is explained, any number unexplained?
