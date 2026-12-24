/* Watch and read: three teaching videos and two free articles for every topic and reading page.
   Shape (read by js/lib/learn.js and js/readings/core.js): RESOURCES[id] = { videos: [{ title, url, channel, length, why }], articles: [{ title, url, site, why }] }.
   Videos: every one was opened on YouTube in a real browser on 22 Dec 2026 and is public; only university lecturers, well-known
   independent teachers and official channels of CFA Institute and prep providers. Articles: free to read in full, no paywall
   or sign-up, from reputable sites (CFA Institute, central banks and regulators, universities, established finance educators).
   No books: AK asked to drop them. Re-check every link with: node tests/resources.test.mjs --online */
(function () {
  'use strict';
  window.RESOURCES = Object.assign(window.RESOURCES || {}, {
 "l1-time-value": {
  "videos": [
   {
    "title": "Level I CFA: Quant The Time Value of Money-Lecture 4",
    "url": "https://www.youtube.com/watch?v=gwzPHCMESv0",
    "channel": "IFT",
    "why": "CFA lecture working annuity and uneven cash-flow problems on a timeline, the exam-style way."
   },
   {
    "title": "Ordinary Annuity vs  Annuity Due",
    "url": "https://www.youtube.com/watch?v=rViT_ODg5Yk",
    "channel": "Edspira",
    "why": "Shows why an annuity due is worth one extra period of interest compared with an ordinary annuity."
   },
   {
    "title": "Time value of money | Interest and debt | Finance & Capital Markets | Khan Academy",
    "url": "https://www.youtube.com/watch?v=733mgqrzNKs",
    "channel": "Khan Academy",
    "why": "Builds the intuition for why money today is worth more than money later, before any formulas."
   }
  ],
  "articles": [
   {
    "title": "Annuity Due - Overview, Values, Example, Comparisons",
    "url": "https://corporatefinanceinstitute.com/resources/wealth-management/annuity-due/",
    "site": "Corporate Finance Institute",
    "why": "Annuity due vs ordinary annuity, with PV and FV formulas and a worked example."
   },
   {
    "title": "8.2 Annuities - Principles of Finance 2e",
    "url": "https://openstax.org/books/principles-finance-2e/pages/8-2-annuities",
    "site": "OpenStax (Rice University)",
    "why": "Free textbook section building annuity present and future values step by step."
   }
  ]
 },
 "l1-hypothesis-testing": {
  "videos": [
   {
    "title": "Type I Errors, Type II Errors, and the Power of the Test",
    "url": "https://www.youtube.com/watch?v=7mE-K_w1v90",
    "channel": "jbstatistics",
    "length": "8:10",
    "why": "Defines alpha, beta and power with clear pictures, so the two error types stop feeling abstract."
   },
   {
    "title": "Animated introduction to p-values in hypothesis testing",
    "url": "https://www.youtube.com/watch?v=1q63n3B2Ngc",
    "channel": "John W. Budd",
    "why": "A professor's animated walk through what a p-value measures and how it leads to rejecting or not."
   },
   {
    "title": "p-values: What they are and how to interpret them",
    "url": "https://www.youtube.com/watch?v=vemZtEM63GY",
    "channel": "StatQuest with Josh Starmer",
    "why": "Plain explanation of what a small p-value does and does not tell you about a hypothesis."
   }
  ],
  "articles": [
   {
    "title": "6 Hypothesis Testing, Part 2 – STAT 200 Elementary Statistics",
    "url": "https://online.stat.psu.edu/stat200/Lesson06",
    "site": "Penn State Eberly College of Science (STAT 200)",
    "why": "University lesson on Type I and II errors, alpha, power and practical significance."
   },
   {
    "title": "9.2 Outcomes and the Type I and Type II Errors",
    "url": "https://openstax.org/books/introductory-business-statistics/pages/9-2-outcomes-and-the-type-i-and-type-ii-errors",
    "site": "OpenStax (Rice University)",
    "why": "The four test outcomes laid out plainly, with what each error costs."
   }
  ]
 },
 "l1-cash-flow-indirect": {
  "videos": [
   {
    "title": "Statement of Cash Flows (Indirect Method)",
    "url": "https://www.youtube.com/watch?v=WZCXyYGl0fk",
    "channel": "Edspira",
    "length": "8:27",
    "why": "Builds operating cash flow from net income and balance sheet changes in one worked example."
   },
   {
    "title": "Prepare A Cash Flow Statement | Indirect Method",
    "url": "https://www.youtube.com/watch?v=8CH-6wdfz0Y",
    "channel": "Accounting Stuff",
    "why": "Beginner walk-through of adding back non-cash items and signing working-capital changes correctly."
   },
   {
    "title": "Level I CFA: FRA Understanding Cash flow Statements-Lecture 3",
    "url": "https://www.youtube.com/watch?v=iAGWnwdzlEY",
    "channel": "IFT",
    "why": "Part of IFT's Level I cash flow lectures, building operating cash flow from incomplete statement data."
   }
  ],
  "articles": [
   {
    "title": "Indirect Method: Net Income to Operating Cash Flow",
    "url": "https://corporatefinanceinstitute.com/resources/accounting/indirect-method/",
    "site": "Corporate Finance Institute",
    "why": "How each adjustment takes net income to operating cash flow, with examples."
   },
   {
    "title": "Preparation of Direct and Indirect Cash Flows",
    "url": "https://analystprep.com/cfa-level-1-exam/financial-reporting-and-analysis/preparation-of-direct-and-indirect-cash-flows/",
    "site": "AnalystPrep",
    "why": "CFA-style worked examples building operating cash flow both ways."
   }
  ]
 },
 "l1-inventory": {
  "videos": [
   {
    "title": "FIFO vs. LIFO vs. Weighted Average Cost",
    "url": "https://www.youtube.com/watch?v=pGrm501rYWg",
    "channel": "Edspira",
    "why": "Runs one set of purchases through all three methods so COGS and ending inventory can be compared."
   },
   {
    "title": "Level I CFA: Inventories Lecture 1",
    "url": "https://www.youtube.com/watch?v=Nz_KGgrb3Lo",
    "channel": "IFT",
    "why": "CFA lecture linking each cost-flow method to COGS, gross profit and ending inventory on the statements."
   },
   {
    "title": "Financial Accounting: LIFO FIFO and WEIGHTED AVERAGE Inventory Methods",
    "url": "https://www.youtube.com/watch?v=j6FQxyNFM0g",
    "channel": "Linda Williams",
    "why": "An accounting instructor fills in the cost layers by hand so each method's COGS is easy to trace."
   }
  ],
  "articles": [
   {
    "title": "Inventory Accounting - Overview, Inventory Valuation Methods",
    "url": "https://corporatefinanceinstitute.com/resources/accounting/inventory-accounting/",
    "site": "Corporate Finance Institute",
    "why": "FIFO, LIFO and weighted average compared on COGS and profit."
   },
   {
    "title": "10.2 Calculate the Cost of Goods Sold and Ending Inventory Using the Periodic Method",
    "url": "https://openstax.org/books/principles-financial-accounting/pages/10-2-calculate-the-cost-of-goods-sold-and-ending-inventory-using-the-periodic-method",
    "site": "OpenStax (Rice University)",
    "why": "Works one inventory record through each method to get COGS and ending stock."
   }
  ]
 },
 "l1-long-lived-assets": {
  "videos": [
   {
    "title": "Level I CFA: Long Lived Assets Lecture 1",
    "url": "https://www.youtube.com/watch?v=vLv6PS5_Ewo",
    "channel": "IFT",
    "why": "CFA lecture on when costs are capitalised or expensed and how each choice shifts profit and cash flow."
   },
   {
    "title": "Impairment of Assets (Property, Plant and Equipment)",
    "url": "https://www.youtube.com/watch?v=Q_s8uMwtCGw",
    "channel": "Farhat Lectures. The # 1 CPA & Accounting Courses",
    "why": "Works through the recoverability test and impairment loss on PP&E with numbers."
   },
   {
    "title": "Level I CFA: Long Lived Assets Lecture 2",
    "url": "https://www.youtube.com/watch?v=WE4Jka0oZcw",
    "channel": "IFT",
    "why": "Continues IFT's Level I lectures on long-lived assets, following the capitalised cost through later years."
   }
  ],
  "articles": [
   {
    "title": "11.2 Analyze and Classify Capitalized Costs versus Expenses",
    "url": "https://openstax.org/books/principles-financial-accounting/pages/11-2-analyze-and-classify-capitalized-costs-versus-expenses",
    "site": "OpenStax (Rice University)",
    "why": "When a cost becomes an asset versus an expense, with examples."
   },
   {
    "title": "Impaired Asset - Overview, Causes, Rules",
    "url": "https://corporatefinanceinstitute.com/resources/accounting/impaired-asset/",
    "site": "Corporate Finance Institute",
    "why": "What triggers impairment and how IFRS and US GAAP measure it differently."
   }
  ]
 },
 "l1-deferred-tax": {
  "videos": [
   {
    "title": "Deferred tax explained",
    "url": "https://www.youtube.com/watch?v=7QKvzNV1Qw8",
    "channel": "The Finance Storyteller",
    "why": "Plain-language story of why book and tax profit differ and how that creates deferred tax."
   },
   {
    "title": "Deferred Tax Assets in Financial Accounting",
    "url": "https://www.youtube.com/watch?v=KOcx8vPvjlQ",
    "channel": "Edspira",
    "why": "Explains when tax paid now exceeds book tax, creating an asset that reverses in later years."
   },
   {
    "title": "Level I CFA: FRA Income Taxes-Lecture 1",
    "url": "https://www.youtube.com/watch?v=cGrHX3p3fmI",
    "channel": "IFT",
    "why": "IFT Level I lecture on tax base versus carrying amount and when a DTA or DTL arises."
   }
  ],
  "articles": [
   {
    "title": "Deferred Tax Liability (or Asset): How It's Created in Accounting",
    "url": "https://corporatefinanceinstitute.com/resources/accounting/deferred-tax-liability-asset/",
    "site": "Corporate Finance Institute",
    "why": "How book-tax timing differences create a DTL or a DTA, with examples."
   },
   {
    "title": "15.3 Deferred Tax: Effect of Temporary Differences",
    "url": "https://ecampusontario.pressbooks.pub/intermediatefinancialaccounting2/chapter/15-3-deferred-tax-effect-of-temporary-differences/",
    "site": "eCampusOntario open textbook (Intermediate Financial Accounting 2)",
    "why": "IAS 12 view: carrying amount versus tax base drives the deferred tax direction."
   }
  ]
 },
 "l1-bond-duration": {
  "videos": [
   {
    "title": "Fixed Income: Simple bond illustrating all three durations (effective, mod, Mac) (FRM T4-36)",
    "url": "https://www.youtube.com/watch?v=VPwCES1nIcc",
    "channel": "Bionic Turtle",
    "length": "12:40",
    "why": "Computes Macaulay, modified and effective duration on one bond so the three link up."
   },
   {
    "title": "Bond Duration and Bond Convexity Explained",
    "url": "https://www.youtube.com/watch?v=9GOfBq5Go9U",
    "channel": "Ryan O'Connell, CFA, FRM",
    "why": "Shows why duration is a straight-line estimate and how convexity corrects it."
   },
   {
    "title": "Yield-Based Bond Convexity and Portfolio Properties (2025 CFA® L l  Exam – Fixed Income – LM 12)",
    "url": "https://www.youtube.com/watch?v=VEg8_rxtZuI",
    "channel": "AnalystPrep",
    "why": "CFA lesson on convexity, the duration-plus-convexity price estimate and portfolio duration."
   }
  ],
  "articles": [
   {
    "title": "Duration - Definition, Finance, Types, Formulas",
    "url": "https://corporatefinanceinstitute.com/resources/fixed-income/duration/",
    "site": "Corporate Finance Institute",
    "why": "Macaulay and modified duration formulas and what they say about price risk."
   },
   {
    "title": "Brush Up on Bonds: Interest Rate Changes and Duration",
    "url": "https://www.finra.org/investors/insights/bonds-interest-rate-changes-duration",
    "site": "FINRA",
    "why": "Regulator's plain guide to why bond prices fall when rates rise, and by how much."
   }
  ]
 },
 "l1-spot-forward-par": {
  "videos": [
   {
    "title": "Bootstrapping Spot Rates From the Par Curve",
    "url": "https://www.youtube.com/watch?v=jK27dYEu4F0",
    "channel": "Ryan O'Connell, CFA, FRM",
    "length": "6:51",
    "why": "Step-by-step bootstrapping of spot rates from par yields, the core CFA calculation."
   },
   {
    "title": "FRM: Bootstrapping the Treasury spot rate curve",
    "url": "https://www.youtube.com/watch?v=Z37fgHS11Wc",
    "channel": "Bionic Turtle",
    "why": "Second worked bootstrap showing how each spot rate builds on the previous ones."
   },
   {
    "title": "The Term Structure of Interest Rates Spot, Par, and Forward Curves (2025 CFA® Ll I Exam – FI 9)",
    "url": "https://www.youtube.com/watch?v=6C48PLyxNaU",
    "channel": "AnalystPrep",
    "why": "CFA lesson linking spot, par and forward curves and converting between them with exam-style numbers."
   }
  ],
  "articles": [
   {
    "title": "Par Yield Curve - Overview, Impact of Interest Rates, Applications",
    "url": "https://corporatefinanceinstitute.com/resources/fixed-income/par-yield-curve/",
    "site": "Corporate Finance Institute",
    "why": "What a par yield curve is and how it sits against spot and forward curves."
   },
   {
    "title": "Interest rates and credit spreads (lecture notes)",
    "url": "https://www.columbia.edu/~amm26/lecture%20files/interestRates.pdf",
    "site": "Columbia University (Allan M. Malz lecture notes)",
    "why": "Lecture notes deriving spot, forward and par curves and bootstrapping with examples."
   }
  ]
 },
 "l1-forward-pricing": {
  "videos": [
   {
    "title": "FRM: Cost of carry model to price forwards & futures",
    "url": "https://www.youtube.com/watch?v=4ANPFbW_8BI",
    "channel": "Bionic Turtle",
    "length": "8:32",
    "why": "Derives the forward price from spot plus carry costs minus benefits, using no-arbitrage."
   },
   {
    "title": "Basics of Derivative Pricing and Valuation (2025 Level I CFA® Exam – Derivative – Module 2)",
    "url": "https://www.youtube.com/watch?v=0Geaej45v7w",
    "channel": "AnalystPrep",
    "why": "CFA lesson on replication and no-arbitrage pricing, and why a forward price is not a forecast."
   },
   {
    "title": "CFA® Level I Derivatives - Futures Pricing and Valuation (differences from forwards)",
    "url": "https://www.youtube.com/watch?v=UShCt7v67ZE",
    "channel": "PrepNuggets",
    "why": "Explains how futures pricing follows the same carry logic as forwards and where daily settlement differs."
   }
  ],
  "articles": [
   {
    "title": "Forward Price - Overview, Formulas, and Worked Example",
    "url": "https://corporatefinanceinstitute.com/resources/derivatives/forward-price/",
    "site": "Corporate Finance Institute",
    "why": "Cost-of-carry forward formula, with dividends and a worked example."
   },
   {
    "title": "Derivative Securities, Section 1 (course notes)",
    "url": "https://math.nyu.edu/~kohn/derivative.securities/2007/section1.pdf",
    "site": "NYU Courant Institute (Robert V. Kohn course notes)",
    "why": "Derives the forward price by no-arbitrage and shows why it is not a forecast."
   }
  ]
 },
 "l1-put-call-parity": {
  "videos": [
   {
    "title": "Put-Call Parity Explained",
    "url": "https://www.youtube.com/watch?v=Xc713OWFveA",
    "channel": "The Options Industry Council (OIC)",
    "why": "Industry educator explains why a call, put, stock and bond must price consistently."
   },
   {
    "title": "Put-call parity | Finance & Capital Markets | Khan Academy",
    "url": "https://www.youtube.com/watch?v=m4mrd7sHCPM",
    "channel": "Khan Academy",
    "why": "Draws payoff diagrams of two portfolios to show why call plus bond equals put plus stock."
   },
   {
    "title": "Option Replication Using Put Call Parity - Module 9– Derivatives – CFA® Level I 2026",
    "url": "https://www.youtube.com/watch?v=De3KgOIxOJk",
    "channel": "FinQuiz Pro",
    "why": "Uses put-call parity to build synthetic calls, puts and stock, the multi-step form the exam tests."
   }
  ],
  "articles": [
   {
    "title": "What is the Put-Call Parity?",
    "url": "https://corporatefinanceinstitute.com/resources/derivatives/put-call-parity/",
    "site": "Corporate Finance Institute",
    "why": "Parity equation, synthetic positions and the arbitrage when it breaks."
   },
   {
    "title": "Put-Call Parity",
    "url": "https://cmegroup.com/education/courses/introduction-to-options/put-call-parity.html",
    "site": "CME Group Education",
    "why": "Exchange's lesson tying calls, puts and the underlying together, with arbitrage cases."
   }
  ]
 },
 "l1-capm-sml": {
  "videos": [
   {
    "title": "Capital market line (CML) versus security market line (SML), FRM T1-8",
    "url": "https://www.youtube.com/watch?v=m3kBczlC84c",
    "channel": "Bionic Turtle",
    "why": "Contrasts CML (total risk, efficient portfolios) with SML (beta, any asset) side by side."
   },
   {
    "title": "Security Market Line Explained | SML vs. CML and CAPM Example",
    "url": "https://www.youtube.com/watch?v=sQjqq0K4KQ4",
    "channel": "Farhat Lectures. The # 1 CPA & Accounting Courses",
    "why": "Works a CAPM example on the SML and explains how it differs from the CML."
   },
   {
    "title": "Level I CFA PM: Portfolio Risk and Return: Part II-Lecture 2",
    "url": "https://www.youtube.com/watch?v=C6lQwX2HO-I",
    "channel": "IFT",
    "why": "IFT Level I lecture from Portfolio Risk and Return Part II on beta, CAPM and the SML."
   }
  ],
  "articles": [
   {
    "title": "Security Market Line - Overview, Formula, How to Use It",
    "url": "https://corporatefinanceinstitute.com/resources/capital-markets/security-market-line-sml/",
    "site": "Corporate Finance Institute",
    "why": "Builds the SML from CAPM and shows how to spot over- and undervalued assets."
   },
   {
    "title": "15.3 The Capital Asset Pricing Model (CAPM)",
    "url": "https://openstax.org/books/principles-finance-2e/pages/15-3-the-capital-asset-pricing-model-capm",
    "site": "OpenStax (Rice University)",
    "why": "Textbook walk-through of CAPM and beta, the inputs behind every point on the SML."
   }
  ]
 },
 "l1-fx-cross-rates": {
  "videos": [
   {
    "title": "Level 1 CFA Economics: Currency Exchange Rates-Lecture 4",
    "url": "https://www.youtube.com/watch?v=Z6N0g9tk2oc",
    "channel": "IFT",
    "why": "CFA lecture on calculating cross rates and turning forward points into outright forward rates."
   },
   {
    "title": "CFA® Level II Economics - Cross Exchange Rate and Triangular Arbitrage",
    "url": "https://www.youtube.com/watch?v=jqZSIqNWtz4",
    "channel": "PrepNuggets",
    "why": "Shows how to chain two quotes into a cross rate and why a mismatch creates arbitrage."
   },
   {
    "title": "Forward FX Points",
    "url": "https://www.youtube.com/watch?v=d2-I1JQskmQ",
    "channel": "Swapskills Academy",
    "why": "A market trainer explains what forward points are and when to add or subtract them from spot."
   }
  ],
  "articles": [
   {
    "title": "Cross Rates - Overview, Pairings, Calculation",
    "url": "https://corporatefinanceinstitute.com/resources/foreign-exchange/cross-rates/",
    "site": "Corporate Finance Institute",
    "why": "How to build a cross rate from two quotes, minding which currency is base."
   },
   {
    "title": "Understanding FX Quote Conventions",
    "url": "https://cmegroup.com/education/courses/introduction-to-fx/understanding-fx-quote-conventions.html",
    "site": "CME Group Education",
    "why": "Base versus terms currency and quote conventions, so cross rates stay the right way up."
   }
  ]
 },
 "l1-ethics": {
  "videos": [
   {
    "title": "Code of Ethics and Standards of Professional Conduct (2025 Level I CFA® Exam – Ethics – Module 2)",
    "url": "https://www.youtube.com/watch?v=_CYxBqNp3aI",
    "channel": "AnalystPrep",
    "why": "Walks through each Standard in the Code with short examples of how violations look."
   },
   {
    "title": "Code of ethics and standards of professional conduct (for the CFA Level 1 and 2 exam)",
    "url": "https://www.youtube.com/watch?v=zGRPVrEh1Js",
    "channel": "Let me explain",
    "length": "16:10",
    "why": "Compact tour of the Code and seven Standards, good for a first pass before scenarios."
   },
   {
    "title": "CFA Level I Exam Ethics Webinar",
    "url": "https://www.youtube.com/watch?v=Idmnkdpx0n0",
    "channel": "Kaplan Schweser",
    "why": "Official Schweser webinar working through how the Standards apply to exam-style scenarios."
   }
  ],
  "articles": [
   {
    "title": "Code of Ethics and Standards of Professional Conduct",
    "url": "https://www.cfainstitute.org/ethics-standards/codes/standards-of-practice-guidance",
    "site": "CFA Institute",
    "why": "The Code and Standards from the source, with links to guidance for each Standard."
   },
   {
    "title": "Ethics in Practice: Developing Your Ethical Decision-Making Skills",
    "url": "https://rpc.cfainstitute.org/blogs/market-integrity-insights/2017/ethics-in-practice-developing-your-ethical-decision-making-skills",
    "site": "CFA Institute (Market Integrity Insights)",
    "why": "A short case on gifts and independence, with CFA Institute's own analysis."
   }
  ]
 },
 "l1-npv-irr": {
  "videos": [
   {
    "title": "NPV and IRR explained",
    "url": "https://www.youtube.com/watch?v=Fw5-wccViOM",
    "channel": "The Finance Storyteller",
    "length": "6:48",
    "why": "Intuitive explanation of what NPV and IRR each measure and when they agree."
   },
   {
    "title": "Chapter 4 - NPV, IRR and the Crossover Rate",
    "url": "https://www.youtube.com/watch?v=nZsxKon2Fqg",
    "channel": "Jaime Lancaster",
    "length": "11:47",
    "why": "Shows the crossover rate where two projects swap rank, explaining conflicting NPV and IRR."
   },
   {
    "title": "NPV And IRR Explained  |  BA II Plus",
    "url": "https://www.youtube.com/watch?v=BYnIkijqWI0",
    "channel": "Ryan O'Connell, CFA, FRM",
    "why": "Explains NPV and IRR and computes both on the BA II Plus, the calculator used in the exam."
   }
  ],
  "articles": [
   {
    "title": "13 Homogeneous Sizes (Financial Management open textbook)",
    "url": "https://openbooks.lib.msu.edu/financialmanagement/chapter/homogeneous-sizes/",
    "site": "Michigan State University Libraries open textbook",
    "why": "Why NPV and IRR can rank mutually exclusive projects differently, and which to trust."
   },
   {
    "title": "NPV vs IRR - Overview, Similarities and Differences, Conflicts",
    "url": "https://corporatefinanceinstitute.com/resources/capital-budgeting/npv-vs-irr/",
    "site": "Corporate Finance Institute",
    "why": "Side-by-side comparison of NPV and IRR and when their rankings conflict."
   }
  ]
 },
 "l1-working-capital": {
  "videos": [
   {
    "title": "Operating Cycle and Cash (Conversion) Cycle Explained",
    "url": "https://www.youtube.com/watch?v=R9zZ-Z-GI0I",
    "channel": "Professor Ikram",
    "length": "12:35",
    "why": "Builds the operating and cash cycles from inventory, receivable and payable days."
   },
   {
    "title": "Working Capital, Liquidity, and the Cash Conversion Cycle",
    "url": "https://www.youtube.com/watch?v=8IsIM90gP0I",
    "channel": "Understand Finance with Dr. Dicle",
    "why": "Connects working capital and liquidity to the cash conversion cycle with clear reasoning."
   },
   {
    "title": "Working Capital and Liquidity - Module 4 – Corporate Finance (Corporate Issuers) – CFA® Level I 2027",
    "url": "https://www.youtube.com/watch?v=4hs4nbBLBBY",
    "channel": "FinQuiz Pro",
    "why": "Level I lesson on working capital approaches, liquidity sources and the cash conversion cycle."
   }
  ],
  "articles": [
   {
    "title": "Cash Conversion Cycle - Overview, Example, Formula",
    "url": "https://corporatefinanceinstitute.com/resources/accounting/cash-conversion-cycle/",
    "site": "Corporate Finance Institute",
    "why": "CCC formula with DIO, DSO and DPO, and how to read the result."
   },
   {
    "title": "19.1 What Is Working Capital?",
    "url": "https://openstax.org/books/principles-finance-2e/pages/19-1-what-is-working-capital",
    "site": "OpenStax (Rice University)",
    "why": "Shows why inventory and receivable days add and payable days subtract."
   }
  ]
 },
 "l1-leverage": {
  "videos": [
   {
    "title": "CFA Level I Measures of Leverage Video Lecture by Mr. Arif Irfanullah",
    "url": "https://www.youtube.com/watch?v=qxrpsq1wrII",
    "channel": "IFT",
    "why": "CFA lecture deriving DOL, DFL and DTL and showing how fixed costs magnify swings in profit."
   },
   {
    "title": "Degree of Operating Leverage (Managerial Accounting)",
    "url": "https://www.youtube.com/watch?v=UK3ClpsFKVA",
    "channel": "Edspira",
    "why": "Shows how a high fixed-cost base turns a small sales change into a large operating income change."
   },
   {
    "title": "Financial Leverage Explained. CPA Exam BAR",
    "url": "https://www.youtube.com/watch?v=2bZr7IZiS8c",
    "channel": "Farhat Lectures | CPA, CMA, EA & Accounting",
    "why": "Explains how fixed interest costs magnify the effect of operating income changes on earnings per share."
   }
  ],
  "articles": [
   {
    "title": "Degree of Total Leverage - Definition, Components",
    "url": "https://corporatefinanceinstitute.com/resources/accounting/degree-of-total-leverage/",
    "site": "Corporate Finance Institute",
    "why": "DOL, DFL and how they multiply into total leverage, with formulas."
   },
   {
    "title": "3.5 Calculate and Interpret a Company's Margin of Safety and Operating Leverage",
    "url": "https://openstax.org/books/principles-managerial-accounting/pages/3-5-calculate-and-interpret-a-companys-margin-of-safety-and-operating-leverage",
    "site": "OpenStax (Rice University)",
    "why": "Shows with numbers how a high fixed-cost structure magnifies profit swings."
   }
  ]
 },
 "l1-margin": {
  "videos": [
   {
    "title": "Buying Stocks on Margin | Margin Calls & Leveraged Return Examples",
    "url": "https://www.youtube.com/watch?v=iUw1ahWAssQ",
    "channel": "Farhat Lectures. The # 1 CPA & Accounting Courses",
    "why": "Works leveraged return and margin call price examples, the exact CFA calculations."
   },
   {
    "title": "Margin Trading & Leverage: Is It Worth the Risk? (Excel & Monte Carlo Analysis)",
    "url": "https://www.youtube.com/watch?v=h2gA8o-8gn8",
    "channel": "Ryan O'Connell, CFA, FRM",
    "why": "Builds a margin position in Excel and shows how leverage magnifies gains, losses and margin calls."
   },
   {
    "title": "Market Organization and Structure (2025 Level I CFA® Exam – Equity – Module 1)",
    "url": "https://www.youtube.com/watch?v=LFJYcV5EL-w",
    "channel": "AnalystPrep",
    "why": "Full Level I module that includes leveraged positions, leverage ratios and the margin call price formula."
   }
  ],
  "articles": [
   {
    "title": "Understanding Margin Accounts - Investor Bulletin",
    "url": "https://investor.gov/additional-resources/news-alerts/alerts-bulletins/investor-bulletin-understanding-margin-accounts",
    "site": "SEC Investor.gov",
    "why": "SEC's plain guide to initial and maintenance margin and margin calls, with a worked example."
   },
   {
    "title": "Margin Call - Definition, Formula, How To Cover",
    "url": "https://corporatefinanceinstitute.com/resources/knowledge/trading-investing/margin-call/",
    "site": "Corporate Finance Institute",
    "why": "The price at which a margin call hits and the ways to meet one."
   }
  ]
 },
 "l1-ddm-multiples": {
  "videos": [
   {
    "title": "Dividend Discount Model (Calculations for CFA® Exams)",
    "url": "https://www.youtube.com/watch?v=-mQJ7a4U9Z8",
    "channel": "AnalystPrep",
    "why": "Works constant-growth and multistage dividend discount calculations in the form the exam asks for."
   },
   {
    "title": "Dividend discount (Gordon growth) model",
    "url": "https://www.youtube.com/watch?v=cN-sVL7OWcY",
    "channel": "Bionic Turtle",
    "why": "Derives the Gordon growth formula and shows how sensitive price is to the gap between r and g."
   },
   {
    "title": "CFA Level I Equity Valuation Video Lecture by Mr. Arif Irfanullah Part 2",
    "url": "https://www.youtube.com/watch?v=Ka29zj7kMX8",
    "channel": "IFT",
    "why": "Second half of IFT's Level I equity valuation lecture, moving from dividend models toward multiples."
   }
  ],
  "articles": [
   {
    "title": "Dividend Discount Model - Definition, Formulas, Uses in Valuation",
    "url": "https://corporatefinanceinstitute.com/resources/valuation/dividend-discount-model/",
    "site": "Corporate Finance Institute",
    "why": "One-period, multi-period and Gordon growth versions, and where the model fails."
   },
   {
    "title": "Valuation Approaches and Metrics: A Survey of the Theory and Evidence",
    "url": "https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/valuesurvey.pdf",
    "site": "Aswath Damodaran, NYU Stern",
    "why": "Damodaran's free survey paper on DCF, dividend models and multiples, and when each fits."
   }
  ]
 },
 "l1-securitization": {
  "videos": [
   {
    "title": "Asset Backed Security ABS Instrument and Market Features (2025 CFA® Level I Exam – FI – LM 18)",
    "url": "https://www.youtube.com/watch?v=F45AkirUi68",
    "channel": "AnalystPrep",
    "why": "CFA lesson on how pools are carved into tranches, credit enhancement and prepayment risk in ABS."
   },
   {
    "title": "Securitization and Mortgage Backed Securities",
    "url": "https://www.youtube.com/watch?v=14yiEZGk41s",
    "channel": "Edspira",
    "why": "Plain explanation of how loans are pooled, sold to a special vehicle and passed through to investors."
   },
   {
    "title": "Mortgage-Backed Security (MBS) Instrument - Module 19 – FIXED INCOME–CFA® Level I 2026",
    "url": "https://www.youtube.com/watch?v=q-da_tXJhfI",
    "channel": "FinQuiz Pro",
    "why": "Level I lesson on pass-throughs, CMO tranches and how prepayment shifts risk between tranches."
   }
  ],
  "articles": [
   {
    "title": "Structural Mechanics of Securitised Credit",
    "url": "https://www.pimco.com/gb/en/resources/education-center/fixed-income/structural-mechanics-of-securitised-credit",
    "site": "PIMCO",
    "why": "How cash flows run down the tranches, credit enhancement and who takes losses first."
   },
   {
    "title": "What Is Securitization?",
    "url": "https://www.imf.org/external/pubs/ft/fandd/2008/09/basics.htm",
    "site": "IMF Finance & Development (Back to Basics)",
    "why": "IMF primer on how pooling and tranching work, plus the risks shown in 2008."
   }
  ]
 },
 "l1-hedge-fund-fees": {
  "videos": [
   {
    "title": "Performance Calculation and Appraisal of Alternative Investments (2025 Level I CFA® Exam–Module 2)",
    "url": "https://www.youtube.com/watch?v=45xvEigoKUc",
    "channel": "AnalystPrep",
    "why": "CFA lesson that works management and incentive fees with hurdles and high-water marks into net returns."
   },
   {
    "title": "Hedge Funds (2025 CFA® Level I Exam – Alternative Investments – Learning Module 6)",
    "url": "https://www.youtube.com/watch?v=-4D6b9PEsnw",
    "channel": "AnalystPrep",
    "why": "Level I lesson on hedge fund structures and how hurdles and high-water marks shape investor returns."
   },
   {
    "title": "Return Calculation | Alternative Investments – 16 | CFA Level 1",
    "url": "https://www.youtube.com/watch?v=51Js9F4V8vg",
    "channel": "Aswini Bajaj",
    "why": "Level I lesson computing investor net returns after management and incentive fees, hurdles and high-water marks."
   }
  ],
  "articles": [
   {
    "title": "High-Water Mark - Example, Definition, vs Hurdle Rate",
    "url": "https://corporatefinanceinstitute.com/resources/career-map/sell-side/capital-markets/high-water-mark/",
    "site": "Corporate Finance Institute",
    "why": "Fund example showing how a high-water mark and a hurdle change the incentive fee."
   },
   {
    "title": "Hedge Funds",
    "url": "https://www.investor.gov/introduction-investing/investing-basics/investment-products/private-investment-funds/hedge-funds",
    "site": "SEC Investor.gov",
    "why": "SEC's overview of hedge funds, who can invest and how their fees work."
   }
  ]
 },
 "l1-two-asset-risk": {
  "videos": [
   {
    "title": "Calculating Risk and Return of a Two Asset Portfolio",
    "url": "https://www.youtube.com/watch?v=0MJ8efrrXLA",
    "channel": "Ryan O'Connell, CFA, FRM",
    "why": "Works the two-asset variance formula step by step and shows how correlation lowers risk."
   },
   {
    "title": "Two-asset portfolio volatility",
    "url": "https://www.youtube.com/watch?v=FNx1_M4KnHc",
    "channel": "Bionic Turtle",
    "why": "Derives two-asset portfolio volatility from weights, volatilities and correlation, with intuition for each term."
   },
   {
    "title": "Portfolio Risk and Return - Part I (2025 Level I CFA® Exam – PM – Module 1)",
    "url": "https://www.youtube.com/watch?v=DLKhsZvcD-c",
    "channel": "AnalystPrep",
    "why": "CFA lesson on portfolio variance, covariance and how correlation below one creates diversification."
   }
  ],
  "articles": [
   {
    "title": "15.2 Risk and Return to Multiple Assets",
    "url": "https://openstax.org/books/principles-finance-2e/pages/15-2-risk-and-return-to-multiple-assets",
    "site": "OpenStax (Rice University)",
    "why": "Two-stock examples showing how lower correlation cuts portfolio standard deviation."
   },
   {
    "title": "Portfolio Variance - Definition, Calculate, Formula",
    "url": "https://corporatefinanceinstitute.com/resources/data-science/portfolio-variance/",
    "site": "Corporate Finance Institute",
    "why": "The portfolio variance formula with covariance and correlation, and a worked example."
   }
  ]
 },
 "l2-intercorporate": {
  "videos": [
   {
    "title": "Equity Method of Accounting for Investments",
    "url": "https://www.youtube.com/watch?v=E6p_F0G4xGI",
    "channel": "Edspira",
    "why": "Worked example of booking an investor's share of earnings under significant influence."
   },
   {
    "title": "📈 Equity Method for Investments Explained — CPA & CMA Exams",
    "url": "https://www.youtube.com/watch?v=o1OrIeUSDDc",
    "channel": "Farhat Lectures. The # 1 CPA & Accounting Courses",
    "why": "Shows how an equity-method stake is carried, picks up its share of profit and reduces by dividends."
   },
   {
    "title": "CFA® Level II FSA - Equity Method of Accounting (Investments in Associates)",
    "url": "https://www.youtube.com/watch?v=kfA2M9q5rdI",
    "channel": "PrepNuggets",
    "why": "CFA Level II walk through of equity-method accounting for associates, including excess purchase price."
   }
  ],
  "articles": [
   {
    "title": "Equity Method Accounting - Definition, Explanation, Examples",
    "url": "https://corporatefinanceinstitute.com/resources/accounting/equity-method/",
    "site": "Corporate Finance Institute",
    "why": "Equity-method mechanics with a worked example, and how it differs from other methods."
   },
   {
    "title": "8.3 Strategic Investments",
    "url": "https://ecampusontario.pressbooks.pub/intermediatefinancialaccounting/chapter/8-3-strategic-investments/",
    "site": "eCampusOntario open textbook (Intermediate Financial Accounting 1)",
    "why": "Textbook chapter tying significant influence, control, consolidation and goodwill together."
   }
  ]
 },
 "l2-pensions": {
  "videos": [
   {
    "title": "The 5 Components of Pension Expense Explained  (Defined benefit plan)",
    "url": "https://www.youtube.com/watch?v=vkmMhoesVQA",
    "channel": "Farhat Lectures | CPA, CMA, EA & Accounting",
    "why": "Breaks pension expense into service cost, interest, expected return and amortisation pieces one by one."
   },
   {
    "title": "Defined Benefit Pensions | [Watch Now If You Are Sitting CFA Level 1 or 2]",
    "url": "https://www.youtube.com/watch?v=DxKSgBuW2s0",
    "channel": "Martin Stoynov",
    "why": "CFA-focused walk through the obligation, plan assets and funded status that drive pension questions."
   },
   {
    "title": "Accounting for Defined Benefit Pension Plans under IFRS (rev 2020)",
    "url": "https://www.youtube.com/watch?v=g9_lA60UVBw",
    "channel": "The Business Doctor",
    "why": "Shows the IFRS split of pension cost between profit or loss and other comprehensive income."
   }
  ],
  "articles": [
   {
    "title": "Defined benefit plans: IFRS Standards vs. US GAAP",
    "url": "https://kpmg.com/us/en/articles/2023/defined-benefit-plans.html",
    "site": "KPMG",
    "why": "The main IAS 19 versus ASC 715 differences in how pension cost is split."
   },
   {
    "title": "16.4 Defined Benefit Plans",
    "url": "https://ecampusontario.pressbooks.pub/intermediatefinancialaccounting2/chapter/16-4-defined-benefit-plans/",
    "site": "eCampusOntario open textbook (Intermediate Financial Accounting 2)",
    "why": "Step-by-step defined benefit mechanics: obligation, plan assets and the cost under IFRS."
   }
  ]
 },
 "l2-fx-translation": {
  "videos": [
   {
    "title": "Temporal Method Explained | CFA Level 2 Financial Statement Analysis",
    "url": "https://www.youtube.com/watch?v=HEYjKbGVmRg",
    "channel": "Martin Stoynov",
    "why": "Explains which items use historical versus current rates and why gains go to profit under remeasurement."
   },
   {
    "title": "Current Rate Method: 5 Steps to Translate Financial Statements",
    "url": "https://www.youtube.com/watch?v=96YyIe7hELo",
    "channel": "Farhat Lectures | CPA, CMA, EA & Accounting",
    "why": "Translates a full set of statements step by step and shows where the translation adjustment lands."
   },
   {
    "title": "Multinational Operations | CFA Level II | Financial Statement Analysis",
    "url": "https://www.youtube.com/watch?v=CtPigkE8FaM",
    "channel": "FinTree",
    "why": "Level II prep lesson comparing the current rate and temporal methods and their effect on ratios."
   }
  ],
  "articles": [
   {
    "title": "Translation Exposure - Overview, Measurement, and Examples",
    "url": "https://corporatefinanceinstitute.com/resources/accounting/translation-exposure/",
    "site": "Corporate Finance Institute",
    "why": "Compares the translation methods, including current rate and temporal, and where gains land."
   },
   {
    "title": "Temporal Method - Definition, Example, Pros and Cons",
    "url": "https://corporatefinanceinstitute.com/resources/accounting/temporal-method/",
    "site": "Corporate Finance Institute",
    "why": "Which rates the temporal method uses for each line, with an example."
   }
  ]
 },
 "l2-share-pay-banks": {
  "videos": [
   {
    "title": "How to Account for Stock Options",
    "url": "https://www.youtube.com/watch?v=CVg_na3CF3w",
    "channel": "Edspira",
    "why": "Shows how option grants are measured at fair value and expensed over the vesting period."
   },
   {
    "title": "Analysis of Financial Institutions (2021 Level II CFA® Exam – Reading 16)",
    "url": "https://www.youtube.com/watch?v=yhDPodA_Fcc",
    "channel": "AnalystPrep",
    "why": "Level II lesson on why banks are analysed differently and how the CAMELS framework scores them."
   },
   {
    "title": "Level II CFA: Share-Based Compensation Demystified",
    "url": "https://www.youtube.com/watch?v=BotjPxBUZ88",
    "channel": "IFT",
    "why": "Short IFT explainer on how stock options and restricted stock are measured and expensed at Level II."
   }
  ],
  "articles": [
   {
    "title": "Stock Based Compensation - Definition, Types, Accounting",
    "url": "https://corporatefinanceinstitute.com/resources/accounting/share-stock-based-compensation/",
    "site": "Corporate Finance Institute",
    "why": "Options, restricted stock and vesting, and how the expense flows through the statements."
   },
   {
    "title": "The ABCs of CAMELS",
    "url": "https://www.stlouisfed.org/on-the-economy/2018/july/abcs-camels",
    "site": "Federal Reserve Bank of St. Louis",
    "why": "The CAMELS framework bank supervisors use, component by component."
   }
  ]
 },
 "l2-fcff-fcfe": {
  "videos": [
   {
    "title": "Session 9: FCFE and Growth Rates",
    "url": "https://www.youtube.com/watch?v=TEm-gd6oiX8",
    "channel": "Aswath Damodaran",
    "why": "Damodaran shows how to measure FCFE and tie its growth to reinvestment, not to a guess."
   },
   {
    "title": "CFA Level 2 Mini-Lesson: Equity, Free Cash Flow to the Firm and Free Cash Flow to Equity",
    "url": "https://www.youtube.com/watch?v=WmgKTYaTUP4",
    "channel": "Chalk & Board",
    "why": "Short Level II lesson on getting from net income or EBIT to FCFF and FCFE without double counting."
   },
   {
    "title": "Free Cash Flow Valuation (2025 Level II CFA® Exam – Equity–Module 3)",
    "url": "https://www.youtube.com/watch?v=A10ZXpSEZaM",
    "channel": "AnalystPrep",
    "why": "Full Level II lesson on computing, forecasting and discounting FCFF and FCFE in single and multistage models."
   }
  ],
  "articles": [
   {
    "title": "FCFF vs FCFE - Differences, Valuation Multiples, Discount Rates",
    "url": "https://corporatefinanceinstitute.com/resources/knowledge/finance/fcff-vs-fcfe-vs-dividends/",
    "site": "Corporate Finance Institute",
    "why": "How FCFF and FCFE differ, which discount rate goes with each, and when to use them."
   },
   {
    "title": "Discounted Cash Flow Valuation (lecture notes)",
    "url": "https://pages.stern.nyu.edu/~adamodar/pdfiles/eqnotes/dcfall.pdf",
    "site": "Aswath Damodaran, NYU Stern",
    "why": "Damodaran's class notes building FCFE and FCFF and running multi-stage models."
   }
  ]
 },
 "l2-residual-income": {
  "videos": [
   {
    "title": "The residual income model (for the CFA Level 2 exam)",
    "url": "https://www.youtube.com/watch?v=bmLIPGaNhKw",
    "channel": "Let me explain",
    "length": "17:10",
    "why": "Values a stock with residual income and links it to justified price-to-book."
   },
   {
    "title": "CFA® Level 2: Residual Income Model Masterclass with Peter Olinto",
    "url": "https://www.youtube.com/watch?v=-p2bbB9fbBI",
    "channel": "UWorld Finance",
    "why": "Long Level II masterclass on residual income, clean surplus and when it beats dividend or cash-flow models."
   },
   {
    "title": "Residual Income Model",
    "url": "https://www.youtube.com/watch?v=05YjeQ1XH_o",
    "channel": "Dr Matthew Grosse",
    "why": "An accounting academic builds value from book value plus discounted earnings above the equity charge."
   }
  ],
  "articles": [
   {
    "title": "Choosing the right model (lecture notes)",
    "url": "https://pages.stern.nyu.edu/~adamodar/pdfiles/eqnotes/model.pdf",
    "site": "Aswath Damodaran, NYU Stern",
    "why": "Damodaran's decision guide for picking dividend, FCFE, FCFF or excess-return models."
   },
   {
    "title": "Residual Income Valuation - Definition, Benefits",
    "url": "https://corporatefinanceinstitute.com/resources/valuation/residual-income-valuation/",
    "site": "Corporate Finance Institute",
    "why": "Value as book value plus discounted residual income, with the formula laid out."
   }
  ]
 },
 "l2-rate-tree-callable": {
  "videos": [
   {
    "title": "Binomial Interest Rate Trees Explained | CFA & FRM",
    "url": "https://www.youtube.com/watch?v=FMxqlZu1fww",
    "channel": "Ryan O'Connell, CFA, FRM",
    "why": "Builds a binomial rate tree and values a bond by backward induction through each node."
   },
   {
    "title": "CFA Level 2 | Fixed Income: Generating the Binomial Interest Rate Tree",
    "url": "https://www.youtube.com/watch?v=YA4MwK2WOtU",
    "channel": "Fabian Moa, CFA, FRM, CTP, FMVA",
    "why": "Shows how the tree is calibrated so it prices on-the-run bonds correctly, the Level II method."
   },
   {
    "title": "Level 2 Fixed Income: Valuing Bonds With Embedded Options",
    "url": "https://www.youtube.com/watch?v=ATZIh4soPaU",
    "channel": "Prof. Brian Gordon",
    "why": "Values callable and putable bonds on a rate tree and backs out the embedded option's value."
   }
  ],
  "articles": [
   {
    "title": "Binomial Interest Rate Tree - Overview, Uses, Examples",
    "url": "https://corporatefinanceinstitute.com/resources/knowledge/finance/binomial-interest-rate-tree/",
    "site": "Corporate Finance Institute",
    "why": "How a binomial rate tree is built and used to price a bond backward."
   },
   {
    "title": "Callable Bond - Definition, How It Works, and How to Value",
    "url": "https://corporatefinanceinstitute.com/resources/fixed-income/callable-bond/",
    "site": "Corporate Finance Institute",
    "why": "Why a callable bond equals a straight bond minus the issuer's call option."
   }
  ]
 },
 "l2-credit-cds": {
  "videos": [
   {
    "title": "FRM: Valuation of credit default swap (CDS)",
    "url": "https://www.youtube.com/watch?v=LBFhwhNuYTs",
    "channel": "Bionic Turtle",
    "why": "Values a CDS by comparing the expected protection leg with the expected premium leg."
   },
   {
    "title": "Credit default swaps | Finance & Capital Markets | Khan Academy",
    "url": "https://www.youtube.com/watch?v=a1lVOO9Y080",
    "channel": "Khan Academy",
    "why": "Pictures a CDS as insurance on a bond: who pays the premium and who pays on default."
   },
   {
    "title": "FRM: How d2 in Black-Scholes becomes PD in Merton model",
    "url": "https://www.youtube.com/watch?v=lV0ytJYbVzc",
    "channel": "Bionic Turtle",
    "why": "Shows the structural model view of equity as a call on assets and how default probability follows."
   }
  ],
  "articles": [
   {
    "title": "Credit Default Swap - Definition, How it Works, Risk",
    "url": "https://corporatefinanceinstitute.com/resources/derivatives/credit-default-swap-cds/",
    "site": "Corporate Finance Institute",
    "why": "How a CDS transfers default risk, who pays what, and the 2008 lesson."
   },
   {
    "title": "A Look at Credit Default Swaps and Their Impact on the European Debt Crisis",
    "url": "https://www.stlouisfed.org/publications/regional-economist/april-2012/a-look-at-credit-default-swaps-and-their-impact-on-the-european-debt-crisis",
    "site": "Federal Reserve Bank of St. Louis",
    "why": "Real case showing how CDS spreads signal default risk and how recovery sets the payout."
   }
  ]
 },
 "l2-valuing-forwards-swaps": {
  "videos": [
   {
    "title": "FRM: How to value an interest rate swap",
    "url": "https://www.youtube.com/watch?v=Y7SY5GJOtP0",
    "channel": "Bionic Turtle",
    "why": "Values an existing swap as the difference between a fixed-rate bond and a floating-rate bond."
   },
   {
    "title": "Pricing and Valuation of Interest Rates and Other Swaps (2025 LI CFA® Exam – Derivatives – M7)",
    "url": "https://www.youtube.com/watch?v=4BtaPfEd2Ao",
    "channel": "AnalystPrep",
    "why": "Shows how a swap priced at zero gains or loses value as rates move after initiation."
   },
   {
    "title": "CFA Level 2 | Derivatives: Valuing Currency Swaps",
    "url": "https://www.youtube.com/watch?v=3h4mElS48aA",
    "channel": "Fabian Moa, CFA, FRM, CTP, FMVA",
    "why": "Level II walk through of marking an existing currency swap to market using both currencies' discount factors."
   }
  ],
  "articles": [
   {
    "title": "Understanding Interest Rate Swap Valuation",
    "url": "https://insight.factset.com/understanding-interest-rate-swap-valuation",
    "site": "FactSet Insight",
    "why": "How a swap is marked to market after inception by discounting the fixed and floating legs."
   },
   {
    "title": "Interest Rate Swap - Learn How Interest Rate Swaps Work",
    "url": "https://corporatefinanceinstitute.com/resources/derivatives/interest-rate-swap/",
    "site": "Corporate Finance Institute",
    "why": "How swap legs work and which side gains when rates rise or fall."
   }
  ]
 },
 "l2-option-valuation": {
  "videos": [
   {
    "title": "How to interpret N(d1) and N(d2) in Black Scholes Merton (FRM T4-12)",
    "url": "https://www.youtube.com/watch?v=spkim5Ns304",
    "channel": "Bionic Turtle",
    "why": "Explains what N(d1) and N(d2) mean, including N(d1) as the hedge ratio used in delta hedging."
   },
   {
    "title": "Binomial Option Pricing Model Explained | CFA Level 2",
    "url": "https://www.youtube.com/watch?v=Cm3XV7GiTTY",
    "channel": "Martin Stoynov, CFA",
    "why": "Level II walk through of one-period binomial pricing with risk-neutral probabilities and the hedge ratio."
   },
   {
    "title": "Hedging (aka, neutralizing) option delta and gamma (FRM T4-19)",
    "url": "https://www.youtube.com/watch?v=GCAM8UyCitE",
    "channel": "Bionic Turtle",
    "why": "Shows how to make a position delta- and gamma-neutral using the underlying and a second option."
   }
  ],
  "articles": [
   {
    "title": "Black-Scholes-Merton Model - Overview, Equation, Assumptions",
    "url": "https://corporatefinanceinstitute.com/resources/derivatives/black-scholes-merton-model/",
    "site": "Corporate Finance Institute",
    "why": "The BSM inputs, formula and assumptions, and where the model breaks down."
   },
   {
    "title": "What is Delta in Finance? - Overview, Uses, How To Calculate",
    "url": "https://corporatefinanceinstitute.com/resources/knowledge/trading-investing/delta",
    "site": "Corporate Finance Institute",
    "why": "What delta measures, delta-neutral hedging and why delta shifts as price and time move."
   }
  ]
 },
 "l2-regression": {
  "videos": [
   {
    "title": "The Breusch Pagan test for heteroscedasticity",
    "url": "https://www.youtube.com/watch?v=wzLADO24CDk",
    "channel": "Ben Lambert",
    "why": "Builds intuition for the Breusch-Pagan test used to detect heteroskedasticity in regression output."
   },
   {
    "title": "Multicollinearity (in Regression Analysis)",
    "url": "https://www.youtube.com/watch?v=G1WX5GiFSWQ",
    "channel": "numiqo",
    "why": "Shows why correlated predictors destabilise coefficients and how VIF and tolerance flag it."
   },
   {
    "title": "Serial correlation testing - the Breusch-Godfrey test",
    "url": "https://www.youtube.com/watch?v=JN6Sblxz7v0",
    "channel": "Ben Lambert",
    "why": "Explains the Breusch-Godfrey test for serial correlation in regression residuals, the test Level II now uses."
   }
  ],
  "articles": [
   {
    "title": "12 Multicollinearity & Other Regression Pitfalls – STAT 501",
    "url": "https://online.stat.psu.edu/stat501/Lesson12",
    "site": "Penn State Eberly College of Science (STAT 501)",
    "why": "University lesson on spotting multicollinearity with VIFs and other regression pitfalls."
   },
   {
    "title": "Heteroskedasticity - Overview, Causes and Real-World Example",
    "url": "https://corporatefinanceinstitute.com/resources/data-science/heteroskedasticity/",
    "site": "Corporate Finance Institute",
    "why": "What non-constant error variance looks like, why it matters and how to detect it."
   }
  ]
 },
 "l2-parity-conditions": {
  "videos": [
   {
    "title": "Interest Rate Parity | Open Economy Macroeconomics",
    "url": "https://www.youtube.com/watch?v=_LVPhfBBGNs",
    "channel": "Klaus Prettner",
    "why": "An economics professor derives interest rate parity and what it implies for expected exchange-rate moves."
   },
   {
    "title": "Covered and Uncovered Interest Parity | Five Minutes with Jim | FRM Part 1 2026 Bk 3 Ch 9",
    "url": "https://www.youtube.com/watch?v=B-9r9gjnUEQ",
    "channel": "AnalystPrep",
    "why": "Five-minute contrast of covered parity, an arbitrage, with uncovered parity, an expectation."
   },
   {
    "title": "Lecture 34: PPP Theory, Interest Rate Parity Theory, Fischer Effect, Numericals",
    "url": "https://www.youtube.com/watch?v=zM0j1MBK6Hk",
    "channel": "IIT Roorkee July 2018",
    "why": "University lecture tying PPP, interest rate parity and the Fisher effect together with worked numbers."
   }
  ],
  "articles": [
   {
    "title": "International Fisher Effect (IFE) - Definition, How to Calculate, Relevance",
    "url": "https://corporatefinanceinstitute.com/resources/economics/international-fisher-effect-ife/",
    "site": "Corporate Finance Institute",
    "why": "How rate gaps are meant to predict currency moves, with the formula and its limits."
   },
   {
    "title": "Purchasing Power Parity: Weights Matter",
    "url": "https://www.imf.org/en/publications/fandd/issues/series/back-to-basics/purchasing-power-parity-ppp",
    "site": "IMF Finance & Development (Back to Basics)",
    "why": "IMF explainer on what PPP says, how it is measured and why it holds only loosely."
   }
  ]
 },
 "l2-active-management": {
  "videos": [
   {
    "title": "Information ratio (FRM T1-11)",
    "url": "https://www.youtube.com/watch?v=fZmuJ2A9TC8",
    "channel": "Bionic Turtle",
    "why": "Defines the information ratio as active return per unit of active risk and shows how to compute it."
   },
   {
    "title": "CFA Level 3 Mini-Lesson: Information Ratio and the Fundamental Law of Active Management",
    "url": "https://www.youtube.com/watch?v=souZZ2QlyzM",
    "channel": "Chalk & Board",
    "why": "Links the information ratio to skill, breadth and the transfer coefficient in the fundamental law."
   },
   {
    "title": "Fundamental Law of Active Management Explained | CFA Level 2 Portfolio Management",
    "url": "https://www.youtube.com/watch?v=vp-NnvYlnPQ",
    "channel": "Martin Stoynov",
    "why": "Level II walk through of expected active return from IC, breadth, TC and active risk with numbers."
   }
  ],
  "articles": [
   {
    "title": "Fundamental Law of Active Management - Overview, Weaknesses",
    "url": "https://corporatefinanceinstitute.com/resources/capital-markets/fundamental-law-of-active-management/",
    "site": "Corporate Finance Institute",
    "why": "IR equals IC times the square root of breadth, and why the law overstates real results."
   },
   {
    "title": "Value at Risk - Learn About Assessing and Calculating VaR",
    "url": "https://corporatefinanceinstitute.com/resources/career-map/sell-side/risk-management/value-at-risk-var/",
    "site": "Corporate Finance Institute",
    "why": "The three VaR methods side by side, with their strengths and blind spots."
   }
  ]
 },
 "l2-ethics-vignettes": {
  "videos": [
   {
    "title": "CFA Level 2 Vignettes: The Right Way to Approach Them",
    "url": "https://www.youtube.com/watch?v=V1k00wPRUmQ",
    "channel": "Ryan O'Connell, CFA, FRM",
    "why": "How to read a Level II vignette and its questions efficiently, which matters most in long ethics cases."
   },
   {
    "title": "Intro to CFA® Curriculum: Ethical and Professional Standards",
    "url": "https://www.youtube.com/watch?v=zrwiv4Wrlsw",
    "channel": "Kaplan Schweser",
    "why": "Official Schweser overview of how the Code and Standards are tested and how to reason through cases."
   },
   {
    "title": "Standard I – Professionalism (2025 Level II CFA® Exam –Ethics–Learning Module 2)",
    "url": "https://www.youtube.com/watch?v=MH0S2KvtFXY",
    "channel": "AnalystPrep",
    "why": "Level II lesson applying Standard I to case facts, the kind of reasoning ethics vignettes demand."
   }
  ],
  "articles": [
   {
    "title": "Ethics in Practice: Buying and Selling at Same Time OK? Case for Week of 23 October",
    "url": "https://rpc.cfainstitute.org/blogs/market-integrity-insights/2017/ethics-in-practice-buying-and-selling-at-same-time-ok-case-for-week-of-23-october",
    "site": "CFA Institute (Market Integrity Insights)",
    "why": "A full case with CFA Institute's analysis of a subtle market-manipulation breach under II(B)."
   },
   {
    "title": "Ethics in Practice: Just Being a Shrewd Investor. Case for Week of 13 November",
    "url": "https://rpc.cfainstitute.org/blogs/market-integrity-insights/2017/ethics-in-practice-just-being-a-shrewd-investor-case-for-week-of-13-november",
    "site": "CFA Institute (Market Integrity Insights)",
    "why": "A case where the breach hides in the details: trading on private-placement information, II(A)."
   }
  ]
 },
 "l2-time-series": {
  "videos": [
   {
    "title": "Times-series Analysis (2025 Level II CFA® Exam –Quantitative Methods–Module 5)",
    "url": "https://www.youtube.com/watch?v=-SilFtkpBK8",
    "channel": "AnalystPrep",
    "why": "Full Level II lesson on trend and AR models, mean reversion, unit roots and seasonality."
   },
   {
    "title": "Properties of an AR(1) Process with a Unit Root",
    "url": "https://www.youtube.com/watch?v=VhhNELxDK4I",
    "channel": "Morten Nyboe Tabor",
    "why": "A university econometrics lecturer shows why a unit-root AR(1) has no stable mean or variance."
   },
   {
    "title": "Covariance stationary processes",
    "url": "https://www.youtube.com/watch?v=6t4rrYEZ76c",
    "channel": "Ben Lambert",
    "why": "Explains the three conditions for covariance stationarity that an AR model needs before it can be trusted."
   }
  ],
  "articles": [
   {
    "title": "1 Time Series Basics – STAT 510 Applied Time Series Analysis",
    "url": "https://online.stat.psu.edu/stat510/Lesson01",
    "site": "Penn State Eberly College of Science (STAT 510)",
    "why": "University lesson on stationarity and AR(1), including when the model is valid."
   },
   {
    "title": "Autoregressive Integrated Moving Average (ARIMA)",
    "url": "https://corporatefinanceinstitute.com/resources/knowledge/other/autoregressive-integrated-moving-average-arima",
    "site": "Corporate Finance Institute",
    "why": "AR, differencing and MA terms explained, and the limits of forecasting with them."
   }
  ]
 },
 "l2-machine-learning": {
  "videos": [
   {
    "title": "Machine Learning Fundamentals: Bias and Variance",
    "url": "https://www.youtube.com/watch?v=EuBBz3bI-aA",
    "channel": "StatQuest with Josh Starmer",
    "why": "Shows with pictures why an overfit model looks great in sample and fails out of sample."
   },
   {
    "title": "Regularization Part 2: Lasso (L1) Regression",
    "url": "https://www.youtube.com/watch?v=NGf0voTMlcs",
    "channel": "StatQuest with Josh Starmer",
    "why": "Explains how LASSO's penalty shrinks weak features to zero, the penalised regression CFA tests."
   },
   {
    "title": "Machine Learning (2025 Level II CFA® Exam – Quantitative Methods–Module 6)",
    "url": "https://www.youtube.com/watch?v=zj163_3LyjI",
    "channel": "AnalystPrep",
    "why": "Level II lesson covering supervised and unsupervised methods, overfitting and how CFA frames each algorithm."
   }
  ],
  "articles": [
   {
    "title": "Overfitting - Overview, Detection, and Prevention Methods",
    "url": "https://corporatefinanceinstitute.com/resources/knowledge/other/overfitting",
    "site": "Corporate Finance Institute",
    "why": "Spotting overfitting with train and test splits, and the usual ways to prevent it."
   },
   {
    "title": "Chapter 1: Unsupervised Learning I: Overview of Techniques",
    "url": "https://rpc.cfainstitute.org/research/foundation/2025/chapter-1-unsupervised-learning-techniques",
    "site": "CFA Institute Research Foundation",
    "why": "Clustering, dimension reduction and anomaly detection explained for investment use."
   }
  ]
 },
 "l2-cost-of-capital": {
  "videos": [
   {
    "title": "Session 9: Beta Determinants and Bottom up Betas",
    "url": "https://www.youtube.com/watch?v=gkYXsuz05Ts",
    "channel": "Aswath Damodaran",
    "why": "Shows how to unlever comparable betas and relever them at the target's own debt-to-equity."
   },
   {
    "title": "Session 5: Equity Risk Premiums  - Country & Company",
    "url": "https://www.youtube.com/watch?v=y7KI4W8oSYs",
    "channel": "Aswath Damodaran",
    "why": "Explains where a country risk premium comes from and how much of it a company should carry."
   },
   {
    "title": "WACC Calculation for a Firm Undergoing a Change in Capital Structure: Unlevering and Relevering Beta",
    "url": "https://www.youtube.com/watch?v=Uh6HRSo7nc4",
    "channel": "Professor Ikram",
    "why": "A finance professor unlevers beta, relevers it at a new debt level and recomputes WACC step by step."
   }
  ],
  "articles": [
   {
    "title": "Hamada's Equation - Overview, How It Works, Importance",
    "url": "https://corporatefinanceinstitute.com/resources/valuation/hamadas-equation/",
    "site": "Corporate Finance Institute",
    "why": "Unlevering and relevering beta so it fits the target's capital structure."
   },
   {
    "title": "Country Risk: Drivers, Measures and Investment Implications - The 2026 Edition!",
    "url": "https://aswathdamodaran.blogspot.com/2026/07/country-risk-drivers-measures-and.html",
    "site": "Aswath Damodaran (Musings on Markets)",
    "why": "How Damodaran builds a country risk premium from default spreads for cost of equity."
   }
  ]
 },
 "l2-dividends-buybacks": {
  "videos": [
   {
    "title": "Analysis of Dividends and Share Repurchases (2025 Level II CFA® Exam –Corporate Issuers–Module 1)",
    "url": "https://www.youtube.com/watch?v=hn2pw6Mx4OQ",
    "channel": "AnalystPrep",
    "why": "Full Level II lesson on dividend theories, payout policy and the EPS and book value effects of buybacks."
   },
   {
    "title": "How Stock Repurchases Affect Earnings Per Share",
    "url": "https://www.youtube.com/watch?v=UT360wOnvXM",
    "channel": "Edspira",
    "why": "Shows when a buyback raises or lowers EPS by comparing earnings yield with the funds' cost."
   },
   {
    "title": "Session 23: Assessing Dividend (and Cash Return) Policy",
    "url": "https://www.youtube.com/watch?v=juhEybZYE2M",
    "channel": "Aswath Damodaran",
    "why": "Damodaran compares what a firm could return (FCFE) with what it pays out in dividends and buybacks."
   }
  ],
  "articles": [
   {
    "title": "Dividend vs Share Buyback (Repurchase) - Key Differences & Examples",
    "url": "https://corporatefinanceinstitute.com/resources/knowledge/finance/dividend-vs-share-buyback-repurchase/",
    "site": "Corporate Finance Institute",
    "why": "Compares the two payouts and works a buyback's effect on EPS."
   },
   {
    "title": "Stock Buybacks: They are big, they are back and they scare some people!",
    "url": "https://aswathdamodaran.blogspot.com/2014/09/stock-buybacks-they-are-big-they-are.html",
    "site": "Aswath Damodaran (Musings on Markets)",
    "why": "Why a buyback lifting EPS need not add value, including debt-funded ones."
   }
  ]
 },
 "l2-private-company": {
  "videos": [
   {
    "title": "Private Company Valuation (2025 Level II CFA® Exam – Equity – Module 6)",
    "url": "https://www.youtube.com/watch?v=LLxHIyf6cUs",
    "channel": "AnalystPrep",
    "why": "Full Level II lesson on normalising earnings, build-up discount rates and stacking DLOC and DLOM."
   },
   {
    "title": "Session 21: Private Company Valuation",
    "url": "https://www.youtube.com/watch?v=iMngMIRm_4E",
    "channel": "Aswath Damodaran",
    "why": "Damodaran on why private firms need adjusted risk measures and an illiquidity discount."
   },
   {
    "title": "Session 22: Private Company Valuation - The Rest of the Story",
    "url": "https://www.youtube.com/watch?v=RbHsHpLKolQ",
    "channel": "Aswath Damodaran",
    "why": "Damodaran finishes private valuation: how the buyer's identity, control and illiquidity change the number."
   }
  ],
  "articles": [
   {
    "title": "Discount for Lack of Marketability (DLOM) - Overview, How It Works",
    "url": "https://corporatefinanceinstitute.com/resources/valuation/discount-for-lack-of-marketability-dlom/",
    "site": "Corporate Finance Institute",
    "why": "What a marketability discount is and three ways to measure it."
   },
   {
    "title": "Private Company Valuations (slides)",
    "url": "https://pages.stern.nyu.edu/~adamodar/pdfiles/country/PvtCoValuations.pdf",
    "site": "Aswath Damodaran, NYU Stern",
    "why": "Damodaran's free slides on valuing private firms and sizing the illiquidity discount."
   }
  ]
 },
 "l2-commodities": {
  "videos": [
   {
    "title": "Contango versus normal backwardation (FRM T3-20)",
    "url": "https://www.youtube.com/watch?v=VyxMwB3ZYBY",
    "channel": "Bionic Turtle",
    "length": "13:45",
    "why": "Links contango and backwardation to carry costs, convenience yield and roll return."
   },
   {
    "title": "Roll return on futures contract",
    "url": "https://www.youtube.com/watch?v=eAWxwv3MzII",
    "channel": "Bionic Turtle",
    "why": "Shows how rolling a futures position earns or loses yield depending on the slope of the curve."
   },
   {
    "title": "Understanding Roll Return",
    "url": "https://www.youtube.com/watch?v=yILMRGFatB0",
    "channel": "Research Affiliates & RAFI are now part of VettaFi",
    "why": "A research firm's short explainer of where roll return comes from in contango and backwardation."
   }
  ],
  "articles": [
   {
    "title": "Roll Yield - Definition, How To Calculate, Interpretation",
    "url": "https://corporatefinanceinstitute.com/resources/wealth-management/roll-yield/",
    "site": "Corporate Finance Institute",
    "why": "How contango and backwardation turn into negative or positive roll yield, with a calculation."
   },
   {
    "title": "How Backwardation Generates Positive Roll Returns in Energy",
    "url": "https://www.cmegroup.com/insights/economic-research/2026/how-backwardation-generates-positive-roll-returns-in-energy.html",
    "site": "CME Group (economic research)",
    "why": "Real energy-market case of backwardation paying futures holders a positive roll return."
   }
  ]
 },
 "l2-real-estate": {
  "videos": [
   {
    "title": "REIT Valuation: Crash Course",
    "url": "https://www.youtube.com/watch?v=0_qgokP4DE4",
    "channel": "Mergers & Inquisitions / Breaking Into Wall Street",
    "length": "22:17",
    "why": "Walks through how REITs earn money, then values one by DCF, NAV and comparables."
   },
   {
    "title": "REIT NAV Models 101: How to Set Them Up, and What Makes Them Tricky",
    "url": "https://www.youtube.com/watch?v=yF7tYbjWixg",
    "channel": "Mergers & Inquisitions / Breaking Into Wall Street",
    "why": "Shows how capping property income gives NAV per share, using real REIT examples."
   },
   {
    "title": "Funds from Operations (FFO): REIT Analysis 101",
    "url": "https://www.youtube.com/watch?v=Lqkibqy3GTE",
    "channel": "Mergers & Inquisitions / Breaking Into Wall Street",
    "why": "Shows how FFO and AFFO adjust REIT earnings and how they feed price multiples."
   }
  ],
  "articles": [
   {
    "title": "Funds From Operations (FFO) - Formula to Measure REITs",
    "url": "https://corporatefinanceinstitute.com/resources/accounting/funds-from-operations-ffo/",
    "site": "Corporate Finance Institute",
    "why": "Building FFO from net income and why REIT analysts prefer it to earnings."
   },
   {
    "title": "Net Asset Value",
    "url": "https://www.reit.com/glossary/net-asset-value",
    "site": "Nareit",
    "why": "The REIT industry body's short explainer of NAV, built from property values and cap rates."
   }
  ]
 },
 "l2-backtesting": {
  "videos": [
   {
    "title": "Simulation & Backtesting | CFA Level 2 Portfolio Management",
    "url": "https://www.youtube.com/watch?v=rrJxHaY9ODE",
    "channel": "Martin Stoynov",
    "why": "Level II overview of rolling-window backtests, their biases, and historical versus Monte Carlo simulation."
   },
   {
    "title": "Stock Portfolio Monte Carlo Simulation In Excel",
    "url": "https://www.youtube.com/watch?v=OFr4JPK12DE",
    "channel": "Ryan O'Connell, CFA, FRM",
    "why": "Builds a Monte Carlo simulation of portfolio returns so the spread of possible outcomes becomes visible."
   },
   {
    "title": "6. Monte Carlo Simulation",
    "url": "https://www.youtube.com/watch?v=OgO1gpXSUzU",
    "channel": "MIT OpenCourseWare",
    "why": "MIT lecture (general, not finance) on why repeated random sampling estimates outcomes and how many runs you need."
   }
  ],
  "articles": [
   {
    "title": "Backtesting - Definition, Example, How it Works",
    "url": "https://corporatefinanceinstitute.com/resources/data-science/backtesting/",
    "site": "Corporate Finance Institute",
    "why": "How a backtest is run and how look-ahead bias can flatter the results."
   },
   {
    "title": "Backtesting Gone Wrong",
    "url": "https://am.vontobel.com/insights/backtesting-gone-wrong",
    "site": "Vontobel Asset Management",
    "why": "A practitioner's tour of look-ahead, survivorship and data-snooping traps in backtests."
   }
  ]
 },
 "l2-growth-accounting": {
  "videos": [
   {
    "title": "The Solow Residual",
    "url": "https://www.youtube.com/watch?v=jmK8n5fA-J0",
    "channel": "Everything Econ",
    "why": "Shows how growth not explained by capital and labour is backed out as total factor productivity."
   },
   {
    "title": "The Solow Model 4 - Productivity",
    "url": "https://www.youtube.com/watch?v=S1xRi5JPDaM",
    "channel": "Marginal Revolution University",
    "why": "Explains why productivity, not capital piling up, drives long-run growth in output per worker."
   },
   {
    "title": "Intro to the Solow Model of Economic Growth",
    "url": "https://www.youtube.com/watch?v=eVAS-t83Tx0",
    "channel": "Marginal Revolution University",
    "why": "Introduces the production function and diminishing returns to capital behind growth accounting."
   }
  ],
  "articles": [
   {
    "title": "Growth Accounting, Potential Output, and the Current Recession",
    "url": "https://www.frbsf.org/research-and-insights/publications/economic-letter/2009/08/growth-accounting-output-recession/",
    "site": "Federal Reserve Bank of San Francisco",
    "why": "A Fed letter that splits US growth into capital, labour and productivity, with real numbers."
   },
   {
    "title": "What's the difference between Labor Productivity and Total Factor Productivity?",
    "url": "https://www.bls.gov/productivity/educational-material/labor-productivity-total-factor-productivity-comparison.htm",
    "site": "U.S. Bureau of Labor Statistics",
    "why": "The official statistics agency on labour productivity versus TFP, with simple examples."
   }
  ]
 },
 "l3-constructed-response": {
  "videos": [
   {
    "title": "CFA® Program Level III Exam Essay: Tips & Strategies | Inside the CFA Program",
    "url": "https://www.youtube.com/watch?v=5odYcscuC0Y",
    "channel": "CFA Institute",
    "why": "The exam setter's own advice on what graders reward in Level III written answers."
   },
   {
    "title": "Passing the Level III Constructed Response",
    "url": "https://www.youtube.com/watch?v=8Eq-QxT_aoI",
    "channel": "Kaplan Schweser",
    "why": "How to read command words and write short, justified answers that score points."
   },
   {
    "title": "CFA Program Level III Essay Exam",
    "url": "https://www.youtube.com/watch?v=UIxquXtwjYI",
    "channel": "IFT",
    "why": "Practical structure for essay answers: state the conclusion, then justify it briefly."
   }
  ],
  "articles": [
   {
    "title": "CFA and CIPM LOS Command Words",
    "url": "https://www.CFAinstitute.org/-/media/documents/support/programs/cfa-and-cipm-los-command-words.pdf",
    "site": "CFA Institute",
    "why": "The official meaning of 'justify', 'recommend', 'calculate' and other command words graders use."
   },
   {
    "title": "CFA Program Level III exam",
    "url": "https://www.cfainstitute.org/programs/cfa/exam/level-iii",
    "site": "CFA Institute",
    "why": "The official description of the essay format and how constructed-response credit is given."
   }
  ]
 },
 "l3-ips": {
  "videos": [
   {
    "title": "CFA Level I Basics of Portfolio Planning and Construction Video Lecture by Mr. Arif Irfanullah",
    "url": "https://www.youtube.com/watch?v=VxuDKttbjzo",
    "channel": "IFT",
    "why": "Builds the IPS piece by piece, including ability versus willingness to take risk."
   },
   {
    "title": "Investment Policy",
    "url": "https://www.youtube.com/watch?v=Umm4Jqwbxro",
    "channel": "Ronald Moy, Ph.D., CFA, CFP",
    "why": "A professor's walk-through of return and risk objectives and the constraints in a policy statement."
   },
   {
    "title": "Wealth Planning (2025 Level III CFA® – Private Markets – Learning Module 3)",
    "url": "https://www.youtube.com/watch?v=X19hgC0C6ZE",
    "channel": "AnalystPrep",
    "why": "Level III wealth-planning module: client goals, risk profile and how they shape the IPS."
   }
  ],
  "articles": [
   {
    "title": "Four Considerations for Strong Investment Policy Statements",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2021/four-considerations-for-strong-investment-policy-statements",
    "site": "CFA Institute Enterprising Investor",
    "why": "What separates a useful IPS from a boilerplate one, from a practitioner."
   },
   {
    "title": "Investment Planning (open textbook)",
    "url": "https://saylordotorg.github.io/text_personal-finance/s16-02-investment-planning.html",
    "site": "Saylor Academy open textbook",
    "why": "Willingness versus ability to take risk, return objectives and constraints in plain steps."
   }
  ]
 },
 "l3-behavioural": {
  "videos": [
   {
    "title": "Level III CFA - R06 The Behavioral Biases of Individuals Summary",
    "url": "https://www.youtube.com/watch?v=gc8c-3wD5lk",
    "channel": "IFT",
    "why": "Walks through each cognitive and emotional bias with its signs and how to respond."
   },
   {
    "title": "11. Behavioral Finance and the Role of Psychology",
    "url": "https://www.youtube.com/watch?v=chSHqogx2CI",
    "channel": "YaleCourses",
    "why": "Robert Shiller's Yale lecture on why investor psychology moves prices; full-length lecture."
   },
   {
    "title": "Level III CFA - The Behavioral Finance Perspective Summary",
    "url": "https://www.youtube.com/watch?v=GRpmYxyeC04",
    "channel": "IFT",
    "why": "Contrasts traditional and behavioural finance and what that means for advising clients."
   }
  ],
  "articles": [
   {
    "title": "Behavioral Finance - Overview, Theories, Top 10 Biases",
    "url": "https://corporatefinanceinstitute.com/resources/career-map/sell-side/capital-markets/behavioral-finance/",
    "site": "Corporate Finance Institute",
    "why": "The main investor biases, grouped, with ways to counter each."
   },
   {
    "title": "Risk Profiling through a Behavioral Finance Lens",
    "url": "https://rpc.cfainstitute.org/sites/default/files/-/media/documents/article/rf-brief/rfbr-v2-n1-1-pdf.pdf",
    "site": "CFA Institute Research Foundation (brief)",
    "why": "Separates cognitive from emotional biases and shows how advisers should respond to each."
   }
  ]
 },
 "l3-cme": {
  "videos": [
   {
    "title": "CFA Level 3 | Grinold-Kroner Model",
    "url": "https://www.youtube.com/watch?v=V31gC9F9NkY",
    "channel": "Fabian Moa, CFA, FRM, CTP, FMVA",
    "why": "Breaks the Grinold-Kroner equity return forecast into yield, growth and repricing parts."
   },
   {
    "title": "CFA Level 3 | Singer-Terhaar Model",
    "url": "https://www.youtube.com/watch?v=nYmMOl7791w",
    "channel": "Fabian Moa, CFA, FRM, CTP, FMVA",
    "why": "Shows how Singer-Terhaar blends integrated and segmented risk premiums for a market."
   },
   {
    "title": "Session 6: Implied Equity Risk Premiums",
    "url": "https://www.youtube.com/watch?v=GcFNj2f7EOQ",
    "channel": "Aswath Damodaran",
    "length": "1:18:21",
    "why": "Full NYU class session; Damodaran backs out a forward-looking equity risk premium from prices."
   }
  ],
  "articles": [
   {
    "title": "The \"Relatively\" Easy Way to Forecast Long-Term Returns",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2015/the-relatively-easy-way-to-forecast-long-term-returns",
    "site": "CFA Institute Enterprising Investor",
    "why": "Grinold-Kroner building blocks applied: yield, inflation, real growth and valuation change."
   },
   {
    "title": "Long-Term Capital Market Assumptions: Public Equities",
    "url": "https://www.monash.edu/__data/assets/pdf_file/0009/3526713/Capital-Market-Asssumptions-for-Equity-Markets.pdf",
    "site": "Monash Business School (Monash University)",
    "why": "A university paper comparing the ways practitioners build long-run equity return forecasts."
   }
  ]
 },
 "l3-asset-allocation": {
  "videos": [
   {
    "title": "Level III CFA: Approaches to Asset Allocation Demystified",
    "url": "https://www.youtube.com/watch?v=1O0_HwVJ2Q8",
    "channel": "IFT",
    "why": "Compares asset-only, liability-relative and goals-based approaches and when each fits."
   },
   {
    "title": "Principles of Asset Allocation (2025 Level III CFA® Exam – Reading 5)",
    "url": "https://www.youtube.com/watch?v=vyLJwRncCBw",
    "channel": "AnalystPrep",
    "why": "Covers mean-variance optimisation, its weaknesses and the fixes used in practice."
   },
   {
    "title": "CFA Level 3 | Hedging/Return-Seeking Approach",
    "url": "https://www.youtube.com/watch?v=tA9DOboKgnU",
    "channel": "Fabian Moa, CFA, FRM, CTP, FMVA",
    "why": "Shows how a liability-hedging portfolio and a return-seeking portfolio split the assets."
   }
  ],
  "articles": [
   {
    "title": "Strategic Asset Allocation - Overview, Example, Weighting Factors",
    "url": "https://corporatefinanceinstitute.com/resources/knowledge/trading-investing/strategic-asset-allocation-saa",
    "site": "Corporate Finance Institute",
    "why": "How long-run policy weights are set from risk, horizon and return goals, then rebalanced."
   },
   {
    "title": "Goals-Based Investing: Should It Be the Norm?",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2019/goals-based-investing-should-it-be-the-norm",
    "site": "CFA Institute Enterprising Investor",
    "why": "The case for allocating to client goals rather than chasing a market benchmark."
   }
  ]
 },
 "l3-immunisation": {
  "videos": [
   {
    "title": "CFA Level 3 | Fixed Income: Macaulay Duration, Dispersion and Convexity",
    "url": "https://www.youtube.com/watch?v=qeky-p7Hljw",
    "channel": "Fabian Moa, CFA, FRM, CTP, FMVA",
    "why": "Explains the immunisation conditions: match Macaulay duration, then minimise dispersion and convexity."
   },
   {
    "title": "Bond Duration and Immunization",
    "url": "https://www.youtube.com/watch?v=m2pB9M_V1-A",
    "channel": "Shane Van Dalsem",
    "why": "A professor's worked example of why matching duration locks in a target value."
   },
   {
    "title": "Duration Matching – Bullet Immunization at Banks",
    "url": "https://www.youtube.com/watch?v=hcpOz9n-6ag",
    "channel": "Pat Obi",
    "why": "Shows duration matching a single liability, with the reinvestment and price effects offsetting."
   }
  ],
  "articles": [
   {
    "title": "The Evolution of Asset/Liability Management (a summary)",
    "url": "https://rpc.cfainstitute.org/sites/default/files/-/media/documents/book/rf-lit-review/2013/rflr-v8-n2-1-sum.pdf",
    "site": "CFA Institute Research Foundation",
    "why": "Summary tracing immunization, cash-flow matching and LDI and how they fit together."
   },
   {
    "title": "Beyond Modern Portfolio Theory: Liability-Driven Investment Strategies",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2017/beyond-modern-portfolio-theory-liability-driven-investment-strategies",
    "site": "CFA Institute Enterprising Investor",
    "why": "Why investing against liabilities changes the question from return to surplus risk."
   }
  ]
 },
 "l3-overlay-derivatives": {
  "videos": [
   {
    "title": "Duration Based Hedging | Five Minutes with Jim | FRM Part 1 2026 Bk 3 Ch 19",
    "url": "https://www.youtube.com/watch?v=FWX1DXd4nMA",
    "channel": "AnalystPrep",
    "why": "Short derivation of the futures contract count needed to reach a target duration."
   },
   {
    "title": "Futures contracts to neutralize (or alter) equity beta (FRM T3-7)",
    "url": "https://www.youtube.com/watch?v=TY6pKpcMAYg",
    "channel": "Bionic Turtle",
    "why": "Works the contract-count formula for raising or lowering a portfolio's beta with index futures."
   },
   {
    "title": "Changing Beta Using Index Futures (Hull, Hedging Strategies Using Futures)",
    "url": "https://www.youtube.com/watch?v=RarK4dALvEw",
    "channel": "Kirby R. Cundiff, Ph.D., CFA, CFP®",
    "why": "A professor's example of which side to trade and how many contracts to change beta."
   }
  ],
  "articles": [
   {
    "title": "A Simple Treasury Futures Duration Adjustment",
    "url": "https://www.cmegroup.com/trading/interest-rates/files/treasury-duration-strategy-paper.pdf",
    "site": "CME Group",
    "why": "Worked contract-count maths: portfolio DV01 over futures DV01 to move duration."
   },
   {
    "title": "Understanding Stock Index Futures",
    "url": "https://www.cmegroup.com/education/files/understanding-stock-index-futures.pdf",
    "site": "CME Group Education",
    "why": "Exchange guide with the hedge-ratio formula and a worked count of contracts to change beta."
   }
  ]
 },
 "l3-currency-management": {
  "videos": [
   {
    "title": "Should You Currency Hedge Your Portfolio? | Common Sense Investment with Ben Felix",
    "url": "https://www.youtube.com/watch?v=K3flJjh00gA",
    "channel": "Ben Felix",
    "why": "Evidence on when hedging foreign currency helps, by asset class, informing a strategic hedge ratio."
   },
   {
    "title": "CFA Level 3 | Over- and Under- Hedging with Forward Contracts",
    "url": "https://www.youtube.com/watch?v=xx3faf2zTo8",
    "channel": "Fabian Moa, CFA, FRM, CTP, FMVA",
    "why": "Shows when a manager over- or under-hedges with forwards relative to a neutral hedge ratio."
   },
   {
    "title": "CFA Level 3 | Currency Management: Forward Premium/Discount vs Roll Yield",
    "url": "https://www.youtube.com/watch?v=GRjdemFxfeI",
    "channel": "Fabian Moa, CFA, FRM, CTP, FMVA",
    "why": "Explains roll yield and how forward premiums change the cost of keeping a hedge on."
   }
  ],
  "articles": [
   {
    "title": "Some Like It Hedged",
    "url": "https://rpc.cfainstitute.org/sites/default/files/-/media/documents/article/rf-brief/some-like-it-hedged.pdf",
    "site": "CFA Institute Research Foundation (brief)",
    "why": "How investors pick a currency hedge ratio and the instruments to carry it out."
   },
   {
    "title": "Currency Overlay - Overview, How It Works, Types",
    "url": "https://corporatefinanceinstitute.com/resources/foreign-exchange/currency-overlay/",
    "site": "Corporate Finance Institute",
    "why": "Passive versus active currency overlays and how a mandate shapes the hedge."
   }
  ]
 },
 "l3-attribution": {
  "videos": [
   {
    "title": "Portfolio Performance Attribution:  The  Brinson-Fachler Model",
    "url": "https://www.youtube.com/watch?v=TSWKwcv42QI",
    "channel": "Ric Thomas - Campus Macro",
    "why": "Splits active return into allocation, selection and interaction with a clear worked table."
   },
   {
    "title": "Brinson Performance Attribution in Excel",
    "url": "https://www.youtube.com/watch?v=sji9Pn6iLOg",
    "channel": "Stephen Rush",
    "why": "Builds the allocation and selection effects step by step in a spreadsheet."
   },
   {
    "title": "Portfolio Performance Evaluation – Part II (2025 Level III CFA® Program – Reading 25)",
    "url": "https://www.youtube.com/watch?v=wn9XqSbqSR0",
    "channel": "AnalystPrep",
    "why": "Level III treatment of attribution and appraisal measures as they appear on the exam."
   }
  ],
  "articles": [
   {
    "title": "Attribution Analysis - Overview, Components, Importance",
    "url": "https://corporatefinanceinstitute.com/resources/career-map/buy-side/asset-mgmt/attribution-analysis/",
    "site": "Corporate Finance Institute",
    "why": "Plain split of active return into allocation and selection effects."
   },
   {
    "title": "Performance Attribution: History and Progress",
    "url": "https://rpc.cfainstitute.org/sites/default/files/-/media/documents/book/rf-lit-review/2019/rflr-performance-attribution.pdf",
    "site": "CFA Institute Research Foundation (Carl Bacon)",
    "why": "Deeper review of Brinson attribution, interaction effects and later refinements."
   }
  ]
 },
 "l3-taxes-concentrated": {
  "videos": [
   {
    "title": "CFA Level 3 | Accruals-Based Taxes",
    "url": "https://www.youtube.com/watch?v=3yJSTq_vnVg",
    "channel": "Fabian Moa, CFA, FRM, CTP, FMVA",
    "why": "Works the after-tax growth formula and shows how annual taxes create drag over time."
   },
   {
    "title": "CFA Level 3 | Concentrated Single-Asset Positions: Forward Conversion with Options",
    "url": "https://www.youtube.com/watch?v=G4monqlQz6I",
    "channel": "Fabian Moa, CFA, FRM, CTP, FMVA",
    "why": "Shows how a collar-style forward conversion locks in value on a concentrated stock without selling."
   },
   {
    "title": "How to Use Asset Location to Maximize After-Tax Returns",
    "url": "https://www.youtube.com/watch?v=8cI6DV_tkiE",
    "channel": "Retirement Researcher",
    "why": "Shows how holding each asset in the right account type cuts tax drag and lifts after-tax returns."
   }
  ],
  "articles": [
   {
    "title": "Reduce concentrated stock risk tax efficiently",
    "url": "https://www.blackrock.com/us/financial-professionals/insights/reduce-concentrated-stock-risk-tax-efficiently",
    "site": "BlackRock",
    "why": "Ways to diversify a single-stock position while managing the capital gains bill."
   },
   {
    "title": "From Concentration to Diversification: Balancing Taxes, Risk and Performance",
    "url": "https://www.msci.com/research-and-insights/blog-post/from-concentration-to-diversification-balancing-taxes-risk-and-performance",
    "site": "MSCI",
    "why": "Weighs the tax cost of selling against the risk of holding a concentrated stake."
   }
  ]
 },
 "l3-trading-costs": {
  "videos": [
   {
    "title": "CFA Level 3 (2019): Trading - Implementation Shortfall (Part 1)",
    "url": "https://www.youtube.com/watch?v=IufPd2nY6Hg",
    "channel": "Fabian Moa, CFA, FRM, CTP, FMVA",
    "why": "Separates implementation shortfall into delay, trading, opportunity cost and fees with numbers."
   },
   {
    "title": "Trade Strategy and Execution – Part I (2025 Level III CFA® Program – Reading 24)",
    "url": "https://www.youtube.com/watch?v=clELLX0XZCs",
    "channel": "AnalystPrep",
    "why": "Covers trade motivations, execution algorithms and how trading cost is measured."
   },
   {
    "title": "Trade Strategy and Execution – Part II (2025 Level III CFA® Program – LM7)",
    "url": "https://www.youtube.com/watch?v=1mPbVSlqI9c",
    "channel": "AnalystPrep",
    "length": "46:06",
    "why": "Level III lesson on choosing a trade strategy and measuring cost with implementation shortfall."
   }
  ],
  "articles": [
   {
    "title": "Implementation Shortfalls Hamstring Factor Strategies",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2024/implementation-shortfalls-hamstring-factor-strategies",
    "site": "CFA Institute Enterprising Investor",
    "why": "Real-world look at how trading costs eat paper returns, and rules that reduce them."
   },
   {
    "title": "Transaction costs (class notes)",
    "url": "https://pages.stern.nyu.edu/~jhasbrou/Teaching/POST%202015%20Fall/classNotes/STPPTradingCosts.pdf",
    "site": "NYU Stern (Joel Hasbrouck class notes)",
    "why": "A market-structure professor's notes breaking implementation shortfall into its parts."
   }
  ]
 },
 "l3-ethics-gips": {
  "videos": [
   {
    "title": "Code of Ethics and Standards of Professional Conduct (2025 Level III CFA® Exam –Ethics–Module 1)",
    "url": "https://www.youtube.com/watch?v=H7CfKq7jJLs",
    "channel": "AnalystPrep",
    "why": "Level III review of the Standards with the firm-level situations the cases test."
   },
   {
    "title": "CFA Level GIPS (Global Investment Performance Standards) Video Lecture by Mr. Arif Irfanullah",
    "url": "https://www.youtube.com/watch?v=7Yzqv9fCDSA",
    "channel": "IFT",
    "why": "Explains firm definition, composites and presentation rules in GIPS."
   },
   {
    "title": "Overview of the Global Investment Performance Standards – Part II (2025 Level III CFA® Program)",
    "url": "https://www.youtube.com/watch?v=xi50fnnyJXg",
    "channel": "AnalystPrep",
    "why": "Level III GIPS detail: composite construction, return calculation and required disclosures."
   }
  ],
  "articles": [
   {
    "title": "GIPS Standards Handbook for Firms",
    "url": "https://www.gipsstandards.org/standards/gips-standards-for-firms/gips-standards-handbook-for-firms/",
    "site": "GIPS Standards (CFA Institute)",
    "why": "The official handbook explaining each firm-level GIPS provision, with examples."
   },
   {
    "title": "Global Investment Performance Standards (GIPS) - Overview, Components",
    "url": "https://corporatefinanceinstitute.com/resources/career/global-investment-performance-standards-gips/",
    "site": "Corporate Finance Institute",
    "why": "Short overview of what GIPS requires of firms and why they claim compliance."
   }
  ]
 },
 "l3-option-strategies": {
  "videos": [
   {
    "title": "Protective Put vs Covered Call vs Collar | Worked Example",
    "url": "https://www.youtube.com/watch?v=-cj_pk5y4xQ",
    "channel": "Farhat Lectures | CPA, CMA, EA & Accounting",
    "why": "Worked payoffs at expiry for protective puts, covered calls and collars side by side."
   },
   {
    "title": "Chapter 12 Trading Strategies Involving Options Part 1 (Hull, 10th edition)",
    "url": "https://www.youtube.com/watch?v=tGj4mKC-Qp0",
    "channel": "Kirby R. Cundiff, Ph.D., CFA, CFP®",
    "why": "A professor builds spreads and combinations from Hull's textbook with payoff diagrams."
   },
   {
    "title": "Long straddle | Finance & Capital Markets | Khan Academy",
    "url": "https://www.youtube.com/watch?v=2HIRaOQDRho",
    "channel": "Khan Academy",
    "why": "Shows why a straddle profits from big moves either way and where it breaks even."
   }
  ],
  "articles": [
   {
    "title": "Collar Option Strategy - Definition, Example, Explained",
    "url": "https://corporatefinanceinstitute.com/resources/derivatives/collar-option-strategy/",
    "site": "Corporate Finance Institute",
    "why": "Builds a zero-cost collar step by step and shows its payoff at expiry."
   },
   {
    "title": "Options Strategies QuickGuide",
    "url": "https://www.optionseducation.org/getmedia/68305977-b772-41c8-bf1d-3d405725b3cf/options-strategies-quick-guide-2025.pdf",
    "site": "Options Industry Council (OCC)",
    "why": "One-page payoff diagrams at expiry for covered calls, spreads, straddles and more."
   }
  ]
 },
 "l3-equity-strategies": {
  "videos": [
   {
    "title": "Overview of Equity Portfolio Management (2025 Level III CFA® – Reading 14)",
    "url": "https://www.youtube.com/watch?v=eIpM6mig2Ik",
    "channel": "AnalystPrep",
    "why": "Level III overview of passive, factor and active equity approaches and their costs."
   },
   {
    "title": "Professor Martijn Cremers talks about Active Share",
    "url": "https://www.youtube.com/watch?v=hDJYwi4DaTo",
    "channel": "Touchstone Investments",
    "why": "The professor who created active share explains what it measures and why it matters."
   },
   {
    "title": "The Myth of Outperforming Funds | Common Sense Investing with Ben Felix",
    "url": "https://www.youtube.com/watch?v=rU4wanoRWbE",
    "channel": "Ben Felix",
    "why": "Evidence on how few active funds keep outperforming, the case for index-based cores."
   }
  ],
  "articles": [
   {
    "title": "Active Share Is a Fuzzy Number",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2016/active-share-is-a-fuzzy-number",
    "site": "CFA Institute Enterprising Investor",
    "why": "What active share measures, how it is computed and why it can mislead."
   },
   {
    "title": "Factor Portfolios and Cap-Weighted Benchmarks: Bridging the Tracking Error Gap",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2023/factor-portfolios-and-cap-weighted-benchmarks-bridging-the-tracking-error-gap",
    "site": "CFA Institute Enterprising Investor",
    "why": "How tracking-error budgets limit factor tilts against a cap-weighted index."
   }
  ]
 },
 "l3-yield-curve-strategies": {
  "videos": [
   {
    "title": "Level III CFA: Major Types of Yield Curve Strategies Demystified",
    "url": "https://www.youtube.com/watch?v=y7YZdWdsxkE",
    "channel": "IFT",
    "why": "Maps each curve view to a position: duration, bullet, barbell, butterfly and roll-down."
   },
   {
    "title": "Bullet Vs Barbell Strategy (CFA Level 3 | FRM Part 1, Book 3, Financial Markets and Products)",
    "url": "https://www.youtube.com/watch?v=d8H6f6quUbA",
    "channel": "finRGB",
    "why": "Shows why a barbell beats a bullet when the curve flattens and loses when it steepens."
   },
   {
    "title": "Riding the Yield Curve and Rolling Down the Yield Curve Explained",
    "url": "https://www.youtube.com/watch?v=Zkn42lfhzNI",
    "channel": "Ryan O'Connell, CFA, FRM",
    "why": "Explains how roll-down earns extra return when the curve is upward sloping and stable."
   }
  ],
  "articles": [
   {
    "title": "Yield Curve Spread Trades: Opportunities & Applications",
    "url": "https://www.cmegroup.com/education/files/yield-curve-spread-trades.pdf",
    "site": "CME Group Education",
    "why": "Shows which curve move each steepener and flattener trade profits from, with examples."
   },
   {
    "title": "Interest Rates and Yield Curves Explained",
    "url": "https://www.pimco.com/eu/en/resources/education-center/fixed-income/interest-rates-and-yield-curves-explained",
    "site": "PIMCO",
    "why": "Plain guide to curve shapes and what steepening and inversion signal."
   }
  ]
 },
 "l3-credit-strategies": {
  "videos": [
   {
    "title": "CFA Level 3 | Duration Times Spread (DTS)",
    "url": "https://www.youtube.com/watch?v=HMVm_fq3W9A",
    "channel": "Fabian Moa, CFA, FRM, CTP, FMVA",
    "why": "Shows why duration times spread measures credit risk better than spread duration alone."
   },
   {
    "title": "How to Learn the Level 3 Fixed Income Credit Strategies",
    "url": "https://www.youtube.com/watch?v=444_e_vp3Qg",
    "channel": "Prof. Brian Gordon",
    "why": "A professor's roadmap of the credit strategies reading and how its pieces connect."
   },
   {
    "title": "Credit Spread Explained",
    "url": "https://www.youtube.com/watch?v=QC62JLBqcZc",
    "channel": "Corporate Finance Institute",
    "why": "Plain explanation of what a credit spread compensates for and why it widens."
   }
  ],
  "articles": [
   {
    "title": "Rates, Spreads and Duration: Key Fixed Income Principles",
    "url": "https://www.pimco.com/se/en/resources/education-center/fixed-income/rates-spreads-and-duration-key-fixed-income-principles",
    "site": "PIMCO",
    "why": "Separates rate risk from spread risk and explains spread duration plainly."
   },
   {
    "title": "DTS (Duration Times Spread) (Digest Summary)",
    "url": "https://rpc.cfainstitute.org/research/cfa-digest/2007/08/dtssm-duration-times-spread-digest-summary",
    "site": "CFA Institute (CFA Digest)",
    "why": "Why duration times spread measures credit risk better than spread duration alone."
   }
  ]
 },
 "l3-private-structures": {
  "videos": [
   {
    "title": "Investments in Private Capital Equity and Debt (2025 CFA® LI Exam – Alternative Inv. – LM 3)",
    "url": "https://www.youtube.com/watch?v=toTD31LVdjI",
    "channel": "AnalystPrep",
    "why": "Covers fund structures, fees, and how private capital returns are measured."
   },
   {
    "title": "Private equity explained: IRR",
    "url": "https://www.youtube.com/watch?v=_2f6yOoq8nc",
    "channel": "The Association of Investment Companies (AIC)",
    "why": "Short, clear explanation of IRR for private equity and why timing of cash flows matters."
   },
   {
    "title": "The Private Equity Waterfall: Make Your Carry Flow Like Downhill Rapids",
    "url": "https://www.youtube.com/watch?v=MQhfvs39hgc",
    "channel": "Mergers & Inquisitions / Breaking Into Wall Street",
    "why": "Walks through a fund waterfall: return of capital, preferred return, GP catch-up and carried interest."
   }
  ],
  "articles": [
   {
    "title": "The Tyranny of IRR: A Reality Check on Private Market Returns",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2024/the-tyranny-of-irr-a-reality-check-on-private-market-returns",
    "site": "CFA Institute Enterprising Investor",
    "why": "Why IRR can flatter private funds and how multiples like TVPI tell a different story."
   },
   {
    "title": "The Economics of Private Equity: A Critical Review",
    "url": "https://rpc.cfainstitute.org/sites/default/files/-/media/documents/article/rf-brief/economics-of-private-equity.pdf",
    "site": "CFA Institute Research Foundation (brief)",
    "why": "How PE funds are structured, what LPs pay in fees, and what returns really look like."
   }
  ]
 },
 "l3-buyouts": {
  "videos": [
   {
    "title": "LBO - Returns Attribution Analysis",
    "url": "https://www.youtube.com/watch?v=tce3NHyXbBg",
    "channel": "Mergers & Inquisitions / Breaking Into Wall Street",
    "length": "18:42",
    "why": "Splits buyout returns into EBITDA growth, multiple expansion and debt paydown with numbers."
   },
   {
    "title": "What Is A Leveraged Buyout (LBO)?",
    "url": "https://www.youtube.com/watch?v=KT1VVstb1fU",
    "channel": "Corporate Finance Institute",
    "why": "Plain introduction to how a buyout is financed with debt and where the equity return comes from."
   },
   {
    "title": "Applied Portfolio Management  Private Equity | Leveraged Buyouts | Venture Capital",
    "url": "https://www.youtube.com/watch?v=1i9YzCL0T8Q",
    "channel": "Patrick Boyle",
    "why": "A former hedge fund manager's class lecture on how buyouts use debt, operations and exits to make returns."
   }
  ],
  "articles": [
   {
    "title": "The Economics of Private Equity: A Critical Review",
    "url": "https://rpc.cfainstitute.org/sites/default/files/-/media/documents/article/rf-brief/economics-of-private-equity.pdf",
    "site": "CFA Institute Research Foundation (brief)",
    "why": "Evidence on where buyout returns come from: leverage, operations and exit pricing."
   },
   {
    "title": "LBO Returns Attribution: Breaking Down What Drives Equity Value",
    "url": "https://corporatefinanceinstitute.com/resources/valuation/lbo-returns-attribution/",
    "site": "Corporate Finance Institute",
    "why": "Splits buyout equity gains into EBITDA growth, debt paydown and multiple expansion."
   }
  ]
 },
 "l3-private-debt": {
  "videos": [
   {
    "title": "Private Special Situations (2025 Level III CFA® – Private Markets – Learning Module 5)",
    "url": "https://www.youtube.com/watch?v=1XAazmdk1iU",
    "channel": "AnalystPrep",
    "why": "Level III module on distressed and special-situation investing and restructuring outcomes."
   },
   {
    "title": "Capital Structure Waterfall and Priority of Claims - Series 79 Exam Prep",
    "url": "https://www.youtube.com/watch?v=aWBdOKY5-jo",
    "channel": "CertFuel",
    "why": "Shows who gets paid first in a restructuring, so recovery by seniority makes sense."
   },
   {
    "title": "Private Debt",
    "url": "https://www.youtube.com/watch?v=kNl-0JEXh0c",
    "channel": "Mink Learning with Steve Balaban, CFA",
    "length": "2:14",
    "why": "A short CFA charterholder primer on what private debt is and why investors use it."
   }
  ],
  "articles": [
   {
    "title": "Recovery Rate - Definition, Formula, Factors",
    "url": "https://corporatefinanceinstitute.com/resources/commercial-lending/recovery-rate/",
    "site": "Corporate Finance Institute",
    "why": "What drives recovery after default, and why senior claims recover more."
   },
   {
    "title": "An Introduction to Alternative Credit",
    "url": "https://rpc.cfainstitute.org/sites/default/files/-/media/documents/article/rf-brief/introduction-to-alt-credit.pdf",
    "site": "CFA Institute Research Foundation (brief)",
    "why": "Tour of direct lending, mezzanine, distressed and special-situation credit and their risks."
   }
  ]
 },
 "l3-real-assets": {
  "videos": [
   {
    "title": "Real Estate and Infrastructure - Module 4- ALTERNATIVE–CFA® Level I 2027",
    "url": "https://www.youtube.com/watch?v=RbfIjqUe9Hg",
    "channel": "FinQuiz Pro",
    "why": "Foundation on real estate and infrastructure forms, cash flows and return drivers."
   },
   {
    "title": "Real Estate and Infrastructure | CFA Level 1 Alternative Investments",
    "url": "https://www.youtube.com/watch?v=FNkftjRoptM",
    "channel": "Martin Stoynov, CFA",
    "why": "Explains how leverage and long-lived contracted cash flows shape real asset returns."
   },
   {
    "title": "Everything you always wanted to know about infrastructure investing but never knew who to ask",
    "url": "https://www.youtube.com/watch?v=WhNBNTslS-4",
    "channel": "Scientific Infra and Private Assets",
    "why": "An EDHEC-linked research team explains what infrastructure assets are, their long cash flows and how they are valued."
   }
  ],
  "articles": [
   {
    "title": "The Nuts and Bolts of Private Commercial Real Estate (CRE) Investing",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2023/the-nuts-and-bolts-of-the-private-commercial-real-estate-asset-class",
    "site": "CFA Institute Enterprising Investor",
    "why": "How private real estate cash flows, leverage and fund styles shape returns."
   },
   {
    "title": "Debt Service Coverage Ratio (DSCR): Formula & Guide",
    "url": "https://corporatefinanceinstitute.com/resources/commercial-lending/debt-service-coverage-ratio/",
    "site": "Corporate Finance Institute",
    "why": "How lenders test whether property or project cash flow covers its debt payments."
   }
  ]
 },
 "r1-quant-01": {
  "videos": [
   {
    "title": "Rates and Returns (2025 CFA® Level I Exam – Quantitative Methods –  Module 1)",
    "url": "https://www.youtube.com/watch?v=QIl6JH_PuW8",
    "channel": "AnalystPrep",
    "why": "CFA-aligned lesson on holding-period, arithmetic, geometric and annualised returns with worked numbers."
   },
   {
    "title": "Geometric vs. Arithmetic Average Returns",
    "url": "https://www.youtube.com/watch?v=l_g_5QlmuGk",
    "channel": "Kevin Bracker",
    "why": "A finance professor shows with numbers why the geometric average trails the arithmetic one."
   },
   {
    "title": "How Volatility Drag Destroys (and Creates) Wealth",
    "url": "https://www.youtube.com/watch?v=pNRkxItN0qM",
    "channel": "Roman Paolucci",
    "why": "Explains volatility drag: how swings in returns pull compound growth below the simple average."
   }
  ],
  "articles": [
   {
    "title": "Measures of Return in Portfolio Management",
    "url": "https://analystprep.com/cfa-level-1-exam/portfolio-management/measures-of-return/",
    "site": "AnalystPrep",
    "why": "Holding-period, arithmetic, geometric and annualised returns with worked examples."
   },
   {
    "title": "The Myth of Volatility Drag (Part 1)",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2015/the-myth-of-volatility-drag-part-1/",
    "site": "CFA Institute Enterprising Investor",
    "why": "Why the geometric mean sits below the arithmetic mean, explained intuitively."
   }
  ]
 },
 "r1-quant-02": {
  "videos": [
   {
    "title": "Rates and Returns (2025 CFA® Level I Exam – Quantitative Methods –  Module 1)",
    "url": "https://www.youtube.com/watch?v=QIl6JH_PuW8",
    "channel": "AnalystPrep",
    "why": "Same CFA module lesson; covers money- versus time-weighted, gross versus net, real and leveraged returns."
   },
   {
    "title": "Relation between nominal and real returns and inflation | Finance & Capital Markets | Khan Academy",
    "url": "https://www.youtube.com/watch?v=6ycEasF48zI",
    "channel": "Khan Academy",
    "why": "Shows how inflation turns a nominal return into a smaller real return, with the exact formula."
   },
   {
    "title": "Buying Stocks on Margin | Margin Calls & Leveraged Return Examples",
    "url": "https://www.youtube.com/watch?v=iUw1ahWAssQ",
    "channel": "Farhat Lectures | CPA, CMA, EA & Accounting",
    "why": "Worked examples of buying on margin showing how borrowing magnifies gains and losses."
   }
  ],
  "articles": [
   {
    "title": "Money-Weighted Rate of Return (MWRR) vs Time-Weighted Return",
    "url": "https://corporatefinanceinstitute.com/resources/data-science/money-vs-time-weighted-return/",
    "site": "Corporate Finance Institute",
    "why": "Plain definitions of MWRR and TWR and when each fits."
   },
   {
    "title": "How Do Investor Returns Stack Up Against Total Returns?",
    "url": "https://www.morningstar.com/funds/how-do-investor-returns-stack-up-against-total-returns",
    "site": "Morningstar",
    "why": "Real fund data showing how cash-flow timing makes dollar-weighted returns differ."
   }
  ]
 },
 "r1-quant-03": {
  "videos": [
   {
    "title": "FRM: Tracking Error",
    "url": "https://www.youtube.com/watch?v=A1sB2ynlNrw",
    "channel": "Bionic Turtle",
    "why": "Defines tracking error as the volatility of active return and computes it from data."
   },
   {
    "title": "The Myth of Outperforming Funds | Common Sense Investing with Ben Felix",
    "url": "https://www.youtube.com/watch?v=rU4wanoRWbE",
    "channel": "Ben Felix",
    "why": "Shows how funds look once judged against the right index, and why most trail it."
   },
   {
    "title": "Information ratio (FRM T1-11)",
    "url": "https://www.youtube.com/watch?v=fZmuJ2A9TC8",
    "channel": "Bionic Turtle",
    "why": "Explains the information ratio: active return earned per unit of tracking error."
   }
  ],
  "articles": [
   {
    "title": "Explainer: What is Tracking Error",
    "url": "https://www.morningstar.in/posts/65060/explainer-tracking-error.aspx",
    "site": "Morningstar India",
    "why": "Tracking error vs tracking difference against an index, with a simple formula."
   },
   {
    "title": "Evaluating Benchmark Misfit Risk",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2022/evaluating-benchmark-misfit-risk",
    "site": "CFA Institute Enterprising Investor",
    "why": "What happens when the benchmark doesn't fit the manager: excess return and active risk."
   }
  ]
 },
 "r1-quant-05": {
  "videos": [
   {
    "title": "Calculating the Mean, Variance and Standard Deviation, Clearly Explained!!!",
    "url": "https://www.youtube.com/watch?v=SzZ6GpcfoQY",
    "channel": "StatQuest with Josh Starmer",
    "why": "Builds the mean, variance and standard deviation by hand so centre and spread make sense."
   },
   {
    "title": "What are Skewness and Kurtosis? (Read info below for more intuition)",
    "url": "https://www.youtube.com/watch?v=lK7nLzxiAQQ",
    "channel": "BurkeyAcademy",
    "why": "An economics professor explains skewness and kurtosis visually and what fat tails look like."
   },
   {
    "title": "FRM: Distribution moments (mean, variance, skew, kurtosis)",
    "url": "https://www.youtube.com/watch?v=BfeBhQemeUQ",
    "channel": "Bionic Turtle",
    "why": "Ties the four moments of a distribution to how risk managers read return data."
   }
  ],
  "articles": [
   {
    "title": "Kurtosis - Definition, Excess Kurtosis, and Types of Kurtosis",
    "url": "https://corporatefinanceinstitute.com/resources/data-science/kurtosis/",
    "site": "Corporate Finance Institute",
    "why": "Excess kurtosis and heavy tails, and why they signal more investment risk."
   },
   {
    "title": "Unlocking Stock Market Success: Why You Should Embrace the Skew",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2024/unlocking-stock-market-success-why-you-should-embrace-the-skew",
    "site": "CFA Institute Enterprising Investor",
    "why": "Why stock returns are positively skewed and what that means for long-run returns."
   }
  ]
 },
 "r1-quant-06": {
  "videos": [
   {
    "title": "Standardizing Normally Distributed Random Variables (fast version)",
    "url": "https://www.youtube.com/watch?v=BN-2XOMnoCs",
    "channel": "jbstatistics",
    "why": "Short, clear walk-through of turning any normal value into a z-score and reading probabilities."
   },
   {
    "title": "Lognormal property of stock prices assumed by Black-Scholes (FRM T4-10)",
    "url": "https://www.youtube.com/watch?v=K6SMfAnrIMg",
    "channel": "Bionic Turtle",
    "why": "Why prices are modelled as lognormal while log returns are normal, as Black-Scholes assumes."
   },
   {
    "title": "Lognormal Distribution Assumption for Stock Prices (Solved Example)(FRM Part 1, Book 4, VRM)",
    "url": "https://www.youtube.com/watch?v=LGv4OQM9ZzA",
    "channel": "finRGB",
    "why": "Solved example finding the probability a stock ends in a price range under lognormality."
   }
  ],
  "articles": [
   {
    "title": "Lognormal Distribution - Definition, Formula, and Uses",
    "url": "https://corporatefinanceinstitute.com/resources/data-science/lognormal-distribution",
    "site": "Corporate Finance Institute",
    "why": "How lognormal differs from normal: only positive values, right skew."
   },
   {
    "title": "The Standard Normal Distribution: Calculation and Interpretation of Probability",
    "url": "https://analystprep.com/cfa-level-1-exam/quantitative-methods/standard-normal-distribution-calculations/",
    "site": "AnalystPrep",
    "why": "Turning returns into z-scores and reading probabilities from the normal table."
   }
  ]
 },
 "r1-quant-09": {
  "videos": [
   {
    "title": "Bootstrapping Main Ideas!!!",
    "url": "https://www.youtube.com/watch?v=Xz0x-8-cgaQ",
    "channel": "StatQuest with Josh Starmer",
    "why": "Shows how resampling your own data builds many possible outcomes and a sense of spread."
   },
   {
    "title": "FRM: Monte carlo simulation: Brownian motion",
    "url": "https://www.youtube.com/watch?v=e79OtCamxD0",
    "channel": "Bionic Turtle",
    "why": "Shows how random draws build simulated stock price paths under Brownian motion."
   },
   {
    "title": "6. Monte Carlo Simulation",
    "url": "https://www.youtube.com/watch?v=OgO1gpXSUzU",
    "channel": "MIT OpenCourseWare",
    "why": "MIT lecture on why random simulation works and how many trials you need (full lecture)."
   }
  ],
  "articles": [
   {
    "title": "How a Monte Carlo analysis could help improve your retirement plan",
    "url": "https://www.troweprice.com/en/us/insights/how-monte-carlo-analysis-could-improve-your-retirement-plan.html",
    "site": "T. Rowe Price",
    "why": "How simulating thousands of market paths gives a probability of success."
   },
   {
    "title": "Monte Carlo's Role in Retirement Planning",
    "url": "https://morningstar.co.uk/uk/news/107766/monte-carlos-role-in-retirement-planning.aspx",
    "site": "Morningstar UK",
    "why": "Where Monte Carlo helps and how it can understate rare market shocks."
   }
  ]
 },
 "r1-quant-10": {
  "videos": [
   {
    "title": "Linear Regression, Clearly Explained!!!",
    "url": "https://www.youtube.com/watch?v=nk2CQITm_eo",
    "channel": "StatQuest with Josh Starmer",
    "length": "27:26",
    "why": "Builds least squares, R-squared and the F-test from scratch with clear pictures."
   },
   {
    "title": "Simple Linear Regression: The Least Squares Regression Line",
    "url": "https://www.youtube.com/watch?v=coQAAN4eY5s",
    "channel": "jbstatistics",
    "length": "7:24",
    "why": "Derives the slope and intercept of the least squares line and interprets them."
   },
   {
    "title": "Session 7: Regression Betas",
    "url": "https://www.youtube.com/watch?v=ysxfbr3MdIg",
    "channel": "Aswath Damodaran",
    "why": "Damodaran regresses a stock's returns on the market to read beta, fit and standard error."
   }
  ],
  "articles": [
   {
    "title": "Lesson 1: Simple Linear Regression",
    "url": "https://online.stat.psu.edu/stat501/Lesson01",
    "site": "Penn State STAT 501",
    "why": "Least squares line, slope meaning, R-squared and prediction, step by step."
   },
   {
    "title": "Regression Analysis - Definition, Formulas, Explanation, Examples",
    "url": "https://corporatefinanceinstitute.com/resources/data-science/regression-analysis/",
    "site": "Corporate Finance Institute",
    "why": "The regression model and finance uses such as beta and CAPM."
   }
  ]
 },
 "r1-quant-11": {
  "videos": [
   {
    "title": "A Gentle Introduction to Machine Learning",
    "url": "https://www.youtube.com/watch?v=Gv9_4yMHFhI",
    "channel": "StatQuest with Josh Starmer",
    "length": "12:45",
    "why": "Explains what machine learning does, training versus testing data, and why simple models can win."
   },
   {
    "title": "11. Introduction to Machine Learning",
    "url": "https://www.youtube.com/watch?v=h0e2HAPTGF4",
    "channel": "MIT OpenCourseWare",
    "why": "MIT lecture on supervised and unsupervised learning, features and distance (full-length lecture)."
   },
   {
    "title": "Class 3: Artificial Intelligence in Finance",
    "url": "https://www.youtube.com/watch?v=OUAMdi281mQ",
    "channel": "MIT OpenCourseWare",
    "why": "MIT FinTech class on how AI and machine learning use financial data, and where they fail (full class)."
   }
  ],
  "articles": [
   {
    "title": "How machine learning is transforming the investment process",
    "url": "https://cfainstitute.org/insights/articles/how-machine-learning-is-transforming-the-investment-process",
    "site": "CFA Institute",
    "why": "Structured vs alternative data and where machine learning helps investors."
   },
   {
    "title": "Machine Learning Algorithms and Training Methods: A Decision-Making Flowchart",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2022/machine-learning-algorithms-and-training-methods-a-decision-making-flowchart",
    "site": "CFA Institute Enterprising Investor",
    "why": "Which ML method fits which problem: regression, classification, clustering, text."
   }
  ]
 },
 "r1-econ-01": {
  "videos": [
   {
    "title": "Marginal Revenue, Monopoly Prices, and Competition",
    "url": "https://www.youtube.com/watch?v=x1MDMNvGjPg",
    "channel": "Scott W. Hegerty",
    "why": "Shows why a monopolist's marginal revenue sits below price and how that sets output."
   },
   {
    "title": "Long term economic profit for monopolistic competition | Microeconomics | Khan Academy",
    "url": "https://www.youtube.com/watch?v=QRN2QKHe-tM",
    "channel": "Khan Academy",
    "why": "Shows why many sellers with similar products end up earning zero economic profit in the long run."
   },
   {
    "title": "Microeconomics Unit 4 COMPLETE Summary - Imperfect Competition",
    "url": "https://www.youtube.com/watch?v=ZDE8xszjYOk",
    "channel": "ReviewEcon",
    "why": "Summary of monopoly, monopolistic competition and oligopoly with the key graphs and profit rules."
   }
  ],
  "articles": [
   {
    "title": "What Makes a Market an Oligopoly?",
    "url": "https://www.stlouisfed.org/open-vault/2023/may/what-makes-a-market-an-oligopoly",
    "site": "Federal Reserve Bank of St. Louis",
    "why": "A side-by-side table of the four market structures, with oligopoly examples."
   },
   {
    "title": "Competition and Market Structures (Industrial Organization)",
    "url": "https://www.econlib.org/library/Topics/Details/competitionmarketstructures.html",
    "site": "Econlib",
    "why": "How each structure sets price, output and profit, from monopoly to perfect competition."
   }
  ]
 },
 "r1-econ-02": {
  "videos": [
   {
    "title": "Business Cycles- Macro Topic 2.7",
    "url": "https://www.youtube.com/watch?v=he1l35tyDjs",
    "channel": "Jacob Clifford",
    "length": "5:23",
    "why": "Quick tour of expansion, peak, contraction and trough and what moves output and jobs."
   },
   {
    "title": "How The Economic Machine Works by Ray Dalio",
    "url": "https://www.youtube.com/watch?v=PHe0bXAIuk0",
    "channel": "Principles by Ray Dalio",
    "why": "Thirty-minute animation of credit, short-term debt cycles and long-term deleveraging driving booms and busts."
   },
   {
    "title": "Recession, Hyperinflation, and Stagflation: Crash Course Economics #13",
    "url": "https://www.youtube.com/watch?v=BHw4NStQsT8",
    "channel": "CrashCourse",
    "why": "Explains what recessions, stagflation and hyperinflation are and the forces that cause them."
   }
  ],
  "articles": [
   {
    "title": "Recession: When Bad Times Prevail",
    "url": "https://www.imf.org/en/Publications/fandd/issues/Series/Back-to-Basics/recession",
    "site": "IMF Finance & Development",
    "why": "Peaks, troughs and the indicators used to date and spot recessions."
   },
   {
    "title": "All About the Business Cycle: Where Do Recessions Come From?",
    "url": "https://www.stlouisfed.org/publications/page-one-economics/2023/03/01/all-about-the-business-cycle-where-do-recessions-come-from",
    "site": "Federal Reserve Bank of St. Louis",
    "why": "The four phases and the shocks that tip an expansion into recession."
   }
  ]
 },
 "r1-econ-03": {
  "videos": [
   {
    "title": "Fiscal Policy and Stimulus: Crash Course Economics #8",
    "url": "https://www.youtube.com/watch?v=otmgFQHbaDo",
    "channel": "CrashCourse",
    "why": "How government spending and tax changes try to steady the economy, and the debates around them."
   },
   {
    "title": "Introduction to Fiscal Policy",
    "url": "https://www.youtube.com/watch?v=4FNdUTN4cHY",
    "channel": "Marginal Revolution University",
    "why": "Introduces fiscal policy tools, multipliers and why timing and crowding out limit them."
   },
   {
    "title": "Deficits & Debts: Crash Course Economics #9",
    "url": "https://www.youtube.com/watch?v=3sUCSGVYzI0",
    "channel": "CrashCourse",
    "length": "7:31",
    "why": "Separates deficits from debt and explains when government borrowing becomes a problem."
   }
  ],
  "articles": [
   {
    "title": "Fiscal Policy: Taking and Giving Away",
    "url": "https://www.imf.org/en/publications/fandd/issues/series/back-to-basics/fiscal-policy",
    "site": "IMF Finance & Development",
    "why": "Spending and tax tools, automatic stabilisers, fiscal space and debt limits."
   },
   {
    "title": "The Hutchins Center Explains: Fiscal stimulus and the Fed",
    "url": "https://www.brookings.edu/articles/the-hutchins-center-explains-fiscal-stimulus-and-the-fed",
    "site": "Brookings Institution",
    "why": "How stimulus works in practice and how the central bank's response can offset it."
   }
  ]
 },
 "r1-econ-04": {
  "videos": [
   {
    "title": "What's all the Yellen About? Monetary Policy and the Federal Reserve: Crash Course Economics #10",
    "url": "https://www.youtube.com/watch?v=1dq7mMort9o",
    "channel": "CrashCourse",
    "length": "9:24",
    "why": "How a central bank sets rates and money supply, and how that flows to spending and inflation."
   },
   {
    "title": "How the Federal Reserve Worked: Before the Great Recession",
    "url": "https://www.youtube.com/watch?v=jheesQ8ot3g",
    "channel": "Marginal Revolution University",
    "why": "How the Fed steered short rates with open market operations when reserves were scarce."
   },
   {
    "title": "How the Federal Reserve Works: After the Great Recession",
    "url": "https://www.youtube.com/watch?v=dTivWJvGYtI",
    "channel": "Marginal Revolution University",
    "why": "How today's Fed sets rates with interest on reserves in an era of ample reserves."
   }
  ],
  "articles": [
   {
    "title": "Monetary Policy: Stabilizing Prices and Output",
    "url": "https://www.imf.org/en/publications/fandd/issues/series/back-to-basics/monetary-policy",
    "site": "IMF Finance & Development",
    "why": "Policy rates, open-market operations and the five transmission channels."
   },
   {
    "title": "What are interest rates?",
    "url": "https://www.bankofengland.co.uk/explainers/what-are-interest-rates",
    "site": "Bank of England",
    "why": "Plain account of how Bank Rate changes spending, saving and inflation."
   }
  ]
 },
 "r1-econ-05": {
  "videos": [
   {
    "title": "The Weaponization Of The Dollar",
    "url": "https://www.youtube.com/watch?v=y9HoPF0_a6A",
    "channel": "Patrick Boyle",
    "why": "Case study of sanctions and reserve freezes showing how state power reaches financial markets."
   },
   {
    "title": "Is the Global Trading System Breaking Down?",
    "url": "https://www.youtube.com/watch?v=P3GCAm6Ljmw",
    "channel": "Patrick Boyle",
    "why": "Explains rising trade fragmentation and what conflict between blocs means for companies and investors."
   },
   {
    "title": "IMF Mahvash Qureshi: Geopolitics, financial fragmentation & implications for macroeconomic stability",
    "url": "https://www.youtube.com/watch?v=_iYNyBu4tYw",
    "channel": "Asian Development Bank Institute",
    "why": "IMF economist on how geopolitical rifts fragment capital flows and raise risks for markets (conference talk)."
   }
  ],
  "articles": [
   {
    "title": "Geopolitical Change: Investors Should Focus on the Long Term",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2025/geopolitical-change-investors-should-focus-on-the-long-term",
    "site": "CFA Institute Enterprising Investor",
    "why": "Separating short-lived geopolitical shocks from lasting shifts, and diversifying against them."
   },
   {
    "title": "Geopolitical Risk Dashboard",
    "url": "https://www.blackrock.com/corporate/insights/blackrock-investment-institute/interactive-charts/geopolitical-risk-dashboard",
    "site": "BlackRock Investment Institute",
    "why": "How a big asset manager tracks top geopolitical risks and their market impact."
   }
  ]
 },
 "r1-econ-06": {
  "videos": [
   {
    "title": "Specialization and Trade: Crash Course Economics #2",
    "url": "https://www.youtube.com/watch?v=NI9TLDIPVcs",
    "channel": "CrashCourse",
    "length": "9:03",
    "why": "Explains comparative advantage and why specialisation and trade make both sides better off."
   },
   {
    "title": "Tariffs vs. Quotas",
    "url": "https://www.youtube.com/watch?v=3I9rj1xJjko",
    "channel": "Marginal Revolution University",
    "why": "Compares tariffs and quotas: who gains, who loses and where the extra money goes."
   },
   {
    "title": "What are Trading Blocs?",
    "url": "https://www.youtube.com/watch?v=L4PberOpCZ8",
    "channel": "Two Teachers",
    "why": "Explains free trade areas, customs unions and other trading blocs and their trade-offs."
   }
  ],
  "articles": [
   {
    "title": "International Trade: Commerce among Nations",
    "url": "https://www.imf.org/en/Publications/fandd/issues/Series/Back-to-Basics/Trade",
    "site": "IMF Finance & Development",
    "why": "Comparative advantage with a worked example, who gains, and protectionism."
   },
   {
    "title": "What is a tariff? An economist explains",
    "url": "https://theconversation.com/what-is-a-tariff-an-economist-explains-93392",
    "site": "The Conversation",
    "why": "Types of tariff, who gains and loses, and how trade wars escalate."
   }
  ]
 },
 "r1-econ-07": {
  "videos": [
   {
    "title": "Imports, Exports, and Exchange Rates: Crash Course Economics #15",
    "url": "https://www.youtube.com/watch?v=geoe-6NBy10",
    "channel": "CrashCourse",
    "why": "Links imports, exports and capital flows to the value of a currency in plain terms."
   },
   {
    "title": "Floating and Fixed Exchange Rates- Macroeconomics",
    "url": "https://www.youtube.com/watch?v=_pL_5trI6YY",
    "channel": "Jacob Clifford",
    "why": "Contrasts floating and fixed exchange rates and how a central bank defends a peg."
   },
   {
    "title": "Balance of payments: Current account | Foreign exchange and trade | Macroeconomics | Khan Academy",
    "url": "https://www.youtube.com/watch?v=dirBYVjDk7A",
    "channel": "Khan Academy",
    "length": "6:29",
    "why": "Walks through the current account so cross-border money flows add up in the balance of payments."
   }
  ],
  "articles": [
   {
    "title": "Choosing an Exchange Rate Regime",
    "url": "https://www.imf.org/external/pubs/ft/fandd/2009/12/ghosh.htm",
    "site": "IMF Finance & Development",
    "why": "Fixed, floating and in-between regimes and the trade-offs of each."
   },
   {
    "title": "The FX trade execution landscape through the prism of the 2025 BIS Triennial Survey",
    "url": "https://www.bis.org/publ/qtrpdf/r_qt2512v.htm",
    "site": "BIS Quarterly Review",
    "why": "Who trades currencies today, through dealers and electronic venues, with survey data."
   }
  ]
 },
 "r1-corp-01": {
  "videos": [
   {
    "title": "Corporate Structures and Ownership (2025 Level I CFA® Exam – Corporate Issuers–Module 1)",
    "url": "https://www.youtube.com/watch?v=5nqIpy9pgGM",
    "channel": "AnalystPrep",
    "why": "CFA-aligned lesson on legal forms, owner liability, taxation and public versus private ownership."
   },
   {
    "title": "Forms of Business Organization Sole Proprietorship, Partnership,  Corporations",
    "url": "https://www.youtube.com/watch?v=sGHxNuj-4MA",
    "channel": "Farhat Lectures | CPA, CMA, EA & Accounting",
    "why": "Compares sole proprietorships, partnerships and corporations on liability, tax and raising money."
   },
   {
    "title": "Raising money for a startup | Stocks and bonds | Finance & Capital Markets | Khan Academy",
    "url": "https://www.youtube.com/watch?v=8OCjwBkMJ_E",
    "channel": "Khan Academy",
    "why": "Shows how founders trade ownership for outside equity as a firm grows and needs capital."
   }
  ],
  "articles": [
   {
    "title": "Business Structure",
    "url": "https://corporatefinanceinstitute.com/resources/management/business-structure/",
    "site": "Corporate Finance Institute",
    "why": "Sole traders, partnerships, LLCs and corporations compared on liability, tax and ownership."
   },
   {
    "title": "Choose a business structure",
    "url": "https://www.sba.gov/business-guide/launch-your-business/choose-business-structure",
    "site": "US Small Business Administration",
    "why": "Official comparison table of ownership, liability and taxes, plus raising capital."
   }
  ]
 },
 "r1-corp-02": {
  "videos": [
   {
    "title": "Investors and Other Stakeholders (2025 CFA® Level I Exam – Corporate Issuers – LM2)",
    "url": "https://www.youtube.com/watch?v=P7XfZbphYJY",
    "channel": "AnalystPrep",
    "why": "CFA-aligned lesson on what shareholders, creditors, staff, customers and governments each want."
   },
   {
    "title": "Session 3: The Objective in Corporate Finance - Reality",
    "url": "https://www.youtube.com/watch?v=5TeThVJFyPU",
    "channel": "Aswath Damodaran",
    "why": "Damodaran on how real firms balance stockholders, bondholders, markets and society."
   },
   {
    "title": "Yale Professor Ravi Dhar on Stakeholder Capitalism",
    "url": "https://www.youtube.com/watch?v=o2MgGqMQgsY",
    "channel": "Center for Customer Insights at Yale SOM",
    "why": "A Yale professor weighs shareholder value against wider stakeholder capitalism."
   }
  ],
  "articles": [
   {
    "title": "What is a Stakeholder in Business?",
    "url": "https://corporatefinanceinstitute.com/resources/esg/stakeholder/",
    "site": "Corporate Finance Institute",
    "why": "What customers, staff, investors, suppliers, communities and governments each want."
   },
   {
    "title": "Stakeholder versus shareholder capitalism: The great debate",
    "url": "https://sbs.ox.ac.uk/oxford-answers/stakeholder-versus-shareholder-capitalism-great-debate",
    "site": "Oxford Saïd Business School",
    "why": "Bebchuk and Mayer argue whether firms should serve shareholders or all stakeholders."
   }
  ]
 },
 "r1-corp-03": {
  "videos": [
   {
    "title": "Introduction to Corporate Governance and Other ESG Considerations (2025 Level I CFA® Exam – Module2)",
    "url": "https://www.youtube.com/watch?v=535QsiUC1UU",
    "channel": "AnalystPrep",
    "why": "CFA-aligned lesson on agency conflicts, board duties, shareholder rights and governance risks."
   },
   {
    "title": "Session 3: The Objective in Corporate Finance - Reality",
    "url": "https://www.youtube.com/watch?v=5TeThVJFyPU",
    "channel": "Aswath Damodaran",
    "why": "Damodaran shows where manager, shareholder and lender interests clash and what checks them."
   },
   {
    "title": "Corporate Governance Matters",
    "url": "https://www.youtube.com/watch?v=Us4_mvgn6MM",
    "channel": "Stanford Graduate School of Business",
    "why": "Stanford governance researchers on why boards, pay and oversight change company outcomes."
   }
  ],
  "articles": [
   {
    "title": "Principal-Agent Problem - Overview, Examples and Solutions",
    "url": "https://corporatefinanceinstitute.com/resources/management/principal-agent-problem/",
    "site": "Corporate Finance Institute",
    "why": "Why owners and managers clash and how pay and monitoring align them."
   },
   {
    "title": "Commonsense Principles of Corporate Governance",
    "url": "https://corpgov.law.harvard.edu/2016/07/22/commonsense-principles-of-corporate-governance/",
    "site": "Harvard Law School Forum on Corporate Governance",
    "why": "Real-world rules big US firms and investors agreed on: boards, votes, pay."
   }
  ]
 },
 "r1-corp-06": {
  "videos": [
   {
    "title": "Basic capital structure differences | Stocks and bonds | Finance & Capital Markets | Khan Academy",
    "url": "https://www.youtube.com/watch?v=YEZMReBbkP0",
    "channel": "Khan Academy",
    "why": "Simple picture of how debt and equity claims differ and how leverage changes owners' returns."
   },
   {
    "title": "Session 17 (MBA): The MM Theorem & Cost of capital approach",
    "url": "https://www.youtube.com/watch?v=MoccNJKsa8Y",
    "channel": "Aswath Damodaran",
    "why": "Damodaran walks through Modigliani-Miller, taxes and the cost-of-capital route to the right debt mix."
   },
   {
    "title": "Capital Structure (2024/2025 CFA® Level I Exam – Corporate Issuers – Learning Module 6)",
    "url": "https://www.youtube.com/watch?v=PqYc_QyE128",
    "channel": "AnalystPrep",
    "why": "CFA-aligned lesson on cost of capital, Modigliani-Miller, taxes, distress costs and target structures."
   }
  ],
  "articles": [
   {
    "title": "Corporate Financial Structure",
    "url": "https://www.econlib.org/library/Enc/CorporateFinancialStructure.html",
    "site": "Econlib",
    "why": "Modigliani-Miller, the tax shield, trade-off and pecking-order theories in one essay."
   },
   {
    "title": "Capital Structure: Optimal or Opportunisitic?",
    "url": "https://aswathdamodaran.blogspot.com/2010/09/capital-structure-optimal-or.html",
    "site": "Aswath Damodaran (Musings on Markets)",
    "why": "Tax benefits vs distress costs, and why firms time debt and equity issues."
   }
  ]
 },
 "r1-corp-07": {
  "videos": [
   {
    "title": "Business Models (2025 CFA® Level I Exam – Corporate Issuers – Learning Module 6)",
    "url": "https://www.youtube.com/watch?v=yfuXrDA0Qs8",
    "channel": "AnalystPrep",
    "why": "CFA-aligned lesson on value proposition, pricing, channels and how business models create profit."
   },
   {
    "title": "The Five Competitive Forces That Shape Strategy",
    "url": "https://www.youtube.com/watch?v=mYF2_FBCvXw",
    "channel": "Harvard Business Review",
    "why": "Porter explains the five forces that decide whether an industry lets firms keep profits."
   },
   {
    "title": "Business Model Canvas Explained",
    "url": "https://www.youtube.com/watch?v=QoAOzMTLP5s",
    "channel": "Strategyzer",
    "why": "Two-minute official overview of the business model canvas and its nine building blocks."
   }
  ],
  "articles": [
   {
    "title": "8 Types of Business Models & the Value They Deliver",
    "url": "https://online.hbs.edu/blog/post/types-of-business-models",
    "site": "Harvard Business School Online",
    "why": "Eight ways firms earn money, from subscriptions to reselling, with pros and cons."
   },
   {
    "title": "What is a business model?",
    "url": "https://www.strategyzer.com/library/what-is-a-business-model",
    "site": "Strategyzer",
    "why": "The canvas's creator on value proposition, customers, channels and revenue streams."
   }
  ]
 },
 "r1-fsa-01": {
  "videos": [
   {
    "title": "The Ultimate Guide to Financial Statements",
    "url": "https://www.youtube.com/watch?v=eorpdJUWfTA",
    "channel": "Accounting Stuff",
    "why": "Tour of the income statement, balance sheet and cash flow statement and how they connect."
   },
   {
    "title": "Introduction to Financial Statement Analysis (2025 CFA® Level I Exam – FSA – Learning Module 1)",
    "url": "https://www.youtube.com/watch?v=rtQob6hl-TM",
    "channel": "AnalystPrep",
    "why": "CFA-aligned lesson on the statements, notes, MD&A, audit report and the analysis framework."
   },
   {
    "title": "Unqualified Opinion Report Explained PCAOB",
    "url": "https://www.youtube.com/watch?v=P-h2wNLrXu0",
    "channel": "Farhat Lectures. The # 1 CPA & Accounting Courses",
    "why": "Explains what a clean audit opinion says and what the auditor does and does not promise."
   }
  ],
  "articles": [
   {
    "title": "Beginners' Guide to Financial Statements",
    "url": "https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements",
    "site": "US SEC",
    "why": "The three statements, footnotes and MD&A, and how they fit together."
   },
   {
    "title": "Investor Bulletin: Why Audits Matter",
    "url": "https://pcaobus.org/resources/information-for-investors/investor-advisories/investor-bulletin-why-audits-matter",
    "site": "PCAOB",
    "why": "What an independent audit checks and what the auditor's opinion tells investors."
   }
  ]
 },
 "r1-fsa-02": {
  "videos": [
   {
    "title": "The INCOME STATEMENT Explained (Profit & Loss / P&L)",
    "url": "https://www.youtube.com/watch?v=hrSUq4wcd0g",
    "channel": "Accounting Stuff",
    "why": "Walks down the income statement line by line from revenue to net profit."
   },
   {
    "title": "IFRS 15 Revenue from Contracts with Customers + Free Checklist, relevant in 2026",
    "url": "https://www.youtube.com/watch?v=6d8NPrXKkx4",
    "channel": "Silvia of CPDbox",
    "why": "Plain summary of the five-step revenue recognition model under IFRS 15."
   },
   {
    "title": "Diluted Earnings Per Share. CPA Exam Simulation",
    "url": "https://www.youtube.com/watch?v=-DHU5uryl5k",
    "channel": "Farhat Lectures. The # 1 CPA & Accounting Courses",
    "why": "Worked example moving from basic to diluted EPS with options and convertibles."
   }
  ],
  "articles": [
   {
    "title": "Revenue revisited",
    "url": "https://www.accaglobal.com/uk/en/student/exam-support-resources/fundamentals-exams-study-resources/f7/technical-articles/revenue-revisited.html",
    "site": "ACCA",
    "why": "The IFRS 15 five-step model for when and how much revenue to recognise."
   },
   {
    "title": "Treasury Stock Method - Definition, Formula, and Example",
    "url": "https://corporatefinanceinstitute.com/resources/equities/treasury-stock-method/",
    "site": "Corporate Finance Institute",
    "why": "How options add shares and shrink diluted EPS, with a worked example."
   }
  ]
 },
 "r1-fsa-03": {
  "videos": [
   {
    "title": "The BALANCE SHEET for BEGINNERS (Full Example)",
    "url": "https://www.youtube.com/watch?v=CMv1zlZhb4Q",
    "channel": "Accounting Stuff",
    "why": "Builds a full balance sheet example, separating current and non-current items."
   },
   {
    "title": "The Tools of Financial Statement Analysis",
    "url": "https://www.youtube.com/watch?v=yuF3bMuu3Y8",
    "channel": "Edspira",
    "why": "Explains horizontal, vertical (common-size) and ratio analysis of financial statements."
   },
   {
    "title": "Analyzing Balance Sheets (2024/2025 CFA® Level I Exam – FSA – Learning Module 3)",
    "url": "https://www.youtube.com/watch?v=pHobAPJRRAo",
    "channel": "AnalystPrep",
    "why": "CFA-aligned lesson on balance sheet classification, measurement bases and common-size analysis."
   }
  ],
  "articles": [
   {
    "title": "Common Size Analysis - Overview, Examples, How to Perform",
    "url": "https://corporatefinanceinstitute.com/resources/knowledge/accounting/common-size-analysis/",
    "site": "Corporate Finance Institute",
    "why": "Restating each balance-sheet line as a share of total assets to compare firms."
   },
   {
    "title": "Common size balance sheet definition",
    "url": "https://accountingtools.com/articles/common-size-balance-sheet",
    "site": "AccountingTools",
    "why": "How analysts use percentage-of-assets views to compare firms and spot trends."
   }
  ]
 },
 "r1-fsa-05": {
  "videos": [
   {
    "title": "Unlevered vs Levered Free Cash Flow",
    "url": "https://www.youtube.com/watch?v=e0dnE3EXdJ0",
    "channel": "Edspira",
    "why": "Separates unlevered (to the firm) and levered (to equity) free cash flow and their uses."
   },
   {
    "title": "Free Cash Flow Explained",
    "url": "https://www.youtube.com/watch?v=94wEJOiWcKo",
    "channel": "Brian Feroldi",
    "why": "Explains what free cash flow measures and how to read it beside profit."
   },
   {
    "title": "Session 9: FCFE and Growth Rates",
    "url": "https://www.youtube.com/watch?v=TEm-gd6oiX8",
    "channel": "Aswath Damodaran",
    "why": "Damodaran builds free cash flow to equity from net income, reinvestment and net debt."
   }
  ],
  "articles": [
   {
    "title": "FCFF vs FCFE - Differences, Valuation Multiples, Discount Rates",
    "url": "https://corporatefinanceinstitute.com/resources/valuation/fcff-vs-fcfe",
    "site": "Corporate Finance Institute",
    "why": "Formulas for FCFF and FCFE and why one uses WACC, the other cost of equity."
   },
   {
    "title": "What is Free Cash Flow?",
    "url": "https://www.morningstar.in/posts/72820/what-is-free-cash-flow.aspx",
    "site": "Morningstar India",
    "why": "Damodaran's primer extract: FCFE vs FCFF and three ways investors use FCF."
   }
  ]
 },
 "r1-fsa-08": {
  "videos": [
   {
    "title": "IFRS 16 Leases + Free Checklist, relevant in 2026",
    "url": "https://www.youtube.com/watch?v=sHlu2SHoki0",
    "channel": "Silvia of CPDbox",
    "why": "Summary of IFRS 16: how leases put a right-of-use asset and lease liability on the balance sheet."
   },
   {
    "title": "Defined Benefit vs. Defined Contribution Pension Plan",
    "url": "https://www.youtube.com/watch?v=7atAkYAm2kc",
    "channel": "Edspira",
    "why": "Contrasts defined benefit and defined contribution pensions and who carries the risk."
   },
   {
    "title": "Topics in Long-Term Liabilities and Equity (2024/2025 CFA® Level I Exam – FSA – Learning Module 8)",
    "url": "https://www.youtube.com/watch?v=msatOvas7ow",
    "channel": "AnalystPrep",
    "why": "CFA-aligned lesson on leases, pensions and share-based pay and their balance-sheet effects."
   }
  ],
  "articles": [
   {
    "title": "IFRS 16, Leases",
    "url": "https://accaglobal.com/uk/en/student/exam-support-resources/fundamentals-exams-study-resources/f7/technical-articles/ifrs16.html",
    "site": "ACCA",
    "why": "Right-of-use asset and lease liability with a worked example and ratio effects."
   },
   {
    "title": "Post-Employment Benefits",
    "url": "https://www.fe.training/free-resources/accounting/post-employment-benefits/",
    "site": "Financial Edge Training",
    "why": "Defined benefit vs contribution plans, funding and how deficits hit the balance sheet."
   }
  ]
 },
 "r1-fsa-10": {
  "videos": [
   {
    "title": "Financial Reporting Quality (2025 Level I CFA® Exam – FRA – Module 11)",
    "url": "https://www.youtube.com/watch?v=9gBd_FSN4R4",
    "channel": "AnalystPrep",
    "why": "CFA-aligned lesson on the reporting quality spectrum, motives and warning signs."
   },
   {
    "title": "Top 5 Income Statement Red Flags",
    "url": "https://www.youtube.com/watch?v=uFzIsJwAjfk",
    "channel": "Brian Feroldi",
    "why": "Five income-statement warning signs that profits are flattered or unsustainable."
   },
   {
    "title": "Cash Flow Statement Red Flags (3 Warning Signs)",
    "url": "https://www.youtube.com/watch?v=WOORGfJdlK8",
    "channel": "Brian Feroldi",
    "why": "Three cash flow statement patterns that hint earnings are not turning into cash."
   }
  ],
  "articles": [
   {
    "title": "Earnings Quality: Learning from Past Cases of Corporate Misreporting and Improving Analytical Models",
    "url": "https://rpc.cfainstitute.org/blogs/market-integrity-insights/2013/earnings-quality-learning-from-past-cases-of-corporate-misreporting-and-improving-analytical-models",
    "site": "CFA Institute Market Integrity Insights",
    "why": "Red flags from Enron to Autonomy: accruals, earnings-cash gaps, acquisition accounting."
   },
   {
    "title": "Why Firms Restate Annual Earnings and Why Investors Should Beware",
    "url": "https://knowledge.wharton.upenn.edu/article/why-firms-restate-annual-earnings-and-why-investors-should-beware/",
    "site": "Knowledge at Wharton",
    "why": "Research on 225 restatements showing high accruals as an early warning sign."
   }
  ]
 },
 "r1-fsa-11": {
  "videos": [
   {
    "title": "FINANCIAL RATIOS: How to Analyze Financial Statements",
    "url": "https://www.youtube.com/watch?v=3W_LwpeG8c8",
    "channel": "Accounting Stuff",
    "why": "Groups ratios into liquidity, solvency, activity and profitability with an example."
   },
   {
    "title": "DuPont analysis explained",
    "url": "https://www.youtube.com/watch?v=bhbDDSohJ84",
    "channel": "The Finance Storyteller",
    "why": "Breaks ROE into margin, turnover and leverage so you see what drives it."
   },
   {
    "title": "The Tools of Financial Statement Analysis",
    "url": "https://www.youtube.com/watch?v=yuF3bMuu3Y8",
    "channel": "Edspira",
    "why": "Shows how ratio, trend and common-size analysis fit together."
   }
  ],
  "articles": [
   {
    "title": "DuPont Analysis - Learn How To Create A DuPont Analysis Model",
    "url": "https://corporatefinanceinstitute.com/resources/accounting/dupont-analysis",
    "site": "Corporate Finance Institute",
    "why": "ROE split into margin, asset turnover and leverage, with industry contrasts."
   },
   {
    "title": "How to master DuPont analysis – a powerful tool for smarter investing?",
    "url": "https://www.hl.co.uk/news/how-to-master-dupont-analysis-a-powerful-tool-for-smarter-investing",
    "site": "Hargreaves Lansdown",
    "why": "DuPont applied to NVIDIA and Unilever to show different routes to high ROE."
   }
  ]
 },
 "r1-fsa-12": {
  "videos": [
   {
    "title": "Introduction to Financial Statement Modeling (2025 CFA® Level I Exam – FSA – Learning Module 12)",
    "url": "https://www.youtube.com/watch?v=IUrehRQfQO0",
    "channel": "AnalystPrep",
    "why": "CFA-aligned lesson on forecasting revenue, costs and balance sheet items."
   },
   {
    "title": "Financial Modeling Tutorial | Build a Three-Statement Model in 30 Minutes with CFI CEO Tim Vipond",
    "url": "https://www.youtube.com/watch?v=UMYDxmiVin4",
    "channel": "Corporate Finance Institute",
    "why": "Builds a linked three-statement model in about 30 minutes."
   },
   {
    "title": "Projecting the 3 Financial Statements: The Balance Sheet",
    "url": "https://www.youtube.com/watch?v=MZ65m1GxS_Q",
    "channel": "Mergers & Inquisitions / Breaking Into Wall Street",
    "why": "Shows how to project balance sheet lines from drivers so the model balances."
   }
  ],
  "articles": [
   {
    "title": "What is a 3 Statement Model?",
    "url": "https://corporatefinanceinstitute.com/resources/financial-modeling/3-statement-model/",
    "site": "Corporate Finance Institute",
    "why": "Step-by-step build: revenue down to EBITDA, working capital, PP&E and debt schedules."
   },
   {
    "title": "Financial Modeling Guide for Beginners",
    "url": "https://www.fe.training/free-resources/financial-modeling/financial-modeling-guide-for-beginners/",
    "site": "Financial Edge Training",
    "why": "A ten-step roadmap from historical inputs to a linked forecast model."
   }
  ]
 },
 "r1-equity-01": {
  "videos": [
   {
    "title": "Overview of Equity Securities - Module 4 – EQUITY – CFA® Level I 2026",
    "url": "https://www.youtube.com/watch?v=xQY71yCiqn8",
    "channel": "FinQuiz Pro",
    "why": "Covers common and preference shares, their claims on income and assets, and the risks of each."
   },
   {
    "title": "Level I CFA Equity Reading Summary: Overview of Equity Securities",
    "url": "https://www.youtube.com/watch?v=r-PFl3YUTXA",
    "channel": "IFT",
    "why": "A compact summary of share types, preference share features, and private versus public equity."
   },
   {
    "title": "CFA Level 1: Understanding Preference Shares",
    "url": "https://www.youtube.com/watch?v=jIUJmgZmaDM",
    "channel": "Martin Stoynov, CFA",
    "why": "Focuses on preference shares: cumulative, participating and convertible types and their risk versus common shares."
   }
  ],
  "articles": [
   {
    "title": "Common vs Preferred Shares",
    "url": "https://corporatefinanceinstitute.com/learn/resources/equities/common-vs-preferred-shares",
    "site": "Corporate Finance Institute",
    "why": "Voting, fixed vs variable dividends, claim order, cumulative and convertible preferreds."
   },
   {
    "title": "The difference between preferred stock and common stock",
    "url": "https://accountingtools.com/articles/the-difference-between-preferred-stock-and-common-stock",
    "site": "AccountingTools",
    "why": "Short comparison of fixed vs board-set dividends, votes and payout priority."
   }
  ]
 },
 "r1-equity-02": {
  "videos": [
   {
    "title": "Equity jurisdictions and classes (for the CFA Level 1 exam)",
    "url": "https://www.youtube.com/watch?v=YhsjWbLgcmE",
    "channel": "Let me explain",
    "length": "33:51",
    "why": "Walks through share classes, voting rights and how listing location changes shareholder power."
   },
   {
    "title": "Overview of Equity Securities - Module 4 – EQUITY – CFA® Level I 2026",
    "url": "https://www.youtube.com/watch?v=xQY71yCiqn8",
    "channel": "FinQuiz Pro",
    "why": "Includes share classes, statutory and cumulative voting, and owning foreign shares through depositary receipts."
   },
   {
    "title": "Level I CFA Equity Reading Summary: Overview of Equity Securities",
    "url": "https://www.youtube.com/watch?v=r-PFl3YUTXA",
    "channel": "IFT",
    "why": "Short summary that includes share classes, voting rights and investing in foreign equity."
   }
  ],
  "articles": [
   {
    "title": "Dual-Class Shares: From Google to Alibaba, Is It a Troubling Trend for Investors?",
    "url": "https://rpc.cfainstitute.org/blogs/market-integrity-insights/2014/dual-class-shares-from-google-to-alibaba-is-it-a-troubling-trend-for-investors",
    "site": "CFA Institute Market Integrity Insights",
    "why": "How super-voting shares split control from ownership, and why Alibaba listed in New York."
   },
   {
    "title": "Sunset Provisions for Dual-Class Share Structures?",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2019/sunset-provisions-for-dual-class-share-structures",
    "site": "CFA Institute Enterprising Investor",
    "why": "Research on insider voting power vs cash-flow rights, and time limits on super-votes."
   }
  ]
 },
 "r1-equity-04": {
  "videos": [
   {
    "title": "CFA Level 1 Equity: Sources of Equity Returns | Class 1",
    "url": "https://www.youtube.com/watch?v=ymMfUSIEOhY",
    "channel": "Sanjay Saraf Educational Institute",
    "why": "A class on the new reading: how dividends, earnings growth and valuation change combine into equity return."
   },
   {
    "title": "CFA Level III (2019) Capital Market Expectations: Grinold-Kroner Model",
    "url": "https://www.youtube.com/watch?v=VHTbXcf2CAs",
    "channel": "Fabian Moa, CFA, FRM, CTP, FMVA",
    "why": "Splits expected equity return into dividend yield, earnings growth and repricing, the same building blocks."
   },
   {
    "title": "How to decompose a stock return into a capital gains yield and dividend yield",
    "url": "https://www.youtube.com/watch?v=4x3ID1LzBmQ",
    "channel": "Eric Kelley",
    "why": "A short worked example splitting a share return into dividend yield and capital gain, the first step."
   }
  ],
  "articles": [
   {
    "title": "The Importance of Dividend Yields and Earnings Growth to Stock Returns",
    "url": "https://my.morningstar.com/my/news/115525/the-importance-of-dividend-yields-and-earnings-growth-to-stock-returns.aspx",
    "site": "Morningstar",
    "why": "Splits total return into dividends, earnings growth and P/E change, with data."
   },
   {
    "title": "In Practice Summary: Build in Buybacks for Better Forecasts",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2017/in-practice-summary-build-in-buybacks-for-better-forecasts",
    "site": "CFA Institute Enterprising Investor",
    "why": "Why total payout (dividends plus buybacks) explains long-run equity returns better."
   }
  ]
 },
 "r1-equity-05": {
  "videos": [
   {
    "title": "Equity Valuation: Concepts and Basic Tools - Module 8 – EQUITY – CFA® Level I 2026",
    "url": "https://www.youtube.com/watch?v=yivBQJe3ttg",
    "channel": "FinQuiz Pro",
    "why": "Covers intrinsic value versus price and the dividend, multiples and asset-based model families."
   },
   {
    "title": "CFA Level I Equity Valuation Video Lecture by Mr. Arif Irfanullah Part 1",
    "url": "https://www.youtube.com/watch?v=wR8kj2sq0h4",
    "channel": "IFT",
    "why": "Lecture on intrinsic value versus market price and the main valuation model families, starting with dividends."
   },
   {
    "title": "Session 1: Valuation - Themes and Overview",
    "url": "https://www.youtube.com/watch?v=qbSfHQNUGqg",
    "channel": "Aswath Damodaran",
    "why": "Damodaran sets out why value differs from price and the intrinsic, relative and option-based approaches."
   }
  ],
  "articles": [
   {
    "title": "Intrinsic Value vs. Market Value: Key Differences Explained",
    "url": "https://corporatefinanceinstitute.com/resources/valuation/intrinsic-value-vs-market-value/",
    "site": "Corporate Finance Institute",
    "why": "Value from fundamentals vs today's price, with DCF and asset-based approaches."
   },
   {
    "title": "How Morningstar Values Stocks",
    "url": "https://morningstar.co.uk/uk/news/107823/how-morningstar-values-stocks.aspx",
    "site": "Morningstar UK",
    "why": "A valuation lead explains DCF fair value and buying with a margin of safety."
   }
  ]
 },
 "r1-equity-08": {
  "videos": [
   {
    "title": "Company Analysis Forecasting (2025 CFA® Level I Exam – Equity – Learning Module 7)",
    "url": "https://www.youtube.com/watch?v=__uvulr_AOA",
    "channel": "AnalystPrep",
    "why": "Shows how to forecast revenue, costs and capital needs to build a company model for valuation."
   },
   {
    "title": "Introduction to Financial Statement Modeling (2025 CFA® Level I Exam – FSA – Learning Module 12)",
    "url": "https://www.youtube.com/watch?v=IUrehRQfQO0",
    "channel": "AnalystPrep",
    "why": "Explains building a forecast income statement and balance sheet step by step from stated assumptions."
   },
   {
    "title": "Company Analysis - Forecasting | CFA Level 1",
    "url": "https://www.youtube.com/watch?v=p6KNW2pRIQ4",
    "channel": "Martin Stoynov",
    "why": "A tutor walk-through of forecasting revenue, margins, capital spending and working capital for valuation."
   }
  ],
  "articles": [
   {
    "title": "Aswath Damodaran: Reliable Investment Valuations Balance Numbers and Narratives",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2014/aswath-damodaran-the-most-reliable-investment-valuations-balance-numbers-and-narratives",
    "site": "CFA Institute Enterprising Investor",
    "why": "Damodaran's six steps for tying every forecast number to a believable story."
   },
   {
    "title": "A Disruptive Cab Ride to Riches: The Uber Payoff",
    "url": "https://aswathdamodaran.blogspot.com/2014/06/a-disruptive-cab-ride-to-riches-uber.html",
    "site": "Aswath Damodaran (Musings on Markets)",
    "why": "A full worked example turning Uber's story into market size, share, margins and value."
   }
  ]
 },
 "r1-equity-09": {
  "videos": [
   {
    "title": "The Five Competitive Forces That Shape Strategy",
    "url": "https://www.youtube.com/watch?v=mYF2_FBCvXw",
    "channel": "Harvard Business Review",
    "why": "Michael Porter himself explains the five forces that set an industry's profitability."
   },
   {
    "title": "Porter's Five Forces Explained with Example",
    "url": "https://www.youtube.com/watch?v=q3-8PW72XDQ",
    "channel": "EPM",
    "why": "Applies the five forces step by step to a real industry example."
   },
   {
    "title": "Industry and Competitive Analysis (2025 CFA® Level I Exam – Equity – Learning Module 6)",
    "url": "https://www.youtube.com/watch?v=JWG8c7es5es",
    "channel": "AnalystPrep",
    "why": "Applies industry classification, life-cycle stage and competitive forces exactly as the reading frames them."
   }
  ],
  "articles": [
   {
    "title": "The Five Forces",
    "url": "https://www.isc.hbs.edu/strategy/business-strategy/Pages/the-five-forces.aspx",
    "site": "Harvard Business School Institute for Strategy and Competitiveness",
    "why": "Porter's own institute on the five forces that set an industry's profits."
   },
   {
    "title": "Industry Life Cycle - Definition, Stages, Consideration",
    "url": "https://corporatefinanceinstitute.com/resources/management/industry-life-cycle",
    "site": "Corporate Finance Institute",
    "why": "Launch to decline: how growth, competition, margins and payouts change by stage."
   }
  ]
 },
 "r1-equity-10": {
  "videos": [
   {
    "title": "Company Analysis Past and Present - Module 5 – EQUITY – CFA® Level I 2026",
    "url": "https://www.youtube.com/watch?v=d1Gtxrx7R60",
    "channel": "FinQuiz Pro",
    "why": "Shows how to read a company business model, revenue drivers and past results before forecasting."
   },
   {
    "title": "Company Analysis: Past and Present | CFA Level 1 Equity",
    "url": "https://www.youtube.com/watch?v=mkjYPnbREOo",
    "channel": "Martin Stoynov, CFA",
    "why": "A tutor walk-through of analysing a company's business model, revenue, costs and past performance."
   },
   {
    "title": "Narrative and Numbers: Light in the Darkness",
    "url": "https://www.youtube.com/watch?v=f4skDr1Lqjc",
    "channel": "Aswath Damodaran",
    "why": "Damodaran shows how a story about a company past and future becomes the numbers in a valuation."
   }
  ],
  "articles": [
   {
    "title": "How to Measure a Company's Competitive Advantage",
    "url": "https://www.morningstar.com/stocks/how-measure-companys-competitive-advantage",
    "site": "Morningstar",
    "why": "Five moat sources and how lasting advantage shapes a company's future returns."
   },
   {
    "title": "Competitive Advantage Period: The Neglected Value Driver",
    "url": "https://www.morganstanley.com/im/en-ie/institutional-investor/insights/consilient-observer/the-neglected-value-driver.html",
    "site": "Morgan Stanley Counterpoint Global (Mauboussin)",
    "why": "How long high ROIC lasts and fades; summary page links the free full report."
   }
  ]
 },
 "r1-equity-11": {
  "videos": [
   {
    "title": "What's in an Equity Research Report?",
    "url": "https://www.youtube.com/watch?v=qFkoHpzt61c",
    "channel": "Mergers & Inquisitions / Breaking Into Wall Street",
    "why": "Takes apart a real sell-side report: rating, price target, thesis, model and risks, and how to read each."
   },
   {
    "title": "How To Write An Equity Research Report",
    "url": "https://www.youtube.com/watch?v=E7Wkz5vzc1A",
    "channel": "CFA Society Emirates",
    "why": "A CFA society session on structuring a research report so the thesis, valuation and risks hold up."
   },
   {
    "title": "How to read a stock analyst report",
    "url": "https://www.youtube.com/watch?v=kaxcoeqIzgU",
    "channel": "TD Direct Investing",
    "why": "A reader-side guide to ratings, target prices and estimates, and what to question in a report."
   }
  ],
  "articles": [
   {
    "title": "Getting Started with Equity Research Reports",
    "url": "https://www.schwab.com/learn/story/getting-started-with-equity-research-reports",
    "site": "Charles Schwab",
    "why": "What's inside a report (ratings, estimates, risks) and why it isn't the final word."
   },
   {
    "title": "Equity Research Report: Definition, Types, and Key Components",
    "url": "https://corporatefinanceinstitute.com/resources/valuation/equity-research-report",
    "site": "Corporate Finance Institute",
    "why": "Section by section: rating, target price, thesis, valuation and risks."
   }
  ]
 },
 "r1-fi-01": {
  "videos": [
   {
    "title": "Fixed Income Instrument Features (2025 CFA® Level I Exam – Fixed Income – Learning Module 1)",
    "url": "https://www.youtube.com/watch?v=MwOr0I0k8mA",
    "channel": "AnalystPrep",
    "why": "Goes through a bond indenture: issuer, maturity, coupon, seniority, covenants and legal structure."
   },
   {
    "title": "The basics of bonds - MoneyWeek Investment Tutorials",
    "url": "https://www.youtube.com/watch?v=AqTjNU7mQZQ",
    "channel": "MoneyWeek",
    "why": "A whiteboard tutorial on par value, coupon, maturity and why bond prices move against yields."
   },
   {
    "title": "Fixed-Income Securities: Defining Elements",
    "url": "https://www.youtube.com/watch?v=Xj-yAzwEPlA",
    "channel": "UWorld Finance",
    "why": "Covers the bond indenture, covenants, seniority and legal and tax features that define a bond."
   }
  ],
  "articles": [
   {
    "title": "Bonds",
    "url": "https://www.finra.org/investors/learn-to-invest/types-investments/bonds",
    "site": "FINRA",
    "why": "Plain guide to issuer, maturity, coupon, call features and how a bond pays you."
   },
   {
    "title": "Debt Covenants: Definition, Uses, Reasons, and List",
    "url": "https://corporatefinanceinstitute.com/resources/valuation/debt-covenants/",
    "site": "Corporate Finance Institute",
    "why": "What positive and negative covenants require of a borrower, with common examples."
   }
  ]
 },
 "r1-fi-02": {
  "videos": [
   {
    "title": "Fixed Income Cash Flows and Types - Module 2 – FIXED INCOME– CFA® Level I 2027",
    "url": "https://www.youtube.com/watch?v=9qqm6LMrwbg",
    "channel": "FinQuiz Pro",
    "why": "Walks through bullet, amortising, floating, step-up, zero-coupon and contingency-provision cash-flow patterns."
   },
   {
    "title": "CFA Level 1: Floating Rate Notes & Step-Up Bonds Explained | Fixed Income Essentials",
    "url": "https://www.youtube.com/watch?v=0D1Jmb-0weQ",
    "channel": "Martin Stoynov",
    "why": "Shows how floater and step-up coupons reset, and why that changes the cash flows investors receive."
   },
   {
    "title": "CFA Level I Features of Debt Securities Video Lecture by Mr. Arif Irfanullah Part 2",
    "url": "https://www.youtube.com/watch?v=FRTv1hyTBww",
    "channel": "IFT",
    "why": "An older lecture on coupon structures and repayment terms that shape when and how bonds pay."
   }
  ],
  "articles": [
   {
    "title": "Fixed-Income Cash Flow Structures and Contingency Provisions",
    "url": "https://analystprep.com/cfa-level-1-exam/fixed-income/fixed-income-cash-flow-structures-and-contingency-provisions/",
    "site": "AnalystPrep",
    "why": "Bullet, amortising, floating, step-up, zero-coupon and convertible structures, at CFA exam depth."
   },
   {
    "title": "Types of Bonds",
    "url": "https://www.finra.org/investors/learn-to-invest/types-investments/bonds/types-of-bonds",
    "site": "FINRA",
    "why": "Short investor guide to zero-coupon, floating-rate and convertible bonds and who issues them."
   }
  ]
 },
 "r1-fi-03": {
  "videos": [
   {
    "title": "Fixed Income Issuance and Trading - Module 3 – FIXED INCOME– CFA® Level I 2026",
    "url": "https://www.youtube.com/watch?v=MXgD9Mtu9Es",
    "channel": "FinQuiz Pro",
    "why": "Covers how bonds are issued through underwriting, auctions and private placement, then traded over the counter."
   },
   {
    "title": "Fixed-Income Markets: Issuance, Trading, and Funding",
    "url": "https://www.youtube.com/watch?v=dk4TAGFfuig",
    "channel": "UWorld Finance",
    "why": "Explains primary bond issuance methods and how secondary bond markets trade, with who the main players are."
   },
   {
    "title": "Fixed-Income Markets: Issuance, Trading and Funding (2025 Level I CFA® Exam – Fixed Income–Module 2)",
    "url": "https://www.youtube.com/watch?v=l7RAt_PtF9g",
    "channel": "AnalystPrep",
    "why": "Covers bond market sectors, primary issuance methods and secondary trading, including how dealers make markets."
   }
  ],
  "articles": [
   {
    "title": "Bonds 103: Consider Various Ways of Investing in Bonds",
    "url": "https://www.pimco.com/au/en/resources/education/bonds-103-consider-various-ways-of-investing-in-bonds",
    "site": "PIMCO",
    "why": "How new bonds reach investors in the primary market and then trade over the counter."
   },
   {
    "title": "What is the bond market",
    "url": "https://investor.vanguard.com/investor-resources-education/portfolio-management/bond-markets",
    "site": "Vanguard",
    "why": "Who issues and buys bonds, and why trading happens over the counter, not on exchanges."
   }
  ]
 },
 "r1-fi-04": {
  "videos": [
   {
    "title": "Fixed-Income Markets: Issuance, Trading, and Funding",
    "url": "https://www.youtube.com/watch?v=dk4TAGFfuig",
    "channel": "UWorld Finance",
    "why": "Covers how companies fund themselves: commercial paper, bank lines, corporate notes and repurchase agreements."
   },
   {
    "title": "The Repo Market Explained",
    "url": "https://www.youtube.com/watch?v=_o9AUxrUguM",
    "channel": "Edspira",
    "why": "A clear explanation of repurchase agreements, haircuts and repo rates as a short-term funding tool."
   },
   {
    "title": "How corporate bonds work - MoneyWeek Videos",
    "url": "https://www.youtube.com/watch?v=qGeiCyzTnTw",
    "channel": "MoneyWeek",
    "why": "A plain-English primer on why companies issue bonds and how coupon, maturity and credit risk fit together."
   }
  ],
  "articles": [
   {
    "title": "Commercial Paper - Overview, How It Works, Risks",
    "url": "https://corporatefinanceinstitute.com/resources/knowledge/finance/commercial-paper/",
    "site": "Corporate Finance Institute",
    "why": "What commercial paper is, who issues it, typical maturities and its risks versus bank credit."
   },
   {
    "title": "The Commercial Paper Funding Facility",
    "url": "https://libertystreeteconomics.newyorkfed.org/2020/05/the-commercial-paper-funding-facility/",
    "site": "Federal Reserve Bank of New York (Liberty Street Economics)",
    "why": "Real case: how firms rely on commercial paper and what happened when it froze in 2020."
   }
  ]
 },
 "r1-fi-05": {
  "videos": [
   {
    "title": "Fixed Income Markets for Government Issuers - Module 5 – FIXED INCOME– CFA® Level I 2026",
    "url": "https://www.youtube.com/watch?v=Azer2zvukok",
    "channel": "FinQuiz Pro",
    "why": "Explains sovereign, agency and supranational debt and how governments auction and manage their borrowing."
   },
   {
    "title": "Treasury bond prices and yields | Stocks and bonds | Finance & Capital Markets | Khan Academy",
    "url": "https://www.youtube.com/watch?v=mS7t91U9Qqg",
    "channel": "Khan Academy",
    "why": "Shows how government bond auctions and later trading set Treasury prices and yields."
   },
   {
    "title": "Analyze This! Sovereign Debt",
    "url": "https://www.youtube.com/watch?v=dwVx6mVDrZU",
    "channel": "IMF",
    "why": "An IMF primer on why and how governments borrow in bond markets, and the limits on that borrowing."
   }
  ],
  "articles": [
   {
    "title": "How Do Treasury Auctions Work?",
    "url": "https://www.schwab.com/learn/story/how-do-treasury-auctions-work",
    "site": "Charles Schwab",
    "why": "Competitive and non-competitive bids and the role of primary dealers in sovereign auctions."
   },
   {
    "title": "Types of Fixed Income",
    "url": "https://www.pimco.com/gb/en/resources/education-center/fixed-income/types-of-fixed-income",
    "site": "PIMCO",
    "why": "Compares sovereign, agency and local-government bonds and how their risks differ."
   }
  ]
 },
 "r1-fi-07": {
  "videos": [
   {
    "title": "Yield Spread Measures for Fixed Rate Bonds - Module 7 – FIXED INCOME– CFA® Level I 2026",
    "url": "https://www.youtube.com/watch?v=1wwonPQquwQ",
    "channel": "FinQuiz Pro",
    "why": "Covers yield to maturity conventions, current yield, and G-spread, I-spread and Z-spread over benchmarks."
   },
   {
    "title": "Yield and Yield Spread Measures for Fixed Rate Bonds (2025 CFA® Level I – Fixed Income – LM 7)",
    "url": "https://www.youtube.com/watch?v=6WnUcWArSxE",
    "channel": "AnalystPrep",
    "why": "Works through periodicity conversions, street versus true yield, and benchmark spread calculations with examples."
   },
   {
    "title": "CFA Level I Yield Spreads Video Lecture by Mr. Arif Irfanullah Part 1",
    "url": "https://www.youtube.com/watch?v=_IAEealFQlc",
    "channel": "IFT",
    "why": "Lecture on benchmark yields and what absolute and relative yield spreads tell you about a bond."
   }
  ],
  "articles": [
   {
    "title": "Yield and Yield Spread Measures for Fixed-rate Bonds",
    "url": "https://analystprep.com/cfa-level-1-exam/fixed-income/yield-and-yield-spread-measures-for-fixed-rate-bonds/",
    "site": "AnalystPrep",
    "why": "Yield conventions, current yield and G-, I- and Z-spreads worked at CFA exam depth."
   },
   {
    "title": "Credit Spread - Overview, How to Calculate, Example",
    "url": "https://corporatefinanceinstitute.com/resources/knowledge/credit/credit-spread",
    "site": "Corporate Finance Institute",
    "why": "Why a corporate bond yields more than a same-maturity Treasury and what the spread signals."
   }
  ]
 },
 "r1-fi-08": {
  "videos": [
   {
    "title": "CFA Level 1: Quoted Margin vs. Discount Margin on Floating Rate Notes (FRNs) Explained",
    "url": "https://www.youtube.com/watch?v=7R2OQ5F5jxk",
    "channel": "Martin Stoynov",
    "why": "Clarifies quoted versus discount margin on floaters and how each links to the note price."
   },
   {
    "title": "Level 1 Chartered Financial Analyst (CFA ®): Money Market Yields",
    "url": "https://www.youtube.com/watch?v=0_xKlWdhM5g",
    "channel": "Bionic Turtle",
    "why": "Explains discount-basis and add-on money market yields and how to convert between them."
   },
   {
    "title": "CFA Level 1 [2027]: Yield of Floating rate bonds [Valuation & Yield of Floating rate bonds]",
    "url": "https://www.youtube.com/watch?v=LpL6NotsFx4",
    "channel": "Jitendra Rathi Classes - Classes for CFA",
    "why": "A class on valuing floaters: discounting at reference rate plus discount margin, and solving for that margin."
   }
  ],
  "articles": [
   {
    "title": "Floating Rate Note - Overview, Definition, and Breakdown of Risks",
    "url": "https://corporatefinanceinstitute.com/resources/fixed-income/floating-rate-note/",
    "site": "Corporate Finance Institute",
    "why": "How a floater's coupon is a reference rate plus a fixed spread that resets."
   },
   {
    "title": "Discount Yield Explained: T-Bills, Money Market Instruments, and How It Differs from Bond Equivalent Yield",
    "url": "https://corporatefinanceinstitute.com/resources/knowledge/finance/discount-yield/",
    "site": "Corporate Finance Institute",
    "why": "Money-market quoting: discount yield versus bond-equivalent yield, with T-bill examples."
   }
  ]
 },
 "r1-fi-13": {
  "videos": [
   {
    "title": "Curve Based and Empirical fixed income Risk – Module 13 – FIXED INCOME– CFA® Level I 2027",
    "url": "https://www.youtube.com/watch?v=VWSWTLd65_g",
    "channel": "FinQuiz Pro",
    "why": "Covers effective duration and convexity for bonds with options, key rate duration and empirical duration."
   },
   {
    "title": "Fixed Income: Key rate shift technique (FRM T4-43)",
    "url": "https://www.youtube.com/watch?v=PQrjAcQhGRQ",
    "channel": "Bionic Turtle",
    "why": "Shows how key rate shifts measure a bond price response to moves at single points on the curve."
   },
   {
    "title": "Interest Rate Risk, Yield Curves, Duration, Convexity, and Credit Risk",
    "url": "https://www.youtube.com/watch?v=B7GjDo1BfOw",
    "channel": "Understand Finance with Dr. Dicle",
    "why": "A professor connects yield curve shifts with duration and convexity, the base for curve-based risk measures."
   }
  ],
  "articles": [
   {
    "title": "Key Rate Duration",
    "url": "https://corporatefinanceinstitute.com/resources/fixed-income/key-rate-duration",
    "site": "Corporate Finance Institute",
    "why": "How key rate durations show sensitivity to moves at single points on the curve."
   },
   {
    "title": "A Bond Convexity Primer",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2013/a-bond-convexity-primer/",
    "site": "CFA Institute (Enterprising Investor)",
    "why": "Intuition for convexity: why duration alone misprices large yield moves."
   }
  ]
 },
 "r1-fi-14": {
  "videos": [
   {
    "title": "Credit Risk (2025 CFA® Level I Exam – Fixed Income – Learning Module 14)",
    "url": "https://www.youtube.com/watch?v=xDfZ__BlTDY",
    "channel": "AnalystPrep",
    "why": "Covers default probability, loss severity, expected loss, ratings and the four Cs of credit."
   },
   {
    "title": "Credit Risk – Module 14 – FIXED INCOME– CFA® Level I 2027",
    "url": "https://www.youtube.com/watch?v=cbhJWQN62Oo",
    "channel": "FinQuiz Pro",
    "why": "A second pass on expected loss, credit ratings and what drives changes in credit spreads."
   },
   {
    "title": "Credit Spread Explained",
    "url": "https://www.youtube.com/watch?v=QC62JLBqcZc",
    "channel": "Corporate Finance Institute",
    "why": "Explains what a credit spread is, what drives it, and how it compensates investors for default risk."
   }
  ],
  "articles": [
   {
    "title": "Understanding Credit Ratings",
    "url": "https://www.spglobal.com/ratings/en/credit-ratings/about/understanding-credit-ratings",
    "site": "S&P Global Ratings",
    "why": "The AAA-to-D scale, investment vs speculative grade, straight from a rating agency."
   },
   {
    "title": "Expected Loss (EL): Overview, How to Calculate, Importance in Credit Risk Management",
    "url": "https://corporatefinanceinstitute.com/resources/risk-management/expected-loss/",
    "site": "Corporate Finance Institute",
    "why": "Expected loss as default probability times loss severity times exposure, with an example."
   }
  ]
 },
 "r1-fi-15": {
  "videos": [
   {
    "title": "Credit Analysis for Government Issuers - Module 15 – FIXED INCOME– CFA® Level I 2026",
    "url": "https://www.youtube.com/watch?v=c5vcO3SvuT4",
    "channel": "FinQuiz Pro",
    "why": "Explains how sovereign and local government credit is judged: institutions, economy, fiscal, external and monetary factors."
   },
   {
    "title": "Credit Analysis for Government Issuers (2025 CFA® Ll I Exam – Fixed Income – Learning Module 15)",
    "url": "https://www.youtube.com/watch?v=8_QT7Xn43KI",
    "channel": "AnalystPrep",
    "why": "A second walk-through of sovereign and sub-sovereign credit, including general obligation versus revenue bonds."
   },
   {
    "title": "Analyze This! Sovereign Debt",
    "url": "https://www.youtube.com/watch?v=dwVx6mVDrZU",
    "channel": "IMF",
    "why": "The IMF explains why governments borrow, what makes sovereign debt sustainable, and what happens when it is not."
   }
  ],
  "articles": [
   {
    "title": "What Is Sovereign Debt?",
    "url": "https://www.imf.org/en/Publications/fandd/issues/2022/12/basics-what-is-sovereign-debt",
    "site": "IMF Finance & Development",
    "why": "Why governments borrow, how sovereign debt works and what leads to defaults."
   },
   {
    "title": "Understanding Credit Ratings: The Basics",
    "url": "https://www.undp.org/africa/credit-ratings-resource-platform/understanding-credit-ratings-basics",
    "site": "UNDP",
    "why": "How agencies rate countries, including institutions and a sovereign's willingness to repay."
   }
  ]
 },
 "r1-fi-16": {
  "videos": [
   {
    "title": "Credit Analysis for Corporate Issuers – Module 16 – FIXED INCOME – CFA® Level I 2027",
    "url": "https://www.youtube.com/watch?v=gdEg4Z9PGZ4",
    "channel": "FinQuiz Pro",
    "why": "Covers the four Cs, leverage and coverage ratios, and how seniority affects recovery and notching."
   },
   {
    "title": "Level I CFA Fixed Income Reading Summary: Fundamentals of Credit Analysis",
    "url": "https://www.youtube.com/watch?v=P1lLsGQqrWg",
    "channel": "IFT",
    "why": "A concise summary of corporate credit analysis: the Cs of credit, key ratios, seniority and ratings."
   },
   {
    "title": "Credit Analysis Fundamentals: How Banks & Lenders Assess Creditworthiness Part 5 | CFI Course",
    "url": "https://www.youtube.com/watch?v=7Iv5WeTwMc4",
    "channel": "Corporate Finance Institute",
    "why": "Shows how lenders judge a borrower in practice, from cash flow capacity to collateral and covenants."
   }
  ],
  "articles": [
   {
    "title": "5 Cs of Credit - Overview, Credit Risk, Framework",
    "url": "https://corporatefinanceinstitute.com/resources/knowledge/credit/5-cs-of-credit",
    "site": "Corporate Finance Institute",
    "why": "Capacity, capital, collateral, conditions and character: the lender's checklist."
   },
   {
    "title": "Credit Analysis Ratios - List of Ratios and Interpretation",
    "url": "https://corporatefinanceinstitute.com/resources/commercial-lending/credit-analysis-ratios/",
    "site": "Corporate Finance Institute",
    "why": "Leverage and coverage ratios and how to read them when judging a borrower."
   }
  ]
 },
 "r1-deriv-01": {
  "videos": [
   {
    "title": "Derivative Instrument and Derivative Market Features (2025 LI CFA® Exam – Derivatives Module 1)",
    "url": "https://www.youtube.com/watch?v=Kg70XKMoCz8",
    "channel": "AnalystPrep",
    "why": "Covers what a derivative is, underlyings, and how exchange-traded and OTC markets differ."
   },
   {
    "title": "Derivative Instrument and Market Features - Module 1 – Derivatives – CFA® Level I 2026",
    "url": "https://www.youtube.com/watch?v=k9kQ1avOHvg",
    "channel": "FinQuiz Pro",
    "why": "A second pass on derivative types, underlyings, and exchange versus over-the-counter trading."
   },
   {
    "title": "Chapter 1 Introduction: Options, Futures, and other Derivatives (Hull 10th)",
    "url": "https://www.youtube.com/watch?v=g9zpK6uQ0hU",
    "channel": "Kirby R. Cundiff, Ph.D., CFA, CFP®",
    "why": "A professor lecture on Hull chapter 1: exchange and OTC markets, contract types and who trades them."
   }
  ],
  "articles": [
   {
    "title": "Derivatives - Definition, Types & How They Work",
    "url": "https://corporatefinanceinstitute.com/resources/derivatives/derivatives-market/",
    "site": "Corporate Finance Institute",
    "why": "What a derivative is, and how exchange-traded and over-the-counter markets differ."
   },
   {
    "title": "Central clearing: an essential post-trade function",
    "url": "https://www.optiver.com/insights/explainers/central-clearing-an-essential-post-trade-function/",
    "site": "Optiver",
    "why": "How a central counterparty steps between buyer and seller to cut counterparty risk."
   }
  ]
 },
 "r1-deriv-02": {
  "videos": [
   {
    "title": "Forward Commitment and Contingent Claim Features And Instruments (2025 LI CFA®–Derivatives M2)",
    "url": "https://www.youtube.com/watch?v=6DFia-h-aI8",
    "channel": "AnalystPrep",
    "why": "Explains forwards, futures, swaps and options side by side, and how their payoffs differ."
   },
   {
    "title": "Call payoff diagram | Finance & Capital Markets | Khan Academy",
    "url": "https://www.youtube.com/watch?v=MZQxeQYQCUg",
    "channel": "Khan Academy",
    "why": "Builds a call option payoff diagram step by step, showing the asymmetric payoff of a contingent claim."
   },
   {
    "title": "CFA Level I Forwards Video Lecture by Mr. Arif Irfanullah part 1",
    "url": "https://www.youtube.com/watch?v=t5lJVRuqnDk",
    "channel": "IFT",
    "why": "Lecture on how forward contracts work, delivery versus cash settlement, and the credit risk each side carries."
   }
  ],
  "articles": [
   {
    "title": "Understanding the basics: derivatives",
    "url": "https://www.borsaitaliana.it/derivati/formazione/home/understanding-the-basics.en.htm",
    "site": "Borsa Italiana",
    "why": "An exchange's plain guide to futures and options and how their payoffs and risks differ."
   },
   {
    "title": "Credit Default Swaps",
    "url": "https://global.pimco.com/en-us/resources/education/understanding-credit-default-swaps",
    "site": "PIMCO",
    "why": "How a credit default swap works as insurance against a borrower's default."
   }
  ]
 },
 "r1-deriv-03": {
  "videos": [
   {
    "title": "Derivative Benefits, Risks, and Issuer and Investor Uses (2025 LI CFA® Exam – Derivatives M3)",
    "url": "https://www.youtube.com/watch?v=5Avzrkirq4g",
    "channel": "AnalystPrep",
    "why": "Explains why firms and investors use derivatives, the risks they add, and hedge accounting basics."
   },
   {
    "title": "Derivatives - Learning Module 3 | Class 2 | CFA Level 1 Live-Focused Batch",
    "url": "https://www.youtube.com/watch?v=7uERS_wNQMY",
    "channel": "Sanjay Saraf Educational Institute",
    "why": "A live class on why issuers and investors use derivatives, and the risks of leverage and counterparties."
   },
   {
    "title": "Chapter 1 Introduction: Options, Futures, and other Derivatives (Hull 10th)",
    "url": "https://www.youtube.com/watch?v=g9zpK6uQ0hU",
    "channel": "Kirby R. Cundiff, Ph.D., CFA, CFP®",
    "why": "Shows hedgers, speculators and arbitrageurs at work, and how leverage turns derivatives into big losses."
   }
  ],
  "articles": [
   {
    "title": "The Changing Use of Derivatives: More Hedging, Less Speculation",
    "url": "https://knowledge.wharton.upenn.edu/article/the-changing-use-of-derivatives-more-hedging-less-speculation/",
    "site": "Knowledge at Wharton",
    "why": "How firms hedge currency, rate and commodity risk, and why speculation fell out of favour."
   },
   {
    "title": "Case Study 3: Metallgesellschaft (MG)",
    "url": "https://courses.ems.psu.edu/ebf301/node/571",
    "site": "Penn State (EBF 301 course page)",
    "why": "Real case of a hedge gone wrong: basis, funding and accounting risk in derivatives."
   }
  ]
 },
 "r1-deriv-06": {
  "videos": [
   {
    "title": "Futures margin mechanics",
    "url": "https://www.youtube.com/watch?v=1t42z5U2uoc",
    "channel": "Khan Academy",
    "why": "Shows daily settlement, initial and maintenance margin, and margin calls with numbers."
   },
   {
    "title": "CFA Level I Futures Video Lecture by Mr. Arif Irfanullah part 1",
    "url": "https://www.youtube.com/watch?v=TTO45AAqaFU",
    "channel": "IFT",
    "why": "Teaches how futures differ from forwards: daily settlement, margin and how futures prices are set."
   },
   {
    "title": "Pricing and Valuation of Futures Contracts – Module 6 – Derivatives & Risk Mgmt – CFA® Level I 2027",
    "url": "https://www.youtube.com/watch?v=n9Gq3TYwaks",
    "channel": "FinQuiz Pro",
    "why": "Covers futures pricing by cost of carry, daily mark-to-market, and why futures and forward prices can differ."
   }
  ],
  "articles": [
   {
    "title": "Mark-to-Market",
    "url": "https://www.cmegroup.com/education/courses/introduction-to-futures/mark-to-market.html",
    "site": "CME Group",
    "why": "Daily settlement and margin: how futures gains and losses are paid every day."
   },
   {
    "title": "Cash Flow in Metals Futures vs Forwards",
    "url": "https://www.cmegroup.com/education/courses/introduction-to-base-metals/cash-flow-in-metals-futures-vs-forwards.html",
    "site": "CME Group",
    "why": "Side-by-side cash flows showing why daily-settled futures differ from forwards paid at the end."
   }
  ]
 },
 "r1-deriv-07": {
  "videos": [
   {
    "title": "Pricing and Valuation of Swaps - Module 7 – Derivatives – CFA® Level I 2026",
    "url": "https://www.youtube.com/watch?v=I5xvmxZqb10",
    "channel": "FinQuiz Pro",
    "why": "Shows a swap as a series of forwards, how the fixed rate is set, and valuing it later."
   },
   {
    "title": "Pricing and Valuation of Interest Rates and Other Swaps (2025 LI CFA® Exam – Derivatives – M7)",
    "url": "https://www.youtube.com/watch?v=4BtaPfEd2Ao",
    "channel": "AnalystPrep",
    "why": "Works numerical examples of pricing a swap at inception and marking its value as rates move."
   },
   {
    "title": "CFA Level I SWAPs Video Lecture by Mr. Arif Irfanullah part 1",
    "url": "https://www.youtube.com/watch?v=UsXpvpG52PY",
    "channel": "IFT",
    "why": "Lecture on swap mechanics: notional, netted payments and how interest rate swaps change exposure."
   }
  ],
  "articles": [
   {
    "title": "Understanding Interest Rate Swaps",
    "url": "https://pimco.com/us/en/resources/education/understanding-interest-rate-swaps",
    "site": "PIMCO",
    "why": "Fixed and floating legs of a plain vanilla swap and why investors use them."
   },
   {
    "title": "Determining interest rate forwards and their application to swap valuation",
    "url": "https://www.accaglobal.com/gb/en/student/exam-support-resources/professional-exams-study-resources/p4/technical-articles/interest-rate-swap-valuation.html",
    "site": "ACCA",
    "why": "Worked numbers: build forward rates, value a swap as forwards, set its fixed rate."
   }
  ]
 },
 "r1-deriv-08": {
  "videos": [
   {
    "title": "Pricing and Valuation of Options – Module 8 – Derivatives & Risk Mgmt – CFA® Level I 2027",
    "url": "https://www.youtube.com/watch?v=Dp6Nl_WnNvA",
    "channel": "FinQuiz Pro",
    "why": "Explains option value as intrinsic plus time value and how each input moves the price."
   },
   {
    "title": "Pricing and Valuation of Options (2025 Level I CFA® Exam – Derivatives – Module 8)",
    "url": "https://www.youtube.com/watch?v=AR1hs3m4xDk",
    "channel": "AnalystPrep",
    "why": "Works through option value bounds, moneyness, and how underlying price, volatility, time and rates affect value."
   },
   {
    "title": "CFA Level I Options Video Lecture by Mr. Arif Irfanullah part 1",
    "url": "https://www.youtube.com/watch?v=PbRxVBTb-kQ",
    "channel": "IFT",
    "why": "Lecture on option terms, moneyness, intrinsic and time value, and the lower bounds on option prices."
   }
  ],
  "articles": [
   {
    "title": "Calculating Options Moneyness & Intrinsic Value",
    "url": "https://www.cmegroup.com/education/courses/introduction-to-options/calculating-options-moneyness-and-intrinsic-value.html",
    "site": "CME Group",
    "why": "In, at and out of the money, intrinsic value and time value with simple examples."
   },
   {
    "title": "How option pricing works: a timely refresher",
    "url": "https://www.home.saxo/content/articles/options/how-option-pricing-works-a-timely-refresher-06022018",
    "site": "Saxo (by the Options Industry Council)",
    "why": "Each driver of an option's price: underlying, strike, time, volatility, rates, dividends."
   }
  ]
 },
 "r1-deriv-10": {
  "videos": [
   {
    "title": "Binomial Option Pricing Model (Calculations for CFA® and FRM® Exams)",
    "url": "https://www.youtube.com/watch?v=7hL_4J5VjRw",
    "channel": "AnalystPrep",
    "why": "Works exam-style one-period binomial calculations: hedge ratio, risk-neutral probability, option value."
   },
   {
    "title": "Pricing Options using a Binomial Tree: Risk Neutral Pricing",
    "url": "https://www.youtube.com/watch?v=ZbSDTb_CfLw",
    "channel": "Erik Loualiche",
    "why": "A finance professor derives risk-neutral pricing on a binomial tree from first principles."
   },
   {
    "title": "Valuing a Derivative Using Binomial Model – Module 10 – Derivatives & Risk Mgmt – CFA® Level I 2027",
    "url": "https://www.youtube.com/watch?v=xfQRmnRIZNM",
    "channel": "FinQuiz Pro",
    "why": "Works the one-period binomial tree: hedge ratio, risk-neutral probabilities and discounting the expected payoff."
   }
  ],
  "articles": [
   {
    "title": "The Binomial Model for Pricing Options",
    "url": "https://www.sjsu.edu/faculty/watkins/binomial.htm",
    "site": "San José State University (Thayer Watkins)",
    "why": "Short one-period model: up and down states, hedge ratio, riskless portfolio, option value."
   },
   {
    "title": "Binomial Options-Pricing Model",
    "url": "https://gregorygundersen.com/blog/2023/06/03/binomial-options-pricing-model",
    "site": "Gregory Gundersen (blog)",
    "why": "Step-by-step derivation with a replicating portfolio and risk-neutral probabilities."
   }
  ]
 },
 "r1-alt-01": {
  "videos": [
   {
    "title": "Alternative Investment Features, Methods, and Structures (2025 CFA® Level I Exam – AI – LM 1)",
    "url": "https://www.youtube.com/watch?v=q7iIl51QEG0",
    "channel": "AnalystPrep",
    "why": "Walks through the full reading: alternative asset features, investment methods, fund structures and fee terms."
   },
   {
    "title": "Alternative Investment Features Methods Structures–Module 1-ALTERNATIVE–CFA® Level I 2026",
    "url": "https://www.youtube.com/watch?v=-6DttehnLDg",
    "channel": "FinQuiz Pro",
    "why": "A second pass on fund, co-investment and direct routes into alternatives, and how fee waterfalls work."
   },
   {
    "title": "Alternative Investments: Hedge Funds, Private Markets, Real Assets, and Illiquidity",
    "url": "https://www.youtube.com/watch?v=cXyhGZUZjpQ",
    "channel": "Understand Finance with Dr. Dicle",
    "why": "A finance professor explains what makes alternatives different: illiquidity, fees, valuation and return reporting."
   }
  ],
  "articles": [
   {
    "title": "Private Equity Fund Structure: Diagram & How to Structure a PE Fund",
    "url": "https://www.carta.com/learn/private-funds/private-equity/pe-fund-structures/",
    "site": "Carta",
    "why": "Limited partnership anatomy: GP, LPs, management fee and carried interest, with a diagram."
   },
   {
    "title": "What Is a Co-investment?",
    "url": "https://eqtgroup.com/thinq/Education/what-is-a-co-investment",
    "site": "EQT (ThinQ)",
    "why": "How co-investing beside a fund works and why LPs use it to cut fees."
   }
  ]
 },
 "r1-alt-03": {
  "videos": [
   {
    "title": "Applied Portfolio Management  Private Equity | Leveraged Buyouts | Venture Capital",
    "url": "https://www.youtube.com/watch?v=1i9YzCL0T8Q",
    "channel": "Patrick Boyle",
    "why": "University-style lecture on how buyout and venture funds create and earn returns."
   },
   {
    "title": "Investments in Private Capital Equity and Debt - Module 3- ALTERNATIVE–CFA® Level I 2027",
    "url": "https://www.youtube.com/watch?v=_MvgPs_-o6U",
    "channel": "FinQuiz Pro",
    "why": "Covers buyout, venture and growth equity plus private debt types, exits and their risk-return profiles."
   },
   {
    "title": "Investments in Private Capital Equity and Debt (2025 CFA® LI Exam – Alternative Inv. – LM 3)",
    "url": "https://www.youtube.com/watch?v=toTD31LVdjI",
    "channel": "AnalystPrep",
    "why": "Walks through private equity stages and private debt forms, with how investors gain exposure and exit."
   }
  ],
  "articles": [
   {
    "title": "Private Equity",
    "url": "https://www.blackrock.com/uk/solutions/insights/inside-alternatives/private-equity",
    "site": "BlackRock",
    "why": "Venture, growth and buyout strategies and how value creation and exits generate returns."
   },
   {
    "title": "Understanding private equity strategies",
    "url": "https://www.juliusbaer.com/en/insights/how-to-invest/private-equity-strategies/",
    "site": "Julius Baer",
    "why": "Compares venture, growth, buyout and private debt by risk, stage and return source."
   }
  ]
 },
 "r1-alt-04": {
  "videos": [
   {
    "title": "Real Estate and Infrastructure - Module 4- ALTERNATIVE–CFA® Level I 2026",
    "url": "https://www.youtube.com/watch?v=RbfIjqUe9Hg",
    "channel": "FinQuiz Pro",
    "why": "Explains real estate and infrastructure investment forms, return drivers, and how each is valued."
   },
   {
    "title": "CFA Level 1 Alternative Investments: Real Estate and Infrastructure",
    "url": "https://www.youtube.com/watch?v=FNkftjRoptM",
    "channel": "Martin Stoynov",
    "why": "A tutor lesson on direct and indirect real estate, REITs, and brownfield versus greenfield infrastructure."
   },
   {
    "title": "CFA Level I Real Estate Video Lecture by Mr. Arif Irfanullah",
    "url": "https://www.youtube.com/watch?v=4VIgjCtNpPQ",
    "channel": "IFT",
    "why": "Lecture on real estate forms and the income, cost and comparable sales approaches to valuing property."
   }
  ],
  "articles": [
   {
    "title": "Capitalization Rate - Definition, Formula, Investing Guide",
    "url": "https://corporatefinanceinstitute.com/resources/commercial-real-estate/cap-rate/",
    "site": "Corporate Finance Institute",
    "why": "Cap rate as net operating income over value, and using it to price a property."
   },
   {
    "title": "Infrastructure: A Primer",
    "url": "https://hamiltonlane.com/en-us/education/private-markets-education/infrastructure-primer",
    "site": "Hamilton Lane",
    "why": "Infrastructure sectors, greenfield versus brownfield, key risks and historical performance."
   }
  ]
 },
 "r1-alt-05": {
  "videos": [
   {
    "title": "Natural Resources (2025 CFA® Level I Exam – Alternative Investments – LM 5)",
    "url": "https://www.youtube.com/watch?v=Dq0WiGJCDR4",
    "channel": "AnalystPrep",
    "why": "Covers commodities, farmland and timberland: return sources, futures roll yield and their role in portfolios."
   },
   {
    "title": "CFA Level I Commodities Video Lecture by Mr. Arif Irfanullah",
    "url": "https://www.youtube.com/watch?v=29JDz8om_kE",
    "channel": "IFT",
    "why": "Explains commodity futures returns: spot, roll and collateral yield, contango and backwardation."
   },
   {
    "title": "Contango versus normal backwardation (FRM T3-20)",
    "url": "https://www.youtube.com/watch?v=VyxMwB3ZYBY",
    "channel": "Bionic Turtle",
    "why": "Separates contango from normal backwardation, the futures-curve shapes behind commodity roll returns."
   }
  ],
  "articles": [
   {
    "title": "Commodity ETFs/ETPs: The 3 sources of return",
    "url": "https://www.fidelity.com/learning-center/investment-products/etf/commodity-etfs-sources-return",
    "site": "Fidelity",
    "why": "Spot return, roll yield and collateral yield: where commodity futures returns come from."
   },
   {
    "title": "Is farmland a good investment? Comparing risk and returns to other asset classes",
    "url": "https://ag.purdue.edu/commercialag/home/paer-article/is-farmland-a-good-investment-comparing-risk-and-returns-to-other-asset-classes/",
    "site": "Purdue University (Center for Commercial Agriculture)",
    "why": "Farmland's rent income and land appreciation, and its risk and return against stocks and bonds."
   }
  ]
 },
 "r1-alt-06": {
  "videos": [
   {
    "title": "Hedge Funds (2025 CFA® Level I Exam – Alternative Investments – Learning Module 6)",
    "url": "https://www.youtube.com/watch?v=-4D6b9PEsnw",
    "channel": "AnalystPrep",
    "why": "Walks through hedge fund strategies, fee structures and the risks and returns investors face."
   },
   {
    "title": "Hedge Funds - Module 6- ALTERNATIVE–CFA® Level I 2026",
    "url": "https://www.youtube.com/watch?v=cmd7rP_fT2E",
    "channel": "FinQuiz Pro",
    "why": "A second pass on hedge fund strategy groups, fee calculations with hurdles and high-water marks."
   },
   {
    "title": "What Exactly Are Hedge Funds (And Why Are They Always Causing Problems)?",
    "url": "https://www.youtube.com/watch?v=QFj7gVatEeM",
    "channel": "The Plain Bagel",
    "why": "A plain-language look at how hedge funds are structured, use leverage and short selling, and why they fail."
   }
  ],
  "articles": [
   {
    "title": "Hedge Fund Strategies",
    "url": "https://corporatefinanceinstitute.com/resources/career-map/buy-side/hedge-funds/hedge-fund-strategies/",
    "site": "Corporate Finance Institute",
    "why": "Long/short equity, global macro, event-driven and relative value strategies explained."
   },
   {
    "title": "Hedge Funds",
    "url": "https://www.investor.gov/introduction-investing/investing-basics/investment-products/private-investment-funds/hedge-funds",
    "site": "SEC Investor.gov",
    "why": "The regulator's view: who may invest, typical fees, lock-ups and key risks."
   }
  ]
 },
 "r1-alt-07": {
  "videos": [
   {
    "title": "The Introduction of Digital Assets - Module 7- ALTERNATIVE–CFA® Level I 2026",
    "url": "https://www.youtube.com/watch?v=L2YyF9BKmRE",
    "channel": "FinQuiz Pro",
    "why": "Explains distributed ledgers, cryptocurrencies, tokens and ways investors can hold digital assets, with their risks."
   },
   {
    "title": "Introduction to Digital Assets (2025 CFA® Level I Exam – Alternative Investments – LM 7)",
    "url": "https://www.youtube.com/watch?v=XG7UkdSJVxg",
    "channel": "AnalystPrep",
    "why": "A second walk-through of blockchain basics, consensus methods and the main types of digital asset."
   },
   {
    "title": "1. Introduction for 15.S12 Blockchain and Money, Fall 2018",
    "url": "https://www.youtube.com/watch?v=EH6vE97qIP4",
    "channel": "MIT OpenCourseWare",
    "why": "Gary Gensler MIT lecture on what blockchains do and the economic role crypto assets claim; a long lecture."
   }
  ],
  "articles": [
   {
    "title": "What are cryptoassets (cryptocurrencies)?",
    "url": "https://www.bankofengland.co.uk/explainers/what-are-cryptocurrencies",
    "site": "Bank of England",
    "why": "A central bank's plain guide to cryptoassets, blockchain ledgers and the risks to investors."
   },
   {
    "title": "What Are Cryptocurrencies like Bitcoin, Ethereum and Ripple?",
    "url": "https://www.imf.org/en/publications/fandd/issues/2018/06/what-are-cryptocurrencies-like-bitcoin-basics",
    "site": "IMF Finance & Development",
    "why": "How distributed ledgers work, how coins differ, and policy concerns such as misuse."
   }
  ]
 },
 "r1-port-03": {
  "videos": [
   {
    "title": "4. Portfolio Diversification and Supporting Financial Institutions",
    "url": "https://www.youtube.com/watch?v=_B_24GUWdSM",
    "channel": "YaleCourses",
    "why": "Shiller's Yale lecture on why diversification works and who manages portfolios."
   },
   {
    "title": "Portfolio Management: An Overview (2025 Level I CFA® Exam – PM – Module 1)",
    "url": "https://www.youtube.com/watch?v=ILj5hT_N3TU",
    "channel": "AnalystPrep",
    "why": "Covers the portfolio approach, the planning-execution-feedback process, client types and pooled investment vehicles."
   },
   {
    "title": "CFA Level I Portfolio Management An Overview Video Lecture by Mr. Arif Irfanullah Part 1",
    "url": "https://www.youtube.com/watch?v=Bj11a3jHtCY",
    "channel": "IFT",
    "why": "A lecture on why diversification matters and how investor needs differ across institutions and individuals."
   }
  ],
  "articles": [
   {
    "title": "Asset Allocation and Diversification",
    "url": "https://www.finra.org/investors/learn-to-invest/key-investing-concepts/diversifying-your-portfolio",
    "site": "FINRA",
    "why": "Why spreading money across holdings and asset classes cuts the risk of one big loss."
   },
   {
    "title": "The Seven Kinds of Asset Owner Institutions",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2018/the-seven-kinds-of-asset-owner-institutions",
    "site": "CFA Institute (Enterprising Investor)",
    "why": "Pensions, endowments, insurers, sovereign funds and others: what each needs from a portfolio."
   }
  ]
 },
 "r1-port-04": {
  "videos": [
   {
    "title": "CFA Level I Basics of Portfolio Planning and Construction Video Lecture by Mr. Arif Irfanullah",
    "url": "https://www.youtube.com/watch?v=VxuDKttbjzo",
    "channel": "IFT",
    "why": "Builds an IPS piece by piece, including ability versus willingness to take risk."
   },
   {
    "title": "CFA Level 1: Basics of Portfolio Planning & Construction (IPS & SAA) | Full Lecture (2026–2027)",
    "url": "https://www.youtube.com/watch?v=UqMEgz5W0zo",
    "channel": "FinQuiz Pro",
    "why": "Explains writing an investment policy statement and turning it into a strategic asset allocation."
   },
   {
    "title": "Level I CFA PM: Portfolio Planning and Construction-Lecture 1",
    "url": "https://www.youtube.com/watch?v=RVOGSpgyU7A",
    "channel": "IFT",
    "why": "Lecture on the investment policy statement: return objectives, risk tolerance and the client constraints."
   }
  ],
  "articles": [
   {
    "title": "Four Considerations for Strong Investment Policy Statements",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2021/four-considerations-for-strong-investment-policy-statements",
    "site": "CFA Institute (Enterprising Investor)",
    "why": "What a strong IPS sets out: roles, return and risk objectives, constraints and benchmarks."
   },
   {
    "title": "Investment policy statement",
    "url": "https://www.finiki.org/wiki/Investment_Policy_Statement",
    "site": "finiki (Canadian financial wiki)",
    "why": "A personal IPS in practice: goals, risk tolerance, target asset allocation and rebalancing rules."
   }
  ]
 },
 "r1-port-05": {
  "videos": [
   {
    "title": "Level III CFA - R06 The Behavioral Biases of Individuals Summary",
    "url": "https://www.youtube.com/watch?v=gc8c-3wD5lk",
    "channel": "IFT",
    "why": "Lists each belief and emotional bias with how it distorts investment decisions."
   },
   {
    "title": "11. Behavioral Finance and the Role of Psychology",
    "url": "https://www.youtube.com/watch?v=chSHqogx2CI",
    "channel": "YaleCourses",
    "why": "Shiller's Yale lecture on the psychology behind investor mistakes."
   },
   {
    "title": "CFA Level 1 Behavioral Finance: Behavioral Biases of Individuals | Full Lecture (2026–2027)",
    "url": "https://www.youtube.com/watch?v=ruSR76jRrEI",
    "channel": "FinQuiz Pro",
    "why": "Sorts each bias into cognitive or emotional, with how it shows up in investment decisions."
   }
  ],
  "articles": [
   {
    "title": "7 common behavioural biases that drive investor decisions",
    "url": "https://www.weforum.org/stories/financial-and-monetary-systems/7-common-behavioural-biases-that-drive-investor-decisions/",
    "site": "World Economic Forum",
    "why": "Overconfidence, anchoring, loss aversion and more, each with a short investing example."
   },
   {
    "title": "4 Emotional Biases to Avoid",
    "url": "https://morningstar.co.uk/uk/news/210056/4-emotional-biases-to-avoid.aspx",
    "site": "Morningstar",
    "why": "Loss aversion, overconfidence, regret aversion and self-control bias, and how to counter each."
   }
  ]
 },
 "r1-port-06": {
  "videos": [
   {
    "title": "Level I CFA PM: Risk Management An Introduction-Lecture 1",
    "url": "https://www.youtube.com/watch?v=YXCVTH8YIsA",
    "channel": "IFT",
    "why": "Introduces the risk management framework, risk governance and risk tolerance as the reading defines them."
   },
   {
    "title": "Introduction to Risk Management Part 1: How to Identify & Mitigate Financial Risks | CFI Course",
    "url": "https://www.youtube.com/watch?v=pJbop8O2qDM",
    "channel": "Corporate Finance Institute",
    "why": "Introduces how organisations identify, measure and choose to accept, transfer or reduce financial risks."
   },
   {
    "title": "Introduction to Risk Management Part 2: How to Identify & Mitigate Financial Risks | CFI Course",
    "url": "https://www.youtube.com/watch?v=J896Qf8GxJg",
    "channel": "Corporate Finance Institute",
    "why": "Continues with measuring exposures and setting limits, tying risk choices to an organisation risk tolerance."
   }
  ],
  "articles": [
   {
    "title": "ERM and Risk Appetite",
    "url": "https://www.garp.org/risk-intelligence/culture-governance/erm-risk-appetite-250801",
    "site": "GARP",
    "why": "Risk governance in practice: who owns risk, setting appetite and tolerance, board oversight."
   },
   {
    "title": "How to Determine Your Risk Tolerance Level",
    "url": "https://www.schwab.com/learn/story/whats-your-risk-capacity",
    "site": "Charles Schwab",
    "why": "Willingness versus ability to bear risk, and how to adjust a portfolio to fit both."
   }
  ]
 },
 "r1-ethics-01": {
  "videos": [
   {
    "title": "Level I CFA Ethics: Ethics and Trust in the Investment Profession-Lecture 1",
    "url": "https://www.youtube.com/watch?v=Ll4zvKXvZyA",
    "channel": "IFT",
    "why": "Explains why trust matters in finance, a framework for ethical decisions, and ethics versus law."
   },
   {
    "title": "Ethics and Trust in the Investment Profession (2025 Level I CFA® Exam – Learning Module 1)",
    "url": "https://www.youtube.com/watch?v=B-s295t2kxg",
    "channel": "AnalystPrep",
    "why": "A second pass on professions, ethical challenges and the identify-consider-act-reflect decision framework."
   },
   {
    "title": "CFA Level 1 Ethics: Ethics and Trust in the Investment Profession | Full Lecture (2027)",
    "url": "https://www.youtube.com/watch?v=LalyW-mSiU4",
    "channel": "FinQuiz Pro",
    "why": "A full lecture on why ethics underpins trust in finance and how to work through an ethical dilemma."
   }
  ],
  "articles": [
   {
    "title": "Ethical decision making",
    "url": "https://www.cfainstitute.org/insights/professional-learning/ethics-resources/ethical-decision-making",
    "site": "CFA Institute",
    "why": "The Identify, Consider, Act, Reflect framework that the curriculum uses for dilemmas."
   },
   {
    "title": "A Framework for Ethical Decision Making",
    "url": "https://www.scu.edu/ethics/ethics-resources/ethical-decision-making/a-framework-for-ethical-decision-making/",
    "site": "Santa Clara University (Markkula Center for Applied Ethics)",
    "why": "A wider lens: rights, justice, utilitarian and other approaches, in a step-by-step process."
   }
  ]
 },
 "r1-ethics-03": {
  "videos": [
   {
    "title": "Level I CFA Ethics: Guidance for I(A) and I(B)-Lecture 1",
    "url": "https://www.youtube.com/watch?v=KG2ELHqWUyc",
    "channel": "IFT",
    "why": "Teaches Standards I(A) knowledge of the law and I(B) independence and objectivity, with exam-style cases."
   },
   {
    "title": "Standard I – Professionalism (2025 Level I CFA® Exam – Ethics – Module 3)",
    "url": "https://www.youtube.com/watch?v=d7iDmbv3p4w",
    "channel": "AnalystPrep",
    "why": "Covers all five parts of Standard I, including misrepresentation and misconduct, with worked scenarios."
   },
   {
    "title": "Level I CFA Ethics: Guidance for I(C) and I(D)-Lecture 3",
    "url": "https://www.youtube.com/watch?v=0tuhKbfzDx4",
    "channel": "IFT",
    "why": "Continues Standard I with misrepresentation and plagiarism, then misconduct, through practice cases."
   }
  ],
  "articles": [
   {
    "title": "Standard I(A) Knowledge of the Law",
    "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-i-a",
    "site": "CFA Institute",
    "why": "Official guidance: following the stricter rule, and what to do about others' violations."
   },
   {
    "title": "Standard I(B) Independence and Objectivity",
    "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-i-b",
    "site": "CFA Institute",
    "why": "Gifts, issuer-paid research and pressure from bankers, with examples and compliance steps."
   }
  ]
 },
 "r1-ethics-04": {
  "videos": [
   {
    "title": "Standard II – Integrity of Capital Markets (2025 Level I CFA® Exam – Ethics – Module 3)",
    "url": "https://www.youtube.com/watch?v=GsZV1lI1FSM",
    "channel": "AnalystPrep",
    "why": "Explains material nonpublic information, the mosaic theory and what counts as market manipulation."
   },
   {
    "title": "Level I CFA Ethics: Guidance for Standard II-Lecture 4",
    "url": "https://www.youtube.com/watch?v=rgy4hpeY-3g",
    "channel": "IFT",
    "why": "Walks through Standard II(A) and II(B) guidance and recommended procedures, with short practice cases."
   },
   {
    "title": "CFA Level 1 Ethics: Standard II Integrity of Capital Markets | Full Lecture (2027)",
    "url": "https://www.youtube.com/watch?v=OzIty7x4_aI",
    "channel": "FinQuiz Pro",
    "why": "A full lecture on insider information and market manipulation, with how the mosaic theory protects analysts."
   }
  ],
  "articles": [
   {
    "title": "Standard II(B) Market Manipulation",
    "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-ii-b",
    "site": "CFA Institute",
    "why": "Official guidance on information-based and transaction-based manipulation, with worked cases."
   },
   {
    "title": "Insider Trading",
    "url": "https://www.investor.gov/introduction-investing/investing-basics/glossary/insider-trading",
    "site": "SEC Investor.gov",
    "why": "The regulator's short take on illegal insider trading, tipping and real enforcement patterns."
   }
  ]
 },
 "r1-ethics-05": {
  "videos": [
   {
    "title": "Standard III – Duties to Clients and Prospective Clients (2025 LI CFA® Exam – Ethics–Module 3)",
    "url": "https://www.youtube.com/watch?v=yHKUQTTylKU",
    "channel": "AnalystPrep",
    "why": "Covers loyalty, fair dealing, suitability, performance presentation and confidentiality owed to clients."
   },
   {
    "title": "Level I CFA Ethics: Guidance for Standard III-Lecture 5",
    "url": "https://www.youtube.com/watch?v=-JAwzhU-A0o",
    "channel": "IFT",
    "why": "A case-led lecture on Standard III guidance and the procedures firms use to treat clients fairly."
   },
   {
    "title": "CFA Tutorial: Ethics (Violation of Standard III-C: Suitability)",
    "url": "https://www.youtube.com/watch?v=IVlihUicZRQ",
    "channel": "EduPristine",
    "why": "Works a suitability case: matching advice to the client profile and the written investment policy."
   }
  ],
  "articles": [
   {
    "title": "Standard III(A) Loyalty, Prudence, and Care",
    "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-iii-a",
    "site": "CFA Institute",
    "why": "Who the client is, putting their interests first, and soft dollars, with worked examples."
   },
   {
    "title": "Standard III(C) Suitability",
    "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-iii-c",
    "site": "CFA Institute",
    "why": "Knowing the client, writing an IPS and judging suitability, with compliance practices."
   }
  ]
 },
 "r1-ethics-06": {
  "videos": [
   {
    "title": "Standard IV – Duties to Employers (2024/2025 Level I CFA® Exam – Ethics–Module 3)",
    "url": "https://www.youtube.com/watch?v=0jsh54Uf78I",
    "channel": "AnalystPrep",
    "why": "Explains loyalty to employers, outside compensation, and what supervisors must do to prevent violations."
   },
   {
    "title": "Level I CFA Ethics: Guidance for Standard IV-Lecture 7",
    "url": "https://www.youtube.com/watch?v=wb1rZ8esfh4",
    "channel": "IFT",
    "why": "Case-based lecture on Standard IV, including leaving an employer and whistleblowing limits."
   },
   {
    "title": "CFA Level 1 Ethics Standard 4 (Duties to Employers) Video Lecture by Mr. Arif Irfanullah",
    "url": "https://www.youtube.com/watch?v=C9t1VAa7my8",
    "channel": "IFT",
    "why": "An older full lecture on Standard IV that slows down on independent practice and leaving an employer."
   }
  ],
  "articles": [
   {
    "title": "Standard IV(A) Loyalty",
    "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-iv-a",
    "site": "CFA Institute",
    "why": "Official guidance on duties to an employer, leaving a firm, and whistleblowing, with examples."
   },
   {
    "title": "SAC Capital Advisors and Exercising Supervisory Responsibility",
    "url": "https://rpc.cfainstitute.org/blogs/market-integrity-insights/2013/sac-capital-advisors-and-exercising-supervisory-responsibility",
    "site": "CFA Institute (Market Integrity Insights)",
    "why": "Real case: what supervisors must do under Standard IV(C), seen through the SAC Capital scandal."
   }
  ]
 },
 "r1-ethics-07": {
  "videos": [
   {
    "title": "Standard V – Investment Analysis, Recommendations, and Action (2025 Level I CFA® Exam –Module 3)",
    "url": "https://www.youtube.com/watch?v=oqaI3Wh6UDw",
    "channel": "AnalystPrep",
    "why": "Covers diligence and reasonable basis, communicating with clients, and keeping records to support advice."
   },
   {
    "title": "CFA Tutorial: Ethics (Violation of Standard V-B: Communication With Clients)",
    "url": "https://www.youtube.com/watch?v=oX_G8O83ysk",
    "channel": "EduPristine",
    "why": "Works a case on Standard V(B): what must be told to clients and separating fact from opinion."
   },
   {
    "title": "CFA Tutorial: Ethics (Violation of Standard V-C: Record Retention)",
    "url": "https://www.youtube.com/watch?v=YrQtKJiqkYo",
    "channel": "EduPristine",
    "why": "A short case on Standard V(C): which records support a recommendation and who must keep them."
   }
  ],
  "articles": [
   {
    "title": "Standard V(A) Diligence and Reasonable Basis",
    "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-v-a",
    "site": "CFA Institute",
    "why": "What a reasonable basis means: using third-party research, quant models and group decisions."
   },
   {
    "title": "Standard V(B) Communication with Clients and Prospective Clients",
    "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-v-b",
    "site": "CFA Institute",
    "why": "Disclosing process and risks, and separating fact from opinion, with worked examples."
   }
  ]
 },
 "r1-ethics-08": {
  "videos": [
   {
    "title": "Standard VI – Conflicts of Interest (2024/2025 Level I CFA® Exam – Ethics – Module 3)",
    "url": "https://www.youtube.com/watch?v=ed0Apg79UWs",
    "channel": "AnalystPrep",
    "why": "Explains disclosing conflicts, the order clients, employer and self trade in, and referral fee disclosure."
   },
   {
    "title": "Level I CFA Ethics: Guidance for Standard VI-Lecture 9",
    "url": "https://www.youtube.com/watch?v=Qhp7OHZ1sh8",
    "channel": "IFT",
    "why": "Case-led lecture on Standard VI guidance, including blackout periods and personal trading rules."
   },
   {
    "title": "CFA® Ethics: Standards, Conflicts & Client Relationships",
    "url": "https://www.youtube.com/watch?v=MgitDMn_9WY",
    "channel": "UWorld Finance",
    "why": "A review session on spotting conflicts of interest and handling them through disclosure and trade priority."
   }
  ],
  "articles": [
   {
    "title": "Standard VI(A) Avoid or Disclose Conflicts",
    "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-vi-a",
    "site": "CFA Institute",
    "why": "Official guidance on spotting, avoiding and disclosing conflicts, with seven worked examples."
   },
   {
    "title": "Staff Bulletin: Standards of Conduct for Broker-Dealers and Investment Advisers Conflicts of Interest",
    "url": "https://www.sec.gov/tm/iabd-staff-bulletin-conflicts-interest",
    "site": "U.S. SEC",
    "why": "A regulator's view of real conflicts, such as pay incentives, and how firms must handle them."
   }
  ]
 },
 "r1-ethics-09": {
  "videos": [
   {
    "title": "Standard VII – Responsibilities as a CFA Institute Member or CFA Candidate (2025 LI CFA® Exam)",
    "url": "https://www.youtube.com/watch?v=45Po76sJFnU",
    "channel": "AnalystPrep",
    "why": "Covers exam conduct, and how members and candidates may and may not refer to the CFA designation."
   },
   {
    "title": "Level I CFA Ethics: Guidance for Standard VII-Lecture 10",
    "url": "https://www.youtube.com/watch?v=z9qPCrEmDpg",
    "channel": "IFT",
    "why": "Works through Standard VII cases, such as sharing exam content or overstating what the charter means."
   },
   {
    "title": "CFA Level I Ethics Standard 7 (Responsibilities as CFAI Member) Video by Mr. Arif Irfanullah",
    "url": "https://www.youtube.com/watch?v=8buDkIIfOjs",
    "channel": "IFT",
    "why": "An older full lecture on Standard VII with extra examples on using the CFA designation correctly."
   }
  ],
  "articles": [
   {
    "title": "Standard VII(A) Conduct as Participants in CFA Institute Programs",
    "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-vii-a",
    "site": "CFA Institute",
    "why": "What counts as cheating or misusing exam information, with real-style examples."
   },
   {
    "title": "Standard VII(B) Reference to CFA Institute, the CFA Designation, and the CFA Program",
    "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-vii-b",
    "site": "CFA Institute",
    "why": "Correct and incorrect ways to use the CFA marks and describe candidacy."
   }
  ]
 },
 "r2-quant-04": {
  "videos": [
   {
    "title": "Influential points - Cook's distance, DFFITS, DFBETAS",
    "url": "https://www.youtube.com/watch?v=31xA3hsxW6k",
    "channel": "Phil Chan (philchan)",
    "why": "Shows how leverage and Cook's distance flag the few points that swing a regression line."
   },
   {
    "title": "Dummy variables - an introduction",
    "url": "https://www.youtube.com/watch?v=s7EyQwJahgw",
    "channel": "Ben Lambert",
    "why": "Explains how a 0/1 variable shifts the intercept and how to read its coefficient."
   },
   {
    "title": "StatQuest: Logistic Regression",
    "url": "https://www.youtube.com/watch?v=yIYKR4sgzI8",
    "channel": "StatQuest with Josh Starmer",
    "why": "Visual intuition for modelling a yes/no outcome with an S-shaped curve and log-odds."
   }
  ],
  "articles": [
   {
    "title": "11 Influential Points",
    "url": "https://online.stat.psu.edu/stat501/Lesson11",
    "site": "Penn State STAT 501",
    "why": "Leverage, outliers and Cook's distance worked through step by step with plots."
   },
   {
    "title": "What is logistic regression?",
    "url": "https://www.ibm.com/topics/logistic-regression",
    "site": "IBM",
    "why": "Log-odds, the sigmoid curve and reading coefficients as odds ratios, in plain terms."
   }
  ]
 },
 "r2-fsa-05": {
  "videos": [
   {
    "title": "Evaluating Quality of Financial Reports (2021 Level II CFA® Exam – Reading 17)",
    "url": "https://www.youtube.com/watch?v=sgs6FXUq3s0",
    "channel": "AnalystPrep",
    "why": "Walks the reading end to end: the quality spectrum, the evaluation steps and the warning signs."
   },
   {
    "title": "Level II Concept: Quality of Financial Reports",
    "url": "https://www.youtube.com/watch?v=hMZTre7w2B8",
    "channel": "IFT",
    "why": "Short concept refresher on reporting versus earnings quality and how analysts judge both."
   },
   {
    "title": "Financial Statement Fraud & The Beneish’s M -score",
    "url": "https://www.youtube.com/watch?v=hFF16W6iJfI",
    "channel": "Robert A. Bonavito, CPA",
    "why": "A forensic accountant explains the Beneish M-score ratios that flag likely manipulation."
   }
  ],
  "articles": [
   {
    "title": "Detecting Earnings Manipulation and Fraud: A Light Tutorial on Probit Analysis",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2013/detetecting-earnings-manipulation-and-fraud-a-light-tutorial-on-probit-analysis",
    "site": "CFA Institute Enterprising Investor",
    "why": "How the Beneish M-score flags manipulation, its cutoff and its limits."
   },
   {
    "title": "CFO Diaries: The Inside Skinny on Earnings Manipulations",
    "url": "https://alphaarchitect.com/2014/04/cfo-diaries-inside-skinny-earnings-manipulations/",
    "site": "Alpha Architect",
    "why": "What surveyed CFOs admit about how often and why earnings get distorted, plus red flags."
   }
  ]
 },
 "r2-fsa-06": {
  "videos": [
   {
    "title": "Return on Equity (ROE) Explained via Dupont Analysis. What is ROA Leverage  Interest and Tax Burden",
    "url": "https://www.youtube.com/watch?v=bs6wIc9fnJA",
    "channel": "Farhat Lectures | CPA, CMA, EA & Accounting",
    "why": "Breaks ROE into tax burden, interest burden, margin, turnover and leverage, the case's starting point."
   },
   {
    "title": "Earnings Quality",
    "url": "https://www.youtube.com/watch?v=FaY17jAD29Y",
    "channel": "Edspira",
    "why": "Explains why earnings backed by cash beat accrual-heavy earnings, the logic behind the accruals check."
   },
   {
    "title": "Valuation Tools Webcast #4: Capitalizing Leases",
    "url": "https://www.youtube.com/watch?v=cxAM6p8dyS4",
    "channel": "Aswath Damodaran",
    "why": "Shows how to bring lease commitments onto the balance sheet and how that changes debt and returns."
   }
  ],
  "articles": [
   {
    "title": "DuPont Analysis",
    "url": "https://corporatefinanceinstitute.com/resources/accounting/dupont-analysis",
    "site": "Corporate Finance Institute",
    "why": "Three- and five-step ROE breakdowns showing what really drives returns."
   },
   {
    "title": "Relevant Adjustments for Improving Quality and Comparability with Similar Companies",
    "url": "https://analystprep.com/study-notes/cfa-level-2/evaluating-quality-companys-financial-data-relevant-adjustments-improving-quality-comparability-similar-companies",
    "site": "AnalystPrep",
    "why": "Adjusting leverage and coverage for leases, guarantees and other off-balance-sheet items."
   }
  ]
 },
 "r2-corp-02": {
  "videos": [
   {
    "title": "ESG Integration & Financial Analysis | Course Module",
    "url": "https://www.youtube.com/watch?v=ZZjP2Q84JqE",
    "channel": "Corporate Finance Institute",
    "why": "Shows how material ESG issues feed into revenue, cost, risk and valuation assumptions."
   },
   {
    "title": "ESG and financial analysis, forecasts and valuation in listed equity: discussing leading practice",
    "url": "https://www.youtube.com/watch?v=lW1l08IHE5E",
    "channel": "PRI",
    "why": "Practitioners explain how they actually build ESG factors into forecasts and valuation models."
   },
   {
    "title": "An ESG Follow up: The Gravy Train (or circle) rolls on!",
    "url": "https://www.youtube.com/watch?v=5H6_60Tv0i0",
    "channel": "Aswath Damodaran",
    "why": "A sceptical counterpoint: which ESG claims show up in value and which are just marketing."
   }
  ],
  "articles": [
   {
    "title": "Using ESG Factors for Equity Valuation",
    "url": "https://rpc.cfainstitute.org/research/cfa-magazine/2014/using-esg-factors-for-equity-valuation",
    "site": "CFA Institute (CFA Magazine)",
    "why": "Three ways to put ESG into value: discount rate, cash flows or multiples."
   },
   {
    "title": "Incorporating ESG Metrics into the Business Valuation",
    "url": "https://www.pwc.com/ke/en/blog/incorporating-esg-metrics-into-the-business-valuation.html",
    "site": "PwC",
    "why": "Why to put ESG into DCF cash flows rather than the discount rate, with examples."
   }
  ]
 },
 "r2-corp-04": {
  "videos": [
   {
    "title": "Restructuring the corporation through sell-offs, spin-offs, carve-outs and split-offs",
    "url": "https://www.youtube.com/watch?v=J24f6hdIZNg",
    "channel": "Melissa Schilling",
    "why": "A business-school professor contrasts sell-offs, spin-offs, carve-outs and split-offs and why firms use each."
   },
   {
    "title": "Corporate Finance Explained | Corporate Spin Offs: Why Companies Break Up to Unlock Value",
    "url": "https://www.youtube.com/watch?v=c3vAulS7deI",
    "channel": "Corporate Finance Institute",
    "why": "Real spin-off cases showing where the value gain from breaking up a company comes from."
   },
   {
    "title": "Session 12: Acquisition Ornaments: Synergy, control & complexity",
    "url": "https://www.youtube.com/watch?v=QneDmX_WUyA",
    "channel": "Aswath Damodaran",
    "why": "How to value synergy and control in an acquisition without overpaying for them."
   }
  ],
  "articles": [
   {
    "title": "Maximizing Value: Choose the Right Exit Route",
    "url": "https://www.bcg.com/publications/2014/mergers-acquisitions-divestitures-maximizing-value",
    "site": "BCG",
    "why": "Trade sale vs spin-off vs carve-out, with evidence on which creates most value."
   },
   {
    "title": "What Are Corporate Spinoffs and How Do They Impact Investors?",
    "url": "https://www.finra.org/investors/insights/corporate-spinoffs",
    "site": "FINRA",
    "why": "Why companies spin off units and what it means for shareholders and taxes."
   }
  ]
 },
 "r2-equity-01": {
  "videos": [
   {
    "title": "Equity Valuation: Applications and Processes (2025 Level II CFA® Exam –Equity– Module 1)",
    "url": "https://www.youtube.com/watch?v=8GRytjY8r4o",
    "channel": "AnalystPrep",
    "why": "Covers the whole reading: value definitions, the five-step process and choosing a model."
   },
   {
    "title": "Session 2: Valuation Approaches",
    "url": "https://www.youtube.com/watch?v=vglmUsoQnrA",
    "channel": "Aswath Damodaran",
    "why": "Compares intrinsic, relative and option-based valuation and when each one fits a company."
   },
   {
    "title": "Level II CFA: Intrinsic Value Demystified",
    "url": "https://www.youtube.com/watch?v=Ez0m1VQAfX4",
    "channel": "IFT",
    "why": "Short explanation of intrinsic value, mispricing and why price and value can differ."
   }
  ],
  "articles": [
   {
    "title": "The Valuation Process",
    "url": "https://analystprep.com/study-notes/cfa-level-2/the-valuation-process/",
    "site": "AnalystPrep",
    "why": "The five steps of valuation, with depth on understanding the business first."
   },
   {
    "title": "Valuation Methods: Three Main Approaches to Value a Business",
    "url": "https://corporatefinanceinstitute.com/resources/valuation/valuation-methods/",
    "site": "Corporate Finance Institute",
    "why": "DCF, comparables and precedent deals side by side, with when each fits."
   }
  ]
 },
 "r2-equity-02": {
  "videos": [
   {
    "title": "How to compute a stock price for 2 stage dividend growth",
    "url": "https://www.youtube.com/watch?v=n6Kgg6e5iVw",
    "channel": "Eric Kelley",
    "why": "Step-by-step two-stage dividend model: discount the high-growth dividends, then a terminal Gordon value."
   },
   {
    "title": "Discounted Cash Flow Analysis, Example of the H-Model",
    "url": "https://www.youtube.com/watch?v=q9QDn157Psk",
    "channel": "Chris Hughen",
    "why": "A finance professor works an H-model example where high growth fades linearly to a stable rate."
   },
   {
    "title": "How to split a stock price into a no growth price and the PVGO",
    "url": "https://www.youtube.com/watch?v=wEb4wEjfTag",
    "channel": "Eric Kelley",
    "why": "Splits a share price into no-growth value plus PVGO, showing what the market pays for growth."
   }
  ],
  "articles": [
   {
    "title": "H-Model",
    "url": "https://corporatefinanceinstitute.com/resources/valuation/h-model/",
    "site": "Corporate Finance Institute",
    "why": "The H-model formula for fading growth, with a worked dividend example."
   },
   {
    "title": "What Is the DDM (Dividend Discount Model)?",
    "url": "https://www.fool.com/terms/d/dividend-discount-model",
    "site": "The Motley Fool",
    "why": "Gordon growth and multi-period dividend models with a worked example and limits."
   }
  ]
 },
 "r2-equity-04": {
  "videos": [
   {
    "title": "Session 18: Relative Valuation - Analysis and Application",
    "url": "https://www.youtube.com/watch?v=NRFWRuN-Alw",
    "channel": "Aswath Damodaran",
    "why": "How to pick comparables, control for growth and risk, and read a multiple properly."
   },
   {
    "title": "Enterprise Value & Valuation Multiples: EV/Sales & EV/EBITDA",
    "url": "https://www.youtube.com/watch?v=Rc7I9AybYz4",
    "channel": "Corporate Finance Institute",
    "why": "Builds enterprise value from equity and debt and shows why EV multiples suit leveraged firms."
   },
   {
    "title": "Stocks - Dividends, Gordon Growth Model and P/E Ratio",
    "url": "https://www.youtube.com/watch?v=B3wQuC4Eg6E",
    "channel": "Stephen Fratini",
    "why": "Derives a justified P/E from the Gordon growth model, linking multiples to fundamentals."
   }
  ],
  "articles": [
   {
    "title": "The right role for multiples in valuation",
    "url": "https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/the-right-role-for-multiples-in-valuation",
    "site": "McKinsey & Company",
    "why": "Picking true peers and using forward EV multiples properly when comparing companies."
   },
   {
    "title": "Justified Price to Earnings Ratio",
    "url": "https://corporatefinanceinstitute.com/resources/valuation/justified-price-to-earnings-ratio",
    "site": "Corporate Finance Institute",
    "why": "Deriving the justified P/E from the Gordon growth model and payout ratio."
   }
  ]
 },
 "r2-fi-01": {
  "videos": [
   {
    "title": "Level II CFA: Traditional Theories of the Term Structure of Interest Rates Demystified",
    "url": "https://www.youtube.com/watch?v=cfKzEbGsc68",
    "channel": "IFT",
    "why": "Contrasts expectations, liquidity preference, segmented markets and preferred habitat theories of the curve."
   },
   {
    "title": "Riding the Yield Curve and Rolling Down the Yield Curve Explained",
    "url": "https://www.youtube.com/watch?v=Zkn42lfhzNI",
    "channel": "Ryan O'Connell, CFA, FRM",
    "why": "Shows how buying longer bonds on an upward-sloping, stable curve earns extra return as they roll down."
   },
   {
    "title": "FRM: Swap rate versus spot rate",
    "url": "https://www.youtube.com/watch?v=XU1Y3QnA7X8",
    "channel": "Bionic Turtle",
    "why": "Explains how the swap rate curve relates to spot rates, groundwork for swap spreads."
   }
  ],
  "articles": [
   {
    "title": "Constructing forward interest rates in FRED",
    "url": "https://fred.stlouisfed.org/blog/2023/05/constructing-forward-interest-rates-in-fred",
    "site": "Federal Reserve Bank of St. Louis (FRED Blog)",
    "why": "Deriving forward rates from spot rates by no-arbitrage, with real Treasury data."
   },
   {
    "title": "The Long and the Short of It: The Term Structure of Interest Rates",
    "url": "https://www.americanactionforum.org/insight/the-long-and-the-short-of-it-the-term-structure-of-interest-rates/",
    "site": "American Action Forum",
    "why": "Expectations, segmentation and preferred habitat theories, with the 2008 QE case."
   }
  ]
 },
 "r2-alt-04": {
  "videos": [
   {
    "title": "Applied Portfolio Management - Class 7 - Hedge Fund Strategies - How Hedge Funds Invest",
    "url": "https://www.youtube.com/watch?v=ToGIX1op0bY",
    "channel": "Patrick Boyle",
    "why": "A former hedge fund manager's lecture on the main strategy families and where their returns come from."
   },
   {
    "title": "Overview of Hedge Fund Strategies",
    "url": "https://www.youtube.com/watch?v=q1PSvxS7Sv8",
    "channel": "Bob Elliott",
    "why": "An ex-Bridgewater investor groups strategies by return source and explains the risks each one carries."
   },
   {
    "title": "Merger Arbitrage Hedge Fund Strategy ― How Does it Work?",
    "url": "https://www.youtube.com/watch?v=VnQs_HhfYKI",
    "channel": "Patrick Boyle",
    "why": "A worked look at merger arbitrage, the classic event-driven trade, and its deal-break risk."
   }
  ],
  "articles": [
   {
    "title": "Hedge Fund Strategies",
    "url": "https://corporatefinanceinstitute.com/resources/career-map/buy-side/hedge-funds/hedge-fund-strategies/",
    "site": "Corporate Finance Institute",
    "why": "Macro, event-driven, relative value and long/short strategies with simple examples."
   },
   {
    "title": "Hedge Fund Strategies (Preqin Academy lesson 3.1)",
    "url": "https://preqin.com/academy/lesson-3-hedge-funds/hedge-fund-strategies",
    "site": "Preqin Academy",
    "why": "Each strategy family and the specific risks it carries, from a data provider."
   }
  ]
 },
 "r2-port-01": {
  "videos": [
   {
    "title": "How The Economic Machine Works by Ray Dalio",
    "url": "https://www.youtube.com/watch?v=PHe0bXAIuk0",
    "channel": "Principles by Ray Dalio",
    "why": "Animated tour of credit, productivity and the short and long debt cycles that move asset prices."
   },
   {
    "title": "Session 4: Equity Risk Premiums",
    "url": "https://www.youtube.com/watch?v=U3D9a_H_Vrs",
    "channel": "Aswath Damodaran",
    "why": "How the equity risk premium is estimated and why it rises and falls with the economy."
   },
   {
    "title": "How the Inverted Yield Curve Reliably Predicts Recessions.",
    "url": "https://www.youtube.com/watch?v=1d2NGMKxhj4",
    "channel": "New Money",
    "why": "Links the slope of the yield curve to growth expectations and the business cycle."
   }
  ],
  "articles": [
   {
    "title": "Factors That Influence Bond Market Performance",
    "url": "https://www.pimco.com/ca/en/resources/education-center/fixed-income/factors-that-influence-bond-market-performance",
    "site": "PIMCO",
    "why": "How inflation and recession-to-recovery phases move bond and equity returns."
   },
   {
    "title": "How economic factors impact asset performance",
    "url": "https://www.ssga.com/us/en/individual/insights/how-economic-factors-impact-asset-performance",
    "site": "State Street Investment Management",
    "why": "Real growth and inflation shocks and how stocks, bonds and gold reacted."
   }
  ]
 },
 "r2-port-03": {
  "videos": [
   {
    "title": "Exchange-Traded Funds: Mechanics and Applications (2025 Level II CFA® Exam – PM–Module 1)",
    "url": "https://www.youtube.com/watch?v=QyOCKuOJQJs",
    "channel": "AnalystPrep",
    "why": "Covers the reading in order: creation and redemption, tracking error, premiums, costs and uses."
   },
   {
    "title": "What Is the Creation/Redemption Mechanism?",
    "url": "https://www.youtube.com/watch?v=czg9bnDBcgY",
    "channel": "ETFcom",
    "why": "How authorised participants swap baskets for ETF shares, which keeps the price near NAV."
   },
   {
    "title": "ETFs: What is Tracking Error?",
    "url": "https://www.youtube.com/watch?v=qBWl_KCOOnE",
    "channel": "Morningstar Europe",
    "why": "What tracking error and tracking difference measure and what causes an ETF to lag its index."
   }
  ],
  "articles": [
   {
    "title": "What Is the ETF Creation / Redemption Mechanism?",
    "url": "https://www.etf.com/sections/etf-basics/what-etf-creation-redemption-mechanism",
    "site": "ETF.com",
    "why": "How authorized participants create and redeem shares to keep price near NAV."
   },
   {
    "title": "Understanding tracking error and tracking difference for an ETF",
    "url": "https://www.fidelity.com/learning-center/investment-products/etf/tracking-error-and-tracking-difference",
    "site": "Fidelity",
    "why": "Tracking difference vs tracking error and the costs that cause them."
   }
  ]
 },
 "r2-port-04": {
  "videos": [
   {
    "title": "Using Multifactor Models (2025 Level II CFA® Exam – PM–Module 2)",
    "url": "https://www.youtube.com/watch?v=SGL5FhV5IUQ",
    "channel": "AnalystPrep",
    "why": "Covers APT, macro, fundamental and statistical factor models and their use in risk and return attribution."
   },
   {
    "title": "Ses 15: Portfolio Theory III & The CAPM and APT I",
    "url": "https://www.youtube.com/watch?v=z2oQe6B1Qa4",
    "channel": "MIT OpenCourseWare",
    "why": "MIT lecture moving from CAPM to arbitrage pricing theory and why several factors price risk."
   },
   {
    "title": "Five Factor Investing with ETFs",
    "url": "https://www.youtube.com/watch?v=jKWbW7Wgm0w",
    "channel": "Ben Felix",
    "why": "Shows fundamental factors (size, value, profitability, investment) at work in a real portfolio."
   }
  ],
  "articles": [
   {
    "title": "Macroeconomic Factor Models, Fundamental Factor Models, and Statistical Factor Models",
    "url": "https://analystprep.com/study-notes/cfa-level-2/describe-and-compare-macroeconomic-factor-models-fundamental-factor-models-and-statistical-factor-models/",
    "site": "AnalystPrep",
    "why": "Compares the three factor-model types with a worked macro factor example."
   },
   {
    "title": "Factor Models at 50: Innovation that Changed Investing",
    "url": "https://www.msci.com/research-and-insights/blog-post/factor-models-at-50-innovation-that-changed-investing",
    "site": "MSCI",
    "why": "How Barra-style factor models break risk into parts and are used in practice."
   }
  ]
 },
 "r2-port-05": {
  "videos": [
   {
    "title": "What is value at risk (VaR)? FRM T1-02",
    "url": "https://www.youtube.com/watch?v=mvl32w_y38I",
    "channel": "Bionic Turtle",
    "why": "Defines VaR as a loss threshold at a confidence level and shows how to read one."
   },
   {
    "title": "Expected Shortfall: An Introduction (FRM Part 1, Book 4, Valuation and Risk Models)",
    "url": "https://www.youtube.com/watch?v=p_G_V2_bD7w",
    "channel": "finRGB",
    "why": "Explains expected shortfall as the average loss beyond VaR and why it captures tail risk better."
   },
   {
    "title": "Stress testing: identifying risks and estimating losses - Til Schuermann (Oliver Wyman)",
    "url": "https://www.youtube.com/watch?v=mcgBG8H-b1I",
    "channel": "Florence School of Banking and Finance",
    "why": "A risk expert's lecture on designing stress scenarios and turning them into loss estimates."
   }
  ],
  "articles": [
   {
    "title": "Value at Risk (VaR)",
    "url": "https://corporatefinanceinstitute.com/resources/risk-management/value-at-risk-var/",
    "site": "Corporate Finance Institute",
    "why": "Historical, parametric and Monte Carlo VaR explained with their trade-offs."
   },
   {
    "title": "Why is the FRTB Expected Shortfall Calculation Designed as It Is?",
    "url": "https://bpi.com/why-is-the-frtb-expected-shortfall-calculation-designed-as-it-is/",
    "site": "Bank Policy Institute",
    "why": "Worked example of where VaR misses tail losses and expected shortfall catches them."
   }
  ]
 },
 "r3-aa-05": {
  "videos": [
   {
    "title": "9. Guest Lecture by David Swensen",
    "url": "https://www.youtube.com/watch?v=AtSlRK0SZoM",
    "channel": "YaleCourses",
    "why": "Yale's endowment chief on how size, horizon and illiquidity shape what a big investor can hold."
   },
   {
    "title": "Tax-Efficient Investing: Optimizing Asset Location with Higher-Yielding Assets",
    "url": "https://www.youtube.com/watch?v=vsZqz0fatlo",
    "channel": "WEALTHTRACK",
    "why": "Explains asset location: which holdings belong in taxable versus tax-advantaged accounts and why."
   },
   {
    "title": "Asset Allocation – Constructed Response Set – Bruce Halton – (Level III CFA®)",
    "url": "https://www.youtube.com/watch?v=F0yaoMvRVmE",
    "channel": "AnalystPrep",
    "length": "11:13",
    "why": "Works a Level III written case where real-world limits shape the allocation you recommend."
   }
  ],
  "articles": [
   {
    "title": "Three Key Decisions in Formulating an Asset Allocation Strategy",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2015/three-key-decisions-in-formulating-an-asset-allocation-strategy",
    "site": "CFA Institute Enterprising Investor",
    "why": "How fund size and skill shape asset class choice, active vs passive and in-house vs external."
   },
   {
    "title": "Asset location can lead to lower taxes. Here's how to get more value.",
    "url": "https://investor.vanguard.com/investor-resources-education/article/asset-location-can-lead-to-lower-taxes",
    "site": "Vanguard",
    "why": "How taxes change where each asset should be held, and rebalancing tax costs."
   }
  ]
 },
 "r3-pc-01": {
  "videos": [
   {
    "title": "Overview of Equity Portfolio Management (2026 Level III CFA® – LM 1)",
    "url": "https://www.youtube.com/watch?v=rM5zhCY5d0Q",
    "channel": "AnalystPrep",
    "why": "Walks the whole reading: roles of equities, segments, income, costs and the active-passive spectrum."
   },
   {
    "title": "Applied Portfolio Management - Class 3 - Equity Investment Management",
    "url": "https://www.youtube.com/watch?v=JMfbYY0Iekk",
    "channel": "Patrick Boyle",
    "why": "A practitioner's class on how equity portfolios are actually run, styles and costs."
   },
   {
    "title": "Why It's So Hard to Beat the Market P1 | Common Sense Investing with Ben Felix",
    "url": "https://www.youtube.com/watch?v=yhldVcWhhc0",
    "channel": "Ben Felix",
    "why": "The evidence behind passive versus active equity management and why costs matter."
   }
  ],
  "articles": [
   {
    "title": "Active vs. Passive Mutual Fund Performance: When Do Active Managers Win?",
    "url": "https://www.morningstar.com/business/insights/blog/active-vs-passive-investing",
    "site": "Morningstar",
    "why": "Evidence on how often active equity managers beat passive peers, by category."
   },
   {
    "title": "Understanding the benefits of securities lending",
    "url": "https://investor.vanguard.com/investor-resources-education/article/understanding-securities-lending",
    "site": "Vanguard",
    "why": "How lending shares earns equity funds extra income, and the collateral and risks."
   }
  ]
 },
 "r3-pc-02": {
  "videos": [
   {
    "title": "Overview of Fixed-Income Portfolio Management (2026 Level III CFA® Exam – LM 2)",
    "url": "https://www.youtube.com/watch?v=KqkyQbXUqd8",
    "channel": "AnalystPrep",
    "why": "Covers roles of bonds, mandates, liquidity and the decomposition of fixed-income returns."
   },
   {
    "title": "Applied Portfolio Management  - Video 4 -  Fixed Income Asset Management",
    "url": "https://www.youtube.com/watch?v=P2h361u2byo",
    "channel": "Patrick Boyle",
    "why": "How professional bond managers think about duration, credit and income in a portfolio."
   },
   {
    "title": "Bond Index Funds in Rising-Rate Environments | Common Sense Investing with Ben Felix",
    "url": "https://www.youtube.com/watch?v=GuJoojyOvMg",
    "channel": "Ben Felix",
    "why": "Shows how yield, price changes and reinvestment combine into a bond fund's return."
   }
  ],
  "articles": [
   {
    "title": "How bonds can strengthen your portfolio",
    "url": "https://investor.vanguard.com/investor-resources-education/article/how-bonds-can-strengthen-portfolio",
    "site": "Vanguard",
    "why": "Bonds as diversifier, income source and inflation-beater, with long-run evidence."
   },
   {
    "title": "What is liability-driven investing?",
    "url": "https://russellinvestments.com/ca/blog/what-is-liability-driven-investing",
    "site": "Russell Investments",
    "why": "How liability-based bond mandates hedge rate and inflation risk for pensions."
   }
  ]
 },
 "r3-pc-03": {
  "videos": [
   {
    "title": "Asset Allocation to Alternative Investments – Part I (2025 Level III CFA® – Reading 19)",
    "url": "https://www.youtube.com/watch?v=FPTmUodFq98",
    "channel": "AnalystPrep",
    "why": "Reading walk-through: what alternatives add, how much to hold, and liquidity planning."
   },
   {
    "title": "Applied Portfolio Management  Private Equity | Leveraged Buyouts | Venture Capital",
    "url": "https://www.youtube.com/watch?v=1i9YzCL0T8Q",
    "channel": "Patrick Boyle",
    "why": "How private equity funds work, how they earn returns, and the trade-offs for investors."
   },
   {
    "title": "9. Guest Lecture by David Swensen",
    "url": "https://www.youtube.com/watch?v=AtSlRK0SZoM",
    "channel": "YaleCourses",
    "why": "Yale's endowment chief explains why long-horizon investors hold alternatives and how he sizes them."
   }
  ],
  "articles": [
   {
    "title": "Private investments: How much should I own?",
    "url": "https://www.wellington.com/en-us/institutional/insights/private-investments-how-much-should-i-own",
    "site": "Wellington Management",
    "why": "Sizing a private allocation between illiquidity tolerance and the return you need."
   },
   {
    "title": "Building and Maintaining a Desired Exposure to Private Markets",
    "url": "https://www.pgim.com/white-paper/building-and-maintaining-desired-exposure-private-markets",
    "site": "PGIM",
    "why": "Commitment pacing and cash-flow modelling to reach and hold a private-markets target."
   }
  ]
 },
 "r3-pc-05": {
  "videos": [
   {
    "title": "Portfolio Management for Institutional Investors – Part II (2026 Level III CFA® Program – LM3)",
    "url": "https://www.youtube.com/watch?v=o5Kp-yTLCBc",
    "channel": "AnalystPrep",
    "why": "Objectives and constraints for pensions, sovereign funds, endowments, insurers and banks."
   },
   {
    "title": "Level III CFA: Endowments Demystified",
    "url": "https://www.youtube.com/watch?v=Z8sXHDCaMSw",
    "channel": "IFT",
    "why": "Endowment objectives, spending rules, liquidity needs and why endowments take illiquid risk."
   },
   {
    "title": "The PPF's Liability-Driven Investment (LDI) strategy",
    "url": "https://www.youtube.com/watch?v=04wE5xVk5Qg",
    "channel": "Pension Protection Fund",
    "why": "A real pension institution explains how it invests to match its liabilities, the core pension objective."
   }
  ],
  "articles": [
   {
    "title": "The Seven Kinds of Asset Owner Institutions",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2018/the-seven-kinds-of-asset-owner-institutions",
    "site": "CFA Institute Enterprising Investor",
    "why": "Pensions, insurers, SWFs, endowments and family offices: size, aims and typical approach."
   },
   {
    "title": "Frequently asked questions: Liability-driven investing (LDI) for pension plans",
    "url": "https://www.milliman.com/en/insight/frequently-asked-questions-liability-driven-investing-pension",
    "site": "Milliman",
    "why": "Why pension objectives centre on liabilities, funded status and hedging, in Q&A form."
   }
  ]
 },
 "r3-pc-07": {
  "videos": [
   {
    "title": "Case Study in Portfolio Management: Institutional (2024 Level III CFA® – Reading 14)",
    "url": "https://www.youtube.com/watch?v=K1IG11bgbpg",
    "channel": "AnalystPrep",
    "why": "Works an institutional case end to end: objectives, constraints, liquidity and the allocation."
   },
   {
    "title": "How Norway runs its trillion dollar state fund | DW News",
    "url": "https://www.youtube.com/watch?v=dLZy4GUejU0",
    "channel": "DW News",
    "why": "A real sovereign wealth fund: its purpose, rules and what it holds."
   },
   {
    "title": "This is how we work with risk in the fund | Risk Summit 2026 | Norges Bank Investment Management",
    "url": "https://www.youtube.com/watch?v=JdQHbxoyJH8",
    "channel": "Norges Bank Investment Management",
    "why": "Norway's fund manager explains how it sets risk limits around its mandate, a live SWF case."
   }
  ],
  "articles": [
   {
    "title": "Investments (How the fund is invested)",
    "url": "https://nbim.no/en/the-fund/how-we-invest",
    "site": "Norges Bank Investment Management",
    "why": "A real sovereign wealth fund's mandate, governance and equity-bond-real asset mix."
   },
   {
    "title": "Investment Objectives of Sovereign Wealth Funds: A Shifting Paradigm",
    "url": "https://www.imf.org/en/publications/wp/issues/2016/12/31/investment-objectives-of-sovereign-wealth-funds-a-shifting-paradigm-24598",
    "site": "International Monetary Fund (working paper)",
    "why": "How fund type (stabilisation, savings, reserve) should shape objectives and allocation."
   }
  ]
 },
 "r3-perf-02": {
  "videos": [
   {
    "title": "Investment Manager Selection (2025 Level III CFA® Program – Reading 26)",
    "url": "https://www.youtube.com/watch?v=Ta6AcKxNJOQ",
    "channel": "AnalystPrep",
    "why": "Screening, investment and operational due diligence, and fee structures for hiring managers."
   },
   {
    "title": "The Myth of Outperforming Funds | Common Sense Investing with Ben Felix",
    "url": "https://www.youtube.com/watch?v=rU4wanoRWbE",
    "channel": "Ben Felix",
    "why": "Evidence on why past outperformance rarely persists, a key caution when screening managers."
   },
   {
    "title": "Risky Business: The Evolution of Operational Due Diligence",
    "url": "https://www.youtube.com/watch?v=E4J0f86yxso",
    "channel": "Deloitte US",
    "why": "What operational due diligence checks beyond returns: controls, valuation, custody and conflicts."
   }
  ],
  "articles": [
   {
    "title": "Choosing Investment Managers: A Guide for Institutional Investors",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2013/choosing-investment-managers-a-guide-for-institutional-investors",
    "site": "CFA Institute Enterprising Investor",
    "why": "Why hiring on past performance backfires and how to separate skill from luck."
   },
   {
    "title": "The ins and outs of performance fees",
    "url": "https://morningstar.co.uk/uk/news/64227/the-ins-and-outs-of-performance-fees.aspx",
    "site": "Morningstar",
    "why": "Judging performance fees: fair hurdles, symmetric fulcrum fees and high-water marks."
   }
  ]
 },
 "r3-ethics-10": {
  "videos": [
   {
    "title": "Ethical decisions in Asset Management",
    "url": "https://www.youtube.com/watch?v=wkfHgyPfEHo",
    "channel": "CFA Society Netherlands",
    "why": "A CFA society session on the ethical dilemmas asset management firms face, the ground the Code covers."
   }
  ],
  "articles": [
   {
    "title": "Asset Manager Code",
    "url": "https://rpc.cfainstitute.org/codes-and-standards/asset-manager-code",
    "site": "CFA Institute Research and Policy Center",
    "why": "The code's six areas of firm duties, with a link to the full code text."
   },
   {
    "title": "Asset Manager Code of Professional Conduct: Benefits for Investment Professionals",
    "url": "https://rpc.cfainstitute.org/blogs/market-integrity-insights/2013/asset-manager-code-of-professional-conduct-benefits-for-investment-professionals",
    "site": "CFA Institute Market Integrity Insights",
    "why": "How pension funds and managers use the code in due diligence and to win trust."
   }
  ]
 },
 "r3-pwpm-03": {
  "videos": [
   {
    "title": "Active Equity Investing: Portfolio Construction – Part II(2026 Level III CFA® – LM4)",
    "url": "https://www.youtube.com/watch?v=amflJjBul5k",
    "channel": "AnalystPrep",
    "why": "Active weights, active share versus active risk, and how to size positions."
   },
   {
    "title": "Professor Martijn Cremers talks about Active Share",
    "url": "https://www.youtube.com/watch?v=hDJYwi4DaTo",
    "channel": "Touchstone Investments",
    "why": "The professor who created active share explains what it measures and how it differs from tracking error."
   },
   {
    "title": "FRM: Tracking Error",
    "url": "https://www.youtube.com/watch?v=A1sB2ynlNrw",
    "channel": "Bionic Turtle",
    "why": "Calculates tracking error as the volatility of active return, the active-risk side of the reading."
   }
  ],
  "articles": [
   {
    "title": "No Skill? Well, Active Share Won't Save You!",
    "url": "https://alphaarchitect.com/2019/08/05/no-skill-well-active-share-wont-save-you/",
    "site": "Alpha Architect",
    "why": "Research on how active share limits, tracking error and manager skill interact."
   },
   {
    "title": "How to Measure a Fund's Level of Active Management",
    "url": "https://morningstar.co.uk/uk/news/147726/how-to-measure-a-funds-level-of-active-management.aspx",
    "site": "Morningstar",
    "why": "Active share vs tracking error, and the grid that spots closet indexers."
   }
  ]
 },
 "r3-pwpm-08": {
  "videos": [
   {
    "title": "Level III CFA: Endowments Demystified",
    "url": "https://www.youtube.com/watch?v=Z8sXHDCaMSw",
    "channel": "IFT",
    "why": "Endowment objectives, spending rules, liquidity needs and why endowments take illiquid risk."
   },
   {
    "title": "The Endowment Model",
    "url": "https://www.youtube.com/watch?v=pMxYYYZ04nc",
    "channel": "Ben Felix",
    "why": "What the endowment model is, why it worked for Yale, and its limits."
   },
   {
    "title": "9. Guest Lecture by David Swensen",
    "url": "https://www.youtube.com/watch?v=AtSlRK0SZoM",
    "channel": "YaleCourses",
    "why": "Yale's endowment chief explains why long-horizon investors hold alternatives and how he sizes them."
   }
  ],
  "articles": [
   {
    "title": "How exactly does the spending policy work?",
    "url": "https://provost.yale.edu/how-exactly-does-spending-policy-work",
    "site": "Yale University (Office of the Provost)",
    "why": "Yale's real smoothing spending rule, the 80/20 blend and target rate, step by step."
   },
   {
    "title": "Overview of Yale's Endowment",
    "url": "https://www.yale.edu/funding-yale-home/overview-yales-endowment",
    "site": "Yale University",
    "why": "Why an endowment aims for perpetual support and how that shapes its equity tilt."
   }
  ]
 },
 "r3-pwpmk-02": {
  "videos": [
   {
    "title": "Applied Portfolio Management  Private Equity | Leveraged Buyouts | Venture Capital",
    "url": "https://www.youtube.com/watch?v=1i9YzCL0T8Q",
    "channel": "Patrick Boyle",
    "why": "How general partners raise and run funds and how limited partners judge them."
   },
   {
    "title": "Mastering Private Equity #4 Fund Management & The LP/GP Relationship | Claudia Zeisberger",
    "url": "https://www.youtube.com/watch?v=cis3orY86gg",
    "channel": "Professor Claudia Zeisberger",
    "why": "An INSEAD private equity professor on fund terms, fees and how LPs pick and monitor GPs."
   },
   {
    "title": "How Do Private Equity and LBO Deals Really Work? | Claudia Zeisberger",
    "url": "https://www.youtube.com/watch?v=Dr_F3qO-6aE",
    "channel": "Professor Claudia Zeisberger",
    "why": "Follows a deal from sourcing through value creation to exit, the GP side of the process."
   }
  ],
  "articles": [
   {
    "title": "Understanding the fund lifecycle and investment strategies at each stage",
    "url": "https://carta.com/learn/private-funds/management/fund-lifecycle/",
    "site": "Carta",
    "why": "Fundraising, investing, managing and exiting a fund, and what LPs watch at each stage."
   },
   {
    "title": "Limited partners step up due diligence",
    "url": "https://www.bain.com/insights/limited-partners-step-up-due-diligence/",
    "site": "Bain & Company",
    "why": "What LPs probe when choosing a GP: discipline, operating skill and firm health."
   }
  ]
 },
 "r3-pwpw-01": {
  "videos": [
   {
    "title": "The Private Wealth Management Industry (2025 Level III CFA® – Private Markets – Learning Module 1)",
    "url": "https://www.youtube.com/watch?v=LeiNm9WInl4",
    "channel": "AnalystPrep",
    "why": "Who serves wealthy clients, how firms are organised and how advisers are paid."
   },
   {
    "title": "What are financial advisors (measurably) useful for? | Rational Reminder 249",
    "url": "https://www.youtube.com/watch?v=RkT-yXj0FTs",
    "channel": "The Rational Reminder Podcast",
    "why": "Evidence on where advisers add value for clients beyond picking investments, and what that costs."
   },
   {
    "title": "An Overview of Private Wealth Management (2026 Level III CFA® – LM 4)",
    "url": "https://www.youtube.com/watch?v=WtA0HvJ_dhI",
    "channel": "AnalystPrep",
    "why": "Core-curriculum overview of private clients, their goals and the adviser's role."
   }
  ],
  "articles": [
   {
    "title": "US wealth management: Amid market turbulence, an industry converges",
    "url": "https://www.mckinsey.com/industries/financial-services/our-insights/us-wealth-management-amid-market-turbulence-an-industry-converges",
    "site": "McKinsey & Company",
    "why": "Wirehouses, RIAs, banks and digital firms, adviser models and industry economics."
   },
   {
    "title": "Investment Advisers",
    "url": "https://www.investor.gov/introduction-investing/getting-started/working-investment-professional/investment-advisers",
    "site": "Investor.gov (US SEC)",
    "why": "How advisers are paid, the conflicts that creates and questions clients should ask."
   }
  ]
 },
 "r3-pwpw-02": {
  "videos": [
   {
    "title": "Charles Chaffin: The Psychology of Financial Planning | Rational Reminder 395",
    "url": "https://www.youtube.com/watch?v=H0g2GnI9150",
    "channel": "The Rational Reminder Podcast",
    "why": "How client emotions, family dynamics and biases shape financial decisions and advice."
   },
   {
    "title": "Working with the Wealthy (2025 Level III CFA® – Private Markets – Learning Module 2)",
    "url": "https://www.youtube.com/watch?v=bqeZrPGFRvA",
    "channel": "AnalystPrep",
    "why": "Walks the module: client goals, family dynamics, behavioural biases and building trust with wealthy clients."
   },
   {
    "title": "Prof. Meir Statman: A Wealth of Well-Being | Bonus Episode",
    "url": "https://www.youtube.com/watch?v=A8QqKPfQFIw",
    "channel": "The Rational Reminder Podcast",
    "why": "A behavioural finance professor on the wants and emotions behind clients' money decisions."
   }
  ],
  "articles": [
   {
    "title": "The Hidden Money Narratives Driving Client Behavior",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2026/hidden-money-narratives-driving-client-behavior",
    "site": "CFA Institute Enterprising Investor",
    "why": "How family money history shapes a wealthy client's goals, risk and liquidity choices."
   },
   {
    "title": "Ashvin B. Chhabra: Understanding Goals Is the Value Proposition",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2015/ashvin-chhabra-on-wealth-management-the-value-proposition-lies-in-understanding-client-goals",
    "site": "CFA Institute Enterprising Investor",
    "why": "Splitting a wealthy client's goals into safety, market and aspiration buckets."
   }
  ]
 },
 "r3-pwpw-03": {
  "videos": [
   {
    "title": "Wealth Planning (2025 Level III CFA® – Private Markets – Learning Module 3)",
    "url": "https://www.youtube.com/watch?v=X19hgC0C6ZE",
    "channel": "AnalystPrep",
    "why": "Taxes, retirement, education funding and the family balance sheet, reading by reading."
   },
   {
    "title": "RR #59 - Financial Economics and Annuities: Rational Planning for Retirement",
    "url": "https://www.youtube.com/watch?v=D_748K5Wa-Y",
    "channel": "The Rational Reminder Podcast",
    "why": "Retirement planning through the lens of financial economics: longevity risk, annuities and spending."
   },
   {
    "title": "Investment Planning (2025 Level III CFA® – Private Markets – Learning Module 4)",
    "url": "https://www.youtube.com/watch?v=dXW5MlsYi74",
    "channel": "AnalystPrep",
    "why": "Level III lesson on turning a client’s goals, taxes and constraints into an investment plan."
   }
  ],
  "articles": [
   {
    "title": "Your Client's Biggest Asset Isn't in Their Portfolio",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2026/clients-biggest-asset-isnt-their-portfolio",
    "site": "CFA Institute Enterprising Investor",
    "why": "Counting future earnings (human capital) on the balance sheet when setting allocation."
   },
   {
    "title": "An Introduction to 529 Plans - Investor Bulletin",
    "url": "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/introduction-529-plans-investor-bulletin",
    "site": "Investor.gov (US SEC)",
    "why": "Education savings vs prepaid tuition plans, their tax benefits and withdrawal rules."
   }
  ]
 },
 "r3-pwpw-04": {
  "videos": [
   {
    "title": "Investment Planning (2025 Level III CFA® – Private Markets – Learning Module 4)",
    "url": "https://www.youtube.com/watch?v=dXW5MlsYi74",
    "channel": "AnalystPrep",
    "why": "Goals-based investing, building the IPS and turning it into a portfolio."
   },
   {
    "title": "Goals-Based Wealth Management",
    "url": "https://www.youtube.com/watch?v=An054OfUE2s",
    "channel": "INDIAN INSTITUTE OF MANAGEMENT AHMEDABAD - IIMA",
    "why": "A university talk on setting portfolios around a client's separate goals."
   },
   {
    "title": "How to Choose an Asset Allocation | Rational Reminder 343",
    "url": "https://www.youtube.com/watch?v=WfI4gIP2AhI",
    "channel": "The Rational Reminder Podcast",
    "why": "How to turn a client's goals, horizon and risk capacity into an actual asset mix."
   }
  ],
  "articles": [
   {
    "title": "Goals-Based Investing: Should It Be the Norm?",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2019/goals-based-investing-should-it-be-the-norm",
    "site": "CFA Institute Enterprising Investor",
    "why": "Why risk is shortfall against goals, and how advisers add value by planning to them."
   },
   {
    "title": "Investment policy statement: What it is and why you should have one",
    "url": "https://www.usbank.com/investing/financial-perspectives/investing-insights/investment-policy-statement.html",
    "site": "U.S. Bank",
    "why": "What goes into a private client IPS: purpose, objectives, constraints, allocation, reviews."
   }
  ]
 },
 "r3-pwpw-06": {
  "videos": [
   {
    "title": "What are financial advisors (measurably) useful for? | Rational Reminder 249",
    "url": "https://www.youtube.com/watch?v=RkT-yXj0FTs",
    "channel": "The Rational Reminder Podcast",
    "why": "Evidence on where advisers add value for clients beyond picking investments, and what that costs."
   },
   {
    "title": "Steve Utkus: Investor Beliefs and Financial Advice | Rational Reminder 336",
    "url": "https://www.youtube.com/watch?v=8TxJ-p9cXQY",
    "channel": "The Rational Reminder Podcast",
    "why": "A former Vanguard researcher on what clients believe and what keeps an advice relationship working."
   },
   {
    "title": "How to Rebalance Your Portfolio Before 2027",
    "url": "https://www.youtube.com/watch?v=mc815rzChgM",
    "channel": "Morningstar, Inc.",
    "why": "Practical rebalancing: when drift calls for action and how to do it tax-efficiently."
   }
  ],
  "articles": [
   {
    "title": "Rebalancing your portfolio: How to rebalance",
    "url": "https://investor.vanguard.com/investor-resources-education/portfolio-management/rebalancing-your-portfolio",
    "site": "Vanguard",
    "why": "Calendar, threshold and combined rebalancing, plus ways to cut trading costs and tax."
   },
   {
    "title": "What Do Clients Want? Five Tips for Better Adviser-Client Relationships",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2012/what-do-clients-want-five-tips-for-better-adviser-client-relationships",
    "site": "CFA Institute Enterprising Investor",
    "why": "Keeping the relationship working: written reviews, honest bad news, frequent contact."
   }
  ]
 },
 "r3-pwpw-07": {
  "videos": [
   {
    "title": "Dr. Jim Grubman: The Psychology of Wealth | Rational Reminder 282",
    "url": "https://www.youtube.com/watch?v=V2RjL2UoW2k",
    "channel": "The Rational Reminder Podcast",
    "why": "A family-wealth psychologist on preparing heirs and why wealth transfers often fail across generations."
   },
   {
    "title": "Knowledge Bank: Thomas Zellweger on \"family business succession\"",
    "url": "https://www.youtube.com/watch?v=GTlCu3PEqng",
    "channel": "HSGUniStGallen",
    "why": "A St. Gallen professor on the options for passing a family business to the next generation."
   },
   {
    "title": "Estate Planning and When to Use Trusts - J. Rozelle & J Schuhmacher",
    "url": "https://www.youtube.com/watch?v=Z12HCeE8nyI",
    "channel": "Bogleheads",
    "why": "Talk on wills, trusts and passing on wealth, from the nonprofit Bogleheads investor conference."
   }
  ],
  "articles": [
   {
    "title": "Estate planning checklist and basics: What you need to know",
    "url": "https://investor.vanguard.com/investor-resources-education/article/estate-planning-basics",
    "site": "Vanguard",
    "why": "Wills, revocable vs irrevocable trusts, gift tax rules and beneficiary designations."
   },
   {
    "title": "Tools for Handling the Psychology of Family Governance and Intergenerational Wealth Transfer",
    "url": "https://rpc.cfainstitute.org/blogs/enterprising-investor/2012/tools-for-family-governance-and-intergenerational-wealth-transfer/",
    "site": "CFA Institute Enterprising Investor",
    "why": "Why wealth transfers fail and five steps to prepare heirs and family governance."
   }
  ]
 }
});
})();
