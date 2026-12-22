/* Level I Derivatives, Learning Module 10: Valuing a Derivative Using a One-Period Binomial Model.
   Original teaching text written for this site. */
LESSON('r1-deriv-10', {
  minutes: 75,
  why: 'Earlier chapters told you which way an option’s value moves and how calls and puts are tied together, but not what one option is worth on its own. This chapter gives you the number. With one period and two possible prices, you can mix an option with some shares so that all the risk disappears, and that is enough to price it. The same small model explains why nobody needs to forecast the share price, and it is the seed of every larger option model at Level II.',
  before: ['r1-deriv-02', 'r1-deriv-04', 'r1-deriv-08', 'r1-deriv-09'],
  outcomes: [
    'Explain how to value a derivative with a one-period binomial model: draw the tree, find the hedge ratio, build the riskless portfolio and discount its certain value',
    'Describe risk neutrality in derivatives pricing: why real-world odds and attitudes to risk drop out, and how risk-neutral probabilities give the same value'
  ],
  parts: [
    { from: 'two-prices', h: 'Draw the tree', why: 'A model needs a picture of the future first, so we begin with two possible share prices and what the option pays at each.' },
    { from: 'hedge-ratio', h: 'Price by removing the risk', why: 'With the payoffs known, we can mix the option with shares until nothing is uncertain, and a certain amount is easy to value.' },
    { from: 'real-odds', h: 'Price with risk-neutral probabilities', why: 'The hedge gave a price without asking how likely a rise is. This part explains why, and turns the discovery into a faster method.' },
    { from: 'full-example', h: 'Use the model and see its limits', why: 'You now have two methods that agree, so you can apply them to new cases, change the inputs, and look beyond one period.' }
  ],
  sections: [
    { id: 'two-prices', h: 'One period, two possible prices', q: 'How can we picture an uncertain share price simply enough to work with?',
      link: 'An option’s payoff depends on where the share price ends up, so nothing can be priced until we have a picture of where it might go. We start with the smallest useful one.',
      los: [0], blocks: [
      { h3: 'Why an option needs its own method' },
      { p: 'To value a bond, you discount its promised payments. An option makes no such promise. A **call option** (the right to buy at a fixed price) may pay a lot or nothing, and its risk is unlike the risk of the share itself. So there are two gaps: we do not know what it will pay, and we do not know what discount rate would be fair.' },
      { p: 'The way out is to avoid both questions. Instead of forecasting, we ask what other things we could buy to end up in the same place as the option. You met this idea, **replication**, in the chapter on arbitrage. To use it here, we first need a list of the places where we could end up.' },
      { h3: 'An everyday picture' },
      { eg: 'You plan a picnic for Saturday. You could study every possible temperature, or you could say: it will either be dry or wet, and plan for both. The second plan is crude, but it is complete. If you are ready for dry and ready for wet, you are ready for Saturday, whichever is more likely.' },
      { h3: 'The one-period binomial model' },
      { p: 'The **one-period binomial model** treats the share like the picnic. There is a single stretch of time, from today (time 0) to the option’s expiration (time 1). At the end of it the share price takes one of just two values. "Binomial" means "two names": up and down.' },
      { p: 'Our example all chapter is Wendlebury Cycles, a made-up bicycle maker that pays no dividend. Its share costs $80 today. In one year it will be worth either $104 or $64. The **risk-free rate**, the return on lending with no chance of loss, is 4% a year, and anyone can borrow or lend at it.' },
      { fig: { type: 'tree', title: 'Wendlebury Cycles: one price today, two possible prices in a year', times: ['Today', 'In 1 year'], levels: [[['$80', 'price today']], [['$64', 'down'], ['$104', 'up']]] } },
      { h3: 'Up and down factors' },
      { p: 'It is handy to describe each branch by its size relative to today’s price. Divide the end price by the starting price. The result is a **price relative**, also called a gross return: 1 plus the percentage return.' },
      { formula: 'R^u = S_1^u ÷ S_0; R^d = S_1^d ÷ S_0', name: 'Up factor and down factor', vars: [['S_0', 'price of the underlying today'], ['S_1^u, S_1^d', 'price at the end of the period after an up or a down move'], ['R^u, R^d', 'up factor and down factor (1 plus the return)']], where: 'The small u and d are labels for up and down. They are not powers. Many books write the two factors as u and d.' },
      { worked: { title: 'Worked example: the factors for Wendlebury', setup: 'The share is $80 today and will be $104 or $64.',
        steps: [
          'Up factor: `R^u = 104 ÷ 80 = 1.30`, a gain of 30%',
          'Down factor: `R^d = 64 ÷ 80 = 0.80`, a loss of 20%',
          'Going the other way: `80 × 1.30 = 104` and `80 × 0.80 = 64`'
        ],
        answer: 'You can be given the prices or the factors. Each gives you the other in one step.' } },
      { trap: 'A question may say "the share can rise by 30% or fall by 20%". The factors are then 1.30 and 0.80, not 0.30 and 0.20. Putting the plain percentages into the formulas of this chapter is a common way to reach a wrong option that is waiting on the answer sheet.' },
      { h3: 'What we are allowed to ignore' },
      { p: 'Look at what the picture does not contain: the chance of each branch. We have not said whether a rise is likely. Leave that gap open for now. It turns out that the model never needs it, and a later section explains why.' },
      { p: 'The two prices also carry a hidden message about risk. The further apart they are, the more uncertain the share. So the distance between `R^u` and `R^d` is how this model expresses **volatility**, the size of the swings in the share price.' },
      { key: 'The model has one period and two end prices, `S_1^u = R^u × S_0` and `S_1^d = R^d × S_0`; the gap between them stands for volatility.' }
    ] },

    { id: 'option-payoffs', h: 'What the option pays on each branch', q: 'What will the option be worth at each of the two prices?',
      link: 'The tree tells us where the share can be in a year. An option is a rule that turns a share price into a payment, so the next step is to apply that rule at both ends.',
      los: [0], blocks: [
      { h3: 'The rule at expiration' },
      { p: 'At expiration there is no time left, so an option is worth what you gain by using it, or zero if using it would lose money. A call lets you buy at the **exercise price** X, so it pays when the share is above X. A **put option** lets you sell at X, so it pays when the share is below X. The chapter on option features covers this in full.' },
      { formula: 'c_1 = max(0, S_1 − X); p_1 = max(0, X − S_1)', name: 'Option value at expiration', vars: [['c_1, p_1', 'value of the call and of the put at expiration'], ['S_1', 'share price at expiration'], ['X', 'exercise price']], where: 'max means "take the larger of the two". Apply the rule once on each branch.' },
      { h3: 'Applying it to both branches' },
      { worked: { title: 'Worked example: payoffs with an exercise price of $80', setup: 'One-year European options on Wendlebury, `X = 80`. European means the holder can exercise only at expiration.',
        steps: [
          'Call, up branch: `c_1^u = max(0, 104 − 80) = 24`',
          'Call, down branch: `c_1^d = max(0, 64 − 80) = 0`, because nobody pays 80 for something worth 64',
          'Put, up branch: `p_1^u = max(0, 80 − 104) = 0`',
          'Put, down branch: `p_1^d = max(0, 80 − 64) = 16`'
        ],
        answer: 'The call pays 24 or 0. The put pays 0 or 16.' } },
      { fig: { type: 'tree', title: 'The call sits on the same tree as the share', times: ['Today', 'In 1 year'], levels: [[['$80', 'call: unknown']], [['$64', 'call pays $0'], ['$104', 'call pays $24']]] } },
      { p: 'The end of the tree is now complete. The only blank is the call’s value today, which we write `c_0`. Everything that follows is a way to walk backwards from the two known values at the end to the one unknown value at the start.' },
      { trap: 'Label by what the share does, not by what the option does. For a put, the "up" value `p_1^u` is the smaller one, here 0. If you write 16 in the up slot because it is the good result for the holder, every later step goes wrong.' },
      { key: 'Work out the payoff separately at `S_1^u` and `S_1^d`; the problem is then to turn two known values at the end into one value today.' }
    ] },

    { id: 'hedge-ratio', h: 'The hedge ratio: how many shares cancel the risk', q: 'How many shares do you need for each option so that the ups and downs cancel?',
      link: 'We know what the call pays in both cases, and that uncertainty is what makes it hard to value. The call and the share rise and fall together, so one can be used to cancel the other.',
      los: [0], blocks: [
      { h3: 'Two risks that offset each other' },
      { p: 'Suppose you sell one call on Wendlebury. If the share goes up, you owe the buyer 24. If it goes down, you owe nothing. You are hurt by a rise. Now suppose you also own some shares. They gain from a rise. With the right number of shares, the gain on the shares makes up exactly for what you owe on the call.' },
      { eg: 'A stall sells umbrellas and ice cream. Rain helps one line and hurts the other. Stock the two in the right proportion and the day’s takings are the same in any weather. The owner no longer cares about the forecast.' },
      { h3: 'What a change in the share does to the call' },
      { p: 'Compare the two branches. Between down and up, the share differs by `104 − 64 = 40`. The call differs by `24 − 0 = 24`. So each 1 of movement in the share comes with 0.60 of movement in the call. A person who holds 0.60 of a share sees the same 24 of movement: `0.60 × 40 = 24`.' },
      { h3: 'The same thing in algebra' },
      { p: 'Let h be the number of shares held for each call sold. The pair is worth `h × S_1^u − c_1^u` after a rise and `h × S_1^d − c_1^d` after a fall. The call has a minus sign because we sold it and must pay its value to the buyer. We want the two results to be equal.' },
      { list: [
        '**Set them equal:** `h × S_1^u − c_1^u = h × S_1^d − c_1^d`',
        '**Collect the h terms on one side:** `h × S_1^u − h × S_1^d = c_1^u − c_1^d`',
        '**Take h outside a bracket:** `h × (S_1^u − S_1^d) = c_1^u − c_1^d`',
        '**Divide by the bracket** and you have the formula below'
      ] },
      { formula: 'h = (c_1^u − c_1^d) ÷ (S_1^u − S_1^d)', name: 'Hedge ratio', vars: [['h', 'shares held for each option sold'], ['c_1^u, c_1^d', 'option value after an up or a down move'], ['S_1^u, S_1^d', 'share price after an up or a down move']], where: 'In words: the spread of the option values divided by the spread of the share prices. Up minus down, both times.' },
      { worked: { title: 'Worked example: the hedge ratio for the Wendlebury call', setup: 'The call pays 24 or 0 and the share is worth 104 or 64.',
        steps: [
          'Spread of option values: `24 − 0 = 24`',
          'Spread of share prices: `104 − 64 = 40`',
          'Hedge ratio: `h = 24 ÷ 40 = **0.60**`'
        ],
        answer: 'Hold 0.60 of a share for each call sold. In practice that means 600 shares against 1,000 calls.' } },
      { h3: 'What values h can take' },
      { p: 'For a call, h lies between 0 and 1. It is 0 if the call pays nothing on either branch, and 1 if the call pays on both, because then the call moves one for one with the share. For a put, h lies between −1 and 0, since a put gains when the share falls. You will also hear the hedge ratio called **delta**.' },
      { trap: 'The bottom of the formula uses share prices, not factors. `24 ÷ (1.30 − 0.80)` gives 48, which is the dollar value of the shares to hold (`0.60 × 80 = 48`), not the number of shares.' },
      { tip: 'Do a quick sense check. A call hedge ratio outside 0 to 1, or a put hedge ratio outside −1 to 0, means that a payoff or a sign is wrong.' },
      { key: 'The hedge ratio is the spread of option values over the spread of share prices, `h = (c_1^u − c_1^d) ÷ (S_1^u − S_1^d)`; it makes the hedged pair worth the same on both branches.' }
    ] },

    { id: 'call-value', h: 'The riskless portfolio and the value of the call', q: 'Once the risk is gone, what must the call be worth today?',
      link: 'The hedge ratio told us to hold 0.60 shares for each call sold. Now we check that the risk really has gone, and use the certain result to work back to today.',
      los: [0], blocks: [
      { h3: 'The plan in four steps' },
      { p: 'The idea is short. A portfolio with only one possible future value has no risk. Something with no risk must earn the risk-free rate, or there would be free money. So we can find its value today by discounting. The call is the only unknown inside that portfolio, so it falls out.' },
      { fig: { type: 'flow', title: 'From two payoffs to one price', steps: [
        ['Find h', 'Spread of option values over spread of share prices'],
        ['Find the certain value', 'Shares minus option on either branch: the same number'],
        ['Discount it', 'Divide by 1 plus the risk-free rate for the period'],
        ['Solve for the option', 'Shares today minus the discounted value']
      ] } },
      { h3: 'Step by step for Wendlebury' },
      { p: 'Write `V_0` for the value of the hedged pair today and `V_1` for its value in a year. The pair is 0.60 shares held and one call sold.' },
      { worked: { title: 'Worked example: valuing the call with the hedge portfolio', setup: '`S_0 = 80`, `X = 80`, end prices 104 and 64, `r = 4%` for one year, `h = 0.60`.',
        steps: [
          'Value after a rise: `V_1^u = 0.60 × 104 − 24 = 62.40 − 24 = 38.40`',
          'Value after a fall: `V_1^d = 0.60 × 64 − 0 = 38.40`',
          'They match, so `V_1 = 38.40` for certain',
          'Discount at the risk-free rate: `V_0 = 38.40 ÷ 1.04 = 36.9231`',
          'The pair today is shares minus the call: `V_0 = 0.60 × 80 − c_0 = 48 − c_0`',
          'So `48 − c_0 = 36.9231`, and `c_0 = 48 − 36.9231 = **11.0769**`'
        ],
        answer: 'The call is worth $11.0769, about $11.08. At that price, someone who sells the call and holds 0.60 shares puts in $36.9231 and gets back $38.40 whatever happens: a 4% return, which is right for no risk.' } },
      { h3: 'The general formula' },
      { p: 'Repeat those steps with letters. The certain value is `V_1 = h × S_1^d − c_1^d`, or the same thing with the up values. Today’s value is `V_0 = h × S_0 − c_0`. Discounting links the two, and moving the terms around gives the option.' },
      { formula: 'c_0 = h × S_0 − (h × S_1^d − c_1^d) ÷ (1 + r)^T', name: 'Option value from the riskless portfolio', vars: [['c_0', 'option value today'], ['h', 'hedge ratio'], ['S_0', 'share price today'], ['r', 'annual risk-free rate'], ['T', 'length of the period in years']], where: 'The bracket is the certain value `V_1`. The up version, `h × S_1^u − c_1^u`, gives the same number.' },
      { tip: 'Always work out `V_1` on both branches. It costs five seconds, and if the two values differ you have caught a wrong hedge ratio before it reaches the answer.' },
      { h3: 'Why the risk-free rate is the right one' },
      { p: 'Neither the share nor the call is riskless, so it can feel odd to use the risk-free rate. But we never discount the share or the call. We discount the pair, and the pair is certain. If it earned more than 4%, everyone would borrow at 4% to buy it. If it earned less, everyone would do the reverse. Only 4% is stable.' },
      { trap: 'Two distractors come from skipping a step: the undiscounted value `48 − 38.40 = 9.60`, and discounting the wrong thing, such as the payoff `24 ÷ 1.04 = 23.0769`. Discount the certain portfolio value and nothing else.' },
      { key: 'Shares minus option is worth the same on both branches, so discount that certain value at the risk-free rate; the option is the cost of the shares minus the result.' }
    ] },

    { id: 'replication', h: 'The same answer as a copy: shares plus a loan', q: 'Could you build the call yourself out of simpler things?',
      link: 'We priced the call by hiding it inside a riskless pair. Turn that pair around and it becomes a recipe for making the call from scratch, which shows what an option really is.',
      los: [0], blocks: [
      { h3: 'Turning the hedge around' },
      { p: 'The last section said: shares minus the call equals a riskless amount. Move the terms and you get: the call equals shares minus a riskless amount. Holding a negative riskless amount means borrowing. So a call is a part-share bought largely with borrowed money. This is the **replicating portfolio**: a set of simpler assets that pays exactly what the option pays.' },
      { eg: 'A café sells a breakfast set for one price. If you know the recipe, you can buy the bread, egg and coffee and make the same breakfast at home. Whatever the ingredients cost, that is what the set is worth. For a call, the ingredients are a slice of a share and a loan.' },
      { worked: { title: 'Worked example: building the Wendlebury call', setup: 'Buy 0.60 shares today. Borrow $36.9231 at 4%, so that `36.9231 × 1.04 = 38.40` is due in a year.',
        steps: [
          'Cost today: `0.60 × 80 − 36.9231 = 48 − 36.9231 = **11.0769**`',
          'After a rise: shares `0.60 × 104 = 62.40`, repay 38.40, left with `62.40 − 38.40 = 24`',
          'After a fall: shares `0.60 × 64 = 38.40`, repay 38.40, left with `38.40 − 38.40 = 0`'
        ],
        answer: 'The home-made version pays 24 or 0, exactly like the call. Two things that pay the same in every case must cost the same today, so the call costs $11.0769.' } },
      { h3: 'What the recipe tells you about risk' },
      { p: 'You put in $11.0769 of your own and control $48 of shares. That is **leverage**: a small stake carrying a large position. It makes the call far riskier than the share, as the table shows.' },
      { table: { caption: 'Return over the year on the share and on the call', head: ['', 'Cost today', 'Return after a rise', 'Return after a fall'], rows: [
        ['Share', '$80.00', '30%', '−20%'],
        ['Call', '$11.0769', '116.67%', '−100%']
      ] } },
      { h3: 'Two names to keep apart' },
      { p: 'The exam may describe the hedge portfolio of the last section or this replicating portfolio, so watch the wording. "A riskless portfolio" has the option inside it, with the opposite sign to the shares for a call. "A portfolio that replicates the option" has shares and borrowing, and no option inside.' },
      { trap: 'A call is replicated by borrowing, not lending. If a statement says that a call equals shares plus a risk-free investment, it has the sign of the loan the wrong way round.' },
      { key: 'A long call can be copied with h shares and a loan of `(h × S_1^d − c_1^d) ÷ (1 + r)^T`; the cost of the copy is the value of the call.' }
    ] },

    { id: 'put-value', h: 'Valuing the put, and checking with parity', q: 'Does the same recipe work for an option that gains when the share falls?',
      link: 'The recipe never used the fact that the option was a call. It used only two payoffs, so we can feed it the payoffs of the put and then test both answers against each other.',
      los: [0], blocks: [
      { h3: 'The sign of the hedge flips' },
      { p: 'The Wendlebury put with an exercise price of $80 pays 0 after a rise and 16 after a fall. A holder of the put is hurt by a rise, while a holder of the share is helped. The two already pull in opposite directions, so to cancel the risk you own both. The formula says the same thing through a minus sign.' },
      { worked: { title: 'Worked example: the hedge ratio for the put', setup: '`p_1^u = 0`, `p_1^d = 16`, end prices 104 and 64.',
        steps: [
          'Spread of option values, up minus down: `0 − 16 = −16`',
          'Spread of share prices: `104 − 64 = 40`',
          'Hedge ratio: `h = −16 ÷ 40 = **−0.40**`'
        ],
        answer: 'For each put sold, sell 0.40 of a share short. Or, seen from the other side, for each put owned, own 0.40 of a share. (Selling short means selling a borrowed share, to be bought back later.)' } },
      { h3: 'The riskless pair and the value' },
      { p: 'It is easier to work with the version where everything is owned: one put and 0.40 shares. No minus signs are needed until the last line.' },
      { worked: { title: 'Worked example: valuing the put', setup: 'Own 1 put and 0.40 shares. `S_0 = 80`, `r = 4%`, one year.',
        steps: [
          'After a rise: `0.40 × 104 + 0 = 41.60`',
          'After a fall: `0.40 × 64 + 16 = 25.60 + 16 = 41.60`',
          'Certain value 41.60, so today’s value is `41.60 ÷ 1.04 = 40`',
          'The pair today is `0.40 × 80 + p_0 = 32 + p_0`',
          'So `p_0 = 40 − 32 = **8.00**`'
        ],
        answer: 'The put is worth $8.00. The general formula gives the same with `h = −0.40`: `−0.40 × 80 − (−0.40 × 64 − 16) ÷ 1.04 = −32 + 40 = 8`.' } },
      { p: 'Read as a recipe, a put is 0.40 shares sold short plus $40 lent at 4%. After a rise, the loan returns 41.60 and buying back the shares costs 41.60, leaving 0. After a fall, buying them back costs 25.60, leaving 16.' },
      { trap: 'Do not drop the minus sign on a put’s hedge ratio. "A hedge ratio of −0.40" for a put you sold means short shares. For a put you own, the riskless pair holds shares.' },
      { h3: 'Checking with put-call parity' },
      { p: '**Put-call parity**, from the previous chapter, says that a share plus a put is worth the same as a call plus enough cash, invested at the risk-free rate, to pay the exercise price. It holds for European options with the same share, exercise price and expiration. If both our option values are right, they must obey it.' },
      { formula: 'S_0 + p_0 = c_0 + X ÷ (1 + r)^T', name: 'Put-call parity', vars: [['S_0', 'share price today'], ['p_0, c_0', 'European put and call today'], ['X ÷ (1 + r)^T', 'present value of the exercise price']] },
      { list: [
        '**Share plus put:** `80 + 8 = 88`',
        '**Call plus discounted exercise price:** `11.0769 + 80 ÷ 1.04 = 11.0769 + 76.9231 = 88.0000`'
      ] },
      { tip: 'If a question gives you the call value and asks for the put, parity is quicker than a new hedge: `p_0 = c_0 + X ÷ (1 + r)^T − S_0`. Here `11.0769 + 76.9231 − 80 = 8.00`.' },
      { key: 'The same steps value a put; its hedge ratio is negative, so a put you own is hedged by owning shares, and parity confirms that the call and put values fit together.' }
    ] },

    { id: 'arbitrage', h: 'When the market price is wrong', q: 'What happens if the option trades at some other price?',
      link: 'Our values of $11.0769 and $8.00 came from a no-free-money argument. To see that the argument has teeth, suppose the market ignores it, and collect the free money.',
      los: [0], blocks: [
      { h3: 'Sell the dear one, buy the cheap one' },
      { p: 'An **arbitrage** is a set of trades that needs no money of your own, has no risk, and still pays. The model gives two things with the same payoff: the option in the market, and the copy you can build. If their prices differ, sell the dearer and buy the cheaper. The payoffs cancel in a year, and the price gap is yours.' },
      { h3: 'The call is too dear' },
      { worked: { title: 'Worked example: the call trades at $12.50', setup: 'The model says $11.0769. The call is overpriced, so sell it and build the cheaper copy. Everything is per call.',
        steps: [
          'Today: sell the call and receive 12.50; buy 0.60 shares for `0.60 × 80 = 48`',
          'Shortfall to borrow at 4%: `48 − 12.50 = 35.50`, so your own money in is zero',
          'In a year the loan costs `35.50 × 1.04 = 36.92`',
          'After a rise: shares 62.40, pay the call buyer 24, repay 36.92: `62.40 − 24 − 36.92 = 1.48`',
          'After a fall: shares 38.40, the call pays nothing, repay 36.92: `38.40 − 36.92 = 1.48`'
        ],
        answer: 'You make $1.48 on either branch with none of your own money. Its value today is `1.48 ÷ 1.04 = 1.4231`, which is exactly the mispricing, `12.50 − 11.0769 = 1.4231`. Seen as a return, the hedged pair costs $35.50 and surely pays $38.40: `38.40 ÷ 35.50 − 1 = 8.17%` for no risk, against a fair 4%.' } },
      { h3: 'The call is too cheap' },
      { worked: { title: 'Worked example: the call trades at $10.00', setup: 'Now buy the call and sell the copy. Every arrow turns round.',
        steps: [
          'Today: buy the call for 10; sell 0.60 shares short and receive 48',
          'Lend what is left at 4%: `48 − 10 = 38`, which grows to `38 × 1.04 = 39.52`',
          'After a rise: collect 39.52, receive 24 from the call, buy back the shares for 62.40: `39.52 + 24 − 62.40 = 1.12`',
          'After a fall: collect 39.52, the call pays nothing, buy back the shares for 38.40: `39.52 − 38.40 = 1.12`'
        ],
        answer: 'A sure $1.12 in a year, worth `1.12 ÷ 1.04 = 1.0769` today. Again this is the gap, `11.0769 − 10 = 1.0769`.' } },
      { h3: 'Which trades go with which mispricing' },
      { table: { caption: 'Arbitrage trades for a mispriced option', head: ['Mispricing', 'Option', 'Shares', 'Cash'], rows: [
        ['Call too dear', 'Sell call', 'Buy h shares', 'Borrow'],
        ['Call too cheap', 'Buy call', 'Short h shares', 'Lend'],
        ['Put too dear', 'Sell put', 'Short shares', 'Lend'],
        ['Put too cheap', 'Buy put', 'Buy shares', 'Borrow']
      ] } },
      { p: 'Do not memorise the table. Decide on the option first: sell if dear, buy if cheap. Then choose the share trade that cancels its risk. If you sold a call you are hurt by a rise, so buy shares. If you sold a put you are hurt by a fall, so short them. The cash follows.' },
      { h3: 'Why the gap closes' },
      { p: 'Many people would do these trades at once. Selling pushes a dear call down and buying lifts a cheap one, until the market price meets the cost of the copy. Real markets have trading costs and limits on short selling, so tiny gaps can survive. Large ones do not last.' },
      { trap: 'The arbitrage profit does not depend on the share going the right way. If your answer makes money on one branch and loses on the other, you have a bet, not an arbitrage. Check the number of shares.' },
      { key: 'If the option costs more than its copy, sell it and buy h shares with borrowed money; if it costs less, do the reverse. The locked-in gain equals the mispricing.' }
    ] },

    { id: 'real-odds', h: 'Why the real chance of a rise does not matter', q: 'Surely a call is worth more if the share is likely to go up?',
      link: 'We have valued two options and locked in profits without once asking how likely a rise is. That feels like a mistake, so before going on we should see why it is not.',
      los: [1], blocks: [
      { h3: 'Two investors who disagree' },
      { p: 'Asha is optimistic. She thinks Wendlebury has a 70% chance of rising. Ben is gloomy and says 40%. Their forecasts of the share price in a year are very different.' },
      { list: [
        '**Asha expects** `0.70 × 104 + 0.30 × 64 = 72.80 + 19.20 = 92`',
        '**Ben expects** `0.40 × 104 + 0.60 × 64 = 41.60 + 38.40 = 80`'
      ] },
      { p: 'Now ask each of them what the copy of the call costs. Both must buy 0.60 shares at $80 and borrow $36.9231. Both pay $11.0769, and both get 24 or 0. Their opinions decide whether they want to own the call. They do not change what it costs to make one. So neither would pay more than $11.0769, and neither would sell for less.' },
      { eg: 'Two people argue over whether house prices will rise. A builder can still tell both of them what the same garden shed costs today: the timber plus the labour. The forecast does not enter the bill.' },
      { h3: 'Where did the odds go?' },
      { p: 'They are not ignored by the world, only by our calculation. If good news made a rise more likely, buyers would bid up the share today. The share price would leave $80, and the call would move with it. So the odds, and how much investors dislike risk, are already inside `S_0`. We take `S_0` as given, and counting the odds again would be double counting.' },
      { trap: 'Read the wording closely. "The probability of an up move increases, all else equal, including today’s share price": the option value does not change. "Good news raises the share price": the call rises, because an input changed.' },
      { h3: 'What goes wrong if you use real odds' },
      { worked: { title: 'Worked example: pricing the call with Asha’s odds', setup: 'Asha weights the payoffs by 70% and 30% and discounts at the risk-free rate.',
        steps: [
          'Expected payoff: `0.70 × 24 + 0.30 × 0 = 16.80`',
          'Discounted at 4%: `16.80 ÷ 1.04 = 16.1538`',
          'That is far above the cost of the copy, 11.0769'
        ],
        answer: 'If anyone paid $16.1538, you could sell them the call, build it for $11.0769 and keep the difference. The figure is wrong because it mixes real odds with a rate meant for riskless cash.' } },
      { p: 'Could Asha fix this by using a higher discount rate? Yes, but which one? The rate that works is `16.80 ÷ 11.0769 − 1 = 51.67%`, and she can find it only after she knows the price. The hedge avoids this circle altogether.' },
      { key: 'Anyone can build the option at the same cost whatever they believe, so real-world probabilities and risk preferences are not inputs; they are already inside today’s share price.' }
    ] },

    { id: 'risk-neutral-odds', h: 'Deriving the risk-neutral probability', q: 'Is there a shortcut that skips building the hedge each time?',
      link: 'Real odds give the wrong price. But the hedge formula can be rearranged until it looks exactly like an average weighted by odds, and those hidden odds are a very quick way to price.',
      los: [1], blocks: [
      { h3: 'What we are looking for' },
      { p: 'It would be handy to price an option by averaging its two payoffs and discounting at the risk-free rate. Real odds spoil this, so which weights would work? We do not guess. We take the hedge result, which we know is right, and tidy it up.' },
      { h3: 'The algebra, line by line' },
      { p: 'Take one period of one year, so that cash grows by `1 + r`. Start from the hedge: today’s pair, grown at the risk-free rate, equals its certain value.' },
      { list: [
        '**Start:** `(h × S_0 − c_0) × (1 + r) = h × S_1^d − c_1^d`',
        '**Get the option alone:** `c_0 × (1 + r) = h × S_0 × (1 + r) − h × S_1^d + c_1^d`',
        '**Write** `S_1^d` as `R^d × S_0` **and take out** `h × S_0`**:** `c_0 × (1 + r) = h × S_0 × (1 + r − R^d) + c_1^d`',
        '**Write the hedge ratio with factors.** The spread of share prices is `S_0 × (R^u − R^d)`, so `h × S_0 = (c_1^u − c_1^d) ÷ (R^u − R^d)`',
        '**Put it in:** `c_0 × (1 + r) = (c_1^u − c_1^d) × ((1 + r − R^d) ÷ (R^u − R^d)) + c_1^d`',
        '**Give the fraction a name,** `π`**:** `c_0 × (1 + r) = π × c_1^u − π × c_1^d + c_1^d`',
        '**Collect the down terms:** `c_0 × (1 + r) = π × c_1^u + (1 − π) × c_1^d`'
      ] },
      { p: 'The right-hand side is a weighted average of the two payoffs. The weights are `π` and `1 − π`, which add up to 1, so they behave like probabilities. (The letter π, "pi", is only a name here. It has nothing to do with circles.) Divide by `1 + r` and we have the price.' },
      { formula: 'π = ((1 + r)^T − R^d) ÷ (R^u − R^d)', name: 'Risk-neutral probability of an up move', vars: [['π', 'risk-neutral probability of an up move; `1 − π` is that of a down move'], ['r', 'annual risk-free rate'], ['T', 'length of the period in years'], ['R^u, R^d', 'up and down factors']], where: 'For a one-year period the first term is simply `1 + r`.' },
      { formula: 'c_0 = (π × c_1^u + (1 − π) × c_1^d) ÷ (1 + r)^T', name: 'Risk-neutral pricing', vars: [['c_0', 'option value today'], ['c_1^u, c_1^d', 'option payoffs after an up or a down move']], where: 'Average the payoffs with the risk-neutral weights, then discount at the risk-free rate. For a put, use `p_1^u` and `p_1^d` with the same `π`.' },
      { h3: 'Trying it on both options' },
      { worked: { title: 'Worked example: the call and the put again', setup: '`R^u = 1.30`, `R^d = 0.80`, `r = 4%`, one year. Call payoffs 24 and 0; put payoffs 0 and 16.',
        steps: [
          'Up weight: `π = (1.04 − 0.80) ÷ (1.30 − 0.80) = 0.24 ÷ 0.50 = **0.48**`',
          'Down weight: `1 − π = 0.52`',
          'Call: `(0.48 × 24 + 0.52 × 0) ÷ 1.04 = 11.52 ÷ 1.04 = **11.0769**`',
          'Put: `(0.48 × 0 + 0.52 × 16) ÷ 1.04 = 8.32 ÷ 1.04 = **8.00**`'
        ],
        answer: 'Both values match the hedge method to the last decimal. They must, because this is the same equation in a different order. One value of `π` served both options.' } },
      { h3: 'Two built-in checks' },
      { p: 'A probability must lie between 0 and 1. That needs `R^d < (1 + r)^T < R^u`: the risk-free return has to sit between the two share returns. If the share beat the risk-free rate even on its down branch, everyone would borrow to buy it. If it lost to the risk-free rate even on its up branch, everyone would short it and lend. Neither can last.' },
      { trap: 'The 4% belongs in two places: once in `π`, and once more to discount. A favourite wrong option is the average without the discount, here 11.52. Another swaps the weights and gives `0.52 × 24 ÷ 1.04 = 12.00`.' },
      { tip: 'On a BA II Plus, work out `π` first and store it (STO 1). Then the call is RCL 1, times the up payoff, divided by 1.04. Storing keeps all the decimals and saves retyping.' },
      { key: 'Rearranging the hedge gives weights `π = ((1 + r)^T − R^d) ÷ (R^u − R^d)` and `1 − π`; average the payoffs with them and discount at the risk-free rate.' }
    ] },

    { id: 'risk-neutrality', h: 'What risk-neutral pricing means', q: 'If these are not real odds, what are they?',
      link: 'We have a fast formula that contains something shaped like a probability. The formula is easy to use and easy to misread, so we need to be clear about what 0.48 is and what it is not.',
      los: [1], blocks: [
      { h3: 'Three attitudes to risk' },
      { p: 'Offer someone a sure $50 or a coin toss for $100 or nothing. Both are worth $50 on average. A **risk-averse** person takes the sure $50, and would take the toss only if it paid more on average. A **risk-neutral** person looks at the average alone and does not mind which. A **risk seeker** prefers the toss. Most investors are risk averse, which is why risky shares are priced to offer higher expected returns.' },
      { h3: 'A pretend world with simple rules' },
      { p: 'Now imagine a world in which everybody is risk neutral. Nobody asks for extra return for bearing risk, so every asset is expected to earn the risk-free rate, no more. What odds would make Wendlebury, at $80, a 4% investment? Test 0.48.' },
      { worked: { title: 'Worked example: the share in a risk-neutral world', setup: 'Weight the two share prices by 0.48 and 0.52.',
        steps: [
          'Expected price: `0.48 × 104 + 0.52 × 64 = 49.92 + 33.28 = 83.20`',
          'Expected return: `83.20 ÷ 80 − 1 = 4%`',
          'Discount back: `83.20 ÷ 1.04 = 80`, today’s price'
        ],
        answer: 'The risk-neutral probability is the one chance of a rise that makes the share itself earn exactly the risk-free rate. That is another way to define it, and another way to remember the formula.' } },
      { def: ['Risk-neutral probability', 'The probability of an up move that makes the expected return on the underlying equal to the risk-free rate. It is worked out from the risk-free rate and the up and down factors, not from forecasts.'] },
      { def: ['Risk-neutral pricing', 'Valuing a derivative as its expected payoff under risk-neutral probabilities, discounted at the risk-free rate.'] },
      { h3: 'Why a pretend world gives a real price' },
      { p: 'The hedge showed that the option’s value is the same whatever people feel about risk. So we may work it out for any kind of people we like. We pick the kind that makes the sums easiest, risk-neutral people, because for them every discount rate is the risk-free rate. The answer then holds for our own risk-averse world too.' },
      { eg: 'To measure the height of a table, you can do the sum in inches or in centimetres. The table does not change. You choose the unit that makes the sum easy. Risk neutrality is a convenient unit for pricing.' },
      { h3: 'Compared with the real world' },
      { p: 'Suppose Asha’s real 70% is correct. The table compares the two sets of odds. Under risk-neutral odds everything earns 4%. Under real odds the share earns 15% as a reward for risk, the call earns much more because it is leveraged, and the put loses on average, because it acts like insurance: it pays when things go badly.' },
      { table: { caption: 'Expected one-year returns under two sets of odds', head: ['Asset', 'Price today', 'Risk-neutral odds (0.48 up)', 'Real odds (0.70 up)'], rows: [
        ['Share', '$80.00', '4%', '15%'],
        ['Call', '$11.0769', '4%', '51.67%'],
        ['Put', '$8.00', '4%', '−40%'],
        ['Money lent', 'any', '4%', '4%']
      ] } },
      { p: 'The prices are the same in both columns. Only the expected returns differ. For the put, `0.30 × 16 = 4.80` is expected for a price of 8, a return of `4.80 ÷ 8 − 1 = −40%`. People still buy it, just as people buy house insurance.' },
      { trap: 'These statements are false: "risk-neutral pricing assumes that investors are risk neutral", "`π` is the market’s forecast of a rise", and "a risk premium must be added to the discount rate for the option". The method assumes no arbitrage, not a taste for risk.' },
      { key: 'Risk-neutral odds are the ones under which every asset earns the risk-free rate; they are a pricing device from the no-arbitrage hedge, not a forecast and not a claim about how people feel.' }
    ] },

    { id: 'full-example', h: 'A full problem with a six-month option', q: 'What changes when the period is not a whole year, or the exercise price is not today’s price?',
      link: 'You now have two methods and know why they agree. So far the period was exactly one year, which hid one detail, so here is a complete problem with nothing tidied away.',
      los: [0, 1], blocks: [
      { h3: 'The rate must fit the period' },
      { p: 'Risk-free rates are quoted per year. If the period is T years, money grows by `(1 + r)^T`, not `1 + r`. That number replaces 1.04 everywhere: in `π` and in the discounting. The up and down factors need no change, because they already describe the whole period.' },
      { h3: 'The problem' },
      { p: 'Ostley Foods trades at $40. In six months it will be 15% higher or 10% lower. The annual risk-free rate is 6%. Value a six-month European call and put, both with an exercise price of $42.' },
      { worked: { title: 'Worked example: the inputs', setup: '`S_0 = 40`, `X = 42`, `T = 0.5`, `r = 6%`.',
        steps: [
          'Factors: `R^u = 1.15` and `R^d = 0.90`',
          'End prices: `40 × 1.15 = 46` and `40 × 0.90 = 36`',
          'Call payoffs: `max(0, 46 − 42) = 4` and `max(0, 36 − 42) = 0`',
          'Put payoffs: `max(0, 42 − 46) = 0` and `max(0, 42 − 36) = 6`',
          'Growth of cash over six months: `1.06^0.5 = 1.029563`'
        ],
        answer: 'Note that the call starts out with nothing to gain from exercise, as 40 is below 42. It still has value, because it may pay 4.' } },
      { worked: { title: 'Worked example: method one, the hedge', setup: 'Sell one call and hold h shares.',
        steps: [
          'Hedge ratio: `h = (4 − 0) ÷ (46 − 36) = 0.40`',
          'Certain value: up `0.40 × 46 − 4 = 14.40`; down `0.40 × 36 − 0 = 14.40`',
          'Discount: `14.40 ÷ 1.029563 = 13.9865`',
          'Call: `0.40 × 40 − 13.9865 = 16 − 13.9865 = **2.0135**`'
        ],
        answer: 'The call is worth about $2.01.' } },
      { worked: { title: 'Worked example: method two, risk-neutral odds', setup: 'Same inputs.',
        steps: [
          '`π = (1.029563 − 0.90) ÷ (1.15 − 0.90) = 0.129563 ÷ 0.25 = 0.518252`',
          'Call: `0.518252 × 4 ÷ 1.029563 = **2.0135**`',
          'Put: `(1 − 0.518252) × 6 ÷ 1.029563 = 0.481748 × 6 ÷ 1.029563 = **2.8075**`',
          'Parity check: `40 + 2.8075 = 42.8075` and `2.0135 + 42 ÷ 1.029563 = 2.0135 + 40.7940 = 42.8075`'
        ],
        answer: 'Both methods give $2.0135 for the call, and parity confirms the put at $2.8075.' } },
      { trap: 'Using 1.06 instead of 1.029563 is a very common slip in this type of question. It gives `π = 0.64` and a call of `0.64 × 4 ÷ 1.06 = 2.4151`. Underline the length of the period before you start.' },
      { h3: 'Which method to choose' },
      { p: 'If the question asks only for a value, use risk-neutral odds: it is shorter. If it asks for the hedge ratio, the number of shares, the riskless portfolio or an arbitrage, use the hedge. If it gives you a hedge ratio and no risk-neutral probability, it is steering you to the hedge.' },
      { tip: 'Calculator keystrokes for the growth factor: type 1.06, press the `y^x` key, type 0.5, press equals. Store the result, since you need it twice.' },
      { key: 'Match the risk-free growth to the period with `(1 + r)^T`, then use the hedge for hedge questions and risk-neutral odds for value questions; the two must agree.' }
    ] },

    { id: 'any-derivative', h: 'The same recipe for any derivative', q: 'Does this work only for calls and puts?',
      link: 'Nothing in the last problem depended on the contract being an option. The recipe needs only two payoffs, so we can feed it any contract written on the share.',
      los: [0, 1], blocks: [
      { h3: 'Two payoffs are all you need' },
      { p: 'Both methods take two numbers from the contract: what it pays after a rise and what it pays after a fall. Any derivative on the same underlying supplies those two numbers. So `π`, once found, prices every one of them. Go back to Wendlebury, with `π = 0.48` and `r = 4%`.' },
      { h3: 'A contract that pays a fixed sum' },
      { worked: { title: 'Worked example: $10 if the share rises, nothing if it falls', setup: 'Payoffs 10 and 0, same tree.',
        steps: [
          'Risk-neutral odds: `(0.48 × 10 + 0.52 × 0) ÷ 1.04 = **4.6154**`',
          'Hedge ratio: `h = (10 − 0) ÷ 40 = 0.25`',
          'Hedge: `0.25 × 80 − 0.25 × 64 ÷ 1.04 = 20 − 15.3846 = 4.6154`'
        ],
        answer: 'The contract is worth $4.6154, by either road.' } },
      { h3: 'A forward contract' },
      { p: 'The no-arbitrage forward price of an asset with no income is `S_0 × (1 + r)^T`, here `80 × 1.04 = 83.20`. The tree should agree that a forward at that price is worth nothing at the start.' },
      { worked: { title: 'Worked example: a one-year forward on the tree', setup: 'A long forward at 83.20 pays the end price minus 83.20.',
        steps: [
          'Up payoff: `104 − 83.20 = 20.80`; down payoff: `64 − 83.20 = −19.20`',
          'Risk-neutral average: `0.48 × 20.80 + 0.52 × (−19.20) = 9.984 − 9.984 = 0`',
          'Hedge ratio: `(20.80 + 19.20) ÷ 40 = 1`'
        ],
        answer: 'The value is zero, as it should be. The hedge ratio is 1: a forward moves one for one with the share, whichever branch occurs.' } },
      { h3: 'What sets an option apart' },
      { p: 'The forward’s hedge ratio is 1 on any tree, so its copy never needs adjusting: one share and a loan. An option’s hedge ratio depends on the tree and on the exercise price. In replication terms, that is the difference between a **forward commitment** and a **contingent claim**.' },
      { trap: 'Do not apply `max(0, ...)` to a forward. It has no right to walk away, so a losing branch counts in full, as −19.20 here.' },
      { key: 'Any contract with a known payoff on each branch is priced by the same `π` or the same hedge; the forward comes out at zero value with a hedge ratio of 1.' }
    ] },

    { id: 'changing-inputs', h: 'What moves the value: volatility, exercise price and the rate', q: 'If one input changes, which way does the option’s value go?',
      link: 'The recipe turns inputs into a value, so we can turn each dial in turn and watch the result. An earlier chapter listed the directions; here you can see them happen in numbers.',
      los: [0], blocks: [
      { h3: 'More volatility' },
      { p: 'In this model, more volatility means end prices that are further apart. Keep the share at $80, the exercise price at $80 and the rate at 4%, and stretch the two factors. The table prices both options on three trees.' },
      { table: { caption: 'Wider trees make both options dearer', head: ['Tree', 'End prices', '`π`', 'Payoffs: call up, put down', 'Call', 'Put'], rows: [
        ['Narrow: 1.15 and 0.90', '92 and 72', '0.5600', '12 and 8', '6.4615', '3.3846'],
        ['Our tree: 1.30 and 0.80', '104 and 64', '0.4800', '24 and 16', '11.0769', '8.0000'],
        ['Wide: 1.40 and 0.70', '112 and 56', '0.4857', '32 and 24', '14.9451', '11.8681']
      ] } },
      { worked: { title: 'Worked example: the wide tree', setup: '`R^u = 1.40`, `R^d = 0.70`, `X = 80`, `r = 4%`.',
        steps: [
          '`π = (1.04 − 0.70) ÷ (1.40 − 0.70) = 0.34 ÷ 0.70 = 0.485714`',
          'Call: `0.485714 × 32 ÷ 1.04 = **14.9451**`',
          'Put: `0.514286 × 24 ÷ 1.04 = **11.8681**`'
        ],
        answer: 'Both rise. The good branch got better for each holder, while the bad branch stayed at zero. An option holder shares in the wins and sits out the losses, so wider swings help.' } },
      { p: 'Notice the gap between call and put: `14.9451 − 11.8681 = 3.0770`, and on our own tree `11.0769 − 8.0000 = 3.0769`. The tiny difference is rounding. Parity says the gap is `S_0 − X ÷ (1 + r)^T`, which has no volatility in it. So volatility must lift the call and the put by the same amount.' },
      { h3: 'A surprise worth knowing' },
      { p: 'Raise only the up price, from 104 to 112, and leave the down price at 64. The put’s payoffs do not change: 0 and 16. Does its value stay at 8? No. Now `π = (1.04 − 0.80) ÷ (1.40 − 0.80) = 0.40`, so the put is worth `0.60 × 16 ÷ 1.04 = 9.2308`. The share price is still $80 despite a better up branch, so the risk-neutral weight on the down branch must be larger.' },
      { trap: 'Do not reason that "a higher up price is good news, so the put must fall". With today’s share price held fixed, a wider tree is more volatility, and more volatility is good for calls and puts alike.' },
      { h3: 'A different exercise price' },
      { p: 'Now keep our own tree and move X. The share’s tree does not care about X, so `π` stays at 0.48. Only the payoffs change.' },
      { table: { caption: 'Call and put values at four exercise prices, Wendlebury tree', head: ['X', 'Call payoff up', 'Call value', 'Call h', 'Put payoff down', 'Put value', 'Put h'], rows: [
        ['72', '32', '14.7692', '0.80', '8', '4.00', '−0.20'],
        ['80', '24', '11.0769', '0.60', '16', '8.00', '−0.40'],
        ['88', '16', '7.3846', '0.40', '24', '12.00', '−0.60'],
        ['96', '8', '3.6923', '0.20', '32', '16.00', '−0.80']
      ] } },
      { fig: { type: 'line', title: 'A higher exercise price lowers the call and lifts the put', x: 'Exercise price ($)', y: 'Option value today ($)', series: [
        { name: 'Call', pts: [[64, 18.4615], [72, 14.7692], [80, 11.0769], [88, 7.3846], [96, 3.6923], [104, 0]] },
        { name: 'Put', pts: [[64, 0], [72, 4], [80, 8], [88, 12], [96, 16], [104, 20]] }
      ], note: 'The lines run from the down price, $64, to the up price, $104.' } },
      { p: 'A higher X means paying more to buy, so the call falls. It means receiving more when you sell, so the put rises. The hedge ratios move too. A call that pays more acts more like the share. At `X = 64` or below, the call always pays, its hedge ratio is 1, and it is just a share bought with a fixed loan.' },
      { h3: 'A higher risk-free rate' },
      { p: 'Raise r from 4% to 6% on our tree. Then `π = (1.06 − 0.80) ÷ 0.50 = 0.52`. The call becomes `0.52 × 24 ÷ 1.06 = 11.7736`, up from 11.0769. The put becomes `0.48 × 16 ÷ 1.06 = 7.2453`, down from 8.00. A call holder pays X later, and a higher rate makes paying later cheaper. A put holder receives X later, and waiting now costs more.' },
      { key: 'A wider tree lifts both options by the same amount, a higher exercise price lowers the call and lifts the put, a higher rate does the opposite, and the real odds do nothing.' }
    ] },

    { id: 'more-periods', h: 'From one period to many', q: 'Real shares take more than two prices, so how can this model be useful?',
      link: 'Every result so far rests on a share that can land on just two prices. That is plainly not how shares behave, so the last step is to see how the small model grows into a realistic one.',
      los: [0, 1], blocks: [
      { h3: 'Join small trees together' },
      { p: 'Two prices a year from now is crude. Two prices an hour from now is much less so. The trick is to cut the option’s life into many short periods and let the share go up or down in each. After two periods there are three possible end prices. After fifty there are fifty-one. The end prices soon cover the ground well.' },
      { eg: 'A photo on a screen is made of single-coloured squares. One square shows nothing. A million tiny squares show a face. The squares did not get cleverer. There are just more of them, and each is smaller.' },
      { fig: { type: 'tree', title: 'Wendlebury with two periods, using 1.30 and 0.80 each time', times: ['Today', 'Period 1', 'Period 2'], levels: [['$80'], ['$64', '$104'], ['$51.20', '$83.20', '$135.20']], note: 'Up then down and down then up both end at $83.20, so the branches meet again.' } },
      { h3: 'Work backwards, one step at a time' },
      { p: 'A bigger tree is a set of one-period trees joined end to end. Start at the last date, where the payoffs are known. Take each pair of neighbouring end values and use the one-period method to find the value one step earlier. Then move back another step, and carry on until you reach today. Level I asks you to understand this idea; Level II asks you to carry it out.' },
      { h3: 'The hedge has to be adjusted' },
      { p: 'Something new appears. Take a call with `X = 80` that expires after period 2. If the share has gone up to 104, the call will pay `135.20 − 80 = 55.20` or `83.20 − 80 = 3.20`, so its hedge ratio is `52 ÷ 52 = 1`. If the share has gone down to 64, the call will pay 3.20 or 0, and the hedge ratio is only `3.20 ÷ 32 = 0.10`.' },
      { p: 'So the right number of shares changes as the share price moves. To stay riskless you must buy or sell shares at every step, paid for out of the loan. This is called **dynamic hedging**. The one-period model is a snapshot of one step of it.' },
      { h3: 'Where the road leads' },
      { list: [
        '**Many tiny periods.** As the steps shrink towards zero length, the tree’s option values settle down to those of the well-known Black-Scholes-Merton model, which you meet at Level II.',
        '**Early exercise.** An American option can be used before expiration. On a tree you can check at every date whether exercising beats waiting.',
      ] },
      { h3: 'What the model still assumes' },
      { list: [
        '**Two known end prices** for each step, which someone has to choose sensibly. In effect they are an estimate of volatility.',
        '**No income** from the share during the period. A dividend would have to be added to the holder’s branches.',
        '**No friction:** no trading costs, free short selling, and one risk-free rate for both borrowing and lending.',
        '**No arbitrage.** This is the assumption that does all the work.'
      ] },
      { p: 'The first point deserves a last word. The model removes the need to forecast direction, but not the need to judge how far the share might move. Two careful analysts with the same tree must agree on the price. If they disagree on the price, they are really disagreeing about volatility.' },
      { trap: 'A longer tree does not bring real-world probabilities back in. Each small step uses risk-neutral odds, whatever the number of steps.' },
      { key: 'Larger trees are one-period trees solved from the end back to today, with the hedge reset at each step; no arbitrage and an estimate of volatility are needed, a forecast of direction is not.' }
    ] }
  ],
  recap: [
    'The one-period binomial model gives the underlying two possible end prices, `R^u × S_0` and `R^d × S_0`, and the gap between them represents volatility.',
    'The hedge ratio is the spread of option values divided by the spread of share prices, between 0 and 1 for a call and between −1 and 0 for a put.',
    'Holding h shares for each call sold gives the same value on both branches, so that value is discounted at the risk-free rate.',
    'A call can be copied with part of a share and borrowed money; a put can be copied with shares sold short and money lent.',
    'If the market price differs from the model value, sell the dear side, buy the cheap side, and lock in the difference with no money and no risk.',
    'The real-world probability of a rise and investors’ attitudes to risk are not inputs, because they are already in today’s share price.',
    'The risk-neutral probability is `((1 + r)^T − R^d) ÷ (R^u − R^d)`, the odds at which the underlying earns the risk-free rate; discounting the payoffs averaged with them gives the same value as the hedge.',
    'Risk-neutral pricing does not claim that investors are risk neutral; it rests on the absence of arbitrage.',
    'More volatility raises calls and puts alike, a higher exercise price lowers calls and raises puts, and a higher rate raises calls and lowers puts.',
    'Many short periods joined together, solved backwards with the hedge reset at each step, give a realistic model.'
  ],
  formulas: [
    ['Up and down factors', 'R^u = S_1^u ÷ S_0; R^d = S_1^d ÷ S_0'],
    ['Option value at expiration', 'c_1 = max(0, S_1 − X); p_1 = max(0, X − S_1)'],
    ['Hedge ratio', 'h = (c_1^u − c_1^d) ÷ (S_1^u − S_1^d)'],
    ['Value of the riskless portfolio', 'V_1 = h × S_1^u − c_1^u = h × S_1^d − c_1^d; V_0 = V_1 ÷ (1 + r)^T'],
    ['Option value from the hedge', 'c_0 = h × S_0 − V_1 ÷ (1 + r)^T'],
    ['Risk-neutral probability of an up move', 'π = ((1 + r)^T − R^d) ÷ (R^u − R^d)'],
    ['Risk-neutral pricing', 'c_0 = (π × c_1^u + (1 − π) × c_1^d) ÷ (1 + r)^T'],
    ['No-arbitrage condition for the tree', 'R^d < (1 + r)^T < R^u'],
    ['Put-call parity check', 'S_0 + p_0 = c_0 + X ÷ (1 + r)^T']
  ],
  glossary: [
    ['One-period binomial model', 'A model with a single time step in which the underlying ends at one of two prices.'],
    ['Up factor, down factor', 'The end price divided by today’s price on each branch; 1 plus the return.'],
    ['Hedge ratio', 'The number of units of the underlying held for each option sold so that the pair has the same value on both branches; also called delta.'],
    ['Riskless (hedge) portfolio', 'The underlying and the option combined so that the end value is certain.'],
    ['Replicating portfolio', 'The underlying plus borrowing or lending, arranged to pay exactly what the option pays.'],
    ['Arbitrage', 'Trades that need no money of your own, carry no risk and still make a profit.'],
    ['Risk-neutral probability', 'The probability of an up move at which the underlying is expected to earn the risk-free rate.'],
    ['Risk-neutral pricing', 'Discounting the risk-neutral expected payoff at the risk-free rate.'],
    ['Risk neutral', 'Caring only about the average outcome and asking for no extra return for risk.'],
    ['Volatility', 'The size of the swings in the price of the underlying; in this model, the distance between the up and down factors.'],
    ['Dynamic hedging', 'Changing the number of units held as time passes and the price moves, so that the position stays hedged.']
  ],
  checks: [
    ['104/80', '1.30'], ['64/80', '0.80'], ['(104-80)/(104-64)', '0.60'], ['0.6*104-24', '38.40'], ['0.6*64', '38.40'],
    ['38.4/1.04', '36.9231'], ['(0.48*24)/1.04', '11.0769'], ['48-38.4', '9.60'], ['24/1.04', '23.0769'],
    ['100*(24/(48-38.4/1.04)-1)', '116.67'], ['0.4*104', '41.60'], ['0.4*64+16', '41.60'], ['41.6/1.04-32', '8.00'], ['80/1.04', '76.9231'],
    ['48-38.4/1.04+80/1.04', '88.0000'], ['48-12.5', '35.50'], ['35.5*1.04', '36.92'], ['62.4-24-35.5*1.04', '1.48'], ['12.5-(48-38.4/1.04)', '1.4231'], ['1.48/1.04', '1.4231'],
    ['100*(38.4/35.5-1)', '8.17'], ['38*1.04', '39.52'], ['39.52+24-62.4', '1.12'], ['1.12/1.04', '1.0769'], ['(48-38.4/1.04)-10', '1.0769'],
    ['0.7*104+0.3*64', '92'], ['0.4*104+0.6*64', '80'], ['0.7*24', '16.80'], ['16.8/1.04', '16.1538'], ['100*(16.8/(0.48*24/1.04)-1)', '51.67'],
    ['(1.04-0.8)/(1.3-0.8)', '0.48'], ['0.48*24', '11.52'], ['0.52*16', '8.32'], ['0.52*24/1.04', '12.00'], ['0.48*104+0.52*64', '83.20'], ['100*(92/80-1)', '15'], ['100*(0.3*16/8-1)', '−40'],
    ['Math.sqrt(1.06)', '1.029563'], ['14.4/Math.sqrt(1.06)', '13.9865'], ['16-14.4/Math.sqrt(1.06)', '2.0135'], ['(Math.sqrt(1.06)-0.9)/0.25', '0.518252'], ['1-(Math.sqrt(1.06)-0.9)/0.25', '0.481748'],
    ['16-14.4/Math.sqrt(1.06)+42/Math.sqrt(1.06)-40', '2.8075'], ['42/Math.sqrt(1.06)', '40.7940'], ['(1.06-0.9)/0.25', '0.64'], ['0.64*4/1.06', '2.4151'],
    ['0.48*10/1.04', '4.6154'], ['0.25*64/1.04', '15.3846'], ['80*1.04', '83.20'], ['104-83.2', '20.80'], ['64-83.2', '−19.20'], ['0.48*20.8', '9.984'], ['0.52*19.2', '9.984'],
    ['(1.04-0.9)/0.25', '0.5600'], ['0.56*12/1.04', '6.4615'], ['0.44*8/1.04', '3.3846'], ['0.34/0.7', '0.485714'], ['0.34/0.7', '0.4857'], ['1-0.34/0.7', '0.514286'],
    ['32/56*80-32/56*56/1.04', '14.9451'], ['14.9451-11.8681', '3.0770'], ['24/56*112/1.04-24/56*80', '11.8681'], ['80-80/1.04', '3.0769'], ['(1.04-0.8)/0.6', '0.40'], ['0.6*16/1.04', '9.2308'],
    ['0.8*80-0.8*64/1.04', '14.7692'], ['0.4*80-0.4*64/1.04', '7.3846'], ['0.2*80-0.2*64/1.04', '3.6923'], ['0.52*8/1.04', '4.00'], ['0.52*24/1.04', '12.00'], ['0.52*32/1.04', '16.00'],
    ['(1.06-0.8)/0.5', '0.52'], ['48-38.4/1.06', '11.7736'], ['48-38.4/1.06+80/1.06-80', '7.2453'],
    ['80*1.3*1.3', '135.20'], ['80*1.3*0.8', '83.20'], ['80*0.8*0.8', '51.20'], ['80*1.69-80', '55.20'], ['3.2/(83.2-51.2)', '0.10']
  ]
});
