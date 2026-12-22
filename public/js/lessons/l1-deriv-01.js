/* Level I Derivatives, Learning Module 1: Derivative Instrument and Derivative Market Features.
   Original teaching text written for this site. */
LESSON('r1-deriv-01', {
  minutes: 75,
  why: 'Derivatives sound mysterious, but each one is an agreement today about a deal that finishes later. This chapter gives you the words for reading any such agreement (underlying, size, price, maturity, settlement, long and short), then shows where the agreements are made and how the market protects people from a partner who fails to pay. Every later derivatives chapter, at all three levels, assumes you know this vocabulary.',
  before: [],
  outcomes: [
    'Define a derivative and describe the basic features of a derivative contract: its underlying, size, price, maturity, settlement and the long and short positions',
    'Describe the basic features of derivative markets and contrast over-the-counter markets with exchange-traded markets'
  ],
  parts: [
    { from: 'agreement', h: 'Read the contract', why: 'Before anything can be traded you must know what the agreement says and who gains when prices move, so the contract itself comes first.' },
    { from: 'instead-of-asset', h: 'See what kinds there are', why: 'With one wheat contract understood, you can see what a contract changes compared with owning the thing, what else it can be written on, and the two shapes it can take.' },
    { from: 'counterparty-risk', h: 'Find where it is traded', why: 'Every contract is a promise, and promises can be broken. The markets differ mostly in how they deal with that, so the risk comes first and the markets after it.' },
    { from: 'compare', h: 'Choose the right market', why: 'You now know each market by itself. Set them next to each other and the choice different users make becomes easy to explain.' }
  ],
  sections: [
    { id: 'agreement', h: 'What a derivative is', q: 'How can an agreement about wheat be worth money when nobody has any wheat yet?',
      link: 'The whole subject rests on one simple idea, a price fixed today for a deal that finishes later, so we start with an agreement two friends could make.',
      los: [0], blocks: [
      { h3: 'An agreement between two friends' },
      { p: 'Your friend is moving abroad in three months and will sell you her bicycle when she leaves. You shake hands today on a price of $200. No money moves and you do not have the bicycle. All you have is the agreement.' },
      { p: 'A month later, bicycles like hers are selling for $260. Your agreement has become worth something: it lets you pay $200 for a thing that costs others $260. If the going price had dropped to $150 instead, the agreement would be a burden, because you promised to pay $200.' },
      { eg: 'The agreement has no wheels and no saddle, yet its worth goes up and down with the price of bicycles. It gets, or derives, its worth from something else. That is where the word derivative comes from.' },
      { h3: 'The formal definition' },
      { p: 'Swap the bicycle for wheat, shares or interest rates, and the handshake for a legal contract, and you have a financial derivative.' },
      { def: ['Derivative', 'A financial contract whose value depends on the performance of something else, called the underlying. The contract sets, today, the terms of an exchange that will be completed later.'] },
      { p: 'Two words in that definition matter. It is a **contract**, so there are always at least two sides, called the **counterparties**. And its value **depends** on the underlying, so you can never judge a derivative without asking what is happening to the thing it is written on.' },
      { h3: 'Cash market or derivative market' },
      { p: 'When you buy wheat, a share or a currency for delivery now, or within the few days the market needs to hand it over, you are in the **spot market**, also called the **cash market**. The price there is the **spot price**. In a derivative market you trade contracts about the asset instead, and the exchange itself waits for a later date.' },
      { h3: 'The wheat contract we use all chapter' },
      { p: 'Tallow Bakery will need 500 tonnes of wheat in six months. Harrow Co-op, a group of farmers, will have a harvest to sell at that time. The bakery fears that wheat will get dearer. The farmers fear that it will get cheaper. Today they agree that in six months the bakery will buy 500 tonnes from the co-op at $240 a tonne.' },
      { fig: { type: 'flow', title: 'The deal is fixed today and finished in six months', steps: [['Today', 'Agree 500 tonnes at $240. No wheat or cash moves'], ['The next six months', 'The wheat price moves, so the contract gains or loses value'], ['Six months from now', 'The deal is completed at the agreed $240']] } },
      { p: 'Each side has swapped an unknown price for a known one. The bakery can set its bread prices and the farmers can plan their spending. Notice that the contract did not make the wheat price any calmer. It let each side hand over the price move it feared to somebody who was glad of it.' },
      { trap: 'A derivative does not create the underlying, and it does not give you ownership of it. A bakery with a wheat contract owns no wheat until the deal is completed. Choices that say the holder of a derivative "owns the underlying" are wrong.' },
      { key: 'A derivative is a contract between counterparties that sets terms today for an exchange completed later, and its value comes from an underlying that the holder does not own.' }
    ] },

    { id: 'contract-terms', h: 'The terms every contract must state', q: 'What has to be written down so that nobody can argue later?',
      link: 'You know a derivative is an agreement for later. An agreement is only useful if both sides can check exactly what was agreed, so we now read the wheat contract line by line.',
      los: [0], blocks: [
      { h3: 'Five questions the contract answers' },
      { p: 'If you were writing the bakery’s contract yourself, you would soon see what it needs. What is being exchanged? How much of it? At what price? When? And how will the deal be completed on that day? Each answer has a standard name.' },
      { list: [
        '**Underlying**: the thing whose price drives the contract. Here it is wheat, of a stated quality.',
        '**Contract size**: how much of the underlying the contract covers. Here it is 500 tonnes.',
        '**Contract price**: the price fixed today for the later exchange. Here it is $240 a tonne. It is often called the **forward price**, and for options the **exercise price** or **strike price**.',
        '**Maturity**: the date the contract ends, also called the **expiration date**. Here it is six months from today.',
        '**Settlement**: how the deal is completed on that date. Either the wheat itself changes hands, or only money does. The next section shows both.'
      ] },
      { h3: 'Two prices with two symbols' },
      { p: 'You will meet two different prices again and again, so give them separate symbols now. The price agreed today is `F_0(T)`: the 0 says it was set today and the T says it is for delivery at maturity. The price in the cash market on the maturity date is `S_T`. Today nobody knows `S_T`. The price in the cash market today is `S_0`.' },
      { def: ['`F_0(T)` and `S_T`', '`F_0(T)` is the contract price, fixed today (time 0) for exchange at time T. `S_T` is the spot price of the underlying at time T, known only when that day comes.'] },
      { trap: 'The contract price is not a forecast of the spot price, and it is not what you pay for the contract. The bakery pays nothing today. The $240 is what it will pay for each tonne at maturity.' },
      { h3: 'Size measured in money: notional' },
      { p: 'Tonnes suit wheat. For interest rates or a share index there is nothing to weigh, so size is stated as an amount of money. That amount is the **notional principal**, or just the notional: the figure on which payments are worked out.' },
      { formula: 'Notional amount = Contract size × Contract price', name: 'Notional of a contract sized in units', vars: [['Contract size', 'number of units, such as tonnes or shares'], ['Contract price', 'agreed price for each unit']], where: 'For contracts on interest rates the notional is simply stated in the contract, for example $37 million.' },
      { worked: { title: 'Worked example: notional of the wheat contract', setup: 'The contract covers 500 tonnes at $240 a tonne.',
        steps: ['Multiply size by price: `500 × $240 = **$120,000**`'],
        answer: 'The bakery controls $120,000 of wheat. That is not money it has paid, and not the most it can gain or lose. It is a measure of how big the contract is.' } },
      { worked: { title: 'Worked example: a notional that never changes hands', setup: 'Brindle Freight and a bank agree that every quarter they will compare a market interest rate with a fixed 3.8% a year on a notional of $37,000,000. This quarter the market rate is 4.2% a year. The bank pays Brindle the difference when the market rate is higher, and Brindle pays the bank when it is lower.',
        steps: [
          'Interest for one quarter at the market rate: `$37,000,000 × 0.042 ÷ 4 = $388,500`',
          'Interest for one quarter at the fixed rate: `$37,000,000 × 0.038 ÷ 4 = $351,500`',
          'The bank pays the difference: `$388,500 − $351,500 = **$37,000**`'
        ],
        answer: 'A contract described as "$37 million" led to a payment of $37,000. The notional was only a number used in the sums.' } },
      { trap: 'Headlines about trillions of derivatives usually quote notional amounts. The money truly at risk is far smaller. If a question asks what the notional tells you, the answer is the size used to calculate payments, not the amount paid or the largest possible loss.' },
      { key: 'Every derivative states an underlying, a size (or notional), a price, a maturity and a way to settle; the notional is the base for the sums, not cash paid.' }
    ] },

    { id: 'long-short', h: 'Long, short and what each side gains', q: 'When the wheat price moves, who wins and by how much?',
      link: 'The terms are fixed, but the wheat price is not. The next step is to turn a change in the wheat price into dollars gained by one side and lost by the other.',
      los: [0], blocks: [
      { h3: 'Names for the two sides' },
      { p: 'The bakery has agreed to buy. The co-op has agreed to sell. In markets the buyer’s side is called **long** and the seller’s side is called **short**. The names have nothing to do with time.' },
      { def: ['Long and short', 'In a contract that binds both sides, the long has agreed to buy and gains when the underlying rises in price. The short has agreed to sell and gains when it falls.'] },
      { p: 'You can be short wheat without having any. In a contract you only promise to sell at a later date, so you can take that side first and worry about the wheat afterwards. That is one reason derivatives are popular with people who expect a price to fall.' },
      { h3: 'What the contract is worth on the last day' },
      { p: 'Put yourself in the bakery’s place at maturity. The contract lets you buy at `F_0(T)`. Anyone without a contract must pay `S_T`. So on each tonne the contract is worth the gap between them. If the market price is higher, you are glad of the contract. If it is lower, you are paying too much.' },
      { formula: 'Long payoff = (S_T − F_0(T)) × Size; Short payoff = (F_0(T) − S_T) × Size', name: 'Payoff at maturity when both sides must go through with the deal', vars: [['S_T', 'spot price at maturity'], ['F_0(T)', 'price agreed today for maturity T'], ['Size', 'units covered by the contract']], where: 'A negative payoff is a loss, an amount that side gives up.' },
      { worked: { title: 'Worked example: wheat ends at $270, or at $215', setup: 'The contract is for 500 tonnes at $240. Find the payoff to each side for two possible spot prices at maturity.',
        steps: [
          'Wheat at $270, bakery (long): `($270 − $240) × 500 = **$15,000**`',
          'Wheat at $270, co-op (short): `($240 − $270) × 500 = **−$15,000**`',
          'Wheat at $215, bakery (long): `($215 − $240) × 500 = **−$12,500**`',
          'Wheat at $215, co-op (short): `($240 − $215) × 500 = **$12,500**`'
        ],
        answer: 'Whatever one side gains, the other loses. The two payoffs always add up to zero, which is why such a contract is called a zero-sum game.' } },
      { fig: { type: 'line', title: 'Long gains as wheat rises, short gains as it falls', x: 'Wheat price at maturity ($ a tonne)', y: 'Payoff ($ a tonne)', series: [{ name: 'Long', pts: [[200, -40], [240, 0], [280, 40]] }, { name: 'Short', pts: [[200, 40], [240, 0], [280, -40]], dash: true }], note: 'The lines cross at the agreed price of $240, where neither side gains.' } },
      { h3: 'Did the bakery lose when wheat fell?' },
      { p: 'On the contract alone, yes: it was $12,500 worse off than a buyer with no contract. But the bakery needed the wheat anyway. It paid $240 a tonne, exactly what it planned, and that certainty was the point. Using a contract to reduce a risk you already have is called **hedging**. Taking a position in order to profit from a view is called **speculating**.' },
      { h3: 'Two ways to settle' },
      { p: 'In **physical settlement** (also called delivery) the underlying really changes hands: the co-op delivers 500 tonnes and the bakery pays $120,000. In **cash settlement** no wheat moves. The losing side just pays the payoff in money, and each side does its real buying or selling in the ordinary market.' },
      { worked: { title: 'Worked example: both routes cost the bakery the same', setup: 'Compare the bakery’s total cost for 500 tonnes under each kind of settlement when wheat ends at $270, then when it ends at $215.',
        steps: [
          'Physical settlement, at any spot price: `500 × $240 = $120,000`',
          'Cash settlement, wheat at $270. Buy in the market: `500 × $270 = $135,000`',
          'Take off the payoff received: `$135,000 − $15,000 = **$120,000**`',
          'Cash settlement, wheat at $215. Buy in the market: `500 × $215 = $107,500`',
          'Add the payoff paid to the co-op: `$107,500 + $12,500 = **$120,000**`'
        ],
        answer: 'The bakery ends up paying $240 a tonne every time. Cash settlement gives the same protection without lorries of wheat, and it is the only practical choice for things nobody can deliver, such as an interest rate or a share index.' } },
      { tip: 'To remember the sides: the long wants the price to go up, the short wants it to come down. Then check the sign. If the spot price at maturity is above the contract price, the long must have a positive payoff.' },
      { key: 'Long gains `S_T − F_0(T)` per unit and short gains exactly the opposite, whether the contract settles by delivery or in cash.' }
    ] },

    { id: 'instead-of-asset', h: 'Holding a contract instead of the asset', q: 'Why sign a contract when you could just buy the thing?',
      link: 'You can now work out who gains and by how much. The same price move would also have helped someone who simply owned the wheat, so what does the contract change?',
      los: [0], blocks: [
      { h3: 'Same price move, very different cash' },
      { p: 'Someone who buys an asset pays the full price at once. Someone who signs a contract to buy it later pays little or nothing at the start. In many markets each side does hand over a deposit to show it can keep its promise, called **margin** or **collateral**. A later section explains how that works. For now, treat it as a small sum set aside.' },
      { eg: 'You can put down a small deposit to reserve a house at an agreed price, or buy the house outright. If prices in the street jump before completion, both routes gain about the same number of dollars. The deposit route had far less money tied up.' },
      { h3: 'The numbers behind that' },
      { worked: { title: 'Worked example: 1,000 shares bought, or 1,000 shares under contract', setup: 'Novaline shares cost $50.00 today. Asha buys 1,000. Ben signs a contract to buy 1,000 in three months at $50.50 and sets aside a $5,000 deposit. The shares pay no dividend. Compare them if the share price ends at $55 and at $46.',
        steps: [
          'Asha pays `1,000 × $50.00 = $50,000` today. Ben sets aside $5,000',
          'Price $55, Asha: `($55 − $50) × 1,000 = $5,000`, a return of `$5,000 ÷ $50,000 = **10%**`',
          'Price $55, Ben: `($55 − $50.50) × 1,000 = $4,500`, a return on his deposit of `$4,500 ÷ $5,000 = **90%**`',
          'Price $46, Asha: `($46 − $50) × 1,000 = −$4,000`, a return of `−$4,000 ÷ $50,000 = **−8%**`',
          'Price $46, Ben: `($46 − $50.50) × 1,000 = −$4,500`, a return on his deposit of `−$4,500 ÷ $5,000 = **−90%**`'
        ],
        answer: 'In dollars the two did nearly the same. As a percentage of the cash each put in, Ben’s result was many times larger, in both directions.' } },
      { fig: { type: 'bars', title: 'The same share price moves, as a return on cash put in', unit: '%', items: [['Asha, price up to $55', 10], ['Ben, price up to $55', 90], ['Asha, price down to $46', -8], ['Ben, price down to $46', -90]], note: 'Ben’s exposure is about the same size as Asha’s, but his cash is a tenth of hers.' } },
      { def: ['Leverage', 'Having an exposure to an asset that is larger than the money you have put in. It makes gains and losses larger as a percentage of that money.'] },
      { p: 'Why is Ben’s contract price $50.50 and not $50.00? The seller has to wait three months for the money, so the price allows for that. How to find the exact fair figure is the subject of the chapter on arbitrage, replication and the cost of carry.' },
      { h3: 'What else a contract changes' },
      { list: [
        '**Easy to go either way.** Taking the short side of a contract is as simple as taking the long side. Selling an asset you do not have in the cash market means borrowing it first.',
        '**Lower dealing costs.** One contract on a share index can stand in for buying hundreds of shares, with no storage, insurance or custody for commodities.',
        '**Change the risk, keep the asset.** The co-op kept its farm and its crop. It only passed on the price risk.',
        '**New kinds of exposure.** Some risks, such as a company failing to repay its debts, are hard to buy or sell without a contract.'
      ] },
      { p: 'Together these mean that derivatives widen the set of things people can do: create an exposure, remove one or reshape one. The chapter on derivative benefits and risks weighs up the good and the bad in detail. Here you only need the outline.' },
      { trap: 'Leverage does not make a derivative "more likely" to win. It scales the result in both directions. A statement that leverage raises expected gains without raising losses is wrong.' },
      { key: 'A contract gives a similar exposure to owning the asset for little cash up front, which is leverage, and it lets users add, remove or reverse an exposure easily.' }
    ] },

    { id: 'underlyings', h: 'What a derivative can be written on', q: 'Can you write a contract like this on anything at all?',
      link: 'So far we have used wheat and one share. The rules did not depend on either, so now replace the underlying and see how far the same idea stretches.',
      los: [0], blocks: [
      { h3: 'The one real requirement' },
      { p: 'For a contract to work, both sides must be able to agree on what the underlying was worth, or what happened to it, on the settlement date. If the figure can be measured fairly and neither side can bend it, a contract can be written on it. That is why the list of underlyings is long.' },
      { eg: 'You could make a bet with a neighbour on the temperature at noon on the first of July, as long as you agree which weather station’s reading counts. The temperature cannot be bought or stored, yet it can be an underlying.' },
      { h3: 'The main types' },
      { table: { caption: 'Common underlyings and who cares about them', head: ['Type', 'What the contract follows', 'Someone who might use it'], rows: [
        ['Equity', 'One share, a basket, or a share index', 'A fund that wants to cut its share exposure for a month'],
        ['Fixed income', 'A bond, or a group of similar bonds', 'A bond manager who expects prices to fall'],
        ['Interest rate', 'A market reference rate', 'A company with a loan whose rate keeps changing'],
        ['Currency', 'An exchange rate', 'An exporter paid in a foreign currency'],
        ['Commodity', 'Wheat, oil, gas, metals', 'The bakery, or an airline buying fuel'],
        ['Credit', 'Whether a borrower fails to pay', 'A bank with too much lent to one borrower'],
        ['Other', 'Weather, digital assets, volatility, lifespans', 'A ski resort worried about a warm winter']
      ] } },
      { h3: 'Points worth knowing about each' },
      { list: [
        '**Equity.** An index is only a number, so contracts on it settle in cash. Settling by delivering every share in it would be slow and costly.',
        '**Interest rates.** The underlying is a rate, not an asset. A **market reference rate** is a published short-term rate, usually based on real overnight loans, that contracts agree to use. This is the largest group in the private market by notional.',
        '**Currency.** The payoff depends on one currency’s price in terms of another. The economics chapters on exchange rates explain the quotes.',
        '**Commodities.** Physical goods differ by grade and place, so the contract must say which grade and where. They are called **hard commodities** if mined or drilled, such as gold and oil, and **soft commodities** if grown, such as wheat and coffee.',
        '**Credit.** The contract pays if a named borrower, or a group of them, suffers a stated **credit event** such as failing to pay on its debt. The next chapter introduces the main type.'
      ] },
      { h3: 'Derivatives hidden inside other securities' },
      { p: 'Most derivatives are contracts of their own. These are **stand-alone** derivatives. Others are built into a normal security. A bond that lets its issuer repay early contains a right that is really a derivative, and so does a bond that its holder can turn into shares. Those are **embedded** derivatives.' },
      { trap: 'An underlying does not have to be an asset you can own. An interest rate, an index, a credit event and the weather all count. A choice that limits derivatives to "financial assets" or "tradable assets" is too narrow.' },
      { key: 'Anything that both sides can measure fairly can be an underlying: shares, bonds, interest rates, currencies, commodities, credit events and even the weather.' }
    ] },

    { id: 'firm-contingent', h: 'Must you go through with it, or may you?', q: 'What if you want the protection but not the obligation?',
      link: 'You have seen that the underlying can be almost anything. The other thing that varies is the strength of the promise, and that splits all derivatives into two families.',
      los: [0], blocks: [
      { h3: 'A promise or a right' },
      { p: 'The bakery’s contract binds both sides. When wheat fell to $215 it still had to pay $240. Suppose it would rather have a deal that it can drop if prices fall. Someone would have to offer the bakery that choice, and nobody gives such a choice away for free. So the bakery would pay a fee at the start.' },
      { eg: 'Signing to buy a flat is a promise: you must complete. Paying the owner a small fee to hold the flat for you at a fixed price for a month is a right: you may walk away and lose only the fee.' },
      { def: ['Firm commitment (forward commitment)', 'A contract in which both sides must carry out the exchange at the agreed terms. Forwards, futures and swaps are firm commitments. Usually neither side pays the other to enter, because the deal is set so that it is fair to both on day one.'] },
      { def: ['Contingent claim', 'A contract whose payoff happens only if some event occurs, or if its holder chooses to use it. Options and credit derivatives belong here. The buyer pays the seller a fee, the premium, for this one-sided deal.'] },
      { h3: 'The two families with the bakery’s numbers' },
      { worked: { title: 'Worked example: a firm commitment against a right to buy', setup: 'Compare the $240 firm contract with a right, but no duty, to buy 500 tonnes at $240. The right costs a premium of $9 a tonne, paid today. Ignore interest on the premium.',
        steps: [
          'Premium for the right: `500 × $9 = $4,500`',
          'Wheat at $270. Firm contract: a gain of $15,000. The bakery uses its right: `$15,000 − $4,500 = **$10,500**`',
          'Wheat at $215. Firm contract: a loss of $12,500. The bakery drops its right and buys in the market, so it is out only the premium: `**−$4,500**`'
        ],
        answer: 'The right gives up part of the gain in good cases to cap the loss in bad ones. The firm commitment is free to enter but has no floor.' } },
      { fig: { type: 'line', title: 'A firm contract runs both ways, a right has a floor', x: 'Wheat price at maturity ($ a tonne)', y: 'Gain or loss to the buyer ($ a tonne)', series: [{ name: 'Firm contract', pts: [[200, -40], [240, 0], [280, 40]] }, { name: 'Right to buy', pts: [[200, -9], [240, -9], [280, 31]], dash: true }], note: 'The right is shown after its $9 premium. Below $240 the buyer loses the premium and nothing more.' } },
      { p: 'The word **contingent** just means "depending on". A firm commitment pays out one way or the other at every price. A contingent claim pays only on one side. The next chapter, on forward commitments and contingent claims, takes forwards, futures, swaps, options and credit derivatives one at a time. For this chapter you only need to place each in its family.' },
      { h3: 'Long and short when there is a choice' },
      { p: 'For an option, long and short refer to the contract and not to the underlying. The buyer who holds the right is always **long** the option, and the seller who took the premium is always **short** it. That matters because there are also rights to sell. Someone who is long a right to sell wheat at $240 gains when wheat **falls**. So "long gains when the price rises" is safe for firm commitments only.' },
      { trap: 'Who has the choice? Only the buyer of an option. The seller took the premium and must perform if the buyer says so. "Both sides may walk away" describes no derivative.' },
      { tip: 'Sort by asking two things. Did somebody pay a premium at the start? Can somebody decide not to go on, or must an event happen first? Two yes answers mean a contingent claim. Two no answers mean a firm commitment.' },
      { key: 'Forwards, futures and swaps bind both sides; options and credit derivatives pay only if something happens, and their buyer pays a premium for that.' }
    ] },

    { id: 'counterparty-risk', h: 'What if the other side does not pay?', q: 'You won on the contract, but will you ever see the money?',
      link: 'Every payoff so far assumed that the loser pays up. Whether the contract is a promise or a right, somebody has to keep their word, so before we visit the markets we look at the risk that they do not.',
      los: [0, 1], blocks: [
      { h3: 'A gain is only a claim on somebody' },
      { p: 'A derivative gain is not money in a drawer. It is an amount another party owes you. If that party goes bankrupt, or simply refuses, your gain can vanish at the very moment you need it. The risk that the other side fails to do what the contract says is called **counterparty credit risk**.' },
      { eg: 'You lend a neighbour nothing, but you bet $50 on a match and win. Now he owes you $50. You became a lender without ever deciding to lend.' },
      { h3: 'How much can be lost' },
      { worked: { title: 'Worked example: the co-op fails to deliver', setup: 'Wheat is at $270 at maturity. Harrow Co-op goes bankrupt that morning and delivers nothing. What has the bakery lost?',
        steps: [
          'It must buy 500 tonnes in the market: `500 × $270 = $135,000`',
          'It had planned to pay: `500 × $240 = $120,000`',
          'Loss from the failure: `$135,000 − $120,000 = **$15,000**`'
        ],
        answer: 'The loss equals the payoff the bakery was owed, not the $120,000 notional. It never handed that sum over, so it could not lose it.' } },
      { worked: { title: 'Worked example: failure halfway through', setup: 'Go back to month three. A new contract for the same maturity date now has a price of $258. The co-op fails that day. What does it cost the bakery to replace the contract?',
        steps: [
          'The old contract let it buy at $240, and the replacement costs $258 a tonne',
          'Extra cost at maturity: `($258 − $240) × 500 = **$9,000**`'
        ],
        answer: 'The bakery is worse off by $9,000, payable at maturity. That is what it would cost to get back to where it was.' } },
      { h3: 'Who carries the risk' },
      { list: [
        '**Firm commitments: either side.** Whoever is ahead is at risk. Had wheat dropped to $215, the bakery would owe the co-op, and the co-op would be the one worrying.',
        '**Options: the buyer only.** The seller has already received the premium and is owed nothing more. The buyer may be owed a large payoff.',
        '**It grows with time and movement.** The longer the contract runs and the more the underlying jumps about, the larger the sum one side may come to owe.'
      ] },
      { p: 'Two tools reduce this risk, and you will see both in the next sections. One is to hold something of value from the other side, called **collateral**, that you may keep if they fail. The other is to have somebody far stronger stand between the two of you.' },
      { trap: 'Do not confuse counterparty risk with market risk. Market risk is that the price moves against you, so you lose. Counterparty risk is that the price moves for you and you are not paid. Collateral and clearing reduce the second and do nothing about the first.' },
      { key: 'Counterparty credit risk is the chance that the losing side does not pay; the loss is the current gain on the contract, not its notional.' }
    ] },

    { id: 'otc', h: 'Over-the-counter markets', q: 'Where do you go for a contract made exactly to your needs?',
      link: 'You now know the danger in a private promise. The first market is the one built from private promises, so watch how it deals with that danger as well as what it is good at.',
      los: [1], blocks: [
      { h3: 'A tailor, not a shop' },
      { p: 'Harrow Co-op and Tallow Bakery were lucky to find each other. Usually a bakery that needs 500 tonnes in the middle of August would not know any farmer who wants the exact opposite. So it calls a bank that makes a business of this. The deal that follows is negotiated in private, and that is an over-the-counter trade.' },
      { def: ['Over-the-counter (OTC) derivative', 'A contract agreed directly between two parties rather than on an exchange. Its terms can be set to suit them. The market is a network of dealers and their customers, linked by phone and computer, with no single trading place.'] },
      { h3: 'Dealers and end users' },
      { p: 'A **dealer**, or **market maker**, is a large bank or financial firm that stands ready to take either side of a contract. The customers who come with a need, such as companies, funds and governments, are the **end users**. The dealer quotes a low price at which it will buy, the **bid**, and a higher price at which it will sell, the **offer** or **ask**. The gap pays for its service.' },
      { p: 'A dealer does not want to bet on wheat. It tries to match customers who want opposite things, or offsets what is left by trading with other dealers in the **inter-dealer market**.' },
      { worked: { title: 'Worked example: the dealer in the middle', setup: 'This time neither firm knows the other. Corvane Bank agrees to sell the bakery 500 tonnes at $241.50 and to buy 500 tonnes from the co-op at $238.50, both in six months and both settled in cash. Find the bank’s result if wheat ends at $270 and at $215.',
        steps: [
          'Wheat at $270. The bank pays the bakery `($270 − $241.50) × 500 = $14,250`',
          'It receives from the co-op `($270 − $238.50) × 500 = $15,750`',
          'It keeps `$15,750 − $14,250 = **$1,500**`',
          'Wheat at $215. It receives from the bakery `($241.50 − $215) × 500 = $13,250`',
          'It pays the co-op `($238.50 − $215) × 500 = $11,750`',
          'It keeps `$13,250 − $11,750 = **$1,500**`'
        ],
        answer: 'The bank earns the $3.00 spread on 500 tonnes at any wheat price. It has no market risk left. But each customer now depends on the bank, and the bank depends on each customer, so counterparty risk is still there.' } },
      { fig: { type: 'flow', title: 'A dealer joins two users who never meet', steps: [['Harrow Co-op', 'Sells to the bank at $238.50'], ['Corvane Bank', 'Keeps the $3.00 spread'], ['Tallow Bakery', 'Buys from the bank at $241.50']] } },
      { h3: 'How private deals protect themselves' },
      { p: 'Parties who trade with each other often sign one **master agreement** first. It covers all their later contracts and says what counts as a failure and what happens next. A key point is **netting**: if one side fails, all contracts between the two are combined into a single amount owed. Many also agree to post collateral as gains build up.' },
      { h3: 'What is good and what is not' },
      { list: [
        '**Customised.** Size, date, underlying and settlement can fit the user’s need to the day and the tonne.',
        '**Private, so less transparent.** Prices and positions are not shown to everyone, which makes it harder to know whether a quote is fair. Many places now require OTC trades to be reported to regulators, but it is still less open than an exchange.',
        '**Harder to leave.** A contract made to measure has few other buyers. You usually go back to the same dealer, or add an opposite contract with someone else and carry both.',
        '**Counterparty risk.** Without central clearing, you depend on the other party and its collateral.'
      ] },
      { trap: 'OTC does not mean small, illegal or without rules. By notional the OTC market is far larger than the exchange-traded one, and most of it is interest rate contracts. OTC refers to how the contract is made: privately and by negotiation.' },
      { key: 'OTC derivatives are negotiated privately, usually with a dealer: they fit the user exactly, at the cost of less transparency, a harder exit and counterparty risk.' }
    ] },

    { id: 'exchange', h: 'Exchange-traded markets', q: 'What do you gain by accepting a contract off the shelf?',
      link: 'The dealer gave the bakery a perfect fit but a contract that is hard to leave and a promise from one firm. The second market makes the opposite choice: it gives up the fit to win on the other points.',
      los: [1], blocks: [
      { h3: 'One contract for everybody' },
      { p: 'An exchange is an organised market where members trade under published rules. For derivatives, it first writes the contract. It fixes everything except the price: size, quality, delivery places, maturity months and settlement. Buyers and sellers then only have to agree on the price.' },
      { def: ['Exchange-traded derivative (ETD)', 'A contract with standard terms set by an exchange, traded on that exchange and settled through its clearing house. Futures are the main example, along with many options.'] },
      { eg: 'Shoes in whole sizes may not fit your feet as well as a cobbler’s pair. But the shop has them now, everyone can see the price, and it is easy to resell them.' },
      { table: { caption: 'The wheat contract on the invented Meridian Exchange', head: ['Term', 'What the exchange fixed'], rows: [
        ['Underlying', 'Milling wheat of a stated grade'],
        ['Contract size', '120 tonnes'],
        ['Maturity months', 'March, May, July, September, December'],
        ['Settlement', 'Delivery at approved stores'],
        ['Price', 'Set by trading, quoted in $ a tonne']
      ] } },
      { h3: 'Why the same terms make a busy market' },
      { p: 'If every September contract is identical, then every buyer is a possible partner for every seller. Trading gathers in one place, prices are shown to all, and it is quick and cheap to deal. A market like that is **liquid**: you can trade a fair amount without moving the price much. Being able to see prices and volumes makes it **transparent**.' },
      { p: 'Exchanges have market makers too, who quote a bid and an offer and earn the small gap between them. When hedgers on one side outnumber those on the other, traders seeking a profit often take up the difference. They are the **speculators** you met earlier, and they add liquidity.' },
      { h3: 'The price of a standard fit' },
      { worked: { title: 'Worked example: 500 tonnes in units of 120', setup: 'The bakery needs 500 tonnes in the middle of August. How many Meridian contracts should it buy, and what does not fit?',
        steps: [
          'Divide the need by the contract size: `500 ÷ 120 = 4.17` contracts. Only whole contracts trade',
          'With 4 contracts it covers `4 × 120 = **480**` tonnes and leaves `500 − 480 = **20**` tonnes uncovered',
          'With 5 contracts it covers `5 × 120 = 600` tonnes, which is `600 − 500 = 100` too many',
          'Four is the closer fit. No contract ends in August, so it buys September and gets out in August'
        ],
        answer: 'The bakery protects 480 of its 500 tonnes and has a date that is a few weeks off. The OTC contract had neither gap.' } },
      { p: 'The date gap matters because the September contract price and the local August wheat price will usually move together, but not perfectly. The risk that they drift apart is called **basis risk**. A made-to-measure contract avoids most of it.' },
      { h3: 'Leaving early is easy' },
      { p: 'To get out of an exchange contract, you do the opposite trade in the same contract. If you bought four, you sell four. The two cancel in the records, because the terms are identical and, as the next section shows, the clearing house is on the other side of both. This is called **closing out** or **offsetting** a position. Most futures end this way, long before delivery.' },
      { worked: { title: 'Worked example: closing out in August', setup: 'The bakery bought 4 September contracts at $240. In August they trade at $255 and it sells 4.',
        steps: [
          'Gain a tonne: `$255 − $240 = $15`',
          'Tonnes covered: `4 × 120 = 480`',
          'Total gain: `$15 × 480 = **$7,200**`'
        ],
        answer: 'The bakery now has no contracts, no delivery to arrange and $7,200 to put towards dearer wheat bought from its usual supplier.' } },
      { trap: 'Exchange-traded does not mean better in every way. If a question stresses an unusual size, date or underlying, or a wish for privacy, the right answer is OTC, even though exchanges win on liquidity, transparency and safety.' },
      { key: 'Exchange-traded derivatives have standard terms, which brings liquidity, visible prices and an easy exit, but the contract may not fit the need exactly.' }
    ] },

    { id: 'clearing-margin', h: 'The clearing house and margin', q: 'How can strangers on an exchange trust each other to pay?',
      link: 'On an exchange you never learn who took the other side, yet you saw that failure to pay is the great danger. Here is the machinery that lets strangers trade safely.',
      los: [1], blocks: [
      { h3: 'One strong partner for everybody' },
      { p: 'After a trade is made on an exchange, it is passed to a **clearing house**. **Clearing** is the work between the trade and the final payment: checking the details, recording who owes what and making sure it is paid. **Settlement** is the payment or delivery itself.' },
      { p: 'The clearing house also does something stronger. It steps into the middle of the trade. The contract between buyer and seller is replaced by two contracts: one between the seller and the clearing house, and one between the clearing house and the buyer.' },
      { def: ['Novation', 'The replacement of an original contract by new ones, so that the clearing house becomes the buyer to every seller and the seller to every buyer.'] },
      { fig: { type: 'sides', title: 'One contract becomes two', left: ['Before novation', ['The buyer relies on the seller', 'The seller relies on the buyer', 'Each must check the other’s strength']], right: ['After novation', ['The buyer relies on the clearing house', 'The seller relies on the clearing house', 'Neither needs to know the other']] } },
      { p: 'The clearing house is long and short the same amount, so changes in the wheat price do not hurt it. Its own risk is that a member who is losing fails to pay. It handles that with margin.' },
      { h3: 'Margin: a deposit topped up daily' },
      { p: 'Before trading, each side, long and short alike, puts down **initial margin**. It is a good-faith deposit, large enough to cover the loss likely over a short time. Then at the end of each day the contract is valued at the latest price, and the day’s loss is taken from one side’s account and added to the other’s. This is called **marking to market**, or daily settlement.' },
      { eg: 'A landlord takes a deposit so that a tenant who disappears leaves something behind. The clearing house does the same, and also checks the damage every evening and collects for it straight away, so the damage never grows beyond the deposit.' },
      { worked: { title: 'Worked example: three days in the bakery’s margin account', setup: 'The bakery is long 4 contracts (480 tonnes) at $240. Initial margin is $1,500 a contract. The contract closes at $237, then $242, then $238.',
        steps: [
          'Deposit: `4 × $1,500 = $6,000`',
          'Day 1, $240 to $237: `($237 − $240) × 480 = −$1,440`. Balance `$6,000 − $1,440 = **$4,560**`',
          'Day 2, $237 to $242: `($242 − $237) × 480 = $2,400`. Balance `$4,560 + $2,400 = **$6,960**`',
          'Day 3, $242 to $238: `($238 − $242) × 480 = −$1,920`. Balance `$6,960 − $1,920 = **$5,040**`',
          'Check in one step: the price fell $2 in all, so `$6,000 − $2 × 480 = $5,040`'
        ],
        answer: 'Gains and losses are paid each day and not saved up for maturity. No one is ever owed much more than one day’s move.' } },
      { fig: { type: 'bars', title: 'The margin balance moves with the price every day', unit: '$', items: [['Deposit', 6000, 'price $240'], ['After day 1', 4560, 'price $237'], ['After day 2', 6960, 'price $242'], ['After day 3', 5040, 'price $238']] } },
      { p: 'If the balance falls below a set floor, the **maintenance margin**, the holder gets a **margin call** and must add cash at once, or the position is closed. Suppose the floor here is $1,100 a contract, `4 × $1,100 = $4,400` in all. The lowest balance was $4,560, so there was no call. The chapter on futures pricing works through margin calls in full.' },
      { h3: 'If a member still fails' },
      { p: 'Margin usually covers the loss. If it does not, clearing houses have further layers. The usual order is the failed member’s margin, then its payment into a shared **default fund**, then a slice of the clearing house’s own money, and then the default fund payments of the other members. A failure by one trader therefore should not reach the trader on the other side.' },
      { trap: 'Futures margin is not a part-payment for the wheat and not a loan. It is a deposit to guarantee performance, and both the buyer and the seller post it. This differs from buying shares "on margin", where the broker lends you part of the price.' },
      { key: 'A clearing house becomes the counterparty to both sides and uses initial margin plus daily marking to market to keep any unpaid loss small.' }
    ] },

    { id: 'central-clearing', h: 'Central clearing comes to OTC contracts', q: 'Can a private contract get the same protection?',
      link: 'Exchanges solved the trust problem with a clearing house, while the OTC market relied on collateral and good names. After a crisis, the solution was carried across.',
      los: [1], blocks: [
      { h3: 'Why it changed' },
      { p: 'Before 2008 most OTC contracts were purely **bilateral**: two parties, facing only each other. In the financial crisis, big dealers owed one another huge and tangled sums, and nobody outside could see how much. If one failed, those it owed might fail too. The danger that trouble at one firm spreads through the whole system is called **systemic risk**.' },
      { p: 'Governments of the major economies then agreed that standardised OTC derivatives should be cleared centrally and that trades should be reported. So today many plain interest rate swaps and some credit contracts go through a clearing house, even though they are negotiated away from an exchange. Unusual contracts often still stay bilateral.' },
      { def: ['Central counterparty (CCP)', 'A clearing house that places itself between the two parties to a trade, through novation, and guarantees that each will be paid. The term is used for cleared OTC contracts and for exchange-traded ones.'] },
      { h3: 'Step by step' },
      { fig: { type: 'flow', title: 'How a centrally cleared OTC trade works', steps: [['1. Agree', 'Two parties agree terms, often on an electronic platform'], ['2. Submit', 'Trade details go to the CCP'], ['3. Novate', 'The CCP replaces the trade with two contracts'], ['4. Protect', 'Both post margin, and it is updated daily'], ['5. Settle', 'Payments go through the CCP until maturity']] } },
      { p: 'The electronic platform in step 1 has different names in different countries. In the United States it is called a **swap execution facility** (SEF). Notice what changes and what does not. The parties still agree on the terms, so the trade is still OTC. Only the counterparty has changed.' },
      { h3: 'The gain from netting across everyone' },
      { p: 'A CCP faces every member, so it can add up all that a member owes and is owed. That is **multilateral netting**, and it shrinks the sums at risk sharply.' },
      { worked: { title: 'Worked example: three dealers, one CCP', setup: 'On cleared contracts, dealer A owes B $10 million, B owes C $8 million and C owes A $7 million. Compare the payments with and without a CCP.',
        steps: [
          'Without a CCP, all three sums are paid: `10 + 8 + 7 = **25**` million',
          'A’s net position: receives 7 and pays 10, so `7 − 10 = −3` million',
          'B’s net position: receives 10 and pays 8, so `10 − 8 = 2` million',
          'C’s net position: receives 8 and pays 7, so `8 − 7 = 1` million',
          'With a CCP, A pays in $3 million, and the CCP pays $2 million to B and $1 million to C'
        ],
        answer: 'Only $3 million has to come in, not $25 million. If A fails, B and C are owed by the CCP, not by A.' } },
      { h3: 'What clearing does not cure' },
      { list: [
        '**The risk is moved and gathered.** Everyone now depends on the CCP. It is built to be very strong, but if one ever failed, the damage would be system-wide.',
        '**Margin needs cash.** Losses must be paid daily. A firm that will be fine at maturity can still run short of cash along the way.',
        '**Standard terms creep in.** A CCP can only take contracts it can value every day, which pushes users towards plainer ones.',
        '**Market risk stays.** Clearing does not stop you losing when the price moves against you.'
      ] },
      { trap: 'Central clearing and exchange trading are different things. A cleared swap is still an OTC contract. And clearing **reduces** counterparty risk and concentrates it in the CCP. Any choice that says it "eliminates" risk goes too far.' },
      { key: 'A CCP gives standardised OTC contracts the same novation, margin and netting as an exchange, and in return concentrates systemic risk in the CCP itself.' }
    ] },

    { id: 'compare', h: 'The two markets compared', q: 'How do the markets differ, point by point?',
      link: 'You have now met three arrangements: private bilateral deals, exchange contracts and OTC deals that are centrally cleared. Exam questions ask you to tell them apart, so we put them in one table.',
      los: [1], blocks: [
      { h3: 'Everything follows from one choice' },
      { p: 'You do not need to learn the differences as a list. Start from one question: are the terms standard or custom? Standard terms bring many traders to the same contract. That gives liquidity and visible prices. It also lets a clearing house value the contract every day, so margin and a guarantee are possible. Custom terms bring a perfect fit and lose all of that.' },
      { table: { caption: 'OTC and exchange-traded derivatives', head: ['Feature', 'OTC, bilateral', 'OTC, centrally cleared', 'Exchange-traded'], rows: [
        ['Terms', 'Fully custom', 'Mostly standard, agreed privately', 'Standard, set by the exchange'],
        ['Where agreed', 'Directly with a dealer', 'With a dealer, often on a platform', 'On the exchange'],
        ['Counterparty', 'The other party', 'The CCP', 'The clearing house'],
        ['Protection', 'Collateral if agreed or required', 'Initial margin and daily margin', 'Initial margin and daily margin'],
        ['Transparency', 'Lowest', 'In between', 'Highest'],
        ['Liquidity and exit', 'Hard: talk to the dealer', 'Easier for common contracts', 'Easy: do the opposite trade'],
        ['Counterparty risk', 'Highest', 'Low, held by the CCP', 'Low, held by the clearing house'],
        ['Fit to the need', 'Exact', 'Good', 'Approximate'],
        ['Examples', 'Forwards, special swaps and options', 'Plain interest rate swaps', 'Futures, listed options']
      ] } },
      { h3: 'Rules and privacy' },
      { p: 'Exchange markets were long the more heavily supervised, with trade data open to all. OTC markets were lightly supervised before the crisis and now carry reporting, clearing and margin rules of their own. For the exam, exchange-traded still means more regulated, standardised and transparent. OTC means more flexible and private.' },
      { h3: 'A note on cost' },
      { p: 'Exchange trading usually has the narrower bid-offer gap, because many people compete to quote the same contract. A custom contract carries the dealer’s charge for its design work, for the difficulty of offsetting it and for the credit risk of the customer. But a user with a bilateral deal may not need to find cash for daily margin, and to some firms that is worth paying for.' },
      { trap: 'Read which feature the question names. "Lower counterparty risk", "more transparent", "more liquid" and "standardised" all describe the exchange. "Customised", "private" and "negotiated" describe OTC. A typical wrong choice gives one market a feature of the other, such as "OTC contracts are more standardised".' },
      { tip: 'Remember S-L-T-C for exchanges: Standard terms, Liquid, Transparent, Cleared. OTC starts from the reverse of each, except where the contract is centrally cleared.' },
      { key: 'Standard terms make exchange contracts liquid, transparent and easy to clear; custom terms make OTC contracts fit, at the cost of those three.' }
    ] },

    { id: 'who-uses', h: 'How investors and issuers use the markets', q: 'Which market would you pick, and why?',
      link: 'The table tells you what each market offers. The last step is to look at the people who come to them, because the right market depends on what the user needs.',
      los: [0, 1], blocks: [
      { h3: 'Two kinds of user' },
      { p: 'By **issuers** we mean companies and others that raise money by issuing shares and bonds or by borrowing. Their risks come out of their business: a loan, an order in dollars, a fuel bill. By **investors** we mean funds and people who hold those securities. Their risks come out of a portfolio that they change often.' },
      { h3: 'An issuer wants a match' },
      { p: 'Brindle Freight has a loan of $37 million, with interest that follows the market rate, repaid in four years and three months. It wants to know its interest cost. The contract from earlier in this chapter pays it when the market rate is above 3.8%, and it pays when the rate is below. The exact amount and the exact dates are what matter, because the contract must mirror the loan.' },
      { worked: { title: 'Worked example: loan and contract together', setup: 'In the quarter when the market rate is 4.2% a year, find Brindle’s net interest cost. Ignore the extra margin that the lender adds.',
        steps: [
          'Interest paid on the loan at the market rate: $388,500',
          'Received from the contract: $37,000',
          'Net cost: `$388,500 − $37,000 = **$351,500**`',
          'As a yearly rate: `$351,500 × 4 ÷ $37,000,000 = **3.8%**`'
        ],
        answer: 'The loan now costs a fixed 3.8%, but only because size and dates match. An exchange contract in round lots and set months would leave gaps, so Brindle deals OTC with its bank and holds the contract to the end.' } },
      { h3: 'An investor wants speed' },
      { p: 'A share fund worth $20 million fears a bad month but does not want to sell its holdings. It can take a short position in a contract on a share index, then drop it when the worry has passed. It wants to trade at once, at a price everyone can see, and to leave just as fast.' },
      { worked: { title: 'Worked example: a fund cuts its share exposure for a month', setup: 'An exchange lists an index contract. The index contract price is 4,000 and each point is worth $50. The fund moves exactly in line with the index. It wants to remove all its share exposure.',
        steps: [
          'Notional of one contract: `4,000 × $50 = $200,000`',
          'Contracts to sell: `$20,000,000 ÷ $200,000 = **100**`',
          'The contract price falls 3%, to `4,000 × 0.97 = 3,880`. The short gains `(4,000 − 3,880) × $50 × 100 = $600,000`',
          'The shares lose `$20,000,000 × 0.03 = $600,000`',
          'Together: `$600,000 − $600,000 = **$0**`'
        ],
        answer: 'The loss on the shares is matched by the gain on the contracts, and not one share was sold. A month later the fund buys back 100 contracts and is fully invested again.' } },
      { p: 'The match came out exact only because we assumed that the fund and the contract move together perfectly. In practice they will differ a little, which is basis risk again.' },
      { h3: 'The pattern to remember' },
      { table: { caption: 'What each user usually wants', head: ['', 'Issuers', 'Investors'], rows: [
        ['Source of risk', 'Loans, sales and purchases', 'A portfolio'],
        ['Main aim', 'Remove a known risk', 'Add, cut or reshape exposure'],
        ['Values most', 'Exact size and dates', 'Liquidity and easy exit'],
        ['How long held', 'Often to maturity', 'Often short, changed at will'],
        ['Usual market', 'OTC, with a dealer', 'Exchange-traded, though large funds use OTC too']
      ] } },
      { p: 'This is a tendency, not a law. A mining company may well sell futures, and a pension fund may arrange a custom swap that matches pensions due in forty years. The chapter on derivative benefits, risks and uses returns to both groups and adds the accounting that steers issuers.' },
      { trap: 'Do not answer from the label alone. Look at what the case stresses. An investor who needs an odd maturity should go OTC. An issuer that needs a common size, wants a quick exit and worries about the bank’s health should look to the exchange.' },
      { key: 'Issuers tend to choose OTC contracts because they need an exact match for a business risk; investors tend to choose exchange contracts because they need liquidity.' }
    ] }
  ],
  recap: [
    'A derivative is a contract whose value depends on an underlying, with terms fixed today for an exchange completed later.',
    'Every contract states its underlying, size, price, maturity and method of settlement.',
    'The notional is the amount used to calculate payments; it is rarely paid and is not the amount at risk.',
    'In a firm commitment the long gains when the underlying rises and the short gains when it falls, by exactly the same amount.',
    'Physical settlement delivers the asset and cash settlement pays the difference; both give the same economic result.',
    'Derivatives need little cash at the start, so gains and losses are large relative to the money put in. That is leverage.',
    'The underlying can be equity, fixed income, an interest rate, a currency, a commodity, credit or anything else that can be measured fairly.',
    'Firm commitments (forwards, futures, swaps) bind both sides; contingent claims (options, credit derivatives) pay only if something happens and cost a premium.',
    'Counterparty credit risk is the risk that the losing side fails to pay; the loss is the current gain on the contract.',
    'OTC contracts are negotiated with dealers: custom and private, but less liquid and less transparent.',
    'Exchange contracts are standardised, liquid and transparent, and easy to close out with an opposite trade.',
    'A clearing house becomes buyer to every seller and seller to every buyer, and protects itself with margin marked to market daily.',
    'Central clearing of OTC contracts lowers bilateral counterparty risk and concentrates systemic risk in the CCP.',
    'Issuers usually value an exact fit and use OTC markets; investors usually value liquidity and use exchanges.'
  ],
  formulas: [
    ['Long payoff at maturity (firm commitment)', 'Payoff = (S_T − F_0(T)) × Size'],
    ['Short payoff at maturity (firm commitment)', 'Payoff = (F_0(T) − S_T) × Size'],
    ['Notional amount', 'Notional = Contract size × Contract price'],
    ['Change in a long margin account in a day', 'Change = (Price today − Price yesterday) × Units covered']
  ],
  glossary: [
    ['Derivative', 'A contract whose value depends on the performance of an underlying.'],
    ['Underlying', 'The asset, rate, index or event that drives the value of a derivative.'],
    ['Spot (cash) market', 'The market where assets are bought and sold for delivery now or within a few days.'],
    ['Notional principal', 'The amount used to work out the payments on a derivative.'],
    ['Maturity (expiration)', 'The date on which a derivative contract ends.'],
    ['Settlement', 'How a contract is completed: by delivery of the underlying or by a cash payment of the difference.'],
    ['Long position', 'In a firm commitment, the side that has agreed to buy and gains when the underlying rises; for an option, the holder of the right.'],
    ['Short position', 'In a firm commitment, the side that has agreed to sell and gains when the underlying falls; for an option, the seller of the right.'],
    ['Leverage', 'Exposure that is larger than the money put in, which magnifies percentage gains and losses.'],
    ['Firm commitment', 'A contract that both sides must carry out, such as a forward, future or swap.'],
    ['Contingent claim', 'A contract whose payoff depends on an event or on its holder’s choice, such as an option.'],
    ['Premium', 'The fee that the buyer of a contingent claim pays to the seller.'],
    ['Embedded derivative', 'A derivative feature built into another security, such as a right to repay a bond early.'],
    ['Hedging', 'Using a contract to reduce a risk you already have.'],
    ['Counterparty credit risk', 'The risk that the other side of a contract fails to meet its obligation.'],
    ['Over-the-counter (OTC) market', 'A network in which contracts are negotiated privately, usually with a dealer.'],
    ['Dealer (market maker)', 'A firm that stands ready to take either side of a contract and earns the bid-offer gap.'],
    ['Exchange-traded derivative', 'A contract with standard terms traded on an organised exchange and cleared by its clearing house.'],
    ['Basis risk', 'The risk that a contract and the exposure it is meant to offset do not move exactly together.'],
    ['Closing out (offsetting)', 'Ending an exchange position by making the opposite trade in the same contract.'],
    ['Novation', 'Replacing one contract with new ones so that the clearing house faces both sides.'],
    ['Initial margin', 'The deposit each side must post before holding a cleared position.'],
    ['Marking to market', 'Valuing a position at the current price and paying gains and losses, usually each day.'],
    ['Central counterparty (CCP)', 'A clearing house that stands between the two sides of a trade and guarantees payment.'],
    ['Systemic risk', 'The risk that a failure at one firm spreads through the financial system.']
  ],
  checks: [
    ['500*240', '120,000'], ['37e6*.042*90/360', '388,500'], ['37e6*.038*90/360', '351,500'], ['37e6*(.042-.038)/4', '37,000'],
    ['500*270-500*240', '15,000'], ['500*240-500*215', '12,500'], ['500*270', '135,000'], ['500*215', '107,500'], ['500*215+(240-215)*500', '120,000'],
    ['1000*50', '50,000'], ['1000*55-1000*50.5', '4,500'], ['(55/50-1)*100', '10%'], ['(55-50.5)*1000/5000*100', '90%'], ['(46/50-1)*100', '−8%'], ['(46-50.5)*1000/5000*100', '−90%'],
    ['(270-240-9)*500', '10,500'], ['500*9', '4,500'], ['280-240-9', '31'],
    ['500*(258-240)', '9,000'], ['(270-241.5)*500', '14,250'], ['(270-238.5)*500', '15,750'], ['(241.5-238.5)*500', '1,500'], ['(241.5-215)*500', '13,250'], ['(238.5-215)*500', '11,750'], ['241.5-238.5', '3.00'],
    ['500/120', '4.17'], ['Math.floor(500/120)*120', '480'], ['500%120', '20'], ['5*120-500', '100'], ['4*120*255-4*120*240', '7,200'],
    ['4*1500', '6,000'], ['3*480', '1,440'], ['6000+480*(237-240)', '4,560'], ['5*480', '2,400'], ['6000+480*(242-240)', '6,960'], ['4*480', '1,920'], ['6000+480*(238-240)', '5,040'], ['4*1100', '4,400'],
    ['10+8+7', '25'], ['Math.max(0,10-7)', '3'], ['10-8', '2'], ['8-7', '1'],
    ['388500-37000', '351,500'], ['(388500-37000)*4/37e6*100', '3.8%'], ['4000*50', '200,000'], ['20e6/(4000*50)', '100'], ['4000*.97', '3,880'], ['(4000-3880)*50*100', '600,000'], ['20e6*.03', '600,000']
  ]
});
