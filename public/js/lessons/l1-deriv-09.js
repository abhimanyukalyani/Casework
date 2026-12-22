/* Level I Derivatives, Learning Module 9: Option Replication Using Put-Call Parity.
   Original teaching text written for this site. */
LESSON('r1-deriv-09', {
  minutes: 70,
  why: 'The last chapter showed what pushes the price of an option up or down. This one ties the price of a call to the price of a put with a single line of arithmetic, called put-call parity. Once you own that line you can build any one of a call, a put, a share or a risk-free bond out of the other three, spot a free profit when prices disagree, and even see a company’s shares and debt as options. The next chapter finds the price of one option from scratch; parity then hands you the other.',
  before: ['r1-deriv-02', 'r1-deriv-04', 'r1-deriv-05', 'r1-deriv-08'],
  outcomes: [
    'Explain put-call parity for European options, use it to price an option or build a synthetic position, and show the arbitrage when it fails',
    'Explain put-call-forward parity for European options, and apply option parity to the value of a company’s equity and debt'
  ],
  parts: [
    { from: 'two-ways', h: 'Build two packages', why: 'Parity is a comparison of two portfolios, so we first need to know exactly what each one pays.' },
    { from: 'parity', h: 'Set their costs equal', why: 'The two packages turn out to pay the same, and that forces a link between today’s prices.' },
    { from: 'synthetic-options', h: 'Rearrange the link', why: 'One equation with four pieces can be solved for any piece, which gives a recipe for building it from the others.' },
    { from: 'arbitrage', h: 'See what keeps it true', why: 'A recipe that costs less than the real thing is a free profit, so here we take that profit step by step.' },
    { from: 'forward-parity', h: 'Carry the idea further', why: 'The same reasoning works with a forward in place of the share, and with a whole company in place of the share.' }
  ],
  sections: [

    { id: 'two-ways', h: 'Two ways to join the upside and cap the loss', q: 'How can you share in a rise without suffering the whole of a fall?',
      link: 'We start with the everyday wish behind this chapter, because two quite different purchases satisfy it, and comparing them is the whole idea.',
      los: [0], blocks: [
      { h3: 'One wish, two shopping lists' },
      { p: 'Nadia and Tom both like the shares of Larkmere Ferries, an invented company, trading at $60. Both want to gain if the price climbs over the next six months. Neither can bear a large loss.' },
      { list: [
        '**Nadia** buys the share and also buys insurance on it. If the price falls, the insurance makes up the shortfall.',
        '**Tom** does not buy the share. They put most of the money in a safe deposit and spend the rest on the right to buy the share later at a fixed price. If the price falls, they still have the deposit.'
      ] },
      { eg: 'You want a flat in a building that is not finished. You could buy it now and insure it against a fall in value. Or you could keep your money in the bank and pay a small fee for the right to buy the flat later at today’s agreed price. Either way you gain if flats become dearer, and you are protected if they become cheaper.' },
      { h3: 'The two options, in one line each' },
      { p: 'Nadia’s insurance is a put option and Tom’s right to buy is a call option. Here is the recap from the earlier chapters on options. The buyer of an option pays a **premium** today. The option then gives a right, never a duty.' },
      { table: { caption: 'What each option pays its owner at expiration', head: ['Option', 'The right it gives', 'Payoff at expiration'], rows: [
        ['Call', 'To buy the share at the exercise price X', '`max(0, S_T − X)`'],
        ['Put', 'To sell the share at the exercise price X', '`max(0, X − S_T)`']
      ] } },
      { p: 'The word `max` means "take the larger of the two". If the share ends at $70, a call with an exercise price of $62 pays `max(0, 70 − 62) = 8` and the matching put pays `max(0, 62 − 70) = 0`. **Payoff** means what you receive at expiration, before taking off the premium you paid.' },
      { h3: 'The prices we use all chapter' },
      { p: 'Every number for Larkmere comes from the table below. The options are **European**, which means that they can be exercised only on the expiration date. Larkmere pays no dividend in the next six months.' },
      { table: { caption: 'The running example: Larkmere Ferries, per share', head: ['Item', 'Symbol', 'Value'], rows: [
        ['Share price today', '`S₀`', '$60.00'],
        ['Share price at expiration, unknown today', '`S_T`', '?'],
        ['Exercise price of the call and of the put', '`X`', '$62.00'],
        ['Time to expiration, in years', '`T`', '0.5'],
        ['Risk-free rate, per year, compounded annually', '`r`', '5%'],
        ['Call premium today', '`c₀`', '$4.10'],
        ['Put premium today', '`p₀`', 'to be found']
      ] } },
      { p: 'We have left the put premium blank on purpose. By the middle of the chapter you will be able to fill it in, and there will be only one answer.' },
      { h3: 'What a safe deposit costs' },
      { p: 'Tom’s deposit should grow to exactly $62 in six months, so that it can pay the exercise price. We treat it as a **risk-free zero-coupon bond**: a safe loan that pays one amount on one date. Its cost today is the **present value** of 62, which means the sum that grows into 62 at the risk-free rate.' },
      { formula: 'PV(X) = X ÷ (1 + r)^T', name: 'Cost today of a risk-free bond that pays X', vars: [['X', 'the amount the bond pays at expiration, equal to the exercise price'], ['r', 'annual risk-free rate, as a decimal'], ['T', 'time to expiration in years']], where: 'Some books write the same thing as `X(1 + r)^(−T)`.' },
      { worked: { title: 'Worked example: the cost of a certain $62 in six months', setup: 'The risk-free rate is 5% a year and the bond pays 62 in half a year.',
        steps: [
          'Growth of 1 over half a year: `1.05^(0.5) = 1.024695`',
          'Divide the payment by the growth: `62 ÷ 1.024695 = **60.5058**`',
          'Calculator: enter 0.5 for N, 5 for I/Y, 0 for PMT and 62 for FV, then compute PV. The screen shows −60.5058, negative because you pay it out.'
        ],
        answer: 'A certain $62 in six months costs $60.5058 today. We will use this number again and again.' } },
      { trap: 'Do not just halve the rate. `62 ÷ 1.025 = 60.4878` treats 5% as simple interest. With an annually compounded rate, the half goes in the power: `1.05^(0.5)`.' },
      { key: 'A call is the right to buy at X, a put is the right to sell at X, and a certain payment of X at expiration costs `X ÷ (1 + r)^T` today.' }
    ] },

    { id: 'protective-put', h: 'The protective put: own the share and insure it', q: 'What do you end up with if you buy a share and a put on it?',
      link: 'You have the wish, the two options and the prices. Take Nadia’s package first, because insurance on something you own is the easier of the two to picture.',
      los: [0], blocks: [
      { h3: 'A floor under the price' },
      { p: 'Nadia buys one share and one put on it. If the share ends below $62, they use the put and sell the share for $62. If it ends above $62, they let the put expire and keep the share. So $62 is the least the package can be worth.' },
      { eg: 'It works like full insurance on a phone. If the phone breaks, the insurer pays its insured value. If it does not break, you still have the phone. You never lose more than the insurance premium and any gap between what you paid and what is insured.' },
      { def: ['Protective put', 'A share together with a long put on that share. The put sets a minimum value equal to the exercise price, and the share keeps all of the upside.'] },
      { h3: 'Check every possible ending' },
      { p: 'A claim about payoffs has to hold for every share price at expiration, not just a convenient one. The table tries five prices: two below the exercise price, one equal to it and two above it.' },
      { table: { caption: 'Protective put at expiration, exercise price $62', head: ['Share ends at `S_T`', 'Share is worth', 'Put pays', 'Total'], rows: [
        ['$40', '40', '22', '**62**'],
        ['$55', '55', '7', '**62**'],
        ['$62', '62', '0', '**62**'],
        ['$70', '70', '0', '**70**'],
        ['$85', '85', '0', '**85**']
      ] } },
      { p: 'Read the first two rows closely. Each dollar the share loses below $62 is a dollar the put gains. The two movements cancel, so the total stays at 62.' },
      { fig: { type: 'line', title: 'The put turns the falling part of the line into a floor at $62', x: 'Share price at expiration ($)', y: 'Payoff ($)', xTicks: [40, 50, 62, 70, 80, 85], series: [{ name: 'Protective put', pts: [[40, 62], [55, 62], [62, 62], [70, 70], [85, 85]] }, { name: 'Share alone', pts: [[40, 40], [55, 55], [62, 62], [70, 70], [85, 85]], dash: true }], note: 'Above $62 the two lines are the same line.' } },
      { h3: 'The same thing as one expression' },
      { p: 'There are only two cases. If `S_T` is below X, the total is `S_T + (X − S_T) = X`. If `S_T` is X or more, the total is `S_T + 0 = S_T`. In both cases the owner has whichever is larger, the share price or the exercise price.' },
      { formula: 'Payoff = S_T + max(0, X − S_T) = max(S_T, X)', name: 'Protective put at expiration', vars: [['S_T', 'share price at expiration'], ['X', 'exercise price of the put']] },
      { trap: 'A protective put is a share plus a **bought** put. If a question says that the investor wrote (sold) the put, the package has no floor at all: falls in the share are made worse, not better.' },
      { key: 'A share plus a long put is worth `max(S_T, X)` at expiration: never less than the exercise price, with all of the upside.' }
    ] },

    { id: 'fiduciary-call', h: 'The fiduciary call: a safe bond and a right to buy', q: 'What do you end up with if you lend safely and buy a call?',
      link: 'Nadia’s package pays the larger of the share price and $62. Now open Tom’s package, which contains no share at all, and see what it pays.',
      los: [0], blocks: [
      { h3: 'Money set aside, plus a ticket' },
      { p: 'Tom buys a risk-free bond that will pay exactly $62 at expiration, and one call with an exercise price of $62. The bond is the money set aside. The call is the ticket that lets them swap that money for the share if the share is worth more.' },
      { p: 'If the share ends below $62, the call is worthless and Tom keeps the $62 from the bond. If the share ends above $62, Tom uses the $62 to pay the exercise price and walks away with the share.' },
      { eg: 'You hold a gift card worth $62 and a voucher that lets you buy a certain jacket for $62. If the shop now sells the jacket for $85, you use both and own an $85 jacket. If the shop sells it for $40, you ignore the voucher and still have $62 to spend.' },
      { def: ['Fiduciary call', 'A long call together with a risk-free zero-coupon bond that pays the exercise price on the call’s expiration date.'] },
      { h3: 'Check the same five endings' },
      { p: 'To compare the two packages fairly, use exactly the same share prices as in the last section.' },
      { table: { caption: 'Fiduciary call at expiration, exercise price $62', head: ['Share ends at `S_T`', 'Bond pays', 'Call pays', 'Total'], rows: [
        ['$40', '62', '0', '**62**'],
        ['$55', '62', '0', '**62**'],
        ['$62', '62', '0', '**62**'],
        ['$70', '62', '8', '**70**'],
        ['$85', '62', '23', '**85**']
      ] } },
      { fig: { type: 'line', title: 'A flat bond plus a call bends upwards at $62', x: 'Share price at expiration ($)', y: 'Payoff ($)', xTicks: [40, 50, 62, 70, 80, 85], series: [{ name: 'Fiduciary call', pts: [[40, 62], [55, 62], [62, 62], [70, 70], [85, 85]] }, { name: 'Bond alone', pts: [[40, 62], [62, 62], [85, 62]], dash: true }, { name: 'Call alone', pts: [[40, 0], [62, 0], [70, 8], [85, 23]] }], note: 'Add the call line to the bond line and you get the fiduciary call.' } },
      { h3: 'The same thing as one expression' },
      { p: 'If `S_T` is X or less, the total is `X + 0 = X`. If `S_T` is above X, the total is `X + (S_T − X) = S_T`. Once more the owner has whichever is larger.' },
      { formula: 'Payoff = X + max(0, S_T − X) = max(S_T, X)', name: 'Fiduciary call at expiration', vars: [['X', 'amount the bond pays, equal to the call’s exercise price'], ['S_T', 'share price at expiration']] },
      { trap: 'The bond’s **face value** is the exercise price; its **cost** is the present value of the exercise price. An answer that says "buy a bond with a face value of the present value of X" has mixed up the two.' },
      { key: 'A call plus a bond that pays X is also worth `max(S_T, X)` at expiration, although it contains no share.' }
    ] },

    { id: 'parity', h: 'Put-call parity: same payoff, so same price', q: 'If two packages always pay the same, what must be true of their prices?',
      link: 'Put the last two tables together and their totals match in every row. This section turns that match into the central equation of the chapter.',
      los: [0], blocks: [
      { h3: 'The two totals are identical' },
      { p: 'Here are both packages in one table. Nothing new is added; the totals are copied from the last two sections.' },
      { table: { caption: 'Protective put and fiduciary call, ending by ending', head: ['Share ends at', 'Share + put', 'Bond + call'], rows: [
        ['$40', '`40 + 22 = **62**`', '`62 + 0 = **62**`'],
        ['$55', '`55 + 7 = **62**`', '`62 + 0 = **62**`'],
        ['$62', '`62 + 0 = **62**`', '`62 + 0 = **62**`'],
        ['$70', '`70 + 0 = **70**`', '`62 + 8 = **70**`'],
        ['$85', '`85 + 0 = **85**`', '`62 + 23 = **85**`']
      ] } },
      { h3: 'So they must cost the same today' },
      { p: 'An earlier chapter introduced the **law of one price**: two things that give identical cash flows in every future state must sell for the same price today. If they did not, people would buy the cheap one, sell the dear one and keep the difference. We carry out that trade in full later on.' },
      { p: 'The protective put costs `S₀ + p₀`. The fiduciary call costs `c₀ + PV(X)`. Set the two costs equal and you have **put-call parity**.' },
      { formula: 'S₀ + p₀ = c₀ + X ÷ (1 + r)^T', name: 'Put-call parity', vars: [['S₀', 'share price today'], ['p₀', 'premium today of a European put'], ['c₀', 'premium today of a European call'], ['X', 'exercise price, the same for both options'], ['r', 'annual risk-free rate'], ['T', 'years to expiration, the same for both options and the bond']], where: 'Read it as: share plus put equals call plus bond.' },
      { tip: 'A way to remember the order: **S**hare and **P**ut go together, **C**all and **B**ond go together. The put protects a share you own; the bond pays for the share the call lets you buy.' },
      { h3: 'Filling in the missing put price' },
      { worked: { title: 'Worked example: the Larkmere put', setup: 'The share is 60, the six-month call with exercise price 62 costs 4.10, and the risk-free rate is 5%. Find the put premium.',
        steps: [
          'Bond cost: `PV(X) = 62 ÷ 1.05^(0.5) = 60.5058`',
          'Cost of the fiduciary call: `4.10 + 60.5058 = 64.6058`',
          'The protective put must cost the same: `60 + p₀ = 64.6058`',
          'Take 60 from both sides: `p₀ = 64.6058 − 60 = **4.6058**`'
        ],
        answer: 'The put must cost about $4.61. No other price is consistent with the share, the call and the interest rate.' } },
      { h3: 'Same payoff and same cost means same profit' },
      { p: '**Profit** is the payoff less what you paid. (As in the earlier options chapter, we ignore interest on the premium.) Both packages cost 64.6058, so their profits are equal too. At a share price of $40, each loses `62 − 64.6058 = −2.6058`. At $85, each gains `85 − 64.6058 = 20.3942`. Someone who held only the share would have lost 20 and gained 25.' },
      { p: 'That shows the trade in plain terms. Protection cuts the loss from 20 to 2.6058 in the first case, and it costs the put premium of 4.6058 out of the gain in the second.' },
      { key: 'Because a protective put and a fiduciary call pay the same in every outcome, `S₀ + p₀ = c₀ + X ÷ (1 + r)^T`.' }
    ] },

    { id: 'conditions', h: 'What parity needs, and what it does not', q: 'When can you trust this equation, and what does it leave out?',
      link: 'You have used parity once and it gave a single answer. Before leaning on it harder, be clear about which facts it relied on.',
      los: [0], blocks: [
      { h3: 'What must match' },
      { p: 'The proof worked only because every piece lined up. Take away any one of these and the two packages no longer pay the same.' },
      { list: [
        '**Same underlying.** The call and the put are on the share that sits in the equation.',
        '**Same exercise price.** Both options use X, and the bond pays that same X.',
        '**Same expiration date.** The two options and the bond all end on one day.',
        '**European exercise.** Nobody can act before expiration, so the payoff tables tell the whole story.',
        '**No income from the share before expiration**, or an adjustment for it, which comes below.'
      ] },
      { trap: 'If a question gives you a call with an exercise price of 62 and a put with an exercise price of 65, or options that expire in different months, parity does not link them. Look for this mismatch before you calculate.' },
      { h3: 'American options' },
      { p: 'An **American option** can be exercised on any day up to expiration. The holder might exercise early, so the two packages may not reach expiration intact, and the exact equation is lost. If a question asks for parity, check that the options are European.' },
      { h3: 'What you do not need to know' },
      { p: 'Look at what is missing from the equation. There is no forecast of the share price, no probability of a rise and no volatility. An optimist and a pessimist must agree on the **gap** between the call and the put, even if they disagree about everything else.' },
      { p: 'Volatility still matters for the **level** of each premium. More volatility raises the call and the put. But parity says that it raises both by the same amount, because everything else in `c₀ − p₀ = S₀ − PV(X)` is unchanged.' },
      { formula: 'c₀ − p₀ = S₀ − X ÷ (1 + r)^T', name: 'Put-call parity as a gap', vars: [['c₀ − p₀', 'how much more the call costs than the put'], ['S₀', 'share price today'], ['X ÷ (1 + r)^T', 'present value of the exercise price']] },
      { worked: { title: 'Worked example: the gap for Larkmere', setup: 'Use the running prices. Then suppose that volatility rises and the call goes from 4.10 to 5.00, with nothing else changed.',
        steps: [
          'Gap from the share and the bond: `60 − 60.5058 = −0.5058`',
          'Check with the premiums: `4.10 − 4.6058 = −0.5058`. The put costs a little more, because the exercise price is worth more today than the share.',
          'After the change, the gap is still −0.5058, so the new put premium is `5.00 + 0.5058 = **5.5058**`'
        ],
        answer: 'The call rose by 0.90 and so did the put. Parity fixes the gap, not the level.' } },
      { tip: 'A quick sense check. If the share price is above the present value of the exercise price, the call costs more than the put. If it is below, the put costs more. The right benchmark is `PV(X)`, not X itself.' },
      { h3: 'If the share pays a dividend' },
      { p: 'Someone who owns the share collects a dividend paid before expiration. Someone who holds the call and the bond does not. The two packages match again only if we take the present value of that dividend off the share price: replace `S₀` with `S₀ − PV(dividend)`.' },
      { worked: { title: 'Worked example: parity with a dividend', setup: 'Suppose instead that Larkmere will pay a certain dividend of $1.00 in three months, and that the call is quoted at 3.60. Everything else is as before.',
        steps: [
          'Present value of the dividend: `1.00 ÷ 1.05^(0.25) = 0.9879`',
          'Share price without the dividend: `60 − 0.9879 = 59.0121`',
          'Put: `p₀ = c₀ + PV(X) − 59.0121 = 3.60 + 60.5058 − 59.0121 = **5.0937**`'
        ],
        answer: 'A dividend makes puts dearer and calls cheaper, because it leaves a lower share price behind. The rest of the chapter goes back to no dividend.' } },
      { key: 'Parity needs European options on one underlying with one exercise price and one expiration date; it fixes the gap between call and put, without any forecast or volatility.' }
    ] },

    { id: 'synthetic-options', h: 'Building a synthetic call and a synthetic put', q: 'Can you make an option you cannot buy out of things that you can?',
      link: 'The equation is now safe to use. So far you solved it for a price; the same algebra also tells you which trades to make, and that is far more powerful.',
      los: [0], blocks: [
      { h3: 'From algebra to a shopping list' },
      { p: 'Suppose that the market sells calls on a share but no puts. You can still have a put, by holding other things that together behave exactly like one. A position built this way is called **synthetic**. The construction is called **replication**, because it copies the payoff.' },
      { eg: 'If the shop has no self-raising flour, you use plain flour and baking powder in the right amounts. The cake cannot tell the difference. Parity is the recipe, and it lists the exact amounts.' },
      { h3: 'How to read the signs' },
      { p: 'Rearrange parity so that the thing you want stands alone. Then read the other side term by term. A plus sign means own it. A minus sign means owe it.' },
      { table: { caption: 'Turning signs into trades', head: ['Term', 'With a plus sign', 'With a minus sign'], rows: [
        ['`S₀`', 'Buy the share', 'Sell the share short'],
        ['`c₀`', 'Buy the call', 'Sell (write) the call'],
        ['`p₀`', 'Buy the put', 'Sell (write) the put'],
        ['`PV(X)`', 'Buy the bond: lend `PV(X)` and receive X', 'Sell the bond: borrow `PV(X)` and repay X']
      ] } },
      { p: 'To **sell short** means to borrow a share, sell it now and buy it back later to return it. You gain if the price falls. Its value to you at expiration is `−S_T`, because that is what it costs to buy the share back.' },
      { h3: 'A synthetic call' },
      { p: 'Start from `S₀ + p₀ = c₀ + PV(X)`. Take `PV(X)` from both sides and the call stands alone.' },
      { formula: 'c₀ = S₀ + p₀ − X ÷ (1 + r)^T', name: 'Synthetic long call', vars: [['S₀', 'plus: buy the share'], ['p₀', 'plus: buy the put'], ['X ÷ (1 + r)^T', 'minus: borrow this amount and repay X at expiration']] },
      { worked: { title: 'Worked example: make the Larkmere call', setup: 'Buy the share, buy the put at 4.6058 and borrow the present value of 62. Check the cost, then the payoff at 40 and at 70.',
        steps: [
          'Cost: `60 + 4.6058 − 60.5058 = **4.1000**`, the price of the real call',
          'If the share ends at 40: `40 + 22 − 62 = 0`. The real call pays 0.',
          'If the share ends at 70: `70 + 0 − 62 = 8`. The real call pays 8.'
        ],
        answer: 'A call is a share bought with borrowed money, plus a put that cancels the damage if the share falls.' } },
      { h3: 'A synthetic put' },
      { p: 'Go back to `S₀ + p₀ = c₀ + PV(X)` and take `S₀` from both sides.' },
      { formula: 'p₀ = c₀ + X ÷ (1 + r)^T − S₀', name: 'Synthetic long put', vars: [['c₀', 'plus: buy the call'], ['X ÷ (1 + r)^T', 'plus: buy the bond that pays X'], ['S₀', 'minus: sell the share short']] },
      { worked: { title: 'Worked example: make the Larkmere put', setup: 'Buy the call at 4.10, buy the bond at 60.5058 and sell the share short at 60.',
        steps: [
          'Cost: `4.10 + 60.5058 − 60 = **4.6058**`, the price of the real put',
          'If the share ends at 40: the call pays 0, the bond pays 62, and buying back the share costs 40, so `0 + 62 − 40 = 22`. The real put pays 22.',
          'If the share ends at 70: `8 + 62 − 70 = 0`. The real put pays 0.'
        ],
        answer: 'A put is a short share with the sale price kept safe in a bond, plus a call that caps the loss if the share rises.' } },
      { trap: 'Questions like to offer "long call, long bond, **long** share" for the synthetic put. The share must be short, because a put gains when the share falls. Ask which way the target moves, and the wrong options drop out before you do any algebra.' },
      { key: 'Solve parity for the option you want, then trade the signs: plus means buy or lend, minus means sell or borrow.' }
    ] },

    { id: 'synthetic-share-bond', h: 'Building a synthetic share and a synthetic bond', q: 'Can two options stand in for a share, or for a safe deposit?',
      link: 'The recipe made both options. The equation has two more pieces, the share and the bond, and you make them in the same way.',
      los: [0], blocks: [
      { h3: 'A synthetic share' },
      { p: 'Take `p₀` from both sides of parity so that the share stands alone. The minus sign on the put tells you to sell it.' },
      { formula: 'S₀ = c₀ + X ÷ (1 + r)^T − p₀', name: 'Synthetic long share', vars: [['c₀', 'plus: buy the call'], ['X ÷ (1 + r)^T', 'plus: buy the bond that pays X'], ['p₀', 'minus: sell the put']] },
      { p: 'Why does it work? The bond gives you 62 at expiration, and one way or another you spend it on the share. If the share is above 62, you choose to buy it with your call. If the share is below 62, the person who bought your put makes you buy it. Either way you pay 62 and own one share.' },
      { worked: { title: 'Worked example: make a Larkmere share', setup: 'Buy the call at 4.10, buy the bond at 60.5058 and sell the put at 4.6058.',
        steps: [
          'Cost: `4.10 + 60.5058 − 4.6058 = **60.0000**`, the share price',
          'If the share ends at 40: the call pays 0, the bond pays 62 and the sold put costs you 22, so `0 + 62 − 22 = 40`',
          'If the share ends at 70: `8 + 62 − 0 = 70`'
        ],
        answer: 'The package is worth the share price at expiration, whatever that turns out to be.' } },
      { h3: 'A synthetic bond' },
      { p: 'Now take `c₀` from both sides, so that the bond stands alone.' },
      { formula: 'X ÷ (1 + r)^T = S₀ + p₀ − c₀', name: 'Synthetic long bond (lending)', vars: [['S₀', 'plus: buy the share'], ['p₀', 'plus: buy the put'], ['c₀', 'minus: sell the call']] },
      { p: 'This one surprises people, because a risky share and two options add up to something with no risk at all. The put removes everything below 62 and the sold call gives away everything above 62. All that is left is 62.' },
      { eg: 'You own a painting. One friend promises to buy it for $62 whenever you like. Another friend has the right to buy it from you for $62. Whichever way its value goes, you will part with it for $62. Your painting has turned into a deposit.' },
      { worked: { title: 'Worked example: make a safe 5% deposit', setup: 'Buy the share at 60, buy the put at 4.6058 and sell the call at 4.10.',
        steps: [
          'Cost: `60 + 4.6058 − 4.10 = **60.5058**`',
          'If the share ends at 40: `40 + 22 − 0 = 62`',
          'If the share ends at 70: `70 + 0 − 8 = 62`',
          'Growth over half a year: `62 ÷ 60.5058 = 1.024695`',
          'Annual rate: square the half-year growth, `1.024695² − 1 = 5.00%`'
        ],
        answer: 'The package earns exactly the risk-free rate, as anything without risk must.' } },
      { tip: 'A question may give the share, the call and the put and ask for the **risk-free rate**. Use the synthetic bond: work out `S₀ + p₀ − c₀`, divide it into X, and raise the result to the power `1 ÷ T`. Then subtract 1.' },
      { h3: 'Flip every sign for the short version' },
      { p: 'To build the opposite position, reverse every trade. A synthetic **short** share is a short call, a long put and borrowing. A synthetic **loan** (borrowing) is a short share, a short put and a long call.' },
      { key: 'Share = long call + long bond + short put; bond = long share + long put + short call.' }
    ] },

    { id: 'covered-call', h: 'The covered call and its twin', q: 'What are you really holding when you own a share and sell a call on it?',
      link: 'Each piece can now be made alone. Move two pieces at once and parity explains a very common strategy, the covered call.',
      los: [0], blocks: [
      { h3: 'Rent out the upside' },
      { p: 'Many investors own a share and sell a call on it. They collect the premium today. In return, they give up any gain above the exercise price, because the buyer of the call will take the share for that price.' },
      { eg: 'You own a flat and sell someone the right to buy it for $62,000. You pocket the fee. If flats soar, you must still sell for $62,000. If flats fall, the fee softens the blow, but the fall is yours.' },
      { def: ['Covered call', 'A long share together with a short call on it. The share "covers" the promise to deliver if the call is exercised.'] },
      { h3: 'Rearranging parity for it' },
      { p: 'Start with `S₀ + p₀ = c₀ + PV(X)`. Take `c₀` and `p₀` from both sides.' },
      { formula: 'S₀ − c₀ = X ÷ (1 + r)^T − p₀', name: 'Covered call parity', vars: [['S₀ − c₀', 'covered call: long share, short call'], ['X ÷ (1 + r)^T − p₀', 'long risk-free bond, short put']], where: 'Both packages pay the smaller of `S_T` and X at expiration.' },
      { p: 'So a covered call is the same thing as a safe bond plus a **sold put**. That may feel wrong at first, since the covered call has no put in it. The table settles it.' },
      { table: { caption: 'Covered call and its twin at expiration, exercise price $62', head: ['Share ends at', 'Share − call', 'Bond − put'], rows: [
        ['$40', '`40 − 0 = **40**`', '`62 − 22 = **40**`'],
        ['$55', '`55 − 0 = **55**`', '`62 − 7 = **55**`'],
        ['$62', '`62 − 0 = **62**`', '`62 − 0 = **62**`'],
        ['$70', '`70 − 8 = **62**`', '`62 − 0 = **62**`'],
        ['$85', '`85 − 23 = **62**`', '`62 − 0 = **62**`']
      ] } },
      { fig: { type: 'line', title: 'The covered call keeps the downside and stops at $62', x: 'Share price at expiration ($)', y: 'Payoff ($)', xTicks: [40, 50, 62, 70, 80, 85], series: [{ name: 'Covered call', pts: [[40, 40], [55, 55], [62, 62], [70, 62], [85, 62]] }, { name: 'Share alone', pts: [[40, 40], [55, 55], [62, 62], [70, 70], [85, 85]], dash: true }], note: 'The protective put bends the other way: it stops the fall and keeps the rise.' } },
      { worked: { title: 'Worked example: cost and profit of the Larkmere covered call', setup: 'Buy the share at 60 and sell the call at 4.10.',
        steps: [
          'Cost of the covered call: `60 − 4.10 = **55.9000**`',
          'Cost of the twin: `60.5058 − 4.6058 = **55.9000**`',
          'Largest profit, when the share ends at 62 or more: `62 − 55.90 = 6.10`',
          'Break-even share price: 55.90, since below 62 the package is worth the share price'
        ],
        answer: 'Both routes cost 55.90 and pay the same. The most the investor can make is 6.10, and the loss grows dollar for dollar below 55.90.' } },
      { trap: 'A covered call is not the same as a short put alone. It equals a short put **plus** a long bond. The two have the same shape, but the short put needs no large payment today and the covered call does.' },
      { h3: 'Every version on one page' },
      { p: 'Here is the full set of recipes, with the Larkmere cost of each. The third column always matches the market price of the thing being copied.' },
      { table: { caption: 'Parity rearranged, with Larkmere prices', head: ['You want', 'Hold this', 'Cost'], rows: [
        ['Long call', 'Share + put − bond', '`60 + 4.6058 − 60.5058 = 4.1000`'],
        ['Long put', 'Call + bond − share', '`4.10 + 60.5058 − 60 = 4.6058`'],
        ['Long share', 'Call + bond − put', '`4.10 + 60.5058 − 4.6058 = 60.0000`'],
        ['Long bond', 'Share + put − call', '`60 + 4.6058 − 4.10 = 60.5058`'],
        ['Covered call', 'Bond − put', '`60.5058 − 4.6058 = 55.9000`'],
        ['Protective put', 'Call + bond', '`4.10 + 60.5058 = 64.6058`']
      ] } },
      { tip: 'You need only one line from memory: share plus put equals call plus bond. Every row of this table takes one or two moves of school algebra.' },
      { key: 'A covered call (long share, short call) equals a long bond and a short put; both pay `min(S_T, X)`, the smaller of the two.' }
    ] },

    { id: 'arbitrage', h: 'When parity fails: taking the free profit', q: 'What exactly would you do if the market got one of these prices wrong?',
      link: 'Every package has matched its twin to the cent because we set the put price ourselves. Real quotes come from traders, so see what happens when they do not match.',
      los: [0], blocks: [
      { h3: 'The plan never changes' },
      { p: '**Arbitrage** means a profit with no risk and none of your own money. When two packages pay the same but cost different amounts, you sell the dear one and buy the cheap one. At expiration, what you receive from one is exactly what you owe on the other.' },
      { eg: 'One stall will pay $65.20 for a basket of fruit, and the stall next to it sells the same basket for $64.61. You buy at the second and deliver to the first. The fruit cancels out, and 59 cents stays with you.' },
      { fig: { type: 'flow', title: 'Four steps to any parity arbitrage', steps: [['Price both packages', 'Share plus put, and call plus bond'], ['Sell the dear one', 'Reverse every piece in it'], ['Buy the cheap one', 'Take every piece as written'], ['Check expiration', 'Every ending must add up to zero']] } },
      { h3: 'Case 1: the put is too dear' },
      { p: 'Parity says that the Larkmere put is worth 4.6058. Suppose that it is quoted at 5.20, while the share (60), the call (4.10) and the rate (5%) are unchanged.' },
      { worked: { title: 'Worked example: which side is dear?', setup: 'Compare the two packages at the quoted prices.',
        steps: [
          'Protective put: `60 + 5.20 = 65.2000`',
          'Fiduciary call: `4.10 + 60.5058 = 64.6058`',
          'Difference: `65.2000 − 64.6058 = **0.5942**`',
          'The protective put is dear, so sell it: sell the share short and sell the put.',
          'The fiduciary call is cheap, so buy it: buy the call and buy the bond.'
        ],
        answer: 'The trade should bring in 0.5942 per share today. Now prove that nothing is owed later.' } },
      { table: { caption: 'Case 1 cash flows per share: + is money in, − is money out', head: ['Trade', 'Today', 'If the share ends at 50', 'If the share ends at 75'], rows: [
        ['Sell the share short', '+60.0000', '−50', '−75'],
        ['Sell the put', '+5.2000', '−12', '0'],
        ['Buy the call', '−4.1000', '0', '+13'],
        ['Buy the bond (lend)', '−60.5058', '+62', '+62'],
        ['**Total**', '**+0.5942**', '**0**', '**0**']
      ] } },
      { p: 'The two endings stand for all the others. Below 62, the put is exercised against you: you pay 62 from the bond, receive a share, and return that share to its lender. Above 62, you exercise your call: you pay 62 from the bond, receive a share, and return it. In every case the 62 and the share settle everything.' },
      { p: 'On options covering 10,000 shares, the profit is `10,000 × 0.594195 = $5,942` today, with no outlay and no risk. That is why the mispricing cannot last. Traders sell the put, which pushes its price down, and buy the call, which pushes its price up, until the gap has gone.' },
      { h3: 'Case 2: the call is too dear' },
      { p: 'Now suppose that the put is quoted at 4.61, close to fair, but the call is quoted at 4.90.' },
      { worked: { title: 'Worked example: the opposite trade', setup: 'Share 60, put 4.61, call 4.90, rate 5%, exercise price 62, half a year.',
        steps: [
          'Protective put: `60 + 4.61 = 64.6100`',
          'Fiduciary call: `4.90 + 60.5058 = 65.4058`',
          'Difference: `65.4058 − 64.6100 = **0.7958**`',
          'The fiduciary call is dear, so sell it: sell the call and borrow 60.5058.',
          'The protective put is cheap, so buy it: buy the share and buy the put.'
        ],
        answer: 'Collect 0.7958 per share today. The table shows that expiration takes care of itself.' } },
      { table: { caption: 'Case 2 cash flows per share', head: ['Trade', 'Today', 'If the share ends at 50', 'If the share ends at 75'], rows: [
        ['Sell the call', '+4.9000', '0', '−13'],
        ['Borrow (sell the bond)', '+60.5058', '−62', '−62'],
        ['Buy the share', '−60.0000', '+50', '+75'],
        ['Buy the put', '−4.6100', '+12', '0'],
        ['**Total**', '**+0.7958**', '**0**', '**0**']
      ] } },
      { trap: 'Do not stop at "the call is overpriced, so sell the call". A call sold alone is a gamble with unlimited loss. The arbitrage has four trades, and the other three remove the risk.' },
      { h3: 'Why small gaps survive' },
      { p: 'Real traders pay commissions, buy at a slightly higher price than they sell, and pay a fee to borrow shares. If the four trades in Case 1 cost 0.80 per share in total, the 0.5942 gap is not worth taking. So in practice parity holds within a narrow band, and the band is narrowest where trading is cheap.' },
      { tip: 'In the exam, assume no trading costs unless told otherwise. Compute both sides, and write "sell" next to the larger number and "buy" next to the smaller. Then list the pieces. Selling a bond means borrowing.' },
      { key: 'If the two sides of parity differ, sell the dear side and buy the cheap side: you keep the difference today and owe nothing at expiration.' }
    ] },

    { id: 'forward-parity', h: 'Put-call-forward parity: use a forward instead of the share', q: 'What if you would rather agree to buy later than buy the thing now?',
      link: 'Arbitrage holds parity in place when you can trade the share. Often it is easier to trade a forward on it, so the next step swaps the share for a forward.',
      los: [1], blocks: [
      { h3: 'Why anyone would swap' },
      { p: 'Sometimes buying the underlying today is awkward. Think of a tonne of copper that needs a warehouse, or an index made up of 500 shares. A **forward contract** avoids that. You agree today on a price, the **forward price** `F₀(T)`, and you pay it at time T when you receive the asset. Signing it costs nothing.' },
      { h3: 'A share made from a forward and a bond' },
      { p: 'Suppose that you want to own the share at time T. Buy a forward, and also buy a safe bond that pays exactly the forward price at time T. When the day comes, the bond pays you `F₀(T)`, you hand that over under the forward, and you receive the share.' },
      { eg: 'You reserve a car today at an agreed price, to be paid on delivery in six months, and put just enough in a savings account to reach that price by then. On the day, the account pays the bill and you drive away. Reservation plus savings account equals a car.' },
      { p: 'The forward costs nothing today and the bond costs `F₀(T) ÷ (1 + r)^T`. Together they do the job of the share, so that sum must equal the share price. It is the forward pricing formula from the earlier chapter, `F₀(T) = S₀ × (1 + r)^T`, turned around.' },
      { worked: { title: 'Worked example: the Larkmere forward', setup: 'The share is 60, the rate is 5% and T is half a year, with no dividend.',
        steps: [
          'Forward price: `60 × 1.05^(0.5) = 60 × 1.024695 = **61.4817**`',
          'Cost of a bond that pays 61.4817 in half a year: `61.4817 ÷ 1.024695 = 60.0000`'
        ],
        answer: 'A forward (free to enter) plus a bond costing 60 gives you the share in six months, just as buying it for 60 does.' } },
      { h3: 'Put it into parity' },
      { p: 'Take put-call parity and replace the share with its copy. The result is **put-call-forward parity**.' },
      { formula: 'F₀(T) ÷ (1 + r)^T + p₀ = c₀ + X ÷ (1 + r)^T', name: 'Put-call-forward parity', vars: [['F₀(T)', 'forward price agreed today for delivery at time T'], ['p₀', 'premium of a European put'], ['c₀', 'premium of a European call'], ['X', 'exercise price of both options'], ['T', 'expiration of the options and of the forward']] },
      { def: ['Synthetic protective put', 'A long forward, a risk-free bond that pays the forward price, and a long put. It pays the same as a share plus a put, but no share is bought today.'] },
      { p: 'Check it as before. A long forward gains `S_T − F₀(T)`, which is a loss if the share ends below the forward price.' },
      { table: { caption: 'Synthetic protective put against the fiduciary call at expiration', head: ['Piece', 'If the share ends at 50', 'If the share ends at 75'], rows: [
        ['Long forward at 61.4817', '−11.4817', '+13.5183'],
        ['Bond that pays the forward price', '+61.4817', '+61.4817'],
        ['Long put, exercise price 62', '+12', '0'],
        ['**Synthetic protective put**', '**62**', '**75**'],
        ['Fiduciary call: bond of 62 + call', '`62 + 0 = 62`', '`62 + 13 = 75`']
      ] } },
      { trap: 'There are two different bonds here. One pays the **forward price** and sits with the put. The other pays the **exercise price** and sits with the call. Swapping them is the classic slip.' },
      { h3: 'The short form' },
      { p: 'Both bonds are discounted by the same factor, so gather them on one side. Take `c₀` and `F₀(T) ÷ (1 + r)^T` from both sides.' },
      { formula: 'p₀ − c₀ = (X − F₀(T)) ÷ (1 + r)^T', name: 'Put-call-forward parity, short form', vars: [['p₀ − c₀', 'how much more the put costs than the call'], ['X − F₀(T)', 'exercise price less forward price']] },
      { worked: { title: 'Worked example: the short form gives the same put', setup: 'Use `X = 62`, a forward price of 61.4817 and a call at 4.10.',
        steps: [
          'Exercise price less forward price: `62 − 61.4817 = 0.5183`',
          'Discount it for half a year: `0.5183 ÷ 1.024695 = 0.5058`',
          'Put: `4.10 + 0.5058 = **4.6058**`'
        ],
        answer: 'It matches the put from ordinary parity. The forward price already contains the share price, the interest rate and any income, so no separate adjustment is needed.' } },
      { key: 'A forward plus a bond that pays the forward price replaces the share, which gives `p₀ − c₀ = (X − F₀(T)) ÷ (1 + r)^T`.' }
    ] },

    { id: 'forward-use', h: 'Using forward parity: pricing, synthetic forwards and arbitrage', q: 'What can you do with this version that you could not do before?',
      link: 'You have the short form and have seen it agree with ordinary parity. Now use it where ordinary parity is clumsy: a commodity, quoted only through forwards and options.',
      los: [1], blocks: [
      { h3: 'Pricing without a spot price' },
      { p: 'A metals trader at the invented firm Brightwater Metals sees no useful spot price for copper in the right place. They do have a three-month forward price of $8,400 a tonne. With a forward price, the storage costs and any benefits of holding copper are already included. So the short form works directly.' },
      { worked: { title: 'Worked example: a call on copper', setup: 'Forward price 8,400, exercise price 8,200, put premium 310, risk-free rate 4%, a quarter of a year. Find the call premium.',
        steps: [
          'Growth for a quarter: `1.04^(0.25) = 1.0098534`',
          'Exercise price less forward price: `8,200 − 8,400 = −200`',
          'Discount it: `−200 ÷ 1.0098534 = −198.0485`, so `p₀ − c₀ = −198.0485`',
          'Call: `310 + 198.0485 = **508.0485**`'
        ],
        answer: 'The call costs about $508 a tonne. It is dearer than the put, because the right to buy at 8,200 is attractive when the agreed forward price is 8,400.' } },
      { tip: 'The forward price is the balance point. If X equals the forward price, the call and the put cost the same. If X is below it, the call costs more. If X is above it, the put costs more.' },
      { h3: 'A synthetic forward' },
      { p: 'Buy a call and sell a put with the same exercise price and date. If the price ends above X, you choose to buy at X. If it ends below X, the put’s owner makes you buy at X. So you will buy at X for certain, and that is what a forward does. The payoff is `S_T − X` in every outcome.' },
      { formula: 'c₀ − p₀ = (F₀(T) − X) ÷ (1 + r)^T', name: 'Synthetic long forward: long call, short put', vars: [['c₀ − p₀', 'cost today of buying the call and selling the put'], ['F₀(T) − X', 'how much better X is than the market forward price']], where: 'If X is set equal to `F₀(T)`, the cost is zero, just like a real forward.' },
      { p: 'For copper the package costs `508.0485 − 310 = 198.0485` today. That is fair. It lets you buy at 8,200 what others have agreed to buy at 8,400, a saving of 200 in three months, and 200 in three months is worth 198.0485 now.' },
      { h3: 'Arbitrage with a forward' },
      { p: 'Suppose that the call is quoted at 530 instead of 508.0485, with the other prices as before. The synthetic forward is then dear and the real forward is fair. Sell the first and buy the second.' },
      { worked: { title: 'Worked example: which trades, and how much', setup: 'Call 530, put 310, forward price 8,400, exercise price 8,200.',
        steps: [
          'Sell the synthetic forward: sell the call (+530) and buy the put (−310), which brings in `530 − 310 = 220`',
          'Buy the real forward at 8,400. It costs nothing today.',
          'At expiration you will have sold at 8,200 and bought at 8,400, a certain loss of 200. Lend `200 ÷ 1.0098534 = 198.0485` today to cover it.',
          'Keep the rest: `220 − 198.0485 = **21.9515**`'
        ],
        answer: 'The profit is $21.95 a tonne today, which is exactly how much the call was overpriced (`530 − 508.0485 = 21.9515`).' } },
      { table: { caption: 'Copper arbitrage per tonne', head: ['Trade', 'Today', 'If copper ends at 7,800', 'If copper ends at 9,000'], rows: [
        ['Sell the call, `X = 8,200`', '+530.0000', '0', '−800'],
        ['Buy the put, `X = 8,200`', '−310.0000', '+400', '0'],
        ['Buy the forward at 8,400', '0', '−600', '+600'],
        ['Lend the present value of 200', '−198.0485', '+200', '+200'],
        ['**Total**', '**+21.9515**', '**0**', '**0**']
      ] } },
      { trap: 'Discount the whole gap `X − F₀(T)`. A common wrong answer stops at 200 and gives a call of 510. Premiums are paid today, but the exercise price and the forward price are both paid at expiration.' },
      { key: 'Long call plus short put at one exercise price is a synthetic forward; it costs `(F₀(T) − X) ÷ (1 + r)^T`, which is zero when X equals the forward price.' }
    ] },

    { id: 'firm-payoffs', h: 'A company’s shares and debt seen as options', q: 'Why does owning shares in a company with debt feel like owning a call?',
      link: 'You replaced the share with a forward and the logic held. The boldest swap is still to come: let the underlying be all the assets of a company.',
      los: [1], blocks: [
      { h3: 'Who gets what on the day the debt is due' },
      { p: 'Take Tollan Quarries, an invented company. Its assets are worth $120 million today. It has one loan: a **zero-coupon debt** that requires a single payment of $100 million in one year. Everything left over belongs to the shareholders.' },
      { p: 'When the debt falls due, one of two things happens. If the assets are worth more than $100 million, the shareholders pay the lenders and keep the rest. If they are worth less, the company cannot pay. The lenders take the assets and the shareholders get nothing. **Limited liability** means that shareholders never have to add their own money.' },
      { eg: 'You buy a $120,000 flat with a loan, and in your country the lender can claim only the flat. If the flat is worth $160,000 when the $100,000 loan is due, you repay and keep $60,000. If it is worth $70,000, you hand over the keys and walk away. You had a choice, and a choice is an option.' },
      { h3: 'Put numbers on it' },
      { table: { caption: 'Tollan Quarries in one year ($ million), debt payment 100', head: ['Assets are worth `V_T`', 'Lenders receive', 'Shareholders receive', 'Total'], rows: [
        ['160', '100', '60', '160'],
        ['120', '100', '20', '120'],
        ['100', '100', '0', '100'],
        ['70', '70', '0', '70']
      ] } },
      { fig: { type: 'line', title: 'Shareholders hold the bend that goes up; lenders hold the bend that goes flat', x: 'Asset value when debt is due ($ million)', y: 'Received ($ million)', xTicks: [60, 80, 100, 120, 140, 160], series: [{ name: 'Lenders', pts: [[60, 60], [70, 70], [100, 100], [120, 100], [160, 100]] }, { name: 'Shareholders', pts: [[60, 0], [70, 0], [100, 0], [120, 20], [160, 60]], dash: true }], note: 'At every asset value, the two lines add up to the assets.' } },
      { h3: 'The shares are a call' },
      { p: 'The shareholders’ column is 0 up to 100 and then rises one for one. That is exactly the payoff of a call. The underlying is the company’s assets, and the exercise price is the debt payment D. "Exercising" means repaying the debt and so keeping the assets.' },
      { formula: 'Equity at T = max(0, V_T − D)', name: 'Equity as a call on the assets', vars: [['V_T', 'value of the company’s assets when the debt is due'], ['D', 'face value of the zero-coupon debt']] },
      { h3: 'The debt is a safe bond less a put' },
      { p: 'The lenders receive 100 when all goes well. When it goes badly they receive less, and the shortfall is `100 − V_T`. A shortfall that appears only when an asset ends below a fixed level is the payoff of a put. The lenders suffer it, so they have **sold** that put.' },
      { formula: 'Debt at T = min(V_T, D) = D − max(0, D − V_T)', name: 'Debt as a risk-free bond less a put', vars: [['D', 'what a risk-free bond would pay'], ['max(0, D − V_T)', 'a put on the assets, sold by the lenders']] },
      { p: 'Test it with the last row of the table: `100 − max(0, 100 − 70) = 100 − 30 = 70`. And with the first row: `100 − max(0, 100 − 160) = 100 − 0 = 100`.' },
      { p: 'Who owns the put that the lenders sold? The shareholders do. Their right to walk away and leave the assets with the lenders in place of the $100 million is worth something, and it is worth most when the company is in trouble.' },
      { trap: 'Keep the directions straight. Shareholders are **long a call** on the assets. Lenders are long a risk-free bond and **short a put** on the assets. An answer that says lenders are long a put would have them gaining from failure.' },
      { key: 'With limited liability, equity pays `max(0, V_T − D)`, a call on the assets, and risky debt pays a safe bond less a put on the assets.' }
    ] },

    { id: 'firm-value', h: 'Parity for a whole company: pricing the credit risk', q: 'How much is the lenders’ risk worth, in money and in yield?',
      link: 'You have matched each claim on the company to an option at expiration. Parity now links their values today, and out of it drops the price of credit risk.',
      los: [1], blocks: [
      { h3: 'Write parity with the company’s own names' },
      { p: 'Keep the shape of put-call parity and change the labels. The share becomes the assets, `V₀`. The exercise price becomes the debt payment, D. The call becomes the equity.' },
      { formula: 'V₀ + p₀ = c₀ + D ÷ (1 + r)^T', name: 'Put-call parity for a company', vars: [['V₀', 'value of the company’s assets today'], ['p₀', 'value today of a put on the assets with exercise price D'], ['c₀', 'value of the equity, a call on the assets'], ['D ÷ (1 + r)^T', 'value the debt would have if it were risk-free']] },
      { p: 'Now solve for `V₀`. The value of the company splits into its two groups of owners.' },
      { formula: 'V₀ = c₀ + [D ÷ (1 + r)^T − p₀]', name: 'Company value = equity + risky debt', vars: [['c₀', 'equity: a call on the assets'], ['D ÷ (1 + r)^T − p₀', 'risky debt: a risk-free bond less a put']] },
      { h3: 'Tollan Quarries in numbers' },
      { worked: { title: 'Worked example: value the put, the debt and its yield', setup: 'Assets are worth 120, the equity trades at 29, the debt pays 100 in one year and the risk-free rate is 5% ($ million).',
        steps: [
          'Value of the debt if it were risk-free: `100 ÷ 1.05 = 95.2381`',
          'Put, from parity: `p₀ = c₀ + PV(D) − V₀ = 29 + 95.2381 − 120 = **4.2381**`',
          'Risky debt: `95.2381 − 4.2381 = **91.0000**`',
          'Check: assets less equity is `120 − 29 = 91`',
          'Yield the lenders are promised: `100 ÷ 91 − 1 = **9.8901%**`',
          'Extra yield over the risk-free rate: `9.8901% − 5% = **4.8901%**`'
        ],
        answer: 'The chance of not being repaid in full lowers the debt’s value by $4.2381 million. Lenders make up for it with a yield nearly 4.9 percentage points above the risk-free rate.' } },
      { p: 'The extra yield is called a **credit spread**. This view explains where it comes from: it is payment for having sold a put on the company’s assets. A larger put value means cheaper debt and a wider spread.' },
      { trap: 'Parity uses the risk-free rate to discount D, not the yield on the company’s own debt. The credit risk sits in the put. Using the risky yield would count it twice.' },
      { h3: 'Why shareholders and lenders disagree about risk' },
      { p: 'The last chapter showed that more volatility makes both calls and puts more valuable. Suppose that Tollan’s managers switch to riskier projects without changing what the assets are worth today. The shareholders own the call, so they gain. The lenders have sold the put, so they lose.' },
      { worked: { title: 'Worked example: riskier projects', setup: 'Assets are still worth 120, but the equity rises to 31 because the assets are now more volatile.',
        steps: [
          'Debt: `120 − 31 = 89`, down by 2',
          'Put: `95.2381 − 89 = 6.2381`, up by 2',
          'Promised yield: `100 ÷ 89 − 1 = 12.3596%`, so the spread is `12.3596% − 5% = 7.3596%`'
        ],
        answer: 'Two million dollars has moved from lenders to shareholders, although the company as a whole is worth no more. This is why loan agreements often limit what a borrower may do.' } },
      { tip: 'If you forget which claim is which, think about disaster. When assets fall to nothing, a call is worth 0, and so are the shares. The lenders take the loss that a seller of a put takes.' },
      { h3: 'What this chapter leaves for the next one' },
      { p: 'In every example, at least one option price was given. Parity gives you the second option once you have the first; it cannot give you the first. The next chapter, on the one-period binomial model, does that. It uses the same tool as this one: build a copy, then charge what the copy costs.' },
      { key: 'Company value = equity (a call) + risk-free debt − a put, so the value of the put is the price of the company’s credit risk.' }
    ] }
  ],

  recap: [
    'A protective put is a share plus a long put; at expiration it is worth the larger of the share price and the exercise price.',
    'A fiduciary call is a long call plus a risk-free bond that pays the exercise price; it is worth exactly the same in every outcome.',
    'Same payoffs must mean the same cost today, which gives put-call parity: share plus put equals call plus the present value of the exercise price.',
    'Parity needs European options on the same underlying with the same exercise price and expiration date.',
    'Parity fixes the gap between the call and the put without any forecast or volatility; it does not fix the level of either.',
    'To build a synthetic position, solve parity for what you want: plus means buy or lend, minus means sell or borrow.',
    'A synthetic put is a long call, a long bond and a short share; a synthetic call is a long share, a long put and borrowing.',
    'A covered call equals a long bond and a short put, and both pay the smaller of the share price and the exercise price.',
    'If the two sides of parity differ, sell the dear side, buy the cheap side, keep the difference today and owe nothing later.',
    'A forward plus a bond that pays the forward price replaces the share, which gives put-call-forward parity.',
    'A long call and a short put at the same exercise price make a synthetic forward; it costs nothing when the exercise price equals the forward price.',
    'Equity is a call on the company’s assets with the debt payment as its exercise price; risky debt is a risk-free bond less a put on those assets.',
    'The value of that put is the price of credit risk, and it shows up as a credit spread on the debt.'
  ],
  formulas: [
    ['Bond that pays the exercise price', 'PV(X) = X ÷ (1 + r)^T'],
    ['Protective put and fiduciary call at expiration', 'max(S_T, X)'],
    ['Put-call parity', 'S₀ + p₀ = c₀ + X ÷ (1 + r)^T'],
    ['Parity as a gap', 'c₀ − p₀ = S₀ − X ÷ (1 + r)^T'],
    ['Synthetic call', 'c₀ = S₀ + p₀ − X ÷ (1 + r)^T'],
    ['Synthetic put', 'p₀ = c₀ + X ÷ (1 + r)^T − S₀'],
    ['Synthetic share', 'S₀ = c₀ + X ÷ (1 + r)^T − p₀'],
    ['Synthetic bond', 'X ÷ (1 + r)^T = S₀ + p₀ − c₀'],
    ['Covered call', 'S₀ − c₀ = X ÷ (1 + r)^T − p₀'],
    ['Put-call-forward parity', 'F₀(T) ÷ (1 + r)^T + p₀ = c₀ + X ÷ (1 + r)^T'],
    ['Put-call-forward parity, short form', 'p₀ − c₀ = (X − F₀(T)) ÷ (1 + r)^T'],
    ['Synthetic long forward', 'c₀ − p₀ = (F₀(T) − X) ÷ (1 + r)^T'],
    ['Equity at the debt’s due date', 'max(0, V_T − D)'],
    ['Debt at its due date', 'D − max(0, D − V_T)'],
    ['Company value', 'V₀ = c₀ + D ÷ (1 + r)^T − p₀']
  ],
  glossary: [
    ['Protective put', 'A long share plus a long put on it, which sets a minimum value for the holding.'],
    ['Fiduciary call', 'A long call plus a risk-free bond that pays the exercise price at expiration.'],
    ['Put-call parity', 'The rule that a share plus a European put costs the same as a European call plus the present value of the exercise price.'],
    ['Exercise price', 'The fixed price at which the holder of an option may buy (call) or sell (put) the underlying.'],
    ['Premium', 'The price paid today for an option.'],
    ['Payoff', 'What a position is worth at expiration, before taking off what it cost.'],
    ['Profit', 'The payoff less the cost of the position.'],
    ['European option', 'An option that can be exercised only on its expiration date.'],
    ['Law of one price', 'Two things with identical cash flows in every outcome must have the same price today.'],
    ['Replication', 'Building a package of other instruments that pays the same as the one you want to copy.'],
    ['Synthetic position', 'A package that behaves exactly like another instrument, built with the help of parity.'],
    ['Short sale', 'Borrowing a share and selling it now, with a duty to buy it back and return it later.'],
    ['Covered call', 'A long share plus a short call on it: income today in exchange for the gain above the exercise price.'],
    ['Arbitrage', 'A profit made without risk and without using your own money, by trading two mispriced equivalents against each other.'],
    ['Put-call-forward parity', 'Put-call parity with the share replaced by a long forward and a bond that pays the forward price.'],
    ['Synthetic protective put', 'A long forward, a bond that pays the forward price and a long put.'],
    ['Synthetic forward', 'A long call and a short put with the same exercise price and expiration date.'],
    ['Zero-coupon debt', 'Debt that makes one payment, on its maturity date, and nothing before.'],
    ['Limited liability', 'The rule that shareholders can lose what they invested but no more.'],
    ['Credit spread', 'The extra yield on risky debt over the risk-free rate.']
  ],
  checks: [
    ['Math.max(0,70-62)', '8'],
    ['Math.sqrt(1.05)', '1.024695'],
    ['62*Math.pow(1.05,-0.5)', '60.5058'],
    ['62/(1+0.05/2)', '60.4878'],
    ['Math.max(0,62-40)', '22'],
    ['Math.max(0,62-55)', '7'],
    ['Math.max(0,85-62)', '23'],
    ['4.10+62*Math.pow(1.05,-0.5)', '64.6058'],
    ['4.10+62*Math.pow(1.05,-0.5)-60', '4.6058'],
    ['62-4.10-62*Math.pow(1.05,-0.5)', '−2.6058'],
    ['85-4.10-62*Math.pow(1.05,-0.5)', '20.3942'],
    ['60-62*Math.pow(1.05,-0.5)', '−0.5058'],
    ['5+62*Math.pow(1.05,-0.5)-60', '5.5058'],
    ['1/Math.pow(1.05,0.25)', '0.9879'],
    ['60-1/Math.pow(1.05,0.25)', '59.0121'],
    ['3.60+62*Math.pow(1.05,-0.5)-60+1/Math.pow(1.05,0.25)', '5.0937'],
    ['(Math.pow(62/(60+4.6058-4.10),2)-1)*100', '5.00'],
    ['60-4.10', '55.9000'],
    ['62-(60-4.10)', '6.10'],
    ['60+5.20', '65.2000'],
    ['60+5.20-4.10-62*Math.pow(1.05,-0.5)', '0.5942'],
    ['10000*(60+5.20-4.10-62*Math.pow(1.05,-0.5))', '5,942'],
    ['60+5.20-4.10-62*Math.pow(1.05,-0.5)', '0.594195'],
    ['60+4.61', '64.6100'],
    ['4.90+62*Math.pow(1.05,-0.5)', '65.4058'],
    ['4.90+62*Math.pow(1.05,-0.5)-60-4.61', '0.7958'],
    ['Math.max(0,75-62)', '13'],
    ['Math.max(0,62-50)', '12'],
    ['60*Math.sqrt(1.05)', '61.4817'],
    ['50-60*Math.sqrt(1.05)', '−11.4817'],
    ['75-60*Math.sqrt(1.05)', '13.5183'],
    ['62-60*Math.sqrt(1.05)', '0.5183'],
    ['(62-60*Math.sqrt(1.05))/Math.sqrt(1.05)', '0.5058'],
    ['Math.pow(1.04,0.25)', '1.0098534'],
    ['200/Math.pow(1.04,0.25)', '198.0485'],
    ['310+200/Math.pow(1.04,0.25)', '508.0485'],
    ['530-310', '220'],
    ['530-310-200/Math.pow(1.04,0.25)', '21.9515'],
    ['8200-7800', '400'],
    ['9000-8200', '800'],
    ['7800-8400', '−600'],
    ['100/1.05', '95.2381'],
    ['29+100/1.05-120', '4.2381'],
    ['100/1.05-(29+100/1.05-120)', '91.0000'],
    ['(100/(120-29)-1)*100', '9.8901'],
    ['(100/(120-29)-1.05)*100', '4.8901'],
    ['31+100/1.05-120', '6.2381'],
    ['(100/(120-31)-1)*100', '12.3596'],
    ['(100/(120-31)-1.05)*100', '7.3596']
  ]
});
