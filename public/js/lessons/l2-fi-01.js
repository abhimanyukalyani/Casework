/* Level II Fixed Income, Learning Module 1: The Term Structure and Interest Rate Dynamics.
   Original teaching text written for this site. */
LESSON('r2-fi-01', {
  minutes: 95,
  /* one color per idea, in symbols and drawings: 1 blue spot rates, 2 orange forward rates, 3 green prices */
  ink: { 'S': 1, 'f(': 2, 'P(': 3, 'F(': 3, 'DF': 3 },
  why: 'Every bond, swap and interest rate derivative is priced off a curve of interest rates, so this chapter is the engine room of Level II fixed income. You learn how spot, forward and par rates fit together, how to turn one into another, what the shape of the curve says about the economy and about expected returns, and how to measure and manage exposure to changes in that shape. The next chapters (binomial trees, embedded options, credit models) all assume you can do this fluently.',
  before: ['r1-fi-09', 'r1-fi-10', 'r1-fi-13'],
  outcomes: [
    'Explain how spot rates, forward rates, yield to maturity, expected returns and realised returns relate to one another and to the shape of the yield curve',
    'Use the forward pricing model and the forward rate model to calculate forward prices of zero-coupon bonds, forward rates from spot rates and spot rates from forward rates',
    'Bootstrap spot (zero) rates from a par curve, one maturity at a time',
    'Describe the assumption that active bond managers make about future spot rates compared with today’s forward rates, and what follows if spot rates evolve exactly as forwards predict',
    'Explain riding the yield curve, when it works, and calculate its horizon return against buying a bond that matures at the horizon',
    'Explain what a swap rate is, why the swap curve is used as a benchmark, how it is used in valuation, and derive discount factors from swap rates',
    'Calculate and interpret the swap spread and the I-spread, and distinguish them from the G-spread and Z-spread',
    'Describe short-term spreads (the TED spread and the interbank-to-OIS spread) that gauge economy-wide credit and liquidity risk',
    'Explain the traditional term structure theories (unbiased expectations, local expectations, liquidity preference, segmented markets, preferred habitat) and what each implies for forward rates and curve shape',
    'Describe the level, steepness and curvature factors and measure a portfolio’s exposure to them with key rate durations and shaping risk sensitivities',
    'Explain the maturity structure of yield volatilities and its effect on bond price volatility',
    'Explain how the business cycle and monetary policy move the yield curve and how a manager might position for expected curve changes',
    'Compare modern term structure models (Cox-Ingersoll-Ross, Vasicek, Ho-Lee) by what they assume and what they are used for'
  ],
  /* the path through the chapter: each part says why it comes where it does */
  parts: [
    { from: 'running-curve', h: 'Read every rate from one curve', why: 'Spot rates come first, because every other rate is built from them.' },
    { from: 'ytm-returns', h: 'Turn rates into returns', why: 'Now that you can read the curve, see what a bond on it really earns.' },
    { from: 'swap-curve', h: 'Measure against a benchmark', why: 'Real bonds are judged against a reference curve, so you need the swap curve and the spreads over it.' },
    { from: 'theories', h: 'Explain the shape, and how it moves', why: 'So far the curve was given. Now ask why it looks the way it does, and what happens when it changes.' },
    { from: 'modern-models', h: 'Model it', why: 'The last step turns these ideas into equations, which the next chapter uses to build interest rate trees.' }
  ],
  sections: [
    { id: 'running-curve', h: 'Spot rates and discount factors: the curve we use all chapter', q: 'What is money at one future date worth today?',
      link: 'Everything in this chapter is built from one set of rates, so we start there.',
      los: [0], blocks: [
      { h3: 'One payment, one rate' },
      { p: 'Start with the simplest possible bond: one that pays a single amount at a single date and nothing before. This is a **zero-coupon bond**. Its yield is the cleanest interest rate there is, because there are no coupons in the middle to muddy the picture. That yield is called the **spot rate** (or zero rate) for that maturity.' },
      { def: ['Spot rate (`S_T`)', 'The annual yield on a default-free zero-coupon bond that matures in T years, bought today. It is the rate for money lent from today until year T with no cash flows in between.'] },
      { p: 'If you know the spot rate for every maturity, you can value any default-free cash flow: discount each payment at the spot rate for its own date. That set of rates, plotted against maturity, is the **spot curve** (also called the zero curve or the term structure of interest rates).' },
      { h3: 'Turning the rate into a price' },
      { p: 'A **discount factor** is just the price today of 1 unit paid at time T. It is the spot rate turned into a price.' },
      { formula: 'DF_T = 1 ÷ (1 + S_T)^T', name: 'Discount factor', vars: [['DF_T', 'price today of 1 paid at year T'], ['S_T', 'T-year spot rate, as a decimal'], ['T', 'number of years']], where: 'The price of a zero-coupon bond per 100 of face value is `100 × DF_T`.' },
      { eg: 'Think of a discount factor as an exchange rate between "money now" and "money at year 3". If `DF₃` is 0.904562, then 100 delivered in three years is worth 90.4562 today. A higher spot rate makes future money cheaper today.' },
      { h3: 'The market we use all chapter' },
      { p: 'Throughout this chapter we use one invented, default-free, annual-pay market. Its spot curve slopes upwards: longer money costs more, as is normal in most economies most of the time.' },
      { table: { caption: 'The running spot curve for this chapter (annual compounding)', head: ['Maturity T', 'Spot rate `S_T`', '`(1 + S_T)^T`', 'Discount factor `DF_T`'], rows: [
        ['1', '2.50%', '1.025000', '0.975610'],
        ['2', '3.00%', '1.060900', '0.942596'],
        ['3', '3.40%', '1.105507', '0.904562'],
        ['4', '3.70%', '1.156418', '0.864739'],
        ['5', '3.90%', '1.210815', '0.825890']
      ] } },
      { worked: { title: 'Worked example: pricing a coupon bond with spot rates', setup: 'A 3-year government bond pays a 4% annual coupon on 100 of face value. Value it with the running spot curve.',
        steps: [
          'Year 1 cash flow 4 is discounted at `S₁`: `4 × 0.975610 = 3.9024`',
          'Year 2 cash flow 4 is discounted at `S₂`: `4 × 0.942596 = 3.7704`',
          'Year 3 cash flow 104 is discounted at `S₃`: `104 × 0.904562 = 94.0745`',
          'Price = `3.9024 + 3.7704 + 94.0745 = **101.7473**`'
        ],
        answer: 'The bond is worth 101.7473. Each cash flow has its own rate. We will reuse this bond to explain yield to maturity and realised returns.' } },
      { trap: 'Do not discount every cash flow of a coupon bond at the spot rate of its final maturity. That is a yield-to-maturity style shortcut and it misprices the bond whenever the curve is not flat.' },
      { key: 'Spot rates price single cash flows; a coupon bond is a bundle of zero-coupon bonds, each discounted at its own spot rate.' }
    ] },

    { id: 'forward-rates', h: 'Forward rates and the forward rate model', q: 'What rate does today’s curve set for a loan that starts later?',
      link: 'Spot rates cover loans that start today. Join two of them and a hidden third rate appears: the rate for a loan that starts in the future.',
      open: { type: 'flow', title: 'From spot rates to a forward rate to a bond price', quiet: true, steps: [
        { t: 'Spot rates', d: 'Loans that start today', tone: 1, big: '3.00% and 3.90%', after: 'for 2 years and for 5 years', pic: { w: 260, h: 140, draw: [
          ['line', 12, 118, 246, 118, 0], ['path', [[26, 97], [76, 72], [126, 52], [176, 37], [226, 27]], 1], ['dot', 26, 97, 1, 4], ['dot', 76, 72, 1, 7], ['dot', 126, 52, 1, 4], ['dot', 176, 37, 1, 4], ['dot', 226, 27, 1, 7],
          ['text', 76, 54, '3.00%', { size: 15, bold: true }], ['text', 220, 15, '3.90%', { size: 15, bold: true }], ['text', 26, 136, '1', { size: 14, soft: true }], ['text', 76, 136, '2', { size: 14, soft: true }], ['text', 126, 136, '3', { size: 14, soft: true }], ['text', 176, 136, '4', { size: 14, soft: true }], ['text', 226, 136, '5', { size: 14, soft: true }]] } },
        { t: 'Forward rate', d: 'A loan that starts later', tone: 2, big: '4.50%', after: 'a year, from year 2 to year 5', pic: { w: 260, h: 140, draw: [
          ['line', 20, 84, 240, 84, 0], ['line', 108, 84, 240, 84, 2, 7], ['path', [[108, 74], [130, 42], [174, 30], [218, 42], [240, 74]], 2, { curve: true, arrow: true }], ['dot', 20, 84, 0, 4], ['dot', 64, 84, 0, 4], ['dot', 108, 84, 2, 7], ['dot', 152, 84, 2, 4], ['dot', 196, 84, 2, 4], ['dot', 240, 84, 2, 7],
          ['text', 174, 64, '3 years', { size: 15, bold: true }], ['text', 22, 114, 'now', { size: 14, soft: true }], ['text', 64, 114, '1', { size: 14, soft: true }], ['text', 108, 114, '2', { size: 14, soft: true }], ['text', 152, 114, '3', { size: 14, soft: true }], ['text', 196, 114, '4', { size: 14, soft: true }], ['text', 240, 114, '5', { size: 14, soft: true }]] } },
        { t: 'Bond price', d: 'A bond you buy later', tone: 3, big: '87.62', after: 'in year 2, for 100 in year 5', pic: { w: 260, h: 140, draw: [
          ['line', 40, 104, 220, 104, 0], ['box', 24, 39, 48, 65, 'pay', 3], ['box', 188, 30, 48, 74, '100', 3], ['arrow', 86, 66, 176, 66, 3], ['text', 48, 128, 'year 2', { size: 14, soft: true }], ['text', 212, 128, 'year 5', { size: 14, soft: true }]] } }
      ], joins: ['divide out the first 2 years', 'discount 100 at that rate'] },
      los: [0, 1], blocks: [
      { h3: 'A rate agreed today for later' },
      { p: 'A **forward rate** is an interest rate agreed today for a loan that starts at a future date. If you agree now to lend for one year starting in year 2, the rate you lock in is a forward rate.' },
      { p: 'We write it `f(A, B−A)`: the loan starts at year A and lasts B−A years, so it ends at year B. Market slang for `f(2,3)` is "2y3y". And `f(0, T)` is simply the spot rate `S_T`.' },
      { p: 'Exam questions play on the second number. It is the length of the loan, not the end date, so `f(2,3)` ends at year 5, not year 3. Read it as "start, length".' },
      { fig: { type: 'sketch', title: 'f(2,3): the loan starts in year 2 and lasts 3 years', quiet: true, w: 500, h: 262, draw: [
        ['text', 160, 64, 'f(', { size: 46 }], ['text', 196, 64, '2', { size: 46, tone: 1, bold: true }], ['text', 219, 64, ',', { size: 46 }], ['text', 250, 64, '3', { size: 46, tone: 2, bold: true }], ['text', 274, 64, ')', { size: 46 }],
        ['path', [[196, 80], [196, 178]], 1, { arrow: true }], ['path', [[250, 80], [250, 104], [328, 104], [328, 178]], 2, { arrow: true }],
        ['text', 184, 134, 'starts in year 2', { at: 'end', bold: true, size: 17 }], ['text', 342, 134, 'lasts 3 years', { at: 'start', bold: true, size: 17 }],
        ['line', 34, 196, 454, 196, 0, 4], ['line', 202, 196, 454, 196, 2, 9], ['dot', 34, 196, 0, 5], ['dot', 118, 196, 0, 5], ['dot', 202, 196, 2, 9], ['dot', 286, 196, 2, 5], ['dot', 370, 196, 2, 5], ['dot', 454, 196, 2, 9],
        ['text', 34, 228, 'today', { soft: true }], ['text', 118, 228, '1', { soft: true }], ['text', 202, 228, '2', { soft: true }], ['text', 286, 228, '3', { soft: true }], ['text', 370, 228, '4', { soft: true }], ['text', 454, 228, '5', { soft: true }], ['text', 454, 252, 'ends here', { bold: true }]] } },
      { h3: 'Two routes to the same date must cost the same' },
      { fig: { type: 'sketch', title: 'Two routes from 1 today to 1.2108 in year 5', quiet: true, w: 520, h: 322, draw: [
        ['path', [[46, 134], [46, 62], [470, 62], [470, 133]], 1, { arrow: true }], ['path', [[46, 194], [46, 266], [170, 266]], 1, { arrow: true }], ['path', [[258, 266], [470, 266], [470, 196]], 2, { arrow: true }],
        ['text', 258, 24, 'Route 1: one long loan', { bold: true, size: 17 }], ['text', 258, 48, '5 years at 3.90%'], ['text', 258, 158, 'Same start, same end,', { soft: true }], ['text', 258, 180, 'so the same growth', { soft: true }],
        ['text', 108, 234, '2 years'], ['text', 108, 254, 'at 3.00%'], ['text', 358, 234, '3 years at'], ['text', 358, 254, 'the forward rate', { bold: true, tone: 2 }], ['text', 258, 316, 'Route 2: two loans joined up', { bold: true, size: 17 }],
        ['box', 4, 135, 84, 58, ['1', 'today']], ['box', 428, 135, 84, 58, ['1.2108', 'year 5']], ['box', 172, 237, 84, 58, ['1.0609', 'year 2']]] } },
      { p: 'Forward rates are not guesses. Today’s spot curve fixes them completely. Suppose you have 1 to invest for B years.' },
      { p: '**Route 1:** buy a B-year zero and earn `S_B` every year.' },
      { p: '**Route 2:** buy an A-year zero, and at the same time lock in the forward rate `f(A, B−A)` for the remaining B−A years.' },
      { p: 'Both routes are risk-free, and both start and end on the same dates, so they must grow 1 into the same amount. If they did not, you would borrow on the cheap route and lend on the expensive one for a free profit.' },
      { formula: '(1 + S_B)^B = (1 + S_A)^A × (1 + f(A, B−A))^(B−A)', name: 'The forward rate model', say: 'The long loan grows your money exactly as much as the two shorter loans joined up.',
        tex: '\\underbrace{(1+S_{B})^{B}}_{\\text{one loan to year }B}\\;=\\;\\underbrace{(1+S_{A})^{A}}_{\\text{a loan to year }A}\\;\\times\\;\\underbrace{\\left(1+f(A,\\,B-A)\\right)^{B-A}}_{\\text{the loan that starts at year }A}',
        forms: [['Solve it for the forward rate: divide the growth, then take the root for the length of the loan.', 'f(A, B−A) = [(1 + S_B)^B ÷ (1 + S_A)^A]^(1/(B−A)) − 1'], ['Or use discount factors: the earlier one divided by the later one gives the growth in between.', '(1 + f(A, B−A))^(B−A) = DF_A ÷ DF_B']] },
      { worked: { title: 'Worked example: three forward rates from our curve', setup: 'Our spot rates are 2.50%, 3.00%, 3.40%, 3.70% and 3.90% for years 1 to 5. Three steps give each answer.',
        grid: { head: ['Find', 'Divide the growth', 'Take the root for its length', 'Subtract 1'], rows: [
          ['`f(1,1)`, year 1 to year 2', '`(1 + S₂)² ÷ (1 + S₁) = 1.060900 ÷ 1.025000 = 1.035024`', 'One year, so none needed', '**3.5024%**'],
          ['`f(2,1)`, year 2 to year 3', '`(1 + S₃)³ ÷ (1 + S₂)² = 1.105507 ÷ 1.060900 = 1.042047`', 'One year, so none needed', '**4.2047%**'],
          ['`f(2,3)`, year 2 to year 5', '`(1 + S₅)⁵ ÷ (1 + S₂)² = 1.210815 ÷ 1.060900 = 1.141309`', '`1.141309^(1/3) = 1.045044`', '**4.5044%**']] },
        answer: 'So lending for year 2 alone is priced at 3.5024%, lending for year 3 alone at 4.2047%, and a three-year loan that starts in year 2 at 4.5044% a year. Check the first with discount factors: `DF₁ ÷ DF₂ = 0.975610 ÷ 0.942596 = 1.035024`, the same growth.' } },
      { h3: 'Going the other way: a spot rate is a chain of forwards' },
      { p: 'A long spot rate is what you get when you join short loans end to end. So any spot rate is the geometric average of the one-year forward rates up to its maturity. Here is the 3-year spot rate rebuilt from the forwards you just found.' },
      { fig: { type: 'chain', title: 'The 3-year spot rate, rebuilt one year at a time', quiet: true, start: ['1', 'today'], hops: [
        { by: 'grow at 2.5000%, `S₁`', to: ['1.025000', 'end of year 1'], tone: 1 }, { by: 'grow at 3.5024%, `f(1,1)`', to: ['1.060900', 'end of year 2'], tone: 2 }, { by: 'grow at 4.2047%, `f(2,1)`', to: ['1.105507', 'end of year 3'], tone: 2 }, { by: 'cube root, minus 1', to: ['3.40%', 'the 3-year spot rate'], tone: 1 }] } },
      { formula: '(1 + S_T)^T = (1 + S₁) × (1 + f(1,1)) × (1 + f(2,1)) × ... × (1 + f(T−1,1))', bare: true, where: 'Each bracket is one year of growth at the rate locked in for that year.' },
      { h3: 'Forwards above spots means a rising curve' },
      { table: { caption: 'Forward rates in our market', head: ['Year of the loan', 'Forward rate', 'Spot rate to that year end'], rows: [
        ['Year 1, `f(0,1)`', '2.5000%', '2.50%'], ['Year 2, `f(1,1)`', '3.5024%', '3.00%'], ['Year 3, `f(2,1)`', '4.2047%', '3.40%'], ['Year 4, `f(3,1)`', '4.6052%', '3.70%'], ['Year 5, `f(4,1)`', '4.7039%', '3.90%']] } },
      { fig: { type: 'sketch', title: 'Each year’s forward rate pulls the spot rate up', w: 520, h: 316, draw: [
        ['line', 50, 286, 500, 286, 0, 1], ['line', 50, 198, 500, 198, 0, 1], ['line', 50, 110, 500, 110, 0, 1], ['line', 50, 22, 500, 22, 0, 1], ['text', 40, 291, '2%', { at: 'end', size: 14, soft: true }], ['text', 40, 203, '3%', { at: 'end', size: 14, soft: true }], ['text', 40, 115, '4%', { at: 'end', size: 14, soft: true }], ['text', 40, 27, '5%', { at: 'end', size: 14, soft: true }],
        ['line', 54, 242, 136, 242, 2, 7], ['line', 144, 153.8, 226, 153.8, 2, 7], ['line', 234, 92, 316, 92, 2, 7], ['line', 324, 56.7, 406, 56.7, 2, 7], ['line', 414, 48.1, 496, 48.1, 2, 7],
        ['path', [[140, 242], [230, 198], [320, 162.8], [410, 136.4], [500, 118.8]], 1], ['dot', 140, 242, 1], ['dot', 230, 198, 1], ['dot', 320, 162.8, 1], ['dot', 410, 136.4, 1], ['dot', 500, 118.8, 1],
        ['text', 58, 58, 'The forward rate for each year', { at: 'start', bold: true, tone: 2 }], ['text', 498, 232, 'The spot rate: the average so far', { at: 'end', bold: true, tone: 1 }],
        ['text', 95, 308, 'year 1', { size: 14, soft: true }], ['text', 185, 308, 'year 2', { size: 14, soft: true }], ['text', 275, 308, 'year 3', { size: 14, soft: true }], ['text', 365, 308, 'year 4', { size: 14, soft: true }], ['text', 455, 308, 'year 5', { size: 14, soft: true }]] } },
      { p: 'From year 2 on, each forward rate sits above the spot rate for the same year end. That is no coincidence. The spot rate is an average of the forwards so far. If the next forward is above that average, it pulls the average up, and the next spot rate is higher.' },
      { p: 'Think of a running average of exam marks. If your next mark beats your average so far, the average rises. The forward rate is the next mark, and the spot rate is the average.' },
      { p: 'So forward rates above spot rates go hand in hand with a rising spot curve. When the spot curve is flat, forwards equal spots. When it slopes down, forwards sit below spots.' },
      { p: 'That gives you a quick check in the exam. `f(A, B−A)` must lie beyond `S_B` in the direction the curve is moving: above it on a rising curve, below it on a falling one. If your forward lands between `S_A` and `S_B`, look for a slip.' },
      { key: 'Two spot rates pin down the forward rate between them. When the curve rises, forwards sit above spots and pull them up.' }
    ] },

    { id: 'forward-pricing', h: 'The forward pricing model: forward prices of zero-coupon bonds', q: 'What price can you fix today for a bond you will receive later?',
      link: 'You can now fix a rate for a future loan. Buying a bond at a future date is the same deal stated as a price, so the same two routes give the answer.',
      los: [1], blocks: [
      { h3: 'The same deal, stated as a price' },
      { p: 'A forward contract on a bond fixes today the price you will pay at a future date to receive that bond. For a zero-coupon bond the fair forward price follows from the same "two routes" logic, but stated in prices instead of rates.' },
      { def: ['`F(A, B−A)`', 'The forward price, agreed today, to be paid at year A for a zero-coupon bond that matures at year B (so it has B−A years left at delivery). Per 1 of face value.'] },
      { h3: 'Two routes must cost the same' },
      { p: 'There are two ways to own that bond after year A. Route 1: buy the B-year zero today for `P(B)`. Route 2: put aside enough today to pay the forward price at year A, which costs `F × P(A)`, and take delivery of the same bond at year A. Both routes leave you holding the same bond after year A, with no risk, so their costs today must match: `P(B) = F × P(A)`. Divide by `P(A)` and you have the model.' },
      { formula: 'F(A, B−A) = P(B) ÷ P(A) = DF_B ÷ DF_A', name: 'The forward pricing model', vars: [['F(A, B−A)', 'forward price, paid at year A, for a zero maturing at year B'], ['P(T)', 'today’s price of a T-year zero per 1 of face value, which is `DF_T`']] },
      { h3: 'Two models, one statement' },
      { p: 'The forward pricing model and the forward rate model are the same statement. Since `P(B) = 1 ÷ (1 + S_B)^B` and `P(A) = 1 ÷ (1 + S_A)^A`, the forward price is exactly `1 ÷ (1 + f(A, B−A))^(B−A)`: the forward price discounts the bond’s face value at the forward rate.' },
      { worked: { title: 'Worked example: forward price of a zero delivered in 2 years that matures in 5', setup: 'Find `F(2,3)` per 100 of face value using the running curve.',
        steps: [
          '`P(5) = 0.825890` and `P(2) = 0.942596`',
          '`F(2,3) = 0.825890 ÷ 0.942596 = 0.876187`, or **87.6187** per 100',
          'Check with the forward rate: `100 ÷ (1 + f(2,3))³ = 87.6187`, using the unrounded `f(2,3)` of about 4.5044% from the previous section'
        ],
        answer: 'You would agree today to pay 87.6187 in two years for a bond that then has three years to run.' } },
      { worked: { title: 'Worked example: exploiting a mispriced forward', setup: 'A dealer quotes 88.00 to buy, at year 2, a zero maturing at year 5 (per 100). The fair value is 87.6187. Show the arbitrage.',
        steps: [
          'The quote is too high, so sell the forward: agree to deliver the 5-year zero at year 2 and receive 88.00 then',
          'Today, buy the 5-year zero for 82.5890 and fund it by borrowing 82.5890 for 2 years at `S₂ = 3.00%`',
          'At year 2 you owe `82.5890 × 1.060900 = 87.6187`',
          'Deliver the bond, receive 88.00, repay 87.6187: risk-free profit `88.00 − 87.6187 = **0.3813**`'
        ],
        answer: 'Any forward price other than `DF_B ÷ DF_A` creates a free lunch, which is why the model holds in a well-functioning market.' } },
      { trap: 'The forward price is not today’s price of the bond with B−A years left (that would be `P(3) = 90.4562` here). The forward price uses the forward rate for years 3 to 5 of the future, not today’s 3-year spot rate.' },
      { key: 'Forward price of a zero = `DF_B ÷ DF_A`; it equals face value discounted at the forward rate `f(A, B−A)`.' }
    ] },

    { id: 'three-curves', h: 'Spot, forward and par curves together: what the shape tells you', q: 'How do spot, forward and par rates line up, and what does the order tell you?',
      link: 'You have spot rates and forward rates. Add one more way to quote the same market, the par rate, and the shape of the curve starts to tell you something.',
      los: [0], blocks: [
      { h3: 'A third way to quote the market' },
      { p: 'Three curves describe the same market. The spot curve gives rates for single cash flows. The forward curve gives rates for future slices of time. The **par curve** gives, for each maturity, the coupon rate that would make a bond with that maturity price at exactly 100 using the spot curve.' },
      { formula: 'p_N = (1 − DF_N) ÷ (DF₁ + DF₂ + ... + DF_N)', name: 'Par rate', vars: [['p_N', 'par rate for maturity N: the coupon that prices the bond at 100'], ['DF_N', 'discount factor for the last year'], ['DF₁ + ... + DF_N', 'the annuity factor: value of 1 a year for N years']], where: 'A par bond pays `p_N` each year and 100 at the end, so `100 = p_N × (DF₁ + ... + DF_N) + 100 × DF_N`. Solve that for `p_N`.' },
      { h3: 'The three curves side by side' },
      { table: { caption: 'Spot, one-year forward and par rates in the running market', head: ['Maturity', 'Spot', 'Forward for that year', 'Par'], rows: [
        ['1', '2.50%', '2.5000%', '2.5000%'],
        ['2', '3.00%', '3.5024%', '2.9926%'],
        ['3', '3.40%', '4.2047%', '3.3810%'],
        ['4', '3.70%', '4.6052%', '3.6681%'],
        ['5', '3.90%', '4.7039%', '3.8576%']
      ] } },
      { fig: { type: 'line', title: 'On a rising curve, forwards sit on top, spots below them and par rates lowest', x: 'Maturity (years)', y: 'Rate (%)', series: [{ name: 'One-year forward', pts: [[1, 2.5], [2, 3.5024], [3, 4.2047], [4, 4.6052], [5, 4.7039]] }, { name: 'Spot', pts: [[1, 2.5], [2, 3], [3, 3.4], [4, 3.7], [5, 3.9]] }, { name: 'Par', pts: [[1, 2.5], [2, 2.9926], [3, 3.381], [4, 3.6681], [5, 3.8576]], dash: true }], note: 'Each forward rate is drawn at the end of the year it covers.' } },
      { h3: 'Why they always line up this way' },
      { p: 'On an upward-sloping curve the ordering is always: forward above spot above par (for maturities beyond the first). The par rate is a coupon-weighted blend of spot rates up to maturity, so it is pulled down by the cheaper early years. The forward rate is the marginal rate for the last slice, so it is above the average. On a downward-sloping curve the order flips: forward below spot below par. On a flat curve all three coincide.' },
      { tip: 'Remember "marginal, average, coupon-weighted average": forward is the marginal cost of extending a loan by one year, spot is the average, par is an average weighted towards early cash flows.' },
      { h3: 'What the slope signals' },
      { p: 'A curve that rises steeply usually signals that markets expect short rates to climb (often early in a recovery) and that investors demand extra compensation to lock money up for longer. A flat curve suggests short rates are expected to stay put or that the cycle is turning. A downward-sloping (inverted) curve usually signals that markets expect short rates to fall, often because they expect a slowdown and central bank cuts. The section on term structure theories explains why economists disagree about how much of the slope is expectations and how much is risk premium.' },
      { key: 'Upward curve: forward above spot above par; downward curve: forward below spot below par; flat curve: all equal.' }
    ] },

    { id: 'bootstrapping', h: 'Bootstrapping spot rates from the par curve', q: 'Where do spot rates come from when the market only shows coupon bonds?',
      link: 'Until now the spot curve was handed to you. The last section turned spot rates into par rates. Run that backwards and you can find the spot curve yourself.',
      los: [2], blocks: [
      { h3: 'What the market shows, and what we want' },
      { p: 'In real markets we rarely see zero-coupon yields directly for every maturity. What we see are coupon bonds, usually trading near par. **Bootstrapping** recovers the spot curve from the par curve one maturity at a time, using spot rates already found to strip out the earlier coupons.' },
      { eg: 'It is like working out the weight of each item in a stack of shopping bags. You weigh one bag (the 1-year bond, which has only one cash flow). Then you weigh two bags together and subtract the first to find the second. Each step uses the answer from the step before.' },
      { h3: 'One maturity at a time' },
      { p: 'The logic at each step: a par bond with N years to maturity prices at 100. Its coupons in years 1 to N−1 can be valued with the spot rates already found. Whatever is left of the 100 must be the present value of the final payment (coupon plus 100), and that pins down the N-year spot rate.' },
      { fig: { type: 'flow', title: 'One round of bootstrapping', steps: [['Take the next par bond', 'Its price is 100'], ['Value its early coupons', 'Use the spot rates you already have'], ['Subtract them from 100', 'What is left is the value of the last payment'], ['Solve for the new spot rate', 'Then move on to the next maturity']] } },
      { formula: '100 = p_N × DF₁ + p_N × DF₂ + ... + p_N × DF_(N−1) + (100 + p_N) × DF_N', name: 'The bootstrapping equation', vars: [['p_N', 'par rate for maturity N, in percent of face value'], ['DF₁ ... DF_(N−1)', 'discount factors already found in earlier steps'], ['DF_N', 'the only unknown']], where: 'Once you have `DF_N`, the spot rate follows: `S_N = (1 ÷ DF_N)^(1/N) − 1`.' },
      { h3: 'The par curve we start from' },
      { table: { caption: 'Observed par curve for the running market (annual coupons)', head: ['Maturity', 'Par rate'], rows: [['1', '2.5000%'], ['2', '2.9926%'], ['3', '3.3810%'], ['4', '3.6681%']] } },
      { worked: { title: 'Worked example: bootstrapping years 1 to 3', setup: 'Use the par curve above to recover the spot rates.',
        steps: [
          'Year 1: a 1-year par bond pays 102.5000 at year 1 and costs 100. So 100 = `102.5 ÷ (1 + S₁)`, giving `S₁ = **2.50%**`. A 1-year par rate is always the 1-year spot rate',
          'Year 2: the 2-year par bond pays 2.9926 at year 1 and 102.9926 at year 2. Value the first coupon at `S₁`: `2.9926 ÷ 1.025 = 2.9196`',
          'What is left for the final cash flow: `100 − 2.9196 = 97.0804`. So `102.9926 ÷ (1 + S₂)² = 97.0804`',
          '`(1 + S₂)² = 102.9926 ÷ 97.0804 = 1.060900`, so `S₂ = √1.060900 − 1 = **3.00%**`',
          'Year 3: the 3-year par bond pays 3.3810, 3.3810 and 103.3810. Value the first coupon at `S₁`: `3.3810 ÷ 1.025 = 3.298537` (we keep six decimals here so rounding does not creep in)',
          'Value the second coupon at `S₂`: `3.3810 ÷ 1.0609 = 3.186917`',
          'What is left: `100 − 3.298537 − 3.186917 = 93.514546`, so `(1 + S₃)³ = 103.3810 ÷ 93.514546 = 1.105507`',
          '`S₃ = 1.105507^(1/3) − 1 = **3.40%**`'
        ],
        answer: 'The bootstrap returns exactly the running spot curve: 2.50%, 3.00%, 3.40%. Continuing with the 4-year par rate of 3.6681% gives `S₄ = 3.70%`.' } },
      { h3: 'The spreadsheet version' },
      { p: 'The same method works in discount factor form, which is how spreadsheets do it: `DF_N = (1 − p_N × (DF₁ + ... + DF_(N−1))) ÷ (1 + p_N)`, with `p_N` written as a decimal. For year 2: `DF₂ = (1 − 0.029926 × 0.975610) ÷ 1.029926 = 0.942596`, which is the discount factor in our table.' },
      { trap: 'Each step must discount earlier coupons at their own spot rates, not at the par rate of the bond being stripped. Using the par rate for every cash flow just gives you the par rate back and teaches you nothing.' },
      { tip: 'With semiannual coupons the method is identical, but each period is half a year, rates are per period (half the annual rate) and the exponent counts periods.' },
      { key: 'Bootstrapping peels off coupons you can already price, so each new par rate reveals exactly one new spot rate.' }
    ] },

    { id: 'ytm-returns', h: 'Yield to maturity, expected return and realised return', q: 'If you buy a bond and hold it, what will you really earn?',
      link: 'You can now price any bond off the curve. The next question is what that price means for your return, starting with the number everyone quotes: yield to maturity.',
      los: [0], blocks: [
      { h3: 'One number for the whole bond' },
      { p: '**Yield to maturity (YTM)** is the single discount rate that makes the present value of all a bond’s cash flows equal its price. It is a convenient summary, but it is an average: a complicated blend of the spot rates for each cash flow date, weighted towards the dates with the biggest cash flows.' },
      { worked: { title: 'Worked example: the YTM of our 3-year 4% bond', setup: 'The bond’s price from the spot curve is 101.7473. Find the single rate y that solves `4 ÷ (1 + y) + 4 ÷ (1 + y)² + 104 ÷ (1 + y)³ = 101.7473`.',
        steps: [
          'Solve with a calculator (`N = 3`, `PMT = 4`, `FV = 100`, `PV = −101.7473`): `y = **3.3778%**`',
          'Notice that 3.3778% lies between `S₁ = 2.50%` and `S₃ = 3.40%`, very close to `S₃` because the 104 at year 3 dominates the cash flows'
        ],
        answer: 'YTM is 3.3778%, slightly below the 3-year spot rate because the early coupons are discounted at lower spot rates.' } },
      { h3: 'When does the realised return equal the YTM?' },
      { p: 'The **realised return** is what you actually earn, computed after the fact from the cash you put in and the cash you end up with. The **expected return** is your forecast of it today. YTM equals the realised return only if three things all hold:' },
      { list: [
        'You hold the bond until it matures (no sale at an unknown price before then).',
        'Every coupon and principal payment is made in full and on time (no default).',
        'Every coupon is reinvested at a rate equal to the YTM until maturity.'
      ] },
      { p: 'The third condition is the one that usually breaks. Coupons are reinvested at whatever rates prevail when they arrive, and those rates are not the YTM.' },
      { worked: { title: 'Worked example: realised return under three reinvestment stories', setup: 'Buy the 3-year 4% bond at 101.7473 and hold it to maturity. Compute the value at year 3 and the annualised realised return.',
        steps: [
          'Story A, reinvest at the YTM of 3.3778%: year 1 coupon grows to `4 × 1.033778² = 4.2748`, year 2 coupon grows to `4 × 1.033778 = 4.1351`, plus 104 at maturity. Total 112.4099. Return = `(112.4099 ÷ 101.7473)^(1/3) − 1 = **3.3778%**`, exactly the YTM',
          'Story B, reinvest at today’s forward rates (`f(1,2) = 3.8530%` for the first coupon, `f(2,1) = 4.2047%` for the second): `4 × 1.038530² = 4.3142` and `4 × 1.042047 = 4.1682`, total `4.3142 + 4.1682 + 104 = 112.4824`. Return = `(112.4824 ÷ 101.7473)^(1/3) − 1 = **3.4000%**`, which is `S₃`',
          'Story C, rates drop and every coupon is reinvested at 2.00%: `4 × 1.02² = 4.1616` and `4 × 1.02 = 4.0800`, total 112.2416. Return = `(112.2416 ÷ 101.7473)^(1/3) − 1 = **3.3262%**`, below the YTM'
        ],
        answer: 'The YTM is only one possible outcome. If future rates turn out to be today’s forwards, a held-to-maturity coupon bond earns the spot rate of its maturity, not its YTM.' } },
      { p: 'Story B has a neat explanation. If every cash flow is rolled forward to year 3 at the locked-in forward rates, then each cash flow’s value at year 3 is its present value times `(1 + S₃)³`. Adding them up gives `Price × (1 + S₃)³ = 101.7473 × 1.105507 = 112.4824`. The whole bond therefore grows at `S₃`.' },
      { trap: 'YTM is not the expected return of a bond in general. It is a reasonable estimate only if the curve is flat, rates do not change and there is no default. If you sell before maturity, the sale price (driven by rate changes) can swamp the reinvestment effect.' },
      { h3: 'The coupon effect' },
      { p: 'On a rising spot curve, a bond with a higher coupon has more of its value paid early, when spot rates are lower, so its YTM is a little lower than that of a lower-coupon bond with the same maturity. Our 4% bond has a YTM of 3.3778%; a 3-year bond priced at par on the same curve yields 3.3810% (the par rate from the previous part); a 3-year zero yields 3.40%. Same maturity, three different yields, all priced fairly. That is why YTM is a weak basis for comparing bonds across coupons.' },
      { key: 'YTM equals the realised return only if you hold to maturity, nothing defaults and every coupon is reinvested at the YTM; with forward-rate reinvestment the return is the maturity’s spot rate.' }
    ] },

    { id: 'active-management', h: 'Forward rates as a break-even: the assumption behind active bond management', q: 'When does a longer bond earn more than a short one?',
      link: 'Reinvesting at the forward rates gave exactly the spot rate, with nothing extra. That was no accident. It is the starting point that every active bond manager tries to beat.',
      los: [3], blocks: [
      { h3: 'What break-even means' },
      { p: 'Forward rates are often described as the market’s "break-even" path for future spot rates. Here is what that means precisely: if future spot rates turn out to be exactly today’s forward rates, then every default-free bond, whatever its maturity, earns the same return over the next period, and that return is today’s one-period spot rate.' },
      { worked: { title: 'Worked example: everyone earns 2.50% if rates follow the forwards', setup: 'Buy a 3-year zero today and sell it in one year. Assume that in one year the 2-year spot rate equals today’s forward rate `f(1,2)`.',
        steps: [
          'Today’s price: `100 × DF₃ = 90.4562`',
          '`f(1,2) = (1.105507 ÷ 1.025)^(1/2) − 1 = 3.8530%`',
          'In one year the bond is a 2-year zero priced at `100 ÷ (1 + f(1,2))²`, which works out to `100 × DF₃ ÷ DF₁ = 90.4562 × 1.025 = 92.7176`',
          'One-year return = `92.7176 ÷ 90.4562 − 1 = **2.5000%**`, which is `S₁`',
          'Repeat for the 5-year zero: price 82.5890 today; in a year it is a 4-year zero; at `f(1,4) = 4.2530%` its price is `100 ÷ 1.042530⁴ = 84.6537`; return = `84.6537 ÷ 82.5890 − 1 = 2.50%` again'
        ],
        answer: 'If the curve rolls forward exactly as the forwards imply, a 1-year bill, a 3-year zero and a 5-year zero all earn 2.50% over the year. Taking more duration earns nothing extra.' } },
      { h3: 'The rule for active managers' },
      { p: 'This gives the core rule of active fixed income management. A manager earns more than the one-period rate from holding longer bonds only if future spot rates turn out lower than the forward rates priced today. The question is never "will rates rise?" but "will rates rise by more or less than the forwards already imply?"' },
      { list: [
        'If you expect future spot rates to be **below** today’s forwards, bonds look cheap: buy longer duration than your benchmark, because their prices will be higher than the forwards imply.',
        'If you expect future spot rates to be **above** today’s forwards, bonds look expensive: shorten duration.',
        'If you expect future spot rates to equal today’s forwards, there is no edge from duration: all maturities earn the short rate.'
      ] },
      { worked: { title: 'Worked example: a manager with a view', setup: 'A manager believes that in one year the 2-year spot rate will be 3.20%, below the forward of 3.8530%. What return does she expect on the 3-year zero over the year?',
        steps: [
          'Expected price in a year: `100 ÷ 1.032² = 93.8946`',
          'Expected return = `93.8946 ÷ 90.4562 − 1 = **3.8012%**`',
          'Compare with 2.50% on the 1-year bill: her view is worth an expected 1.30 percentage points'
        ],
        answer: 'Her edge comes entirely from expecting rates below the forward path, even though she does not need to expect rates to fall from today’s 3.00% 2-year level to see the gain.' } },
      { trap: 'An upward-sloping curve does not by itself mean that long bonds will outperform. If rates rise exactly as the forwards say, the higher yield on long bonds is wiped out by price losses, and every bond earns the short rate.' },
      { key: 'If spot rates evolve as forwards predict, all bonds earn the one-period rate; beating it requires correctly expecting rates below the forwards.' }
    ] },

    { id: 'riding-curve', h: 'Riding the yield curve', q: 'Can you earn more just by letting a bond grow shorter?',
      link: 'Beating the short rate needs future rates below the forwards. The best-known trade built on that idea assumes that the curve simply stays still.',
      los: [4], blocks: [
      { h3: 'Buy long, sell before maturity' },
      { p: '**Riding the yield curve** (also called rolling down the curve) means buying a bond with a maturity longer than your investment horizon and selling it at the horizon. The bet is that the curve stays roughly where it is. As time passes, the bond becomes a shorter bond, and on an upward-sloping curve shorter bonds trade at lower yields. A falling yield means a rising price, so you gain on top of the bond’s original yield.' },
      { eg: 'Picture a slide. A 5-year bond sits high up at a 3.90% yield. In two years it has become a 3-year bond, and 3-year bonds yield only 3.40%. It has slid down the curve, and its price has gone up because its yield has gone down.' },
      { h3: 'When it works' },
      { p: 'Two conditions make it work. The curve must slope **upwards** (otherwise there is no slide to roll down), and it must stay **stable**, meaning the curve in the future looks like today’s curve rather than rising along the forward path. The steeper the curve, the bigger the reward.' },
      { worked: { title: 'Worked example: two ways to invest for two years', setup: 'An investor has a 2-year horizon. Option 1: buy a 2-year zero and hold it to maturity. Option 2: buy a 5-year zero and sell it at the end of year 2. Assume the spot curve in two years is the same as today.',
        steps: [
          'Option 1: price `100 × DF₂ = 94.2596`, receive 100 at year 2. Annual return = `S₂ = **3.00%**` (6.0900% over the two years)',
          'Option 2: buy the 5-year zero at `100 × DF₅ = 82.5890`',
          'At year 2 it has 3 years left. With an unchanged curve it is priced at the 3-year spot rate of 3.40%: `100 ÷ 1.034³ = 90.4562`',
          'Two-year return = `90.4562 ÷ 82.5890 − 1 = 9.5257%`',
          'Annualised = `(90.4562 ÷ 82.5890)^(1/2) − 1 = **4.6545%**`'
        ],
        answer: 'Riding the curve earns 4.6545% a year against 3.00% from the matching-maturity bond, a pickup of about 1.65 percentage points a year, as long as the curve holds still.' } },
      { fig: { type: 'bars', title: 'Annual return over the two years if the curve holds still', unit: '%', items: [['Ride: buy the 5-year zero, sell at year 2', 4.6545], ['Match: buy the 2-year zero, hold it', 3]], dp: 4, note: 'The gap is the reward for sliding down a rising curve. It disappears if rates rise along the forward path.' } },
      { worked: { title: 'Worked example: what if the curve follows the forwards instead?', setup: 'Now assume that in two years the 3-year spot rate equals today’s forward rate `f(2,3) = 4.5044%`.',
        steps: [
          'Sale price at year 2 = `100 ÷ (1 + f(2,3))³ = 87.6187` (exactly the forward price we found earlier)',
          'Annualised return = `(87.6187 ÷ 82.5890)^(1/2) − 1 = **3.0000%**`'
        ],
        answer: 'Exactly the same as the 2-year zero. The pickup only exists if rates end up below the forward path, which is the active management rule from the previous section applied to one trade.' } },
      { p: 'So the break-even for the ride is the forward rate: the strategy beats the matching-maturity bond as long as the 3-year rate in two years ends up below 4.5044%. Today it is 3.40%, so rates have a cushion of about 1.10 percentage points to rise before the ride loses.' },
      { trap: 'Riding the curve adds duration: you hold a 5-year bond, not a 2-year one, and you must sell it at an uncertain price. A large rise in rates (more than the forwards imply) produces a loss compared with the safe strategy. Riding is a bet on a stable curve, not a free lunch.' },
      { tip: 'Annualised ride return on zeros with an unchanged curve equals a forward rate: here `[(1.039)⁵ ÷ (1.034)³]^(1/2) − 1`, which is `f(3,2)`. You earn the forward rate for the years you sold off.' },
      { key: 'Riding an upward-sloping, stable curve earns more than buying a bond that matures at the horizon; it breaks even if rates rise exactly to the forward path.' }
    ] },

    { id: 'swap-curve', h: 'The swap rate curve as a benchmark', q: 'Which curve does the market measure everything against?',
      link: 'So far there was one default-free curve. Banks and dealers mostly price from another one, made from swaps, and you already know how to read it: a swap rate is a par rate.',
      los: [5], blocks: [
      { h3: 'What a swap rate is' },
      { p: 'An **interest rate swap** is an agreement between two parties to exchange interest payments on a notional amount: one pays a fixed rate, the other pays a floating rate that resets to a short-term reference rate. No principal changes hands. The fixed rate that makes the swap worth zero to both sides when it is agreed is the **swap rate**. Plotting swap rates against maturity gives the **swap rate curve** (or swap curve).' },
      { def: ['Swap rate', 'The fixed rate in an interest rate swap that gives the swap zero value at initiation. It is the par rate of a hypothetical bond discounted with the swap curve’s own discount factors.'] },
      { h3: 'Why it is a par rate' },
      { p: 'Why is the swap rate a par rate? The floating leg, with its rate reset each period to the market rate, is worth par (its notional) at each reset date, in the same way that a floating-rate note resetting to market is worth par. For the swap to be worth zero, the fixed leg plus the notional must also be worth par. A fixed leg plus notional is just a fixed-coupon bond, so the swap rate is the coupon that prices that bond at par.' },
      { formula: '1 = s_N × (DF₁ + DF₂ + ... + DF_N) + DF_N', name: 'Swap rate as a par rate', vars: [['s_N', 'N-year swap rate, as a decimal, with annual payments'], ['DF_t', 'swap curve discount factor for year t']], where: 'Rearranged for bootstrapping: `DF_N = (1 − s_N × (DF₁ + ... + DF_(N−1))) ÷ (1 + s_N)`.' },
      { h3: 'Why market participants use the swap curve' },
      { list: [
        '**Liquidity**: swap markets are among the deepest in fixed income, with tight bid-ask spreads and continuous quotes.',
        '**Wide range of maturities**: swaps are quoted for a full grid of maturities (from under a year to 30 years and more), while government bonds exist only at the maturities the government chooses to issue, leaving gaps.',
        '**Reflects bank credit and funding**: banks and many corporations borrow at rates linked to the interbank market rather than the government rate, so a curve built from swaps is closer to their own cost of funds than the government curve is.',
        '**Fewer technical distortions**: government yields can be pushed around by supply, central bank buying, tax treatment, or a particular bond being scarce in the repo market. Swaps are created freely in any amount, so they avoid these quirks.',
        '**Comparability**: because the curve is quoted the same way across currencies, it is a common yardstick for spreads.'
      ] },
      { p: 'Who prefers which? Wholesale banks and dealers, and most of the derivatives world, value positions off the swap curve. Retail-oriented banks and investors with mainly government holdings, and many in countries with a large, liquid government market, lean on the government curve.' },
      { p: 'A note on the modern market: swaps used to reference Libor, an unsecured interbank rate, so swap rates carried a meaningful bank credit premium. After the Libor reforms, the main USD reference rate became SOFR, a secured overnight rate, and most new swaps now reference overnight rates. Those swap curves carry less bank credit risk than the old Libor curves, but the swap curve remains the main benchmark for the reasons above.' },
      { worked: { title: 'Worked example: discount factors from swap rates', setup: 'The 1-, 2- and 3-year swap rates (annual fixed payments) are 2.80%, 3.30% and 3.70%. Derive the swap discount factors.',
        steps: [
          'Year 1: `DF₁ = 1 ÷ 1.028 = 0.972763`',
          'Year 2: `0.033 × DF₁ = 0.032101`; `1 − 0.032101 = 0.967899`; `DF₂ = 0.967899 ÷ 1.033 = **0.936979**`',
          'Year 3: `DF₁ + DF₂ = 1.909741`; `0.037 × 1.909741 = 0.070660`; `1 − 0.070660 = 0.929340`; `DF₃ = 0.929340 ÷ 1.037 = **0.896181**`',
          'Implied swap zero rates: 2.80%, `(1 ÷ 0.936979)^(1/2) − 1 = 3.3083%`, `(1 ÷ 0.896181)^(1/3) − 1 = 3.7213%`',
          'Check that the 2-year swap prices at par: `3.30 × (0.972763 + 0.936979) + 100 × 0.936979 = 100.0000`'
        ],
        answer: 'Swap discount factors are bootstrapped exactly like government spot rates, because swap rates are par rates.' } },
      { worked: { title: 'Worked example: valuing a bank bond off the swap curve', setup: 'A 3-year bank bond pays a 4% annual coupon. A dealer values bank paper at the swap curve with no extra spread.',
        steps: [
          'Year 1: `4 × 0.972763 = 3.8911`',
          'Year 2: `4 × 0.936979 = 3.7479`',
          'Year 3: `104 × 0.896181 = 93.2028`',
          'Value = `3.8911 + 3.7479 + 93.2028 = **100.8418**`'
        ],
        answer: 'If the bond actually trades lower than 100.8418, the market is charging a spread over swaps for this issuer.' } },
      { key: 'A swap rate is the par rate of the swap curve; swap curves are liquid, cover every maturity and track funding costs, so they are the main benchmark for spreads and valuation.' }
    ] },

    { id: 'swap-spread', h: 'Swap spreads, I-spreads, G-spreads and Z-spreads', q: 'How much extra yield is a bond paying, and over what?',
      link: 'With two benchmark curves, government and swap, you can measure how far any yield sits above each of them.',
      los: [6], blocks: [
      { h3: 'The swap curve against the government curve' },
      { p: 'Once you have two benchmark curves, government and swap, you can measure spreads against either. Each spread answers a slightly different question.' },
      { def: ['Swap spread', 'The swap rate minus the yield on a government bond of the same maturity. It measures how much more the swap market charges than the government for the same term.'] },
      { formula: 'Swap spread_N = swap rate_N − government yield_N', name: 'Swap spread', vars: [['N', 'the same maturity for both rates, quoted on the same basis']], where: 'Usually given in basis points (bp), where 1 bp = 0.01%.' },
      { worked: { title: 'Worked example: swap spreads in the running market', setup: 'Government par yields: 2-year 2.9926%, 3-year 3.3810%. Swap rates: 2-year 3.30%, 3-year 3.70%.',
        steps: [
          '2-year swap spread = `3.30% − 2.9926% = 0.3074%`, or **30.74 bp**',
          '3-year swap spread = `3.70% − 3.3810% = 0.3190%`, or **31.90 bp**'
        ],
        answer: 'Swaps price about 31 bp over governments in this market.' } },
      { p: 'What drives the swap spread? Historically it reflected the extra credit risk of banks over the government plus the liquidity and technical advantages of government bonds. A widening swap spread was read as rising concern about bank credit or a scramble for the safety of government paper. With overnight-rate swaps, the credit part is smaller, and supply and demand (heavy government issuance, balance sheet constraints at dealers, hedging flows) matter more. At long maturities swap spreads have at times been negative, meaning swaps yield less than government bonds, which is a sign of how much technical factors can dominate.' },
      { h3: 'Spreads on a corporate bond: I-spread and G-spread' },
      { def: ['I-spread (interpolated spread)', 'A bond’s yield to maturity minus the swap rate of the same maturity (interpolated if no swap exactly matches). It is the bond’s spread over the swap curve.'] },
      { def: ['G-spread', 'A bond’s yield to maturity minus the yield of a government bond of the same maturity (also interpolated where needed).'] },
      { worked: { title: 'Worked example: I-spread and G-spread on a corporate bond', setup: 'A 3-year corporate bond pays a 5% annual coupon and yields 4.60%. Use the running market.',
        steps: [
          'Price check at 4.60%: `5 ÷ 1.046 + 5 ÷ 1.046² + 105 ÷ 1.046³ = 4.7801 + 4.5699 + 91.7475 = 101.0975`',
          'I-spread = 4.60% − 3.70% (3-year swap rate) = 0.90%, or **90 bp**',
          'G-spread = 4.60% − 3.3810% (3-year government yield) = 1.2190%, or **121.90 bp**',
          'Note that G-spread minus I-spread = `121.90 − 90 = 31.90` bp, the 3-year swap spread'
        ],
        answer: 'Against swaps the bond pays 90 bp; against governments 121.90 bp. The difference is just the swap spread, so always state which benchmark you mean.' } },
      { h3: 'The Z-spread' },
      { p: 'The I- and G-spreads compare one yield with one yield, which ignores the shape of the curve. The **Z-spread** (zero-volatility spread) is the single constant spread that, added to every spot rate on the benchmark curve, makes the discounted cash flows equal the bond’s price. It respects the term structure because each cash flow is discounted at its own spot rate plus the spread.' },
      { formula: 'Price = Σ_t CF_t ÷ (1 + S_t + Z)^t', name: 'Z-spread', vars: [['CF_t', 'cash flow at time t'], ['S_t', 'benchmark spot rate for time t'], ['Z', 'the Z-spread: one constant added to every spot rate']], where: 'There is no direct solution for Z. It is found by trial and error or with a solver.' },
      { worked: { title: 'Worked example: Z-spread of the corporate bond over government spot rates', setup: 'Find Z such that the bond’s three cash flows, discounted at `S_t + Z`, sum to 101.0975.',
        steps: [
          'A solver gives `Z = 1.2277%`, or **122.77 bp**',
          'Verify: `5 ÷ (1.025 + 0.012277) = 4.8203`; `5 ÷ (1.030 + 0.012277)² = 4.6026`; `105 ÷ (1.034 + 0.012277)³ = 91.6747`',
          'Sum = `4.8203 + 4.6026 + 91.6747 = 101.0976`, the market price to rounding'
        ],
        answer: 'The Z-spread (122.77 bp) is close to, but not equal to, the G-spread (121.90 bp). They would match only on a flat curve.' } },
      { fig: { type: 'bars', title: 'The same corporate bond, three spreads', unit: 'bp', items: [['I-spread', 90, 'over the 3-year swap rate'], ['G-spread', 121.9, 'over the 3-year government yield'], ['Z-spread', 122.77, 'over every government spot rate']], note: 'The spread you quote depends on the benchmark you measure from.' } },
      { trap: 'Do not mix benchmarks. An I-spread is over swaps, a G-spread is over government yields, and a Z-spread is over a whole spot curve (government or swap, which you must state). For a bond with embedded options you need the option-adjusted spread, which is covered in the chapter on bonds with embedded options.' },
      { key: 'Swap spread = swap rate − government yield; I-spread = bond yield − swap rate; G-spread = bond yield − government yield; Z-spread is a constant spread over every spot rate.' }
    ] },

    { id: 'funding-spreads', h: 'Short-term spreads that gauge credit and liquidity stress', q: 'How can two short rates warn you about trouble in the banks?',
      link: 'The same idea, one rate minus another, also works at the very short end. There it measures worry about banks.',
      los: [7], blocks: [
      { h3: 'Two spreads to watch' },
      { p: 'Two short-maturity spreads are watched as quick thermometers for stress in the banking system and the wider economy. Both compare a rate that contains bank credit and liquidity risk with one that contains little or none.' },
      { def: ['TED spread', 'The rate on a short-term unsecured interbank loan (historically 3-month Libor) minus the yield on a government bill of the same maturity (the US Treasury bill, the "T" in TED). It measures the price of lending to banks rather than to the government.'] },
      { def: ['Interbank-to-OIS spread', 'A short-term unsecured interbank term rate (historically 3-month Libor) minus the overnight indexed swap (OIS) rate of the same term. The OIS rate is the fixed rate swapped for compounded overnight rates over the term, so it reflects expected policy rates with almost no bank credit risk.'] },
      { h3: 'Why they widen when banks look risky' },
      { p: 'Why does each work? A government bill is the safest short asset. A bank term loan adds two risks: the bank might fail before the loan is repaid (credit risk) and cash might become hard to obtain (liquidity risk). The OIS rate strips out expectations of policy rates, because it is built from the overnight rate the central bank targets. So the interbank-to-OIS spread isolates the extra premium banks charge each other for term lending, while the TED spread also captures the flight to safety into government bills.' },
      { worked: { title: 'Worked example: calm market versus stressed market', setup: 'Calm: 3-month bill 3.85%, 3-month unsecured interbank rate 4.20%, 3-month OIS 3.95%. Stress: the interbank rate jumps to 5.10%, investors rush into bills, pushing the bill yield down to 3.40%, and OIS stays at 3.95% because the policy rate path has not changed.',
        steps: [
          'Calm TED spread = `4.20% − 3.85% = 0.35%`, or **35 bp**',
          'Calm interbank-to-OIS spread = `4.20% − 3.95% = 0.25%`, or **25 bp**',
          'Stressed TED spread = `5.10% − 3.40% = 1.70%`, or **170 bp**',
          'Stressed interbank-to-OIS spread = `5.10% − 3.95% = 1.15%`, or **115 bp**'
        ],
        answer: 'Both spreads widen sharply in stress. The TED spread widens more because two forces push it: banks look riskier and bills become more sought after.' } },
      { h3: 'What is used today' },
      { p: 'Today’s equivalents. Since panel Libor was retired and SOFR became the main USD reference rate, the same idea is applied with whatever measures exist in each market: the gap between a term unsecured bank funding rate (or a credit-sensitive bank rate index) and a risk-free overnight-based rate or OIS rate, and the gap between bank funding rates and government bill yields. Note that SOFR itself is a secured, near risk-free rate, so a SOFR-based OIS plays the role of the low-risk leg, not the bank-risk leg.' },
      { trap: 'A rise in the TED spread is not necessarily a rise in bank risk alone. Bill yields can fall because of a flight to quality or a shortage of bills. The interbank-to-OIS spread is the cleaner gauge of bank credit and liquidity risk.' },
      { key: 'TED (bank rate minus bill) and interbank-to-OIS (bank rate minus OIS) widen when markets fear bank credit and liquidity risk; interbank-to-OIS isolates the bank premium more cleanly.' }
    ] },

    { id: 'theories', h: 'Traditional theories of the term structure', q: 'Why does the curve have the shape it has?',
      link: 'We have used forward rates as a break-even without asking what they mean. Are they forecasts, or do they include a reward for risk? Five theories give five answers.',
      los: [8], blocks: [
      { h3: 'One question, five answers' },
      { p: 'Why does the curve have the shape it has? Each traditional theory gives a different answer about what forward rates represent. The exam tests what each theory implies for forward rates and for the shapes it can explain.' },
      { h3: '1. Unbiased (pure) expectations theory' },
      { p: 'Forward rates are unbiased predictors of future spot rates. Investors are assumed to be risk-neutral: they care only about expected return, so they will not pay or demand anything extra for holding a longer bond. Under this theory `f(1,1) = 3.5024%` means the market expects the 1-year rate in one year to be 3.5024%, nothing more and nothing less.' },
      { list: [
        'Implication for forwards: forward rate = expected future spot rate.',
        'Implication for shape: an upward-sloping curve means short rates are expected to rise; a downward-sloping curve means they are expected to fall; a flat curve means no change expected.',
        'Weakness: it ignores risk. Investors do care about the price volatility of long bonds, so the theory alone does not fit the data well.'
      ] },
      { h3: '2. Local expectations theory' },
      { p: 'A narrower version: over a short holding period, every default-free bond earns the same expected return, the risk-free short rate. It does not require risk neutrality over long horizons, so risk premia can exist for longer holding periods. It fits naturally with arbitrage-free pricing, which is why it underpins the binomial trees of the next chapter. Empirically it fails too: over short periods long bonds tend to earn more than short bonds on average, which suggests a premium even over short horizons.' },
      { h3: '3. Liquidity preference theory' },
      { p: 'Investors prefer short-term, more liquid, less price-volatile bonds, so they demand a **liquidity premium** (term premium) to hold longer ones, and the premium grows with maturity. Forward rates therefore contain two parts.' },
      { formula: 'Forward rate = expected future spot rate + liquidity premium', name: 'Forward rates under liquidity preference', where: 'The premium is positive and gets larger as the maturity of the bond being forecast gets longer.' },
      { list: [
        'Implication for forwards: forwards are upward-biased estimates of expected future spot rates. Do not read a forward as a forecast without subtracting the premium.',
        'Implication for shape: the curve can slope upwards even if rates are expected to stay flat or fall slightly. A flat curve suggests rates are expected to decline a little. An inverted curve needs a large expected fall, large enough to outweigh the premium.',
        'It explains why upward-sloping curves are the most common shape.'
      ] },
      { worked: { title: 'Worked example: reading a forward under two theories', setup: '`f(1,1) = 3.5024%` and `S₁ = 2.50%`. An analyst believes the liquidity premium on a 1-year rate one year out is 0.60%.',
        steps: [
          'Unbiased expectations: expected 1-year rate in a year = 3.5024%',
          'Liquidity preference: expected 1-year rate in a year = `3.5024% − 0.60% = **2.9024%**`'
        ],
        answer: 'Both theories agree the market expects rates to rise from 2.50%, but liquidity preference says by much less than the raw forward suggests.' } },
      { h3: '4. Segmented markets theory' },
      { p: 'Each maturity segment is its own market with its own buyers and sellers, set by legal, regulatory or asset-liability needs. A pension fund with 30-year liabilities buys 30-year bonds; a money market fund buys bills. Investors do not move between segments, so the yield in each segment is set by supply and demand there alone.' },
      { list: [
        'Implication for forwards: forward rates say nothing about expected future spot rates; they are by-products of separate markets.',
        'Implication for shape: any shape is possible, including humps and kinks, because each segment is priced independently.'
      ] },
      { h3: '5. Preferred habitat theory' },
      { p: 'A middle path. Investors have a preferred maturity range (their habitat), but they will move to another segment if paid enough. If there is too much supply of 10-year bonds and not enough demand, yields there rise until some investors step outside their habitat to buy them. Premiums can therefore be positive or negative and need not rise with maturity.' },
      { list: [
        'Implication for forwards: forwards equal expected spot rates plus a premium that can be positive or negative.',
        'Implication for shape: any shape is possible. It explains, for example, why heavy demand from pension and insurance funds can push long yields below intermediate yields, giving a dip at the long end, and why central bank purchases of long bonds lower long yields.'
      ] },
      { h3: 'The five side by side' },
      { table: { caption: 'The five theories side by side', head: ['Theory', 'Forward rate equals', 'Shapes explained'], rows: [
        ['Unbiased expectations', 'Expected future spot rate', 'Any, driven only by expected rate changes'],
        ['Local expectations', 'Rate that gives every bond the short rate over a short period', 'Any, allows risk premia over longer horizons'],
        ['Liquidity preference', 'Expected spot plus a positive premium rising with maturity', 'Mostly upward; inversion needs a big expected fall'],
        ['Segmented markets', 'Nothing about expectations', 'Any, each segment priced alone'],
        ['Preferred habitat', 'Expected spot plus a premium of either sign', 'Any, premiums reflect supply and demand imbalances']
      ] } },
      { trap: 'Do not say that liquidity preference "cannot explain" an inverted curve. It can, but only if the expected decline in rates is large enough to outweigh the liquidity premium.' },
      { key: 'Expectations theories treat forwards as forecasts; liquidity preference adds a premium that biases forwards upwards; segmented markets break the link; preferred habitat allows premiums of either sign.' }
    ] },

    { id: 'curve-factors', h: 'Yield curve factors and measuring curve risk', q: 'When the curve moves, which part of your portfolio is hit?',
      link: 'The theories explain the shape on a given day. But the shape changes, and most of those changes come down to three simple movements.',
      los: [9], blocks: [
      { h3: 'Three ways a curve moves' },
      { p: 'Effective duration tells you how a bond’s price reacts to a parallel shift, where every rate moves by the same amount. Real curves rarely move in parallel. Studies of historical curve moves find that three shapes, or **factors**, describe almost all of what happens:' },
      { list: [
        '**Level**: all rates move up or down together by roughly the same amount. This explains the bulk of curve movements.',
        '**Steepness (slope)**: short and long rates move in opposite directions or by different amounts, so the curve steepens or flattens. This explains most of what level does not.',
        '**Curvature**: the middle of the curve moves relative to both ends, so the hump becomes more or less pronounced. This explains a small remaining share.'
      ] },
      { eg: 'Picture a skipping rope held by two people. Level is both people raising their hands together. Steepness is one raising and the other lowering. Curvature is the middle of the rope bowing up or down while the ends stay put.' },
      { h3: 'Key rate durations' },
      { p: 'A **key rate duration** (partial duration) measures the price sensitivity of a bond or portfolio to a change in the rate at one chosen maturity (the key rate), holding all other key rates constant. You pick a handful of key maturities, say 2, 5 and 10 years, and shift each one in turn. The sum of a bond’s key rate durations equals its effective duration.' },
      { formula: '%ΔP ≈ −Σ_k KRD_k × Δy_k', name: 'Price change from key rate moves', vars: [['%ΔP', 'percentage change in the portfolio’s value'], ['KRD_k', 'key rate duration at key maturity k'], ['Δy_k', 'change in that key rate, as a decimal']], where: 'A portfolio’s KRD at each key rate is the value-weighted average of its holdings’ KRDs.' },
      { worked: { title: 'Worked example: key rate durations of a barbell', setup: 'A portfolio holds 60% of its value in a 2-year note and 40% in a 10-year bond. Key rate durations at the 2-, 5- and 10-year points: 2-year note 1.90, 0, 0; 10-year bond 0.05, 0.30, 8.10.',
        steps: [
          'Portfolio 2-year `KRD = 0.60 × 1.90 + 0.40 × 0.05 = 1.1600`',
          'Portfolio 5-year `KRD = 0.60 × 0 + 0.40 × 0.30 = 0.1200`',
          'Portfolio 10-year `KRD = 0.60 × 0 + 0.40 × 8.10 = 3.2400`',
          'Effective duration = `1.16 + 0.12 + 3.24 = **4.5200**`',
          'Parallel rise of 10 bp at every key rate: `%ΔP ≈ −4.52 × 0.0010 = **−0.4520%**`',
          'Now a flattening twist: 2-year +30 bp, 5-year +10 bp, 10-year −20 bp',
          'Contributions: `−1.16 × 0.0030 = −0.3480%`; `−0.12 × 0.0010 = −0.0120%`; `−3.24 × (−0.0020) = +0.6480%`',
          'Total `%ΔP ≈ −0.3480% − 0.0120% + 0.6480% = **+0.2880%**`'
        ],
        answer: 'Even though short rates rose, the barbell gains 0.2880% because most of its interest rate risk sits at the 10-year point, where rates fell. A 5-year bullet with the same 4.52 duration (all of it at the 5-year key rate) would lose `4.52 × 0.0010 = 0.4520%` in the same twist. Same duration, opposite outcomes: that is curve risk.' } },
      { h3: 'Level, steepness and curvature sensitivities' },
      { p: 'Instead of key rates, a manager can measure exposure directly to the three factors. Define a level move, a steepness move and a curvature move as standard curve shapes, and estimate the portfolio’s sensitivity to one unit of each: `D_L`, `D_S` and `D_C`. These are sometimes called shaping risk sensitivities.' },
      { formula: '%ΔP ≈ −D_L × Δx_L − D_S × Δx_S − D_C × Δx_C', name: 'Price change from the three curve factors', vars: [['Δx_L', 'size of the level move, as a decimal'], ['Δx_S', 'size of the steepness move'], ['Δx_C', 'size of the curvature move'], ['D_L', 'sensitivity to level; `D_S` and `D_C` work the same way for the other two']], where: 'A negative sensitivity means the portfolio gains when that factor rises.' },
      { worked: { title: 'Worked example: a three-factor scenario', setup: 'A portfolio has `D_L = 5.10`, `D_S = 2.40` and `D_C = −0.60`. Scenario: level +0.20%, steepness +0.30%, curvature −0.10%.',
        steps: [
          'Level: `−5.10 × 0.0020 = −1.02%`',
          'Steepness: `−2.40 × 0.0030 = −0.72%`',
          'Curvature: `−(−0.60) × (−0.0010) = −0.06%`',
          'Total `%ΔP ≈ −1.02% − 0.72% − 0.06% = **−1.80%**`'
        ],
        answer: 'The manager can see that the level factor drives most of the loss, but steepness adds a meaningful 0.72% on its own.' } },
      { h3: 'Using these measures to manage curve risk' },
      { list: [
        'Compare the portfolio’s key rate profile with the benchmark’s. Where the portfolio’s KRD exceeds the benchmark’s, it is betting on rates falling at that maturity.',
        'To hedge a specific point, trade futures or swaps at that maturity until the KRD gap closes, without changing exposure elsewhere.',
        'To express a view on steepness or curvature while staying duration-neutral, shift KRDs between maturities so the total stays the same.'
      ] },
      { trap: 'Matching effective duration to the benchmark does not hedge curve risk. Two portfolios with equal duration can behave very differently in a twist, as the barbell and bullet showed.' },
      { key: 'Level, steepness and curvature explain almost all curve moves; key rate durations and factor sensitivities show where on the curve a portfolio’s risk sits.' }
    ] },

    { id: 'yield-volatility', h: 'The maturity structure of yield volatilities', q: 'Which yields move most, and which prices?',
      link: 'You can now measure what happens if a rate moves. The next thing to know is how much each rate usually moves.',
      los: [10], blocks: [
      { h3: 'Short yields move more than long ones' },
      { p: 'The **term structure of yield volatility** is the volatility of yield changes plotted against maturity. Usually it slopes downwards: short-term yields move around more than long-term yields.' },
      { p: 'Why are short rates more volatile?' },
      { list: [
        'Short rates react directly to monetary policy and to news about the near-term economy (a surprise jobs report can move the 2-year yield sharply).',
        'Long rates are, roughly, averages of expected future short rates. Interest rates tend to **mean-revert**, so a shock today is expected to fade, and an average over many future years moves much less than today’s short rate.',
        'Long rates are anchored by slower-moving forces such as long-run inflation expectations and potential growth.'
      ] },
      { p: 'There are exceptions. When the central bank holds the policy rate firmly in place (for example near zero for a long time), the very short end can be almost frozen, so volatility can peak at intermediate maturities instead, giving a humped volatility curve.' },
      { h3: 'Effect on bond price volatility' },
      { p: 'Price volatility depends on both yield volatility and duration: approximately, price volatility ≈ duration × yield volatility. Long bonds have much larger durations, which usually more than offsets their lower yield volatility.' },
      { worked: { title: 'Worked example: yield volatility versus price volatility', setup: 'A 2-year bond has duration 1.95 and annual yield volatility of 1.00% (100 bp). A 10-year bond has duration 8.50 and annual yield volatility of 0.70% (70 bp).',
        steps: [
          '2-year price volatility ≈ `1.95 × 1.00% = **1.95%**`',
          '10-year price volatility ≈ `8.50 × 0.70% = **5.95%**`'
        ],
        answer: 'The 10-year yield is less volatile, yet the 10-year bond’s price is about three times as volatile.' } },
      { p: 'The volatility term structure also matters for valuing anything with an option in it. A callable bond, a putable bond or an interest rate option is worth more when the rates that drive its exercise are more volatile, so models must be fed the right volatility for each maturity. The next chapter builds this into a binomial tree.' },
      { trap: 'Lower yield volatility at the long end does not mean long bonds are safer. Price risk is duration times yield volatility, and duration dominates.' },
      { key: 'Short-term yields are usually more volatile than long-term yields (policy sensitivity and mean reversion), but long bonds still have the higher price volatility because of their duration.' }
    ] },

    { id: 'cycle-policy', h: 'The business cycle, monetary policy and positioning for curve changes', q: 'What pushes the curve around, and how do you position for it?',
      link: 'You know the kinds of movement and their usual size. Now add the cause, which is the economy and the central bank, and turn a view into a position.',
      los: [11], blocks: [
      { h3: 'What drives each end of the curve' },
      { p: 'The curve moves through the business cycle in a recognisable pattern, because the short end is driven by the central bank and the long end by expectations of growth, inflation and the term premium.' },
      { h3: 'The four named curve moves' },
      { p: 'Traders name moves by direction of prices (bull means rates fall, prices rise; bear means rates rise, prices fall) and by what happens to the slope.' },
      { table: { caption: 'Bull and bear, steepening and flattening', head: ['Move', 'What happens', 'Typical cause'], rows: [
        ['Bull steepening', 'Rates fall, short rates fall more', 'Central bank cuts as the economy slows or enters recession'],
        ['Bear steepening', 'Rates rise, long rates rise more', 'Expected recovery, rising inflation expectations, heavy government borrowing'],
        ['Bear flattening', 'Rates rise, short rates rise more', 'Central bank tightens late in an expansion to cool inflation'],
        ['Bull flattening', 'Rates fall, long rates fall more', 'Flight to quality, falling inflation expectations, central bank buying long bonds']
      ] } },
      { h3: 'How the cycle shapes the curve' },
      { list: [
        'Early recovery: policy rates are low, growth and inflation expectations pick up, so long rates rise faster than short ones. The curve is steep.',
        'Late expansion: the central bank raises the policy rate to cool an overheating economy. Short rates climb quickly and the curve flattens (bear flattening).',
        'Turning point: if markets expect the tightening to cause a slowdown and future cuts, long rates may fall below short rates. The curve **inverts**.',
        'Recession: the central bank cuts aggressively; short rates fall fastest (bull steepening) and the curve becomes steep again.'
      ] },
      { p: 'An inverted curve has preceded many recessions, which is why it is watched as a recession signal. The logic follows from the expectations theories: if short rates are expected to fall, it is usually because the economy is expected to weaken. It is a signal, not a guarantee: the lag between inversion and recession has varied widely, and the term premium can distort the slope.' },
      { h3: 'Monetary policy tools at each end' },
      { list: [
        '**Policy rate**: anchors the very short end directly. A rate hike lifts short yields most.',
        '**Forward guidance**: statements about the future path of policy move expected future short rates, and so the 1- to 5-year part of the curve.',
        '**Quantitative easing (QE)**: large-scale central bank purchases of longer-dated bonds. By removing duration from the market, QE lowers the term premium and pushes down long yields, flattening the curve. **Quantitative tightening (QT)**, letting those holdings run off or selling them, works the other way.'
      ] },
      { p: 'Fiscal policy matters too. Larger deficits mean more government bond supply, which tends to raise yields, particularly at the long end where investors want more compensation to absorb the extra duration.' },
      { h3: 'Positioning for expected curve changes' },
      { list: [
        'Expect rates to fall in parallel (more than forwards imply): lengthen duration.',
        'Expect rates to rise in parallel (more than forwards imply): shorten duration.',
        'Expect a stable, upward-sloping curve: ride the curve.',
        'Expect steepening: put on a **steepener**, long the short maturity and short the long maturity, sized so the two legs have equal money duration. You gain if the spread between long and short yields widens, whatever the level does.',
        'Expect flattening: put on a **flattener**, the reverse of a steepener.',
        'Expect the middle of the curve to rise relative to the ends (more curvature): prefer a **barbell** (short and long bonds) to a **bullet** (bonds concentrated in the middle). Expect the middle to fall relative to the ends: prefer the bullet, or a butterfly that is long the belly and short the wings.',
        'Expect large rate moves in either direction: a barbell has more convexity than a bullet of the same duration, so it gains more and loses less in big parallel moves.'
      ] },
      { worked: { title: 'Worked example: sizing a duration-neutral steepener', setup: 'A manager expects the 2-year to 10-year spread to widen. She buys 10 million of a 2-year note with duration 1.95. How much of a 10-year bond (duration 8.50) should she sell so that the trade has no net exposure to a parallel shift? Assume both trade at par.',
        steps: [
          'Money duration of the long leg per 1 bp: `10,000,000 × 1.95 × 0.0001 = 1,950`',
          'Required short in the 10-year: `1,950 ÷ (8.50 × 0.0001) = 2,294,118`',
          'If the 2-year yield falls 15 bp and the 10-year is unchanged, the gain ≈ `1,950 × 15 = 29,250`'
        ],
        answer: 'Selling about 2.29 million of the 10-year neutralises parallel moves, leaving a pure bet on the slope.' } },
      { trap: 'In "bull steepening" and "bear flattening" the bull or bear describes rates and prices, while steepening or flattening describes the slope. Bull = yields down, bear = yields up. Do not mix them with stock market moods.' },
      { key: 'Policy drives the short end, growth, inflation and term premium drive the long end; inversion signals expected cuts and often a recession; position with duration for level views and steepeners, flatteners, barbells or bullets for shape views.' }
    ] },

    { id: 'modern-models', h: 'Modern term structure models: an overview', q: 'How do you write a moving curve as an equation?',
      link: 'Words and single scenarios are not enough to price an option on a bond. For that you need a rule for how the short rate moves, and these models supply one.',
      los: [12], blocks: [
      { h3: 'From words to equations' },
      { p: 'The theories above explain shapes in words. To value bonds with options or interest rate derivatives, we need models that say how the short-term interest rate moves randomly through time. Most describe the change in the short rate, dr, as a predictable part (the drift) plus a random part (the volatility term).' },
      { formula: 'dr = drift × dt + volatility × dz', name: 'The general short-rate model', vars: [['dr', 'small change in the short rate'], ['dt', 'small step of time'], ['dz', 'random shock with mean zero']], where: 'Models differ in how they specify the drift and the volatility.' },
      { p: 'There are two families. **Equilibrium models** start from assumptions about the economy and the behaviour of interest rates and derive the whole term structure from a few parameters. **Arbitrage-free models** start from today’s observed market prices and are calibrated so that they reproduce today’s curve exactly.' },
      { h3: 'Vasicek (equilibrium)' },
      { formula: 'dr = a(b − r)dt + σ dz', name: 'Vasicek model', vars: [['r', 'the short rate'], ['b', 'long-run level it reverts to'], ['a', 'speed of mean reversion'], ['σ', 'constant volatility']] },
      { list: [
        'Mean reversion: when r is below b, the drift `a(b − r)` is positive and pulls the rate up; above b, it pulls it down.',
        'Volatility is constant, the same whether rates are 1% or 10%.',
        'Rates can become negative, because a large enough negative shock is always possible.'
      ] },
      { h3: 'Cox-Ingersoll-Ross (equilibrium)' },
      { formula: 'dr = a(b − r)dt + σ√r dz', name: 'Cox-Ingersoll-Ross (CIR) model', vars: [['a(b − r)', 'the same mean-reverting drift as Vasicek'], ['σ√r', 'volatility, which grows with the level of rates']] },
      { list: [
        'Mean reversion, as in Vasicek.',
        'Volatility rises with the level of rates, which matches the observation that rates swing more when they are high.',
        'Rates cannot go negative: as r approaches zero the random term shrinks to zero, while the drift stays positive.'
      ] },
      { worked: { title: 'Worked example: drift and volatility in the two equilibrium models', setup: 'Take `a = 0.20`, `b = 4%` and `σ = 0.10` for CIR. The short rate is currently 2%.',
        steps: [
          'Drift (both models): `a(b − r) = 0.20 × (0.04 − 0.02) = 0.004`, or **0.40%** a year pulling the rate upwards towards 4%',
          'CIR volatility at `r = 2%`: `σ√r = 0.10 × √0.02 = 0.0141`, or **1.41%**',
          'CIR volatility if r were 8%: `0.10 × √0.08 = 0.0283`, or **2.83%**'
        ],
        answer: 'In CIR, quadrupling the rate doubles the volatility; in Vasicek the volatility would be the same at both levels.' } },
      { h3: 'Ho-Lee (arbitrage-free)' },
      { formula: 'dr = θ_t dt + σ dz', name: 'Ho-Lee model', vars: [['θ_t', 'drift that changes with time, chosen so the model reproduces today’s spot curve exactly'], ['σ', 'constant volatility']] },
      { list: [
        'No mean reversion in its basic form: the time-dependent drift does the work of fitting the curve.',
        'Constant volatility.',
        'Rates can become negative.',
        'Fits today’s prices exactly by construction, which is what traders need when valuing derivatives relative to the bonds used to hedge them.'
      ] },
      { h3: 'The three models side by side' },
      { table: { caption: 'Modern term structure models compared', head: ['Model', 'Type', 'Mean reversion', 'Volatility', 'Negative rates?'], rows: [
        ['Vasicek', 'Equilibrium', 'Yes', 'Constant', 'Possible'],
        ['Cox-Ingersoll-Ross', 'Equilibrium', 'Yes', 'Rises with `√r`', 'Not possible'],
        ['Ho-Lee', 'Arbitrage-free', 'No (basic form)', 'Constant', 'Possible']
      ] } },
      { h3: 'What they are used for' },
      { p: 'Equilibrium models are parsimonious and give economic insight (where rates settle, how fast), but they will not exactly match every bond price today, which matters when a trader values a derivative and hedges it with those bonds. Arbitrage-free models sacrifice some economic structure to fit today’s market exactly, so they are the workhorses for valuing bonds with embedded options, swaptions, caps and floors. The next chapter, The Arbitrage-Free Valuation Framework, builds a binomial interest rate tree calibrated to today’s curve and uses it to value bonds step by step.' },
      { trap: 'Do not say equilibrium models fit today’s curve exactly; they generally do not. Arbitrage-free models do, by design. And remember which model allows negative rates: Vasicek and Ho-Lee do, CIR does not.' },
      { key: 'Vasicek and CIR are mean-reverting equilibrium models (constant versus `√r` volatility; CIR keeps rates non-negative); Ho-Lee is an arbitrage-free model with a time-varying drift that fits today’s curve exactly.' }
    ] }
  ],
  recap: [
    'Spot rates price single cash flows; any default-free bond is valued by discounting each cash flow at its own spot rate.',
    'The forward rate model `(1 + S_B)^B = (1 + S_A)^A × (1 + f(A, B−A))^(B−A)` links spots and forwards both ways; `f(A, B−A)` reads as start and length.',
    'The forward price of a zero is `DF_B ÷ DF_A`, which equals face value discounted at the forward rate; any other price allows arbitrage.',
    'On a rising curve, forward rates are above spot rates, which are above par rates.',
    'YTM equals realised return only with hold to maturity, no default and reinvestment at the YTM; reinvesting at forwards earns the maturity’s spot rate.',
    'Bootstrapping uses known spot rates to strip earlier coupons from par bonds, revealing one new spot rate at a time.',
    'If spot rates evolve exactly as forwards predict, every bond earns the one-period rate; active returns come from expecting rates below the forwards.',
    'Riding an upward-sloping, stable curve beats buying a bond that matures at the horizon; it breaks even if rates rise to the forward path.',
    'Swap rates are par rates of the swap curve; the swap curve is liquid, spans all maturities and tracks funding costs, so it is a key benchmark.',
    'Swap spread = swap rate − government yield; I-spread is over swaps, G-spread over governments, Z-spread over a whole spot curve.',
    'TED and interbank-to-OIS spreads widen when bank credit and liquidity risk rise.',
    'Expectations theories read forwards as forecasts, liquidity preference adds a rising premium, segmented markets cut the link and preferred habitat allows premiums of either sign.',
    'Level, steepness and curvature explain almost all curve moves; key rate durations show where the risk sits, and equal duration does not mean equal curve risk.',
    'Short yields are usually more volatile than long yields, but long bonds have higher price volatility; policy drives the short end, QE the long end, and inversion often precedes recessions.'
  ],
  formulas: [
    ['Discount factor', 'DF_T = 1 ÷ (1 + S_T)^T'],
    ['Forward rate model', '(1 + S_B)^B = (1 + S_A)^A × (1 + f(A, B−A))^(B−A)'],
    ['Forward rate from discount factors', '(1 + f(A, B−A))^(B−A) = DF_A ÷ DF_B'],
    ['Spot from one-year forwards', '(1 + S_T)^T = (1 + S₁)(1 + f(1,1))...(1 + f(T−1,1))'],
    ['Forward pricing model', 'F(A, B−A) = DF_B ÷ DF_A'],
    ['Par rate', 'p_N = (1 − DF_N) ÷ (DF₁ + ... + DF_N)'],
    ['Bootstrap step', 'DF_N = (1 − p_N × (DF₁ + ... + DF_(N−1))) ÷ (1 + p_N)'],
    ['Swap rate as par rate', '1 = s_N × (DF₁ + ... + DF_N) + DF_N'],
    ['Swap spread', 'swap rate_N − government yield_N'],
    ['I-spread', 'bond yield − swap rate of same maturity'],
    ['Z-spread', 'Price = Σ CF_t ÷ (1 + S_t + Z)^t'],
    ['TED spread', 'interbank term rate − government bill yield'],
    ['Interbank-to-OIS spread', 'interbank term rate − OIS rate of same term'],
    ['Liquidity preference', 'forward = expected spot + liquidity premium'],
    ['Key rate durations', '%ΔP ≈ −Σ KRD_k × Δy_k'],
    ['Factor sensitivities', '%ΔP ≈ −D_L Δx_L − D_S Δx_S − D_C Δx_C'],
    ['Price volatility', 'price volatility ≈ duration × yield volatility'],
    ['Vasicek', 'dr = a(b − r)dt + σ dz'],
    ['Cox-Ingersoll-Ross', 'dr = a(b − r)dt + σ√r dz'],
    ['Ho-Lee', 'dr = θ_t dt + σ dz']
  ],
  glossary: [
    ['Spot rate', 'Yield on a default-free zero-coupon bond for a given maturity.'],
    ['Discount factor', 'Today’s price of 1 paid at a future date.'],
    ['Forward rate', 'Rate agreed today for a loan starting at a future date; written f(start, length).'],
    ['Forward pricing model', 'Forward price of a zero equals DF of its maturity divided by DF of the delivery date.'],
    ['Par curve', 'Coupon rates that make bonds of each maturity price at 100 on the spot curve.'],
    ['Bootstrapping', 'Recovering spot rates from par rates one maturity at a time.'],
    ['Riding the yield curve', 'Buying a bond longer than the horizon and selling it at the horizon to gain as it rolls down a stable, rising curve.'],
    ['Swap rate', 'Fixed rate that gives a swap zero value at initiation; a par rate on the swap curve.'],
    ['Swap spread', 'Swap rate minus government yield of the same maturity.'],
    ['I-spread', 'Bond yield minus the swap rate of the same maturity.'],
    ['G-spread', 'Bond yield minus the government yield of the same maturity.'],
    ['Z-spread', 'Constant spread over every benchmark spot rate that reprices a bond.'],
    ['TED spread', 'Interbank term rate minus government bill yield of the same term.'],
    ['OIS rate', 'Fixed rate swapped for compounded overnight rates; a near risk-free term rate.'],
    ['Liquidity premium', 'Extra yield demanded for holding longer, more price-volatile bonds.'],
    ['Preferred habitat', 'Theory that investors favour certain maturities but move if paid enough.'],
    ['Key rate duration', 'Price sensitivity to a change in one key maturity’s rate, others held fixed.'],
    ['Steepener', 'Duration-neutral trade long short maturities and short long maturities that gains if the curve steepens.'],
    ['Bull flattening', 'Yields fall with long yields falling more than short yields.'],
    ['Bear steepening', 'Yields rise with long yields rising more than short yields.'],
    ['Mean reversion', 'Tendency of interest rates to drift back towards a long-run level.'],
    ['Equilibrium model', 'Term structure model derived from economic assumptions; does not exactly fit today’s curve.'],
    ['Arbitrage-free model', 'Term structure model calibrated to reproduce today’s market prices exactly.']
  ],
  checks: [
    ['Math.pow(1.03,2)', '1.060900'],
    ['Math.pow(1.034,3)', '1.105507'],
    ['Math.pow(1.037,4)', '1.156418'],
    ['Math.pow(1.039,5)', '1.210815'],
    ['1/1.025', '0.975610'],
    ['1/1.03**2', '0.942596'],
    ['1/1.034**3', '0.904562'],
    ['1/1.037**4', '0.864739'],
    ['1/1.039**5', '0.825890'],
    ['4/1.025', '3.9024'],
    ['4/1.03**2', '3.7704'],
    ['104/1.034**3', '94.0745'],
    ['4/1.025+4/1.03**2+104/1.034**3', '101.7473'],
    ['1.0609/1.025', '1.035024'],
    ['(1.0609/1.025-1)*100', '3.5024'],
    ['1.034**3/1.0609', '1.042047'],
    ['(1.034**3/1.0609-1)*100', '4.2047'],
    ['1.039**5/1.0609', '1.141309'],
    ['(1.039**5/1.0609)**(1/3)', '1.045044'],
    ['((1.039**5/1.0609)**(1/3)-1)*100', '4.5044'],
    ['(1.037**4/1.034**3-1)*100', '4.6052'],
    ['(1.039**5/1.037**4-1)*100', '4.7039'],
    ['1.025*1.035024*1.042047', '1.105507'],
    ['(1/1.039**5)/(1/1.03**2)', '0.876187'],
    ['100*(1/1.039**5)/(1/1.03**2)', '87.6187'],
    ['100/((1.039**5/1.0609)**(1/3))**3', '87.6187'],
    ['100/1.039**5', '82.5890'],
    ['82.5890*1.0609', '87.6187'],
    ['88-87.6187', '0.3813'],
    ['100/1.034**3', '90.4562'],
    ['((1.034**3/1.025)**0.5-1)*100', '3.8530'],
    ['4*1.033778**2', '4.2748'],
    ['4*1.033778', '4.1351'],
    ['4*1.038530**2', '4.3142'],
    ['4*1.042047', '4.1682'],
    ['4.3142+4.1682+104', '112.4824'],
    ['((112.4824/101.7473)**(1/3)-1)*100', '3.4000'],
    ['4*1.02**2', '4.1616'],
    ['4*1.02', '4.0800'],
    ['4.1616+4.08+104', '112.2416'],
    ['((112.2416/101.7473)**(1/3)-1)*100', '3.3262'],
    ['4.2748+4.1351+104', '112.4099'],
    ['((112.4099/101.7473)**(1/3)-1)*100', '3.3778'],
    ['((1-1/1.03**2)/(1/1.025+1/1.03**2))*100', '2.9926'],
    ['((1-1/1.034**3)/(1/1.025+1/1.03**2+1/1.034**3))*100', '3.3810'],
    ['((1-1/1.037**4)/(1/1.025+1/1.03**2+1/1.034**3+1/1.037**4))*100', '3.6681'],
    ['((1-1/1.039**5)/(1/1.025+1/1.03**2+1/1.034**3+1/1.037**4+1/1.039**5))*100', '3.8576'],
    ['2.9926/1.025', '2.9196'],
    ['100-2.9926/1.025', '97.0804'],
    ['102.9926/97.0804', '1.060900'],
    ['3.3810/1.025', '3.298537'],
    ['3.3810/1.0609', '3.186917'],
    ['100-3.298537-3.186917', '93.514546'],
    ['103.3810/93.514546', '1.105507'],
    ['((103.3810/93.514546)**(1/3)-1)*100', '3.40'],
    ['(1-0.029926*0.975610)/1.029926', '0.942596'],
    ['100*1.025/1.034**3', '92.7176'],
    ['(92.7176/90.4562-1)*100', '2.5000'],
    ['((1.039**5/1.025)**0.25-1)*100', '4.2530'],
    ['100/1.042530**4', '84.6537'],
    ['100/1.032**2', '93.8946'],
    ['(93.8946/90.4562-1)*100', '3.8012'],
    ['100/1.03**2', '94.2596'],
    ['(1.0609-1)*100', '6.0900'],
    ['(90.4562/82.5890-1)*100', '9.5257'],
    ['((90.4562/82.5890)**0.5-1)*100', '4.6545'],
    ['((87.6187/82.5890)**0.5-1)*100', '3.0000'],
    ['1/1.028', '0.972763'],
    ['0.033/1.028', '0.032101'],
    ['1-0.033/1.028', '0.967899'],
    ['(1-0.033/1.028)/1.033', '0.936979'],
    ['1/1.028+(1-0.033/1.028)/1.033', '1.909741'],
    ['0.037*1.909741', '0.070660'],
    ['1-0.070660', '0.929340'],
    ['0.929340/1.037', '0.896181'],
    ['((1/0.936979)**0.5-1)*100', '3.3083'],
    ['((1/0.896181)**(1/3)-1)*100', '3.7213'],
    ['3.30*(0.972763+0.936979)+100*0.936979', '100.0000'],
    ['4*0.972763', '3.8911'],
    ['4*0.936979', '3.7479'],
    ['104*0.896181', '93.2028'],
    ['3.8911+3.7479+93.2028', '100.8418'],
    ['3.30-2.9926', '0.3074'],
    ['3.70-3.3810', '0.3190'],
    ['5/1.046', '4.7801'],
    ['5/1.046**2', '4.5699'],
    ['105/1.046**3', '91.7475'],
    ['5/1.046+5/1.046**2+105/1.046**3', '101.0975'],
    ['4.60-3.3810', '1.2190'],
    ['5/(1.025+0.012277)', '4.8203'],
    ['5/(1.03+0.012277)**2', '4.6026'],
    ['105/(1.034+0.012277)**3', '91.6747'],
    ['4.8203+4.6026+91.6747', '101.0976'],
    ['4.20-3.85', '0.35'],
    ['4.20-3.95', '0.25'],
    ['5.10-3.40', '1.70'],
    ['5.10-3.95', '1.15'],
    ['3.5024-0.60', '2.9024'],
    ['0.6*1.9+0.4*0.05', '1.1600'],
    ['0.4*0.30', '0.1200'],
    ['0.4*8.10', '3.2400'],
    ['1.16+0.12+3.24', '4.5200'],
    ['-4.52*0.10', '−0.4520'],
    ['-1.16*0.30', '−0.3480'],
    ['-0.12*0.10', '−0.0120'],
    ['3.24*0.20', '0.6480'],
    ['-0.3480-0.0120+0.6480', '0.2880'],
    ['-5.10*0.20', '−1.02'],
    ['-2.40*0.30', '−0.72'],
    ['-(5.10*0.20+2.40*0.30+0.60*0.10)', '−1.80'],
    ['1.95*1.00', '1.95'],
    ['8.50*0.70', '5.95'],
    ['0.20*(0.04-0.02)*100', '0.40'],
    ['0.10*Math.sqrt(0.02)*100', '1.41'],
    ['0.10*Math.sqrt(0.08)*100', '2.83'],
    ['10000000*1.95*0.0001', '1,950'],
    ['1950/(8.50*0.0001)', '2,294,118'],
    ['1950*15', '29,250']
  ]
});
