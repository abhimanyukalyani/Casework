/* Level I Quantitative Methods, Learning Module 3: Benchmarking Returns.
   Original teaching text written for this site. */
LESSON('r1-quant-03', {
  minutes: 85,
  why: 'A return on its own tells you very little. A gain of 8% is poor if the market made 15% and splendid if it lost 10%. This chapter gives you the two tools needed for a fair judgement. First, you learn to measure a portfolio’s return in two ways, one for the investor’s own experience and one for the manager’s skill. Second, you learn how the usual yardstick, a market index, is built, because the way an index weights its shares decides what return it reports. Both come back in the chapters on portfolios, equities and funds.',
  before: ['r1-quant-01', 'r1-quant-02'],
  outcomes: [
    'Explain why a return needs a benchmark, and what a fair comparison requires',
    'Calculate and interpret a money-weighted rate of return',
    'Calculate and interpret a time-weighted rate of return, for periods shorter and longer than a year',
    'Compare money-weighted and time-weighted returns, explain why they differ and choose the right one for a purpose',
    'Describe the choices made in building and running an index, and the effects of price, equal, market-capitalisation, float-adjusted and fundamental weighting',
    'Calculate and interpret the value, price return and total return of an index over one period and over several',
    'Explain how splits, rebalancing and changes of constituents are handled, and adjust a divisor for them',
    'Compare a portfolio with its benchmark using excess return and tracking measures'
  ],
  sections: [
    { id: 'why-benchmark', h: 'Why a return needs a yardstick', los: [0], blocks: [
      { p: 'Suppose a friend runs 10 kilometres in 55 minutes. Is that good? You cannot say until you know about the hill, the heat and the times of the other runners. Investment returns have the same problem. A fund that made 8% last year may have done very well or very badly. It depends on what was available to anyone who simply bought the same kind of investments and did nothing clever.' },
      { def: ['Benchmark', 'A standard of comparison for a portfolio: usually the return on a published index, or a mix of indexes, that holds the same kind of investments the portfolio is meant to hold.'] },
      { p: 'A **portfolio** is simply a collection of investments held together. Its benchmark answers the question: what would the investor have earned with a plain, passive holding of the same sort of assets? What the portfolio earned above or below that is the part its manager is responsible for.' },
      { eg: 'A fund that buys small Indian companies should be compared with an index of small Indian companies. Comparing it with an index of large American companies would tell you mostly about India against America and small against large, and very little about the manager.' },
      { p: 'To make the comparison fairly we need to get two things right, and they are the two halves of this chapter:' },
      { list: [
        '**The portfolio side.** Investors add and withdraw money at awkward times. Should the return include the effect of that timing? Sometimes yes, sometimes no, so there are two measures: money-weighted and time-weighted.',
        '**The index side.** An index is not a fact of nature. Somebody chose which shares go in and how much each one counts. Different choices give different returns from the very same shares.'
      ] },
      { h3: 'What makes a benchmark usable' },
      { p: 'Not every index will do for every portfolio. A good benchmark can be recognised by five plain tests.' },
      { list: [
        '**Appropriate.** It matches the portfolio’s asset class, region and style.',
        '**Known in advance.** It is agreed before the period starts, so nobody can pick a flattering one afterwards.',
        '**Clear.** The holdings and their weights are published, not vague.',
        '**Measurable.** Its return can be calculated regularly and on time.',
        '**Investable.** An investor could really have bought it instead of hiring the manager.'
      ] },
      { trap: 'A result such as "beat inflation by 4%" or "in the top quarter of similar funds" is a comparison, but it fails some of these tests. You cannot buy the inflation rate, and nobody knows in advance which funds will be in the top quarter.' },
      { key: 'A return means something only next to a suitable benchmark, and a fair comparison needs the right measure for the portfolio and a well-understood index.' }
    ] },

    { id: 'money-weighted', h: 'The money-weighted return: what the investor’s money earned', los: [1], blocks: [
      { p: 'Think of a savings account that pays one steady interest rate. You put money in on some dates, take some out on others, and close the account at the end. If you know every amount and every date, you can work out the single rate that makes the final balance come out right. The **money-weighted return** treats an investment portfolio as if it were that savings account.' },
      { def: ['Money-weighted rate of return (MWR)', 'The single rate per period that makes the present value of all the investor’s cash flows, including the final value, equal to zero. It is the internal rate of return (IRR) of the investor’s own cash flows.'] },
      { p: '**Present value** means a future amount turned into today’s money by dividing by `(1 + r)` once for every period you wait. The next chapter covers it in full; here you only need that one step. The **internal rate of return** is the rate `r` at which money paid in and money received back balance exactly.' },
      { formula: 'Σ_(t=0)^T CF_t ÷ (1 + MWR)^t = 0', name: 'Money-weighted return', vars: [['CF_t', 'cash flow at time t, seen by the investor: minus when paid in, plus when received'], ['T', 'the final date, when the remaining value counts as received'], ['MWR', 'the rate that solves the equation']], where: 'Written out for three years: `CF₀ + CF₁ ÷ (1 + r) + CF₂ ÷ (1 + r)² + CF₃ ÷ (1 + r)³ = 0`.' },
      { p: 'Signs matter. Stand in the investor’s shoes. Money leaving your pocket to go into the fund is negative. Money coming back to your pocket is positive. The value left in the fund at the end is treated as if you took it all out on that day, so it is positive too.' },
      { h3: 'Our running investor' },
      { p: 'Meera invests in the Harbour Fund for three years. Here is everything that happens to her account. The fund earns 20% in Year 1, loses 10% in Year 2 and gains 8% in Year 3.' },
      { table: { caption: 'Meera’s account at the Harbour Fund', head: ['Year', 'Start value before cash flow', 'Cash flow at start of year', 'Amount invested', 'Fund return', 'End value'], rows: [
        ['1', '$0', '$10,000 paid in', '$10,000', '20%', '$12,000'],
        ['2', '$12,000', '$8,000 paid in', '$20,000', '−10%', '$18,000'],
        ['3', '$18,000', '$3,000 taken out', '$15,000', '8%', '$16,200']
      ] } },
      { fig: { type: 'timeline', title: 'Meera’s cash flows, seen from her pocket', from: 0, to: 3, unit: 'Year', flows: [[0, '−$10,000', 'pays in'], [1, '−$8,000', 'pays in'], [2, '+$3,000', 'takes out'], [3, '+$16,200', 'final value']], note: 'The start of Year 2 is the same moment as time 1, the end of Year 1.' } },
      { trap: 'Get the dates right first. A payment "at the start of Year 2" happens at time 1, not time 2. A payment "at the end of Year 2" and one "at the start of Year 3" both happen at time 2. Most wrong answers begin here.' },
      { worked: { title: 'Worked example: Meera’s money-weighted return', setup: 'Find the rate that balances −10,000 at time 0, −8,000 at time 1, +3,000 at time 2 and +16,200 at time 3.',
        steps: [
          'Write the equation: `−10,000 − 8,000 ÷ (1 + r) + 3,000 ÷ (1 + r)² + 16,200 ÷ (1 + r)³ = 0`',
          'There is no neat algebra for this, so try a rate. At 2%: `−10,000 − 7,843.14 + 2,883.51 + 15,265.62 = 305.99`. The sum is positive, so the rate is too low.',
          'Try 3%: `−10,000 − 7,766.99 + 2,827.79 + 14,825.29 = −113.91`. Now the sum is negative, so the rate is too high.',
          'The answer lies between them, nearer to 3%. Share out the gap: `2% + 1% × 305.99 ÷ (305.99 + 113.91) = 2.73%`',
          'A calculator gives the exact figure: `MWR = **2.72%**` a year'
        ],
        answer: 'Meera’s money earned 2.72% a year on average, with each dollar counted for as long as it was invested.' } },
      { tip: 'On a BA II Plus style calculator: press CF, clear the old work, then enter CF0 = −10,000, C01 = −8,000, C02 = 3,000, C03 = 16,200 (leave each frequency at 1). Press IRR, then CPT. The screen shows 2.72. If a year has no cash flow, you must still enter a zero for it, or every later flow slides one year early.' },
      { h3: 'Checking that 2.72% really is the answer' },
      { p: 'Go back to the savings account. Pay 2.72462% interest every year on whatever is in the account, and see whether the final balance is right.' },
      { worked: { title: 'Worked example: the savings account check', setup: 'Use the more exact rate of 2.72462%.',
        steps: [
          'Time 1: `10,000 × 1.0272462 = 10,272.46`, then she adds 8,000: `18,272.46`',
          'Time 2: `18,272.46 × 1.0272462 = 18,770.32`, then she takes out 3,000: `15,770.32`',
          'Time 3: `15,770.32 × 1.0272462 = 16,200.00`'
        ],
        answer: 'The account ends at exactly $16,200, so a steady 2.72% is equivalent to what happened to her money.' } },
      { p: 'Why so low, when two of the three years were good? Look at how much she had invested each year. Only $10,000 enjoyed the 20% gain, while $20,000 suffered the 10% loss. The measure is called money-weighted for exactly this reason: years in which more money is invested count for more.' },
      { key: 'The money-weighted return is the IRR of the investor’s own cash flows, so periods with more money invested carry more weight.' }
    ] },

    { id: 'time-weighted', h: 'The time-weighted return: what the manager earned', los: [2], blocks: [
      { p: 'Now stand in the shoes of the Harbour Fund’s manager. Meera chose to add money just before the bad year. The manager did not. If we want to judge the manager, her timing should not count. We need a measure that asks: what happened to one dollar that went in at the start and was simply left there?' },
      { def: ['Time-weighted rate of return (TWR)', 'The compound growth rate of one unit of money invested for the whole period, with the effect of the investor’s deposits and withdrawals removed.'] },
      { eg: 'A bus driver is judged on the route and the timetable, not on how many passengers got on at each stop. The time-weighted return measures the driver. The money-weighted return measures the journey of the average passenger.' },
      { p: 'The trick is to stop the clock every time money moves. Between two cash flows nothing goes in or out, so the return for that stretch is a clean **holding period return**: the end value divided by the start value, minus 1. Then link the stretches together by multiplying.' },
      { fig: { type: 'flow', title: 'The four steps to a time-weighted return', steps: [['1. Value', 'price the portfolio just before each deposit or withdrawal'], ['2. Split', 'treat the time between cash flows as its own subperiod'], ['3. Measure', 'find the holding period return of each subperiod'], ['4. Link', 'multiply the growth factors, then annualise if it is over a year']] } },
      { formula: '1 + TWR_total = (1 + HPR₁) × (1 + HPR₂) × ... × (1 + HPR_n)', name: 'Linking subperiod returns', vars: [['HPR₁', 'holding period return of the first subperiod'], ['n', 'number of subperiods'], ['TWR_total', 'time-weighted return for the whole stretch, not yet per year']], where: 'If the whole stretch lasts `Y` years: `TWR = (1 + TWR_total)^(1/Y) − 1` per year.' },
      { worked: { title: 'Worked example: the Harbour Fund’s time-weighted return', setup: 'Use Meera’s account. Money moves only at the start of each year, so each year is one subperiod.',
        steps: [
          'Year 1: starts at 10,000 and ends at 12,000, so `12,000 ÷ 10,000 − 1 = 20%`',
          'Year 2: starts at 20,000 after the deposit and ends at 18,000, so `18,000 ÷ 20,000 − 1 = −10%`',
          'Year 3: starts at 15,000 after the withdrawal and ends at 16,200, so `16,200 ÷ 15,000 − 1 = 8%`',
          'Link: `1.20 × 0.90 × 1.08 = 1.1664`, a total growth of 16.64% over three years',
          'Annualise with the cube root: `1.1664^(1/3) − 1 = **5.26%**` a year'
        ],
        answer: 'One dollar left in the fund from the start would have grown at 5.26% a year. That is the figure to judge the manager by.' } },
      { p: 'You have met this calculation before. It is the geometric mean return from the first chapter, applied to subperiods that are cut wherever money moves.' },
      { h3: 'When money moves in the middle of a year' },
      { p: 'Cash flows rarely arrive politely on 1 January. The method does not change: value the portfolio on the day, close one subperiod and open the next. The subperiods do not have to be equal in length.' },
      { worked: { title: 'Worked example: a deposit part way through the year', setup: 'An account is worth $500,000 on 1 January. On 30 April it is worth $520,000, and the client then adds $80,000. On 31 December it is worth $630,000. Find the time-weighted return for the year.',
        steps: [
          '1 January to 30 April: `520,000 ÷ 500,000 − 1 = 4.0%`',
          'After the deposit the account holds `520,000 + 80,000 = 600,000`',
          '30 April to 31 December: `630,000 ÷ 600,000 − 1 = 5.0%`',
          'Link: `1.04 × 1.05 − 1 = **9.20%**`'
        ],
        answer: 'The return for the year is 9.20%. A careless method, total gain over opening value, gives `(630,000 − 500,000 − 80,000) ÷ 500,000 = 10.00%`, which wrongly credits the manager with gains made on the extra money.' } },
      { trap: 'Do not take a root here. The two stretches are parts of one year, so the linked figure is already an annual return. Take a root only when the whole measurement period is longer than a year, and take it by the number of years, not by the number of subperiods.' },
      { p: 'The exact method needs a valuation on every day that money moves. Many funds simply value everything every business day, work out 250 or so daily returns, and link them. When only monthly or quarterly values exist, managers link the best estimate they can make for each month, and the result is an approximation.' },
      { tip: 'Always check which value belongs to which subperiod. The end value of a subperiod is measured before the new cash flow. The start value of the next one is measured after it.' },
      { key: 'The time-weighted return cuts the period at each cash flow, finds the return of each piece and multiplies them, so deposits and withdrawals have no effect on it.' }
    ] },

    { id: 'mwr-or-twr', h: 'Which return to use, and why they differ', los: [3], blocks: [
      { p: 'Same fund, same three years, two answers: 2.72% and 5.26%. Neither is wrong. They answer different questions. The gap between them, `2.72% − 5.26% = −2.54%` a year, is the cost of Meera’s timing.' },
      { h3: 'The same fund with a luckier investor' },
      { p: 'Dev also puts $10,000 into the Harbour Fund at the start of Year 1 and adds $8,000 later. But he adds it at the start of Year 3, after the fall instead of before it. The fund’s yearly returns are the same as Meera’s, so the time-weighted return is still 5.26%.' },
      { worked: { title: 'Worked example: Dev’s money-weighted return', setup: 'Dev’s account: $10,000 grows to $12,000, then falls to $10,800. He adds $8,000 and the $18,800 grows by 8%.',
        steps: [
          'Final value: `18,800 × 1.08 = 20,304`',
          'Cash flows: `CF₀ = −10,000`, `CF₁ = 0`, `CF₂ = −8,000`, `CF₃ = 20,304`',
          'Solve `−10,000 − 8,000 ÷ (1 + r)² + 20,304 ÷ (1 + r)³ = 0`',
          'The calculator gives `MWR = **5.79%**` a year'
        ],
        answer: 'Dev’s money earned 5.79%, more than the fund’s 5.26%, because his extra money was there for a good year and missed the bad one.' } },
      { fig: { type: 'bars', title: 'One fund, one time-weighted return, two investor experiences (% a year)', unit: '%', dp: 2, items: [['Harbour Fund, time-weighted', 5.26], ['Meera, money-weighted', 2.72, 'added money before the loss'], ['Dev, money-weighted', 5.79, 'added money after the loss']] } },
      { table: { caption: 'Which way the gap goes', head: ['Investor’s action', 'What follows', 'Result'], rows: [
        ['Adds money', 'Strong period', 'MWR above TWR'],
        ['Adds money', 'Weak period', 'MWR below TWR'],
        ['Takes money out', 'Strong period', 'MWR below TWR'],
        ['Takes money out', 'Weak period', 'MWR above TWR']
      ] } },
      { p: '"Strong" and "weak" here mean compared with the fund’s returns in the other periods. If there are no cash flows between the start and the end, there is no timing to measure and the two returns are identical.' },
      { h3: 'Who should be judged by which' },
      { list: [
        '**Time-weighted** is the standard for judging a manager who does not control when clients add or withdraw money, which is the usual case for funds. It is also the right one to compare with an index, because an index has no deposits or withdrawals.',
        '**Money-weighted** is right when you want the investor’s own result, or when the manager does decide when money goes in and out. Private equity managers, for example, call for investors’ cash and return it when they choose, so timing is part of their job.'
      ] },
      { trap: 'Exam questions often describe a manager who had no say over large client deposits and ask for the suitable measure. The answer is time-weighted. If the question says the manager controls the timing of the cash flows, the answer turns to money-weighted.' },
      { h3: 'The form the exam likes: buying shares one at a time' },
      { p: 'A favourite question has an investor buy one share, collect a **dividend** (cash paid by the company to its shareholders), buy a second share, and sell both. It tests both measures at once. Assume the dividends are taken as cash, not reinvested.' },
      { worked: { title: 'Worked example: two shares, two returns', setup: 'You buy one share for $40. A year later you receive a $1 dividend and buy a second share for $46. After another year each share pays a $1 dividend and you sell both for $48 each.',
        steps: [
          'Cash flows for the money-weighted return: `CF₀ = −40`; `CF₁ = 1 − 46 = −45`; `CF₂ = 2 × 1 + 2 × 48 = 98`',
          'Balance them at time 2 by growing each payment: `40 × (1 + r)² + 45 × (1 + r) = 98`',
          'This is a quadratic in `(1 + r)`: `1 + r = (−45 + √(45² + 4 × 40 × 98)) ÷ (2 × 40) = (−45 + 133.06) ÷ 80 = 1.1008`',
          '`MWR = **10.08%**` a year',
          'For the time-weighted return use one share a year. Year 1: `(46 + 1) ÷ 40 − 1 = 17.50%`',
          'Year 2: `(48 + 1) ÷ 46 − 1 = 6.52%`. Two shares would give `98 ÷ 92 − 1`, the same figure',
          'Link and take the square root for two years: `√(1.1750 × 1.0652) − 1 = **11.88%**` a year'
        ],
        answer: 'The money-weighted return is lower because twice as many shares were held in the weaker second year.' } },
      { tip: 'Use the gap as a check. Before you calculate, ask when most money was invested. If it was during the weaker period, the money-weighted answer must be the smaller one. That alone often removes two of the three options.' },
      { key: 'Use time-weighted to judge a manager or compare with an index; use money-weighted for the investor’s own result or when the manager controls the cash flows.' }
    ] },

    { id: 'what-is-index', h: 'What an index is and the choices behind it', los: [4, 5], blocks: [
      { p: 'Evening news says "the market rose 1% today". Thousands of shares moved, some up and some down. Somebody squeezed all of that into one number. That number is an index.' },
      { def: ['Security market index', 'A single number that tracks the value of a chosen group of securities. Each member of the group is called a **constituent**. What matters is how the number changes, because its percentage change is the return on the group.'] },
      { p: 'An index is best thought of as a paper portfolio. It holds a stated number of units of each constituent, and its value is what that holding is worth, scaled down to a convenient size. The scaling number is called the **divisor**.' },
      { formula: 'V = (Σ_(i=1)^N n_i × P_i) ÷ D', name: 'Value of an index', vars: [['V', 'index value'], ['n_i', 'units of constituent i held in the index'], ['P_i', 'price of constituent i'], ['N', 'number of constituents'], ['D', 'the divisor, a scaling number chosen at the start']] },
      { eg: 'If the shares in an index are worth $100,000 million together, nobody wants to read that number out every evening. Divide by 100 million and the index stands at 1,000. The divisor is like choosing to draw a map at 1 to 50,000: it changes the size of the picture, not its shape.' },
      { h3: 'Five decisions' },
      { p: 'Whoever builds an index, called the **index provider**, has to answer five questions in order. Each answer affects the return the index will show.' },
      { list: [
        '**Target market.** Which market should the index stand for? It may be broad (all listed shares in a country) or narrow (large technology companies).',
        '**Selection.** Which securities from that market go in? All of them, or a sample? By a published rule, or by a committee’s judgement?',
        '**Weighting.** How much should each one count? This has the largest effect on returns, so most of the remaining sections are about it.',
        '**Rebalancing.** How often should the weights be put back to where they should be?',
        '**Reconstitution.** How often should the list of members itself be reviewed?'
      ] },
      { trap: 'A bigger number of constituents does not by itself make an index representative. What matters is how much of the target market’s value it covers. An index of 50 companies that make up 85% of a market’s value can follow that market better than one of 500 tiny companies.' },
      { h3: 'Four companies for the rest of the chapter' },
      { p: 'We will build every kind of index from the same four invented companies over the same year. A company’s **market capitalisation**, or market cap, is its share price times its number of shares: what the whole company is worth on the stock market.' },
      { table: { caption: 'The four constituents over Year 1 (shares and market caps in millions)', head: ['Company', 'Start price', 'End price', 'Dividend per share', 'Shares', 'Start market cap', 'End market cap'], rows: [
        ['Ashby Foods', '$20', '$23', '$0.50', '1,500', '$30,000', '$34,500'],
        ['Brindle Bank', '$50', '$48', '$2.00', '800', '$40,000', '$38,400'],
        ['Cobalt Chips', '$120', '$132', '$1.20', '200', '$24,000', '$26,400'],
        ['Dunmore Drinks', '$10', '$12', '$0.20', '600', '$6,000', '$7,200'],
        ['Total', '$200', '$215', '$3.90', '', '$100,000', '$106,500']
      ] } },
      { table: { caption: 'Each company’s own return for Year 1', head: ['Company', 'Price return', 'Dividend yield', 'Total return'], rows: [
        ['Ashby Foods', '15.0%', '2.5%', '17.5%'],
        ['Brindle Bank', '−4.0%', '4.0%', '0.0%'],
        ['Cobalt Chips', '10.0%', '1.0%', '11.0%'],
        ['Dunmore Drinks', '20.0%', '2.0%', '22.0%']
      ] } },
      { p: 'The dividend yield here is the year’s dividend divided by the starting price. For Ashby: price return `(23 − 20) ÷ 20 = 15.0%`, yield `0.50 ÷ 20 = 2.5%`, and the two add to 17.5%. Keep these tables in view, because every index below uses these numbers and nothing else.' },
      { key: 'An index is a paper portfolio divided by a scaling number, shaped by five choices: target market, selection, weighting, rebalancing and reconstitution.' }
    ] },

    { id: 'price-total-return', h: 'Price return and total return for one period', los: [5], blocks: [
      { p: 'If you own a flat, you gain in two ways: the flat may rise in value, and the tenant pays rent. Shares are the same. The price may rise, and the company may pay dividends. An index can count the first alone or both together, so most providers publish two versions of each index.' },
      { def: ['Price return index (or price index)', 'An index that follows only the prices of its constituents. Dividends and interest are ignored.'] },
      { def: ['Total return index', 'An index that follows prices and also assumes that all income received is reinvested in the index.'] },
      { formula: 'PR = (V₁ − V₀) ÷ V₀; TR = (V₁ − V₀ + Inc) ÷ V₀', name: 'Price return and total return of an index', vars: [['V₀', 'value of the index portfolio at the start'], ['V₁', 'value of the index portfolio at the end, prices only'], ['Inc', 'income received on the index portfolio during the period']] },
      { p: 'To see it with our four companies, imagine an index portfolio that buys all the shares of all four. It costs $100,000 million at the start of the year and is worth $106,500 million at the end. Set the divisor to 100 million so that the index starts at 1,000.' },
      { worked: { title: 'Worked example: price and total return for Year 1', setup: 'The index portfolio holds every share of the four companies. Work in millions of dollars.',
        steps: [
          'Start value: `100,000 ÷ 100 = 1,000.0`. End value: `106,500 ÷ 100 = 1,065.0`',
          'Price return: `(106,500 − 100,000) ÷ 100,000 = **6.50%**`',
          'Dividends: Ashby `1,500 × 0.50 = 750`; Brindle `800 × 2.00 = 1,600`; Cobalt `200 × 1.20 = 240`; Dunmore `600 × 0.20 = 120`',
          'Total income: `750 + 1,600 + 240 + 120 = 2,710`',
          'Total return: `(106,500 − 100,000 + 2,710) ÷ 100,000 = **9.21%**`'
        ],
        answer: 'Prices added 6.50% and dividends another 2.71%. The price index ends the year at 1,065.0 and the total return index at 1,092.1.' } },
      { h3: 'The same answer from weights' },
      { p: 'There is a second route that is often quicker. The return on any portfolio is the average of its members’ returns, each weighted by its share of the portfolio’s value at the start of the period.' },
      { formula: 'R_I = Σ_(i=1)^N w_i × R_i', name: 'Index return as a weighted average', vars: [['R_I', 'return on the index (price or total)'], ['w_i', 'weight of constituent i at the start of the period'], ['R_i', 'return of constituent i, of the same type (price or total)']] },
      { worked: { title: 'Worked example: Year 1 again, from the weights', setup: 'Starting weights are each company’s market cap over 100,000: 30%, 40%, 24% and 6%.',
        steps: [
          'Price return: `0.30 × 15% + 0.40 × (−4%) + 0.24 × 10% + 0.06 × 20%`',
          'That is `4.50% − 1.60% + 2.40% + 1.20% = **6.50%**`',
          'Total return: `0.30 × 17.5% + 0.40 × 0% + 0.24 × 11% + 0.06 × 22%`',
          'That is `5.25% + 0% + 2.64% + 1.32% = **9.21%**`'
        ],
        answer: 'Both routes agree. The weights route also shows who did the work: Ashby supplied more than half of the total return.' } },
      { trap: 'Use the weights at the start of the period, never those at the end. End weights already contain the year’s gains, so winners would be counted twice.' },
      { p: 'The total return can never be below the price return, because dividends cannot be negative. If no constituent pays income during the period, the two are equal. Two indexes that begin at the same value therefore drift apart over time, with the total return index on top.' },
      { key: 'A price return counts price changes only; a total return adds the income, assumed reinvested, so it is always at least as high.' }
    ] },

    { id: 'chain-linking', h: 'Index returns over several periods', los: [5], blocks: [
      { p: 'One year is rarely enough. To find the return over several years we use the same idea as in the time-weighted return: multiply the growth factors. This is called **chain-linking**, because each period’s end value becomes the next period’s start value, like links in a chain.' },
      { formula: 'V_T = V₀ × (1 + R₁) × (1 + R₂) × ... × (1 + R_T)', name: 'Chain-linked index value', vars: [['V₀', 'index value at the start'], ['V_T', 'index value after T periods'], ['R₁', 'index return in period 1: price returns for a price index, total returns for a total return index']] },
      { table: { caption: 'Three years of the four-company index', head: ['Year', 'Price return', 'Income return', 'Total return', 'Price index', 'Total return index'], rows: [
        ['Start', '', '', '', '1,000.00', '1,000.00'],
        ['1', '6.50%', '2.71%', '9.21%', '1,065.00', '1,092.10'],
        ['2', '−4.00%', '2.50%', '−1.50%', '1,022.40', '1,075.72'],
        ['3', '8.00%', '2.40%', '10.40%', '1,104.19', '1,187.59']
      ] } },
      { worked: { title: 'Worked example: building both indexes year by year', setup: 'Both indexes start at 1,000. Use the returns in the table.',
        steps: [
          'Price index: `1,000 × 1.065 = 1,065.00`; `1,065.00 × 0.96 = 1,022.40`; `1,022.40 × 1.08 = 1,104.19`',
          'Total return index: `1,000 × 1.0921 = 1,092.10`; `1,092.10 × 0.985 = 1,075.72`; `1,075.72 × 1.104 = 1,187.59`',
          'Three-year price return: `1,104.19 ÷ 1,000 − 1 = **10.42%**`',
          'Three-year total return: `1,187.59 ÷ 1,000 − 1 = **18.76%**`',
          'Per year: `1.10419^(1/3) − 1 = **3.36%**` for price and `1.18759^(1/3) − 1 = **5.90%**` for total return'
        ],
        answer: 'Dividends that looked small each year, about 2.5%, lifted the three-year result from 10.42% to 18.76%.' } },
      { fig: { type: 'line', title: 'Reinvested dividends push the total return index steadily above the price index', x: 'End of year', y: 'Index value', yMin: 950, series: [{ name: 'Total return index', pts: [[0, 1000], [1, 1092.10], [2, 1075.72], [3, 1187.59]] }, { name: 'Price index', pts: [[0, 1000], [1, 1065], [2, 1022.40], [3, 1104.19]] }] } },
      { p: 'Notice what reinvestment does. The total return index is not the price index plus a pile of dividends. Dividends from Year 1 buy more of the index, and that extra holding then shares in the later gains and losses. The gap at the end is `1,187.59 − 1,104.19 = 83.40` points.' },
      { h3: 'Reading returns from published index values' },
      { p: 'When you are given index values rather than returns, work backwards: divide the later value by the earlier one and subtract 1. The starting level of 1,000 has no meaning of its own, so only ratios matter, never point changes.' },
      { worked: { title: 'Worked example: return between two dates', setup: 'Find the total return over Years 2 and 3 together, from the end of Year 1 to the end of Year 3.',
        steps: [
          'Divide the values: `1,187.59 ÷ 1,092.10 − 1 = **8.74%**`',
          'Check with the yearly returns: `0.985 × 1.104 − 1 = 8.74%`'
        ],
        answer: 'The index returned 8.74% over the two years. The value at the very start does not matter.' } },
      { trap: 'Do not add returns. For the price index, `6.5% − 4.0% + 8.0% = 10.5%` is close to 10.42% but wrong, and the error grows with bigger swings. And never link the total return of one year to the price return of another.' },
      { tip: 'Total return indexes are often marked TR and price indexes PR. Some providers also publish a net total return index, which reinvests dividends after a withholding tax that foreign investors would pay. Its value lies between the other two.' },
      { key: 'Chain-link by multiplying one plus each period’s return; returns come from ratios of index values, never from adding percentages or points.' }
    ] },

    { id: 'price-weighting', h: 'Price weighting, and what a share split does to it', los: [4, 5, 6], blocks: [
      { p: 'The oldest method is also the simplest. Write down one share price for each company, add them up, and divide by the number of companies. In the 1890s this could be done with a pencil before the evening paper went to print. Two famous indexes, the Dow Jones Industrial Average and the Nikkei 225, still follow the price-weighted idea, though Nikkei adjusts some prices first.' },
      { def: ['Price-weighted index', 'An index that holds the same number of shares of every constituent (think of one share each). Its value is the sum of the share prices divided by the divisor.'] },
      { formula: 'w_i = P_i ÷ Σ_(j=1)^N P_j', name: 'Weight in a price-weighted index', vars: [['w_i', 'weight of constituent i'], ['P_i', 'its share price'], ['Σ_(j=1)^N P_j', 'the sum of all the share prices']] },
      { worked: { title: 'Worked example: the price-weighted index for Year 1', setup: 'Start prices are 20, 50, 120 and 10. End prices are 23, 48, 132 and 12. The starting divisor is 4, the number of companies.',
        steps: [
          'Start value: `(20 + 50 + 120 + 10) ÷ 4 = 200 ÷ 4 = 50.00`',
          'End value: `(23 + 48 + 132 + 12) ÷ 4 = 215 ÷ 4 = 53.75`',
          'Price return: `53.75 ÷ 50.00 − 1 = **7.50%**`',
          'Dividends on one share of each: `0.50 + 2.00 + 1.20 + 0.20 = 3.90`',
          'Total return: `(215 − 200 + 3.90) ÷ 200 = **9.45%**`',
          'Starting weights: Ashby `20 ÷ 200 = 10%`, Brindle 25%, Cobalt 60%, Dunmore 5%'
        ],
        answer: 'Cobalt Chips alone is 60% of the index, only because one of its shares happens to cost $120.' } },
      { p: 'That is the **bias**: a high share price gives a high weight. Yet a share price on its own says nothing about size. Cobalt is a smaller company than Ashby (24,000 against 30,000), but it has six times the influence, because Ashby is cut into many more slices.' },
      { eg: 'Take two equal pizzas. Cut one into 4 slices and the other into 12. A slice of the first is three times bigger, but the pizzas are the same. Price weighting ranks the pizzas by the size of one slice.' },
      { h3: 'A share split and the divisor' },
      { p: 'In a **share split**, a company replaces each share with several cheaper ones. In a 2-for-1 split, a holder of one $132 share now holds two $66 shares. Nobody is richer or poorer. But the sum of the prices has dropped, so a price-weighted index would fall for no reason unless something is done. The cure is to change the divisor so that the index has the same value the moment after the split as the moment before.' },
      { formula: 'D_new = Sum of prices after the split ÷ Index value before the split', name: 'New divisor for a price-weighted index', vars: [['D_new', 'the divisor used from now on, until the next such event']] },
      { worked: { title: 'Worked example: Cobalt splits 2-for-1 at the end of Year 1', setup: 'The index stands at 53.75 with a divisor of 4. Cobalt’s price goes from 132 to 66.',
        steps: [
          'New sum of prices: `23 + 48 + 66 + 12 = 149`',
          'New divisor: `149 ÷ 53.75 = **2.7721**`',
          'Check: `149 ÷ 2.7721 = 53.75`, so the index has not moved'
        ],
        answer: 'The divisor falls from 4 to 2.7721. Without the change the index would read `149 ÷ 4 = 37.25`, a false loss of 30.7%.' } },
      { p: 'The index value is protected on the day, but the weights are not. Cobalt’s weight drops from `132 ÷ 215 = 61.4%` to `66 ÷ 149 = 44.3%`, and every other company’s weight rises. From then on the index behaves differently.' },
      { worked: { title: 'Worked example: the split changes next year’s return', setup: 'Next year the prices move to 22, 51, 70 and 13. Without the split, Cobalt would have moved from 132 to 140 instead of from 66 to 70.',
        steps: [
          'With the split: `(22 + 51 + 70 + 13) ÷ 2.7721 = 156 ÷ 2.7721 = 56.28`, a return of `156 ÷ 149 − 1 = **4.70%**`',
          'Without the split: `(22 + 51 + 140 + 13) ÷ 4 = 226 ÷ 4 = 56.50`, a return of `226 ÷ 215 − 1 = **5.12%**`'
        ],
        answer: 'The same companies had the same fortunes, yet the index return depends on whether one of them cut its shares in two.' } },
      { p: 'There is a pattern behind this. Companies usually split after a long rise. So a price-weighted index keeps cutting the weight of the very companies that have grown the most.' },
      { trap: 'After a split the divisor goes down, because the sum of prices goes down. An option in which the divisor rises after a normal split is wrong. The other methods in this chapter need no change for a split: the number of shares doubles as the price halves, so the market value is unchanged.' },
      { key: 'Price weighting is simple, but it lets an arbitrary number, the share price, set the weights, and every split needs a new divisor and shifts the weights.' }
    ] },

    { id: 'equal-weighting', h: 'Equal weighting: the same money in each', los: [4, 5, 6], blocks: [
      { p: 'If you have no view on which companies deserve more, the obvious thing is to put the same amount of money into each. That is equal weighting. It is how many people divide savings among a handful of funds.' },
      { def: ['Equal-weighted index', 'An index that puts the same weight on every constituent at each rebalancing: `1 ÷ N` for N constituents.'] },
      { formula: 'w_i = 1 ÷ N; R_I = (1 ÷ N) × Σ_(i=1)^N R_i', name: 'Equal weighting', vars: [['N', 'number of constituents'], ['R_i', 'return of constituent i'], ['R_I', 'index return, the simple average of the constituents’ returns']] },
      { worked: { title: 'Worked example: the equal-weighted index for Year 1', setup: 'Four companies, so each has a weight of 25%.',
        steps: [
          'Price return: `(15% − 4% + 10% + 20%) ÷ 4 = 41% ÷ 4 = **10.25%**`',
          'Total return: `(17.5% + 0% + 11% + 22%) ÷ 4 = 50.5% ÷ 4 = **12.625%**`',
          'An index that began at 1,000 ends at `1,000 × 1.1025 = 1,102.5` on price alone'
        ],
        answer: 'This is the highest price return we will see from the four companies, because little Dunmore, up 20%, counts as much as giant Brindle, down 4%.' } },
      { h3: 'Weights do not stay equal' },
      { p: 'Equal weighting is true only on the day it is set. As soon as prices move, the winners become larger than the losers. To be equal again, the index must be **rebalanced**: sell some of what went up, buy more of what went down.' },
      { worked: { title: 'Worked example: rebalancing $10,000', setup: 'Put $2,500 into each company at the start of Year 1, then make the holdings equal again at the end. Ignore dividends.',
        steps: [
          'End values: Ashby `2,500 × 1.15 = 2,875`; Brindle `2,500 × 0.96 = 2,400`; Cobalt `2,500 × 1.10 = 2,750`; Dunmore `2,500 × 1.20 = 3,000`',
          'Total: `2,875 + 2,400 + 2,750 + 3,000 = 11,025`, so each should now hold `11,025 ÷ 4 = 2,756.25`',
          'Sell Ashby: `2,875 − 2,756.25 = 118.75`. Sell Dunmore: `3,000 − 2,756.25 = 243.75`',
          'Buy Brindle: `2,756.25 − 2,400 = 356.25`. Buy Cobalt: `2,756.25 − 2,750 = 6.25`',
          'Check that sales pay for purchases: `118.75 + 243.75 = 362.50` and `356.25 + 6.25 = 362.50`'
        ],
        answer: 'About 3.3% of the portfolio has to be traded (`362.50 ÷ 11,025`), and this happens again at every rebalancing.' } },
      { h3: 'What it is good and bad at' },
      { list: [
        '**Tilt to small companies.** Compared with their real size, small companies are overweighted and large ones underweighted. Dunmore is 6% of our market’s value but gets 25%.',
        '**A habit of selling winners.** Rebalancing trims what rose and adds to what fell. That helps when prices bounce back and hurts when winners keep winning.',
        '**Higher cost.** Frequent rebalancing means frequent trading, and small companies’ shares are the dearest to trade.',
        '**Limited room.** Large funds struggle to buy enough of the small members, as the next example shows.'
      ] },
      { eg: 'A fund with $2,000 million tracks our equal-weighted index, so it needs $500 million of each company. That is `500 ÷ 40,000 = 1.25%` of Brindle Bank but `500 ÷ 6,000 = 8.33%` of all Dunmore Drinks. Buying one twelfth of a company would push its price up before the fund had finished.' },
      { trap: 'Equal-weighted means equal money, not equal numbers of shares. An index with the same number of shares of each company is price-weighted.' },
      { key: 'Equal weighting takes a simple average of returns; it leans towards small companies and must be rebalanced often, which costs money.' }
    ] },

    { id: 'market-cap', h: 'Market-capitalisation and float-adjusted weighting', los: [4, 5, 6], blocks: [
      { p: 'If the aim is to show how the whole market did, each company should count for as much as it is worth. The rise of a giant affects many people’s wealth; the rise of a tiny company affects few. That is the thinking behind **market-capitalisation weighting**, the method used for most of the world’s well-known equity indexes.' },
      { formula: 'w_i = (Q_i × P_i) ÷ Σ_(j=1)^N (Q_j × P_j)', name: 'Market-capitalisation weight', vars: [['Q_i', 'number of shares outstanding of company i, meaning all shares issued and held by investors'], ['P_i', 'share price'], ['w_i', 'the company’s market cap divided by the total market cap of all constituents']], where: 'Index value = total market cap ÷ divisor.' },
      { p: 'We have already calculated this one. The index portfolio that bought every share of the four companies in the section on price and total return was a market-cap weighted index. Its weights were 30%, 40%, 24% and 6%, its price return was 6.50% and its total return was 9.21%.' },
      { h3: 'Why it needs so little upkeep' },
      { p: 'Look at the weights at the end of Year 1. Ashby is now `34,500 ÷ 106,500 = 32.4%`, Brindle 36.1%, Cobalt 24.8% and Dunmore 6.8%. They have moved, but they are still exactly the companies’ shares of total market value, so nothing needs to be bought or sold. A cap-weighted index rebalances itself as prices move. A fund that tracks it trades very little, which keeps costs down.' },
      { h3: 'Its bias' },
      { p: 'The weight rises when the price rises, whatever the reason. If a share becomes overpriced, a cap-weighted index automatically holds more of it at just the wrong time, and if a share is unfairly cheap the index holds less. The index also leans towards large companies, and a few giants can dominate it. This behaviour resembles a **momentum** strategy, which means holding more of what has recently gone up.' },
      { worked: { title: 'Worked example: excitement about one share', setup: 'Go back to the starting table. Suppose investors fall in love with Cobalt Chips and its price doubles from 120 to 240, with no change in its business or in any other share.',
        steps: [
          'Cobalt’s market cap goes from 24,000 to 48,000',
          'The total goes from 100,000 to 124,000',
          'Cobalt’s weight goes from 24.0% to `48,000 ÷ 124,000 = **38.7%**`'
        ],
        answer: 'More than a third of the index now sits in one share, only because people are willing to pay more for it. If the enthusiasm fades, the index is hit hard.' } },
      { h3: 'Adjusting for the float' },
      { p: 'Some shares never come to market. A founding family may keep 40% of a company, or a government may hold a quarter as a matter of policy. An index that counts those shares asks its followers to buy something that is not for sale.' },
      { def: ['Market float (free float)', 'The number of shares that ordinary investors can actually trade: shares outstanding less those held by controlling shareholders, governments, other companies and similar long-term holders.'] },
      { p: 'A **float-adjusted market-cap weighted index** uses the float in place of all the shares outstanding. Some providers also leave out shares that foreigners are not allowed to buy. Most large cap-weighted indexes are now float-adjusted.' },
      { formula: 'w_i = (f_i × Q_i × P_i) ÷ Σ_(j=1)^N (f_j × Q_j × P_j)', name: 'Float-adjusted weight', vars: [['f_i', 'fraction of company i’s shares in the float, between 0 and 1'], ['Q_i', 'shares outstanding'], ['P_i', 'share price']] },
      { p: 'In our market, the Ashby family holds 40% of Ashby Foods, so its float is 60%. A government fund holds 25% of Cobalt Chips, so its float is 75%. All the shares of the other two trade freely.' },
      { table: { caption: 'Float-adjusted market caps for Year 1 (in $ millions)', head: ['Company', 'Float', 'Start float cap', 'Start weight', 'End float cap', 'Dividends on float'], rows: [
        ['Ashby Foods', '60%', '18,000', '21.95%', '20,700', '450'],
        ['Brindle Bank', '100%', '40,000', '48.78%', '38,400', '1,600'],
        ['Cobalt Chips', '75%', '18,000', '21.95%', '19,800', '180'],
        ['Dunmore Drinks', '100%', '6,000', '7.32%', '7,200', '120'],
        ['Total', '', '82,000', '100%', '86,100', '2,350']
      ] } },
      { worked: { title: 'Worked example: the float-adjusted index for Year 1', setup: 'Use the totals in the table.',
        steps: [
          'Ashby’s start float cap, as a pattern: `0.60 × 1,500 × 20 = 18,000`',
          'Price return: `86,100 ÷ 82,000 − 1 = **5.00%**`',
          'Total return: `(86,100 − 82,000 + 2,350) ÷ 82,000 = 6,450 ÷ 82,000 = **7.87%**`'
        ],
        answer: 'The return is lower than the full cap-weighted 6.50%, because strong performers Ashby and Cobalt have less stock available and weak Brindle now makes up almost half of the index.' } },
      { trap: 'A family that holds many shares lowers a company’s weight in a float-adjusted index, but it does not change the share price or the company’s own return. Change the weights, not the returns.' },
      { key: 'Cap weighting mirrors the market and rebalances itself, but it holds most of what has already become dear; float adjustment counts only shares that can be bought.' }
    ] },

    { id: 'fundamental-weighting', h: 'Fundamental weighting, and all five methods side by side', los: [4, 5], blocks: [
      { p: 'If prices can be wrong, why let them set the weights? Fundamental weighting measures the size of a company by its business: its sales, profits, dividends or the net worth in its accounts. A company with twice the profit gets twice the weight, whatever its share price is doing.' },
      { def: ['Fundamental-weighted index', 'An index that weights each constituent by a measure of company size that does not depend on its share price, such as sales, earnings, cash flow, dividends or book value.'] },
      { formula: 'w_i = F_i ÷ Σ_(j=1)^N F_j', name: 'Fundamental weight', vars: [['F_i', 'the chosen measure for company i, for example its total earnings'], ['w_i', 'weight of company i']] },
      { p: 'Take **earnings**, meaning the company’s yearly profit. The table also shows the **price-to-earnings ratio (P/E)**: market cap divided by earnings, or how many dollars investors pay for each dollar of yearly profit. A low ratio means the share is cheap for its profits.' },
      { table: { caption: 'Earnings weights against market-cap weights at the start of Year 1 (in $ millions)', head: ['Company', 'Earnings', 'Earnings weight', 'Market cap', 'Cap weight', 'P/E'], rows: [
        ['Ashby Foods', '2,000', '25.0%', '30,000', '30%', '15'],
        ['Brindle Bank', '5,000', '62.5%', '40,000', '40%', '8'],
        ['Cobalt Chips', '800', '10.0%', '24,000', '24%', '30'],
        ['Dunmore Drinks', '200', '2.5%', '6,000', '6%', '30'],
        ['Total', '8,000', '100%', '100,000', '100%', '12.5']
      ] } },
      { worked: { title: 'Worked example: the earnings-weighted index for Year 1', setup: 'Use the earnings weights and each company’s own return.',
        steps: [
          'Price return: `0.25 × 15% + 0.625 × (−4%) + 0.10 × 10% + 0.025 × 20%`',
          'That is `3.75% − 2.50% + 1.00% + 0.50% = **2.75%**`',
          'Total return: `0.25 × 17.5% + 0.625 × 0% + 0.10 × 11% + 0.025 × 22%`',
          'That is `4.375% + 0% + 1.10% + 0.55% = **6.025%**`'
        ],
        answer: 'The index had a poor year because it held 62.5% in Brindle Bank, the cheapest share, which became cheaper still.' } },
      { p: 'The **bias** is towards value. **Value** shares are those with a low price compared with profits or assets. Compare the two weight columns: the only company that gains weight is Brindle, whose P/E of 8 is below the market’s 12.5. Every company with a P/E above 12.5 loses weight. For an earnings-weighted index, the link is exact.' },
      { formula: 'w_F ÷ w_C = PE_market ÷ PE_i', name: 'Earnings weight against cap weight', vars: [['w_F', 'weight by earnings'], ['w_C', 'weight by market cap'], ['PE_market', 'price-to-earnings ratio (P/E) of the whole index'], ['PE_i', 'price-to-earnings ratio of company i']], where: 'For Brindle: `12.5 ÷ 8 = 1.5625`, and `40% × 1.5625 = 62.5%`.' },
      { p: 'Fundamental weighting shares one habit with equal weighting. When a price rises faster than the business behind it, the next rebalancing sells some of that share. It is therefore called **contrarian**: it leans against recent price moves. The danger is that some shares are cheap for a good reason.' },
      { h3: 'The same year, five answers' },
      { fig: { type: 'bars', title: 'Price return of the same four shares under five weighting methods', unit: '%', dp: 2, items: [['Equal', 10.25], ['Price', 7.50], ['Market cap', 6.50], ['Float-adjusted cap', 5.00], ['Fundamental (earnings)', 2.75]] } },
      { table: { caption: 'Starting weights and results', head: ['Method', 'Ashby', 'Brindle', 'Cobalt', 'Dunmore', 'Price return', 'Total return'], rows: [
        ['Price', '10%', '25%', '60%', '5%', '7.50%', '9.45%'],
        ['Equal', '25%', '25%', '25%', '25%', '10.25%', '12.625%'],
        ['Market cap', '30%', '40%', '24%', '6%', '6.50%', '9.21%'],
        ['Float-adjusted', '21.95%', '48.78%', '21.95%', '7.32%', '5.00%', '7.87%'],
        ['Fundamental', '25%', '62.5%', '10%', '2.5%', '2.75%', '6.025%']
      ] } },
      { p: 'Nothing about the companies changed between the rows. Only the weights did. The ranking is not a law, either: in a year when large, cheap banks did best, fundamental weighting would have come first and equal weighting might have come last.' },
      { table: { caption: 'What each method leans towards', head: ['Method', 'Main strength', 'Main bias or cost'], rows: [
        ['Price', 'Very simple', 'High-priced shares dominate; splits change weights'],
        ['Equal', 'Simple; no company dominates', 'Leans to small companies; trades a lot'],
        ['Market cap', 'Mirrors the market; trades little', 'Leans to large and overpriced shares; momentum'],
        ['Float-adjusted', 'As above, and can really be bought', 'As above; float data must be kept current'],
        ['Fundamental', 'Weight does not follow price', 'Leans to value shares; needs rebalancing']
      ] } },
      { tip: 'To work out which index did better without calculating, ask which kind of share did well. Small shares up: equal weighting gains on cap weighting. Large shares up: cap weighting gains. Cheap shares up: fundamental gains. High-priced shares up: price weighting gains.' },
      { key: 'Fundamental weighting breaks the link between price and weight and so leans towards value shares; across all methods, the weighting rule alone can change the reported return a great deal.' }
    ] },

    { id: 'rebalancing', h: 'Keeping an index true: rebalancing, reconstitution and the divisor', los: [4, 6], blocks: [
      { p: 'An index is never finished. Prices move the weights, companies merge or fail, and new ones arrive. Two different jobs keep it true to its rules, and the exam likes to swap their names.' },
      { fig: { type: 'sides', title: 'Two jobs that are easily confused', left: ['Rebalancing', ['Same members, corrected weights', 'Needed because prices move the weights', 'Usually on fixed dates, such as every quarter']], right: ['Reconstitution', ['The list of members is reviewed', 'Some are added and some are dropped', 'Needed because companies grow, shrink, merge or fail']] } },
      { def: ['Rebalancing', 'Adjusting the weights of the constituents of an index back to what its weighting method requires.'] },
      { def: ['Reconstitution', 'Changing the constituents of an index: checking the current members and possible new ones against the selection rules, then adding and removing.'] },
      { h3: 'Who needs rebalancing' },
      { table: { caption: 'Rebalancing by weighting method', head: ['Method', 'Does a price move force a trade?', 'What does need attention'], rows: [
        ['Price', 'No, prices are the weights', 'New divisor after a split'],
        ['Equal', 'Yes, every price move breaks equality', 'Regular rebalancing, most often of all'],
        ['Market cap', 'No, weights move with prices', 'Share issues, buybacks and mergers'],
        ['Float-adjusted', 'No, weights move with prices', 'The above, plus changes in the float'],
        ['Fundamental', 'Yes, prices drift from fundamentals', 'New sales or earnings figures']
      ] } },
      { h3: 'Changing a member without moving the index' },
      { p: 'When a constituent is replaced, the total value of the index portfolio jumps, although no investor has gained or lost anything. As with a split, the divisor absorbs the jump. The rule is always the same: the index value just after the change must equal its value just before.' },
      { formula: 'D_new = Total value after the change ÷ Index value before the change', name: 'Divisor after a change of constituents', vars: [['D_new', 'the new divisor']] },
      { worked: { title: 'Worked example: Dunmore out, Elmfield in', setup: 'At the end of Year 1 the market-cap index stands at 1,065 (total 106,500 million, divisor 100 million). Dunmore Drinks, worth 7,200, is removed. Elmfield Energy joins with 510 million shares at $35.',
        steps: [
          'Elmfield’s market cap: `510 × 35 = 17,850`',
          'New total: `106,500 − 7,200 + 17,850 = 117,150`',
          'New divisor: `117,150 ÷ 1,065 = **110**` million',
          'Check: `117,150 ÷ 110 = 1,065`, so there is no jump',
          'From here the index moves as usual. If a month later the four members are worth 119,350, the index is `119,350 ÷ 110 = 1,085`, a return of `1,085 ÷ 1,065 − 1 = **1.88%**`'
        ],
        answer: 'With the old divisor the index would have leapt to `117,150 ÷ 100 = 1,171.5`, a gain of 10% that nobody earned.' } },
      { p: 'The divisor of a cap-weighted index changes in the same way when a member issues new shares or buys back its own. It does not change for a share split, because the market cap is the same before and after.' },
      { h3: 'Why index changes move prices' },
      { p: 'Many funds copy popular indexes. When a change is announced, they must all buy the newcomer and sell the leaver on about the same day. Other traders know this and act first. So the price of an added share often rises, and that of a dropped share often falls, between the announcement and the change. The index funds pay for this without it ever showing in the index’s published return.' },
      { eg: 'It is like a school announcing that a particular calculator will be compulsory from Monday. The one shop that stocks it can charge more all weekend, though the calculator has not improved.' },
      { trap: 'Rebalancing changes weights; reconstitution changes members. A reconstitution usually leads to a rebalancing as well, but a rebalancing on its own never changes the list.' },
      { key: 'Rebalance to correct weights, reconstitute to correct membership, and change the divisor so that neither a split nor a swap of members moves the index.' }
    ] },

    { id: 'uses-types', h: 'What indexes are used for, and markets where they are hard to build', los: [4], blocks: [
      { p: 'Judging a manager is only one use. Once a reliable index exists, people find many jobs for it.' },
      { list: [
        '**Benchmark.** The yardstick for a manager’s results, as in this chapter.',
        '**Picture of a market.** A quick measure of how a market, sector or style is doing and of investors’ mood.',
        '**Basis for products.** Index funds and exchange-traded funds copy an index at low cost, and index futures and options pay out on its value.',
        '**Stand-in for the market.** Models that link a share’s return to "the market" use a broad index in place of it. You will meet this with beta in the portfolio chapters.',
        '**Stand-in for an asset class.** Planners use index histories to estimate the return and risk of shares, bonds or property when they split a client’s money between them.'
      ] },
      { p: 'The use should guide the choice. For a picture of what the average dollar in the market earned, choose float-adjusted cap weighting. A price-weighted index is a familiar headline but a poor benchmark. An equal or fundamental index is a suitable benchmark only for a manager who really invests in that way.' },
      { p: 'Equity indexes come in several types, such as broad market, multi-market, sector and style indexes. They are described in the equities chapter on issuance and trading. All of them rest on the choices you have just learned. Outside equities, the same choices become harder.' },
      { h3: 'Bonds' },
      { p: 'A **bond** is a loan that investors can trade. The lender receives regular interest and gets the money back on a fixed date. A company normally has one main type of share but may have dozens of bonds, which causes trouble for index builders.' },
      { list: [
        '**Too many, and always changing.** Bonds are repaid and new ones are issued all the time, so the index must be reconstituted often, commonly every month.',
        '**Hard to price.** Most bonds trade between dealers, not on an exchange, and many do not trade for days. Providers must estimate some prices.',
        '**Hard to copy.** A fund cannot buy every bond, so it holds a sample that behaves like the whole.',
        '**Weights reward debt.** Market-value weighting gives the largest weight to whoever has borrowed the most, which is not a sign of health.'
      ] },
      { eg: 'Suppose Norland’s government has bonds worth $600 billion and Sudland’s has $200 billion. Norland is 75% of a two-country index. If Norland now borrows another $200 billion, its weight rises to `800 ÷ 1,000 = 80%`. A lender who follows the index lends more to the country that has just become more indebted.' },
      { h3: 'Alternative investments' },
      { list: [
        '**Commodities** (oil, wheat, metals). The index usually holds futures contracts, not barrels or sacks, so its return can differ a lot from the change in the commodity’s price. There is no market cap to use, so providers choose weights by differing rules, and two indexes can disagree widely.',
        '**Property.** Buildings sell rarely. Indexes rely on valuers’ estimates or on pairs of sales of the same building, which makes returns look smoother than they are. Indexes of listed property companies avoid this but move with the stock market.',
        '**Hedge funds.** Funds report to index providers only if they want to. Weak funds stop reporting or never start, so the index tends to show better returns than investors really earned. This is known as **survivorship bias**.'
      ] },
      { trap: 'Do not assume that a smooth index means a low-risk asset. For property and hedge funds, smoothness often comes from estimated or stale prices.' },
      { key: 'An index can only be as good as its prices and its rules: easy for large shares, harder for bonds, and hardest for property and hedge funds.' }
    ] },

    { id: 'against-benchmark', h: 'Putting the portfolio next to its benchmark', los: [0, 3, 7], blocks: [
      { p: 'Now we can finish the job and judge the Harbour Fund. It invests in our four companies, so take the market-cap index of those companies as its benchmark. Before we compare, we check that the two returns are of the same kind.' },
      { list: [
        '**Time-weighted against the index.** An index has no deposits or withdrawals, so its return is time-weighted by nature.',
        '**Total return against total return.** The fund keeps the dividends it receives, so the index must include them too.',
        '**Same dates, same currency.** And say whether the fund’s return is before or after fees, as the previous chapter explained.'
      ] },
      { def: ['Excess return over the benchmark (active return)', 'The portfolio’s return minus the benchmark’s return for the same period. A positive figure means the portfolio did better.'] },
      { formula: 'R_A = R_P − R_B', name: 'Active return', vars: [['R_P', 'portfolio return'], ['R_B', 'benchmark return'], ['R_A', 'active return, also called excess return over the benchmark']] },
      { table: { caption: 'The Harbour Fund against the total return index', head: ['Year', 'Fund return', 'Index total return', 'Active return'], rows: [
        ['1', '20.00%', '9.21%', '10.79%'],
        ['2', '−10.00%', '−1.50%', '−8.50%'],
        ['3', '8.00%', '10.40%', '−2.40%'],
        ['Three-year growth', '16.64%', '18.76%', '−2.12%'],
        ['Per year (geometric)', '5.26%', '5.90%', '−0.63%']
      ] } },
      { p: 'The fund trailed its benchmark by about 0.63% a year (from unrounded figures: 5.265% less 5.898%). A brilliant first year was more than given back in the next two.' },
      { trap: 'Compare the fund with the price index and the verdict flips: 5.26% against 3.36% looks like a clear win. It is an illusion, because the fund’s return includes dividends and the price index leaves them out. Always ask which version of the index is being quoted.' },
      { tip: 'The words "excess return" have a second meaning in finance: the return above the risk-free rate, as in the first chapter. Read the question to see what is being subtracted.' },
      { h3: 'How steadily does it follow?' },
      { p: 'The average gap is one thing and its steadiness is another. The spread of active returns from period to period is called **tracking error** (or active risk). It is their **standard deviation**, the usual measure of how widely numbers scatter around their average. The chapter on the statistics of returns teaches it properly; here the aim is to see what it tells you.' },
      { formula: 'TE = √(Σ_(t=1)^n (R_(A,t) − R_avg)^2 ÷ (n − 1))', name: 'Tracking error', tex: 'TE = \\sqrt{\\frac{\\sum_{t=1}^{n} (R_{A,t} - \\bar{R}_A)^2}{n - 1}}', vars: [['R_(A,t)', 'active return in period t'], ['R_avg', 'average active return, written with a bar in the formula'], ['n', 'number of periods']] },
      { p: 'Compare the Harbour Fund with the Quayside Index Fund, whose only aim is to copy the same index. Quayside returned 9.05%, −1.62% and 10.27% in the three years.' },
      { worked: { title: 'Worked example: two very different trackers', setup: 'Find the average active return and the tracking error of each fund against the total return index.',
        steps: [
          'Quayside’s active returns: `9.05% − 9.21% = −0.16%`; `−1.62% − (−1.50%) = −0.12%`; `10.27% − 10.40% = −0.13%`',
          'Their average: `(−0.16% − 0.12% − 0.13%) ÷ 3 = −0.137%`',
          'Distances from the average: `−0.0233`, `0.0167` and `0.0067`. Square, add and divide by `n − 1 = 2`: `0.000867 ÷ 2 = 0.000433`',
          'Square root: `TE = **0.02%**`',
          'Harbour’s active returns average `(10.79% − 8.50% − 2.40%) ÷ 3 = −0.04%`. The same steps give `TE = √((117.217 + 71.628 + 5.585) ÷ 2) = √97.215 = **9.86%**`'
        ],
        answer: 'Quayside falls short by almost the same small amount every year, which is what fees and trading costs look like. Harbour’s average gap is tiny too, but its yearly result has little to do with the index.' } },
      { p: 'Neither figure is good or bad on its own. A client who pays for an index fund wants a tracking error close to zero. A client who pays for an active manager must accept some, because it is impossible to beat an index without differing from it. What matters is whether the active return has been worth it over a reasonable number of years, and three years is short.' },
      { h3: 'Back to Meera: whose doing was it?' },
      { p: 'Meera earned 2.72% a year while the index made 5.90%. The tools of this chapter split the gap into two parts that belong to different people. The differences come from unrounded figures.' },
      { table: { caption: 'From the index to Meera’s pocket (% a year)', head: ['Step', 'Return', 'Difference', 'Who is responsible'], rows: [
        ['Index, total return', '5.90%', '', 'The market'],
        ['Fund, time-weighted', '5.26%', '−0.63%', 'The manager'],
        ['Meera, money-weighted', '2.72%', '−2.54%', 'The timing of her own cash flows']
      ] } },
      { p: 'If you want to compare a money-weighted return with an index, put the investor’s own cash flows through the index first. It is the only fair way.' },
      { worked: { title: 'Worked example: Meera’s cash flows in the index', setup: 'Suppose she had made the same payments on the same dates, but into a fund earning exactly the index’s total return.',
        steps: [
          'Year 1: `10,000 × 1.0921 = 10,921`; add 8,000 to get 18,921',
          'Year 2: `18,921 × 0.985 = 18,637.19`; take out 3,000 to leave 15,637.19',
          'Year 3: `15,637.19 × 1.104 = **17,263.45**`',
          'The IRR of −10,000, −8,000, +3,000 and +17,263.45 is `**5.04%**` a year'
        ],
        answer: 'With identical timing the index would have left her with $17,263.45 instead of $16,200, and a money-weighted 5.04% instead of 2.72%. Her timing hurt far more in the volatile fund than it would have in the steadier index.' } },
      { trap: 'Never set a money-weighted portfolio return directly against a published index return. One contains the investor’s timing and the other does not.' },
      { key: 'Compare time-weighted with index, total return with total return; active return says how far apart they are, and tracking error says how steadily.' }
    ] }
  ],
  recap: [
    'A return is judged against a benchmark that is suitable, known in advance, clear, measurable and investable.',
    'The money-weighted return is the IRR of the investor’s cash flows, with money paid in as negative and the final value as positive.',
    'The time-weighted return cuts the period at every cash flow, links the subperiod returns by multiplying, and annualises only if the whole period is over a year.',
    'Adding money before a weak period pulls the money-weighted return below the time-weighted one; with no cash flows the two are equal.',
    'Use time-weighted to judge managers who do not control the cash flows, and money-weighted when they do or for the investor’s own result.',
    'An index is a paper portfolio divided by a divisor, shaped by target market, selection, weighting, rebalancing and reconstitution.',
    'A price index ignores income; a total return index reinvests it, so its return is never lower.',
    'Returns over several periods are chain-linked: multiply one plus each return, and never add percentages.',
    'Price weighting favours high-priced shares, and a split lowers the divisor and shifts the weights.',
    'Equal weighting favours small companies and needs the most frequent rebalancing.',
    'Market-cap weighting mirrors the market and rebalances itself but favours large and possibly overpriced shares; float adjustment counts only tradable shares.',
    'Fundamental weighting uses sales, earnings, dividends or book value and leans towards value shares.',
    'Rebalancing corrects weights and reconstitution changes members; the divisor is adjusted so that neither a split nor a swap moves the index.',
    'Compare a time-weighted portfolio return with a total return index; the difference is the active return, and its standard deviation is the tracking error.'
  ],
  formulas: [
    ['Money-weighted return (IRR)', 'Σ_(t=0)^T CF_t ÷ (1 + MWR)^t = 0'],
    ['Time-weighted return, linked', '1 + TWR_total = (1 + HPR₁) × (1 + HPR₂) × ... × (1 + HPR_n)'],
    ['Time-weighted return per year (Y years)', 'TWR = (1 + TWR_total)^(1/Y) − 1'],
    ['Index value', 'V = (Σ_(i=1)^N n_i × P_i) ÷ D'],
    ['Price return', 'PR = (V₁ − V₀) ÷ V₀'],
    ['Total return', 'TR = (V₁ − V₀ + Inc) ÷ V₀'],
    ['Index return from weights', 'R_I = Σ_(i=1)^N w_i × R_i'],
    ['Chain-linked index value', 'V_T = V₀ × (1 + R₁) × (1 + R₂) × ... × (1 + R_T)'],
    ['Price weight', 'w_i = P_i ÷ Σ_(j=1)^N P_j'],
    ['Equal weight', 'w_i = 1 ÷ N'],
    ['Market-cap weight', 'w_i = (Q_i × P_i) ÷ Σ_(j=1)^N (Q_j × P_j)'],
    ['Float-adjusted weight', 'w_i = (f_i × Q_i × P_i) ÷ Σ_(j=1)^N (f_j × Q_j × P_j)'],
    ['Fundamental weight', 'w_i = F_i ÷ Σ_(j=1)^N F_j'],
    ['New divisor', 'D_new = Total value after the change ÷ Index value before the change'],
    ['Active return', 'R_A = R_P − R_B'],
    ['Tracking error', 'TE = √(Σ_(t=1)^n (R_(A,t) − R_avg)^2 ÷ (n − 1))']
  ],
  glossary: [
    ['Benchmark', 'A standard of comparison for a portfolio, usually the return on an index of similar investments.'],
    ['Money-weighted return', 'The IRR of the investor’s cash flows; periods with more money invested count for more.'],
    ['Time-weighted return', 'The compound growth rate of one unit invested throughout, unaffected by deposits and withdrawals.'],
    ['Holding period return', 'The return over a stretch of time in which no money is added or withdrawn: gain plus income, divided by the start value.'],
    ['Security market index', 'A single number that tracks the value of a chosen group of securities.'],
    ['Constituent', 'A security that is a member of an index.'],
    ['Divisor', 'The number by which the value of the index portfolio is divided to give the index value; changed so that splits and swaps do not move the index.'],
    ['Price return index', 'An index that reflects price changes only.'],
    ['Total return index', 'An index that reflects price changes and reinvested income.'],
    ['Chain-linking', 'Combining returns over several periods by multiplying one plus each return.'],
    ['Price-weighted index', 'An index holding the same number of shares of each constituent, so high-priced shares dominate.'],
    ['Equal-weighted index', 'An index that gives each constituent the same weight at each rebalancing.'],
    ['Market capitalisation', 'Share price times the number of shares outstanding.'],
    ['Market float', 'Shares that ordinary investors can trade, leaving out long-term controlling holders.'],
    ['Fundamental-weighted index', 'An index weighted by a measure of company size other than price, such as earnings or sales.'],
    ['Share split', 'Replacing each share with several cheaper ones, leaving the company’s total value unchanged.'],
    ['Rebalancing', 'Bringing the weights of an index back to what its method requires.'],
    ['Reconstitution', 'Reviewing and changing the members of an index.'],
    ['Survivorship bias', 'Results that look too good because failed funds or companies have dropped out of the data.'],
    ['Active return', 'Portfolio return minus benchmark return; also called excess return over the benchmark.'],
    ['Tracking error', 'The standard deviation of active returns: how unsteadily a portfolio follows its benchmark.']
  ],
  checks: [
    ['-10000-8000/1.02+3000/1.02**2+16200/1.02**3', '305.99'],
    ['-10000-8000/1.03+3000/1.03**2+16200/1.03**3', '−113.91'],
    ['8000/1.02', '7,843.14'], ['3000/1.02**2', '2,883.51'], ['16200/1.02**3', '15,265.62'],
    ['8000/1.03', '7,766.99'], ['3000/1.03**2', '2,827.79'], ['16200/1.03**3', '14,825.29'],
    ['2+305.99/(305.99+113.91)', '2.73'],
    ['(()=>{let a=0,b=.2;for(let i=0;i<99;i++){const r=(a+b)/2;-10000-8000/(1+r)+3000/(1+r)**2+16200/(1+r)**3>0?a=r:b=r}return a*100})()', '2.72'],
    ['(()=>{let a=0,b=.2;for(let i=0;i<99;i++){const r=(a+b)/2;-10000-8000/(1+r)+3000/(1+r)**2+16200/(1+r)**3>0?a=r:b=r}return a*100})()', '2.72462'],
    ['10000*1.0272462', '10,272.46'], ['(10000*1.0272462+8000)*1.0272462', '18,770.32'],
    ['((10000*1.0272462+8000)*1.0272462-3000)*1.0272462', '16,200.00'],
    ['1.2*0.9*1.08', '1.1664'], ['(16200/15000*18000/20000*12000/10000)**(1/3)*100-100', '5.26'],
    ['(520/500*630/600-1)*100', '9.20'], ['(630-500-80)/500*100', '10.00'],
    ['(10800+8000)*1.08', '20,304'],
    ['(()=>{let a=0,b=.2;for(let i=0;i<99;i++){const r=(a+b)/2;-10000-8000/(1+r)**2+20304/(1+r)**3>0?a=r:b=r}return a*100})()', '5.79'],
    ['2.7246-5.2646', '−2.54'],
    ['Math.sqrt(45**2+4*40*98)', '133.06'], ['(-45+Math.sqrt(45**2+4*40*98))/80', '1.1008'], ['((-45+Math.sqrt(45**2+4*40*98))/80-1)*100', '10.08'],
    ['(47/40-1)*100', '17.50'], ['(98/92-1)*100', '6.52'], ['(Math.sqrt(47/40*49/46)-1)*100', '11.88'],
    ['1500*20+800*50+200*120+600*10', '100,000'], ['1500*23+800*48+200*132+600*12', '106,500'],
    ['1500*.5+800*2+200*1.2+600*.2', '2,710'],
    ['(.3*.15+.4*-.04+.24*.1+.06*.2)*100', '6.50'], ['(.3*.175+.24*.11+.06*.22)*100', '9.21'],
    ['1065*.96', '1,022.40'], ['1000*1.065*.96*1.08', '1,104.19'], ['1000*1.0921*.985', '1,075.72'], ['1000*1.0921*.985*1.104', '1,187.59'],
    ['(1.065*.96*1.08-1)*100', '10.42'], ['(1.0921*.985*1.104-1)*100', '18.76'],
    ['((1.065*.96*1.08)**(1/3)-1)*100', '3.36'], ['((1.0921*.985*1.104)**(1/3)-1)*100', '5.90'],
    ['1000*(1.0921*.985*1.104-1.065*.96*1.08)', '83.40'], ['(.985*1.104-1)*100', '8.74'],
    ['(23+48+132+12)/4', '53.75'], ['(215/200-1)*100', '7.50'], ['(15+.5+2+1.2+.2)/200*100', '9.45'],
    ['(23+48+66+12)/53.75', '2.7721'], ['149/4', '37.25'], ['(1-37.25/53.75)*100', '30.7'],
    ['132/215*100', '61.4'], ['66/149*100', '44.3'], ['156/(149/53.75)', '56.28'], ['(156/149-1)*100', '4.70'], ['226/4', '56.50'], ['(226/215-1)*100', '5.12'],
    ['(15-4+10+20)/4', '10.25'], ['(17.5+0+11+22)/4', '12.625'],
    ['2500*(1.15+.96+1.1+1.2)', '11,025'], ['2500*(1.15+.96+1.1+1.2)/4', '2,756.25'],
    ['2875-2756.25', '118.75'], ['3000-2756.25', '243.75'], ['2756.25-2400', '356.25'], ['2756.25-2750', '6.25'], ['118.75+243.75', '362.50'], ['362.5/11025*100', '3.3'],
    ['500/40000*100', '1.25'], ['500/6000*100', '8.33'],
    ['34500/106500*100', '32.4'], ['38400/106500*100', '36.1'], ['26400/106500*100', '24.8'], ['7200/106500*100', '6.8'],
    ['48/124*100', '38.7'],
    ['.6*1500*20+800*50+.75*200*120+600*10', '82,000'], ['.6*1500*23+800*48+.75*200*132+600*12', '86,100'], ['.6*750+1600+.75*240+120', '2,350'],
    ['18/82*100', '21.95'], ['40/82*100', '48.78'], ['6/82*100', '7.32'], ['(86100/82000-1)*100', '5.00'], ['(86100-82000+2350)/82000*100', '7.87'],
    ['.25*15-.625*4+.1*10+.025*20', '2.75'], ['.25*17.5+.1*11+.025*22', '6.025'], ['12.5/8', '1.5625'], ['40*12.5/8', '62.5'],
    ['106500-7200+510*35', '117,150'], ['117150/1065', '110'], ['119350/110', '1,085'], ['(1085/1065-1)*100', '1.88'], ['117150/100', '1,171.5'],
    ['(1.1664**(1/3)-1.1875932**(1/3))*100', '−0.63'], ['(1.1664**(1/3)-1)*100', '5.265'], ['(1.1875932**(1/3)-1)*100', '5.898'], ['16.64-18.759', '−2.12'],
    ['(-.16-.12-.13)/3', '−0.137'], ['-.16+.41/3', '−0.0233'], ['-.12+.41/3', '0.0167'], ['-.13+.41/3', '0.0067'],
    ['(.16**2+.12**2+.13**2)-.41**2/3', '0.000867'], ['Math.sqrt(((.16**2+.12**2+.13**2)-.41**2/3)/2)', '0.02'],
    ['(10.79-8.5-2.4)/3', '−0.04'], ['(10.79+.11/3)**2', '117.217'], ['(-8.5+.11/3)**2', '71.628'], ['(-2.4+.11/3)**2', '5.585'],
    ['Math.sqrt((10.79**2+8.5**2+2.4**2-.11**2/3)/2)', '9.86'], ['(10.79**2+8.5**2+2.4**2-.11**2/3)/2', '97.215'],
    ['18921*.985', '18,637.19'], ['((10000*1.0921+8000)*.985-3000)*1.104', '17,263.45'],
    ['(()=>{let a=0,b=.2;for(let i=0;i<99;i++){const r=(a+b)/2;-10000-8000/(1+r)+3000/(1+r)**2+17263.45/(1+r)**3>0?a=r:b=r}return a*100})()', '5.04']
  ]
});
