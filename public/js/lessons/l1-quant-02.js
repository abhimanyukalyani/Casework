/* Level I Quantitative Methods, Learning Module 2: Types of Financial Returns.
   Original teaching text written for this site. */
LESSON('r1-quant-02', {
  minutes: 75,
  why: 'Ask five people what a fund returned last year and you can get five different numbers, all correct. One is before fees, one after tax, one after inflation, one is in another currency and one belongs to an investor who borrowed. This chapter teaches you to calculate each kind of return, to turn one kind into another, and to spot when two returns cannot fairly be compared. Every later topic, from bond yields to portfolio risk and fund performance, uses these returns as raw material.',
  before: ['r1-quant-01'],
  outcomes: [
    'Calculate and interpret the return on different instruments (shares, bonds, bills, short positions) and split it into price change and income',
    'Calculate and interpret changes in financial indicators such as price indices, inflation indices, yields and exchange rates, and convert a foreign return into the investor’s own currency',
    'Put returns earned over different periods on the same yearly footing, and convert a rate from one compounding frequency to another',
    'Calculate continuously compounded returns, explain why they add up over time, and convert them to and from ordinary returns',
    'Calculate and compare gross and net returns, pre-tax and after-tax returns, and nominal and real returns',
    'Derive and calculate the return on a leveraged investment and explain when borrowing helps and when it hurts',
    'Choose the kind of return that fits the question being asked and compare investments like for like'
  ],
  sections: [
    { id: 'many-returns', h: 'One investment, many correct returns', los: [0, 6], blocks: [
      { p: 'Think about your salary. Your contract says one number. Your payslip, after tax, says a smaller one. If prices have gone up since your last rise, what you can actually buy with it is smaller again. None of these numbers is wrong. Each answers a different question.' },
      { p: 'Investment returns work in the same way. A **return** is the gain or loss on an investment as a percentage of the money put in. The words around it (gross, net, after-tax, real, leveraged) tell you which costs and effects have been counted. This chapter takes those words one at a time.' },
      { p: 'The basic building block comes from the previous chapter: the **holding period return**, the total gain over the whole time you held the investment, divided by what you paid. The gain has two parts: the change in price and any income received along the way.' },
      { formula: 'R = ((P₁ − P₀) + I₁) ÷ P₀', name: 'Holding period return', vars: [['P₀', 'price paid at the start'], ['P₁', 'price at the end'], ['I₁', 'income received during the period, such as dividends or interest, taken here as arriving at the end']] },
      { worked: { title: 'Worked example: the running case, Nadia and the Larkfield fund', setup: 'Nadia puts $10,000 into the Larkfield Equity Fund, an invented fund that owns company shares. After one year, before any fee is charged, her holding is worth $10,800 and the fund has also earned $300 of dividends for her.',
        steps: [
          'Price change: `$10,800 − $10,000 = $800`',
          'Price return: `800 ÷ 10,000 = 8.00%`',
          'Income return: `300 ÷ 10,000 = 3.00%`',
          'Total return: `8.00% + 3.00% = **11.00%**`'
        ],
        answer: 'Before fees, tax and inflation, each $1 became $1.11. We will strip things out of this 11.00% all through the chapter.' } },
      { def: ['Growth factor', '1 plus the return, written as a decimal. A return of 11% has a growth factor of 1.11, and a return of −6% has a growth factor of 0.94. Money is multiplied by its growth factor.'] },
      { p: 'The growth factor is the most useful habit in this chapter. Whenever effects happen one on top of another (year after year, or a share return on top of a currency change), you multiply growth factors and take away 1 at the end.' },
      { table: { caption: 'The questions this chapter answers', head: ['Question', 'Kind of return'], rows: [
        ['How did the investments themselves do?', 'Gross return'],
        ['What reached the investor?', 'Net return'],
        ['What is left after the tax authority is paid?', 'After-tax return'],
        ['How much more can the investor buy?', 'Real return'],
        ['What did it earn in my own currency?', 'Domestic-currency return'],
        ['What did borrowing do to the result?', 'Leveraged return']
      ] } },
      { tip: 'If a question or a report gives a return with no other words around it, read it as a nominal return before tax. That is the usual convention.' },
      { key: 'A return is a gain divided by the money put in; the words around it tell you which costs and effects have been counted.' }
    ] },

    { id: 'instruments', h: 'Returns on different kinds of instrument', los: [0], blocks: [
      { p: 'The holding period return formula works for almost anything you can buy. What changes from one instrument to the next is where the gain comes from. Some pay mostly income, some pay only through price, and some make money when the price falls.' },
      { table: { caption: 'Where the return comes from', head: ['Instrument', 'Price part', 'Income part'], rows: [
        ['Ordinary share', 'Change in share price', 'Dividends'],
        ['Coupon bond', 'Change in bond price', 'Coupon interest'],
        ['Treasury bill or other discount instrument', 'Face value minus the lower purchase price', 'None'],
        ['Rental property', 'Change in property value', 'Rent, less running costs'],
        ['Gold or another commodity held directly', 'Change in price', 'None (storage is a cost)'],
        ['Bank deposit', 'None', 'Interest']
      ] } },
      { h3: 'A coupon bond' },
      { p: 'A bond is a loan that investors can trade. A **coupon** is the interest it pays. Bond prices are normally quoted per 100 of **face value**, the amount repaid at maturity. If you sell before maturity, you may get more or less than you paid.' },
      { worked: { title: 'Worked example: a bond held for one year', setup: 'Nadia buys a bond at 101.00, receives a coupon of 4.50 at the end of the year, and sells at once for 103.20.',
        steps: [
          'Price change: `103.20 − 101.00 = 2.20`',
          'Total gain: `2.20 + 4.50 = 6.70`',
          'Holding period return: `6.70 ÷ 101.00 = **6.6337%**`',
          'Split: price return `2.20 ÷ 101.00 = 2.1782%` and income return `4.50 ÷ 101.00 = 4.4554%`, which add to 6.6337% apart from rounding'
        ],
        answer: 'The income return is 4.4554%, not the 4.50% coupon rate, because she paid 101 and not 100.' } },
      { trap: 'Divide by the price paid, not by the face value and not by the selling price. The return on a bond is not its coupon rate unless you buy at 100 and sell at 100.' },
      { h3: 'A discount instrument' },
      { p: 'A **Treasury bill** is a short-term loan to a government that pays no coupon. Instead you buy it for less than its face value and receive the full face value at maturity. The whole return is the price rise.' },
      { worked: { title: 'Worked example: a 90-day bill', setup: 'A bill with a face value of $100 costs $98.50 and matures in 90 days.',
        steps: [
          'Gain: `100 − 98.50 = 1.50`',
          'Holding period return: `1.50 ÷ 98.50 = **1.5228%**` over 90 days'
        ],
        answer: 'That is a 90-day return, not a yearly one. A later section turns it into a yearly rate. Money markets also quote bills in special ways of their own, covered in Fixed Income.' } },
      { h3: 'A short position' },
      { p: 'To **sell short** is to borrow a share, sell it, and hope to buy it back more cheaply before returning it. You gain when the price falls. If the company pays a dividend while you are short, you must pay that amount to the lender, so income is a cost to you.' },
      { formula: 'R_short = ((P₀ − P₁) − I₁) ÷ P₀', name: 'Return on a short sale, relative to the sale price', vars: [['P₀', 'price at which the borrowed share was sold'], ['P₁', 'price paid to buy it back'], ['I₁', 'dividend passed on to the lender']], where: 'This ignores the fee for borrowing the share and any interest on cash held as security.' },
      { worked: { title: 'Worked example: shorting a share', setup: 'A trader sells a borrowed share at $40, pays the lender a $1 dividend, and buys the share back at $34.',
        steps: [
          'Gain on price: `40 − 34 = 6`',
          'Less the dividend passed on: `6 − 1 = 5`',
          'Return: `5 ÷ 40 = **12.50%**`'
        ],
        answer: 'The share’s own buyer over the same period lost: `(34 − 40 + 1) ÷ 40 = −12.50%`. The short seller’s return is the mirror image.' } },
      { p: 'A buyer can lose at most 100%, because a price cannot fall below zero. A short seller has no such floor. If the $40 share rises to $100, the short seller loses `60 ÷ 40 = 150%` of the sale price.' },
      { key: 'One formula fits every instrument: price change plus income, divided by the starting price; a short position simply reverses the signs.' }
    ] },

    { id: 'indicators', h: 'Returns and changes for indicators', los: [1], blocks: [
      { p: 'An **indicator** is a number that tracks a market or an economy but is not itself something you can own: a share index, a consumer price index, an interest rate or an exchange rate. You can work out its percentage change exactly as you would a return, but you must be careful about what the answer means.' },
      { h3: 'Share indices: price return and total return' },
      { p: 'An **index** boils a whole group of securities down to one number. A **price index** tracks only the prices. A **total return index** also assumes that all dividends are put straight back into the index. How indices are built is the subject of the next chapter; here we need only the returns.' },
      { worked: { title: 'Worked example: the same market, two indices', setup: 'Over a year, an invented market’s price index goes from 4,000 to 4,320. Its total return index goes from 8,000 to 8,880.',
        steps: [
          'Price return: `4,320 ÷ 4,000 − 1 = **8.00%**`',
          'Total return: `8,880 ÷ 8,000 − 1 = **11.00%**`',
          'Difference: `11.00% − 8.00% = 3.00%`, the part that came from dividends'
        ],
        answer: 'The market returned 11.00%. News reports usually quote the price index, so they leave out dividends.' } },
      { trap: 'Do not compare a fund’s total return with a price index. The fund’s number includes dividends and the index’s does not, so the fund looks better than it was. Larkfield’s gross 11.00% only matched this market; it did not beat it by 3%.' },
      { p: 'Index points are not returns either. "The market rose 320 points" means nothing until you know the starting level: 320 points on 4,000 is 8%, while 320 points on 40,000 is only 0.8%.' },
      { h3: 'Consumer prices: the inflation rate' },
      { p: 'A **consumer price index** tracks the cost of a typical basket of household goods and services. Its percentage change is the **inflation rate**. If the index moves from 240.0 to 247.2 over the year, inflation is `247.2 ÷ 240.0 − 1 = 3.00%`. We will use that 3.00% later to work out what Nadia’s money can really buy.' },
      { h3: 'Yields: percentage points, not per cent' },
      { p: 'An interest rate is already a percentage, which causes trouble. Say the yield on 10-year government bonds goes from 4.00% to 4.50%. It rose by 0.50 **percentage points**, or 50 **basis points** (one basis point is 0.01 of a percentage point). You could also say it rose by `0.50 ÷ 4.00 = 12.5%` of its old level. Both are true, and neither is a return that anyone earned.' },
      { worked: { title: 'Worked example: a rise in yield is not a gain', setup: 'An investor holds a 10-year bond that pays no coupon and repays 100 at maturity. Its price is 100 discounted at the yield for ten years. The yield jumps from 4.00% to 4.50% overnight.',
        steps: [
          'Price before: `100 ÷ 1.04^10 = 67.5564`',
          'Price after: `100 ÷ 1.045^10 = 64.3928`',
          'Return: `64.3928 ÷ 67.5564 − 1 = **−4.68%**`'
        ],
        answer: 'The indicator went up and the investor lost 4.68%. Bond prices fall when yields rise, because the fixed payment is worth less today.' } },
      { trap: '"The rate rose by 0.5%" is ambiguous. From 4.00%, does it end at 4.50% or at 4.02%? Careful writers, and careful exam answers, say percentage points or basis points when they mean 4.00% to 4.50%.' },
      { key: 'An indicator’s percentage change is calculated like a return, but check what it leaves out (dividends) and whether anyone could have earned it (nobody earns a change in yield).' }
    ] },

    { id: 'currency', h: 'Returns in a foreign currency', los: [1], blocks: [
      { p: 'Suppose you go on holiday, change some spare money into the local currency and leave it in a deposit there. When you bring it home, two things matter: the interest it earned and what the foreign currency is worth by then. An overseas investment is the same. You earn the return on the asset and the return on the currency.' },
      { p: 'An exchange rate is an indicator, but it is also a price: the price of one unit of a foreign currency in your own money. If you hold foreign money, a change in that price is a real gain or loss to you.' },
      { def: ['Local-currency return and domestic-currency return', 'The local-currency return is what the asset earned in the currency it is priced in. The domestic-currency return is what the investor earned after turning everything back into home money.'] },
      { formula: '1 + R_DC = (1 + R_FC) × (1 + R_FX)', name: 'Return in the investor’s own currency', vars: [['R_DC', 'return in the investor’s domestic currency'], ['R_FC', 'return on the asset in its own (foreign) currency'], ['R_FX', 'percentage change in the value of the foreign currency, priced in domestic currency']] },
      { worked: { title: 'Worked example: a euro investor in a dollar fund', setup: 'Luca lives in the euro area. He holds a US dollar fund that returns 10.00% in dollars. One dollar costs €0.900 at the start of the year and €0.855 at the end. He starts with $10,000.',
        steps: [
          'Starting value in euros: `10,000 × 0.900 = 9,000`',
          'Ending value in dollars: `10,000 × 1.10 = 11,000`',
          'Ending value in euros: `11,000 × 0.855 = 9,405`',
          'Return in euros: `9,405 ÷ 9,000 − 1 = **4.50%**`',
          'Check with the formula. Currency return: `0.855 ÷ 0.900 − 1 = −5.00%`. Then `1.10 × 0.95 − 1 = 4.50%`'
        ],
        answer: 'The fund made 10.00% but the dollar lost 5.00% against the euro, so Luca keeps 4.50%.' } },
      { h3: 'Why not simply add 10% and −5%?' },
      { p: 'Adding gives 5.00%, which is close but wrong. Multiply the brackets out to see the gap: `(1 + R_FC)(1 + R_FX) − 1 = R_FC + R_FX + R_FC × R_FX`. The last piece here is `0.10 × (−0.05) = −0.50%`. It is there because the currency fell on the profit as well as on the original money.' },
      { trap: 'Check which way round the exchange rate is quoted. The formula needs the price of one unit of the FOREIGN currency. If Luca is told that one euro bought $1.1111 and now buys $1.1696, that is the euro rising 5.26%. The dollar’s change is found by turning the quotes over: `1.1111 ÷ 1.1696 − 1 = −5.00%`.' },
      { tip: 'If a quote confuses you, forget the formula. Convert the starting amount into home money, convert the ending amount into home money, and divide. It always works.' },
      { key: 'A foreign investment earns two returns, one on the asset and one on the currency, and they multiply: `(1 + R_FC) × (1 + R_FX) − 1`.' }
    ] },

    { id: 'annualising', h: 'Putting returns on a yearly footing', los: [2], blocks: [
      { p: 'A runner who does 5 km in 25 minutes and one who does 8 km in 44 minutes are hard to compare until you turn both into the same unit, such as minutes per km. Returns earned over 90 days, 18 months and 5 years need the same treatment. Turning a return into a yearly rate is called **annualising**.' },
      { p: 'The logic is compounding. If money grows by some factor over a period, and there are c such periods in a year, then a year of the same growth multiplies the money by that factor c times.' },
      { formula: 'R_annual = (1 + R_period)^c − 1', name: 'Annualised return', vars: [['R_period', 'return over the holding period'], ['c', 'number of such periods in one year']], where: 'For a holding of a given number of days, `c = 365 ÷ days`. For a holding of several years, c is less than 1: for 3 years it is `1 ÷ 3`.' },
      { worked: { title: 'Worked example: short, medium and long periods', setup: 'Annualise the 90-day bill return from earlier, a weekly return of 0.40%, and a return of 21% earned over 18 months.',
        steps: [
          'Bill: `c = 365 ÷ 90 = 4.0556`, so `1.015228^4.0556 − 1 = **6.32%**`',
          'Weekly return: `c = 52`, so `1.004^52 − 1 = **23.07%**`',
          '18 months is 1.5 years: `c = 1 ÷ 1.5 = 0.6667`, so `1.21^0.6667 − 1 = **13.55%**`'
        ],
        answer: 'All three are now yearly rates. On a calculator use the power key: enter 1.21, press the power key, enter 0.666667, press equals, then subtract 1.' } },
      { trap: 'Multiplying is not annualising. `0.40% × 52 = 20.80%` misses the growth on earlier growth; the right answer is 23.07%. For 18 months, dividing 21% by 1.5 gives 14.00%, which is too high.' },
      { p: 'Annualising a very short return also makes a bold assumption: that the same return could be earned again and again all year. A fund that gains 5% in one lucky month shows an annualised 79.59%, which almost nobody should expect. For this reason, performance standards do not allow managers to present returns for less than a year as if they were annual.' },
      { h3: 'More than one year: the geometric mean again' },
      { p: 'Over several years the same formula gives the **geometric mean** of the previous chapter. Suppose Larkfield’s net returns over three years are 10%, −6% and 14%. The growth factor is `1.10 × 0.94 × 1.14 = 1.17876`, and `1.17876^(1/3) − 1 = 5.64%` a year. The simple average, `(10 − 6 + 14) ÷ 3 = 6.00%`, is higher, because it ignores the way a loss shrinks the money that is left to grow.' },
      { key: 'Annualise by compounding: raise the growth factor to the number of periods in a year (365 ÷ days held, or 1 ÷ years held) and subtract 1.' }
    ] },

    { id: 'frequency', h: 'Converting between compounding frequencies', los: [2], blocks: [
      { p: 'Two banks both advertise 12% a year. One adds interest once a year. The other adds 1% each month. The second is better, because from February onwards you earn interest on the interest. The headline rate is the same but the money you end up with is not.' },
      { def: ['Stated annual rate', 'The quoted yearly rate before any compounding within the year: the rate per period times the number of periods. Also called the nominal annual rate or quoted rate. "12% compounded monthly" means 1% a month.'] },
      { def: ['Effective annual rate', 'The rate your money actually grows by over a full year once compounding within the year is counted.'] },
      { formula: 'EAR = (1 + r_s ÷ m)^m − 1', name: 'Effective annual rate', vars: [['EAR', 'effective annual rate'], ['r_s', 'stated annual rate'], ['m', 'number of compounding periods in a year']] },
      { worked: { title: 'Worked example: 12% compounded monthly', setup: 'Find the effective annual rate.',
        steps: [
          'Rate per month: `12% ÷ 12 = 1.00%`',
          'Growth over 12 months: `1.01^12 = 1.126825`',
          'Effective annual rate: `1.126825 − 1 = **12.6825%**`'
        ],
        answer: 'On a BA II Plus style calculator, use the interest conversion worksheet: set NOM to 12 and C/Y to 12, then compute EFF.' } },
      { table: { caption: 'A stated 12% a year under different compounding', head: ['Compounding', 'Periods a year', 'Rate per period', 'Effective annual rate'], rows: [
        ['Yearly', '1', '12.0000%', '12.0000%'],
        ['Half-yearly', '2', '6.0000%', '12.3600%'],
        ['Quarterly', '4', '3.0000%', '12.5509%'],
        ['Monthly', '12', '1.0000%', '12.6825%'],
        ['Daily', '365', '0.0329%', '12.7475%'],
        ['Continuous', 'Without limit', 'Vanishingly small', '12.7497%']
      ] } },
      { p: 'More frequent compounding always gives a higher effective rate for the same stated rate, but each step adds less than the one before. Going from yearly to half-yearly adds 0.36 percentage points. Going from daily to continuous adds almost nothing. There is a ceiling, and the next section shows where it comes from.' },
      { h3: 'From one frequency to another' },
      { p: 'Sometimes you must compare a rate compounded monthly with one compounded quarterly. Two rates are equivalent when they turn 1 into the same amount after a year. So go through the growth factor: work out the growth over the new period, take off 1, and multiply by the new number of periods.' },
      { formula: '(1 + r_m ÷ m)^m = (1 + r_n ÷ n)^n', name: 'Equivalent rates at two frequencies', vars: [['r_m', 'stated annual rate with m periods a year'], ['r_n', 'equivalent stated annual rate with n periods a year']], where: 'Solved for the second rate: `r_n = n × ((1 + r_m ÷ m)^(m/n) − 1)`.' },
      { worked: { title: 'Worked example: monthly to quarterly', setup: 'A loan charges 12% compounded monthly. What rate compounded quarterly costs the same?',
        steps: [
          'A quarter is 3 months, so growth over a quarter is `1.01³ = 1.030301`',
          'Rate per quarter: `1.030301 − 1 = 3.0301%`',
          'Stated annual rate: `3.0301% × 4 = **12.1204%**`',
          'Check: `1.030301⁴ = 1.126825`, the same yearly growth as before'
        ],
        answer: '12.1204% compounded quarterly is the same deal as 12% compounded monthly.' } },
      { tip: 'Sense check: for the same deal, the rate with FEWER compounding periods must be quoted higher, since it has less help from interest on interest. So a quarterly quote of 12.1204% above a monthly quote of 12% is right; a lower one would be an error.' },
      { trap: 'Never compare stated rates that have different compounding. 12.1% compounded quarterly and 12% compounded monthly look like a win for the first, but the second has the higher effective rate: 12.1% is below the break-even 12.1204%.' },
      { key: 'Compare rates by their effective annual rate, `(1 + r_s ÷ m)^m − 1`; equivalent rates are ones that give the same growth over a year.' }
    ] },

    { id: 'continuous', h: 'Continuously compounded returns', los: [3], blocks: [
      { p: 'Imagine interest being added not monthly or daily but every instant, so that each scrap of interest starts earning at once. That is **continuous compounding**. No bank account works quite like this, but it is the smoothest possible description of growth, and it turns out to make a lot of financial arithmetic easier.' },
      { h3: 'Where the number e comes from' },
      { p: 'In the table above, 12% compounded more and more often crept up towards 12.7497% and then stopped. Mathematicians found that as m grows without limit, `(1 + r ÷ m)^m` settles on `e^r`, where e is a fixed number, about 2.71828. So $1 growing at a continuous rate of 12% for a year becomes `e^0.12 = 1.127497`.' },
      { fig: { type: 'line', title: 'The effective rate climbs towards a ceiling as compounding gets more frequent', x: 'Compounding periods in the year', y: 'Effective annual rate (%) for a stated 12%', series: [{ name: 'Effective rate', pts: [[1, 12], [2, 12.36], [4, 12.5509], [12, 12.6825], [24, 12.7160]] }, { name: 'Continuous limit', pts: [[1, 12.7497], [24, 12.7497]], dash: true }], xTicks: [1, 4, 12, 24], yMin: 12, note: 'Compounding 24 times a year gives 12.7160%. The dashed line is 12.7497%.' } },
      { p: 'To go backwards, from growth to the rate, you need the **natural logarithm**, written ln. It simply undoes e: if `e^r = 1.127497`, then `ln(1.127497) = 0.12`. On a calculator it is the LN key, and `e^x` is usually the second function of the same key.' },
      { def: ['Continuously compounded return', 'The rate which, compounded at every instant, would turn the starting value into the ending value. It is the natural logarithm of the growth factor, so it is often called the log return.'] },
      { formula: 'r_cc = ln(P₁ ÷ P₀) = ln(1 + R)', name: 'Continuously compounded return', vars: [['r_cc', 'continuously compounded return for the period'], ['P₀', 'starting value'], ['P₁', 'ending value, with any income added'], ['R', 'ordinary holding period return for the same period']] },
      { formula: 'R = e^(r_cc) − 1', name: 'Back to the ordinary return', vars: [['R', 'ordinary holding period return'], ['r_cc', 'continuously compounded return']] },
      { worked: { title: 'Worked example: both directions', setup: 'Find the continuously compounded version of Larkfield’s 11.00% gross return. Then find the ordinary return that matches a continuously compounded 7.00%.',
        steps: [
          'Growth factor: `1 + 0.11 = 1.11`',
          'Take the natural log: `ln(1.11) = 0.104360`, so `r_cc = **10.4360%**`',
          'Check: `e^0.104360 − 1 = 11.00%`',
          'Second part: `e^0.07 − 1 = 1.072508 − 1 = **7.2508%**`'
        ],
        answer: 'Earning 10.4360% compounded at every instant is the same as earning 11.00% once. The gap is the interest on interest within the year.' } },
      { p: 'The continuously compounded return is always a little lower than the ordinary return (they are equal only at zero). For small moves the gap is tiny, which is why daily returns look almost the same either way. For big moves it is large.' },
      { table: { caption: 'Ordinary and continuously compounded returns', head: ['Ordinary return', 'Growth factor', 'Continuously compounded return'], rows: [
        ['−50.00%', '0.50', '−69.31%'],
        ['−20.00%', '0.80', '−22.31%'],
        ['−5.00%', '0.95', '−5.13%'],
        ['1.00%', '1.01', '1.00%'],
        ['5.00%', '1.05', '4.88%'],
        ['20.00%', '1.20', '18.23%'],
        ['50.00%', '1.50', '40.55%'],
        ['100.00%', '2.00', '69.31%']
      ] } },
      { trap: 'Take the log of the growth factor, not of the return. `ln(1.11)` is right; `ln(0.11)` is a large negative number and means nothing here. For a loss of 20%, use `ln(0.80)`.' },
      { h3: 'Stated rates with ordinary compounding, turned continuous' },
      { p: 'The same tool converts any quoted rate. For 12% compounded monthly, growth over the year is `1.01^12`, and `ln(1.01^12) = 12 × ln(1.01) = 11.9404%`. So 12% monthly, 12.1204% quarterly and 11.9404% continuous are three names for the same growth.' },
      { key: 'The continuously compounded return is `ln(1 + R)`, and `e^(r_cc) − 1` takes you back; it is never above the ordinary return.' }
    ] },

    { id: 'log-additivity', h: 'Why continuously compounded returns add up', los: [3], blocks: [
      { p: 'Ordinary returns are awkward over time. Gain 10% and then lose 10% and you are not back where you started: `1.10 × 0.90 = 0.99`, a loss of 1%. You cannot add ordinary returns; you must multiply growth factors. Continuously compounded returns fix this, because you can simply add them.' },
      { p: 'The reason is one rule of logarithms: the log of a product is the sum of the logs. Take a price that goes from `P₀` to `P₁` to `P₂`. The total growth factor is the two smaller ones multiplied, because `P₁` cancels.' },
      { formula: 'ln(P₂ ÷ P₀) = ln((P₁ ÷ P₀) × (P₂ ÷ P₁)) = ln(P₁ ÷ P₀) + ln(P₂ ÷ P₁)', name: 'Why log returns add over time', vars: [['P₀', 'price at the start'], ['P₁', 'price after the first period'], ['P₂', 'price after the second period']], where: 'With more periods the same step repeats: `r_total = r₁ + r₂ + ... + r_T`, where each r is a continuously compounded return.' },
      { worked: { title: 'Worked example: three weeks of a share price', setup: 'A share starts at $50.00 and closes the next three weeks at $55.00, $49.50 and $54.00. Compare the two ways of measuring.',
        steps: [
          'Week 1: ordinary `55.00 ÷ 50.00 − 1 = 10.0000%`; continuous `ln(1.10) = 9.5310%`',
          'Week 2: ordinary `49.50 ÷ 55.00 − 1 = −10.0000%`; continuous `ln(0.90) = −10.5361%`',
          'Week 3: ordinary `54.00 ÷ 49.50 − 1 = 9.0909%`; continuous `ln(1.090909) = 8.7011%`',
          'Add the continuous returns: `9.5310% − 10.5361% + 8.7011% = 7.6961%` (using unrounded values)',
          'Direct check: `ln(54.00 ÷ 50.00) = **7.6961%**`, the same',
          'Add the ordinary returns: `10.0000% − 10.0000% + 9.0909% = 9.0909%`, but the true ordinary return is `54.00 ÷ 50.00 − 1 = **8.0000%**`'
        ],
        answer: 'The continuous returns add to exactly the right total. The ordinary ones add to 9.0909%, which overstates the true 8.0000%.' } },
      { p: 'This also means the middle prices do not matter. To find the continuously compounded return over a long period you need only the first and last values, plus any income.' },
      { eg: 'A price that doubles and then halves has ordinary returns of +100% and −50%, which look very lopsided for a round trip to nowhere. Its continuous returns are +69.31% and −69.31%, which cancel exactly.' },
      { h3: 'Averages and longer horizons' },
      { p: 'Adding makes averaging easy too. Take Larkfield’s three net returns of 10%, −6% and 14%. The continuous versions are 9.5310%, −6.1875% and 13.1028%. They add to 16.4463%, so the average is `16.4463% ÷ 3 = 5.4821%` a year. Convert it back: `e^0.054821 − 1 = 5.6352%`, which is exactly the geometric mean found earlier. The plain average of log returns is the geometric mean in disguise.' },
      { p: 'Scaling is just as simple. A continuous return of 0.40% a week is `0.40% × 52 = 20.80%` a year, with no power needed. That multiplication was wrong for an ordinary weekly return and is right for a continuous one.' },
      { h3: 'Where they do not add' },
      { p: 'Log returns add across TIME, not across the holdings in a portfolio. For a portfolio on one date, it is the ordinary returns that average neatly by weight. Suppose half your money earns 30% and half loses 10%. Your ordinary return is `0.5 × 30% + 0.5 × (−10%) = 10.00%`, which is exactly what your money did. Averaging the two log returns gives 7.85%, while the true log return is `ln(1.10) = 9.53%`.' },
      { table: { caption: 'Which return adds up where', head: ['Combining', 'Ordinary returns', 'Continuously compounded returns'], rows: [
        ['Across periods, one asset', 'Multiply growth factors', 'Add'],
        ['Across assets, one period', 'Weighted average', 'Convert to ordinary returns first']
      ] } },
      { p: 'Researchers like log returns for one more reason. A price cannot fall below zero, so an ordinary return cannot be below −100%, while the log return can be any number at all. That suits the bell-shaped distributions used later in Quantitative Methods, in the chapter on statistical distributions for prices and returns.' },
      { key: 'Continuously compounded returns add over time because logs turn multiplication into addition; ordinary returns add (by weight) across assets.' }
    ] },

    { id: 'gross-net', h: 'Gross and net returns', los: [4], blocks: [
      { p: 'A restaurant’s takings are not what the owner takes home, and a fund’s investment gains are not what its investors take home. Someone has to pay the managers, the bank that keeps the securities safe, the auditors and the office rent. Gross and net returns stand on either side of those costs.' },
      { def: ['Gross return', 'The return earned by the portfolio before management fees, custody fees, administration costs, taxes and any other expense that is not part of making the trades themselves. Dealing costs have already been taken off.'] },
      { def: ['Net return', 'The gross return less all management and administrative expenses. It is what the investor in the fund actually earns, before their own tax.'] },
      { h3: 'Why dealing costs come off the gross return' },
      { p: 'You cannot earn a share’s return without buying the share, so commissions and other trading costs are part of producing the return. They come off even the gross figure. A management fee is different: it pays for the business, and it varies with the contract, not with the skill of the trades.' },
      { p: 'So gross return is the fairer measure of a manager’s **investment skill**. Two equally skilled managers may charge different fees simply because one runs a much larger fund and can spread fixed costs over more money. Net return is the better measure of **what investors received**, and the one that should guide someone choosing where to put their savings.' },
      { worked: { title: 'Worked example: Larkfield’s fee', setup: 'Larkfield charges a management fee of 1.00% a year, based on the value at the start of the year. Nadia’s $10,000 earned $800 of price gains and $300 of dividends before the fee.',
        steps: [
          'Gross return: `1,100 ÷ 10,000 = 11.00%`',
          'Fee: `1.00% × 10,000 = $100`',
          'Net gain: `1,100 − 100 = $1,000`',
          'Net return: `1,000 ÷ 10,000 = **10.00%**`'
        ],
        answer: 'Because the fee was charged on the starting value, you can also subtract the percentages: `11.00% − 1.00% = 10.00%`.' } },
      { worked: { title: 'Worked example: the same fee charged on the ending value', setup: 'Now suppose the 1.00% is charged on the value at the end of the year.',
        steps: [
          'Value before the fee: `10,000 × 1.11 = $11,100`',
          'Fee: `1.00% × 11,100 = $111`',
          'Value after the fee: `11,100 − 111 = $10,989`',
          'Net return: `10,989 ÷ 10,000 − 1 = **9.89%**`',
          'Or with growth factors: `1.11 × 0.99 − 1 = 9.89%`'
        ],
        answer: 'The fee is larger because it is taken from a larger amount. Here subtracting 1.00% from 11.00% gives the wrong answer.' } },
      { trap: 'Read which value the fee is based on. Fee on the starting value: subtract percentages. Fee on the ending value: multiply by (1 − fee).' },
      { h3: 'Fees that depend on performance' },
      { p: 'Some funds, hedge funds above all, also take a share of the profit. Suppose a fund earns 20% gross, charges 2% of the starting value, and takes 20% of the profit left after that. The profit share is `20% × (20% − 2%) = 3.60%`. The net return is `20% − 2% − 3.60% = 14.40%`. The many variations on this theme are taught in Alternative Investments.' },
      { h3: 'Small fees, long periods' },
      { p: 'A fee looks harmless in one year and is not harmless over twenty. Put $10,000 into a fund that earns 7.00% a year gross. With no fee it becomes `10,000 × 1.07^20 = $38,697`. With costs that cut the return to 5.50% it becomes `10,000 × 1.055^20 = $29,178`. A gap of 1.50 percentage points a year has taken about a quarter of the final amount.' },
      { trap: 'Never compare one fund’s gross return with another’s net return. If a question gives you a mixture, take the fees off first and then compare.' },
      { key: 'Gross return is after dealing costs but before management and administration costs, and shows skill; net return is after them all, and shows what investors got.' }
    ] },

    { id: 'tax', h: 'Pre-tax and after-tax returns', los: [4], blocks: [
      { p: 'A fund’s net return is still not quite yours to spend. In many countries investment income and gains are taxed. The **pre-tax return** ignores this. The **after-tax return** takes off the tax the investor pays, so it depends on the person as well as on the investment.' },
      { p: 'Unless you are told otherwise, a published return is pre-tax. That makes sense: the fund cannot know the tax position of each of its investors.' },
      { h3: 'Two kinds of gain, often two tax rates' },
      { p: 'Tax systems usually separate **income** (dividends and interest) from **capital gains** (profit from a rise in price). The two may be taxed at different rates. Some countries also charge a lower rate on gains from assets held for a long time. And in most systems a capital gain is taxed only when it is **realised**, meaning when you actually sell. A paper gain on something you still hold is **unrealised** and usually not taxed yet.' },
      { formula: 'R_at = R_inc × (1 − t_inc) + R_cg × (1 − t_cg)', name: 'After-tax return when all gains are realised', vars: [['R_at', 'after-tax return'], ['R_inc', 'income part of the return'], ['R_cg', 'capital gain part of the return'], ['t_inc', 'tax rate on income'], ['t_cg', 'tax rate on realised capital gains']], where: 'If everything is taxed at one rate t, this shortens to `R_at = R × (1 − t)`.' },
      { worked: { title: 'Worked example: Nadia’s after-tax return', setup: 'After the fee, Nadia’s $10,000 has produced $300 of dividends and $700 of capital gain (the $800 rise less the $100 fee). Her invented tax rates are 25% on dividends and 15% on realised gains. She sells at the end of the year.',
        steps: [
          'Tax on dividends: `25% × 300 = $75`',
          'Tax on the gain: `15% × 700 = $105`',
          'Total tax: `75 + 105 = $180`',
          'After-tax gain: `1,000 − 180 = $820`',
          'After-tax return: `820 ÷ 10,000 = **8.20%**`',
          'Check with the formula: `3.00% × 0.75 + 7.00% × 0.85 = 2.25% + 5.95% = 8.20%`'
        ],
        answer: 'Tax took 1.80 percentage points. If she had not sold, only the $75 would be due now, and her after-tax return so far would be `925 ÷ 10,000 = 9.25%`, with the tax on the gain still to come.' } },
      { trap: 'Tax falls on the gain, not on the growth factor. `10.00% × (1 − 0.20) = 8.00%` is a return taxed at 20%. Multiplying 1.10 by 0.80 would tax her own savings as well.' },
      { h3: 'Why paying later is worth something' },
      { p: 'Because gains are usually taxed only on sale, a manager who trades less can leave more of the investor’s money working. The tax you have not paid yet keeps earning returns for you.' },
      { worked: { title: 'Worked example: taxed every year or taxed at the end', setup: 'Two funds each earn 8.00% a year for 10 years, all as capital gain, and the tax rate is 20%. The Busy fund sells everything each year, so the gain is taxed each year. The Patient fund sells nothing until the end of year 10.',
        steps: [
          'Busy fund, yearly return after tax: `8.00% × 0.80 = 6.40%`',
          'Busy fund, $1 after 10 years: `1.064^10 = 1.8596`',
          'Patient fund, $1 before tax: `1.08^10 = 2.1589`',
          'Patient fund, tax at the end: `20% × (2.1589 − 1) = 0.2318`',
          'Patient fund, $1 after tax: `2.1589 − 0.2318 = 1.9271`',
          'As a yearly rate: `1.9271^(1/10) − 1 = **6.78%**`'
        ],
        answer: 'The pre-tax returns are identical, but waiting lifts the after-tax return from 6.40% to 6.78% a year. A manager who keeps this in mind when choosing what to sell is said to run a tax-aware portfolio.' } },
      { key: 'After-tax return takes off the investor’s own tax on income and realised gains; the higher the turnover, the sooner that tax is paid.' }
    ] },

    { id: 'real', h: 'Nominal and real returns', los: [4], blocks: [
      { p: 'Say a loaf of bread costs $1.00 and you have $100. You can buy 100 loaves. You invest the $100 for a year, earn 10% and now have $110. But bread now costs $1.03. You can buy `110 ÷ 1.03 = 106.8` loaves. Your money grew by 10%; your bread grew by 6.8%. The first is your nominal return and the second is your real return.' },
      { def: ['Nominal return', 'The return measured in money, with no adjustment for changes in prices.'] },
      { def: ['Real return', 'The return measured in purchasing power: the percentage increase in the goods and services your money can buy.'] },
      { formula: '1 + R_real = (1 + R_nom) ÷ (1 + π)', name: 'Real return', vars: [['R_real', 'real return'], ['R_nom', 'nominal return'], ['π', 'inflation rate over the same period']] },
      { worked: { title: 'Worked example: Nadia’s real returns', setup: 'Inflation was 3.00% (the price index went from 240.0 to 247.2). Nadia’s net return was 10.00% before tax and 8.20% after tax.',
        steps: [
          'Real return before tax: `1.10 ÷ 1.03 − 1 = **6.80%**`',
          'Real return after tax: `1.082 ÷ 1.03 − 1 = **5.05%**`',
          'Quick approximation of the second: `8.20% − 3.00% = 5.20%`'
        ],
        answer: 'After fees, tax and inflation, Nadia can buy 5.05% more than she could a year ago. That is the number that matters to her life.' } },
      { p: 'Subtracting inflation is a good rough check but slightly too high when the real return is positive. The reason is that the profit itself has also lost purchasing power: this year’s $820 of after-tax gain buys less than last year’s $820 would have. When a question offers both 5.05% and 5.20%, the exact version is the one to pick.' },
      { trap: 'Do not divide the returns (`8.20 ÷ 3.00`) and do not multiply by 1.03. Divide growth factor by growth factor, then subtract 1.' },
      { h3: 'Real returns can be negative while your balance grows' },
      { p: 'A deposit pays 2.00% in a year when prices rise 5.00%. The balance is bigger, but the real return is `1.02 ÷ 1.05 − 1 = −2.86%`. The saver has become poorer in the only sense that counts, slowly and without noticing.' },
      { h3: 'Tax is charged on the nominal gain' },
      { p: 'Most tax systems tax the gain in money, including the part that merely keeps up with prices. Suppose a deposit pays 4.00%, tax is 25% and inflation is 3.00%. After tax the return is `4.00% × 0.75 = 3.00%`, and the real after-tax return is `1.03 ÷ 1.03 − 1 = 0.00%`. A return that looked positive has been used up entirely. So take the tax off first, and then adjust for inflation.' },
      { h3: 'Several years, and several countries' },
      { p: 'Over several years, use the total growth of each. A fund rises 40.00% over five years while the consumer price index goes from 100 to 118. The total real return is `1.40 ÷ 1.18 − 1 = 18.64%`, or `1.186441^(1/5) − 1 = 3.48%` a year.' },
      { p: 'Real returns also let you compare countries and eras. A 14.00% return where inflation is 11.00% is a real return of `1.14 ÷ 1.11 − 1 = 2.70%`. A 6.00% return where inflation is 2.00% is `1.06 ÷ 1.02 − 1 = 3.92%`. The second saver did better, though the first had the more impressive headline.' },
      { h3: 'The link to required returns' },
      { p: 'The previous chapter built a nominal return from three layers: a real risk-free rate, inflation, and a premium for risk. With 1.00%, 3.00% and 6.00%, the nominal return is `1.01 × 1.03 × 1.06 − 1 = 10.27%`. Taking inflation out leaves the other two layers: `1.01 × 1.06 − 1 = 7.06%`. So the real return on a risky asset is the real risk-free rate and the risk premium compounded together. It is not a risk-free number.' },
      { key: 'Real return is the growth in what your money can buy: `(1 + R_nom) ÷ (1 + π) − 1`; take off tax first, because tax falls on the nominal gain.' }
    ] },

    { id: 'leverage', h: 'Leveraged returns: deriving the formula', los: [5], blocks: [
      { p: 'You buy a $200,000 flat with $50,000 of your own and a $150,000 loan. The flat rises 10%, to $220,000. You repay the loan and keep $70,000. Leaving interest aside, your own $50,000 grew by 40%, not 10%. That is **leverage**: using borrowed money, so that a gain or loss on a large amount lands on a small amount of your own.' },
      { p: 'The lender does not share the gain or the loss. They want their money back plus interest, whatever happens. Everything else, good or bad, belongs to the owner. That is the whole idea, and the formula only writes it down.' },
      { h3: 'Building it line by line' },
      { p: 'Call your own money E (equity) and the borrowed money D (debt). You invest both, so the investment is `E + D`. It earns a return `R_P`. The lender charges a rate `r_D`.' },
      { list: [
        '**Gain on everything invested:** `R_P × (E + D)`',
        '**Less the interest owed:** `r_D × D`',
        '**Divide by your own money:** `R_L = (R_P × (E + D) − r_D × D) ÷ E`',
        '**Split the first piece:** `R_L = (R_P × E + R_P × D − r_D × D) ÷ E`',
        '**Tidy up:** `R_L = R_P + (D ÷ E) × (R_P − r_D)`'
      ] },
      { formula: 'R_L = R_P + (D ÷ E) × (R_P − r_D)', name: 'Leveraged return', vars: [['R_L', 'return on the investor’s own money'], ['R_P', 'return on the whole investment'], ['D', 'amount borrowed'], ['E', 'investor’s own money (equity)'], ['r_D', 'cost of borrowing']] },
      { p: 'Read the last line in words. You earn the ordinary return on your own money. On top, for each $1 of your own you have also invested `D ÷ E` of someone else’s, and on that you keep only the margin between what it earns and what it costs.' },
      { worked: { title: 'Worked example: Nadia borrows', setup: 'Nadia puts $10,000 of her own and $5,000 borrowed at 6.00% into the fund. The fund’s net return is 10.00%. Ignore tax.',
        steps: [
          'Total invested: `10,000 + 5,000 = $15,000`',
          'Gain: `10.00% × 15,000 = $1,500`',
          'Interest: `6.00% × 5,000 = $300`',
          'Left for Nadia: `1,500 − 300 = $1,200`',
          'Leveraged return: `1,200 ÷ 10,000 = **12.00%**`',
          'Formula: `10.00% + 0.5 × (10.00% − 6.00%) = 12.00%`'
        ],
        answer: 'Borrowing lifted her return from 10.00% to 12.00%, because the borrowed $5,000 earned 4 percentage points more than it cost.' } },
      { trap: 'The ratio in the formula is debt to equity (`5,000 ÷ 10,000 = 0.5`), not debt to total investment (`5,000 ÷ 15,000 = 0.33`) and not total investment to equity (1.5). If a question says "leverage ratio of 1.5" meaning assets divided by equity, subtract 1 to get `D ÷ E`.' },
      { tip: 'If you forget the formula in the exam, invent $100 of own money and do the cash sum: gain on everything, less interest, divided by 100.' },
      { key: 'Leveraged return = portfolio return + (debt ÷ equity) × (portfolio return − borrowing cost), and everything is measured against your own money.' }
    ] },

    { id: 'leverage-risk', h: 'When leverage hurts, and other ways to get it', los: [5], blocks: [
      { p: 'The bracket `(R_P − r_D)` decides everything. If the investment earns more than the loan costs, the bracket is positive and leverage helps. If it earns less, the bracket is negative and leverage takes away. The break-even is where the investment earns exactly the borrowing cost.' },
      { worked: { title: 'Worked example: the same loan in a bad year', setup: 'Everything is as before, but the fund loses 10.00%.',
        steps: [
          'Loss on everything invested: `−10.00% × 15,000 = −$1,500`',
          'Interest is still due: `$300`',
          'Nadia’s result: `−1,500 − 300 = −$1,800`',
          'Leveraged return: `−1,800 ÷ 10,000 = **−18.00%**`',
          'Formula: `−10.00% + 0.5 × (−10.00% − 6.00%) = −18.00%`'
        ],
        answer: 'The good year gained 2 percentage points from borrowing; the bad year lost 8. The interest makes the damage bigger than the benefit.' } },
      { table: { caption: 'Return on own money when borrowing costs 6.00%', head: ['Return on the investment', 'No borrowing', '`D ÷ E = 0.5`', '`D ÷ E = 2`'], rows: [
        ['−20%', '−20%', '−33%', '−72%'],
        ['−10%', '−10%', '−18%', '−42%'],
        ['0%', '0%', '−3%', '−12%'],
        ['6%', '6%', '6%', '6%'],
        ['10%', '10%', '12%', '18%'],
        ['20%', '20%', '27%', '48%']
      ] } },
      { fig: { type: 'line', title: 'All three lines cross where the investment earns the borrowing cost', x: 'Return on the investment (%)', y: 'Return on own money (%)', series: [{ name: 'No borrowing', pts: [[-20, -20], [20, 20]] }, { name: 'Debt half of equity', pts: [[-20, -33], [20, 27]] }, { name: 'Debt twice equity', pts: [[-20, -72], [20, 48]], dash: true }], marks: [{ x: 6, y: 6, label: '6% break-even', below: true }], xTicks: [-20, -10, 0, 10, 20], note: 'More borrowing makes the line steeper: better on the right of 6%, worse on the left.' } },
      { p: 'Look at the row for 0%. The investment went nowhere, yet the leveraged investors lost money, because the lender still had to be paid. Merely avoiding a loss is not enough when you borrow; you must beat the interest rate.' },
      { h3: 'How far must it fall to wipe you out?' },
      { p: 'Set `R_L = −100%` and solve. With `D ÷ E = 2` and a 6.00% borrowing cost: `−1 = R_P + 2 × (R_P − 0.06)`, so `−1 = 3 × R_P − 0.12`, and `R_P = −0.88 ÷ 3 = −29.33%`. A fall of 29.33% takes everything. Anything worse leaves the investor owing money. In practice the lender would step in earlier and demand cash or sell the holding.' },
      { h3: 'Leverage makes the bumpy ride costlier too' },
      { p: 'Suppose Nadia gets the good year and then the bad year, resetting her loan to half of her equity each time. Unleveraged, the two years give `1.10 × 0.90 − 1 = −1.00%`. Leveraged, they give `1.12 × 0.82 − 1 = −8.16%`. The bigger swings and the interest both eat into growth.' },
      { h3: 'Leverage without a loan' },
      { p: 'Borrowing is not the only route. A **derivative** is a contract whose value depends on something else, such as a share index. With a **futures contract** you commit to buying at a future date but put down only a small deposit, called **margin**. Gains and losses are on the full size of the contract.' },
      { worked: { title: 'Worked example: leverage through a futures contract', setup: 'A trader takes on a futures contract covering $50,000 of shares and puts down $5,000 of margin. The futures price rises 3.00%.',
        steps: [
          'Gain on the contract: `3.00% × 50,000 = $1,500`',
          'Return on the margin: `1,500 ÷ 5,000 = **30.00%**`',
          'Leverage: `50,000 ÷ 5,000 = 10` times'
        ],
        answer: 'A 3.00% fall would cost 30.00% of the margin just as quickly, and a 10.00% fall would take all of it.' } },
      { eg: 'You will meet leverage again in property (mortgages), in hedge funds, in private equity and in company finance, where shareholders are the owners and lenders are the lenders. The formula is the same each time.' },
      { trap: 'Leverage does not raise returns. It magnifies the gap between the investment’s return and the borrowing cost, in whichever direction that gap happens to go.' },
      { key: 'Leverage helps only when the investment earns more than the borrowing cost; below that point it makes every result worse.' }
    ] },

    { id: 'ladder', h: 'Putting the steps in order', los: [4, 6], blocks: [
      { p: 'We can now walk Nadia’s investment from top to bottom without any borrowing. Each step removes one more thing that stands between the market’s return and her spending power.' },
      { fig: { type: 'bars', title: 'Nadia’s year, one deduction at a time', unit: '%', dp: 2, items: [['Gross return', 11, 'after dealing costs only'], ['Net return', 10, 'less 1.00% fee'], ['After-tax return', 8.2, 'less tax on dividends and gains'], ['Real after-tax return', 5.05, 'inflation of 3.00% taken out']] } },
      { table: { caption: 'The same year in numbers', head: ['Step', 'What you do', 'Result'], rows: [
        ['Gross', '`(800 + 300) ÷ 10,000`', '11.00%'],
        ['Net', 'Take off the $100 fee', '10.00%'],
        ['After tax', 'Take off $180 of tax', '8.20%'],
        ['Real after tax', '`1.082 ÷ 1.03 − 1`', '5.05%']
      ] } },
      { p: 'The order matters. Fees come first because the fund takes them before you see anything. Tax comes next because it is worked out on what you received, in money terms. Inflation comes last because it changes what that money can buy, not how much of it there is.' },
      { p: 'If there is borrowing, work out the leveraged gain in money first, then take off tax (where the tax rules let interest be deducted, only what is left after interest is taxed), then adjust for inflation. If the asset is in a foreign currency, convert it into your own currency before taking out your own country’s inflation. A euro investor buys bread in euros.' },
      { trap: 'Use the inflation rate of the place where the investor spends. A euro investor in a dollar fund converts to euros and then uses euro-area inflation, not US inflation.' },
      { h3: 'Comparing like with like' },
      { p: 'Reported returns rarely arrive in the same form, so the first job in any comparison is to put them on the same step of the ladder, over the same period, in the same currency.' },
      { worked: { title: 'Worked example: which fund did better for the saver?', setup: 'Fund A reports 9.50% gross and charges 0.40% of the starting value. Fund B reports 10.20% gross and charges 1.50% of the starting value. A’s return is all unrealised gain, so no tax is due yet. B’s is all taxable interest, taxed at 20%.',
        steps: [
          'Net returns: A `9.50% − 0.40% = 9.10%`; B `10.20% − 1.50% = 8.70%`',
          'After tax now: A `9.10%`; B `8.70% × 0.80 = **6.96%**`',
          'If A were sold and its gain taxed at the same 20%: `9.10% × 0.80 = **7.28%**`'
        ],
        answer: 'B wins on gross return and loses on every step that follows. On investment skill alone B did better; for this saver A did, even if its gain were taxed at once.' } },
      { key: 'Work down the ladder in order (fees, then tax, then inflation) and compare two returns only when they stand on the same step.' }
    ] },

    { id: 'choosing', h: 'Choosing the right return for the question', los: [6], blocks: [
      { p: 'Exam questions in this area often have no arithmetic at all. They describe a person with a purpose and ask which return fits. Read the purpose twice, and look for two things: whose result is being judged, and which effects that person controls.' },
      { table: { caption: 'Matching the return to the purpose', head: ['Purpose', 'Return to use', 'Why'], rows: [
        ['Judge a manager’s skill at choosing investments', 'Gross', 'Fees and client taxes are not the result of investment choices'],
        ['Decide which fund to buy', 'Net', 'It is what investors in the fund receive'],
        ['Compare funds for a taxed individual', 'After-tax', 'Income and gains may be taxed differently'],
        ['See whether savings will pay for retirement', 'Real, after tax', 'Retirement is paid for in goods, not in currency'],
        ['Compare savers in two countries', 'Real', 'It removes different inflation rates'],
        ['Report to an investor abroad', 'Domestic-currency', 'They spend their own currency'],
        ['Compare loans or deposits', 'Effective annual rate', 'It removes different compounding'],
        ['Add up or model returns over many periods', 'Continuously compounded', 'They add over time']
      ] } },
      { h3: 'One more distinction, taught next: whose timing?' },
      { p: 'So far each investor put money in once. Real savers add and withdraw. Then "the fund’s return" and "my return" can differ even with no fee and no tax. The **time-weighted return** ignores when money came in and measures the fund. The **money-weighted return** counts how much money was present in each period and measures the saver’s own experience. The next chapter, Benchmarking Returns, teaches both methods in full. This short case shows why they are needed.' },
      { worked: { title: 'Worked example: adding money at a bad moment', setup: 'A fund returns +20.00% in year 1 and −10.00% in year 2. Tom invests $1,000 at the start and, impressed by the first year, adds $9,000 at the start of year 2.',
        steps: [
          'Value after year 1: `1,000 × 1.20 = $1,200`; after the new money, `1,200 + 9,000 = $10,200`',
          'Value after year 2: `10,200 × 0.90 = $9,180`',
          'The fund (time-weighted): `(1.20 × 0.90)^(1/2) − 1 = **3.92%**` a year, whatever Tom did',
          'Tom (money-weighted) is the one rate r at which his deposits would grow to $9,180: `1,000 × (1 + r)² + 9,000 × (1 + r) = 9,180`',
          'Solving gives `r = **−7.51%**` a year. Check: `1,000 × 0.9249² + 9,000 × 0.9249 ≈ 9,180`, to rounding'
        ],
        answer: 'The fund made money and Tom lost $820 of his $10,000, because most of his money was there only for the bad year. Judge the manager on 3.92%; Tom’s own result is −7.51%.' } },
      { trap: 'Watch for words that quietly change the measure: "earned by the investor" (net, perhaps after tax), "purchasing power" (real), "on the investor’s own capital" (leveraged), "irrespective of client deposits" (time-weighted), "compounded continuously" (log).' },
      { key: 'Start from the purpose: who is being judged and what they control decides which return is the right one.' }
    ] }
  ],
  recap: [
    'A return is a gain divided by the money put in; for any instrument the gain is price change plus income.',
    'A price index leaves out dividends, so compare a fund’s total return with a total return index.',
    'A change in a yield is measured in percentage points or basis points, and is not a return anyone earned.',
    'A foreign investment’s return in home money multiplies the asset return and the currency return.',
    'Annualise by raising the growth factor to the number of periods in a year; never just multiply an ordinary return.',
    'Compare quoted rates by their effective annual rate; more frequent compounding means a higher effective rate.',
    'The continuously compounded return is the natural log of the growth factor, and these returns add up over time.',
    'Gross return is after dealing costs but before fees and shows skill; net return is after fees and shows what investors received.',
    'After-tax return depends on the investor and on how the gain splits between income and realised capital gain.',
    'Real return divides the nominal growth factor by the inflation growth factor and measures purchasing power.',
    'Leverage adds debt-to-equity times the gap between the investment’s return and the borrowing cost, for better or worse.',
    'Work in order: fees, tax, inflation. Compare returns only on the same step, over the same period and in the same currency.'
  ],
  formulas: [
    ['Holding period return', 'R = ((P₁ − P₀) + I₁) ÷ P₀'],
    ['Short sale return', 'R_short = ((P₀ − P₁) − I₁) ÷ P₀'],
    ['Domestic-currency return', '1 + R_DC = (1 + R_FC) × (1 + R_FX)'],
    ['Annualised return', 'R_annual = (1 + R_period)^c − 1'],
    ['Effective annual rate', 'EAR = (1 + r_s ÷ m)^m − 1'],
    ['Equivalent rates', '(1 + r_m ÷ m)^m = (1 + r_n ÷ n)^n'],
    ['Continuously compounded return', 'r_cc = ln(P₁ ÷ P₀) = ln(1 + R)'],
    ['Ordinary from continuous', 'R = e^(r_cc) − 1'],
    ['Adding log returns', 'r_total = r₁ + r₂ + ... + r_T'],
    ['After-tax return', 'R_at = R_inc × (1 − t_inc) + R_cg × (1 − t_cg)'],
    ['Real return', '1 + R_real = (1 + R_nom) ÷ (1 + π)'],
    ['Leveraged return', 'R_L = R_P + (D ÷ E) × (R_P − r_D)']
  ],
  glossary: [
    ['Holding period return', 'Total gain over the time an investment is held, divided by the amount paid.'],
    ['Growth factor', '1 plus the return as a decimal; growth factors multiply over time.'],
    ['Price return', 'The part of a return that comes from the change in price alone.'],
    ['Income return', 'The part of a return that comes from dividends, interest or rent.'],
    ['Total return index', 'An index that assumes all income is reinvested.'],
    ['Basis point', 'One hundredth of one percentage point, 0.01%.'],
    ['Short sale', 'Selling a borrowed security in the hope of buying it back at a lower price.'],
    ['Domestic-currency return', 'A return measured in the investor’s own currency, including the effect of exchange rates.'],
    ['Annualising', 'Turning a return for any length of time into an equivalent yearly rate by compounding.'],
    ['Stated annual rate', 'The quoted yearly rate, equal to the rate per period times the number of periods.'],
    ['Effective annual rate', 'The rate at which money actually grows over a year after compounding within the year.'],
    ['Continuously compounded return', 'The natural logarithm of the growth factor; also called the log return.'],
    ['Gross return', 'Return after dealing costs but before management and administrative costs and tax.'],
    ['Net return', 'Return after all management and administrative costs.'],
    ['Realised capital gain', 'A profit fixed by actually selling the asset, which is usually when it becomes taxable.'],
    ['After-tax return', 'Return left to the investor once tax on income and gains is taken off.'],
    ['Nominal return', 'Return measured in money, not adjusted for inflation.'],
    ['Real return', 'Return measured in purchasing power, after taking out inflation.'],
    ['Leverage', 'Using borrowed money or derivatives so that gains and losses on a large position fall on a smaller amount of own money.'],
    ['Margin', 'The deposit put down to hold a futures position.'],
    ['Time-weighted return', 'A return that ignores the size and timing of deposits and withdrawals, so it measures the fund.'],
    ['Money-weighted return', 'A return that depends on how much money was invested in each period, so it measures the investor’s own result.']
  ],
  checks: [
    ['(10800-10000+300)/10000*100', '11.00%'],
    ['(103.2-101)/101*100', '2.1782%'], ['4.5/101*100', '4.4554%'], ['((103.2+4.5)/101-1)*100', '6.6337%'],
    ['(100/98.5-1)*100', '1.5228%'], ['(40-34-1)/40*100', '12.50%'], ['(34+1)/40*100-100', '−12.50%'], ['(100-40)/40*100', '150%'],
    ['(4320/4000-1)*100', '8.00%'], ['(8880/8000-1)*100', '11.00%'], ['320/40000*100', '0.8%'], ['(247.2/240-1)*100', '3.00%'], ['(4.5/4-1)*100', '12.5%'], ['4*1.005', '4.02%'],
    ['100*Math.pow(1.04,-10)', '67.5564'], ['100*Math.pow(1.045,-10)', '64.3928'], ['(Math.pow(1.04/1.045,10)-1)*100', '−4.68%'],
    ['10000*0.9', '9,000'], ['10000*1.1*0.855', '9,405'], ['(1.1*0.855/0.9-1)*100', '4.50%'], ['(0.855/0.9-1)*100', '−5.00%'], ['0.1*-0.05*100', '−0.50%'],
    ['1/0.9', '1.1111'], ['1/0.855', '1.1696'], ['(0.9/0.855-1)*100', '5.26%'],
    ['365/90', '4.0556'], ['(Math.pow(100/98.5,365/90)-1)*100', '6.32%'], ['(Math.exp(52*Math.log(1.004))-1)*100', '23.07%'], ['0.4*52', '20.80%'], ['(Math.exp(Math.log(1.21)*2/3)-1)*100', '13.55%'], ['21/1.5', '14.00%'], ['(Math.pow(1.05,12)-1)*100', '79.59%'],
    ['1.1*0.94*1.14', '1.17876'], ['(Math.cbrt(1.1*0.94*1.14)-1)*100', '5.64%'], ['(10-6+14)/3', '6.00%'],
    ['Math.pow(1.01,12)', '1.126825'], ['(Math.pow(1.01,12)-1)*100', '12.6825%'], ['(Math.pow(1.06,2)-1)*100', '12.3600%'], ['(Math.pow(1.03,4)-1)*100', '12.5509%'], ['(Math.pow(1+0.12/365,365)-1)*100', '12.7475%'], ['(Math.exp(0.12)-1)*100', '12.7497%'], ['12/365', '0.0329%'], ['(Math.pow(1.005,24)-1)*100', '12.7160%'],
    ['1.01*1.01*1.01', '1.030301'], ['400*(Math.pow(1.01,3)-1)', '12.1204%'],
    ['Math.exp(0.12)', '1.127497'], ['Math.log(1.11)', '0.104360'], ['Math.log(1.11)*100', '10.4360%'], ['Math.exp(0.07)', '1.072508'], ['(Math.exp(0.07)-1)*100', '7.2508%'],
    ['Math.log(0.5)*100', '−69.31%'], ['Math.log(0.8)*100', '−22.31%'], ['Math.log(0.95)*100', '−5.13%'], ['Math.log(1.01)*100', '1.00%'], ['Math.log(1.05)*100', '4.88%'], ['Math.log(1.2)*100', '18.23%'], ['Math.log(1.5)*100', '40.55%'], ['Math.log(2)*100', '69.31%'], ['1200*Math.log(1.01)', '11.9404%'],
    ['1.1*0.9', '0.99'], ['Math.log(55/50)*100', '9.5310%'], ['Math.log(49.5/55)*100', '−10.5361%'], ['Math.log(54/49.5)*100', '8.7011%'], ['54/49.5', '1.090909'], ['(54/49.5-1)*100', '9.0909%'], ['Math.log(1.08)*100', '7.6961%'], ['(54/50-1)*100', '8.0000%'],
    ['Math.log(0.94)*100', '−6.1875%'], ['Math.log(1.14)*100', '13.1028%'], ['Math.log(1.17876)*100', '16.4463%'], ['Math.log(1.17876)/3*100', '5.4821%'], ['(Math.exp(Math.log(1.17876)/3)-1)*100', '5.6352%'],
    ['0.5*30-0.5*10', '10.00%'], ['50*(Math.log(1.3)+Math.log(0.9))', '7.85%'], ['Math.log(1.1)*100', '9.53%'],
    ['11-1', '10.00%'], ['11100*0.99', '10,989'], ['(1.11*0.99-1)*100', '9.89%'], ['0.2*18', '3.60%'], ['18*0.8', '14.40%'], ['10000*Math.pow(1.07,20)', '38,697'], ['10000*Math.pow(1.055,20)', '29,178'],
    ['300*0.25+700*0.15', '180'], ['(300*0.75+700*0.85)/100', '8.20%'], ['(1000-75)/100', '9.25%'], ['7*0.85', '5.95%'], ['3*0.75', '2.25%'],
    ['8*0.8', '6.40%'], ['Math.pow(1.064,10)', '1.8596'], ['Math.pow(1.08,10)', '2.1589'], ['0.2*(Math.pow(1.08,10)-1)', '0.2318'], ['0.2+0.8*Math.pow(1.08,10)', '1.9271'], ['(Math.pow(0.2+0.8*Math.pow(1.08,10),0.1)-1)*100', '6.78%'],
    ['110/1.03', '106.8'], ['(1.1/1.03-1)*100', '6.80%'], ['(1.082/1.03-1)*100', '5.05%'], ['(1.02/1.05-1)*100', '−2.86%'], ['4*0.75', '3.00%'], ['(1.4/1.18-1)*100', '18.64%'], ['1.4/1.18', '1.186441'], ['(Math.pow(1.4/1.18,0.2)-1)*100', '3.48%'], ['(1.14/1.11-1)*100', '2.70%'], ['(1.06/1.02-1)*100', '3.92%'], ['(1.01*1.03*1.06-1)*100', '10.27%'], ['(1.01*1.06-1)*100', '7.06%'],
    ['(220-150)/50*100-100', '40%'], ['(0.1*15000-0.06*5000)/100', '12.00%'], ['(-0.1*15000-0.06*5000)/100', '−18.00%'], ['1.5*-20-0.5*6', '−33%'], ['3*-20-2*6', '−72%'], ['3*-10-2*6', '−42%'], ['-0.5*6', '−3%'], ['-2*6', '−12%'], ['3*10-2*6', '18%'], ['1.5*20-3', '27%'], ['3*20-12', '48%'], ['(-100+12)/3', '−29.33%'], ['(1.1*0.9-1)*100', '−1.00%'], ['(1.12*0.82-1)*100', '−8.16%'], ['0.03*50000/5000*100', '30.00%'],
    ['9.5-0.4', '9.10%'], ['10.2-1.5', '8.70%'], ['(10.2-1.5)*0.8', '6.96%'], ['(9.5-0.4)*0.8', '7.28%'],
    ['(1000*1.2+9000)*0.9', '9,180'], ['(Math.sqrt(1.2*0.9)-1)*100', '3.92%'], ['((-9000+Math.sqrt(81000000+4*1000*9180))/2000-1)*100', '−7.51%'], ['10000-9180', '820']
  ]
});
