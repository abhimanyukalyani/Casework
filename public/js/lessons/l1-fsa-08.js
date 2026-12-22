/* Level I Financial Statement Analysis, Learning Module 8: Topics in Long-Term Liabilities and Equity.
   Original teaching text written for this site. */
LESSON('r1-fsa-08', {
  minutes: 95,
  why: 'A company can owe a great deal without ever visiting a bank. Signing a ten-year lease, promising staff a pension and paying managers in shares all create claims on the company’s future, and each has its own accounting. This chapter shows how those promises are turned into numbers, where each number appears in the three financial statements, and which notes let you check them. You will need it for every leverage ratio you calculate later, and Level II builds directly on the pension and share-based pay parts.',
  before: ['r1-quant-04', 'r1-fsa-02', 'r1-fsa-03', 'r1-fsa-07'],
  outcomes: [
    'Explain how leases are reported by the company that uses the asset (the lessee) and by the company that owns it (the lessor)',
    'Explain how defined contribution pension plans, defined benefit pension plans and share-based compensation are reported',
    'Describe how long-term liabilities and share-based compensation are presented in the financial statements and what the notes must disclose about them'
  ],
  sections: [
    { id: 'long-term-promises', h: 'Long-term liabilities: promises in today’s money', los: [2], blocks: [
      { p: 'Suppose you owe three things: a car loan with four years to run, a rental contract on your flat, and a promise to help pay for a niece’s studies in ten years. Only the first came from a bank, but all three will take money out of your pocket. A company’s balance sheet has to capture all such promises, not just the ones with the word "loan" on them.' },
      { p: 'A **liability** is a present obligation, arising from a past event, that is expected to take resources out of the company. It is **long-term** (also called **non-current**) when it is due more than one year after the balance sheet date, or beyond one operating cycle if that is longer. Anything due sooner is a **current liability**.' },
      { table: { caption: 'The long-term liabilities you will meet most often', head: ['Item', 'What was promised', 'How it is measured'], rows: [
        ['Bonds and bank loans', 'Interest and repayment of the amount borrowed', 'Amortised cost'],
        ['Lease liabilities', 'Payments for the right to use an asset', 'Present value of the remaining payments'],
        ['Net pension liability', 'Income for staff after they retire', 'Present value of benefits minus the plan’s assets'],
        ['Deferred tax liabilities', 'Tax that will fall due in later years', 'Not discounted; see the income tax chapter']
      ] } },
      { h3: 'The idea that links them: present value' },
      { p: 'A dollar due in five years is a lighter burden than a dollar due today, because money set aside now earns a return while you wait. So most long-term liabilities are recorded at **present value**: the amount which, invested today at the right interest rate, would exactly meet the future payments. The rate used is called the **discount rate**.' },
      { p: 'Two things then happen every year. The liability **grows by interest**, because the payment date is one year closer. And it **shrinks by whatever is paid**. That single rule runs bonds, leases and pensions alike.' },
      { formula: 'Closing liability = Opening liability + Interest − Payment', name: 'How a present value liability moves', vars: [['Interest', 'opening liability × the discount rate fixed at the start'], ['Payment', 'cash paid during the period']], where: 'Written for payments made at the end of each period.' },
      { eg: 'A credit card works the same way. You owe 1,000, the bank adds 20 of interest, you pay 100, and you now owe 920. Of your 100, only 80 reduced the debt; the other 20 paid for the use of the money.' },
      { p: 'Share-based pay, the last topic of the chapter, usually sits on the other side. It is a promise to hand over shares, not cash, so it normally adds to **equity** (the owners’ claim) instead of to liabilities. It belongs here because, like the others, it is a claim created today and settled years later.' },
      { p: 'Two sets of accounting rules matter. **IFRS** (International Financial Reporting Standards) is used in most of the world. **US GAAP** (generally accepted accounting principles) is used by American companies. They agree on most of this chapter, and the exam loves the places where they do not.' },
      { h3: 'The rule at work: the effective interest method for bonds' },
      { p: 'Leases will be easy once you have seen the same machinery work on a bond. A **bond** is a loan cut into tradable pieces. The issuer (the borrower) pays a fixed **coupon** each year and repays the **face value** at maturity. If the coupon is lower than the interest rate investors demand, they will only buy the bond for less than its face value. That is a **discount**. If the coupon is higher, they pay more than face value, a **premium**.' },
      { p: 'The issuer first records the bond at the cash it received (after taking off the costs of issuing it). It then reports the bond at **amortised cost**, which moves step by step from the issue price to the face value. The interest expense each year is the opening carrying amount times the **market rate on the day of issue**. This is the **effective interest method**. The **carrying amount** just means the figure shown on the balance sheet.' },
      { worked: { title: 'Worked example: Kessler Ovens issues a bond at a discount', setup: 'Kessler Ovens, a maker of bakery equipment, issues a 3-year bond with a face value of $1,000,000 and a 4% annual coupon. The market rate is 5%. Ignore issue costs.',
        steps: [
          'Coupon each year: `4% × 1,000,000 = $40,000`',
          'Calculator: N 3, I/Y 5, PMT 40,000, FV 1,000,000, then compute PV. The issue price is $972,768 (shown with a minus sign, because it is the opposite direction of cash)',
          'Discount: `1,000,000 − 972,768 = $27,232`',
          'Year 1 interest expense: `5% × 972,768 = $48,638`',
          'Only $40,000 of that is paid in cash. The other `48,638 − 40,000 = $8,638` is added to the liability',
          'Carrying amount at the end of Year 1: `972,768 + 8,638 = **$981,406**`'
        ],
        answer: 'The true cost of the borrowing is 5% a year, not the 4% coupon. The accounts show the 5% by charging more interest than is paid and letting the liability creep up towards $1,000,000.' } },
      { table: { caption: 'Kessler’s bond over its life ($)', head: ['Year', 'Opening amount', 'Interest expense at 5%', 'Coupon paid', 'Discount amortised', 'Closing amount'], rows: [
        ['1', '972,768', '48,638', '40,000', '8,638', '981,406'],
        ['2', '981,406', '49,070', '40,000', '9,070', '990,476'],
        ['3', '990,476', '49,524', '40,000', '9,524', '1,000,000']
      ] } },
      { p: 'For a bond sold at a premium, everything runs the other way. Interest expense is below the coupon, and the carrying amount falls to face value. A bond sold at face value has interest expense equal to its coupon, and its carrying amount does not move.' },
      { p: 'US GAAP companies may use a simpler straight-line spread of the discount or premium if the result is not materially different. The market value of the bond will move as interest rates change, but amortised cost ignores that. The rate stays locked at the one set on the issue date, unless the company has chosen to report the bond at fair value.' },
      { trap: 'Interest **expense** and interest **paid** are different numbers. For a discount bond expense is larger than the coupon; for a premium bond it is smaller. An option showing "coupon rate × face value" as the expense is the standard wrong answer.' },
      { key: 'Most long-term liabilities are present values that grow by interest and shrink by payments; for a bond, interest expense is the opening carrying amount times the market rate at issue.' }
    ] },

    { id: 'why-lease', h: 'What a lease is, and why companies use them', los: [0], blocks: [
      { p: 'You can live in a flat by buying it with a mortgage or by renting it. Either way you get a home and a stream of payments. A company that needs a shop, an aeroplane or a machine faces the same choice.' },
      { p: 'A **lease** is a contract that gives one party the right to use an asset for a period of time in return for payment. The user is the **lessee**. The owner is the **lessor**. The thing being used is the **underlying asset**.' },
      { tip: 'Lessee and lessor are easy to swap by mistake. Word pairs help: an employ**ee** is given a job and a less**ee** is given the use of an asset; the less**or** is the own**er** who gives it.' },
      { h3: 'Why lease instead of buying?' },
      { list: [
        '**Little cash up front.** A purchase often needs a deposit. A lease usually needs little or none, so cash is kept for other uses.',
        '**Lower financing cost.** The lessor keeps ownership and can take the asset back if payments stop. That makes a lease a well-secured loan, often cheaper than unsecured borrowing.',
        '**Less risk of ownership.** The lessor carries the risk that the asset becomes out of date or sells for little at the end. This matters for technology and vehicles.',
        '**Convenience and flexibility.** A shop chain can try a location for five years and walk away. Repairs or services may be part of the deal.',
        '**Tax.** In some countries the owner gets more from the tax deduction for depreciation than the user would, and shares that benefit through a lower rent.'
      ] },
      { p: 'There used to be one more reason. Under older rules many leases never reached the balance sheet at all, so a company could use a fleet of planes and show no debt for them. The current standards, IFRS 16 and its US counterpart ASC 842, closed most of that gap: lessees now put nearly all leases on the balance sheet.' },
      { h3: 'When does a contract contain a lease?' },
      { p: 'Not every contract that involves an asset is a lease. A contract with a courier uses vans, but you are buying a delivery service. For a contract to contain a lease, three tests must all be met.' },
      { list: [
        '**A specific asset.** The contract points to a particular asset, by name or in effect. If the supplier can freely swap it for another and would gain by doing so, there is no specific asset.',
        '**The benefits.** The customer gets almost all of the economic benefits from using the asset during the period.',
        '**Control over use.** The customer decides how, and for what purpose, the asset is used.'
      ] },
      { eg: 'A bakery signs for shelf space in a cold store. If it gets Unit 7 with its own key for three years, it has a lease. If it simply gets "room for 50 pallets, wherever we put them", the store can move its goods around, so it is buying a storage service and there is no lease.' },
      { trap: 'The label on the contract does not decide it. A contract called a "service agreement" can contain a lease, and one called a "rental" may not. The three tests decide.' },
      { key: 'A lease gives the customer control of a specific asset, and almost all its benefits, for a period; companies lease to save cash, cut financing cost and avoid the risks of ownership.' }
    ] },

    { id: 'lease-types', h: 'Finance or operating: classifying a lease', los: [0], blocks: [
      { p: 'Some leases are really purchases in disguise. If you "rent" a machine for nearly its whole life and pay nearly its whole price, you have bought it on credit in all but name. Other leases are true rentals: you use a shop for five years and the building goes on for decades with other tenants.' },
      { def: ['Finance lease', 'A lease that transfers substantially all the benefits and risks of owning the asset to the lessee. In substance it is a purchase paid for with borrowing.'] },
      { def: ['Operating lease', 'Any lease that is not a finance lease. In substance it is a rental.'] },
      { h3: 'Who has to classify' },
      { table: { caption: 'Classification under the two sets of rules', head: ['', 'IFRS', 'US GAAP'], rows: [
        ['Lessee', 'No split: one method for all leases, close to a finance lease', 'Split into finance and operating'],
        ['Lessor', 'Split into finance and operating', 'Split into finance (sales-type or direct financing) and operating']
      ] } },
      { p: 'This table is worth learning by heart. The one-line version: **IFRS lessees do not classify; everyone else does.**' },
      { h3: 'The five US GAAP tests' },
      { p: 'Under US GAAP a lease is a finance lease for the lessee if **any one** of these five is true at the start.' },
      { list: [
        '**Ownership passes** to the lessee by the end of the lease.',
        '**A purchase option** exists that the lessee is reasonably certain to use, such as buying the machine for a token sum.',
        '**The lease term** covers the major part of the asset’s remaining useful life. In practice 75% or more is commonly used.',
        '**The payments** have a present value equal to substantially all of the asset’s fair value. In practice 90% or more is commonly used.',
        '**A specialised asset** has no other use to the lessor once the lease ends.'
      ] },
      { p: 'IFRS asks lessors a similar set of questions but sets no percentages, and it presents them as indicators to be judged together. Under both rule books the aim is the same: has the risk and reward of ownership really moved?' },
      { p: 'Now meet the company we follow through the rest of this chapter. Marigold Bakeries signs two leases on the first day of Year 1. Both run for 5 years and both cost $100,000 at the end of each year.' },
      { worked: { title: 'Worked example: classifying Marigold’s two leases under US GAAP', setup: 'Lease A is an oven line made by Kessler Ovens with a fair value of $451,127 and a useful life of 8 years. Lease B is a shop worth $2,000,000 with 40 years of life left. Neither passes ownership, has a purchase option or is specialised. The present value of the payments is $421,236 for each lease (we calculate it in the next section).',
        steps: [
          'Lease A, term test: `5 ÷ 8 = 62.5%`, below 75%, so not met',
          'Lease A, payments test: `421,236 ÷ 451,127 = 93.4%`, above 90%, so met. One is enough: Lease A is a **finance lease**',
          'Lease B, term test: `5 ÷ 40 = 12.5%`, not met',
          'Lease B, payments test: `421,236 ÷ 2,000,000 = 21.1%`, not met. Lease B is an **operating lease**'
        ],
        answer: 'Same cash, same term, different substance. Under US GAAP Marigold will report the two leases differently. Under IFRS it will report them in exactly the same way, which makes this pair a perfect laboratory for the next few sections.' } },
      { trap: 'One test met is enough for a finance lease. A question may show four failing tests and one passing test and hope you go with the majority.' },
      { h3: 'The leases that can stay off the balance sheet' },
      { list: [
        '**Short-term leases** (12 months or less): under both IFRS and US GAAP the lessee may choose simply to expense the payments, normally straight-line. A lease with a purchase option that will be used does not qualify.',
        '**Low-value assets**, such as laptops and small office furniture: IFRS allows the same treatment. US GAAP has no matching exemption.'
      ] },
      { key: 'A finance lease passes substantially all the risks and rewards of ownership and an operating lease does not; US GAAP lessees and all lessors must classify, but IFRS lessees use a single model.' }
    ] },

    { id: 'lessee-start', h: 'Lessee, day one: the liability and the right-of-use asset', los: [0], blocks: [
      { p: 'On the first day of a lease the lessee has gained something (the right to use an asset) and owes something (the payments). It records both. This is true for every lease that is not exempt: under IFRS, and under US GAAP for both finance and operating leases.' },
      { def: ['Lease liability', 'The present value of the lease payments not yet made.'] },
      { def: ['Right-of-use (ROU) asset', 'The lessee’s right to use the underlying asset during the lease term. It is not the oven itself, only the right to use it.'] },
      { formula: 'Lease liability = PMT ÷ (1 + r) + PMT ÷ (1 + r)^2 + ... + PMT ÷ (1 + r)^n', name: 'Lease liability at the start', vars: [['PMT', 'lease payment each period'], ['r', 'discount rate per period'], ['n', 'number of payments']], where: 'For equal payments at the end of each period this is `PMT × (1 − (1 + r)^(−n)) ÷ r`.' },
      { h3: 'Which discount rate?' },
      { p: 'Use the **rate implicit in the lease** if the lessee can work it out. This is the rate at which the lessor breaks even: the present value of everything it expects from the lease equals the asset’s fair value. It depends on the lessor’s private estimates, so often the lessee cannot see it. It then uses its **incremental borrowing rate**: what it would pay to borrow a similar amount, for a similar time, with similar security.' },
      { h3: 'Which payments?' },
      { table: { caption: 'What goes into the lease liability', head: ['Included', 'Left out'], rows: [
        ['Fixed payments, less any incentives still to be received', 'Payments that vary with sales or with usage'],
        ['Payments that vary with an index or a rate (such as inflation)', 'Payments for separate services, such as cleaning'],
        ['Amounts likely to be owed under a residual value guarantee', 'Renewal periods that are not reasonably certain'],
        ['A purchase option price, if reasonably certain to be used', 'Purchase options unlikely to be used'],
        ['Penalties for ending the lease, if the term assumes it ends early', '']
      ] } },
      { p: 'The items left out on the first line are not forgotten: they are expensed as they arise. A shop rent set at 5% of sales therefore never appears in the lease liability, even though the company will certainly pay something. An analyst looks for that amount in the notes as "variable lease cost".' },
      { worked: { title: 'Worked example: the lease liability for the oven line', setup: 'Lease A: five payments of $100,000, one at the end of each year. The rate implicit in the lease is 6%.',
        steps: [
          'Year 1 payment: `100,000 ÷ 1.06 = 94,340`',
          'Year 2 payment: `100,000 ÷ 1.06² = 89,000`',
          'Year 3 payment: `100,000 ÷ 1.06³ = 83,962`',
          'Year 4 payment: `100,000 ÷ 1.06⁴ = 79,209`',
          'Year 5 payment: `100,000 ÷ 1.06⁵ = 74,726`',
          'The five add up to **$421,236** (the rounded figures sum to 421,237)',
          'Calculator: N 5, I/Y 6, PMT 100,000, FV 0, compute PV, which shows as −421,236'
        ],
        answer: 'Marigold records a lease liability of $421,236 and, with no other costs, a right-of-use asset of the same $421,236. Total payments are $500,000, so $78,764 of what it will pay is interest.' } },
      { h3: 'When the asset and the liability differ on day one' },
      { p: 'The ROU asset starts from the liability and then picks up anything else spent to get the lease.' },
      { formula: 'ROU asset = Lease liability + Payments made at or before the start + Initial direct costs − Incentives received', name: 'Right-of-use asset at the start', vars: [['Initial direct costs', 'costs that exist only because the lease was signed, such as an agent’s commission'], ['Incentives received', 'cash or benefits the lessor gives to win the tenant']], where: 'If the lessee must restore the site at the end, the estimated cost of doing so is added too.' },
      { p: 'For example, if Marigold had also paid an $8,000 commission and received a $3,000 signing incentive, the ROU asset would be `421,236 + 8,000 − 3,000 = $426,236`. The liability would stay at $421,236.' },
      { trap: 'Check **when** payments are made. If the first payment is on day one, it is paid at once and is not part of the liability. With payments at the start of each year, Marigold’s liability would be the present value of the four left, $346,511, and the ROU asset `346,511 + 100,000 = $446,511`.' },
      { p: 'Nothing passes through cash when the lease starts, so the cash flow statement shows neither the new asset nor the new debt. The company reports it as a **non-cash investing and financing activity** in the notes.' },
      { key: 'On day one the lessee records a lease liability at the present value of the remaining payments, and a right-of-use asset equal to it plus prepayments and direct costs, less incentives.' }
    ] },

    { id: 'finance-lessee', h: 'Lessee under IFRS, or with a US GAAP finance lease', los: [0], blocks: [
      { p: 'From here on the ROU asset and the liability live separate lives. The **asset is amortised**, like any other long-term asset. The **liability earns interest and is paid down**, like any loan. Think of buying a car with a car loan: the car loses value on one timetable and the loan falls on another.' },
      { h3: 'The liability: the amortisation table' },
      { p: 'Each payment is split into two. First comes interest, on what was owed at the start of the year. Whatever is left reduces the debt, and is called the **principal** part.' },
      { worked: { title: 'Worked example: the first two years of Lease A', setup: 'Opening liability $421,236, rate 6%, payment $100,000 at each year-end.',
        steps: [
          'Year 1 interest: `6% × 421,236 = $25,274`',
          'Year 1 principal: `100,000 − 25,274 = $74,726`',
          'Closing liability, Year 1: `421,236 − 74,726 = $346,511` (from unrounded figures)',
          'Year 2 interest: `6% × 346,511 = $20,791`. It is lower because less is owed',
          'Year 2 principal: `100,000 − 20,791 = $79,209`',
          'Closing liability, Year 2: `346,511 − 79,209 = $267,301` (from unrounded figures)'
        ],
        answer: 'The payment never changes, but its mix does: each year less goes on interest and more goes on principal.' } },
      { table: { caption: 'Lease A: full amortisation table for the liability ($)', head: ['Year', 'Opening liability', 'Interest at 6%', 'Payment', 'Principal', 'Closing liability'], rows: [
        ['1', '421,236', '25,274', '100,000', '74,726', '346,511'],
        ['2', '346,511', '20,791', '100,000', '79,209', '267,301'],
        ['3', '267,301', '16,038', '100,000', '83,962', '183,339'],
        ['4', '183,339', '11,000', '100,000', '89,000', '94,340'],
        ['5', '94,340', '5,660', '100,000', '94,340', '0'],
        ['Total', '', '78,764', '500,000', '421,236', '']
      ] } },
      { tip: 'Any closing balance can be found without the table: it is the present value of the payments still to come. After Year 2 three payments remain, so enter N 3, I/Y 6, PMT 100,000, FV 0 and compute PV: $267,301.' },
      { h3: 'The asset: straight-line amortisation' },
      { p: 'The ROU asset is normally spread evenly over the lease term, or over the asset’s useful life if that is shorter. There is one exception. If ownership will pass to the lessee, or it is reasonably certain to use a purchase option, the useful life of the asset is used, because the lessee will have it for all that time.' },
      { p: 'For Marigold the charge is `421,236 ÷ 5 = $84,247` a year. At the end of Year 1 the asset stands at `421,236 − 84,247 = $336,989`.' },
      { table: { caption: 'Lease A: what reaches the income statement, and the two balances ($)', head: ['Year', 'Amortisation of ROU asset', 'Interest', 'Total expense', 'Closing ROU asset', 'Closing liability'], rows: [
        ['1', '84,247', '25,274', '109,521', '336,989', '346,511'],
        ['2', '84,247', '20,791', '105,038', '252,742', '267,301'],
        ['3', '84,247', '16,038', '100,285', '168,495', '183,339'],
        ['4', '84,247', '11,000', '95,248', '84,247', '94,340'],
        ['5', '84,247', '5,660', '89,908', '0', '0'],
        ['Total', '421,236', '78,764', '500,000', '', '']
      ] } },
      { p: 'Two patterns matter. First, the total expense is **front-loaded**: highest in Year 1, then falling, because interest is highest when the debt is largest. Over the whole lease it adds up to exactly the $500,000 paid. Second, between the start and the end the asset is **smaller than the liability**, because the asset falls in a straight line while the debt falls slowly at first.' },
      { fig: { type: 'line', title: 'The asset falls in a straight line, the liability falls slowly at first', x: 'End of year', y: 'Balance ($ thousand)', series: [
        { name: 'Lease liability', pts: [[0, 421.2], [1, 346.5], [2, 267.3], [3, 183.3], [4, 94.3], [5, 0]] },
        { name: 'ROU asset', pts: [[0, 421.2], [1, 337.0], [2, 252.7], [3, 168.5], [4, 84.2], [5, 0]], dash: true }
      ], note: 'Both start at 421,236 and end at zero. In between, the gap is the amount by which the lease has reduced equity so far beyond the cash paid.' } },
      { h3: 'Where each piece appears' },
      { list: [
        '**Balance sheet.** The ROU asset (non-current) and the lease liability, split into a current part and a non-current part.',
        '**Income statement.** Amortisation within operating expenses, and interest within finance costs.',
        '**Cash flow statement.** The principal part is a **financing** outflow. The interest part is **operating** under US GAAP. IFRS has long allowed a choice between operating and financing for interest paid.'
      ] },
      { p: 'A newer standard, IFRS 18, removes most of that choice for periods starting in 2027 or later: for companies whose main business is not finance or investing, interest paid goes to financing. When a question simply says "IFRS allows a choice", it is describing the long-standing rule. Read what the question says about where interest is shown.' },
      { trap: 'Do not halve or straight-line the interest. Each year’s interest is the rate times the **opening** balance of that year, not of the original liability. Interest in Year 3 is `6% × 267,301`, not `6% × 421,236`.' },
      { key: 'Under IFRS, and for US GAAP finance leases, the lessee shows straight-line amortisation plus falling interest, so the total expense is front-loaded and part of the cash paid moves to financing.' }
    ] },

    { id: 'operating-lessee', h: 'Lessee with a US GAAP operating lease', los: [0], blocks: [
      { p: 'An operating lease is a rental in substance, and US GAAP wants the income statement to look like one: the same rent every year. But it also wants the liability on the balance sheet. To get both, it lets the ROU asset absorb the difference.' },
      { list: [
        '**The liability** works exactly as before: same present value, same interest build-up, same table.',
        '**The expense** is one single line, the **lease cost**, equal to total payments divided by the number of years.',
        '**The ROU asset** falls each year by whatever makes the first two fit.'
      ] },
      { formula: 'ROU asset amortisation = Straight-line lease cost − Interest on the lease liability', name: 'ROU amortisation in an operating lease', vars: [['Straight-line lease cost', 'total lease payments ÷ number of years'], ['Interest on the lease liability', 'opening liability × discount rate']] },
      { worked: { title: 'Worked example: Marigold’s shop, Lease B, in Year 1', setup: 'Five year-end payments of $100,000, discounted at 6%, classified as operating under US GAAP. Opening liability and ROU asset: $421,236.',
        steps: [
          'Lease cost: `500,000 ÷ 5 = $100,000`, shown as one operating expense',
          'Interest built into the liability: `6% × 421,236 = $25,274`. It is calculated but **not** shown as interest expense',
          'Closing liability: `421,236 + 25,274 − 100,000 = $346,511` (from unrounded figures)',
          'ROU asset amortisation: `100,000 − 25,274 = $74,726`',
          'Closing ROU asset: `421,236 − 74,726 = $346,511` (from unrounded figures)'
        ],
        answer: 'The liability is identical to Lease A’s. The expense is a flat $100,000, and the ROU asset stays equal to the liability because the payments are level.' } },
      { table: { caption: 'Lease B as a US GAAP operating lease ($)', head: ['Year', 'Lease cost shown', 'Interest inside it', 'ROU amortisation inside it', 'Closing ROU asset', 'Closing liability'], rows: [
        ['1', '100,000', '25,274', '74,726', '346,511', '346,511'],
        ['2', '100,000', '20,791', '79,209', '267,301', '267,301'],
        ['3', '100,000', '16,038', '83,962', '183,339', '183,339'],
        ['4', '100,000', '11,000', '89,000', '94,340', '94,340'],
        ['5', '100,000', '5,660', '94,340', '0', '0']
      ] } },
      { p: 'If rent rises over time, the lease cost is still level. Payments of $90,000, $95,000, $100,000, $105,000 and $110,000 also total $500,000, so the cost is $100,000 a year. In the early years the expense is above the cash paid. The ROU asset then falls below the liability by the running difference.' },
      { h3: 'Where each piece appears' },
      { list: [
        '**Balance sheet.** ROU asset and lease liability, kept apart from those of finance leases, either on the face or in the notes.',
        '**Income statement.** One lease cost within operating expenses. Nothing in interest expense and nothing in depreciation.',
        '**Cash flow statement.** The whole payment is an **operating** outflow. Nothing goes to financing.'
      ] },
      { eg: 'Imagine you pay a flatmate 500 a month and simply write "rent: 500" in your budget. That is the operating style. The finance style would have you write two lines, "using up my right to live here" and "interest on the rent I still owe". The same money leaves your account either way.' },
      { trap: 'An operating lease is **not** off the balance sheet under US GAAP. That was the old rule. Today the balance sheet carries the asset and the liability for both types; what differs is the income statement, the cash flow statement and the size of the ROU asset.' },
      { key: 'A US GAAP operating lease keeps the same liability as a finance lease but reports one level lease cost in operating expenses and puts all the cash in operating activities.' }
    ] },

    { id: 'lease-comparison', h: 'The same lease, two methods: statements and ratios compared', los: [0, 2], blocks: [
      { p: 'Leases A and B have the same cash flows, so any difference between them is pure accounting. That makes them ideal for seeing how the method alone can change a company’s ratios. The first thing to compare is the expense year by year.' },
      { fig: { type: 'line', title: 'Total lease expense in each year, by method', x: 'Year', y: 'Expense ($ thousand)', series: [
        { name: 'IFRS / finance', pts: [[1, 109.5], [2, 105.0], [3, 100.3], [4, 95.2], [5, 89.9]] },
        { name: 'US operating', pts: [[1, 100], [2, 100], [3, 100], [4, 100], [5, 100]], dash: true }
      ], note: 'Both lines add up to 500 over the five years. The lines cross just after Year 3.' } },
      { p: 'Now put the lease inside a whole company. Before counting any lease, Marigold’s Year 1 has revenue of $2,000,000, cash operating costs of $1,550,000, depreciation of $150,000 and interest of $40,000 on an $800,000 bank loan. We add **one** of the two leases, reported each way, and ignore tax to keep the picture clean.' },
      { p: 'Two profit measures appear below. **EBIT** is earnings before interest and tax, or operating profit. **EBITDA** also leaves out depreciation and amortisation.' },
      { table: { caption: 'Marigold, Year 1: one lease, reported two ways ($)', head: ['', 'IFRS, or US GAAP finance', 'US GAAP operating'], rows: [
        ['Revenue', '2,000,000', '2,000,000'],
        ['Cash operating costs', '(1,550,000)', '(1,550,000)'],
        ['Operating lease cost', 'none', '(100,000)'],
        ['**EBITDA**', '**450,000**', '**350,000**'],
        ['Other depreciation', '(150,000)', '(150,000)'],
        ['ROU amortisation', '(84,247)', 'none'],
        ['**EBIT**', '**215,753**', '**200,000**'],
        ['Interest on bank loan', '(40,000)', '(40,000)'],
        ['Interest on lease', '(25,274)', 'none'],
        ['**Profit before tax**', '**150,479**', '**160,000**']
      ] } },
      { worked: { title: 'Worked example: what happens to the ratios', setup: 'Before the lease, Marigold’s year-end balance sheet would show assets of $2,500,000, the $800,000 loan, $300,000 of other liabilities and equity of $1,400,000. The lease payment of $100,000 comes out of cash. No working capital changes.',
        steps: [
          'EBITDA margin: finance `450,000 ÷ 2,000,000 = 22.5%`; operating `350,000 ÷ 2,000,000 = 17.5%`',
          'Interest coverage (EBIT ÷ interest): finance `215,753 ÷ 65,274 = 3.31`; operating `200,000 ÷ 40,000 = 5.00`',
          'Operating cash flow, with interest in operating: finance `450,000 − 65,274 = $384,726`; operating `450,000 − 100,000 − 40,000 = $310,000`',
          'Financing cash flow: finance −$74,726 (the principal); operating zero. Total cash used is the same in both',
          'Equity: finance `1,400,000 − 109,521 = $1,290,479`; operating `1,400,000 − 100,000 = $1,300,000`',
          'Debt to equity, counting the lease liability: finance `(800,000 + 346,511) ÷ 1,290,479 = 0.888`; operating `(800,000 + 346,511) ÷ 1,300,000 = 0.882`',
          'Debt to equity if an analyst forgets the operating lease liability: `800,000 ÷ 1,300,000 = 0.615`'
        ],
        answer: 'Finance treatment makes operating measures (EBITDA, EBIT, operating cash flow) look better, and makes bottom-line profit and interest coverage look worse in the early years. Nothing about the bakery has changed.' } },
      { table: { caption: 'Finance (or IFRS) treatment compared with US GAAP operating treatment', head: ['Measure', 'Early years', 'Reason'], rows: [
        ['EBITDA', 'Higher', 'No lease cost is deducted above it'],
        ['EBIT (operating profit)', 'Higher', 'Only the amortisation is deducted, not the interest'],
        ['Net income', 'Lower, then higher later', 'Amortisation plus interest is front-loaded'],
        ['Operating cash flow', 'Higher', 'Principal is moved to financing'],
        ['Financing cash flow', 'Lower', 'Principal is shown here'],
        ['Interest coverage', 'Usually lower', 'Lease interest is counted as interest'],
        ['Total assets', 'Slightly lower', 'The ROU asset falls faster'],
        ['Lease liability', 'The same', 'Same payments, same rate']
      ] } },
      { h3: 'What an analyst does about it' },
      { p: 'Comparing a US company that has many operating leases with an IFRS company is not like for like. The IFRS company’s EBITDA will look stronger only because its rent has moved down the page. The usual fix is to treat all leases as borrowing: add the operating lease liability to debt, take the interest part out of the lease cost, and move it to interest expense.' },
      { p: 'For the shop in Year 1 that means adding `6% × 421,236 = $25,274` back to EBIT, giving $225,274, and counting $25,274 as interest. This is not exactly the finance lease figure of $215,753, because the ROU amortisation inside an operating lease ($74,726) is smaller in Year 1. It is close enough to compare companies fairly.' },
      { trap: 'Two facts are easy to mix up. **Operating profit** is higher under finance treatment in every year of a normal lease. **Net income** is lower only in the early years, and is higher in the later ones. "Lower net income throughout the lease" is wrong.' },
      { key: 'Against an operating lease, finance treatment raises EBITDA, EBIT and operating cash flow, lowers early net income and interest coverage, and leaves total cash and total lifetime expense unchanged.' }
    ] },

    { id: 'lessors', h: 'The lessor’s side: selling on credit or renting out', los: [0], blocks: [
      { p: 'Now cross to the other side of the contract. A car maker that "leases" you a car for its whole life has sold it to you on credit. A landlord who rents you a shop for five years has sold nothing: the building is still the landlord’s. Lessor accounting follows exactly that split, and here **both** IFRS and US GAAP lessors must classify each lease.' },
      { h3: 'The lessor’s finance lease: the asset leaves, a receivable arrives' },
      { p: 'The lessor takes the asset off its books and records a **lease receivable** (also called the net investment in the lease). It equals the present value of the lease payments plus the present value of the **residual value**, the amount the asset is expected to be worth when it comes back. Any difference between the receivable and the asset’s old carrying amount is a profit or loss at the start.' },
      { worked: { title: 'Worked example: Kessler leases the oven line to Marigold', setup: 'The oven line cost Kessler $360,000 to make, and that is its carrying amount. Kessler will receive five payments of $100,000 and expects the ovens to be worth $40,000 when they come back at the end of Year 5. The rate is 6%.',
        steps: [
          'Present value of the payments: $421,236, the same as in Marigold’s calculation',
          'Present value of the residual: `40,000 ÷ 1.06⁵ = $29,890`',
          'Lease receivable: `421,236 + 29,890 = $451,127` (from unrounded figures). This equals the fair value of the ovens, which is what makes 6% the rate implicit in the lease',
          'Remove the ovens: $360,000. Profit at the start: `451,127 − 360,000 = $91,127`',
          'Year 1 interest income: `6% × 451,127 = $27,068`',
          'Closing receivable: `451,127 + 27,068 − 100,000 = $378,194` (from unrounded figures)'
        ],
        answer: 'Kessler reports a sale-like profit of $91,127 on day one and $27,068 of interest in Year 1. After five years the receivable has fallen to $40,000, the value of the ovens that come back.' } },
      { table: { caption: 'Kessler’s lease receivable ($)', head: ['Year', 'Opening', 'Interest income at 6%', 'Payment received', 'Closing'], rows: [
        ['1', '451,127', '27,068', '100,000', '378,194'],
        ['2', '378,194', '22,692', '100,000', '300,886'],
        ['3', '300,886', '18,053', '100,000', '218,939'],
        ['4', '218,939', '13,136', '100,000', '132,075'],
        ['5', '132,075', '7,925', '100,000', '40,000']
      ] } },
      { p: 'US GAAP divides lessor finance leases into two kinds. A **sales-type lease** meets any one of the five tests from earlier, and shows the profit at the start as above. A **direct financing lease** fails all five on its own but passes the payments test once a guarantee from an unrelated third party is added, and collection is likely. There, any profit is not taken on day one but spread over the lease within interest income.' },
      { h3: 'The lessor’s operating lease: keep the asset, earn rent' },
      { p: 'The lessor keeps the asset on its balance sheet and goes on depreciating it. Rent is recorded as income, normally evenly over the lease term. Suppose the landlord of Marigold’s shop, Northgate Property, carries the building at $2,000,000 with 40 years of life left and no residual value.' },
      { p: 'Each year Northgate reports rental income of $100,000 and depreciation of `2,000,000 ÷ 40 = $50,000`, so the lease adds $50,000 to profit before other costs. There is no lease receivable for future rents and no profit on day one.' },
      { table: { caption: 'Lessor accounting side by side', head: ['', 'Finance lease', 'Operating lease'], rows: [
        ['Balance sheet', 'Asset removed; lease receivable recorded', 'Asset stays and is depreciated'],
        ['Income statement', 'Profit or loss at the start (if any), then interest income that falls over time', 'Level rental income, less depreciation'],
        ['Cash flow statement', 'Interest part usually operating; principal part operating or investing, depending on the rules and the business', 'All rent received is operating']
      ] } },
      { p: 'The cash flow line for finance leases needs care. Under US GAAP, most lessors put all lease receipts in operating activities, while banks and similar lenders show the principal as investing. Under IFRS the answer depends on whether leasing is part of the company’s main business. If it matters, the notes or the question will say.' },
      { trap: 'The two sides need not mirror each other. Under IFRS, Marigold records an ROU asset for its shop **and** Northgate keeps the building on its own balance sheet. That is not double counting: one owns the building, the other owns a five-year right to use it.' },
      { key: 'In a finance lease the lessor swaps the asset for a receivable and earns interest; in an operating lease it keeps the asset, depreciates it and earns level rent.' }
    ] },

    { id: 'pension-types', h: 'Pensions: who carries the risk', los: [1], blocks: [
      { p: 'A pension is pay that arrives after the work is finished. The accounting follows from one question: **if things go badly, who has to find the extra money?** There are two answers and so two kinds of plan.' },
      { eg: 'A parent can say "I will put 200 a month into an account for your studies, and whatever is there is yours". Or the parent can say "I will pay your fees, whatever they turn out to be". The first promise is about what goes in. The second is about what comes out, and it could cost far more than planned.' },
      { def: ['Defined contribution (DC) plan', 'The employer promises to pay a set amount into a fund in the employee’s name. The pension depends on how the investments perform. Once the contribution is paid, the employer owes nothing more.'] },
      { p: 'The first kind of promise is about what goes in. It is now the usual one for new employees in many countries, because its cost is easy to predict. The second kind is about what comes out, and it is common in older companies and in the public sector.' },
      { def: ['Defined benefit (DB) plan', 'The employer promises a set pension, usually by a formula based on salary and years of service. The employer must provide it whatever happens to investments, wages or life spans.'] },
      { fig: { type: 'sides', title: 'Two promises, two risk bearers', left: ['Defined contribution', ['What goes in is fixed', 'Employee carries investment risk', 'Employee carries the risk of outliving the money', 'No pension obligation on the balance sheet', 'Expense = contribution due']], right: ['Defined benefit', ['What comes out is fixed', 'Employer carries investment risk', 'Employer carries the cost of longer lives', 'Net pension liability or asset on the balance sheet', 'Expense needs estimates decades ahead']] } },
      { h3: 'Accounting for a DC plan' },
      { p: 'It is as simple as wages. The expense is the contribution due for the year. If part of it is unpaid at the year-end, that part is a current liability. The money in the fund belongs to the employees, so it never appears on the company’s balance sheet.' },
      { worked: { title: 'Worked example: Marigold’s DC plan for shop staff', setup: 'Marigold contributes 6% of shop salaries, which were $500,000 in Year 1. By the year-end it had paid $27,500.',
        steps: [
          'Expense: `6% × 500,000 = $30,000`',
          'Cash paid: $27,500, an operating outflow',
          'Accrued liability: `30,000 − 27,500 = $2,500`'
        ],
        answer: 'If the fund loses a third of its value next year, nothing changes for Marigold. The staff bear the loss.' } },
      { h3: 'What a DB promise looks like' },
      { p: 'A typical formula is: a percentage × final salary × years of service. Marigold’s bakers have such a plan, at 1.5%. A baker who has already served 20 years, and whose final salary is expected to be $60,000, has earned a pension of `1.5% × 60,000 × 20 = $18,000` a year for life.' },
      { p: 'To put that on a balance sheet, Marigold must guess when the baker will retire, what the final salary will be, how long the pension will be paid, and which discount rate to use. **Actuaries**, specialists in estimating such things, provide the guesses. The answer is highly sensitive to them.' },
      { worked: { title: 'Worked example: one baker’s pension in today’s money', setup: 'The baker has earned $18,000 a year, will retire in 10 years and is expected to draw the pension for 20 years (taken at each year-end). Value it at 5%, then at 4%.',
        steps: [
          'At 5%, value on the retirement date: N 20, I/Y 5, PMT 18,000, FV 0, compute PV: $224,320',
          'Discount back 10 years: `224,320 ÷ 1.05¹⁰ = $137,713`',
          'At 4%, value on the retirement date: $244,626. Discount back: `244,626 ÷ 1.04¹⁰ = $165,260`',
          'Change: `165,260 ÷ 137,713 − 1 = 20.0%`'
        ],
        answer: 'One percentage point off the discount rate raises the obligation by a fifth. The promise to the baker has not changed at all; only the estimate of its cost today has.' } },
      { p: 'The discount rate is normally based on the yields of high-quality corporate bonds. A **lower** discount rate, **faster** expected salary growth or a **longer** expected life all make the obligation larger.' },
      { trap: 'The discount rate and the obligation move in opposite directions. A company that wants its pension debt to look small has a reason to choose a high discount rate, a low salary growth rate and short lives.' },
      { key: 'A defined contribution plan fixes what goes in and costs the contribution; a defined benefit plan fixes what comes out, so the employer carries the risk and must estimate a long-term obligation.' }
    ] },

    { id: 'funded-status', h: 'Defined benefit plans: the funded status', los: [1, 2], blocks: [
      { p: 'Most companies with a DB plan set money aside in a separate fund, called the **plan assets**. The fund invests, and pays the pensioners. The company’s own balance sheet then needs only one figure: how far short of the promise the fund is.' },
      { def: ['Pension obligation', 'The present value of the benefits employees have earned so far. IFRS calls it the present value of the defined benefit obligation; US GAAP calls it the projected benefit obligation (PBO). Both allow for expected salary growth.'] },
      { formula: 'Funded status = Fair value of plan assets − Pension obligation', name: 'Funded status', vars: [['Fair value of plan assets', 'what the fund’s investments are worth on the balance sheet date'], ['Pension obligation', 'present value of benefits earned to date']], where: 'Negative: the plan is underfunded and the company shows a net pension liability. Positive: it is overfunded and shows a net pension asset.' },
      { p: 'Both IFRS and US GAAP put the funded status on the balance sheet. An overfunded plan’s asset may be capped: IFRS limits it to the amount the company could actually get back, through refunds or lower future contributions. The limit is called the **asset ceiling**.' },
      { h3: 'What moves the two sides during a year' },
      { table: { caption: 'The moving parts', head: ['Item', 'What it is', 'Effect'], rows: [
        ['Service cost', 'Present value of the extra pension earned by this year’s work', 'Obligation up'],
        ['Interest cost', 'Opening obligation × discount rate: the payment dates are a year closer', 'Obligation up'],
        ['Past service cost', 'Change in the value of pensions already earned, because the plan’s terms were changed', 'Obligation up or down'],
        ['Actuarial gains and losses', 'Changes in estimates, such as the discount rate or life spans', 'Obligation up or down'],
        ['Actual return', 'What the investments really earned', 'Assets up or down'],
        ['Employer contributions', 'Cash the company pays into the fund', 'Assets up'],
        ['Benefits paid', 'Pensions paid to retired staff', 'Both down by the same amount']
      ] } },
      { worked: { title: 'Worked example: Marigold’s bakers’ plan in Year 1', setup: 'Opening obligation $500,000 and plan assets $440,000. Discount rate 5%. Service cost $30,000, benefits paid $20,000, actuarial loss $15,000 (people are living longer). Actual return on assets $30,800 (7%). Marigold contributes $35,000. Treat contributions and benefits as paid at the year-end.',
        steps: [
          'Opening funded status: `440,000 − 500,000 = −60,000`, a shortfall',
          'Interest cost: `5% × 500,000 = $25,000`',
          'Closing obligation: `500,000 + 30,000 + 25,000 + 15,000 − 20,000 = $550,000`',
          'Closing plan assets: `440,000 + 30,800 + 35,000 − 20,000 = $485,800`',
          'Closing funded status: `485,800 − 550,000 = **−64,200**`'
        ],
        answer: 'Marigold’s balance sheet shows a net pension liability of $64,200, almost always as a non-current liability. The gross amounts, $550,000 and $485,800, are only in the notes.' } },
      { trap: 'Benefits paid do **not** improve or worsen the funded status. They come out of the assets and reduce the obligation by the same amount. Contributions do improve it.' },
      { key: 'Funded status = plan assets − pension obligation, and that single net figure goes on the balance sheet under both IFRS and US GAAP.' }
    ] },

    { id: 'pension-cost', h: 'Defined benefit cost: what hits profit and what goes to OCI', los: [1], blocks: [
      { p: 'The funded status went from −$60,000 to −$64,200 even though Marigold paid in $35,000. So the plan cost Marigold `64,200 − 60,000 + 35,000 = $39,200` in Year 1. The question is where to report that cost.' },
      { p: 'Part of it is ordinary: people worked and earned pensions. Part of it is noise: share prices jumped and life tables changed. Sending all the noise through profit would make profit swing wildly for reasons unrelated to baking bread. So both rule books send some of the change to **other comprehensive income (OCI)**. That is the place for gains and losses that change equity without passing through net income.' },
      { h3: 'IFRS: three pieces' },
      { list: [
        '**Service cost** (this year’s and past) goes to profit or loss.',
        '**Net interest** goes to profit or loss. It is the discount rate times the opening net liability, as if the shortfall were a loan from the staff. If the plan has a surplus it is income.',
        '**Remeasurements** go to OCI: actuarial gains and losses, plus the difference between the actual return on assets and the return already counted inside net interest. They are never moved to profit later.'
      ] },
      { formula: 'Net interest = Discount rate × (Opening obligation − Opening plan assets)', name: 'Net interest expense (IFRS)', vars: [['Discount rate', 'the rate used to value the obligation']], where: 'This is the same as interest cost on the obligation minus an assumed return on plan assets at the same rate.' },
      { worked: { title: 'Worked example: Marigold’s pension cost under IFRS', setup: 'Use the Year 1 figures from the last section.',
        steps: [
          'Service cost, in profit: $30,000',
          'Net interest, in profit: `5% × (500,000 − 440,000) = $3,000`',
          'Total in profit or loss: `30,000 + 3,000 = **$33,000**`',
          'Return already counted in net interest: `5% × 440,000 = $22,000`. Actual return above that: `30,800 − 22,000 = $8,800`, a gain',
          'Remeasurement in OCI: actuarial loss $15,000 less the $8,800 gain = **$6,200** loss',
          'Check: `33,000 + 6,200 = $39,200`, the total cost found above'
        ],
        answer: 'Profit bears the steady part, $33,000. OCI takes the $6,200 that came from surprises.' } },
      { h3: 'US GAAP: smoother, with more pieces' },
      { p: 'US GAAP puts five things into profit: this year’s **service cost**; **interest cost** on the full obligation; the **expected return** on plan assets, as a deduction; and the gradual **amortisation** of past service costs and of actuarial gains and losses. Past service costs and actuarial gains and losses go to OCI first, and are then fed into profit over later years.' },
      { p: 'The expected return is management’s own long-run assumption, not the discount rate. The gap between the actual and the expected return joins the actuarial gains and losses in OCI.' },
      { worked: { title: 'Worked example: the same plan under US GAAP', setup: 'Marigold expects a 6% return on plan assets. There is nothing to amortise from earlier years.',
        steps: [
          'Expected return: `6% × 440,000 = $26,400`',
          'Cost in profit: `30,000 + 25,000 − 26,400 = **$28,600**`',
          'Return above expectation: `30,800 − 26,400 = $4,400` gain',
          'OCI: `15,000 − 4,400 = **$10,600**` loss, to be amortised in later years if large enough',
          'Check: `28,600 + 10,600 = $39,200`'
        ],
        answer: 'The total is the same $39,200 and so is the balance sheet. Profit is higher under US GAAP here only because the assumed 6% return is higher than the 5% discount rate.' } },
      { table: { caption: 'Defined benefit cost: IFRS and US GAAP', head: ['Piece', 'IFRS', 'US GAAP'], rows: [
        ['Current service cost', 'Profit', 'Profit'],
        ['Past service cost', 'Profit, at once', 'OCI first, then amortised to profit'],
        ['Interest', 'Net interest at the discount rate, in profit', 'Interest cost on the obligation, in profit'],
        ['Return on plan assets', 'Discount rate × assets, inside net interest', 'Expected return, in profit as a deduction'],
        ['Actuarial gains and losses, and return surprises', 'OCI, never recycled', 'OCI first, then amortised to profit (or taken to profit at once if the company chooses)'],
        ['Balance sheet', 'Funded status', 'Funded status']
      ] } },
      { p: '**Recycled** means moved from OCI to the income statement in a later period. US GAAP recycles pension items; IFRS does not.' },
      { p: 'In the cash flow statement, only the $35,000 contribution is cash. It is an operating outflow. The pension cost in profit is not a cash figure, so it is adjusted for when net income is turned into operating cash flow.' },
      { p: 'Some companies also promise **other post-employment benefits**, mainly health care for retired staff. The accounting follows the same pattern as a DB pension. The big practical difference is that these plans usually have little or no money set aside, so almost the whole obligation shows as a liability.' },
      { trap: 'Watch the return on assets. IFRS uses the **discount rate** in profit; US GAAP uses management’s **expected return**. Neither puts the **actual** return in profit. A US company can lift its profit simply by assuming a higher expected return.' },
      { tip: 'This level asks what goes where. How the obligation builds up year by year, how US GAAP amortises old losses and how analysts adjust for it all come at Level II, in the employee compensation chapter.' },
      { key: 'IFRS profit takes service cost and net interest, with surprises left in OCI for good; US GAAP profit takes service cost, interest cost less expected return, and a slow release of past items from OCI.' }
    ] },

    { id: 'share-grants', h: 'Share-based pay: giving employees shares', los: [1], blocks: [
      { p: 'A young company offers an engineer a lower salary plus some shares. It keeps its cash, the engineer now cares about the share price, and leaving early means losing the shares. That is **share-based compensation** (also called stock-based compensation) in one line: pay in shares, or in cash whose size depends on the share price.' },
      { p: 'Because no cash leaves, it is tempting to think it is free. It is not. If a shop owner pays a manager with a tenth of the shop, the owner’s slice has shrunk by a tenth. Existing shareholders pay through **dilution**: each of their shares is a smaller part of the company.' },
      { h3: 'The dates that matter' },
      { fig: { type: 'flow', title: 'The life of a share award', steps: [['Grant date', 'Terms agreed; fair value measured and fixed'], ['Service period', 'Employee works; the cost is expensed bit by bit'], ['Vesting date', 'Conditions met; the award now belongs to the employee'], ['Exercise date', 'Options only: employee pays the exercise price and receives shares'], ['Expiry date', 'Options only: any unused options end']] } },
      { p: 'An award **vests** when the employee has met its conditions and can no longer lose it by leaving. The most common condition is simply staying for a few years. Others are results, such as reaching a profit target. Such awards are called **performance shares**.' },
      { p: 'The rule, under both IFRS and US GAAP: measure the award at its **fair value on the grant date**, and expense it over the **service period**, which is normally the time from grant to vesting. If there is no vesting condition, the whole amount is expensed at once, because it pays for work already done.' },
      { formula: 'Yearly expense = (Number of awards expected to vest × Grant-date fair value) ÷ Vesting period', name: 'Share-based compensation expense', vars: [['Grant-date fair value', 'per share: the market price; per option: a model value'], ['Vesting period', 'years of service required']] },
      { worked: { title: 'Worked example: Marigold grants restricted shares', setup: 'On the first day of Year 1 Marigold grants its managers 4,000 shares that vest if they stay for 3 years. The share price is $15. Everyone is expected to stay.',
        steps: [
          'Total fair value: `4,000 × $15 = $60,000`',
          'Expense each year: `60,000 ÷ 3 = $20,000`',
          'Each year: compensation expense up $20,000 and share-based compensation reserve, part of equity, up $20,000',
          'Suppose the price drops to $9 by the end of Year 2. The Year 2 expense is still $20,000'
        ],
        answer: 'The cost is locked in on the grant date. What happens to the share price later is the managers’ gain or loss, and does not change Marigold’s expense.' } },
      { p: 'If some people are expected to leave before vesting, only the awards expected to vest are expensed, and the total is corrected as that estimate changes. If Marigold expected 3,600 of the shares to vest, Year 1’s expense would be `3,600 × 15 ÷ 3 = $18,000`. The number of awards is updated; the $15 value never is. US GAAP also lets a company skip the estimate and adjust when people actually leave.' },
      { h3: 'What happens to the three statements' },
      { list: [
        '**Income statement.** The expense sits with the other pay of the same people: in cost of sales, selling and administrative costs, or research. It lowers net income.',
        '**Balance sheet.** Retained earnings fall by the expense and the share-based compensation reserve (or additional paid-in capital) rises by the same amount. Total equity is unchanged, and there is no liability.',
        '**Cash flow statement.** No cash moved, so the expense is added back to net income in operating cash flow.'
      ] },
      { trap: 'Share-based pay lowers net income but leaves **total equity unchanged** (ignoring tax). A choice saying "equity falls by the expense" has forgotten the matching increase in the reserve.' },
      { key: 'Share awards are measured once, at grant-date fair value, and expensed over the vesting period; the expense lowers profit, uses no cash and leaves total equity the same.' }
    ] },

    { id: 'share-options', h: 'Employee share options, dilution and cash-settled awards', los: [1], blocks: [
      { p: 'An **employee share option** is the right, not the duty, to buy a share from the company at a fixed price, the **exercise price** (or strike price). It is like a voucher that says "buy one share for $15 at any time in the next ten years". If shares trade at $25 the voucher is worth using. If they trade at $12 it goes in the bin. Holders gain from a rise and lose nothing from a fall.' },
      { h3: 'Measuring an option' },
      { p: 'A share has a market price; an employee option does not, because it cannot be sold. Its fair value on the grant date has to come from an **option pricing model**, such as Black-Scholes-Merton or a binomial tree. You are not asked to run the model here, but you should know its inputs and which way each one pushes.' },
      { table: { caption: 'What drives the fair value of an option, and so the expense', head: ['Input', 'If it is higher, the option’s value is'], rows: [
        ['Share price at grant', 'Higher'],
        ['Exercise price', 'Lower'],
        ['Expected volatility of the share price', 'Higher'],
        ['Expected life of the option', 'Generally higher'],
        ['Expected dividends', 'Lower: option holders do not receive them'],
        ['Risk-free interest rate', 'Higher']
      ] } },
      { p: 'Volatility, life and dividends are management’s estimates. A company that assumes low volatility reports a smaller expense, so an analyst compares these assumptions with those of similar companies and with the share’s own history.' },
      { worked: { title: 'Worked example: Marigold’s option grant from start to finish', setup: 'On the first day of Year 1 Marigold also grants 10,000 options with an exercise price of $15, the share price that day. They vest after 3 years. A model values each at $4.20. Everyone stays. In Year 5, with the share price at $25, all are exercised.',
        steps: [
          'Total fair value: `10,000 × $4.20 = $42,000`',
          'Expense in Years 1, 2 and 3: `42,000 ÷ 3 = $14,000` a year, with the reserve in equity rising by the same amount',
          'Year 4: no expense. The options have vested',
          'Exercise in Year 5: cash received `10,000 × $15 = $150,000`, a **financing** inflow',
          'Share capital and paid-in capital rise by `150,000 + 42,000 = $192,000`: the new cash plus the reserve moved across',
          'No expense in Year 5, even though employees receive shares worth `10,000 × 25 = $250,000` for $150,000'
        ],
        answer: 'The accounts show a total cost of $42,000. The employees’ actual gain was $100,000. Whatever the gap turns out to be, it never passes through profit; it falls on the other shareholders through dilution.' } },
      { p: 'If the share price had stayed below $15 and the options had expired unused, the $42,000 of expense would not be reversed. The company received the employees’ work, and the options had value when they were given.' },
      { h3: 'Dilution and earnings per share' },
      { p: 'You met **diluted earnings per share** in the income statement chapter. For options it uses the treasury stock method: assume all in-the-money options are exercised, and that the cash received buys back shares at the average market price. Only the difference counts as new shares.' },
      { worked: { title: 'Worked example: Marigold’s diluted EPS in Year 4', setup: 'Net income is $120,000 and 100,000 shares are outstanding. The 10,000 options have vested and are not yet exercised. The average share price is $25.',
        steps: [
          'Basic EPS: `120,000 ÷ 100,000 = $1.20`',
          'Cash if exercised: `10,000 × 15 = $150,000`',
          'Shares that cash could buy back: `150,000 ÷ 25 = 6,000`',
          'Net new shares: `10,000 − 6,000 = 4,000`',
          'Diluted EPS: `120,000 ÷ 104,000 = $1.15`'
        ],
        answer: 'The options take about 5 cents off each share’s earnings. So share-based pay touches EPS twice: the expense lowers the profit on top, and the extra shares raise the number underneath.' } },
      { p: 'Many companies buy back their own shares to cancel the dilution. That uses real cash, shown as a financing outflow. The add-back in operating cash flow then flatters the picture: the company is in effect paying staff in cash, but the cash leaves through the financing section.' },
      { h3: 'Awards settled in cash' },
      { p: 'Some awards pay cash equal to the rise in the share price. The best known are **share appreciation rights (SARs)**. The company will hand over cash, so it records a **liability**, not equity, and measures it again at fair value at each reporting date until it is paid.' },
      { worked: { title: 'Worked example: 2,000 cash-settled SARs', setup: 'The rights vest over 3 years and are paid out at the end of Year 3. Fair value per right is $4 at the end of Year 1, $7 at the end of Year 2 and $6 when settled.',
        steps: [
          'End of Year 1 liability: `2,000 × 4 × 1 ÷ 3 = $2,667`. Expense $2,667',
          'End of Year 2 liability: `2,000 × 7 × 2 ÷ 3 = $9,333`. Expense `9,333 − 2,667 = $6,667` (from unrounded figures)',
          'End of Year 3 liability: `2,000 × 6 = $12,000`. Expense `12,000 − 9,333 = $2,667`, and then $12,000 of cash is paid'
        ],
        answer: 'Total expense is $12,000, exactly the cash paid. Unlike shares and options, the cost follows the share price all the way.' } },
      { trap: 'Equity-settled awards (shares and options) are fixed at the **grant date**. Cash-settled awards are **remeasured** every period. The words "settled in cash" change both the balance sheet side and the measurement.' },
      { key: 'Options are expensed at a model-based grant-date value over the vesting period and dilute shareholders on exercise; cash-settled awards are liabilities remeasured until they are paid.' }
    ] },

    { id: 'presentation', h: 'Reading the balance sheet: how these items are presented', los: [2], blocks: [
      { p: 'Open a real annual report and the numbers from this chapter are scattered. Some have their own line, some are buried inside another, and one (the pension obligation) appears only as a net figure. This section puts them on a page together.' },
      { p: 'Here is the liabilities side of Marigold’s balance sheet at the end of Year 1, now with **both** leases, the pension plan and the loan. It reports under IFRS, so both leases are treated alike.' },
      { table: { caption: 'Marigold Bakeries: liabilities at the end of Year 1, IFRS ($)', head: ['Non-current liabilities', '', 'Current liabilities', ''], rows: [
        ['Bank loan', '700,000', 'Bank loan due within one year', '100,000'],
        ['Lease liabilities', '534,602', 'Lease liabilities due within one year', '158,419'],
        ['Net pension liability', '64,200', 'Accrued pension contributions (DC plan)', '2,500'],
        ['Deferred tax liabilities', '45,000', 'Trade and other payables', '188,300'],
        ['**Total**', '**1,343,802**', '**Total**', '**449,219**']
      ] } },
      { h3: 'Splitting current from non-current' },
      { p: 'The part of a long-term debt that falls due within twelve months moves up to current liabilities. For a loan that is easy: read off next year’s repayment. For a lease, remember that next year’s payment is part interest, and that interest has not been incurred yet.' },
      { worked: { title: 'Worked example: the current part of a lease liability', setup: 'Each lease owes $346,511 at the end of Year 1. The Year 2 payment is $100,000.',
        steps: [
          'Interest that will build up in Year 2: `6% × 346,511 = $20,791`',
          'Current part, the principal to be paid in Year 2: `100,000 − 20,791 = $79,209`',
          'Non-current part: `346,511 − 79,209 = $267,301` (from unrounded figures), which is the balance at the end of Year 2',
          'For two such leases: current `2 × 79,209 = $158,419` (from unrounded figures), non-current `2 × 267,301 = $534,602`'
        ],
        answer: 'The current part is next year’s **principal**, not next year’s payment.' } },
      { p: 'One event can move a whole loan into current liabilities. Loan contracts contain **covenants**, promises such as keeping debt below a set multiple of EBITDA. If a company breaks one by the balance sheet date and the lender gains the right to demand its money, the debt is generally shown as current, even if its stated maturity is years away.' },
      { h3: 'Where each item sits' },
      { table: { caption: 'Presentation at a glance', head: ['Item', 'Balance sheet', 'Income statement', 'Cash flow statement'], rows: [
        ['Bonds and loans', 'Amortised cost, split current and non-current', 'Interest expense', 'Borrowing and repayment in financing'],
        ['Leases: IFRS, US finance', 'ROU asset and lease liability', 'Amortisation, and interest', 'Principal in financing'],
        ['Leases: US operating', 'ROU asset and lease liability, kept apart from finance leases', 'One lease cost in operating expenses', 'All in operating'],
        ['DC pension', 'Only unpaid contributions', 'Contribution due', 'Contributions in operating'],
        ['DB pension', 'Net liability or asset', 'Service cost and interest items; surprises in OCI', 'Contributions in operating'],
        ['Shares and options', 'Equity', 'Within the staff cost lines', 'Added back in operating; exercise cash in financing'],
        ['Cash-settled awards', 'Liability', 'Within the staff cost lines', 'Payment in operating']
      ] } },
      { p: 'Under IFRS, ROU assets and lease liabilities are either shown on their own lines or included with similar items, and the notes then say which lines hold them. Under US GAAP, finance and operating lease balances may not be merged in the same line, so the notes always let you separate them. For DB plans, US GAAP keeps service cost with other pay in operating profit and shows the other pension pieces outside it.' },
      { worked: { title: 'Worked example: how much does Marigold really owe?', setup: 'A quick reader sees a "bank loan" and stops there. Build the fuller figure for lenders’ claims.',
        steps: [
          'Bank loan: `700,000 + 100,000 = $800,000`',
          'Lease liabilities: `534,602 + 158,419 = $693,021`',
          'Debt including leases: `800,000 + 693,021 = **$1,493,021**`',
          'Many analysts also count an underfunded pension: `1,493,021 + 64,200 = **$1,557,221**`'
        ],
        answer: 'Debt is nearly twice what the loan line suggests. Which definition to use depends on the question, but use the same one for every company you compare.' } },
      { trap: 'If a question gives lease **payments** due next year and asks for the current lease liability, do not copy the payment across. Take off the interest first.' },
      { key: 'Long-term liabilities are split by due date, the current part of a lease is next year’s principal only, and a full view of debt adds leases and often the pension deficit to loans and bonds.' }
    ] },

    { id: 'disclosures', h: 'Reading the notes: what must be disclosed', los: [2], blocks: [
      { p: 'The balance sheet tells you how much. The notes tell you **when, at what rate, and on whose guess**. For long-term liabilities those three questions matter more than the total: a company with modest debt that all falls due next spring may be in more danger than one with twice as much spread over fifteen years.' },
      { h3: 'Bonds and loans' },
      { list: [
        '**Terms**: interest rates, whether fixed or floating, currencies and maturity dates.',
        '**Maturity schedule**: how much falls due in each coming year. US GAAP asks for each of the next five years.',
        '**Security and covenants**: assets pledged as **collateral** (property the lender can take if it is not repaid) and limits the company must respect.',
        '**Fair value**, so you can see how far the market value has moved from amortised cost.',
        '**Unused credit lines**, a sign of how much emergency cash is available.'
      ] },
      { p: 'Management’s own discussion, outside the audited statements, often adds the debt plan: what will be refinanced, and how.' },
      { h3: 'Leases' },
      { list: [
        '**Lessees, both rule books**: a general description of the leases, the cost split by type (including short-term and variable costs), total cash paid, new ROU assets obtained, and a maturity analysis of undiscounted payments.',
        '**IFRS** adds ROU amortisation and carrying amounts for each class of asset, such as buildings and vehicles.',
        '**US GAAP** adds the weighted average remaining term and the weighted average discount rate, separately for finance and operating leases.',
        '**Lessors**: lease income by type, a maturity analysis of payments to be received, and how they manage the risk in the residual values.'
      ] },
      { worked: { title: 'Worked example: tying the lease maturity table to the balance sheet', setup: 'Marigold’s note at the end of Year 1 shows payments of $200,000 (both leases) in each of the next four years.',
        steps: [
          'Undiscounted payments: `4 × 200,000 = $800,000`',
          'Lease liabilities on the balance sheet: $693,021',
          'Difference, often labelled "imputed interest": `800,000 − 693,021 = $106,979`'
        ],
        answer: 'The $106,979 is interest that will be expensed over the next four years. The payment schedule shows cash needs; the balance sheet shows present value. Both are right, and they answer different questions.' } },
      { trap: 'Maturity tables are **undiscounted**. Do not add their total to debt as if it were the liability. Use the balance sheet figure for leverage, and the table for liquidity.' },
      { h3: 'Defined benefit pensions' },
      { list: [
        '**Reconciliations**: the opening to closing movement in the obligation and in the plan assets, like the one we built for Marigold.',
        '**The pieces of cost**: what went to profit and what went to OCI.',
        '**Assumptions**: the discount rate, salary growth and, for US GAAP, the expected return on assets. IFRS also asks for a sensitivity analysis showing how the obligation would change if key assumptions changed.',
        '**Plan assets by type**: shares, bonds, property and so on.',
        '**Future cash**: expected contributions and expected benefit payments.'
      ] },
      { p: 'For defined contribution plans there is little to say, so the note is short: a description of the plan and the expense for the year.' },
      { h3: 'Share-based compensation' },
      { list: [
        '**The plans**: who receives awards, the vesting conditions, and the longest life of the options.',
        '**A roll-forward** of the number of awards and their weighted average exercise price: outstanding at the start, granted, exercised, forfeited, expired, outstanding at the end, and how many can be exercised now.',
        '**Fair values and method**: the model used and its inputs, such as volatility and expected life.',
        '**Total expense** for the year. US GAAP also asks for the cost not yet expensed and the average time over which it will be.'
      ] },
      { worked: { title: 'Worked example: the expense still to come', setup: 'At the end of Year 1 Marigold has expensed one year of the $60,000 share grant and one year of the $42,000 option grant.',
        steps: [
          'Shares: `60,000 − 20,000 = $40,000` not yet expensed',
          'Options: `42,000 − 14,000 = $28,000` not yet expensed',
          'Total: `40,000 + 28,000 = **$68,000**`, over the 2 years that remain'
        ],
        answer: 'Even if Marigold grants nothing new, $34,000 a year of expense is already on its way. This is one of the few forecasts the notes hand you ready made.' } },
      { table: { caption: 'The analyst’s question and the note that answers it', head: ['Question', 'Where to look'], rows: [
        ['Can it repay what falls due in the next two years?', 'Debt and lease maturity schedules; unused credit lines'],
        ['Is it close to breaking a promise to its lenders?', 'Covenants in the debt note'],
        ['Is rent being hidden from debt?', 'Variable and short-term lease cost'],
        ['Is the pension deficit understated?', 'Discount rate and salary assumptions, compared with peers'],
        ['How much more dilution is coming?', 'Options outstanding, exercise prices, unvested awards'],
        ['Is the option expense too low?', 'Volatility and expected life assumptions']
      ] } },
      { key: 'The notes give the timing (maturity schedules), the terms (rates, security, covenants) and the assumptions (discount rates, returns, volatility) behind every long-term liability and share award.' }
    ] }
  ],
  recap: [
    'Most long-term liabilities are present values: they grow by interest and shrink by payments, and the discount rate is fixed at the start for bonds and leases.',
    'Bond interest expense is the opening carrying amount times the market rate at issue; discount bonds are carried up to face value and premium bonds down.',
    'A contract contains a lease when the customer controls the use of a specific asset, and gets almost all its benefits, for a period of time.',
    'IFRS lessees use one method for all leases; US GAAP lessees, and lessors under both rule books, must classify each lease as finance or operating.',
    'Under US GAAP any one of five tests makes a lease a finance lease: ownership passes, a purchase option will be used, major part of the life, substantially all of the value, or a specialised asset.',
    'On day one the lessee records a liability equal to the present value of the remaining payments and a right-of-use asset; payments based on sales or usage are left out.',
    'IFRS and finance leases show amortisation plus interest, so the expense is front-loaded and the principal is a financing outflow.',
    'A US GAAP operating lease shows one level cost in operating expenses and all cash in operating activities, with the same liability on the balance sheet.',
    'A lessor in a finance lease swaps the asset for a receivable and earns interest; in an operating lease it keeps and depreciates the asset and earns rent.',
    'Defined contribution plans cost the contribution and leave the risk with employees; defined benefit plans leave the risk with the employer.',
    'Funded status is plan assets minus the pension obligation, and a lower discount rate makes the obligation larger.',
    'IFRS sends pension surprises to OCI and leaves them there; US GAAP feeds them into profit slowly and uses management’s expected return on assets.',
    'Shares and options are measured at grant-date fair value and expensed over vesting: lower profit, no cash, unchanged total equity, more shares later. Cash-settled awards are remeasured liabilities.',
    'The notes supply what the balance sheet cannot: maturity schedules, rates, covenants, pension assumptions and the option roll-forward.'
  ],
  formulas: [
    ['How a present value liability moves', 'Closing liability = Opening liability + Interest − Payment'],
    ['Effective interest expense', 'Interest expense = Opening carrying amount × Market rate at issue'],
    ['Lease liability at the start (equal year-end payments)', 'Lease liability = PMT × (1 − (1 + r)^(−n)) ÷ r'],
    ['Right-of-use asset at the start', 'ROU asset = Lease liability + Payments made at or before the start + Initial direct costs − Incentives received'],
    ['Principal part of a lease payment', 'Principal = Payment − Opening liability × r'],
    ['ROU amortisation, finance lease or IFRS', 'Yearly amortisation = ROU asset ÷ Lease term'],
    ['ROU amortisation, US GAAP operating lease', 'ROU asset amortisation = Straight-line lease cost − Interest on the lease liability'],
    ['Funded status', 'Funded status = Fair value of plan assets − Pension obligation'],
    ['Net interest (IFRS pension)', 'Net interest = Discount rate × (Opening obligation − Opening plan assets)'],
    ['Share-based compensation expense', 'Yearly expense = (Number of awards expected to vest × Grant-date fair value) ÷ Vesting period'],
    ['Net new shares, treasury stock method', 'Net new shares = Options − (Options × Exercise price) ÷ Average share price']
  ],
  glossary: [
    ['Amortised cost', 'The issue proceeds of a debt, adjusted each year so that it reaches face value at maturity.'],
    ['Effective interest method', 'Charging interest as the opening carrying amount times the market rate at issue.'],
    ['Lessee', 'The party that uses the asset and makes the lease payments.'],
    ['Lessor', 'The party that owns the asset and receives the lease payments.'],
    ['Finance lease', 'A lease that transfers substantially all the risks and rewards of ownership to the lessee.'],
    ['Operating lease', 'Any lease that is not a finance lease; in substance a rental.'],
    ['Right-of-use (ROU) asset', 'The lessee’s recorded right to use the leased asset during the lease term.'],
    ['Rate implicit in the lease', 'The rate at which the present value of the payments and the residual value equals the asset’s fair value.'],
    ['Incremental borrowing rate', 'The rate the lessee would pay to borrow a similar amount for a similar term with similar security.'],
    ['Residual value', 'What the leased asset is expected to be worth at the end of the lease.'],
    ['Lease receivable', 'The lessor’s asset in a finance lease: the present value of the payments and the residual value.'],
    ['Defined contribution plan', 'A pension plan in which the employer’s promise ends with the contribution it pays in.'],
    ['Defined benefit plan', 'A pension plan in which the employer promises the pension itself.'],
    ['Pension obligation', 'The present value of pension benefits earned to date.'],
    ['Funded status', 'Fair value of plan assets minus the pension obligation.'],
    ['Service cost', 'The present value of pension benefits earned by employees’ work in the current year.'],
    ['Actuarial gain or loss', 'A change in the pension obligation caused by new or corrected estimates.'],
    ['Other comprehensive income (OCI)', 'Gains and losses that change equity without passing through net income.'],
    ['Vesting', 'Meeting the conditions after which an award can no longer be lost.'],
    ['Grant date', 'The day the terms of an award are agreed, when its fair value is measured.'],
    ['Exercise price', 'The fixed price at which an option holder may buy a share.'],
    ['Share appreciation right (SAR)', 'An award that pays the rise in the share price, often in cash.'],
    ['Covenant', 'A promise in a loan contract that the borrower must keep, such as a limit on debt.']
  ],
  checks: [
    ['40000*(1-1.05**-3)/0.05 + 1e6/1.05**3', '972,768'], ['1e6 - (40000*(1-1.05**-3)/0.05 + 1e6/1.05**3)', '27,232'],
    ['0.05*(40000*(1-1.05**-3)/0.05 + 1e6/1.05**3)', '48,638'], ['40000/1.05 + 1040000/1.05**2', '981,406'],
    ['981406-972768', '8,638'], ['1040000/1.05', '990,476'], ['0.05*(40000/1.05 + 1040000/1.05**2)', '49,070'], ['0.05*1040000/1.05', '49,524'],
    ['1e6-1040000/1.05', '9,524'], ['1040000/1.05-(40000/1.05 + 1040000/1.05**2)', '9,070'],
    ['100*5/8', '62.5%'], ['421236/451127*100', '93.4%'], ['5/40*100', '12.5%'], ['421236/2e6*100', '21.1%'],
    ['1e5/1.06', '94,340'], ['1e5/1.06**2', '89,000'], ['1e5/1.06**3', '83,962'], ['1e5/1.06**4', '79,209'], ['1e5/1.06**5', '74,726'],
    ['1e5*(1-1.06**-5)/0.06', '421,236'], ['5e5-1e5*(1-1.06**-5)/0.06', '78,764'], ['94340+89000+83962+79209+74726', '421,237'],
    ['421236+8000-3000', '426,236'], ['1e5*(1-1.06**-4)/0.06', '346,511'], ['1e5+1e5*(1-1.06**-4)/0.06', '446,511'],
    ['1e5*(1-1.06**-5)', '25,274'], ['1e5*(1-1.06**-4)', '20,791'], ['1e5*(1-1.06**-3)', '16,038'], ['1e5*(1-1.06**-2)', '11,000'], ['1e5*(1-1.06**-1)', '5,660'],
    ['1e5*(1-1.06**-3)/0.06', '267,301'], ['1e5*(1-1.06**-2)/0.06', '183,339'],
    ['1e5*(1-1.06**-5)/0.06/5', '84,247'], ['1e5*(1-1.06**-5)/0.06*0.8', '336,989'], ['1e5*(1-1.06**-5)/0.06*0.6', '252,742'], ['1e5*(1-1.06**-5)/0.06*0.4', '168,495'],
    ['1e5*(1-1.06**-5)/0.3+1e5*(1-1.06**-5)', '109,521'], ['1e5*(1-1.06**-5)/0.3+1e5*(1-1.06**-4)', '105,038'], ['1e5*(1-1.06**-5)/0.3+1e5*(1-1.06**-3)', '100,285'],
    ['1e5*(1-1.06**-5)/0.3+1e5*(1-1.06**-2)', '95,248'], ['1e5*(1-1.06**-5)/0.3+1e5*(1-1.06**-1)', '89,908'],
    ['90000+95000+100000+105000+110000', '500,000'],
    ['2e6-1.55e6-150000-84247', '215,753'], ['2e6-1.55e6-1e5-150000', '200,000'], ['215753-40000-25274', '150,479'], ['40000+25274', '65,274'],
    ['450/20', '22.5%'], ['350/20', '17.5%'], ['215753/65274', '3.31'], ['200000/40000', '5.00'], ['450000-65274', '384,726'], ['450000-1e5-40000', '310,000'],
    ['1400000-109521', '1,290,479'], ['(8e5+346511)/1290479', '0.888'], ['(8e5+346511)/1.3e6', '0.882'], ['8e5/1.3e6', '0.615'], ['200000+25274', '225,274'],
    ['40000/1.06**5', '29,890'], ['1e5*(1-1.06**-5)/0.06+40000/1.06**5', '451,127'], ['1e5*(1-1.06**-5)/0.06+40000/1.06**5-360000', '91,127'],
    ['0.06*(1e5*(1-1.06**-5)/0.06+40000/1.06**5)', '27,068'], ['1e5*(1-1.06**-4)/0.06+40000/1.06**4', '378,194'], ['1e5*(1-1.06**-3)/0.06+40000/1.06**3', '300,886'],
    ['1e5*(1-1.06**-2)/0.06+40000/1.06**2', '218,939'], ['140000/1.06', '132,075'], ['0.06*378194.3', '22,692'], ['0.06*300886', '18,053'], ['0.06*218939.1', '13,136'], ['0.06*132075.5', '7,925'],
    ['2e6/40', '50,000'], ['0.06*500000', '30,000'], ['30000-27500', '2,500'], ['0.015*60000*20', '18,000'],
    ['18000*(1-1.05**-20)/0.05', '224,320'], ['18000*(1-1.05**-20)/0.05/1.05**10', '137,713'], ['18000*(1-1.04**-20)/0.04', '244,626'], ['18000*(1-1.04**-20)/0.04/1.04**10', '165,260'], ['(165260/137713-1)*100', '20.0%'],
    ['440000-500000', '−60,000'], ['500000+30000+0.05*500000+15000-20000', '550,000'], ['440000*1.07+35000-20000', '485,800'], ['0.07*440000', '30,800'], ['485800-550000', '−64,200'],
    ['64200-60000+35000', '39,200'], ['0.05*60000', '3,000'], ['30000+3000', '33,000'], ['30800-22000', '8,800'], ['15000-8800', '6,200'], ['0.06*440000', '26,400'], ['30000+25000-26400', '28,600'], ['30800-26400', '4,400'], ['15000-4400', '10,600'], ['28600+10600', '39,200'],
    ['4000*15', '60,000'], ['4000*15/3', '20,000'], ['3600*15/3', '18,000'], 
    ['10000*4.2', '42,000'], ['10000*4.2/3', '14,000'], ['10000*15+42000', '192,000'], ['10000*(25-15)', '100,000'], ['120000/100000', '1.20'], ['150000/25', '6,000'], ['120000/(100000+10000-6000)', '1.15'],
    ['2000*4/3', '2,667'], ['2000*7*2/3', '9,333'], ['2000*7*2/3-2000*4/3', '6,667'], ['12000-28000/3', '2,667'],
    ['2*(1e5-1e5*(1-1.06**-4))', '158,419'], ['2*267301', '534,602'], ['700000+534602+64200+45000', '1,343,802'], ['100000+158419+2500+188300', '449,219'],
    ['534602+158419', '693,021'], ['800000+693021', '1,493,021'], ['1493021+64200', '1,557,221'], ['800000-693021', '106,979'],
    ['60000-20000+42000-14000', '68,000'], ['68000/2', '34,000']
  ]
});
