/* Level II Portfolio Construction, Learning Module 1: Economics and Investment Markets.
   Original teaching text written for this site. */
LESSON('r2-port-01', {
  minutes: 110,
  why: 'Every asset price is a forecast of cash divided by a discount rate, and the economy moves both. This chapter builds one framework that covers a government bond, a corporate bond, a share and an office building, and then runs all of them through the business cycle. You will be able to say which part of the price a piece of economic news changes, in which direction, and why one asset gains from the same news that hurts another. The multifactor model and active management chapters use the same way of thinking.',
  before: ['r1-econ-02', 'r1-econ-04', 'r2-econ-02', 'r2-fi-01', 'r2-fi-04'],
  outcomes: [
    'Explain how economic factors change market values by working through default-free interest rates, through the size or timing of expected cash flows, or through risk premiums',
    'Explain the part that expectations, and changes in expectations, play in market valuation',
    'Explain how the long-term growth rate of an economy, the volatility of that growth and the average level of real short-term interest rates are linked',
    'Explain how the business cycle affects policy rates and short-term interest rates, the slope of the term structure, and the relative performance of bonds of different maturities',
    'Describe what drives the yield difference between ordinary government bonds and inflation-indexed bonds',
    'Explain how the business cycle affects credit spreads and the performance of credit-sensitive bonds',
    'Explain how the characteristics of the markets a company sells into affect its credit quality',
    'Explain how the consumption-hedging properties of shares are connected to the equity risk premium',
    'Explain how the business cycle affects expectations of short-term and long-term earnings growth',
    'Describe how valuation multiples behave over the business cycle',
    'Describe the economic factors that affect investment in commercial real estate'
  ],
  sections: [
    { id: 'pv-framework', h: 'One pricing framework for every asset', los: [0], blocks: [
      { p: 'An asset is a claim on future cash. What you would pay for it today depends on three questions: how much cash you expect, when it arrives, and how much return you need for waiting and for bearing risk. Economics matters to investors only because it changes the answer to one of those questions.' },
      { p: 'Write the answers as a present value. Each expected cash flow is divided by a discount rate built from separate parts, and the results are added up.' },
      { formula: 'V_0 = Σ_(t=1)^N E(CF_t) ÷ (1 + R_t + π_t + ρ_t)^t', name: 'The present value model for any asset', vars: [['V_0', 'value of the asset today'], ['E(CF_t)', 'cash flow expected at time t, given what is known today'], ['R_t', 'real default-free interest rate for money lent until time t'], ['π_t', 'inflation expected over the period to time t'], ['ρ_t', 'risk premium: extra return for uncertainty about this asset’s cash flow at time t'], ['N', 'date of the last cash flow; for a share there is no last one']] },
      { list: [
        '**Expected cash flow.** For a government bond it is a promise that is certain in money terms. For a share it is a forecast that rises and falls with the economy.',
        '**Real default-free rate R.** The reward for giving up goods today and getting goods later, when nothing can go wrong. It is the same for every asset.',
        '**Expected inflation π.** Makes up for the buying power that money is expected to lose. It is also the same for every asset that pays in the same currency.',
        '**Risk premium ρ.** The part that differs from asset to asset. Later sections split it into inflation uncertainty, credit, equity and illiquidity.'
      ] },
      { eg: 'You lend a friend the price of a bicycle for a year. You want something for going without a bicycle (R), something because bicycles will cost more next year (π), and something more if you are not sure the friend will pay, or not sure when (ρ). A stranger would pay the same first two parts and a larger third.' },
      { fig: { type: 'flow', title: 'Economic news reaches a price through one of three doors', steps: [['News about the economy', 'Growth, inflation, policy, confidence'], ['Which door?', 'Expected cash flows, default-free rates, or risk premiums'], ['Present value changes', 'Higher cash flow raises it; a higher rate or premium lowers it'], ['Price moves', 'At once, if the news was not already expected']] } },
      { worked: { title: 'Worked example: valuing a four-year licence', setup: 'Harrow Ferries owns a licence expected to bring in 60 at the end of each of the next four years. The real default-free rate is 1.5%, expected inflation is 2.0% and buyers of such licences want a risk premium of 4.0%.',
        steps: [
          'Add the parts of the discount rate: `1.5% + 2.0% + 4.0% = 7.5%`',
          'Year 1: `60 ÷ 1.075 = 55.81`',
          'Year 2: `60 ÷ 1.075² = 51.92`',
          'Year 3: `60 ÷ 1.075³ = 48.30`',
          'Year 4: `60 ÷ 1.075⁴ = 44.93`',
          'Add up: `55.81 + 51.92 + 48.30 + 44.93 = **200.96**`'
        ],
        answer: 'The licence is worth 200.96. We will push each part of this sum in the next section to see how the value responds.' } },
      { p: 'Two notes on the form. First, the parts are added here because that is how the curriculum writes the model and it is easy to use. Strictly, growth rates multiply: `1.015 × 1.020 = 1.0353`, not 1.0350. The gap is small at normal rates. Second, each part can differ by date, so a 10-year cash flow has its own R, π and ρ. We usually use one rate for all dates to keep the arithmetic short.' },
      { trap: 'Do not mix real and nominal. If the cash flows include inflation, the discount rate must include `π`. If the cash flows are stated in today’s buying power, leave `π` out of the rate.' },
      { key: 'Value is expected cash flow divided by one plus the real default-free rate, expected inflation and a risk premium; the first two parts are common to all assets and the last one is what makes assets differ.' }
    ] },

    { id: 'moving-parts', h: 'What happens when each part moves', los: [0], blocks: [
      { p: 'Now push one part at a time and hold the others still. This is the habit the exam rewards: name the part, give the direction, then the size.' },
      { table: { caption: 'Harrow’s licence, starting from 200.96', head: ['Change', 'Working', 'New value', 'Effect'], rows: [
        ['Cash flows 3% higher', '`200.96 × 1.03`', '206.99', '+3.0%'],
        ['Real rate up 1 point', 'discount at 8.5%', '196.54', '−2.2%'],
        ['Expected inflation up 1 point, cash fixed', 'discount at 8.5%', '196.54', '−2.2%'],
        ['Risk premium up 1 point', 'discount at 8.5%', '196.54', '−2.2%']
      ] } },
      { p: 'The last three rows are identical. The present value does not know which part of the rate went up; one point is one point. What differs is the **cause**, and the cause tells you what else will happen. A higher risk premium hurts risky assets only. A higher real rate hurts everything.' },
      { h3: 'Long-dated assets feel the rate more' },
      { p: 'The further away the cash, the more times it is divided by the discount rate. Suppose the same 60 a year went on for ever. At 7.5% it would be worth `60 ÷ 0.075 = 800.00`. At 8.5% it would be worth `60 ÷ 0.085 = 705.88`, a fall of 11.8%. The same one-point rise took only 2.2% off the four-year licence.' },
      { p: 'This is duration, the idea you know from bonds, applied to everything. Shares and buildings have cash flows that stretch far into the future, so they are long-duration assets. That is why their prices react so strongly to changes in real rates and in risk premiums.' },
      { h3: 'Timing is a separate lever' },
      { p: 'News can leave the total cash unchanged and still change the value by moving the dates. A factory that opens late, a recession that pushes sales into next year, or a tenant who moves in six months later all do this.' },
      { worked: { title: 'Worked example: the cost of a delay', setup: 'Harrow learns that a flooded dock will stop it receiving the first payment of 60 at year 1. The regulator adds a payment of 60 at year 5 instead. The discount rate stays at 7.5%.',
        steps: [
          'Value lost at year 1: `60 ÷ 1.075 = 55.81`',
          'Value gained at year 5: `60 ÷ 1.075⁵ = 41.79`',
          'Net change: `41.79 − 55.81 = **−14.02**`',
          'New value: `200.96 − 14.02 = 186.94`, a fall of 7.0%'
        ],
        answer: 'Harrow still collects 240 in total, yet the licence is worth 14.02 less. Cash that arrives later is worth less, even when the amount is the same.' } },
      { p: 'Real events usually push more than one part. A strong growth figure raises expected cash flows, but it can also raise real rates and expected inflation. For a share the first effect may win. For a government bond the cash flows are fixed, so only the higher rates are left, and the price falls.' },
      { tip: 'For any news item in a vignette, fill in three blanks: cash flow up, down or same; default-free rate up, down or same; risk premium up, down or same. Then ask which effect is larger for this asset.' },
      { key: 'A point on any part of the discount rate has the same effect on one asset, long-dated cash flows feel it most, and a delay cuts value even when the total cash is unchanged.' }
    ] },

    { id: 'expectations', h: 'Expectations: prices move on surprises', los: [1], blocks: [
      { p: 'The model uses **expected** cash flows, inflation and rates. So today’s price already contains everything investors think will probably happen. When an event arrives exactly as expected, nothing in the sum changes and the price has no reason to move. Prices move when the news differs from what was expected.' },
      { formula: 'Surprise = Actual outcome − Expected outcome', name: 'What moves a price', vars: [['Actual outcome', 'the figure that is announced'], ['Expected outcome', 'the figure already built into the price']] },
      { worked: { title: 'Worked example: an interest rate decision that was mostly expected', setup: 'A one-year government bill pays 100. If the central bank cuts its rate today, the bill’s yield will be 3.0%. If it does not, the yield will be 4.0%. Investors think a cut has a 70% chance. Treat the price before the decision as the probability-weighted average.',
        steps: [
          'Price if it cuts: `100 ÷ 1.03 = 97.0874`',
          'Price if it holds: `100 ÷ 1.04 = 96.1538`',
          'Price before the decision: `0.70 × 97.0874 + 0.30 × 96.1538 = 96.8073`',
          'The cut happens: `97.0874 − 96.8073 = **+0.2801**`',
          'No cut happens: `96.1538 − 96.8073 = **−0.6535**`'
        ],
        answer: 'The expected event moves the price a little and the unexpected one moves it more than twice as far. If the cut had been fully expected, the announcement would have moved nothing.' } },
      { eg: 'A shop puts a sign in the window: "Prices rise on Monday." Customers rush in on Saturday, not on Monday. By Monday the news is old and the shop is quiet. Markets do the same with a rate rise that everyone sees coming.' },
      { h3: 'Three results that follow' },
      { list: [
        '**Bad news can lift a price.** If profits fall 5% when the market feared a fall of 15%, the share price rises.',
        '**Good news can sink a price.** Profits up 10% disappoint when the market had paid for 20%.',
        '**A strong economy does not promise strong returns.** If everyone already expects strong growth, it is in the price. Returns above the required rate need growth to be even stronger than expected.'
      ] },
      { p: 'Expectations also explain why shares usually turn before the economy does. Profits reach their low point months after shares do, because investors buy as soon as they expect a recovery. An investor who waits for the recovery to show in the data has often missed much of the price move.' },
      { p: 'If prices move only on surprises, what do investors earn when nothing surprising happens? They earn the discount rate. With no change in any part of the sum, the passage of time brings each cash flow closer, and value grows at `R + π + ρ` a year, partly paid out as income.' },
      { trap: 'A question may say that inflation was announced at 3.1% and ask what happens to bond prices. You cannot answer until you know what was expected. Against a forecast of 3.4%, 3.1% is good news for bonds.' },
      { key: 'The price already holds the expected future, so only a difference between outcome and expectation moves it; without surprises an investor simply earns the required return.' }
    ] },

    { id: 'intertemporal', h: 'The real default-free rate and the choice between now and later', los: [2], blocks: [
      { p: 'Why is there a real interest rate at all? Start with the cleanest asset there is: a bond with no default risk that pays in goods, not money, so inflation cannot touch it. An inflation-indexed government bond comes close. Whoever buys it eats less today and more later. The real rate is the price of that swap.' },
      { h3: 'An extra unit is worth more to someone who has little' },
      { p: 'The benefit from one more unit of consumption is called **marginal utility**. It falls as you have more: the first meal of the day matters more than the fourth. So one extra unit in a good year, when people have plenty, is worth less to them than one extra unit in a bad year.' },
      { def: ['Inter-temporal rate of substitution (m)', 'The marginal utility of consumption at a future date divided by the marginal utility of consumption today. It says how many units today a person would give up for one more unit then. It is high if the future turns out poor and low if it turns out rich.'] },
      { p: 'The future is uncertain, so m is uncertain too: it has one value for each state the economy may be in. Now take a real bond that pays 1 unit for sure in one year. An investor keeps buying it while the future benefit is greater than the cost today. Buying stops when the price equals the expected value of m.' },
      { formula: 'P_0 = E(m × 1) = E(m); 1 + R = 1 ÷ E(m)', name: 'Price of a one-year real default-free bond', vars: [['P_0', 'price today, in units of consumption'], ['m', 'inter-temporal rate of substitution'], ['R', 'one-year real default-free rate']] },
      { p: 'To see numbers we need a rule for marginal utility. Take the simplest common one: marginal utility is 1 divided by consumption, and people discount next year by a factor of 0.99 because they are slightly impatient. Then m is `0.99 × C_0 ÷ C_1`, consumption today over consumption next year.' },
      { fig: { type: 'tree', title: 'Corvania: consumption per household today and in one year', levels: [[['50.0', 'today']], [['49.5', 'slump: down 1%'], ['52.5', 'boom: up 5%']]], times: ['Today', 'Year 1'], note: 'Each state has a 50% chance, so expected consumption is 51.0, growth of 2%.' } },
      { worked: { title: 'Worked example: Corvania’s one-year real rate', setup: 'Corvania is the invented economy we use for the rest of this chapter. Use the consumption figures in the diagram and the 0.99 impatience factor.',
        steps: [
          'In the boom: `m = 0.99 × 50 ÷ 52.5 = 0.942857`',
          'In the slump: `m = 0.99 × 50 ÷ 49.5 = 1.000000`',
          'Average: `E(m) = 0.5 × 0.942857 + 0.5 × 1.000000 = 0.971429`',
          'So a bond paying 1 costs 0.971429, or 97.1429 for a bond paying 100',
          'Real rate: `1 ÷ 0.971429 − 1 = **2.94%**`'
        ],
        answer: 'Households give up 97.14 units now for 100 later. One unit is worth more to them in the slump (1.00) than in the boom (0.94), and that difference drives every risk premium in the chapter.' } },
      { p: 'The word "substitution" describes a balancing act. If the bond were too cheap, households would buy more of it. They would eat less today, which raises marginal utility today, and more next year, which lowers marginal utility then. Both changes pull m down, until it equals the price. If the bond were too dear, they would save less and m would rise.' },
      { p: 'From this comes a link worth remembering: the real rate and m move in opposite directions. When people expect to be richer later, m is low, bonds are cheap and the real rate is high. When they fear being poorer, m is high, everyone wants to save, and the real rate is low.' },
      { trap: 'Do not turn the direction round. A **high** expected rate of substitution means future goods are valued highly, so the bond price is high and the real rate is **low**.' },
      { key: 'The price of a one-year real default-free bond is the expected inter-temporal rate of substitution, and the real rate is 1 divided by that expectation, less 1.' }
    ] },

    { id: 'risk-premium-covariance', h: 'Where risk premiums come from: covariance with bad times', los: [0, 7], blocks: [
      { p: 'The bond paid the same in both states. Most assets do not. The same rule still prices them: weight each payoff by m in that state and take the average. A payoff in the slump counts for more than an equal payoff in the boom.' },
      { formula: 'P_0 = E(m × X)', name: 'The general pricing rule', vars: [['X', 'the asset’s payoff in one year, which differs by state'], ['m', 'inter-temporal rate of substitution in the same state']] },
      { worked: { title: 'Worked example: a payoff that rises and falls with the economy', setup: 'A claim on a Corvanian toll road pays 110 in the boom and 90 in the slump. The average, 100, is the same as the bond. Use m of 0.942857 in the boom and 1.000000 in the slump.',
        steps: [
          'Boom: `0.942857 × 110 = 103.7143`',
          'Slump: `1.000000 × 90 = 90.0000`',
          'Price: `0.5 × 103.7143 + 0.5 × 90.0000 = **96.8571**`',
          'Expected return: `100 ÷ 96.8571 − 1 = 3.24%`',
          'Risk premium: `3.24% − 2.94% = 0.30%`'
        ],
        answer: 'The bond with the same average payoff costs 97.1429. The toll road is cheaper by 0.2857 because it lets its owner down exactly when money is most wanted.' } },
      { h3: 'Splitting the price in two' },
      { p: 'The average of a product equals the product of the averages plus the covariance. Apply that to `E(m × X)`, and use the fact that `E(m)` is 1 divided by one plus the real rate. The price falls neatly into two pieces.' },
      { formula: 'P_0 = E(X) ÷ (1 + R) + Cov(X, m)', name: 'Price as a riskless value plus a covariance adjustment', vars: [['E(X)', 'expected payoff'], ['R', 'one-year real default-free rate'], ['Cov(X, m)', 'covariance between the payoff and the inter-temporal rate of substitution']], where: 'The first term is the price if the payoff were certain. The second is the adjustment for risk.' },
      { worked: { title: 'Worked example: checking the split, and finding the certainty equivalent', setup: 'Use the toll road again. The average payoff is 100 and the average m is 0.971429.',
        steps: [
          'Riskless value: `100 ÷ (1 + R)` is the same as `100 × E(m) = 100 × 0.971429 = 97.1429`',
          'Covariance, boom: `(110 − 100) × (0.942857 − 0.971429) = −0.285714`',
          'Covariance, slump: `(90 − 100) × (1.000000 − 0.971429) = −0.285714`',
          'Average of the two: `Cov(X, m) = −0.2857`',
          'Price: `97.1429 − 0.2857 = **96.8571**`, as before',
          'Certainty equivalent: grow the price at the riskless rate, `96.8571 × 1.029412 = 99.7059`'
        ],
        answer: 'A household is as happy with 99.7059 for certain as with the uncertain 110 or 90. That is the **certainty equivalent**. Discount it at the default-free rate and you get the price with no risk premium in the rate.' } },
      { p: 'So there are two correct ways to price risk. Discount the expected payoff at a rate with a risk premium in it: `100 ÷ 1.0324484 = 96.8571`. Or lower the payoff to its certainty equivalent and discount at the default-free rate: `99.7059 ÷ 1.029412 = 96.8571`. Doing both would count the risk twice.' },
      { h3: 'The sign of the covariance is what matters' },
      { p: 'Turn the toll road upside down. An insurance-like claim pays 90 in the boom and 110 in the slump. It is just as variable, but it pays when consumption is low and m is high, so its covariance with m is positive: +0.2857. Its price is `97.1429 + 0.2857 = 97.4286` and its expected return is 2.64%, **below** the default-free rate. People accept a low return because it protects them.' },
      { def: ['Consumption hedge', 'An asset that pays well when consumption is low. Its payoff has a positive covariance with the inter-temporal rate of substitution, so investors pay more for it and accept a lower expected return.'] },
      { eg: 'Home insurance loses money for the average buyer, and people still buy it. It pays on the worst day of the year. An asset that behaves the opposite way, paying out at the party and failing on the worst day, has to offer a good deal to find a buyer.' },
      { h3: 'Why premiums rise in recessions' },
      { p: 'When households are poorer they mind losses more, so the gap between m in good and bad states widens. Suppose fear of a deep slump moves m to 0.842857 in the boom and 1.100000 in the slump. The average is still 0.971429, so the real rate has not changed. See what happens to the rest.' },
      { table: { caption: 'Same payoffs, two moods: price and expected real return', head: ['Payoff (boom, slump)', 'Price, calm', 'Return, calm', 'Price, fearful', 'Return, fearful'], rows: [
        ['Bond (100, 100)', '97.1429', '2.94%', '97.1429', '2.94%'],
        ['Toll road (110, 90)', '96.8571', '3.24%', '95.8571', '4.32%'],
        ['Insurance claim (90, 110)', '97.4286', '2.64%', '98.4286', '1.60%']
      ] } },
      { p: 'The toll road’s payoffs did not change. Its price fell because the premium went from 0.30% to 1.38%. This is why risk premiums are **counter-cyclical**: high when the economy is weak, low when it is strong. It also explains why risky prices fall by more than the drop in profits seems to justify.' },
      { trap: 'Volatility alone does not earn a premium. The toll road and the insurance claim are equally volatile, yet one earns more than the default-free rate and the other less. The premium depends on **when** the asset pays.' },
      { key: 'Price equals expected payoff discounted at the default-free rate plus the covariance of the payoff with m; assets that fail in bad times have a negative covariance and must offer a positive risk premium.' }
    ] },

    { id: 'growth-volatility', h: 'Economic growth, the volatility of growth and real rates', los: [2], blocks: [
      { p: 'The last two sections looked at one household. Now raise the view to whole economies and ask why some have higher average real short-term rates than others. The curriculum gives two answers: faster trend growth, and more volatile growth.' },
      { h3: 'Faster growth raises the real rate' },
      { p: 'If people expect to be much richer later, an extra unit later is worth less to them. They would rather borrow against that future income than save. It takes a higher real rate to persuade them to lend. The borrowing side pushes the same way: fast growth comes with many good projects for companies to fund.' },
      { worked: { title: 'Worked example: Corvania grows one point faster', setup: 'Lift consumption growth by one point in both states: up 6% in the boom and flat in the slump. The impatience factor is still 0.99.',
        steps: [
          'Boom consumption `50 × 1.06 = 53.0`, so `m = 0.99 × 50 ÷ 53.0 = 0.933962`',
          'Slump consumption 50.0, so `m = 0.99 × 50 ÷ 50.0 = 0.990000`',
          'Average: `E(m) = 0.961981`',
          'Real rate: `1 ÷ 0.961981 − 1 = **3.95%**`, up from 2.94%'
        ],
        answer: 'One more point of growth added about one point to the real rate in this simple economy. The exact size depends on the utility rule. The direction does not.' } },
      { h3: 'More volatile growth also goes with a higher average real rate' },
      { p: 'Compare two economies that both grow at 2% on average, one steadily and one in lurches. In the second, tomorrow’s output is much harder to predict, and what a loan will really bring back is harder to predict too. Risk-averse investors ask for more return before they commit. So the curriculum’s conclusion is that average real short-term rates are **positively** related to the volatility of growth, through the risk premium.' },
      { table: { caption: 'Average real short-term rate: what to expect', head: ['Economy', 'Trend growth', 'Growth volatility', 'Average real short rate'], rows: [
        ['Mature and steady', 'Low', 'Low', 'Lowest'],
        ['Mature and unsteady', 'Low', 'High', 'Higher than the steady one'],
        ['Emerging and steady', 'High', 'Low', 'Higher than the mature one'],
        ['Emerging and unsteady', 'High', 'High', 'Highest']
      ] } },
      { p: 'You may meet a different view in economics courses. In our small model, a wider spread of outcomes makes people save more as a precaution. That lifts m and pulls the riskless rate **down**, not up. The two effects are both real, and they work against each other. For the exam, use the stated conclusion: higher growth and higher growth volatility both go with higher average real rates.' },
      { eg: 'A salaried worker and a fisherman have the same average income. The lender knows what the worker can pay each month and cannot say that of the fisherman, whose catch swings from week to week. The fisherman is quoted a higher rate.' },
      { h3: 'Real rates over the business cycle' },
      { p: 'The same logic works through time. In a recession people are poor today and expect better times, yet they are also frightened, businesses do not want to borrow, and the central bank cuts its rate. In practice short-term real rates fall in recessions and rise as expansions mature. Yields on inflation-indexed bonds show this directly, because their yields are real rates.' },
      { p: 'An indexed bond with many years to run is still risky for someone who may sell it early, because its price moves when real yields move. But real yields tend to fall when the economy weakens, so its price tends to **rise** in bad times. That makes it a partial consumption hedge. Its risk premium can therefore be small, or even negative.' },
      { tip: 'Two pluses to remember: trend growth plus, growth volatility plus. Both sit on the "higher real rate" side.' },
      { key: 'Average real short-term rates are positively related to trend growth and to the volatility of growth; over the cycle, real rates tend to fall in recessions and rise in expansions.' }
    ] },

    { id: 'taylor-rule', h: 'Short-term nominal rates and the Taylor rule', los: [3], blocks: [
      { p: 'Government bills pay a fixed amount of money, so buyers need the real rate plus the inflation they expect while they hold the bill. The life of a bill is so short that inflation surprises hardly matter, so there is almost no risk premium.' },
      { formula: 'r = R + π', name: 'Nominal rate on a short-term default-free bill', vars: [['r', 'nominal short-term default-free rate'], ['R', 'real default-free rate over the same period'], ['π', 'inflation expected over the same period']], where: 'No premium for inflation uncertainty is needed when the period is very short.' },
      { p: 'Bill rates follow the central bank’s policy rate closely, so to forecast short rates you forecast the central bank. The **Taylor rule** is the usual guide. It starts from a neutral rate and then leans against inflation and against booms and slumps.' },
      { formula: 'pr = R_n + π + 0.5 × (π − π_target) + 0.5 × (y − y_n)', name: 'The Taylor rule', vars: [['pr', 'policy rate suggested by the rule'], ['R_n', 'neutral real short-term rate, close to the trend growth rate of the economy'], ['π', 'current inflation'], ['π_target', 'the central bank’s inflation target'], ['y − y_n', 'the output gap: actual less potential output, in percent; 0.5 is the usual textbook weight']] },
      { p: 'When inflation is on target and the output gap is zero, the last two terms vanish. What is left, `R_n + π`, is the **neutral policy rate**. It neither pushes the economy on nor holds it back.' },
      { worked: { title: 'Worked example: Corvania near the end of an expansion', setup: 'The neutral real rate is 1.5% and the inflation target is 2.0%. Inflation has reached 3.0% and output is 1.2% above potential.',
        steps: [
          'Neutral part: `1.5 + 3.0 = 4.5`',
          'Inflation term: `0.5 × (3.0 − 2.0) = 0.5`',
          'Output gap term: `0.5 × 1.2 = 0.6`',
          'Policy rate: `4.5 + 0.5 + 0.6 = **5.6%**`',
          'Real policy rate: `5.6% − 3.0% = 2.6%`, above the neutral 1.5%'
        ],
        answer: 'The rule says policy should be tight. Notice that inflation counts one and a half times: once to keep the real rate steady, and half again to raise it.' } },
      { worked: { title: 'Worked example: Corvania in recession', setup: 'Inflation has fallen to 1.2% and output is 3.0% below potential.',
        steps: [
          'Neutral part: `1.5 + 1.2 = 2.7`',
          'Inflation term: `0.5 × (1.2 − 2.0) = −0.4`',
          'Output gap term: `0.5 × (−3.0) = −1.5`',
          'Policy rate: `2.7 − 0.4 − 1.5 = **0.8%**`'
        ],
        answer: 'The rule calls for a rate 4.8 points lower than at the end of the expansion. Short-term rates are strongly **pro-cyclical**: they rise in expansions and fall in recessions.' } },
      { table: { caption: 'The Taylor rule through one Corvanian cycle', head: ['Phase', 'Inflation', 'Output gap', 'Rule rate'], rows: [
        ['Early recovery', '1.4%', '−1.6%', '1.8%'],
        ['Middle of the expansion', '2.0%', '0.0%', '3.5%'],
        ['Late expansion', '3.0%', '+1.2%', '5.6%'],
        ['Recession', '1.2%', '−3.0%', '0.8%']
      ] } },
      { fig: { type: 'bars', title: 'The short-term rate rises and falls with the cycle', unit: '%', dp: 1, items: [['Early recovery', 1.8], ['Middle of the expansion', 3.5, 'neutral'], ['Late expansion', 5.6, 'tight'], ['Recession', 0.8, 'loose']] } },
      { p: 'Use the rule in two ways. As a **forecast**, it tells you where short rates should go if your view on inflation and growth is right. As a **yardstick**, it tells you whether policy is loose or tight: an actual rate below the rule is loose, one above it is tight. Policy that stays too loose for long tends to bring inflation later, and with it a larger rate rise.' },
      { p: 'The rule describes what central banks tend to do. It does not bind them. The neutral real rate and potential output cannot be observed, only estimated. When a crisis is deep the rule can give a negative number, and central banks have then relied on guidance about future rates and on buying bonds.' },
      { trap: 'Two slips cost marks. One is to leave out the plain `π` at the start and add only the half weight on the gap. The other is to enter a negative output gap as a positive number. Write the sign down before you multiply.' },
      { key: 'Short nominal rates are the real rate plus expected inflation and track the policy rate, which the Taylor rule puts at neutral plus half the inflation gap plus half the output gap.' }
    ] },

    { id: 'break-even', h: 'Break-even inflation: ordinary bonds against indexed bonds', los: [4], blocks: [
      { p: 'Lend for ten years instead of three months and inflation surprises matter a great deal. The buyer of an ordinary (nominal) government bond gets a fixed sum of money and cannot know what it will buy. So the yield needs one more part: a premium for uncertainty about inflation.' },
      { formula: 'y_nominal = R + π + θ; y_real = R', name: 'Yields on nominal and inflation-indexed default-free bonds', vars: [['y_nominal', 'yield on an ordinary default-free bond'], ['y_real', 'yield on an inflation-indexed default-free bond, whose payments rise with prices'], ['π', 'average inflation expected over the bond’s life'], ['θ', 'premium for uncertainty about that inflation']] },
      { p: 'Subtract one from the other and the real rate cancels. What is left is the **break-even inflation rate** (BEI): the average inflation at which both bonds would turn out to be equally good.' },
      { formula: 'BEI = y_nominal − y_real = π + θ', name: 'Break-even inflation rate', vars: [['BEI', 'break-even inflation for that maturity'], ['π', 'expected inflation'], ['θ', 'inflation uncertainty premium']], where: 'The exact version divides instead: `(1 + y_nominal) ÷ (1 + y_real) − 1`.' },
      { worked: { title: 'Worked example: reading Corvania’s ten-year break-even rate', setup: 'In the middle of the expansion the ten-year nominal government bond yields 4.10% and the ten-year indexed bond yields 1.55%. A survey of forecasters puts average inflation over ten years at 2.10%.',
        steps: [
          'Break-even rate: `4.10% − 1.55% = **2.55%**`',
          'Uncertainty premium: `2.55% − 2.10% = **0.45%**`',
          'Exact break-even rate: `1.0410 ÷ 1.0155 − 1 = 2.51%`, close to the simple figure'
        ],
        answer: 'The market is not forecasting 2.55% inflation. It expects about 2.10% and charges 0.45% on top for the chance of being wrong.' } },
      { h3: 'Which bond should you buy?' },
      { p: 'Hold both to maturity and compare. The indexed bond earns 1.55% plus whatever inflation turns out to be. The nominal bond earns 4.10% whatever happens.' },
      { table: { caption: 'Yearly nominal return over ten years, held to maturity', head: ['Actual average inflation', 'Indexed bond', 'Nominal bond', 'Better choice'], rows: [
        ['1.50%', '`1.0155 × 1.0150 − 1 = 3.07%`', '4.10%', 'Nominal'],
        ['2.51% (exact break-even)', '4.10%', '4.10%', 'Equal'],
        ['2.90%', '`1.0155 × 1.0290 − 1 = 4.49%`', '4.10%', 'Indexed']
      ] } },
      { p: 'If you expect more inflation than the break-even rate, buy the indexed bond. If you expect less, buy the nominal bond. Someone who agrees with the survey’s 2.10% expects the nominal bond to win by about 0.45% a year, and accepts the inflation risk to earn it.' },
      { h3: 'What makes the break-even rate move' },
      { list: [
        '**Expected inflation.** A boom, a weaker currency or a jump in oil prices raises it. A recession or a credible promise to bring inflation down lowers it.',
        '**Uncertainty about inflation.** An untested central bank, or a history of large swings, raises `θ`. A trusted inflation target shrinks it.',
        '**When inflation tends to be high.** If high inflation arrives in bad times, nominal bonds lose value just when it hurts and `θ` is large. If inflation falls in recessions, nominal bonds gain in bad times and `θ` can be close to zero, or negative.',
        '**Trading conditions.** Indexed bonds are often harder to sell than ordinary government bonds. Buyers then want a little extra yield on them, which **lowers** the measured break-even rate. In a panic this can pull it down sharply.'
      ] },
      { eg: 'You can pay a builder a fixed price or agree to pay whatever materials cost on the day. The fixed quote is higher than the builder’s best guess of the cost. The extra is not a forecast that prices will rise by that much. It is the charge for carrying the risk.' },
      { trap: 'The statement "break-even inflation equals expected inflation" is false. It equals expected inflation plus a premium for uncertainty, and it is also disturbed by differences in liquidity.' },
      { key: 'Nominal yield less real yield gives break-even inflation, which is expected inflation plus an inflation uncertainty premium; buy indexed bonds if you expect inflation above it.' }
    ] },

    { id: 'yield-curve-slope', h: 'The slope of the curve and bonds of different maturities', los: [3], blocks: [
      { p: 'Short rates swing with the central bank. Long rates swing less, because they average the short rates expected over many years. So the gap between them, the **term spread**, follows the cycle. The chapter on the term structure covers curve trades and the names of curve moves. Here we need the economic story behind the slope.' },
      { formula: 'Long yield = Average of expected short rates + Bond risk premium', name: 'What a long default-free yield contains', vars: [['Expected short rates', 'the policy path that investors expect over the bond’s life'], ['Bond risk premium', 'extra return for holding a long bond instead of rolling over short ones; it is mostly the inflation uncertainty premium']] },
      { worked: { title: 'Worked example: why Corvania’s curve inverts late in the expansion', setup: 'The one-year rate is 5.6%. Investors expect a slowdown and see the next four one-year rates at 4.6%, 3.2%, 2.4% and 2.2%. The five-year bond risk premium is 0.4%.',
        steps: [
          'Average expected short rate: `(5.6 + 4.6 + 3.2 + 2.4 + 2.2) ÷ 5 = 3.6%`',
          'Five-year yield: `3.6% + 0.4% = 4.0%`',
          'Term spread: `4.0% − 5.6% = **−1.6%**`'
        ],
        answer: 'The curve slopes down although the bond risk premium is positive. Investors accept 4.0% for five years because they think 5.6% will not last.' } },
      { worked: { title: 'Worked example: why the curve is steep in the recession', setup: 'The one-year rate is now 0.8%, with 1.4%, 2.4%, 3.2% and 3.7% expected in the next four years. Investors are nervous and ask for a premium of 0.7%.',
        steps: [
          'Average expected short rate: `(0.8 + 1.4 + 2.4 + 3.2 + 3.7) ÷ 5 = 2.3%`',
          'Five-year yield: `2.3% + 0.7% = 3.0%`',
          'Term spread: `3.0% − 0.8% = **+2.2%**`'
        ],
        answer: 'The short rate fell 4.8 points between the two dates and the five-year yield fell only 1.0. Almost all of the change in slope came from the short end.' } },
      { fig: { type: 'line', title: 'Corvania’s curve before and during the recession', x: 'Maturity (years)', y: 'Yield (%)', yMin: 0, series: [{ name: 'Late expansion', pts: [[1, 5.6], [2, 5.2], [3, 4.67], [4, 4.25], [5, 4]] }, { name: 'Recession', pts: [[1, 0.8], [2, 1.25], [3, 1.88], [4, 2.45], [5, 3]] }], note: 'The four-year yields, 4.25% and 2.45%, are used in the next example.' } },
      { table: { caption: 'The curve through the cycle', head: ['Phase', 'Short rate', 'Slope', 'What investors expect'], rows: [
        ['Early recovery', 'Low', 'Steep', 'Rate rises ahead, inflation picking up'],
        ['Middle of the expansion', 'Near neutral', 'Upward but flattening', 'A few more rises'],
        ['Late expansion', 'High', 'Flat or inverted', 'Slowdown and rate cuts'],
        ['Recession', 'Falling fast', 'Steepening', 'Low rates now, recovery later']
      ] } },
      { p: 'That is why the slope is used as a **leading indicator**. An inverted curve says that investors expect short rates to fall, and short rates mostly fall when the economy is weak. Inversions have come before many recessions. But the lead time varies, and some inversions have been false alarms. A fall in the bond risk premium, or heavy central bank buying of long bonds, can also flatten the curve with no recession in sight.' },
      { h3: 'Which maturity does best, and when' },
      { p: 'Long bonds are the better holding when yields fall by more than the market expected. That is typical of the move into recession. Short bonds are better when yields rise, which is typical of the recovery and the expansion.' },
      { worked: { title: 'Worked example: a five-year bond over the year into recession', setup: 'Late in the expansion you buy a five-year default-free zero-coupon bond at 4.0%, or a one-year bill at 5.6%. A year later the bond has four years left. Compare two outcomes: the recession arrives and the four-year yield is 2.45%, or it does not and the four-year yield is 4.60%.',
        steps: [
          'Price paid per 100: `100 ÷ 1.04⁵ = 82.19`',
          'Recession: sell at `100 ÷ 1.0245⁴ = 90.77`, a return of `90.77 ÷ 82.19 − 1 = **10.4%**`',
          'No recession: sell at `100 ÷ 1.046⁴ = 83.54`, a return of `83.54 ÷ 82.19 − 1 = **1.6%**`',
          'The bill earns 5.6% in both cases'
        ],
        answer: 'The inverted curve offered 1.6 points less yield on the long bond, yet the long bond won by nearly 5 points when the recession came. It lost by 4 points when it did not. The slope is a price for a view, not a free signal.' } },
      { p: 'A government bond that rises in price in recessions is a good consumption hedge. When investors run to safety, that demand can push the bond risk premium very low, even below zero. When inflation is the main fear, long bonds and shares fall together, the hedge fails and the premium returns.' },
      { trap: 'A steep curve does not say that the economy is strong today. The curve is usually steepest in and just after a recession, when short rates have been cut. It is flattest near the peak.' },
      { key: 'The slope is mainly driven by swings in the short rate: steep in recession and early recovery, flat or inverted near the peak; long bonds beat short ones when yields fall more than expected, typically going into recession.' }
    ] },

    { id: 'credit-premium', h: 'Credit premiums and spreads over the cycle', los: [5], blocks: [
      { p: 'A company can fail to pay. Its bondholders therefore need everything a government bondholder needs, plus a **credit premium** γ. The discount rate for its expected cash flows is `R + π + θ + γ`.' },
      { p: 'The **credit spread** you see on a screen is a different thing. It is the bond’s yield less the yield on a government bond of the same currency and maturity. That yield is worked out from **promised** cash flows. Part of the spread only makes up for the losses that defaults are expected to bring. The rest is the true premium for bearing risk.' },
      { formula: 'Expected loss = PD × (1 − RR); Credit spread ≈ Expected loss + γ', name: 'What a credit spread pays for', vars: [['PD', 'probability of default over the year'], ['RR', 'recovery rate: the share of the claim that is recovered in default'], ['γ', 'credit premium: expected return above a default-free bond, which also covers poorer liquidity']] },
      { worked: { title: 'Worked example: spread against expected extra return', setup: 'A one-year Corvanian corporate note is bought at 100. The government one-year yield is 3.5% and the note’s spread is 4.2%, so it promises 107.70. The probability of default is 3% and the recovery rate is 40% of the promised payment.',
        steps: [
          'Expected loss: `3% × (1 − 0.40) = 1.8%`',
          'Quick premium: `4.2% − 1.8% = 2.4%`',
          'Exact expected payoff: `0.97 × 107.70 + 0.03 × 0.40 × 107.70 = 105.76`',
          'Expected return: `105.76 ÷ 100 − 1 = 5.76%`, which is `5.76% − 3.5% = 2.26%` above the government bond'
        ],
        answer: 'The investor is promised 4.2% extra and expects to earn about 2.3% extra. The rest will probably be lost to defaults.' } },
      { p: 'Why is any premium needed beyond the expected loss? Because defaults cluster in recessions. A corporate bond fails its owner in just those states where m is high. The covariance section told us what follows: a negative covariance and a positive premium.' },
      { h3: 'The cycle moves every part' },
      { p: 'In a recession sales fall, so default probabilities rise. Recovery rates fall at the same time, because many failed companies are selling assets to few buyers. And the price of risk goes up. All three push spreads wider. In a recovery all three go into reverse and spreads narrow. Weaker ratings swing much further.' },
      { table: { caption: 'Five-year credit spreads in Corvania', head: ['Rating', 'Late expansion', 'Recession low point', 'One year into recovery'], rows: [
        ['AA', '0.6%', '1.4%', '0.9%'],
        ['BBB', '1.5%', '3.4%', '2.1%'],
        ['B', '4.5%', '10.0%', '6.0%']
      ] } },
      { fig: { type: 'bars', title: 'How far spreads widened from late expansion to recession', unit: '%', dp: 1, items: [['AA', 0.8], ['BBB', 1.9], ['B', 5.5]], note: 'Percentage points of yield. The weaker the rating, the bigger the swing.' } },
      { formula: 'Excess return ≈ s − ΔS × SD − PD × (1 − RR)', name: 'One-year return on a corporate bond over a government bond', vars: [['s', 'spread at the start, earned over the year'], ['ΔS', 'change in the spread'], ['SD', 'spread duration: percent fall in price for a one-point rise in spread']] },
      { worked: { title: 'Worked example: AA against B in both directions', setup: 'Use the spread table and a spread duration of 4 for both bonds. Expected loss is close to zero for AA. For B, take a default probability of 6% and a recovery rate of 35%.',
        steps: [
          'B expected loss: `6% × (1 − 0.35) = 3.9%`',
          'Into recession, AA: `0.6 − 0.8 × 4 = **−2.6%**`',
          'Into recession, B: `4.5 − 5.5 × 4 − 3.9 = **−21.4%**`',
          'Into recovery, AA: `1.4 − (−0.5) × 4 = **+3.4%**`',
          'Into recovery, B: `10.0 − (−4.0) × 4 − 3.9 = **+22.1%**`'
        ],
        answer: 'Low-rated bonds do worst as the economy turns down and best as it turns up. High-rated corporate bonds sit in between, and government bonds win in the downturn.' } },
      { p: 'Spreads, like share prices, look ahead. They usually reach their widest point before default rates peak, and start to narrow while defaults are still rising. The time when the default figures look worst has often been a good time to buy credit, and a long calm with very narrow spreads a poor one.' },
      { trap: 'Do not count default risk twice. If you discount **expected** cash flows, use the credit premium γ. If you discount **promised** cash flows, use the full spread. Expected cash flows with the full spread give a value that is too low.' },
      { key: 'A spread covers expected loss plus a risk premium; both rise in recessions and fall in recoveries, and the lower the rating, the larger the swing in spread and in return.' }
    ] },

    { id: 'product-markets', h: 'How a company’s product markets shape its credit quality', los: [6], blocks: [
      { p: 'Two companies can have the same rating and the same interest cover today and still react very differently to a recession. The difference often lies in what they sell. A company’s ability to pay its debts in bad times depends on how its customers behave in bad times.' },
      { table: { caption: 'Product market features and credit quality', head: ['Feature', 'Supports credit quality', 'Weakens credit quality'], rows: [
        ['Type of product', 'Bought often and needed: food, medicine, water', 'Large, durable, easy to postpone: cars, furniture, machines'],
        ['Sensitivity to income', 'Demand hardly changes', 'Demand rises and falls more than income'],
        ['Competition', 'Few rivals, strong brand, high switching costs', 'Many rivals, look-alike products'],
        ['Power over prices', 'Costs can be passed on', 'Prices are set by the market'],
        ['Customers', 'Many, spread over regions', 'A few large ones, or one region'],
        ['Pace of change', 'Stable technology', 'Products become outdated quickly']
      ] } },
      { eg: 'In a bad year a family puts off the new kitchen without a second thought. It does not put off breakfast. The kitchen maker’s lenders should lose sleep. The cereal maker’s lenders should not.' },
      { p: 'The nature of the product then meets the cost structure. A company with high fixed costs (**operating leverage**) turns a small fall in sales into a large fall in profit. Add heavy debt (**financial leverage**) and the interest bill may not be covered.' },
      { worked: { title: 'Worked example: same cover today, different cover in a recession', setup: 'Kestrel Kitchens and Larkfield Foods each have sales of 500, operating profit of 60 and interest of 10. Kestrel’s variable costs are 50% of sales and its fixed costs are 190. Larkfield’s variable costs are 70% of sales and its fixed costs are 90. In a recession Kestrel’s sales fall 25% and Larkfield’s fall 3%.',
        steps: [
          'Today, both: Kestrel `500 − 250 − 190 = 60`, Larkfield `500 − 350 − 90 = 60`; cover is `60 ÷ 10 = 6.0` times',
          'Kestrel’s recession sales: `500 × 0.75 = 375.0`',
          'Kestrel’s recession profit: `375.0 − 187.5 − 190 = **−2.5**`, so interest is not covered at all',
          'Larkfield’s recession sales: `500 × 0.97 = 485.0`',
          'Larkfield’s recession profit: `485.0 − 339.5 − 90 = **55.5**`, cover of `55.5 ÷ 10 = 5.55` times'
        ],
        answer: 'Ratios from a good year hid the difference. Kestrel sells a purchase that can wait and has high fixed costs, so its lenders should ask for a wider spread, or for less debt.' } },
      { p: 'Whole sectors behave this way. In expansions, spreads on **cyclical** sectors (vehicles, building, luxury goods, metals) and **non-cyclical** sectors (food, utilities, basic health care) may be close together for the same rating. In a downturn the cyclical spreads widen much more, and in the recovery they narrow more. A manager who expects a slowdown can cut risk without changing the average rating, just by moving from cyclical to non-cyclical issuers.' },
      { p: 'Strong product markets also let a company carry more debt safely. A water utility with steady demand can hold a debt level that would sink a furniture maker. So judge debt ratios against the stability of the market, not against one fixed number.' },
      { trap: 'Do not judge resilience by today’s interest cover alone. The exam may give two issuers with the same ratios and ask whose spread will widen more. Look at the product, then at fixed costs.' },
      { key: 'Companies that sell essential, frequently bought goods with pricing power keep their credit quality in recessions; those that sell postponable, cyclical goods with high fixed costs see spreads widen most.' }
    ] },

    { id: 'sovereign-credit', h: 'Governments as borrowers: sovereign credit premiums', los: [5], blocks: [
      { p: 'So far a government bond meant no default risk. That is a fair approximation for a stable government that borrows in a currency it can create. It is not true of all governments. When a government’s bonds carry default risk, the credit premium γ enters their yields as well.' },
      { p: 'The question that matters most is **which currency the debt is in**. A government that borrows in its own currency can, in principle, always create the money to pay, though a few have still chosen not to. The danger to lenders is then inflation, which shows up in `π` and `θ`, not in γ. A government that borrows in a foreign currency, or that shares a currency it does not control, can truly run out.' },
      { table: { caption: 'Where the risk of a government bond shows up', head: ['Borrower', 'Main danger', 'Part of the yield affected'], rows: [
        ['Own currency, trusted central bank', 'Real rates and inflation surprises', '`R`, `π`, small `θ`'],
        ['Own currency, weak central bank', 'Inflation used to shrink the debt', '`π` and large `θ`'],
        ['Foreign currency debt', 'Not enough foreign money to pay', '`γ`'],
        ['Member of a currency union', 'Cannot print or devalue alone', '`γ`']
      ] } },
      { h3: 'What lenders look at' },
      { list: [
        '**Debt and the budget.** How large the debt is compared with output, and whether the primary budget (before interest) can hold it steady.',
        '**Growth.** Tax receipts follow output. Slow trend growth makes any debt harder to carry.',
        '**Foreign position.** Export earnings and currency reserves, for borrowers who owe foreign money.',
        '**Willingness.** A government cannot be wound up like a company. Politics decides whether it pays, so institutions and past behaviour matter.'
      ] },
      { p: 'The cycle works on governments too. In a recession tax receipts fall and benefit payments rise, so deficits widen on their own. A government that entered the recession with sound finances can borrow easily, and its yields often fall as investors look for safety. One that was already stretched may see its spread jump, which raises its interest bill and makes the position worse.' },
      { p: 'The euro area debt crisis that began around 2010 showed this. Before it, government bonds of the member countries yielded almost the same. Once investors focused on differences in debt and in growth, spreads over German bonds rose sharply for several members, and Greek bondholders later took losses in a restructuring. The members shared a currency, but not a credit quality.' },
      { eg: 'A family that runs its own vegetable garden can always settle a debt owed in vegetables, though it may hand over small ones. A family that owes gold coins cannot grow those. The first lender worries about quality, the second about being paid at all.' },
      { trap: '"Government bond" does not mean "default-free". Check the currency of the debt and who controls that currency before you treat its yield as a risk-free rate.' },
      { key: 'A government borrowing in a currency it controls exposes lenders mainly to inflation; one borrowing in a currency it does not control carries a true credit premium that widens in recessions when its finances are weak.' }
    ] },

    { id: 'equity-premium', h: 'Shares, bad times and the equity risk premium', los: [7], blocks: [
      { p: 'Shareholders stand last in line. They are paid after suppliers, staff, lenders and tax. Their dividends are not promised, they have no maturity date, and they usually get nothing if the company fails. So they need everything a lender to the same company needs, and more.' },
      { formula: 'V_0 = Σ_(t=1)^N E(CF_t) ÷ (1 + R + π + θ + γ + κ)^t', name: 'Present value of a share', vars: [['N', 'the number of years the company lasts, which has no fixed end'], ['R + π + θ', 'yield on a nominal government bond'], ['γ', 'credit premium on the company’s own debt'], ['κ', 'extra premium for holding its shares instead of its bonds']], where: 'The equity risk premium over government bonds is the sum `λ = γ + κ`.' },
      { p: 'Why must κ be positive for the typical company? Use the test from the covariance section and ask **when** shares pay. Profits, dividends and share prices are high in booms, when households already have plenty, and low in slumps, when an extra unit is worth most. Shares are therefore a **poor consumption hedge**.' },
      { worked: { title: 'Worked example: pricing Corvanian shares with the two-state model', setup: 'A basket of shares pays 130 in the boom and 80 in the slump, so 105 on average. Use the fearful values of m from earlier: 0.842857 in the boom and 1.100000 in the slump. The real default-free rate is 2.94%.',
        steps: [
          'Boom: `0.842857 × 130 = 109.5714`',
          'Slump: `1.100000 × 80 = 88.0000`',
          'Price: `0.5 × 109.5714 + 0.5 × 88.0000 = **98.7857**`',
          'Expected return: `105 ÷ 98.7857 − 1 = 6.29%`',
          'Equity premium: `6.29% − 2.94% = **3.35%**`',
          'Price if there were no risk premium: `105 ÷ 1.029412 = 102.00`'
        ],
        answer: 'Bad timing costs the shares 3.2143 of value. In the calm mood (m of 0.942857 and 1.000000) the same basket would be priced at 101.2857, with a premium of only 0.73%.' } },
      { p: 'Compare the toll road in the fearful mood, with a premium of 1.38%. The shares swing by 25 either side of their average, the toll road by 10. Two and a half times the exposure to bad times gives roughly two and a half times the premium.' },
      { table: { caption: 'Which assets protect consumption', head: ['Asset', 'In a recession', 'Hedge?', 'Risk premium'], rows: [
        ['Indexed government bond', 'Real yields tend to fall, price rises', 'Fairly good', 'Small, may be negative'],
        ['Nominal government bond', 'Gains if inflation falls', 'Good, unless inflation is the problem', 'Small to moderate'],
        ['Investment-grade corporate bond', 'Spread widens, partly offset by lower rates', 'Weak', 'Moderate'],
        ['Shares', 'Profits and prices fall', 'Poor', 'Large'],
        ['Commercial property', 'Rents and values fall, buyers vanish', 'Poor', 'Large, plus illiquidity']
      ] } },
      { h3: 'The equity premium over the cycle' },
      { p: 'The equity premium cannot be seen directly. It is estimated, usually as the return implied by share prices less a government bond yield. Estimates share a pattern: the premium rises in recessions and crises and shrinks in long, calm expansions. It tends to move together with credit spreads, because both are prices for bearing risk in bad times.' },
      { p: 'If shares ever became a good hedge, paying more when the economy was weak, investors would accept a return below that on bonds. Nothing about shares as such earns a premium. The premium is earned by the timing of their payoffs.' },
      { eg: 'A shop that sells umbrellas does well in the rain. A shop that sells ice cream does badly in it. If your own wages depend on sunshine, the umbrella shop is worth more to you than its average profit suggests, and the ice cream shop less.' },
      { trap: 'A common wrong option says that shares earn a premium because they are more volatile. The full answer is that their payoffs are low when consumption is low: a negative covariance with the inter-temporal rate of substitution.' },
      { key: 'Shares fall when consumption falls, so they hedge bad times poorly and must offer an equity premium γ + κ over government bonds; the premium rises in recessions and shrinks in expansions.' }
    ] },

    { id: 'earnings-cycle', h: 'Earnings expectations: short-term and long-term', los: [8], blocks: [
      { p: 'The discount rate is half the story for shares. The other half is the earnings that support the dividends. The business cycle has a strong effect on earnings over the next year or two, and usually a much smaller one on earnings many years ahead.' },
      { h3: 'Cyclical and defensive companies' },
      { p: 'Return to Kestrel Kitchens and Larkfield Foods. After interest of 10, each earns a pre-tax profit of 50 in a normal year. In the recession Kestrel makes `−2.5 − 10 = −12.5` and Larkfield `55.5 − 10 = 45.5`. Now add the recovery.' },
      { worked: { title: 'Worked example: profits in the recovery', setup: 'In the recovery Kestrel’s sales rise 10% above the normal 500 and Larkfield’s rise 3% above it. Cost structures and interest do not change.',
        steps: [
          'Kestrel’s sales: `500 × 1.10 = 550`; operating profit `550 − 275 − 190 = 85`; pre-tax profit `85 − 10 = **75.0**`',
          'Larkfield’s sales: `500 × 1.03 = 515`; operating profit `515 − 360.5 − 90 = 64.5`; pre-tax profit `64.5 − 10 = **54.5**`',
          'Against a normal year: Kestrel `75.0 ÷ 50 − 1 = +50%`, Larkfield `54.5 ÷ 50 − 1 = +9%`'
        ],
        answer: 'A 10% rise in Kestrel’s sales became a 50% rise in profit. Fixed costs and interest multiply the cycle in both directions.' } },
      { fig: { type: 'line', title: 'Pre-tax profit through one cycle: normal year, recession, recovery', x: 'Year', y: 'Pre-tax profit', series: [{ name: 'Kestrel (cyclical)', pts: [[1, 50], [2, -12.5], [3, 75]] }, { name: 'Larkfield (defensive)', pts: [[1, 50], [2, 45.5], [3, 54.5]] }] } },
      { list: [
        '**Cyclical companies** sell things people can postpone, or supply those who do. Their earnings fall early and hard, and rebound the same way.',
        '**Defensive companies** sell things people need. Their earnings hold up in recessions and lag in recoveries.',
        '**The market as a whole** has earnings that grow faster than GDP in an expansion and fall by much more in a recession, because of fixed costs and debt.'
      ] },
      { h3: 'Short-term shocks and long-term growth' },
      { p: 'Over many decades total earnings cannot keep growing faster than the economy, so **long-term** earnings growth is tied to trend GDP growth: labour, capital and productivity. A normal recession does little to those. It lowers earnings for a while, and later growth is faster than normal as spare capacity is used up.' },
      { worked: { title: 'Worked example: three kinds of bad news', setup: 'A share will pay a dividend of 5 next year. The required return is 9.0% and long-term growth is 4.0%. Its value is `5 ÷ (0.09 − 0.04) = 100.00`. Work out the effect of (a) losing 40% of next year’s dividend only, (b) long-term growth half a point lower, (c) a risk premium one point higher.',
        steps: [
          '(a) Dividend lost: `5 × 0.40 = 2.00`; present value `2.00 ÷ 1.09 = 1.83`; new value **98.17**, a fall of 1.8%',
          '(b) New value: `5 ÷ (0.09 − 0.035) = **90.91**`, a fall of 9.1%',
          '(c) New value: `5 ÷ (0.10 − 0.04) = **83.33**`, a fall of 16.7%'
        ],
        answer: 'Losing much of one year’s dividend hardly matters. A small cut to long-term growth matters five times as much, and a one-point rise in the risk premium matters most.' } },
      { p: 'So why do shares sometimes fall 30% in an ordinary recession? Not mainly because one or two years of profit are lost. Risk premiums rise, and some investors also begin to doubt long-term growth. When fear fades, both reverse, which is why the rebound can be just as fast.' },
      { p: 'Some recessions do leave a mark on trend growth. A banking crisis can hold back lending and investment for years, and long unemployment wears away skills. If you judge that a downturn is of that kind, lowering the long-term growth rate is right. If it is an ordinary one, analysts who cut their long-term forecasts because the news is bad are making a mistake, and so are those who extend boom growth rates for ever.' },
      { eg: 'A café closed for a month of repairs loses a month of takings. Nobody would knock a third off its selling price. If the street outside is closed for good, they would.' },
      { trap: 'Do not feed peak earnings or trough earnings into a constant growth model. Use normal, mid-cycle earnings with a long-term growth rate, and treat the next year or two separately.' },
      { key: 'The cycle moves near-term earnings a lot, most of all for cyclical companies with fixed costs and debt; long-term growth is tied to trend GDP growth and changes much less, but a small change in it moves value far more.' }
    ] },

    { id: 'multiples-cycle', h: 'Valuation multiples through the cycle', los: [9], blocks: [
      { p: 'A price multiple is the present value model in shorthand. For a company that pays out a fixed share of its earnings, dividing the constant growth model by next year’s earnings gives the forward price-to-earnings ratio (P/E).' },
      { formula: 'P_0 ÷ E_1 = p ÷ (r − g); r = R + π + θ + γ + κ', name: 'Justified forward P/E, with the discount rate opened up', vars: [['p', 'dividend payout ratio'], ['r', 'required return on the share'], ['g', 'long-term growth rate of earnings and dividends']] },
      { p: 'So a multiple rises when investors expect faster growth, when real rates or inflation fall, or when the risk premium shrinks. It falls when any of these go the other way. A high P/E is not a single message; you have to ask which part produced it.' },
      { worked: { title: 'Worked example: the same earnings, three multiples', setup: 'The payout ratio is 60%, long-term growth is 4.0% and the mid-cycle required return is 9.0%. Late in the expansion the risk premium is half a point lower. In the recession it is one point higher.',
        steps: [
          'Mid-cycle: `0.60 ÷ (0.09 − 0.04) = **12.0**`',
          'Late expansion: `0.60 ÷ (0.085 − 0.04) = **13.3**`',
          'Recession: `0.60 ÷ (0.10 − 0.04) = **10.0**`'
        ],
        answer: 'The multiple falls by a quarter from late expansion to recession before a single unit of earnings is lost. Falling multiples and falling earnings then work together on the price.' } },
      { p: 'The general rule is therefore: **multiples tend to rise in expansions and fall in recessions**. Growth forecasts and risk premiums drive this, and both follow the mood of the economy.' },
      { h3: 'Which earnings do you divide by?' },
      { p: 'The rule can look broken because of the number you divide by. **Trailing** P/E uses the last twelve months of earnings. **Forward** P/E uses forecast earnings. Prices look ahead and trailing earnings look back, so around turning points the trailing ratio misleads.' },
      { table: { caption: 'The Corvanian share index through a cycle', head: ['Phase', 'Index', 'Trailing EPS', 'Forward EPS', 'Trailing P/E', 'Forward P/E', '10-year average real EPS', 'CAPE'], rows: [
        ['Middle of the expansion', '1,600', '100', '108', '16.0', '14.8', '80', '20.0'],
        ['Late expansion', '1,870', '110', '112', '17.0', '16.7', '84', '22.3'],
        ['Recession low', '1,300', '90', '82', '14.4', '15.9', '85', '15.3'],
        ['Early recovery', '1,680', '76', '94', '22.1', '17.9', '85', '19.8']
      ] } },
      { p: 'Look at the early recovery. The trailing P/E is 22.1, the highest in its column, yet shares were cheap a few months before. The price has already risen in hope of better profits, while the trailing earnings still contain the worst of the recession. This spike in trailing P/E at the bottom of the profit cycle is well known and does not mean that shares are dear.' },
      { def: ['Cyclically adjusted P/E (CAPE)', 'The real price of an index divided by the average of its real earnings over the past ten years. Averaging over a whole cycle removes booms and slumps from the earnings figure. It is also called the real or ten-year P/E.'] },
      { p: 'In the table CAPE gives a cleaner story: 22.3 late in the expansion, 15.3 at the low. Over long periods, high starting values have tended to be followed by lower long-run returns. It says little about the next year, however. A high CAPE can last if real rates are low, if the risk premium has fallen for good, or if real earnings are going to grow faster. Accounting changes can also distort the ten-year average.' },
      { h3: 'Cyclical companies need extra care' },
      { p: 'Suppose Kestrel’s shares are worth 600 in total in a normal year and 675 in the recovery. On pre-tax profit the multiple is `600 ÷ 50 = 12.0` in the normal year and `675 ÷ 75 = 9.0` in the recovery. The lower number appears when profit is at its **peak**. Investors are not offering a bargain; they do not believe 75 will last. In the recession, with a loss, the ratio has no meaning at all.' },
      { eg: 'Judging a beach café by its August takings makes any price look cheap. Judging it by January’s makes any price look absurd. Use the whole year.' },
      { trap: 'A low trailing P/E on a cyclical company late in an expansion is often a warning, and a very high one at the bottom of a recession is often harmless. Normalise the earnings before you call anything cheap or dear.' },
      { key: 'Multiples rise with expected growth and fall with real rates, inflation and risk premiums, so they tend to be pro-cyclical; trailing P/E can spike at the bottom because earnings are depressed, which is why analysts also use forward and ten-year average earnings.' }
    ] },

    { id: 'style-cycle', h: 'Investment styles and the cycle: value, growth and size', los: [8, 9], blocks: [
      { p: 'Investors group shares by style because companies in a style react to the economy in similar ways. The groups follow from what we have built: how cyclical the earnings are, how distant the cash flows are and how strong the balance sheet is.' },
      { list: [
        '**Growth shares** have fast expected earnings growth, high multiples and low dividends. Many have little profit today; the value sits in the distant future.',
        '**Value shares** have low multiples of earnings or book value and higher dividends. Many are mature, cyclical companies with large factories and more debt.',
        '**Small-capitalisation shares** are companies with a small market value. They have fewer products and markets, depend more on bank loans, and have less to fall back on. Investors usually ask for a higher premium.',
        '**Large-capitalisation shares** belong to diversified companies with better access to funding.'
      ] },
      { worked: { title: 'Worked example: which style feels the discount rate more', setup: 'A growth share pays 1 next year, growing 7% a year. A value share pays 4 next year, growing 1% a year. Both have a required return of 9%, so both are worth 50. The required return rises to 10%.',
        steps: [
          'Growth, before: `1 ÷ (0.09 − 0.07) = 50.00`; after: `1 ÷ (0.10 − 0.07) = 33.33`, a fall of **33.3%**',
          'Value, before: `4 ÷ (0.09 − 0.01) = 50.00`; after: `4 ÷ (0.10 − 0.01) = 44.44`, a fall of **11.1%**'
        ],
        answer: 'The growth share is the long-duration asset. A lower real rate is a gift to it and a higher one hurts it most. (A 7% rate for ever is not realistic; it is used here to show the contrast.)' } },
      { table: { caption: 'Style and phase: the usual tendencies', head: ['Phase', 'Tends to lead', 'Reason'], rows: [
        ['Early recovery', 'Value, small, cyclical', 'Profits rebound most where they fell most; risk premiums shrink; credit gets easier'],
        ['Middle of the expansion', 'Broad gains, less difference', 'Earnings rise everywhere'],
        ['Late expansion', 'Growth, large', 'Profit growth becomes scarce, so companies with their own growth are prized'],
        ['Recession', 'Defensive, large, strong balance sheets', 'Earnings hold up and debts can be paid']
      ] } },
      { p: 'These are tendencies, not laws. A cycle driven by a sharp rise in real rates hurts growth shares even late in an expansion. A recession caused by a banking crisis hurts value indexes badly, because they often hold many banks. Before using the table, ask what kind of cycle it is.' },
      { p: 'Rotation between styles also needs good timing, because of the expectations rule. To gain from "small companies do best in recoveries" you must buy them before others expect the recovery. That means buying when their news is worst, and being wrong about the date can be costly.' },
      { eg: 'After a storm, the roughest boats need the most repair and show the greatest improvement when the sun comes out. That is a reason to own them on the morning the weather turns. It is not a reason to own them in the storm.' },
      { trap: 'Do not say that value shares are safer because they are cheap. They are often cheap because earnings are cyclical and debts are high. That is why they earn well in recoveries and suffer in recessions.' },
      { key: 'Value, small and cyclical shares tend to lead in recoveries; growth and large shares tend to lead when growth is scarce; growth shares are most sensitive to the discount rate.' }
    ] },

    { id: 'commercial-property', h: 'Commercial real estate: part bond, part share, hard to sell', los: [10], blocks: [
      { p: 'An office block, shop or warehouse gives its owner two things: rent under signed leases, and the building once those leases end. The real estate chapters in Alternative Investments teach appraisal in full. Here we place property in the same framework as bonds and shares.' },
      { list: [
        '**The lease is bond-like.** The tenant promises fixed payments. Its value depends on default-free rates and on the tenant’s credit quality, exactly like a corporate bond.',
        '**The building after the lease is share-like.** New rents and the sale price depend on the economy at that time. Its value depends on growth and on an equity-type premium.',
        '**It is slow and costly to sell.** Each building is unique, deals take months, and in bad times there may be no buyer at all. So owners want an illiquidity premium `φ`.'
      ] },
      { formula: 'V_0 = Σ_(t=1)^N E(CF_t) ÷ (1 + R + π + θ + γ + κ + φ)^t', name: 'Present value of commercial real estate', vars: [['E(CF_t)', 'expected net rent at time t, and the expected value of the building at the end'], ['γ', 'premium for tenant credit risk'], ['κ', 'equity-type premium for uncertain rents and resale value'], ['φ', 'illiquidity premium']] },
      { worked: { title: 'Worked example: Tern House, in the middle of the expansion', setup: 'Tern House is let for five years at an expected net rent of 5.0 a year (in millions, after allowing for tenant default). It should then be worth 80. The government bond yield is 4.10%. The lease carries a credit premium of 1.50%. The building at year 5 carries the same 1.50%, plus an equity-type premium of 2.90% and an illiquidity premium of 1.00%.',
        steps: [
          'Lease rate: `4.10% + 1.50% = 5.60%`',
          'Value of the lease: `5.0 × (1 − 1.056^(−5)) ÷ 0.056 = **21.29**`',
          'Rate for the building: `4.10% + 1.50% + 2.90% + 1.00% = 9.50%`',
          'Value of the building: `80 ÷ 1.095⁵ = **50.82**`',
          'Total: `21.29 + 50.82 = **72.11**`'
        ],
        answer: 'About 30% of the value is bond-like and 70% share-like. A building with a longer lease would lean more towards the bond.' } },
      { worked: { title: 'Worked example: Tern House in the recession', setup: 'The government yield falls to 3.0%. The credit premium rises to 3.0%, the equity-type premium to 3.7% and the illiquidity premium to 1.8%. The rent is fixed at 5.0, but the building’s expected value at year 5 drops from 80 to 68.',
        steps: [
          'Lease rate: `3.0% + 3.0% = 6.0%`; value `5.0 × (1 − 1.06^(−5)) ÷ 0.06 = **21.06**`, a fall of 1.1%',
          'Building rate: `3.0% + 3.0% + 3.7% + 1.8% = 11.5%`; value `68 ÷ 1.115⁵ = **39.46**`, a fall of 22.4%',
          'Total: `21.06 + 39.46 = **60.52**`, which is `60.52 ÷ 72.11 − 1 = −16.1%`',
          'Rent as a share of value: `5.0 ÷ 72.11 = 6.93%` before and `5.0 ÷ 60.52 = 8.26%` after'
        ],
        answer: 'The lease held its value and the building did not. The rental yield, or cap rate, rose although government yields fell, because the premiums rose by more.' } },
      { h3: 'What drives property through the cycle' },
      { list: [
        '**Growth and jobs.** More output needs more offices, shops and warehouses. Vacancy falls and rents rise.',
        '**Supply.** Buildings started in a boom are finished years later, sometimes in the slump. Oversupply makes property downturns long.',
        '**Interest rates.** They set the discount rate and the cost of the large loans that property buyers use.',
        '**Credit supply.** When lenders pull back, owners who cannot refinance are forced to sell, and prices fall further.',
        '**Lease terms.** Short leases let rents follow inflation and the economy. Long fixed leases delay both the gains and the losses.'
      ] },
      { table: { caption: 'How the property types differ', head: ['Type', 'Main driver', 'Sensitivity to the cycle'], rows: [
        ['Hotels', 'Travel and business spending; rooms re-let each night', 'Very high'],
        ['Offices', 'Office jobs', 'High, delayed by leases'],
        ['Shops', 'Consumer spending and online competition', 'Medium to high'],
        ['Industrial', 'Trade, stocks of goods, online sales', 'Medium'],
        ['Rented homes', 'Population and household numbers', 'Lower']
      ] } },
      { p: 'Property values fall in recessions, along with jobs and wages. Commercial real estate is therefore a **poor consumption hedge**, like shares, and investors should ask for a sizeable premium. The illiquidity adds to it, because the difficulty of selling is worst exactly when cash is most needed.' },
      { p: 'Appraisal-based indexes can hide this, since appraisers update values slowly. They show property as smooth and little related to shares. Look at actual sale prices in a crisis, or at listed property companies, and the link with the economy is plain.' },
      { trap: 'Lower interest rates do not always lift property values. In a recession, premiums and vacancies may rise by more than default-free rates fall. Check every part of the discount rate and the cash flow.' },
      { key: 'Property combines a bond-like lease, a share-like building and an illiquidity premium; its values are pro-cyclical, so it hedges bad times poorly and needs a high risk premium.' }
    ] },

    { id: 'layered-build', h: 'Building every discount rate layer by layer', los: [0, 3, 4, 5, 7, 10], blocks: [
      { p: 'Everything now fits in one table. Start from the real rate and add a layer for each new risk. Each asset needs all the layers that apply to it, and no others.' },
      { table: { caption: 'Which layers each asset’s discount rate contains', head: ['Asset', 'Discount rate', 'Newest risk'], rows: [
        ['Inflation-indexed default-free bond', '`R`', 'None'],
        ['Short-term nominal bill', '`R + π`', 'Expected inflation only'],
        ['Long-term nominal default-free bond', '`R + π + θ`', 'Inflation uncertainty'],
        ['Corporate or risky sovereign bond', '`R + π + θ + γ`', 'Credit'],
        ['Share', '`R + π + θ + γ + κ`', 'Last in line, uncertain cash flows'],
        ['Commercial real estate', '`R + π + θ + γ + κ + φ`', 'Illiquidity']
      ] } },
      { tip: 'Letters differ between books and question writers, and the size of κ differs by asset. In a question, use the definitions given and count layers: which risks does this holder bear?' },
      { worked: { title: 'Worked example: Corvania’s ten-year rates in the middle of the expansion', setup: 'Real rate 1.55%, expected inflation 2.10%, inflation uncertainty premium 0.45%. BBB credit premium 1.50%, and expected default losses on BBB bonds are 0.40% a year. Equity premium above credit 3.40%. For property: credit 1.50%, equity-type 2.90%, illiquidity 1.00%.',
        steps: [
          'Indexed government bond: `R = **1.55%**`',
          'Nominal government bond: `1.55% + 2.10% + 0.45% = **4.10%**`',
          'BBB bond, required return: `4.10% + 1.50% = **5.60%**`',
          'BBB bond, promised yield: `5.60% + 0.40% = 6.00%`, so the spread is `6.00% − 4.10% = 1.90%`',
          'Shares: `5.60% + 3.40% = **9.00%**`, an equity premium over government bonds of `1.50% + 3.40% = 4.90%`',
          'Property: `4.10% + 1.50% + 2.90% + 1.00% = **9.50%**`'
        ],
        answer: 'Six rates from one set of building blocks. Each step up the ladder is a new risk that tends to hurt in bad times.' } },
      { fig: { type: 'bars', title: 'Corvania’s ten-year required returns, middle of the expansion', unit: '%', dp: 2, items: [['Indexed government bond', 1.55, '`R`'], ['Nominal government bond', 4.1, '`+ π + θ`'], ['BBB corporate bond', 5.6, '`+ γ`'], ['Shares', 9, '`+ κ`'], ['Property', 9.5, '`+ φ`, with a smaller `κ`']] } },
      { h3: 'The same ladder in the recession' },
      { p: 'Now shake the economy. Real rates and expected inflation fall, so the government yield drops to 3.0%. Every premium for bearing risk grows. To isolate the discount rate, value the same expected payment of 100 in ten years for each asset.' },
      { table: { caption: 'Required returns and the value of 100 expected in ten years', head: ['Layer or asset', 'Mid-expansion', 'Recession', 'Value, mid-expansion', 'Value, recession', 'Change'], rows: [
        ['Nominal government bond', '4.10%', '`0.90 + 1.80 + 0.30 = 3.00%`', '66.91', '74.41', '+11.2%'],
        ['BBB corporate bond', '5.60%', '`3.00 + 3.00 = 6.00%`', '57.99', '55.84', '−3.7%'],
        ['Shares', '9.00%', '`6.00 + 4.50 = 10.50%`', '42.24', '36.84', '−12.8%'],
        ['Property', '9.50%', '`6.00 + 3.70 + 1.80 = 11.50%`', '40.35', '33.67', '−16.6%']
      ] } },
      { worked: { title: 'Worked example: the two ends of the table', setup: 'Check the government bond and the share.',
        steps: [
          'Government bond, before: `100 ÷ 1.041¹⁰ = 66.91`; after: `100 ÷ 1.03¹⁰ = 74.41`',
          'Change: `74.41 ÷ 66.91 − 1 = **+11.2%**`',
          'Shares, before: `100 ÷ 1.09¹⁰ = 42.24`; after: `100 ÷ 1.105¹⁰ = 36.84`',
          'Change: `36.84 ÷ 42.24 − 1 = **−12.8%**`'
        ],
        answer: 'The same recession lifted the safe asset and sank the risky one, with no change at all in expected cash flows. In real life the cash flows of shares and property would be cut as well.' } },
      { p: 'This is the central result of the chapter. In a recession the bottom layers shrink and the top layers grow. For a government bond only the first effect exists. For a share or a building the second one wins. That difference is why government bonds have so often balanced shares in a portfolio when growth was the problem.' },
      { p: 'The balance fails when **inflation** is the problem. Then `R`, `π` and `θ` all rise together. Every asset has those layers, so bonds, shares and property can all fall at once. Before you call a portfolio diversified, ask which kind of shock you are diversifying against.' },
      { trap: 'Do not lower the required return on shares automatically because government yields have fallen. Ask why they fell. If it was fear of recession, the premium may have risen by more.' },
      { key: 'Build any discount rate by adding the layers for the risks the holder bears: real rate, expected inflation, inflation uncertainty, credit, equity, illiquidity; in recessions the default-free layers shrink while the premiums grow.' }
    ] },

    { id: 'cycle-map', h: 'The whole cycle on one page, and how to use it', los: [0, 1, 3, 5, 8, 9, 10], blocks: [
      { p: 'Here is the chapter as one map. Read across a row to see how one market behaves through the cycle. Read down a column to see what a phase looks like. It describes a typical cycle led by demand; inflation shocks and financial crises bend it.' },
      { table: { caption: 'A typical cycle across markets', head: ['Market', 'Early recovery', 'Expansion', 'Late expansion', 'Recession'], rows: [
        ['Policy rate', 'Low', 'Rising to neutral', 'High', 'Cut quickly'],
        ['Yield curve', 'Steep', 'Flattening', 'Flat or inverted', 'Steepening again'],
        ['Break-even inflation', 'Rising from a low', 'Steady', 'High', 'Falling'],
        ['Government bonds', 'Short maturities better', 'Short maturities better', 'Long bonds become attractive', 'Long maturities best'],
        ['Credit spreads', 'Narrowing fast', 'Narrow', 'Narrowest, then turning', 'Widening, then peaking'],
        ['Company earnings', 'Turning up', 'Growing', 'Growth slows', 'Falling'],
        ['Multiples', 'Trailing P/E spikes', 'Rising', 'High', 'Lower'],
        ['Share styles', 'Value, small, cyclical', 'Broad', 'Growth, large', 'Defensive, large'],
        ['Property', 'Weak, vacancy high', 'Rents rise', 'New supply arrives', 'Values fall, few deals']
      ] } },
      { h3: 'A routine for vignettes' },
      { fig: { type: 'flow', title: 'From an economic report to an investment view', steps: [['1. Was it expected?', 'Only the surprise moves the price'], ['2. Which part moves?', 'Cash flow, `R`, `π`, or one of the premiums'], ['3. Which assets have that part?', 'Use the table of layers'], ['4. How large?', 'Longer cash flows move more'], ['5. Which effect wins?', 'Compare the pushes for this asset']] } },
      { worked: { title: 'Worked example: one report, four assets', setup: 'Corvania reports growth far below forecast. Inflation is in line with forecasts. The central bank says that it now expects to cut rates. Take each asset in turn.',
        steps: [
          'Surprise: growth yes, inflation no. The policy signal is also new',
          'Government bond: `R` falls and cash flows are fixed, so the price **rises**; the longer the bond, the larger the gain',
          'B-rated bond of a furniture maker: `R` falls, but default risk and `γ` rise by more, so the price **falls**',
          'Shares of a food company: near-term earnings barely change, `R` falls and the premium rises; a small move in either direction',
          'A hotel: income falls at once, `γ`, `κ` and `φ` rise, `R` falls; the price **falls** clearly'
        ],
        answer: 'One piece of news and four different results. Each follows from the parts of the discount rate and the cash flow that the asset carries.' } },
      { p: 'Two cautions before you act on the map. The dates of a cycle are known only afterwards, and economic data are revised, so you never know for sure which column you are in. And other investors own the same map. The return comes from judging the turn better than the price already does.' },
      { trap: 'When an option describes what the economy is doing **today** and concludes that prices will move that way tomorrow, be suspicious. Prices already reflect the present and the expected future.' },
      { key: 'Ask whether the news is a surprise, which part of the present value it changes, which assets contain that part, and which push is larger; the cycle map then follows from the framework.' }
    ] }
  ],
  recap: [
    'Every asset is worth its expected cash flows discounted at a real default-free rate plus expected inflation plus risk premiums, so economic news works only through cash flows, default-free rates or premiums.',
    'Prices already include what is expected; only surprises move them.',
    'The real default-free rate is set by the inter-temporal rate of substitution m: price of a one-year real bond = `E(m)`, and `1 + R = 1 ÷ E(m)`.',
    'Risky prices equal `E(X) ÷ (1 + R) + Cov(X, m)`; assets that pay badly when consumption is low have a negative covariance and earn a positive premium.',
    'Average real short-term rates are positively related to trend growth and to the volatility of growth.',
    'Short nominal rates follow the policy rate, which the Taylor rule sets at the neutral real rate plus inflation plus half the inflation gap plus half the output gap.',
    'Break-even inflation is expected inflation plus an uncertainty premium, disturbed a little by liquidity.',
    'The curve is steep in recession and early recovery and flat or inverted near the peak; long bonds win when yields fall by more than expected.',
    'Credit spreads cover expected loss plus a credit premium; they widen in recessions, most for low ratings and cyclical sectors.',
    'Companies selling essential goods with pricing power keep their credit quality; sellers of postponable goods with high fixed costs lose it.',
    'Shares are a poor consumption hedge, so they carry an equity risk premium that rises in recessions.',
    'The cycle moves near-term earnings a lot and long-term growth little, but value is far more sensitive to long-term growth and to the risk premium.',
    'Multiples tend to rise in expansions and fall in recessions, although trailing P/E can spike when earnings are at their low point.',
    'Commercial property is part bond, part share and illiquid; its values are pro-cyclical and it needs a high premium.'
  ],
  formulas: [
    ['Present value of any asset', 'V_0 = Σ_(t=1)^N E(CF_t) ÷ (1 + R_t + π_t + ρ_t)^t'],
    ['One-year real default-free bond', 'P_0 = E(m); 1 + R = 1 ÷ E(m)'],
    ['General pricing rule', 'P_0 = E(m × X)'],
    ['Riskless value plus covariance', 'P_0 = E(X) ÷ (1 + R) + Cov(X, m)'],
    ['Short-term nominal rate', 'r = R + π'],
    ['Taylor rule', 'pr = R_n + π + 0.5 × (π − π_target) + 0.5 × (y − y_n)'],
    ['Break-even inflation', 'BEI = y_nominal − y_real = π + θ'],
    ['Long default-free yield', 'Long yield = Average of expected short rates + Bond risk premium'],
    ['Expected loss', 'Expected loss = PD × (1 − RR)'],
    ['Credit spread', 'Credit spread ≈ Expected loss + γ'],
    ['Corporate bond excess return', 'Excess return ≈ s − ΔS × SD − PD × (1 − RR)'],
    ['Equity risk premium', 'λ = γ + κ'],
    ['Justified forward P/E', 'P_0 ÷ E_1 = p ÷ (r − g)'],
    ['Share discount rate', 'r = R + π + θ + γ + κ'],
    ['Commercial property discount rate', 'r = R + π + θ + γ + κ + φ']
  ],
  glossary: [
    ['Real default-free rate', 'Return for lending without risk, measured in goods and not in money'],
    ['Marginal utility', 'Benefit from one more unit of consumption; it falls as consumption rises'],
    ['Inter-temporal rate of substitution', 'Marginal utility of future consumption divided by marginal utility of consumption today'],
    ['Certainty equivalent', 'The certain payoff that an investor values as highly as an uncertain one'],
    ['Consumption hedge', 'An asset that pays well when consumption is low, so investors accept a lower return on it'],
    ['Risk premium', 'Expected return above the default-free rate for payoffs that tend to be poor in bad times'],
    ['Counter-cyclical', 'High when the economy is weak and low when it is strong'],
    ['Pro-cyclical', 'Rising in expansions and falling in recessions'],
    ['Neutral policy rate', 'The policy rate that neither speeds up nor slows the economy'],
    ['Output gap', 'Actual less potential output, as a percentage of potential output'],
    ['Taylor rule', 'A formula that sets the policy rate from inflation, its target and the output gap'],
    ['Break-even inflation rate', 'Nominal yield less indexed yield: the inflation at which the two bonds do equally well'],
    ['Term spread', 'Long-term yield less short-term yield'],
    ['Bond risk premium', 'Expected extra return for holding a long default-free bond instead of rolling over short ones'],
    ['Credit premium', 'Expected return above default-free bonds for bearing credit risk'],
    ['Credit spread', 'Promised yield above a default-free bond of the same currency and maturity; expected loss plus the credit premium'],
    ['Cyclical company', 'One whose sales and profits rise and fall strongly with the economy'],
    ['Defensive company', 'One whose sales hold up in recessions because customers need the product'],
    ['Equity risk premium', 'Expected return on shares above government bonds'],
    ['CAPE', 'Real share price divided by average real earnings over the past ten years'],
    ['Growth and value styles', 'Shares bought for fast expected growth at high multiples, and shares bought at low multiples of current earnings or assets'],
    ['Illiquidity premium', 'Extra return for an asset that cannot be sold quickly at a fair price']
  ],
  checks: [
    ['1.015*1.02', '1.0353'],
    ['60/1.075', '55.81'],
    ['60/1.075**2', '51.92'],
    ['60/1.075**3', '48.30'],
    ['60/1.075**4', '44.93'],
    ['60*(1-1.075**-4)/0.075', '200.96'],
    ['61.8*(1-1.075**-4)/0.075', '206.99'],
    ['60*(1-1.085**-4)/0.085', '196.54'],
    ['100*(1-((1-1.085**-4)/0.085)/((1-1.075**-4)/0.075))', '2.2'],
    ['60/0.075', '800.00'],
    ['60/0.085', '705.88'],
    ['100*(1-0.075/0.085)', '11.8'],
    ['60/1.075**5', '41.79'],
    ['60/1.075**5-60/1.075', '−14.02'],
    ['60*(1-1.075**-4)/0.075+60/1.075**5-60/1.075', '186.94'],
    ['100*(60/1.075-60/1.075**5)/(60*(1-1.075**-4)/0.075)', '7.0'],
    ['100/1.03', '97.0874'],
    ['100/1.04', '96.1538'],
    ['70/1.03+30/1.04', '96.8073'],
    ['0.3*(100/1.03-100/1.04)', '0.2801'],
    ['0.7*(100/1.04-100/1.03)', '−0.6535'],
    ['0.99*50/52.5', '0.942857'],
    ['0.99*50/49.5', '1.000000'],
    ['0.5*0.99*50*(1/52.5+1/49.5)', '0.971429'],
    ['50*(0.99*50*(1/52.5+1/49.5))', '97.1429'],
    ['100*(1/(0.5*0.99*50*(1/52.5+1/49.5))-1)', '2.94'],
    ['0.99*50/52.5*110', '103.7143'],
    ['0.5*(0.99*50/52.5*110+90)', '96.8571'],
    ['100*(100/(0.5*(0.99*50/52.5*110+90))-1)', '3.24'],
    ['100*100/(0.5*(0.99*50/52.5*110+90))-100/(0.5*0.99*50*(1/52.5+1/49.5))', '0.30'],
    ['100*0.971429', '97.1429'],
    ['0.5*(0.99*50/52.5*110+90)-50*(0.99*50/52.5+1)', '−0.2857'],
    ['0.5*(0.99*50/52.5*110+90)/(0.5*(0.99*50/52.5+1))', '99.7059'],
    ['0.5*(0.99*50/52.5*90+110)', '97.4286'],
    ['100*(100/(0.5*(0.99*50/52.5*90+110))-1)', '2.64'],
    ['0.5*(0.842857*110+1.1*90)', '95.8571'],
    ['100*(100/(0.5*(0.842857*110+1.1*90))-1)', '4.32'],
    ['0.5*(0.842857*90+1.1*110)', '98.4286'],
    ['100*(100/(0.5*(0.842857*90+1.1*110))-1)', '1.60'],
    ['100*(100/(0.5*(0.842857*110+1.1*90))-1/0.9714285)', '1.38'],
    ['0.99*50/53', '0.933962'],
    ['0.5*0.99*50*(1/53+1/50)', '0.961981'],
    ['100*(1/(0.5*0.99*50*(1/53+1/50))-1)', '3.95'],
    ['1.5+3+0.5*(3-2)+0.5*1.2', '5.6'],
    ['5.6-3', '2.6'],
    ['1.5+1.2+0.5*(1.2-2)+0.5*(-3)', '0.8'],
    ['1.5+1.4+0.5*(1.4-2)+0.5*(-1.6)', '1.8'],
    ['1.5+2', '3.5'],
    ['5.6-0.8', '4.8'],
    ['4.10-1.55', '2.55'],
    ['4.10-1.55-2.10', '0.45'],
    ['100*(1.041/1.0155-1)', '2.51'],
    ['100*(1.0155*1.015-1)', '3.07'],
    ['100*(1.0155*1.029-1)', '4.49'],
    ['(5.6+4.6+3.2+2.4+2.2)/5', '3.6'],
    ['(5.6+4.6+3.2+2.4+2.2)/5+0.4-5.6', '−1.6'],
    ['(0.8+1.4+2.4+3.2+3.7)/5', '2.3'],
    ['(0.8+1.4+2.4+3.2+3.7)/5+0.7-0.8', '2.2'],
    ['100/1.04**5', '82.19'],
    ['100/1.0245**4', '90.77'],
    ['100*(1.04**5/1.0245**4-1)', '10.4'],
    ['100/1.046**4', '83.54'],
    ['100*(1.04**5/1.046**4-1)', '1.6'],
    ['3*(1-0.4)', '1.8'],
    ['4.2-3*0.6', '2.4'],
    ['107.7*(1-0.03*0.6)', '105.76'],
    ['107.7*(1-0.03*0.6)-100', '5.76'],
    ['107.7*(1-0.03*0.6)-103.5', '2.26'],
    ['1.4-0.6', '0.8'],
    ['3.4-1.5', '1.9'],
    ['10-4.5', '5.5'],
    ['6*(1-0.35)', '3.9'],
    ['0.6-0.8*4', '−2.6'],
    ['4.5-5.5*4-3.9', '−21.4'],
    ['1.4+0.5*4', '3.4'],
    ['10+4*4-3.9', '22.1'],
    ['500*(1-0.5)-190', '60'],
    ['500*(1-0.7)-90', '60'],
    ['375*0.5-190', '−2.5'],
    ['485*0.3-90', '55.5'],
    ['(485*0.3-90)/10', '5.55'],
    ['0.842857*130', '109.5714'],
    ['0.5*(0.842857*130+1.1*80)', '98.7857'],
    ['100*(105/(0.5*(0.842857*130+1.1*80))-1)', '6.29'],
    ['100*(105/(0.5*(0.842857*130+1.1*80))-1/0.9714285)', '3.35'],
    ['105*0.9714286', '102.00'],
    ['105*0.9714286-0.5*(0.842857*130+1.1*80)', '3.2143'],
    ['0.5*(0.99*50/52.5*130+80)', '101.2857'],
    ['100*(105/(0.5*(0.99*50/52.5*130+80))-1/0.9714286)', '0.73'],
    ['375*0.5-200', '−12.5'],
    ['485*0.3-100', '45.5'],
    ['550*0.5-200', '75.0'],
    ['515*0.3-100', '54.5'],
    ['515*0.7', '360.5'],
    ['5/0.05', '100.00'],
    ['2/1.09', '1.83'],
    ['100-2/1.09', '98.17'],
    ['5/0.055', '90.91'],
    ['100*(1-0.05/0.055)', '9.1'],
    ['5/0.06', '83.33'],
    ['100*(1-0.05/0.06)', '16.7'],
    ['0.6/0.05', '12.0'],
    ['0.6/0.045', '13.3'],
    ['0.6/0.06', '10.0'],
    ['1600/100', '16.0'],
    ['1600/108', '14.8'],
    ['1870/110', '17.0'],
    ['1870/112', '16.7'],
    ['1300/90', '14.4'],
    ['1300/82', '15.9'],
    ['1680/76', '22.1'],
    ['1680/94', '17.9'],
    ['1600/80', '20.0'],
    ['1870/84', '22.3'],
    ['1300/85', '15.3'],
    ['1680/85', '19.8'],
    ['675/75', '9.0'],
    ['1/0.03', '33.33'],
    ['100*(1-0.02/0.03)', '33.3'],
    ['4/0.09', '44.44'],
    ['100*(1-0.08/0.09)', '11.1'],
    ['5*(1-1.056**-5)/0.056', '21.29'],
    ['80/1.095**5', '50.82'],
    ['5*(1-1.056**-5)/0.056+80/1.095**5', '72.11'],
    ['5*(1-1.06**-5)/0.06', '21.06'],
    ['68/1.115**5', '39.46'],
    ['5*(1-1.06**-5)/0.06+68/1.115**5', '60.52'],
    ['100*((5*(1-1.06**-5)/0.06+68/1.115**5)/(5*(1-1.056**-5)/0.056+80/1.095**5)-1)', '−16.1'],
    ['100*(1-((1-1.06**-5)/0.06)/((1-1.056**-5)/0.056))', '1.1'],
    ['100*(1-(68/1.115**5)/(80/1.095**5))', '22.4'],
    ['500/(5*(1-1.056**-5)/0.056+80/1.095**5)', '6.93'],
    ['500/(5*(1-1.06**-5)/0.06+68/1.115**5)', '8.26'],
    ['4.1+1.5+2.9+1', '9.50'],
    ['3+3+3.7+1.8', '11.5'],
    ['1.55+2.1+0.45', '4.10'],
    ['1.55+2.1+0.45+1.5', '5.60'],
    ['5.6+0.4', '6.00'],
    ['5.6+0.4-4.1', '1.90'],
    ['1.55+2.1+0.45+1.5+3.4', '9.00'],
    ['1.5+3.4', '4.90'],
    ['0.9+1.8+0.3+3+4.5', '10.50'],
    ['100/1.041**10', '66.91'],
    ['100/1.03**10', '74.41'],
    ['100/1.056**10', '57.99'],
    ['100/1.06**10', '55.84'],
    ['100/1.09**10', '42.24'],
    ['100/1.105**10', '36.84'],
    ['100/1.095**10', '40.35'],
    ['100/1.115**10', '33.67'],
    ['100*(1.041**10/1.03**10-1)', '11.2'],
    ['100*(1.056**10/1.06**10-1)', '−3.7'],
    ['100*(1.09**10/1.105**10-1)', '−12.8'],
    ['100*(1.095**10/1.115**10-1)', '−16.6'],
    ['50*(0.99*50/52.5-1)*1000/1000*0.1', '−0.285714']
  ]
});
