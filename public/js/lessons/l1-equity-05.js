/* Level I Equity Investments, Learning Module 5: Introduction to Equity Valuation.
   Original teaching text written for this site. */
LESSON('r1-equity-05', {
  minutes: 85,
  why: 'A share has a price that anyone can look up and a value that somebody has to work out. Almost everything an equity analyst does lives in the gap between the two. This chapter teaches you to keep price and value apart, to read the three numbers people quote when they talk about what a company is worth, and to know the three families of models that estimate value, with what each does well and badly. The next two chapters then teach the models themselves in depth.',
  before: ['r1-equity-04', 'r1-quant-04', 'r1-fsa-03'],
  outcomes: [
    'Contrast the price of a share with its value, decide whether a share looks overvalued, fairly valued or undervalued, and explain how far to trust that conclusion',
    'Contrast book value of equity, market capitalisation and enterprise value, and explain what each one can and cannot tell you about intrinsic value',
    'Describe the major categories of equity valuation models (present value, multiplier and asset-based) and explain the advantages and disadvantages of each'
  ],
  parts: [
    { from: 'price-and-value', h: 'Separate price from value', why: 'Every later step compares these two numbers, so you need to see first that they are different things.' },
    { from: 'book-value', h: 'Read the three quoted numbers', why: 'Before building a model, look at the ready-made figures people use as a first clue to value, and learn where each one misleads.' },
    { from: 'three-families', h: 'Estimate value yourself', why: 'None of the quoted numbers is intrinsic value, so you now need models that estimate it.' },
    { from: 'choosing', h: 'Choose, combine and conclude', why: 'With three kinds of answer in hand, the last step is to pick the right tool and turn the answers into one honest view.' }
  ],
  sections: [
    { id: 'price-and-value', h: 'Price is what you pay, value is what you get', q: 'If a share trades at 15, is it worth 15?',
      link: 'Valuation is the art of comparing two numbers, so we start by telling those two numbers apart.',
      los: [0], blocks: [
      { h3: 'Two different questions' },
      { p: 'Suppose a neighbour is selling a used scooter for 900. You check its age, its engine and what repairs it will need, and you decide it is worth about 1,100 to you. The 900 is a fact: it is what you must hand over. The 1,100 is a judgement: it rests on what you think the scooter will do for you. If your judgement is good, you should buy.' },
      { p: 'Shares work the same way. The **market price** (or market value) of a share is the amount at which it trades now. It comes from the latest meeting of buyers and sellers, and everybody sees the same number. The **intrinsic value** of the share is what it is really worth given its future: the cash it can be expected to bring its owner, and how risky that cash is.' },
      { def: ['Market price (market value)', 'The amount at which a share can currently be bought or sold in the market. It is observed, not estimated.'] },
      { def: ['Intrinsic value (fundamental value)', 'The value of a share to an investor who fully understands the company’s characteristics: its assets, its business and the cash it can pay, with their risk. It cannot be observed, so it must be estimated.'] },
      { fig: { type: 'sides', title: 'Price and value answer different questions', left: ['Market price', ['A fact: look it up', 'One number for everybody', 'Changes with each trade', 'Set by supply and demand']], right: ['Intrinsic value', ['An estimate: work it out', 'Analysts can disagree', 'Changes with the company’s prospects and risk', 'Set by future cash and required return']] } },
      { h3: 'Why there can be many values but one price' },
      { p: 'True intrinsic value exists as an idea, but nobody ever sees it. What you hold is your own **estimate** of it. Two careful analysts can study the same company and reach 14 and 18, because they expect different sales, or judge the risk differently. The market still shows one price to both of them.' },
      { p: 'The words we use for the future matter here. The **required rate of return** is the lowest yearly return investors would accept for taking on a share’s risk. The riskier the cash, the higher the return they require, and the less they will pay today for the same expected cash. Where that rate comes from is the subject of the chapter on the capital asset pricing model at the end of this topic.' },
      { h3: 'The company we follow' },
      { p: 'One invented company runs through this chapter. **Thornbeck Tools** makes hand tools and is listed on a stock exchange. It has 40 million ordinary (common) shares, each trading at $15. Our analyst’s estimate of intrinsic value is $16 a share. We will use that figure straight away and build it up properly later on.' },
      { trap: 'If an exam question says a figure is “observable”, “quoted” or “current”, it describes price. If it says “estimated”, “based on fundamentals” or “given full understanding of the company”, it describes intrinsic value. Do not read “market value” as “true value”: market value simply means price.' },
      { key: 'Price is a fact set by trading; intrinsic value is an estimate of what the share is really worth given its future cash and its risk.' }
    ] },

    { id: 'verdict', h: 'Overvalued, fairly valued and undervalued', q: 'What do you do once you have both numbers?',
      link: 'You now have a price you can see and a value you must estimate. Put one against the other and you get a verdict on the share.',
      los: [0], blocks: [
      { h3: 'Three possible verdicts' },
      { p: 'The words describe the **price**, seen from the value. If you can pay 15 for something worth 16, the market is valuing it too low, so the share is **undervalued**. If the price is above your value, the market is asking too much, so the share is **overvalued**. If the two are about equal, the share is **fairly valued**.' },
      { table: { caption: 'From comparison to verdict (V is estimated value, P is market price)', head: ['Comparison', 'The share looks', 'What it suggests'], rows: [
        ['`V > P`', 'Undervalued', 'Consider buying, or holding more than usual'],
        ['`V ≈ P`', 'Fairly valued', 'Expect about the required return; no edge'],
        ['`V < P`', 'Overvalued', 'Avoid or sell; some investors sell short']
      ] } },
      { p: '**Selling short** means borrowing a share, selling it, and hoping to buy it back later for less. It is how an investor can try to gain from an overvalued share.' },
      { h3: 'How big is the gap?' },
      { p: 'A gap of $1 means something different on a $15 share and on a $300 share, so we state it as a percentage of what you would have to pay. That percentage is the gain you would make if the price moved to your value at once.' },
      { formula: 'Upside = (V − P) ÷ P', name: 'Upside to estimated value', vars: [['V', 'estimated intrinsic value per share'], ['P', 'current market price per share']], where: 'A positive answer points to undervalued, a negative one to overvalued.' },
      { p: 'For Thornbeck: `(16 − 15) ÷ 15 = 0.0667`, an upside of 6.67%.' },
      { h3: 'What a fairly valued share earns' },
      { p: '“Fairly valued” does not mean “you will earn nothing”. It means you should expect the required return, no more and no less. A bargain earns the required return plus something extra, and only if the price does move to the value.' },
      { worked: { title: 'Worked example: what the gap is worth over a year', setup: 'Investors require 9% a year on Thornbeck. The dividend expected at the end of the year is $0.72, and the analyst expects the share to be worth $16.72 just after it is paid. What return does the analyst expect in three cases?',
        steps: [
          'Case 1, bought at fair value: pay 16.00. A year later hold `16.72 + 0.72 = 17.44`. Return: `17.44 ÷ 16.00 − 1 = 9.00%`, exactly the required return',
          'Case 2, bought at the price of 15.00, and the price reaches value within the year: `17.44 ÷ 15.00 − 1 = 16.27%`',
          'Extra return in case 2: `16.27% − 9.00% = 7.27%`',
          'Case 3, bought at 15.00, but the gap stays the same in proportion. Value grows by `16.72 ÷ 16.00 − 1 = 4.5%`, so the price becomes `15.00 × 1.045 = 15.675`',
          'Return in case 3: `(15.675 + 0.72) ÷ 15.00 − 1 = 9.30%`'
        ],
        answer: 'Finding an undervalued share earns the big reward only if the market comes round to your view. If the gap never closes, the return is barely above the required 9%.' } },
      { p: 'The move of price towards value is called **convergence**. Being right about value is half of the job. The other half is having a reason to think that others will notice, such as results due soon, a new product or a takeover offer. An event that may close the gap is called a **catalyst**.' },
      { trap: 'Watch the direction of the words. “The share is trading above its intrinsic value” means overvalued. “The estimate exceeds the market price” means undervalued. The exam often states the comparison in the order that tempts you to flip it.' },
      { key: 'Value above price means undervalued, value below price means overvalued, and the extra return arrives only if price converges to value.' }
    ] },

    { id: 'efficiency', h: 'Why analysts look for mispricing, and why it is hard to find', q: 'If everyone can see the price, how could it be wrong?',
      link: 'A gap between price and value can pay well. That raises an obvious doubt: if it pays so well, why has nobody closed it already?',
      los: [0], blocks: [
      { h3: 'What competition does to a price' },
      { p: 'Think of the queues in a busy supermarket. If one queue is clearly shorter, people move to it, and soon it is no longer shorter. Nobody plans this. It happens because everybody is looking. Share prices behave in a similar way: when a share looks cheap, buyers push the price up until it no longer looks cheap.' },
      { def: ['Informationally efficient market', 'A market in which prices reflect available information quickly and in an unbiased way, so that nobody can use that information to earn more than a fair return for the risk taken, except by luck.'] },
      { p: 'In a fully efficient market, price is always the best available estimate of intrinsic value. New information arrives, the price jumps, and the bargain is gone before you can act on it.' },
      { h3: 'Efficient with respect to what?' },
      { p: 'Efficiency is usually described in three strengths, each including the one before it. They differ in which information is already in the price.' },
      { table: { caption: 'Three forms of market efficiency, in brief', head: ['Form', 'Already in the price', 'So this should not beat the market'], rows: [
        ['Weak', 'Past prices and trading volumes', 'Studying price charts'],
        ['Semi-strong', 'All public information, past prices included', 'Studying published accounts and news'],
        ['Strong', 'All information, public and private', 'Even inside knowledge']
      ] } },
      { h3: 'So why does anyone analyse shares?' },
      { p: 'First, few people believe that every market is perfectly efficient all the time. Prices can stray when a company is small and followed by few analysts, when information is costly to gather, when trading or short selling is difficult, or when many investors are carried along by fear or excitement.' },
      { p: 'Second, prices are only efficient because people keep checking them. If everybody stopped analysing and simply trusted the price, nothing would push a wrong price back. The search for mispricing is what keeps mispricing small, and those who search well expect to be paid for the effort.' },
      { p: 'An investor who expects to find mispriced shares follows an **active** strategy. One who believes that prices are close to value, and that searching costs more than it brings, holds a broad index instead: a **passive** strategy.' },
      { h3: 'Valuation has other uses' },
      { list: [
        '**Reading the market’s mind.** Working backwards from a price shows what growth or risk investors must be expecting.',
        '**Pricing a deal.** A company that lists its shares for the first time, or buys another company, needs an estimate of value.',
        '**Valuing what does not trade.** A private company has no market price at all, so an estimate is the only option.'
      ] },
      { trap: 'To act on a value estimate you must believe two things at once: that the price is wrong now, and that it will move to the right level within a reasonable time. A person who thinks prices are never wrong has no reason to look for mispricing. A person who thinks prices never correct has no reason either.' },
      { key: 'Competition keeps prices near value, so analysts look for the cases where that competition is weak, and their search is what makes markets more efficient.' }
    ] },

    { id: 'confidence', h: 'How sure are you? Acting on a gap', q: 'When is a gap big enough to act on?',
      link: 'Markets are competitive, so when your value differs from the price, the mistake may be yours. Before acting, ask how much you trust your own number.',
      los: [0], blocks: [
      { h3: 'A gap has two explanations' },
      { p: 'You step on a new bathroom scale and it says you have lost six kilograms since yesterday. You do not celebrate. You suspect the scale. An analyst who finds a share “worth 40%” more than its price should have the same reflex. Either the market is wrong, or the estimate is.' },
      { p: 'The market price already contains the views of many informed people. So a value far from the price is a reason to recheck the work first, and to act only if it survives the check.' },
      { h3: 'What confidence rests on' },
      { list: [
        '**The model.** Is it the right kind of model for this company? A dividend model used on a company that pays no dividends tells you little.',
        '**The inputs.** Are the forecasts and the required return reasonable? Next year’s sales of a water company are easy to forecast. Those of a two-year-old software company are not.',
        '**The size of the gap.** The less certain the inputs, the larger the gap must be before it means anything.',
        '**The reason for the gap.** Can you say why the market has missed this? A share that few analysts follow gives a better answer than one watched by fifty.'
      ] },
      { h3: 'Turn confidence into a range' },
      { p: 'A practical way to use this is to replace the single estimate with a range. Ask how far the value could move if the inputs were reasonably better or worse. If the price falls inside the range, you cannot honestly call the share mispriced.' },
      { worked: { title: 'Worked example: three gaps, three verdicts', setup: 'An analyst has these estimates. Uncertainty is the share of the estimate by which it could reasonably be wrong, up or down. Thornbeck Tools: value 16, price 15, uncertainty 15%. Fulmar Shipping: value 30, price 20, uncertainty 60%. Vellacott Water: value 44, price 36, uncertainty 8%.',
        steps: [
          'Thornbeck: upside `(16 − 15) ÷ 15 = 6.67%`. Range: `16 × 0.85 = 13.60` to `16 × 1.15 = 18.40`. The price of 15 is inside',
          'Fulmar: upside `(30 − 20) ÷ 20 = 50.00%`. Range: `30 × 0.40 = 12.00` to `30 × 1.60 = 48.00`. The price of 20 is inside',
          'Vellacott: upside `(44 − 36) ÷ 36 = 22.22%`. Range: `44 × 0.92 = 40.48` to `44 × 1.08 = 47.52`. The price of 36 is below the whole range'
        ],
        answer: 'Fulmar has by far the largest upside and is still not a clear buy, because shipping profits are so uncertain that a value of 20 is quite possible. Vellacott has a smaller gap but a solid one. Only Vellacott can be called undervalued with confidence.' } },
      { table: { caption: 'Putting the gap and the confidence together', head: ['Gap to price', 'High confidence in model and inputs', 'Low confidence'], rows: [
        ['Large', 'Treat as mispriced and act', 'Recheck; hold back until the inputs firm up'],
        ['Small', 'Treat as about fairly valued', 'Treat as fairly valued; no conclusion possible']
      ] } },
      { tip: 'Investors often insist on a cushion between price and value before they buy, commonly called a **margin of safety**. The weaker the inputs, the wider the cushion should be.' },
      { trap: 'The share with the largest percentage gap is not always the best choice. If a question gives you both the gap and hints about uncertainty (a new business, very cyclical earnings, few comparable companies), the hints are there for a reason.' },
      { key: 'Act on a gap only when it is large compared with the uncertainty in your model and inputs, and when you can explain why the market has missed it.' }
    ] },

    { id: 'book-value', h: 'Book value of equity: what the accounts say', q: 'Can you simply read the value of a company off its balance sheet?',
      link: 'You now know how to use an estimate of value. Before building one, look for a shortcut: three figures are already published or easy to work out, and the first sits in the company’s own accounts.',
      los: [1], blocks: [
      { h3: 'What is left for the owners' },
      { p: 'If you own a flat carried in your records at 300,000 and still owe 200,000 on it, your records say that 100,000 is yours. A company’s accounts say the same about its owners. Take what the company has, subtract what it owes, and the remainder is **book value of equity**, also called shareholders’ equity or net assets.' },
      { table: { caption: 'Thornbeck Tools: balance sheet ($ millions)', head: ['Assets', 'Amount', 'Claims', 'Amount'], rows: [
        ['Cash', '50', 'Trade payables', '80'],
        ['Trade receivables', '90', 'Debt', '220'],
        ['Inventory', '110', '**Total liabilities**', '**300**'],
        ['Property, plant and equipment, net', '350', 'Preference shares', '20'],
        ['Goodwill', '60', 'Common equity', '340'],
        ['**Total assets**', '**660**', '**Total claims**', '**660**']
      ] } },
      { p: 'Total equity is `660 − 300 = 360`. Preference (preferred) shareholders are paid before common shareholders, so their 20 does not belong to the common shares. We take it out, along with any part of subsidiaries owned by outsiders, before we divide by the number of common shares.' },
      { formula: 'Book value per share = (Total equity − Preference equity) ÷ Common shares outstanding', name: 'Book value per common share', where: '**Outstanding** shares are those held by investors. Shares the company has bought back and still holds do not count.' },
      { worked: { title: 'Worked example: Thornbeck’s book value per share, now and next year', setup: 'Use the balance sheet above and 40 million common shares. Next year Thornbeck expects $48 million of profit for common shareholders and will pay a dividend of $0.72 a share.',
        steps: [
          'Common equity: `360 − 20 = 340`',
          'Per share: `340 ÷ 40 = $8.50`',
          'Dividends next year: `0.72 × 40 = 28.8`',
          'Common equity a year from now: `340 + 48 − 28.8 = 359.2`',
          'Per share a year from now: `359.2 ÷ 40 = $8.98`'
        ],
        answer: 'Book value is $8.50 a share while the shares trade at $15. It grows by the profit the company keeps. It takes no notice at all of what the shares do in the market.' } },
      { h3: 'Why book value is rarely intrinsic value' },
      { p: 'Book value looks **backwards**. It records what was spent, less what has been written off. Intrinsic value looks **forwards**, to the cash still to come. The two drift apart for several reasons.' },
      { list: [
        '**Historical cost.** Many assets, such as land and factories, are often carried at what was paid, less depreciation. The market value today may be far higher or lower.',
        '**Missing assets.** Brands, know-how, loyal customers and skilled staff built up inside the company are mostly not on the balance sheet, because the money spent on them was treated as an expense.',
        '**Accounting choices.** Different depreciation lives, inventory methods and reporting standards give different book values for the same business.',
        '**Goodwill.** This line appears only when another company was bought. It is the price paid above the fair value of the net assets acquired, and it cannot be sold on its own.'
      ] },
      { eg: 'A bakery’s accounts show the oven at cost less wear and tear. They do not show the queue outside the door every morning. A buyer of the bakery pays mostly for the queue.' },
      { h3: 'When value is above book, and when it is below' },
      { p: 'There is a neat test. A company is worth more than its book value when it earns more on the owners’ money than the owners require, and less when it earns less. **Return on equity** (ROE) is profit divided by book value of equity.' },
      { worked: { title: 'Worked example: same book value, three intrinsic values', setup: 'Three companies each have book equity of 100. Each pays out all its profit every year, for ever, and never grows. Investors require 10% a year. The return on equity is 15%, 10% and 6%.',
        steps: [
          'A steady payment for ever is worth the payment divided by the required return (a **perpetuity**)',
          'ROE of 15%: profit is `0.15 × 100 = 15`, so value is `15 ÷ 0.10 = 150`',
          'ROE of 10%: profit is `0.10 × 100 = 10`, so value is `10 ÷ 0.10 = 100`',
          'ROE of 6%: profit is `0.06 × 100 = 6`, so value is `6 ÷ 0.10 = 60`'
        ],
        answer: 'Only the company that earns exactly what investors require is worth its book value. The first turns 100 of owners’ money into something worth 150; the third turns it into something worth 60.' } },
      { p: 'So book value is a fair first clue in one kind of company: one whose assets are mostly financial or easily sold, and carried close to market value, such as many banks, insurers and investment companies. It is a poor clue for a company that lives on ideas, brands or people.' },
      { trap: 'Book value does not rise when the share price rises. It changes when the company earns profit, pays dividends, issues or buys back shares, or records certain gains and losses directly in equity. A question that says “the share price doubled, so book value…” is testing this.' },
      { key: 'Book value is assets minus liabilities as the accounts record them: reliable to look up, but backward-looking, so it equals intrinsic value only by coincidence.' }
    ] },

    { id: 'market-cap', h: 'Market capitalisation: what the market says', q: 'What price tag does the stock market put on all the shares together?',
      link: 'The accounts look backwards, so turn to a source that looks forwards: thousands of investors trading on what they expect. Their combined view is market capitalisation.',
      los: [1], blocks: [
      { h3: 'One share’s price, times all the shares' },
      { p: 'If one slice of a cake sells for 3 and the cake has 10 slices, the market is pricing the cake at 30. **Market capitalisation** (market cap) does this for a company’s common shares.' },
      { formula: 'Market capitalisation = Share price × Common shares outstanding', name: 'Market capitalisation', where: 'It is the market value of the common equity as a whole.' },
      { p: 'For Thornbeck: `$15 × 40 = $600` million. Compared with common equity of 340 in the accounts, the market is paying `600 ÷ 340 = 1.76` for each 1.00 of book value. That ratio has a name, the **price-to-book ratio** (P/B), and it is the same whether you work with totals or per share: `15 ÷ 8.50 = 1.76`.' },
      { h3: 'Why the share price alone tells you nothing about size' },
      { worked: { title: 'Worked example: a cheap-looking share and a split', setup: 'Alder Foods has a share price of $4 and 500 million shares. Bexley Foods has a share price of $200 and 5 million shares. Separately, Thornbeck considers a split that gives holders two shares for each one held.',
        steps: [
          'Alder: `4 × 500 = $2,000` million',
          'Bexley: `200 × 5 = $1,000` million',
          'Thornbeck before the split: `15 × 40 = $600` million',
          'After the split there are 80 million shares. The company is unchanged, so each should trade near `600 ÷ 80 = $7.50`'
        ],
        answer: 'Alder is twice as big as Bexley although its share price is one fiftieth. And a split changes the price per share, not the market cap: a lower price per share does not make a share cheap.' } },
      { h3: 'What market cap can and cannot tell you about value' },
      { p: 'Market cap is forward-looking: buyers and sellers put their expectations of growth and risk into the price. It is also free and always up to date. If the market is efficient, it is the best single indicator of intrinsic value there is.' },
      { p: 'But it is still price, not value, just multiplied up. If investors are too excited about an industry, the market cap of every company in it is too high. You cannot use market cap to show that a share is undervalued, because that would be comparing the price with itself.' },
      { p: 'Two more limits matter in practice. The last trade may involve a few hundred shares, while a buyer of the entire company would normally have to pay more. And market cap covers only the common shareholders’ part. It leaves out the lenders, who also have a claim on the business.' },
      { trap: 'Use shares **outstanding**, not shares authorised (the most the company is allowed to issue). If the question gives diluted shares, which include those that options and convertibles could create, it will say so.' },
      { key: 'Market cap is share price times shares outstanding: a forward-looking view of the equity, but a view that is only as good as the market price.' }
    ] },

    { id: 'enterprise-value', h: 'Enterprise value: the price of the whole business', q: 'What would it cost to own the entire business, debts and all?',
      link: 'Market cap prices only the shareholders’ slice. To see what the market thinks the whole business is worth, bring the lenders back in.',
      los: [1], blocks: [
      { h3: 'Think of buying a house with a loan on it' },
      { p: 'Suppose you can buy a small company whose only asset is a house. The owner wants 100,000 for the shares. The company still owes the bank 200,000, which now becomes your problem. In the kitchen safe there is 10,000 of the company’s cash, which now becomes yours. What are you really paying for the house?' },
      { p: 'You pay 100,000, you take on 200,000 of debt, and you get 10,000 back in cash. The house costs you `100,000 + 200,000 − 10,000 = 290,000`. That is **enterprise value** (EV): the price of the business itself, whoever has financed it.' },
      { formula: 'EV = Market value of common equity + Market value of preference shares + Market value of debt − Cash and short-term investments', name: 'Enterprise value', where: 'If outsiders own part of a subsidiary (a non-controlling interest), add that part too.' },
      { h3: 'Why each piece is there' },
      { list: [
        '**Add debt and preference shares.** These people have claims on the business as well. A buyer must repay them or keep paying them.',
        '**Subtract cash.** The buyer can use the company’s own cash to cover part of the cost. Cash is also not part of the operating business we are pricing.',
        '**Use market values where you can.** Debt often does not trade, so analysts commonly use its book value as a stand-in. For a healthy company the two are usually close. For a troubled one they may not be.'
      ] },
      { worked: { title: 'Worked example: Thornbeck’s enterprise value', setup: 'Market cap is $600 million, debt $220 million, preference shares $20 million and cash $50 million. The market values of the debt and the preference shares are close to their book values.',
        steps: [
          'Add the claims: `600 + 220 + 20 = 840`',
          'Subtract cash: `840 − 50 = 790`',
          'Thornbeck’s forecast EBITDA (profit before interest, tax, depreciation and amortisation) is $100 million, so `EV ÷ EBITDA = 790 ÷ 100 = 7.9`'
        ],
        answer: 'The market prices the whole tool business at $790 million, or 7.9 times a year of operating profit before depreciation. The shareholders’ part is only 600 of it.' } },
      { fig: { type: 'bars', title: 'From market cap to enterprise value, Thornbeck ($ millions)', items: [['Market cap', 600], ['Add debt', 220], ['Add preference shares', 20], ['Subtract cash', -50], ['Enterprise value', 790]] } },
      { h3: 'What enterprise value adds: financing no longer blurs the picture' },
      { worked: { title: 'Worked example: twin businesses, different loans', setup: 'Two bottling businesses are identical and each is worth 500. Company A has no debt. Company B has borrowed 200. Neither has spare cash.',
        steps: [
          'A: nobody else has a claim, so market cap is 500 and `EV = 500 + 0 = 500`',
          'B: lenders hold 200 of the 500, so market cap is `500 − 200 = 300`',
          'B: `EV = 300 + 200 = 500`'
        ],
        answer: 'Market cap makes B look much smaller. Enterprise value shows that they are the same business. That is why EV is preferred when comparing companies that borrow very different amounts, and why it is the usual starting point in a takeover.' } },
      { h3: 'Its limits as an indicator of value' },
      { p: 'Most of EV still comes from the share price, so it carries the same weakness as market cap: if the price is wrong, EV is wrong. The market value of debt can be hard to find. Some of the cash may be needed in the tills and is not truly spare. And for banks EV means little, because borrowing is their raw material and not just a way to finance the business.' },
      { p: 'A company with more cash than debt has an EV below its market cap. In rare cases the cash is larger than all the claims together and EV is negative. That usually signals that investors expect the cash to be burned through, not that the company is free.' },
      { trap: 'Two slips are common: adding cash when it should be subtracted, and forgetting preference shares. Another is adding trade payables. EV includes interest-bearing debt, not everyday operating liabilities such as unpaid supplier bills.' },
      { key: 'EV is market cap plus preference shares plus debt minus cash: the market’s price for the whole business, whichever way it is financed.' }
    ] },

    { id: 'three-numbers', h: 'The three numbers set against each other', q: 'Which of the three comes closest to intrinsic value?',
      link: 'You have met the accounts’ number, the market’s number for the shares, and the market’s number for the business. Seeing all three for very different companies shows what each one is good for.',
      los: [1], blocks: [
      { h3: 'Three companies, three patterns' },
      { p: 'Compare Thornbeck with two others. Quillbyte sells accounting software, has no debt and holds a lot of cash. Castor Rail leases railway wagons, paid for mostly with borrowed money.' },
      { table: { caption: 'Same three measures, three kinds of company ($ millions)', head: ['', 'Thornbeck Tools', 'Quillbyte Software', 'Castor Rail'], rows: [
        ['Book value of common equity', '340', '80', '200'],
        ['Market capitalisation', '600', '1,600', '300'],
        ['Debt and preference shares', '240', '0', '900'],
        ['Cash', '50', '150', '40'],
        ['Enterprise value', '790', '1,450', '1,160'],
        ['Price-to-book', '1.76', '20.00', '1.50']
      ] } },
      { h3: 'How to read the table' },
      { list: [
        '**Quillbyte** shows book value failing. Its code, its users and its engineers are worth a great deal and are almost absent from the accounts, so the market pays `1,600 ÷ 80 = 20` times book. That alone does not prove the share is overvalued.',
        '**Castor** shows market cap misleading about size. By market cap it is half of Thornbeck. By EV, `300 + 900 − 40 = 1,160`, it is the larger business.',
        '**Quillbyte** also shows EV below market cap: `1,600 + 0 − 150 = 1,450`. A buyer would get 150 of cash along with the business.'
      ] },
      { h3: 'What each one is, and is not' },
      { table: { caption: 'Book value, market cap and enterprise value as indicators of intrinsic value', head: ['', 'Book value of equity', 'Market capitalisation', 'Enterprise value'], rows: [
        ['Whose claim', 'Common shareholders', 'Common shareholders', 'All providers of capital'],
        ['Source', 'Financial statements', 'Share price and share count', 'Share price plus debt, preference shares and cash'],
        ['Looks', 'Backwards, at recorded cost', 'Forwards, at expectations', 'Forwards, at expectations'],
        ['Main strength', 'Hard to argue with; does not follow market mood', 'Up to date; carries everybody’s information', 'Compares firms that borrow different amounts; the takeover view'],
        ['Main weakness', 'Misses intangible value and current asset prices', 'Wrong whenever the price is wrong; ignores debt', 'Also rests on the price; debt can be hard to value'],
        ['Closest to value when', 'Assets are financial or sit near market value', 'The market is efficient', 'The market is efficient and debt values are known']
      ] } },
      { p: 'So the honest answer to the question is: none of them **is** intrinsic value. Book value is what was put in, market cap is what others will pay for the shares today, and EV is what others will pay for the business today. Each is a clue. The value itself must be estimated.' },
      { trap: 'Do not match numbers from different levels. Compare an estimated value of equity with market cap, and an estimated value of the whole firm with enterprise value. Setting a value for the whole firm against market cap makes any indebted company look like a bargain.' },
      { key: 'Book value looks back, market cap and EV look forward but inherit the market’s mistakes; none of them is intrinsic value.' }
    ] },

    { id: 'three-families', h: 'Three families of valuation models', q: 'What different ways are there to work out what a company is worth?',
      link: 'None of the quoted numbers is intrinsic value, so you have to estimate it. There are only three basic ways to do that, and it helps to see the whole map before walking any of the roads.',
      los: [2], blocks: [
      { h3: 'Three ways to value a flat' },
      { p: 'Suppose you must value a flat that is let to tenants. You could add up the rent it will bring in over the years. You could look at what similar flats nearby have sold for. Or you could price the land, the bricks and the fittings, one by one. Every equity valuation model is a version of one of these three ideas.' },
      { fig: { type: 'flow', title: 'The three families, each with its own question', steps: [['Present value models', 'What future cash will it bring, and what is that worth today?'], ['Multiplier models', 'What do people pay for similar companies?'], ['Asset-based models', 'What are the things it owns worth, less what it owes?']] } },
      { h3: 'The formal versions' },
      { def: ['Present value models (discounted cash flow models)', 'Estimate value as the present value of the future benefits an investor expects to receive, such as dividends or free cash flow.'] },
      { def: ['Multiplier models (market multiple models)', 'Estimate value from a ratio, such as price to earnings or enterprise value to EBITDA, applied to the company’s own figure for the lower part of the ratio.'] },
      { def: ['Asset-based models', 'Estimate the value of the equity as the estimated market value of the company’s assets minus the estimated market value of its liabilities and preference shares.'] },
      { h3: 'What each family needs from you' },
      { table: { caption: 'Inputs of the three families', head: ['Family', 'Main inputs', 'Looks mainly at'], rows: [
        ['Present value', 'Forecast cash flows, their growth, and a required return', 'The company’s own future'],
        ['Multiplier', 'A multiple from similar companies or from fundamentals, and the company’s earnings, sales, book value or cash flow', 'The market’s pricing of others'],
        ['Asset-based', 'Market values of assets and liabilities', 'The balance sheet today']
      ] } },
      { p: 'There is a further split worth knowing. Present value and asset-based models give a value for the company standing alone, sometimes called **absolute** valuation. Multiples taken from similar companies give a value **relative** to how those companies are priced. That difference explains many of the strengths and weaknesses that follow.' },
      { trap: 'Price-to-book is a **multiplier** model, although it uses book value. It says what others pay per 1.00 of recorded equity. An asset-based model does not use a multiple at all: it reprices the assets and liabilities themselves.' },
      { key: 'Value a company by the cash it will bring (present value), by what similar companies sell for (multiplier), or by what it owns less what it owes (asset-based).' }
    ] },

    { id: 'present-value', h: 'Present value models: the cash it will bring', q: 'What is a share worth if you count only the cash it will pay you?',
      link: 'Take the first road on the map. It follows most directly from the meaning of intrinsic value: future cash, adjusted for its risk.',
      los: [2], blocks: [
      { h3: 'A share is a claim on future cash' },
      { p: 'Would you pay 100 today for a promise of 100 in a year? No: you could put less than 100 in the bank and have 100 by then. From the time value of money you know the cure: discount each future payment back to today. A present value model treats a share as a stream of future payments and does exactly that, using the return that investors require.' },
      { formula: 'V₀ = CF₁ ÷ (1 + r) + CF₂ ÷ (1 + r)² + CF₃ ÷ (1 + r)³ + ...', name: 'The idea behind every present value model', vars: [['V₀', 'value today'], ['CF₁, CF₂', 'cash flow expected at the end of year 1, year 2 and so on'], ['r', 'required rate of return per year, as a decimal']], where: 'A company has no maturity date, so the stream has no fixed end.' },
      { h3: 'A small taste' },
      { p: 'If you hold the share for one year you receive one dividend and then the share itself, which you can sell for what it is worth at that date. So the endless stream folds up into two amounts.' },
      { worked: { title: 'Worked example: Thornbeck held for one year', setup: 'The dividend expected in a year is $0.72. The analyst expects the share to be worth $16.72 just after that. Investors require 9%.',
        steps: [
          'Total received at the end of year 1: `0.72 + 16.72 = 17.44`',
          'Discount one year: `17.44 ÷ 1.09 = 16.00`',
          'On a BA II Plus: 1 into N, 9 into I/Y, 0.72 into PMT, 16.72 into FV, then CPT PV shows −16.00. The minus sign means you would pay that amount'
        ],
        answer: 'This is where our estimate of $16 comes from. At a price of $15 the share offers slightly more than its cash justifies, if the forecasts hold.' } },
      { fig: { type: 'timeline', title: 'What a one-year holder of Thornbeck pays and receives ($)', from: 0, to: 1, unit: 'Year', flows: [[0, '−16.00', 'value'], [1, '+17.44', 'in total']] } },
      { p: 'Where does 16.72 come from? From the dividends after year 1. If the dividend is expected to grow at a steady 4.5% a year for ever, the whole stream shortens to one line, known as the **constant growth** (Gordon) model. The next chapter shows why; here we only use it.' },
      { formula: 'V₀ = D₁ ÷ (r − g)', name: 'Constant growth model', vars: [['D₁', 'dividend expected in one year'], ['r', 'required rate of return'], ['g', 'constant yearly growth of the dividend']], where: 'It works only when `r > g`.' },
      { p: 'Today: `0.72 ÷ (0.09 − 0.045) = 16.00`. A year later the next dividend is 4.5% bigger, so the value is `16.00 × 1.045 = 16.72`, the figure used above. The two routes agree.' },
      { h3: 'Which cash flow?' },
      { p: 'Members of the family differ in whose cash they count. The next chapter works through each one.' },
      { table: { caption: 'Members of the present value family', head: ['Model', 'What is discounted', 'Gives the value of'], rows: [
        ['Dividend discount', 'Dividends paid to shareholders', 'Equity'],
        ['Free cash flow to equity (FCFE)', 'Cash that could be paid to shareholders after running costs, investment and debt payments', 'Equity'],
        ['Free cash flow to the firm (FCFF)', 'Cash available to lenders and shareholders together', 'The whole firm; subtract the lenders’ part to reach equity'],
        ['Residual income', 'Profit above what shareholders require, added to book value', 'Equity']
      ] } },
      { h3: 'Strengths and weaknesses' },
      { list: [
        '**Strength: it is built on the meaning of value.** It counts future cash, timing and risk, and not what others happen to be paying.',
        '**Strength: it makes you state your assumptions.** Growth and the required return are in the open, where they can be questioned and tested.',
        '**Weakness: every input is a forecast.** Cash flows far in the future and the required return must all be estimated.',
        '**Weakness: it is very sensitive.** Small changes in growth or the required return move the answer a lot, as we will see near the end of the chapter.',
        '**Weakness: some companies do not fit.** Where there are no dividends and cash flows are negative or erratic, the forecast is mostly guesswork.'
      ] },
      { trap: 'A dividend model can still be used in principle for a company that pays nothing now: it is worth the dividends it will pay **some day**. In practice they are too hard to predict, so an analyst would normally turn to free cash flow or to another family.' },
      { key: 'A present value model says a share is worth its expected future cash discounted at the required return: soundest in theory, but only as good as the forecasts.' }
    ] },

    { id: 'multipliers', h: 'Multiplier models: what similar companies sell for', q: 'What would this share cost if it were priced like its rivals?',
      link: 'Forecasting cash for ever is hard and touchy. The second road avoids it by letting the prices of similar companies do the work.',
      los: [2], blocks: [
      { h3: 'Price per unit of something useful' },
      { p: 'Nobody compares flats by price alone. You compare price per square metre, because it adjusts for size. A **multiple** does the same for a company: price per unit of something that creates value, such as profit, sales, book value or cash flow.' },
      { formula: 'Price-to-earnings ratio = Price per share ÷ Earnings per share', name: 'Price-to-earnings ratio (P/E)', where: 'It says how many years of the current profit you are paying for. Other price multiples use sales (P/S), book value (P/B) or cash flow (P/CF) in place of earnings.' },
      { p: 'Thornbeck is expected to earn $1.20 a share next year, so its P/E is `15 ÷ 1.20 = 12.5`. The key step is to turn the ratio round: if we know what multiple such a company **deserves**, then multiple times earnings gives a value.' },
      { formula: 'Estimated value = Benchmark multiple × The company’s own figure', name: 'Valuing with a multiple', where: 'The figure must match the multiple: earnings per share with a P/E, EBITDA with an EV multiple.' },
      { h3: 'A small taste with a price multiple' },
      { worked: { title: 'Worked example: Thornbeck priced like its rivals', setup: 'Three similar toolmakers trade at 12.0, 13.5 and 15.0 times next year’s expected earnings. Thornbeck’s expected earnings per share are $1.20.',
        steps: [
          'Average peer multiple: `(12.0 + 13.5 + 15.0) ÷ 3 = 13.5`',
          'Estimated value: `13.5 × 1.20 = $16.20`',
          'Compare multiples as a check: Thornbeck’s own 12.5 is below 13.5, which points the same way'
        ],
        answer: 'Priced like its rivals, Thornbeck would trade at $16.20, a little above $15. It looks slightly undervalued relative to them.' } },
      { h3: 'A small taste with an enterprise value multiple' },
      { p: 'An EV multiple prices the whole business, so there is one more step: from the business back to the shareholders. You met the bridge earlier, and here you cross it in the other direction. Subtract the other claims, and add the cash.' },
      { worked: { title: 'Worked example: from an EV multiple to a value per share', setup: 'The same rivals trade on average at 8.2 times EBITDA. Thornbeck’s EBITDA is $100 million, debt $220 million, preference shares $20 million, cash $50 million, with 40 million shares.',
        steps: [
          'Value of the whole business: `8.2 × 100 = 820`',
          'Take away debt and preference shares, add cash: `820 − 220 − 20 + 50 = 630`',
          'Per share: `630 ÷ 40 = $15.75`'
        ],
        answer: 'The EV multiple gives $15.75, close to the P/E answer. If you forgot the bridge and divided 820 by 40 you would get $20.50 and a false bargain.' } },
      { h3: 'Two ways to find the benchmark' },
      { p: 'Using the multiples of similar companies, as above, is the **method of comparables**. The other route, the **method of forecasted fundamentals**, works out what the multiple should be from the company’s own growth, payout and risk. The chapter on relative value teaches both, and how to choose a fair set of rivals.' },
      { p: 'One line shows the link. Thornbeck pays out `0.72 ÷ 1.20 = 60%` of its earnings. Divide the constant growth model by earnings and the fair P/E is `0.60 ÷ (0.09 − 0.045) = 13.33`. Times 1.20, that is 16.00 again. A multiple is not free of assumptions about growth and risk. It only keeps them out of sight.' },
      { h3: 'Strengths and weaknesses' },
      { list: [
        '**Strength: quick and easy to explain.** It needs few inputs, and most are published every day.',
        '**Strength: tied to the market.** It shows what investors are paying now, which is what a seller or a buyer needs to know.',
        '**Strength: flexible.** When profit is negative you can move to sales or book value, and you can compare a company with others or with its own past.',
        '**Weakness: it is only relative.** If the whole group is overpriced, the model calls an overpriced share fair.',
        '**Weakness: true twins are rare.** Rivals differ in growth, risk and accounting, so the same multiple may not be deserved.',
        '**Weakness: the lower part can fail.** A P/E is meaningless when earnings are negative and misleading when they are unusually high or low for one year.'
      ] },
      { trap: '“Low P/E” does not equal “undervalued”. A share can have a low multiple because its profits are expected to fall or its risk is high. The multiple is a clue that needs an explanation.' },
      { key: 'A multiplier model values a share by the price others fetch per unit of earnings, sales, book value or EBITDA: fast and market-based, but it copies the market’s mistakes.' }
    ] },

    { id: 'asset-based', h: 'Asset-based models: what it owns, less what it owes', q: 'What would be left if every item on the balance sheet were given its real price today?',
      link: 'Both roads so far depend on the future or on rivals. The third looks at the company’s own balance sheet again, but this time with today’s prices in place of the old recorded ones.',
      los: [2], blocks: [
      { h3: 'Repair the balance sheet first' },
      { p: 'If you had to put a figure on what you own, you would not use the price you paid for your car six years ago. You would ask what it fetches now. An asset-based model does this for a whole company. It starts from book value, corrects each line to an estimated market value, and subtracts what is owed.' },
      { formula: 'Equity value = Market value of assets − Market value of liabilities − Preference shares', name: 'Asset-based value of common equity', where: 'The result is often called **adjusted book value** or **net asset value**.' },
      { h3: 'The steps' },
      { list: [
        '**Start** with the balance sheet.',
        '**Replace** each asset’s recorded amount with an estimate of its market value: an appraiser’s figure for land and buildings, selling prices for inventory, the amount you expect to collect for receivables.',
        '**Decide about intangibles.** Set accounting goodwill to zero, because it cannot be sold by itself. Add a patent or brand that has a value but is missing from the books, if it can be valued separately.',
        '**Look for liabilities** that are not recorded or have changed in value.',
        '**Subtract** liabilities and preference shares, and divide by the number of common shares.'
      ] },
      { worked: { title: 'Worked example: Thornbeck’s adjusted book value', setup: 'An appraiser finds that Thornbeck’s land and buildings, bought long ago, make its property, plant and equipment worth 440 and not 350. Inventory would sell for 120. Receivables of 90 should be collected in full. No brand value is included. Debt and payables are worth what the books say.',
        steps: [
          'Cash 50, receivables 90, inventory 120, property, plant and equipment 440, goodwill 0',
          'Total assets at market value: `50 + 90 + 120 + 440 + 0 = 700`',
          'Subtract liabilities: `700 − 300 = 400`',
          'Subtract preference shares: `400 − 20 = 380`',
          'Per share: `380 ÷ 40 = $9.50`'
        ],
        answer: 'At today’s prices, the separate pieces of Thornbeck are worth $9.50 a share. That is more than the recorded $8.50 and far less than the $16 that its future cash is worth.' } },
      { table: { caption: 'From recorded amounts to market values, Thornbeck ($ millions)', head: ['Item', 'Book', 'Market estimate', 'Change'], rows: [
        ['Cash', '50', '50', '0'],
        ['Trade receivables', '90', '90', '0'],
        ['Inventory', '110', '120', '+10'],
        ['Property, plant and equipment', '350', '440', '+90'],
        ['Goodwill', '60', '0', '−60'],
        ['Total assets', '660', '700', '+40'],
        ['Less liabilities', '300', '300', '0'],
        ['Less preference shares', '20', '20', '0'],
        ['**Common equity**', '**340**', '**380**', '**+40**']
      ] } },
      { h3: 'Why the answer sits below the present value' },
      { p: 'A **going concern** is a company that is expected to carry on in business. Running as a team, Thornbeck’s factory, staff, brand and dealers earn more than the factory’s bricks alone would suggest. The asset-based model counts the bricks and misses the team. The gap, `16.00 − 9.50 = 6.50` a share, is the value of everything that is not for sale as a separate item.' },
      { trap: 'Asset-based value is **not** the same as book value. Book value uses the accounts as they stand. The asset-based model uses estimates of market value. If a question says “based on recorded amounts”, it is describing book value.' },
      { key: 'An asset-based model reprices every asset and liability at market value and gives the owners what remains, so it misses whatever the business is worth beyond its separate parts.' }
    ] },

    { id: 'asset-fit', h: 'Where asset-based models work, and what is left in a closure', q: 'For which companies is the value of the parts the right answer?',
      link: 'For Thornbeck the asset-based figure came out far too low. That does not make the method bad. It makes it the wrong tool for that company, so we ask which companies it suits.',
      los: [2], blocks: [
      { h3: 'When the assets are the business' },
      { p: 'A jar of coins is worth the coins in it. There is no hidden team effect. Some companies are close to that: what they own has a clear market price, and it produces the income almost by itself.' },
      { list: [
        '**Property and investment companies**, which hold buildings, shares or bonds that can be priced one by one.',
        '**Financial companies** with mostly short-term assets and liabilities, whose recorded amounts are close to market values.',
        '**Natural resource companies**, whose value lies in reserves with a market price.',
        '**Private companies**, for which there may be no share price, no published forecasts and no good listed rival.',
        '**Companies that are about to close**, for which there is no future business to value.'
      ] },
      { worked: { title: 'Worked example: a property company', setup: 'Penmarrow Land owns office buildings recorded at 500 and appraised at 640, plus cash of 20. It owes 300 in total and has 30 million shares, which trade at $10.20. Amounts are in $ millions.',
        steps: [
          'Book value per share: `(500 + 20 − 300) ÷ 30 = 220 ÷ 30 = $7.33`',
          'Assets at market value: `640 + 20 = 660`',
          'Asset-based equity: `660 − 300 = 360`',
          'Per share: `360 ÷ 30 = $12.00`',
          'Price against value: `10.20 ÷ 12.00 − 1 = −15%`'
        ],
        answer: 'The shares trade 15% below the value of the buildings net of debt. Here the asset-based figure is a serious estimate of intrinsic value, because rents come from the buildings themselves. The analyst should still ask why the gap exists: high running costs, unsold space or an old appraisal are possible reasons.' } },
      { h3: 'Value in a closure' },
      { def: ['Liquidation value', 'What would remain for shareholders if the company stopped trading, sold its assets one by one, often in a hurry, and paid its debts.'] },
      { p: 'A shop with a “closing down” sign sells its stock at half price. A company in liquidation faces the same problem with everything it owns. It also has to pay staff who are leaving, lawyers and agents. So liquidation value is usually the lowest figure of all.' },
      { worked: { title: 'Worked example: Thornbeck closed down', setup: 'In a forced sale, Thornbeck would keep its cash and collect 80% of receivables, 50% of the recorded inventory and 60% of recorded property, plant and equipment. Goodwill brings nothing. Closing costs are 17. Amounts are in $ millions.',
        steps: [
          'Receivables: `0.80 × 90 = 72`. Inventory: `0.50 × 110 = 55`. Property, plant and equipment: `0.60 × 350 = 210`',
          'Total raised, with cash: `50 + 72 + 55 + 210 = 387`',
          'After closing costs: `387 − 17 = 370`',
          'After liabilities and preference shares: `370 − 300 − 20 = 50`',
          'Per share: `50 ÷ 40 = $1.25`'
        ],
        answer: 'Common shareholders are paid last, so a fall of less than half in the assets takes away most of what they have. A healthy company should never be valued this way. A failing one should.' } },
      { fig: { type: 'bars', title: 'One company, four figures per share (Thornbeck, $)', dp: 2, unit: '$', items: [['Liquidation', 1.25], ['Book value', 8.5], ['Asset-based', 9.5], ['Present value', 16]] } },
      { h3: 'Strengths and weaknesses' },
      { list: [
        '**Strength: little forecasting.** It rests on what exists today, not on guesses about the next twenty years.',
        '**Strength: a useful low marker.** It shows roughly what stands behind the share if the business disappoints.',
        '**Strength: it works without a market price** or listed rivals, so it can serve private companies.',
        '**Weakness: it leaves out value that has no line in the accounts,** such as reputation, staff and growth. This is severe for technology and service companies.',
        '**Weakness: market values can be hard to find.** A special machine or a half-built plant may have no active market.',
        '**Weakness: prices can move fast.** In very high inflation, estimates of asset values are soon out of date.'
      ] },
      { trap: 'Asset-based models are usually the **least** suitable for a growing going concern with large intangible assets. If a question describes “significant intangible assets” or “assets without a ready market price”, rule the asset-based model out.' },
      { key: 'Use an asset-based model when the assets have clear market prices and are most of the value, or when the company will be wound up; otherwise treat it as a low marker.' }
    ] },

    { id: 'choosing', h: 'Advantages, disadvantages and the right tool', q: 'Which model should you reach for first?',
      link: 'You have now used all three families on the same company and seen each one’s good and bad side. Put them together and choosing becomes a matter of looking at the company.',
      los: [2], blocks: [
      { h3: 'All three on one page' },
      { table: { caption: 'The three families compared', head: ['', 'Present value', 'Multiplier', 'Asset-based'], rows: [
        ['Main advantage', 'Follows the meaning of value: cash, timing and risk', 'Quick, simple, uses market data', 'Needs little forecasting'],
        ['Main disadvantage', 'Very sensitive to inputs that must be guessed', 'Repeats any mistake in the prices of others', 'Misses intangibles and growth'],
        ['Fits best', 'Steady, predictable cash flows', 'A good group of similar listed companies', 'Assets with clear market prices; closure'],
        ['Fits badly', 'Negative or erratic cash flows', 'Unique companies, or a whole sector that is mispriced', 'Going concerns rich in brands, ideas and people']
      ] } },
      { h3: 'Let the company choose the model' },
      { p: 'You would not weigh yourself with a ruler. In the same way, do not begin with a favourite model. Begin with the company, and ask what information you have and what creates its value.' },
      { table: { caption: 'Matching the model to the company', head: ['The company', 'Natural first choice', 'Because'], rows: [
        ['Mature electricity supplier with a long record of rising dividends', 'Present value, using dividends', 'Dividends are steady and linked to profit'],
        ['Profitable company that pays no dividend', 'Present value, using free cash flow', 'It could pay, so count the cash it could pay out'],
        ['Food retailer with six listed rivals', 'Multiplier, such as P/E', 'Good comparisons exist'],
        ['Young company with sales but losses', 'Multiplier on sales', 'There are no earnings for a P/E, and cash flows are hard to forecast'],
        ['Rivals that borrow very different amounts', 'Multiplier on enterprise value', 'EV puts them on the same footing'],
        ['Holder of listed shares and property', 'Asset-based', 'Each holding has a market price'],
        ['Company being wound up', 'Asset-based, at liquidation prices', 'There is no future business']
      ] } },
      { p: 'A company with several very different businesses can be valued in parts, each with the model and multiple that suits it, and the parts added up. This is known as **sum-of-the-parts** valuation, and you will meet it properly at Level II.' },
      { h3: 'Keep it as simple as the job allows' },
      { p: 'More detail does not always bring a better answer. Each extra input is one more thing to get wrong. A sensible analyst uses the simplest model that captures what matters, and knows the assumption that drives the result.' },
      { tip: 'When an exam question asks for the most appropriate model, find the clue in the description: “stable dividends”, “no dividends but positive free cash flow”, “negative earnings”, “comparable companies”, “marketable securities”, “liquidation”. One phrase usually decides it.' },
      { key: 'Choose the model from the company’s features and the data you can trust, and prefer the simplest one that captures where the value comes from.' }
    ] },

    { id: 'combining', h: 'Sensitivity, ranges and the final view', q: 'How do you turn several different answers into one conclusion?',
      link: 'Choosing well still leaves you with inputs that are guesses and models that disagree. The last step brings the chapter back to where it began: a careful comparison of value with price.',
      los: [0, 2], blocks: [
      { h3: 'Shake the inputs' },
      { p: 'Before you trust a table, you give it a push. **Sensitivity analysis** does that to a valuation: change one or two inputs by a reasonable amount and see how far the answer moves. Thornbeck’s present value of $16.00 used a required return of 9% and growth of 4.5%. Neither is known for certain.' },
      { table: { caption: 'Thornbeck’s value per share for nine reasonable input pairs ($)', head: ['Required return', 'Growth 4.0%', 'Growth 4.5%', 'Growth 5.0%'], rows: [
        ['8.5%', '16.00', '18.00', '20.57'],
        ['9.0%', '14.40', '16.00', '18.00'],
        ['9.5%', '13.09', '14.40', '16.00']
      ] } },
      { p: 'Take the first corner: `0.72 ÷ (0.085 − 0.05) = 20.57`. And the opposite one: `0.72 ÷ (0.095 − 0.04) = 13.09`. Moving each input by only half a percentage point stretches the value from 13.09 to 20.57, and the price of 15 lies inside.' },
      { fig: { type: 'line', title: 'Value climbs faster and faster as assumed growth nears 9%', x: 'Assumed dividend growth (%)', y: 'Value per share ($), required return 9%', series: [{ name: 'Estimated value', pts: [[3, 12], [3.5, 13.09], [4, 14.4], [4.5, 16], [5, 18], [5.5, 20.57], [6, 24]] }, { name: 'Market price', pts: [[3, 15], [6, 15]], dash: true }], note: 'Read off where the lines cross: at a growth rate a little above 4% the value equals the price.' } },
      { h3: 'Ask what the price already assumes' },
      { p: 'You can also turn the model round. Instead of asking what the share is worth, ask what growth would make the present price fair.' },
      { worked: { title: 'Worked example: the growth hidden in a price of $15', setup: 'Use the constant growth model with a price of 15, a dividend of 0.72 and a required return of 9%.',
        steps: [
          'Set value equal to price: `15 = 0.72 ÷ (0.09 − g)`',
          'Multiply both sides by the bracket: `15 × (0.09 − g) = 0.72`',
          'Divide both sides by 15: `0.09 − g = 0.72 ÷ 15 = 0.048`',
          'Move g to the other side: `g = 0.09 − 0.048 = 0.042`, or 4.2%'
        ],
        answer: 'The market is pricing in growth of about 4.2%, against the analyst’s 4.5%. The whole “bargain” comes down to 0.3 of a percentage point of growth. That is a much easier claim to judge than “it is worth 16”.' } },
      { h3: 'Look from several sides' },
      { p: 'Because each family has its own blind spot, analysts often use more than one. If a cash flow forecast and a set of rivals point to similar values, confidence rises. If they disagree badly, one of the assumptions is wrong, and finding out which teaches you something.' },
      { table: { caption: 'Thornbeck: all the evidence, per share, against a price of $15.00', head: ['Method', 'Estimate', 'How much weight?'], rows: [
        ['Present value of dividends', '$16.00', 'High: steady dividends, but sensitive to growth'],
        ['Peer P/E', '$16.20', 'High: three similar rivals'],
        ['Peer EV/EBITDA', '$15.75', 'High: also allows for debt'],
        ['Asset-based', '$9.50', 'Low: a going concern with a brand'],
        ['Liquidation', '$1.25', 'None: no closure in sight']
      ] } },
      { worked: { title: 'Worked example: the final view on Thornbeck', setup: 'Use the table above and what you know about confidence.',
        steps: [
          'Keep the methods that fit a healthy going concern: 16.00, 16.20 and 15.75',
          'Their average: `(16.00 + 16.20 + 15.75) ÷ 3 = 15.98`, so about $16',
          'Upside from the price: `(15.98 − 15.00) ÷ 15.00 = 6.5%`',
          'Reasonable changes in inputs move the value from 13.09 to 20.57, far more than the gap of about $1'
        ],
        answer: 'The evidence leans towards slightly undervalued, but the gap is small compared with the uncertainty. The honest verdict is fairly valued, perhaps a little cheap. Averaging in the liquidation figure would have been a mistake: it answers a question nobody asked.' } },
      { h3: 'The whole process in one line' },
      { fig: { type: 'flow', title: 'From company to verdict', steps: [['Know the company', 'What creates its value, and what data can you trust?'], ['Choose models', 'Pick the families that fit'], ['Estimate', 'Forecast inputs and work out value'], ['Test', 'Change the inputs; compare methods'], ['Conclude', 'Set value against price, with your confidence']] } },
      { trap: 'More decimal places do not mean more accuracy. A value of $15.98 is still “about 16, give or take a few dollars”. If an answer option claims that a model gives a precise or certain intrinsic value, it is wrong.' },
      { key: 'Test the inputs, use more than one suitable model, and let the size of the gap compared with the uncertainty decide the verdict.' }
    ] }
  ],
  recap: [
    'Market price is an observed fact; intrinsic value is an estimate that rests on expected cash and its risk.',
    'Value above price means undervalued, value below price means overvalued, and roughly equal means fairly valued, which earns the required return.',
    'An undervalued share brings an extra return only if the price converges to value.',
    'Competition keeps prices close to value; analysts look for mispricing where that competition is weak, and their work makes the market more efficient.',
    'Trust a gap only when it is large compared with the uncertainty in the model and its inputs.',
    'Book value of equity is assets minus liabilities as recorded: it looks backwards and misses most intangibles built up inside the company.',
    'A company is worth more than book value when its return on equity is above the return shareholders require.',
    'Market capitalisation is share price times shares outstanding; it looks forwards but is only as good as the price.',
    'Enterprise value adds debt and preference shares to market cap and subtracts cash, so it prices the whole business whichever way it is financed.',
    'Present value models discount expected cash: soundest in theory, sensitive in practice.',
    'Multiplier models price a company like its rivals: quick, but relative, so they copy the market’s mistakes.',
    'Asset-based models reprice assets and liabilities at market value: best for property, investment and closing companies, poor for businesses rich in intangibles.',
    'Let the company’s features choose the model, use more than one where you can, and always run a sensitivity check.'
  ],
  formulas: [
    ['Upside to estimated value', 'Upside = (V − P) ÷ P'],
    ['Book value per common share', 'Book value per share = (Total equity − Preference equity) ÷ Common shares outstanding'],
    ['Market capitalisation', 'Market capitalisation = Share price × Common shares outstanding'],
    ['Enterprise value', 'EV = Market value of common equity + Market value of preference shares + Market value of debt − Cash and short-term investments'],
    ['General present value model', 'V₀ = CF₁ ÷ (1 + r) + CF₂ ÷ (1 + r)² + CF₃ ÷ (1 + r)³ + ...'],
    ['Constant growth model', 'V₀ = D₁ ÷ (r − g)'],
    ['Price-to-earnings ratio', 'Price-to-earnings ratio = Price per share ÷ Earnings per share'],
    ['Valuing with a multiple', 'Estimated value = Benchmark multiple × The company’s own figure'],
    ['Asset-based value of common equity', 'Equity value = Market value of assets − Market value of liabilities − Preference shares']
  ],
  glossary: [
    ['Market price (market value)', 'The amount at which a share trades now.'],
    ['Intrinsic value', 'What a share is really worth to someone who fully understands the company; it can only be estimated.'],
    ['Undervalued', 'Priced below estimated intrinsic value.'],
    ['Overvalued', 'Priced above estimated intrinsic value.'],
    ['Required rate of return', 'The lowest return investors would accept for bearing a share’s risk; used as the discount rate.'],
    ['Convergence', 'The movement of a share’s price towards its intrinsic value.'],
    ['Catalyst', 'An event that may lead the market to correct a mispriced share.'],
    ['Informationally efficient market', 'A market whose prices quickly reflect available information, so that it cannot be used to earn unusual returns consistently.'],
    ['Margin of safety', 'The cushion between price and estimated value that an investor insists on before buying.'],
    ['Book value of equity', 'Recorded assets minus recorded liabilities.'],
    ['Market capitalisation', 'Share price times the number of common shares outstanding.'],
    ['Enterprise value (EV)', 'Market value of all claims on the business, minus cash and short-term investments.'],
    ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation.'],
    ['Present value model', 'A model that values a share as its expected future cash discounted to today.'],
    ['Multiplier model', 'A model that values a share by applying a market ratio, such as P/E, to the company’s own figure.'],
    ['Asset-based model', 'A model that values equity as the market value of assets less that of liabilities and preference shares.'],
    ['Adjusted book value (net asset value)', 'Book value after each asset and liability has been restated to an estimated market value.'],
    ['Going concern', 'A company expected to continue in business.'],
    ['Liquidation value', 'What remains for shareholders if a company closes, sells its assets one by one and pays its debts.'],
    ['Sensitivity analysis', 'Changing inputs by reasonable amounts to see how far the answer moves.']
  ],
  checks: [
    ['(16-15)/15*100', '6.67'], ['0.72/(0.09-0.045)*1.045', '16.72'], ['16*1.09', '17.44'], ['(16*1.09/16-1)*100', '9.00'], ['(16*1.09/15-1)*100', '16.27'], ['(1.09*16/15-1.09)*100', '7.27'], ['15*1.045', '15.675'], ['(0.72/15+0.045)*100', '9.30'],
    ['16*0.85', '13.60'], ['16*1.15', '18.40'], ['30*0.4', '12.00'], ['30*1.6', '48.00'], ['(44/36-1)*100', '22.22'], ['44-44*0.08', '40.48'], ['44+44*0.08', '47.52'], ['(30/20-1)*100', '50.00'],
    ['50+90+110+350+60', '660'], ['50+90+110+350+60-80-220', '360'], ['660-300-20', '340'], ['340/40', '8.50'], ['0.72*40', '28.8'], ['340+(1.2-0.72)*40', '359.2'], ['8.5+1.2-0.72', '8.98'], ['15/0.10', '150'], ['6/0.10', '60'],
    ['15*40', '600'], ['600/340', '1.76'], ['4*500', '2,000'], ['200*5', '1,000'], ['15/2', '7.50'], ['15*40+220+20', '840'], ['15*40+220+20-50', '790'], ['790/100', '7.9'], ['100000+200000-10000', '290,000'],
    ['1600/80', '20.00'], ['300/200', '1.50'], ['1600-150', '1,450'], ['300+900-40', '1,160'],
    ['(0.72+16.72)/1.09', '16.00'], ['15/1.2', '12.5'], ['(12+13.5+15)/3', '13.5'], ['(12+13.5+15)/3*1.2', '16.20'], ['8.2*100', '820'], ['820-240+50', '630'], ['(820-240+50)/40', '15.75'], ['820/40', '20.50'], ['0.72/1.2*100', '60'], ['0.6/0.045', '13.33'],
    ['50+90+120+440', '700'], ['700-300-20', '380'], ['380/40', '9.50'], ['16-9.5', '6.50'], ['(500+20-300)/30', '7.33'], ['(640+20-300)/30', '12.00'], ['(10.2/12-1)*100', '−15'],
    ['0.8*90', '72'], ['0.5*110', '55'], ['0.6*350', '210'], ['50+0.8*90+0.5*110+0.6*350', '387'], ['(387-17-300-20)/40', '1.25'],
    ['0.72/0.045', '16.00'], ['0.72/0.035', '20.57'], ['0.72/0.055', '13.09'], ['0.72/0.05', '14.40'], ['0.72/0.04', '18.00'], ['0.72/(0.09-0.03)', '12'], ['0.72/(0.09-0.06)', '24'],
    ['(0.09-0.72/15)*100', '4.2'], ['0.72/15', '0.048'], ['(16+16.2+15.75)/3', '15.98'], ['(15.98/15-1)*100', '6.5'], ['4.5-4.2', '0.3']
  ]
});
