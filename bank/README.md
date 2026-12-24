# The written question bank

One file per 2027 reading: `bank/<reading id>.mjs` (ids in `public/js/data/readings.js`). Every question here is written once, by hand, and counts once.
`node build/bank.mjs` turns these files into `public/js/qbank/bank-l1.js`, `bank-l2.js`, `bank-l3.js` (loaded when the question bank opens) and
`bank-counts.js` (the honest count shown on the site), and `public/js/data/taught-in-bank.js` (which lesson section teaches each question). Never edit those four by hand.
`node tests/bank-check.mjs [reading id ...]` checks shape and works out every numeric option again from the `c` and `cw` functions.

```js
export default {
  // Level I: standalone questions
  qs: [
    { d: 2,                      // difficulty 1 easy, 2 medium, 3 hard
      s: 'Stem, ending in a colon or a question mark',
      a: '4.52%',                // the right option
      w: [ ['4.75%', 'formula', 'Why someone lands here and why it is wrong'],
           ['4.31%', 'sign', '...'] ],   // tag: 'input' | 'formula' | 'sign' | 'misread'
      e: 'Explanation: the full working or the reasoning, so a reader who missed it can now do it.',
      c: () => (1.05 ** 3 / 1.06 - 1) * 100,        // right answer worked from the inputs, unrounded
      at: 'forward-rates',       // lesson section that teaches it (this reading's), or 'r2-fi-01/riding-curve' for another reading's; optional
      cw: [ () => 4.75, () => 4.31 ] },             // each wrong number worked from the mistake it stands for (null if not a number)
  ],
  // Levels II and III: a case with exactly four questions
  sets: [
    { t: 'Short case title', d: 2, topic: 'l2-credit-cds',   // topic only when the reading is covered by several topic pages
      v: [ 'Paragraph.', { table: { head: ['Item', 'Value'], rows: [['Coupon', '5%']] } }, 'Paragraph.' ],
      q: [ /* four questions in the shape above */ ] },
  ],
  // Level III only: constructed response
  essays: [
    { t: 'Short case title', d: 3, v: [ ... ],
      cr: [ { p: 'The task, with its command word', pts: 4,
              m: 'Model answer as a strong candidate would write it, numbers shown.',
              g: [ [2, 'what earns these points'], [2, '...'] ],          // adds up to pts
              c: [ [() => 12.4, '12.4%'] ] } ] },                         // each number in the model answer: function, text as shown
  ],
};
```
All text is plain text (no HTML, no markdown). A question whose options are all numbers needs `c`; if the number is a rule and not a sum, give `nc: 'the rule'` instead.
