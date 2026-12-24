/* Level I Derivatives, Learning Module 4: Arbitrage, Replication, and the Cost of Carry in Pricing Derivatives.
   Original teaching text written for this site. */
LESSON('r1-deriv-04', {
  minutes: 75,
  why: 'A derivative has no price of its own: its price is worked out from the asset underneath it. This chapter teaches the three ideas that do the work. Arbitrage says that the same future cash must cost the same today, replication builds a derivative out of an asset and a loan, and the cost of carry explains the gap between today’s price and a price agreed for later. Every pricing chapter that follows, from forwards and futures to swaps and options, uses these ideas again.',
  before: ['r1-deriv-02', 'r1-quant-01', 'r1-econ-08'],
  outcomes: [
    'Explain how arbitrage and replication are used to price derivatives: why equal future cash flows must have equal prices, how a forward is copied with the underlying and a loan, and what trade follows when a price is wrong',
    'Explain how the spot price of an underlying differs from its expected future price and from its forward price, and how the cost of carry (interest, income, storage, convenience yield and foreign interest) sets the gap between spot and forward'
  ],
  /* the path through the chapter: each part says why it comes where it does */
  parts: [
    { from: 'same-price', h: 'Same cash, same price', why: 'All derivative pricing rests on one rule about prices, so the rule comes first.' },
    { from: 'build-long', h: 'Copy a forward and price it', why: 'With the rule in hand, you can build a forward from an asset and a loan, and read its price off the cost of the parts.' },
    { from: 'expected', h: 'Meet the cost of carry', why: 'The copied price holds no forecast, so the next question is what does separate a forward price from a spot price.' },
    { from: 'compounding', h: 'Carry stated as a yearly rate', why: 'Indices, commodities and currencies earn or cost a steady percentage, so carry has to be written as a rate.' },
    { from: 'above-below', h: 'Read the whole picture', why: 'Last, put every piece of carry together to say whether a forward sits above or below spot, and why.' }
  ],
  sections: [
    { id: 'same-price', h: 'The law of one price and arbitrage', q: 'Can the same thing have two prices at once?',
      link: 'A derivative is priced by comparing it with something else that pays the same. So the chapter starts with the rule that makes such a comparison work.',
      los: [0], blocks: [
      { h3: 'The idea in plain words' },
      { p: 'Two things that will give you exactly the same money, on the same dates, in every possible future, should cost the same today. If they do not, people buy the cheap one, sell the dear one and keep the difference. Their buying and selling pushes the two prices together again.' },
      { eg: 'A market has two fruit stalls side by side. One sells a box of mangoes for 10 and the other buys the same boxes for 11. You would carry boxes from one stall to the other all morning. The first stall would soon put its price up, the second would drop what it pays, and your free money would be gone.' },
      { h3: 'The rule and its name' },
      { def: ['Law of one price', 'Two assets with identical future cash flows, whatever happens, must have the same price today.'] },
      { p: 'The trade that takes advantage of a break in the rule is called **arbitrage**. The word is used loosely in the news, but in this course it is strict. The trader puts in no money of their own, takes no risk, and still ends with a profit.' },
      { def: ['Arbitrage', 'A set of trades that needs no money of your own, carries no risk of loss, and makes a sure profit. It works by buying the cheaper of two equal things and selling the dearer one at the same moment.'] },
      { h3: 'Selling what you do not own' },
      { p: 'Arbitrage often means selling something you do not have. This is a **short sale**: you borrow the asset from an owner, sell it now for cash, and must later buy one back and return it. You receive money today and owe the asset later. If the asset pays a dividend in between, you owe that to the lender too.' },
      { h3: 'A small worked trade' },
      { worked: { title: 'Worked example: one share, two markets', setup: 'Halden Robotics, an invented company, trades on two exchanges at the same moment. You can buy at $50.00 on the first and sell at $50.40 on the second. The shares are identical and there are no trading costs. Trade 1,000 shares.',
        steps: [
          'Buy 1,000 shares on the cheap exchange. Cash out: `1,000 × 50.00 = $50,000`',
          'Sell 1,000 shares on the dear exchange at the same moment. Cash in: `1,000 × 50.40 = $50,400`',
          'Shares held afterwards: `1,000 − 1,000 = 0`, so nothing that happens next can hurt you',
          'Profit now: `50,400 − 50,000 = **$400**`'
        ],
        answer: 'You used no money of your own and hold no shares, yet you are $400 richer. Your buying lifts the $50.00 price and your selling lowers the $50.40 price until the gap closes.' } },
      { h3: 'How strict the word is' },
      { trap: 'A trade that is only very likely to make money is not arbitrage. Buying a share because it looks cheap is a risky opinion, however good the opinion is. Reject any answer choice where the trader could lose money or has to put in capital and wait for a price to recover.' },
      { p: 'We assume from here on that such free profits do not last. This is the **no-arbitrage** assumption. It does not claim that prices are always right about the company. It claims only that prices of equal things agree with each other.' },
      { key: 'Equal future cash flows must have equal prices today; if they do not, buy the cheap one, sell the dear one, and the gap closes.' }
    ] },

    { id: 'known-payoff', h: 'A certain future payment and the risk-free rate', q: 'What must a sure amount of money next year cost today?',
      link: 'The rule said that equal things cost the same. The simplest pair of equal things is a sure future payment and money in a safe deposit, so we compare those next.',
      los: [0], blocks: [
      { h3: 'Sure money grows at the safe rate' },
      { p: 'The law of one price can be broken in two ways. The first is the one you just saw: two identical assets with different prices. The second is less obvious. An asset whose future price is known for certain is trading at something other than its value today.' },
      { p: 'If an asset will certainly be worth 100 in one year, it is just like a safe deposit that pays out 100 in one year. So it must cost what that deposit costs. The **risk-free rate**, written r, is the yearly return on a loan that is certain to be repaid. In this chapter you can both borrow and lend at r unless we say otherwise.' },
      { eg: 'A gift card that will buy exactly 100 of goods next year is worth less than 100 in cash now, because cash now could sit in the bank and grow. How much less depends only on the bank’s rate, not on anyone’s mood.' },
      { h3: 'The formula' },
      { formula: 'S₀ = S_T ÷ (1 + r)^T', name: 'Value today of a sure future price', vars: [['S₀', 'price today, the spot price'], ['S_T', 'price at time T, known for certain here'], ['r', 'risk-free rate per year'], ['T', 'time in years']], where: 'This is the present value formula from the time value of money chapter. It uses the risk-free rate because nothing is uncertain.' },
      { h3: 'What happens when the price is wrong' },
      { worked: { title: 'Worked example: a cheap safe bond', setup: 'A government zero-coupon bond pays exactly $100 in one year. The risk-free rate is 4%. The bond is on sale for $95.50.',
        steps: [
          'Fair price: `100 ÷ 1.04 = $96.1538`. The bond at $95.50 is too cheap, so buy it',
          'Borrow $95.50 at 4% and use it to buy the bond. Your own cash used today: `95.50 − 95.50 = 0`',
          'In one year the bond pays $100',
          'Repay the loan: `95.50 × 1.04 = $99.32`',
          'Profit: `100 − 99.32 = **$0.68**` per bond'
        ],
        answer: 'The $0.68 is certain on the day you trade. It is a small gain per bond, so traders would do it on a very large number of bonds.' } },
      { p: 'If the bond were too dear, at $97.00 say, you would turn the trade round. Short sell the bond for $97.00 and lend that cash at 4%. In one year the deposit has grown to `97.00 × 1.04 = $100.88`. You pay the $100 you owe on the bond and keep `100.88 − 100 = $0.88`.' },
      { tip: 'On a BA II Plus style calculator enter 1 for N, 4 for I/Y, 0 for PMT and 100 for FV, then press CPT and PV to get the fair price. The display shows −96.1538, with a minus sign because it is money you pay out.' },
      { key: 'An asset with a certain future price must earn exactly the risk-free rate: any other price lets someone borrow or lend against it for a sure profit.' }
    ] },

    { id: 'build-long', h: 'Replicating a forward: borrow and buy', q: 'How can you copy a forward using only the asset and a loan?',
      link: 'You now know that sure money must earn the risk-free rate. That is all we need to price a forward, because an asset bought with a loan ends up as the same thing.',
      los: [0], blocks: [
      { h3: 'The contract we want to price' },
      { p: 'Recall from the chapter on forward commitments that a **forward contract** fixes today the price at which an asset will change hands on a later date. The asset is the **underlying**. The buyer is **long** the forward and the seller is **short**. No money moves at the start. The fixed price is the **forward price**, written `F₀(T)`: set at time 0, paid at time T.' },
      { formula: 'Long payoff = S_T − F₀(T); Short payoff = F₀(T) − S_T', name: 'Payoff of a forward at expiry', vars: [['S_T', 'spot price of the underlying on the expiry date'], ['F₀(T)', 'forward price agreed at the start']], where: 'The long gains when the asset ends above the agreed price. The two payoffs always add up to zero.' },
      { h3: 'The picture: two ways to own a sofa next year' },
      { eg: 'You want a sofa for the flat you move into next year, and you want its price fixed now. You could sign a deal today to pay a set price next year. Or you could borrow money, buy the sofa now, keep it in a spare room, and repay the loan next year. Either way you pay nothing from your own pocket today, you own a sofa next year, and you hand over a known sum then. So the known sums must match.' },
      { p: 'The second route is called **replication**. To replicate a contract is to build a set of other positions that gives the same cash flows on the same dates, whatever happens to prices. Once you have built the copy, the law of one price does the pricing: the contract must cost what the copy costs.' },
      { def: ['Replication', 'Creating the same cash flows as a derivative by combining other positions, usually the underlying and borrowing or lending at the risk-free rate.'] },
      { h3: 'The copy, step by step' },
      { p: 'Halden Robotics trades at a **spot price** of $50.00, the price for a deal done now. It pays no dividend, and holding it costs nothing. The risk-free rate is 4% a year. We copy a one-year long forward on one share.' },
      { table: { caption: 'Copying a long forward: borrow and buy (per share)', head: ['Step', 'Cash today', 'Cash in one year'], rows: [
        ['Borrow $50.00 at 4%', '+50.00', '−52.00'],
        ['Buy one share', '−50.00', 'you own a share worth `S_T`'],
        ['**Total of the copy**', '**0**', '`S_T − 52.00`'],
        ['**Long forward**', '**0**', '`S_T − F₀(T)`']
      ] } },
      { p: 'Compare the last two rows. Both cost nothing today. Both leave you with one share in a year, minus a fixed payment. The only difference is the size of that payment. So `F₀(T)` must be 52.00, which is the loan repayment `50.00 × 1.04`.' },
      { formula: 'F₀(T) = S₀ × (1 + r)^T', name: 'Forward price when the underlying pays nothing and costs nothing to hold', vars: [['F₀(T)', 'forward price agreed today for delivery at time T'], ['S₀', 'spot price today'], ['r', 'risk-free rate per year, compounded once a year'], ['T', 'time to delivery in years']] },
      { h3: 'Check that the copy works in every case' },
      { table: { caption: 'The copy and the forward end equal at any share price', head: ['Share price in a year', 'Copy: share value − loan', 'Long forward at 52.00'], rows: [
        ['$40', '`40 − 52 = −12`', '`40 − 52 = −12`'],
        ['$52', '`52 − 52 = 0`', '`52 − 52 = 0`'],
        ['$65', '`65 − 52 = +13`', '`65 − 52 = +13`']
      ] } },
      { fig: { type: 'line', title: 'Payoff of the one-year Halden forward at 52: each side’s gain is the other’s loss', x: 'Share price in one year ($)', y: 'Payoff per share ($)', series: [{ name: 'Long', pts: [[40, -12], [52, 0], [65, 13]] }, { name: 'Short', pts: [[40, 12], [52, 0], [65, -13]], dash: true }] } },
      { h3: 'Other lengths of contract' },
      { worked: { title: 'Worked example: three months and two years', setup: 'Same share and same 4% rate. Find the forward price for delivery in three months and in two years.',
        steps: [
          'Three months is `T = 3 ÷ 12 = 0.25`',
          '`F₀(0.25) = 50 × 1.04^0.25 = **50.4927**`',
          'Two years is `T = 2`',
          '`F₀(2) = 50 × 1.04² = **54.0800**`'
        ],
        answer: 'The longer the contract, the longer the loan in the copy runs, so the further the forward price is from spot. On the calculator, key 1.04, then the `y^x` key, then 0.25, then =, then multiply by 50.' } },
      { trap: 'Do not mix up the forward **price** and the forward contract’s **value**. The price is the 52.00 written in the contract. The value of the contract on the day it is signed is zero to both sides, because nobody pays to enter. How the value moves afterwards is the subject of the next chapter.' },
      { p: 'One word of warning about other derivatives. A forward has a payoff that moves one for one with the asset, so one share and one loan copy it from start to finish. An option pays in one direction only, so its copy needs a different and changing mix. The option chapters build that copy. The pricing rule is the same.' },
      { key: 'Borrowing the spot price and buying the asset copies a long forward, so the forward price is the loan repayment: `F₀(T) = S₀ × (1 + r)^T`.' }
    ] },

    { id: 'build-short', h: 'The reverse copy, and the family of three positions', q: 'How do you copy the seller’s side, or turn a share into a safe deposit?',
      link: 'You have copied the buyer’s side of the forward. Every trade has two sides, and the seller’s copy is needed before we can profit from a forward that is priced too low.',
      los: [0], blocks: [
      { h3: 'Turn every step round' },
      { p: 'The seller of a forward must hand over a share in a year for a fixed price. To copy that, do the opposite of borrow and buy. **Short sell** the share now, which brings in cash, and **lend** that cash until the delivery date.' },
      { table: { caption: 'Copying a short forward: short sell and lend (per share)', head: ['Step', 'Cash today', 'Cash in one year'], rows: [
        ['Borrow a share and sell it', '+50.00', 'you owe a share worth `S_T`'],
        ['Lend $50.00 at 4%', '−50.00', '+52.00'],
        ['**Total of the copy**', '**0**', '`52.00 − S_T`'],
        ['**Short forward at 52.00**', '**0**', '`52.00 − S_T`']
      ] } },
      { p: 'The seller’s copy gives the same fair price, 52.00. It has to. If buyers and sellers worked out different fair prices, there would be a free profit in taking one side of each.' },
      { h3: 'Hold the share and sell it forward' },
      { p: 'Now own the share and be short the forward at the same time. You pay $50.00 today, and in a year you deliver the share and receive $52.00, whatever the share is worth by then. The risk has gone. You have made a safe deposit out of a share.' },
      { worked: { title: 'Worked example: a safe return from a risky share', setup: 'Buy one Halden share for $50.00 and sell it forward one year at $52.00.',
        steps: [
          'If the share ends at $40: share `40`, forward `52 − 40 = +12`, total `40 + 12 = 52`',
          'If the share ends at $65: share `65`, forward `52 − 65 = −13`, total `65 − 13 = 52`',
          'Return in both cases: `52 ÷ 50 − 1 = **4.00%**`'
        ],
        answer: 'The hedged share earns exactly the risk-free rate. That matches the last section: a position with a certain end value must earn the safe rate and no more.' } },
      { h3: 'Any two make the third' },
      { p: 'There are three building blocks here: the asset, a forward on it, and risk-free lending or borrowing. Take any two and you can build the third.' },
      { table: { caption: 'Three positions, each made from the other two', head: ['You want', 'You combine'], rows: [
        ['A long forward', 'Long asset and risk-free borrowing'],
        ['A short forward', 'Short asset and risk-free lending'],
        ['Risk-free lending', 'Long asset and short forward'],
        ['Risk-free borrowing', 'Short asset and long forward'],
        ['The asset itself', 'Long forward and risk-free lending']
      ] } },
      { eg: 'A café bill has a meal, a coffee and a total. Know any two of them and you can work out the third. Here the asset and the loan are the meal and the coffee, and the forward is the total.' },
      { p: 'The last row of the table is how many funds hold a market cheaply. They keep their cash in safe bills and go long a forward or a futures contract. When the contract is fairly priced, they end up where they would have been by buying the asset.' },
      { tip: 'Remember one line and rebuild the rest: **asset + short forward = risk-free asset**. Move a piece to the other side and long becomes short. That gives you every row of the table without learning it.' },
      { trap: 'A share hedged with a forward does not earn the share’s expected return. It earns only the risk-free rate, because the risk that would have been rewarded has been passed on.' },
      { key: 'Short selling and lending copies a short forward, and an asset held with a short forward is simply a risk-free deposit.' }
    ] },

    { id: 'mispriced', h: 'When the quoted forward price is wrong', q: 'Which trade makes the sure profit, and how much is it?',
      link: 'You can now build either side of a forward yourself at a cost of 52.00. If somebody quotes a different price, you trade with them and use your own copy to cancel the risk.',
      los: [0], blocks: [
      { h3: 'One question decides the trade' },
      { p: 'Ask whether the forward is dearer or cheaper than its copy. Then do what the fruit trader did: sell the dear one and buy the cheap one. The rest of the trade follows from that first step.' },
      { fig: { type: 'sides', title: 'Two directions, one rule: sell what is dear, buy what is cheap', left: ['Quoted price above fair', ['Sell the forward', 'Borrow at the risk-free rate', 'Buy the asset and hold it', 'At expiry deliver it and repay the loan']], right: ['Quoted price below fair', ['Buy the forward', 'Short sell the asset', 'Lend the sale money at the risk-free rate', 'At expiry take delivery and return the asset']] } },
      { h3: 'The forward is too dear: cash and carry' },
      { p: 'Selling the forward and buying the asset with borrowed money is called **cash-and-carry arbitrage**. You buy for cash, then carry the asset to the delivery date.' },
      { worked: { title: 'Worked example: a dealer pays too much', setup: 'The fair one-year forward price of Halden is 52.00. A dealer is willing to buy forward at $53.10. Trade 1,000 shares.',
        steps: [
          'Today: agree to sell 1,000 shares forward at 53.10. Cash: 0',
          'Today: borrow `1,000 × 50.00 = $50,000` at 4%',
          'Today: buy 1,000 shares for $50,000. Your own cash used: `50,000 − 50,000 = 0`',
          'In one year: deliver the shares and receive `1,000 × 53.10 = $53,100`',
          'In one year: repay the loan, `50,000 × 1.04 = $52,000`',
          'Profit: `53,100 − 52,000 = **$1,100**`, received at the end of the year'
        ],
        answer: 'The profit is the quoted price minus the fair price, $1.10, on each of 1,000 shares. The share price on the delivery day never entered the sum.' } },
      { h3: 'The forward is too cheap: reverse cash and carry' },
      { p: 'When the quote is below fair value, every arrow turns. This is **reverse cash-and-carry arbitrage**: buy the forward, short sell the asset and lend the money.' },
      { worked: { title: 'Worked example: a dealer asks too little', setup: 'Now a dealer will sell forward at $51.20. Fair is still 52.00. Trade 1,000 shares.',
        steps: [
          'Today: agree to buy 1,000 shares forward at 51.20. Cash: 0',
          'Today: borrow 1,000 shares and sell them for `1,000 × 50.00 = $50,000`',
          'Today: lend the $50,000 at 4%. Your own cash used: 0',
          'In one year: collect `50,000 × 1.04 = $52,000` from the deposit',
          'In one year: pay `1,000 × 51.20 = $51,200` under the forward, receive the shares and return them to the lender',
          'Profit: `52,000 − 51,200 = **$800**`'
        ],
        answer: 'Again the profit is the gap, $0.80 a share, times the number of shares. Again it is known on day one.' } },
      { trap: 'Read which price is being compared. A forward at 51.20 is above the spot price of 50.00, yet it is too **cheap**, because the fair forward price is 52.00. Always compare the quote with the fair forward price, never with spot.' },
      { h3: 'When the profit arrives' },
      { p: 'Both profits arrive at expiry, not today. If a question asks for the arbitrage profit **today**, discount it. The first trade is worth `1.10 ÷ 1.04 = $1.0577` a share now, and the second `0.80 ÷ 1.04 = $0.7692`.' },
      { h3: 'How the trade removes itself' },
      { p: 'In the first trade many people sell the forward, which pushes its price down, and buy the share, which pushes spot up. In the second trade they buy the forward and sell the share. Either way the two prices move until the forward is again worth its copy. This pressure is why a formula based on "no free profit" describes real prices well.' },
      { key: 'Quote above fair: sell the forward, borrow and buy the asset. Quote below fair: buy the forward, short the asset and lend. The profit at expiry is the gap.' }
    ] },

    { id: 'limits', h: 'Costs, limits and the no-arbitrage band', q: 'Why do real forward prices drift a little from the formula?',
      link: 'The trades above were free and easy. Real ones have costs, and those costs decide how far a quote can stray before anyone bothers to trade.',
      los: [0], blocks: [
      { h3: 'What the clean result assumed' },
      { p: 'The single fair price of 52.00 rested on some helpful conditions. When one of them fails, the logic still holds, but it gives a range of prices instead of a single price.' },
      { list: [
        '**No trading costs:** you buy and sell at the same price, with no fees or taxes',
        '**One interest rate:** you borrow and lend at the same risk-free rate',
        '**Free short selling:** you can borrow the asset, sell it and use all the cash',
        '**No default:** the other side of the forward will keep its promise'
      ] },
      { eg: 'If mangoes cost 10 on one side of town and 10.50 on the other, but the bus fare is 1 a box, nobody moves them. The two prices can stay apart by anything up to the bus fare.' },
      { h3: 'Working out the band' },
      { worked: { title: 'Worked example: the band around 52.00', setup: 'You can buy Halden at $50.05 and sell it at $49.95. You borrow at 4.5% and lend at 3.5%. Find the highest and lowest one-year forward prices that leave no arbitrage.',
        steps: [
          'Top of the band, from cash and carry: buy at 50.05 with money borrowed at 4.5%',
          'Cost at delivery: `50.05 × 1.045 = **52.30225**`. Selling forward pays only above this',
          'Bottom of the band, from reverse cash and carry: sell at 49.95 and lend at 3.5%',
          'Money at delivery: `49.95 × 1.035 = **51.69825**`. Buying forward pays only below this'
        ],
        answer: 'Any quote from about $51.70 to $52.30 gives no sure profit to this trader. The middle of the band is close to 52.00, so the clean formula is still the right anchor.' } },
      { p: 'Large dealers have the lowest costs, so their narrow band is the one that keeps market prices in line. Where the asset is hard to borrow, the bottom of the band drops, because reverse cash and carry becomes expensive or impossible. Keep that in mind: it returns when we meet commodities.' },
      { tip: 'On the exam, if a question mentions no costs, assume none and use the single formula. If it asks for the effect of transaction costs in words, the answer is that they widen the range of prices at which no arbitrage is possible.' },
      { trap: 'A quote that differs from the formula is not proof of an arbitrage. The gap must be larger than the full cost of doing the trades.' },
      { key: 'Trading costs, separate borrowing and lending rates and short-selling limits turn the single fair price into a narrow no-arbitrage band around it.' }
    ] },

    { id: 'expected', h: 'Spot, expected and forward price: three different numbers', q: 'Is the forward price a forecast of the future price?',
      link: 'We have found the forward price, and traded on it, without once asking where the share is heading. That seems strange, so this section faces the question directly.',
      los: [1, 0], blocks: [
      { h3: 'Three prices with three jobs' },
      { p: 'It is natural to think that a price agreed for next year must be a guess at next year’s price. It is not. Three numbers are in play, and exam questions rely on you mixing them up.' },
      { table: { caption: 'Three prices for one share', head: ['Price', 'What it is', 'Known today?'], rows: [
        ['Spot price, `S₀`', 'Price for a deal done now', 'Yes'],
        ['Forward price, `F₀(T)`', 'Price agreed now, paid at time T', 'Yes'],
        ['Expected future price, `E(S_T)`', 'The average of the prices investors think possible at time T', 'No, it is an opinion'],
        ['Actual future price, `S_T`', 'The spot price when time T comes', 'No, only at time T']
      ] } },
      { h3: 'Where the expected price comes from' },
      { p: 'People who buy a risky share want more than the risk-free rate. The extra yearly return they require is the **risk premium**. If Halden investors require 4% for time and 4.5% for risk, they require 8.5% in all. The spot price settles where the share is expected to earn that much.' },
      { formula: 'E(S_T) = S₀ × (1 + r + λ)^T', name: 'Expected future price of an asset with no income or costs', vars: [['E(S_T)', 'expected spot price at time T'], ['r', 'risk-free rate per year'], ['λ', 'risk premium per year (the Greek letter lambda)']], where: 'Turned round, today’s spot price is the expected price discounted at the full required return, `r + λ`.' },
      { worked: { title: 'Worked example: expected price against forward price', setup: 'Halden’s spot price is $50.00, the risk-free rate 4% and the risk premium 4.5%. Compare the expected price in one year with the one-year forward price.',
        steps: [
          'Expected price: `50 × (1 + 0.04 + 0.045) = 50 × 1.085 = **54.25**`',
          'Forward price: `50 × 1.04 = **52.00**`',
          'Difference: `54.25 − 52.00 = **2.25**`',
          'Check both against spot: `54.25 ÷ 1.085 = 50` and `52.00 ÷ 1.04 = 50`'
        ],
        answer: 'Both roads lead back to the $50.00 spot price. The uncertain amount is discounted at the risky rate, and the certain amount at the safe rate.' } },
      { fig: { type: 'bars', title: 'Halden: the forward adds only the safe rate, the forecast adds a reward for risk', unit: '$', dp: 2, items: [['Spot price today', 50, 'price now'], ['One-year forward price', 52, 'spot plus 4%'], ['Expected price in one year', 54.25, 'spot plus 8.5%']] } },
      { h3: 'What if someone uses the forecast as the forward price?' },
      { p: 'Suppose a dealer believes in the 54.25 and offers to buy forward at that price. You sell forward to the dealer, borrow $50.00 and buy a share. In a year you receive 54.25 and repay 52.00, a sure `54.25 − 52.00 = 2.25`. The dealer may be right about the average share price. You are still certain of your profit.' },
      { eg: 'A friend is sure that house prices will jump, and offers to buy your house next year for a high fixed price. You do not argue about house prices. You work out what holding the house for a year costs you, and if the offer beats it, you accept.' },
      { h3: 'So do opinions about the future matter at all?' },
      { p: 'Yes, but only through the spot price. If good news makes everyone expect a higher price next year, they buy the share now and spot rises at once. If spot jumps from 50 to 55, the forward moves too, to `55 × 1.04 = 57.20`. The forecast is already inside `S₀`. Adding it again would count it twice.' },
      { p: 'The same goes for attitudes to risk. The holder of the copy has no risk left, so a nervous trader and a bold one agree on 52.00. This is why derivative pricing is often called **risk-neutral**: the price does not depend on how much anyone dislikes risk.' },
      { h3: 'Traps in the wording' },
      { trap: 'Answers saying that a forward price is "the market’s expected spot price" or "depends on the investor’s risk aversion" are wrong. So is discounting a forward price at the share’s required return: the arbitrage is risk-free, so the risk-free rate is the only rate that belongs there.' },
      { tip: 'For an asset with a positive risk premium, the forward price sits below the expected future price. The 2.25 gap is what the long side can expect to earn, on average, for taking on the risk that the seller got rid of.' },
      { key: 'The forward price comes from spot and the cost of holding the asset, not from a forecast; expectations matter only because they are already in the spot price.' }
    ] },

    { id: 'carry-idea', h: 'The cost of carry: what holding an asset costs and brings', q: 'If not a forecast, what does separate forward from spot?',
      link: 'The gap between 50.00 and 52.00 was pure interest on the money tied up in the share. Many assets cost or bring something else as well, so we now give the whole gap a name.',
      los: [1], blocks: [
      { h3: 'Start with the person who holds the asset' },
      { p: 'The seller of a forward who already holds the asset keeps it for the buyer until delivery. The forward price must repay that holder for everything the wait costs, less anything good the asset brings in meanwhile. The buyer skips the wait, so the buyer pays the net bill.' },
      { eg: 'You agree to keep a friend’s vintage scooter and hand it over in six months. You paid for it now, so your money is tied up. You also pay for a parking space. But you rent the scooter out at weekends and keep the money. A fair handover price is what you paid, plus the interest you lost, plus the parking, minus the rent.' },
      { h3: 'The four pieces' },
      { table: { caption: 'What it costs and brings to hold an asset until delivery', head: ['Piece', 'Example', 'Effect on forward price'], rows: [
        ['Interest on the money tied up', 'Every asset you pay for', 'Raises it'],
        ['Storage, insurance, spoilage', 'Oil, grain, metals', 'Raises it'],
        ['Income', 'Dividends, coupons, foreign interest', 'Lowers it'],
        ['Convenience yield', 'Having stock on hand when it is scarce', 'Lowers it']
      ] } },
      { def: ['Cost of carry', 'The net of the costs and the benefits of holding the underlying from today until a later date: interest and storage, less income and convenience yield.'] },
      { p: 'The interest piece is there even if you pay with your own money. Cash spent on a share is cash that is not earning the risk-free rate. The return you give up is an **opportunity cost**, and it is just as real as a loan payment.' },
      { h3: 'From words to a formula' },
      { p: 'Suppose the other costs and benefits come as lumps of money on known dates. Bring each back to today at the risk-free rate, so that they can be added to the spot price. The result is the full net cost, in today’s money, of having the asset at time T. Then grow it at r, because it is financed until T.' },
      { formula: 'F₀(T) = (S₀ + PV₀(C) − PV₀(I)) × (1 + r)^T', name: 'Forward price with lump-sum costs and income', vars: [['PV₀(C)', 'value today of the costs of holding the asset until T, such as storage'], ['PV₀(I)', 'value today of the income received from the asset until T, such as dividends']], where: 'With no costs and no income both terms are zero, and we are back at `F₀(T) = S₀ × (1 + r)^T`.' },
      { tip: 'Do not memorise the signs. Ask who has the asset until delivery. It is the seller. Whatever the seller **pays** is added to the price, and whatever the seller **receives** is taken off.' },
      { trap: '"Cost of carry" is a net figure, and it can be negative. If income and convenience are worth more than interest and storage, holding the asset is a net benefit and the forward price falls below spot.' },
      { key: 'The gap between forward and spot is the net cost of carry: add interest and storage, take away income and convenience yield.' }
    ] },

    { id: 'cash-carry', h: 'Income and storage as lumps of money', q: 'How do one dividend or one storage bill change the forward price?',
      link: 'You have the formula with costs and income in it. Now put numbers in, and use the borrow-and-buy copy to see why it must hold.',
      los: [1, 0], blocks: [
      { h3: 'A dividend before delivery' },
      { p: 'Brightwater Utilities trades at $80.00 and will pay a dividend of $2.00 in six months. The risk-free rate is 4%. The holder of the share will get the dividend. The holder of a one-year forward will not. So a forward buyer should pay less than `80 × 1.04 = 83.20`.' },
      { fig: { type: 'timeline', title: 'Holding one Brightwater share to a one-year delivery date', from: 0, to: 2, unit: 'Half-year', flows: [[0, '−80.00', 'buy'], [1, '+2.00', 'dividend'], [2, '+81.16', 'deliver']], note: 'The time marks are six months apart. The delivery price is worked out below.' } },
      { worked: { title: 'Worked example: forward price with one dividend', setup: 'Find the one-year forward price of Brightwater.',
        steps: [
          'The dividend arrives in half a year, so `T = 0.5` for it: `PV₀(I) = 2.00 ÷ 1.04^0.5 = **1.9612**`',
          'Take it off spot: `80.00 − 1.9612 = 78.0388`',
          'Grow for the full year: `78.0388 × 1.04 = **81.1604**`',
          'Check the other way. Without the dividend: `80 × 1.04 = 83.20`',
          'The dividend, reinvested for the last six months, becomes `2.00 × 1.04^0.5 = 2.0396`',
          '`83.20 − 2.0396 = **81.1604**`, the same'
        ],
        answer: 'The forward buyer pays about $2.04 less than the no-dividend price: the dividend missed, plus the interest it would have earned until delivery.' } },
      { h3: 'Why it must be so: the copy' },
      { p: 'Split the loan in two. One small loan is repaid by the dividend, and the other runs to delivery. Everything cancels until the last day.' },
      { table: { caption: 'Copying the Brightwater forward (per share)', head: ['Step', 'Today', 'Six months', 'One year'], rows: [
        ['Borrow for six months', '+1.9612', '−2.0000', '0'],
        ['Borrow for one year', '+78.0388', '0', '−81.1604'],
        ['Buy the share', '−80.0000', '+2.0000', '`S_T`'],
        ['**Total**', '**0**', '**0**', '`S_T − 81.1604`']
      ] } },
      { p: 'If a careless dealer forgets the dividend and is willing to buy forward at 83.20, you sell to the dealer and run this copy. Your sure profit at delivery is `83.20 − 81.1604 = $2.0396` a share.' },
      { h3: 'A storage bill' },
      { p: 'Costs work the same way with the sign turned round. The holder of a tonne of copper has to pay a warehouse and an insurer. The forward buyer avoids both until delivery, so the forward price must include them.' },
      { worked: { title: 'Worked example: copper with a storage bill', setup: 'Copper trades at $9,000 a tonne. Storage and insurance for a year cost $180, paid at the start. The risk-free rate is 4%. Find the one-year forward price. Then find it if the $180 is paid at the end of the year.',
        steps: [
          'Paid at the start, the bill is already in today’s money: `PV₀(C) = 180`',
          '`F₀(1) = (9,000 + 180) × 1.04 = 9,180 × 1.04 = **9,547.20**`',
          'Paid at the end, it earns no interest for the holder: `9,000 × 1.04 = 9,360`',
          '`F₀(1) = 9,360 + 180 = **9,540.00**`'
        ],
        answer: 'The $7.20 difference is one year of interest on the $180 bill. When a payment falls matters, so always place it on its own date.' } },
      { trap: 'Only count income and costs that fall **between today and delivery**. A dividend paid after the forward expires goes to the forward buyer, who owns the share by then, so it is left out. Exam questions like to add one such dividend as a distraction.' },
      { tip: 'If the dividend is given as a future amount, there are two safe orders: discount it, subtract from spot and grow the result; or grow spot, grow the dividend to delivery and subtract. Never subtract a raw future dividend from spot.' },
      { key: 'Take the present value of income off spot, add the present value of costs, then grow the result at the risk-free rate to delivery.' }
    ] },

    { id: 'compounding', h: 'Continuous compounding', q: 'How do you write interest that is added at every instant?',
      link: 'One dividend or one bill is easy to place on a date. An index with hundreds of dividends is not, so carry has to be stated as a steady rate, and steady rates need this one tool.',
      los: [1, 0], blocks: [
      { h3: 'Adding interest more and more often' },
      { p: 'A bank can add interest once a year, once a month or once a day. The more often it is added, the more interest you earn on interest, but the extra gets smaller each time. The end point, where interest is added at every instant, is called **continuous compounding**.' },
      { table: { caption: '$50.00 growing for one year at a stated 4%', head: ['Interest added', 'Sum', 'Value after one year'], rows: [
        ['Once a year', '`50 × 1.04`', '52.0000'],
        ['Twice a year', '`50 × (1 + 0.04 ÷ 2)²`', '52.0200'],
        ['Every month', '`50 × (1 + 0.04 ÷ 12)^12`', '52.0371'],
        ['Continuously', '`50 × e^0.04`', '52.0405']
      ] } },
      { h3: 'The formula' },
      { p: 'The number e is a constant, about 2.71828, that appears whenever something grows without a pause. Growth at a continuous rate r for T years multiplies money by `e^(r × T)`. Going back in time multiplies by `e^(−r × T)`. The logic of the forward price is unchanged. Only the way the interest is written changes.' },
      { formula: 'F₀(T) = S₀ × e^(r × T)', name: 'Forward price with continuous compounding, no income or costs', vars: [['e', 'the constant 2.71828...'], ['r', 'continuously compounded risk-free rate per year'], ['T', 'time to delivery in years']] },
      { worked: { title: 'Worked example: switching between the two kinds of rate', setup: 'The risk-free rate is 4% with annual compounding. Find the equal continuous rate, and check it on the one-year Halden forward.',
        steps: [
          'The two rates must grow money by the same amount: `e^r = 1.04`',
          'Undo the e with the natural logarithm: `r = ln(1.04) = **3.9221%**`',
          'Forward price: `50 × e^0.039221 = **52.00**`'
        ],
        answer: 'A continuous 3.9221% and an annual 4% are the same deal, so they give the same forward price.' } },
      { tip: 'On a BA II Plus style calculator, for `e^0.04` key 0.04, then 2nd, then LN (the `e^x` function sits above that key). The display shows 1.0408. For `ln(1.04)` key 1.04, then LN.' },
      { trap: 'Match the formula to the words. "Compounded annually", or a plain yearly rate, uses `(1 + r)^T`. "Continuously compounded" uses `e^(r × T)`. The two answers are close, so both may appear among the choices.' },
      { h3: 'Why this helps with carry' },
      { p: 'Continuous rates have one very handy feature: they add up. Growing at 4% while a cost runs at 3% is `e^0.04 × e^0.03 = e^0.07`. So interest, storage and income can be joined into one net rate by plain adding and subtracting. That is what the next three sections do.' },
      { key: 'Continuous compounding replaces `(1 + r)^T` with `e^(r × T)`, and its rates can simply be added and subtracted.' }
    ] },

    { id: 'yield-carry', h: 'Carry as a rate: indices and stored goods', q: 'What if income or storage flows in steadily, as a percentage?',
      link: 'Continuous rates add up, so every piece of carry can now go into one exponent. We begin with the two plainest cases, steady dividends and steady storage costs.',
      los: [1], blocks: [
      { h3: 'One net rate' },
      { p: 'A share index holds many companies, and some dividend is being paid nearly every week. A warehouse charges by the value stored, month after month. In both cases it is simpler to state the income or the cost as a yearly percentage of the asset’s value. Write c for the cost rate and i for the income rate.' },
      { formula: 'F₀(T) = S₀ × e^((r + c − i) × T)', name: 'Forward price with steady carry', vars: [['r', 'continuously compounded risk-free rate per year'], ['c', 'other costs of holding, as a yearly rate (storage, insurance)'], ['i', 'benefits of holding, as a yearly rate (dividend yield, convenience yield)']], where: 'The bracket `r + c − i` is the net cost of carry as a rate.' },
      { h3: 'A share index' },
      { worked: { title: 'Worked example: a nine-month index forward', setup: 'The invented Northgate 200 index stands at 4,000. The risk-free rate is 4% and the dividend yield 1.5%, both continuous. Find the nine-month forward price.',
        steps: [
          '`T = 9 ÷ 12 = 0.75`',
          'Net carry rate: `4% + 0% − 1.5% = 2.5%`',
          'Exponent: `0.025 × 0.75 = 0.01875`',
          '`F₀(0.75) = 4,000 × e^0.01875 = **4,075.71**`'
        ],
        answer: 'Ignoring the dividends would have given `4,000 × e^0.03 = 4,121.82`. The dividends that the forward buyer misses are worth about 46 index points.' } },
      { eg: 'Think of a moving walkway at an airport. The interest rate carries the forward price up at 4% a year. Dividends walk against it at 1.5%. You end up moving forward at 2.5%.' },
      { h3: 'A stored commodity' },
      { p: 'Commodities such as metals, grain and oil pay no dividend and cost money to keep. For now, suppose the good is plentiful, so there is no special advantage in having it in your own tank.' },
      { worked: { title: 'Worked example: six months of stored oil', setup: 'Crude oil trades at $75.00 a barrel. The risk-free rate is 4%, storage and insurance cost 3% a year, both continuous. Find the six-month forward price.',
        steps: [
          'Net carry rate: `4% + 3% − 0% = 7%`',
          'Exponent: `0.07 × 0.5 = 0.035`',
          '`F₀(0.5) = 75 × e^0.035 = **77.6715**`',
          'With interest alone it would be `75 × e^0.02 = 76.5151`'
        ],
        answer: 'Storage adds about $1.16 a barrel. A forward quoted at $79.00 would invite cash and carry: borrow, buy oil, store it, deliver it, and keep `79.00 − 77.6715 = $1.3285` a barrel.' } },
      { trap: 'Watch the sign of each rate in the exponent. Dividend yield is **subtracted** and storage is **added**. A frequent wrong choice adds the dividend yield because it "increases the return". It does, but for the holder of the shares, not for the buyer of the forward.' },
      { tip: 'Check your answer’s side before you key it in. If r + c is bigger than i, the forward must be above spot. If i is bigger, it must be below.' },
      { key: 'With steady rates, the forward price is spot grown at the net carry rate: interest plus storage minus income.' }
    ] },

    { id: 'convenience', h: 'Convenience yield', q: 'Why can oil for later cost less than oil today?',
      link: 'By interest and storage alone, a commodity’s forward price would always be above spot. Often it is below, and the missing piece is the benefit of having the goods in your hands.',
      los: [1, 0], blocks: [
      { h3: 'The benefit nobody sends you a cheque for' },
      { p: 'A refinery that runs out of crude oil has to stop, and stopping is very expensive. Oil in its own tank keeps it running. A forward contract for oil in six months does not. That protection is worth money, though it never shows up as a payment.' },
      { eg: 'On a rainy evening you would not lend your only umbrella to a neighbour for its shop rental price. An umbrella in your hand tonight is worth more to you than the promise of one next week. On a dry week you would not care. The advantage appears when the thing is scarce.' },
      { def: ['Convenience yield', 'The non-cash benefit of physically holding an asset, rather than a contract for later delivery, stated as a yearly rate. It is high when stocks are low and close to zero when stocks are plentiful.'] },
      { h3: 'Putting it in the formula' },
      { p: 'It is a benefit of holding, so it joins income in the term i and lowers the forward price. When it is bigger than interest and storage together, the forward price drops below spot.' },
      { worked: { title: 'Worked example: oil in a shortage', setup: 'Oil is still $75.00, with `r = 4%` and storage `c = 3%`. Stocks are now very low, and the convenience yield is 9% a year. Find the six-month forward price.',
        steps: [
          'Net carry rate: `4% + 3% − 9% = −2%`',
          'Exponent: `−0.02 × 0.5 = −0.01`',
          '`F₀(0.5) = 75 × e^(−0.01) = **74.2537**`'
        ],
        answer: 'The forward price is now below spot. That is not a forecast of falling prices. It says that oil in hand today is worth extra.' } },
      { h3: 'Reading it back from market prices' },
      { p: 'Nobody publishes a convenience yield. Analysts see the spot price, the forward price, r and c, and work out what i must be. Divide the forward by spot, take the natural logarithm to undo the e, and divide by T to get the net carry rate. Whatever is missing from r + c is the convenience yield.' },
      { formula: 'i = r + c − ln(F₀(T) ÷ S₀) ÷ T', name: 'Convenience yield implied by market prices', vars: [['ln(F₀(T) ÷ S₀) ÷ T', 'net carry rate seen in the market'], ['r + c', 'interest and storage, the full visible cost of holding']], where: 'For the oil above: `0.04 + 0.03 − (−0.01 ÷ 0.5) = 0.04 + 0.03 + 0.02 = 0.09`, which is 9%.' },
      { h3: 'Why is the low forward price not an arbitrage?' },
      { p: 'At first sight you could buy the forward at 74.25, short sell oil at 75.00 and lend the money. But to short sell oil you must borrow real barrels from someone who holds them. In a shortage, holders refuse, or charge a fee close to the convenience yield. The fee takes the profit away.' },
      { p: 'So for commodities the two arbitrages are not equally strong. Cash and carry (buy, store, deliver) is always open to anyone with a tank, so it sets a firm **ceiling** on the forward price at full carry. Reverse cash and carry is often blocked, so the forward price can sit well below that ceiling.' },
      { trap: 'Convenience yield is not a cash payment and is not the same as storage. Storage is a cost and raises the forward price. Convenience yield is a benefit and lowers it. Questions often swap their effects.' },
      { key: 'Convenience yield is the unseen benefit of having a scarce good on hand; it lowers the forward price and can push it below spot.' }
    ] },

    { id: 'fx', h: 'Foreign exchange: two interest rates at once', q: 'What is the carry on holding another country’s money?',
      link: 'Dividends and convenience are rewards for holding an asset. A currency has a reward too, the interest its deposits pay, so the same formula prices foreign exchange forwards.',
      los: [1, 0], blocks: [
      { h3: 'A currency is an asset that pays interest' },
      { p: 'Treat one euro as the asset, priced in dollars. To hold it, you tie up dollars, which costs you dollar interest. In return the euro sits in a euro deposit and earns euro interest. So dollar interest is the cost, and euro interest is the income.' },
      { eg: 'Swap money for a trip a year early and two things happen. You lose the interest your own money would have earned at home, and you gain the interest the foreign money earns abroad. What the wait really costs you is the difference between the two.' },
      { h3: 'The formula' },
      { p: 'An exchange rate is written `S_(f/d)`: the number of units of currency f that buy **one unit** of currency d. Here d is the asset (the base currency) and f is the money it is priced in (the price currency). CFA material calls d the domestic currency and f the foreign one.' },
      { formula: 'F_(0,f/d)(T) = S_(0,f/d) × e^((r_f − r_d) × T)', name: 'Foreign exchange forward, continuous rates', vars: [['S_(0,f/d)', 'spot rate, units of f per 1 unit of d'], ['r_f', 'risk-free rate of f, the price currency: the cost'], ['r_d', 'risk-free rate of d, the base currency: the income']], where: 'With yearly compounding: `F_(0,f/d)(T) = S_(0,f/d) × ((1 + r_f) ÷ (1 + r_d))^T`.' },
      { h3: 'A six-month forward, with its copy' },
      { worked: { title: 'Worked example: dollars per euro in six months', setup: 'One euro costs $1.1000 today. The dollar rate is 4% and the euro rate 2.5%, both continuous. Find the six-month forward rate in dollars per euro.',
        steps: [
          'The dollar is the price currency f, so `r_f = 4%`. The euro is the base currency d, so `r_d = 2.5%`',
          'Net carry: `4% − 2.5% = 1.5%`',
          'Exponent: `0.015 × 0.5 = 0.0075`',
          '`F = 1.1000 × e^0.0075 = **1.1083**`'
        ],
        answer: 'You would agree today to pay $1.1083 per euro in six months, a little more than spot, because holding dollars pays better than holding euros.' } },
      { table: { caption: 'Copying a forward purchase of 1 euro in six months', head: ['Step', 'Today', 'In six months'], rows: [
        ['Borrow dollars at 4%', '+$1.0863', '−$1.1083'],
        ['Buy euros at 1.1000 and deposit them at 2.5%', '−$1.0863, buys €0.9876', '+€1.0000'],
        ['**Total**', '**0**', '**+€1.0000 and −$1.1083**']
      ] } },
      { p: 'You need only `e^(−0.0125) = 0.9876` euros today, because interest tops them up to one full euro. They cost `0.9876 × 1.1000 = $1.0863`, which grows to `$1.1083` with six months of dollar interest. One euro for $1.1083 in six months is exactly the forward.' },
      { h3: 'A mispriced currency forward' },
      { worked: { title: 'Worked example: arbitrage on one million euros', setup: 'Spot is $1.1000 per euro. One-year rates with yearly compounding are 4% on dollars and 2.5% on euros. A bank will buy euros one year forward at $1.1250.',
        steps: [
          'Fair forward: `1.1000 × 1.04 ÷ 1.025 = **1.1161**`. The bank’s 1.1250 is too high, so sell euros forward',
          'Euros needed today to have 1,000,000 in a year: `1,000,000 ÷ 1.025 = 975,609.76` euros',
          'Dollars to borrow for them: `975,609.76 × 1.1000 = $1,073,170.73`',
          'In a year the deposit pays €1,000,000. Deliver it and receive `1,000,000 × 1.1250 = $1,125,000`',
          'Repay the dollar loan: `1,073,170.73 × 1.04 = $1,116,097.56`',
          'Profit: `1,125,000 − 1,116,097.56 = **$8,902.44**`'
        ],
        answer: 'This is cash and carry with euros as the asset: borrow, buy spot, let the asset earn its income, deliver against the forward.' } },
      { h3: 'Reading the result' },
      { p: 'If the price currency pays the higher rate, F is above S. If the base currency pays the higher rate, F is below S. In words that fit any pair: the currency with the **higher** interest rate is cheaper in the forward market than in the spot market. The Economics chapter on exchange rate calculations covers premiums, discounts and quotes by day count in full.' },
      { trap: 'Putting the two rates the wrong way round is the classic error. In a quote of dollars per euro, the dollar rate goes on top (or first in the exponent). The rate on top belongs to the currency the price is stated in.' },
      { key: 'A currency’s carry is the interest rate gap: `F = S × e^((r_f − r_d) × T)`, with the price currency’s rate as the cost and the base currency’s rate as the income.' }
    ] },

    { id: 'above-below', h: 'Forward above or below spot, and why', q: 'Can you tell where the forward sits without any arithmetic?',
      link: 'You have met every piece of carry on its own: interest, dividends, storage, convenience and foreign interest. The last step is to weigh them against each other in one look.',
      los: [1, 0], blocks: [
      { h3: 'Weigh costs against benefits' },
      { p: 'The forward price is above spot when holding the asset costs more than it brings, and below spot when it brings more than it costs. When the two sides are equal, forward and spot are the same.' },
      { table: { caption: 'Where the forward price sits', head: ['Net carry', 'Forward against spot', 'Typical case'], rows: [
        ['`r + c > i`', '`F₀(T) > S₀`', 'Shares with low dividends, gold, plentiful commodities'],
        ['`r + c = i`', '`F₀(T) = S₀`', 'Income happens to match interest and storage'],
        ['`r + c < i`', '`F₀(T) < S₀`', 'Dividend yield above the interest rate, scarce commodities, high-interest base currency']
      ] } },
      { eg: 'Think of a flat you own with a loan on it. If the loan and repairs cost more than the rent, waiting to sell costs you money, and you would want more for a later sale. If the rent is higher than the bills, waiting pays you, and you could accept less.' },
      { fig: { type: 'line', title: 'An asset at 100 today: forward prices for three levels of net carry', x: 'Time to delivery (years)', y: 'Forward price', yMin: 90, series: [
        { name: 'Net carry +4%', pts: [[0, 100], [0.5, 102.02], [1, 104.08], [1.5, 106.18], [2, 108.33]] },
        { name: 'Net carry +1%', pts: [[0, 100], [0.5, 100.5], [1, 101.01], [1.5, 101.51], [2, 102.02]] },
        { name: 'Net carry −3%', pts: [[0, 100], [0.5, 98.51], [1, 97.04], [1.5, 95.6], [2, 94.18]], dash: true }
      ], note: 'Each line is spot grown at the net carry rate. The longer the wait, the bigger the gap, up or down.' } },
      { p: 'The lines all start at spot. A forward for delivery right now is just a spot deal, so at `T = 0` the two prices must be equal. The same is true at the end of any contract’s life: as delivery comes near, the remaining carry shrinks to nothing and the forward price for that date meets the spot price.' },
      { h3: 'What happens when one thing changes' },
      { table: { caption: 'Effect on the forward price, with everything else held still', head: ['Change', 'Forward price', 'Reason'], rows: [
        ['Spot price rises', 'Rises', 'The asset in the copy costs more'],
        ['Risk-free rate rises', 'Rises', 'The loan in the copy costs more'],
        ['Storage cost rises', 'Rises', 'Holding the asset costs more'],
        ['Dividend or convenience yield rises', 'Falls', 'The forward buyer misses more'],
        ['Interest on the base currency rises', 'Falls', 'It is income on the asset'],
        ['Time to delivery lengthens', 'Moves further from spot', 'Net carry runs for longer'],
        ['Investors become more risk-averse', 'No direct change', 'The copy has no risk; only spot may react']
      ] } },
      { h3: 'Names you will meet later' },
      { p: 'The commodities and futures chapters give names to the two shapes. When prices for later delivery are above spot, the market is in **contango**. When they are below, it is in **backwardation**. You now know the cause of each: positive or negative net carry.' },
      { trap: 'A forward price below spot does not mean that the market expects the asset to fall, and a forward above spot does not mean that it expects a rise. Both follow from carry. This is the most common wrong answer on the topic.' },
      { h3: 'A routine for any pricing question' },
      { list: [
        '**Name the asset and the money.** For currencies, the base currency is the asset',
        '**List what the holder pays and receives** between today and delivery',
        '**Pick the form.** Lumps on dates use present values; steady percentages go in the exponent',
        '**Predict the side.** Decide whether the forward should be above or below spot',
        '**Calculate the fair price,** then compare it with any quoted price',
        '**If they differ,** sell the dear one and buy the cheap one. The profit at expiry is the gap'
      ] },
      { tip: 'Words like "all else equal, which change lowers the forward price?" can be answered with the scooter story. Anything that makes the holder’s wait more pleasant lowers the price. Anything that makes it more costly raises it.' },
      { key: 'Forward above spot means the asset costs more to hold than it brings; forward below spot means the reverse; neither is a forecast.' }
    ] }
  ],
  recap: [
    'Two assets with the same future cash flows must have the same price today; this is the law of one price.',
    'Arbitrage needs no money of your own and carries no risk: buy the cheap one of two equal things and sell the dear one.',
    'An asset with a certain future price must earn exactly the risk-free rate.',
    'Borrowing at the risk-free rate and buying the asset copies a long forward; short selling the asset and lending copies a short forward.',
    'An asset held together with a short forward is a risk-free deposit.',
    'If the quoted forward price is above fair, sell the forward, borrow and buy the asset; if it is below, buy the forward, short the asset and lend.',
    'Trading costs and limits on short selling turn the single fair price into a band.',
    'The forward price is not a forecast: expected future prices include a reward for risk, while forward prices include only the cost of carry.',
    'The cost of carry is interest plus storage, less income and convenience yield, and it can be negative.',
    'Lump sums are brought back to today and added to or taken off spot; steady rates are added and subtracted in the exponent.',
    'Convenience yield is a non-cash benefit of having a scarce good on hand, and it lowers the forward price.',
    'For a currency, the price currency’s interest rate is the cost and the base currency’s rate is the income.',
    'A forward sits above spot when net carry is positive and below spot when it is negative, and the gap grows with time to delivery.'
  ],
  formulas: [
    ['Value today of a sure future price', 'S₀ = S_T ÷ (1 + r)^T'],
    ['Forward payoffs at expiry', 'Long payoff = S_T − F₀(T); Short payoff = F₀(T) − S_T'],
    ['Forward price, no income or costs, yearly compounding', 'F₀(T) = S₀ × (1 + r)^T'],
    ['Forward price, no income or costs, continuous compounding', 'F₀(T) = S₀ × e^(r × T)'],
    ['Forward price with lump-sum costs and income', 'F₀(T) = (S₀ + PV₀(C) − PV₀(I)) × (1 + r)^T'],
    ['Forward price with steady carry', 'F₀(T) = S₀ × e^((r + c − i) × T)'],
    ['Convenience yield implied by market prices', 'i = r + c − ln(F₀(T) ÷ S₀) ÷ T'],
    ['Foreign exchange forward, continuous', 'F_(0,f/d)(T) = S_(0,f/d) × e^((r_f − r_d) × T)'],
    ['Foreign exchange forward, yearly compounding', 'F_(0,f/d)(T) = S_(0,f/d) × ((1 + r_f) ÷ (1 + r_d))^T'],
    ['Expected future price (not the forward price)', 'E(S_T) = S₀ × (1 + r + λ)^T']
  ],
  glossary: [
    ['Law of one price', 'Assets with identical future cash flows must trade at the same price today.'],
    ['Arbitrage', 'Trades that need no money of your own, carry no risk and make a sure profit.'],
    ['No-arbitrage price', 'The only price at which no sure profit can be made; also called the fair price.'],
    ['Replication', 'Building the same cash flows as a derivative from other positions, such as the asset and a loan.'],
    ['Short sale', 'Borrowing an asset and selling it now, with a promise to buy it back and return it later.'],
    ['Risk-free rate', 'The return on lending that is certain to be repaid.'],
    ['Spot price', 'The price for buying or selling an asset now.'],
    ['Forward price', 'The price fixed today at which an asset will change hands on a later date.'],
    ['Expected future price', 'The average of the prices that investors think possible at a later date; an opinion, not a contract price.'],
    ['Risk premium', 'The extra return above the risk-free rate that investors require for bearing risk.'],
    ['Cash-and-carry arbitrage', 'Selling an overpriced forward, borrowing, buying the asset and holding it for delivery.'],
    ['Reverse cash-and-carry arbitrage', 'Buying an underpriced forward, short selling the asset and lending the proceeds.'],
    ['No-arbitrage band', 'The range of forward prices around the fair price inside which trading costs remove any sure profit.'],
    ['Cost of carry', 'The net of the costs and benefits of holding an asset until a later date.'],
    ['Opportunity cost', 'What you give up by using money one way and not another; here, the risk-free interest not earned.'],
    ['Storage cost', 'The cost of keeping a physical asset, including insurance and spoilage.'],
    ['Convenience yield', 'The non-cash benefit of having a physical asset on hand when it is scarce.'],
    ['Continuous compounding', 'Adding interest at every instant, so money grows by the factor e to the power of rate times time.'],
    ['Contango', 'Prices for later delivery are above the spot price.'],
    ['Backwardation', 'Prices for later delivery are below the spot price.']
  ],
  checks: [
    ['1000*(50.40-50)', '400'],
    ['100*Math.pow(1.04,-1)', '96.1538'], ['95.5+95.5*0.04', '99.32'], ['100-95.5*1.04', '0.68'], ['97*1.04', '100.88'], ['97*1.04-100', '0.88'],
    ['50+50*0.04', '52.00'], ['50*Math.sqrt(Math.sqrt(1.04))', '50.4927'], ['50*1.04*1.04', '54.0800'],
    ['(52/50-1)*100', '4.00'],
    ['1000*(53.10-50*1.04)', '1,100'], ['1000*(50*1.04-51.20)', '800'], ['(53.10-52)/1.04', '1.0577'], ['(52-51.2)/1.04', '0.7692'],
    ['50.05+50.05*0.045', '52.30225'], ['49.95+49.95*0.035', '51.69825'],
    ['50*(1+0.04+0.045)', '54.25'], ['50*0.045', '2.25'], ['55*1.04', '57.20'],
    ['2/Math.sqrt(1.04)', '1.9612'], ['80-2/Math.sqrt(1.04)', '78.0388'], ['80*1.04-2*Math.sqrt(1.04)', '81.1604'], ['80*1.04', '83.20'], ['2*Math.sqrt(1.04)', '2.0396'],
    ['9000*1.04+180*1.04', '9,547.20'], ['9000*1.04+180', '9,540.00'], ['180*0.04', '7.20'],
    ['50*1.02*1.02', '52.0200'], ['50*Math.pow(1+0.04/12,12)', '52.0371'], ['50*Math.exp(0.04)', '52.0405'], ['Math.log(1.04)*100', '3.9221'], ['Math.exp(0.04)', '1.0408'],
    ['4000*Math.exp(0.04*0.75)/Math.exp(0.015*0.75)', '4,075.71'], ['4000*Math.exp(0.03)', '4,121.82'], ['4000*Math.exp(0.03)-4000*Math.exp(0.01875)', '46'],
    ['75*Math.exp(0.02)*Math.exp(0.015)', '77.6715'], ['75*Math.exp(0.02)', '76.5151'], ['75*Math.exp(0.035)-75*Math.exp(0.02)', '1.16'], ['79-75*Math.exp(0.035)', '1.3285'],
    ['75/Math.exp(0.01)', '74.2537'], ['(0.07-Math.log(74.25373753/75)/0.5)*100', '9'],
    ['1.1*Math.exp(0.02)/Math.exp(0.0125)', '1.1083'], ['1/Math.exp(0.0125)', '0.9876'], ['1.1/Math.exp(0.0125)', '1.0863'],
    ['1.1*1.04/1.025', '1.1161'], ['1e6/1.025', '975,609.76'], ['1.1e6/1.025', '1,073,170.73'], ['1.1e6*1.04/1.025', '1,116,097.56'], ['1.125e6-1.1e6*1.04/1.025', '8,902.44'],
    ['100*Math.exp(0.08)', '108.33'], ['100*Math.exp(0.02)', '102.02'], ['100*Math.exp(-0.06)', '94.18']
  ]
});
