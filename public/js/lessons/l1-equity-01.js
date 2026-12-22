/* Level I Equity Investments, Learning Module 1: Equity Instrument Features.
   Original teaching text written for this site. */
LESSON('r1-equity-01', {
  minutes: 80,
  why: 'Before you can value a share or trade one, you need to know what the piece of paper actually promises. This chapter opens up equity instruments and looks at what is inside: who is paid first, who can lose what, and what extra rights can be added or taken away. It then sets shares you can buy on an exchange against shares you can only buy by private agreement. The rest of the equity chapters, from voting and trading to dividend models, assume you know these features by name.',
  before: ['r1-corp-01', 'r1-corp-02'],
  outcomes: [
    'Describe the basic features of equity instruments and the main types, including common shares and preference shares that are cumulative, participating, convertible, callable or putable, and what each feature does to risk and return',
    'Contrast publicly listed equity securities with private equity securities in how they trade, how they are priced, what is disclosed, who holds them and what terms they carry'
  ],
  parts: [
    { from: 'what-a-share-is', h: 'What a share is', why: 'Every type of equity is a variation on one basic claim, so the basic claim comes first.' },
    { from: 'common-shares', h: 'The types of share', why: 'Once the basic claim is clear, you can see what each type adds to it or takes away.' },
    { from: 'risk-and-return', h: 'What the owner earns, and what the share is worth', why: 'The features decide who is paid when, so now you can compare risk, return and value.' },
    { from: 'listed-shares', h: 'Listed or private', why: 'So far it did not matter where the share was held. The last step asks what changes when there is no public market for it.' }
  ],
  sections: [
    { id: 'what-a-share-is', h: 'What a share is: a claim on whatever is left', q: 'If I own a share, what exactly do I own?',
      link: 'Shares, votes, dividends and prices all follow from one promise, so the chapter starts with what that promise is.',
      los: [0], blocks: [
      { h3: 'Two ways to put money into a business' },
      { p: 'A friend opens a café and needs $1,000 from you. You could lend it: your friend promises $1,060 in a year, whether the café is packed or empty. Or you could take a slice: you put in $1,000 and receive one tenth of whatever the café has left after everyone else is paid. The first deal is **debt**. The second is **equity**.' },
      { p: 'The lender knows the amount in advance. The part-owner does not. In a good year the owner’s slice is worth far more than the interest. In a bad year it is worth nothing, and nobody has broken a promise, because no amount was ever promised.' },
      { h3: 'The definition' },
      { p: 'A company divides its ownership into equal units called **shares** (or stock). Someone who holds them is a **shareholder** or stockholder. An **equity instrument** or **equity security** is any security that represents this kind of ownership. The claim it gives is called residual, because a residue is what remains when everything else has been taken out.' },
      { def: ['Residual claim', 'The right of the owners to what is left of a company’s income and assets after all other claims (staff, suppliers, tax, lenders) have been met.'] },
      { p: 'Three features follow, and they are true of ordinary shares everywhere:' },
      { list: [
        '**No promised payment.** A company chooses whether to pay a **dividend** (a payment from the company to its shareholders). Skipping one is not a default.',
        '**No maturity date.** A bond is repaid on a set day. A share has no end date. To get your money out you normally sell the share to someone else.',
        '**A share in control.** Owners usually vote on big decisions, such as who sits on the board of directors.'
      ] },
      { h3: 'The company we will follow' },
      { p: 'Tidecross Ferries runs boats between islands. It has raised $100 million: $40 million of loans at 6% interest, $10 million from **preference shares** (a type of share that is paid a fixed dividend before the ordinary shares, explained fully later) and $50 million from 5 million ordinary shares sold at $10 each. The preference dividend is $0.8 million a year.' },
      { p: 'The ordinary shares are called **common shares** in the United States and in exam questions. “Ordinary shares” means the same thing. This chapter says common shares from here on.' },
      { worked: { title: 'Worked example: what is left for the common shareholders', setup: 'Tidecross’s operating profit (sales less running costs) turns out to be $10.0 million, $5.0 million or $1.4 million. Interest is 6% of $40 million. To keep the picture clear, leave out tax.',
        steps: [
          'Interest owed in every case: `6% × $40 = $2.4` million',
          'Good year: `$10.0 − $2.4 − $0.8 = $6.8` million is left, or `$6.8 ÷ 5 = **$1.36**` for each common share',
          'Middling year: `$5.0 − $2.4 − $0.8 = $1.8` million is left, or `$1.8 ÷ 5 = **$0.36**` a share',
          'Bad year: `$1.4 − $2.4 = −$1.0` million. Interest alone is more than the profit, so nothing is left for any shareholder'
        ],
        answer: 'Between the good year and the middling year, operating profit halved, but the amount left for common shareholders fell by `($6.8 − $1.8) ÷ $6.8 = 73.5%`. Fixed claims are paid first, so every swing lands on the last in line.' } },
      { trap: 'The profit left over belongs to the common shareholders even if it is not paid out. Kept profit (**retained earnings**) stays in the company and raises the value of their claim. “No dividend” does not mean “no return”.' },
      { key: 'A share is a residual claim: its owner gets what is left after everyone else is paid, with no promised amount and no repayment date.' }
    ] },

    { id: 'last-in-line', h: 'Last in line, but with a floor under the loss', q: 'If the company fails, what can I get back and how much can I lose?',
      link: 'You have seen that owners are paid last out of each year’s profit. The same queue applies to the assets if the company closes, and that is where the worst case is decided.',
      los: [0], blocks: [
      { h3: 'The queue when a company closes' },
      { p: 'When a company is wound up, its assets are sold and the cash is handed out in a fixed order. This is **liquidation**. Lenders and other creditors come first, preference shareholders next, and common shareholders last. Each group must be paid in full before the next one gets anything.' },
      { eg: 'Think of a buffet where guests are let in by table number. Table 1 can eat its fill before table 2 stands up. If the food is plentiful, the last table gets everything that remains, which may be a feast. If it is not, the last table goes home hungry.' },
      { worked: { title: 'Worked example: Tidecross is wound up', setup: 'Creditors are owed $40 million. Preference shareholders are entitled to $10 million (200,000 shares at $50 each). Common shares were bought for $10 each and there are 5 million. The assets are sold for $75 million, $46 million or $30 million.',
        steps: [
          'Sale at $75 million: creditors $40 million, preference $10 million, common `$75 − $40 − $10 = $25` million, or `$25 ÷ 5 = **$5.00**` a share',
          'Sale at $46 million: creditors $40 million, preference gets the last `$46 − $40 = $6` million, which is `$6,000,000 ÷ 200,000 = **$30**` a share against the $50 due. Common gets nothing',
          'Sale at $30 million: creditors get all $30 million and are `$40 − $30 = $10` million short. Neither class of shareholder gets anything'
        ],
        answer: 'Common holders lost half their money in the first case and all of it in the other two. Preference holders were safe in the first case, lost 40% in the second and everything in the third.' } },
      { fig: { type: 'line', title: 'Each group is paid in full before the next begins', x: 'Cash from selling the assets ($ million)', y: 'Paid to each group ($ million)', xTicks: [0, 40, 80, 120], series: [{ name: 'Creditors', pts: [[0, 0], [40, 40], [120, 40]] }, { name: 'Common', pts: [[0, 0], [50, 0], [120, 70]], dash: true }, { name: 'Preference', pts: [[0, 0], [40, 0], [50, 10], [120, 10]] }], note: 'The creditors’ and preference lines go flat once they are paid. Only the common line keeps rising.' } },
      { h3: 'Limited liability: the loss stops at zero' },
      { p: 'In the third case creditors were $10 million short. Can they send the bill to the shareholders? No. The company is a separate legal person and its debts are its own. Shareholders can lose what they paid for their shares and no more.' },
      { def: ['Limited liability', 'A shareholder’s loss is limited to the amount invested. Creditors of the company cannot claim against the shareholder’s personal wealth.'] },
      { p: 'Put the two ideas together and you have the shape that makes equity attractive. The most a $10 common share can lose is $10. The most it can gain has no limit, because the residual claim keeps growing as the company does. The chapter on Investors and Other Stakeholders draws this against the lender’s position in detail.' },
      { trap: '“Limited liability” does not mean limited loss of the investment. The whole investment can go. It means the loss cannot go beyond it.' },
      { key: 'In liquidation creditors are paid first, preference shareholders second and common shareholders last, but no shareholder can lose more than the amount invested.' }
    ] },

    { id: 'role-of-equity', h: 'Why companies sell equity at all', q: 'What does a company gain by taking on owners instead of borrowing?',
      link: 'From the owner’s side the claim is risky: last in line, nothing promised. Those same features are exactly what makes equity useful to the company, so now look from the other side.',
      los: [0], blocks: [
      { h3: 'Money that never has to be paid back' },
      { p: 'A new ferry route may take six years to earn a profit. A bank wants interest in month one. Owners can wait. Equity has no due date and no compulsory payment, so it suits projects that are long, uncertain or slow to produce cash.' },
      { list: [
        '**Buying long-lived assets**: ships, factories, land.',
        '**Research and development**: spending that may never pay off and that lenders dislike.',
        '**Expanding or entering new markets**, where early years often lose money.',
        '**Buying other companies**: a company can pay with its own new shares instead of cash.',
        '**Paying and motivating staff**, through shares or options to buy shares.',
        '**Strengthening the balance sheet**, so that lenders, customers and regulators are comfortable. Banks, for example, must hold a minimum amount of equity against their risks.'
      ] },
      { h3: 'Equity is the cushion that makes borrowing possible' },
      { p: 'Look back at the wind-up example. Tidecross’s assets cost $100 million and creditors are owed $40 million. The assets can lose 60% of their value before creditors lose a cent. The shareholders’ $60 million stands in the way. The thicker that cushion, the more lenders will lend and the less they will charge.' },
      { h3: 'The price: sharing the pie' },
      { p: 'New shares mean new owners. If you do not buy some of them, your slice of the company shrinks. This is **dilution**. Whether it costs you money depends on the price at which the new shares are sold.' },
      { worked: { title: 'Worked example: dilution of share and of value', setup: 'Tidecross has 5 million common shares trading at $16.00. You own 250,000. The company sells 1 million new shares and you buy none. Compare a sale at $16.00 with a sale at $12.00, assuming the cash raised simply adds to the value of the company.',
        steps: [
          'Your ownership before: `250,000 ÷ 5,000,000 = 5.00%`',
          'Your ownership after: `250,000 ÷ 6,000,000 = **4.17%**`, whatever the price',
          'Sale at $16.00: common equity is worth `5 × $16 + 1 × $16 = $96` million, so each share is worth `$96 ÷ 6 = $16.00`. No value is lost',
          'Sale at $12.00: common equity is worth `5 × $16 + 1 × $12 = $92` million, so each share is worth `$92 ÷ 6 = **$15.33**`',
          'Your loss in the second case: `250,000 × ($16.00 − $15.3333) = $166,667`'
        ],
        answer: 'Your voting share falls in both cases. Your wealth falls only when the new shares are sold for less than they are worth.' } },
      { p: 'To protect existing owners, some companies’ rules or national laws give them **pre-emptive rights**: the chance to buy new shares first, in proportion to what they already hold. How shares are sold to the public is the job of the chapter Equity Issuance and Trading.' },
      { h3: 'Only new shares bring the company money' },
      { p: 'When you buy a Tidecross share from another investor on an exchange, the cash goes to that investor. Tidecross receives nothing. The company is funded only when it sells new shares. It still cares about its market price, though: a higher price means fewer new shares to raise the same money, and makes its shares worth more as payment for acquisitions and staff.' },
      { key: 'Equity gives a company permanent, patient money and a cushion for lenders; the cost is that existing owners share profit, control and, if the price is too low, value.' }
    ] },

    { id: 'common-shares', h: 'Common shares: the plain version', q: 'What does the ordinary kind of share give me?',
      link: 'You now know why shares exist and what claim they carry. Common shares are that claim with nothing added, so they are the yardstick for every other type.',
      los: [0], blocks: [
      { h3: 'What you get' },
      { p: 'Common shares are the main type of equity by far. Every company has them, and most have nothing else. Holding one gives you a residual claim on income and assets, usually a vote, and limited liability.' },
      { list: [
        '**Dividends when declared.** The board of directors decides whether to pay, how much and when. Until the board declares a dividend, the company owes nothing.',
        '**Votes.** Typically one per share, on matters such as electing directors and approving mergers. A holder who cannot attend can vote by **proxy**, which means authorising someone else to vote. Voting systems and share classes with different votes are taught in the next chapter.',
        '**The residue in liquidation**, after everyone else.',
        '**The right to sell.** Listed common shares can be sold to anyone at any time the market is open.'
      ] },
      { h3: 'Where the return comes from' },
      { p: 'A common shareholder is paid in two ways: **dividend income**, and **capital gain**, the rise in the share price. There may also be a gain or loss from exchange rates if the share is priced in a foreign currency. Young companies often pay no dividend and put every dollar into growth, so all the return has to come from the price.' },
      { worked: { title: 'Worked example: a one-year return on a common share', setup: 'You buy one Tidecross common share at $12.00. A year later it trades at $12.90, and you have received a dividend of $0.60.',
        steps: [
          'Capital gain: `$12.90 − $12.00 = $0.90`',
          'Add the dividend: `$0.90 + $0.60 = $1.50`',
          'Divide by what you paid: `$1.50 ÷ $12.00 = **12.5%**`'
        ],
        answer: 'Of the 12.5%, the dividend supplied 5.0% (`$0.60 ÷ $12.00`) and the price rise 7.5%. We use this share again when we compare risks.' } },
      { formula: 'Total return = (P_1 − P_0 + D_1) ÷ P_0', name: 'Total return over one period', vars: [['P_0', 'price paid at the start'], ['P_1', 'price at the end'], ['D_1', 'dividend received in between']], where: 'The chapter Sources of Equity Returns takes this further.' },
      { h3: 'Extra terms can be attached' },
      { p: 'A few companies issue common shares with a built-in right to end the investment at a set price. **Callable** common shares let the company buy them back. **Putable** common shares let the holder sell them back. Both are more often attached to preference shares, so we study them there and then return to the common version.' },
      { trap: 'A dividend becomes a debt of the company only once the board has declared it. Before that, not even a company with a fifty-year record of payments owes its common shareholders the next one.' },
      { key: 'Common shares carry the full residual claim and usually votes; dividends are at the board’s discretion, and return comes from dividends plus price change.' }
    ] },

    { id: 'preference-shares', h: 'Preference shares: paid earlier, but only so much', q: 'What do I gain and give up by moving one place up the queue?',
      link: 'Common shares take all the uncertainty. Some investors would give up part of the upside for a steadier payment, and preference shares are the deal made for them.',
      los: [0], blocks: [
      { h3: 'The trade' },
      { p: 'Go back to the café. A third friend says: “I do not want to be a lender, but I would like the first $60 of any profit each year. After that, the rest is yours.” That friend has bought a **preference share**, also called **preferred stock** or a preferred share. The two names mean the same thing, and exam questions usually say preferred.' },
      { p: '“Preferred” sounds like “better”. It only means **earlier**. The holder is ahead of common shareholders for two things: dividends each year, and assets in a liquidation. In exchange, the payment is normally fixed, and there is usually no vote.' },
      { def: ['Preference share (preferred stock)', 'An equity security that ranks ahead of common shares, and behind all debt, for dividends and for assets in liquidation. It usually pays a fixed dividend and usually has no votes.'] },
      { h3: 'Reading the dividend' },
      { p: 'A preference share has a **par value** (face value) stated in its terms, such as $25, $50 or $100. The dividend is quoted either as a percentage of par or as an amount of money. Par is also usually what the holder is due in a liquidation.' },
      { formula: 'Preferred dividend per share = Dividend rate × Par value', name: 'Fixed preferred dividend' },
      { worked: { title: 'Worked example: Tidecross’s preference dividend', setup: 'Tidecross has 200,000 preference shares with a par value of $50 and an 8% dividend. One of them now trades at $53.00.',
        steps: [
          'Dividend per share: `8% × $50 = **$4.00**` a year',
          'Total for the company: `200,000 × $4.00 = $800,000` a year, the $0.8 million used earlier',
          'Dividend yield for someone who buys at today’s price: `$4.00 ÷ $53.00 = **7.55%**`'
        ],
        answer: 'The 8% belongs to the par value and never changes. The buyer at $53.00 earns 7.55%, because the same $4.00 cost more.' } },
      { trap: 'Use par value, not the market price, to find the dividend. An 8% preference share with $50 par pays $4.00 whether it trades at $30 or $70.' },
      { h3: 'Half bond, half share' },
      { p: 'A fixed payment and an early place in the queue make a preference share look like a bond. But miss a bond’s interest and the company is in default: lenders can take it to court. Miss a preference dividend and nothing of the kind happens. The directors must simply declare it before any dividend goes to common shareholders. That is why it is still equity.' },
      { table: { caption: 'Preference shares sit between bonds and common shares', head: ['Feature', 'Bond', 'Preference share', 'Common share'], rows: [
        ['Payment', 'Interest, a legal duty', 'Fixed dividend, if declared', 'Dividend, if declared'],
        ['Size of payment', 'Set in advance', 'Normally set in advance', 'Open'],
        ['Missed payment', 'Default', 'Not a default', 'Not a default'],
        ['Place in liquidation', 'First', 'Middle', 'Last'],
        ['Repayment date', 'Yes', 'Usually none', 'None'],
        ['Votes', 'None', 'Usually none', 'Usually one a share'],
        ['Upside if the company booms', 'None', 'Little or none', 'All of it']
      ] } },
      { p: 'Most preference shares are **perpetual**, which means they have no end date, though some must be bought back by the company on a set date. A few pay a dividend that moves with market interest rates. Some gain a vote if dividends are missed for long enough. The terms are written for each issue, so the terms always win over the general rule.' },
      { tip: 'Two questions place any security: “Can they force the company to pay?” and “Do they get more when the company does well?” A bond is yes and no. A common share is no and yes. A plain preference share is no and no, which is why investors ask for the extra features taught next.' },
      { key: 'Preference shares rank ahead of common for a fixed dividend and for assets, behind all debt; a missed dividend is not a default, and most carry no vote.' }
    ] },

    { id: 'cumulative', h: 'Cumulative or not: what happens to a missed dividend', q: 'If my dividend is skipped this year, is it lost or only late?',
      link: 'A plain preference share has a weak spot: the company may skip the dividend. The first feature to learn is the one that repairs it.',
      los: [0], blocks: [
      { h3: 'Lost or late' },
      { p: 'Your landlord lets you skip a month’s rent. Has the rent been cancelled, or added to what you owe? It makes a great difference, and preference shares come in both kinds. If the shares are **cumulative**, missed dividends pile up and must be paid before common shareholders receive anything. If they are **non-cumulative**, a missed dividend is gone for good.' },
      { def: ['Cumulative preference share', 'Unpaid dividends add up and must all be paid, along with the current one, before any dividend goes to common shareholders.'] },
      { def: ['Non-cumulative preference share', 'A dividend that is not declared for a period is lost. Only the current period’s dividend must be paid before common shareholders receive one.'] },
      { p: 'The unpaid total is called **dividends in arrears**. It is not a legal debt while the board has not declared it, and it normally earns no interest. It is a barrier: common dividends cannot pass until it is cleared.' },
      { formula: 'Arrears at end = Arrears at start + Dividend due − Dividend paid', name: 'Dividends in arrears (cumulative shares)' },
      { worked: { title: 'Worked example: three lean years at Tidecross', setup: 'The preference dividend due is $0.8 million a year. The board pays out $0 in year 1, $0.5 million in year 2 and $5.0 million in year 3. Who gets what if the 200,000 preference shares are cumulative? And if they are non-cumulative? There are 5 million common shares.',
        steps: [
          'Cumulative, year 1: nothing is paid. Arrears are `0 + $0.8 − 0 = $0.8` million',
          'Cumulative, year 2: all $0.5 million goes to preference holders. Arrears are `$0.8 + $0.8 − $0.5 = **$1.1 million**`. Common gets nothing',
          'Cumulative, year 3: preference holders are due arrears plus the current dividend, `$1.1 + $0.8 = $1.9` million. Common gets `$5.0 − $1.9 = $3.1` million, or `$3.1 ÷ 5 = **$0.62**` a share',
          'Non-cumulative, years 1 and 2: preference holders get 0 and then $0.5 million. The shortfalls of $0.8 million and $0.3 million are lost',
          'Non-cumulative, year 3: preference holders get only the current $0.8 million. Common gets `$5.0 − $0.8 = $4.2` million, or `$4.2 ÷ 5 = **$0.84**` a share'
        ],
        answer: 'Cumulative holders end up with every dollar due, `3 × $0.8 = $2.4` million, only later. Non-cumulative holders receive `$0.5 + $0.8 = $1.3` million. The $1.1 million gap went to common shareholders.' } },
      { fig: { type: 'bars', title: 'Year 3: the same $5.0 million, split two ways ($ million)', unit: '', dp: 1, items: [['Cumulative: preference', 1.9, 'arrears 1.1 plus current 0.8'], ['Cumulative: common', 3.1, '$0.62 a share'], ['Non-cumulative: preference', 0.8, 'current only'], ['Non-cumulative: common', 4.2, '$0.84 a share']] } },
      { trap: 'Exam questions often give a gap of two missed years and ask what must be paid before common holders see a dividend. For cumulative shares count **three** dividends: the two missed and the one for the current year.' },
      { h3: 'What it is worth to the investor' },
      { p: 'The cumulative feature removes one risk, so buyers accept a lower dividend for it. Read it the other way too: with all else equal, a non-cumulative share has to offer a higher expected return, or sell at a lower price, because its holder bears more risk.' },
      { key: 'Cumulative means late, non-cumulative means lost; all arrears plus the current dividend come before any common dividend.' }
    ] },

    { id: 'participating', h: 'Participating preference shares: a taste of the upside', q: 'Can I keep my fixed dividend and still share in a very good year?',
      link: 'The cumulative feature protects you when things go badly. The next one deals with the opposite complaint: a fixed dividend leaves you out when things go well.',
      los: [0], blocks: [
      { h3: 'Salary plus bonus' },
      { p: 'A fixed preference dividend is like a salary with no bonus. A **participating** preference share adds the bonus. Holders get their fixed dividend first. If the company does better than a level written into the terms, they also receive an extra dividend. They may also share in what is left in a liquidation or sale of the company, after taking back their par value.' },
      { def: ['Participating preference share', 'Pays the fixed dividend plus an extra amount if profits or common dividends pass a set level, and may share in assets beyond par value in a liquidation.'] },
      { p: 'A **non-participating** share pays the fixed dividend and, in a liquidation, par value (plus any arrears if it is cumulative), and nothing more. Most preference shares issued by large listed companies are of this kind.' },
      { h3: 'In a good year' },
      { worked: { title: 'Worked example: the extra dividend', setup: 'Suppose Tidecross’s $4.00 preference shares were participating. The terms say: if the common dividend goes above $0.60 a share, each preference share receives the same excess on top of its $4.00. This year the common dividend is $0.90.',
        steps: [
          'Excess over the trigger: `$0.90 − $0.60 = $0.30`',
          'Dividend on each preference share: `$4.00 + $0.30 = **$4.30**`',
          'Extra cost to the company: `200,000 × $0.30 = $60,000`'
        ],
        answer: 'Had the common dividend been $0.60 or less, preference holders would have received exactly $4.00. The formula differs from one issue to the next, so read the terms in the question.' } },
      { h3: 'When the company is sold' },
      { worked: { title: 'Worked example: sharing the proceeds of a sale', setup: 'Tidecross is sold for $120 million. Debt of $40 million is repaid first. The 200,000 preference shares have a par value of $50, and there are 5 million common shares. If participating, each preference share takes its par value and then shares equally, share for share, with common.',
        steps: [
          'Left after debt: `$120 − $40 = $80` million',
          'Par value of the preference shares: `200,000 × $50 = $10` million, which leaves `$80 − $10 = $70` million',
          'Non-participating: preference holders stop at $50 a share. Common gets `$70 ÷ 5 = **$14.00**` a share',
          'Participating: the $70 million is spread over `5.0 + 0.2 = 5.2` million shares, `$70 ÷ 5.2 = $13.46` each',
          'So each participating preference share gets `$50 + $13.46 = **$63.46**`, and each common share $13.46'
        ],
        answer: 'Participation is worth $13.46 a share to the preference holder here. Every cent of it comes from the common shareholders, who get $13.46 instead of $14.00.' } },
      { h3: 'Who issues them' },
      { p: 'Investors in small, young or risky companies ask for this feature, because the chance of a very good outcome is the reason they are there. You will meet it again with venture capital at the end of the chapter. Because it adds a possible gain, a participating share can be sold with a lower fixed dividend than a non-participating one.' },
      { trap: 'Participating and cumulative are separate features. One is about good times, the other about missed payments. A share can have both, either or neither.' },
      { key: 'Participating preference shares receive the fixed dividend first and then an extra share of dividends or sale proceeds above a set level.' }
    ] },

    { id: 'convertible', h: 'Convertible preference shares: the right to switch', q: 'Can I start with the safer claim and move to the riskier one if it pays off?',
      link: 'Participation adds a bonus on top of a preference share. A convertible goes further: it lets the holder leave the preference queue altogether and become a common shareholder.',
      los: [0], blocks: [
      { h3: 'The option to change seats' },
      { p: 'Imagine a train ticket that lets you sit in second class, with the right to move to first class at any time for nothing if you decide it is better. You would never be worse off for holding that right. A **convertible** preference share works like that. It pays its fixed dividend, and the holder may swap it for a set number of common shares.' },
      { def: ['Convertible preference share', 'A preference share its holder can exchange for a fixed number of common shares, set when the share is issued.'] },
      { h3: 'Three numbers to know' },
      { p: 'The number of common shares you receive for each preference share is the **conversion ratio**. Multiply it by the common share price and you get the **conversion value**, which is what the preference share is worth if you switch today. Divide the par value by the ratio and you get the **conversion price**: the common share price at which switching just gives you par value back.' },
      { formula: 'Conversion value = Conversion ratio × Common share price; Conversion price = Par value ÷ Conversion ratio', name: 'Conversion value and conversion price' },
      { worked: { title: 'Worked example: to convert or not', setup: 'Tidecross’s $50 par, $4.00 preference shares are convertible into 4 common shares each. When they were issued at $50 the common share stood at $10.00. Find the conversion price, then the conversion value when the common share is at $10.00, $9.50 and $16.00.',
        steps: [
          'Conversion price: `$50 ÷ 4 = **$12.50**`',
          'At issue: `4 × $10.00 = $40`, so the buyer paid $10 more than the shares inside were worth. As a percentage, `$10 ÷ $40 = 25%`. That is the **conversion premium**, the price of the right to switch',
          'Common at $9.50: `4 × $9.50 = $38`. Below $50, so keep the preference share and its dividend',
          'Common at $16.00: `4 × $16.00 = **$64**`. Above $50, so the right to switch is now valuable'
        ],
        answer: 'The common share rose 60% from $10 to $16 and the convertible is worth at least 28% more than its $50 issue price (`$64 ÷ $50 − 1`). The holder caught part of the rise while sitting in the safer seat.' } },
      { fig: { type: 'line', title: 'A convertible is worth at least the higher of the two lines', x: 'Common share price ($)', y: 'Value of one preference share ($)', xTicks: [5, 10, 12.5, 15, 20], series: [{ name: 'If converted', pts: [[5, 20], [10, 40], [12.5, 50], [15, 60], [20, 80]] }, { name: 'If kept', pts: [[5, 50], [10, 50], [12.5, 50], [15, 50], [20, 50]], dash: true }], note: 'The kept value is drawn at $50, which assumes that the dividend looks safe and that interest rates have not moved.' } },
      { h3: 'Why both sides like it' },
      { list: [
        '**A higher income than common while you wait.** Four Tidecross common shares pay `4 × $0.60 = $2.40` a year. The preference share pays $4.00.',
        '**A share in the upside.** As the common price rises well past $12.50, the convertible moves almost in step with it.',
        '**A softer fall.** If the common price drops, the fixed dividend and the higher rank hold the value up, as long as the company stays healthy.',
        '**For the company**, a lower dividend than on a plain preference share, because buyers pay for the right to switch.'
      ] },
      { p: 'Its price therefore swings less than the common share’s, but more than a plain preference share’s. Like participating shares, convertibles are popular with investors in young private companies, where the future is hard to see.' },
      { trap: 'Converting is the holder’s choice, and it is one way. After the switch, the fixed dividend and the higher place in the queue are gone. For the existing common shareholders conversion means more shares, so it dilutes them.' },
      { key: 'A convertible gives the holder a preference share plus the right to swap it for a set number of common shares: conversion value is the ratio times the common price.' }
    ] },

    { id: 'callable-putable', h: 'Callable and putable shares: who may end the deal', q: 'Who has the right to end the investment, and at what price?',
      link: 'Conversion let the holder change the deal. Two last features let one side end it at a price fixed in advance, and the whole question is which side.',
      los: [0], blocks: [
      { h3: 'First, why a fixed dividend share changes price' },
      { p: 'Tidecross’s plain preference share pays $4.00 a year with no end date. Suppose investors want 8% a year on such a share. They will pay the price on which $4.00 is 8%, and that is `$4.00 ÷ 0.08 = $50`. If market yields fall and investors accept 6%, they will pay `$4.00 ÷ 0.06 = $66.67`. The dividend is fixed, so the price must do the moving.' },
      { formula: 'Price = Annual dividend ÷ Required yield', name: 'Plain perpetual preference share', where: 'For a fixed dividend for ever, with no call, put or conversion right. The chapter on discounted cash flow models derives it.' },
      { h3: 'Callable: the company may buy back' },
      { p: 'A **callable** share lets the company buy it back at a set **call price**. When would it want to? When it can replace the money more cheaply, as a homeowner refinances a mortgage after rates fall. That is exactly when the holder would like to keep the share. So the call is good for the company and bad for the investor.' },
      { def: ['Callable (redeemable) share', 'The issuer has the right, but not the duty, to buy the share back at a price set when it was issued. It caps the holder’s gain.'] },
      { h3: 'Putable: the holder may sell back' },
      { p: 'A **putable** share gives the right to the other side. The holder can sell it back to the company at a set **put price**. The holder uses it when the market price has dropped below that price. It works like a guarantee from a shop to buy back your bicycle for $300 whatever happens to second-hand prices.' },
      { def: ['Putable share', 'The holder has the right, but not the duty, to sell the share back to the issuer at a price set when it was issued. It puts a floor under the holder’s loss.'] },
      { worked: { title: 'Worked example: a call and a put when yields move', setup: 'You buy a $4.00 preference share at $50. Compare three versions: plain, callable at $52 and putable at $48. Assume the rights can be used straight away. Required yields then either fall to 6% or rise to 10%.',
        steps: [
          'Yields fall to 6%, plain: price is `$4.00 ÷ 0.06 = $66.67`, a gain of `$66.67 ÷ $50 − 1 = 33.3%`',
          'Yields fall to 6%, callable: the company pays $52 for something worth $66.67. Your gain stops at `$52 ÷ $50 − 1 = **4.0%**`',
          'Yields rise to 10%, plain: price is `$4.00 ÷ 0.10 = $40.00`, a loss of 20.0%',
          'Yields rise to 10%, putable: you sell back at $48. Your loss stops at `$48 ÷ $50 − 1 = **−4.0%**`',
          'After the call you hold $52 in cash that can now earn only 6%: `$52 × 6% = $3.12` a year, against the $4.00 you had'
        ],
        answer: 'The call took away most of a 33% gain and left you to reinvest at a lower rate. The put turned a 20% loss into 4%.' } },
      { fig: { type: 'line', title: 'A call caps the price and a put holds it up', x: 'Required yield (%)', y: 'Price of a $4.00 preference share ($)', yMin: 30, xTicks: [5, 6, 7, 8, 9, 10], series: [{ name: 'Plain', pts: [[5, 80], [6, 66.67], [7, 57.14], [8, 50], [9, 44.44], [10, 40]] }, { name: 'Callable at 52', pts: [[5, 52], [6, 52], [7, 52], [7.69, 52], [8, 50], [9, 44.44], [10, 40]], dash: true }, { name: 'Putable at 48', pts: [[5, 80], [6, 66.67], [7, 57.14], [8, 50], [8.33, 48], [9, 48], [10, 48]], dash: true }], note: 'Simplified: the rights are assumed to be used as soon as they pay.' } },
      { h3: 'Who pays for the right' },
      { p: 'No one gives a valuable right away free. The side that receives it pays for it, through the issue price or the dividend.' },
      { table: { caption: 'Call and put compared', head: ['', 'Callable', 'Putable'], rows: [
        ['Who holds the right', 'The company', 'The investor'],
        ['Used when', 'Market price would be above the call price', 'Market price is below the put price'],
        ['Effect on the investor', 'Gain is capped', 'Loss is limited'],
        ['Issue price, same dividend', 'Lower than plain', 'Higher than plain'],
        ['Dividend, same issue price', 'Higher than plain', 'Lower than plain'],
        ['Risk to the investor', 'More', 'Less']
      ] } },
      { h3: 'The same rights on common shares' },
      { p: 'The logic does not change for common shares. Say you buy a common share at $20. If it is callable at $27 and the price would have reached $34, your gain is 35% instead of 70%. If it is putable at $18 and the price falls to $13, you lose 10% instead of 35%. A company selling putable common shares can attract nervous buyers, but it must find the cash if they use the put.' },
      { trap: 'Match the word to the holder: the **issuer calls**, the **investor puts**. An answer that says a callable share “benefits the shareholder” or a putable share “gives the company flexibility” has the sides swapped.' },
      { tip: 'A put is only as good as the company behind it. If the company is close to failure, it may not have the cash to buy the shares back, just when holders want to sell.' },
      { key: 'A call belongs to the company and caps the investor’s gain, so callable shares must pay more; a put belongs to the investor and limits the loss, so putable shares can pay less.' }
    ] },

    { id: 'risk-and-return', h: 'Comparing the risk and return of each type', q: 'Which type of share is safer, and what does the safety cost me?',
      link: 'You have now met every feature one at a time. Each changed who bears the risk, so the types can be lined up from riskiest to safest.',
      los: [0], blocks: [
      { h3: 'What makes one share riskier than another' },
      { p: 'Risk here means how uncertain the return is. Two things drive it. One is how sure you are of the cash: is the dividend known, and are you early in the queue? The other is who holds the extra rights: you, or the company? A share with a known dividend, an early claim and rights in your hands is safest.' },
      { p: 'Preference shares are less risky than common shares of the same company on the first count. The dividend is known and comes first, and so does the claim on assets. Much of the total return is the dividend itself. For a common share, far more of the return rests on a future price that nobody knows.' },
      { worked: { title: 'Worked example: one company, two shares, three outcomes', setup: 'You can buy a Tidecross common share at $12.00 or a plain $4.00 preference share at $50.00. After a year: in a strong year the common is at $19.00 and paid $0.90, and the preference share is at $52.00. In an average year they are at $12.90 (paid $0.60) and $50.00. In a weak year they are at $7.00 (paid nothing) and $44.00. The preference dividend of $4.00 is paid in all three.',
        steps: [
          'Common, strong: `($19.00 − $12.00 + $0.90) ÷ $12.00 = 65.8%`',
          'Common, average: `($12.90 − $12.00 + $0.60) ÷ $12.00 = 12.5%`',
          'Common, weak: `($7.00 − $12.00 + 0) ÷ $12.00 = −41.7%`',
          'Preference, strong: `($52.00 − $50.00 + $4.00) ÷ $50.00 = 12.0%`',
          'Preference, average: `($50.00 − $50.00 + $4.00) ÷ $50.00 = 8.0%`',
          'Preference, weak: `($44.00 − $50.00 + $4.00) ÷ $50.00 = −4.0%`',
          'If the three years are equally likely, the averages are `(65.8 + 12.5 − 41.7) ÷ 3 = **12.2%**` for common and `(12.0 + 8.0 − 4.0) ÷ 3 = **5.3%**` for preference'
        ],
        answer: 'Common earns more on average, and its results spread across 107.5 percentage points against 16.0 for the preference share. That is the usual trade: more risk, more expected return.' } },
      { fig: { type: 'bars', title: 'Common swings far more than preference (one-year return)', unit: '%', dp: 1, items: [['Common, strong', 65.8], ['Common, average', 12.5], ['Common, weak', -41.7], ['Preference, strong', 12.0], ['Preference, average', 8.0], ['Preference, weak', -4.0]] } },
      { h3: 'How each feature shifts the risk' },
      { table: { caption: 'Effect of each feature for the investor, other things equal', head: ['Feature', 'Risk to investor', 'Return the investor asks for', 'Why'], rows: [
        ['Preference rather than common', 'Lower', 'Lower', 'Known dividend, earlier claim'],
        ['Cumulative', 'Lower', 'Lower', 'Missed dividends come back'],
        ['Non-cumulative', 'Higher', 'Higher', 'Missed dividends are lost'],
        ['Participating', 'Extra upside', 'Lower fixed dividend', 'Shares in very good years'],
        ['Convertible', 'Extra upside', 'Lower fixed dividend', 'Can become common'],
        ['Callable', 'Higher', 'Higher', 'Company can end it when it suits the company'],
        ['Putable', 'Lower', 'Lower', 'Holder can get out at a set price']
      ] } },
      { p: 'For the same company, and with nothing else changed, the usual order from riskiest to safest is: common, then callable non-cumulative preference, non-cumulative preference, cumulative preference, and cumulative putable preference. Expected return runs in the same order, highest first.' },
      { p: 'Other risks affect every type. A share of a foreign company brings currency risk. A fixed preference dividend loses buying power to inflation, while a common dividend has a chance to grow with prices. And a share that is hard to sell carries liquidity risk, which is the subject of the last part of this chapter.' },
      { trap: 'Compare like with like. “Preference shares are less risky than common shares” is about the same company. A preference share in a failing business is far riskier than the common shares of a strong one.' },
      { key: 'For one company, common is riskier than preference; cumulative and putable features lower the investor’s risk, non-cumulative and callable features raise it, and expected return follows.' }
    ] },

    { id: 'book-and-market', h: 'Book value and market value of equity', q: 'The accounts say one figure and the market says another: what is the equity worth?',
      link: 'You know what each share earns in different years. All those earnings leave a mark in two places, the company’s accounts and its share price, and the two rarely agree.',
      los: [0], blocks: [
      { h3: 'Two answers to one question' },
      { p: 'You bought a flat ten years ago for $80,000 and spent $10,000 on it. Your records say $90,000. A neighbour just sold the same flat for $150,000. Your records look back at what was put in. The sale price looks forward to what buyers expect to enjoy. A company’s equity has the same two values.' },
      { def: ['Book value of equity', 'Total assets less total liabilities on the balance sheet: what owners have put in plus the profits kept in the business.'] },
      { def: ['Market value of equity (market capitalisation)', 'The share price multiplied by the number of shares outstanding: what investors would pay today for all the common shares.'] },
      { p: 'Management can raise book value directly, by earning profit and keeping it. It cannot set market value. That depends on what investors expect about future profits, how risky they think those profits are, and how much return they ask for.' },
      { worked: { title: 'Worked example: Tidecross at the end of the year', setup: 'Common equity in the accounts was $50.0 million at the start of the year. Net income after interest and tax is $8.0 million. Preference dividends are $0.8 million and common dividends $3.0 million. There are 5 million common shares, trading at $16.00.',
        steps: [
          'Profit belonging to common holders: `$8.0 − $0.8 = $7.2` million',
          'Kept in the business: `$7.2 − $3.0 = $4.2` million',
          'Closing book value of common equity: `$50.0 + $4.2 = **$54.2 million**`',
          'Book value per share: `$54.2 ÷ 5 = **$10.84**`',
          'Market value: `5 × $16.00 = **$80.0 million**`',
          'Price-to-book ratio: `$16.00 ÷ $10.84 = **1.48**`'
        ],
        answer: 'Investors pay $1.48 for each $1.00 of recorded common equity. They must believe that the company will earn more with that dollar than they could elsewhere for the same risk.' } },
      { formula: 'Book value per share = (Total equity − Preference equity) ÷ Common shares outstanding; Price-to-book = Market price per share ÷ Book value per share', name: 'Book value per share and price-to-book' },
      { trap: 'Take the preference shares out first. Tidecross’s total equity is `$54.2 + $10.0 = $64.2` million, but dividing that by 5 million gives $12.84, which counts money that belongs to someone else.' },
      { h3: 'Why the two differ' },
      { list: [
        '**Things the accounts leave out.** A trusted brand, skilled people and know-how built inside the company mostly never appear as assets.',
        '**Old costs.** Many assets are recorded at what they cost, less wear, not at what they would fetch now.',
        '**The future.** Market value includes profits that have not happened yet. A price-to-book below 1 means investors expect poor returns or do not believe the asset values.'
      ] },
      { p: 'Book value and market value are both facts you can look up. Neither is the same as **intrinsic value**, your own estimate of what the share is really worth. The chapter Introduction to Equity Valuation compares the three.' },
      { key: 'Book value records what owners put in and left in; market value is what investors will pay for the future, and management can directly affect only the first.' }
    ] },

    { id: 'return-on-equity', h: 'Return on equity, and how it ties the two values together', q: 'How well does the company use the owners’ money, and is it well enough?',
      link: 'Price-to-book was above 1 because investors expect the company to earn a good return on its equity. That return can be measured, and it explains the gap between book and market.',
      los: [0], blocks: [
      { h3: 'Profit measured against the owners’ money' },
      { p: 'Two stalls each earn $5,000 a year. One needed $20,000 from its owner, the other $100,000. The first is clearly the better use of money: 25% a year against 5%. **Return on equity (ROE)** makes the same comparison for a company.' },
      { p: 'For common shareholders, use the profit that belongs to them, which is net income after preference dividends. Divide by the book value of common equity. Since equity changes during the year, most analysts use the average of the opening and closing figures. Some questions use the opening figure, so read what is asked.' },
      { formula: 'ROE = (Net income − Preferred dividends) ÷ Average book value of common equity', name: 'Return on equity for common shareholders' },
      { worked: { title: 'Worked example: Tidecross’s ROE', setup: 'Profit for common holders is $7.2 million. Common equity was $50.0 million at the start of the year and $54.2 million at the end.',
        steps: [
          'Average equity: `($50.0 + $54.2) ÷ 2 = $52.1` million',
          'ROE on average equity: `$7.2 ÷ $52.1 = **13.8%**`',
          'ROE on opening equity: `$7.2 ÷ $50.0 = 14.4%`'
        ],
        answer: 'Tidecross earned about 14 cents in the year on each dollar its owners have in the business, by the accounts.' } },
      { h3: 'Compare it with what owners require' },
      { p: 'Is 14% good? It depends on what shareholders could earn elsewhere at the same risk. That is their **required return**, and to the company it is the **cost of equity**. Unlike interest, it appears nowhere in the accounts, because nobody promised it. But if a company keeps earning less than this, investors sell and the price falls.' },
      { p: 'Here is the link to book and market value. Take a share with book value of $10.00 whose company pays out all its profit and never grows. Each year it earns and pays ROE × $10.00 for ever, so it can be priced like the plain preference share: dividend divided by required yield. Let owners require 10%.' },
      { table: { caption: 'Same book value of $10.00, required return 10%', head: ['ROE', 'Dividend per share', 'Price', 'Price-to-book'], rows: [
        ['14.4%', '`14.4% × $10 = $1.44`', '`$1.44 ÷ 0.10 = $14.40`', '1.44'],
        ['10.0%', '`10.0% × $10 = $1.00`', '`$1.00 ÷ 0.10 = $10.00`', '1.00'],
        ['7.0%', '`7.0% × $10 = $0.70`', '`$0.70 ÷ 0.10 = $7.00`', '0.70']
      ] } },
      { p: 'The pattern holds well beyond this simple case. A company expected to earn more than its owners require is worth more than book. One expected to earn exactly that is worth book. One expected to earn less is worth less than book. Growth can stretch the gap further, which is one reason Tidecross trades at 1.48 times book.' },
      { h3: 'When a rising ROE is not good news' },
      { p: 'ROE is a fraction, so it rises when profit rises or when equity shrinks. Only the first means that the business is doing better. A company can shrink its equity by borrowing to buy back its own shares, or by losing money.' },
      { worked: { title: 'Worked example: a higher ROE with no better business', setup: 'At the start of the year Tidecross borrows $20 million and uses it to buy back common shares. The extra interest costs $1.0 million after tax. The ferries earn exactly what they did before. Use opening equity.',
        steps: [
          'Profit for common holders: `$7.2 − $1.0 = $6.2` million, which is lower',
          'Opening common equity: `$50.0 − $20.0 = $30.0` million',
          'ROE: `$6.2 ÷ $30.0 = **20.7%**`, up from 14.4%'
        ],
        answer: 'ROE jumped while total profit fell. The owners now carry more debt ahead of them in the queue, so their risk went up as well.' } },
      { trap: 'A question may say ROE rose and ask what follows. Do not assume better management. Check whether net income grew or equity fell. The Financial Analysis Techniques chapter splits ROE into margin, turnover and leverage to show which.' },
      { key: 'ROE is profit for common holders over their book equity; when it is expected to beat the required return, market value sits above book value.' }
    ] },

    { id: 'listed-shares', h: 'Publicly listed shares: what the market adds', q: 'What do I gain when my share is listed on an exchange?',
      link: 'Features, returns and values have all been about the share itself. The same share can also sit in two very different places, and the first is the public market.',
      los: [1], blocks: [
      { h3: 'A buyer is always there' },
      { p: 'You own two watches worth about $500 each. One is a common model with dozens sold online every day. The other was made by a local craftsman. You can sell the first tonight at close to $500. The second needs the right buyer, and time. A **publicly listed** share is the first watch: it is admitted to trading on an exchange, and anyone can buy or sell it.' },
      { list: [
        '**Liquidity.** You can usually sell within seconds at close to the last price. A small company’s listed shares may trade far less.',
        '**A visible price.** Every trade is public, so the value of your holding is known all day. Many buyers and sellers with different views meet in one price. This is called **price discovery**.',
        '**Regular disclosure.** Listed companies must publish audited accounts, interim reports and important news to everyone at the same time.',
        '**Standard terms.** All shares of a class are identical, freely transferable and open to small investors.',
        '**Wide ownership.** Many holders have small stakes, so most have little influence. They vote, or they sell.'
      ] },
      { h3: 'What the listing costs' },
      { p: 'Listing is not free. The company pays fees, meets reporting rules and answers to a regulator. Its results are judged every few months, which can push managers towards short-term numbers. Rivals can read its accounts. For the investor, the price moves every day, sometimes for reasons that have little to do with the business.' },
      { h3: 'Listed shares of a foreign company' },
      { p: 'You can buy a foreign share directly on its home exchange, in its own currency. Or you may be able to buy a **depositary receipt**: a security that trades on another exchange and stands for shares of the foreign company held by a bank. An **American depositary receipt (ADR)** trades in the United States in dollars. A **global depositary receipt (GDR)** is issued outside the company’s home country and usually outside the United States.' },
      { trap: 'A dollar-priced receipt does not remove currency risk. If the foreign company’s home currency falls by 10% and nothing else changes, the dollar price of the receipt falls by about 10% too. Only the trading currency has changed.' },
      { key: 'Listing gives investors liquidity, a visible price, equal information and standard terms; the cost is regulation, short-term scrutiny and daily price swings.' }
    ] },

    { id: 'private-equity-securities', h: 'Private equity securities: no market, so more in the contract', q: 'If nobody can sell easily and no price is shown, why would anyone buy?',
      link: 'Take the market away and you lose the quick sale, the visible price and the regular news. Private investors make up for that in the price they pay and in the terms they write.',
      los: [1], blocks: [
      { h3: 'What a private equity security is' },
      { p: 'A **private equity security** is ownership that is not listed on a public exchange. It is sold to a small number of chosen buyers, mostly institutions such as pension funds, specialist funds and wealthy individuals, in a **private placement**. The buyers and the company agree the terms between them.' },
      { p: 'Three features set it apart. There is no active market, so it is **illiquid**: selling can take months and often needs consent. There is no quoted price, so value has to be negotiated or estimated. And there is far less public information, because the company does not have to file the reports that a listed company does.' },
      { h3: 'Three common situations' },
      { list: [
        '**Venture capital.** Money for young companies, from the first idea to the stage just before a listing. Most of these companies earn little or nothing yet. Investors take a minority stake, expect many failures and hope for a few very large wins.',
        '**Leveraged buyout (LBO).** A group of investors buys the whole of an established company, mostly with borrowed money. If the buyers include the company’s own managers, it is a **management buyout (MBO)**. The target needs steady cash flow to pay the debt.',
        '**Private investment in public equity (PIPE).** A listed company sells shares privately to selected investors, usually at a discount to the market price. It is quick and needs less paperwork than a public offer, which suits a company in a hurry.'
      ] },
      { worked: { title: 'Worked example: the price of speed in a PIPE', setup: 'A listed company’s shares trade at $16.00. It needs cash this month and sells 1 million new shares to two funds at an 8% discount.',
        steps: [
          'Price paid: `$16.00 × (1 − 0.08) = **$14.72**`',
          'Cash raised: `1,000,000 × $14.72 = $14.72` million',
          'Discount given away: `1,000,000 × ($16.00 − $14.72) = $1.28` million'
        ],
        answer: 'The company got its money fast. Its existing shareholders paid for the speed through dilution, because new shares were sold below their market value.' } },
      { trap: 'In a PIPE the **company** is public and the **sale** is private. The phrase “private investment in public equity” is often turned round in wrong answers.' },
      { h3: 'Terms that stand in for a market' },
      { p: 'A holder of a listed share who is unhappy can sell. A private holder cannot, so protection has to be written down. This is why the features from earlier in the chapter turn up here so often. Venture investors usually hold **convertible preference shares**: first in the queue if things go badly, common shareholders if things go well.' },
      { list: [
        '**Liquidation preference**: the investor takes back a set amount first when the company is sold.',
        '**Board seats and vetoes**: a direct say, instead of one small vote among thousands.',
        '**Information rights**: accounts and forecasts sent to the investor by contract.',
        '**Limits on sale**: existing owners may have the first right to buy, small holders may join a sale on the same terms (**tag-along**), and a majority may force the rest to sell with them (**drag-along**).'
      ] },
      { worked: { title: 'Worked example: preference or conversion at the exit', setup: 'A venture fund pays $6 million for convertible preference shares in a young company. On a sale of the company the fund may either take back its $6 million first, or convert into 30% of the common shares. There is no debt. The company is sold for $10 million, $20 million or $50 million.',
        steps: [
          'Sale at $10 million: converting gives `30% × $10 = $3` million. Take the **$6 million**; the founders get $4 million',
          'Sale at $20 million: converting gives `30% × $20 = $6` million. The two choices are equal',
          'Sale at $50 million: converting gives `30% × $50 = **$15 million**`. Convert; the founders get $35 million',
          'If the shares were participating instead, the $50 million sale would pay `$6 + 30% × ($50 − $6) = $19.2` million'
        ],
        answer: 'The fund owns 30% on paper, yet it receives 60% of a poor sale. The terms, not the percentage, decide who gets what.' } },
      { key: 'Private equity securities are sold by negotiation to a few investors; with no market to exit through, protection comes from contract terms and from the price paid.' }
    ] },

    { id: 'listed-against-private', h: 'Listed and private, set against each other', q: 'What is it worth to me to be able to sell whenever I like?',
      link: 'You have seen each side separately. This last section puts them together, because the exam asks for the contrast, and it shows what the differences do to price and return.',
      los: [1], blocks: [
      { h3: 'The differences line by line' },
      { table: { caption: 'Publicly listed and private equity securities', head: ['Feature', 'Publicly listed', 'Private'], rows: [
        ['Where it trades', 'On an exchange', 'By private agreement, if at all'],
        ['Liquidity', 'Usually high', 'Low, often for years'],
        ['Price', 'Seen in the market all day', 'Negotiated or estimated now and then'],
        ['Information', 'Public, regular, the same for all', 'Limited, sent to investors by contract'],
        ['Who can buy', 'Anyone', 'Mostly institutions and wealthy investors'],
        ['Terms', 'Standard', 'Negotiated, often preference shares with extras'],
        ['Influence of a holder', 'Usually small', 'Often strong, with board seats'],
        ['Typical holding time', 'From seconds to decades', 'Several years, until an exit'],
        ['Time view of managers', 'Pressure from frequent results', 'More room for long projects'],
        ['Cost of rules', 'High', 'Lower']
      ] } },
      { p: 'Remember what does **not** change. Both are residual claims, both have limited liability, and either kind of company can issue common and preference shares. The chapter on Organizational Forms covers how a company moves from private to public and back.' },
      { h3: 'What illiquidity does to the price' },
      { p: 'Would you pay the same for a flat you may sell at any time and for one you may not sell for seven years? Investors in private shares ask the same question and pay less. The reduction is often called a **discount for lack of marketability**.' },
      { worked: { title: 'Worked example: valuing a private company from a listed one', setup: 'A private ferry company earns $2.4 million a year. Similar listed companies trade at 15 times earnings. The buyer wants a 25% discount because the shares cannot be sold easily.',
        steps: [
          'Value if it were listed: `15 × $2.4 = $36` million',
          'Discount: `25% × $36 = $9` million',
          'Price the buyer will pay: `$36 − $9 = **$27 million**`, or 11.25 times earnings'
        ],
        answer: 'The same profit is worth less in private hands. When the company is later listed or sold, part of that discount can turn into return for the private investor.' } },
      { h3: 'What time does to the return' },
      { p: 'Private investors often quote a **multiple**: “we made three times our money”. A multiple says nothing about how long it took. Turn it into a yearly rate before you compare it with a listed share.' },
      { worked: { title: 'Worked example: three times your money, two waiting times', setup: 'A fund invests $1 and gets back $3 at the exit, with nothing in between. Find the yearly return if the exit comes after 5 years and if it comes after 7.',
        steps: [
          'Five years: `3^(1/5) − 1 = **24.6%**` a year',
          'On the calculator: `N = 5`, `PV = −1`, `PMT = 0`, `FV = 3`, then compute I/Y',
          'Seven years: `3^(1/7) − 1 = **17.0%**` a year. Change `N` to 7 and compute I/Y again'
        ],
        answer: 'Two more years of waiting cost over 7 percentage points a year. The private holder cannot choose to leave early, so the timing of the exit is a real risk.' } },
      { trap: 'Private values look calm because they are updated only now and then, not because the business is safer. A price that is not measured every day still changes. Do not choose “lower risk” because reported private returns move less.' },
      { p: 'The usual ways out are a listing on an exchange, a sale to another company, and a sale to another fund. The chapter Investments in Private Capital follows venture capital and buyouts through to the exit.' },
      { key: 'Private shares trade liquidity, visible prices and public information for influence, tailored terms and patience, so investors pay less for them and expect to earn more.' }
    ] }
  ],
  recap: [
    'A share is a residual claim: common owners get what is left of income and assets after everyone else, with no promised payment and no maturity.',
    'In liquidation the order is creditors, then preference shareholders, then common shareholders, and limited liability stops the loss at the amount invested.',
    'Companies use equity for long, uncertain or slow projects and as a cushion for lenders; only newly issued shares bring them cash.',
    'Selling new shares always dilutes the ownership of holders who do not buy, but it dilutes their wealth only if the price is too low.',
    'Preference shares have a fixed dividend and an earlier claim than common, but missing the dividend is not a default and most have no vote.',
    'Cumulative shares carry missed dividends forward; arrears plus the current dividend must be paid before common gets anything.',
    'Participating shares add an extra dividend or a share of sale proceeds; convertible shares can be swapped for a set number of common shares.',
    'The issuer calls and the investor puts: a call caps gains and raises the return investors ask for, a put limits losses and lowers it.',
    'Common is riskier than preference of the same company, and its expected return is higher.',
    'Book value looks back at money put in and kept; market value looks forward to expected profits.',
    'ROE is profit for common holders over common book equity; it can rise because profit grew or merely because equity shrank.',
    'A company expected to earn more on equity than its owners require is worth more than book value.',
    'Listed shares offer liquidity, visible prices and equal disclosure; private shares are illiquid, negotiated and lightly disclosed, but bring influence and tailored terms.',
    'Venture capital funds young companies, leveraged buyouts take over established ones with debt, and a PIPE is a private sale of shares by a listed company.'
  ],
  formulas: [
    ['Total return over one period', 'Total return = (P_1 − P_0 + D_1) ÷ P_0'],
    ['Fixed preferred dividend', 'Preferred dividend per share = Dividend rate × Par value'],
    ['Dividends in arrears', 'Arrears at end = Arrears at start + Dividend due − Dividend paid'],
    ['Conversion value', 'Conversion value = Conversion ratio × Common share price'],
    ['Conversion price', 'Conversion price = Par value ÷ Conversion ratio'],
    ['Plain perpetual preference share', 'Price = Annual dividend ÷ Required yield'],
    ['Book value per share', 'Book value per share = (Total equity − Preference equity) ÷ Common shares outstanding'],
    ['Price-to-book', 'Price-to-book = Market price per share ÷ Book value per share'],
    ['Return on equity', 'ROE = (Net income − Preferred dividends) ÷ Average book value of common equity']
  ],
  glossary: [
    ['Residual claim', 'The owners’ right to whatever is left after all other claims are met.'],
    ['Common (ordinary) share', 'The basic ownership security, with a residual claim and usually a vote.'],
    ['Preference share (preferred stock)', 'A share that ranks ahead of common for a usually fixed dividend and for assets.'],
    ['Par value', 'The face value of a preference share, used to work out its dividend and what it is due in liquidation.'],
    ['Limited liability', 'The rule that a shareholder can lose no more than the amount invested.'],
    ['Liquidation', 'Closing a company, selling its assets and paying claims in order of rank.'],
    ['Dilution', 'The fall in an existing owner’s share of a company when new shares are issued.'],
    ['Pre-emptive right', 'The right of existing owners to buy new shares first, in proportion to their holdings.'],
    ['Arrears', 'Cumulative preference dividends that were missed and still have to be paid before any common dividend.'],
    ['Conversion ratio', 'The number of common shares received for one convertible preference share.'],
    ['Callable share', 'A share the issuer may buy back at a set price.'],
    ['Putable share', 'A share the holder may sell back to the issuer at a set price.'],
    ['Book value of equity', 'Assets less liabilities as recorded on the balance sheet.'],
    ['Market capitalisation', 'Share price multiplied by the number of shares outstanding.'],
    ['Cost of equity', 'The return shareholders require for the risk they take, which the company must earn to keep them satisfied.'],
    ['Depositary receipt', 'A security traded on one exchange that stands for shares of a foreign company held by a bank.'],
    ['Private placement', 'The sale of securities by private agreement to a small group of chosen investors.'],
    ['Venture capital', 'Equity funding for young companies with high risk and high potential.'],
    ['Leveraged buyout', 'The purchase of a whole company paid for mostly with debt.'],
    ['PIPE', 'A private sale of shares by a company that is already listed.'],
    ['Liquidation preference', 'The amount an investor takes back first when a private company is sold.'],
    ['Discount for lack of marketability', 'The reduction in value applied to shares that are hard to sell.']
  ],
  checks: [
    ['(10-0.06*40-0.2*4)/5', '1.36'], ['(5-0.06*40-0.2*4)/5', '0.36'], ['100*(1-(5-3.2)/(10-3.2))', '73.5'],
    ['(75-40-10)/5', '5.00'], ['(46-40)*1e6/2e5', '30'],
    ['100*0.25/5', '5.00'], ['100*0.25/6', '4.17'], ['(5*16+12)/6', '15.33'], ['250000*(16-(5*16+12)/6)', '166,667'],
    ['100*((12.9+0.6)/12-1)', '12.5'], ['100*0.6/12', '5.0'], ['100*0.9/12', '7.5'],
    ['0.08*50', '4.00'], ['200000*0.08*50', '800,000'], ['100*4/53', '7.55'],
    ['0.8*2-0.5', '1.1'], ['(5-(3*0.8-0.5))/5', '0.62'], ['(5-0.8)/5', '0.84'], ['3*0.8', '2.4'], ['0.5+0.8', '1.3'],
    ['4+(0.9-0.6)', '4.30'], ['200000*(0.9-0.6)', '60,000'],
    ['(120-40-10)/5', '14.00'], ['(120-40-10)/5.2', '13.46'], ['50+(120-40-10)/5.2', '63.46'],
    ['50/4', '12.50'], ['100*(50/(4*10)-1)', '25'], ['4*9.5', '38'], ['4*16', '64'], ['100*(4*16/50-1)', '28'], ['4*0.6', '2.40'],
    ['4/0.06', '66.67'], ['100*(4/0.06/50-1)', '33.3'], ['100*(52/50-1)', '4.0'], ['4/0.1', '40.00'], ['100*(1-4/0.1/50)', '20.0'], ['100*(48/50-1)', '−4.0'], ['52*0.06', '3.12'],
    ['4/0.07', '57.14'], ['4/0.09', '44.44'], ['400/52', '7.69'], ['400/48', '8.33'],
    ['100*(27/20-1)', '35'], ['100*(34/20-1)', '70'], ['100*(1-18/20)', '10'], ['100*(1-13/20)', '35'],
    ['100*(19+0.9-12)/12', '65.8'], ['100*(7-12)/12', '−41.7'], ['100*(52+4-50)/50', '12.0'], ['100*4/50', '8.0'], ['100*(44+4-50)/50', '−4.0'],
    ['100*((19.9+13.5+7)/3/12-1)', '12.2'], ['100*((56+54+48)/3/50-1)', '5.3'], ['100*(19.9-7)/12', '107.5'], ['100*(56-48)/50', '16.0'],
    ['50+8-0.8-3', '54.2'], ['(50+8-0.8-3)/5', '10.84'], ['5*16', '80.0'], ['16/((50+8-0.8-3)/5)', '1.48'], ['(54.2+10)/5', '12.84'],
    ['100*5000/20000', '25'], ['(50+54.2)/2', '52.1'], ['100*7.2/((50+54.2)/2)', '13.8'], ['100*7.2/50', '14.4'],
    ['0.144*10/0.1', '14.40'], ['0.07*10/0.1', '7.00'], ['100*(7.2-1)/(50-20)', '20.7'],
    ['16*0.92', '14.72'], ['16-16*0.92', '1.28'],
    ['Math.max(6,0.3*50)', '15'], ['6+0.3*(50-6)', '19.2'], ['100*6/10', '60'],
    ['15*2.4', '36'], ['15*2.4*0.75', '27'], ['15*0.75', '11.25'], ['100*(3**(1/5)-1)', '24.6'], ['100*(3**(1/7)-1)', '17.0']
  ]
});
