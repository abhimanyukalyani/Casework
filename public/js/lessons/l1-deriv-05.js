/* Level I Derivatives, Learning Module 5: Pricing and Valuation of Forward Contracts and for an Underlying with Varying Maturities.
   Original teaching text written for this site. */
LESSON('r1-deriv-05', {
  minutes: 90,
  why: 'The last chapter found the fair price to write into a forward contract on the day it is signed. This chapter follows the contract after that day. The price stays frozen, but the contract itself becomes worth something, to one side or the other, and you learn to put a number on it at any date. You then apply the same thinking to interest rates, where a three-month rate and a six-month rate are two different things, and meet the forward rate agreement, the contract that lets a borrower or lender fix a future interest rate today. Futures and swaps, the next two chapters, are built from these pieces.',
  before: ['r1-deriv-04', 'r1-quant-01', 'r1-fi-09'],
  outcomes: [
    'Explain the difference between the price and the value of a forward contract, and why the value is zero when a fairly priced contract is signed',
    'Determine the value of a forward contract to the long and to the short at expiration',
    'Determine the value of a forward contract during its life, and explain how the spot price, the passing of time and interest rates change it',
    'Determine a forward contract’s price and value when the underlying pays income, costs money to hold, or is a foreign currency',
    'Explain how forward rates are determined for interest rate forward contracts, starting from spot rates and discount factors of different maturities',
    'Explain how a forward rate agreement works, how it is priced and settled, and describe what these forward rates are used for'
  ],
  parts: [
    { from: 'price-value', h: 'The two ends of the contract', why: 'Price and value are easiest to tell apart on the first day and the last day, so we fix those two points first.' },
    { from: 'during-life', h: 'The value in between', why: 'With both ends known, one idea (what would it cost to replace this contract today?) fills in every date between them.' },
    { from: 'income-costs', h: 'Assets that pay, cost or are money', why: 'So far the asset paid nothing. Real ones pay dividends, need storage or earn interest, and each changes the formula in one place.' },
    { from: 'rates-by-maturity', h: 'When the underlying is an interest rate', why: 'A share is the same share whenever you buy it, but a rate depends on its maturity, so forward rates need a method of their own.' },
    { from: 'fra-basics', h: 'The contract on a forward rate', why: 'Once you can find a forward rate, you can see how a contract fixes it, how it pays out and who uses it.' }
  ],
  sections: [
    { id: 'price-value', h: 'Price and value are two different things', q: 'What is the difference between a contract’s price and what the contract is worth?',
      link: 'Almost every question in this chapter turns on two words that sound alike, so we start by pulling them apart.',
      los: [0], blocks: [
      { h3: 'A deal with a friend' },
      { p: 'A friend wants to sell you her car in one year. Today you both sign a note: in twelve months you will pay $8,000 and she will hand over the car. No money moves today. That note is a **forward contract**: a private agreement to trade something at a fixed later date, at a price fixed now.' },
      { p: 'Six months later, cars like hers have become scarce and the same deal signed fresh would cost $9,000. Your note still says $8,000. The $8,000 has not changed and never will. What has changed is that your note is now worth having. Someone would pay you to take it over.' },
      { eg: 'The $8,000 on the note is the **price**. What someone would pay you for the note itself is its **value**. The first is printed on the paper. The second moves every day.' },
      { h3: 'The two words, defined' },
      { def: ['Forward price (`F₀`)', 'The price written into the contract on the day it is signed, to be paid at expiration for the underlying. It is fixed for the whole life of the contract. You will also see it written `F₀(T)`, where 0 is the signing date and T is the expiration date.'] },
      { def: ['Value of a forward contract (`V_t`)', 'What the contract itself is worth at date t to one of the two sides: the gain or loss from already holding this contract instead of signing a new one today. It can be positive, negative or zero.'] },
      { p: 'The **underlying** is the thing being traded: a share, a tonne of metal, a currency, an interest rate. The **long** has agreed to buy it. The **short** has agreed to sell it. Whatever the contract is worth to the long, it is worth exactly the opposite to the short, because every dollar one side gains comes from the other.' },
      { table: { caption: 'Price and value side by side', head: ['Question', 'Forward price', 'Value of the contract'], rows: [
        ['What is it?', 'A term of the contract', 'What the contract is worth'],
        ['When is it set?', 'Once, at signing', 'Worked out afresh at any date'],
        ['Does it change?', 'No', 'Yes, all the time'],
        ['Same for both sides?', 'Yes', 'No: one side’s plus is the other side’s minus'],
        ['Can it be negative?', 'Not for ordinary assets', 'Yes']
      ] } },
      { trap: 'For a share, "price" and "value" are near enough the same number. For a forward they are not. If a question says the forward price is 84 and asks for the value at signing, the answer is 0, not 84.' },
      { key: 'The forward price is fixed on the day of signing; the value of the contract is what that fixed promise is worth now, and it is equal and opposite for the long and the short.' }
    ] },

    { id: 'at-signing', h: 'At signing: a fair price makes the value zero', q: 'Why is a brand new forward contract worth nothing?',
      link: 'You now have two words. Watch them on day one, when the price is chosen and the value is the same for everybody.',
      los: [0], blocks: [
      { h3: 'Recap: where the forward price comes from' },
      { p: 'The last chapter showed that the forward price is set by **no arbitrage**, meaning no free profit without risk. Buying the asset today with borrowed money and buying it forward both leave you owning the asset at date T. So they must cost the same at date T: today’s spot price plus the interest on it.' },
      { formula: 'F₀ = S₀ × (1 + r)^T', name: 'Forward price at signing (no income, no holding costs)', vars: [['F₀', 'forward price fixed today, paid at time T'], ['S₀', 'spot price today, the price for immediate delivery'], ['r', 'risk-free rate per year, as a decimal'], ['T', 'time to expiration, in years']] },
      { worked: { title: 'Worked example: the contract we follow through this chapter', setup: 'Shares in Corvane, an invented company that pays no dividend this year, trade at $80.00. The risk-free rate is 5% a year, compounded annually. Priya’s fund agrees with Ostrand Bank to buy Corvane shares in one year. The fund is long and the bank is short. What price goes in the contract?',
        steps: [
          'Start with the spot price: 80.00',
          'Add one year of interest: `F₀ = 80.00 × (1.05)^1`',
          '`F₀ = **84.00**`'
        ],
        answer: 'The fund will pay $84.00 a share in one year, whatever Corvane trades at by then. The extra $4.00 is a year’s interest on $80. It is not a forecast of the share price.' } },
      { h3: 'Why the value is zero' },
      { p: 'Now value the contract on day one. The long will receive a share and will pay 84.00 in a year. The share is worth 80.00 today. The promise to pay 84.00 in a year is also worth 80.00 today, because `84.00 ÷ 1.05 = 80.00`. The long has swapped two things of equal worth.' },
      { formula: 'V₀ = S₀ − F₀ ÷ (1 + r)^T = 0', name: 'Value at signing, when the price is fair', vars: [['V₀', 'value of the contract to the long on day one'], ['F₀ ÷ (1 + r)^T', 'today’s worth of the price to be paid later']], where: 'The value to the short is the same number with the sign turned round, so it is zero too.' },
      { p: 'It could not be otherwise. Neither side pays the other anything to enter a forward. If the deal were worth +$2 to the long, it would be worth −$2 to the short, and nobody signs for a loss without being paid. So the forward price is the one number that makes the deal worth nothing to both.' },
      { h3: 'If the price written in is not the fair one' },
      { p: 'Sometimes two sides choose another price on purpose. This is an **off-market forward**. The same formula says what the contract is worth on day one, and the side that gets the better deal pays that amount up front.' },
      { worked: { title: 'Worked example: an off-market price', setup: 'Priya’s fund asks to buy Corvane forward at $82.00 instead of the fair $84.00.',
        steps: [
          'Today’s worth of 82.00 paid in a year: `82.00 ÷ 1.05 = 78.0952`',
          'Value to the long: `80.00 − 78.0952 = **1.9048**`'
        ],
        answer: 'The fund would have to pay the bank about $1.90 a share today. That is simply the $2.00 discount, brought back one year at 5%.' } },
      { trap: 'Exam wording: "at initiation" means on the day of signing. A forward signed at the no-arbitrage price has zero value at initiation, to both sides. The forward price is not zero.' },
      { key: 'The no-arbitrage forward price is the price that makes the contract worth zero to both sides at signing, which is why no money changes hands.' }
    ] },

    { id: 'at-expiration', h: 'At expiration: the value is the gap between spot and forward price', q: 'What is the contract worth on its last day?',
      link: 'Day one is easy because the value is zero. The last day is just as easy, because by then nothing is uncertain, so we fix that end next.',
      los: [1], blocks: [
      { h3: 'Buy at one price, sell at another' },
      { p: 'On the last day the long pays 84.00 and receives a share. If Corvane trades at 91.00 that day, the share can be sold at once for 91.00. The contract is worth 7.00 to the long. If Corvane trades at 75.00, the long still has to pay 84.00 for something worth 75.00 and has lost 9.00. There is no time left, so there is no interest to think about.' },
      { formula: 'V_T = S_T − F₀', name: 'Value to the long at expiration', vars: [['V_T', 'value of the contract at expiration'], ['S_T', 'spot price of the underlying at expiration'], ['F₀', 'forward price fixed at signing']], where: 'To the short the value is `F₀ − S_T`.' },
      { worked: { title: 'Worked example: Corvane at expiration', setup: 'The forward price is 84.00. Find the value to each side if the share ends at 91.00, at 84.00 and at 75.00.',
        steps: [
          'Ends at 91.00. Long: `91.00 − 84.00 = **+7.00**`. Short: `84.00 − 91.00 = −7.00`',
          'Ends at 84.00. Long: `84.00 − 84.00 = 0`. Short: 0',
          'Ends at 75.00. Long: `75.00 − 84.00 = **−9.00**`. Short: `84.00 − 75.00 = +9.00`'
        ],
        answer: 'The two sides always add to zero. The break-even share price is the forward price, 84.00, not the 80.00 spot price at signing.' } },
      { fig: { type: 'line', title: 'Value at expiration of the 84.00 forward on Corvane', x: 'Share price at expiration ($)', y: 'Value ($ a share)', series: [{ name: 'Long', pts: [[64, -20], [104, 20]] }, { name: 'Short', pts: [[64, 20], [104, -20]], dash: true }], xTicks: [64, 74, 84, 94, 104], marks: [{ x: 84, y: 0, label: 'Break-even 84' }], note: 'A straight line in both directions: unlike an option, neither side can walk away.' } },
      { h3: 'Value, profit and settlement' },
      { p: 'Nothing was paid at signing, so the value at expiration is also the profit on the contract. There are two ways to finish. With **physical delivery** the long pays 84.00 and gets the share. With **cash settlement** the loser pays the difference: at 91.00, the short pays the long 7.00 and no share moves. Both leave the long equally well off.' },
      { p: 'Look at it from the side of someone who wants the share. At 91.00 the fund buys the share in the market and collects 7.00 on the forward, so it pays 84.00 net. At 75.00 it buys at 75.00 and hands over 9.00: 84.00 again. The forward does not promise a good price. It promises a known one.' },
      { trap: 'Do not discount at expiration, and do not compare with `S₀`. A share that rises from 80 to 83 has gone up, yet the long loses 1.00, because the contract price is 84.' },
      { key: 'At expiration the contract is worth `S_T − F₀` to the long and `F₀ − S_T` to the short.' }
    ] },

    { id: 'during-life', h: 'During the life: what would it cost to replace this contract?', q: 'What is the contract worth part way through?',
      link: 'You know the value on day one (zero) and on the last day (spot minus forward price). Between them the payment is still some way off, and that is the only new thing to deal with.',
      los: [2], blocks: [
      { h3: 'Two things the long holds' },
      { p: 'Go back to what the long owns: a share to be received at expiration, and a bill of `F₀` to be paid at expiration. At any date in between, value the two pieces and subtract.' },
      { list: [
        '**The share to be received** is worth today’s spot price, `S_t`. If the asset pays nothing and costs nothing to hold, getting it later is as good as holding it now and leaving it in a drawer.',
        '**The bill to be paid** is worth less than `F₀` today, because it is not due yet. Its present value is `F₀` discounted for the time remaining.'
      ] },
      { p: 'Write t for today’s date and T for expiration, both counted in years from signing. The time remaining is `T − t`.' },
      { formula: 'V_t = S_t − F₀ ÷ (1 + r)^(T−t)', name: 'Value to the long during the life', vars: [['V_t', 'value of the contract to the long at time t'], ['S_t', 'spot price now'], ['F₀', 'the price in the contract, fixed at signing'], ['r', 'risk-free rate now, per year'], ['T − t', 'time still to run, in years']], where: 'To the short: `V_t = F₀ ÷ (1 + r)^(T−t) − S_t`.' },
      { worked: { title: 'Worked example: Corvane after three months', setup: 'The fund’s contract has a price of 84.00 and nine months left. Corvane has risen to 86.00. The risk-free rate is still 5%.',
        steps: [
          'Time remaining: `12 − 3 = 9` months, which is `9 ÷ 12 = 0.75` years',
          'Discount factor: `(1.05)^0.75 = 1.037270`',
          'Present value of the bill: `84.00 ÷ 1.037270 = 80.9818`',
          'Value to the long: `86.00 − 80.9818 = **5.0182**`',
          'Value to the short: `−5.0182`'
        ],
        answer: 'The fund could sell its place in the contract for about $5.02 a share. On a contract for 50,000 shares that is about $250,911. The bank is down by the same amount.' } },
      { tip: 'On a BA II Plus, the present value of the bill is one short calculation: enter 0.75 for N, 5 for I/Y, 0 for PMT and 84 for FV, then press CPT PV. It shows −80.98. Drop the sign and subtract it from the spot price.' },
      { h3: 'The same answer from the replacement view' },
      { p: 'Here is a second way to see it, which is how traders talk. Ask what a new contract to the same date would cost. With the share at 86.00 and nine months to go, the fair forward price today is `86.00 × 1.037270 = 89.2053`. The fund’s old contract lets it buy at 84.00. So it is better than a new one by 5.2053, and that advantage arrives at expiration.' },
      { formula: 'V_t = (F_t − F₀) ÷ (1 + r)^(T−t)', name: 'Value as the gain over a new contract', vars: [['F_t', 'fair forward price today for the same expiration date'], ['F₀', 'price in the old contract']], where: 'Put `F_t = S_t × (1 + r)^(T−t)` into this and it becomes the first formula.' },
      { worked: { title: 'Worked example: checking the 5.0182 by locking in the gain', setup: 'At month three the fund decides to take its profit. It goes short a new nine-month forward on Corvane at 89.2053.',
        steps: [
          'At expiration the old contract makes the fund buy a share at 84.00',
          'The new contract lets it sell that share at 89.2053',
          'Certain gain at expiration: `89.2053 − 84.00 = 5.2053`, whatever the share does',
          'Worth today: `5.2053 ÷ 1.037270 = **5.0182**`'
        ],
        answer: 'The two routes agree. The value of a forward is a gain that could be locked in today, brought back to today’s money.' } },
      { trap: 'The usual slip is to answer `86.00 − 84.00 = 2.00`, forgetting to discount the 84.00. Another is to discount for the time that has passed (three months) and not for the time that is left (nine months).' },
      { key: 'During the life, the value to the long is the spot price now minus the present value of the fixed price, discounted over the time remaining.' }
    ] },

    { id: 'whole-life', h: 'One contract from first day to last', q: 'What does the value look like as the months go by?',
      link: 'You can now value the contract on any single date. Do it on five dates in a row and you see the whole story of one contract.',
      los: [1, 2], blocks: [
      { h3: 'Five dates, one formula' },
      { p: 'Keep the 84.00 contract and the 5% rate, and let the share price wander. Each row below uses the same formula. Only two things change from row to row: the spot price, and the time left over which to discount the 84.00.' },
      { table: { caption: 'The Corvane forward through its life (forward price 84.00, rate 5%)', head: ['Month', 'Share price', 'Years left', 'Present value of 84.00', 'Value to long', 'Value to short'], rows: [
        ['0', '80.00', '1.00', '80.0000', '0', '0'],
        ['3', '86.00', '0.75', '80.9818', '+5.0182', '−5.0182'],
        ['6', '78.00', '0.50', '81.9756', '−3.9756', '+3.9756'],
        ['9', '82.50', '0.25', '82.9816', '−0.4816', '+0.4816'],
        ['12', '91.00', '0', '84.0000', '+7.0000', '−7.0000']
      ] } },
      { worked: { title: 'Worked example: the two middle rows in full', setup: 'Value the contract at month six (share at 78.00) and at month nine (share at 82.50).',
        steps: [
          'Month six, half a year left: `84.00 ÷ (1.05)^0.5 = 84.00 ÷ 1.024695 = 81.9756`',
          'Value to the long: `78.00 − 81.9756 = **−3.9756**`',
          'Month nine, a quarter of a year left: `84.00 ÷ (1.05)^0.25 = 84.00 ÷ 1.012272 = 82.9816`',
          'Value to the long: `82.50 − 82.9816 = **−0.4816**`'
        ],
        answer: 'At month nine the share is above its starting price of 80.00, but the contract is slightly negative for the long. Being up on day one’s spot price is not enough.' } },
      { fig: { type: 'line', title: 'The same contract, worth more or less as the months pass', x: 'Month', y: 'Value ($ a share)', series: [{ name: 'Long', pts: [[0, 0], [3, 5.0182], [6, -3.9756], [9, -0.4816], [12, 7]] }, { name: 'Short', pts: [[0, 0], [3, -5.0182], [6, 3.9756], [9, 0.4816], [12, -7]], dash: true }], note: 'The forward price is 84.00 throughout. Only the value moves, and the two lines mirror each other.' } },
      { h3: 'What the table is telling you' },
      { list: [
        '**The formula covers both ends too.** At month 0 it gives zero. At month 12 the time left is zero, nothing is discounted, and it becomes spot minus forward price.',
        '**The hurdle rises.** The present value of 84.00 climbs from 80.00 to 84.00 as payment day nears. That column is the share price at which the contract is worth nothing on each date.',
        '**The sign can flip.** The bank is owed money at month six and owes money at month twelve.'
      ] },
      { h3: 'Who is relying on whom' },
      { p: 'A positive value is money the other side effectively owes you, though it is not due yet. At month three the fund is owed 5.0182 a share by the bank, so the fund carries **counterparty credit risk**: the risk that the bank fails before expiration. At month six it is the bank that is exposed. In a plain forward this builds up until the end. The next chapter shows how futures avoid it by settling the change in value every day.' },
      { trap: 'If a question asks who faces credit risk at a point in the contract’s life, find the side with the positive value. The side that is losing has nothing to collect, so it has nothing to lose if the other fails.' },
      { key: 'One formula carries the contract from zero at signing to spot minus forward price at expiration; the side with the positive value on a given date is the side exposed to default.' }
    ] },

    { id: 'what-moves', h: 'What moves the value: price, time and interest rates', q: 'If one thing changes and the rest stay still, who gains?',
      link: 'In the last table the share price and the clock moved together. Exam questions often change one thing at a time, so we separate them here.',
      los: [2], blocks: [
      { h3: 'The spot price' },
      { p: 'The value formula starts with `S_t`, so each extra $1 on the share adds $1 to the long’s value and takes $1 from the short’s. The long wants the underlying to rise. The short wants it to fall. This is the biggest driver by far.' },
      { h3: 'The passing of time' },
      { p: 'Now suppose Corvane never moves and sits at 80.00 all year. You might expect the contract to stay at zero. It does not. The bill of 84.00 gets closer each month, so its present value rises, and the long’s position slowly loses.' },
      { table: { caption: 'Only time passes: the share stays at 80.00', head: ['Month', 'Present value of 84.00', 'Value to long', 'Value to short'], rows: [
        ['0', '80.0000', '0', '0'],
        ['3', '80.9818', '−0.9818', '+0.9818'],
        ['6', '81.9756', '−1.9756', '+1.9756'],
        ['9', '82.9816', '−2.9816', '+2.9816'],
        ['12', '84.0000', '−4.0000', '+4.0000']
      ] } },
      { p: 'The reason is in how the price was set. The 84.00 included a year of interest. For the long to break even, the share has to grow at the risk-free rate, from 80.00 to 84.00. A share that stands still has fallen behind that pace.' },
      { eg: 'You agree to buy a house in a year at today’s price plus one year of interest. If house prices do not move, you will have paid the interest for nothing.' },
      { h3: 'Interest rates' },
      { p: 'The contract price is fixed, but the rate used to discount it is today’s rate. If rates rise after signing, the bill of 84.00 weighs less in today’s money. That helps the side that has to pay it, the long, and hurts the short.' },
      { worked: { title: 'Worked example: month six with a different rate', setup: 'At month six Corvane is at 78.00 and there is half a year left. Compare a risk-free rate of 5% with a rate that has jumped to 7%.',
        steps: [
          'At 5%: `84.00 ÷ (1.05)^0.5 = 81.9756`, so the value to the long is `78.00 − 81.9756 = −3.9756`',
          'At 7%: `84.00 ÷ (1.07)^0.5 = 81.2059`, so the value to the long is `78.00 − 81.2059 = **−3.2059**`',
          'Difference: `−3.2059 − (−3.9756) = +0.7697`'
        ],
        answer: 'With the same share price, higher rates improve the long’s value by about 0.77 and cost the short the same.' } },
      { h3: 'All three together' },
      { table: { caption: 'Effect on a forward with no income or costs, all else unchanged', head: ['Change after signing', 'Value to long', 'Value to short'], rows: [
        ['Spot price rises', 'Rises', 'Falls'],
        ['Spot price falls', 'Falls', 'Rises'],
        ['Time passes (rate above zero)', 'Falls', 'Rises'],
        ['Risk-free rate rises', 'Rises', 'Falls'],
        ['Risk-free rate falls', 'Falls', 'Rises']
      ] } },
      { trap: '"The forward price rises" and "the value of the contract rises" are different claims. When rates go up, the forward price on a new contract is higher. The price in an old contract stays put, and it is the old contract’s value that moves.' },
      { key: 'The long gains when the spot price or interest rates rise and loses as time passes with the spot unchanged; the short always has the mirror image.' }
    ] },

    { id: 'income-costs', h: 'When the asset pays income or costs money to hold', q: 'How do dividends and storage bills change the sums?',
      link: 'Corvane kindly paid nothing and cost nothing to hold. Most assets do one or the other, so we now add each to the formula you already know.',
      los: [3], blocks: [
      { h3: 'Who gets the dividend?' },
      { p: 'While a forward is running, the asset still belongs to the holder, and the holder gets any dividend or coupon. The long gets the asset only at the end, without the income paid along the way. So part of today’s spot price is for something the long will never receive. Take it off.' },
      { p: 'Costs work the other way. Someone who buys metal today must pay to store and insure it. The long in a forward escapes those bills because somebody else is doing the storing. So the costs are added on.' },
      { eg: 'Buying a fruit tree for delivery after the harvest should cost less than buying it now, because somebody else gets the fruit. Buying a horse for delivery next year should cost more, because somebody else is feeding it.' },
      { formula: 'F₀ = (S₀ − PV₀(I) + PV₀(C)) × (1 + r)^T', name: 'Forward price with income and costs', vars: [['PV₀(I)', 'value today of the income the asset will pay before expiration'], ['PV₀(C)', 'value today of the costs of holding it until expiration']], where: 'The last chapter derives this from the cost of carry.' },
      { p: 'The value during the life follows the same rule: spot, less income still to come, plus costs still to come, less the present value of the fixed price.' },
      { formula: 'V_t = (S_t − PV_t(I) + PV_t(C)) − F₀ ÷ (1 + r)^(T−t)', name: 'Value to the long with income and costs', vars: [['PV_t(I)', 'value now of the income still to be paid before expiration'], ['PV_t(C)', 'value now of the holding costs still to come'], ['F₀', 'price in the contract'], ['T − t', 'years left']] },
      { h3: 'A share that pays dividends' },
      { worked: { title: 'Worked example: pricing with two dividends', setup: 'Tarn Foods trades at 80.00 and will pay a dividend of 1.20 in three months and again in nine months. The rate is 5%. Find the one-year forward price.',
        steps: [
          'First dividend: `1.20 ÷ (1.05)^0.25 = 1.1855`',
          'Second dividend: `1.20 ÷ (1.05)^0.75 = 1.1569`',
          'Together: `PV₀(I) = 1.1855 + 1.1569 = 2.3423`, adding before rounding',
          'Spot without the income: `80.00 − 2.3423 = 77.6577`',
          'Add a year of interest: `77.6577 × 1.05 = **81.5405**`'
        ],
        answer: 'The forward price is 81.54, below the 84.00 of the share that paid nothing. The contract is still worth zero on day one.' } },
      { worked: { title: 'Worked example: valuing it at month six', setup: 'Six months later Tarn Foods is at 83.00. The first dividend has been paid. The second is three months away. The contract price is 81.5405 and half a year remains.',
        steps: [
          'Income still to come: `PV_t(I) = 1.20 ÷ (1.05)^0.25 = 1.1855`',
          'Spot without that income: `83.00 − 1.1855 = 81.8145`',
          'Present value of the contract price: `81.5405 ÷ (1.05)^0.5 = 79.5754`',
          'Value to the long: `81.8145 − 79.5754 = **2.2391**`'
        ],
        answer: 'The long is up 2.2391 a share. Leaving out the remaining dividend would have given 3.4246, which is too high.' } },
      { trap: 'Count only income that falls between now and expiration. The dividend paid at month three has already left the share price, so subtracting it again counts it twice. A dividend due after expiration does not count either, because the long will own the share by then.' },
      { h3: 'A commodity that costs money to store' },
      { worked: { title: 'Worked example: a tonne of tin', setup: 'Tin trades at $2,000 a tonne. Storage for the year costs $40, paid at the end of the year. The rate is 5%. Find the one-year forward price, then the value at month six if tin is at $2,110.',
        steps: [
          'Storage in today’s money: `PV₀(C) = 40 ÷ 1.05 = 38.0952`',
          'Forward price: `(2,000 + 38.0952) × 1.05 = **2,140.00**`',
          'Month six, storage still to come: `PV_t(C) = 40 ÷ (1.05)^0.5 = 39.0360`',
          'Month six, contract price in today’s money: `2,140 ÷ (1.05)^0.5 = 2,088.4262`',
          'Value to the long: `2,110 + 39.0360 − 2,088.4262 = **60.6098**`'
        ],
        answer: 'The long is ahead by about $60.61 a tonne. The unpaid storage bill counts in the long’s favour, because whoever holds the tin has to pay it.' } },
      { p: 'Some commodities also give their holder a benefit that is not cash: having stock on hand when supply runs short. This **convenience yield** is treated like income, so it lowers the forward price.' },
      { h3: 'Income as a steady rate' },
      { p: 'A share index holds hundreds of companies that pay dividends almost every week. Listing them would be hopeless, so the income is given as a yearly rate, i, and everything is **continuously compounded**, meaning that interest is added at every instant. Growth at rate r for T years is then `e^(rT)`, and discounting is `e^(−rT)`.' },
      { formula: 'F₀ = S₀ × e^((r − i) × T); V_t = S_t × e^(−i × (T − t)) − F₀ × e^(−r × (T − t))', name: 'Price and value with a steady income rate', vars: [['i', 'income (dividend) yield per year, continuously compounded'], ['r', 'risk-free rate per year, continuously compounded'], ['e', 'the constant 2.71828..., the `e^x` key on the calculator']], where: 'A steady cost rate c is added to r in the price: `F₀ = S₀ × e^((r + c − i) × T)`.' },
      { worked: { title: 'Worked example: a one-year forward on an index', setup: 'An index stands at 4,000. The risk-free rate is 5% and the dividend yield 2%, both continuously compounded. Six months later the index is at 4,150 with the same rates.',
        steps: [
          'Price at signing: `4,000 × e^((0.05 − 0.02) × 1) = 4,000 × e^0.03 = **4,121.82**`',
          'Month six, index less its remaining dividends: `4,150 × e^(−0.02 × 0.5) = 4,108.71`',
          'Month six, price in today’s money: `4,121.82 × e^(−0.05 × 0.5) = 4,020.05`',
          'Value to the long: `4,108.71 − 4,020.05 = **88.66**`'
        ],
        answer: 'The long is up 88.66 index points. The method is the same three steps: strip the income, discount the price, subtract.' } },
      { key: 'Take off the present value of income still to come, add the present value of costs still to come, then subtract the present value of the fixed price.' }
    ] },

    { id: 'currency', h: 'Forwards on foreign exchange', q: 'How do you value a promise to buy another country’s money?',
      link: 'An index pays a steady income. So does foreign money, because it sits in a bank and earns interest. That makes a currency forward the last case with a different name on it.',
      los: [3], blocks: [
      { h3: 'Money that earns interest is an asset with income' },
      { p: 'Buying euros is like buying a share that pays a steady dividend: put them in a euro bank account and they earn the euro interest rate. So a currency forward has two interest rates in it. One is the cost of the money you pay with. The other is the income on the money you buy.' },
      { p: 'Read a quote such as USD/EUR 1.1000 as "1.1000 dollars per euro". The euro is the **base currency**, the thing being priced. The dollar is the **price currency**, the money the price is stated in. The long in the forward buys the base currency and pays in the price currency.' },
      { formula: 'F₀ = S₀ × e^((r_f − r_d) × T)', name: 'Foreign exchange forward price', vars: [['S₀', 'spot rate: price currency per one unit of base currency'], ['r_f', 'interest rate of the price currency (here, dollars)'], ['r_d', 'interest rate of the base currency (here, euros)'], ['T', 'years to expiration']], where: 'Rates here are continuously compounded. The f and d come from the usual quote f/d, "f per one d".' },
      { trap: 'Do not work from the words "foreign" and "domestic", because they swap round with the reader’s home country. Look at the quote. The rate of the currency on top (price) is added, and the rate of the currency below (base) is taken away.' },
      { worked: { title: 'Worked example: setting the price', setup: 'Halden Interiors, a US furniture importer, must pay a supplier 2,000,000 euros in one year. Spot is USD/EUR 1.1000. The dollar rate is 4.0% and the euro rate 2.5%, both continuously compounded.',
        steps: [
          'Rate difference: `4.0% − 2.5% = 1.5%`',
          '`F₀ = 1.1000 × e^(0.015 × 1) = 1.1000 × 1.015113 = **1.1166**`'
        ],
        answer: 'Halden goes long 2,000,000 euros forward at 1.1166 dollars each. The dollar earns the higher rate, so the forward price of a euro is above spot.' } },
      { h3: 'The value during the life' },
      { p: 'Value it as before. The long will receive one euro at expiration. In today’s terms that is less than one euro, because the interest between now and then goes to someone else, so discount it at the euro rate and turn it into dollars at today’s spot. The bill of 1.1166 dollars is discounted at the dollar rate.' },
      { formula: 'V_t = S_t × e^(−r_d × (T − t)) − F₀ × e^(−r_f × (T − t))', name: 'Value to the long of a foreign exchange forward', vars: [['V_t', 'value now, in price currency, per unit of base currency'], ['S_t', 'spot rate now'], ['r_d', 'base currency rate now'], ['r_f', 'price currency rate now'], ['T − t', 'years left']] },
      { worked: { title: 'Worked example: Halden’s contract after three months', setup: 'The euro has strengthened to USD/EUR 1.1400. Rates are unchanged and nine months (0.75 years) are left.',
        steps: [
          'Euro to be received: `1.1400 × e^(−0.025 × 0.75) = 1.1400 × 0.981425 = 1.118824`',
          'Dollars to be paid: `1.1166 × e^(−0.04 × 0.75) = 1.1166 × 0.970446 = 1.083599`',
          'Value per euro: `1.118824 − 1.083599 = 0.035225`',
          'On 2,000,000 euros, before rounding: `**$70,449**`'
        ],
        answer: 'The contract is worth about $70,449 to Halden and the same amount below zero to its bank. The supplier’s bill has become dearer in dollars, and the forward gain makes up for it.' } },
      { p: 'The replacement view gives the same number. A new nine-month forward would cost `1.1400 × e^(0.015 × 0.75) = 1.152897`. The old one is better by `1.152897 − 1.1166 = 0.036297`, received at expiration. Discounted at the dollar rate that is `0.036297 × 0.970446 = 0.035225`.' },
      { tip: 'Some texts write the value in a shorter form, `S_t − F₀ × e^(−(r_f − r_d) × (T − t))`. Here it gives 0.035891. It always has the right sign and is zero in the same place, but it leaves out the discounting of the base currency. Multiply it by `e^(−r_d × (T − t))` and you are back at 0.035225. If answer options are built on the short form, you will recognise it.' },
      { h3: 'What moves it' },
      { table: { caption: 'Effect on the long (the buyer of the base currency), all else unchanged', head: ['Change', 'Why', 'Value to long'], rows: [
        ['Base currency strengthens', 'The money to be received is worth more', 'Rises'],
        ['Price currency rate rises', 'The bill is discounted more heavily', 'Rises'],
        ['Base currency rate rises', 'The interest given up by waiting is larger', 'Falls']
      ] } },
      { key: 'A currency forward has two rates: discount the currency you will receive at its own rate, discount the payment at the price currency’s rate, and subtract.' }
    ] },

    { id: 'rates-by-maturity', h: 'Why interest rates need extra care: every maturity has its own rate', q: 'Is there really such a thing as "the" interest rate?',
      link: 'Until now one risk-free rate was enough, and the underlying was the same thing on every date. When the underlying is itself an interest rate, neither is true, so we need a rate for each maturity first.',
      los: [4], blocks: [
      { h3: 'A share is one thing, a rate is many' },
      { p: 'A Corvane share delivered in three months and one delivered in a year are the same share. Interest rates are different. The rate for lending for three months and the rate for lending for a year are two separate prices, for two separate loans. This is what the chapter title means by "an underlying with varying maturities".' },
      { eg: 'Look at the savings board in any bank. It might pay 3.0% if you leave money for one year and 4.0% if you leave it for three. Asking for "the" rate makes no sense until you say for how long.' },
      { h3: 'Spot rates and discount factors' },
      { def: ['Spot rate or zero rate (`z_t`)', 'The yearly interest rate, seen today, for money lent now and repaid in one single payment t years from now, with nothing paid in between.'] },
      { def: ['Discount factor (`DF_t`)', 'The value today of 1 unit of money received at time t. It is the spot rate turned into a price.'] },
      { formula: 'DF_t = 1 ÷ (1 + z_t)^t', name: 'Discount factor from a spot rate', vars: [['DF_t', 'value today of 1 paid at year t'], ['z_t', 'spot rate for t years, compounded yearly'], ['t', 'number of years']] },
      { p: 'The rates for all maturities together form the **term structure of interest rates**. The rest of the chapter uses this invented one, in which longer loans pay more.' },
      { table: { caption: 'Our spot rates and discount factors (yearly compounding)', head: ['Years t', 'Spot rate `z_t`', '`(1 + z_t)^t`', 'Discount factor'], rows: [
        ['1', '3.00%', '1.030000', '0.970874'],
        ['2', '3.60%', '1.073296', '0.931709'],
        ['3', '4.00%', '1.124864', '0.888996']
      ] } },
      { tip: 'One result to carry back to the first half of the chapter: when rates differ by maturity, price and value a forward on any asset with the spot rate that matches the time to expiration. A two-year forward uses the two-year rate.' },
      { h3: 'Where spot rates come from' },
      { p: 'Most bonds pay coupons, so the longer spot rates are not quoted directly. You dig them out of bond prices, shortest first, using each rate you find to get the next. This is called **bootstrapping**. The fixed income chapter on spot, par and forward curves teaches it fully. Here is the method in one example.' },
      { worked: { title: 'Worked example: spot rates from three government bonds', setup: 'Per 100 of face value: a one-year bond with no coupon costs 97.0874, a two-year bond with a 4% yearly coupon costs 100.7813, and a three-year bond with a 4% yearly coupon costs 100.0660.',
        steps: [
          'One year: `100 ÷ 97.0874 = 1.0300`, so `z₁ = **3.00%**`',
          'Two years: take off the value of the first coupon, `4 ÷ 1.03 = 3.8835`, which leaves `100.7813 − 3.8835 = 96.8978`',
          'That 96.8978 grows into the final 104 over two years: `104 ÷ 96.8978 = 1.073296`',
          'Square root: `√(1.073296) = 1.0360`, so `z₂ = **3.60%**`',
          'Three years: take off two coupons, `4 × 0.970874 + 4 × 0.931709 = 7.6103`, which leaves `100.0660 − 7.6103 = 92.4557`',
          '`104 ÷ 92.4557 = 1.124863`, and the cube root is 1.0400, so `z₃ = **4.00%**`'
        ],
        answer: 'Three bond prices have become three clean rates, one for each date. On the calculator, take a cube root by raising to the power of 1 divided by 3.' } },
      { key: 'Each maturity has its own spot rate and discount factor, and money due at one date is valued with the rate for that date.' }
    ] },

    { id: 'implied-forward', h: 'Implied forward rates: the rate hidden between two spot rates', q: 'What rate can you fix today for a loan that starts later?',
      link: 'You have a rate for one year and a rate for two. Put them next to each other and a third one appears without anyone quoting it: the rate for the second year alone.',
      los: [4], blocks: [
      { h3: 'Two ways to save for two years' },
      { p: 'You have money to put away for two years. You could take the two-year rate of 3.60% now. Or you could take the one-year rate of 3.00% now, and at the same time agree today the rate for the second year. Both plans are certain, start today and end on the same day. So they must leave you with the same amount.' },
      { p: 'If the second plan paid more, everyone would borrow for two years and lend one year at a time, for a sure profit with no money down. That rush would move the rates until the profit was gone. So the rate for the second year is not a matter of opinion. The two spot rates decide it.' },
      { fig: { type: 'sides', title: 'Two certain routes to the same date must pay the same', left: ['Route 1: one two-year loan', ['Lend 1.00 at 3.60% a year for two years', 'It grows to 1.073296']], right: ['Route 2: two one-year loans', ['Lend 1.00 at 3.00% for year one: 1.030000', 'Lend that for year two at a rate agreed today', 'It must also reach 1.073296']] } },
      { def: ['Implied forward rate (`IFR_(A,B−A)`)', 'The interest rate, fixed by today’s spot rates, for a loan that starts at time A and lasts for B − A, so that it ends at time B. It is the break-even rate that makes lending in two steps equal to lending in one.'] },
      { formula: '(1 + z_A)^A × (1 + IFR_(A,B−A))^(B−A) = (1 + z_B)^B', name: 'Implied forward rate relationship', vars: [['z_A', 'spot rate to the earlier date, A'], ['z_B', 'spot rate to the later date, B'], ['IFR_(A,B−A)', 'yearly rate for the gap between A and B']], where: 'To solve it, divide both sides by `(1 + z_A)^A`, take the root for B − A years, and subtract 1.' },
      { worked: { title: 'Worked example: the rate for year two alone, `IFR_(1,1)`', setup: 'Use `z₁ = 3.00%` and `z₂ = 3.60%`.',
        steps: [
          'Write it out: `1.03 × (1 + IFR_(1,1)) = 1.036^2`',
          'Square: `1.036^2 = 1.073296`',
          'Divide: `1.073296 ÷ 1.03 = 1.042035`',
          'Subtract 1: `IFR_(1,1) = **4.2035%**`'
        ],
        answer: 'Today’s spot rates fix the rate for a one-year loan starting in one year at 4.2035%.' } },
      { p: 'Discount factors give the same thing with less work. The growth between two dates is the earlier discount factor over the later one: `0.970874 ÷ 0.931709 = 1.042035`.' },
      { worked: { title: 'Worked example: two more forward rates', setup: 'Find `IFR_(2,1)`, the one-year rate starting in two years, and `IFR_(1,2)`, the two-year rate starting in one year.',
        steps: [
          '`IFR_(2,1)`: `1.04^3 ÷ 1.036^2 = 1.124864 ÷ 1.073296 = 1.048046`, so the rate is **4.8046%**',
          '`IFR_(1,2)`: `1.04^3 ÷ 1.03 = 1.124864 ÷ 1.03 = 1.092101`, which is the growth over two years',
          'Take the square root because the loan lasts two years: `√(1.092101) = 1.045036`, so the rate is **4.5036%** a year'
        ],
        answer: 'The two-year forward rate, 4.5036%, lies between the two one-year forward rates inside it, 4.2035% and 4.8046%, as an average should.' } },
      { trap: 'In `IFR_(1,2)` the second number is the length of the loan and not its end date. It starts at year 1, lasts two years and ends at year 3. Mark A and B on a small time line before you touch the calculator.' },
      { h3: 'Why the forward rate jumps above both spot rates' },
      { p: 'The two-year rate of 3.60% is roughly the average of year one and year two. Year one is only 3.00%, so year two has to be well above 3.60% to pull the average up. When spot rates rise with maturity, forward rates sit above them. When spot rates fall with maturity, forward rates sit below. When they are all equal, so are the forwards.' },
      { fig: { type: 'line', title: 'When spot rates rise, one-year forward rates rise faster', x: 'Year in which the loan ends', y: 'Rate (% a year)', yMin: 2, series: [{ name: 'Spot rate', pts: [[1, 3], [2, 3.6], [3, 4]] }, { name: '1-year forward', pts: [[1, 3], [2, 4.2035], [3, 4.8046]], dash: true }], note: 'The first one-year rate starts today, so it is the spot rate itself.' } },
      { tip: 'A quick estimate: `2 × 3.60% − 3.00% = 4.20%`, very near the exact 4.2035%. Use it to rule out answer options, and to catch a rate that landed on the wrong side of `z_B`.' },
      { key: 'An implied forward rate is the break-even rate between two spot rates: growth to the later date divided by growth to the earlier date, turned back into a yearly rate.' }
    ] },

    { id: 'money-market-forward', h: 'Forward rates for months, not years', q: 'How does the sum change when the loans last only a few months?',
      link: 'The idea is settled: two routes, same date, same amount. Contracts on forward rates mostly cover three or six months, where interest is worked out in a simpler way, so we redo the sum in that style.',
      los: [4], blocks: [
      { h3: 'Simple interest and a count of days' },
      { p: 'Loans of under a year are quoted with simple interest: the yearly rate times the share of the year. There is no compounding inside the period. The share of the year comes from a **day count**: actual days in the period divided by a year of 360 or 365 days, by market custom.' },
      { table: { caption: 'Common day counts for short-term rates', head: ['Currency', 'Year used', 'Interest for 90 days at 4%, per 1.00'], rows: [
        ['US dollar, euro', '360 days', '`0.04 × 90 ÷ 360 = 0.010000`'],
        ['Pound sterling', '365 days', '`0.04 × 90 ÷ 365 = 0.009863`']
      ] } },
      { def: ['Market reference rate (MRR)', 'The general name the curriculum uses for a widely published short-term interest rate that floating-rate loans and derivatives refer to. An example is a rate based on SOFR, the Secured Overnight Financing Rate, for US dollars.'] },
      { formula: '(1 + MRR_A × Days_A ÷ 360) × (1 + IFR × Days_(B−A) ÷ 360) = 1 + MRR_B × Days_B ÷ 360', name: 'Implied forward rate with simple interest', vars: [['MRR_A', 'reference rate today to the nearer date, A'], ['MRR_B', 'reference rate today to the later date, B'], ['Days_(B−A)', 'days in the forward period, from A to B'], ['IFR', 'implied forward rate, quoted per year']], where: 'Use 365 in place of 360 where that is the custom.' },
      { worked: { title: 'Worked example: the three-month rate, three months from now', setup: 'The 90-day dollar MRR is 4.00% and the 180-day dollar MRR is 4.40%. Find the implied 90-day rate starting in 90 days.',
        steps: [
          'Growth over 180 days: `1 + 0.044 × 180 ÷ 360 = 1.022000`',
          'Growth over the first 90 days: `1 + 0.040 × 90 ÷ 360 = 1.010000`',
          'Growth over the second 90 days: `1.022 ÷ 1.010 = 1.011881`',
          'Interest for the period: `1.011881 − 1 = 0.011881`',
          'Turn it into a yearly rate: `0.011881 × 360 ÷ 90 = 0.047525`, or **4.7525%**'
        ],
        answer: 'The rate for the second three months is fixed today at 4.7525% a year. We use this number in every section from here on.' } },
      { worked: { title: 'Worked example: when the periods are uneven', setup: 'Real quarters are not all 90 days. Suppose the first period has 90 days and the second 92, so the 4.40% rate runs for 182 days.',
        steps: [
          'Growth over 182 days: `1 + 0.044 × 182 ÷ 360 = 1.022244`',
          'Growth over the second period: `1.022244 ÷ 1.010 = 1.012123`',
          'Yearly rate, using that period’s own 92 days: `0.012123 × 360 ÷ 92 = **4.7439%**`'
        ],
        answer: 'The method is the same. Each rate uses the days of its own period.' } },
      { trap: 'Two slips cost marks here. One is forgetting the last step and giving 1.1881% for the quarter instead of 4.7525% a year. The other is compounding a rate that is quoted with simple interest, for example `1.044^0.5` in place of `1 + 0.044 × 180 ÷ 360`.' },
      { key: 'For short periods use simple interest with the right day count, divide the longer growth factor by the shorter one, and annualise the result.' }
    ] },

    { id: 'fra-basics', h: 'The forward rate agreement: fixing a rate without borrowing', q: 'What do you sign to fix a future interest rate?',
      link: 'You can now work out a forward rate. But a calculated rate protects nobody. The forward rate agreement is the contract that lets you hold on to it.',
      los: [5], blocks: [
      { h3: 'A borrower with a worry' },
      { p: 'Halden Interiors will need to borrow $20 million in three months, for three months, at whatever the 90-day MRR is on that day. Today’s curve points to 4.7525%. The finance director is happy with that but fears it may turn out much higher. She wants a contract that pays her if the rate is high.' },
      { def: ['Forward rate agreement (FRA)', 'An over-the-counter forward contract in which one side pays a fixed interest rate, agreed today, and receives the market reference rate that turns out to apply for a stated future period, on a stated notional amount.'] },
      { p: 'The **notional principal** is the amount used to work out the interest, here $20 million. It is never lent or handed over. Only the difference between the two interest amounts is paid. Halden will still take its loan from its own bank. The FRA is a separate deal that sits alongside the loan.' },
      { eg: 'It is like two friends settling a bet on next winter’s heating price. If the price ends above the agreed number, one pays the other the difference. Nobody delivers any gas.' },
      { h3: 'Who is long and who is short' },
      { table: { caption: 'The two sides of an FRA', head: ['', 'Long (buyer)', 'Short (seller)'], rows: [
        ['Also called', 'Fixed-rate payer', 'Fixed-rate receiver'],
        ['Pays', 'The agreed fixed rate', 'MRR, once it is known'],
        ['Receives', 'MRR, once it is known', 'The agreed fixed rate'],
        ['Gains when', 'MRR ends above the fixed rate', 'MRR ends below the fixed rate'],
        ['Natural user', 'A future borrower, who fears a rise', 'A future lender, who fears a fall']
      ] } },
      { p: 'The rule is the same as in any forward: the long has agreed to a fixed price for the underlying and gains if the underlying ends higher. Here the underlying is the rate itself.' },
      { trap: 'Do not mix up an FRA with a forward on a bond. When rates rise, bond prices fall, so the long in a bond forward loses. The long in an FRA is long the rate, so when rates rise it gains.' },
      { h3: 'How the market names them' },
      { p: 'Traders quote an FRA by two month counts from today: when the period starts and when it ends. Halden’s deal, a three-month rate starting in three months, is a "`3 × 6`", read "three by six". A "`1 × 4`" covers a three-month period that starts in one month.' },
      { trap: 'Two notations, one deal. "3 × 6" gives the start and the end. `IFR_(A,B−A)` gives the start and the length, so the same period is `IFR_(3m,3m)`. Check which one the question uses.' },
      { fig: { type: 'flow', title: 'The life of Halden’s 3 × 6 FRA', steps: [['Day 0: sign', 'Fixed rate and $20 million notional agreed. No money moves.'], ['Day 90: the rate is known', 'The 90-day MRR for days 90 to 180 is published and compared with the fixed rate.'], ['Day 90: settle', 'One side pays the other the difference in today’s money, and the FRA is over.'], ['Day 180: loan ends', 'Halden repays its bank loan. The FRA has no part in this.']] } },
      { key: 'An FRA swaps a fixed rate for the future market reference rate on a notional amount; the long pays fixed and gains when rates rise.' }
    ] },

    { id: 'fra-settlement', h: 'Settling an FRA, step by step', q: 'How much is paid, by whom, and when?',
      link: 'You know who pays which rate. Now put amounts on it, and deal with one oddity: the money is paid at the start of the interest period although interest is normally paid at the end.',
      los: [5], blocks: [
      { h3: 'Step 1: the interest difference' },
      { p: 'Halden signs a `3 × 6` FRA as the long at a fixed rate of 4.75%, which is the implied forward rate rounded by the dealer. When day 90 comes, the difference between MRR and 4.75% is applied to the notional for the length of the period.' },
      { formula: 'Net payment = (MRR − Fixed rate) × Notional × Period', name: 'FRA net payment, as due at the end of the period', vars: [['MRR', 'reference rate set at the start of the period, per year'], ['Fixed rate', 'rate agreed in the FRA, per year'], ['Period', 'days in the period divided by 360 or 365']], where: 'Positive: the short pays the long. Negative: the long pays the short.' },
      { h3: 'Step 2: bring it back to the settlement day' },
      { p: 'Interest for days 90 to 180 is due on day 180. But the size of the payment is already certain on day 90, so the market settles then and closes the file. Paying early means paying less: the amount is discounted for one period at the MRR just set.' },
      { formula: 'Cash settlement = Net payment ÷ (1 + MRR × Period)', name: 'FRA cash settlement at the start of the period', vars: [['MRR', 'the reference rate just set, not the fixed rate'], ['Period', 'the same share of a year as in step 1']] },
      { worked: { title: 'Worked example: MRR comes in at 5.40%', setup: 'Halden is long the FRA at 4.75% on $20 million. On day 90 the 90-day dollar MRR is set at 5.40%.',
        steps: [
          'Rate difference: `5.40% − 4.75% = 0.65%`',
          'Period: `90 ÷ 360 = 0.25`',
          'Net payment due on day 180: `0.0065 × $20,000,000 × 0.25 = $32,500`',
          'Discount factor for the period: `1 + 0.054 × 0.25 = 1.0135`',
          'Paid on day 90: `$32,500 ÷ 1.0135 = **$32,067.09**`'
        ],
        answer: 'MRR is above the fixed rate, so the short pays Halden, the long. The two amounts are the same money on two dates.' } },
      { fig: { type: 'timeline', title: 'One gain, two dates: what is due at day 180 is paid at day 90', from: 0, to: 2, unit: 'Quarter', flows: [[1, '+$32,067.09', 'paid here'], [2, '+$32,500', 'equal to']], note: 'Quarter 1 is day 90 and Quarter 2 is day 180. Halden receives the first amount only. Invested at 5.40% for 90 days, it would grow into the second.' } },
      { h3: 'Does Halden really pay 4.75%?' },
      { worked: { title: 'Worked example: loan and FRA together', setup: 'On day 90 Halden receives $32,067.09 and uses it to borrow a little less than $20 million, at 5.40% for 90 days.',
        steps: [
          'Amount to borrow: `$20,000,000 − $32,067.09 = $19,967,932.91`',
          'Repay on day 180: `$19,967,932.91 × 1.0135 = $20,237,500`',
          'Cost of having the use of $20 million: `$20,237,500 − $20,000,000 = $237,500`',
          'As a yearly rate: `237,500 ÷ 20,000,000 × 360 ÷ 90 = **4.75%**`'
        ],
        answer: 'The market rate was 5.40%, but Halden has paid 4.75%.' } },
      { worked: { title: 'Worked example: MRR comes in at 4.10% instead', setup: 'The same FRA, but on day 90 the reference rate is only 4.10%.',
        steps: [
          'Net payment: `(0.0410 − 0.0475) × $20,000,000 × 0.25 = −$32,500`',
          'Paid on day 90: `−$32,500 ÷ (1 + 0.041 × 0.25) = −$32,500 ÷ 1.01025 = **−$32,170.25**`'
        ],
        answer: 'The sign is negative, so Halden pays the dealer. It then borrows cheaply at 4.10%, and the two together again cost 4.75%. The FRA fixes the rate. It does not always save money.' } },
      { h3: 'Counting the days in another currency' },
      { worked: { title: 'Worked example: a sterling FRA seen from the short side', setup: 'Fenmoor Pensions is short an FRA on £15 million at a fixed rate of 4.81%. The period has 92 days and sterling uses a 365-day year. The reference rate is set at 5.25%.',
        steps: [
          'Period: `92 ÷ 365 = 0.252055`',
          'Difference: `5.25% − 4.81% = 0.44%`',
          'Net payment at the end of the period: `0.0044 × 15,000,000 × 0.252055 = 16,635.62`',
          'Discount: `1 + 0.0525 × 0.252055 = 1.013233`',
          'Paid at the start of the period: `16,635.62 ÷ 1.013233 = **16,418.35**`'
        ],
        answer: 'The rate ended above the fixed rate, so the short loses: Fenmoor pays £16,418.35 to the long.' } },
      { trap: 'Read what is asked. "Net payment at the end of the period" is $32,500. "Cash settlement at the start of the period" is $32,067.09. Both will be among the options. And discount at the new MRR, never at the fixed rate.' },
      { tip: 'Sanity check with one basis point, which is 0.01%. On $20 million for 90 days it is worth `0.0001 × 20,000,000 × 0.25 = $500`. The rate moved 65 basis points, and `65 × 500 = $32,500`.' },
      { key: 'Multiply the rate difference by the notional and the share of the year, then discount one period at the MRR just set; the long receives when MRR is above the fixed rate.' }
    ] },

    { id: 'fra-pricing', h: 'Why the fixed rate in an FRA is the implied forward rate', q: 'What is the fair rate to write into the contract?',
      link: 'We took 4.75% as fair because it was close to the implied forward rate. That needs a reason, and the reason is the same one that set the price of the Corvane forward: value zero at signing.',
      los: [4, 5], blocks: [
      { h3: 'You can build the contract yourself' },
      { p: 'Suppose nobody sold FRAs. You could still fix the rate for days 90 to 180 with two ordinary loans made today: borrow for 180 days and lend the same money for 90 days. The two cancel out until day 90. After that you hold money borrowed until day 180, at a rate you have known since the start.' },
      { worked: { title: 'Worked example: a home-made forward loan', setup: 'Borrow $10 million for 180 days at 4.40% and lend it for 90 days at 4.00%.',
        steps: [
          'Day 0: `+$10,000,000 − $10,000,000 = 0`',
          'Day 90, the loan you made is repaid: `$10,000,000 × 1.010 = $10,100,000` comes in',
          'Day 180, you repay what you borrowed: `$10,000,000 × 1.022 = $10,220,000` goes out',
          'Rate on the money held from day 90 to day 180: `(10,220,000 ÷ 10,100,000 − 1) × 360 ÷ 90 = **4.7525%**`'
        ],
        answer: 'Two loans available to anyone today fix a 4.7525% borrowing rate for later, at no cost now. So an FRA that also costs nothing to enter must offer the same rate.' } },
      { p: 'This is **replication**, the tool from the last chapter: copy the contract out of simpler pieces, and the pieces set its price. The fixed rate plays the part of the forward price `F₀`. At the implied forward rate the FRA is worth zero to both sides on the day it is signed.' },
      { h3: 'What happens at any other rate' },
      { worked: { title: 'Worked example: a dealer quotes 5.10%', setup: 'The implied rate is 4.7525%, but a dealer will pay a fixed 5.10% on a `3 × 6` FRA. Assume you can borrow and lend at the market rates.',
        steps: [
          'Day 0: borrow $10,000,000 for 180 days at 4.40% and lend it for 90 days at 4.00%',
          'Day 0: go short the FRA (receive 5.10%, pay MRR) on $10,100,000, the amount you will have on day 90',
          'Day 90: collect $10,100,000 and lend it at MRR for 90 days. With the FRA you earn 5.10% in effect, whatever MRR is',
          'Day 180, you receive: `$10,100,000 × (1 + 0.051 × 0.25) = $10,228,775`',
          'Day 180, you repay: `$10,000,000 × 1.022 = $10,220,000`',
          'Profit: `$10,228,775 − $10,220,000 = **$8,775**`'
        ],
        answer: 'A certain profit with none of your own money. Traders would keep selling this FRA until the quoted rate came down to 4.7525%. If the quote were below 4.7525%, you would do every step the other way round.' } },
      { h3: 'After signing, the value moves' },
      { p: 'The replacement idea from the first half works here too. Halden’s fixed rate stays at 4.75%. If the forward rate for the same period goes up, a new FRA would cost more, so Halden’s old one has a positive value.' },
      { worked: { title: 'Worked example: the FRA’s value after 30 days', setup: 'On day 30 a new FRA for the same period (days 90 to 180) carries a fixed rate of 5.10%. The 150-day MRR, which reaches to day 180, is 4.60%.',
        steps: [
          'Advantage over a new contract: `5.10% − 4.75% = 0.35%`',
          'In money at day 180: `0.0035 × $20,000,000 × 0.25 = $17,500`',
          'Discount for the 150 days left: `1 + 0.046 × 150 ÷ 360 = 1.019167`',
          'Value to Halden, the long: `$17,500 ÷ 1.019167 = **$17,170.89**`'
        ],
        answer: 'It is the same formula as for the share: new price less old price, discounted for the time left. The dealer’s position is worth the same amount below zero.' } },
      { table: { caption: 'The same ideas, two kinds of forward', head: ['Idea', 'Forward on a share', 'FRA'], rows: [
        ['What is fixed', 'Forward price, 84.00', 'Fixed rate, 4.75%'],
        ['Fair level comes from', 'Spot price and one risk-free rate', 'Two spot rates, to the start and end of the period'],
        ['Value at signing', 'Zero', 'Zero'],
        ['Long gains if', 'Share price rises', 'Forward rates rise'],
        ['Pay-off to the long', 'Spot price − forward price', '(MRR − fixed rate) × notional × period, discounted one period']
      ] } },
      { trap: 'The implied forward rate is a no-arbitrage rate and not a forecast. MRR on day 90 may be far from it, and that does not mean the FRA was wrongly priced.' },
      { key: 'The fair fixed rate in an FRA is the implied forward rate, because anyone can build the same position by borrowing to the later date and lending to the earlier one.' }
    ] },

    { id: 'uses', h: 'What forward rates and FRAs are used for', q: 'Who uses these rates, and what do they gain?',
      link: 'You can find the rate, sign the contract, settle it and value it. The last step is to see why anyone does, which the exam asks about in words more than numbers.',
      los: [5], blocks: [
      { h3: 'A future borrower goes long' },
      { p: 'Halden’s case. The company fears higher rates, so it goes long (pays fixed). If rates rise, the gain on the FRA pays for the dearer loan. The FRA fixes only the reference rate. If Halden’s bank charges MRR plus 1.20%, its total rate is locked at `4.75% + 1.20% = 5.95%`, as long as the bank does not change the 1.20%.' },
      { h3: 'A future lender goes short' },
      { p: 'Fenmoor Pensions expects cash in three months and will then put it on deposit. It fears lower rates, so it goes short (receives fixed). If rates fall, the FRA gain tops up the poorer deposit rate. If they rise, it pays out on the FRA but earns more on the deposit, as in the sterling example.' },
      { h3: 'A bank closes a gap in its dates' },
      { p: 'Banks are the biggest users. A bank may lend for six months at a fixed rate while paying for the loan with three-month deposits. In three months the deposits must be renewed at a new rate, but the loan rate is stuck. This is a **repricing mismatch**: the two sides of the bank’s books change rate on different dates.' },
      { worked: { title: 'Worked example: Ostrand Bank’s six-month loan', setup: 'Ostrand lends $10,000,000 for 180 days at a fixed 5.20%. It funds it with 90-day deposits at 4.00%, to be renewed on day 90 at the MRR of that day. It goes long a `3 × 6` FRA at 4.7525% on $10,100,000.',
        steps: [
          'Interest earned on the loan: `$10,000,000 × 0.052 × 180 ÷ 360 = $260,000`',
          'Deposit interest, first 90 days: `$10,000,000 × 0.040 × 90 ÷ 360 = $100,000`',
          'On day 90 the bank renews $10,100,000. With the FRA the cost of the quarter is fixed at 1.1881%, or unrounded: `$10,100,000 × (1.022 ÷ 1.010 − 1) = $120,000`',
          'Total funding cost: `$100,000 + $120,000 = $220,000`',
          'Locked-in margin: `$260,000 − $220,000 = **$40,000**`'
        ],
        answer: 'The $220,000 is what 180-day money at 4.40% would have cost. The FRA has turned two three-month deposits into one six-month deposit.' } },
      { p: 'Without the FRA, suppose MRR is 6.50% on day 90. The second quarter costs `$10,100,000 × 0.065 × 90 ÷ 360 = $164,125`. Total funding is then $264,125, and the $40,000 margin becomes a loss of $4,125.' },
      { h3: 'An investor compares a view with the forward rate' },
      { p: 'A forward rate is also a break-even. An investor with two years to fill can buy a two-year bond at 3.60%, or buy one-year bonds twice. The second plan wins only if next year’s one-year rate turns out above `IFR_(1,1) = 4.2035%`. So the useful question is not "will rates rise?" but "will they rise by more than the forward rate already says?"' },
      { worked: { title: 'Worked example: a view of 4.60%', setup: 'An analyst expects the one-year rate to be 4.60% a year from now. Compare the two plans per 1.00 invested.',
        steps: [
          'Two-year bond: `1.036^2 = 1.073296`',
          'One year, then one year at 4.60%: `1.03 × 1.046 = 1.077380`',
          'Difference if the view is right: `1.077380 − 1.073296 = **0.004084**`'
        ],
        answer: 'Rolling over wins if the analyst is right. A one-year rate of 4.00% would also be a rise from 3.00%, yet rolling over would then lose, because 4.00% is below the 4.2035% break-even.' } },
      { h3: 'Pricing other contracts' },
      { list: [
        '**Floating-rate cash flows.** Forward rates stand in for future reference rates when a floating payment has to be valued today.',
        '**Interest rate swaps.** A swap fixes the rate for a whole row of periods, so it behaves much like a string of FRAs that share one fixed rate. The chapter on swaps builds on exactly this.',
        '**Taking a position.** Someone who thinks rates will end above the forward rate can go long an FRA without borrowing anything. That is speculation and not hedging.'
      ] },
      { h3: 'What an FRA does not remove' },
      { list: [
        '**Counterparty risk.** It is a private contract, so the gain is only as good as the other side.',
        '**Mismatch.** If the loan starts on another day, is another size or follows another reference rate, the hedge will not fit exactly.',
        '**Lost benefit.** If rates fall, the borrower with an FRA does not enjoy it.'
      ] },
      { trap: 'Watch the direction words. A company that **will borrow** goes long, which means it pays fixed. An investor who **will lend** or deposit goes short, which means it receives fixed. If in doubt, ask which move in rates would hurt, and choose the side that gains from it.' },
      { key: 'Borrowers and banks funded with short deposits go long FRAs to fix a cost, future lenders go short to fix an income, and everyone uses forward rates as break-evens and as inputs for pricing.' }
    ] }
  ],
  recap: [
    'The forward price is fixed at signing; the value of the contract changes daily and is equal and opposite for the long and the short.',
    'At the no-arbitrage forward price a contract is worth zero to both sides at signing.',
    'At expiration the contract is worth the spot price minus the forward price to the long, and the reverse to the short.',
    'During the life, the value to the long is the spot price now minus the forward price discounted over the time left.',
    'The same value comes from the gap between a new forward price and the old one, discounted over the time left.',
    'With the spot price unchanged, the long loses as time passes; higher interest rates help the long.',
    'The side with the positive value is the side exposed to the other’s default.',
    'Income still to come lowers price and value to the long; costs still to come raise them.',
    'In a currency forward, discount the base currency at its own rate and the payment at the price currency’s rate.',
    'Interest rates differ by maturity, so each date has its own spot rate and discount factor.',
    'An implied forward rate makes lending in two steps equal to lending in one, so today’s spot rates fix it.',
    'Rates for periods under a year use simple interest and a 360- or 365-day year.',
    'The long in an FRA pays fixed, receives MRR and gains when MRR ends above the fixed rate; settlement is discounted because it is paid at the start of the period.',
    'The fair fixed rate in an FRA is the implied forward rate, and FRAs let borrowers, lenders and banks lock a future rate.'
  ],
  formulas: [
    ['Forward price, no income or costs', 'F₀ = S₀ × (1 + r)^T'],
    ['Value to the long at expiration', 'V_T = S_T − F₀'],
    ['Value to the long during the life', 'V_t = S_t − F₀ ÷ (1 + r)^(T−t)'],
    ['Value from a new forward price', 'V_t = (F_t − F₀) ÷ (1 + r)^(T−t)'],
    ['Forward price with income and costs', 'F₀ = (S₀ − PV₀(I) + PV₀(C)) × (1 + r)^T'],
    ['Value with income and costs', 'V_t = (S_t − PV_t(I) + PV_t(C)) − F₀ ÷ (1 + r)^(T−t)'],
    ['Price with a steady income rate', 'F₀ = S₀ × e^((r − i) × T)'],
    ['Value with a steady income rate', 'V_t = S_t × e^(−i × (T − t)) − F₀ × e^(−r × (T − t))'],
    ['Currency forward price (quote f per d)', 'F₀ = S₀ × e^((r_f − r_d) × T)'],
    ['Currency forward value', 'V_t = S_t × e^(−r_d × (T − t)) − F₀ × e^(−r_f × (T − t))'],
    ['Discount factor', 'DF_t = 1 ÷ (1 + z_t)^t'],
    ['Implied forward rate, yearly compounding', '(1 + z_A)^A × (1 + IFR_(A,B−A))^(B−A) = (1 + z_B)^B'],
    ['Implied forward rate, simple interest', '(1 + MRR_A × Days_A ÷ 360) × (1 + IFR × Days_(B−A) ÷ 360) = 1 + MRR_B × Days_B ÷ 360'],
    ['FRA net payment', 'Net payment = (MRR − Fixed rate) × Notional × Period'],
    ['FRA cash settlement', 'Cash settlement = Net payment ÷ (1 + MRR × Period)']
  ],
  glossary: [
    ['Forward price', 'The price fixed at signing that will be paid at expiration for the underlying.'],
    ['Value of a forward', 'What an existing forward contract is worth to one side at a given date.'],
    ['Long and short', 'The long has agreed to buy the underlying; the short has agreed to sell it.'],
    ['Off-market forward', 'A forward signed at a price other than the no-arbitrage price, so one side pays the other up front.'],
    ['Cash settlement', 'Ending a contract by paying the difference in value and not delivering the underlying.'],
    ['Counterparty credit risk', 'The risk that the other side of a contract fails to pay what it owes.'],
    ['Convenience yield', 'The non-cash benefit of holding a physical commodity, treated like income when pricing a forward.'],
    ['Continuous compounding', 'Interest added at every instant, so that money grows by e raised to the power of rate times time.'],
    ['Base currency', 'The currency being priced in an exchange rate quote, one unit of it.'],
    ['Price currency', 'The currency in which an exchange rate quote states the price.'],
    ['Spot (zero) rate', 'The yearly rate today for a loan repaid in a single payment at one future date.'],
    ['Discount factor', 'The value today of 1 unit of money received at a future date.'],
    ['Term structure of interest rates', 'The full set of interest rates for different maturities at one moment.'],
    ['Bootstrapping', 'Working out spot rates from bond prices one maturity at a time, shortest first.'],
    ['Implied forward rate', 'The rate for a future period that is fixed by today’s spot rates through no arbitrage.'],
    ['Market reference rate (MRR)', 'A widely published short-term rate used to set floating payments.'],
    ['Day count', 'The rule for turning a number of days into a fraction of a year, such as actual days over 360.'],
    ['Forward rate agreement (FRA)', 'A contract that exchanges a fixed rate for the reference rate of a future period on a notional amount.'],
    ['Notional principal', 'The amount used to calculate payments in a derivative, which is not itself exchanged.'],
    ['Repricing mismatch', 'A gap that arises when a bank’s assets and its funding change interest rate on different dates.']
  ],
  checks: [
    ['80*1.05', '84.00'], ['80-82/1.05', '1.9048'], ['82/1.05', '78.0952'],
    ['1.05**0.75', '1.037270'], ['84/1.05**0.75', '80.9818'], ['86-84/1.05**0.75', '5.0182'], ['(86-84/1.05**0.75)*50000', '250,911'],
    ['86*1.05**0.75', '89.2053'], ['86*1.05**0.75-84', '5.2053'], ['(86*1.05**0.75-84)/1.05**0.75', '5.0182'],
    ['Math.sqrt(1.05)', '1.024695'], ['84/Math.sqrt(1.05)', '81.9756'], ['78-84/Math.sqrt(1.05)', '−3.9756'],
    ['1.05**0.25', '1.012272'], ['84/1.05**0.25', '82.9816'], ['82.5-84/1.05**0.25', '−0.4816'],
    ['80-84/1.05**0.75', '−0.9818'], ['80-84/1.05**0.5', '−1.9756'], ['80-84/1.05**0.25', '−2.9816'],
    ['84/1.07**0.5', '81.2059'], ['78-84/1.07**0.5', '−3.2059'], ['84/1.05**0.5-84/1.07**0.5', '0.7697'],
    ['1.2/1.05**0.25', '1.1855'], ['1.2/1.05**0.75', '1.1569'], ['1.2/1.05**0.25+1.2/1.05**0.75', '2.3423'], ['80-1.2/1.05**0.25-1.2/1.05**0.75', '77.6577'],
    ['84-1.2*1.05**0.75-1.2*1.05**0.25', '81.5405'], ['83-1.2/1.05**0.25', '81.8145'], ['(84-1.2*1.05**0.75-1.2*1.05**0.25)/1.05**0.5', '79.5754'],
    ['83-1.2/1.05**0.25-(84-1.2*1.05**0.75-1.2*1.05**0.25)/1.05**0.5', '2.2391'], ['83-(84-1.2*1.05**0.75-1.2*1.05**0.25)/1.05**0.5', '3.4246'],
    ['40/1.05', '38.0952'], ['2000*1.05+40', '2,140.00'], ['40/1.05**0.5', '39.0360'], ['2140/1.05**0.5', '2,088.4262'], ['2110-2100/1.05**0.5', '60.6098'],
    ['4000*Math.exp(0.03)', '4,121.82'], ['4150*Math.exp(-0.01)', '4,108.71'], ['4000*Math.exp(0.03-0.025)', '4,020.05'], ['4150*Math.exp(-0.01)-4000*Math.exp(0.005)', '88.66'],
    ['Math.exp(0.015)', '1.015113'], ['1.1*Math.exp(0.015)', '1.1166'], ['Math.exp(-0.01875)', '0.981425'], ['1.14*Math.exp(-0.01875)', '1.118824'],
    ['Math.exp(-0.03)', '0.970446'], ['1.1166*Math.exp(-0.03)', '1.083599'], ['1.14*Math.exp(-0.01875)-1.1166*Math.exp(-0.03)', '0.035225'],
    ['2e6*(1.14*Math.exp(-0.01875)-1.1166*Math.exp(-0.03))', '70,449'], ['1.14*Math.exp(0.01125)', '1.152897'], ['1.14*Math.exp(0.01125)-1.1166', '0.036297'],
    ['(1.14*Math.exp(0.01125)-1.1166)*Math.exp(-0.03)', '0.035225'], ['1.14-1.1166*Math.exp(-0.01125)', '0.035891'],
    ['1/1.03', '0.970874'], ['1/1.036**2', '0.931709'], ['1/1.04**3', '0.888996'], ['1.036**2', '1.073296'], ['1.04**3', '1.124864'],
    ['100/1.03', '97.0874'], ['4/1.03+104/1.036**2', '100.7813'], ['4/1.03+4/1.036**2+104/1.04**3', '100.0660'], ['4/1.03', '3.8835'], ['104/1.036**2', '96.8978'],
    ['4/1.03+4/1.036**2', '7.6103'], ['100.0660-7.6103', '92.4557'], ['104/92.4557', '1.124863'], ['Math.cbrt(104/92.4557)', '1.0400'], ['104/(100.7813-4/1.03)', '1.073296'], ['Math.sqrt(104/96.8978)', '1.0360'],
    ['1.036**2/1.03', '1.042035'], ['(1.036**2/1.03-1)*100', '4.2035'], ['(1.04**3/1.036**2-1)*100', '4.8046'], ['1.04**3/1.03', '1.092101'], ['(Math.sqrt(1.04**3/1.03)-1)*100', '4.5036'], ['2*3.6-3', '4.20'],
    ['0.04*90/365', '0.009863'], ['1.022/1.01', '1.011881'], ['(1.022/1.01-1)*400', '4.7525'], ['1+0.044*182/360', '1.022244'], ['(1+0.044*182/360)/1.01', '1.012123'], ['((1+0.044*182/360)/1.01-1)*36000/92', '4.7439'], ['(1.022/1.01-1)*100', '1.1881'],
    ['(0.054-0.0475)*2e7*90/360', '32,500'], ['(0.054-0.0475)*5e6/(1+0.054/4)', '32,067.09'], ['2e7-32500/1.0135', '19,967,932.91'], ['(2e7-32500/1.0135)*1.0135', '20,237,500'], ['2e7*0.0475/4', '237,500'],
    ['(0.0475-0.041)*5e6/(1+0.041/4)', '32,170.25'], ['92/365', '0.252055'], ['15e6*(0.0525-0.0481)*92/365', '16,635.62'], ['1+0.0525*92/365', '1.013233'], ['15e6*(0.0525-0.0481)*92/365/(1+0.0525*92/365)', '16,418.35'],
    ['1e7*1.01', '10,100,000'], ['1e7*1.022', '10,220,000'], ['(1022/1010-1)*400', '4.7525'], ['10.1e6*(1+0.051/4)', '10,228,775'], ['10.1e6*(0.051-(1.022/1.01-1)*4)/4', '8,775'],
    ['0.0035*2e7/4', '17,500'], ['1+0.046*150/360', '1.019167'], ['0.0035*2e7/4/(1+0.046*150/360)', '17,170.89'],
    ['4.75+1.2', '5.95'], ['1e7*0.052/2', '260,000'], ['10.1e6*(1.022/1.01-1)', '120,000'], ['1e7*0.044/2', '220,000'], ['10.1e6*0.065/4', '164,125'], ['164125+100000', '264,125'], ['264125-260000', '4,125'],
    ['1.03*1.046', '1.077380'], ['1.03*1.046-1.036**2', '0.004084']
  ]
});
