/* Level II Equity Valuation, Learning Module 6: Private Company Valuation.
   Original teaching text written for this site. */
LESSON('r2-equity-06', {
  minutes: 110,
  why: 'Most companies in the world have no share price. Someone still has to say what they are worth: when a founder sells, when partners fall out, when a tax bill is due or when an acquirer writes the purchase onto its balance sheet. This chapter takes the valuation tools you already have (free cash flow, multiples, asset values) and shows what has to change when the accounts are shaped by an owner, the discount rate has no beta to rest on and the shares cannot be sold tomorrow. One invented company, Brackenfield Instruments, is cleaned up, valued by every method and reconciled to a single answer.',
  before: ['r2-corp-03', 'r2-equity-03', 'r2-equity-04'],
  outcomes: [
    'Contrast public and private companies on the company-specific and stock-specific features that matter for valuation',
    'Describe why private businesses are valued and the areas that deserve most of the analyst’s attention',
    'Explain the problems in estimating a private company’s cash flows and make the adjustments that turn reported earnings into normalised earnings',
    'Explain what has to be adjusted when estimating a discount rate for a private company',
    'Compare CAPM, the expanded CAPM and the build-up approach as ways to estimate the required return on private equity',
    'Explain and evaluate how discounts and premiums for control and marketability change a private company valuation',
    'Explain the income, market and asset-based approaches and what decides which to use',
    'Calculate the value of a private company with the free cash flow, capitalised cash flow and excess earnings methods',
    'Calculate the value of a private company with the guideline public company, guideline transactions and prior transaction methods, and describe the strengths and weaknesses of each'
  ],
  sections: [
    { id: 'public-private', h: 'What makes a private company different', los: [0], blocks: [
      { p: 'A **private company** is one whose shares do not trade on a public market. The group is enormous and mixed: a two-person start-up, a family firm in its fourth generation, a large business owned by a private equity fund, and a former listed company that has been bought out. What they share is that nobody quotes a price for them, so value has to be estimated.' },
      { p: 'The differences from a listed company fall into two groups. **Company-specific factors** describe the business itself. **Stock-specific factors** describe the shares: who holds them, what rights they carry and how easily they can be sold. The first group mostly changes the cash flows and the discount rate. The second mostly changes what a given holding is worth once the business has been valued.' },
      { fig: { type: 'sides', title: 'Two groups of differences, and where each shows up in the valuation', left: ['Company-specific', ['Life cycle stage and size', 'Management depth and overlap with owners', 'Quality of information', 'Tax focus', 'Changes cash flows and the discount rate']], right: ['Stock-specific', ['Liquidity of the shares', 'Concentration of control', 'Agreements that restrict sale', 'Changes the discounts and premiums']] } },
      { h3: 'Company-specific factors' },
      { list: [
        '**Stage in the life cycle.** Private companies are often younger, with little capital, few assets and few staff. But the group also includes large, stable firms, and failed firms on the way to liquidation.',
        '**Size.** Usually smaller than listed companies. Small size means fewer products, thinner access to funds and more risk per dollar of sales, so required returns are higher. Small size can also mean more room to grow.',
        '**Overlap of owners and managers.** In many private firms the controlling owner runs the business. This removes the conflict between managers and shareholders and lets the firm take a long view. It also lets the owner treat company money as family money.',
        '**Quality and depth of management.** A small firm may struggle to attract strong managers or may depend on one person. That raises risk and can slow growth.',
        '**Quality of financial information.** Listed companies must publish audited, detailed and frequent accounts. A private company may have accounts that were only reviewed or compiled, or none that meet a full standard. Less certainty means more risk.',
        '**Pressure from short-term investors.** A listed company’s managers watch the quarterly result and the share price. A private owner can usually ignore both and invest for longer.',
        '**Tax concerns.** Private owners often care more about reducing tax than about reporting high profits. Low reported profit may be a choice, not a sign of a poor business.'
      ] },
      { eg: 'Picture a baker who owns her shop. She pays her son a salary, runs the family car through the business and tells the tax office the shop barely breaks even. A buyer who looks only at the accounts would think the shop is worth very little. A buyer who looks at the queue outside knows better. Much of this chapter is about getting from the accounts to the queue.' },
      { h3: 'Stock-specific factors' },
      { list: [
        '**Liquidity of the shares.** There are few holders and no market. Selling takes time, legal work and luck. The same business is worth less per share when the shares cannot be sold.',
        '**Concentration of control.** One person or family often holds most of the votes. They can take benefits that the other shareholders do not share: high pay, rent on property they own, loans on easy terms.',
        '**Agreements that restrict liquidity.** Shareholder agreements may forbid selling to outsiders or force a holder to offer the shares to the others first. This cuts marketability further.'
      ] },
      { table: { caption: 'Public and private companies side by side, as a general tendency', head: ['Feature', 'Typical listed company', 'Typical private company', 'Effect on private value'], rows: [
        ['Size', 'Larger', 'Smaller', 'Higher required return'],
        ['Owners and managers', 'Separate', 'Often the same people', 'Better alignment, but earnings need adjusting'],
        ['Information', 'Audited, frequent', 'Limited, may be unaudited', 'More uncertainty'],
        ['Horizon', 'Quarterly pressure', 'Longer', 'Can be a benefit'],
        ['Share liquidity', 'High', 'Very low', 'Lower value per share'],
        ['Control', 'Usually spread out', 'Concentrated', 'Lower value for a minority holder']
      ] } },
      { trap: 'Do not assume every private company feature lowers value. The question often includes one that can raise it: a longer investment horizon, owners who act as owners, or more room to grow. The stock-specific factors, by contrast, almost always reduce the value of a small holding.' },
      { key: 'Company-specific differences change cash flows and the discount rate; stock-specific differences (low liquidity, concentrated control, sale restrictions) reduce what a small holding is worth.' }
    ] },

    { id: 'uses', h: 'Why private companies are valued', los: [1], blocks: [
      { p: 'A listed company is valued every second by the market. A private company is valued only when something forces the question. The reason matters, because it decides which definition of value applies, who will check the work and which adjustments are allowed. The reasons fall into three groups: transactions, compliance and litigation.' },
      { h3: 'Transactions' },
      { p: 'Here ownership or financing is about to change hands, and the number supports a negotiation.' },
      { list: [
        '**Private financing.** A young company sells shares to venture capital investors in rounds, usually tied to milestones. The value is uncertain and is often settled by bargaining as much as by modelling.',
        '**Initial public offering (IPO).** The company is about to list. Investment banks value it mainly with multiples of similar listed companies.',
        '**Acquisition or sale.** The most common event for an established company. Buyer and seller each need a value, and they will not be the same.',
        '**Bankruptcy.** The court and the creditors need to know whether the firm is worth more running or broken up, and what a restructured firm could support in debt.',
        '**Share-based pay.** When managers receive shares or options in a private company, someone must value them for tax and for the accounts.'
      ] },
      { h3: 'Compliance' },
      { p: '**Compliance** valuations are required by a rule. For **financial reporting**, the usual cases are splitting a purchase price among the assets acquired, testing goodwill for impairment (which can mean valuing a single reporting unit of a listed group, itself a private business with no share price) and expensing share-based pay. For **tax**, the cases include corporate reorganisations, moving assets between group companies, and estate and gift taxes on shares passed to family.' },
      { h3: 'Litigation' },
      { p: '**Litigation** valuations are made for a court: damages and lost profits, disputes between shareholders, and divorces where a business is among the assets. The law of the place may prescribe a particular standard of value, so the analyst must read it first.' },
      { table: { caption: 'The three groups of uses', head: ['Use', 'Typical triggers', 'What shapes the work'], rows: [
        ['Transactions', 'Funding round, IPO, sale, bankruptcy, share pay', 'Negotiation; what a buyer could do with the firm'],
        ['Compliance', 'Purchase price allocation, impairment, tax', 'Accounting standards and tax rules; auditors review it'],
        ['Litigation', 'Damages, shareholder disputes, divorce', 'The law and the court; the other side has its own expert']
      ] } },
      { h3: 'Where analysts spend their effort' },
      { p: 'Whatever the use, three areas need the most work, and they form the backbone of this chapter. First, **cash flow and earnings**: what the business would truly earn in normal hands. Second, the **discount rate**: what return a buyer needs from a small, illiquid, sometimes fragile company. Third, **control and marketability**: what must be added or removed so that the value fits the exact holding being valued.' },
      { eg: 'Buying a used flat is similar. You ask what rent it could really earn once the owner’s cousin stops living there for free. You ask how risky that rent is. Then you ask whether you are buying the whole flat or a quarter share that you cannot easily sell.' },
      { tip: 'When a question describes a valuation, name the use first. Impairment testing and purchase price allocation are compliance, even though an acquisition caused them. The acquisition itself is a transaction.' },
      { key: 'Private companies are valued for transactions, compliance and litigation, and in each case the three hard areas are normalised cash flow, the discount rate, and control and marketability.' }
    ] },

    { id: 'definitions', h: 'Value according to whom: standards and definitions of value', los: [1], blocks: [
      { p: 'Ask five valuers for "the value" of a firm and you can get five honest answers, because each is answering a different question. A **definition of value** (also called a **standard of value**) says who the buyer and seller are assumed to be and under what conditions they deal. It must be fixed before any arithmetic is done.' },
      { table: { caption: 'The main definitions of value', head: ['Definition', 'Who and how', 'Where it is used'], rows: [
        ['Fair market value', 'Hypothetical willing buyer and willing seller, neither forced, both reasonably informed, paid in cash or its equivalent', 'Tax, especially in the United States'],
        ['Market value', 'Willing, informed parties at arm’s length after proper marketing, neither forced', 'International standards, property, some tax work'],
        ['Fair value (financial reporting)', 'Price to sell an asset or pay to transfer a liability in an orderly deal between market participants', 'IFRS and US GAAP accounts'],
        ['Fair value (litigation)', 'Set by law or by court decisions; often close to the holder’s share of the whole firm', 'Shareholder disputes'],
        ['Investment value', 'Worth to one particular investor, with that investor’s own plans, synergies and required return', 'Acquisitions'],
        ['Intrinsic value', 'Worth that a full analysis would justify, once others see what the analyst sees', 'Investment analysis']
      ] } },
      { p: 'The key contrast is **fair market value against investment value**. Fair market value imagines a typical buyer, so it leaves out gains only one buyer could make. Investment value belongs to a named buyer and includes them. A competitor that can close a duplicate head office has an investment value above fair market value. That gap is why sellers look for competitors to sell to.' },
      { eg: 'An empty strip of land beside your house might fetch 20,000 from any stranger. That is its market value. To you, it finally allows an extension, so it is worth 35,000. That is its investment value to you. The seller would love to know the second number.' },
      { trap: '"Fair value" means different things in accounts and in court. In accounts it is an exit price between market participants. In a dispute it is whatever the statute says, and courts often refuse discounts for lack of control or marketability so that a squeezed-out minority is not punished twice.' },
      { h3: 'Valuation standards: rules for the valuer' },
      { p: 'Do not confuse a standard of value with **valuation standards**, which are professional rules for how the work is done and reported. They exist because private company values are hard to check and some past work was poor. Examples are the International Valuation Standards, the Uniform Standards of Professional Appraisal Practice in the United States, and standards issued by accounting and appraisal bodies for their members.' },
      { p: 'These standards generally require the valuer to be competent and independent, to state the purpose, the definition of value and the date, to consider each approach and to explain the choices made. They have limits. Many valuers are not legally bound by any of them, several sets exist side by side, reports are usually confidential so weak work goes unseen, and the standards guide the process without fixing the number.' },
      { key: 'Fix the definition of value first: fair market value assumes a typical willing buyer, investment value belongs to one buyer with its own synergies, and valuation standards govern the process, not the answer.' }
    ] },

    { id: 'normalising', h: 'Normalised earnings: rebuilding the income statement', los: [2], blocks: [
      { p: 'Meet the company we use for the rest of the chapter. **Brackenfield Instruments** makes temperature sensors for commercial kitchens and cold stores. Ingrid Solheim founded it and holds 70% of the 1,000,000 shares. Her brother holds 20% and a long-serving engineer holds 10%. Unless stated otherwise, every money figure is in thousands of dollars. The tax rate is 25%.' },
      { def: ['Normalised earnings', 'Earnings the company would produce in ordinary conditions under a typical owner, after removing one-time items, removing non-operating items, and restating dealings with the owners at market prices.'] },
      { p: 'Reported earnings are a poor base for value for three reasons. Some items will not recur. Some belong to the owner’s life, not the business. And some prices, such as the owner’s salary or the rent on the owner’s building, were set by one person sitting on both sides of the table. Each needs an adjustment, in whichever direction gets us to a normal, market-priced figure.' },
      { list: [
        '**Owner’s pay.** Replace what the owner takes with the market cost of hiring someone to do the job. Above-market pay hides profit; below-market pay flatters it.',
        '**Personal expenses.** Cars, travel and family members on the payroll who do no work are really distributions to the owner. Add them back.',
        '**Related-party property.** If the company rents from the owner, restate the rent to the market level.',
        '**Non-operating assets.** Remove the income and costs of assets the business does not need, and value those assets separately.',
        '**One-time items.** Remove lawsuits, fire damage, closure costs and unusual gains.',
        '**Accounting choices.** Check inventory methods, provisions, depreciation and revenue recognition against peers, as you would for a listed company.'
      ] },
      { p: 'The analyst goes through Brackenfield’s books and finds these facts about the latest year. All the costs sit in selling, general and administrative expense (SG&A), except the depreciation on the lake house.' },
      { table: { caption: 'What the analyst found at Brackenfield ($ thousands)', head: ['Item', 'In the accounts', 'Normal level', 'Effect on EBITDA'], rows: [
        ['Ingrid’s pay', '1,400', '500 (hired chief executive)', '+900'],
        ['Family travel and cars', '180', '0', '+180'],
        ['Relative on payroll with no duties', '90', '0', '+90'],
        ['Rent on warehouse owned by Ingrid', '300', '480 (market rent)', '−180'],
        ['Settlement of one lawsuit', '250', '0', '+250'],
        ['Running costs of an unused lake house', '40', '0', '+40'],
        ['Total', '', '', '+1,280']
      ] } },
      { trap: 'One adjustment goes the other way. Ingrid charges her own company less than market rent. A buyer would have to pay the full 480, so the true cost is higher and normalised earnings fall. Exam vignettes nearly always hide one adjustment of this kind. Ask of every item: what would a new owner pay?' },
      { worked: { title: 'Worked example: Brackenfield’s normalised income statement', setup: 'Reported: revenue 40,000, cost of sales 24,000, SG&A 10,600, depreciation and amortisation 1,200 (of which 60 is on the lake house), interest 400. Tax rate 25%.',
        steps: [
          'Reported EBITDA: `40,000 − 24,000 − 10,600 = 5,400`',
          'Reported EBIT: `5,400 − 1,200 = 4,200`. Reported net income: `(4,200 − 400) × (1 − 0.25) = 2,850`',
          'Add up the adjustments: `900 + 180 + 90 − 180 + 250 + 40 = 1,280`',
          'Normalised EBITDA: `5,400 + 1,280 = **6,680**`',
          'Normalised depreciation leaves out the lake house: `1,200 − 60 = 1,140`',
          'Normalised EBIT: `6,680 − 1,140 = **5,540**`',
          'Tax the operating profit: `5,540 × (1 − 0.25) = **4,155**`. This is net operating profit after tax (NOPAT)',
          'Normalised net income, with the actual debt: `(5,540 − 400) × (1 − 0.25) = **3,855**`'
        ],
        answer: 'Normal net income is 3,855, about 35% above the reported 2,850. Any multiple or growth formula applied to the reported figure would have undervalued the firm badly.' } },
      { table: { caption: 'Reported and normalised income statements ($ thousands)', head: ['Line', 'Reported', 'Adjustment', 'Normalised'], rows: [
        ['Revenue', '40,000', '0', '40,000'],
        ['Cost of sales', '24,000', '0', '24,000'],
        ['SG&A', '10,600', '−1,280', '9,320'],
        ['EBITDA', '5,400', '+1,280', '6,680'],
        ['Depreciation and amortisation', '1,200', '−60', '1,140'],
        ['EBIT', '4,200', '+1,340', '5,540'],
        ['Interest', '400', '0', '400'],
        ['Tax at 25%', '950', '+335', '1,285'],
        ['Net income', '2,850', '+1,005', '3,855']
      ] } },
      { tip: 'Tax the adjustments. A pre-tax change of 1,340 in EBIT moves net income by `1,340 × (1 − 0.25) = 1,005`. Adding the full pre-tax amount to net income is a common and costly slip.' },
      { p: 'The lake house has not vanished. It is worth 900 and a buyer would receive it, or Ingrid would take it as part of her price. Having removed its costs from earnings, we must add its value at the end. Forgetting that second step gives away an asset for nothing.' },
      { key: 'Normalised earnings remove one-time, personal and non-operating items and restate owner dealings at market prices, in whichever direction that goes, after tax.' }
    ] },

    { id: 'property-and-buyers', h: 'Property the company owns, and whose earnings to use', los: [2], blocks: [
      { h3: 'When the company owns its building' },
      { p: 'Many private firms own the building they work in. This raises two problems. The accounts show depreciation on an old cost, which can be far below a market rent. And property carries a lower risk, and so a lower required return, than a small trading business, so discounting both together misprices each. The clean solution is to separate them: value the business **as if it rented** the building, then add the building at its market value.' },
      { list: [
        '**Step 1.** Take the building’s costs out of earnings: add back its depreciation, and any property costs a landlord would bear.',
        '**Step 2.** Charge the business a market rent.',
        '**Step 3.** Value the business on those earnings.',
        '**Step 4.** Add the appraised value of the building.'
      ] },
      { worked: { title: 'Worked example: Dunmore Labels owns its factory', setup: 'Dunmore reports normalised EBIT of 1,100 (thousands). Included is 120 of depreciation on a factory with a market value of 4,000 and a market rent of 350. Tax is 25%, the WACC of the business is 12.9%, growth is 3%, and after-tax EBIT is taken as next to free cash flow (capital spending equals depreciation, working capital change is ignored).',
        steps: [
          'Add back the building’s depreciation: `1,100 + 120 = 1,220`',
          'Charge market rent: `1,220 − 350 = 870`',
          'After tax: `870 × 0.75 = 652.5`. Next year: `652.5 × 1.03 = 672.1`',
          'Value of the trading business: `672.1 ÷ (0.129 − 0.03) = 6,789`',
          'Add the factory: `6,789 + 4,000 = **10,789**`',
          'Compare with leaving it all together: `1,100 × 0.75 × 1.03 ÷ 0.099 = 8,583`'
        ],
        answer: 'Separating the property gives 10,789, against 8,583 when a safe building is discounted at the rate for a risky label maker. The difference is the mispricing the separation removes.' } },
      { trap: 'If you add the building’s value but forget to charge rent, you count the building twice: once in its own value and again in earnings that enjoy free premises.' },
      { h3: 'Strategic and financial buyers' },
      { p: 'Normalised earnings answer the question "what would a typical owner earn?" Different buyers can earn different amounts from the same firm. A **strategic buyer** works in the same or a related industry and expects **synergies**: savings from closing duplicate offices, better purchasing terms, or extra sales through its own channels.' },
      { p: 'A **financial buyer**, such as a private equity fund buying a stand-alone company, has no business to merge it with, so it has few or no synergies. A financial buyer that already owns a similar company behaves more like a strategic one.' },
      { worked: { title: 'Worked example: Brackenfield’s earnings to two buyers', setup: 'A listed controls group could remove 700 of Brackenfield’s SG&A and save 300 on components. A private equity fund could do neither.',
        steps: [
          'Financial buyer: EBITDA stays at the normalised **6,680**',
          'Strategic buyer: `6,680 + 700 + 300 = **7,680**`',
          'Extra profit after tax: `1,000 × (1 − 0.25) = 750`',
          'Value of the synergies if they grow at 3% and carry Brackenfield’s 12.9% rate: `750 × 1.03 ÷ (0.129 − 0.03) = 7,803`',
          'Less one-time integration costs of 1,500 after tax: `7,803 − 1,500 = **6,303**`'
        ],
        answer: 'The strategic buyer can pay up to 6,303 more than the financial buyer before the deal destroys value for it. How much of that it actually pays is a matter of bargaining.' } },
      { p: 'Which to use follows from the definition of value. For fair market value, use the earnings of a typical buyer and leave synergies out, unless the typical buyer really would be strategic. For investment value to a named acquirer, put its synergies in, as a separate line so that everyone can see them.' },
      { eg: 'A coffee shop chain that already roasts its own beans can run an extra café more cheaply than you can. The café is the same. The earnings depend on who holds the keys.' },
      { key: 'Value owned property separately and charge the business a market rent; use stand-alone normalised earnings for a typical or financial buyer and add synergies only for a particular strategic buyer.' }
    ] },

    { id: 'cash-flow-issues', h: 'From normalised earnings to forecast cash flow', los: [2], blocks: [
      { p: 'Value comes from cash, so normalised earnings must be turned into free cash flow. The definitions are the ones from the free cash flow chapter. **Free cash flow to the firm** (FCFF) belongs to all capital providers and is discounted at the WACC. **Free cash flow to equity** (FCFE) belongs to shareholders and is discounted at the cost of equity.' },
      { formula: 'FCFF = NOPAT + DA − Capex − ΔNWC', name: 'Free cash flow to the firm from normalised earnings', vars: [['NOPAT', 'normalised EBIT × (1 − tax rate)'], ['DA', 'depreciation and amortisation on operating assets'], ['Capex', 'capital spending needed to support the forecast growth'], ['ΔNWC', 'increase in operating net working capital']] },
      { formula: 'FCFE = FCFF − Interest × (1 − t) + Net borrowing', name: 'Free cash flow to equity', vars: [['t', 'tax rate'], ['Net borrowing', 'new debt raised less debt repaid']] },
      { h3: 'What is harder in a private company' },
      { list: [
        '**The history may not help.** Old accounts may be cash-based, unaudited or full of owner items. Normalise several years, not only the last, to see the true trend.',
        '**The forecasts may not be neutral.** Managers of the firm supply most of the projections. A seller tends to be optimistic. In an impairment test, managers may also lean high to avoid a write-down. In a tax or divorce case they may lean low.',
        '**The interest of a controller is not the interest of a minority.** Pay, dividends and capital spending depend on who decides. The cash flows must match the holding being valued.',
        '**The capital structure may be about to change.** If a buyer will refinance the firm, FCFE based on today’s debt has little meaning. For this reason FCFF is usually preferred for private companies: it does not depend on the financing.'
      ] },
      { p: 'Uncertainty is often so wide that one forecast is not honest. Two ways to deal with it are common. One is to build **scenarios**, value each and weight them by probability. The other is to use one expected set of cash flows and put the remaining risk in the discount rate. Either is acceptable. Doing both for the same risk is double counting.' },
      { worked: { title: 'Worked example: scenario weighting for a start-up', setup: 'Quillon Sensing has a prototype and no sales. The analyst values it (thousands) under three outcomes, using a discount rate that contains no extra premium for failure.',
        steps: [
          'Product succeeds, probability 30%, value 90,000: contributes `0.30 × 90,000 = 27,000`',
          'Product finds a small niche, probability 45%, value 20,000: contributes `0.45 × 20,000 = 9,000`',
          'Product fails, probability 25%, patents sell for 2,000: contributes `0.25 × 2,000 = 500`',
          'Probability-weighted value: `27,000 + 9,000 + 500 = **36,500**`'
        ],
        answer: 'The expected value is 36,500 even though none of the three outcomes is worth that. The chance of failure is in the weights, so it must not also be in the discount rate.' } },
      { h3: 'Brackenfield’s cash flow next year' },
      { p: 'Brackenfield’s ratios, taken from its normalised accounts, are these. EBITDA is 16.7% of revenue. Depreciation and amortisation is 2.85% of revenue. Capital spending needs to be 3.6% of revenue, above depreciation because the firm is growing. Operating working capital is 15% of revenue, so it grows by 15% of any rise in revenue.' },
      { worked: { title: 'Worked example: FCFF for year 1 at 7% growth', setup: 'Last year’s revenue is 40,000 and the tax rate is 25%.',
        steps: [
          'Revenue: `40,000 × 1.07 = 42,800`',
          'EBIT margin: `16.7% − 2.85% = 13.85%`, so EBIT is `42,800 × 0.1385 = 5,927.8`',
          'NOPAT: `5,927.8 × 0.75 = 4,445.9`',
          'Add depreciation: `42,800 × 0.0285 = 1,219.8`',
          'Subtract capital spending: `42,800 × 0.036 = 1,540.8`',
          'Subtract extra working capital: `0.15 × (42,800 − 40,000) = 420.0`',
          'FCFF: `4,445.9 + 1,219.8 − 1,540.8 − 420.0 = **3,704.9**`'
        ],
        answer: 'Next year the operations should produce about 3,705 for all capital providers.' } },
      { tip: 'Growth is not free. If a forecast shows revenue rising with no capital spending above depreciation and no extra working capital, the cash flow is overstated.' },
      { key: 'Turn normalised NOPAT into FCFF by adding depreciation and subtracting capital spending and working capital growth; FCFF is usually preferred because a buyer may change the debt.' }
    ] },

    { id: 'discount-rate-factors', h: 'What has to change in the discount rate', los: [3], blocks: [
      { p: 'A discount rate for a listed company starts from things the market shows you: a beta, a bond yield, a market value of equity. A private company offers none of them. The cost of capital chapter in Corporate Finance builds the tools (peer betas, unlevering, synthetic ratings). Here we look at the points that need judgement when those tools are used in a valuation.' },
      { list: [
        '**Size premium.** Small firms are given a higher required return. The data come from the smallest listed companies, and many of those are small because they are in distress. A healthy small private firm should not automatically pay for their trouble, so the premium may need reducing.',
        '**Which model.** CAPM may be hard to defend for a small firm with no prospect of listing. The expanded CAPM and build-up methods in the next section are more usual.',
        '**Availability and cost of debt.** A private firm can usually borrow less and pays more, often against the owner’s personal guarantee. A higher share of costly equity raises the WACC.',
        '**Buyer or target.** A large acquirer may have a low cost of capital. That rate suits the acquirer’s own risk, not the target’s cash flows.',
        '**Projection risk.** Thin information makes the forecasts less certain, which may justify a higher rate. If managers are known to be too cautious, the case is weaker.',
        '**Life cycle stage.** Early-stage firms carry high company-specific risk that is hard to measure and changes as they mature. One constant rate may not fit.'
      ] },
      { h3: 'The acquirer’s rate is the wrong rate' },
      { p: 'The risk of a cash flow belongs to the cash flow, not to the person who buys it. If a safe utility with a 7% cost of capital buys a start-up, the start-up does not become safe. Discounting the target at the acquirer’s lower rate overstates its value and passes wealth to the seller.' },
      { worked: { title: 'Worked example: what the wrong rate costs', setup: 'A large group with a WACC of 10.0% looks at Brackenfield, whose own WACC is 12.9% (derived in the next section). Next year’s FCFF is 3,790.65 and grows at 3% for ever.',
        steps: [
          'At the target’s rate: `3,790.65 ÷ (0.129 − 0.03) = **38,289**`',
          'At the acquirer’s rate: `3,790.65 ÷ (0.100 − 0.03) = **54,152**`',
          'Overvaluation: `54,152 − 38,289 = 15,863`'
        ],
        answer: 'Using its own rate would lead the group to overpay by up to 15,863, or 41% of the correct value, with no synergy to show for it.' } },
      { eg: 'If a friend with an excellent credit record buys a lottery ticket, the ticket does not get better odds. The buyer’s quality does not pass into the thing bought.' },
      { h3: 'Which capital structure to use in the WACC' },
      { p: 'The weights should be the target or optimal structure for this kind of business, not the accident of today’s balance sheet. An owner who dislikes debt may have none. If the valuation is of a controlling stake, the buyer can change the structure, so an optimal structure fits. If it is of a minority stake, the holder cannot change it, so the actual structure is easier to defend.' },
      { trap: 'Watch for a risk charged twice. If the forecasts already assume the largest customer leaves, do not add a premium for customer concentration. If you will later take a discount for lack of marketability, do not also load illiquidity into the discount rate.' },
      { key: 'Match the rate to the target’s own risk, its realistic debt capacity and a sensible capital structure, never to the acquirer’s WACC, and charge for each risk once.' }
    ] },

    { id: 'required-return', h: 'Three models for the required return on equity', los: [4], blocks: [
      { p: 'Three models are compared here. They differ in which risks they charge for and in how much market evidence they need. The cost of capital chapter teaches how each premium is estimated, so this section compares the models and works out Brackenfield’s rate.' },
      { formula: 'r_e = r_f + β × ERP', name: 'CAPM', vars: [['r_f', 'risk-free rate'], ['β', 'beta from listed peers, relevered for the target’s structure'], ['ERP', 'equity risk premium']] },
      { formula: 'r_e = r_f + β × ERP + SP + SCRP', name: 'Expanded CAPM', vars: [['SP', 'small stock (size) premium'], ['SCRP', 'company-specific risk premium']] },
      { formula: 'r_e = r_f + ERP + IP + SP + SCRP', name: 'Build-up approach', vars: [['IP', 'industry risk premium, positive or negative'], ['SP, SCRP', 'size and company-specific premiums, as above']], where: 'There is no beta. The equity risk premium goes in whole, as if beta were 1.' },
      { table: { caption: 'The three models compared', head: ['Model', 'Best used when', 'Main weakness'], rows: [
        ['CAPM', 'The firm is large, could list or be bought by a listed company, and has good listed peers', 'Ignores size and company-specific risk; assumes a diversified investor'],
        ['Expanded CAPM', 'The firm is small but listed peers give a usable beta', 'The company-specific premium is a judgement'],
        ['Build-up', 'No good listed peers exist, so no beta can be borrowed', 'Rests on several judgemental premiums and has no measured beta']
      ] } },
      { h3: 'Brackenfield’s cost of equity' },
      { p: 'Three listed sensor makers serve as peers. Their betas reflect their own debt, so each is unlevered with `β_u = β_e ÷ [1 + (1 − t) × (D ÷ E)]`, averaged, and relevered for the structure we expect for Brackenfield: 25% debt and 75% equity, which is a debt-to-equity ratio of `25 ÷ 75 = 0.3333`. All tax rates are 25%.' },
      { table: { caption: 'Peer betas', head: ['Peer', 'Equity beta', '`D ÷ E`', 'Unlevered beta'], rows: [
        ['Aldgate Controls', '1.10', '0.30', '0.898'],
        ['Norrland Sensing', '1.25', '0.50', '0.909'],
        ['Tamsin Thermal', '1.02', '0.20', '0.887']
      ] } },
      { worked: { title: 'Worked example: the cost of equity by all three models', setup: 'Risk-free rate 4.2%, equity risk premium 5.0%, size premium 3.0%. The company-specific premium is 2.4%: 1.0% for dependence on Ingrid, 0.9% because one restaurant chain buys 22% of output, and 0.5% for a single factory. A data provider puts the industry premium at 0.6%.',
        steps: [
          'First unlevered beta: `1.10 ÷ (1 + 0.75 × 0.30) = 0.898`. The other two are found the same way',
          'Average: `(0.898 + 0.909 + 0.887) ÷ 3 = 0.898`',
          'Relever: `0.898 × (1 + 0.75 × 0.3333) = 1.12`',
          'CAPM: `4.2% + 1.12 × 5.0% = **9.8%**`',
          'Expanded CAPM: `9.8% + 3.0% + 2.4% = **15.2%**`',
          'Build-up: `4.2% + 5.0% + 0.6% + 3.0% + 2.4% = **15.2%**`'
        ],
        answer: 'CAPM alone would miss 5.4 points of size and company-specific risk. The other two agree because the industry premium of 0.6% says the same thing as a beta of 1.12: `(1.12 − 1) × 5.0% = 0.6%`. In practice they rarely match so exactly.' } },
      { worked: { title: 'Worked example: Brackenfield’s WACC', setup: 'Banks would lend to a firm like this at 8.0% before tax. Weights are 25% debt and 75% equity.',
        steps: [
          'After-tax cost of debt: `8.0% × (1 − 0.25) = 6.0%`',
          'WACC: `0.75 × 15.2% + 0.25 × 6.0% = 11.4% + 1.5% = **12.9%**`'
        ],
        answer: 'Brackenfield’s operations must earn 12.9% a year. This is the rate for every firm-level cash flow in the chapter.' } },
      { trap: 'Do not add an industry premium on top of a peer beta. The beta already says how the industry’s risk differs from the market’s. The industry premium belongs in the build-up, where there is no beta.' },
      { key: 'CAPM prices only market risk; the expanded CAPM adds size and company-specific premiums to a peer beta; the build-up drops beta and adds an industry premium instead.' }
    ] },

    { id: 'three-approaches', h: 'The three approaches in one picture', los: [6], blocks: [
      { p: 'Every private company method belongs to one of three families. The **income approach** values the cash the firm will produce. The **market approach** compares the firm with similar businesses that have a known price. The **asset-based approach** adds up what the firm owns and subtracts what it owes. The names are the same as for listed companies, but the methods inside each family have their own private company labels.' },
      { table: { caption: 'Approaches and the methods inside them', head: ['Approach', 'Methods', 'Based on'], rows: [
        ['Income', 'Free cash flow; capitalised cash flow; excess earnings', 'Present value of future cash or income'],
        ['Market', 'Guideline public company; guideline transactions; prior transaction', 'Prices paid for similar businesses, or for this one'],
        ['Asset-based', 'Adjusted net asset value', 'Fair values of assets less liabilities']
      ] } },
      { p: 'A careful valuer considers all three, uses those the facts support, and explains why any was left out. The approaches should give answers in the same neighbourhood once every input is on the same basis. When they do not, the gap is a message: a forecast is too hopeful, a peer is not really a peer, or a value includes control while another does not.' },
      { h3: 'What decides the choice' },
      { list: [
        '**Nature of operations and life cycle stage.** A start-up with uncertain prospects may only be measurable by its assets or by what investors paid last time. A growing firm suits a free cash flow model. A mature, stable firm suits a capitalised cash flow method or multiples.',
        '**Size.** Multiples from large listed companies should not be applied to a small firm without heavy adjustment. If the firms are too different, that method drops out.',
        '**Availability of data.** No comparable deals means no guideline transactions method, however suitable in principle.',
        '**Going concern or not.** A firm about to close is valued by what its assets will fetch.',
        '**Non-operating assets.** Spare cash, unused land and investments are valued on their own and added, whichever approach values the operations.'
      ] },
      { eg: 'You can price a house by the rent it would earn, by what similar houses on the street sold for, or by the cost of land and bricks. An estate agent looks at all three and leans on the one with the best evidence. A house with no similar sales nearby calls for the other two.' },
      { key: 'Income, market and asset-based approaches should all be considered; life cycle stage, size, data and going-concern status decide which ones carry weight.' }
    ] },

    { id: 'fcf-method', h: 'Income approach 1: the free cash flow method', los: [7], blocks: [
      { p: 'The **free cash flow method** is ordinary discounted cash flow. Forecast free cash flow for some years until growth settles, estimate a **terminal value** for everything after that, and discount both. Use it when near-term growth differs from long-term growth.' },
      { formula: 'V_0 = Σ_(t=1)^n FCFF_t ÷ (1 + WACC)^t + TV_n ÷ (1 + WACC)^n; TV_n = FCFF_(n+1) ÷ (WACC − g)', name: 'Free cash flow method with a constant-growth terminal value', vars: [['V_0', 'value of the operating firm today (debt plus equity)'], ['n', 'last year of the detailed forecast'], ['TV_n', 'terminal value at the end of year n'], ['g', 'growth for ever after year n']] },
      { p: 'Brackenfield’s revenue should grow 7%, 6%, 5% and 4% over the next four years as cold storage expands, then 3% a year. The margins and ratios stay as before. Year 5 is worked out only to start the terminal value.' },
      { table: { caption: 'Brackenfield’s forecast free cash flow ($ thousands)', head: ['Line', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'], rows: [
        ['Revenue growth', '7%', '6%', '5%', '4%', '3%'],
        ['Revenue', '42,800.0', '45,368.0', '47,636.4', '49,541.9', '51,028.1'],
        ['EBIT (13.85%)', '5,927.8', '6,283.5', '6,597.6', '6,861.5', '7,067.4'],
        ['NOPAT', '4,445.9', '4,712.6', '4,948.2', '5,146.2', '5,300.5'],
        ['Plus depreciation (2.85%)', '1,219.8', '1,293.0', '1,357.6', '1,411.9', '1,454.3'],
        ['Less capital spending (3.6%)', '−1,540.8', '−1,633.2', '−1,714.9', '−1,783.5', '−1,837.0'],
        ['Less extra working capital', '−420.0', '−385.2', '−340.3', '−285.8', '−222.9'],
        ['FCFF', '3,704.9', '3,987.1', '4,250.7', '4,488.8', '4,694.9']
      ] } },
      { worked: { title: 'Worked example: Brackenfield by the free cash flow method', setup: 'WACC 12.9%, long-term growth 3%. Unrounded figures are carried through, so the last digit may differ slightly if you use the rounded ones.',
        steps: [
          'Terminal value at year 4: `4,694.9 ÷ (0.129 − 0.03) = 47,423`',
          'Year 1: `3,704.9 ÷ 1.129 = 3,281.5`',
          'Year 2: `3,987.1 ÷ 1.129^2 = 3,128.1`',
          'Year 3: `4,250.7 ÷ 1.129^3 = 2,953.8`',
          'Year 4: `4,488.8 ÷ 1.129^4 = 2,762.8`',
          'Sum of the four years: `3,281.5 + 3,128.1 + 2,953.8 + 2,762.8 = 12,126`',
          'Present value of the terminal value: `47,423 ÷ 1.129^4 = 29,189`',
          'Value of operations: `12,126 + 29,189 = **41,315**`'
        ],
        answer: 'The operating business is worth about 41,315, that is $41.3 million, to a controlling owner who runs it normally. This is the value of the firm, before subtracting debt.' } },
      { fig: { type: 'timeline', title: 'The cash flows behind the value ($ thousands)', from: 0, to: 4, unit: 'Year', flows: [[1, '3,705', 'FCFF'], [2, '3,987', 'FCFF'], [3, '4,251', 'FCFF'], [4, '51,912', 'FCFF and terminal value']], note: 'Year 4 holds that year’s cash flow of 4,489 plus the terminal value of 47,423.' } },
      { h3: 'Check the terminal value' },
      { p: 'The terminal value supplies `29,189 ÷ 41,315 = 71%` of the total, so it deserves a test. Divide it by year 4 EBITDA of 8,273.5 (16.7% of 49,541.9): `47,423 ÷ 8,273.5 = 5.7` times. If similar private firms sell at around 6 times EBITDA, as ours do, that is reasonable.' },
      { trap: 'Some analysts take the terminal value from today’s market multiple of fast-growing listed peers. That multiple already pays for the growth in your forecast years. Applying it at year 4, when growth has slowed, counts the growth twice. Use a multiple that suits the slower, later firm, or use the constant-growth formula.' },
      { key: 'Forecast FCFF until growth settles, add a terminal value, discount at the target’s WACC, then test the terminal value with an implied multiple.' }
    ] },

    { id: 'ccm', h: 'Income approach 2: the capitalised cash flow method', los: [7], blocks: [
      { p: 'The **capitalised cash flow method** (CCM, also called the capitalised income method) is the shortcut for a firm that has already settled down. It assumes one growth rate for ever, so the whole forecast collapses into one division. It is the constant-growth model with free cash flow in place of dividends.' },
      { formula: 'V_f = FCFF_1 ÷ (WACC − g_f)', name: 'Capitalised cash flow method, firm value', vars: [['V_f', 'value of the operating firm'], ['FCFF_1', 'free cash flow to the firm over the next 12 months'], ['g_f', 'sustainable growth rate of FCFF']], where: 'The bottom, `WACC − g_f`, is called the capitalisation rate.' },
      { formula: 'V_e = FCFE_1 ÷ (r_e − g)', name: 'Capitalised cash flow method, equity value', vars: [['V_e', 'value of equity'], ['FCFE_1', 'free cash flow to equity over the next 12 months'], ['r_e', 'cost of equity'], ['g', 'sustainable growth rate of FCFE']] },
      { worked: { title: 'Worked example: Brackenfield by capitalised cash flow', setup: 'Assume growth of 3% a year from now on. WACC is 12.9%.',
        steps: [
          'Revenue next year: `40,000 × 1.03 = 41,200`',
          'NOPAT: `41,200 × 0.1385 × 0.75 = 4,279.65`',
          'Depreciation less capital spending: `41,200 × (0.0285 − 0.036) = −309.00`',
          'Extra working capital: `0.15 × 1,200 = 180.00`',
          'FCFF: `4,279.65 − 309.00 − 180.00 = 3,790.65`',
          'Capitalisation rate: `12.9% − 3.0% = 9.9%`',
          'Value of operations: `3,790.65 ÷ 0.099 = **38,289**`'
        ],
        answer: 'The CCM gives 38,289, about 3,000 below the free cash flow method, because it ignores the four years of faster growth.' } },
      { p: 'Notice something odd: next year’s FCFF is higher here (3,790.65) than in the detailed forecast (3,704.9), though growth is lower. Slower growth ties up only 180 of extra working capital, against 420. Faster growth costs cash now and pays later, so the firm is still worth more with it.' },
      { worked: { title: 'Worked example: valuing equity directly', setup: 'Ferncliff Joinery has a stable debt ratio, FCFE of 1,220 expected next year (thousands), a cost of equity of 15.2% and growth of 3%.',
        steps: [
          'Capitalisation rate for equity: `15.2% − 3.0% = 12.2%`',
          'Equity value: `1,220 ÷ 0.122 = **10,000**`'
        ],
        answer: 'Equity is worth 10,000 directly. No debt is subtracted, because FCFE is already after payments to lenders.' } },
      { h3: 'How sensitive is the answer?' },
      { p: 'One division gives an exact-looking number resting on a judgement. Suppose Brackenfield’s company-specific premium were 1 point higher or lower. With 75% equity, the WACC would move by 0.75 points. At 13.65% the value is `3,790.65 ÷ 0.1065 = 35,593`. At 12.15% it is `3,790.65 ÷ 0.0915 = 41,428`. One point of judgement moves value by 7% to 8%.' },
      { trap: 'Match the pairs. FCFF goes with WACC and gives the firm; FCFE goes with the cost of equity and gives equity. And check the timing: the formula needs next year’s cash flow. If you are given last year’s, multiply by `1 + g` first.' },
      { tip: 'The CCM suits a mature firm with steady growth, or a small one whose owner gives you no projections. If growth will clearly change, use the free cash flow method.' },
      { key: 'The capitalised cash flow method divides next year’s normal free cash flow by the required return less growth, and it fits only when growth is already stable.' }
    ] },

    { id: 'eem', h: 'Income approach 3: the excess earnings method', los: [7], blocks: [
      { p: 'The **excess earnings method** (EEM) asks which part of the profit comes from things you can touch. Working capital and fixed assets each deserve a fair return. Whatever profit is left over must come from things you cannot touch: the brand, customer relationships, know-how, trained staff. Value that leftover income, then add everything up.' },
      { p: 'The thinking is the same as residual income: a charge for capital used, then a value for what is earned beyond the charge. The difference is that each type of asset gets its own required return, according to its risk.' },
      { list: [
        '**Working capital** gets the lowest rate. It is liquid, turns over quickly and is easy to borrow against.',
        '**Fixed assets** get a middle rate. They last longer and are harder to sell, but lenders accept them as security.',
        '**Intangible assets** get the highest rate. They are uncertain, hard to sell alone and rarely accepted by lenders.'
      ] },
      { formula: 'RI = E_norm − r_WC × WC − r_FA × FA', name: 'Residual income to intangible assets', vars: [['E_norm', 'normalised earnings of the firm (here, NOPAT)'], ['WC, FA', 'fair values of working capital and of fixed assets'], ['r_WC, r_FA', 'required returns on each']] },
      { formula: 'V_f = WC + FA + RI × (1 + g) ÷ (r_IA − g)', name: 'Excess earnings method, firm value', vars: [['r_IA', 'required return on intangible assets'], ['g', 'long-term growth of residual income']] },
      { worked: { title: 'Worked example: Brackenfield by excess earnings', setup: 'Normalised NOPAT is 4,155. Working capital has a fair value of 6,000 and operating fixed assets 12,000. Required returns are 6% on working capital, 10% on fixed assets and 18% on intangibles. Residual income grows 3% a year.',
        steps: [
          'Charge for working capital: `6,000 × 6% = 360`',
          'Charge for fixed assets: `12,000 × 10% = 1,200`',
          'Residual income: `4,155 − 360 − 1,200 = 2,595`',
          'Next year’s residual income: `2,595 × 1.03 = 2,672.85`',
          'Value of intangibles: `2,672.85 ÷ (0.18 − 0.03) = 17,819`',
          'Value of operations: `6,000 + 12,000 + 17,819 = **35,819**`'
        ],
        answer: 'The operations are worth 35,819, and about half of that is intangible. None of that part appears on the balance sheet.' } },
      { h3: 'A useful cross-check on the rates' },
      { p: 'The three rates should fit with the WACC, since all the assets together are the firm. Weight each rate by its value: `(360 + 1,200 + 0.18 × 17,819) ÷ 35,819 = 13.3%`. That is close to the WACC of 12.9%, so the rates are consistent. It is a little higher, which is one reason the EEM value is a little below the CCM’s. If the blended figure were 9% or 20%, at least one rate would be wrong.' },
      { p: 'The EEM is mainly used for small businesses when other methods are not workable, and to put a value on intangible assets for accounting after an acquisition. Its weakness is plain: the separate returns on working capital, fixed assets and intangibles cannot be observed, so the result rests on judgement.' },
      { trap: 'Residual income is based on the latest year here, so grow it once before dividing. Leaving out the `(1 + g)` gives `2,595 ÷ 0.15 = 17,300`, which is too low. If a question gives next year’s earnings, do not grow them again.' },
      { eg: 'Two cafés have the same ovens and the same tables. One earns twice as much. Pay each a fair return on the ovens and tables, and the extra belongs to the recipe, the name over the door and the staff people come back to see.' },
      { key: 'The excess earnings method charges earnings for working capital and fixed assets, capitalises what is left as intangible value, and adds the three pieces.' }
    ] },

    { id: 'levels-control', h: 'Levels of value and the price of control', los: [5], blocks: [
      { p: 'Before using market prices we must sort out a question that trips many candidates: value of **what**? One share of the same firm can have several correct values at once, depending on the rights that come with it. These are the **levels of value**.' },
      { fig: { type: 'flow', title: 'The levels of value, from highest to lowest', steps: [['Investment value', 'Control plus one buyer’s synergies'], ['Control value', 'Run the firm as a typical buyer would'], ['Marketable minority', 'A small stake that trades freely'], ['Non-marketable minority', 'A small stake that is hard to sell']] } },
      { p: 'A holder with **control** can choose managers, set pay, decide dividends, change the debt, sell assets and sell the whole company. A **minority** (non-controlling) holder can do none of this and must accept what the controller decides. Control is worth paying for when a new controller could run the firm better or take a larger share of the benefits.' },
      { def: ['Control premium', 'The extra amount, as a percentage of the marketable minority value, that a buyer pays for a controlling interest.'] },
      { def: ['Discount for lack of control (DLOC)', 'The percentage taken off a pro rata share of the control value because the holder cannot direct the company.'] },
      { formula: 'DLOC = 1 − 1 ÷ (1 + Control premium)', name: 'Turning a control premium into a discount', vars: [['Control premium', 'premium over the minority price, as a decimal']], where: 'The two measure the same gap from opposite ends, so the percentages differ.' },
      { eg: 'A coat goes up from 100 to 125, a rise of 25%. To bring it back to 100 you cut 25 from 125, which is only 20%. Control premium and DLOC work the same way: a 25% premium is a 20% discount.' },
      { h3: 'Estimating the control premium' },
      { p: 'The evidence comes from takeovers of listed companies. Compare the price paid for control with the market price before the news leaked out. That is a control price over a marketable minority price. Three cautions apply. Part of the premium often pays for **synergies**, not control. The pre-deal price may already have risen on rumours, or may have been depressed. And premiums vary with the industry and the mood of the market.' },
      { worked: { title: 'Worked example: the control premium for Brackenfield', setup: 'Listed sensor and controls companies were recently taken over at an average of 28% above their undisturbed share prices. Deal documents suggest that 12 points of this paid for synergies.',
        steps: [
          'Premium for control alone: `28% − 12% = 16%` on equity',
          'Matching discount: `DLOC = 1 − 1 ÷ 1.16 = **13.79%**`'
        ],
        answer: 'A share in a controlling block is worth 16% more than a freely traded minority share; seen from the top, the minority share is worth 13.79% less.' } },
      { h3: 'From an equity premium to a firm-level premium' },
      { p: 'Takeover premiums are quoted on the **share price**, so they apply to equity. Multiples such as EV/EBITDA value the whole firm, debt included. Lenders do not receive a premium when control changes. So the premium must be scaled down by the share of equity in the capital before it is applied to a firm value.' },
      { formula: 'CP_firm = CP_equity × E ÷ (D + E)', name: 'Control premium on firm value', vars: [['CP_equity', 'premium paid on the share price'], ['E ÷ (D + E)', 'equity as a share of total capital']] },
      { p: 'With 75% equity, a 16% premium on equity is `16% × 0.75 = 12%` on the value of the firm. Using the full 16% would overstate control by a third.' },
      { h3: 'Which method gives which level' },
      { table: { caption: 'Level of value each method gives before any adjustment', head: ['Method', 'Usual level', 'DLOC needed for a minority stake?'], rows: [
        ['Free cash flow or capitalised cash flow, control cash flows', 'Control', 'Yes'],
        ['The same, with minority cash flows', 'Minority', 'No, it would count twice'],
        ['Excess earnings', 'Control', 'Yes'],
        ['Guideline public company', 'Marketable minority', 'No; add a control premium to value control'],
        ['Guideline transactions', 'Control', 'Yes'],
        ['Prior transaction', 'Whatever was sold', 'Usually no: often a minority stake'],
        ['Adjusted net asset value', 'Control', 'Yes']
      ] } },
      { p: 'The income methods depend on the cash flows. **Control cash flows** use market pay for the owner and a sensible capital structure, because a controller could bring those about. **Minority cash flows** leave the owner’s excess pay in place, because a minority holder cannot stop it.' },
      { worked: { title: 'Worked example: what Ingrid’s arrangements cost the minority', setup: 'Four of Brackenfield’s adjustments are choices only the controller can change: her pay (+900), family costs (+180), the relative on the payroll (+90) and the below-market rent (−180). The lawsuit and the lake house are normalised for everyone.',
        steps: [
          'Net pre-tax cost to the firm: `900 + 180 + 90 − 180 = 990`',
          'After tax: `990 × 0.75 = 742.5`',
          'Capitalised at 12.9% with 3% growth: `742.5 × 1.03 ÷ 0.099 = **7,725**`'
        ],
        answer: 'If nothing changes, all shareholders together lose 7,725 of value to Ingrid’s arrangements. A minority valuation can show this by lower cash flows or by a DLOC, never by both.' } },
      { trap: 'Apply a DLOC to a guideline public company value and you discount for lack of control twice. Listed share prices are already minority prices.' },
      { key: 'Know the level each method gives; `DLOC = 1 − 1 ÷ (1 + CP)`, and scale an equity control premium by the equity weight before applying it to the whole firm.' }
    ] },

    { id: 'gpcm', h: 'Market approach 1: the guideline public company method', los: [8, 5], blocks: [
      { p: 'The **guideline public company method** (GPCM) values a private firm from the multiples of similar listed companies. The mechanics are those of the multiples chapter. What is new is the size of the adjustments: a small private company is rarely as safe or as fast-growing as the listed peers.' },
      { p: 'The multiple most used is **MVIC/EBITDA**. MVIC means **market value of invested capital**, the market value of debt plus equity. It is preferred to P/E because private firms have unusual debt levels, and it is close to EV/EBITDA except that it does not subtract cash. For very small firms, revenue or owner earnings multiples are common. For financial firms, price to book is common.' },
      { list: [
        '**Step 1.** Find listed companies with similar products, customers and risks, and calculate their multiples.',
        '**Step 2.** Adjust the average multiple for differences in risk and growth.',
        '**Step 3.** Multiply by the target’s **normalised** measure.',
        '**Step 4.** Add a control premium if a controlling stake is being valued.',
        '**Step 5.** Subtract debt, and add non-operating assets, to reach equity.'
      ] },
      { worked: { title: 'Worked example: Brackenfield by guideline public companies', setup: 'The three listed peers trade at 8.6, 7.9 and 7.5 times EBITDA. The analyst takes off 20% for Brackenfield’s smaller size and higher risk and 10% for slower growth.',
        steps: [
          'Average peer multiple: `(8.6 + 7.9 + 7.5) ÷ 3 = 8.0` times',
          'Adjusted multiple: `8.0 × (1 − 0.20 − 0.10) = 5.6` times',
          'Marketable minority value of the firm: `5.6 × 6,680 = 37,408`',
          'Control premium on the firm: `16% × 0.75 = 12%`',
          'Control value of the firm: `37,408 × 1.12 = **41,897**`'
        ],
        answer: 'On a control basis the operations are worth 41,897, close to the free cash flow answer of 41,315.' } },
      { trap: 'Use the normalised EBITDA. On the reported 5,400 the first value would have been `5.6 × 5,400 = 30,240`, which is 7,168 too low before control is even considered.' },
      { p: 'Why not simply apply 8.0 times? Think of what sits behind a multiple: a higher required return lowers it and higher growth raises it. Brackenfield’s 15.2% cost of equity is far above the 9.8% that CAPM gives for the same industry risk. Applying a listed multiple without adjustment would pretend that gap does not exist.' },
      { table: { caption: 'Strengths and weaknesses of the guideline public company method', head: ['Strengths', 'Weaknesses'], rows: [
        ['Large pool of possible peers', 'Few listed firms are truly comparable to a small private one'],
        ['Detailed, audited data on each peer', 'Risk and growth adjustments are subjective'],
        ['Prices are current and set by many investors', 'The control premium is a further judgement'],
        ['Works for minority stakes with little change', 'Moves with market mood, which may not suit a long-term value']
      ] } },
      { key: 'Adjust listed multiples for risk and growth, apply them to normalised earnings, and add a control premium, scaled for debt, only when control is being valued.' }
    ] },

    { id: 'gtm', h: 'Market approach 2: the guideline transactions method', los: [8], blocks: [
      { p: 'The **guideline transactions method** (GTM) uses the multiples paid when whole companies, listed or private, were bought. It is the most direct evidence for the price of a controlling stake. Since each price already includes control, **no control premium is added**.' },
      { p: 'The price in a headline is seldom the clean price of a business. Check these points for every deal.' },
      { list: [
        '**Synergies.** A strategic buyer may have paid for savings only it can make. For fair market value, remove them.',
        '**Contingent consideration.** An **earnout** pays the seller more if targets are met. It is worth its probability-weighted present value, not its full amount.',
        '**Consideration that is not cash.** Payment in the buyer’s shares is only as good as those shares were worth at the time.',
        '**Availability of deals.** Few may be recent and similar, and private deal data may be thin or wrong.',
        '**Changes since the deal.** If market multiples have moved, an old price needs updating.'
      ] },
      { worked: { title: 'Worked example: cleaning up one deal', setup: 'Orrell Probes, with EBITDA of 4,000, was bought for a headline 36,800: 28,800 in cash now and an earnout of 8,000 due in two years. The analyst puts the chance of payment at 45% and discounts it at 15%. The buyer was a competitor; about 5,500 of the price paid for its own synergies.',
        steps: [
          'Headline multiple: `36,800 ÷ 4,000 = 9.2` times',
          'Value of the earnout: `0.45 × 8,000 ÷ 1.15^2 = 2,722`',
          'Real price: `28,800 + 2,722 = 31,522`, which is `31,522 ÷ 4,000 = 7.9` times',
          'Take out synergies: `31,522 − 5,500 = 26,022`',
          'Clean multiple: `26,022 ÷ 4,000 = **6.5**` times'
        ],
        answer: 'A price that looked like 9.2 times was really 6.5 times for the stand-alone business. Copying the headline would have inflated every value based on it.' } },
      { worked: { title: 'Worked example: Brackenfield by guideline transactions', setup: 'Two other private sensor makers were sold to financial buyers at 6.1 and 6.6 times EBITDA. Since the three deals closed, sector multiples have slipped by about 5%.',
        steps: [
          'Average clean multiple: `(6.1 + 6.6 + 6.5) ÷ 3 = 6.4` times',
          'Update for the market: `6.4 × 0.95 = 6.08` times',
          'Value of the firm: `6.08 × 6,680 = **40,614**`'
        ],
        answer: 'The operations are worth 40,614 on a control basis, with no premium added. The sellers were similar in size and also private, so no size adjustment was needed either.' } },
      { table: { caption: 'Guideline public companies against guideline transactions', head: ['Point', 'Guideline public company', 'Guideline transactions'], rows: [
        ['Price observed', 'Daily trades in small stakes', 'Purchase of a whole company'],
        ['Level of value', 'Marketable minority', 'Control'],
        ['Control premium', 'Add it if valuing control', 'Do not add it'],
        ['Main strength', 'Plentiful, current data', 'Closest evidence for a sale'],
        ['Main weakness', 'Peers are larger and safer', 'Few deals, poor detail, buyer-specific prices']
      ] } },
      { trap: 'A question may give you deal multiples and a control premium together. The premium is there to tempt you. If the multiples come from acquisitions of control, leave it out.' },
      { key: 'Transaction multiples already include control; strip out synergies, value earnouts at their expected present value, and update for market changes.' }
    ] },

    { id: 'prior-transactions', h: 'Market approach 3: the prior transaction method', los: [8], blocks: [
      { p: 'The **prior transaction method** (PTM) looks at past sales of shares in the **same** company. Nothing could be more comparable. The price can be used directly, or turned into a multiple and applied to today’s earnings.' },
      { p: 'Three questions decide whether the price can be trusted. Was the deal at **arm’s length**, or a favour between friends or relatives? What **level of value** did it represent, since most such sales are small stakes that cannot be traded? And how much has changed **since**, in the company and in the market?' },
      { p: 'The method carries most weight when valuing a small, illiquid stake, because that is usually what was sold. It is weak evidence for the whole company. For young companies raising money in rounds, the last round’s price is often the starting point, but new investors commonly get special rights, such as being repaid first. Their price per share is then not the price of an ordinary share.' },
      { worked: { title: 'Worked example: an earlier sale of Brackenfield shares', setup: 'Fourteen months ago the engineer bought 30,000 shares from Ingrid’s brother for $20.40 each, after both took separate advice. Since then normalised EBITDA has risen 10% and sector multiples are 5% higher than at that date.',
        steps: [
          'Adjust for the growth in earnings: `20.40 × 1.10 = 22.44`',
          'Adjust for the market: `22.44 × 1.05 = 23.56`'
        ],
        answer: 'A small, hard-to-sell stake is worth about **$23.56** a share today on this evidence. It is already a non-marketable minority price, so it takes no DLOC and no DLOM.' } },
      { p: 'The adjustment is rough. It moves the share price in line with the value of the firm, although debt makes equity move a little more than the firm does. For a cross-check that is acceptable, as long as the report says so.' },
      { table: { caption: 'Strengths and weaknesses of the prior transaction method', head: ['Strengths', 'Weaknesses'], rows: [
        ['Same company, so no question of comparability', 'Often only one deal, or none'],
        ['Reflects real terms for a real stake', 'The motives of buyer and seller may be unknown'],
        ['Good for minority stakes', 'Goes stale quickly; poor evidence for control']
      ] } },
      { trap: 'Do not multiply a price for 3% of the shares by all the shares and call it the value of the company. The price holds discounts for lack of control and marketability that a buyer of the whole firm would not receive.' },
      { key: 'A prior arm’s length sale in the same company is strong evidence for a similar small stake, once updated for growth, market moves and any special rights.' }
    ] },

    { id: 'asset-based', h: 'The asset-based approach', los: [6], blocks: [
      { p: 'The **asset-based approach** says that a company is worth the fair value of its assets less the fair value of its liabilities. Its logic is **substitution**: nobody should pay more for a business than it would cost to assemble the same assets. It is also called the cost approach.' },
      { formula: 'V_e = FV_assets − FV_liabilities', name: 'Adjusted net asset value', vars: [['FV_assets', 'fair value of every asset, on or off the balance sheet'], ['FV_liabilities', 'fair value of every liability, including those not recorded']] },
      { p: 'Book values are only the starting point. Land may be carried at an old cost, inventory may be stale, and patents and customer lists built inside the firm usually do not appear at all. Each is restated.' },
      { table: { caption: 'Brackenfield’s balance sheet, restated ($ thousands)', head: ['Item', 'Book value', 'Fair value', 'Reason'], rows: [
        ['Net working capital', '6,300', '6,000', 'Old stock written down by 300'],
        ['Operating fixed assets', '8,200', '12,000', 'Machines and land appraised'],
        ['Lake house', '800', '900', 'Local sale prices'],
        ['Patents and customer list', '0', '3,500', 'Built internally, never recorded'],
        ['Debt', '−5,000', '−5,000', 'Rate is close to market'],
        ['Equity', '10,300', '17,400', '']
      ] } },
      { worked: { title: 'Worked example: adjusted net asset value', setup: 'Use the fair value column.',
        steps: [
          'Assets, net of operating payables: `6,000 + 12,000 + 900 + 3,500 = 22,400`',
          'Less debt: `22,400 − 5,000 = **17,400**`'
        ],
        answer: 'Equity is worth 17,400 on this approach, well above book value of 10,300 but less than half of what the income and market approaches will show. The rest is value from the assets working together: goodwill.' } },
      { p: 'For a profitable going concern the asset approach therefore gives a floor, and is rarely the main method. It is the right choice for firms whose value is their assets.' },
      { list: [
        '**Holding and investment companies**, where the assets are property or securities that can each be priced.',
        '**Banks and finance companies**, whose loans and securities are close to market value.',
        '**Natural resource firms**, whose reserves can be valued one by one.',
        '**Very young or very small firms** with no profits and few intangibles.',
        '**Firms that earn too little**, or are about to close, where assets are worth more sold than used.'
      ] },
      { h3: 'When the firm will not go on' },
      { p: 'A **going concern** value assumes the business carries on. A **liquidation value** assumes it stops and the assets are sold. In an **orderly liquidation** the seller has time to find buyers. In a **forced liquidation** the sale is rushed and prices are lower. Closing costs come off in either case.' },
      { worked: { title: 'Worked example: Brackenfield’s liquidation value', setup: 'Working capital of 6,000 is made up of cash 1,000, receivables 5,000, inventory 4,600 and payables of 4,600. In a quick sale, receivables fetch 90%, inventory 50%, fixed assets 55%, the lake house 90%, and the patents 1,200. Closing costs are 1,500.',
        steps: [
          'Cash and receivables: `1,000 + 5,000 × 0.90 = 5,500`',
          'Inventory: `4,600 × 0.50 = 2,300`',
          'Fixed assets: `12,000 × 0.55 = 6,600`',
          'Lake house and patents: `900 × 0.90 + 1,200 = 2,010`',
          'Total raised: `5,500 + 2,300 + 6,600 + 2,010 = 16,410`',
          'Less payables, debt and closing costs: `16,410 − 4,600 − 5,000 − 1,500 = **5,310**`'
        ],
        answer: 'Shareholders would get 5,310 from a rushed closure, against 17,400 with the same assets in use at fair value. Closing a healthy firm destroys most of its worth.' } },
      { p: 'The approach gives a control value, because only a controller can sell the assets or decide to close. A minority holder would face a DLOC and a DLOM on top.' },
      { trap: 'Do not mix the premises. If the income approach assumes a going concern, a liquidation figure does not belong in the same weighted average.' },
      { key: 'Asset-based value is restated assets less liabilities: a floor for a profitable firm, and the main method for asset holders, some financial and resource firms, and firms about to close.' }
    ] },

    { id: 'dlom', h: 'The discount for lack of marketability', los: [5], blocks: [
      { p: 'A listed share can be turned into cash within days at a known price. A private share may take a year to sell, if a buyer appears at all. The holder carries the risk that the value falls while they wait and that they cannot reach the money when they need it. Buyers pay less for that.' },
      { def: ['Discount for lack of marketability (DLOM)', 'The percentage taken off the value of an ownership interest to reflect the absence of a ready market in which to sell it.'] },
      { p: 'Lack of control and lack of marketability are different, but linked. A controller can sell the whole firm, list it or pay large dividends, so a controlling stake has a way to reach cash. A minority holder has none of those routes, so the DLOM on a minority stake is usually larger. Whether a controlling stake deserves any DLOM is debated.' },
      { h3: 'What makes the discount larger or smaller' },
      { table: { caption: 'Drivers of the DLOM', head: ['Factor', 'Larger discount', 'Smaller discount'], rows: [
        ['Prospect of a sale or listing', 'None in sight', 'Soon'],
        ['Dividends', 'None paid', 'High and regular'],
        ['Risk of the business', 'High or hard to measure', 'Low'],
        ['Restrictions on transfer', 'Tight', 'Few or none'],
        ['Pool of buyers', 'Small', 'Large'],
        ['Quality of information', 'Thin', 'Full accounts available']
      ] } },
      { h3: 'Evidence 1: restricted stock' },
      { p: 'Some listed companies issue **restricted stock**: shares the same as the listed ones, except that they may not be sold in the public market for a set time. They are sold privately for less than the market price. The gap is a price for not being able to sell.' },
      { p: 'The strength is that everything else is equal. The weaknesses are that the restriction ends on a known date, and that required holding periods in the United States have been shortened over the years, so newer discounts tend to be smaller. A private share has no such date, so its discount should be larger.' },
      { h3: 'Evidence 2: sales before an IPO' },
      { p: '**Pre-IPO studies** compare the price of private share sales with the price at the listing that followed. The discounts found are often large. The weakness is that the firm usually became safer and more valuable in between. Part of the gap is therefore progress, not marketability. The sample also includes only firms that managed to list.' },
      { h3: 'Evidence 3: the cost of a put option' },
      { p: 'If you owned a put option to sell your share at today’s value, you would be protected while you wait. So the price of an at-the-money put, as a share of the stock value, is one estimate of the DLOM. You need two judgements: how long until the holder can sell, and how volatile the shares are. Volatility usually comes from similar listed companies.' },
      { formula: 'DLOM ≈ Put price ÷ Share value', name: 'Put option estimate of the DLOM', vars: [['Put price', 'cost of an at-the-money put lasting until the expected sale date'], ['Share value', 'marketable value of the share']] },
      { worked: { title: 'Worked example: a put-based DLOM for Brackenfield', setup: 'No sale is expected for two years. Similar firms have volatility of 45%, and the risk-free rate is 4.2%, continuously compounded. Price a two-year at-the-money put with Black-Scholes-Merton, setting the share value and strike at 1.',
        steps: [
          '`d₁ = (0.042 + 0.45^2 ÷ 2) × 2 ÷ (0.45 × √(2)) = 0.4502`',
          '`d₂ = 0.4502 − 0.45 × √(2) = −0.1862`',
          'From the normal distribution: `N(−d₂) = 0.5739` and `N(−d₁) = 0.3263`',
          'Discount factor: `e^(−0.042 × 2) = 0.9194`',
          'Put: `0.9194 × 0.5739 − 0.3263 = **0.201**`'
        ],
        answer: 'The put costs about 20% of the share value, which suggests a DLOM near 20%. A longer wait or higher volatility would raise it.' } },
      { p: 'The strength of this method is that it uses the risk of the actual company. The weakness is that a put does not provide marketability. It protects against a fall and leaves the holder free to gain from a rise, and the shares are still hard to sell.' },
      { p: 'For the 10% stake in Brackenfield, the analyst puts the evidence together. The put suggests 20%. Restricted stock evidence is of the same order, but this holding has no known end date, pays no dividend, and must be offered to the family first. Settling a little higher, the analyst uses a **DLOM of 25%** and records the reasons.' },
      { h3: 'Other discounts' },
      { list: [
        '**Key person discount.** Applied when the firm depends on one individual, unless the forecast or the discount rate already allows for it.',
        '**Portfolio discount.** Applied when a company holds unrelated businesses that a buyer would not want together.',
        '**Non-voting shares.** Often worth slightly less than voting shares, mainly when the vote could decide something.'
      ] },
      { trap: 'Brackenfield’s cost of equity already carries 1.0% for its dependence on Ingrid. Taking a key person discount as well would charge for the same risk twice.' },
      { key: 'The DLOM is estimated from restricted stock, pre-IPO sales and put option prices, and it grows with the expected wait, the risk and the restrictions, and shrinks with dividends.' }
    ] },

    { id: 'combining-discounts', h: 'Combining the discounts', los: [5], blocks: [
      { p: 'A small stake in a private company often needs both discounts. They are applied **one after the other**, not added together. First take the control value down to a marketable minority value with the DLOC. Then take that down to a non-marketable minority value with the DLOM. The second discount works on what the first has left.' },
      { formula: 'V_stake = V_control × w × (1 − DLOC) × (1 − DLOM)', name: 'Value of a non-marketable minority stake', vars: [['V_control', 'value of 100% of the equity on a control basis'], ['w', 'fraction of the shares held']] },
      { formula: 'Total discount = 1 − (1 − DLOC) × (1 − DLOM)', name: 'Combined discount', vars: [['DLOC, DLOM', 'the two discounts as decimals']] },
      { worked: { title: 'Worked example: both discounts together', setup: 'Use Brackenfield’s DLOC of 13.79% and DLOM of 25%.',
        steps: [
          'Left after the DLOC: `1 − 0.1379 = 0.8621`',
          'Left after the DLOM: `0.8621 × 0.75 = 0.6466`',
          'Combined discount: `1 − 0.6466 = **35.34%**`'
        ],
        answer: 'The stake is worth 35.34% less than its simple share of the whole company. Adding the two rates would give 38.79%, which is too much.' } },
      { eg: 'A shop takes 20% off a jacket, then a further 10% at the till. On a price of 100 you pay `100 × 0.80 × 0.90 = 72`, not 70. The second cut applies to the reduced price.' },
      { h3: 'Which discounts apply? Match the start to the finish' },
      { p: 'Compare the level your method produced with the level of the interest you must value. Adjust only for the steps in between.' },
      { table: { caption: 'Which adjustment to make', head: ['Starting point', 'Valuing 100% or control', 'Valuing a private minority stake'], rows: [
        ['Control value (deals, control cash flows, assets)', 'Nothing for control', 'DLOC, then DLOM'],
        ['Marketable minority value (listed multiples)', 'Add a control premium', 'DLOM only'],
        ['Minority cash flows', 'Rework the cash flows', 'DLOM only'],
        ['Past sale of a private minority stake', 'Poor evidence', 'Nothing']
      ] } },
      { p: 'Three facts can change the size of these discounts. A 50% holding can block decisions without controlling them. Some laws give a minority of a certain size a veto over major steps. And a small stake can matter if it can join with another to make a majority. Each narrows the gap from control. The definition of value matters too: a court may order that no discount applies.' },
      { trap: 'Order does not change the answer, since `0.8621 × 0.75` is the same as `0.75 × 0.8621`. Adding does. Any answer choice equal to the simple sum of the two discounts is the planted mistake.' },
      { key: 'Apply DLOC and DLOM one after the other, `1 − (1 − DLOC) × (1 − DLOM)`, and only for the steps between the level you start from and the interest you are valuing.' }
    ] },

    { id: 'life-cycle-choice', h: 'Choosing the approach by life cycle', los: [6, 8], blocks: [
      { p: 'Now that every method has been worked, the choice between them is easier to reason about. Ask what evidence of value the company can offer at its age. The answer changes as it grows, matures and declines.' },
      { fig: { type: 'flow', title: 'The main evidence of value at each stage', steps: [['Start-up', 'Asset cost, last funding round, scenarios'], ['Growth', 'Free cash flow method, with multiples as a check'], ['Maturity', 'Capitalised cash flow and market multiples'], ['Decline', 'Asset values, then liquidation value']] } },
      { table: { caption: 'Methods matched to situations', head: ['Situation', 'Lead method', 'Why the others are weaker'], rows: [
        ['Pre-revenue start-up', 'Prior funding round, asset cost, weighted scenarios', 'No earnings to capitalise or multiply'],
        ['Fast growth, reaching profit', 'Free cash flow', 'One constant growth rate is wrong'],
        ['Mature and steady', 'Capitalised cash flow, transactions', 'A detailed forecast adds little'],
        ['Small firm with valuable intangibles and few peers', 'Excess earnings', 'No comparable deals or companies'],
        ['Large firm close to listing', 'Guideline public companies', 'Listed peers really are comparable'],
        ['Whole company up for sale', 'Guideline transactions and free cash flow', 'Minority prices need a premium'],
        ['Holding company', 'Adjusted net asset value', 'Income only reflects the assets held'],
        ['Failing firm', 'Liquidation value', 'It is no longer a going concern']
      ] } },
      { p: 'Brackenfield is between growth and maturity, is profitable, has listed peers and has relevant private deals. The free cash flow and transactions methods should lead. Listed companies support them. The CCM and EEM serve as checks, and the asset value as a floor.' },
      { eg: 'You judge a sapling by what it cost to plant, a young orchard by the harvests to come, a mature orchard by its steady crop, and a dead one by the price of the timber.' },
      { tip: 'In a vignette, look for one phrase that decides the case: "no sales yet", "stable for a decade", "no comparable deals", "is expected to cease trading". It normally rules out all but one of the options.' },
      { key: 'Early firms lean on assets, funding rounds and scenarios, growing firms on free cash flow, mature firms on capitalised cash flow and multiples, and failing firms on liquidation value.' }
    ] },

    { id: 'full-case', h: 'Full case: valuing and reconciling Brackenfield', los: [1, 5, 6, 7, 8], blocks: [
      { p: 'It is time to finish the job. Ingrid is thinking of selling, and her engineer, who is planning his estate, needs a value for his 10% holding. There are two questions. What is 100% of the equity worth to a typical buyer? What is a 10% stake worth? The definition of value is fair market value, and the firm is a going concern.' },
      { h3: 'Step 1: put every result on the same basis' },
      { p: 'All the figures below are for the operating firm, on a control basis, before debt and without the lake house. The asset figure uses working capital, fixed assets and identified intangibles: `6,000 + 12,000 + 3,500 = 21,500`.' },
      { table: { caption: 'Value of Brackenfield’s operations by each method ($ thousands)', head: ['Approach', 'Method', 'Value', 'Times EBITDA', 'Weight'], rows: [
        ['Income', 'Free cash flow', '41,315', '6.2', '50%'],
        ['Income', 'Capitalised cash flow', '38,289', '5.7', 'Check'],
        ['Income', 'Excess earnings', '35,819', '5.4', 'Check'],
        ['Market', 'Guideline public company', '41,897', '6.3', '20%'],
        ['Market', 'Guideline transactions', '40,614', '6.1', '30%'],
        ['Asset-based', 'Adjusted net assets', '21,500', '3.2', 'Floor']
      ] } },
      { fig: { type: 'bars', title: 'Six methods, one business: value of operations ($ thousands)', items: [['Free cash flow', 41315], ['Capitalised cash flow', 38289], ['Excess earnings', 35819], ['Guideline public company', 41897], ['Guideline transactions', 40614], ['Adjusted net assets', 21500]], note: 'All on a control basis, before subtracting debt.' } },
      { h3: 'Step 2: explain the gaps' },
      { list: [
        '**Capitalised cash flow is lower** because it assumes 3% growth at once and misses four faster years. The gap is understood, so the method is not weighted.',
        '**Excess earnings is lowest of the going-concern methods.** Its three required returns average 13.3%, above the WACC, and it also misses the faster years.',
        '**Guideline public companies is highest**, but it rests on two large judgements: the 30% cut to the multiple and the 12% premium. It gets the smallest of the three weights.',
        '**Adjusted net assets is far lower**, because it leaves out goodwill. It confirms that nobody should sell for less.'
      ] },
      { p: 'The weights are a judgement about the quality of evidence, and the report must defend them. A plain average of all six would be wrong: it would drag the answer towards a method that does not measure the whole business.' },
      { h3: 'Step 3: from the firm to the equity' },
      { worked: { title: 'Worked example: 100% of Brackenfield’s equity', setup: 'Weights: free cash flow 50%, guideline transactions 30%, guideline public companies 20%. Debt is 5,000 at market value. The lake house is worth 900.',
        steps: [
          'Free cash flow: `0.50 × 41,315 = 20,657.5`',
          'Guideline transactions: `0.30 × 40,614 = 12,184.2`',
          'Guideline public companies: `0.20 × 41,897 = 8,379.4`',
          'Value of operations: `20,657.5 + 12,184.2 + 8,379.4 = **41,221**`',
          'Less debt: `41,221 − 5,000 = 36,221`',
          'Add the lake house: `36,221 + 900 = **37,121**`',
          'Per share, with 1,000,000 shares: **$37.12**'
        ],
        answer: 'The whole of the equity is worth about $37.1 million on a control basis. That is 6.2 times normalised EBITDA for the operations.' } },
      { p: 'No DLOM is taken on the 100%. The transactions evidence comes from sales of whole private firms, so its prices already reflect how hard such firms are to sell. Another valuer might argue for a small one. State the choice and the reason.' },
      { h3: 'Step 4: the 10% stake' },
      { worked: { title: 'Worked example: a 10% minority stake', setup: 'Start from the control value of equity. DLOC is 13.79% (from a 16% premium) and DLOM is 25%.',
        steps: [
          'Simple share: `10% × 37,121 = 3,712.1`',
          'After the DLOC: `3,712.1 ÷ 1.16 = 3,200.1`, or $32.00 a share',
          'After the DLOM: `3,200.1 × 0.75 = **2,400.1**`',
          'Per share, on 100,000 shares: **$24.00**'
        ],
        answer: 'The stake is worth about 2,400, not 3,712. The updated prior transaction gave $23.56 a share, so two separate routes agree within 2%.' } },
      { fig: { type: 'bars', title: 'One share of Brackenfield at three levels of value', unit: '$', dp: 2, items: [['Control', 37.12, 'Share of a sale of the whole firm'], ['Marketable minority', 32.00, 'After the DLOC'], ['Non-marketable minority', 24.00, 'After the DLOC and DLOM']], note: 'All three are correct. They answer different questions.' } },
      { h3: 'Step 5: what a strategic buyer could pay' },
      { p: 'The controls group could add synergies worth 6,303 after costs. Its investment value for the equity is `37,121 + 6,303 = 43,424`. Ingrid’s lowest sensible price is near 37,121 and the group’s highest is 43,424. A deal at any price between them leaves both sides better off, and the price depends on how many other buyers are at the table.' },
      { h3: 'Step 6: write down what could change the answer' },
      { p: 'A good report ends with the few assumptions that matter most. For Brackenfield they are Ingrid’s replacement cost, the loss of the chain that buys 22% of output, the 2.4% company-specific premium and the multiple adjustments. One point on the company-specific premium moved the capitalised value by 7% to 8%, so the result is best read as a range, roughly 34,000 to 40,000 for the equity, with 37,121 as the best single estimate.' },
      { trap: 'Three slips undo a careful valuation at the last step: subtracting debt from an equity value that is already after debt, forgetting to add back non-operating assets, and giving a minority holder a plain percentage of the control value.' },
      { key: 'Put all methods on one level of value, explain the gaps, weight by quality of evidence, subtract debt and add non-operating assets, then adjust for control and marketability of the exact stake.' }
    ] }
  ],
  recap: [
    'Private companies differ from listed ones in the business (size, management, information, tax focus) and in the shares (low liquidity, concentrated control, sale restrictions).',
    'Valuations are made for transactions, compliance or litigation, and the definition of value must be fixed first: fair market value excludes one buyer’s synergies and investment value includes them.',
    'Normalised earnings restate owner pay, personal costs and related-party rent at market levels, and remove one-time and non-operating items, after tax.',
    'Value owned property separately and charge the business a market rent; add synergies only for a named strategic buyer.',
    'Discount the target’s cash flows at a rate for the target’s own risk, never at the acquirer’s WACC.',
    'The expanded CAPM adds size and company-specific premiums to a peer beta; the build-up drops beta and adds an industry premium.',
    'The free cash flow method suits changing growth; the capitalised cash flow method suits steady growth; the excess earnings method values intangibles from what is left after charging for tangible assets.',
    'Guideline public company multiples need adjusting for risk and growth and give a marketable minority value.',
    'Guideline transaction multiples already include control, so never add a control premium; clean out synergies and earnouts.',
    'A prior sale of the same company’s shares is best evidence for a similar small stake.',
    'Asset-based value is a floor for a profitable firm and the main method for asset-holding or failing firms.',
    'DLOC comes from the control premium, `DLOC = 1 − 1 ÷ (1 + CP)`, and DLOM from restricted stock, pre-IPO sales and put prices.',
    'Discounts multiply, they do not add, and only the steps between your starting level and the interest being valued should be taken.',
    'Reconcile by putting all methods on the same basis, explaining gaps and weighting by quality of evidence, not by averaging everything.'
  ],
  formulas: [
    ['Free cash flow to the firm', 'FCFF = NOPAT + DA − Capex − ΔNWC'],
    ['Free cash flow to equity', 'FCFE = FCFF − Interest × (1 − t) + Net borrowing'],
    ['CAPM', 'r_e = r_f + β × ERP'],
    ['Expanded CAPM', 'r_e = r_f + β × ERP + SP + SCRP'],
    ['Build-up approach', 'r_e = r_f + ERP + IP + SP + SCRP'],
    ['Free cash flow method', 'V_0 = Σ_(t=1)^n FCFF_t ÷ (1 + WACC)^t + TV_n ÷ (1 + WACC)^n'],
    ['Terminal value', 'TV_n = FCFF_(n+1) ÷ (WACC − g)'],
    ['Capitalised cash flow, firm', 'V_f = FCFF_1 ÷ (WACC − g_f)'],
    ['Capitalised cash flow, equity', 'V_e = FCFE_1 ÷ (r_e − g)'],
    ['Residual income to intangibles', 'RI = E_norm − r_WC × WC − r_FA × FA'],
    ['Excess earnings method', 'V_f = WC + FA + RI × (1 + g) ÷ (r_IA − g)'],
    ['Adjusted net asset value', 'V_e = FV_assets − FV_liabilities'],
    ['Discount for lack of control', 'DLOC = 1 − 1 ÷ (1 + Control premium)'],
    ['Control premium on firm value', 'CP_firm = CP_equity × E ÷ (D + E)'],
    ['Combined discount', 'Total discount = 1 − (1 − DLOC) × (1 − DLOM)'],
    ['Minority stake', 'V_stake = V_control × w × (1 − DLOC) × (1 − DLOM)']
  ],
  glossary: [
    ['Adjusted net asset value', 'Fair value of all assets less fair value of all liabilities.'],
    ['Build-up approach', 'Required return found by adding premiums to the risk-free rate, with no beta.'],
    ['Capitalised cash flow method', 'Value found by dividing next year’s free cash flow by the required return less growth.'],
    ['Company-specific risk premium', 'Extra return for risks particular to one firm, such as a key person or one large customer.'],
    ['Control premium', 'Extra paid for a controlling interest over the marketable minority value.'],
    ['Discount for lack of control', 'Reduction from a share of the control value because the holder cannot direct the firm.'],
    ['Discount for lack of marketability', 'Reduction because there is no ready market in which to sell the interest.'],
    ['Earnout', 'Part of a purchase price paid later only if agreed targets are met.'],
    ['Excess earnings method', 'Value found by adding capitalised income from intangibles to the fair value of tangible assets.'],
    ['Fair market value', 'Price between a hypothetical willing, informed buyer and seller, neither under pressure.'],
    ['Financial buyer', 'A buyer without an existing related business, so with few synergies.'],
    ['Going concern value', 'Value on the assumption that the business carries on.'],
    ['Guideline public company method', 'Value from the adjusted multiples of similar listed companies.'],
    ['Guideline transactions method', 'Value from the multiples paid in purchases of whole companies.'],
    ['Investment value', 'Value to one particular buyer, including its own synergies.'],
    ['Liquidation value', 'What shareholders would receive if the firm stopped and sold its assets.'],
    ['MVIC', 'Market value of invested capital: the market value of debt plus equity.'],
    ['Normalised earnings', 'Earnings in ordinary conditions under a typical owner, with owner dealings at market prices.'],
    ['Prior transaction method', 'Value from earlier sales of shares in the same company.'],
    ['Restricted stock', 'Shares of a listed company that may not be sold publicly for a set time.'],
    ['Strategic buyer', 'A buyer in a related business that expects synergies.'],
    ['Synergies', 'Extra value from combining two businesses, through lower costs or higher sales.']
  ],
  checks: [
    ['40000-24000-10600', '5,400'],
    ['(5400-1200-400)*.75', '2,850'],
    ['900+180+90-180+250+40', '1,280'],
    ['40000-24000-(10600-1280)', '6,680'],
    ['6680-(1200-60)', '5,540'],
    ['5540*.75', '4,155'],
    ['(5540-400)*.75', '3,855'],
    ['(3855/2850-1)*100', '35%'],
    ['1340*.75', '1,005'],
    ['5140*.25', '1,285'],
    ['(1220-350)*.75', '652.5'],
    ['870*.75*1.03', '672.1'],
    ['870*.75*1.03/.099', '6,789'],
    ['870*.75*1.03/.099+4000', '10,789'],
    ['1100*.75*1.03/.099', '8,583'],
    ['750*1.03/.099', '7,803'],
    ['6680+1000', '7,680'],
    ['750*1.03/.099-1500', '6,303'],
    ['.3*90000+.45*20000+.25*2000', '36,500'],
    ['40000*1.07*.1385', '5,927.8'],
    ['40000*1.07*.1385*.75', '4,445.9'],
    ['42800*.0285', '1,219.8'],
    ['42800*.036', '1,540.8'],
    ['42800*(.1385*.75+.0285-.036)-420', '3,704.9'],
    ['41200*(.1385*.75-.0075)-180', '3,790.65'],
    ['41200*.1385*.75', '4,279.65'],
    ['(41200*(.1385*.75-.0075)-180)/.099', '38,289'],
    ['(41200*(.1385*.75-.0075)-180)/.07', '54,152'],
    ['3790.65/.07-3790.65/.099', '15,863'],
    ['(.099/.07-1)*100', '41%'],
    ['1.10/(1+.75*.3)', '0.898'],
    ['1.25/(1+.75*.5)', '0.909'],
    ['1.02/(1+.75*.2)', '0.887'],
    ['(1.10/1.225+1.25/1.375+1.02/1.15)/3*1.25', '1.12'],
    ['4.2+1.12*5', '9.8%'],
    ['4.2+1.12*5+3+2.4', '15.2%'],
    ['4.2+5+.6+3+2.4', '15.2%'],
    ['.75*15.2+.25*8*.75', '12.9%'],
    ['40000*1.07*1.06', '45,368.0'],
    ['45368*1.05', '47,636.4'],
    ['47636.4*1.04', '49,541.9'],
    ['49541.856*1.03', '51,028.1'],
    ['45368*.1385', '6,283.5'],
    ['47636.4*.1385', '6,597.6'],
    ['49541.856*.1385', '6,861.5'],
    ['51028.11168*.1385', '7,067.4'],
    ['45368*.1385*.75', '4,712.6'],
    ['47636.4*.1385*.75', '4,948.2'],
    ['49541.856*.1385*.75', '5,146.2'],
    ['51028.11168*.1385*.75', '5,300.5'],
    ['45368*.0285', '1,293.0'],
    ['47636.4*.0285', '1,357.6'],
    ['49541.856*.0285', '1,411.9'],
    ['51028.11168*.0285', '1,454.3'],
    ['45368*.036', '1,633.2'],
    ['47636.4*.036', '1,714.9'],
    ['49541.856*.036', '1,783.5'],
    ['51028.11168*.036', '1,837.0'],
    ['.15*(45368-42800)', '385.2'],
    ['.15*(47636.4-45368)', '340.3'],
    ['.15*(49541.856-47636.4)', '285.8'],
    ['.15*(51028.11168-49541.856)', '222.9'],
    ['45368*.096375-385.2', '3,987.1'],
    ['47636.4*.096375-340.26', '4,250.7'],
    ['49541.856*.096375-285.8184', '4,488.8'],
    ['51028.11168*.096375-222.93835', '4,694.9'],
    ['(51028.11168*.096375-222.93835)/.099', '47,423'],
    ['(42800*.096375-420)/1.129', '3,281.5'],
    ['(45368*.096375-385.2)/1.129**2', '3,128.1'],
    ['(47636.4*.096375-340.26)/1.129**3', '2,953.8'],
    ['(49541.856*.096375-285.8184)/1.129**4', '2,762.8'],
    ['3281.5+3128.1+2953.8+2762.8', '12,126'],
    ['47423.2/1.129**4', '29,189'],
    ['[1.07,1.06,1.05,1.04].reduce((a,k)=>{const n=a.r*k;a.n++;a.d*=1.129;a.v+=(n*.096375-.15*(n-a.r))/a.d;a.r=n;return a.n<4?a:a.v+(n*1.03*.096375-.15*n*.03)/.099/a.d},{r:40000,n:0,d:1,v:0})', '41,315'],
    ['4488.8+47423.2', '51,912'],
    ['29189/41315*100', '71%'],
    ['49541.856*.167', '8,273.5'],
    ['47423/8273.5', '5.7'],
    ['1220/.122', '10,000'],
    ['3790.65/(.75*.162+.25*.06-.03)', '35,593'],
    ['3790.65/(.75*.142+.25*.06-.03)', '41,428'],
    ['4155-360-1200', '2,595'],
    ['2595*1.03', '2,672.85'],
    ['2595*1.03/.15', '17,819'],
    ['18000+2595*1.03/.15', '35,819'],
    ['(6000*.06+12000*.10+17819*.18)/35819*100', '13.3%'],
    ['2595/.15', '17,300'],
    ['(1-1/1.25)*100', '20%'],
    ['(1-1/1.16)*100', '13.79%'],
    ['16*.75', '12%'],
    ['990*.75*1.03/.099', '7,725'],
    ['(8.6+7.9+7.5)/3*.7', '5.6'],
    ['5.6*6680', '37,408'],
    ['5.6*6680*1.12', '41,897'],
    ['5.6*5400', '30,240'],
    ['5.6*1280', '7,168'],
    ['36800/4000', '9.2'],
    ['.45*8000/1.15**2', '2,722'],
    ['28800+3600/1.3225', '31,522'],
    ['28800+3600/1.3225-5500', '26,022'],
    ['(28800+3600/1.3225-5500)/4000', '6.5'],
    ['(6.1+6.6+6.5)/3*.95', '6.08'],
    ['6.08*6680', '40,614'],
    ['20.40*1.10*1.05', '23.56'],
    ['6300+8200+800-5000', '10,300'],
    ['6000+12000+900+3500-5000', '17,400'],
    ['1000+4500+2300+6600+810+1200', '16,410'],
    ['16410-4600-5000-1500', '5,310'],
    ['(.042+.45**2/2)*2/(.45*Math.SQRT2)', '0.4502'],
    ['(.042-.45**2/2)*2/(.45*Math.SQRT2)', '−0.1862'],
    ['Math.exp(-.084)', '0.9194'],
    ['.9194*.5739-.3263', '0.201'],
    ['(1-.75/1.16)*100', '35.34%'],
    ['13.79+25', '38.79%'],
    ['100*.8*.9', '72'],
    ['.5*41315+.3*40614+.2*41897', '41,221'],
    ['41221-5000+900', '37,121'],
    ['37121/1000', '37.12'],
    ['37121/1.16/1000', '32.00'],
    ['37121*.1/1.16', '3,200.1'],
    ['37121*.1/1.16*.75', '2,400.1'],
    ['41221/6680', '6.2'],
    ['38289/6680', '5.7'],
    ['35819/6680', '5.4'],
    ['41897/6680', '6.3'],
    ['40614/6680', '6.1'],
    ['21500/6680', '3.2'],
    ['37121+6303', '43,424']
  ]
});
