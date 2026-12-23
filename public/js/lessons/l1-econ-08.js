/* Level I Economics, Learning Module 8: Exchange Rate Calculations.
   Original teaching text written for this site. */
LESSON('r1-econ-08', {
  minutes: 80,
  why: 'Any business or investor that touches a second currency has to do three sums again and again: work out a rate that nobody has quoted, turn a dealer’s forward quote into a rate that can be used, and judge whether that forward is fair given interest rates. This chapter teaches all three, one line at a time. The two-routes argument in the middle of it comes back throughout derivatives and fixed income, so time spent on it here is paid back later.',
  before: ['r1-econ-07', 'r1-quant-04'],
  outcomes: [
    'Calculate a cross rate from two quotes that share a currency, including when a quote has to be inverted, and explain what the answer means',
    'Explain the arbitrage relationship that ties the spot rate, the forward rate and the two interest rates together, and use it to find any one of them',
    'Calculate an outright forward rate from a quote given in points or as a percentage of spot',
    'Calculate and interpret a forward premium or discount'
  ],
  sections: [
    { id: 'reading-quotes', h: 'A quick recap: what a quote says and how to turn it over', los: [0], blocks: [
      { p: 'An exchange rate is the price of one money in terms of another. The previous chapter covered how the market works and how to measure a rise or fall in a currency. Here we need only one thing from it, but we need it to be automatic: knowing which currency is being priced.' },
      { def: ['Price currency and base currency', 'In the quote A/B, B is the **base currency**: the thing being priced, always one unit of it. A is the **price currency**: the money the price is stated in. USD/EUR = 1.0800 says that 1 euro costs 1.0800 US dollars.'] },
      { p: 'Read the slash as the word "per". USD/EUR is dollars per euro. If the number goes up, one euro costs more dollars, so the base currency (the euro) has strengthened. This A/B form, price currency first, is the one the CFA curriculum uses.' },
      { eg: 'A café prices coffee at 3 dollars per cup. The cup is the base, dollars are the price. USD/EUR = 1.0800 is the same kind of sentence: 1.0800 dollars per euro. The euro is the cup of coffee.' },
      { h3: 'Turning a quote over' },
      { p: 'If one euro costs 1.0800 dollars, then one dollar costs `1 ÷ 1.0800` euros. Swapping the two currencies means taking one over the number. This is called **inverting** the quote, and it changes nothing about the market. It is the same fact said the other way round.' },
      { formula: 'S_(B/A) = 1 ÷ S_(A/B)', name: 'Inverting a quote', vars: [['S_(A/B)', 'spot rate, units of A per 1 unit of B'], ['S_(B/A)', 'the same rate stated as units of B per 1 unit of A']], where: 'The **spot rate** S is the rate for a deal done now, which in practice usually settles within two business days.' },
      { worked: { title: 'Worked example: inverting two quotes', setup: 'USD/EUR is 1.0800 and JPY/USD is 150.00. State each the other way round.',
        steps: [
          'EUR/USD: `1 ÷ 1.0800 = **0.925926**` euros per dollar',
          'USD/JPY: `1 ÷ 150.00 = **0.006667**` dollars per yen',
          'Check either answer by multiplying it by the original. `1.0800 × 0.925926 = 1.0000`, as it should be'
        ],
        answer: 'One dollar buys about 93 euro cents, and one yen buys well under one US cent.' } },
      { tip: 'On the BA II Plus, type the quote and press the reciprocal key, marked 1/x. For JPY/USD that is 150, then 1/x, which shows 0.006667. Leave the full number on the screen for the next step and do not retype a rounded one.' },
      { trap: 'Newspapers and dealing screens often write the same pair as "EUR/USD 1.08" or "EURUSD 1.08", with the base first. In exam questions follow the A/B form, and read the words given with the number ("dollars per euro") whenever there are any.' },
      { h3: 'The example used all chapter' },
      { p: 'We follow Kestrel Outfitters, an invented company in Dublin that makes camping gear. It buys fabric from Japan in yen and sells in the United States for dollars and in Britain for pounds, but it keeps its books in euros. All rates below are invented. They are single mid-market rates, so there is no gap between a buying and a selling price.' },
      { table: { caption: 'The rates used in this chapter', head: ['Quote', 'Spot rate', 'Read as'], rows: [
        ['USD/EUR', '1.0800', 'dollars per euro'],
        ['USD/GBP', '1.2600', 'dollars per pound'],
        ['JPY/USD', '150.00', 'yen per dollar'],
        ['CHF/USD', '0.9000', 'Swiss francs per dollar'],
        ['INR/USD', '84.00', 'Indian rupees per dollar']
      ] } },
      { key: 'A/B means units of A per one unit of B; to swap the two currencies, take one over the number.' }
    ] },

    { id: 'cross-rates', h: 'Cross rates when the shared currency cancels', los: [0], blocks: [
      { p: 'There are far more pairs of currencies than there are quotes on a typical screen. Most currencies are quoted against the US dollar. If Kestrel wants to know how many yen a euro buys, it may find only dollars per euro and yen per dollar. That is enough, because the two can be joined through the dollar.' },
      { def: ['Cross rate', 'An exchange rate between two currencies worked out from the rate of each against a third currency that they share. JPY/EUR found from USD/EUR and JPY/USD is a cross rate.'] },
      { eg: 'A mango costs 3 apples and an apple costs 2 bananas. So a mango costs `3 × 2 = 6` bananas. Nobody quoted a price of mangoes in bananas, but the apple links them. In currency cross rates the dollar usually plays the apple.' },
      { p: 'Treat the currency codes as if they were the top and bottom of a fraction. When you multiply two fractions, anything that appears once on top and once underneath cancels.' },
      { formula: 'S_(A/C) = S_(A/B) × S_(B/C)', name: 'Cross rate through a shared currency', vars: [['S_(A/C)', 'the rate you want: A per 1 of C'], ['S_(A/B)', 'A per 1 of the shared currency B'], ['S_(B/C)', 'the shared currency B per 1 of C']], where: 'B appears once underneath and once on top, so it cancels and leaves A over C.' },
      { worked: { title: 'Worked example: yen per euro', setup: 'USD/EUR is 1.0800 and JPY/USD is 150.00. Find JPY/EUR.',
        steps: [
          'Write what you want first: JPY on top, EUR underneath',
          'Look for the shared currency. The dollar is underneath in JPY/USD and on top in USD/EUR, so it cancels if we multiply',
          'JPY/EUR: `150.00 × 1.0800 = **162.00**`'
        ],
        answer: 'One euro buys 162.00 yen.' } },
      { p: 'You can always check this by following the money. One euro turns into 1.0800 dollars. Each of those dollars turns into 150 yen. So one euro ends up as `1.0800 × 150 = 162` yen. If the fraction method and the money trail agree, the answer is right.' },
      { fig: { type: 'flow', title: 'Following one euro through the dollar into yen', steps: [['EUR 1', 'Sell at 1.0800 dollars per euro'], ['USD 1.0800', 'Sell at 150.00 yen per dollar'], ['JPY 162.00', 'So JPY/EUR is 162.00']] } },
      { worked: { title: 'Worked example: two more of the same kind', setup: 'Use the table of spot rates to find INR/EUR and CHF/GBP.',
        steps: [
          'INR/EUR: rupees per dollar times dollars per euro. The dollar cancels: `84.00 × 1.0800 = **90.72**`',
          'CHF/GBP: francs per dollar times dollars per pound: `0.9000 × 1.2600 = **1.1340**`'
        ],
        answer: 'A euro costs 90.72 rupees and a pound costs 1.1340 Swiss francs.' } },
      { h3: 'How a cross rate moves' },
      { p: 'Because a cross rate is a product, both of its parts can move it. The two changes chain together in the same way that two years of returns do: multiply the growth factors, then subtract 1.' },
      { formula: '1 + g_(A/C) = (1 + g_(A/B)) × (1 + g_(B/C))', name: 'Percentage change in a cross rate', vars: [['g_(A/C)', 'percentage change in the cross rate A/C, as a decimal'], ['g_(A/B), g_(B/C)', 'percentage changes in the two quotes it is built from']] },
      { worked: { title: 'Worked example: one part rises and the other falls', setup: 'USD/EUR goes from 1.0800 to 1.1000, and JPY/USD goes from 150.00 to 147.00. What happens to JPY/EUR?',
        steps: [
          'New cross rate: `147.00 × 1.1000 = **161.70**`',
          'Change measured directly: `161.70 ÷ 162.00 − 1 = **−0.185%**`',
          'Through the parts, dollars per euro: `1.1000 ÷ 1.0800 = 1.018519`, a rise of 1.8519%',
          'Yen per dollar: `147.00 ÷ 150.00 = 0.98`, a fall of 2%',
          'Chain them: `1.018519 × 0.98 − 1 = −0.185%`, the same answer'
        ],
        answer: 'The euro rose against the dollar but slipped slightly against the yen, because the yen rose against the dollar by even more.' } },
      { trap: 'Adding the two percentage changes gives only a rough answer (`1.8519% − 2.00% = −0.148%`). With three answer choices close together, multiply the growth factors.' },
      { key: 'If the shared currency sits once on top and once underneath, multiply the two quotes; the shared currency cancels.' }
    ] },

    { id: 'cross-rates-inverted', h: 'Cross rates when a quote has to be inverted', los: [0], blocks: [
      { p: 'Sometimes the shared currency sits on the same side of both quotes. Take USD/EUR and USD/GBP. The dollar is on top in both, so multiplying them cancels nothing. The number you would get has no meaning at all. One of the quotes has to be turned over first.' },
      { worked: { title: 'Worked example: pounds per euro, with the dollar on top twice', setup: 'USD/EUR is 1.0800 and USD/GBP is 1.2600. Find GBP/EUR.',
        steps: [
          'We want GBP on top. In USD/GBP the pound is underneath, so that is the quote to invert',
          'GBP/USD: `1 ÷ 1.2600 = 0.793651`',
          'Now the dollar cancels. GBP/EUR: `0.793651 × 1.0800 = **0.857143**`',
          'In one step, that is just a division: `1.0800 ÷ 1.2600 = 0.857143`'
        ],
        answer: 'One euro costs about 86 pence. That makes sense: a pound is worth more dollars than a euro is, so a euro must cost less than one pound.' } },
      { worked: { title: 'Worked example: francs per yen, with the dollar underneath twice', setup: 'CHF/USD is 0.9000 and JPY/USD is 150.00. Find CHF/JPY, and then JPY/CHF.',
        steps: [
          'We want CHF on top and JPY underneath. CHF is already on top in its quote, so leave that one alone',
          'JPY is on top in its quote and we need it underneath, so invert it: USD/JPY is `1 ÷ 150.00 = 0.006667`',
          'CHF/JPY: `0.9000 ÷ 150.00 = **0.006000**`',
          'JPY/CHF is the inverse: `150.00 ÷ 0.9000 = **166.67**`'
        ],
        answer: 'One yen costs 0.006 francs, and one franc costs 166.67 yen. These are the same fact.' } },
      { p: 'Three patterns cover every question. Decide which one you are in by finding the shared currency.' },
      { table: { caption: 'Where the shared currency B sits decides the sum', head: ['Quotes given', 'Where B sits', 'To get A/C', 'Example'], rows: [
        ['A/B and B/C', 'Once underneath, once on top', 'Multiply', 'JPY/USD × USD/EUR'],
        ['B/A and B/C', 'On top in both', 'Divide: B/C by B/A', 'GBP/EUR is `1.0800 ÷ 1.2600`'],
        ['A/B and C/B', 'Underneath in both', 'Divide: A/B by C/B', 'CHF/JPY is `0.9000 ÷ 150.00`']
      ] } },
      { tip: 'When you divide, the hard part is choosing which number goes on top. You can settle it by common sense. The stronger unit costs more. A pound (1.26 dollars) is worth more than a euro (1.08 dollars), so GBP/EUR must be below 1 and EUR/GBP must be above 1. Pick the division that gives that.' },
      { h3: 'When both given quotes must be inverted' },
      { p: 'Occasionally the shared currency cancels, but what is left is upside down. Suppose you are given EUR/USD = 0.925926 and USD/JPY = 0.006667 and are asked for JPY/EUR. Multiplying gives EUR/JPY, which is the wrong way round. Invert that product at the end: one inversion of the result does the same job as inverting both parts.' },
      { worked: { title: 'Worked example: multiply first, invert last', setup: 'EUR/USD is 0.925926 and USD/JPY is 0.00666667. Find JPY/EUR.',
        steps: [
          'Multiply, and the dollar cancels. EUR/JPY: `0.925926 × 0.00666667 = 0.00617284`',
          'Turn it over. JPY/EUR: `1 ÷ 0.00617284 = **162.00**`'
        ],
        answer: 'The same 162.00 yen per euro as before. The way the quotes are written does not change the market.' } },
      { h3: 'A full grid' },
      { p: 'Dealers show many pairs at once in a grid. Each cell is units of the row currency per one unit of the column currency. Once the dollar row is known, every other cell is a cross rate.' },
      { table: { caption: 'Units of the row currency per 1 unit of the column currency', head: ['', '1 USD', '1 EUR', '1 GBP', '1 JPY'], rows: [
        ['USD', '1', '1.0800', '1.2600', '0.006667'],
        ['EUR', '0.925926', '1', '1.166667', '0.006173'],
        ['GBP', '0.793651', '0.857143', '1', '0.005291'],
        ['JPY', '150.00', '162.00', '189.00', '1']
      ] } },
      { p: 'Try reading one cell. The GBP column and JPY row show 189.00: one pound costs 189 yen, from `150.00 × 1.2600`. The cell mirrored across the diagonal, GBP row and JPY column, is its inverse, `1 ÷ 189.00 = 0.005291`.' },
      { trap: 'The two classic wrong answers in a cross-rate question are the product when you should have divided (`1.0800 × 1.2600 = 1.3608`) and the right number upside down (1.166667 when the question asked for GBP/EUR). Both are usually among the three choices. Write the currency codes beside every number.' },
      { key: 'If the shared currency is on the same side of both quotes, invert one of them, which is the same as dividing; then check which currency is the more valuable unit.' }
    ] },

    { id: 'triangular-arbitrage', h: 'Triangular arbitrage: why cross rates must agree', los: [0], blocks: [
      { p: 'A cross rate is worked out, not quoted. What if a dealer does quote the pair directly, and the quote is different? Then there are two prices for the same thing at the same moment. You can buy at the cheap one, sell at the dear one and keep the difference.' },
      { def: ['Arbitrage', 'Making a certain profit, with no money of your own at stake and no risk, by buying something where it is cheap and selling the same thing at the same time where it is dear.'] },
      { eg: 'Two stalls in the same market sell identical umbrellas, one at 8 and one at 10. You take orders at the second stall, fill them from the first and pocket 2 each. Others soon copy you. The first stall runs short and raises its price, the second is flooded and cuts its price, and the gap closes.' },
      { p: 'With three currencies the trade goes round a triangle and ends in the currency it began with, so it is called **triangular arbitrage**. The market gives us USD/EUR 1.0800 and USD/GBP 1.2600, so the implied GBP/EUR is 0.857143. Now suppose a dealer quotes GBP/EUR at 0.8700.' },
      { worked: { title: 'Worked example: the dealer’s euro is too dear', setup: 'The dealer trades euros at 0.8700 pounds. The implied rate is 0.857143. Start with EUR 1,000,000.',
        steps: [
          'Compare. GBP/EUR prices the euro. The dealer pays 0.8700 for something worth 0.857143, so **sell euros to the dealer**',
          'Sell EUR 1,000,000 to the dealer: `1,000,000 × 0.8700 = 870,000` pounds',
          'Sell the pounds for dollars in the market: `870,000 × 1.2600 = 1,096,200` dollars',
          'Sell the dollars for euros in the market: `1,096,200 ÷ 1.0800 = 1,015,000` euros',
          'Profit: `1,015,000 − 1,000,000 = **15,000**` euros'
        ],
        answer: 'EUR 15,000 for certain, a gain of 1.5%, which is exactly how far 0.8700 stands above 0.857143.' } },
      { fig: { type: 'flow', title: 'Round the triangle and back to euros', steps: [['EUR 1,000,000', 'Sell to the dealer at 0.8700'], ['GBP 870,000', 'Sell in the market at 1.2600'], ['USD 1,096,200', 'Buy euros in the market at 1.0800'], ['EUR 1,015,000', 'A gain of EUR 15,000']] } },
      { worked: { title: 'Worked example: the dealer’s euro is too cheap', setup: 'Now the dealer quotes GBP/EUR at 0.8500 instead, with the market unchanged. Start again with EUR 1,000,000.',
        steps: [
          'The dealer sells for 0.8500 something worth 0.857143, so **buy euros from the dealer** and pay in pounds. The triangle now runs the other way',
          'Sell euros for dollars in the market: `1,000,000 × 1.0800 = 1,080,000` dollars',
          'Buy pounds with the dollars: `1,080,000 ÷ 1.2600 = 857,142.86` pounds',
          'Buy euros from the dealer: `857,142.86 ÷ 0.8500 = 1,008,403.36` euros',
          'Profit: `1,008,403.36 − 1,000,000 = **8,403.36**` euros'
        ],
        answer: 'A gain of about 0.84%. The dealer’s mistake was smaller this time and so is the profit.' } },
      { p: 'Notice when we multiplied and when we divided. Selling the base currency means multiplying by the quote. Buying the base currency means dividing by it. In USD/GBP the pound is the base: selling pounds multiplies by 1.2600, buying pounds divides by 1.2600.' },
      { tip: 'You can start the loop in any of the three currencies; the percentage gain is the same. What you must get right is the direction. Decide it at the wrong quote (buy where it is too cheap, sell where it is too dear), and the other two legs simply bring you home.' },
      { h3: 'Why the gap closes' },
      { p: 'In the first case everyone sells euros to the dealer, who soon lowers the price of the euro from 0.8700. The same traders sell the pounds they receive and buy euros back in the open market, nudging those rates too. The buying and selling stops only when the quoted rate and the implied rate agree. In real markets computers do this within moments, and dealing costs absorb any tiny gap that is left.' },
      { p: 'So the cross rate is more than a handy calculation. It is the only rate that leaves no free profit, which is why you may use it with confidence. At Level II you will repeat this with separate buying and selling prices.' },
      { trap: 'If your loop ends with less than you started with, you have gone the wrong way round. Reverse it. A mispriced quote always gives a profit in one direction and a loss in the other.' },
      { key: 'A quoted cross rate that differs from the implied one can be traded for a riskless profit: sell the base currency where it is dear, buy it where it is cheap.' }
    ] },

    { id: 'forward-points', h: 'Forward rates and quotes in points', los: [2], blocks: [
      { p: 'Kestrel has just shipped tents to an American chain that will pay USD 2,000,000 in 90 days. Kestrel knows the dollars but not the euros, because nobody knows what the spot rate will be in 90 days. A **forward contract** removes that doubt.' },
      { def: ['Currency forward contract', 'An agreement made today to exchange two currencies on a set future date at a rate fixed today. The rate is the **forward rate**, written F. No currency changes hands until the date arrives.'] },
      { eg: 'You reserve a car for August and agree the price in March. Whatever happens to car hire prices by August, yours is settled. A forward does this for a currency.' },
      { p: 'A forward rate can be given in full, as in "1.0854 dollars per euro". That is called the **outright** forward rate. More often dealers quote only the gap between the forward and the spot rate. The gap is small, so they scale it up to avoid a trail of zeros. The scaled gap is called **forward points**, or pips.' },
      { formula: 'Forward rate = Spot rate + Forward points ÷ 10,000', name: 'From points to an outright forward, for pairs quoted to four decimals', vars: [['Forward points', 'the dealer’s quote for that date; it may be negative']], where: 'For yen pairs, normally quoted to two decimals, divide by 100 instead of 10,000. The rule behind both: one point is one unit in the last decimal place of the usual spot quote.' },
      { worked: { title: 'Worked example: three forward rates for the euro', setup: 'USD/EUR spot is 1.0800. The points are +18.0 for 30 days, +53.6 for 90 days and +106.4 for 180 days.',
        steps: [
          '30 days: `18.0 ÷ 10,000 = 0.00180`, so the forward is `1.0800 + 0.00180 = **1.08180**`',
          '90 days: `53.6 ÷ 10,000 = 0.00536`, so the forward is `1.0800 + 0.00536 = **1.08536**`',
          '180 days: `106.4 ÷ 10,000 = 0.01064`, so the forward is `1.0800 + 0.01064 = **1.09064**`'
        ],
        answer: 'For delivery in 90 days one euro costs 1.08536 dollars, a little more than today.' } },
      { worked: { title: 'Worked example: negative points on a yen pair', setup: 'JPY/USD spot is 150.00 and the 90-day points are −166.7.',
        steps: [
          'Yen pairs have two decimals, so divide by 100: `−166.7 ÷ 100 = −1.667`',
          'Add to spot: `150.00 + (−1.667) = **148.333**`'
        ],
        answer: 'For delivery in 90 days a dollar costs 148.333 yen, less than the 150.00 it costs today.' } },
      { trap: 'Dividing yen points by 10,000 gives 149.983, which looks believable and is wrong by a factor of 100. Count the decimals in the spot quote: four decimals, divide by 10,000; two decimals, divide by 100.' },
      { h3: 'Going back: from an outright rate to points' },
      { p: 'Questions also run the other way. Subtract spot from the forward, then scale up. Keep the sign.' },
      { formula: 'Forward points = (F − S) × 10,000', name: 'From an outright forward to points', vars: [['F', 'outright forward rate'], ['S', 'spot rate, in the same A/B form']], where: 'Multiply by 100 for pairs quoted to two decimals.' },
      { worked: { title: 'Worked example: finding the points', setup: 'USD/GBP spot is 1.2600 and the 90-day forward is 1.26156. INR/USD spot is 84.00 and the 90-day forward is 84.31, with rupees quoted to two decimals.',
        steps: [
          'Pound: `(1.26156 − 1.2600) × 10,000 = **15.6**` points',
          'Rupee pair: `(84.31 − 84.00) × 100 = **31**` points'
        ],
        answer: 'Both are positive, so in each case the base currency (the pound, then the dollar) costs more for later delivery than it does today.' } },
      { h3: 'Points for longer dates' },
      { p: 'Look back at the euro points: 18.0 at 30 days, 53.6 at 90 and 106.4 at 180. They grow roughly in step with time. Three times as long means about three times the points. The reason, as you will see shortly, is that the points come from interest, and interest builds up day by day.' },
      { fig: { type: 'line', title: 'USD/EUR forward rates climb almost in a straight line with time', x: 'Days to delivery', y: 'Dollars per euro', yMin: 1.08, xTicks: [0, 90, 180, 270, 360], series: [{ name: 'Outright forward', pts: [[0, 1.08], [30, 1.0818], [90, 1.08536], [180, 1.09064], [360, 1.10097]] }], marks: [{ x: 90, y: 1.08536, label: '+53.6 points', below: true }, { x: 360, y: 1.10097, label: '+209.7 points' }], note: 'The 360-day forward, 1.10097, is worked out later in the chapter.' } },
      { p: 'The points for a date belong to that whole period. They are not a yearly rate. A 90-day quote of 53.6 points is added to spot exactly as it stands, with no scaling by `90 ÷ 360`.' },
      { key: 'Forward = spot plus points, after dividing the points by 10,000 for four-decimal pairs or 100 for two-decimal pairs; keep the minus sign if there is one.' }
    ] },

    { id: 'forward-percent', h: 'Forward quotes in percentage terms', los: [2], blocks: [
      { p: 'The second way to state a forward is as a percentage of the spot rate. "The 90-day forward is 0.4963%" means the forward is 0.4963% above spot. Points are added; a percentage is multiplied.' },
      { formula: 'F = S × (1 + Forward percentage)', name: 'From a percentage quote to an outright forward', vars: [['F', 'outright forward rate'], ['S', 'spot rate, in the same A/B form'], ['Forward percentage', 'the quote for the period, as a decimal; negative if below spot']] },
      { worked: { title: 'Worked example: two percentage quotes', setup: 'USD/EUR spot is 1.0800 with a 90-day forward quoted at +0.4963%. JPY/USD spot is 150.00 with a 90-day forward quoted at −1.1111%.',
        steps: [
          'Euro: `1.0800 × (1 + 0.004963) = 1.0800 × 1.004963 = **1.08536**`',
          'Yen pair: `150.00 × (1 − 0.011111) = 150.00 × 0.988889 = **148.333**`'
        ],
        answer: 'These are the same outright forwards we found from points. Points and percentages are two labels for one rate. A percentage needs no thought about decimals, so the yen pair stops being a special case.' } },
      { h3: 'From points or outrights to a percentage' },
      { p: 'Divide the forward by spot and subtract 1. If you have points, turn them into a decimal first and divide by spot.' },
      { worked: { title: 'Worked example: the percentage both ways', setup: 'Find the percentage for USD/EUR at 180 days. Spot is 1.0800, the points are +106.4 and the outright is 1.09064.',
        steps: [
          'From the outright: `1.09064 ÷ 1.0800 − 1 = **0.985%**`',
          'From the points: `0.01064 ÷ 1.0800 = 0.985%`'
        ],
        answer: 'The 180-day forward is 0.985% above spot. This is for the half-year and is not an annual figure.' } },
      { h3: 'When the percentage is annual' },
      { p: 'Some questions give a percentage "per annum" or "annualised". Then it must be cut down to the period first. Read the wording with care, because this one phrase changes the answer.' },
      { worked: { title: 'Worked example: an annualised quote', setup: 'USD/GBP spot is 1.2600. The 180-day forward is quoted at an annualised 0.50% above spot, using a 360-day year.',
        steps: [
          'Percentage for the period: `0.50% × (180 ÷ 360) = 0.25%`',
          'Forward: `1.2600 × 1.0025 = **1.26315**`'
        ],
        answer: 'If 0.50% had been the 180-day figure, the answer would have been `1.2600 × 1.0050 = 1.26630`, which will probably be one of the wrong choices.' } },
      { table: { caption: 'One forward, three ways of quoting it (90 days)', head: ['Pair', 'Spot', 'Points', 'Percentage', 'Outright'], rows: [
        ['USD/EUR', '1.0800', '+53.6', '+0.4963%', '1.08536'],
        ['USD/GBP', '1.2600', '+15.6', '+0.1236%', '1.26156'],
        ['JPY/USD', '150.00', '−166.7', '−1.1111%', '148.333']
      ] } },
      { trap: 'Do not add a percentage to the spot rate as if it were points. A forward quote of +0.4963% on 1.0800 is not `1.0800 + 0.004963 = 1.084963`. It is `1.0800 × 1.004963 = 1.08536`. The two are close here only because spot is near 1; for JPY/USD they are far apart.' },
      { key: 'Points are added to spot, percentages are multiplied onto spot; check whether a percentage covers the period or a full year.' }
    ] },

    { id: 'premium-discount', h: 'Forward premium and discount', los: [2, 3], blocks: [
      { p: 'Traders have a short way of saying whether a currency costs more or less for later delivery than it does today.' },
      { def: ['Forward premium and forward discount', 'A currency trades at a **forward premium** when it is worth more in the forward market than in the spot market, and at a **forward discount** when it is worth less. In an A/B quote, if F is above S the base currency B is at a premium and the price currency A is at a discount.'] },
      { p: 'The two always come as a pair. If the euro buys more dollars forward than spot, then the dollar must buy fewer euros forward than spot. One currency’s premium is the other’s discount. So a statement like "the forward is at a premium" means little until you know **which** currency it is about.' },
      { list: [
        '**Positive points, F above S:** the base currency is at a premium, the price currency at a discount',
        '**Negative points, F below S:** the base currency is at a discount, the price currency at a premium',
        '**Zero points, F equal to S:** the forward is flat, with neither a premium nor a discount'
      ] },
      { formula: 'Annualised premium = (F ÷ S − 1) × (360 ÷ t)', name: 'Annualised forward premium on the base currency', vars: [['F', 'forward rate, price currency per 1 of base'], ['S', 'spot rate in the same form'], ['t', 'days until the forward date']], where: 'A negative result is a discount. Without the last bracket you have the premium for the period. Use 365 or `12 ÷ months` if the question does.' },
      { worked: { title: 'Worked example: the base currency', setup: 'USD/EUR spot is 1.0800 and the 90-day forward is 1.08536. Find the euro’s premium or discount.',
        steps: [
          'The euro is the base, so use the quote as it stands: `1.08536 ÷ 1.0800 − 1 = 0.4963%`',
          'It is positive, so the euro is at a premium',
          'On a yearly basis: `0.4963% × (360 ÷ 90) = **1.985%**`'
        ],
        answer: 'The euro trades at a 90-day forward premium of 0.4963% to the dollar, or 1.985% a year.' } },
      { worked: { title: 'Worked example: the price currency', setup: 'Same rates. Now find the dollar’s premium or discount against the euro.',
        steps: [
          'The dollar is the price currency, so turn both rates over first. EUR/USD spot: `1 ÷ 1.0800 = 0.925926`',
          'EUR/USD forward: `1 ÷ 1.08536 = 0.921353`',
          'Change: `0.921353 ÷ 0.925926 − 1 = −0.4938%`',
          'Shortcut, with no inverting: `1.0800 ÷ 1.08536 − 1 = −0.4938%`',
          'On a yearly basis: `−0.4938% × 4 = **−1.975%**`'
        ],
        answer: 'The dollar is at a forward discount of 0.4938% to the euro. This is close to the euro’s premium with the sign changed, but it is not equal, because it is measured from a different base.' } },
      { trap: 'Two slips turn up here. One is naming the wrong currency: F above S is a premium for the **base**, the one underneath. The other is flipping the sign of the base currency’s figure instead of swapping S and F. If the choices include both −0.4963% and −0.4938%, the examiner is testing the second.' },
      { h3: 'What a premium does not mean' },
      { p: 'It is tempting to hear "the euro is at a premium" as "the market likes the euro" or "the euro is expensive". It means neither. It says only that the forward price is above the spot price. The next section shows that the gap is set by interest rates in the two currencies, and by nothing else.' },
      { tip: 'For a memory hook, look at the sign of the points and think of the bottom currency. Plus points: the bottom one is at a premium. Minus points: the bottom one is at a discount.' },
      { key: 'F above S means the base currency is at a forward premium and the price currency at a forward discount; to measure the price currency, swap F and S.' }
    ] },

    { id: 'two-routes', h: 'Two routes: how interest rates fix the forward rate', los: [1], blocks: [
      { p: 'So far the forward rate has been handed to us. Where does the dealer get it? It is not a forecast. It comes from spot and two interest rates, by the same kind of argument that ties cross rates together: two riskless ways to reach the same place must give the same result.' },
      { p: 'Kestrel has 1,000 euros it will not need for a year. Euro deposits pay 3.00%. Dollar deposits pay 5.00%. The dollar rate looks better, but dollars will have to be turned back into euros next year at an unknown spot rate. A forward contract removes that unknown, so the two choices can be compared fairly.' },
      { fig: { type: 'sides', title: 'Two riskless routes from euros today to euros in a year', left: ['Route 1: stay in euros', ['Invest EUR 1,000 at 3.00%', 'End with EUR 1,030']], right: ['Route 2: go through dollars', ['Sell EUR 1,000 at 1.0800: USD 1,080', 'Invest at 5.00%: USD 1,134', 'Sell the dollars at the forward rate agreed today']], note: 'Both routes start with the same euros and carry no exchange rate risk, so both must end with EUR 1,030.' } },
      { p: 'Route 2 must end with the same EUR 1,030 as route 1. If it gave more, everyone would borrow euros and take route 2. If it gave less, everyone would run it backwards. So the forward rate has to be the one that turns USD 1,134 into EUR 1,030.' },
      { worked: { title: 'Worked example: the only forward that fits', setup: 'Find the 360-day USD/EUR forward that makes the two routes equal.',
        steps: [
          'Route 1 ends with `1,000 × 1.03 = 1,030` euros',
          'Route 2 holds `1,000 × 1.0800 × 1.05 = 1,134` dollars just before the last step',
          'The forward must swap 1,134 dollars for 1,030 euros: `1,134 ÷ 1,030 = **1.100971**` dollars per euro',
          'Points: `(1.100971 − 1.0800) × 10,000 = 209.7`'
        ],
        answer: 'The fair 360-day forward is 1.100971. The extra 2% of dollar interest is taken back by a dearer euro.' } },
      { h3: 'The same thing in symbols' },
      { p: 'Let f be the price currency and d the base currency, so the spot rate is `S_(f/d)`. In our case f is the dollar and d is the euro. Textbooks usually call d the domestic currency and f the foreign one. Start with 1 unit of d and invest for one year.' },
      { list: [
        '**Route 1** ends with `1 + i_d` units of d',
        '**Route 2** changes 1 unit of d into `S_(f/d)` units of f, which grow to `S_(f/d) × (1 + i_f)`. Selling these forward means dividing by `F_(f/d)`, because the forward is quoted as f per d',
        '**Equal results** mean `1 + i_d = S_(f/d) × (1 + i_f) ÷ F_(f/d)`',
        '**Clear the fraction** by multiplying both sides by `F_(f/d)`, which gives `F_(f/d) × (1 + i_d) = S_(f/d) × (1 + i_f)`',
        '**Isolate the forward** by dividing both sides by `1 + i_d`, as on the card below'
      ] },
      { formula: 'F_(f/d) = S_(f/d) × (1 + i_f × (t ÷ 360)) ÷ (1 + i_d × (t ÷ 360))', name: 'No-arbitrage forward rate', vars: [['F_(f/d)', 'forward rate, units of f per 1 unit of d'], ['S_(f/d)', 'spot rate in the same form'], ['i_f', 'yearly interest rate on the price currency (on top)'], ['i_d', 'yearly interest rate on the base currency (underneath)'], ['t', 'days to the forward date']], where: 'For a full year `t ÷ 360` is 1 and the brackets become `1 + i_f` and `1 + i_d`. This relationship is called **covered interest rate parity**, because the currency risk is covered by the forward.' },
      { p: 'The bracket `t ÷ 360` is there because money market interest is simple interest for part of a year. A 90-day deposit at 5.00% a year pays `5.00% × 90 ÷ 360 = 1.25%`. Some currencies, sterling and the rupee among them, conventionally count a 365-day year. Use whatever the question states; if it gives months, use months over 12.' },
      { tip: 'You need no memory for which rate goes on top. **The interest rate sits where its currency sits.** In USD/EUR the dollar is on top, so the dollar rate goes on top. In JPY/USD the yen is on top, so the yen rate does.' },
      { eg: 'Two savings jars start with equal value, one in dollars and one in euros. By next year the dollar jar has grown by 5% and the euro jar by 3%. For the two jars still to be worth the same, each euro must exchange for a little more than it did at the start. That slightly higher exchange rate is the forward.' },
      { key: 'A deposit at home and a hedged deposit abroad must pay the same, so F equals S times the price currency’s growth factor over the base currency’s growth factor.' }
    ] },

    { id: 'maturities', h: 'Calculating forwards for different maturities and pairs', los: [1, 2], blocks: [
      { p: 'The formula works for any pair and any date. The only things that change are the number of days and which rate goes where. We use these yearly interest rates, all on a 360-day year to keep the sums simple.' },
      { table: { caption: 'Yearly interest rates used in this chapter', head: ['Currency', 'Rate'], rows: [
        ['US dollar', '5.00%'],
        ['Euro', '3.00%'],
        ['Pound', '4.50%'],
        ['Yen', '0.50%'],
        ['Swiss franc', '1.00%'],
        ['Rupee', '6.50%']
      ] } },
      { worked: { title: 'Worked example: USD/EUR at 90 and 180 days', setup: 'Spot 1.0800, dollar rate 5.00%, euro rate 3.00%.',
        steps: [
          '90 days, dollar growth: `1 + 0.05 × (90 ÷ 360) = 1.0125`',
          '90 days, euro growth: `1 + 0.03 × (90 ÷ 360) = 1.0075`',
          '90-day forward: `1.0800 × 1.0125 ÷ 1.0075 = **1.08536**`',
          '180 days, growth factors: `1 + 0.05 × 0.5 = 1.025` and `1 + 0.03 × 0.5 = 1.015`',
          '180-day forward: `1.0800 × 1.025 ÷ 1.015 = **1.09064**`'
        ],
        answer: 'These are the outright forwards the dealer’s points gave us earlier. The points were interest rates in disguise.' } },
      { worked: { title: 'Worked example: JPY/USD at 90 days', setup: 'Spot 150.00, yen rate 0.50%, dollar rate 5.00%.',
        steps: [
          'The yen is on top, so its rate goes on top. Yen growth: `1 + 0.005 × (90 ÷ 360) = 1.00125`',
          'Dollar growth, underneath: `1.0125`',
          'Forward: `150.00 × 1.00125 ÷ 1.0125 = **148.333**`',
          'Points: `(148.333 − 150.00) × 100 = −166.7`'
        ],
        answer: 'The dollar now sits underneath and pays the higher rate, so it falls to a discount and the points are negative.' } },
      { worked: { title: 'Worked example: a forward for a pair nobody quotes', setup: 'Kestrel wants the 90-day JPY/EUR forward. JPY/EUR spot is the cross rate, 162.00. The yen rate is 0.50% and the euro rate is 3.00%.',
        steps: [
          'From interest rates: `162.00 × 1.00125 ÷ 1.0075 = **160.995**`',
          'As a cross of two forwards: `148.333 × 1.08536 = 160.995`'
        ],
        answer: 'Forward rates obey the cross-rate rule too, as long as every forward is for the same date. The two answers match to three decimals.' } },
      { h3: 'More than one year' },
      { p: 'For periods of more than a year, interest is usually compounded each year. Replace the simple growth factors with compound ones.' },
      { formula: 'F_(f/d) = S_(f/d) × ((1 + i_f) ÷ (1 + i_d))^T', name: 'Forward rate for T years, annual compounding', vars: [['T', 'number of years'], ['i_f, i_d', 'yearly rates for a T-year deposit in each currency']] },
      { worked: { title: 'Worked example: a 2-year forward', setup: 'USD/EUR spot is 1.0800. Two-year rates are 5.00% in dollars and 3.00% in euros, compounded annually.',
        steps: [
          'Dollar growth over two years: `1.05² = 1.1025`',
          'Euro growth over two years: `1.03² = 1.0609`',
          'Forward: `1.0800 × 1.1025 ÷ 1.0609 = **1.12235**`',
          'Points: `(1.12235 − 1.0800) × 10,000 = 423.5`'
        ],
        answer: 'About twice the 209.7 points for one year, as you would expect.' } },
      { h3: 'Continuously compounded rates' },
      { p: 'If a question says the rates are **continuously compounded**, growth over T years is `e^(i × T)` and the two growth factors merge into one. You will use this version again in the derivatives chapters.' },
      { formula: 'F_(f/d) = S_(f/d) × e^((i_f − i_d) × T)', name: 'Forward rate with continuously compounded rates', vars: [['e', 'the constant 2.71828..., the `e^x` key on the calculator'], ['T', 'time in years, so 90 days is 0.25']] },
      { worked: { title: 'Worked example: one year, continuous rates', setup: 'USD/EUR spot is 1.0800. Continuously compounded rates are 5.00% in dollars and 3.00% in euros.',
        steps: [
          'Rate gap times time: `(0.05 − 0.03) × 1 = 0.02`',
          'Growth: `e^0.02 = 1.020201` (type 0.02, then 2nd, then the LN key)',
          'Forward: `1.0800 × 1.020201 = **1.10182**`'
        ],
        answer: 'Slightly above the 1.10097 we got from simple yearly rates, because the same quoted rate grows a little more when it is compounded continuously.' } },
      { trap: 'Using the yearly rate for a 90-day forward gives 1.10097 instead of 1.08536. Scale both interest rates to the forward’s own period before you do anything else.' },
      { key: 'Scale both rates to the period, put each rate where its currency sits, multiply spot by top growth and divide by bottom growth.' }
    ] },

    { id: 'interpreting', h: 'What a premium or discount really tells you', los: [1, 3], blocks: [
      { p: 'Take the no-arbitrage formula, divide both sides by spot and subtract 1. The left side becomes the forward premium on the base currency. The right side contains only interest rates.' },
      { formula: 'F_(f/d) ÷ S_(f/d) − 1 = ((i_f − i_d) × (t ÷ 360)) ÷ (1 + i_d × (t ÷ 360))', name: 'The premium is an interest rate gap', vars: [['i_f − i_d', 'rate on the price currency minus rate on the base currency']], where: 'For short periods the bottom of the fraction is close to 1, so the premium is roughly `(i_f − i_d) × (t ÷ 360)`.' },
      { worked: { title: 'Worked example: the exact premium and the shortcut', setup: 'USD/EUR for 360 days, with the dollar at 5.00% and the euro at 3.00%.',
        steps: [
          'Shortcut: `5.00% − 3.00% = 2.00%`',
          'Exact, from the formula: `0.02 ÷ 1.03 = **1.942%**`',
          'Exact, from the rates themselves: `1.100971 ÷ 1.0800 − 1 = 1.942%`'
        ],
        answer: 'The euro’s forward premium is very nearly the 2% of interest it gives up. Use the shortcut to check a sign or rule out a choice, and the exact formula to answer.' } },
      { p: 'The sign of the gap settles who is at a premium. If the price currency pays more interest, F is above S and the base currency is at a premium. In words that do not depend on how the pair is written: **the currency with the higher interest rate trades at a forward discount, and the currency with the lower interest rate trades at a forward premium.**' },
      { fig: { type: 'bars', title: 'Against a dollar paying 5%, low-rate currencies are at a premium', unit: '%', dp: 2, items: [['Yen', 4.49, 'rate 0.50%'], ['Swiss franc', 3.99, 'rate 1.00%'], ['Euro', 1.99, 'rate 3.00%'], ['Pound', 0.49, 'rate 4.50%'], ['Rupee', -1.48, 'rate 6.50%']], note: 'Annualised 90-day forward premium of each currency against the dollar. The rupee pays more than the dollar, so it is at a discount.' } },
      { eg: 'One flat has a high rent and comes with a large refund when you leave; another has a low rent and no refund. If both cost the same in total, neither is a bargain. A high-rate currency pays you more along the way and takes it back when you sell it forward.' },
      { worked: { title: 'Worked example: reading interest rates from a quote', setup: 'The 90-day points for INR/USD are positive: spot 84.00, forward 84.31. What does that say?',
        steps: [
          'F is above S, so the base currency (the dollar) is at a premium: `84.31 ÷ 84.00 − 1 = 0.369%`',
          'The rupee, on top, is therefore at a discount',
          'So the rupee must carry the higher interest rate. The yearly gap is about `0.369% × 4 = **1.48%**`, against the actual gap of `6.50% − 5.00% = 1.50%`'
        ],
        answer: 'The sign of the points tells you which interest rate is higher, and their size tells you roughly by how much.' } },
      { h3: 'Why points grow with time and with the gap' },
      { p: 'Because the premium is roughly the gap times `t ÷ 360`, three things make the points bigger: a wider interest rate gap, a longer period and a higher spot rate. If the two interest rates are equal, the points are zero at every date. If the rate gap changes sign, so do the points.' },
      { h3: 'Is the forward a forecast?' },
      { p: 'You could read the forward as a kind of break-even: it is the future spot rate at which holding dollars unhedged for the year would have paid exactly the same as holding euros. If spot in a year is 1.100971, both deposits did equally well.' },
      { p: 'It does not follow that spot is expected to go there. The forward was built from today’s spot and today’s interest rates, with no opinion in it. If traders did not care about risk, it would equal their average forecast, and some models assume that. In practice, forwards have been poor predictors of where spot rates end up, especially over short periods. Spot often moves far more than the premium, and in either direction.' },
      { trap: 'Statements such as "the euro is at a forward premium, so it will rise" are wrong. The correct reading is "euro interest rates are below dollar interest rates". An answer choice that turns a premium into a forecast or a judgement of quality is a decoy.' },
      { key: 'A forward premium or discount reflects the interest rate gap: the higher-rate currency is at a discount, the lower-rate one at a premium, and neither is a forecast.' }
    ] },

    { id: 'forward-arbitrage', h: 'Arbitrage when the quoted forward is wrong', los: [1], blocks: [
      { p: 'The formula holds because breaking it hands out free money. Seeing the trade in full makes the relationship stick, and exam questions ask for its direction and its profit. The recipe has two parts: work out the fair forward, then sell whichever currency the dealer’s forward makes too dear.' },
      { p: 'You never leave currency risk open. If you sell euros forward, you must have euros on that date, so you buy them today with borrowed dollars and leave them on deposit. If you buy euros forward, you will receive euros on that date, so you borrow euros today and use the forward to repay them.' },
      { worked: { title: 'Worked example: the forward is too high', setup: 'A dealer quotes the 360-day USD/EUR forward at 1.1200. Spot is 1.0800, dollars cost or earn 5.00% and euros 3.00%. Work with EUR 1,000,000.',
        steps: [
          'Fair forward: `1.0800 × 1.05 ÷ 1.03 = 1.100971`. At 1.1200 the forward euro is too dear, so **sell euros forward**',
          'Today: borrow USD 1,080,000 at 5.00%',
          'Today: buy euros at spot: `1,080,000 ÷ 1.0800 = 1,000,000`, and invest them at 3.00%',
          'Today: agree to sell EUR 1,030,000 forward at 1.1200',
          'In a year the deposit pays `1,000,000 × 1.03 = 1,030,000` euros. Deliver them and receive `1,030,000 × 1.1200 = 1,153,600` dollars',
          'Repay the loan: `1,080,000 × 1.05 = 1,134,000` dollars',
          'Profit: `1,153,600 − 1,134,000 = **19,600**` dollars'
        ],
        answer: 'USD 19,600 in a year, with nothing invested and no currency risk, since every rate was fixed today.' } },
      { fig: { type: 'flow', title: 'Forward euro too dear: borrow dollars and hold euros', steps: [['Borrow USD 1,080,000', 'at 5.00%'], ['Buy EUR 1,000,000', 'at spot, 1.0800'], ['Invest in euros at 3.00%', 'It grows to EUR 1,030,000'], ['Sell the euros forward', 'at 1.1200: USD 1,153,600'], ['Repay USD 1,134,000', 'Keep USD 19,600']] } },
      { worked: { title: 'Worked example: the forward is too low', setup: 'Another dealer carelessly quotes the 90-day forward at 1.0800, the same as spot. Interest rates are unchanged. Work with EUR 1,000,000.',
        steps: [
          'Fair forward: `1.0800 × 1.0125 ÷ 1.0075 = 1.08536`. At 1.0800 the forward euro is too cheap, so **buy euros forward**',
          'Today: borrow EUR 1,000,000 for 90 days at 3.00%. You will owe `1,000,000 × 1.0075 = 1,007,500` euros',
          'Today: sell the euros at spot for `1,000,000 × 1.0800 = 1,080,000` dollars and invest them at 5.00%',
          'In 90 days the dollars have grown to `1,080,000 × 1.0125 = 1,093,500`',
          'Buy euros with them at the forward rate: `1,093,500 ÷ 1.0800 = 1,012,500` euros',
          'Repay the loan. Profit: `1,012,500 − 1,007,500 = **5,000**` euros'
        ],
        answer: 'EUR 5,000 in 90 days. A forward equal to spot can be right only when the two interest rates are equal.' } },
      { h3: 'A quick way to find the direction' },
      { p: 'Work out what the hedged foreign deposit pays, using the dealer’s forward, and compare it with the home deposit. Then borrow in the currency where money is cheaper and invest where it earns more.' },
      { formula: 'Hedged return = S_(f/d) × (1 + i_f × (t ÷ 360)) ÷ F_(f/d) − 1', name: 'What currency f pays once converted back to d', vars: [['F_(f/d)', 'the forward rate the dealer is quoting']], where: 'Compare it with the home return for the same days, `i_d × (t ÷ 360)`.' },
      { worked: { title: 'Worked example: checking the first dealer', setup: 'Forward 1.1200, spot 1.0800, one year.',
        steps: [
          'Euros sent through dollars earn `1.0800 × 1.05 ÷ 1.1200 − 1 = **1.25%**`',
          'Euros left at home earn 3.00%',
          'Euros at home pay more, so borrow dollars and invest in euros. That matches the trade above'
        ],
        answer: 'If the hedged return had been above 3.00%, the trade would run the other way: borrow euros and invest in dollars. For the second dealer the hedged 90-day return is 1.25% against 0.75% at home, which is why we borrowed euros there.' } },
      { p: 'Arbitrage also explains how the gap closes. In the first case traders borrow dollars, buy spot euros, lend euros and sell forward euros. That pushes the spot euro up and the forward euro down until the formula holds again. The forward usually does most of the moving. In real markets, dealing costs and limits on borrowing can leave small gaps that are not worth trading; exam questions ignore them unless they say otherwise.' },
      { trap: 'Do not decide the direction by looking at interest rates alone. "Dollars pay 5% and euros pay 3%, so borrow euros and lend dollars" is wrong for the first dealer, whose forward takes back more than the extra interest. Compare the quoted forward with the fair one first.' },
      { key: 'Quoted forward above fair: sell the base currency forward, buy it spot with borrowed price currency. Quoted forward below fair: do the reverse.' }
    ] },

    { id: 'implied-rates', h: 'Working backwards: implied interest rates and spot rates', los: [1], blocks: [
      { p: 'The relationship has four main parts: the spot rate, the forward rate and two interest rates. Given any three (and the number of days), the fourth is fixed. Questions often hide an interest rate and ask you to dig it out. The result is called an **implied interest rate**: the rate that the currency quotes and the other interest rate together imply.' },
      { p: 'Start from the balanced form, `F_(f/d) × (1 + i_d × (t ÷ 360)) = S_(f/d) × (1 + i_f × (t ÷ 360))`, and divide to leave the growth factor you want alone.' },
      { formula: '1 + i_f × (t ÷ 360) = (F_(f/d) ÷ S_(f/d)) × (1 + i_d × (t ÷ 360))', name: 'Implied growth in the price currency', vars: [['i_f', 'interest rate on the price currency, to be found']], where: 'Subtract 1, then multiply by `360 ÷ t` to get a yearly rate.' },
      { formula: '1 + i_d × (t ÷ 360) = (S_(f/d) ÷ F_(f/d)) × (1 + i_f × (t ÷ 360))', name: 'Implied growth in the base currency', vars: [['i_d', 'interest rate on the base currency, to be found']], where: 'Notice that S and F have swapped places.' },
      { worked: { title: 'Worked example: one year, rate on the price currency', setup: 'USD/EUR spot is 1.0800, the 360-day forward is 1.0950 and the euro rate is 3.00%. What dollar rate is implied?',
        steps: [
          'Ratio of forward to spot: `1.0950 ÷ 1.0800 = 1.013889`',
          'Times euro growth: `1.013889 × 1.03 = 1.044306`',
          'Subtract 1: the dollar rate is **4.431%**'
        ],
        answer: 'The dollar rate is above 3.00%, as it must be, because the euro is at a premium.' } },
      { worked: { title: 'Worked example: half a year, yen rate', setup: 'JPY/USD spot is 150.00, the 180-day forward is 147.00 and the dollar rate is 5.00%. Find the yearly yen rate.',
        steps: [
          'Dollar growth over 180 days: `1 + 0.05 × (180 ÷ 360) = 1.025`',
          'Ratio: `147.00 ÷ 150.00 = 0.98`',
          'Yen growth over 180 days: `0.98 × 1.025 = 1.0045`, so the yen earns 0.45% for the half-year',
          'Yearly rate: `0.45% × (360 ÷ 180) = **0.90%**`'
        ],
        answer: 'A 2% discount on the dollar over half a year implies that yen interest is far below dollar interest.' } },
      { worked: { title: 'Worked example: 90 days, rate on the base currency', setup: 'USD/GBP spot is 1.2600, the 90-day forward is 1.2630 and the dollar rate is 5.00%. Find the yearly pound rate.',
        steps: [
          'The pound is the base, so use the second form, with spot on top',
          'Dollar growth: `1 + 0.05 × (90 ÷ 360) = 1.0125`',
          'Pound growth: `(1.2600 ÷ 1.2630) × 1.0125 = 1.010095`',
          'Yearly rate: `0.010095 × (360 ÷ 90) = **4.04%**`'
        ],
        answer: 'Below 5.00%, which fits: the pound is at a premium, so it must be the lower-rate currency.' } },
      { h3: 'Finding the spot rate' },
      { p: 'The same rearranging gives spot from a forward: multiply the forward by the base currency’s growth and divide by the price currency’s growth.' },
      { worked: { title: 'Worked example: the spot rate behind a forward', setup: 'The 180-day USD/EUR forward is 1.09064. The dollar rate is 5.00% and the euro rate is 3.00%. What is spot?',
        steps: [
          'Growth factors for 180 days: 1.025 for dollars and 1.015 for euros',
          'Spot: `1.09064 × 1.015 ÷ 1.025 = **1.0800**`'
        ],
        answer: 'We are back at the spot rate we started from.' } },
      { trap: 'After solving for a growth factor, people stop too early. 1.0045 for 180 days is not a 0.45% yearly rate. Subtract 1 and then annualise.' },
      { tip: 'Check the sign before you check the arithmetic. The currency at a premium must come out with the lower interest rate. If it does not, S and F have been swapped.' },
      { key: 'Any one of spot, forward and the two interest rates follows from the other three: isolate its growth factor, subtract 1 and annualise.' }
    ] },

    { id: 'hedging', h: 'Using a forward to lock in a payment', los: [1, 2, 3], blocks: [
      { p: 'Back to Kestrel, which is owed USD 2,000,000 in 90 days. If the dollar weakens before then, those dollars will buy fewer euros. Removing that risk is called **hedging**. Kestrel will have dollars to sell, so it sells dollars forward now, at the 90-day rate of 1.08536 dollars per euro.' },
      { worked: { title: 'Worked example: hedging a receipt', setup: 'Kestrel sells USD 2,000,000 forward at USD/EUR 1.08536. How many euros will it get?',
        steps: [
          'The quote is dollars per euro, and we have dollars and want euros. So divide: `2,000,000 ÷ 1.08536 = **1,842,707**` euros'
        ],
        answer: 'Kestrel will receive about EUR 1,842,707 in 90 days whatever the spot rate does.' } },
      { p: 'To see what the hedge does, compare it with doing nothing. Without it, Kestrel would sell the dollars at whatever the spot rate turns out to be on day 90.' },
      { table: { caption: 'Euros received for USD 2,000,000, with and without the forward', head: ['Spot on day 90', 'What happened to the dollar', 'Unhedged euros', 'Hedged euros'], rows: [
        ['1.0200', 'Rose', '1,960,784', '1,842,707'],
        ['1.0800', 'Unchanged', '1,851,852', '1,842,707'],
        ['1.08536', 'Moved to the forward rate', '1,842,707', '1,842,707'],
        ['1.1500', 'Fell', '1,739,130', '1,842,707']
      ] } },
      { fig: { type: 'line', title: 'The forward turns an uncertain amount into a fixed one', x: 'USD/EUR spot rate on day 90', y: 'Euros received (thousands)', xTicks: [1.02, 1.05, 1.08, 1.11, 1.15], series: [{ name: 'No hedge', pts: [[1.02, 1960.8], [1.05, 1904.8], [1.08, 1851.9], [1.11, 1801.8], [1.15, 1739.1]] }, { name: 'Forward hedge', dash: true, pts: [[1.02, 1842.7], [1.05, 1842.7], [1.08, 1842.7], [1.11, 1842.7], [1.15, 1842.7]] }], note: 'A higher number of dollars per euro means a weaker dollar, and fewer euros for Kestrel.' } },
      { p: 'The hedge is certainty, not a bargain. It protects Kestrel if the dollar falls to 1.1500, and it costs the gain if the dollar rises to 1.0200. Which would have been better is known only afterwards.' },
      { h3: 'Is the forward discount a loss?' },
      { p: 'At today’s spot rate the dollars would be worth `2,000,000 ÷ 1.0800 = 1,851,852` euros. The forward gives 9,145 fewer. It looks like a fee, but it is the interest rate gap again. Dollars in 90 days are being compared with dollars today, and the currency at a forward discount is the one that would have paid more interest in between.' },
      { p: 'You can prove it by building the hedge without a forward. Borrow dollars now, turn them into euros at spot, and put the euros on deposit. This is a **money market hedge**, and it must give the same result.' },
      { worked: { title: 'Worked example: the same hedge from two loans', setup: 'Dollar rate 5.00%, euro rate 3.00%, spot 1.0800, 90 days.',
        steps: [
          'Borrow just enough dollars that the customer’s payment repays the loan: `2,000,000 ÷ 1.0125 = 1,975,308.64`',
          'Sell them at spot: `1,975,308.64 ÷ 1.0800 = 1,828,989.48` euros',
          'Invest the euros for 90 days: `1,828,989.48 × 1.0075 = 1,842,706.90` euros',
          'On day 90 the customer’s USD 2,000,000 repays the dollar loan exactly'
        ],
        answer: 'About EUR 1,842,707, the same as the forward apart from rounding in the forward rate. The forward is this loan and deposit packed into one contract.' } },
      { h3: 'Hedging a payment instead of a receipt' },
      { worked: { title: 'Worked example: buying yen for a supplier', setup: 'Kestrel must pay JPY 60,000,000 to a Japanese fabric mill in 180 days. JPY/EUR spot is 162.00, the yen rate is 0.50% and the euro rate is 3.00%.',
        steps: [
          'Kestrel will need yen, so it buys yen forward (and sells euros)',
          'Growth over 180 days: `1 + 0.005 × 0.5 = 1.0025` for yen and `1 + 0.03 × 0.5 = 1.015` for euros',
          'Forward: `162.00 × 1.0025 ÷ 1.015 = 160.005` yen per euro',
          'Euros needed: `60,000,000 ÷ 160.005 = **374,988**`'
        ],
        answer: 'The cost is fixed at about EUR 374,988. At today’s spot rate it would be `60,000,000 ÷ 162.00 = 370,370` euros. The yen pays the lower interest rate, so it is at a forward premium and is dearer to buy forward.' } },
      { trap: 'Decide the direction from what you will hold. Due to **receive** a foreign currency: sell it forward. Due to **pay** it: buy it forward. Then look at which currency is the base to know whether to multiply or divide. Those are two separate decisions, and mixing them up is the commonest error in hedging questions.' },
      { key: 'Sell forward the currency you will receive, buy forward the currency you must pay; the forward fixes the amount but does not promise a better result than waiting.' }
    ] },

    { id: 'checklist', h: 'A checklist that prevents direction mistakes', los: [0, 1, 2, 3], blocks: [
      { p: 'The arithmetic in these questions is short. Most errors are about direction: a quote upside down, a rate in the wrong place, a period not scaled. Run through the same steps each time, and they take only a few seconds.' },
      { list: [
        '**Say the quote aloud.** "1.0800 dollars per euro." The currency after "per" is the base',
        '**Write the codes of the answer first.** If the question wants GBP/EUR, write GBP over EUR before touching a number',
        '**Cancel the shared currency.** Once on top and once underneath, multiply. On the same side twice, divide',
        '**Check the decimals.** Points on a four-decimal pair are divided by 10,000, on a two-decimal pair by 100',
        '**Check the period.** Is the interest rate or premium for a year or for the days in the contract?',
        '**Put each interest rate where its currency sits.** Price currency’s rate on top, base currency’s rate underneath',
        '**Test the sign.** The higher-rate currency must come out at a forward discount'
      ] },
      { h3: 'Multiply or divide?' },
      { p: 'When you convert an amount, look at which currency you hold. If you hold the base currency, multiply by the quote. If you hold the price currency, divide by it. A quick look at size confirms it: EUR 100 at 1.0800 must be more than 100 dollars, and USD 100 must be fewer than 100 euros.' },
      { table: { caption: 'Converting with USD/EUR = 1.0800', head: ['You hold', 'You want', 'Sum', 'Result'], rows: [
        ['EUR 100 (base)', 'USD', '`100 × 1.0800`', 'USD 108.00'],
        ['USD 100 (price)', 'EUR', '`100 ÷ 1.0800`', 'EUR 92.59']
      ] } },
      { h3: 'One problem from start to finish' },
      { worked: { title: 'Worked example: every step in one question', setup: 'USD/GBP spot is 1.2600 and CHF/USD spot is 0.9000. The franc rate is 1.00% and the pound rate is 4.50% (360-day year). Find the 180-day CHF/GBP forward, its points, and say which currency is at a premium.',
        steps: [
          'Answer wanted: CHF on top, GBP underneath, so francs per pound',
          'Cross rate, with the dollar cancelling: `0.9000 × 1.2600 = 1.1340`',
          'Growth for 180 days: franc `1 + 0.01 × 0.5 = 1.005`, pound `1 + 0.045 × 0.5 = 1.0225`',
          'The franc is on top, so its growth goes on top: `1.1340 × 1.005 ÷ 1.0225 = **1.11459**`',
          'Points: `(1.11459 − 1.1340) × 10,000 = **−194.1**`',
          'Sign test: the pound pays more, so it should be at a discount. The forward is below spot and the pound is the base, so it is',
          'Size, yearly: `(1.11459 ÷ 1.1340 − 1) × 2 = −3.42%`, close to the rate gap of `1.00% − 4.50% = −3.50%`'
        ],
        answer: 'The 180-day forward is 1.11459 francs per pound. The franc is at a forward premium and the pound at a forward discount.' } },
      { h3: 'Wording to watch for' },
      { table: { caption: 'Phrases that change the answer', head: ['The question says', 'What it means'], rows: [
        ['"EUR appreciates by 2% against USD"', 'USD/EUR rises 2%; EUR/USD falls by a little less than 2%'],
        ['"Forward points of −35"', 'Forward below spot, base currency at a discount'],
        ['"Quoted as an annualised premium"', 'Scale to the period before using it'],
        ['"Domestic" and "foreign"', 'Labels that depend on who is speaking. Work with the codes and use the positions in the quote'],
        ['"Closest to"', 'The choices are rounded. Keep full precision to the last step']
      ] } },
      { tip: 'Keep every digit in the calculator until the end. Forward points live in the fourth and fifth decimals, so rounding a growth factor to 1.01 can wipe out the whole answer.' },
      { key: 'Name the base, write the codes, scale the period, put each rate where its currency sits, and check that the higher-rate currency ends up at a discount.' }
    ] }
  ],
  recap: [
    'A/B means units of the price currency A per one unit of the base currency B; inverting the quote is one over the number.',
    'A cross rate joins two quotes through a shared currency: multiply if it cancels, divide if it sits on the same side of both.',
    'A dealer’s cross rate that differs from the implied one allows triangular arbitrage: sell the base currency where it is dear and buy it where it is cheap.',
    'An outright forward is spot plus points (divided by 10,000 for four-decimal pairs, by 100 for two-decimal ones) or spot times one plus the quoted percentage.',
    'If the forward is above spot, the base currency is at a forward premium and the price currency at a forward discount.',
    'To measure the premium or discount of the price currency, divide spot by forward instead of forward by spot.',
    'A home deposit and a foreign deposit hedged with a forward must pay the same, which fixes the forward rate from spot and the two interest rates.',
    'Each interest rate sits where its currency sits: the price currency’s rate on top, the base currency’s underneath, both scaled to the period.',
    'The higher-rate currency trades at a forward discount and the lower-rate currency at a forward premium, by roughly the interest rate gap.',
    'A forward premium is not a forecast, and forwards have been poor predictors of future spot rates.',
    'If the quoted forward is above fair value, sell the base currency forward and buy it spot with borrowed price currency; if it is below, do the reverse.',
    'Given three of spot, forward and the two interest rates, the fourth is implied.',
    'Sell forward the currency you will receive and buy forward the one you must pay; the result is certainty, not a guaranteed gain.'
  ],
  formulas: [
    ['Inverting a quote', 'S_(B/A) = 1 ÷ S_(A/B)'],
    ['Cross rate', 'S_(A/C) = S_(A/B) × S_(B/C)'],
    ['Change in a cross rate', '1 + g_(A/C) = (1 + g_(A/B)) × (1 + g_(B/C))'],
    ['Outright forward from points (four decimals)', 'Forward rate = Spot rate + Forward points ÷ 10,000'],
    ['Forward points (four decimals)', 'Forward points = (F − S) × 10,000'],
    ['Outright forward from a percentage', 'F = S × (1 + Forward percentage)'],
    ['Annualised forward premium on the base currency', 'Annualised premium = (F ÷ S − 1) × (360 ÷ t)'],
    ['No-arbitrage forward rate', 'F_(f/d) = S_(f/d) × (1 + i_f × (t ÷ 360)) ÷ (1 + i_d × (t ÷ 360))'],
    ['Forward rate for T years, annual compounding', 'F_(f/d) = S_(f/d) × ((1 + i_f) ÷ (1 + i_d))^T'],
    ['Forward rate with continuous rates', 'F_(f/d) = S_(f/d) × e^((i_f − i_d) × T)'],
    ['Premium as an interest rate gap', 'F_(f/d) ÷ S_(f/d) − 1 = ((i_f − i_d) × (t ÷ 360)) ÷ (1 + i_d × (t ÷ 360))'],
    ['Hedged return on a foreign deposit', 'Hedged return = S_(f/d) × (1 + i_f × (t ÷ 360)) ÷ F_(f/d) − 1'],
    ['Implied growth in the price currency', '1 + i_f × (t ÷ 360) = (F_(f/d) ÷ S_(f/d)) × (1 + i_d × (t ÷ 360))'],
    ['Implied growth in the base currency', '1 + i_d × (t ÷ 360) = (S_(f/d) ÷ F_(f/d)) × (1 + i_f × (t ÷ 360))']
  ],
  glossary: [
    ['Base currency', 'The currency being priced in a quote, always one unit of it; the lower one in A/B.'],
    ['Price currency', 'The currency the price is stated in; the upper one in A/B.'],
    ['Spot rate', 'The exchange rate for a deal done now, usually settled within two business days.'],
    ['Inverting', 'Turning a quote over so that the other currency becomes the base, by taking one over the rate.'],
    ['Cross rate', 'A rate between two currencies worked out from the rate of each against a shared third currency.'],
    ['Arbitrage', 'A certain profit made without risk or money of your own by buying cheap and selling dear at the same time.'],
    ['Triangular arbitrage', 'Trading round three currencies to profit when a quoted cross rate differs from the implied one.'],
    ['Currency forward contract', 'An agreement today to exchange two currencies on a future date at a rate fixed today.'],
    ['Outright forward rate', 'A forward rate stated in full, not as a gap from spot.'],
    ['Forward points', 'The forward rate minus the spot rate, scaled up to the last decimal place of the usual spot quote.'],
    ['Forward premium', 'The amount by which a currency is worth more in the forward market than in the spot market.'],
    ['Forward discount', 'The amount by which a currency is worth less in the forward market than in the spot market.'],
    ['Covered interest rate parity', 'The no-arbitrage rule that a foreign deposit hedged with a forward pays the same as a home deposit.'],
    ['Implied interest rate', 'The interest rate that must hold in one currency given spot, forward and the other currency’s rate.'],
    ['Hedging', 'Taking a position that removes a risk you already have, such as fixing the rate for a future payment.'],
    ['Money market hedge', 'A hedge built from a loan in one currency, a spot trade and a deposit in the other, equal in effect to a forward.']
  ],
  checks: [
    ['1/1.08', '0.925926'],
    ['1/150', '0.006667'],
    ['1.08*150', '162.00'],
    ['84*1.08', '90.72'],
    ['0.9*1.26', '1.1340'],
    ['147*1.1', '161.70'],
    ['(147*1.1/(150*1.08)-1)*100', '−0.185'],
    ['1.1/1.08', '1.018519'],
    ['(1.1/1.08-1)*100-2', '−0.148'],
    ['(1.1/1.08-1)*100', '1.8519'],
    ['1/1.26', '0.793651'],
    ['1.08/1.26', '0.857143'],
    ['0.9/150', '0.006000'],
    ['150/0.9', '166.67'],
    ['1/162', '0.00617284'],
    ['1/150', '0.00666667'],
    ['1.26/1.08', '1.166667'],
    ['1/162', '0.006173'],
    ['1/189', '0.005291'],
    ['150*1.26', '189.00'],
    ['1.08*1.26', '1.3608'],
    ['1e6*0.87*1.26', '1,096,200'],
    ['1e6*0.87*1.26/1.08', '1,015,000'],
    ['1e6*0.87*1.26/1.08-1e6', '15,000'],
    ['(0.87/(1.08/1.26)-1)*100', '1.5'],
    ['1e6*1.08/1.26', '857,142.86'],
    ['1e6*1.08/1.26/0.85', '1,008,403.36'],
    ['1e6*1.08/1.26/0.85-1e6', '8,403.36'],
    ['(1.08/1.26/0.85-1)*100', '0.84'],
    ['1.08+18/1e4', '1.08180'],
    ['1.08+53.6/1e4', '1.08536'],
    ['1.08+106.4/1e4', '1.09064'],
    ['150-166.7/100', '148.333'],
    ['150-166.7/1e4', '149.983'],
    ['(1.26*1.0125/1.01125-1.26)*1e4', '15.6'],
    ['1.08*(1+.05*30/360)/(1+.03*30/360)', '1.08180'],
    ['1.08*(1+.05*90/360)/(1+.03*90/360)', '1.08536'],
    ['1.08*(1+.05*180/360)/(1+.03*180/360)', '1.09064'],
    ['(1.08*1.05/1.03-1.08)*1e4', '209.7'],
    ['(1.08*(1+.05*30/360)/(1+.03*30/360)-1.08)*1e4', '18.0'],
    ['(1.08*(1+.05*90/360)/(1+.03*90/360)-1.08)*1e4', '53.6'],
    ['(1.08*(1+.05*180/360)/(1+.03*180/360)-1.08)*1e4', '106.4'],
    ['1.26*1.0125/1.01125', '1.26156'],
    ['(1.0125/1.01125-1)*100', '0.1236'],
    ['84*1.01625/1.0125', '84.31'],
    ['(84.31-84)*100', '31'],
    ['(1.0125/1.0075-1)*100', '0.4963'],
    ['(1.00125/1.0125-1)*100', '−1.1111'],
    ['1.08*1.004963', '1.08536'],
    ['150*(1-0.011111)', '148.333'],
    ['(1.025/1.015-1)*100', '0.985'],
    ['1.26*(1+0.005*180/360)', '1.26315'],
    ['1.26*1.005', '1.26630'],
    ['(1.0125/1.0075-1)*400', '1.985'],
    ['1/1.08536', '0.921353'],
    ['(1.0075/1.0125-1)*100', '−0.4938'],
    ['(1.0075/1.0125-1)*400', '−1.975'],
    ['1000*1.08*1.05', '1,134'],
    ['1.08*1.05/1.03', '1.100971'],
    ['5*90/360', '1.25'],
    ['150*1.00125/1.0125', '148.333'],
    ['162*1.00125/1.0075', '160.995'],
    ['148.333*1.08536', '160.995'],
    ['1.05*1.05', '1.1025'],
    ['1.03*1.03', '1.0609'],
    ['1.08*(1.05/1.03)**2', '1.12235'],
    ['(1.08*(1.05/1.03)**2-1.08)*1e4', '423.5'],
    ['Math.exp(0.02)', '1.020201'],
    ['1.08*Math.exp(0.02)', '1.10182'],
    ['1.08*1.05/1.03', '1.10097'],
    ['(1.05/1.03-1)*100', '1.942'],
    ['(1.0125/1.00125-1)*400', '4.49'],
    ['(1.0125/1.0025-1)*400', '3.99'],
    ['(1.0125/1.0075-1)*400', '1.99'],
    ['(1.0125/1.01125-1)*400', '0.49'],
    ['(1.0125/1.01625-1)*400', '-1.48'],
    ['(84.31/84-1)*100', '0.369'],
    ['(84.31/84-1)*400', '1.48'],
    ['1030000*1.12', '1,153,600'],
    ['1080000*1.05', '1,134,000'],
    ['1e6*1.03*1.12-1.08e6*1.05', '19,600'],
    ['1e6*1.0075', '1,007,500'],
    ['1.08e6*1.0125', '1,093,500'],
    ['1.08e6*1.0125/1.08', '1,012,500'],
    ['1e6*(1.0125-1.0075)', '5,000'],
    ['(1.08*1.05/1.12-1)*100', '1.25'],
    ['3*90/360', '0.75'],
    ['1.095/1.08', '1.013889'],
    ['1.095/1.08*1.03', '1.044306'],
    ['(1.095/1.08*1.03-1)*100', '4.431'],
    ['147/150*1.025', '1.0045'],
    ['(147/150*1.025-1)*200', '0.90'],
    ['1.26/1.263*1.0125', '1.010095'],
    ['(1.26/1.263*1.0125-1)*400', '4.04'],
    ['1.09064*1.015/1.025', '1.0800'],
    ['2e6/1.08536', '1,842,707'],
    ['2e6/1.02', '1,960,784'],
    ['2e6/1.08', '1,851,852'],
    ['2e6/1.15', '1,739,130'],
    ['2e6/1.08-2e6/1.08536', '9,145'],
    ['2e6/1.0125', '1,975,308.64'],
    ['2e6/1.0125/1.08', '1,828,989.48'],
    ['2e6/1.0125/1.08*1.0075', '1,842,706.90'],
    ['2e6/1.05/1000', '1904.8'],
    ['2e6/1.11/1000', '1801.8'],
    ['162*1.0025/1.015', '160.005'],
    ['6e7/(162*1.0025/1.015)', '374,988'],
    ['6e7/162', '370,370'],
    ['100/1.08', '92.59'],
    ['1.08+0.004963', '1.084963'],
    ['0.9*1.26*1.005/1.0225', '1.11459'],
    ['(0.9*1.26*1.005/1.0225-1.134)*1e4', '−194.1'],
    ['(1.005/1.0225-1)*200', '−3.42']
  ]
});
