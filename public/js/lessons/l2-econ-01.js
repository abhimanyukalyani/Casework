/* Level II Economics, Learning Module 1: Currency Exchange Rates: Understanding Equilibrium Value.
   Original teaching text written for this site. */
LESSON('r2-econ-01', {
  minutes: 135,
  why: 'Every investor who owns something abroad owns a currency position too, whether they wanted one or not. This chapter teaches you to read and trade currency quotes without losing money on the wrong side of the price, to value a forward contract at any date, and to say what an exchange rate ought to be worth and what might push it away from there. The arithmetic comes back in derivatives and in portfolio management, and the economics comes back whenever you value a company or a bond outside your home country.',
  before: ['r1-econ-07', 'r1-econ-08'],
  outcomes: [
    'Calculate and interpret the bid-offer spread on a spot or forward currency quote, and explain what makes the spread wider or narrower',
    'Spot a triangular arbitrage opportunity from two-way quotes in three currencies and calculate the profit',
    'Explain spot and forward rates, read forward points, and calculate the forward premium or discount on a currency',
    'Calculate the mark-to-market value of a currency forward before it settles',
    'Explain the international parity conditions: covered and uncovered interest rate parity, forward rate parity, purchasing power parity and the international Fisher effect',
    'Describe how the parity conditions fit together and what follows if they all hold at once',
    'Judge how well the current spot rate, the forward rate, purchasing power parity and uncovered interest rate parity forecast future spot rates',
    'Explain the main approaches to estimating the long-run fair value of an exchange rate',
    'Describe the carry trade, its link to uncovered interest rate parity and its risks, and calculate its profit or loss',
    'Explain how current account and capital account flows in the balance of payments move exchange rates',
    'Explain how monetary and fiscal policy affect exchange rates under the Mundell-Fleming, monetary and portfolio balance approaches',
    'Describe why governments intervene in currency markets or impose capital controls, and how well these measures work',
    'Describe the warning signs that tend to appear before a currency crisis'
  ],
  sections: [
    { id: 'quotes', h: 'Reading a currency quote: price currency and base currency', los: [0, 2], blocks: [
      { p: 'An exchange rate is a price, and like any price it has two parts: the thing being priced and the money it is priced in. When a shop says "2 dollars per loaf", the loaf is the thing and dollars are the money. In a currency quote the thing being priced also happens to be money, which is the only reason quotes feel confusing.' },
      { def: ['Base currency and price currency', 'In the quote A/B, B is the **base currency**: the thing being priced, always one unit of it. A is the **price currency**: the money the price is stated in. So USD/EUR = 1.1000 means that 1 euro costs 1.1000 US dollars.'] },
      { p: 'Read the slash as the word "per". USD/EUR is dollars per euro. Banks and news screens often write the same pair the other way round, with no slash or with the base first (they would say "EURUSD at 1.10"). The CFA curriculum uses the A/B form, price currency over base currency, and so does this chapter.' },
      { eg: 'Think of the base currency as the loaf of bread. If USD/EUR rises from 1.10 to 1.20, a euro costs more dollars, just as a loaf going from 2.00 to 2.20 means bread has gone up. The base currency is what has become dearer.' },
      { h3: 'Which currency went up?' },
      { p: 'When the number in an A/B quote rises, the base currency B has **appreciated** and the price currency A has **depreciated**. When the number falls, it is the other way round. The percentage change in the quote is the percentage change in the value of the base currency.' },
      { formula: 'Change in base currency = S_1 ÷ S_0 − 1; Change in price currency = S_0 ÷ S_1 − 1', name: 'Appreciation of each side of a quote', vars: [['S_0', 'the quote at the start, price currency per 1 of base currency'], ['S_1', 'the quote at the end, in the same form']], where: 'To measure the price currency you must turn the quote upside down first, and that is why its formula has the two rates swapped.' },
      { worked: { title: 'Worked example: the same move seen from both sides', setup: 'USD/EUR moves from 1.1000 to 1.1220. By how much has each currency changed in value?',
        steps: [
          'The euro is the base currency, so use the quote as it stands: `1.1220 ÷ 1.1000 − 1 = **2.00%**`',
          'The dollar is the price currency. Its own price is the inverse: 1 dollar bought `1 ÷ 1.1000 = 0.9091` euros and now buys `1 ÷ 1.1220 = 0.8913` euros',
          'Change in the dollar: `1.1000 ÷ 1.1220 − 1 = **−1.96%**`'
        ],
        answer: 'The euro rose 2.00% against the dollar and the dollar fell 1.96% against the euro. The two figures are close but never equal and opposite, because each is measured from a different starting point.' } },
      { trap: 'If a question asks for the change in the price currency and you simply put a minus sign on the change in the base currency, you will land on a wrong answer that is sitting among the choices. Invert first, then take the percentage.' },
      { h3: 'Domestic, foreign and the f/d notation' },
      { p: 'Formulas in this chapter use letters instead of currency codes. We write `S_(f/d)` for the spot rate with currency f as the price currency and currency d as the base. In the parity formulas f is usually described as the foreign currency and d as the domestic one, but nothing depends on whose home it is. What matters is position: **f is on top and prices, d is underneath and is priced.**' },
      { p: 'The **spot rate** is the exchange rate for a deal done now. "Now" in most currency pairs means that the money actually changes hands two business days later, which is the normal settlement time (a few pairs, such as Canadian dollar per US dollar, settle in one). A **forward rate** is agreed now for an exchange on a later date, and we reach it in section 5.' },
      { p: 'Through the chapter we follow Halden Marine, an invented European shipping firm whose treasurer buys and sells currencies, and Oriel Capital, an invented investment fund. All the quotes are made up, but they are built to be consistent with each other.' },
      { tip: 'Before any currency calculation, say the quote aloud as a price: "1.1000 dollars per euro". If the sentence you say does not match what the question asks for, invert before you do anything else.' },
      { key: 'A/B means units of A per one unit of B; when the number goes up, B has appreciated.' }
    ] },

    { id: 'bid-offer', h: 'Two-way prices and the bid-offer spread', los: [0], blocks: [
      { p: 'A dealer never gives you one price. A dealer gives two: a lower one at which the dealer will buy the base currency from you, and a higher one at which the dealer will sell it to you. The first is the **bid** and the second is the **offer** (also called the ask). The gap between them is the dealer’s gross income for standing ready to trade.' },
      { def: ['Bid and offer', 'In the quote USD/EUR 1.1000/1.1004, the dealer bids 1.1000 dollars for each euro it buys and offers euros at 1.1004 dollars each. Both numbers are prices of the base currency, the euro, and both are stated from the dealer’s side.'] },
      { p: 'You, the client, get the worse side every time. If you want to sell euros you receive the bid, 1.1000. If you want to buy euros you pay the offer, 1.1004. A client who buys and sells back at once loses the spread.' },
      { eg: 'It is the airport money-changer’s board, "we buy" and "we sell", only with much smaller gaps. Nobody at the counter would ever pay you the "we sell" price for your notes.' },
      { formula: 'Spread = Offer − Bid; Percentage spread = (Offer − Bid) ÷ Offer', name: 'Bid-offer spread', vars: [['Bid', 'price at which the dealer buys 1 unit of base currency'], ['Offer', 'price at which the dealer sells 1 unit of base currency']], where: 'Spreads are usually spoken of in **pips**. One pip is 0.0001 for pairs quoted to four decimals and 0.01 for pairs quoted to two decimals, such as those priced in Japanese yen.' },
      { worked: { title: 'Worked example: what the spread costs a client', setup: 'The interbank quote for USD/EUR is 1.1000/1.1004. Halden Marine’s own bank quotes it 1.0987/1.1017. Halden sells EUR 2,000,000. What are the two spreads, and what does dealing with its own bank cost compared with the interbank bid?',
        steps: [
          'Interbank spread: `1.1004 − 1.1000 = 0.0004`, which is 4 pips, or `0.0004 ÷ 1.1004 = 0.036%` of the offer',
          'Halden’s bank: `1.1017 − 1.0987 = 0.0030`, which is 30 pips, or `0.0030 ÷ 1.1017 = 0.272%`',
          'Halden is selling the base currency, so it receives the bid of its bank: `2,000,000 × 1.0987 = 2,197,400` dollars',
          'At the interbank bid it would have received `2,000,000 × 1.1000 = 2,200,000` dollars',
          'Difference: `2,200,000 − 2,197,400 = **2,600**` dollars'
        ],
        answer: 'Halden gives up USD 2,600 on this deal by dealing at its own bank’s price. The interbank market is where large banks trade with each other, and most clients cannot reach it directly.' } },
      { h3: 'What makes a spread wide or narrow' },
      { p: 'The spread a client sees is the interbank spread plus whatever the client’s dealer adds. So there are two layers of causes, and exam questions like to test which layer a cause belongs to.' },
      { list: [
        '**The currency pair.** Heavily traded pairs such as dollar against euro, yen or sterling have many buyers and sellers, so dealers can offload a position in moments. Thinly traded pairs carry wider spreads.',
        '**The time of day.** Liquidity is deepest when the London and New York trading days overlap. When both are shut, spreads widen even in major pairs.',
        '**Market volatility.** A dealer who has just bought euros holds them for a while before selling them on. The faster prices move, the greater the risk in that while, and the wider the spread that pays for it. Big data releases and crises widen spreads.',
        '**The size of the deal.** A very large deal is harder to pass on without moving the price, so the dealer asks for more. A very small, retail-sized deal also gets a wide spread, because the fixed cost of handling it is spread over little money.',
        '**The relationship.** A client who brings a lot of business, or who can easily call another bank, gets a tighter price. A client whose creditworthiness is in doubt gets a wider one, because the client might fail before settlement.'
      ] },
      { p: 'The first three set the spread in the interbank market itself. The last two explain why your spread differs from that one.' },
      { h3: 'Forward quotes have wider spreads still' },
      { p: 'A forward quote has a bid and an offer too, and its spread grows with maturity. Three reasons are worth knowing. Longer forwards are traded less, so they are less liquid. The dealer carries the risk that you default for longer. And a long forward is more sensitive to changes in interest rates, so the dealer’s own hedge is riskier.' },
      { trap: 'Do not judge a spread by pips alone when the pairs are quoted on different scales. A spread of 3 pips in JPY/USD at 150.00 is `0.03 ÷ 150.03 = 0.020%`, while 3 pips in USD/EUR at 1.1000 is `0.0003 ÷ 1.1003 = 0.027%`. Compare percentages.' },
      { key: 'The dealer buys the base currency at the bid and sells it at the offer; the client always gets the worse price, and illiquidity, volatility, awkward deal size and doubtful credit all widen the gap.' }
    ] },

    { id: 'cross-rates', h: 'Cross rates with a bid and an offer', los: [0, 1], blocks: [
      { p: 'Dealers do not need to trade every possible pair directly. If you know dollars per euro and yen per dollar, you know yen per euro. A rate worked out from two others through a shared currency is a **cross rate**. With single mid-market prices this is one multiplication. With bids and offers you have to think about who is buying what at each step.' },
      { formula: 'S_(A/C) = S_(A/B) × S_(B/C)', name: 'Cross rate through a common currency', vars: [['S_(A/C)', 'the rate you want, A per 1 of C'], ['S_(A/B)', 'A per 1 of the shared currency B'], ['S_(B/C)', 'B per 1 of C']], where: 'The shared currency must sit once on top and once underneath, so that it cancels like a fraction. If it does not, invert one of the quotes first.' },
      { table: { caption: 'Interbank spot quotes used from here on', head: ['Pair', 'Bid', 'Offer', 'Read as'], rows: [
        ['USD/EUR', '1.1000', '1.1004', 'dollars per euro'],
        ['USD/GBP', '1.2600', '1.2606', 'dollars per pound'],
        ['JPY/USD', '150.00', '150.10', 'yen per dollar']
      ] } },
      { h3: 'Case 1: the shared currency already cancels' },
      { p: 'We want JPY/EUR. The dollar is on top in USD/EUR and underneath in JPY/USD, so it cancels. The bid for JPY/EUR is what you would receive in yen for selling one euro. You sell the euro for dollars at the dealer’s bid, then sell those dollars for yen at the dealer’s bid. Bid times bid. Buying a euro with yen runs the same path at the two offers. Offer times offer.' },
      { worked: { title: 'Worked example: JPY/EUR', setup: 'Use USD/EUR 1.1000/1.1004 and JPY/USD 150.00/150.10.',
        steps: [
          'Bid: `1.1000 × 150.00 = **165.00**`',
          'Offer: `1.1004 × 150.10 = **165.17**`'
        ],
        answer: 'The implied JPY/EUR quote is 165.00/165.17. The spread of 17 pips is about 0.10%, wider in percentage terms than either of the two quotes it came from, because you cross two spreads on the way.' } },
      { h3: 'Case 2: one quote has to be turned over first' },
      { p: 'Now we want GBP/EUR. We have USD/EUR and USD/GBP. The dollar is on top in both, so it does not cancel. Turn USD/GBP into GBP/USD. Here is the step people miss: **when you invert a two-way quote, the bid and the offer swap places.** The new bid is one over the old offer, and the new offer is one over the old bid.' },
      { formula: 'Bid_(B/A) = 1 ÷ Offer_(A/B); Offer_(B/A) = 1 ÷ Bid_(A/B)', name: 'Inverting a two-way quote', vars: [['Bid_(B/A)', 'the bid once the pair is turned over'], ['Offer_(A/B)', 'the offer in the original quote']] },
      { p: 'Why do they swap? A dealer who sells pounds for dollars at 1.2606 is, in the same act, buying dollars with pounds. Selling the pound is buying the dollar. So the dealer’s offer for pounds is the dealer’s bid for dollars, seen upside down.' },
      { worked: { title: 'Worked example: GBP/EUR', setup: 'Use USD/EUR 1.1000/1.1004 and USD/GBP 1.2600/1.2606.',
        steps: [
          'Invert the second quote. GBP/USD bid: `1 ÷ 1.2606 = 0.793273`',
          'GBP/USD offer: `1 ÷ 1.2600 = 0.793651`',
          'Bid for GBP/EUR: `1.1000 × 0.793273 = **0.8726**`',
          'Offer for GBP/EUR: `1.1004 × 0.793651 = **0.8733**`'
        ],
        answer: 'The implied quote is 0.8726/0.8733 pounds per euro. In one step each, that is `1.1000 ÷ 1.2606` for the bid and `1.1004 ÷ 1.2600` for the offer.' } },
      { tip: 'A quick test for any cross rate: the bid must be the lowest number you can make from the four prices and the offer the highest. To make a fraction small, use a small top and a large bottom (`1.1000 ÷ 1.2606`). To make it large, do the opposite.' },
      { trap: 'If your cross rate comes out with the bid above the offer, or with a spread narrower than one of its parts in percentage terms, you have mixed up a bid and an offer. The four prices are the first thing to recheck.' },
      { key: 'Line the quotes up so the shared currency cancels, swap bid and offer if you invert, then multiply bid by bid and offer by offer.' }
    ] },

    { id: 'triangular-arbitrage', h: 'Triangular arbitrage, worked both ways', los: [1], blocks: [
      { p: 'If a dealer quotes a cross rate that does not agree with the other two pairs, you can go round the triangle of three currencies and finish with more than you started with, at no risk. That is **triangular arbitrage**. Finding it takes one comparison: the dealer’s quote against the quote implied by the other two markets.' },
      { p: 'With two-way prices, a small disagreement is not enough. You must be able to buy at one place’s offer and sell at the other place’s bid and still have something left. So the two quotes must not overlap at all.' },
      { table: { caption: 'Comparing a dealer’s quote with the implied cross rate 0.8726/0.8733', head: ['Dealer’s GBP/EUR quote', 'Test', 'What to do'], rows: [
        ['0.8750/0.8755', 'Dealer’s bid 0.8750 is above the implied offer 0.8733', 'Sell euros to the dealer, buy them back in the market'],
        ['0.8715/0.8720', 'Dealer’s offer 0.8720 is below the implied bid 0.8726', 'Buy euros from the dealer, sell them in the market'],
        ['0.8728/0.8738', 'The two ranges overlap', 'Nothing: no arbitrage exists']
      ] } },
      { tip: 'Ask one question: is the base currency too dear or too cheap at the dealer? If the dealer pays too much for euros, bring euros to the dealer. If the dealer sells euros too cheaply, buy euros there.' },
      { worked: { title: 'Worked example 1: the dealer’s euro is too dear', setup: 'A dealer quotes GBP/EUR at 0.8750/0.8755 while the interbank market shows USD/EUR 1.1000/1.1004 and USD/GBP 1.2600/1.2606. Start with EUR 1,000,000.',
        steps: [
          'Sell the euros to the dealer at the dealer’s bid: `1,000,000 × 0.8750 = 875,000` pounds',
          'Sell the pounds for dollars in the interbank market. You are selling the base currency of USD/GBP, so you get the bid: `875,000 × 1.2600 = 1,102,500` dollars',
          'Buy euros with the dollars. You are buying the base currency of USD/EUR, so you pay the offer: `1,102,500 ÷ 1.1004 = 1,001,908.40` euros',
          'Profit: `1,001,908.40 − 1,000,000 = **1,908.40**` euros'
        ],
        answer: 'You make EUR 1,908.40, about 0.19% of the amount traded, with no money at risk provided all three deals are done at the same moment.' } },
      { worked: { title: 'Worked example 2: the dealer’s euro is too cheap', setup: 'Now the dealer quotes GBP/EUR at 0.8715/0.8720. The interbank quotes have not changed. Start with GBP 1,000,000.',
        steps: [
          'Buy euros from the dealer at the dealer’s offer: `1,000,000 ÷ 0.8720 = 1,146,788.99` euros',
          'Sell the euros for dollars at the interbank bid: `1,146,788.99 × 1.1000 = 1,261,467.89` dollars',
          'Buy pounds with the dollars at the interbank offer: `1,261,467.89 ÷ 1.2606 = 1,000,688.47` pounds',
          'Profit: `1,000,688.47 − 1,000,000 = **688.47**` pounds'
        ],
        answer: 'The profit is GBP 688.47. The euro was bought where it was cheap and sold where it was dear, which is the whole of the idea.' } },
      { h3: 'What happens if you go round the wrong way' },
      { p: 'Going round the triangle in the opposite direction does not earn nothing. It loses, because you give up the mispricing and pay three spreads as well. It is worth seeing once, since a wrong-direction figure is a natural distractor.' },
      { worked: { title: 'Worked example 3: the wrong direction in example 1', setup: 'The dealer’s quote is 0.8750/0.8755 again. Start with EUR 1,000,000 but sell the euros in the interbank market first.',
        steps: [
          'Sell euros for dollars at the bid: `1,000,000 × 1.1000 = 1,100,000` dollars',
          'Buy pounds with dollars at the offer: `1,100,000 ÷ 1.2606 = 872,600.35` pounds',
          'Buy euros from the dealer at the dealer’s offer: `872,600.35 ÷ 0.8755 = 996,688.01` euros',
          'Result: `996,688.01 − 1,000,000 = **−3,311.99**` euros'
        ],
        answer: 'You lose EUR 3,311.99. If you finish with less than you began with, reverse the route before you decide that no arbitrage exists.' } },
      { fig: { type: 'flow', title: 'The profitable loop when the dealer’s euro is too dear', steps: [['Start: EUR 1,000,000', 'Sell to the dealer at 0.8750'], ['GBP 875,000', 'Sell in the market at 1.2600'], ['USD 1,102,500', 'Buy euros in the market at 1.1004'], ['End: EUR 1,001,908', 'A gain of EUR 1,908']] } },
      { p: 'In practice gaps like these last for fractions of a second and are taken by computers. Their use to you is different: because arbitrage is so quick, you can trust that quoted cross rates are consistent, and you can compute one that nobody has quoted.' },
      { trap: 'Do not compare mid prices. A dealer’s mid can sit outside the implied range with no arbitrage available, because the two ranges still overlap at the edges. Compare bid with offer.' },
      { key: 'Arbitrage exists only if one quote’s bid is above the other quote’s offer: sell the base currency at the high bid, buy it at the low offer.' }
    ] },

    { id: 'forward-points', h: 'Forward quotes: points, premium and discount', los: [0, 2], blocks: [
      { p: 'A **currency forward** is an agreement made today to exchange two currencies on a set future date at a rate fixed today. No money changes hands at the start. Halden Marine, for instance, knows it will be paid dollars in three months. A forward lets it lock in today the number of euros those dollars will become.' },
      { p: 'Dealers rarely state the forward rate in full. They quote **forward points**: the difference between the forward rate and the spot rate, scaled up so that it relates to the last decimal of the spot quote. For a pair quoted to four decimals, divide the points by 10,000. For a yen pair quoted to two decimals, divide by 100.' },
      { formula: 'Forward rate = Spot rate + Forward points ÷ 10,000', name: 'From points to an all-in forward rate', vars: [['Forward points', 'the dealer’s quote for that maturity; can be negative']], where: 'For pairs quoted to two decimals, such as JPY/USD, divide by 100 instead of 10,000. Add bid points to the spot bid and offer points to the spot offer.' },
      { table: { caption: 'USD/EUR forward points, with spot at 1.1000/1.1004', head: ['Maturity', 'Points (bid/offer)', 'All-in bid', 'All-in offer'], rows: [
        ['30 days', '18.0/18.6', '1.10180', '1.10226'],
        ['90 days', '54.1/55.1', '1.10541', '1.10591'],
        ['180 days', '107.6/109.2', '1.11076', '1.11132'],
        ['360 days', '212.0/215.2', '1.12120', '1.12192']
      ] } },
      { p: 'The points grow roughly in line with time, because they come from the interest rate gap between the two currencies and interest builds up day by day. The spread grows too: 4.6 pips at 30 days, 5.0 at 90 days, 5.6 at 180 days and 7.2 at 360 days. That is the widening of forward spreads described in section 2.' },
      { worked: { title: 'Worked example: locking in a sale of dollars', setup: 'Halden will receive USD 5,000,000 in 90 days and wants euros. Use USD/EUR spot 1.1000/1.1004 and 90-day points 54.1/55.1. How many euros can it lock in?',
        steps: [
          'Halden sells dollars, which means it buys euros, the base currency. It pays the offer',
          'Convert the offer points: `55.1 ÷ 10,000 = 0.00551`',
          'All-in offer: `1.1004 + 0.00551 = 1.10591` dollars per euro',
          'Euros received: `5,000,000 ÷ 1.10591 = **4,521,164**`'
        ],
        answer: 'Halden locks in about EUR 4,521,164. Nothing that happens to the dollar over the next 90 days changes that figure.' } },
      { h3: 'Negative points' },
      { worked: { title: 'Worked example: JPY/USD forward', setup: 'JPY/USD spot is 150.00/150.10 and the 90-day points are −167.5/−165.9. Find the all-in rates.',
        steps: [
          'Yen pairs are quoted to two decimals, so divide the points by 100',
          'Bid: `150.00 − 167.5 ÷ 100 = 150.00 − 1.675 = **148.325**`',
          'Offer: `150.10 − 165.9 ÷ 100 = 150.10 − 1.659 = **148.441**`'
        ],
        answer: 'The 90-day quote is 148.325/148.441. Notice that the forward spread, 0.116, is still wider than the spot spread of 0.10, even though both points are negative.' } },
      { h3: 'Points given as a percentage' },
      { p: 'Sometimes the forward is quoted as a percentage of spot. Then multiply instead of adding: a spot rate of 1.1002 and a 90-day forward quote of 0.4963% mean a forward rate of `1.1002 × (1 + 0.004963) = 1.10566`.' },
      { h3: 'Premium and discount' },
      { p: 'If the forward rate is above the spot rate in an A/B quote, the base currency buys more later than now, and it is said to trade at a **forward premium**. The price currency then trades at a **forward discount**. If the forward is below spot, the base currency is at the discount. In our data the euro is at a premium against the dollar, and the dollar is at a discount against the yen.' },
      { formula: 'Annualised premium = (F ÷ S − 1) × (360 ÷ t)', name: 'Forward premium or discount on the base currency', vars: [['F', 'forward rate, price currency per 1 of base'], ['S', 'spot rate in the same form'], ['t', 'days to the forward date']], where: 'A negative answer is a discount. Leave out the last bracket if the question does not ask for a yearly figure.' },
      { worked: { title: 'Worked example: two premiums on a yearly basis', setup: 'Use mid-market rates. USD/EUR: spot 1.1002, 90-day forward 1.10566. JPY/USD: spot 150.05, 90-day forward 148.3828.',
        steps: [
          'Euro against the dollar: `1.10566 ÷ 1.1002 − 1 = 0.4963%` for 90 days',
          'Per year: `0.4963% × (360 ÷ 90) = **1.985%**` premium',
          'Dollar against the yen: `148.3828 ÷ 150.05 − 1 = −1.1111%` for 90 days',
          'Per year: `−1.1111% × (360 ÷ 90) = **−4.444%**`, a discount'
        ],
        answer: 'Hold on to these two figures. The next section shows that they are almost exactly the gaps between interest rates in the two currencies.' } },
      { trap: 'A forward premium is not a forecast that the currency will rise. It follows from interest rates and arbitrage alone, as you are about to see. Whether it also predicts anything is a separate question, answered in section 11.' },
      { key: 'Forward rate = spot plus scaled points, bid with bid and offer with offer; a forward above spot means the base currency is at a premium.' }
    ] },

    { id: 'covered-parity', h: 'Covered interest rate parity: where forward rates come from', los: [2, 4], blocks: [
      { p: 'Suppose dollars earn 5% and euros earn 3%. Should a euro investor move money into dollars, collect the extra 2%, and use a forward to remove the currency risk? If that worked, everyone would do it, and it would be money for nothing. The forward rate must therefore be set so that the extra 2% is given back exactly. That statement is **covered interest rate parity**.' },
      { def: ['Covered interest rate parity', 'An investment in a foreign money market instrument that is fully hedged with a currency forward must earn the same return as a domestic money market instrument of the same risk and maturity. "Covered" means the currency risk has been removed by the forward.'] },
      { p: 'Here is the reasoning in symbols. Start with 1 unit of the base currency d. Route 1: leave it at home, and after t days it has grown to `1 + i_d × (t ÷ 360)` units of d. Route 2: change it into `S_(f/d)` units of currency f, invest at `i_f`, and sell the proceeds forward for d at `F_(f/d)`. Route 2 is free of risk because every rate is fixed today. So the two routes must end with the same amount of d.' },
      { fig: { type: 'sides', title: 'Two riskless routes from euros today to euros in a year', left: ['Stay in euros', ['Invest EUR 1 at 3.00%', 'End with EUR 1.0300']], right: ['Go through dollars, hedged', ['Change EUR 1 into USD 1.1000', 'Invest at 5.00%: USD 1.1550', 'Sell forward at 1.121359: EUR 1.0300']] } },
      { formula: 'F_(f/d) = S_(f/d) × (1 + i_f × (t ÷ 360)) ÷ (1 + i_d × (t ÷ 360))', name: 'Covered interest rate parity', vars: [['F_(f/d)', 'forward rate, units of f per 1 of d'], ['S_(f/d)', 'spot rate in the same form'], ['i_f', 'yearly interest rate on the price currency f'], ['i_d', 'yearly interest rate on the base currency d'], ['t', 'days to the forward date']], where: 'The interest rate on top belongs to the currency on top. Some currencies, sterling among them, count 365 days in a year instead of 360; use the convention the question gives.' },
      { worked: { title: 'Worked example: building the 90-day forward', setup: 'Mid-market USD/EUR spot is 1.1002. The dollar rate is 5.00% and the euro rate is 3.00%, both on a 360-day year.',
        steps: [
          'Growth in dollars over 90 days: `1 + 0.05 × (90 ÷ 360) = 1.0125`',
          'Growth in euros over 90 days: `1 + 0.03 × (90 ÷ 360) = 1.0075`',
          'Forward: `1.1002 × 1.0125 ÷ 1.0075 = **1.10566**`',
          'In points: `(1.10566 − 1.1002) × 10,000 = 54.6`, the middle of the 54.1/55.1 quote in section 5'
        ],
        answer: 'The dealer’s points were never an opinion about the euro. They are the interest rate gap turned into a price.' } },
      { h3: 'What it says about premiums' },
      { p: 'Take the formula, divide by spot and subtract 1, and you get the premium. For short periods it is very close to the plain difference in interest rates.' },
      { formula: '(F_(f/d) − S_(f/d)) ÷ S_(f/d) ≈ (i_f − i_d) × (t ÷ 360)', name: 'The premium is roughly the interest rate gap', vars: [['i_f − i_d', 'rate on the price currency minus rate on the base currency']] },
      { p: 'The dollar pays 2 points more than the euro, and the euro stood at a yearly premium of 1.985%. The dollar pays 4.5 points more than the yen (5.00% against 0.50%), and the dollar stood at a yearly discount of 4.444%.' },
      { p: 'So the rule to carry around is this: **the currency with the higher interest rate trades at a forward discount, and the one with the lower rate trades at a premium.** You earn more interest in the high-rate currency and give it back on the forward.' },
      { eg: 'Two car parks charge the same for a day, but one has a low entry fee and a high hourly rate and the other the reverse. The mix differs, and the total does not. A high-yield currency pays you more by the hour and charges you at the exit.' },
      { h3: 'What happens when it fails: covered interest arbitrage' },
      { worked: { title: 'Worked example: the forward is too high', setup: 'Spot USD/EUR is 1.1000 and one-year rates are 5.00% (dollar) and 3.00% (euro). The fair forward is `1.1000 × 1.05 ÷ 1.03 = 1.121359`. A dealer will trade one-year forwards at 1.1300. Show the arbitrage, ignoring spreads.',
        steps: [
          'The forward euro is too dear, so sell euros forward. To have euros to deliver, buy them today and hold them',
          'Borrow USD 1,100,000 at 5.00%. In a year you owe `1,100,000 × 1.05 = 1,155,000` dollars',
          'Buy `1,100,000 ÷ 1.1000 = 1,000,000` euros and invest at 3.00%, which grows to `1,000,000 × 1.03 = 1,030,000` euros',
          'Today, also sell EUR 1,030,000 forward at 1.1300. In a year this brings `1,030,000 × 1.1300 = 1,163,900` dollars',
          'Repay the loan: `1,163,900 − 1,155,000 = **8,900**` dollars'
        ],
        answer: 'The profit is USD 8,900 on none of your own money. As traders do this, they push the forward down and spot up until the gap has gone.' } },
      { worked: { title: 'Worked example: the forward is too low', setup: 'Same market, but the dealer’s one-year forward is 1.1150, below the fair 1.121359.',
        steps: [
          'The forward euro is too cheap, so buy euros forward and sell them today',
          'Borrow EUR 1,000,000 at 3.00%. In a year you owe `1,000,000 × 1.03 = 1,030,000` euros',
          'Sell them for `1,000,000 × 1.1000 = 1,100,000` dollars and invest at 5.00%, which grows to `1,100,000 × 1.05 = 1,155,000` dollars',
          'Buy the EUR 1,030,000 you will owe forward at 1.1150, at a cost of `1,030,000 × 1.1150 = 1,148,450` dollars',
          'What is left: `1,155,000 − 1,148,450 = **6,550**` dollars'
        ],
        answer: 'The profit is USD 6,550. The rule is the same in both directions: sell whatever is too dear in the forward market, buy whatever is too cheap, and use the two deposit markets to carry the position until then.' } },
      { h3: 'Does it hold?' },
      { p: 'Of all the parity conditions this is the only one enforced by riskless arbitrage, so it holds closely in normal times, provided money can move freely and the two deposits carry the same credit risk. In the 2007 to 2009 financial crisis, and at times since, small but lasting gaps appeared (traders call the gap the cross-currency basis), because banks faced funding stress and balance sheet limits and could not do the trade in unlimited size.' },
      { trap: 'Which interest rate goes on top? The price currency’s, always. With JPY/USD, the yen rate goes on top. If you put the rates the wrong way round, the forward lands on the wrong side of spot, so finish with a sense check: the high-rate currency must be at a discount.' },
      { key: 'Covered interest rate parity fixes the forward rate by arbitrage, and it puts the high-interest-rate currency at a forward discount.' }
    ] },

    { id: 'mark-to-market', h: 'The value of a forward contract before it settles', los: [3], blocks: [
      { p: 'On the day a fair forward is signed it is worth nothing to either side. After that, spot rates and interest rates move, new forwards are struck at other rates, and your old contract is locked in at a rate nobody would offer today. The difference is its **mark-to-market value**: the profit or loss you would take if you closed it now.' },
      { p: 'You find it by imagining the exit. If you are due to buy pounds, you exit by agreeing today to sell the same number of pounds on the same date. The pounds in and the pounds out cancel. All that is left is the gap between the two rates, times the size, in the price currency, on the settlement date. Because that money arrives later, you discount it to today.' },
      { formula: 'V = (F_new − F_0) × Contract size ÷ (1 + i_f × (t ÷ 360))', name: 'Mark-to-market value of a forward, for the side that is long the base currency', vars: [['V', 'value today, in the price currency'], ['F_new', 'forward rate available today for the original settlement date'], ['F_0', 'forward rate in the contract'], ['Contract size', 'amount of base currency'], ['i_f', 'yearly interest rate on the price currency'], ['t', 'days left to settlement']], where: 'For the side that is short the base currency, use `F_0 − F_new`.' },
      { list: [
        '**Step 1: decide which way you exit.** Long the base currency means you must sell it, so you use the bid. Short the base currency means you must buy it back, so you use the offer.',
        '**Step 2: build today’s all-in forward rate** for the days that are left, not for the original maturity. Use today’s spot and today’s points.',
        '**Step 3: take the gap in rates times the contract size.** This is the gain or loss on the settlement date, in the price currency.',
        '**Step 4: discount it** at the price currency’s interest rate for the days that are left.'
      ] },
      { worked: { title: 'Worked example: Oriel is long pounds', setup: 'Three months ago Oriel Capital bought GBP 10,000,000 six months forward at USD/GBP 1.2620. There are 90 days left. Today spot is 1.2702/1.2706, the 90-day points are 30.0/34.0, and the 90-day dollar rate is 4.80% a year. What is the contract worth?',
        steps: [
          'Oriel is long pounds, the base currency. To close, it sells pounds, so it gets the bid',
          'Today’s 90-day bid: `1.2702 + 30.0 ÷ 10,000 = 1.2732`',
          'Gap: `1.2732 − 1.2620 = 0.0112` dollars per pound, in Oriel’s favour',
          'Gain on the settlement date: `0.0112 × 10,000,000 = 112,000` dollars',
          'Discount for 90 days: `112,000 ÷ (1 + 0.048 × (90 ÷ 360)) = 112,000 ÷ 1.012 = **110,671.94**` dollars'
        ],
        answer: 'The contract is an asset worth USD 110,671.94 to Oriel and a liability of about the same size to the dealer.' } },
      { fig: { type: 'timeline', title: 'Oriel’s pounds cancel at settlement, and only dollars remain', from: 0, to: 6, unit: 'Month', flows: [[3, 'exit', 'sell forward at 1.2732'], [6, '+112,000', 'dollars, net']], note: 'At month 6 Oriel buys GBP 10,000,000 at 1.2620 and sells them at 1.2732.' } },
      { worked: { title: 'Worked example: a short position that has lost money', setup: 'Halden owes a Japanese shipyard yen, so it sold USD 5,000,000 against yen 90 days forward at 148.325, the bid from section 5. Thirty days later there are 60 days left, JPY/USD spot is 151.20/151.30, the 60-day points are −114.0/−112.4, and the yen interest rate is 0.50%.',
        steps: [
          'Halden is short dollars, the base currency. To close, it buys dollars, so it pays the offer',
          'Today’s 60-day offer: `151.30 − 112.4 ÷ 100 = 150.176`',
          'Halden sold at 148.325 and must buy back at 150.176: `148.325 − 150.176 = −1.851` yen per dollar',
          'Loss on the settlement date: `−1.851 × 5,000,000 = −9,255,000` yen',
          'Discount for 60 days at the yen rate: `−9,255,000 ÷ (1 + 0.005 × (60 ÷ 360)) = **−9,247,294**` yen'
        ],
        answer: 'The contract is worth minus JPY 9,247,294 to Halden. That is not a mistake by the treasurer. The dollars Halden holds to pay the shipyard are worth more yen than before, and the two moves offset each other.' } },
      { trap: 'Four slips are common here: using the spot rate instead of the forward for the days left; using the points for the original maturity; taking the wrong side of the quote; and discounting at the base currency’s rate. The gain is in the price currency, so the price currency’s rate discounts it.' },
      { tip: 'Selling back at a higher rate than you bought is a gain, buying back at a higher rate than you sold is a loss. Settle the sign with that sentence before touching the calculator.' },
      { key: 'Value of a forward = the locked-in gap between today’s forward for the days left and the contract rate, times size, discounted at the price currency’s interest rate.' }
    ] },

    { id: 'uncovered-parity', h: 'Uncovered interest rate parity and forward rate parity', los: [4], blocks: [
      { p: 'Now take away the hedge. A euro investor puts money in dollars at 5% and leaves the currency risk open. Nothing is locked in, so arbitrage cannot help. But we can ask what the investor would have to believe about the spot rate to be indifferent between staying at home and going abroad. **Uncovered interest rate parity** says that the market’s belief is exactly that.' },
      { def: ['Uncovered interest rate parity', 'The expected return on an unhedged foreign money market investment equals the return on a comparable domestic one. So the expected change in the spot rate equals the interest rate difference, and the high-yield currency is expected to depreciate.'] },
      { formula: 'E(S_(f/d)) = S_(f/d) × (1 + i_f) ÷ (1 + i_d); Expected change in S_(f/d) ≈ i_f − i_d', name: 'Uncovered interest rate parity over one year', vars: [['E(S_(f/d))', 'spot rate expected in one year'], ['S_(f/d)', 'spot rate today'], ['i_f', 'one-year rate on the price currency'], ['i_d', 'one-year rate on the base currency']], where: 'The approximate form is the one to use for quick reasoning. A rise in `S_(f/d)` is an appreciation of the base currency d.' },
      { worked: { title: 'Worked example: what a euro investor needs to believe', setup: 'Spot USD/EUR is 1.1000, one-year rates are 5.00% in dollars and 3.00% in euros. What spot rate does uncovered parity expect in one year, and what does the euro investor earn if it comes true?',
        steps: [
          'Quick form: `5.00% − 3.00% = 2.00%`. The euro, the low-yield currency, is expected to rise by about 2%',
          'Exact form: `1.1000 × 1.05 ÷ 1.03 = **1.121359**`, a rise of `1.05 ÷ 1.03 − 1 = 1.94%`',
          'The investor turns EUR 1 into `1.1000` dollars, which grows to `1.1000 × 1.05 = 1.1550` dollars',
          'Changed back at the expected rate: `1.1550 ÷ 1.121359 = 1.0300` euros, a return of `**3.00%**`'
        ],
        answer: 'The extra 2% of dollar interest is eaten by the fall in the dollar, and the investor earns 3.00%, the same as at home. If the euro does not rise, the investor beats home; if it rises further, the investor would have done better to stay.' } },
      { h3: 'Why it rests on an assumption that covered parity does not need' },
      { p: 'The unhedged investor bears risk and, according to uncovered parity, is paid nothing for it. That is only reasonable if investors are **risk-neutral**: they care about the expected return and not about how uncertain it is. Real investors are not like that. They ask for a risk premium, and the premium changes with the mood of markets. This is the first reason to doubt that uncovered parity will hold, and in the short run it generally does not.' },
      { eg: 'A risk-neutral person would be equally happy with a certain 100 and with a coin toss for 0 or 200. Most people prefer the certain 100 and would only toss the coin if you improved the odds. Uncovered parity assumes that nobody asks you to improve the odds.' },
      { h3: 'Forward rate parity' },
      { p: 'Put the two results side by side. Covered parity says the forward rate is `S_(f/d) × (1 + i_f) ÷ (1 + i_d)`. Uncovered parity says the expected spot rate is that same expression. If both hold, the forward rate **is** the expected future spot rate. This third statement is called **forward rate parity**.' },
      { formula: 'F_(f/d) = E(S_(f/d))', name: 'Forward rate parity', vars: [['F_(f/d)', 'forward rate for a future date'], ['E(S_(f/d))', 'spot rate the market expects on that date']], where: 'It holds only if covered and uncovered interest rate parity both hold.' },
      { def: ['Unbiased predictor', 'A forecast that is right on average: it is too high about as often as it is too low, so its errors average out to zero. Unbiased does not mean accurate. Any single forecast can be far off.'] },
      { p: 'If forward rate parity held, the forward would be an unbiased predictor of the future spot rate. The forward in our example is 1.121359. Even if that is the right average, the spot rate a year from now may easily be 1.03 or 1.22. Studies find that it is not even right on average, for the reason just given: uncovered parity fails, so forward rate parity fails with it.' },
      { table: { caption: 'Covered and uncovered parity compared', head: ['', 'Covered', 'Uncovered'], rows: [
        ['Currency risk', 'Removed with a forward', 'Left open'],
        ['What it pins down', 'The forward rate', 'The expected spot rate'],
        ['What enforces it', 'Riskless arbitrage', 'Beliefs of risk-neutral investors'],
        ['High-yield currency', 'Trades at a forward discount', 'Is expected to depreciate'],
        ['Evidence', 'Holds closely in normal markets', 'Fails in the short run, does better over long horizons']
      ] } },
      { trap: 'Uncovered parity runs against most people’s instinct. A high interest rate feels like a reason for a currency to rise. Under uncovered parity the high-yield currency is the one expected to **fall**. If the question says "assume uncovered interest rate parity holds", put your instinct aside.' },
      { key: 'Uncovered parity expects the high-yield currency to depreciate by the interest rate gap; add covered parity and the forward becomes the expected spot rate.' }
    ] },

    { id: 'ppp', h: 'Purchasing power parity', los: [4], blocks: [
      { p: 'The parities so far linked exchange rates to interest rates. This one links them to the prices of goods. The starting idea is the **law of one price**: the same good should cost the same everywhere once you convert the prices into one currency. If a bicycle is cheaper in one country, traders buy it there and sell it in the other until the prices meet.' },
      { h3: 'Absolute purchasing power parity' },
      { p: 'Apply the law of one price to a whole basket of goods instead of a bicycle. The exchange rate should then equal the ratio of the two price levels. This is **absolute purchasing power parity**, or absolute PPP.' },
      { formula: 'S_(f/d) = P_f ÷ P_d', name: 'Absolute purchasing power parity', vars: [['P_f', 'price of the basket in country f, in currency f'], ['P_d', 'price of the same basket in country d, in currency d']] },
      { worked: { title: 'Worked example: a basket on both sides of the Atlantic', setup: 'A basket of goods costs USD 130 in the United States and EUR 100 in the euro area. The market rate is USD/EUR 1.1000.',
        steps: [
          'PPP rate: `130 ÷ 100 = 1.3000` dollars per euro',
          'Market rate against PPP rate: `1.1000 ÷ 1.3000 − 1 = **−15.4%**`'
        ],
        answer: 'By this measure the euro is undervalued by 15.4%. A dollar changed into euros buys more goods than it does at home.' } },
      { p: 'Absolute PPP rarely holds. Goods cost money to move, tariffs and quotas get in the way, and many things cannot be traded at all (a haircut, a flat, a restaurant meal). On top of that, countries build their price indexes from different baskets with different weights, so even with free trade the ratio of two indexes would not equal the exchange rate.' },
      { h3: 'Relative purchasing power parity' },
      { p: 'Suppose transport costs and different baskets do keep price levels apart, but that these obstacles stay about the same over time. Then levels need not match, but **changes** should. If prices in f rise faster than prices in d, currency f should lose value against d at the same pace. That is **relative PPP**, and it is the version used most.' },
      { formula: 'S_1 ÷ S_0 = (1 + π_f) ÷ (1 + π_d); Change in S_(f/d) ≈ π_f − π_d', name: 'Relative purchasing power parity', vars: [['S_0, S_1', 'exchange rate f/d at the start and end of the period'], ['π_f', 'inflation in the price currency’s country'], ['π_d', 'inflation in the base currency’s country']], where: 'Over n years raise the ratio on the right to the power n.' },
      { eg: 'Two inflating balloons side by side: it does not matter which one started bigger. If one grows by 5% and the other by 2%, the first gains 3% on the second. Relative PPP compares the growth and leaves the starting sizes alone.' },
      { h3: 'Ex ante purchasing power parity' },
      { p: 'Relative PPP looks at inflation that has actually happened. The **ex ante** version ("before the event") puts expected inflation in its place: the expected change in the spot rate equals the difference in expected inflation. It is the same formula with an expectation on both sides, and it is the version that ties in with the other parities, which are also about expectations.' },
      { formula: 'Expected change in S_(f/d) ≈ π_f^e − π_d^e', name: 'Ex ante purchasing power parity', vars: [['π_f^e', 'expected inflation in country f'], ['π_d^e', 'expected inflation in country d']] },
      { worked: { title: 'Worked example: the PPP forecast for one year and for ten', setup: 'USD/EUR is 1.1000. Expected inflation is 3.2% a year in the United States and 1.2% in the euro area.',
        steps: [
          'Quick form: `3.2% − 1.2% = 2.0%` a year in favour of the euro',
          'One year, exact: `1.1000 × 1.032 ÷ 1.012 = **1.1217**`',
          'Ten years: `(1.032 ÷ 1.012)^10 = 1.216163`',
          'So the ten-year forecast is `1.1000 × 1.216163 = **1.3378**`'
        ],
        answer: 'Over one year the inflation gap moves the rate by about 2%, which ordinary market noise can swamp in a week. Over ten years it moves it by nearly 22%, which is hard to swamp. That is why PPP is useful at long horizons and nearly useless at short ones.' } },
      { h3: 'The real exchange rate' },
      { p: 'If you strip price levels out of the exchange rate, you are left with the **real exchange rate**. It tells you how many foreign baskets one domestic basket can be exchanged for, and so how competitive a country is.' },
      { formula: 'q_(f/d) = S_(f/d) × P_d ÷ P_f', name: 'Real exchange rate', vars: [['q_(f/d)', 'real value of the base currency d in terms of f'], ['P_d', 'price level in country d'], ['P_f', 'price level in country f']], where: 'A rise in `q_(f/d)` means that d has appreciated in real terms: its goods have become dearer compared with f’s.' },
      { worked: { title: 'Worked example: did the euro really appreciate?', setup: 'Over a year USD/EUR goes from 1.1000 to 1.1200. Price indexes start at 100 in both areas and end at 103.2 in the United States and 101.2 in the euro area.',
        steps: [
          'Nominal change: `1.1200 ÷ 1.1000 − 1 = 1.82%`',
          'Real rate at the start: `1.1000 × 100 ÷ 100 = 1.1000`',
          'Real rate at the end: `1.1200 × 101.2 ÷ 103.2 = 1.0983`',
          'Real change: `1.0983 ÷ 1.1000 − 1 = **−0.16%**`'
        ],
        answer: 'In nominal terms the euro gained 1.82%. In real terms it barely moved, because American prices rose about 2 points faster. If relative PPP holds exactly, the real exchange rate never changes at all.' } },
      { trap: 'Keep the versions apart. Absolute PPP is about price **levels**, relative PPP about **actual inflation**, ex ante PPP about **expected inflation**. A question that gives you basket prices wants the first; one that gives you inflation forecasts wants the third.' },
      { key: 'PPP says the currency of the country with higher inflation loses value at the pace of the inflation gap; it is a slow, long-run pull, not a short-run forecast.' }
    ] },

    { id: 'fisher-links', h: 'The Fisher effects and how all the parities fit together', los: [4, 5], blocks: [
      { p: 'One link is still missing: the one between interest rates and inflation. Lenders care about what their money will buy. If they want to be 1.8% better off in goods and they expect prices to rise by 3.2%, they will ask for about 5% interest. That is the **Fisher effect**.' },
      { formula: 'i ≈ r + π^e; 1 + i = (1 + r) × (1 + π^e)', name: 'The Fisher effect', vars: [['i', 'nominal interest rate, the one that is quoted'], ['r', 'real interest rate, in terms of goods'], ['π^e', 'expected inflation']] },
      { p: 'Now add an assumption about real rates. If capital moves freely, it goes wherever the real return is highest, until real returns are equal everywhere. This is **real interest rate parity**: the real rate in f equals the real rate in d. When real rates are equal, the only thing that can make nominal rates differ is expected inflation.' },
      { formula: 'i_f − i_d ≈ π_f^e − π_d^e', name: 'The international Fisher effect', vars: [['i_f − i_d', 'difference in nominal interest rates'], ['π_f^e − π_d^e', 'difference in expected inflation']], where: 'It needs real interest rate parity. If one country has to pay a risk premium, its real rate is higher and the equation breaks.' },
      { worked: { title: 'Worked example: testing the international Fisher effect', setup: 'Dollar and euro interest rates are 5.00% and 3.00%, and expected inflation is 3.2% and 1.2%.',
        steps: [
          'Dollar real rate: `5.00% − 3.2% = 1.8%`',
          'Euro real rate: `3.00% − 1.2% = 1.8%`, the same, so real interest rate parity holds',
          'Nominal gap: `5.00% − 3.00% = 2.0%`. Inflation gap: `3.2% − 1.2% = 2.0%`'
        ],
        answer: 'The nominal gap is explained entirely by the inflation gap. (With the exact formula the two real rates are 1.74% and 1.78%. The tiny difference is only the rounding built into the approximate form.)' } },
      { h3: 'The whole web on one page' },
      { p: 'Look at the numbers we have collected for dollars and euros. The interest rate gap is 2%. The forward premium on the euro is about 2%. The expected rise of the euro is about 2%. The expected inflation gap is 2%. When every parity holds, all four are the same number. Each parity condition is simply a line joining two of the four.' },
      { table: { caption: 'Four quantities, and the condition that joins each pair', head: ['Condition', 'Joins', 'In our data'], rows: [
        ['Covered interest rate parity', 'Interest rate gap and forward premium', '2.0% and 2.0%'],
        ['Uncovered interest rate parity', 'Interest rate gap and expected change in spot', '2.0% and 2.0%'],
        ['Forward rate parity', 'Forward premium and expected change in spot', '2.0% and 2.0%'],
        ['Ex ante PPP', 'Expected inflation gap and expected change in spot', '2.0% and 2.0%'],
        ['International Fisher effect', 'Interest rate gap and expected inflation gap', '2.0% and 2.0%']
      ] } },
      { p: 'The links are not independent, and the exam likes to test which ones follow from others:' },
      { list: [
        '**Covered plus uncovered parity gives forward rate parity.** Both say that something equals the interest rate gap, so the two somethings equal each other.',
        '**Ex ante PPP plus the international Fisher effect gives uncovered parity.** The inflation gap equals the expected currency move and also equals the interest rate gap, so those two are equal.',
        '**Uncovered parity plus ex ante PPP gives real interest rate parity.** If the currency move offsets both the interest gap and the inflation gap, there is no room for real rates to differ.',
        '**Break one link and another must break.** If uncovered parity fails while covered parity holds, forward rate parity has to fail as well.'
      ] },
      { fig: { type: 'flow', title: 'From expected inflation to the forward rate, one parity at a time', steps: [['Expected inflation gap: 2%', 'International Fisher effect'], ['Interest rate gap: 2%', 'Covered interest rate parity'], ['Forward premium: 2%', 'Forward rate parity'], ['Expected change in spot: 2%', 'Ex ante PPP leads back to the start']] } },
      { h3: 'What a world with every parity would be like' },
      { p: 'If all the conditions held at every moment, an investor could not earn anything extra by moving money across borders. A higher yield would always be cancelled by a weaker currency. Real returns would be the same everywhere, and the choice of currency would not matter for expected return. Currency would then be only a source of risk. Real markets are not like this in the short run, which is why active currency management exists.' },
      { trap: 'Real interest rate parity and the international Fisher effect are close relatives, not the same thing. The first says real rates are equal. The second is what follows for nominal rates once that is true. Differences in real rates, caused for example by country risk, break both.' },
      { key: 'If every parity held, the interest gap, the forward premium, the expected inflation gap and the expected currency move would all be the same number, and no currency would offer an extra return.' }
    ] },

    { id: 'forecasting', h: 'Do the parities hold, and can they forecast?', los: [5, 6], blocks: [
      { p: 'A parity condition can be a good piece of logic and a poor forecast. This section takes the four usual candidates for a forecast of the future spot rate, puts them side by side on our data, and says what the evidence shows about each.' },
      { table: { caption: 'Four forecasts of USD/EUR in one year, from spot of 1.1000', head: ['Method', 'Forecast', 'What it uses'], rows: [
        ['Current spot rate', '1.1000', 'Today’s price, and nothing else'],
        ['Forward rate', '1.1214', 'Covered parity: 5.00% and 3.00%'],
        ['Uncovered parity', '1.1214', 'The same interest rates'],
        ['Relative PPP', '1.1217', 'Expected inflation of 3.2% and 1.2%']
      ] } },
      { h3: 'The current spot rate' },
      { p: 'The simplest forecast says that the best guess for tomorrow is today. It amounts to treating the exchange rate as a **random walk**: each move is unpredictable from what is known now. It sounds lazy, yet over horizons up to about a year, researchers have found it very hard to build an economic model that reliably beats it. So for short horizons the current spot rate is a respectable forecast.' },
      { h3: 'The forward rate and uncovered parity' },
      { p: 'As long as covered parity holds, these are the same forecast, because both come from the interest rate gap. The evidence against them is strong in the short and medium run. High-yield currencies do not, on average, fall by as much as the interest gap says, and in many periods they have risen.' },
      { p: 'The pattern is known as **forward rate bias**: the forward consistently predicts too much weakness for the high-yield currency. The bias is what the carry trade in section 13 tries to earn.' },
      { p: 'Over long horizons, several years and more, uncovered parity does better. And it does better where interest differences come from large and lasting inflation differences, because then PPP is pulling the same way.' },
      { h3: 'Purchasing power parity' },
      { p: 'PPP fails badly over months and even years. Exchange rates move by 10% in a year with no matching move in relative prices. But the gaps do tend to close, slowly: published estimates commonly suggest that half of a gap from PPP takes several years to disappear. So PPP is a poor trading signal and a useful anchor for a five- or ten-year view.' },
      { table: { caption: 'Which condition holds, and when it is useful', head: ['Condition', 'Short run', 'Long run', 'Use'], rows: [
        ['Covered interest rate parity', 'Holds closely', 'Holds closely', 'Pricing forwards'],
        ['Uncovered interest rate parity', 'Fails', 'Better support', 'A baseline to depart from'],
        ['Forward rate parity', 'Fails, forward is biased', 'Better support', 'The hedge rate, not a forecast'],
        ['Relative PPP', 'Fails', 'Reasonable support', 'Long-run anchor'],
        ['International Fisher effect', 'Mixed', 'Reasonable support', 'Splitting yields into real and inflation']
      ] } },
      { eg: 'PPP is like a dog on a long, stretchy lead. The dog (the exchange rate) runs all over the park, and from one minute to the next the owner’s position tells you little about where it will go. After an hour, you will find it near the owner.' },
      { worked: { title: 'Worked example: choosing a forecast for the job', setup: 'Three people at Oriel Capital need a USD/EUR forecast. A trader needs one month, a treasurer needs a hedging rate for one year, and a strategist needs a ten-year assumption for a pension client.',
        steps: [
          'One month: no parity adds anything over noise at this horizon, so the current spot rate, 1.1000, is the sensible central case',
          'One year, to hedge: the forward of 1.1214 is the rate that can actually be locked in. It is used as a price here, and nobody needs to believe that it is a forecast',
          'Ten years: relative PPP gives 1.3378, computed in section 9, and at that horizon the inflation gap is a real force'
        ],
        answer: 'The same pair, three horizons, three different answers, and each one is the right tool for its horizon.' } },
      { tip: 'If the question says "short term", think random walk. If it says "long term", think PPP. If it says "arbitrage" or "hedged", think covered parity.' },
      { trap: 'A statement such as "the forward rate is a biased predictor, so covered interest rate parity does not hold" is wrong. The bias comes from the failure of **uncovered** parity. Covered parity can hold perfectly at the same time.' },
      { key: 'Covered parity holds and prices forwards; uncovered parity and PPP are weak in the short run and gain strength over years; at short horizons today’s spot rate is hard to beat.' }
    ] },

    { id: 'fair-value', h: 'Estimating the long-run fair value of a currency', los: [7], blocks: [
      { p: 'PPP gives one answer to the question "what should this currency be worth?", but it looks at prices alone. A country can have sensible prices and still be borrowing from foreigners at a pace that cannot go on.' },
      { p: 'Richer approaches ask what level of the **real effective exchange rate** (the real rate against a trade-weighted group of partners) would be consistent with a healthy economy at home and abroad. The International Monetary Fund has long used three complementary methods of this sort.' },
      { h3: 'The macroeconomic balance approach' },
      { p: 'Estimate how far the exchange rate must move to bring the current account from its expected medium-term level to its sustainable, or "equilibrium", level. The equilibrium current account is estimated from features of the economy such as age structure, growth and the government’s budget. The gap between the two, divided by how strongly the current account reacts to the exchange rate, gives the misalignment.' },
      { h3: 'The external sustainability approach' },
      { p: 'Estimate how far the exchange rate must move to keep the country’s net foreign debt (or net foreign assets) steady as a share of GDP at a level considered safe. This one does not need a theory of what drives saving and investment. It needs only arithmetic: a debt ratio stays steady if the debt grows no faster than GDP.' },
      { h3: 'The reduced-form econometric approach' },
      { p: 'Skip the current account altogether. Use statistics to estimate the usual relationship between the real exchange rate and its fundamentals, such as net foreign assets, the **terms of trade** (export prices relative to import prices) and productivity compared with partners. Put today’s fundamentals into the estimated equation and read off an equilibrium rate. Compare it with the actual rate.' },
      { table: { caption: 'Three routes to a long-run fair value', head: ['Approach', 'The question it asks', 'Main input'], rows: [
        ['Macroeconomic balance', 'What rate brings the current account to its equilibrium?', 'Estimated equilibrium current account'],
        ['External sustainability', 'What rate keeps foreign debt steady relative to GDP?', 'Target debt ratio and growth'],
        ['Reduced-form econometric', 'What rate do today’s fundamentals usually go with?', 'Statistical history of the real rate']
      ] } },
      { worked: { title: 'Worked example: external sustainability for Norland', setup: 'Norland is an invented country whose currency is the norl. Its net foreign debt is 40% of GDP, its GDP grows 5% a year in nominal terms, and it runs a current account deficit of 4% of GDP. Its current account improves by about 0.2% of GDP for each 1% real depreciation. How overvalued is the norl?',
        steps: [
          'Debt that keeps pace with GDP may grow 5% a year. Last year’s debt is worth `0.40 ÷ 1.05 = 38.095%` of this year’s GDP',
          'So the deficit that keeps the ratio at 40% is `40% − 38.095% = 1.905%` of GDP',
          'Gap to close: `4% − 1.905% = 2.095%` of GDP',
          'Real depreciation needed: `2.095 ÷ 0.2 = **10.5%**`'
        ],
        answer: 'By this approach the norl is overvalued by roughly 10.5% in real terms. If the deficit stayed at 4%, the debt ratio would keep climbing, towards `4% × 1.05 ÷ 0.05 = 84%` of GDP.' } },
      { p: 'The three methods often disagree, sometimes even on whether a currency is cheap or dear, because each looks at a different part of the economy and each depends on estimated numbers. That is why analysts look at them as a group, and why a fair value should be given as a range and never as a point.' },
      { eg: 'Valuing a house by its rental income, by its rebuilding cost and by nearby sales gives three figures. When they agree you can be fairly confident. When they do not, the spread between them tells you how little you know.' },
      { trap: 'A currency can stay far from its long-run fair value for years. A fair value estimate tells you the direction of a slow pull. It is not a signal of when anything will happen, and an answer that uses it to time a one-month trade is wrong.' },
      { key: 'Macroeconomic balance targets an equilibrium current account, external sustainability targets a steady foreign debt ratio, and the econometric approach reads fair value from fundamentals; all three are long-run guides.' }
    ] },

    { id: 'carry-trade', h: 'The carry trade: profit, leverage and crash risk', los: [8], blocks: [
      { p: 'Uncovered parity says that the high-yield currency should fall by enough to cancel its extra interest. The evidence says that it often does not. The **FX carry trade** is a bet on that failure: borrow in a low-yield currency, invest in a high-yield one, leave the currency risk open, and collect the difference.' },
      { def: ['Funding currency and investment currency', 'The **funding currency** is the one you borrow, chosen for its low interest rate. The yen and the Swiss franc have often played this role. The **investment currency** is the one you hold, chosen for its high interest rate, and often belongs to an emerging market or a commodity exporter.'] },
      { formula: 'Carry trade return ≈ (i_high − i_low) + Change in the high-yield currency', name: 'Return on an FX carry trade', vars: [['i_high', 'interest rate on the investment currency'], ['i_low', 'interest rate on the funding currency'], ['Change in the high-yield currency', 'percentage change against the funding currency; negative if it falls']], where: 'If uncovered parity held, the second part would cancel the first and the expected return would be zero.' },
      { worked: { title: 'Worked example: a one-year carry trade, currency unchanged', setup: 'Oriel borrows yen at 0.50% and invests in Mexican pesos at 9.00% for one year. JPY/MXN spot is 8.000/8.005 and the position is MXN 100,000,000. One year later the quote is again 8.000/8.005.',
        steps: [
          'Buy the pesos at the offer: `100,000,000 × 8.005 = 800,500,000` yen, all borrowed',
          'Pesos after one year: `100,000,000 × 1.09 = 109,000,000`',
          'Sell the pesos at the bid: `109,000,000 × 8.000 = 872,000,000` yen',
          'Repay the loan: `800,500,000 × 1.005 = 804,502,500` yen',
          'Profit: `872,000,000 − 804,502,500 = **67,497,500**` yen, which is `67,497,500 ÷ 800,500,000 = **8.43%**` of the position'
        ],
        answer: 'The profit is 8.43%, just under the interest gap of 8.5% because of the bid-offer spread.' } },
      { h3: 'How far can the currency fall?' },
      { p: 'The trade breaks even when the pesos bring in just enough yen to repay the loan: `804,502,500 ÷ 109,000,000 = 7.3808` yen per peso. That is `7.3808 ÷ 8.000 − 1 = −7.74%` from the starting bid. The interest gap is a cushion. Anything worse than a fall of 7.74% is a loss.' },
      { table: { caption: 'The same trade in three outcomes for JPY/MXN', head: ['Outcome after a year', 'Bid', 'Profit or loss (yen)', 'Return on position'], rows: [
        ['Peso unchanged', '8.000', '+67,497,500', '+8.43%'],
        ['Peso falls 10%', '7.200', '−19,702,500', '−2.46%'],
        ['Peso falls 25%', '6.000', '−150,502,500', '−18.80%']
      ] } },
      { h3: 'Leverage' },
      { p: 'The gains look small beside the size of the position, so carry traders borrow heavily. Suppose Oriel puts up only 160,100,000 yen of its own money as margin, one fifth of the position. The good year then returns `67,497,500 ÷ 160,100,000 = 42.2%` on its money. The bad year returns `−150,502,500 ÷ 160,100,000 = −94.0%`. (These figures ignore interest on the margin.)' },
      { fig: { type: 'bars', title: 'Return on Oriel’s own money with the position five times its margin', unit: '%', dp: 1, items: [['Peso unchanged', 42.2], ['Peso falls 10%', -12.3], ['Peso falls 25%', -94]], note: 'Small, regular gains on one side and a rare, very large loss on the other.' } },
      { h3: 'The shape of the returns' },
      { p: 'Carry returns are not spread evenly around their average. They have **negative skew**: the large surprises are mostly losses. They also have **fat tails**: extreme outcomes turn up more often than a normal distribution allows. For long stretches the trade earns a little each month, and then a crisis wipes out years of gains in weeks.' },
      { p: 'The crash has a mechanism. In calm times many traders build the same leveraged position. When fear rises, they all want out at once. They sell the high-yield currency and buy back the funding currency, which drives the first down and the second up. That makes losses worse for those still in, triggers margin calls, and forces more selling. Sharp jumps in the yen in 2008 and in August 2024 were partly of this kind.' },
      { eg: 'The usual comparison is picking up coins in front of a steamroller. The coins are real and there are plenty of them. The danger is that on any given day the steamroller seems far away.' },
      { h3: 'Why it pays, and how traders limit the damage' },
      { p: 'If the trade makes money on average, part of that is best seen as a reward for bearing crash risk. The losses arrive in crises, just when the rest of a portfolio is losing too, and investors want to be paid for that. Two simple filters try to avoid the worst of it.' },
      { list: [
        '**A volatility filter.** Close the positions when a measure of implied volatility in currency or equity markets rises above a set threshold, since carry trades do badly in turbulent times. Open them again when it falls back.',
        '**A valuation filter.** Work out a PPP band around each currency. Reduce or avoid a high-yield currency that has risen well above its band, as it has further to fall, and favour one that is below it.',
        '**Spreading the bets.** Hold several investment and funding currencies instead of one pair, so that no single devaluation is fatal. This helps less in a global panic, when all of them fall together.'
      ] },
      { trap: 'The carry trade is not arbitrage. If you sold the pesos forward to remove the risk, covered parity would hand you the yen interest rate and no profit. The whole return comes from leaving the currency risk open.' },
      { key: 'A carry trade earns the interest gap plus the change in the high-yield currency; it profits when uncovered parity fails, and it pays for that with rare, large, crowded losses.' }
    ] },

    { id: 'current-account', h: 'The balance of payments and how the current account moves a currency', los: [9], blocks: [
      { p: 'The **balance of payments** is a record of every transaction between a country and the rest of the world. It has two main halves. The **current account** covers trade in goods and services plus income such as interest, dividends and wages. The **capital and financial account** covers purchases and sales of assets: shares, bonds, factories, bank loans, and the central bank’s own reserves. Many texts just call the second half the capital account.' },
      { formula: 'Current account + Capital account + Financial account = 0', name: 'The balance of payments identity', where: 'Net inflows count as positive here. Presentations differ in their signs, but the idea does not: a country that spends more abroad than it earns must sell assets or borrow to pay for the gap.' },
      { p: 'So a current account deficit and a net capital inflow are two views of the same thing. The identity holds at all times. The question for currencies is **which side is doing the pushing.** In the short and medium run, capital flows usually dominate, because decisions to buy or sell assets are far larger and faster than decisions about imports. Trade works slowly, over years.' },
      { eg: 'A household that spends 110 and earns 100 must have borrowed 10 or sold something for 10. You can say it borrowed because it overspent, or that it overspent because credit was easy. The sums are the same, and the story matters for what happens next.' },
      { p: 'A persistent current account deficit tends to weaken a currency through three channels. Learn them by name.' },
      { h3: 'Channel 1: flow supply and demand' },
      { p: 'Importers sell their own currency to pay foreign suppliers. Exporters bring foreign currency home and sell it. If imports exceed exports, more of the home currency is being sold than bought, and it falls. A weaker currency then makes exports cheaper abroad and imports dearer at home, and trade moves back towards balance. How far the currency must fall depends on three things:' },
      { list: [
        '**The size of the starting gap.** The larger the deficit compared with trade, the larger the move needed.',
        '**How far prices respond to the exchange rate.** If foreign sellers cut their margins to keep their prices steady in your market, import prices hardly rise and little changes. This weak **pass-through** means that a larger currency move is needed.',
        '**How far demand responds to prices.** If buyers barely react to a higher price (low price elasticity), as with oil or medicine, a larger move is needed.'
      ] },
      { worked: { title: 'Worked example: how far must the norl fall?', setup: 'Norland exports goods worth 100 and imports goods worth 120, both in billions of norls. Assume full pass-through. The price elasticity of demand is 0.9 for its exports and 0.8 for its imports. Use a first-order approximation: each effect is proportional to the price change.',
        steps: [
          'Let foreign currency become 1% dearer in norls. Norland’s goods become 1% cheaper abroad, so export volume rises by 0.9%: exports gain `100 × 0.9% = 0.90`',
          'Imports cost 1% more in norls, and their volume falls by 0.8%, so the import bill rises by about 0.2%: `120 × 0.2% = 0.24`',
          'Net improvement for each 1%: `0.90 − 0.24 = 0.66`',
          'Rise in foreign currency needed to close a gap of 20: `20 ÷ 0.66 = **30.3%**`'
        ],
        answer: 'Foreign currency must become about 30% dearer. Now try weaker demand responses of 0.5 and 0.6. The improvement per 1% is only `100 × 0.5% − 120 × 0.4% = 0.02`, so no plausible currency move would close the gap. Elasticities decide everything here.' } },
      { p: 'Even when the response is strong it is slow. Contracts are already signed and habits take time to change, so the import bill rises first and the trade balance can get worse before it gets better. Drawn over time, the balance traces the letter J, which is why this is called the **J-curve**.' },
      { h3: 'Channel 2: the portfolio balance channel' },
      { p: 'A deficit country pays for its extra imports with its own assets, so year after year foreigners pile up more of its bonds and shares. At some point they have more of that currency than they want. To hold still more they need a better deal, or they start to sell. Either way the deficit country’s currency comes under pressure. The slow shift of wealth from deficit to surplus countries does this even if nothing else changes.' },
      { h3: 'Channel 3: the debt sustainability channel' },
      { p: 'Persistent deficits build up foreign debt. If the debt grows faster than GDP for long enough, investors begin to doubt that it can be serviced. They then lower their view of the exchange rate that is consistent with stability in the long run, and the currency falls towards it. This is the external sustainability idea of section 12, seen as a force instead of as a measurement.' },
      { table: { caption: 'Three channels from a current account deficit to a weaker currency', head: ['Channel', 'What drives it'], rows: [
        ['Flow supply and demand', 'More home currency sold by importers than bought from exporters'],
        ['Portfolio balance', 'Foreign investors grow overloaded with the country’s assets'],
        ['Debt sustainability', 'Rising foreign debt lowers the long-run equilibrium rate']
      ] } },
      { trap: 'A current account deficit does not mean that the currency must be falling today. If foreigners are eager to buy the country’s assets, the capital inflow can hold the currency up, or push it higher, for years while the deficit grows.' },
      { key: 'Persistent deficits weaken a currency through trade flows, foreigners’ overloaded portfolios and doubts about debt, but slowly; the needed fall is larger when the gap is large and prices or demand respond weakly.' }
    ] },

    { id: 'capital-flows', h: 'Capital flows, real interest rates and exchange rates', los: [9], blocks: [
      { p: 'Money looks for the best return after allowing for risk. When a country offers high real interest rates, fast growth or cheap assets, capital flows in, and foreigners must buy the currency before they can buy the asset. That bids the currency up, often far more quickly than trade could bring it down.' },
      { h3: 'When inflows become a problem' },
      { p: 'Emerging markets have lived through this cycle many times. High yields, falling barriers to capital and a stable or managed currency attract foreign money. The inflow lowers borrowing costs and raises asset prices, which makes the country look like a success, which attracts more money. If it goes on too long the results are familiar:' },
      { list: [
        '**An overvalued currency**, which hurts exporters.',
        '**A large build-up of foreign debt**, often short-term and often in foreign currency.',
        '**Bubbles** in property, shares or other assets.',
        '**A consumption boom** that raises imports and widens the current account deficit.'
      ] },
      { p: 'Then something changes: a scare, or higher interest rates in the large economies. The flow stops or reverses, the currency drops, and debt in foreign currency becomes much heavier to carry. Governments that remember the last episode often resist the inflow while it is still welcome, with the tools of section 18.' },
      { h3: 'Real interest differentials, inflation and risk premiums' },
      { p: 'We can put these forces into one relation. Suppose the real exchange rate drifts back to a long-run equilibrium level. Today it can stand above that level only if holders are paid less, and below it only if they are paid more. What counts as pay is the real interest rate after deducting a premium for risk.' },
      { formula: 'q_(L/H) − q_LR ≈ (i_H − i_L) − (π_H^e − π_L^e) − (φ_H − φ_L)', name: 'What holds a currency above or below its long-run real value', vars: [['q_(L/H)', 'real exchange rate, value of the high-yield currency H in terms of L (in logs, so the gap reads as a percentage)'], ['q_LR', 'its long-run equilibrium level'], ['i_H − i_L', 'nominal interest rate gap'], ['π_H^e − π_L^e', 'expected inflation gap'], ['φ_H − φ_L', 'gap in risk premiums demanded by investors']], where: 'The high-yield currency is stronger today if its nominal rate rises, its expected inflation falls or its risk premium falls.' },
      { worked: { title: 'Worked example: a high yield that hardly helps', setup: 'Norland pays 8.0% with expected inflation of 5.0% and a risk premium of 1.5%. The low-yield partner pays 2.0% with expected inflation of 1.0% and no risk premium. How far above its long-run level should the norl stand in real terms?',
        steps: [
          'Nominal gap: `8.0% − 2.0% = 6.0%`',
          'Take off the inflation gap: `6.0% − (5.0% − 1.0%) = 2.0%`, the real interest rate gap',
          'Take off the risk premium gap: `2.0% − 1.5% = **0.5%**`'
        ],
        answer: 'A nominal yield advantage of 6 points supports the norl by only about 0.5%. If expected inflation rose by 1 point with interest rates unchanged, the support would turn into a drag of 0.5%.' } },
      { p: 'This relation settles a common puzzle: does a rise in interest rates strengthen a currency? If the rise is in the **real** rate, because the central bank is tightening, yes. If it only reflects higher expected inflation or higher perceived risk, no. The currency may well fall while the yield is rising.' },
      { eg: 'A shop that raises the wages it offers will attract more applicants. If it raises them only because the job has become more dangerous, or because prices in that town are soaring, it may attract nobody extra.' },
      { h3: 'Equity flows' },
      { p: 'Share purchases move currencies too, though the link is loose. A long rise in a country’s stock market can pull in foreign money and lift its currency.' },
      { p: 'But over long periods the correlation between equity returns and exchange rates in major markets is close to zero, and it changes sign from one decade to the next. In times of fear, the currencies that rise are often those regarded as safe, whatever their stock markets are doing. So do not treat a strong stock market as a reason, on its own, to expect a strong currency.' },
      { trap: 'Watch the reason for a high yield. "Nominal rates rose because expected inflation rose by the same amount" leaves the real rate where it was, so there is no support for the currency, and relative PPP says it should lose value faster.' },
      { key: 'Capital follows real, risk-adjusted returns: a currency gains from a higher real interest rate and loses from higher expected inflation or a higher risk premium.' }
    ] },

    { id: 'mundell-fleming', h: 'The Mundell-Fleming model and the portfolio balance view', los: [10], blocks: [
      { p: 'Governments and central banks change interest rates, spending and taxes for reasons at home, and the exchange rate reacts. The **Mundell-Fleming model** tells you in which direction. It assumes that there is enough spare capacity for output to change without moving prices, so inflation plays no part. That makes it a short-run model.' },
      { p: 'Two channels are at work. An expansionary policy raises spending, and some of that spending goes on imports, which **weakens** the currency through trade. The same policy moves interest rates, which pulls capital in or pushes it out. Which channel wins depends on **capital mobility**: how freely and willingly money crosses the border.' },
      { h3: 'High capital mobility, floating exchange rate' },
      { p: 'Capital flows dominate, so follow the interest rate. **Monetary expansion** lowers interest rates, capital leaves, and the currency falls. The weaker currency lifts net exports, so the policy gets a second push. Monetary policy is powerful here.' },
      { p: '**Fiscal expansion** (more spending or lower taxes) means more government borrowing, which raises interest rates. Capital comes in and the currency rises. The stronger currency hurts net exports, which works against the stimulus. Fiscal policy is weakened.' },
      { h3: 'Low capital mobility, floating exchange rate' },
      { p: 'Interest rates now move little money, so trade flows dominate. Expansion of either kind raises imports, worsens the trade balance and weakens the currency. Contraction of either kind does the reverse. Many developing economies look more like this, as do countries with capital controls.' },
      { table: { caption: 'Policy mixes under a floating exchange rate: what happens to the home currency', head: ['Monetary policy', 'Fiscal policy', 'High capital mobility', 'Low capital mobility'], rows: [
        ['Expansionary', 'Expansionary', 'Uncertain', 'Depreciates'],
        ['Expansionary', 'Restrictive', 'Depreciates', 'Uncertain'],
        ['Restrictive', 'Expansionary', 'Appreciates', 'Uncertain'],
        ['Restrictive', 'Restrictive', 'Uncertain', 'Appreciates']
      ] } },
      { p: 'You can rebuild this table without memorising it. With high mobility, ask what each policy does to interest rates. Easy money lowers them and a loose budget raises them, so together they pull in opposite directions and the result is uncertain.' },
      { p: 'Easy money with a tight budget lowers rates twice, and the currency falls. With low mobility, ask what each policy does to imports. Two expansions both raise imports, and the currency falls. One of each is uncertain.' },
      { eg: 'The early 1980s in the United States are the standard case of tight money together with a loose budget and open capital markets. The dollar rose strongly, as the third row says it should.' },
      { h3: 'Fixed exchange rates' },
      { p: 'If the central bank has promised to hold the exchange rate, it must buy or sell its own currency whenever policy pushes the rate away. That buying and selling changes the money supply, whether the central bank likes it or not.' },
      { list: [
        '**Monetary expansion, high mobility.** Rates fall and capital starts to leave. To stop the currency falling, the central bank buys it with its foreign reserves. Those purchases take money out of circulation and undo the expansion. Monetary policy has no lasting effect.',
        '**Fiscal expansion, high mobility.** Rates rise and capital comes in. To stop the currency rising, the central bank sells it, which adds to the money supply and brings rates back down. Fiscal policy is reinforced.',
        '**Fiscal expansion, low mobility.** The main effect is higher imports and pressure on the currency to fall. The central bank has to buy its currency, which tightens money and offsets part of the stimulus.'
      ] },
      { fig: { type: 'flow', title: 'Why monetary expansion fails under a fixed rate with mobile capital', steps: [['Central bank cuts rates', 'Money supply rises'], ['Capital leaves', 'The currency starts to weaken'], ['The bank defends the peg', 'It buys its currency with reserves'], ['Money supply shrinks again', 'Rates return to where they were']] } },
      { def: ['The impossible trinity', 'A country cannot have all three of a fixed exchange rate, free movement of capital and an independent monetary policy. It can choose any two. The euro area’s members gave up their own monetary policies, large floating economies give up the fixed rate, and countries with strict capital controls give up free movement.'] },
      { h3: 'The longer run: the portfolio balance approach' },
      { p: 'Mundell-Fleming says that fiscal expansion with mobile capital makes a currency stronger. Can a government borrow its way to an ever stronger currency? No. The **portfolio balance approach** looks at what happens to all the bonds that the borrowing creates. Investors around the world hold a mix of bonds in different currencies.' },
      { p: 'When one government keeps issuing more, investors will hold them only for a higher expected return, which means a higher yield, a cheaper currency, or both.' },
      { p: 'If the deficits go on, investors become less willing at any price that the government can afford. Then either the budget is tightened, or the central bank is pressed to buy the bonds with newly created money (the debt is **monetised**). Both paths lead to a weaker currency: tightening brings interest rates back down, and monetising brings inflation.' },
      { table: { caption: 'Fiscal expansion with high capital mobility, over time', head: ['Horizon', 'Main force', 'Currency'], rows: [
        ['Short run', 'Higher interest rates attract capital (Mundell-Fleming)', 'Appreciates'],
        ['Long run', 'Investors overloaded with the country’s bonds (portfolio balance)', 'Depreciates']
      ] } },
      { trap: 'Read the question for three facts before you answer: is the exchange rate floating or fixed, is capital mobility high or low, and is the horizon short or long? "Fiscal expansion strengthens the currency" is right for one set of answers and wrong for the others.' },
      { key: 'With mobile capital follow interest rates, with immobile capital follow imports; under a fixed rate monetary policy is lost; and persistent deficits weaken the currency in the end.' }
    ] },

    { id: 'monetary-models', h: 'Monetary models, overshooting and the Taylor rule', los: [10], blocks: [
      { p: 'Mundell-Fleming keeps prices still and lets output move. The **monetary approach** does the opposite. Output is fixed at its full level, and money only affects prices. Since PPP links prices to exchange rates, money then drives the exchange rate as well.' },
      { p: 'In this section the quotes are norls per dollar, so Norland’s currency is on top. Here the norl floats freely. A **rise** in the number means that the norl has weakened. Keep that in mind when you read the figures.' },
      { h3: 'The pure monetary model' },
      { p: 'Assume that PPP holds at every moment. If the money supply rises by 10% and output stays the same, prices rise by 10%, and by PPP the currency loses 10% of its value against others: foreign currency becomes 10% dearer. In the ex ante version, even the **expectation** of future money growth weakens the currency today, because people act on the inflation they foresee.' },
      { p: 'The logic is clean, and the assumption is too strong. PPP does not hold at every moment, as section 11 showed, because prices in shops and wages in contracts move slowly while exchange rates move by the second. That difference in speed is the heart of the next model.' },
      { h3: 'The Dornbusch overshooting model' },
      { p: 'Rudiger Dornbusch’s model lets prices be sticky in the short run and flexible in the long run. In the long run the pure monetary result holds. In the short run something surprising happens: the currency falls **by more than its long-run fall** and then climbs part of the way back. It overshoots.' },
      { p: 'Here is why. When the money supply rises and prices have not yet moved, there is more money in real terms, and the interest rate has to fall for people to be willing to hold it.' },
      { p: 'Now Norland’s interest rate is below the foreign rate. Investors will hold norls at that lower rate only if they expect the norl to **appreciate** from here. But it has to end up weaker than before. The only way to end weaker and still rise on the way is to fall too far at the start.' },
      { worked: { title: 'Worked example: how far does the norl overshoot?', setup: 'The rate is 10.00 norls per dollar and both countries’ interest rates are 5%. Norland raises its money supply by 10% once and for all. Its interest rate drops to 3% at once. Suppose prices finish adjusting in one year, and uncovered parity holds. Where does the exchange rate go today?',
        steps: [
          'Long-run level: prices end 10% higher, so by PPP the rate ends at `10.00 × 1.10 = 11.00` norls per dollar',
          'Uncovered parity links today’s new rate S to the rate expected in a year. The norl is on top, so its rate is on top: `11.00 = S × 1.03 ÷ 1.05`',
          'Solve for today’s rate: `S = 11.00 × 1.05 ÷ 1.03 = **11.21**`',
          'Immediate rise in the price of a dollar: `11.2136 ÷ 10.00 − 1 = 12.1%`, against a long-run rise of 10%'
        ],
        answer: 'The dollar jumps to 11.21 norls and then slides back to 11.00 over the year. The norl gains about 2% in that year, which makes up for its interest rate being 2 points lower.' } },
      { fig: { type: 'line', title: 'The dollar’s price in norls jumps past its new long-run level, then settles', x: 'Years after the increase in money', y: 'Norls per dollar (a higher line is a weaker norl)', yMin: 9.8, xTicks: [-1, 0, 1, 2], series: [{ name: 'Spot rate', pts: [[-1, 10], [0, 10], [0, 11.2136], [0.25, 11.1598], [0.5, 11.1063], [0.75, 11.053], [1, 11], [2, 11]] }, { name: 'Long-run level', dash: true, pts: [[-1, 10], [0, 10], [0, 11], [1, 11], [2, 11]] }], marks: [{ x: 0, y: 11.2136, label: 'Overshoot: 11.21' }] } },
      { eg: 'Push a heavy swing door with a loose spring. It swings past the place where it will come to rest, then settles back. The exchange rate is the door that can move at once; prices are the slow hinge.' },
      { p: 'For an investor the model carries a useful message: a large jump in an exchange rate after a policy change is not proof of panic. It can be the orderly result of one price moving quickly and others moving slowly.' },
      { h3: 'The Taylor rule' },
      { p: 'Both models take the money supply as the thing the central bank sets. Modern central banks set a short-term **interest rate** instead. The **Taylor rule** describes how they tend to choose it: raise the rate when inflation is above target or when output is above its potential, and cut it in the opposite cases.' },
      { formula: 'i = r_n + π + α × (π − π_target) + β × (y − y_potential)', name: 'The Taylor rule', vars: [['i', 'policy interest rate suggested by the rule'], ['r_n', 'neutral real interest rate, the one that neither speeds up nor slows the economy'], ['π', 'inflation now'], ['π_target', 'the central bank’s inflation target'], ['y − y_potential', 'the output gap, in percent of potential output'], ['α, β', 'positive weights; 0.5 each in John Taylor’s original version']] },
      { worked: { title: 'Worked example: two central banks', setup: 'Both countries have a neutral real rate of 1.0%, an inflation target of 2.0% and weights of 0.5. Norland has inflation of 4.0% and an output gap of +1.0%. Its partner has inflation of 1.5% and an output gap of −1.0%.',
        steps: [
          'Norland: `1.0 + 4.0 + 0.5 × (4.0 − 2.0) + 0.5 × 1.0 = **6.50%**`',
          'Partner: `1.0 + 1.5 + 0.5 × (1.5 − 2.0) + 0.5 × (−1.0) = **1.75%**`',
          'Real policy rates: Norland `6.50% − 4.0% = 2.50%`, partner `1.75% − 1.5% = 0.25%`'
        ],
        answer: 'The rule points to a real rate gap of 2.25 points in Norland’s favour, so in the short run it points to a stronger norl.' } },
      { p: 'Look at what this does to the usual story about inflation. Under PPP, higher inflation weakens a currency. Yet on the day a high inflation figure is published, the currency often **rises**. The Taylor rule explains it.' },
      { p: 'If markets trust the central bank to react by raising the rate by more than inflation has risen, the real interest rate goes up, and by the relation in section 15 that supports the currency. If they do not trust it, the PPP story wins and the currency falls.' },
      { trap: 'In the overshooting model, the currency’s move over the **following** period is the reverse of its first jump. After a monetary expansion the domestic currency falls at once and then **appreciates** towards its long-run level, which is still weaker than where it began.' },
      { key: 'More money means a proportionally weaker currency in the long run; with sticky prices it overshoots first; and a trusted central bank that raises real rates can turn high inflation into short-run currency strength.' }
    ] },

    { id: 'intervention-crises', h: 'Intervention, capital controls and warning signs of a currency crisis', los: [11, 12], blocks: [
      { p: 'Exchange rates matter too much for governments always to leave them alone. This last section covers what they do about it, whether it works, and how to recognise a country where the effort is about to fail.' },
      { h3: 'What governments want' },
      { list: [
        '**To stop the currency rising too far.** A strong currency hurts exporters and can hollow out local industry.',
        '**To keep control of monetary policy.** If raising interest rates simply attracts a flood of foreign money, the central bank cannot cool its own economy. Limiting the flood gives it room to act.',
        '**To reduce the flood itself.** Large inflows can feed bubbles and leave the country exposed when they turn round, as section 15 described.'
      ] },
      { h3: 'Intervention in the currency market' },
      { p: 'In **direct intervention** the central bank buys or sells its own currency against its foreign reserves. Selling reserves to buy its own currency props the currency up. Doing the opposite holds it down. Left alone, this changes the money supply. In **sterilised intervention** the central bank cancels that effect by trading domestic bonds. After selling its currency, for example, it sells bonds to soak the new money back up.' },
      { p: 'Does it work? Compare the size of the weapon with the size of the battlefield. In the major currencies, central bank reserves are small next to the volume traded every day, so intervention has little lasting effect unless interest rates change as well.' },
      { p: 'Many emerging markets have large reserves relative to turnover in their own currency, and there the evidence is more favourable: intervention can slow a move or calm the market, though it rarely reverses a trend.' },
      { p: 'There is also an important lack of symmetry. A central bank that wants to **weaken** its currency can create as much of it as it likes, and what stops it is the inflation and the risk it takes on. A central bank that wants to **support** its currency needs foreign reserves, and those run out.' },
      { eg: 'In September 1992 the United Kingdom spent heavily and raised interest rates to keep sterling inside the European Exchange Rate Mechanism, and still had to leave. In January 2015 the Swiss National Bank dropped its floor of 1.20 francs per euro, and the franc jumped within minutes. Even determined central banks give way.' },
      { h3: 'Capital controls' },
      { p: '**Capital controls** are rules or taxes that limit money crossing the border: a tax on foreign purchases of local bonds, a compulsory deposit, a minimum holding period, or a plain ban. Economists once disapproved of them almost without exception. The International Monetary Fund now accepts that in some circumstances they can be a reasonable part of the policy kit, especially against sudden surges.' },
      { p: 'The evidence on them is mixed. Controls on inflows do seem to give the central bank more room to set its own interest rates and to change the **make-up** of inflows, towards longer-term money. It is less clear that they reduce the total or hold the currency down for long, since investors find ways round them. To work they generally need to be broad, and to be strengthened as loopholes appear.' },
      { p: 'Controls on outflows, usually brought in during a crisis, are harder still to enforce and can scare away future investors.' },
      { trap: 'A question may ask whether intervention is "effective" for a country. Look for the ratio of its reserves to the daily turnover in its currency, not for the absolute size of the reserves.' },
      { h3: 'How a currency crisis builds' },
      { p: 'A **currency crisis** is a sudden, very large fall in a currency, often when a fixed or tightly managed rate breaks. There are two broad explanations. In the first, fundamentals decay: deficits, money creation and falling reserves make the peg impossible to keep, and speculators only decide the date.' },
      { p: 'In the second, beliefs do the damage. The peg might have survived, but enough investors fear that others will leave, so they leave first, and the fear makes itself come true. Real episodes mix the two, and trouble often spreads from one country to others that look similar.' },
      { p: 'Researchers have looked at what crisis countries had in common in the months and years before. No list is a reliable forecasting tool, but these signs come up again and again:' },
      { list: [
        '**Capital markets have been opened up**, so money can flow in and out freely.',
        '**Large foreign inflows relative to GDP**, especially short-term funding in foreign currency.',
        '**A banking crisis** has come before the currency crisis, or arrives with it.',
        '**A fixed or partly fixed exchange rate**, which is more prone to break than a floating one.',
        '**Foreign exchange reserves fall sharply** as the crisis nears.',
        '**The real exchange rate has risen well above its historical average.**',
        '**The terms of trade have worsened**: export prices have fallen relative to import prices.',
        '**Broad money has grown fast in nominal terms**, and its ratio to foreign reserves has climbed.',
        '**Inflation is well above its level in calmer times.**'
      ] },
      { worked: { title: 'Worked example: reading Norland’s vital signs', setup: 'Two years ago Norland had broad money of 600 billion norls and reserves of USD 60 billion. Now it has broad money of 900 billion norls and reserves of USD 30 billion. The rate is pegged at 10 norls per dollar throughout. Its short-term foreign debt is USD 45 billion. What do the figures say?',
        steps: [
          'Broad money in dollars two years ago: `600 ÷ 10 = 60` billion, so the ratio to reserves was `60 ÷ 60 = 1.0`',
          'Now: `900 ÷ 10 = 90` billion, so the ratio is `90 ÷ 30 = **3.0**`',
          'Reserves have changed by `30 ÷ 60 − 1 = −50%`',
          'Reserves cover `30 ÷ 45 = 67%` of the foreign debt that falls due within a year'
        ],
        answer: 'Three dollars’ worth of local money could now ask for each dollar of reserves, and reserves would not cover the short-term debt. With the peg, the overvalued currency from section 12 and the deficit of 4% of GDP, Norland shows many of the signs at once.' } },
      { p: 'What makes the ratio of broad money to reserves so telling? Under a peg, the central bank has promised to change local money into dollars at a fixed rate. The ratio measures how many people could stand in that queue for each dollar in the vault.' },
      { fig: { type: 'bars', title: 'Norland: norl money, in dollars, for each dollar of reserves', unit: '', dp: 1, items: [['Two years ago', 1, 'USD 60 billion of money, USD 60 billion of reserves'], ['Now', 3, 'USD 90 billion of money, USD 30 billion of reserves']], note: 'Money has grown by half and reserves have halved, so the ratio has tripled.' } },
      { eg: 'Thailand in 1997 is the case most often studied: a currency tied mainly to the dollar, heavy short-term borrowing in foreign currency, a property boom, a weak financial sector and reserves used up in defending the rate. The baht was floated in July 1997, and the trouble spread across the region.' },
      { tip: 'To recall the signs, group them in fours: **money coming in** (open markets, large short-term inflows), **a price that is wrong** (fixed rate, overvalued real rate, worse terms of trade), **a weak home front** (banks, inflation, money growth) and **an empty vault** (falling reserves).' },
      { key: 'Intervention works better the larger reserves are relative to turnover, controls help more with policy freedom than with the level of the currency, and crises tend to follow an overvalued, pegged currency with fast money growth and shrinking reserves.' }
    ] }
  ],
  recap: [
    'In A/B, B is the base currency being priced; when the quote rises, B has appreciated, and to find the change in A you invert first.',
    'The dealer buys the base currency at the bid and sells it at the offer; spreads widen with illiquidity, volatility, awkward deal sizes, doubtful credit and, for forwards, maturity.',
    'Cross rates multiply bid by bid and offer by offer once the shared currency cancels, and inverting a quote swaps its bid and offer.',
    'Triangular arbitrage needs one quote’s bid to be above the other quote’s offer; sell where the base currency is dear and buy where it is cheap.',
    'Covered interest rate parity sets the forward rate by arbitrage, and the high-interest-rate currency trades at a forward discount.',
    'A forward is marked to market with today’s forward for the days left, on the side you would need to exit, discounted at the price currency’s interest rate.',
    'Uncovered parity expects the high-yield currency to depreciate by the interest rate gap; with covered parity it makes the forward the expected spot rate.',
    'Relative PPP ties currency changes to inflation gaps and is a long-run anchor; the international Fisher effect ties interest rate gaps to expected inflation gaps.',
    'At short horizons the current spot rate is hard to beat as a forecast, and the forward is a biased one.',
    'Long-run fair value can be estimated from an equilibrium current account, from a stable foreign debt ratio or from an econometric link to fundamentals.',
    'The carry trade earns the interest gap when uncovered parity fails, with negative skew, fat tails and crowded exits.',
    'With mobile capital and a floating rate, easy money weakens a currency and a loose budget strengthens it for a time; in the long run persistent deficits weaken it.',
    'With sticky prices a monetary expansion makes a currency overshoot its long-run fall and then recover part of the way.',
    'Falling reserves, an overvalued peg, short-term foreign debt and fast money growth are classic warnings of a currency crisis.'
  ],
  formulas: [
    ['Appreciation of the base currency', 'S_1 ÷ S_0 − 1'],
    ['Appreciation of the price currency', 'S_0 ÷ S_1 − 1'],
    ['Percentage bid-offer spread', '(Offer − Bid) ÷ Offer'],
    ['Cross rate', 'S_(A/C) = S_(A/B) × S_(B/C)'],
    ['Inverting a two-way quote', 'Bid_(B/A) = 1 ÷ Offer_(A/B); Offer_(B/A) = 1 ÷ Bid_(A/B)'],
    ['Forward rate from points', 'Forward rate = Spot rate + Forward points ÷ 10,000'],
    ['Annualised forward premium', '(F ÷ S − 1) × (360 ÷ t)'],
    ['Covered interest rate parity', 'F_(f/d) = S_(f/d) × (1 + i_f × (t ÷ 360)) ÷ (1 + i_d × (t ÷ 360))'],
    ['Forward premium, approximate', '(F_(f/d) − S_(f/d)) ÷ S_(f/d) ≈ (i_f − i_d) × (t ÷ 360)'],
    ['Mark-to-market value, long the base currency', 'V = (F_new − F_0) × Contract size ÷ (1 + i_f × (t ÷ 360))'],
    ['Uncovered interest rate parity', 'E(S_(f/d)) = S_(f/d) × (1 + i_f) ÷ (1 + i_d)'],
    ['Uncovered parity, approximate', 'Expected change in S_(f/d) ≈ i_f − i_d'],
    ['Forward rate parity', 'F_(f/d) = E(S_(f/d))'],
    ['Absolute PPP', 'S_(f/d) = P_f ÷ P_d'],
    ['Relative PPP', 'S_1 ÷ S_0 = (1 + π_f) ÷ (1 + π_d)'],
    ['Ex ante PPP', 'Expected change in S_(f/d) ≈ π_f^e − π_d^e'],
    ['Real exchange rate', 'q_(f/d) = S_(f/d) × P_d ÷ P_f'],
    ['Fisher effect', 'i ≈ r + π^e'],
    ['International Fisher effect', 'i_f − i_d ≈ π_f^e − π_d^e'],
    ['Carry trade return', 'Return ≈ (i_high − i_low) + Change in the high-yield currency'],
    ['Balance of payments identity', 'Current account + Capital account + Financial account = 0'],
    ['Real rate and its long-run level', 'q_(L/H) − q_LR ≈ (i_H − i_L) − (π_H^e − π_L^e) − (φ_H − φ_L)'],
    ['Taylor rule', 'i = r_n + π + α × (π − π_target) + β × (y − y_potential)']
  ],
  glossary: [
    ['Base currency', 'The currency being priced in a quote, always one unit of it; the lower one in the A/B form.'],
    ['Price currency', 'The currency in which the price is stated; the upper one in the A/B form.'],
    ['Bid', 'The price at which a dealer buys the base currency.'],
    ['Offer', 'The price at which a dealer sells the base currency; also called the ask.'],
    ['Pip', 'The smallest usual step in a quote: 0.0001 for most pairs and 0.01 for yen pairs.'],
    ['Cross rate', 'An exchange rate between two currencies worked out from their rates against a third.'],
    ['Triangular arbitrage', 'A riskless profit from three currency pairs whose quotes do not agree with each other.'],
    ['Forward points', 'The difference between the forward and spot rates, scaled to the last decimal of the spot quote.'],
    ['Forward premium', 'The amount by which a currency’s forward rate is above its spot rate; the opposite is a forward discount.'],
    ['Covered interest rate parity', 'The no-arbitrage condition that a hedged foreign deposit earns the domestic rate.'],
    ['Uncovered interest rate parity', 'The condition that expected currency moves cancel interest rate differences.'],
    ['Forward rate bias', 'The tendency of forward rates to predict too much weakness for high-yield currencies.'],
    ['Purchasing power parity', 'The idea that exchange rates adjust so that money buys the same amount of goods everywhere.'],
    ['Real exchange rate', 'The nominal exchange rate adjusted for price levels in the two countries.'],
    ['International Fisher effect', 'The condition that nominal interest rate differences equal expected inflation differences.'],
    ['Carry trade', 'Borrowing in a low-yield currency to invest unhedged in a high-yield one.'],
    ['Funding currency', 'The low-yield currency that is borrowed in a carry trade.'],
    ['Pass-through', 'The extent to which an exchange rate change shows up in the prices of traded goods.'],
    ['Mundell-Fleming model', 'A short-run model of how monetary and fiscal policy move exchange rates through trade and capital flows.'],
    ['Overshooting', 'A first move in an exchange rate that goes past its new long-run level because goods prices are slow to adjust.'],
    ['Portfolio balance approach', 'The view that exchange rates adjust until investors are willing to hold the existing stock of each country’s bonds.'],
    ['Sterilised intervention', 'Currency intervention whose effect on the money supply is cancelled with trades in domestic bonds.'],
    ['Capital controls', 'Rules or taxes that limit money moving across a border.'],
    ['Currency crisis', 'A sudden, very large fall in the value of a currency, often when a managed rate breaks.']
  ],
  checks: [
    ['(1.1220/1.1000-1)*100', '2.00'], ['(1.1000/1.1220-1)*100', '−1.96'], ['1/1.1', '0.9091'], ['1/1.122', '0.8913'],
    ['1.1004-1.1', '0.0004'], ['(1.1004-1.1)/1.1004*100', '0.036'], ['1.1017-1.0987', '0.0030'], ['(1.1017-1.0987)/1.1017*100', '0.272'],
    ['2e6*1.0987', '2,197,400'], ['2e6*1.1', '2,200,000'], ['2e6*(1.1-1.0987)', '2,600'], ['0.03/150.03*100', '0.020'], ['0.0003/1.1003*100', '0.027'],
    ['1.1*150', '165.00'], ['1.1004*150.1', '165.17'], ['1/1.2606', '0.793273'], ['1/1.26', '0.793651'], ['1.1/1.2606', '0.8726'], ['1.1004/1.26', '0.8733'],
    ['1e6*0.875', '875,000'], ['875000*1.26', '1,102,500'], ['1e6*0.875*1.26/1.1004', '1,001,908.40'], ['1e6*(0.875*1.26/1.1004-1)', '1,908.40'],
    ['1e6/0.872', '1,146,788.99'], ['1e6/0.872*1.1', '1,261,467.89'], ['1e6/0.872*1.1/1.2606', '1,000,688.47'], ['1e6*(1.1/(0.872*1.2606)-1)', '688.47'],
    ['1.1e6/1.2606', '872,600.35'], ['1.1e6/1.2606/0.8755', '996,688.01'], ['1e6*(1.1/(1.2606*0.8755)-1)', '−3,311.99'],
    ['1.1+18/1e4', '1.10180'], ['1.1004+18.6/1e4', '1.10226'], ['1.1+54.1/1e4', '1.10541'], ['1.1004+55.1/1e4', '1.10591'], ['1.1+107.6/1e4', '1.11076'], ['1.1004+109.2/1e4', '1.11132'], ['1.1+212/1e4', '1.12120'], ['1.1004+215.2/1e4', '1.12192'],
    ['(1.10226-1.1018)*1e4', '4.6'], ['(1.10591-1.10541)*1e4', '5.0'], ['(1.11132-1.11076)*1e4', '5.6'], ['(1.12192-1.1212)*1e4', '7.2'],
    ['5e6/(1.1004+0.00551)', '4,521,164'], ['150-167.5/100', '148.325'], ['150.1-165.9/100', '148.441'], ['148.441-148.325', '0.116'], ['1.1002*1.004963', '1.10566'],
    ['(1.0125/1.0075-1)*100', '0.4963'], ['(1.0125/1.0075-1)*400', '1.985'], ['150.05*1.00125/1.0125', '148.3828'], ['(1.00125/1.0125-1)*100', '−1.1111'], ['(1.00125/1.0125-1)*400', '−4.444'],
    ['1+0.05/4', '1.0125'], ['1+0.03/4', '1.0075'], ['1.1002*1.0125/1.0075', '1.10566'], ['(1.1002*1.0125/1.0075-1.1002)*1e4', '54.6'],
    ['1.1*1.05/1.03', '1.121359'], ['1.1e6*1.05', '1,155,000'], ['1.03e6*1.13', '1,163,900'], ['1.03e6*1.13-1.155e6', '8,900'], ['1.03e6*1.115', '1,148,450'], ['1.155e6-1.03e6*1.115', '6,550'], ['1.1*1.05', '1.1550'],
    ['1.2702+30/1e4', '1.2732'], ['1.2732-1.2620', '0.0112'], ['(1.2732-1.2620)*1e7', '112,000'], ['1+0.048/4', '1.012'], ['(1.2732-1.2620)*1e7/(1+0.048*90/360)', '110,671.94'],
    ['151.3-112.4/100', '150.176'], ['148.325-150.176', '−1.851'], ['(148.325-150.176)*5e6', '−9,255,000'], ['(148.325-150.176)*5e6/(1+0.005*60/360)', '−9,247,294'],
    ['(1.05/1.03-1)*100', '1.94'], ['1.155/(1.1*1.05/1.03)', '1.0300'],
    ['130/100', '1.3000'], ['(1.1/1.3-1)*100', '−15.4'], ['1.1*1.032/1.012', '1.1217'], ['Math.pow(1.032/1.012,10)', '1.216163'], ['1.1*Math.pow(1.032/1.012,10)', '1.3378'],
    ['(1.12/1.1-1)*100', '1.82'], ['1.12*101.2/103.2', '1.0983'], ['(1.12*101.2/103.2/1.1-1)*100', '−0.16'],
    ['5-3.2', '1.8'], ['3-1.2', '1.8'], ['(1.05/1.032-1)*100', '1.74'], ['(1.03/1.012-1)*100', '1.78'], ['1.1*1.05/1.03', '1.1214'],
    ['40/1.05', '38.095'], ['40-40/1.05', '1.905'], ['4-(40-40/1.05)', '2.095'], ['(4-(40-40/1.05))/0.2', '10.5'], ['4*1.05/0.05', '84'],
    ['1e8*8.005', '800,500,000'], ['1e8*1.09', '109,000,000'], ['1.09e8*8', '872,000,000'], ['800.5e6*1.005', '804,502,500'], ['1.09e8*8-800.5e6*1.005', '67,497,500'], ['(1.09*8/8.005-1.005)*100', '8.43'],
    ['8.005*1.005/1.09', '7.3808'], ['(8.005*1.005/1.09/8-1)*100', '−7.74'], ['1.09e8*7.2-800.5e6*1.005', '−19,702,500'], ['(1.09*7.2/8.005-1.005)*100', '−2.46'], ['1.09e8*6-800.5e6*1.005', '−150,502,500'], ['(1.09*6/8.005-1.005)*100', '−18.80'],
    ['800.5e6/5', '160,100,000'], ['(1.09*8/8.005-1.005)*500', '42.2'], ['(1.09*6/8.005-1.005)*500', '−94.0'], ['(1.09*7.2/8.005-1.005)*500', '-12.3'],
    ['100*0.009', '0.90'], ['120*(0.01-0.008)', '0.24'], ['100*0.009-120*0.002', '0.66'], ['20/(100*0.009-120*0.002)', '30.3'], ['100*0.005-120*0.004', '0.02'],
    ['(8-5-1.5)-(2-1-0)', '0.5'], ['(8-5)-(2-1)', '2.0'],
    ['10*1.1', '11.00'], ['11*1.05/1.03', '11.21'], ['11*1.05/1.03', '11.2136'], ['(11*1.05/1.03/10-1)*100', '12.1'], ['11*Math.pow(1.05/1.03,0.75)', '11.1598'], ['11*Math.pow(1.05/1.03,0.5)', '11.1063'], ['11*Math.pow(1.05/1.03,0.25)', '11.053'],
    ['1+1.5*4-0.5*2+0.5*1', '6.50'], ['1+1.5*1.5-0.5*2-0.5*1', '1.75'], ['6.5-4', '2.50'], ['1.75-1.5', '0.25'], ['(6.5-4)-(1.75-1.5)', '2.25'],
    ['900/10/30', '3.0'], ['600/10/60', '1.0'], ['(30/60-1)*100', '−50'], ['30/45*100', '67']
  ]
});
