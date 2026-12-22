/* Level II Corporate Finance, Learning Module 1: Analysis of Dividends and Share Repurchases.
   Original teaching text written for this site. */
LESSON('r2-corp-01', {
  minutes: 115,
  why: 'A company that earns more than it needs has to decide how much to hand back to its owners and in what form. This chapter teaches you to read that decision: what each kind of payout does to the ratios and to shareholder wealth, why boards choose one policy over another, how taxes change what investors keep, and how to tell a safe dividend from one that is about to be cut. The same ideas feed straight into dividend discount models and free cash flow valuation in the equity chapters.',
  before: ['r1-corp-03', 'r1-corp-06', 'r1-fsa-11'],
  outcomes: [
    'Describe what regular cash dividends, extra dividends, liquidating dividends, stock dividends, stock splits and reverse splits are expected to do to shareholder wealth and to a company’s financial ratios',
    'Compare the theories of dividend policy and explain what each one implies for share value when a company takes a given dividend action',
    'Describe the signals that starting, raising, cutting or omitting a dividend may send',
    'Explain how agency costs, between managers and shareholders and between shareholders and bondholders, may affect payout policy',
    'Explain the practical factors that affect dividend policy',
    'Calculate and interpret the effective tax rate on a unit of corporate earnings under double taxation, dividend imputation and split-rate systems',
    'Compare a stable dividend policy with a constant payout ratio policy and calculate the dividend under each',
    'Describe broad trends in corporate payout policies',
    'Compare the methods a company can use to repurchase its shares',
    'Calculate and compare the effect of a share repurchase on earnings per share when it is paid for with surplus cash and when it is paid for with debt',
    'Calculate the effect of a share repurchase on book value per share',
    'Explain the choice between paying a cash dividend and repurchasing shares',
    'Calculate and interpret dividend coverage ratios based on net income and on free cash flow',
    'Identify the characteristics of companies that may not be able to sustain their cash dividend'
  ],
  sections: [
    { id: 'cash-dividends', h: 'Cash dividends: regular, extra and liquidating', los: [0], blocks: [
      { p: 'A company can return money to its owners in two ways. It can pay a **cash dividend**, which goes to every shareholder in proportion to shares held, or it can carry out a **share repurchase**, which pays cash only to those who sell their shares back. The two together are the company’s **payout**, and the principles the board follows in setting them are its **payout policy**.' },
      { eg: 'Four friends own a cafe with $400 of spare cash in the till. They can each take $100 home (a dividend), or they can use the $400 to buy out part of one friend’s stake (a repurchase). Either way the till is $400 lighter, and the cafe itself is unchanged.' },
      { p: 'We follow one invented company, **Calder Tools**, through the whole chapter. It has 100 million shares trading at $40, so its market value is $4,000 million. Net income is $250 million, which gives earnings per share (EPS) of `$250 ÷ 100 = $2.50` and a price-to-earnings ratio (P/E) of `$40 ÷ $2.50 = 16`.' },
      { table: { caption: 'Calder Tools: opening balance sheet ($ million)', head: ['Assets', 'Amount', 'Liabilities and equity', 'Amount'], rows: [
        ['Cash', '500', 'Current liabilities', '400'],
        ['Other current assets', '300', 'Long-term debt', '1,100'],
        ['Non-current assets', '2,200', 'Contributed capital', '400'],
        ['', '', 'Retained earnings', '1,100'],
        ['Total assets', '3,000', 'Total', '3,000']
      ] } },
      { h3: 'The three kinds of cash dividend' },
      { list: [
        '**Regular dividend.** Paid on a set schedule, such as quarterly or half-yearly. Investors treat it as something close to a promise, so boards try hard not to cut it.',
        '**Extra (or special) dividend.** A one-off payment, or an addition to the regular one, labelled so that nobody expects it again. Cyclical companies use extras to share a good year without raising the regular rate, and others use them after selling an asset or building up too much cash.',
        '**Liquidating dividend.** A payment that returns the owners’ capital, not profits. It arises when a company winds up, sells off part of its business and hands over the proceeds, or pays out more than its accumulated retained earnings.'
      ] },
      { p: 'Four dates mark every cash dividend. The board announces it on the **declaration date**. A buyer on or after the **ex-dividend date** does not receive it. The company checks its list of owners on the **record date** and sends the money on the **payment date**. The share price adjusts on the ex-dividend date, because that is when a share stops carrying the right to the cash.' },
      { h3: 'What a cash dividend does to ratios and wealth' },
      { p: 'Cash leaves the company, so assets fall. Nothing is received in exchange, so equity (through retained earnings) falls by the same amount. Debt does not change. Every effect on the ratios follows from those three facts.' },
      { worked: { title: 'Worked example: Calder pays a regular dividend of $1.00 a share', setup: 'Balance sheet amounts are in $ million. Compare liquidity, leverage and shareholder wealth before and after.',
        steps: [
          'Cash paid: `$1.00 × 100 = $100` million',
          'Cash falls to `500 − 100 = 400`, total assets to `3,000 − 100 = 2,900`, equity to `1,500 − 100 = 1,400`',
          'Current ratio: from `800 ÷ 400 = 2.00` to `700 ÷ 400 = **1.75**`',
          'Cash ratio: from `500 ÷ 400 = 1.25` to `400 ÷ 400 = **1.00**`',
          'Debt to equity: from `1,100 ÷ 1,500 = 73.33%` to `1,100 ÷ 1,400 = **78.57%**`',
          'Debt to total assets: from `1,100 ÷ 3,000 = 36.67%` to `1,100 ÷ 2,900 = **37.93%**`',
          'Share price, ignoring taxes: `(4,000 − 100) ÷ 100 = $39`. A holder now has a $39 share and $1 in cash: `39 + 1 = $40`'
        ],
        answer: 'Liquidity is weaker and leverage is higher, but shareholder wealth is unchanged at $40 a share. The dividend moved $1 from inside the company to the shareholder’s pocket.' } },
      { p: 'An extra dividend works in exactly the same way, only bigger. Suppose Calder pays a special $3.00 a share, or $300 million, from the opening balance sheet. The current ratio drops to `500 ÷ 400 = 1.25`, debt to equity rises to `1,100 ÷ 1,200 = 91.67%`, and the share price falls to about `40 − 3 = $37`, with $3 in the holder’s hand.' },
      { worked: { title: 'Worked example: when part of a dividend is liquidating', setup: 'Suppose Calder sells a division for its book value of $900 million in cash and then pays $1,200 million to shareholders. Retained earnings are $1,100 million and contributed capital is $400 million.',
        steps: [
          'Dividend per share: `1,200 ÷ 100 = $12.00`',
          'The first $1,100 million uses up all the retained earnings',
          'The rest, `1,200 − 1,100 = **100**` million, comes out of contributed capital, which falls from 400 to `400 − 100 = 300`'
        ],
        answer: 'Of the $12.00 a share, $11.00 is a distribution of past profits and $1.00 is a return of capital. That last dollar is the liquidating part, and tax systems often treat it as reducing the investor’s cost, not as income.' } },
      { trap: 'A dividend does not make shareholders richer by the amount of the dividend. The price falls on the ex-dividend date by about the same amount. Any gain in value comes from what the payment tells investors or from taxes and behaviour, which later sections cover.' },
      { key: 'Every cash dividend lowers cash, assets and equity by the same amount: liquidity ratios fall, leverage ratios rise, and before taxes shareholder wealth does not change.' }
    ] },

    { id: 'stock-dividends-splits', h: 'Stock dividends, splits and reverse splits', los: [0], blocks: [
      { p: 'Some "dividends" involve no cash at all. In a **stock dividend** (also called a bonus issue) each holder receives extra shares in proportion to what they own. In a **stock split** each old share is replaced by several new ones. In a **reverse stock split** several old shares are combined into one. In all three the company is exactly the same size as before; it is just cut into a different number of slices.' },
      { eg: 'A pizza cut into eight slices has no more pizza in it than the same one cut into four. You hold twice as many slices, each half the size.' },
      { formula: 'New price = Old price ÷ k; New EPS = Old EPS ÷ k; New shares = Old shares × k', name: 'Per-share figures after a stock dividend or split', vars: [['k', 'new shares held for each old share: 1.10 for a 10% stock dividend, 2 for a 2-for-1 split, 0.2 for a 1-for-5 reverse split']], where: 'Dividends per share and book value per share are divided by `k` in the same way.' },
      { worked: { title: 'Worked example: Calder declares a 10% stock dividend', setup: 'There are 100 million shares at $40, EPS is $2.50 and equity is $1,500 million. An investor holds 1,000 shares.',
        steps: [
          'New share count: `100 × 1.10 = 110` million',
          'New price: `$40 ÷ 1.10 = **$36.3636**`',
          'New EPS: `$250 ÷ 110 = **$2.2727**`, so the P/E is `36.3636 ÷ 2.2727 = 16`, unchanged',
          'New book value per share: from `1,500 ÷ 100 = $15.00` to `1,500 ÷ 110 = $13.6364`',
          'The investor now holds 1,100 shares worth `1,100 × $36.3636 ≈ **$40,000**`, the same as `1,000 × $40`'
        ],
        answer: 'More shares, each worth less, with total wealth and percentage ownership unchanged.' } },
      { p: 'The balance sheet total does not move either, but a stock dividend does shift an amount within equity, from retained earnings to contributed capital. Under US accounting rules a small stock dividend is usually transferred at market value. For Calder that is `10 × $40 = $400` million: retained earnings fall from 1,100 to 700 and contributed capital rises from 400 to 800. Total equity is still 1,500, so no liquidity or leverage ratio changes.' },
      { h3: 'Splits and reverse splits' },
      { p: 'A split simply changes the number of shares. Not even the balance between retained earnings and contributed capital is affected. A 2-for-1 split has the same effect on per-share figures as a 100% stock dividend. A 3-for-2 split gives `k = 1.5`, the same as a 50% stock dividend.' },
      { table: { caption: 'Calder’s per-share figures under each action (dividend of $1.00 a share and payout ratio of 40% before)', head: ['', 'Before', '2-for-1 split', '1-for-5 reverse split'], rows: [
        ['Shares (million)', '100', '200', '20'],
        ['Price', '$40.00', '$20.00', '$200.00'],
        ['EPS', '$2.50', '$1.25', '$12.50'],
        ['Dividend per share', '$1.00', '$0.50', '$5.00'],
        ['P/E', '16', '16', '16'],
        ['Dividend yield', '2.5%', '2.5%', '2.5%'],
        ['Payout ratio', '40%', '40%', '40%'],
        ['Market value ($ million)', '4,000', '4,000', '4,000']
      ] } },
      { h3: 'Why bother, if nothing changes?' },
      { list: [
        '**Splits** are usually announced after a strong run in the price, to bring it back into a range that small investors find easy to buy. Because they tend to follow good news, and because boards rarely split if they expect a fall, the announcement can be read as confidence.',
        '**Stock dividends** let a company give holders "something" while keeping its cash. They also widen the pool of shares in issue. If the company then holds its cash dividend per share at the old level, the total cash dividend has risen: Calder at $1.00 on 110 million shares pays $110 million, not $100 million.',
        '**Reverse splits** lift a price that has fallen very low, often to stay above an exchange’s minimum price or a fund’s minimum price rule. They usually follow trouble, so investors tend to read them as a bad sign.'
      ] },
      { table: { caption: 'Every payout form side by side', head: ['Action', 'Cash and total equity', 'Current ratio', 'Debt to equity', 'EPS', 'Wealth'], rows: [
        ['Regular or extra cash dividend', 'Both fall', 'Falls', 'Rises', 'No immediate change', 'No change'],
        ['Liquidating dividend', 'Both fall; capital is returned', 'Falls', 'Rises', 'No immediate change', 'No change'],
        ['Stock dividend', 'No change', 'No change', 'No change', 'Falls', 'No change'],
        ['Stock split', 'No change', 'No change', 'No change', 'Falls', 'No change'],
        ['Reverse split', 'No change', 'No change', 'No change', 'Rises', 'No change'],
        ['Share repurchase (from cash)', 'Both fall', 'Falls', 'Rises', 'Usually rises', 'No change at a fair price']
      ] } },
      { trap: 'The exam likes to ask which action changes the leverage ratio. Cash dividends and repurchases do. Stock dividends, splits and reverse splits never do, because no asset, liability or total equity figure moves.' },
      { key: 'Stock dividends, splits and reverse splits only recut the same company into a different number of shares: per-share figures scale by k, while P/E, yield, payout, leverage and wealth stay the same.' }
    ] },

    { id: 'irrelevance', h: 'Theory one: dividend policy does not matter', los: [1], blocks: [
      { p: 'Does paying a dividend change what a company is worth? Merton Miller and Franco Modigliani (MM) gave the starting answer in 1961: in a perfect market, no. This is **dividend irrelevance**. A company’s value comes from the cash its assets earn. How that cash is divided between dividends today and growth tomorrow is only packaging.' },
      { p: 'The perfect market in the argument has no taxes, no costs of trading or of issuing shares, and the same information for everyone. It also takes the company’s investment decisions as fixed. That last assumption matters: the claim is about how the payout is financed, not about cancelling good projects to pay for it.' },
      { h3: 'The company’s side: pay out and issue new shares' },
      { worked: { title: 'Worked example: Calder pays a dividend and still funds its projects', setup: 'Calder needs its $200 million of spare cash for a project. The board pays it out as a $2.00 dividend anyway, then raises $200 million by selling new shares.',
        steps: [
          'After the dividend the company is worth `4,000 − 200 = 3,800` million, or `$3,800 ÷ 100 = $38` a share',
          'New shares sold at the fair price: `200 ÷ 38 = 5.2632` million',
          'With the 200 million raised, the company is again worth `3,800 + 200 = 4,000` million, or `4,000 ÷ 105.2632 = $38` a share',
          'Old shareholders hold 100 million shares at $38 plus $200 million of cash: `3,800 + 200 = **4,000**` million'
        ],
        answer: 'Old shareholders are worth exactly what they were worth before. The dividend was offset, dollar for dollar, by the stake they gave to the new shareholders.' } },
      { h3: 'The investor’s side: the homemade dividend' },
      { p: 'An investor who wants cash from a company that pays none can sell a few shares. That is a **homemade dividend**. An investor who receives a dividend they did not want can use it to buy more shares. Since each investor can undo the board’s choice for free, no one should pay more for a share because of its dividend policy.' },
      { worked: { title: 'Worked example: making and unmaking a $2,000 dividend', setup: 'An investor holds 1,000 Calder shares at $40, worth $40,000, and there are no taxes or dealing costs.',
        steps: [
          'Calder pays $2.00 a share: the investor has `1,000 × $38 = $38,000` in shares and `1,000 × $2 = $2,000` in cash, a total of $40,000',
          'Calder pays nothing and the investor wants $2,000: sell `2,000 ÷ 40 = **50**` shares. That leaves `950 × $40 = $38,000` in shares and $2,000 in cash, the same position',
          'Calder pays $2.00 but the investor wanted no cash: reinvest the $2,000 at $38 to get `2,000 ÷ 38 = **52.63**` more shares. The holding is `1,052.63 × $38 ≈ $40,000`, all in shares'
        ],
        answer: 'Whatever the board does, the investor can reach the mix of cash and shares they want, with the same $40,000 of wealth.' } },
      { fig: { type: 'sides', title: 'Two ways to have $2,000 in cash and $38,000 in shares', left: ['The company pays the dividend', ['1,000 shares at $38 = $38,000', 'Cash dividend = $2,000']], right: ['The investor makes the dividend', ['Sell 50 shares at $40 = $2,000', '950 shares at $40 = $38,000']] } },
      { trap: 'After a homemade dividend the investor owns fewer shares, and candidates sometimes conclude they are worse off. They are not: each remaining share is worth $40, not $38, because the company kept its cash.' },
      { p: 'MM’s argument is a yardstick. If payout policy does affect value in the real world, it must be because one of the assumptions fails: taxes, costs, unequal information or conflicts of interest. Each of the next sections relaxes one of them.' },
      { key: 'In a perfect market with investment fixed, payout policy cannot change value, because the company can replace cash by issuing shares and investors can make or undo dividends themselves.' }
    ] },

    { id: 'bird-and-tax', h: 'Theories two and three: the bird in the hand and the tax argument', los: [1], blocks: [
      { h3: 'Bird in the hand: dividends raise value' },
      { p: 'Myron Gordon and John Lintner argued that investors prefer a dividend now to a possible capital gain later, because the dividend is certain and the gain is not. This is the **bird in the hand** argument. If it is right, a company with a higher payout is seen as less risky, investors ask for a lower return on its equity, and its share price is higher.' },
      { p: 'To see the disagreement in numbers we use the constant growth model from Level I, `P₀ = D₁ ÷ (r − g)`, with growth equal to the share of earnings kept times the return on equity: `g = (1 − Payout) × ROE`.' },
      { worked: { title: 'Worked example: the same company at two payout ratios', setup: 'Fenmoor Foods expects EPS of $3.00 next year. Its return on equity and its required return are both 10%, so new projects earn exactly what investors need.',
        steps: [
          'Payout 40%: `D₁ = 0.40 × 3.00 = 1.20` and `g = 0.60 × 10% = 6%`, so `P₀ = 1.20 ÷ (0.10 − 0.06) = **$30.00**`',
          'Payout 70%: `D₁ = 0.70 × 3.00 = 2.10` and `g = 0.30 × 10% = 3%`, so `P₀ = 2.10 ÷ (0.10 − 0.03) = **$30.00**`',
          'Now suppose investors see the 70% payout as safer and ask for only 9.5%: `P₀ = 2.10 ÷ (0.095 − 0.03) = **$32.31**`'
        ],
        answer: 'With one required return the price is $30.00 at either payout, which is MM’s result. The bird in the hand view says the required return itself falls when payout rises, which lifts the price to $32.31.' } },
      { p: 'MM’s reply is that the risk of a share comes from the risk of the company’s operating cash flows. Paying a dividend does not make the factories safer. It only moves some value out of the company, after which the remaining share is worth less. An investor who takes the dividend and buys back into the same company is exposed to the same risk as before.' },
      { eg: 'Taking some winnings off the table at a card game does reduce how much you have at stake. But it does so because you took money away, not because the cards became kinder.' },
      { h3: 'The tax argument: dividends lower value' },
      { p: 'In many countries investors have at some time paid more tax on dividends than on capital gains. Gains also have a second advantage: the tax is paid only when the shares are sold, so it can be put off for years. Under the **tax argument** (or tax aversion theory), taxable investors prefer companies that keep their earnings or buy back shares, and high-dividend shares must offer a higher return before tax to make up for the extra tax.' },
      { worked: { title: 'Worked example: pricing two shares for a taxed investor', setup: 'Two companies will each be worth $110 a share in one year. Share N pays nothing. Share D pays a $5 dividend, after which it is worth $105. Dividends are taxed at 30% and gains at 15%. The investor wants 8% after tax over the year.',
        steps: [
          'Share N: money received after tax must equal `1.08 × P`. So `110 − 0.15 × (110 − P) = 1.08 × P`',
          'Collect terms: `93.50 + 0.15 × P = 1.08 × P`, so `P = 93.50 ÷ 0.93 = **$100.54**`',
          'Share D: the dividend after tax is `5 × (1 − 0.30) = 3.50`. So `105 − 0.15 × (105 − P) + 3.50 = 1.08 × P`',
          'Collect terms: `89.25 + 3.50 + 0.15 × P = 1.08 × P`, so `P = 92.75 ÷ 0.93 = **$99.73**`',
          'Returns before tax: N earns `110 ÷ 100.54 − 1 = 9.41%` and D earns `110 ÷ 99.73 − 1 = 10.30%`'
        ],
        answer: 'The investor pays about $0.81 less for the share that pays a dividend, and it must return 10.30% before tax against 9.41% to leave the same 8% after tax.' } },
      { h3: 'Clienteles and the ex-dividend price drop' },
      { p: 'Investors are not all taxed alike. A pension fund may pay no tax on dividends; a high earner may pay a lot. Each group drifts towards companies whose policy suits it, and this sorting is the **clientele effect**. It weakens the tax argument, because once enough companies serve each clientele, no single company gains by switching. It also explains why boards dislike sudden changes of policy: they upset the owners they have attracted.' },
      { formula: 'ΔP = D × (1 − T_D) ÷ (1 − T_G)', name: 'Expected price drop on the ex-dividend date', vars: [['ΔP', 'fall in the share price when it goes ex-dividend'], ['D', 'dividend per share'], ['T_D', 'tax rate on dividends for the marginal investor'], ['T_G', 'tax rate on capital gains for the same investor']], where: 'It is the drop that leaves this investor indifferent between selling just before and just after the share goes ex-dividend.' },
      { p: 'If the investors who set the price pay 30% on dividends and 15% on gains, a $1.00 dividend should lower the price by `1.00 × 0.70 ÷ 0.85 = $0.82`. If the two rates are equal, or the price is set by investors who pay no tax, the drop is the full $1.00. So the size of the drop hints at who the marginal investor is.' },
      { h3: 'Reading a dividend action through the three theories' },
      { table: { caption: 'A company raises its payout ratio from 30% to 60%, with its investment plans unchanged', head: ['Theory', 'What it says', 'Effect on share value'], rows: [
        ['Dividend irrelevance (MM)', 'Investors can make or undo dividends themselves', 'None'],
        ['Bird in the hand', 'More certain cash lowers the required return', 'Rises'],
        ['Tax argument', 'More of the return is taxed at the higher rate', 'Falls'],
        ['Clientele effect', 'Some owners leave and others who want income arrive', 'None in the long run, once owners have changed over']
      ] } },
      { trap: 'Watch the direction of the required return. Under the bird in the hand view a high payout means a lower cost of equity. Under the tax argument it means a higher return before tax. Exam statements often swap the two.' },
      { key: 'Raise the payout and MM says value is unchanged, the bird in the hand view says it rises, and the tax argument says it falls when dividends are taxed more heavily than gains.' }
    ] },

    { id: 'signalling', h: 'What a dividend change tells the market', los: [2, 1], blocks: [
      { p: 'Managers know more about their company than outsiders do. This is **information asymmetry**. A chief executive can say that the future is bright, but talk is cheap. A dividend is not: it takes real cash, and the board knows that cutting it later will be punished. That makes a dividend change a believable message, or **signal**, about what managers expect.' },
      { p: 'A signal is credible only if a weak company could not afford to copy it. The numbers below show why a dividend can pass that test.' },
      { worked: { title: 'Worked example: why a weak company cannot copy the signal', setup: 'Two companies each report net income of $120 million and each tells investors that business is strong. The strong one generates free cash flow of $300 million a year, the weak one $80 million. Each considers a $100 million annual dividend.',
        steps: [
          'Strong company: free cash flow covers the dividend `300 ÷ 100 = **3.0**` times',
          'Weak company: it covers the dividend `80 ÷ 100 = **0.8**` times, so it must find `100 − 80 = **20**` million every year by borrowing or selling assets'
        ],
        answer: 'The strong company can pay for years. The weak one can pretend for a while, but at a growing cost. That is why investors believe a dividend more than a press release.' } },
      { h3: 'The four actions and their usual meaning' },
      { table: { caption: 'Dividend actions and the information they may carry', head: ['Action', 'Usual reading', 'The other possible reading'], rows: [
        ['Initiation (first dividend)', 'Cash flow is now strong and steady enough to share: positive', 'The fast-growth years are over and good projects are running out'],
        ['Increase', 'Managers expect higher earnings to last: positive', 'Fewer places to invest, if it comes from a former growth company'],
        ['Decrease', 'Managers expect earnings to stay lower: negative', 'Cash is being kept for valuable projects, or to repair the balance sheet before trouble grows'],
        ['Omission (no dividend at all)', 'Serious pressure on cash: strongly negative', 'The start of a credible turnaround, if well explained']
      ] } },
      { p: 'On average, prices rise when a dividend is started or increased by more than expected, and fall when it is cut or omitted. The falls tend to be larger than the rises. Boards know this, so they raise dividends only when they think the new level can be kept, which in turn makes a rise more informative.' },
      { p: 'What moves the price is the surprise, not the change itself. If everyone expected Calder to lift its dividend from $1.00 to $1.15 and it announces $1.05, the price may well fall on a higher dividend. A cut that the market has already priced in may cause little reaction, or even relief.' },
      { eg: 'A child who usually brings home top marks and comes back with a good one gets a raised eyebrow. A child who usually struggles gets a celebration for the same mark. News is measured against expectations.' },
      { h3: 'Weighing the two readings' },
      { p: 'To decide which reading fits, look at what surrounds the action. A technology company that starts paying while still earning far above its cost of capital, with cash piling up, probably has more money than projects: not a warning, only a sign of maturity.' },
      { p: 'Cuts need the same care. A company that cuts its dividend by half and announces a large project with a return well above its cost of capital may be creating value even though the first reaction is a lower price. A cut with falling sales, rising debt and no new projects is what it looks like.' },
      { trap: 'Do not treat every dividend increase as good news for value. If a company raises its payout because it has run out of profitable investments, long-term growth forecasts should come down.' },
      { key: 'Dividend changes are believed because they are costly to fake: starts and rises usually signal confidence, cuts and omissions usually signal trouble, and the price reacts to the surprise.' }
    ] },

    { id: 'agency-costs', h: 'Agency costs: managers, shareholders and bondholders', los: [3], blocks: [
      { p: 'An **agency cost** is value lost because the person who makes a decision is not the person who bears its result. Payout policy touches two such conflicts: managers against shareholders, and shareholders against lenders.' },
      { h3: 'Managers and shareholders' },
      { p: 'Managers of a cash-rich company may enjoy running a bigger one. More assets can mean more pay, status and job security, so they may spend spare cash on projects or takeovers with a negative net present value. This is known as **overinvestment** or empire building. Paying the cash out removes the temptation. It also forces managers to go back to the market when they need new money, where investors will examine their plans.' },
      { eg: 'It is easier to say no to an expensive gadget when the money is not sitting in your current account.' },
      { p: 'A payout is not the right answer for every company. A young company with many good projects should keep its cash, because paying it out would mean raising expensive new equity or skipping good investments. The agency argument for a high payout is strongest in mature, profitable, slow-growing companies with little debt, where there is a lot of cash and few good uses for it. Debt interest does a similar job, since it also commits cash.' },
      { p: 'Ownership matters too. Where shares are spread among many small holders, nobody has a strong reason to watch the managers, so a steady dividend is a useful discipline. Where a founder or a family controls the company, the risk is different: the controller may use company resources for private benefit, and a generous payout shares the cash fairly with the minority. Investors in countries with weak legal protection value dividends for the same reason.' },
      { h3: 'Shareholders and bondholders' },
      { p: 'Lenders are paid first, but only from what is left in the company. A large dividend takes assets out before the lenders are repaid. If the company later gets into difficulty, there is less for them to claim. So a big payout, particularly one paid for with new debt, can move wealth from bondholders to shareholders without creating any value at all.' },
      { worked: { title: 'Worked example: a dividend that takes value from bondholders', setup: 'Tarn Marine owes lenders 600, due in one year, and holds 300 in cash. In a year its business will be worth 900 or 200, each with probability 0.5. Ignore interest and discounting. All amounts are in $ million.',
        steps: [
          'No payout, good outcome: total `900 + 300 = 1,200`. Lenders get 600, shareholders get `1,200 − 600 = 600`',
          'No payout, bad outcome: total `200 + 300 = 500`. Lenders get all 500, shareholders get 0',
          'Expected values with no payout: debt `0.5 × 600 + 0.5 × 500 = **550**`, equity `0.5 × 600 + 0.5 × 0 = **300**`',
          'Now pay the 300 as a dividend today. Good outcome: total 900, lenders 600, shareholders 300. Bad outcome: total 200, lenders 200, shareholders 0',
          'Expected values after the payout: debt `0.5 × 600 + 0.5 × 200 = **400**`, equity `0.5 × 300 + 0.5 × 0 = 150`',
          'Shareholders hold 150 of equity plus 300 of cash: `150 + 300 = **450**`'
        ],
        answer: 'Shareholders gain `450 − 300 = 150` and bondholders lose `550 − 400 = 150`. The total is 850 in both cases: the dividend created nothing and simply moved 150 from lenders to owners.' } },
      { p: 'Lenders see this coming. They protect themselves with **covenants**: clauses that cap dividends and repurchases, for example at a share of net income, or that forbid them if interest cover falls below a set level or debt rises above one. A bondholder reading a payout announcement should ask how large it is, how it is paid for, and whether the covenants still leave a cushion of assets.' },
      { table: { caption: 'Who prefers what', head: ['Party', 'Payout they tend to favour', 'Why'], rows: [
        ['Managers', 'Low', 'Keeps cash under their control'],
        ['Shareholders of a mature company', 'High', 'Limits waste of spare cash'],
        ['Shareholders of a growth company', 'Low', 'Cash earns more inside the company'],
        ['Bondholders', 'Low', 'Keeps assets in place to repay the debt']
      ] } },
      { trap: 'A higher payout reduces the manager and shareholder conflict but worsens the shareholder and bondholder conflict. A question that asks about "agency costs" is testing whether you notice which pair is involved.' },
      { key: 'Payouts take spare cash away from managers who might waste it, but they also take assets away from lenders, who respond with covenants that limit dividends and repurchases.' }
    ] },

    { id: 'practical-factors', h: 'What shapes dividend policy in practice', los: [4], blocks: [
      { p: 'Boards do not pick a theory and follow it. They weigh a list of practical points. Six cover nearly every case the exam describes.' },
      { h3: '1. Investment opportunities' },
      { p: 'A company with many projects that earn more than their cost of capital should keep its cash. One with few should pay it out. The speed at which projects must be started matters as well: if they can wait, the company can pay more now. This is why young technology companies often pay nothing while utilities and food producers pay a large share of profit.' },
      { h3: '2. The expected volatility of future earnings' },
      { p: 'Since a cut is painful, boards raise the regular dividend only when they trust the new level to last. The more earnings swing, the more careful they are: the payout ratio is set lower, increases come more slowly, and good years are shared through extras or repurchases.' },
      { h3: '3. Financial flexibility' },
      { p: 'Cash in hand lets a company seize an opportunity or survive a bad year without begging for money. **Financial flexibility** is the ability to meet unexpected needs and take up good investments quickly. A company that values it keeps its regular dividend modest and leans on repurchases, which can be paused without the shock of a dividend cut. It matters most when credit is hard to get, as many companies found in past financial crises.' },
      { h3: '4. Taxes' },
      { p: 'Where dividends are taxed more heavily than gains, taxable owners push for a lower dividend or for repurchases. Where they are taxed equally, or where many owners pay no tax, that pressure fades. Corporate boards also look at who their owners are. Taxes alone rarely settle the matter, because even heavily taxed investors often still want some dividend.' },
      { h3: '5. Flotation costs' },
      { p: 'Issuing shares is not free. Banks charge fees, and new shares usually have to be sold at a small discount. These are **flotation costs**. They make retained earnings a cheaper source of equity than new shares, so a company that needs equity for its projects should not pay it out first and raise it again afterwards.' },
      { worked: { title: 'Worked example: the cost of paying out and raising it back', setup: 'Calder needs $100 million of equity for a project. It could keep the $100 million it has, or pay it as a dividend and sell new shares with flotation costs of 5% of the money raised.',
        steps: [
          'New shares must bring in $100 million after costs: gross amount `100 ÷ (1 − 0.05) = **105.263**` million',
          'Flotation cost: `105.263 − 100 = **5.263**` million'
        ],
        answer: 'Paying the dividend and issuing shares wastes about $5.3 million that would have been saved by simply keeping the cash. In MM’s perfect market this cost was zero, which is why the two routes tied there.' } },
      { p: 'Small companies face higher flotation costs, as a percentage, than large ones. So a small, growing company has a double reason to pay little or nothing.' },
      { h3: '6. Contractual and legal restrictions' },
      { list: [
        '**Impairment of capital rules.** Many legal systems do not let a company pay dividends greater than its retained earnings, or beyond some similar measure of surplus. The aim is to stop owners draining the capital that protects creditors.',
        '**Solvency tests.** Some allow a dividend only if the company can still pay its debts afterwards.',
        '**Regulators.** Banks and insurers may need approval, or may have to stop payments, if their capital falls below required levels.',
        '**Debt covenants.** Loan and bond agreements often cap payouts or tie them to ratios such as interest cover.',
        '**Preferred shares.** Common dividends normally cannot be paid until preferred dividends are paid, including any missed ones if the preferred shares are cumulative.'
      ] },
      { worked: { title: 'Worked example: the binding limit', setup: 'Calder has retained earnings of $1,100 million and cash of $500 million. Suppose a bond covenant limits yearly dividends to 40% of net income, which is $250 million, and the law limits dividends to retained earnings.',
        steps: [
          'Legal limit: 1,100 million',
          'Covenant limit: `0.40 × 250 = **100**` million, or `100 ÷ 100 = $1.00` a share',
          'Cash limit: 500 million, before any need for working capital'
        ],
        answer: 'The covenant binds. Calder cannot pay more than $1.00 a share this year however much cash it holds, so its present dividend is already at the ceiling.' } },
      { trap: 'Retained earnings are not a pile of cash. A company can have large retained earnings and an empty bank account, or a lot of cash and no legal right to pay it out. Check both.' },
      { key: 'Payout is lower when a company has good projects, volatile earnings, a need for flexibility, heavily taxed owners, high flotation costs, or legal and covenant limits, and higher when the opposite holds.' }
    ] },

    { id: 'tax-systems', h: 'The effective tax rate on earnings under three systems', los: [5], blocks: [
      { p: 'A dividend can be taxed twice: once as profit in the company and again as income of the shareholder. Countries deal with this in different ways. The question is always the same: out of each 1.00 of earnings before tax, how much ends up with a government if the profit is paid out? That share is the **effective tax rate** on distributed earnings.' },
      { h3: 'Double taxation' },
      { p: 'Under **double taxation** the company pays tax on all its profit, whether or not it is paid out. The shareholder then pays tax on the dividend. The United States is the standard example.' },
      { formula: 'Effective rate = T_C + (1 − T_C) × T_D', name: 'Effective tax rate under double taxation', vars: [['T_C', 'corporate tax rate'], ['T_D', 'shareholder’s tax rate on dividends']], where: 'The second tax applies only to what is left after the first, so the two rates are not simply added.' },
      { worked: { title: 'Worked example: double taxation of 100 of earnings', setup: 'Corporate tax is 25% and the shareholder pays 20% on dividends. All after-tax profit is paid out.',
        steps: [
          'Corporate tax: `100 × 0.25 = 25`, leaving `100 − 25 = 75` to pay out',
          'Shareholder tax: `75 × 0.20 = 15`, leaving `75 − 15 = **60**`',
          'Effective rate: `(25 + 15) ÷ 100 = **40%**`. Check with the formula: `0.25 + 0.75 × 0.20 = 0.40`'
        ],
        answer: 'The shareholder keeps 60 of every 100 earned. Adding the rates would give 45%, which is wrong.' } },
      { p: 'If only part of the profit is paid out, the second tax falls only on that part. With a 40% payout ratio the dividend is `0.40 × 75 = 30`, the shareholder pays `30 × 0.20 = 6`, and total tax now is `25 + 6 = 31` per 100 earned. The rest may be taxed later as a capital gain when shares are sold.' },
      { h3: 'The split-rate system' },
      { p: 'Under a **split-rate system** the company pays a lower corporate rate on profit it pays out than on profit it keeps. The shareholder still pays tax on the dividend, so earnings are still taxed twice, but the lower first layer softens the blow.' },
      { formula: 'Effective rate = T_CD + (1 − T_CD) × T_D', name: 'Effective tax rate under a split-rate system', vars: [['T_CD', 'corporate tax rate on distributed earnings'], ['T_D', 'shareholder’s tax rate on dividends']] },
      { worked: { title: 'Worked example: split-rate taxation of 100 of earnings', setup: 'Corporate tax is 30% on earnings kept and 18% on earnings paid out. The shareholder pays 25% on dividends.',
        steps: [
          'Earnings paid out: corporate tax `100 × 0.18 = 18`, leaving a dividend of `100 − 18 = 82`',
          'Shareholder tax: `82 × 0.25 = 20.50`, leaving `82 − 20.50 = **61.50**`',
          'Effective rate: `(18 + 20.50) ÷ 100 = **38.5%**`',
          'With a single 30% corporate rate it would have been `0.30 + 0.70 × 0.25 = 47.5%`'
        ],
        answer: 'The lower rate on distributed profit saves the shareholder 9 per 100 of earnings compared with full double taxation. Earnings that are kept still bear 30%.' } },
      { h3: 'Dividend imputation' },
      { p: 'Under **dividend imputation** the profit is taxed only once, at the shareholder’s own rate. The company pays corporate tax, and that tax is passed to the shareholder as a credit attached to the dividend. Australia and New Zealand are well-known examples; in Australia such dividends are called franked. The shareholder reports the dividend plus the credit, works out tax on the total, and then subtracts the credit.' },
      { formula: 'Tax due from shareholder = Earnings before tax × (T_S − T_C)', name: 'Imputation: what the shareholder still owes', vars: [['T_S', 'shareholder’s own marginal tax rate'], ['T_C', 'corporate tax rate already paid']], where: 'If `T_S` is above `T_C` the shareholder pays the difference. If it is below, the shareholder is owed a refund or a credit, where the rules allow it. The effective rate is `T_S`.' },
      { worked: { title: 'Worked example: imputation for two shareholders', setup: 'The company earns 100 a share before tax, pays 30% corporate tax and distributes everything. Shareholder A has a marginal rate of 20%, shareholder B of 45%. Excess credits are refunded.',
        steps: [
          'Corporate tax is 30, so each receives a cash dividend of `100 − 30 = 70` with a credit of 30, and reports `70 + 30 = 100` of income',
          'A: tax due `100 × 0.20 = 20`, less the credit of 30, gives a refund of `30 − 20 = 10`. A keeps `70 + 10 = **80**`',
          'B: tax due `100 × 0.45 = 45`, less the credit of 30, leaves `45 − 30 = 15` to pay. B keeps `70 − 15 = **55**`'
        ],
        answer: 'The effective rate is 20% for A and 45% for B, exactly their own rates. The corporate tax was only a payment on account.' } },
      { table: { caption: 'One shareholder with a 25% rate, 30% corporate rate, 100 of earnings fully paid out', head: ['', 'Double taxation', 'Split-rate (18% on payouts)', 'Imputation'], rows: [
        ['Earnings before tax', '100.00', '100.00', '100.00'],
        ['Corporate tax', '30.00', '18.00', '30.00'],
        ['Dividend', '70.00', '82.00', '70.00'],
        ['Shareholder tax (refund)', '17.50', '20.50', '(5.00)'],
        ['Kept by the shareholder', '52.50', '61.50', '75.00'],
        ['Effective tax rate', '47.5%', '38.5%', '25.0%']
      ] } },
      { fig: { type: 'bars', title: 'Kept by the same shareholder from 100 of earnings', items: [['Double taxation', 52.5], ['Split-rate', 61.5], ['Imputation', 75]], dp: 1, note: 'Corporate rate 30% (18% on payouts under the split-rate system), shareholder rate 25%.' } },
      { p: 'The system also shapes payout policy. Under imputation, a shareholder whose own rate is below the corporate rate wants earnings paid out, because the dividend brings a refund. One whose rate is above the corporate rate may prefer the company to keep the money and grow. Under double taxation most taxable owners lean towards repurchases or lower dividends.' },
      { trap: 'Under imputation, do not tax the cash dividend of 70. Tax the grossed-up amount of 100 and then take off the credit. Using `70 × 0.45 = 31.50` as B’s bill treats the system as double taxation.' },
      { key: 'Per 1.00 of earnings paid out: double taxation costs `T_C` plus tax on the remainder, a split-rate system does the same with a lower corporate rate, and imputation leaves just the shareholder’s own rate.' }
    ] },

    { id: 'stable-dividend', h: 'The stable dividend policy and the target payout formula', los: [6], blocks: [
      { p: 'Now that we know what pushes a board one way or the other, we can look at the policies they follow. The most common is a **stable dividend policy**: the regular dividend grows slowly and steadily, in line with the long-run growth of earnings, and does not follow the ups and downs of each year. Shareholders can plan around it, and the board avoids the bad signal of a cut.' },
      { eg: 'It is like living on a salary when your business income is lumpy. You raise your monthly spending only when you believe the higher income is here to stay.' },
      { p: 'Interviews by John Lintner in the 1950s found that many boards think in this way. They have a **target payout ratio** in mind, a long-term share of earnings they would like to pay. When earnings rise, they do not jump to the target at once. They close a part of the gap each year. This is the **target payout adjustment model**.' },
      { formula: 'D₁ = D₀ + (E₁ × Target payout − D₀) × Adjustment factor', name: 'Target payout adjustment model', vars: [['D₁', 'expected dividend per share next year'], ['D₀', 'last dividend per share'], ['E₁', 'expected earnings per share next year'], ['Adjustment factor', '1 divided by the number of years over which the board closes the gap']], where: 'The bracket is the gap between where the dividend should end up and where it is now.' },
      { worked: { title: 'Worked example: Calder’s dividend after a rise in earnings', setup: 'The last dividend was $1.00 on EPS of $2.50. EPS is expected to rise to $3.00. The target payout ratio is 40% and the board adjusts over five years.',
        steps: [
          'Adjustment factor: `1 ÷ 5 = 0.20`',
          'Dividend at the target: `3.00 × 0.40 = $1.20`',
          'Gap: `1.20 − 1.00 = $0.20`',
          'Increase this year: `0.20 × 0.20 = $0.04`',
          'Expected dividend: `1.00 + 0.04 = **$1.04**`'
        ],
        answer: 'EPS rose 20% but the dividend rises only 4%. The payout ratio falls to `1.04 ÷ 3.00 = 34.67%` for now and moves back towards 40% if earnings hold.' } },
      { p: 'If EPS stays at $3.00, the same formula runs again each year on the gap that remains. The dividend goes to `1.04 + (1.20 − 1.04) × 0.20 = $1.072`, then to `1.072 + (1.20 − 1.072) × 0.20 = $1.0976`. It creeps towards $1.20 in smaller and smaller steps.' },
      { worked: { title: 'Worked example: a company that starts well below its target', setup: 'Orrin Glass paid $0.60 last year. EPS is expected to be $3.00, up from $2.80. The target payout is 40% and the adjustment period is four years.',
        steps: [
          'Adjustment factor: `1 ÷ 4 = 0.25`',
          'Dividend at the target: `3.00 × 0.40 = $1.20`',
          'Gap: `1.20 − 0.60 = $0.60`',
          'Expected dividend: `0.60 + 0.60 × 0.25 = **$0.75**`'
        ],
        answer: 'The dividend rises 25% although EPS rises only about 7%, because most of the gap was there before earnings moved.' } },
      { trap: 'Older notes use "increase in earnings × target payout × adjustment factor". That gives the same answer only if last year’s dividend was already at the target. For Orrin it would give `0.60 + 0.20 × 0.40 × 0.25 = $0.62`, which ignores the existing gap. Use the version with the previous dividend inside the bracket.' },
      { p: 'What if earnings fall? With EPS of $2.00 the target dividend is `2.00 × 0.40 = $0.80` and the formula gives `1.00 + (0.80 − 1.00) × 0.20 = $0.96`. In practice a board with a stable policy will often hold the dividend at $1.00 unless it believes the fall is permanent. On the exam, apply the formula if the question gives you the inputs, and mention the reluctance to cut if it asks for a judgement.' },
      { tip: 'You can be asked to work backwards. If a dividend moved from $1.00 to $1.05 and the gap was $0.20, the adjustment factor is `0.05 ÷ 0.20 = 0.25`, so the board is adjusting over four years.' },
      { key: 'Under a stable policy the dividend moves only part of the way to its target each year: last dividend plus (expected EPS × target payout − last dividend) × 1 over the number of years.' }
    ] },

    { id: 'constant-residual', h: 'Constant payout and residual policies', los: [6, 4], blocks: [
      { h3: 'Constant payout ratio' },
      { p: 'Under a **constant dividend payout ratio policy** the company pays the same percentage of net income every year. The dividend follows earnings up and down. It is simple and never pays out more than a set share of profit, but the income is hard to predict, and every bad year brings a cut.' },
      { formula: 'D = Payout ratio × EPS', name: 'Constant payout ratio policy', vars: [['D', 'dividend per share for the year'], ['EPS', 'earnings per share for the same year']] },
      { worked: { title: 'Worked example: the same earnings under two policies', setup: 'Calder’s EPS over four years is $3.00, $1.50, $3.20 and $3.60. The last dividend was $1.00. Policy A pays a constant 40%. Policy B uses the target payout model (40% target, five years) but holds the dividend when the formula would cut it.',
        steps: [
          'Policy A: `0.40 × 3.00 = $1.20`, `0.40 × 1.50 = $0.60`, `0.40 × 3.20 = $1.28`, `0.40 × 3.60 = $1.44`',
          'Policy B, year 1: `1.00 + (1.20 − 1.00) × 0.20 = $1.04`',
          'Policy B, year 2: the target is $0.60, below $1.04, so the dividend is held at $1.04',
          'Policy B, year 3: `1.04 + (1.28 − 1.04) × 0.20 = $1.088`',
          'Policy B, year 4: `1.088 + (1.44 − 1.088) × 0.20 = $1.1584`'
        ],
        answer: 'Under policy A the dividend halves in year 2 and then more than doubles. Under policy B it drifts from $1.04 to about $1.16 without a cut.' } },
      { fig: { type: 'line', title: 'Dividend per share: constant payout follows earnings, a stable policy smooths them', x: 'Year', y: 'Dividend per share ($)', series: [
        { name: 'Constant 40% payout', pts: [[0, 1.00], [1, 1.20], [2, 0.60], [3, 1.28], [4, 1.44]] },
        { name: 'Stable policy', pts: [[0, 1.00], [1, 1.04], [2, 1.04], [3, 1.088], [4, 1.1584]] }
      ] } },
      { p: 'The stable policy has a cost too. In year 2 the payout ratio jumps to `1.04 ÷ 1.50 = 69.33%`, so the company must have cash or borrowing capacity to carry the dividend through the bad year. If the bad year turns out to be the new normal, the board has only delayed the cut.' },
      { h3: 'Residual dividend policy' },
      { p: 'Under a **residual dividend policy** the company first funds every project worth doing, using equity and debt in its target proportions, and then pays out whatever net income is left. Value-adding projects come first, and shareholders receive what the company cannot use.' },
      { formula: 'Dividends = max(Net income − Capital budget × Target equity share, 0)', name: 'Residual dividend', where: 'The target equity share is the proportion of equity in the company’s target capital structure. If the equity needed is more than net income, the dividend is zero.' },
      { worked: { title: 'Worked example: Calder’s residual dividend with three capital budgets', setup: 'Net income is $300 million, there are 100 million shares, and the target capital structure is 60% equity and 40% debt.',
        steps: [
          'Budget of 250: equity needed `250 × 0.60 = 150`; dividend `300 − 150 = **150**` million, or $1.50 a share',
          'Budget of 400: equity needed `400 × 0.60 = 240`; dividend `300 − 240 = **60**` million, or $0.60 a share',
          'Budget of 600: equity needed `600 × 0.60 = 360`, more than 300; dividend **zero**, and `360 − 300 = 60` million of equity must be raised elsewhere'
        ],
        answer: 'Same earnings, three very different dividends. Under this policy the dividend swings with both profits and investment plans.' } },
      { p: 'The residual idea is sound finance, but few companies follow it year by year because the dividend would be so erratic. Many use it as a long-run guide instead: forecast earnings and capital spending over five years or so, find the total that will be left over, and set a steady dividend that pays it out. Any extra goes into specials or repurchases.' },
      { table: { caption: 'Three dividend policies compared', head: ['', 'Stable', 'Constant payout', 'Residual'], rows: [
        ['Dividend depends on', 'Long-run earnings', 'This year’s earnings', 'Earnings less equity needed for projects'],
        ['Predictability', 'High', 'Low', 'Lowest'],
        ['Main strength', 'Steady signal', 'Simple; cannot outrun profits', 'No good project is starved of funds'],
        ['Main weakness', 'Strain in bad years', 'Frequent cuts', 'Income cannot be planned']
      ] } },
      { trap: 'In a residual question, only the equity share of the capital budget is taken from net income. Subtracting the whole budget (`300 − 250 = 50`) ignores the debt financing and understates the dividend.' },
      { key: 'Constant payout ties the dividend to this year’s EPS, a stable policy ties it to long-run EPS, and a residual policy pays only what is left after the equity part of the capital budget.' }
    ] },

    { id: 'repurchase-methods', h: 'How a company buys back its shares', los: [8], blocks: [
      { p: 'A **share repurchase** (or buyback) is a purchase by a company of its own shares. The shares bought are either cancelled or held as **treasury shares**, which carry no votes, receive no dividends and are not counted in earnings per share. There are four main methods.' },
      { h3: 'Buying in the open market' },
      { p: 'The company buys through brokers at the market price, over months or years, when it chooses. This is by far the most common method. It is flexible: the board announces a programme but has no duty to finish it. It can buy more when it thinks the shares are cheap, and spreading the purchases keeps the effect on the price small.' },
      { p: 'The drawback is speed, since daily volume limits how much can be bought. Some companies use an **accelerated share repurchase**, in which a bank delivers a large block at once and buys the shares back in the market later.' },
      { h3: 'Fixed price tender offer' },
      { p: 'The company offers to buy a stated number of shares at a stated price, normally above the market price, by a set date. If holders offer more shares than it wants, it usually accepts the same fraction from each. It is quick, and the premium can send a strong signal, but the company may pay more than it needed to.' },
      { h3: 'Dutch auction tender offer' },
      { p: 'The company gives a range of prices, not a single one. Each holder says how many shares they would sell and the lowest price they would take. The company works up from the lowest price until it has enough shares. That price, the lowest one that fills the order, is paid to everyone whose offer was at or below it. This lets holders reveal the price they need, so the company tends to pay less than in a fixed price offer.' },
      { worked: { title: 'Worked example: Calder’s Dutch auction', setup: 'Calder, trading at $40, wants 5 million shares and names a range of $42 to $46. Holders offer 1.0 million shares at $42.00, 1.5 million at $43.00, 1.2 million at $44.00, 1.3 million at $44.50 and 2.0 million at $45.00.',
        steps: [
          'Add up the offers from the lowest price: at $42.00, 1.0 million; at $43.00, `1.0 + 1.5 = 2.5` million',
          'At $44.00: `2.5 + 1.2 = 3.7` million. Not enough yet',
          'At $44.50: `3.7 + 1.3 = 5.0` million. The order is filled',
          'Price paid to every accepted holder: **$44.50**. Total cost: `5.0 × 44.50 = **222.5**` million',
          'A fixed price offer at $46.00 would have cost `5.0 × 46.00 = 230.0` million'
        ],
        answer: 'The auction saves $7.5 million. The holder who offered at $42.00 also gets $44.50, and the one who asked for $45.00 sells nothing.' } },
      { p: 'If the fixed price offer at $46.00 drew 8 million shares, Calder would take `5 ÷ 8 = 62.5%` of each holder’s offer. Someone who offered 2,000 shares would sell `2,000 × 0.625 = 1,250` and keep the other 750.' },
      { h3: 'Direct negotiation' },
      { p: 'The company agrees a price privately with one large holder. It may do this to keep a big block from flooding the market. It may also buy out an unwelcome investor at a premium to make them go away, a practice called **greenmail**. The premium then comes out of the pockets of the other shareholders, which is why many markets restrict or discourage it. If the block is bought at a discount, because the seller needs cash quickly, the other shareholders gain.' },
      { table: { caption: 'Four repurchase methods', head: ['Method', 'Price paid', 'Speed', 'Who can sell'], rows: [
        ['Open market', 'Market price', 'Slow, flexible', 'Anyone, without knowing the buyer'],
        ['Fixed price tender', 'One price, usually at a premium', 'Fast', 'All holders, scaled back if too many'],
        ['Dutch auction', 'Lowest price that fills the order', 'Fast', 'Holders who offer at or below it'],
        ['Direct negotiation', 'Agreed privately, premium or discount', 'Fast', 'One large holder']
      ] } },
      { trap: 'In a Dutch auction all accepted holders receive the same clearing price, not the price each one named.' },
      { key: 'Open market purchases are flexible and slow, tender offers are quick but usually cost a premium, a Dutch auction finds the lowest price that fills the order, and a direct deal serves a single large holder.' }
    ] },

    { id: 'eps-cash', h: 'Repurchases and EPS when surplus cash pays the bill', los: [9], blocks: [
      { p: 'A repurchase changes both parts of earnings per share. The number of shares falls, which pushes EPS up. But the money spent is no longer earning anything, or has to be borrowed, which pushes net income down. The answer depends on which effect is larger.' },
      { formula: 'EPS after = (Net income − After-tax cost of funds) ÷ (Shares before − Shares bought)', name: 'EPS after a repurchase', where: 'Shares bought equals the amount spent divided by the repurchase price. The after-tax cost of funds is the amount spent times either the after-tax return the cash was earning or the after-tax interest rate on new debt.' },
      { worked: { title: 'Worked example: Calder spends $200 million of cash that was earning nothing', setup: 'Net income is $250 million, there are 100 million shares, and the repurchase price is $40.',
        steps: [
          'Shares bought: `200 ÷ 40 = 5` million, leaving `100 − 5 = 95` million',
          'Net income is unchanged at 250, because the cash was idle',
          'EPS after: `250 ÷ 95 = **$2.6316**`',
          'Change: `2.6316 ÷ 2.50 − 1 = **5.26%**`'
        ],
        answer: 'EPS rises 5.26% with no change in the business. The same profit is divided by fewer shares.' } },
      { worked: { title: 'Worked example: the same repurchase when the cash was earning interest', setup: 'Now suppose the $200 million was earning 4% before tax and Calder’s tax rate is 25%.',
        steps: [
          'After-tax return on the cash: `4% × (1 − 0.25) = 3%`',
          'Net income lost: `200 × 0.03 = 6` million, leaving `250 − 6 = 244` million',
          'EPS after: `244 ÷ 95 = **$2.5684**`',
          'Change: `2.5684 ÷ 2.50 − 1 = **2.74%**`'
        ],
        answer: 'EPS still rises, but by about half as much. Always check whether the question says the cash earns a return.' } },
      { h3: 'Does the share price rise with EPS?' },
      { p: 'It is tempting to apply the old P/E of 16 to the new EPS and conclude that the share is worth `16 × 2.6316 = $42.11`. That is wrong. The company has handed over $200 million, so it is worth less in total.' },
      { worked: { title: 'Worked example: the fair price after the repurchase', setup: 'Use the idle cash case. The company was worth $4,000 million before.',
        steps: [
          'Value after: `4,000 − 200 = 3,800` million',
          'Price per share: `3,800 ÷ 95 = **$40.00**`',
          'New P/E: `40 ÷ 2.6316 = **15.2**`'
        ],
        answer: 'EPS is up, the P/E is down by just enough to offset it, and the price is where it began. A repurchase at a fair price does not create wealth.' } },
      { p: 'Why should the P/E fall? Before the repurchase the company was a mixture of a business and a pile of cash that earned nothing. The cash added to the price but not to earnings, so it inflated the P/E. Remove it and what remains is the business at its true, lower multiple.' },
      { trap: 'A rise in EPS after a repurchase is not proof that value was created. EPS measures how profit is divided. Managers whose bonus depends on EPS have a reason to like buybacks that shareholders should notice.' },
      { key: 'With surplus cash, new EPS is net income less the after-tax return the cash was earning, divided by the smaller share count; at a fair price the P/E adjusts and the share price does not move.' }
    ] },

    { id: 'eps-debt', h: 'Repurchases and EPS when debt pays the bill', los: [9], blocks: [
      { p: 'If the company borrows to repurchase, net income falls by the after-tax interest. The calculation is the same as before, with the after-tax cost of debt in place of the lost return on cash.' },
      { worked: { title: 'Worked example: Calder borrows $200 million at 6%', setup: 'The tax rate is 25%, the repurchase price is $40 and the other figures are as before.',
        steps: [
          'After-tax cost of debt: `6% × (1 − 0.25) = 4.5%`',
          'After-tax interest: `200 × 0.045 = 9` million, so net income is `250 − 9 = 241` million',
          'Shares after: `100 − 5 = 95` million',
          'EPS after: `241 ÷ 95 = **$2.5368**`',
          'Change: `2.5368 ÷ 2.50 − 1 = **1.47%**`'
        ],
        answer: 'EPS rises slightly. The gain is smaller than with cash because debt at 4.5% after tax costs more than the 3% that the cash was earning.' } },
      { h3: 'The break-even test' },
      { p: 'There is a quick way to know the direction without any of that arithmetic. Each $40 spent retires one share, which had a claim on $2.50 of earnings. So the money spent "earns" `2.50 ÷ 40 = 6.25%`. That is the **earnings yield**, the inverse of the P/E. If the funds cost less than this after tax, EPS rises. If they cost more, EPS falls.' },
      { formula: 'EPS rises if EPS ÷ P > r × (1 − t)', tex: '\\text{EPS rises if}\\quad \\frac{\\mathrm{EPS}}{P} > r\\,(1 - t)', name: 'Break-even test for a repurchase', vars: [['EPS', 'earnings per share before the repurchase'], ['P', 'price paid for each share, including any premium'], ['r', 'pre-tax interest rate on the debt, or the pre-tax return the cash was earning'], ['t', 'company’s tax rate']], where: 'If the two sides are equal, EPS does not change. If the earnings yield is lower, EPS falls.' },
      { worked: { title: 'Worked example: at the break-even and beyond it', setup: 'Calder’s earnings yield is 6.25%. Test debt that costs 6.25% after tax and debt that costs 7.5% after tax (10% before tax).',
        steps: [
          'At 6.25%: interest after tax `200 × 0.0625 = 12.5`, EPS `(250 − 12.5) ÷ 95 = **$2.50**`, unchanged',
          'At 7.5%: interest after tax `200 × 0.075 = 15`, EPS `(250 − 15) ÷ 95 = **$2.4737**`',
          'Change at 7.5%: `2.4737 ÷ 2.50 − 1 = **−1.05%**`'
        ],
        answer: 'EPS is flat when the after-tax cost equals the earnings yield and falls when the cost is higher.' } },
      { fig: { type: 'line', title: 'Calder’s EPS after a $200 million repurchase, by after-tax cost of the funds', x: 'After-tax cost of funds (%)', y: 'EPS after the repurchase ($)', xTicks: [0, 3, 4.5, 6.25, 7.5], series: [
        { name: 'After the repurchase', pts: [[0, 2.6316], [3, 2.5684], [4.5, 2.5368], [6.25, 2.5], [7.5, 2.4737]] },
        { name: 'EPS before', dash: true, pts: [[0, 2.5], [7.5, 2.5]] }
      ], note: 'The lines cross where the cost of funds equals the earnings yield of 6.25%.' } },
      { p: 'The price in the test is the price actually paid. If Calder paid $50 a share, the earnings yield on the money spent would be `2.50 ÷ 50 = 5%`. Debt at 4.5% after tax would still raise EPS, but only just, and debt at 6% after tax would now lower it. High P/E companies therefore find it hard to raise EPS with borrowed money.' },
      { table: { caption: 'One $200 million repurchase at $40, four ways to fund it', head: ['Source of funds', 'After-tax cost', 'Net income ($ million)', 'EPS', 'Change'], rows: [
        ['Idle cash', '0%', '250', '$2.6316', '+5.26%'],
        ['Cash earning 4% before tax', '3%', '244', '$2.5684', '+2.74%'],
        ['Debt at 6% before tax', '4.5%', '241', '$2.5368', '+1.47%'],
        ['Debt at 10% before tax', '7.5%', '235', '$2.4737', '−1.05%']
      ] } },
      { p: 'Borrowing also changes risk. Calder’s debt rises by $200 million while its equity falls by $200 million, so EPS will swing more when operating profit changes, and shareholders will ask for a higher return. A higher EPS bought with leverage is not free. The effect of leverage on the cost of capital was covered at Level I and returns later in this subject, in Cost of Capital: Advanced Topics.' },
      { trap: 'Two slips cost marks here. One is comparing the earnings yield with the pre-tax interest rate: debt at 8% before tax and 25% tax costs 6% after tax, below 6.25%, so EPS rises. The other is using the P/E or the dividend yield where the earnings yield belongs.' },
      { key: 'EPS rises when the earnings yield at the price paid is above the after-tax cost of the funds, falls when it is below, and stays the same when they are equal.' }
    ] },

    { id: 'book-value', h: 'Repurchases, book value per share and the balance sheet', los: [10], blocks: [
      { p: '**Book value per share (BVPS)** is shareholders’ equity divided by the number of shares. A repurchase lowers both. Equity falls by the cash spent, and the share count falls by the number bought. Which one falls by more, in proportion, depends on the price paid compared with the BVPS before.' },
      { formula: 'BVPS after = (Equity before − Amount spent) ÷ (Shares before − Shares bought)', name: 'Book value per share after a repurchase' },
      { worked: { title: 'Worked example: three repurchase prices', setup: 'Calder has equity of $1,500 million and 100 million shares, so BVPS is `1,500 ÷ 100 = $15.00`. It spends $200 million. Try prices of $40, $15 and $12.',
        steps: [
          'Equity after is `1,500 − 200 = 1,300` million in every case',
          'At $40: 5 million shares bought, `1,300 ÷ 95 = **$13.68**`. BVPS falls',
          'At $15: `200 ÷ 15 = 13.3333` million bought, `1,300 ÷ 86.6667 = **$15.00**`. BVPS is unchanged',
          'At $12: `200 ÷ 12 = 16.6667` million bought, `1,300 ÷ 83.3333 = **$15.60**`. BVPS rises'
        ],
        answer: 'Paying more than book value dilutes BVPS for those who stay. Paying less than book value raises it.' } },
      { eg: 'It works like a class average. If a pupil whose mark is above the average leaves, the average of the rest falls. Here the "mark" is the amount of equity each departing share takes away.' },
      { p: 'Most healthy companies trade above book value, so most repurchases lower BVPS. That is not a sign that value has been destroyed. Book value is an accounting figure, and what matters for wealth is whether the price paid was above or below the share’s true worth.' },
      { h3: 'Leverage and return on equity' },
      { p: 'The way the repurchase is funded does not affect BVPS, but it does affect leverage. Paid from cash, Calder’s debt to equity goes from 73.33% to `1,100 ÷ 1,300 = 84.62%`. Paid with new debt it goes to `(1,100 + 200) ÷ 1,300 = **100%**`. Cash funding hurts liquidity ratios; debt funding leaves cash in place but adds more to leverage.' },
      { p: 'Return on equity also rises, because equity is smaller. Based on opening equity it was `250 ÷ 1,500 = 16.67%`; with idle cash used and equity of 1,300 it is `250 ÷ 1,300 = 19.23%`. As with EPS, the business itself has not improved. An analyst comparing companies should check whether a high return on equity comes from good operations or from years of buybacks.' },
      { trap: 'For BVPS, compare the repurchase price with book value per share. For EPS, compare the earnings yield with the after-tax cost of funds. They are separate tests: in our example EPS rises while BVPS falls.' },
      { key: 'BVPS falls when shares are bought above book value per share, rises when they are bought below it, and does not depend on whether cash or debt pays for them.' }
    ] },

    { id: 'equivalence', h: 'Why a repurchase and a cash dividend are worth the same', los: [11], blocks: [
      { p: 'Give shareholders the same total amount by dividend or by repurchase, and in a simple world their wealth is the same. The assumptions are that both are taxed alike, the repurchase is made at a fair price, neither tells the market anything new, and there are no trading costs.' },
      { worked: { title: 'Worked example: Calder returns $200 million in two ways', setup: 'Calder has 100 million shares at $40. An investor holds 1,000 shares.',
        steps: [
          'Dividend: `200 ÷ 100 = $2.00` a share. Price afterwards: `(4,000 − 200) ÷ 100 = $38.00`. Wealth per share: `38 + 2 = **$40.00**`',
          'Repurchase: 5 million shares bought at $40. Price afterwards: `(4,000 − 200) ÷ 95 = **$40.00**`',
          'The investor after the dividend: `1,000 × 38 + 1,000 × 2 = $40,000`',
          'The investor after the repurchase, having sold nothing: `1,000 × 40 = $40,000`',
          'The investor after the repurchase, having sold 5% of the holding (50 shares): `950 × 40 + 50 × 40 = 38,000 + 2,000 = $40,000`'
        ],
        answer: 'Wealth is $40,000 every time. After selling 50 shares, the investor holds $38,000 in shares and $2,000 in cash, just as after the dividend.' } },
      { p: 'Look at ownership as well. After the repurchase an investor who sold in proportion holds 950 of 95 million shares, the same fraction as 1,000 of 100 million. One who did not sell owns a slightly larger share of a slightly smaller company, with the same value.' },
      { p: 'This is why the price stays at $40 after a repurchase but drops to $38 after a dividend. In the first case the cash went out along with the shares that had a claim on it. In the second the cash went out but all the shares remain.' },
      { h3: 'When the equivalence breaks: taxes' },
      { worked: { title: 'Worked example: the tax bill on $2,000', setup: 'The investor bought the 1,000 shares at $30. Dividends and gains are both taxed at 20%. Compare a $2,000 dividend with selling 50 shares into the repurchase at $40.',
        steps: [
          'Dividend: tax `2,000 × 0.20 = **$400**`',
          'Repurchase: gain `50 × (40 − 30) = $500`, tax `500 × 0.20 = **$100**`'
        ],
        answer: 'Even with equal tax rates, the repurchase costs less in tax this year, because only the gain is taxed, not the whole $2,000. The other shares’ gains are taxed later. An investor who does not sell pays nothing now.' } },
      { h3: 'When the equivalence breaks: the price is not fair' },
      { p: 'If the company buys at a price below what the shares are truly worth, the holders who sell lose and those who stay gain. If it buys above true worth, the reverse happens. The total is unchanged; wealth simply passes from one group to the other.' },
      { worked: { title: 'Worked example: buying cheap and buying dear', setup: 'Calder buys 5 million shares at $40 for $200 million. First suppose the shares are truly worth $50, then suppose they are truly worth $32.',
        steps: [
          'Truly worth $50: value after `5,000 − 200 = 4,800` million, per share `4,800 ÷ 95 = **$50.53**`. Those who stay gain about $0.53 a share',
          'Check: the sellers gave up `(50 − 40) × 5 = 50` million, and the others gained `(50.5263 − 50) × 95 = 50` million',
          'Truly worth $32: value after `3,200 − 200 = 3,000` million, per share `3,000 ÷ 95 = **$31.58**`. Those who stay lose about $0.42 a share'
        ],
        answer: 'A buyback is an investment in the company’s own shares. Like any investment, it is good at a low price and bad at a high one. A cash dividend treats everyone the same whatever the price.' } },
      { trap: 'Companies often buy most when they have the most cash, which tends to be when their shares are expensive. "Management is buying, so the shares must be cheap" is not a safe conclusion.' },
      { key: 'A dividend of $2 leaves a $38 share and $2 in cash; a repurchase of the same total leaves a $40 share. They differ only through taxes, information, costs and whether the price paid is fair.' }
    ] },

    { id: 'why-repurchase', h: 'Choosing between dividends and repurchases', los: [11], blocks: [
      { p: 'Since the two are equal in theory, the choice in practice turns on what theory leaves out. There are five common reasons to repurchase.' },
      { list: [
        '**Tax.** Where gains are taxed less than dividends, or later, taxable shareholders keep more from a repurchase, as the $400 against $100 example showed.',
        '**Signalling that the shares are cheap.** Managers who know the company well are willing to spend its cash on its shares. The message is stronger if they keep their own shares and buy more.',
        '**Flexibility.** A repurchase programme carries no promise. It can be slowed or stopped without the reaction a dividend cut would cause, so it suits earnings that may be temporary, and it works alongside a stable regular dividend.',
        '**Offsetting dilution.** Employee share awards and exercised options add new shares. Many companies buy back enough to keep the share count level.',
        '**Raising leverage.** A repurchase lowers equity, and with borrowed money it raises debt as well. A company with too little debt for its target structure can move there quickly.'
      ] },
      { worked: { title: 'Worked example: how much of a buyback only offsets dilution', setup: 'Calder spends $200 million on 5 million shares at $40. In the same year it issues 3 million new shares to employees.',
        steps: [
          'Net fall in the share count: `5 − 3 = 2` million, from 100 to 98 million',
          'Amount spent just to stand still: `3 × 40 = **120**` million',
          'Amount that truly shrank the share count: `2 × 40 = **80**` million'
        ],
        answer: 'Of the $200 million "returned to shareholders", 60% went to cancelling the cost of paying staff in shares. An analyst should look at the net change in the share count, not just the headline spending.' } },
      { h3: 'Reasons to prefer a dividend' },
      { list: [
        '**Income.** Some investors, including funds with rules that favour dividend payers, want regular cash without selling shares.',
        '**A stronger commitment.** Because a regular dividend is hard to cut, starting or raising one says more about lasting earnings than a repurchase that may never be completed.',
        '**Equal treatment.** Everyone receives the same amount per share, so a mispriced share does not move wealth from one holder to another.',
        '**Trading volume.** Repurchases reduce the number of shares that trade, which can hurt the liquidity of a small company’s stock.'
      ] },
      { table: { caption: 'Matching the situation to the payout', head: ['Situation', 'Better fit', 'Reason'], rows: [
        ['Earnings have risen for good', 'Higher regular dividend', 'Signals a lasting change'],
        ['One-off gain from selling a division', 'Special dividend or repurchase', 'No promise to repeat it'],
        ['Shares trade well below their worth', 'Repurchase', 'Continuing holders gain'],
        ['Shares trade well above their worth', 'Dividend', 'Avoids overpaying'],
        ['Owners pay more tax on dividends than on gains', 'Repurchase', 'Lower and later tax'],
        ['Less debt than the target', 'Repurchase funded by debt', 'Moves the capital structure']
      ] } },
      { p: 'A repurchase announcement can also carry the less cheerful message we met with dividends: the company has run out of better uses for its money. And managers whose pay depends on EPS or on option values may favour repurchases for their own sake. Judge the payout by three questions: is there a better project, is the price sensible, and can the balance sheet afford it?' },
      { trap: 'Do not say that a repurchase "always" beats a dividend because EPS rises. The deciding points are taxes, price against true worth, flexibility and signals, not EPS.' },
      { key: 'Repurchases win on tax, flexibility and undervalued shares; dividends win on commitment, regular income and equal treatment of all holders.' }
    ] },

    { id: 'global-trends', h: 'Broad trends in payout policy', los: [7], blocks: [
      { p: 'Payout habits differ across countries and have shifted over the last few decades. The exam asks for the direction of these trends, not for statistics.' },
      { list: [
        '**A smaller share of companies pay cash dividends.** In many developed markets, including the United States and much of Europe, the proportion of listed companies paying a regular dividend is lower than it was a few decades ago. One reason is that newer listed companies are often young, fast-growing or not yet profitable.',
        '**Total dividends have still grown.** Payments are concentrated among large, mature and profitable companies, which have raised them over time. So fewer payers does not mean less money paid.',
        '**More companies repurchase shares.** Buybacks became common in the United States from the 1980s, and in recent decades have often exceeded cash dividends there. They have since spread to the United Kingdom, continental Europe and parts of Asia, where they were once rare or restricted.',
        '**Dividends are smooth, repurchases are not.** Dividends change slowly. Repurchases jump in good years and are cut sharply when cash is scarce, as in financial crises.'
      ] },
      { p: 'Several forces shape the differences between countries: how dividends and gains are taxed, how well the law protects small shareholders, who owns the companies, and what the law says about repurchases. Rules change as well. For example, since 2023 the United States has charged a 1% excise tax on the net value of shares repurchased by many listed companies, which slightly narrows the tax advantage of a buyback.' },
      { p: 'For the analyst, the lesson is to count both forms of payout. A company with a 1% dividend yield that also buys back 3% of its shares each year returns about 4% to its owners. Judged on dividends alone, it would look stingy.' },
      { formula: 'Total payout ratio = (Dividends + Repurchases) ÷ Net income', name: 'Total payout ratio', where: 'Some analysts use repurchases net of new shares issued.' },
      { eg: 'With net income of $250 million, a $100 million dividend and a $50 million repurchase, Calder’s dividend payout ratio is `100 ÷ 250 = 40%`, but its total payout ratio is `150 ÷ 250 = 60%`.' },
      { trap: 'Statements such as "fewer companies pay dividends, so total dividends have fallen" are false. The number of payers and the amount paid have moved in different directions.' },
      { key: 'Over recent decades a smaller proportion of companies in developed markets have paid dividends, more have repurchased shares, and repurchases have proved far more variable than dividends.' }
    ] },

    { id: 'coverage-ratios', h: 'Dividend safety: coverage by earnings and by free cash flow', los: [12], blocks: [
      { p: '**Dividend safety** is the question of whether a company can keep paying its present dividend. The starting point is a pair of ratios that compare the dividend with net income.' },
      { formula: 'Dividend payout ratio = Dividends ÷ Net income; Dividend coverage ratio = Net income ÷ Dividends', name: 'Safety measured by net income', where: 'Each is the inverse of the other. A higher payout ratio, or a lower coverage ratio, means more risk to the dividend.' },
      { p: 'Calder’s $100 million dividend on $250 million of net income gives a payout ratio of 40% and coverage of `250 ÷ 100 = 2.5` times. There is no single right level. Judge the ratio against the company’s own past, its industry and the steadiness of its earnings. A coverage of 1.4 may be fine for a water utility and dangerous for a steel maker.' },
      { h3: 'Why net income is not enough' },
      { p: 'Dividends are paid with cash, and net income is not cash. It includes sales not yet collected and leaves out capital spending. A better test uses **free cash flow to equity (FCFE)**: the cash left for shareholders after running costs, investment and payments to and from lenders. A later chapter, Free Cash Flow Valuation, builds it in full. Here we need only the short version.' },
      { formula: 'FCFE = CFO − FCInv + Net borrowing', name: 'Free cash flow to equity', vars: [['CFO', 'cash flow from operations'], ['FCInv', 'investment in fixed capital, net of sale proceeds'], ['Net borrowing', 'new debt raised less debt repaid']] },
      { formula: 'FCFE coverage ratio = FCFE ÷ (Dividends + Share repurchases)', name: 'FCFE coverage ratio', where: 'Repurchases are included because they use the same cash. At 1.0 the company is returning all of its free cash flow. Below 1.0 it is drawing down cash or raising new money to pay shareholders.' },
      { worked: { title: 'Worked example: Calder over three years', setup: 'All figures are in $ million. Year 1: net income 250, CFO 380, fixed capital investment 200, net borrowing 20, dividends 100, repurchases 50. The other years are in the table below.',
        steps: [
          'Year 1 FCFE: `380 − 200 + 20 = 200`',
          'Year 1 dividend coverage: `250 ÷ 100 = 2.50` times. FCFE coverage: `200 ÷ (100 + 50) = **1.33**` times',
          'Year 2 FCFE: `340 − 240 + 30 = 130`. Dividend coverage: `260 ÷ 110 = 2.36`. FCFE coverage: `130 ÷ (110 + 120) = **0.57**`',
          'Year 3 FCFE: `300 − 260 + 60 = 100`. Dividend coverage: `270 ÷ 120 = 2.25`. FCFE coverage: `100 ÷ (120 + 200) = **0.31**`'
        ],
        answer: 'Coverage by net income barely moves and looks comfortable. Coverage by free cash flow collapses. By year 3 Calder pays out more than three times what it generates for shareholders.' } },
      { table: { caption: 'Calder Tools: two views of dividend safety ($ million)', head: ['', 'Year 1', 'Year 2', 'Year 3'], rows: [
        ['Net income', '250', '260', '270'],
        ['Cash flow from operations', '380', '340', '300'],
        ['Fixed capital investment', '200', '240', '260'],
        ['Net borrowing', '20', '30', '60'],
        ['FCFE', '200', '130', '100'],
        ['Dividends', '100', '110', '120'],
        ['Repurchases', '50', '120', '200'],
        ['Dividend coverage (net income)', '2.50', '2.36', '2.25'],
        ['FCFE coverage (dividends and repurchases)', '1.33', '0.57', '0.31'],
        ['FCFE ÷ dividends only', '2.00', '1.18', '0.83']
      ] } },
      { fig: { type: 'line', title: 'Earnings say the payout is safe; free cash flow says it is not', x: 'Year', y: 'Coverage (times)', series: [
        { name: 'Net income ÷ dividends', pts: [[1, 2.5], [2, 2.36], [3, 2.25]] },
        { name: 'FCFE ÷ total payout', pts: [[1, 1.33], [2, 0.57], [3, 0.31]] }
      ] } },
      { p: 'The last row of the table separates two problems. In year 2 the dividend alone is covered 1.18 times, so stopping the repurchases would restore balance. In year 3 even the dividend is not covered (0.83 times). Pausing the repurchases would no longer be enough, and either cash flow must recover or the dividend is at risk.' },
      { p: 'One poor year does not condemn a dividend. A company that spends heavily on a new plant for a year or two can have low FCFE and a safe dividend. Ask whether the low coverage is temporary, how much cash the company holds, and how easily it can borrow.' },
      { trap: 'Net borrowing is part of FCFE, so a company can make its FCFE coverage look better by taking on debt. Without its 60 of borrowing, Calder’s year 3 figure is `300 − 260 = 40`, which covers a third of the dividend.' },
      { key: 'Check net income ÷ dividends, then FCFE ÷ (dividends + repurchases); when the first is comfortable and the second is below 1 year after year, trust the cash flow.' }
    ] },

    { id: 'unsustainable', h: 'Spotting a dividend that cannot last', los: [13], blocks: [
      { p: 'Ratios tell you how the dividend stands today. To judge whether it can last, combine them with what you know of the business, the debt and the share price. The companies most likely to cut share a recognisable set of features.' },
      { list: [
        '**Low or falling coverage.** Payout above 100% of net income, or FCFE coverage below 1 for several years.',
        '**Dividends paid with borrowed money.** Net debt rises each year by about as much as the dividend, or the company is selling assets to pay it.',
        '**High and rising leverage.** Weak interest cover, large debts due soon, or covenants close to being broken.',
        '**Volatile or shrinking earnings.** A cyclical company near its peak, or a business in long-term decline.',
        '**Investment being squeezed.** Capital spending below depreciation for years can keep the dividend alive while the business wears out.',
        '**Poor earnings quality.** Net income that is far above operating cash flow, or that relies on one-off gains.',
        '**A very high dividend yield.** The yield is the dividend divided by the price. When it is far above that of similar companies, the usual reason is a fallen price: the market already expects a cut.'
      ] },
      { eg: 'A shop window that says "80% off, everything must go" is offering a bargain only if the shop will be there tomorrow. An unusually high yield deserves the same second look.' },
      { worked: { title: 'Worked example: Marlbeck Telecom', setup: 'Marlbeck’s shares trade at $10 and it pays $0.90 a share, while similar companies yield about 4%. It has 500 million shares. In $ million: net income 400, CFO 900, fixed capital investment 650, net borrowing 100, no repurchases. Net debt has grown for four years.',
        steps: [
          'Dividend yield: `0.90 ÷ 10 = 9%`, more than twice that of its peers',
          'Total dividends: `0.90 × 500 = 450`',
          'Payout ratio: `450 ÷ 400 = **112.5%**`. Coverage by net income: `400 ÷ 450 = **0.89**` times',
          'FCFE: `900 − 650 + 100 = 350`. FCFE coverage: `350 ÷ 450 = **0.78**` times',
          'Leave out the borrowing: `900 − 650 = 250`, which covers `250 ÷ 450 = **0.56**` of the dividend'
        ],
        answer: 'Neither profit nor cash flow covers the dividend, and debt fills the gap. The high yield is the market’s forecast of a cut.' } },
      { p: 'An analyst can go a step further and ask what dividend would be safe. Suppose Marlbeck should live within its cash flow before borrowing, with coverage of at least 1.25 times. The most it could pay is `250 ÷ 1.25 = $200` million, or `200 ÷ 500 = $0.40` a share. That is `0.40 ÷ 0.90 − 1 = −55.6%` below the present rate, and at a $10 price it is a yield of 4%, in line with peers. A valuation that keeps growing the $0.90 dividend for ever would be badly wrong.' },
      { h3: 'A checklist for a case question' },
      { fig: { type: 'flow', title: 'Judging whether a cash dividend is sustainable', steps: [
        ['Earnings', 'Is net income ÷ dividends comfortable for this industry, and is the profit repeatable?'],
        ['Cash', 'Is FCFE ÷ (dividends + repurchases) at least 1 over several years?'],
        ['Funding', 'Would it still be covered without new borrowing or asset sales?'],
        ['Balance sheet', 'Is there cash, debt capacity and room under the covenants?'],
        ['Market view', 'Is the yield far above peers, which suggests a cut is expected?']
      ] } },
      { p: 'A cut is not always the wrong decision. If a company in Marlbeck’s position lowers its dividend, uses the cash to repay debt and invests in projects that earn more than their cost, it may be worth more in the end. The price may even rise on the news when investors had been fearing something worse.' },
      { trap: 'Do not call a dividend safe because it has been paid for decades. A long record shows that the board wants to pay. Only cash flow and the balance sheet show that it can.' },
      { key: 'Suspect a dividend when coverage is below 1, debt is rising to pay for it, earnings are shrinking or unreliable, and the yield is far above that of similar companies.' }
    ] }
  ],
  recap: [
    'Cash dividends lower cash, assets and equity, so liquidity ratios fall and leverage ratios rise; the share price drops by about the dividend and wealth is unchanged before taxes.',
    'Stock dividends, splits and reverse splits change per-share figures only; P/E, yield, payout, leverage and wealth stay the same.',
    'MM: in a perfect market payout policy is irrelevant, because investors can make or undo a dividend themselves.',
    'The bird in the hand view says dividends lower the required return and raise value; the tax argument says they lower value when taxed more heavily than gains.',
    'Dividend starts and increases usually signal confidence and cuts usually signal trouble, but the reaction depends on what was expected.',
    'Payouts limit managers’ waste of spare cash but can take value from bondholders, who rely on covenants for protection.',
    'Good projects, volatile earnings, a wish for flexibility, high dividend taxes, flotation costs and legal limits all point to a lower payout.',
    'Effective tax: double taxation adds shareholder tax on what is left after corporate tax, a split-rate system lowers the corporate rate on payouts, and imputation leaves only the shareholder’s own rate.',
    'A stable policy closes a fraction of the gap to the target payout each year; a constant payout policy lets the dividend follow EPS; a residual policy pays what is left after funding projects.',
    'Shares can be bought back in the open market, by fixed price tender, by Dutch auction or by direct negotiation.',
    'A repurchase raises EPS when the earnings yield is above the after-tax cost of the funds, whether those funds are cash or debt.',
    'A repurchase lowers book value per share when the price paid is above book value per share, and raises it when the price is below.',
    'At a fair price and with equal taxes a repurchase and a dividend of the same size leave shareholders equally wealthy.',
    'Test dividend safety with net income and then with FCFE against dividends plus repurchases, and treat a very high yield as a warning.'
  ],
  formulas: [
    ['Per-share figures after a stock dividend or split', 'New price = Old price ÷ k; New EPS = Old EPS ÷ k; New shares = Old shares × k'],
    ['Price drop on the ex-dividend date', 'ΔP = D × (1 − T_D) ÷ (1 − T_G)'],
    ['Constant growth value used to compare theories', 'P₀ = D₁ ÷ (r − g); g = (1 − Payout) × ROE'],
    ['Effective tax rate, double taxation', 'Effective rate = T_C + (1 − T_C) × T_D'],
    ['Effective tax rate, split-rate system', 'Effective rate = T_CD + (1 − T_CD) × T_D'],
    ['Shareholder tax due under imputation', 'Tax due from shareholder = Earnings before tax × (T_S − T_C)'],
    ['Target payout adjustment model', 'D₁ = D₀ + (E₁ × Target payout − D₀) × Adjustment factor'],
    ['Constant payout ratio policy', 'D = Payout ratio × EPS'],
    ['Residual dividend', 'Dividends = max(Net income − Capital budget × Target equity share, 0)'],
    ['EPS after a repurchase', 'EPS after = (Net income − After-tax cost of funds) ÷ (Shares before − Shares bought)'],
    ['Break-even cost of funds for a repurchase', 'r × (1 − t) = EPS ÷ P'],
    ['Book value per share after a repurchase', 'BVPS after = (Equity before − Amount spent) ÷ (Shares before − Shares bought)'],
    ['Total payout ratio', 'Total payout ratio = (Dividends + Repurchases) ÷ Net income'],
    ['Dividend payout and coverage', 'Dividend payout ratio = Dividends ÷ Net income; Dividend coverage ratio = Net income ÷ Dividends'],
    ['Free cash flow to equity', 'FCFE = CFO − FCInv + Net borrowing'],
    ['FCFE coverage ratio', 'FCFE coverage ratio = FCFE ÷ (Dividends + Share repurchases)']
  ],
  glossary: [
    ['Payout policy', 'The principles a board follows in deciding how much cash to return to shareholders and in what form.'],
    ['Extra (special) dividend', 'A cash dividend outside the regular schedule, or added to it, that investors should not expect to be repeated.'],
    ['Liquidating dividend', 'A payment that returns owners’ capital, such as one that exceeds retained earnings or follows the sale of a business.'],
    ['Stock dividend', 'Extra shares given to holders in proportion to their holdings, with no cash paid.'],
    ['Reverse stock split', 'A combination of several shares into one, which raises the price per share.'],
    ['Homemade dividend', 'Cash an investor creates by selling some shares in place of a dividend from the company.'],
    ['Bird in the hand argument', 'The view that investors find dividends less risky than future gains and so value high-payout companies more.'],
    ['Clientele effect', 'The tendency of investors to choose companies whose payout policy suits their tax position and need for income.'],
    ['Agency cost', 'Value lost because a decision-maker’s interests differ from those of the people who bear the result.'],
    ['Flotation cost', 'The fees and discounts a company bears when it issues new securities.'],
    ['Impairment of capital rule', 'A legal limit that stops a company paying dividends out of its capital, often by capping them at retained earnings.'],
    ['Double taxation system', 'A system that taxes profit in the company and taxes it again as a dividend in the shareholder’s hands.'],
    ['Split-rate system', 'A system with a lower corporate tax rate on earnings paid out than on earnings kept.'],
    ['Dividend imputation', 'A system that gives shareholders a credit for corporate tax, so that profit is taxed once at their own rate.'],
    ['Target payout ratio', 'The share of long-term earnings that a company aims to pay as dividends.'],
    ['Residual dividend policy', 'A policy of paying out only the net income left after the equity part of the capital budget has been funded.'],
    ['Fixed price tender offer', 'An offer by a company to buy a stated number of its shares at one stated price by a set date.'],
    ['Dutch auction tender offer', 'A repurchase in which holders name their prices within a range and the lowest price that fills the order is paid to all accepted sellers.'],
    ['Greenmail', 'The purchase of an unwelcome investor’s shares at a premium to make that investor go away.'],
    ['Treasury shares', 'Shares a company has bought back and still holds; they have no votes, no dividends and no place in EPS.'],
    ['Earnings yield', 'Earnings per share divided by the share price, the inverse of the P/E.'],
    ['FCFE coverage ratio', 'Free cash flow to equity divided by dividends plus share repurchases.']
  ],
  checks: [
    ['250/100', '2.50'], ['40/2.5', '16'],
    ['(800-100)/400', '1.75'], ['(500-100)/400', '1.00'], ['1100/1500*100', '73.33%'], ['1100/1400*100', '78.57%'],
    ['1100/3000*100', '36.67%'], ['1100/2900*100', '37.93%'], ['(4000-100)/100', '39'], ['(800-300)/400', '1.25'], ['1100/1200*100', '91.67%'],
    ['900+300-1100', '100'], ['1200/100', '12.00'],
    ['40/1.1', '36.3636'], ['250/110', '2.2727'], ['1500/110', '13.6364'], ['1100*40/1.1', '40,000'],
    ['2.5/2', '1.25'], ['2.5*5', '12.50'], ['40*5', '200.00'], ['1/40*100', '2.5%'],
    ['200/38', '5.2632'], ['(4000-200+200)/(100+200/38)', '38'], ['2000/40', '50'], ['950*40', '38,000'], ['2000/38', '52.63'],
    ['0.4*3/(0.10-0.06)', '30.00'], ['0.7*3/(0.10-0.03)', '30.00'], ['0.7*3/(0.095-0.3*0.10)', '32.31'],
    ['110*0.85/(1.08-0.15)', '100.54'], ['(105*0.85+3.5)/(1.08-0.15)', '99.73'], ['5*0.15/0.93', '0.81'], ['110*0.85', '93.50'], ['105*0.85', '89.25'], ['105*0.85+5*0.7', '92.75'],
    ['(110/(93.5/0.93)-1)*100', '9.41%'], ['(110/(92.75/0.93)-1)*100', '10.30%'], ['0.7/0.85', '0.82'],
    ['300/100', '3.0'], ['80/100', '0.8'],
    ['0.5*Math.min(600,1200)+0.5*Math.min(600,500)', '550'], ['0.5*Math.max(1200-600,0)+0.5*Math.max(500-600,0)', '300'],
    ['0.5*Math.min(600,900)+0.5*Math.min(600,200)', '400'], ['0.5*Math.max(900-600,0)+0.5*Math.max(200-600,0)+300', '450'],
    ['100/0.95', '105.263'], ['100/0.95-100', '5.263'], ['0.4*250/100', '1.00'],
    ['(1-0.75*0.8)*100', '40%'], ['25+0.4*75*0.2', '31'], ['(1-0.82*0.75)*100', '38.5%'], ['(1-0.70*0.75)*100', '47.5%'], ['82*0.25', '20.50'], ['82*0.75', '61.50'],
    ['100*(1-0.20)', '80'], ['100*(1-0.45)', '55'], ['70*0.25', '17.50'], ['70*0.75', '52.50'], ['70*0.45', '31.50'],
    ['1+(3*0.4-1)*0.2', '1.04'], ['1.04/3*100', '34.67%'], ['1.2-0.2*0.8**2', '1.072'], ['1.2-0.2*0.8**3', '1.0976'], ['0.6+(1.2-0.6)/4', '0.75'], ['0.6+0.2*0.4*0.25', '0.62'], ['1+(2*0.4-1)*0.2', '0.96'],
    ['0.4*3.2', '1.28'], ['0.4*3.6', '1.44'], ['0.4*1.5', '0.60'], ['1.04+(1.28-1.04)*0.2', '1.088'], ['1.088+(1.44-1.088)*0.2', '1.1584'], ['1.04/1.5*100', '69.33%'],
    ['300-250*0.6', '150'], ['300-400*0.6', '60'], ['600*0.6-300', '60'],
    ['1+1.5+1.2+1.3', '5.0'], ['5*44.5', '222.5'], ['5*46', '230.0'], ['5*46-5*44.5', '7.5'], ['2000*5/8', '1,250'], ['5/8*100', '62.5%'],
    ['250/(100-200/40)', '2.6316'], ['(100/95-1)*100', '5.26%'], ['(250-200*0.04*0.75)/95', '2.5684'], ['((250-6)/95/2.5-1)*100', '2.74%'], ['16*250/95', '42.11'], ['3800/95', '40.00'], ['3800/250', '15.2'],
    ['(250-200*0.06*0.75)/95', '2.5368'], ['(241/95/2.5-1)*100', '1.47%'], ['2.5/40*100', '6.25%'], ['(250-200*0.0625)/95', '2.50'], ['(250-200*0.10*0.75)/95', '2.4737'], ['(235/95/2.5-1)*100', '−1.05%'], ['2.5/50*100', '5%'], ['8*0.75', '6%'],
    ['1300/95', '13.68'], ['200/15', '13.3333'], ['1300/(100-200/15)', '15.00'], ['200/12', '16.6667'], ['1300/(100-200/12)', '15.60'], ['1100/1300*100', '84.62%'], ['1300/1300*100', '100%'], ['250/1500*100', '16.67%'], ['250/1300*100', '19.23%'],
    ['2000*0.2', '400'], ['50*(40-30)*0.2', '100'], ['4800/95', '50.53'], ['4800/95', '50.5263'], ['(4800/95-50)*95', '50'], ['3000/95', '31.58'], ['32-3000/95', '0.42'],
    ['3*40', '120'], ['2*40', '80'], ['120/200*100', '60%'], ['(100+50)/250*100', '60%'],
    ['200/150', '1.33'], ['260/110', '2.36'], ['(340-240+30)/230', '0.57'], ['270/120', '2.25'], ['(300-260+60)/320', '0.31'], ['130/110', '1.18'], ['100/120', '0.83'],
    ['0.9/10*100', '9%'], ['450/400*100', '112.5%'], ['400/450', '0.89'], ['350/450', '0.78'], ['250/450', '0.56'], ['250/1.25/500', '0.40'], ['(0.4/0.9-1)*100', '−55.6%']
  ]
});
