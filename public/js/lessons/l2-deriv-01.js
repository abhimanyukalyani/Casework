/* Level II Derivatives, Learning Module 1: Pricing and Valuation of Forward Commitments.
   Original teaching text written for this site. */
LESSON('r2-deriv-01', {
  minutes: 115,
  why: 'Forwards, futures and swaps look like many different contracts, yet one idea prices all of them: if two routes lead to the same place without risk, they must cost the same. This chapter teaches that idea once, slowly, and then applies it to shares, interest rates, bonds, currencies and three kinds of swap. For each contract you learn two separate skills: setting the fair price on day one, and working out what the contract is worth later. The next chapter, on options, uses the same reasoning.',
  before: ['r1-deriv-05', 'r1-deriv-06', 'r1-deriv-07', 'r2-fi-01'],
  outcomes: [
    'Explain how equity forwards and futures are priced, and calculate and interpret their no-arbitrage value during their life',
    'Explain the carry arbitrage model, both when the underlying pays nothing and when it has cash flows such as dividends, coupons, foreign interest or storage costs',
    'Explain how forward rate agreements and interest rate futures are priced, and calculate and interpret their no-arbitrage value',
    'Explain how fixed-income forwards and bond futures are priced, including accrued interest, conversion factors and the cheapest-to-deliver bond, and calculate and interpret their no-arbitrage value',
    'Explain how interest rate swaps are priced from discount factors, and calculate and interpret their value on and between payment dates',
    'Explain how currency swaps are priced, with two notional amounts and two interest rates, and calculate and interpret their value',
    'Explain how equity swaps are priced, and calculate and interpret their value when the other leg is fixed, floating or another equity return'
  ],
  sections: [
    { id: 'price-and-value', h: 'Price and value: two questions, one set of rules', los: [0, 1], blocks: [
      { p: 'A **forward commitment** is a contract that obliges both sides to trade later on terms fixed today. Forwards, futures and swaps all belong here. An option is different, because its owner may walk away. In a forward, the side that will buy is **long** and the side that will sell is **short**.' },
      { p: 'This chapter asks two questions about every contract, and most lost marks come from mixing them up. **Pricing** means finding the fixed number to write into the contract at the start, so that neither side has to pay the other to sign. **Valuation** means finding what the signed contract is worth to one side at some later moment.' },
      { eg: 'You agree in January to buy a friend’s car in June for 9,000. The 9,000 is the price, and it never changes. In March similar cars are fetching 10,000 for June delivery. Your agreement is now worth something, because it lets you pay 1,000 less than everyone else. That worth is the value, and it moves every day.' },
      { table: { caption: 'Price and value are not the same thing', head: ['', 'Price', 'Value'], rows: [
        ['What it is', 'The fixed term in the contract', 'What the contract is worth to one side'],
        ['For a forward', 'The forward price `F₀`', '`V_t`, usually zero at the start'],
        ['For a swap', 'The fixed rate', '`V_t`, usually zero at the start'],
        ['Does it change?', 'No, once signed', 'Yes, whenever the market moves']
      ] } },
      { h3: 'The two rules of the arbitrageur' },
      { p: '**Arbitrage** is earning a profit with no money of your own and no risk. We price every contract by asking what terms would leave an arbitrageur with nothing to gain. The arbitrageur follows two rules. First, use none of your own money: whatever you buy is paid for by borrowing, and whatever you receive is lent out. Second, take no price risk: every future price you are exposed to must cancel.' },
      { p: 'If a set of trades keeps both rules and still leaves cash behind, the market price was wrong. Traders will repeat those trades until the gap closes. That is why the no-arbitrage price is the one we expect to see.' },
      { list: [
        '**The pieces can be traded.** The underlying, or something that behaves just like it, can be bought and sold at a known price.',
        '**No frictions.** There are no trading costs, taxes or bid-offer spreads.',
        '**Short selling is allowed** and the seller can use all the cash it brings in.',
        '**One known risk-free rate** applies to both borrowing and lending, for each maturity.',
        '**Nobody defaults.** Both sides do what they promised.'
      ] },
      { p: 'Real markets bend these assumptions a little. With trading costs, the single no-arbitrage price becomes a narrow band, and prices can sit anywhere inside it without offering free money.' },
      { h3: 'The dollar curve we use all chapter' },
      { p: 'We use one invented, default-free dollar curve throughout. For terms up to a year, money market rates are **simple** rates on a 360-day year, so 180 days at 3.20% earns `0.032 × 180 ÷ 360 = 0.016`. For whole years we use annually compounded spot rates. A **discount factor** is today’s price of 1 paid on a later date.' },
      { table: { caption: 'The running dollar curve on day 0', head: ['Term', 'Rate', 'Growth of 1', 'Discount factor'], rows: [
        ['90 days', '3.00%', '1.007500', '0.992556'],
        ['180 days', '3.20%', '1.016000', '0.984252'],
        ['270 days', '3.40%', '1.025500', '0.975134'],
        ['1 year', '3.60%', '1.036000', '0.965251'],
        ['2 years', '3.90%', '1.079521', '0.926337'],
        ['3 years', '4.10%', '1.128112', '0.886437']
      ] } },
      { p: 'Share and bond questions usually give a single annually compounded risk-free rate and apply it to every date. For those sections we use 3.60%, the 1-year rate on the curve. The interest rate and swap sections use the whole curve.' },
      { tip: 'In this chapter a rate written into a contract is rounded to four decimals of a per cent, and a discount factor to six decimals. Later steps use those rounded figures, so your calculator should reproduce each line to within the last digit.' },
      { key: 'Pricing sets the fixed term so that the contract starts at zero value; valuation measures what that fixed term is worth later. No-arbitrage reasoning does both.' }
    ] },

    { id: 'carry-no-cash-flows', h: 'The carry arbitrage model when the underlying pays nothing', los: [1, 0], blocks: [
      { p: 'Suppose you want to own a share in one year. You could sign a forward and pay then. Or you could borrow today, buy the share now, hold it, and repay the loan in a year. Both routes leave you with the same share on the same date. So the forward price must equal what the second route costs: the share price plus a year of interest.' },
      { p: 'The second route is called **carrying** the asset, so this is the **carry arbitrage model**. Harbour Rail trades at 80.00, pays no dividend this year, and the risk-free rate is 3.60%.' },
      { formula: 'F₀ = S₀ × (1 + r)^T', name: 'Forward price with no cash flows on the underlying', vars: [['F₀', 'forward price agreed today, paid at time T'], ['S₀', 'spot price today'], ['r', 'annually compounded risk-free rate'], ['T', 'years to delivery']], where: 'This is the future value of the spot price. With a continuously compounded rate `r_c` it becomes `F₀ = S₀ × e^(r_c × T)`.' },
      { worked: { title: 'Worked example: the fair 1-year forward on Harbour Rail', setup: 'Spot price 80.00, risk-free rate 3.60%, no dividends. Find the 1-year and the 3-month forward price.',
        steps: [
          '1 year: `80.00 × 1.036 = **82.88**`',
          '3 months is 0.25 of a year: `1.036^0.25 = 1.008881`',
          '`80.00 × 1.008881 = **80.7105**`'
        ],
        answer: 'The forward costs more than the share today only because it lets you keep your 80.00 for longer. The extra 2.88 is a year’s interest.' } },
      { h3: 'When the quoted forward is too high: cash-and-carry' },
      { p: 'A dealer will trade the 1-year forward at 84.00. That is above 82.88, so the forward is the expensive way to hold the share. Sell what is expensive (the forward) and buy what is cheap (the share, with borrowed money). Buying the asset with a loan and carrying it to delivery is a **cash-and-carry arbitrage**.' },
      { table: { caption: 'Cash-and-carry arbitrage: forward quoted at 84.00', head: ['Step', 'Cash today', 'Cash in 1 year'], rows: [
        ['Sell the forward at 84.00', '0', '`84.00 − S_T`'],
        ['Buy the share', '−80.00', '`+S_T`'],
        ['Borrow 80.00 at 3.60%', '+80.00', '−82.88'],
        ['**Net**', '**0**', '**+1.12**']
      ] } },
      { p: 'Read the last column. The unknown share price `S_T` appears once with a plus and once with a minus, so it cancels. Whether the share ends at 40 or 140, you deliver it, collect 84.00 and repay 82.88. No money of your own, no risk, and 1.12 a share left over.' },
      { h3: 'When the quoted forward is too low: reverse carry' },
      { p: 'Now suppose the dealer quotes 82.00. The forward is the cheap way to get the share, so buy the forward and sell the share short today. **Selling short** means borrowing the share, selling it, and buying it back later to return. This mirror image is a **reverse carry arbitrage** (or reverse cash-and-carry).' },
      { table: { caption: 'Reverse carry arbitrage: forward quoted at 82.00', head: ['Step', 'Cash today', 'Cash in 1 year'], rows: [
        ['Buy the forward at 82.00', '0', '`S_T − 82.00`'],
        ['Sell the share short', '+80.00', '`−S_T`'],
        ['Lend 80.00 at 3.60%', '−80.00', '+82.88'],
        ['**Net**', '**0**', '**+0.88**']
      ] } },
      { p: 'Only at 82.88 do both tables end in zero. That is the whole proof. Notice who trades which way: the first table pushes the forward down and the share up, the second does the reverse, so prices are squeezed back together.' },
      { h3: 'What the formula does not say' },
      { p: 'There is no forecast in it. If every analyst thinks Harbour Rail will be at 100 in a year, the forward price is still 82.88, because that opinion is already in the 80.00 spot price. The forward price depends on spot, interest and time. It is a statement about financing, not a prediction.' },
      { fig: { type: 'line', title: 'The forward price slides to spot as delivery approaches', x: 'Months since the start', y: 'Price if the share stays at 80.00', series: [{ name: 'Fair forward price', pts: [[0, 82.88], [3, 82.15], [6, 81.43], [9, 80.71], [12, 80]] }, { name: 'Spot price', dash: true, pts: [[0, 80], [3, 80], [6, 80], [9, 80], [12, 80]] }], yMin: 79, note: 'With less time left there is less interest to add. On the delivery date the two must be equal; this is called convergence.' } },
      { trap: 'Do not use the share’s expected return to grow the spot price. The arbitrage involves borrowing at the risk-free rate and nothing else, so the risk-free rate is the only rate in the formula.' },
      { key: 'With no cash flows on the way, the forward price is the spot price plus interest: `F₀ = S₀ × (1 + r)^T`. Too high, sell the forward and carry the asset; too low, buy the forward and short the asset.' }
    ] },

    { id: 'value-during-life', h: 'What a forward is worth before it matures', los: [0, 1], blocks: [
      { p: 'You go long the 1-year forward at 82.88. Three months later Harbour Rail trades at 86.00. You hold the right and the duty to pay 82.88 in nine months for something that others must now pay more for. How much is that worth today?' },
      { p: 'Find out by closing the position on paper. Today, sell a new forward for the same delivery date. On that date you buy at 82.88 under the old contract and sell at the new forward price under the new one. The share passes straight through you. What stays is a fixed difference, and because it arrives in nine months, you discount it.' },
      { formula: 'V_t = (F_t − F₀) ÷ (1 + r)^(T − t)', name: 'Value of a long forward during its life', vars: [['V_t', 'value to the long side at time t'], ['F₀', 'price in your contract'], ['F_t', 'price of a new forward today, same delivery date'], ['T − t', 'years left']], where: 'The short side has the opposite value, `−V_t`. This formula works for every forward in the chapter, whatever the underlying.' },
      { worked: { title: 'Worked example: Harbour Rail after three months', setup: 'Contract price 82.88, spot now 86.00, rate still 3.60%, 0.75 years left.',
        steps: [
          'New forward price for the same date: `86.00 × 1.036^0.75 = 86.00 × 1.026880 = 88.3117`',
          'Locked-in gain at delivery: `88.3117 − 82.88 = 5.4317`',
          'Discount for the 0.75 years left: `5.4317 ÷ 1.026880 = **5.2895**`'
        ],
        answer: 'The contract is worth 5.2895 a share to the long side and −5.2895 to the short side.' } },
      { p: 'When the underlying pays nothing, there is a shortcut. Growing 86.00 forward and then discounting it back just returns 86.00, so only the contract price needs discounting.' },
      { formula: 'V_t = S_t − F₀ ÷ (1 + r)^(T − t)', name: 'The shortcut when the underlying pays nothing', vars: [['S_t', 'spot price now']], where: 'In words: you will receive a share worth `S_t` today, and you will pay `F₀` later, which costs its present value today.' },
      { worked: { title: 'Worked example: the shortcut, and what if the share had fallen?', setup: 'Same contract, 0.75 years left.',
        steps: [
          'Present value of the contract price: `82.88 ÷ 1.026880 = 80.7105`',
          'Spot 86.00: `86.00 − 80.7105 = **5.2895**`, the same answer as before',
          'Spot 76.00 instead: `76.00 − 80.7105 = **−4.7105**`'
        ],
        answer: 'At 76.00 the long side is committed to overpaying, so the contract is a liability of 4.7105 to it and an asset of the same size to the short side.' } },
      { h3: 'Three moments worth remembering' },
      { list: [
        '**At the start** the new forward price is the contract price, so `V₀ = 0`.',
        '**On the way** the value depends on spot, the rate and the time left.',
        '**At delivery** there is nothing left to discount and the forward price equals spot, so `V_T = S_T − F₀`.'
      ] },
      { p: 'Interest rates matter too. If the rate had risen to 4.60% with spot at 86.00, the present value of the 82.88 you owe would be smaller, and the long value would rise to `86.00 − 82.88 ÷ 1.046^0.75 = 5.8689`. A long forward is like owning the asset with a fixed-rate loan attached, and a borrower who has locked in an old, lower rate is glad when rates go up.' },
      { trap: 'Two slips cost marks here. One is forgetting to discount, and answering 5.4317. The other is discounting over the original life of one year in place of the 0.75 years that remain.' },
      { tip: 'Before calculating, say who is happy. The new forward price is above the contract price, so the buyer is happy and the long value is positive. If your sign disagrees, look again.' },
      { key: 'To value a forward, price a fresh one for the same date, take the difference, and discount it over the time left: `V_t = (F_t − F₀) ÷ (1 + r)^(T − t)`.' }
    ] },

    { id: 'carry-with-cash-flows', h: 'Carry benefits and carry costs: the full model', los: [1], blocks: [
      { p: 'Most assets do something while you hold them. A share pays dividends, a bond pays coupons, a foreign currency earns interest. These are **carry benefits**: they go to whoever holds the asset, not to whoever holds the forward. A barrel of oil or a bar of metal costs money to store and insure. Those are **carry costs**.' },
      { p: 'Think again about the two routes. If you buy the asset today and carry it, a dividend on the way pays back part of your loan, so carrying is cheaper and the fair forward price is lower. Storage bills make carrying dearer, so the fair forward price is higher.' },
      { formula: 'F₀ = (S₀ − PV(benefits) + PV(costs)) × (1 + r)^T', name: 'The carry arbitrage model with cash flows', vars: [['PV(benefits)', 'value today of dividends, coupons or other income before delivery'], ['PV(costs)', 'value today of storage, insurance and similar costs']], where: 'The same thing said at delivery: `F₀ = FV(S₀) − FV(benefits) + FV(costs)`.' },
      { eg: 'You agree today to buy a rented flat in a year. Until then the current owner keeps the rent and pays the service charge. You would not pay the full grown-up price, because you are missing a year of rent. You would pay a little more on account of the service charge you were spared.' },
      { worked: { title: 'Worked example: one dividend and one storage bill', setup: 'Harbour Rail decides to pay a dividend of 1.50 in six months. Spot is still 80.00 and the rate 3.60%. Separately, a metal trades at 1,900 an ounce, and storing an ounce for a year costs 12, paid today. Find both 1-year forward prices.',
        steps: [
          'Present value of the dividend: `1.50 ÷ 1.036^0.5 = 1.50 ÷ 1.017841 = 1.4737`',
          'Share without that dividend: `80.00 − 1.4737 = 78.5263`',
          'Grow it for a year: `78.5263 × 1.036 = **81.3532**`',
          'Metal: `(1,900 + 12) × 1.036 = **1,980.83**`'
        ],
        answer: 'The dividend cuts the share’s forward price from 82.88 to 81.3532. The cut is 1.5268, which is the dividend plus six months of interest on it.' } },
      { h3: 'The arbitrage with a dividend in the middle' },
      { p: 'Say the forward is quoted at 82.50 when the fair price is 81.3532. The forward is dear, so sell it and carry the share. The neat trick is to split the loan: borrow the present value of the dividend for six months, and the rest for a year. The dividend then repays the first loan exactly, and nothing is left over in the middle.' },
      { table: { caption: 'Cash-and-carry with a dividend: forward quoted at 82.50', head: ['Step', 'Today', '6 months', '1 year'], rows: [
        ['Sell the forward', '0', '0', '`82.50 − S_T`'],
        ['Buy the share', '−80.0000', '+1.5000', '`+S_T`'],
        ['Borrow 1.4737 for 6 months', '+1.4737', '−1.5000', '0'],
        ['Borrow 78.5263 for 1 year', '+78.5263', '0', '−81.3532'],
        ['**Net**', '**0**', '**0**', '**+1.1468**']
      ] } },
      { p: 'If the quote were 80.50, everything reverses: buy the forward, short the share for 80.00, lend 1.4737 for six months and 78.5263 for a year. The six-month deposit pays out just what you need, because **a short seller must pay the dividend** to whoever lent the share. After a year you collect 81.3532, pay 80.50 for the share and keep 0.8532.' },
      { fig: { type: 'timeline', title: 'Who gets what when the share is carried for a year', from: 0, to: 12, unit: 'Month', flows: [[0, '−80.00', 'buy the share'], [6, '+1.50', 'dividend'], [12, '+S', 'share delivered']], note: 'The forward buyer sees only the last arrow, so the forward price leaves out the dividend.' } },
      { h3: 'Can the forward be below spot?' },
      { p: 'Yes. It happens whenever the benefits are worth more than the interest. A 5% yield with a 3% interest rate gives a forward below spot, and nobody is predicting a fall. The same model explains why a high-coupon bond, a high-dividend index and a high-interest currency can all have forward prices below today’s price.' },
      { h3: 'Valuation with cash flows' },
      { p: 'The value rule does not change. Price a new forward, take the difference, discount it. The new forward price must use only the benefits and costs still to come. In shortcut form, the asset today is worth `S_t` but you will miss the remaining income, so take that income off.' },
      { formula: 'V_t = S_t − PV_t(remaining benefits) + PV_t(remaining costs) − F₀ ÷ (1 + r)^(T − t)', name: 'Forward value with cash flows on the underlying' },
      { trap: 'Count only cash flows between now and delivery. A dividend paid after the delivery date belongs to the forward buyer, so it is already fairly included in the spot price and must not be subtracted.' },
      { key: 'Benefits lower the forward price and costs raise it: `F₀ = (S₀ − PV(benefits) + PV(costs)) × (1 + r)^T`.' }
    ] },

    { id: 'equity-discrete', h: 'Equity forwards with separate dividends', los: [0, 1], blocks: [
      { p: 'For a single share, dividends are lumps of cash on known dates, so treat them one at a time. There are two equal ways to do it. Either take their present values off the spot price and grow what is left, or grow the spot price in full and take off the future value of each dividend.' },
      { formula: 'F₀ = (S₀ − PV(D)) × (1 + r)^T; F₀ = S₀ × (1 + r)^T − FV(D)', name: 'Equity forward price with discrete dividends', vars: [['PV(D)', 'sum of the present values of dividends paid before delivery'], ['FV(D)', 'sum of the same dividends grown to the delivery date']] },
      { p: 'Tollgate Foods trades at 60.00 and pays 0.55 every quarter. The next three dividends come in 1, 4 and 7 months. We want a 9-month forward. The rate is 3.60%.' },
      { fig: { type: 'timeline', title: 'Tollgate Foods: three dividends fall before delivery', from: 0, to: 9, unit: 'Month', flows: [[1, '+0.55', 'dividend'], [4, '+0.55', 'dividend'], [7, '+0.55', 'dividend'], [9, '−59.9383', 'you pay']], note: 'All three dividends go to whoever holds the share, not to the forward buyer.' } },
      { worked: { title: 'Worked example: pricing by present values', setup: 'Spot 60.00, dividends of 0.55 in 1, 4 and 7 months, delivery in 9 months, rate 3.60%.',
        steps: [
          'Month 1: `0.55 ÷ 1.036^(1/12) = 0.55 ÷ 1.002952 = 0.5484`',
          'Month 4: `0.55 ÷ 1.036^(4/12) = 0.55 ÷ 1.011859 = 0.5436`',
          'Month 7: `0.55 ÷ 1.036^(7/12) = 0.55 ÷ 1.020845 = 0.5388`',
          'Sum: `PV(D) = 0.5484 + 0.5436 + 0.5388 = 1.6307`, adding the unrounded figures',
          'Take it off spot: `60.00 − 1.6307 = 58.3693`',
          'Grow for 9 months: `58.3693 × 1.026880 = **59.9383**`'
        ],
        answer: 'The fair 9-month forward price is 59.9383, a shade below spot, because three dividends are worth slightly more than nine months of interest.' } },
      { worked: { title: 'Worked example: the same price by future values', setup: 'Each dividend is reinvested from its own date to month 9, so for 8, 5 and 2 months.',
        steps: [
          'Spot grown for 9 months: `60.00 × 1.026880 = 61.6128`',
          'Month 1 dividend, 8 months of growth: `0.55 × 1.023858 = 0.5631`',
          'Month 4 dividend, 5 months of growth: `0.55 × 1.014845 = 0.5582`',
          'Month 7 dividend, 2 months of growth: `0.55 × 1.005912 = 0.5533`',
          '`FV(D) = 1.6745`, again adding unrounded figures',
          '`61.6128 − 1.6745 = **59.9383**`'
        ],
        answer: 'The routes agree. Use whichever matches the numbers the question hands you.' } },
      { h3: 'Three months later' },
      { p: 'An investor went long at 59.9383. Three months have passed, one dividend has been paid, and Tollgate now trades at 57.50. Dividends remain in 1 month and in 4 months. Six months are left.' },
      { worked: { title: 'Worked example: valuing the Tollgate forward', setup: 'Spot 57.50, dividends of 0.55 in 1 and 4 months, 6 months to delivery, rate still 3.60%.',
        steps: [
          'Present value of the dividends still to come: `0.5484 + 0.5436 = 1.0919`, from the unrounded figures',
          'New 6-month forward price: `(57.50 − 1.0919) × 1.017841 = 57.4144`',
          'Difference at delivery: `57.4144 − 59.9383 = −2.5239`',
          'Discount for 6 months: `−2.5239 ÷ 1.017841 = **−2.48**`'
        ],
        answer: 'The long side has lost 2.48 a share. On 10,000 shares the contract is a liability of about 24,800 to the buyer and an asset of the same size to the seller.' } },
      { p: 'The shortcut gives the same thing: `57.50 − 1.0919 − 59.9383 ÷ 1.017841 = −2.48`. Read it as the share, less the income you will miss, less the present value of what you have promised to pay.' },
      { trap: 'After the first dividend has been paid, drop it completely. The spot price has already fallen to reflect it. Subtracting it again counts the same cash twice.' },
      { key: 'Handle each dividend on its own date: `F₀ = (S₀ − PV(D)) × (1 + r)^T`. Later, use today’s spot and only the dividends still to come.' }
    ] },

    { id: 'equity-continuous', h: 'Equity index forwards and futures with a dividend yield', los: [0, 1], blocks: [
      { p: 'An index of 500 shares pays dividends on almost every trading day. Listing them one by one would be hopeless, so we treat them as a steady trickle: a **continuous dividend yield**, written `δ`. Because the trickle is continuous, interest is compounded continuously too.' },
      { formula: 'F₀ = S₀ × e^((r_c − δ) × T)', name: 'Index forward price with a continuous dividend yield', vars: [['r_c', 'continuously compounded risk-free rate'], ['δ', 'continuously compounded dividend yield'], ['T', 'years to delivery']], where: 'Turn an annual rate into a continuous one with `r_c = ln(1 + r)`.' },
      { p: 'The gap `r_c − δ` is the net cost of carry. You pay interest at `r_c` and earn dividends at `δ`. If the yield is higher than the rate, the exponent is negative and the forward sits below spot.' },
      { worked: { title: 'Worked example: a 6-month index forward', setup: 'An index stands at 4,200. The annually compounded rate is 3.60% and the continuous dividend yield is 1.80%.',
        steps: [
          'Convert the rate: `r_c = ln(1.036) = 0.035367`, or 3.5367%',
          'Net carry for half a year: `(0.035367 − 0.018) × 0.5 = 0.0086835`',
          '`e^0.0086835 = 1.008721`',
          '`F₀ = 4,200 × 1.008721 = **4,236.63**`'
        ],
        answer: 'Interest pushes the forward up, dividends pull it back, and the net is 36.63 index points over six months.' } },
      { trap: 'Read which kind of rate you are given. Putting the annual 3.60% straight into the exponent gives 4,237.97, and an answer choice is usually waiting there. Convert with `ln(1 + r)` first.' },
      { h3: 'Value during the life' },
      { p: 'The logic is the one you know, with exponentials doing the discounting. The dividend yield “discounts” the index because the forward holder misses the trickle, and the interest rate discounts the contract price.' },
      { formula: 'V_t = S_t × e^(−δ × (T − t)) − F₀ × e^(−r_c × (T − t))', name: 'Value of a long index forward', vars: [['T − t', 'years left to delivery']] },
      { worked: { title: 'Worked example: the index forward two months later', setup: 'The index has slipped to 4,120. Rates and the yield are unchanged, and 4 months (one third of a year) remain. The contract price is 4,236.63.',
        steps: [
          'Index less missed dividends: `4,120 × e^(−0.018 × 4/12) = 4,120 × 0.994018 = 4,095.35`',
          'Present value of the contract price: `4,236.63 × e^(−0.035367 × 4/12) = 4,236.63 × 0.988280 = 4,186.98`',
          '`V = 4,095.35 − 4,186.98 = **−91.62**` points, from unrounded figures',
          'Check by the other route: a new 4-month forward is 4,143.92, and `(4,143.92 − 4,236.63) × 0.988280 = −91.62`'
        ],
        answer: 'The long side is down 91.62 index points. With a multiplier of 50 dollars a point, that is about 4,581 dollars a contract.' } },
      { h3: 'What changes when it is a futures contract' },
      { p: 'A **futures contract** is a forward that trades on an exchange, with standard terms and a clearing house between the two sides. Both sides post **margin**, and every day gains and losses are paid in cash. This daily payment is called **marking to market**, or daily settlement.' },
      { p: 'Pricing is the same carry model. Valuation is simpler. After each day’s settlement the contract is, in effect, rewritten at the new price, so **its value returns to zero**. During the day, the value is just the move since the last settlement.' },
      { formula: 'V_t = (f_t − f_(t−1)) × Multiplier', name: 'Value of a long futures contract before the day’s settlement', vars: [['f_t', 'futures price now'], ['f_(t−1)', 'last settlement price'], ['Multiplier', 'money per point of the futures price']], where: 'There is no discounting, because the gain is paid today. After settlement `V_t = 0`.' },
      { worked: { title: 'Worked example: one day on an index future', setup: 'You are long one contract. Yesterday’s settlement price was 4,236.60, the price now is 4,243.40, and the multiplier is 50 dollars a point.',
        steps: [
          'Move since the last settlement: `4,243.40 − 4,236.60 = 6.80`',
          'Value before today’s settlement: `6.80 × 50 = **340**` dollars'
        ],
        answer: 'Tonight 340 dollars is paid into your margin account, and the contract starts tomorrow worth nothing again.' } },
      { p: 'Do futures and forward prices differ? In theory, slightly. If the underlying tends to rise when interest rates rise, the futures holder receives gains just when they can be invested at higher rates, so futures are a little more attractive and priced a little higher. If the two move in opposite ways, futures are priced a little lower. With constant rates there is no difference, and for exam pricing you treat them as equal unless told otherwise.' },
      { key: 'For an index use `F₀ = S₀ × e^((r_c − δ) × T)`. A future is priced the same way, but daily settlement resets its value to zero every evening.' }
    ] },

    { id: 'fra-mechanics', h: 'Forward rate agreements: what they are and how they settle', los: [2], blocks: [
      { p: 'A company knows it will borrow in three months, but not at what rate. A **forward rate agreement (FRA)** lets it fix the rate now. The FRA is a side bet on an interest rate, with no loan attached: on a set date, one party pays the other the gap between a fixed rate and the market rate, on an agreed notional amount.' },
      { def: ['Market reference rate (MRR)', 'The published short-term interest rate that a contract’s floating payment is tied to. Under the quoting rule used here it is a simple yearly rate on a 360-day year, so interest is principal × rate × days ÷ 360, added on at the end.'] },
      { list: [
        '**Pay-fixed side (long the FRA)**: pays the fixed rate, receives MRR, and gains when rates rise. A future borrower takes this side.',
        '**Receive-fixed side (short the FRA)**: receives the fixed rate, pays MRR, and gains when rates fall. A future lender or depositor takes this side.',
        '**The name counts months from today.** A `3×6` FRA expires in 3 months and covers a loan that ends in 6 months, so the loan lasts 3 months. A `6×12` FRA covers a 6-month loan starting in 6 months.'
      ] },
      { trap: 'In `3×6` the second number is when the loan ends, not how long it lasts. The loan here lasts 90 days, so `90 ÷ 360` goes into the payoff.' },
      { h3: 'Two dates: when the rate is set and when the cash moves' },
      { p: 'Interest on an ordinary loan is **advanced set, settled in arrears**: the rate is fixed at the start of the period and the interest is paid at the end. Most swaps work that way as well. An FRA is **advanced set, advanced settled**. MRR is read on the expiry date, and the payment is made on that same date, at the start of the loan period.' },
      { p: 'The interest saving would naturally arrive at the end of the loan period. Since the FRA pays it early, the amount is discounted back over that period, at the MRR just observed.' },
      { formula: 'Settlement = Notional × (MRR − FRA₀) × t_m ÷ (1 + MRR × t_m)', name: 'FRA settlement for the pay-fixed side', vars: [['MRR', 'reference rate observed on the expiry date'], ['FRA₀', 'fixed rate in the contract'], ['t_m', 'length of the loan period in years, days ÷ 360']], where: 'The receive-fixed side gets the same amount with the opposite sign.' },
      { fig: { type: 'timeline', title: 'The life of a 3×6 FRA', from: 0, to: 6, unit: 'Month', flows: [[0, 'sign', 'fix 3.3747%'], [3, 'settle', 'read MRR, pay now'], [6, 'loan ends', 'no FRA cash']], note: 'The rate is set and the cash is paid at month 3. The payment is discounted because the interest it stands for belongs to month 6.' } },
      { worked: { title: 'Worked example: Calder Instruments fixes its borrowing cost', setup: 'Calder will borrow 20,000,000 dollars for 90 days, starting in 90 days, at MRR. It pays fixed on a `3×6` FRA at 3.3747%. (The next section shows where that rate comes from.) On the expiry date 90-day MRR is 3.90%.',
        steps: [
          'Rate gap in Calder’s favour: `0.039 − 0.033747 = 0.005253`',
          'Interest saving at month 6: `20,000,000 × 0.005253 × 0.25 = 26,265`',
          'Discount factor denominator: `1 + 0.039 × 0.25 = 1.00975`',
          'Paid at month 3: `26,265 ÷ 1.00975 = **26,011.39**`'
        ],
        answer: 'Calder receives 26,011.39 dollars on the expiry date.' } },
      { worked: { title: 'Worked example: does the hedge really fix 3.3747%?', setup: 'Follow Calder to month 6. It borrows 20,000,000 at 3.90% and invests the FRA receipt at the same MRR.',
        steps: [
          'Interest on the loan: `20,000,000 × 0.039 × 0.25 = 195,000`',
          'FRA receipt with 90 days of interest: `26,011.39 × 1.00975 = 26,265`',
          'Net cost: `195,000 − 26,265 = 168,735`',
          'As a yearly rate: `168,735 ÷ 20,000,000 × 4 = **3.3747%**`'
        ],
        answer: 'Whatever MRR turns out to be, Calder pays 3.3747%. If rates fall, it pays on the FRA and borrows more cheaply, with the same total.' } },
      { p: 'Try it with MRR at 2.80%. The gap is `0.028 − 0.033747 = −0.005747`, the month 6 amount is −28,735, and the settlement is `−28,735 ÷ 1.007 = −28,535.25`. Calder pays. That is not a mistake in the hedge; it is the price of certainty.' },
      { tip: 'Three checks for every FRA settlement: multiply by days ÷ 360, discount once, and discount at the MRR just observed, never at the contract’s fixed rate.' },
      { key: 'An FRA pays the rate gap on a notional amount, on the expiry date, discounted at MRR: advanced set and advanced settled.' }
    ] },

    { id: 'fra-pricing', h: 'Pricing the FRA fixed rate', los: [2], blocks: [
      { p: 'The fair FRA rate is a forward rate, and it comes from the same two-routes argument. To lend from today to day 180 you can use one 180-day deposit. Or you can lend for 90 days and fix, today, the rate for the next 90 days. Both routes are free of risk and cover the same dates, so they must grow 1 dollar into the same amount.' },
      { fig: { type: 'sides', title: 'Two riskless routes to day 180', left: ['One long deposit', ['Lend 1 for 180 days at 3.20%', 'End with 1.016000']], right: ['Two short ones, joined by an FRA', ['Lend 1 for 90 days at 3.00%: 1.007500', 'Roll for 90 days at the FRA rate, 3.3747%', 'End with 1.016000']] } },
      { formula: 'FRA₀ = ((1 + L_T × t_T) ÷ (1 + L_h × t_h) − 1) ÷ t_m', name: 'The no-arbitrage FRA rate', vars: [['L_T', 'rate to the end of the loan period'], ['L_h', 'rate to the FRA expiry, the start of the loan'], ['t_T, t_h', 'those terms in years, days ÷ 360'], ['t_m', 'length of the loan period, `t_T − t_h`']], where: 'With discount factors: `FRA₀ = (DF_h ÷ DF_T − 1) ÷ t_m`.' },
      { worked: { title: 'Worked example: the `3×6` rate from the running curve', setup: '90-day rate 3.00%, 180-day rate 3.20%, 360-day year.',
        steps: [
          'Growth to day 180: `1 + 0.032 × 180 ÷ 360 = 1.0160`',
          'Growth to day 90: `1 + 0.030 × 90 ÷ 360 = 1.0075`',
          'Growth needed over the second 90 days: `1.0160 ÷ 1.0075 = 1.00843672`',
          'Take away 1 and make it yearly: `0.00843672 ÷ 0.25 = **3.3747%**`'
        ],
        answer: 'This is the rate Calder locked in. It is above both 3.00% and 3.20%, because it must pull the average up from 3.00% to 3.20%.' } },
      { worked: { title: 'Worked example: the `6×12` rate', setup: '180-day rate 3.20%, 360-day rate 3.60%. The loan period is 180 days.',
        steps: [
          '`1.0360 ÷ 1.0160 = 1.019685`',
          '`0.019685 ÷ 0.5 = **3.9370%**`'
        ],
        answer: 'Divide by 0.5 here, since the loan lasts half a year. Dividing by 0.25 out of habit doubles the answer.' } },
      { h3: 'The arbitrage that enforces it' },
      { p: 'A dealer offers to trade the `3×6` FRA at 3.60%, above the fair 3.3747%. The fixed rate is dear, so you want to receive it. Borrow for 180 days, lend for 90, and use the FRA to fix the rate on the second lending period. Start with 20,000,000 dollars.' },
      { table: { caption: 'Arbitrage when the FRA rate is quoted at 3.60%', head: ['Step', 'Today', 'Day 90', 'Day 180'], rows: [
        ['Borrow for 180 days at 3.20%', '+20,000,000', '0', '−20,320,000'],
        ['Lend for 90 days at 3.00%', '−20,000,000', '+20,150,000', '0'],
        ['Receive fixed on an FRA, notional 20,150,000; re-lend all cash at MRR', '0', '−20,150,000', '+20,331,350'],
        ['**Net**', '**0**', '**0**', '**+11,350**']
      ] } },
      { p: 'The third line deserves a second look. On day 90 you lend 20,150,000 at MRR, which you do not know today. The FRA pays you 3.60% less MRR on the same notional. If MRR is low, the FRA pays more; if it is high, you pay. The FRA settles in cash on day 90, and you lend or borrow that small amount at MRR as well. The two add to 3.60% in every case, so you end with `20,150,000 × (1 + 0.036 × 0.25) = 20,331,350`. After repaying 20,320,000 you keep 11,350.' },
      { p: 'If the FRA were quoted below 3.3747%, reverse each step: lend for 180 days, borrow for 90, and pay fixed on the FRA to cap the cost of rolling the borrowing.' },
      { tip: 'These are simple rates, so never raise them to a power. Multiply by days ÷ 360 to build the growth factor, divide the two factors, then divide by the length of the loan period.' },
      { key: 'The FRA rate is the forward rate implied by two deposits: long growth over short growth, less 1, divided by the loan period in years.' }
    ] },

    { id: 'fra-value', h: 'Valuing an FRA mid-life, and interest rate futures', los: [2], blocks: [
      { p: 'Once the FRA is signed, rates move and the fixed rate becomes good or bad. The method is the general one: find the rate on a new FRA for the same loan period, take the difference, apply it to the notional, and discount from the date the difference would be earned to today.' },
      { formula: 'V_g = Notional × (FRA_g − FRA₀) × t_m ÷ (1 + L_(T−g) × t_(T−g))', name: 'Value of a pay-fixed FRA after g days', vars: [['FRA_g', 'fair rate today on a new FRA for the same loan period'], ['L_(T−g)', 'today’s rate from now to the end of the loan period'], ['t_(T−g)', 'that term in years']], where: 'The receive-fixed side uses `FRA₀ − FRA_g`.' },
      { p: 'Thirty days after Calder signed its `3×6` FRA, the expiry is 60 days away and the loan period ends in 150 days. The market now quotes 3.30% for 60 days and 3.55% for 150 days.' },
      { fig: { type: 'timeline', title: 'Where day 30 sits in the 3×6 FRA', from: 0, to: 6, unit: 'Month', flows: [[0, 'sign', '3.3747%'], [1, 'value', 'day 30'], [3, 'expiry', '60 days away'], [6, 'loan ends', '150 days away']] } },
      { worked: { title: 'Worked example: what Calder’s FRA is worth on day 30', setup: 'Notional 20,000,000 dollars, contract rate 3.3747%, 60-day rate 3.30%, 150-day rate 3.55%.',
        steps: [
          'Growth to the end, 150 days: `1 + 0.0355 × 150 ÷ 360 = 1.01479167`',
          'Growth to expiry, 60 days: `1 + 0.033 × 60 ÷ 360 = 1.0055`',
          'New FRA rate: `(1.01479167 ÷ 1.0055 − 1) ÷ 0.25 = 3.6963%`',
          'Rate gap: `0.036963 − 0.033747 = 0.003216`',
          'Money at the end of the loan period: `20,000,000 × 0.003216 × 0.25 = 16,080`',
          'Discount for 150 days: `16,080 ÷ 1.01479167 = **15,845.62**`'
        ],
        answer: 'Calder could close the contract today for a gain of 15,845.62 dollars. Forward rates have risen, and Calder is paying an old, lower one.' } },
      { p: 'Why discount over 150 days when the FRA settles in 60? Because the 16,080 is an interest difference that belongs to the end of the loan period. The settlement in 60 days would itself be that figure discounted for 90 days. Going back 90 days and then 60 is the same as going back 150.' },
      { trap: 'Do not subtract today’s spot rate from the contract rate. The comparison must be forward rate against forward rate, for the same 90-day loan period. And use the days left now, not the original 90 and 180.' },
      { h3: 'Interest rate futures' },
      { p: 'The exchange-traded cousin of the FRA is the **short-term interest rate future**. Its price is quoted as 100 minus the yearly rate, so a rate of 3.3747% appears as a price of 96.6253. The unusual quote keeps a familiar habit: when rates rise, the price falls.' },
      { formula: 'f = 100 − 100 × Forward MRR; Value of one basis point = Notional × 0.0001 × t_m', name: 'Interest rate futures price and basis point value', vars: [['f', 'futures price'], ['Forward MRR', 'rate for the contract’s loan period, as a decimal']] },
      { p: 'Because the price runs opposite to the rate, **buying the future is like receiving fixed on an FRA**. A borrower who fears higher rates sells futures. For a contract with 1,000,000 of notional on a 90-day rate, each basis point is worth `1,000,000 × 0.0001 × 0.25 = 25` dollars.' },
      { worked: { title: 'Worked example: Calder uses futures instead', setup: 'Calder sells 20 contracts, each on 1,000,000 of notional, at 96.6253. At expiry MRR is 3.90%.',
        steps: [
          'Final futures price: `100 − 3.90 = 96.10`',
          'Fall in price: `96.6253 − 96.10 = 0.5253`, which is 52.53 basis points',
          'Gain per contract: `52.53 × 25 = 1,313.25`',
          'Gain on 20 contracts: `1,313.25 × 20 = **26,265**` dollars'
        ],
        answer: 'This is the FRA’s month 6 amount, before discounting. The future pays the full gap without discounting, and pays it day by day.' } },
      { p: 'That small difference matters to dealers. Someone short the future receives cash when rates rise, and can invest it at those higher rates; when rates fall, they fund their losses cheaply. This edge means futures rates tend to sit slightly above the matching forward rates, and the gap grows with maturity. It is called the **convexity bias**. For short maturities it is tiny.' },
      { key: 'Value an FRA with the new forward rate for the same loan period, discounted from the end of that period. Interest rate futures quote 100 minus the rate, so a buyer gains when rates fall.' }
    ] },

    { id: 'bond-forwards', h: 'Fixed-income forwards: coupons and accrued interest', los: [3, 1], blocks: [
      { p: 'A bond forward is a carry problem again, with coupons as the carry benefit. One extra wrinkle comes from how bonds are quoted. The screen shows a **clean price** (or quoted price), but a buyer pays the **full price**, which adds the interest earned since the last coupon.' },
      { formula: 'AI = (Days since last coupon ÷ Days in the coupon period) × Coupon payment', name: 'Accrued interest', where: 'Full price = clean price + accrued interest.' },
      { eg: 'You move into a rented room in the middle of the month, and the previous tenant had paid the whole month up front. You hand them half a month’s rent. Accrued interest is the same courtesy between bond buyers and sellers.' },
      { p: 'Arbitrage needs real cash, so the carry model must start from the full price. Take off the coupons that arrive before delivery, grow the result, and you have the full forward price. Take off the interest that will have accrued by delivery to get the price as it would be quoted.' },
      { formula: 'F₀ = (B₀ + AI₀ − PV(CI)) × (1 + r)^T; Quoted forward price = F₀ − AI_T', name: 'Bond forward price', vars: [['B₀', 'clean price of the bond today'], ['AI₀', 'accrued interest today'], ['PV(CI)', 'present value of coupons paid before delivery'], ['AI_T', 'accrued interest on the delivery date']], where: 'Equally, grow the full price and subtract the future value of the coupons, `F₀ = (B₀ + AI₀) × (1 + r)^T − FV(CI)`, which is the route used below.' },
      { p: 'Our bond is a 4% government bond with about seven years to run, paying 2.00 every 180 days (a 30/360 count). It is quoted at 98.70. The last coupon was 60 days ago, so the next is 120 days away. We price a forward for delivery in 150 days. The financing rate is 3.60%, compounded annually.' },
      { fig: { type: 'timeline', title: 'The 4% bond: one coupon falls before delivery', from: 0, to: 5, unit: 'Month', flows: [[0, '−99.3667', 'full price'], [4, '+2.00', 'coupon'], [5, 'deliver']], note: 'Months of 30 days: the coupon comes on day 120 and delivery on day 150, with 30 days of new interest accrued.' } },
      { worked: { title: 'Worked example: pricing the bond forward', setup: 'Clean price 98.70, coupon 2.00 every 180 days, 60 days accrued, next coupon on day 120, delivery on day 150, rate 3.60%.',
        steps: [
          'Accrued interest today: `60 ÷ 180 × 2.00 = 0.6667`',
          'Full price today: `98.70 + 0.6667 = 99.3667`',
          'Grow it for 150 days: `99.3667 × 1.036^(150/360) = 99.3667 × 1.014845 = 100.8418`',
          'The coupon is reinvested for the last 30 days: `2.00 × 1.036^(30/360) = 2.0059`',
          'Full forward price: `F₀ = 100.8418 − 2.0059 = **98.8359**`',
          'Accrued interest at delivery, 30 days after the coupon: `30 ÷ 180 × 2.00 = 0.3333`',
          'Quoted forward price: `98.8359 − 0.3333 = **98.5026**`'
        ],
        answer: 'The quoted forward price of 98.5026 is below the 98.70 spot quote, because the bond’s coupon income is worth slightly more than the cost of financing it.' } },
      { h3: 'Value during the life' },
      { worked: { title: 'Worked example: the bond forward 60 days later', setup: 'Yields have eased and the clean price is 99.60. The coupon is 60 days away and delivery 90 days away. The contract’s full forward price is 98.8359.',
        steps: [
          'Accrued interest now, 120 days: `120 ÷ 180 × 2.00 = 1.3333`',
          'Full price now: `99.60 + 1.3333 = 100.9333`',
          'Grow for 90 days: `100.9333 × 1.036^(90/360) = 100.9333 × 1.008881 = 101.8297`',
          'New full forward price: `101.8297 − 2.0059 = 99.8238`',
          'Difference: `99.8238 − 98.8359 = 0.9879`',
          'Discount for 90 days: `0.9879 ÷ 1.008881 = **0.9792**`'
        ],
        answer: 'The long side has gained 0.9792 per 100 of face value. On 10,000,000 of face value that is about 97,920 dollars.' } },
      { trap: 'Three things to keep apart: accrued interest today (add it), accrued interest at delivery (subtract it to get the quote), and coupons paid in between (subtract their future value). They use different day counts, so draw the timeline first.' },
      { key: 'Start from the full price, remove coupons paid before delivery, grow at the financing rate, then subtract accrued interest at delivery to reach the quoted forward price.' }
    ] },

    { id: 'bond-futures', h: 'Bond futures: conversion factors and the cheapest-to-deliver bond', los: [3], blocks: [
      { p: 'A forward names one bond. An exchange cannot do that, because someone might buy up the whole issue and squeeze everyone who must deliver it. So a government bond future names an imaginary **notional bond**, with a standard coupon, and lets the short side deliver any real bond from a list, usually within a range of maturities.' },
      { p: 'The bonds on the list are not worth the same. A 7% bond is worth more than a 4% bond, and it would be unfair if both fetched one price. The exchange therefore gives each bond a **conversion factor** that scales the futures price up or down.' },
      { def: ['Conversion factor (CF)', 'Roughly the price, per 1 of face value, that a bond would have if its yield equalled the notional coupon. A bond with a coupon above the notional coupon has a factor above 1; one with a lower coupon has a factor below 1. It is fixed for the life of the contract.'] },
      { worked: { title: 'Worked example: where a conversion factor comes from', setup: 'The notional coupon is 6%. Our 4% bond has seven years left, so 14 half-years. Price it at a 6% yield, 3% a half-year.',
        steps: [
          'Annuity factor for 14 periods at 3%: `(1 − 1.03^(−14)) ÷ 0.03 = 11.2961`',
          'Coupons: `2 × 11.2961 = 22.5921`, from the unrounded factor',
          'Face value: `100 ÷ 1.03^14 = 66.1118`',
          'Price per 100: `22.5921 + 66.1118 = 88.7039`, so the factor is `**0.8870**`'
        ],
        answer: 'You will not have to calculate factors in the exam, since they are given. The example shows what the number stands for.' } },
      { formula: 'Invoice amount = Q × CF + AI_T', name: 'What the short side receives on delivery', vars: [['Q', 'quoted futures price, per 100 of face value'], ['CF', 'conversion factor of the bond delivered'], ['AI_T', 'accrued interest on that bond at delivery']] },
      { h3: 'The cheapest to deliver' },
      { p: 'The short side chooses which bond to hand over, and picks the one that loses it least. It buys the bond in the market for its clean price plus accrued interest, and receives the invoice amount. Accrued interest is in both, so it cancels.' },
      { formula: 'Net cost of delivery = (B + AI) − (Q × CF + AI) = B − Q × CF', name: 'Finding the cheapest-to-deliver bond', vars: [['B', 'clean price of the bond in the market']], where: 'The bond with the lowest net cost is the **cheapest to deliver (CTD)**.' },
      { worked: { title: 'Worked example: choosing between three bonds', setup: 'A contract is in its delivery period and the futures price is 111.20. The table under this example gives the prices and factors.',
        steps: [
          '5% bond: `105.40 − 111.20 × 0.9312 = 105.40 − 103.5494 = 1.8506`',
          '4% bond: `98.70 − 111.20 × 0.8870 = 98.70 − 98.6344 = **0.0656**`',
          '7% bond: `121.75 − 111.20 × 1.0744 = 121.75 − 119.4733 = 2.2767`'
        ],
        answer: 'The 4% bond costs the short side least, so it is the cheapest to deliver. It has the lowest market price here, but that is not why: it wins on price compared with its factor.' } },
      { table: { caption: 'Three deliverable bonds with the futures price at 111.20', head: ['Bond', 'Clean price', 'Factor', '`Q × CF`', 'Net cost'], rows: [
        ['5%, 9 years', '105.40', '0.9312', '103.5494', '1.8506'],
        ['4%, 7 years', '98.70', '0.8870', '98.6344', '0.0656'],
        ['7%, 10 years', '121.75', '1.0744', '119.4733', '2.2767']
      ] } },
      { p: 'Why is there a cheapest bond at all, if the factors are meant to level the field? Because the factors would be exactly right only if every bond yielded 6%. When market yields are **below** the notional coupon, the factors flatter low-duration bonds, which tend to be the cheapest to deliver. When yields are **above** it, high-duration bonds tend to win. Yields here are a little over 4%, and the shortest bond won.' },
      { p: 'The market knows all this, so the futures price tracks the cheapest-to-deliver bond. If yields shift enough, another bond can take over, and the future’s sensitivity changes with it. The right to choose the bond, and often the delivery day, belongs to the short side. It has some value, so futures trade slightly below the price that ignores it.' },
      { tip: 'A quick ranking tool is clean price ÷ CF. The lowest ratio is the CTD when the net cost is about zero: 113.19 for the 5% bond, 111.27 for the 4% bond and 113.32 for the 7% bond.' },
      { trap: 'Do not pick the bond with the lowest price or the highest factor. Compare each price with what the exchange would pay for that bond, `Q × CF`.' },
      { key: 'The invoice is `Q × CF + AI_T`, the short side picks the bond with the lowest `B − Q × CF`, and the futures price follows that bond.' }
    ] },

    { id: 'bond-futures-pricing', h: 'The fair bond futures price and the arbitrage behind it', los: [3], blocks: [
      { p: 'To price the future, treat it as a forward on the cheapest-to-deliver bond, then undo the conversion factor. The short side delivers the bond at time T and receives `Q₀ × CF + AI_T`. For no free lunch, that must equal the full forward price of the bond.' },
      { formula: 'Q₀ = ((B₀ + AI₀ − PV(CI)) × (1 + r)^T − AI_T) ÷ CF', name: 'No-arbitrage quoted bond futures price', vars: [['Q₀', 'quoted futures price'], ['CF', 'conversion factor of the cheapest-to-deliver bond']], where: 'It is the quoted forward price of the CTD bond divided by its conversion factor. All bond prices are per 100 of face value.' },
      { worked: { title: 'Worked example: the fair futures price', setup: 'A futures contract delivers in 150 days. The 4% bond from the last two sections is the CTD, with a factor of 0.8870. Its full forward price is 98.8359 and its accrued interest at delivery will be 0.3333.',
        steps: [
          'Quoted forward price: `98.8359 − 0.3333 = 98.5026`',
          'Divide by the factor: `98.5026 ÷ 0.8870 = **111.0514**`'
        ],
        answer: 'The fair futures price is 111.0514. It is far above the bond’s own price only because it refers to an imaginary 6% bond.' } },
      { h3: 'Futures too dear: buy the bond, sell the future' },
      { p: 'Suppose the future trades at 111.60. Sell it, buy the CTD bond with borrowed money, collect the coupon, and deliver.' },
      { table: { caption: 'Cash-and-carry with the future at 111.60, per 100 of face value', head: ['Step', 'Today', 'At delivery (day 150)'], rows: [
        ['Buy the bond at its full price', '−99.3667', 'Bond is delivered'],
        ['Borrow the full price at 3.60%', '+99.3667', '−100.8418'],
        ['Coupon on day 120, invested for 30 days', '0', '+2.0059'],
        ['Sell the future and deliver: `111.60 × 0.8870 + 0.3333`', '0', '+99.3225'],
        ['**Net**', '**0**', '**+0.4866**']
      ] } },
      { p: 'The profit has a short formula: the gap in the futures price times the factor, `(111.60 − 111.0514) × 0.8870 = 0.4866`. This is the profit on the delivery date; divide by `1.036^(150/360)` for its value today, 0.4795.' },
      { h3: 'Futures too cheap: the reverse' },
      { p: 'At 110.50 the steps flip. Sell the bond short for 99.3667, lend the cash, and buy the future. The deposit grows to 100.8418, you owe the lender of the bond the coupon, worth 2.0059, and you pay `110.50 × 0.8870 + 0.3333 = 98.3468` to take delivery. What is left is `100.8418 − 2.0059 − 98.3468 = 0.4891`.' },
      { p: 'The reverse trade is less clean in practice. You need the 4% bond back to return it, yet the short side of the future decides which bond arrives. If another bond has become cheapest, that is the one you will be given. For the exam, assume the CTD does not change unless you are told.' },
      { tip: 'The **implied repo rate** is the financing rate at which the first table would show zero profit. Here you put in 99.3667 and get back `99.3225 + 2.0059 = 101.3284` after 150 days, which is 4.80% a year. Since you can borrow at 3.60%, the trade pays. An implied repo rate above your borrowing rate means the future is dear.' },
      { h3: 'Daily settlement and value' },
      { p: 'A bond future is marked to market like any other, so its value after each settlement is zero, and before settlement it is the price move times the contract size. On a contract for 100,000 of face value, a rise from 111.05 to 111.40 gives the long side `0.35 ÷ 100 × 100,000 = 350` dollars.' },
      { p: 'One practical note. The tables above treat the future as if all its gain came at delivery. Because one future moves by about `1 ÷ CF` for each 1 move in the CTD bond, traders who hold the bond sell CF futures for each contract’s worth of face value while they wait, 0.8870 here, and adjust at delivery. Exam questions leave this out.' },
      { trap: 'Two frequent slips: dividing by the factor before taking off accrued interest, and forgetting to turn the quoted price into the bond’s own terms (multiply by CF) when measuring the arbitrage profit.' },
      { key: 'Fair futures price = quoted forward price of the cheapest-to-deliver bond ÷ its conversion factor; the arbitrage profit per 100 is the mispricing times that factor.' }
    ] },

    { id: 'currency-forwards', h: 'Currency forwards as a carry trade in money', los: [1], blocks: [
      { p: 'A foreign currency is an asset with a carry benefit: hold euros and they earn euro interest. So the carry model gives the forward exchange rate straight away. Borrow dollars, buy euros, let them earn interest, and deliver them later. This is **covered interest rate parity**, which the exchange rates chapter in Economics teaches with dealer quotes and both arbitrages worked. Here we fit it into the carry model and prepare the numbers for currency swaps.' },
      { formula: 'F₀ = S₀ × (1 + r_p)^T ÷ (1 + r_b)^T', name: 'Currency forward price', vars: [['S₀', 'spot rate: units of price currency for 1 of base currency'], ['r_p', 'interest rate on the price currency'], ['r_b', 'interest rate on the base currency, the carry benefit']], where: 'With continuous rates: `F₀ = S₀ × e^((r_p − r_b) × T)`, the index formula with the foreign rate in place of the dividend yield.' },
      { p: 'We quote dollars per euro, so the euro is the asset (the base currency) and the dollar is the money we pay with (the price currency). Spot is 1.1000. Beside the running dollar curve we now need a euro curve.' },
      { table: { caption: 'The running euro curve on day 0 (annual compounding)', head: ['Term', 'Rate', 'Discount factor'], rows: [
        ['1 year', '2.50%', '0.975610'],
        ['2 years', '2.70%', '0.948111'],
        ['3 years', '2.80%', '0.920493']
      ] } },
      { worked: { title: 'Worked example: the 1-year forward euro', setup: 'Spot 1.1000 dollars per euro, 1-year dollar rate 3.60%, 1-year euro rate 2.50%.',
        steps: [
          'Growth ratio: `1.036 ÷ 1.025 = 1.010732`',
          '`1.1000 × 1.036 ÷ 1.025 = **1.111805**`'
        ],
        answer: 'The euro costs more forward because it pays less interest while you hold it. Whoever carries euros gives up 1.1 points of yield and is paid back in the exchange rate.' } },
      { h3: 'Value during the life' },
      { p: 'Brightwater Tools must pay a supplier 5,000,000 euros in a year, so it bought them forward at 1.111805. Six months later spot is 1.1320, and the annually compounded 6-month rates are 3.80% in dollars and 2.40% in euros.' },
      { formula: 'V_t = (F_t − F₀) × Notional ÷ (1 + r_p)^(T − t)', name: 'Value of a forward that is long the base currency', vars: [['Notional', 'amount of base currency'], ['r_p', 'price currency rate for the time left']], where: 'Equivalent shortcut per unit: `V_t = S_t ÷ (1 + r_b)^(T − t) − F₀ ÷ (1 + r_p)^(T − t)`. The answer is in the price currency.' },
      { worked: { title: 'Worked example: Brightwater’s euros after six months', setup: 'Long 5,000,000 euros at 1.111805. Spot 1.1320, dollar rate 3.80%, euro rate 2.40%, half a year left.',
        steps: [
          'New 6-month forward: `1.1320 × (1.038 ÷ 1.024)^0.5 = 1.1320 × 1.006813 = 1.139712`',
          'Gain per euro at delivery: `1.139712 − 1.111805 = 0.027907`',
          'On the notional: `0.027907 × 5,000,000 = 139,535` dollars',
          'Discount at the dollar rate: `139,535 ÷ 1.038^0.5 = 139,535 ÷ 1.018823 = **136,957**` dollars',
          'Check per euro with the shortcut: `1.1320 ÷ 1.011929 − 1.111805 ÷ 1.018823 = 1.118656 − 1.091264 = 0.027392`, and `0.027392 × 5,000,000 ≈ 136,960`'
        ],
        answer: 'The forward is worth about 136,957 dollars to Brightwater. To the bank that sold it the euros, the same contract is worth minus 136,957 dollars.' } },
      { trap: 'Put the price currency’s rate on top and discount the gain at that same rate. If the quote is dollars per euro, the gain is in dollars, so the dollar rate does both jobs.' },
      { key: 'A currency forward is the carry model with foreign interest as the benefit: `F₀ = S₀ × (1 + r_p)^T ÷ (1 + r_b)^T`.' }
    ] },

    { id: 'irs-pricing', h: 'Interest rate swaps: finding the fixed rate', los: [4], blocks: [
      { p: 'In a plain **interest rate swap**, one side pays a fixed rate and the other pays a floating rate, MRR, on the same notional amount and usually on the same dates. The notional never changes hands. On each date only the net difference is paid. Each floating payment is advanced set and settled in arrears: MRR is read at the start of a period and paid at its end.' },
      { p: 'The side that pays fixed gains when rates rise. The side that receives fixed gains when rates fall. To price the swap is to find the fixed rate, called the **swap rate**, that makes both legs worth the same on day one.' },
      { h3: 'See the swap as two bonds' },
      { p: 'Pretend both sides also swap the notional at the end. The two payments are equal, so they cancel and change nothing. But now each leg looks like a bond. Receiving fixed is like owning a fixed-rate bond and owing a floating-rate bond.' },
      { fig: { type: 'sides', title: 'The receive-fixed side of a 3-year swap, seen as two bonds', left: ['Own: a fixed-rate bond', ['Receive 4.0879% each year', 'Receive the notional at year 3']], right: ['Owe: a floating-rate bond', ['Pay MRR each year', 'Pay the notional at year 3', 'Worth par today and on every reset date']] } },
      { p: 'Why is the floating bond worth par (1 per 1 of notional) on a reset date? Its next coupon is set at today’s market rate and is discounted at that same rate. After one year at 3.60%, for example, `1.036 ÷ 1.036 = 1`. Roll that thought back from the final date and it holds at every reset.' },
      { p: 'So the fixed bond must be worth par as well. With a fixed rate `r₀` paid on each date, set its value equal to 1 and solve.' },
      { formula: '1 = r₀ × Σ_(i=1)^n (AP_i × DF_i) + DF_n', name: 'The swap must start with both legs worth par', vars: [['r₀', 'swap fixed rate, a yearly rate'], ['AP_i', 'length of period i in years (accrual period), for example 0.5'], ['DF_i', 'discount factor for payment date i'], ['n', 'number of payments']] },
      { formula: 'r₀ = (1 − DF_n) ÷ Σ_(i=1)^n (AP_i × DF_i)', name: 'Swap fixed rate', where: 'In words: 1 minus the last discount factor, over the sum of the discount factors, each weighted by its period length.' },
      { worked: { title: 'Worked example: the 3-year annual-pay dollar swap', setup: 'Use the running dollar curve: discount factors 0.965251, 0.926337 and 0.886437. Payments are yearly, so each `AP` is 1.',
        steps: [
          'Sum of the discount factors: `0.965251 + 0.926337 + 0.886437 = 2.778025`',
          'Numerator: `1 − 0.886437 = 0.113563`',
          '`r₀ = 0.113563 ÷ 2.778025 = **4.0879%**`',
          'Check: `0.040879 × 2.778025 + 0.886437 = 1.000000`'
        ],
        answer: 'Paying 4.0879% a year for three years is a fair exchange for paying MRR. It sits just below the 3-year spot rate of 4.10%, as a par rate should on a rising curve.' } },
      { worked: { title: 'Worked example: a 1-year swap with two payments', setup: 'Payments every 180 days, so `AP = 180 ÷ 360 = 0.5`. Discount factors: 0.984252 for 180 days, 0.965251 for a year.',
        steps: [
          'Weighted sum: `0.5 × 0.984252 + 0.5 × 0.965251 = 0.974751`',
          'Numerator: `1 − 0.965251 = 0.034749`',
          '`r₀ = 0.034749 ÷ 0.974751 = **3.5649%**` a year',
          'Each payment is half of that: `3.5649% × 0.5 = 1.7825%` of the notional'
        ],
        answer: 'Including the 0.5 in the sum gives a yearly rate directly. If you leave it out, you get 1.7825%, a half-year rate, and must double it.' } },
      { h3: 'See the swap as a row of forward rate agreements' },
      { p: 'There is a second picture. Each payment date swaps a fixed rate for a rate that will be set later, which is what an FRA does. The curve implies 1-year rates of 3.6000% now, 4.2009% in a year and 4.5012% in two years, for example `0.965251 ÷ 0.926337 − 1 = 4.2009%`. The swap rate of 4.0879% is their average, weighted by the discount factors.' },
      { table: { caption: 'One swap rate standing in for three forward rates', head: ['Year', 'Forward rate', 'Swap rate', 'Who gains on that payment'], rows: [
        ['1', '3.6000%', '4.0879%', 'Receive-fixed side'],
        ['2', '4.2009%', '4.0879%', 'Pay-fixed side'],
        ['3', '4.5012%', '4.0879%', 'Pay-fixed side']
      ] } },
      { p: 'So a swap is worth zero as a whole at the start, although its single payments are not. On a rising curve the pay-fixed side expects to pay out early and be paid back later, so it is that side which depends more on the other still being there at the end.' },
      { trap: 'Do not average the spot rates, and do not discount with a single rate. Compute one discount factor per payment date first. Then the whole question is one fraction.' },
      { key: 'Swap rate = `(1 − DF_n) ÷ Σ (AP_i × DF_i)`: the coupon that makes a fixed-rate bond worth par.' }
    ] },

    { id: 'irs-valuation', h: 'Valuing an interest rate swap on and between payment dates', los: [4], blocks: [
      { p: 'After the start, rates move and the two “bonds” stop being worth the same. The swap’s value is the difference between them. For the side that receives fixed it is the fixed bond minus the floating bond; for the side that pays fixed, the reverse.' },
      { formula: 'V = Notional × (Fixed leg − Floating leg)', name: 'Value of a receive-fixed swap, seen as two bonds', vars: [['Fixed leg', '`r₀ × Σ (AP_i × DF_i) + DF_n` with today’s discount factors, remaining payments only'], ['Floating leg', 'on a payment date just after payment: 1. Between dates: `(1 + MRR_set × AP) × DF₁`']], where: 'Both legs are per 1 of notional. For the pay-fixed side change the sign.' },
      { h3: 'On a payment date' },
      { p: 'Halden Port Authority agreed to **receive fixed** at 4.0879% on 50,000,000 dollars, in the 3-year annual swap we just priced. One year has gone by and the year 1 payment has just been made. Two payments are left. Rates have risen: the 1-year rate is now 4.40% and the 2-year spot rate 4.60%.' },
      { worked: { title: 'Worked example: Halden’s swap at the end of year 1', setup: 'Receive 4.0879% on 50,000,000 dollars, two yearly payments left, spot rates 4.40% and 4.60%.',
        steps: [
          'Discount factors: `1 ÷ 1.044 = 0.957854` and `1 ÷ 1.046² = 0.913980`',
          'Sum: `0.957854 + 0.913980 = 1.871834`',
          'Fixed leg: `0.040879 × 1.871834 + 0.913980 = 0.990499`',
          'Floating leg on a reset date: `1.000000`',
          'Value: `50,000,000 × (0.990499 − 1) = **−475,050**` dollars'
        ],
        answer: 'Halden is receiving an old, low rate while the market pays more, so the swap is a liability of about 475,000 dollars. The side that pays fixed has an asset of the same size.' } },
      { p: 'There is a faster way on payment dates. Price a new swap for the time left and compare the two fixed rates. If Halden entered an offsetting swap today, it would be left with the rate gap on every remaining date, and nothing else.' },
      { formula: 'V = Notional × (r₀ − r_t) × Σ_(i=1)^n (AP_i × DF_i)', name: 'Value of a receive-fixed swap on a payment date', vars: [['r₀', 'fixed rate in the contract'], ['r_t', 'fixed rate today on a new swap for the remaining life']], where: 'For the pay-fixed side use `r_t − r₀`.' },
      { worked: { title: 'Worked example: the same value from the rate gap', setup: 'Same swap and discount factors.',
        steps: [
          'New 2-year swap rate: `(1 − 0.913980) ÷ 1.871834 = 4.5955%`',
          'Gap for the receive-fixed side: `0.040879 − 0.045955 = −0.005076`',
          'Value: `50,000,000 × (−0.005076) × 1.871834 = **−475,071**` dollars'
        ],
        answer: 'The two answers differ by 21 dollars on a notional of 50,000,000, purely from rounding the rates. Answer choices on the exam are far enough apart for this not to matter.' } },
      { h3: 'Between payment dates' },
      { p: 'Now move on another three months, to month 15. The next payment is nine months away and the last is 21 months away. Something new has happened: the floating payment due at month 24 was already set, at the end of year 1, at 4.40%. So the floating leg is no longer exactly par. It is a known payment in nine months, after which it resets and is worth par again.' },
      { fig: { type: 'timeline', title: 'Halden’s receive-fixed swap seen from month 15, as two bonds', from: 1, to: 3, unit: 'Year', flows: [[1.25, 'value it', 'month 15'], [2, '+4.0879%', 'less 4.40%'], [3, '+4.0879%', 'less new MRR']], note: 'The floating rate for year 2 was set at 4.40% at the end of year 1. From month 15 it is 9 months to the end of year 2 and 21 months to the end of year 3.' } },
      { worked: { title: 'Worked example: Halden’s swap at month 15', setup: 'Annually compounded spot rates are now 4.30% for 9 months and 4.50% for 21 months. The floating rate for the current year was set at 4.40%.',
        steps: [
          '9-month factor: `1 ÷ 1.043^0.75 = 0.968917`',
          '21-month factor: `1 ÷ 1.045^1.75 = 0.925862`',
          'Fixed leg: `0.040879 × 0.968917 + 1.040879 × 0.925862 = 0.039608 + 0.963710`',
          'Fixed leg total: `1.003319`, before rounding the two parts',
          'Floating leg: the known coupon plus par in 9 months, `1.044 × 0.968917 = 1.011549`',
          'Value: `50,000,000 × (1.003319 − 1.011549) = **−411,500**` dollars'
        ],
        answer: 'Halden’s swap is still a liability, now of 411,500 dollars. It has shrunk a little because rates eased in the last three months.' } },
      { p: 'Why does the floating leg need only one discount factor? Because just after the next payment it is a floating bond on a reset date, worth par. Everything beyond that date is already contained in the 1. So the floating leg today is the next coupon plus 1, discounted once.' },
      { trap: 'Between payment dates the rate-gap shortcut fails, because the floating leg is not worth par. Use the two-bond method, with the floating coupon that was set at the **last** reset, not today’s rate.' },
      { tip: 'Sign check: receive fixed is like owning a bond, so its value falls when rates rise. Pay fixed is like having borrowed at a fixed rate, so its value rises.' },
      { key: 'Swap value to the receive-fixed side = fixed leg minus floating leg. On a payment date the floating leg is par; between dates it is `(1 + MRR_set × AP) × DF₁`.' }
    ] },

    { id: 'currency-swap-pricing', h: 'Currency swaps: two currencies, two notionals, two rates', los: [5], blocks: [
      { p: 'A **currency swap** exchanges interest in one currency for interest in another. It looks like an interest rate swap with one large difference: **the notional amounts are exchanged**, at the start and again at the end. They are in different currencies, so they cannot be netted.' },
      { p: 'The two notional amounts are set equal at the spot rate on day one. The same amounts are handed back at the end, whatever has happened to the exchange rate since. That fixed final exchange is what gives the swap most of its currency exposure.' },
      { eg: 'Two families in different countries swap homes for three years. Each pays rent in the other’s currency while living there, and at the end each gets its own home back. Nobody asks what the homes would now fetch.' },
      { p: 'Each leg may be fixed or floating, so there are four kinds: fixed for fixed, fixed for floating, floating for fixed, and floating for floating.' },
      { h3: 'Pricing: each leg must be worth its own notional' },
      { p: 'Seen as bonds, the swap is owning a bond in one currency and owing one in another. If the dollar bond is worth its dollar notional, the euro bond is worth its euro notional, and the two notionals are equal at spot, the swap starts at zero. We already know what makes a bond worth par: the swap rate on that currency’s own curve. So price each leg **separately**, with its own discount factors.' },
      { formula: 'r_a = (1 − DF_(n,a)) ÷ Σ_(i=1)^n (AP_i × DF_(i,a)); r_b = (1 − DF_(n,b)) ÷ Σ_(i=1)^n (AP_i × DF_(i,b))', name: 'The two fixed rates of a currency swap', vars: [['a, b', 'the two currencies'], ['DF_(i,a)', 'discount factor for date i on currency a’s curve']] },
      { formula: 'N_a = S₀ × N_b', name: 'The two notional amounts', vars: [['N_a, N_b', 'notional in currency a and in currency b'], ['S₀', 'spot rate, units of a per 1 of b, on day one']], where: 'The exchange rate enters here and nowhere else in the pricing.' },
      { worked: { title: 'Worked example: Ferncliff Robotics swaps dollars into euros', setup: 'Ferncliff can borrow cheaply in dollars but needs 40,000,000 euros for three years to build a plant. It issues dollar bonds and enters a 3-year currency swap with yearly payments. Spot is 1.1000 dollars per euro.',
        steps: [
          'Dollar notional: `40,000,000 × 1.1000 = **44,000,000**` dollars',
          'Dollar fixed rate, from the dollar curve, as before: `0.113563 ÷ 2.778025 = 4.0879%`',
          'Sum of the euro factors: `0.975610 + 0.948111 + 0.920493 = 2.844214`',
          'Euro fixed rate: `(1 − 0.920493) ÷ 2.844214 = **2.7954%**`',
          'Yearly dollar payment: `44,000,000 × 0.040879 = 1,798,676` dollars',
          'Yearly euro payment: `40,000,000 × 0.027954 = 1,118,160` euros'
        ],
        answer: 'Ferncliff receives 4.0879% in dollars, which services its bonds, and pays 2.7954% in euros. It has turned a dollar loan into a euro loan.' } },
      { table: { caption: 'Ferncliff’s swap cash flows', head: ['Date', 'Dollars', 'Euros'], rows: [
        ['Start', 'Pays 44,000,000', 'Receives 40,000,000'],
        ['Years 1 and 2', 'Receives 1,798,676', 'Pays 1,118,160'],
        ['Year 3', 'Receives 1,798,676 and 44,000,000', 'Pays 1,118,160 and 40,000,000']
      ] } },
      { p: 'Look at the directions. At the start Ferncliff hands over the dollars from its bond issue and takes the euros it needs. During the life it pays interest on the currency it received. At the end the principals go home.' },
      { p: 'The dollar rate is higher than the euro rate. Is Ferncliff winning? No. The dollar curve is higher, and the forward euro is dearer than the spot euro by exactly enough to make up for it. That is covered interest parity again. A currency swap can also be seen as a row of currency forwards, all struck at off-market rates whose values add to zero.' },
      { p: 'If one leg is floating, there is nothing to price on it. A floating leg paying that currency’s MRR is worth par by itself, so only the fixed leg needs a rate, and it is the same rate as before.' },
      { trap: 'Do not discount euro payments with dollar factors, and do not multiply a rate by the exchange rate. The spot rate sizes the notionals. It never enters the two fixed rates.' },
      { key: 'Price a currency swap one leg at a time: each fixed rate is the swap rate on that currency’s own curve, and the notionals are equal at the day-one spot rate.' }
    ] },

    { id: 'currency-swap-value', h: 'Valuing a currency swap', los: [5], blocks: [
      { p: 'Later on, three things may have changed: the first currency’s rates, the second currency’s rates and the exchange rate. The method takes them one at a time. Value each leg as a bond in its own currency, convert one of them at **today’s** spot rate, and subtract.' },
      { formula: 'V_a = N_a × (r_a × Σ (AP_i × DF_(i,a)) + DF_(n,a)) − S_t × N_b × (r_b × Σ (AP_i × DF_(i,b)) + DF_(n,b))', name: 'Value of a fixed-for-fixed currency swap: receive a, pay b', vars: [['V_a', 'value in currency a'], ['S_t', 'spot rate today, units of a per 1 of b'], ['N_a, N_b', 'the original notionals, which never change'], ['r_a, r_b', 'the fixed rates in the contract']], where: 'Use only the remaining payments and today’s discount factors.' },
      { p: 'One year into Ferncliff’s swap, just after the year 1 payments, the dollar curve is the one we used for Halden: 4.40% and 4.60%. Euro spot rates are 2.60% for one year and 2.75% for two. The euro has weakened to 1.0650 dollars.' },
      { worked: { title: 'Worked example: Ferncliff’s swap after one year', setup: 'Receive 4.0879% on 44,000,000 dollars, pay 2.7954% on 40,000,000 euros, two payments left, spot 1.0650.',
        steps: [
          'Dollar leg per 1 of notional, from the last section: `0.040879 × 1.871834 + 0.913980 = 0.990499`',
          'Dollar leg: `44,000,000 × 0.990499 = 43,581,956` dollars',
          'Euro factors: `1 ÷ 1.026 = 0.974659` and `1 ÷ 1.0275² = 0.947188`, sum `1.921847`',
          'Euro leg per 1 of notional: `0.027954 × 1.921847 + 0.947188 = 1.000911`',
          'Euro leg: `40,000,000 × 1.000911 = 40,036,440` euros',
          'In dollars at today’s spot: `40,036,440 × 1.0650 = 42,638,809` dollars',
          'Value: `43,581,956 − 42,638,809 = **943,147**` dollars'
        ],
        answer: 'The swap is an asset of about 943,000 dollars to Ferncliff. It owes euros, and euros have become cheaper.' } },
      { h3: 'What drove the gain?' },
      { p: 'Split it to see. Interest rates alone took the dollar leg below par, a loss of 418,044 dollars (`44,000,000 − 43,581,956`). The fall in the euro from 1.1000 to 1.0650 cut the cost of repaying 40,000,000 euros by `40,000,000 × 0.0350 = 1,400,000` dollars. The small rise of the euro leg above par cost about 38,809. Together: `−418,044 + 1,400,000 − 38,809 = 943,147`. The final exchange of principal makes the exchange rate the biggest driver by far.' },
      { fig: { type: 'bars', title: 'Where Ferncliff’s gain of 943,147 dollars came from', unit: '$', items: [['Euro fell to 1.0650', 1400000, 'on 40,000,000 euros of principal'], ['Dollar rates rose', -418044, 'the dollar leg it owns fell'], ['Euro leg above par', -38809, 'what it owes rose a little']] } },
      { h3: 'When a leg is floating, or you are between dates' },
      { p: 'A floating leg is handled as in an interest rate swap. Just after a payment it is worth its notional. Between payments it is worth the notional plus the coupon already set, discounted for the time to the next payment on that currency’s curve.' },
      { worked: { title: 'Worked example: if Ferncliff had paid floating euros', setup: 'Same swap at the end of year 1, but the euro leg pays euro MRR and has just been reset.',
        steps: [
          'Dollar leg as before: `43,581,956` dollars',
          'Euro floating leg on a reset date: par, 40,000,000 euros',
          'In dollars: `40,000,000 × 1.0650 = 42,600,000`',
          'Value: `43,581,956 − 42,600,000 = **981,956**` dollars'
        ],
        answer: 'The figure is a little higher than with fixed euros, because the euro leg is exactly par in place of slightly above it.' } },
      { trap: 'The classic slip is converting at the original spot rate. The original rate set the notionals; today’s rate values them. Also discount each leg on its own curve **before** you convert.' },
      { key: 'Value each leg as a bond in its own currency, convert one at today’s spot rate, and take what you receive minus what you pay.' }
    ] },

    { id: 'equity-swap-pricing', h: 'Equity swaps: how they work and how they are priced', los: [6], blocks: [
      { p: 'In an **equity swap**, at least one side pays the return on a share, a basket or an index. The other side pays a fixed rate, a floating rate or the return on something else. An investor can gain or shed exposure to a market without trading a single share.' },
      { list: [
        '**Receive equity, pay fixed**: like buying shares with a fixed-rate loan.',
        '**Receive equity, pay floating**: like buying shares with a floating-rate loan. This is the most common form.',
        '**Receive one equity return, pay another**: like selling one index to buy a different one.'
      ] },
      { p: 'Contracts differ in detail. The equity return may include dividends (total return) or leave them out (price return). The notional may stay constant or move with the equity value. We use a constant notional and total returns, as exam questions usually do.' },
      { p: 'The equity leg has two features that no other leg has. The payment is not known until the end of the period, because it depends on the return over that same period. And it can be **negative**. When the index falls, the side that receives equity must pay the loss, on top of the interest it already owes.' },
      { formula: 'Payment to the equity payer = Notional × (Fixed rate × AP − Equity return)', name: 'Net payment on an equity swap, for the side that pays equity and receives fixed', vars: [['Equity return', 'return on the share or index over the period, not made yearly'], ['AP', 'length of the period in years']] },
      { worked: { title: 'Worked example: Westmere Pension Fund cuts its equity exposure', setup: 'Westmere holds 30,000,000 dollars of shares it does not want to sell. It enters a 3-year annual swap: it pays the index return and receives the fixed rate of 4.0879% on 30,000,000 dollars. Find the first payment if the index returns 7%, and if it returns −4%.',
        steps: [
          'Fixed amount: `30,000,000 × 0.040879 = 1,226,370`',
          'Index up 7%: Westmere owes `30,000,000 × 0.07 = 2,100,000`',
          'Net: `1,226,370 − 2,100,000 = **−873,630**`, so Westmere pays 873,630',
          'Index down 4%: Westmere owes `30,000,000 × (−0.04) = −1,200,000`, which means it receives 1,200,000',
          'Net: `1,226,370 + 1,200,000 = **2,426,370**`, so Westmere receives 2,426,370'
        ],
        answer: 'Add the return on the shares it still owns and Westmere earns 4.0879% either way, provided its shares track the index. It has turned shares into a fixed-rate investment for three years.' } },
      { h3: 'What is the fair fixed rate?' },
      { p: 'You might expect it to depend on how the index is likely to do. It does not. The equity leg can be copied without risk. Take 1 dollar today and buy 1 dollar of the index. At the end of the period, pay out the return, which leaves exactly 1 dollar invested, and repeat. At the end you still have the 1 dollar. So the equity leg, together with the notional at the end, is worth exactly 1 today, whatever the index does.' },
      { p: 'It behaves like a floating-rate bond: worth par at the start and just after each payment. The fixed leg must therefore be worth par too, and we already have the rate that makes it so. **The fixed rate on an equity swap is the same as on an interest rate swap** with the same dates.' },
      { formula: 'r₀ = (1 − DF_n) ÷ Σ_(i=1)^n (AP_i × DF_i)', name: 'Fixed rate on an equity swap', where: 'Nothing about the index appears: no expected return, no volatility, no dividend yield.' },
      { fig: { type: 'flow', title: 'Copying the equity leg shows why it is worth par', steps: [['Start', 'Put 1 dollar into the index'], ['End of each period', 'Pay out the return; 1 dollar stays invested'], ['Final date', 'Pay the last return; 1 dollar is left']] } },
      { table: { caption: 'Pricing the three kinds of equity swap', head: ['Other leg', 'Worth at the start', 'What there is to price'], rows: [
        ['Fixed rate', 'Par at the swap rate', 'The fixed rate, 4.0879% on our curve'],
        ['Floating rate (MRR)', 'Par at a reset', 'Nothing: value is zero with MRR and no spread'],
        ['Another equity return', 'Par', 'Nothing: both legs are worth par']
      ] } },
      { trap: 'If a question gives you an expected index return or a dividend yield and asks for the swap’s fixed rate, ignore them. They are there to tempt you.' },
      { key: 'An equity leg can be copied by holding the index and paying out its return, so it starts at par. The fixed rate on an equity swap equals the ordinary swap rate.' }
    ] },

    { id: 'equity-swap-value', h: 'Valuing equity swaps, and the whole chapter on one page', los: [6, 0], blocks: [
      { p: 'Between payment dates the equity leg is worth its notional grown by the return since the last payment. No discounting is needed. If you hold 30,000,000 dollars of index bought at 2,500 and the index is now 2,560, you have 30,720,000 today. That is a present value already.' },
      { formula: 'Equity leg = (S_t ÷ S_(last reset)) × Notional', name: 'Value of the equity leg between payment dates', vars: [['S_t', 'index level now'], ['S_(last reset)', 'index level at the last payment date']], where: 'With a total return swap, use total return index levels. Just after a payment the ratio is 1 and the leg is worth its notional.' },
      { formula: 'V = Notional × (r₀ × Σ_(i=1)^n (AP_i × DF_i) + DF_n) − (S_t ÷ S_(last reset)) × Notional', name: 'Value of an equity swap: receive fixed, pay equity' },
      { p: 'Use the month 15 date from the interest rate swap section, so that every input is ready. At the last payment, at the end of year 1, the index stood at 2,500. Now it is 2,560. Per 1 of notional the remaining fixed leg is worth 1.003319, and a floating leg last set at 4.40% is worth 1.011549.' },
      { worked: { title: 'Worked example: receive fixed, pay equity', setup: 'This is Westmere’s swap: 30,000,000 dollars, receive 4.0879%, pay the index return.',
        steps: [
          'Fixed leg: `30,000,000 × 1.003319 = 30,099,570`',
          'Equity leg: `2,560 ÷ 2,500 × 30,000,000 = 1.024 × 30,000,000 = 30,720,000`',
          'Value: `30,099,570 − 30,720,000 = **−620,430**` dollars'
        ],
        answer: 'The swap has lost Westmere 620,430 dollars, mainly because the index has risen 2.4% since the last payment. The shares it owns have gained 720,000 over the same time if they tracked the index.' } },
      { worked: { title: 'Worked example: receive equity, pay floating', setup: 'A hedge fund receives the same index return and pays MRR on 30,000,000 dollars. MRR for this year was set at 4.40%.',
        steps: [
          'Equity leg: `30,720,000`',
          'Floating leg, the known coupon plus par, discounted 9 months: `30,000,000 × 1.044 × 0.968917 = 30,000,000 × 1.011549 = 30,346,470`',
          'Value: `30,720,000 − 30,346,470 = **373,530**` dollars'
        ],
        answer: 'The fund’s index gain is larger than the interest built up on the floating leg, so its position is an asset.' } },
      { worked: { title: 'Worked example: receive one index, pay another', setup: 'A manager receives the return on the first index and pays the return on a second one, on 30,000,000 dollars. The second index has gone from 1,800 at the last payment to 1,773.',
        steps: [
          'Leg received: `1.024 × 30,000,000 = 30,720,000`',
          'Leg paid: `1,773 ÷ 1,800 = 0.985`, so `0.985 × 30,000,000 = 29,550,000`',
          'Value: `30,720,000 − 29,550,000 = **1,170,000**` dollars'
        ],
        answer: 'This needs no interest rates at all. The value is the gap in returns, `2.4% − (−1.5%) = 3.9%`, times the notional.' } },
      { trap: 'Never discount the equity leg, and once a payment has been made, never use the index level from the day the swap began. Only the move since the last payment counts, because earlier returns have already been paid.' },
      { h3: 'One method for everything' },
      { p: 'Step back and the chapter is short. To **price**, ask what it costs to copy the contract. To **value**, ask what you would gain by closing it today: either compare with a new contract, or value the two legs and subtract.' },
      { table: { caption: 'Every contract in this chapter at a glance', head: ['Contract', 'What you price', 'Carry benefit or key input', 'How you value it later'], rows: [
        ['Equity forward', 'Forward price', 'Dividends', 'New price less contract price, discounted'],
        ['FRA', 'Fixed rate', 'Two deposit rates', 'New rate less contract rate, on the notional, discounted from the loan’s end'],
        ['Bond forward', 'Forward price', 'Coupons and accrued interest', 'New price less contract price, discounted'],
        ['Currency forward', 'Forward exchange rate', 'Foreign interest', 'New rate less contract rate, discounted at the price currency rate'],
        ['Any future', 'Futures price', 'As for the matching forward', 'Move since the last settlement, then zero'],
        ['Interest rate swap', 'Fixed rate', 'Discount factors', 'Fixed leg less floating leg'],
        ['Currency swap', 'Two fixed rates', 'Discount factors in each currency', 'One leg less the other, at today’s spot rate'],
        ['Equity swap', 'Fixed rate', 'Discount factors only', 'Fixed, floating or equity leg less the equity leg']
      ] } },
      { tip: 'In an item set, spend the first minute on four facts: which side you are on, which dates are left, which rates belong to today, and what was fixed in the past (contract rate, last floating reset, last index level). Most wrong answers mix up the last two.' },
      { key: 'The equity leg is worth notional × index now ÷ index at the last payment, with no discounting. Subtract the leg you pay from the leg you receive.' }
    ] }
  ],
  recap: [
    'Pricing finds the fixed term that makes the contract worth zero at the start; valuation finds what it is worth to one side later.',
    'Arbitrage keeps two rules, no money of your own and no price risk; the fair price is the one that leaves it nothing to earn.',
    'With no cash flows, the forward price is the spot price grown at the risk-free rate, and expected returns do not matter.',
    'Dividends, coupons and foreign interest lower the forward price; storage and insurance costs raise it.',
    'Any long forward is worth the new forward price less the contract price, discounted over the time left.',
    'Futures are priced like forwards, but daily settlement sets their value back to zero each evening.',
    'An FRA rate is the forward rate implied by two deposits, and the FRA settles at expiry, discounted at MRR.',
    'Bond forwards start from the full price; the quoted forward price is the full forward price less accrued interest at delivery.',
    'The short side of a bond future delivers the bond with the lowest clean price less futures price × conversion factor.',
    'The swap rate is 1 minus the last discount factor, divided by the accrual-weighted sum of the discount factors.',
    'On a reset date the floating leg is worth par; between dates it is the coupon already set plus par, discounted to the next payment.',
    'A currency swap has a fixed rate from each currency’s own curve, exchanges principal at the start and the end, and is valued at today’s spot rate.',
    'An equity swap has the same fixed rate as an interest rate swap, and its equity leg is worth notional × index now ÷ index at the last payment.'
  ],
  formulas: [
    ['Forward price, no cash flows', 'F₀ = S₀ × (1 + r)^T'],
    ['Value of a long forward', 'V_t = (F_t − F₀) ÷ (1 + r)^(T − t)'],
    ['Carry model with cash flows', 'F₀ = (S₀ − PV(benefits) + PV(costs)) × (1 + r)^T'],
    ['Equity forward, discrete dividends', 'F₀ = (S₀ − PV(D)) × (1 + r)^T'],
    ['Index forward, continuous yield', 'F₀ = S₀ × e^((r_c − δ) × T)'],
    ['Value of a long index forward', 'V_t = S_t × e^(−δ × (T − t)) − F₀ × e^(−r_c × (T − t))'],
    ['Continuous rate', 'r_c = ln(1 + r)'],
    ['Futures value before settlement', 'V_t = (f_t − f_(t−1)) × Multiplier'],
    ['FRA rate', 'FRA₀ = ((1 + L_T × t_T) ÷ (1 + L_h × t_h) − 1) ÷ t_m'],
    ['FRA settlement, pay fixed', 'Settlement = Notional × (MRR − FRA₀) × t_m ÷ (1 + MRR × t_m)'],
    ['FRA value, pay fixed', 'V_g = Notional × (FRA_g − FRA₀) × t_m ÷ (1 + L_(T−g) × t_(T−g))'],
    ['Interest rate futures price', 'f = 100 − 100 × Forward MRR'],
    ['Bond forward price (full)', 'F₀ = (B₀ + AI₀ − PV(CI)) × (1 + r)^T'],
    ['Quoted bond futures price', 'Q₀ = (F₀ − AI_T) ÷ CF'],
    ['Invoice amount', 'Invoice = Q × CF + AI_T'],
    ['Net cost of delivery', 'Cost = B − Q × CF'],
    ['Currency forward', 'F₀ = S₀ × (1 + r_p)^T ÷ (1 + r_b)^T'],
    ['Swap fixed rate (also equity and currency swaps)', 'r₀ = (1 − DF_n) ÷ Σ_(i=1)^n (AP_i × DF_i)'],
    ['Receive-fixed swap on a payment date', 'V = Notional × (r₀ − r_t) × Σ_(i=1)^n (AP_i × DF_i)'],
    ['Floating leg between dates', 'Floating leg = Notional × (1 + MRR_set × AP) × DF₁'],
    ['Currency swap notionals', 'N_a = S₀ × N_b'],
    ['Equity leg between dates', 'Equity leg = (S_t ÷ S_(last reset)) × Notional']
  ],
  glossary: [
    ['Forward commitment', 'A contract that obliges both sides to trade later on terms fixed now: a forward, a future or a swap.'],
    ['Forward price', 'The price written into a forward, set so that the contract is worth zero at the start.'],
    ['Forward value', 'What an existing forward is worth to one side at a given moment.'],
    ['Carry arbitrage model', 'Pricing a forward by the cost of buying the underlying with borrowed money and holding it to delivery.'],
    ['Cash-and-carry arbitrage', 'Selling an overpriced forward and buying the underlying with borrowed money.'],
    ['Reverse carry arbitrage', 'Buying an underpriced forward, selling the underlying short and lending the proceeds.'],
    ['Carry benefit', 'Income that goes to the holder of the underlying, such as dividends, coupons or foreign interest.'],
    ['Convergence', 'The forward or futures price meeting the spot price on the delivery date.'],
    ['Marking to market', 'Paying each day’s futures gain or loss in cash, which returns the contract’s value to zero.'],
    ['Market reference rate (MRR)', 'The short-term rate that floating payments are tied to.'],
    ['Forward rate agreement (FRA)', 'A contract that pays the gap between a market rate and a fixed rate for a future loan period.'],
    ['Advanced set, advanced settled', 'The rate is read and the payment made at the start of the loan period, as with an FRA.'],
    ['Accrued interest', 'The part of the next coupon already earned; it is added to the clean price to give the full price.'],
    ['Conversion factor', 'The number that scales a bond futures price to suit a particular deliverable bond.'],
    ['Cheapest to deliver (CTD)', 'The deliverable bond with the lowest net cost to the short side.'],
    ['Implied repo rate', 'The financing rate at which buying a bond and selling the future would break even.'],
    ['Swap rate', 'The fixed rate that gives a swap zero value at the start.'],
    ['Accrual period', 'The length of a payment period as a fraction of a year, such as `180 ÷ 360`.'],
    ['Reset date', 'The date on which the floating rate for the next period is read.'],
    ['Currency swap', 'An exchange of interest and principal in two currencies.'],
    ['Equity swap', 'A swap in which at least one side pays the return on a share or index.']
  ],
  checks: [
    ['1/(1+0.03*90/360)', '0.992556'], ['1/(1+0.032*180/360)', '0.984252'], ['1/(1+0.034*270/360)', '0.975134'], ['1/1.036', '0.965251'], ['1/1.039**2', '0.926337'], ['1/1.041**3', '0.886437'],
    ['1.039**2', '1.079521'], ['1.041**3', '1.128112'],
    ['80*1.036', '82.88'], ['80*1.036**0.25', '80.7105'], ['84-80*1.036', '1.12'], ['80*1.036-82', '0.88'],
    ['86*1.036**0.75', '88.3117'], ['(86*1.036**0.75-82.88)/1.036**0.75', '5.2895'], ['82.88/1.036**0.75', '80.7105'], ['76-82.88/1.036**0.75', '−4.7105'], ['86-82.88/1.046**0.75', '5.8689'], ['1.036**0.75', '1.026880'], ['86*1.036**0.75-82.88', '5.4317'],
    ['1.5/1.036**0.5', '1.4737'], ['80-1.5/1.036**0.5', '78.5263'], ['80*1.036-1.5*1.036**0.5', '81.3532'], ['1.5*1.036**0.5', '1.5268'], ['1912*1.036', '1,980.83'], ['82.5-(80*1.036-1.5*1.036**0.5)', '1.1468'], ['80*1.036-1.5*1.036**0.5-80.5', '0.8532'],
    ['0.55/1.036**(1/12)', '0.5484'], ['0.55/1.036**(4/12)', '0.5436'], ['0.55/1.036**(7/12)', '0.5388'], ['0.55/1.036**(1/12)+0.55/1.036**(4/12)+0.55/1.036**(7/12)', '1.6307'],
    ['60*1.036**0.75-0.55*(1.036**(8/12)+1.036**(5/12)+1.036**(2/12))', '59.9383'], ['60*1.036**0.75', '61.6128'], ['0.55*(1.036**(8/12)+1.036**(5/12)+1.036**(2/12))', '1.6745'], ['0.55*1.036**(8/12)', '0.5631'], ['0.55*1.036**(5/12)', '0.5582'], ['0.55*1.036**(2/12)', '0.5533'],
    ['0.55/1.036**(1/12)+0.55/1.036**(4/12)', '1.0919'], ['57.5*1.036**0.5-0.55*(1.036**(5/12)+1.036**(2/12))', '57.4144'], ['57.4144-59.9383', '−2.5239'], ['57.5-0.55/1.036**(1/12)-0.55/1.036**(4/12)-59.9383/1.036**0.5', '−2.48'],
    ['Math.log(1.036)', '0.035367'], ['Math.exp((Math.log(1.036)-0.018)*0.5)', '1.008721'], ['4200*Math.sqrt(1.036)*Math.exp(-0.009)', '4,236.63'], ['4200*Math.exp((0.036-0.018)*0.5)', '4,237.97'], ['4120*Math.exp(-0.006)', '4,095.35'], ['4236.63/1.036**(4/12)', '4,186.98'], ['4120*Math.exp(-0.006)-4200*Math.sqrt(1.036)*Math.exp(-0.009)/1.036**(1/3)', '−91.62'], ['4120*Math.exp(-0.006)*1.036**(1/3)', '4,143.92'], ['91.62*50', '4,581'], ['(4243.40-4236.60)*50', '340'],
    ['20e6*(0.039-0.033747)*0.25', '26,265'], ['20e6*(0.039-0.033747)*0.25/(1+0.039*0.25)', '26,011.39'], ['(20e6*0.039*0.25-26265)/20e6*400', '3.3747'], ['20e6*(0.028-0.033747)*0.25', '−28,735'], ['20e6*(0.028-0.033747)*0.25/1.007', '−28,535.25'],
    ['(1.016/1.0075-1)/0.25*100', '3.3747'], ['1.016/1.0075', '1.00843672'], ['(1.036/1.016-1)/0.5*100', '3.9370'], ['1.036/1.016', '1.019685'], ['20e6*1.0075*(1+0.036*0.25)', '20,331,350'], ['20e6*1.0075*1.009-20e6*1.016', '11,350'],
    ['1+0.0355*150/360', '1.01479167'], ['((1+0.0355*150/360)/(1+0.033*60/360)-1)/0.25*100', '3.6963'], ['20e6*(0.036963-0.033747)*0.25', '16,080'], ['20e6*(0.036963-0.033747)*0.25/(1+0.0355*150/360)', '15,845.62'],
    ['100-3.3747', '96.6253'], ['1e6*0.0001*0.25', '25'], ['(96.6253-96.1)*100', '52.53'], ['(96.6253-96.1)*100*25', '1,313.25'], ['(96.6253-96.1)*100*25*20', '26,265'],
    ['60/180*2', '0.6667'], ['(98.7+2/3)*1.036**(150/360)', '100.8418'], ['2*1.036**(30/360)', '2.0059'], ['(98.7+2/3-2/1.036**(120/360))*1.036**(150/360)', '98.8359'], ['(98.7+2/3-2/1.036**(120/360))*1.036**(150/360)-1/3', '98.5026'], ['99.6+120/180*2', '100.9333'], ['(99.6+4/3)*1.036**0.25', '101.8297'], ['(99.6+4/3)*1.036**0.25-2*1.036**(30/360)', '99.8238'], ['99.6+4/3-2/1.036**(60/360)-98.8359/1.036**0.25', '0.9792'],
    ['(1-1.03**-14)/0.03', '11.2961'], ['2*(1-1.03**-14)/0.03', '22.5921'], ['100/1.03**14', '66.1118'], ['1+(0.02-0.03)*(1-1.03**-14)/0.03', '0.8870'], ['105.40-111.20*0.9312', '1.8506'], ['98.70-111.20*0.8870', '0.0656'], ['121.75-111.20*1.0744', '2.2767'], ['105.4/0.9312', '113.19'], ['98.7/0.887', '111.27'], ['121.75/1.0744', '113.32'],
    ['98.5026/0.8870', '111.0514'], ['111.60*0.8870+1/3', '99.3225'], ['111.60*0.8870+1/3-98.8359', '0.4866'], ['0.4866/1.036**(150/360)', '0.4795'], ['110.5*0.887+1/3', '98.3468'], ['98.8359-(110.5*0.887+1/3)', '0.4891'], ['((99.3225+2.0059)/(98.7+2/3))**(360/150)*100-100', '4.80'],
    ['1/1.025', '0.975610'], ['1/1.027**2', '0.948111'], ['1/1.028**3', '0.920493'], ['1.1*1.036/1.025', '1.111805'], ['1.036/1.025', '1.010732'], ['1.132*Math.sqrt(1.038/1.024)', '1.139712'], ['(1.139712-1.111805)*5e6/Math.sqrt(1.038)', '136,957'], ['1.118656-1.091264', '0.027392'], ['1.132/Math.sqrt(1.024)', '1.118656'], ['1.111805/Math.sqrt(1.038)', '1.091264'], ['(1.139712-1.111805)*5e6', '139,535'], ['0.027392*5e6', '136,960'],
    ['1/1.036+1/1.039**2+1/1.041**3', '2.778025'], ['(1-1/1.041**3)/(1/1.036+1/1.039**2+1/1.041**3)*100', '4.0879'], ['(1-1/1.036)/(0.5/1.016+0.5/1.036)*100', '3.5649'], ['0.5/1.016+0.5/1.036', '0.974751'], ['3.5649/2', '1.7825'], ['(1.039**2/1.036-1)*100', '4.2009'], ['(1.041**3/1.039**2-1)*100', '4.5012'],
    ['1/1.044', '0.957854'], ['1/1.046**2', '0.913980'], ['1/1.044+1/1.046**2', '1.871834'], ['0.040879*(1/1.044+1/1.046**2)+1/1.046**2', '0.990499'], ['50e6*(0.990499-1)', '−475,050'], ['(1-1/1.046**2)/(1/1.044+1/1.046**2)*100', '4.5955'], ['50e6*(0.040879-0.045955)*1.871834', '−475,071'],
    ['1/1.043**0.75', '0.968917'], ['1/1.045**1.75', '0.925862'], ['0.040879/1.043**0.75', '0.039608'], ['0.040879/1.043**0.75+1.040879/1.045**1.75', '1.003319'], ['1.044*0.968917', '1.011549'], ['50e6*(1.003319-1.011549)', '−411,500'],
    ['1/1.025+1/1.027**2+1/1.028**3', '2.844214'], ['(1-1/1.028**3)/(1/1.025+1/1.027**2+1/1.028**3)*100', '2.7954'], ['40e6*1.1', '44,000,000'], ['44e6*0.040879', '1,798,676'], ['40e6*0.027954', '1,118,160'],
    ['44e6*0.990499', '43,581,956'], ['1/1.026', '0.974659'], ['1/1.0275**2', '0.947188'], ['1/1.026+1/1.0275**2', '1.921847'], ['0.027954*1.921847+0.947188', '1.000911'], ['40e6*1.000911', '40,036,440'], ['40036440*1.065', '42,638,809'], ['44e6*0.990499-40e6*1.000911*1.065', '943,147'], ['44e6-44e6*0.990499', '418,044'], ['40e6*(1.1-1.065)', '1,400,000'], ['36440*1.065', '38,809'], ['44e6*0.990499-40e6*1.065', '981,956'],
    ['30e6*0.040879', '1,226,370'], ['30e6*(0.040879-0.07)', '−873,630'], ['30e6*(0.040879+0.04)', '2,426,370'],
    ['30e6*2560/2500', '30,720,000'], ['30e6*1.003319', '30,099,570'], ['30e6*(1.003319-2560/2500)', '−620,430'], ['30e6*1.011549', '30,346,470'], ['30e6*(2560/2500-1.011549)', '373,530'], ['30e6*1773/1800', '29,550,000'], ['30e6*(2560/2500-1773/1800)', '1,170,000']
  ]
});
