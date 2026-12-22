/* Level II reading pages: fixed income, alternatives and portfolio management. Written for this site. */
(function () {
  'use strict';
  const Rd = window.Reading;

  Rd({
    id: 'r2-fi-01',
    walk: { intro: 'The one-year spot rate is 4% and the two-year spot rate is 5%. What one-year rate, starting in a year, do these imply?',
      steps: ['Investing for two years at 5% grows ₹1 to 1.05² = 1.1025.', 'Investing for one year at 4% grows it to 1.04.', 'The forward rate links them: 1.04 × (1 + f) = 1.1025.', 'f = 1.1025 / 1.04 − 1 = <b>6.01%</b>.'],
      end: 'An upward-sloping spot curve means forward rates sit above spot rates.' },
    struggle: 'Spot, forward and par rates look alike, and the theories of the curve’s shape are easy to mix up.',
    flow: 'Spot rates price each cash flow; forward rates are the future rates they imply. If rates turn out lower than forwards predict, longer bonds do better, which is the idea behind riding the curve. Swap rates and spreads show credit and liquidity, and several theories explain the curve’s shape.',
    ideas: [
      { h: 'Forward rates from spot rates',
        p: '(1 + S₂)² = (1 + S₁)(1 + f₁,₁). More generally, a longer spot rate is a blend of the shorter spot rate and the forward rates after it. Forward rates are break-even rates: an investor is indifferent if future rates equal them.',
        eg: 'Like booking a hotel for two nights versus one night now and one later: the price of the second night is implied by the two-night price.',
        trap: 'Forward rates are not forecasts in practice; they include risk premiums.' },
      { h: 'Riding the yield curve',
        p: 'If the curve is upward-sloping and stays put, buying a bond longer than your horizon and selling it early earns more than holding a bond that matches the horizon: as it ages it rolls down to lower yields and rises in price.',
        eg: 'Buying a two-year zero at 5% and selling after a year at the one-year rate of 4% earns about 6.01%, beating the 4% one-year bond.',
        trap: 'It works only if the future curve sits below what the forward rates implied.' },
      { h: 'Swap rates and spreads',
        p: 'The swap rate is the fixed rate in an interest rate swap. The swap spread = swap rate − government bond yield of the same maturity, reflecting credit and liquidity. Other spreads: the I-spread (bond yield − swap rate) and the Z-spread (constant spread over the whole spot curve).',
        eg: 'A five-year swap rate of 5.4% and a five-year government yield of 5.0% give a swap spread of 40 basis points.',
        trap: 'Swap spreads can be negative when government bonds are scarce or banks have balance-sheet limits.' },
      { h: 'Theories of the curve and how it moves',
        p: 'Pure expectations: forwards equal expected future rates. Liquidity preference: forwards include a premium that rises with maturity. Segmented markets and preferred habitat: supply and demand in each maturity range matter. Curves shift (level), twist (steepness) and bend (curvature); key rate durations measure exposure to each point.',
        eg: 'A pension fund that must buy 30-year bonds can push long yields down, as segmented-markets theory predicts.',
        trap: 'Under liquidity preference, an upward slope doesn’t necessarily mean rates are expected to rise.' }
    ],
    case: {
      title: 'Should Neha ride the curve?',
      intro: '<p style="margin-top:0">One-year spot rate <strong>4%</strong>, two-year spot rate <strong>5%</strong>. Neha has a one-year horizon. She can buy a one-year zero or a two-year zero (face ₹100) and sell it after a year. Assume the curve doesn’t move. The five-year swap rate is <strong>5.4%</strong> and the five-year government yield is <strong>5.0%</strong>. Give answers to two decimals.</p>',
      steps: [
        { ask: 'One-year rate one year forward?', unit: ' %', ans: 6.01, tol: 0.01, dp: 2, wrong: [{ v: 6, tol: 0.005, msg: 'Close, but use compounding: 1.05² / 1.04 − 1.' }, { v: 4.5, tol: 0.01, msg: 'That is the average of the spot rates. Use the compounding relationship.' }], hint: '1.05² / 1.04 − 1.', show: '1.1025 / 1.04 − 1' },
        { ask: 'Price today of the two-year zero (₹)?', ans: 90.7, tol: 0.01, dp: 2, wrong: [{ v: 90.48, tol: 0.01, msg: 'Discount at the two-year spot rate, 5%, for two years.' }], hint: '100 / 1.05².', show: '100 / 1.1025' },
        { ask: 'Her return from buying it and selling after one year at the one-year spot rate?', unit: ' %', ans: 6.01, tol: 0.01, dp: 2, wrong: [{ v: 4, tol: 0.01, msg: 'That is the one-year bond’s return. Work out the sale price: 100 / 1.04.' }, { v: 5, tol: 0.01, msg: 'The bond rolls down to a 4% yield, so its price rises more than 5%.' }], hint: '(100 / 1.04) / 90.70 − 1.', show: '96.15 / 90.70 − 1' },
        { ask: 'Five-year swap spread, in basis points?', ans: 40, tol: 0.5, dp: 0, wrong: [{ v: 0.4, tol: 0.01, msg: 'That is in percent. In basis points it is 40.' }], hint: 'Swap rate − government yield.', show: '5.4% − 5.0%' }
      ],
      done: 'Riding the curve earns 6.01% against 4% from the one-year bond, if the curve stays put. If rates rise to the forward rate or above, the extra return disappears.'
    },
    questions: [
      { stem: 'The one-year spot rate is 3% and the three-year spot rate is 4%. The two-year rate starting in one year is closest to:',
        options: [
          { text: '4.50%', correct: true },
          { text: '5.00%', tag: 'formula', why: 'That is a simple-interest approximation. Use (1.04³ / 1.03)^½ − 1.' },
          { text: '3.50%', tag: 'formula', why: 'That is the average of the two spot rates.' }
        ],
        explain: '(1.04³ / 1.03)^(1/2) − 1 = 4.50%.' },
      { stem: 'A portfolio has a key rate duration of 2.5 at the five-year point. If only the five-year rate rises by 10 basis points, the portfolio value most likely:',
        options: [
          { text: 'falls by about 0.25%', correct: true },
          { text: 'falls by about 2.5%', tag: 'input', why: '10 basis points is 0.10%, not 1%.' },
          { text: 'rises by about 0.25%', tag: 'sign', why: 'Prices fall when rates rise.' }
        ],
        explain: '−2.5 × 0.10% = −0.25%.' },
      { stem: 'Under pure expectations theory, an upward-sloping yield curve means:',
        options: [
          { text: 'short-term rates are expected to rise', correct: true },
          { text: 'investors demand a premium for longer maturities', tag: 'misread', why: 'That is liquidity preference theory.' },
          { text: 'each maturity is priced by its own supply and demand', tag: 'misread', why: 'That is segmented markets theory.' }
        ],
        explain: 'Forward rates equal expected future spot rates.' },
      { stem: 'Riding the yield curve beats a maturity-matched bond when:',
        options: [
          { text: 'the curve is upward-sloping and future rates turn out below the forward rates', correct: true },
          { text: 'the curve is inverted', tag: 'sign', why: 'An inverted curve means bonds roll up to higher yields and lose price.' },
          { text: 'future rates turn out above the forward rates', tag: 'sign', why: 'Then the longer bond falls more and underperforms.' }
        ],
        explain: 'The bond rolls down to a lower yield and rises in price.' }
    ],
    cards: [
      ['Forward from spot', '(1 + S₂)² = (1 + S₁)(1 + f₁,₁).'],
      ['Riding the yield curve', 'Buy longer than your horizon on an upward-sloping curve; gains if rates stay below forwards.'],
      ['Swap spread', 'Swap rate − government yield of the same maturity.'],
      ['Theories of the yield curve', 'Pure expectations, liquidity preference, segmented markets, preferred habitat.'],
      ['Key rate duration', 'Sensitivity to a change in one maturity’s rate, holding others fixed.']
    ]
  });

  Rd({
    id: 'r2-alt-04',
    walk: { intro: 'A company agrees to be bought for ₹100 a share in cash. Its shares trade at ₹95.',
      steps: ['A merger arbitrage fund buys at ₹95, expecting ₹100 when the deal closes.', 'Gross spread = 100 / 95 − 1 = 5.26%.', 'The risk: the deal falls through and the price drops back, perhaps to ₹75.', 'So the strategy earns small, steady gains with an occasional large loss.'] },
    struggle: 'Many strategies with similar names, each with its own risks and odd payoffs.',
    flow: 'Hedge fund strategies fall into families: equity-related, event-driven, relative value, opportunistic, specialist and multi-manager. For each, learn what it bets on, where returns come from and what can go wrong, especially in a crisis.',
    ideas: [
      { h: 'Equity strategies',
        p: 'Long/short equity: long favoured shares, short disliked ones, usually with net long exposure. Equity market neutral: balanced longs and shorts to remove market risk. Dedicated short-biased: mainly short, earning in falling markets.',
        eg: 'A long/short fund buys a strong retailer and shorts a weak one, profiting from the gap between them.',
        trap: 'Market-neutral funds often use high leverage, which magnifies losses when their models fail.' },
      { h: 'Event-driven strategies',
        p: 'Merger arbitrage: buy the target, often short the acquirer in a share deal. Distressed securities: buy bonds or shares of troubled firms, expecting recovery. Activist: take a stake and push for change.',
        eg: 'A target at ₹95 with a ₹100 cash offer gives a 5.26% gross spread.',
        trap: 'Merger arbitrage acts like selling insurance: small gains, rare large losses if deals fail.' },
      { h: 'Relative value strategies',
        p: 'Fixed-income arbitrage exploits small pricing gaps between related bonds; convertible bond arbitrage buys a convertible and shorts the share, profiting from cheap embedded options. Both need leverage to earn meaningful returns.',
        eg: 'A fund buys a slightly cheap 10-year bond and shorts a slightly rich 9-year bond.',
        trap: 'Leverage and crowded trades can cause big losses when liquidity dries up.' },
      { h: 'Opportunistic, specialist and multi-manager',
        p: 'Global macro bets on economies, rates and currencies; managed futures (CTAs) follow trends. Specialist strategies target niches such as volatility or reinsurance. Fund-of-funds and multi-strategy funds combine managers for diversification, at the cost of extra fees.',
        eg: 'A trend-follower that goes short equities in a long bear market can make money when most investors lose.',
        trap: 'Fund-of-funds charge a second layer of fees.' }
    ],
    case: {
      title: 'Picking hedge funds for a family office',
      intro: '<p>A family office already holds a lot of Indian equities. It is considering three funds: a long/short equity fund with net exposure of 60%; a merger arbitrage fund; and a managed futures (trend-following) fund. Its main worry is a sharp market fall.</p>',
      qa: [
        { q: 'Which fund adds most to its existing equity risk?', a: '<p>The <strong>long/short equity</strong> fund: with 60% net long exposure, it falls when markets fall.</p>' },
        { q: 'How does merger arbitrage behave in a crash?', a: '<p>Deals fail more often when markets fall, so it can suffer losses just when equities do: its risk rises in a crisis.</p>' },
        { q: 'Which fund is likely to diversify best in a long fall?', a: '<p><strong>Managed futures</strong>: trend-followers can go short and often do well in sustained declines.</p>' },
        { q: 'What should the office check for every fund?', a: '<p>Leverage, liquidity terms, fees, and how the fund did in past market stresses.</p>' }
      ]
    },
    questions: [
      { stem: 'A target trades at ₹95 after a cash offer of ₹100 a share. The gross merger arbitrage spread is closest to:',
        options: [
          { text: '5.26%', correct: true },
          { text: '5.00%', tag: 'formula', why: 'Divide the gain by the price paid (95), not the offer.' },
          { text: '4.75%', tag: 'formula', why: 'Divide 5 by 95, not 4.75 by 100.' }
        ],
        explain: '100 / 95 − 1 = 5.26%.' },
      { stem: 'In a share-for-share takeover, a merger arbitrage fund typically:',
        options: [
          { text: 'buys the target and shorts the acquirer', correct: true },
          { text: 'buys the acquirer and shorts the target', tag: 'sign', why: 'The target usually trades below the offer value, so it is bought.' },
          { text: 'buys both companies', tag: 'misread', why: 'Shorting the acquirer hedges the share price risk.' }
        ],
        explain: 'This locks in the spread if the deal closes.' },
      { stem: 'Which strategy aims to remove market risk by balancing long and short positions?',
        options: [
          { text: 'Equity market neutral', correct: true },
          { text: 'Dedicated short-biased', tag: 'misread', why: 'That is mainly short, with negative market exposure.' },
          { text: 'Global macro', tag: 'misread', why: 'Macro takes directional bets on economies.' }
        ],
        explain: 'Market-neutral funds target near-zero beta.' },
      { stem: 'Convertible bond arbitrage typically:',
        options: [
          { text: 'buys the convertible and shorts the issuer’s shares', correct: true },
          { text: 'shorts the convertible and buys the shares', tag: 'sign', why: 'The convertible is usually the cheap side.' },
          { text: 'buys only the issuer’s shares', tag: 'misread', why: 'The strategy is a hedged pair.' }
        ],
        explain: 'It profits from cheap embedded options while hedging share risk.' }
    ],
    cards: [
      ['Hedge fund strategy families', 'Equity, event-driven, relative value, opportunistic, specialist, multi-manager.'],
      ['Merger arbitrage', 'Buy target, short acquirer in share deals; small steady gains, rare big losses.'],
      ['Convertible arbitrage', 'Long the convertible, short the shares; exploits cheap embedded options.'],
      ['Global macro and managed futures', 'Macro bets on economies; CTAs follow trends and can profit in long falls.'],
      ['Fund-of-funds', 'Diversifies across managers, but adds a second layer of fees.']
    ]
  });

  Rd({
    id: 'r2-port-01',
    walk: { intro: 'A government bond yields 5%. Why that number?',
      steps: ['Investors want a real return for giving up spending now: say 1.5%.', 'They want compensation for expected inflation: say 3%.', 'They want a premium for the risk that inflation turns out higher: say 0.5%.', 'Together: 1.5% + 3% + 0.5% = <b>5%</b>.'] },
    struggle: 'The reading links economic ideas to asset prices; it is easy to learn the links one by one and miss the common thread.',
    flow: 'Every asset is priced as expected cash flows discounted at a rate made of a real rate, expected inflation and risk premiums. Growth, inflation and the business cycle move each of these, so they move bond yields, equity prices and property values.',
    ideas: [
      { h: 'The real default-free rate',
        p: 'It reflects how much people want to spend now rather than later. Higher expected growth raises it (people expect to be richer, so they borrow against the future); more uncertain growth lowers it (people save for safety).',
        eg: 'In a boom with confident households, real rates tend to rise; in a scare, people rush to save and real rates fall.',
        trap: 'Real rates and nominal rates move apart when inflation expectations change.' },
      { h: 'Bond yields and inflation',
        p: 'Nominal yield ≈ real rate + expected inflation + inflation risk premium. The break-even inflation rate (nominal yield − inflation-linked yield) shows expected inflation plus the inflation risk premium.',
        eg: 'A 10-year bond at 6% and an inflation-linked bond at 2% give break-even inflation of 4%.',
        trap: 'Break-even inflation slightly overstates expected inflation because it includes the risk premium.' },
      { h: 'The business cycle and the yield curve',
        p: 'Short rates follow central-bank policy over the cycle. The curve tends to be steep early in a recovery and flat or inverted late in an expansion. Credit spreads widen in recessions as default risk and risk aversion rise.',
        eg: 'Before many past recessions, short rates rose above long rates as central banks tightened.',
        trap: 'An inverted curve is a warning sign, not a timetable.' },
      { h: 'Equities and property',
        p: 'Equity prices depend on expected earnings and on the equity risk premium, which tends to rise in bad times, when investors most dislike losses. Commercial property behaves partly like bonds (leases) and partly like equity (rents and values move with the economy).',
        eg: 'In a recession, earnings fall and the equity risk premium rises, a double hit for share prices.',
        trap: 'Assets that pay off badly in bad times must offer higher expected returns.' }
    ],
    case: {
      title: 'Reading the market late in a boom',
      intro: '<p>Growth has been strong for four years. The central bank has raised policy rates sharply. The yield curve is now flat; credit spreads are near record lows; 10-year bonds yield 6% and inflation-linked bonds 2%.</p>',
      qa: [
        { q: 'What does break-even inflation tell us?', a: '<p>6% − 2% = <strong>4%</strong>: expected inflation plus an inflation risk premium.</p>' },
        { q: 'What does the flat curve suggest?', a: '<p>Policy rates are high relative to long rates, typical of a late expansion; a recession becomes more likely.</p>' },
        { q: 'Why are low credit spreads a concern?', a: '<p>If the cycle turns, defaults and risk aversion rise and spreads widen, so corporate bonds would lose value.</p>' },
        { q: 'How might equities react to a downturn?', a: '<p>Earnings forecasts fall and the equity risk premium rises: both lower share prices.</p>' }
      ]
    },
    questions: [
      { stem: 'Real default-free rate 1.5%, expected inflation 3%, inflation risk premium 0.5%. The nominal default-free yield is about:',
        options: [
          { text: '5%', correct: true },
          { text: '4.5%', tag: 'formula', why: 'That leaves out the inflation risk premium.' },
          { text: '3.5%', tag: 'formula', why: 'Add the real rate, not just the risk premium.' }
        ],
        explain: '1.5 + 3 + 0.5 = 5%.' },
      { stem: 'A nominal 10-year bond yields 6% and an inflation-linked 10-year bond 2%. Break-even inflation is:',
        options: [
          { text: '4%', correct: true },
          { text: '8%', tag: 'sign', why: 'Subtract the real yield, don’t add it.' },
          { text: '3%', tag: 'misread', why: 'That was a different example’s expected inflation.' }
        ],
        explain: 'It includes expected inflation and the inflation risk premium.' },
      { stem: 'Greater uncertainty about future economic growth most likely:',
        options: [
          { text: 'lowers the real default-free rate', correct: true },
          { text: 'raises the real default-free rate', tag: 'sign', why: 'People save more for safety, pushing real rates down.' },
          { text: 'has no effect on real rates', tag: 'misread', why: 'It changes saving behaviour.' }
        ],
        explain: 'Precautionary saving pushes real rates down.' },
      { stem: 'In a recession, credit spreads most likely:',
        options: [
          { text: 'widen', correct: true },
          { text: 'narrow', tag: 'sign', why: 'Default risk and risk aversion rise.' },
          { text: 'stay unchanged', tag: 'misread', why: 'Spreads move with the cycle.' }
        ],
        explain: 'Investors demand more for credit risk in bad times.' }
    ],
    cards: [
      ['Nominal yield building blocks', 'Real rate + expected inflation + inflation risk premium (+ credit and liquidity premiums).'],
      ['Break-even inflation', 'Nominal yield − inflation-linked yield; includes the inflation risk premium.'],
      ['Real rates and growth', 'Higher expected growth raises them; more uncertain growth lowers them.'],
      ['Yield curve over the cycle', 'Steep in early recovery, flat or inverted late in expansion.'],
      ['Equity risk premium', 'Rises in bad times; equities suffer from both lower earnings and a higher premium.']
    ]
  });

  Rd({
    id: 'r2-port-03',
    walk: { intro: 'An ETF’s fair value (iNAV) is ₹100, but it trades at ₹101.50.',
      steps: ['Premium = (101.50 − 100) / 100 = 1.5%.', 'An authorised participant buys the underlying shares for ₹100 and hands them to the fund for new ETF units.', 'It sells those units at ₹101.50, pocketing the difference less costs.', 'Its selling pushes the ETF price back towards ₹100.'],
      end: 'Creation and redemption keep ETF prices close to the value of what they hold.' },
    struggle: 'ETFs trade like shares but hold portfolios, so their costs and risks come from both.',
    flow: 'Authorised participants create and redeem ETF units, which keeps prices close to fair value. Investors face tracking differences, premiums or discounts, fees and trading costs; their total cost depends on how long they hold.',
    ideas: [
      { h: 'Creation and redemption',
        p: 'Authorised participants (APs) exchange baskets of securities for new ETF units (creation) or return units for securities (redemption). This arbitrage keeps the market price near the iNAV, and in-kind exchange makes many ETFs tax-efficient.',
        eg: 'If the ETF trades at a premium, APs create units and sell them, pushing the price down.',
        trap: 'Investors on the exchange don’t create units themselves; they trade with each other.' },
      { h: 'Tracking difference and tracking error',
        p: 'Tracking difference = ETF return − index return, usually negative because of fees and costs. Tracking error = standard deviation of those differences over time.',
        eg: 'An ETF returning 7.6% against an index return of 8.0% has a tracking difference of −0.40%.',
        trap: 'Low tracking error doesn’t mean a small tracking difference: an ETF can lag steadily.' },
      { h: 'Premiums and discounts',
        p: 'Market price can differ from NAV, especially when the underlying markets are closed or illiquid (foreign shares, corporate bonds) or in stressed markets.',
        eg: 'A bond ETF trading at ₹49 against an NAV of ₹50 is at a 2% discount.',
        trap: 'Wide premiums can appear just when investors most need to trade.' },
      { h: 'Total cost of holding',
        p: 'Total cost ≈ annual fee × years held + round-trip trading cost (commissions and bid-ask spread). For short holding periods, trading costs dominate; for long ones, the fee does.',
        eg: 'Fee 0.20% a year for 3 years plus a 0.30% round trip = 0.90%.',
        trap: 'A cheap-fee ETF with a wide spread can cost more for a short-term trader.' }
    ],
    case: {
      title: 'Choosing an equity ETF for Rohit',
      intro: '<p style="margin-top:0">An ETF’s iNAV is <strong>₹100</strong> and it trades at <strong>₹101.50</strong>. Last year it returned <strong>7.6%</strong> against the index’s <strong>8.0%</strong>. Its quarterly tracking differences were <strong>−0.3%, −0.5%, −0.2% and −0.6%</strong>. It charges <strong>0.20%</strong> a year and a round trip costs <strong>0.30%</strong>. Give answers to two decimals.</p>',
      steps: [
        { ask: 'Premium to iNAV?', unit: ' %', ans: 1.5, tol: 0.01, dp: 2, wrong: [{ v: 1.48, tol: 0.005, msg: 'Divide by iNAV (100), not the market price.' }], hint: '(101.50 − 100) / 100.', show: '1.50 / 100' },
        { ask: 'How far did the ETF lag the index last year (%)?', ans: 0.4, tol: 0.001, dp: 2, wrong: [{ v: 15.6, tol: 0.01, msg: 'Subtract the returns, don’t add them.' }], hint: '8.0 − 7.6.', show: '8.0 − 7.6' },
        { ask: 'Tracking error from the four quarterly differences (sample standard deviation, %)?', ans: 0.18, tol: 0.005, dp: 2, wrong: [{ v: 0.4, tol: 0.01, msg: 'That is the average difference. Tracking error is their standard deviation.' }, { v: 0.16, tol: 0.005, msg: 'That divides by n. Use n − 1 = 3 for a sample.' }], hint: 'Mean −0.4; squared deviations sum to 0.10; ÷ 3; square root.', show: '√(0.10 / 3)' },
        { ask: 'Rohit’s total cost if he holds for three years (%)?', ans: 0.9, tol: 0.001, dp: 2, wrong: [{ v: 0.5, tol: 0.001, msg: 'That is one year. Charge the fee for each of three years.' }, { v: 1.5, tol: 0.001, msg: 'The round-trip cost is paid once, not every year.' }], hint: '0.20 × 3 + 0.30.', show: '0.60 + 0.30' }
      ],
      done: 'Rohit would pay a 1.5% premium today, which APs usually trade away. Waiting or using a limit order near iNAV could save most of it.'
    },
    questions: [
      { stem: 'A bond ETF trades at ₹49 when its NAV is ₹50. It trades at a discount of:',
        options: [
          { text: '2%', correct: true },
          { text: '2.04%', tag: 'formula', why: 'Divide by NAV (50), not the price.' },
          { text: '1%', tag: 'input', why: 'The gap is ₹1 on ₹50, which is 2%.' }
        ],
        explain: '(49 − 50) / 50 = −2%.' },
      { stem: 'An ETF charges 0.15% a year; a round trip costs 0.20%. The total cost of holding it for five years is:',
        options: [
          { text: '0.95%', correct: true },
          { text: '1.75%', tag: 'formula', why: 'The trading cost is paid once, not each year.' },
          { text: '0.35%', tag: 'formula', why: 'Multiply the fee by five years.' }
        ],
        explain: '0.15 × 5 + 0.20 = 0.95%.' },
      { stem: 'Which keeps an ETF’s market price close to its NAV?',
        options: [
          { text: 'Creation and redemption by authorised participants', correct: true },
          { text: 'The fund manager buying units on the exchange', tag: 'misread', why: 'Managers don’t normally trade their own units.' },
          { text: 'Exchange rules that fix the price at NAV', tag: 'misread', why: 'ETF prices are set by trading.' }
        ],
        explain: 'APs arbitrage gaps between price and NAV.' },
      { stem: 'For an investor holding an ETF for only a few days, the largest cost is usually:',
        options: [
          { text: 'trading costs such as the bid-ask spread', correct: true },
          { text: 'the annual management fee', tag: 'misread', why: 'Only a sliver of the annual fee applies over a few days.' },
          { text: 'tracking error', tag: 'misread', why: 'That is a risk, not a direct cost.' }
        ],
        explain: 'Short holdings make the round-trip cost dominant.' }
    ],
    cards: [
      ['Authorised participants', 'Create and redeem units in kind, keeping price close to NAV.'],
      ['Tracking difference vs tracking error', 'Difference: ETF return − index return. Error: standard deviation of those differences.'],
      ['ETF premium or discount', '(Price − NAV) / NAV; wider for illiquid or foreign holdings.'],
      ['Total cost of holding an ETF', 'Annual fee × years + round-trip trading cost.'],
      ['Tax efficiency of ETFs', 'In-kind redemptions let funds pass out low-cost shares without selling.']
    ]
  });

  Rd({
    id: 'r2-port-04',
    walk: { intro: 'A share has a sensitivity of 1.2 to factor 1 (risk premium 4%) and 0.5 to factor 2 (premium 2%). The risk-free rate is 3%.',
      steps: ['Arbitrage pricing theory: expected return = risk-free + sum of (sensitivity × factor premium).', 'Factor 1: 1.2 × 4% = 4.8%. Factor 2: 0.5 × 2% = 1.0%.', 'Expected return = 3% + 4.8% + 1.0% = <b>8.8%</b>.', 'If the share is priced to return 10%, it looks cheap.'] },
    struggle: 'Three kinds of factor model and two different uses: explaining returns and managing risk.',
    flow: 'Returns respond to several common factors, not just the market. APT gives an expected return from factor premiums. Macro, fundamental and statistical models measure exposures, and managers use them to explain active returns, measure active risk and build portfolios.',
    ideas: [
      { h: 'Arbitrage pricing theory',
        p: 'E(R) = rf + β₁λ₁ + β₂λ₂ + … where β are factor sensitivities and λ factor risk premiums. If a portfolio’s price implies a different return, an arbitrage portfolio with no factor exposure and no cost can earn a riskless profit.',
        eg: 'Two portfolios with the same factor exposures must offer the same expected return, or traders buy one and sell the other.',
        trap: 'APT doesn’t say which factors to use; that comes from the model builder.' },
      { h: 'Macroeconomic factor models',
        p: 'Return = expected return + sensitivity × factor surprise + error. Only surprises matter: expected changes are already in the price.',
        eg: 'With expected return 8%, GDP surprise +1% (sensitivity 1.5) and inflation surprise +0.5% (sensitivity −0.8): 8 + 1.5 − 0.4 = 9.1%.',
        trap: 'Use the surprise (actual − expected), not the actual value.' },
      { h: 'Fundamental and statistical models',
        p: 'Fundamental models use company traits (size, value, momentum, industry) as standardised sensitivities, and estimate factor returns from cross-sections. Statistical models find factors from the data alone, which fit well but are hard to interpret.',
        eg: 'A value factor exposure of +1 means the share is one standard deviation more “value” than average.',
        trap: 'In fundamental models the sensitivities are the attributes, not regression betas.' },
      { h: 'Active return and active risk',
        p: 'Active return = factor return contributions (active sensitivity × factor return) + security selection. Active risk² = active factor risk² + active specific risk². The information ratio = active return ÷ active risk.',
        eg: 'Being 0.2 more exposed than the benchmark to a factor that returned 5% adds 1.0% of active return.',
        trap: 'Add the variances, not the risks: active risk = √(factor² + specific²).' }
    ],
    case: {
      title: 'Explaining Priya’s fund',
      intro: '<p style="margin-top:0">Risk-free rate <strong>3%</strong>. A share has sensitivities <strong>1.2</strong> to factor 1 (premium <strong>4%</strong>) and <strong>0.5</strong> to factor 2 (premium <strong>2%</strong>). Another share’s expected return is <strong>8%</strong>, with sensitivity <strong>1.5</strong> to GDP surprises and <strong>−0.8</strong> to inflation surprises; GDP surprised by <strong>+1%</strong>, inflation by <strong>+0.5%</strong>. Priya’s fund is <strong>0.2</strong> more exposed than its benchmark to a factor that returned <strong>5%</strong>; its active factor risk is <strong>3%</strong> and active specific risk <strong>4%</strong>.</p>',
      steps: [
        { ask: 'APT expected return of the first share?', unit: ' %', ans: 8.8, tol: 0.01, dp: 2, wrong: [{ v: 5.8, tol: 0.01, msg: 'Add the risk-free rate, 3%.' }], hint: '3 + 1.2 × 4 + 0.5 × 2.', show: '3 + 4.8 + 1.0' },
        { ask: 'Return of the second share given the surprises?', unit: ' %', ans: 9.1, tol: 0.01, dp: 2, wrong: [{ v: 9.9, tol: 0.01, msg: 'The inflation sensitivity is negative: subtract 0.8 × 0.5.' }], hint: '8 + 1.5 × 1 − 0.8 × 0.5.', show: '8 + 1.5 − 0.4' },
        { ask: 'Active return from Priya’s factor tilt?', unit: ' %', ans: 1, tol: 0.01, dp: 2, wrong: [{ v: 5, tol: 0.01, msg: 'Multiply by the active exposure, 0.2.' }], hint: 'Active sensitivity × factor return.', show: '0.2 × 5' },
        { ask: 'Priya’s total active risk?', unit: ' %', ans: 5, tol: 0.01, dp: 2, wrong: [{ v: 7, tol: 0.01, msg: 'Add the variances, then take the square root.' }], hint: '√(3² + 4²).', show: '√25' }
      ],
      done: 'Most of Priya’s active risk (16 of 25 units of variance) comes from stock picking, not factor tilts, which is what a stock-picker should show.'
    },
    questions: [
      { stem: 'A fund earns active return of 2% with active risk of 5%. Its information ratio is:',
        options: [
          { text: '0.4', correct: true },
          { text: '2.5', tag: 'formula', why: 'Divide active return by active risk, not the other way round.' },
          { text: '10', tag: 'formula', why: 'Divide, don’t multiply.' }
        ],
        explain: '2 / 5 = 0.4.' },
      { stem: 'Active factor risk is 3% and active specific risk 4%. The share of active variance from factors is:',
        options: [
          { text: '36%', correct: true },
          { text: '43%', tag: 'formula', why: 'That uses risks (3 / 7). Use variances: 9 / 25.' },
          { text: '60%', tag: 'formula', why: '3 / 5 compares risks; use variances.' }
        ],
        explain: '3² / (3² + 4²) = 9 / 25.' },
      { stem: 'APT gives a share an expected return of 8.8%, but its price implies 10%. An investor would most likely:',
        options: [
          { text: 'buy it, hedging its factor exposures', correct: true },
          { text: 'sell it short', tag: 'sign', why: 'A higher implied return means it is cheap.' },
          { text: 'ignore it; APT doesn’t apply', tag: 'misread', why: 'This is the arbitrage APT describes.' }
        ],
        explain: 'It offers more than its factor risks require.' },
      { stem: 'In a macroeconomic factor model, the factor values used are:',
        options: [
          { text: 'surprises: actual minus expected', correct: true },
          { text: 'the actual values of the factors', tag: 'formula', why: 'Expected changes are already in the price.' },
          { text: 'company attributes such as size', tag: 'misread', why: 'That is a fundamental model.' }
        ],
        explain: 'Only unexpected changes move returns away from expectations.' }
    ],
    cards: [
      ['APT', 'E(R) = rf + Σ βᵢλᵢ; mispricing allows a riskless arbitrage.'],
      ['Macro factor model', 'R = E(R) + Σ bᵢ × surprisesᵢ + ε.'],
      ['Fundamental factor model', 'Sensitivities are standardised company attributes; factor returns are estimated.'],
      ['Active risk', '√(active factor risk² + active specific risk²).'],
      ['Information ratio', 'Active return ÷ active risk.']
    ]
  });

  Rd({
    id: 'r2-port-05',
    walk: { intro: 'A ₹1,000 lakh portfolio has daily returns with mean 0.05% and standard deviation 1.2%. What is its 5% one-day VaR?',
      steps: ['At 5%, the normal distribution’s cut-off is 1.65 standard deviations.', 'VaR (%) = 1.65 × 1.2% − 0.05% = 1.93%.', 'VaR = 1.93% × ₹1,000 lakh = <b>₹19.3 lakh</b>.', 'Meaning: on 5% of days, losses should exceed ₹19.3 lakh.'],
      end: 'VaR is a minimum loss at the chosen probability, not the worst case.' },
    struggle: 'VaR comes in three flavours, and it says nothing about how bad the worst days are.',
    flow: 'VaR estimates the loss that will be exceeded only with a given probability. It can be calculated three ways; expected shortfall adds the average loss beyond VaR. Sensitivity measures and stress tests fill VaR’s gaps, and limits turn the numbers into risk control.',
    ideas: [
      { h: 'Three ways to calculate VaR',
        p: 'Parametric: assume a distribution (usually normal) and use mean and standard deviation. Historical simulation: revalue today’s portfolio with past returns and read off the cut-off. Monte Carlo: simulate many scenarios from chosen distributions.',
        eg: 'Parametric VaR is quick but underestimates risk when returns have fat tails.',
        trap: 'Historical VaR depends heavily on the period chosen.' },
      { h: 'Scaling and expected shortfall',
        p: 'With a zero mean and independent days, VaR scales with the square root of time: 10-day VaR = 1-day VaR × √10. Expected shortfall (conditional VaR) is the average loss on the days beyond VaR.',
        eg: 'If the five worst losses beyond VaR are 3.1%, 2.8%, 2.6%, 2.4% and 2.1%, expected shortfall is 2.6%.',
        trap: 'Square-root scaling assumes returns are independent; they often aren’t in a crisis.' },
      { h: 'Sensitivity measures',
        p: 'Bonds: duration and convexity (% change ≈ −duration × Δy + ½ × convexity × Δy²). Equities: beta. Options: delta, gamma and vega. These show how value changes for a given move.',
        eg: 'A bond with duration 6 and convexity 50 loses about 5.75% if yields rise by 1%.',
        trap: 'Sensitivities are linear approximations; they understate risk for big moves in options.' },
      { h: 'Stress tests and risk limits',
        p: 'Scenario analysis and stress tests (historical or hypothetical) show losses in extreme conditions VaR may miss. Firms set limits on VaR, positions, sensitivities and scenario losses.',
        eg: 'Replaying the 2008 crisis or a sudden 300 basis point rise shows losses beyond normal days.',
        trap: 'VaR limits alone encourage taking risks that sit just beyond the VaR cut-off.' }
    ],
    case: {
      title: 'Risk report for the treasury desk',
      intro: '<p style="margin-top:0">A <strong>₹1,000 lakh</strong> portfolio has daily mean return <strong>0.05%</strong> and standard deviation <strong>1.2%</strong>. Use <strong>1.65</strong> for the 5% cut-off. The five worst daily losses beyond VaR last year were <strong>3.1%, 2.8%, 2.6%, 2.4% and 2.1%</strong>. The desk also holds a bond with duration <strong>6</strong> and convexity <strong>50</strong>.</p>',
      steps: [
        { ask: '5% one-day VaR as a percentage?', unit: ' %', ans: 1.93, tol: 0.005, dp: 2, wrong: [{ v: 1.98, tol: 0.005, msg: 'Subtract the mean return of 0.05%.' }, { v: 2.03, tol: 0.005, msg: 'Subtract the mean, don’t add it.' }], hint: '1.65 × 1.2 − 0.05.', show: '1.98 − 0.05' },
        { ask: 'VaR in ₹ lakh?', ans: 19.3, tol: 0.05, dp: 1, wrong: [{ v: 193, tol: 0.5, msg: 'Check the decimal: 1.93% of 1,000 is 19.3.' }], hint: '1.93% × 1,000.', show: '0.0193 × 1,000' },
        { ask: 'Expected shortfall from the five worst losses (%)?', ans: 2.6, tol: 0.005, dp: 2, wrong: [{ v: 3.1, tol: 0.005, msg: 'That is the single worst day. Expected shortfall is their average.' }], hint: 'Average of the five losses.', show: '13.0 / 5' },
        { ask: 'Approximate fall in the bond’s price if yields rise 1% (%)?', ans: 5.75, tol: 0.005, dp: 2, wrong: [{ v: 6, tol: 0.005, msg: 'Add back the convexity effect: ½ × 50 × 0.01².' }, { v: 6.25, tol: 0.005, msg: 'Convexity reduces the loss; add it, don’t subtract.' }], hint: '−6 × 1% + ½ × 50 × (1%)².', show: '6 − 0.25' }
      ],
      done: 'VaR says losses exceed ₹19.3 lakh on 1 day in 20; expected shortfall says that on those days the average loss is about 2.6%, or ₹26 lakh.'
    },
    questions: [
      { stem: 'Daily standard deviation 1.2%, mean taken as zero, 5% cut-off 1.65. The 10-day VaR is closest to:',
        options: [
          { text: '6.26%', correct: true },
          { text: '19.80%', tag: 'formula', why: 'Scale by √10, not 10.' },
          { text: '1.98%', tag: 'misread', why: 'That is the one-day VaR.' }
        ],
        explain: '1.65 × 1.2% × √10 = 6.26%.' },
      { stem: 'A ₹500 lakh portfolio has daily standard deviation 2% (mean zero). With a 1% cut-off of 2.33, the one-day VaR is:',
        options: [
          { text: '₹23.3 lakh', correct: true },
          { text: '₹16.5 lakh', tag: 'input', why: 'That uses the 5% cut-off (1.65).' },
          { text: '₹10 lakh', tag: 'formula', why: 'That is one standard deviation. Multiply by 2.33.' }
        ],
        explain: '2.33 × 2% = 4.66% × 500 = 23.3.' },
      { stem: 'An option has a delta of 0.6. If the share rises by ₹10, the option’s value changes by about:',
        options: [
          { text: '₹6', correct: true },
          { text: '₹10', tag: 'formula', why: 'Multiply by delta.' },
          { text: '₹16.7', tag: 'formula', why: 'Multiply by delta, don’t divide.' }
        ],
        explain: '0.6 × 10 = 6.' },
      { stem: 'A key weakness of VaR is that it:',
        options: [
          { text: 'says nothing about the size of losses beyond the cut-off', correct: true },
          { text: 'can’t be expressed in money terms', tag: 'misread', why: 'VaR is often stated in money.' },
          { text: 'can only be calculated for bonds', tag: 'misread', why: 'It works for any portfolio.' }
        ],
        explain: 'Expected shortfall and stress tests fill this gap.' }
    ],
    cards: [
      ['Value at risk', 'The loss exceeded only with a given probability over a given period.'],
      ['Parametric, historical, Monte Carlo VaR', 'Assumed distribution; past returns; simulated scenarios.'],
      ['Scaling VaR', 'T-day VaR ≈ 1-day VaR × √T (zero mean, independent days).'],
      ['Expected shortfall', 'Average loss beyond VaR; also called conditional VaR.'],
      ['Bond price change', '≈ −duration × Δy + ½ × convexity × Δy².'],
      ['Stress tests', 'Historical or hypothetical extremes that VaR may miss.']
    ]
  });
})();
