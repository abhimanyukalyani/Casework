/* Every learning module (reading) in the 2027 CFA Program curriculum, in the curriculum's own order.
   Titles are the module titles from CFA Institute's published 2027 topic outlines (Level I, Level III Portfolio Management
   and Private Markets pathway outlines), cross-checked against Soleadea's 2027 syllabus pages for Level II and the
   Private Wealth pathway. Everything else here (the one-line gists, the mapping) is written for this site.

   Each reading either
   - is covered by existing interactive topic pages: covers = [topic ids], page = 'topic'; or
   - gets a reading page of its own: page = 'own' (its id is also its topic id once built), with
     kind = 'calc' (calculation-heavy: a checked step-by-step builder) or 'light' (descriptive: explainer, case, questions, cards).
   related = other pages worth opening alongside.
   Ethics Standards I to VII appear at all three levels with the same guidance, so the Level II and III copies point to the
   Level I standard pages plus that level's own vignette topic. */
(function () {
  'use strict';
  /* areas: the curriculum's own topic areas per level, mapped to this site's subject ids */
  const AREAS = {
    1: [
      ['quant', 'Quantitative Methods'], ['economics', 'Economics'], ['corporate', 'Corporate Finance'],
      ['fsa', 'Financial Statement Analysis'], ['equity', 'Equities'], ['fixed-income', 'Fixed Income'],
      ['derivatives', 'Derivatives'], ['alternatives', 'Alternative Investments'], ['portfolio', 'Portfolio Construction'],
      ['ethics', 'Ethical and Professional Standards']
    ],
    2: [
      ['quant', 'Quantitative Methods'], ['economics', 'Economics'], ['fsa', 'Financial Statement Analysis'],
      ['corporate', 'Corporate Finance'], ['equity', 'Equities'], ['fixed-income', 'Fixed Income'],
      ['derivatives', 'Derivatives'], ['alternatives', 'Alternative Investments'], ['portfolio', 'Portfolio Construction'],
      ['ethics', 'Ethical and Professional Standards']
    ],
    3: [
      ['l3-aa', 'Asset Allocation'], ['l3-pc', 'Portfolio Construction'], ['l3-pm', 'Performance Measurement'],
      ['l3-drm', 'Derivatives and Risk Management'], ['ethics', 'Ethical and Professional Standards'],
      ['pw-pm', 'Portfolio Management pathway'], ['pw-pmk', 'Private Markets pathway'], ['pw-pw', 'Private Wealth pathway']
    ]
  };
  /* site subject for each Level III area (used for icons, browsing and the study plan) */
  const L3SUBJ = { 'l3-aa': 'portfolio', 'l3-pc': 'portfolio', 'l3-pm': 'portfolio', 'l3-drm': 'derivatives', ethics: 'ethics', 'pw-pm': 'portfolio', 'pw-pmk': 'private-markets', 'pw-pw': 'private-wealth' };
  const PATHWAY = { 'pw-pm': 'Portfolio management pathway', 'pw-pmk': 'Private markets pathway', 'pw-pw': 'Private wealth pathway' };

  /* [area, title, how covered, gist]
     how covered: a topic id or ids joined by '+' (covered), 'calc' or 'light' (own page), optionally '|related ids' */
  const R = {
    1: [
      ['quant', 'Returns of Financial Assets and Instruments', 'calc', 'Holding-period, average and annualised returns, and why the geometric mean is lower than the arithmetic one.'],
      ['quant', 'Types of Financial Returns', 'calc', 'Money-weighted vs time-weighted returns, gross vs net, nominal vs real, and leveraged returns.'],
      ['quant', 'Benchmarking Returns', 'calc', 'Judging a return against the right yardstick: benchmarks, excess return and tracking error.'],
      ['quant', 'The Time Value of Money in Finance', 'l1-time-value', 'Discounting and compounding cash flows to price bonds, shares and loans.'],
      ['quant', 'Statistical Characteristics of Asset Returns', 'calc', 'Centre, spread, skew and fat tails of a return series, and what each tells an investor.'],
      ['quant', 'Statistical Distributions for Financial Asset Prices and Returns', 'calc', 'Normal and lognormal distributions, z-scores and why prices are modelled as lognormal.'],
      ['quant', 'Estimation and Hypothesis Testing', 'l1-hypothesis-testing', 'Sampling, confidence intervals and testing a claim with a p-value.'],
      ['quant', 'The Return and Risk of a Financial Portfolio', 'l1-two-asset-risk', 'Covariance, correlation and how mixing assets cuts portfolio risk.'],
      ['quant', 'Simulation of Financial Asset Prices and Returns', 'light', 'Monte Carlo simulation and bootstrapping: building many possible futures to price or stress a position.'],
      ['quant', 'Applications of Simple Linear Regression in Finance', 'calc', 'Fitting a line between two variables, reading its slope, fit and standard error, and predicting with it.'],
      ['quant', 'Introduction to Financial Data Science', 'light', 'Kinds of data, cleaning it, and how machine learning finds patterns in it.'],
      ['economics', 'The Firm and Market Structures', 'calc', 'Perfect competition to monopoly: how many sellers there are changes price, output and profit.'],
      ['economics', 'Understanding Business Cycles', 'light', 'Phases of the cycle, what drives them and which indicators lead, lag or move with them.'],
      ['economics', 'Fiscal Policy', 'light', 'Government spending and taxes as tools, their limits, and how deficits and debt matter.'],
      ['economics', 'Monetary Policy', 'light', 'How central banks set rates and money supply, and how that reaches the economy.'],
      ['economics', 'Introduction to Geopolitics', 'light', 'How cooperation, conflict and national power shape markets and investment risk.'],
      ['economics', 'International Trade', 'light', 'Why countries trade, who gains, and what tariffs, quotas and trade blocs do.'],
      ['economics', 'Capital Flows and the FX Market', 'light', 'Who trades currencies and why, exchange-rate regimes, and how capital moves across borders.'],
      ['economics', 'Exchange Rate Calculations', 'l1-fx-cross-rates', 'Cross rates, forward points and the forward premium or discount.'],
      ['corporate', 'Organizational Forms, Corporate Issuer Features, and Ownership', 'light', 'Sole traders to listed companies: liability, taxes, ownership and access to capital.'],
      ['corporate', 'Investors and Other Stakeholders', 'light', 'What shareholders, lenders, staff, customers and governments each want from a company.'],
      ['corporate', 'Corporate Governance: Conflicts, Mechanisms, Risks, and Benefits', 'light', 'Agency conflicts and the boards, rules and votes that keep managers working for owners.'],
      ['corporate', 'Working Capital and Liquidity', 'l1-working-capital', 'The cash conversion cycle and how firms keep enough cash on hand.'],
      ['corporate', 'Capital Investments and Capital Allocation', 'l1-npv-irr', 'Choosing projects with NPV and IRR, and the traps in each.'],
      ['corporate', 'Capital Structure', 'calc|l1-leverage', 'Debt vs equity: the cost of capital, Modigliani-Miller, taxes, distress and target structures.'],
      ['corporate', 'Business Models', 'light', 'How a company makes money: value proposition, pricing, channels and what keeps profits up.'],
      ['fsa', 'Introduction to Financial Statement Analysis', 'light', 'The statements, the notes, the audit report and the steps of an analysis.'],
      ['fsa', 'Analyzing Income Statements', 'calc', 'Revenue and expense recognition, non-recurring items, and basic vs diluted EPS.'],
      ['fsa', 'Analyzing Balance Sheets', 'calc', 'Current vs non-current items, measurement bases, and common-size balance sheets.'],
      ['fsa', 'Analyzing Statements of Cash Flows I', 'l1-cash-flow-indirect', 'Building operating cash flow, including the indirect method.'],
      ['fsa', 'Analyzing Statements of Cash Flows II', 'calc|l1-cash-flow-indirect', 'Free cash flow to the firm and to equity, and cash-flow ratios.'],
      ['fsa', 'Analysis of Inventories', 'l1-inventory', 'FIFO, LIFO and weighted average, and their effect on profit and ratios.'],
      ['fsa', 'Analysis of Long-Term Assets', 'l1-long-lived-assets', 'Capitalising vs expensing, depreciation, impairment and revaluation.'],
      ['fsa', 'Topics in Long-Term Liabilities and Equity', 'calc', 'Leases, pension basics and how they change debt and equity on the balance sheet.'],
      ['fsa', 'Analysis of Income Taxes', 'l1-deferred-tax', 'Deferred tax assets and liabilities from timing differences.'],
      ['fsa', 'Financial Reporting Quality', 'light', 'Spotting aggressive accounting: the spectrum of quality and the warning signs.'],
      ['fsa', 'Financial Analysis Techniques', 'calc', 'Ratios for activity, liquidity, solvency and profit, and the DuPont breakdown of ROE.'],
      ['fsa', 'Introduction to Financial Statement Modeling', 'calc', 'Forecasting revenue, costs and the balance sheet to build a simple model.'],
      ['equity', 'Equity Instrument Features', 'light', 'Common and preference shares: rights, claims, risk and return.'],
      ['equity', 'Equity Jurisdictions, Classes, and the Voting Process', 'light', 'Share classes, voting rights and how listing location shapes shareholder power.'],
      ['equity', 'Equity Issuance and Trading', 'l1-margin|r1-equity-01', 'How shares are issued and traded, orders, and buying on margin.'],
      ['equity', 'Sources of Equity Returns', 'calc', 'Splitting a share return into dividends, earnings growth and change in valuation.'],
      ['equity', 'Introduction to Equity Valuation', 'light', 'Intrinsic value vs price, and the three families of models: present value, multiples and asset-based.'],
      ['equity', 'Discounted Cash Flow (DCF) and Growth Models', 'l1-ddm-multiples', 'Dividend discount and Gordon growth models.'],
      ['equity', 'Relative Value Equity Valuation Approaches', 'l1-ddm-multiples', 'Price multiples and valuing a share against its peers.'],
      ['equity', 'Financial Statement Forecasting in Equity Valuation', 'calc', 'Turning a story about a company into forecast revenue, margins and cash.'],
      ['equity', 'Industry and Competitive Analysis', 'light', 'Industry structure, competitive forces and where an industry sits in its life cycle.'],
      ['equity', 'Company Analysis: Past, Present, and Future', 'light', 'Reading a company’s history and position to judge what comes next.'],
      ['equity', 'Equity Analyst Research Reports', 'light', 'What a good research report contains and how to read one critically.'],
      ['equity', 'The Capital Asset Pricing Model, Market Model, and Other Factor-Based Equity Models', 'l1-capm-sml', 'CAPM, beta and the security market line.'],
      ['fixed-income', 'Fixed-Income Instrument Features', 'light', 'Issuer, maturity, coupon, seniority, covenants and other terms of a bond.'],
      ['fixed-income', 'Fixed-Income Cash Flows and Types', 'light', 'Bullet, amortising, floating, step-up, zero-coupon and convertible cash-flow patterns.'],
      ['fixed-income', 'Fixed-Income Issuance and Trading', 'light', 'How bonds are sold to investors and traded afterwards, and who the players are.'],
      ['fixed-income', 'Fixed-Income Markets for Corporate Issuers', 'light', 'Short-term funding, commercial paper, bank loans and corporate bonds.'],
      ['fixed-income', 'Fixed-Income Markets for Government Issuers', 'light', 'Sovereign, sub-sovereign and agency borrowing and how it is sold.'],
      ['fixed-income', 'Fixed-Income Bond Valuation: Prices and Yields', 'l1-bond-duration', 'Pricing a bond from its yield, and the price-yield relationship.'],
      ['fixed-income', 'Yield and Yield Spread Measures for Fixed-Rate Bonds', 'calc|l1-bond-duration', 'Yield conventions, current yield, and G-, I- and Z-spreads.'],
      ['fixed-income', 'Yield and Yield Spread Measures for Floating-Rate Instruments', 'calc', 'Quoted and discount margins on floaters, and money-market yields.'],
      ['fixed-income', 'The Term Structure of Interest Rates: Spot, Par, and Forward Curves', 'l1-spot-forward-par', 'Bootstrapping spot rates and linking spot, par and forward curves.'],
      ['fixed-income', 'Interest Rate Risk and Return', 'l1-bond-duration', 'Sources of bond return and how horizon and duration balance price and reinvestment risk.'],
      ['fixed-income', 'Yield-Based Bond Duration Measures and Properties', 'l1-bond-duration', 'Macaulay and modified duration and what makes duration rise or fall.'],
      ['fixed-income', 'Yield-Based Bond Convexity and Portfolio Properties', 'l1-bond-duration', 'Convexity and estimating price changes for a bond or a portfolio.'],
      ['fixed-income', 'Curve-Based and Empirical Fixed-Income Risk Measures', 'calc|l1-bond-duration', 'Effective duration and convexity, key rate durations and empirical duration.'],
      ['fixed-income', 'Credit Risk', 'calc', 'Default probability, loss severity, expected loss and credit ratings.'],
      ['fixed-income', 'Credit Analysis for Government Issuers', 'light', 'Judging a sovereign’s ability and willingness to pay.'],
      ['fixed-income', 'Credit Analysis for Corporate Issuers', 'calc', 'The four Cs and leverage and coverage ratios for a company’s debt.'],
      ['fixed-income', 'Fixed-Income Securitization', 'l1-securitization', 'Pooling loans into securities and splitting the cash into tranches.'],
      ['fixed-income', 'Asset-Backed Security (ABS) Instrument and Market Features', 'l1-securitization', 'Credit card, auto loan and other ABS, and their credit support.'],
      ['fixed-income', 'Mortgage-Backed Security (MBS) Instrument and Market Features', 'l1-securitization', 'Mortgage pools, prepayment risk and how MBS share it out.'],
      ['derivatives', 'Derivative Instrument and Derivative Market Features', 'light', 'What a derivative is, exchange-traded vs over-the-counter, and the role of clearing.'],
      ['derivatives', 'Forward Commitment and Contingent Claim Features and Instruments', 'light', 'Forwards, futures and swaps vs options and credit derivatives.'],
      ['derivatives', 'Derivative Benefits, Risks, and Issuer and Investor Uses', 'light', 'Why companies and investors use derivatives, and what can go wrong.'],
      ['derivatives', 'Arbitrage, Replication, and the Cost of Carry in Pricing Derivatives', 'l1-forward-pricing', 'No-arbitrage pricing and the cost of carry.'],
      ['derivatives', 'Pricing and Valuation of Forward Contracts and for an Underlying with Varying Maturities', 'l1-forward-pricing', 'Forward price at the start and a forward’s value during its life.'],
      ['derivatives', 'Pricing and Valuation of Futures Contracts', 'calc|l1-forward-pricing', 'Daily settlement, margin, and why futures and forward prices can differ.'],
      ['derivatives', 'Pricing and Valuation of Interest Rate and Other Swaps', 'calc|l2-valuing-forwards-swaps', 'A swap as a set of forwards, its fixed rate and its value over time.'],
      ['derivatives', 'Pricing and Valuation of Options', 'calc|l1-put-call-parity', 'Intrinsic and time value, moneyness and what drives an option’s price.'],
      ['derivatives', 'Option Replication Using Put–Call Parity', 'l1-put-call-parity', 'Put-call parity and building one position from others.'],
      ['derivatives', 'Valuing a Derivative Using a One-Period Binomial Model', 'calc', 'Pricing an option from an up and a down state with a hedge ratio and risk-neutral odds.'],
      ['alternatives', 'Alternative Investment Features, Methods, and Structures', 'light', 'Direct, co-investing and fund investing, and limited partnership structures.'],
      ['alternatives', 'Alternative Investment Performance and Returns', 'l1-hedge-fund-fees', 'Fees, hurdles, high-water marks and waterfalls, and their effect on investor returns.'],
      ['alternatives', 'Investments in Private Capital: Equity and Debt', 'light', 'Venture, growth and buyout equity, private debt, and how they earn returns.'],
      ['alternatives', 'Real Estate and Infrastructure', 'calc', 'Property and infrastructure types and valuing income property with a cap rate.'],
      ['alternatives', 'Natural Resources', 'light', 'Commodities, farmland and timberland: return sources and risks.'],
      ['alternatives', 'Hedge Funds', 'light|l1-hedge-fund-fees', 'Hedge fund strategies, their risks and how investors access them.'],
      ['alternatives', 'Introduction to Digital Assets', 'light', 'Blockchains, cryptocurrencies, tokens and the risks of investing in them.'],
      ['portfolio', 'Portfolio Risk and Return: Part I', 'l1-two-asset-risk', 'Risk aversion, portfolio variance and the efficient frontier.'],
      ['portfolio', 'Portfolio Risk and Return: Part II', 'l1-capm-sml', 'The capital market line, beta, CAPM and the security market line.'],
      ['portfolio', 'Portfolio Management: An Overview', 'light', 'Why portfolios beat single holdings, the steps of portfolio management, and types of investors.'],
      ['portfolio', 'Basics of Portfolio Planning and Construction', 'light', 'Writing an investment policy statement and turning it into an asset allocation.'],
      ['portfolio', 'The Behavioral Biases of Individuals', 'light|l3-behavioural', 'Belief and emotional biases, and how each one shows up in investment decisions.'],
      ['portfolio', 'Introduction to Risk Management', 'light', 'Risk governance, risk tolerance, and identifying, measuring and changing risk.'],
      ['ethics', 'Ethics and Trust in the Investment Profession', 'light', 'Why ethics matters in finance, and a framework for making ethical decisions.'],
      ['ethics', 'Code of Ethics and Standards of Professional Conduct', 'l1-ethics', 'The Code and the seven Standards in outline.'],
      ['ethics', 'Guidance for Standard I: Professionalism', 'light|l1-ethics', 'Knowledge of the law, independence and objectivity, misrepresentation, misconduct and competence.'],
      ['ethics', 'Guidance for Standard II: Integrity of Capital Markets', 'light|l1-ethics', 'Material nonpublic information and market manipulation.'],
      ['ethics', 'Guidance for Standard III: Duties to Clients', 'light|l1-ethics', 'Loyalty, fair dealing, suitability, performance presentation and confidentiality.'],
      ['ethics', 'Guidance for Standard IV: Duties to Employers', 'light|l1-ethics', 'Loyalty to the employer, outside pay and supervising others.'],
      ['ethics', 'Guidance for Standard V: Investment Analysis, Recommendations, and Actions', 'light|l1-ethics', 'Diligence and a reasonable basis, communicating with clients, and keeping records.'],
      ['ethics', 'Guidance for Standard VI: Conflicts of Interest', 'light|l1-ethics', 'Disclosing conflicts, putting clients first in trades, and referral fees.'],
      ['ethics', 'Guidance for Standard VII: Responsibilities as a CFA Institute Member or CFA Candidate', 'light|l1-ethics', 'Conduct in the program and how to refer to the designation.'],
      ['ethics', 'Application of the Code and Standards: Level I', 'l1-ethics', 'Applying the Standards to short cases.']
    ],
    2: [
      ['quant', 'Basics of Multiple Regression and Underlying Assumptions', 'l2-regression', 'Several explanatory variables at once, and the assumptions behind the model.'],
      ['quant', 'Evaluating Regression Model Fit and Interpreting Model Results', 'l2-regression', 'R-squared, adjusted R-squared, F-tests and reading a regression printout.'],
      ['quant', 'Model Misspecification', 'l2-regression', 'Heteroskedasticity, serial correlation and multicollinearity: spotting and fixing them.'],
      ['quant', 'Extensions of Multiple Regression', 'calc|l2-regression', 'Influential points, dummy variables and logistic regression.'],
      ['quant', 'Time-Series Analysis', 'l2-time-series', 'Trend and autoregressive models, mean reversion, unit roots and seasonality.'],
      ['quant', 'Machine Learning', 'l2-machine-learning', 'Supervised and unsupervised learning, overfitting and model evaluation.'],
      ['quant', 'Big Data Projects', 'l2-machine-learning', 'Steps of a big data project, text data and measuring model performance.'],
      ['economics', 'Currency Exchange Rates: Understanding Equilibrium Value', 'l2-parity-conditions', 'Parity conditions, carry trades and what moves exchange rates.'],
      ['economics', 'Economic Growth', 'l2-growth-accounting', 'Growth accounting, convergence and what drives long-run growth.'],
      ['fsa', 'Intercorporate Investments', 'l2-intercorporate', 'Financial assets, associates, joint ventures and business combinations.'],
      ['fsa', 'Employee Compensation: Post-Employment and Share-Based', 'l2-pensions+l2-share-pay-banks', 'Defined benefit pensions and share-based pay.'],
      ['fsa', 'Multinational Operations', 'l2-fx-translation', 'Current rate and temporal methods of currency translation.'],
      ['fsa', 'Analysis of Financial Institutions', 'l2-share-pay-banks', 'CAMELS and the capital, asset quality and liquidity of banks.'],
      ['fsa', 'Evaluating Quality of Financial Reports', 'light', 'A step-by-step check of reporting quality and the models that flag manipulation.'],
      ['fsa', 'Integration of Financial Statement Analysis Techniques', 'calc', 'A full case: DuPont, segment analysis, accruals and adjusting for off-balance-sheet items.'],
      ['corporate', 'Analysis of Dividends and Share Repurchases', 'l2-dividends-buybacks', 'Dividend policy, buybacks and their effect on EPS and book value.'],
      ['corporate', 'Environmental, Social, and Governance (ESG) Considerations in Investment Analysis', 'light', 'Finding the ESG factors that matter for a company and building them into valuation.'],
      ['corporate', 'Cost of Capital: Advanced Topics', 'l2-cost-of-capital', 'Levering and unlevering beta, country risk and the cost of capital.'],
      ['corporate', 'Corporate Restructuring', 'calc', 'Investment, divestment and restructuring actions and how to value them.'],
      ['equity', 'Equity Valuation: Applications and Processes', 'light', 'The valuation process and choosing a model that fits the company.'],
      ['equity', 'Discounted Dividend Valuation', 'calc|l2-fcff-fcfe', 'Gordon growth, two-stage and H-models, and the value of growth opportunities.'],
      ['equity', 'Free Cash Flow Valuation', 'l2-fcff-fcfe', 'Forecasting and discounting FCFF and FCFE.'],
      ['equity', 'Market-Based Valuation: Price and Enterprise Value Multiples', 'calc', 'P/E, P/B, P/S, EV/EBITDA, justified multiples and comparables.'],
      ['equity', 'Residual Income Valuation', 'l2-residual-income', 'Residual income, its link to book value and choosing a model.'],
      ['equity', 'Private Company Valuation', 'l2-private-company', 'Normalised earnings, build-up discount rates and discounts for control and marketability.'],
      ['fixed-income', 'The Term Structure and Interest Rate Dynamics', 'calc|l1-spot-forward-par', 'Forward rates, riding the curve, swap spreads and theories of the yield curve.'],
      ['fixed-income', 'The Arbitrage-Free Valuation Framework', 'l2-rate-tree-callable', 'Binomial interest rate trees and arbitrage-free bond values.'],
      ['fixed-income', 'Valuation and Analysis of Bonds with Embedded Options', 'l2-rate-tree-callable', 'Callable and putable bonds, OAS and effective duration.'],
      ['fixed-income', 'Credit Analysis Models', 'l2-credit-cds', 'Expected loss, credit valuation adjustment and credit spreads.'],
      ['fixed-income', 'Credit Default Swaps', 'l2-credit-cds', 'How a CDS works, its pricing and uses.'],
      ['derivatives', 'Pricing and Valuation of Forward Commitments', 'l2-valuing-forwards-swaps', 'Forwards, futures and swaps priced at the start and valued mid-life.'],
      ['derivatives', 'Valuation of Contingent Claims', 'l2-option-valuation', 'Binomial and Black-Scholes-Merton option values and the Greeks.'],
      ['alternatives', 'Introduction to Commodities and Commodity Derivatives', 'l2-commodities', 'Commodity futures, contango and backwardation, and roll yield.'],
      ['alternatives', 'Overview of Types of Real Estate Investment', 'l2-real-estate', 'Property types and valuing property with income and cost approaches.'],
      ['alternatives', 'Investments in Real Estate through Publicly Traded Securities', 'l2-real-estate', 'REITs, NAV, FFO and AFFO.'],
      ['alternatives', 'Hedge Fund Strategies', 'light', 'Equity, event-driven, relative value, macro and multi-manager strategies, and their risks.'],
      ['portfolio', 'Economics and Investment Markets', 'light', 'How growth, inflation and the business cycle drive bond yields, equity values and property.'],
      ['portfolio', 'Analysis of Active Portfolio Management', 'l2-active-management', 'Information ratio, the fundamental law and the best level of active risk.'],
      ['portfolio', 'Exchange-Traded Funds: Mechanics and Applications', 'calc', 'Creation and redemption, tracking error, premiums and discounts, and costs of holding an ETF.'],
      ['portfolio', 'Using Multifactor Models', 'calc', 'Macro, fundamental and statistical factor models and using them for risk and return.'],
      ['portfolio', 'Measuring and Managing Market Risk', 'calc', 'Value at risk, expected shortfall, stress tests and sensitivity measures.'],
      ['portfolio', 'Backtesting and Simulation', 'l2-backtesting', 'Backtesting a strategy and the biases that make it look better than it is.'],
      ['ethics', 'Code of Ethics and Standards of Professional Conduct', 'l2-ethics-vignettes', 'The Code and the seven Standards.'],
      ['ethics', 'Guidance for Standard I: Professionalism', 'r1-ethics-03+l2-ethics-vignettes', 'Same guidance as Level I, tested in longer vignettes.'],
      ['ethics', 'Guidance for Standard II: Integrity of Capital Markets', 'r1-ethics-04+l2-ethics-vignettes', 'Same guidance as Level I, tested in longer vignettes.'],
      ['ethics', 'Guidance for Standard III: Duties to Clients', 'r1-ethics-05+l2-ethics-vignettes', 'Same guidance as Level I, tested in longer vignettes.'],
      ['ethics', 'Guidance for Standard IV: Duties to Employers', 'r1-ethics-06+l2-ethics-vignettes', 'Same guidance as Level I, tested in longer vignettes.'],
      ['ethics', 'Guidance for Standard V: Investment Analysis, Recommendations, and Actions', 'r1-ethics-07+l2-ethics-vignettes', 'Same guidance as Level I, tested in longer vignettes.'],
      ['ethics', 'Guidance for Standard VI: Conflicts of Interest', 'r1-ethics-08+l2-ethics-vignettes', 'Same guidance as Level I, tested in longer vignettes.'],
      ['ethics', 'Guidance for Standard VII: Responsibilities as a CFA Institute Member or CFA Candidate', 'r1-ethics-09+l2-ethics-vignettes', 'Same guidance as Level I, tested in longer vignettes.'],
      ['ethics', 'Application of the Code and Standards: Level II', 'l2-ethics-vignettes', 'Applying the Standards inside item-set vignettes.']
    ],
    3: [
      ['l3-aa', 'Capital Market Expectations, Part 1: Framework and Macro Considerations', 'l3-cme', 'A framework for forecasts and the macro picture behind them.'],
      ['l3-aa', 'Capital Market Expectations, Part 2: Forecasting Asset Class Returns', 'l3-cme', 'Forecasting returns for cash, bonds, equities, property and currencies.'],
      ['l3-aa', 'Overview of Asset Allocation', 'l3-asset-allocation', 'Asset-only, liability-relative and goals-based approaches.'],
      ['l3-aa', 'Principles of Asset Allocation', 'l3-asset-allocation', 'Mean-variance optimisation, its problems and the fixes.'],
      ['l3-aa', 'Asset Allocation with Real-World Constraints', 'calc|l3-asset-allocation', 'Size, liquidity, time horizon, regulation and taxes in the allocation.'],
      ['l3-pc', 'Overview of Equity Portfolio Management', 'light|l3-equity-strategies', 'Roles of equities, segments, income and costs, and passive vs active.'],
      ['l3-pc', 'Overview of Fixed-Income Portfolio Management', 'light|l3-immunisation', 'Roles of bonds, mandates, liquidity, and sources of fixed-income return.'],
      ['l3-pc', 'Asset Allocation to Alternative Investments', 'light', 'What alternatives add, how much to hold, and liquidity planning for private funds.'],
      ['l3-pc', 'An Overview of Private Wealth Management', 'l3-ips', 'Individual clients, their goals and constraints, and the IPS.'],
      ['l3-pc', 'Portfolio Management for Institutional Investors', 'light', 'Pensions, sovereign funds, endowments, insurers and banks: objectives and constraints.'],
      ['l3-pc', 'Trading Costs and Electronic Markets', 'l3-trading-costs', 'Implementation shortfall, VWAP and electronic trading.'],
      ['l3-pc', 'Case Study in Portfolio Management: Institutional (SWF)', 'light', 'Setting objectives and an allocation for a sovereign wealth fund.'],
      ['l3-pm', 'Portfolio Performance Evaluation', 'l3-attribution', 'Attribution, appraisal measures and benchmarks.'],
      ['l3-pm', 'Investment Manager Selection', 'light', 'Screening, due diligence and fee structures when hiring a manager.'],
      ['l3-pm', 'Overview of the Global Investment Performance Standards', 'l3-ethics-gips', 'Who complies with GIPS, composites and presenting performance.'],
      ['l3-drm', 'Options Strategies', 'l3-option-strategies', 'Covered calls, protective puts, spreads, straddles and collars.'],
      ['l3-drm', 'Swaps, Forwards, and Futures Strategies', 'l3-overlay-derivatives', 'Changing duration, beta and allocation with derivatives.'],
      ['l3-drm', 'Currency Management: An Introduction', 'l3-currency-management', 'Hedging ratios, currency overlays and the tools to manage currency risk.'],
      ['ethics', 'Code of Ethics and Standards of Professional Conduct', 'l3-ethics-gips', 'The Code and the seven Standards.'],
      ['ethics', 'Guidance for Standard I: Professionalism', 'r1-ethics-03+l3-ethics-gips', 'Same guidance as Level I, applied to Level III cases.'],
      ['ethics', 'Guidance for Standard II: Integrity of Capital Markets', 'r1-ethics-04+l3-ethics-gips', 'Same guidance as Level I, applied to Level III cases.'],
      ['ethics', 'Guidance for Standard III: Duties to Clients', 'r1-ethics-05+l3-ethics-gips', 'Same guidance as Level I, applied to Level III cases.'],
      ['ethics', 'Guidance for Standard IV: Duties to Employers', 'r1-ethics-06+l3-ethics-gips', 'Same guidance as Level I, applied to Level III cases.'],
      ['ethics', 'Guidance for Standard V: Investment Analysis, Recommendations, and Actions', 'r1-ethics-07+l3-ethics-gips', 'Same guidance as Level I, applied to Level III cases.'],
      ['ethics', 'Guidance for Standard VI: Conflicts of Interest', 'r1-ethics-08+l3-ethics-gips', 'Same guidance as Level I, applied to Level III cases.'],
      ['ethics', 'Guidance for Standard VII: Responsibilities as a CFA Institute Member or CFA Candidate', 'r1-ethics-09+l3-ethics-gips', 'Same guidance as Level I, applied to Level III cases.'],
      ['ethics', 'Application of the Code and Standards: Level III', 'l3-ethics-gips', 'Applying the Standards to portfolio-management cases.'],
      ['ethics', 'Asset Manager Code of Professional Conduct', 'light', 'The voluntary code for asset management firms and what it asks of them.'],
      ['pw-pm', 'Index-Based Equity Strategies', 'l3-equity-strategies', 'Building and running an index fund, and the choices it involves.'],
      ['pw-pm', 'Active Equity Investing: Strategies', 'l3-equity-strategies', 'Fundamental and quantitative active approaches and their styles.'],
      ['pw-pm', 'Active Equity Investing: Portfolio Construction', 'calc|l3-equity-strategies', 'Active weights, active share and active risk, and sizing positions.'],
      ['pw-pm', 'Liability-Driven and Index-Based Strategies', 'l3-immunisation', 'Immunisation, cash-flow matching and liability-driven investing.'],
      ['pw-pm', 'Yield Curve Strategies', 'l3-yield-curve-strategies', 'Positioning for a steeper, flatter or more curved yield curve.'],
      ['pw-pm', 'Fixed-Income Active Management: Credit Strategies', 'l3-credit-strategies', 'Spread measures, credit cycles and credit portfolio positioning.'],
      ['pw-pm', 'Trade Strategy and Execution', 'l3-trading-costs', 'Choosing how to trade and measuring how well it went.'],
      ['pw-pm', 'Case Study in Portfolio Management: Institutional (Endowment)', 'light', 'Spending rules, objectives and allocation for a university endowment.'],
      ['pw-pmk', 'Private Investments and Structures', 'l3-private-structures', 'Fund structures, fees and how private market returns are measured.'],
      ['pw-pmk', 'General Partner and Investor Perspectives and the Investment Process', 'light|l3-private-structures', 'How managers raise, invest and exit a fund, and how investors choose and monitor them.'],
      ['pw-pmk', 'Private Equity', 'l3-buyouts', 'Venture to buyout, value creation and the leveraged buyout model.'],
      ['pw-pmk', 'Private Debt', 'l3-private-debt', 'Direct lending, mezzanine and other private credit.'],
      ['pw-pmk', 'Private Special Situations', 'l3-private-debt', 'Distressed debt, turnarounds and other special situations.'],
      ['pw-pmk', 'Private Real Estate Investments', 'l3-real-assets', 'Core to opportunistic real estate and how it is valued.'],
      ['pw-pmk', 'Infrastructure', 'l3-real-assets', 'Brownfield and greenfield infrastructure, contracts and returns.'],
      ['pw-pw', 'The Private Wealth Management Industry', 'light', 'Who serves wealthy clients, how firms are organised and how advisers are paid.'],
      ['pw-pw', 'Working With the Wealthy', 'light|l3-behavioural', 'Understanding a wealthy client’s goals, family and behaviour.'],
      ['pw-pw', 'Wealth Planning', 'light|l3-taxes-concentrated', 'Taxes, retirement, education and the family balance sheet.'],
      ['pw-pw', 'Investment Planning', 'light|l3-ips', 'Goals-based investing, the IPS and the portfolio that follows.'],
      ['pw-pw', 'Preserving the Wealth', 'l3-taxes-concentrated', 'Concentrated positions, insurance and protecting wealth from risk.'],
      ['pw-pw', 'Advising the Wealthy', 'light', 'Reporting, reviews, rebalancing and keeping the relationship working.'],
      ['pw-pw', 'Transferring the Wealth', 'light', 'Estate planning, gifts, trusts and passing wealth to the next generation.']
    ]
  };

  const READINGS = [];
  const slug = { quant: 'quant', economics: 'econ', corporate: 'corp', fsa: 'fsa', equity: 'equity', 'fixed-income': 'fi', derivatives: 'deriv', alternatives: 'alt', portfolio: 'port', ethics: 'ethics',
    'l3-aa': 'aa', 'l3-pc': 'pc', 'l3-pm': 'perf', 'l3-drm': 'drm', 'pw-pm': 'pwpm', 'pw-pmk': 'pwpmk', 'pw-pw': 'pwpw' };
  [1, 2, 3].forEach(level => {
    const count = {};
    R[level].forEach(([area, title, how, gist]) => {
      count[area] = (count[area] || 0) + 1;
      const n = count[area];
      const id = 'r' + level + '-' + slug[area] + '-' + String(n).padStart(2, '0');
      const [main, rel] = how.split('|');
      const own = main === 'calc' || main === 'light';
      const areaName = AREAS[level].find(a => a[0] === area)[1];
      READINGS.push({
        id, level, area, areaName, n, title, gist,
        subject: level === 3 ? L3SUBJ[area] : area,
        pathway: PATHWAY[area] || null,
        page: own ? 'own' : 'topic',
        kind: own ? main : null,
        covers: own ? [] : main.split('+'),
        related: rel ? rel.split('+') : []
      });
    });
  });
  window.READINGS = READINGS;
  window.READING_AREAS = AREAS;
  /* Level I ethics standard pages are referred to from Levels II and III by their Level I ids */
})();
