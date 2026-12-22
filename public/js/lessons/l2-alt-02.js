/* Level II Alternative Investments, Learning Module 2: Overview of Types of Real Estate Investment.
   Original teaching text written for this site. */
LESSON('r2-alt-02', {
  minutes: 120,
  why: 'Property is one of the largest stores of wealth in the world, yet no two buildings are the same and most of them never trade on an exchange. This chapter teaches you how investors hold real estate, what drives its income, how leases split risk between landlord and tenant, and how a value is put on a single building with the income, cost and sales comparison approaches. It ends with loans secured on property and with the indexes that report property returns, including why those indexes look calmer than the truth. The next chapter builds on all of it to value listed property companies.',
  before: ['r1-alt-04', 'r1-alt-01', 'r2-equity-02'],
  outcomes: [
    'Compare the forms and features of real estate investments that matter when you value them',
    'Explain the economic drivers of property values, the main risks, and the role real estate plays in a portfolio',
    'Describe what sets the main commercial property types apart, including their leases and the demand behind them',
    'Explain the due diligence process and value a property with the income, cost and sales comparison approaches',
    'Describe how real estate indexes are built and the biases each kind can carry'
  ],
  sections: [
    { id: 'four-forms', h: 'The four ways to invest in real estate', los: [0], blocks: [
      { p: 'Two questions sort almost every real estate investment. Do you own the property, or have you lent against it? And is your holding private, or does it trade on a public market? Crossing the two questions gives **four forms**, usually called the four quadrants.' },
      { table: { caption: 'The four quadrants of real estate investment', head: ['', 'Private', 'Public'], rows: [
        ['**Equity** (you own)', 'Direct ownership, joint ventures, limited partnerships, open-end and closed-end property funds', 'Shares of real estate investment trusts (REITs) and real estate operating companies (REOCs)'],
        ['**Debt** (you lend)', 'Mortgage loans, construction loans, mezzanine loans, private debt funds', 'Mortgage-backed securities (MBS), covered bonds backed by mortgages, bonds of property companies, mortgage REITs']
      ] } },
      { p: '**Equity** investors own the property or a share of it. They receive what is left after operating costs and debt payments, and they gain or lose when the property’s value changes. **Debt** investors are promised interest and principal. Their claim comes first, it is normally secured on the property, and their upside stops at the promised payments.' },
      { eg: 'You buy a small shop with a bank loan. You hold private equity real estate and your bank holds private real estate debt. If you instead buy shares in a listed company that owns 200 shops, you hold public equity. If your bank pools its loans and sells bonds backed by them, the buyers of those bonds hold public debt.' },
      { h3: 'Private against public' },
      { p: '**Private** investment gives control. A direct owner chooses the tenants, the rent, the repairs, the borrowing and the moment to sell. The price is a large minimum investment, slow and costly trading, and the need for management skill. **Public** investment gives small units, daily prices, professional management and easy diversification, but no control, and prices that move with the stock or bond market in the short run.' },
      { p: 'There is a middle ground. Many investors reach private real estate through pooled vehicles. An **open-end fund** has no fixed end date and lets investors enter and leave at a value based on appraisals, usually once a quarter and subject to limits. A **closed-end fund** raises money once, invests it, sells the properties and returns the cash after a set life. A **joint venture** pairs an investor who brings most of the money with an operator who brings the expertise.' },
      { table: { caption: 'What changes with the form you choose', head: ['Feature', 'Private equity', 'Public equity', 'Private debt', 'Public debt'], rows: [
        ['Return comes from', 'Income and value change', 'Dividends and share price', 'Interest, fees', 'Interest, price change'],
        ['Control', 'High if direct', 'Low', 'Through loan terms', 'Low'],
        ['Liquidity', 'Low', 'High', 'Low', 'Moderate to high'],
        ['Main value input', 'Net operating income and yield', 'Asset value, cash flow per share', 'Loan cover and borrower quality', 'Pool quality, prepayment, spreads']
      ] } },
      { p: 'This chapter values private property. The public equity quadrant (REITs, net asset value per share, funds from operations) is the subject of the next chapter, and mortgage-backed securities were covered in fixed income. The property at the bottom is the same in all four cases, so the skills here carry across.' },
      { trap: 'A mortgage REIT is a public company, so candidates place it under public equity. By the shares, that is right: you hold equity in a company. By the exposure, it is a debt investment, because the company’s assets are mortgages. Read whether the question asks about the security or the underlying exposure.' },
      { key: 'Real estate comes in four forms: private equity, public equity, private debt and public debt. Equity owns the residual, debt has the first claim, private gives control and public gives liquidity.' }
    ] },

    { id: 'characteristics', h: 'What makes property different, and why that makes it hard to value', los: [0], blocks: [
      { p: 'A share of a listed company is identical to every other share, trades every second and needs no roof repairs. A building is the opposite on each count. The features below are what the curriculum means by the **investment characteristics** of real estate. For each one, ask what it does to the job of finding a value.' },
      { table: { caption: 'Characteristics of real estate and their effect on valuation', head: ['Characteristic', 'What it means', 'Effect on valuation'], rows: [
        ['Unique (heterogeneous)', 'No two properties share the same site, age, layout and leases', 'A sale price of another building must be adjusted before it says anything about yours'],
        ['Fixed location', 'The building cannot move to where demand is', 'Local supply, demand and access dominate'],
        ['High unit value', 'You must usually buy the whole building', 'Few buyers, less diversification, need for borrowing'],
        ['Management intensive', 'Someone must let, repair and collect', 'Management cost belongs in the cash flows, even if the owner does the work'],
        ['High transaction costs', 'Agents, lawyers, taxes and surveys', 'Both purchase and sale costs reduce the return'],
        ['Depreciation', 'Buildings wear out and go out of date; land does not', 'Part of the income must be spent to stand still'],
        ['Dependence on debt', 'Most purchases are part-funded by loans', 'Values react to interest rates and to how willing lenders are'],
        ['Illiquidity', 'A sale may take months', 'Buyers want extra return; quick sales are at lower prices'],
        ['Hard-to-see prices', 'Trades are rare and details are often private', 'Investors rely on estimates (appraisals)']
      ] } },
      { eg: 'Two flats sit in the same tower with the same floor area. One is on the third floor facing a bus depot. The other is on the twentieth floor facing the sea. They are close to identical by any description, and nobody would pay the same price. That is heterogeneity.' },
      { p: 'Put these together and you see why property valuation has its own toolkit. For a listed share you begin with a market price and ask whether it is right. For a building there usually is no market price today, so the first task is to estimate one. That estimate is an **appraisal** (called a **valuation** in many countries), and we build one from the sections on types of value onwards.' },
      { h3: 'Residential, commercial and other classes' },
      { p: 'Property is first split into **residential** and **non-residential**. Residential covers single-family homes and buildings with many homes. When homes are bought to earn rent rather than to live in, they count as investment property, and large blocks of rented flats (**multi-family**) are grouped with **commercial real estate** alongside offices, industrial and warehouse buildings, shops and hotels.' },
      { p: 'Farmland and timberland also produce income, but from a crop as well as from the land. Their returns depend on harvests and commodity prices, and they were introduced with natural resources at Level I. **Special-purpose** property, such as a theatre or a hospital, suits one kind of user, which makes it harder to re-let and harder to value.' },
      { trap: 'Do not say that real estate has low risk because its reported returns move little. Rare trading and appraisal-based prices hide movement. We measure how much in the section on indexes.' },
      { key: 'Property is unique, fixed in place, costly to trade, management-heavy, worn down by time and usually bought with debt, so its value must be estimated rather than read off a screen.' }
    ] },

    { id: 'value-drivers-risks', h: 'What drives property values, and what can go wrong', los: [1], blocks: [
      { p: 'A property is worth the present value of the income it will produce. So anything that moves value must work through one of two doors: the **income** (rent, occupancy and costs) or the **rate** at which buyers discount that income. Keep the two doors in mind and the long lists below become easy to organise.' },
      { h3: 'Drivers that work through income' },
      { list: [
        '**Economic growth.** Rising national and local output raises the demand for every kind of space. It is the largest single driver of demand for commercial property.',
        '**Jobs.** Office workers need desks, and people with wages rent homes and go shopping. The kind of job matters: a new call centre fills offices, a new factory fills industrial space.',
        '**Population and household formation.** Numbers, age and migration decide how many homes and local shops are needed.',
        '**Consumer spending and trade.** Retail sales drive shops; online sales, imports and exports drive warehouses.',
        '**New supply.** Land limits, planning rules, building costs and the ease of construction finance decide how quickly competing space appears.'
      ] },
      { p: 'Supply reacts slowly. A developer who sees rents rising today may need several years for land, permission and construction. By the time the building opens, demand may have fallen. That delay is why property goes through cycles of shortage and oversupply, and why you must look at space under construction, not only at space that exists.' },
      { eg: 'A city has two years of strong hiring and office rents climb. Six developers each decide, separately, to build one tower. Each plan looks sensible alone. All six towers open in the same year, just as hiring slows, and landlords compete by cutting rents.' },
      { h3: 'Drivers that work through the discount rate' },
      { p: 'Higher **interest rates** raise the return that investors demand and raise the cost of the loans they buy with, so values fall unless rents rise to match. The **availability of debt** matters separately from its price: when lenders retreat, some buyers cannot buy at any rate. Finally, the **risk premium** for property widens when investors are nervous.' },
      { p: '**Inflation** pulls in both directions. Unexpected inflation tends to raise discount rates. But it also raises building costs, which slows new supply, and rents that are short or linked to prices can catch up. Whether a property hedges inflation therefore depends on its leases, a point we return to.' },
      { h3: 'The risk list' },
      { table: { caption: 'Main risks of owning property', head: ['Risk', 'How it hurts'], rows: [
        ['Business conditions', 'Recession cuts demand, rents and occupancy'],
        ['Long lead time for development', 'Conditions change between the plan and the opening'],
        ['Cost and availability of capital', 'Higher rates or tight lending lower prices and block refinancing'],
        ['Unexpected inflation', 'Fixed rents lose value while costs rise'],
        ['Demographics', 'Ageing, migration or new habits shift demand'],
        ['Lack of liquidity', 'Selling takes time or a price cut'],
        ['Environmental', 'Contaminated land or poor energy performance brings costs and limits'],
        ['Availability of information', 'Thin data leads buyers to overpay'],
        ['Management', 'Poor letting, repairs or cost control lowers income'],
        ['Leverage', 'Debt magnifies losses as well as gains'],
        ['Obsolescence and technology', 'Space no longer fits how people work, shop or ship goods'],
        ['Other', 'Physical damage, extreme weather, legal title defects, changes in tax or planning rules']
      ] } },
      { p: 'Risk also depends on the **stage** of the property. Development risk is highest, because there is no income yet and costs, time and rents are all uncertain. A building that needs re-letting or refurbishment is in the middle. A fully let building with strong tenants on long leases is lowest. Investors use the labels **core**, **value-added** and **opportunistic** for these steps.' },
      { table: { caption: 'Styles of real estate equity investing', head: ['Style', 'Typical property', 'Main source of return', 'Leverage'], rows: [
        ['Core', 'Well let, good location, stable', 'Income', 'Low'],
        ['Value-added', 'Needs re-letting or upgrading', 'Income and growth in value', 'Moderate'],
        ['Opportunistic', 'Development, turnaround, distress', 'Growth in value', 'High']
      ] } },
      { tip: 'When a vignette lists events and asks for the effect on value, sort each event into "income" or "rate" first. Then ask which way it pushes. Offsetting effects are a favourite: an economic boom may raise rents and raise interest rates at the same time.' },
      { key: 'Everything that moves property value works through income (growth, jobs, population, spending, supply) or through the discount rate (interest rates, credit supply, risk premium); slow supply turns that into cycles.' }
    ] },

    { id: 'portfolio-role', h: 'Why investors hold it: the role of real estate in a portfolio', los: [1], blocks: [
      { p: 'Investors do not put up with illiquidity and leaking roofs for nothing. There are five usual reasons for owning income property.' },
      { list: [
        '**Current income.** Rent, after costs and debt payments, is paid regularly. For well-let property it is the larger part of total return over long periods.',
        '**Price appreciation.** Values may rise over time, and an owner can help them rise by improving the building or its leases.',
        '**Inflation hedge.** If rents and prices rise with inflation, the real return is protected.',
        '**Diversification.** Property returns have been less than perfectly correlated with shares and bonds.',
        '**Tax benefits.** Some countries allow depreciation deductions on buildings that hold their value, or exempt REITs from corporate tax when they pay out most of their income.'
      ] },
      { h3: 'Part bond, part share' },
      { p: 'A leased building behaves like a mixture of two things you already know. The **lease** is like a bond: a tenant has promised fixed payments for a set time, with credit risk if the tenant fails. The **building after the lease ends** is like a share: the owner receives whatever rent the market offers then. This is called the residual, and its value moves with the economy.' },
      { fig: { type: 'sides', title: 'A leased building is part bond, part share', left: ['The lease: bond-like', ['Promised rent for a set number of years', 'Value falls when interest rates rise', 'Risk that the tenant defaults']], right: ['After the lease: share-like', ['Rent depends on the market at that time', 'Value rises and falls with the economy', 'Risk of empty space and new letting costs']] } },
      { p: 'The mix differs by building. A shop let for 20 years to a strong grocery chain is close to a corporate bond with a building attached. A hotel re-lets its rooms every night, so it is close to a share. Property as a class therefore tends to sit between bonds and shares in risk and in expected return, before the effect of borrowing.' },
      { eg: 'Compare two owners when interest rates jump and the economy booms. The owner with a 20-year fixed rent feels the higher rate and gets none of the boom. The hotel owner pays the higher rate too, but raises room prices next weekend.' },
      { h3: 'How good is the inflation hedge?' },
      { p: 'It depends on how fast rent can adjust. Flats on one-year leases and hotels adjust quickly. Leases with rents linked to a price index adjust by contract. A long lease at a fixed rent does not adjust at all, so inflation erodes it just as it erodes a fixed coupon. In a market with plenty of empty space, even short leases do not help, because landlords cannot raise rents.' },
      { h3: 'How to read the diversification evidence' },
      { p: 'Private property indexes show low volatility and low correlation with shares. Part of this is real: local rents do not follow the stock market day by day. Part of it is an effect of measurement, because appraised values react late. Listed property shares, which are priced every day, look much more like shares in the short run. An honest case for property as a diversifier corrects for this, and we will do so with numbers in the section on indexes.' },
      { trap: '"Real estate is an inflation hedge" is only true when leases let rents adjust and the local market is tight. If the vignette describes long fixed rents or high vacancy, the hedge is weak.' },
      { key: 'Real estate offers income, growth, some inflation protection, diversification and tax benefits; the lease is its bond-like part and the value after the lease is its share-like part.' }
    ] },

    { id: 'leases', h: 'Leases: who pays for what', los: [2, 0], blocks: [
      { p: 'A **lease** is the contract that turns a building into cash flow. Before you can forecast income you must know three things from it: how much rent is due, how the rent can change, and who pays the running costs. The third point gives leases their names.' },
      { def: ['Gross lease', 'The tenant pays one rent and the landlord pays the operating costs out of it. The landlord carries the risk that costs rise.'] },
      { def: ['Net lease', 'The tenant pays a lower rent and also pays some or all operating costs. In a triple net (NNN) lease the tenant pays property tax, insurance and maintenance, so the landlord receives rent that is close to net income.'] },
      { p: 'The words single, double and triple count the costs passed to the tenant. **Single net** usually passes on property tax. **Double net** adds insurance. **Triple net** adds maintenance and repairs. Market habits vary, so in practice you read the contract, and in the exam you read the vignette.' },
      { worked: { title: 'Worked example: gross and net leases on the same shop', setup: 'A shop of 1,000 sq m costs $120,000 a year to run. Under a gross lease the tenant pays $420 per sq m. Under a triple net lease the tenant pays $300 per sq m plus all running costs. Compare the landlord’s net income now, and again if running costs rise by 10%.',
        steps: [
          'Gross lease rent: `1,000 × $420 = $420,000`',
          'Gross lease, landlord’s net income: `$420,000 − $120,000 = $300,000`',
          'Net lease, landlord’s net income: `1,000 × $300 = $300,000`, and the tenant’s total cost is `$300,000 + $120,000 = $420,000`',
          'Now raise the costs: `$120,000 × 1.10 = $132,000`',
          'Gross lease: `$420,000 − $132,000 = **$288,000**`, a fall of 4.0%',
          'Net lease: still **$300,000**; the tenant’s total cost becomes `$300,000 + $132,000 = $432,000`'
        ],
        answer: 'The two leases start out equal for both sides. They differ in who carries cost inflation: the landlord under a gross lease, the tenant under a net lease.' } },
      { p: 'Between the two sits a gross lease with an **expense stop**: the landlord pays costs up to a stated level and the tenant pays any excess. With a stop at $120,000 in the example, the tenant would refund `$132,000 − $120,000 = $12,000`, and the landlord would keep $300,000 a year.' },
      { trap: 'Never compare a gross rent with a net rent. A quote of $420 gross and a quote of $300 net were the same deal here. Convert both to the same basis before you use them as comparables.' },
      { h3: 'Percentage leases' },
      { p: 'Shops, especially in shopping centres, often pay a **base rent** plus a share of sales above a set level. This is a **percentage lease**, and the extra part is called **overage** rent. The level of sales at which it starts is the **breakpoint**. The **natural breakpoint** is the level at which the percentage applied to all sales would just equal the base rent.' },
      { formula: 'Rent = Base rent + p × max(0, Sales − Breakpoint)', name: 'Rent under a percentage lease', vars: [['p', 'the agreed percentage of sales, as a decimal'], ['Breakpoint', 'the sales level at which extra rent starts']], where: 'The natural breakpoint is the base rent divided by `p`.' },
      { worked: { title: 'Worked example: a percentage lease', setup: 'A shop pays a base rent of $200,000 a year plus 6% of sales above the natural breakpoint. Find the rent if sales are $4,500,000 and if they are $3,000,000.',
        steps: [
          'Natural breakpoint: `$200,000 ÷ 0.06 = $3,333,333`',
          'Sales of $4,500,000 are above it by `$4,500,000 − $3,333,333 = $1,166,667`',
          'Overage: `0.06 × $1,166,667 = $70,000`',
          'Total rent: `$200,000 + $70,000 = **$270,000**`',
          'Sales of $3,000,000 are below the breakpoint, so the rent is only the base, **$200,000**'
        ],
        answer: 'With a natural breakpoint the tenant pays the greater of the base rent and 6% of all sales: 6% of 4,500,000 is indeed 270,000. The landlord shares the upside and keeps a floor.' } },
      { h3: 'Length, reviews and incentives' },
      { p: 'Rents may be fixed, may step up by set amounts, may be linked to a price index, or may be reset to market on **review dates**. Landlords also give incentives, such as rent-free months or money to fit out the space. These hide in the headline rent, so convert to an **effective rent**. For example, a 10-year lease at $300 per sq m with the first 12 months free collects nine years of rent: `9 × $300 ÷ 10 = $270` per sq m a year on a simple average.' },
      { p: 'To summarise how long the income is secure, investors use the **weighted average lease term**. Weight each lease’s remaining years by its rent (or by its floor area when rents per sq m are alike).' },
      { worked: { title: 'Worked example: weighted average lease term', setup: 'An 8,000 sq m building has three tenants at the same rent per sq m: 4,000 sq m with 6 years left, 2,500 sq m with 3 years left, and 1,500 sq m with 1.5 years left.',
        steps: [
          'Weight the years by area: `4,000 × 6 + 2,500 × 3 + 1,500 × 1.5 = 24,000 + 7,500 + 2,250 = 33,750`',
          'Divide by total area: `33,750 ÷ 8,000 = **4.22** years`'
        ],
        answer: 'Income is locked in for a little over four years on average, but nearly a fifth of the space expires in 18 months. Always look at the spread of expiry dates, not only the average.' } },
      { key: 'Gross leases leave cost risk with the landlord, net leases pass it to the tenant, and percentage leases share the tenant’s sales; compare rents only after putting them on the same basis.' }
    ] },

    { id: 'property-types', h: 'The main commercial property types', los: [2, 1], blocks: [
      { p: 'Every type of property serves a different user, so each has its own driver of demand, its own usual lease and its own points to check. Learn them as short portraits.' },
      { h3: 'Office' },
      { p: 'Demand follows **employment in office-using industries**, such as finance, professional services, technology and government, multiplied by the space used per worker. That second number has been under pressure as firms adopt flexible seating and home working. Leases are typically several years long, often 5 to 10 or more for large tenants. Letting costs are high: a new tenant expects a fitted-out space and a rent-free period, and agents charge commission.' },
      { p: 'When you analyse an office, look at the quality of the building and its location, the credit strength of tenants, the lease expiry schedule, the running cost arrangement and the cost to re-let. Because leases are long, today’s income may be far from today’s market rent, in either direction.' },
      { h3: 'Industrial and warehouse' },
      { p: 'Demand follows **the movement of goods**: manufacturing output, imports and exports, and online shopping. Buildings range from light manufacturing to very large distribution centres. Leases are often net and medium to long. Buildings are simple, cheap to maintain and quick to construct, so new supply can arrive fast where land is available. Check access to motorways, ports, rail and airports, ceiling height, loading doors and yard space.' },
      { h3: 'Retail' },
      { p: 'Demand follows **consumer spending**, which depends on jobs, wages, population and confidence, less the share that has moved online. Formats run from a street shop to a neighbourhood centre with a supermarket to a regional mall. Large well-known stores, called **anchor tenants**, attract visitors and usually pay a low rent per sq m. The smaller shops beside them pay more because they live off that traffic.' },
      { p: 'Leases vary with the tenant: anchors sign for long terms, small shops for a few years. Rents are commonly net, and percentage rents appear in shopping centres. The figure to watch is sales per sq m compared with rent. A shop paying a very high share of sales in rent will not renew. Also watch for clauses that let small shops cut their rent or leave if the anchor closes.' },
      { eg: 'A supermarket leaves a neighbourhood centre. It paid little rent, so the direct loss looks small. Six months later the pharmacy, the café and the hairdresser have half the passers-by, and two of them use a clause that lets them leave. The low-rent tenant was holding up everyone else’s rent.' },
      { h3: 'Multi-family residential' },
      { p: 'Demand follows **population growth**, especially in the age groups that rent, plus the cost of buying a home compared with renting and the ease of getting a mortgage. Leases are short, often a year. That means frequent re-letting, but also many small tenants, so no single departure matters much, and rents that adjust quickly. Landlords usually pay most running costs except what is metered to each home. Check local incomes, competing homes under construction and any rent control.' },
      { h3: 'Hospitality and other types' },
      { p: '**Hotels** have no leases in the usual sense: they re-let every night. Income depends on business travel and tourism, and running costs are high because a hotel is an operating business inside a building. Hotels are therefore the most sensitive of the types to the economic cycle. Results are followed through occupancy, average daily room rate and the product of the two, revenue per available room.' },
      { p: 'Beyond these, investors own student housing, senior living and medical buildings (driven by age and health needs), self-storage (households moving, divorcing or downsizing), data centres and mobile phone towers (use of data), and land. **Land** has no income, so its value rests wholly on what may be built there and when. That makes it the most speculative of all.' },
      { table: { caption: 'Property types side by side', head: ['Type', 'Main demand driver', 'Typical lease', 'Key things to check'], rows: [
        ['Office', 'Office jobs, space per worker', 'Medium to long; gross or net', 'Expiry schedule, re-letting cost, tenant credit'],
        ['Industrial', 'Trade, output, online sales', 'Medium to long; often net', 'Transport links, height, loading, new supply'],
        ['Retail', 'Consumer spending', 'Long for anchors, shorter for small shops; net, some percentage', 'Sales per sq m, anchor health, online competition'],
        ['Multi-family', 'Population, cost of owning against renting', 'Short, about a year', 'Local incomes, competing homes, rent control'],
        ['Hotel', 'Business travel, tourism', 'Nightly', 'Occupancy, room rate, operator, cost base']
      ] } },
      { tip: 'Rank the types by how fast income reacts to the economy: hotel (days), multi-family (about a year), then small retail, then office, industrial and anchor retail (years). Fast reaction means more cyclical income and a better hedge against inflation.' },
      { trap: 'A vignette may give strong retail sales growth and ask about offices. Match the statistic to the property type: retail sales for shops, office employment for offices, trade volumes for warehouses, household formation for flats, travel for hotels.' },
      { key: 'Match type to driver: office jobs for offices, goods movement for warehouses, consumer spending for shops, population for flats and travel for hotels; shorter leases mean faster and more cyclical income.' }
    ] },

    { id: 'international', h: 'How markets differ across countries', los: [0, 2], blocks: [
      { p: 'The economics of a building are the same everywhere. The customs around it are not. An analyst who carries home habits into another market will misread rents, yields and risk.' },
      { list: [
        '**Lease customs.** Length, indexation, review dates, break rights and who pays for repairs vary. In the UK, longer commercial leases have traditionally had rent reviews every five years, with the tenant responsible for repairs. In much of continental Europe, rents are commonly linked to a price or cost index. In the US, stated steps and expense arrangements are common.',
        '**Ownership.** Outright ownership of land (freehold) is not available everywhere. In places such as Hong Kong and Singapore, much land is held on long leases from the state. The years left on the land lease then matter: a building on land with 30 years to run is a shrinking asset.',
        '**Measurement.** Floor area may be quoted in square metres or square feet, and may include or exclude walls, lifts and shared areas. In India, for example, a quoted "super built-up" area includes a share of common space. The same building can show two very different rents per unit of area.',
        '**Terms.** What Americans call a cap rate, the British call a yield. The definition of the income on top may differ too: some markets use income before certain costs.',
        '**Tax and law.** Transfer taxes, limits on foreign buyers, tenant protection and speed of the courts all affect value.',
        '**Transparency and currency.** Data are richer in some countries than in others, and a foreign owner’s return includes the exchange rate.'
      ] },
      { eg: 'Tower A is quoted at $300 per sq m and Tower B at $360 per sq m. Tower A quotes on 10,000 sq m that includes shared lobbies, and only 8,000 sq m is usable. Tower B quotes on usable space. The tenant in A pays `$300 × 10,000 ÷ 8,000 = $375` per usable sq m. The "cheaper" tower costs more.' },
      { p: 'Appraisal has common ground, though. International Valuation Standards, and national standards that largely agree with them, set out definitions of value, the approaches that may be used and what a report must disclose. The three approaches you are about to learn are recognised almost everywhere, even if local forms of the income approach look different.' },
      { trap: 'Do not rank countries by raw cap rates. A higher figure in one market may only reflect income measured before costs, a shorter land lease, higher inflation or currency risk.' },
      { key: 'Before you compare properties across borders, put rents, floor areas, income definitions, ownership rights and currencies on the same basis.' }
    ] },
    { id: 'types-of-value', h: 'Appraisal: which value, which use, which approach', los: [3, 0], blocks: [
      { p: 'An **appraisal** is a professional’s supported opinion of value. It is needed for a purchase, a loan, a fund’s reported asset value, tax and accounting. Before any arithmetic the appraiser settles which definition of value the client needs.' },
      { def: ['Market value', 'The most likely price in an open sale between a willing buyer and a willing seller, both informed, neither under pressure, after proper marketing. It is the figure appraisals usually target.'] },
      { table: { caption: 'Definitions of value', head: ['Term', 'Meaning'], rows: [
        ['Market value', 'Most likely price for a typical buyer in an open sale'],
        ['Investment value', 'Worth to one particular investor, given that investor’s own needs, tax and plans'],
        ['Value in use', 'Worth to a specific user in its current use, for example a factory as part of a firm’s operations'],
        ['Assessed value', 'Value set by an authority for property tax; may differ from market value'],
        ['Mortgage lending value', 'A cautious long-term value used by lenders in some countries'],
        ['Price', 'What was actually paid, which may include haste, special relationships or mistakes']
      ] } },
      { eg: 'A bakery wants the shop next door because it could knock through the wall and double its kitchen. To the bakery the shop is worth $900,000 (investment value). To anyone else it is worth $700,000 (market value). The sale happens somewhere between the two, and that is the price.' },
      { h3: 'Highest and best use' },
      { p: 'Land is valued at its **highest and best use**: the use that is physically possible, legally allowed and financially sensible, and that leaves the **greatest value for the land**. It is not the use with the most valuable building. You find it by taking the finished value of each scheme and subtracting what it costs to build, including the developer’s profit. What is left is the most a developer could pay for the site.' },
      { worked: { title: 'Worked example: highest and best use of a vacant site', setup: 'Three schemes are allowed on a site. Figures are in $ millions, and the building costs include developer’s profit.',
        steps: [
          'Office: finished value 18.0, cost 14.0, land value `18.0 − 14.0 = 4.0`',
          'Apartments: finished value 20.0, cost 15.0, land value `20.0 − 15.0 = **5.0**`',
          'Hotel: finished value 23.0, cost 19.5, land value `23.0 − 19.5 = 3.5`'
        ],
        answer: 'Apartments are the highest and best use and the site is worth 5.0 million. The hotel has the highest finished value but leaves the least for the land.' } },
      { p: 'If the site already has a building, compare the property’s value as it stands with the land value under the best new use less demolition costs. When the second is larger, the building is worth nothing in economic terms, however solid it looks.' },
      { h3: 'The three approaches' },
      { table: { caption: 'The three approaches to value', head: ['Approach', 'The question it asks', 'Works best for'], rows: [
        ['Income', 'What is the present value of the income this property will produce?', 'Let or lettable commercial property'],
        ['Cost', 'What would it cost to buy the land and build this today, less wear and tear?', 'New or special-purpose buildings with few sales and no rent'],
        ['Sales comparison', 'What did similar properties sell for?', 'Homes and small properties in active markets']
      ] } },
      { p: 'In a perfect market all three would agree, because nobody would pay more for a building’s income than it costs to build an equal one. In practice each uses different data with different errors, so the appraiser compares them at the end. We now value one building all three ways.' },
      { p: 'Our running property is **Harbour Row**, an invented 12-year-old office building with 8,000 sq m of lettable space. Keep an eye on its figures: they return in almost every section from here.' },
      { trap: 'Investment value can exceed market value for a buyer with special benefits. That does not mean the buyer should pay it. Paying full investment value hands the whole benefit to the seller.' },
      { key: 'Settle the definition first: market value is for the typical buyer, investment value for one buyer; land is worth what its highest and best use leaves after building costs.' }
    ] },

    { id: 'noi', h: 'Net operating income: building the number everything rests on', los: [3], blocks: [
      { p: 'The income approach starts from **net operating income (NOI)**: the income of the property itself, after the costs of running it and before financing and income tax. It answers one question: what would this building earn for any owner, however the purchase was paid for?' },
      { formula: 'NOI = PGI + Other income − Vacancy and collection loss − Operating expenses', name: 'Net operating income', vars: [['PGI', 'potential gross income: rent if every space were let and every tenant paid']], where: 'Income after vacancy and collection loss, but before operating expenses, is called effective gross income.' },
      { p: '**Vacancy and collection loss** allows for empty space and unpaid rent, even when the building is full today, because no building stays full for ever. **Operating expenses** cover property tax, insurance, utilities, repairs and maintenance, management, and usually a **replacement reserve**: a yearly sum for parts that wear out, such as lifts and roofs.' },
      { fig: { type: 'flow', title: 'From full rent to net operating income at Harbour Row', steps: [['$2,500,000', 'Rent if full, plus other income'], ['− $150,000', 'Vacancy and collection loss'], ['$2,350,000', 'Effective gross income'], ['− $790,000', 'Operating expenses'], ['$1,560,000', 'Net operating income']] } },
      { worked: { title: 'Worked example: first-year NOI of Harbour Row', setup: 'Lettable area is 8,000 sq m at $300 per sq m. Parking and roof aerials bring $100,000. Allow 6% of total gross income for vacancy and collection loss. Costs: property tax $260,000, insurance $60,000, utilities $170,000, repairs and maintenance $180,000, management 3% of effective gross income, replacement reserve $49,500.',
        steps: [
          'Rent if full: `8,000 × $300 = $2,400,000`',
          'Add other income: `$2,400,000 + $100,000 = $2,500,000`',
          'Vacancy and collection loss: `0.06 × $2,500,000 = $150,000`',
          'Effective gross income: `$2,500,000 − $150,000 = $2,350,000`',
          'Management: `0.03 × $2,350,000 = $70,500`',
          'Operating expenses: `$260,000 + $60,000 + $170,000 + $180,000 + $70,500 + $49,500 = $790,000`',
          'NOI: `$2,350,000 − $790,000 = **$1,560,000**`'
        ],
        answer: 'Harbour Row should earn 1.56 million next year before financing and tax. Running costs take `790,000 ÷ 2,350,000 = 33.6%` of effective gross income, the operating expense ratio, which is a quick check against similar buildings.' } },
      { h3: 'What stays out' },
      { list: [
        '**Interest and loan repayments.** They depend on the buyer’s financing, not on the building.',
        '**Income taxes.** They depend on the owner.',
        '**Accounting depreciation.** It is not a cash cost. The replacement reserve is the cash allowance for wear.',
        '**Large one-off capital spending and letting costs.** These are deducted separately in a cash flow forecast in the year they occur, not in NOI.'
      ] },
      { eg: 'If you manage your own rental flat for free, NOI still includes a management fee. A buyer who lives abroad would have to pay one, and the value should not depend on who happens to own the flat.' },
      { p: 'The vignette’s treatment of reserves decides the detail. If a question lists a replacement reserve among operating expenses, deduct it. If it asks for NOI before capital reserves, do not. What matters is that the cap rate you later apply was measured on the same definition.' },
      { trap: 'The two classic errors are deducting mortgage interest in NOI and forgetting vacancy because "the building is fully let". Also check the timing: direct capitalisation uses next year’s NOI, not last year’s.' },
      { key: 'NOI = income if full + other income − vacancy and collection loss − operating expenses; financing, income tax and depreciation never enter it.' }
    ] },

    { id: 'direct-cap', h: 'Direct capitalisation and the cap rate', los: [3], blocks: [
      { p: '**Direct capitalisation** turns one year of income into a value in a single step. You divide next year’s NOI by a rate taken from the market, the **capitalisation rate** or **cap rate**.' },
      { formula: 'V₀ = NOI₁ ÷ R₀; R₀ = NOI₁ ÷ V₀', name: 'Direct capitalisation and the cap rate', vars: [['V₀', 'value of the property today'], ['NOI₁', 'net operating income in the first year after purchase'], ['R₀', 'cap rate, also called the going-in cap rate']] },
      { p: 'A cap rate of 6% says that buyers pay for the building in such a way that first-year income is 6% of the price. It is an income yield, like the earnings yield on a share. It is not the total return, because it leaves out future growth.' },
      { h3: 'Finding the cap rate from sales' },
      { p: 'Look for recent sales of similar buildings, divide each one’s first-year NOI by its price, and take a rate that reflects the ones most like yours. This is **market extraction**.' },
      { worked: { title: 'Worked example: cap rate from three sales, then the value of Harbour Row', setup: 'Three similar offices sold recently. NOI is for the year after each sale, on the same definition as ours.',
        steps: [
          'Sale A: NOI $1,200,000, price $20,000,000: `1,200,000 ÷ 20,000,000 = 6.0%`',
          'Sale B: NOI $1,830,000, price $30,000,000: `1,830,000 ÷ 30,000,000 = 6.1%`',
          'Sale C: NOI $1,416,000, price $24,000,000: `1,416,000 ÷ 24,000,000 = 5.9%`',
          'The average is `(6.0% + 6.1% + 5.9%) ÷ 3 = 6.0%`',
          'Value of Harbour Row: `$1,560,000 ÷ 0.06 = **$26,000,000**`'
        ],
        answer: 'If buyers treat Harbour Row like the three sales, it is worth $26.0 million.' } },
      { h3: 'Where the cap rate comes from: the growth link' },
      { p: 'Suppose NOI grows at a steady rate for ever. Then the building is a growing perpetuity, and you already know its value from the Gordon growth model for shares. Put NOI where the dividend was.' },
      { formula: 'V₀ = NOI₁ ÷ (r − g); R₀ = r − g', name: 'The cap rate, the discount rate and growth', vars: [['r', 'discount rate: the total yearly return investors require on the property'], ['g', 'constant yearly growth rate of NOI (and so of value)']], where: 'Turned round: `r = R₀ + g`. Required return is income yield plus growth.' },
      { p: 'Harbour Row’s buyers want 8% and expect 2% growth, so the cap rate is `8% − 2% = 6%`, just what the sales showed. The link explains every movement in cap rates. They rise when investors require more (higher interest rates, more risk) and when expected growth falls. They fall when growth is expected to be strong.' },
      { worked: { title: 'Worked example: what half a point does', setup: 'Investors keep their 8% required return but now expect NOI growth of only 1.5%. First-year NOI is still $1,560,000.',
        steps: [
          'New cap rate: `8% − 1.5% = 6.5%`',
          'New value: `$1,560,000 ÷ 0.065 = $24,000,000`',
          'Change: `24,000,000 ÷ 26,000,000 − 1 = **−7.7%**`'
        ],
        answer: 'No tenant has left and no rent has changed, yet the value is down by 2 million. Low cap rates make values very sensitive to small changes in rates.' } },
      { eg: 'Two flats earn the same rent of 6 a year. In the growing suburb buyers pay 150 (a 4% yield) and in the fading town they pay 75 (an 8% yield). The suburb’s buyers are not careless: they accept less now because they expect rent to rise.' },
      { trap: 'The cap rate already includes growth. Do not subtract growth from a market cap rate, and do not use a cap rate to discount a multi-year forecast. Cap rate with one year’s NOI; discount rate with a stream of cash flows.' },
      { tip: 'For the same NOI, cap rate up means value down, always. If a comparable is riskier or has poorer growth than your property, your property deserves a lower cap rate than it.' },
      { key: 'Value = next year’s NOI ÷ cap rate, and the cap rate is the required return less expected growth, `R₀ = r − g`.' }
    ] },

    { id: 'cap-variations', h: 'Stabilised income, the all risks yield and the gross income multiplier', los: [3], blocks: [
      { p: 'Direct capitalisation assumes next year is a normal year. Three common variations deal with a year that is not normal, with a market that quotes yields differently, and with missing cost data.' },
      { h3: 'Stabilised NOI' },
      { p: 'If a building is half empty for a refit, next year’s NOI is not a fair guide to later years. Dividing it by a cap rate would treat a temporary dip as permanent. Instead, capitalise **stabilised NOI**, the income in a normal year, and then deduct the present value of the income that will be missing in the meantime.' },
      { worked: { title: 'Worked example: a building under refurbishment', setup: 'Quayside Court would earn NOI of $1,200,000 next year if fully open. Because of works it will earn only $660,000 next year, and it will be back to normal from year 2. The cap rate is 6% and the discount rate 8%.',
        steps: [
          'Value as if stabilised: `$1,200,000 ÷ 0.06 = $20,000,000`',
          'Missing income next year: `$1,200,000 − $660,000 = $540,000`',
          'Its present value: `$540,000 ÷ 1.08 = $500,000`',
          'Value today: `$20,000,000 − $500,000 = **$19,500,000**`',
          'The wrong way: `$660,000 ÷ 0.06 = $11,000,000`'
        ],
        answer: 'The property is worth 19.5 million (less any refit cost the buyer must still pay). Capitalising the depressed year would understate it by 8.5 million.' } },
      { eg: 'A café closes for one month to replace its kitchen. Nobody would value the business by multiplying that month’s sales by 12. You would value a normal year and take off one lost month.' },
      { h3: 'All risks yield' },
      { p: 'In the UK and markets shaped by it, valuers speak of the **all risks yield (ARY)**. When a property is let at today’s market rent, the ARY is simply the initial rent divided by the price, taken from comparable sales. It is the British cousin of the cap rate: one yield that silently includes every risk and all expected growth.' },
      { formula: 'V₀ = Rent₁ ÷ ARY', name: 'Value with the all risks yield', vars: [['Rent₁', 'market rent in the first year, usually net because UK tenants often pay the costs'], ['ARY', 'all risks yield from comparable sales']], where: 'As with a cap rate, the total return is higher than the ARY when rents are expected to grow.' },
      { p: 'If rents were adjusted to market every year, the ARY would equal `r − g` exactly. With reviews only every few years, growth reaches the landlord later, so buyers want a slightly higher initial yield than `r − g`. What if the rent is not at the market level? Then one yield is not enough, and the term and reversion methods in a later section take over.' },
      { h3: 'Gross income multiplier' },
      { p: 'Sometimes you know what buildings sold for and what rent they collect, but not their costs. A **gross income multiplier (GIM)** then links price directly to gross income.' },
      { formula: 'GIM = Selling price ÷ Gross income; V₀ = GIM × (Gross income of subject)', name: 'Gross income multiplier', vars: [['GIM', 'price paid per unit of yearly gross income'], ['Gross income of subject', 'yearly gross income of the property being valued, on the same basis as the sales']] },
      { worked: { title: 'Worked example: a gross income check on Harbour Row', setup: 'The three sales had potential gross incomes of $1,900,000 (A, sold for $20.0 million), $2,900,000 (B, $30.0 million) and $2,300,000 (C, $24.0 million). Harbour Row’s is $2,500,000.',
        steps: [
          'Sale A: `20,000,000 ÷ 1,900,000 = 10.53`',
          'Sale B: `30,000,000 ÷ 2,900,000 = 10.34`',
          'Sale C: `24,000,000 ÷ 2,300,000 = 10.43`',
          'Average: `(10.53 + 10.34 + 10.43) ÷ 3 = 10.43`',
          'Value: `10.43 × $2,500,000 = **$26,075,000**`'
        ],
        answer: 'About $26.1 million, close to the direct capitalisation figure. That is a comfort, not proof: both rest on the same three sales.' } },
      { trap: 'The multiplier ignores vacancy and operating costs. If your building’s cost ratio is higher than that of the sales, the multiplier overvalues it. A question that gives different expense ratios is asking you to notice this.' },
      { key: 'Capitalise a normal year and deduct the present value of any temporary shortfall; the all risks yield is the UK cap rate at market rent; the gross income multiplier is a rough check that ignores costs.' }
    ] },

    { id: 'dcf', h: 'Discounted cash flow: valuing year by year', los: [3], blocks: [
      { p: 'Direct capitalisation squeezes the whole future into one rate. That is fine for a building with smooth income. When leases end at different dates, rents step up, or big costs are coming, it is safer to forecast each year and discount it. This is the **discounted cash flow (DCF)** method, also called yield capitalisation.' },
      { p: 'No one can forecast 60 years of rent. So you forecast a holding period, often about ten years and five here to keep the arithmetic visible. Then you assume the property is sold. The assumed sale price is the **terminal value**, also called the reversion or resale value.' },
      { formula: 'V₀ = Σ_(t=1)^n CF_t ÷ (1 + r)^t + TV_n ÷ (1 + r)^n; TV_n = NOI_(n+1) ÷ R_T', name: 'DCF value of a property', vars: [['CF_t', 'NOI of year t less capital spending and letting costs'], ['TV_n', 'expected sale price at the end of year n, net of selling costs'], ['r', 'discount rate, the required total return'], ['NOI_(n+1)', 'NOI of the year after the sale, which is the buyer’s first year'], ['R_T', 'terminal cap rate']] },
      { h3: 'Building one line of the forecast from a lease' },
      { p: 'Year-by-year NOI comes from the leases. When a lease ends inside the holding period, you do not know whether the tenant will stay. The usual method is to weight the two outcomes by a renewal probability.' },
      { worked: { title: 'Worked example: expected rent when a lease expires', setup: 'A 2,000 sq m suite in another building comes up for renewal at the start of year 3. Market rent then is $320 per sq m. There is a 65% chance that the tenant renews. If not, the suite is empty for 8 months of year 3. Fitting-out costs are $40 per sq m for a renewal and $150 for a new tenant.',
        steps: [
          'Rent for a full year at market: `2,000 × $320 = $640,000`',
          'If the tenant leaves, 4 of 12 months are paid: `$640,000 × 4 ÷ 12 = $213,333`',
          'Expected rent: `0.65 × $640,000 + 0.35 × $213,333 = $490,667`',
          'Expected fitting-out cost: `2,000 × (0.65 × $40 + 0.35 × $150) = 2,000 × $78.50 = $157,000`'
        ],
        answer: 'Year 3 takes in an expected rent of 490,667 (part of NOI) and a letting cost of 157,000 (deducted below NOI). Doing this for every lease produces the uneven NOI line of a real forecast.' } },
      { h3: 'Harbour Row over five years' },
      { p: 'Harbour Row’s largest lease ends at the close of year 2. The forecast therefore has a dip in year 3 and $400,000 of fitting-out and agents’ costs in that year. Buyers require 8%.' },
      { table: { caption: 'Cash flow forecast for Harbour Row ($ thousands)', head: ['Year', 'NOI', 'Capital and letting costs', 'Cash flow', 'Factor at 8%', 'Present value'], rows: [
        ['1', '1,560', '0', '1,560', '0.925926', '1,444.4'],
        ['2', '1,590', '0', '1,590', '0.857339', '1,363.2'],
        ['3', '1,380', '400', '980', '0.793832', '778.0'],
        ['4', '1,690', '0', '1,690', '0.735030', '1,242.2'],
        ['5', '1,730', '0', '1,730', '0.680583', '1,177.4'],
        ['6 (buyer’s first year)', '1,765', '', '', '', '']
      ] } },
      { p: 'Now the sale at the end of year 5. The next owner buys the income that starts in **year 6**. By then the building will be 17 years old, and growth should be a little slower, so we use a **terminal cap rate** of 6.25% instead of today’s 6%. Selling costs are 1.5% of the price.' },
      { worked: { title: 'Worked example: terminal value and total value ($ thousands)', setup: 'Year 6 NOI is 1,765, the terminal cap rate 6.25%, selling costs 1.5% and the discount rate 8%.',
        steps: [
          'Sale price at the end of year 5: `1,765 ÷ 0.0625 = 28,240`',
          'After selling costs: `28,240 × (1 − 0.015) = 27,816.4`',
          'Present value of the sale: `27,816.4 × 0.680583 = 18,931.4`',
          'Present value of five years of cash flow: `1,444.4 + 1,363.2 + 778.0 + 1,242.2 + 1,177.4 = 6,005.2`',
          'Value today: `6,005.2 + 18,931.4 = **24,936.6**`'
        ],
        answer: 'The DCF value is about $24.9 million, some 1.1 million below direct capitalisation. About half of the gap is the year 3 dip. The rest comes mainly from selling costs and the higher terminal cap rate. One-year capitalisation could see none of these. The sale supplies about 76% of the value, so the terminal cap rate deserves care.' } },
      { fig: { type: 'timeline', title: 'Harbour Row: cash flows over the holding period ($ thousands)', from: 0, to: 5, unit: 'Year', flows: [[1, '+1,560'], [2, '+1,590'], [3, '+980'], [4, '+1,690'], [5, '+29,546', 'with sale']], note: 'Year 5 is NOI of 1,730 plus net sale proceeds of 27,816.' } },
      { h3: 'Choosing the terminal cap rate' },
      { p: 'The terminal cap rate is usually set **a little above** the going-in rate, because the building will be older, its growth slower and the distant forecast less certain. It may be lower if interest rates are expected to fall, if the area is improving, or if today’s cap rate reflects a problem that will be solved by then. It obeys the same rule as before: `R_T` equals the required return less the growth expected **after** the sale. Here that is `8% − 1.75% = 6.25%`.' },
      { table: { caption: 'Value of Harbour Row for different terminal cap rates (discount rate 8%)', head: ['Terminal cap rate', 'Net sale proceeds ($ thousands)', 'Value today ($ thousands)'], rows: [
        ['5.75%', '30,235.2', '26,582.8'],
        ['6.25%', '27,816.4', '24,936.6'],
        ['6.75%', '25,755.9', '23,534.2']
      ] } },
      { trap: 'Two timing slips cost marks. The terminal value uses NOI of the year after the sale, year n+1, not year n. And the terminal value is received at the end of year n, so discount it for n years, not n+1.' },
      { key: 'DCF adds the present value of each year’s cash flow to the present value of a sale priced at next-year NOI ÷ terminal cap rate; most of the value often sits in that sale.' }
    ] },

    { id: 'choosing-income-method', h: 'Direct capitalisation or DCF, and the mistakes to look for', los: [3], blocks: [
      { p: 'Both methods value the same income. If NOI grows for ever at a constant rate, they give exactly the same answer, because the cap rate is then `r − g` in every year. They part company when income is uneven.' },
      { fig: { type: 'sides', title: 'Two ways to use the income approach', left: ['Direct capitalisation', ['One year of NOI, one market rate', 'Growth and risk hidden inside the cap rate', 'Good for stable property with plenty of similar sales']], right: ['Discounted cash flow', ['Many years of cash flow, explicit discount rate', 'Growth, lease expiries and costs shown openly', 'Good for uneven income and complex leases']] } },
      { p: 'The strength of direct capitalisation is that it leans on market evidence and needs few inputs. Its weakness is that it cannot show why two buildings differ. The strength of DCF is that you can see and test every assumption. Its weakness is that there are many of them, and small errors compound.' },
      { eg: 'Pricing a used car by "similar ones sold for 9,000" is direct capitalisation. Listing its fuel, tyres, service bills and resale value year by year is DCF. The first is quick and close to the market. The second tells you what you are paying for.' },
      { h3: 'Where the discount rate comes from' },
      { p: 'The discount rate is the total return a typical buyer requires. Appraisers survey investors, back it out of recent sales by finding the rate that equates forecast cash flows to the price paid, or build it up from a mortgage rate plus a premium for the higher risk of ownership. It must exceed the rate on a well-secured loan on the same building, because the lender is paid first.' },
      { p: 'Some appraisers go further and use different rates for different parts: a lower one for contracted rent from strong tenants, and a higher one for income after the leases end. The idea is the bond part and share part again.' },
      { h3: 'Faults to look for in someone else’s DCF' },
      { list: [
        '**The discount rate does not reflect the risk**, for example a core rate applied to a half-empty building.',
        '**Income grows faster than expenses** year after year with no reason given. Margins then widen for ever.',
        '**The terminal cap rate is out of line** with the going-in rate, or with the growth assumed after the sale.',
        '**The terminal cap rate is applied to an unusual year’s NOI**, high or low.',
        '**The cycle is ignored.** Rents at a peak are projected upwards in a straight line.',
        '**Letting costs, empty months and capital spending are missing** when leases expire.',
        '**Real and nominal figures are mixed**, such as a nominal discount rate with cash flows that leave out inflation.'
      ] },
      { trap: 'If a DCF gives a higher value than comparable sales suggest, suspect the terminal value first. A terminal cap rate well below the going-in rate assumes the next buyer will be more optimistic than you are.' },
      { key: 'Use direct capitalisation for stable property with good sales evidence and DCF for uneven income; in a DCF, test the discount rate, growth gaps, letting costs and above all the terminal cap rate.' }
    ] },

    { id: 'term-reversion', h: 'Rent below market: term and reversion, layers and equivalent yield', los: [3], blocks: [
      { p: 'In the UK and similar markets, rent may be fixed until the next review, often for years. If market rents have risen, the current rent (the **passing rent** or contract rent) is below today’s **market rent**, also called the estimated rental value (ERV). The property is **reversionary**: at the review, the rent will revert upwards to market. One all risks yield cannot describe two different rents, so valuers split the income.' },
      { p: 'Our example is **Mill Street House**, invented and let at £400,000 a year fixed for the next four years. Its market rent today is £500,000. A similar property let at full market rent would sell on an all risks yield of 6%. We treat rent as paid once a year, at the end of the year. By convention we use today’s market rent for the reversion, since expected growth is already inside the 6%.' },
      { fig: { type: 'sides', title: 'Two ways to slice the same income', left: ['Term and reversion (cut by time)', ['Term: £400,000 for years 1 to 4', 'Reversion: £500,000 a year for ever, from year 5']], right: ['Layer method (cut by level)', ['Bottom layer: £400,000 a year for ever, from today', 'Top layer: the extra £100,000 a year for ever, from year 5']] } },
      { h3: 'Term and reversion' },
      { p: 'The **term** is the fixed rent until the review. It is safer than a market-level rent, because a tenant who pays less than market is unlikely to walk away. So it is discounted at a rate slightly below the all risks yield. The **reversion** is a property let at market rent, starting later. Capitalise it at the all risks yield, then discount that value back.' },
      { formula: 'V₀ = Σ_(t=1)^n Rent_term ÷ (1 + y_term)^t + (ERV ÷ y_rev) ÷ (1 + y_rev)^n', name: 'Term and reversion', vars: [['Rent_term', 'current contract rent, fixed for n years'], ['y_term', 'yield used for the term'], ['ERV', 'market rent, today’s estimate'], ['y_rev', 'yield used for the reversion, often the all risks yield'], ['n', 'years until the rent moves to market']] },
      { worked: { title: 'Worked example: term and reversion', setup: 'Value Mill Street House with 5.5% on the term and 6% on the reversion.',
        steps: [
          'Four-year annuity factor at 5.5%: `(1 − 1.055^(−4)) ÷ 0.055 = 3.505150`',
          'Term: `£400,000 × 3.505150 = £1,402,060`',
          'Reversion, valued at year 4: `£500,000 ÷ 0.06 = £8,333,333`',
          'Discounted for four years: `£8,333,333 ÷ 1.06^4 = £6,600,781`',
          'Total: `£1,402,060 + £6,600,781 = **£8,002,841**`'
        ],
        answer: 'About £8.0 million. Had the building been let at market rent today it would be worth £8.33 million, so four years of low rent cost about £330,000.' } },
      { h3: 'The layer method' },
      { p: 'The **layer method** (also called hardcore) cuts the income sideways. The **bottom layer** is the current rent, treated as if it lasts for ever. The **top layer** is the extra rent that begins at the review. The bottom layer is safe and gets a low yield. The top layer is less certain, because it depends on the review, and gets a higher one.' },
      { worked: { title: 'Worked example: the layer method', setup: 'Value Mill Street House with 5.75% on the bottom layer and 7% on the top layer.',
        steps: [
          'Bottom layer: `£400,000 ÷ 0.0575 = £6,956,522`',
          'Top layer, valued at year 4: `£100,000 ÷ 0.07 = £1,428,571`',
          'Discounted for four years: `£1,428,571 ÷ 1.07^4 = £1,089,850`',
          'Total: `£6,956,522 + £1,089,850 = **£8,046,372**`'
        ],
        answer: 'About £8.05 million, close to the term and reversion figure. The small gap comes only from the yields chosen for each slice.' } },
      { h3: 'Equivalent yield' },
      { p: 'Using two yields raises a question: what single yield would give the same value? That is the **equivalent yield**. It is a kind of average of the two, found by trial and error or a calculator’s solver. It is useful for comparing reversionary properties with each other.' },
      { worked: { title: 'Worked example: the equivalent yield', setup: 'Find the one rate that gives £8,002,841 for both term and reversion.',
        steps: [
          'Try 5.90%: the term and reversion total is £8,127,271, too high, so the rate must rise',
          'Try 6.00%: the total is £7,986,823, too low, so the rate lies just under 6.00%',
          'Interpolate: `5.90% + 0.10% × (8,127,271 − 8,002,841) ÷ (8,127,271 − 7,986,823) = 5.99%`',
          'For comparison, the **initial yield** is `£400,000 ÷ £8,002,841 = 5.00%`',
          'And the **reversionary yield** is `£500,000 ÷ £8,002,841 = 6.25%`'
        ],
        answer: 'The equivalent yield is about 5.99%. It sits between the 5.5% and 6% inputs, much nearer 6% because the reversion holds most of the value. It also sits between the initial and reversionary yields.' } },
      { tip: 'With one single yield for both slices, term and reversion and the layer method give the same value, because they are the same cash flows cut in two directions. Any difference on the exam comes from using different yields.' },
      { p: 'The opposite case is an **over-rented** property, where the passing rent is above market. Then the income falls at the end of the term, the extra slice is at risk because the tenant would rather leave, and that slice should get a higher yield, not a lower one.' },
      { trap: 'The equivalent yield is not a discount rate that includes growth. The rents in these methods are held flat, so growth is implied inside the yields. The investor’s true expected return, sometimes called the equated yield, is higher when rents are expected to rise.' },
      { key: 'Term and reversion cuts the income by time and the layer method cuts it by level; the equivalent yield is the single rate that reproduces the value, lying between the initial and reversionary yields.' }
    ] },
    { id: 'cost-approach', h: 'The cost approach: land plus what the building is still worth', los: [3], blocks: [
      { p: 'The **cost approach** rests on a simple thought: no sensible buyer pays more for an existing building than it would cost to buy similar land and put up an equally useful one. So value the land, add the cost of building new today, and take off everything that makes the actual building worse than a new one.' },
      { formula: 'V₀ = Land value + Replacement cost − Total depreciation', name: 'The cost approach', vars: [['Land value', 'value of the site as if vacant, usually from land sales, at its highest and best use'], ['Replacement cost', 'cost today, including developer’s profit, of a building with the same usefulness'], ['Total depreciation', 'loss from wear, outdated design and outside causes']] },
      { p: '**Replacement cost** is the cost of an equally useful building using today’s materials and design. **Reproduction cost** is the cost of an exact copy, old-fashioned features and all. Appraisers normally prefer replacement cost, since nobody would pay to copy a design that no one wants any more. The figure should include the **developer’s profit**, because a new building would not appear without one.' },
      { h3: 'The kinds of depreciation' },
      { p: 'Here **depreciation** means real loss of value, not the accounting charge. It comes from three sources, and the first two may be curable or incurable. **Curable** means that fixing it adds at least as much value as it costs.' },
      { table: { caption: 'Types of depreciation in the cost approach', head: ['Type', 'Cause', 'How it is usually measured'], rows: [
        ['Physical, curable', 'Wear that is worth repairing, such as a leaking roof', 'Cost of the repair'],
        ['Physical, incurable', 'General ageing of the structure', 'Effective age ÷ total economic life, applied to cost after curable items'],
        ['Functional obsolescence', 'Poor or outdated design, such as awkward layout or low ceilings', 'Lost NOI ÷ cap rate, or cost to fix if curable'],
        ['External (locational or economic) obsolescence', 'Something outside the site, such as a new flight path or weak local demand', 'Lost NOI ÷ cap rate; the owner cannot cure it']
      ] } },
      { def: ['Effective age', 'How old the building seems, given its condition. A well-kept 20-year-old building may have an effective age of 12. The total economic life is the number of years for which the building adds value to the land.'] },
      { worked: { title: 'Worked example: Harbour Row by the cost approach', setup: 'The land is worth $6,500,000. The building’s gross area is 9,500 sq m and an equivalent new one would cost $2,600 per sq m plus 10% developer’s profit. The roof needs $600,000 of repairs, which are worth doing. Effective age is 12 years out of an economic life of 50. An awkward layout costs $60,000 of NOI a year, and a new ring road that takes traffic away from the area costs $48,000 of NOI a year. Neither can be cured. The cap rate is 6%.',
        steps: [
          'Construction cost: `9,500 × $2,600 = $24,700,000`',
          'Add developer’s profit: `$24,700,000 × 1.10 = $27,170,000`',
          'Less curable physical wear: `$27,170,000 − $600,000 = $26,570,000`',
          'Incurable physical wear: `12 ÷ 50 = 24%`, and `0.24 × $26,570,000 = $6,376,800`',
          'After physical wear: `$26,570,000 − $6,376,800 = $20,193,200`',
          'Functional obsolescence: `$60,000 ÷ 0.06 = $1,000,000`',
          'External obsolescence: `$48,000 ÷ 0.06 = $800,000`',
          'Building today: `$20,193,200 − $1,000,000 − $800,000 = $18,393,200`',
          'Add land: `$18,393,200 + $6,500,000 = **$24,893,200**`'
        ],
        answer: 'The cost approach gives about $24.9 million. Total depreciation is 8.78 million, nearly a third of the cost of a new building.' } },
      { p: 'Follow the order. The curable item comes off first, because once the roof is mended it no longer ages the building. The age ratio is then applied to what is left. Obsolescence comes last. Land is never depreciated.' },
      { eg: 'A ten-year-old laptop that works perfectly is still worth little, because software has moved on. That is functional obsolescence. A perfect beach house loses value when a landfill opens next door. That is external obsolescence. Neither owner did anything wrong.' },
      { h3: 'When to rely on it' },
      { p: 'The cost approach is most useful for **new buildings**, where there is little depreciation to guess, and for **special-purpose** property such as schools, where sales and rents hardly exist. It is weakest for old buildings. It is often described as a ceiling: buyers could build instead. But it also warns developers: if market value is below cost, building new makes no sense and supply will stop.' },
      { trap: 'Do not apply the age ratio before removing the curable repairs, do not depreciate land, and do not use the actual age when an effective age is given.' },
      { key: 'Cost approach: replacement cost with developer’s profit, less curable wear, less age ÷ life on the rest, less functional and external obsolescence, plus land.' }
    ] },

    { id: 'sales-comparison', h: 'The sales comparison approach', los: [3], blocks: [
      { p: 'The **sales comparison approach** asks what similar properties sold for and adjusts for the differences. It is how most homes are valued, and it is the most direct evidence of what buyers do. The unit is usually price per sq m (or per flat, or per hotel room), so that buildings of different size can be compared.' },
      { p: 'Each **comparable** is changed to look like the **subject**, the property being valued. If the comparable is worse than the subject in some way, its price is raised. If it is better, its price is lowered. The usual points are date of sale (market movement since), location, size, age and condition, lease terms, and any unusual terms of the sale.' },
      { worked: { title: 'Worked example: Harbour Row from three adjusted sales', setup: 'Use the three office sales, now with their floor areas: A is 6,400 sq m sold for $20.0 million, B is 9,375 sq m for $30.0 million, and C is 7,500 sq m for $24.0 million. The percentage adjustments in the table below are judged from market evidence and added together.',
        steps: [
          'Price per sq m: A `20,000,000 ÷ 6,400 = $3,125`; B `30,000,000 ÷ 9,375 = $3,200`; C `24,000,000 ÷ 7,500 = $3,200`',
          'Net adjustments: A `+3% + 5% − 4% = +4%`; B `+1% − 3% + 1% = −1%`; C `+2% + 0% − 1% = +1%`',
          'Adjusted A: `$3,125 × 1.04 = $3,250`',
          'Adjusted B: `$3,200 × 0.99 = $3,168`',
          'Adjusted C: `$3,200 × 1.01 = $3,232`',
          'Average: `(3,250 + 3,168 + 3,232) ÷ 3 = $3,216.67`',
          'Value: `8,000 × $3,216.67 = **$25,733,333**` (using the unrounded average)'
        ],
        answer: 'About $25.7 million. The adjusted prices sit closer together than you might fear from three different buildings, which suggests the adjustments are sensible.' } },
      { table: { caption: 'Adjustment grid: each sale is made to look like Harbour Row', head: ['', 'Sale A', 'Sale B', 'Sale C'], rows: [
        ['Price per sq m', '$3,125', '$3,200', '$3,200'],
        ['Time since sale (prices have risen)', '+3%', '+1%', '+2%'],
        ['Location against Harbour Row', '+5% (worse)', '−3% (better)', '0% (similar)'],
        ['Age and condition', '−4% (newer)', '+1% (older)', '−1% (newer)'],
        ['Net adjustment', '+4%', '−1%', '+1%'],
        ['Adjusted price per sq m', '$3,250', '$3,168', '$3,232']
      ] } },
      { eg: 'Your friend sold a flat like yours for 100 last year. Hers has no balcony and yours does, worth about 5, and prices have risen by about 3 since. Your flat should fetch about 108. You adjusted her price, not yours.' },
      { p: 'A simple average treats all sales alike. In practice, give more weight to the sale that needed the smallest adjustments, here sale C, whose items are all small. Look at the size of the separate items and not only the net figure: large pluses and minuses can cancel to a small net number and hide a poor match.' },
      { h3: 'Strengths and limits' },
      { p: 'The approach needs an active market with recent, similar, arm’s length sales. When trading dries up, which is just when values are falling, the evidence is old. It also assumes that recent buyers behaved sensibly: in a bubble it faithfully reports bubble prices.' },
      { trap: 'Direction errors are the usual slip. The rule is: comparable inferior, adjust **up**; comparable superior, adjust **down**. You always adjust the comparable, never the subject.' },
      { key: 'Turn each sale into a price per unit, adjust the comparable towards the subject (inferior up, superior down), and weight the closest matches most.' }
    ] },

    { id: 'reconciliation', h: 'Reconciliation: from several answers to one value', los: [3], blocks: [
      { p: 'We now have five estimates for one building. They differ because each method saw different data. **Reconciliation** is the step where the appraiser weighs them and settles on one figure. It is a judgement about quality of evidence, not an automatic average.' },
      { fig: { type: 'bars', title: 'Harbour Row by five methods ($ millions)', unit: '', dp: 1, items: [['Direct capitalisation', 26.0], ['Gross income multiplier', 26.1], ['Discounted cash flow', 24.9], ['Cost approach', 24.9], ['Sales comparison', 25.7]] } },
      { p: 'Ask of each method: how good were the inputs, and does the method see what matters about this building? Harbour Row is a let office with a big lease ending in year 2. The DCF is the only method that shows the lease expiry, so it gets the most weight. The sales are recent and needed small adjustments, so they come next. Direct capitalisation misses the year 3 dip. The cost approach needed several guesses about depreciation. The multiplier ignores costs and adds no new evidence.' },
      { worked: { title: 'Worked example: a reasoned conclusion of value', setup: 'Weights: DCF 50%, sales comparison 30%, direct capitalisation 15%, cost approach 5%, multiplier 0%. Values in $ thousands.',
        steps: [
          'DCF: `0.50 × 24,936.6 = 12,468.3`',
          'Sales comparison: `0.30 × 25,733.3 = 7,720.0`',
          'Direct capitalisation: `0.15 × 26,000 = 3,900.0`',
          'Cost approach: `0.05 × 24,893.2 = 1,244.7`',
          'Total: `12,468.3 + 7,720.0 + 3,900.0 + 1,244.7 = **25,333.0**`'
        ],
        answer: 'The appraiser reports about $25.3 million. Rounding is honest here: no appraisal is accurate to the last thousand.' } },
      { p: 'Differences between methods carry information. If the income value is far above cost, developers have a reason to build, and that new supply may pull rents down. If the income value is far below comparable sales, buyers may be paying for hoped-for growth that your forecast does not include. Find the reason before you average.' },
      { eg: 'Three friends guess how long a drive will take. One checked live traffic, one drove it last year, one looked at a map. You listen to all three and lean on the one with the best information for today.' },
      { trap: 'A simple average of all methods is rarely the best answer. If the question asks which estimate deserves the most weight, choose the one whose data are best for that property: income for let commercial buildings, sales for homes in active markets, cost for a new or special-purpose building.' },
      { key: 'Reconcile by weighing the evidence behind each approach, and treat large gaps between approaches as a question to answer.' }
    ] },

    { id: 'due-diligence', h: 'Due diligence: checking the facts before you pay', los: [3], blocks: [
      { p: 'A valuation is only as good as the facts fed into it. **Due diligence** is the investigation a buyer (or lender) carries out before the deal becomes final, to confirm that the income is real, the building is sound and the seller has the right to sell. It normally happens after a price is agreed in principle, inside a fixed period in which the buyer can still withdraw or renegotiate.' },
      { fig: { type: 'flow', title: 'The path from first look to purchase', steps: [['Market review', 'Demand, supply, rents and competing space'], ['First valuation', 'Offer based on the seller’s figures'], ['Agreed terms', 'Price in principle, period to investigate'], ['Due diligence', 'Income, building, land, law'], ['Decision', 'Complete, renegotiate or walk away']] } },
      { table: { caption: 'What to check, and why', head: ['Item', 'What you are looking for'], rows: [
        ['Leases and rent history', 'Actual rent, expiry dates, break rights, incentives still to run, late payers'],
        ['Operating expense bills', 'Whether reported costs are complete and normal'],
        ['Past cash flow statements', 'Whether the building has earned what the seller claims'],
        ['Physical and engineering inspection', 'Structure, roof, lifts, heating, energy performance, repairs due'],
        ['Environmental inspection', 'Contaminated land, asbestos, flood and climate exposure'],
        ['Title and legal documents', 'Clear ownership, no hidden claims, rights of way or old mortgages'],
        ['Survey and planning', 'True boundaries, permitted use, compliance with zoning and building rules'],
        ['Service, maintenance and insurance agreements', 'Contracts the buyer would inherit'],
        ['Property taxes', 'Unpaid amounts, and whether a sale will trigger a reassessment']
      ] } },
      { p: 'Buyers hire specialists for most of these: engineers, environmental consultants, surveyors and lawyers. The cost is small compared with the price, and it is lost if the deal fails. Skipping a check to save its fee is a poor trade.' },
      { worked: { title: 'Worked example: what a cost check is worth', setup: 'The seller of Harbour Row advertised NOI of $1,680,000. Reading the bills, the buyer finds that the seller manages the building personally and charged nothing for it (a normal fee is $70,500), and left out any replacement reserve ($49,500). The cap rate is 6%.',
        steps: [
          'Correct the income: `$1,680,000 − $70,500 − $49,500 = $1,560,000`, the figure we have used throughout',
          'Value on the seller’s figure: `$1,680,000 ÷ 0.06 = $28,000,000`',
          'Value on the corrected figure: `$1,560,000 ÷ 0.06 = $26,000,000`',
          'Overstatement: `$120,000 ÷ 0.06 = **$2,000,000**`'
        ],
        answer: 'Two missing expense lines of 120,000 a year were worth 2 million of price. At a 6% cap rate, every 1 of yearly income claimed adds about 16.67 of value, which is why NOI is the first thing to check.' } },
      { eg: 'You would not buy a used car on the strength of the advert. You check the service book, take it to a mechanic and make sure no lender still has a claim on it. The building version is the same three checks: records, condition, ownership.' },
      { trap: 'Seller’s forecasts ("pro forma" NOI) often assume full occupancy or market rents not yet achieved. Value the property on income you can verify and treat promised income as a separate, riskier part.' },
      { key: 'Due diligence confirms income, condition, environment, title and legal use before the money moves; small errors in NOI become large errors in price.' }
    ] },

    { id: 'debt', h: 'Borrowing against property: loan size, cover and leveraged return', los: [0, 3, 1], blocks: [
      { p: 'Most property is bought with a mortgage, so equity investors and lenders look at the same building from two sides. The lender asks: how much can I safely lend? The owner asks: does borrowing raise my return, and what does it do to my risk?' },
      { h3: 'How much will the lender lend?' },
      { p: 'A commercial mortgage is often **non-recourse**: if the owner defaults, the lender can take the property but not the owner’s other assets. The building must therefore carry the loan by itself. Lenders use two tests, one on value and one on income, and lend the **smaller** result.' },
      { formula: 'LTV = Loan amount ÷ Appraised value; DSCR = NOI₁ ÷ Debt service', name: 'Loan-to-value and debt service coverage', vars: [['LTV', 'loan-to-value ratio; lenders set a maximum'], ['DSCR', 'debt service coverage ratio; lenders set a minimum'], ['Debt service', 'yearly interest plus principal repayments']] },
      { worked: { title: 'Worked example: the largest loan on Harbour Row', setup: 'The lender uses a value of $26,000,000 and NOI of $1,560,000. It allows a maximum LTV of 60% and requires a DSCR of at least 1.5. The loan rate is 5%, with equal yearly payments over 25 years.',
        steps: [
          'Value test: `0.60 × $26,000,000 = $15,600,000`',
          'Income test, highest allowed debt service: `$1,560,000 ÷ 1.5 = $1,040,000`',
          'Yearly payment per 1 of loan over 25 years at 5%: `0.05 ÷ (1 − 1.05^(−25)) = 0.07095246`',
          'Loan that this payment supports: `$1,040,000 ÷ 0.07095246 = $14,657,702`',
          'Take the smaller: the maximum loan is **$14,657,702**'
        ],
        answer: 'The income test binds. If the loan were interest-only, the income test would allow `$1,040,000 ÷ 0.05 = $20,800,000`, and then the value test would bind at $15.6 million.' } },
      { h3: 'What borrowing does to the owner’s first-year return' },
      { p: 'The owner’s simple first-year measure is the **equity dividend rate**, also called the cash-on-cash return.' },
      { formula: 'Equity dividend rate = (NOI₁ − Debt service) ÷ Equity invested', name: 'Equity dividend rate', vars: [['Equity invested', 'purchase price less the loan']] },
      { worked: { title: 'Worked example: equity dividend rate with two loans', setup: 'A buyer pays $26,000,000 and borrows $15,600,000 at 5%, so equity is $10,400,000. Compare an interest-only loan with one repaid over 25 years.',
        steps: [
          'Interest-only debt service: `0.05 × $15,600,000 = $780,000`',
          'Equity dividend rate: `($1,560,000 − $780,000) ÷ $10,400,000 = **7.50%**`, with a DSCR of `1,560,000 ÷ 780,000 = 2.0`',
          'Repayment loan debt service: `$15,600,000 × 0.07095246 = $1,106,858`',
          'Equity dividend rate: `($1,560,000 − $1,106,858) ÷ $10,400,000 = **4.36%**`, with a DSCR of `1,560,000 ÷ 1,106,858 = 1.41`'
        ],
        answer: 'Without debt the first-year yield is the cap rate, 6%. The interest-only loan costs 5% a year in cash, below 6%, so it lifts the yield. The repayment loan costs 7.10% a year in cash, above 6%, so it lowers the yield, although part of that cash is repaying principal and builds equity.' } },
      { p: 'The same figures explain cap rates from another angle, called the **band of investment**. The buyer funds 60% with debt costing 5% a year in cash and 40% with equity that needs a 7.5% cash return. The blended rate is `0.60 × 5% + 0.40 × 7.5% = 6.0%`, our cap rate.' },
      { h3: 'Leveraged return over the whole holding period' },
      { p: 'The full return is the **internal rate of return (IRR)** on the equity cash flows. Use the Harbour Row forecast, a price of $26.0 million and the interest-only loan. Each year deduct interest of 780 (thousand) from the cash flow, and repay the 15,600 loan from the sale in year 5.' },
      { table: { caption: 'Cash flows without and with the loan ($ thousands)', head: ['Year', 'Property cash flow', 'Interest and repayment', 'Equity cash flow'], rows: [
        ['0', '−26,000.0', '+15,600.0', '−10,400.0'],
        ['1', '1,560.0', '−780.0', '780.0'],
        ['2', '1,590.0', '−780.0', '810.0'],
        ['3', '980.0', '−780.0', '200.0'],
        ['4', '1,690.0', '−780.0', '910.0'],
        ['5', '29,546.4', '−16,380.0', '13,166.4'],
        ['**IRR**', '**7.00%**', '5.00%', '**9.82%**']
      ] } },
      { p: 'Two lessons sit in the table. First, the unleveraged IRR is 7.00%, less than the 8% that buyers require. That must be so, because $26.0 million is more than the DCF value of $24.9 million at 8%. Second, borrowing at 5% against a property earning 7% raises the equity return to 9.82%. This is **positive leverage**.' },
      { p: 'It works in reverse too. Suppose the building sells at a higher terminal cap rate:' },
      { table: { caption: 'Leverage widens the range of outcomes', head: ['Terminal cap rate', 'Unleveraged IRR', 'Leveraged IRR'], rows: [
        ['5.75%', '8.53%', '13.19%'],
        ['6.25%', '7.00%', '9.82%'],
        ['6.75%', '5.62%', '6.56%'],
        ['7.50%', '3.78%', '1.77%']
      ] } },
      { fig: { type: 'line', title: 'Leveraged returns swing further than property returns', x: 'Terminal cap rate (%)', y: 'IRR (%)', xTicks: [5.75, 6.25, 6.75, 7.5], series: [{ name: 'With a 60% loan', pts: [[5.75, 13.19], [6.25, 9.82], [6.75, 6.56], [7.5, 1.77]] }, { name: 'No loan', pts: [[5.75, 8.53], [6.25, 7.00], [6.75, 5.62], [7.5, 3.78]] }], note: 'The lines cross where the property earns 5%, the cost of the loan.' } },
      { eg: 'You buy a flat for 100 with 40 of your own money and 60 borrowed. If the price rises to 110, your 40 has become 50, a gain of 25% from a 10% move. If it falls to 90, your 40 has become 30. The loan did not change the flat; it changed your share of what happens to it.' },
      { trap: 'More borrowing raises the expected return on equity only when the property earns more than the loan costs. It raises the risk of the equity in every case.' },
      { key: 'The maximum loan is the smaller of the LTV and DSCR answers; borrowing raises the equity return only if the property’s return exceeds the loan’s cost, and it always raises risk.' }
    ] },

    { id: 'indexes', h: 'Private market real estate indexes: how they are built', los: [4], blocks: [
      { p: 'An index of listed shares is easy to build: every member has a price every day. For private property there is no such price, so index makers must choose where values come from. There are two answers: **appraisals** or **transactions**.' },
      { h3: 'Appraisal-based indexes' },
      { p: 'Large investors have their buildings appraised regularly. An **appraisal-based index** gathers those values and the income of each building and calculates a return for the whole group. In the US the best known is the NCREIF Property Index, published quarterly from data supplied by institutional owners. MSCI publishes similar indexes for many countries. Returns are weighted by property value and are normally stated without leverage, so that they show the property and not the financing.' },
      { formula: 'Return = (NOI − Capital spending + (V_end − V_begin)) ÷ V_begin', name: 'Property return for one period', vars: [['V_begin', 'appraised value at the start of the period'], ['V_end', 'appraised value at the end of the period'], ['Capital spending', 'money spent on improvements during the period']], where: 'NOI divided by beginning value is the **income return**; the rest is the **capital return** (appreciation).' },
      { worked: { title: 'Worked example: one quarter’s return', setup: 'A building was appraised at $50.0 million at the start of the quarter and $50.6 million at the end. It earned NOI of $0.75 million and the owner spent $0.20 million on new lifts.',
        steps: [
          'Income return: `0.75 ÷ 50.0 = 1.5%`',
          'Capital return: `(50.6 − 50.0 − 0.20) ÷ 50.0 = 0.8%`',
          'Total return for the quarter: `1.5% + 0.8% = **2.3%**`'
        ],
        answer: 'Capital spending is deducted because part of the rise in value was bought, not earned.' } },
      { p: 'The strength of this method is coverage: every building in the group has a value every period, whether or not it trades, and income return is measured well. Its weakness is the appraisals themselves, which we take apart in the next section.' },
      { h3: 'Transaction-based indexes' },
      { p: 'A **transaction-based index** uses prices from actual sales. The difficulty is that different buildings sell each quarter. If expensive towers sell this quarter and cheap sheds the next, the average price falls even though no building lost value. Two methods control for this.' },
      { list: [
        '**Repeat-sales index.** Use only buildings that have sold at least twice. Comparing the two prices of the same building holds quality constant, apart from changes made in between. A regression turns all the pairs into one index path.',
        '**Hedonic index.** Use every sale, and control for differences by regressing price on characteristics such as size, age, type and location, plus a variable for each period. The period variables show how prices moved for a building of constant quality. Each building needs to sell only once.'
      ] },
      { eg: 'To track house prices with repeat sales, you follow number 14 from its sale in 2018 to its sale in 2024. With a hedonic index you compare number 14, sold in 2018, with number 30, sold in 2024, after correcting for its extra bedroom.' },
      { p: 'Transaction prices react faster than appraisals, but they bring faults of their own. Few buildings sell in any period, so there is **random noise**. There is also **sample selection bias**: the buildings that sell may not represent those that do not. In a slump, owners of weak buildings often refuse to sell, so the sales that do occur flatter the market. And a hedonic index is only as good as its list of characteristics.' },
      { table: { caption: 'Private market index types compared', head: ['', 'Appraisal-based', 'Repeat-sales', 'Hedonic'], rows: [
        ['Source of value', 'Appraisers’ estimates', 'Pairs of sales of the same building', 'All sales, adjusted by regression'],
        ['Main strength', 'Covers unsold buildings; gives income return', 'Holds quality constant simply', 'Uses more sales'],
        ['Main weakness', 'Lags and smooths', 'Few buildings sell twice; selection bias', 'Needs detailed data; model may be wrong'],
        ['Volatility shown', 'Too low', 'Closer to the truth, plus noise', 'Closer to the truth, plus noise']
      ] } },
      { p: 'A third family uses **listed property shares**, such as REIT indexes. They are priced daily and react first, but they include leverage and the mood of the stock market. The next chapter deals with them. Investability differs too: you can buy a fund that tracks listed shares, but you cannot buy a private property index directly.' },
      { trap: 'A repeat-sales index needs the **same** property to sell twice. A hedonic index does not. Swapping the two descriptions is the standard wrong answer.' },
      { key: 'Appraisal-based indexes use estimated values for every building; repeat-sales and hedonic indexes use actual sales, with quality held constant by pairing or by regression.' }
    ] },

    { id: 'smoothing', h: 'Appraisal lag and smoothing, and how to correct for it', los: [4, 1], blocks: [
      { p: 'Appraisers look at past sales, which take months to complete and report. They also hesitate to move a value sharply on thin evidence, so they lean on the last appraisal. Each choice is reasonable for one building. Added together across an index, they make reported returns **lag** the market and look **smooth**.' },
      { p: 'A simple model captures it. Say that the index return this period is a weighted average of the true market return and last period’s index return.' },
      { formula: 'R_t = w × M_t + (1 − w) × R_(t−1)', name: 'A simple model of appraisal smoothing', vars: [['R_t', 'return reported by the appraisal-based index in period t'], ['M_t', 'true market return in period t'], ['w', 'weight that appraisers give to new information, between 0 and 1']], where: 'Solving for the true return gives the unsmoothing formula: `M_t = (R_t − (1 − w) × R_(t−1)) ÷ w`.' },
      { worked: { title: 'Worked example: six years of smoothing', setup: 'True market returns are 8%, 12%, −10%, −4%, 10% and 6%. Appraisers give new information a weight of 0.4. The index return in the year before was 8%.',
        steps: [
          'Year 1: `0.4 × 8% + 0.6 × 8% = 8.00%`',
          'Year 2: `0.4 × 12% + 0.6 × 8% = 9.60%`',
          'Year 3: `0.4 × (−10%) + 0.6 × 9.60% = 1.76%`',
          'Year 4: `0.4 × (−4%) + 0.6 × 1.76% = −0.54%`',
          'Year 5: `0.4 × 10% + 0.6 × (−0.54%) = 3.67%` (carrying unrounded figures)',
          'Year 6: `0.4 × 6% + 0.6 × 3.67% = 4.60%`',
          'Unsmoothing year 3 as a check: `(1.76% − 0.6 × 9.60%) ÷ 0.4 = −10%`, the true return'
        ],
        answer: 'In year 3 the market fell by 10% and the index still reported a gain. The index’s worst year comes a year after the market’s worst year, and is shallow.' } },
      { fig: { type: 'line', title: 'The index lags the market and hides its swings', x: 'Year', y: 'Return (%)', series: [{ name: 'True market', pts: [[1, 8], [2, 12], [3, -10], [4, -4], [5, 10], [6, 6]] }, { name: 'Appraisal index', pts: [[1, 8], [2, 9.6], [3, 1.76], [4, -0.54], [5, 3.67], [6, 4.6]] }] } },
      { p: 'The sample standard deviation of the true returns is 8.71%. For the reported returns it is 3.79%, less than half. Nothing about the buildings is calmer. Only the measurement is.' },
      { h3: 'Why it matters for a portfolio' },
      { p: 'Three numbers go wrong at once. **Volatility** is understated, so the Sharpe ratio is overstated. **Correlation** with shares and bonds is understated, because a late series does not line up in time with a prompt one. And an optimiser fed these numbers will ask for **too much real estate**.' },
      { worked: { title: 'Worked example: the diversification benefit, before and after correction', setup: 'A portfolio holds 80% shares (volatility 16%) and 20% private real estate. The appraisal-based data show property volatility of 5% and correlation with shares of 0.10. After unsmoothing they are 12% and 0.40.',
        steps: [
          'Share part of the variance: `0.80² × 16² = 163.84`',
          'With reported data, property part: `0.20² × 5² = 1.00`, and the joint part `2 × 0.80 × 0.20 × 0.10 × 16 × 5 = 2.56`',
          'Portfolio volatility: `√(163.84 + 1.00 + 2.56) = **12.94%**`',
          'With corrected data, property part: `0.20² × 12² = 5.76`, and the joint part `2 × 0.80 × 0.20 × 0.40 × 16 × 12 = 24.576`',
          'Portfolio volatility: `√(163.84 + 5.76 + 24.576) = **13.93%**`'
        ],
        answer: 'Property still lowers risk from 16% to 13.93%, so the diversification benefit is real. It is about a third smaller than the raw index suggested (2.07 points against 3.06).' } },
      { eg: 'Picture checking the temperature outside by asking someone who averages today with yesterday’s report. On the day of a cold snap they tell you it is mild. Their record for the year looks wonderfully steady, and you still need a coat.' },
      { h3: 'What analysts do about it' },
      { list: [
        '**Unsmooth** the series with a model like the one above before using it in risk or allocation work.',
        '**Compare** with a transaction-based index, which turns earlier.',
        '**Allow for the lag** by comparing this period’s index return with last period’s returns on other assets.',
        '**Do not treat reported fund values as sale prices** in a falling market. Investors who leave an open-end fund at a stale high value are paid at the expense of those who stay.'
      ] },
      { trap: 'Smoothing does not much change the long-run **average** return: gains and losses are reported late, not lost. It distorts volatility, correlation and the timing of turning points.' },
      { key: 'Appraisal-based indexes lag and smooth, so they understate volatility and correlation and overstate the case for real estate; unsmooth them before you allocate.' }
    ] }
  ],
  recap: [
    'Real estate can be held as private equity, public equity, private debt or public debt; the building underneath is the same, but control, liquidity and claims differ.',
    'Property is unique, fixed in place, illiquid, management-intensive and costly to trade, so value must be estimated.',
    'Value moves through income (growth, jobs, population, spending, supply) or through the discount rate (interest rates, credit supply, risk premium).',
    'A lease is bond-like and the value after the lease is share-like, so real estate usually sits between bonds and shares.',
    'Gross leases leave running costs with the landlord, net leases pass them to the tenant, and percentage leases share sales above a breakpoint.',
    'Each property type has its own driver: office jobs, movement of goods, consumer spending, population or travel.',
    'NOI is property income after vacancy and operating costs, before financing, income tax and depreciation.',
    'Direct capitalisation divides next year’s NOI by a market cap rate, and the cap rate equals the required return less expected growth.',
    'DCF handles uneven income; its terminal value is NOI of the year after sale divided by a terminal cap rate, discounted from the sale date.',
    'For reversionary property, term and reversion cuts income by time, the layer method cuts it by level, and the equivalent yield is the single rate that gives the same value.',
    'The cost approach adds land to replacement cost less physical wear, functional obsolescence and external obsolescence.',
    'Sales comparison adjusts each comparable towards the subject: inferior up, superior down; reconciliation then weighs the approaches by quality of evidence.',
    'Lenders cap a loan at the smaller of the LTV and DSCR results, and leverage raises the equity return only when the property earns more than the loan costs.',
    'Appraisal-based indexes lag and smooth; transaction-based indexes (repeat-sales and hedonic) react faster but carry noise and selection bias.'
  ],
  formulas: [
    ['Net operating income', 'NOI = PGI + Other income − Vacancy and collection loss − Operating expenses'],
    ['Direct capitalisation', 'V₀ = NOI₁ ÷ R₀'],
    ['Cap rate and growth', 'R₀ = r − g'],
    ['All risks yield', 'V₀ = Rent₁ ÷ ARY'],
    ['Gross income multiplier', 'GIM = Selling price ÷ Gross income'],
    ['DCF value', 'V₀ = Σ_(t=1)^n CF_t ÷ (1 + r)^t + TV_n ÷ (1 + r)^n'],
    ['Terminal value', 'TV_n = NOI_(n+1) ÷ R_T'],
    ['Percentage lease', 'Rent = Base rent + p × max(0, Sales − Breakpoint)'],
    ['Term and reversion', 'V₀ = Σ_(t=1)^n Rent_term ÷ (1 + y_term)^t + (ERV ÷ y_rev) ÷ (1 + y_rev)^n'],
    ['Cost approach', 'V₀ = Land value + Replacement cost − Total depreciation'],
    ['Loan-to-value', 'LTV = Loan amount ÷ Appraised value'],
    ['Debt service coverage', 'DSCR = NOI₁ ÷ Debt service'],
    ['Equity dividend rate', 'Equity dividend rate = (NOI₁ − Debt service) ÷ Equity invested'],
    ['Index return', 'Return = (NOI − Capital spending + (V_end − V_begin)) ÷ V_begin'],
    ['Smoothing model', 'R_t = w × M_t + (1 − w) × R_(t−1)'],
    ['Unsmoothing', 'M_t = (R_t − (1 − w) × R_(t−1)) ÷ w']
  ],
  glossary: [
    ['Net operating income (NOI)', 'Income from a property after vacancy and operating expenses, before financing, income tax and depreciation.'],
    ['Cap rate', 'First-year NOI divided by price; the required return less expected growth.'],
    ['Terminal cap rate', 'The cap rate applied to the next buyer’s first-year NOI to estimate the sale price at the end of the holding period.'],
    ['Stabilised NOI', 'NOI in a normal year, once a temporary problem such as a refit is over.'],
    ['All risks yield', 'In the UK style, initial rent divided by price for a property let at market rent.'],
    ['Gross income multiplier', 'Selling price divided by yearly gross income.'],
    ['Triple net lease', 'A lease in which the tenant pays property tax, insurance and maintenance as well as rent.'],
    ['Percentage lease', 'A retail lease with a base rent plus a share of sales above a breakpoint.'],
    ['Reversionary property', 'A property whose current rent is below market rent, so that rent should rise at the next review.'],
    ['Equivalent yield', 'The single yield that gives the same value as separate yields on the term and the reversion.'],
    ['Market value', 'The most likely price between a willing, informed buyer and seller after proper marketing.'],
    ['Investment value', 'What a property is worth to one particular investor.'],
    ['Highest and best use', 'The possible, legal and sensible use that leaves the greatest value for the land.'],
    ['Replacement cost', 'The cost today of building an equally useful building.'],
    ['Functional obsolescence', 'Loss of value because the design no longer suits users.'],
    ['External obsolescence', 'Loss of value caused by something outside the property.'],
    ['Effective age', 'How old a building seems given its condition.'],
    ['Loan-to-value ratio', 'Loan amount divided by appraised value.'],
    ['Debt service coverage ratio', 'NOI divided by yearly interest and principal.'],
    ['Equity dividend rate', 'First-year cash flow after debt service divided by equity invested.'],
    ['Appraisal-based index', 'A property index whose values come from regular appraisals.'],
    ['Repeat-sales index', 'A transaction-based index built from buildings that have sold more than once.'],
    ['Hedonic index', 'A transaction-based index that uses regression to control for differences between buildings sold.'],
    ['Appraisal smoothing', 'The tendency of appraised values to lag the market and understate its swings.']
  ],
  checks: [
    ['1000*420', '420,000'], ['1000*420-120000', '300,000'], ['120000*1.1', '132,000'], ['420000-120000*1.1', '288,000'], ['300000+120000*1.1', '432,000'], ['(288-300)/300*-100', '4.0'],
    ['200000/0.06', '3,333,333'], ['4500000-200000/0.06', '1,166,667'], ['0.06*(4500000-200000/0.06)', '70,000'], ['Math.max(200000,0.06*4500000)', '270,000'],
    ['300*108/120', '270'], ['4000*6+2500*3+1500*1.5', '33,750'], ['(4000*6+2500*3+1500*1.5)/8000', '4.22'], ['300*10000/8000', '375'],
    ['18-14', '4.0'], ['20-15', '5.0'], ['23-19.5', '3.5'],
    ['8000*300', '2,400,000'], ['0.06*(8000*300+100000)', '150,000'], ['0.94*2500000', '2,350,000'], ['0.03*0.94*2500000', '70,500'],
    ['260000+60000+170000+180000+0.03*2350000+49500', '790,000'], ['2350000-790000', '1,560,000'], ['790/2350*100', '33.6'],
    ['1.2/20*100', '6.0'], ['1.83/30*100', '6.1'], ['1.416/24*100', '5.9'], ['1560000/0.06', '26,000,000'], ['1560000/(0.08-0.015)', '24,000,000'], ['(24/26-1)*100', '−7.7'],
    ['1200000/0.06', '20,000,000'], ['540000/1.08', '500,000'], ['1200000/0.06-(1200000-660000)/1.08', '19,500,000'], ['660000/0.06', '11,000,000'],
    ['20/1.9', '10.53'], ['30/2.9', '10.34'], ['24/2.3', '10.43'], ['(10.53+10.34+10.43)/3', '10.43'], ['10.43*2500000', '26,075,000'],
    ['2000*320', '640,000'], ['640000*4/12', '213,333'], ['640000*(0.65+0.35/3)', '490,667'], ['0.65*40+0.35*150', '78.50'], ['2000*(0.65*40+0.35*150)', '157,000'],
    ['1/1.08', '0.925926'], ['1/1.08**2', '0.857339'], ['1/1.08**3', '0.793832'], ['1/1.08**4', '0.735030'], ['1/1.08**5', '0.680583'],
    ['1560/1.08', '1,444.4'], ['1590/1.08**2', '1,363.2'], ['980/1.08**3', '778.0'], ['1690/1.08**4', '1,242.2'], ['1730/1.08**5', '1,177.4'],
    ['1765/0.0625', '28,240'], ['1765/0.0625*0.985', '27,816.4'], ['1765/0.0625*0.985/1.08**5', '18,931.4'],
    ['1560/1.08+1590/1.08**2+980/1.08**3+1690/1.08**4+1730/1.08**5', '6,005.2'],
    ['1560/1.08+1590/1.08**2+980/1.08**3+1690/1.08**4+(1730+1765/0.0625*0.985)/1.08**5', '24,936.6'],
    ['18931.4/24936.6*100', '76'], ['1765/0.0575*0.985', '30,235.2'], ['1765/0.0675*0.985', '25,755.9'],
    ['1560/1.08+1590/1.08**2+980/1.08**3+1690/1.08**4+(1730+1765/0.0575*0.985)/1.08**5', '26,582.8'],
    ['1560/1.08+1590/1.08**2+980/1.08**3+1690/1.08**4+(1730+1765/0.0675*0.985)/1.08**5', '23,534.2'],
    ['1/1.055+1/1.055**2+1/1.055**3+1/1.055**4', '3.505150'], ['400000*(1-1.055**-4)/0.055', '1,402,060'], ['500000/0.06', '8,333,333'], ['500000/0.06/1.06**4', '6,600,781'],
    ['400000*(1-1.055**-4)/0.055+500000/0.06/1.06**4', '8,002,841'],
    ['400000/0.0575', '6,956,522'], ['100000/0.07', '1,428,571'], ['100000/0.07/1.07**4', '1,089,850'], ['400000/0.0575+100000/0.07/1.07**4', '8,046,372'],
    ['400000*(1-1.059**-4)/0.059+500000/0.059/1.059**4', '8,127,271'], ['400000/0.06+100000/0.06/1.06**4', '7,986,823'],
    ['(()=>{let a=0.05,b=0.07;for(let i=0;i<80;i++){const m=(a+b)/2;(400000*(1-(1+m)**-4)/m+500000/m/(1+m)**4>8002841)?a=m:b=m}return a*100})()', '5.99'],
    ['400000/8002841*100', '5.00'], ['500000/8002841*100', '6.25'],
    ['9500*2600', '24,700,000'], ['9500*2600*1.1', '27,170,000'], ['9500*2600*1.1-600000', '26,570,000'], ['12/50*26570000', '6,376,800'], ['26570000*(1-12/50)', '20,193,200'],
    ['60000/0.06', '1,000,000'], ['48000/0.06', '800,000'], ['26570000*0.76-108000/0.06', '18,393,200'], ['26570000*0.76-108000/0.06+6500000', '24,893,200'], ['(27170000-18393200)/1e6', '8.78'],
    ['20000000/6400', '3,125'], ['30000000/9375', '3,200'], ['24000000/7500', '3,200'], ['3125*(1+0.03+0.05-0.04)', '3,250'], ['3200*(1+0.01-0.03+0.01)', '3,168'], ['3200*(1+0.02-0.01)', '3,232'],
    ['(3250+3168+3232)/3', '3,216.67'], ['8000*(3250+3168+3232)/3', '25,733,333'],
    ['0.5*24936.6', '12,468.3'], ['0.3*25733.333', '7,720.0'], ['0.15*26000', '3,900.0'], ['0.05*24893.2', '1,244.7'], ['0.5*24936.6+0.3*25733.333+0.15*26000+0.05*24893.2', '25,333.0'],
    ['1680000-70500-49500', '1,560,000'], ['1680000/0.06', '28,000,000'], ['(1680000-1560000)/0.06', '2,000,000'], ['1/0.06', '16.67'],
    ['0.6*26000000', '15,600,000'], ['1560000/1.5', '1,040,000'], ['0.05/(1-1.05**-25)', '0.07095246'], ['1560000/1.5*(1-1.05**-25)/0.05', '14,657,702'], ['1040000/0.05', '20,800,000'],
    ['0.05*15600000', '780,000'], ['(1560000-780000)/10400000*100', '7.50'], ['15600000*0.05/(1-1.05**-25)', '1,106,858'], ['(1560000-1106858)/10400000*100', '4.36'], ['1560000/1106858', '1.41'], ['0.05/(1-1.05**-25)*100', '7.10'], ['0.6*5+0.4*7.5', '6.0'],
    ['1730+1765/0.0625*0.985', '29,546.4'], ['1730+1765/0.0625*0.985-16380', '13,166.4'],
    ...[[5.75, '8.53', '13.19'], [6.25, '7.00', '9.82'], [6.75, '5.62', '6.56'], [7.5, '3.78', '1.77']].flatMap(([c, u, l]) => [[0, 26000, u], [780, 10400, l]].map(([i, e, shown]) =>
      ['(()=>{const n=[1560,1590,980,1690,1730+1765/' + c + '*98.5].map((x,k)=>x-' + i + '-(k===4&&' + i + '?15600:0));let a=-0.5,b=1;for(let k=0;k<90;k++){const m=(a+b)/2;n.reduce((s,x,t)=>s+x/(1+m)**(t+1),-' + e + ')>0?a=m:b=m}return a*100})()', shown])),
    ['0.75/50*100', '1.5'], ['(50.6-50-0.2)/50*100', '0.8'], ['(0.75-0.2+0.6)/50*100', '2.3'],
    ['0.4*12+0.6*8', '9.60'], ['0.4*-10+0.6*9.6', '1.76'], ['0.4*-4+0.6*1.76', '−0.54'], ['0.4*10+0.6*-0.544', '3.67'], ['0.4*6+0.6*3.6736', '4.60'],
    ['(()=>{const v=[8,12,-10,-4,10,6],m=v.reduce((a,b)=>a+b)/6;return Math.sqrt(v.reduce((s,x)=>s+(x-m)**2,0)/5)})()', '8.71'],
    ['(()=>{let p=8;const v=[8,12,-10,-4,10,6].map(x=>p=0.4*x+0.6*p),m=v.reduce((a,b)=>a+b)/6;return Math.sqrt(v.reduce((s,x)=>s+(x-m)**2,0)/5)})()', '3.79'],
    ['0.8**2*16**2', '163.84'], ['0.2**2*5**2', '1.00'], ['2*0.8*0.2*0.1*16*5', '2.56'], ['Math.sqrt(163.84+1+2.56)', '12.94'], ['0.2**2*12**2', '5.76'], ['2*0.8*0.2*0.4*16*12', '24.576'], ['Math.sqrt(163.84+5.76+24.576)', '13.93'], ['16-Math.sqrt(194.176)', '2.07'], ['16-Math.sqrt(167.4)', '3.06']
  ]
});
