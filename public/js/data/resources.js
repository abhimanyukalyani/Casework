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
   },
   {
    "title": "Level I CFA: FRA Understanding Cash flow Statements-Lecture 3",
    "url": "https://www.youtube.com/watch?v=iAGWnwdzlEY",
    "channel": "IFT",
    "why": "Part of IFT's Level I cash flow lectures, building operating cash flow from incomplete statement data."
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
  "book": {
   "title": "International Financial Statement Analysis (4th ed., 2020)",
   "author": "Thomas R. Robinson (ed.), CFA Institute Investment Series",
   "part": "Chapter 7, Inventories",
   "note": "Shows side by side how each cost method changes COGS, profit, ending inventory and ratios.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/international-financial-statement-analysis-978-1-119-62805-7"
  }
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
   },
   {
    "title": "Yield-Based Bond Convexity and Portfolio Properties (2025 CFA® L l  Exam – Fixed Income – LM 12)",
    "url": "https://www.youtube.com/watch?v=VEg8_rxtZuI",
    "channel": "AnalystPrep",
    "why": "CFA lesson on convexity, the duration-plus-convexity price estimate and portfolio duration."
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
   },
   {
    "title": "The Term Structure of Interest Rates Spot, Par, and Forward Curves (2025 CFA® Ll I Exam – FI 9)",
    "url": "https://www.youtube.com/watch?v=6C48PLyxNaU",
    "channel": "AnalystPrep",
    "why": "CFA lesson linking spot, par and forward curves and converting between them with exam-style numbers."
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
   },
   {
    "title": "Level I CFA PM: Portfolio Risk and Return: Part II-Lecture 2",
    "url": "https://www.youtube.com/watch?v=C6lQwX2HO-I",
    "channel": "IFT",
    "why": "IFT Level I lecture from Portfolio Risk and Return Part II on beta, CAPM and the SML."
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
   },
   {
    "title": "CFA Level I Exam Ethics Webinar",
    "url": "https://www.youtube.com/watch?v=Idmnkdpx0n0",
    "channel": "Kaplan Schweser",
    "why": "Official Schweser webinar working through how the Standards apply to exam-style scenarios."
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
   },
   {
    "title": "NPV And IRR Explained  |  BA II Plus",
    "url": "https://www.youtube.com/watch?v=BYnIkijqWI0",
    "channel": "Ryan O'Connell, CFA, FRM",
    "why": "Explains NPV and IRR and computes both on the BA II Plus, the calculator used in the exam."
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
   },
   {
    "title": "Working Capital and Liquidity - Module 4 – Corporate Finance (Corporate Issuers) – CFA® Level I 2027",
    "url": "https://www.youtube.com/watch?v=4hs4nbBLBBY",
    "channel": "FinQuiz Pro",
    "why": "Level I lesson on working capital approaches, liquidity sources and the cash conversion cycle."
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
  "book": {
   "title": "Investments: Principles of Portfolio and Equity Analysis (1st ed., 2011)",
   "author": "Michael G. McMillan, Jerald E. Pinto, Wendy L. Pirie, Gerhard Van de Venter (CFA Institute Investment Series)",
   "part": "Chapter 1, Market Organization and Structure",
   "note": "Covers leveraged positions, margin requirements and margin call prices within how markets work.",
   "url": "https://gov.wiley.com/WileyCDA/WileyTitle/productCd-0470915803,descCd-tableOfContents.html"
  }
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
  "book": {
   "title": "Equity Asset Valuation (4th ed., 2020)",
   "author": "Jerald E. Pinto (ed.), CFA Institute Investment Series",
   "part": "Chapter 3, Equity Valuation: Concepts and Basic Tools",
   "note": "Introduces dividend discount models and multiples, stressing how input choices drive value.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/equity-asset-valuation-978-1-119-62810-1"
  }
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
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 4, Introduction to Asset-Backed Securities",
   "note": "Explains tranching, credit enhancement and prepayment risk with simple pools and waterfalls.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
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
  "book": {
   "title": "Alternative Investments (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 2, Introduction to Alternative Investments",
   "note": "Lays out management and incentive fees, hurdles and high-water marks with worked fee calculations.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/finanz-und-anlagewesen-13fi/kapitalanlagen-u-wertpapiere-13fi3/alternative-investments-978-1-119-85060-1"
  }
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
  "book": {
   "title": "International Financial Statement Analysis (4th ed., 2020)",
   "author": "Thomas R. Robinson (ed.), CFA Institute Investment Series",
   "part": "Chapter 13, Intercorporate Investments",
   "note": "Compares equity method, consolidation and goodwill effects on each statement with numerical examples.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/international-financial-statement-analysis-978-1-119-62805-7"
  }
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
  "book": {
   "title": "International Financial Statement Analysis (4th ed., 2020)",
   "author": "Thomas R. Robinson (ed.), CFA Institute Investment Series",
   "part": "Chapter 14, Employee Compensation: Post-Employment and Share-Based",
   "note": "Breaks pension cost into parts and shows how IFRS and US GAAP split it differently.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/international-financial-statement-analysis-978-1-119-62805-7"
  }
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
  "book": {
   "title": "International Financial Statement Analysis (4th ed., 2020)",
   "author": "Thomas R. Robinson (ed.), CFA Institute Investment Series",
   "part": "Chapter 15, Multinational Operations",
   "note": "Explains when to use current rate versus temporal method and where translation gains land.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/international-financial-statement-analysis-978-1-119-62805-7"
  }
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
  "book": {
   "title": "International Financial Statement Analysis (4th ed., 2020)",
   "author": "Thomas R. Robinson (ed.), CFA Institute Investment Series",
   "part": "Chapter 16, Analysis of Financial Institutions",
   "note": "Explains why bank ratios differ from other industries; Chapter 14 covers share-based pay.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/international-financial-statement-analysis-978-1-119-62805-7"
  }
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
  "book": {
   "title": "Equity Asset Valuation (4th ed., 2020)",
   "author": "Jerald E. Pinto (ed.), CFA Institute Investment Series",
   "part": "Chapter 10, Residual Income Valuation",
   "note": "Explains residual income and when it beats dividend or cash flow models.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/equity-asset-valuation-978-1-119-62810-1"
  }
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
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 9, Valuation and Analysis of Bonds with Embedded Options",
   "note": "Values callable and putable bonds on a rate tree by backward induction and explains OAS.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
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
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 10, Credit Analysis Models",
   "note": "Links default probability, recovery and spreads through structural and reduced-form credit models.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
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
  "book": {
   "title": "Derivatives (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 3, Pricing and Valuation of Forward Commitments",
   "note": "Separates pricing at inception from valuing mid-life for forwards, futures and swaps.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/derivatives-978-1-119-85057-1"
  }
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
   },
   {
    "title": "Serial correlation testing - the Breusch-Godfrey test",
    "url": "https://www.youtube.com/watch?v=JN6Sblxz7v0",
    "channel": "Ben Lambert",
    "why": "Explains the Breusch-Godfrey test for serial correlation in regression residuals, the test Level II now uses."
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
  "book": {
   "title": "Economics for Investment Decision Makers: Micro, Macro, and International Economics (1st ed., 2013)",
   "author": "Christopher D. Piros and Jerald E. Pinto (CFA Institute Investment Series)",
   "part": "Chapter 10, Currency Exchange Rates: Determination and Forecasting",
   "note": "Explains each parity condition, the evidence on it, and which direction it predicts.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/economics-for-investment-decision-makers-978-1-118-10536-8"
  }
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
  "book": {
   "title": "Portfolio Management in Practice, Volume 3: Equity Portfolio Management (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 5, Analysis of Active Portfolio Management",
   "note": "Builds the fundamental law of active management from information ratio and breadth.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/portfolio-management-in-practice-volume-3-978-1-119-78925-3"
  }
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
  "book": {
   "title": "Standards of Practice Handbook (12th ed., 2024)",
   "author": "CFA Institute",
   "part": "Application of the Standard examples under each of Standards I to VII",
   "note": "Long worked cases train you to spot subtle breaches inside realistic stories.",
   "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards"
  }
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
  "book": {
   "title": "Quantitative Investment Analysis (4th ed., 2020)",
   "author": "Richard A. DeFusco, Dennis W. McLeavey, Jerald E. Pinto, David E. Runkle (CFA Institute Investment Series)",
   "part": "Chapter 9, Time-Series Analysis",
   "note": "Explains trend and autoregressive models, mean reversion and unit roots, and when each is valid.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/quantitative-investment-analysis-978-1-119-74362-0"
  }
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
  "book": {
   "title": "Quantitative Investment Analysis (4th ed., 2020)",
   "author": "Richard A. DeFusco, Dennis W. McLeavey, Jerald E. Pinto, David E. Runkle (CFA Institute Investment Series)",
   "part": "Chapter 10, Machine Learning",
   "note": "Introduces supervised and unsupervised methods, overfitting and how to judge model performance.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/quantitative-investment-analysis-978-1-119-74362-0"
  }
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
  "book": {
   "title": "Corporate Finance: Economic Foundations and Financial Modeling (3rd ed., 2023)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 8, Cost of Capital: Advanced Topics",
   "note": "Covers unlevering and relevering beta and adding country risk premiums with examples.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/corporate-finance-978-1-119-74376-7"
  }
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
  "book": {
   "title": "Corporate Finance: Economic Foundations and Financial Modeling (3rd ed., 2023)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 9, Analysis of Dividends and Share Repurchases",
   "note": "Shows with numbers when a debt-funded buyback raises or lowers EPS.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/corporate-finance-978-1-119-74376-7"
  }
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
   },
   {
    "title": "Funds from Operations (FFO): REIT Analysis 101",
    "url": "https://www.youtube.com/watch?v=Lqkibqy3GTE",
    "channel": "Mergers & Inquisitions / Breaking Into Wall Street",
    "why": "Shows how FFO and AFFO adjust REIT earnings and how they feed price multiples."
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
  "book": {
   "title": "Quantitative Investment Analysis (4th ed., 2020)",
   "author": "Richard A. DeFusco, Dennis W. McLeavey, Jerald E. Pinto, David E. Runkle (CFA Institute Investment Series)",
   "part": "Chapter 14, Backtesting and Simulation",
   "note": "Shows how survivorship and look-ahead bias creep into backtests and how to avoid them.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/quantitative-investment-analysis-978-1-119-74362-0"
  }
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
   },
   {
    "title": "How to Use Asset Location to Maximize After-Tax Returns",
    "url": "https://www.youtube.com/watch?v=8cI6DV_tkiE",
    "channel": "Retirement Researcher",
    "why": "Shows how holding each asset in the right account type cuts tax drag and lifts after-tax returns."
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
   },
   {
    "title": "The Private Equity Waterfall: Make Your Carry Flow Like Downhill Rapids",
    "url": "https://www.youtube.com/watch?v=MQhfvs39hgc",
    "channel": "Mergers & Inquisitions / Breaking Into Wall Street",
    "why": "Walks through a fund waterfall: return of capital, preferred return, GP catch-up and carried interest."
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
   },
   {
    "title": "Applied Portfolio Management  Private Equity | Leveraged Buyouts | Venture Capital",
    "url": "https://www.youtube.com/watch?v=1i9YzCL0T8Q",
    "channel": "Patrick Boyle",
    "why": "A former hedge fund manager's class lecture on how buyouts use debt, operations and exits to make returns."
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
   },
   {
    "title": "Everything you always wanted to know about infrastructure investing but never knew who to ask",
    "url": "https://www.youtube.com/watch?v=WhNBNTslS-4",
    "channel": "Scientific Infra and Private Assets",
    "why": "An EDHEC-linked research team explains what infrastructure assets are, their long cash flows and how they are valued."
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
  "book": {
   "title": "Equity Asset Valuation (4th ed., 2020)",
   "author": "Jerald E. Pinto (ed.), CFA Institute Investment Series",
   "part": "Chapter 1, Overview of Equity Securities",
   "note": "Explains share classes and voting rights and how they shape shareholder power.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/equity-asset-valuation-978-1-119-62810-1"
  }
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
  "book": {
   "title": "Equity Asset Valuation (4th ed., 2020)",
   "author": "Jerald E. Pinto (ed.), CFA Institute Investment Series",
   "part": "Chapter 5, Return Concepts",
   "note": "Separates required, expected and realised returns and their sources.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/equity-asset-valuation-978-1-119-62810-1"
  }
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
  "book": {
   "title": "Equity Asset Valuation (4th ed., 2020)",
   "author": "Jerald E. Pinto (ed.), CFA Institute Investment Series",
   "part": "Chapter 3, Equity Valuation: Concepts and Basic Tools",
   "note": "Introduces intrinsic value and the present value, multiples and asset-based model families.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/equity-asset-valuation-978-1-119-62810-1"
  }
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
   },
   {
    "title": "Industry and Competitive Analysis (2025 CFA® Level I Exam – Equity – Learning Module 6)",
    "url": "https://www.youtube.com/watch?v=JWG8c7es5es",
    "channel": "AnalystPrep",
    "why": "Applies industry classification, life-cycle stage and competitive forces exactly as the reading frames them."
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
  "book": {
   "title": "Equity Asset Valuation (4th ed., 2020)",
   "author": "Jerald E. Pinto (ed.), CFA Institute Investment Series",
   "part": "Chapter 2, Introduction to Industry and Company Analysis",
   "note": "Shows how to read a company’s position and history to judge its prospects.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/equity-asset-valuation-978-1-119-62810-1"
  }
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
  "book": {
   "title": "Equity Asset Valuation (4th ed., 2020)",
   "author": "Jerald E. Pinto (ed.), CFA Institute Investment Series",
   "part": "Chapter 4, Equity Valuation: Applications and Processes",
   "note": "Walks through the equity valuation process an analyst follows from understanding the business to a conclusion.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/equity-asset-valuation-978-1-119-62810-1"
  }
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
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 1, Fixed Income Securities: Defining Elements",
   "note": "Explains issuer, maturity, coupon, seniority and covenants as the building blocks of a bond.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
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
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 1, Fixed Income Securities: Defining Elements",
   "note": "Describes bullet, amortising, floating, step-up and contingent cash-flow structures.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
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
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 2, Fixed Income Markets: Issuance, Trading, and Funding",
   "note": "Explains how bonds are issued, who buys them and how they trade afterwards.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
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
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 2, Fixed Income Markets: Issuance, Trading, and Funding",
   "note": "Covers commercial paper, bank loans, corporate bonds and short-term funding.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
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
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 2, Fixed Income Markets: Issuance, Trading, and Funding",
   "note": "Covers sovereign, sub-sovereign and agency bonds and how they are sold.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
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
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 3, Introduction to Fixed-Income Valuation",
   "note": "Explains yield conventions and the G-, I- and Z-spreads with numerical examples.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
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
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 3, Introduction to Fixed-Income Valuation",
   "note": "Covers quoted and discount margins on floaters and money-market yield measures.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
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
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 5, Understanding Fixed-Income Risk and Return",
   "note": "Explains effective duration and convexity, key rate durations and empirical duration.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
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
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 6, Fundamentals of Credit Analysis",
   "note": "Builds expected loss from default probability and loss severity, and explains ratings.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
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
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 6, Fundamentals of Credit Analysis",
   "note": "Applies credit analysis to sovereigns: ability and willingness to pay.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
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
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 6, Fundamentals of Credit Analysis",
   "note": "Explains the four Cs and leverage and coverage ratios for corporate debt.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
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
  "book": {
   "title": "Derivatives (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 1, Derivative Markets and Instruments",
   "note": "Defines derivatives and compares exchange-traded and OTC markets and the role of clearing.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/derivatives-978-1-119-85057-1"
  }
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
  "book": {
   "title": "Derivatives (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 1, Derivative Markets and Instruments",
   "note": "Contrasts forward commitments with contingent claims, including credit derivatives.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/derivatives-978-1-119-85057-1"
  }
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
  "book": {
   "title": "Derivatives (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 2, Basics of Derivative Pricing and Valuation",
   "note": "Explains daily settlement and margin, and why futures and forward prices can differ.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/derivatives-978-1-119-85057-1"
  }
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
  "book": {
   "title": "Derivatives (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 3, Pricing and Valuation of Forward Commitments",
   "note": "Treats a swap as a series of forwards to set its fixed rate and value it.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/derivatives-978-1-119-85057-1"
  }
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
   },
   {
    "title": "Valuing a Derivative Using Binomial Model – Module 10 – Derivatives & Risk Mgmt – CFA® Level I 2027",
    "url": "https://www.youtube.com/watch?v=xfQRmnRIZNM",
    "channel": "FinQuiz Pro",
    "why": "Works the one-period binomial tree: hedge ratio, risk-neutral probabilities and discounting the expected payoff."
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
  "book": {
   "title": "Alternative Investments (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 4, Private Equity Investments",
   "note": "Covers venture, growth and buyout investing and how private capital earns returns.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/finanz-und-anlagewesen-13fi/kapitalanlagen-u-wertpapiere-13fi3/alternative-investments-978-1-119-85060-1"
  }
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
  "book": {
   "title": "Alternative Investments (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 3, Real Estate Investments",
   "note": "Explains property types and valuing income property with a cap rate.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/finanz-und-anlagewesen-13fi/kapitalanlagen-u-wertpapiere-13fi3/alternative-investments-978-1-119-85060-1"
  }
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
  "book": {
   "title": "Alternative Investments (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 5, Introduction to Commodities and Commodity Derivatives",
   "note": "Explains commodity return sources, including roll yield, and the risks involved.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/finanz-und-anlagewesen-13fi/kapitalanlagen-u-wertpapiere-13fi3/alternative-investments-978-1-119-85060-1"
  }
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
  "book": {
   "title": "Alternative Investments (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 6, Hedge Fund Strategies",
   "note": "Describes the main hedge fund strategies and the risks each carries.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/finanz-und-anlagewesen-13fi/kapitalanlagen-u-wertpapiere-13fi3/alternative-investments-978-1-119-85060-1"
  }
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
   },
   {
    "title": "CFA Level 1 Behavioral Finance: Behavioral Biases of Individuals | Full Lecture (2026–2027)",
    "url": "https://www.youtube.com/watch?v=ruSR76jRrEI",
    "channel": "FinQuiz Pro",
    "why": "Sorts each bias into cognitive or emotional, with how it shows up in investment decisions."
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
  "book": {
   "title": "Derivatives (1st ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 10, Introduction to Risk Management",
   "note": "Covers risk governance, tolerance, and identifying, measuring and modifying risk.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/derivatives-978-1-119-85057-1"
  }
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
  "book": {
   "title": "Standards of Practice Handbook (12th ed., 2024)",
   "author": "CFA Institute",
   "part": "Front section: Ethics and the Investment Industry (including Applying an Ethical Framework)",
   "note": "Explains why ethics matters in finance and gives a framework for ethical decisions.",
   "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards"
  }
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
  "book": {
   "title": "Standards of Practice Handbook (12th ed., 2024)",
   "author": "CFA Institute",
   "part": "Standard I: Professionalism (I(A) to I(E))",
   "note": "Official guidance and cases on law, independence, misrepresentation, misconduct and competence.",
   "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards"
  }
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
  "book": {
   "title": "Standards of Practice Handbook (12th ed., 2024)",
   "author": "CFA Institute",
   "part": "Standard II: Integrity of Capital Markets (II(A) and II(B))",
   "note": "Official guidance and cases on material nonpublic information and market manipulation.",
   "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards"
  }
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
  "book": {
   "title": "Standards of Practice Handbook (12th ed., 2024)",
   "author": "CFA Institute",
   "part": "Standard III: Duties to Clients (III(A) to III(E))",
   "note": "Official guidance and cases on loyalty, fair dealing, suitability, performance and confidentiality.",
   "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards"
  }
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
  "book": {
   "title": "Standards of Practice Handbook (12th ed., 2024)",
   "author": "CFA Institute",
   "part": "Standard IV: Duties to Employers (IV(A) to IV(C))",
   "note": "Official guidance and cases on loyalty, outside compensation and supervision.",
   "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards"
  }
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
  "book": {
   "title": "Standards of Practice Handbook (12th ed., 2024)",
   "author": "CFA Institute",
   "part": "Standard V: Investment Analysis, Recommendations, and Actions (V(A) to V(C))",
   "note": "Official guidance and cases on reasonable basis, client communication and record keeping.",
   "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards"
  }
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
  "book": {
   "title": "Standards of Practice Handbook (12th ed., 2024)",
   "author": "CFA Institute",
   "part": "Standard VI: Conflicts of Interest (VI(A) to VI(C))",
   "note": "Official guidance and cases on conflicts, priority of transactions and referral fees.",
   "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards"
  }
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
  "book": {
   "title": "Standards of Practice Handbook (12th ed., 2024)",
   "author": "CFA Institute",
   "part": "Standard VII: Responsibilities as a CFA Institute Member or CFA Candidate (VII(A) and VII(B))",
   "note": "Official guidance on conduct in the program and referring to the designation.",
   "url": "https://www.cfainstitute.org/standards/professionals/code-ethics-standards"
  }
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
  "book": {
   "title": "An Introduction to Statistical Learning with Applications in Python (1st ed., 2023)",
   "author": "Gareth James, Daniela Witten, Trevor Hastie, Robert Tibshirani, Jonathan Taylor",
   "part": "Linear Regression chapter (with qualitative predictors and outliers/high-leverage points); logistic regression is in the Classification chapter",
   "note": "Intuitive, visual treatment of dummy variables, influential points and logistic regression.",
   "url": "https://www.statlearning.com/"
  }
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
  "book": {
   "title": "International Financial Statement Analysis (4th ed., 2020)",
   "author": "Thomas R. Robinson (ed.), CFA Institute Investment Series",
   "part": "Chapter 17, Evaluating Quality of Financial Reports",
   "note": "Gives a step-by-step quality check and the models that flag manipulation.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/international-financial-statement-analysis-978-1-119-62805-7"
  }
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
  "book": {
   "title": "International Financial Statement Analysis (4th ed., 2020)",
   "author": "Thomas R. Robinson (ed.), CFA Institute Investment Series",
   "part": "Chapter 18, Integration of Financial Statement Analysis Techniques",
   "note": "Works one full case through DuPont, segments, accruals and off-balance-sheet adjustments.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/international-financial-statement-analysis-978-1-119-62805-7"
  }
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
  "book": {
   "title": "Corporate Finance: Economic Foundations and Financial Modeling (3rd ed., 2023)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 15, Environmental, Social, and Governance (ESG) Considerations in Investment Analysis",
   "note": "Shows how to find material ESG factors and build them into valuation.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/corporate-finance-978-1-119-74376-7"
  }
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
  "book": {
   "title": "Corporate Finance: Economic Foundations and Financial Modeling (3rd ed., 2023)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 14, Corporate Restructurings",
   "note": "Explains investment, divestment and restructuring actions and how to value them.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/corporate-finance-978-1-119-74376-7"
  }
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
  "book": {
   "title": "Equity Asset Valuation (4th ed., 2020)",
   "author": "Jerald E. Pinto (ed.), CFA Institute Investment Series",
   "part": "Chapter 4, Equity Valuation: Applications and Processes",
   "note": "Walks through the valuation process and matching the model to the company.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/equity-asset-valuation-978-1-119-62810-1"
  }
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
  "book": {
   "title": "Equity Asset Valuation (4th ed., 2020)",
   "author": "Jerald E. Pinto (ed.), CFA Institute Investment Series",
   "part": "Chapter 7, Discounted Dividend Valuation",
   "note": "Builds Gordon growth, two-stage and H-models and the value of growth opportunities.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/equity-asset-valuation-978-1-119-62810-1"
  }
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
  "book": {
   "title": "Equity Asset Valuation (4th ed., 2020)",
   "author": "Jerald E. Pinto (ed.), CFA Institute Investment Series",
   "part": "Chapter 9, Market-Based Valuation: Price and Enterprise Value Multiples",
   "note": "Explains price and EV multiples, justified multiples and choosing comparables.",
   "url": "https://www.wiley-vch.de/de/fachgebiete/finanzen-wirtschaft-recht/equity-asset-valuation-978-1-119-62810-1"
  }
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
  "book": {
   "title": "Fixed Income Analysis (5th ed., 2022)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 7, The Term Structure and Interest Rate Dynamics",
   "note": "Covers forward rates, riding the curve, swap spreads and yield curve theories.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/fixed-income-analysis-978-1-119-85054-0"
  }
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
  "book": {
   "title": "Portfolio Management in Practice, Volume 1: Investment Management (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 14, Hedge Fund Strategies",
   "note": "Explains each strategy family, how it makes money and its typical risks.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/portfolio-management-in-practice-volume-1-978-1-119-74369-9"
  }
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
  "book": {
   "title": "Portfolio Management in Practice, Volume 1: Investment Management (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 3, Capital Market Expectations, Part 1: Framework and Macro Considerations",
   "note": "Links growth, inflation and the cycle to bond, equity and property returns.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/portfolio-management-in-practice-volume-1-978-1-119-74369-9"
  }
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
  "book": {
   "title": "Portfolio Management in Practice, Volume 2: Asset Allocation (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 9, Exchange Traded Funds: Mechanics and Applications",
   "note": "Explains creation and redemption, tracking error, premiums, discounts and holding costs.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/finance-investments-13fi/investments-securities-13fi3/portfolio-management-in-practice-volume-2-978-1-119-78796-9"
  }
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
  "book": {
   "title": "Quantitative Investment Analysis (4th ed., 2020)",
   "author": "Richard A. DeFusco, Dennis W. McLeavey, Jerald E. Pinto, David E. Runkle (CFA Institute Investment Series)",
   "part": "Chapter 12, Using Multifactor Models",
   "note": "Compares macro, fundamental and statistical factor models and their uses in risk and return.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/quantitative-investment-analysis-978-1-119-74362-0"
  }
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
  "book": {
   "title": "Quantitative Investment Analysis (4th ed., 2020)",
   "author": "Richard A. DeFusco, Dennis W. McLeavey, Jerald E. Pinto, David E. Runkle (CFA Institute Investment Series)",
   "part": "Chapter 13, Measuring and Managing Market Risk",
   "note": "Explains VaR, expected shortfall, stress tests and sensitivity measures with examples.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/quantitative-investment-analysis-978-1-119-74362-0"
  }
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
   }
  ],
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
   },
   {
    "title": "The PPF's Liability-Driven Investment (LDI) strategy",
    "url": "https://www.youtube.com/watch?v=04wE5xVk5Qg",
    "channel": "Pension Protection Fund",
    "why": "A real pension institution explains how it invests to match its liabilities, the core pension objective."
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
   },
   {
    "title": "This is how we work with risk in the fund | Risk Summit 2026 | Norges Bank Investment Management",
    "url": "https://www.youtube.com/watch?v=JdQHbxoyJH8",
    "channel": "Norges Bank Investment Management",
    "why": "Norway's fund manager explains how it sets risk limits around its mandate, a live SWF case."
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
  "book": {
   "title": "Portfolio Management in Practice, Volume 1: Investment Management (1st ed., 2021)",
   "author": "CFA Institute (CFA Institute Investment Series)",
   "part": "Chapter 20, Investment Manager Selection",
   "note": "Covers screening, due diligence and fee structures when hiring a manager.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/portfolio-management-in-practice-volume-1-978-1-119-74369-9"
  }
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
   },
   {
    "title": "RR #59 - Financial Economics and Annuities: Rational Planning for Retirement",
    "url": "https://www.youtube.com/watch?v=D_748K5Wa-Y",
    "channel": "The Rational Reminder Podcast",
    "why": "Retirement planning through the lens of financial economics: longevity risk, annuities and spending."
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
   },
   {
    "title": "How to Choose an Asset Allocation | Rational Reminder 343",
    "url": "https://www.youtube.com/watch?v=WfI4gIP2AhI",
    "channel": "The Rational Reminder Podcast",
    "why": "How to turn a client's goals, horizon and risk capacity into an actual asset mix."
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
  "book": {
   "title": "Goals-Based Wealth Management (1st ed., 2015)",
   "author": "Jean L. P. Brunel",
   "part": "Chapter 12, Portfolio Reporting",
   "note": "Explains reporting that keeps clients engaged and supports reviews and rebalancing.",
   "url": "https://www.wiley-vch.de/en/areas-interest/finance-economics-law/goals-based-wealth-management-978-1-118-99590-7"
  }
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
   }
  ],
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
