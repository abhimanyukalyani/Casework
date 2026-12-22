/* Level I Derivatives: reading pages (readings not already taught by a hands-on topic). Written for this site. */
(function () {
  'use strict';
  const Rd = window.Reading;

  Rd({
    id: 'r1-deriv-01',
    walk: { intro: 'A wheat farmer and a flour mill agree today on a price for wheat to be delivered in three months.',
      steps: ['Underlying: the wheat. Its price drives the contract’s value.', 'Contract: a forward, made privately between the two (over the counter).', 'If they used an exchange-traded futures contract instead, terms would be standard and a clearing house would stand between them.', 'Either way, the contract lets both lock in a price; it doesn’t create or destroy wheat.'] },
    struggle: 'Seeing derivatives as simple contracts, and telling exchange-traded from over-the-counter markets.',
    flow: 'A derivative is a contract whose value comes from something else, the underlying. Contracts are either standardised and traded on exchanges, or customised and agreed privately. Clearing houses and collateral reduce the risk that the other side fails to pay.',
    ideas: [
      { h: 'A derivative takes its value from an underlying',
        p: 'The underlying can be a share, a bond, an interest rate, a currency, a commodity, a credit event or even the weather. The derivative’s payoff is set by what happens to the underlying.',
        eg: 'A concert ticket resale contract is worth more if the band gets more popular: its value comes from demand for the concert.',
        trap: 'Derivatives transfer risk between parties; they don’t create the underlying asset.' },
      { h: 'Exchange-traded vs over the counter',
        p: 'Exchange-traded derivatives have standard terms, trade on an exchange, are cleared centrally and are transparent and liquid. Over-the-counter (OTC) derivatives are customised, agreed privately with a dealer, and less transparent.',
        eg: 'Buying a standard-size bag of rice in a supermarket vs ordering a custom blend from a mill.',
        trap: 'OTC contracts fit needs exactly but carry more counterparty and liquidity risk.' },
      { h: 'Central clearing reduces counterparty risk',
        p: 'A central counterparty (CCP) becomes the buyer to every seller and the seller to every buyer. Members post margin (collateral), and positions are marked to market daily. Many standard OTC contracts must now be centrally cleared too.',
        eg: 'An escrow service that holds money for both sides of a property deal reduces the risk of either side not paying.',
        trap: 'Clearing lowers counterparty risk; it doesn’t remove market risk.' },
      { h: 'Why derivative markets matter',
        p: 'They let users hedge risks, take views cheaply, discover prices and lower transaction costs. The same features (low upfront cost, leverage) can magnify losses.',
        eg: 'An airline locking in fuel prices avoids a ruinous rise; a speculator using the same contract can lose many times their margin.',
        trap: 'Leverage cuts both ways: small price moves create large gains or losses relative to the money put up.' }
    ],
    case: {
      title: 'An exporter weighs its choices',
      intro: '<p>An Indian software exporter will receive $5 million in 6 months and fears the rupee will strengthen. Its bank offers a custom forward contract for exactly $5 million on that date. The exchange offers standard currency futures in $1,000 lots for set monthly dates.</p>',
      qa: [
        { q: 'What is the underlying here?', a: '<p>The <strong>USD/INR exchange rate</strong>.</p>' },
        { q: 'Which contract fits the amount and date exactly?', a: '<p>The bank’s <strong>OTC forward</strong>: it can match $5 million and the exact date.</p>' },
        { q: 'What does the exporter give up by choosing the forward?', a: '<p>It takes on the <strong>bank’s counterparty risk</strong>, and the contract is hard to exit early. Futures are cleared centrally and easy to close.</p>' },
        { q: 'What would futures require that the forward might not?', a: '<p><strong>Daily margin</strong>: losses and gains are settled each day through the exchange.</p>' }
      ]
    },
    questions: [
      { stem: 'Compared with over-the-counter derivatives, exchange-traded derivatives are most likely:',
        options: [
          { text: 'standardised and centrally cleared', correct: true },
          { text: 'customised to each user’s needs', tag: 'sign', why: 'Customisation is a feature of OTC contracts.' },
          { text: 'less transparent', tag: 'sign', why: 'Exchange trading is more transparent.' }
        ],
        explain: 'Exchanges list standard contracts and clear them through a central counterparty.' },
      { stem: 'A central counterparty mainly reduces:',
        options: [
          { text: 'counterparty credit risk', correct: true },
          { text: 'market price risk', tag: 'formula', why: 'Prices still move; clearing protects against the other side failing to pay.' },
          { text: 'the need for collateral', tag: 'sign', why: 'Clearing requires members to post margin.' }
        ],
        explain: 'It stands between buyer and seller and holds margin from both.' },
      { stem: 'The value of a derivative depends on:',
        options: [
          { text: 'the price or level of an underlying', correct: true },
          { text: 'only the creditworthiness of the parties', tag: 'formula', why: 'Credit matters for OTC contracts, but value comes from the underlying.' },
          { text: 'the size of the exchange it trades on', tag: 'misread', why: 'Where it trades doesn’t set its value.' }
        ],
        explain: 'That is what makes it a derivative.' },
      { stem: 'A key risk of derivatives created by their low upfront cost is:',
        options: [
          { text: 'leverage that magnifies losses', correct: true },
          { text: 'low liquidity on all exchanges', tag: 'misread', why: 'Many exchange-traded derivatives are very liquid.' },
          { text: 'guaranteed losses for hedgers', tag: 'formula', why: 'Hedgers give up some gains but are not guaranteed to lose.' }
        ],
        explain: 'A small outlay controls a large exposure, so moves are amplified.' }
    ],
    cards: [
      ['Derivative', 'A contract whose value comes from an underlying asset, rate or event.'],
      ['Exchange-traded vs OTC', 'Standard, cleared, transparent vs customised, private, more counterparty risk.'],
      ['Central counterparty (CCP)', 'Buyer to every seller and seller to every buyer; holds margin and marks positions to market.'],
      ['Uses of derivatives', 'Hedging, taking views cheaply, price discovery, lower transaction costs.'],
      ['Why derivatives are risky', 'Leverage: small price moves create large gains or losses relative to the money put up.']
    ]
  });

  Rd({
    id: 'r1-deriv-02',
    walk: { intro: 'Two ways for a jeweller to protect against gold rising before a festival order.',
      steps: ['Forward commitment: agree to buy gold in 2 months at ₹72,000. Both sides must go through with it; no upfront cost.', 'If gold rises to ₹78,000, the jeweller saves ₹6,000; if it falls to ₹68,000, she pays ₹4,000 above market.', 'Contingent claim: buy a call option at ₹72,000 for a ₹1,500 premium. She may buy at ₹72,000, but doesn’t have to.', 'If gold rises, she exercises; if it falls, she lets the option lapse and buys cheaply, losing only the premium.'] },
    struggle: 'Two families of derivatives with very different payoffs: one obliges both sides, the other gives one side a choice.',
    flow: 'Forward commitments (forwards, futures, swaps) oblige both sides to trade at set terms, so their payoff is symmetrical. Contingent claims (options, credit derivatives) give one side a right that it uses only if it pays, so the payoff is lopsided and the buyer pays a premium.',
    ideas: [
      { h: 'Forwards and futures: an obligation to trade later',
        p: 'A forward is a private agreement to buy or sell at a set price on a future date. A futures contract does the same on an exchange, with standard terms and daily settlement through margin. No money changes hands at the start (apart from margin).',
        eg: 'Booking a hotel room now at a fixed price for a stay in December: you are committed whatever prices do.',
        trap: 'The long side gains when the price rises above the agreed price; the short side gains when it falls.' },
      { h: 'Swaps: a series of exchanges',
        p: 'A swap is an agreement to exchange cash flows on several dates, such as fixed interest for floating interest. It works like a bundle of forwards.',
        eg: 'Two neighbours agree: one pays a fixed ₹5,000 a month for shared electricity, the other pays whatever the actual bill is.',
        trap: 'In an interest rate swap, only the net interest is exchanged; the notional principal usually isn’t.' },
      { h: 'Options: a right, not an obligation',
        p: 'A call gives the right to buy at the exercise (strike) price; a put gives the right to sell. The buyer pays a premium; the seller (writer) receives it and must perform if the buyer exercises. American options can be exercised any time before expiry; European only at expiry.',
        eg: 'A refundable deposit on a flat is like an option: you may buy at the agreed price, or walk away and lose only the deposit.',
        trap: 'The buyer’s loss is limited to the premium; the call writer’s potential loss is unlimited.' },
      { h: 'Credit derivatives',
        p: 'A credit default swap (CDS) pays the buyer if a reference borrower defaults, in exchange for regular premium payments. It works like insurance against default.',
        eg: 'A bank that has lent heavily to one company buys protection so a default won’t sink it.',
        trap: 'The protection buyer is short credit risk: it gains if the borrower’s credit worsens.' }
    ],
    case: {
      title: 'Choosing a hedge for an oil importer',
      intro: '<p>An oil refiner needs 100,000 barrels in three months. Oil is $80. It can (a) enter a futures contract at $81, or (b) buy call options with a strike of $81 for a $3 premium per barrel.</p>',
      qa: [
        { q: 'If oil is $90 in three months, what is the refiner’s effective price under each choice?', a: '<p>(a) Futures: <strong>$81</strong> (gain of $9 on the futures offsets the higher price). (b) Calls: <strong>$84</strong> ($81 strike + $3 premium).</p>' },
        { q: 'If oil is $70, what is the effective price under each?', a: '<p>(a) Futures: still <strong>$81</strong> (it loses $11 on the futures). (b) Calls: lets them lapse and buys at $70, paying <strong>$73</strong> including the premium.</p>' },
        { q: 'Which payoff is symmetrical and which lopsided?', a: '<p>Futures are <strong>symmetrical</strong> (gain and loss both ways). Calls are <strong>lopsided</strong>: they cap the cost but keep the benefit of falling prices, for a premium.</p>' },
        { q: 'Which costs money up front?', a: '<p>The <strong>options</strong> (the $3 premium). Futures need only margin, which is collateral, not a cost.</p>' }
      ]
    },
    questions: [
      { stem: 'Which derivative gives its buyer a right but not an obligation?',
        options: [
          { text: 'An option', correct: true },
          { text: 'A forward', tag: 'formula', why: 'A forward obliges both sides to trade.' },
          { text: 'A swap', tag: 'formula', why: 'A swap obliges both sides to exchange payments.' }
        ],
        explain: 'Only options (and other contingent claims) give one side a choice.' },
      { stem: 'The maximum loss for the buyer of a call option is:',
        options: [
          { text: 'the premium paid', correct: true },
          { text: 'unlimited', tag: 'sign', why: 'Unlimited loss is the risk of the call writer, not the buyer.' },
          { text: 'the strike price', tag: 'formula', why: 'The buyer never pays the strike unless they choose to exercise, which they do only when it pays.' }
        ],
        explain: 'If the option is useless, the buyer just lets it lapse.' },
      { stem: 'A European option can be exercised:',
        options: [
          { text: 'only at expiry', correct: true },
          { text: 'at any time before expiry', tag: 'formula', why: 'That is an American option.' },
          { text: 'only in Europe', tag: 'misread', why: 'The name is about exercise timing, not location.' }
        ],
        explain: 'European options are exercisable only on the expiry date.' },
      { stem: 'The buyer of protection in a credit default swap gains when:',
        options: [
          { text: 'the reference borrower’s credit worsens', correct: true },
          { text: 'the reference borrower’s credit improves', tag: 'sign', why: 'Improving credit makes the protection less valuable.' },
          { text: 'interest rates fall', tag: 'misread', why: 'CDS value depends on credit risk, not general rates.' }
        ],
        explain: 'Protection pays out on default, so it gains value as default becomes likelier.' }
    ],
    cards: [
      ['Forward commitment vs contingent claim', 'Commitment: both sides must perform (forwards, futures, swaps). Contingent: one side has a right (options, CDS).'],
      ['Call vs put', 'Call: right to buy at the strike. Put: right to sell at the strike.'],
      ['American vs European option', 'American: exercise any time before expiry. European: only at expiry.'],
      ['Swap', 'An agreement to exchange cash flows on several dates; like a bundle of forwards.'],
      ['Credit default swap', 'Buyer pays premiums and is paid if the reference borrower defaults.']
    ]
  });

  Rd({
    id: 'r1-deriv-03',
    walk: { intro: 'A company with a floating-rate loan worries rates will rise.',
      steps: ['Its risk: higher interest payments if rates rise.', 'The tool: enter a pay-fixed interest rate swap, turning floating payments into fixed ones.', 'The benefit: predictable costs for budgeting.', 'The cost: if rates fall, it keeps paying the fixed rate and misses the saving.'] },
    struggle: 'Seeing derivatives as tools with costs as well as benefits, used differently by companies and investors.',
    flow: 'Derivatives let users move risks they don’t want to those willing to bear them. Issuers use them to manage interest, currency and commodity risk; investors use them to change exposure cheaply. Each use brings its own risks: leverage, counterparty risk, liquidity and basis risk.',
    ideas: [
      { h: 'Benefits: transferring risk cheaply',
        p: 'Derivatives let users hedge or take on specific risks with low upfront cost and low transaction costs, and help markets discover prices. They make it possible to separate one risk from an asset, such as the currency risk of a foreign bond.',
        eg: 'Buying insurance separates the risk of a house fire from owning the house.',
        trap: 'Lower cost of exposure is also what makes excessive risk-taking easy.' },
      { h: 'How issuers use them',
        p: 'Companies hedge currency risk on foreign sales, interest rate risk on loans, and commodity risk on inputs. Hedge accounting can match the derivative’s gains and losses to the item hedged in the financial statements.',
        eg: 'An airline buys fuel forwards so a spike in oil prices doesn’t wipe out its profits.',
        trap: 'A hedge that doesn’t match the exposure (amount, timing, underlying) leaves basis risk.' },
      { h: 'How investors use them',
        p: 'Investors use derivatives to change a portfolio’s exposure quickly: adjust duration with bond futures, add equity exposure with index futures, protect gains with puts, or earn income by writing options.',
        eg: 'A fund manager expecting a market fall sells index futures instead of selling hundreds of shares.',
        trap: 'Replicating exposure with derivatives can leave the investor with counterparty and liquidity risks a direct holding wouldn’t have.' },
      { h: 'The risks',
        p: 'Leverage (large exposure for small outlay), counterparty risk (the other side fails), liquidity risk (can’t exit, or must post cash for margin), basis risk (the hedge and the exposure move differently), and complexity. Across the system, connected exposures can spread losses.',
        eg: 'A hedge that is right in the end can still force the user to find cash for margin calls along the way.',
        trap: 'A good hedge can create a cash squeeze through margin calls before the hedged item pays off.' }
    ],
    case: {
      title: 'A copper user’s hedge goes wrong',
      intro: '<p>A wire maker uses copper. It sells finished wire on 3-month contracts at fixed prices. To protect itself, it buys copper futures on a foreign exchange. Copper prices fall sharply; its futures lose money every day, and it must post large margin payments, though its cheaper copper purchases will make up the loss over the next months. Local copper prices also fell less than the futures price.</p>',
      qa: [
        { q: 'Was the hedge a good idea?', a: '<p>Yes in principle: it locked in its input cost to match its fixed selling prices.</p>' },
        { q: 'What risk caused the cash squeeze?', a: '<p><strong>Liquidity risk</strong> from daily margin: losses on the futures must be paid now, while the gains on cheaper copper arrive later.</p>' },
        { q: 'What risk does the gap between local and futures prices show?', a: '<p><strong>Basis risk</strong>: the hedge and the actual exposure didn’t move together exactly.</p>' },
        { q: 'How could the company reduce these risks?', a: '<p>Keep a credit line for margin calls, hedge only part of the exposure, or use an OTC forward on local copper prices that settles at the end.</p>' }
      ]
    },
    questions: [
      { stem: 'A company hedges its exposure to jet fuel with crude oil futures. The risk that jet fuel and crude prices move differently is:',
        options: [
          { text: 'basis risk', correct: true },
          { text: 'counterparty risk', tag: 'misread', why: 'That is the risk the other side fails to pay.' },
          { text: 'default risk', tag: 'misread', why: 'Default risk concerns borrowers failing to pay debts.' }
        ],
        explain: 'Basis risk arises when the hedge doesn’t track the exposure exactly.' },
      { stem: 'A fund manager wants to cut equity exposure quickly without selling shares. The most suitable tool is:',
        options: [
          { text: 'selling equity index futures', correct: true },
          { text: 'buying equity index futures', tag: 'sign', why: 'Buying futures adds exposure.' },
          { text: 'buying more shares', tag: 'sign', why: 'That increases exposure.' }
        ],
        explain: 'A short futures position offsets part of the share exposure.' },
      { stem: 'Which is a main benefit of derivatives?',
        options: [
          { text: 'Transferring risk at low transaction cost', correct: true },
          { text: 'Removing all risk from the financial system', tag: 'formula', why: 'Risk is transferred, not removed.' },
          { text: 'Guaranteed profits for users', tag: 'misread', why: 'No derivative guarantees a profit.' }
        ],
        explain: 'They move risk to those willing to bear it, cheaply.' },
      { stem: 'A correctly sized hedge using futures can still cause trouble for a company because of:',
        options: [
          { text: 'margin calls requiring cash before the hedged item pays off', correct: true },
          { text: 'the futures never moving in price', tag: 'misread', why: 'If prices never moved, there would be no margin calls.' },
          { text: 'futures being unlisted', tag: 'misread', why: 'Futures are listed on exchanges.' }
        ],
        explain: 'Daily settlement creates cash flows the underlying exposure doesn’t match in timing.' }
    ],
    cards: [
      ['Main benefits of derivatives', 'Risk transfer, low transaction costs, price discovery, separating risks from assets.'],
      ['Basis risk', 'The hedge and the exposure don’t move together exactly.'],
      ['Liquidity risk with futures', 'Margin calls can demand cash before the hedged item pays off.'],
      ['How issuers use derivatives', 'Hedge currency, interest rate and commodity risks; may use hedge accounting.'],
      ['How investors use derivatives', 'Change exposure quickly: duration, equity beta, downside protection, income from writing options.']
    ]
  });

  Rd({
    id: 'r1-deriv-06',
    walk: { intro: 'You buy one gold futures contract at ₹70,000 per 10 g, for 100 g (10 units). Initial margin ₹50,000, maintenance ₹40,000.',
      steps: ['Day 1 settles at ₹69,500: loss ₹500 × 10 = ₹5,000; margin falls to ₹45,000.', 'Day 2 settles at ₹68,800: loss ₹700 × 10 = ₹7,000; margin falls to ₹38,000.', '₹38,000 is below the ₹40,000 maintenance level, so you get a margin call.', 'You must add ₹12,000 to bring the account back to the ₹50,000 initial margin.'] },
    struggle: 'Daily settlement and margin calls, and why a futures price can differ slightly from a forward price.',
    flow: 'A futures contract is a standardised forward that is settled every day. Each day gains and losses are paid through margin accounts; if a balance falls below maintenance, the trader must top it up to the initial level. Because of this daily cash flow, futures and forward prices can differ when interest rates move with the underlying.',
    ideas: [
      { h: 'Marking to market every day',
        p: 'At the end of each day, the exchange sets a settlement price. Gains are added to and losses taken from each trader’s margin account. The contract is effectively rewritten at the new price every day.',
        eg: 'Like settling a running tab at a café every evening rather than at the end of the month.',
        trap: 'Total gain or loss over the life is the same as a forward’s; only its timing differs.' },
      { h: 'Initial margin, maintenance margin and variation margin',
        p: 'Traders deposit initial margin when opening a position. If losses push the balance below the maintenance margin, they must pay variation margin to bring it back up to the initial level, not just to maintenance.',
        eg: 'A minimum-balance rule at a bank that requires you to top up to the full starting amount, not just above the minimum.',
        trap: 'The variation margin restores the balance to initial margin, not to maintenance margin.' },
      { h: 'Futures vs forward prices',
        p: 'If the underlying’s price tends to rise when interest rates rise, futures longs get cash when it can earn more, so futures prices are slightly higher than forward prices. If the correlation is negative, futures prices are slightly lower. With no correlation, they are the same.',
        eg: 'Being paid your gains early is worth more when interest rates are high at the time.',
        trap: 'With constant or uncorrelated interest rates, futures and forward prices are equal.' },
      { h: 'Pricing follows the same carry logic as forwards',
        p: 'Futures prices follow the cost-of-carry model: spot price grown at the financing rate, minus income from holding the asset, plus costs of storing it. Price limits and daily settlement don’t change that logic.',
        eg: 'A gold futures price is roughly the spot price plus the interest you’d pay to finance buying gold today and holding it.',
        trap: 'At expiry, the futures price converges to the spot price.' }
    ],
    case: {
      title: 'A margin call on index futures',
      intro: '<p style="margin-top:0">A trader buys one index futures contract at <strong>1,000</strong>, with a multiplier of <strong>10</strong>. Initial margin is <strong>1,000</strong>; maintenance margin is <strong>750</strong>. The settlement price is <strong>990</strong> on day 1 and <strong>970</strong> on day 2.</p>',
      steps: [
        { ask: 'Margin balance at the end of day 1?', ans: 900, tol: 0.5, dp: 0, wrong: [{ v: 990, tol: 0.5, msg: 'Multiply the 10-point fall by the multiplier: a loss of 100.' }], hint: '1,000 − (1,000 − 990) × 10.', show: '1,000 − 100' },
        { ask: 'Margin balance at the end of day 2?', ans: 700, tol: 0.5, dp: 0, hint: '900 − (990 − 970) × 10.', show: '900 − 200' },
        { ask: 'Variation margin the trader must deposit?', ans: 300, tol: 0.5, dp: 0, wrong: [{ v: 50, tol: 0.5, msg: 'That only reaches maintenance. Variation margin restores the balance to initial margin, 1,000.' }], hint: 'Top up to the initial margin of 1,000.', show: '1,000 − 700' }
      ],
      done: 'The trader has lost 300 in two days and must pay it in cash now, even though the contract has months to run.'
    },
    questions: [
      { stem: 'A trader’s margin balance falls to 1,400. Initial margin is 2,000 and maintenance margin is 1,500. The trader must deposit:',
        options: [
          { text: '600', correct: true },
          { text: '100', tag: 'formula', why: 'That only reaches maintenance. Top up to the initial margin of 2,000.' },
          { text: '0', tag: 'sign', why: 'The balance is below maintenance, so a margin call is triggered.' }
        ],
        explain: '2,000 − 1,400 = 600.' },
      { stem: 'Futures prices are most likely above forward prices when the underlying’s price is:',
        options: [
          { text: 'positively correlated with interest rates', correct: true },
          { text: 'negatively correlated with interest rates', tag: 'sign', why: 'Then futures prices are slightly lower.' },
          { text: 'uncorrelated with interest rates', tag: 'formula', why: 'Then futures and forward prices are equal.' }
        ],
        explain: 'Longs receive gains when rates are high and can reinvest them at those rates.' },
      { stem: 'Compared with a forward contract, a futures contract:',
        options: [
          { text: 'settles gains and losses every day', correct: true },
          { text: 'settles only at expiry', tag: 'formula', why: 'That describes a forward.' },
          { text: 'is always customised', tag: 'sign', why: 'Futures are standardised.' }
        ],
        explain: 'Daily marking to market is the key difference.' },
      { stem: 'At expiry, a futures price will:',
        options: [
          { text: 'converge to the spot price', correct: true },
          { text: 'equal the original contract price', tag: 'formula', why: 'The contract price is fixed at entry; the futures price moves to spot.' },
          { text: 'equal zero', tag: 'misread', why: 'The futures price doesn’t go to zero; its value to a new buyer does.' }
        ],
        explain: 'At expiry, buying futures and buying spot are the same thing.' }
    ],
    cards: [
      ['Marking to market', 'Daily settlement: gains added to and losses taken from margin accounts.'],
      ['Variation margin', 'Payment needed when the balance falls below maintenance, restoring it to initial margin.'],
      ['Futures vs forward price', 'Futures higher if the underlying is positively correlated with interest rates; equal if uncorrelated.'],
      ['Futures price at expiry', 'Converges to the spot price.'],
      ['Total gain on futures vs forwards', 'Same in total; futures pay it out day by day.']
    ]
  });

  Rd({
    id: 'r1-deriv-07',
    walk: { intro: 'A one-year swap with annual payment. The one-year discount factor is 1 ÷ 1.05 = 0.9524.',
      steps: ['A swap’s fixed rate makes it worth zero at the start.', 'Swap rate = (1 − last discount factor) ÷ (sum of discount factors).', '(1 − 0.9524) ÷ 0.9524 = <b>5%</b>.', 'For one period, the swap rate equals the one-year spot rate, as it should.'] },
    struggle: 'Seeing a swap as a bond swap (fixed bond vs floating bond) or as a series of forwards, and finding the fixed rate that makes it worth zero.',
    flow: 'An interest rate swap exchanges fixed payments for floating ones. At the start its fixed rate is set so the swap is worth nothing to either side. That rate comes from discount factors. As rates move, the swap gains value for one side and loses it for the other.',
    ideas: [
      { h: 'A swap is a set of forward agreements',
        p: 'In a plain interest rate swap, one side pays a fixed rate and the other pays a floating reference rate on the same notional amount, on several dates. Each exchange is like a forward rate agreement; the swap bundles them.',
        eg: 'Agreeing to pay a fixed rent each month while receiving whatever your tenant pays in variable rent.',
        trap: 'The notional principal isn’t exchanged in an interest rate swap; it is only used to compute payments.' },
      { h: 'Pricing: the fixed rate that makes the swap worth zero',
        p: 'Swap fixed rate = (1 − final discount factor) ÷ (sum of all discount factors), for payment dates 1 to N. This is the rate that makes a fixed-rate bond worth par, which matches a floating-rate bond worth par on reset dates.',
        eg: 'With discount factors 0.9709 and 0.9246, the 2-year swap rate is (1 − 0.9246) ÷ (0.9709 + 0.9246) = 3.98%.',
        trap: 'Pricing (finding the fixed rate) happens at the start; valuation (what it is worth) happens later.' },
      { h: 'Value after rates move',
        p: 'After the start, the swap’s value equals the present value of the difference between the original fixed rate and the current swap rate for the remaining term. The fixed payer gains when rates rise, because it pays a fixed rate below the new market rate.',
        eg: 'Locking in a fixed home-loan rate looks clever when rates later rise.',
        trap: 'Pay-fixed gains when rates rise; receive-fixed gains when rates fall.' },
      { h: 'Other swaps',
        p: 'Currency swaps exchange interest and usually principal in two currencies. Equity swaps exchange an equity index return for a fixed or floating rate. All follow the same idea: exchange cash flows whose present values are equal at the start.',
        eg: 'An Indian company with dollar debt can swap its dollar payments into rupee payments.',
        trap: 'Currency swaps usually do exchange principal, unlike interest rate swaps.' }
    ],
    case: {
      title: 'Pricing a two-year swap',
      intro: '<p style="margin-top:0">The 1-year spot rate is <strong>3%</strong> and the 2-year spot rate is <strong>4%</strong> (annual compounding). Find the fixed rate on a 2-year annual-pay interest rate swap. Give discount factors to four decimals and the rate to two.</p>',
      steps: [
        { ask: '1-year discount factor?', ans: 0.9709, tol: 0.0001, dp: 4, hint: '1 ÷ 1.03.', show: '1 ÷ 1.03' },
        { ask: '2-year discount factor?', ans: 0.9246, tol: 0.0001, dp: 4, wrong: [{ v: 0.9615, tol: 0.0001, msg: 'Compound for two years: 1 ÷ 1.04².' }], hint: '1 ÷ 1.04².', show: '1 ÷ 1.0816' },
        { ask: 'Swap fixed rate?', unit: ' %', ans: 3.98, tol: 0.01, dp: 2, wrong: [{ v: 3.5, tol: 0.01, msg: 'That averages the two spot rates. Use (1 − DF₂) ÷ (DF₁ + DF₂).' }], hint: '(1 − 0.9246) ÷ (0.9709 + 0.9246).', show: '0.0754 ÷ 1.8954' }
      ],
      done: 'The swap rate sits just below the 2-year spot rate, because it averages over both years’ discount factors.'
    },
    questions: [
      { stem: 'Discount factors for years 1 and 2 are 0.98 and 0.95. The 2-year annual-pay swap rate is closest to:',
        options: [
          { text: '2.59%', correct: true },
          { text: '5.00%', tag: 'formula', why: 'That uses only the final discount factor. Divide by the sum of both.' },
          { text: '3.50%', tag: 'formula', why: 'Use (1 − 0.95) ÷ (0.98 + 0.95).' }
        ],
        explain: '(1 − 0.95) ÷ 1.93 = 2.59%.' },
      { stem: 'At the start of a plain interest rate swap, its value to each side is:',
        options: [
          { text: 'zero', correct: true },
          { text: 'the notional principal', tag: 'formula', why: 'The notional is only used to compute payments.' },
          { text: 'positive for the fixed payer', tag: 'sign', why: 'The fixed rate is set so neither side has an advantage at the start.' }
        ],
        explain: 'The fixed rate is chosen to make the swap worth nothing at inception.' },
      { stem: 'After a company enters a pay-fixed swap, market interest rates rise. The swap’s value to the company:',
        options: [
          { text: 'rises', correct: true },
          { text: 'falls', tag: 'sign', why: 'The company pays a fixed rate below the new market rate and receives a higher floating rate.' },
          { text: 'is unchanged', tag: 'formula', why: 'Swap values change as rates move.' }
        ],
        explain: 'Paying fixed and receiving floating gains when rates rise.' },
      { stem: 'Which swap usually involves exchanging the principal amounts?',
        options: [
          { text: 'A currency swap', correct: true },
          { text: 'A plain interest rate swap', tag: 'formula', why: 'Interest rate swaps exchange only net interest.' },
          { text: 'An equity swap', tag: 'formula', why: 'Equity swaps exchange returns on a notional amount.' }
        ],
        explain: 'Currency swaps exchange principal at the start and end.' }
    ],
    cards: [
      ['Swap fixed rate', '(1 − final discount factor) ÷ (sum of discount factors).'],
      ['Swap value at inception', 'Zero to both sides.'],
      ['Pay-fixed swap gains when…', 'Interest rates rise.'],
      ['Swap as a portfolio', 'A series of forward agreements, or long one bond and short another.'],
      ['Notional principal', 'Used to compute payments; not exchanged in a plain interest rate swap.']
    ]
  });

  Rd({
    id: 'r1-deriv-08',
    walk: { intro: 'A put with a strike of ₹50 on a share trading at ₹44 costs ₹7.50.',
      steps: ['Intrinsic value: ₹50 − ₹44 = ₹6 (it is in the money).', 'Time value: ₹7.50 − ₹6 = ₹1.50.', 'If volatility rises, both calls and puts gain value, because bigger moves help an option holder.', 'At expiry the time value is gone: the put is worth only its intrinsic value.'] },
    struggle: 'Six things move an option’s price, and calls and puts respond differently to some of them.',
    flow: 'An option’s premium = intrinsic value (what it would pay if exercised now) + time value (the chance it pays more before expiry). Six factors drive it: the underlying price, the strike, time, volatility, interest rates and income on the underlying. No-arbitrage sets bounds the premium must stay within.',
    ideas: [
      { h: 'Moneyness and intrinsic value',
        p: 'A call is in the money when the underlying is above the strike; a put when it is below. Intrinsic value: call = max(0, S − K); put = max(0, K − S). An at-the-money or out-of-the-money option has zero intrinsic value.',
        eg: 'A coupon to buy a phone at ₹50,000 when shops sell it for ₹55,000 is worth ₹5,000 now: in the money.',
        trap: 'Intrinsic value is never negative; it is zero for out-of-the-money options.' },
      { h: 'Time value',
        p: 'Time value = premium − intrinsic value. It reflects the chance of a better outcome before expiry, so it falls as expiry approaches and is zero at expiry.',
        eg: 'A lottery ticket for a draw next month is worth more than one for a draw in an hour.',
        trap: 'An out-of-the-money option’s whole premium is time value.' },
      { h: 'What moves option prices',
        p: 'Higher underlying price: calls up, puts down. Higher strike: calls down, puts up. Higher volatility: both up. Longer time to expiry: both up (usually). Higher interest rates: calls up, puts down. More income (dividends) on the underlying: calls down, puts up.',
        eg: 'A storm insurance policy (like a put) is worth more in a stormy season: volatility raises option values.',
        trap: 'Volatility raises both calls and puts; interest rates and dividends push them in opposite directions.' },
      { h: 'Bounds from no-arbitrage',
        p: 'A European call is worth at least max(0, S − K ÷ (1 + r)^T), and at most the share price. A European put is worth at least max(0, K ÷ (1 + r)^T − S), and at most the present value of the strike.',
        eg: 'A call on a ₹105 share with a ₹100 strike due in a year at 5% must be worth at least 105 − 95.24 = ₹9.76.',
        trap: 'The lower bound uses the present value of the strike, not the strike itself.' }
    ],
    case: {
      title: 'Dissecting a call option’s price',
      intro: '<p style="margin-top:0">A share trades at <strong>₹105</strong>. A one-year European call with a strike of <strong>₹100</strong> costs <strong>₹12</strong>. The risk-free rate is <strong>5%</strong> and there are no dividends. Give answers to two decimals.</p>',
      steps: [
        { ask: 'Intrinsic value?', ans: 5, tol: 0.01, dp: 2, hint: 'max(0, S − K).', show: '105 − 100' },
        { ask: 'Time value?', ans: 7, tol: 0.01, dp: 2, hint: 'Premium − intrinsic value.', show: '12 − 5' },
        { ask: 'Lower bound for the European call?', ans: 9.76, tol: 0.01, dp: 2, wrong: [{ v: 5, tol: 0.01, msg: 'Use the present value of the strike: 105 − 100 ÷ 1.05.' }], hint: 'S − K ÷ (1 + r).', show: '105 − 95.24' }
      ],
      done: 'The ₹12 premium sits above the ₹9.76 lower bound, so there is no arbitrage. If it traded at ₹9, you could buy it, short the share and lock in a profit.'
    },
    questions: [
      { stem: 'A call has a strike of 50; the share trades at 48 and the call costs 2. Its time value is:',
        options: [
          { text: '2', correct: true },
          { text: '0', tag: 'formula', why: 'Its intrinsic value is 0, so all of the premium is time value.' },
          { text: '4', tag: 'sign', why: 'Intrinsic value can’t be negative; it is 0 here, not −2.' }
        ],
        explain: 'Out of the money, so intrinsic value 0 and time value = premium = 2.' },
      { stem: 'A put has a strike of 50; the share trades at 48 and the put costs 3.5. Its time value is:',
        options: [
          { text: '1.5', correct: true },
          { text: '3.5', tag: 'formula', why: 'That is the premium. Subtract intrinsic value, 50 − 48 = 2.' },
          { text: '5.5', tag: 'sign', why: 'Subtract intrinsic value, don’t add it.' }
        ],
        explain: '3.5 − 2 = 1.5.' },
      { stem: 'An increase in the underlying’s volatility will most likely:',
        options: [
          { text: 'raise the value of both calls and puts', correct: true },
          { text: 'raise calls and lower puts', tag: 'formula', why: 'That is the effect of a higher underlying price or higher interest rates.' },
          { text: 'lower both calls and puts', tag: 'sign', why: 'More volatility helps option holders.' }
        ],
        explain: 'Bigger potential moves increase the chance of a large payoff.' },
      { stem: 'An increase in the dividend expected on the underlying share will most likely:',
        options: [
          { text: 'lower call values and raise put values', correct: true },
          { text: 'raise call values and lower put values', tag: 'sign', why: 'Dividends lower the share price on the ex-date, which hurts calls and helps puts.' },
          { text: 'leave both unchanged', tag: 'formula', why: 'Dividends reduce the expected share price.' }
        ],
        explain: 'Paying out a dividend reduces the share price, so calls lose and puts gain.' }
    ],
    cards: [
      ['Intrinsic value of a call / put', 'Call: max(0, S − K). Put: max(0, K − S).'],
      ['Time value', 'Premium − intrinsic value; zero at expiry.'],
      ['Effect of volatility', 'Raises both calls and puts.'],
      ['Effect of interest rates and dividends', 'Higher rates: calls up, puts down. Higher dividends: calls down, puts up.'],
      ['Lower bound of a European call', 'max(0, S − K ÷ (1 + r)^T).']
    ]
  });

  Rd({
    id: 'r1-deriv-10',
    walk: { intro: 'A share is at 50. In one period it will be 55 (up 1.10) or 47.50 (down 0.95). The risk-free rate is 2%. Value a put with a strike of 50.',
      steps: ['Payoffs: up, max(0, 50 − 55) = 0; down, max(0, 50 − 47.50) = 2.50.', 'Risk-neutral probability of up: (1.02 − 0.95) ÷ (1.10 − 0.95) = 0.4667.', 'Expected payoff: 0.4667 × 0 + 0.5333 × 2.50 = 1.333.', 'Discount: 1.333 ÷ 1.02 = <b>1.31</b>.'] },
    struggle: 'Using “risk-neutral” probabilities that are not the real chances of a rise, and building the hedge that justifies them.',
    flow: 'Assume the share can only go up or down by set amounts. A mix of the share and borrowing can copy the option’s payoff in both states, so the option must cost what that mix costs. The same answer comes from weighting the payoffs by risk-neutral probabilities and discounting at the risk-free rate.',
    ideas: [
      { h: 'Two possible prices next period',
        p: 'Today’s price S becomes S × u (up) or S × d (down). Work out the option’s payoff in each state: for a call, max(0, price − K).',
        eg: 'A share at 100 that can rise 20% or fall 10% will be 120 or 90 next period.',
        trap: 'The real chance of an up move is never needed to price the option.' },
      { h: 'Risk-neutral probability',
        p: 'q = ((1 + r) − d) ÷ (u − d). It is the probability that makes the share’s expected return equal the risk-free rate. Option value = (q × payoff up + (1 − q) × payoff down) ÷ (1 + r).',
        eg: 'With u = 1.2, d = 0.9 and r = 5%: q = (1.05 − 0.9) ÷ 0.3 = 0.5.',
        trap: 'q is not the real probability of an up move; it is a pricing device.' },
      { h: 'The hedge ratio and replication',
        p: 'Hedge ratio = (payoff up − payoff down) ÷ (price up − price down): the number of shares that moves like one option. Holding that many shares and borrowing the right amount copies the option, so the option must cost the same as that mix.',
        eg: 'If an option gains 20 when the share gains 30, two-thirds of a share moves like the option.',
        trap: 'If the option traded away from this value, arbitrage would push it back.' },
      { h: 'Why it matters',
        p: 'The one-period model shows the core logic of option pricing: no-arbitrage, replication and risk-neutral valuation. Many periods give more realistic prices and lead to models such as Black-Scholes-Merton.',
        eg: 'Like a single frame of a film: simple on its own, realistic when you chain many together.',
        trap: 'Investors’ risk preferences don’t enter the price; they are already reflected in the share price.' }
    ],
    case: {
      title: 'Pricing a one-period call',
      intro: '<p style="margin-top:0">A share trades at <strong>100</strong>. Next period it will be <strong>120</strong> (u = 1.2) or <strong>90</strong> (d = 0.9). The risk-free rate is <strong>5%</strong> per period. Value a call with a strike of <strong>100</strong>. Give answers to two decimals.</p>',
      steps: [
        { ask: 'Call payoff if the share goes up?', ans: 20, tol: 0.01, dp: 2, hint: 'max(0, 120 − 100).', show: '120 − 100' },
        { ask: 'Risk-neutral probability of an up move?', ans: 0.5, tol: 0.005, dp: 2, wrong: [{ v: 0.33, tol: 0.01, msg: 'Use ((1 + r) − d) ÷ (u − d) = (1.05 − 0.9) ÷ (1.2 − 0.9).' }], hint: '((1 + r) − d) ÷ (u − d).', show: '0.15 ÷ 0.30' },
        { ask: 'Call value today?', ans: 9.52, tol: 0.01, dp: 2, wrong: [{ v: 10, tol: 0.01, msg: 'Discount the expected payoff at the risk-free rate: 10 ÷ 1.05.' }], hint: '(q × 20 + (1 − q) × 0) ÷ 1.05.', show: '10 ÷ 1.05' },
        { ask: 'Hedge ratio (shares per call)?', ans: 0.67, tol: 0.005, dp: 2, hint: '(Payoff up − payoff down) ÷ (price up − price down).', show: '20 ÷ 30' }
      ],
      done: 'Holding two-thirds of a share and borrowing 90 × 0.667 ÷ 1.05 = 57.14 costs 66.67 − 57.14 = 9.52: the same as the call.'
    },
    questions: [
      { stem: 'u = 1.25, d = 0.80 and the risk-free rate is 4%. The risk-neutral probability of an up move is closest to:',
        options: [
          { text: '0.53', correct: true },
          { text: '0.47', tag: 'formula', why: 'That is the probability of a down move, 1 − q.' },
          { text: '0.50', tag: 'formula', why: 'Use (1.04 − 0.80) ÷ (1.25 − 0.80).' }
        ],
        explain: '0.24 ÷ 0.45 = 0.53.' },
      { stem: 'A share at 40 will be 50 or 32 next period; the risk-free rate is 4%. A call with a strike of 40 is worth closest to:',
        options: [
          { text: '5.13', correct: true },
          { text: '5.33', tag: 'formula', why: 'Discount the expected payoff: 5.33 ÷ 1.04.' },
          { text: '4.81', tag: 'input', why: 'Use q = 0.533 for the up move, not 0.5: 0.533 × 10 ÷ 1.04.' }
        ],
        explain: 'q = 0.533; value = 0.533 × 10 ÷ 1.04 = 5.13.' },
      { stem: 'In the same tree (40 → 50 or 32, strike 40), the hedge ratio for the call is closest to:',
        options: [
          { text: '0.56', correct: true },
          { text: '0.25', tag: 'formula', why: 'Divide by the spread in share prices (18), not by the share price.' },
          { text: '1.80', tag: 'formula', why: 'Divide the option’s payoff spread by the share’s, not the other way.' }
        ],
        explain: '(10 − 0) ÷ (50 − 32) = 0.56.' },
      { stem: 'The risk-neutral probability in a binomial model is:',
        options: [
          { text: 'a pricing device, not the real chance of an up move', correct: true },
          { text: 'the real probability of an up move', tag: 'formula', why: 'Real probabilities aren’t needed; q makes the expected return equal the risk-free rate.' },
          { text: 'always 0.5', tag: 'formula', why: 'q depends on u, d and r.' }
        ],
        explain: 'It is chosen so the share earns the risk-free rate on average.' }
    ],
    cards: [
      ['Risk-neutral probability', 'q = ((1 + r) − d) ÷ (u − d).'],
      ['One-period option value', '(q × payoff up + (1 − q) × payoff down) ÷ (1 + r).'],
      ['Hedge ratio', '(Payoff up − payoff down) ÷ (price up − price down).'],
      ['Why real probabilities don’t matter', 'The option can be replicated with shares and borrowing, so its price must match that mix.'],
      ['Replicating a call', 'Buy hedge-ratio shares and borrow the present value of the down-state share holding.']
    ]
  });
})();
