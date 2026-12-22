/* Level I Derivatives, Learning Module 7: Pricing and Valuation of Interest Rate and Other Swaps.
   Original teaching text written for this site. */
LESSON('r1-deriv-07', {
  minutes: 70,
  why: 'Swaps are the most widely used tool for changing what kind of interest a company pays or an investor earns. In this chapter you follow one three-year swap from the day it is agreed. You take it apart into forward contracts, work out where its fixed rate comes from, and then watch its value move while that rate stays still. By the end you can say how a swap is like a row of forwards, how it differs, and why its price and its value are two separate things. Level II builds its swap valuation directly on this.',
  before: ['r1-deriv-05', 'r1-fi-08', 'r1-fi-09'],
  outcomes: [
    'Describe how a swap contract resembles a series of forward contracts, and where the two differ',
    'Contrast the price of a swap, its fixed rate, with the value of the swap at the start, during its life and on settlement dates'
  ],
  parts: [
    { from: 'what-a-swap-does', h: 'Meet the swap', why: 'You need to see who pays what, and when, before you can price anything.' },
    { from: 'market-rates', h: 'Take it apart into forwards', why: 'Each payment in the swap is something you already know from the forwards chapter, so this is the easiest way in.' },
    { from: 'swap-rate', h: 'Find the price', why: 'Once the swap is a set of forwards, one short calculation gives the single fair fixed rate.' },
    { from: 'price-and-value', h: 'Follow the value', why: 'The price is now fixed for good, so the next question is what happens to the contract when rates move.' },
    { from: 'change-a-loan', h: 'Put it to work', why: 'With price and value clear, you can see what borrowers and investors really gain and give up by using a swap.' }
  ],
  sections: [

    { id: 'what-a-swap-does', h: 'What a swap does', q: 'How can a borrower swap a changing interest bill for a steady one?',
      link: 'We start with a borrower who has a problem, because a swap makes sense only once you see what it is for.',
      los: [0], blocks: [
      { h3: 'An everyday picture' },
      { p: 'Two neighbours have electricity contracts. Asha pays the market price, which jumps about each month. Ben pays a flat monthly amount. Asha wants certainty and Ben would rather take his chances. They do not need to cancel their contracts. They agree that Asha hands Ben a flat amount each month, and Ben hands Asha whatever her market bill comes to. Asha now has a steady cost, and Ben has a changing one.' },
      { p: 'That is a swap. Neither supplier was involved, and nobody bought any electricity from anybody. Two people simply exchanged one stream of payments for another.' },
      { h3: 'The same thing with interest' },
      { p: 'Larkfield Ferries, an invented company, has borrowed $40 million for three years. The interest changes every year, because the loan is tied to a **market reference rate**. If rates climb, so does the bill, while ticket prices are fixed a year ahead. Larkfield would like to know its cost in advance.' },
      { def: ['Market reference rate (MRR)', 'A published short-term interest rate that loans, floating-rate notes and swaps point to. When a contract says "MRR plus 1.60%", the first part changes with the market and the second part does not.'] },
      { p: 'Tern Bank offers a **swap**. For three years, Larkfield will pay the bank a fixed 4.50% a year on $40 million. In return, the bank will pay Larkfield MRR on the same $40 million. Whatever MRR turns out to be, Larkfield receives it from the bank and can pass it on to its lender.' },
      { h3: 'The formal terms' },
      { def: ['Interest rate swap', 'An agreement between two parties to exchange a series of interest payments on set dates. In the plain version one side pays a fixed rate and the other pays a floating rate, both worked out on the same amount in the same currency.'] },
      { list: [
        '**Notional principal.** The amount used to work out the interest, here $40 million. In an interest rate swap it is never handed over.',
        '**Swap rate.** The one fixed rate that applies on every payment date, here 4.50%.',
        '**Fixed-rate payer.** The side that pays fixed and receives floating, here Larkfield. Also called the floating-rate receiver.',
        '**Fixed-rate receiver.** The side that receives fixed and pays floating, here Tern Bank. Also called the floating-rate payer.',
        '**Tenor.** The life of the swap, here three years.'
      ] },
      { trap: 'Questions name one side by either leg. "Pays fixed" and "receives floating" are the same party. Rewrite the wording as "pays fixed" or "receives fixed" before you think about anything else.' },
      { h3: 'What kind of contract it is' },
      { p: 'A swap is a **forward commitment**: both sides must perform, whichever way rates go. Neither has a right to walk away, so neither pays a premium. It is also mostly an **over-the-counter** contract, agreed privately between two parties. The first two chapters of this topic cover those words in full.' },
      { key: 'In a plain interest rate swap, one side pays a fixed rate and the other pays MRR, on the same notional, on a series of dates; the notional itself never changes hands.' }
    ] },

    { id: 'the-payments', h: 'Working out the payments', q: 'Who pays how much, and on which day?',
      link: 'You know who pays fixed and who pays floating. Next, turn those rates into dollars, because the timing of each payment matters later when we compare the swap with forwards.',
      los: [0], blocks: [
      { h3: 'Only the difference is paid' },
      { p: 'On a payment date, suppose Larkfield owes $1,800,000 and the bank owes $1,160,000. It would be wasteful to send both. Instead Larkfield sends the difference, $640,000. This is **netting**, and it also means that less money is at risk if one side fails to pay.' },
      { p: 'From the fixed payer’s side, the amount received is therefore the floating rate minus the fixed rate, times the notional, times the length of the period. If the answer is negative, the fixed payer pays.' },
      { formula: 'Net receipt = Notional × (MRR − s) × Period', name: 'Settlement on one date, seen by the fixed-rate payer', vars: [['MRR', 'market reference rate for that period, a yearly rate'], ['s', 'swap rate, a yearly rate fixed at the start'], ['Period', 'length of the period in years, for example 0.25 for a quarter']], where: 'The fixed-rate receiver has the same number with the opposite sign.' },
      { worked: { title: 'Worked example: one quarterly payment', setup: 'A swap has a notional of $40 million, a fixed rate of 4.50% and quarterly payments. MRR for this quarter is 5.20%. The quarter counts as 90 days out of 360.',
        steps: [
          'Period: `90 ÷ 360 = 0.25`',
          'Rate difference: `5.20% − 4.50% = 0.70%`',
          'Net receipt of the fixed payer: `$40,000,000 × 0.0070 × 0.25 = **$70,000**`'
        ],
        answer: 'The bank pays Larkfield $70,000. MRR is above the fixed rate, so the fixed payer is on the receiving end this quarter.' } },
      { trap: 'Both rates are yearly. On a quarterly or half-yearly swap, forgetting to multiply by the period makes the answer four times or twice too big.' },
      { h3: 'Set at the start, paid at the end' },
      { p: 'In the swaps of this chapter, MRR is read at the **start** of each period and the payment is made at the **end** of it. So on the day the swap begins, the first payment is already known. All later ones are not. The payment is said to be made **in arrears**, just as you pay interest on a loan after you have had the money.' },
      { p: 'In practice, many swaps now use an overnight rate that is compounded day by day, so the floating amount is known only near the end of the period. The curriculum’s examples use the simpler version, and so do we.' },
      { h3: 'Larkfield’s three payments' },
      { p: 'From here on, we use Larkfield’s own swap: $40 million, three years, one payment a year, 4.50% fixed. To keep the figures short, **dollar amounts are in thousands**, so the notional is 40,000 and the fixed payment is `40,000 × 0.045 = 1,800` a year. Here is one way the three years might turn out.' },
      { table: { caption: 'One possible path of MRR, in $ thousands', head: ['Paid at end of', 'MRR for that year', 'Floating received', 'Fixed paid', 'Net to Larkfield'], rows: [
        ['Year 1', '2.90%', '1,160.0', '1,800.0', '−640.0'],
        ['Year 2', '5.35%', '2,140.0', '1,800.0', '+340.0'],
        ['Year 3', '4.10%', '1,640.0', '1,800.0', '−160.0']
      ] } },
      { p: 'The 2.90% in the first row is today’s one-year rate, so that payment is certain. The other two rates are only an illustration. Nobody can know them at the start.' },
      { key: 'Each settlement is `Notional × (MRR − s) × Period` to the fixed payer, netted into one payment, with MRR set at the start of the period and paid at its end.' }
    ] },

    { id: 'market-rates', h: 'The market rates we use', q: 'What does today’s market say about money at each future date?',
      link: 'The later payments depend on rates nobody knows yet. Today’s market does, however, let you fix a rate now for each of those years, and those rates are the tool we need.',
      los: [0], blocks: [
      { h3: 'Discount factors' },
      { p: 'Would you take $1 in three years or some smaller amount now? A **discount factor** answers this. It is the value today of 1 paid at a future date. The one-, two- and three-year rates in our market are 2.90%, 4.02% and 4.54%. These are **spot rates**: the yearly rate on money lent today and repaid in one go at that date.' },
      { formula: 'DF_i = 1 ÷ (1 + S_i)^i', name: 'Discount factor for year i', vars: [['DF_i', 'value today of 1 paid at the end of year i'], ['S_i', 'spot rate for i years']] },
      { worked: { title: 'Worked example: three discount factors', setup: 'Spot rates are 2.90%, 4.02% and 4.54% for one, two and three years.',
        steps: [
          '`DF₁ = 1 ÷ 1.029 = **0.971817**`',
          '`DF₂ = 1 ÷ 1.0402^2 = **0.924201**`',
          '`DF₃ = 1 ÷ 1.0454^3 = **0.875291**`',
          'Add them, because we need the total soon: `0.971817 + 0.924201 + 0.875291 = **2.771309**`'
        ],
        answer: 'A dollar at the end of year 3 is worth about 87.5 cents today. One dollar at the end of each of the three years is worth about $2.77 today.' } },
      { tip: 'On the BA II Plus, `DF₃` is 1.0454, then the power key, 3, equals, then the 1/x key. Store each factor in a memory (STO 1, STO 2, STO 3) so that you never retype a rounded figure.' },
      { h3: 'Implied forward rates' },
      { p: 'The same three rates also contain a rate for lending in year 2 alone, and another for year 3 alone. You met these as **implied forward rates** in the forwards chapter (Learning Module 5). Lending for two years must earn the same as lending for one year and fixing the second year today. If it did not, there would be a free profit.' },
      { formula: '1 + f_i = DF_(i−1) ÷ DF_i', name: 'Implied one-year forward rate', vars: [['f_i', 'rate fixed today for lending during year i'], ['DF_(i−1)', 'discount factor for the start of that year'], ['DF_i', 'discount factor for the end of that year']], where: 'For year 1 the start is today, and the discount factor for today is 1.' },
      { worked: { title: 'Worked example: three one-year rates', setup: 'Use the discount factors just found. Keep them unrounded in the calculator: the six-decimal figures shown here can move the last digit of the answer by one.',
        steps: [
          'Year 1: `1 ÷ 0.971817 − 1 = **2.9000%**`, which is simply today’s one-year rate',
          'Year 2: `0.971817 ÷ 0.924201 − 1 = **5.1522%**`',
          'Year 3: `0.924201 ÷ 0.875291 − 1 = **5.5878%**`'
        ],
        answer: 'Today you can fix 5.1522% for a one-year loan that starts in one year, and 5.5878% for one that starts in two.' } },
      { trap: 'An implied forward rate is not a promise about where rates will be. It is the rate you can **lock in** today. Actual MRR in a year’s time may be well above or below it.' },
      { key: 'Discount factors turn future money into today’s money, and the ratio of two neighbouring factors gives the rate you can lock in today for the year between them.' }
    ] },

    { id: 'row-of-forwards', h: 'A swap as a row of forward contracts', q: 'Have we met each of these payments before?',
      link: 'You now hold a rate that can be fixed today for each future year. That is exactly what a forward contract on an interest rate does, so compare one swap payment with one forward.',
      los: [0], blocks: [
      { h3: 'Look at one payment on its own' },
      { p: 'Cover up all of Larkfield’s swap except the second payment. What remains is this: at the end of year 2, Larkfield pays a rate fixed today and receives MRR for that year, on 40,000. A phone contract is similar: twelve months at a flat price is really twelve single months, each agreed in advance.' },
      { p: 'A single exchange of a fixed rate for MRR over one future period already has a name.' },
      { def: ['Forward rate agreement (FRA)', 'A forward contract on an interest rate. One side pays a rate fixed today and receives MRR for one future period, on a notional amount. The other side does the opposite. The pay-fixed side gains when MRR ends up above the fixed rate.'] },
      { h3: 'Stack them up' },
      { p: 'So Larkfield’s swap contains three such exchanges: one for year 1, one for year 2 and one for year 3. The first is already settled in amount, since the year-1 rate is known today. The other two behave like FRAs.' },
      { fig: { type: 'flow', title: 'One three-year swap holds three one-year exchanges', steps: [['Year 1', 'Pay 4.50%, receive 2.90%, already known'], ['Year 2', 'Pay 4.50%, receive MRR as set at the end of year 1'], ['Year 3', 'Pay 4.50%, receive MRR as set at the end of year 2']] } },
      { p: 'This gives a direct alternative to the swap. Larkfield could sign separate FRAs for years 2 and 3, each at its own fair rate. Put the two routes next to each other.' },
      { table: { caption: 'Two ways to fix the interest, from today’s market', head: ['Year', 'Separate contracts: rate paid', 'The swap: rate paid'], rows: [
        ['1', '2.9000%', '4.5000%'],
        ['2', '5.1522%', '4.5000%'],
        ['3', '5.5878%', '4.5000%']
      ] } },
      { fig: { type: 'line', title: 'Forward rates climb, the swap rate stays level', x: 'Year of the payment', y: 'Rate paid (%)', series: [
        { name: 'Forward rate', pts: [[1, 2.9], [2, 5.1522], [3, 5.5878]] },
        { name: 'Swap rate', pts: [[1, 4.5], [2, 4.5], [3, 4.5]], dash: true }
      ], xTicks: [1, 2, 3] } },
      { p: 'Both routes remove all uncertainty. The separate contracts cost less at first and more later. The swap costs the same each year. The bank says that 4.50% is the fair level rate, and the next section tests that claim.' },
      { trap: 'A swap does not contain a set of FRAs at three different rates. It uses **one** rate throughout. That is the first difference between a swap and a series of ordinary forwards, and the one examiners like most.' },
      { key: 'Each payment of a swap is a forward contract on MRR, but all of them share one fixed rate instead of each having its own.' }
    ] },

    { id: 'off-market', h: 'Off-market forwards that add up to zero', q: 'How can one rate be fair when no single year has that rate?',
      link: 'Each year has its own fair rate, yet the swap charges 4.50% for all of them. So each piece on its own must be unfair to someone, and we need to see how the unfairness cancels.',
      los: [0, 1], blocks: [
      { h3: 'A bad deal and two good ones' },
      { p: 'Three friends agree to split a week’s lunches at a flat $10 a meal. On Monday the lunch is worth $7, so paying $10 is a bad deal. On Tuesday and Wednesday it is worth more than $10, so paying $10 is a good deal. If the good and bad parts balance, the flat price is fair for the week, though it is wrong on every single day.' },
      { p: 'A forward agreed at today’s fair rate is worth nothing at the start. A forward agreed at any other rate has a value from day one, positive for one side and negative for the other. It is called an **off-market forward**.' },
      { def: ['Off-market forward', 'A forward contract whose fixed rate or price differs from the fair one in the market, so that its value at the start is not zero.'] },
      { h3: 'What one off-market piece is worth' },
      { p: 'Take year 2. The swap lets Larkfield pay 4.50%, while the market charges 5.1522% for the same thing. Larkfield could sign the swap piece and, at the same time, agree in the market to **receive** 5.1522% and pay MRR. The two MRR payments cancel. What is left is a certain gain of `5.1522% − 4.50%` on 40,000, paid at the end of year 2. A certain amount is simply discounted.' },
      { formula: 'V_i = Notional × (f_i − s) × DF_i', name: 'Value today of one swap payment to the fixed-rate payer', vars: [['V_i', 'value today of the exchange in year i'], ['f_i', 'implied forward rate for year i'], ['s', 'swap rate'], ['DF_i', 'discount factor for the payment date']], where: 'This is for yearly periods. For shorter ones, multiply by the period length as well.' },
      { worked: { title: 'Worked example: pricing the three pieces', setup: 'Larkfield pays 4.50% on 40,000. Amounts in $ thousands. The working uses unrounded forward rates.',
        steps: [
          'Year 1 gap: `40,000 × (0.029000 − 0.045) = −640.0`. Value: `−640.0 × 0.971817 = **−622.0**`',
          'Year 2 gap: `40,000 × (0.051522 − 0.045) = 260.9`. Value: `260.9 × 0.924201 = **241.1**`',
          'Year 3 gap: `40,000 × (0.055878 − 0.045) = 435.1`. Value: `435.1 × 0.875291 = **380.9**`',
          'Add: `−622.0 + 241.1 + 380.9 = **0.0**`'
        ],
        answer: 'The first piece costs Larkfield 622.0 in today’s money. The other two are worth 622.0 together. The swap as a whole is worth nothing to either side, which is what makes 4.50% fair.' } },
      { fig: { type: 'timeline', title: 'Net payments to the fixed payer if each year settled at its forward rate ($ thousands)', from: 0, to: 3, unit: 'Year', flows: [[1, '−640.0'], [2, '+260.9'], [3, '+435.1']], note: 'The three amounts do not add to zero as they stand. Their present values do.' } },
      { trap: 'A swap having **zero value at the start** does not mean that each payment has zero value. Only the total is zero. "Each forward embedded in the swap has a value of zero at initiation" is a wrong option that sounds right.' },
      { h3: 'What the pattern means' },
      { p: 'When forward rates rise with time, the fixed payer pays too much early on and is repaid later. In effect it lends to the other side for a while. So it has more to lose if the bank fails near the end. When forward rates fall with time, the pattern flips and the fixed receiver is the one who waits.' },
      { p: 'If forward rates were all equal, every piece would be fair by itself, and the swap would be a row of ordinary at-market forwards.' },
      { h3: 'What if the rate were not fair?' },
      { p: 'Suppose the bank had asked for 5.00%. Larkfield would then overpay by 0.50% of 40,000, which is 200, in each of the three years. The value today is `−200 × 2.771309 = −554.3`. Larkfield would be handing the bank $554,300 on day one without noticing. No informed company would sign without being paid that sum.' },
      { key: 'A swap is a set of off-market forwards at one rate: some start with positive value and some with negative value, and at the fair swap rate they add up to zero.' }
    ] },

    { id: 'similar-different', h: 'Swaps and forwards: what is the same and what is not', q: 'If a swap is a row of forwards, why have a separate contract?',
      link: 'The numbers show that the two are equal in value at the start. Now collect the features, since the likeness and the differences together are what the first learning outcome asks for.',
      los: [0], blocks: [
      { h3: 'What they share' },
      { list: [
        '**Both are forward commitments.** Each side must perform, and gains and losses mirror each other.',
        '**Both start with zero value** when agreed at a fair market rate, so no money changes hands at the start of a standard contract.',
        '**Both are priced by no-arbitrage.** The price follows from rates you can trade today, not from a forecast.',
        '**Both use a notional amount** that serves only to work out the payments, in the interest rate versions.',
        '**Both are mostly over the counter**, so terms can be tailored, and each side is exposed to the other’s failure to pay.'
      ] },
      { h3: 'Where they differ' },
      { table: { caption: 'A swap compared with a series of forward rate agreements', head: ['Feature', 'Series of FRAs', 'Interest rate swap'], rows: [
        ['Fixed rate', 'A different one for each period', 'One rate for every period'],
        ['Value of each piece at the start', 'Zero for each one', 'Usually not zero; only the sum is zero'],
        ['Number of contracts', 'One for each period', 'One contract and one set of documents'],
        ['When a period is settled', 'Usually at the start of its interest period, discounted', 'At the end of its interest period, not discounted'],
        ['First period', 'Not needed, as today’s rate is known', 'Included, with a known first payment']
      ] } },
      { h3: 'The timing difference with numbers' },
      { p: 'The settlement row needs a closer look. An FRA is usually settled as soon as MRR is known, at the **start** of the period it covers. The interest would only be due at the end, so the amount is discounted by one period at MRR. A swap waits until the end and pays the full amount.' },
      { worked: { title: 'Worked example: the same rate gap, settled two ways', setup: 'A year has passed and MRR for year 2 is set at 5.35%. Compare an FRA for year 2 at 5.1522% with a swap payment at that same rate, on 40,000. Amounts in $ thousands.',
        steps: [
          'Rate gap: `5.35% − 5.1522% = 0.1978%`',
          'A swap would pay, at the **end** of year 2: `40,000 × 0.001978 = **79.1**`',
          'The FRA pays, at the **start** of year 2: `79.1 ÷ 1.0535 = **75.1**`'
        ],
        answer: 'The two are worth the same. Put 75.1 on deposit for a year at 5.35% and it grows to 79.1. Only the day of payment differs.' } },
      { trap: 'If a question gives you a swap, do not discount the settlement by MRR. If it gives you an FRA that settles at the start of the period, do.' },
      { h3: 'Why the market prefers one contract' },
      { p: 'A ten-year swap with quarterly payments has 40 periods. Agreeing 40 FRAs, each at its own rate, would be slow and hard to budget for. One swap gives one level rate, one agreement and one netted payment on each date. That is why swaps dominate for periods of more than a year or two, and why swap rates are watched as a benchmark for interest rates in their own right.' },
      { p: 'Credit risk is handled in similar ways for both. Many standard interest rate swaps are now cleared through a **central counterparty**, which stands between the two sides and collects margin. Others stay between the two parties, often with collateral posted as the value moves.' },
      { key: 'A swap and a series of forwards are alike in being symmetric, zero-cost commitments priced without arbitrage; the swap differs by using one rate, by holding pieces with non-zero value, and by settling each period at its end.' }
    ] },

    { id: 'swap-rate', h: 'Finding the swap rate', q: 'Where does the 4.50% come from?',
      link: 'So far the bank handed us 4.50% and we showed that it balances. Now turn the check around and use the balance to find the rate from nothing but market prices.',
      los: [1, 0], blocks: [
      { h3: 'Two streams that must be worth the same' },
      { p: 'Nobody pays anything on day one. So what Larkfield gives must be worth as much today as what it gets. It gives the same fixed rate each year. It gets MRR each year, and today’s market values that at the implied forward rate. The fair fixed rate is the one that makes the two streams equal in present value. This rate is the **par swap rate**.' },
      { formula: 's × (DF₁ + DF₂ + DF₃) = f₁ × DF₁ + f₂ × DF₂ + f₃ × DF₃', name: 'Fixed stream equals floating stream', where: 'Notional appears on both sides, so it cancels. The swap rate does not depend on the size of the deal.' },
      { worked: { title: 'Worked example: the swap rate from forward rates', setup: 'Use the discount factors 0.971817, 0.924201 and 0.875291, and the forward rates 2.9000%, 5.1522% and 5.5878%.',
        steps: [
          'Floating stream, per 1 of notional: `0.029000 × 0.971817 + 0.051522 × 0.924201 + 0.055878 × 0.875291 = 0.124709`',
          'Fixed stream, per 1 of notional: `s × 2.771309`',
          'Divide: `s = 0.124709 ÷ 2.771309 = **4.50%**`'
        ],
        answer: 'The fair rate is 4.50% a year, which is what Tern Bank quoted.' } },
      { p: 'Read the first line again and you see what a swap rate is: an **average of the forward rates, weighted by the discount factors**. Earlier years count slightly more, because their money is worth more today.' },
      { h3: 'A shortcut, line by line' },
      { p: 'There is a faster way that needs no forward rates at all. Start from the definition of a forward rate, `1 + f₂ = DF₁ ÷ DF₂`. Then do two lines of algebra.' },
      { list: [
        '**Multiply both sides by the later factor.** `DF₂ + f₂ × DF₂ = DF₁`',
        '**Move one term across.** `f₂ × DF₂ = DF₁ − DF₂`',
        '**Do the same for the others.** `f₁ × DF₁ = 1 − DF₁` and `f₃ × DF₃ = DF₂ − DF₃`',
        '**Add all three.** `1 − DF₁ + DF₁ − DF₂ + DF₂ − DF₃ = 1 − DF₃`'
      ] },
      { p: 'Everything in the middle cancels. The whole floating stream is worth one minus the last discount factor. In numbers, `0.02818 + 0.04762 + 0.04891 = 0.12471`, and `1 − 0.875291 = 0.124709`.' },
      { formula: 's = (1 − DF_N) ÷ (DF₁ + DF₂ + ... + DF_N)', name: 'Par swap rate', vars: [['s', 'swap rate for one period'], ['DF_N', 'discount factor for the last payment date'], ['N', 'number of payments']], where: 'With yearly payments the answer is a yearly rate. With shorter periods it is a rate per period, so scale it up to a year.' },
      { worked: { title: 'Worked example: the swap rate from discount factors', setup: 'The same three discount factors.',
        steps: [
          'Top: `1 − 0.875291 = 0.124709`',
          'Bottom: `0.971817 + 0.924201 + 0.875291 = 2.771309`',
          'Divide: `0.124709 ÷ 2.771309 = **4.50%**`'
        ],
        answer: 'The same 4.50%, in one division. This is the version to use when discount factors or spot rates are given.' } },
      { h3: 'When payments are quarterly' },
      { p: 'The formula does not care how long a period is. Put in one discount factor for each payment date and it returns the rate for one period. Then multiply by the number of periods in a year.' },
      { worked: { title: 'Worked example: a one-year swap with four payments', setup: 'Discount factors for the ends of the four quarters are 0.9890, 0.9775, 0.9660 and 0.9545. Each quarter is 0.25 of a year.',
        steps: [
          'Top: `1 − 0.9545 = 0.0455`',
          'Bottom: `0.9890 + 0.9775 + 0.9660 + 0.9545 = 3.8870`',
          'Rate for one quarter: `0.0455 ÷ 3.8870 = 1.1706%`',
          'Yearly rate: `1.1706% × 4 = **4.6823%**`, using the unrounded quarterly rate'
        ],
        answer: 'Swap rates are quoted as yearly rates, so 4.6823% is the quote. Each quarter’s fixed payment is a quarter of that rate on the notional.' } },
      { trap: 'The swap rate is not the simple average of the spot rates, nor of the forward rates. Here the spot rates average 3.82% and the forward rates 4.55%. Only the discount-factor weighting gives 4.50%.' },
      { tip: 'Sense check: on a rising spot curve the swap rate sits just below the spot rate for the final year. Here that is 4.50% against 4.54%.' },
      { key: 'The swap rate makes both streams worth the same today, and it equals one minus the last discount factor, divided by the sum of all the discount factors.' }
    ] },

    { id: 'two-bonds', h: 'The swap as two bonds', q: 'Is there a picture of a swap that needs no forwards?',
      link: 'The shortcut left a strange result: a stream of unknown floating payments is worth exactly one minus the last discount factor. Bonds explain why, and they give a second way to value any swap.',
      los: [0, 1], blocks: [
      { h3: 'Pretend the notional changes hands' },
      { p: 'If you give me $10 and I give you $10 at the same moment, nothing has changed. Use that trick here. Imagine that, on the last day, each side also pays the other the notional of 40,000. The two amounts cancel, so the swap is exactly as before. But each leg now looks like a bond: regular interest, then the principal at the end.' },
      { fig: { type: 'sides', title: 'Larkfield’s pay-fixed swap, seen as two bonds', left: ['Owns: a floating-rate note', ['Receives MRR every year', 'Receives 40,000 at the end of year 3']], right: ['Owes: a fixed-rate bond', ['Pays 1,800 every year', 'Pays 40,000 at the end of year 3']] } },
      { p: 'So paying fixed is like **owning a floating-rate note and owing a fixed-rate bond**. Receiving fixed is the reverse: like owning a fixed-rate bond paid for with money borrowed at MRR.' },
      { h3: 'Why the floating note is worth its face value' },
      { p: 'A floating-rate note pays the going rate. Stand at the start of its last year. Whatever MRR is then, the note will pay back 40,000 plus one year’s interest at MRR, and you discount that at the same MRR. The two effects cancel.' },
      { worked: { title: 'Worked example: a floating note with one year left', setup: 'Suppose MRR for the final year is set at 5.5878%. The note has a face value of 40,000 and one payment left. Amounts in $ thousands.',
        steps: [
          'Final payment: `40,000 × 1.055878 = 42,235.1`',
          'Value a year earlier: `42,235.1 ÷ 1.055878 = **40,000**`'
        ],
        answer: 'Try any other rate and you still get 40,000, because the same number multiplies and then divides.' } },
      { p: 'Now step back a year. At that date the note will be worth 40,000 plus interest at the new MRR one year later, so the same argument gives 40,000 again. Step back to today and it still holds. A floating-rate note that pays MRR is worth **par on the day its rate is reset**. This assumes no credit concerns, as the floating-rate chapter in Fixed Income (Learning Module 8) explains.' },
      { h3: 'So the fixed bond must be worth par too' },
      { p: 'The swap is worth zero at the start. The floating note is worth 40,000. Therefore the fixed-rate bond must be worth 40,000 as well. The swap rate is the coupon that makes a fixed-rate bond trade at par, which is why it is called a **par** rate.' },
      { worked: { title: 'Worked example: check that a 4.50% bond is worth par', setup: 'A three-year bond with a face value of 40,000 and a 4.50% yearly coupon. Amounts in $ thousands.',
        steps: [
          'Coupons: `1,800 × 2.771309 = 4,988.4`',
          'Principal: `40,000 × 0.875291 = 35,011.6`',
          'Total: `4,988.4 + 35,011.6 = **40,000.0**`'
        ],
        answer: 'The bond is worth its face value, so 4.50% is the par rate for three years.' } },
      { p: 'The puzzle from the last section is now solved. The floating note is worth 1 per 1 of notional. Take away its principal, worth `DF₃` today, and the interest payments alone are worth `1 − DF₃`.' },
      { trap: 'The two bonds are a way of thinking, not something that is traded. Larkfield does not own a note or owe a bond, and if the bank fails Larkfield does not lose 40,000. It loses only the value of the swap, if that is positive.' },
      { key: 'A pay-fixed swap behaves like a floating-rate note owned and a fixed-rate bond owed; both are worth par at the start, so the swap is worth zero.' }
    ] },

    { id: 'price-and-value', h: 'Price and value are two different things', q: 'If the price is 4.50%, how can the value be zero?',
      link: 'You have found the price of the swap and seen that its value starts at zero. Those two words are easy to mix up, so pin them down before the value begins to move.',
      los: [1], blocks: [
      { h3: 'In everyday words' },
      { p: 'You sign a two-year lease on a flat at $1,000 a month. That is the price in your contract, and it will not change. On the day you sign, similar flats also cost $1,000, so the lease itself is worth nothing extra. A year later similar flats cost $1,200. Your price is still $1,000, but your lease is now worth something: it saves you $200 a month.' },
      { p: 'A swap works the same way. The **price** is a rate written into the contract. The **value** is what the contract would be worth, in money, if you closed it today.' },
      { h3: 'The two definitions' },
      { def: ['Price of a swap', 'The fixed rate, `s`, agreed at the start. It is a percentage, it is chosen so that the swap’s value is zero on that day, and it stays the same until the swap ends.'] },
      { def: ['Value of a swap', 'The present value, in money, of what you expect to receive minus what you expect to pay, at today’s market rates. It starts at zero and then changes with interest rates and with time.'] },
      { p: 'For the fixed payer, the value at any date is the value of the floating payments still to come minus the value of the fixed payments still to come. For the fixed receiver it is the opposite. One side’s gain is the other’s loss, so the two values always add to zero.' },
      { table: { caption: 'Price and value set against each other', head: ['Question', 'Price', 'Value'], rows: [
        ['What is it?', 'The swap rate', 'A sum of money'],
        ['Larkfield’s swap on day one', '4.50%', '0'],
        ['Does it change later?', 'No, it is in the contract', 'Yes, all the time'],
        ['Same for both sides?', 'Yes', 'Equal size, opposite sign'],
        ['What drives it?', 'Market rates on the day of signing', 'Market rates now, compared with the contract rate']
      ] } },
      { h3: 'The same split as in a forward' },
      { p: 'You saw this pattern with forward contracts. A forward price is set so that the contract is worth zero at the start, and later moves in the market give it a value. In a swap, the fixed rate plays the part of the forward price. The new element is that a swap settles in stages, so part of its value is paid out on each date.' },
      { p: 'In real deals the dealer adds a small margin, so a customer’s swap starts slightly below zero for the customer. The exam ignores this unless it says otherwise.' },
      { trap: '"The price of the swap rises when interest rates rise" is wrong. The price of an **existing** swap is fixed. What changes is its value, and the price of any **new** swap agreed today.' },
      { key: 'The price is the fixed rate, set once so that the value is zero at the start; the value is an amount of money that moves with market rates for the rest of the swap’s life.' }
    ] },

    { id: 'when-rates-move', h: 'What the swap is worth after rates move', q: 'A year on, rates have changed: who is better off, and by how much?',
      link: 'You know that the value moves while the price stands still. Now measure the move, first by asking what it would cost to get out.',
      los: [1], blocks: [
      { h3: 'Ask what it would take to undo it' },
      { p: 'Return to the lease. How much is it worth to pay $1,000 when the market rent is $1,200? It is worth $200 a month for the months that remain. For a swap, compare the rate in your contract with the rate on a **new** swap covering the same remaining life.' },
      { p: 'One year has gone by. Larkfield has made its first payment and two years are left. Rates have risen. The one-year spot rate is now 5.35% and the two-year rate is 5.71%. We first need today’s swap rate for two years.' },
      { worked: { title: 'Worked example: the new two-year swap rate', setup: 'Spot rates one year later: 5.35% for one year and 5.71% for two.',
        steps: [
          '`DF₁ = 1 ÷ 1.0535 = 0.949217`',
          '`DF₂ = 1 ÷ 1.0571^2 = 0.894886`',
          'Sum: `0.949217 + 0.894886 = 1.844103`',
          'New swap rate: `(1 − 0.894886) ÷ 1.844103 = **5.70%**`'
        ],
        answer: 'Anyone who wants to pay fixed for two years must now pay 5.70%. Larkfield is still paying 4.50%.' } },
      { p: 'Suppose Larkfield now signs a second swap in which it **receives** 5.70% and pays MRR for two years. The MRR payments cancel. Larkfield receives 5.70% and pays 4.50%, so it keeps 1.20% of 40,000, or 480 a year, for two years. This is certain, so discount it.' },
      { formula: 'V_payer = Notional × (s_new − s_old) × (sum of remaining DFs)', tex: 'V_{\\text{payer}} = \\text{Notional} \\times (s_{\\text{new}} - s_{\\text{old}}) \\times \\sum_{i=1}^{n} \\mathrm{DF}_i', name: 'Value of a swap to the fixed-rate payer, just after a payment', vars: [['s_new', 'swap rate today for the remaining life'], ['s_old', 'fixed rate in the contract'], ['DF_i', 'today’s discount factor for each payment left'], ['n', 'number of payments left']], where: 'For periods shorter than a year, multiply by the period length. The fixed receiver’s value is the same number with the opposite sign.' },
      { worked: { title: 'Worked example: rates have risen', setup: 'Contract rate 4.50%, new rate 5.70%, two yearly payments left. Amounts in $ thousands.',
        steps: [
          'Saving each year: `40,000 × (0.057 − 0.045) = 480.0`',
          'Present value: `480.0 × 1.844103 = **885.2**`'
        ],
        answer: 'The swap is worth about $885,200 to Larkfield, the fixed payer, and minus the same amount to Tern Bank. Its price is still 4.50%.' } },
      { h3: 'Check it with the two bonds' },
      { p: 'The payment has just been made and MRR has just been reset, so the floating note is worth 40,000. Only the fixed bond needs work.' },
      { worked: { title: 'Worked example: the same value from two bonds', setup: 'The fixed bond has two payments left: 1,800, then 41,800. Amounts in $ thousands.',
        steps: [
          'Fixed bond: `1,800 × 0.949217 + 41,800 × 0.894886 = 39,114.8`',
          'Floating note: `40,000`',
          'Value to the fixed payer: `40,000 − 39,114.8 = **885.2**`'
        ],
        answer: 'The same 885.2. When rates rise, the fixed bond that Larkfield "owes" falls in value, and owing something cheaper is a gain.' } },
      { h3: 'And with the forwards' },
      { worked: { title: 'Worked example: the same value from two forwards', setup: 'Next year’s rate is 5.35%. The implied rate for the year after is `0.949217 ÷ 0.894886 − 1 = 6.0712%`, from unrounded factors. Amounts in $ thousands.',
        steps: [
          'First payment: `40,000 × (0.0535 − 0.045) = 340.0`, worth `340.0 × 0.949217 = 322.73`',
          'Second payment: `40,000 × (0.060712 − 0.045) = 628.5`, worth about `562.43` once multiplied by `0.894886`',
          'Total: `322.73 + 562.43 = **885.2**`'
        ],
        answer: 'Three routes, one value. Use whichever fits the data in the question.' } },
      { h3: 'If rates had fallen instead' },
      { worked: { title: 'Worked example: rates have fallen', setup: 'Now suppose that after a year the one-year rate is 3.00% and the two-year rate is 3.13%. Amounts in $ thousands.',
        steps: [
          'Discount factors: `1 ÷ 1.03 = 0.970874` and `1 ÷ 1.0313^2 = 0.940221`, with a sum of `1.911095`',
          'New swap rate: `(1 − 0.940221) ÷ 1.911095 = **3.128%**`',
          'Yearly cost of the old rate: `40,000 × (0.03128 − 0.045) = −548.8`',
          'Value to the fixed payer: `−548.8 × 1.911095 = **−1,048.8**`'
        ],
        answer: 'Larkfield is locked into 4.50% while others pay about 3.13%. The swap is a liability of about $1,048,800 to Larkfield and an asset to the bank.' } },
      { fig: { type: 'bars', title: 'Value of the swap to the fixed payer after one year ($ thousands)', dp: 1, items: [['Rates rise, new swap rate 5.70%', 885.2, 'fixed payer gains'], ['New swap rate still 4.50%', 0.0, 'no gain or loss'], ['Rates fall, new swap rate 3.128%', -1048.8, 'fixed payer loses']] } },
      { h3: 'Who gains' },
      { table: { caption: 'Who gains when swap rates move', head: ['Change in rates', 'Fixed-rate payer', 'Fixed-rate receiver'], rows: [
        ['New swap rate above the contract rate', 'Gains', 'Loses'],
        ['New swap rate equal to the contract rate', 'Zero value', 'Zero value'],
        ['New swap rate below the contract rate', 'Loses', 'Gains']
      ] } },
      { tip: 'Say it like this: "the payer is pleased when rates climb". The fixed payer has locked in a cost, so a rise in market rates makes that cost look good. The receiver is like a bondholder, who gains when rates fall.' },
      { trap: 'Use the swap rate for the **remaining** life. After one year of a three-year swap, compare with a new two-year swap, not a new three-year one, and use only the discount factors for the two payments left.' },
      { key: 'After a payment date, the value to the fixed payer is the notional times the new swap rate minus the old one, times the sum of the remaining discount factors: positive when rates have risen.' }
    ] },

    { id: 'settlement-and-time', h: 'Settlement days, the passing of time and credit risk', q: 'Can the value change even if rates do exactly what was expected?',
      link: 'We valued the swap just after a payment and after a surprise in rates. Two loose ends remain: what the payment itself does to the value, and what time does when there is no surprise.',
      los: [1, 0], blocks: [
      { h3: 'On a payment date, value has two parts' },
      { p: 'Think of a shop voucher worth $50 a month for a year. On the first of the month you can spend $50 now, and you also still hold the later vouchers. A swap on a settlement date is the same: there is an amount to pay today, plus the value of everything that comes after.' },
      { formula: 'Value on settlement date = Settlement today + Value of later settlements', name: 'Swap value on a payment date' },
      { p: 'Take Larkfield at the end of year 1, in the case where rates rose. It must pay 640.0 today, because MRR for year 1 was 2.90%. The two later payments are worth 885.2. Just before the payment, the swap is worth `−640.0 + 885.2 = 245.2`. Just after, it is worth 885.2. The payment did not make Larkfield richer or poorer. It turned part of the value into cash.' },
      { trap: 'A question may ask for the settlement amount or for the value of the swap. The first uses the MRR set at the start of the period just ended. The second looks only at what lies ahead. In the example, one is minus 640.0 and the other plus 885.2, on the same day.' },
      { h3: 'When rates follow the forwards exactly' },
      { p: 'Now suppose there is no surprise at all. After one year, the one-year rate is exactly the 5.1522% that was implied at the start, and the year after is still priced at 5.5878%. You might expect the swap to be worth zero still. It is not.' },
      { worked: { title: 'Worked example: value after a year with no surprise', setup: 'Discount factors one year on are the old ones, each divided by 0.971817. Amounts in $ thousands.',
        steps: [
          'New factors: `0.924201 ÷ 0.971817 = 0.951003` and `0.875291 ÷ 0.971817 = 0.900675`',
          'Sum: `0.951003 + 0.900675 = 1.851678`',
          'New two-year swap rate: `(1 − 0.900675) ÷ 1.851678 = 5.3641%`',
          'Value to the fixed payer: `40,000 × (0.053641 − 0.045) × 1.851678 = **640.0**`'
        ],
        answer: 'The swap is worth 640.0 to Larkfield, exactly the amount it has just paid out.' } },
      { p: 'This is the lending pattern from the section on off-market forwards. On a rising curve the fixed payer pays more than it gets at first. What it has overpaid does not vanish. It becomes the value of the later payments, which are now all in its favour.' },
      { p: 'So a swap’s value changes for two reasons: **interest rates move**, and **time passes and payments are made**. A swap can have a value above or below zero even when the market did just what the forward rates implied.' },
      { h3: 'Between payment dates' },
      { p: 'Halfway through a period, the floating note is no longer worth par, because its next interest payment was fixed some time ago. That is easy to handle. On the next payment date the note will be worth par again, plus the interest already set. Discount that total back to today.' },
      { worked: { title: 'Worked example: six months into year 2', setup: 'MRR for year 2 was set at 5.35%. Payments are due in 0.5 and 1.5 years. Spot rates now are 5.50% for 0.5 years and 5.80% for 1.5 years. Amounts in $ thousands.',
        steps: [
          'Discount factors: `1 ÷ 1.055^0.5 = 0.973585` and `1 ÷ 1.058^1.5 = 0.918907`',
          'Floating note: next interest is `40,000 × 0.0535 = 2,140`, so it is worth `42,140 × 0.973585 = 41,026.9`',
          'Fixed bond: `1,800 × 0.973585 + 41,800 × 0.918907 = 40,162.8`',
          'Value to the fixed payer: `41,026.9 − 40,162.8 = **864.1**`'
        ],
        answer: 'Larkfield’s swap is worth about $864,100. You are more likely to need this method at Level II, but the idea is the same two bonds.' } },
      { h3: 'Value is also what you stand to lose' },
      { p: 'If the bank failed while the swap was worth 885.2 to Larkfield, Larkfield would have to replace it at the new, higher market rate. Its loss would be about 885.2, not the notional. If the swap had negative value to Larkfield, the bank’s failure would not cost Larkfield anything on this contract. Larkfield is the one who owes, and it would still have to pay.' },
      { p: 'Credit risk in a swap therefore sits with whichever side has the **positive** value at the time, and it can switch from one side to the other.' },
      { key: 'On a payment date the swap’s value is today’s settlement plus the value of the later ones; the value moves with rates and with time, and whoever holds positive value carries the credit risk.' }
    ] },

    { id: 'change-a-loan', h: 'Using a swap to change a loan', q: 'What does Larkfield’s interest bill look like once the swap is in place?',
      link: 'You can now price a swap and value it. Go back to why Larkfield wanted it, and combine the swap with the loan it already has.',
      los: [0, 1], blocks: [
      { h3: 'Floating loan plus pay-fixed swap' },
      { p: 'Larkfield’s lender charges **MRR + 1.60%**. The 1.60% is the credit spread, the extra that this lender wants for the risk of lending to this company. The swap has nothing to do with the lender. Larkfield still owes the loan as before. It just has a second contract running next to it.' },
      { fig: { type: 'flow', title: 'Larkfield’s three interest flows', steps: [['To the lender', 'Pay MRR + 1.60%'], ['From Tern Bank', 'Receive MRR'], ['To Tern Bank', 'Pay 4.50%'], ['Left over', 'Pay 4.50% + 1.60% = 6.10%']] } },
      { formula: 'Cost = (MRR + spread) − MRR + s = s + spread', name: 'Interest cost of a floating loan with a pay-fixed swap' },
      { worked: { title: 'Worked example: the cost in three different worlds', setup: 'Loan of 40,000 at MRR + 1.60%, with a swap to pay 4.50% and receive MRR on 40,000. Amounts in $ thousands.',
        steps: [
          'MRR at 1.00%: loan interest `40,000 × 0.026 = 1,040`. Swap: `40,000 × (0.010 − 0.045) = −1,400`, a payment. Total cost: `1,040 + 1,400 = **2,440**`',
          'MRR at 4.50%: loan interest `40,000 × 0.061 = 2,440`. Swap: `0`. Total cost: `**2,440**`',
          'MRR at 8.00%: loan interest `40,000 × 0.096 = 3,840`. Swap: `40,000 × (0.080 − 0.045) = 1,400`, a receipt. Total cost: `3,840 − 1,400 = **2,440**`'
        ],
        answer: 'The bill is 2,440 a year, or 6.10% of the loan, wherever MRR goes. Larkfield has turned a floating loan into a fixed one without touching the loan.' } },
      { h3: 'What the swap does not do' },
      { list: [
        '**It is not free insurance.** If MRR falls to 1.00%, Larkfield misses the saving. Its cost stays at 6.10%, while a rival with a plain floating loan pays 2.60%.',
        '**It does not fix the credit spread on future loans.** If Larkfield has to borrow again in a year at MRR + 2.50%, the swap does not help with the extra.',
        '**It works only if the terms match.** The notional, the dates and the reference rate of the swap should be those of the loan. If the loan is repaid early, the swap lives on and must be closed at its value on that day.',
        '**It adds a counterparty.** Larkfield now depends on the bank to pay.'
      ] },
      { trap: 'Do not judge the hedge by the swap alone. If rates fall, the swap shows a loss, but the loan costs less by the same amount. The pair still costs 6.10%. A question that calls the swap "a mistake" because it lost value has missed the other half.' },
      { h3: 'The other direction' },
      { p: 'A company with a **fixed-rate** loan that prefers to pay floating does the opposite: it receives fixed and pays MRR. A company that owes 6.00% fixed and receives 4.50% in a swap ends up paying `MRR + 1.50%`. It might do this if its income rises and falls with interest rates, or if it expects rates to fall.' },
      { key: 'A floating-rate borrower who pays fixed in a matching swap ends up with a fixed cost equal to the swap rate plus the loan’s own spread.' }
    ] },

    { id: 'change-a-portfolio', h: 'Using a swap to change a bond portfolio', q: 'Can an investor lock in a rate without selling a single bond?',
      link: 'A borrower used the swap to change what it pays. An investor stands on the other side of a loan, so the same contract, taken the other way round, changes what it earns.',
      los: [0, 1], blocks: [
      { h3: 'From floating income to fixed income' },
      { p: 'Harrowgate Pension Fund, also invented, owns $60 million of three-year floating-rate notes that pay MRR + 0.80%. Its managers expect rates to fall, which would cut its income. Selling the notes and buying fixed-rate bonds would mean finding buyers, paying dealing costs and losing notes it likes. Instead it signs a swap: **receive 4.50% fixed, pay MRR**, on $60 million.' },
      { worked: { title: 'Worked example: the fund’s new income', setup: 'Notes of $60 million paying MRR + 0.80%, plus a swap to receive 4.50% and pay MRR.',
        steps: [
          'From the notes: `MRR + 0.80%`',
          'From the swap: `4.50% − MRR`',
          'Together: `0.80% + 4.50% = **5.30%**`',
          'In dollars: `$60,000,000 × 0.053 = **$3,180,000**` a year'
        ],
        answer: 'The fund’s income is now fixed at 5.30%, whatever MRR does. It gives up the extra income it would have had if rates rose.' } },
      { h3: 'What happens to interest rate risk' },
      { p: 'There is a second effect. A floating-rate note barely changes in price when rates move, because its interest soon adjusts. A fixed-rate bond changes a lot. By receiving fixed, the fund has taken on the behaviour of a fixed-rate bond.' },
      { p: '**Modified duration** measures this. It is the approximate percentage fall in a bond’s value when its yield rises by 1 percentage point (Fixed Income, Learning Module 11). From the two-bond picture, a receive-fixed swap has the duration of the fixed bond it "owns" minus the duration of the floating note it "owes".' },
      { formula: 'Duration of receive-fixed swap = Duration of fixed bond − Duration of floating note', name: 'Swap duration', where: 'A pay-fixed swap has the same duration with a minus sign.' },
      { worked: { title: 'Worked example: the swap’s duration and a fall in rates', setup: 'The fixed leg is a three-year 4.50% bond at par, with a modified duration of 2.749. The floating leg resets in one year, with a modified duration of `1 ÷ 1.029 = 0.972`. All rates then fall by 0.50%. Amounts in $ thousands.',
        steps: [
          'Swap duration: `2.749 − 0.972 = **1.777**`',
          'Estimated gain: `60,000 × 1.777 × 0.005 = **533.1**`',
          'Check by full valuation, with every spot rate 0.50% lower. The fixed bond is worth about 60,832 and the floating note about 60,293, so the gain is about **539**'
        ],
        answer: 'The swap gains roughly $533,000 to $539,000 when rates fall by half a point. The small gap is convexity, which duration leaves out. Notes and swap together have a duration of 2.749, the same as a fixed-rate bond.' } },
      { p: 'The 2.749 comes from the usual shortcut for a bond at par with yearly coupons: `(1 − 1.045^(−3)) ÷ 0.045 = 2.749`.' },
      { h3: 'From fixed to floating' },
      { p: 'A manager who holds fixed-rate bonds and fears that rates will rise can do the reverse: **pay fixed and receive MRR**. The bonds’ fixed coupons are passed on, and MRR comes in. The swap gains when rates rise, which offsets the fall in the bonds. The portfolio’s duration drops without one bond being sold.' },
      { table: { caption: 'Which swap to use', head: ['Who and why', 'Swap', 'Result'], rows: [
        ['Borrower with a floating loan, fears rising rates', 'Pay fixed, receive MRR', 'Fixed cost'],
        ['Borrower with a fixed loan, expects falling rates', 'Receive fixed, pay MRR', 'Floating cost'],
        ['Investor in floating notes, expects falling rates', 'Receive fixed, pay MRR', 'Fixed income, more duration'],
        ['Investor in fixed bonds, fears rising rates', 'Pay fixed, receive MRR', 'Floating income, less duration']
      ] } },
      { tip: 'Find the leg you want to get rid of, and make sure the swap **sends** or **receives** it so that it cancels. A borrower who pays MRR needs to receive MRR. An investor who receives MRR needs to pay MRR.' },
      { trap: '"To raise duration, receive fixed" and "to lower duration, pay fixed" are both right. Many candidates flip them because paying fixed sounds like holding something fixed. Remember that receiving fixed is like owning a fixed bond.' },
      { key: 'Receiving fixed turns floating income into fixed income and adds duration; paying fixed does the reverse and removes duration, with no bonds bought or sold.' }
    ] },

    { id: 'other-swaps', h: 'Other swaps, and the chapter in one view', q: 'Does any of this work for things other than interest rates?',
      link: 'Everything so far used one fixed and one floating interest rate. The same idea, two streams of equal value exchanged over time, stretches to other markets.',
      los: [0, 1], blocks: [
      { h3: 'One idea, other underlyings' },
      { p: 'Nothing in the logic required the floating payment to be interest. Any payment that depends on a market can be exchanged for a fixed one, or for another that varies. The price is always the fixed term that makes both sides equal in value at the start.' },
      { table: { caption: 'The main kinds of swap', head: ['Swap', 'One side pays', 'The other side pays', 'Typical use'], rows: [
        ['Interest rate', 'Fixed rate', 'MRR', 'Change a loan or bond between fixed and floating'],
        ['Currency', 'Interest in one currency', 'Interest in another currency', 'Turn a loan in one currency into another'],
        ['Equity', 'Return on a share or index', 'Fixed rate, MRR or another equity return', 'Gain or shed share exposure without trading shares'],
        ['Commodity', 'Fixed price', 'Market price', 'Fix the cost of fuel or metal'],
        ['Credit default', 'Regular premium', 'Compensation after a credit event', 'Protect against a borrower’s default']
      ] } },
      { h3: 'Three points that set them apart' },
      { p: '**Currency swaps usually exchange principal.** Suppose Larkfield can borrow cheaply in dollars but needs euros for a new ship. It could hand over $11 million, receive €10 million, pay euro interest and receive dollar interest for some years, and then swap the same two amounts back. The principal is in two currencies, so it does not cancel, and it is normally exchanged at the start and again at the end.' },
      { trap: 'If a question asks which swap normally exchanges principal, the answer is the currency swap. In a plain interest rate swap both notionals are the same amount of the same currency, so exchanging them would achieve nothing.' },
      { p: '**Equity swaps can have a negative "floating" payment.** If the index falls by 6% in the period, the side that receives the equity return must pay that 6%, on top of its own fixed or floating payment. An interest payment is rarely negative, but an equity return often is.' },
      { p: '**A credit default swap is a swap in name, but it is a contingent claim.** The protection seller pays only if a credit event happens, much like insurance. It is not a row of forwards. The second chapter of this topic introduced it, and Level II covers its pricing.' },
      { h3: 'The whole life of a swap' },
      { fig: { type: 'flow', title: 'Price stays, value moves', steps: [['Start', 'Price set at 4.50%, value 0'], ['Rates or time move', 'Price still 4.50%, value above or below 0'], ['Each payment date', 'Part of the value is settled in cash'], ['Last payment', 'Value returns to 0 and the swap ends']] } },
      { p: 'Put the two outcomes together. A swap is a series of forward contracts tied to a single rate, so its pieces have value from the start even though the whole does not. That single rate is its price, fixed for life. Its value is the money you would gain or lose by closing it, and that never stands still.' },
      { key: 'All swaps are priced so that both sides are equal in value at the start; currency swaps add an exchange of principal, equity swaps can have negative returns, and a credit default swap is really a contingent claim.' }
    ] }
  ],
  recap: [
    'A plain interest rate swap exchanges a fixed rate for MRR on the same notional, on a series of dates, with only the net difference paid.',
    'Each payment in a swap is like a forward rate agreement for that period, so a swap is like a series of forwards.',
    'The swap uses one fixed rate throughout, so its pieces are off-market forwards: some start with positive value, some with negative value, and they add up to zero.',
    'A swap settles each period at its end with no discounting, while an FRA usually settles at the start of the period and is discounted.',
    'The par swap rate is one minus the last discount factor, divided by the sum of all the discount factors; it is an average of the forward rates weighted by discount factors.',
    'A pay-fixed swap is like owning a floating-rate note and owing a fixed-rate bond; both are worth par at the start.',
    'The price of a swap is its fixed rate, set at the start and never changed; its value is an amount of money that starts at zero and then moves.',
    'After a payment date, the value to the fixed payer is the notional times the new swap rate minus the old one, times the sum of the remaining discount factors.',
    'The fixed payer gains when rates rise, and the fixed receiver gains when rates fall, by equal and opposite amounts.',
    'On a payment date the value is today’s settlement plus the value of the later ones, and it can drift from zero even if rates follow the forwards exactly.',
    'A borrower with a floating loan pays fixed to lock in the swap rate plus its own spread; an investor in floating notes receives fixed to lock in income and add duration.',
    'Currency swaps normally exchange principal, and a credit default swap is a contingent claim despite its name.'
  ],
  formulas: [
    ['Settlement to the fixed payer', 'Net receipt = Notional × (MRR − s) × Period'],
    ['Discount factor', 'DF_i = 1 ÷ (1 + S_i)^i'],
    ['Implied one-year forward rate', '1 + f_i = DF_(i−1) ÷ DF_i'],
    ['Value today of one swap payment to the fixed payer', 'V_i = Notional × (f_i − s) × DF_i'],
    ['Par swap rate', 's = (1 − DF_N) ÷ (DF₁ + DF₂ + ... + DF_N)'],
    ['Value to the fixed payer after a payment', 'V_payer = Notional × (s_new − s_old) × (sum of remaining DFs)'],
    ['Value on a payment date', 'Value on settlement date = Settlement today + Value of later settlements'],
    ['Cost of a floating loan with a pay-fixed swap', 'Cost = s + spread'],
    ['Swap duration', 'Duration of receive-fixed swap = Duration of fixed bond − Duration of floating note']
  ],
  glossary: [
    ['Interest rate swap', 'An agreement to exchange fixed interest for floating interest on the same notional over a series of dates.'],
    ['Market reference rate (MRR)', 'A published short-term rate that sets the floating payments.'],
    ['Notional principal', 'The amount used to work out swap payments; it is not exchanged in an interest rate swap.'],
    ['Swap rate', 'The single fixed rate in a swap; also its price.'],
    ['Par swap rate', 'The fixed rate that makes a swap worth zero at the start, and a fixed-rate bond worth par.'],
    ['Fixed-rate payer', 'The side that pays fixed and receives MRR; it gains when rates rise.'],
    ['Fixed-rate receiver', 'The side that receives fixed and pays MRR; it gains when rates fall.'],
    ['Netting', 'Paying only the difference between the two amounts due on the same date.'],
    ['In arrears', 'Paid at the end of the period that the interest covers.'],
    ['Discount factor', 'The value today of 1 paid at a given future date.'],
    ['Implied forward rate', 'The rate for a future period that can be locked in today from current spot rates.'],
    ['Forward rate agreement (FRA)', 'A forward contract that exchanges a fixed rate for MRR over one future period.'],
    ['Off-market forward', 'A forward whose fixed term differs from the fair one, so its value at the start is not zero.'],
    ['Reset date', 'The date on which the floating rate for the next period is set; a floating-rate note at MRR is worth par on it.'],
    ['Value of a swap', 'The present value of what is still to be received minus what is still to be paid, at today’s rates.'],
    ['Central counterparty', 'A clearing house that stands between the two sides of a contract and collects margin.'],
    ['Currency swap', 'A swap of interest, and normally of principal, in two currencies.'],
    ['Equity swap', 'A swap in which at least one side pays the return on a share, basket or index.']
  ],
  checks: [
    ['40000000*0.0070*0.25', '70,000'], ['40000*0.045', '1,800'], ['40000*0.029', '1,160.0'], ['40000*0.0535', '2,140.0'], ['40000*0.041', '1,640.0'],
    ['40000*(0.029-0.045)', '−640.0'], ['40000*(0.0535-0.045)', '+340.0'], ['40000*(0.041-0.045)', '−160.0'],
    ['1/1.029', '0.971817'], ['1/1.0402**2', '0.924201'], ['1/1.0454**3', '0.875291'], ['1/1.029+1/1.0402**2+1/1.0454**3', '2.771309'],
    ['100*(1.0402**2/1.029-1)', '5.1522'], ['100*(1.0454**3/1.0402**2-1)', '5.5878'],
    ['40000*(0.029-0.045)/1.029', '−622.0'], ['40000*(1.0402**2/1.029-1.045)', '260.9'], ['40000*(1.0402**2/1.029-1.045)/1.0402**2', '241.1'],
    ['40000*(1.0454**3/1.0402**2-1.045)', '435.1'], ['40000*(1.0454**3/1.0402**2-1.045)/1.0454**3', '380.9'],
    ['-40000*0.005*(1/1.029+1/1.0402**2+1/1.0454**3)', '−554.3'],
    ['100*(1.0535-1.0402**2/1.029)', '0.1978'], ['40000*(1.0535-1.0402**2/1.029)', '79.1'], ['40000*(1.0535-1.0402**2/1.029)/1.0535', '75.1'],
    ['1-1/1.0454**3', '0.124709'], ['100*(1-1/1.0454**3)/(1/1.029+1/1.0402**2+1/1.0454**3)', '4.50'],
    ['1-1/1.029', '0.02818'], ['1/1.029-1/1.0402**2', '0.04762'], ['1/1.0402**2-1/1.0454**3', '0.04891'],
    ['0.9890+0.9775+0.9660+0.9545', '3.8870'], ['100*0.0455/3.8870', '1.1706'], ['400*0.0455/3.8870', '4.6823'],
    ['(2.90+4.02+4.54)/3', '3.82'], ['(2.9+5.1522+5.5878)/3', '4.55'],
    ['40000*1.0454**3/1.0402**2', '42,235.1'], ['1800*(1/1.029+1/1.0402**2+1/1.0454**3)', '4,988.4'], ['40000/1.0454**3', '35,011.6'],
    ['1/1.0535', '0.949217'], ['1/1.0571**2', '0.894886'], ['1/1.0535+1/1.0571**2', '1.844103'], ['100*(1-1/1.0571**2)/(1/1.0535+1/1.0571**2)', '5.70'],
    ['40000-(1800/1.0535+41800/1.0571**2)', '885.2'], ['1800/1.0535+41800/1.0571**2', '39,114.8'], ['100*(1.0571**2/1.0535-1)', '6.0712'],
    ['340/1.0535', '322.73'], ['40000*(1.0571**2/1.0535-1.045)', '628.5'], ['40000*(1.0571**2/1.0535-1.045)/1.0571**2', '562.43'],
    ['1/1.03', '0.970874'], ['1/1.0313**2', '0.940221'], ['1/1.03+1/1.0313**2', '1.911095'], ['100*(1-1/1.0313**2)/(1/1.03+1/1.0313**2)', '3.128'],
    ['40000*(0.03128-0.045)', '−548.8'], ['40000-(1800/1.03+41800/1.0313**2)', '−1,048.8'],
    ['885.2-640', '245.2'], ['1.029/1.0402**2', '0.951003'], ['1.029/1.0454**3', '0.900675'],
    ['100*(1-1.029/1.0454**3)/(1.029/1.0402**2+1.029/1.0454**3)', '5.3641'], ['40000-(1800*1.029/1.0402**2+41800*1.029/1.0454**3)', '640.0'],
    ['1.055**-0.5', '0.973585'], ['1.058**-1.5', '0.918907'], ['42140*1.055**-0.5', '41,026.9'], ['1800*1.055**-0.5+41800*1.058**-1.5', '40,162.8'],
    ['42140*1.055**-0.5-1800*1.055**-0.5-41800*1.058**-1.5', '864.1'],
    ['40000*0.026', '1,040'], ['40000*0.061', '2,440'], ['40000*0.096', '3,840'], ['40000*0.026+1400', '2,440'], ['40000*0.096-1400', '2,440'],
    ['60000000*0.053', '3,180,000'], ['(1-1.045**-3)/0.045', '2.749'], ['1/1.029', '0.972'], ['(1-1.045**-3)/0.045-1/1.029', '1.777'],
    ['60000*((1-1.045**-3)/0.045-1/1.029)*0.005', '533.1'],
    ['60000*(0.045*(1/1.024+1/1.0352**2+1/1.0404**3)+1/1.0404**3)', '60,832'], ['60000*1.029/1.024', '60,293'],
    ['60000*(0.045*(1/1.024+1/1.0352**2+1/1.0404**3)+1/1.0404**3)-60000*1.029/1.024', '539']
  ]
});
