/* Level I Derivatives, Learning Module 3: Derivative Benefits, Risks, and Issuer and Investor Uses.
   Original teaching text written for this site. */
LESSON('r1-deriv-03', {
  minutes: 90,
  why: 'The last two chapters told you what derivatives are and what each one pays. This chapter asks the practical question: why would anyone use one, and what can go wrong? You will follow one company and one pension fund as they put forwards, futures, swaps and options to work, with every gain, loss and margin call added up. The pricing chapters that follow make more sense once you know what the prices are for.',
  before: ['r1-deriv-01', 'r1-deriv-02'],
  outcomes: [
    'Describe the benefits of derivatives (risk transfer, information, operational advantages and market efficiency) and their risks (leverage and lack of transparency, basis risk, liquidity risk, counterparty credit risk and systemic risk)',
    'Compare how issuers and investors use derivatives, including the issuer’s cash flow, fair value and net investment hedges and the investor’s use of derivatives to replicate, hedge and change exposures'
  ],
  parts: [
    { from: 'who-uses', h: 'What derivatives do well', why: 'You need to see what a derivative is good for before you can judge whether its dangers are worth accepting.' },
    { from: 'leverage', h: 'What can go wrong', why: 'Each benefit has a dark side, so the risks come next, starting with the one that comes from needing so little cash.' },
    { from: 'issuers', h: 'How companies use them', why: 'With benefits and risks in hand, you can follow a real decision: a company choosing a hedge and reporting it.' },
    { from: 'investors-replicate', h: 'How investors use them, and how the two compare', why: 'Funds use the same contracts for different ends, so they come last and lead straight into the comparison the exam asks for.' }
  ],
  sections: [
    { id: 'who-uses', h: 'Two users with two different problems', q: 'Who uses derivatives, and what are they trying to fix?',
      link: 'You already know the contracts themselves. We start with the people who use them, because every benefit and every risk in this chapter is a benefit or a risk to somebody.',
      los: [0, 1], blocks: [
      { h3: 'A company with a problem' },
      { p: 'Meet **Corvane Cycles**, an invented American bicycle maker. It keeps its accounts in dollars but sells many of its bikes in Europe for euros. It also buys aluminium for its frames and borrows from banks. Exchange rates, metal prices and interest rates all move its profit, and none of them has anything to do with making good bicycles.' },
      { p: 'Corvane is an **issuer**. In this chapter that word means a company that issues shares and debt to pay for a real business. An issuer already has risks that come from running that business, and it mostly uses derivatives to reduce them.' },
      { h3: 'A fund with a different problem' },
      { p: 'Now meet **Larkfield Pension Fund**, also invented. It makes nothing. It owns shares and bonds, and its job is to earn a good return on them for future pensioners. Larkfield is an **investor**. It uses derivatives to gain, shed or reshape exposure to markets, often because that is faster and cheaper than trading the shares and bonds themselves.' },
      { def: ['Exposure', 'The amount by which someone gains or loses when a price or rate moves. If you will receive euros, you have exposure to the euro even though you have bought nothing.'] },
      { p: 'A third group, the **financial intermediaries** (mainly banks and dealers), stands between the two. They sell derivatives to both, earn a spread, and try to pass on the risk that they take in. The exam outcome is about issuers and investors, so dealers stay in the background here.' },
      { h3: 'The tools, in one table' },
      { p: 'The previous chapter taught each contract in full. You only need one line on each to follow this chapter. The **underlying** is the thing the contract is based on, such as a currency, a metal, a share index or an interest rate.' },
      { table: { caption: 'The contracts used in this chapter', head: ['Contract', 'What it does', 'Cash at the start'], rows: [
        ['**Forward**', 'Fixes today a price for a trade on a later date; a private deal with a dealer', 'Usually none'],
        ['**Futures**', 'The same idea, but standardised, traded on an exchange and settled in cash every day', 'A margin deposit'],
        ['**Swap**', 'Two sides exchange a series of payments, such as fixed interest for floating interest', 'Usually none'],
        ['**Option**', 'Gives the buyer the right, not the duty, to buy (a **call**) or to sell (a **put**) at a fixed price', 'The buyer pays a **premium**']
      ] } },
      { p: 'To be **long** is to gain when the underlying rises, and to be **short** is to gain when it falls. **Hedging** means taking a derivative position that offsets a risk you already have. **Speculating** means taking a position to profit from a view, which adds risk.' },
      { eg: 'Buying insurance on your own house is a hedge. Buying insurance on a stranger’s house, because you think it will burn down, is a bet. The contract could be word for word the same. What makes it a hedge is the exposure you already had.' },
      { trap: 'You cannot tell a hedge from a speculation by looking at the derivative alone. A question that says only "the company sold futures" has not told you which it is. Look for the exposure that existed first.' },
      { key: 'Issuers mostly use derivatives to offset risks from their business; investors mostly use them to gain, shed or reshape market exposure.' }
    ] },

    { id: 'risk-transfer', h: 'Benefit one: moving risk to someone better placed to hold it', q: 'How does a derivative move a risk from one party to another?',
      link: 'You have met Corvane and its euro problem. The first and biggest benefit of derivatives is that Corvane can hand that problem to someone else, so we solve it here with real numbers.',
      los: [0], blocks: [
      { h3: 'Risk without a derivative' },
      { p: 'Without derivatives, risk is tied to the asset or the business. If you own shares you hold their price risk, and the only way out is to sell. Corvane is worse off still: it could avoid euro risk only by giving up its European customers.' },
      { p: 'A derivative separates the two. Corvane can keep the customers and pass the euro risk to a party that wants it, or minds it less. This is called **risk allocation, transfer and management**. The risk does not vanish. It moves.' },
      { eg: 'A wheat farmer fears low prices at harvest and a baker fears high ones. If they agree a price in spring, both can plan. Neither beat the other. Each gave away a risk the other was glad to cancel out.' },
      { h3: 'A forward: certainty both ways' },
      { p: 'Corvane expects to deliver bikes in three months for €2,000,000, paid on delivery. It asks its bank for a three-month forward and is quoted $1.10 per euro. It agrees to sell its €2,000,000 at that rate. We will use this contract many times.' },
      { worked: { title: 'Worked example: Corvane sells its euros forward', setup: 'Corvane will receive €2,000,000 in three months and has sold them forward at $1.10. Find its total dollars if the euro ends at $1.04, and if it ends at $1.16.',
        steps: [
          'If the euro is at $1.04, the sale alone brings `2,000,000 × 1.04 = $2,080,000`',
          'The forward lets Corvane sell at 1.10 what is worth 1.04, a gain of `(1.10 − 1.04) × 2,000,000 = $120,000`',
          'Total: `2,080,000 + 120,000 = **$2,200,000**`',
          'If the euro is at $1.16, the sale alone brings `2,000,000 × 1.16 = $2,320,000`',
          'The forward now loses, because Corvane must sell at 1.10 what is worth 1.16: `(1.10 − 1.16) × 2,000,000 = −$120,000`',
          'Total: `2,320,000 − 120,000 = **$2,200,000**`'
        ],
        answer: 'Corvane receives $2,200,000 whatever happens. The gain or loss on the forward exactly cancels the change in the value of the euros.' } },
      { trap: 'A hedge that "lost money" is not a bad hedge. At $1.16 the forward lost $120,000, but the sale was worth $120,000 more than at $1.10. Judge the total, never the derivative by itself.' },
      { h3: 'An option: a floor with the upside kept' },
      { p: 'Giving up the good outcome feels painful. An option lets Corvane pass on only the bad half of the risk. A put on the euro gives it the right to sell at a fixed rate, the **strike** or exercise price. If the euro is higher, it lets the put expire. The price of that freedom is the premium.' },
      { worked: { title: 'Worked example: Corvane buys a euro put instead', setup: 'The put lets Corvane sell €2,000,000 at $1.10. The premium is $0.02 per euro. Ignore interest on the premium.',
        steps: [
          'Premium: `0.02 × 2,000,000 = $40,000`, paid whatever happens',
          'If the euro ends at $1.04, use the put and sell at 1.10: `2,200,000 − 40,000 = **$2,160,000**`',
          'If the euro ends at $1.16, let the put expire and sell at 1.16: `2,320,000 − 40,000 = **$2,280,000**`'
        ],
        answer: 'The worst case is $2,160,000, which is $40,000 below the forward. In return Corvane keeps any rise in the euro.' } },
      { fig: { type: 'line', title: 'Corvane’s total dollars from the €2,000,000 sale', x: 'Dollars per euro in three months', y: 'Total received ($ million)', yMin: 1.9, series: [
        { name: 'No hedge', pts: [[1.00, 2.00], [1.10, 2.20], [1.20, 2.40]] },
        { name: 'Forward at 1.10', pts: [[1.00, 2.20], [1.10, 2.20], [1.20, 2.20]] },
        { name: 'Put at 1.10', pts: [[1.00, 2.16], [1.10, 2.16], [1.20, 2.36]], dash: true }
      ], note: 'The forward is flat. The put has a floor and then rises with the euro, always $40,000 below the unhedged line there.' } },
      { p: 'The figure also shows a second benefit of options: they create payoffs that a holding in the underlying alone cannot give. Owning euros gives a straight line. Adding an option bends it.' },
      { tip: 'If a question says "lock in" or "certain", think forward, futures or swap. If it says "protect against a fall while keeping the gains", think option, and expect a premium.' },
      { key: 'Derivatives let a user keep the asset or the business and pass on the unwanted risk: forward commitments fix the outcome, options limit the bad side for a premium.' }
    ] },

    { id: 'information', h: 'Benefit two: prices that tell us something, and keep others honest', q: 'What can we learn from the price of a derivative?',
      link: 'Every time Corvane or anyone else trades a risk, a price is agreed. Those prices are public signals, which is the second benefit, and one that even people who never trade derivatives enjoy.',
      los: [0], blocks: [
      { h3: 'Price discovery' },
      { p: 'A share price tells you what the share is worth now. A derivative price refers to a later date, and thousands of people put money behind it. Working out a fair price through trading like this is called **price discovery**. Because derivatives are cheap to trade, new information often shows up there first.' },
      { eg: 'You wake at 6 a.m. and want to know whether the stock market will open up or down. The shares are not trading yet, but index futures have traded through the night. News programmes quote the futures for exactly this reason.' },
      { list: [
        '**Index futures** trade for longer hours than the shares and react quickly to news.',
        '**Interest rate futures** show the short-term rate that traders have fixed for a coming month, which people read as the market’s view of what the central bank will do.',
        '**Commodity futures** for many months ahead show a producer the price it could fix for next year’s output.',
        '**Options** show something no other market does: how uncertain traders are.'
      ] },
      { trap: 'A forward or futures price is not simply a forecast of the later spot price. It is today’s spot price adjusted for the cost and benefit of holding the asset until then, as the next chapter shows. It carries information, but do not call it "what the market expects the price to be".' },
      { h3: 'Implied volatility: the price of uncertainty' },
      { p: 'An option is worth more when the underlying is likely to move a lot, because the buyer gains from big moves and can walk away from bad ones. So we can work backwards. Take the option’s market price and ask what level of volatility would justify it. **Volatility** here means the standard deviation of returns, usually quoted per year.' },
      { def: ['Implied volatility', 'The volatility of the underlying that is consistent with an option’s current market price. It looks forward, while volatility measured from past returns looks back.'] },
      { worked: { title: 'Worked example: turning implied volatility into a likely move', setup: 'The invented Meridian 500 share index stands at 5,000. One-month options on it imply volatility of 20% a year. How big a move is that over one month?',
        steps: [
          'Volatility grows with the square root of time, so scale by `√(1 ÷ 12) = 0.288675`',
          'One-month volatility: `20% × 0.288675 = **5.77%**`',
          'In index points: `5,000 × 0.0577350 = 288.7`, about 289 points'
        ],
        answer: 'Traders are pricing in a typical one-month move of about 5.77% in either direction. The options do not say which direction.' } },
      { trap: 'High implied volatility does not mean that the market expects a fall. It means that the market expects a large move, up or down.' },
      { h3: 'Market efficiency' },
      { p: 'A market is **efficient** when prices reflect what is known. Mispricing is corrected by people who trade against it, and they only bother when the profit beats the cost of trading. Derivatives lower that cost and make it easy to bet that a price is too high. So mistakes are found and removed sooner.' },
      { worked: { title: 'Worked example: a wrong price and the trade that fixes it', setup: 'A share that pays no dividend costs $100 today. Money can be borrowed for a year at 5%. Someone offers to buy the share from you in a year at a forward price of $108.',
        steps: [
          'Today, borrow $100, buy the share, and agree to sell it in one year for $108',
          'In a year, hand over the share and collect $108',
          'Repay the loan: `100 × 1.05 = $105`',
          'Profit: `108 − 105 = **$3**` per share, with none of your own money used'
        ],
        answer: 'Everyone would do this trade. Selling forward pushes the forward price down, and buying the share pushes the share price up, until the gap has gone.' } },
      { p: 'This kind of trade is called **arbitrage**, and it is the foundation of the next chapter. Here the point is only that the derivative made the correction possible, so the share market itself ends up better priced.' },
      { key: 'Derivative prices reveal forward-looking information, including implied volatility from options, and cheap trading helps correct mispriced assets.' }
    ] },

    { id: 'operational', h: 'Benefit three: cheaper, quicker and easier than the real thing', q: 'Why trade a contract on an asset instead of the asset itself?',
      link: 'Mispricing gets corrected because derivatives are cheap to trade. We now look at that practical ease in its own right, because for many users it is the whole reason to use them.',
      los: [0], blocks: [
      { h3: 'Four operational advantages' },
      { p: 'Trading an asset for immediate payment is called trading in the **cash market** or **spot market**. Compared with that, derivatives have practical advantages that have nothing to do with a view on prices.' },
      { list: [
        '**Low transaction costs.** One contract stands in for a large amount of the underlying. There is no metal to store and insure, and no list of 500 separate shares to buy.',
        '**Greater liquidity.** Many derivative markets trade more than the underlying does, so a large order moves the price less. **Liquidity** means being able to trade quickly at close to the current price.',
        '**Low cash at the start.** A futures position needs only a margin deposit, a small part of the value controlled. Many forwards and swaps need nothing on day one.',
        '**Easy short positions.** To short a share you must find someone to lend it to you, sell it, and buy it back later. To short a futures contract you simply sell it.'
      ] },
      { eg: 'Think of booking a concert hall. You could buy the building, or you could sign a one-page contract for the night. If one night is all you need, the contract gives you what you want with far less money and paperwork.' },
      { h3: 'The saving in numbers' },
      { p: 'Larkfield wants $30,000,000 of exposure to the Meridian 500 index at once. It can buy all 500 shares or buy index futures. An index futures contract is worth the index level times a fixed dollar amount called the **multiplier**, which here is $50.' },
      { formula: 'Number of contracts = Exposure wanted ÷ (Index futures price × Multiplier)', name: 'Futures contracts needed', where: 'Quick version used here: treat the futures price as equal to the index. Round to a whole number of contracts.' },
      { worked: { title: 'Worked example: buying $30 million of the index two ways', setup: 'The index is at 5,000. Buying the shares costs about 0.15% of the amount in commissions and bid-ask spreads. Each futures contract costs $20 to trade and needs a $12,500 margin deposit. (All figures are invented.)',
        steps: [
          'Value of one contract: `5,000 × 50 = $250,000`',
          'Contracts needed: `30,000,000 ÷ 250,000 = **120**`',
          'Cost of trading the shares: `0.0015 × 30,000,000 = $45,000`',
          'Cost of trading the futures: `120 × 20 = **$2,400**`',
          'Cash needed for the futures: `120 × 12,500 = **$1,500,000**` of margin, against $30,000,000 for the shares'
        ],
        answer: 'The same exposure costs a small fraction as much to trade and ties up 5% of the cash. The margin is a deposit, not a fee: it belongs to Larkfield and comes back when the position is closed, less any losses.' } },
      { fig: { type: 'sides', title: 'Two ways to hold $30 million of the index', left: ['Buy the shares', ['500 separate orders', '$45,000 of trading costs', '$30,000,000 paid now', 'Dividends received and votes held']], right: ['Buy 120 futures', ['One order', '$2,400 of trading costs', '$1,500,000 deposit', 'No dividends or votes, and an expiry date']] } },
      { trap: 'Low cash up front is not low risk. The 120 contracts gain and lose like $30,000,000 of shares, not like $1,500,000. "Derivatives reduce risk because less money is invested" is a wrong answer.' },
      { h3: 'All the benefits together' },
      { table: { caption: 'The benefits of derivatives at a glance', head: ['Benefit', 'What it means', 'Words to look for'], rows: [
        ['Risk allocation, transfer and management', 'Risk moves to those willing to hold it, without selling the asset; new payoff shapes', 'Hedge, lock in, floor'],
        ['Information discovery', 'Prices reveal views about the future', 'Implied volatility, overnight futures'],
        ['Operational advantages', 'Lower cost, more liquidity, little cash, easy shorting', 'Cheaper, faster, margin'],
        ['Market efficiency', 'Mispricing is easier to trade away', 'Arbitrage, fair value']
      ] } },
      { key: 'Derivatives give the same exposure as the cash market with lower trading costs, more liquidity, little cash and easy short positions.' }
    ] },

    { id: 'leverage', h: 'Risk one: leverage, speculation and poor visibility', q: 'What happens when a small deposit controls a large amount?',
      link: 'Needing only 5% of the cash looked like pure advantage in the last section. The first risk is that same fact seen from the losing side.',
      los: [0], blocks: [
      { h3: 'Leverage built into the contract' },
      { p: 'A lever lets a small push move a heavy stone. In finance, **leverage** means controlling a position larger than the money you put in. You can get it by borrowing. A derivative has it built in, with no loan to be seen, so it is called **implicit leverage**.' },
      { eg: 'You buy a $300,000 flat with $30,000 of your own money. If its price falls 5%, that is $15,000, or half of what you put in. Futures work the same way, except that there is no bank statement showing a $270,000 loan to remind you.' },
      { formula: 'Leverage = Position value ÷ Cash deposited; Return on cash = Leverage × Change in the underlying', name: 'Implicit leverage of a futures position', where: 'Enter the change in the underlying as a percentage. For a short position, reverse its sign.' },
      { worked: { title: 'Worked example: one futures contract, a 3% fall', setup: 'An investor buys one Meridian 500 contract worth $250,000 and deposits $12,500 of margin. The index falls 3%.',
        steps: [
          'Leverage: `250,000 ÷ 12,500 = **20**` times',
          'Loss in dollars: `250,000 × 0.03 = $7,500`',
          'Loss as a share of the cash put in: `7,500 ÷ 12,500 = **60%**`',
          'Check with the formula: `20 × (−3%) = −60%`'
        ],
        answer: 'A 3% fall in the index, an ordinary bad week, takes 60% of the money. A 5% fall would take all of it.' } },
      { table: { caption: 'The same index move on $12,500 of the investor’s cash', head: ['Index move', 'Shares bought with the cash', 'One futures contract'], rows: [
        ['+3%', '+$375 (+3%)', '+$7,500 (+60%)'],
        ['−3%', '−$375 (−3%)', '−$7,500 (−60%)'],
        ['−6%', '−$750 (−6%)', '−$15,000 (−120%)']
      ] } },
      { p: 'Look at the last row. The loss of $15,000 is more than the $12,500 deposited, and the investor owes the rest. The margin is not a limit on the loss.' },
      { trap: 'The buyer of an option can lose no more than the premium. The user of a forward, a futures contract or a swap can lose far more than the cash put in, and so can the seller of an option.' },
      { h3: 'When a hedger drifts into speculation' },
      { p: 'Because derivatives need little cash, it is easy to take more than the business needs. Suppose Corvane’s treasurer is sure the euro will fall and sells €6,000,000 forward at $1.10, though only €2,000,000 is coming in. The first €2,000,000 is a hedge. The other €4,000,000 is a bet.' },
      { worked: { title: 'Worked example: the cost of over-hedging', setup: 'Corvane has sold €6,000,000 forward at $1.10 against €2,000,000 of sales. The euro ends at $1.16.',
        steps: [
          'Loss on the forward: `(1.10 − 1.16) × 6,000,000 = −$360,000`',
          'Extra dollars on the sale compared with $1.10: `(1.16 − 1.10) × 2,000,000 = $120,000`',
          'Net result compared with a perfect hedge: `−360,000 + 120,000 = **−$240,000**`'
        ],
        answer: 'The company loses $240,000 because the euro rose, although as a seller of bikes for euros it should have been glad. The hedge was turned into its opposite.' } },
      { h3: 'Lack of transparency' },
      { p: 'The second half of this risk is that outsiders, and sometimes the user, cannot see it. A position with no cash up front may show on a balance sheet as almost nothing. Some deals combine several options so that the danger sits in a clause few people read. This **lack of transparency** means a loss can come as a complete surprise to shareholders, lenders and the board.' },
      { p: 'Well-run companies guard against both halves of this risk with a few plain controls.' },
      { list: [
        '**Limits** on position size, set by the board and tied to the real exposure.',
        '**Separate duties**, so the person who trades is not the person who checks and reports.',
        '**Clear reporting** of the full value controlled, not only the cash paid.'
      ] },
      { key: 'Little cash up front means high implicit leverage: small moves in the underlying cause large gains or losses on the cash, and outsiders may not see the risk.' }
    ] },

    { id: 'basis-risk', h: 'Risk two: basis risk, when the hedge does not quite match', q: 'What if the contract and the thing you are hedging do not move together?',
      link: 'Too large a position spoils a hedge. But even a position of exactly the right size can let you down, because the contract on offer is seldom a perfect copy of your exposure.',
      los: [0], blocks: [
      { h3: 'A close match is not a perfect match' },
      { p: 'Corvane’s euro forward was made to measure: right currency, right amount, right day. Its aluminium is harder. Corvane buys a special alloy for frames, and the exchange trades futures only on standard aluminium. The two prices usually move together, but not always by the same amount.' },
      { eg: 'You fear rain at your outdoor wedding, so you buy an insurance policy that pays if it rains at the airport. Most of the time airport and garden share the same weather. On the day that only the garden gets wet, you have paid for a hedge that does nothing.' },
      { def: ['Basis', 'The spot price of the item being hedged minus the price of the futures contract used to hedge it.'] },
      { def: ['Basis risk', 'The risk that the value of the derivative moves differently from the value of the exposure it is meant to offset, so that the basis changes in an unexpected way.'] },
      { p: 'Mismatches come from three places, and a question will usually hide one of them in the story.' },
      { list: [
        '**A different underlying**: alloy hedged with standard aluminium, or one fund’s shares hedged with a broad index.',
        '**A different date**: futures expire in March but the purchase is in April.',
        '**A different size or place**: contracts come in fixed lots, or the price is for delivery in another region.'
      ] },
      { h3: 'What the hedger ends up paying' },
      { p: 'Corvane must buy metal later, so it fears a rise and buys futures now. Write `S_T` for the alloy price on the purchase day, and `F_0` and `F_T` for the futures price now and then. It pays `S_T` for the alloy and gains `F_T − F_0` on the futures. So the net cost is `S_T − (F_T − F_0)`. Regroup the terms and the final basis `S_T − F_T` appears.' },
      { formula: 'Effective price = S_T − (F_T − F_0) = F_0 + (S_T − F_T)', name: 'Effective price of a futures hedge', vars: [['S_T', 'spot price of the item on the day it is bought or sold'], ['F_0', 'futures price when the hedge starts'], ['F_T', 'futures price when the hedge is closed'], ['S_T − F_T', 'the basis on that day']], where: 'The futures price `F_0` is locked in. The only unknown left is the basis.' },
      { worked: { title: 'Worked example: hedging 500 tonnes of alloy with standard aluminium', setup: 'Corvane needs 500 tonnes in three months. Alloy costs $2,650 a tonne today and the futures price is $2,500, so the basis is $150. One contract covers 25 tonnes. In three months the alloy costs $2,900 and the futures price is $2,680.',
        steps: [
          'Contracts to buy: `500 ÷ 25 = 20`',
          'Cost of the alloy: `500 × 2,900 = $1,450,000`',
          'Gain on the futures: `(2,680 − 2,500) × 500 = $90,000`',
          'Net cost: `1,450,000 − 90,000 = **$1,360,000**`, which is `1,360,000 ÷ 500 = **$2,720**` a tonne',
          'Check with the formula: the final basis is `2,900 − 2,680 = 220`, so the price is `2,500 + 220 = 2,720`',
          'With an unchanged basis of 150 the price would have been `2,500 + 150 = $2,650`',
          'Cost of the basis change: `(220 − 150) × 500 = **$35,000**`'
        ],
        answer: 'The alloy rose by $250 a tonne and the futures by only $180. The hedge took away most of the increase and left $70 a tonne behind. That leftover is basis risk at work.' } },
      { fig: { type: 'bars', title: 'Price change over the three months, dollars a tonne', unit: '$', items: [['Alloy that Corvane buys', 250, 'the exposure'], ['Standard aluminium futures', 180, 'the hedge'], ['Not covered', 70, 'the change in the basis']] } },
      { p: 'The hedge was still worth having. Without it the extra cost would have been `250 × 500 = $125,000`, and with it the extra cost was $35,000. A hedge with basis risk swaps a large, general price risk for a smaller, more particular one.' },
      { trap: 'The basis can move in your favour too. Basis risk is the uncertainty, not the loss. A buyer who hedges with long futures is hurt when the basis rises. A seller who hedges with short futures is hurt when it falls.' },
      { key: 'Basis risk is the chance that a hedge and the exposure move by different amounts, because the underlying, the date, the size or the place does not match.' }
    ] },

    { id: 'liquidity-risk', h: 'Risk three: liquidity risk and the margin call', q: 'Can a good hedge still leave you short of cash?',
      link: 'In the last example Corvane’s futures ended with a gain. Suppose the metal price had fallen first. The hedge would still be sound, yet it would demand cash along the way, and that is a separate danger.',
      los: [0], blocks: [
      { h3: 'Right in the end, broke in the middle' },
      { p: 'A futures contract is settled in cash every day. The exposure it protects usually is not. Corvane’s cheaper metal arrives in three months, but losses on its futures must be paid tomorrow morning. The gain and the loss are the same size and fall on different dates.' },
      { eg: 'Your friend owes you $1,000 and will certainly pay in March. You owe $1,000 in January. On paper you are even. In January you still cannot pay your bill.' },
      { def: ['Liquidity risk (of a derivative)', 'The risk that the cash flows on a derivative come at a different time from those of the exposure it hedges, so the user cannot find the cash needed to keep the position open.'] },
      { h3: 'How a margin call works' },
      { p: 'Three terms are enough. **Initial margin** is the deposit made when the position opens. **Maintenance margin** is a lower level below which the balance must not fall. If a day’s losses take the balance below it, a **margin call** arrives, and the user must pay in enough to bring the balance back to the initial margin. That payment is called **variation margin**.' },
      { formula: 'Margin call = Initial margin − Balance, when Balance < Maintenance margin', name: 'Size of a margin call', where: 'If the balance is at or above the maintenance margin, nothing is due.' },
      { worked: { title: 'Worked example: Corvane’s aluminium futures in a falling market', setup: 'Corvane buys 20 contracts (500 tonnes) at $2,500 a tonne. Initial margin is $4,000 a contract and maintenance margin is $3,000. The futures price then closes at $2,480, $2,450 and $2,400 on the next three days.',
        steps: [
          'Initial margin: `20 × 4,000 = $80,000`. Maintenance margin: `20 × 3,000 = $60,000`',
          'Day 1: loss `(2,500 − 2,480) × 500 = $10,000`, so the balance is `80,000 − 10,000 = $70,000`. This is above $60,000, so no call',
          'Day 2: loss `(2,480 − 2,450) × 500 = $15,000`, so the balance is `70,000 − 15,000 = $55,000`. This is below $60,000',
          'Margin call: `80,000 − 55,000 = **$25,000**`. The balance returns to $80,000',
          'Day 3: loss `(2,450 − 2,400) × 500 = $25,000`, so the balance is `80,000 − 25,000 = $55,000`, and another **$25,000** is called',
          'Total cash paid in: `80,000 + 25,000 + 25,000 = **$130,000**`'
        ],
        answer: 'In three days Corvane has found $130,000 of cash. Of that, $50,000 has been lost on the futures, and $80,000 is still in the account.' } },
      { table: { caption: 'The margin account day by day', head: ['Day', 'Futures price', 'Gain or loss', 'Balance before any call', 'Paid in', 'Closing balance'], rows: [
        ['0', '$2,500', '', '', '$80,000', '$80,000'],
        ['1', '$2,480', '−$10,000', '$70,000', '$0', '$70,000'],
        ['2', '$2,450', '−$15,000', '$55,000', '$25,000', '$80,000'],
        ['3', '$2,400', '−$25,000', '$55,000', '$25,000', '$80,000']
      ] } },
      { trap: 'A margin call restores the balance to the **initial** margin, not to the maintenance margin. On day 2 the answer is $25,000, not the $5,000 that would only reach $60,000.' },
      { h3: 'Why this can break a sound hedge' },
      { p: 'Is Corvane poorer? Not really. If the alloy has fallen by about the same $100 a tonne, its future purchase is about $50,000 cheaper. But that saving comes in three months. If Corvane cannot pay the call, its broker closes the position. The loss then becomes final and the hedge is gone, just before prices may turn back up.' },
      { p: 'Liquidity risk has a second form. A user may want to leave a contract early and find few buyers, so it must accept a poor price. This is common with made-to-measure forwards and swaps, and even busy markets can thin out in a crisis.' },
      { p: 'A user can prepare for both forms before the hedge begins.' },
      { list: [
        '**Keep a cash reserve or bank line** sized for a bad run of losses, not an average one.',
        '**Use a forward without daily settlement**, if the dealer agrees. That removes the daily calls but brings back the risk that the other side fails.',
        '**Test the plan** by asking how much cash a 20% move would need this week.'
      ] },
      { key: 'Liquidity risk is about timing: a hedge can be right overall and still fail if the user cannot meet the cash calls before the hedged gain arrives.' }
    ] },

    { id: 'counterparty-systemic', h: 'Risks four and five: when the other side fails, and when it spreads', q: 'What if the party who owes you cannot pay, and others were counting on you?',
      link: 'Daily margin is a nuisance, so why does it exist? Because without it you depend on the other side’s promise. This section is about that promise breaking, first for one user and then for the whole system.',
      los: [0], blocks: [
      { h3: 'Counterparty credit risk' },
      { p: 'The party on the other side of your contract is your **counterparty**. A derivative is a promise, and promises are only as good as the person who makes them. You face a loss from a failure only when two things are true at once: the contract is worth something to you, and the counterparty cannot pay.' },
      { def: ['Counterparty credit risk', 'The risk that the other party to a derivative fails to meet its obligations when the contract has positive value to you.'] },
      { worked: { title: 'Worked example: Corvane’s bank fails', setup: 'Corvane has sold €2,000,000 forward at $1.10. On the settlement date the euro is at $1.04 and the bank has collapsed. No collateral was posted. Corvane later recovers 25% of what it is owed.',
        steps: [
          'Value of the forward to Corvane: `(1.10 − 1.04) × 2,000,000 = $120,000`',
          'Amount recovered: `0.25 × 120,000 = $30,000`',
          'Credit loss: `120,000 − 30,000 = **$90,000**`',
          'Corvane sells its euros in the market for $2,080,000, so it ends with `2,080,000 + 30,000 = **$2,110,000**` instead of $2,200,000'
        ],
        answer: 'The loss is $90,000, not the €2,000,000 face amount of the contract. Corvane still has its euros. What it lost is the benefit of the better rate.' } },
      { p: 'Had the euro been at $1.16, the contract would have been worth $120,000 to the bank, and the bank’s failure would have cost Corvane nothing. Notice the cruelty of the first case. The hedge was lost exactly when it was needed.' },
      { h3: 'Who carries the risk in each contract' },
      { table: { caption: 'Credit risk by type of contract', head: ['Contract', 'Who can be hurt by a default', 'Why'], rows: [
        ['Forward or swap, private', 'Either side', 'The value can swing in favour of either one'],
        ['Option, private', 'The buyer only', 'The seller has already been paid; the buyer owes nothing more'],
        ['Futures or cleared contract', 'Very small for users', 'A clearing house stands in the middle and collects margin daily']
      ] } },
      { trap: 'Once the premium has been paid, the seller of an option faces no counterparty credit risk from the buyer. Exam options often reverse this. The seller’s risk is that the price moves against it, which is market risk.' },
      { p: 'Users cut this risk in three ways. They ask for **collateral**, which is cash or securities handed over as the contract gains value. They choose strong counterparties and limit the amount with each. Or they use a **clearing house** (a central counterparty), which becomes the buyer to every seller and the seller to every buyer.' },
      { tip: 'The two risks pull against each other. Daily margin lowers credit risk and raises liquidity risk. No margin does the reverse. If a question removes one, look for the other.' },
      { h3: 'From one failure to many: systemic risk' },
      { p: 'Now add up thousands of such promises. Bank A counts on Bank B, which counts on Fund C. If Fund C used too much leverage and fails, B may be unable to pay A. Everyone rushes to sell and to raise cash at the same time, prices drop, and more margin is called. This is **systemic risk**, also described as **destabilisation**.' },
      { eg: 'One car braking hard is a small matter. On a crowded motorway where every driver follows too closely, the same tap on the brakes causes a pile-up. Leverage is following too closely.' },
      { def: ['Systemic risk', 'The risk that trouble at one or a few firms spreads through the financial system and damages firms and markets that had nothing to do with the original loss.'] },
      { fig: { type: 'flow', title: 'How one loss can spread', steps: [['High leverage', 'A large user takes big positions with little cash'], ['Sharp price move', 'Losses are larger than its capital'], ['Default', 'It cannot pay its counterparties'], ['Forced selling', 'They sell assets to raise cash and meet margin calls'], ['Wider stress', 'Prices fall further and healthy firms are hit']] } },
      { p: 'The global financial crisis of 2008 is the standard case. The insurer AIG had sold a great deal of credit protection through credit default swaps, could not meet the collateral calls that followed, and was rescued by the US authorities. In 2009 the G20 countries agreed that standardised private derivatives should go through central clearing. Rules on margin and reporting were tightened as well.' },
      { trap: 'Central clearing does not remove systemic risk. It reduces the chain of private promises, but it gathers the risk in the clearing house, which must itself be strong. In a crisis its margin calls can also drain cash from many users at once.' },
      { h3: 'All the risks together' },
      { table: { caption: 'The risks of derivatives at a glance', head: ['Risk', 'The problem in one line', 'Clue in a question'], rows: [
        ['Speculation and leverage', 'Small moves cause large losses on little cash', 'Margin is a small part of the value controlled'],
        ['Lack of transparency', 'Others cannot see or understand the position', 'Complex structure, surprise loss'],
        ['Basis risk', 'Hedge and exposure move by different amounts', 'Different underlying, date or size'],
        ['Liquidity risk', 'Cash is due before the hedged gain arrives', 'Margin call, forced closing'],
        ['Counterparty credit risk', 'The other side cannot pay what it owes you', 'Private contract, default'],
        ['Systemic risk', 'Failure spreads through the system', 'Many firms, contagion, regulation']
      ] } },
      { key: 'You lose from a default only when the contract has positive value to you; systemic risk is what happens when such failures spread, which is why regulators push for clearing and margin.' }
    ] },

    { id: 'issuers', h: 'Why companies hedge, and the accounting problem it creates', q: 'If a hedge works, why might it still make profits look jumpy?',
      link: 'You now know what derivatives offer and what they threaten. We return to Corvane’s boardroom, where a hedge has to make sense in practice and also in the published accounts.',
      los: [1], blocks: [
      { h3: 'What an issuer wants from a hedge' },
      { p: 'Corvane’s owners are not paying it to guess currencies. They want steady cash flows, so that wages, interest and new projects can be planned. Steadier results can also mean cheaper borrowing. So an issuer usually starts with an exposure it already has and looks for the derivative that cancels it.' },
      { list: [
        '**Sales or costs in a foreign currency**: hedge with currency forwards or options.',
        '**Raw materials to buy or finished goods to sell**: hedge with commodity futures, forwards or swaps.',
        '**Debt with floating or fixed interest**: change its nature with an interest rate swap.',
        '**A business owned abroad**: hedge with currency forwards or currency swaps.'
      ] },
      { h3: 'The timing mismatch in the accounts' },
      { p: 'Under both main sets of accounting rules (IFRS and US GAAP), a derivative sits on the balance sheet at **fair value**, its current market value. This is also called marking to market. Unless a special treatment applies, each change in that value goes straight into profit. The thing being hedged is often treated differently. A sale that has not happened yet is not in the accounts at all.' },
      { p: 'Follow Corvane’s euro hedge through a year end. It sold €2,000,000 forward at $1.10 on 1 November for delivery of the bikes on 31 January. On 31 December, the end of its financial year, the forward rate for that date has risen to $1.13. On 31 January the euro is at $1.16.' },
      { worked: { title: 'Worked example: one hedge across two financial years', setup: 'Show Corvane’s profit effect in each year if every change in the forward’s value goes straight to profit. Ignore discounting over the last month, as it is tiny.',
        steps: [
          'Value of the forward on 31 December: `(1.10 − 1.13) × 2,000,000 = −$60,000`, reported as a loss in year 1',
          'Final value on 31 January: `(1.10 − 1.16) × 2,000,000 = −$120,000`',
          'Further loss in year 2: `−120,000 − (−60,000) = −$60,000`',
          'Sale recorded in year 2 at the spot rate: `2,000,000 × 1.16 = $2,320,000`',
          'Year 2 total: `2,320,000 − 60,000 = **$2,260,000**`',
          'Both years together: `−60,000 + 2,260,000 = $2,200,000`'
        ],
        answer: 'Over the two years Corvane earns the $2,200,000 it locked in. But year 1 shows an odd $60,000 loss and year 2 looks $60,000 too good. The hedge reduced risk and made reported profit less steady.' } },
      { h3: 'The idea of hedge accounting' },
      { p: 'Accounting rules offer a way out. If the company meets strict conditions, it may report the derivative and the hedged item so that their effects meet in profit in the same period. This is **hedge accounting**.' },
      { def: ['Hedge accounting', 'A special treatment that matches the timing of gains and losses on a hedging derivative with those on the item it hedges, so that reported profit reflects the hedge as a whole.'] },
      { p: 'One tool it uses is **other comprehensive income (OCI)**. OCI is a part of the accounts where certain gains and losses wait outside profit. They are recorded in equity on the balance sheet, and some of them move into profit later. It is a waiting room for results whose moment has not come.' },
      { table: { caption: 'Corvane’s euro hedge with and without hedge accounting', head: ['', 'Year 1 profit', 'Year 1 OCI', 'Year 2 profit'], rows: [
        ['Without hedge accounting', '−$60,000', '$0', '$2,260,000'],
        ['With hedge accounting', '$0', '−$60,000', '$2,200,000']
      ] } },
      { p: 'The $60,000 loss waits in OCI at the end of year 1 and joins the sale in year 2, where it belongs. To earn this treatment, a hedge must pass three tests.' },
      { list: [
        '**Named at the start**: the hedge, the hedged item and the goal must be written down when the hedge begins, not afterwards.',
        '**Closely matched**: size, dates and underlying must fit well enough for the derivative to offset the risk.',
        '**Checked over time**: the company must keep showing that the hedge works.'
      ] },
      { trap: 'Hedge accounting does not change the cash flows or the economic risk. It only changes when gains and losses appear in profit. It is also a choice: a company may hedge without it and accept bumpier earnings.' },
      { p: 'The "closely matched" test explains a habit you will meet again. Issuers often choose private forwards and swaps made to fit, because a standard futures contract with basis risk may match too loosely.' },
      { key: 'Derivatives are carried at fair value, which can upset reported profit even when the hedge works; hedge accounting lets a well-matched hedge and its hedged item reach profit together.' }
    ] },

    { id: 'cash-flow-hedge', h: 'Cash flow hedges: steadying money that will move in the future', q: 'How does a company fix a future payment or receipt that it cannot predict?',
      link: 'Hedge accounting comes in three kinds, one for each kind of thing at risk. The first is the kind you have already seen with the euro sale: a future cash amount that is uncertain.',
      los: [1], blocks: [
      { h3: 'The idea: the amount is unknown today' },
      { p: 'Ask one question: does the amount of cash change when the market moves? Corvane’s €2,000,000 will become an unknown number of dollars. The interest on a floating-rate loan is unknown until each rate is set. In both cases a derivative can swap the unknown amount for a known one.' },
      { eg: 'A household that switches from a variable electricity tariff to a fixed one has made a cash flow hedge. The bill stops moving with the market. It may end up paying more than its neighbours, but it knows the number in advance.' },
      { def: ['Cash flow hedge', 'A hedge of uncertain future cash flows from a floating-rate item or a likely future transaction. The derivative absorbs the changes so that the total cash flow is steady.'] },
      { h3: 'Turning floating interest into fixed' },
      { p: 'Corvane has a $50,000,000 bank loan. Each year it pays the **market reference rate (MRR)**, a published short-term rate that changes with the market, plus 1.5%. If MRR jumps, so does the interest bill. It enters an interest rate swap on $50,000,000 in which it **pays 4.0% fixed and receives MRR**.' },
      { p: 'Add up the pieces. It pays MRR + 1.5% to the bank. It receives MRR from the swap, which cancels the MRR it owes. It pays 4.0% on the swap. What is left is `1.5% + 4.0% = 5.5%`, whatever MRR does.' },
      { worked: { title: 'Worked example: the hedged interest bill at three levels of MRR', setup: 'Loan and swap are both $50,000,000 with annual payments. Find the total cost if MRR is 2%, 4% or 7%.',
        steps: [
          'MRR 2%: loan interest `50,000,000 × 0.035 = $1,750,000`; swap `50,000,000 × (0.02 − 0.04) = −$1,000,000`, a payment; total cost `1,750,000 + 1,000,000 = **$2,750,000**`',
          'MRR 4%: loan interest `50,000,000 × 0.055 = $2,750,000`; swap nets to zero; total cost **$2,750,000**',
          'MRR 7%: loan interest `50,000,000 × 0.085 = $4,250,000`; swap `50,000,000 × (0.07 − 0.04) = $1,500,000`, received; total cost `4,250,000 − 1,500,000 = **$2,750,000**`'
        ],
        answer: 'The bill is 5.5% of $50,000,000, or $2,750,000, every year. The floating loan now behaves like a fixed-rate loan.' } },
      { fig: { type: 'line', title: 'Corvane’s yearly interest cost with and without the swap', x: 'MRR for the year (%)', y: 'Interest cost ($ million)', yMin: 1, series: [
        { name: 'Loan alone', pts: [[2, 1.75], [4, 2.75], [7, 4.25]] },
        { name: 'Loan plus swap', pts: [[2, 2.75], [4, 2.75], [7, 2.75]] }
      ] } },
      { h3: 'Other cash flow hedges, and where the gains go' },
      { list: [
        '**A currency forward on a planned sale or purchase**, such as the €2,000,000.',
        '**Commodity futures on a planned purchase**, such as the 500 tonnes of aluminium.',
        '**A currency swap on foreign-currency debt**, which turns euro interest and repayment into known dollar amounts.'
      ] },
      { p: 'In the accounts, the change in the derivative’s value waits in OCI for the part that works as a hedge. It moves to profit when the hedged cash flow itself reaches profit. That is what the table in the last section showed.' },
      { trap: 'Direction matters. A borrower with **floating** debt who fears rising rates must **pay fixed** and receive floating. Receiving fixed would double its exposure instead of removing it.' },
      { key: 'A cash flow hedge replaces uncertain future cash with a steady amount: floating debt with a pay-fixed swap, or a future currency or commodity trade with a forward or futures.' }
    ] },

    { id: 'fair-value-hedge', h: 'Fair value hedges: protecting the value of something already held', q: 'What if the cash is fixed, but its value keeps changing?',
      link: 'A pay-fixed swap made uncertain cash certain. Now turn the problem over. When the cash amounts are already fixed, it is the value of the item that moves, and it needs the opposite hedge.',
      los: [1], blocks: [
      { h3: 'The idea: the item exists, and its value moves' },
      { p: 'Some items are already on the balance sheet with known cash flows or a known quantity. Think of a fixed-rate bond that the company has issued, or metal in the warehouse. No future amount is in doubt. What moves is the market value. A fair value hedge uses a derivative whose value moves the other way.' },
      { eg: 'You own a classic car and fear that prices will drop before you sell it. Your problem is not a future bill. It is the falling value of something in your garage today.' },
      { def: ['Fair value hedge', 'A hedge of changes in the fair value of an asset or liability that the company already has, or has firmly committed to. Gains on the derivative offset losses on the item, and the other way round.'] },
      { h3: 'Fixed-rate debt' },
      { p: 'Corvane has issued a $50,000,000 bond with 3 years left and a 5% annual coupon. The market rate for it is 5%, so it is worth exactly $50,000,000. If market rates fall, those fixed coupons become expensive to owe and the bond’s value rises. For a borrower, a debt that rises in value is a loss.' },
      { p: 'So Corvane enters a swap in which it **receives 5% fixed and pays MRR**, on the same $50,000,000 for the same 3 years. (To keep the sums short, the swap’s fixed rate is set equal to the bond’s 5%.) If rates fall, the right to receive 5% becomes more valuable and makes up for the loss on the debt.' },
      { worked: { title: 'Worked example: market rates fall from 5% to 4%', setup: 'Assume the 4% rate applies to every year and to both the bond and the swap. Find the change in the value of the debt and of the swap.',
        steps: [
          'Yearly coupon: `50,000,000 × 0.05 = $2,500,000`',
          'Year 1: `2,500,000 ÷ 1.04 = $2,403,846`',
          'Year 2: `2,500,000 ÷ 1.04² = $2,311,391`',
          'Year 3, coupon and face value: `52,500,000 ÷ 1.04³ = $46,672,309`',
          'Value of the debt: `2,403,846 + 2,311,391 + 46,672,309 = $51,387,546`, so Corvane owes **$1,387,546** more',
          'Swap: Corvane receives 5% when a new swap would pay only 4%, an advantage of `50,000,000 × 0.01 = $500,000` a year',
          'Value of that advantage: `500,000 ÷ 1.04 + 500,000 ÷ 1.04² + 500,000 ÷ 1.04³ = **$1,387,546**`'
        ],
        answer: 'The debt costs Corvane $1,387,546 more in value terms and the swap is worth $1,387,546 to it. The two cancel, so the net value is unchanged.' } },
      { tip: 'Calculator check for the debt: enter 3 for N, 4 for I/Y, 2,500,000 for PMT and 50,000,000 for FV, then compute PV. The screen shows −51,387,546; the sign only means that the cash flows run in opposite directions.' },
      { p: 'What does Corvane pay each year now? It owes 5% on the bond, receives 5% on the swap and pays MRR. The net is MRR. Its fixed debt has become floating debt. That is the price of a steady value: the cash payments now move with the market.' },
      { h3: 'Inventory' },
      { p: 'The same idea works for goods. Suppose Corvane has 300 tonnes of standard aluminium in stock and fears a price fall. It sells futures. If the metal drops from $2,500 to $2,350 a tonne, the stock loses value and the short futures gain.' },
      { worked: { title: 'Worked example: hedging metal in the warehouse', setup: 'Corvane sells 12 contracts of 25 tonnes at $2,500. Both the metal and the futures price fall to $2,350.',
        steps: [
          'Tonnes covered: `12 × 25 = 300`, equal to the stock',
          'Change in the value of the stock: `(2,350 − 2,500) × 300 = −$45,000`',
          'Gain on the short futures: `(2,500 − 2,350) × 300 = $45,000`',
          'Net change: `−45,000 + 45,000 = **$0**`'
        ],
        answer: 'The stock was worth $45,000 less and the futures made it up. Because the stock is standard metal, there was no basis risk in this case.' } },
      { p: 'In the accounts, both sides go to profit in the same period. The change in the derivative and the change in the hedged item (for the risk being hedged) are recorded together, so they offset. Nothing has to wait in OCI.' },
      { trap: 'Match the swap to the debt. **Floating** debt with a **pay-fixed** swap is a cash flow hedge. **Fixed** debt with a **receive-fixed** swap is a fair value hedge. Swapping these two is the easiest mistake to make in this chapter.' },
      { key: 'A fair value hedge protects the value of an existing asset or liability: fixed-rate debt with a receive-fixed swap, or inventory with short futures.' }
    ] },

    { id: 'net-investment-hedge', h: 'Net investment hedges: a business owned abroad', q: 'How do you protect the value of a whole company in another currency?',
      link: 'You can now hedge a future cash flow and a single item on the balance sheet. One exposure is left, and it is larger than both: a foreign subsidiary whose whole worth is measured in another currency.',
      los: [1], blocks: [
      { h3: 'The exposure' },
      { p: 'Corvane owns a factory company in Germany. A company owned like this is a **subsidiary**. Its assets minus its debts, called its **net assets**, are €40,000,000. At each year end Corvane translates that figure into dollars for its group accounts. If the euro has fallen, the same factory is worth fewer dollars, though nothing at the factory has changed.' },
      { eg: 'You own a holiday home abroad. The roof is sound and the neighbours are the same, but your home currency has strengthened. Told in your own money, you are poorer.' },
      { def: ['Net investment hedge', 'A hedge of the currency risk in a company’s equity stake in a foreign operation. A foreign currency derivative, or debt in that currency, offsets the change in the translated value.'] },
      { h3: 'The hedge' },
      { p: 'Corvane is long euros through the subsidiary, so it needs a position that gains when the euro falls. It can sell euros forward, use a currency swap in which it owes euros, or simply borrow in euros. Debt in euros shrinks in dollars at the same time as the factory does.' },
      { worked: { title: 'Worked example: the euro falls from $1.10 to $1.02', setup: 'Net assets are €40,000,000. Corvane has sold €40,000,000 forward at $1.10. Assume the forward ends at the year end.',
        steps: [
          'Value of the net assets at the start: `40,000,000 × 1.10 = $44,000,000`',
          'Value at the end: `40,000,000 × 1.02 = $40,800,000`',
          'Translation loss: `40,800,000 − 44,000,000 = −$3,200,000`',
          'Gain on the forward: `(1.10 − 1.02) × 40,000,000 = $3,200,000`',
          'Net effect on Corvane’s equity: `−3,200,000 + 3,200,000 = **$0**`'
        ],
        answer: 'The gain on the forward covers the translation loss. In practice many companies hedge only part of the investment, because a full hedge can be costly and the factory may not be sold for decades.' } },
      { p: 'In the accounts, the translation loss does not go through profit. It goes to OCI and builds up in equity. The gain or loss on the hedge goes to the same place, so the two meet there. Both stay until the foreign business is sold.' },
      { h3: 'A liquidity problem hidden inside' },
      { p: 'Remember liquidity risk. The translation gain or loss is only on paper, but the forward settles in cash. Suppose the euro rises to $1.20 instead. The factory is worth `0.10 × 40,000,000 = $4,000,000` more on paper, while Corvane must pay $4,000,000 in real money on the forward. This is one reason that companies often prefer to borrow in euros, which needs no settlement when the rate moves.' },
      { h3: 'The three hedges in one table' },
      { table: { caption: 'Telling the three hedge types apart', head: ['', 'Cash flow hedge', 'Fair value hedge', 'Net investment hedge'], rows: [
        ['What is at risk', 'Amount of future cash', 'Value of an existing item', 'Translated value of a foreign business'],
        ['Typical item', 'Floating debt, planned sale or purchase', 'Fixed-rate debt, inventory', 'Foreign subsidiary’s net assets'],
        ['Typical derivative', 'Pay-fixed swap, currency forward, commodity futures', 'Receive-fixed swap, commodity futures', 'Currency forward or currency swap'],
        ['Corvane’s example', '$50 million loan at MRR + 1.5%', '$50 million 5% bond', '€40 million German factory'],
        ['Hedge gains and losses go to', 'OCI, then profit with the hedged cash flow', 'Profit, together with the hedged item', 'OCI, until the business is sold']
      ] } },
      { trap: 'A subsidiary’s **net assets** call for a net investment hedge. A planned **sale** in the same currency calls for a cash flow hedge. The words "foreign subsidiary" alone do not settle it: check whether the question is about equity value or about a payment.' },
      { tip: 'Three questions sort any hedge. Is the cash amount uncertain? Cash flow. Is the value of something already held uncertain? Fair value. Is it the equity in a foreign business? Net investment.' },
      { key: 'A net investment hedge uses a currency forward, currency swap or foreign debt to offset the change in the home-currency value of a foreign business.' }
    ] },

    { id: 'investors-replicate', h: 'Investors: copying a position without buying the asset', q: 'Can cash plus a contract behave exactly like shares?',
      link: 'Corvane began with a risk it did not want. Larkfield, our pension fund, often begins with the opposite: an exposure it wants and does not have. Copying that exposure is the simplest investor use, so it comes first.',
      los: [1], blocks: [
      { h3: 'What an investor wants' },
      { p: 'An investor is paid for taking the right risks, so it does not aim to cancel them all. It asks whether it has the exposure it wants, in the right amount, at the lowest cost. Derivatives help in three ways: to **replicate** a position in the cash market, to **hedge** a portfolio, and to **change or add** exposures. This section covers the first.' },
      { def: ['Replication (synthetic position)', 'Combining a derivative with cash so that the pair has the same payoff as owning the underlying asset.'] },
      { eg: 'You want the experience of owning a car for a year. You can buy one, or you can lease one and leave your savings in the bank. If the lease is fairly priced, you end the year in about the same place either way.' },
      { h3: 'Cash plus futures equals shares' },
      { p: 'Larkfield receives $30,000,000 of new pension contributions today. Choosing shares carefully will take three months. Meanwhile the money would sit in cash, and the market might rise without it. So the fund keeps the cash earning interest and buys index futures. This is called **equitising cash**.' },
      { p: 'One detail makes the copy exact. The buyer of futures pays later and earns interest on the cash in the meantime. A fair futures price takes that benefit back by being higher than the index by the same interest. The next chapter proves this. Here it is enough to see it work.' },
      { worked: { title: 'Worked example: three months of synthetic shares', setup: 'The index is at 5,000. Cash earns 4% a year. The three-month futures price is 5,049.267, which is 5,000 grown at 4% for a quarter of a year. Dividends are ignored. The multiplier is $50, so 120 contracts cover the $30,000,000. After three months the index is at 5,200.',
        steps: [
          'Interest factor for three months: `1.04^0.25 = 1.0098534`',
          'Cash grows to `30,000,000 × 1.0098534 = $30,295,602`',
          'At expiry the futures settle at the index level, so the gain per contract is `(5,200 − 5,049.267) × 50 = $7,536.65`',
          'Gain on 120 contracts: `120 × 7,536.65 = $904,398`',
          'Total: `30,295,602 + 904,398 = **$31,200,000**`',
          'Compare buying the shares: `30,000,000 × 5,200 ÷ 5,000 = **$31,200,000**`'
        ],
        answer: 'The two routes end at the same amount. The fund had full market exposure from the first day, paid little to trade, and can sell the futures bit by bit as it buys the real shares.' } },
      { p: 'The copy works in a falling market too. If the index had dropped to 4,800, both routes would have ended at $28,800,000. Replication copies losses as faithfully as gains.' },
      { fig: { type: 'flow', title: 'How Larkfield puts new money to work', steps: [['Day 1', 'The $30,000,000 arrives and earns interest'], ['Same day', 'Buy 120 index futures: full exposure at once'], ['Over 3 months', 'Choose and buy shares step by step'], ['Alongside', 'Sell futures as the shares replace them'], ['End', 'Only shares are left']] } },
      { trap: 'The futures gain alone does not match the return on the shares. Replication needs the futures **and** the cash invested at the risk-free rate. If a question leaves out the interest, the copy looks as if it falls short.' },
      { h3: 'Where else replication helps' },
      { list: [
        '**Hard-to-buy markets**: a fund may use a swap or futures where buying local shares is slow, costly or limited.',
        '**Commodities**: futures give exposure to a metal or a crop without a warehouse.',
        '**Bonds**: bond futures give interest rate exposure in one trade instead of dozens of issues.'
      ] },
      { key: 'Cash invested at the risk-free rate plus a long futures position replicates owning the asset, which lets an investor gain exposure at once and cheaply.' }
    ] },

    { id: 'investors-change', h: 'Investors: hedging a portfolio and changing its shape', q: 'How can a fund change its risk without selling what it owns?',
      link: 'Futures gave Larkfield an exposure it did not have. Used the other way, they take away or reshape an exposure it already has, and options can bend it.',
      los: [1], blocks: [
      { h3: 'Turning exposure down for a while' },
      { p: 'A few months later Larkfield holds $200,000,000: 60% in shares that track the Meridian 500 and 40% in bonds. The trustees are nervous and want shares at 50% until the summer. Selling $20,000,000 of shares and buying them back later means two rounds of trading costs. Selling index futures does the same job without touching the shares.' },
      { eg: 'A dimmer switch changes the light in the room without changing the bulb. Futures are the dimmer. The portfolio is the bulb.' },
      { worked: { title: 'Worked example: moving from 60% to 50% in shares', setup: 'The index is at 5,000 and one contract is worth $250,000. After the trade the index falls 10% to 4,500. For simplicity, treat the futures price as equal to the index and assume that the bonds do not move.',
        steps: [
          'Shares now: `0.60 × 200,000,000 = $120,000,000`. Target: `0.50 × 200,000,000 = $100,000,000`',
          'Exposure to remove: `120,000,000 − 100,000,000 = $20,000,000`',
          'Contracts to sell: `20,000,000 ÷ 250,000 = **80**`',
          'Loss on the shares: `120,000,000 × 0.10 = $12,000,000`',
          'Gain on the short futures: `80 × (5,000 − 4,500) × 50 = $2,000,000`',
          'Net loss: `12,000,000 − 2,000,000 = **$10,000,000**`'
        ],
        answer: 'The fund lost $10,000,000, which is exactly 10% of $100,000,000. It behaved like a 50% share portfolio although it still owned 60%.' } },
      { p: 'The same trick works in every direction. Buying futures raises exposure. Selling share futures and buying bond futures moves a fund from shares towards bonds in minutes. When a manager uses derivatives like this on top of an existing portfolio, it is often called an **overlay**.' },
      { h3: 'Changing interest rate and currency exposure' },
      { list: [
        '**Interest rate risk**: a receive-fixed swap or long bond futures makes a bond portfolio more sensitive to rates (it raises its **duration**). A pay-fixed swap or short bond futures makes it less sensitive.',
        '**Currency risk**: a fund that owns foreign shares can sell the currency forward. It keeps the shares and drops the currency.',
        '**Credit risk**: buying protection with a credit default swap reduces exposure to an issuer’s default without selling its bonds.'
      ] },
      { h3: 'Bending the payoff with options' },
      { p: 'Short futures reduce losses and gains alike. If the trustees want protection and still want to share in a rise, they buy puts, as Corvane did with the euro. Holding an asset together with a put on it is called a **protective put**.' },
      { worked: { title: 'Worked example: a floor under the shares', setup: 'Larkfield buys index puts for its $120,000,000 of shares. The strike is 4,750, the premium is 75 index points and the multiplier is $50. Find the value of shares plus puts if the index ends at 4,000 and if it ends at 5,500. Ignore interest on the premium.',
        steps: [
          'Contracts: `120,000,000 ÷ 250,000 = 480`',
          'Premium: `480 × 75 × 50 = $1,800,000`, which is `1,800,000 ÷ 120,000,000 = 1.5%` of the shares',
          'Index 4,000: the shares are worth `120,000,000 × 4,000 ÷ 5,000 = $96,000,000`',
          'Puts pay `480 × (4,750 − 4,000) × 50 = $18,000,000`',
          'Total: `96,000,000 + 18,000,000 − 1,800,000 = **$112,200,000**`',
          'Index 5,500: the shares are worth `120,000,000 × 5,500 ÷ 5,000 = $132,000,000` and the puts expire',
          'Total: `132,000,000 − 1,800,000 = **$130,200,000**`'
        ],
        answer: 'However far the index falls, the fund keeps at least $112,200,000. If the market rises, it gives up only the premium.' } },
      { fig: { type: 'line', title: 'Larkfield’s $120 million of shares with and without puts', x: 'Index level at expiry', y: 'Value ($ million)', yMin: 90, series: [
        { name: 'Shares alone', pts: [[4000, 96], [4750, 114], [5500, 132]] },
        { name: 'Shares plus puts', pts: [[4000, 112.2], [4750, 112.2], [5500, 130.2]] }
      ] } },
      { p: 'Investors also use options to add a view or some income. Selling a call on shares already owned (a **covered call**) earns a premium and gives up gains above the strike. Buying a call and a put together profits from a large move in either direction, so it is a view on volatility and not on direction.' },
      { trap: 'Short futures and long puts both protect against a fall, but they are not equal. Futures cost no premium and give up the gains. Puts cost a premium and keep the gains. Look at whether the question lets the investor keep the upside.' },
      { key: 'Investors sell or buy derivatives over an existing portfolio to change its share, bond, currency or credit exposure quickly, and use options when they want to limit losses and keep gains.' }
    ] },

    { id: 'compare', h: 'Issuers and investors compared', q: 'Same contracts, so what is really different?',
      link: 'You have watched Corvane and Larkfield use the same handful of contracts. The last step is to set them against each other, because the exam outcome asks for that comparison in so many words.',
      los: [1], blocks: [
      { h3: 'The difference in one idea' },
      { p: 'An issuer starts from a business and wants less of a risk that came with it. An investor starts from a portfolio goal and wants the right amount of a risk that it is paid to take. Almost every other difference follows from that: what they hedge, which contracts they pick and how much the accounting matters.' },
      { eg: 'A taxi firm and a car collector may both insure a vehicle. The firm wants to be sure it can work tomorrow. The collector is managing the value of a collection. The paper is alike and the purpose is not.' },
      { table: { caption: 'Issuers and investors compared, feature by feature', head: ['Feature', 'Issuers (Corvane)', 'Investors (Larkfield)'], rows: [
        ['Main aim', 'Reduce risk to cash flow, value and equity from the business', 'Reach a target exposure and improve return for the risk taken'],
        ['Typical uses', 'Cash flow, fair value and net investment hedges', 'Replicate a cash position, hedge a portfolio, change or add exposure'],
        ['Taking on new risk', 'Rare, and usually against policy', 'Common, within the fund’s rules'],
        ['Preferred contracts', 'Often private (OTC) forwards and swaps made to fit', 'Often exchange-traded futures and options, plus swaps'],
        ['Why those', 'An exact match of size and date, which hedge accounting needs', 'Low cost, liquidity and freedom to change often'],
        ['How long they hold', 'Usually until the hedged item ends', 'Often short, adjusted as views change'],
        ['Hedge accounting', 'Important, because reported earnings matter', 'Less important, because most portfolios are already reported at market value']
      ] } },
      { h3: 'Why accounting matters to one and not the other' },
      { p: 'Think back to the timing mismatch. It arises because the derivative is marked to market and the hedged item is not. An investment fund usually marks **everything** to market each day: shares, bonds and derivatives. The gain on the hedge and the loss on the shares appear on the same day in any case, so the special treatment solves a problem that the fund does not have.' },
      { h3: 'Why they choose different markets' },
      { p: 'Corvane needs exactly €2,000,000 on exactly 31 January. A private forward gives that. In return it accepts counterparty credit risk and a contract that is awkward to leave early. Larkfield wants roughly $30,000,000 of exposure, may change its mind next week and trades often. Futures suit it, and it accepts the margin calls and a little basis risk.' },
      { table: { caption: 'The choice of market is a choice of risks', head: ['Risk', 'Private forward or swap', 'Exchange-traded futures'], rows: [
        ['Basis risk', 'Low, made to fit', 'Higher, standard terms'],
        ['Counterparty credit risk', 'Higher, unless collateral is posted', 'Low, clearing house in the middle'],
        ['Cash calls', 'Few, if no collateral is agreed', 'Daily settlement'],
        ['Leaving early', 'Harder', 'Easy, by an opposite trade']
      ] } },
      { trap: 'These are tendencies, not rules. Issuers do use futures, mainly for commodities, and large investors use swaps heavily. Avoid any answer that says "only" or "never".' },
      { h3: 'One contract, two purposes' },
      { p: 'Take a receive-fixed interest rate swap. Corvane uses it as a fair value hedge of fixed-rate debt, which leaves it with floating interest payments. Larkfield uses it to add interest rate sensitivity to a bond portfolio when it expects rates to fall. The cash flows are identical. The purpose comes from what each already held.' },
      { fig: { type: 'sides', title: 'Questions to ask about any derivative in the exam', left: ['If the user is an issuer', ['Which business exposure came first?', 'Is it cash, value or a foreign business?', 'Does the contract match it closely?', 'Where do the gains appear in the accounts?']], right: ['If the user is an investor', ['What exposure does the fund want?', 'Is it copying, hedging or changing?', 'Must the upside be kept?', 'Is there cash for the margin calls?']] } },
      { tip: 'When a question describes a user in one line, underline the noun. "Manufacturer", "airline" or "borrower" points to an issuer and a hedge type. "Fund", "manager" or "portfolio" points to an investor and an exposure.' },
      { key: 'Issuers use well-matched, often private derivatives to hedge business risks and care about hedge accounting; investors use liquid contracts to copy, hedge and reshape market exposure.' }
    ] }
  ],
  recap: [
    'Derivatives move risk to those willing to hold it, without selling the asset or giving up the business.',
    'Forwards, futures and swaps fix an outcome; options limit the bad side, keep the good side and cost a premium.',
    'Derivative prices give forward-looking information, and options reveal implied volatility: the size of move expected, not its direction.',
    'Operational advantages are low trading costs, high liquidity, little cash up front and easy short positions, and they help markets correct mispricing.',
    'Implicit leverage turns a 3% move into a 60% gain or loss when margin is 5% of the contract value.',
    'Basis risk is a mismatch between hedge and exposure; the effective price is the futures price locked in plus the final basis.',
    'Liquidity risk is a mismatch in the timing of cash: a margin call restores the balance to the initial margin.',
    'Counterparty credit risk hurts only the side for whom the contract has positive value, and never the seller of a paid-up option.',
    'Systemic risk is the spread of failures; central clearing reduces it but concentrates risk in the clearing house.',
    'Derivatives are carried at fair value, so hedge accounting is needed to bring a hedge and its hedged item into profit together.',
    'Floating debt with a pay-fixed swap is a cash flow hedge; fixed debt with a receive-fixed swap is a fair value hedge.',
    'A net investment hedge protects the home-currency value of a foreign business with currency forwards, currency swaps or foreign debt.',
    'Investors use derivatives to replicate cash positions, to hedge portfolios and to change or add exposure.',
    'Issuers favour closely matched, often private contracts and care about hedge accounting; investors favour liquid, exchange-traded ones and already report at market value.'
  ],
  formulas: [
    ['Futures contracts needed', 'Number of contracts = Exposure wanted ÷ (Index futures price × Multiplier)'],
    ['Implicit leverage', 'Leverage = Position value ÷ Cash deposited'],
    ['Return on cash deposited', 'Return on cash = Leverage × Change in the underlying'],
    ['Basis', 'Basis = Spot price − Futures price'],
    ['Effective price of a futures hedge', 'Effective price = S_T − (F_T − F_0) = F_0 + (S_T − F_T)'],
    ['Margin call', 'Margin call = Initial margin − Balance']
  ],
  glossary: [
    ['Issuer', 'A company that issues shares or debt to pay for a business and mostly uses derivatives to hedge business risks.'],
    ['Exposure', 'How much someone gains or loses when a price or rate moves.'],
    ['Hedging', 'Taking a position that offsets a risk already held.'],
    ['Price discovery', 'Finding a fair price through trading, often first in derivative markets.'],
    ['Implied volatility', 'The volatility that is consistent with an option’s market price.'],
    ['Cash market', 'The market where the asset itself is bought and sold for immediate payment; also called the spot market.'],
    ['Implicit leverage', 'Leverage built into a derivative, because little cash controls a large position.'],
    ['Basis', 'The spot price of the hedged item minus the futures price.'],
    ['Basis risk', 'The risk that a hedge and the hedged item move by different amounts.'],
    ['Initial margin', 'The deposit paid when a futures position is opened.'],
    ['Maintenance margin', 'The level below which a margin balance must not fall without a top-up.'],
    ['Margin call', 'A demand to bring the margin balance back up to the initial margin.'],
    ['Liquidity risk', 'The risk that cash due on a derivative cannot be met because the hedged item pays at another time.'],
    ['Counterparty credit risk', 'The risk that the other party fails when the contract has positive value to you.'],
    ['Clearing house', 'A central counterparty that stands between buyers and sellers and collects margin.'],
    ['Systemic risk', 'The risk that failures spread through the financial system.'],
    ['Hedge accounting', 'A treatment that brings gains and losses on a hedge and on its hedged item into profit in the same period.'],
    ['Other comprehensive income (OCI)', 'Gains and losses recorded in equity outside profit, some of which move to profit later.'],
    ['Cash flow hedge', 'A hedge of uncertain future cash flows, such as floating interest or a planned foreign sale.'],
    ['Fair value hedge', 'A hedge of the value of an existing asset or liability, such as fixed-rate debt or inventory.'],
    ['Net investment hedge', 'A hedge of the home-currency value of a foreign operation’s equity.'],
    ['Market reference rate (MRR)', 'A published short-term interest rate used to set floating payments.'],
    ['Replication', 'Combining a derivative with cash to copy the payoff of owning an asset.'],
    ['Overlay', 'Derivatives used on top of an existing portfolio to change its exposure.'],
    ['Protective put', 'Holding an asset and a put on it, which sets a floor under its value.']
  ],
  checks: [
    ['2e6*1.04', '2,080,000'], ['2e6*1.1-2e6*1.04', '120,000'], ['2e6*1.16', '2,320,000'], ['2e6*1.1', '2,200,000'], ['0.02*2e6', '40,000'], ['2e6*(1.1-0.02)', '2,160,000'], ['2e6*(1.16-0.02)', '2,280,000'],
    ['Math.sqrt(1/12)', '0.288675'], ['20*Math.sqrt(1/12)', '5.77%'], ['0.2/Math.sqrt(12)', '0.0577350'], ['5000*0.2/Math.sqrt(12)', '288.7'], ['100*1.05', '105'], ['108-100*1.05', '3'],
    ['5000*50', '250,000'], ['30e6/(5000*50)', '120'], ['30e6*0.15/100', '45,000'], ['30e6/250000*20', '2,400'], ['30e6/250000*12500', '1,500,000'], ['1.5e6/30e6*100', '5%'],
    ['250000/12500', '20'], ['250000*0.03', '7,500'], ['250000*0.03/12500*100', '60%'], ['12500*0.03', '375'], ['12500*0.06', '750'], ['250000*0.06', '15,000'], ['250000*0.06/12500*100', '120%'], ['300000*0.05', '15,000'], ['300000-30000', '270,000'],
    ['0.06*6e6', '360,000'], ['0.06*(6e6-2e6)', '240,000'],
    ['2650-2500', '150'], ['500/25', '20'], ['500*2900', '1,450,000'], ['(2680-2500)*20*25', '90,000'], ['500*(2500+2900-2680)', '1,360,000'], ['2900-(2680-2500)', '2,720'], ['2900-2680', '220'], ['((2900-2650)-(2680-2500))*500', '35,000'], ['2900-2650', '250'], ['2680-2500', '180'], ['250-180', '70'], ['(2900-2650)*500', '125,000'],
    ['20*4000', '80,000'], ['20*3000', '60,000'], ['20*500', '10,000'], ['80000-20*500', '70,000'], ['80000-50*500', '55,000'], ['80000-(80000-50*500)', '25,000'], ['60000-55000', '5,000'], ['80000+2*25000', '130,000'], ['(2500-2400)*500', '50,000'], ['130000-(2500-2400)*500', '80,000'],
    ['0.25*0.06*2e6', '30,000'], ['0.75*0.06*2e6', '90,000'], ['2200000-90000', '2,110,000'],
    ['0.03*2e6', '60,000'], ['2e6*1.16-(0.06-0.03)*2e6', '2,260,000'],
    ['50e6*(0.02+0.015)', '1,750,000'], ['50e6*0.02', '1,000,000'], ['50e6*(0.015+0.04)', '2,750,000'], ['50e6*(0.07+0.015)', '4,250,000'], ['50e6*0.03', '1,500,000'],
    ['50e6*0.05', '2,500,000'], ['2.5e6/1.04', '2,403,846'], ['2.5e6/1.04**2', '2,311,391'], ['52.5e6/1.04**3', '46,672,309'], ['2.5e6*(1-1.04**-3)/0.04+50e6*1.04**-3', '51,387,546'], ['5e5*(1-1.04**-3)/0.04', '1,387,546'], ['50e6*0.01', '500,000'],
    ['300/25', '12'], ['150*300', '45,000'],
    ['40e6*1.1', '44,000,000'], ['40e6*1.02', '40,800,000'], ['40e6*0.08', '3,200,000'], ['40e6*(1.2-1.1)', '4,000,000'],
    ['5000*1.04**0.25', '5,049.267'], ['1.04**0.25', '1.0098534'], ['30e6*1.04**0.25', '30,295,602'], ['(5200-5000*1.04**0.25)*50*120', '904,398'], ['(5200-5049.267)*50', '7,536.65'], ['30e6*5200/5000', '31,200,000'], ['30e6*4800/5000', '28,800,000'],
    ['0.6*200e6', '120,000,000'], ['0.5*200e6', '100,000,000'], ['0.1*200e6', '20,000,000'], ['0.1*200e6/250000', '80'], ['0.1*120e6', '12,000,000'], ['0.1*20e6', '2,000,000'], ['0.1*100e6', '10,000,000'],
    ['120e6/250000', '480'], ['480*75*50', '1,800,000'], ['75/5000*100', '1.5%'], ['120e6*0.8', '96,000,000'], ['750/5000*120e6', '18,000,000'], ['120e6*(4750-75)/5000', '112,200,000'], ['120e6*1.1', '132,000,000'], ['120e6*(5500-75)/5000', '130,200,000'], ['120*4750/5000', '114']
  ]
});
