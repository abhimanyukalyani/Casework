/* Level I Derivatives, Learning Module 8: Pricing and Valuation of Options.
   Original teaching text written for this site. */
LESSON('r1-deriv-08', {
  minutes: 80,
  why: 'A forward has one fair price that you can work out with a single line of algebra. An option does not, because its owner may walk away. This chapter shows what can still be said about an option’s price: how to split it into two parts, the limits it can never cross, how to copy an option with a share and a loan, and which six things push its price up or down. The next two chapters use these ideas to link puts with calls and to work out an exact option value.',
  before: ['r1-deriv-02', 'r1-deriv-04', 'r1-deriv-05'],
  outcomes: [
    'Explain the exercise value, moneyness and time value of an option, and calculate them before and at expiration',
    'Contrast how arbitrage and replication are used to price forward commitments with how they are used to price contingent claims such as options',
    'Identify the factors that determine the value of an option and describe how each one affects calls and puts'
  ],
  /* the path through the chapter: each part says why it comes where it does */
  parts: [
    { from: 'right-not-duty', h: 'Split the price in two', why: 'Before asking why an option costs what it does, you need to see what the price is made of.' },
    { from: 'forwards-first', h: 'Find the limits', why: 'Now that you can read a price, ask which prices are impossible, because someone could make free money from them.' },
    { from: 'replicate', h: 'Copy the option', why: 'Limits leave a gap. Copying an option with a share and a loan shows what fills the gap, and why options are harder to price than forwards.' },
    { from: 'price-strike', h: 'Move the price', why: 'With the parts, the limits and the copy in hand, you can reason out what each market change does to an option.' }
  ],
  sections: [
    { id: 'right-not-duty', h: 'An option is a right, so its payoff is never negative', q: 'What does the owner of an option receive on the last day?',
      link: 'The last day is the one moment when an option’s value is certain, so the chapter starts there and works backwards.',
      los: [0], blocks: [
      { h3: 'The right to walk away' },
      { p: 'Suppose a shop sells you a voucher for $3. It lets you buy a certain pair of boots for $55 at any shop, on one date in the spring. If the boots then cost $70, you use the voucher and save $15. If they cost $40, you throw the voucher away and buy the boots at the normal price. The worst that can happen is that you lose the $3 you paid.' },
      { p: 'A **call option** is that voucher for a financial asset. A **put option** is the mirror image: a promise that somebody will buy from you at a fixed price, however low the market falls. The chapter on forward commitments and contingent claims introduced both. Here is what we need from it.' },
      { list: [
        '**Underlying.** The asset the option is written on. Its price today is `S₀`, and its price on the last day is `S_T`.',
        '**Exercise price, X.** The fixed price at which the owner may buy (call) or sell (put). It is also called the strike price.',
        '**Expiration.** The last day of the option’s life, T years from today.',
        '**Premium.** The price the buyer pays the seller for the option. We write `c` for a call and `p` for a put.',
        '**Exercise.** To use the right. A **European** option can be exercised only at expiration. An **American** option can be exercised on any day up to it.'
      ] },
      { p: 'Unless a section says otherwise, the options in this chapter are European. The words describe the contract, not the place where it trades.' },
      { h3: 'The payoff at expiration' },
      { p: 'At expiration a call owner compares two numbers. If the asset is worth more than X, exercising gains the difference. If not, the owner does nothing and receives zero. The short way to write "the larger of the two" is `max`, for maximum: `max(0, 5) = 5`.' },
      { formula: 'c_T = max(0, S_T − X); p_T = max(0, X − S_T)', name: 'Option payoffs at expiration', vars: [['c_T', 'value of the call at expiration'], ['p_T', 'value of the put at expiration'], ['S_T', 'price of the underlying at expiration'], ['X', 'exercise price']], where: 'The seller’s payoff is the same amount with a minus sign.' },
      { h3: 'Our running example' },
      { p: 'We will follow one invented company, **Kestrel Outdoor**, whose share trades at `S₀ = $60`. It pays no dividend for now. The options below last six months, so `T = 0.5`. The **risk-free rate**, the rate earned on money lent with no chance of loss, is 4% a year with annual compounding.' },
      { table: { caption: 'European options on Kestrel: share price $60, six months to run', head: ['Exercise price X', 'Call premium `c`', 'Put premium `p`'], rows: [
        ['$55', '$8.44', '$2.37'],
        ['$60', '$5.62', '$4.46'],
        ['$65', '$3.57', '$7.30']
      ] } },
      { p: 'These prices, and the others quoted later, come from the standard option pricing model that you meet at Level II. At Level I you take option prices as given. The skill is to read them.' },
      { worked: { title: 'Worked example: payoff and profit on the $55 call and the $55 put', setup: 'You buy one call for $8.44 and, separately, a friend buys one put for $2.37. Find the payoff and the profit if the share ends at $70, and if it ends at $40.',
        steps: [
          'Call, share at $70: `max(0, 70 − 55) = 15`',
          'Call profit: `15 − 8.44 = 6.56`',
          'Call, share at $40: `max(0, 40 − 55) = 0`, so the profit is `0 − 8.44 = −8.44`',
          'Put, share at $70: `max(0, 55 − 70) = 0`, so the profit is `0 − 2.37 = −2.37`',
          'Put, share at $40: `max(0, 55 − 40) = 15`, so the profit is `15 − 2.37 = 12.63`'
        ],
        answer: 'The most either buyer can lose is the premium. The payoff itself is never below zero.' } },
      { fig: { type: 'line', title: 'Payoff at expiration of the $55 call and the $55 put', x: 'Share price at expiration ($)', y: 'Payoff ($)', series: [
        { name: 'Call', pts: [[30, 0], [40, 0], [55, 0], [70, 15], [80, 25]] },
        { name: 'Put', pts: [[30, 25], [40, 15], [55, 0], [70, 0], [80, 0]], dash: true }
      ] } },
      { trap: 'Payoff and profit are different words. The payoff ignores the premium. The profit takes the premium off. Read which one the question wants.' },
      { key: 'At expiration a call is worth `max(0, S_T − X)` and a put is worth `max(0, X − S_T)`; the owner can lose the premium and nothing more.' }
    ] },

    { id: 'exercise-value', h: 'Exercise value: what the right is worth without any waiting', q: 'If you had to settle the option at today’s prices, what would it be worth?',
      link: 'You can value an option on its last day. Now step back to a day in the middle of its life and ask how much of the premium is already earned.',
      los: [0], blocks: [
      { h3: 'The simple version' },
      { p: 'Look at the $55 call on Kestrel. The share is at $60. If you could use the call this minute, you would pay $55 for something worth $60 and be $5 better off. That $5 is the part of the premium that rests on today’s price and not on hope.' },
      { p: 'The simple measure compares today’s share price with the exercise price: `max(0, S₀ − X)` for a call and `max(0, X − S₀)` for a put. Many books call it **intrinsic value**. It is exact for an American option, because its owner really could exercise today.' },
      { h3: 'Why a European option needs one more step' },
      { p: 'The owner of a European call cannot exercise today. The $55 will be paid in six months, not now. Money that you pay later costs you less today, because you can put a smaller amount in the bank and let it grow. So the fair comparison is between the share price today and the **present value** of the exercise price.' },
      { p: 'You need `55 ÷ 1.04^0.5` in the bank today to have $55 in six months. The power is 0.5 because six months is half a year.' },
      { formula: 'Call exercise value = max(0, S_t − X ÷ (1 + r)^(T − t)); Put exercise value = max(0, X ÷ (1 + r)^(T − t) − S_t)', name: 'Exercise value of a European option before expiration', vars: [['S_t', 'price of the underlying at time t, the date you look'], ['X', 'exercise price'], ['r', 'annual risk-free rate, as a decimal'], ['T − t', 'years left until expiration']], where: 'This assumes the underlying pays no income and costs nothing to hold.' },
      { def: ['Exercise value', 'What an option would be worth if it were settled at the current price of the underlying: zero, or the gain from exercise if that is larger. For a European option the exercise price is first discounted from the expiration date.'] },
      { worked: { title: 'Worked example: exercise value of the $55 call and the $65 put', setup: 'Kestrel is at $60, `r = 4%` and there is half a year to run.',
        steps: [
          'Growth factor for half a year: `1.04^0.5 = 1.019804`',
          'Present value of $55: `55 ÷ 1.019804 = 53.9319`',
          'Call with `X = 55`: `max(0, 60 − 53.9319) = **6.0681**`',
          'Present value of $65: `65 ÷ 1.019804 = 63.7377`',
          'Put with `X = 65`: `max(0, 63.7377 − 60) = **3.7377**`'
        ],
        answer: 'The simple measure gives $5 for both. Discounting raises the call’s exercise value, because the owner pays later. It lowers the put’s, because the owner is paid later.' } },
      { tip: 'On the BA II Plus, find `1.04^0.5` by typing 1.04, the power key, 0.5 and equals. Or let the money keys do it: N = 0.5, I/Y = 4, PMT = 0, FV = 55, then compute PV. The screen shows −53.93.' },
      { h3: 'It is a forward with the losses cut off' },
      { p: 'You have seen `S_t − X ÷ (1 + r)^(T − t)` before. It is the value, part way through its life, of a long forward whose agreed price is X. The forward can be worth less than zero because its owner must go through with the deal. The option’s exercise value stops at zero because its owner need not.' },
      { trap: 'Exercise value is never negative. For the $65 call the sum gives `60 − 63.7377 = −3.7377`, and the exercise value is 0, not −3.7377.' },
      { tip: 'Which version should you use? If the question says European and gives a rate and a time, discount X. If it gives neither, it wants the simple `S₀ − X` or `X − S₀`.' },
      { key: 'Exercise value is the larger of zero and the gain from exercise at today’s price, with the exercise price discounted when the option can be exercised only at expiration.' }
    ] },

    { id: 'moneyness', h: 'Moneyness: in, at or out of the money', q: 'Is the right useful at today’s price, or not yet?',
      link: 'Exercise value puts a dollar figure on the right. Traders also need a quick label that says which side of the exercise price they are on.',
      los: [0], blocks: [
      { h3: 'Three labels' },
      { p: 'Go back to the boots voucher. With boots at $70, a $55 voucher is useful. At $40 it is useless today, though it may not stay that way. **Moneyness** is the name for this comparison between the price of the underlying and the exercise price.' },
      { table: { caption: 'Moneyness: compare the underlying’s price S with X', head: ['Label', 'Call', 'Put', 'Exercise now would'], rows: [
        ['In the money (ITM)', '`S > X`', '`S < X`', 'gain'],
        ['At the money (ATM)', '`S = X`', '`S = X`', 'break even'],
        ['Out of the money (OTM)', '`S < X`', '`S > X`', 'lose, so you would not']
      ] } },
      { p: 'An option far inside the money is called **deep in the money**. It will almost surely be exercised, so it behaves much like the asset itself. An option far on the wrong side is **deep out of the money**, and it is worth close to nothing.' },
      { h3: 'Label the six Kestrel options' },
      { worked: { title: 'Worked example: moneyness with the share at $60', setup: 'Take the exercise prices of $55, $60 and $65 in turn. For each, compare 60 with X.',
        steps: [
          '`X = 55`: 60 is above 55. Buying at 55 is useful, so the call is in the money. Selling at 55 is not, so the put is out of the money',
          '`X = 60`: the prices match. Both options are at the money',
          '`X = 65`: 60 is below 65. The call is out of the money and the put is in the money'
        ],
        answer: 'For one exercise price, a call and a put are never in the money together. When one is in, the other is out.' } },
      { fig: { type: 'bars', title: 'Moneyness of the three calls: share price less exercise price', unit: '$', items: [['X = $55', 5, 'in the money'], ['X = $60', 0, 'at the money'], ['X = $65', -5, 'out of the money']] } },
      { p: 'The label is always given from the owner’s side. If a call is in the money, it is called that by the person who sold it too, even though that person stands to lose from an exercise.' },
      { trap: 'Moneyness ignores the premium. The $55 call cost $8.44 and is $5 in the money, so its buyer would lose money on an exercise today. It is still in the money. "In the money" does not mean "in profit".' },
      { tip: 'Think "call up, put down". A call is in the money when the price is up above X, and a put when it is down below X.' },
      { key: 'A call is in the money when `S > X`, a put when `S < X`, and the label says nothing about whether the buyer has made a profit.' }
    ] },

    { id: 'time-value', h: 'Time value: the price of what might still happen', q: 'Why would anyone pay more for an option than it is worth today?',
      link: 'The $65 call is out of the money and has no exercise value, yet it sells for $3.57. Something else is being bought, and this section names it.',
      los: [0], blocks: [
      { h3: 'Paying for a chance' },
      { p: 'The $65 call gives nothing if used today. But Kestrel has six months to climb above $65. If it does, the owner gains without limit. If it does not, the owner loses only the premium. That lopsided chance is worth paying for, and its price is the **time value**.' },
      { formula: 'Time value = Option price − Exercise value', name: 'Time value', where: 'Turned round: `Option price = Exercise value + Time value`.' },
      { eg: 'A raffle ticket has no use before the draw, but people pay for it all the same. One minute after the draw, a losing ticket is waste paper. The price was for the draw, and once the draw is over, nothing of that kind is left.' },
      { h3: 'Splitting real premiums' },
      { worked: { title: 'Worked example: exercise value and time value of the $55 options', setup: 'The call costs $8.44 and the put costs $2.37. Use the present value of X, which is 53.9319.',
        steps: [
          'Call exercise value: `60 − 53.9319 = 6.0681`',
          'Call time value: `8.44 − 6.0681 = **2.3719**`',
          'Put exercise value: `max(0, 53.9319 − 60) = 0`',
          'Put time value: `2.37 − 0 = **2.37**`',
          'With the simple measure the call splits as `60 − 55 = 5` and `8.44 − 5 = 3.44`'
        ],
        answer: 'About $6.07 of the call’s price is already earned and $2.37 pays for the chance of more. The call’s time value matches the put’s price. That is no accident, and the next chapter, on put-call parity, explains it.' } },
      { trap: 'An option that is out of the money is not worthless before expiration. Its exercise value is zero, so its whole price is time value.' },
      { h3: 'Before and at expiration, in one picture' },
      { p: 'Now let the share price vary. The table shows what the $55 call would sell for at different share prices with six months left, next to what it would pay if today were the last day.' },
      { table: { caption: 'The $55 call: six months to run, and at expiration', head: ['Share price', 'Price with 6 months left', 'Value at expiration', 'Gap'], rows: [
        ['$40', '$0.35', '$0', '$0.35'],
        ['$50', '$2.70', '$0', '$2.70'],
        ['$55', '$5.15', '$0', '$5.15'],
        ['$60', '$8.44', '$5', '$3.44'],
        ['$70', '$16.75', '$15', '$1.75'],
        ['$80', '$26.24', '$25', '$1.24']
      ] } },
      { fig: { type: 'line', title: 'Value of the $55 call before and at expiration', x: 'Share price ($)', y: 'Value of the call ($)', series: [
        { name: '6 months left', pts: [[30, 0.01], [40, 0.35], [50, 2.70], [55, 5.15], [60, 8.44], [70, 16.75], [80, 26.24]] },
        { name: 'At expiration', pts: [[30, 0], [40, 0], [50, 0], [55, 0], [60, 5], [70, 15], [80, 25]], dash: true }
      ], note: 'The gap between the curve and the bent line is the time value, measured the simple way. It is widest at $55, the exercise price.' } },
      { h3: 'What the picture teaches' },
      { list: [
        '**The gap is widest at the money.** Near $55, a small move decides whether the option pays. The right to choose is worth most when the choice is hardest to foresee.',
        '**It shrinks when the option is deep out of the money.** At $40 the call has little hope of paying.',
        '**It shrinks when the option is deep in the money.** At $80 the call will almost surely be used, so the right to walk away is hardly needed.',
        '**It vanishes at expiration.** On the last day the curve has dropped onto the bent line. With no time left, there is no time value.'
      ] },
      { trap: 'Time value can never be below zero when exercise value is measured with the present value of X. With the simple measure, a deep in-the-money European put can look as if its time value is negative. The section on put limits shows why.' },
      { key: 'Option price = exercise value + time value; time value is largest at the money, shrinks on both sides and is zero at expiration.' }
    ] },

    { id: 'forwards-first', h: 'Why a forward has one fair price', q: 'How do traders pin down the price of a deal that must go ahead?',
      link: 'You can now take an option’s price apart, but the price itself was handed to you. To see how prices are set, start with the easier contract, the forward, where both sides must act.',
      los: [1], blocks: [
      { h3: 'Two tools' },
      { p: 'The chapter on arbitrage and replication built two tools. We need both, so here they are in a line each.' },
      { list: [
        '**Arbitrage.** Buying something cheap and selling the same thing dear at the same moment, for a profit with no risk and no money of your own. Traders hunt for it, and their trades push the two prices together. So a fair price is one that leaves no arbitrage.',
        '**Replication.** Building one contract out of others. If a mix of shares and loans pays exactly what a derivative pays, whatever happens, then the two must cost the same.'
      ] },
      { h3: 'Copying a forward' },
      { p: 'A long **forward commitment** on Kestrel obliges you to buy the share in six months at a price fixed now. You can make the same position yourself. Borrow $60, buy the share, and wait. In six months you own the share and owe the loan plus interest.' },
      { worked: { title: 'Worked example: the six-month forward price of Kestrel', setup: 'The share costs $60, the risk-free rate is 4% and there is no dividend.',
        steps: [
          'Today: borrow $60 and buy the share. Net cash: `60 − 60 = 0`',
          'In six months you repay `60 × 1.04^0.5 = 60 × 1.019804 = 61.1882`',
          'So you hold the share and have paid $61.19 for it, on the last day, for certain',
          'A forward gives you the same share on the same day, also with nothing paid today. Its price must be **61.1882** too'
        ],
        answer: 'If a dealer agreed to sell forward at $60.50, you would buy forward, sell the share short and lend the money. If a dealer would buy at $62, you would do the reverse. Only $61.19 leaves no free profit.' } },
      { formula: 'F₀(T) = S₀ × (1 + r)^T', name: 'Forward price with no income or cost', vars: [['F₀(T)', 'price agreed today for delivery at T'], ['S₀', 'spot price today'], ['r', 'annual risk-free rate'], ['T', 'years to delivery']] },
      { h3: 'What made it so easy' },
      { list: [
        '**The deal is certain to happen.** You need exactly one share for each forward, whether the price soars or sinks.',
        '**The copy is built once.** Set it up today, touch nothing, and it matches at the end.',
        '**Nobody needs a forecast.** How likely the share is to rise, and how wildly it moves, never enters the sum.'
      ] },
      { p: 'An option breaks the first point. It is a **contingent claim**: a contract whose payoff depends on whether some event happens, here on whether the share ends beyond the exercise price. The writer of a call does not know today whether a share will be wanted. So one equation no longer gives one price.' },
      { trap: 'Do not say that arbitrage applies to forwards only. No-arbitrage rules every derivative. For a forward it gives a single price. For an option, with nothing assumed about how the price moves, it gives a range.' },
      { key: 'A forward can be copied once with a share and a loan, so no-arbitrage gives it one exact price that needs no view on the future.' }
    ] },

    { id: 'call-limits', h: 'The lowest and highest price of a call', q: 'Which prices for a call would hand someone free money?',
      link: 'For an option, the arbitrage tool gives a floor and a ceiling where it gave a forward one price. We find them for the call first.',
      los: [1], blocks: [
      { h3: 'The ceiling: a call cannot cost more than the share' },
      { p: 'A call lets you obtain a share by paying X. Owning the share outright is at least as good, because you have it already and pay nothing more. So no sensible buyer pays more for the call than for the share.' },
      { eg: 'A voucher for a free coffee cannot sell for more than a coffee.' },
      { h3: 'The floor: compare two packages' },
      { p: 'Two parts of the floor are quick. First, a call can never cost less than zero, because its payoff is never negative. The second part comes from two packages that you could buy today.' },
      { table: { caption: 'Two packages with `X = $55`, valued at expiration', head: ['Package', 'If `S_T` is above 55', 'If `S_T` is 55 or less'], rows: [
        ['A: one call, plus 53.9319 lent at 4%', '`(S_T − 55) + 55 = S_T`', '`0 + 55 = 55`'],
        ['B: one share', '`S_T`', '`S_T`'],
        ['Which is better?', 'They tie', 'A, or a tie at exactly 55']
      ] } },
      { p: 'Package A is never worse than package B and is sometimes better. So A must cost at least as much today: `c + PV(X) ≥ S₀`, where `PV(X)` is the present value of X. Take `PV(X)` to the other side and you have the floor.' },
      { formula: 'max(0, S₀ − X ÷ (1 + r)^T) ≤ c ≤ S₀', name: 'Limits on a European call', vars: [['c', 'price of the European call today'], ['S₀', 'price of the underlying today'], ['X', 'exercise price'], ['r', 'annual risk-free rate'], ['T', 'years to expiration']], where: 'For an underlying with no income and no holding cost. These limits are also called bounds.' },
      { p: 'The floor is the exercise value from earlier in the chapter. That is why time value, measured this way, is never negative. A price below the floor would be a free lunch.' },
      { h3: 'What happens when the floor is broken' },
      { worked: { title: 'Worked example: a call that is too cheap', setup: 'A careless dealer offers the six-month European $55 call on Kestrel for $5.00. The share is at $60 and the rate is 4%.',
        steps: [
          'Find the floor: `60 − 53.9319 = 6.0681`. The offer of $5.00 is below it, so buy the cheap call',
          'Sell the dear side. Sell one share **short**: borrow a share, sell it for $60, and promise to return a share later',
          'Lend 53.9319 for six months, which will grow to exactly $55',
          'Cash today: `60 − 5.00 − 53.9319 = **1.0681**`, which you keep',
          'If the share ends at $70: the loan pays you $55. Use it to exercise the call, receive a share, and return it. Left over: `55 − 55 = 0`',
          'If the share ends at $40: the loan pays you $55. Let the call lapse, buy a share for $40 and return it. Left over: `55 − 40 = 15`'
        ],
        answer: 'You pocket $1.07 today and can never owe a cent. The gain today is exactly the distance below the floor: `6.0681 − 5.00 = 1.0681`. Traders would rush in until the call cost at least $6.07.' } },
      { h3: 'What happens when the ceiling is broken' },
      { p: 'Suppose the call sold for $61 while the share cost $60. Sell the call, buy the share and keep $1. If the call is exercised, you hand over the share and receive $55 as well. If it is not, you still own the share. You gain in both cases.' },
      { fig: { type: 'line', title: 'The $55 call always lies between its floor and its ceiling', x: 'Share price today ($)', y: 'Price of the call ($)', series: [
        { name: 'Ceiling', pts: [[40, 40], [50, 50], [60, 60], [70, 70], [80, 80]], dash: true },
        { name: 'Call price', pts: [[40, 0.35], [50, 2.70], [60, 8.44], [70, 16.75], [80, 26.24]] },
        { name: 'Floor', pts: [[40, 0], [53.93, 0], [60, 6.07], [70, 16.07], [80, 26.07]], dash: true }
      ], xTicks: [40, 50, 60, 70, 80], note: 'The floor lifts off zero at $53.93, the present value of $55. Deep in the money, the call hugs its floor.' } },
      { trap: 'The usual slip is to forget to discount X. `60 − 55 = 5` is not the floor for a European call. The floor is 6.07, so a price of $5.50 would still be an arbitrage.' },
      { key: 'A European call on an asset with no income costs at least `max(0, S₀ − X ÷ (1 + r)^T)` and at most `S₀`.' }
    ] },

    { id: 'put-limits', h: 'The lowest and highest price of a put', q: 'What are the same two limits when the right is to sell?',
      link: 'The call’s limits came from comparing packages. Run the same comparison for a put, and one new surprise appears.',
      los: [1, 0], blocks: [
      { h3: 'The ceiling: the most a put can ever pay' },
      { p: 'A put pays most when the share becomes worthless. The owner then sells something worth nothing for X. So a put can never be worth more than X.' },
      { p: 'For a European put we can go further. Even that best case arrives only on the last day, so today it is worth no more than the present value of X. The ceiling often quoted at Level I is X. The present value is the tighter one, and it holds for European puts only.' },
      { h3: 'The floor: two packages again' },
      { table: { caption: 'Two packages with `X = $65`, valued at expiration', head: ['Package', 'If `S_T` is below 65', 'If `S_T` is 65 or more'], rows: [
        ['C: one put, plus one share', '`(65 − S_T) + S_T = 65`', '`0 + S_T = S_T`'],
        ['D: 63.7377 lent at 4%', '65', '65'],
        ['Which is better?', 'They tie', 'C, or a tie at exactly 65']
      ] } },
      { p: 'Package C is never worse than package D. So it must cost at least as much today: `p + S₀ ≥ PV(X)`. Move `S₀` across and add the fact that no option costs less than zero.' },
      { formula: 'max(0, X ÷ (1 + r)^T − S₀) ≤ p ≤ X', name: 'Limits on a European put', vars: [['p', 'price of the European put today'], ['X', 'exercise price'], ['S₀', 'price of the underlying today']], where: 'The ceiling for a European put can be tightened to `X ÷ (1 + r)^T`.' },
      { h3: 'What happens when the floor is broken' },
      { worked: { title: 'Worked example: a put that is too cheap', setup: 'The six-month European $65 put on Kestrel is offered at $3.00. The share is at $60 and the rate is 4%.',
        steps: [
          'Find the floor: `63.7377 − 60 = 3.7377`. The offer of $3.00 is below it, so buy the put',
          'Buy the share too, so that you have something to sell. Total cost: `3.00 + 60 = 63.00`',
          'Borrow the $63.00 at 4%, so you use none of your own money. You will owe `63 × 1.019804 = 64.2476`',
          'If the share ends at $40: exercise the put and receive $65. After the loan: `65 − 64.2476 = **0.7524**`',
          'If the share ends at $70: let the put lapse and sell the share for $70. After the loan: `70 − 64.2476 = 5.7524`'
        ],
        answer: 'The worst result is a profit of $0.75 with no money of your own. The least you can gain is the shortfall of `3.7377 − 3.00 = 0.7377`, grown for six months at 4%.' } },
      { h3: 'What happens when the ceiling is broken' },
      { p: 'Suppose somebody pays $54.50 for the European $55 put. Sell it to them and lend the $54.50. In six months you hold `54.50 × 1.019804 = 55.5793`. The most you can be asked to pay for the share is $55. You keep at least $0.58, and more if the share is worth anything.' },
      { h3: 'The surprise: a European put can cost less than its simple exercise value' },
      { p: 'Imagine that Kestrel collapses to $20. The $55 put is now $35 in the money on the simple measure. Yet the model price of the European put is $33.93. The owner is almost sure to receive $55 for the share, but has to wait six months for it, and waiting has a cost.' },
      { worked: { title: 'Worked example: the time value of a deep in-the-money put', setup: 'The share is at $20, `X = 55`, `r = 4%`, half a year is left and the European put costs $33.93.',
        steps: [
          'Simple measure: `55 − 20 = 35`, so the time value looks like `33.93 − 35 = −1.07`',
          'Proper measure for a European put: `53.9319 − 20 = 33.9319`',
          'Time value: `33.93 − 33.9319 = −0.0019`, which is zero apart from rounding the price to cents'
        ],
        answer: 'There is no free profit here. The $1.07 is the interest lost by waiting for $55. Discounting X puts the time value back at zero.' } },
      { trap: 'A question may say that a European put trades below `X − S₀` and ask whether that is an arbitrage. It is not. Compare the price with the discounted floor. For an American put it would be an arbitrage, as the next section shows.' },
      { key: 'A European put on an asset with no income costs at least `max(0, X ÷ (1 + r)^T − S₀)` and at most X, or the present value of X for a tighter limit.' }
    ] },

    { id: 'american', h: 'What changes if the option can be used early', q: 'Is the right to exercise on any day worth paying for?',
      link: 'The deep in-the-money put lost value because its owner had to wait. An American option removes the wait, so its limits differ a little.',
      los: [1, 0], blocks: [
      { h3: 'More rights cannot cost less' },
      { p: 'An American option gives everything the European one does, plus the freedom to exercise early. Extra freedom that you may ignore can never hurt you. So an American option costs at least as much as the European option with the same terms.' },
      { eg: 'A train ticket for any day this month costs at least as much as a ticket for the 30th only. You could always wait and travel on the 30th.' },
      { p: 'The pricing results in this module are built for European options, because one fixed date keeps the algebra clean. What follows is the short list of differences you should know.' },
      { h3: 'The American floor' },
      { p: 'An American option can be turned into cash at once, so it can never sell below its simple exercise value. If it did, you would buy it, exercise it on the spot and keep the difference.' },
      { table: { caption: 'Floors and ceilings with no income on the underlying', head: ['Option', 'Lowest price', 'Highest price'], rows: [
        ['European call', '`max(0, S₀ − PV(X))`', '`S₀`'],
        ['American call', '`max(0, S₀ − PV(X))`', '`S₀`'],
        ['European put', '`max(0, PV(X) − S₀)`', '`PV(X)`, often quoted as X'],
        ['American put', '`max(0, X − S₀)`', 'X']
      ] } },
      { h3: 'Calls: leave them alone if there is no dividend' },
      { p: 'Look at the two call rows. They match. When the rate is positive, `S₀ − PV(X)` is larger than `S₀ − X`. So a call can always be sold for more than an early exercise would bring.' },
      { worked: { title: 'Worked example: exercise or sell the American $55 call?', setup: 'The Kestrel share is at $60 and pays no dividend. The call has six months to run.',
        steps: [
          'Exercise now: `60 − 55 = 5`',
          'Sell the call: it must fetch at least `60 − 53.9319 = 6.0681`'
        ],
        answer: 'Selling beats exercising by at least $1.07. With no dividend, the right to exercise a call early is worth nothing, so the American and European calls cost the same.' } },
      { p: 'A dividend can change that. Only the owner of the share receives it. Just before a large dividend, the owner of a deep in-the-money American call may exercise to collect it.' },
      { h3: 'Puts: early exercise can pay' },
      { p: 'With Kestrel at $20, the European $55 put is worth $33.93. An American put can be exercised today for $35, and the $35 starts to earn interest at once. So the American put is worth at least $35, and the early right has real value. This holds for puts even with no dividend.' },
      { trap: 'Exam wording hides the style in one word. If you see "American put", use X without discounting for the floor. If you see "European put", discount X.' },
      { key: 'An American option is worth at least as much as a European one; early exercise never helps for a call with no dividend, and it can help for a deep in-the-money put.' }
    ] },

    { id: 'replicate', h: 'Copying an option with a share and a loan', q: 'Can you build an option yourself out of shares and borrowing?',
      link: 'Arbitrage alone left a wide gap between floor and ceiling. The second tool, replication, shows what decides where in that gap the price sits.',
      los: [1], blocks: [
      { h3: 'Try the forward’s recipe first' },
      { p: 'To copy a forward we bought one share with borrowed money. Try it for the $55 call. Borrow 53.9319, the present value of $55, and buy one share for $60. You put in the missing $6.07 yourself. On the last day you own a share and owe $55.' },
      { table: { caption: 'One share with a loan of 53.9319, against the $55 call, at expiration', head: ['Share ends at', 'Share less loan', 'Call pays', 'Match?'], rows: [
        ['$70', '`70 − 55 = 15`', '$15', 'Yes'],
        ['$40', '`40 − 55 = −15`', '$0', 'No']
      ] } },
      { p: 'The recipe works only if the call is certain to be exercised. When the share falls, the call’s owner walks away but you are stuck with the loss. So a full share is too much. No share at all would be too little, because then you would miss the gain at $70. The right amount lies in between.' },
      { h3: 'A fraction of a share, adjusted as you go' },
      { p: 'The more likely the call is to be exercised, the more it behaves like a full share with a loan. The less likely, the more it behaves like nothing. So the copy holds a **fraction** of a share, close to 1 when the call is deep in the money and close to 0 when it is deep out of the money.' },
      { p: 'The table shows the copy at different share prices, using the same pricing model as before. You are not asked to work out these fractions here. Look at how they move.' },
      { table: { caption: 'Copying the $55 call with six months left', head: ['Share price', 'Shares held', 'Amount borrowed', 'Cost of the copy', 'Call price'], rows: [
        ['$40', '0.0963', '$3.50', '`0.0963 × 40 − 3.50 = 0.35`', '$0.35'],
        ['$50', '0.4010', '$17.35', '`0.4010 × 50 − 17.35 = 2.70`', '$2.70'],
        ['$60', '0.7286', '$35.28', '`0.7286 × 60 − 35.28 = 8.44`', '$8.44'],
        ['$70', '0.9091', '$46.88', '`0.9091 × 70 − 46.88 = 16.76`', '$16.75'],
        ['$80', '0.9753', '$51.78', '`0.9753 × 80 − 51.78 = 26.24`', '$26.24']
      ] } },
      { p: 'Each cost matches the call price to within a cent of rounding.' },
      { worked: { title: 'Worked example: why the copy needs constant care', setup: 'With the share at $60 you hold 0.7286 of a share and owe $35.28. Then the price moves at once, before any interest builds up. The call price is $9.18 with the share at $61 and $2.70 with the share at $50.',
        steps: [
          'Share at $61: the copy is worth `0.7286 × 61 − 35.28 = 9.16`. The call is at $9.18, so the copy is almost perfect',
          'Share at $50: the copy is worth `0.7286 × 50 − 35.28 = 1.15`. The call is at $2.70, so the copy has fallen too far',
          'To match the call at the new price of $50 you should now hold only 0.4010 of a share. You must sell `0.7286 − 0.4010 = 0.3276` of a share'
        ],
        answer: 'After a tiny move the copy still works. After a big one it does not, unless you traded on the way down. Copying an option means adjusting the holding again and again.' } },
      { fig: { type: 'flow', title: 'Copying a call, from today to expiration', steps: [
        ['Start', 'Borrow at the risk-free rate and buy a fraction of a share'],
        ['Share rises', 'Exercise is more likely, so borrow more and buy more of the share'],
        ['Share falls', 'Exercise is less likely, so sell some of the share and repay part of the loan'],
        ['Expiration', 'You hold a full share and owe X, or you hold nothing and owe nothing']
      ] } },
      { h3: 'Copying a put' },
      { p: 'A put gains when the share falls, so the copy is the reverse. Sell a fraction of a share short and lend money. At $60, the copy of the $55 put is short 0.2714 of a share with $18.65 lent. It costs `18.65 − 0.2714 × 60 = 2.37`, which is the put’s price. As the share falls, exercise becomes more likely, and you go short of more shares and lend more.' },
      { h3: 'Forwards and options, point by point' },
      { table: { caption: 'Pricing forward commitments and contingent claims', head: ['Point', 'Forward commitment', 'Contingent claim (option)'], rows: [
        ['Must both sides act?', 'Yes', 'No, the owner chooses'],
        ['Paid at the start', 'Nothing, if fairly priced', 'A premium'],
        ['Payoff', 'Gains and losses, a straight line', 'Never below zero for the owner'],
        ['What no-arbitrage gives', 'One exact price', 'A floor and a ceiling'],
        ['The copy', 'One full share and one loan', 'A changing fraction of a share and a changing loan'],
        ['How often you adjust', 'Never', 'Whenever the chance of exercise changes'],
        ['Does volatility matter?', 'No', 'Yes']
      ] } },
      { p: 'The last row is the big one. To copy an option you must know how the fraction will change, and that depends on how much the share tends to move. So an exact option price needs an assumption about price moves. The one-period binomial model, two chapters on, makes the simplest such assumption: the price can go to just two places.' },
      { trap: 'Similar words, different answers. Forwards and options are **both** priced by no-arbitrage and can **both** be replicated. What differs is that the option’s copy uses a changing share of the underlying, because exercise is uncertain.' },
      { key: 'A call is copied by borrowing to buy a fraction of the underlying, a put by shorting a fraction and lending; the fraction changes as exercise becomes more or less likely.' }
    ] },

    { id: 'price-strike', h: 'The underlying price and the exercise price', q: 'What happens to an option when the share moves, or the fixed price is different?',
      link: 'You know the parts, the limits and the copy. From here we change one input at a time and watch the price, starting with the two numbers inside the payoff.',
      los: [2], blocks: [
      { h3: 'One change at a time' },
      { p: 'Six things set an option’s value: the price of the underlying, the exercise price, the time to expiration, the risk-free rate, the volatility of the underlying, and any income or cost from holding the underlying. In each case we hold the other five still. Our base is the $55 pair with the share at $60: call $8.44, put $2.37.' },
      { h3: 'The price of the underlying' },
      { p: 'A higher share price makes the right to buy at $55 more useful. The right to sell at $55 becomes less useful. So a call rises with the underlying and a put falls.' },
      { worked: { title: 'Worked example: Kestrel rises from $60 to $62', setup: 'Nothing else changes. The new model prices are $9.95 for the call and $1.88 for the put.',
        steps: [
          'Call exercise value: from 6.0681 to `62 − 53.9319 = 8.0681`, up by the full $2',
          'Call price: `9.95 − 8.44 = +1.51`',
          'Put price: `1.88 − 2.37 = −0.49`'
        ],
        answer: 'The call gains and the put loses, each by less than the $2 move in the share. That fits the copy: the call acts like about 0.73 of a share, and the put like a short position in about 0.27 of a share.' } },
      { h3: 'The exercise price' },
      { p: 'The exercise price is fixed for the life of the contract, so here we compare different contracts on the same day. A higher X means a call owner must pay more, so the call is worth less. A put owner receives more, so the put is worth more. Read down the table.' },
      { table: { caption: 'Same share, same date, different exercise prices', head: ['Exercise price', 'Call', 'Put'], rows: [
        ['$55', '$8.44', '$2.37'],
        ['$60', '$5.62', '$4.46'],
        ['$65', '$3.57', '$7.30']
      ] } },
      { eg: 'A voucher that lets you buy boots at $55 is worth more than one that lets you buy them at $65. A promise to buy your old bicycle for $65 is worth more than a promise to buy it for $55.' },
      { trap: 'The two act in opposite ways. A higher underlying price helps the call. A higher exercise price hurts it. Check which of the two the question has moved.' },
      { key: 'A higher underlying price raises calls and lowers puts; a higher exercise price lowers calls and raises puts.' }
    ] },

    { id: 'time', h: 'Time to expiration', q: 'Is an option with longer to run always worth more?',
      link: 'The exercise value moved with S and X. The next two factors work mainly on the other part of the price, the time value.',
      los: [2, 0], blocks: [
      { h3: 'More time, more chances' },
      { p: 'A longer life gives the share more room to move. Big moves in the owner’s favour add to the payoff. Big moves the other way cost nothing more, because the payoff stops at zero. So more time raises time value for calls and puts alike.' },
      { p: 'If the $55 Kestrel options had a full year to run, the call would cost $10.87 against $8.44, and the put $3.75 against $2.37.' },
      { h3: 'The second effect: waiting for the exercise price' },
      { p: 'Time also changes the present value of X. With six months to run, $55 is worth `55 ÷ 1.04^0.5 = 53.9319` today. With a year it is worth `55 ÷ 1.04 = 52.8846`. A smaller present value helps the call’s owner, who will pay X. It hurts the put’s owner, who will receive X.' },
      { list: [
        '**Calls, no income.** Both effects help. A longer European call is always worth at least as much as a shorter one.',
        '**Puts.** The two effects pull apart. More room to move helps and a longer wait hurts. The first usually wins, so a longer put is usually worth more.'
      ] },
      { h3: 'The exception, shown with one extreme case' },
      { worked: { title: 'Worked example: when a longer European put is worth less', setup: 'A company has failed and its share is worthless, with no hope of recovery. You own a European put with `X = $55`. The rate is 4%. Compare one year to expiration with five.',
        steps: [
          'You are certain to receive $55 on the last day, so the put is worth the present value of $55',
          'One year: `55 ÷ 1.04 = **52.8846**`',
          'Five years: `55 ÷ 1.04^5 = 55 ÷ 1.216653 = **45.2060**`'
        ],
        answer: 'The share cannot fall further, so more time offers nothing new and only delays the money. The same happens, more gently, to any deep in-the-money European put, above all when rates are high and the wait is long.' } },
      { p: 'An American put has no such exception. Its owner can take the money at any time, so extra time can never hurt. A European call on a share that pays a large dividend can also break the rule, if the dividend falls after the shorter option ends but before the longer one does.' },
      { h3: 'Time value drains away, and faster near the end' },
      { p: 'If nothing else changes, each day that passes takes a little time value with it. This is called **time value decay**. For an option at the money the loss is slow at first and quick at the end. Here is the $60 call with the share staying at $60.' },
      { fig: { type: 'line', title: 'The at-the-money $60 call as expiration nears', x: 'Months to expiration', y: 'Price of the call ($)', series: [{ name: '$60 call', pts: [[0, 0], [1, 2.17], [2, 3.12], [3, 3.87], [4, 4.52], [5, 5.09], [6, 5.62]] }], note: 'Time runs from right to left here. The curve steepens as it nears zero months.' } },
      { worked: { title: 'Worked example: a month near the start and a month at the end', setup: 'Read three prices from the figure: $5.62 with six months left, $5.09 with five and $2.17 with one.',
        steps: [
          'From six months to five: `5.62 − 5.09 = 0.53` lost',
          'From one month to none: `2.17 − 0 = 2.17` lost'
        ],
        answer: 'The last month costs about four times as much as the first. This hurts whoever owns the option and helps whoever sold it.' } },
      { trap: 'If a question says longer time "always" raises the value of European options, that is false because of the deep in-the-money put. "Usually" or "generally" is right.' },
      { key: 'More time raises option values in general; the main exception is a deep in-the-money European put, whose owner is only kept waiting.' }
    ] },

    { id: 'volatility', h: 'Volatility of the underlying', q: 'Why does more risk in the share make both options worth more?',
      link: 'Time matters because it lets the share move. How far it moves in a given time is a separate factor, and it is the one that makes options special.',
      los: [2], blocks: [
      { h3: 'What volatility measures' },
      { p: '**Volatility** is how widely the price of the underlying swings, measured by the standard deviation of its returns over a year. A sleepy water company has low volatility. A small drug company waiting for a trial result has high volatility. The word says nothing about direction.' },
      { eg: 'Imagine insurance on a parked boat. A calm harbour makes the policy cheap. A stormy one makes it dear, even though the boat is worth the same today. A put is that insurance for a share.' },
      { h3: 'Two worlds, same average' },
      { worked: { title: 'Worked example: wide swings and narrow swings', setup: 'A share is at $60. In a calm world it ends at $54 or $66, each half of the time. In a stormy world it ends at $42 or $78, each half of the time. Take a call and a put, both with `X = 60`.',
        steps: [
          'Average share price: calm `0.5 × 54 + 0.5 × 66 = 60`, stormy `0.5 × 42 + 0.5 × 78 = 60`',
          'Call, calm: `0.5 × 0 + 0.5 × 6 = 3`',
          'Call, stormy: `0.5 × 0 + 0.5 × 18 = 9`',
          'Put, calm: `0.5 × 6 + 0.5 × 0 = 3`',
          'Put, stormy: `0.5 × 18 + 0.5 × 0 = 9`'
        ],
        answer: 'The share’s average did not change, yet the average payoff of both options tripled. These are average payoffs, not prices, but they show the direction.' } },
      { fig: { type: 'bars', title: 'Average payoff with narrow and wide swings', unit: '$', items: [['Call, calm', 3], ['Call, stormy', 9], ['Put, calm', 3], ['Put, stormy', 9], ['Forward at 60, calm', 0], ['Forward at 60, stormy', 0]] } },
      { h3: 'Why the forward does not care' },
      { p: 'A forward to buy at $60 gains 18 in the good stormy case and loses 18 in the bad one. The average is zero in both worlds. The option keeps the gain and drops the loss, so wider swings help it. **The cut-off at zero is the whole reason that volatility has value.**' },
      { h3: 'The Kestrel options' },
      { p: 'The prices so far assume a volatility of 30% a year. At 40%, the $55 call goes from $8.44 to $9.89 and the $55 put from $2.37 to $3.82. Each gains $1.45. All of it is time value, because the exercise value contains no volatility.' },
      { trap: 'Higher volatility does not hurt the put, and it does not hurt the call. It raises both. Of the six factors, volatility is the only one that always moves the two the same way. Time usually does.' },
      { key: 'Higher volatility raises the value of calls and puts, because the owner keeps the larger gains and is spared the larger losses.' }
    ] },

    { id: 'carry', h: 'Interest rates, income and the cost of carry', q: 'What if waiting, or holding the share itself, earns or costs money?',
      link: 'Price, exercise price, time and volatility are done. The last two factors ask what it costs, or earns, to hold the underlying while you wait.',
      los: [2], blocks: [
      { h3: 'The risk-free rate' },
      { p: 'A call lets you own the upside of a share now and pay for it later. While you wait, the exercise price sits in your bank and earns interest. The higher the rate, the better that deal. A put is a sale with the money delayed. The higher the rate, the more you lose by waiting.' },
      { worked: { title: 'Worked example: the rate rises from 4% to 6%', setup: 'The share stays at $60, `X = 55` and half a year is left. Model prices become $8.78 for the call and $2.20 for the put.',
        steps: [
          'New present value of X: `55 ÷ 1.06^0.5 = 53.4207`, down from 53.9319',
          'New call exercise value: `60 − 53.4207 = 6.5793`, up from 6.0681',
          'Call price: `8.78 − 8.44 = +0.34`',
          'Put price: `2.20 − 2.37 = −0.17`'
        ],
        answer: 'A higher rate raises calls and lowers puts. The effect is small for short options: two full percentage points moved the call by 34 cents.' } },
      { trap: 'Bond habits mislead here. A higher rate cuts the present value of an amount you **receive**. For a call, X is an amount you **pay**, so the cut is good news.' },
      { h3: 'Income from the underlying' },
      { p: 'A share may pay a dividend, a bond pays a coupon and a foreign currency earns interest. That income goes to whoever owns the asset, not to whoever owns an option on it. When a share pays a dividend, its price tends to drop by about that amount, because the cash has left the company.' },
      { p: 'A lower share price at expiration hurts the call and helps the put. So income lowers calls and raises puts. In the limits, take the present value of the income, `PV(I)`, off the share price.' },
      { formula: 'c ≥ max(0, S₀ − PV(I) − X ÷ (1 + r)^T); p ≥ max(0, X ÷ (1 + r)^T − (S₀ − PV(I)))', name: 'Floors when the underlying pays income', vars: [['PV(I)', 'present value today of the income paid before expiration'], ['S₀', 'price of the underlying today']] },
      { worked: { title: 'Worked example: Kestrel announces a dividend', setup: 'Kestrel will pay $1.50 a share in three months. The share stays at $60 today and the rate is 4%. Model prices become $7.39 for the call and $2.80 for the put.',
        steps: [
          'Present value of the dividend: `1.50 ÷ 1.04^0.25 = 1.4854`',
          'New floor for the $55 call: `60 − 1.4854 − 53.9319 = 4.5827`, down from 6.0681',
          'Call price: `7.39 − 8.44 = −1.05`',
          'Put price: `2.80 − 2.37 = +0.43`'
        ],
        answer: 'The call’s owner misses the dividend and still faces the fall in price that follows it. The put’s owner gains from that same fall.' } },
      { h3: 'Costs of holding the underlying' },
      { p: 'Some assets cost money to hold. Copper needs a warehouse and insurance. The owner of a call on copper avoids those bills and still gains if the price climbs. So holding costs raise calls and lower puts, the reverse of income.' },
      { p: 'Together, interest, income and holding costs make up the **cost of carry**, the net cost of holding an asset over time. You met it when pricing forwards. Interest and storage add to it. Dividends and other benefits take away from it. One rule then covers all three: a higher net cost of carry raises calls and lowers puts.' },
      { eg: 'Commodities can also bring a benefit that is not cash: the comfort of having stock at hand when others run short. This **convenience yield** acts like income. It lowers calls and raises puts.' },
      { tip: 'Link carry to the forward price. A higher net cost of carry means a higher forward price, and a call is a claim on a high future price. Whatever lifts the forward price, with S held still, lifts the call and sinks the put.' },
      { key: 'Higher rates and higher holding costs raise calls and lower puts; dividends and other income do the reverse.' }
    ] },

    { id: 'all-six', h: 'All six factors in one table', q: 'How do you answer any "what happens to the option" question quickly?',
      link: 'Each factor now has a reason behind it. This last section puts them side by side, so that you can check them fast in the exam.',
      los: [2, 0], blocks: [
      { h3: 'The direction table' },
      { p: 'Each row raises one factor and leaves the rest alone. You should be able to rebuild this table from the reasons and not from memory.' },
      { table: { caption: 'What a rise in each factor does to a European option', head: ['A rise in', 'Call', 'Put', 'The reason in a few words'], rows: [
        ['Price of the underlying', 'Up', 'Down', 'Buying at X is more useful, selling at X less'],
        ['Exercise price', 'Down', 'Up', 'The call owner pays more, the put owner receives more'],
        ['Time to expiration', 'Up', 'Usually up', 'More room to move, but the put owner waits longer for X'],
        ['Volatility', 'Up', 'Up', 'Gains grow and losses stay capped'],
        ['Risk-free rate', 'Up', 'Down', 'The present value of X falls'],
        ['Income on the underlying', 'Down', 'Up', 'Income leaves the asset and skips the option owner'],
        ['Cost of holding the underlying', 'Up', 'Down', 'The option owner avoids the cost']
      ] } },
      { h3: 'The same table in dollars' },
      { table: { caption: 'The $55 Kestrel options: one change at a time from $8.44 and $2.37', head: ['Change', 'New call', 'Change in call', 'New put', 'Change in put'], rows: [
        ['Share from $60 to $62', '$9.95', '+1.51', '$1.88', '−0.49'],
        ['Exercise price from $55 to $60', '$5.62', '−2.82', '$4.46', '+2.09'],
        ['Time from 6 to 12 months', '$10.87', '+2.43', '$3.75', '+1.38'],
        ['Volatility from 30% to 40%', '$9.89', '+1.45', '$3.82', '+1.45'],
        ['Rate from 4% to 6%', '$8.78', '+0.34', '$2.20', '−0.17'],
        ['Dividend of $1.50 added', '$7.39', '−1.05', '$2.80', '+0.43']
      ] } },
      { p: 'The signs hold in general. The sizes belong to this one example. A deep in-the-money option would react more to the share price, and a long-dated one would react more to the rate.' },
      { h3: 'Reasoning through a mixed case' },
      { worked: { title: 'Worked example: two changes at once', setup: 'On one day, a regulator’s decision makes Kestrel’s future far less certain, so its volatility jumps. The share price does not move. On the same day the risk-free rate falls. What happens to calls and puts on Kestrel?',
        steps: [
          'Volatility up: calls up, puts up',
          'Rate down: this is the reverse of a rise, so calls down and puts up',
          'Put: both effects point up, so the put rises for certain',
          'Call: the effects point in opposite ways, so the direction cannot be known without sizes'
        ],
        answer: 'Work one factor at a time, then combine. If the arrows agree, you have an answer. If they do not, the honest answer is that it depends.' } },
      { tip: 'Look for the pairs. S and X are opposites. The rate and holding costs go with S. Income goes with X. Volatility lifts both.' },
      { trap: 'The table is for the **owner’s** option value. If a question asks about the writer’s position, the option’s value moves the same way, but a rise is a loss for the writer.' },
      { h3: 'Where this leads' },
      { p: 'You can now say what an option is made of, which prices are impossible and which way the price will move. Two gaps remain. The next chapter links calls and puts with one exact equation, put-call parity. The one after it finds an exact price with the one-period binomial model.' },
      { key: 'Take one factor at a time: ask whether it makes exercise more useful, adds room to move, or changes what waiting costs, and the direction follows.' }
    ] }
  ],
  recap: [
    'An option is a right, so its payoff at expiration is `max(0, S_T − X)` for a call and `max(0, X − S_T)` for a put, never less than zero.',
    'Exercise value is the gain from exercise at today’s price, or zero; for a European option the exercise price is discounted first.',
    'A call is in the money when the underlying is above X and a put when it is below X; the premium plays no part in the label.',
    'Option price is exercise value plus time value, and time value is greatest at the money and zero at expiration.',
    'A forward can be copied once with one share and one loan, so no-arbitrage gives it a single exact price.',
    'For an option, no-arbitrage with no view on price moves gives only a floor and a ceiling.',
    'A European call costs at least the larger of zero and the share price less the present value of X, and at most the share price.',
    'A European put costs at least the larger of zero and the present value of X less the share price, and at most X, or more tightly the present value of X.',
    'An American option is worth at least as much as a European one, but early exercise of a call on a share with no dividend never pays.',
    'A call is copied by borrowing to buy a changing fraction of the share; a put by shorting a changing fraction and lending.',
    'A higher underlying price, a higher rate and higher holding costs raise calls and lower puts; a higher exercise price and more income do the reverse.',
    'Higher volatility raises both calls and puts, while it does nothing to a forward price.',
    'More time usually raises option values; a deep in-the-money European put is the main exception.'
  ],
  formulas: [
    ['Call payoff at expiration', 'c_T = max(0, S_T − X)'],
    ['Put payoff at expiration', 'p_T = max(0, X − S_T)'],
    ['Exercise value of a European call', 'max(0, S_t − X ÷ (1 + r)^(T − t))'],
    ['Exercise value of a European put', 'max(0, X ÷ (1 + r)^(T − t) − S_t)'],
    ['Time value', 'Time value = Option price − Exercise value'],
    ['Forward price with no income or cost', 'F₀(T) = S₀ × (1 + r)^T'],
    ['Limits on a European call', 'max(0, S₀ − X ÷ (1 + r)^T) ≤ c ≤ S₀'],
    ['Limits on a European put', 'max(0, X ÷ (1 + r)^T − S₀) ≤ p ≤ X'],
    ['Call floor with income', 'c ≥ max(0, S₀ − PV(I) − X ÷ (1 + r)^T)'],
    ['Put floor with income', 'p ≥ max(0, X ÷ (1 + r)^T − (S₀ − PV(I)))']
  ],
  glossary: [
    ['Call option', 'A right, with no duty, to buy the underlying at a fixed price.'],
    ['Put option', 'A right, with no duty, to sell the underlying at a fixed price.'],
    ['Exercise price', 'The fixed price at which an option’s owner may buy or sell; also called the strike price.'],
    ['Premium', 'The price paid by the buyer of an option to its seller.'],
    ['European option', 'An option that can be exercised only on its expiration date.'],
    ['American option', 'An option that can be exercised on any day up to expiration.'],
    ['Exercise value', 'The gain from exercise at the current price of the underlying, or zero if there is none, with X discounted for a European option.'],
    ['Intrinsic value', 'The simple form of exercise value, comparing today’s price with the exercise price and no discounting.'],
    ['Time value', 'The part of an option’s price above its exercise value, paid for what may still happen.'],
    ['Time value decay', 'The loss of time value as expiration comes closer.'],
    ['Moneyness', 'Where the price of the underlying stands against the exercise price: in, at or out of the money.'],
    ['Contingent claim', 'A contract whose payoff depends on whether some event happens; an option is the main example.'],
    ['Forward commitment', 'A contract, such as a forward, that both sides must carry out.'],
    ['Arbitrage', 'A profit with no risk and no money of your own, made by trading on two prices that disagree.'],
    ['Replication', 'Building a mix of other assets that pays exactly what a derivative pays.'],
    ['Short sale', 'Selling a borrowed asset with a promise to return it later.'],
    ['Volatility', 'How widely the price of the underlying swings, measured by the standard deviation of its returns.'],
    ['Cost of carry', 'The net cost of holding an asset: interest and storage, less income and other benefits.'],
    ['Convenience yield', 'The benefit, not paid in cash, of having a physical commodity at hand.']
  ],
  checks: [
    ['70-55-8.44', '6.56'],
    ['55-40-2.37', '12.63'],
    ['Math.sqrt(1.04)', '1.019804'],
    ['55/Math.sqrt(1.04)', '53.9319'],
    ['60-55*Math.pow(1.04,-.5)', '6.0681'],
    ['65*Math.pow(1.04,-.5)', '63.7377'],
    ['65*Math.pow(1.04,-.5)-60', '3.7377'],
    ['60-65*Math.pow(1.04,-.5)', '−3.7377'],
    ['8.44-60+55*Math.pow(1.04,-.5)', '2.3719'],
    ['8.44-5', '3.44'],
    ['16.75-15', '1.75'],
    ['26.24-25', '1.24'],
    ['60*Math.pow(1.04,.5)', '61.1882'],
    ['60-5-55*Math.pow(1.04,-.5)', '1.0681'],
    ['63*Math.pow(1.04,.5)', '64.2476'],
    ['65-63*Math.pow(1.04,.5)', '0.7524'],
    ['70-63*Math.pow(1.04,.5)', '5.7524'],
    ['65*Math.pow(1.04,-.5)-63', '0.7377'],
    ['54.5*Math.pow(1.04,.5)', '55.5793'],
    ['54.5*Math.pow(1.04,.5)-55', '0.58'],
    ['33.93-35', '−1.07'],
    ['55*Math.pow(1.04,-.5)-20', '33.9319'],
    ['33.93+20-55*Math.pow(1.04,-.5)', '−0.0019'],
    ['.0963*40-3.5', '0.35'],
    ['.401*50-17.35', '2.70'],
    ['.7286*60-35.28', '8.44'],
    ['.9091*70-46.88', '16.76'],
    ['.9753*80-51.78', '26.24'],
    ['.7286*61-35.28', '9.16'],
    ['.7286*50-35.28', '1.15'],
    ['.7286-.401', '0.3276'],
    ['1-.7286', '0.2714'],
    ['18.65-.2714*60', '2.37'],
    ['62-55*Math.pow(1.04,-.5)', '8.0681'],
    ['9.95-8.44', '1.51'],
    ['1.88-2.37', '−0.49'],
    ['5.62-8.44', '−2.82'],
    ['4.46-2.37', '2.09'],
    ['10.87-8.44', '2.43'],
    ['3.75-2.37', '1.38'],
    ['9.89-8.44', '1.45'],
    ['3.82-2.37', '1.45'],
    ['8.78-8.44', '0.34'],
    ['2.2-2.37', '−0.17'],
    ['7.39-8.44', '−1.05'],
    ['2.8-2.37', '0.43'],
    ['55/1.04', '52.8846'],
    ['Math.pow(1.04,5)', '1.216653'],
    ['55/Math.pow(1.04,5)', '45.2060'],
    ['5.62-5.09', '0.53'],
    ['.5*(78-60)', '9'],
    ['.5*(66-60)', '3'],
    ['55/Math.sqrt(1.06)', '53.4207'],
    ['60-55/Math.sqrt(1.06)', '6.5793'],
    ['1.5/Math.pow(1.04,.25)', '1.4854'],
    ['60-1.5/Math.pow(1.04,.25)-55/Math.sqrt(1.04)', '4.5827'],
    ['((S,X,T,r,v,k)=>{let a=0,h=.001;for(let z=-8;z<8;z+=h){const x=z+h/2,q=S*Math.pow(1+r,T)*Math.exp(v*Math.sqrt(T)*x-v*v*T/2);a+=Math.max(0,k*(q-X))*Math.exp(-x*x/2)*h}return a/Math.sqrt(2*Math.PI)/Math.pow(1+r,T)})(60,55,0.5,0.04,0.3,1)', '8.44'],
    ['((S,X,T,r,v,k)=>{let a=0,h=.001;for(let z=-8;z<8;z+=h){const x=z+h/2,q=S*Math.pow(1+r,T)*Math.exp(v*Math.sqrt(T)*x-v*v*T/2);a+=Math.max(0,k*(q-X))*Math.exp(-x*x/2)*h}return a/Math.sqrt(2*Math.PI)/Math.pow(1+r,T)})(60,55,0.5,0.04,0.3,-1)', '2.37'],
    ['((S,X,T,r,v,k)=>{let a=0,h=.001;for(let z=-8;z<8;z+=h){const x=z+h/2,q=S*Math.pow(1+r,T)*Math.exp(v*Math.sqrt(T)*x-v*v*T/2);a+=Math.max(0,k*(q-X))*Math.exp(-x*x/2)*h}return a/Math.sqrt(2*Math.PI)/Math.pow(1+r,T)})(60,60,0.5,0.04,0.3,1)', '5.62'],
    ['((S,X,T,r,v,k)=>{let a=0,h=.001;for(let z=-8;z<8;z+=h){const x=z+h/2,q=S*Math.pow(1+r,T)*Math.exp(v*Math.sqrt(T)*x-v*v*T/2);a+=Math.max(0,k*(q-X))*Math.exp(-x*x/2)*h}return a/Math.sqrt(2*Math.PI)/Math.pow(1+r,T)})(60,65,0.5,0.04,0.3,-1)', '7.30'],
    ['((S,X,T,r,v,k)=>{let a=0,h=.001;for(let z=-8;z<8;z+=h){const x=z+h/2,q=S*Math.pow(1+r,T)*Math.exp(v*Math.sqrt(T)*x-v*v*T/2);a+=Math.max(0,k*(q-X))*Math.exp(-x*x/2)*h}return a/Math.sqrt(2*Math.PI)/Math.pow(1+r,T)})(20,55,0.5,0.04,0.3,-1)', '33.93'],
    ['((S,X,T,r,v,k)=>{let a=0,h=.001;for(let z=-8;z<8;z+=h){const x=z+h/2,q=S*Math.pow(1+r,T)*Math.exp(v*Math.sqrt(T)*x-v*v*T/2);a+=Math.max(0,k*(q-X))*Math.exp(-x*x/2)*h}return a/Math.sqrt(2*Math.PI)/Math.pow(1+r,T)})(60-1.5/Math.pow(1.04,.25),55,0.5,0.04,0.3,1)', '7.39']
  ]
});
