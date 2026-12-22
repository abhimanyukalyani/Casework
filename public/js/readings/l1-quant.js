/* Level I Quantitative Methods: reading pages (readings not already taught by a hands-on topic). Written for this site. */
(function () {
  'use strict';
  const Rd = window.Reading;

  Rd({
    id: 'r1-quant-01',
    walk: { intro: "A share is bought at ₹200, pays a ₹6 dividend and is sold a year later at ₹214. The next year it falls 10%.", steps: ["Price gain: 214 − 200 = 14.", "Add the income: 14 + 6 = 20.", "Divide by what you paid: 20 ÷ 200 = <b>10%</b> for year 1.", "Chain the two years: 1.10 × 0.90 = 0.99, a total of <b>−1%</b>.", "Arithmetic mean: (10 − 10) ÷ 2 = 0%. Geometric mean: √0.99 − 1 = <b>−0.50%</b> a year."], end: "The arithmetic mean says “break-even”; the geometric mean shows the small loss you actually made." },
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
  Rd({
    id: 'r1-quant-02',
    walk: { intro: "You put ₹100 into a fund. It rises 10% to ₹110. You add ₹100 more (₹210 invested), and it then falls 10% to ₹189.", steps: ["Time-weighted: chain the fund’s two returns, 1.10 × 0.90 − 1 = <b>−1%</b> over the two periods, whatever you added.", "Money-weighted: find r so that 100 + 100 ÷ (1 + r) = 189 ÷ (1 + r)².", "Solving gives r ≈ <b>−3.7%</b> a period.", "Real return check: a 6% nominal return with 4% inflation is 1.06 ÷ 1.04 − 1 = 1.92%."], end: "Your return is worse than the fund’s because more of your money was in during the fall." },
    struggle: 'Money-weighted and time-weighted returns can tell opposite stories about the same fund, and it is easy to use the wrong one.',
    flow: 'One set of prices can give several returns. Decide whose skill you are judging (the manager’s or the investor’s timing), then whether fees, taxes, inflation and borrowing are in or out.',
    ideas: [
      { h: 'The time-weighted return measures the manager',
        p: 'Split the period at every cash flow into or out of the fund, work out each sub-period’s return, and chain them: (1 + r₁)(1 + r₂)… − 1. Deposits and withdrawals don’t affect it, because the manager doesn’t choose them.',
        eg: 'A mutual fund’s published “1-year return” is time-weighted. It is the same for every investor, whenever they topped up.',
        trap: 'Fund managers are judged on the time-weighted return because they don’t control when clients add or take out money.' },
      { h: 'The money-weighted return measures what the investor actually earned',
        p: 'It is the internal rate of return of all the investor’s cash flows: the rate that makes the present value of money in equal the present value of money out (including the ending value). Big deposits just before a good or bad stretch move it a lot.',
        eg: 'You add most of your savings just before the market falls. The fund’s time-weighted return may be fine, but your money-weighted return is poor because more money was in for the bad part.',
        trap: 'The money-weighted return rewards or punishes timing, so it is the right measure only when the person being judged controls the cash flows.' },
      { h: 'Gross, net, pre-tax and after-tax returns',
        p: 'Gross return is before fees; net return is after fees. Pre-tax and after-tax differ by the tax on income and realised gains. Compare like with like: a net return on one fund against a gross return on another is unfair.',
        eg: 'A fund earns 10% before a 1.5% annual fee. Your net return is about 8.5%.',
        trap: 'Trading costs are usually taken off even in gross returns; management fees are what separate gross from net.' },
      { h: 'Real returns take out inflation',
        p: '(1 + nominal return) = (1 + real return) × (1 + inflation). So real return = (1 + nominal) ÷ (1 + inflation) − 1, which is close to nominal minus inflation when both are small.',
        eg: 'Your deposit pays 8% and prices rise 5%. Your spending power grows by 1.08 ÷ 1.05 − 1 = 2.86%, a little less than 3%.',
        trap: 'Subtracting inflation is only an approximation; the exam usually wants the exact ratio.' },
      { h: 'Leverage magnifies returns both ways',
        p: 'Leveraged return = (return on the whole position − interest on the borrowed money) ÷ your own money. If the position earns more than the borrowing rate, leverage lifts your return; if less, it cuts it.',
        eg: 'You put in 100 and borrow 50 at 6%, then earn 10% on 150. You make 15 − 3 = 12, a 12% return on your own 100.',
        trap: 'Dividing by the whole position instead of your own money hides the effect of the borrowing.' }
    ],
    case: {
      title: 'Ravi tops up just before a fall',
      intro: '<p style="margin-top:0">Ravi buys 100 units of a fund at ₹10 (₹1,000). A year later the price is ₹12 and he buys 100 more units (₹1,200). A year after that the price is ₹11 and he sells all 200 units for ₹2,200. No dividends. Give percentages to two decimals.</p>',
      steps: [
        { ask: 'Fund return in year 1?', unit: ' %', ans: 20, tol: 0.02, dp: 2, hint: 'Price went from 10 to 12.', show: '12 ÷ 10 − 1' },
        { ask: 'Fund return in year 2?', unit: ' %', ans: -8.33, tol: 0.02, dp: 2,
          wrong: [{ v: 8.33, tol: 0.02, msg: 'The price fell from 12 to 11, so the return is negative.' }],
          hint: 'Price went from 12 to 11.', show: '11 ÷ 12 − 1' },
        { ask: 'Annual time-weighted return over the two years?', unit: ' %', ans: 4.88, tol: 0.02, dp: 2,
          wrong: [{ v: 5.83, tol: 0.02, msg: 'That averages 20% and −8.33%. Chain them and take the square root for a yearly figure.' }, { v: 10, tol: 0.02, msg: 'That is the total over two years. Take the square root of 1.10 for the yearly rate.' }],
          hint: 'Multiply 1.20 by 0.9167, take the square root, then take away 1.', show: '√(1.20 × 0.9167) − 1 = √1.10 − 1' },
        { ask: 'Ravi’s money-weighted return a year? (He put in ₹2,200 in all and took out ₹2,200.)', unit: ' %', ans: 0, tol: 0.02, dp: 2,
          wrong: [{ v: 4.88, tol: 0.02, msg: 'That is the fund’s time-weighted return. Ravi’s own return depends on his cash flows: 1,000 in, then 1,200 in, then 2,200 out.' }],
          hint: 'Find r so that 1,000 + 1,200 ÷ (1 + r) = 2,200 ÷ (1 + r)². Try r = 0.', show: '1,000 + 1,200 = 2,200 at r = 0' }
      ],
      done: 'The fund earned 4.88% a year, but Ravi earned nothing: he put more money in just before the fall. The manager is judged on 4.88%; Ravi’s timing explains the gap.'
    },
    questions: [
      { stem: 'A pension fund wants to judge an external manager who has no say over when the fund adds or withdraws money. The best measure is the:',
        options: [
          { text: 'time-weighted return', correct: true },
          { text: 'money-weighted return', tag: 'formula', why: 'The money-weighted return is moved by the timing of cash flows the manager does not control.' },
          { text: 'arithmetic mean of the fund’s cash flows', tag: 'misread', why: 'Averaging cash flows does not measure performance at all.' }
        ],
        explain: 'The time-weighted return removes the effect of deposits and withdrawals, so it reflects only the manager’s decisions.' },
      { stem: 'A bond fund returns 6.0% in a year when inflation is 4.0%. The real return is closest to:',
        options: [
          { text: '1.92%', correct: true },
          { text: '2.00%', tag: 'formula', why: 'Subtracting is only an approximation. Use 1.06 ÷ 1.04 − 1.' },
          { text: '10.24%', tag: 'sign', why: 'This compounds inflation onto the return instead of taking it out.' }
        ],
        explain: '1.06 ÷ 1.04 − 1 = 1.92%.' },
      { stem: 'An investor puts in 200 of her own money and borrows 100 at 5% to hold a position of 300. The position returns 9%. Her return on her own money is closest to:',
        options: [
          { text: '11.0%', correct: true },
          { text: '9.0%', tag: 'formula', why: 'That is the return on the whole position. Divide the profit after interest by her own 200.' },
          { text: '13.5%', tag: 'formula', why: 'This forgets to take off the 5 of interest on the borrowed 100.' }
        ],
        explain: 'Profit = 0.09 × 300 − 0.05 × 100 = 27 − 5 = 22. Return on her own 200 = 11.0%.' },
      { stem: 'An investor adds a large sum to a fund just before a strong rally. Compared with the fund’s time-weighted return, his money-weighted return is most likely:',
        options: [
          { text: 'higher', correct: true },
          { text: 'lower', tag: 'sign', why: 'More money was invested during the good period, which lifts his money-weighted return.' },
          { text: 'the same', tag: 'formula', why: 'They are the same only when there are no cash flows during the period.' }
        ],
        explain: 'The money-weighted return gives more weight to periods when more money is invested. Here that was the rally.' }
    ],
    cards: [
      ['Time-weighted return: what it measures and how', 'The manager’s performance. Chain the returns of the sub-periods between cash flows; deposits and withdrawals don’t affect it.'],
      ['Money-weighted return: what it is', 'The IRR of the investor’s own cash flows. It reflects the timing of deposits and withdrawals.'],
      ['Real return, exact formula', '(1 + nominal) ÷ (1 + inflation) − 1.'],
      ['Leveraged return', '(Return on the whole position − interest on borrowing) ÷ own money.'],
      ['Gross vs net return', 'Gross is before management fees; net is after. Compare like with like.']
    ]
  });

  Rd({
    id: 'r1-quant-03',
    walk: { intro: "Over three years a fund beats its benchmark by +2%, 0% and −2%.", steps: ["Average active return: (2 + 0 − 2) ÷ 3 = 0%.", "Deviations from 0: 2, 0, −2; squared: 4, 0, 4; sum 8.", "Sample variance: 8 ÷ (3 − 1) = 4.", "Tracking error: √4 = <b>2%</b>."], end: "On average the fund matched its benchmark, but it strayed from it by about 2% a year." },
    struggle: 'A return means little on its own. The hard part is picking a fair yardstick and measuring how far the portfolio strayed from it.',
    flow: 'Pick a benchmark that matches what the manager was asked to do, compare returns to get the active return, then measure how much that active return wobbles.',
    ideas: [
      { h: 'A return only means something next to a benchmark',
        p: 'A benchmark is the return you could have had from a fair alternative that matches the portfolio’s style and risk. Beating a cash rate with an equity fund proves little; beating the equity index it was meant to beat does.',
        eg: 'Saying your son scored 70 in maths tells you little. Saying the class average was 55 tells you a lot.',
        trap: 'A benchmark that doesn’t match the portfolio’s risk (for example, a large-company index for a small-company fund) makes performance look better or worse than it was.' },
      { h: 'A good benchmark is set in advance and could be bought',
        p: 'It should be specified before the period starts, match the manager’s style, be measurable often, be clear about what is in it, be investable (you could hold it instead), and be accepted by the manager as fair.',
        eg: 'A school sets the pass mark before the exam, not after seeing the results.',
        trap: 'Peer-group averages fail several of these tests: you can’t buy “the median manager”, and you don’t know the list in advance.' },
      { h: 'Active return is the gap; tracking error is how much the gap moves',
        p: 'Active return = portfolio return − benchmark return. Tracking error = the standard deviation of active returns over time. A small tracking error means the portfolio hugs its benchmark.',
        eg: 'A train that is always exactly 5 minutes late has a fixed gap (active return) but no variability (tracking error); one that is sometimes early and sometimes 20 minutes late has a big tracking error.',
        trap: 'Tracking error is a standard deviation of the differences, not the difference between the two standard deviations.' },
      { h: 'Compare risk-adjusted, not just raw',
        p: 'Higher return can come from taking more risk. Measures such as the Sharpe ratio (excess return over cash per unit of total risk) let you compare portfolios with different risk on one scale.',
        eg: 'Driving faster gets you there sooner, but not if you double the chance of a crash. Speed per unit of risk is the fairer comparison.',
        trap: 'The Sharpe ratio uses total risk (standard deviation), not beta.' }
    ],
    case: {
      title: 'Four years against the index',
      intro: '<p style="margin-top:0">A fund and its benchmark earned these returns over four years (in %): fund <strong>12, 5, −3, 9</strong>; benchmark <strong>10, 6, −5, 8</strong>. Give answers to two decimals.</p>',
      steps: [
        { ask: 'Active return in year 3?', unit: ' %', ans: 2, tol: 0.02, dp: 2,
          wrong: [{ v: -2, msg: 'Active return is the fund minus the benchmark: −3 − (−5).' }, { v: -8, msg: 'Subtract the benchmark: −3 − (−5) = +2.' }],
          hint: 'Fund minus benchmark, careful with the two minus signs.', show: '−3 − (−5)' },
        { ask: 'Average active return over the four years?', unit: ' %', ans: 1, tol: 0.02, dp: 2,
          hint: 'The active returns are 2, −1, 2 and 1.', show: '(2 − 1 + 2 + 1) ÷ 4' },
        { ask: 'Tracking error (sample standard deviation of active returns)?', unit: ' %', ans: 1.41, tol: 0.02, dp: 2,
          wrong: [{ v: 1.22, tol: 0.02, msg: 'That divides by 4. A sample standard deviation divides the squared deviations by n − 1 = 3.' }],
          hint: 'Deviations from the mean of 1 are 1, −2, 1 and 0. Square, add, divide by 3, take the square root.', show: '√((1 + 4 + 1 + 0) ÷ 3) = √2' }
      ],
      done: 'The fund beat its benchmark by 1% a year on average, with a tracking error of 1.41%: active, but not far from the index.'
    },
    questions: [
      { stem: 'A fund returns 7% while its benchmark returns 9%. The fund’s active return is:',
        options: [
          { text: '−2%', correct: true },
          { text: '+2%', tag: 'sign', why: 'Active return is the fund minus the benchmark: 7 − 9.' },
          { text: '−22%', tag: 'formula', why: 'This divides the gap by the benchmark. Active return is a simple difference.' }
        ],
        explain: '7% − 9% = −2%: the fund lagged its benchmark.' },
      { stem: 'Tracking error is best described as the:',
        options: [
          { text: 'standard deviation of the differences between portfolio and benchmark returns', correct: true },
          { text: 'difference between the portfolio’s and the benchmark’s standard deviations', tag: 'formula', why: 'Two series can have the same standard deviation and still move apart. Tracking error is the variability of the gap.' },
          { text: 'average difference between portfolio and benchmark returns', tag: 'formula', why: 'That is the average active return, not its variability.' }
        ],
        explain: 'Tracking error measures how much the active return varies over time.' },
      { stem: 'Which is the weakest benchmark for a fund that buys small Indian companies?',
        options: [
          { text: 'The median return of a group of peer small-company funds', correct: true },
          { text: 'A published small-company index', tag: 'misread', why: 'A published index that matches the style is a sound benchmark: it is known in advance and could be bought.' },
          { text: 'A custom index of small companies agreed with the manager in advance', tag: 'misread', why: 'Agreed in advance, matched to the style and investable, so it is a good benchmark.' }
        ],
        explain: 'A peer median can’t be bought, and its members aren’t known in advance, so it fails the tests of a good benchmark.' },
      { stem: 'Fund A returns 11% with a standard deviation of 20%. Fund B returns 8% with a standard deviation of 10%. Cash yields 3%. Which has the higher Sharpe ratio?',
        options: [
          { text: 'Fund B', correct: true },
          { text: 'Fund A', tag: 'formula', why: 'Fund A has the higher return but also twice the risk: (11 − 3) ÷ 20 = 0.40.' },
          { text: 'They are equal', tag: 'input', why: 'A is 0.40 and B is 0.50.' }
        ],
        explain: 'A: (11 − 3) ÷ 20 = 0.40. B: (8 − 3) ÷ 10 = 0.50. B earns more excess return per unit of risk.' }
    ],
    cards: [
      ['Active return', 'Portfolio return − benchmark return.'],
      ['Tracking error', 'The standard deviation of active returns over time.'],
      ['Tests of a good benchmark', 'Set in advance, matches the style, measurable, clear contents, investable, accepted by the manager as fair.'],
      ['Why peer-group medians are weak benchmarks', 'You can’t invest in them and their members aren’t known in advance.'],
      ['Sharpe ratio', '(Portfolio return − risk-free rate) ÷ standard deviation of the portfolio.']
    ]
  });

  Rd({
    id: 'r1-quant-05',
    walk: { intro: "Three yearly returns: 4%, 8% and 12%.", steps: ["Mean: (4 + 8 + 12) ÷ 3 = 8%.", "Deviations: −4, 0, 4; squared and added: 16 + 0 + 16 = 32.", "Sample variance: 32 ÷ (3 − 1) = 16; standard deviation √16 = <b>4%</b>.", "Coefficient of variation: 4 ÷ 8 = <b>0.5</b> units of risk per unit of return."] },
    struggle: 'Variance, skew and kurtosis are easy to define and hard to read: what does a negative skew actually mean for an investor?',
    flow: 'Describe a set of returns in four steps: where the centre is, how spread out it is, whether it leans one way, and how fat its tails are.',
    ideas: [
      { h: 'The centre: mean, median and mode',
        p: 'The mean is the average; the median is the middle value once sorted; the mode is the most common value. One extreme return moves the mean but barely moves the median.',
        eg: 'Nine friends earn ₹40,000 a month and one earns ₹10 lakh. The mean salary is ₹1.36 lakh; the median, ₹40,000, describes the group much better.',
        trap: 'With outliers, the median can be a better “typical” value than the mean.' },
      { h: 'The spread: variance, standard deviation and the coefficient of variation',
        p: 'Sample variance = sum of squared deviations from the mean ÷ (n − 1). Standard deviation is its square root, in the same units as the returns. The coefficient of variation = standard deviation ÷ mean, the risk per unit of return.',
        eg: 'Two buses both average 30 minutes. One is always 28–32; the other ranges from 10 to 50. Same mean, very different standard deviation.',
        trap: 'For a sample, divide by n − 1, not n.' },
      { h: 'Downside risk: target semideviation',
        p: 'Investors mostly fear returns below a target. Target semideviation uses only the returns below the target: square their shortfalls, add them, divide by n − 1, take the square root.',
        eg: 'A farmer cares about seasons when rain falls short of what the crop needs, not about extra-wet seasons.',
        trap: 'Returns above the target count as zero, but they still count in n.' },
      { h: 'Skew: which side the long tail is on',
        p: 'Positive skew means many small losses and a few big gains (a long right tail): mean > median > mode. Negative skew means many small gains and a few big losses (a long left tail): mean < median < mode. Investors generally prefer positive skew.',
        eg: 'A lottery ticket is positively skewed: you usually lose a little, rarely win big. Selling insurance is negatively skewed: small steady income, occasional large claim.',
        trap: 'In a negatively skewed distribution the mean is pulled toward the long left tail, so it is the lowest of the three.' },
      { h: 'Kurtosis: fat tails',
        p: 'Kurtosis measures how much of the distribution sits in the tails. A normal distribution has kurtosis of 3; excess kurtosis = kurtosis − 3. Fat tails (positive excess kurtosis, “leptokurtic”) mean extreme returns happen more often than a normal distribution predicts.',
        eg: 'Market crashes like 1987 or 2020 should be near-impossible under a normal curve, yet they happen every decade or two. That is fat tails.',
        trap: 'Leptokurtic = fat tails = positive excess kurtosis. Using a normal distribution then understates the risk of extreme losses.' }
    ],
    case: {
      title: 'Five years of a small-company fund',
      intro: '<p style="margin-top:0">A fund returned (in %) <strong>10, −5, 15, 0, 5</strong> over five years. Treat this as a sample. Give answers to two decimals.</p>',
      steps: [
        { ask: 'Mean return?', unit: ' %', ans: 5, tol: 0.02, dp: 2, hint: 'Add the five returns and divide by 5.', show: '25 ÷ 5' },
        { ask: 'Sample standard deviation?', unit: ' %', ans: 7.91, tol: 0.02, dp: 2,
          wrong: [{ v: 7.07, tol: 0.02, msg: 'That divides by 5. For a sample, divide the squared deviations by n − 1 = 4.' }, { v: 62.5, tol: 0.1, msg: 'That is the variance. Take its square root.' }],
          hint: 'Deviations from 5 are 5, −10, 10, −5, 0. Square and add (250), divide by 4, take the square root.', show: '√(250 ÷ 4) = √62.5' },
        { ask: 'Coefficient of variation?', ans: 1.58, tol: 0.01, dp: 2,
          wrong: [{ v: 0.63, tol: 0.01, msg: 'That is the mean divided by the standard deviation. Turn it round: standard deviation ÷ mean.' }],
          hint: 'Standard deviation divided by the mean.', show: '7.91 ÷ 5' },
        { ask: 'Target semideviation with a target of 0%?', unit: ' %', ans: 2.5, tol: 0.02, dp: 2,
          wrong: [{ v: 5, tol: 0.02, msg: 'That divides by 1. Only one return (−5) is below 0, but divide by n − 1 = 4.' }, { v: 2.24, tol: 0.02, msg: 'That divides by 5. Use n − 1 = 4.' }],
          hint: 'Only −5 is below the target. Square the shortfall (25), divide by n − 1 = 4, take the square root.', show: '√(25 ÷ 4)' }
      ],
      done: 'The fund’s risk is 1.58 units of standard deviation per unit of return, but its downside risk below zero is only 2.5%, because just one year lost money.'
    },
    questions: [
      { stem: 'A return distribution has a mean below its median. It is most likely:',
        options: [
          { text: 'negatively skewed', correct: true },
          { text: 'positively skewed', tag: 'sign', why: 'With positive skew the long right tail pulls the mean above the median.' },
          { text: 'symmetrical', tag: 'formula', why: 'In a symmetrical distribution the mean and median are equal.' }
        ],
        explain: 'A long left tail of large losses drags the mean below the median.' },
      { stem: 'A distribution with excess kurtosis of +1.5 compared with a normal distribution has:',
        options: [
          { text: 'more frequent extreme returns', correct: true },
          { text: 'fewer extreme returns', tag: 'sign', why: 'Positive excess kurtosis means fatter tails, so more extreme returns.' },
          { text: 'a higher mean return', tag: 'formula', why: 'Kurtosis says nothing about the mean; it is about the tails.' }
        ],
        explain: 'Positive excess kurtosis (leptokurtic) means fatter tails than the normal distribution.' },
      { stem: 'Fund X has a mean return of 8% and a standard deviation of 12%. Fund Y has a mean of 5% and a standard deviation of 6%. Which has more risk per unit of return?',
        options: [
          { text: 'Fund X', correct: true },
          { text: 'Fund Y', tag: 'formula', why: 'Y’s coefficient of variation is 6 ÷ 5 = 1.2, below X’s 1.5.' },
          { text: 'They are the same', tag: 'input', why: 'X is 12 ÷ 8 = 1.5 and Y is 6 ÷ 5 = 1.2.' }
        ],
        explain: 'Coefficient of variation: X = 1.5, Y = 1.2. X carries more risk per unit of return.' },
      { stem: 'For a sample of 6 annual returns, the sum of squared deviations from the mean is 300. The sample standard deviation is closest to:',
        options: [
          { text: '7.75%', correct: true },
          { text: '7.07%', tag: 'formula', why: 'That divides by 6. For a sample divide by n − 1 = 5.' },
          { text: '60.0%', tag: 'formula', why: 'That is the sample variance. Take the square root.' }
        ],
        explain: '√(300 ÷ 5) = √60 = 7.75%.' }
    ],
    cards: [
      ['Sample variance', 'Sum of squared deviations from the mean ÷ (n − 1).'],
      ['Coefficient of variation', 'Standard deviation ÷ mean: risk per unit of return.'],
      ['Positive skew: order of mean, median, mode', 'Mean > median > mode. Long right tail: many small losses, a few big gains.'],
      ['Negative skew: order of mean, median, mode', 'Mean < median < mode. Long left tail: many small gains, a few big losses.'],
      ['Leptokurtic', 'Fat tails: excess kurtosis above 0, so extreme returns are more frequent than under a normal distribution.'],
      ['Target semideviation', 'Like standard deviation, but using only returns below the target (divide by n − 1).']
    ]
  });

  Rd({
    id: 'r1-quant-06',
    walk: { intro: "Returns are normal with a mean of 10% and a standard deviation of 20%. How likely is a year below −10%? Below −30%?", steps: ["z for −10%: (−10 − 10) ÷ 20 = −1. About 16% of outcomes lie below one standard deviation under the mean.", "z for −30%: (−30 − 10) ÷ 20 = −2. About 2.3% lie below two standard deviations.", "So roughly one year in six loses more than 10%, and about one in 44 loses more than 30%."] },
    struggle: 'Turning a mean and a standard deviation into a probability, and knowing when a normal curve is the wrong tool.',
    flow: 'Learn the shape of the normal curve, use z-scores to read probabilities from it, apply that to the risk of falling short, then see why prices are modelled as lognormal.',
    ideas: [
      { h: 'The normal curve and its rules of thumb',
        p: 'A normal distribution is fully described by its mean and standard deviation. About 68% of outcomes lie within 1 standard deviation of the mean, about 95% within 1.96, and about 99% within 2.58.',
        eg: 'Adult heights cluster around an average with few very tall or very short people: close to a normal curve.',
        trap: 'The 95% interval is ±1.96 standard deviations, not ±2 (though ±2 is about 95.4%).' },
      { h: 'A z-score turns any normal into the standard normal',
        p: 'z = (value − mean) ÷ standard deviation: how many standard deviations a value is from the mean. Look up z in the standard normal table to get the probability of a lower value.',
        eg: 'A student scores 85 when the class averages 70 with a standard deviation of 10. Her z-score is 1.5: she beat about 93% of the class.',
        trap: 'The table gives the area to the left of z. For “more than”, take 1 minus it.' },
      { h: 'Roy’s safety-first ratio picks the portfolio least likely to fall short',
        p: 'SFRatio = (expected return − minimum acceptable return) ÷ standard deviation. With normal returns, the portfolio with the highest ratio has the lowest chance of returning less than the minimum.',
        eg: 'You need a 2% return to keep up with fees. Portfolio A expects 8% with a 10% standard deviation (ratio 0.6); B expects 10% with 16% (ratio 0.5). A is less likely to miss 2%.',
        trap: 'The highest expected return is not always the safest choice.' },
      { h: 'Prices are lognormal, so they can’t fall below zero',
        p: 'If continuously compounded returns are normally distributed, the price itself follows a lognormal distribution: it is skewed to the right and bounded at zero. That fits share prices better than a normal curve, which would allow negative prices.',
        eg: 'A share can at most fall to zero but can rise many times over, so its future price has a long right tail.',
        trap: 'Returns are modelled as normal; prices as lognormal.' },
      { h: 'Other distributions you meet: t, chi-square and F',
        p: 'The t-distribution looks like a normal curve with fatter tails and is used when the standard deviation is estimated from a small sample; as the sample grows it approaches the normal. Chi-square and F distributions are used to test variances and are skewed to the right.',
        eg: 'With only five years of data, you are less sure of a fund’s true risk, so the t-distribution widens the interval to allow for it.',
        trap: 'Fewer degrees of freedom means fatter tails and wider confidence intervals.' }
    ],
    case: {
      title: 'How bad could a year get?',
      intro: '<p style="margin-top:0">A balanced fund’s annual returns are roughly normal with a mean of <strong>6%</strong> and a standard deviation of <strong>8%</strong>. A client asks how likely a year worse than −10% is, and whether a second fund suits her better.</p>',
      steps: [
        { ask: 'z-score of a −10% return?', ans: -2, tol: 0.01, dp: 2,
          wrong: [{ v: 2, tol: 0.01, msg: 'A return below the mean gives a negative z-score: (−10 − 6) ÷ 8.' }, { v: -0.5, tol: 0.01, msg: 'Subtract the mean before dividing: (−10 − 6) ÷ 8.' }],
          hint: '(value − mean) ÷ standard deviation.', show: '(−10 − 6) ÷ 8' },
        { ask: 'Probability of a return below −10%, in percent? (The area to the left of z = −2 is 0.0228.)', unit: ' %', ans: 2.28, tol: 0.02, dp: 2,
          wrong: [{ v: 97.72, tol: 0.02, msg: 'That is the chance of doing better than −10%. The question asks for worse.' }],
          hint: 'Read the area to the left of −2.', show: '0.0228 = 2.28%' },
        { ask: 'Her minimum acceptable return is 2%. The fund’s safety-first ratio?', ans: 0.5, tol: 0.01, dp: 2,
          hint: '(expected return − minimum) ÷ standard deviation.', show: '(6 − 2) ÷ 8' },
        { ask: 'A second fund expects 4% with a 3% standard deviation. Its safety-first ratio?', ans: 0.67, tol: 0.01, dp: 2,
          hint: '(4 − 2) ÷ 3.', show: '(4 − 2) ÷ 3' }
      ],
      done: 'The second fund has the higher safety-first ratio (0.67 vs 0.50), so it is less likely to return under her 2% minimum, even though its expected return is lower.'
    },
    questions: [
      { stem: 'Returns are normal with a mean of 10% and a standard deviation of 15%. About 95% of returns fall between:',
        options: [
          { text: '−19.4% and 39.4%', correct: true },
          { text: '−5% and 25%', tag: 'formula', why: 'That is ±1 standard deviation, about 68% of outcomes.' },
          { text: '−28.7% and 48.7%', tag: 'formula', why: 'That is ±2.58 standard deviations, about 99% of outcomes.' }
        ],
        explain: '10 ± 1.96 × 15 = 10 ± 29.4, so −19.4% to 39.4%.' },
      { stem: 'Using Roy’s safety-first criterion with a threshold of 3%, which portfolio is best? A: mean 9%, SD 12%. B: mean 7%, SD 6%. C: mean 12%, SD 20%.',
        options: [
          { text: 'B', correct: true },
          { text: 'C', tag: 'formula', why: 'C has the highest mean, but (12 − 3) ÷ 20 = 0.45 is the lowest ratio.' },
          { text: 'A', tag: 'input', why: 'A’s ratio is (9 − 3) ÷ 12 = 0.50, below B’s 0.67.' }
        ],
        explain: 'Ratios: A 0.50, B (7 − 3) ÷ 6 = 0.67, C 0.45. Choose the highest: B.' },
      { stem: 'Why is the lognormal distribution used for asset prices?',
        options: [
          { text: 'It is bounded below by zero and skewed to the right', correct: true },
          { text: 'It is symmetrical around the mean price', tag: 'formula', why: 'The lognormal is skewed to the right, not symmetrical.' },
          { text: 'It allows prices to be negative', tag: 'sign', why: 'It is the normal distribution that would allow negative prices; the lognormal does not.' }
        ],
        explain: 'Prices can’t go below zero but can rise a lot, which the lognormal captures.' },
      { stem: 'Compared with the standard normal distribution, a t-distribution with few degrees of freedom has:',
        options: [
          { text: 'fatter tails', correct: true },
          { text: 'thinner tails', tag: 'sign', why: 'The t-distribution allows for extra uncertainty, so its tails are fatter.' },
          { text: 'a different mean', tag: 'formula', why: 'Both are centred on zero; they differ in the tails.' }
        ],
        explain: 'Fewer degrees of freedom means fatter tails; as the sample grows the t approaches the normal.' }
    ],
    cards: [
      ['Normal distribution: share within ±1, ±1.96 and ±2.58 SD', 'About 68%, 95% and 99%.'],
      ['z-score', '(value − mean) ÷ standard deviation.'],
      ['Roy’s safety-first ratio', '(Expected return − minimum acceptable return) ÷ standard deviation. Pick the highest.'],
      ['Why prices are lognormal', 'If continuously compounded returns are normal, prices are lognormal: never below zero and skewed right.'],
      ['t-distribution vs normal', 'Fatter tails; used when the standard deviation is estimated from a small sample. Approaches the normal as degrees of freedom rise.']
    ]
  });

  Rd({
    id: 'r1-quant-09',
    walk: { intro: "Will ₹10 lakh grow to ₹20 lakh in 10 years? A Monte Carlo run, step by step.", steps: ["Pick the driver: yearly return. Give it a distribution, say mean 8%, standard deviation 15%.", "Draw 10 random yearly returns and grow ₹10 lakh through them; note the ending value.", "Repeat 10,000 times.", "Count the paths that end above ₹20 lakh, say 4,600 of them: about a 46% chance.", "Re-run with a lower mean or bootstrapped history to see how sensitive the answer is."] },
    struggle: 'Simulation sounds like a black box. The steps are simple; the hard part is knowing what each method assumes.',
    flow: 'When a formula can’t give the answer, generate many possible futures, value the position in each, and read the answer off the spread of results. The methods differ only in where the possible futures come from.',
    ideas: [
      { h: 'Monte Carlo simulation: invent many futures from a model',
        p: 'Choose the variables that drive the answer, give each a probability distribution, draw random values thousands of times, work out the result for each draw, and study the spread of results: its average, its worst 5%, and so on.',
        eg: 'To see if your savings last through retirement, simulate 10,000 possible paths of market returns and count how often the money runs out.',
        trap: 'The output is only as good as the distributions you feed in. Assume normal returns and you will understate crashes.' },
      { h: 'Historical simulation and bootstrapping: draw from the past',
        p: 'Historical simulation replays actual past changes on today’s position. Bootstrapping draws past returns at random, with replacement, to build many new paths. Neither needs you to assume a distribution, but both assume the past is a fair guide.',
        eg: 'Shuffling last ten years of monthly returns into thousands of new ten-year sequences is bootstrapping.',
        trap: 'If something has never happened in your data, historical methods can’t produce it.' },
      { h: 'Use simulation when the formula runs out',
        p: 'Simulation suits problems with many moving parts or path dependence: options whose payoff depends on the average price, a pension fund’s chance of running short, or a portfolio’s risk under stress.',
        eg: 'Working out the chance a cricket team qualifies for the knockouts, given many matches still to play, is easier to simulate than to solve with a formula.',
        trap: 'Simulation gives estimates, not exact answers; more draws make them more precise but cost time.' },
      { h: 'Simulation shows risk, not just the average',
        p: 'The value of simulating is the whole distribution of outcomes: the range, the tail losses and the probability of hitting a target. Reporting only the average wastes it.',
        eg: 'A weather forecast that says “30% chance of rain” is more useful than “average rainfall 2 mm”.',
        trap: 'A simulation is sensitive to its inputs; test how the answer changes when they change.' }
    ],
    case: {
      title: 'Will Meera’s retirement money last?',
      intro: '<p>Meera, 60, has ₹1.2 crore and plans to withdraw ₹8 lakh a year, rising with inflation. Her adviser runs 10,000 Monte Carlo paths of 30 years, drawing yearly returns from a normal distribution with a 7% mean and 11% standard deviation. In 8,400 paths the money lasts 30 years. A second run bootstraps from 25 years of actual returns and gives 7,900.</p>',
      qa: [
        { q: 'What does the first run say about Meera’s plan?', a: '<p>About an <strong>84%</strong> chance the money lasts 30 years (8,400 of 10,000 paths), so roughly a one-in-six chance it runs out.</p>' },
        { q: 'Why might the bootstrapped run be lower?', a: '<p>Actual returns include crashes and losing streaks that a normal distribution makes rare (fat tails, and bad years that cluster). Drawing from real history brings those in, so more paths fail.</p>' },
        { q: 'What can the bootstrapped run never show her?', a: '<p>A shock worse than anything in the 25 years of data. Bootstrapping can only reuse what already happened.</p>' },
        { q: 'Name two inputs worth stress-testing.', a: '<p>The return assumptions (a lower mean or higher volatility) and the withdrawal amount or inflation rate. Small changes to either can move the success rate a lot.</p>' }
      ]
    },
    questions: [
      { stem: 'Which method draws past returns at random, with replacement, to build new paths?',
        options: [
          { text: 'Bootstrapping', correct: true },
          { text: 'Monte Carlo simulation from a normal distribution', tag: 'formula', why: 'That draws from an assumed distribution, not from past data.' },
          { text: 'Historical simulation in its original order', tag: 'formula', why: 'Replaying history in order does not resample with replacement.' }
        ],
        explain: 'Bootstrapping resamples the actual data, so it needs no assumed distribution.' },
      { stem: 'A main limitation of Monte Carlo simulation is that:',
        options: [
          { text: 'its results depend on the assumed distributions of the inputs', correct: true },
          { text: 'it can only value instruments with a closed-form formula', tag: 'sign', why: 'It is used precisely when no simple formula exists.' },
          { text: 'it gives only a single answer, not a range', tag: 'formula', why: 'It gives a whole distribution of outcomes.' }
        ],
        explain: 'Wrong input distributions give a wrong picture, however many draws you run.' },
      { stem: 'A risk manager wants to estimate losses in a scenario never seen in the firm’s data. Which approach is least suitable?',
        options: [
          { text: 'Historical simulation', correct: true },
          { text: 'Monte Carlo simulation with stressed inputs', tag: 'misread', why: 'Monte Carlo can use any input distribution, including stressed ones.' },
          { text: 'A hypothetical stress scenario', tag: 'misread', why: 'A hypothetical scenario is built for exactly this purpose.' }
        ],
        explain: 'Historical methods can only replay what has happened.' },
      { stem: 'Increasing the number of Monte Carlo trials mainly:',
        options: [
          { text: 'makes the estimates more precise', correct: true },
          { text: 'removes the model’s assumption errors', tag: 'formula', why: 'More trials don’t fix wrong assumptions; they only reduce random sampling noise.' },
          { text: 'raises the expected result', tag: 'sign', why: 'The number of trials doesn’t change the expected result, only how precisely it is estimated.' }
        ],
        explain: 'Sampling error shrinks as trials rise, roughly with the square root of their number.' }
    ],
    cards: [
      ['Monte Carlo simulation: the steps', 'Pick the drivers, give each a distribution, draw thousands of times, value each outcome, study the distribution of results.'],
      ['Bootstrapping', 'Building new paths by drawing past returns at random with replacement.'],
      ['Historical simulation: main weakness', 'It can only show what happened in the data; unseen shocks can’t appear.'],
      ['When to use simulation', 'When many variables interact or the payoff depends on the path, so no simple formula exists.'],
      ['More trials do what?', 'Make estimates more precise; they don’t fix wrong assumptions.']
    ]
  });

  Rd({
    id: 'r1-quant-10',
    walk: { intro: "Monthly data: mean X = 4, mean Y = 10, sum of cross-products = 30, sum of squared X deviations = 20.", steps: ["Slope: 30 ÷ 20 = <b>1.5</b>.", "Intercept: 10 − 1.5 × 4 = <b>4</b>.", "The line: Y = 4 + 1.5X.", "Predict at X = 6: 4 + 1.5 × 6 = <b>13</b>."] },
    struggle: 'Reading a regression output: which number is the slope, what R² really says, and when a slope is significant.',
    flow: 'Fit the line by least squares, use it to predict, judge how well it fits with R² and the standard error, and test whether the slope is really there.',
    ideas: [
      { h: 'The line of best fit: slope and intercept',
        p: 'Simple regression fits Y = b₀ + b₁X. The slope b₁ = covariance of X and Y ÷ variance of X: how much Y changes for one unit of X. The intercept b₀ = mean of Y − b₁ × mean of X. Least squares picks the line that makes the sum of squared errors smallest.',
        eg: 'Regress a stock’s monthly return on the market’s. A slope of 1.2 means the stock tends to move 1.2% for every 1% move in the market: its beta.',
        trap: 'The slope uses the variance of X, the independent variable, not of Y.' },
      { h: 'Predict by plugging into the line',
        p: 'Predicted Y = b₀ + b₁ × the X you expect. A prediction far outside the X values in your data is risky, and every prediction carries an error band.',
        eg: 'If ice-cream sales = 20 + 3 × temperature, a 30-degree day predicts 110 sales.',
        trap: 'Forecasting with an X far outside the sample range assumes the line still holds there.' },
      { h: 'How well it fits: R² and the standard error of estimate',
        p: 'Total variation in Y (SST) splits into the part the line explains (SSR) and the part it doesn’t (SSE). R² = SSR ÷ SST, the share explained. The standard error of estimate = √(SSE ÷ (n − 2)) is the typical size of the errors.',
        eg: 'If study hours explain 53% of the spread in exam marks, R² is 0.53; the rest comes from things the model leaves out.',
        trap: 'A high R² shows association, not that X causes Y.' },
      { h: 'Is the slope real? The t-test and F-test',
        p: 't = estimated slope ÷ its standard error, with n − 2 degrees of freedom. If |t| is above the critical value, reject “slope = 0”. With one X, the F-statistic = MSR ÷ MSE equals t².',
        eg: 'A slope of 0.8 with a standard error of 0.26 gives t ≈ 3: unlikely to be zero by chance.',
        trap: 'Degrees of freedom are n − 2 in simple regression: one each for the intercept and the slope.' },
      { h: 'The assumptions behind it',
        p: 'The relationship is linear, the errors have constant variance (homoskedasticity), are independent of each other, and are roughly normal. When these fail, the estimates or their standard errors can mislead.',
        eg: 'If errors get bigger for bigger companies, the constant-variance assumption fails.',
        trap: 'Patterns in a plot of the residuals are the usual sign that an assumption is broken.' }
    ],
    case: {
      title: 'Does advertising drive a retailer’s sales?',
      intro: '<p style="margin-top:0">An analyst regresses monthly sales growth (Y, %) on advertising growth (X, %) for 10 months. Means: X = 2, Y = 3. Sum of (X − mean)(Y − mean) = 40; sum of (X − mean)² = 50. Total sum of squares of Y = 60, and the sum of squared errors = 28. Give answers to two decimals.</p>',
      steps: [
        { ask: 'Slope b₁?', ans: 0.8, tol: 0.005, dp: 2, wrong: [{ v: 1.25, tol: 0.005, msg: 'That divides the wrong way. Slope = co-movement ÷ variation in X: 40 ÷ 50.' }],
          hint: 'Sum of cross-products ÷ sum of squared X deviations.', show: '40 ÷ 50' },
        { ask: 'Intercept b₀?', ans: 1.4, tol: 0.005, dp: 2, wrong: [{ v: 2.2, tol: 0.005, msg: 'b₀ = mean of Y − slope × mean of X: 3 − 0.8 × 2.' }],
          hint: 'Mean of Y minus slope times mean of X.', show: '3 − 0.8 × 2' },
        { ask: 'Predicted sales growth when advertising grows 5%?', unit: ' %', ans: 5.4, tol: 0.005, dp: 2, hint: 'b₀ + b₁ × 5.', show: '1.4 + 0.8 × 5' },
        { ask: 'R²?', ans: 0.53, tol: 0.005, dp: 2, wrong: [{ v: 0.47, tol: 0.005, msg: 'That is SSE ÷ SST, the unexplained share. R² = 1 − 28 ÷ 60.' }],
          hint: '(SST − SSE) ÷ SST.', show: '(60 − 28) ÷ 60' },
        { ask: 'Standard error of estimate?', ans: 1.87, tol: 0.005, dp: 2, wrong: [{ v: 1.67, tol: 0.005, msg: 'That divides by n = 10. Use n − 2 = 8.' }],
          hint: '√(SSE ÷ (n − 2)).', show: '√(28 ÷ 8)' }
      ],
      done: 'Each extra 1% of advertising growth goes with 0.8% more sales growth, and the line explains about 53% of the variation. With a slope standard error of 0.26, t is about 3.0, so the slope is significant at 5% with 8 degrees of freedom.'
    },
    questions: [
      { stem: 'The covariance between a stock’s returns and the market’s is 0.0012 and the variance of the market’s returns is 0.0008. Regressing the stock on the market, the slope is closest to:',
        options: [
          { text: '1.50', correct: true },
          { text: '0.67', tag: 'formula', why: 'This divides the variance by the covariance. Slope = covariance ÷ variance of X.' },
          { text: '0.0004', tag: 'formula', why: 'This subtracts instead of dividing.' }
        ],
        explain: '0.0012 ÷ 0.0008 = 1.50.' },
      { stem: 'A regression gives Y = 1.2 + 0.6X. The predicted Y when X = 4 is:',
        options: [
          { text: '3.6', correct: true },
          { text: '2.4', tag: 'formula', why: 'This leaves out the intercept of 1.2.' },
          { text: '7.2', tag: 'formula', why: 'This multiplies the intercept too. Add 1.2 to 0.6 × 4.' }
        ],
        explain: '1.2 + 0.6 × 4 = 3.6.' },
      { stem: 'A regression has a total sum of squares of 100 and a sum of squared errors of 40. R² is:',
        options: [
          { text: '0.60', correct: true },
          { text: '0.40', tag: 'formula', why: 'That is the unexplained share. R² = 1 − 40 ÷ 100.' },
          { text: '2.50', tag: 'formula', why: 'R² can’t be above 1. It is the explained share of total variation.' }
        ],
        explain: '(100 − 40) ÷ 100 = 0.60.' },
      { stem: 'A simple regression on 22 observations has a sum of squared errors of 40. The standard error of estimate is closest to:',
        options: [
          { text: '1.41', correct: true },
          { text: '1.35', tag: 'formula', why: 'That divides by 22. Use n − 2 = 20.' },
          { text: '2.00', tag: 'formula', why: 'That is the mean squared error. Take its square root.' }
        ],
        explain: '√(40 ÷ 20) = √2 = 1.41.' }
    ],
    cards: [
      ['Slope in simple regression', 'Covariance of X and Y ÷ variance of X.'],
      ['Intercept', 'Mean of Y − slope × mean of X.'],
      ['R²', 'Explained variation ÷ total variation = 1 − SSE ÷ SST.'],
      ['Standard error of estimate', '√(SSE ÷ (n − 2)): the typical size of the errors.'],
      ['Testing the slope', 't = slope ÷ its standard error, with n − 2 degrees of freedom. With one X, F = t².'],
      ['Assumptions of simple regression', 'Linear relationship, constant error variance, independent errors, roughly normal errors.']
    ]
  });

  Rd({
    id: 'r1-quant-11',
    walk: { intro: "A bank wants to flag card transactions that might be fraud.", steps: ["Data: past transactions labelled fraud or not, plus amounts, times and places (structured) and customer chat notes (unstructured).", "Clean it: remove duplicates, fill or drop gaps, put amounts in one currency.", "Choose the approach: labels exist, so supervised learning.", "Split the data: train on 70%, test on the 30% the model hasn’t seen.", "Judge it on the test set; a big gap between training and test scores means overfitting."] },
    struggle: 'Many new terms (structured, unstructured, supervised, overfitting) without a feel for how they fit into an analyst’s work.',
    flow: 'Data comes in many shapes; it has to be cleaned before use; then a model learns from it, either from labelled examples or by finding groups on its own; and the danger throughout is learning noise.',
    ideas: [
      { h: 'Big data is about volume, variety and speed',
        p: 'Financial data now includes much more than prices and accounts: text from filings and news, satellite images, card spending and web traffic. Structured data sits in neat rows and columns; unstructured data (text, images, audio) needs work before a model can use it.',
        eg: 'A spreadsheet of daily prices is structured. A pile of earnings-call recordings is unstructured.',
        trap: 'Alternative data can carry legal and privacy risks; usefulness isn’t the only test.' },
      { h: 'Cleaning comes before modelling',
        p: 'Real data has gaps, duplicates, errors and inconsistent formats. Cleaning, scaling and choosing features usually takes most of a project’s time, and decides how good the model can be.',
        eg: 'Before analysing customer records you remove duplicates, fix dates written three ways, and decide what to do with blank ages.',
        trap: '“Garbage in, garbage out”: a clever model can’t rescue bad data.' },
      { h: 'Supervised vs unsupervised learning',
        p: 'Supervised learning learns from examples with known answers (labels) to predict the answer for new cases: for example, default or no default. Unsupervised learning has no labels and finds structure on its own, such as clusters of similar companies.',
        eg: 'Teaching a child with flashcards that show the answer is supervised. Letting them sort a box of buttons into piles is unsupervised.',
        trap: 'Predicting a known outcome = supervised; grouping without an outcome = unsupervised.' },
      { h: 'Overfitting: memorising instead of learning',
        p: 'A model that is too complex fits the noise in its training data and does badly on new data. To check, split data into a training set and a test set, and judge the model on data it hasn’t seen.',
        eg: 'A student who memorises last year’s exam answers scores perfectly on that paper and fails a new one.',
        trap: 'A great fit on training data is a warning sign, not proof the model works.' }
    ],
    case: {
      title: 'Predicting which borrowers will miss a payment',
      intro: '<p>A lender has 50,000 past personal loans, each marked “repaid” or “defaulted”, with income, age, loan size and three years of card-spending data. It also has 2 million social-media posts mentioning the lender. A first model gets 99% of the training loans right but only 71% of a held-back test set.</p>',
      qa: [
        { q: 'Is predicting default a supervised or unsupervised task?', a: '<p><strong>Supervised</strong>: each past loan has a known outcome (repaid or defaulted) to learn from.</p>' },
        { q: 'Which of the lender’s data is unstructured?', a: '<p>The <strong>social-media posts</strong>. They are free text and must be processed (for example, turned into sentiment scores) before a model can use them.</p>' },
        { q: 'What does 99% on training but 71% on test data suggest?', a: '<p><strong>Overfitting</strong>: the model learned noise specific to the training loans. Simplify it or use more data, and judge it on the test set.</p>' },
        { q: 'Before modelling, what should the team do with the spending data?', a: '<p>Clean it: remove duplicates, deal with missing months, put amounts on the same scale and in the same currency, and pick the features that matter.</p>' }
      ]
    },
    questions: [
      { stem: 'Grouping thousands of companies into clusters by similarity, with no outcome to predict, is an example of:',
        options: [
          { text: 'unsupervised learning', correct: true },
          { text: 'supervised learning', tag: 'formula', why: 'Supervised learning needs labelled outcomes to learn from. Here there are none.' },
          { text: 'regression analysis', tag: 'formula', why: 'Regression predicts a known target variable; clustering does not.' }
        ],
        explain: 'Finding structure without labels is unsupervised learning.' },
      { stem: 'Which of these is unstructured data?',
        options: [
          { text: 'Transcripts of company earnings calls', correct: true },
          { text: 'Daily closing prices for an index', tag: 'misread', why: 'Prices in a table are structured.' },
          { text: 'Quarterly balance sheet figures', tag: 'misread', why: 'Financial statement items fit rows and columns, so they are structured.' }
        ],
        explain: 'Free text has no fixed rows and columns, so it is unstructured.' },
      { stem: 'A model performs far better on its training data than on new data. This most likely means the model is:',
        options: [
          { text: 'overfitted', correct: true },
          { text: 'underfitted', tag: 'sign', why: 'An underfitted model does badly on both training and new data.' },
          { text: 'well generalised', tag: 'sign', why: 'A well-generalised model performs about as well on new data.' }
        ],
        explain: 'Overfitting means the model learned noise in the training data.' },
      { stem: 'In most data science projects, the stage that takes the most time is usually:',
        options: [
          { text: 'preparing and cleaning the data', correct: true },
          { text: 'running the final model', tag: 'misread', why: 'Training a model is often quick compared with getting the data ready.' },
          { text: 'presenting the results', tag: 'misread', why: 'Presenting matters, but data preparation usually dominates.' }
        ],
        explain: 'Collecting, cleaning and shaping data typically takes most of the effort.' }
    ],
    cards: [
      ['Structured vs unstructured data', 'Structured: rows and columns (prices, accounts). Unstructured: text, images, audio, which need processing first.'],
      ['Supervised learning', 'Learns from labelled examples to predict the label for new cases.'],
      ['Unsupervised learning', 'Finds structure, such as clusters, in data with no labels.'],
      ['Overfitting and how to spot it', 'The model fits noise; it scores far better on training data than on held-back test data.'],
      ['Why data cleaning matters', 'Errors, gaps and duplicates in the data limit how good any model can be.']
    ]
  });

})();
