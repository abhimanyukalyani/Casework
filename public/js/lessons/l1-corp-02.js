/* Level I Corporate Issuers, Learning Module 2: Investors and Other Stakeholders.
   Original teaching text written for this site. */
LESSON('r1-corp-02', {
  minutes: 80,
  why: 'A company runs on other people’s money, work and goodwill. This chapter shows what each of those people is owed, what they hope for, and where their wishes collide. It starts with the two groups who supply the money, lenders and shareholders, because the difference between a fixed claim and a leftover claim explains most of corporate finance. It then widens to workers, customers, suppliers and governments, and ends with the environmental, social and governance factors that investors study. The next chapter, on corporate governance, takes the conflicts you meet here and shows how they are managed.',
  before: ['r1-corp-01'],
  outcomes: [
    'Compare the financial claims of lenders and shareholders on a company, and what motivates each of them',
    'Describe a company’s stakeholder groups and compare what each of them wants',
    'Describe the environmental, social and governance factors of companies that investors consider'
  ],
  sections: [
    { id: 'who-has-a-stake', h: 'Who has a stake in a company', los: [0, 1], blocks: [
      { p: 'Imagine a friend opens a small bakery. You lend her some money and she promises to pay it back with interest. Your cousin puts in money too, but as a part owner: no promise, just a share of whatever the bakery makes. The baker she hires needs the wages every month, the flour mill wants its invoices paid, the regulars want good bread, and the city wants its taxes. Every one of them cares how the bakery does, but not in the same way.' },
      { def: ['Stakeholder', 'Any person or group with an interest in how a company performs and behaves, because the company affects them, they affect the company, or both.'] },
      { p: 'A large company is the same picture with bigger numbers. Two of its stakeholder groups supply the money, and this chapter begins with them.' },
      { list: [
        '**Lenders** (also called creditors or debtholders) supply **debt**: money that must be repaid, with interest, on agreed dates. A bank that makes a loan is a lender. So is someone who buys the company’s **bonds**, which are loans cut into tradable pieces.',
        '**Shareholders** (also called stockholders or equity owners) supply **equity**: money in exchange for a share of ownership, with no promise of repayment.'
      ] },
      { p: 'The word **investors** covers both. People often say "investor" and picture only a shareholder. In this module, and in the exam, someone holding the company’s bonds is just as much an investor as someone holding its shares.' },
      { h3: 'Meet Fernhill Pumps' },
      { p: 'We will follow one invented company through the chapter. **Fernhill Pumps** casts and assembles water pumps for farms and towns. Its business is worth $100 million today. That value was funded by a loan and by shareholders’ money.' },
      { table: { caption: 'How Fernhill’s $100 million business is funded', head: ['Source of money', 'Amount today', 'What was promised in return'], rows: [
        ['One-year loan', '$60 million', 'Repay $60 million plus 5% interest in one year'],
        ['Shareholders’ equity', '$40 million', 'Nothing fixed: whatever is left after everyone else is paid'],
        ['Total', '$100 million', '']
      ] } },
      { worked: { title: 'Worked example: what the lender is owed', setup: 'The loan is $60 million for one year at 5% interest. How much is due at the end of the year?',
        steps: [
          'Interest: `60 × 0.05 = 3`, so $3 million',
          'Add back the amount borrowed, called the **principal**: `60 + 3 = 63`'
        ],
        answer: 'Fernhill owes its lender **$63 million** in one year, whether the year is wonderful or terrible. That fixed 63 is the most important number in the first half of this chapter.' } },
      { key: 'Stakeholders are everyone with an interest in a company; its investors are of two kinds, lenders with a promised payment and shareholders with a share of ownership.' }
    ] },

    { id: 'lenders-claim', h: 'What lenders are owed', los: [0], blocks: [
      { p: 'A loan is a contract. The company signs it, and the law stands behind it. The contract sets out how much is owed, when, and what happens if the company fails to pay. For this reason a lender’s claim is called a **contractual claim**.' },
      { p: 'Four features follow from that contract.' },
      { list: [
        '**Fixed amounts.** Interest and principal are set by the contract. Even a floating rate loan follows a formula agreed at the start. The lender is not entitled to one dollar more if the company has a record year.',
        '**Fixed dates.** Debt normally has a **maturity**, the date on which the principal is due. After that the relationship is over.',
        '**Priority.** Interest must be paid before shareholders receive anything, and if the company is wound up, lenders are paid before shareholders.',
        '**No vote.** Lenders do not elect the board and have no say in ordinary decisions, as long as the company keeps to the contract.'
      ] },
      { def: ['Default', 'A failure to do what a debt contract requires, most seriously a failure to pay interest or principal on time. It gives lenders legal rights, which can include demanding full repayment, taking pledged assets, or asking a court to start bankruptcy proceedings.'] },
      { p: 'Lenders know that once they hand over the money, they depend on the company behaving sensibly. So they write conditions into the contract. These conditions are called **covenants**. Some say what the company must do, such as deliver accounts on time or insure its buildings. Others say what it must not do, such as borrow beyond a limit or pay out too much in dividends.' },
      { eg: 'When you rent out a flat, the lease says when the rent is due, and it also says no knocking down walls. The second part does not earn you anything. It protects the thing that lets you get paid. Covenants work the same way.' },
      { h3: 'What a lender wants' },
      { p: 'Put yourself in the lender’s chair. The best that can happen is that you receive the $63 million you were promised. Fernhill could double its profits and you would still receive $63 million. But if things go badly you could receive less. With nothing to gain above the promise and something to lose below it, you care about one question: **how likely is it that I will be paid in full and on time?**' },
      { p: 'So lenders like steady and predictable cash flow, modest total borrowing, valuable assets they can claim if things go wrong, and managers who avoid big gambles. They look hard at the downside.' },
      { trap: 'Lenders do not "share in the profits". Interest is a cost the company owes even in a year when it makes a loss. An answer saying that bondholders benefit in proportion to a rise in earnings is wrong. At most, higher earnings make their promised payment safer.' },
      { key: 'Lenders hold a contractual claim to fixed amounts on fixed dates, rank ahead of shareholders and have no vote; their motive is to be repaid in full and on time.' }
    ] },

    { id: 'shareholders-claim', h: 'What shareholders are owed', los: [0], blocks: [
      { p: 'Shareholders are owed nothing in particular. That sounds harsh, but it is the heart of ownership. They receive what remains after workers, suppliers, lenders and governments have been paid. What remains might be a fortune, or it might be zero.' },
      { def: ['Residual claim', 'The right to whatever is left after all other claims have been met. Shareholders are the residual claimants of a company.'] },
      { list: [
        '**No promised payment.** A company may pay **dividends**, which are cash payments to shareholders, or buy back shares. Both are decided by the board. Skipping a dividend is disappointing but is not a default.',
        '**No maturity.** Equity has no repayment date. The company never has to hand the money back. A shareholder who wants cash sells the shares to someone else.',
        '**Last in line.** Shareholders are paid after everyone else, in good times and in a liquidation.',
        '**Votes.** Common shareholders normally elect the board of directors and vote on major matters such as a merger. Control is part of what they get for standing last.',
        '**Limited liability.** The most they can lose is what they put in. Lenders cannot come after a shareholder’s house to cover the company’s debts.'
      ] },
      { p: 'Limited liability was introduced in the previous chapter on organizational forms. Here is why it matters now: it puts a floor under the shareholder’s loss. If Fernhill’s business falls to $50 million when $63 million is due, shareholders do not have to find the missing $13 million. They lose their $40 million, walk away, and the lender carries the shortfall.' },
      { h3: 'What a shareholder wants' },
      { p: 'The shareholder’s position is the mirror image of the lender’s. The loss is capped at 100% of the investment and the gain has no ceiling. So shareholders look hard at the upside: growth in sales and profits, good projects, and a rising share price. They are more willing than lenders to accept risk, as long as the expected reward is high enough.' },
      { p: 'Shareholders also care about the long run in a way that many lenders need not. A lender with a one-year loan needs Fernhill to be healthy for one year. A share is a claim on every future year, so its value depends on profits far into the future.' },
      { h3: 'The two claims side by side' },
      { table: { caption: 'Lenders and shareholders compared', head: ['Feature', 'Lenders (debt)', 'Shareholders (equity)'], rows: [
        ['Type of claim', 'Contractual, fixed', 'Residual, whatever is left'],
        ['Timing', 'Set dates, finite life', 'No set dates, no maturity'],
        ['Payments', 'Interest and principal are required', 'Dividends are at the board’s discretion'],
        ['Priority in liquidation', 'Paid first', 'Paid last'],
        ['Voting rights', 'None in normal times', 'Usually yes, for common shares'],
        ['Best outcome', 'Promised amount, no more', 'No upper limit'],
        ['Worst outcome', 'Loss of the whole amount lent', 'Loss of the whole amount invested'],
        ['Tax for the company', 'Interest is usually deductible', 'Dividends are not'],
        ['Main motive', 'Safety of repayment', 'Growth in value']
      ] } },
      { p: 'Some securities sit between the two columns. **Preference shares** (preferred stock) usually pay a stated dividend and rank ahead of common shares but behind debt, and usually carry no vote. **Convertible bonds** begin life as debt and can be exchanged for shares. Unless a question says otherwise, "shareholder" means a holder of common shares.' },
      { trap: 'Limited liability limits how much shareholders can lose. It does not promise that they get their money back. The worst case for a shareholder is still a loss of 100% of the investment.' },
      { key: 'Shareholders hold the residual claim: no promised payment, no maturity, last in line, but with votes, limited liability and all of the upside.' }
    ] },

    { id: 'order-of-payment', h: 'The order in which people are paid', los: [0], blocks: [
      { p: 'The phrase "whatever is left" becomes clear when you watch the money move. It happens in two settings: every year, through the income statement, and once, at the end, if a company is closed down.' },
      { h3: 'In an ordinary year' },
      { p: 'Fernhill sells $80 million of pumps this year. Its costs are $68 million, which leaves **operating income** of $12 million. Operating income is profit from the business itself, before interest and tax, and is often called EBIT (earnings before interest and taxes). Then comes the lender, then the tax authority, and last the shareholders. The income tax rate is 25%.' },
      { worked: { title: 'Worked example: from operating income to the shareholders', setup: 'Operating income is $12 million, interest is $3 million and the tax rate is 25%. What is left for shareholders?',
        steps: [
          'Lender first: `12 − 3 = 9`, the profit before tax in $ million',
          'Tax authority next: `9 × 0.25 = 2.25`',
          'Shareholders last: `9 − 2.25 = **6.75**`',
          'As a return on the $40 million of equity: `6.75 ÷ 40 = 16.9%`'
        ],
        answer: 'Shareholders are left with **$6.75 million**, called net income. It belongs to them whether it is paid out as a dividend or kept in the business to help it grow.' } },
      { p: 'Now let a weak year arrive. Operating income falls by a third, from $12 million to $8 million. The lender’s $3 million does not change, so all of the bad news passes down the line.' },
      { table: { caption: 'Fernhill in three different years ($ million)', head: ['Line', 'Normal year', 'Weak year', 'Very poor year'], rows: [
        ['Operating income', '12.00', '8.00', '2.00'],
        ['Interest to the lender', '3.00', '3.00', '3.00'],
        ['Profit before tax', '9.00', '5.00', '−1.00'],
        ['Tax at 25%', '2.25', '1.25', '0.00'],
        ['Left for shareholders', '6.75', '3.75', '−1.00']
      ] } },
      { p: 'In the weak year operating income drops 33.3%, but the shareholders’ income drops from 6.75 to 3.75, a fall of 44.4%. In the very poor year the business earns only $2 million and the lender is still owed $3 million. Shareholders absorb the loss. (We assume a loss simply means no tax is due.) **Fixed payments to lenders make the leftovers swing more than the business itself.**' },
      { h3: 'When a company is closed down' },
      { p: 'If a company cannot pay its debts, its assets may be sold and the cash shared out. This is a **liquidation**. The law sets a queue, and the general shape is similar in most countries, though details differ.' },
      { fig: { type: 'flow', title: 'The usual queue in a liquidation: each group waits for the one before it', steps: [
        ['Secured lenders', 'paid from the assets pledged to them'],
        ['Unsecured creditors', 'bondholders, suppliers and others, share what is left'],
        ['Preference shareholders', 'paid only if all creditors are paid'],
        ['Common shareholders', 'receive the remainder, often nothing']
      ], note: 'Local law often gives special places in the queue to liquidation costs, unpaid wages and some taxes.' } },
      { p: 'A **secured** lender has a claim on particular assets, called **collateral**, such as a factory or a fleet of trucks. An **unsecured** lender has only the company’s general promise. A supplier who delivered goods and has not been paid is an unsecured creditor too, so suppliers and bondholders can find themselves standing in the same place in the queue.' },
      { worked: { title: 'Worked example: sharing out the cash', setup: 'Another invented company, Oakridge Tools, is liquidated and its assets fetch $52 million. It owes $25 million to a bank, secured on a factory that sold for more than $25 million. It also owes $30 million to bondholders and $10 million to suppliers, both unsecured and ranking equally. There are no preference shares.',
        steps: [
          'The secured bank is paid in full: 25. Cash left: `52 − 25 = 27`',
          'Total unsecured claims: `30 + 10 = 40`',
          'There is not enough for everyone, so each unsecured creditor receives the same fraction: `27 ÷ 40 = 67.5%`',
          'Bondholders receive `30 × 0.675 = **20.25**` and suppliers receive `10 × 0.675 = **6.75**`',
          'Cash left for shareholders: `27 − 20.25 − 6.75 = 0`'
        ],
        answer: 'The bank recovers 100%, bondholders and suppliers 67.5%, and shareholders nothing. Place in the queue mattered more than the size of the claim.' } },
      { trap: 'Bondholders are not always paid ahead of suppliers. "Debt before equity" is safe. But among creditors, rank depends on security and on the contracts: a secured bank comes ahead of an ordinary bond, and an ordinary bond often ranks level with unpaid suppliers.' },
      { key: 'Lenders are paid before shareholders both each year and in a liquidation, so shareholders absorb changes in the company’s fortunes first.' }
    ] },

    { id: 'payoffs', h: 'Payoff diagrams for lender and shareholder', los: [0], blocks: [
      { p: 'We can now draw the two claims. Suppose that at the end of the year Fernhill’s whole business is sold for some amount, `V`. We do not know `V` today. The loan is due on the same day. How much does each side walk away with? That amount is called the **payoff**.' },
      { list: [
        '**If the business is worth at least 63**, the lender is paid 63 in full and the shareholders keep the rest.',
        '**If the business is worth less than 63**, the lender takes everything there is, and the shareholders receive zero. Limited liability stops it from going below zero.'
      ] },
      { formula: 'Lender payoff = min(V, D); Shareholder payoff = max(V − D, 0)', name: 'Payoffs when the debt falls due', vars: [['V', 'value of the whole company on that date'], ['D', 'amount owed to lenders, principal plus interest']], where: 'Min means the smaller of the two and max the larger. The two payoffs always add up to `V`.' },
      { worked: { title: 'Worked example: three endings for Fernhill', setup: 'The amount due is `D = 63` ($ million). Find both payoffs if the business turns out to be worth 140, 105 or 50.',
        steps: [
          '`V = 140`: the lender receives `min(140, 63) = 63`; the shareholders receive `140 − 63 = **77**`',
          '`V = 105`: the lender receives 63; the shareholders receive `105 − 63 = **42**`',
          '`V = 50`: the lender receives `min(50, 63) = **50**`; the shareholders receive `max(50 − 63, 0) = 0`'
        ],
        answer: 'From 105 to 140 the shareholders gain every extra dollar and the lender gains none. At 50 the shareholders are wiped out and the lender is short by 13.' } },
      { fig: { type: 'line', title: 'The lender’s payoff flattens at 63 and the shareholders’ payoff starts there', x: 'Company value at year end ($ million)', y: 'Payoff ($ million)', xTicks: [0, 63, 105, 150], series: [{ name: 'Lender', pts: [[0, 0], [63, 63], [150, 63]] }, { name: 'Shareholders', pts: [[0, 0], [63, 0], [150, 87]], dash: true }], note: 'At any value the two lines add up to the value of the company.' } },
      { p: 'Read the picture slowly, because it holds most of this chapter. The **lender’s line** climbs and then goes flat: limited gain, real loss. The **shareholders’ line** lies flat at zero and then climbs without end: limited loss, unlimited gain. The bend in both lines comes at 63, the amount owed.' },
      { h3: 'How far can the business fall before the lender is hurt?' },
      { p: 'The business is worth 100 today and the lender is safe down to 63. So value can fall by `(100 − 63) ÷ 100 = 37%` before the lender loses anything. That gap is the shareholders’ money acting as a cushion. The more equity below them, the safer the lenders are.' },
      { tip: 'You will meet these shapes again in the derivatives chapters. The shareholders’ line has the shape of a call option on the company, with the debt as the exercise price. You do not need options here, but noticing the match will help you later.' },
      { trap: 'A payoff is not a profit. At a value of 100 the shareholders receive 37, a positive payoff, but they put in 40, so they have lost 3. Check whether the question asks for the amount received or the gain on the amount invested.' },
      { key: 'Lenders receive the smaller of the company’s value and the debt due; shareholders receive the value above the debt, or zero.' }
    ] },

    { id: 'risk-and-return', h: 'Risk and return for each side', los: [0], blocks: [
      { p: 'Payoffs become returns when we divide by the money put in. The lender put in 60 and the shareholders put in 40. The table also shows the return on the business as a whole, which is what an owner with no debt would earn.' },
      { formula: 'Return = (Payoff − Amount invested) ÷ Amount invested', name: 'Return on a claim', vars: [['Payoff', 'cash received at the end of the year'], ['Amount invested', 'cash put in today: 60 for the lender, 40 for the shareholders']] },
      { table: { caption: 'Returns over the year for each possible company value ($ million)', head: ['Value at year end', 'Return on the whole business', 'Lender payoff', 'Lender return', 'Shareholder payoff', 'Shareholder return'], rows: [
        ['140', '40.0%', '63', '5.0%', '77', '92.5%'],
        ['105', '5.0%', '63', '5.0%', '42', '5.0%'],
        ['100', '0.0%', '63', '5.0%', '37', '−7.5%'],
        ['63', '−37.0%', '63', '5.0%', '0', '−100.0%'],
        ['50', '−50.0%', '50', '−16.7%', '0', '−100.0%']
      ] } },
      { p: 'Look at the row for 105. The business earned 5%, exactly the rate on the loan, and all three returns match. Above that row, shareholders earn more than the business; below it, they earn less. Borrowing at a fixed cost magnifies the shareholders’ result in both directions. This effect is called **financial leverage**.' },
      { eg: 'You buy a flat for 100 with 60 borrowed and 40 of your own. If the price rises to 120, your own stake has grown by half before interest, though the flat rose by only a fifth. If the price falls to 80, you have lost half of your money. The lender’s position is the same in both cases.' },
      { h3: 'Promised return and expected return' },
      { p: 'The lender was promised 5%. Does that mean the lender should expect 5%? Not if there is any chance of default. The promised return is the best case. The **expected return** is the average over all cases, weighted by how likely each one is, and it includes the bad ones.' },
      { worked: { title: 'Worked example: expected returns on both claims', setup: 'Suppose the year ends well (value 140) with probability 30%, normally (105) with probability 60%, and badly (50) with probability 10%.',
        steps: [
          'Expected value of the business: `0.30 × 140 + 0.60 × 105 + 0.10 × 50 = 110`, a return of 10.0% on 100',
          'Expected lender payoff: `0.90 × 63 + 0.10 × 50 = 61.7`',
          'Expected lender return: `61.7 ÷ 60 − 1 = **2.83%**`, below the promised 5%',
          'Expected shareholder payoff: `0.30 × 77 + 0.60 × 42 + 0.10 × 0 = 48.3`',
          'Expected shareholder return: `48.3 ÷ 40 − 1 = **20.75%**`',
          'Check the split: `61.7 + 48.3 = 110`, the whole expected value'
        ],
        answer: 'Shareholders expect far more than the lender, 20.75% against 2.83%. They also face a range from a gain of 92.5% to a loss of 100%, while the lender’s range runs from a gain of 5% to a loss of 16.7%.' } },
      { p: 'The numbers are invented, and a real lender facing a 10% chance of default would probably ask for more than 5%. The pattern is general. **Shareholders take more risk, so they require a higher expected return than lenders do from the same company.**' },
      { table: { caption: 'Risk and return from each investor’s side', head: ['Question', 'Lender', 'Shareholder'], rows: [
        ['Highest possible return', 'The promised rate', 'No limit'],
        ['Lowest possible return', '−100%', '−100%'],
        ['Chance of losing money', 'Lower: protected by the equity cushion', 'Higher: takes the first loss'],
        ['Expected return', 'Lower', 'Higher'],
        ['Effect of more debt in the company', 'More risk and usually a higher rate asked', 'More risk and a higher return required']
      ] } },
      { trap: 'Both investors can lose everything, so "a lender’s maximum loss is smaller, in percentage terms, than a shareholder’s" is false. What differs is the likelihood of loss and the size of the possible gain.' },
      { key: 'Shareholders bear more risk and expect a higher return; lenders expect less than the promised rate whenever default is possible.' }
    ] },

    { id: 'issuer-view', h: 'The issuer’s side: what debt and equity cost the company', los: [0], blocks: [
      { p: 'Every claim looks different from the other side of the table. A company that raises money by selling securities is called an **issuer**. What is a return to the investor is a cost to the issuer, and what is safe for the investor tends to be a burden for the issuer.' },
      { list: [
        '**Debt is the cheaper source.** Lenders take less risk, so they accept a lower return.',
        '**Debt is usually cheaper still after tax.** In most countries interest is deducted before income tax is worked out, and dividends are not.',
        '**Debt is the riskier source for the company.** Interest and principal are owed in bad years too. Missing them is a default, and it can cost the owners the company.',
        '**Debt leaves ownership alone.** Lenders receive no votes and no share of the growth.'
      ] },
      { worked: { title: 'Worked example: the tax saving on interest', setup: 'Fernhill pays $3 million of interest a year on its $60 million loan. Its tax rate is 25%. What does the interest really cost?',
        steps: [
          'Taxable profit is lower by 3, so tax is lower by `3 × 0.25 = 0.75`',
          'Cost after tax: `3 − 0.75 = 2.25`',
          'As a rate: `2.25 ÷ 60 = **3.75%**`, the same as `5% × (1 − 0.25)`'
        ],
        answer: 'The lender earns 5% but the loan costs Fernhill 3.75% after tax. If Fernhill paid $3 million of dividends instead, there would be no such saving. The saving needs a taxable profit: in a year with a loss there is no tax to reduce.' } },
      { p: 'Equity is the opposite. It is **dearer**, because shareholders need a higher expected return. New shares also **dilute** the existing owners: with more shares in issue, each old share is a smaller slice of the profits and the votes. In exchange, equity is **safer for the company**. No payment is ever compulsory and the money never has to be returned.' },
      { fig: { type: 'sides', title: 'The same two securities, seen by the company that issues them', left: ['Issuing debt', ['Lower cost, and interest is usually tax deductible', 'Payments are compulsory', 'Must be repaid or refinanced at maturity', 'No votes given away', 'Raises the risk of default']], right: ['Issuing equity', ['Higher required return, no tax deduction', 'Payments are optional', 'Never has to be repaid', 'Dilutes ownership and votes', 'Adds to the cushion against losses']] } },
      { trap: 'Words flip when the viewpoint flips. For the investor, debt is the lower risk choice. For the issuer, debt is the higher risk choice. Read who the question is asking about before you choose.' },
      { p: 'How much of each to use is a decision about capital structure, and it has its own chapter later in this subject. All you need here is the trade-off: cheap but demanding, or expensive but patient.' },
      { key: 'For the issuer, debt costs less but adds risk because payments are compulsory; equity costs more but never forces a payment.' }
    ] },

    { id: 'lender-shareholder-conflicts', h: 'Where lenders and shareholders pull apart', los: [0, 1], blocks: [
      { p: 'Shareholders choose the board, the board chooses the managers, and the managers run the company. Lenders have no vote. So lenders worry that decisions will be made that help shareholders at their expense. The payoff diagram tells you exactly which decisions those are.' },
      { h3: 'Conflict 1: how much risk to take' },
      { p: 'Suppose a hard year has left Fernhill’s business worth much less, and the $63 million is due in twelve months. Managers can follow a safe plan or gamble on a new market.' },
      { worked: { title: 'Worked example: a bad gamble that shareholders like', setup: 'Safe plan: the company will be worth 70 for certain. Gamble: a 50% chance of 120 and a 50% chance of 10. The debt due is 63 (all in $ million).',
        steps: [
          'Safe plan: the lender receives 63 and the shareholders receive `70 − 63 = 7`',
          'Expected company value under the gamble: `0.5 × 120 + 0.5 × 10 = 65`, which is 5 less than the safe plan',
          'Expected lender payoff under the gamble: `0.5 × 63 + 0.5 × 10 = 36.5`, a loss of 26.5 against the safe plan',
          'Expected shareholder payoff under the gamble: `0.5 × (120 − 63) + 0.5 × 0 = 28.5`, a gain of 21.5',
          'Add the changes: `21.5 − 26.5 = **−5**`'
        ],
        answer: 'The gamble destroys 5 of value, yet shareholders prefer it: 28.5 beats 7. If it works they keep the gain, and if it fails the lender takes the loss. This is sometimes called **risk shifting** or asset substitution, and it is strongest when a company is close to default.' } },
      { h3: 'Conflict 2: paying cash out to shareholders' },
      { p: 'Go back to the healthy Fernhill, worth 100. If it sells assets and pays a dividend of 30, the shareholders have the 30 in their pockets. The business is now worth 70 and still owes 63. Before the dividend, value could fall 37% before the lender was hurt. Now it can fall only `(70 − 63) ÷ 70 = 10%`. The lender did nothing, received nothing and is suddenly much less safe.' },
      { h3: 'Conflict 3: borrowing more' },
      { p: 'New debt that ranks equally with old debt has to share the same assets if things go wrong. Suppose Fernhill borrowed another 30 at 5%, so that a further 31.5 falls due, and paid the money straight out to shareholders. If the business then ended the year worth 50, the first lender would have to share it.' },
      { table: { caption: 'Who receives what if the business ends the year worth $50 million', head: ['Case', 'First lender is owed', 'All debt due', 'First lender receives'], rows: [
        ['Original loan only', '63', '63', '50.0'],
        ['With 30 of new, equal-ranking debt', '63', '94.5', '33.3']
      ] } },
      { p: 'The first lender’s share is `63 ÷ 94.5`, or two thirds, of whatever is there: `50 × 63 ÷ 94.5 = 33.3`. More debt has **diluted** the lender’s claim.' },
      { h3: 'How lenders protect themselves, and why shareholders go along' },
      { list: [
        '**Covenants** limit new borrowing, dividends and asset sales.',
        '**Collateral** gives a first claim on named assets.',
        '**Price** reflects the risk: a higher interest rate if the lender expects trouble.',
        '**Shorter loans** let the lender look again soon and refuse to renew.'
      ] },
      { p: 'The conflict runs the other way as well. If lenders had their way, a company might turn down a sensible but risky project, because lenders share in none of the gain. Covenants that are too tight can choke growth. Shareholders accept reasonable covenants because, without them, lenders would charge more or not lend at all.' },
      { trap: 'Not every risky decision hurts lenders. The conflict bites when there is little equity beneath the debt. For a company with hardly any borrowing, both sides want much the same thing: a healthy business.' },
      { key: 'Shareholders may favour more risk, more borrowing and bigger payouts than lenders want, because shareholders keep the gains and lenders share the losses.' }
    ] },

    { id: 'inside-stakeholders', h: 'Stakeholders close to the company: investors, board and managers', los: [1], blocks: [
      { p: 'Now we widen the circle. For each group, ask the same three questions: what do they give the company, what do they want back, and what could go wrong for them? Even within "lenders" and "shareholders" there are different kinds of people with different wishes.' },
      { h3: 'Private lenders and public bondholders' },
      { p: '**Private lenders** are banks and other institutions that lend directly and usually hold the loan. They often know the managers, see detailed private figures and lend to the company again and again. If the company hits trouble, there is one lender, or a small group, to talk to, and changing the terms may suit everyone better than forcing a default.' },
      { p: '**Public bondholders** may number in the thousands. They rely on published accounts, credit ratings and the bond contract. They rarely speak to managers, and it is hard to get them all to agree to a change. Many simply sell if they grow worried. So the same company may find its bank flexible and its bondholders distant, although both are lenders with the same basic motive.' },
      { h3: 'Different kinds of shareholder' },
      { list: [
        '**Institutions**, such as pension funds and asset managers, hold large stakes for other people and have the staff and votes to press for change.',
        '**Individuals** usually own small stakes, seldom vote, and sell if they are unhappy.',
        '**Controlling shareholders**, such as a founding family, a parent company or a state, hold enough votes to decide matters. They may care about control, family name or national policy as well as return.',
        '**Short-term and long-term holders** may disagree about whether to spend cash on research or return it now.'
      ] },
      { p: 'A shareholder without control is a **minority shareholder**. Their worry is that the controlling owner will run the company for its own benefit, for instance by having it buy from the owner’s other businesses at generous prices.' },
      { h3: 'The board of directors' },
      { p: 'Shareholders cannot run a large company themselves, so they elect a **board of directors** to look after their interests. The board hires, pays and if necessary replaces the chief executive, approves strategy and big spending, and watches over reporting and risk. Some directors also work for the company (**inside** or executive directors). Others have no material link to it beyond their seat (**independent** directors) and are expected to judge more freely.' },
      { p: 'In some countries there is one board containing both kinds of director, a **one-tier** structure. In others, a **supervisory board** oversees a separate **management board**, a **two-tier** structure, and employees may elect some of the supervisory members. Directors want the company to do well, and they also have their own reputations and legal duties to protect.' },
      { h3: 'Managers' },
      { p: '**Managers** run the business from day to day. They supply skill and effort, and want pay, job security, status and interesting work. Their fortunes are tied to one company: job, bonus and often shares. A shareholder with a hundred holdings can shrug off one failure, while a manager cannot. That can make managers more cautious than shareholders would like, or keen to build a larger empire because bigger companies pay more.' },
      { eg: 'A manager is like someone hired to drive your car while you sit in the back. Most drive well. But the driver knows more about the road than you do, and may care more about their own comfort than about your fuel bill.' },
      { tip: 'When one party acts for another and their interests differ, you have a **principal-agent** relationship. Shareholders and managers are the classic case. The next chapter, on corporate governance, covers it in full, with the tools used to manage it.' },
      { key: 'Bank lenders and bondholders, controlling and minority owners, directors and managers all sit close to the company but differ in information, power and horizon.' }
    ] },

    { id: 'wider-stakeholders', h: 'Employees, customers, suppliers and governments', los: [1], blocks: [
      { p: 'Look again at Fernhill’s normal year. Shareholders got $6.75 million, but where did the rest of the $80 million of sales go? Following the money shows how many people depend on the same company.' },
      { fig: { type: 'bars', title: 'Where Fernhill’s $80 million of sales goes ($ million)', unit: '$', dp: 2, items: [
        ['Suppliers', 38, 'materials, parts and services'],
        ['Employees and managers', 26, 'wages, bonuses and benefits'],
        ['Kept to replace worn-out equipment', 4, 'depreciation'],
        ['Lender', 3, 'interest'],
        ['Government', 2.25, 'income tax'],
        ['Shareholders', 6.75, 'the remainder']
      ] } },
      { p: 'The pieces add up: `38 + 26 + 4 + 3 + 2.25 + 6.75 = 80`. The first three are the $68 million of costs we met earlier. Customers do not appear as a slice, because they are the source of the whole amount.' },
      { h3: 'Employees' },
      { p: '**Employees** provide work and know-how. They want fair and reliable pay, safe conditions, job security, and a chance to develop. Like lenders, they prefer the company to be stable. A worker cannot spread working hours over fifty employers the way an investor spreads money, so a failure hits hard: wages, and sometimes part of a pension, can disappear together. In some firms employees also own shares, or are represented by a **labour union**, which bargains for them as a group.' },
      { h3: 'Customers' },
      { p: '**Customers** give the company its revenue. They want a product that works, is safe, is fairly priced and will be supported after the sale. Someone who buys a sandwich hardly cares whether the shop will exist in ten years. A town that buys Fernhill’s pumps cares a great deal, because it needs spare parts and repairs. The longer the relationship and the harder it is to switch, the more a customer cares about the company’s survival.' },
      { h3: 'Suppliers' },
      { p: '**Suppliers** provide materials and services. They want to be paid in full and on time, and they hope for repeat orders. Suppliers who deliver now and are paid later are lending to the company, so they are short-term creditors as well as business partners.' },
      { eg: 'Fernhill buys $38 million of supplies a year. If it takes 30 extra days to pay, it holds on to about `38 × 30 ÷ 365 = 3.12`, or $3.12 million, of its suppliers’ cash. That is helpful for Fernhill and painful for a small foundry that must pay its own workers on Friday. One stakeholder’s gain is another’s cost.' },
      { h3: 'Governments, regulators and communities' },
      { p: '**Governments** supply roads, courts, schooling and rules that let business happen. They want taxes, employment, and obedience to the law. They also act for the public: people who breathe the air near a factory have an interest in it even if they never trade with it. **Regulators** can fine a company, limit what it does or withdraw its licence. Some governments are shareholders or customers too.' },
      { table: { caption: 'What each stakeholder group gives, wants and fears', head: ['Group', 'Gives the company', 'Wants most', 'Main fear'], rows: [
        ['Lenders', 'Debt money', 'Payment in full and on time', 'Too much risk or borrowing'],
        ['Shareholders', 'Equity money', 'Growth in the value of their shares', 'Managers wasting their money'],
        ['Board', 'Oversight', 'Sound strategy and a good name', 'Missing a serious problem'],
        ['Managers', 'Leadership', 'Pay, security, reputation', 'Losing the job'],
        ['Employees', 'Work and skill', 'Fair pay, safety, job security', 'Layoffs and unsafe work'],
        ['Customers', 'Revenue', 'Good, safe product at a fair price', 'Faulty goods, lost support'],
        ['Suppliers', 'Materials, services, trade credit', 'Prompt payment, repeat orders', 'Late payment, sudden loss of orders'],
        ['Governments and communities', 'Laws, services, permission to operate', 'Taxes, jobs, lawful and clean behaviour', 'Tax avoidance, pollution, sudden closure']
      ] } },
      { trap: 'Do not sort stakeholders into "for profit" and "against profit". Employees, suppliers and customers with long relationships all lose if the company fails. Their interests overlap on survival and differ on how the gains are shared and how much risk is taken.' },
      { p: 'A useful way to compare the groups is to ask who gains from extra success. Shareholders do, without limit. Managers with bonuses or share awards do, in part. Lenders, suppliers and most employees have mainly fixed claims, so they gain little beyond greater safety. **Groups with fixed claims tend to prefer stability; groups with a share of the upside tend to accept risk.**' },
      { key: 'Employees want security, customers value and support, suppliers prompt payment, governments taxes and lawful behaviour; all prefer survival, but not the same split of the gains.' }
    ] },

    { id: 'shareholder-stakeholder-theory', h: 'Whose interests come first? Two theories', los: [1], blocks: [
      { p: 'When groups want different things, someone has to decide who counts for how much. Two schools of thought give different answers.' },
      { def: ['Shareholder theory', 'The view that the main duty of a company’s managers is to maximise the value belonging to its shareholders, within the law. Other groups’ interests matter to the extent that they affect that value.'] },
      { def: ['Stakeholder theory', 'The view that a company should weigh the interests of all its stakeholders, not only its shareholders, when it sets its goals and makes decisions.'] },
      { p: 'Shareholder theory does not say "ignore everyone else". A company that cheats its customers will not have them for long, so looking after others is often good for shareholders. The difference is why you do it. In shareholder theory, treating workers well is a **means** to higher value. In stakeholder theory, it is part of the **goal**.' },
      { worked: { title: 'Worked example: closing a plant', setup: 'Fernhill could close an old plant and move the work elsewhere. In today’s money, shareholders would gain $8 million. The workers would lose $5 million in wages beyond what they could earn elsewhere, and local shops and services would lose $4 million. Everything is legal.',
        steps: [
          'Shareholder theory looks at the gain to shareholders: `+8`. That is positive, so close the plant.',
          'Stakeholder theory weighs all the effects. If each dollar counts equally: `8 − 5 − 4 = −1`. The change makes the whole group worse off.',
          'Now suppose the closure also damages Fernhill’s name with town councils, and lost orders cost shareholders 9. The shareholders’ own total becomes `8 − 9 = **−1**`'
        ],
        answer: 'On the first set of numbers the two theories disagree. Once long-run effects on the business are counted, they agree. Many real disputes are less about whose interests matter than about how far ahead one looks.' } },
      { fig: { type: 'sides', title: 'Two views of what a company is for', left: ['Shareholder theory', ['One goal: value for the owners', 'Others are protected by contracts and law', 'Easy to measure: did value rise?', 'Risk: harm to others that the law does not catch']], right: ['Stakeholder theory', ['Several goals, held in balance', 'Others’ interests count in themselves', 'Harder to measure and to trade off', 'Risk: managers can excuse any result']] } },
      { h3: 'The difficulties with each' },
      { p: 'The case **for shareholder theory** is clarity. Lenders, workers and suppliers have contracts and laws to protect them. Shareholders have only the leftovers, so they need managers to act for them. A single goal also makes managers easier to judge. The case **against** is that contracts and laws are never complete, and a narrow or short-term reading can push costs on to people who had no say.' },
      { p: 'The case **for stakeholder theory** is that it takes those costs seriously. The practical objections are real, though.' },
      { list: [
        '**Several goals at once.** If higher wages mean higher prices, which stakeholder wins? The theory gives no formula.',
        '**Hard to measure.** Profit is reported every quarter. Community goodwill is not.',
        '**Weak accountability.** A manager answerable to everyone can always point to someone who benefited.',
        '**Competition.** A company that takes on costs its rivals avoid may lose business to them, unless customers or rules reward it.'
      ] },
      { p: 'Practice lies between the two and differs by country. In some legal systems directors’ duties run mainly to the company and its shareholders. In others the interests of employees and creditors carry more formal weight. Many companies now describe their purpose in wider terms while still answering to shareholders’ votes.' },
      { trap: 'Shareholder theory still requires obeying the law and honouring contracts. An option saying that under it managers may "disregard legal obligations to other groups" is wrong. So is one saying that stakeholder theory ignores shareholders: they are one of the stakeholders.' },
      { key: 'Shareholder theory puts owners’ value first within the law; stakeholder theory balances all groups, which is broader but harder to measure and enforce.' }
    ] },

    { id: 'esg-why', h: 'What ESG means and why investors look at it', los: [2], blocks: [
      { p: 'Investors have always studied sales, costs and debts. But some of the largest losses in company history came from things that were not a line in the accounts beforehand: a spill, a faulty product, a board that asked no questions. **ESG** is a label for three families of such factors.' },
      { list: [
        '**Environmental (E):** how the company affects the natural world and is affected by it.',
        '**Social (S):** how it treats people: employees, customers, workers at its suppliers, communities.',
        '**Governance (G):** how it is directed and controlled, and whether owners are treated fairly.'
      ] },
      { p: 'You can see the link to the first part of the chapter. Social factors are about how well a company treats many of its stakeholders. Governance factors are about whether shareholders and lenders can trust those in charge. Governance has been part of company analysis for a very long time. Environmental and social factors have been examined in a systematic way more recently.' },
      { h3: 'Costs that used to fall on others' },
      { def: ['Negative externality', 'A cost that an activity imposes on people outside it and that the producer does not pay for, such as the harm done to a river by a factory’s waste water.'] },
      { p: 'If Fernhill’s foundry emits smoke and nobody charges for it, the cost lands on the neighbours and the accounts look fine. When a government later taxes the smoke, or a court orders compensation, the cost moves inside the company. Economists say that the externality has been **internalised**. Much of ESG analysis is asking which costs now carried by others may one day be carried by this company.' },
      { h3: 'Why the attention has grown' },
      { list: [
        '**Money at stake.** Investors have seen environmental, social and governance failures destroy value.',
        '**Rules.** Many governments have tightened rules on emissions, working conditions and disclosure, so that ignoring these matters costs more.',
        '**Clients.** Some savers want their money managed with these factors in mind, for reasons of return, values or both.',
        '**Better information.** More companies publish data, though quality still varies.'
      ] },
      { h3: 'Material or not material' },
      { p: 'No analyst can study every issue for every company. The filter is **materiality**. An ESG factor is **material** if it could reasonably be expected to have a meaningful effect on the company’s financial results, its value or its ability to pay its debts. What is material depends mostly on the industry.' },
      { table: { caption: 'The same factor can matter greatly in one industry and little in another', head: ['Industry', 'Usually material', 'Usually less material'], rows: [
        ['Electricity from coal', 'Carbon emissions, early plant closure', 'Customer data privacy'],
        ['Online payments', 'Data privacy and security', 'Water use'],
        ['Clothing brands', 'Working conditions at suppliers', 'Emissions from its own offices'],
        ['Mining', 'Worker safety, waste, relations with local communities', 'Product labelling'],
        ['Banking', 'Governance, risk control, treatment of borrowers', 'Emissions from its branches']
      ] } },
      { p: 'Some users of company reports take a wider view and also ask how the company affects the world, whether or not that comes back to hurt its finances. That wider idea is often called **impact materiality**, and using both tests together is called **double materiality**. In this chapter, "material" means material to investors.' },
      { trap: 'Material does not mean "important to society". A factor can matter a great deal to the public and still have little effect on one company’s value. Exam questions on materiality turn on whether the factor affects that company’s financial results or risk.' },
      { key: 'ESG factors matter to investors when they are material: likely to affect the company’s results, value or ability to pay, which depends mainly on its industry.' }
    ] },

    { id: 'environmental-factors', h: 'Environmental factors', los: [2], blocks: [
      { p: 'Environmental factors include climate change, air and water pollution, waste, water use, and damage to land and wildlife. Climate gets the most attention, and its risks come in two kinds that the exam expects you to separate.' },
      { def: ['Physical risk', 'The risk of loss from the physical effects of a changing climate. It can be sudden, such as a flood or storm that closes a factory, or gradual, such as rising seas or falling crop yields.'] },
      { p: 'Physical risk is the easier one to picture. The other kind can hurt a company even where the weather never changes, because laws and customers do.' },
      { def: ['Transition risk', 'The risk of loss from the move to a lower-carbon economy: new laws, taxes, technologies and customer tastes that make some products or assets less valuable.'] },
      { eg: 'A beach hotel damaged by a stronger storm has met physical risk. A maker of petrol engines whose buyers switch to electric cars has met transition risk. Nothing fell on the engine maker. The world around it changed.' },
      { h3: 'Stranded assets' },
      { p: 'Transition risk can leave a company with assets that no longer earn what was expected. These are called **stranded assets**: assets that lose value, or become unusable, well before the end of the life their owner planned for. Coal reserves that may never be dug up are the usual example.' },
      { worked: { title: 'Worked example: a plant that closes early', setup: 'A power company, invented, has a coal plant carried in its accounts at $18 million. It is being written down evenly over its remaining 15 years. A new law will close such plants in 5 years, with no resale value. How much value is stranded?',
        steps: [
          'Yearly write-down: `18 ÷ 15 = 1.2`',
          'Written down over the next 5 years: `5 × 1.2 = 6`',
          'Value still in the accounts when it closes: `18 − 6 = **12**`'
        ],
        answer: '$12 million of the asset will never be recovered through use on the old schedule. In practice the accounts would be adjusted when the law is passed, and investors would mark down the shares as soon as they saw it coming.' } },
      { h3: 'Costs, liabilities and opportunities' },
      { list: [
        '**Running costs:** energy, water, waste handling, carbon taxes or permits.',
        '**One-off liabilities:** cleaning up a spill, fines, compensation, restoring a mine site.',
        '**Lost revenue:** a closed site, a lost licence, customers who leave.',
        '**Capital spending:** money needed to meet new standards.',
        '**Opportunities:** lower energy bills, products that help others cut emissions, new markets. For Fernhill, a pump that uses less power may sell better as electricity gets dearer.'
      ] },
      { p: 'A long delay does not make a liability disappear, but it does make it easy to overlook. The amount to compare with today’s value is its **present value**, the idea from the time value of money chapters.' },
      { worked: { title: 'Worked example: a clean-up bill twenty years away', setup: 'A quarry owner must restore its site in 20 years at a cost of $40 million. An analyst uses a discount rate of 8%. What is the obligation worth today?',
        steps: [
          'Growth factor over 20 years: `1.08^20 = 4.6610`',
          'Present value: `40 ÷ 4.6610 = **8.58**`',
          'With a BA II Plus: N is 20, I/Y is 8, PMT is 0 and FV is −40. Press CPT then PV and it shows 8.58'
        ],
        answer: 'The far-off bill reduces the company’s value by about $8.58 million today. It should be counted even if management talks only about this year’s profit. A lower discount rate would make it larger.' } },
      { trap: 'A new carbon tax is a transition risk, not a physical risk, even though the reason for the tax is climate. Sort by what does the damage: weather and nature are physical; policy, technology and tastes are transition.' },
      { key: 'Environmental factors bring physical risk from nature and transition risk from policy, technology and demand; both can create costs, liabilities and stranded assets.' }
    ] },

    { id: 'social-governance-factors', h: 'Social and governance factors', los: [2], blocks: [
      { h3: 'Social factors' },
      { p: 'Social factors are about people and relationships. They are often harder to measure than tonnes of carbon, and yet they reach the accounts by familiar routes: revenue, costs, fines and reputation.' },
      { table: { caption: 'Social factors and how they reach the numbers', head: ['Factor', 'What to look at', 'How it can hurt investors'], rows: [
        ['Employee relations', 'Staff turnover, pay disputes, training', 'Strikes, hiring costs, lost output'],
        ['Health and safety', 'Accident rates, safety spending', 'Shutdowns, claims, higher insurance'],
        ['Product safety and quality', 'Recalls, complaints, lawsuits', 'Refunds, legal costs, lost customers'],
        ['Data privacy and security', 'Past breaches, controls', 'Fines and lost trust'],
        ['Supply chain labour', 'Checks on suppliers’ factories', 'Boycotts, import bans, disrupted supply'],
        ['Community relations', 'Protests, permits, local hiring', 'Delayed or cancelled projects']
      ] } },
      { p: 'There is an upside here as well. A company known for safe work and decent treatment may keep its best people longer, spend less on hiring and win loyal customers. A good social record is an asset, even though it will not be found on the balance sheet.' },
      { eg: 'Suppose Fernhill employs 400 people and 20% leave each year. Replacing one person costs about $15,000 in hiring and training, so turnover costs `400 × 0.20 × $15,000 = $1,200,000` a year. If better conditions cut turnover to 12%, the cost falls to $720,000. A "soft" factor has just saved $480,000 a year before tax.' },
      { h3: 'Governance factors' },
      { p: 'Governance decides whether the company’s value reaches the investors who own it and lend to it. Weak governance can ruin a business with excellent products. The next chapter explains how boards, votes and rules work. Here is what an investor checks from outside.' },
      { list: [
        '**Ownership and voting.** Is there a controlling owner? Do all shares carry equal votes?',
        '**Board.** Are enough directors independent? Do they have relevant skills and the time to do the job?',
        '**Pay.** Are managers rewarded for lasting performance, or for hitting this year’s number?',
        '**Shareholder rights.** Can owners nominate directors and vote on big changes?',
        '**Accounts and controls.** Is the auditor independent? Are there restatements, or deals with companies that insiders own?',
        '**Conduct.** Is there a record of bribery, fraud or repeated fines?'
      ] },
      { worked: { title: 'Worked example: votes out of line with ownership', setup: 'An invented company has 20 million class A shares with 10 votes each, all held by its founder, and 80 million class B shares with 1 vote each, held by the public. Both classes have equal rights to dividends.',
        steps: [
          'Founder’s share of ownership: `20 ÷ (20 + 80) = 20%`',
          'Founder’s votes: `20 × 10 = 200` million; public votes: `80 × 1 = 80` million',
          'Founder’s share of votes: `200 ÷ (200 + 80) = **71.4%**`'
        ],
        answer: 'With 20% of the economic interest the founder decides every ordinary vote. This is a **dual-class** share structure. Public shareholders carry 80% of the gains and losses and cannot outvote the founder, which is a governance risk to be weighed.' } },
      { trap: 'Classify by the factor, not by who gets hurt. Unsafe factories are a social factor. A board that ignored the safety reports is a governance factor. The same event can hold both, so read which part the question describes.' },
      { key: 'Social factors are about how people are treated and governance factors about who controls the company and how well; both reach investors through revenue, costs, fines and trust.' }
    ] },

    { id: 'esg-in-analysis', h: 'Bringing ESG factors into the analysis', los: [2, 0], blocks: [
      { p: 'Spotting a factor is the easy part. An analyst has to turn it into a number or a clear judgement. The work follows the same path as any other analysis.' },
      { fig: { type: 'flow', title: 'From an ESG issue to an investment view', steps: [
        ['Identify', 'which ESG issues touch this industry and company'],
        ['Filter', 'which of them are material'],
        ['Estimate', 'effect on sales, costs, assets or debts, and when'],
        ['Adjust', 'forecasts, discount rate or credit view'],
        ['Decide', 'compare value or yield with the market']
      ] } },
      { h3: 'Through the income statement' },
      { worked: { title: 'Worked example: a carbon tax at Fernhill', setup: 'Fernhill’s foundries emit 60,000 tonnes of carbon dioxide a year. A new tax charges $50 a tonne. Start from the normal year: operating income 12, interest 3, tax rate 25% ($ million). Assume first that prices to customers cannot be raised.',
        steps: [
          'Cost of the tax: `60,000 × $50 = $3,000,000`, so 3 in $ million',
          'New operating income: `12 − 3 = 9`, a fall of 25.0%',
          'Profit before income tax: `9 − 3 = 6`; income tax: `6 × 0.25 = 1.5`',
          'New net income: `6 − 1.5 = **4.5**`, against 6.75 before, a fall of 33.3%',
          'For the lender, operating income covered interest `12 ÷ 3 = 4` times before and `9 ÷ 3 = 3` times now'
        ],
        answer: 'Shareholders lose a third of their income. The lender is still paid in full but with a thinner margin of safety. If Fernhill could pass half of the tax on to customers without losing sales, net income would be 5.625, a fall of only 16.7%. So the power to raise prices is part of the ESG estimate.' } },
      { h3: 'Equity feels it first, then debt' },
      { p: 'The payoff diagram tells you who bears a sudden ESG loss. Suppose a chemical leak will cost Fernhill $25 million, and look at the end of the year when 63 is due to the lender.' },
      { table: { caption: 'Who bears a $25 million leak ($ million)', head: ['Business value before the leak', 'After the leak', 'Shareholders: before, after', 'Lender: before, after'], rows: [
        ['105', '80', '42, then 17', '63, then 63'],
        ['80', '55', '17, then 0', '63, then 55']
      ] } },
      { p: 'In the first row the shareholders lose 59.5% of their payoff and the lender loses nothing. In the second row the cushion was thinner. The shareholders lose everything and the lender loses 8. So **ESG factors usually affect shareholders more than lenders, and affect lenders most when a company already has little equity beneath its debt.**' },
      { list: [
        '**For shareholders**, both risks and opportunities count, because they receive the upside as well as the first loss.',
        '**For lenders**, the main question is whether an ESG problem raises the chance of default. Opportunities matter less, because the lender’s gain is capped.',
        '**Time matters for debt.** A slow problem, such as falling demand for coal over twenty years, may hardly touch a two-year loan and may badly hurt a twenty-year bond from the same company.'
      ] },
      { h3: 'Four places to put the adjustment' },
      { list: [
        '**Forecasts.** Change sales, costs, capital spending or asset values. This is the clearest method when the effect can be estimated.',
        '**Probability.** If an event is unlikely but costly, use its expected cost. A 4% chance each year of the $25 million leak has an expected cost of `0.04 × 25 = 1.0`, or $1.0 million a year.',
        '**Discount rate or yield.** Ask for a higher return when a risk is real but hard to put into cash flows. Lenders do this through a higher interest rate, shareholders through a higher required return.',
        '**Judgement.** Some factors, such as doubts about the board, may lead the analyst to demand a larger margin of safety or to stay away.'
      ] },
      { trap: 'Do not count the same risk twice. If the carbon tax is already in the forecast of costs, raising the discount rate for that same tax marks the company down two times.' },
      { h3: 'How investors use the result' },
      { p: 'Investors act on ESG information in different ways. Some add it to ordinary analysis to judge risk and return better, which is known as **ESG integration**. Some leave out certain companies or industries, called **exclusion** or negative screening. Some pick the better performers in each industry, called **best-in-class** selection. Some use votes and meetings to press for change, called **engagement**. The aim may be a better return for the risk, a match with the investor’s values, or both.' },
      { h3: 'Limits of the data' },
      { p: 'Treat ESG information with the same doubt as any other. Companies choose much of what they report, methods differ, and rating firms can give the same company very different scores. **Greenwashing** means making a company or product look more environmentally responsible than it is. Standard setters have been working on more consistent disclosure rules, but practice still varies by country. Look for figures over several years, check them against outside sources and ask what has been left out.' },
      { trap: 'ESG integration does not require avoiding companies with poor scores. An analyst who integrates may buy one if its price more than allows for the risk. Avoiding a whole industry whatever the price is exclusion.' },
      { p: 'The Level II chapter on ESG considerations goes further, with ways to find material factors and build them into a valuation. At Level I, be ready to name a factor, place it under E, S or G, and say how it would affect a shareholder and a lender.' },
      { key: 'Turn a material ESG factor into its effect on forecasts, probabilities or required return; shareholders usually bear it first, and lenders when the cushion is thin or the debt is long.' }
    ] }
  ],
  recap: [
    'Lenders have a contractual claim: fixed amounts, fixed dates, priority over shareholders and no vote.',
    'Shareholders have a residual claim: no promised payment, no maturity, last in line, with votes, limited liability and all of the upside.',
    'When the debt falls due, lenders receive the smaller of the company’s value and the amount owed, and shareholders receive the rest or zero.',
    'Shareholders bear more risk and require a higher expected return; borrowing magnifies their gains and losses.',
    'A lender’s expected return is below the promised rate whenever default is possible.',
    'For the issuer, debt is cheaper and usually tax deductible but riskier, while equity is dearer but never forces a payment.',
    'Shareholders may want more risk, more borrowing and bigger payouts than lenders do, and lenders respond with covenants, collateral and higher rates.',
    'Private lenders have closer contact and can renegotiate more easily than scattered public bondholders.',
    'Employees, suppliers and lenders have mostly fixed claims and prefer stability; shareholders and managers with share-based pay gain from growth.',
    'Shareholder theory puts owners’ value first within the law; stakeholder theory balances all groups but is harder to measure and enforce.',
    'An ESG factor matters to investors when it is material, and that depends mainly on the industry.',
    'Climate risk is physical when nature does the damage and transition risk when policy, technology or demand does.',
    'ESG losses usually reach shareholders first and lenders only when the equity cushion is thin, or over the long life of a long bond.'
  ],
  formulas: [
    ['Lender payoff at maturity', 'Lender payoff = min(V, D)'],
    ['Shareholder payoff at maturity', 'Shareholder payoff = max(V − D, 0)'],
    ['Return on a claim', 'Return = (Payoff − Amount invested) ÷ Amount invested'],
    ['After-tax cost of debt', 'After-tax cost = Interest rate × (1 − Tax rate)']
  ],
  glossary: [
    ['Stakeholder', 'Any person or group with an interest in how a company performs and behaves.'],
    ['Lender (creditor, debtholder)', 'Someone who has lent money to a company and is owed fixed payments under a contract.'],
    ['Shareholder', 'An owner of part of a company, entitled to what is left after all other claims are paid.'],
    ['Contractual claim', 'A legally enforceable right to set payments on set dates.'],
    ['Residual claim', 'The right to whatever is left after all other claims have been met.'],
    ['Principal', 'The amount borrowed, which must be repaid in addition to interest.'],
    ['Default', 'Failing to do what a debt contract requires, above all failing to pay on time.'],
    ['Covenant', 'A condition in a debt contract that says what the borrower must or must not do.'],
    ['Collateral', 'Assets pledged to a lender, who can claim them if the borrower defaults.'],
    ['Limited liability', 'The rule that shareholders can lose no more than they invested.'],
    ['Financial leverage', 'The use of fixed-cost borrowing, which magnifies gains and losses for shareholders.'],
    ['Dilution', 'A reduction in the share of an existing claim caused by issuing more claims of the same kind.'],
    ['Risk shifting', 'Taking on more risk after borrowing, so that shareholders gain if it works and lenders lose if it does not.'],
    ['Minority shareholder', 'A shareholder who does not have enough votes to control the company.'],
    ['Shareholder theory', 'The view that managers should maximise shareholders’ value within the law.'],
    ['Stakeholder theory', 'The view that a company should balance the interests of all its stakeholders.'],
    ['Negative externality', 'A cost imposed on outsiders that the producer does not pay for.'],
    ['Materiality', 'Whether a factor is likely to have a meaningful effect on a company’s results, value or ability to pay.'],
    ['Physical risk', 'Climate risk from natural events or gradual changes in nature.'],
    ['Transition risk', 'Climate risk from changes in policy, technology or demand on the way to a lower-carbon economy.'],
    ['Stranded asset', 'An asset that loses its value well before the end of its planned life.'],
    ['ESG integration', 'Including material environmental, social and governance factors in ordinary investment analysis.'],
    ['Greenwashing', 'Making a company or product look more environmentally responsible than it is.']
  ],
  checks: [
    ['60*1.05', '63'], ['60*0.05', '3'],
    ['80-68', '12'], ['(12-60*0.05)*0.25', '2.25'], ['(12-3)*0.75', '6.75'], ['100*(12-3)*0.75/40', '16.9%'],
    ['(8-3)*0.75', '3.75'], ['(8-3)*0.25', '1.25'], ['2-3', '−1.00'], ['100*(1-8/12)', '33.3%'], ['100*(1-3.75/6.75)', '44.4%'],
    ['52-25', '27'], ['100*(52-25)/(30+10)', '67.5%'], ['30*27/40', '20.25'], ['10*27/40', '6.75'],
    ['Math.max(140-60*1.05,0)', '77'], ['Math.max(105-63,0)', '42'], ['Math.min(50,63)', '50'], ['63-50', '13'],
    ['100*(100-63)/100', '37%'], ['100-63', '37'],
    ['100*(77/40-1)', '92.5%'], ['100*(42/40-1)', '5.0%'], ['100*(37/40-1)', '−7.5%'], ['100*(50/60-1)', '−16.7%'], ['100*(63/60-1)', '5.0%'],
    ['0.3*140+0.6*105+0.1*50', '110'], ['0.3*63+0.6*63+0.1*50', '61.7'], ['100*((0.9*63+0.1*50)/60-1)', '2.83%'],
    ['110-(0.9*63+0.1*50)', '48.3'], ['100*((0.3*77+0.6*42)/40-1)', '20.75%'],
    ['60*0.05*0.25', '0.75'], ['100*0.05*(1-0.25)', '3.75%'], ['3-0.75', '2.25'],
    ['0.5*120+0.5*10', '65'], ['0.5*63+0.5*10', '36.5'], ['0.5*(120-63)', '28.5'], ['63-36.5', '26.5'], ['28.5-7', '21.5'], ['65-70', '−5'],
    ['100*(70-63)/70', '10%'], ['30*1.05', '31.5'], ['63+31.5', '94.5'], ['50*63/(63+30*1.05)', '33.3'],
    ['38+26+4+3+2.25+6.75', '80'], ['38+26+4', '68'], ['38*30/365', '3.12'],
    ['8-5-4', '−1'], ['8-9', '−1'],
    ['18/15', '1.2'], ['18*(1-5/15)', '12'], ['Math.exp(20*Math.log(1.08))', '4.6610'], ['40*Math.exp(-20*Math.log(1.08))', '8.58'],
    ['400*0.2*15000', '1,200,000'], ['400*0.12*15000', '720,000'], ['400*0.08*15000', '480,000'],
    ['100*200/(20*10+80*1)', '71.4%'], ['100*20/100', '20%'],
    ['60000*50', '3,000,000'], ['100*3/12', '25.0%'], ['(12-3-3)*0.75', '4.5'], ['100*(1-4.5/6.75)', '33.3%'],
    ['(12-1.5-3)*0.75', '5.625'], ['100*(1-5.625/6.75)', '16.7%'],
    ['100*(1-17/42)', '59.5%'], ['105-25-63', '17'], ['80-25', '55'], ['63-55', '8'], ['0.04*25', '1.0']
  ]
});
