/* Level I Quantitative Methods: reading pages (readings not already taught by a hands-on topic). Written for this site. */
(function () {
  'use strict';
  const Rd = window.Reading;

  Rd({
    id: 'r1-quant-01',
    struggle: 'Choosing the right average: the arithmetic mean flatters a volatile investment, and annualising by simple multiplication is wrong.',
    flow: 'Start with one period’s return, chain periods together, then pick the average that answers your question, and finally put returns of different lengths on the same yearly footing.',
    ideas: [
      { h: 'A holding-period return counts the price change and the income',
        p: 'Return over one holding period = (ending price − starting price + income received) ÷ starting price. Income means dividends, coupons or rent paid during the period.',
        eg: 'You buy a cycle for ₹10,000, rent it out for ₹500, and sell it for ₹11,000. Your return is (11,000 − 10,000 + 500) ÷ 10,000 = 15%.',
        trap: 'Leaving out the income, or dividing by the ending price instead of the starting price.' },
      { h: 'Returns over several periods multiply, they don’t add',
        p: 'To link periods, multiply the growth factors: (1 + R₁) × (1 + R₂) × … − 1. Each period’s return is earned on the money you have at that point, not on what you started with.',
        eg: 'Rise 10% then rise 10% again: 1.10 × 1.10 − 1 = 21%, not 20%, because the second 10% is earned on 110.',
        trap: 'Adding period returns. Up 50% then down 50% does not get you back to where you started: 1.5 × 0.5 = 0.75, a 25% loss.' },
      { h: 'The arithmetic mean answers “a typical year”; the geometric mean answers “what did I actually earn”',
        p: 'Arithmetic mean = the simple average of period returns. Geometric mean = (product of growth factors)^(1/n) − 1, the steady rate that turns the start value into the end value. The geometric mean is never above the arithmetic mean, and the gap grows with volatility.',
        eg: 'A fund gains 50% one year and loses 50% the next. The arithmetic mean is 0%, but you lost money: the geometric mean is √(1.5 × 0.5) − 1 = −13.4% a year.',
        trap: 'Using the arithmetic mean to describe past compound growth. Use the geometric mean for that; the arithmetic mean is the better estimate of a single future year.' },
      { h: 'The harmonic mean is the average price when you invest a fixed sum each time',
        p: 'Harmonic mean = n ÷ (sum of 1 ÷ each value). When you put the same amount of money in at several prices, the average price you paid is the harmonic mean of those prices, and it is lower than their arithmetic mean.',
        eg: 'You put ₹6,000 into a fund each month at prices of 50, 40 and 60. You buy more units when the price is low, so your average cost is 3 ÷ (1/50 + 1/40 + 1/60) = 48.65, not 50.',
        trap: 'For any set of positive values that differ: harmonic mean < geometric mean < arithmetic mean.' },
      { h: 'Put returns of different lengths on a yearly basis by compounding',
        p: 'Annualised return = (1 + period return)^(periods per year) − 1. For a return over d days, raise to the power 365 ÷ d. A continuously compounded return is ln(1 + holding-period return); these add up across periods, which makes them handy for modelling.',
        eg: 'A savings scheme pays 1% a month. Over a year that is 1.01¹² − 1 = 12.68%, not 12%.',
        trap: 'Multiplying a short-period return by the number of periods. Annualising a short, lucky return can also give a figure no one could repeat.' }
    ],
    case: {
      title: 'Asha’s three years in a mutual fund',
      intro: '<p style="margin-top:0">Asha holds a mutual fund for three years. It returns <strong>+20%</strong>, then <strong>−10%</strong>, then <strong>+5%</strong>. Her friend says the fund “made 5% a year”. Work out what Asha actually earned. Give percentages to two decimals.</p>',
      steps: [
        { ask: 'Total return over the three years?', unit: ' %', ans: 13.40, tol: 0.02, dp: 2,
          wrong: [{ v: 15, msg: 'That adds the three returns. Multiply the growth factors instead: 1.20 × 0.90 × 1.05.' }],
          hint: 'Multiply the three growth factors and take away 1.', show: '1.20 × 0.90 × 1.05 − 1 = 0.1340' },
        { ask: 'Arithmetic mean return a year?', unit: ' %', ans: 5.00, tol: 0.02, dp: 2,
          hint: 'Add the three returns and divide by 3.', show: '(20 − 10 + 5) ÷ 3' },
        { ask: 'Geometric mean return a year?', unit: ' %', ans: 4.28, tol: 0.02, dp: 2,
          wrong: [{ v: 5, msg: 'That is the arithmetic mean. The geometric mean is the cube root of the total growth factor, minus 1.' }, { v: 4.47, tol: 0.02, msg: 'That divides the 13.40% total by 3. Take the cube root of 1.134 instead.' }],
          hint: 'Take the total growth factor, 1.134, to the power 1/3, then take away 1.', show: '1.134^(1/3) − 1 = 0.0428' },
        { ask: 'Asha’s friend later earns 2% in a 90-day deposit. What is that as an annualised return (365-day year)?', unit: ' %', ans: 8.36, tol: 0.02, dp: 2,
          wrong: [{ v: 8.11, tol: 0.02, msg: 'That multiplies 2% by 365/90. Compound instead: 1.02 to the power 365/90.' }, { v: 8, msg: 'That multiplies by 4. Compound for 365/90 periods instead.' }],
          hint: 'Raise 1.02 to the power 365 ÷ 90 and take away 1.', show: '1.02^(365/90) − 1 = 0.0836' }
      ],
      done: 'The fund grew at 4.28% a year, not 5%. The 5% arithmetic mean is pulled up by the volatile first two years.'
    },
    questions: [
      { stem: 'A share bought at 40 pays a dividend of 1.20 and is sold a year later at 43. The holding-period return is closest to:',
        options: [
          { text: '10.5%', correct: true },
          { text: '7.5%', tag: 'formula', why: 'This leaves out the 1.20 dividend. Income counts as part of the return.' },
          { text: '9.8%', tag: 'input', why: 'This divides by the selling price, 43. Divide by the price you paid, 40.' }
        ],
        explain: '(43 − 40 + 1.20) ÷ 40 = 4.20 ÷ 40 = 10.5%.' },
      { stem: 'An investment returns +25% in year 1 and −20% in year 2. Its geometric mean annual return is closest to:',
        options: [
          { text: '0.0%', correct: true },
          { text: '2.5%', tag: 'formula', why: 'That is the arithmetic mean, (25 − 20) ÷ 2. The geometric mean compounds the two years.' },
          { text: '5.0%', tag: 'formula', why: 'That adds the two returns. Over two years the investment is back where it started.' }
        ],
        explain: '1.25 × 0.80 = 1.00, so the square root is 1.00 and the geometric mean is 0%. The money ends where it began.' },
      { stem: 'For a series of annual returns that are not all equal, which statement is true?',
        options: [
          { text: 'The geometric mean is below the arithmetic mean.', correct: true },
          { text: 'The geometric mean is above the arithmetic mean.', tag: 'sign', why: 'Volatility pulls the geometric mean down, so it sits below the arithmetic mean.' },
          { text: 'The two means are equal if the returns average to zero.', tag: 'formula', why: 'Up 50% then down 50% averages 0% arithmetically, but the geometric mean is −13.4%.' }
        ],
        explain: 'The two are equal only when every return is the same. The more the returns vary, the wider the gap.' },
      { stem: 'An investor puts the same amount into a fund on three dates, at unit prices of 20, 25 and 50. The average price paid per unit is closest to:',
        options: [
          { text: '27.27', correct: true },
          { text: '31.67', tag: 'formula', why: 'That is the arithmetic mean of the prices. With equal sums invested, more units are bought at low prices, so use the harmonic mean.' },
          { text: '29.24', tag: 'formula', why: 'That is the geometric mean of the prices. The average cost with equal sums invested is the harmonic mean.' }
        ],
        explain: '3 ÷ (1/20 + 1/25 + 1/50) = 3 ÷ 0.11 = 27.27.' },
      { stem: 'A bond fund returns 3% in one quarter. If it earned that every quarter, its annualised return would be closest to:',
        options: [
          { text: '12.55%', correct: true },
          { text: '12.00%', tag: 'formula', why: 'This multiplies 3% by 4. Returns compound: 1.03 to the power 4, minus 1.' },
          { text: '3.00%', tag: 'misread', why: 'That is the quarterly return. The question asks for a yearly figure.' }
        ],
        explain: '1.03⁴ − 1 = 12.55%.' }
    ],
    cards: [
      ['Holding-period return: formula', '(Ending price − starting price + income) ÷ starting price.'],
      ['Up 50%, then down 50%: total return?', '1.5 × 0.5 − 1 = −25%. Returns multiply; they don’t add.'],
      ['Arithmetic vs geometric mean: which describes past compound growth?', 'The geometric mean. It is never above the arithmetic mean, and the gap grows with volatility.'],
      ['When is the harmonic mean the right average?', 'For the average cost per unit when the same sum is invested at several prices (rupee-cost averaging).'],
      ['Annualise a return earned over d days', '(1 + return)^(365/d) − 1. Compound; don’t multiply.'],
      ['Continuously compounded return from a holding-period return of 20%', 'ln(1.20) = 18.23%. Continuously compounded returns add across periods.']
    ]
  });
})();
