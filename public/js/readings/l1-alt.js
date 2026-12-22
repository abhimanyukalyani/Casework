/* Level I Alternative Investments: reading pages (readings not already taught by a hands-on topic). Written for this site. */
(function () {
  'use strict';
  const Rd = window.Reading;

  Rd({
    id: 'r1-alt-01',
    walk: { intro: 'A pension fund wants ₹500 crore in infrastructure. Three routes:',
      steps: ['Fund investing: commit to a manager’s fund as a limited partner. Easiest, but pays full fees and has least control.', 'Co-investing: invest alongside the fund in a chosen deal, usually with lower fees, but needs the skill to judge deals quickly.', 'Direct investing: buy a toll road itself. Most control, lowest fees, but needs its own expert team.', 'The more control it wants, the more in-house skill it needs.'] },
    struggle: 'Alternatives are defined by what they are not; the useful way in is their shared features and the three ways to hold them.',
    flow: 'Alternatives include private equity and debt, real estate, infrastructure, natural resources, hedge funds and digital assets. They share features (illiquidity, specialist managers, higher fees, hard-to-measure returns). Investors reach them through funds, co-investment or direct deals, usually via limited partnerships.',
    ideas: [
      { h: 'What makes an investment “alternative”',
        p: 'Usually: less liquid, less transparent, less regulated, harder to value, with specialist managers and higher fees. They can add diversification and different return sources, but returns are often smoothed and hard to compare.',
        eg: 'A share of a listed company can be sold in seconds at a known price; a stake in a private hospital can take months to sell, at a price nobody knows in advance.',
        trap: 'Low reported volatility in alternatives often reflects infrequent valuation, not low risk.' },
      { h: 'Three ways to invest: fund, co-investment, direct',
        p: 'Fund investing: commit capital to a fund run by a general partner. Co-investing: invest alongside the fund in particular deals. Direct investing: buy assets yourself. Control and fee savings rise from fund to direct; so do the skills and resources needed.',
        eg: 'Like eating out (fund), cooking with a chef’s help (co-investing), or running your own kitchen (direct).',
        trap: 'Direct investing saves fees but needs expensive in-house expertise and concentrates risk.' },
      { h: 'Limited partnership structure',
        p: 'Most alternative funds are limited partnerships: the general partner (GP) manages the fund and has unlimited liability; limited partners (LPs) provide most of the money and have limited liability. A limited partnership agreement sets out terms; side letters can give some LPs special terms.',
        eg: 'A wealthy family (LP) commits money to a property fund run by a manager (GP).',
        trap: 'LPs commit capital that the GP calls over time, so investors must keep cash ready.' },
      { h: 'Fees and terms',
        p: 'Funds usually charge a management fee (often on committed capital) plus a share of profits (carried interest or incentive fee), often above a hurdle rate. Terms such as lock-ups, notice periods and clawbacks shape what LPs actually receive.',
        eg: 'A “2 and 20” fund charges 2% a year on assets plus 20% of profits.',
        trap: 'Fees on committed capital are charged even before the money is invested.' }
    ],
    case: {
      title: 'An endowment adds alternatives',
      intro: '<p>A university endowment holds listed shares and bonds. It plans to put 20% into private equity and real estate. Its investment team has three people. Its board likes that alternatives showed low volatility over the last decade.</p>',
      qa: [
        { q: 'With a small team, which route fits best at first?', a: '<p><strong>Fund investing</strong> as a limited partner; co-investing or direct deals need more in-house skill.</p>' },
        { q: 'What is misleading about the low reported volatility?', a: '<p>Private assets are valued <strong>infrequently</strong> and by appraisal, which smooths reported returns and understates true risk.</p>' },
        { q: 'What cash planning does the endowment need?', a: '<p>Funds call committed capital over several years, so it must hold enough <strong>liquid assets</strong> to meet capital calls and its spending needs.</p>' },
        { q: 'Name two features it should expect.', a: '<p><strong>Illiquidity</strong> (long lock-ups) and <strong>higher fees</strong> (management fees plus carried interest).</p>' }
      ]
    },
    questions: [
      { stem: 'Compared with fund investing, direct investing in alternatives most likely offers:',
        options: [
          { text: 'more control and lower fees, but needs more expertise', correct: true },
          { text: 'less control and higher fees', tag: 'sign', why: 'Direct investing gives the most control and avoids manager fees.' },
          { text: 'more diversification with little expertise', tag: 'formula', why: 'Direct deals concentrate risk and need expertise.' }
        ],
        explain: 'The investor runs the deal itself, saving fees but needing skilled staff.' },
      { stem: 'In a limited partnership, the party with unlimited liability is the:',
        options: [
          { text: 'general partner', correct: true },
          { text: 'limited partners', tag: 'sign', why: 'Limited partners risk only what they commit.' },
          { text: 'custodian', tag: 'misread', why: 'A custodian holds assets; it isn’t a partner.' }
        ],
        explain: 'The GP manages the fund and bears unlimited liability.' },
      { stem: 'Reported returns on private real estate show very low volatility. The most likely reason is:',
        options: [
          { text: 'infrequent appraisal-based valuations', correct: true },
          { text: 'real estate has no risk', tag: 'misread', why: 'Property values do change; appraisals just record them slowly.' },
          { text: 'daily market pricing', tag: 'sign', why: 'Private property isn’t priced daily.' }
        ],
        explain: 'Appraisals smooth returns, understating volatility.' },
      { stem: 'Which is a typical feature of alternative investments?',
        options: [
          { text: 'Low liquidity and high fees', correct: true },
          { text: 'High transparency and low fees', tag: 'sign', why: 'Alternatives are usually less transparent and more expensive.' },
          { text: 'Daily prices on public exchanges', tag: 'misread', why: 'Most alternatives aren’t traded on exchanges.' }
        ],
        explain: 'Illiquidity, opacity and higher fees are common features.' }
    ],
    cards: [
      ['Common features of alternatives', 'Illiquid, less transparent, harder to value, specialist managers, higher fees.'],
      ['Fund vs co-investing vs direct', 'Rising control and fee savings; rising expertise and concentration.'],
      ['General vs limited partner', 'GP manages, unlimited liability; LPs invest, limited liability.'],
      ['Capital calls', 'LPs commit capital that the GP draws down over time as deals are made.'],
      ['Why reported volatility can mislead', 'Infrequent appraisal-based valuations smooth returns.']
    ]
  });

  Rd({
    id: 'r1-alt-03',
    walk: { intro: 'Following one buyout from start to finish.',
      steps: ['A private equity fund buys a family-owned dairy for ₹800 crore, paying ₹300 crore in equity and borrowing ₹500 crore.', 'Over five years it improves margins, adds new products and pays down ₹200 crore of debt.', 'It sells the dairy to a larger food company for ₹1,200 crore.', 'Equity received: 1,200 − 300 remaining debt = ₹900 crore, three times the ₹300 crore put in.'] },
    struggle: 'Many kinds of private capital, each at a different stage of a company’s life and with a different return source.',
    flow: 'Private equity funds companies from start-up (venture capital) to maturity (buyouts). Private debt lends to companies that banks won’t, or won’t on the right terms. Each earns returns in its own way and exits differently.',
    ideas: [
      { h: 'Private equity across the life cycle',
        p: 'Venture capital backs young companies with high growth potential and high failure rates. Growth equity buys minority stakes in expanding firms. Buyouts take control of mature companies, often using lots of debt (leveraged buyouts).',
        eg: 'An angel investor backing a two-person app start-up is venture capital; a fund buying a 40-year-old textile mill with borrowed money is a buyout.',
        trap: 'Venture returns are driven by a few big winners; most investments fail or return little.' },
      { h: 'How private equity creates value',
        p: 'Improving operations, changing management, restructuring the balance sheet (more debt), buying add-on companies, and selling at a higher multiple. Exits are through trade sales, IPOs, secondary sales to other funds, or recapitalisations.',
        eg: 'A buyout fund that cuts waste and adds online sales at a chain of opticians, then sells it to a larger chain.',
        trap: 'Leverage magnifies equity returns in good times and losses in bad ones.' },
      { h: 'Private debt',
        p: 'Includes direct lending (funds lending straight to companies), mezzanine debt (subordinated, often with equity kickers), venture debt (loans to start-ups), and distressed debt (buying debt of struggling companies). Returns come from interest, fees and sometimes equity upside.',
        eg: 'A mid-sized manufacturer that a bank turned down borrows from a direct-lending fund at a higher rate.',
        trap: 'Mezzanine debt sits between senior debt and equity, so it pays more but recovers less.' },
      { h: 'Risks and returns',
        p: 'Private capital can earn an illiquidity premium, but carries business risk, leverage risk, valuation risk and long lock-ups. Returns are usually measured with IRR and multiples of invested capital.',
        eg: 'Putting ₹100 in and getting ₹250 back after six years is a 2.5× multiple.',
        trap: 'An IRR can look high on a quick small win while the multiple is modest.' }
    ],
    case: {
      title: 'Three private capital deals',
      intro: '<p>A fund-of-funds reviews three deals: (A) a 20% stake in a five-year-old logistics company growing 40% a year; (B) control of a mature cement company funded 60% by debt; (C) a loan to a mid-sized chemicals company, ranking behind its bank loan and carrying warrants.</p>',
      qa: [
        { q: 'Name each type.', a: '<p>(A) <strong>Growth equity</strong>; (B) <strong>leveraged buyout</strong>; (C) <strong>mezzanine debt</strong>.</p>' },
        { q: 'Which relies most on operating improvements and debt paydown?', a: '<p>(B) the buyout: control lets the fund change operations, and cash flow pays down debt, raising the equity’s share of value.</p>' },
        { q: 'What do the warrants in deal C provide?', a: '<p>An <strong>equity kicker</strong>: upside if the company does well, compensating for ranking behind the bank.</p>' },
        { q: 'Which has the highest chance of a large loss if the economy turns?', a: '<p>(B), because its 60% debt magnifies any fall in the cement company’s value.</p>' }
      ]
    },
    questions: [
      { stem: 'A fund takes control of a mature company using a large amount of borrowed money. This is:',
        options: [
          { text: 'a leveraged buyout', correct: true },
          { text: 'venture capital', tag: 'misread', why: 'Venture capital backs young, early-stage companies.' },
          { text: 'growth equity', tag: 'misread', why: 'Growth equity usually takes minority stakes without heavy debt.' }
        ],
        explain: 'Control plus heavy debt in a mature company is an LBO.' },
      { stem: 'Mezzanine debt typically:',
        options: [
          { text: 'ranks below senior debt and may include equity warrants', correct: true },
          { text: 'ranks above senior bank loans', tag: 'sign', why: 'Mezzanine is subordinated to senior debt.' },
          { text: 'is the safest part of the capital structure', tag: 'sign', why: 'It ranks behind senior debt, so it is riskier.' }
        ],
        explain: 'It sits between senior debt and equity, often with an equity kicker.' },
      { stem: 'An investor puts in 100 and receives 250 after six years. The multiple of invested capital is:',
        options: [
          { text: '2.5×', correct: true },
          { text: '1.5×', tag: 'formula', why: 'That is the profit multiple; the multiple of invested capital is 250 ÷ 100.' },
          { text: '25%', tag: 'formula', why: 'The multiple is a ratio, not a yearly rate.' }
        ],
        explain: '250 ÷ 100 = 2.5×.' },
      { stem: 'Venture capital portfolios typically earn their returns from:',
        options: [
          { text: 'a few large successes among many failures', correct: true },
          { text: 'steady returns from every investment', tag: 'formula', why: 'Most venture investments fail or return little.' },
          { text: 'interest payments', tag: 'misread', why: 'Venture capital is equity, not debt.' }
        ],
        explain: 'A handful of big winners pay for the losses.' }
    ],
    cards: [
      ['Venture vs growth vs buyout', 'Early-stage high-risk equity; minority stakes in expanding firms; control of mature firms, often with debt.'],
      ['Private equity exit routes', 'Trade sale, IPO, secondary sale to another fund, recapitalisation.'],
      ['Mezzanine debt', 'Subordinated debt, often with warrants (equity kicker).'],
      ['Direct lending', 'Non-bank funds lending directly to companies.'],
      ['Multiple of invested capital', 'Total value returned ÷ capital invested.']
    ]
  });

  Rd({
    id: 'r1-alt-04',
    walk: { intro: 'A small shop building earns ₹30 lakh of net operating income a year. Similar buildings sell at a 7.5% cap rate.',
      steps: ['Value = NOI ÷ cap rate.', '30 ÷ 0.075 = <b>₹400 lakh</b> (₹4 crore).', 'If buyers would accept a 6% cap rate, the value rises to 30 ÷ 0.06 = ₹500 lakh.'],
      end: 'A lower cap rate means a higher price for the same income.' },
    struggle: 'Valuing income property with a cap rate, and telling the many forms of real estate and infrastructure apart.',
    flow: 'Real estate and infrastructure are real assets that produce steady income. Investors hold them directly or through funds and listed securities, as equity or debt. Income property is valued from its net operating income and a market cap rate; infrastructure is judged by its contracts and stage.',
    ideas: [
      { h: 'Forms of real estate investment',
        p: 'Equity or debt, private or public: owning property directly (private equity), mortgages (private debt), REIT shares (public equity) and mortgage-backed securities (public debt). Property types include residential, office, retail, industrial and logistics.',
        eg: 'Owning a flat you rent out is private equity real estate; holding REIT shares is public equity real estate.',
        trap: 'REITs trade daily and can move with the share market, unlike private property.' },
      { h: 'Valuing income property: NOI and the cap rate',
        p: 'Net operating income (NOI) = rental income − vacancy − operating expenses (not interest or tax). Value = NOI ÷ cap rate, where the cap rate comes from recent sales of similar properties.',
        eg: 'Rent of ₹80 lakh, 5% vacancy and ₹26 lakh of expenses give NOI of ₹50 lakh; at an 8% cap rate the property is worth ₹625 lakh.',
        trap: 'NOI excludes interest and depreciation; a property’s value doesn’t depend on how it is financed.' },
      { h: 'Infrastructure',
        p: 'Long-lived assets providing essential services: transport, utilities, energy, communications and social infrastructure (hospitals, schools). Brownfield assets already operate with known cash flows; greenfield assets are still to be built, with higher risk and return.',
        eg: 'Buying an existing toll road is brownfield; funding a new airport is greenfield.',
        trap: 'Infrastructure income is often protected by long contracts or regulation, but carries political and regulatory risk.' },
      { h: 'Risks and returns',
        p: 'Returns come from income and capital growth. Risks include vacancies, tenant defaults, interest rates (higher rates raise cap rates and lower values), leverage, illiquidity and, for infrastructure, construction and regulatory risk.',
        eg: 'When interest rates rise, buyers demand higher cap rates, so values fall even if rents don’t change.',
        trap: 'Rising cap rates lower property values.' }
    ],
    case: {
      title: 'Valuing a warehouse',
      intro: '<p style="margin-top:0">A warehouse has gross rent of <strong>₹80 lakh</strong> a year, expected vacancy of <strong>5%</strong>, and operating expenses of <strong>₹26 lakh</strong>. Similar warehouses sell at an <strong>8%</strong> cap rate.</p>',
      steps: [
        { ask: 'Effective rental income after vacancy (₹ lakh)?', ans: 76, tol: 0.05, dp: 0, hint: '80 × (1 − 0.05).', show: '80 × 0.95' },
        { ask: 'Net operating income?', ans: 50, tol: 0.05, dp: 0, hint: 'Effective income − operating expenses.', show: '76 − 26' },
        { ask: 'Value at an 8% cap rate?', ans: 625, tol: 0.5, dp: 0, wrong: [{ v: 4, tol: 0.05, msg: 'Divide NOI by the cap rate, don’t multiply.' }, { v: 950, tol: 0.5, msg: 'Use NOI (50), not gross rent.' }], hint: 'NOI ÷ cap rate.', show: '50 ÷ 0.08' },
        { ask: 'Value if cap rates fall to 7.5%?', ans: 666.67, tol: 0.05, dp: 2, hint: 'NOI ÷ 0.075.', show: '50 ÷ 0.075' }
      ],
      done: 'A half-point fall in the cap rate lifts the value by about ₹42 lakh with no change in rent.'
    },
    questions: [
      { stem: 'A property’s NOI is 120 and the market cap rate is 6%. Its value is:',
        options: [
          { text: '2,000', correct: true },
          { text: '7.2', tag: 'formula', why: 'This multiplies by the cap rate. Divide instead.' },
          { text: '720', tag: 'formula', why: 'This multiplies by 6. Divide NOI by the cap rate as a decimal: 120 ÷ 0.06.' }
        ],
        explain: '120 ÷ 0.06 = 2,000.' },
      { stem: 'Holding REIT shares is best described as investing in real estate through:',
        options: [
          { text: 'public equity', correct: true },
          { text: 'private debt', tag: 'misread', why: 'Private debt would be a mortgage loan.' },
          { text: 'public debt', tag: 'misread', why: 'Public debt would be mortgage-backed securities.' }
        ],
        explain: 'REITs are listed shares in property companies.' },
      { stem: 'Funding the construction of a new port is an example of:',
        options: [
          { text: 'greenfield infrastructure', correct: true },
          { text: 'brownfield infrastructure', tag: 'misread', why: 'Brownfield assets already exist and operate.' },
          { text: 'core real estate', tag: 'misread', why: 'Core real estate is stable, existing income property.' }
        ],
        explain: 'New construction is greenfield.' },
      { stem: 'If market cap rates rise and NOI is unchanged, property values:',
        options: [
          { text: 'fall', correct: true },
          { text: 'rise', tag: 'sign', why: 'Value = NOI ÷ cap rate, so a higher cap rate gives a lower value.' },
          { text: 'are unchanged', tag: 'formula', why: 'The cap rate directly drives value.' }
        ],
        explain: 'A higher denominator means a lower value.' }
    ],
    cards: [
      ['Net operating income', 'Rental income − vacancy − operating expenses; excludes interest, depreciation and tax.'],
      ['Value with a cap rate', 'NOI ÷ cap rate.'],
      ['Four quadrants of real estate', 'Private equity (direct), private debt (mortgages), public equity (REITs), public debt (MBS).'],
      ['Brownfield vs greenfield', 'Existing, operating assets vs assets still to be built.'],
      ['Effect of rising cap rates', 'Lower property values for the same income.']
    ]
  });

  Rd({
    id: 'r1-alt-05',
    walk: { intro: 'An investor wants exposure to timber.',
      steps: ['Option 1: buy timberland, which earns from tree growth, timber sales and the land itself.', 'Option 2: buy shares of a timber company, which also carry stock-market risk.', 'Timberland lets the owner delay harvesting when prices are low, because trees keep growing.', 'Risks: fire, pests, weather, and the long time before returns arrive.'] },
    struggle: 'Natural resources mix commodities with land, and each earns returns in different ways.',
    flow: 'Natural resources include commodities (energy, metals, farm goods) and the land that produces some of them (farmland, timberland). Commodities are mostly held through futures; land is held directly or through funds. Each offers inflation protection and diversification with its own risks.',
    ideas: [
      { h: 'Commodities: mostly through futures',
        p: 'Investors rarely store oil or wheat themselves; they use futures. Returns come from the change in the spot price, the roll return from replacing expiring contracts, and interest on the collateral posted.',
        eg: 'A fund holding gold futures must swap each expiring contract for a later one; whether that costs or earns money depends on the price difference.',
        trap: 'Commodities produce no income; returns depend on price changes and roll yield.' },
      { h: 'Farmland and timberland',
        p: 'Farmland earns from crops and land value; timberland from tree growth, timber sales and land value. Timberland is flexible: owners can delay harvest when prices are low, as trees keep growing.',
        eg: 'A teak plantation gains value every year the trees grow, whether or not they are sold.',
        trap: 'Both are illiquid and exposed to weather, disease and regulation.' },
      { h: 'Why investors hold natural resources',
        p: 'They tend to protect against inflation, can diversify a portfolio of shares and bonds, and give exposure to long-term themes such as population growth and the energy transition.',
        eg: 'When inflation rises, food and fuel prices often rise with it.',
        trap: 'Commodity prices are very volatile and can fall for years.' },
      { h: 'ESG and other considerations',
        p: 'Natural resource investments raise environmental and social questions (emissions, land use, water) that affect both risk and returns, including through regulation.',
        eg: 'New carbon rules can cut the value of coal reserves overnight.',
        trap: 'Ignoring regulatory and environmental risk can leave assets stranded.' }
    ],
    case: {
      title: 'Adding real assets to a pension fund',
      intro: '<p>A pension fund worried about inflation considers (A) a commodity futures index fund and (B) a stake in a farmland fund owning 5,000 hectares of orchards.</p>',
      qa: [
        { q: 'How does each earn returns?', a: '<p>(A) Spot price changes, <strong>roll return</strong> and interest on collateral. (B) <strong>Crop income</strong> plus changes in land value.</p>' },
        { q: 'Which is more liquid?', a: '<p>(A): futures funds can be sold quickly. Farmland can take months or years to sell.</p>' },
        { q: 'Which produces regular income?', a: '<p>(B): crop sales provide income. Commodity futures produce none apart from interest on collateral.</p>' },
        { q: 'Name one risk specific to each.', a: '<p>(A) Negative roll return in a contango market. (B) Weather, disease and water shortages.</p>' }
      ]
    },
    questions: [
      { stem: 'Most investors gain exposure to commodities through:',
        options: [
          { text: 'futures contracts', correct: true },
          { text: 'storing the physical goods themselves', tag: 'formula', why: 'Physical storage is costly and impractical for most investors.' },
          { text: 'government bonds', tag: 'misread', why: 'Bonds don’t give commodity exposure.' }
        ],
        explain: 'Futures give exposure without storage.' },
      { stem: 'A timberland owner can delay harvesting when prices are low because:',
        options: [
          { text: 'trees keep growing, adding value', correct: true },
          { text: 'timber can be stored without cost', tag: 'formula', why: 'The point is that unharvested trees keep growing.' },
          { text: 'futures guarantee the price', tag: 'misread', why: 'No futures are involved in this choice.' }
        ],
        explain: 'Growth continues while the owner waits for better prices.' },
      { stem: 'Which source of return does a commodity futures position NOT have?',
        options: [
          { text: 'Dividend or rental income', correct: true },
          { text: 'Spot price change', tag: 'misread', why: 'Spot price changes are a main source of return.' },
          { text: 'Roll return', tag: 'misread', why: 'Rolling contracts creates roll return.' }
        ],
        explain: 'Commodities produce no income of their own.' },
      { stem: 'A main reason investors add natural resources to a portfolio is:',
        options: [
          { text: 'protection against inflation', correct: true },
          { text: 'guaranteed steady returns', tag: 'formula', why: 'Commodity returns are very volatile.' },
          { text: 'high liquidity in all forms', tag: 'formula', why: 'Farmland and timberland are illiquid.' }
        ],
        explain: 'Commodity and land prices tend to rise with inflation.' }
    ],
    cards: [
      ['Sources of commodity futures return', 'Spot price change, roll return, interest on collateral.'],
      ['Timberland return sources', 'Tree growth, timber sales, land value; harvest timing is flexible.'],
      ['Farmland return sources', 'Crop income and land value.'],
      ['Why hold natural resources', 'Inflation protection, diversification, long-term themes.'],
      ['Key risks of natural resources', 'Price volatility, weather and disease, illiquidity, regulation and ESG.']
    ]
  });

  Rd({
    id: 'r1-alt-06',
    walk: { intro: 'Classifying three hedge funds by strategy.',
      steps: ['Fund A buys undervalued banks and shorts overvalued ones: equity long/short.', 'Fund B buys shares of a company being acquired and shorts the buyer: merger arbitrage, an event-driven strategy.', 'Fund C bets on currencies and interest rates across countries: global macro.', 'Each has different risks, so their returns tend to move differently.'] },
    struggle: 'Many strategies with names that don’t say what they do, and terms (lock-ups, gates) that limit getting money out.',
    flow: 'Hedge funds are lightly regulated pooled funds that can short, borrow and use derivatives. Their strategies fall into a few families: equity, event-driven, relative value and macro. Investors access them directly, through funds of funds, or via liquid alternatives, each with different fees and liquidity.',
    ideas: [
      { h: 'What makes a hedge fund',
        p: 'Hedge funds can short sell, use leverage and derivatives, and invest flexibly across markets. They aim for absolute returns rather than beating a benchmark, and charge a management fee plus an incentive fee.',
        eg: 'A fund that can bet against a company it thinks is overvalued, which a normal mutual fund usually can’t.',
        trap: 'Despite the name, many hedge funds are not fully hedged.' },
      { h: 'Strategy families',
        p: 'Equity strategies (long/short, market neutral) take positions in shares. Event-driven strategies profit from corporate events (mergers, restructurings, distress). Relative value strategies exploit price gaps between related securities. Macro strategies bet on economies, rates and currencies.',
        eg: 'Buying a takeover target’s shares and waiting for the deal to close is merger arbitrage.',
        trap: 'Relative value strategies often use heavy leverage on small price gaps.' },
      { h: 'Liquidity terms',
        p: 'Lock-up periods stop investors withdrawing for a set time; notice periods require advance warning; gates limit how much can be withdrawn at once.',
        eg: 'A gym membership you can’t cancel for the first year is a lock-up.',
        trap: 'Gates often bite exactly when investors most want to get out.' },
      { h: 'Ways to invest and their trade-offs',
        p: 'Direct investment in a single fund; funds of hedge funds (diversified, extra layer of fees, manager selection done for you); and liquid alternative mutual funds (daily liquidity, more limits on strategy).',
        eg: 'A fund of funds is like a food court: many choices, but each meal costs a little more.',
        trap: 'Funds of funds add a second layer of fees on top of the underlying funds’ fees.' }
    ],
    case: {
      title: 'Due diligence on a hedge fund',
      intro: '<p>A family office considers a hedge fund that buys shares of companies being acquired and shorts the acquirers’ shares. It charges 2% and 20%, has a one-year lock-up, and a gate limiting withdrawals to 10% of assets a quarter. It has returned 9% a year with low volatility.</p>',
      qa: [
        { q: 'What strategy is this?', a: '<p><strong>Merger arbitrage</strong>, an event-driven strategy.</p>' },
        { q: 'What is its main risk?', a: '<p>That deals <strong>fail</strong>, in which case the target’s shares fall sharply. Losses often come together in market stress, when many deals break.</p>' },
        { q: 'What do the lock-up and gate mean for the family office?', a: '<p>It can’t withdraw for a year, and after that may get out only gradually if many investors leave at once.</p>' },
        { q: 'Why might low volatility be misleading?', a: '<p>The strategy earns small steady gains with occasional large losses; a calm track record may simply not include a bad year.</p>' }
      ]
    },
    questions: [
      { stem: 'A fund buys shares of companies being acquired and shorts the acquirers. This is:',
        options: [
          { text: 'merger arbitrage', correct: true },
          { text: 'global macro', tag: 'misread', why: 'Macro funds bet on economies, rates and currencies.' },
          { text: 'equity market neutral', tag: 'misread', why: 'Market neutral pairs shares to remove market risk, not around deals.' }
        ],
        explain: 'Profiting from the spread in announced deals is merger arbitrage.' },
      { stem: 'A provision that limits how much investors can withdraw at one time is a:',
        options: [
          { text: 'gate', correct: true },
          { text: 'lock-up', tag: 'formula', why: 'A lock-up stops withdrawals for a set period.' },
          { text: 'hurdle rate', tag: 'misread', why: 'A hurdle is a return threshold for incentive fees.' }
        ],
        explain: 'Gates cap withdrawals in each period.' },
      { stem: 'A main disadvantage of a fund of hedge funds is:',
        options: [
          { text: 'an extra layer of fees', correct: true },
          { text: 'less diversification than a single fund', tag: 'sign', why: 'Funds of funds usually give more diversification.' },
          { text: 'no professional manager selection', tag: 'sign', why: 'Selecting managers is what funds of funds provide.' }
        ],
        explain: 'Investors pay the fund of funds’ fees on top of the underlying funds’ fees.' },
      { stem: 'Hedge funds typically aim for:',
        options: [
          { text: 'absolute returns', correct: true },
          { text: 'beating a stock market index by a small margin', tag: 'formula', why: 'That is relative return, the aim of most mutual funds.' },
          { text: 'matching a benchmark exactly', tag: 'formula', why: 'That is index investing.' }
        ],
        explain: 'They aim to make money in rising and falling markets.' }
    ],
    cards: [
      ['Hedge fund strategy families', 'Equity, event-driven, relative value, macro.'],
      ['Merger arbitrage', 'Buy the target, short the acquirer; risk is the deal failing.'],
      ['Lock-up vs gate', 'Lock-up: no withdrawals for a period. Gate: limits withdrawals at any one time.'],
      ['Fund of hedge funds', 'Diversified and manager selection done for you, but an extra layer of fees.'],
      ['What hedge funds can do that most mutual funds can’t', 'Short sell, use leverage and derivatives freely, invest across markets.']
    ]
  });

  Rd({
    id: 'r1-alt-07',
    walk: { intro: 'How a payment on a public blockchain is recorded.',
      steps: ['A user signs a transaction with a private key.', 'The transaction is broadcast to the network of computers (nodes).', 'Validators group transactions into a block and agree on it through a consensus rule (such as proof of stake).', 'The block is added to the chain; changing it later would require redoing the work of the whole chain, which is very hard.'] },
    struggle: 'New technology words (blockchain, consensus, tokens, stablecoins) and judging what, if anything, gives a digital asset value.',
    flow: 'Digital assets live on distributed ledgers such as blockchains, kept by many computers instead of one central record keeper. They include cryptocurrencies, stablecoins and tokens. Investors can hold them directly or through funds; returns are volatile and the risks are many.',
    ideas: [
      { h: 'Distributed ledgers and blockchains',
        p: 'A distributed ledger is a shared record held by many participants. A blockchain stores it as linked blocks of transactions, agreed through a consensus mechanism such as proof of work or proof of stake. Permissionless chains are open to anyone; permissioned chains limit who takes part.',
        eg: 'Like a shared village register that every household keeps a copy of, so no single clerk can alter it.',
        trap: 'Permissioned ledgers are controlled by known parties, so they are less decentralised.' },
      { h: 'Types of digital assets',
        p: 'Cryptocurrencies (native coins of a blockchain), stablecoins (tied to a currency or other asset), tokens representing other assets (tokenisation of property, bonds or funds), non-fungible tokens (unique items) and central bank digital currencies.',
        eg: 'A token representing a slice of an office building lets many investors own small shares of it.',
        trap: 'A stablecoin is only as stable as the reserves and rules behind it.' },
      { h: 'How investors get exposure',
        p: 'Directly through exchanges and wallets, or indirectly through funds, exchange-traded products, futures, and shares of companies in the industry.',
        eg: 'Buying a bitcoin exchange-traded fund instead of holding the coins yourself.',
        trap: 'Holding coins directly brings custody risk: lose the private key and the coins are gone.' },
      { h: 'Risks',
        p: 'Very high volatility, unclear value drivers (many coins produce no cash flow), regulatory change, hacking and custody failures, fraud, and the failure of exchanges or lenders.',
        eg: 'Several large crypto lenders and exchanges have collapsed, freezing customers’ coins.',
        trap: 'Past low correlation with shares has not held in sell-offs.' }
    ],
    case: {
      title: 'A client asks about crypto',
      intro: '<p>A 35-year-old client wants to put 30% of her savings into a new cryptocurrency recommended by an online influencer. She plans to keep the coins on a little-known exchange that pays 12% interest on deposits.</p>',
      qa: [
        { q: 'What risks should she understand?', a: '<p>Extreme <strong>volatility</strong>, no cash flows to anchor value, possible <strong>fraud</strong> (influencer promotion), <strong>counterparty and custody</strong> risk at the exchange, and regulatory risk.</p>' },
        { q: 'Why is the 12% interest a warning sign?', a: '<p>High yields on deposits usually mean the exchange is lending or investing the coins riskily; if it fails, deposits can be lost.</p>' },
        { q: 'How could she get exposure more safely?', a: '<p>A regulated <strong>exchange-traded product</strong> or fund on an established coin, with a much smaller position.</p>' },
        { q: 'Is 30% suitable?', a: '<p>Very unlikely: such a volatile, speculative asset is usually kept to a small share of a portfolio, if held at all.</p>' }
      ]
    },
    questions: [
      { stem: 'A blockchain open to anyone to join and validate transactions is:',
        options: [
          { text: 'permissionless', correct: true },
          { text: 'permissioned', tag: 'sign', why: 'Permissioned chains restrict who can take part.' },
          { text: 'centralised', tag: 'sign', why: 'Open participation is the opposite of central control.' }
        ],
        explain: 'Permissionless networks let anyone participate.' },
      { stem: 'A digital token designed to keep a steady value against the US dollar is a:',
        options: [
          { text: 'stablecoin', correct: true },
          { text: 'non-fungible token', tag: 'misread', why: 'NFTs represent unique items, not a stable currency value.' },
          { text: 'central bank digital currency', tag: 'misread', why: 'A CBDC is issued by a central bank, not tied to another currency.' }
        ],
        explain: 'Stablecoins aim to hold a fixed value against a reference asset.' },
      { stem: 'A main risk of holding cryptocurrency directly rather than through a fund is:',
        options: [
          { text: 'losing access if the private key is lost', correct: true },
          { text: 'paying a management fee', tag: 'sign', why: 'Direct holding avoids fund fees.' },
          { text: 'tracking error against an index', tag: 'misread', why: 'Tracking error applies to funds, not direct holdings.' }
        ],
        explain: 'Custody is the holder’s own responsibility.' },
      { stem: 'Turning ownership of an office building into digital tokens that can be traded is called:',
        options: [
          { text: 'tokenisation', correct: true },
          { text: 'mining', tag: 'misread', why: 'Mining is validating transactions under proof of work.' },
          { text: 'staking', tag: 'misread', why: 'Staking locks coins to help validate under proof of stake.' }
        ],
        explain: 'Tokenisation represents real assets as digital tokens.' }
    ],
    cards: [
      ['Distributed ledger', 'A shared record kept by many participants instead of one central keeper.'],
      ['Proof of work vs proof of stake', 'Validation by solving puzzles with computing power vs by locking up coins.'],
      ['Stablecoin', 'A token designed to hold a steady value against a currency or asset.'],
      ['Tokenisation', 'Representing ownership of a real asset as digital tokens.'],
      ['Main risks of digital assets', 'Volatility, unclear value drivers, regulation, hacking and custody, fraud, platform failure.']
    ]
  });
})();
