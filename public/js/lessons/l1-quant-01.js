/* Level I Quantitative Methods, Learning Module 1: Returns of Financial Assets and Instruments.
   Original teaching text written for this site. */
LESSON('r1-quant-01', {
  minutes: 85,
  why: 'Almost every question in finance comes down to two numbers: what did this investment earn, and what should it earn? This chapter teaches both from the ground up. You learn to turn money gains into returns for shares, bonds, property and other instruments, to join and average returns over time without fooling yourself, and to see how a required return is built from a risk-free rate, expected inflation and rewards for risk. The rest of the Level I curriculum uses these ideas constantly.',
  before: [],
  outcomes: [
    'Describe, compare and interpret returns on financial assets and instruments: where they come from, how they are measured over one or several periods, how they are averaged and how they are put on a yearly footing',
    'Describe, compare and interpret required rates of return, risk-free rates, risk premiums and inflation, and explain how they combine into the interest rates and returns seen in markets'
  ],
  sections: [
    { id: 'what-is-a-return', h: 'What a return is', los: [0], blocks: [
      { p: 'Suppose one friend tells you she made $5 on an investment and another says he made $2,000. Who did better? You cannot say yet. You need to know how much each of them put in, and for how long.' },
      { p: 'Say the first friend turned $50 into $55 in a year, and the second turned $40,000 into $42,000 in the same year. She earned 10 cents for each dollar invested; he earned 5 cents. Measured per dollar, she did twice as well.' },
      { def: ['Return', 'The gain or loss on an investment over a stated period, expressed as a fraction (usually a percentage) of the money invested at the start.'] },
      { p: 'Dividing by the starting amount removes the size of the investment, so a small holding and a large one can be compared fairly. The money gain itself is still useful (you pay bills with money, not percentages), but it is called a **profit** or gain, not a return.' },
      { h3: 'The two sources of return' },
      { p: 'Whatever you own, there are only two ways it can pay you. It can hand you cash while you hold it, such as a dividend, a coupon or rent. This is **income**. Or it can be worth more when you sell it than when you bought it. This is a **price change**, called a capital gain if it is positive and a capital loss if it is negative.' },
      { eg: 'Think of owning a mango tree. Each year’s fruit is income. If someone would now pay more for the tree itself than you paid, that is a capital gain. Your total reward is the fruit plus the rise in the value of the tree.' },
      { p: 'Add the two together and divide by the starting price, and you have the **holding period return (HPR)**. The holding period is simply the time between buying and selling (or between buying and the date you measure). It can be a day, a year or a decade.' },
      { formula: 'R = ((P_1 − P_0) + I_1) ÷ P_0', name: 'Holding period return', vars: [['R', 'holding period return'], ['P_0', 'price at the start of the period'], ['P_1', 'price at the end of the period'], ['I_1', 'income received during the period']], where: 'The formula treats the income as if it arrives at the end of the period.' },
      { p: 'You can split the formula into its two sources. The first part is the **price return** (also called the capital gains yield) and the second is the **income yield**.' },
      { formula: 'R = (P_1 − P_0) ÷ P_0 + I_1 ÷ P_0', name: 'Return = price return + income yield', vars: [['(P_1 − P_0) ÷ P_0', 'price return, positive or negative'], ['I_1 ÷ P_0', 'income yield (a dividend yield for a share)']] },
      { worked: { title: 'Worked example: Meera’s first year in Bluefern Foods', setup: 'Meera Rao buys one share of Bluefern Foods, an invented company, for $50.00. During the year she receives a $2.00 dividend. At the end of the year the share trades at $53.00. We will follow this share through the chapter.',
        steps: [
          'Price change: `$53.00 − $50.00 = $3.00`',
          'Add the income: `$3.00 + $2.00 = $5.00`',
          'Divide by the starting price: `5.00 ÷ 50.00 = 0.10 = **10%**`',
          'Split it: price return `3.00 ÷ 50.00 = 6%` and income yield `2.00 ÷ 50.00 = 4%`',
          'Check that the parts add up: `6% + 4% = 10%`'
        ],
        answer: 'Each dollar Meera invested grew to $1.10 over the year: 6 cents from the price and 4 cents from the dividend.' } },
      { p: 'She has not sold the share, yet the return still counts. A gain on something you still hold is an **unrealised** gain; once you sell, it is **realised**. Returns include both, because she could have sold at $53.00.' },
      { trap: 'Divide by the starting price, never the ending one. `5.00 ÷ 53.00 = 9.43%` looks plausible and is wrong. A second slip is to leave out the income and answer 6%, which is only the price return.' },
      { key: 'A return is gain per unit of money invested: price change plus income, divided by the starting price, over a stated period.' }
    ] },

    { id: 'by-instrument', h: 'Where returns come from in different instruments', los: [0], blocks: [
      { p: 'The formula never changes, but the mix of income and price change does. Knowing the mix tells you a lot about an investment before you see any numbers. We take the main instruments in turn.' },
      { h3: 'Shares' },
      { p: 'A **share** (also called equity or a stock) is a slice of ownership in a company. Its income is the **dividend**, cash that the company chooses to pay out. Nobody promises a dividend, and nobody promises the future price. Many young companies pay no dividend at all, so their whole return is price change.' },
      { h3: 'Bonds and money market instruments' },
      { p: 'A **bond** is a loan that can be bought and sold. The borrower (the issuer) promises regular interest, called the **coupon**, and repayment of the **face value** (also called par) at a set date, the maturity. The price moves in between, mostly because market interest rates move.' },
      { worked: { title: 'Worked example: one-year return on a bond', setup: 'A bond with a face value of 100 pays a coupon of 5 once a year. An investor buys it at 96.00. A year later the coupon has just been paid and the bond trades at 97.20.',
        steps: [
          'Price change: `97.20 − 96.00 = 1.20`',
          'Add the coupon: `1.20 + 5.00 = 6.20`',
          'Divide by the price paid: `6.20 ÷ 96.00 = **6.4583%**`',
          'Split it: income yield `5.00 ÷ 96.00 = 5.2083%`, price return `1.20 ÷ 96.00 = 1.2500%`'
        ],
        answer: 'The return is 6.4583%, not the 5% coupon rate, because the investor paid less than face value and the price also rose.' } },
      { trap: 'The coupon rate is not the return. The coupon is a fixed amount set on face value; the return depends on the price you paid and the price at the end. Pay 104.00 for the same bond and see it end at 103.00, and the return is only `(−1.00 + 5.00) ÷ 104.00 = 3.8462%`.' },
      { p: 'A **Treasury bill** is a very short loan to a government. It usually pays no coupon. You buy it below face value and receive face value at maturity, so all of the return is price change. Such an instrument is said to be sold **at a discount**.' },
      { worked: { title: 'Worked example: a bill bought at a discount', setup: 'A 182-day government bill with a face value of 100 is bought at 98.50 and held to maturity.',
        steps: [
          'Gain: `100 − 98.50 = 1.50`',
          'Holding period return: `1.50 ÷ 98.50 = **1.5228%**`'
        ],
        answer: 'The bill earns 1.5228% over 182 days. That is about half a year, so we cannot yet compare it with Meera’s one-year 10%. The section on annualising shows how to.' } },
      { h3: 'Property' },
      { p: 'A building pays **rent**, but the owner has running costs: repairs, insurance, property tax and empty months. Only what is left after these costs is income to the investor. The change in value comes from an estimate by a valuer (an **appraisal**) until the building is actually sold.' },
      { worked: { title: 'Worked example: return on a rented flat', setup: 'An investor pays $200,000 in cash for a flat. Over the year rent is $12,000 and running costs are $3,000. At year end the flat is valued at $206,000.',
        steps: [
          'Net income: `$12,000 − $3,000 = $9,000`',
          'Change in value: `$206,000 − $200,000 = $6,000`',
          'Return: `(9,000 + 6,000) ÷ 200,000 = **7.5%**`',
          'Split it: income yield `9,000 ÷ 200,000 = 4.5%`, price return `6,000 ÷ 200,000 = 3%`'
        ],
        answer: 'The flat earned 7.5%. Using the full $12,000 of rent would have overstated it at 9%.' } },
      { h3: 'Commodities and currencies' },
      { p: 'A **commodity** such as gold or wheat pays no income. It may even cost money to hold, because it has to be stored and insured. Its return is price change less those costs. Buy gold for $2,000, pay $10 for storage and insurance, and see it worth $2,120: the return is `(120 − 10) ÷ 2,000 = 5.5%`.' },
      { p: 'Holding a **foreign currency** has two sources of return: the interest you earn on the foreign deposit, and the change in the exchange rate. Because the interest is also converted back at the new exchange rate, the two effects multiply rather than add.' },
      { worked: { title: 'Worked example: a deposit in another currency', setup: 'A US investor converts $10,800 into euros at $1.08 per euro, earns 3% on the deposit for one year, and converts back at $1.10 per euro.',
        steps: [
          'Euros bought: `10,800 ÷ 1.08 = 10,000`',
          'Euros after interest: `10,000 × 1.03 = 10,300`',
          'Dollars at the end: `10,300 × 1.10 = $11,330`',
          'Return in dollars: `(11,330 − 10,800) ÷ 10,800 = **4.9074%**`',
          'Check by multiplying the growth in each part: `1.03 × (1.10 ÷ 1.08) − 1 = 4.9074%`'
        ],
        answer: 'About 3% came from interest and 1.85% from the stronger euro, plus a small amount from earning the currency gain on the interest too.' } },
      { h3: 'Derivatives' },
      { p: 'A **derivative** is a contract whose value depends on something else, such as a share price. You often pay little or nothing at the start, so "return" needs care: a return on what? The gain can be compared with the full value the contract controls, or with the cash actually put down. The answers can be very different.' },
      { eg: 'You agree to buy gold worth $200,000 at a future date and set aside $10,000 as a security deposit. Gold rises 2% and you gain $4,000. That is 2% of the contract’s value but 40% of the cash you put down. The next chapter covers this effect, called leverage.' },
      { table: { caption: 'Where the return comes from', head: ['Instrument', 'Income', 'Price change', 'How certain'], rows: [
        ['Share', 'Dividends, if declared', 'Resale price', 'Neither is promised'],
        ['Coupon bond', 'Coupons', 'Moves with interest rates; ends at face value', 'Promised, unless the issuer defaults'],
        ['Treasury bill', 'None', 'Discount to face value', 'Very high if held to maturity'],
        ['Property', 'Rent less running costs', 'Appraised, then sale price', 'Rent fairly steady; value estimated'],
        ['Commodity', 'None; storage costs', 'All of the return', 'Low'],
        ['Foreign deposit', 'Interest', 'Exchange rate', 'Interest known; exchange rate not'],
        ['Fund', 'Income passed on', 'Change in value per unit', 'Depends on what it holds']
      ] } },
      { key: 'Every instrument’s return is income plus price change over the starting price; what differs is the mix, and how certain each part is.' }
    ] },

    { id: 'reading-returns', h: 'Reading a return correctly', los: [0], blocks: [
      { p: 'A return is a small number that carries a lot of hidden wording. Before comparing two of them, check that they describe the same kind of thing.' },
      { h3: 'Looking back or looking forward' },
      { list: [
        '**Realised (historical) return.** What was actually earned over a past period. It is a fact.',
        '**Expected return.** A forecast of what will be earned, on average, over a future period. It is an opinion, better or worse supported.',
        '**Required return.** The least an investor would accept to make the investment, given its risk. It is a hurdle. The second half of this chapter builds it.'
      ] },
      { p: 'The same share can have a realised return of −8% last year, an expected return of 9.5% next year and a required return of 8.5%, with no contradiction. The three answer different questions.' },
      { h3: 'With income or without' },
      { p: 'A **total return** includes income. A **price return** does not. Share indices are often published both ways. If an index moves from 4,000 to 4,240 while its shares pay dividends worth 80 index points, the price return is `240 ÷ 4,000 = 6%` and the total return is `(240 + 80) ÷ 4,000 = 8%`. Over decades the gap becomes very large, so never compare one investment’s total return with another’s price return.' },
      { h3: 'Percent, percentage points and basis points' },
      { p: 'If a return goes from 4% to 5%, it has risen by 1 **percentage point**, not by 1%. (In relative terms it has risen by a quarter, or 25%.) To avoid confusion the market uses the **basis point**, written bp: one hundredth of a percentage point. So 1 percentage point is 100 bp, and 0.25% is 25 bp.' },
      { h3: 'Losses and gains are not mirror images' },
      { p: 'Lose 50% of $100 and you have $50. To get back to $100 you must gain $50 on $50, which is 100%. The loss was measured on a large base and the recovery on a small one. The bigger the loss, the worse the mismatch.' },
      { formula: 'Gain needed = 1 ÷ (1 − L) − 1', name: 'Gain needed to recover a loss', vars: [['L', 'the loss, as a positive decimal (0.20 for a 20% loss)']] },
      { fig: { type: 'bars', title: 'Gain needed to get back to where you started', unit: '%', items: [['After a 10% loss', 11.11], ['After a 20% loss', 25], ['After a 50% loss', 100], ['After an 80% loss', 400]], note: 'For the 20% loss: 1 ÷ (1 − 0.20) − 1 = 25%.' } },
      { p: 'There is also a floor. A share cannot fall below zero, so the worst holding period return on shares bought with your own money is −100%. There is no matching ceiling on the upside. That lopsidedness matters when you study the shape of return distributions later in the course.' },
      { h3: 'Always ask: over what period?' },
      { p: '"It returned 12%" means nothing without a time. Twelve per cent in a month is spectacular; over ten years it is poor. By custom, a return quoted with no period is a yearly one, but in an exam question always look for the stated period first.' },
      { key: 'Compare like with like: same period, same treatment of income, and past facts with past facts, not with forecasts or hurdles.' }
    ] },

    { id: 'chaining', h: 'Joining returns over several periods', los: [0], blocks: [
      { p: 'Meera keeps her share for another year. The second year goes badly. How do we combine a good year and a bad year into one figure for the whole two years?' },
      { p: 'The key is the **growth factor** (also called the return relative or wealth relative): 1 plus the return. It tells you what each $1 at the start has become by the end. A 10% return has a growth factor of 1.10. A return of −20% has a growth factor of `1 − 0.20 = 0.80`.' },
      { p: 'At the end of year 1 each dollar has become 1.10. In year 2 it is that 1.10, not the original dollar, that shrinks by 20%. So the growth factors multiply.' },
      { formula: '1 + R_total = (1 + R_1) × (1 + R_2) × ... × (1 + R_T)', name: 'Holding period return over several periods', vars: [['R_total', 'return over the whole time'], ['R_1', 'return in period 1, as a decimal'], ['R_T', 'return in the last period']], where: 'Subtract 1 at the end to turn the growth factor back into a return. Multiplying growth factors is called chaining or compounding the returns.' },
      { worked: { title: 'Worked example: Bluefern over two years', setup: 'Year 1 started at $50.00 and ended at $53.00 with a $2.00 dividend: 10%. In year 2 the price falls from $53.00 to $40.40, and another $2.00 dividend is paid at the end of the year. Find the two-year return.',
        steps: [
          'Year 2 return: `(40.40 − 53.00 + 2.00) ÷ 53.00 = −10.60 ÷ 53.00 = −20%`',
          'Growth factors: `1.10` and `0.80`',
          'Multiply: `1.10 × 0.80 = 0.88`',
          'Subtract 1: `0.88 − 1 = **−12%**`'
        ],
        answer: 'Over two years Meera lost 12%. Adding the returns, `10% − 20% = −10%`, would have understated the loss.' } },
      { h3: 'The hidden assumption: income is reinvested' },
      { p: 'Chaining assumes the year 1 dividend did not sit in a drawer. It was used to buy more of the same share at the year-end price. Let us check that this really gives −12%.' },
      { worked: { title: 'Worked example: checking the chain with share counts', setup: 'Meera owns 1 share. She uses the first $2.00 dividend to buy more Bluefern at $53.00.',
        steps: [
          'Extra shares bought: `2.00 ÷ 53.00 = 0.037736`, so she now owns `1.037736` shares',
          'At the end of year 2 each share is worth its price plus its dividend: `40.40 + 2.00 = $42.40`',
          'Her holding is worth `1.037736 × 42.40 = $44.00`',
          'Two-year return: `44.00 ÷ 50.00 − 1 = −12%`'
        ],
        answer: 'The same answer. If she had simply kept the first dividend as cash, she would have ended with `40.40 + 4.00 = $44.40`, a return of −11.2%, slightly better only because the price fell after she received it.' } },
      { p: 'The chain works for periods of any length, and they need not be equal. Three monthly returns chain to a quarter. A return for 7 months chains with one for the next 5 months to make a year.' },
      { p: 'Now stretch the story to four years, which the next sections use. In years 3 and 4 the total returns on Bluefern are 25% and 5%.' },
      { table: { caption: 'Bluefern’s total returns, and $10,000 invested at the start', head: ['Year', 'Return', 'Growth factor', 'Value at year end'], rows: [
        ['1', '10%', '1.10', '$11,000'],
        ['2', '−20%', '0.80', '$8,800'],
        ['3', '25%', '1.25', '$11,000'],
        ['4', '5%', '1.05', '$11,550']
      ] } },
      { p: 'The four growth factors multiply to `1.10 × 0.80 × 1.25 × 1.05 = 1.155`. The four-year return is 15.5%. Notice that years 2 and 3 cancel exactly: 0.80 times 1.25 is 1. A 20% loss needed a 25% gain to repair it, as the last section showed.' },
      { trap: 'Never add returns across time to get a total, and never multiply the raw percentages. Add 1 first, multiply, then take away 1. The order in which the returns arrive makes no difference to the total.' },
      { key: 'Across time, growth factors multiply: chain (1 + return) for every period, then subtract 1.' }
    ] },

    { id: 'arithmetic-mean', h: 'The arithmetic mean return', los: [0], blocks: [
      { p: 'Four returns are hard to hold in your head. An **average** (or mean) squeezes them into one. The trouble is that there are several averages, each answering a different question. We begin with the one you learned at school.' },
      { formula: 'Mean_A = (R_1 + R_2 + ... + R_T) ÷ T', name: 'Arithmetic mean return', vars: [['Mean_A', 'arithmetic mean'], ['R_1', 'return in period 1'], ['T', 'number of periods']], where: 'Add the returns and divide by how many there are.' },
      { worked: { title: 'Worked example: Bluefern’s arithmetic mean', setup: 'The four yearly returns are 10%, −20%, 25% and 5%.',
        steps: [
          'Add them, keeping the minus sign: `10 − 20 + 25 + 5 = 20`',
          'Divide by four: `20 ÷ 4 = **5%**`'
        ],
        answer: 'In a typical single year, Bluefern returned 5%.' } },
      { h3: 'What this 5% really means' },
      { p: 'The arithmetic mean treats each year as a separate event. Imagine an investor who puts exactly $10,000 into Bluefern at the start of every year, takes out any gain at year end and tops up any loss. The yearly gains are $1,000, −$2,000, $2,500 and $500. They total $2,000, an average of $500 a year, which is 5% of $10,000.' },
      { p: 'So the arithmetic mean is the average **one-period** return. If you believe the future will be like the past, it is the natural forecast for next year alone. It is also the right way to average **across assets at one point in time**: if you hold equal amounts of three funds that earned 4%, 6% and 11% this year, your portfolio earned `(4 + 6 + 11) ÷ 3 = 7%`.' },
      { h3: 'What it does not mean' },
      { p: 'It does not tell you how fast a buy-and-hold investment grew. If $10,000 had grown at 5% every year for four years it would now be `10,000 × 1.05⁴ = $12,155.06`. The real figure is $11,550. The arithmetic mean has overstated the growth.' },
      { eg: 'An extreme case makes it obvious. Your $100 doubles to $200 (a return of 100%), then halves to $100 (a return of −50%). The arithmetic mean is `(100 − 50) ÷ 2 = 25%` a year, yet you have made nothing at all.' },
      { h3: 'When one odd value spoils the average' },
      { p: 'An **outlier** is a value far away from the rest. The arithmetic mean feels it fully, because every value counts equally. First ask whether the outlier is an error (fix it) or a genuine event (it carries information about risk, so think hard before removing it). If you still want a typical figure that it does not dominate, there are two standard repairs.' },
      { list: [
        '**Trimmed mean.** Throw away a stated share of the highest and lowest values and average the rest. A 20% trimmed mean drops the top 10% and the bottom 10%.',
        '**Winsorised mean.** Keep the count the same, but replace the extreme values with the nearest value that is not extreme, then average.'
      ] },
      { worked: { title: 'Worked example: taming outliers', setup: 'Ten monthly returns, in order of size (%): −18, −1, 0, 1, 1, 2, 2, 3, 6, 26. Treat the top 10% and the bottom 10%, which is one value at each end.',
        steps: [
          'Plain mean: the values add to 22, so `22 ÷ 10 = **2.20%**`',
          'Trimmed: drop −18 and 26. The other eight add to 14, so `14 ÷ 8 = **1.75%**`',
          'Winsorised: change −18 to −1, and 26 to 6. The ten values now add to `14 − 1 + 6 = 19`, so `19 ÷ 10 = **1.90%**`'
        ],
        answer: 'The repaired means sit closer to what a typical month looked like. The plain mean was lifted by the single 26% month.' } },
      { trap: 'A trimmed mean divides by the smaller count that is left (8 here). A winsorised mean still divides by the full count (10), because values are replaced, not removed.' },
      { key: 'The arithmetic mean is the average return in a single period: use it for a one-period forecast or across assets, not for growth over time.' }
    ] },

    { id: 'geometric-mean', h: 'The geometric mean return', los: [0], blocks: [
      { p: 'The question a buy-and-hold investor asks is this: what one steady return, earned every year, would have taken me from the same start to the same finish? The answer is the **geometric mean return**.' },
      { p: 'Finding it follows directly from chaining. Over four years each dollar became 1.155. We want a steady growth factor which, multiplied by itself four times, also gives 1.155. That is the fourth root of 1.155.' },
      { formula: 'Mean_G = [(1 + R_1) × (1 + R_2) × ... × (1 + R_T)]^(1/T) − 1', name: 'Geometric mean return', vars: [['Mean_G', 'geometric mean'], ['R_1', 'return in period 1, as a decimal'], ['T', 'number of periods']], where: 'Raising to the power 1/T is the same as taking the T-th root.' },
      { worked: { title: 'Worked example: Bluefern’s geometric mean', setup: 'Use the same four returns: 10%, −20%, 25% and 5%.',
        steps: [
          'Turn returns into growth factors: `1.10`, `0.80`, `1.25`, `1.05`',
          'Multiply them: `1.10 × 0.80 × 1.25 × 1.05 = 1.155`',
          'Take the fourth root: `1.155^(1/4) = 1.036682`',
          'Subtract 1: `**3.6682%**`',
          'Check: `10,000 × 1.036682⁴ = $11,550`, the true ending value'
        ],
        answer: 'Bluefern’s bumpy ride was worth the same as a steady 3.6682% a year. The arithmetic mean said 5%.' } },
      { fig: { type: 'line', title: 'The bumpy path and the steady path end in the same place', x: 'Years since the start', y: 'Value of $10,000 invested', series: [{ name: 'Actual value', pts: [[0, 10000], [1, 11000], [2, 8800], [3, 11000], [4, 11550]] }, { name: 'Steady 3.6682%', pts: [[0, 10000], [1, 10366.8], [2, 10747.1], [3, 11141.3], [4, 11550]], dash: true }], note: 'The geometric mean is the steady rate that joins the first point to the last.' } },
      { h3: 'The shortcut with start and end values' },
      { p: 'If you know only the starting and ending values, with no money added or withdrawn, you do not need the yearly returns at all. The ratio of end to start is already the chained growth factor: `(11,550 ÷ 10,000)^(1/4) − 1 = 3.6682%`. Used this way, the measure is often called the **compound annual growth rate**.' },
      { tip: 'On a BA II Plus: enter 1.155, press the `y^x` key, enter 0.25, press equals, then subtract 1. Or use the time value keys: `N = 4`, `PV = −10,000`, PMT = 0, `FV = 11,550`, then compute I/Y. The minus sign on PV matters, because money goes out and then comes back.' },
      { h3: 'Two rules that stop mistakes' },
      { list: [
        '**Add 1 before you multiply.** You cannot take the root of raw returns. With a negative return in the list, the product may be negative and have no root. Growth factors are never negative for an investment you own outright.',
        '**One total loss wipes out everything.** If any single return is −100%, its growth factor is 0, the product is 0 and the geometric mean is −100%, however good the other years were. That is true to life: once your money is gone, later gains have nothing to work on.'
      ] },
      { key: 'The geometric mean is the steady compound rate that turns the actual starting value into the actual ending value.' }
    ] },

    { id: 'volatility-drag', h: 'Why the geometric mean is lower: volatility drag', los: [0], blocks: [
      { p: 'For Bluefern the arithmetic mean was 5% and the geometric mean 3.6682%. This was no accident. The geometric mean is **never above** the arithmetic mean, and the gap grows with how much the returns jump about. That jumping about is called **volatility**.' },
      { p: 'Compare three invented funds over two years. All three have an arithmetic mean of 5%.' },
      { table: { caption: 'Same arithmetic mean, different growth', head: ['Fund', 'Year 1', 'Year 2', 'Arithmetic mean', 'Growth of $1', 'Geometric mean'], rows: [
        ['Calm', '5%', '5%', '5%', '1.1025', '5.0000%'],
        ['Choppy', '15%', '−5%', '5%', '1.0925', '4.5227%'],
        ['Wild', '35%', '−25%', '5%', '1.0125', '0.6231%']
      ] } },
      { fig: { type: 'bars', title: 'Geometric mean of three funds that all average 5%', unit: '%', dp: 2, items: [['Calm', 5], ['Choppy', 4.52], ['Wild', 0.62]], note: 'The more the returns swing around 5%, the less the investor ends up with.' } },
      { h3: 'Why it happens, in algebra' },
      { p: 'Let the average growth factor be g and let the two years be above and below it by the same amount d. For the Wild fund, g is 1.05 and d is 0.30. The two growth factors are `g + d` and `g − d`. Multiply them out one step at a time:' },
      { worked: { title: 'Multiplying out two years of growth', steps: [
          'Start with `(g + d) × (g − d)`',
          'Multiply each term: `g² − g × d + d × g − d²`',
          'The two middle terms cancel, leaving `g² − d²`',
          'For the Wild fund: `1.05² − 0.30² = 1.1025 − 0.09 = 1.0125`',
          'For the Choppy fund: `1.05² − 0.10² = 1.1025 − 0.01 = 1.0925`'
        ],
        answer: 'Two steady years give `g²`. Any swing d takes away `d²`, whether the good year comes first or last. That loss is volatility drag.' } },
      { p: 'The common sense is the lopsidedness we met earlier: a fall shrinks the base on which the next rise is earned, so an equal-sized rise cannot repair it.' },
      { h3: 'A handy approximation' },
      { p: 'The usual measure of swing is the **variance**: the average of the squared distances from the mean. (Its square root is the standard deviation, taught in a later chapter.) The gap between the two means is roughly half the variance.' },
      { formula: 'Mean_G ≈ Mean_A − σ² ÷ 2', name: 'Geometric mean, approximately', vars: [['Mean_G', 'geometric mean return'], ['Mean_A', 'arithmetic mean return'], ['σ²', 'variance of the returns, in decimals']] },
      { worked: { title: 'Worked example: testing the approximation on Bluefern', setup: 'The mean is 5% and the returns are 10%, −20%, 25% and 5%.',
        steps: [
          'Distances from the mean: `0.05`, `−0.25`, `0.20`, `0.00`',
          'Square them: `0.0025`, `0.0625`, `0.0400`, `0.0000`',
          'Average the squares: `0.1050 ÷ 4 = 0.02625`, the variance',
          'Halve it: `0.02625 ÷ 2 = 0.013125`',
          'Subtract from the mean: `0.05 − 0.013125 = 0.036875`, or `**3.6875%**`'
        ],
        answer: 'Very close to the exact 3.6682%. It is a good check, and it shows what drives the gap: risk itself.' } },
      { h3: 'So which one is right?' },
      { p: 'Both are, for different questions. The arithmetic mean is the better guide to **one** future period. The geometric mean is the better summary of growth over **many** periods. When a fund advertises an "average return", ask which. If it is the arithmetic mean of a volatile fund, investors who stayed in earned less than the advert suggests.' },
      { trap: 'If an answer choice shows a geometric mean above the arithmetic mean, rule it out at once. The two are equal only when every return is identical.' },
      { key: 'Geometric mean ≤ arithmetic mean, equal only when returns never vary; the gap is roughly half the variance.' }
    ] },

    { id: 'harmonic-mean', h: 'The harmonic mean, and choosing between the averages', los: [0], blocks: [
      { p: 'Fill your car with $30 of fuel every week. When fuel is cheap, $30 buys many litres; when it is dear, it buys few. Over the year you bought more litres at low prices than at high ones, so the average price you paid per litre is lower than the plain average of the weekly prices.' },
      { p: 'The average that captures this is the **harmonic mean**. It suits any figure that is a rate per unit (price per share, price per unit of earnings) when the same amount of **money** goes into each.' },
      { formula: 'Mean_H = n ÷ (1 ÷ X_1 + 1 ÷ X_2 + ... + 1 ÷ X_n)', name: 'Harmonic mean', vars: [['Mean_H', 'harmonic mean'], ['X_1', 'first value, which must be above zero'], ['n', 'number of values']], where: 'In words: turn each value upside down, average those, then turn the result upside down again.' },
      { worked: { title: 'Worked example: average cost of regular investing', setup: 'Meera invests $1,200 in a fund at the start of each month for three months. The unit prices are $12, $15 and $20. What is her average cost per unit?',
        steps: [
          'Units bought: `1,200 ÷ 12 = 100`, `1,200 ÷ 15 = 80`, `1,200 ÷ 20 = 60`',
          'Total units: `100 + 80 + 60 = 240`',
          'Total spent: `3 × 1,200 = $3,600`',
          'Average cost: `3,600 ÷ 240 = **$15.00**`',
          'Now with the formula: `1 ÷ 12 + 1 ÷ 15 + 1 ÷ 20 = 0.2`, and `3 ÷ 0.2 = 15`'
        ],
        answer: 'The harmonic mean gives the true average cost, $15.00. The arithmetic mean of the prices, `(12 + 15 + 20) ÷ 3 = $15.67`, is too high because it ignores that she bought more units when they were cheap.' } },
      { p: 'Investing a fixed sum at regular intervals is called **cost averaging** (or dollar cost averaging). If instead Meera had bought the same **number of units** each month, the arithmetic mean would be the right average cost. The size of the $1,200 does not matter: it cancels out.' },
      { h3: 'Averaging ratios such as price to earnings' },
      { p: 'The **price-to-earnings ratio (P/E)** is a share’s price divided by the company’s yearly earnings per share: what you pay for $1 of earnings. Put $1,000 into a share with a P/E of 10 and $1,000 into one with a P/E of 40. The first $1,000 buys $100 of earnings and the second buys $25.' },
      { p: 'You have paid $2,000 for $125 of earnings, so your portfolio’s P/E is `2,000 ÷ 125 = 16`. The harmonic mean agrees: `2 ÷ (1 ÷ 10 + 1 ÷ 40) = 16`. The arithmetic mean says 25, pulled up by the one expensive share.' },
      { h3: 'How the three means line up' },
      { formula: 'Mean_H ≤ Mean_G ≤ Mean_A', name: 'Order of the three means', vars: [['Mean_H', 'harmonic mean'], ['Mean_G', 'geometric mean'], ['Mean_A', 'arithmetic mean']], where: 'This holds for any set of positive values. All three are equal only when every value is the same.' },
      { p: 'For the unit prices 12, 15 and 20, the harmonic mean is 15.00, the geometric mean is `(12 × 15 × 20)^(1/3) = 15.33` and the arithmetic mean is 15.67. When there are exactly **two** values, the arithmetic mean times the harmonic mean equals the geometric mean squared. For 10 and 40: `25 × 16 = 400` and `20² = 400`.' },
      { h3: 'Choosing between the three' },
      { p: 'You now have three averages. Exam questions often give you the data and leave the choice to you, so match the average to the question being asked, not to the look of the numbers.' },
      { table: { caption: 'Which average fits which question', head: ['The question', 'Average', 'Why'], rows: [
        ['What might next year’s return be, going by the past?', 'Arithmetic', 'One period, so no compounding'],
        ['What did a mix of equal holdings earn this year?', 'Arithmetic', 'Averages across assets at one time'],
        ['At what yearly rate did my investment grow over 10 years?', 'Geometric', 'Growth compounds over time'],
        ['What was my average cost, investing $500 a month?', 'Harmonic', 'Equal money buys unequal units'],
        ['What is the P/E of an equal-money portfolio?', 'Harmonic', 'Average of a price-per-unit ratio']
      ] } },
      { tip: 'Alphabetical order gives the ranking from high to low: Arithmetic, Geometric, Harmonic.' },
      { trap: 'The words decide it. "Invests the same amount each month" points to the harmonic mean. "Buys the same number of shares each month" points to the arithmetic mean.' },
      { key: 'One period or across assets: arithmetic. Growth through time: geometric. Equal money at different prices: harmonic, the lowest of the three.' }
    ] },

    { id: 'annualising', h: 'Annualising returns', los: [0], blocks: [
      { p: 'One investment earned 1.5228% in 182 days. A second earned 1.5% in 45 days. A third earned 9% over 18 months. Which did best? The periods differ, so the raw numbers cannot be compared. The usual cure is to restate each one as a yearly rate. This is **annualising**.' },
      { p: 'The logic is chaining again. If something earns 1% a month and keeps doing so, then after twelve months each dollar has been multiplied by 1.01 twelve times. That gives `1.01¹² − 1 = 12.6825%`, not 12%. The extra 0.6825% is the return earned on earlier returns.' },
      { formula: 'R_annual = (1 + R_period)^c − 1', name: 'Annualised return', vars: [['R_annual', 'annualised return'], ['R_period', 'return over the period you have'], ['c', 'how many such periods fit into one year']], where: 'For a period measured in days, `c = 365 ÷ days`. For months, `c = 12 ÷ months`.' },
      { table: { caption: 'The number of periods in a year, c', head: ['Your return covers', 'c'], rows: [
        ['One trading day', '252 (a common convention) or as the question states'],
        ['One week', '52'],
        ['One month', '12'],
        ['One quarter', '4'],
        ['100 calendar days', '`365 ÷ 100 = 3.65`'],
        ['18 months', '`12 ÷ 18 = 0.6667`'],
        ['5 years', '`1 ÷ 5 = 0.2`']
      ] } },
      { worked: { title: 'Worked example: ranking three investments', setup: 'Annualise the 182-day bill (1.5228%), the 45-day trade (1.5%) and the 18-month note (9%). Use a 365-day year.',
        steps: [
          'Bill: `c = 365 ÷ 182 = 2.0055`. Its growth factor is `100 ÷ 98.50`, so `(100 ÷ 98.50)^2.0055 − 1 = **3.0774%**`',
          'Trade: `c = 365 ÷ 45 = 8.1111`, so `1.015^8.1111 − 1 = **12.8358%**`',
          'Note: `c = 12 ÷ 18 = 0.6667`, so `1.09^0.6667 − 1 = **5.9134%**`'
        ],
        answer: 'The note had the largest raw return, but on a yearly footing the 45-day trade ranks first, the note second and the bill third.' } },
      { p: 'Look at the note. Its period is longer than a year, so c is below 1 and annualising makes the number **smaller**. For periods shorter than a year, a positive return gets larger. If the period is a whole number of years, annualising the total return is exactly the geometric mean: 15.5% over four years is `1.155^(1/4) − 1 = 3.6682%`.' },
      { h3: 'Going the other way' },
      { p: 'To turn a yearly return into a monthly one, undo the compounding: take the twelfth root. A yearly 8% is `1.08^(1/12) − 1 = 0.6434%` a month, not `8 ÷ 12 = 0.6667%`. Earning 0.6667% every month would compound to more than 8%.' },
      { tip: 'Calculator: for the trade, enter 1.015, press `y^x`, open a bracket, enter `365 ÷ 45`, close the bracket, press equals, subtract 1. Keep c unrounded in the calculator, because small roundings in the power show up in the answer.' },
      { h3: 'The assumption you are making' },
      { p: 'Annualising a short return assumes the same return can be earned again and again for the whole year. For a bill, that is a fair approximation. For a lucky week, it is fantasy. A share that jumps 5% in one week annualises to `1.05⁵² − 1 = 1,164.3%`, which nobody should expect. For this reason, professional performance standards do not allow a fund to annualise a record that is shorter than one year.' },
      { p: 'Losses annualise in the same way. A quarterly return of −3% becomes `0.97⁴ − 1 = −11.4707%`. This is a little less bad than `−3% × 4 = −12%`, because each later loss is taken on a smaller base.' },
      { trap: 'Multiplying the period return by the number of periods is the classic wrong answer, and it is usually one of the three choices. Another is turning c upside down: 18 months gives `12 ÷ 18`, not `18 ÷ 12`.' },
      { key: 'Annualise by compounding, (1 + period return) to the power c, minus 1; it makes periods comparable but assumes the return repeats.' }
    ] },

    { id: 'log-returns', h: 'Continuously compounded returns', los: [0], blocks: [
      { p: 'Interest can be added yearly, monthly or daily. Push this to the limit, adding a sliver of growth at every instant, and you reach **continuous compounding**. It sounds abstract, but it gives a version of return that is very easy to work with over time.' },
      { p: 'The tool is the **natural logarithm**, written ln (the LN key on your calculator). For our purpose you need two facts. First, ln undoes e to a power: if `e^r = 1.10`, then `r = ln(1.10)`. Second, ln turns multiplying into adding: `ln(a × b) = ln(a) + ln(b)`.' },
      { formula: 'r_c = ln(1 + R)', name: 'Continuously compounded return', vars: [['r_c', 'continuously compounded (log) return'], ['R', 'holding period return, as a decimal']], where: 'With no income, `1 + R` is just the end price over the start price, so `r_c = ln(P_1 ÷ P_0)`. To go back: `R = e^(r_c) − 1`.' },
      { worked: { title: 'Worked example: Bluefern in log returns', setup: 'Convert the four yearly returns 10%, −20%, 25% and 5%, and add them up.',
        steps: [
          'Year 1: `ln(1.10) = 9.5310%`',
          'Year 2: `ln(0.80) = −22.3144%`',
          'Year 3: `ln(1.25) = 22.3144%`',
          'Year 4: `ln(1.05) = 4.8790%`',
          'Add: `9.5310 − 22.3144 + 22.3144 + 4.8790 = **14.4100%**`',
          'Convert back: `e^0.144100 − 1 = 15.5%`, the four-year return we found by chaining'
        ],
        answer: 'Log returns add across time where ordinary returns must be multiplied. Years 2 and 3 now cancel visibly: a 20% loss and a 25% gain are the same size in log terms.' } },
      { p: 'The log return is always below the ordinary return, except when both are zero: 9.5310% against 10%, and −22.3144% against −20%. For small returns the two are nearly the same. For large ones the gap is wide.' },
      { tip: 'Calculator: enter 1.10 and press LN to get 0.095310. To go back, enter 0.095310 and press 2ND then LN (the `e^x` function), then subtract 1.' },
      { trap: 'Take the log of the growth factor, not of the return: `ln(1.10)`, never `ln(0.10)`.' },
      { p: 'Later chapters use log returns to model prices and to simulate them, because sums are easier to handle than products. Here it is enough to convert both ways and to know that they add over time.' },
      { key: 'The continuously compounded return is `ln(1 + R)`; it is a little below the ordinary return and simply adds up across periods.' }
    ] },

    { id: 'three-readings', h: 'Interest rates: one number, three readings', los: [1], blocks: [
      { p: 'So far we have measured returns after the event. Now turn to the other half of the chapter: the return an investor **asks for** beforehand. It begins with an everyday choice.' },
      { p: 'A trusted neighbour owes you $10,000 today and asks to pay you in a year instead. You would not accept $10,000 then. You would have to wait, and you could have used the money meanwhile. Suppose you decide that $10,600 in a year is just enough to make you indifferent. Then your interest rate is `600 ÷ 10,000 = 6%`.' },
      { def: ['Interest rate', 'A rate of return that links amounts of money paid at different dates. It is the price of time (and of risk) expressed as a percentage per period.'] },
      { p: 'That one figure, 6%, can be read in three ways. They are the same number seen from three sides.' },
      { list: [
        '**Required rate of return.** The minimum return you need before you will part with the money: at least 6%, or no deal.',
        '**Discount rate.** The rate that turns a future amount into today’s money: `10,600 ÷ 1.06 = $10,000`. The higher the rate, the less a future payment is worth now.',
        '**Opportunity cost.** What you give up by choosing one use of money over the next best one of similar risk. Spend the $10,000 today and you forgo the $600.'
      ] },
      { eg: 'Leaving $5,000 in an account that pays nothing, when a similar account pays 4%, costs you $200 a year. No bill arrives, but the cost is real. That is opportunity cost.' },
      { worked: { title: 'Worked example: using a required return to accept or reject', setup: 'A borrower offers a note that pays $10,600 in one year, for a price of $10,000. For a borrower this risky, Meera requires 8%.',
        steps: [
          'Return offered: `10,600 ÷ 10,000 − 1 = 6%`',
          'Compare: 6% is below the required 8%, so she declines at this price',
          'The most she would pay is the future amount discounted at 8%: `10,600 ÷ 1.08 = **$9,814.81**`'
        ],
        answer: 'Any price up to $9,814.81 gives her 8% or more. Paying more than that gives her less than she requires.' } },
      { p: 'Notice the direction. A **higher** required return means a **lower** price today for the same future cash. This see-saw between required return and price runs through bonds, shares and property alike.' },
      { h3: 'Who sets market rates?' },
      { p: 'No single investor does. Rates settle where the money that savers want to lend matches the money that borrowers want to use. The rate you see in the market is therefore the required return of the investor who is only just persuaded to lend. Central banks strongly influence the shortest rates.' },
      { trap: 'If a question describes "the return forgone on the best alternative", the answer is opportunity cost. If it describes "the rate used to find the present value", it is the discount rate. If it describes "the minimum return to accept the investment", it is the required rate.' },
      { key: 'An interest rate is at once a required return, a discount rate and an opportunity cost; raise it, and the price of any fixed future payment falls.' }
    ] },

    { id: 'risk-free-inflation', h: 'The risk-free rate and inflation', los: [1], blocks: [
      { p: 'Why does the neighbour have to pay you anything at all? Take away every risk for a moment. Assume that repayment is certain and prices in the shops never change. You would still ask for something, simply because having things now is better than having them later. That pure reward for waiting is the **real risk-free rate**.' },
      { def: ['Real risk-free rate', 'The interest rate on a completely safe loan for one period if no inflation were expected. It reflects how strongly people prefer spending now to spending later.'] },
      { p: 'In life, prices do change. **Inflation** is a general rise in the prices of goods and services, usually measured by the yearly change in the cost of a typical household basket. It eats away at what a sum of money will buy, which is called its **purchasing power**.' },
      { eg: 'A basket of groceries costs $100 today. With 2.5% inflation it costs $102.50 in a year. A $100 note kept in a drawer still says $100, but it now buys only `100 ÷ 1.025 = 97.56%` of the basket. After ten such years it buys `100 ÷ 1.025¹⁰ = 78.12%`.' },
      { p: 'A lender therefore wants two things: the reward for waiting, plus enough extra to cover the inflation expected over the life of the loan. Together they make the **nominal risk-free rate**. "Nominal" means measured in money; "real" means measured in what the money buys.' },
      { formula: '1 + r_nominal = (1 + r_real) × (1 + π_e)', name: 'Nominal and real rates (exact)', vars: [['r_nominal', 'nominal risk-free rate'], ['r_real', 'real risk-free rate'], ['π_e', 'expected inflation']], where: 'This link is named after the economist Irving Fisher. For low rates the simpler version is close: `r_nominal ≈ r_real + π_e`.' },
      { worked: { title: 'Worked example: building the nominal risk-free rate', setup: 'In the invented country of Norvale the one-year real risk-free rate is 1.0% and inflation is expected to be 2.5%.',
        steps: [
          'To buy one basket now you need $100. For lending it, you want 1.01 baskets in a year',
          'Each basket will then cost $102.50, so you need `1.01 × 102.50 = $103.525`',
          'Exact nominal rate: `1.01 × 1.025 − 1 = **3.525%**`',
          'Approximate rate: `1.0% + 2.5% = **3.5%**`'
        ],
        answer: 'The simple sum misses only 0.025 percentage points here. That is why market rates are normally described as a sum of parts.' } },
      { h3: 'When the approximation fails' },
      { p: 'The gap grows when rates are high. With a nominal rate of 12% and inflation of 9%, subtracting gives 3%, but the exact real rate is `1.12 ÷ 1.09 − 1 = 2.7523%`. If the answer choices are close together, use the exact form and **divide**.' },
      { h3: 'Expected inflation and actual inflation' },
      { p: 'A lender can only build in the inflation they **expect**. If actual inflation turns out higher, the lender loses purchasing power and the borrower gains. Suppose you lend at the 3.5% nominal rate and inflation then comes in at 5%. Your real return is `1.035 ÷ 1.05 − 1 = −1.4286%`. You have more dollars and can buy less with them. If inflation comes in lower than expected, the lender wins.' },
      { p: 'So real returns can be negative even on a safe loan. It also explains why market rates usually rise when people start to expect higher inflation: lenders ask for more nominal interest to protect the same real reward.' },
      { h3: 'What counts as "risk-free" in practice?' },
      { p: 'Nobody can buy a perfectly riskless asset, so we use the closest thing: short-dated bills of a government that borrows in its own currency and is trusted to repay. Default is very unlikely, the bills are easy to sell, and they mature so soon that their price barely moves. Their yield is therefore close to the **nominal** risk-free rate: real rate plus expected inflation.' },
      { list: [
        '**Match the currency.** The risk-free rate for cash flows in rupees is a rupee rate, not a dollar one. Different currencies have different expected inflation, so they have different nominal rates.',
        '**Match the horizon.** For a long project, analysts often use a long-dated government bond yield instead of a bill.',
        '**Know what the term leaves out.** "Risk-free" means free of default. A nominal government bond held to maturity pays every dollar promised, but nobody promises what those dollars will buy.'
      ] },
      { worked: { title: 'Worked example: a higher rate is not always a better one', setup: 'Country X offers 9% on safe one-year bills with 7% expected inflation. Country Y offers 5% with 2% expected inflation.',
        steps: [
          'Real rate in X: `1.09 ÷ 1.07 − 1 = **1.8692%**`',
          'Real rate in Y: `1.05 ÷ 1.02 − 1 = **2.9412%**`'
        ],
        answer: 'Savers in Y are rewarded better in goods, although X shows the bigger number. Much of X’s 9% only makes up for rising prices.' } },
      { p: 'Some governments also issue **inflation-linked bonds**, whose payments rise with a price index. Because inflation is taken care of separately, their yield is close to a real rate. The difference between the yield on an ordinary government bond and that on a linked one of the same maturity is a rough guide to the inflation investors expect.' },
      { trap: 'Read the label. "Real risk-free rate" excludes inflation. "Nominal risk-free rate", and in practice "the Treasury bill rate", already includes expected inflation. Adding inflation again on top of a bill rate counts it twice.' },
      { key: 'Nominal risk-free rate ≈ real risk-free rate + expected inflation; the exact link multiplies, and actual inflation decides the real return you end up with.' }
    ] },

    { id: 'risk-premiums', h: 'Risk premiums: how an interest rate is built', los: [1], blocks: [
      { p: 'Lend to a trusted government for a year and you get the nominal risk-free rate. Lend to a struggling retailer for ten years, through a bond that hardly anyone trades, and you would want a good deal more. Each extra worry adds a slice to the rate. A slice paid for bearing a risk is a **risk premium**.' },
      { formula: 'r = Real risk-free rate + Inflation premium + Default premium + Liquidity premium + Maturity premium', name: 'The building blocks of an interest rate', vars: [['r', 'required return on a debt security (approximate sum)']], where: 'The first two blocks together are the nominal risk-free rate.' },
      { list: [
        '**Inflation premium.** Compensation for the average inflation expected until the loan matures.',
        '**Default risk premium.** Compensation for the chance that the borrower pays late, pays less or does not pay at all. It is close to zero for the safest governments and larger for weaker companies.',
        '**Liquidity premium.** Compensation for the risk of having to accept less than fair value if you need to sell quickly. It is larger for small, rarely traded issues.',
        '**Maturity premium.** Compensation for the greater price swings of longer loans when market rates change.'
      ] },
      { eg: 'A house and a gold coin may both be worth a lot, but only one can be sold this afternoon at a fair price. The house is illiquid. If a bond is like the house, buyers want a higher return before they will own it.' },
      { h3: 'Why longer maturity means more risk' },
      { p: 'Suppose required rates jump by 1 percentage point. Take two government bonds that each make a single payment of 100: one is due in 1 year and the other in 10 years.' },
      { worked: { title: 'Worked example: the same rate rise, two maturities', setup: 'The 1-year rate goes from 3.5% to 4.5%, and the 10-year rate from 4.7% to 5.7%.',
        steps: [
          '1-year price before: `100 ÷ 1.035 = 96.6184`. After: `100 ÷ 1.045 = 95.6938`',
          'Change: `95.6938 ÷ 96.6184 − 1 = **−0.96%**`',
          '10-year price before: `100 ÷ 1.047¹⁰ = 63.1732`. After: `100 ÷ 1.057¹⁰ = 57.4447`',
          'Change: `57.4447 ÷ 63.1732 − 1 = **−9.07%**`'
        ],
        answer: 'The long bond lost more than nine times as much. Neither borrower became less safe, so this is maturity (interest rate) risk alone, and lenders usually want to be paid for it.' } },
      { h3: 'Pulling the premiums out of market yields' },
      { p: 'We never see premiums directly; we see total rates. To isolate one, compare two securities that are **alike in every way but one**. The difference in their rates is the premium for that one feature.' },
      { table: { caption: 'Yields in Norvale’s debt market', head: ['Security', 'Issuer', 'Maturity', 'Liquidity', 'Default risk', 'Yield'], rows: [
        ['1', 'Government', '1 year', 'High', 'None', '3.5%'],
        ['2', 'Government', '10 years', 'High', 'None', '4.7%'],
        ['3', 'Kestrel Rail', '10 years', 'High', 'Low', '6.5%'],
        ['4', 'Kestrel Rail', '10 years', 'Low', 'Low', '7.1%'],
        ['5', 'Quarry Retail', '10 years', 'Low', 'High', '8.4%']
      ] } },
      { worked: { title: 'Worked example: isolating each premium', setup: 'Recall that Norvale’s real risk-free rate is 1.0%. Use the approximate (additive) method.',
        steps: [
          'Security 1 has no default, liquidity or maturity premium to speak of: `3.5% − 1.0% = 2.5%` is the **inflation premium**',
          '2 against 1, only maturity differs: `4.7% − 3.5% = 1.2%` is the 10-year **maturity premium**',
          '3 against 2, only the issuer’s safety differs: `6.5% − 4.7% = 1.8%` is Kestrel’s **default premium**',
          '4 against 3, only liquidity differs: `7.1% − 6.5% = 0.6%` is the **liquidity premium**',
          '5 against 4, only default risk differs: `8.4% − 7.1% = 1.3%` more default premium, so Quarry’s is `1.8% + 1.3% = 3.1%`'
        ],
        answer: 'Kestrel’s illiquid bond is now fully explained: `1.0 + 2.5 + 1.2 + 1.8 + 0.6 = 7.1%`.' } },
      { fig: { type: 'bars', title: 'What makes up the 7.1% yield on Kestrel’s illiquid 10-year bond', unit: '%', dp: 1, items: [['Real risk-free rate', 1.0], ['Inflation premium', 2.5], ['Maturity premium', 1.2], ['Default premium', 1.8], ['Liquidity premium', 0.6]], note: 'The five blocks add up to 7.1%.' } },
      { p: 'This example assumes that inflation is expected to average 2.5% over both one year and ten. If people expected it to pick up later, part of the 1.2% gap between securities 1 and 2 would be extra expected inflation, not a reward for risk.' },
      { worked: { title: 'Worked example: putting limits on an unknown rate', setup: 'Kestrel plans a liquid 5-year bond. Between what two yields should it fall? Assume its default premium stays at 1.8% and that the maturity premium rises steadily with maturity.',
        steps: [
          'The lowest it can be uses the 1-year maturity premium of zero: `3.5% + 1.8% = 5.3%`',
          'The highest uses the 10-year maturity premium: that is security 3, at 6.5%',
          'Five years lies between one and ten'
        ],
        answer: 'The yield should fall between 5.3% and 6.5%. Exam questions often ask for a range in this way, and the method is always the same: find the two securities that bracket the unknown one.' } },
      { trap: 'Before subtracting, check that only one feature changes. Taking security 4 minus security 2 mixes default and liquidity together: 2.4% is not a premium for either one alone.' },
      { key: 'An interest rate is the real risk-free rate plus premiums for inflation, default, illiquidity and maturity; isolate one by comparing securities that differ only in that.' }
    ] },

    { id: 'risky-assets', h: 'Required and expected returns on shares and other risky assets', los: [1, 0], blocks: [
      { p: 'The same thinking works for assets with no promised payments. Shareholders are paid last. Employees, suppliers, lenders and the tax office all come first, and shareholders keep whatever remains, which may be nothing. For taking that position they need a larger reward.' },
      { formula: 'Required return = Risk-free rate + Risk premium', name: 'Required return on a risky asset', vars: [['Risk-free rate', 'nominal rate in the same currency and for a similar horizon'], ['Risk premium', 'extra return demanded for the asset’s risk']] },
      { def: ['Equity risk premium', 'The extra return, above a risk-free rate, that investors require for holding a broad basket of shares instead of a safe asset.'] },
      { p: 'With a risk-free rate of 3.5% and an equity risk premium of 5.0%, investors require about 8.5% on a typical Norvale share. A riskier company needs more and a steadier one less. How to measure that company by company is the job of the portfolio chapters.' },
      { table: { caption: 'Required returns in Norvale: more risk, more return demanded', head: ['Asset', 'Required return', 'Premium over 3.5%', 'Main reasons'], rows: [
        ['1-year government bill', '3.5%', '0.0%', 'The safe starting point'],
        ['10-year government bond', '4.7%', '1.2%', 'Maturity'],
        ['Kestrel 10-year bond, liquid', '6.5%', '3.0%', 'Maturity, default'],
        ['Rented property', '7.5%', '4.0%', 'Illiquidity, uncertain rent and value'],
        ['Broad share basket', '8.5%', '5.0%', 'Paid last, volatile profits'],
        ['Small company shares', '11.0%', '7.5%', 'As above, plus size and illiquidity']
      ] } },
      { h3: 'Required against expected: the investment decision' },
      { p: 'The required return says what you need. The expected return says what you think you will get at **today’s price**. Buy when expected is at or above required; pass when it is below.' },
      { worked: { title: 'Worked example: is Bluefern worth buying now?', setup: 'Four years on, Bluefern trades at $48.00. Meera expects a dividend of $2.16 and a price of $50.40 in one year. She requires 8.5%.',
        steps: [
          'Expected return: `(50.40 − 48.00 + 2.16) ÷ 48.00 = 4.56 ÷ 48.00 = **9.5%**`',
          'Compare: 9.5% is above 8.5%, so the share is attractive to her',
          'Cash expected in a year: `50.40 + 2.16 = $52.56`',
          'Value at her required return: `52.56 ÷ 1.085 = **$48.44**`, which is above the $48.00 price',
          'Suppose risk rises and she now needs 10%: `52.56 ÷ 1.10 = **$47.78**`, which is below the price, so she would pass'
        ],
        answer: 'Comparing returns and comparing prices always give the same verdict. A higher required return cuts what the share is worth, though the expected cash has not changed.' } },
      { p: 'This is why share and bond prices often fall together when interest rates rise or when investors become nervous. The risk-free rate or the risk premium goes up, required returns rise, and today’s prices must drop until buyers can expect the higher return.' },
      { h3: 'Premiums are expected, not guaranteed' },
      { p: 'A risk premium is what investors demand **in advance**. The realised return can land far from it. If shares were certain to beat bills, they would not be risky and nobody would need a premium. A year in which shares lose 15% does not mean the premium was negative. It means the risk showed up.' },
      { p: 'Because the premium cannot be seen, it is often estimated from history: the average past return on shares less the average past return on safe assets. If Norvale’s shares averaged 9.2% a year and its bills 3.4%, the historical premium is `9.2% − 3.4% = 5.8%`. Such estimates change with the years chosen and with the kind of average used, so treat them as rough.' },
      { h3: 'Adding up or multiplying up' },
      { p: 'We have been adding blocks. The exact version compounds them, as it did for inflation. For a broad share basket with a 1.0% real rate, 2.5% inflation and a 5.0% premium, adding gives 8.5% and compounding gives `1.01 × 1.025 × 1.05 − 1 = 8.7013%`. Use the sum unless the question gives a compound formula or asks for a precise figure.' },
      { trap: 'If an asset’s expected return is **above** its required return, it is underpriced (cheap). If expected is **below** required, it is overpriced. Many candidates reverse these. Think: a low price makes the future return high.' },
      { key: 'Required return = risk-free rate + risk premium; compare it with the expected return at today’s price to decide, and remember that realised returns can differ from both.' }
    ] },

    { id: 'putting-together', h: 'Putting it together: reading one investment from every side', los: [0, 1], blocks: [
      { p: 'Here is a complete case that uses the main tools in one place. Dev, a colleague of Meera, bought units in the invented Lakeshore Balanced Fund three years ago with $20,000 and reinvested all income.' },
      { table: { caption: 'Lakeshore Balanced Fund and its surroundings', head: ['Year', 'Fund total return', 'Inflation', 'One-year bill rate at the start of the year'], rows: [
        ['1', '14%', '2%', '3%'],
        ['2', '−6%', '4%', '3%'],
        ['3', '10%', '3%', '4%']
      ] } },
      { worked: { title: 'Worked example: what Dev earned', setup: 'Find the total return, both averages, the average inflation rate and the average reward over bills.',
        steps: [
          'Chain the fund returns: `1.14 × 0.94 × 1.10 = 1.178760`, a three-year return of **17.8760%**',
          'Ending value: `20,000 × 1.178760 = $23,575.20`',
          'Arithmetic mean: `(14 − 6 + 10) ÷ 3 = **6.0000%**`',
          'Geometric mean: `1.178760^(1/3) − 1 = **5.6352%**`, lower, as it must be',
          'Chain inflation: `1.02 × 1.04 × 1.03 = 1.092624`, which averages `1.092624^(1/3) − 1 = 2.9968%` a year',
          'Chain bills: `1.03 × 1.03 × 1.04 = 1.103336`, which averages `1.103336^(1/3) − 1 = 3.3323%` a year',
          'Reward over bills, geometric: `5.6352% − 3.3323% = **2.3029%**` a year'
        ],
        answer: 'Dev’s money grew at a steady-equivalent 5.6352% a year. Purchasing power grew too, because that beats average inflation of about 3%.' } },
      { worked: { title: 'Worked example: was it enough?', setup: 'At the start Dev judged that the fund’s risk deserved a premium of 3 percentage points over bills, which then paid 3%.',
        steps: [
          'Required return at the start: `3% + 3% = 6%` a year',
          'Value needed after three years at 6%: `20,000 × 1.06³ = $23,820.32`',
          'Actual value: `$23,575.20`',
          'Shortfall: `23,820.32 − 23,575.20 = **$245.12**`'
        ],
        answer: 'The fund fell slightly short of the hurdle, even though its arithmetic mean was exactly 6%. For growth over time the geometric mean is the honest comparison.' } },
      { p: 'Does the shortfall prove that Dev made a mistake? No. His decision rested on an expected return, and one three-year outcome is a small sample of what could have happened. Whether a manager did well is judged against a suitable benchmark, which has its own chapter.' },
      { h3: 'A checklist for any question on returns' },
      { list: [
        '**Period.** Over what time is the return measured, and are the periods equal?',
        '**Contents.** Is income included? Is it before or after inflation?',
        '**Direction.** Is the question about the past (realised), a forecast (expected) or a hurdle (required)?',
        '**Average.** One period, growth over time, or equal money at different prices?',
        '**Arithmetic.** Growth factors first, then the power or root, then subtract 1.'
      ] },
      { p: 'The next chapter takes this return and refines it: weighting by when money went in, and stripping out fees, tax, inflation and borrowing.' },
      { key: 'Measure the past with chained returns and the geometric mean, judge the future with required against expected returns, and never mix the two.' }
    ] }
  ],
  recap: [
    'A return is price change plus income, divided by the starting price, over a stated period.',
    'Shares, bonds, property, commodities and currencies differ in the mix of income and price change and in how certain each is.',
    'A coupon rate is not a return: the price paid and the ending price matter too.',
    'Over several periods, multiply the growth factors (1 + return) and subtract 1; this assumes that income is reinvested.',
    'The arithmetic mean describes one typical period; the geometric mean is the steady rate that explains actual growth over many.',
    'The geometric mean is never above the arithmetic mean, and the gap is roughly half the variance of the returns.',
    'The harmonic mean gives the average cost when equal sums are invested at different prices, and it is the lowest of the three means.',
    'Annualise by raising (1 + period return) to the number of periods in a year, and remember that this assumes the return repeats.',
    'Continuously compounded returns are natural logs of growth factors, and they add up across time.',
    'An interest rate can be read as a required return, a discount rate or an opportunity cost.',
    'The nominal risk-free rate combines the real risk-free rate and expected inflation; the exact link multiplies growth factors.',
    'Debt yields add premiums for inflation, default, liquidity and maturity, each isolated by comparing two securities that differ in one feature only.',
    'Risky assets need a risk premium over the risk-free rate; buy when the expected return at today’s price is at least the required return.',
    'When required returns rise, today’s prices fall, all else equal.'
  ],
  formulas: [
    ['Holding period return', 'R = ((P_1 − P_0) + I_1) ÷ P_0'],
    ['Multi-period return', 'R_total = (1 + R_1) × (1 + R_2) × ... × (1 + R_T) − 1'],
    ['Gain needed to recover a loss', '1 ÷ (1 − L) − 1'],
    ['Arithmetic mean', 'Mean_A = (R_1 + R_2 + ... + R_T) ÷ T'],
    ['Geometric mean', 'Mean_G = [(1 + R_1) × (1 + R_2) × ... × (1 + R_T)]^(1/T) − 1'],
    ['Geometric mean, approximately', 'Mean_G ≈ Mean_A − σ² ÷ 2'],
    ['Harmonic mean', 'Mean_H = n ÷ (1 ÷ X_1 + 1 ÷ X_2 + ... + 1 ÷ X_n)'],
    ['Order of the means', 'Mean_H ≤ Mean_G ≤ Mean_A'],
    ['Annualised return', 'R_annual = (1 + R_period)^c − 1'],
    ['Continuously compounded return', 'r_c = ln(1 + R)'],
    ['Nominal and real rates (exact)', '1 + r_nominal = (1 + r_real) × (1 + π_e)'],
    ['Building blocks of an interest rate', 'r = Real risk-free rate + Inflation premium + Default premium + Liquidity premium + Maturity premium'],
    ['Required return on a risky asset', 'Required return = Risk-free rate + Risk premium']
  ],
  glossary: [
    ['Holding period return', 'Price change plus income over a period, divided by the starting price.'],
    ['Price return', 'The part of a return that comes from the change in price alone.'],
    ['Income yield', 'Income received over a period divided by the starting price.'],
    ['Total return', 'A return that includes both price change and income.'],
    ['Growth factor', 'One plus the return: what each unit of money becomes by the end of the period.'],
    ['Arithmetic mean return', 'The sum of the returns divided by their number; the average single-period return.'],
    ['Geometric mean return', 'The steady compound rate that gives the same ending value as the actual returns.'],
    ['Harmonic mean', 'The count of values divided by the sum of their reciprocals; the average cost when equal sums are invested.'],
    ['Cost averaging', 'Investing the same sum of money at regular intervals whatever the price.'],
    ['Trimmed mean', 'A mean taken after removing a stated share of the highest and lowest values.'],
    ['Winsorised mean', 'A mean taken after replacing extreme values with the nearest value that is not extreme.'],
    ['Annualised return', 'A return for any period restated as the yearly rate it would compound to.'],
    ['Continuously compounded return', 'The natural logarithm of the growth factor.'],
    ['Basis point', 'One hundredth of a percentage point.'],
    ['Required rate of return', 'The minimum return an investor will accept, given the risk.'],
    ['Discount rate', 'The rate used to turn a future amount into its value today.'],
    ['Opportunity cost', 'The value given up by choosing one course of action over the best alternative.'],
    ['Real risk-free rate', 'The rate on a safe loan if no inflation were expected: the pure reward for waiting.'],
    ['Nominal risk-free rate', 'The real risk-free rate combined with expected inflation.'],
    ['Default risk premium', 'Extra return for the chance that a borrower does not pay as promised.'],
    ['Liquidity premium', 'Extra return for the risk of selling below fair value in a hurry.'],
    ['Maturity premium', 'Extra return for the larger price swings of longer-dated debt.'],
    ['Equity risk premium', 'Extra return over a risk-free rate that investors require for holding shares.']
  ],
  checks: [
    ['(53-50+2)/50*100', '10%'], ['(53-50)/50*100', '6%'], ['5/53*100', '9.43%'],
    ['(97.2+5)/96*100-100', '6.4583%'], ['5/96*100', '5.2083%'], ['1.2/96*100', '1.2500%'], ['(103+5)/104*100-100', '3.8462%'],
    ['(100/98.5-1)*100', '1.5228%'], ['((206000+12000-3000)/200000-1)*100', '7.5%'], ['(12000+6000)/200000*100', '9%'], ['(2120-10)/2000*100-100', '5.5%'],
    ['10800/1.08*1.03*1.1', '11,330'], ['(10800/1.08*1.03*1.1/10800-1)*100', '4.9074%'], ['(1.10/1.08-1)*100', '1.85%'], ['4000/10000*100', '40%'],
    ['(4240+80)/4000*100-100', '8%'], ['(1/0.9-1)*100', '11.11'], ['(1/0.8-1)*100', '25%'], ['(1/0.5-1)*100', '100%'], ['(1/0.2-1)*100', '400'],
    ['((40.4+2)/53-1)*100', '−20%'], ['(55/50*42.4/53-1)*100', '−12%'], ['2/53', '0.037736'], ['(1+2/53)*42.4', '44.00'], ['(44.4/50-1)*100', '−11.2%'],
    ['11550/10000', '1.155'], ['10000*1.1*0.8*1.25*1.05', '11,550'], ['10000*1.1*0.8', '8,800'],
    ['(10-20+25+5)/4', '5%'], ['(1000-2000+2500+500)/4/10000*100', '5%'], ['(4+6+11)/3', '7%'], ['10000*Math.pow(1.05,4)', '12,155.06'], ['(100-50)/2', '25%'],
    ['Math.exp(Math.log(1.155)/4)', '1.036682'], ['(Math.exp((Math.log(1.1)+Math.log(0.8)+Math.log(1.25)+Math.log(1.05))/4)-1)*100', '3.6682%'],
    ['1.05*1.05', '1.1025'], ['1.15*0.95', '1.0925'], ['1.35*0.75', '1.0125'], ['(Math.sqrt(1.15*0.95)-1)*100', '4.5227%'], ['(Math.sqrt(1.35*0.75)-1)*100', '0.6231%'],
    ['(0.0025+0.0625+0.04)/4', '0.02625'], ['5-0.02625/2*100', '3.6875%'],
    ['3600/(1200/12+1200/15+1200/20)', '15.00'], ['(12+15+20)/3', '15.67'], ['1/12+1/15+1/20', '0.2'], ['Math.cbrt(12*15*20)', '15.33'], ['2/(1/10+1/40)', '16'], ['2000/(1000/10+1000/40)', '16'],
    ['(-18-1+0+1+1+2+2+3+6+26)/10', '2.20%'], ['(-1+0+1+1+2+2+3+6)/8', '1.75%'], ['(-1-1+0+1+1+2+2+3+6+6)/10', '1.90%'],
    ['(Math.pow(1.01,12)-1)*100', '12.6825%'], ['365/182', '2.0055'], ['(Math.exp(Math.log(100/98.5)*365/182)-1)*100', '3.0774%'], ['365/45', '8.1111'], ['(Math.exp(Math.log(1.015)*365/45)-1)*100', '12.8358%'], ['(Math.cbrt(1.09*1.09)-1)*100', '5.9134%'], ['12/18', '0.6667'],
    ['(Math.pow(1.08,1/12)-1)*100', '0.6434%'], ['8/12', '0.6667%'], ['(Math.pow(1.05,52)-1)*100', '1,164.3%'], ['(Math.pow(0.97,4)-1)*100', '−11.4707%'],
    ['Math.log(1.1)*100', '9.5310%'], ['Math.log(0.8)*100', '−22.3144%'], ['Math.log(1.25)*100', '22.3144%'], ['Math.log(1.05)*100', '4.8790%'], ['Math.log(1.155)*100', '14.4100%'], ['(Math.exp(0.1441)-1)*100', '15.5%'],
    ['600/10000*100', '6%'], ['10600/1.06', '10,000'], ['10600/1.08', '9,814.81'], ['5000*0.04', '200'],
    ['100/1.025', '97.56%'], ['100/Math.pow(1.025,10)', '78.12%'], ['1.01*102.5', '103.525'], ['(1.01*1.025-1)*100', '3.525%'], ['(1.12/1.09-1)*100', '2.7523%'], ['(1.035/1.05-1)*100', '−1.4286%'], ['(1.09/1.07-1)*100', '1.8692%'], ['(1.05/1.02-1)*100', '2.9412%'],
    ['100/1.035', '96.6184'], ['100/1.045', '95.6938'], ['(1.035/1.045-1)*100', '−0.96%'], ['100/Math.pow(1.047,10)', '63.1732'], ['100/Math.pow(1.057,10)', '57.4447'], ['(Math.pow(1.047/1.057,10)-1)*100', '−9.07%'],
    ['4.7-3.5', '1.2%'], ['6.5-4.7', '1.8%'], ['7.1-6.5', '0.6%'], ['8.4-7.1', '1.3%'], ['8.4-7.1+6.5-4.7', '3.1%'], ['1+2.5+1.2+1.8+0.6', '7.1%'], ['3.5+1.8', '5.3%'], ['7.1-4.7', '2.4%'],
    ['(52.56/48-1)*100', '9.5%'], ['52.56/1.085', '48.44'], ['52.56/1.1', '47.78'], ['9.2-3.4', '5.8%'], ['(1.01*1.025*1.05-1)*100', '8.7013%'],
    ['1.14*0.94*1.1', '1.178760'], ['20000*1.14*0.94*1.1', '23,575.20'], ['(14-6+10)/3', '6.0000%'], ['(Math.cbrt(1.14*0.94*1.1)-1)*100', '5.6352%'], ['1.02*1.04*1.03', '1.092624'], ['(Math.cbrt(1.092624)-1)*100', '2.9968%'], ['1.03*1.03*1.04', '1.103336'], ['(Math.cbrt(1.103336)-1)*100', '3.3323%'],
    ['(Math.cbrt(1.14*0.94*1.1)-Math.cbrt(1.103336))*100', '2.3029%'], ['20000*Math.pow(1.06,3)', '23,820.32'], ['20000*(Math.pow(1.06,3)-1.17876)', '245.12']
  ]
});
