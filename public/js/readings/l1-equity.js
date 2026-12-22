/* Level I Equities: reading pages (readings not already taught by a hands-on topic). Written for this site. */
(function () {
  'use strict';
  const Rd = window.Reading;

  Rd({
    id: 'r1-equity-01',
    walk: { intro: 'A company has ordinary shares and 6% cumulative preference shares (₹100 par). It skips the preference dividend for two years, then has cash to pay out.',
      steps: ['Preference dividend each year: 6% × 100 = ₹6 a share.', 'Cumulative means skipped dividends are owed: 2 years × ₹6 = ₹12 in arrears.', 'Before any ordinary dividend, it must pay the arrears plus this year: ₹18 a preference share.', 'Only then can ordinary shareholders receive anything.'] },
    struggle: 'Ordinary and preference shares share a name but behave very differently: one is a residual claim with votes, the other is closer to a bond.',
    flow: 'Equity is ownership. Ordinary shares carry the most risk and the most upside; preference shares sit between debt and ordinary equity. Extra features (cumulative, participating, convertible, callable) move a preference share closer to one side or the other.',
    ideas: [
      { h: 'Ordinary shares: the last claim and the full upside',
        p: 'Ordinary shareholders own what is left after lenders and preference shareholders are paid. They usually vote on directors and major decisions, receive dividends only if the board declares them, and gain most when the company does well.',
        eg: 'Partners in a restaurant get paid only after the staff, suppliers and bank, but keep all the profit left over.',
        trap: 'Dividends on ordinary shares are never promised; the board can cut or stop them.' },
      { h: 'Preference shares: fixed dividends, higher priority, usually no vote',
        p: 'Preference shareholders receive a fixed dividend before ordinary shareholders and rank ahead of them if the company is wound up, but behind lenders. They usually have no vote. Missing a preference dividend is not a default.',
        eg: 'Like a reserved seat at a show: you get seated before general admission, but you still don’t get on stage.',
        trap: 'Preference shares rank behind all debt, so they are riskier than the company’s bonds.' },
      { h: 'Features that change a preference share',
        p: 'Cumulative: skipped dividends build up and must be paid before ordinary dividends. Participating: may receive extra dividends when profits are high. Convertible: can be swapped for ordinary shares. Callable: the company can buy them back at a set price; puttable: the holder can sell them back.',
        eg: 'A convertible preference share is like a fixed-rate deposit with an option to switch into the company’s shares if they boom.',
        trap: 'Cumulative and convertible features help the holder; a call feature helps the issuer.' },
      { h: 'Risk and return of equity securities',
        p: 'The riskier the claim, the higher the return investors need. Ordinary shares are riskier than preference shares, which are riskier than debt of the same company. Putable and cumulative features lower risk; callable features raise it for holders.',
        eg: 'A shopkeeper lending to a friend’s business at a fixed rate takes less risk than one who buys a share of its profits.',
        trap: 'The cost of equity is higher than the cost of debt because equity is riskier, not because it is costlier to issue.' }
    ],
    case: {
      title: 'Choosing between share classes at a bank',
      intro: '<p>A bank offers investors three securities: ordinary shares with votes; 7% non-cumulative preference shares; and 6% cumulative convertible preference shares that convert into 4 ordinary shares each.</p>',
      qa: [
        { q: 'Which ranks first if the bank is wound up?', a: '<p>Both preference shares rank ahead of the <strong>ordinary shares</strong>; all three rank behind depositors and other lenders.</p>' },
        { q: 'Why might the 6% preference share pay less than the 7% one?', a: '<p>It is <strong>cumulative</strong> (missed dividends are owed) and <strong>convertible</strong> (it can share in a rising share price). Both features are worth something to holders, so they accept a lower dividend.</p>' },
        { q: 'The bank skips the preference dividend this year. Which holders lose it for good?', a: '<p>The <strong>non-cumulative</strong> 7% holders. The cumulative holders are owed theirs before ordinary shareholders get anything.</p>' },
        { q: 'Who controls the bank’s board?', a: '<p>The <strong>ordinary shareholders</strong>, through their votes. Preference shares usually carry no vote.</p>' }
      ]
    },
    questions: [
      { stem: 'A company has not paid its cumulative preference dividend of ₹5 a share for three years. Before paying any ordinary dividend this year, it must pay each preference share:',
        options: [
          { text: '₹20', correct: true },
          { text: '₹15', tag: 'formula', why: 'That covers the three missed years but not this year’s dividend.' },
          { text: '₹5', tag: 'formula', why: 'Cumulative dividends in arrears must also be paid.' }
        ],
        explain: 'Three years of arrears (₹15) plus this year (₹5) = ₹20.' },
      { stem: 'Which feature of a preference share most likely raises the dividend rate investors demand?',
        options: [
          { text: 'It is callable by the issuer', correct: true },
          { text: 'It is cumulative', tag: 'sign', why: 'A cumulative feature protects holders, so they accept a lower rate.' },
          { text: 'It is convertible into ordinary shares', tag: 'sign', why: 'Conversion gives holders upside, so they accept a lower rate.' }
        ],
        explain: 'A call lets the issuer take the shares back when that suits it, a cost to holders.' },
      { stem: 'Compared with ordinary shares of the same company, preference shares usually have:',
        options: [
          { text: 'priority for dividends and no voting rights', correct: true },
          { text: 'voting rights and no dividend priority', tag: 'sign', why: 'That describes ordinary shares.' },
          { text: 'priority over the company’s bondholders', tag: 'misread', why: 'Preference shares rank behind all debt.' }
        ],
        explain: 'They sit between debt and ordinary equity.' },
      { stem: 'Ranked from least to most risky for the investor, a company’s securities are usually:',
        options: [
          { text: 'senior debt, preference shares, ordinary shares', correct: true },
          { text: 'ordinary shares, preference shares, senior debt', tag: 'sign', why: 'That is from most to least risky.' },
          { text: 'preference shares, senior debt, ordinary shares', tag: 'formula', why: 'Debt ranks ahead of preference shares.' }
        ],
        explain: 'Each claim further down the queue carries more risk.' }
    ],
    cards: [
      ['Ordinary shares', 'Residual claim, usually with votes; dividends not promised; most upside and most risk.'],
      ['Preference shares', 'Fixed dividend paid before ordinary dividends, rank ahead of ordinary shares but behind debt, usually no vote.'],
      ['Cumulative preference shares', 'Missed dividends accumulate and must be paid before any ordinary dividend.'],
      ['Participating preference shares', 'Can receive extra dividends above the fixed rate when profits are high.'],
      ['Callable vs putable', 'Callable: the issuer can buy back (bad for holders). Putable: the holder can sell back (good for holders).']
    ]
  });

  Rd({
    id: 'r1-equity-02',
    walk: { intro: 'A founder holds Class B shares with 10 votes each; public investors hold Class A shares with 1 vote each. There are 100 million A and 20 million B shares.',
      steps: ['Founder’s share of capital: 20 ÷ 120 = 16.7%.', 'Founder’s votes: 20 × 10 = 200 million; public votes: 100 million.', 'Founder’s share of votes: 200 ÷ 300 = 66.7%.', 'So the founder controls the company with a sixth of the money.'] },
    struggle: 'Share classes, voting systems and the rules of different countries all change how much say a shareholder really has.',
    flow: 'Owning a share doesn’t always mean an equal say. Share classes can split money from votes, voting rules decide how minority holders are heard, and the country a company is listed or registered in sets the rights and protections.',
    ideas: [
      { h: 'Share classes can split ownership from control',
        p: 'Some companies issue classes with different votes per share. Founders often keep high-vote shares to control the company while selling low- or no-vote shares to the public.',
        eg: 'A family keeps control of its newspaper by holding the only voting shares, even after selling most of the equity.',
        trap: 'Dual-class structures protect long-term plans but weaken outside shareholders’ ability to hold managers to account.' },
      { h: 'Statutory vs cumulative voting',
        p: 'In statutory voting, each share gives one vote per director seat, so a majority holder wins every seat. In cumulative voting, a shareholder can pool all their votes on one candidate, which helps minority holders win at least one seat.',
        eg: 'With three seats and statutory voting, a 40% holder can be outvoted on every seat; with cumulative voting they can put all their votes behind one director and win that seat.',
        trap: 'Cumulative voting helps minority shareholders, not the majority.' },
      { h: 'Proxy voting and shareholder engagement',
        p: 'Most shareholders vote by proxy rather than in person. Proxy advisers recommend how to vote; large investors may engage with boards directly or file shareholder proposals.',
        eg: 'A pension fund that can’t attend 2,000 meetings votes by proxy, often guided by an adviser’s recommendations.',
        trap: 'A proxy fight is a contest to win other shareholders’ votes, usually to change the board.' },
      { h: 'Jurisdiction matters',
        p: 'Where a company is registered and listed decides shareholder rights, disclosure rules, takeover rules and minority protections. Some investors use depositary receipts to buy foreign shares on their home exchange.',
        eg: 'An Indian company can list American Depositary Receipts in New York so US investors can buy them in dollars.',
        trap: 'Depositary receipts carry currency risk and may carry fewer voting rights than the underlying shares.' }
    ],
    case: {
      title: 'A minority investor at a family company',
      intro: '<p>An investor owns 30% of a listed company’s shares; the founding family owns 70%. Five board seats are up for election. The company is considering moving its registration to a country with weaker minority protections.</p>',
      qa: [
        { q: 'With statutory voting, how many seats can the investor win?', a: '<p><strong>None</strong>: the family outvotes the investor on every seat, 70% to 30%.</p>' },
        { q: 'With cumulative voting, roughly how many seats can the investor be sure of?', a: '<p>The investor has 30% × 5 = 1.5 seats’ worth of votes, so putting them all behind one candidate wins <strong>one seat</strong>.</p>' },
        { q: 'What might the investor do if the family ignores its concerns?', a: '<p>Engage with the board, file a shareholder proposal, seek support from other holders by proxy, or sell its stake.</p>' },
        { q: 'Why does the move of registration matter?', a: '<p>Shareholder rights depend on the <strong>jurisdiction</strong>. Weaker minority protections reduce the investor’s ability to challenge the family.</p>' }
      ]
    },
    questions: [
      { stem: 'Which voting system most helps minority shareholders win a board seat?',
        options: [
          { text: 'Cumulative voting', correct: true },
          { text: 'Statutory voting', tag: 'formula', why: 'Statutory voting lets a majority win every seat.' },
          { text: 'One vote per shareholder regardless of shares held', tag: 'misread', why: 'Companies don’t usually vote per person; votes follow shares.' }
        ],
        explain: 'Pooling votes on one candidate lets a minority win at least one seat.' },
      { stem: 'A founder owns 10% of the capital through shares carrying 20 votes each; everyone else has 1 vote per share. The founder’s share of the votes is closest to:',
        options: [
          { text: '69%', correct: true },
          { text: '10%', tag: 'formula', why: 'That is the share of capital, not of votes.' },
          { text: '67%', tag: 'input', why: 'Founder votes 10 × 20 = 200 against 90 others: 200 ÷ 290.' }
        ],
        explain: 'Per 100 shares: founder 10 × 20 = 200 votes, others 90. 200 ÷ 290 = 69%.' },
      { stem: 'Depositary receipts let investors:',
        options: [
          { text: 'buy a foreign company’s shares on their home exchange', correct: true },
          { text: 'avoid all currency risk on foreign shares', tag: 'formula', why: 'The receipt is priced in the home currency, but the underlying shares still carry currency risk.' },
          { text: 'gain extra votes in the foreign company', tag: 'sign', why: 'Receipts often carry the same or fewer voting rights, not more.' }
        ],
        explain: 'A bank holds the shares and issues receipts that trade locally.' },
      { stem: 'A dual-class share structure most likely:',
        options: [
          { text: 'lets insiders keep control with a minority of the capital', correct: true },
          { text: 'gives outside investors more votes per share than insiders', tag: 'sign', why: 'It usually gives insiders more votes per share.' },
          { text: 'is banned in all major markets', tag: 'misread', why: 'Many markets allow dual-class shares, sometimes with limits.' }
        ],
        explain: 'High-vote shares let founders control the company without owning most of it.' }
    ],
    cards: [
      ['Statutory voting', 'One vote per share for each seat; the majority can win every seat.'],
      ['Cumulative voting', 'Votes can be pooled on one candidate, helping minority holders win a seat.'],
      ['Dual-class shares', 'Classes with different votes per share; insiders keep control with less capital.'],
      ['Proxy voting', 'Voting by giving someone else authority to vote your shares; most shareholders vote this way.'],
      ['Depositary receipts', 'Certificates traded at home that represent shares of a foreign company held by a bank.']
    ]
  });

  Rd({
    id: 'r1-equity-04',
    walk: { intro: 'A share costs ₹50 and pays a ₹1 dividend. Earnings per share grow 10% and the P/E stays the same.',
      steps: ['Dividend yield: 1 ÷ 50 = 2%.', 'Same P/E, earnings up 10%, so the price rises 10% to ₹55.', 'Total return: (55 − 50 + 1) ÷ 50 = <b>12%</b>.', 'Split: 2% from the dividend, 10% from earnings growth, 0% from a change in valuation.'] },
    struggle: 'Seeing that a share’s return comes from only three places, and that the third (a change in valuation) is the least reliable.',
    flow: 'A share earns money through dividends and through price change. Price change itself splits into earnings growth and a change in the multiple investors pay for those earnings. Forecasts should lean on the first two.',
    ideas: [
      { h: 'Three sources: dividends, earnings growth, re-rating',
        p: 'Total return ≈ dividend yield + earnings growth + change in the price-earnings multiple. Dividends are cash in hand; earnings growth reflects the business; a change in the multiple reflects investors’ mood and interest rates.',
        eg: 'A rental flat earns rent (dividends), the rent can rise (earnings growth), and buyers may pay more for each rupee of rent if loan rates fall (re-rating).',
        trap: 'The three parts add up only approximately; the exact figure multiplies the price changes.' },
      { h: 'Re-rating can swamp everything else, but doesn’t last',
        p: 'Over short periods, a change in the multiple often drives most of the return. Over long periods it averages out, because multiples can’t rise for ever. Long-run returns come mainly from dividends and earnings growth.',
        eg: 'A share whose P/E falls from 30 to 20 loses a third of its value even if earnings don’t change.',
        trap: 'Assuming today’s high multiple will keep rising builds an unrealistic return into a forecast.' },
      { h: 'Buybacks and dilution change the share count',
        p: 'Companies return cash through buybacks as well as dividends. Buybacks reduce shares, raising earnings per share; issuing shares dilutes it. So shareholder yield = dividend yield + net buyback yield.',
        eg: 'If a company buys back 2% of its shares each year, earnings per share grow about 2% faster than total earnings.',
        trap: 'Earnings growth for a shareholder is per-share growth, not total company growth.' },
      { h: 'Real and nominal returns',
        p: 'Earnings growth includes inflation in nominal terms. A forecast should keep both sides consistent: nominal returns with nominal growth, real returns with real growth.',
        eg: 'Earnings growing 9% with 5% inflation is about 4% real growth.',
        trap: 'Mixing a real growth rate into a nominal return forecast understates it.' }
    ],
    case: {
      title: 'Last year’s return on a consumer stock',
      intro: '<p style="margin-top:0">A share started the year at <strong>₹100</strong>, paid a <strong>₹3</strong> dividend, and saw earnings per share grow <strong>6%</strong>. Its P/E fell from <strong>20 to 19</strong>. Give answers to two decimals.</p>',
      steps: [
        { ask: 'Dividend yield?', unit: ' %', ans: 3, tol: 0.01, dp: 2, hint: 'Dividend ÷ starting price.', show: '3 ÷ 100' },
        { ask: 'Change in the P/E?', unit: ' %', ans: -5, tol: 0.01, dp: 2, wrong: [{ v: 5, tol: 0.01, msg: 'The multiple fell, so the change is negative: 19 ÷ 20 − 1.' }], hint: '19 ÷ 20 − 1.', show: '19 ÷ 20 − 1' },
        { ask: 'Ending price (₹)?', ans: 100.7, tol: 0.01, dp: 2, wrong: [{ v: 101, tol: 0.01, msg: 'That adds 6% and −5%. Multiply instead: 100 × 1.06 × 0.95.' }], hint: 'Start price × (1 + earnings growth) × (1 + change in P/E).', show: '100 × 1.06 × 0.95' },
        { ask: 'Total return?', unit: ' %', ans: 3.7, tol: 0.01, dp: 2, wrong: [{ v: 0.7, tol: 0.01, msg: 'Add the ₹3 dividend to the price gain of ₹0.70.' }], hint: '(Ending price − starting price + dividend) ÷ starting price.', show: '(100.70 − 100 + 3) ÷ 100' }
      ],
      done: 'Earnings growth (+6%) and the dividend (+3%) were mostly cancelled by the lower multiple (−5%), leaving a 3.7% return.'
    },
    questions: [
      { stem: 'A company’s earnings per share are flat, but its P/E rises from 15 to 18. Ignoring dividends, the share price changes by:',
        options: [
          { text: '+20%', correct: true },
          { text: '+3%', tag: 'formula', why: 'This takes the difference in multiples. The price changes by 18 ÷ 15 − 1.' },
          { text: '−17%', tag: 'sign', why: 'A higher multiple on the same earnings raises the price.' }
        ],
        explain: '18 ÷ 15 − 1 = +20%.' },
      { stem: 'A share priced at ₹40 pays a ₹2 dividend. Its dividend yield is:',
        options: [
          { text: '5%', correct: true },
          { text: '20%', tag: 'formula', why: 'This divides price by dividend. Yield = dividend ÷ price.' },
          { text: '2%', tag: 'misread', why: 'That is the dividend in rupees, not a yield.' }
        ],
        explain: '2 ÷ 40 = 5%.' },
      { stem: 'An analyst expects a dividend yield of 2%, earnings growth of 5% and a 1% rise in the P/E each year. The expected annual return is approximately:',
        options: [
          { text: '8%', correct: true },
          { text: '7%', tag: 'formula', why: 'This leaves out the re-rating.' },
          { text: '6%', tag: 'sign', why: 'A rising P/E adds to the return; it doesn’t subtract.' }
        ],
        explain: '2% + 5% + 1% = 8%, approximately.' },
      { stem: 'Over long periods, which source of equity return is least likely to keep adding to returns?',
        options: [
          { text: 'A rising price-earnings multiple', correct: true },
          { text: 'Dividends', tag: 'formula', why: 'Dividends keep adding to return year after year.' },
          { text: 'Earnings growth', tag: 'formula', why: 'Earnings can keep growing with the economy.' }
        ],
        explain: 'Multiples can’t rise for ever; over long periods their changes tend to even out.' }
    ],
    cards: [
      ['Three sources of equity return', 'Dividend yield, earnings growth, change in the valuation multiple.'],
      ['Price change from earnings and P/E', 'End price = start price × (1 + EPS growth) × (1 + change in P/E).'],
      ['Shareholder yield', 'Dividend yield + net buyback yield.'],
      ['Why re-rating is unreliable', 'Multiples can’t rise for ever; over long periods their changes average out.'],
      ['Nominal vs real earnings growth', 'Nominal includes inflation; keep growth and return forecasts on the same basis.']
    ]
  });

  Rd({
    id: 'r1-equity-05',
    walk: { intro: 'You estimate a share is worth ₹480. It trades at ₹420.',
      steps: ['Compare: value ₹480 vs price ₹420.', 'Gap: 480 ÷ 420 − 1 ≈ 14% undervalued, on your estimate.', 'Ask what the market may know that you don’t: a risk you missed, or a change you are early to see.', 'Act only if you trust your inputs and the gap is wide enough to cover your possible error.'] },
    struggle: 'Choosing among dozens of models: the trick is that there are only three families, and each suits a different kind of company.',
    flow: 'An analyst estimates what a share is worth and compares it with the price. There are three ways to estimate value: discount future cash flows, compare with similar companies, or add up the assets. Pick the one that fits the company.',
    ideas: [
      { h: 'Intrinsic value vs market price',
        p: 'Intrinsic value is what a share is worth given its future cash flows and risk. If your estimate is above the price, the share looks undervalued; below it, overvalued. The gap reflects either a mistake by the market or a mistake in your inputs.',
        eg: 'A second-hand car priced at ₹4 lakh that you think is worth ₹5 lakh looks cheap, unless the seller knows about a fault you don’t.',
        trap: 'A large gap is as often a sign of your own error as of a market mistake.' },
      { h: 'Present value models',
        p: 'Value = present value of future benefits: dividends (dividend discount model), free cash flow to equity, or free cash flow to the firm. They suit companies whose cash flows can be forecast with some confidence.',
        eg: 'A utility that pays steady dividends can be valued by discounting those dividends.',
        trap: 'Small changes in the discount rate or long-run growth change the answer a lot.' },
      { h: 'Multiples (relative valuation)',
        p: 'Value a share by applying a multiple from similar companies: price-to-earnings, price-to-book, price-to-sales, or enterprise value to EBITDA. Quick and market-based, but it inherits any mispricing of the whole peer group.',
        eg: 'If similar flats in a building sell for ₹10,000 per square foot, a 1,000-square-foot flat is worth about ₹1 crore.',
        trap: 'A share can look cheap against peers that are all overvalued.' },
      { h: 'Asset-based valuation',
        p: 'Value = fair value of assets − fair value of liabilities. It suits companies with mostly tangible assets, such as property or natural-resource companies, or businesses being wound up.',
        eg: 'A company that only owns land and buildings is worth roughly what the land and buildings would sell for, less its debts.',
        trap: 'It misses intangible value (brands, know-how), so it understates going concerns that rely on them.' }
    ],
    case: {
      title: 'Picking a valuation approach for three companies',
      intro: '<p>An analyst must value: (1) a power utility with stable regulated profits and a long dividend record; (2) a loss-making software start-up growing fast; (3) a holding company whose assets are mostly property.</p>',
      qa: [
        { q: 'Which approach fits the utility?', a: '<p>A <strong>present value</strong> model, such as discounting dividends: its cash flows are steady and predictable.</p>' },
        { q: 'Why is a P/E multiple useless for the start-up, and what could be used instead?', a: '<p>It has no earnings, so P/E is meaningless. A <strong>price-to-sales</strong> or EV-to-sales multiple against similar firms, or a long-range free cash flow model, could work.</p>' },
        { q: 'Which approach fits the property holding company?', a: '<p><strong>Asset-based</strong>: value the properties at market prices and subtract debts.</p>' },
        { q: 'The analyst values the utility at ₹220 and it trades at ₹200. What should she check before calling it cheap?', a: '<p>Her inputs, especially the discount rate and growth, and whether the market knows of a risk she has missed, such as a regulatory change.</p>' }
      ]
    },
    questions: [
      { stem: 'An analyst estimates a share’s value at ₹90. It trades at ₹75. The share appears:',
        options: [
          { text: 'undervalued', correct: true },
          { text: 'overvalued', tag: 'sign', why: 'The estimated value is above the price, so it looks cheap.' },
          { text: 'fairly valued', tag: 'input', why: 'A ₹15 gap is not fair value.' }
        ],
        explain: 'Value above price suggests the share is undervalued.' },
      { stem: 'Which approach is most suitable for a company that is being wound up?',
        options: [
          { text: 'Asset-based valuation', correct: true },
          { text: 'A dividend discount model', tag: 'formula', why: 'A company being wound up has no ongoing dividends to discount.' },
          { text: 'A P/E multiple', tag: 'formula', why: 'Earnings won’t continue, so earnings multiples don’t fit.' }
        ],
        explain: 'In a wind-up, value is what the assets fetch less what is owed.' },
      { stem: 'A main weakness of relative valuation using multiples is that:',
        options: [
          { text: 'the whole peer group may be mispriced', correct: true },
          { text: 'it needs forecasts of cash flows far into the future', tag: 'formula', why: 'That is a weakness of present value models.' },
          { text: 'it can’t be used for listed companies', tag: 'misread', why: 'Multiples are widely used for listed companies.' }
        ],
        explain: 'Comparing with overvalued peers makes a share look fairly priced when it isn’t.' },
      { stem: 'A company pays no dividends and has volatile earnings but steady positive free cash flow. The most suitable present value model is a:',
        options: [
          { text: 'free cash flow model', correct: true },
          { text: 'dividend discount model', tag: 'formula', why: 'There are no dividends to discount.' },
          { text: 'P/E multiple', tag: 'misread', why: 'That is a relative, not a present value, approach, and earnings are volatile.' }
        ],
        explain: 'Discounting free cash flow works when dividends don’t reflect value.' }
    ],
    cards: [
      ['Intrinsic value vs price', 'Value above price looks undervalued; below looks overvalued. The gap may also be your error.'],
      ['Three families of valuation models', 'Present value (discounted cash flows), multiples (relative), asset-based.'],
      ['When asset-based valuation fits', 'Mostly tangible assets, natural-resource firms, or companies being wound up.'],
      ['Weakness of multiples', 'They inherit any mispricing of the peer group.'],
      ['Weakness of present value models', 'Very sensitive to the discount rate and long-run growth assumptions.']
    ]
  });

  Rd({
    id: 'r1-equity-08',
    walk: { intro: 'A market of ₹10,000 crore grows 6% a year; the company holds a 5% share and expects to gain half a point a year.',
      steps: ['Next year’s market: 10,000 × 1.06 = 10,600.', 'Next year’s share: 5.5%.', 'Revenue forecast: 5.5% × 10,600 = ₹583 crore.', 'Compare with a bottom-up check, such as stores × sales per store, before trusting it.'] },
    struggle: 'Linking a story about a company to numbers, and knowing which assumptions (margins, capex, working capital) drive the value most.',
    flow: 'Forecast revenue top-down (from the market) or bottom-up (from the company’s own drivers). Forecast margins with an eye on competition, then the investment the growth needs. The result is the cash flow you value.',
    ideas: [
      { h: 'Top-down and bottom-up revenue forecasts',
        p: 'Top-down starts from the economy or market size and applies the company’s market share. Bottom-up builds from the company’s own drivers: units, prices, stores, customers. Using both and comparing them catches unrealistic assumptions.',
        eg: 'Top-down: the paint market is ₹60,000 crore and the company has 20%. Bottom-up: 30,000 dealers each selling ₹40 lakh a year.',
        trap: 'A bottom-up forecast that implies a market share no company has ever reached needs a hard second look.' },
      { h: 'Margins tend to drift back to normal',
        p: 'Very high margins attract competitors; very low margins push weak firms out. Unless something protects the company, forecasts should let margins drift toward the industry’s normal level over time.',
        eg: 'A café that is the only one on a busy street earns fat margins until two more open next door.',
        trap: 'Assuming a peak margin forever is a common cause of overvaluation.' },
      { h: 'Growth needs investment',
        p: 'To grow, a company spends on fixed assets (capex) and working capital. Free cash flow to the firm = after-tax operating profit + depreciation − capex − increase in working capital.',
        eg: 'A clinic chain that opens ten new clinics must buy equipment and stock supplies before the new patients pay.',
        trap: 'Forecasting fast growth with little investment overstates free cash flow.' },
      { h: 'Scenarios and the key drivers',
        p: 'A few assumptions usually drive most of the value: revenue growth, margin and investment. Test a range for each, and build bull, base and bear scenarios linked to a clear story.',
        eg: 'If raising the margin by one point adds more value than doubling growth, research the margin first.',
        trap: 'Precision in small items doesn’t help if the main drivers are wrong.' }
    ],
    case: {
      title: 'Forecasting free cash flow for a paint maker',
      intro: '<p style="margin-top:0">A paint maker had revenue of <strong>₹800 crore</strong>. You forecast <strong>10%</strong> growth, an operating margin of <strong>15%</strong>, a tax rate of <strong>25%</strong>, depreciation of <strong>₹30 crore</strong>, capex of <strong>₹50 crore</strong> and an increase in working capital of <strong>₹10 crore</strong>.</p>',
      steps: [
        { ask: 'Revenue forecast (₹ crore)?', ans: 880, tol: 0.05, dp: 0, hint: '800 × 1.10.', show: '800 × 1.10' },
        { ask: 'Operating profit (EBIT)?', ans: 132, tol: 0.05, dp: 0, hint: '15% × revenue.', show: '0.15 × 880' },
        { ask: 'After-tax operating profit?', ans: 99, tol: 0.05, dp: 0, hint: 'EBIT × (1 − 0.25).', show: '132 × 0.75' },
        { ask: 'Free cash flow to the firm?', ans: 69, tol: 0.05, dp: 0, wrong: [{ v: 129, tol: 0.05, msg: 'Subtract capex and the increase in working capital, and add depreciation: 99 + 30 − 50 − 10.' }, { v: 39, tol: 0.05, msg: 'Add back depreciation; it is not a cash cost.' }], hint: 'After-tax EBIT + depreciation − capex − increase in working capital.', show: '99 + 30 − 50 − 10' }
      ],
      done: 'Of ₹99 crore of after-tax operating profit, only ₹69 crore is free cash, because growth needs ₹30 crore of net investment.'
    },
    questions: [
      { stem: 'A market is worth ₹2,000 crore and a company is expected to hold 12% of it. A top-down revenue forecast is:',
        options: [
          { text: '₹240 crore', correct: true },
          { text: '₹2,240 crore', tag: 'formula', why: 'This adds the share to the market. Multiply instead.' },
          { text: '₹167 crore', tag: 'formula', why: 'This divides by 12. Multiply the market by 12%.' }
        ],
        explain: '12% × 2,000 = 240.' },
      { stem: 'After-tax operating profit is 120, depreciation 40, capex 70 and the increase in working capital 15. FCFF is:',
        options: [
          { text: '75', correct: true },
          { text: '35', tag: 'sign', why: 'Depreciation is added back, not subtracted.' },
          { text: '90', tag: 'formula', why: 'This leaves out the increase in working capital.' }
        ],
        explain: '120 + 40 − 70 − 15 = 75.' },
      { stem: 'A company earns margins far above its industry, with no patents, brand or cost advantage. A sensible forecast assumes its margin will:',
        options: [
          { text: 'drift down toward the industry level', correct: true },
          { text: 'stay at its current level', tag: 'formula', why: 'Without protection, competition tends to erode excess margins.' },
          { text: 'keep rising', tag: 'sign', why: 'Nothing supports further gains; competitors are likely to enter.' }
        ],
        explain: 'High margins attract competition unless something protects them.' },
      { stem: 'Building a revenue forecast from the number of stores and the sales per store is a:',
        options: [
          { text: 'bottom-up approach', correct: true },
          { text: 'top-down approach', tag: 'sign', why: 'Top-down starts from the market or economy, not the company’s own units.' },
          { text: 'relative valuation approach', tag: 'misread', why: 'That is a way to value a share, not to forecast revenue.' }
        ],
        explain: 'Starting from the company’s own drivers is bottom-up.' }
    ],
    cards: [
      ['Top-down revenue forecast', 'Market (or economy) size × the company’s market share.'],
      ['Bottom-up revenue forecast', 'From the company’s own drivers: units × price, stores × sales per store.'],
      ['FCFF from operating profit', 'EBIT × (1 − t) + depreciation − capex − increase in working capital.'],
      ['Margin mean reversion', 'Unprotected high or low margins tend to move toward the industry norm.'],
      ['Key drivers of a valuation', 'Revenue growth, margin and the investment growth needs.']
    ]
  });

  Rd({
    id: 'r1-equity-09',
    walk: { intro: 'Sizing up the cement industry in four questions.',
      steps: ['Rivals: a few large producers hold most capacity, so rivalry is moderate.', 'Entry: plants cost thousands of crores and need limestone rights, so new entrants are few.', 'Buyers and suppliers: builders are many and small; fuel suppliers have some power.', 'Substitutes and life cycle: few substitutes; demand follows construction, a mature but cyclical industry.'] },
    struggle: 'Turning a description of an industry into a view on how profitable its companies can be.',
    flow: 'Define the industry and its peers, judge how much competition limits profits using five forces, place the industry in its life cycle, and note the outside trends that could change it.',
    ideas: [
      { h: 'Define the industry and its peer group',
        p: 'Group companies by what they sell and who they compete with. A good peer group shares products, customers and business drivers, so that comparisons mean something.',
        eg: 'A budget airline’s peers are other airlines on the same routes and, for short trips, trains and buses.',
        trap: 'Using broad classifications alone can lump together companies that don’t really compete.' },
      { h: 'Five forces decide how much profit is left',
        p: 'Threat of new entrants, bargaining power of suppliers, bargaining power of buyers, threat of substitutes, and rivalry among existing firms. Strong forces squeeze profits; weak ones let firms earn high returns.',
        eg: 'Airlines face strong rivalry, powerful suppliers (aircraft makers, airports), price-sensitive buyers and substitutes, which is why they rarely earn high returns.',
        trap: 'High barriers to entry protect existing firms’ profits; low barriers erode them.' },
      { h: 'The industry life cycle',
        p: 'Embryonic (slow growth, high prices), growth (rapid growth, improving profits), shakeout (slowing growth, weaker firms fail), mature (little growth, stable leaders, price competition), decline (shrinking demand).',
        eg: 'Electric vehicles are in growth; landline phones are in decline.',
        trap: 'The shakeout stage often brings falling prices and consolidation, even while demand still grows.' },
      { h: 'Outside forces: macro, technology, demographics, government, ESG',
        p: 'An industry is also shaped by the economy, new technology, population change, regulation and environmental and social pressures. These can open opportunities or end business models.',
        eg: 'Online streaming reshaped the cinema industry; ageing populations raise demand for healthcare.',
        trap: 'Cyclical industries (cars, cement) swing with the economy; defensive ones (food, utilities) hold steady.' }
    ],
    case: {
      title: 'Is the budget airline industry attractive?',
      intro: '<p>An analyst studies budget airlines in a large, growing country. Several airlines compete on the same routes on price. Planes are leased from two global makers. Airports charge high fees. Passengers compare fares online and switch easily. Fast trains are being built between big cities. Air travel is still growing 10% a year.</p>',
      qa: [
        { q: 'Which forces are strong?', a: '<p><strong>Rivalry</strong> (price competition), <strong>supplier power</strong> (two plane makers, airports), <strong>buyer power</strong> (price comparison, easy switching), and a rising <strong>threat of substitutes</strong> (fast trains).</p>' },
        { q: 'What life cycle stage is the industry in?', a: '<p><strong>Growth</strong>: demand is rising 10% a year, but heavy competition suggests a shakeout could follow.</p>' },
        { q: 'What does this imply for profitability?', a: '<p>Despite growth, strong forces will likely keep returns low for most airlines; only the lowest-cost players may earn good returns.</p>' },
        { q: 'Is the industry cyclical or defensive?', a: '<p><strong>Cyclical</strong>: air travel falls sharply in downturns, and fuel costs swing.</p>' }
      ]
    },
    questions: [
      { stem: 'Which situation most likely means lower industry profitability?',
        options: [
          { text: 'Buyers can easily switch between suppliers', correct: true },
          { text: 'New entrants need huge investment and licences', tag: 'sign', why: 'High barriers to entry protect profits.' },
          { text: 'There are no close substitutes', tag: 'sign', why: 'A lack of substitutes supports profits.' }
        ],
        explain: 'Strong buyer power pushes prices down.' },
      { stem: 'An industry where growth is slowing, prices are falling and weaker firms are leaving is most likely in the:',
        options: [
          { text: 'shakeout stage', correct: true },
          { text: 'embryonic stage', tag: 'misread', why: 'The embryonic stage has slow growth and few firms, not exits.' },
          { text: 'decline stage', tag: 'misread', why: 'In decline, demand itself shrinks; here growth is only slowing.' }
        ],
        explain: 'Shakeout follows rapid growth, as competition thins the field.' },
      { stem: 'Which industry is most likely defensive?',
        options: [
          { text: 'Packaged food', correct: true },
          { text: 'Car manufacturing', tag: 'misread', why: 'Car sales fall sharply in downturns: cyclical.' },
          { text: 'Construction materials', tag: 'misread', why: 'Construction follows the economic cycle.' }
        ],
        explain: 'People keep buying food in a recession.' },
      { stem: 'High barriers to entry most likely:',
        options: [
          { text: 'protect the profits of existing firms', correct: true },
          { text: 'increase rivalry among existing firms', tag: 'formula', why: 'Barriers limit new rivals; they don’t directly raise rivalry.' },
          { text: 'raise the bargaining power of buyers', tag: 'formula', why: 'Barriers to entry don’t give buyers more power.' }
        ],
        explain: 'Fewer new competitors means less pressure on prices.' }
    ],
    cards: [
      ['Five forces', 'New entrants, supplier power, buyer power, substitutes, rivalry.'],
      ['Industry life cycle stages', 'Embryonic, growth, shakeout, mature, decline.'],
      ['Cyclical vs defensive industry', 'Cyclical swings with the economy (cars, cement); defensive holds steady (food, utilities).'],
      ['What makes a good peer group', 'Companies with similar products, customers and business drivers.'],
      ['Outside forces on an industry', 'Macro conditions, technology, demographics, government, ESG.']
    ]
  });

  Rd({
    id: 'r1-equity-10',
    walk: { intro: 'Analysing a listed hotel chain.',
      steps: ['Past: revenue per room has grown faster than rivals’ for five years.', 'Present: occupancy is 78% against an industry 70%, and it owns its best properties.', 'Strategy: it targets business travellers with loyalty points; that explains higher prices.', 'Future: forecast growth from new hotels and price rises, with margins drifting toward the industry level as rivals copy the loyalty scheme.'] },
    struggle: 'Connecting the past numbers, the current position and the strategy into one view of where the company is heading.',
    flow: 'Start with what the company does and how it competes. Then look back at its results to see what drove them, judge its current position against rivals, and forecast forward from that.',
    ideas: [
      { h: 'How the company competes',
        p: 'Companies usually compete on cost (being the cheapest producer) or differentiation (offering something buyers pay more for), across a broad market or a narrow niche.',
        eg: 'A discount supermarket competes on cost; a gourmet store competes on differentiation.',
        trap: 'Being stuck in the middle, neither cheapest nor special, usually means weak profits.' },
      { h: 'Read the past to find the drivers',
        p: 'Break revenue into volume and price, examine margins and returns on capital over several years, and compare with peers. The aim is to understand what caused the results, not just to note them.',
        eg: 'Revenue up 12% may be 10% more units and 2% higher prices, or 2% more units and 10% higher prices, two very different stories.',
        trap: 'One good year can hide a weak trend; look at several years.' },
      { h: 'Judge the present position',
        p: 'Assess market share, competitive advantages, management quality, balance-sheet strength and the risks the company faces.',
        eg: 'A pharmaceutical company with three patents expiring next year is in a weaker position than its current profits suggest.',
        trap: 'Strong current profits can coexist with a weakening position.' },
      { h: 'Forecast the future from the analysis',
        p: 'Turn the analysis into forecasts of revenue, margins and investment, and state the key assumptions and risks. The forecast should follow logically from what you found.',
        eg: 'If the company is gaining share because its costs are lowest, forecast share gains to slow as rivals cut costs.',
        trap: 'A forecast that contradicts the analysis (for example, rising margins in a fiercely competitive market) needs a reason.' }
    ],
    case: {
      title: 'A spice company’s next five years',
      intro: '<p>A spice company has grown revenue 12% a year for five years: 4% from volume and 8% from price. Its brand is the market leader, its margins are double those of unbranded rivals, and it sources directly from farmers. A large food group has just launched a rival brand with heavy advertising.</p>',
      qa: [
        { q: 'How does the company compete?', a: '<p>On <strong>differentiation</strong>: its brand lets it charge more than unbranded rivals.</p>' },
        { q: 'What does the 4% volume and 8% price split tell you?', a: '<p>Most growth came from <strong>raising prices</strong>, which relies on the brand’s strength. That is less durable if a strong rival arrives.</p>' },
        { q: 'How might the new rival change the forecast?', a: '<p>Slower price increases and possibly higher advertising costs, so revenue growth and margins may both slow.</p>' },
        { q: 'Which strength may protect it?', a: '<p>Direct sourcing from farmers may give it a <strong>cost and quality advantage</strong> that is hard to copy quickly.</p>' }
      ]
    },
    questions: [
      { stem: 'A company that aims to be the lowest-cost producer in its industry is following a:',
        options: [
          { text: 'cost leadership strategy', correct: true },
          { text: 'differentiation strategy', tag: 'misread', why: 'Differentiation means offering something buyers pay more for.' },
          { text: 'focus strategy only', tag: 'misread', why: 'Focus is about serving a narrow niche; the core choice here is cost.' }
        ],
        explain: 'Competing on being cheapest is cost leadership.' },
      { stem: 'Revenue grew 10%: units rose 2% and prices 8%. Growth was driven mainly by:',
        options: [
          { text: 'price increases', correct: true },
          { text: 'volume increases', tag: 'input', why: 'Units grew only 2%.' },
          { text: 'acquisitions', tag: 'misread', why: 'Nothing in the data points to acquisitions.' }
        ],
        explain: 'Most of the 10% came from higher prices.' },
      { stem: 'Which finding most suggests a company’s strong current profits may not last?',
        options: [
          { text: 'Its main patents expire next year', correct: true },
          { text: 'It has the lowest costs in its industry', tag: 'sign', why: 'A cost advantage supports lasting profits.' },
          { text: 'Its market share has risen for five years', tag: 'sign', why: 'Rising share suggests a strong position.' }
        ],
        explain: 'Patent expiry opens the market to cheaper rivals.' },
      { stem: 'A company is neither the cheapest nor offers anything special. Its profitability is most likely:',
        options: [
          { text: 'weak', correct: true },
          { text: 'above average', tag: 'sign', why: 'Without a cost or differentiation advantage, profits are usually squeezed.' },
          { text: 'unaffected by its strategy', tag: 'formula', why: 'Strategy is a main driver of profitability.' }
        ],
        explain: 'Being stuck in the middle usually means weak returns.' }
    ],
    cards: [
      ['Two main competitive strategies', 'Cost leadership and differentiation (broad or focused).'],
      ['Why split revenue into volume and price', 'They reflect different drivers; price-led growth depends on pricing power.'],
      ['Past, present, future in company analysis', 'Find what drove past results, judge the current position, forecast from that analysis.'],
      ['Stuck in the middle', 'Neither cheapest nor special; usually weak profits.'],
      ['Signs of a weakening position', 'Patent expiry, new strong rivals, falling share, rising costs.']
    ]
  });

  Rd({
    id: 'r1-equity-11',
    walk: { intro: 'Checking a research report before acting on it.',
      steps: ['Find the thesis: what does the analyst think the market is missing?', 'Find the key assumptions behind the target price, such as growth and margin.', 'Read the risks section: what would make the thesis wrong?', 'Check disclosures: does the analyst’s firm have business with the company?'] },
    struggle: 'Reading a report critically, rather than jumping to the rating and target price.',
    flow: 'A good report sets out a clear view, the evidence and the assumptions behind it, a valuation, the risks, and any conflicts. Readers should test the logic, not just the conclusion.',
    ideas: [
      { h: 'What a good report contains',
        p: 'A clear investment thesis, the key facts and analysis behind it, forecasts and a valuation with stated assumptions, a recommendation with a target price, the main risks, and disclosures of conflicts.',
        eg: 'Like a doctor’s report: diagnosis, the test results behind it, the recommended treatment, and the side effects.',
        trap: 'A rating without stated assumptions can’t be checked or challenged.' },
      { h: 'The thesis: why the market may be wrong',
        p: 'The thesis explains what the analyst believes that the market price doesn’t reflect, and what will happen to prove it (a catalyst).',
        eg: '“The market treats this company as a slow utility, but its new renewables business will double earnings by 2029.”',
        trap: 'A thesis that simply repeats what everyone knows adds no value.' },
      { h: 'Sensitivity and risks',
        p: 'A good report shows how the value changes with the key assumptions and names what could make the thesis wrong. Scenario values (bull, base, bear) give a range rather than one number.',
        eg: 'Target ₹500 in the base case, ₹650 if margins recover, ₹380 if demand stalls.',
        trap: 'A single precise target price hides how uncertain the estimate is.' },
      { h: 'Objectivity and conflicts',
        p: 'Analysts must keep their independence and disclose conflicts, such as their firm earning fees from the company. Ratings should be based on research, not on relationships.',
        eg: 'A report on a company whose share sale the analyst’s bank managed must disclose that relationship.',
        trap: 'An unusually high share of “buy” ratings can reflect business pressure rather than research.' }
    ],
    case: {
      title: 'Reading a “strong buy” report',
      intro: '<p>A report rates a retailer “strong buy” with a target of ₹1,200 (price ₹900). It assumes 25% revenue growth for five years, against 12% for the last five, and stable margins. There is no risk section. A footnote says the analyst’s bank is advising the retailer on a bond issue.</p>',
      qa: [
        { q: 'Which assumption deserves the most scrutiny?', a: '<p>The <strong>25% growth</strong>, more than double the past rate, with no stated reason. The target depends heavily on it.</p>' },
        { q: 'What is missing that a good report should have?', a: '<p>A <strong>risks section</strong> and a sensitivity or scenario analysis showing how the target changes if growth is lower.</p>' },
        { q: 'Why does the footnote matter?', a: '<p>The bank earns fees from the retailer, a <strong>conflict of interest</strong> that could bias the rating.</p>' },
        { q: 'What would make the report more useful?', a: '<p>A clear thesis explaining why growth will speed up, a catalyst, scenario values, and an explicit list of risks.</p>' }
      ]
    },
    questions: [
      { stem: 'The part of a research report that explains why the market is mispricing a share is the:',
        options: [
          { text: 'investment thesis', correct: true },
          { text: 'disclosure section', tag: 'misread', why: 'Disclosures cover conflicts and methods, not the core view.' },
          { text: 'company history', tag: 'misread', why: 'History gives context but not the reason for mispricing.' }
        ],
        explain: 'The thesis states the view and the reasoning behind it.' },
      { stem: 'Showing values under bull, base and bear scenarios mainly helps readers:',
        options: [
          { text: 'see how uncertain the valuation is', correct: true },
          { text: 'find the single correct price', tag: 'formula', why: 'Scenarios show a range, not one correct answer.' },
          { text: 'avoid reading the assumptions', tag: 'sign', why: 'Scenarios make the assumptions more visible, not less.' }
        ],
        explain: 'A range shows how much the value depends on the assumptions.' },
      { stem: 'An analyst’s firm earns underwriting fees from a company it rates. The report should:',
        options: [
          { text: 'disclose the relationship', correct: true },
          { text: 'ignore it if the analyst is confident', tag: 'misread', why: 'Conflicts must be disclosed whatever the analyst’s confidence.' },
          { text: 'raise the rating to reflect the relationship', tag: 'sign', why: 'Ratings must rest on research, never on business ties.' }
        ],
        explain: 'Readers need to know about conflicts to judge objectivity.' },
      { stem: 'A catalyst in a research report is:',
        options: [
          { text: 'an event expected to bring the price toward the analyst’s value', correct: true },
          { text: 'the discount rate used in the valuation', tag: 'misread', why: 'That is an input, not a catalyst.' },
          { text: 'the analyst’s rating', tag: 'misread', why: 'The rating is the conclusion, not the trigger.' }
        ],
        explain: 'A catalyst is what makes the market see what the analyst sees.' }
    ],
    cards: [
      ['Parts of a good research report', 'Thesis, supporting analysis, forecasts and valuation, recommendation, risks, disclosures.'],
      ['Investment thesis', 'Why the market is mispricing the share and what will prove it.'],
      ['Catalyst', 'An event expected to close the gap between price and value.'],
      ['Why scenarios help', 'They show how much the value depends on key assumptions.'],
      ['Conflicts of interest in research', 'Must be disclosed; ratings must rest on research alone.']
    ]
  });
})();
