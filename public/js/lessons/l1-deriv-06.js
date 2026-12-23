/* Level I Derivatives, Learning Module 6: Pricing and Valuation of Futures Contracts.
   Original teaching text written for this site. */
LESSON('r1-deriv-06', {
  minutes: 70,
  why: 'A forward and a futures contract can promise exactly the same thing: buy this asset, on this date, at this price. Yet one pays you once at the end and the other pays you a little every day. This chapter shows what that one difference changes and what it leaves alone. You learn why the two start at the same price, why a futures contract keeps returning to a value of zero, how interest rate futures are quoted and used, and when forward and futures prices drift apart. Swaps, the next chapter, build on the same ideas.',
  before: ['r1-deriv-02', 'r1-deriv-04', 'r1-deriv-05'],
  outcomes: [
    'Compare the price and the value of forward contracts with those of futures contracts: at the start, during the life of the contract and at expiration, including interest rate futures',
    'Explain why forward prices and futures prices can differ, and what makes the difference larger or smaller'
  ],
  parts: [
    { from: 'price-or-value', h: 'The same starting point', why: 'Before looking for differences, see what a forward and a futures contract have in common: how the price is set.' },
    { from: 'daily-reset', h: 'What daily settlement changes', why: 'The contracts start alike, so the first difference to study is what happens on the days that follow.' },
    { from: 'ir-quote', h: 'Interest rate futures', why: 'Futures on interest rates use the same daily settlement but have a quotation style of their own, and they are the case where the last part matters most.' },
    { from: 'timing', h: 'Why the two prices can differ', why: 'Now that you know when each contract pays, you can see when that timing is worth money, and so when the two prices part.' }
  ],
  sections: [
    { id: 'price-or-value', h: 'Price and value are two different things', q: 'What is the difference between the price in a contract and what the contract is worth?',
      link: 'This whole chapter compares prices and values, and everyday speech treats those words as the same. So we start by pulling them apart.',
      los: [0], blocks: [
      { h3: 'A deal you signed last month' },
      { p: 'Suppose you agree today to buy a neighbour’s car in three months for $8,000. Nobody pays anything now. A month later, similar cars are selling for $9,000. The number written in your agreement is still $8,000. But the agreement itself has become worth something, because it lets you buy for less than others must pay.' },
      { p: 'Those are two separate numbers. The $8,000 is the **price** in the contract. What the agreement is worth to you, somewhere near $1,000, is its **value**. The first is a term of the deal. The second is a gain or a loss.' },
      { h3: 'The same idea in contract language' },
      { def: ['Forward price, `F₀(T)`', 'The price, agreed today, at which the underlying asset will change hands at time T. It is written into the contract and stays fixed until T.'] },
      { def: ['Value of a contract, `V_t(T)`', 'What the contract is worth at time t to one of its two sides: the amount someone would fairly pay, or need to be paid, to take that side over.'] },
      { p: 'Some more words you will need. The **underlying** is the asset the contract is about. The **spot price**, `S_t`, is the price for buying it right now. The **long** is the side that has agreed to buy, and the **short** is the side that has agreed to sell. What one side gains, the other loses.' },
      { h3: 'Forward or futures: a one-paragraph recap' },
      { p: 'A **forward contract** is a private agreement between two parties, traded over the counter. A **futures contract** makes the same kind of promise in a standard form on an exchange. A **clearinghouse** stands between buyer and seller, and gains and losses are paid in cash every day through a margin account. Chapter 2 of this subject introduced both contracts; here we ask what those features do to price and value.' },
      { h3: 'Both contracts start with a value of zero' },
      { p: 'On the first day neither side pays the other for a forward, and neither side pays for a futures contract. That is only fair if neither side starts with an advantage. So the price in the contract is chosen to make the value zero: `V₀(T) = 0`. This holds for a forward and for a futures contract.' },
      { trap: 'A zero value at the start does not mean a zero price. The price might be $2,400 an ounce while the contract is worth nothing. Nor is the initial margin on a futures contract its price or its value: margin is a good-faith deposit that still belongs to you.' },
      { key: 'The price is the number agreed for the later exchange; the value is what holding the agreement is worth, and at the start that value is zero for forwards and futures alike.' }
    ] },

    { id: 'same-start', h: 'How the starting price is set, and why it is the same', q: 'If both contracts promise the same asset on the same date, should they start at the same price?',
      link: 'The starting price is the one that makes the contract worth zero. The next step is to find that number, first for a forward and then for a futures contract.',
      los: [0], blocks: [
      { h3: 'Two ways to own gold in three months' },
      { p: 'You want an ounce of gold in three months. You can agree a price today and pay then. Or you can buy the gold today and keep it, which ties up your money and costs you the interest it would have earned. With no other costs or benefits, the two routes end in the same place, so they must cost the same in the end. The fair price for later is today’s price plus the interest.' },
      { formula: 'f₀(T) = F₀(T) = S₀ × (1 + r)^T', name: 'Starting price of a futures or forward contract', vars: [['f₀(T)', 'futures price today for delivery at time T'], ['F₀(T)', 'forward price today for delivery at time T'], ['S₀', 'spot price today'], ['r', 'risk-free rate per year, as a decimal'], ['T', 'time to delivery in years']], where: 'This is for an asset with no income and no storage cost. Small f is the usual symbol for a futures price and capital F for a forward price.' },
      { worked: { title: 'Worked example: three-month gold', setup: 'Marrow Metals, an invented dealer, sees gold at $2,400.00 an ounce. The risk-free rate is 4% a year and stays there. Gold is treated as having no storage cost. Find the three-month forward price and futures price.',
        steps: [
          'Three months is a quarter of a year, so `T = 0.25`',
          'Growth over the period: `1.04^0.25 = 1.009853`',
          'Price: `2,400 × 1.009853 = **2,423.65**`',
          'On a calculator: enter 1.04, press the power key, enter 0.25, press equals, then multiply by 2,400'
        ],
        answer: 'Both contracts start at $2,423.65 an ounce. The extra $23.65 is three months of interest on $2,400, not a forecast that gold will rise.' } },
      { h3: 'What if the two prices were not equal?' },
      { p: 'Suppose a bank offers a three-month forward at $2,430.00 while the futures price is $2,423.65. You sell gold forward at $2,430.00 and buy it with futures at $2,423.65. You have agreed to buy and to sell the same gold on the same date, and you keep the gap of $6.35 an ounce. On a 100-ounce contract that is $635 with no money put in. Everyone would do it, and that trading would push the two prices together.' },
      { p: 'One detail makes this a near-perfect match rather than a perfect one: the futures side pays its gains and losses daily. When the interest rate is known and constant, that does not matter, and the last part of the chapter shows why. So the statement to learn has a condition in it: **with constant interest rates, forward and futures prices for the same underlying and date are the same.**' },
      { h3: 'When the asset pays income or costs money to keep' },
      { p: 'The rule for costs and benefits, taught in the two chapters before this one, carries over unchanged. Income you miss by waiting makes the later price lower. Storage and similar costs you avoid by waiting make it higher.' },
      { formula: 'f₀(T) = (S₀ − PV₀(I) + PV₀(C)) × (1 + r)^T', name: 'Starting futures price with income and costs', vars: [['PV₀(I)', 'value today of the income the asset pays before T'], ['PV₀(C)', 'value today of the costs of holding it until T']], where: 'The forward price uses exactly the same formula.' },
      { worked: { title: 'Worked example: futures on a share that pays a dividend', setup: 'A share of Pellworth Rail costs $60.00. It pays a dividend of $0.90 in three months. The risk-free rate is 4%. Find the six-month futures price.',
        steps: [
          'Value today of the dividend: `0.90 ÷ 1.04^0.25 = 0.8912`',
          'Spot price less that income: `60.00 − 0.8912 = 59.1088`',
          'Grow it for half a year: `59.1088 × 1.04^0.5 = **60.28**`'
        ],
        answer: 'The futures price starts at $60.28. Without the dividend it would have been $61.19, because the futures buyer does not receive the dividend and pays less to make up for it.' } },
      { tip: 'If a question gives you an underlying, a rate and a date, and asks for a futures price at the start, use the forward pricing formula. There is no separate futures formula to remember.' },
      { key: 'At the start, and with constant interest rates, a futures price equals the forward price: the spot price, less the present value of income, plus the present value of costs, grown at the risk-free rate.' }
    ] },

    { id: 'daily-reset', h: 'Daily settlement: the futures contract starts again every day', q: 'What happens to a futures contract at the end of each trading day?',
      link: 'The two contracts begin with the same price and the same value of zero. From the first evening onwards, they are treated differently.',
      los: [0], blocks: [
      { h3: 'Two ways to run a tab' },
      { eg: 'Two friends play cards every night for a month. One pair writes the score on paper and settles everything on the last night. Another pair pays what is owed each night, wipes the slate clean and starts the next night from zero. If the cards fall the same way, both pairs end with the same totals. But the money moves on very different days. The first pair is a forward. The second is a futures contract.' },
      { p: 'At the end of each trading day the exchange sets a **settlement price**, an official closing price based on trading near the end of the day. Every open contract is compared with the settlement price of the day before. If the price rose, the shorts’ accounts pay the longs’ accounts. If it fell, the longs pay the shorts. This is called **marking to market** or **daily settlement**.' },
      { formula: 'Daily gain of the long = (f_t − f_(t−1)) × Contract size', name: 'Daily settlement of a futures contract', vars: [['f_t', 'today’s settlement price'], ['f_(t−1)', 'yesterday’s settlement price, or the trade price on the first day'], ['Contract size', 'number of units of the underlying in one contract']], where: 'The short’s gain is the same amount with the opposite sign.' },
      { h3: 'Why the value goes back to zero' },
      { p: 'Once the day’s gain has been paid in cash, it no longer sits inside the contract. What is left is a promise to buy at today’s settlement price, which is just what a brand new buyer would agree to. A brand new contract is worth zero. So after each settlement the futures contract is worth zero again.' },
      { p: 'It helps to say it another way. Each evening your old futures contract is closed at the settlement price, you are paid or charged, and you are handed a new contract at the new price. The price in your contract has changed, and that is what lets its value return to zero.' },
      { worked: { title: 'Worked example: value during the day and after settlement', setup: 'Yesterday’s settlement price for a 100-ounce gold contract was $2,416.00. At midday today it trades at $2,419.50. You are long one contract.',
        steps: [
          'Change since the last settlement: `2,419.50 − 2,416.00 = 3.50` an ounce',
          'Value at midday: `3.50 × 100 = **$350**`',
          'Suppose the day then settles at $2,404.00. Cash for the day: `(2,404.00 − 2,416.00) × 100 = −$1,200`',
          'Value just after that $1,200 is taken from your margin account: `**$0**`'
        ],
        answer: 'A futures contract has a value only for the hours since the last settlement. Settlement turns that value into cash and sets the contract back to zero.' } },
      { h3: 'The margin account in brief' },
      { p: 'The daily amounts move in and out of a **margin account**. You put in the **initial margin** when you open the position. If the balance falls below the **maintenance margin**, you get a margin call and must add **variation margin** that brings the balance back up to the initial level, not just to the maintenance level.' },
      { trap: 'Two statements look alike and only one is true. "The futures price is reset to its original level every day" is false: the price moves with the market. "The value of the futures contract is reset to zero every day" is true.' },
      { key: 'Daily settlement pays each day’s gain or loss in cash, moves the contract to the new price and so brings its value back to zero.' }
    ] },

    { id: 'five-days', h: 'Five days with both contracts', q: 'Over a real run of days, how do the cash flows of the two contracts compare?',
      link: 'You have the rule for one evening. Following one forward and one futures contract through a whole week shows what the rule adds up to.',
      los: [0], blocks: [
      { h3: 'The set-up' },
      { p: 'Two traders at Marrow Metals each go long 100 ounces of gold with five trading days left. Ines uses a forward. Tomas uses one futures contract. Both agree a price of $2,410.00. Tomas pays in an initial margin of $9,000, with a maintenance margin of $8,000. On day 5 both contracts expire and the settlement price is simply the spot price of gold.' },
      { h3: 'Day by day' },
      { table: { caption: 'One futures contract and one forward on 100 ounces, both agreed at $2,410.00', head: ['Day', 'Settlement price', 'Futures cash flow', 'Futures total so far', 'Forward cash flow', 'Forward value'], rows: [
        ['Start', '2,410.00', '0', '0', '0', '0'],
        ['1', '2,416.00', '+600', '+600', '0', '+600'],
        ['2', '2,404.00', '−1,200', '−600', '0', '−600'],
        ['3', '2,398.00', '−600', '−1,200', '0', '−1,200'],
        ['4', '2,412.00', '+1,400', '+200', '0', '+200'],
        ['5', '2,425.00', '+1,300', '+1,500', '+1,500', '+1,500']
      ] } },
      { p: 'Each futures cash flow is the change from the row above times 100. On day 2, for example, `(2,404 − 2,416) × 100 = −1,200`. Strictly, the forward’s value before day 5 should be discounted for the few days still to run. At 4% a year that changes each figure by less than $1, so the table leaves it out.' },
      { h3: 'What the table shows' },
      { list: [
        '**Same total.** Tomas’s five payments add up to `600 − 1,200 − 600 + 1,400 + 1,300 = 1,500`. Ines receives `(2,425 − 2,410) × 100 = 1,500` in one payment.',
        '**Different days.** Tomas has money moving every day. Ines has none until the end.',
        '**Value is kept or paid out.** Ines’s contract stores up its gain or loss as value. Tomas’s contract hands it over each evening, so its value after settlement is always 0.',
        '**Credit exposure differs.** On day 4 the other side of Ines’s forward owes her $200 of value and might fail to pay. Tomas is owed nothing overnight beyond one day’s move, and the clearinghouse stands behind that.'
      ] },
      { fig: { type: 'line', title: 'The forward stores its gain or loss; the futures contract is back at zero each evening', x: 'Trading day', y: 'Contract value after settlement ($)', series: [{ name: 'Forward', pts: [[0, 0], [1, 600], [2, -600], [3, -1200], [4, 200], [5, 1500]] }, { name: 'Futures', dash: true, pts: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0]] }], note: 'At day 5 the forward’s value of 1,500 is paid out as well.' } },
      { p: 'The totals match for a simple reason. Add up the daily changes and every price in the middle cancels. The first change adds the day 1 price, the second takes it away again, and so on. Only the first and the last price survive.' },
      { formula: '(f₁ − f₀) + (f₂ − f₁) + ... + (S_T − f_(T−1)) = S_T − f₀', name: 'Daily futures gains add up to the forward’s payoff', vars: [['S_T', 'spot price at expiration, which is also the last settlement price'], ['f₀', 'futures price when the position was opened']], where: 'Per unit of the underlying, and before any interest earned or paid on the daily amounts.' },
      { h3: 'What Tomas had to find in the meantime' },
      { worked: { title: 'Worked example: the margin account over the same five days', setup: 'Start with $9,000. The maintenance margin is $8,000.',
        steps: [
          'Day 1: `9,000 + 600 = 9,600`',
          'Day 2: `9,600 − 1,200 = 8,400`, still above 8,000, so no call',
          'Day 3: `8,400 − 600 = 7,800`, below 8,000, so there is a margin call',
          'Top up to the initial margin: `9,000 − 7,800 = **$1,200**` to pay in',
          'Day 4: `9,000 + 1,400 = 10,400`',
          'Day 5: `10,400 + 1,300 = 11,700`',
          'Check the gain: `11,700 − 9,000 − 1,200 = 1,500`'
        ],
        answer: 'The profit is $1,500, the same as the forward. But Tomas had to find $1,200 of cash on day 3, when he was losing. Ines was losing just as much and paid nothing that day.' } },
      { trap: 'The amount of a margin call is the gap up to the initial margin, here $1,200. The gap up to the maintenance margin, $200, is the wrong answer waiting for you.' },
      { key: 'Over its whole life a futures contract pays the same total as a matching forward, `S_T − f₀` per unit, but it pays in daily pieces instead of once at the end.' }
    ] },

    { id: 'value-midlife', h: 'Value during the life of the contract and at expiration', q: 'Halfway through, how much is each contract worth?',
      link: 'In the five-day table the forward built up value while the futures contract did not. With months still to run, discounting matters too, so we now put that comparison into exact form.',
      los: [0], blocks: [
      { h3: 'What a forward is worth before the end' },
      { p: 'A long forward lets you receive an asset worth `S_t` today, in return for paying the fixed `F₀(T)` later. A payment later costs less in today’s money, so discount it. The value is what you get less what you owe, both in today’s money.' },
      { formula: 'V_t(T) = S_t − F₀(T) ÷ (1 + r)^(T−t)', name: 'Value of a long forward during its life', vars: [['V_t(T)', 'value to the long at time t'], ['S_t', 'spot price at time t'], ['F₀(T)', 'forward price fixed at the start'], ['T−t', 'years left until the contract ends']], where: 'For an asset with no income or costs. The short’s value is the same with the opposite sign.' },
      { worked: { title: 'Worked example: the three-month gold contracts after two months', setup: 'Go back to the contracts that both started at $2,423.65. Two months later gold is at $2,450.00 and the rate is still 4%. One month, `1 ÷ 12` of a year, is left. Compare the two contracts per ounce.',
        steps: [
          'Discount factor pieces: `1.04^(1/12) = 1.003274`',
          'Forward: what is owed, in today’s money: `2,423.65 ÷ 1.003274 = 2,415.74`',
          'Forward value: `2,450.00 − 2,415.74 = **34.26**`',
          'Futures price now: `2,450.00 × 1.003274 = 2,458.02`',
          'Futures cash already received: `2,458.02 − 2,423.65 = **34.37**`',
          'Futures value just after today’s settlement: `**0**`'
        ],
        answer: 'The forward is worth $34.26 an ounce and has paid nothing yet. The futures contract is worth zero, but $34.37 an ounce has already gone into the margin account.' } },
      { h3: 'Why 34.26 and 34.37 are not the same' },
      { p: 'The forward’s gain of $34.37 is certain only as a payment due in one month. In today’s money it is `34.37 ÷ 1.003274 = 34.26`. The futures trader has the $34.37 already. That small gap is one month of interest on the gain, and it is the seed of the last part of this chapter: money paid earlier can earn interest, or must be financed, for longer.' },
      { h3: 'At expiration' },
      { p: 'On the last day there is no time left, so there is no interest to add. The futures price must equal the spot price: `f_T(T) = S_T`. This meeting of the two prices is called **convergence**. If the futures price were still above spot, you would buy the asset, sell a futures contract and deliver at once for a sure profit.' },
      { p: 'A long forward is then worth `S_T − F₀(T)`, which is paid. A long futures position pays only the last day’s change, because the rest has been paid along the way.' },
      { h3: 'Price and value at each date' },
      { table: { caption: 'Comparing the price and value of the two contracts (long side)', head: ['When', 'Forward price', 'Forward value', 'Futures price', 'Futures value'], rows: [
        ['Start', '`F₀(T)`, set by cost of carry', '0', '`f₀(T)`, the same if rates are constant', '0'],
        ['During the life', 'Fixed in the contract', 'Moves above or below 0', 'Moves every day', 'Back to 0 after each settlement'],
        ['Expiration', 'Fixed in the contract', '`S_T − F₀(T)`', 'Equals `S_T`', 'Last day’s change, then 0']
      ] } },
      { trap: 'Watch which word the question uses. For a forward the price stays fixed and the value moves. For a futures contract the price moves and the value keeps returning to zero. Swapping those two is the classic wrong answer.' },
      { tip: 'For a new forward signed today, the forward price would also be different from the old one. "The forward price is fixed" is about a contract you already hold.' },
      { key: 'A forward keeps its price and gathers value until the end; a futures contract keeps changing its price and gives its value away in cash each day.' }
    ] },

    { id: 'ir-quote', h: 'Interest rate futures are quoted as 100 minus the rate', q: 'How can you trade an interest rate as if it had a price?',
      link: 'So far the underlying was gold or a share, which has a price of its own. An interest rate does not, so the market needed a way to turn a rate into a price.',
      los: [0], blocks: [
      { h3: 'What is being bought and sold' },
      { p: 'The previous chapter covered the **forward rate agreement**, or FRA: a private contract that fixes today the interest rate on a loan or deposit that starts later. **Short-term interest rate futures** do the same job on an exchange. The underlying is a **market reference rate** (MRR), a published short-term rate such as an overnight or three-month rate, for a set period starting on a set date.' },
      { p: 'Rates and prices of loans move in opposite directions. When rates rise, an existing promise of fixed interest is worth less. Traders are used to being long when they want a price to rise. So the quote takes the rate away from 100, which makes it behave like the price of a bond.' },
      { formula: 'f_(A,B−A) = 100 − (100 × MRR_(A,B−A))', name: 'Quoted price of an interest rate futures contract', vars: [['f_(A,B−A)', 'quoted futures price for a period that starts at A and lasts B−A'], ['MRR_(A,B−A)', 'the forward market reference rate for that period, as a decimal']], where: 'Turned round: implied rate in % = `100 − f_(A,B−A)`.' },
      { worked: { title: 'Worked example: from rate to quote and back', setup: 'A contract covers a three-month MRR period that starts in six months.',
        steps: [
          'The forward rate for that period is 3.75%, so the quote is `100 − 3.75 = **96.25**`',
          'Later the quote falls to 95.90. The implied rate is `100 − 95.90 = **4.10%**`',
          'The price fell by 0.35 and the rate rose by 0.35%, which is 35 basis points'
        ],
        answer: 'The quote and the rate are mirror images: up in one is the same distance down in the other. A basis point is one hundredth of one per cent, 0.01%.' } },
      { h3: 'Where a fair quote comes from' },
      { p: 'The rate in the quote is a forward rate, found from today’s shorter and longer rates just as for an FRA. You learned the method in the last chapter. Here it is once, to connect it to the quote.' },
      { worked: { title: 'Worked example: the quote implied by today’s rates', setup: 'The six-month rate is 3.15% a year and the nine-month rate is 3.37% a year. Both are simple rates: interest for part of a year is just the rate times that part. Find the quote for the three months in between.',
        steps: [
          'Grow 1 for nine months: `1 + 0.0337 × 0.75 = 1.025275`',
          'Grow 1 for six months: `1 + 0.0315 × 0.5 = 1.015750`',
          'Growth in the last three months: `1.025275 ÷ 1.015750 = 1.009377`',
          'As a yearly rate, times 4: `0.009377 × 4 = 3.75%`',
          'Quote: `100 − 3.75 = **96.25**`'
        ],
        answer: 'Six months followed by three months must grow as fast as nine months in one go. The rate that makes it so is 3.75%, which is a quote of 96.25.' } },
      { h3: 'Long means you want rates to fall' },
      { p: 'If you are **long** the contract, you gain when the quote rises, which is when the rate falls. That is the position of someone who has locked in a rate to receive, a lender. If you are **short**, you gain when the rate rises. That is the position of someone who has locked in a rate to pay, a borrower.' },
      { trap: 'With an FRA, the "buyer" or long is normally the side that pays the fixed rate and gains when rates rise. With interest rate futures, the long gains when rates fall. The word "long" points in opposite directions because the futures contract is quoted as 100 minus the rate.' },
      { key: 'An interest rate futures quote is 100 minus the implied forward rate in per cent, so a long gains when rates fall and a short gains when rates rise.' }
    ] },

    { id: 'ir-bpv', h: 'The money value of one basis point', q: 'If the rate moves by a hundredth of a per cent, how much cash changes hands?',
      link: 'You can now read a quote such as 96.25. But a quote is not money yet, and daily settlement needs an amount in cash.',
      los: [0], blocks: [
      { h3: 'Start from the interest on a loan' },
      { p: 'Think of borrowing $1,000,000 for three months. If the rate is 0.01% higher, how much more interest do you pay? A full year would cost $100 more. Three months is a quarter of that, $25. This is what one basis point is worth on that loan, and the futures contract is designed to pay exactly this much for each basis point.' },
      { formula: 'BPV = Notional × 0.0001 × Period', name: 'Basis point value of an interest rate futures contract', vars: [['BPV', 'cash gained or lost for a one basis point change'], ['Notional', 'the size of the loan the contract refers to; it is never paid over'], ['Period', 'length of the interest period as a fraction of a year']], where: '0.0001 is one basis point written as a decimal.' },
      { worked: { title: 'Worked example: contract basis point value', setup: 'One contract has a notional of $1,000,000 and a three-month reference period.',
        steps: [
          'Three months is a quarter of a year: `Period = 0.25`',
          '`BPV = 1,000,000 × 0.0001 × 0.25 = **$25**`',
          'A full 1.00 move in the quote is 100 basis points: `100 × 25 = $2,500`'
        ],
        answer: 'Each basis point is worth $25 per contract, whatever the level of the rate.' } },
      { h3: 'Daily settlement with basis points' },
      { p: 'Settlement works just as it did for gold. Find the change in the quote, count it in basis points (0.01 of quote is one basis point) and multiply by the BPV.' },
      { table: { caption: 'One long contract bought at 96.25, with a BPV of $25', head: ['Day', 'Quote', 'Implied rate', 'Change (bp)', 'Cash to the long'], rows: [
        ['Start', '96.25', '3.75%', '0', '0'],
        ['1', '96.31', '3.69%', '+6', '+$150'],
        ['2', '96.20', '3.80%', '−11', '−$275'],
        ['3', '96.28', '3.72%', '+8', '+$200'],
        ['Total', '', '', '+3', '+$75']
      ] } },
      { p: 'The quote ended 3 basis points higher than it began, and `3 × 25 = 75`. The daily payments add up to the change from start to finish, as before.' },
      { trap: 'A quote of 96.25 is not 96.25% of the notional. If it were, a rise of 1.00 would be worth $10,000 on $1,000,000. It is worth $2,500, because the interest is for a quarter of a year. Always go through the BPV.' },
      { tip: 'The BPV does not depend on the rate, so the gain or loss on the contract is a straight line: 50 basis points up costs a long exactly what 50 basis points down would have earned. Remember this straight line. It is what an FRA does not have, and it comes back in the section on convexity.' },
      { key: 'Cash settlement on an interest rate futures contract is the change in basis points times the BPV, and the BPV is notional times 0.0001 times the period as a fraction of a year.' }
    ] },

    { id: 'ir-lock', h: 'Locking in a borrowing or a lending rate', q: 'How does a company use these contracts to know its interest cost in advance?',
      link: 'You can read the quote and turn a move into cash. Put the two together and you can cancel out a change in the interest rate on a real loan.',
      los: [0], blocks: [
      { h3: 'A borrower who fears higher rates' },
      { p: 'Thornbury Foods, an invented company, will borrow $20,000,000 for three months, starting in six months, at whatever the market reference rate is then. If rates rise, it pays more. It wants something that gains when rates rise. That is a **short** position in interest rate futures.' },
      { p: 'To match the loan it needs the same basis point value as the loan. The loan’s BPV is `20,000,000 × 0.0001 × 0.25 = $500`. Each contract has a BPV of $25, so it sells `500 ÷ 25 = 20` contracts, at the quote of 96.25.' },
      { worked: { title: 'Worked example: Thornbury’s cost if rates rise, and if they fall', setup: 'Thornbury sold 20 contracts at 96.25, an implied rate of 3.75%. Look at two outcomes for MRR when the loan starts: 4.40% and 3.10%.',
        steps: [
          'Rate at 4.40%: the contract settles at `100 − 4.40 = 95.60`, a fall of 65 basis points',
          'Futures gain for the short: `65 × 25 × 20 = $32,500`',
          'Interest on the loan: `20,000,000 × 0.0440 × 0.25 = $220,000`',
          'Net cost: `220,000 − 32,500 = **$187,500**`',
          'Rate at 3.10%: the contract settles at 96.90, a rise of 65 basis points, so the short loses $32,500',
          'Interest on the loan: `20,000,000 × 0.0310 × 0.25 = $155,000`',
          'Net cost: `155,000 + 32,500 = **$187,500**`'
        ],
        answer: 'Either way the net cost is $187,500, which is `20,000,000 × 0.0375 × 0.25`. Thornbury has locked in 3.75%, the rate implied by the quote on the day it sold.' } },
      { h3: 'A lender who fears lower rates' },
      { p: 'Kelmore Insurance has the opposite worry. It will receive $20,000,000 in six months and place it on deposit for three months. It loses if rates fall, so it wants something that gains when rates fall: a **long** position. It buys 20 contracts at 96.25.' },
      { p: 'If MRR is 3.10%, the deposit earns $155,000 and the futures gain $32,500. If MRR is 4.40%, the deposit earns $220,000 and the futures lose $32,500. Both come to $187,500. Kelmore has locked in a lending rate of 3.75%.' },
      { table: { caption: 'Who does what', head: ['', 'Future borrower', 'Future lender'], rows: [
        ['Fear', 'Rates rise', 'Rates fall'],
        ['Interest rate futures', 'Sell (short)', 'Buy (long)'],
        ['Matching FRA', 'Pay fixed, receive MRR', 'Receive fixed, pay MRR'],
        ['Result', 'Cost locked in', 'Income locked in']
      ] } },
      { eg: 'A quick way to choose the side: write "price" next to the future deposit. A lender is buying a deposit later, and buyers go long. A borrower is selling a promise to repay later, and sellers go short.' },
      { h3: 'What is not quite perfect' },
      { p: 'Three small things stand between this and an exact lock. The futures cash arrives day by day during the six months, while the interest on the loan is paid at its end. The loan’s dates and reference rate may not match the standard contract. And any extra percentage the bank charges on top of MRR is not covered: the hedge fixes the MRR part only.' },
      { trap: 'A question may describe a company that will borrow and offer "buy interest rate futures" as an answer, because buying feels like protection. Check the direction: buying gains when rates fall, which is no help to a borrower.' },
      { key: 'A future borrower sells interest rate futures and a future lender buys them; the rate locked in is 100 minus the quote at which the trade was made.' }
    ] },

    { id: 'timing', h: 'When daily cash is worth more than cash at the end', q: 'Why would anyone pay more, or less, for a contract that settles daily?',
      link: 'Every example so far treated the order of the payments as harmless. It is harmless only if the interest rate behaves in a certain way, so now we let the rate move.',
      los: [1], blocks: [
      { h3: 'Winning when savings rates are high' },
      { eg: 'You and a friend make the same bet with the same final payout. You are paid each time you are ahead and pay when you are behind; your friend settles at the end. Now add a twist: whenever you win, the bank happens to be paying a high rate on savings, and whenever you lose, loans happen to be cheap. Your winnings grow fast and your losses cost little to finance. You would rather be paid as you go. If the twist ran the other way, you would rather be your friend.' },
      { p: 'That is the whole reason forward and futures prices can differ. The daily gains on a futures contract are put to work at whatever the interest rate is on that day, and the daily losses are financed at that rate. So it matters whether the futures price and interest rates tend to move together.' },
      { h3: 'First, a rate that never changes' },
      { p: 'Take a two-year contract on 100 ounces, and settle it only once along the way, at the end of year 1, to keep the arithmetic short. At year 1 the price has moved up or down by $100, so the long gains or loses $10,000. Nothing changes in year 2. The forward pays this $10,000 at year 2. The futures contract pays it at year 1.' },
      { p: 'If the rate is always 4%, the futures gain grows to `10,000 × 1.04 = 10,400` by year 2, and the futures loss grows to −$10,400. If up and down are equally likely, the average is zero. The futures long has no advantage, only slightly larger swings.' },
      { p: 'A trader who wants a perfect match with the forward holds a little less, `1 ÷ 1.04 = 0.9615` contracts: then `10,000 × 0.9615 × 1.04` is $10,000 again in both cases. With a known rate the two contracts can copy each other, so they must have the same price.' },
      { h3: 'Now let the rate move with the price' },
      { worked: { title: 'Worked example: the same $10,000, with rates that move', setup: 'Up and down are equally likely. The year 1 cash flow is invested or borrowed for one year at the rate that applies then. In case A the rate is high when the price is up. In case B it is low when the price is up.',
        steps: [
          'Case A, price up, rate 6%: `10,000 × 1.06 = 10,600`',
          'Case A, price down, rate 2%: `−10,000 × 1.02 = −10,200`',
          'Case A average: `(10,600 − 10,200) ÷ 2 = **+200**`',
          'Case B, price up, rate 2%: `10,000 × 1.02 = 10,200`',
          'Case B, price down, rate 6%: `−10,000 × 1.06 = −10,600`',
          'Case B average: `(10,200 − 10,600) ÷ 2 = **−200**`',
          'The forward pays +10,000 or −10,000 at year 2 whatever the rate did, so its average is 0'
        ],
        answer: 'At the same starting price, the long side of the futures contract is better than the forward by $200 on average in case A, and worse by $200 in case B.' } },
      { fig: { type: 'bars', title: 'Average result at year 2 for the long side of the futures contract, at the same starting price', unit: '$', items: [['Prices and rates move together', 200], ['Rate never changes', 0], ['Prices and rates move in opposite directions', -200]], note: 'The matching forward averages zero in all three cases.' } },
      { h3: 'From advantage to price' },
      { p: 'A free advantage does not last. In case A, buyers prefer the futures contract and bid its price above the forward price until the advantage has gone. Here a futures price about $2 an ounce higher would do it. In case B, buyers prefer the forward, so the futures price settles below the forward price.' },
      { table: { caption: 'How the futures price compares with the forward price', head: ['Futures prices and interest rates', 'The long prefers', 'Result'], rows: [
        ['Move together (positive correlation)', 'Futures', 'Futures price above forward price'],
        ['Unrelated (zero correlation)', 'Neither', 'The same price'],
        ['Rates are constant or known', 'Neither', 'The same price'],
        ['Move in opposite directions (negative correlation)', 'Forward', 'Futures price below forward price']
      ] } },
      { p: '**Correlation** here just means the tendency of two things to move together (positive) or in opposite directions (negative). Notice what is not in the table: whether the futures price itself is expected to rise or fall. That does not create a gap between the two prices. Only its link with interest rates does.' },
      { h3: 'How big is the gap?' },
      { p: 'Usually tiny. The gap comes only from interest on the daily gains and losses, and only from the part of that interest that changes when the rate moves. For contracts of a few months it is small enough to ignore. It grows with the time to expiration and with how much prices and rates move.' },
      { trap: 'Volatile interest rates alone are not enough. If rates jump about but have no link to the futures price, the good and bad timing cancel out and the prices are the same. Look for the correlation in the question.' },
      { tip: 'Memory line: positive correlation, pay more for the futures. Winnings arrive when they can earn a lot, so the long is happy to pay a higher futures price.' },
      { key: 'Forward and futures prices are the same when rates are constant or unrelated to the futures price; the futures price is higher when the two are positively correlated and lower when they are negatively correlated.' }
    ] },

    { id: 'convexity', h: 'Convexity bias: why interest rate futures and FRAs part company', q: 'Why do two contracts on the very same interest rate not quote quite the same rate?',
      link: 'The gap depends on how closely the futures price is tied to interest rates. No contract is tied more closely than one whose price is 100 minus the rate, so this is where the gap can be seen best.',
      los: [1], blocks: [
      { h3: 'One contract pays in full, the other pays a discounted amount' },
      { p: 'Interest rate futures pay the BPV for each basis point, with no discounting. The gain or loss is a straight line. An FRA is different. It is settled at the start of the interest period, although the interest would only be due at the end, so the payment is discounted for that period at the new market rate.' },
      { formula: 'FRA payment = Notional × (Fixed rate − MRR) × Period ÷ (1 + MRR × Period)', name: 'FRA settlement for the side that receives fixed', vars: [['Fixed rate', 'the rate agreed in the FRA'], ['MRR', 'market reference rate on the settlement date']], where: 'The side that pays fixed has the same amount with the opposite sign.' },
      { p: 'Look at the bottom of that fraction. MRR sits there too. When rates fall, the receiver gains, and the gain is discounted at a low rate, so it stays large. When rates rise, the receiver loses, and the loss is discounted at a high rate, so it shrinks. The good news is bigger than the bad news.' },
      { worked: { title: 'Worked example: the same move up and down', setup: 'Compare a receive-fixed FRA and a long futures position. Both are on $20,000,000 for three months at 3.75%, so the position’s BPV is $500. MRR ends 100 basis points lower, at 2.75%, or 100 higher, at 4.75%.',
        steps: [
          'Futures, rate down: `100 × 500 = +$50,000`. Futures, rate up: `−$50,000`',
          'FRA, rate down: `50,000 ÷ (1 + 0.0275 × 0.25) = 50,000 ÷ 1.006875 = **+$49,658.60**`',
          'FRA, rate up: `−50,000 ÷ (1 + 0.0475 × 0.25) = −50,000 ÷ 1.011875 = **−$49,413.22**`',
          'FRA gain minus FRA loss: `49,658.60 − 49,413.22 = **$245.38**`'
        ],
        answer: 'The futures position gains and loses the same amount. The FRA gains $245.38 more when rates fall than it loses when they rise.' } },
      { table: { caption: 'Result for the side that gains when rates fall, $20,000,000 for three months at 3.75%', head: ['MRR at the end', 'Futures', 'FRA', 'FRA gain minus loss for that size of move (nearest dollar)'], rows: [
        ['1.75% (down 200 bp)', '+100,000.00', '+99,564.41', '982'],
        ['2.75% (down 100 bp)', '+50,000.00', '+49,658.60', '245'],
        ['4.75% (up 100 bp)', '−50,000.00', '−49,413.22', '245'],
        ['5.75% (up 200 bp)', '−100,000.00', '−98,582.87', '982']
      ] } },
      { h3: 'Giving it a name' },
      { def: ['Convexity bias', 'The difference between a forward rate from an FRA and the rate implied by a futures contract on the same period. It exists because an FRA’s value curves as rates change, while a futures contract’s gains and losses follow a straight line.'] },
      { p: '**Convexity** is that curve. You met it with bonds, whose prices rise more when yields fall than they drop when yields rise. An FRA has the same shape, and for the same reason: discounting. Doubling the move from 100 to 200 basis points makes the extra amount four times as large ($982 against $245), so convexity matters most when rates move a lot.' },
      { h3: 'What a trader would do about it' },
      { p: 'A curve that favours you is worth paying for. If the FRA and the futures both offered 3.75%, a trader could receive fixed in the FRA and sell futures against it. The FRA’s payment is a little smaller than the futures payment, so the trader sells about 0.9907 of the matching number of contracts, which is `1 ÷ (1 + 0.0375 × 0.25)`.' },
      { worked: { title: 'Worked example: a gain whichever way rates go', setup: 'Receive fixed in the FRA above and sell futures with 0.9907 of its size, so a 100 basis point move is worth `50,000 ÷ 1.009375 = $49,535.60` on the futures.',
        steps: [
          'Rates fall 100: FRA `+49,658.60`, futures `−49,535.60`, total `**+$123.00**`',
          'Rates rise 100: FRA `−49,413.22`, futures `+49,535.60`, total `**+$122.38**`'
        ],
        answer: 'The trader gains about $123 either way, with nothing paid at the start. Such a gift cannot last, so the two rates cannot really be equal.' } },
      { p: 'Traders who sell futures push the quote down. A lower quote means a higher implied rate. So the **rate implied by interest rate futures sits a little above the matching forward rate**. In this example a quarter of a basis point is enough to remove the profit. For contracts that end many years ahead, where rates have far more room to move, the gap is larger and has to be corrected for.' },
      { h3: 'Both explanations point the same way' },
      { p: 'Check this against the last section. A quote of 100 minus the rate falls whenever the rate rises, so the futures price and interest rates are negatively correlated by design. Negative correlation means a futures price below the forward price. A lower quote is a higher implied rate. The two effects add to each other.' },
      { eg: 'The long in interest rate futures receives cash when rates have just fallen and can only reinvest it at the lower rate. The long pays out cash when rates have just risen and must borrow at the higher rate. That is bad timing in both directions, so the long will only buy at a lower price.' },
      { trap: 'Keep price and rate apart. Convexity bias makes the futures price lower and the futures rate higher than the forward. An answer that says "the futures rate is lower" has mixed them up.' },
      { key: 'An FRA gains more when rates fall than it loses when they rise, while a futures contract is a straight line; so the futures quote is a little lower, and its implied rate a little higher, than the matching forward.' }
    ] },

    { id: 'clearing', h: 'Central clearing makes forwards behave more like futures', q: 'If daily settlement causes the gap, what happens when forwards settle daily too?',
      link: 'Both reasons for a gap come from the forward having no daily cash flows. In much of today’s market that is no longer true.',
      los: [1], blocks: [
      { h3: 'How forwards used to work' },
      { p: 'In a classic over-the-counter forward, two parties sign and then wait. No cash moves, so each carries the risk that the other fails before the end. In our five-day table, that was Ines on day 4, with $200 of value and no cash. For a contract that lasts years, the amount at risk can be large.' },
      { p: 'After the financial crisis of 2008, regulators in the major markets required many standard over-the-counter derivatives between financial firms to go through a **central counterparty**, or CCP. The CCP becomes the buyer to every seller and the seller to every buyer, just as a futures clearinghouse does.' },
      { h3: 'What that does to the cash flows' },
      { fig: { type: 'flow', title: 'How daily margin reaches a forward', steps: [['Dealer and client agree a forward', 'the price is set as before'], ['The dealer clears its trades through a CCP', 'the CCP stands between the parties'], ['The CCP asks for margin', 'an initial deposit, and cash for daily gains and losses'], ['The dealer asks its client for margin too', 'or charges for providing the cash'], ['The forward now has daily cash flows', 'much like a futures contract']] } },
      { p: 'Margin is a real cost for a dealer. It must find the cash, often at a rate above what the margin earns. So it asks clients to post similar margin, or it builds the cost into the price. Either way, a dealer’s forward now has cash flows close to those of a futures contract. When the cash flows are alike, the reason for different prices shrinks.' },
      { worked: { title: 'Worked example: the cost of tying up margin', setup: 'A client must keep $9,000 of margin in place for three months. It borrows the money at 6% a year and the margin account earns 4%.',
        steps: [
          'Cost above what is earned: `6% − 4% = 2%` a year',
          'For three months: `9,000 × 0.02 × 0.25 = **$45**`'
        ],
        answer: 'Holding the margin costs $45. This cost comes with any margined contract, whether it is called a futures contract or a cleared forward.' } },
      { h3: 'What still differs' },
      { list: [
        '**Not every forward is cleared.** Tailor-made contracts often cannot be, and companies that use derivatives to hedge their business are often exempt from the rules, depending on the country.',
        '**Terms differ.** A forward can have any size and date. A futures contract has standard ones, so a hedge may not fit exactly.',
        '**Ready cash matters.** Futures and cleared forwards need cash at short notice. A hedger may accept a slightly worse forward price to avoid margin calls.',
        '**Settlement arithmetic remains.** Interest rate futures still pay a flat amount per basis point, while FRAs still discount.'
      ] },
      { trap: 'Central clearing narrows the difference between forward and futures prices. It does not remove credit risk entirely, and it does not turn every forward into an exchange-traded contract. Choose the answer that says "reduces", not "eliminates".' },
      { key: 'Central clearing and margin give many forwards daily cash flows like those of futures, so the gap between forward and futures prices becomes smaller.' }
    ] },

    { id: 'all-together', h: 'The whole comparison on one page', q: 'When a question puts a forward and a futures contract together, what should you check first?',
      link: 'You now have every piece: equal starts, different daily cash, and the reasons for a gap. This last section puts them in the order in which you would use them.',
      los: [0, 1], blocks: [
      { h3: 'Four questions in order' },
      { fig: { type: 'flow', title: 'A route through any forward and futures comparison', steps: [['1. Price or value?', 'find the word the question uses'], ['2. When?', 'start, during the life, or expiration'], ['3. What do interest rates do?', 'constant: same price; otherwise look for the correlation'], ['4. Is the underlying an interest rate?', 'then think 100 minus the rate, and convexity bias']] } },
      { h3: 'The statements worth knowing cold' },
      { table: { caption: 'Forward against futures', head: ['Point', 'Forward', 'Futures'], rows: [
        ['Price at the start', 'Cost of carry', 'The same, if rates are constant'],
        ['Value at the start', '0', '0'],
        ['Price in a contract you hold', 'Fixed', 'Changes daily'],
        ['Value during the life', 'Builds up, positive or negative', 'Back to 0 each day'],
        ['Cash flows', 'One, at the end', 'Every day'],
        ['Total gain, before interest', '`S_T − F₀(T)`', '`S_T − f₀(T)`'],
        ['Credit risk', 'On the other party, unless cleared or backed by collateral', 'Very low, through the clearinghouse'],
        ['Gain on a rate contract', 'A curve (FRA)', 'A straight line (constant BPV)']
      ] } },
      { h3: 'One situation, read three ways' },
      { p: 'Here is how the pieces work together on the gold contract. **Price:** both contracts started at $2,423.65, and after two months a new contract would be priced at $2,458.02. **Value:** the old forward is worth $34.26 an ounce and the futures contract is worth zero, with $34.37 already paid out.' },
      { p: '**Difference:** if gold tended to rise when interest rates rose, the futures price would sit slightly above the forward price; if it tended to fall when rates rose, slightly below.' },
      { trap: 'Do not say that futures are worth less than forwards because their value is zero after settlement. The gain has not vanished; it is in the margin account. Compare the value plus the cash already received.' },
      { tip: 'In doubt about the direction of a price gap, ask when the long gets paid. If cash comes in when rates are high, daily settlement helps the long and the futures price is higher.' },
      { key: 'Forwards and futures begin at the same price and pay the same total; daily settlement changes when the money arrives, and that timing matters to the price only when interest rates move with the underlying.' }
    ] }
  ],
  recap: [
    'The price is the number agreed for the later exchange; the value is what the contract is worth to one side.',
    'Forwards and futures both start with a value of zero and, with constant interest rates, at the same price: spot plus the cost of carry.',
    'Daily settlement pays each day’s futures gain or loss in cash, so the contract’s value returns to zero while its price follows the market.',
    'A forward keeps its price fixed and stores up gains and losses as value until it ends.',
    'The daily futures payments add up to the same total as the forward’s single payment, before interest on the daily amounts.',
    'Interest rate futures are quoted as 100 minus the rate, so the long gains when rates fall.',
    'The basis point value is notional times 0.0001 times the period, for example $25 on $1,000,000 for three months.',
    'A future borrower sells interest rate futures and a future lender buys them.',
    'If futures prices and interest rates are positively correlated the futures price is above the forward price; if negatively correlated it is below.',
    'If rates are constant, or have no correlation with the futures price, the two prices are the same.',
    'Convexity bias: an FRA gains more when rates fall than it loses when they rise, while futures gains are a straight line, so the futures rate is a little higher than the forward rate.',
    'Central clearing gives many forwards daily margin flows, which narrows the gap between forward and futures prices.'
  ],
  formulas: [
    ['Starting price, no income or costs', 'f₀(T) = F₀(T) = S₀ × (1 + r)^T'],
    ['Starting price with income and costs', 'f₀(T) = (S₀ − PV₀(I) + PV₀(C)) × (1 + r)^T'],
    ['Daily settlement (long)', 'Daily gain of the long = (f_t − f_(t−1)) × Contract size'],
    ['Total of the daily gains', '(f₁ − f₀) + (f₂ − f₁) + ... + (S_T − f_(T−1)) = S_T − f₀'],
    ['Value of a long forward', 'V_t(T) = S_t − F₀(T) ÷ (1 + r)^(T−t)'],
    ['Convergence', 'f_T(T) = S_T'],
    ['Interest rate futures quote', 'f_(A,B−A) = 100 − (100 × MRR_(A,B−A))'],
    ['Basis point value', 'BPV = Notional × 0.0001 × Period'],
    ['FRA settlement, receive fixed', 'FRA payment = Notional × (Fixed rate − MRR) × Period ÷ (1 + MRR × Period)']
  ],
  glossary: [
    ['Forward price', 'The price fixed today, in a private contract, for exchanging an asset at a later date.'],
    ['Futures price', 'The price at which an exchange-traded contract for later delivery is trading; it changes every day.'],
    ['Contract value', 'What a contract is worth to one of its sides at a given moment.'],
    ['Settlement price', 'The official end-of-day price the exchange uses to work out daily gains and losses.'],
    ['Marking to market', 'Paying each day’s gain or loss in cash and moving the contract to the new price.'],
    ['Initial margin', 'The deposit needed to open a futures position, and the level to restore after a margin call.'],
    ['Maintenance margin', 'The lowest balance allowed before a margin call.'],
    ['Variation margin', 'Cash paid to cover losses and bring the margin account back up.'],
    ['Convergence', 'The meeting of the futures price and the spot price at expiration.'],
    ['Market reference rate (MRR)', 'A published short-term interest rate that contracts refer to.'],
    ['Interest rate futures', 'Exchange-traded contracts on a future short-term rate, quoted as 100 minus the rate.'],
    ['Forward rate agreement (FRA)', 'A private contract that fixes the interest rate for a future period and is settled in cash.'],
    ['Basis point value (BPV)', 'The cash gained or lost when the rate changes by 0.01%.'],
    ['Notional', 'The amount used to work out payments on a contract; it is not itself paid.'],
    ['Correlation', 'How far two things tend to move together (positive) or in opposite directions (negative).'],
    ['Convexity bias', 'The gap between the rate implied by interest rate futures and the matching forward rate, caused by the curve in the FRA’s value.'],
    ['Central counterparty (CCP)', 'An institution that becomes buyer to every seller and seller to every buyer and collects margin from both.']
  ],
  checks: [
    ['2400*Math.exp(0.25*Math.log(1.04))', '2,423.65'],
    ['Math.sqrt(Math.sqrt(1.04))', '1.009853'],
    ['2400*1.04**0.25-2400', '23.65'],
    ['2430-2400*1.04**0.25', '6.35'],
    ['100*(2430-2423.65)', '635'],
    ['0.9*1.04**-0.25', '0.8912'],
    ['60-0.9/1.04**0.25', '59.1088'],
    ['60*1.04**0.5-0.9*1.04**0.25', '60.28'],
    ['60*1.04**0.5', '61.19'],
    ['(2419.5-2416)*100', '350'],
    ['(2404-2416)*100', '−1,200'],
    ['(2398-2404)*100', '−600'],
    ['(2412-2398)*100', '1,400'],
    ['(2425-2412)*100', '1,300'],
    ['(2425-2410)*100', '1,500'],
    ['9000+100*(2416-2410)', '9,600'],
    ['9000+100*(2404-2410)', '8,400'],
    ['9000+100*(2398-2410)', '7,800'],
    ['9000+100*(2412-2398)', '10,400'],
    ['9000+100*(2425-2398)', '11,700'],
    ['1.04**(1/12)', '1.003274'],
    ['2400*1.04**(0.25-1/12)', '2,415.74'],
    ['2450-2400*1.04**(2/12)', '34.26'],
    ['2450*1.04**(1/12)', '2,458.02'],
    ['2450*1.04**(1/12)-2400*1.04**0.25', '34.37'],
    ['100-3.75', '96.25'],
    ['100-95.9', '4.10'],
    ['1+0.0337*9/12', '1.025275'],
    ['1+0.0315*6/12', '1.015750'],
    ['(1+0.0337*0.75)/(1+0.0315*0.5)', '1.009377'],
    ['((1+0.0337*0.75)/(1+0.0315*0.5)-1)*4*100', '3.75'],
    ['1e6*0.01/100/4', '25'],
    ['1e6*0.01/4', '2,500'],
    ['(96.31-96.25)*2500', '150'],
    ['(96.31-96.20)*2500', '275'],
    ['(96.28-96.20)*2500', '200'],
    ['(96.28-96.25)*2500', '75'],
    ['20e6*0.0001/4', '500'],
    ['20e6*(0.044-0.0375)/4', '32,500'],
    ['20e6*0.044/4', '220,000'],
    ['20e6*0.031/4', '155,000'],
    ['20e6*0.0375/4', '187,500'],
    ['10000*1.04', '10,400'],
    ['1/1.04', '0.9615'],
    ['10000*1.06', '10,600'],
    ['10000*1.02', '10,200'],
    ['(10600-10200)/2', '200'],
    ['200/1.04/100', '2'],
    ['1+0.0275/4', '1.006875'],
    ['1+0.0475/4', '1.011875'],
    ['20e6*0.01/4/(1+0.0275/4)', '49,658.60'],
    ['20e6*0.01/4/(1+0.0475/4)', '49,413.22'],
    ['20e6*0.01/4/(1+0.0275/4)-20e6*0.01/4/(1+0.0475/4)', '245.38'],
    ['20e6*0.02/4/(1+0.0175/4)', '99,564.41'],
    ['20e6*0.02/4/(1+0.0575/4)', '98,582.87'],
    ['20e6*0.02/4/(1+0.0175/4)-20e6*0.02/4/(1+0.0575/4)', '982'],
    ['1/(1+0.0375/4)', '0.9907'],
    ['50000/(1+0.0375/4)', '49,535.60'],
    ['49658.60-49535.60', '123.00'],
    ['49535.60-49413.22', '122.38'],
    ['9000*(0.06-0.04)/4', '45']
  ]
});
