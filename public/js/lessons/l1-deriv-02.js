/* Level I Derivatives, Learning Module 2: Forward Commitment and Contingent Claim Features and Instruments.
   Original teaching text written for this site. */
LESSON('r1-deriv-02', {
  minutes: 80,
  why: 'Every derivative you will meet at any level is built from two ideas: a promise that both sides must keep, or a right that one side has paid for. This chapter takes the main contracts one at a time (forwards, futures, swaps, options and credit derivatives), shows how each one works, and works out who gains and who loses, to the dollar. The pricing chapters that follow assume you can draw these gains and losses from memory.',
  before: ['r1-deriv-01'],
  outcomes: [
    'Define forward contracts, futures contracts, swaps, call and put options, and credit derivatives, and compare their basic characteristics',
    'Work out the value at expiration and the profit of a long or a short position in a call or a put option',
    'Contrast forward commitments with contingent claims'
  ],
  /* the path through the chapter: each part says why it comes where it does */
  parts: [
    { from: 'two-families', h: 'Sort them into two families', why: 'Every contract in this chapter is either a promise or a right, so that split comes first.' },
    { from: 'forwards', h: 'Promises: forwards, futures and swaps', why: 'A promise is the simpler idea. A forward is one promise, a future is a safer version of it, and a swap is a string of them.' },
    { from: 'option-terms', h: 'Rights: calls and puts', why: 'Once you know what a promise can cost you, it is clear why somebody would pay for a way out of it.' },
    { from: 'credit-derivatives', h: 'Rights that depend on a default', why: 'A credit derivative uses the same pay-now, collect-if idea as an option, but the trigger is a borrower failing to pay.' },
    { from: 'contrast', h: 'Set the two families against each other', why: 'With every contract understood on its own, you can compare them and see which one suits which view.' }
  ],
  sections: [
    { id: 'two-families', h: 'A promise or a right: the two families', q: 'What are the two basic kinds of derivative?',
      link: 'The last chapter said what a derivative is and where it trades. We start here by sorting all of them into two groups, because everything else follows from which group a contract is in.',
      los: [0, 2], blocks: [
      { h3: 'Two ways to deal with a price you fear' },
      { p: 'You want to buy a friend’s car in six months, and you worry the price will rise. You have two choices. You can both sign an agreement today: in six months you **will** buy it for $6,000. Or you can pay your friend $300 today for the right to buy it for $6,000 in six months, **if you still want to**.' },
      { p: 'In the first deal both of you are bound. If the car is worth only $4,500 in six months, you still pay $6,000. In the second deal only your friend is bound. If the car is worth $4,500, you walk away and lose just the $300. That extra freedom is why the second deal costs money at the start and the first one does not.' },
      { h3: 'The names for the two deals' },
      { def: ['Forward commitment', 'A contract in which both sides are obliged to trade at a future date, on terms fixed today. Forwards, futures and swaps are forward commitments. No price is normally paid at the start for entering one.'] },
      { def: ['Contingent claim', 'A contract whose payment depends on something happening, such as a price ending above a set level or a borrower defaulting. One side holds a right and pays for it; the other side has the duty to perform. Options and credit derivatives are contingent claims.'] },
      { p: '"Contingent" just means "depending on". A contingent claim pays only if a condition is met. A forward commitment is always settled, whatever has happened to the price.' },
      { table: { caption: 'The five contracts in this chapter, sorted', head: ['Contract', 'Family', 'In one line'], rows: [
        ['Forward', 'Forward commitment', 'A private promise to trade once, later, at a price fixed now'],
        ['Future', 'Forward commitment', 'The same promise, standardised, traded on an exchange and settled every day'],
        ['Swap', 'Forward commitment', 'A promise to exchange payments on several dates'],
        ['Option (call or put)', 'Contingent claim', 'A paid-for right to buy or to sell at a set price'],
        ['Credit derivative', 'Contingent claim', 'A paid-for right to be compensated if a borrower defaults']
      ] } },
      { h3: 'Words carried over from the last chapter' },
      { list: [
        '**Underlying.** The thing whose price drives the contract: a share, a barrel of fuel, an interest rate, a borrower’s credit.',
        '**Long and short.** The long side agreed to buy, or bought the contract. The short side agreed to sell, or sold the contract.',
        '**Spot price.** The price for delivery now. We write it `S₀` today and `S_T` at the contract’s end, time T.',
        '**Over the counter and exchange-traded.** Over the counter (OTC) means a private deal between two parties, often with a dealer. Exchange-traded means standard contracts dealt through an organised market.',
        '**Counterparty credit risk.** The risk that the other side does not do what it owes you.'
      ] },
      { h3: 'Our running example' },
      { p: 'We follow one invented market: marine fuel, priced by the barrel. **Skerry Ferries** burns fuel and fears a rising price. **Kilbrae Oil** produces fuel and fears a falling one. Fuel for delivery in six months can be fixed today at $60 a barrel. Using one market for every contract lets us compare them fairly at the end of the chapter.' },
      { trap: '"Forward commitment" is the name of a family, not another word for a forward contract. A swap is a forward commitment too.' },
      { key: 'A forward commitment binds both sides and normally costs nothing at the start; a contingent claim binds only the seller, pays only if a condition is met, and has to be paid for.' }
    ] },

    { id: 'forwards', h: 'Forward contracts', q: 'What does each side gain or lose from one private promise?',
      link: 'You now know that a forward commitment binds both sides. The forward contract is that promise in its plainest form, so it is the first contract to learn.',
      los: [0], blocks: [
      { h3: 'What the contract says' },
      { p: 'Skerry and Kilbrae agree today that in six months Skerry will buy 10,000 barrels from Kilbrae at $60. No money moves today. Skerry has agreed to buy, so it is the **long** side. Kilbrae has agreed to sell, so it is the **short** side.' },
      { def: ['Forward contract', 'An over-the-counter contract in which two parties agree today that one will buy, and the other will sell, a set quantity of an underlying at a set future date, for a price fixed today.'] },
      { p: 'The price fixed in the contract is the **forward price**, written `F₀`. The CFA curriculum often writes `F₀(T)`, which adds the end date T. Because the deal is private, the two sides can choose any size, date, quality and place they like. That freedom is the main attraction of a forward.' },
      { h3: 'Working out who gains' },
      { p: 'Suppose fuel trades at $72 when the contract ends. Skerry buys at $60 something worth $72, so it gains $12 a barrel. Kilbrae sells at $60 something worth $72, so it loses $12. If fuel is at $51, Skerry must pay $60 for something worth $51 and loses $9, and Kilbrae gains $9.' },
      { p: 'The pattern is the same at any price. The long side receives an asset worth `S_T` and pays `F₀`. The short side does the reverse. The amount each side gains at the end is called the contract’s **payoff**, or its value at expiration.' },
      { formula: 'Long forward payoff = S_T − F₀; Short forward payoff = F₀ − S_T', name: 'Payoff of a forward at expiration, per unit', vars: [['S_T', 'spot price when the contract ends'], ['F₀', 'forward price fixed at the start']], where: 'Multiply by the number of units in the contract. The two payoffs always add to zero.' },
      { fig: { type: 'line', title: 'A forward at $60: one side’s gain is the other side’s loss', x: 'Fuel price at expiration ($)', y: 'Payoff per barrel ($)', xTicks: [40, 50, 60, 70, 80], series: [{ name: 'Long forward', pts: [[40, -20], [51, -9], [60, 0], [72, 12], [80, 20]] }, { name: 'Short forward', pts: [[40, 20], [51, 9], [60, 0], [72, -12], [80, -20]], dash: true }], note: 'Both lines are straight, and both cross zero at the forward price.' } },
      { p: 'Nothing was paid at the start, so for a forward the payoff **is** the profit. Remember this, because it stops being true when we reach options.' },
      { h3: 'How far gains and losses can go' },
      { list: [
        '**Long side.** The gain has no limit, because the price can rise without limit. The largest loss is `F₀`, here $60 a barrel, if the price falls to zero.',
        '**Short side.** The largest gain is `F₀`. The loss has no limit.'
      ] },
      { h3: 'Two ways to settle' },
      { p: 'In **physical delivery** the asset really changes hands: Kilbrae ships the barrels and Skerry pays $60 for each. In **cash settlement** nothing is shipped. The losing side simply pays the difference between the spot price and the forward price. The two routes leave each side in the same position.' },
      { worked: { title: 'Worked example: Skerry’s forward, settled in cash', setup: 'Skerry is long 10,000 barrels at $60. It buys the fuel it needs in the ordinary market on the day. Find its total cost when the price ends at $72, and again when it ends at $51.',
        steps: [
          'At $72, the forward pays Skerry `($72 − $60) × 10,000 = **$120,000**`',
          'It buys fuel in the market for `$72 × 10,000 = $720,000`',
          'Net cost: `$720,000 − $120,000 = **$600,000**`, or $60 a barrel',
          'At $51, the forward pays `($51 − $60) × 10,000 = −$90,000`, so Skerry pays Kilbrae $90,000',
          'It buys fuel in the market for `$51 × 10,000 = $510,000`',
          'Net cost: `$510,000 + $90,000 = **$600,000**`, again $60 a barrel'
        ],
        answer: 'Whatever happens, Skerry pays $60 a barrel. The forward removed the risk of a rise and also gave up the benefit of a fall.' } },
      { h3: 'The weak point: will the other side pay?' },
      { p: 'At $72 Kilbrae owes Skerry $120,000. If Kilbrae has gone bust, Skerry may not get it. This is counterparty credit risk, and in a forward it can build up for months, because traditionally nothing is paid until the end. Large users reduce it by asking for a deposit of cash or securities, called **collateral** or margin, as the contract’s value moves.' },
      { trap: 'A forward normally has a value of zero to both sides on day one. Its forward **price** is not zero: the price is $60 and the value is $0. The two words mean different things in derivatives.' },
      { tip: 'Whichever contract you face, say the long side as "I get S and pay F". The payoff `S_T − F₀` then writes itself, and the short side is the same with the sign flipped.' },
      { key: 'A forward is a private, customised promise with payoff `S_T − F₀` to the long side and `F₀ − S_T` to the short side; nothing is paid at the start, so payoff equals profit.' }
    ] },

    { id: 'futures', h: 'Futures contracts', q: 'How do you make the same promise safe between strangers?',
      link: 'A forward works well if you trust the other side and can find someone with exactly opposite needs. Futures were designed to remove both problems.',
      los: [0], blocks: [
      { h3: 'Fixing two problems at once' },
      { p: 'Skerry’s forward has two drawbacks. It depends on Kilbrae being able to pay, and it is hard to leave early, because no one else wants a contract written exactly for these two firms. An exchange solves both. It makes every contract identical, so anyone can trade with anyone, and it puts a clearing house in the middle, so nobody has to trust a stranger.' },
      { eg: 'A forward is like a suit made for you: a perfect fit, and very hard to resell. A future is like a suit off the rack: it may not fit exactly, but the shop has thousands, the price is on the tag and you can hand it on tomorrow.' },
      { def: ['Futures contract', 'A standardised forward commitment that trades on an exchange. The exchange sets the size, quality, delivery dates and place, a clearing house stands between buyer and seller, and gains and losses are settled in cash every day.'] },
      { h3: 'What the exchange fixes' },
      { p: 'In our market the exchange lists a fuel future with a **contract size** of 1,000 barrels. The only thing left for traders to agree is the price, called the **futures price**. A move of $1 a barrel is worth $1,000 per contract. To cover 10,000 barrels, Skerry would buy 10 contracts.' },
      { p: 'After a trade is agreed, the **clearing house** becomes the buyer to every seller and the seller to every buyer. If one trader fails, the clearing house still pays the other. A clearing house in this role is also called a **central counterparty**.' },
      { h3: 'Leaving early' },
      { p: 'A trader who is long one contract can sell the identical contract at any time before it ends. The two positions cancel at the clearing house, and the trader is out. This is **closing out** (or offsetting) the position. Many futures positions are closed out this way rather than held to delivery.' },
      { p: 'The number of contracts that exist and have not yet been closed is the **open interest**. Each open contract has one long and one short, but it is counted once. If a new buyer trades with a new seller, open interest rises by one. If an existing long sells to a new buyer, the contract just changes hands and open interest stays the same. If a long and a short both close out against each other, it falls by one.' },
      { h3: 'Limits on how fast prices can move' },
      { p: 'Some exchanges set **price limits**: the largest move allowed in a day from the last settlement price. If the limit is reached, no trades happen beyond it. Others use a **circuit breaker**, which pauses trading for a while and then restarts it. Both give traders time to find cash and think. Neither one changes what the contract is finally worth.' },
      { h3: 'Futures and forwards compared' },
      { table: { caption: 'Forward and futures contracts', head: ['Feature', 'Forward', 'Future'], rows: [
        ['Where it trades', 'Over the counter', 'On an exchange'],
        ['Terms', 'Whatever the two sides agree', 'Standard; only the price is negotiated'],
        ['Other side', 'The counterparty itself', 'The clearing house'],
        ['Credit risk', 'Higher, unless margined or cleared', 'Very low'],
        ['Gains and losses paid', 'Usually at the end', 'Every day'],
        ['Deposit at the start', 'Only if negotiated', 'Always required'],
        ['Leaving early', 'Negotiate with the other side', 'Trade the opposite way on the exchange'],
        ['Privacy and flexibility', 'High', 'Low: prices are public and terms are fixed']
      ] } },
      { trap: 'Futures are not "risk-free because of the clearing house". The clearing house takes away nearly all of the risk that the other side fails. The risk that the price moves against you is all still there.' },
      { key: 'A future is a forward that has been standardised, listed and guaranteed by a clearing house, which makes it easy to leave and very low in credit risk, at the cost of a tailored fit.' }
    ] },

    { id: 'margin', h: 'Futures margin: the daily mark to market', q: 'How does money move in and out of a futures account each day?',
      link: 'The clearing house promises to pay every winner. The daily margin system is how it makes sure the losers have already handed over the money.',
      los: [0], blocks: [
      { h3: 'Pay as you go' },
      { p: 'If you lend a neighbour money and let the debt grow for six months, you may never see it. If they settle with you every evening, the most you can lose is one day’s worth. A futures exchange works the second way. At the end of each day it publishes a **settlement price**, usually based on the last trades. Every account is then credited or debited with that day’s gain or loss in cash. This is called **marking to market**.' },
      { formula: 'Daily gain to the long = (f_t − f_(t−1)) × Contract size × Number of contracts', name: 'Daily settlement of a futures position', vars: [['f_t', 'today’s settlement price'], ['f_(t−1)', 'yesterday’s settlement price (on the first day, the price you traded at)']], where: 'The short side gets the same amount with the opposite sign.' },
      { h3: 'Three margin words' },
      { p: 'To make sure a trader can cover a bad day, the exchange holds a deposit. It is called margin, but it is not a loan and not part of the price. It is good-faith money that stays yours unless you lose it.' },
      { list: [
        '**Initial margin.** The deposit both the buyer and the seller must make before trading. In our market it is $5,000 a contract.',
        '**Maintenance margin.** A lower floor. In our market it is $3,500 a contract. As long as the balance is at or above the floor, nothing is asked.',
        '**Variation margin.** The cash you must add when the balance falls **below** the floor. The demand itself is a **margin call**, and you must bring the account back up to the **initial** margin, not just to the floor.'
      ] },
      { p: 'If the trader does not pay in time, the position is closed out for them. Money above the initial margin can be taken out at any time.' },
      { h3: 'Following one account for six days' },
      { p: 'Skerry buys one contract of 1,000 barrels at $60.00 and closes it out on day 6 at the settlement price. The table shows its account. Read it row by row: start with the opening balance, add the day’s gain or loss, compare the result with $3,500, then add cash if needed.' },
      { table: { caption: 'Margin account of a long position in one contract ($)', head: ['Day', 'Settlement price', 'Opening balance', 'Gain or loss', 'Balance before call', 'Margin call', 'Closing balance'], rows: [
        ['0', '60.00', '5,000', '0', '5,000', '0', '5,000'],
        ['1', '59.20', '5,000', '−800', '4,200', '0', '4,200'],
        ['2', '58.10', '4,200', '−1,100', '3,100', '1,900', '5,000'],
        ['3', '58.60', '5,000', '+500', '5,500', '0', '5,500'],
        ['4', '57.00', '5,500', '−1,600', '3,900', '0', '3,900'],
        ['5', '56.40', '3,900', '−600', '3,300', '1,700', '5,000'],
        ['6', '61.50', '5,000', '+5,100', '10,100', '0', '10,100']
      ] } },
      { worked: { title: 'Worked example: days 2, 4 and 6 in detail', setup: 'Initial margin $5,000, maintenance margin $3,500, contract size 1,000 barrels.',
        steps: [
          'Day 2 loss: `(58.10 − 59.20) × 1,000 = −$1,100`',
          'Day 2 balance: `4,200 − 1,100 = $3,100`. This is below 3,500, so there is a call',
          'Day 2 call, back to the initial margin: `5,000 − 3,100 = **$1,900**`',
          'Day 4 loss: `(57.00 − 58.60) × 1,000 = −$1,600`, so the balance is `5,500 − 1,600 = $3,900`. This is above 3,500, so no cash is needed',
          'Day 6 gain: `(61.50 − 56.40) × 1,000 = $5,100`, so the balance is `5,000 + 5,100 = **$10,100**`',
          'Total cash paid in: `5,000 + 1,900 + 1,700 = $8,600`',
          'Overall profit: `10,100 − 8,600 = **$1,500**`'
        ],
        answer: 'Check it the short way: `(61.50 − 60.00) × 1,000 = $1,500`. Daily settlement changed when the cash moved, not how much was made in total.' } },
      { fig: { type: 'line', title: 'The balance before any call: two dips below the floor', x: 'Day', y: 'Account balance ($)', xTicks: [0, 1, 2, 3, 4, 5, 6], series: [{ name: 'Balance before call', pts: [[0, 5000], [1, 4200], [2, 3100], [3, 5500], [4, 3900], [5, 3300], [6, 10100]] }, { name: 'Maintenance margin', pts: [[0, 3500], [6, 3500]], dash: true }], note: 'Calls come on days 2 and 5, the only two days the balance drops under $3,500.' } },
      { h3: 'What happened on the other side' },
      { p: 'The trader who sold the contract also deposited $5,000. Their gains and losses mirror Skerry’s, so their balance ran 5,800, 6,900, 6,400, 8,000, 8,600 and finally 3,500. Skerry’s $1,500 gain is their $1,500 loss. And they got no margin call: 3,500 is **at** the floor, not below it.' },
      { h3: 'Finding the price that triggers a call' },
      { p: 'The long side has $1,500 of room before the first call: `5,000 − 3,500`. Spread over 1,000 barrels that is $1.50 a barrel. So if no money has been added or taken out, a long at $60.00 gets a call once the settlement price is below $58.50. A short at $60.00 gets one once it is above $61.50.' },
      { formula: 'Trigger price for a long = f₀ − (Initial margin − Maintenance margin) ÷ Contract size', name: 'Futures price below which the first margin call comes', vars: [['f₀', 'futures price at which the position was opened']], where: 'For a short position, add the fraction instead of subtracting it.' },
      { h3: 'Daily settlement is spreading beyond futures' },
      { p: 'Many over-the-counter contracts now work in a similar way. Dealers often have to exchange margin on private contracts, and many standard swaps must go through a central counterparty. So the old line, "futures are margined and forwards are not", is a good first rule but no longer the whole truth.' },
      { trap: 'After a margin call you top up to the **initial** margin. An answer choice of $400 on day 2 (`3,500 − 3,100`) has topped up only to the maintenance margin. The right answer is $1,900.' },
      { tip: 'Do not confuse futures margin with buying shares on margin (Equity Issuance and Trading chapter). There, margin is your share of the purchase and the rest is borrowed. Here nothing is borrowed: margin is only a deposit.' },
      { key: 'Every day the loser’s cash goes to the winner; if the balance falls below the maintenance margin, the trader must refill it to the initial margin at once.' }
    ] },

    { id: 'swaps', h: 'Swaps', q: 'What if you need the same promise again and again?',
      link: 'Forwards and futures settle one trade on one date. Many real risks, such as a loan with a floating rate, come back every few months, and a swap handles all those dates in one contract.',
      los: [0], blocks: [
      { h3: 'Trading one stream of payments for another' },
      { p: 'Imagine your rent changes every month with the market, and your friend’s rent is fixed. You want certainty; your friend thinks rents will fall. You agree to pay each other the difference each month. If the market rent is above your friend’s fixed rent, your friend pays you. If it is below, you pay your friend. Neither of you moves house. You have swapped payments, not homes.' },
      { def: ['Swap', 'An over-the-counter contract in which two parties agree to exchange a series of payments on set dates. Usually one side pays a fixed amount and the other a floating amount that depends on the underlying.'] },
      { p: 'The most common type is the **interest rate swap**. One side pays a fixed rate, called the **swap rate**. The other pays a floating rate, called the **market reference rate** (MRR), which is the current short-term rate in the market and is reset each period. The fixed-rate payer is usually described as the long side of the swap, and gains when rates rise.' },
      { h3: 'The amount the interest is worked out on' },
      { p: 'Both interest payments are calculated on the same sum, the **notional principal**. In an interest rate swap this sum is never exchanged. It is only a number for the calculation. And since both sides owe interest in the same currency on the same day, only the difference is paid. This is called **netting**.' },
      { formula: 'Net payment to the fixed-rate payer = (MRR − Swap rate) × Notional × Period', name: 'Net payment on an interest rate swap', vars: [['MRR', 'market reference rate for the period, set at its start'], ['Period', 'length of the period in years, such as 0.5 for six months']], where: 'A negative answer means the fixed-rate payer pays. The floating-rate payer gets the opposite amount.' },
      { h3: 'Skerry fixes the rate on its loan' },
      { p: 'Skerry has borrowed $20 million for two years at a floating rate of MRR plus 1.50%, with interest every six months. It fears rising rates. It enters a two-year swap with a bank, on a notional of $20 million: Skerry pays 4.00% fixed and receives MRR. The rate for each period is known at its start and paid at its end.' },
      { worked: { title: 'Worked example: the four net payments', setup: 'MRR turns out to be 3.50%, 3.90%, 4.40% and 4.80% at the start of the four half-year periods. Find each net payment to Skerry.',
        steps: [
          'Skerry’s fixed payment is the same each time: `$20,000,000 × 4.00% × 0.5 = $400,000`',
          'Period 1: the bank owes `$20,000,000 × 3.50% × 0.5 = $350,000`. Net: `350,000 − 400,000 = **−$50,000**`, so Skerry pays',
          'Period 2: the bank owes `$20,000,000 × 3.90% × 0.5 = $390,000`. Net: `**−$10,000**`, so Skerry pays',
          'Period 3: the bank owes `$20,000,000 × 4.40% × 0.5 = $440,000`. Net: `**+$40,000**`, so Skerry receives',
          'Period 4: the bank owes `$20,000,000 × 4.80% × 0.5 = $480,000`. Net: `**+$80,000**`, so Skerry receives'
        ],
        answer: 'Skerry pays when MRR is below 4.00% and receives when it is above. Only these small net amounts move, never the $20 million.' } },
      { fig: { type: 'timeline', title: 'Net payments to the fixed-rate payer ($)', from: 0, to: 4, unit: 'Period', flows: [[1, '−50,000', 'pays'], [2, '−10,000', 'pays'], [3, '+40,000', 'receives'], [4, '+80,000', 'receives']], note: 'Each amount is known at the start of its period and paid at the end.' } },
      { worked: { title: 'Worked example: loan and swap together', setup: 'Show that Skerry’s total interest cost is fixed, using periods 1 and 4.',
        steps: [
          'Period 1 loan rate: `3.50% + 1.50% = 5.00%`, so loan interest is `$20,000,000 × 5.00% × 0.5 = $500,000`',
          'Add the $50,000 paid on the swap: `500,000 + 50,000 = **$550,000**`',
          'Period 4 loan rate: `4.80% + 1.50% = 6.30%`, so loan interest is `$20,000,000 × 6.30% × 0.5 = $630,000`',
          'Take off the $80,000 received on the swap: `630,000 − 80,000 = **$550,000**`',
          'As a yearly rate: `550,000 ÷ 20,000,000 × 2 = **5.50%**`'
        ],
        answer: 'The floating parts cancel. Skerry pays the 4.00% swap rate plus its 1.50% loan margin, 5.50% a year, whatever happens to rates.' } },
      { h3: 'How swaps relate to forwards' },
      { p: 'Look at any one of the four dates. Skerry has promised to pay a fixed amount and receive an unknown one, which is just what a forward does. So a swap is like a row of forwards, one for each date, all agreed today at one single fixed rate. Like a forward, it normally has a value of zero to both sides at the start. The chapter Pricing and Valuation of Interest Rate and Other Swaps builds on this.' },
      { h3: 'Other features and other kinds' },
      { list: [
        '**Credit risk.** Either side can end up owing the other, so both face counterparty credit risk. It is reduced by netting, by collateral, and by clearing standard swaps through a central counterparty.',
        '**Other underlyings.** An equity swap pays the return on a share or an index. A commodity swap pays a commodity’s market price against a fixed price. A currency swap exchanges payments in two currencies, and there the principal amounts usually are exchanged too.'
      ] },
      { trap: 'Remember the half year. An answer built on a full year’s interest (such as $100,000 in period 1) forgot to multiply by 0.5. Also, the last payment uses the rate set at the **start** of the last period, not the rate on the final day.' },
      { key: 'A swap is a chain of forward commitments in one contract; in an interest rate swap only the net interest is paid, and the notional principal never changes hands.' }
    ] },

    { id: 'option-terms', h: 'Options: the words you need first', q: 'What exactly does an option buyer pay for?',
      link: 'Every contract so far could force you to trade at a bad price. An option takes that force away for one side, so we now cross into the second family.',
      los: [0], blocks: [
      { h3: 'A right, not a duty' },
      { p: 'Think of car insurance. You pay a premium at the start. If you crash, the insurer must pay. If you do not crash, you lose the premium and nothing else. You are never forced to claim, but the insurer is always forced to pay a valid claim. An option has exactly this shape.' },
      { def: ['Option', 'A contract that gives its buyer the right, but not the obligation, to buy or to sell an underlying at a fixed price, on or before a set date. The buyer pays the seller for this right at the start.'] },
      { h3: 'Two kinds of right' },
      { list: [
        '**Call option.** The right to **buy** the underlying at the fixed price. It is valuable when the price rises.',
        '**Put option.** The right to **sell** the underlying at the fixed price. It is valuable when the price falls.'
      ] },
      { tip: 'You **call** something towards you, so a call buys. You **put** something onto someone else, so a put sells.' },
      { h3: 'The four words in every option question' },
      { list: [
        '**Exercise price (X).** The fixed price at which the holder may trade. It is also called the strike price.',
        '**Premium.** The price of the option itself, paid by the buyer to the seller at the start. We write `c₀` for a call and `p₀` for a put.',
        '**Expiration date (T).** The last day of the right. After it, the option is worth nothing.',
        '**Exercise.** Using the right. The holder decides; the seller must go along.'
      ] },
      { p: 'The seller of an option is also called the **writer**. The seller takes in the premium on day one and keeps it whatever happens. In return the seller must trade at X if the holder says so.' },
      { h3: 'When it can be used' },
      { p: 'A **European** option can be exercised only on the expiration date. An **American** option can be exercised on any day up to and including it. The names have nothing to do with where the options trade. At expiration the two are worth the same, so everything in this chapter holds for both.' },
      { h3: 'Four positions, not two' },
      { p: 'There are two kinds of option, and you can buy or sell each one. That makes four positions. Be careful with the words long and short here: they tell you whether someone bought or sold **the option**, not whether they want the price to rise.' },
      { table: { caption: 'The four basic option positions', head: ['Position', 'Pays or receives the premium', 'Right or duty', 'Hopes the price'], rows: [
        ['Long call', 'Pays', 'Right to buy at X', 'Rises'],
        ['Short call', 'Receives', 'Duty to sell at X if asked', 'Does not rise'],
        ['Long put', 'Pays', 'Right to sell at X', 'Falls'],
        ['Short put', 'Receives', 'Duty to buy at X if asked', 'Does not fall']
      ] } },
      { h3: 'The options in our fuel market' },
      { p: 'Two options are on offer, each lasting six months. A call with an exercise price of $60 costs $4 a barrel. A put with an exercise price of $60 also costs $4 a barrel. Each contract covers 1,000 barrels, so either one costs `$4 × 1,000 = $4,000`.' },
      { h3: 'Who has to worry about whom' },
      { p: 'Once the premium is paid, the buyer owes nothing more, so the seller has no reason to worry about the buyer. The buyer must worry about the seller. So counterparty credit risk in an option runs one way: only the buyer bears it. In a forward or a swap either side may end up owing the other, so it runs both ways. On an exchange, option sellers must deposit margin and the clearing house guarantees the contract.' },
      { trap: 'A short put means you may have to **buy**. The put holder sells, so the put seller is the one who has to take the goods and pay X. Do not match "short" with "sells the underlying".' },
      { key: 'An option buyer pays a premium for a right to buy (call) or sell (put) at X; the seller keeps the premium and must perform if asked.' }
    ] },

    { id: 'call-payoff', h: 'Calls: value and profit at expiration', q: 'What do the buyer and seller of a call end up with?',
      link: 'You have the words. The next step is to put numbers on them, starting with the call because it looks most like the long forward you already know.',
      los: [1], blocks: [
      { h3: 'Decide first, then count' },
      { p: 'Skerry buys the $60 call for $4 a barrel. Six months later, on the last day, it asks one question: is the market price above $60? If fuel is at $75, the right to buy at $60 is worth $15, so Skerry uses it. If fuel is at $45, nobody would pay $60 for it, so Skerry lets the option lapse. The right is then worth zero, never less than zero.' },
      { formula: 'c_T = max(0, S_T − X)', name: 'Value of a call at expiration (to the buyer)', vars: [['c_T', 'value of the call at expiration, also called its payoff'], ['S_T', 'price of the underlying at expiration'], ['X', 'exercise price']], where: 'The word max means "take the larger of the two". The seller’s payoff is the same amount with a minus sign: `−max(0, S_T − X)`.' },
      { h3: 'From value to profit' },
      { p: 'Value at expiration ignores what the option cost. **Profit** takes the cost off. The buyer’s profit is the value less the premium. The seller’s profit is the premium less the value. We ignore the interest that could have been earned on the premium over six months, as exam questions at this level normally do.' },
      { formula: 'Long call profit = max(0, S_T − X) − c₀; Short call profit = c₀ − max(0, S_T − X)', name: 'Profit on a call at expiration', vars: [['c₀', 'premium paid at the start']], where: 'The CFA curriculum uses the Greek capital letter `Π` for profit.' },
      { worked: { title: 'Worked example: the $60 call at three prices', setup: 'Exercise price $60, premium $4. Find the value and the profit per barrel to each side if fuel ends at $45, $62 and $75.',
        steps: [
          'At $45: value `max(0, 45 − 60) = max(0, −15) = 0`. Buyer’s profit `0 − 4 = **−$4**`. Seller’s profit `**+$4**`',
          'At $62: value `max(0, 62 − 60) = 2`. Buyer’s profit `2 − 4 = **−$2**`. Seller’s profit `**+$2**`',
          'At $75: value `max(0, 75 − 60) = 15`. Buyer’s profit `15 − 4 = **$11**`. Seller’s profit `**−$11**`',
          'For one contract of 1,000 barrels at $75: buyer’s profit `$11 × 1,000 = $11,000`'
        ],
        answer: 'The buyer cannot lose more than $4 a barrel. The seller cannot gain more than $4 a barrel. One side’s profit is always the other side’s loss.' } },
      { h3: 'Exercise even when you lose money overall' },
      { p: 'The $62 case catches many people. Skerry makes a loss of $2, yet it should still exercise. The $4 is already spent. Using the option brings back $2 of it; letting it lapse brings back nothing. So the decision to exercise compares `S_T` with X only. The premium has no part in it.' },
      { h3: 'The price at which nobody wins' },
      { p: 'The buyer breaks even when the value just covers the premium: `S_T − X = c₀`. Add X to both sides and you have the **break-even price**.' },
      { formula: 'Break-even price of a call = X + c₀', name: 'Break-even price of a call', vars: [['X', 'exercise price'], ['c₀', 'premium']], where: 'Here `60 + 4 = $64`. It is the same price for the buyer and the seller.' },
      { fig: { type: 'line', title: 'Profit on the $60 call: a floor for the buyer, a cap for the seller', x: 'Fuel price at expiration ($)', y: 'Profit per barrel ($)', xTicks: [40, 50, 60, 70, 80], series: [{ name: 'Long call', pts: [[40, -4], [60, -4], [80, 16]] }, { name: 'Short call', pts: [[40, 4], [60, 4], [80, -16]], dash: true }], note: 'The lines bend at the exercise price, $60, and cross zero at the break-even price, $64.' } },
      { h3: 'The limits on each side' },
      { list: [
        '**Buyer.** Largest loss is the premium, $4. The gain has no limit, because the price can rise without limit.',
        '**Seller.** Largest gain is the premium, $4. The loss has no limit. This is the riskiest of the four positions unless the seller already owns the underlying.'
      ] },
      { trap: 'Read the question for "value" or "profit". At $75 the **value** of the call is $15 and the buyer’s **profit** is $11. Both numbers will usually be among the choices.' },
      { key: 'A call is worth `max(0, S_T − X)` at expiration; the buyer’s profit is that value less the premium, the seller’s is the exact opposite, and both break even at `X + c₀`.' }
    ] },

    { id: 'put-payoff', h: 'Puts: value and profit at expiration', q: 'What do the buyer and seller of a put end up with?',
      link: 'The call paid out when the price rose. A put is the same idea turned around, so you can reuse every step and change only the direction.',
      los: [1], blocks: [
      { h3: 'The same three steps, the other way round' },
      { p: 'Kilbrae produces fuel and fears a fall. It buys the $60 put for $4 a barrel. If fuel ends at $45, the right to sell at $60 is worth $15. If fuel ends at $75, nobody would sell at $60 what the market buys at $75, so Kilbrae lets the put lapse.' },
      { formula: 'p_T = max(0, X − S_T)', name: 'Value of a put at expiration (to the buyer)', vars: [['p_T', 'value of the put at expiration, also called its payoff'], ['X', 'exercise price'], ['S_T', 'price of the underlying at expiration']], where: 'The seller’s payoff is `−max(0, X − S_T)`.' },
      { formula: 'Long put profit = max(0, X − S_T) − p₀; Short put profit = p₀ − max(0, X − S_T)', name: 'Profit on a put at expiration', vars: [['p₀', 'premium paid at the start']] },
      { worked: { title: 'Worked example: the $60 put at three prices', setup: 'Exercise price $60, premium $4. Find the value and the profit per barrel to each side if fuel ends at $45, $58 and $75.',
        steps: [
          'At $45: value `max(0, 60 − 45) = 15`. Buyer’s profit `15 − 4 = **$11**`. Seller’s profit `**−$11**`',
          'At $58: value `max(0, 60 − 58) = 2`. Buyer’s profit `2 − 4 = **−$2**`. Seller’s profit `**+$2**`. The buyer still exercises, to win back part of the premium',
          'At $75: value `max(0, 60 − 75) = max(0, −15) = 0`. Buyer’s profit `**−$4**`. Seller’s profit `**+$4**`'
        ],
        answer: 'The put rewards a fall. The buyer again cannot lose more than the premium.' } },
      { h3: 'Break-even, and how far it can go' },
      { p: 'The buyer breaks even when `X − S_T = p₀`. Rearranged, that is `S_T = X − p₀`. For our put it is `60 − 4 = $56`. Below $56 the buyer makes money and the seller loses it.' },
      { formula: 'Break-even price of a put = X − p₀', name: 'Break-even price of a put', vars: [['X', 'exercise price'], ['p₀', 'premium']] },
      { p: 'A call buyer’s gain had no limit. A put buyer’s does, because a price cannot fall below zero. If fuel became worthless, the put would be worth $60 and the buyer’s profit would be `60 − 4 = $56`. That is also the most the put seller can lose.' },
      { fig: { type: 'line', title: 'Profit on the $60 put: the buyer gains as the price falls', x: 'Fuel price at expiration ($)', y: 'Profit per barrel ($)', xTicks: [40, 50, 60, 70, 80], series: [{ name: 'Long put', pts: [[40, 16], [60, -4], [80, -4]] }, { name: 'Short put', pts: [[40, -16], [60, 4], [80, 4]], dash: true }], note: 'The lines bend at the exercise price, $60, and cross zero at the break-even price, $56.' } },
      { h3: 'Working backwards from a profit' },
      { p: 'Exam questions sometimes give the profit and ask for the price. Write the profit formula, drop the max because the option must have been exercised, and solve.' },
      { worked: { title: 'Worked example: what price gave the put seller a $5 loss?', setup: 'A trader sold the $60 put for $4 and lost $5 a barrel. Find the price of fuel at expiration.',
        steps: [
          'The seller lost more than nothing, so the put was exercised: Profit = `p₀ − (X − S_T)`',
          'Put in the numbers: `−5 = 4 − (60 − S_T)`',
          'Remove the bracket: `−5 = 4 − 60 + S_T = −56 + S_T`',
          'Add 56 to both sides: `S_T = **$51**`'
        ],
        answer: 'Check: at $51 the put is worth $9, and `4 − 9 = −$5`.' } },
      { trap: 'The put seller’s loss is large but **not** unlimited: at most `X − p₀`. "Unlimited loss" belongs to the short call (and the short forward), never to a put.' },
      { key: 'A put is worth `max(0, X − S_T)` at expiration; it breaks even at `X − p₀`, and because prices stop at zero both the buyer’s gain and the seller’s loss are capped at `X − p₀`.' }
    ] },

    { id: 'four-positions', h: 'All four option positions, and moneyness', q: 'How do you keep the four positions straight, and describe where an option stands?',
      link: 'You have worked out two payoffs from two sides. Lining the four results up in one place turns eight formulas into one picture you can remember.',
      los: [0, 1], blocks: [
      { h3: 'The four results in one table' },
      { p: 'Everything here comes from the last two sections. The numbers are for the $60 options with a $4 premium.' },
      { table: { caption: 'Profit limits and break-even prices per barrel', head: ['Position', 'Profit at expiration', 'Largest gain', 'Largest loss', 'Break-even'], rows: [
        ['Long call', '`max(0, S_T − X) − c₀`', 'No limit', '`c₀` = $4', '`X + c₀` = $64'],
        ['Short call', '`c₀ − max(0, S_T − X)`', '`c₀` = $4', 'No limit', '`X + c₀` = $64'],
        ['Long put', '`max(0, X − S_T) − p₀`', '`X − p₀` = $56', '`p₀` = $4', '`X − p₀` = $56'],
        ['Short put', '`p₀ − max(0, X − S_T)`', '`p₀` = $4', '`X − p₀` = $56', '`X − p₀` = $56']
      ] } },
      { p: 'Notice two patterns. Buyers of options have small, known losses and can have large gains. Sellers have small, known gains and can have large losses. Also, options are a **zero-sum** deal: the buyer’s profit and the seller’s profit always add to zero.' },
      { trap: 'Selling a put and buying a call both gain when the price rises, but they are not the same bet. The short put earns at most its premium. The long call pays a premium for an open-ended gain.' },
      { h3: 'Moneyness: would it pay to use it now?' },
      { p: '**Moneyness** describes where the current price of the underlying stands compared with the exercise price. Pretend the option had to be used this minute and ask whether that would bring in money. The premium plays no part.' },
      { table: { caption: 'Moneyness of a call and a put with the same exercise price', head: ['Price now', 'Call', 'Put'], rows: [
        ['Above X', '**In the money**: using it pays `S − X`', '**Out of the money**: using it would lose money'],
        ['Equal to X', '**At the money**', '**At the money**'],
        ['Below X', '**Out of the money**', '**In the money**: using it pays `X − S`']
      ] } },
      { p: 'An option far into the money is called **deep in the money**, and one far out is **deep out of the money**. With fuel at $70, the $60 call is in the money by $10 and the $60 put is out of the money. For a call and a put with the same X, when one is in the money the other must be out.' },
      { h3: 'Moneyness and the premium' },
      { p: 'An option that would already pay something costs more. Suppose three calls are on offer while fuel is at $60. The lower the exercise price, the better the right to buy, and the higher the premium. The worked example shows what that extra cost buys.' },
      { worked: { title: 'Worked example: three calls, two endings', setup: 'Fuel is at $60 today. Calls cost $6.90 with `X = 55`, $4.00 with `X = 60` and $2.10 with `X = 65`. Find the buyer’s profit on each if fuel ends at $67, and if it ends at $58.',
        steps: [
          'At $67, `X = 55`: `(67 − 55) − 6.90 = 12 − 6.90 = **$5.10**`',
          'At $67, `X = 60`: `(67 − 60) − 4.00 = 7 − 4.00 = **$3.00**`',
          'At $67, `X = 65`: `(67 − 65) − 2.10 = 2 − 2.10 = **−$0.10**`',
          'At $58, `X = 55`: `(58 − 55) − 6.90 = 3 − 6.90 = **−$3.90**`',
          'At $58, `X = 60` and `X = 65`: both lapse, so the losses are the premiums, `−$4.00` and `−$2.10`'
        ],
        answer: 'The in-the-money call costs most and pays off most often. The out-of-the-money call is cheap, but the price must climb further before it earns anything.' } },
      { p: 'Before expiration an option is usually worth more than using it now would bring, because there is still time for the price to move the right way. The chapter Pricing and Valuation of Options splits a premium into those two pieces.' },
      { trap: '"In the money" does not mean "in profit". At $67 the `X = 65` call is in the money by $2, yet its buyer has lost $0.10 after the premium.' },
      { key: 'Buyers risk only the premium and sellers can earn only the premium; moneyness compares the price with X and never looks at what the option cost.' }
    ] },

    { id: 'credit-derivatives', h: 'Credit derivatives', q: 'Can you insure yourself against a borrower who does not pay?',
      link: 'An option pays when a price passes a set level. Keep the same shape, a fee now for a payment later, but let the trigger be a default, and you have the last contract in the chapter.',
      los: [0], blocks: [
      { h3: 'Insurance on a loan' },
      { p: 'A pension fund owns $10 million face value of bonds issued by an invented company, Tarn Cement. The fund likes the interest but worries that Tarn may fail. It could sell the bonds. Or it could keep them and pay a dealer a regular fee, on the understanding that the dealer covers the loss if Tarn defaults. The second deal is a credit derivative.' },
      { def: ['Credit derivative', 'A contract whose payment depends on the credit of a borrower, such as whether a company or a government defaults on its debt.'] },
      { def: ['Credit default swap (CDS)', 'The most common credit derivative. The protection buyer pays a regular fee. In return the protection seller pays the buyer’s credit loss if a stated borrower has a credit event before the contract ends.'] },
      { h3: 'The words in the contract' },
      { list: [
        '**Reference entity.** The borrower whose default is being insured, here Tarn Cement. It is not a party to the contract. A CDS can also cover an index, which is a basket of many borrowers.',
        '**Protection buyer and protection seller.** The buyer pays the fee and is protected. The seller earns the fee and takes the risk.',
        '**Credit event.** What sets off the payment, such as bankruptcy or a missed payment on debt. The contract lists the events that count.',
        '**CDS spread.** The yearly fee, as a percentage of the notional. A riskier borrower has a higher spread.',
        '**Recovery rate.** The share of the debt’s face value that lenders still get back after a default. What is lost, `1 − Recovery rate`, is the **loss given default**.'
      ] },
      { h3: 'What the seller pays after a default' },
      { p: 'A default rarely wipes out a lender. Something is usually recovered. The CDS pays only the part that is lost.' },
      { formula: 'CDS payment = Notional × (1 − Recovery rate)', name: 'Payment to the protection buyer after a credit event', vars: [['Notional', 'amount of debt insured'], ['1 − Recovery rate', 'loss given default, as a share of face value']], where: 'If there is no credit event the payment is zero.' },
      { fig: { type: 'line', title: 'Payment on a $10 million CDS shrinks as more is recovered', x: 'Recovery rate after a default (%)', y: 'Payment to the buyer ($ million)', xTicks: [0, 20, 40, 60, 80, 100], series: [{ name: 'Payment to buyer', pts: [[0, 10], [35, 6.5], [60, 4], [100, 0]] }], marks: [{ x: 35, y: 6.5, label: '35% recovered: $6.5 million' }], note: 'Without a credit event, the payment is zero whatever the state of the borrower.' } },
      { worked: { title: 'Worked example: the pension fund’s protection', setup: 'The fund buys five-year protection on $10 million of Tarn debt at a CDS spread of 2.00% a year, paid every quarter. Tarn goes bankrupt just after the fifth quarterly payment, and the recovery rate is 35%. Ignore the time value of money.',
        steps: [
          'Each quarterly fee: `$10,000,000 × 2.00% ÷ 4 = $50,000`',
          'Fees paid before the default: `5 × $50,000 = $250,000`',
          'Payment from the seller: `$10,000,000 × (1 − 0.35) = **$6,500,000**`',
          'Protection buyer’s gain on the CDS alone: `$6,500,000 − $250,000 = **$6,250,000**`. The seller loses the same amount',
          'The bonds are now worth `$10,000,000 × 0.35 = $3,500,000`',
          'Bonds plus payment: `$3,500,000 + $6,500,000 = **$10,000,000**`'
        ],
        answer: 'The CDS made the fund whole on its bonds. The cost was $250,000 of fees. Had Tarn survived all five years, the fund would have paid `20 × $50,000 = $1,000,000` and received nothing.' } },
      { h3: 'Gains and losses without a default' },
      { p: 'A CDS also changes in value while the borrower is still alive. Suppose the fund locked in 2.00% and the market then becomes more nervous about Tarn, so new protection costs 2.75%. The fund holds cheap protection, which is now worth something. Its gain is roughly the change in the spread, times the notional, times the contract’s **effective duration**, which measures how sensitive its value is to the spread.' },
      { formula: 'Change in CDS value to the buyer ≈ (Change in CDS spread) × Notional × EffDur_CDS', name: 'Mark-to-market change of a CDS', vars: [['EffDur_CDS', 'effective duration of the CDS']], where: 'The protection seller has the opposite change.' },
      { worked: { title: 'Worked example: the spread widens', setup: 'The CDS spread rises from 2.00% to 2.75%. The effective duration of the CDS is 4.2. Notional is $10 million.',
        steps: [
          'Change in the spread: `2.75% − 2.00% = 0.75%`, or 0.0075',
          'Buyer’s gain: `0.0075 × $10,000,000 × 4.2 = **$315,000**`'
        ],
        answer: 'The protection buyer gains about $315,000 although nobody has defaulted. The seller loses the same.' } },
      { h3: 'Which side holds the risk?' },
      { p: 'The protection **seller** is in the same place as someone who owns the bond: it earns a steady income and loses if the borrower fails. The protection **buyer** is in the place of someone who has sold the bond short: it pays income and gains if the borrower gets into trouble. A CDS lets investors take or shed credit risk without trading the bond itself.' },
      { h3: 'Swap in name, contingent claim by nature' },
      { p: 'Despite its name, a CDS belongs with options. An interest rate swap makes payments both ways on every date. A CDS pays out only if a credit event occurs, and the buyer pays for that right. It is closest to a put: both protect the owner of an asset against a loss. The difference is the trigger. A put pays when a **price** is below X; a CDS pays when a **credit event** happens, and it has no exercise price.' },
      { trap: 'Buying protection does not mean you like the borrower’s credit. The buyer **gains** when credit gets worse and the spread widens. The seller gains when credit improves and the spread narrows.' },
      { tip: 'In practice many CDS contracts use a standard yearly fee, with a single payment at the start to make up the difference from the market spread. Level II covers this. At Level I, take the spread as the fee unless the question says otherwise.' },
      { key: 'In a CDS the protection buyer pays a regular fee and, after a credit event, receives `Notional × (1 − Recovery rate)`; despite the word swap, it is a contingent claim.' }
    ] },

    { id: 'contrast', h: 'Forward commitments against contingent claims', q: 'What are the real differences between a promise and a right?',
      link: 'You have now seen all five contracts at work. That means the split we made in the first section can be filled in with evidence instead of just definitions.',
      los: [2, 0], blocks: [
      { h3: 'Point by point' },
      { p: 'The exam usually asks for this contrast in words. Each row below is one possible question.' },
      { table: { caption: 'Forward commitments and contingent claims compared', head: ['Question', 'Forward commitment', 'Contingent claim'], rows: [
        ['Examples', 'Forwards, futures, swaps', 'Options, credit derivatives'],
        ['Who is bound?', 'Both sides', 'Only the seller (after the buyer has paid)'],
        ['Paid at the start?', 'Nothing, apart from any margin deposit', 'The buyer pays a premium, or agrees to pay a fee'],
        ['Value on day one', 'Normally zero to both sides', 'Above zero to the holder, matched by the premium'],
        ['When does it pay?', 'Always settled, up or down', 'Only if the condition is met'],
        ['Shape of the payoff', 'A straight line: symmetric', 'A line with a bend: asymmetric'],
        ['Largest loss to the long side', 'Can be very large', 'The premium or fees paid'],
        ['Who bears counterparty credit risk?', 'Either side, depending on who is owed', 'Only the buyer']
      ] } },
      { h3: 'Straight lines and bent lines' },
      { p: 'The payoff of a forward commitment is **linear**: every $1 move in the price changes the payoff by the same amount, whichever way it goes. Good and bad outcomes mirror each other. An option’s payoff is **non-linear**: on one side of X it moves with the price, on the other it is flat. The holder keeps the good half and has paid to be rid of the bad half.' },
      { eg: 'A forward commitment is like agreeing to swap houses with someone for the summer, come what may. A contingent claim is like paying a deposit to hold a holiday cottage. The owner has to keep it for you, but if it rains you can stay at home and lose just the deposit.' },
      { h3: 'Sorting an unfamiliar contract' },
      { p: 'If a question describes a contract without naming it, ask the questions in this order.' },
      { fig: { type: 'flow', title: 'Naming a contract from its description', steps: [['Can one side walk away?', 'Yes: contingent claim. No: forward commitment'], ['If contingent, what is the trigger?', 'A price passing X: an option. A default: a credit derivative'], ['If a commitment, how many dates?', 'Several: a swap. One: a forward or a future'], ['If one date, how is it traded?', 'Private terms: a forward. Exchange, daily settlement: a future']] } },
      { trap: 'Futures margin is not a premium. It is a returnable deposit made by both sides, so a future still costs nothing to enter and is still a forward commitment. An option premium is a price: the buyer never gets it back.' },
      { key: 'Forward commitments bind both sides, cost nothing at the start and have straight-line payoffs; contingent claims bind the seller only, cost a premium and have payoffs with a bend.' }
    ] },

    { id: 'same-view', h: 'One market, three ways to act on a view', q: 'If you think the price will rise, which contract should you pick?',
      link: 'The table of differences becomes useful when a choice depends on it. With one market and one set of prices, we can let the two families compete.',
      los: [1, 2], blocks: [
      { h3: 'Three positions that gain when the price rises' },
      { p: 'A trader thinks fuel will rise from $60. Three positions fit that view: go long the forward at $60, buy the $60 call for $4, or sell the $60 put for $4. All three gain from a rise, but by different amounts. We work out the profit on each at five ending prices.' },
      { worked: { title: 'Worked example: three profits if fuel ends at $64', setup: 'Forward price $60; call and put both with `X = 60` and a premium of $4.',
        steps: [
          'Long forward: `64 − 60 = **$4**`',
          'Long call: `max(0, 64 − 60) − 4 = 4 − 4 = **$0**`',
          'Short put: `4 − max(0, 60 − 64) = 4 − 0 = **$4**`'
        ],
        answer: 'At $64 the forward and the short put tie, and the call only breaks even.' } },
      { p: 'The same three lines of working at the other prices fill in this table.' },
      { table: { caption: 'Profit per barrel of three positions that gain from a rise ($)', head: ['Fuel at expiration', 'Long forward', 'Long call', 'Short put', 'Best choice'], rows: [
        ['45', '−15', '−4', '−11', 'Long call'],
        ['56', '−4', '−4', '0', 'Short put'],
        ['60', '0', '−4', '+4', 'Short put'],
        ['64', '+4', '0', '+4', 'Forward or short put'],
        ['75', '+15', '+11', '+4', 'Long forward']
      ] } },
      { fig: { type: 'line', title: 'Three ways to gain from a rise in the price', x: 'Fuel price at expiration ($)', y: 'Profit per barrel ($)', xTicks: [40, 50, 60, 70, 80], series: [{ name: 'Long forward', pts: [[40, -20], [60, 0], [80, 20]] }, { name: 'Long call', pts: [[40, -4], [60, -4], [80, 16]] }, { name: 'Short put', pts: [[40, -16], [60, 4], [80, 4]], dash: true }], note: 'The highest line at each price is the best choice in hindsight. The best choice changes at $52 and $64.' } },
      { h3: 'What the picture says' },
      { list: [
        '**Above $64 the forward wins.** The call follows it up, but always $4 behind, because the premium was paid.',
        '**Between $52 and $64 the short put wins.** Little has happened, and the premium the seller took in outweighs a small fall, or most of it.',
        '**Below $52 the call wins.** Its loss stops at $4, while the forward and the short put go on losing more.'
      ] },
      { p: 'So the choice depends on how sure you are, not only on direction. A strong view that the price will rise suits the forward. A view that the price will rise or stay about where it is suits the short put. A hope for a big rise, with fear of a big fall, suits the call.' },
      { h3: 'Finding the switch points with algebra' },
      { p: 'Start with the call against the forward. When X equals `F₀` and the call lapses, its profit is `−c₀` and the forward’s is `S_T − F₀`. The call is better when `−c₀ > S_T − F₀`. Add `F₀` to both sides: `S_T < F₀ − c₀`. Here `60 − 4 = $56`, where the table shows both at −4.' },
      { p: 'Now the call against the short put. Below $60 the short put’s profit is `p₀ − (X − S_T)`, here `4 − (60 − S_T) = S_T − 56`. It equals the call’s −4 when `S_T − 56 = −4`, so `S_T = $52`. Between $52 and $56 the call already beats the forward, but the short put is still ahead of both.' },
      { h3: 'The mirror image: three positions that gain from a fall' },
      { p: 'For a trader who expects a fall, the three positions are the short forward, the long put and the short call. The picture is the same with its sides reversed. Below $56 the short forward wins. Between $56 and $68 the short call wins. Above $68 the long put loses least, because its loss stops at $4.' },
      { h3: 'The same choice for a company that needs the fuel' },
      { p: 'Skerry must buy fuel in six months anyway. If it does nothing it pays `S_T`. With the forward it pays $60 for certain. With the call it pays the lower of `S_T` and $60, plus the $4 premium.' },
      { table: { caption: 'Skerry’s total cost per barrel ($)', head: ['Fuel at expiration', 'No derivative', 'Long forward', 'Long call'], rows: [
        ['45', '45', '60', '49'],
        ['60', '60', '60', '64'],
        ['75', '75', '60', '64']
      ] } },
      { p: 'The forward gives certainty. The call gives a ceiling of $64 and still lets Skerry gain if the price falls, at the cost of the premium. Neither is better in every case. The next chapter, on the benefits, risks and uses of derivatives, looks at how companies and investors make this choice.' },
      { tip: 'Add the long call and the short put in any row of the first table: at $45, `−4 + (−11) = −15`; at $75, `11 + 4 = 15`. The total is always the long forward, because the two $4 premiums cancel. The chapter on put-call parity turns this into a pricing rule.' },
      { trap: 'Do not call the option "cheaper" because its largest loss is smaller, or the forward "better" because it has no premium. Each wins in some ending prices and loses in others, so an exam answer must state the range of prices.' },
      { key: 'For a view that the price rises, the forward does best after a large rise, the short put when little changes, and the long call after a large fall, because its loss stops at the premium.' }
    ] }
  ],
  recap: [
    'Forward commitments (forwards, futures, swaps) bind both sides; contingent claims (options, credit derivatives) give one side a right and depend on a condition.',
    'A forward is private and tailored; its payoff is `S_T − F₀` to the long side and `F₀ − S_T` to the short side.',
    'A future is a standardised, exchange-traded forward commitment, guaranteed by a clearing house and settled in cash every day.',
    'When a futures balance falls below the maintenance margin, the trader must bring it back to the initial margin.',
    'Daily settlement changes when cash moves; the total gain on a future is still the price change times the contract size.',
    'A swap exchanges a series of payments; in an interest rate swap only the net interest moves and the notional is never exchanged.',
    'A call is worth `max(0, S_T − X)` at expiration and a put is worth `max(0, X − S_T)`; subtract the premium for the buyer’s profit and reverse the sign for the seller’s.',
    'A call breaks even at `X + c₀` and a put at `X − p₀`, for buyer and seller alike.',
    'Option buyers can lose only the premium; option sellers can gain only the premium; only the short call can lose without limit.',
    'Moneyness compares the price of the underlying with X and ignores the premium, so in the money does not mean in profit.',
    'In a credit default swap the protection buyer pays a regular fee and receives `Notional × (1 − Recovery rate)` after a credit event; the buyer gains when credit worsens.',
    'Forward commitments have straight-line payoffs and no price at the start; contingent claims have payoffs with a bend and cost a premium.',
    'For the same view, the forward wins after a large move in your favour, the sold option when little happens, and the bought option after a large move against you.'
  ],
  formulas: [
    ['Forward payoff (long)', 'S_T − F₀'],
    ['Forward payoff (short)', 'F₀ − S_T'],
    ['Daily futures gain (long)', '(f_t − f_(t−1)) × Contract size × Number of contracts'],
    ['First margin call price (long)', 'f₀ − (Initial margin − Maintenance margin) ÷ Contract size'],
    ['Net swap payment to the fixed-rate payer', '(MRR − Swap rate) × Notional × Period'],
    ['Call value at expiration', 'c_T = max(0, S_T − X)'],
    ['Put value at expiration', 'p_T = max(0, X − S_T)'],
    ['Call buyer’s profit', 'max(0, S_T − X) − c₀'],
    ['Call seller’s profit', 'c₀ − max(0, S_T − X)'],
    ['Put buyer’s profit', 'max(0, X − S_T) − p₀'],
    ['Put seller’s profit', 'p₀ − max(0, X − S_T)'],
    ['Call break-even price', 'X + c₀'],
    ['Put break-even price', 'X − p₀'],
    ['CDS payment after a credit event', 'Notional × (1 − Recovery rate)'],
    ['Change in CDS value to the buyer', '(Change in CDS spread) × Notional × EffDur_CDS']
  ],
  glossary: [
    ['Forward commitment', 'A contract that obliges both sides to trade in the future on terms fixed today.'],
    ['Contingent claim', 'A contract that pays only if a stated condition is met, giving one side a right and the other a duty.'],
    ['Forward contract', 'A private, tailored agreement to trade an underlying once, on a future date, at a price fixed today.'],
    ['Futures contract', 'A standardised forward commitment traded on an exchange and settled in cash every day.'],
    ['Clearing house', 'The body that stands between buyers and sellers of exchange-traded contracts and guarantees both.'],
    ['Initial margin', 'The deposit both sides must make before opening a futures position.'],
    ['Maintenance margin', 'The minimum balance allowed before a margin call is made.'],
    ['Variation margin', 'The cash needed to bring an account back to the initial margin after a margin call.'],
    ['Marking to market', 'Crediting or debiting each account with the day’s gain or loss at the settlement price.'],
    ['Open interest', 'The number of futures contracts outstanding, counting each long and short pair once.'],
    ['Swap', 'An agreement to exchange a series of payments on set dates.'],
    ['Notional principal', 'The amount on which payments are calculated; in an interest rate swap it is not exchanged.'],
    ['Market reference rate', 'The short-term market interest rate used for the floating payments of a swap.'],
    ['Call option', 'A right to buy the underlying at the exercise price.'],
    ['Put option', 'A right to sell the underlying at the exercise price.'],
    ['Exercise price', 'The fixed price at which an option holder may trade; also called the strike price.'],
    ['Premium', 'The price the option buyer pays the seller at the start.'],
    ['Moneyness', 'How the price of the underlying compares with the exercise price: in, at or out of the money.'],
    ['Credit default swap', 'A contract in which a protection buyer pays a regular fee and is paid the credit loss if a borrower has a credit event.'],
    ['Credit event', 'A bankruptcy, missed payment or other listed event that sets off a credit default swap payment.'],
    ['Loss given default', 'The share of a debt lost after a default: one minus the recovery rate.']
  ],
  checks: [
    ['(72-60)*10000', '120,000'], ['72*10000', '720,000'], ['72*10000-(72-60)*10000', '600,000'], ['(60-51)*10000', '90,000'], ['51*10000', '510,000'], ['51*10000+9*10000', '600,000'],
    ['5000+(59.2-60)*1000', '4,200'], ['4200+(58.1-59.2)*1000', '3,100'], ['5000-(5000-1900)', '1,900'], ['5000+(58.1-60)*1000', '3,100'], ['5000+(58.6-58.1)*1000', '5,500'], ['5500+(57-58.6)*1000', '3,900'], ['3900+(56.4-57)*1000', '3,300'], ['5000-3300', '1,700'], ['(61.5-56.4)*1000', '5,100'], ['5000+(61.5-56.4)*1000', '10,100'], ['5000+1900+1700', '8,600'], ['(61.5-60)*1000', '1,500'],
    ['5000-(59.2-60)*1000', '5,800'], ['5000-(58.1-60)*1000', '6,900'], ['5000-(58.6-60)*1000', '6,400'], ['5000-(57-60)*1000', '8,000'], ['5000-(56.4-60)*1000', '8,600'], ['5000-(61.5-60)*1000', '3,500'],
    ['60-(5000-3500)/1000', '58.50'], ['60+(5000-3500)/1000', '61.50'],
    ['20e6*0.04*0.5', '400,000'], ['20e6*(0.035-0.04)*0.5', '−50,000'], ['20e6*(0.039-0.04)*0.5', '−10,000'], ['20e6*(0.044-0.04)*0.5', '40,000'], ['20e6*(0.048-0.04)*0.5', '80,000'], ['20e6*(0.035+0.015)*0.5', '500,000'], ['20e6*(0.048+0.015)*0.5', '630,000'], ['20e6*(0.04+0.015)*0.5', '550,000'], ['550000/20e6*2*100', '5.50'], ['20e6*(0.04-0.035)', '100,000'],
    ['Math.max(0,75-60)-4', '11'], ['4-Math.max(0,62-60)', '2'], ['60+4', '64'], ['60-4', '56'], ['Math.max(0,60-45)-4', '11'], ['-5-4+60', '51'],
    ['67-55-6.9', '5.10'], ['67-60-4', '3.00'], ['2.1-(67-65)', '0.10'], ['6.9-(58-55)', '3.90'], ['60-4-4', '52'], ['60+4+4', '68'],
    ['10e6*0.02/4', '50,000'], ['5*10e6*0.02/4', '250,000'], ['10e6*(1-0.35)', '6,500,000'], ['10e6*0.65-250000', '6,250,000'], ['10e6*0.35', '3,500,000'], ['10e6*0.02*5', '1,000,000'], ['(0.0275-0.02)*10e6*4.2', '315,000'],
    ['4-Math.max(0,60-45)', '−11'], ['Math.max(0,45-60)-4+4-Math.max(0,60-45)', '−15'], ['Math.min(45,60)+4', '49'], ['Math.min(75,60)+4', '64']
  ]
});
