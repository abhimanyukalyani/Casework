/* Level I Equities, Learning Module 4: Sources of Equity Returns.
   Original teaching text written for this site. */
LESSON('r1-equity-04', {
  minutes: 95,
  why: 'People buy shares to end up with more money than they started with. This chapter shows exactly where that extra money comes from, and how to measure it without fooling yourself. You learn to calculate price and total return, to follow a dividend from the day it is announced to the day it is paid, and to see what special dividends, splits, reverse splits and buybacks really do to a shareholder’s wealth. The valuation chapters that follow all rest on these ideas, because a share is worth something only for the cash and growth it is expected to bring.',
  before: ['r1-quant-01', 'r1-equity-01'],
  outcomes: [
    'Explain what cash dividends, stock dividends, stock splits, reverse stock splits and share repurchases are, why companies use each one, and what each does to the share count, per-share figures and shareholder wealth',
    'Explain the order and meaning of the dates in a dividend’s life, and work out who receives it',
    'Calculate the price return and the total return on a share, including when dividends are reinvested, the share count changes or the share is priced in a foreign currency'
  ],
  /* the path through the chapter: each part says why it comes where it does */
  parts: [
    { from: 'two-ways', h: 'Measure the return', why: 'You cannot discuss where a return comes from until you can measure one, so the arithmetic comes first.' },
    { from: 'cash-dividends', h: 'Follow a cash dividend', why: 'Dividends were just a number in the formula. Now see what they are, what they do to the share price, and who gets them.' },
    { from: 'splits', h: 'Change the number of shares', why: 'Some company actions look like gifts but move no cash at all, and they wreck a careless return calculation.' },
    { from: 'buyback-methods', h: 'Return cash by buying shares', why: 'A buyback joins the last two parts: cash leaves, as with a dividend, and the share count changes, as with a split.' },
    { from: 'long-run', h: 'Explain a return over many years', why: 'With every piece in hand, you can say what drove a long-run return and what could drive the next one.' }
  ],
  sections: [
    { id: 'two-ways', h: 'Two ways a share pays you: price return and total return', q: 'How does owning a share make you money, and how much did it make?',
      link: 'Every later idea in this chapter is judged by one test: what did it do to the owner’s money? So we start with the simplest measure of that.',
      los: [2], blocks: [
      { h3: 'Rent and resale' },
      { p: 'Suppose you buy a small flat. You can make money from it in two ways. A tenant can pay you rent while you own it, and you may sell the flat for more than you paid. A share works the same way.' },
      { p: 'A **share** is a slice of ownership in a company. While you own it, the company may send you some cash, called a **dividend**. When you sell, you may get more or less than you paid. The change in the price is your **capital gain** if it is a rise, or **capital loss** if it is a fall.' },
      { h3: 'The company we use all chapter' },
      { p: '**Wrenfield Cycles** is an invented company that makes bicycles. It has 10 million shares and each one trades at $40.00 today. The table gives the other facts we need. Each per-share figure is the company’s total divided by 10 million.' },
      { table: { caption: 'Wrenfield Cycles today', head: ['Item', 'Whole company', 'Per share'], rows: [
        ['Market value of all the shares (market capitalisation)', '$400 million', '$40.00'],
        ['Net income (profit after every cost and tax)', '$25 million', '$2.50'],
        ['Dividends paid in a year', '$10 million', '$1.00'],
        ['Book value of equity (assets less debts in the accounts)', '$200 million', '$20.00'],
        ['Spare cash, included in the market value', '$60 million', '$6.00']
      ] } },
      { p: 'Profit per share has its own name: **earnings per share (EPS)**, here $2.50. The company has no debt. Our investor is Asha, who buys 100 shares at $40.00 and so pays $4,000.' },
      { h3: 'The return from price alone' },
      { p: 'A year later the share trades at $43.00. Asha is $3.00 a share better off from the price. Is that good? On a $4 share it would be huge; on a $400 share it would be tiny. So we divide the gain by what she paid. The result is the **price return**, also called the capital gains yield.' },
      { formula: 'Price return = (P₁ − P₀) ÷ P₀', name: 'Price return', vars: [['P₀', 'price at the start'], ['P₁', 'price at the end']] },
      { worked: { title: 'Worked example: Asha’s price return', setup: 'Asha buys at $40.00. One year later the price is $43.00.',
        steps: [
          'Change in price: `43.00 − 40.00 = 3.00`',
          'Divide by the starting price: `3.00 ÷ 40.00 = 0.075`',
          'As a percentage: `0.075 × 100 = **7.5%**`'
        ],
        answer: 'Each dollar Asha put in grew to $1.075 through the price alone. On her $4,000 that is $300.' } },
      { p: 'Asha has not sold. Her gain is **unrealised**, meaning it exists on paper. It becomes **realised** when she sells. The return for the year is 7.5% either way, because she could have sold at $43.00. Whether she did matters for her tax bill, not for the calculation.' },
      { trap: 'Always divide by the starting price. `3.00 ÷ 43.00 = 7.0%` uses the ending price and answers no question the exam asks.' },
      { h3: 'Count all the money' },
      { p: 'The price return counts the resale value and ignores the rent. Over the year Wrenfield also paid Asha a dividend of $1.00 a share. She holds a share worth $43.00 and also has $1.00 in cash. Leaving out that dollar would be like judging a flat by its resale price and forgetting a year of rent.' },
      { p: 'The **total return** counts both. Add the dividend to the change in price, then divide by the starting price.' },
      { formula: 'Total return = (P₁ − P₀ + D) ÷ P₀', name: 'Total return on a share', vars: [['P₀', 'price at the start'], ['P₁', 'price at the end'], ['D', 'dividends received per share during the period']], where: 'This is the holding period return from the quantitative chapters, written for a share.' },
      { worked: { title: 'Worked example: Asha’s total return', setup: 'Start price $40.00, end price $43.00, dividend $1.00.',
        steps: [
          'Change in price plus dividend: `43.00 − 40.00 + 1.00 = 4.00`',
          'Divide by the starting price: `4.00 ÷ 40.00 = 0.10`, so `**10.0%**`'
        ],
        answer: 'Asha earned 10.0% in all. On $4,000 that is $400: $300 from the price and $100 of dividends.' } },
      { h3: 'Splitting it into two parts' },
      { p: 'Divide each part by the starting price separately and the total return falls into two pieces. The dividend divided by the starting price is the **dividend yield** for the period.' },
      { formula: 'Total return = D ÷ P₀ + (P₁ − P₀) ÷ P₀', name: 'Dividend yield plus price return', where: 'The first piece is the dividend yield. The second is the price return.' },
      { p: 'For Asha: `1.00 ÷ 40.00 = 2.5%` from the dividend and 7.5% from the price, which add to 10.0%.' },
      { h3: 'When the price falls' },
      { p: 'The same formula handles a bad year. The dividend can never be negative, so the total return is never below the price return. It softens a loss but does not always cancel it.' },
      { worked: { title: 'Worked example: a losing year', setup: 'In year 2 the share falls from $43.00 to $38.70. Wrenfield pays a dividend of $1.29.',
        steps: [
          'Price return: `(38.70 − 43.00) ÷ 43.00 = −4.30 ÷ 43.00 = −10.0%`',
          'Dividend yield: `1.29 ÷ 43.00 = 3.0%`',
          'Total return: `−10.0% + 3.0% = **−7.0%**`'
        ],
        answer: 'The new starting price is $43.00, the price at the start of year 2, not the $40.00 Asha first paid. Each year is measured from its own start.' } },
      { h3: 'Price indexes and total return indexes' },
      { p: 'A share index tracks a whole market with one number. A **price return index** follows prices only. A **total return index** also assumes that every dividend is put back into the index. The headline number on the news is often a price index, so it understates what investors earned. When you compare a fund with an index, compare like with like: a fund that keeps its dividends must be set against a total return index.' },
      { trap: 'Read which return the question wants. If it says **price return** or **capital appreciation**, a dividend in the data is there to tempt you. If it says **return**, **total return** or **holding period return**, the dividend must be in.' },
      { key: 'A share pays its owner through dividends and through a change in price; total return counts both and divides by the starting price, so it equals the dividend yield plus the price return.' }
    ] },

    { id: 'reinvesting', h: 'Reinvested dividends and returns over several years', q: 'What happens if you use each dividend to buy more shares?',
      link: 'You can now measure one year at a time. Most people hold shares for many years, and then it matters what they do with the cash they receive along the way.',
      los: [2], blocks: [
      { h3: 'Dividends that buy more dividends' },
      { p: 'Picture a small orchard. You could sell all the apples each autumn. Or you could plant some of the seeds, so that next year there are more trees giving more apples. **Reinvesting** a dividend means planting the seeds: you use the cash to buy more shares, and the new shares earn their own price changes and their own dividends.' },
      { p: 'Some companies and brokers do this automatically through a **dividend reinvestment plan (DRIP)**, often with fractions of a share.' },
      { worked: { title: 'Worked example: Asha’s two years with the dividend reinvested', setup: 'Asha buys 100 shares at $40.00. At the end of year 1 the price is $43.00 and she receives $1.00 a share, which she reinvests at $43.00. At the end of year 2 the price is $38.70 and the dividend is $1.29 a share.',
        steps: [
          'Cash received at the end of year 1: `100 × 1.00 = 100`, so $100',
          'New shares bought: `100 ÷ 43.00 = 2.3256`, so she owns 102.3256 shares',
          'Each share is worth its price plus its dividend at the end of year 2: `38.70 + 1.29 = 39.99`',
          'Her total: `102.3256 × 39.99 = 4,092.00`',
          'Two-year return: `4,092.00 ÷ 4,000 − 1 = **2.30%**`'
        ],
        answer: 'Asha has $4,092 after two years, up 2.30% in all.' } },
      { h3: 'The quick way: multiply the yearly returns' },
      { p: 'You do not have to count shares. Reinvesting means that the whole pot, dividends included, goes into the next year. So the pot simply grows by each year’s total return in turn. The two total returns were 10.0% and −7.0%.' },
      { formula: '1 + R = (1 + r₁) × (1 + r₂) × ... × (1 + r_n)', name: 'Total return over several years, dividends reinvested', vars: [['R', 'total return over the whole period'], ['r_n', 'total return in year n']], where: 'The average yearly rate is `(1 + R)^(1/n) − 1`.' },
      { p: 'Check: `1.10 × 0.93 = 1.0230`, so the return is 2.30%, the same as before. The average per year is `1.0230^(1/2) − 1 = 1.14%`. This is the **geometric mean** from the quantitative chapters.' },
      { trap: 'Do not add yearly returns. `10.0% − 7.0% = 3.0%` is wrong because the 7.0% loss falls on a larger pot than the one Asha started with.' },
      { h3: 'Without reinvesting' },
      { p: 'If Asha had kept the cash in a drawer, she would hold 100 shares at $38.70 plus two dividends: `3,870 + 100 + 129 = 4,099`, or $4,099. That is slightly more than $4,092. Her reinvested $100 bought shares at $43.00 just before they fell. Reinvesting is not free money. It puts more of your wealth in the share, which helps when returns are good and hurts when they are bad.' },
      { h3: 'Why it matters so much over long periods' },
      { p: 'Over decades, with positive returns, the effect is large. Suppose a share’s price grows 5.0% a year and each year’s dividend is 2.5% of the price at the start of that year. The total return is 7.5% a year. Put in $10,000 and wait 20 years.' },
      { worked: { title: 'Worked example: twenty years with and without the dividends', setup: 'Start with $10,000. Price growth is 5.0% a year and total return is 7.5% a year.',
        steps: [
          'Price only: `10,000 × 1.05²⁰ = 26,533`',
          'With all dividends reinvested: `10,000 × 1.075²⁰ = 42,479`',
          'Difference: `42,479 − 26,533 = **15,946**`',
          'BA II Plus: press 20 N, 7.5 I/Y, 10,000 +/− PV, 0 PMT, then CPT FV to see 42,479. To find the yearly rate from the two values instead, enter FV and compute I/Y.'
        ],
        answer: 'A yield of only 2.5% a year ends up supplying almost $16,000 of the $42,479, because the reinvested dividends grow too.' } },
      { fig: { type: 'line', title: 'Reinvested dividends pull away from the price line', x: 'Years held', y: 'Value of $10,000 ($ thousand)', series: [
        { name: 'Dividends reinvested', pts: [[0, 10], [5, 14.36], [10, 20.61], [15, 29.59], [20, 42.48]] },
        { name: 'Price only', dash: true, pts: [[0, 10], [5, 12.76], [10, 16.29], [15, 20.79], [20, 26.53]] }
      ], note: 'Price growth 5.0% a year, dividend yield 2.5% a year.' } },
      { h3: 'More than one dividend in a year' },
      { p: 'Many companies pay twice or four times a year. If the question gives one starting price, one ending price and several dividends, add the dividends together and use the ordinary formula. If it also gives the price on each dividend date, you can link the shorter periods for a more exact answer.' },
      { worked: { title: 'Worked example: two dividends in one year', setup: 'A share starts at $50.00. After six months it pays $0.80 and trades at $52.00. After twelve months it pays another $0.80 and trades at $54.00.',
        steps: [
          'Simple version: `(54.00 − 50.00 + 1.60) ÷ 50.00 = **11.20%**`',
          'First half: `(52.00 + 0.80) ÷ 50.00 = 1.0560`',
          'Second half: `(54.00 + 0.80) ÷ 52.00 = 1.0538`',
          'Linked: `(52.80 ÷ 50.00) × (54.80 ÷ 52.00) − 1 = **11.29%**`'
        ],
        answer: 'The linked answer is a little higher because the first dividend was put back to work for six months.' } },
      { key: 'With dividends reinvested, multiply the yearly total returns together; over long periods the reinvested dividends can supply a large share of the final wealth.' }
    ] },

    { id: 'currency', h: 'Shares in a foreign currency', q: 'What happens to your return when the share is priced in someone else’s money?',
      link: 'So far the investor spent the same dollars the share was priced in. For an investor abroad there is one more source of gain or loss.',
      los: [2], blocks: [
      { h3: 'Two investments in one' },
      { p: 'Lena lives in Germany and spends euros. To buy an American share she must first buy dollars. When she is done she must turn dollars back into euros. So she really owns two things: a share, and the dollars it is priced in. Either can go up or down.' },
      { p: 'The return measured in the share’s own currency is the **local return**. The return measured in the investor’s money is the **domestic currency return**.' },
      { h3: 'Following the euros' },
      { worked: { title: 'Worked example: Lena buys Wrenfield from Germany', setup: 'Lena buys 100 shares at $40.00 when one dollar costs €0.920. A year later the price is $43.00, she has received $1.00 a share, and one dollar is worth €0.874. She changes everything back at that rate.',
        steps: [
          'Euros paid: `4,000 × 0.920 = 3,680`',
          'Dollars at the end: `4,300 + 100 = 4,400`',
          'Euros at the end: `4,400 × 0.874 = 3,845.60`',
          'Return in euros: `3,845.60 ÷ 3,680 − 1 = **4.5%**`'
        ],
        answer: 'Asha earned 10.0% on the same share. Lena earned 4.5%, because the dollars she got back bought fewer euros.' } },
      { h3: 'The short formula' },
      { p: 'Each dollar grew by a factor of 1.10. Each dollar’s value in euros shrank by a factor of `0.874 ÷ 0.920 = 0.95`, a fall of 5.0%. Lena’s money went through both, one after the other, so the two factors multiply.' },
      { formula: 'R_DC = (1 + R_FC) × (1 + R_FX) − 1', name: 'Return in the investor’s own currency', vars: [['R_DC', 'return in the investor’s (domestic) currency'], ['R_FC', 'total return in the share’s (foreign) currency'], ['R_FX', 'percentage change in the value of the foreign currency, measured in the domestic currency']] },
      { p: 'Check: `1.10 × 0.95 − 1 = 4.5%`. If the dollar had risen 5.0% instead, Lena would have earned `1.10 × 1.05 − 1 = 15.5%`. The same share, the same year, and a result anywhere from 4.5% to 15.5% depending on the currency.' },
      { trap: 'Adding is only a rough guide. `10.0% − 5.0% = 5.0%` misses the last piece, `0.10 × (−0.05) = −0.5%`, which is the currency loss on the gain itself. Exam options often include the added version.' },
      { h3: 'Quote the currency the right way round' },
      { p: '`R_FX` must be the change in the **foreign** currency’s value. That needs a quote in domestic money per one unit of foreign money, here euros per dollar. The same facts quoted as dollars per euro run from `1 ÷ 0.920 = 1.0870` to `1 ÷ 0.874 = 1.1442`. That number went up by 5.26%, and it means the euro rose, so the dollar fell.' },
      { tip: 'If the quote is the wrong way round, turn it over first (1 divided by each rate) and only then work out the percentage change. Then ask in words: did the money I am holding get stronger? If yes, `R_FX` is positive.' },
      { key: 'For a foreign share, multiply one plus the local return by one plus the change in the foreign currency’s value, then subtract one.' }
    ] },

    { id: 'cash-dividends', h: 'Cash dividends, and what they do to your wealth', q: 'When a company sends you cash, are you richer?',
      link: 'You can measure a return with a dividend in it. Now look at the dividend itself: what it is, why it is paid, and where the money comes from.',
      los: [0], blocks: [
      { h3: 'Moving money between your own pockets' },
      { p: 'You own a small café outright. The till holds $500 that the café does not need. You take $400 home. You have $400 more in your purse, and your café is worth $400 less, because its till is lighter. You are exactly as rich as before. A dividend is the same event with many owners.' },
      { h3: 'What a cash dividend is' },
      { def: ['Cash dividend', 'A payment of cash by a company to its shareholders, the same amount for every share of the same class. It is decided by the board of directors, and in some countries the shareholders must also approve it.'] },
      { p: 'Lenders must be paid interest. Ordinary shareholders have no such right. A dividend on ordinary shares becomes a debt of the company only once it has been declared. Preference shares come first in the queue and usually have a stated dividend, as the chapter on equity features explains.' },
      { list: [
        '**Regular dividend**: paid on a steady timetable, such as every quarter, half-year or year. Companies try hard not to cut it, because investors read a cut as bad news. So they raise it only when they believe the higher level can last.',
        '**Special (or extra) dividend**: a one-off payment. It suits a windfall, such as the sale of a business, or an unusually good year. It carries no promise to repeat.',
        '**Variable dividend**: some companies whose profits swing with the economy pay a small regular amount and top it up in good years, or pay a set share of each year’s profit.',
        '**Liquidating dividend**: a payment that returns the owners’ own capital rather than profit, for example when a company is winding up. Economically it is a return of what was invested, not a return on it.'
      ] },
      { h3: 'Your wealth before and after' },
      { p: 'Wrenfield sells an old warehouse and decides to pay a special dividend of $4.00 a share. Cash is part of what the shares are worth, so when it leaves, the shares are worth less.' },
      { worked: { title: 'Worked example: a $4.00 special dividend', setup: 'Wrenfield has 10 million shares at $40.00, worth $400 million in total. It pays out $4.00 on each. Ignore tax. Asha holds 100 shares.',
        steps: [
          'Cash paid out: `10 × 4.00 = 40`, so $40 million',
          'Value of the company afterwards: `400 − 40 = 360`, so $360 million',
          'Price afterwards: `360 ÷ 10 = 36.00`, so $36.00 a share',
          'Asha’s shares: `100 × 36.00 = 3,600`',
          'Asha’s cash: `100 × 4.00 = 400`',
          'Asha’s wealth: `3,600 + 400 = **4,000**`, the same as before'
        ],
        answer: 'The price fell by the dividend. The payment changed the form of Asha’s wealth, not its size.' } },
      { p: 'This explains why total return is the honest measure. The price return from this event alone is `−4.00 ÷ 40.00 = −10.0%`, which looks like a disaster. The total return is `(36.00 − 40.00 + 4.00) ÷ 40.00 = 0%`, which is the truth.' },
      { trap: 'A statement such as "a cash dividend increases shareholder wealth" is false in the simple case with no tax. The dividend itself adds nothing. The wealth was created earlier, when the company earned the money.' },
      { h3: 'What changes in the accounts' },
      { p: 'Cash falls and **retained earnings** (profits kept in the business over the years) fall by the same amount. So total assets and total equity both drop. The company has less cash to meet its bills, and any debt is now larger compared with its equity. EPS does not change at once, because neither the profit nor the share count has moved.' },
      { h3: 'Why pay one at all?' },
      { list: [
        '**Too few good projects.** If the company cannot earn a fair return on the cash, owners would rather have it.',
        '**A signal.** Raising a regular dividend costs real money every year, so it is a believable sign that managers expect good profits.',
        '**Discipline.** Cash that has been paid out cannot be wasted on a pointless takeover.',
        '**Demand for income.** Retired people, pension funds and others like regular cash. Some funds may hold only shares that pay dividends.'
      ] },
      { h3: 'Three quick measures' },
      { table: { caption: 'Wrenfield’s regular dividend of $1.00 on EPS of $2.50 and a price of $40.00', head: ['Measure', 'Formula', 'Result', 'What it tells you'], rows: [
        ['Payout ratio', '`1.00 ÷ 2.50`', '40%', 'Share of profit paid out'],
        ['Dividend cover', '`2.50 ÷ 1.00`', '2.5 times', 'How safely profit covers the dividend'],
        ['Dividend yield', '`1.00 ÷ 40.00`', '2.5%', 'Cash income per dollar invested']
      ] } },
      { tip: 'A very high dividend yield is often a warning. Yield is dividend divided by price, so a collapsing price pushes it up. The market may be expecting the dividend to be cut.' },
      { key: 'A cash dividend moves value from the company to the shareholder: with no tax, the price falls by the dividend and total wealth is unchanged.' }
    ] },

    { id: 'dates', h: 'The dates in a dividend’s life', q: 'If you buy the share today, will you get the dividend?',
      link: 'The price falls when the right to the dividend is gone. That raises a practical question: on which day exactly does that right pass from seller to buyer?',
      los: [1], blocks: [
      { h3: 'Why there has to be a cut-off' },
      { p: 'Imagine handing out party bags. Guests keep arriving and leaving, so you must say, "Everyone on the list at six o’clock gets one." Shares change hands all day, so a company needs a list too. The complication is that a buyer’s name does not reach the list on the day of the trade.' },
      { p: 'After a trade, the shares and the money take a short time to change hands. This is **settlement**. T+1 means one business day after the trade date; T+2 means two. The United States, Canada and India use T+1, and other markets have been moving towards it. A question should tell you which to use.' },
      { h3: 'The dates in order' },
      { list: [
        '**Declaration date**: the company announces the dividend, its size and the dates that follow. From here the company owes the money, unless its shareholders still have to approve it.',
        '**Ex-dividend date (ex-date)**: the first day on which a buyer does **not** get the dividend. "Ex" means "without". Buy on or after this day and the seller keeps the dividend.',
        '**Record date (holder-of-record date)**: the company looks at its list. Whoever is on it gets the dividend.',
        '**Payment date**: the cash is sent out, often some weeks after the record date.'
      ] },
      { p: 'Up to the day before the ex-date the share trades **cum dividend**, which means "with the dividend". That day is the last chance to buy and still be paid.' },
      { h3: 'Finding the ex-date from the record date' },
      { p: 'The company picks the record date. The ex-date then follows from the settlement rule. Work backwards. A buyer must have settled by the record date to be on the list. With T+1, a trade the business day before the record date settles just in time. A trade on the record date itself settles a day late. So under T+1 the ex-date and the record date are the same day.' },
      { p: 'With T+2, a trade must happen two business days before the record date. A trade one business day before settles too late. So under T+2 the ex-date is one business day before the record date.' },
      { worked: { title: 'Worked example: the last day to buy', setup: 'Wrenfield declares a $1.00 dividend on Monday 2 March. The record date is Friday 20 March and the payment date is Friday 10 April. There are no holidays in between.',
        steps: [
          'T+1 market: a purchase on Thursday 19 March settles on Friday 20 March, in time',
          'A purchase on Friday 20 March settles on Monday 23 March, too late. So the ex-date is Friday 20 March',
          'T+2 market: a purchase on Wednesday 18 March settles on Friday 20 March, in time',
          'A purchase on Thursday 19 March settles on Monday 23 March, too late. So the ex-date is Thursday 19 March'
        ],
        answer: 'Last day to buy with the dividend: Thursday 19 March under T+1, Wednesday 18 March under T+2. It is always the business day before the ex-date.' } },
      { fig: { type: 'timeline', title: 'Wrenfield’s dividend under T+1, from announcement to cash', from: 1, to: 5, unit: 'Step', flows: [[1, '2 Mar', 'Declared'], [2, '19 Mar', 'Last buy'], [3, '20 Mar', 'Ex-date'], [4, '20 Mar', 'Record'], [5, '10 Apr', 'Paid']], note: 'Steps are in order, not to scale. Under T+1 the ex-date and the record date fall on the same day.' } },
      { p: 'Weekends and holidays do not count. If the record date were Monday 23 March, the ex-date under T+2 would be Friday 20 March, one **business** day earlier.' },
      { table: { caption: 'Who gets the dividend? T+1 market, record date Friday 20 March', head: ['What happens', 'Who is paid', 'Why'], rows: [
        ['Ben sells to Cara on Thursday 19 March', 'Cara', 'She bought before the ex-date'],
        ['Ben sells to Cara on Friday 20 March', 'Ben', 'She bought on the ex-date'],
        ['Cara buys on 19 March and sells on 20 March', 'Cara', 'She held at the start of the ex-date'],
        ['Cara buys on 25 March, before the payment date', 'Whoever owned it just before the ex-date', 'Cara is too late; the payment date does not decide']
      ] } },
      { trap: 'The exam likes "she bought the share before the payment date" or "before the record date". Neither settles the matter. Only one test counts: did she buy **before the ex-date**?' },
      { h3: 'What the price does on the ex-date' },
      { p: 'On the last cum-dividend day a buyer pays for the share and for the dividend that comes with it. Next morning a buyer gets the share alone. So, all else equal, the price opens lower by about the amount of the dividend. In real markets other news moves the price at the same time. Tax can also make the drop a little different from the full dividend.' },
      { worked: { title: 'Worked example: reading the ex-date price', setup: 'Wrenfield closes at $40.00 on the last day with the dividend. On the ex-date it closes at $39.30. The dividend is $1.00.',
        steps: [
          'Price the share would open at with no other news: `40.00 − 1.00 = 39.00`',
          'Price return for the day: `(39.30 − 40.00) ÷ 40.00 = −1.75%`',
          'Total return for the day: `(39.30 − 40.00 + 1.00) ÷ 40.00 = **+0.75%**`'
        ],
        answer: 'The screen shows a fall, yet it was a good day for the holder. The dividend counts in the return on the ex-date, when the right to it is earned, even though the cash arrives later.' } },
      { p: 'It follows that buying just before the ex-date to "grab" the dividend is no bargain. You pay $1.00 more for the share and get $1.00 back.' },
      { tip: 'Keep the order with the letters **D, E, R, P**: declared, ex, record, paid. The ex-date never comes after the record date in the standard timetable.' },
      { key: 'Dates run declaration, ex-dividend, record, payment; buy before the ex-date to receive the dividend, and expect the price to fall by about the dividend on that date.' }
    ] },

    { id: 'splits', h: 'Stock splits and stock dividends', q: 'If a company gives you more shares for nothing, what have you gained?',
      link: 'A cash dividend moves money out and leaves the share count alone. The next group of actions does the reverse: the share count changes and no money moves.',
      los: [0], blocks: [
      { h3: 'Cutting the pizza into more slices' },
      { p: 'You order a pizza cut into four slices. The waiter offers to cut it into eight. You now have twice as many slices and exactly as much pizza. A stock split is that offer made to every shareholder at once.' },
      { h3: 'Three names for more slices' },
      { list: [
        '**Stock split (forward split)**: each old share is replaced by a larger number of new ones. In a 2-for-1 split, one share becomes two. In a 3-for-2 split, two shares become three.',
        '**Stock dividend**: the company gives holders extra shares instead of cash, stated as a percentage. A 10% stock dividend gives 10 new shares for every 100 held.',
        '**Bonus issue**: the name for a stock dividend in some markets, stated as new for old. A 1-for-1 bonus gives one **extra** share for each one held, so the holder ends with two.'
      ] },
      { p: 'Every holder receives new shares in the same proportion, so nobody’s slice of the company grows or shrinks. Asha owned 100 shares out of 10 million before. After a 2-for-1 split she owns 200 out of 20 million. Both are 0.001%.' },
      { h3: 'The new price' },
      { p: 'The company has received nothing and paid nothing, so its total value stays the same. The same value is now spread over more shares. Each share must therefore be worth proportionately less.' },
      { formula: 'New price = Old price × (Old number of shares ÷ New number of shares)', name: 'Price after a split or stock dividend', where: 'All else equal. EPS and dividends per share are adjusted by the same fraction.' },
      { worked: { title: 'Worked example: a 2-for-1 split, a 3-for-2 split and a 10% stock dividend', setup: 'Start from Wrenfield today: $40.00 a share, EPS $2.50, and Asha holds 100 shares worth $4,000.',
        steps: [
          '2-for-1: she holds `100 × 2 = 200`. Price `40.00 × 1 ÷ 2 = 20.00`. Wealth `200 × 20.00 = 4,000`',
          '3-for-2: she holds `100 × 3 ÷ 2 = 150`. Price `40.00 × 2 ÷ 3 = 26.67`. Wealth `150 × 26.6667 = 4,000`',
          '10% stock dividend: she holds `100 × 1.10 = 110`. Price `40.00 ÷ 1.10 = 36.36`. Wealth `110 × 36.3636 = 4,000`',
          'EPS after each: `2.50 ÷ 2 = 1.25`, `2.50 ÷ 1.5 = 1.67` and `2.50 ÷ 1.10 = 2.27`'
        ],
        answer: 'Three different actions and one result: more shares, a lower price each, and wealth of $4,000 every time.' } },
      { table: { caption: 'Asha’s position under each action, all else equal', head: ['', 'Shares', 'Price', 'Cash', 'Wealth'], rows: [
        ['Before', '100', '$40.00', '$0', '$4,000'],
        ['$4.00 cash dividend', '100', '$36.00', '$400', '$4,000'],
        ['10% stock dividend', '110', '$36.36', '$0', '$4,000'],
        ['3-for-2 split', '150', '$26.67', '$0', '$4,000'],
        ['2-for-1 split', '200', '$20.00', '$0', '$4,000']
      ] } },
      { p: 'Ratios that compare the price with a per-share figure do not move, because both parts shrink together. The **price-to-earnings ratio (P/E)**, the price divided by EPS, is `40.00 ÷ 2.50 = 16` before the 2-for-1 split and `20.00 ÷ 1.25 = 16` after it. The dividend yield and the payout ratio are unchanged too, as long as the dividend per share is adjusted for the split.' },
      { trap: 'A 2-for-1 split doubles the shares and equals a **100%** stock dividend, not a 200% one. And a 3-for-2 split adds one share for every two held, so the share count rises by 50%.' },
      { h3: 'What changes in the accounts' },
      { p: 'Cash, total assets, debt and total equity stay exactly the same. A split only changes the number of shares and any face value printed on each. A stock dividend moves an amount from retained earnings to share capital, both inside equity, so the total does not move. This is a favourite comparison: a **cash** dividend lowers assets and equity and weakens liquidity ratios; a **stock** dividend does none of that.' },
      { h3: 'Why bother, then?' },
      { list: [
        '**A comfortable price.** After a long rise, one share can cost more than a small saver wants to spend. A split brings the price down and may widen the group of owners. This matters less where brokers sell fractions of a share.',
        '**Easier trading.** More owners and a lower price may make the share easier to buy and sell. The effect is not certain.',
        '**A cheerful message.** Splits usually follow a strong run in the price. Managers who split are hinting that they do not expect it to fall back.',
        '**Saving cash.** A growing company can give a stock dividend when it wants to mark a good year but needs its cash for the business.'
      ] },
      { p: 'Prices sometimes rise a little when a split is announced. If so, investors are reacting to the message about the company’s future. The extra slices themselves are worth nothing.' },
      { trap: 'Watch what happens to the dividend per share. If Wrenfield splits 2-for-1 and pays $0.50 on each new share, nothing has changed. If it keeps paying $1.00 on each new share, it has doubled the total dividend. That is a real change, and it comes from the dividend decision, not from the split.' },
      { key: 'Splits and stock dividends raise the share count and cut the price in proportion; the company’s value, each owner’s percentage and each owner’s wealth stay the same.' }
    ] },

    { id: 'reverse-splits', h: 'Reverse stock splits', q: 'Why would a company want fewer, more expensive shares?',
      link: 'If a pizza can be cut into more slices, the slices can also be pushed back together. The arithmetic is the last section run backwards, but the reasons are very different.',
      los: [0], blocks: [
      { h3: 'Swapping coins for a note' },
      { p: 'Hand a bank clerk twenty $1 coins and take back a $20 note. You have fewer things in your hand and the same money. In a **reverse stock split** (also called a share consolidation) every holder swaps several old shares for one new share.' },
      { p: 'Read the ratio with care. In a **1-for-20** reverse split, you end with 1 share for every 20 you had. The share count is divided by 20 and the price is multiplied by 20.' },
      { worked: { title: 'Worked example: a 1-for-20 reverse split', setup: 'Corrieside Mining, an invented company in trouble, has 500 million shares at $0.80. It carries out a 1-for-20 reverse split. Omar holds 1,010 shares. The company pays cash for fractions of a share.',
        steps: [
          'New share count: `500 ÷ 20 = 25`, so 25 million',
          'New price: `0.80 × 20 = 16.00`',
          'Company value: `500 × 0.80 = 400` before and `25 × 16.00 = 400` after, so $400 million both times',
          'Omar’s new holding: `1,010 ÷ 20 = 50.5`, so 50 whole shares and half a share paid in cash',
          'Cash for the half share: `0.5 × 16.00 = 8.00`',
          'His wealth: `50 × 16.00 + 8.00 = **808**`, against `1,010 × 0.80 = 808` before'
        ],
        answer: 'Omar owns far fewer shares at a much higher price. His wealth is still $808.' } },
      { h3: 'Why companies do it' },
      { list: [
        '**To stay listed.** Many exchanges remove companies whose share price stays below a set minimum. A reverse split lifts the price over the bar.',
        '**To look respectable.** Some large investors will not, or may not, buy very low-priced shares.',
        '**To calm the price.** When a share trades at $0.80, a move of a single cent is a jump of more than 1%.',
        '**To tidy up after a restructuring**, when a company has issued a huge number of new shares.'
      ] },
      { p: 'A company usually needs this only after its price has fallen a long way. So investors tend to read a reverse split as a sign of weakness, and the price often slips after the news. Again it is the message that moves the price, not the arithmetic.' },
      { trap: 'Do not confuse a reverse split with a buyback. Both cut the number of shares. A reverse split uses no cash and leaves every owner’s percentage alone. A buyback spends the company’s cash, and the owners who do not sell end with a larger percentage.' },
      { tip: 'Look at which number is larger. In 3-for-1 the new number comes first and is larger, so it is an ordinary split. In 1-for-3 the new number is smaller, so it is a reverse split. For splits, the order is "new-for-old".' },
      { key: 'A reverse split cuts the share count and raises the price in proportion; wealth does not change, and it is often a sign that the share price had fallen too low.' }
    ] },

    { id: 'adjusted-returns', h: 'Calculating a return when the share count changed', q: 'How do you measure a return if the shares you sell are not the same size as the shares you bought?',
      link: 'Splits do not change wealth, but they do change the price on the screen. A return worked out from those raw prices would be badly wrong, so the formula needs one repair.',
      los: [2, 0], blocks: [
      { h3: 'Compare like with like' },
      { p: 'You buy a litre of juice for $4.00. Next year the shop sells the same juice in half-litre bottles at $2.15. Has the price nearly halved? No. A litre now costs $4.30, so juice became dearer. You cannot compare the prices until both refer to the same amount of juice.' },
      { p: 'Shares are the same. Restate every price and dividend from before the split in terms of today’s smaller shares. The result is a **split-adjusted** price or dividend. To adjust, divide the old per-share figure by the number of new shares that each old share became.' },
      { formula: 'Adjusted figure = Old per-share figure ÷ Split factor', name: 'Adjusting for a split', vars: [['Split factor', 'new shares received for each old share: 2 for a 2-for-1, 1.5 for a 3-for-2, 1.10 for a 10% stock dividend, 1/20 for a 1-for-20 reverse split']] },
      { worked: { title: 'Worked example: a year with a 2-for-1 split in the middle', setup: 'Asha buys 100 shares at $40.00. Wrenfield pays $0.50 a share, then splits 2-for-1, then pays $0.25 on each new share. The year ends with the price at $21.50.',
        steps: [
          'Adjusted starting price: `40.00 ÷ 2 = 20.00`',
          'Adjusted first dividend: `0.50 ÷ 2 = 0.25`. The second dividend is already per new share: 0.25',
          'Price return: `(21.50 − 20.00) ÷ 20.00 = 7.5%`',
          'Total return: `(21.50 − 20.00 + 0.25 + 0.25) ÷ 20.00 = **10.0%**`',
          'Check with Asha’s money: `200 × 21.50 = 4,300` of shares, `100 × 0.50 + 200 × 0.25 = 100` of dividends, so `4,400 ÷ 4,000 − 1 = 10.0%`'
        ],
        answer: 'This is the same year as before, a 10.0% return, only with the shares cut in two. The split made no difference, as it should not.' } },
      { trap: 'Raw prices give `(21.50 − 40.00) ÷ 40.00 = −46.25%`, a frightening loss that never happened. If a price seems to halve, check for a split before you believe it.' },
      { worked: { title: 'Worked example: a year with a 5% stock dividend', setup: 'A share is bought at $52.50. During the year the company gives a 5% stock dividend and later pays a cash dividend of $1.20 on each share then in issue. The year ends at $54.00.',
        steps: [
          'Adjusted starting price: `52.50 ÷ 1.05 = 50.00`',
          'Total return: `(54.00 − 50.00 + 1.20) ÷ 50.00 = **10.4%**`',
          'Check with one share: it became 1.05 shares, worth `1.05 × (54.00 + 1.20) = 57.96`, and `57.96 ÷ 52.50 − 1 = 10.4%`'
        ],
        answer: 'Even a small stock dividend matters. Without the adjustment you would report `(54.00 − 52.50 + 1.20) ÷ 52.50 = 5.1%`, less than half the true figure.' } },
      { tip: 'Two safe routes: restate everything per new share, or follow the money of one investor from start to finish. If you are unsure in the exam, invent 100 shares and follow the money.' },
      { h3: 'Adjusted prices in data services' },
      { p: 'Price histories from data services are normally adjusted for splits already. Many also offer an **adjusted close** that takes account of dividends as well. The percentage change in a dividend-adjusted series is a total return, so do not add the dividends a second time.' },
      { key: 'Before you calculate a return, put every price and dividend on the same share basis by dividing the old figures by the split factor.' }
    ] },

    { id: 'buyback-methods', h: 'Share repurchases and how they are carried out', q: 'How does a company buy its own shares?',
      link: 'You have seen cash go out with the share count fixed, and the share count change with no cash. A share repurchase does both at once.',
      los: [0], blocks: [
      { h3: 'Buying out a partner' },
      { p: 'Four friends own a food van in equal parts, and the business has spare cash. One friend wants to leave. The van’s own till buys her share. She walks away with cash, and the three who stay now own a third each instead of a quarter. The van has less cash, and there are fewer people to share it with.' },
      { def: ['Share repurchase (buyback)', 'A company uses cash to buy its own shares from shareholders who choose to sell. It returns cash to owners, as a dividend does, but only to those who sell.'] },
      { p: 'The shares bought are either cancelled or held by the company as **treasury shares**. Treasury shares carry no vote, receive no dividend and are left out of EPS. Either way there are fewer **shares outstanding**, which means shares held by investors.' },
      { h3: 'Four ways to do it' },
      { list: [
        '**Open market purchase**: the company buys on the exchange at the going price, a little at a time, often over months. It is the most common method. It is flexible: the company can buy when it likes the price and can slow down or stop.',
        '**Fixed-price tender offer**: the company offers to buy a stated number of shares at a stated price, usually above the market, by a deadline. It is quick, but the company may pay more than it needed to.',
        '**Dutch auction tender offer**: the company names a range of prices. Shareholders say how many shares they would sell and at what price. The company finds the lowest price that brings in enough shares.',
        '**Direct negotiation**: the company deals privately with one large holder, perhaps a founder who wants to retire. If it pays a troublesome investor a high price to go away, this is called **greenmail**, and the other owners pay for it.'
      ] },
      { h3: 'Inside a Dutch auction' },
      { worked: { title: 'Worked example: finding the auction price', setup: 'Wrenfield wants to buy 500,000 shares at between $40.00 and $46.00. The table shows the offers it receives, sorted from the lowest price.',
        steps: [
          'Add the shares offered, starting from the lowest price: `150 + 120 = 270`, then `270 + 180 = 450` thousand at $43.00. Not enough',
          'Add the next offer: `450 + 130 = 580` thousand at $44.00. This is the first price at which the target of 500 thousand is reached',
          'So the price is **$44.00**, and everyone who asked $44.00 or less is paid $44.00',
          'Too many shares were offered, so the company usually takes the same fraction of each: `500 ÷ 580 = 86.2%`',
          'Cost: `500,000 × 44.00 = 22,000,000`, so $22.0 million'
        ],
        answer: 'The holder who asked only $41.00 also receives $44.00. The holder who asked $45.00 sells nothing.' } },
      { table: { caption: 'Offers received in the Dutch auction', head: ['Price asked', 'Shares offered', 'Running total'], rows: [
        ['$41.00', '150,000', '150,000'],
        ['$42.00', '120,000', '270,000'],
        ['$43.00', '180,000', '450,000'],
        ['$44.00', '130,000', '580,000'],
        ['$45.00', '200,000', '780,000']
      ] } },
      { trap: 'In a Dutch auction all successful sellers get **one** price, the clearing price. They are not each paid the price they wrote down.' },
      { p: 'An announced buyback is a permission, not a promise. Companies often announce a large open market programme and buy less than the full amount, or none at all. A tender offer is a firmer commitment.' },
      { key: 'In a repurchase the company pays cash for its own shares, by open market purchase, fixed-price tender, Dutch auction or private deal, and fewer shares remain outstanding.' }
    ] },

    { id: 'buyback-eps', h: 'What a buyback does to earnings per share', q: 'If the profit is shared among fewer shares, is each share better off?',
      link: 'After a buyback there are fewer shares, so each one gets a larger slice of the profit. But the cash that paid for it was doing something too, so the profit may also shrink.',
      los: [0], blocks: [
      { h3: 'Fewer slices, perhaps a smaller pizza' },
      { p: 'EPS is net income divided by the number of shares. A buyback cuts the bottom number, which pushes EPS up. It also costs money. If the company uses spare cash, it loses the interest that cash was earning. If it borrows, it must pay interest. Either way the top number falls. EPS rises only if the bottom falls by a larger percentage than the top.' },
      { h3: 'Case 1: paid for with spare cash' },
      { worked: { title: 'Worked example: a $40 million buyback from cash', setup: 'Wrenfield has 10 million shares at $40.00 and net income of $25 million, so EPS is $2.50. It uses $40 million of spare cash that was earning 2.5% before tax. The tax rate is 20%.',
        steps: [
          'Shares bought: `40 ÷ 40.00 = 1.0`, so 1.0 million, leaving 9.0 million',
          'After-tax rate on the cash: `2.5% × (1 − 0.20) = 2.0%`',
          'Income lost: `40 × 0.02 = 0.8`, so $0.8 million',
          'New net income: `25.0 − 0.8 = 24.2`, so $24.2 million',
          'New EPS: `24.2 ÷ 9.0 = **2.69**`'
        ],
        answer: 'EPS rises from $2.50 to $2.69, or 7.6%. Shares fell by 10% while profit fell by only 3.2%. If a question says the cash earned nothing, use `25 ÷ 9 = 2.78`.' } },
      { h3: 'Case 2: paid for with borrowed money' },
      { worked: { title: 'Worked example: the same buyback with a loan', setup: 'Wrenfield keeps its cash and borrows $40 million instead. Work out EPS if the loan costs 5% before tax, and again if it costs 10%.',
        steps: [
          'After-tax cost at 5%: `5% × (1 − 0.20) = 4.0%`, so extra interest after tax is `40 × 0.04 = 1.6`',
          'EPS: `(25.0 − 1.6) ÷ 9.0 = 23.4 ÷ 9.0 = **2.60**`, a rise',
          'After-tax cost at 10%: `10% × (1 − 0.20) = 8.0%`, so extra interest after tax is `40 × 0.08 = 3.2`',
          'EPS: `(25.0 − 3.2) ÷ 9.0 = 21.8 ÷ 9.0 = **2.42**`, a fall'
        ],
        answer: 'The same buyback raises EPS with a cheap loan and lowers it with a dear one.' } },
      { h3: 'The dividing line: the earnings yield' },
      { p: 'Where does it switch? Each share bought costs $40.00 and removes one claim on $2.50 of profit. So every dollar spent frees `2.50 ÷ 40.00 = 0.0625` dollars, or 6.25 cents, of profit that would have gone to that share. This is the **earnings yield**, EPS divided by price, the P/E turned upside down. If the money costs less than that after tax, the owners who stay gain EPS. If it costs more, they lose.' },
      { formula: 'c < E ÷ P', name: 'When a buyback raises EPS', vars: [['c', 'after-tax cost of the money used: interest given up on cash, or interest paid on a loan'], ['E', 'EPS before the buyback'], ['P', 'price paid for each share bought']], where: 'If the two are equal, EPS does not change. If the cost is higher, EPS falls.' },
      { p: 'The algebra confirms it. Let `Y` be net income, `N` the old share count and `n` the shares bought. New EPS is `(Y − c × P × n) ÷ (N − n)`. We want this to be more than the old EPS, `E = Y ÷ N`. Multiply both sides by `N − n`: `Y − c × P × n > E × N − E × n`. Since `E × N = Y`, those terms cancel and leave `c × P × n < E × n`. Divide by `P × n`: `c < E ÷ P`.' },
      { fig: { type: 'bars', title: 'EPS after the same $40 million buyback, by how it is paid for', unit: '$', dp: 2, items: [['No buyback', 2.5], ['Cash, 2% after tax', 2.69, 'below 6.25%, EPS rises'], ['Loan, 4% after tax', 2.6, 'below 6.25%, EPS rises'], ['Loan, 8% after tax', 2.42, 'above 6.25%, EPS falls']] } },
      { trap: 'Compare the earnings yield with the **after-tax** cost. A loan at 7% before tax looks dearer than 6.25%, but after 20% tax it costs `7% × 0.80 = 5.6%`, so EPS rises. And if the company pays a premium for the shares, use the price it actually pays in `E ÷ P`.' },
      { h3: 'Higher EPS is not the same as a richer owner' },
      { p: 'It is tempting to multiply the new EPS by the old P/E: `2.69 × 16 = 43.02`. That would be a gain out of thin air. A buyback at a fair price does not change what the share is worth, as we will soon show. The price stays at $40.00 and the P/E falls to `40.00 ÷ 2.6889 = 14.9`. The company has swapped safe cash, or taken on debt, so its remaining profits are riskier and investors pay a little less for each dollar of them.' },
      { tip: 'Shortcut: turn the P/E upside down. A P/E of 16 means an earnings yield of `1 ÷ 16 = 6.25%`. Compare that with the after-tax cost and you have the direction of EPS without any further arithmetic.' },
      { key: 'A buyback raises EPS only when the after-tax cost of the money is below the earnings yield; a higher EPS on its own does not prove that value was created.' }
    ] },

    { id: 'buyback-bvps', h: 'What a buyback does to book value and leverage', q: 'Does buying back shares leave more or less in the accounts behind each share?',
      link: 'EPS is one per-share figure; book value per share is the other one the exam uses. It follows a different dividing line.',
      los: [0], blocks: [
      { h3: 'Paying more or less than the average' },
      { p: 'Five people in a room hold $20 each. One person leaves and takes $40 of the shared money. The four who stay have `(100 − 40) ÷ 4 = 15` each, less than before. If she had taken only $10, they would have `90 ÷ 4 = 22.50` each. The average rises or falls depending on whether the person leaving takes more or less than the average.' },
      { p: '**Book value per share (BVPS)** is shareholders’ equity in the accounts divided by the number of shares. In a buyback the price paid leaves the equity, and one share leaves the count.' },
      { formula: 'BVPS after = (Equity − Cash spent) ÷ (Shares before − Shares bought)', name: 'Book value per share after a buyback', where: 'Price paid above BVPS: it falls. Price paid below BVPS: it rises. Price equal to BVPS: no change.' },
      { worked: { title: 'Worked example: buying above and below book value', setup: 'Wrenfield has equity of $200 million and 10 million shares. It buys 1 million at $40.00. A second invented company, Harbour Lane Bank, has equity of $500 million and also buys 1 million of its 10 million shares at $40.00.',
        steps: [
          'Wrenfield before: `200 ÷ 10 = 20.00`. It pays $40.00, which is above',
          'Wrenfield after: `(200 − 40) ÷ (10 − 1) = 160 ÷ 9 = **17.78**`, a fall',
          'Harbour Lane before: `500 ÷ 10 = 50.00`. It pays $40.00, which is below',
          'Harbour Lane after: `(500 − 40) ÷ (10 − 1) = 460 ÷ 9 = **51.11**`, a rise'
        ],
        answer: 'Same price, same number of shares, opposite results. What matters is the price paid against the book value per share.' } },
      { p: 'A lower BVPS does not mean Wrenfield’s owners were harmed. Book value records past costs. The market already values the share at $40.00 because of the profits it expects, and $40.00 is what a leaving owner fairly takes.' },
      { trap: 'Two tests, two yardsticks. For **EPS** compare the after-tax cost of funds with the earnings yield. For **BVPS** compare the purchase price with the book value per share. How the buyback is paid for does not matter for BVPS at the moment it is done.' },
      { h3: 'Leverage and return on equity' },
      { p: 'Equity falls by the money spent. If the company borrowed for it, debt rises as well, so debt compared with equity jumps. For Wrenfield it would go from zero to `40 ÷ 160 = 0.25`. If it used cash, equity still falls but debt does not rise. The company is simply left with a thinner cushion of cash.' },
      { p: '**Return on equity (ROE)** is net income divided by equity. With the cash-funded buyback it goes from `25 ÷ 200 = 12.5%` to `24.2 ÷ 160 = 15.1%`. The bicycles are no more profitable than before. The bottom of the fraction shrank. A cash dividend of the same size would do exactly the same to ROE.' },
      { key: 'Book value per share falls when the company pays more than book value for its shares and rises when it pays less; total equity falls either way, so any debt weighs more heavily.' }
    ] },

    { id: 'equivalence', h: 'Why a buyback and a cash dividend are worth the same', q: 'Would you rather have $400 in cash today, or a company that spent the money on its own shares?',
      link: 'Per-share figures can rise or fall after a buyback. To see whether owners are actually better off, go back to the test this chapter started with: follow the money.',
      los: [0], blocks: [
      { h3: 'Same money out, same wealth' },
      { p: 'Wrenfield wants to return $40 million. It can pay a special dividend of $4.00 a share, or buy back 1 million shares at $40.00. In both cases $40 million leaves, so the company is worth `400 − 40 = 360` million dollars afterwards. The difference is how many shares that value is spread over.' },
      { worked: { title: 'Worked example: Asha under each choice', setup: 'Wrenfield has 10 million shares at $40.00. Asha holds 100 shares. Ignore tax and trading costs, and assume $40.00 is a fair price.',
        steps: [
          'Dividend: price afterwards `360 ÷ 10 = 36.00`. Asha has `100 × 36.00 + 400 = **4,000**`',
          'Buyback: price afterwards `360 ÷ 9 = 40.00`',
          'Buyback, Asha keeps all her shares: `100 × 40.00 = **4,000**`',
          'Buyback, Asha sells all her shares: `100 × 40.00 = **4,000**` in cash'
        ],
        answer: 'Her wealth is $4,000 whichever way the company returns the cash, and whether or not she sells.' } },
      { fig: { type: 'bars', title: 'Asha’s $4,000 after each way of returning cash', unit: '$', items: [['Dividend: shares', 3600], ['Dividend: cash', 400], ['Buyback, she keeps: shares', 4000], ['Buyback, she sells 10: shares', 3600], ['Buyback, she sells 10: cash', 400]], note: 'The two dividend bars add to $4,000, and so do the two bars for selling 10 shares.' } },
      { h3: 'Making your own dividend' },
      { p: 'What if Wrenfield buys back shares but Asha wanted $400 to spend? She sells 10 shares at $40.00. She now has $400 in cash and 90 shares worth $3,600, just as with the dividend. Even her slice of the company matches: 90 out of 9 million is 0.001%, the same as 100 out of 10 million.' },
      { p: 'It works the other way too. If she gets a dividend she did not want, she can use it to buy more shares. So in this simple world the choice between the two does not matter to her wealth.' },
      { h3: 'When the two stop being equal' },
      { list: [
        '**Tax.** Many countries tax a dividend when it is paid, but tax a buyback only on the gain, and only for those who sell. Other countries treat the two alike. Investors in different places may prefer different things.',
        '**A price that is not fair.** If the company pays too much, money moves from the owners who stay to those who sell. If it pays too little, the reverse.',
        '**Information.** Either choice can tell the market something new about what managers expect, and that can move the price.',
        '**Costs.** Investors who must sell shares to raise cash pay to trade.'
      ] },
      { worked: { title: 'Worked example: buying at the wrong price', setup: 'Suppose Wrenfield’s shares are truly worth $40.00. It spends $40 million on a buyback, first at a price of $50.00, then at a price of $32.00. What is each remaining share truly worth?',
        steps: [
          'At $50.00 it buys `40 ÷ 50.00 = 0.80` million shares, leaving 9.20 million',
          'Each is then truly worth `360 ÷ 9.20 = **39.13**`, less than $40.00',
          'At $32.00 it buys `40 ÷ 32.00 = 1.25` million shares, leaving 8.75 million',
          'Each is then truly worth `360 ÷ 8.75 = **41.14**`, more than $40.00'
        ],
        answer: 'Overpaying cost the owners who stayed $0.87 a share. Buying cheaply gained them $1.14 a share. No value was created or lost. It moved between those who sold and those who stayed.' } },
      { trap: 'The equal-wealth result needs its conditions: no difference in tax, a fair market price, and no new information. If the question changes one of them, the answer can change. If it says nothing, expect "wealth is the same".' },
      { key: 'With no tax effects and a fair price, a buyback and a cash dividend of the same total leave every shareholder with the same wealth.' }
    ] },

    { id: 'choosing', h: 'Dividends or buybacks: why companies choose one or the other', q: 'If both are worth the same, why do companies care which one they use?',
      link: 'In a simple world the choice does not matter. Real companies still think hard about it, because tax, promises and signals are not part of the simple world.',
      los: [0], blocks: [
      { h3: 'A salary and a bonus' },
      { p: 'An employer who raises your salary has made a lasting promise. An employer who pays you a bonus has not. A regular dividend is like the salary, and cutting it causes an outcry. A buyback is like the bonus: welcome this year, and nobody is shocked if there is none next year.' },
      { table: { caption: 'Two ways of returning cash', head: ['', 'Regular cash dividend', 'Share repurchase'], rows: [
        ['Who gets cash', 'Every shareholder', 'Only those who sell'],
        ['Shares outstanding', 'No change', 'Fall'],
        ['Share price, all else equal', 'Falls by the dividend', 'No change at a fair price'],
        ['Commitment', 'Strong: cuts are punished', 'Weak: easy to pause'],
        ['Suits', 'Steady, lasting profits', 'Uneven or one-off cash'],
        ['Assets and equity', 'Both fall', 'Both fall if paid from cash']
      ] } },
      { h3: 'Reasons to choose a buyback' },
      { list: [
        '**Flexibility.** The company can return a lump of cash without raising hopes for next year. A special dividend does this too.',
        '**A signal about price.** Buying says that managers think the shares are cheap. The signal is weaker if managers are selling their own shares at the time.',
        '**Offsetting dilution.** Companies that pay staff in shares or options keep creating new ones. **Dilution** is the shrinking of each owner’s slice when that happens. Buybacks mop up the extra shares.',
        '**Tax**, where buybacks are taxed more lightly than dividends.',
        '**Changing the funding mix.** A company with too little debt for its needs can borrow and buy back shares to reach its target quickly.'
      ] },
      { h3: 'Reasons to be suspicious' },
      { p: 'Managers whose bonuses depend on EPS can lift it with a buyback and no improvement in the business. Companies also tend to have the most cash when times are good, which is when their shares are dear. And cash spent on shares, or debt taken on to buy them, leaves less protection for a bad year. Lenders often limit both dividends and buybacks for that reason.' },
      { h3: 'Counting all the cash returned' },
      { p: 'Because companies use both, a dividend yield alone may miss most of the cash that owners receive. Add the buybacks, take off any new shares sold, and divide by the market value of the company.' },
      { formula: 'Total shareholder yield = (Dividends + Repurchases − Shares issued) ÷ Market capitalisation', name: 'Total shareholder yield', where: 'All in money for the whole company over the year. Some sources leave out shares issued, or also count debt repaid, so check the definition given.' },
      { worked: { title: 'Worked example: Wrenfield’s total yield', setup: 'In one year Wrenfield pays $10 million of dividends, buys back $40 million of shares and issues $6 million of new shares to staff. Its market capitalisation at the start was $400 million.',
        steps: [
          'Net cash returned: `10 + 40 − 6 = 44`, so $44 million',
          'Total shareholder yield: `44 ÷ 400 = **11.0%**`',
          'The dividend yield alone: `10 ÷ 400 = 2.5%`'
        ],
        answer: 'Most of the cash went out through the buyback, which the dividend yield does not see.' } },
      { trap: 'Do not add the buyback yield to one shareholder’s total return. Asha’s return is still her price change plus her dividends. The buyback reaches her through the price, by spreading the company over fewer shares.' },
      { key: 'Dividends suit lasting profits and carry a promise; buybacks are flexible, can offset new shares and signal that managers think the price is low, but can also flatter EPS.' }
    ] },

    { id: 'long-run', h: 'Splitting a long-run return into its drivers', q: 'What made the share go up, and can it happen again?',
      link: 'You can now measure a return and trace the cash. The question left is what moves the price itself, which was the largest part of Asha’s return.',
      los: [2], blocks: [
      { h3: 'A shop, its rent and the mood of buyers' },
      { p: 'You own a small shop and let it for $10,000 a year. Buyers pay 16 times the rent, so it is worth $160,000. It can become worth more in two ways. The rent can rise, or buyers can become willing to pay 20 times the rent instead of 16. The first comes from the shop. The second comes from the buyers’ mood, or from cheaper loans.' },
      { p: 'For a share, the "rent" is EPS and the multiple is the P/E. Since P/E is price divided by EPS, the price is always EPS times the P/E: for Wrenfield, `2.50 × 16 = 40.00`. So the price can change only if EPS changes, the P/E changes, or both.' },
      { formula: '1 + Price return = (1 + g_EPS) × (1 + Δ_PE)', name: 'What drives the price', vars: [['g_EPS', 'percentage growth in earnings per share'], ['Δ_PE', 'percentage change in the P/E ratio']] },
      { p: 'Add the dividend yield and you have the three sources of a share’s return. Growth in earnings comes from the business. The dividend yield is cash in hand. A change in the P/E is called **re-rating**, or valuation change: investors paying more or less for the same dollar of profit.' },
      { formula: 'Total return ≈ Dividend yield + EPS growth + Change in P/E', name: 'Three sources of equity return', where: 'All in percentages. It is approximate because growth and re-rating also multiply each other.' },
      { h3: 'One year, exactly and roughly' },
      { worked: { title: 'Worked example: growth up, multiple down', setup: 'Wrenfield’s EPS rises 10% from $2.50 to $2.75. Its P/E slips 5% from 16.0 to 15.2. The dividend is $1.00.',
        steps: [
          'New price: `2.75 × 15.2 = 41.80`',
          'Price return: `41.80 ÷ 40.00 − 1 = 4.5%`. Check: `1.10 × 0.95 − 1 = 4.5%`',
          'Dividend yield: `1.00 ÷ 40.00 = 2.5%`',
          'Total return: `4.5% + 2.5% = **7.0%**`',
          'Rough version: `2.5% + 10% − 5% = 7.5%`. The missing `0.10 × (−0.05) = −0.5%` explains the gap'
        ],
        answer: 'The business grew 10% but the holder’s price return was 4.5%, because investors paid less for each dollar of profit.' } },
      { h3: 'Ten years, one layer deeper' },
      { p: 'Over many years we use average yearly rates. We can also open up EPS growth. EPS is net income divided by shares, so it grows when net income grows and when buybacks shrink the share count.' },
      { formula: '1 + g_EPS = (1 + g_NI) ÷ (1 + g_shares)', name: 'EPS growth from profit and share count', vars: [['g_NI', 'growth in net income'], ['g_shares', 'growth in the number of shares: negative with net buybacks, positive with new issues']] },
      { worked: { title: 'Worked example: explaining a decade', setup: 'Over ten years Wrenfield’s net income grows 5.0% a year and its share count falls 0.94% a year. The P/E goes from 16 to 20. The dividend yield averages 2.5%.',
        steps: [
          'EPS growth: `1.05 ÷ 0.9906 − 1 = 6.0%` a year',
          'EPS after ten years: `2.50 × 1.06¹⁰ = 4.477`',
          'Price after ten years: `4.477 × 20 = 89.54`',
          'Price return a year: `(89.54 ÷ 40.00)^(1/10) − 1 = 8.4%`',
          'Re-rating a year: `(20 ÷ 16)^(1/10) − 1 = 2.3%`. Check: `1.06 × 1.0226 − 1 = 8.4%`',
          'Total return a year: `8.4% + 2.5% = **10.9%**`, approximately'
        ],
        answer: 'Of roughly 10.9% a year, about 5% came from profit growth, 1% from fewer shares, 2.3% from re-rating and 2.5% from dividends. The small remainder is the parts multiplying each other.' } },
      { fig: { type: 'bars', title: 'Where Wrenfield’s ten-year return came from, a year', unit: '%', dp: 1, items: [['Growth in net income', 5.0], ['Fewer shares', 1.0], ['Dividend yield', 2.5], ['Higher P/E', 2.3, 'the least likely to repeat']] } },
      { h3: 'Which parts can you count on?' },
      { p: 'Dividends and earnings growth can go on for as long as the business does well. A P/E cannot rise for ever. Over a year or two, re-rating can swamp everything else. Over decades it tends to fade in importance, so most of the long-run return of a broad market comes from dividends and growth in earnings.' },
      { worked: { title: 'Worked example: looking forward instead of back', setup: 'What might the next ten years bring if EPS growth stays at 6.0% and the dividend yield is 2.5%? Try a P/E that stays at 20, and one that drifts back to 16.',
        steps: [
          'P/E stays at 20: `6.0% + 2.5% = **8.5%**` a year',
          'P/E returns to 16: re-rating is `(16 ÷ 20)^(1/10) − 1 = −2.2%` a year',
          'Price return: `1.06 × 0.9779 − 1 = 3.7%`, so the total is about `3.7% + 2.5% = **6.2%**` a year'
        ],
        answer: 'Someone who simply expects the past 10.9% to continue is assuming, without saying so, that the P/E will keep climbing.' } },
      { trap: 'Use growth in earnings **per share**, not growth in total earnings. A company that doubles its profit by doubling its share count has given each share nothing.' },
      { p: 'Two limits. The split does not work when EPS is negative or near zero, because the P/E then means nothing. And keep inflation consistent: if growth is stated with inflation included, the return is a nominal one too.' },
      { key: 'A share’s return comes from dividends, growth in EPS and a change in the P/E; the first two can last, while a rising P/E cannot go on for ever.' }
    ] },

    { id: 'together', h: 'Putting it together: every action at a glance, and one full case', q: 'Can you handle all of it in a single question?',
      link: 'Each piece has been taught on its own. Exam questions mix them, so this last section puts the actions in one table and then runs one investor through several at once.',
      los: [0, 1, 2], blocks: [
      { h3: 'One table to know' },
      { table: { caption: 'Effect of each action, all else equal, no tax, fair prices', head: ['Action', 'Shares', 'Price per share', 'Company value', 'Owner’s wealth'], rows: [
        ['Cash dividend (regular or special)', 'Same', 'Falls by the dividend', 'Falls by the cash paid', 'Same'],
        ['Stock dividend', 'Up', 'Down in proportion', 'Same', 'Same'],
        ['Stock split', 'Up', 'Down in proportion', 'Same', 'Same'],
        ['Reverse split', 'Down', 'Up in proportion', 'Same', 'Same'],
        ['Share repurchase', 'Down', 'Same', 'Falls by the cash paid', 'Same']
      ] } },
      { p: 'The last column never changes. None of these actions creates wealth by itself. Wealth comes from the business earning profit and growing. These actions only move it, recut it or send a message about it.' },
      { h3: 'One year, four events' },
      { p: 'Now one investor, one year and four of the chapter’s ideas. Work in the order that keeps mistakes out: put everything on one share basis, find the local return, then convert the currency.' },
      { worked: { title: 'Worked example: Lena’s complicated year', setup: 'Lena, who counts in euros, buys 100 shares of an American company at $50.00, when a dollar costs €0.900. The company pays a special dividend of $4.00, then splits 2-for-1, then pays two dividends of $0.30 on each new share. She held the shares on every ex-date. The year ends at $26.00 a share with a dollar worth €0.918. Convert all cash at the year-end rate.',
        steps: [
          'Adjust the start price: `50.00 ÷ 2 = 25.00`',
          'Adjust the special dividend: `4.00 ÷ 2 = 2.00`. The later two are already per new share: `0.30 × 2 = 0.60`',
          'Price return in dollars: `(26.00 − 25.00) ÷ 25.00 = 4.0%`',
          'Total return in dollars: `(26.00 − 25.00 + 2.00 + 0.60) ÷ 25.00 = 14.4%`',
          'Change in the dollar: `0.918 ÷ 0.900 − 1 = 2.0%`',
          'Return in euros: `1.144 × 1.02 − 1 = **16.7%**`'
        ],
        answer: 'Check by following the money. She paid `5,000 × 0.900 = 4,500` euros. She ends with `200 × 26.00 + 400 + 120 = 5,720` dollars, which is `5,720 × 0.918 = 5,250.96` euros. And `5,250.96 ÷ 4,500 − 1 = 16.7%`.' } },
      { p: 'Look at how different the possible answers are. The raw price change is `26.00 ÷ 50.00 − 1 = −48.0%`. The adjusted price return is 4.0%. The total return is 14.4% in dollars and 16.7% in euros. All come from the same facts. Only the last one is what Lena earned.' },
      { tip: 'A checklist for any return question: which return is asked for, was there a split, which dividends had an ex-date while the share was held, and which currency does the investor use?' },
      { p: 'You now know what a share pays and why. The next chapter asks whether the price is right, by comparing price with value. The one after it turns expected dividends and growth into a value today.' },
      { key: 'Put prices and dividends on one share basis, count every dividend whose ex-date you held through, convert the currency last, and trust the money rather than the per-share figures.' }
    ] }
  ],
  recap: [
    'A share pays you through dividends and through a change in price; total return counts both and divides by the starting price.',
    'With dividends reinvested, returns over several years are linked by multiplying, and small yields grow into a large part of long-run wealth.',
    'For a foreign share, multiply one plus the local return by one plus the change in the foreign currency, then subtract one.',
    'A cash dividend, regular or special, lowers the share price by about its own amount and leaves wealth unchanged before tax.',
    'The dates run declaration, ex-dividend, record, payment; only a purchase before the ex-date carries the dividend.',
    'Under T+1 settlement the ex-date is the record date; under T+2 it is one business day earlier.',
    'Stock dividends and splits raise the share count and cut the price in proportion; a reverse split does the opposite; none changes wealth or total equity.',
    'Adjust earlier prices and dividends for splits before calculating any return.',
    'Companies buy back shares on the open market, by fixed-price tender, by Dutch auction or by private deal.',
    'A buyback raises EPS only if the after-tax cost of the money is below the earnings yield.',
    'A buyback raises book value per share only if the price paid is below book value per share.',
    'At a fair price and with no tax effects, a buyback and a cash dividend of the same size leave shareholders equally wealthy.',
    'Long-run return is roughly dividend yield plus EPS growth plus the change in the P/E, and the last of these cannot rise for ever.'
  ],
  formulas: [
    ['Price return', '(P₁ − P₀) ÷ P₀'],
    ['Total return', '(P₁ − P₀ + D) ÷ P₀'],
    ['Return over several years', '1 + R = (1 + r₁) × (1 + r₂) × ... × (1 + r_n)'],
    ['Return in the investor’s currency', 'R_DC = (1 + R_FC) × (1 + R_FX) − 1'],
    ['Price after a split', 'New price = Old price × (Old number of shares ÷ New number of shares)'],
    ['Split adjustment', 'Adjusted figure = Old per-share figure ÷ Split factor'],
    ['A buyback raises EPS when', 'c < E ÷ P'],
    ['Book value per share after a buyback', 'BVPS after = (Equity − Cash spent) ÷ (Shares before − Shares bought)'],
    ['Total shareholder yield', 'Total shareholder yield = (Dividends + Repurchases − Shares issued) ÷ Market capitalisation'],
    ['Price return from its drivers', '1 + Price return = (1 + g_EPS) × (1 + Δ_PE)'],
    ['EPS growth', '1 + g_EPS = (1 + g_NI) ÷ (1 + g_shares)'],
    ['Three sources of return', 'Total return ≈ Dividend yield + EPS growth + Change in P/E']
  ],
  glossary: [
    ['Price return', 'The change in a share’s price divided by its starting price, ignoring dividends.'],
    ['Total return', 'The price change plus dividends, divided by the starting price.'],
    ['Dividend yield', 'The dividend per share divided by the share price.'],
    ['Payout ratio', 'The share of profit that is paid out as dividends.'],
    ['Dividend reinvestment plan (DRIP)', 'An arrangement that uses each dividend to buy more shares automatically.'],
    ['Special dividend', 'A one-off cash dividend with no promise that it will be repeated.'],
    ['Liquidating dividend', 'A payment that returns shareholders’ capital rather than profit.'],
    ['Declaration date', 'The day the company announces a dividend and its dates.'],
    ['Ex-dividend date', 'The first day on which a buyer of the share does not receive the coming dividend.'],
    ['Record date', 'The day the company checks its list of shareholders to see who will be paid.'],
    ['Payment date', 'The day the dividend cash is sent out.'],
    ['Cum dividend', 'Trading with the right to the coming dividend still attached.'],
    ['Settlement', 'The exchange of shares and money after a trade, for example one business day later (T+1).'],
    ['Stock dividend', 'Extra shares given to holders in proportion to what they own, in place of cash.'],
    ['Stock split', 'The replacement of each share by a larger number of shares worth proportionately less each.'],
    ['Reverse stock split', 'The replacement of several shares by one share worth proportionately more.'],
    ['Share repurchase (buyback)', 'A company’s purchase of its own shares with cash.'],
    ['Treasury shares', 'Repurchased shares that the company holds; they carry no vote and no dividend and are left out of EPS.'],
    ['Tender offer', 'A public offer to buy shares from holders, at a fixed price or within a range of prices.'],
    ['Dutch auction', 'A tender in which holders name their prices and all successful sellers receive the one price that brings in enough shares.'],
    ['Greenmail', 'Buying out a hostile investor privately at a high price to make them go away.'],
    ['Earnings yield', 'EPS divided by the share price: the P/E ratio turned upside down.'],
    ['Book value per share (BVPS)', 'Shareholders’ equity in the accounts divided by the number of shares.'],
    ['Re-rating', 'A change in the multiple, such as the P/E, that investors pay for the same earnings.']
  ],
  checks: [
    ['(43-40)/40*100', '7.5%'], ['3/43*100', '7.0%'], ['(43-40+1)/40*100', '10.0%'], ['1/40*100', '2.5%'], ['(38.70-43)/43*100', '−10.0%'], ['1.29/43*100', '3.0%'],
    ['(38.70-43+1.29)/43*100', '−7.0%'], ['100/43', '2.3256'], ['100+100/43', '102.3256'], ['38.70+1.29', '39.99'], ['(100+100/43)*39.99', '4,092.00'], ['(100+100/43)*39.99/40-100', '2.30%'],
    ['1.10*0.93', '1.0230'], ['(Math.sqrt((100+100/43)*39.99/4000)-1)*100', '1.14%'], ['100*(38.70+1+1.29)', '4,099'],
    ['10000*Math.pow(1.05,20)', '26,533'], ['10000*Math.pow(1.075,20)', '42,479'], ['10000*(Math.pow(1.075,20)-Math.pow(1.05,20))', '15,946'],
    ['10*Math.pow(1.075,5)', '14.36'], ['10*Math.pow(1.075,10)', '20.61'], ['10*Math.pow(1.075,15)', '29.59'], ['10*Math.pow(1.05,5)', '12.76'], ['10*Math.pow(1.05,10)', '16.29'], ['10*Math.pow(1.05,15)', '20.79'],
    ['(54-50+1.6)/50*100', '11.20%'], ['54.8/52', '1.0538'], ['(52.8/50*54.8/52-1)*100', '11.29%'],
    ['4000*0.92', '3,680'], ['100*(43+1)*0.874', '3,845.60'], ['(44*0.874/(40*0.92)-1)*100', '4.5%'], ['0.874/0.92', '0.95'], ['(1.1*1.05-1)*100', '15.5%'], ['1/0.92', '1.0870'], ['1/0.874', '1.1442'], ['(0.92/0.874-1)*100', '5.26%'],
    ['(400-10*4)/10', '36.00'], ['100*(400-40)/10+100*4', '4,000'], ['-4/40*100', '−10.0%'], ['1/2.5*100', '40%'], 
    ['(39.30-40)/40*100', '−1.75%'], ['(39.30-40+1)/40*100', '0.75%'],
    ['40*2/3', '26.67'], ['40/1.1', '36.36'], ['2.5/1.5', '1.67'], ['2.5/1.1', '2.27'], ['20/1.25', '16'], ['0.80*20', '16.00'], ['1010/20', '50.5'], ['1010*0.80', '808'],
    ['(200*21.5+100*0.5+200*0.25)/4000*100-100', '10.0%'], ['(21.5-40)/40*100', '−46.25%'], ['52.5/1.05', '50.00'], ['(1.05*55.2/52.5-1)*100', '10.4%'], ['1.05*55.2', '57.96'], ['(54-52.5+1.2)/52.5*100', '5.1%'],
    ['150+120+180+130', '580'], ['500/580*100', '86.2%'], ['500000*44', '22,000,000'],
    ['(25-40*0.025*0.8)/9', '2.69'], ['((25-40*0.025*0.8)/9/2.5-1)*100', '7.6%'], ['40*0.025*0.8/25*100', '3.2%'], ['25/9', '2.78'], ['(25-40*0.05*0.8)/9', '2.60'], ['(25-40*0.10*0.8)/9', '2.42'], ['2.5/40*100', '6.25'], ['7*0.8', '5.6%'],
    ['24.2/9*16', '43.02'], ['24.2/9', '2.6889'], ['40/(24.2/9)', '14.9'], ['60/4', '15'], ['90/4', '22.50'], ['160/9', '17.78'], ['460/9', '51.11'], ['40/160', '0.25'], ['25/200*100', '12.5%'], ['24.2/160*100', '15.1%'],
    ['360/9', '40.00'], ['360/(10-40/50)', '39.13'], ['360/(10-40/32)', '41.14'], ['40-360/9.2', '0.87'], ['360/8.75-40', '1.14'], ['(10+40-6)/400*100', '11.0%'],
    ['2.5*1.10*16*0.95', '41.80'], ['(1.1*0.95-1)*100', '4.5%'], ['(1.1*0.95-1+1/40)*100', '7.0%'], ['(1.05/0.9906-1)*100', '6.0%'], ['2.5*Math.pow(1.06,10)', '4.477'], ['2.5*Math.pow(1.06,10)*20', '89.54'],
    ['(Math.pow(2.5*Math.pow(1.06,10)*20/40,0.1)-1)*100', '8.4%'], ['(Math.pow(1.25,0.1)-1)*100', '2.3%'], ['Math.pow(1.25,0.1)', '1.0226'], ['(1.06*Math.pow(1.25,0.1)-1+0.025)*100', '10.9%'],
    ['(Math.pow(0.8,0.1)-1)*100', '−2.2%'], ['Math.pow(0.8,0.1)', '0.9779'], ['(1.06*Math.pow(0.8,0.1)-1)*100', '3.7%'], ['(1.06*Math.pow(0.8,0.1)-1+0.025)*100', '6.2%'],
    ['(26-25)/25*100', '4.0%'], ['(26-25+2+0.6)/25*100', '14.4%'], ['(0.918/0.9-1)*100', '2.0%'], ['(1.144*1.02-1)*100', '16.7%'], ['(200*26+400+120)*0.918', '5,250.96'], ['(26/50-1)*100', '−48.0%']
  ]
});
