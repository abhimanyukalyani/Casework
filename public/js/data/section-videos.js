/* The video behind the Watch button beside a section's title. A section with none shows no button.
   Keys are the chapter id, then the section id (never a number, since order can change):
     'r2-fi-01': { 'forward-rates': { id: 'the 11 characters after watch?v=', title, channel, length: '12:30', start: seconds, embed: false } }
   start is optional (seconds into the video, from the video's own chapter list). part is that chapter's title.
   embed: false means the owner does not allow playing on other sites, so the button opens YouTube.
   Every video is public on YouTube and from a reputable teacher; built by the videos thread, checked by tests/section-videos.test.mjs. */
window.SECTION_VIDEOS = {
  "r2-fi-01": {
    "running-curve": {"id": "ovQh3D6WBOw", "title": "The Term Structure and Interest Rate Dynamics (2025 Level II CFA® Exam –Fixed Income–Module 1)", "channel": "AnalystPrep", "length": "42:00", "start": 134, "part": "Spot Rates, Forward Rates, and Yield to Maturity"},
    "forward-rates": {"id": "ovQh3D6WBOw", "title": "The Term Structure and Interest Rate Dynamics (2025 Level II CFA® Exam –Fixed Income–Module 1)", "channel": "AnalystPrep", "length": "42:00", "start": 134, "part": "Spot Rates, Forward Rates, and Yield to Maturity"},
    "forward-pricing": {"id": "ovQh3D6WBOw", "title": "The Term Structure and Interest Rate Dynamics (2025 Level II CFA® Exam –Fixed Income–Module 1)", "channel": "AnalystPrep", "length": "42:00", "start": 134, "part": "Spot Rates, Forward Rates, and Yield to Maturity"},
    "three-curves": {"id": "ovQh3D6WBOw", "title": "The Term Structure and Interest Rate Dynamics (2025 Level II CFA® Exam –Fixed Income–Module 1)", "channel": "AnalystPrep", "length": "42:00", "start": 134, "part": "Spot Rates, Forward Rates, and Yield to Maturity"},
    "bootstrapping": {"id": "ovQh3D6WBOw", "title": "The Term Structure and Interest Rate Dynamics (2025 Level II CFA® Exam –Fixed Income–Module 1)", "channel": "AnalystPrep", "length": "42:00", "start": 560, "part": "Bootstrapping Spot Rates from the Par Curve"},
    "ytm-returns": {"id": "ovQh3D6WBOw", "title": "The Term Structure and Interest Rate Dynamics (2025 Level II CFA® Exam –Fixed Income–Module 1)", "channel": "AnalystPrep", "length": "42:00", "start": 134, "part": "Spot Rates, Forward Rates, and Yield to Maturity"},
    "active-management": {"id": "ovQh3D6WBOw", "title": "The Term Structure and Interest Rate Dynamics (2025 Level II CFA® Exam –Fixed Income–Module 1)", "channel": "AnalystPrep", "length": "42:00", "start": 724, "part": "Forward Rates and Active Bond Portfolio Management"},
    "riding-curve": {"id": "ovQh3D6WBOw", "title": "The Term Structure and Interest Rate Dynamics (2025 Level II CFA® Exam –Fixed Income–Module 1)", "channel": "AnalystPrep", "length": "42:00", "start": 973, "part": "Riding the Yield Curve Strategy"},
    "swap-curve": {"id": "ovQh3D6WBOw", "title": "The Term Structure and Interest Rate Dynamics (2025 Level II CFA® Exam –Fixed Income–Module 1)", "channel": "AnalystPrep", "length": "42:00", "start": 1118, "part": "Swap Rate Curves and Bond Valuation"},
    "swap-spread": {"id": "ovQh3D6WBOw", "title": "The Term Structure and Interest Rate Dynamics (2025 Level II CFA® Exam –Fixed Income–Module 1)", "channel": "AnalystPrep", "length": "42:00", "start": 1641, "part": "Calculating and Interpreting Swap Spreads"},
    "funding-spreads": {"id": "ovQh3D6WBOw", "title": "The Term Structure and Interest Rate Dynamics (2025 Level II CFA® Exam –Fixed Income–Module 1)", "channel": "AnalystPrep", "length": "42:00", "start": 1641, "part": "Calculating and Interpreting Swap Spreads"},
    "theories": {"id": "cfKzEbGsc68", "title": "Level II CFA: Traditional Theories of the Term Structure of Interest Rates Demystified", "channel": "IFT"},
    "curve-factors": {"id": "ovQh3D6WBOw", "title": "The Term Structure and Interest Rate Dynamics (2025 Level II CFA® Exam –Fixed Income–Module 1)", "channel": "AnalystPrep", "length": "42:00", "start": 2133, "part": "Yield Curve Risk: Level, Steepness, and Curvature"},
    "yield-volatility": {"id": "ovQh3D6WBOw", "title": "The Term Structure and Interest Rate Dynamics (2025 Level II CFA® Exam –Fixed Income–Module 1)", "channel": "AnalystPrep", "length": "42:00", "start": 2435, "part": "Yield Volatility and Price Volatility"},
    "modern-models": {"id": "dqDjJ-eiqNI", "title": "The Arbitrage-Free Valuation Framework (2025 Level II CFA® Exam – Fixed Income –Module 2)", "channel": "AnalystPrep", "length": "50:14", "start": 2481, "part": "Term Structure Models"}
  },
  "r2-fi-02": {
    "arbitrage-free-idea": {"id": "dqDjJ-eiqNI", "title": "The Arbitrage-Free Valuation Framework (2025 Level II CFA® Exam – Fixed Income –Module 2)", "channel": "AnalystPrep", "length": "50:14", "start": 190, "part": "Arbitrage-Free Valuation of Fixed-Income Instruments"},
    "strip-reconstitute": {"id": "dqDjJ-eiqNI", "title": "The Arbitrage-Free Valuation Framework (2025 Level II CFA® Exam – Fixed Income –Module 2)", "channel": "AnalystPrep", "length": "50:14", "start": 251, "part": "Value Additivity and Bond Stripping"},
    "running-curve": {"id": "dqDjJ-eiqNI", "title": "The Arbitrage-Free Valuation Framework (2025 Level II CFA® Exam – Fixed Income –Module 2)", "channel": "AnalystPrep", "length": "50:14", "start": 497, "part": "Using Spot Rates to Value Bonds"},
    "spot-valuation": {"id": "dqDjJ-eiqNI", "title": "The Arbitrage-Free Valuation Framework (2025 Level II CFA® Exam – Fixed Income –Module 2)", "channel": "AnalystPrep", "length": "50:14", "start": 497, "part": "Using Spot Rates to Value Bonds"},
    "forward-valuation": {"id": "dqDjJ-eiqNI", "title": "The Arbitrage-Free Valuation Framework (2025 Level II CFA® Exam – Fixed Income –Module 2)", "channel": "AnalystPrep", "length": "50:14", "start": 497, "part": "Using Spot Rates to Value Bonds"},
    "binomial-tree": {"id": "dqDjJ-eiqNI", "title": "The Arbitrage-Free Valuation Framework (2025 Level II CFA® Exam – Fixed Income –Module 2)", "channel": "AnalystPrep", "length": "50:14", "start": 717, "part": "Binomial Interest Rate Tree Framework"},
    "backward-induction-rule": {"id": "dqDjJ-eiqNI", "title": "The Arbitrage-Free Valuation Framework (2025 Level II CFA® Exam – Fixed Income –Module 2)", "channel": "AnalystPrep", "length": "50:14", "start": 1060, "part": "Backward Induction Valuation"},
    "calibrate-year1": {"id": "dqDjJ-eiqNI", "title": "The Arbitrage-Free Valuation Framework (2025 Level II CFA® Exam – Fixed Income –Module 2)", "channel": "AnalystPrep", "length": "50:14", "start": 1373, "part": "Calibrating a Binomial Interest Rate Tree"},
    "calibrate-year2": {"id": "dqDjJ-eiqNI", "title": "The Arbitrage-Free Valuation Framework (2025 Level II CFA® Exam – Fixed Income –Module 2)", "channel": "AnalystPrep", "length": "50:14", "start": 1611, "part": "Binomial Interest Rate Tree Calibration Example"},
    "value-on-tree": {"id": "dqDjJ-eiqNI", "title": "The Arbitrage-Free Valuation Framework (2025 Level II CFA® Exam – Fixed Income –Module 2)", "channel": "AnalystPrep", "length": "50:14", "start": 1182, "part": "Backward Induction Example"},
    "spot-vs-lattice": {"id": "dqDjJ-eiqNI", "title": "The Arbitrage-Free Valuation Framework (2025 Level II CFA® Exam – Fixed Income –Module 2)", "channel": "AnalystPrep", "length": "50:14", "start": 1766, "part": "Zero-Coupon Yield Curve vs. Arbitrage-Free Lattice"},
    "pathwise": {"id": "dqDjJ-eiqNI", "title": "The Arbitrage-Free Valuation Framework (2025 Level II CFA® Exam – Fixed Income –Module 2)", "channel": "AnalystPrep", "length": "50:14", "start": 2227, "part": "Pathwise Valuation"},
    "monte-carlo": {"id": "dqDjJ-eiqNI", "title": "The Arbitrage-Free Valuation Framework (2025 Level II CFA® Exam – Fixed Income –Module 2)", "channel": "AnalystPrep", "length": "50:14", "start": 2384, "part": "Monte Carlo Forward-Rate Simulation"},
    "term-structure-models": {"id": "dqDjJ-eiqNI", "title": "The Arbitrage-Free Valuation Framework (2025 Level II CFA® Exam – Fixed Income –Module 2)", "channel": "AnalystPrep", "length": "50:14", "start": 2481, "part": "Term Structure Models"},
    "arbitrage-free-models": {"id": "dqDjJ-eiqNI", "title": "The Arbitrage-Free Valuation Framework (2025 Level II CFA® Exam – Fixed Income –Module 2)", "channel": "AnalystPrep", "length": "50:14", "start": 2916, "part": "Arbitrage-Free Models and the Hull-White Model"}
  },
  "r2-fi-03": {
    "the-tree": {"id": "FMxqlZu1fww", "title": "Binomial Interest Rate Trees Explained | CFA & FRM", "channel": "Ryan O'Connell, CFA, FRM", "length": "11:27"},
    "effective-duration": {"id": "2tXjJR1W0YU", "title": "Calculating Macauley, Modified, and Effective Bond Durations in Excel", "channel": "Ryan O'Connell, CFA, FRM", "length": "9:08"},
    "one-sided-key-rate": {"id": "OKKHpOt3PYI", "title": "Key Rate Duration & Key Rate Shifts Explained", "channel": "Ryan O'Connell, CFA, FRM", "length": "4:38"},
    "effective-convexity": {"id": "tRhirfHtGi8", "title": "Fixed income: Effective Convexity (FRM T4-37)", "channel": "Bionic Turtle", "length": "8:07"},
    "convertible-features": {"id": "g-Figa1urD8", "title": "Level II CFA: Convertible Bonds Demystified", "channel": "IFT", "length": "16:33"},
    "convertible-numbers": {"id": "g-Figa1urD8", "title": "Level II CFA: Convertible Bonds Demystified", "channel": "IFT", "length": "16:33"},
    "convertible-risk-return": {"id": "g-Figa1urD8", "title": "Level II CFA: Convertible Bonds Demystified", "channel": "IFT", "length": "16:33"}
  },
  "r2-fi-04": {
    "exposure-recovery-lgd": {"id": "otZ2C2KjdVM", "title": "Probability of Default (PD) and Loss Given Default (LGD) Explained", "channel": "Ryan O'Connell, CFA, FRM", "length": "6:10"},
    "pd-hazard-survival": {"id": "hOhY1lvnuHs", "title": "Conditional default probability (hazard rate)", "channel": "Bionic Turtle", "length": "8:02"},
    "expected-loss": {"id": "otZ2C2KjdVM", "title": "Probability of Default (PD) and Loss Given Default (LGD) Explained", "channel": "Ryan O'Connell, CFA, FRM", "length": "6:10"},
    "structural-models": {"id": "E4A0SOiasAM", "title": "FRM: Expected default frequency (EDF, PD) with Merton Model", "channel": "Bionic Turtle", "length": "9:29"}
  },
  "r2-fi-05": {
    "cds-basics": {"id": "60pfiFOQb-k", "title": "Credit Default Swaps (CDS) Explained | And the Formulas Driving Them", "channel": "Ryan O'Connell, CFA, FRM", "length": "9:49"},
    "hazard": {"id": "hOhY1lvnuHs", "title": "Conditional default probability (hazard rate)", "channel": "Bionic Turtle", "length": "8:02"},
    "two-legs": {"id": "LBFhwhNuYTs", "title": "FRM: Valuation of credit default swap (CDS)", "channel": "Bionic Turtle", "length": "9:25"},
    "basis-trade": {"id": "D4s8IWPJwG0", "title": "FRM: Credit default swap (CDS) basis trade", "channel": "Bionic Turtle", "length": "5:52"}
  }
};
