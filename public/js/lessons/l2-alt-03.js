/* Level II Alternative Investments, Learning Module 3: Investments in Real Estate through Publicly Traded Securities.
   Original teaching text written for this site. */
LESSON('r2-alt-03', {
  minutes: 100,
  why: 'Most investors will never buy an office tower, but anyone can buy a share of a company that owns fifty of them. That share is a strange animal: it is a claim on buildings, so it can be valued like property, and it is also a listed stock, so it can be valued like a company. This chapter teaches both views. You learn what the securities are, how a real estate investment trust is built and taxed, and how to value one share four ways: net asset value, price-to-FFO, price-to-AFFO and discounted dividends. By the end you will have valued one invented REIT by every method and explained why the answers differ.',
  before: ['r2-alt-02', 'r2-equity-02', 'r2-equity-04', 'r1-alt-04'],
  outcomes: [
    'Describe the main types of publicly traded real estate securities: equity REITs, real estate operating companies, mortgage-backed securities and mortgage REITs',
    'Explain why net asset value per share is a sensible basis for valuing listed real estate, and where it can mislead',
    'Estimate net asset value per share from a forecast of cash net operating income',
    'Explain how funds from operations and adjusted funds from operations are built and used to value REITs',
    'Calculate and interpret the value of a REIT share using net asset value, price-to-FFO, price-to-AFFO and discounted cash flow',
    'Explain the advantages and disadvantages of holding real estate through listed securities compared with private vehicles'
  ],
  sections: [
    { id: 'four-quadrants', h: 'What you can buy: the map of real estate securities', los: [0], blocks: [
      { p: 'There are two questions to ask about any real estate investment. Do I **own** the property, or do I **lend** against it? And is my claim **private**, or does it trade on a public market? Two questions with two answers each give four boxes. The previous chapter covered the private boxes. This one covers the public ones.' },
      { table: { caption: 'The four quadrants of real estate investing', head: ['', 'Private', 'Public'], rows: [
        ['Equity (you own)', 'Direct ownership, joint ventures, private funds', 'Equity REITs and real estate operating companies'],
        ['Debt (you lend)', 'Mortgages and private debt funds', 'Mortgage REITs, residential and commercial mortgage-backed securities']
      ] } },
      { def: ['Real estate investment trust (REIT)', 'A company or trust that owns income-producing real estate, or lends against it, and that pays little or no corporate income tax as long as it follows the REIT rules of its country, above all by paying out most of its income.'] },
      { p: 'An **equity REIT** owns buildings, lets them to tenants, collects rent and passes most of the cash to shareholders. It usually runs the properties itself, and often buys, sells, redevelops and builds. Its shareholders gain from rent and from rising property values.' },
      { p: 'A **real estate operating company (REOC)** also owns real estate and also has listed shares, but it is an ordinary taxable company. It has not elected REIT status, either because its country has no REIT regime or because its business does not fit the rules. A firm that mainly builds homes or offices and sells them, for example, earns development profit and not rent, so it is often a REOC.' },
      { p: 'A **mortgage REIT** owns loans, not buildings. It lends to property owners or buys mortgage-backed securities, and it earns interest. A **mortgage-backed security (MBS)** is not a company at all. It is a bond whose payments come from a pool of mortgages. Pools of home loans give residential MBS; pools of loans on offices, shops, hotels and warehouses give **commercial MBS (CMBS)**.' },
      { fig: { type: 'sides', title: 'Equity claims and debt claims on the same buildings', left: ['Equity REITs and REOCs', ['Own the buildings', 'Earn rent, less costs and interest', 'Share in rising property values', 'Paid after the lenders']], right: ['Mortgage REITs, MBS and CMBS', ['Own the loans', 'Earn interest', 'Upside capped at what the borrower owes', 'Paid before the owners']] } },
      { eg: 'Picture one shopping centre worth 100 with a mortgage of 60. The equity REIT that owns it has a stake worth 40. The 60 may sit in a CMBS pool or on a mortgage REIT’s books. If the centre’s value rises to 120, the equity jumps to 60 and the lender still gets 60. If it falls to 70, the equity is down to 10 and the lender is still whole.' },
      { h3: 'The global picture' },
      { p: 'The United States created the REIT in 1960. The idea spread slowly at first and then quickly, and dozens of countries now have REIT or REIT-like regimes, including Australia, Japan, Singapore, the United Kingdom, France, Canada and India. The United States remains by far the largest listed market. In several other markets REOCs still make up a large share of listed property.' },
      { p: 'By value, residential MBS is much the biggest of the public boxes, because home loans are so numerous. Listed equity real estate is far smaller, and it is also small beside the stock of commercial property held privately. That is why private market prices matter so much later in this chapter: most buildings change hands there.' },
      { trap: '"REIT" on its own usually means an equity REIT. If a question says mortgage REIT, switch your thinking from rents and cap rates to interest spreads, prepayments and funding costs. NAV built from a cap rate and FFO are tools for equity REITs and REOCs.' },
      { key: 'Equity REITs and REOCs own property; mortgage REITs, MBS and CMBS lend against it. REITs avoid most corporate tax by obeying REIT rules, and REOCs do not.' }
    ] },

    { id: 'debt-securities', h: 'The debt side: MBS, CMBS and mortgage REITs', los: [0], blocks: [
      { p: 'The rest of the chapter is about equity, so we deal with the debt securities here. They earn interest and not rent, and each has its own main risk.' },
      { h3: 'MBS and CMBS' },
      { p: 'In a **pass-through** residential MBS, homeowners’ monthly payments of interest and principal flow to the bondholders after a servicing fee.' },
      { p: 'The special risk is **prepayment**. When interest rates fall, homeowners refinance, and investors get their money back just when they can only reinvest at lower rates. When rates rise, prepayments slow and investors are stuck in a low coupon for longer. Where a government-linked agency guarantees the loans, credit risk is small. Without that guarantee it is not.' },
      { p: 'CMBS pools hold far fewer and far larger loans, so credit matters more than prepayment. Commercial loans usually carry **call protection**, such as lockout periods or penalties, which discourages early repayment. The main worry is default, and especially **balloon risk**: most commercial loans do not pay off fully over their term, so the borrower must refinance a large final payment and may be unable to.' },
      { p: 'CMBS are normally divided into **tranches**. Cash goes to the senior tranche first and losses hit the junior tranche first, so one pool of loans can produce both a very safe bond and a very risky one.' },
      { table: { caption: 'Residential MBS and CMBS compared', head: ['Feature', 'Residential MBS', 'CMBS'], rows: [
        ['Loans in the pool', 'Thousands of small home loans', 'Tens or hundreds of large property loans'],
        ['Who repays', 'Households, from their income', 'Properties, from their rent'],
        ['Main risk', 'Prepayment (credit too, if not guaranteed)', 'Credit, including balloon risk'],
        ['Early repayment', 'Usually free for the borrower', 'Usually restricted or penalised']
      ] } },
      { h3: 'Mortgage REITs' },
      { p: 'A mortgage REIT raises equity, borrows several times that amount, often short term, and buys mortgages or MBS. Its profit is the gap between the yield on its assets and the cost of its borrowing. That makes it look more like a small bank than a landlord.' },
      { worked: { title: 'Worked example: how leverage drives a mortgage REIT', setup: 'Larkfield Mortgage Trust has $100 million of equity and borrows $600 million at 4.5%. It invests all $700 million in mortgages yielding 5.5%. Ignore overheads. Find the return on equity, then repeat with borrowing at 5.5%.',
        steps: [
          'Interest earned: `700 × 5.5% = 38.5`',
          'Interest paid: `600 × 4.5% = 27.0`',
          'Net interest income: `38.5 − 27.0 = 11.5`, so return on equity is `11.5 ÷ 100 = **11.5%**`',
          'If funding costs rise to 5.5%: interest paid is `600 × 5.5% = 33.0` and net interest income is `38.5 − 33.0 = 5.5`, a return of **5.5%**',
          'Now the balance sheet. If the mortgages fall 3% in price, the loss is `700 × 3% = 21.0`, which is 21% of the equity'
        ],
        answer: 'A one-point rise in short-term rates more than halves the return, and a 3% fall in asset prices removes a fifth of the equity. That is why mortgage REIT share prices are so sensitive to interest rates.' } },
      { p: 'So the points to examine in a mortgage REIT are its leverage, the maturity mismatch between assets and funding, how well it hedges interest rates, prepayment speeds if it holds residential assets, and the credit quality of its borrowers if it holds commercial ones. High dividend yields in this sector are pay for these risks, not a free gift.' },
      { key: 'MBS investors worry most about prepayment, CMBS investors about default and refinancing, and mortgage REIT shareholders about funding costs multiplied by leverage.' }
    ] },

    { id: 'reit-rules', h: 'How a REIT works: the tax bargain', los: [0, 5], blocks: [
      { p: 'A normal company pays tax on its profit, and shareholders then pay tax again on dividends. That double layer would make a listed company a poor way to hold buildings, since an investor who bought the building directly would face only one layer. The REIT is a bargain with the tax authority: **stay a passive property owner, pay out nearly all your income, and we will not tax you at the company level.**' },
      { p: 'The exact rules differ by country and change over time, but the themes are shared:' },
      { list: [
        '**Pay out most income.** A minimum share of taxable income must be distributed. In the United States it is 90%.',
        '**Hold mostly real estate.** In the United States at least 75% of assets must be real estate, cash or government securities.',
        '**Earn mostly property income.** At least 75% of gross income must come from sources such as rents and mortgage interest in the United States.',
        '**Be widely held.** Many regimes set a minimum number of shareholders and stop a handful of people owning most of the shares.',
        '**Limits on development or borrowing.** Some countries cap leverage, or cap the share of assets under construction. The United States does not cap leverage by law.'
      ] },
      { p: 'Notice the word taxable. The payout test is based on taxable income, which is after depreciation. Since depreciation is large and is not a cash cost, a REIT can meet the test and still keep some cash. Many choose to pay more than the minimum.' },
      { worked: { title: 'Worked example: one layer of tax or two', setup: 'A property business earns 100 before tax and pays out all it can. Use illustrative rates: 25% corporate tax, 20% personal tax on ordinary dividends and 30% personal tax on REIT dividends, which are often taxed as ordinary income.',
        steps: [
          'Taxable company (a REOC): corporate tax takes `100 × 25% = 25`, leaving a dividend of 75',
          'The shareholder pays `75 × 20% = 15` and keeps **60**',
          'REIT: no corporate tax, so the dividend is 100',
          'The shareholder pays `100 × 30% = 30` and keeps **70**',
          'A tax-exempt pension fund pays no personal tax, so it keeps 75 from the company and 100 from the REIT'
        ],
        answer: 'The REIT shareholder keeps more even at a higher personal rate, because one layer has gone. Tax-exempt investors gain the most. The rates are invented; the pattern is the lesson.' } },
      { p: 'Part of a REIT dividend may also be treated as a **return of capital** and not as income, because cash paid out can exceed taxable income. That part is not taxed when received. It lowers the investor’s cost basis, so the tax comes later as a larger gain on sale.' },
      { h3: 'What the bargain does to the business' },
      { p: 'Paying out most income has a large side effect: a REIT cannot fund much growth from retained profit. If it wants to buy more buildings, it must sell some, borrow more or issue new shares. So a REIT depends on the capital markets, and the price at which it can issue shares matters. We put numbers on this when we value growth.' },
      { p: 'Management also comes in two styles. An **internally managed** REIT employs its own team. An **externally managed** REIT hires an adviser for a fee. If the fee is a percentage of assets, the adviser earns more by making the REIT bigger, whether or not shareholders gain. That conflict is why analysts usually prefer internal management.' },
      { trap: 'A REIT does not avoid tax altogether. It avoids corporate tax on income it distributes. Shareholders are still taxed, any income it keeps may be taxed, and a REIT that breaks the rules can lose its status and be taxed like any other company.' },
      { key: 'REIT status swaps corporate tax for a high payout, mainly passive property assets and wide ownership; the cost of the bargain is little retained cash and reliance on outside capital.' }
    ] },

    { id: 'upreit', h: 'UPREITs and DOWNREITs', los: [0, 5], blocks: [
      { p: 'Imagine a family that bought a building long ago. Its tax cost is now tiny compared with its value. If they sell to a REIT for cash, they face a large tax bill on the gain. So they do not sell, and the REIT cannot buy. A partnership structure solves the problem.' },
      { def: ['UPREIT (umbrella partnership REIT)', 'A structure in which the REIT does not own buildings directly. It is the general partner of, and holds a controlling stake in, an operating partnership that owns all or nearly all of the properties. Outside owners can hold units in the same partnership.'] },
      { fig: { type: 'flow', title: 'The UPREIT chain of ownership', steps: [['Public shareholders', 'Buy REIT shares on the exchange'], ['The REIT', 'General partner and majority owner of the partnership'], ['Operating partnership', 'Also owned in part by former property owners, who hold units'], ['Properties', 'Rent flows back up the chain']] } },
      { p: 'A property owner can swap a building for **operating partnership units (OP units)**. In the United States such a swap is usually not a taxable sale, so the gain is deferred until the units are exchanged or sold. The units typically receive the same distribution as a REIT share and can normally be exchanged one for one for shares, or for cash.' },
      { worked: { title: 'Worked example: why an owner prefers units to cash', setup: 'The Marlow family owns a building worth $50 million with a tax cost of $12 million. Use an illustrative 20% tax rate on gains.',
        steps: [
          'Sell for cash: the gain is `50 − 12 = 38`',
          'Tax due now: `38 × 20% = **7.6**`, leaving `50 − 7.6 = 42.4` to reinvest',
          'Swap for OP units: no tax now, so the full 50 stays invested and earns distributions',
          'The 7.6 is deferred, not cancelled. It falls due when the units are converted or sold'
        ],
        answer: 'The family has 50 working for it and not 42.4, holds a stake in many buildings and not one, and may accept a slightly lower price for the benefit. The REIT gains a building it could not have bought for cash.' } },
      { def: ['DOWNREIT', 'A structure in which the REIT owns some properties directly and holds others through one or more partnerships below it, often a separate partnership for each contributing owner.'] },
      { p: 'The DOWNREIT was a way for older REITs that already owned buildings directly to offer the same tax deferral on new deals without rebuilding the whole company. It is more fiddly, because each partnership has its own terms and units may be tied to particular properties. Most modern United States equity REITs are UPREITs.' },
      { p: 'Both forms can create a **conflict of interest**. Unit holders with a low tax cost may resist selling or refinancing a contributed building, even when that would be good for public shareholders, because it would trigger their deferred tax. If the founders or managers are the unit holders, watch for this.' },
      { trap: 'When you divide by "shares" to get any per-share figure in this chapter, include the OP units. They have the same claim on the properties. Dividing the whole partnership’s value by the REIT shares alone overstates value per share.' },
      { key: 'An UPREIT holds everything through one operating partnership; a DOWNREIT holds some buildings directly and some through partnerships. Both let owners swap buildings for units and defer tax.' }
    ] },

    { id: 'reit-vs-reoc', h: 'REIT or REOC: tax saved against freedom kept', los: [0, 5], blocks: [
      { p: 'Put two firms with identical buildings side by side, one a REIT and one a REOC. The difference comes down to one trade: the REIT saves tax and gives up freedom, and the REOC pays tax and keeps it.' },
      { table: { caption: 'REITs and REOCs compared', head: ['', 'REIT', 'REOC'], rows: [
        ['Corporate income tax', 'Little or none on distributed income', 'Taxed like any company'],
        ['Payout', 'High, set by law', 'Management’s choice'],
        ['Reinvestment', 'Limited; needs outside capital', 'Can retain cash and compound it'],
        ['What it may do', 'Mostly own and let property', 'Anything, including heavy development and trading'],
        ['Leverage', 'Capped in some countries; investors expect moderate levels', 'Free to choose'],
        ['Investor appeal', 'Income seekers and tax-exempt funds', 'Growth seekers']
      ] } },
      { h3: 'What REITs do well' },
      { list: [
        '**Tax efficiency.** One layer of tax, as the last section showed.',
        '**Steady, high income.** The payout rule and long leases make dividends relatively predictable.',
        '**Predictable earnings.** Rent is set by contract, often for years, so next year’s income is easier to forecast than that of most companies.',
        '**Discipline.** Managers who cannot hoard cash must persuade investors before each big purchase.'
      ] },
      { h3: 'What REOCs do well' },
      { p: 'A REOC can keep its profit and put it into the best project available, whatever the type. That matters most when there are good development opportunities, or when share prices are weak and raising equity would be expensive. A REOC may also shelter income with interest and depreciation, which shrinks the REIT’s tax advantage.' },
      { p: 'Investors have often valued REOCs below comparable REITs because of the extra tax, the lower dividend and the smaller pool of specialist buyers. That is a tendency and not a law. A REOC with a strong development pipeline can deserve a premium.' },
      { eg: 'A REIT is like a tenant farmer who must hand over nearly the whole harvest every autumn and then borrow seed for spring. A REOC owns its barn: it pays a tax on the harvest but keeps as much seed as it wants.' },
      { key: 'REITs give tax-efficient, steady income with little retained cash; REOCs accept corporate tax in return for freedom to reinvest, develop and choose their own payout.' }
    ] },

    { id: 'core-types', h: 'Property types I: shops, offices, warehouses and homes', los: [0, 4], blocks: [
      { p: 'Many REITs specialise in one property type, so choosing a REIT is often choosing a slice of the economy. The previous chapter described the main commercial property types. Here we ask the listed-market question: **what drives this REIT’s cash flow, and what could hurt it?**' },
      { p: 'One driver sits behind all of them. Growth in the economy, or GDP, creates jobs, incomes and trade, and these fill buildings. Each type then has its own closer driver. On the other side of the scales is **new supply**. Demand can be excellent and rents can still fall if developers build too much.' },
      { h3: 'Retail (shopping centres and malls)' },
      { p: 'Retail landlords live off their tenants’ sales, so retail sales growth is the driver, with job growth and household income behind it. Large malls often take a base rent plus **percentage rent**, a share of a tenant’s sales above a set level. Smaller centres anchored by a food shop use long net leases and are steadier, because people buy food in any economy.' },
      { p: 'Risks are online shopping, tenant failure and the **anchor tenant**, the big shop that draws the crowd. If it leaves, others may have the right to pay less or leave too. Useful numbers are sales per square foot and **occupancy cost**, which is rent as a share of the tenant’s sales. High occupancy cost means rent has little room to rise.' },
      { h3: 'Office' },
      { p: 'Office demand follows job creation, particularly in finance, technology and professional services. Leases are long, often five to fifteen years, so income reacts slowly to the cycle. Slow is not safe: when old leases end in a weak market, rents reset down all at once. Offices also take years to build, so projects started in a boom often open in a slump.' },
      { p: 'Remote and hybrid work have cut the space needed per worker, and have widened the gap between modern, well-placed buildings and old ones. Costs matter too. Fitting out space for a new tenant and paying the letting agent can swallow a year or more of rent, so for offices the step from FFO to AFFO is large.' },
      { h3: 'Industrial (warehouses and distribution)' },
      { p: 'Warehouses hold goods on the move, so drivers are retail sales, online shopping, trade, and population growth near the site. Leases are often net and run for several years, and the boxes are simple and cheap to maintain. The main risk is quick new supply, since a warehouse can be built in months. The locations that resist it are near ports, airports, motorways and large cities, where land is scarce.' },
      { h3: 'Residential (multi-family)' },
      { p: 'Flats depend on population growth, the forming of new households, jobs, and above all **the cost of buying compared with renting**. When mortgages are expensive, more people rent. Leases last about a year, so rents adjust quickly. That is a mild hedge against inflation and a quick way to feel a downturn. Risks are local overbuilding, rent control, and rising costs such as insurance and property tax, which the landlord usually pays.' },
      { table: { caption: 'The core property types at a glance', head: ['Type', 'Closest driver', 'Typical lease', 'Main risks'], rows: [
        ['Retail', 'Retail sales, household income', '3 to 10 years, often net, some percentage rent', 'Online shopping, anchor loss'],
        ['Office', 'Job creation', '5 to 15 years', 'Remote work, high refitting cost, long building cycles'],
        ['Industrial', 'Retail sales, e-commerce, trade', '3 to 10 years, often net', 'Fast new supply, tenant concentration'],
        ['Multi-family', 'Population, household formation, cost of owning', 'About 1 year', 'Local supply, rent control, operating costs']
      ] } },
      { tip: 'To link lease length to risk, ask how soon the rent can change. Hotels reprice nightly, storage monthly, flats yearly, warehouses and shops over several years, offices slowest. Short leases mean more cyclical income but faster catch-up with inflation.' },
      { key: 'All property feeds on GDP growth, but retail follows spending, offices follow jobs, warehouses follow goods and flats follow households; new supply is the shared threat.' }
    ] },

    { id: 'other-types', h: 'Property types II: hotels, storage, health care and specialist REITs', los: [0, 4], blocks: [
      { p: 'The remaining types share a feature: the building comes with a business. The more of an operating business there is, the less the income looks like a bond and the more it looks like ordinary company profit.' },
      { h3: 'Hotels' },
      { p: 'A hotel lets rooms by the night, so there is no lease to protect income. Revenue follows business travel and consumer confidence, and costs such as staff and energy are largely fixed. Small changes in revenue therefore cause big changes in profit. The standard measure is **revenue per available room (RevPAR)**, the average room rate times occupancy.' },
      { p: 'Because REIT rules favour passive rent, hotel REITs usually lease the hotels to a taxable subsidiary or an outside operator and pay a manager to run them. Expect the highest volatility of the main types, sharp dividend cuts in recessions and lower multiples as a result.' },
      { h3: 'Self-storage' },
      { p: 'Storage units let by the month to people who are moving, downsizing, marrying or divorcing, and to small firms. Population growth and house moves drive demand. Running costs and maintenance are low, and customers rarely leave over a small rent rise. The risk is easy entry: units are cheap to build, so good areas can become overbuilt.' },
      { h3: 'Health care' },
      { p: 'These REITs own senior housing, hospitals, medical offices, clinics and laboratories. The long-run driver is an ageing population. Demand is steady through recessions, but the tenant’s ability to pay depends on government policy and insurers’ reimbursement rates, on staff costs, and on lawsuits.' },
      { p: 'Many leases are long triple-net leases to one operator, so check the operator’s finances. A useful measure is rent coverage: the operator’s cash flow divided by its rent.' },
      { h3: 'Specialist types and diversified REITs' },
      { p: '**Data centres** and **cell towers** follow growth in data use. Their leases are long with built-in increases, tenants are few and powerful, and technology change is the main risk. Single-family rental homes, student housing, timberland and laboratories are other listed niches.' },
      { p: 'A **diversified REIT** owns several types. It spreads risk, but investors can diversify for themselves by holding several specialists, and few managers are expert in everything. Diversified REITs often trade at lower multiples than specialists for that reason.' },
      { table: { caption: 'Specialist property types at a glance', head: ['Type', 'Closest driver', 'Typical lease', 'Main risks'], rows: [
        ['Hotels', 'Business and leisure travel', 'Nightly', 'Recession, high fixed costs, new supply'],
        ['Self-storage', 'Population and house moves', 'Monthly', 'Low barriers to entry'],
        ['Health care', 'Ageing population', 'Long, often triple-net', 'Reimbursement policy, operator failure, litigation'],
        ['Data centres and towers', 'Growth in data use', 'Long, with increases', 'Technology change, few large tenants']
      ] } },
      { eg: 'In a sudden recession, a hotel notices by the weekend, a block of flats within the year, and an office tower perhaps five years later. The office tower may also be the last to feel the recovery.' },
      { key: 'The more operating business sits inside a property type, the more cyclical it is: hotels are the most sensitive, and storage and health care the most defensive.' }
    ] },
    { id: 'due-diligence', h: 'Due diligence: what to check before you value', los: [1, 2, 4], blocks: [
      { p: 'Every method in this chapter turns today’s cash flow into a price. So first ask how good that cash flow is. For a REIT the answer sits in the leases, the locations, the balance sheet and the people running it.' },
      { h3: 'The leases' },
      { list: [
        '**Remaining lease terms.** Long leases protect income when markets are weak, and trap it when rents are rising. Look for years in which a large share of leases ends at once.',
        '**In-place rent against market rent.** If current rents are below market, income will rise as leases roll over. If they are above, today’s income flatters the REIT.',
        '**Inflation protection.** Fixed steps, index links, percentage rent and net leases all help. A flat ten-year gross lease does not.',
        '**Occupancy and the cost of re-letting.** Count the months empty, rent-free periods, fitting-out costs and agents’ commissions.',
        '**Tenant concentration and credit.** What share of rent comes from the top ten tenants, and could they pay in a recession?'
      ] },
      { worked: { title: 'Worked example: hidden growth in the rent roll', setup: 'A REIT’s warehouses are let at an average of $9.20 per square foot. Similar space lets today at $11.50. Leases worth 12% of the rent end each year. How much does this add to rent growth?',
        steps: [
          'Gap between market and in-place rent: `11.50 ÷ 9.20 − 1 = 25.0%`',
          'Only the expiring 12% can move to market this year: `12% × 25.0% = **3.0%**`'
        ],
        answer: 'Rent rises about 3.0% next year even if market rents stand still. The reverse also holds: rents 25% above market would be a slow leak in income that no trailing figure shows.' } },
      { h3: 'The market and the buildings' },
      { p: 'Look at supply in the REIT’s own cities, not the nation: vacancy, buildings under way, and how hard it is to get planning permission. Then look at the age and quality of the buildings, since old ones need more spending. **Same-store NOI growth**, the growth in income from properties owned in both periods, shows how the existing portfolio is doing with purchases and sales stripped out.' },
      { h3: 'The balance sheet and management' },
      { p: 'Check debt against property value, net debt against EBITDA, interest cover, how much debt is floating, and when it falls due. Then check management: record on buying and selling, overhead as a share of income, whether pay is tied to value per share or just to size, related-party deals, and conflicts with OP unit holders.' },
      { trap: 'High growth in total NOI may only mean the REIT bought more buildings. Same-store growth tells you whether the buildings it already had are earning more.' },
      { key: 'Before you capitalise income, ask whether it will last: lease expiries, rent against market, tenant strength, local supply, debt maturities and management incentives.' }
    ] },

    { id: 'harbourgate', h: 'Meet Harbourgate: the numbers we will value', los: [2, 3], blocks: [
      { p: 'From here on we value one invented company four ways. **Harbourgate Property Trust** is a United States equity REIT. About half its income comes from warehouses and half from food-anchored shopping centres. There are 56 million REIT shares and 4 million OP units that can be exchanged one for one, so every per-share figure uses 60 million. The share price is $28.00 and last year’s dividend was $1.12.' },
      { table: { caption: 'Harbourgate income statement, last 12 months ($ million)', head: ['Line', 'Amount', 'Note'], rows: [
        ['Rental revenue', '250.0', 'Includes 6.0 of straight-line rent not yet received'],
        ['Property operating expenses', '−85.0', 'Repairs, insurance, property tax, site staff'],
        ['Net operating income (NOI)', '165.0', 'Revenue less property expenses'],
        ['General and administrative', '−15.0', 'Head office costs'],
        ['Depreciation and amortisation', '−60.0', '58.0 on real estate, 2.0 on office equipment'],
        ['Interest expense', '−38.0', 'Includes 2.0 non-cash amortisation of loan costs'],
        ['Impairment of a shopping centre', '−4.0', 'Write-down of a building'],
        ['Gain on sale of a building', '10.0', 'One-off'],
        ['Net income', '58.0', 'To shares and OP units together']
      ] } },
      { table: { caption: 'Harbourgate balance sheet, latest ($ million)', head: ['Assets', 'Book', 'Liabilities and equity', 'Book'], rows: [
        ['Buildings, net of depreciation', '1,995', 'Debt (market value 920)', '940'],
        ['Cash', '40', 'Other liabilities', '80'],
        ['Accounts receivable', '20', 'Equity', '1,150'],
        ['Straight-line rent receivable', '18', '', ''],
        ['Land for development (market value 75)', '60', '', ''],
        ['Prepaid items and other', '15', '', ''],
        ['Goodwill', '12', '', ''],
        ['Deferred loan costs', '10', '', ''],
        ['Total', '2,170', 'Total', '2,170']
      ] } },
      { p: 'Two more facts matter. Half-way through the year Harbourgate bought a group of warehouses that earns 6.0 of cash NOI a year, so only 3.0 is in the figures above. It also sold one building, which contributed 2.0 of NOI before it went.' },
      { h3: 'What straight-line rent is' },
      { p: 'Many leases have rent that steps up each year. Accounting rules spread the total evenly over the lease. In the early years, the revenue reported is higher than the cash received, and the difference builds up as a receivable. That difference is called **non-cash rent** or straight-line rent. It flatters early income, so every careful REIT valuation takes it out.' },
      { worked: { title: 'Worked example: straight-line rent on one lease', setup: 'A five-year lease has cash rents of 100, 105, 110, 115 and 120. Find the reported rent and the non-cash part in years 1 and 5.',
        steps: [
          'Total cash rent: `100 + 105 + 110 + 115 + 120 = 550`',
          'Reported each year: `550 ÷ 5 = 110`',
          'Year 1 non-cash rent: `110 − 100 = **10**`, reported but not received',
          'Year 5 non-cash rent: `110 − 120 = **−10**`, received but reported earlier'
        ],
        answer: 'Over the whole lease the two agree. In any one year they do not, and a growing REIT full of young leases will keep reporting more than it collects.' } },
      { key: 'Reported NOI is not cash NOI. Look for straight-line rent, deals done part-way through the year, one-off gains and OP units before you calculate anything.' }
    ] },

    { id: 'why-nav', h: 'Why net asset value makes sense for real estate', los: [1], blocks: [
      { p: 'Suppose you could buy the whole of Harbourgate, sell every building at a fair price, collect the other assets and pay off every debt. What is left, divided by the number of shares, is the **net asset value per share (NAVPS)**. It answers a simple question: what is one share worth if it is just a slice of property?' },
      { def: ['Net asset value per share (NAVPS)', 'The estimated market value of a company’s real estate and other tangible assets, less its debt and other liabilities, divided by shares outstanding (including OP units).'] },
      { p: 'For most companies this would be a poor method. Nobody can look up the market price of a brand or a trained workforce. Real estate is different, for three reasons:' },
      { list: [
        '**There is a deep private market.** Similar buildings are bought and sold all the time, so there is evidence of what they are worth.',
        '**The assets can be separated.** A REIT really could sell its buildings one by one. The buildings are most of the value.',
        '**There are real buyers waiting.** If the shares trade far below NAV, a private fund can buy the company to get cheap buildings, or the REIT can sell buildings and buy back its shares. If they trade far above, the REIT can issue shares and buy buildings. Both pull price towards NAV.'
      ] },
      { h3: 'Why not use book value?' },
      { p: 'Under United States accounting rules, buildings are carried at cost less depreciation. A well-kept building in a good place may double in price over twenty years while its book value falls by half. Harbourgate’s book equity is 1,150, or `1,150 ÷ 60 = $19.17` a share. As we are about to see, the property market says far more.' },
      { p: 'Under IFRS, companies may carry investment property at **fair value**, with changes going through profit. Many European and Asian companies do so, and their book equity is then much closer to NAV. Even so, analysts still adjust it, for example for deferred taxes that would only be paid on a sale and for debt not shown at market value.' },
      { p: 'So NAV suits investors who think of the REIT as a pool of buildings: value investors, potential acquirers, and anyone comparing listed property with private property. The share price divided by NAVPS tells them where bricks are cheaper: on the stock exchange or in the private market.' },
      { eg: 'NAV is like valuing a jewellery shop by the resale value of the stock in its window. It works because the stock has an active market. It says nothing about whether the jeweller is any good, which is the main criticism of NAV too.' },
      { key: 'NAV works for real estate because buildings trade in an active private market and could be sold separately; book value at depreciated cost does not tell you that price.' }
    ] },

    { id: 'nav-build', h: 'Building NAV per share, step by step', los: [2, 4], blocks: [
      { p: 'The method runs in three stages. First find **next year’s cash NOI** from the buildings owned today. Then divide by a **capitalisation rate** to get the value of the operating property. Then add other assets, take off what is owed, and divide by shares. The previous chapter explains the cap rate in full. In one line, it is NOI divided by value, so value is NOI divided by the cap rate.' },
      { fig: { type: 'flow', title: 'From reported NOI to NAV per share', steps: [['Reported NOI', 'Last 12 months, from the accounts'], ['Clean cash NOI', 'Remove non-cash rent, fix for deals done in the year'], ['Next year’s cash NOI', 'Add one year of growth'], ['Value of buildings', 'Divide by a market cap rate'], ['Gross asset value', 'Add cash, receivables, land and other tangible assets'], ['NAV per share', 'Take off debt and other liabilities, divide by shares']] } },
      { formula: 'NAVPS = (NOI_1 ÷ Cap rate + Other assets − Debt − Other liabilities) ÷ Shares', name: 'Net asset value per share', vars: [['NOI_1', 'forecast cash NOI for the next 12 months'], ['Cap rate', 'market capitalisation rate for this portfolio'], ['Other assets', 'cash, receivables, land and other tangible assets'], ['Shares', 'REIT shares plus OP units']] },
      { h3: 'Stage 1: next year’s cash NOI' },
      { worked: { title: 'Worked example: Harbourgate’s forecast cash NOI', setup: 'Start from reported NOI of 165.0 million. Straight-line rent is 6.0. The mid-year purchase is missing 3.0 of NOI, and the sold building contributed 2.0. Existing rents are expected to grow by 2.5%.',
        steps: [
          'Remove non-cash rent: `165.0 − 6.0 = 159.0`',
          'Add the missing half-year of NOI on the purchase: `159.0 + 3.0 = 162.0`',
          'Remove NOI from the building no longer owned: `162.0 − 2.0 = 160.0`',
          'Grow by one year: `160.0 × 1.025 = **164.0**`'
        ],
        answer: 'The buildings Harbourgate owns today should produce 164.0 million of cash NOI over the next year. We use next year because a buyer pays for income to come, not income gone.' } },
      { p: 'Notice what NOI leaves out: head office costs, interest, depreciation and tax. It is the income of the buildings and not of the company. We come back to the missing head office costs in the next section.' },
      { h3: 'Stage 2: the cap rate and property value' },
      { p: 'The cap rate comes from recent sales of similar buildings, matched for type, quality and place. A mixed portfolio needs a rate for each type. Suppose warehouses of this quality have sold at 5.5% and food-anchored centres at 7.25%, and next year’s NOI splits 84.0 and 80.0.' },
      { worked: { title: 'Worked example: a blended cap rate and the value of the buildings', setup: 'Value each part at its own cap rate, find the blended rate, then value the whole.',
        steps: [
          'Warehouses: `84.0 ÷ 0.055 = 1,527.3`',
          'Shopping centres: `80.0 ÷ 0.0725 = 1,103.4`',
          'Total: `1,527.3 + 1,103.4 = 2,630.7`',
          'Blended cap rate: `164.0 ÷ 2,630.7 = 6.23%`, which we round to 6.25% because the evidence is not precise to a hundredth of a point',
          'Value of operating property: `164.0 ÷ 0.0625 = **2,624.0**`'
        ],
        answer: 'The buildings are worth about $2,624 million, well above their book value of 1,995.' } },
      { h3: 'Stage 3: other assets, liabilities and shares' },
      { p: 'Now go down the balance sheet and ask of each asset: **could it be turned into cash, and have I counted it already?** Cash, receivables, land and prepaid items pass. The straight-line rent receivable is out, because future rent is already in the cap rate value. Goodwill and deferred loan costs are out, because nobody would pay for them.' },
      { p: 'Land held for development goes in separately, because it earns no NOI and the cap rate value misses it. Use its market value of 75, not cost. Debt also goes in at market value where it differs: Harbourgate’s loans carry low fixed rates, so they are worth 920 and not 940.' },
      { table: { caption: 'Harbourgate net asset value ($ million, except per share)', head: ['Step', 'Amount', 'Running total'], rows: [
        ['Operating property (`164.0 ÷ 6.25%`)', '2,624', '2,624'],
        ['Cash', '40', '2,664'],
        ['Accounts receivable', '20', '2,684'],
        ['Land for development, at market value', '75', '2,759'],
        ['Prepaid items and other', '15', '2,774'],
        ['Gross asset value', '', '2,774'],
        ['Debt, at market value', '−920', '1,854'],
        ['Other liabilities', '−80', '1,774'],
        ['Net asset value', '', '1,774'],
        ['NAV per share (÷ 60 million)', '', '**$29.57**']
      ] } },
      { p: 'The share price is $28.00, so Harbourgate trades at a discount to NAV of `28.00 ÷ 29.57 − 1 = −5.3%`. You can buy its buildings through the stock market for a little less than they would cost in the private market.' },
      { trap: 'Four slips cost marks here: capitalising NOI that still includes straight-line rent, forgetting the year of growth, adding goodwill or the straight-line rent receivable to other assets, and dividing by REIT shares alone when OP units exist.' },
      { key: 'Clean cash NOI, grown one year, divided by the cap rate; add tangible other assets; subtract debt and liabilities; divide by shares and units. Harbourgate: $29.57.' }
    ] },

    { id: 'nav-limits', h: 'Reading NAV: cap rate risk, implied cap rates, premiums and discounts', los: [1, 2, 4], blocks: [
      { p: 'NAV looks exact, but one input is doing most of the work. Watch what happens when only the cap rate moves.' },
      { fig: { type: 'line', title: 'Harbourgate NAV per share falls quickly as the cap rate rises', x: 'Cap rate (%)', y: 'NAV per share ($)', series: [{ name: 'NAV per share', pts: [[5.25, 37.90], [5.75, 33.37], [6.25, 29.57], [6.75, 26.33], [7.25, 23.53]] }], marks: [{ x: 6.25, y: 29.57, label: 'Our estimate, $29.57' }], xTicks: [5.25, 5.75, 6.25, 6.75, 7.25] } },
      { worked: { title: 'Worked example: half a point on the cap rate', setup: 'Recompute NAV per share with a cap rate of 6.75% and compare the fall in property value with the fall in NAV. Net other items are `150 − 1,000 = −850`.',
        steps: [
          'Property value: `164.0 ÷ 0.0675 = 2,429.6`, a fall of `1 − 2,429.6 ÷ 2,624.0 = 7.4%`',
          'NAV: `2,429.6 − 850 = 1,579.6`',
          'Per share: `1,579.6 ÷ 60 = **$26.33**`, a fall of `1 − 26.33 ÷ 29.57 = 11.0%`'
        ],
        answer: 'Debt magnifies the move: a 7.4% drop in buildings is an 11.0% drop in NAV per share. An honest analyst quotes a NAV range, not one number.' } },
      { h3: 'Turning the question round: the implied cap rate' },
      { p: 'You need not argue about the right cap rate. Take the share price as given and solve for the cap rate it implies. Then ask whether you could buy such buildings privately at that yield.' },
      { formula: 'Implied cap rate = NOI_1 ÷ (Market cap + Debt + Other liabilities − Other assets)', name: 'Implied capitalisation rate', vars: [['NOI_1', 'forecast cash NOI for the next 12 months'], ['Market cap', 'share price × shares and units'], ['Other assets', 'the non-operating assets added in the NAV']] },
      { worked: { title: 'Worked example: what cap rate does $28.00 imply?', setup: 'Harbourgate has 60 million shares and units, 1,000 of debt and other liabilities, and 150 of other assets.',
        steps: [
          'Market capitalisation: `28.00 × 60 = 1,680`',
          'Value the market puts on the buildings: `1,680 + 1,000 − 150 = 2,530`',
          'Implied cap rate: `164.0 ÷ 2,530 = **6.48%**`'
        ],
        answer: 'Through the shares you buy these buildings at a 6.48% yield, against about 6.25% in the private market. A higher implied cap rate means cheaper shares, just as a higher yield means a cheaper bond.' } },
      { h3: 'Why a premium or a discount may be deserved' },
      { p: 'A gap between price and NAV is a question, not an answer. NAV values the buildings standing still. It ignores the people, the plans and the running costs of the company around them.' },
      { table: { caption: 'What can justify a gap between price and NAV', head: ['Premium to NAV', 'Discount to NAV'], rows: [
        ['Skilled managers who create value when they buy, build and let', 'Weak managers or a record of overpaying'],
        ['Profitable development pipeline', 'High head office costs'],
        ['Liquid shares, where a building is slow to sell', 'Heavy debt or loans falling due soon'],
        ['Cheap access to capital', 'Conflicts of interest and poor governance'],
        ['Investors expect property values to rise', 'Investors expect property values to fall']
      ] } },
      { p: 'The last row is the subtle one. Cap rates come from past sales, which are few and were agreed months ago. Share prices move every second. When rates jump, REIT shares fall at once and appear to trade at a discount to NAV. Often it is NAV that is out of date.' },
      { p: 'Head office cost is the easiest item to test. Harbourgate spends 15.0 a year on it, and NAV never deducts it. Capitalised at 6.25%, that is `15.0 ÷ 0.0625 = 240`, or `240 ÷ 60 = $4.00` a share. So a REIT whose managers add nothing should trade below NAV. A price near NAV means the market thinks they roughly earn their keep.' },
      { h3: 'The main weaknesses of NAV' },
      { list: [
        '**The cap rate is a judgement.** Few sales are truly comparable, and small changes matter a great deal.',
        '**Private values may not fit public shares.** Private owners may accept different returns, use more debt or value control. A stock investor cannot sell the buildings.',
        '**A large portfolio may not fetch the sum of its parts.** Selling everything at once could push prices down, while a rare, high-quality set might earn a premium.',
        '**It is a snapshot.** It gives little credit for growth beyond year one, except through the cap rate.',
        '**It misses income that is not rent**, such as fees for managing other people’s property. Value that separately, usually with a multiple.'
      ] },
      { trap: 'A discount to NAV is not proof that a share is cheap, and a premium is not proof that it is dear. First ask whether NAV is stale, whether debt is high, and whether management deserves more or less than the bricks.' },
      { key: 'NAV per share is very sensitive to the cap rate, and debt amplifies it. Premiums reflect valued management and growth; discounts reflect overheads, debt, distrust or stale NAV.' }
    ] },

    { id: 'ffo', h: 'Funds from operations: earnings that make sense for buildings', los: [3], blocks: [
      { p: 'Now switch views. Forget the buildings and treat Harbourgate as a company with earnings. The usual measure would be net income, which was 58.0 million, or `58.0 ÷ 60 = $0.97` a share. Yet it paid a dividend of $1.12. Is it paying out more than it earns?' },
      { p: 'No. Net income is a poor guide here because of **depreciation**. Accounting assumes a building wears out steadily to nothing. A machine does. A well-maintained building in a good place usually keeps its value or gains, because the land rises and repairs are already charged as expenses. A 58.0 charge that is not cash and does not match any fall in value makes profit look far too small.' },
      { def: ['Funds from operations (FFO)', 'Net income with depreciation and amortisation of real estate added back, and with gains and losses on property sales, and write-downs of property, removed. The definition often taught also removes deferred tax charges and gains or losses on restructuring debt.'] },
      { formula: 'FFO = Net income + Real estate depreciation − Gains on sales + Losses on sales and impairments', name: 'Funds from operations', where: 'Add any deferred tax charge as well. Take the FFO of the whole partnership and divide by shares plus OP units.' },
      { p: 'Each step has a reason. Depreciation on real estate goes back because it does not track value. Gains and losses on sales go out because they are one-off and say nothing about continuing rent. Property impairments go out because they are really extra depreciation or an early loss on sale.' },
      { worked: { title: 'Worked example: Harbourgate’s FFO, line by line', setup: 'Use the income statement: net income 58.0, depreciation 60.0 of which 58.0 is on real estate, gain on sale 10.0, impairment 4.0.',
        steps: [
          'Start with net income: 58.0',
          'Add back real estate depreciation only: `58.0 + 58.0 = 116.0`. The 2.0 on office equipment stays as an expense, since desks and computers do wear out',
          'Remove the gain on sale: `116.0 − 10.0 = 106.0`',
          'Add back the impairment: `106.0 + 4.0 = **110.0**`',
          'Per share: `110.0 ÷ 60 = **$1.83**`',
          'Check from the top down: `165.0 − 15.0 − 38.0 − 2.0 = 110.0`, which is NOI less head office costs, interest and equipment depreciation'
        ],
        answer: 'FFO of $1.83 a share is nearly twice net income of $0.97. The dividend of $1.12 is `1.12 ÷ 1.83 = 61%` of FFO, which is comfortable.' } },
      { p: 'The top-down check is worth remembering. **FFO is NOI less head office costs and interest**, plus or minus small items. NOI belongs to the buildings and FFO belongs to the shareholders. That is why debt affects FFO but not NOI.' },
      { trap: 'Gains are subtracted and losses are added back. Candidates often reverse them. Ask what the item did to net income, then undo it.' },
      { p: 'Companies under IFRS that carry property at fair value do not depreciate it at all. Instead, net income includes unrealised valuation gains and losses. The idea of FFO is unchanged: take those valuation changes out, along with gains on sales, to reach recurring earnings.' },
      { key: 'FFO = net income + real estate depreciation − gains (+ losses and impairments) on property. It measures recurring earnings after interest but before the cost of keeping buildings competitive.' }
    ] },

    { id: 'affo', h: 'Adjusted FFO: what shareholders can really be paid', los: [3], blocks: [
      { p: 'FFO goes too far. By adding back all depreciation it pretends that buildings need no spending at all. In fact roofs leak, lifts age, and a new tenant wants the space refitted and the letting agent wants a fee. FFO also counts rent that has not been received. **Adjusted funds from operations (AFFO)** repairs both faults.' },
      { def: ['Adjusted funds from operations (AFFO)', 'FFO less non-cash rent and less the recurring spending needed to keep the existing income: maintenance capital expenditure, tenant improvements and leasing commissions. Also called cash available for distribution or funds available for distribution.'] },
      { formula: 'AFFO = FFO − Non cash rent − Maintenance capex − Leasing costs + Other non cash expenses', name: 'Adjusted funds from operations', vars: [['Leasing costs', 'tenant improvements and leasing commissions'], ['Maintenance capex', 'recurring capital spending that keeps the buildings as they are']] },
      { p: 'Only spending that **maintains** income is deducted. Spending that raises income, such as an extension or a new building, is an investment. If you deducted it, you would punish a REIT for growing.' },
      { worked: { title: 'Worked example: Harbourgate’s AFFO', setup: 'FFO is 110.0. The accounts show straight-line rent of 6.0 and non-cash interest of 2.0. The cash flow statement shows maintenance capital spending of 12.0 and tenant improvements and leasing commissions of 10.0. It also shows 30.0 spent on a new warehouse.',
        steps: [
          'Remove rent not yet received: `110.0 − 6.0 = 104.0`',
          'Deduct maintenance spending: `104.0 − 12.0 = 92.0`',
          'Deduct leasing costs: `92.0 − 10.0 = 82.0`',
          'Add back non-cash interest: `82.0 + 2.0 = **84.0**`',
          'Ignore the 30.0 on the new warehouse. It is growth spending',
          'Per share: `84.0 ÷ 60 = **$1.40**`'
        ],
        answer: 'Harbourgate can pay about $1.40 a share without running down its buildings. The dividend of $1.12 is `1.12 ÷ 1.40 = 80%` of that, so it is covered with a modest cushion.' } },
      { fig: { type: 'bars', title: 'Four measures of Harbourgate’s year, per share', unit: '$', dp: 2, items: [['Net income', 0.97, 'Depressed by depreciation'], ['FFO', 1.83, 'Depreciation and one-offs removed'], ['AFFO', 1.40, 'Upkeep and non-cash rent removed'], ['Dividend', 1.12, '80% of AFFO']] } },
      { h3: 'Which one should you trust?' },
      { p: 'AFFO is the better measure of economic income, and so the better anchor for dividends and value. Its weakness is that it takes **judgement**. No accounting rule defines it, companies choose their own adjustments, and the line between maintenance and growth spending is blurred. FFO is cruder but more standard, so it is easier to compare between companies and more widely forecast.' },
      { p: 'The gap between the two is informative in itself. Harbourgate’s AFFO is `84.0 ÷ 110.0 = 76%` of FFO. Office and hotel REITs tend to have a wide gap because upkeep and refitting are costly. Triple-net landlords and storage owners tend to have a narrow one.' },
      { tip: 'Remember the ladder: NOI belongs to the buildings, FFO is after head office and interest, AFFO is after upkeep. Each step down is closer to cash in a shareholder’s hand.' },
      { trap: 'A dividend above net income is normal for a REIT. A dividend above AFFO is the warning sign, because the shortfall must come from borrowing, selling buildings or issuing shares.' },
      { key: 'AFFO = FFO less non-cash rent, maintenance spending and leasing costs. It is the closest measure of sustainable dividend capacity, but companies define it differently.' }
    ] },
    { id: 'multiples', h: 'Valuing with P/FFO and P/AFFO', los: [3, 4], blocks: [
      { p: 'With a sensible earnings figure in hand, relative value works just as it does for any share: find what the market pays for a unit of earnings at similar companies, then apply that to yours. For REITs the multiples are **price to FFO** and **price to AFFO**. They play the part that P/E plays elsewhere.' },
      { formula: 'Value = FFO per share × Peer price to FFO; Value = AFFO per share × Peer price to AFFO', name: 'Relative value of a REIT share', where: 'Match the timing: a multiple of next year’s FFO goes with next year’s FFO per share.' },
      { p: 'Harbourgate’s FFO and AFFO are both expected to grow 4% next year. Forecast FFO is `1.8333 × 1.04 = 1.9067`, or $1.907 a share, and forecast AFFO is `1.40 × 1.04 = $1.456`. At $28.00 the share trades on `28.00 ÷ 1.907 = 14.7` times forecast FFO and `28.00 ÷ 1.456 = 19.2` times forecast AFFO.' },
      { table: { caption: 'Harbourgate’s peers, on next year’s forecasts', head: ['REIT', 'Price', 'FFO per share', 'P/FFO', 'AFFO per share', 'P/AFFO'], rows: [
        ['Stonebridge Logistics (warehouses)', '$45.00', '$2.50', '18.0x', '$2.00', '22.5x'],
        ['Kestrel Property (mixed)', '$24.00', '$1.60', '15.0x', '$1.25', '19.2x'],
        ['Fairmead Centres (shops)', '$18.00', '$1.50', '12.0x', '$1.00', '18.0x'],
        ['Average', '', '', '15.0x', '', '19.9x']
      ] } },
      { worked: { title: 'Worked example: Harbourgate on peer multiples', setup: 'Harbourgate is about half warehouses and half shopping centres, so the average of the three peers is a fair starting point.',
        steps: [
          'P/FFO value: `15.0 × 1.9067 = **$28.60**`',
          'P/AFFO value: `19.9 × 1.456 = **$28.97**`',
          'Compare with the $28.00 price: the shares look `28.60 ÷ 28.00 − 1 = 2.1%` cheap on FFO and `28.97 ÷ 28.00 − 1 = 3.5%` cheap on AFFO'
        ],
        answer: 'Peers suggest $28.60 to $28.97. That is close enough to the price to say fairly valued. The P/AFFO multiple is always the higher of the two when AFFO is smaller, so never compare one company’s P/FFO with another’s P/AFFO.' } },
      { h3: 'Why analysts like these multiples' },
      { list: [
        '**Familiar.** Investors who own many kinds of shares can place a REIT beside other companies.',
        '**Available.** Forecasts of FFO, in particular, are published widely.',
        '**Quick.** They work with growth forecasts and debt figures to give a fast ranking of a sector.'
      ] },
      { h3: 'Where they fall short' },
      { list: [
        '**Idle assets are missed.** Land, empty buildings and projects under way earn no FFO yet. Harbourgate’s land is worth `75 ÷ 60 = $1.25` a share that a multiple of FFO does not see. Add it separately if the peers hold little land.',
        '**Debt distorts the comparison.** Borrowing raises FFO per share but adds risk, so a heavily indebted REIT should trade on a lower multiple. Comparing EV/EBITDA as well helps.',
        '**Quality differs.** FFO ignores upkeep, one-off items creep in, and AFFO is not defined the same way by everyone. Recalculate it for every peer.',
        '**The whole peer group can be wrong.** A multiple tells you cheap against others, not cheap.'
      ] },
      { trap: 'Read the question for "trailing" or "forward". Multiplying last year’s FFO of $1.8333 by a multiple based on next year’s forecasts would give $27.50 and understate the value.' },
      { key: 'Value per share = forecast FFO (or AFFO) per share × the matching peer multiple; use the same year and the same definition, and adjust for debt, land and growth.' }
    ] },

    { id: 'multiple-drivers', h: 'What makes a REIT deserve a higher multiple', los: [3, 4], blocks: [
      { p: 'Among Harbourgate’s peers one REIT trades at 18 times FFO and another at 12. That is not random. A multiple is a discounted dividend model squeezed into one number, so whatever raises dividends, raises growth or lowers risk raises the multiple.' },
      { formula: 'P_0 ÷ FFO_1 = (D_1 ÷ FFO_1) ÷ (r − g)', name: 'Justified forward P/FFO with constant growth', vars: [['D_1', 'next year’s dividend per share'], ['FFO_1', 'next year’s FFO per share'], ['r', 'required return on equity'], ['g', 'long-run dividend growth']], where: 'Use AFFO in place of FFO for the justified P/AFFO.' },
      { worked: { title: 'Worked example: the multiple Harbourgate’s fundamentals support', setup: 'Next year’s dividend is $1.176, forecast FFO is $1.907 and forecast AFFO is $1.456. Take a required return of 7.5% and growth of 3.0% for ever.',
        steps: [
          'Payout of FFO: `1.176 ÷ 1.907 = 61.7%`',
          'Justified P/FFO: `0.617 ÷ (0.075 − 0.030) = **13.7**`',
          'Payout of AFFO: `1.176 ÷ 1.456 = 80.8%`',
          'Justified P/AFFO: `0.808 ÷ 0.045 = **17.9**`'
        ],
        answer: 'Both sit below the market multiples of 14.7 and 19.2. At 3% growth for ever the price is a little rich. The market must be expecting something better, such as a few years of faster growth, which is what we model next.' } },
      { p: 'Read the formula as a list of drivers:' },
      { list: [
        '**Expected growth.** The strongest driver. Rents below market, a good development pipeline and landlord-friendly cities all raise it.',
        '**Risk of the income.** Long leases to strong tenants lower the required return. Hotels and weak malls raise it.',
        '**Leverage.** More debt means riskier FFO and a lower multiple.',
        '**Upkeep.** Two REITs with equal FFO are not equal if one spends a third of it on refitting. The one with lower upkeep deserves a higher P/FFO.',
        '**Cost of capital.** Falling interest rates lower the required return and raise all multiples.',
        '**Management and governance.** Trusted managers are paid for in advance.'
      ] },
      { p: 'This explains the table. Stonebridge Logistics owns warehouses, with quick growth and little upkeep, so it earns 18 times. Fairmead owns shopping centres, with slower growth and more spending on tenants, so it earns 12.' },
      { eg: 'A REIT with a high multiple is like a flat in a street everyone wants. You pay more per room because of where the street is heading, not because the rooms are larger.' },
      { key: 'High growth, safe income, low debt, low upkeep and good management justify a higher multiple; check these before you call a low multiple cheap.' }
    ] },

    { id: 'reit-growth', h: 'Where REIT growth comes from, and when buying buildings helps', los: [3, 4], blocks: [
      { p: 'To discount dividends you need a growth rate you can defend. A REIT grows in two ways. **Internal growth** comes from the buildings it already has. **External growth** comes from buying or building more.' },
      { h3: 'Internal growth' },
      { p: 'Internal sources are higher rents, better occupancy and cost control. Two things amplify them. Debt with fixed interest turns a small rise in NOI into a larger rise in FFO. And the part of AFFO not paid out can be reinvested.' },
      { worked: { title: 'Worked example: building Harbourgate’s medium-term growth rate', setup: 'Assume 3% NOI growth on 164.0, flat interest and head office costs, forecast FFO of 114.4 million, and dividends of $1.176 against AFFO of $1.456. Retained cash earns 6.25%.',
        steps: [
          'Extra NOI: `164.0 × 3% = 4.92`',
          'As a share of FFO: `4.92 ÷ 114.4 = 4.3%`',
          'Retained cash: `(1.456 − 1.176) × 60 = 16.8` million',
          'Income from reinvesting it: `16.8 × 6.25% = 1.05`, or `1.05 ÷ 114.4 = 0.9%` of FFO',
          'Total: `4.3% + 0.9% = **5.2%**`'
        ],
        answer: 'Growth of about 5% a year is reasonable for a few years. It cannot last for ever: loans must be refinanced at new rates and costs rise too. For the long run we use 3%.' } },
      { h3: 'External growth and accretion' },
      { p: 'Buying a building adds NOI, but it also needs new debt and new shares. The purchase is **accretive** if FFO per share goes up and **dilutive** if it goes down. The answer depends on the share price as much as on the building.' },
      { worked: { title: 'Worked example: the same building at two share prices', setup: 'Harbourgate can buy warehouses for 120 million at a 5.75% cap rate, using 48 million of debt at 5% and 72 million of new shares. Forecast FFO before the deal is 114.4 million on 60 million shares, or $1.907 a share. Compare issuing at $28.00 and at $36.00.',
        steps: [
          'New NOI: `120 × 5.75% = 6.9`. New interest: `48 × 5% = 2.4`. Extra FFO: `6.9 − 2.4 = 4.5`',
          'Total FFO after the deal: `114.4 + 4.5 = 118.9`',
          'At $28.00: new shares `72 ÷ 28.00 = 2.571` million, so FFO per share is `118.9 ÷ 62.571 = **$1.900**`, slightly dilutive',
          'At $36.00: new shares `72 ÷ 36.00 = 2.0` million, so FFO per share is `118.9 ÷ 62.0 = **$1.918**`, accretive'
        ],
        answer: 'The building did not change; the price of the paper used to pay for it did. The new equity earns `4.5 ÷ 72 = 6.25%`. At $28.00 the existing FFO yield is `1.907 ÷ 28.00 = 6.8%`, which is higher, so FFO per share falls. At $36.00 it is 5.3%, so FFO per share rises.' } },
      { p: 'This shows why the premium to NAV matters in practice. A REIT trading above NAV can issue shares and grow. A REIT trading below NAV destroys value each time it issues, and may do better by selling buildings and buying back its own shares.' },
      { trap: 'Accretive does not mean valuable. Swapping expensive equity for cheap short-term debt will raise FFO per share while making the shares riskier. Value is created when a building is bought for less than it is worth, or when shares are issued for more than NAV.' },
      { key: 'Internal growth is rents, occupancy and retained cash, amplified by debt; external growth adds value only when the return on new buildings beats the true cost of the capital used.' }
    ] },

    { id: 'dcf', h: 'Discounted cash flow: the dividend discount model for REITs', los: [4], blocks: [
      { p: 'The last method goes back to first principles: a share is worth the present value of the cash it will pay you. REITs suit the **dividend discount model** unusually well. They are obliged to pay out most of their income, so dividends track cash earnings closely, and long leases make the next few years fairly easy to forecast.' },
      { p: 'You know the machinery from the chapter on discounted dividend valuation. The usual shape for a REIT is two or three stages: a few years forecast one by one from the leases, then a steady rate that cannot be higher than the long-run growth of the economy.' },
      { formula: 'V_0 = Σ_(t=1)^n D_t ÷ (1 + r)^t + TV_n ÷ (1 + r)^n; TV_n = D_(n+1) ÷ (r − g)', name: 'Multi-stage dividend discount model', vars: [['D_t', 'dividend per share in year t'], ['TV_n', 'terminal value at year n'], ['r', 'required return on equity'], ['g', 'growth in dividends after year n']] },
      { worked: { title: 'Worked example: Harbourgate’s value from its dividends', setup: 'The last dividend was $1.12. We expect 5% growth for three years and 3% after that. For the required return use the CAPM, with a risk-free rate of 3.75%, a beta of 0.75 and an equity risk premium of 5%.',
        steps: [
          'Required return: `3.75% + 0.75 × 5% = 7.5%`',
          'Dividends: `D₁ = 1.12 × 1.05 = 1.1760`, `D₂ = 1.2348`, `D₃ = 1.2965`',
          'Year 4 dividend, growing at 3%: `D₄ = 1.2965 × 1.03 = 1.3354`',
          'Terminal value at year 3: `1.3354 ÷ (0.075 − 0.030) = 29.676`',
          'Present values of the three dividends: `1.1760 ÷ 1.075 = 1.0940`, `1.2348 ÷ 1.075² = 1.0685` and `1.2965 ÷ 1.075³ = 1.0437`, which add to 3.206',
          'Present value of the terminal value: `29.676 ÷ 1.075³ = 23.888`',
          'Value: `3.206 + 23.888 = **$27.09**`'
        ],
        answer: 'The dividends support $27.09, about 3% below the $28.00 price. The terminal value supplies `23.888 ÷ 27.09 = 88%` of it, which is typical, and which is why the long-run inputs deserve the most care.' } },
      { fig: { type: 'timeline', title: 'The cash flows in the model, per share', note: 'Year 3 combines the third dividend of 1.2965 and the terminal value of 29.676.', from: 0, to: 3, unit: 'Year', flows: [[1, '1.18', 'dividend'], [2, '1.23', 'dividend'], [3, '30.97', 'total']] } },
      { table: { caption: 'Harbourgate’s value under different long-run inputs', head: ['Required return', 'Growth 2.5%', 'Growth 3.0%', 'Growth 3.5%'], rows: [
        ['7.0%', '$27.34', '$30.49', '$34.53'],
        ['7.5%', '$24.60', '$27.09', '$30.21'],
        ['8.0%', '$22.36', '$24.38', '$26.85']
      ] } },
      { p: 'Half a point on growth or on the required return moves the value by two to three dollars or more. So always test the terminal value. One check is the multiple it implies. The second is the reverse question: what growth would justify the price? With everything else fixed, $28.00 needs long-run growth of about 3.2%, a believable number.' },
      { h3: 'Points special to REITs' },
      { list: [
        '**Model the lease expiries.** The first stage should reflect rents rolling to market, not a smooth guess.',
        '**Test the payout.** A dividend above AFFO is not sustainable, so growing it for ever overstates value. Some analysts discount AFFO and not the dividend; then growth must be lower, because no cash is kept to fund it.',
        '**A terminal value can use another method**, such as a P/AFFO multiple or the NAV forecast at that date.',
        '**Keep the discount rate honest.** It must reflect the REIT’s own debt and property type. A cap rate is not a required return on equity.'
      ] },
      { trap: 'Do not use the cap rate as the discount rate for dividends. The cap rate already has growth netted off, applies to the buildings before debt, and is a yield on NOI. The dividend model needs the full required return on equity.' },
      { key: 'Forecast dividends in stages, discount at the required return on equity, and test the terminal value. Harbourgate’s dividends are worth $27.09 a share.' }
    ] },

    { id: 'four-answers', h: 'One REIT, four answers: comparing the methods', los: [1, 3, 4], blocks: [
      { p: 'We now have four values and a price. Real analysis starts here, because the job is not to average them but to understand the gaps.' },
      { fig: { type: 'bars', title: 'Harbourgate per share: four values against the price', unit: '$', dp: 2, items: [['Net asset value', 29.57, 'What the buildings would fetch'], ['P/AFFO', 28.97, 'What peers sell for, on cash earnings'], ['P/FFO', 28.60, 'What peers sell for, on FFO'], ['Dividend discount', 27.09, 'What the dividends are worth'], ['Market price', 28.00, 'What you pay today']] } },
      { table: { caption: 'What each method sees and misses', head: ['Method', 'Question it answers', 'Sees', 'Misses'], rows: [
        ['NAV', 'What are the buildings worth privately?', 'Every asset, including idle land', 'Head office cost, management skill, growth plans'],
        ['P/FFO', 'What do investors pay for similar earnings?', 'Current market mood, debt cost', 'Upkeep, idle land, differences in debt'],
        ['P/AFFO', 'What do they pay for similar cash earnings?', 'Upkeep and non-cash rent', 'Idle land; definitions vary'],
        ['Dividend discount', 'What is the cash stream worth to a holder?', 'Growth, payout and risk directly', 'Private market prices; very sensitive to inputs']
      ] } },
      { h3: 'Why NAV is the highest here' },
      { p: 'Three things explain it. NAV ignores head office costs, which we valued at $4.00 a share. It includes $1.25 a share of land that earns nothing yet. And it uses private market cap rates, which imply more optimism than our 3% long-run growth. If long-run growth were about 3.4%, the dividend model would give the same $29.57.' },
      { p: 'The dividend model is lowest because it only credits cash that reaches shareholders, after every cost, at growth we chose to be cautious about. The multiples lie between the two, as they often do, because they borrow the market’s view of growth.' },
      { worked: { title: 'Worked example: reaching a conclusion', setup: 'Weigh the evidence and say whether Harbourgate is a buy at $28.00.',
        steps: [
          'Range of values: $27.09 to $29.57. The price is inside it',
          'Simple average: `(29.57 + 28.60 + 28.97 + 27.09) ÷ 4 = $28.56`, about 2% above the price',
          'Is any method unusually weak here? NAV rests on a good sample of recent sales, and the peers match the property mix, so no method should be thrown out',
          'What would change the view? A cap rate of 6.75% gives a NAV of $26.33, below the price. Long-run growth of 3.5% gives a dividend value of $30.21, above it'
        ],
        answer: 'The shares look fairly valued. The gap of about 2% is far smaller than the uncertainty in the inputs, so it is not a reason to buy on its own.' } },
      { h3: 'When the methods disagree sharply' },
      { list: [
        '**High NAV value, low P/FFO value:** often a REIT rich in land and projects, or with poorly let buildings. The assets exist but do not earn yet.',
        '**Low NAV value, high P/FFO value:** often a REIT with heavy cheap debt, fee income or short-lived above-market rents. FFO looks good and the buildings do not back it.',
        '**High P/FFO value, low P/AFFO value:** upkeep is heavy. Trust AFFO.',
        '**Low dividend value, high on everything else:** the payout may be held back, or the growth you assumed is too low.'
      ] },
      { p: 'Which method leads depends on the purpose. A bidder who would sell the buildings leans on NAV. A stock picker choosing between listed REITs leans on multiples. A long-term holder who wants income leans on dividends.' },
      { trap: 'If an exam item asks which method "best reflects" a liquidation or takeover, the answer is NAV. If it asks which one captures management’s value and expected growth, it is a market multiple or a discounted cash flow.' },
      { key: 'NAV prices the bricks, multiples price the earnings against peers and the dividend model prices the cash. Explain the gaps before you trust any one number.' }
    ] },

    { id: 'public-private', h: 'Public or private: which way to own property', los: [5], blocks: [
      { p: 'An investor who wants property can buy a building, join a private fund, or buy REIT shares. The bricks may be the same in each case. What differs is control, cost, liquidity, tax and how the price is set.' },
      { h3: 'What listed securities offer' },
      { list: [
        '**Liquidity.** Shares trade in seconds at low cost. Selling a building takes months and costs several per cent of its value.',
        '**Small stakes and easy diversification.** The price of one share buys a slice of hundreds of buildings in many cities.',
        '**Professional management.** A specialist team runs the property, and you need no expertise of your own.',
        '**Access to top-quality property.** Few investors could buy a leading data centre or mall alone.',
        '**Transparency.** Listed companies publish audited accounts, answer to a board and are followed by analysts.',
        '**Limited liability.** The most you can lose is what you paid for the shares.',
        '**Tax-efficient income.** With REIT status there is no corporate layer, and yields are usually above those of the wider stock market.'
      ] },
      { h3: 'What they cost you' },
      { list: [
        '**No control.** You cannot choose the tenant, the debt or the time to sell. A direct owner can.',
        '**Stock market swings.** Share prices react to market mood even when rents have not changed.',
        '**Structure costs.** Listing, compliance and head office costs come out of your return. They weigh most on small REITs.',
        '**Less tax flexibility.** A direct owner can often use property losses against other income and choose when to sell. REIT losses do not pass through to shareholders, and dividends are often taxed as ordinary income.',
        '**Little growth from retained cash**, as we saw. A REIT may have to issue shares at a bad price, for example to repay debt in a crisis.',
        '**Possible conflicts of interest**, such as those between shareholders and OP unit holders or an external manager.'
      ] },
      { table: { caption: 'Listed REITs, private funds and direct ownership', head: ['', 'Listed REIT', 'Private fund', 'Direct ownership'], rows: [
        ['Minimum size', 'One share', 'High', 'Very high'],
        ['Liquidity', 'Daily, through the exchange', 'Low; exits limited or only at the end', 'Very low'],
        ['Pricing', 'Market price, every second', 'Appraisal, often quarterly', 'Appraisal or sale'],
        ['Control', 'None beyond a vote', 'Little; manager decides', 'Full'],
        ['Costs', 'Head office costs inside the company', 'Management and performance fees', 'Your own time or a paid manager'],
        ['Diversification', 'Easy', 'Moderate', 'Hard']
      ] } },
      { h3: 'Is listed property really riskier?' },
      { p: 'Reported figures say yes: REIT returns look far more volatile than private property indexes. Be careful with that comparison. Private values come from **appraisals**, which lean on past sales and past appraisals, so the index is smoothed and late. The previous chapter covers this bias. REITs also carry debt inside them, while many private indexes are reported without debt.' },
      { worked: { title: 'Worked example: which price is telling the truth?', setup: 'In a sudden rise in interest rates, Harbourgate’s share price falls 20% to $22.40. No appraisal has been updated, so published NAV stays at $29.57. Find the new discount and implied cap rate.',
        steps: [
          'Discount: `22.40 ÷ 29.57 − 1 = **−24.2%**`',
          'New market value of the buildings: `22.40 × 60 + 1,000 − 150 = 2,194`',
          'New implied cap rate: `164.0 ÷ 2,194 = **7.47%**`, up from 6.48%'
        ],
        answer: 'The stock market says cap rates should be a full point higher. Private appraisals say nothing has happened. The truth is probably between the two: shares can overshoot, but appraisals will most likely drift down over the next year. The smooth private return is partly just a slow one.' } },
      { p: 'This leads to a well-known pattern. Over months, REITs behave a lot like other shares. Over several years, their returns follow private property much more closely, because both rest on the same rents. Share prices also tend to move first. So a REIT gives less diversification than an appraisal-based index suggests in the short run, and more genuine property exposure than its daily moves suggest in the long run.' },
      { h3: 'Matching the investor to the vehicle' },
      { p: 'A small saver, or any fund that must meet withdrawals, needs the liquidity of listed shares. A large pension fund with a horizon of decades can accept illiquidity in return for control and calmer reported values, and may use REITs to fill gaps such as data centres.' },
      { p: 'A wealthy owner with a large untaxed gain may prefer to hold the building or swap it for OP units. Many large investors hold both, and move towards whichever is cheaper: listed when REITs trade well below NAV, private when they trade well above.' },
      { trap: 'Low reported volatility in private real estate is not evidence of low risk. Appraisal smoothing understates both its volatility and its correlation with other assets.' },
      { key: 'Listed real estate gives liquidity, diversification, transparency and small minimums at the price of control, tax flexibility and stock market volatility; private vehicles reverse the bargain.' }
    ] }
  ],
  recap: [
    'Listed real estate comes as equity (REITs and REOCs) or debt (mortgage REITs, MBS and CMBS), and equity owners take both the upside and the first losses.',
    'A REIT pays little or no corporate tax if it holds mostly real estate and pays out most of its taxable income, so it retains little and depends on outside capital.',
    'UPREITs and DOWNREITs let property owners swap buildings for partnership units and defer tax; count those units in every per-share figure.',
    'Property types differ by what drives them and how soon rents reset: hotels nightly, storage monthly, flats yearly, offices over many years.',
    'NAV per share is next year’s cash NOI divided by a cap rate, plus other tangible assets, less debt and liabilities, divided by shares and units.',
    'Before capitalising, remove straight-line rent, adjust for buildings bought or sold in the year, and add a year of growth; leave out goodwill and deferred costs.',
    'NAV depends heavily on the cap rate, debt magnifies errors, and a premium or discount may be deserved or may mean that NAV is stale.',
    'FFO adds real estate depreciation back to net income and removes gains, losses and impairments on property.',
    'AFFO also removes non-cash rent, maintenance spending and leasing costs, and is the best guide to a sustainable dividend.',
    'P/FFO and P/AFFO value a REIT against peers; higher growth, safer income, lower debt and lower upkeep justify higher multiples.',
    'The dividend discount model suits REITs because payouts are high and leases are long, but most of the value sits in the terminal value.',
    'Harbourgate was worth $29.57 on NAV, $28.60 on P/FFO, $28.97 on P/AFFO and $27.09 on dividends, against a price of $28.00: fairly valued.',
    'Listed property offers liquidity, diversification and transparency; private property offers control and tax flexibility, and its calm returns are partly appraisal smoothing.'
  ],
  formulas: [
    ['Net asset value per share', 'NAVPS = (NOI_1 ÷ Cap rate + Other assets − Debt − Other liabilities) ÷ Shares'],
    ['Implied cap rate', 'Implied cap rate = NOI_1 ÷ (Market cap + Debt + Other liabilities − Other assets)'],
    ['Premium or discount to NAV', 'Premium = Price ÷ NAVPS − 1'],
    ['Funds from operations', 'FFO = Net income + Real estate depreciation − Gains on sales + Losses on sales and impairments'],
    ['Adjusted funds from operations', 'AFFO = FFO − Non cash rent − Maintenance capex − Leasing costs + Other non cash expenses'],
    ['Value from P/FFO', 'V_0 = FFO per share × Peer multiple'],
    ['Value from P/AFFO', 'V_0 = AFFO per share × Peer multiple'],
    ['Justified forward P/FFO', 'P_0 ÷ FFO_1 = (D_1 ÷ FFO_1) ÷ (r − g)'],
    ['Dividend discount model', 'V_0 = Σ_(t=1)^n D_t ÷ (1 + r)^t + TV_n ÷ (1 + r)^n'],
    ['Terminal value', 'TV_n = D_(n+1) ÷ (r − g)']
  ],
  glossary: [
    ['REIT', 'A company or trust that owns or finances real estate and avoids most corporate tax by paying out most of its income.'],
    ['REOC', 'A listed real estate company without REIT status: taxed normally, but free to retain cash and develop.'],
    ['Mortgage REIT', 'A REIT that owns loans or mortgage-backed securities and earns the gap between asset yields and funding costs.'],
    ['CMBS', 'Commercial mortgage-backed securities: bonds paid from a pool of loans on commercial property.'],
    ['Balloon risk', 'The risk that a borrower cannot refinance the large principal payment due at the end of a loan.'],
    ['UPREIT', 'A REIT that holds its properties through one operating partnership.'],
    ['DOWNREIT', 'A REIT that owns some properties directly and others through partnerships.'],
    ['OP units', 'Units in the operating partnership, usually exchangeable one for one for REIT shares.'],
    ['Cash NOI', 'Net operating income with straight-line and other non-cash rent removed.'],
    ['Straight-line rent', 'Rent averaged evenly over a lease for accounting, whatever cash is received each year.'],
    ['Same-store NOI growth', 'Growth in NOI from properties owned in both periods.'],
    ['In-place rent', 'The rent existing tenants pay now, as opposed to the rent a new lease would earn.'],
    ['NAV per share', 'Market value of property and other tangible assets, less all liabilities, per share and unit.'],
    ['Implied cap rate', 'The cap rate at which NAV would equal the current share price.'],
    ['FFO', 'Net income with real estate depreciation added back and property gains, losses and impairments removed.'],
    ['AFFO', 'FFO less non-cash rent, maintenance capital spending and leasing costs.'],
    ['Leasing commissions', 'Fees paid to agents for finding tenants, deducted in AFFO.'],
    ['Accretive', 'Raising FFO or AFFO per share; the opposite is dilutive.'],
    ['RevPAR', 'Revenue per available room: average room rate times occupancy.'],
    ['Percentage rent', 'Rent equal to a share of a tenant’s sales above a set level.']
  ],
  checks: [
    ['110/60*1.04', '1.9067'],
    ['23.888/27.094*100', '88'],
    ['(29.57+28.60+28.97+27.09)/4/28*100-100', '2'],
    ['700*.055', '38.5'],
    ['600*.045', '27.0'],
    ['700*.055-600*.045', '11.5'],
    ['600*.055', '33.0'],
    ['700*.055-600*.055', '5.5'],
    ['700*.03', '21.0'],
    ['100*(1-.25)*(1-.2)', '60'],
    ['100*(1-.3)', '70'],
    ['(50-12)*.2', '7.6'],
    ['50-(50-12)*.2', '42.4'],
    ['(11.5/9.2-1)*100', '25.0'],
    ['.12*(11.5/9.2-1)*100', '3.0'],
    ['250-85', '165.0'],
    ['250-85-15-60-38-4+10', '58.0'],
    ['1995+40+20+18+60+15+12+10', '2,170'],
    ['2170-940-80', '1,150'],
    ['1150/60', '19.17'],
    ['100+105+110+115+120', '550'],
    ['165-6', '159.0'],
    ['165-6+3', '162.0'],
    ['165-6+3-2', '160.0'],
    ['(165-6+3-2)*1.025', '164.0'],
    ['84/.055', '1,527.3'],
    ['80/.0725', '1,103.4'],
    ['84/.055+80/.0725', '2,630.7'],
    ['164/(84/.055+80/.0725)*100', '6.23'],
    ['164/.0625', '2,624.0'],
    ['2624+40', '2,664'],
    ['2624+40+20', '2,684'],
    ['2624+40+20+75', '2,759'],
    ['2624+40+20+75+15', '2,774'],
    ['2774-920', '1,854'],
    ['2774-920-80', '1,774'],
    ['(164/.0625+150-1000)/60', '29.57'],
    ['(28/((164/.0625-850)/60)-1)*100', '−5.3'],
    ['(164/.0525-850)/60', '37.9'],
    ['(164/.0575-850)/60', '33.37'],
    ['(164/.0725-850)/60', '23.53'],
    ['164/.0675', '2,429.6'],
    ['(1-.0625/.0675)*100', '7.4'],
    ['164/.0675-850', '1,579.6'],
    ['(164/.0675-850)/60', '26.33'],
    ['(1-(164/.0675-850)/(164/.0625-850))*100', '11.0'],
    ['28*60', '1,680'],
    ['28*60+1000-150', '2,530'],
    ['164/2530*100', '6.48'],
    ['15/.0625', '240'],
    ['15/.0625/60', '4.00'],
    ['58/60', '0.97'],
    ['58+58', '116.0'],
    ['58+58-10', '106.0'],
    ['250-85-15-38-2', '110.0'],
    ['110/60', '1.83'],
    ['1.12/(110/60)*100', '61'],
    ['110-6', '104.0'],
    ['110-6-12', '92.0'],
    ['110-6-12-10', '82.0'],
    ['110-6-12-10+2', '84.0'],
    ['84/60', '1.40'],
    ['1.12/1.4*100', '80'],
    ['84/110*100', '76'],
    ['110/60', '1.8333'],
    ['110/60*1.04', '1.907'],
    ['84/60*1.04', '1.456'],
    ['28/(114.4/60)', '14.7'],
    ['28/(87.36/60)', '19.2'],
    ['45/2.5', '18.0'],
    ['24/1.6', '15.0'],
    ['18/1.5', '12.0'],
    ['45/2', '22.5'],
    ['24/1.25', '19.2'],
    ['18/1', '18.0'],
    ['(45/2.5+24/1.6+18/1.5)/3', '15.0'],
    ['(45/2+24/1.25+18/1)/3', '19.9'],
    ['15*114.4/60', '28.60'],
    ['19.9*87.36/60', '28.97'],
    ['(15*114.4/60/28-1)*100', '2.1'],
    ['(19.9*87.36/60/28-1)*100', '3.5'],
    ['75/60', '1.25'],
    ['15*110/60', '27.50'],
    ['1.12*1.05/(114.4/60)*100', '61.7'],
    ['1.12*1.05/(114.4/60)/.045', '13.7'],
    ['1.12*1.05/(87.36/60)*100', '80.8'],
    ['1.12*1.05/(87.36/60)/.045', '17.9'],
    ['164*.03', '4.92'],
    ['164*.03/114.4*100', '4.3'],
    ['(87.36/60-1.12*1.05)*60', '16.8'],
    ['16.8*.0625', '1.05'],
    ['16.8*.0625/114.4*100', '0.9'],
    ['(164*.03+16.8*.0625)/114.4*100', '5.2'],
    ['120*.0575', '6.9'],
    ['48*.05', '2.4'],
    ['120*.0575-48*.05', '4.5'],
    ['114.4+4.5', '118.9'],
    ['72/28', '2.571'],
    ['60+72/28', '62.571'],
    ['118.9/(60+72/28)', '1.900'],
    ['118.9/(60+72/36)', '1.918'],
    ['4.5/72*100', '6.25'],
    ['114.4/60/28*100', '6.8'],
    ['114.4/60/36*100', '5.3'],
    ['3.75+.75*5', '7.5'],
    ['1.12*1.05', '1.1760'],
    ['1.12*1.05**2', '1.2348'],
    ['1.12*1.05**3', '1.2965'],
    ['1.12*1.05**3*1.03', '1.3354'],
    ['1.12*1.05**3*1.03/.045', '29.676'],
    ['1.12*1.05/1.075', '1.0940'],
    ['1.12*(1.05/1.075)**2', '1.0685'],
    ['1.12*(1.05/1.075)**3', '1.0437'],
    ['[1,2,3].reduce((s,t)=>s+1.12*(1.05/1.075)**t,0)', '3.206'],
    ['1.12*(1.05/1.075)**3*1.03/.045', '23.888'],
    ['1.12*1.05**3+1.12*1.05**3*1.03/.045', '30.97'],
    ['(29.57+28.60+28.97+27.09)/4', '28.56'],
    ['28*.8', '22.40'],
    ['(22.4/((164/.0625-850)/60)-1)*100', '−24.2'],
    ['22.4*60+1000-150', '2,194'],
    ['164/2194*100', '7.47'],
    ['((r,g)=>[1,2,3].reduce((s,t)=>s+1.12*(1.05/(1+r))**t,0)+1.12*(1.05/(1+r))**3*(1+g)/(r-g))(0.07,0.025)', '27.34'],
    ['((r,g)=>[1,2,3].reduce((s,t)=>s+1.12*(1.05/(1+r))**t,0)+1.12*(1.05/(1+r))**3*(1+g)/(r-g))(0.07,0.03)', '30.49'],
    ['((r,g)=>[1,2,3].reduce((s,t)=>s+1.12*(1.05/(1+r))**t,0)+1.12*(1.05/(1+r))**3*(1+g)/(r-g))(0.07,0.035)', '34.53'],
    ['((r,g)=>[1,2,3].reduce((s,t)=>s+1.12*(1.05/(1+r))**t,0)+1.12*(1.05/(1+r))**3*(1+g)/(r-g))(0.075,0.025)', '24.60'],
    ['((r,g)=>[1,2,3].reduce((s,t)=>s+1.12*(1.05/(1+r))**t,0)+1.12*(1.05/(1+r))**3*(1+g)/(r-g))(0.075,0.03)', '27.09'],
    ['((r,g)=>[1,2,3].reduce((s,t)=>s+1.12*(1.05/(1+r))**t,0)+1.12*(1.05/(1+r))**3*(1+g)/(r-g))(0.075,0.035)', '30.21'],
    ['((r,g)=>[1,2,3].reduce((s,t)=>s+1.12*(1.05/(1+r))**t,0)+1.12*(1.05/(1+r))**3*(1+g)/(r-g))(0.08,0.025)', '22.36'],
    ['((r,g)=>[1,2,3].reduce((s,t)=>s+1.12*(1.05/(1+r))**t,0)+1.12*(1.05/(1+r))**3*(1+g)/(r-g))(0.08,0.03)', '24.38'],
    ['((r,g)=>[1,2,3].reduce((s,t)=>s+1.12*(1.05/(1+r))**t,0)+1.12*(1.05/(1+r))**3*(1+g)/(r-g))(0.08,0.035)', '26.85'],
    ['(()=>{const k=((28)-[1,2,3].reduce((s,t)=>s+1.12*(1.05/1.075)**t,0))/(1.12*(1.05/1.075)**3);return (k*.075-1)/(1+k)*100})()', '3.2'],
    ['(()=>{const k=(((164/.0625-850)/60)-[1,2,3].reduce((s,t)=>s+1.12*(1.05/1.075)**t,0))/(1.12*(1.05/1.075)**3);return (k*.075-1)/(1+k)*100})()', '3.4']
  ]
});
