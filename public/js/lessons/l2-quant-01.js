/* Level II Quantitative Methods, Learning Module 1: Basics of Multiple Regression and Underlying Assumptions.
   Original teaching text written for this site. */
LESSON('r2-quant-01', {
  minutes: 105,
  why: 'Almost nothing in investing has a single cause. A fund’s return depends on the market, on the size of the companies it owns and on credit conditions, all at once. Multiple regression is the tool that separates those influences and puts a number on each. This chapter teaches you to build such a model, read its coefficients correctly, and check with plots whether the assumptions behind it hold. The next three chapters (model fit, misspecification and extensions) all start from what you learn here.',
  before: ['r1-quant-07', 'r1-quant-10'],
  outcomes: [
    'Describe the kinds of investment problem that multiple regression helps with, and the steps an analyst follows from question to usable model',
    'Set up a multiple linear regression model and explain how the dependent variable is related to several independent variables and an error term',
    'Interpret the estimated intercept and partial slope coefficients, including their units and what is being held constant',
    'Explain the assumptions behind a multiple linear regression and what goes wrong when each one fails',
    'Read scatterplots, residual plots and normal Q-Q plots to spot possible violations of the assumptions and outliers'
  ],
  sections: [
    { id: 'why-several', h: 'From one explanation to several', los: [0, 1], blocks: [
      { p: 'At Level I you fitted a straight line between two variables. One variable, Y, was the thing you wanted to explain. The other, X, was the thing doing the explaining. The line gave you an intercept, a slope and a set of misses called residuals. That is **simple linear regression**: simple because there is only one X.' },
      { p: 'The trouble is that most things worth explaining have several causes at once. Suppose a fund returned 4% last month. The stock market rose, small companies beat large ones, and credit spreads narrowed. Which of these helped the fund, and by how much? A model with one X can only credit one of them, and it will quietly give that one the credit for the others too.' },
      { eg: 'Think of a restaurant bill shared by a table. If you know only the total and that one guest had the steak, you might blame the whole bill on steak. List the drinks, the starters and the desserts as well, and each item gets its own fair price. Multiple regression itemises the bill.' },
      { p: '**Multiple linear regression** keeps the same idea as the simple version but allows two or more explanatory variables in one equation. Each gets its own slope, and each slope is worked out while allowing for the presence of the others. That last phrase is the heart of this whole chapter.' },
      { def: ['Multiple linear regression', 'A model that explains one dependent variable as an intercept plus a weighted sum of two or more independent variables plus an error term. The weights are the slope coefficients.'] },
      { h3: 'The running example' },
      { p: 'We follow one invented case from start to finish. An analyst at Tidewell Advisers is reviewing the Harbourne Equity Fund. The question is plain: what drives this fund’s monthly return, and is there anything left over that looks like skill? The analyst has three candidate drivers, each recorded every month.' },
      { table: { caption: 'The variables in the Harbourne study (all monthly)', head: ['Name', 'What it measures', 'Unit'], rows: [
        ['FUND', 'Fund return minus the risk-free rate', '%'],
        ['MKT', 'Broad stock market return minus the risk-free rate', '%'],
        ['SIZE', 'Return on small companies minus return on large companies', '%'],
        ['SPREAD', 'Change in the corporate credit spread over the month', 'Percentage points']
      ] } },
      { p: 'Read SPREAD with care, because its unit is different. A value of 0.20 means credit spreads widened by 0.20 percentage points, which is 20 basis points. Wider spreads usually mean investors are more worried, so we expect the fund to do worse when SPREAD is positive.' },
      { trap: '"Multiple" regression means several X variables, not several Y variables. There is always exactly one dependent variable in the models of this chapter.' },
      { key: 'Multiple regression explains one variable with several others at once, giving each its own slope while allowing for the rest.' }
    ] },

    { id: 'uses', h: 'What investors use multiple regression for', los: [0], blocks: [
      { p: 'There are three broad jobs. They use the same arithmetic, but they ask different questions of the output, so it helps to know which job you are doing before you start.' },
      { list: [
        '**Explaining relationships.** You want to know which factors move a variable and by how much. Example: how sensitive is a bank’s share price to interest rates once the general market move has been allowed for?',
        '**Testing a theory or a claim.** You have an idea and want evidence. Example: a manager claims to add value beyond market exposure. Or a researcher claims that companies with stronger governance trade on higher multiples, even after allowing for size and profitability.',
        '**Forecasting.** You want a number for a case you have not yet seen. Example: predict next quarter’s sales for a retailer from store count, consumer confidence and advertising spend.'
      ] },
      { table: { caption: 'Typical investment problems set up as regressions', head: ['Problem', 'Dependent variable', 'Possible independent variables', 'Main job'], rows: [
        ['What drives a fund’s return?', 'Fund excess return', 'Market, size and credit factors', 'Explaining'],
        ['Does a manager add value?', 'Fund excess return', 'The style factors the fund could copy cheaply', 'Testing'],
        ['Is a share cheap for its quality?', 'Price-to-book ratio', 'Return on equity, growth, leverage', 'Explaining and forecasting'],
        ['How wide should a bond’s spread be?', 'Credit spread', 'Leverage, interest cover, maturity', 'Forecasting'],
        ['What will sales be?', 'Quarterly sales', 'Income growth, prices, store count', 'Forecasting']
      ] } },
      { h3: 'What kind of dependent variable?' },
      { p: 'The models in this chapter need a **continuous** dependent variable: one that can take any value along a scale, such as a return, a spread or a level of sales. Some questions do not look like that. Will this company default or not? Will this bid succeed or not? The answer is one of two categories, usually coded 1 and 0.' },
      { p: 'A yes-or-no dependent variable calls for a different tool, **logistic regression**, which models the probability of the event. It is taught in the chapter on extensions. For now, remember that the first question in any regression project is about the dependent variable, because it decides which family of model you use.' },
      { trap: 'The rule concerns the DEPENDENT variable. An independent variable may well be a yes-or-no indicator (called a dummy variable) in an ordinary multiple regression. Only a categorical Y sends you to logistic regression.' },
      { h3: 'What regression cannot do for you' },
      { p: 'A regression measures how variables move together. It cannot prove that one causes another. Umbrella sales and traffic accidents both rise on wet days, and a regression of one on the other would look impressive, yet banning umbrellas would save nobody. The case for cause has to come from economic reasoning.' },
      { p: 'It also cannot rescue a model built by trawling. If you try a hundred random variables, about five will look significant at the 5% level by pure luck. This is **data mining** in the bad sense. The defence is to choose variables because there is a reason for them, and then to check the model on data that was not used to build it.' },
      { key: 'Regression is used to explain, to test and to forecast; a continuous dependent variable suits multiple linear regression, a yes-or-no one needs logistic regression.' }
    ] },

    { id: 'process', h: 'The regression process, step by step', los: [0], blocks: [
      { p: 'Running a regression takes a computer a fraction of a second. The skill lies in what comes before and after. Good analysts follow a loop: propose a model, estimate it, check it, improve it, and only then use it.' },
      { fig: { type: 'flow', title: 'The regression process, from question to use', steps: [['Pick the dependent variable', 'Continuous: go on. Yes or no: use logistic regression'], ['Choose the drivers', 'Each needs an economic reason'], ['Estimate the model', 'Software finds the coefficients'], ['Check the residuals', 'Do the assumptions look reasonable? If not, fix the model and estimate again'], ['Judge the fit', 'Is it significant? Is it better than the alternatives?'], ['Use it', 'Explain, test or forecast, then keep checking on new data']] } },
      { h3: 'Before estimation' },
      { list: [
        '**State the question.** "What drives Harbourne’s monthly excess return?" is a question you can model. "Is Harbourne any good?" is not, until you say what good means.',
        '**Choose the dependent variable** and confirm that it is continuous. Fund excess return is.',
        '**Choose the independent variables** using theory and common sense. The fund buys shares, so the market matters. It is known to own smaller companies, so the size factor matters. Many of its holdings borrow heavily, so credit conditions may matter.',
        '**Gather and clean the data.** Match the dates, match the units, look for typing errors and missing values. Plot every variable once before you do anything clever.'
      ] },
      { h3: 'Estimation and checking' },
      { p: 'Next, estimate the model. Software returns an intercept, a slope for each independent variable and a residual for each observation. The tempting move is to look straight at the significance of the slopes. Resist it. Those significance tests are only as trustworthy as the assumptions behind them, and the residuals tell you whether the assumptions look reasonable.' },
      { p: 'If the residual checks reveal a problem, go back. You may need another variable, a transformed variable, a corrected data point or an adjusted method of calculating standard errors. Then estimate again and check again.' },
      { h3: 'After the checks' },
      { p: 'Once the residuals look clean, ask how well the model fits: does the set of variables as a whole explain a meaningful share of the variation in Y, and do simpler or richer versions do better? Those tools (adjusted R-squared, information criteria and the F-test) belong to the next chapter. If the model passes, use it. If it later sees new data and performs badly, the loop starts again.' },
      { tip: 'If a question asks what to do straight after estimating a model, the safe answer is to examine the residuals for violations of the assumptions, before leaning on t-statistics or using the model to forecast.' },
      { eg: 'It is like testing a new recipe. You cook it (estimate), taste it (check), adjust the salt (improve), cook again, and only then serve it to guests (use). Nobody sensible serves the first attempt untasted.' },
      { key: 'Question, variables, estimate, check residuals, judge fit, use: and loop back whenever a check fails.' }
    ] },

    { id: 'variables', h: 'Dependent and independent variables', los: [1], blocks: [
      { p: 'Exam questions switch freely between different names for the same two roles, so learn them as sets. The variable being explained is Y. The variables doing the explaining are the Xs.' },
      { table: { caption: 'Two roles, many names', head: ['Role', 'Symbol', 'Other names'], rows: [
        ['Dependent variable', '`Y`', 'Explained variable, response variable, left-hand-side variable'],
        ['Independent variables', '`X_1`, `X_2` and so on', 'Explanatory variables, regressors, predictors, factors, right-hand-side variables']
      ] } },
      { p: 'The word "independent" causes confusion. It does not mean that the X variables are unrelated to each other. In our example MKT and SPREAD are clearly related: when markets fall, credit spreads tend to widen. "Independent" only marks their role: they are taken as given, and Y depends on them.' },
      { h3: 'Three shapes of data' },
      { list: [
        '**Time-series data** follow one subject through time: Harbourne’s return in each of 60 months.',
        '**Cross-sectional data** look at many subjects at one time: the price-to-book ratios of 200 companies at the end of last year.',
        '**Panel data** combine both: 200 companies, each followed for ten years.'
      ] },
      { p: 'The shape matters because it tells you which problem to fear. In time series, one month’s error often resembles the last month’s. In cross-sections, large companies often have bigger errors than small ones. We will meet both problems when we reach the assumptions.' },
      { h3: 'Choosing sensible variables' },
      { list: [
        '**Relevant.** There should be a reason for the variable to matter. Leaving out a variable that truly matters can distort all the slopes that remain.',
        '**Not redundant.** Two versions of the same thing, such as two broad stock indices, add nothing but confusion.',
        '**Few.** Prefer the smallest set that does the job. This is called **parsimony**. Every extra variable uses up information and makes it easier to fit noise.',
        '**Available in time.** For forecasting, each X must be known, or itself forecast, at the moment you need the prediction.'
      ] },
      { trap: 'An explanatory model and a forecasting model are not the same. The Harbourne model links this month’s fund return to this month’s market return. That is fine for explaining. To forecast next month’s fund return with it, you must first supply a forecast of next month’s market return.' },
      { key: 'One dependent variable is explained by several independent variables; "independent" names their role and does not mean they are unrelated to one another.' }
    ] },

    { id: 'model-equation', h: 'Writing down the model', los: [1], blocks: [
      { p: 'In words, the model says this: each observation of Y equals a fixed starting level, plus a contribution from each X, plus a leftover that the Xs cannot explain. Written in symbols, with k independent variables, it looks like this.' },
      { formula: 'Y_i = b_0 + b_1 X_(1i) + b_2 X_(2i) + ... + b_k X_(ki) + ε_i', name: 'The multiple linear regression model', vars: [['Y_i', 'dependent variable for observation i'], ['b_0', 'intercept'], ['b_k', 'partial slope coefficient on the kth independent variable'], ['X_(ki)', 'value of the kth independent variable for observation i'], ['ε_i', 'error term for observation i'], ['i', 'observation number, from 1 to n']] },
      { p: 'The two numbers to keep apart are n and k. **n** is the number of observations: the rows in your data. **k** is the number of independent variables: the X columns. The intercept is not counted in k. So a model with k independent variables has `k + 1` coefficients to estimate: k slopes and one intercept.' },
      { p: 'For the Harbourne study, the observations are months, so the model with three drivers is written as follows. Here `k = 3`, and there are four coefficients.' },
      { formula: 'FUND_t = b_0 + b_1 MKT_t + b_2 SIZE_t + b_3 SPREAD_t + ε_t', name: 'The Harbourne model', vars: [['FUND_t', 'fund excess return in month t'], ['MKT_t', 'market excess return in month t'], ['SIZE_t', 'small minus large company return in month t'], ['SPREAD_t', 'change in the credit spread in month t']] },
      { h3: 'The true model and the estimated model' },
      { p: 'The equation above describes the **population**: the true relationship, which nobody ever sees. What we have is a **sample**, and from it we calculate estimates. Statisticians often mark an estimate with a hat. The estimated equation gives a **fitted value** (or predicted value) of Y for each observation, and it has no error term, because the best guess for the leftover is zero.' },
      { formula: 'Fitted Y_i = b_0 + b_1 X_(1i) + b_2 X_(2i) + ... + b_k X_(ki)', tex: '\\hat{Y}_i = \\hat{b}_0 + \\hat{b}_1 X_{1i} + \\hat{b}_2 X_{2i} + \\cdots + \\hat{b}_k X_{ki}', name: 'The estimated regression equation', vars: [['Fitted value', 'the model’s prediction for observation i, written with a hat over Y'], ['Estimates', 'the coefficients with hats, calculated from the sample']] },
      { p: 'The gap between the actual Y and the fitted Y is the **residual**. It is our visible stand-in for the invisible error.' },
      { formula: 'e_i = Y_i − Fitted Y_i', tex: 'e_i = Y_i - \\hat{Y}_i', name: 'Residual', vars: [['e_i', 'residual for observation i'], ['Y_i', 'actual value']], where: 'A positive residual means the actual value came in above the model’s prediction.' },
      { table: { caption: 'Error and residual are not the same thing', head: ['', 'Error term', 'Residual'], rows: [
        ['Belongs to', 'The true, unseen population model', 'The model estimated from a sample'],
        ['Can you observe it?', 'No', 'Yes, by subtraction'],
        ['Used for', 'Stating the assumptions', 'Checking whether the assumptions look reasonable']
      ] } },
      { eg: 'You throw darts at a target drawn on a wall, then someone removes the target. The true miss is the distance from the real bullseye. All you can do now is estimate the bullseye from the cluster of holes and measure from there. True miss is the error; measured miss is the residual.' },
      { h3: 'What lives in the error term?' },
      { p: 'Everything that affects Y and is not in the model: drivers we left out because they are small or unmeasurable, plain randomness, and mistakes in measuring Y. We do not mind that the error exists. We mind only if it has a pattern, because a pattern means the model has missed something it could have used.' },
      { h3: 'Degrees of freedom' },
      { p: 'Each coefficient you estimate uses up one piece of information from the data. What remains is the **degrees of freedom**, and it appears in almost every later formula.' },
      { formula: 'df = n − k − 1', name: 'Residual degrees of freedom', vars: [['n', 'number of observations'], ['k', 'number of independent variables, not counting the intercept']], where: 'With 60 months and 3 independent variables, `df = 60 − 3 − 1 = 56`.' },
      { trap: 'Count the independent variables, not the coefficients. If a printout lists an intercept and three slopes, k is 3, not 4. Using 4 gives 55 degrees of freedom instead of 56 and the wrong row of the t-table.' },
      { key: 'Y equals an intercept, plus a slope times each X, plus an error; residuals are the errors we can see, and degrees of freedom are `n − k − 1`.' }
    ] },

    { id: 'least-squares', h: 'Least squares: how the coefficients are chosen', los: [1, 2], blocks: [
      { p: 'How does software choose the coefficients? It tries to make the residuals small. But positive and negative residuals cancel if you simply add them, so it squares each one first. **Ordinary least squares (OLS)** picks the intercept and slopes that make the sum of the squared residuals as small as possible. No other set of numbers does better on that measure.' },
      { formula: 'SSE = Σ_(i=1)^n e_i^2', name: 'Sum of squared errors, the quantity that least squares minimises', vars: [['e_i', 'residual for observation i'], ['n', 'number of observations']], where: 'Also called the residual sum of squares.' },
      { p: 'With one X the result is a line through a cloud of points. With two Xs, picture a room: MKT runs along one wall, SPREAD along the other, and FUND is the height. The observations hang in the air, and least squares tilts a flat sheet, a **plane**, until the squared vertical gaps are as small as possible. With more Xs we cannot draw it, but the arithmetic is the same.' },
      { h3: 'A sample small enough to do by hand' },
      { p: 'To see everything happen, take only the first eight months of the Harbourne record and only two drivers, MKT and SPREAD. Eight observations are far too few for real work. They are perfect for learning.' },
      { table: { caption: 'Eight months of data', head: ['Month', 'FUND (%)', 'MKT (%)', 'SPREAD (points)'], rows: [
        ['1', '−5.9', '−4.0', '0.4'],
        ['2', '4.0', '4.0', '0.0'],
        ['3', '3.4', '2.0', '−0.2'],
        ['4', '4.4', '3.0', '0.0'],
        ['5', '1.0', '0.0', '−0.3'],
        ['6', '−4.6', '−4.0', '0.3'],
        ['7', '1.0', '1.0', '0.2'],
        ['8', '7.9', '6.0', '−0.4'],
        ['Mean', '1.4', '1.0', '0.0']
      ] } },
      { p: 'Fed into software, these eight rows give an intercept of 0.30, a slope on MKT of 1.10 and a slope on SPREAD of −3.00. In the exam the coefficients are always given to you. Still, it is worth seeing once that no magic is involved, so here is where they come from.' },
      { worked: { title: 'Worked example: finding the coefficients by hand (for understanding, not for the exam)', setup: 'Measure every value as a distance from its own mean. Then multiply those distances together and add up over the eight months. That gives five sums.',
        steps: [
          'MKT with itself: `25 + 9 + 1 + 4 + 1 + 25 + 0 + 25 = 90`',
          'SPREAD with itself: `0.16 + 0 + 0.04 + 0 + 0.09 + 0.09 + 0.04 + 0.16 = 0.58`',
          'MKT with SPREAD: `−2.0 + 0 − 0.2 + 0 + 0.3 − 1.5 + 0 − 2.0 = −5.4`',
          'MKT with FUND: `36.5 + 7.8 + 2.0 + 6.0 + 0.4 + 30.0 + 0 + 32.5 = 115.2`',
          'SPREAD with FUND: `−2.92 + 0 − 0.40 + 0 + 0.12 − 1.80 − 0.08 − 2.60 = −7.68`',
          'Least squares requires two conditions to hold together: `90 b_1 − 5.4 b_2 = 115.2` and `−5.4 b_1 + 0.58 b_2 = −7.68`',
          'Solve the pair. The common denominator is `90 × 0.58 − 5.4^2 = 23.04`',
          'Slope on MKT: `b_1 = (115.2 × 0.58 − 5.4 × 7.68) ÷ 23.04 = 25.344 ÷ 23.04 = **1.10**`',
          'Slope on SPREAD: `b_2 = (90 × (−7.68) + 5.4 × 115.2) ÷ 23.04 = −69.12 ÷ 23.04 = **−3.00**`',
          'The plane passes through the point of means, so `b_0 = 1.4 − 1.10 × 1.0 − (−3.00) × 0.0 = **0.30**`'
        ],
        answer: 'The estimated equation is: `Fitted FUND = 0.30 + 1.10 × MKT − 3.00 × SPREAD`. Notice that both slopes were solved together. Each one depends on how MKT and SPREAD move with each other (the −5.4), which is why adding or dropping a variable changes the slopes of the others.' } },
      { h3: 'Fitted values and residuals, line by line' },
      { p: 'Put each month’s MKT and SPREAD into the equation to get the fitted return. Month 1: `0.30 + 1.10 × (−4.0) − 3.00 × 0.4 = −5.3`. The fund actually returned −5.9, so the residual is `−5.9 − (−5.3) = −0.6`. The fund did 0.6 percentage points worse than the model expected in that month.' },
      { table: { caption: 'Fitted values, residuals and squared residuals', head: ['Month', 'Actual', 'Fitted', 'Residual', 'Squared'], rows: [
        ['1', '−5.9', '−5.3', '−0.6', '0.36'],
        ['2', '4.0', '4.7', '−0.7', '0.49'],
        ['3', '3.4', '3.1', '0.3', '0.09'],
        ['4', '4.4', '3.6', '0.8', '0.64'],
        ['5', '1.0', '1.2', '−0.2', '0.04'],
        ['6', '−4.6', '−5.0', '0.4', '0.16'],
        ['7', '1.0', '0.8', '0.2', '0.04'],
        ['8', '7.9', '8.1', '−0.2', '0.04'],
        ['Sum', '', '', '0.0', '1.86']
      ] } },
      { p: 'The sum of squared residuals is 1.86. Is that really the smallest possible? Try nudging the coefficients. Each change below looks harmless, and each makes the total worse.' },
      { table: { caption: 'Any other coefficients give a larger sum of squares', head: ['Intercept', 'Slope on MKT', 'Slope on SPREAD', 'SSE'], rows: [
        ['0.30', '1.10', '−3.00', '1.86 (least squares)'],
        ['0.50', '1.10', '−3.00', '2.18'],
        ['0.30', '1.20', '−3.00', '2.84'],
        ['0.30', '1.10', '−2.00', '2.44']
      ] } },
      { h3: 'Two facts that always hold' },
      { list: [
        '**The residuals add up to zero** whenever the model has an intercept. If they averaged above zero, you could raise the intercept a little and do better.',
        '**The residuals are uncorrelated with every X in the model.** If months with high MKT still had positive residuals on average, a slightly steeper slope would do better. Least squares has already used up every straight-line relationship with the Xs it was given.'
      ] },
      { trap: 'These two facts are true by construction. A mean residual of zero is not evidence that your model is good, and neither is a zero correlation between the residuals and an included X. You have to look for patterns that least squares does not remove: curves, fans, runs and outliers.' },
      { key: 'Least squares chooses the intercept and slopes together so that the sum of squared residuals is as small as it can be.' }
    ] },
    { id: 'partial-slopes', h: 'Partial slope coefficients and "holding the others constant"', los: [2], blocks: [
      { p: 'Here is the most examined sentence in the chapter. A slope in a multiple regression is the expected change in Y for a one-unit increase in that X, **holding the other independent variables constant**. Because each slope tells only part of the story, it is called a **partial slope coefficient** or partial regression coefficient.' },
      { def: ['Partial slope coefficient (`b_j`)', 'The expected change in the dependent variable when the jth independent variable rises by one unit and all other independent variables in the model stay the same.'] },
      { p: 'In the eight-month model the slope on MKT is 1.10. Compare two months with the same change in credit spreads, where the market did one percentage point better in the second. The model expects the fund to do 1.10 percentage points better in the second month. The slope on SPREAD is −3.00: for the same market return, spreads that widen by one full percentage point go with a fund return 3 percentage points lower.' },
      { eg: 'You compare flats to see what an extra bedroom is worth. Bigger flats also tend to be in better areas. The partial slope on bedrooms compares flats in equally good areas, so it prices the bedroom alone and not the postcode that often comes with it.' },
      { h3: 'Why it differs from the simple regression slope' },
      { p: 'Run a simple regression of FUND on MKT alone with the same eight months. The slope is no longer 1.10. It is 1.28. Same fund, same market, same months, different slope. Which one is right? Both are, but they answer different questions.' },
      { p: 'When the market falls, spreads tend to widen, and wider spreads hurt the fund too. The simple slope of 1.28 measures the fund’s total movement when the market moves, including the part that arrives through spreads. The partial slope of 1.10 strips that part out. We can even show exactly how the two connect.' },
      { formula: 'Simple slope = b_1 + b_2 × d', name: 'How a simple slope absorbs a missing variable', vars: [['b_1', 'partial slope on the included variable'], ['b_2', 'partial slope on the variable left out'], ['d', 'slope from regressing the left-out variable on the included one']], where: 'An exact result for least squares with two independent variables.' },
      { worked: { title: 'Worked example: from the partial slope to the simple slope', setup: 'Use the sums from the previous section: MKT with itself 90, MKT with SPREAD −5.4, MKT with FUND 115.2.',
        steps: [
          'Simple slope of FUND on MKT: `115.2 ÷ 90 = **1.28**`',
          'Slope of SPREAD on MKT: `d = −5.4 ÷ 90 = −0.06`. When the market is one point higher, the change in spreads is 0.06 points lower on average',
          'Direct effect of the market on the fund: `b_1 = 1.10`',
          'Indirect effect that arrives through spreads: `b_2 × d = −3.00 × (−0.06) = 0.18`',
          'Total: `1.10 + 0.18 = 1.28`, which matches the simple slope'
        ],
        answer: 'The simple regression credits the market with 0.18 that really belongs to credit spreads. Once SPREAD has its own column, the market’s slope falls to its own share.' } },
      { p: 'The formula also tells you when the two slopes agree. The gap `b_2 × d` is zero if the left-out variable has no effect on Y, or if it is unrelated to the included X. In any other case, adding a variable to a regression changes the slopes that were there before. This is normal and expected.' },
      { table: { caption: 'Which way does the simple slope miss?', head: ['Effect of the left-out variable on Y', 'Its relation to the included X', 'Simple slope is'], rows: [
        ['Positive', 'Positive', 'Too high'],
        ['Negative', 'Negative', 'Too high (the Harbourne case)'],
        ['Positive', 'Negative', 'Too low'],
        ['Negative', 'Positive', 'Too low'],
        ['None', 'Any', 'Unchanged'],
        ['Any', 'None', 'Unchanged']
      ] } },
      { p: 'Leaving out a variable that matters and is related to the ones you kept is called **omitted variable bias**. The chapter on misspecification treats it in full. Here, take away the habit of asking what else is moving when X moves.' },
      { trap: 'An answer choice that says "FUND rises by 1.10 when MKT rises by 1" is incomplete. The correct choice adds "holding SPREAD constant" (or "all else equal"). The exam regularly offers both.' },
      { trap: 'Do not expect a slope to survive a change of model. The slope on MKT was 1.28 with one variable and 1.10 with two. Quote a coefficient only together with the list of other variables in the model.' },
      { key: 'A partial slope is the expected change in Y for a one-unit rise in that X with every other X held constant, so it generally differs from the simple regression slope.' }
    ] },

    { id: 'intercept-units', h: 'The intercept, the units and the size of an effect', los: [2], blocks: [
      { p: 'The **intercept** is the expected value of Y when every independent variable equals zero. In the eight-month model it is 0.30. If the market matched the risk-free rate and credit spreads did not move, the model would expect the fund to beat the risk-free rate by 0.30% in that month.' },
      { p: 'Whether that means anything depends on whether zero is a sensible value for all the Xs. Here it is: a zero excess return on the market and a zero change in spreads both happen. And the meaning is valuable, because the intercept is what the fund earned that the factors cannot explain. In performance work that is the manager’s **alpha**.' },
      { eg: 'Regress people’s weight on their height and the intercept is the predicted weight of someone zero centimetres tall. It may even be negative. The model still needs the number to put the line at the right level, but nobody should interpret it.' },
      { h3: 'Read the units before you read the number' },
      { p: 'A slope is measured in units of Y per one unit of that X. A slope of −3.00 on SPREAD looks bigger than a slope of 1.10 on MKT. That does not make SPREAD more important. One unit of SPREAD is a full percentage point, or 100 basis points, which would be a huge move in one month. One unit of MKT is a 1% market move, which happens all the time.' },
      { worked: { title: 'Worked example: changing the units of a variable', setup: 'Suppose spreads were recorded in basis points instead of percentage points. A month that read 0.20 now reads 20. What happens to the model?',
        steps: [
          'Every SPREAD value is 100 times larger, so its slope becomes 100 times smaller: `−3.00 ÷ 100 = −0.03`',
          'Effect of a 25 basis point widening, old units: `−3.00 × 0.25 = −0.75`',
          'Effect of the same widening, new units: `−0.03 × 25 = −0.75`',
          'The intercept, the slope on MKT, the fitted values and the residuals do not change at all'
        ],
        answer: 'The prediction is the same: 0.75 percentage points off the fund’s return. Units change how a slope looks, never what the model says. The standard error shrinks by the same factor of 100, so the t-statistic does not change either.' } },
      { h3: 'When several variables move at once' },
      { p: 'The model is a sum, so effects add up. Multiply each change by its own slope and add. The intercept plays no part, because it is the same before and after.' },
      { formula: 'Change in fitted Y = b_1 × ΔX_1 + b_2 × ΔX_2 + ... + b_k × ΔX_k', name: 'Combined effect of several changes', vars: [['ΔX_1', 'change in the first independent variable']] },
      { p: 'Example: the market’s excess return is 2 points higher and spreads narrow by an extra 0.1. The expected fund return is higher by `1.10 × 2 + (−3.00) × (−0.1) = 2.20 + 0.30 = 2.50` percentage points.' },
      { h3: 'When a variable is in logarithms' },
      { p: 'Analysts often use the natural logarithm of a variable whose values are very spread out, such as company size. The regression is still linear, but in the logged variable, so the reading of the slope changes. You met these forms in simple regression at Level I and they carry over unchanged, with "other variables held constant" added.' },
      { table: { caption: 'Reading a slope b when logarithms are used', head: ['Model form', 'A slope b says, other variables held constant'], rows: [
        ['Y on X', 'X up by 1 unit: Y changes by b units'],
        ['Y on ln X', 'X up by 1%: Y changes by about `b ÷ 100` units'],
        ['ln Y on X', 'X up by 1 unit: Y changes by about `100 × b` percent (for small b)'],
        ['ln Y on ln X', 'X up by 1%: Y changes by about b percent']
      ] } },
      { trap: 'Do not rank the importance of variables by the size of their slopes. Slopes carry units. To compare importance, ask how much Y moves for a typical move in each X, which is what the next section does.' },
      { key: 'The intercept is expected Y when all Xs are zero; each slope is in units of Y per unit of its own X, so check the unit before judging the size.' }
    ] },

    { id: 'printout', h: 'Reading a regression printout from top to bottom', los: [1, 2], blocks: [
      { p: 'Now the real study. The analyst uses 60 months and all three drivers. The software returns the following. Vignettes on the exam show tables just like it, so learn where to look.' },
      { table: { caption: 'Regression of FUND on MKT, SIZE and SPREAD: 60 months', head: ['', 'Coefficient', 'Standard error', 't-statistic', 'p-value'], rows: [
        ['Intercept', '0.0739', '0.1212', '0.61', '0.5445'],
        ['MKT', '1.1357', '0.0535', '21.24', 'below 0.0001'],
        ['SIZE', '0.4746', '0.0590', '8.04', 'below 0.0001'],
        ['SPREAD', '−3.2529', '0.9031', '−3.60', '0.0007']
      ] } },
      { table: { caption: 'Rest of the printout', head: ['Item', 'Value'], rows: [
        ['Observations', '60'],
        ['Total sum of squares', '1,153.064'],
        ['Sum of squared errors', '45.851'],
        ['R-squared', '0.9602'],
        ['Standard error of the estimate', '0.9049']
      ] } },
      { h3: 'Step 1: turn the table into an equation' },
      { p: 'The coefficient column is the model. `Fitted FUND = 0.0739 + 1.1357 × MKT + 0.4746 × SIZE − 3.2529 × SPREAD`. Keep every sign exactly as printed.' },
      { h3: 'Step 2: read each coefficient in words' },
      { list: [
        '**MKT, 1.1357.** For a market excess return one percentage point higher, the fund’s expected excess return is about 1.14 points higher, holding SIZE and SPREAD constant. The fund is a little more aggressive than the market.',
        '**SIZE, 0.4746.** When small companies beat large ones by one more point, the fund’s expected return is about 0.47 points higher, holding MKT and SPREAD constant. The fund leans towards smaller companies.',
        '**SPREAD, −3.2529.** If spreads widen by one more percentage point, the fund’s expected return is about 3.25 points lower, holding MKT and SIZE constant. A more ordinary widening of 0.10 points costs about 0.33.',
        '**Intercept, 0.0739.** With all three drivers at zero, the expected excess return is 0.07% a month. This is the estimate of alpha.'
      ] },
      { h3: 'Step 3: ask how sure we are of each number' },
      { p: 'Each coefficient is an estimate from one sample, so it comes with a **standard error**: the typical distance between the estimate and the truth. The **t-statistic** counts how many standard errors separate the estimate from a hypothesised value. The software always tests against zero, because zero would mean that the variable has no effect once the others are in the model.' },
      { formula: 't = (b_j − B_j) ÷ s_(b_j)', name: 't-statistic for one coefficient', vars: [['b_j', 'estimated coefficient'], ['B_j', 'hypothesised true value, zero unless the question says otherwise'], ['s_(b_j)', 'standard error of that coefficient']], where: 'Compare with a critical t-value that has `n − k − 1` degrees of freedom.' },
      { worked: { title: 'Worked example: checking the t-statistics', setup: 'Degrees of freedom are 56. The two-sided 5% critical value of t with 56 degrees of freedom is 2.003.',
        steps: [
          'SPREAD against zero: `−3.2529 ÷ 0.9031 = −3.60`. Its size, 3.60, is above 2.003, so the slope is significantly different from zero',
          'SIZE against zero: `0.4746 ÷ 0.0590 = 8.04`. Significant',
          'Intercept against zero: `0.0739 ÷ 0.1212 = 0.61`. Below 2.003, so it is not significant',
          'MKT against ONE, to test whether the fund is really more aggressive than the market: `(1.1357 − 1) ÷ 0.0535 = 2.54`. Above 2.003, so we reject a slope of exactly 1'
        ],
        answer: 'All three drivers matter. The alpha of 0.07% a month could easily be luck: the data cannot tell it apart from zero. So once market, size and credit exposure are allowed for, there is no convincing evidence of skill.' } },
      { p: 'The **p-value** says the same thing in another way. It is the smallest significance level at which you could reject the claim that the true coefficient is zero. The p-value of 0.0007 on SPREAD is far below 0.05, so we reject. The 0.5445 on the intercept is far above, so we do not.' },
      { worked: { title: 'Worked example: a 95% confidence interval for the SPREAD slope', setup: 'The interval is the estimate plus and minus the critical value times the standard error.',
        steps: [
          'Margin: `2.003 × 0.9031 = 1.8089`',
          'Lower end: `−3.2529 − 1.8089 = −5.0618`',
          'Upper end: `−3.2529 + 1.8089 = −1.4440`'
        ],
        answer: 'We are 95% confident that the true slope lies between −5.06 and −1.44. Zero is outside, which agrees with the t-test. The interval is wide, so we know the direction of the effect better than its exact size.' } },
      { h3: 'Step 4: make a prediction' },
      { worked: { title: 'Worked example: the expected return for a given month', setup: 'Suppose the market earns 2.0% above the risk-free rate, small companies lag large ones by 1.0%, and credit spreads widen by 0.10 points.',
        steps: [
          'Start with the intercept: 0.0739',
          'Market: `1.1357 × 2.0 = 2.2714`',
          'Size: `0.4746 × (−1.0) = −0.4746`',
          'Spread: `−3.2529 × 0.10 = −0.3253`',
          'Add everything: `0.0739 + 2.2714 − 0.4746 − 0.3253 = **1.5454**`'
        ],
        answer: 'The model expects an excess return of about 1.55%. If the fund actually earned 0.90%, the residual would be about −0.65: a disappointing month even though the return was positive.' } },
      { trap: 'Include the intercept in a prediction even when it is not statistically significant, and include every slope too. Dropping "insignificant" numbers from the equation gives a prediction from a model nobody estimated.' },
      { h3: 'Step 5: a first look at the overall fit' },
      { p: 'The **total sum of squares** measures how much FUND varied around its mean: 1,153.064. The model left 45.851 of that unexplained. So it explained the rest, and the share explained is **R-squared**. The **standard error of the estimate** is the typical size of a residual, in the units of Y.' },
      { formula: 'R^2 = 1 − SSE ÷ SST', name: 'R-squared', vars: [['SSE', 'sum of squared errors'], ['SST', 'total sum of squares, the variation of Y around its mean']] },
      { formula: 's_e = √(SSE ÷ (n − k − 1))', name: 'Standard error of the estimate', vars: [['s_e', 'typical size of a residual'], ['n − k − 1', 'residual degrees of freedom']] },
      { p: 'For Harbourne, `R^2 = 1 − 45.851 ÷ 1,153.064 = 0.9602`. The three factors account for about 96% of the variation in the fund’s monthly returns. And `s_e = √(45.851 ÷ 56) = 0.9049`, so the model’s typical miss is about 0.9 percentage points a month.' },
      { p: 'R-squared has a weakness: it can only rise, or stay the same, when you add variables, even useless ones. The next chapter repairs this with adjusted R-squared and shows how to test several slopes together with an F-test. For now, treat R-squared as a description and not as a score to maximise.' },
      { h3: 'Which driver matters most in practice?' },
      { p: 'Multiply each slope by a typical move in its variable. The standard deviations over the 60 months were 3.1524 for MKT, 2.0423 for SIZE and 0.1840 for SPREAD. The products are `1.1357 × 3.1524 = 3.58`, `0.4746 × 2.0423 = 0.97` and `−3.2529 × 0.1840 = −0.60`.' },
      { fig: { type: 'bars', title: 'Effect on the fund of a one standard deviation rise in each driver', unit: 'points', dp: 2, items: [['MKT', 3.58], ['SIZE', 0.97], ['SPREAD', -0.6]], note: 'SPREAD has the largest slope but the smallest typical effect, because a one-unit move in SPREAD is very rare.' } },
      { p: 'This is the difference between statistical significance and **economic significance**. A variable can have a tiny p-value and still barely matter for the result. A good answer comments on both.' },
      { key: 'Read a printout in order: equation, meaning of each slope, t-statistics, prediction, then overall fit; and judge practical size as well as significance.' }
    ] },

    { id: 'assumptions-model', h: 'The assumptions, part one: the relationship and the variables', los: [3], blocks: [
      { p: 'Least squares will fit a flat sheet to anything, including nonsense. The coefficients, standard errors, t-statistics and p-values deserve your trust only if certain conditions hold. These are the assumptions of the classical regression model. There are five, and they are easier to remember in two groups.' },
      { table: { caption: 'The five assumptions of multiple linear regression', head: ['Assumption', 'In plain words', 'About'], rows: [
        ['Linearity', 'Y is a straight-line function of the Xs', 'The relationship'],
        ['Independence of the independent variables', 'The Xs are not random, and none is an exact combination of the others', 'The Xs'],
        ['Homoskedasticity', 'The errors have the same variance for every observation', 'The errors'],
        ['Independence of errors', 'One observation’s error tells you nothing about another’s', 'The errors'],
        ['Normality', 'The errors follow a normal distribution', 'The errors']
      ] } },
      { p: 'Notice what is missing. Nothing says that Y must be normal, or that the Xs must be normal. Nothing says that the Xs must be uncorrelated. Three of the five are about the errors. That is why the residuals, our view of the errors, get so much attention later in the chapter.' },
      { h3: 'Linearity' },
      { p: 'The relationship between the dependent variable and the independent variables must be **linear**. Each extra unit of X must add the same amount to expected Y, whether X is low or high. Suppose the true relationship bends. Then a straight-line model is too high in some regions and too low in others, and it goes on being wrong in the same places however much data you add.' },
      { eg: 'The first cup of coffee lifts your work a lot, the second a little, and the fifth makes your hands shake. A straight line through "cups" and "work done" would promise that the tenth cup makes you brilliant.' },
      { p: 'Linear means linear in the coefficients. You are free to transform a variable first. A model with `ln(X)` or `X^2` as a column is still a linear regression, because the coefficient still simply multiplies whatever is in the column. So when a relationship bends, the usual cure is to transform the variable and not to abandon regression.' },
      { h3: 'Independence of the independent variables' },
      { p: 'This assumption has two parts. The first is that the independent variables are **not random**: their values are treated as fixed and known. In a laboratory you set the doses yourself. In finance nobody sets the market return, so the statement is never literally true.' },
      { p: 'What we really need is the consequence: the errors must not be related to the Xs. Whatever the value of MKT, the expected error must be zero. If the error tends to be high whenever X is high, the slope on X takes the credit for something it did not do, and the estimate is biased. The usual culprit is a driver that was left out, as we saw when the slope of 1.28 absorbed the spread effect.' },
      { p: 'The second part is that there is **no exact linear relationship** among the Xs. Suppose the analyst added the market return in per cent and the same return in basis points. One is exactly 100 times the other. "Change one while holding the other constant" becomes impossible, there is no unique answer, and the software stops or drops a column. This is **perfect collinearity**.' },
      { p: 'Exact relationships are rare and obvious. Close ones are common and sneaky. When two or more Xs are highly but not perfectly related we have **multicollinearity**. Least squares still works, but it struggles to share the credit between near-twins, so the slopes become unstable and their standard errors swell.' },
      { worked: { title: 'Worked example: what a near-twin does to a clean model', setup: 'The analyst adds a second, almost identical stock index to the 60-month model. Its correlation with MKT is 0.999. Compare the MKT line of the printout before and after.',
        steps: [
          'Before: coefficient 1.1357, standard error 0.0535',
          'After: coefficient −0.3319, standard error 0.7121',
          'The new t-statistic is `−0.3319 ÷ 0.7121 = −0.47`, no longer significant',
          'The standard error is `0.7121 ÷ 0.0535 = 13.3` times larger',
          'R-squared barely moves, from 0.9602 to 0.9631'
        ],
        answer: 'The fund did not stop following the market. The model can no longer tell which of the two indices deserves the credit, so it reports a silly slope with a huge standard error. The model as a whole still fits as well as ever.' } },
      { trap: 'Correlation between independent variables does not violate the assumption. Only an EXACT linear relationship does. High correlation is a practical problem of large standard errors, not a broken assumption. In the Harbourne data MKT and SPREAD have a correlation of −0.705, and the model still works well.' },
      { key: 'The relationship must be linear in the coefficients, the errors must be unrelated to the Xs, and no X may be an exact linear combination of the others.' }
    ] },

    { id: 'assumptions-errors', h: 'The assumptions, part two: the errors', los: [3], blocks: [
      { p: 'The other three assumptions describe how the misses should behave. Together they say: every error is a draw from the same normal distribution, and the draws have nothing to do with each other. Take them one at a time.' },
      { h3: 'Homoskedasticity: the same spread everywhere' },
      { p: '**Homoskedasticity** means that the variance of the errors is the same for all observations. The Greek roots simply mean "same scatter". The model should be about equally precise in quiet months and in wild ones, for small companies and for large ones. When the variance changes from one observation to another, we have **heteroskedasticity**, "different scatter".' },
      { eg: 'Guess the weekly food spending of households from their income. Among poor households everyone spends close to the minimum, so your guesses are near. Among rich ones some eat out every night and some cook lentils, so your misses are far larger. The scatter grows with income.' },
      { p: 'What breaks? Not the coefficients themselves: they are still right on average. The standard errors break, because the usual formula assumes one common variance. With the wrong standard errors, the t-statistics, p-values and confidence intervals are wrong too. In financial data, standard errors are often too small, so variables look significant when they are not.' },
      { h3: 'Independence of errors: no memory' },
      { p: 'The observations are independent of one another, so the errors are **uncorrelated across observations**. Knowing that last month’s error was positive should not help you guess the sign of this month’s. When errors are correlated through time, we call it **serial correlation** or autocorrelation.' },
      { p: 'Finance offers many causes. Prices of assets that rarely trade are updated slowly, so one shock leaks into several months. Overlapping periods share the same days: a twelve-month return measured every month shares eleven months with its neighbour. And a missing driver that changes slowly, such as the state of the economy, leaves its fingerprints on a long run of residuals.' },
      { p: 'The usual effect is again on the standard errors. With positive serial correlation, sixty months hold fewer than sixty separate pieces of information, but the formula does not know that. It reports standard errors that are too small and t-statistics that are too large. There is one worse case. If last period’s Y is used as an independent variable, serial correlation also makes the coefficients themselves unreliable.' },
      { h3: 'Normality: the shape of the errors' },
      { p: 'The errors are **normally distributed**: most are small, large ones are rare, and positive and negative are equally likely. The t-tests and F-tests use distributions that are derived from this assumption.' },
      { p: 'How much does it matter? In a large sample, not very much for testing slopes, because the coefficients are a kind of average and averages tend towards normality (the central limit theorem). In a small sample it matters more. And whatever the sample size, it matters if you state a range for a single forecast, because that range depends directly on the shape of the errors.' },
      { trap: 'It is the errors that should be normal. A question may describe a skewed dependent or independent variable and ask whether an assumption is violated. On its own, it is not.' },
      { h3: 'All five on one page' },
      { table: { caption: 'If an assumption fails: what breaks and where to look', head: ['Assumption', 'Name of the failure', 'What breaks', 'Plot that shows it'], rows: [
        ['Linearity', 'Wrong functional form', 'Coefficients and predictions are biased', 'Residuals against fitted values or an X: a curve'],
        ['Independent Xs', 'Multicollinearity (if close), perfect collinearity (if exact)', 'Swollen standard errors, unstable slopes; no solution if exact', 'Scatterplot of one X against another: a tight line'],
        ['Homoskedasticity', 'Heteroskedasticity', 'Standard errors and tests', 'Residuals against fitted values or an X: a fan'],
        ['Independent errors', 'Serial correlation', 'Standard errors and tests', 'Residuals in time order: long runs of one sign'],
        ['Normality', 'Non-normal errors', 'Tests in small samples, forecast ranges', 'Normal Q-Q plot: points leave the line']
      ] } },
      { p: 'The chapter on misspecification gives formal tests and cures for these failures: a test for heteroskedasticity, a test for serial correlation, a measure of multicollinearity, and standard errors that stay correct when the plain ones do not. Here the job is to understand what each failure is and to recognise it by eye.' },
      { tip: 'A memory aid, HINLI: **H**omoskedasticity, **I**ndependent errors, **N**ormality, **L**inearity, **I**ndependent Xs. The first three are about errors, and most of the time their failure damages the standard errors and tests rather than the coefficients.' },
      { key: 'Errors should have constant variance, no memory and a normal shape; when they do not, the first casualties are the standard errors and every test built on them.' }
    ] },
    { id: 'scatterplot-matrix', h: 'Before the regression: the scatterplot matrix', los: [4], blocks: [
      { p: 'The first check happens before you estimate anything. Plot each variable against each other variable and look. With four variables there are six different pairs. Software arranges them in a grid called a **scatterplot matrix** (or pairs plot): one row and one column for each variable, and in each cell the scatterplot of that row’s variable against that column’s.' },
      { def: ['Scatterplot matrix', 'A grid of small scatterplots showing every pair of variables in a dataset. The diagonal cells, where a variable would meet itself, usually show its name or its own distribution. The cells above the diagonal repeat those below with the axes swapped.'] },
      { p: 'Read it in two passes. First take the row for the **dependent variable**. Each cell shows Y against one X, and here you hope to see a relationship. Then take the cells where **two independent variables** meet. Here you hope not to see one that is too tight.' },
      { fig: { type: 'line', title: 'One cell of the matrix: FUND against MKT is a clear straight band', x: 'MKT (%)', y: 'FUND (%)', xTicks: [-6, -3, 0, 3, 6, 9], series: [{ name: 'Best line with MKT alone', pts: [[-6, -7.89], [9, 12.13]], dash: true }], marks: [[-4, -5.9], [4, 4], [2, 3.4], [3, 4.4], [0, 1], [-4, -4.6], [1, 1], [6, 7.9], [-2.3, -1.8], [-2.4, -2.6], [2.3, 1.2], [-2.9, -3.3], [2.5, 5.2], [-0.2, -0.3], [3.4, 5.7], [1.9, 2.8], [-0.5, 0.5], [-0.7, -2.4], [-0, 2], [1.6, 1.7], [-4.3, -7.7], [2.2, 2.9], [1.5, 0.7], [2.1, 1.9], [-5.9, -7.5], [0.4, 3.3], [4.7, 6.3], [-2.5, -6.7], [-3.3, -2.9], [2.7, 7.5], [-0.2, 0.5], [-2.3, -4.9], [2.9, 5.2], [3.9, 4.2], [1.4, 0.9], [-2.8, -4], [7, 6.5], [2.9, 3.8], [0.3, 0.9], [-1.4, 0], [3.5, 5.9], [-2.3, -3.9], [1.4, 2.4], [-0.8, -0.5], [4.5, 7.3], [-1, -2.5], [-0.1, -0.2], [-2.1, -4], [-0.5, 0.2], [8.4, 10.2], [7.1, 9.4], [-2.8, -2.7], [-1.9, -1], [-1.5, -1.8], [-0.4, -0.6], [-2.7, -5.1], [0.3, -0.9], [-0.8, -1.4], [7.9, 11.3], [0.7, 3.5]].map(([x, y]) => ({ x, y, label: '' })), note: 'Each circle is one of the 60 months. The points rise in a straight band, so a linear term in MKT looks reasonable.' } },
      { fig: { type: 'line', title: 'Another cell: SPREAD against MKT, two independent variables', x: 'MKT (%)', y: 'SPREAD (percentage points)', xTicks: [-6, -3, 0, 3, 6, 9], series: [{ name: 'No change in spreads', pts: [[-6, 0], [9, 0]], dash: true }], marks: [[-4, 0.4], [4, 0], [2, -0.2], [3, 0], [0, -0.3], [-4, 0.3], [1, 0.2], [6, -0.4], [-2.3, 0.05], [-2.4, 0.05], [2.3, -0.14], [-2.9, 0.18], [2.5, -0.27], [-0.2, 0.07], [3.4, -0.16], [1.9, 0.01], [-0.5, -0.04], [-0.7, 0.11], [-0, 0.01], [1.6, -0.06], [-4.3, 0.19], [2.2, 0.05], [1.5, -0.23], [2.1, -0.15], [-5.9, 0.3], [0.4, -0.1], [4.7, -0.11], [-2.5, 0.26], [-3.3, 0.26], [2.7, -0.18], [-0.2, -0.2], [-2.3, 0.1], [2.9, 0.15], [3.9, -0.3], [1.4, -0.06], [-2.8, 0.05], [7, -0.11], [2.9, -0.01], [0.3, -0.15], [-1.4, 0.01], [3.5, -0.09], [-2.3, 0.13], [1.4, -0.21], [-0.8, 0.2], [4.5, -0.17], [-1, 0.16], [-0.1, 0.34], [-2.1, 0.14], [-0.5, 0.05], [8.4, -0.13], [7.1, -0.25], [-2.8, -0.1], [-1.9, 0.07], [-1.5, 0.11], [-0.4, -0.16], [-2.7, 0.23], [0.3, 0.11], [-0.8, 0.09], [7.9, -0.37], [0.7, -0.02]].map(([x, y]) => ({ x, y, label: '' })), note: 'Spreads tend to widen when the market falls. The cloud slopes down but is loose, so the two variables still carry separate information.' } },
      { p: 'Here is what to look for in each cell, and what it would lead you to do.' },
      { table: { caption: 'Reading the cells of a scatterplot matrix', head: ['What you see', 'Where', 'What it suggests'], rows: [
        ['A straight band, up or down', 'Y against an X', 'A linear term for that X is sensible'],
        ['A curved band', 'Y against an X', 'Transform the variable before using it'],
        ['A shapeless cloud', 'Y against an X', 'That X alone says little about Y; it may still matter once others are included'],
        ['A tight straight line', 'One X against another', 'Multicollinearity: the two carry the same information'],
        ['One point far from the rest', 'Any cell', 'A possible outlier: check the data']
      ] } },
      { p: 'The correlation matrix puts numbers on the same pictures. Read it alongside the plots and never instead of them, because a correlation measures only straight-line association.' },
      { table: { caption: 'Correlations in the 60-month Harbourne data', head: ['', 'FUND', 'MKT', 'SIZE', 'SPREAD'], rows: [
        ['FUND', '1.000', '', '', ''],
        ['MKT', '0.952', '1.000', '', ''],
        ['SIZE', '0.409', '0.213', '1.000', ''],
        ['SPREAD', '−0.735', '−0.705', '−0.132', '1.000']
      ] } },
      { p: 'FUND is strongly related to MKT (0.952), moderately to SIZE (0.409) and strongly and negatively to SPREAD (−0.735). Among the independent variables, SIZE is nearly unrelated to the others. MKT and SPREAD are related (−0.705), which is worth remembering but is no reason to stop.' },
      { trap: 'A scatterplot of Y against one X shows the SIMPLE relationship, with the other variables left to move as they please. It can look strong when the partial effect is small, or weak when the partial effect is strong. Use the matrix to spot shapes and trouble, not to decide which variables are significant.' },
      { key: 'In a scatterplot matrix you want Y to show a straight relationship with each X, and you do not want two Xs to lie on one tight line.' }
    ] },

    { id: 'residuals-fitted', h: 'Residuals against fitted values: the main check', los: [4], blocks: [
      { p: 'After estimation, the most useful single picture puts the fitted values on the horizontal axis and the residuals on the vertical axis. Why plot against fitted values? Because the fitted value rolls all the Xs into one number. With ten independent variables you still need only one plot for a first look.' },
      { p: 'A healthy plot is boring. The points form a level band around zero, equally wide from left to right, with no shape you could describe to a friend over the phone. Here are the 60 Harbourne residuals from the three-factor model.' },
      { fig: { type: 'line', title: 'Healthy: a level, shapeless band around zero', x: 'Fitted value (%)', y: 'Residual', xTicks: [-9, -6, -3, 0, 3, 6, 9, 11], series: [{ name: 'Zero', pts: [[-9, 0], [11, 0]], dash: true }], marks: [[-6.15, 0.25], [5.33, -1.33], [2.81, 0.59], [3.91, 0.49], [1.19, -0.19], [-6.35, 1.75], [1.08, -0.08], [7.9, 0], [-1.99, 0.19], [-2.91, 0.31], [0.86, 0.34], [-3.47, 0.17], [5.93, -0.73], [-0.67, 0.37], [5.74, -0.04], [2.67, 0.13], [-1.46, 1.96], [-1.17, -1.23], [0.56, 1.44], [2.23, -0.53], [-8.04, 0.34], [2.03, 0.87], [1.77, -1.07], [2.05, -0.15], [-7.98, 0.48], [1.99, 1.31], [5.96, 0.34], [-4.28, -2.42], [-3.67, 0.77], [5.34, 2.16], [0.45, 0.05], [-3.24, -1.66], [4.11, 1.09], [4.1, 0.1], [2.19, -1.29], [-3.74, -0.26], [7.29, -0.79], [4.68, -0.88], [0.95, -0.05], [0.16, -0.16], [6.67, -0.77], [-2.44, -1.46], [2.06, 0.34], [-1.34, 0.84], [7.07, 0.23], [-2.29, -0.21], [-0.53, 0.33], [-4, 0], [0.53, -0.33], [10.7, -0.5], [9.57, -0.17], [-2.4, -0.3], [-0.75, -0.25], [-1.51, -0.29], [0.66, -1.26], [-4.45, -0.65], [-0.7, -0.2], [-1.08, -0.32], [10.39, 0.91], [2.07, 1.43]].map(([x, y]) => ({ x, y, label: '' })), note: 'The Harbourne three-factor model. Two or three points sit a little apart, which is normal in 60 observations.' } },
      { h3: 'A curve means the relationship is not linear' },
      { p: 'Now picture a different fund that buys options. It gains when the market moves a lot in either direction. Fit a straight line to it and the residuals bend: positive on the left, negative in the middle, positive on the right.' },
      { fig: { type: 'line', title: 'A curve: the straight-line model misses in a predictable way', x: 'Fitted value (%)', y: 'Residual', xTicks: [-6, -3, 0, 3, 6, 9], series: [{ name: 'Zero', pts: [[-7, 0], [11, 0]], dash: true }], marks: [[-6.14, 2.23], [-5.57, 1.76], [-4.71, 1.64], [-4.42, 1.35], [-4.27, 0.4], [-3.82, 0.66], [-3.33, 0.44], [-2.34, -0.64], [-2.47, 0.14], [-1.98, -0.68], [-1.32, 0.08], [-1.01, -0.44], [-0.57, -0.62], [-0.39, -1.04], [0.4, -0.94], [0.72, -2.02], [1.66, -1.63], [1.97, -0.81], [2.22, -2.18], [2.89, -0.51], [3.04, -1.92], [3.92, -0.42], [4.06, -1.27], [4.69, -0.23], [4.58, -0.61], [5.53, -1.24], [5.38, 0.24], [5.73, 0.47], [6.71, 0.05], [6.99, 0.07], [7.76, 0.55], [8.84, 0.78], [8.38, 1.61], [8.9, 1.05], [9.6, 1.83], [10.15, 1.85]].map(([x, y]) => ({ x, y, label: '' })), note: 'An invented options-buying fund, 36 months. The model is too low at both ends and too high in the middle.' } },
      { p: 'Split those 36 points into thirds from left to right. The average residual is 0.58 in the first third, −1.13 in the middle and 0.55 in the last. Over all the points the average is still zero, as least squares demands. But within each region the model is wrong on average, and that is what a violation of **linearity** looks like. The usual cure is to transform a variable or add a squared term.' },
      { h3: 'A fan means the variance is not constant' },
      { p: 'Next comes a fund that is calm in weak markets and erratic in strong ones. The residuals still centre on zero everywhere, but the band opens up like a fan or a trumpet.' },
      { fig: { type: 'line', title: 'A fan: the errors spread out as the fitted value rises', x: 'Fitted value (%)', y: 'Residual', xTicks: [-6, -3, 0, 3, 6, 9], series: [{ name: 'Zero', pts: [[-7, 0], [11, 0]], dash: true }], marks: [[-6, 0.1], [-5.45, 0.54], [-5.17, -0.19], [-4.9, 0.05], [-4.31, 0.19], [-4.01, 0.16], [-3.24, -0.93], [-2.4, 0.19], [-2.49, 1.45], [-2.07, -1.52], [-1.28, 1.13], [-0.86, 0.26], [-0.48, -0.74], [-0.34, 2.81], [0.39, 1.23], [1.07, -1.79], [0.91, 0.23], [1.63, 1.08], [1.66, -0.21], [2.3, 1.34], [2.59, -0.01], [3.53, 1.45], [3.68, 3.03], [4.6, -1.36], [5.02, 0.57], [5.37, -0.96], [5.13, 0.4], [6.18, -2.8], [6.79, -1.37], [7.29, -0.41], [7.26, 2.48], [8.03, 3.29], [8.34, -3.62], [8.84, -2.2], [9.86, 2.11], [9.76, -5.99]].map(([x, y]) => ({ x, y, label: '' })), note: 'A second invented fund, 36 months. The fan could equally open to the left, or bulge in the middle.' } },
      { p: 'In thirds again, the standard deviation of the residuals grows from 0.79 to 1.51 to 2.71. That is **heteroskedasticity**. Compare Harbourne: cutting its 60 residuals into thirds gives standard deviations of 1.07, 0.72 and 0.86. They are never identical in real data, but there is no steady widening and no large gap.' },
      { eg: 'Think of the band as a road seen from above. A bending road is a linearity problem. A road that gets wider is a variance problem. You want a straight road with parallel edges.' },
      { table: { caption: 'Four pictures, four verdicts', head: ['Shape of the band', 'Centre', 'Width', 'Verdict'], rows: [
        ['Level, even band', 'Zero everywhere', 'Constant', 'No sign of trouble'],
        ['Curve (U, or upside-down U)', 'Moves away from zero', 'Constant', 'Linearity violated'],
        ['Fan or trumpet', 'Zero everywhere', 'Changes', 'Homoskedasticity violated'],
        ['Curve that also widens', 'Moves', 'Changes', 'Both violated: fix the curve first']
      ] } },
      { trap: 'Residuals against fitted values will never show an overall upward or downward straight-line slope, because least squares removes it. If an answer choice says "the residuals show no linear trend, so the model is linear", reject it. You must look for a CURVE.' },
      { trap: 'Use the fitted values, not the actual values of Y, on the horizontal axis. Residuals plotted against actual Y slope upwards even in a perfect model, because an unusually high Y and a positive residual come from the same lucky error.' },
      { key: 'On a plot of residuals against fitted values, a level even band is healthy, a curve breaks linearity and a fan breaks homoskedasticity.' }
    ] },

    { id: 'residuals-factors-time', h: 'Residuals against each variable, and through time', los: [4], blocks: [
      { p: 'The fitted-value plot tells you that something is wrong. The next plots tell you where. Make one plot of the residuals against **each independent variable** in the model. If the fan or the curve appears only against one of them, that variable is the source, and it is the one to transform.' },
      { h3: 'Against a variable you left out' },
      { p: 'A cleverer trick is to plot the residuals against a variable that is not in the model. Least squares has removed every straight-line link with the variables it was given, but not with the ones it never saw. If the residuals line up with an outsider, the outsider belongs inside.' },
      { p: 'Test it on Harbourne. Pretend the analyst had used only MKT and SPREAD. Take the residuals of that two-factor model and plot them against SIZE.' },
      { fig: { type: 'line', title: 'Residuals of the two-factor model rise with SIZE, so SIZE is missing', x: 'SIZE (%)', y: 'Residual without SIZE in the model', xTicks: [-6, -4, -2, 0, 2, 4], series: [{ name: 'Zero', pts: [[-6, 0], [5, 0]], dash: true }], marks: [[-0.8, -0.02], [1.5, -1.02], [-0.4, 0.19], [0.9, 0.59], [0.3, -0.1], [-1.9, 0.97], [1.1, 0.22], [-0.6, -0.76], [1.5, 0.95], [-0.2, 0.27], [-4.8, -2.19], [0.7, 0.58], [4.5, 1.17], [-0.6, -0.03], [2.7, 0.92], [1, 0.35], [-2.3, 0.8], [-0.2, -1.4], [1.1, 1.85], [0.3, -0.6], [-5.5, -2.1], [-0.8, 0.21], [-1.6, -2], [-1.9, -1.28], [-0.8, 0.37], [2.4, 2.33], [0.4, 0.1], [-1.4, -3.06], [1.8, 1.7], [3.4, 3.5], [-0.1, -0.05], [-0.8, -1.99], [2.6, 1.97], [-2.9, -1.62], [0.7, -1.16], [-1, -0.64], [-2.3, -2.48], [2.7, 0.08], [0.1, -0.1], [3.6, 1.54], [4.9, 1.21], [1.1, -0.9], [-0.6, -0.12], [0.3, 0.9], [2.8, 1.16], [-1.5, -0.98], [1.3, 0.78], [-2.6, -1.21], [2.5, 0.78], [1.4, -0.53], [1.3, -0.13], [0.8, 0.2], [3.3, 1.33], [1, 0.17], [1.1, -0.79], [-1.5, -1.31], [-1.6, -1.11], [0.1, -0.34], [0.3, 0.43], [2.4, 2.41]].map(([x, y]) => ({ x, y, label: '' })), note: 'The same 60 months. A healthy plot would show no slope at all.' } },
      { p: 'The upward slope is plain. In the 13 months when SIZE was below −1, the average residual was −1.35. In the 22 months when it was above 1, the average was 0.93. The two-factor model is systematically too optimistic when small companies lag and too pessimistic when they lead. Adding SIZE cures it, and the standard error of the estimate falls from 1.3162 to 0.9049.' },
      { h3: 'Through time' },
      { p: 'With time-series data, always plot the residuals in the order in which they happened. If the errors are independent, the line jumps back and forth across zero with no rhythm. If there is **positive serial correlation**, positive residuals follow positive ones and negative follow negative ones, so you see long stretches on one side.' },
      { fig: { type: 'line', title: 'Long runs on one side of zero: positive serial correlation', x: 'Month', y: 'Residual', xTicks: [1, 6, 12, 18, 24, 30, 36], series: [{ name: 'Residual', pts: [[1, 1.08], [2, 0.75], [3, 0.21], [4, 0.74], [5, 0.65], [6, 1.02], [7, 0.96], [8, 0.62], [9, 0.47], [10, 0.25], [11, 0.28], [12, 0.15], [13, 0.07], [14, -0.43], [15, -0.64], [16, 0.15], [17, -0.08], [18, -0.43], [19, -0.19], [20, 0.45], [21, -0.13], [22, -0.14], [23, -0.32], [24, -0.93], [25, -0.46], [26, -0.36], [27, -0.23], [28, -0.45], [29, -0.15], [30, -0.29], [31, -0.26], [32, -0.61], [33, -0.97], [34, -0.26], [35, -0.38], [36, -0.16]] }, { name: 'Zero', pts: [[1, 0], [36, 0]], dash: true }], note: 'An invented fund that holds assets which are hard to value. Their prices are updated slowly, so each shock lingers.' } },
      { worked: { title: 'Worked example: counting runs by eye', setup: 'A run is an unbroken stretch of residuals with the same sign. Compare the fund in the diagram (36 months) with Harbourne (60 months).',
        steps: [
          'The slow-pricing fund has only 6 runs in 36 months, so an average run lasts `36 ÷ 6 = 6` months',
          'Its first run alone is 13 months, all positive',
          'Harbourne’s three-factor residuals have 27 runs in 60 months, so an average run lasts `60 ÷ 27 = 2.2` months',
          'If signs were decided by tossing a fair coin, runs would last about 2 on average'
        ],
        answer: 'Harbourne’s residuals behave much like coin tosses, so there is no sign of serial correlation. The other fund’s residuals clearly have a memory, which violates the independence of errors.' } },
      { p: 'The opposite pattern also exists. If the residuals switch sign almost every single period, like a saw blade, that is **negative serial correlation**. It is less common in finance but just as much a violation.' },
      { eg: 'A fair weather forecaster is sometimes too warm and sometimes too cold, at random. One who was too warm on each of the last thirteen days is missing something, and you could improve on the forecast yourself by knocking a degree off tomorrow’s.' },
      { trap: 'You cannot see serial correlation in a plot of residuals against fitted values, because the time order is lost. You need the plot in time order. For cross-sectional data, the row order usually has no meaning, so a run there may mean nothing.' },
      { key: 'Plot residuals against each X to locate a problem, against left-out variables to find what is missing, and in time order to detect serial correlation.' }
    ] },

    { id: 'qq-plot', h: 'The normal Q-Q plot: are the errors normal?', los: [4], blocks: [
      { p: 'You could draw a histogram of the residuals and compare it with a bell. The trouble is that a histogram is vague in the tails, exactly where we care most. The **normal Q-Q plot** makes the comparison sharp, because the eye is very good at one task: judging whether points lie on a straight line.' },
      { p: 'Q stands for quantile, which means a position in a ranked list: the lowest, the next lowest, the middle one and so on. The plot compares each residual with the value it would have in the same position if the residuals were perfectly normal.' },
      { def: ['Normal Q-Q plot', 'A plot of the ranked standardised residuals (vertical axis) against the values expected at the same ranks from a standard normal distribution (horizontal axis). If the residuals are normal, the points lie close to a straight 45-degree line.'] },
      { p: 'A **standardised residual** is a residual divided by its standard deviation, so that it is counted in standard deviations instead of in per cent. The simplest version divides every residual by the standard error of the estimate.' },
      { formula: 'Standardised residual = e_i ÷ s_e', name: 'Standardised residual (simple version)', vars: [['e_i', 'residual'], ['s_e', 'standard error of the estimate']], where: 'Software may use a refined version that also adjusts for how unusual the X values are. The chapter on extensions explains it.' },
      { worked: { title: 'Worked example: building a Q-Q plot from eight residuals', setup: 'Use the eight-month model: residuals −0.6, −0.7, 0.3, 0.8, −0.2, 0.4, 0.2 and −0.2, with a sum of squares of 1.86 and two independent variables.',
        steps: [
          'Standard error of the estimate: `s_e = √(1.86 ÷ (8 − 2 − 1)) = √(0.372) = 0.6099`',
          'Rank the residuals from lowest to highest: −0.7, −0.6, −0.2, −0.2, 0.2, 0.3, 0.4, 0.8',
          'Standardise each one. The lowest: `−0.7 ÷ 0.6099 = −1.15`. The highest: `0.8 ÷ 0.6099 = 1.31`',
          'Give each rank a cumulative probability. A common choice is `(rank − 0.5) ÷ n`. For rank 1: `0.5 ÷ 8 = 0.0625`. For rank 8: `7.5 ÷ 8 = 0.9375`',
          'Find the standard normal value with that probability below it. For 0.0625 it is −1.53, and for 0.9375 it is 1.53',
          'Plot the pairs: (−1.53, −1.15) is the first point and (1.53, 1.31) is the last'
        ],
        answer: 'Each point asks one question: is this residual about as large as a normal residual in this position should be? The eight points, listed below, stay reasonably near the line. With only eight, nobody could say more.' } },
      { table: { caption: 'The eight points of the Q-Q plot', head: ['Rank', 'Probability', 'Normal value (across)', 'Standardised residual (up)'], rows: [
        ['1', '0.0625', '−1.53', '−1.15'],
        ['2', '0.1875', '−0.89', '−0.98'],
        ['3', '0.3125', '−0.49', '−0.33'],
        ['4', '0.4375', '−0.16', '−0.33'],
        ['5', '0.5625', '0.16', '0.33'],
        ['6', '0.6875', '0.49', '0.49'],
        ['7', '0.8125', '0.89', '0.66'],
        ['8', '0.9375', '1.53', '1.31']
      ] } },
      { p: 'Now the full study. The next plot does the same for all 60 residuals of the three-factor model.' },
      { fig: { type: 'line', title: 'Harbourne’s 60 residuals hug the line, so normality looks reasonable', x: 'Expected value if normal', y: 'Standardised residual', xTicks: [-3, -2, -1, 0, 1, 2, 3], series: [{ name: 'Perfectly normal', pts: [[-3, -3], [3, 3]], dash: true }], marks: [[-2.39, -2.68], [-1.96, -1.83], [-1.73, -1.61], [-1.57, -1.47], [-1.44, -1.43], [-1.33, -1.39], [-1.24, -1.36], [-1.15, -1.18], [-1.07, -0.97], [-1, -0.87], [-0.93, -0.85], [-0.87, -0.8], [-0.81, -0.72], [-0.76, -0.58], [-0.7, -0.55], [-0.65, -0.36], [-0.6, -0.35], [-0.55, -0.33], [-0.5, -0.32], [-0.45, -0.28], [-0.41, -0.28], [-0.36, -0.23], [-0.32, -0.22], [-0.27, -0.21], [-0.23, -0.19], [-0.19, -0.18], [-0.15, -0.16], [-0.1, -0.09], [-0.06, -0.06], [-0.02, -0.04], [0.02, -0.01], [0.06, 0], [0.1, 0.06], [0.15, 0.11], [0.19, 0.14], [0.23, 0.19], [0.27, 0.21], [0.32, 0.26], [0.36, 0.28], [0.41, 0.34], [0.45, 0.36], [0.5, 0.37], [0.55, 0.37], [0.6, 0.37], [0.65, 0.38], [0.7, 0.4], [0.76, 0.53], [0.81, 0.54], [0.87, 0.66], [0.93, 0.85], [1, 0.93], [1.07, 0.96], [1.15, 1], [1.24, 1.2], [1.33, 1.44], [1.44, 1.58], [1.57, 1.59], [1.73, 1.93], [1.96, 2.16], [2.39, 2.39]].map(([x, y]) => ({ x, y, label: '' })), note: 'The end points wobble in every real sample. The lowest residual is −2.68 where a normal one would be about −2.39: nothing to worry about.' } },
      { h3: 'Reading the departures' },
      { p: 'Points that leave the line at the ends are telling you about the tails. Take the left end first. If a point lies **below** the line there, the actual residual is more negative than a normal one would be: the left tail is fatter than normal. At the right end, a point **above** the line is more positive than it should be: the right tail is fatter.' },
      { fig: { type: 'line', title: 'Fat tails bend away from the line at both ends, skewness bends to one side', x: 'Expected value if normal', y: 'Standardised residual', xTicks: [-2, -1, 0, 1, 2], series: [{ name: 'Fat tails', pts: [[-2, -3.4], [-1, -0.9], [0, 0], [1, 0.9], [2, 3.4]] }, { name: 'Right skew', pts: [[-2, -1.3], [-1, -0.9], [0, -0.2], [1, 0.9], [2, 3.2]] }, { name: 'Normal', pts: [[-2, -2], [2, 2]], dash: true }], note: 'Shapes drawn for illustration. Fat tails: below the line on the left, above it on the right. Right skew: above the line at both ends.' } },
      { table: { caption: 'What the ends of a Q-Q plot say', head: ['Left end', 'Right end', 'Meaning'], rows: [
        ['On the line', 'On the line', 'Normal'],
        ['Below', 'Above', 'Fat tails: more extreme residuals than normal, in both directions'],
        ['Above', 'Below', 'Thin tails: fewer extremes than normal'],
        ['Above', 'Above', 'Right (positive) skew: long right tail, short left tail'],
        ['Below', 'Below', 'Left (negative) skew: long left tail, short right tail']
      ] } },
      { p: 'A useful benchmark: in a normal distribution 5% of values lie below −1.65 and 5% above 1.65. Suppose the point at −1.65 on the horizontal axis has a standardised residual of −2.2. Then the worst 5% of residuals start at −2.2 standard deviations and not at −1.65. Bad surprises are bigger than the normal distribution admits. Financial returns often look like this.' },
      { trap: 'These readings assume that the residuals are on the vertical axis and the normal values on the horizontal axis, which is the usual layout. Some software swaps them, and then "above" and "below" swap too. Check the axis labels before you answer.' },
      { eg: 'Line up a class by height next to a line of mannequins built to the textbook average and spread. If each pupil is about as tall as the mannequin opposite, the class is "normal". If the last two pupils tower over their mannequins, the tall tail is fatter than the textbook says.' },
      { key: 'On a normal Q-Q plot, points on the line mean normal errors; below on the left and above on the right means fat tails.' }
    ] },

    { id: 'outliers', h: 'Outliers and what they look like on each plot', los: [4], blocks: [
      { p: 'An **outlier** is an observation far from the pattern of the rest. One is enough to cause trouble, because least squares squares the misses. A miss of 8 counts 64 times as much as a miss of 1, so the fitted plane will tilt a long way to please a single extreme point.' },
      { p: 'Let us create one. In month 50 the market rose 8.4% and the fund returned 10.2%. Suppose a tired assistant typed 1.02. One misplaced decimal point, one cell out of 240 in the dataset. Run the regression again.' },
      { table: { caption: 'One typing error in 60 months', head: ['', 'Correct data', 'With the typo'], rows: [
        ['Slope on MKT', '1.1357', '0.9400'],
        ['Slope on SIZE', '0.4746', '0.4774'],
        ['Slope on SPREAD', '−3.2529', '−5.0377'],
        ['Standard error of the estimate', '0.9049', '1.5001'],
        ['R-squared', '0.9602', '0.8818']
      ] } },
      { p: 'A fund that was more aggressive than the market now looks less aggressive than the market. Its sensitivity to credit spreads appears to have grown by half. Neither is true. And nothing in the coefficient table waves a flag: every slope is still highly significant. Only the plots give it away.' },
      { h3: 'On the residual plot' },
      { fig: { type: 'line', title: 'The typo stands far below the band', x: 'Fitted value (%)', y: 'Residual', xTicks: [-9, -6, -3, 0, 3, 6, 9], series: [{ name: 'Zero', pts: [[-9, 0], [11, 0]], dash: true }], marks: [[-6.13, 0.23], [4.51, -0.51], [2.73, 0.67], [3.28, 1.12], [1.69, -0.69], [-6.15, 1.55], [0.49, 0.51], [7.4, 0.5], [-1.67, -0.13], [-2.57, -0.03], [0.61, 0.59], [-3.27, -0.03], [5.89, -0.69], [-0.8, 0.5], [5.32, 0.38], [2.24, 0.56], [-1.33, 1.83], [-1.28, -1.12], [0.51, 1.49], [1.98, -0.28], [-7.59, -0.11], [1.47, 1.43], [1.84, -1.14], [1.85, 0.05], [-7.41, -0.09], [2.06, 1.24], [5.19, 1.11], [-4.3, -2.4], [-3.52, 0.62], [5.1, 2.4], [0.8, -0.3], [-3.02, -1.88], [3.24, 1.96], [3.82, 0.38], [1.98, -1.08], [-3.33, -0.67], [6.07, 0.43], [4.1, -0.3], [1.12, -0.22], [0.38, -0.38], [6.11, -0.21], [-2.26, -1.64], [2.12, 0.28], [-1.58, 1.08], [6.45, 0.85], [-2.43, -0.07], [-1.15, 0.95], [-3.89, -0.11], [0.5, -0.3], [9.25, -8.23], [8.59, 0.81], [-1.71, -0.99], [-0.53, -0.47], [-1.46, -0.34], [0.99, -1.59], [-4.38, -0.72], [-1, 0.1], [-1.13, -0.27], [9.47, 1.83], [1.94, 1.56]].map(([x, y]) => ({ x, y, label: y < -8 ? 'Month 50' : '' })), note: 'Month 50 is labelled. The other 59 residuals stay in a band around zero.' } },
      { worked: { title: 'Worked example: how extreme is it?', setup: 'With the typo in place, the model’s fitted value for month 50 is 9.25 and the standard error of the estimate is 1.5001.',
        steps: [
          'Residual: `1.02 − 9.25 = −8.23`',
          'Standardised residual: `−8.23 ÷ 1.5001 = −5.49`',
          'For comparison, the next largest of the other 59 is 1.60 in size',
          'Under a normal distribution, only about 5% of values lie beyond 2 in size, and a value beyond 5 should practically never appear in 60 draws'
        ],
        answer: 'A standardised residual of −5.49 cannot be dismissed as bad luck. Go back to the source and check that month.' } },
      { h3: 'On the Q-Q plot' },
      { p: 'The typo appears as the bottom-left point, dropped far below the line: −5.49 where a normal sample of this size would show about −2.39. The remaining points form a line that is flatter than 45 degrees. That is a side effect. The outlier has inflated the standard error of the estimate, so every other residual looks small when divided by it.' },
      { h3: 'On the scatterplots' },
      { p: 'In the scatterplot of FUND against MKT, the bad month sits alone at the lower right: a very strong market with almost no fund return. This is often the quickest place to see it, and you can see it before running any regression.' },
      { table: { caption: 'One outlier, three plots', head: ['Plot', 'What an outlier looks like'], rows: [
        ['Scatterplot matrix', 'A point away from the cloud, usually visible in several cells at once'],
        ['Residuals against fitted values', 'A point far above or below the band'],
        ['Normal Q-Q plot', 'The first or last point far off the line, with the rest often flatter than 45 degrees']
      ] } },
      { h3: 'What to do about an outlier' },
      { list: [
        '**Check it first.** Is it a typing error, a unit error, a share split or a wrong date? If so, correct it.',
        '**If it is genuine, ask why.** A takeover or a market crash may be a real part of the world you want to describe. Or it may be a one-off that calls for its own explanation.',
        '**Run the model with and without it.** If the conclusions survive, say so. If they change, your result rests on one observation, and the reader needs to know.',
        '**Do not delete it just because it is inconvenient.** Removing honest data to improve a t-statistic is misleading.'
      ] },
      { h3: 'Unusual Y and unusual X' },
      { p: 'There are two ways to be unusual. An observation can have a strange Y given its Xs: that is an outlier, and it has a large residual. Or it can have an extreme X value: that is a **high-leverage** point, sitting far out on the end of the see-saw where a small push has a big effect. Month 50 was dangerous because it was both: the market’s 8.4% was the highest in the sample.' },
      { p: 'A high-leverage point can even pull the plane so close to itself that its residual looks small. So residual plots alone can miss it. The chapter on extensions gives precise measures of leverage and influence. For now, know the difference, and know that an outlier matters most when the X values are extreme as well.' },
      { trap: 'An outlier is not automatically influential, and an influential point does not always have a large residual. "Large residual" describes how badly the model fits a point. "Influential" describes how much the model changes when the point is removed.' },
      { key: 'One bad point can bend every slope; it shows as a lonely dot on the scatterplot, far from the residual band, and at the end of the Q-Q plot far off the line.' }
    ] },

    { id: 'full-diagnosis', h: 'Putting it together: a full check of the Harbourne model', los: [0, 3, 4], blocks: [
      { p: 'Here is the whole routine in one place. In an exam vignette you will be given some of these plots or a description of them, and asked which assumption is in doubt. Work in this order, because an early problem can create a false alarm later.' },
      { list: [
        '**Outliers first.** One bad point can imitate a fan, a curve or a fat tail.',
        '**Then linearity.** A missed curve contaminates the residuals, and can look like serial correlation or uneven variance.',
        '**Then constant variance and independence,** which decide whether the standard errors can be trusted.',
        '**Then normality,** which matters least when the sample is large.',
        '**Relations among the Xs** can be checked at any time, since they do not involve the residuals at all.'
      ] },
      { worked: { title: 'Worked example: the Harbourne three-factor model, checked line by line', setup: 'Correct data, 60 months, three independent variables. Use the plots and figures from the previous sections.',
        steps: [
          'Outliers: the most extreme standardised residuals are −2.68 and 2.39. Three of the 60 are beyond 2 in size, which is `3 ÷ 60 = 5%`, about what a normal distribution predicts. No action',
          'Linearity: residuals against fitted values form a level band with no curve. Acceptable',
          'Constant variance: standard deviations by thirds are 1.07, 0.72 and 0.86, with no steady widening. Acceptable',
          'Independence of errors: 27 runs in 60 months, close to a coin-toss pattern. Acceptable',
          'Normality: the points on the Q-Q plot follow the line. Also, 44 of the 60 residuals are within 1 standard error of zero, or `44 ÷ 60 = 73%`, near the 68% of a normal distribution. Acceptable',
          'Independent variables: the largest correlation between two of them is −0.705, and nothing is close to an exact relationship. Acceptable, with a note that MKT and SPREAD overlap'
        ],
        answer: 'No plot gives a reason to doubt the assumptions. The t-tests from the printout can be taken at face value: market, size and credit exposure explain this fund, and the leftover 0.07% a month is not distinguishable from zero.' } },
      { p: 'Notice the careful wording. We say that there is "no evidence of a violation". We do not say that the assumptions "are proved". Plots can reveal trouble, but they can never certify its absence, and a small sample can hide a great deal.' },
      { h3: 'From symptom to assumption' },
      { table: { caption: 'If the question describes this, think of that', head: ['Description in the question', 'Assumption in doubt'], rows: [
        ['"Residuals are larger for larger companies"', 'Homoskedasticity'],
        ['"Residuals are positive at low and high values of X and negative in between"', 'Linearity'],
        ['"Months with positive residuals tend to follow each other"', 'Independence of errors'],
        ['"Points on the Q-Q plot fall well below the line at the left and well above it at the right"', 'Normality (fat tails)'],
        ['"One factor is the sum of two others in the model"', 'Independence of the independent variables (exact linear relationship)'],
        ['"Two factors have a correlation of 0.95"', 'None violated, but multicollinearity is a concern']
      ] } },
      { trap: 'Do not mix up a violated assumption with an insignificant variable. A slope that is not significant breaks no assumption. A model can meet every assumption and explain almost nothing, and a model with an R-squared of 0.96 can violate several.' },
      { p: 'You now have a model you can write down, read and check by eye. What remains is to ask how good it is compared with its rivals (the next chapter), to replace eyeballing with formal tests and to fix what fails (model misspecification), and to handle influential points, yes-or-no variables and yes-or-no outcomes (extensions).' },
      { key: 'Check outliers, linearity, variance, independence and normality in that order, and match each pattern in a plot to the one assumption it puts in doubt.' }
    ] }
  ],
  recap: [
    'Multiple regression explains one dependent variable with two or more independent variables, and is used to explain relationships, test ideas and forecast.',
    'A continuous dependent variable suits multiple linear regression; a yes-or-no dependent variable calls for logistic regression.',
    'The process is a loop: choose variables for a reason, estimate, check the residuals, judge the fit, then use the model.',
    'Least squares picks the intercept and slopes together so that the sum of squared residuals is as small as possible.',
    'A partial slope is the expected change in Y for a one-unit rise in one X, holding the other Xs constant.',
    'A partial slope differs from the simple slope whenever a left-out variable affects Y and is related to the X you kept.',
    'The intercept is expected Y when every X is zero; in a factor model of a fund it is the estimate of alpha.',
    'Slopes carry units, so judge importance by the effect of a typical move, not by the size of the slope.',
    'The five assumptions are linearity, constant error variance, independent errors, normal errors, and independent variables that are not random and have no exact linear relationship.',
    'Uneven variance and serial correlation mainly damage the standard errors and tests; a wrong functional form or a missing related variable damages the coefficients themselves.',
    'Residuals against fitted values: a level band is healthy, a curve questions linearity, and a fan questions constant variance.',
    'Residuals in time order reveal serial correlation as long runs of one sign; residuals against a left-out variable reveal whether it belongs in the model.',
    'On a normal Q-Q plot, points below the line at the left and above it at the right mean fatter tails than normal.',
    'An outlier is a lonely point on every plot, and it can change all the slopes, most of all when its X values are extreme too.'
  ],
  formulas: [
    ['Multiple linear regression model', 'Y_i = b_0 + b_1 X_(1i) + b_2 X_(2i) + ... + b_k X_(ki) + ε_i'],
    ['Estimated regression equation', 'Fitted Y_i = b_0 + b_1 X_(1i) + b_2 X_(2i) + ... + b_k X_(ki)'],
    ['Residual', 'e_i = Y_i − Fitted Y_i'],
    ['Residual degrees of freedom', 'df = n − k − 1'],
    ['Sum of squared errors', 'SSE = Σ_(i=1)^n e_i^2'],
    ['Combined effect of several changes', 'Change in fitted Y = b_1 × ΔX_1 + b_2 × ΔX_2 + ... + b_k × ΔX_k'],
    ['Simple slope when a variable is left out', 'Simple slope = b_1 + b_2 × d'],
    ['t-statistic for one coefficient', 't = (b_j − B_j) ÷ s_(b_j)'],
    ['R-squared', 'R^2 = 1 − SSE ÷ SST'],
    ['Standard error of the estimate', 's_e = √(SSE ÷ (n − k − 1))'],
    ['Standardised residual (simple version)', 'Standardised residual = e_i ÷ s_e']
  ],
  glossary: [
    ['Multiple linear regression', 'A model that explains one dependent variable with an intercept, two or more independent variables and an error term.'],
    ['Dependent variable', 'The variable being explained, written Y.'],
    ['Independent variable', 'A variable used to explain Y, written X; also called a regressor, predictor or factor.'],
    ['Partial slope coefficient', 'The expected change in Y for a one-unit rise in one X with the other Xs held constant.'],
    ['Intercept', 'The expected value of Y when all independent variables are zero.'],
    ['Error term', 'The unseen gap between Y and the true regression relationship.'],
    ['Residual', 'The visible gap between the actual Y and the value fitted by the estimated model.'],
    ['Ordinary least squares', 'The method that chooses coefficients to minimise the sum of squared residuals.'],
    ['Degrees of freedom', 'Observations left over after estimating the coefficients: n minus k minus 1.'],
    ['Parsimony', 'Using the fewest variables that do the job.'],
    ['Omitted variable bias', 'The distortion of a slope when a variable that matters, and is related to the included X, is left out.'],
    ['Homoskedasticity', 'Errors have the same variance for all observations.'],
    ['Heteroskedasticity', 'Error variance changes from one observation to another.'],
    ['Serial correlation', 'Errors are correlated from one period to the next; also called autocorrelation.'],
    ['Perfect collinearity', 'One independent variable is an exact linear combination of others, so no unique estimates exist.'],
    ['Multicollinearity', 'Two or more independent variables are highly but not exactly related, which inflates standard errors.'],
    ['Scatterplot matrix', 'A grid of scatterplots for every pair of variables.'],
    ['Standardised residual', 'A residual divided by its standard deviation, so that it is counted in standard deviations.'],
    ['Normal Q-Q plot', 'A plot of ranked standardised residuals against the values expected from a normal distribution.'],
    ['Fat tails', 'More extreme values than a normal distribution would produce.'],
    ['Outlier', 'An observation far from the pattern of the rest, usually with a large residual.'],
    ['High-leverage point', 'An observation with an extreme value of an independent variable.'],
    ['Logistic regression', 'A regression for a yes-or-no dependent variable that models the probability of the event.']
  ],
  checks: [
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0);return S(x,x)})()', '90'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0);return S(z,z)})()', '0.58'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0);return S(x,z)})()', '−5.4'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0);return S(x,y)})()', '115.2'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0);return S(z,y)})()', '−7.68'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0);return m(y)})()', '1.4'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0);return S(x,y)/S(x,x)})()', '1.28'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0);return S(x,z)/S(x,x)})()', '−0.06'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0);return S(x,y)/S(x,x)-0-(()=>{const D=S(x,x)*S(z,z)-S(x,z)**2;return (S(x,y)*S(z,z)-S(z,y)*S(x,z))/D})()})()', '0.18'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),D=S(x,x)*S(z,z)-S(x,z)**2,b1=(S(x,y)*S(z,z)-S(z,y)*S(x,z))/D,b2=(S(z,y)*S(x,x)-S(x,y)*S(x,z))/D,b0=m(y)-b1*m(x)-b2*m(z);return D})()', '23.04'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),D=S(x,x)*S(z,z)-S(x,z)**2,b1=(S(x,y)*S(z,z)-S(z,y)*S(x,z))/D,b2=(S(z,y)*S(x,x)-S(x,y)*S(x,z))/D,b0=m(y)-b1*m(x)-b2*m(z);return b1})()', '1.10'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),D=S(x,x)*S(z,z)-S(x,z)**2,b1=(S(x,y)*S(z,z)-S(z,y)*S(x,z))/D,b2=(S(z,y)*S(x,x)-S(x,y)*S(x,z))/D,b0=m(y)-b1*m(x)-b2*m(z);return b2})()', '−3.00'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),D=S(x,x)*S(z,z)-S(x,z)**2,b1=(S(x,y)*S(z,z)-S(z,y)*S(x,z))/D,b2=(S(z,y)*S(x,x)-S(x,y)*S(x,z))/D,b0=m(y)-b1*m(x)-b2*m(z);return b0})()', '0.30'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),D=S(x,x)*S(z,z)-S(x,z)**2,b1=(S(x,y)*S(z,z)-S(z,y)*S(x,z))/D,b2=(S(z,y)*S(x,x)-S(x,y)*S(x,z))/D,b0=m(y)-b1*m(x)-b2*m(z);return S(x,y)*S(z,z)-S(z,y)*S(x,z)})()', '25.344'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),D=S(x,x)*S(z,z)-S(x,z)**2,b1=(S(x,y)*S(z,z)-S(z,y)*S(x,z))/D,b2=(S(z,y)*S(x,x)-S(x,y)*S(x,z))/D,b0=m(y)-b1*m(x)-b2*m(z);return S(z,y)*S(x,x)-S(x,y)*S(x,z)})()', '−69.12'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),D=S(x,x)*S(z,z)-S(x,z)**2,b1=(S(x,y)*S(z,z)-S(z,y)*S(x,z))/D,b2=(S(z,y)*S(x,x)-S(x,y)*S(x,z))/D,b0=m(y)-b1*m(x)-b2*m(z);return b0+b1*x[0]+b2*z[0]})()', '−5.3'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),D=S(x,x)*S(z,z)-S(x,z)**2,b1=(S(x,y)*S(z,z)-S(z,y)*S(x,z))/D,b2=(S(z,y)*S(x,x)-S(x,y)*S(x,z))/D,b0=m(y)-b1*m(x)-b2*m(z);return y[0]-b0-b1*x[0]-b2*z[0]})()', '−0.6'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),D=S(x,x)*S(z,z)-S(x,z)**2,b1=(S(x,y)*S(z,z)-S(z,y)*S(x,z))/D,b2=(S(z,y)*S(x,x)-S(x,y)*S(x,z))/D,b0=m(y)-b1*m(x)-b2*m(z);return b0+b1*x[1]+b2*z[1]})()', '4.7'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),D=S(x,x)*S(z,z)-S(x,z)**2,b1=(S(x,y)*S(z,z)-S(z,y)*S(x,z))/D,b2=(S(z,y)*S(x,x)-S(x,y)*S(x,z))/D,b0=m(y)-b1*m(x)-b2*m(z);return y[1]-b0-b1*x[1]-b2*z[1]})()', '−0.7'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),D=S(x,x)*S(z,z)-S(x,z)**2,b1=(S(x,y)*S(z,z)-S(z,y)*S(x,z))/D,b2=(S(z,y)*S(x,x)-S(x,y)*S(x,z))/D,b0=m(y)-b1*m(x)-b2*m(z);return b0+b1*x[2]+b2*z[2]})()', '3.1'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),D=S(x,x)*S(z,z)-S(x,z)**2,b1=(S(x,y)*S(z,z)-S(z,y)*S(x,z))/D,b2=(S(z,y)*S(x,x)-S(x,y)*S(x,z))/D,b0=m(y)-b1*m(x)-b2*m(z);return y[2]-b0-b1*x[2]-b2*z[2]})()', '0.3'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),D=S(x,x)*S(z,z)-S(x,z)**2,b1=(S(x,y)*S(z,z)-S(z,y)*S(x,z))/D,b2=(S(z,y)*S(x,x)-S(x,y)*S(x,z))/D,b0=m(y)-b1*m(x)-b2*m(z);return b0+b1*x[3]+b2*z[3]})()', '3.6'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),D=S(x,x)*S(z,z)-S(x,z)**2,b1=(S(x,y)*S(z,z)-S(z,y)*S(x,z))/D,b2=(S(z,y)*S(x,x)-S(x,y)*S(x,z))/D,b0=m(y)-b1*m(x)-b2*m(z);return y[3]-b0-b1*x[3]-b2*z[3]})()', '0.8'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),D=S(x,x)*S(z,z)-S(x,z)**2,b1=(S(x,y)*S(z,z)-S(z,y)*S(x,z))/D,b2=(S(z,y)*S(x,x)-S(x,y)*S(x,z))/D,b0=m(y)-b1*m(x)-b2*m(z);return b0+b1*x[4]+b2*z[4]})()', '1.2'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),D=S(x,x)*S(z,z)-S(x,z)**2,b1=(S(x,y)*S(z,z)-S(z,y)*S(x,z))/D,b2=(S(z,y)*S(x,x)-S(x,y)*S(x,z))/D,b0=m(y)-b1*m(x)-b2*m(z);return y[4]-b0-b1*x[4]-b2*z[4]})()', '−0.2'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),D=S(x,x)*S(z,z)-S(x,z)**2,b1=(S(x,y)*S(z,z)-S(z,y)*S(x,z))/D,b2=(S(z,y)*S(x,x)-S(x,y)*S(x,z))/D,b0=m(y)-b1*m(x)-b2*m(z);return b0+b1*x[5]+b2*z[5]})()', '−5.0'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),D=S(x,x)*S(z,z)-S(x,z)**2,b1=(S(x,y)*S(z,z)-S(z,y)*S(x,z))/D,b2=(S(z,y)*S(x,x)-S(x,y)*S(x,z))/D,b0=m(y)-b1*m(x)-b2*m(z);return y[5]-b0-b1*x[5]-b2*z[5]})()', '0.4'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),D=S(x,x)*S(z,z)-S(x,z)**2,b1=(S(x,y)*S(z,z)-S(z,y)*S(x,z))/D,b2=(S(z,y)*S(x,x)-S(x,y)*S(x,z))/D,b0=m(y)-b1*m(x)-b2*m(z);return b0+b1*x[6]+b2*z[6]})()', '0.8'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),D=S(x,x)*S(z,z)-S(x,z)**2,b1=(S(x,y)*S(z,z)-S(z,y)*S(x,z))/D,b2=(S(z,y)*S(x,x)-S(x,y)*S(x,z))/D,b0=m(y)-b1*m(x)-b2*m(z);return y[6]-b0-b1*x[6]-b2*z[6]})()', '0.2'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),D=S(x,x)*S(z,z)-S(x,z)**2,b1=(S(x,y)*S(z,z)-S(z,y)*S(x,z))/D,b2=(S(z,y)*S(x,x)-S(x,y)*S(x,z))/D,b0=m(y)-b1*m(x)-b2*m(z);return b0+b1*x[7]+b2*z[7]})()', '8.1'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),D=S(x,x)*S(z,z)-S(x,z)**2,b1=(S(x,y)*S(z,z)-S(z,y)*S(x,z))/D,b2=(S(z,y)*S(x,x)-S(x,y)*S(x,z))/D,b0=m(y)-b1*m(x)-b2*m(z);return y[7]-b0-b1*x[7]-b2*z[7]})()', '−0.2'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),s=(a,b,c)=>y.reduce((p,q,i)=>p+(q-a-b*x[i]-c*z[i])**2,0);return s(0.3,1.1,-3)})()', '1.86'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),s=(a,b,c)=>y.reduce((p,q,i)=>p+(q-a-b*x[i]-c*z[i])**2,0);return s(0.5,1.1,-3)})()', '2.18'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),s=(a,b,c)=>y.reduce((p,q,i)=>p+(q-a-b*x[i]-c*z[i])**2,0);return s(0.3,1.2,-3)})()', '2.84'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),s=(a,b,c)=>y.reduce((p,q,i)=>p+(q-a-b*x[i]-c*z[i])**2,0);return s(0.3,1.1,-2)})()', '2.44'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),s=(a,b,c)=>y.reduce((p,q,i)=>p+(q-a-b*x[i]-c*z[i])**2,0);return Math.sqrt(s(0.3,1.1,-3)/5)})()', '0.6099'],
    ['(()=>{const x=[-4,4,2,3,0,-4,1,6],z=[0.4,0,-0.2,0,-0.3,0.3,0.2,-0.4],y=[-5.9,4,3.4,4.4,1,-4.6,1,7.9],m=a=>a.reduce((p,q)=>p+q)/a.length,S=(a,b)=>a.reduce((p,q,i)=>p+(q-m(a))*(b[i]-m(b)),0),s=(a,b,c)=>y.reduce((p,q,i)=>p+(q-a-b*x[i]-c*z[i])**2,0);return s(0.3,1.1,-3)/5})()', '0.372'],
    ['60-3-1', '56'],
    ['-3/100', '−0.03'],
    ['-3*0.25', '−0.75'],
    ['1.1*2+3*0.1', '2.50'],
    ['0.0739/0.1212', '0.61'],
    ['0.4746/0.0590', '8.04'],
    ['-3.2529/0.9031', '−3.60'],
    ['(1.1357-1)/0.0535', '2.54'],
    ['2.003*0.9031', '1.8089'],
    ['-3.2529-2.003*0.9031', '−5.0618'],
    ['-3.2529+2.003*0.9031', '−1.4440'],
    ['1.1357*2', '2.2714'],
    ['-0.4746', '−0.4746'],
    ['-3.2529*0.1', '−0.3253'],
    ['0.0739+1.1357*2-0.4746-3.2529*0.1', '1.5454'],
    ['0.9-(0.0739+1.1357*2-0.4746-3.2529*0.1)', '−0.65'],
    ['1-45.851/1153.064', '0.9602'],
    ['Math.sqrt(45.851/56)', '0.9049'],
    ['1.1357*3.1524', '3.58'],
    ['0.4746*2.0423', '0.97'],
    ['-3.2529*0.184', '−0.60'],
    ['-0.3319/0.7121', '−0.47'],
    ['0.7121/0.0535', '13.3'],
    ['36/6', '6'],
    ['60/27', '2.2'],
    ['0.5/8', '0.0625'],
    ['7.5/8', '0.9375'],
    ['1.02-9.25', '−8.23'],
    ['-8.23/1.5001', '−5.49'],
    ['3/60*100', '5'],
    ['44/60*100', '73'],
    ['60*4', '240'],
    ['-0.7/Math.sqrt(1.86/5)', '−1.15'],
    ['-0.6/Math.sqrt(1.86/5)', '−0.98'],
    ['-0.2/Math.sqrt(1.86/5)', '−0.33'],
    ['0.2/Math.sqrt(1.86/5)', '0.33'],
    ['0.3/Math.sqrt(1.86/5)', '0.49'],
    ['0.4/Math.sqrt(1.86/5)', '0.66'],
    ['0.8/Math.sqrt(1.86/5)', '1.31'],
    ['(()=>{const cdf=t=>{let s=0;const n=2000,h=t/n;for(let i=0;i<n;i++){const u=(i+0.5)*h;s+=Math.exp(-u*u/2)*h}return 0.5+s/Math.sqrt(2*Math.PI)};let lo=-6,hi=6;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(cdf(m)<0.5/8)lo=m;else hi=m}return lo})()', '−1.53'],
    ['(()=>{const cdf=t=>{let s=0;const n=2000,h=t/n;for(let i=0;i<n;i++){const u=(i+0.5)*h;s+=Math.exp(-u*u/2)*h}return 0.5+s/Math.sqrt(2*Math.PI)};let lo=-6,hi=6;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(cdf(m)<1.5/8)lo=m;else hi=m}return lo})()', '−0.89'],
    ['(()=>{const cdf=t=>{let s=0;const n=2000,h=t/n;for(let i=0;i<n;i++){const u=(i+0.5)*h;s+=Math.exp(-u*u/2)*h}return 0.5+s/Math.sqrt(2*Math.PI)};let lo=-6,hi=6;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(cdf(m)<2.5/8)lo=m;else hi=m}return lo})()', '−0.49'],
    ['(()=>{const cdf=t=>{let s=0;const n=2000,h=t/n;for(let i=0;i<n;i++){const u=(i+0.5)*h;s+=Math.exp(-u*u/2)*h}return 0.5+s/Math.sqrt(2*Math.PI)};let lo=-6,hi=6;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(cdf(m)<3.5/8)lo=m;else hi=m}return lo})()', '−0.16'],
    ['(()=>{const cdf=t=>{let s=0;const n=2000,h=t/n;for(let i=0;i<n;i++){const u=(i+0.5)*h;s+=Math.exp(-u*u/2)*h}return 0.5+s/Math.sqrt(2*Math.PI)};let lo=-6,hi=6;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(cdf(m)<7.5/8)lo=m;else hi=m}return lo})()', '1.53'],
    ['(()=>{const cdf=t=>{let s=0;const n=2000,h=t/n;for(let i=0;i<n;i++){const u=(i+0.5)*h;s+=Math.exp(-u*u/2)*h}return 0.5+s/Math.sqrt(2*Math.PI)};let lo=-6,hi=6;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(cdf(m)<0.5/60)lo=m;else hi=m}return lo})()', '−2.39'],
    ['[2.23,1.76,1.64,1.35,0.4,0.66,0.44,-0.64,0.14,-0.68,0.08,-0.44].reduce((p,q)=>p+q)/12', '0.58'],
    ['[-0.62,-1.04,-0.94,-2.02,-1.63,-0.81,-2.18,-0.51,-1.92,-0.42,-1.27,-0.23].reduce((p,q)=>p+q)/12', '−1.13'],
    ['[-0.61,-1.24,0.24,0.47,0.05,0.07,0.55,0.78,1.61,1.05,1.83,1.85].reduce((p,q)=>p+q)/12', '0.55'],
    ['(()=>{const a=[0.1,0.54,-0.19,0.05,0.19,0.16,-0.93,0.19,1.45,-1.52,1.13,0.26],m=a.reduce((p,q)=>p+q)/12;return Math.sqrt(a.reduce((p,q)=>p+(q-m)**2,0)/11)})()', '0.79'],
    ['(()=>{const a=[-0.74,2.81,1.23,-1.79,0.23,1.08,-0.21,1.34,-0.01,1.45,3.03,-1.36],m=a.reduce((p,q)=>p+q)/12;return Math.sqrt(a.reduce((p,q)=>p+(q-m)**2,0)/11)})()', '1.51'],
    ['(()=>{const a=[0.57,-0.96,0.4,-2.8,-1.37,-0.41,2.48,3.29,-3.62,-2.2,2.11,-5.99],m=a.reduce((p,q)=>p+q)/12;return Math.sqrt(a.reduce((p,q)=>p+(q-m)**2,0)/11)})()', '2.71'],
    ['(()=>{const a=[0.34,0.48,1.75,0.25,-0.65,-2.42,0,-0.26,0.77,0.17,-1.66,0.31,-1.46,-0.3,-0.21,0.19,-0.29,1.96,0.84,-1.23],m=a.reduce((p,q)=>p+q)/20;return Math.sqrt(a.reduce((p,q)=>p+(q-m)**2,0)/19)})()', '1.07'],
    ['(()=>{const a=[-0.32,-0.25,-0.2,0.37,0.33,-0.16,0.05,-0.33,1.44,-1.26,0.34,-0.05,-0.08,-0.19,-1.07,1.31,0.87,-0.15,0.34,1.43],m=a.reduce((p,q)=>p+q)/20;return Math.sqrt(a.reduce((p,q)=>p+(q-m)**2,0)/19)})()', '0.72'],
    ['(()=>{const a=[-1.29,-0.53,0.13,0.59,0.49,0.1,1.09,-0.88,-1.33,2.16,-0.04,-0.73,0.34,-0.77,0.23,-0.79,-0,-0.17,0.91,-0.5],m=a.reduce((p,q)=>p+q)/20;return Math.sqrt(a.reduce((p,q)=>p+(q-m)**2,0)/19)})()', '0.86'],
    ['[0.97,-2.19,0.8,-2.1,-2,-1.28,-3.06,-1.62,-2.48,-0.98,-1.21,-1.31,-1.11].reduce((p,q)=>p+q)/13', '−1.35'],
    ['[-1.02,0.22,0.95,1.17,0.92,1.85,2.33,1.7,3.5,1.97,0.08,1.54,1.21,-0.9,1.16,0.78,0.78,-0.53,-0.13,1.33,-0.79,2.41].reduce((p,q)=>p+q)/22', '0.93'],
    ['[1.08,0.75,0.21,0.74,0.65,1.02,0.96,0.62,0.47,0.25,0.28,0.15,0.07,-0.43,-0.64,0.15,-0.08,-0.43,-0.19,0.45,-0.13,-0.14,-0.32,-0.93,-0.46,-0.36,-0.23,-0.45,-0.15,-0.29,-0.26,-0.61,-0.97,-0.26,-0.38,-0.16].reduce((n,v,i,a)=>n+(i&&v*a[i-1]<0?1:0),1)', '6'],
    ['[0.250,-1.329,0.594,0.492,-0.192,1.747,-0.081,-0.005,0.189,0.309,0.337,0.173,-0.727,0.366,-0.037,0.126,1.955,-1.226,1.436,-0.529,0.338,0.870,-1.066,-0.145,0.482,1.307,0.341,-2.424,0.765,2.160,0.050,-1.657,1.086,0.097,-1.291,-0.257,-0.790,-0.882,-0.050,-0.160,-0.767,-1.461,0.338,0.843,0.233,-0.206,0.329,0.001,-0.330,-0.501,-0.168,-0.299,-0.255,-0.287,-1.262,-0.647,-0.197,-0.320,0.908,1.427].reduce((n,v,i,a)=>n+(i&&v*a[i-1]<0?1:0),1)', '27']
  ]
});
