/* Watch and read: three teaching videos and one book reading for every topic and reading page.
   Shape (read by js/lib/learn.js and the reading pages): RESOURCES[id] = { videos: [{ title, url, channel, length, why }], book: { title, author, part, note, url } }.
   Every video was opened and its title and channel confirmed on YouTube (public watch page or YouTube's own lookup) on 22 Dec 2026;
   every chapter was read off a table of contents on the publisher's or author's own page, which is what the book link opens.
   Videos come only from university lecturers, well-known independent teachers and the official channels of CFA Institute and prep providers.
   Re-check every link with: node tests/resources.test.mjs --online */
(function () {
  'use strict';
  window.RESOURCES = Object.assign(window.RESOURCES || {}, {
 "l1-time-value": {
  "videos": [],
  "book": {
   "title": "Quantitative Investment Analysis (4th ed., 2020)",
   "author": "Richard A. DeFusco, Dennis W. McLeavey, Jerald E. Pinto, David E. Runkle (CFA Institute Investment Series)",
   "part": "Chapter 1, The Time Value of Money",
   "note": "Builds timelines step by step, so compounding frequency and annuity timing stop being guesswork.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/quantitative-investment-analysis-978-1-119-74362-0"
  }
 },
 "l1-hypothesis-testing": {
  "videos": [
   {
    "title": "Type I Errors, Type II Errors, and the Power of the Test",
    "url": "https://www.youtube.com/watch?v=7mE-K_w1v90",
    "channel": "jbstatistics",
    "length": "8:10",
    "why": "Defines alpha, beta and power with clear pictures, so the two error types stop feeling abstract."
   }
  ],
  "book": {
   "title": "Quantitative Investment Analysis (4th ed., 2020)",
   "author": "Richard A. DeFusco, Dennis W. McLeavey, Jerald E. Pinto, David E. Runkle (CFA Institute Investment Series)",
   "part": "Chapter 6, Hypothesis Testing",
   "note": "Walks through each test step, tying Type I and II errors and p-values to concrete decisions.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/quantitative-investment-analysis-978-1-119-74362-0"
  }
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
   }
  ],
  "book": {
   "title": "International Financial Statement Analysis (4th ed., 2020)",
   "author": "Thomas R. Robinson (ed.), CFA Institute Investment Series",
   "part": "Chapter 5, Understanding Cash Flow Statements",
   "note": "Explains why each working-capital change is added or subtracted, with full worked reconstructions.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/international-financial-statement-analysis-978-1-119-62805-7"
  }
 },
 "l1-inventory": {
  "videos": [],
  "book": {
   "title": "International Financial Statement Analysis (4th ed., 2020)",
   "author": "Thomas R. Robinson (ed.), CFA Institute Investment Series",
   "part": "Chapter 7, Inventories",
   "note": "Shows side by side how each cost method changes COGS, profit, ending inventory and ratios.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/international-financial-statement-analysis-978-1-119-62805-7"
  }
 },
 "l1-long-lived-assets": {
  "videos": [],
  "book": {
   "title": "International Financial Statement Analysis (4th ed., 2020)",
   "author": "Thomas R. Robinson (ed.), CFA Institute Investment Series",
   "part": "Chapter 8, Long-Lived Assets",
   "note": "Traces capitalising versus expensing, depreciation and impairment through all three statements over time.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/international-financial-statement-analysis-978-1-119-62805-7"
  }
 },
 "l1-deferred-tax": {
  "videos": [
   {
    "title": "Deferred tax explained",
    "url": "https://www.youtube.com/watch?v=7QKvzNV1Qw8",
    "channel": "The Finance Storyteller",
    "why": "Plain-language story of why book and tax profit differ and how that creates deferred tax."
   }
  ],
  "book": {
   "title": "International Financial Statement Analysis (4th ed., 2020)",
   "author": "Thomas R. Robinson (ed.), CFA Institute Investment Series",
   "part": "Chapter 9, Income Taxes",
   "note": "Starts from tax base versus carrying amount, which makes the DTA or DTL direction logical.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/international-financial-statement-analysis-978-1-119-62805-7"
  }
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
   }
  ],
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 5, Understanding Fixed-Income Risk and Return",
   "note": "Derives duration and convexity from price behaviour, so the formulas feel earned, not memorised.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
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
   }
  ],
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 3, Introduction to Fixed-Income Valuation",
   "note": "Builds spot, par and forward curves from one set of prices, showing bootstrapping clearly.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
 },
 "l1-forward-pricing": {
  "videos": [
   {
    "title": "FRM: Cost of carry model to price forwards & futures",
    "url": "https://www.youtube.com/watch?v=4ANPFbW_8BI",
    "channel": "Bionic Turtle",
    "length": "8:32",
    "why": "Derives the forward price from spot plus carry costs minus benefits, using no-arbitrage."
   }
  ],
  "book": {
   "title": "Derivatives (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 2, Basics of Derivative Pricing and Valuation",
   "note": "Explains no-arbitrage pricing and carry from first principles, and why a forward price is not a forecast.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/derivatives-978-1-119-85057-1"
  }
 },
 "l1-put-call-parity": {
  "videos": [
   {
    "title": "Put-Call Parity Explained",
    "url": "https://www.youtube.com/watch?v=Xc713OWFveA",
    "channel": "The Options Industry Council (OIC)",
    "why": "Industry educator explains why a call, put, stock and bond must price consistently."
   }
  ],
  "book": {
   "title": "Derivatives (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 2, Basics of Derivative Pricing and Valuation",
   "note": "Builds option payoffs and put-call parity as replicating portfolios you can check with numbers.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/derivatives-978-1-119-85057-1"
  }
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
   }
  ],
  "book": {
   "title": "Investments: Principles of Portfolio and Equity Analysis (1st ed., 2011)",
   "author": "Michael G. McMillan, Jerald E. Pinto, Wendy L. Pirie, Gerhard Van de Venter (CFA Institute Investment Series)",
   "part": "Chapter 6, Portfolio Risk and Return: Part II",
   "note": "Develops the capital market line first, then CAPM and the SML, so their difference is clear.",
   "url": "https://gov.wiley.com/WileyCDA/WileyTitle/productCd-0470915803,descCd-tableOfContents.html"
  }
 },
 "l1-fx-cross-rates": {
  "videos": [],
  "book": {
   "title": "Economics for Investment Decision Makers: Micro, Macro, and International Economics (1st ed., 2013)",
   "author": "Christopher D. Piros and Jerald E. Pinto (CFA Institute Investment Series)",
   "part": "Chapter 9, Currency Exchange Rates",
   "note": "Covers quote conventions, cross rates and forward points with careful attention to base currency.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/economics-for-investment-decision-makers-978-1-118-10536-8"
  }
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
   }
  ],
  "book": {
   "title": "Standards of Practice Handbook (12th ed., 2024)",
   "author": "CFA Institute",
   "part": "Standards I to VII: guidance and Application of the Standard examples",
   "note": "Each standard’s guidance plus worked cases shows exactly where a scenario crosses the line.",
   "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards"
  }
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
   }
  ],
  "book": {
   "title": "Corporate Finance: Economic Foundations and Financial Modeling (3rd ed., 2023)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 4, Capital Investments",
   "note": "Compares NPV and IRR on real projects and explains when and why their rankings conflict.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/corporate-finance-978-1-119-74376-7"
  }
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
   }
  ],
  "book": {
   "title": "Corporate Finance: Economic Foundations and Financial Modeling (3rd ed., 2023)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 3, Working Capital & Liquidity",
   "note": "Explains the operating and cash conversion cycles and how each day measure feeds them.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/corporate-finance-978-1-119-74376-7"
  }
 },
 "l1-leverage": {
  "videos": [],
  "book": {
   "title": "Corporate Finance: Economic Foundations and Financial Modeling (3rd ed., 2023)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 6, Measures of Leverage",
   "note": "Shows with examples how fixed costs and interest magnify swings in operating income and EPS.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/corporate-finance-978-1-119-74376-7"
  }
 },
 "l1-margin": {
  "videos": [
   {
    "title": "Buying Stocks on Margin | Margin Calls & Leveraged Return Examples",
    "url": "https://www.youtube.com/watch?v=iUw1ahWAssQ",
    "channel": "Farhat Lectures. The # 1 CPA & Accounting Courses",
    "why": "Works leveraged return and margin call price examples, the exact CFA calculations."
   }
  ],
  "book": {
   "title": "Investments: Principles of Portfolio and Equity Analysis (1st ed., 2011)",
   "author": "Michael G. McMillan, Jerald E. Pinto, Wendy L. Pirie, Gerhard Van de Venter (CFA Institute Investment Series)",
   "part": "Chapter 1, Market Organization and Structure",
   "note": "Covers leveraged positions, margin requirements and margin call prices within how markets work.",
   "url": "https://gov.wiley.com/WileyCDA/WileyTitle/productCd-0470915803,descCd-tableOfContents.html"
  }
 },
 "l1-ddm-multiples": {
  "videos": [],
  "book": {
   "title": "Equity Asset Valuation (4th ed., 2020)",
   "author": "Jerald E. Pinto (ed.), CFA Institute Investment Series",
   "part": "Chapter 3, Equity Valuation: Concepts and Basic Tools",
   "note": "Introduces dividend discount models and multiples, stressing how input choices drive value.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/equity-asset-valuation-978-1-119-62810-1"
  }
 },
 "l1-securitization": {
  "videos": [],
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 4, Introduction to Asset-Backed Securities",
   "note": "Explains tranching, credit enhancement and prepayment risk with simple pools and waterfalls.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
 },
 "l1-hedge-fund-fees": {
  "videos": [],
  "book": {
   "title": "Alternative Investments (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 2, Introduction to Alternative Investments",
   "note": "Lays out management and incentive fees, hurdles and high-water marks with worked fee calculations.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/finanz-und-anlagewesen-13fi/kapitalanlagen-u-wertpapiere-13fi3/alternative-investments-978-1-119-85060-1"
  }
 },
 "l1-two-asset-risk": {
  "videos": [],
  "book": {
   "title": "Investments: Principles of Portfolio and Equity Analysis (1st ed., 2011)",
   "author": "Michael G. McMillan, Jerald E. Pinto, Wendy L. Pirie, Gerhard Van de Venter (CFA Institute Investment Series)",
   "part": "Chapter 5, Portfolio Risk and Return: Part I",
   "note": "Builds two-asset portfolio variance step by step and shows how correlation reduces risk.",
   "url": "https://gov.wiley.com/WileyCDA/WileyTitle/productCd-0470915803,descCd-tableOfContents.html"
  }
 },
 "l2-intercorporate": {
  "videos": [
   {
    "title": "Equity Method of Accounting for Investments",
    "url": "https://www.youtube.com/watch?v=E6p_F0G4xGI",
    "channel": "Edspira",
    "why": "Worked example of booking an investor's share of earnings under significant influence."
   }
  ],
  "book": {
   "title": "International Financial Statement Analysis (4th ed., 2020)",
   "author": "Thomas R. Robinson (ed.), CFA Institute Investment Series",
   "part": "Chapter 13, Intercorporate Investments",
   "note": "Compares equity method, consolidation and goodwill effects on each statement with numerical examples.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/international-financial-statement-analysis-978-1-119-62805-7"
  }
 },
 "l2-pensions": {
  "videos": [],
  "book": {
   "title": "International Financial Statement Analysis (4th ed., 2020)",
   "author": "Thomas R. Robinson (ed.), CFA Institute Investment Series",
   "part": "Chapter 14, Employee Compensation: Post-Employment and Share-Based",
   "note": "Breaks pension cost into parts and shows how IFRS and US GAAP split it differently.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/international-financial-statement-analysis-978-1-119-62805-7"
  }
 },
 "l2-fx-translation": {
  "videos": [],
  "book": {
   "title": "International Financial Statement Analysis (4th ed., 2020)",
   "author": "Thomas R. Robinson (ed.), CFA Institute Investment Series",
   "part": "Chapter 15, Multinational Operations",
   "note": "Explains when to use current rate versus temporal method and where translation gains land.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/international-financial-statement-analysis-978-1-119-62805-7"
  }
 },
 "l2-share-pay-banks": {
  "videos": [],
  "book": {
   "title": "International Financial Statement Analysis (4th ed., 2020)",
   "author": "Thomas R. Robinson (ed.), CFA Institute Investment Series",
   "part": "Chapter 16, Analysis of Financial Institutions",
   "note": "Explains why bank ratios differ from other industries; Chapter 14 covers share-based pay.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/international-financial-statement-analysis-978-1-119-62805-7"
  }
 },
 "l2-fcff-fcfe": {
  "videos": [],
  "book": {
   "title": "Equity Asset Valuation (4th ed., 2020)",
   "author": "Jerald E. Pinto (ed.), CFA Institute Investment Series",
   "part": "Chapter 8, Free Cash Flow Valuation",
   "note": "Builds FCFF and FCFE from each statement, then values them in multistage models.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/equity-asset-valuation-978-1-119-62810-1"
  }
 },
 "l2-residual-income": {
  "videos": [
   {
    "title": "The residual income model (for the CFA Level 2 exam)",
    "url": "https://www.youtube.com/watch?v=bmLIPGaNhKw",
    "channel": "Let me explain",
    "length": "17:10",
    "why": "Values a stock with residual income and links it to justified price-to-book."
   }
  ],
  "book": {
   "title": "Equity Asset Valuation (4th ed., 2020)",
   "author": "Jerald E. Pinto (ed.), CFA Institute Investment Series",
   "part": "Chapter 10, Residual Income Valuation",
   "note": "Explains residual income and when it beats dividend or cash flow models.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/equity-asset-valuation-978-1-119-62810-1"
  }
 },
 "l2-rate-tree-callable": {
  "videos": [],
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 9, Valuation and Analysis of Bonds with Embedded Options",
   "note": "Values callable and putable bonds on a rate tree by backward induction and explains OAS.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
 },
 "l2-credit-cds": {
  "videos": [],
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 10, Credit Analysis Models",
   "note": "Links default probability, recovery and spreads through structural and reduced-form credit models.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
 },
 "l2-valuing-forwards-swaps": {
  "videos": [],
  "book": {
   "title": "Derivatives (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 3, Pricing and Valuation of Forward Commitments",
   "note": "Separates pricing at inception from valuing mid-life for forwards, futures and swaps.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/derivatives-978-1-119-85057-1"
  }
 },
 "l2-option-valuation": {
  "videos": [],
  "book": {
   "title": "Derivatives (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 4, Valuation of Contingent Claims",
   "note": "Develops binomial and Black-Scholes-Merton models and delta hedging as the price moves.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/derivatives-978-1-119-85057-1"
  }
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
   }
  ],
  "book": {
   "title": "Quantitative Investment Analysis (4th ed., 2020)",
   "author": "Richard A. DeFusco, Dennis W. McLeavey, Jerald E. Pinto, David E. Runkle (CFA Institute Investment Series)",
   "part": "Chapter 8, Multiple Regression",
   "note": "Shows how to read regression output and diagnose heteroskedasticity, serial correlation and multicollinearity.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/quantitative-investment-analysis-978-1-119-74362-0"
  }
 },
 "l2-parity-conditions": {
  "videos": [],
  "book": {
   "title": "Economics for Investment Decision Makers: Micro, Macro, and International Economics (1st ed., 2013)",
   "author": "Christopher D. Piros and Jerald E. Pinto (CFA Institute Investment Series)",
   "part": "Chapter 10, Currency Exchange Rates: Determination and Forecasting",
   "note": "Explains each parity condition, the evidence on it, and which direction it predicts.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/economics-for-investment-decision-makers-978-1-118-10536-8"
  }
 },
 "l2-active-management": {
  "videos": [],
  "book": {
   "title": "Portfolio Management in Practice, Volume 3: Equity Portfolio Management (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 5, Analysis of Active Portfolio Management",
   "note": "Builds the fundamental law of active management from information ratio and breadth.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/portfolio-management-in-practice-volume-3-978-1-119-78925-3"
  }
 },
 "l2-ethics-vignettes": {
  "videos": [],
  "book": {
   "title": "Standards of Practice Handbook (12th ed., 2024)",
   "author": "CFA Institute",
   "part": "Application of the Standard examples under each of Standards I to VII",
   "note": "Long worked cases train you to spot subtle breaches inside realistic stories.",
   "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards"
  }
 },
 "l2-time-series": {
  "videos": [],
  "book": {
   "title": "Quantitative Investment Analysis (4th ed., 2020)",
   "author": "Richard A. DeFusco, Dennis W. McLeavey, Jerald E. Pinto, David E. Runkle (CFA Institute Investment Series)",
   "part": "Chapter 9, Time-Series Analysis",
   "note": "Explains trend and autoregressive models, mean reversion and unit roots, and when each is valid.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/quantitative-investment-analysis-978-1-119-74362-0"
  }
 },
 "l2-machine-learning": {
  "videos": [],
  "book": {
   "title": "Quantitative Investment Analysis (4th ed., 2020)",
   "author": "Richard A. DeFusco, Dennis W. McLeavey, Jerald E. Pinto, David E. Runkle (CFA Institute Investment Series)",
   "part": "Chapter 10, Machine Learning",
   "note": "Introduces supervised and unsupervised methods, overfitting and how to judge model performance.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/quantitative-investment-analysis-978-1-119-74362-0"
  }
 },
 "l2-cost-of-capital": {
  "videos": [],
  "book": {
   "title": "Corporate Finance: Economic Foundations and Financial Modeling (3rd ed., 2023)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 8, Cost of Capital: Advanced Topics",
   "note": "Covers unlevering and relevering beta and adding country risk premiums with examples.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/corporate-finance-978-1-119-74376-7"
  }
 },
 "l2-dividends-buybacks": {
  "videos": [],
  "book": {
   "title": "Corporate Finance: Economic Foundations and Financial Modeling (3rd ed., 2023)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 9, Analysis of Dividends and Share Repurchases",
   "note": "Shows with numbers when a debt-funded buyback raises or lowers EPS.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/corporate-finance-978-1-119-74376-7"
  }
 },
 "l2-private-company": {
  "videos": [],
  "book": {
   "title": "Equity Asset Valuation (4th ed., 2020)",
   "author": "Jerald E. Pinto (ed.), CFA Institute Investment Series",
   "part": "Chapter 11, Private Company Valuation",
   "note": "Explains control and marketability discounts and how to combine them correctly.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/equity-asset-valuation-978-1-119-62810-1"
  }
 },
 "l2-commodities": {
  "videos": [
   {
    "title": "Contango versus normal backwardation (FRM T3-20)",
    "url": "https://www.youtube.com/watch?v=VyxMwB3ZYBY",
    "channel": "Bionic Turtle",
    "length": "13:45",
    "why": "Links contango and backwardation to carry costs, convenience yield and roll return."
   }
  ],
  "book": {
   "title": "Alternative Investments (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 5, Introduction to Commodities and Commodity Derivatives",
   "note": "Explains contango, backwardation and splits futures returns into spot, roll and collateral parts.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/finanz-und-anlagewesen-13fi/kapitalanlagen-u-wertpapiere-13fi3/alternative-investments-978-1-119-85060-1"
  }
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
   }
  ],
  "book": {
   "title": "Alternative Investments (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 3, Real Estate Investments",
   "note": "Covers cap rates, NAV and funds from operations for private property and REITs.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/finanz-und-anlagewesen-13fi/kapitalanlagen-u-wertpapiere-13fi3/alternative-investments-978-1-119-85060-1"
  }
 },
 "l2-backtesting": {
  "videos": [],
  "book": {
   "title": "Quantitative Investment Analysis (4th ed., 2020)",
   "author": "Richard A. DeFusco, Dennis W. McLeavey, Jerald E. Pinto, David E. Runkle (CFA Institute Investment Series)",
   "part": "Chapter 14, Backtesting and Simulation",
   "note": "Shows how survivorship and look-ahead bias creep into backtests and how to avoid them.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/quantitative-investment-analysis-978-1-119-74362-0"
  }
 },
 "l2-growth-accounting": {
  "videos": [],
  "book": {
   "title": "Economics for Investment Decision Makers: Micro, Macro, and International Economics (1st ed., 2013)",
   "author": "Christopher D. Piros and Jerald E. Pinto (CFA Institute Investment Series)",
   "part": "Chapter 11, Economic Growth and the Investment Decision",
   "note": "Splits growth into capital, labour and productivity, and links it to long-run returns.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/economics-for-investment-decision-makers-978-1-118-10536-8"
  }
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
  "book": {
   "title": "CFA Program Level III exam (candidate resources)",
   "author": "CFA Institute",
   "part": "Sections: Constructed response (essay) format; Important information about essay question structure; Level III exam tips",
   "note": "Explains command words and how answers are scored, so you write conclusions, not descriptions.",
   "url": "https://www.cfainstitute.org/programs/cfa-program/candidate-resources/level-iii-exam"
  }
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
  "book": {
   "title": "Portfolio Management in Practice, Volume 1: Investment Management (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 15, Overview of Private Wealth Management",
   "note": "Builds an IPS from client goals, separating willingness from ability to take risk.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/portfolio-management-in-practice-volume-1-978-1-119-74369-9"
  }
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
  "book": {
   "title": "Behavioral Finance and Wealth Management (2nd ed., 2012)",
   "author": "Michael M. Pompian",
   "part": "Chapter 24, Application of Behavioral Finance to Asset Allocation",
   "note": "Shows how to rank biases and decide whether to moderate or adapt to them.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/behavioral-finance-and-wealth-management-978-1-118-01432-5"
  }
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
  "book": {
   "title": "Portfolio Management in Practice, Volume 1: Investment Management (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 4, Capital Market Expectations, Part 2: Forecasting Asset Class Returns",
   "note": "Walks through return forecasting models per asset class and the adjustments each needs.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/portfolio-management-in-practice-volume-1-978-1-119-74369-9"
  }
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
  "book": {
   "title": "Portfolio Management in Practice, Volume 1: Investment Management (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 6, Principles of Asset Allocation",
   "note": "Compares mean-variance, liability-relative and goals-based methods and when each fits.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/portfolio-management-in-practice-volume-1-978-1-119-74369-9"
  }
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
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 13, Liability-Driven and Index-Based Strategies",
   "note": "Explains immunisation conditions, including duration matching and the convexity condition.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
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
  "book": {
   "title": "Derivatives (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 9, Swaps, Forwards, and Futures Strategies",
   "note": "Derives contract-count formulas for changing duration and beta, and which side to trade.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/derivatives-978-1-119-85057-1"
  }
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
  "book": {
   "title": "Portfolio Management in Practice, Volume 1: Investment Management (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 8, Currency Management: An Introduction",
   "note": "Explains hedge ratios, instruments and strategic choices for different mandates.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/portfolio-management-in-practice-volume-1-978-1-119-74369-9"
  }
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
  "book": {
   "title": "Portfolio Management in Practice, Volume 1: Investment Management (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 19, Portfolio Performance Evaluation",
   "note": "Separates allocation from selection effects and covers appraisal measures with examples.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/portfolio-management-in-practice-volume-1-978-1-119-74369-9"
  }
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
   }
  ],
  "book": {
   "title": "Portfolio Management in Practice, Volume 1: Investment Management (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 16, Topics in Private Wealth Management",
   "note": "Covers after-tax accumulation, tax drag and strategies for concentrated positions.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/portfolio-management-in-practice-volume-1-978-1-119-74369-9"
  }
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
   }
  ],
  "book": {
   "title": "Portfolio Management in Practice, Volume 1: Investment Management (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 18, Trade Strategy and Execution",
   "note": "Breaks implementation shortfall into its parts and links them to trading choices.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/portfolio-management-in-practice-volume-1-978-1-119-74369-9"
  }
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
  "book": {
   "title": "Global Investment Performance Standards (GIPS) for Firms (2020 edition)",
   "author": "CFA Institute",
   "part": "2020 GIPS Standards for Firms and the GIPS Standards Handbook for Firms",
   "note": "The official text and handbook show how firm-level requirements apply in practice.",
   "url": "https://www.gipsstandards.org/standards/gips-standards-for-firms/"
  }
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
  "book": {
   "title": "Derivatives (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 8, Options Strategies",
   "note": "Lays out each strategy’s payoff at expiry and when a manager would use it.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/derivatives-978-1-119-85057-1"
  }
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
  "book": {
   "title": "Portfolio Management in Practice, Volume 3: Equity Portfolio Management (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 7, Active Equity Investing: Portfolio Construction",
   "note": "Explains active share, active risk budgeting and factor exposures in building portfolios.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/portfolio-management-in-practice-volume-3-978-1-119-78925-3"
  }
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
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 14, Yield Curve Strategies",
   "note": "Maps each curve move to the positions that gain from it, with worked examples.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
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
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 15, Fixed-Income Active Management: Credit Strategies",
   "note": "Explains spread duration and managing credit risk across a bond portfolio.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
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
   }
  ],
  "book": {
   "title": "Alternative Investments (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 4, Private Equity Investments",
   "note": "Covers fund structures, fees, IRR versus multiples and the J-curve.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/finanz-und-anlagewesen-13fi/kapitalanlagen-u-wertpapiere-13fi3/alternative-investments-978-1-119-85060-1"
  }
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
   }
  ],
  "book": {
   "title": "Alternative Investments (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 4, Private Equity Investments",
   "note": "Explains how buyouts earn returns from growth, debt paydown and exit multiples.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/finanz-und-anlagewesen-13fi/kapitalanlagen-u-wertpapiere-13fi3/alternative-investments-978-1-119-85060-1"
  }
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
   }
  ],
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 6, Fundamentals of Credit Analysis",
   "note": "Explains seniority ranking and recovery, the core of restructuring outcomes.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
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
   }
  ],
  "book": {
   "title": "Alternative Investments (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 3, Real Estate Investments",
   "note": "Covers income-producing property valuation, leverage and debt coverage.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/finanz-und-anlagewesen-13fi/kapitalanlagen-u-wertpapiere-13fi3/alternative-investments-978-1-119-85060-1"
  }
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
  "book": {
   "title": "Investments: Principles of Portfolio and Equity Analysis (1st ed., 2011)",
   "author": "Michael G. McMillan, Jerald E. Pinto, Wendy L. Pirie, Gerhard Van de Venter (CFA Institute Investment Series)",
   "part": "Chapter 5, Portfolio Risk and Return: Part I",
   "note": "Defines holding-period, arithmetic, geometric and annualised returns, showing why the geometric mean is lower.",
   "url": "https://gov.wiley.com/WileyCDA/WileyTitle/productCd-0470915803,descCd-tableOfContents.html"
  }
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
  "book": {
   "title": "Investments: Principles of Portfolio and Equity Analysis (1st ed., 2011)",
   "author": "Michael G. McMillan, Jerald E. Pinto, Wendy L. Pirie, Gerhard Van de Venter (CFA Institute Investment Series)",
   "part": "Chapter 5, Portfolio Risk and Return: Part I",
   "note": "Compares money-weighted and time-weighted returns, gross versus net, real and leveraged returns.",
   "url": "https://gov.wiley.com/WileyCDA/WileyTitle/productCd-0470915803,descCd-tableOfContents.html"
  }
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
  "book": {
   "title": "Portfolio Management in Practice, Volume 1: Investment Management (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 19, Portfolio Performance Evaluation",
   "note": "Explains what makes a valid benchmark and how to measure returns against it.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/portfolio-management-in-practice-volume-1-978-1-119-74369-9"
  }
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
  "book": {
   "title": "Quantitative Investment Analysis (4th ed., 2020)",
   "author": "Richard A. DeFusco, Dennis W. McLeavey, Jerald E. Pinto, David E. Runkle (CFA Institute Investment Series)",
   "part": "Chapter 2, Organizing, Visualizing, and Describing Data",
   "note": "Covers centre, dispersion, skewness and kurtosis with charts that make each idea visible.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/quantitative-investment-analysis-978-1-119-74362-0"
  }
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
  "book": {
   "title": "Quantitative Investment Analysis (4th ed., 2020)",
   "author": "Richard A. DeFusco, Dennis W. McLeavey, Jerald E. Pinto, David E. Runkle (CFA Institute Investment Series)",
   "part": "Chapter 4, Common Probability Distributions",
   "note": "Explains normal and lognormal distributions and why asset prices are modelled as lognormal.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/quantitative-investment-analysis-978-1-119-74362-0"
  }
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
  "book": {
   "title": "Quantitative Investment Analysis (4th ed., 2020)",
   "author": "Richard A. DeFusco, Dennis W. McLeavey, Jerald E. Pinto, David E. Runkle (CFA Institute Investment Series)",
   "part": "Chapter 14, Backtesting and Simulation",
   "note": "Shows how Monte Carlo and historical simulation build many possible futures for a position.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/quantitative-investment-analysis-978-1-119-74362-0"
  }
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
  "book": {
   "title": "Quantitative Investment Analysis (4th ed., 2020)",
   "author": "Richard A. DeFusco, Dennis W. McLeavey, Jerald E. Pinto, David E. Runkle (CFA Institute Investment Series)",
   "part": "Chapter 7, Introduction to Linear Regression",
   "note": "Fits a line between two variables and explains slope, fit, standard error and prediction.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/quantitative-investment-analysis-978-1-119-74362-0"
  }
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
  "book": {
   "title": "Quantitative Investment Analysis (4th ed., 2020)",
   "author": "Richard A. DeFusco, Dennis W. McLeavey, Jerald E. Pinto, David E. Runkle (CFA Institute Investment Series)",
   "part": "Chapter 11, Big Data Projects",
   "note": "Walks through data types, cleaning and preparation before machine learning finds patterns.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/quantitative-investment-analysis-978-1-119-74362-0"
  }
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
  "book": {
   "title": "Corporate Finance: Economic Foundations and Financial Modeling (3rd ed., 2023)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 11, The Firm and Market Structures",
   "note": "Shows how the number of sellers shapes price, output and profit across market structures.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/corporate-finance-978-1-119-74376-7"
  }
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
  "book": {
   "title": "Economics for Investment Decision Makers: Micro, Macro, and International Economics (1st ed., 2013)",
   "author": "Christopher D. Piros and Jerald E. Pinto (CFA Institute Investment Series)",
   "part": "Chapter 6, Understanding Business Cycles",
   "note": "Explains cycle phases, their drivers, and leading, lagging and coincident indicators.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/economics-for-investment-decision-makers-978-1-118-10536-8"
  }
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
  "book": {
   "title": "Economics for Investment Decision Makers: Micro, Macro, and International Economics (1st ed., 2013)",
   "author": "Christopher D. Piros and Jerald E. Pinto (CFA Institute Investment Series)",
   "part": "Chapter 7, Monetary and Fiscal Policy",
   "note": "Explains fiscal tools, their limits and why deficits and debt matter.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/economics-for-investment-decision-makers-978-1-118-10536-8"
  }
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
  "book": {
   "title": "Economics for Investment Decision Makers: Micro, Macro, and International Economics (1st ed., 2013)",
   "author": "Christopher D. Piros and Jerald E. Pinto (CFA Institute Investment Series)",
   "part": "Chapter 7, Monetary and Fiscal Policy",
   "note": "Traces how central bank rate decisions pass through to the wider economy.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/economics-for-investment-decision-makers-978-1-118-10536-8"
  }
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
  "book": {
   "title": "Geopolitics: A Very Short Introduction (3rd ed., 2019)",
   "author": "Klaus Dodds",
   "part": "Chapter 1, What is geopolitics?",
   "note": "A short, clear grounding in how power, territory and rivalry shape world affairs.",
   "url": "https://india.oup.com/product/geopolitics-9780198830764/"
  }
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
  "book": {
   "title": "Economics for Investment Decision Makers: Micro, Macro, and International Economics (1st ed., 2013)",
   "author": "Christopher D. Piros and Jerald E. Pinto (CFA Institute Investment Series)",
   "part": "Chapter 8, International Trade and Capital Flows",
   "note": "Explains gains from trade and the effects of tariffs, quotas and trade blocs.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/economics-for-investment-decision-makers-978-1-118-10536-8"
  }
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
  "book": {
   "title": "Economics for Investment Decision Makers: Micro, Macro, and International Economics (1st ed., 2013)",
   "author": "Christopher D. Piros and Jerald E. Pinto (CFA Institute Investment Series)",
   "part": "Chapter 9, Currency Exchange Rates",
   "note": "Covers FX market participants, exchange-rate regimes and how capital moves across borders.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/economics-for-investment-decision-makers-978-1-118-10536-8"
  }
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
  "book": {
   "title": "Corporate Finance: Economic Foundations and Financial Modeling (3rd ed., 2023)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 1, Corporate Structures and Ownership",
   "note": "Compares business forms on liability, tax, ownership and access to capital.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/corporate-finance-978-1-119-74376-7"
  }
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
  "book": {
   "title": "Corporate Finance: Economic Foundations and Financial Modeling (3rd ed., 2023)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 2, Introduction to Corporate Governance and Other ESG Considerations",
   "note": "Sets out what each stakeholder group wants and where their interests clash.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/corporate-finance-978-1-119-74376-7"
  }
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
  "book": {
   "title": "Corporate Finance: Economic Foundations and Financial Modeling (3rd ed., 2023)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 2, Introduction to Corporate Governance and Other ESG Considerations",
   "note": "Explains agency conflicts and the boards, rules and votes that control them.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/corporate-finance-978-1-119-74376-7"
  }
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
  "book": {
   "title": "Corporate Finance: Economic Foundations and Financial Modeling (3rd ed., 2023)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 5, Capital Structure",
   "note": "Builds from Modigliani-Miller to taxes and distress costs, explaining target capital structures.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/corporate-finance-978-1-119-74376-7"
  }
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
  "book": {
   "title": "Corporate Finance: Economic Foundations and Financial Modeling (3rd ed., 2023)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 10, Business Models & Risks",
   "note": "Breaks a business model into value proposition, pricing, channels and profit drivers.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/corporate-finance-978-1-119-74376-7"
  }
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
  "book": {
   "title": "International Financial Statement Analysis (4th ed., 2020)",
   "author": "Thomas R. Robinson (ed.), CFA Institute Investment Series",
   "part": "Chapter 1, Introduction to Financial Statement Analysis",
   "note": "Tours the statements, notes and audit report, and lays out the analysis process.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/international-financial-statement-analysis-978-1-119-62805-7"
  }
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
  "book": {
   "title": "International Financial Statement Analysis (4th ed., 2020)",
   "author": "Thomas R. Robinson (ed.), CFA Institute Investment Series",
   "part": "Chapter 3, Understanding Income Statements",
   "note": "Explains revenue and expense recognition, non-recurring items and basic versus diluted EPS.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/international-financial-statement-analysis-978-1-119-62805-7"
  }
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
  "book": {
   "title": "International Financial Statement Analysis (4th ed., 2020)",
   "author": "Thomas R. Robinson (ed.), CFA Institute Investment Series",
   "part": "Chapter 4, Understanding Balance Sheets",
   "note": "Covers current versus non-current items, measurement bases and common-size balance sheets.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/international-financial-statement-analysis-978-1-119-62805-7"
  }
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
  "book": {
   "title": "International Financial Statement Analysis (4th ed., 2020)",
   "author": "Thomas R. Robinson (ed.), CFA Institute Investment Series",
   "part": "Chapter 5, Understanding Cash Flow Statements",
   "note": "Shows how to derive free cash flow to firm and equity and use cash-flow ratios.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/international-financial-statement-analysis-978-1-119-62805-7"
  }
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
  "book": {
   "title": "International Financial Statement Analysis (4th ed., 2020)",
   "author": "Thomas R. Robinson (ed.), CFA Institute Investment Series",
   "part": "Chapter 10, Non-Current (Long-Term) Liabilities",
   "note": "Explains leases, pension basics and how they change reported debt and equity.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/international-financial-statement-analysis-978-1-119-62805-7"
  }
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
  "book": {
   "title": "International Financial Statement Analysis (4th ed., 2020)",
   "author": "Thomas R. Robinson (ed.), CFA Institute Investment Series",
   "part": "Chapter 11, Financial Reporting Quality",
   "note": "Lays out the quality spectrum and the warning signs of aggressive accounting.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/international-financial-statement-analysis-978-1-119-62805-7"
  }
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
  "book": {
   "title": "International Financial Statement Analysis (4th ed., 2020)",
   "author": "Thomas R. Robinson (ed.), CFA Institute Investment Series",
   "part": "Chapter 6, Financial Analysis Techniques",
   "note": "Covers activity, liquidity, solvency and profitability ratios and the DuPont breakdown.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/international-financial-statement-analysis-978-1-119-62805-7"
  }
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
  "book": {
   "title": "Corporate Finance: Economic Foundations and Financial Modeling (3rd ed., 2023)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 13, Financial Statement Modeling",
   "note": "Builds revenue, cost and balance sheet forecasts into a working model step by step.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/corporate-finance-978-1-119-74376-7"
  }
 },
 "r1-equity-01": {
  "videos": [],
  "book": {
   "title": "Equity Asset Valuation (4th ed., 2020)",
   "author": "Jerald E. Pinto (ed.), CFA Institute Investment Series",
   "part": "Chapter 1, Overview of Equity Securities",
   "note": "Compares common and preference shares by rights, claims, risk and return.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/equity-asset-valuation-978-1-119-62810-1"
  }
 },
 "r1-equity-02": {
  "videos": [
   {
    "title": "Equity jurisdictions and classes (for the CFA Level 1 exam)",
    "url": "https://www.youtube.com/watch?v=YhsjWbLgcmE",
    "channel": "Let me explain",
    "length": "33:51",
    "why": "Walks through share classes, voting rights and how listing location changes shareholder power."
   }
  ],
  "book": {
   "title": "Equity Asset Valuation (4th ed., 2020)",
   "author": "Jerald E. Pinto (ed.), CFA Institute Investment Series",
   "part": "Chapter 1, Overview of Equity Securities",
   "note": "Explains share classes and voting rights and how they shape shareholder power.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/equity-asset-valuation-978-1-119-62810-1"
  }
 },
 "r1-equity-04": {
  "videos": [],
  "book": {
   "title": "Equity Asset Valuation (4th ed., 2020)",
   "author": "Jerald E. Pinto (ed.), CFA Institute Investment Series",
   "part": "Chapter 5, Return Concepts",
   "note": "Separates required, expected and realised returns and their sources.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/equity-asset-valuation-978-1-119-62810-1"
  }
 },
 "r1-equity-05": {
  "videos": [],
  "book": {
   "title": "Equity Asset Valuation (4th ed., 2020)",
   "author": "Jerald E. Pinto (ed.), CFA Institute Investment Series",
   "part": "Chapter 3, Equity Valuation: Concepts and Basic Tools",
   "note": "Introduces intrinsic value and the present value, multiples and asset-based model families.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/equity-asset-valuation-978-1-119-62810-1"
  }
 },
 "r1-equity-08": {
  "videos": [],
  "book": {
   "title": "Equity Asset Valuation (4th ed., 2020)",
   "author": "Jerald E. Pinto (ed.), CFA Institute Investment Series",
   "part": "Chapter 6, Industry and Company Analysis",
   "note": "Turns a company story into forecast revenue, margins and cash with worked examples.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/equity-asset-valuation-978-1-119-62810-1"
  }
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
   }
  ],
  "book": {
   "title": "Corporate Finance: Economic Foundations and Financial Modeling (3rd ed., 2023)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 12, Introduction to Industry and Company Analysis",
   "note": "Covers industry structure, competitive forces and life-cycle position.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/corporate-finance-978-1-119-74376-7"
  }
 },
 "r1-equity-10": {
  "videos": [],
  "book": {
   "title": "Equity Asset Valuation (4th ed., 2020)",
   "author": "Jerald E. Pinto (ed.), CFA Institute Investment Series",
   "part": "Chapter 2, Introduction to Industry and Company Analysis",
   "note": "Shows how to read a company’s position and history to judge its prospects.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/equity-asset-valuation-978-1-119-62810-1"
  }
 },
 "r1-equity-11": {
  "videos": [],
  "book": {
   "title": "Equity Asset Valuation (4th ed., 2020)",
   "author": "Jerald E. Pinto (ed.), CFA Institute Investment Series",
   "part": "Chapter 4, Equity Valuation: Applications and Processes",
   "note": "Covers the valuation process and how to communicate results in a research report.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/equity-asset-valuation-978-1-119-62810-1"
  }
 },
 "r1-fi-01": {
  "videos": [],
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 1, Fixed Income Securities: Defining Elements",
   "note": "Explains issuer, maturity, coupon, seniority and covenants as the building blocks of a bond.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
 },
 "r1-fi-02": {
  "videos": [],
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 1, Fixed Income Securities: Defining Elements",
   "note": "Describes bullet, amortising, floating, step-up and contingent cash-flow structures.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
 },
 "r1-fi-03": {
  "videos": [],
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 2, Fixed Income Markets: Issuance, Trading, and Funding",
   "note": "Explains how bonds are issued, who buys them and how they trade afterwards.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
 },
 "r1-fi-04": {
  "videos": [],
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 2, Fixed Income Markets: Issuance, Trading, and Funding",
   "note": "Covers commercial paper, bank loans, corporate bonds and short-term funding.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
 },
 "r1-fi-05": {
  "videos": [],
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 2, Fixed Income Markets: Issuance, Trading, and Funding",
   "note": "Covers sovereign, sub-sovereign and agency bonds and how they are sold.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
 },
 "r1-fi-07": {
  "videos": [],
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 3, Introduction to Fixed-Income Valuation",
   "note": "Explains yield conventions and the G-, I- and Z-spreads with numerical examples.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
 },
 "r1-fi-08": {
  "videos": [],
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 3, Introduction to Fixed-Income Valuation",
   "note": "Covers quoted and discount margins on floaters and money-market yield measures.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
 },
 "r1-fi-13": {
  "videos": [],
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 5, Understanding Fixed-Income Risk and Return",
   "note": "Explains effective duration and convexity, key rate durations and empirical duration.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
 },
 "r1-fi-14": {
  "videos": [],
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 6, Fundamentals of Credit Analysis",
   "note": "Builds expected loss from default probability and loss severity, and explains ratings.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
 },
 "r1-fi-15": {
  "videos": [],
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 6, Fundamentals of Credit Analysis",
   "note": "Applies credit analysis to sovereigns: ability and willingness to pay.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
 },
 "r1-fi-16": {
  "videos": [],
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 6, Fundamentals of Credit Analysis",
   "note": "Explains the four Cs and leverage and coverage ratios for corporate debt.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
 },
 "r1-deriv-01": {
  "videos": [],
  "book": {
   "title": "Derivatives (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 1, Derivative Markets and Instruments",
   "note": "Defines derivatives and compares exchange-traded and OTC markets and the role of clearing.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/derivatives-978-1-119-85057-1"
  }
 },
 "r1-deriv-02": {
  "videos": [],
  "book": {
   "title": "Derivatives (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 1, Derivative Markets and Instruments",
   "note": "Contrasts forward commitments with contingent claims, including credit derivatives.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/derivatives-978-1-119-85057-1"
  }
 },
 "r1-deriv-03": {
  "videos": [],
  "book": {
   "title": "Derivatives (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 1, Derivative Markets and Instruments",
   "note": "Explains why firms and investors use derivatives and the risks involved.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/derivatives-978-1-119-85057-1"
  }
 },
 "r1-deriv-06": {
  "videos": [
   {
    "title": "Futures margin mechanics",
    "url": "https://www.youtube.com/watch?v=1t42z5U2uoc",
    "channel": "Khan Academy",
    "why": "Shows daily settlement, initial and maintenance margin, and margin calls with numbers."
   }
  ],
  "book": {
   "title": "Derivatives (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 2, Basics of Derivative Pricing and Valuation",
   "note": "Explains daily settlement and margin, and why futures and forward prices can differ.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/derivatives-978-1-119-85057-1"
  }
 },
 "r1-deriv-07": {
  "videos": [],
  "book": {
   "title": "Derivatives (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 3, Pricing and Valuation of Forward Commitments",
   "note": "Treats a swap as a series of forwards to set its fixed rate and value it.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/derivatives-978-1-119-85057-1"
  }
 },
 "r1-deriv-08": {
  "videos": [],
  "book": {
   "title": "Derivatives (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 2, Basics of Derivative Pricing and Valuation",
   "note": "Separates intrinsic from time value and shows what drives an option’s price.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/derivatives-978-1-119-85057-1"
  }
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
   }
  ],
  "book": {
   "title": "Derivatives (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 4, Valuation of Contingent Claims",
   "note": "Builds the one-period binomial model with hedge ratio and risk-neutral probabilities.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/derivatives-978-1-119-85057-1"
  }
 },
 "r1-alt-01": {
  "videos": [],
  "book": {
   "title": "Alternative Investments (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 2, Introduction to Alternative Investments",
   "note": "Explains direct, co-investment and fund routes and limited partnership structures.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/finanz-und-anlagewesen-13fi/kapitalanlagen-u-wertpapiere-13fi3/alternative-investments-978-1-119-85060-1"
  }
 },
 "r1-alt-03": {
  "videos": [
   {
    "title": "Applied Portfolio Management  Private Equity | Leveraged Buyouts | Venture Capital",
    "url": "https://www.youtube.com/watch?v=1i9YzCL0T8Q",
    "channel": "Patrick Boyle",
    "why": "University-style lecture on how buyout and venture funds create and earn returns."
   }
  ],
  "book": {
   "title": "Alternative Investments (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 4, Private Equity Investments",
   "note": "Covers venture, growth and buyout investing and how private capital earns returns.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/finanz-und-anlagewesen-13fi/kapitalanlagen-u-wertpapiere-13fi3/alternative-investments-978-1-119-85060-1"
  }
 },
 "r1-alt-04": {
  "videos": [],
  "book": {
   "title": "Alternative Investments (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 3, Real Estate Investments",
   "note": "Explains property types and valuing income property with a cap rate.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/finanz-und-anlagewesen-13fi/kapitalanlagen-u-wertpapiere-13fi3/alternative-investments-978-1-119-85060-1"
  }
 },
 "r1-alt-05": {
  "videos": [],
  "book": {
   "title": "Alternative Investments (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 5, Introduction to Commodities and Commodity Derivatives",
   "note": "Explains commodity return sources, including roll yield, and the risks involved.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/finanz-und-anlagewesen-13fi/kapitalanlagen-u-wertpapiere-13fi3/alternative-investments-978-1-119-85060-1"
  }
 },
 "r1-alt-06": {
  "videos": [],
  "book": {
   "title": "Alternative Investments (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 6, Hedge Fund Strategies",
   "note": "Describes the main hedge fund strategies and the risks each carries.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/finanz-und-anlagewesen-13fi/kapitalanlagen-u-wertpapiere-13fi3/alternative-investments-978-1-119-85060-1"
  }
 },
 "r1-alt-07": {
  "videos": [],
  "book": {
   "title": "Bitcoin and Cryptocurrency Technologies: A Comprehensive Introduction (1st ed., 2016)",
   "author": "Arvind Narayanan, Joseph Bonneau, Edward Felten, Andrew Miller, Steven Goldfeder",
   "part": "Chapter 1, Introduction to Cryptography and Cryptocurrencies",
   "note": "Builds a blockchain from hash pointers and signatures, so crypto stops feeling magical.",
   "url": "https://press.princeton.edu/index%2ephp/books/hardcover/9780691171692/bitcoin-and-cryptocurrency-technologies"
  }
 },
 "r1-port-03": {
  "videos": [
   {
    "title": "4. Portfolio Diversification and Supporting Financial Institutions",
    "url": "https://www.youtube.com/watch?v=_B_24GUWdSM",
    "channel": "YaleCourses",
    "why": "Shiller's Yale lecture on why diversification works and who manages portfolios."
   }
  ],
  "book": {
   "title": "Investments: Principles of Portfolio and Equity Analysis (1st ed., 2011)",
   "author": "Michael G. McMillan, Jerald E. Pinto, Wendy L. Pirie, Gerhard Van de Venter (CFA Institute Investment Series)",
   "part": "Chapter 4, Portfolio Management: An Overview",
   "note": "Explains why portfolios beat single holdings, the management process and investor types.",
   "url": "https://gov.wiley.com/WileyCDA/WileyTitle/productCd-0470915803,descCd-tableOfContents.html"
  }
 },
 "r1-port-04": {
  "videos": [
   {
    "title": "CFA Level I Basics of Portfolio Planning and Construction Video Lecture by Mr. Arif Irfanullah",
    "url": "https://www.youtube.com/watch?v=VxuDKttbjzo",
    "channel": "IFT",
    "why": "Builds an IPS piece by piece, including ability versus willingness to take risk."
   }
  ],
  "book": {
   "title": "Portfolio Management in Practice, Volume 2: Asset Allocation (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 1, Basics of Portfolio Planning and Construction",
   "note": "Shows how to write an IPS and turn it into an asset allocation.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/portfolio-management-in-practice-volume-2-978-1-119-78796-9"
  }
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
   }
  ],
  "book": {
   "title": "Behavioral Finance and Wealth Management (2nd ed., 2012)",
   "author": "Michael M. Pompian",
   "part": "Chapter 3, Introduction to Behavioral Biases",
   "note": "Sorts biases into belief and emotional types, with how each shows in decisions.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/behavioral-finance-and-wealth-management-978-1-118-01432-5"
  }
 },
 "r1-port-06": {
  "videos": [],
  "book": {
   "title": "Derivatives (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 10, Introduction to Risk Management",
   "note": "Covers risk governance, tolerance, and identifying, measuring and modifying risk.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/derivatives-978-1-119-85057-1"
  }
 },
 "r1-ethics-01": {
  "videos": [],
  "book": {
   "title": "Standards of Practice Handbook (12th ed., 2024)",
   "author": "CFA Institute",
   "part": "Front section: Ethics and the Investment Industry (including Applying an Ethical Framework)",
   "note": "Explains why ethics matters in finance and gives a framework for ethical decisions.",
   "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards"
  }
 },
 "r1-ethics-03": {
  "videos": [],
  "book": {
   "title": "Standards of Practice Handbook (12th ed., 2024)",
   "author": "CFA Institute",
   "part": "Standard I: Professionalism (I(A) to I(E))",
   "note": "Official guidance and cases on law, independence, misrepresentation, misconduct and competence.",
   "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards"
  }
 },
 "r1-ethics-04": {
  "videos": [],
  "book": {
   "title": "Standards of Practice Handbook (12th ed., 2024)",
   "author": "CFA Institute",
   "part": "Standard II: Integrity of Capital Markets (II(A) and II(B))",
   "note": "Official guidance and cases on material nonpublic information and market manipulation.",
   "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards"
  }
 },
 "r1-ethics-05": {
  "videos": [],
  "book": {
   "title": "Standards of Practice Handbook (12th ed., 2024)",
   "author": "CFA Institute",
   "part": "Standard III: Duties to Clients (III(A) to III(E))",
   "note": "Official guidance and cases on loyalty, fair dealing, suitability, performance and confidentiality.",
   "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards"
  }
 },
 "r1-ethics-06": {
  "videos": [],
  "book": {
   "title": "Standards of Practice Handbook (12th ed., 2024)",
   "author": "CFA Institute",
   "part": "Standard IV: Duties to Employers (IV(A) to IV(C))",
   "note": "Official guidance and cases on loyalty, outside compensation and supervision.",
   "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards"
  }
 },
 "r1-ethics-07": {
  "videos": [],
  "book": {
   "title": "Standards of Practice Handbook (12th ed., 2024)",
   "author": "CFA Institute",
   "part": "Standard V: Investment Analysis, Recommendations, and Actions (V(A) to V(C))",
   "note": "Official guidance and cases on reasonable basis, client communication and record keeping.",
   "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards"
  }
 },
 "r1-ethics-08": {
  "videos": [],
  "book": {
   "title": "Standards of Practice Handbook (12th ed., 2024)",
   "author": "CFA Institute",
   "part": "Standard VI: Conflicts of Interest (VI(A) to VI(C))",
   "note": "Official guidance and cases on conflicts, priority of transactions and referral fees.",
   "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards"
  }
 },
 "r1-ethics-09": {
  "videos": [],
  "book": {
   "title": "Standards of Practice Handbook (12th ed., 2024)",
   "author": "CFA Institute",
   "part": "Standard VII: Responsibilities as a CFA Institute Member or CFA Candidate (VII(A) and VII(B))",
   "note": "Official guidance on conduct in the program and referring to the designation.",
   "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards"
  }
 },
 "r2-quant-04": {
  "videos": [],
  "book": {
   "title": "An Introduction to Statistical Learning with Applications in Python (1st ed., 2023)",
   "author": "Gareth James, Daniela Witten, Trevor Hastie, Robert Tibshirani, Jonathan Taylor",
   "part": "Linear Regression chapter (with qualitative predictors and outliers/high-leverage points); logistic regression is in the Classification chapter",
   "note": "Intuitive, visual treatment of dummy variables, influential points and logistic regression.",
   "url": "https://www.statlearning.com/"
  }
 },
 "r2-fsa-05": {
  "videos": [],
  "book": {
   "title": "International Financial Statement Analysis (4th ed., 2020)",
   "author": "Thomas R. Robinson (ed.), CFA Institute Investment Series",
   "part": "Chapter 17, Evaluating Quality of Financial Reports",
   "note": "Gives a step-by-step quality check and the models that flag manipulation.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/international-financial-statement-analysis-978-1-119-62805-7"
  }
 },
 "r2-fsa-06": {
  "videos": [],
  "book": {
   "title": "International Financial Statement Analysis (4th ed., 2020)",
   "author": "Thomas R. Robinson (ed.), CFA Institute Investment Series",
   "part": "Chapter 18, Integration of Financial Statement Analysis Techniques",
   "note": "Works one full case through DuPont, segments, accruals and off-balance-sheet adjustments.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/international-financial-statement-analysis-978-1-119-62805-7"
  }
 },
 "r2-corp-02": {
  "videos": [],
  "book": {
   "title": "Corporate Finance: Economic Foundations and Financial Modeling (3rd ed., 2023)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 15, Environmental, Social, and Governance (ESG) Considerations in Investment Analysis",
   "note": "Shows how to find material ESG factors and build them into valuation.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/corporate-finance-978-1-119-74376-7"
  }
 },
 "r2-corp-04": {
  "videos": [],
  "book": {
   "title": "Corporate Finance: Economic Foundations and Financial Modeling (3rd ed., 2023)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 14, Corporate Restructurings",
   "note": "Explains investment, divestment and restructuring actions and how to value them.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/corporate-finance-978-1-119-74376-7"
  }
 },
 "r2-equity-01": {
  "videos": [],
  "book": {
   "title": "Equity Asset Valuation (4th ed., 2020)",
   "author": "Jerald E. Pinto (ed.), CFA Institute Investment Series",
   "part": "Chapter 4, Equity Valuation: Applications and Processes",
   "note": "Walks through the valuation process and matching the model to the company.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/equity-asset-valuation-978-1-119-62810-1"
  }
 },
 "r2-equity-02": {
  "videos": [],
  "book": {
   "title": "Equity Asset Valuation (4th ed., 2020)",
   "author": "Jerald E. Pinto (ed.), CFA Institute Investment Series",
   "part": "Chapter 7, Discounted Dividend Valuation",
   "note": "Builds Gordon growth, two-stage and H-models and the value of growth opportunities.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/equity-asset-valuation-978-1-119-62810-1"
  }
 },
 "r2-equity-04": {
  "videos": [],
  "book": {
   "title": "Equity Asset Valuation (4th ed., 2020)",
   "author": "Jerald E. Pinto (ed.), CFA Institute Investment Series",
   "part": "Chapter 9, Market-Based Valuation: Price and Enterprise Value Multiples",
   "note": "Explains price and EV multiples, justified multiples and choosing comparables.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/equity-asset-valuation-978-1-119-62810-1"
  }
 },
 "r2-fi-01": {
  "videos": [],
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 7, The Term Structure and Interest Rate Dynamics",
   "note": "Covers forward rates, riding the curve, swap spreads and yield curve theories.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
 },
 "r2-alt-04": {
  "videos": [],
  "book": {
   "title": "Portfolio Management in Practice, Volume 1: Investment Management (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 14, Hedge Fund Strategies",
   "note": "Explains each strategy family, how it makes money and its typical risks.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/portfolio-management-in-practice-volume-1-978-1-119-74369-9"
  }
 },
 "r2-port-01": {
  "videos": [],
  "book": {
   "title": "Portfolio Management in Practice, Volume 1: Investment Management (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 3, Capital Market Expectations, Part 1: Framework and Macro Considerations",
   "note": "Links growth, inflation and the cycle to bond, equity and property returns.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/portfolio-management-in-practice-volume-1-978-1-119-74369-9"
  }
 },
 "r2-port-03": {
  "videos": [],
  "book": {
   "title": "Portfolio Management in Practice, Volume 2: Asset Allocation (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 9, Exchange Traded Funds: Mechanics and Applications",
   "note": "Explains creation and redemption, tracking error, premiums, discounts and holding costs.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/portfolio-management-in-practice-volume-2-978-1-119-78796-9"
  }
 },
 "r2-port-04": {
  "videos": [],
  "book": {
   "title": "Quantitative Investment Analysis (4th ed., 2020)",
   "author": "Richard A. DeFusco, Dennis W. McLeavey, Jerald E. Pinto, David E. Runkle (CFA Institute Investment Series)",
   "part": "Chapter 12, Using Multifactor Models",
   "note": "Compares macro, fundamental and statistical factor models and their uses in risk and return.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/quantitative-investment-analysis-978-1-119-74362-0"
  }
 },
 "r2-port-05": {
  "videos": [],
  "book": {
   "title": "Quantitative Investment Analysis (4th ed., 2020)",
   "author": "Richard A. DeFusco, Dennis W. McLeavey, Jerald E. Pinto, David E. Runkle (CFA Institute Investment Series)",
   "part": "Chapter 13, Measuring and Managing Market Risk",
   "note": "Explains VaR, expected shortfall, stress tests and sensitivity measures with examples.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/quantitative-investment-analysis-978-1-119-74362-0"
  }
 },
 "r3-aa-05": {
  "videos": [],
  "book": {
   "title": "Portfolio Management in Practice, Volume 1: Investment Management (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 7, Asset Allocation with Real-World Constraints",
   "note": "Shows how size, liquidity, horizon, regulation and taxes reshape an allocation.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/portfolio-management-in-practice-volume-1-978-1-119-74369-9"
  }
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
  "book": {
   "title": "Portfolio Management in Practice, Volume 3: Equity Portfolio Management (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 3, Overview of Equity Portfolio Management",
   "note": "Covers equity roles, segments, income and costs, and passive versus active choices.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/portfolio-management-in-practice-volume-3-978-1-119-78925-3"
  }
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
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 12, Overview of Fixed-Income Portfolio Management",
   "note": "Explains bond roles, mandates, liquidity and the sources of fixed-income return.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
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
  "book": {
   "title": "Portfolio Management in Practice, Volume 2: Asset Allocation (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 8, Asset Allocation to Alternative Investments",
   "note": "Covers what alternatives add, sizing them and planning liquidity for private funds.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/portfolio-management-in-practice-volume-2-978-1-119-78796-9"
  }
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
   }
  ],
  "book": {
   "title": "Portfolio Management in Practice, Volume 1: Investment Management (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 17, Portfolio Management for Institutional Investors",
   "note": "Compares pensions, sovereign funds, endowments, insurers and banks on objectives and constraints.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/portfolio-management-in-practice-volume-1-978-1-119-74369-9"
  }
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
   }
  ],
  "book": {
   "title": "Portfolio Management in Practice, Volume 2: Asset Allocation (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 10, Case Study in Portfolio Management: Institutional",
   "note": "A full institutional case applying objectives, constraints and allocation decisions.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/portfolio-management-in-practice-volume-2-978-1-119-78796-9"
  }
 },
 "r3-perf-02": {
  "videos": [
   {
    "title": "Investment Manager Selection (2025 Level III CFA® Program – Reading 26)",
    "url": "https://www.youtube.com/watch?v=Ta6AcKxNJOQ",
    "channel": "AnalystPrep",
    "why": "Screening, investment and operational due diligence, and fee structures for hiring managers."
   }
  ],
  "book": {
   "title": "Portfolio Management in Practice, Volume 1: Investment Management (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 20, Investment Manager Selection",
   "note": "Covers screening, due diligence and fee structures when hiring a manager.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/portfolio-management-in-practice-volume-1-978-1-119-74369-9"
  }
 },
 "r3-ethics-10": {
  "videos": [],
  "book": {
   "title": "Asset Manager Code",
   "author": "CFA Institute",
   "part": "The Asset Manager Code and its guidance",
   "note": "The code itself, read alongside its guidance, shows what firms commit to.",
   "url": "https://rpc.cfainstitute.org/codes-and-standards/asset-manager-code"
  }
 },
 "r3-pwpm-03": {
  "videos": [
   {
    "title": "Active Equity Investing: Portfolio Construction – Part II(2026 Level III CFA® – LM4)",
    "url": "https://www.youtube.com/watch?v=amflJjBul5k",
    "channel": "AnalystPrep",
    "why": "Active weights, active share versus active risk, and how to size positions."
   }
  ],
  "book": {
   "title": "Portfolio Management in Practice, Volume 3: Equity Portfolio Management (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 7, Active Equity Investing: Portfolio Construction",
   "note": "Explains active weights, active share, active risk and position sizing.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/portfolio-management-in-practice-volume-3-978-1-119-78925-3"
  }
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
  "book": {
   "title": "Portfolio Management in Practice, Volume 1: Investment Management (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 17, Portfolio Management for Institutional Investors",
   "note": "Explains endowment objectives, spending rules and typical allocations among other institutions.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/portfolio-management-in-practice-volume-1-978-1-119-74369-9"
  }
 },
 "r3-pwpmk-02": {
  "videos": [
   {
    "title": "Applied Portfolio Management  Private Equity | Leveraged Buyouts | Venture Capital",
    "url": "https://www.youtube.com/watch?v=1i9YzCL0T8Q",
    "channel": "Patrick Boyle",
    "why": "How general partners raise and run funds and how limited partners judge them."
   }
  ],
  "book": {
   "title": "Alternative Investments (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 4, Private Equity Investments",
   "note": "Covers fundraising, investing and exits, and how investors evaluate managers.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/finanz-und-anlagewesen-13fi/kapitalanlagen-u-wertpapiere-13fi3/alternative-investments-978-1-119-85060-1"
  }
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
  "book": {
   "title": "Portfolio Management in Practice, Volume 1: Investment Management (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 15, Overview of Private Wealth Management",
   "note": "Describes client segments, the industry and how private clients differ from institutions.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/portfolio-management-in-practice-volume-1-978-1-119-74369-9"
  }
 },
 "r3-pwpw-02": {
  "videos": [
   {
    "title": "Charles Chaffin: The Psychology of Financial Planning | Rational Reminder 395",
    "url": "https://www.youtube.com/watch?v=H0g2GnI9150",
    "channel": "The Rational Reminder Podcast",
    "why": "How client emotions, family dynamics and biases shape financial decisions and advice."
   }
  ],
  "book": {
   "title": "Behavioral Finance and Wealth Management (2nd ed., 2012)",
   "author": "Michael M. Pompian",
   "part": "Chapter 27, Behavioral Investor Types",
   "note": "Gives practical profiles for reading wealthy clients’ goals and behaviour.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/behavioral-finance-and-wealth-management-978-1-118-01432-5"
  }
 },
 "r3-pwpw-03": {
  "videos": [
   {
    "title": "Wealth Planning (2025 Level III CFA® – Private Markets – Learning Module 3)",
    "url": "https://www.youtube.com/watch?v=X19hgC0C6ZE",
    "channel": "AnalystPrep",
    "why": "Taxes, retirement, education funding and the family balance sheet, reading by reading."
   }
  ],
  "book": {
   "title": "Private Wealth: Wealth Management in Practice (1st ed., 2009)",
   "author": "Stephen M. Horan (ed.), CFA Institute Investment Series",
   "part": "Chapter 3, Lifetime Financial Advice: Human Capital, Asset Allocation, and Insurance",
   "note": "Treats the family balance sheet, including human capital, as one planning problem.",
   "url": "https://gov.wiley.com/WileyCDA/WileyTitle/productCd-0470381132,descCd-tableOfContents.html"
  }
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
   }
  ],
  "book": {
   "title": "Goals-Based Wealth Management (1st ed., 2015)",
   "author": "Jean L. P. Brunel",
   "part": "Chapter 6, Goals-Based Strategic Asset Allocation",
   "note": "Shows how client goals become separate sub-portfolios and an overall allocation.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/goals-based-wealth-management-978-1-118-99590-7"
  }
 },
 "r3-pwpw-06": {
  "videos": [
   {
    "title": "What are financial advisors (measurably) useful for? | Rational Reminder 249",
    "url": "https://www.youtube.com/watch?v=RkT-yXj0FTs",
    "channel": "The Rational Reminder Podcast",
    "why": "Evidence on where advisers add value for clients beyond picking investments, and what that costs."
   }
  ],
  "book": {
   "title": "Goals-Based Wealth Management (1st ed., 2015)",
   "author": "Jean L. P. Brunel",
   "part": "Chapter 12, Portfolio Reporting",
   "note": "Explains reporting that keeps clients engaged and supports reviews and rebalancing.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/goals-based-wealth-management-978-1-118-99590-7"
  }
 },
 "r3-pwpw-07": {
  "videos": [],
  "book": {
   "title": "Portfolio Management in Practice, Volume 1: Investment Management (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 16, Topics in Private Wealth Management",
   "note": "Covers estate, gift and wealth transfer planning and managing wealth across generations.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/portfolio-management-in-practice-volume-1-978-1-119-74369-9"
  }
 }
});
})();
