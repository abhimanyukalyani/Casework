/* Level II Quantitative Methods, Learning Module 3: Model Misspecification.
   Original teaching text written for this site. */
LESSON('r2-quant-03', {
  minutes: 100,
  why: 'A regression printout always looks confident, even when the model behind it is wrong. This chapter teaches you to doubt it properly: how a badly built model distorts the coefficients, how badly behaved errors distort the t-statistics and F-statistic, which test catches each problem, and which repair fits. The next chapters on extended regression and time series lean on these ideas constantly, and exam vignettes love to hand you a printout with a hidden fault.',
  before: ['r2-quant-01', 'r2-quant-02', 'r1-quant-07'],
  outcomes: [
    'Describe how misspecifying a model affects the results of a regression, and how to avoid the common forms of misspecification',
    'Explain the types of heteroskedasticity, how heteroskedasticity affects statistical inference, how to test for it and how to correct for it',
    'Explain serial correlation, how it affects statistical inference, how to test for it and how to correct for it',
    'Explain multicollinearity, how it affects regression analysis, how to detect it and what can be done about it'
  ],
  sections: [
    { id: 'running-model', h: 'What misspecification means, and the model we use all chapter', los: [0], blocks: [
      { p: 'A regression is a simplified story about how the world works: "this fund’s return depends on the market, on fuel prices and on freight rates". **Model specification** means choosing that story: which variables go in, in what form, and over which data. A model is **misspecified** when the story is wrong in a way that spoils the results.' },
      { eg: 'A tailor can sew perfectly and still ruin a suit if the measurements were wrong. Least squares is the sewing: it always finds the best-fitting line for the variables you gave it. It never tells you that you measured the wrong things.' },
      { p: 'A regression gives you two kinds of output, and they can fail separately. The first is the **estimates**: the coefficients. The second is the **inference**: the standard errors, t-statistics, F-statistic and p-values that tell you how much to trust the estimates. Keep asking which of the two a problem damages. That question organises the whole chapter.' },
      { h3: 'Two words we need: unbiased and consistent' },
      { list: [
        '**Unbiased:** if you could repeat the study many times with fresh samples, the estimates would average out to the true value. No systematic lean in either direction.',
        '**Consistent:** as the sample grows, the estimate closes in on the true value. An inconsistent estimate stays wrong however much data you collect.'
      ] },
      { p: 'Remember what the previous two chapters assumed about a multiple regression: the relationship is linear in the coefficients; the errors have the same variance for every observation (homoskedasticity); the errors are independent of one another; the errors are normally distributed; and the independent variables are not random and have no exact linear relationship among themselves. This chapter is about what happens when these fail.' },
      { h3: 'The running model' },
      { p: 'An analyst studies the invented Tern Fund, which owns shipping and logistics companies. The data are 100 monthly observations, all in per cent. The dependent variable is the fund’s return minus the risk-free rate. There are three independent variables.' },
      { formula: 'R_t = b₀ + b₁ × MKT_t + b₂ × FUEL_t + b₃ × FRT_t + ε_t', name: 'The Tern Fund regression', vars: [['R_t', 'fund return minus the risk-free rate in month t, in %'], ['MKT_t', 'market return minus the risk-free rate, in %'], ['FUEL_t', 'change in the price of marine fuel, in %'], ['FRT_t', 'change in a freight rate index, in %'], ['ε_t', 'the error term: everything the model leaves out']] },
      { table: { caption: 'The printout as it first came out of the software (`n = 100, k = 3`)', head: ['Variable', 'Coefficient', 'Standard error', 't-statistic'], rows: [
        ['Intercept', '0.12', '0.30', '0.40'],
        ['MKT', '0.95', '0.11', '8.64'],
        ['FUEL', '−0.20', '0.07', '−2.86'],
        ['FRT', '0.21', '0.10', '2.10']
      ] } },
      { worked: { title: 'Worked example: reading the first printout', setup: 'R-squared is 0.52. Test the whole model and each slope at the 5% level. The critical F with 3 and 96 degrees of freedom is 2.70, and the two-tailed critical t with 96 degrees of freedom is 1.985.',
        steps: [
          'Residual degrees of freedom: `n − k − 1 = 100 − 3 − 1 = 96`',
          'F-statistic from R-squared: `F = (0.52 ÷ 3) ÷ ((1 − 0.52) ÷ 96) = **34.67**`, far above 2.70, so the slopes are jointly significant',
          'MKT: `t = 0.95 ÷ 0.11 = 8.64`, above 1.985, significant',
          'FUEL: `t = −0.20 ÷ 0.07 = −2.86`, beyond −1.985, significant',
          'FRT: `t = 0.21 ÷ 0.10 = 2.10`, above 1.985, significant',
          'Adjusted R-squared: `1 − (1 − 0.52) × (99 ÷ 96) = 0.505`'
        ],
        answer: 'On the face of it, all three drivers matter. By the end of the chapter two of these three verdicts will have fallen, without a single coefficient changing. That is what bad inference looks like.' } },
      { p: 'One more distinction. The **error** `ε_t` is the true, unseen gap between the fund’s return and the true model. The **residual** `e_t` is our estimate of it: the actual return minus the fitted return. We can never look at the errors, so every test in this chapter looks at the residuals instead and asks whether they show a pattern. Good residuals look like noise.' },
      { trap: 'A high R-squared or a huge F-statistic is not evidence that the model is well specified. Both are calculated on the assumption that it is.' },
      { key: 'Misspecification can damage the estimates, the inference or both; for each problem, ask which one, then look for a pattern in the residuals.' }
    ] },

    { id: 'good-specification', h: 'Five principles of good model specification', los: [0], blocks: [
      { p: 'It is far cheaper to avoid a bad model than to repair one. Five principles guide you before you run anything, and the exam likes to describe an analyst’s behaviour and ask which principle was broken.' },
      { list: [
        '**Grounded in economic reasoning.** You should be able to say why each variable belongs before you see its t-statistic. Shipping companies burn fuel, so fuel prices belong in the Tern Fund model.',
        '**Parsimonious.** Use few variables and make each one earn its place. Parsimonious means "as simple as will do the job", not "as short as possible".',
        '**Works out of sample.** The model must perform on data that were not used to build it. A model that only explains its own sample has memorised, not learned.',
        '**Right functional form.** If the relationship is curved, the model must allow for a curve, for example through a logarithm or a squared term.',
        '**Meets the regression assumptions.** Check for heteroskedasticity, serial correlation and multicollinearity, and revise the model or the standard errors if they appear.'
      ] },
      { h3: 'Why economic reasoning comes first' },
      { p: 'Suppose you try 40 unrelated variables, each tested at the 5% level. Even if none of them has any real link to the fund, about `40 × 0.05 = 2` will look significant by pure luck. Pick those two, write a story around them, and you have a model built from noise. This is **data mining** (or data snooping). Starting from a reason protects you, because a lucky variable rarely has one.' },
      { eg: 'If you ask enough friends to guess tomorrow’s cricket score, someone will be right. That does not make them a forecaster. The test is whether they are right again next week, and that is what out-of-sample testing does.' },
      { h3: 'Why parsimony and out-of-sample testing go together' },
      { p: 'Adding a variable can never lower R-squared, so a crowded model always looks at least as good on the data it was built with. Some of that extra fit is noise, which will not repeat. This is **overfitting**. An honest check is to estimate the model on one part of the data and then measure its forecast errors on the rest. If accuracy collapses on the second part, the model was overfitted or the relationship has changed.' },
      { table: { caption: 'Principle, and what breaking it looks like in a vignette', head: ['Principle', 'What a careless analyst does'], rows: [
        ['Economic reasoning', 'Keeps whichever of 60 candidate variables had the largest t-statistics'],
        ['Parsimony', 'Adds five near-duplicate measures of company size'],
        ['Out-of-sample performance', 'Reports only the fit on the estimation period'],
        ['Functional form', 'Draws a straight line through a clearly curved scatter plot'],
        ['Regression assumptions', 'Quotes t-statistics without looking at the residuals']
      ] } },
      { trap: 'Parsimony is not a licence to drop a variable that theory says matters. Leaving out a relevant variable is the most damaging mistake in this chapter, as the next sections show.' },
      { key: 'A good model has an economic reason, few variables, the right shape, residuals that behave, and it still works on data it has never seen.' }
    ] },

    { id: 'form-errors', h: 'Four functional form mistakes at a glance', los: [0], blocks: [
      { p: '**Functional form** covers which variables are in the equation, what shape they take, how they are scaled and which observations are put together. There are four classic ways to get it wrong. Meet them here together, then we take each one slowly with numbers.' },
      { list: [
        '**Omitted variable:** something that matters is left out.',
        '**Inappropriate form of a variable:** a variable that acts in a curved way is entered as a straight line.',
        '**Inappropriate scaling:** raw amounts are used where companies of very different size need common-size data.',
        '**Inappropriate pooling:** data from periods or groups that behave differently are forced into one regression.'
      ] },
      { p: 'All four leave a fingerprint in the same place. Whatever the model fails to capture has nowhere to go except the error term. So the error term stops being pure noise and starts carrying a pattern. If the size of the errors now changes with an independent variable, you see heteroskedasticity. If neighbouring errors now resemble each other, you see serial correlation. If your variables all measure the same hidden thing, such as size, you see multicollinearity.' },
      { table: { caption: 'What each mistake tends to cause', head: ['Mistake', 'Plain meaning', 'Likely consequence'], rows: [
        ['Omitted variable', 'A relevant driver is missing', 'Biased, inconsistent coefficients if it is correlated with a variable in the model; heteroskedasticity or serial correlation'],
        ['Inappropriate form', 'A curve is treated as a line', 'Heteroskedasticity'],
        ['Inappropriate scaling', 'Raw amounts across very different sizes', 'Heteroskedasticity or multicollinearity'],
        ['Inappropriate pooling', 'Two regimes in one sample', 'Heteroskedasticity or serial correlation']
      ] } },
      { eg: 'A cough can be a disease of the lungs or a sign of something else, such as dust in the room. Heteroskedasticity and serial correlation are like that. Sometimes they are the real condition. Often they are the symptom of a model with the wrong form, and treating the cough will not clear the dust.' },
      { p: 'That gives you an order of work. When a test finds a pattern in the residuals, first ask whether the model itself is wrong. If it is, fix the model. Only when the model is as good as you can make it do you turn to corrected standard errors.' },
      { trap: 'Corrected standard errors never repair a wrong functional form. They change the standard errors only. If the coefficients are biased, you get an accurate measure of precision around the wrong number.' },
      { key: 'Missing variables, wrong shape, wrong scale and wrong pooling all push structure into the error term, so fix the form first and the standard errors second.' }
    ] },

    { id: 'omitted-variables', h: 'Omitted variables: when a missing driver bends the others', los: [0], blocks: [
      { p: 'Suppose the truth needs two variables but you include only one. What happens to the one you kept? It depends on a single question: is the missing variable correlated with the one in the model?' },
      { formula: 'True model: Y_i = b₀ + b₁ × X₁ + b₂ × X₂ + ε_i', name: 'The true model has two drivers', vars: [['X₁', 'the variable you include'], ['X₂', 'the variable you leave out'], ['b₂', 'the true effect of the missing variable']], where: 'If you leave out `X₂`, the new error term is `b₂ × X₂ + ε_i`: the missing effect is now hiding inside the error.' },
      { h3: 'Case 1: the missing variable is correlated with an included one' },
      { p: 'When `X₁` rises, `X₂` tends to rise as well. The regression sees Y move by more than `b₁` explains, and `X₁` is the only suspect in the room, so `X₁` gets the credit for both. The coefficient is **biased**, and because more data only repeats the same confusion, it is also **inconsistent**. The intercept, the residuals and the standard errors are wrong as well.' },
      { formula: 'Short slope = b₁ + b₂ × δ₁', name: 'Omitted variable bias', vars: [['Short slope', 'the slope on `X₁` when `X₂` is left out'], ['b₁', 'true effect of `X₁`'], ['b₂', 'true effect of the missing `X₂`'], ['δ₁', 'slope from regressing `X₂` on `X₁`']], where: 'The bias is `b₂ × δ₁`. It is zero only if the missing variable has no effect (`b₂ = 0`) or does not move with `X₁` (`δ₁ = 0`).' },
      { p: 'Let us watch it happen with numbers small enough to check by hand. Five invented companies have bond spreads that truly follow this rule, with no noise at all: the spread in basis points is `10 + 20 × X₁ + 30 × X₂`. Here `X₁` is debt divided by EBITDA (cash earnings before interest, tax, depreciation and amortisation), and `X₂` is a business risk score.' },
      { table: { caption: 'Riskier businesses in this sample also carry more debt', head: ['Company', 'Leverage `X₁`', 'Risk score `X₂`', 'Spread Y (bp)'], rows: [
        ['A', '1', '1', '60'],
        ['B', '2', '1', '80'],
        ['C', '3', '2', '130'],
        ['D', '4', '3', '180'],
        ['E', '5', '3', '200']
      ] } },
      { worked: { title: 'Worked example: the slope when business risk is left out', setup: 'Regress spread on leverage alone. The mean of leverage is 3, the mean spread is 130 and the mean risk score is 2.',
        steps: [
          'Sum of squared deviations of leverage: `(−2)² + (−1)² + 0² + 1² + 2² = 10`',
          'Sum of cross-products with spread: `(−2) × (−70) + (−1) × (−50) + 0 × 0 + 1 × 50 + 2 × 70 = 380`',
          'Short slope: `380 ÷ 10 = **38**` basis points per turn of leverage, not the true 20',
          'Now regress the missing risk score on leverage. Cross-products: `(−2) × (−1) + (−1) × (−1) + 0 × 0 + 1 × 1 + 2 × 1 = 6`, so `δ₁ = 6 ÷ 10 = 0.6`',
          'Check with the bias formula: `20 + 30 × 0.6 = 38`, the same number',
          'The intercept is distorted too: `130 − 38 × 3 = 16` instead of the true 10'
        ],
        answer: 'Leverage looks almost twice as important as it is, because it is quietly standing in for business risk. An investor who used 38 to price a debt-funded buyback by a safe business would overestimate the damage.' } },
      { table: { caption: 'Which way does the bias go?', head: ['Effect of the missing variable', 'Moves with `X₁`: positively', 'Moves with `X₁`: negatively'], rows: [
        ['Raises Y (`b₂ > 0`)', 'Slope too high', 'Slope too low'],
        ['Lowers Y (`b₂ < 0`)', 'Slope too low', 'Slope too high']
      ] } },
      { tip: 'The direction of the bias is a product of two signs, like multiplying positive and negative numbers. Same signs push the slope up; different signs push it down.' },
      { h3: 'Case 2: the missing variable is not correlated with the included one' },
      { p: 'Give the same five companies the risk scores 3, 1, 2, 1, 3 instead. The mean is still 2, but the scores no longer move with leverage. By the same true rule, the spreads are now 120, 80, 130, 120 and 200, with a mean of 130.' },
      { worked: { title: 'Worked example: leaving out an uncorrelated variable', setup: 'Regress the new spreads on leverage alone.',
        steps: [
          'Cross-products of leverage with the risk score: `(−2) × 1 + (−1) × (−1) + 0 × 0 + 1 × (−1) + 2 × 1 = 0`, so `δ₁ = 0`',
          'Cross-products of leverage with spread: `(−2) × (−10) + (−1) × (−50) + 0 × 0 + 1 × (−10) + 2 × 70 = 200`',
          'Slope: `200 ÷ 10 = **20**`, exactly the true effect',
          'Intercept: `130 − 20 × 3 = 70`, not the true 10. It has absorbed the average effect of the missing variable, `30 × 2 = 60`'
        ],
        answer: 'The slope survives, but the intercept is biased, and all the movement caused by business risk is now unexplained noise. The residual variance is larger than it should be, so even a correct slope is measured less precisely.' } },
      { p: 'In real data an omitted variable often has a pattern of its own. If it drifts slowly over time, the errors inherit that drift and become serially correlated. If its influence is larger for some observations than others, the errors become heteroskedastic. That is why finding either problem should make you ask, "What have I left out?"' },
      { trap: 'The exam often says only that "the omitted variable is uncorrelated with the included variables". That phrase rescues the slope coefficients, not the intercept.' },
      { key: 'Leaving out a relevant variable biases the slopes by `b₂ × δ₁` when it is correlated with what you kept; when it is uncorrelated, the slopes are fine but the intercept is biased.' }
    ] },

    { id: 'wrong-form', h: 'Inappropriate form: fitting a straight line to a curve', los: [0], blocks: [
      { p: 'A linear regression assumes that one more unit of X always adds the same amount to Y. Many relationships in finance do not work that way. Often the first step matters a great deal and later steps matter less, or what counts is the percentage change and not the absolute one.' },
      { p: 'Fund costs are a good example. Doubling a fund from 1 to 2 billion spreads its fixed costs over twice the money. Going from 63 to 64 billion adds the same 1 billion and changes almost nothing. The effect depends on **proportional** growth, which is a job for the natural logarithm.' },
      { table: { caption: 'Seven invented funds: assets and annual expense ratio', head: ['Assets X (billions)', 'Expense ratio Y (%)', 'Residual: straight line', 'Residual: log form'], rows: [
        ['1', '1.21', '0.167', '0.007'],
        ['2', '1.09', '0.055', '−0.012'],
        ['4', '1.01', '−0.008', '0.009'],
        ['8', '0.89', '−0.095', '−0.010'],
        ['16', '0.81', '−0.108', '0.011'],
        ['32', '0.69', '−0.095', '−0.008'],
        ['64', '0.60', '0.082', '0.003']
      ] } },
      { formula: 'Straight line: Y = 1.0512 − 0.008334 × X; Log form: Y = 1.2032 − 0.1458 × ln(X)', name: 'Two models of the same data', vars: [['Y', 'expense ratio in %'], ['X', 'assets in billions'], ['ln(X)', 'natural logarithm of assets']], where: 'R-squared is 0.765 for the straight line and 0.998 for the log form.' },
      { fig: { type: 'line', title: 'The straight line leaves a curve in its residuals; the log form leaves noise', x: 'Assets (billions)', y: 'Residual (percentage points)', xTicks: [1, 8, 16, 32, 64], series: [{ name: 'Straight line', pts: [[1, 0.167], [2, 0.055], [4, -0.008], [8, -0.095], [16, -0.108], [32, -0.095], [64, 0.082]] }, { name: 'Log form', pts: [[1, 0.007], [2, -0.012], [4, 0.009], [8, -0.010], [16, 0.011], [32, -0.008], [64, 0.003]], dash: true }], note: 'Positive, then negative, then positive again: that arch is the fingerprint of a missing curve.' } },
      { p: 'Look at the residuals and not only at R-squared. The straight line is too low for small funds, too high for middling ones and too low again for the biggest. A run of the same sign followed by a run of the other sign means the model has the wrong shape. The log residuals flip sign with no pattern.' },
      { worked: { title: 'Worked example: why the wrong form is dangerous outside the sample', setup: 'A fund plans to grow to 128 billion. Forecast its expense ratio with both models.',
        steps: [
          'Straight line: `1.0512 − 0.008334 × 128 = **−0.016**`, a negative expense ratio, which is impossible',
          'Log form: `ln(128) = 4.8520`',
          'Then `1.2032 − 0.1458 × 4.8520 = **0.496**`, a sensible figure just below the 0.60% of the 64 billion fund',
          'Meaning of the log slope: each doubling changes the ratio by `−0.1458 × ln(2) = −0.101` percentage points'
        ],
        answer: 'The log model says every doubling of assets saves about 0.10 percentage points, whatever the starting size. The straight line says every extra billion saves the same amount, which soon leads to nonsense.' } },
      { h3: 'Which form for which relationship' },
      { table: { caption: 'Common transformations and how to read the slope', head: ['Model', 'What the slope means', 'Use when'], rows: [
        ['`Y = b₀ + b₁ × X`', '1 more unit of X adds `b₁` units to Y', 'The effect is constant'],
        ['`Y = b₀ + b₁ × ln(X)`', '1% more X adds about `b₁ ÷ 100` units to Y', 'X varies by multiples, such as company size'],
        ['`ln(Y) = b₀ + b₁ × X`', '1 more unit of X changes Y by about `100 × b₁` per cent', 'Y grows at a steady rate'],
        ['`ln(Y) = b₀ + b₁ × ln(X)`', '1% more X changes Y by about `b₁` per cent', 'Both sides are proportional'],
        ['`Y = b₀ + b₁ × X + b₂ × X²`', 'The effect of X changes with its level', 'There is a peak or a trough']
      ] } },
      { p: 'All of these are still linear regressions, because they are linear in the coefficients. You transform the data first, then run ordinary least squares as usual. The wrong form commonly shows up as **heteroskedasticity**: the errors are larger where the line is furthest from the curve.' },
      { trap: 'Do not compare the R-squared of a model for Y with that of a model for `ln(Y)`. They explain different dependent variables. In our example both models explain Y itself, so the comparison is fair.' },
      { key: 'If residuals run positive, negative, positive along X, the shape is wrong; transform the variable, most often with a logarithm, and refit.' }
    ] },

    { id: 'wrong-scaling', h: 'Inappropriate scaling: when size drowns everything else', los: [0], blocks: [
      { p: 'Cross-sectional studies compare companies, and companies differ enormously in size. If you put raw amounts into a regression, nearly every variable is large for large companies and small for small ones. The regression then discovers, with great confidence, that big companies are big.' },
      { p: 'The cure is **common-size** data: divide each amount by something that measures size, such as revenue or total assets, before you run the regression. Now you compare how companies behave, not how large they are.' },
      { eg: 'Compare household spending. Rich families spend more on food and more on holidays, so the two amounts rise together. That does not mean people who love food love travel. Divide each by income and the question becomes interesting.' },
      { table: { caption: 'Six invented software companies (millions)', head: ['Company', 'Revenue', 'R&D', 'Marketing', 'R&D % of revenue', 'Marketing % of revenue'], rows: [
        ['1', '100', '5', '8', '5%', '8%'],
        ['2', '200', '14', '12', '7%', '6%'],
        ['3', '500', '20', '30', '4%', '6%'],
        ['4', '1,000', '60', '70', '6%', '7%'],
        ['5', '4,000', '200', '360', '5%', '9%'],
        ['6', '10,000', '600', '700', '6%', '7%']
      ] } },
      { p: 'Regress marketing on R&D (research and development) in raw amounts and R-squared is 0.967. The two look almost like the same variable. Do the same with the percentages and R-squared drops to 0.060. The strong relationship was size, seen twice.' },
      { p: 'This causes two problems at once. First, **multicollinearity**: raw R&D and raw marketing carry nearly the same information, so a regression that uses both cannot separate them. Second, **heteroskedasticity**: a typical forecasting miss for company 6 may be tens of millions, while for company 1 it is a few hundred thousand. Errors grow with size, so their variance is not constant.' },
      { p: 'There is a third, quieter harm. Least squares minimises squared errors, so the largest companies dominate the fit. The slope you get may describe company 6 and little else.' },
      { trap: 'Scaling is about the data, not the units. Switching from dollars to thousands of dollars rescales every company equally and fixes nothing: the t-statistics and R-squared do not change at all. Dividing each company by its own revenue does fix it.' },
      { key: 'Across companies of different size, use ratios or common-size data; raw amounts let size create false relationships, multicollinearity and heteroskedasticity.' }
    ] },

    { id: 'wrong-pooling', h: 'Inappropriate pooling: two worlds in one sample', los: [0], blocks: [
      { p: 'More data usually helps, so it is tempting to join every period and every group into one big sample. That only works if the same relationship holds throughout. If the relationship changed, because of a new regulation, a crisis, a change of manager or a shift in monetary policy, one regression describes neither period.' },
      { def: ['Structural break (regime change)', 'A point where the true relationship between the variables changes, so that the coefficients before and after are different.'] },
      { p: 'Here is a small example. An invented hedge fund claims a market slope of about one half. We have five calm months and five stressed months, all returns in per cent.' },
      { table: { caption: 'Market return X and fund return Y in two regimes', head: ['Calm: X', 'Calm: Y', 'Stressed: X', 'Stressed: Y'], rows: [
        ['−2', '−1.0', '−6', '−9.1'],
        ['−1', '−0.6', '−3', '−4.4'],
        ['0', '0.2', '0', '0.2'],
        ['1', '0.4', '3', '4.2'],
        ['2', '1.0', '6', '9.1']
      ] } },
      { worked: { title: 'Worked example: separate slopes and a pooled slope', setup: 'Every column averages zero, so each slope is the sum of `X × Y` divided by the sum of `X²`, and each intercept is zero.',
        steps: [
          'Calm: sum of `X²` is `4 + 1 + 0 + 1 + 4 = 10`; sum of `X × Y` is `2.0 + 0.6 + 0 + 0.4 + 2.0 = 5.0`; slope `5.0 ÷ 10 = **0.50**`',
          'Stressed: sum of `X²` is `36 + 9 + 0 + 9 + 36 = 90`; sum of `X × Y` is `54.6 + 13.2 + 0 + 12.6 + 54.6 = 135`; slope `135 ÷ 90 = **1.50**`',
          'Pooled: `(5.0 + 135) ÷ (10 + 90) = 140 ÷ 100 = **1.40**`'
        ],
        answer: 'The fund is defensive in calm markets and aggressive in stressed ones, the worst possible mix for its investors. The pooled slope of 1.40 is not the slope of any real month, and it hides the most important fact about the fund.' } },
      { fig: { type: 'line', title: 'One pooled line cannot describe two regimes', x: 'Market return (%)', y: 'Fund return (%)', xTicks: [-6, -2, 0, 2, 6], series: [{ name: 'Calm, slope 0.50', pts: [[-2, -1], [2, 1]] }, { name: 'Stressed, slope 1.50', pts: [[-6, -9], [6, 9]] }, { name: 'Pooled, slope 1.40', pts: [[-6, -8.4], [6, 8.4]], dash: true }], note: 'The pooled line sits near the stressed line because stressed months have the widest market moves, so they carry the most weight.' } },
      { p: 'Would the printout have warned you? Not on its own. The pooled R-squared is 0.955, which looks superb. The clue is in the residuals: the calm months are missed badly in one direction when the market rises and in the other when it falls. When the regimes follow one another in time, such errors form runs, which is **serial correlation**. When one regime is noisier than the other, the error variance shifts, which is **heteroskedasticity**.' },
      { h3: 'Testing whether pooling is acceptable' },
      { p: 'You can test this with the joint F-test from the previous chapter. The pooled model is the **restricted** model, because it forces both regimes to share one intercept and one slope. Letting each regime have its own is the **unrestricted** model. If freedom reduces the unexplained variation a lot, the restriction was wrong.' },
      { formula: 'F = ((SSE_R − SSE_U) ÷ q) ÷ (SSE_U ÷ (n − k − 1))', name: 'Joint F-test of a restriction', vars: [['SSE_R', 'sum of squared residuals of the restricted (pooled) model'], ['SSE_U', 'sum of squared residuals with separate lines, added together'], ['q', 'number of restrictions, here 2: a shared intercept and a shared slope'], ['n − k − 1', 'residual degrees of freedom of the unrestricted model']] },
      { worked: { title: 'Worked example: should the two regimes be pooled?', setup: 'The sum of squared residuals is 9.22 for the pooled line, 0.06 for the calm line and 0.16 for the stressed line. The 5% critical F with 2 and 6 degrees of freedom is 5.14.',
        steps: [
          'Unrestricted: `SSE_U = 0.06 + 0.16 = 0.22`',
          'The unrestricted model estimates 4 numbers (two intercepts, two slopes), so its degrees of freedom are `10 − 4 = 6`',
          'Top of the ratio: `(9.22 − 0.22) ÷ 2 = 4.50`',
          'Bottom of the ratio: `0.22 ÷ 6 = 0.036667`',
          '`F = 4.50 ÷ 0.036667 = **122.7**`, far above 5.14'
        ],
        answer: 'Reject the hypothesis that one line fits both regimes. The data should not be pooled as they stand.' } },
      { p: 'You have two repairs. Estimate the periods separately, or keep them together and add a **dummy variable** D that equals 1 in stressed months and 0 in calm ones, along with the product `D × X`. The coefficient on `D × X` is then the change in slope, here `1.50 − 0.50 = 1.00`. Dummy variables are taught fully in the next chapter.' },
      { trap: 'A high R-squared does not justify pooling, and a longer sample is not automatically a better one. If a vignette mentions a policy change or a crisis in the middle of the data, suspect pooling first.' },
      { key: 'Pool data only when one relationship holds throughout; otherwise split the sample or let the coefficients differ by regime.' }
    ] },

    { id: 'heteroskedasticity', h: 'Heteroskedasticity: two types, and only one does the damage', los: [1], blocks: [
      { p: 'We now leave the shape of the model and turn to the behaviour of the errors. Regression assumes that the errors have the same variance for every observation. That is **homoskedasticity**, "same scatter". When the variance differs from one observation to another, you have **heteroskedasticity**, "different scatter".' },
      { eg: 'Guess the price of a cup of coffee and you will miss by a few pence. Guess the price of a house and you may miss by tens of thousands. Your guesses are not biased in either case, but the size of a typical miss grows with the thing you are guessing.' },
      { h3: 'Unconditional heteroskedasticity' },
      { def: ['Unconditional heteroskedasticity', 'The error variance changes across observations, but the change is not related to the values of the independent variables.'] },
      { p: 'Here the scatter is uneven, but knowing X tells you nothing about how uneven it will be. It breaks the assumption on paper, yet it creates **no major problem for inference**: the usual standard errors remain a fair average.' },
      { h3: 'Conditional heteroskedasticity' },
      { def: ['Conditional heteroskedasticity', 'The error variance is related to the values of the independent variables. For example, errors are larger when X is larger.'] },
      { p: 'This is the harmful type. Observations with extreme values of X have the most influence on the slope. If those same observations also have the noisiest errors, the slope is resting on its least reliable data. The ordinary standard error formula does not know that, because it uses one average variance for everybody.' },
      { fig: { type: 'sides', title: 'Two kinds of uneven scatter', left: ['Unconditional', ['Error variance changes', 'The change is unrelated to the independent variables', 'Usual tests are still acceptable', 'No correction needed']], right: ['Conditional', ['Error variance changes', 'The change follows the independent variables', 'Standard errors and tests are unreliable', 'Test for it and correct it']] } },
      { h3: 'What it does to the results' },
      { list: [
        '**Coefficients:** still unbiased and consistent. The errors still average zero at every X, so the line is still aimed at the right place.',
        '**Standard errors:** wrong. In financial data they are usually too small.',
        '**t-statistics:** the coefficient divided by a standard error that is too small gives a t that is too large. You find significance that is not there.',
        '**F-test:** unreliable, because the mean squared error it divides by is no longer a valid estimate of a single error variance.'
      ] },
      { worked: { title: 'Worked example: how a wrong standard error flips a verdict', setup: 'A slope estimate is 0.42. The software reports a standard error of 0.18, but conditional heteroskedasticity means the true uncertainty is 0.24. The critical t is 1.985.',
        steps: [
          'Reported: `t = 0.42 ÷ 0.18 = **2.33**`, above 1.985, "significant"',
          'Correct: `t = 0.42 ÷ 0.24 = **1.75**`, below 1.985, not significant',
          'The slope, 0.42, is the same in both lines'
        ],
        answer: 'The analyst who trusts the printout rejects a true null hypothesis, or at least rejects without enough evidence. That is the danger of a Type I error, a false alarm.' } },
      { p: 'Could the standard errors be too large instead? Yes, it depends on where the noisy observations sit. If the biggest errors occur near the middle of X, the usual formula overstates the uncertainty, and you miss real relationships (Type II errors). But the pattern you should expect in finance, and in the exam, is **standard errors too small, t-statistics too large, too many Type I errors**.' },
      { p: 'Where does it come from? Sometimes from the world: volatile markets are followed by volatile markets, and large companies have large misses. Often it comes from the form errors of the last few sections: an omitted variable, a missing curve, unscaled data or pooled regimes.' },
      { trap: 'Heteroskedasticity does not bias the coefficients. An answer choice that says "the slope estimates are inconsistent because of heteroskedasticity" is wrong.' },
      { key: 'Only conditional heteroskedasticity matters: coefficients stay sound, but standard errors are usually too small, so t-statistics are too big and the F-test is unreliable.' }
    ] },

    { id: 'breusch-pagan', h: 'The Breusch-Pagan test, step by step', los: [1], blocks: [
      { p: 'You can often see conditional heteroskedasticity in a plot of residuals against an independent variable: the points open out like a fan. The **Breusch-Pagan (BP) test** turns that glance into a decision. Its idea is simple. A squared residual is a rough measure of how noisy that observation was. If the independent variables can explain the squared residuals, the noise depends on them, and that is the definition of conditional heteroskedasticity.' },
      { fig: { type: 'flow', title: 'The Breusch-Pagan test', steps: [['Run the regression', 'Save the residuals'], ['Square each residual', 'A rough measure of noise'], ['Regress the squares on all the X variables', 'Note R-squared of this second regression'], ['Multiply it by n', 'This is the test statistic'], ['Compare with chi-square, k degrees of freedom', 'Larger means reject']] } },
      { formula: 'BP = n × R²_aux', name: 'Breusch-Pagan statistic', vars: [['n', 'number of observations'], ['R²_aux', 'R-squared from regressing the squared residuals on the independent variables'], ['k', 'number of independent variables, which is the degrees of freedom']], where: 'Under the null hypothesis the statistic follows a chi-square distribution with k degrees of freedom.' },
      { list: [
        '**Null hypothesis:** no conditional heteroskedasticity. The independent variables do not explain the squared residuals.',
        '**Alternative hypothesis:** conditional heteroskedasticity is present.',
        '**One-tailed, right side:** only a large statistic counts against the null. A tiny R-squared in the second regression is good news.'
      ] },
      { tip: 'Rejecting is bad news here. In most tests you hope to reject the null; in the tests of this chapter the null is "the model is healthy".' },
      { h3: 'Every step by hand' },
      { p: 'Ten invented retailers: X is revenue and Y is operating cost, both in hundreds of millions. The first regression gives the fitted line `Y = 2 + 0.6 × X`. We test whether its errors grow with revenue. Ten observations are far too few for a real chi-square test, which relies on a large sample, but they let you see every number.' },
      { table: { caption: 'From data to squared residuals', head: ['X', 'Y', 'Fitted Y', 'Residual e', '`e²`'], rows: [
        ['1', '2.8', '2.6', '0.2', '0.04'],
        ['2', '2.9', '3.2', '−0.3', '0.09'],
        ['3', '4.1', '3.8', '0.3', '0.09'],
        ['4', '3.9', '4.4', '−0.5', '0.25'],
        ['5', '5.7', '5.0', '0.7', '0.49'],
        ['6', '5.1', '5.6', '−0.5', '0.25'],
        ['7', '5.5', '6.2', '−0.7', '0.49'],
        ['8', '7.4', '6.8', '0.6', '0.36'],
        ['9', '8.3', '7.4', '0.9', '0.81'],
        ['10', '7.3', '8.0', '−0.7', '0.49']
      ] } },
      { fig: { type: 'bars', title: 'Average squared residual: larger retailers are noisier', unit: '', dp: 3, items: [['Five smallest', 0.192], ['Five largest', 0.48]], note: 'The five smallest squares add to 0.96 and the five largest to 2.40; divide each by 5.' } },
      { worked: { title: 'Worked example: the full Breusch-Pagan calculation', setup: 'Regress the squared residuals on X and test at the 5% level. The critical chi-square value with 1 degree of freedom is 3.841.',
        steps: [
          'Mean of X is 5.5. Mean of the squared residuals: `3.36 ÷ 10 = 0.336`',
          'Sum of squared deviations of X: `4.5² + 3.5² + 2.5² + 1.5² + 0.5²`, doubled, which is 82.5',
          'Sum of cross-products between X and `e²`: the sum of `X × e²` is 23.94, and `23.94 − 10 × 5.5 × 0.336 = 5.46`',
          'Sum of squared deviations of `e²`: the sum of `e⁴` is 1.6488, and `1.6488 − 10 × 0.336² = 0.51984`',
          'Slope of the second regression: `5.46 ÷ 82.5 = 0.0662`, positive, so noise grows with revenue',
          'R-squared of the second regression: `R²_aux = 5.46² ÷ (82.5 × 0.51984) = 0.6951`',
          'Test statistic: `BP = 10 × 0.6951 = **6.95**`',
          'Decision: `6.95 > 3.841`, so reject the null hypothesis'
        ],
        answer: 'Revenue explains about 70% of the variation in the squared residuals. Conditional heteroskedasticity is present, so the ordinary standard error of the 0.6 slope should not be trusted.' } },
      { h3: 'The version you will meet in the exam' },
      { p: 'A vignette normally hands you the second R-squared. Go back to the Tern Fund. The analyst squares the 100 residuals and regresses them on MKT, FUEL and FRT. That second regression has an R-squared of 0.085.' },
      { table: { caption: 'Right-tail critical values of the chi-square distribution', head: ['Degrees of freedom', '5% level', '1% level'], rows: [
        ['1', '3.841', '6.635'],
        ['2', '5.991', '9.210'],
        ['3', '7.815', '11.345'],
        ['4', '9.488', '13.277']
      ] } },
      { worked: { title: 'Worked example: Breusch-Pagan on the Tern Fund', setup: '`n = 100`, `k = 3` and the second R-squared is 0.085. Test at 5% and at 1%.',
        steps: [
          '`BP = 100 × 0.085 = **8.50**`',
          'Degrees of freedom: 3, one for each independent variable',
          'At 5%: `8.50 > 7.815`, so reject the null hypothesis',
          'At 1%: `8.50 < 11.345`, so do not reject',
          'The p-value is 0.037, which lies between the two levels and agrees with both decisions'
        ],
        answer: 'At the usual 5% level there is evidence of conditional heteroskedasticity. The three t-statistics on the first printout need correcting before anyone relies on them.' } },
      { trap: 'Two R-squareds appear in these questions. Use the one from the regression of the squared residuals, not the 0.52 of the original model. Using 0.52 would give 52 and an easy wrong answer. The degrees of freedom are k, not `n − k − 1`.' },
      { key: 'Breusch-Pagan: square the residuals, regress them on the X variables, multiply that R-squared by n and compare with chi-square on k degrees of freedom, right tail only.' }
    ] },

    { id: 'robust-errors', h: 'Correcting heteroskedasticity with robust standard errors', los: [1], blocks: [
      { p: 'You found conditional heteroskedasticity. First ask whether the model has a form problem, because a log, a ratio or a missing variable may remove it at the source. If the form is sound, correct the standard errors. The coefficients are fine, so leave them alone.' },
      { def: ['Robust standard errors', 'Standard errors recalculated so that they stay valid when the error variance differs across observations. Also called heteroskedasticity-consistent or White-corrected standard errors.'] },
      { p: 'How do they work? The ordinary formula takes one average of all the squared residuals and applies it to every observation. The robust formula lets each observation bring **its own squared residual**, weighted by how far its X lies from the mean. A noisy observation in an influential position now raises the standard error, as it should. The software does the arithmetic; you interpret the result.' },
      { eg: 'A teacher who marks "average behaviour" for the class hides one very loud pupil. A teacher who notes where the loud pupil sits knows which corner of the room to distrust.' },
      { table: { caption: 'Tern Fund: ordinary and robust standard errors', head: ['Variable', 'Coefficient', 'Ordinary SE', 'Ordinary t', 'Robust SE', 'Robust t'], rows: [
        ['MKT', '0.95', '0.11', '8.64', '0.15', '6.33'],
        ['FUEL', '−0.20', '0.07', '−2.86', '0.09', '−2.22'],
        ['FRT', '0.21', '0.10', '2.10', '0.11', '1.91']
      ] } },
      { worked: { title: 'Worked example: which conclusions survive?', setup: 'Retest each slope at the 5% level with the robust standard errors. The critical t is 1.985.',
        steps: [
          'MKT: `t = 0.95 ÷ 0.15 = **6.33**`, still significant',
          'FUEL: `t = −0.20 ÷ 0.09 = **−2.22**`, still significant',
          'FRT: `t = 0.21 ÷ 0.11 = **1.91**`, below 1.985, no longer significant'
        ],
        answer: 'The freight rate effect was an illusion of precision. Its coefficient, 0.21, has not moved. What changed is how sure we can be that it is not zero.' } },
      { trap: 'If an answer says "robust standard errors change the slope coefficients", reject it. Only the standard errors, and so the t-statistics, p-values and confidence intervals, change.' },
      { p: 'An older alternative is **generalised least squares**, which reweights the observations so that noisy ones count for less and then re-estimates everything. That changes the coefficients as well, and it needs you to know the pattern of the variances. Robust standard errors need no such knowledge, which is why they are the standard fix.' },
      { trap: 'White-corrected standard errors deal with heteroskedasticity only. If the errors are also serially correlated, they are not enough. You will need the wider correction that comes after the serial correlation tests.' },
      { key: 'Robust (White-corrected) standard errors keep the coefficients and replace the standard errors, so recompute every t-statistic before you decide.' }
    ] },

    { id: 'serial-correlation', h: 'Serial correlation: errors that remember', los: [2], blocks: [
      { p: 'Regression also assumes that the errors are independent: knowing this month’s error should tell you nothing about next month’s. When errors are correlated across observations, you have **serial correlation**, also called **autocorrelation**. It is mostly a problem of time-series data, because time gives the observations a natural order.' },
      { def: ['First-order serial correlation', 'Correlation between each error and the one immediately before it. Higher orders link errors that are two, three or more periods apart.'] },
      { list: [
        '**Positive serial correlation:** a positive error tends to be followed by a positive one, and a negative by a negative. The residuals come in runs. This is the common type in finance.',
        '**Negative serial correlation:** a positive error tends to be followed by a negative one, and the reverse. The residuals zigzag.'
      ] },
      { eg: 'Weather has positive serial correlation: a hot day is usually followed by another hot day. A pendulum is negative: a swing to the left is followed by a swing to the right.' },
      { p: 'Here are the residuals of two invented regressions over the same 15 months, in per cent. We will use them again when we calculate a test statistic.' },
      { table: { caption: 'Fifteen residuals of each type', head: ['Month', 'Regression P', 'Regression N'], rows: [
        ['1', '0.6', '0.6'], ['2', '0.9', '−0.8'], ['3', '0.7', '0.7'], ['4', '0.2', '−0.3'], ['5', '−0.3', '0.4'],
        ['6', '−0.8', '−1.0'], ['7', '−1.0', '0.9'], ['8', '−0.6', '−0.6'], ['9', '−0.1', '0.2'], ['10', '0.4', '−0.5'],
        ['11', '0.8', '0.8'], ['12', '0.5', '−0.1'], ['13', '0.1', '0.5'], ['14', '−0.5', '−0.9'], ['15', '−0.9', '0.1']
      ] } },
      { fig: { type: 'line', title: 'Positive serial correlation makes waves; negative makes a zigzag', x: 'Month', y: 'Residual (%)', xTicks: [1, 3, 5, 7, 9, 11, 13, 15], series: [
        { name: 'P: positive', pts: [[1, 0.6], [2, 0.9], [3, 0.7], [4, 0.2], [5, -0.3], [6, -0.8], [7, -1.0], [8, -0.6], [9, -0.1], [10, 0.4], [11, 0.8], [12, 0.5], [13, 0.1], [14, -0.5], [15, -0.9]] },
        { name: 'N: negative', pts: [[1, 0.6], [2, -0.8], [3, 0.7], [4, -0.3], [5, 0.4], [6, -1.0], [7, 0.9], [8, -0.6], [9, 0.2], [10, -0.5], [11, 0.8], [12, -0.1], [13, 0.5], [14, -0.9], [15, 0.1]], dash: true }
      ] } },
      { h3: 'Where it comes from' },
      { list: [
        '**An omitted variable that drifts.** If the missing driver moves slowly, its effect sits in the errors for months at a time.',
        '**Pooled regimes.** In one regime the line is too high, in the next it is too low, so errors share a sign for long stretches.',
        '**Slow adjustment.** News is absorbed over several periods, or prices of rarely traded assets are updated late, so one shock leaks into several observations.',
        '**Overlapping data.** Twelve-month returns measured every month share eleven months with their neighbour, so their errors are linked by construction.'
      ] },
      { trap: 'Serial correlation is about the errors, not about the variables. A dependent variable that trends is not a violation on its own. The question is whether what is left after the regression still has a pattern.' },
      { key: 'Serial correlation means errors are linked over time: runs of the same sign are positive, zigzags are negative, and positive is the usual case in finance.' }
    ] },

    { id: 'serial-consequences', h: 'What serial correlation does, with and without a lagged dependent variable', los: [2], blocks: [
      { p: 'The damage depends on one feature of the model. Is one of the independent variables a **lagged value of the dependent variable**, such as last month’s fund return used to explain this month’s? Check for that before anything else.' },
      { h3: 'No lagged dependent variable: the inference is wrong' },
      { p: 'If none of the independent variables is a past value of Y, the coefficients are still **consistent**. The trouble is in the standard errors. With positive serial correlation, neighbouring observations partly repeat one another, so 100 months hold less information than 100 independent months. The ordinary formula counts them all as fresh evidence and reports a standard error that is **too small**.' },
      { eg: 'Asking 100 people for their opinion is informative. Asking 50 couples who have already agreed on an answer gives you 100 replies but not 100 opinions.' },
      { worked: { title: 'Worked example: how much information is really there?', setup: 'Think of the simplest case, estimating an average from 100 months whose errors have a first-order correlation of 0.34 that fades steadily with distance. A standard large-sample result says that n linked observations are worth about `n × (1 − r) ÷ (1 + r)` independent ones. You do not need this formula for the exam; it is here for the intuition.',
        steps: [
          '`100 × (1 − 0.34) ÷ (1 + 0.34) = 49.3` independent months',
          'The true standard error is larger than the ordinary one by the factor `√((1 + 0.34) ÷ (1 − 0.34)) = 1.42`',
          'A reported t-statistic of 2.50 is really worth about `2.50 ÷ 1.42 = 1.76`'
        ],
        answer: 'A modest correlation of 0.34 halves the effective sample and turns a comfortable result into an insignificant one.' } },
      { table: { caption: 'Effect on inference when there is no lagged dependent variable', head: ['', 'Positive serial correlation', 'Negative serial correlation'], rows: [
        ['Coefficients', 'Consistent', 'Consistent'],
        ['Ordinary standard errors', 'Too small', 'Too large'],
        ['t-statistics', 'Too large', 'Too small'],
        ['F-statistic', 'Too large', 'Too small'],
        ['Typical mistake', 'Type I error: false discovery', 'Type II error: missed discovery']
      ] } },
      { p: 'A fine point: for a slope, the understatement appears when the independent variable is itself positively correlated over time, which most economic series are. The exam states the simple rule in the table, so use that.' },
      { h3: 'With a lagged dependent variable: the coefficients are wrong too' },
      { p: 'Now suppose the model uses last period’s Y as an independent variable. Last period’s Y contains last period’s error. If errors are serially correlated, this period’s error is linked to last period’s error, and therefore to the independent variable itself. That breaks the most basic requirement of least squares, that the errors are unrelated to the X variables.' },
      { fig: { type: 'flow', title: 'How the lag lets the error leak into the independent variable', steps: [['Last period’s error', 'It is part of last period’s Y'], ['Last period’s Y', 'It is now an independent variable'], ['Serial correlation', 'Last period’s error also shapes this period’s error'], ['Result', 'X and the error move together, so the slopes are inconsistent']] } },
      { p: 'It is omitted variable bias in another costume: the persistent part of the error is a missing driver, and it is correlated with an included variable. The estimates are **biased and inconsistent**, and more data will not save you.' },
      { worked: { title: 'Worked example: the size of the damage', setup: 'Suppose the true persistence of a monthly series is 0.30, and its errors have a first-order correlation of 0.40. For this simple model it can be shown that the estimated slope settles at `(φ + ρ) ÷ (1 + φ × ρ)`, where `φ` is the true slope and `ρ` the correlation of the errors. This too is for insight and not for memorising.',
        steps: [
          'Top: `0.30 + 0.40 = 0.70`',
          'Bottom: `1 + 0.30 × 0.40 = 1.12`',
          'Estimated slope in a very large sample: `0.70 ÷ 1.12 = **0.625**`'
        ],
        answer: 'The regression reports a persistence of 0.625 when the truth is 0.30. A trading rule built on it would expect returns to carry over twice as strongly as they do.' } },
      { p: 'The repair is different as well. Corrected standard errors cannot help, because the coefficients themselves are wrong. You must change the model, usually by adding more lags until the residuals show no serial correlation. The time-series chapter is largely about doing that well.' },
      { trap: 'The most common exam slip here is to say that serial correlation always makes the coefficients inconsistent. It does so only when a lagged dependent variable is among the independent variables.' },
      { key: 'Without a lagged dependent variable the coefficients are consistent and only the inference fails; with one, the coefficients themselves are inconsistent and the model must be changed.' }
    ] },

    { id: 'durbin-watson', h: 'The Durbin-Watson statistic', los: [2], blocks: [
      { p: 'The oldest test for serial correlation looks at how much the residual changes from one period to the next. If residuals come in smooth runs, each step is small. If they zigzag, each step is large. The **Durbin-Watson (DW) statistic** compares the size of those steps with the overall size of the residuals.' },
      { formula: 'DW = (Σ_(t=2)^T (e_t − e_(t−1))^2) ÷ (Σ_(t=1)^T e_t^2)', name: 'Durbin-Watson statistic', vars: [['e_t', 'residual in period t'], ['T', 'number of periods']] },
      { formula: 'DW ≈ 2 × (1 − r)', name: 'Durbin-Watson and the residual correlation', vars: [['r', 'correlation between each residual and the one before it']], where: 'So `r = 0` gives 2, `r = 1` gives 0 and `r = −1` gives 4.' },
      { p: 'The statistic always lies between 0 and 4. A value near 2 means no first-order serial correlation. Well below 2 points to positive serial correlation and well above 2 to negative.' },
      { worked: { title: 'Worked example: DW from the fifteen residuals of regression P', setup: 'Use the residuals 0.6, 0.9, 0.7, 0.2, −0.3, −0.8, −1.0, −0.6, −0.1, 0.4, 0.8, 0.5, 0.1, −0.5, −0.9 from the previous table.',
        steps: [
          'Changes from month to month: 0.3, −0.2, −0.5, −0.5, −0.5, −0.2, 0.4, 0.5, 0.5, 0.4, −0.3, −0.4, −0.6, −0.4',
          'Squares: 0.09, 0.04, 0.25, 0.25, 0.25, 0.04, 0.16, 0.25, 0.25, 0.16, 0.09, 0.16, 0.36, 0.16. They add to 2.51',
          'Squares of the residuals themselves: 0.36, 0.81, 0.49, 0.04, 0.09, 0.64, 1.00, 0.36, 0.01, 0.16, 0.64, 0.25, 0.01, 0.25, 0.81. They add to 5.92',
          '`DW = 2.51 ÷ 5.92 = **0.42**`'
        ],
        answer: 'A value of 0.42 is far below 2, which matches the smooth waves in the picture. The same calculation for regression N gives `20.47 ÷ 5.92 = 3.46`, far above 2, which matches its zigzag.' } },
      { p: 'The shortcut `2 × (1 − r)` is accurate only in long samples. For regression P the correlation is 0.689, so the shortcut gives `2 × (1 − 0.689) = 0.62` rather than 0.42. With 15 months the first and last residuals have a visible effect; with 100 months they hardly matter.' },
      { h3: 'Making the decision' },
      { p: 'The exact critical value of DW depends on the particular X variables, so the tables give two bounds: a lower bound `d_L` and an upper bound `d_U`. They depend on the sample size and on k. Between them the test cannot decide.' },
      { table: { caption: 'Durbin-Watson decision zones', head: ['Where DW falls', 'Conclusion'], rows: [
        ['Below `d_L`', 'Reject the null: positive serial correlation'],
        ['Between `d_L` and `d_U`', 'Inconclusive'],
        ['Between `d_U` and `4 − d_U`', 'Do not reject: no evidence of first-order serial correlation'],
        ['Between `4 − d_U` and `4 − d_L`', 'Inconclusive'],
        ['Above `4 − d_L`', 'Reject the null: negative serial correlation']
      ] } },
      { worked: { title: 'Worked example: Durbin-Watson for the Tern Fund', setup: 'The Tern Fund regression has n = 100, k = 3 and `DW = 1.32`. The 5% bounds are `d_L = 1.61` and `d_U = 1.74`.',
        steps: [
          'Null hypothesis: no first-order serial correlation. Alternative: positive serial correlation',
          'Compare: `1.32 < 1.61`, so DW lies below the lower bound. Reject the null',
          'Implied correlation of the residuals: `1.32 ≈ 2 × (1 − r)`, so `r ≈ 1 − 1.32 ÷ 2 = **0.34**`',
          'For reference, negative serial correlation would have needed a value above `4 − 1.61 = 2.39`'
        ],
        answer: 'The Tern Fund’s residuals are positively correlated, about 0.34 from one month to the next. So the first printout has a second fault, on top of heteroskedasticity.' } },
      { h3: 'What the test cannot do' },
      { list: [
        '**Only first order.** It compares each residual with the one before. A pattern that repeats every fourth quarter can slip past it.',
        '**An inconclusive zone.** Sometimes the answer is simply "cannot tell".',
        '**Not valid with a lagged dependent variable.** In that case the statistic is pulled towards 2 and hides the problem, exactly where the problem is most harmful.'
      ] },
      { tip: 'Picture a ruler from 0 to 4 with 2 in the middle. Low is positive, high is negative. "Low and positive" feels backwards, so tie it to the picture: positive means smooth, smooth means small steps, small steps mean a small DW.' },
      { key: 'DW is about `2 × (1 − r)`: near 2 is healthy, below `d_L` means positive and above `4 − d_L` means negative first-order serial correlation.' }
    ] },

    { id: 'breusch-godfrey', h: 'The Breusch-Godfrey test: serial correlation up to any order', los: [2], blocks: [
      { p: 'The **Breusch-Godfrey (BG) test** repairs the weaknesses of Durbin-Watson. You choose how many lags to check, call that number p, and the test asks whether **any** of the last p residuals helps to predict the current one. It has no inconclusive zone, it can look beyond the first lag, and it remains valid when the model contains a lagged dependent variable.' },
      { p: 'The idea mirrors Breusch-Pagan. There we asked whether the X variables explain the size of the residuals. Here we ask whether past residuals explain the residual itself. If they do, the errors have a memory.' },
      { formula: 'e_t = a₀ + a₁ × MKT_t + a₂ × FUEL_t + a₃ × FRT_t + ρ₁ × e_(t−1) + ... + ρ_p × e_(t−p) + u_t', name: 'The Breusch-Godfrey regression for the Tern Fund', vars: [['e_t', 'residual from the original regression'], ['e_(t−1)', 'residual one period earlier'], ['ρ₁', 'coefficient on the first lagged residual'], ['p', 'number of lags being tested'], ['u_t', 'error of this second regression']], where: 'All the original independent variables stay in. The lagged residuals are added to them.' },
      { list: [
        '**Step 1:** run the original regression and save the residuals.',
        '**Step 2:** choose p. Use what you know about the data, for example 4 lags for quarterly figures with a seasonal habit.',
        '**Step 3:** regress the residuals on all the original independent variables and on p lagged residuals.',
        '**Step 4:** test the joint null hypothesis that every lagged-residual coefficient is zero: `ρ₁ = ρ₂ = ... = ρ_p = 0`. This null says "no serial correlation up to order p".',
        '**Step 5:** compare the F-statistic with the critical F on p and `n − p − k − 1` degrees of freedom. A larger statistic means reject.'
      ] },
      { formula: 'F = (R²_BG ÷ p) ÷ ((1 − R²_BG) ÷ (n − p − k − 1))', name: 'Breusch-Godfrey F-statistic', vars: [['R²_BG', 'R-squared of the second regression, the one that explains the residuals'], ['p', 'number of lagged residuals'], ['k', 'number of independent variables in the original model'], ['n', 'number of observations']], where: 'This is the joint F-test from the previous chapter. The restricted R-squared is zero, because residuals are always uncorrelated with the X variables that produced them.' },
      { p: 'A practical note. The first p months have no lagged residuals. This version sets those missing values to zero and so keeps all n observations. Software may drop them instead, which changes the numbers slightly. In the exam the statistic, or the R-squared, will be given.' },
      { worked: { title: 'Worked example: Breusch-Godfrey with two lags', setup: 'For the Tern Fund, `n = 100` and `k = 3`. The analyst regresses the residuals on MKT, FUEL, FRT and two lagged residuals. The R-squared of that regression is 0.13. The 5% critical F with 2 and 94 degrees of freedom is 3.09.',
        steps: [
          'Null hypothesis: `ρ₁ = ρ₂ = 0`, no serial correlation up to the second order',
          'Numerator degrees of freedom: `p = 2`',
          'Denominator degrees of freedom: `n − p − k − 1 = 100 − 2 − 3 − 1 = 94`',
          'Top of the ratio: `0.13 ÷ 2 = 0.065`',
          'Bottom of the ratio: `(1 − 0.13) ÷ 94 = 0.0092553`',
          '`F = 0.065 ÷ 0.0092553 = **7.02**`',
          'Decision: `7.02 > 3.09`, so reject the null hypothesis'
        ],
        answer: 'At least one of the two previous residuals helps to predict the current one. The errors are serially correlated, which agrees with the Durbin-Watson result.' } },
      { worked: { title: 'Worked example: the one-lag version is a t-test', setup: 'With `p = 1` there is only one coefficient to test. Suppose the coefficient on the lagged residual is 0.34 with a standard error of 0.097. Degrees of freedom are `100 − 1 − 3 − 1 = 95`, and the critical t is 1.985.',
        steps: [
          '`t = 0.34 ÷ 0.097 = **3.51**`, above 1.985, so reject',
          'The F version is simply the square: `3.51² = 12.3`, with 1 and 95 degrees of freedom'
        ],
        answer: 'The sign of the coefficient tells you what the F-statistic cannot: 0.34 is positive, so this is positive serial correlation.' } },
      { p: 'You may also see a large-sample version that multiplies R-squared by n and compares it with a chi-square distribution on p degrees of freedom. For the Tern Fund that is `100 × 0.13 = 13.0` against 5.991 for 2 degrees of freedom, the same conclusion. It looks just like Breusch-Pagan, so read carefully which regression the R-squared came from.' },
      { trap: 'Do not mix up the two Breusch tests. Breusch-Pagan has squared residuals on the left and tests heteroskedasticity. Breusch-Godfrey has plain residuals on the left, lagged residuals on the right, and tests serial correlation.' },
      { table: { caption: 'Durbin-Watson against Breusch-Godfrey', head: ['', 'Durbin-Watson', 'Breusch-Godfrey'], rows: [
        ['Orders tested', 'First only', 'Up to any chosen p'],
        ['Inconclusive zone', 'Yes', 'No'],
        ['Lagged dependent variable allowed', 'No', 'Yes'],
        ['Distribution', 'Its own bounds table', 'F with p and `n − p − k − 1`'],
        ['Shows the sign', 'Yes', 'Only through the coefficients']
      ] } },
      { tip: 'Pagan and "pattern in the variance"; Godfrey and "goes back in time".' },
      { key: 'Breusch-Godfrey regresses the residuals on the original X variables plus p lagged residuals and uses an F-test with p and `n − p − k − 1` degrees of freedom.' }
    ] },

    { id: 'newey-west', h: 'Correcting serial correlation with Newey-West standard errors', los: [2], blocks: [
      { p: 'The Tern Fund model has no lagged dependent variable, so its coefficients are still consistent. As with heteroskedasticity, the job is to repair the standard errors and leave the coefficients alone.' },
      { def: ['Serial-correlation consistent standard errors', 'Standard errors adjusted for errors that are linked over time. The best-known version is the Newey-West method. It also corrects for conditional heteroskedasticity, so it is called heteroskedasticity and autocorrelation consistent, or HAC.'] },
      { p: 'The White correction lets each observation bring its own squared residual. Newey-West goes one step further and also counts the **products of neighbouring residuals**. If neighbours share a sign, those products are positive and the standard error goes up. Products that are further apart in time get a smaller weight, and beyond a chosen number of lags they are ignored.' },
      { table: { caption: 'Tern Fund: one set of coefficients, three sets of standard errors', head: ['Variable', 'Coefficient', 'Ordinary SE (t)', 'White SE (t)', 'Newey-West SE (t)'], rows: [
        ['MKT', '0.95', '0.11 (8.64)', '0.15 (6.33)', '0.17 (5.59)'],
        ['FUEL', '−0.20', '0.07 (−2.86)', '0.09 (−2.22)', '0.11 (−1.82)'],
        ['FRT', '0.21', '0.10 (2.10)', '0.11 (1.91)', '0.12 (1.75)']
      ] } },
      { worked: { title: 'Worked example: the final verdict on the three slopes', setup: 'Both problems were found: Breusch-Pagan rejected, and so did Breusch-Godfrey. Use the Newey-West standard errors and the 5% critical t of 1.985.',
        steps: [
          'MKT: `t = 0.95 ÷ 0.17 = **5.59**`, significant',
          'FUEL: `t = −0.20 ÷ 0.11 = **−1.82**`, not significant',
          'FRT: `t = 0.21 ÷ 0.12 = **1.75**`, not significant'
        ],
        answer: 'Only the market slope survives. The first printout called all three drivers significant. The data support one. The fund manager’s story about fuel and freight may still be true, but these 100 months do not prove it.' } },
      { fig: { type: 'bars', title: 'The size of the fuel t-statistic shrinks as each fault is corrected', unit: '', dp: 2, items: [['Ordinary', 2.86, 'significant'], ['White', 2.22, 'significant'], ['Newey-West', 1.82, 'below 1.985']], note: 'Sizes without the minus sign. The coefficient is −0.20 in all three cases.' } },
      { h3: 'Which correction when?' },
      { table: { caption: 'Choosing the standard errors', head: ['What the tests found', 'Use'], rows: [
        ['Neither problem', 'Ordinary standard errors'],
        ['Conditional heteroskedasticity only', 'White (robust) standard errors'],
        ['Serial correlation only', 'Newey-West standard errors'],
        ['Both', 'Newey-West standard errors, which handle both'],
        ['Serial correlation with a lagged dependent variable', 'None of these. Change the model']
      ] } },
      { trap: 'Correcting the standard errors does not remove the serial correlation. The residuals still have a pattern that might be used to forecast better. If that matters, look for the missing variable or model the dynamics directly.' },
      { p: 'When serial correlation is **negative**, the correction works in the other direction. Neighbouring residuals have opposite signs, their products are negative and the corrected standard errors are smaller than the ordinary ones. A coefficient that looked insignificant can become significant.' },
      { trap: 'Corrected standard errors are not always larger. "Robust means bigger" is right for positive serial correlation, and wrong for negative.' },
      { key: 'Newey-West (HAC) standard errors handle serial correlation and heteroskedasticity together and leave the coefficients as they were, but they cannot rescue a model with a lagged dependent variable.' }
    ] },

    { id: 'multicollinearity', h: 'Multicollinearity: two variables telling the same story', los: [3], blocks: [
      { p: 'The third violation is not about the errors at all. It is about the independent variables. A slope in a multiple regression answers the question "what happens if this variable changes **while the others stay the same**?" If two variables always move together, the data contain almost no months in which one moved and the other did not. The question has no clear answer.' },
      { eg: 'Two people always push a car together and it always moves. How strong is each of them? You can say a lot about the pair and almost nothing about either one, because you never saw one push alone.' },
      { def: ['Multicollinearity', 'Two or more independent variables, or combinations of them, are highly but not perfectly correlated with each other.'] },
      { p: 'If the relationship is exact, it is **perfect collinearity** and least squares cannot be calculated at all. A classic case is entering a return in per cent and the same return in basis points, or one dummy variable for every category plus an intercept. Software stops or drops a variable. Multicollinearity is the near miss, and it runs without any warning.' },
      { h3: 'What it does to the results' },
      { list: [
        '**Coefficients:** still unbiased and consistent, but very imprecise. A few different months can change their size or even their sign.',
        '**Standard errors:** large. This is an honest report of how little the data can say about each variable alone.',
        '**t-statistics:** small, so real drivers look insignificant. This is a **Type II error**, a missed discovery.',
        '**F-statistic and R-squared:** unharmed. The group as a whole is still measured well.'
      ] },
      { p: 'Watch it happen. The analyst adds a fourth variable, DSL, the change in the price of diesel. Diesel and marine fuel are both refined from crude oil and move almost together. To see this one problem on its own, we return to ordinary standard errors.' },
      { table: { caption: 'Before and after adding a near-duplicate variable', head: ['Variable', 'Three-variable model: coefficient (SE), t', 'Four-variable model: coefficient (SE), t'], rows: [
        ['MKT', '0.95 (0.11), 8.64', '0.94 (0.11), 8.55'],
        ['FUEL', '−0.20 (0.07), −2.86', '−0.11 (0.21), −0.52'],
        ['DSL', 'not included', '−0.10 (0.22), −0.45'],
        ['FRT', '0.21 (0.10), 2.10', '0.20 (0.10), 2.00'],
        ['R-squared', '0.520', '0.521'],
        ['Adjusted R-squared', '0.505', '0.501']
      ] } },
      { p: 'The fuel effect has not vanished. It has been split between two variables, −0.11 and −0.10, which add to roughly the old −0.20. But the standard error of FUEL has tripled, from 0.07 to 0.21, so neither half looks significant. R-squared hardly moved, because diesel brought no new information, and adjusted R-squared fell.' },
      { worked: { title: 'Worked example: together significant, separately not', setup: 'Leaving out both fuel variables gives an R-squared of 0.479. Test the pair jointly at the 5% level. The critical F with 2 and 95 degrees of freedom is 3.09. For the whole model, the critical F with 4 and 95 is 2.47.',
        steps: [
          'Residual degrees of freedom of the larger model: `100 − 4 − 1 = 95`',
          'Separately: the t-statistics are −0.52 and −0.45, both far inside plus or minus 1.985',
          'Jointly: `F = ((0.521 − 0.479) ÷ 2) ÷ ((1 − 0.521) ÷ 95) = **4.16**`',
          '`4.16 > 3.09`, so the pair is jointly significant',
          'Whole model: `F = (0.521 ÷ 4) ÷ ((1 − 0.521) ÷ 95) = **25.83**`, far above 2.47'
        ],
        answer: 'The group matters, yet neither member can be shown to matter. That contradiction is multicollinearity in one line.' } },
      { p: 'This is the **classic symptom**: a high R-squared and a significant F-statistic together with insignificant t-statistics. If a vignette shows you that combination, multicollinearity should be your first thought.' },
      { h3: 'Pairwise correlations are not enough' },
      { p: 'With only two independent variables, a high correlation between them settles the matter. With three or more it does not. Suppose a model has the portfolio weights in shares, bonds and property, and cash is always tiny. No pair needs to be highly correlated, yet any one weight is almost exactly 100% minus the other two. So low pairwise correlations do not prove that you are safe.' },
      { trap: 'Contrast the directions. Heteroskedasticity and positive serial correlation make t-statistics too **large** (Type I errors). Multicollinearity makes them too **small** (Type II errors). The exam swaps these in answer choices all the time.' },
      { key: 'Multicollinearity leaves the coefficients unbiased but inflates their standard errors; the giveaway is a significant F and a high R-squared with insignificant t-statistics.' }
    ] },

    { id: 'vif', h: 'The variance inflation factor and the remedies', los: [3], blocks: [
      { p: 'To measure multicollinearity, ask each independent variable: "How much of you is already explained by the others?" Take one independent variable, make it the dependent variable for a moment, and regress it on all the other independent variables. The original Y plays no part. Call the R-squared of that regression `R²_j`.' },
      { formula: 'VIF_j = 1 ÷ (1 − R²_j)', name: 'Variance inflation factor', vars: [['VIF_j', 'variance inflation factor of independent variable j'], ['R²_j', 'R-squared from regressing variable j on all the other independent variables']], where: 'The minimum is 1, when variable j is unrelated to the others. There is one VIF for each independent variable.' },
      { p: 'The name says what it does. The **variance** of the estimated slope is multiplied by the VIF, compared with a variable that shares nothing with the others. The standard error is the square root of the variance, so it is multiplied by the square root of the VIF.' },
      { table: { caption: 'From shared variation to inflation', head: ['`R²_j`', 'VIF', 'Standard error multiplied by'], rows: [
        ['0', '1.00', '1.00'],
        ['0.50', '2.00', '1.41'],
        ['0.80', '5.00', '2.24'],
        ['0.90', '10.00', '3.16'],
        ['0.95', '20.00', '4.47']
      ] } },
      { fig: { type: 'line', title: 'VIF explodes as a variable becomes predictable from the others', x: 'R-squared of variable j on the other independent variables', y: 'VIF', xTicks: [0, 0.2, 0.4, 0.6, 0.8], series: [{ name: 'VIF', pts: [[0, 1], [0.25, 1.33], [0.5, 2], [0.8, 5], [0.9, 10], [0.95, 20]] }], marks: [{ x: 0.8, y: 5, label: '5: look closer' }, { x: 0.9, y: 10, label: '10: serious' }] } },
      { h3: 'Reading the number' },
      { list: [
        '**Above 5:** worth investigating. The other variables explain more than 80% of this one.',
        '**Above 10:** serious multicollinearity that needs correcting. The others explain more than 90%.',
        '**Near 1:** no concern.'
      ] },
      { p: 'These are rules of thumb and not formal tests. There is no null hypothesis and no critical value.' },
      { worked: { title: 'Worked example: VIFs for the four-variable Tern Fund model', setup: 'Each variable is regressed on the other three. The R-squareds are 0.10 for MKT, 0.91 for FUEL, 0.92 for DSL and 0.25 for FRT.',
        steps: [
          'MKT: `1 ÷ (1 − 0.10) = **1.11**`',
          'FUEL: `1 ÷ (1 − 0.91) = **11.11**`',
          'DSL: `1 ÷ (1 − 0.92) = **12.50**`',
          'FRT: `1 ÷ (1 − 0.25) = **1.33**`',
          'Before diesel was added, regressing FUEL on MKT and FRT gave 0.19, so its VIF was `1 ÷ (1 − 0.19) = 1.23`',
          'Growth in the standard error of FUEL: `√(11.11 ÷ 1.23) = 3.0` times, and `0.07 × 3.0 = 0.21`, just what the printout shows'
        ],
        answer: 'FUEL and DSL are both above 10, so the problem is serious and we know which two variables cause it. MKT and FRT are not affected, and their standard errors hardly moved.' } },
      { trap: 'Do not calculate the VIF from the main regression’s R-squared. Using 0.521 gives 2.09, which is not the VIF of anything in the model. You need the R-squared of one X on the other X variables.' },
      { worked: { title: 'Worked example: two independent variables', setup: 'A model has only two independent variables and their correlation is 0.90. With just two, `R²_j` is the square of the correlation.',
        steps: [
          '`R²_j = 0.90² = 0.81`',
          '`VIF = 1 ÷ (1 − 0.81) = **5.26**`'
        ],
        answer: 'Both variables have the same VIF, 5.26, which is above 5, so it deserves a closer look but is not above 10.' } },
      { h3: 'What to do about it' },
      { list: [
        '**Drop one of the overlapping variables.** The usual fix. Keep the one with the stronger economic reason. Here marine fuel is what ships burn, so drop DSL.',
        '**Use a different proxy or combine them.** One average fuel price index could replace both variables.',
        '**Increase the sample size.** More data shrink all standard errors. It is a good answer in theory, but more data are not always available.',
        '**Do nothing, if you only want a forecast.** The fitted values are fine as long as the variables keep moving together. The problem is only in reading the separate slopes.'
      ] },
      { p: 'Dropping has a cost to keep in mind. If the variable you remove truly matters, you create an omitted variable. After dropping diesel, the FUEL slope of −0.20 describes marine fuel **and** whatever diesel was doing alongside it. That is acceptable if you say so, and misleading if you claim it is marine fuel alone.' },
      { trap: 'Robust or Newey-West standard errors do not cure multicollinearity. The large standard errors are not a mistake to be corrected. They are the truth about a sample that cannot separate the variables.' },
      { key: '`VIF_j = 1 ÷ (1 − R²_j)`: above 5 look closer, above 10 act, usually by dropping or replacing one of the overlapping variables.' }
    ] },

    { id: 'whole-checkup', h: 'The full check-up: violation, effect, test and fix', los: [0, 1, 2, 3], blocks: [
      { p: 'You now have every tool. This last section puts them in order, so that a page of vignette output becomes a short checklist.' },
      { table: { caption: 'The whole chapter on one page', head: ['Problem', 'Coefficients', 'Inference', 'How to detect it', 'Fix'], rows: [
        ['Omitted variable, correlated with an included one', 'Biased and inconsistent', 'Invalid', 'Economic reasoning, patterns in residuals', 'Add the variable'],
        ['Omitted variable, uncorrelated', 'Slopes fine, intercept biased', 'Less precise', 'Economic reasoning', 'Add the variable'],
        ['Wrong form, scale or pooling', 'Misleading', 'Invalid', 'Residual plots, joint F-test', 'Transform, common-size, split the sample'],
        ['Unconditional heteroskedasticity', 'Fine', 'No major problem', 'Plot', 'None needed'],
        ['Conditional heteroskedasticity', 'Consistent', 'Standard errors usually too small, t too large, F unreliable', 'Breusch-Pagan', 'Robust (White) standard errors'],
        ['Positive serial correlation, no lagged Y', 'Consistent', 'Standard errors too small, t and F too large', 'Durbin-Watson, Breusch-Godfrey', 'Newey-West standard errors'],
        ['Negative serial correlation, no lagged Y', 'Consistent', 'Standard errors too large, t and F too small', 'Durbin-Watson, Breusch-Godfrey', 'Newey-West standard errors'],
        ['Serial correlation with lagged Y', 'Inconsistent', 'Invalid', 'Breusch-Godfrey', 'Change the model'],
        ['Multicollinearity', 'Unbiased but imprecise', 'Standard errors large, t too small, F fine', 'VIF; high R-squared with low t', 'Drop or replace a variable, more data']
      ] } },
      { table: { caption: 'The three tests side by side', head: ['Test', 'Null hypothesis', 'Statistic', 'Distribution'], rows: [
        ['Breusch-Pagan', 'No conditional heteroskedasticity', 'n times the R-squared of squared residuals on the X variables', 'Chi-square, k df, right tail'],
        ['Durbin-Watson', 'No first-order serial correlation', 'About `2 × (1 − r)`', 'Bounds `d_L` and `d_U`'],
        ['Breusch-Godfrey', 'No serial correlation up to order p', 'Joint F-test on the lagged residuals', 'F with p and `n − p − k − 1` df']
      ] } },
      { fig: { type: 'flow', title: 'The order of work', steps: [['Check the form', 'Right variables, shape, scale and sample?'], ['Check the X variables', 'VIFs above 5 or 10?'], ['Check for serial correlation', 'Breusch-Godfrey or Durbin-Watson'], ['Check for heteroskedasticity', 'Breusch-Pagan'], ['Correct, then conclude', 'Read the t-statistics last']] } },
      { p: 'The order matters. Form comes first, because a form error can cause any of the other findings. The t-statistics come last, because they mean nothing until the rest is settled.' },
      { worked: { title: 'Worked example: a complete diagnosis from vignette output', setup: 'A new model explains the monthly return of an invented options fund with two independent variables, neither of them a lagged return. It uses 60 months. Slope on volatility: 0.36, standard error 0.20. The regression of squared residuals on the two variables has an R-squared of 0.04. DW is 2.61, with bounds of 1.51 and 1.65. Regressing one independent variable on the other gives an R-squared of 0.30. The Newey-West standard error of the volatility slope is 0.15. The critical t with 57 degrees of freedom is 2.002 and the critical chi-square with 2 is 5.991.',
        steps: [
          'Multicollinearity: `VIF = 1 ÷ (1 − 0.30) = 1.43`, well below 5. No concern',
          'Heteroskedasticity: `BP = 60 × 0.04 = 2.40`, below 5.991. Do not reject: no evidence of it',
          'Serial correlation: DW is above 2, so look at the upper side. `4 − 1.51 = 2.49`, and `2.61 > 2.49`. Reject: negative serial correlation',
          'Implied correlation: `r ≈ 1 − 2.61 ÷ 2 = −0.305`',
          'No lagged dependent variable, so the slope of 0.36 is consistent. The ordinary standard error is too large',
          'Ordinary: `t = 0.36 ÷ 0.20 = 1.80`, below 2.002, "not significant"',
          'Corrected: `t = 0.36 ÷ 0.15 = **2.40**`, above 2.002, significant'
        ],
        answer: 'This time the uncorrected printout hid a real effect, a Type II error. The volatility slope is significant once the standard error is right.' } },
      { h3: 'How the exam words its questions' },
      { list: [
        '**"The analyst’s conclusion is most likely..."** Work out whether the standard errors were too small or too large, then decide whether the significance is overstated or understated.',
        '**"Which problem is indicated?"** Significant F with weak t-statistics points to multicollinearity. A chi-square statistic points to Breusch-Pagan. DW far from 2 points to serial correlation.',
        '**"The best correction is..."** Match the fix to the fault. Robust for heteroskedasticity, Newey-West for serial correlation or both, dropping a variable for multicollinearity.',
        '**"The coefficients are..."** They are consistent in every case except a correlated omitted variable, a wrong form, or serial correlation with a lagged dependent variable.'
      ] },
      { tip: 'One line to carry into the exam: heteroskedasticity and positive serial correlation make you overconfident; negative serial correlation and multicollinearity make you too cautious.' },
      { key: 'Fix the form first, check the variables, test the residuals, correct the standard errors, and only then read the t-statistics.' }
    ] }
  ],
  recap: [
    'A model is misspecified when its variables, form, scale or sample do not fit the relationship being studied; the damage can fall on the coefficients, on the inference or on both.',
    'Good models rest on economic reasoning, are parsimonious, work out of sample, have the right functional form and satisfy the regression assumptions.',
    'An omitted variable that is correlated with an included one makes the coefficients biased and inconsistent; an uncorrelated one leaves the slopes intact but biases the intercept.',
    'Wrong form, unscaled data and wrongly pooled samples push structure into the residuals and show up as heteroskedasticity, serial correlation or multicollinearity.',
    'Conditional heteroskedasticity leaves the coefficients consistent but usually makes standard errors too small and t-statistics too large; unconditional heteroskedasticity is no major problem.',
    'The Breusch-Pagan statistic is n times the R-squared from regressing squared residuals on the independent variables, compared with chi-square on k degrees of freedom in the right tail.',
    'Robust (White) standard errors correct for heteroskedasticity without changing any coefficient.',
    'Positive serial correlation makes standard errors too small and negative makes them too large; the coefficients stay consistent unless the model contains a lagged dependent variable.',
    'Durbin-Watson is about `2(1 − r)` and tests the first order only; Breusch-Godfrey tests up to order p with an F-statistic on p and `n − p − k − 1` degrees of freedom.',
    'Newey-West standard errors correct for serial correlation and heteroskedasticity together.',
    'Multicollinearity inflates standard errors and shrinks t-statistics, while R-squared and the F-test stay valid.',
    'The variance inflation factor is 1 ÷ (1 − R-squared of one X on the others): above 5 investigate, above 10 correct, usually by dropping or replacing a variable.'
  ],
  formulas: [
    ['F-test of the whole model', 'F = (R² ÷ k) ÷ ((1 − R²) ÷ (n − k − 1))'],
    ['Omitted variable bias', 'Short slope = b₁ + b₂ × δ₁'],
    ['Joint F-test of a restriction', 'F = ((SSE_R − SSE_U) ÷ q) ÷ (SSE_U ÷ (n − k − 1))'],
    ['Breusch-Pagan statistic', 'BP = n × R²_aux'],
    ['Durbin-Watson statistic', 'DW = (Σ_(t=2)^T (e_t − e_(t−1))^2) ÷ (Σ_(t=1)^T e_t^2)'],
    ['Durbin-Watson shortcut', 'DW ≈ 2 × (1 − r)'],
    ['Breusch-Godfrey F-statistic', 'F = (R²_BG ÷ p) ÷ ((1 − R²_BG) ÷ (n − p − k − 1))'],
    ['Variance inflation factor', 'VIF_j = 1 ÷ (1 − R²_j)']
  ],
  glossary: [
    ['Model specification', 'The choice of variables, their form and the sample used in a regression.'],
    ['Misspecification', 'A specification that is wrong in a way that distorts the estimates or the inference.'],
    ['Biased estimate', 'An estimate that leans systematically away from the true value.'],
    ['Inconsistent estimate', 'An estimate that does not close in on the true value even as the sample grows.'],
    ['Parsimony', 'Using as few variables as will do the job.'],
    ['Data mining', 'Searching many variables for significance without a prior economic reason.'],
    ['Overfitting', 'Fitting the noise of one sample, so that the model fails on new data.'],
    ['Omitted variable bias', 'The distortion of a slope that picks up the effect of a missing, correlated variable.'],
    ['Common-size data', 'Amounts divided by a measure of size, such as revenue or total assets.'],
    ['Structural break', 'A point where the true relationship between variables changes.'],
    ['Homoskedasticity', 'The same error variance for every observation.'],
    ['Conditional heteroskedasticity', 'Error variance that is related to the values of the independent variables.'],
    ['Unconditional heteroskedasticity', 'Error variance that changes, but not in relation to the independent variables.'],
    ['Breusch-Pagan test', 'A chi-square test for conditional heteroskedasticity based on squared residuals.'],
    ['Robust standard errors', 'Standard errors that stay valid under heteroskedasticity; also called White-corrected.'],
    ['Serial correlation', 'Correlation between errors in different periods; also called autocorrelation.'],
    ['Lagged dependent variable', 'A past value of Y used as an independent variable.'],
    ['Durbin-Watson statistic', 'A measure between 0 and 4 of first-order serial correlation; about 2 is healthy.'],
    ['Breusch-Godfrey test', 'An F-test for serial correlation up to a chosen order, using lagged residuals.'],
    ['Newey-West standard errors', 'Standard errors that stay valid under both serial correlation and heteroskedasticity.'],
    ['Multicollinearity', 'High but not perfect correlation among independent variables or combinations of them.'],
    ['Perfect collinearity', 'An exact linear relationship among independent variables, which makes the regression impossible to calculate.'],
    ['Variance inflation factor (VIF)', 'How many times the variance of a slope is multiplied because its variable overlaps with the others.'],
    ['Type I error', 'Rejecting a true null hypothesis: a false discovery.'],
    ['Type II error', 'Failing to reject a false null hypothesis: a missed discovery.']
  ],
  checks: (function () {
    /* small helpers: S simple regression, C chi-square right tail, B/T F right tail, D Durbin-Watson pieces */
    var H = "(function(){function s(a){return a.reduce(function(p,v){return p+v},0)}" +
      "function S(x,y){var n=x.length,mx=s(x)/n,my=s(y)/n,a=0,b=0,c=0;x.forEach(function(v,i){a+=(v-mx)*(y[i]-my);b+=(v-mx)*(v-mx);c+=(y[i]-my)*(y[i]-my)});var k=a/b,t=my-k*mx,e=y.map(function(v,i){return v-t-k*x[i]});return{b:k,a:t,xy:a,xx:b,yy:c,r2:a*a/b/c,e:e,sse:s(e.map(function(v){return v*v}))}}" +
      "function lg(z){var c=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,0.001208650973866179,-0.000005395239384953],y=z,t=z+5.5,q=1.000000000190015;t-=(z+0.5)*Math.log(t);c.forEach(function(k){q+=k/++y});return -t+Math.log(2.5066282746310005*q/z)}" +
      "function C(q,k){var a=0,t=Math.exp(-q/2+k/2*Math.log(q/2)-lg(k/2+1));for(var i=1;i<400;i++){a+=t;t*=q/2/(k/2+i)}return 1-a}" +
      "function cf(a,b,x){var c=1,d=1/(1-(a+b)*x/(a+1)),h=d;for(var m=1;m<400;m++){var g=m*(b-m)*x/((a-1+2*m)*(a+2*m));d=1/(1+g*d);c=1+g/c;h*=d*c;g=-(a+m)*(a+b+m)*x/((a+2*m)*(a+1+2*m));d=1/(1+g*d);c=1+g/c;h*=d*c}return h}" +
      "function T(f,p,q){var a=q/2,b=p/2,x=q/(q+p*f),t=Math.exp(lg(a+b)-lg(a)-lg(b)+a*Math.log(x)+b*Math.log(1-x));return x<(a+1)/(a+b+2)?t*cf(a,b,x)/a:1-t*cf(b,a,1-x)/b}" +
      "function inv(f){var a=0.0001,b=500;for(var i=0;i<80;i++){var m=(a+b)/2;if(f(m)>0)a=m;else b=m}return a}" +
      "function D(e){var n=0,r=0,q=s(e.map(function(v){return v*v}));for(var i=1;i<e.length;i++){n+=(e[i]-e[i-1])*(e[i]-e[i-1]);r+=e[i]*e[i-1]}return{n:n,q:q,d:n/q,r:r/q}}" +
      "return{s:s,S:S,C:C,D:D,cc:function(p,k){return inv(function(z){return C(z,k)-p})},cF:function(p,a,b){return inv(function(z){return T(z,a,b)-p})}}})()";
    var X5 = '[1,2,3,4,5]', X10 = '[1,2,3,4,5,6,7,8,9,10]', Y10 = '[2.8,2.9,4.1,3.9,5.7,5.1,5.5,7.4,8.3,7.3]';
    var E10 = H + '.S(' + X10 + ',' + H + '.S(' + X10 + ',' + Y10 + ').e.map(function(v){return v*v}))';
    var A = '[1,2,4,8,16,32,64]', LA = A + '.map(Math.log)', ER = '[1.21,1.09,1.01,0.89,0.81,0.69,0.60]';
    var REV = '[100,200,500,1000,4000,10000]', RD = '[5,14,20,60,200,600]', MK = '[8,12,30,70,360,700]';
    var P = '[0.6,0.9,0.7,0.2,-0.3,-0.8,-1.0,-0.6,-0.1,0.4,0.8,0.5,0.1,-0.5,-0.9]', N = '[0.6,-0.8,0.7,-0.3,0.4,-1.0,0.9,-0.6,0.2,-0.5,0.8,-0.1,0.5,-0.9,0.1]';
    var cx = '[-2,-1,0,1,2]', cy = '[-1,-0.6,0.2,0.4,1]', sx = '[-6,-3,0,3,6]', sy = '[-9.1,-4.4,0.2,4.2,9.1]';
    var PO = H + '.S(' + cx + '.concat(' + sx + '),' + cy + '.concat(' + sy + '))';
    return [
      ['0.12/0.30', '0.40'], ['0.95/0.11', '8.64'], ['-0.20/0.07', '−2.86'], ['0.21/0.10', '2.10'],
      ['(0.52*96)/(0.48*3)', '34.67'], ['1-0.48*99/96', '0.505'],
      [H + '.cF(0.05,3,96)', '2.70'], ['Math.sqrt(' + H + '.cF(0.05,1,96))', '1.985'], ['40*0.05', '2'],
      [H + '.S(' + X5 + ',[60,80,130,180,200]).b', '38'], [H + '.S(' + X5 + ',[60,80,130,180,200]).a', '16'], [H + '.S(' + X5 + ',[60,80,130,180,200]).xy', '380'],
      [H + '.S(' + X5 + ',[1,1,2,3,3]).b', '0.6'], ['10+20*5+30*3', '200'], ['20+30*0.6', '38'],
      [H + '.S(' + X5 + ',[3,1,2,1,3].map(function(z,i){return 10+20*(i+1)+30*z})).b', '20'], [H + '.S(' + X5 + ',[3,1,2,1,3].map(function(z,i){return 10+20*(i+1)+30*z})).a', '70'],
      [H + '.S(' + A + ',' + ER + ').a', '1.0512'], [H + '.S(' + A + ',' + ER + ').b*-1', '0.008334'], [H + '.S(' + A + ',' + ER + ').r2', '0.765'],
      [H + '.S(' + LA + ',' + ER + ').a', '1.2032'], [H + '.S(' + LA + ',' + ER + ').b', '−0.1458'], [H + '.S(' + LA + ',' + ER + ').r2', '0.998'],
      [H + '.S(' + A + ',' + ER + ').e[0]', '0.167'], [H + '.S(' + A + ',' + ER + ').e[1]', '0.055'], [H + '.S(' + A + ',' + ER + ').e[2]', '−0.008'], [H + '.S(' + A + ',' + ER + ').e[3]', '−0.095'], [H + '.S(' + A + ',' + ER + ').e[4]', '−0.108'], [H + '.S(' + A + ',' + ER + ').e[5]', '−0.095'], [H + '.S(' + A + ',' + ER + ').e[6]', '0.082'],
      [H + '.S(' + LA + ',' + ER + ').e[0]', '0.007'], [H + '.S(' + LA + ',' + ER + ').e[1]', '−0.012'], [H + '.S(' + LA + ',' + ER + ').e[2]', '0.009'], [H + '.S(' + LA + ',' + ER + ').e[3]', '−0.010'], [H + '.S(' + LA + ',' + ER + ').e[4]', '0.011'], [H + '.S(' + LA + ',' + ER + ').e[5]', '−0.008'], [H + '.S(' + LA + ',' + ER + ').e[6]', '0.003'],
      ['1.0512-0.008334*128', '−0.016'], ['Math.log(128)', '4.8520'], ['1.2032-0.1458*Math.log(128)', '0.496'], ['-0.1458*Math.log(2)', '−0.101'],
      [H + '.S(' + RD + ',' + MK + ').r2', '0.967'], [H + '.S(' + RD + '.map(function(v,i){return v/' + REV + '[i]}),' + MK + '.map(function(v,i){return v/' + REV + '[i]})).r2', '0.060'],
      [H + '.S(' + cx + ',' + cy + ').b', '0.50'], [H + '.S(' + sx + ',' + sy + ').b', '1.50'], [PO + '.b', '1.40'], [PO + '.r2', '0.955'], [PO + '.sse', '9.22'], [H + '.S(' + cx + ',' + cy + ').sse', '0.06'], [H + '.S(' + sx + ',' + sy + ').sse', '0.16'],
      ['((9.22-0.22)/2)/(0.22/6)', '122.7'], ['0.22/6', '0.036667'], [H + '.cF(0.05,2,6)', '5.14'],
      ['0.42/0.18', '2.33'], ['0.42/0.24', '1.75'],
      [H + '.S(' + X10 + ',' + Y10 + ').b', '0.6'], [H + '.S(' + X10 + ',' + Y10 + ').a', '2'], [H + '.S(' + X10 + ',' + Y10 + ').sse', '3.36'],
      ['(0.04+0.09+0.09+0.25+0.49)/5', '0.192'], ['(0.25+0.49+0.36+0.81+0.49)/5', '0.48'],
      [E10 + '.xx', '82.5'], [E10 + '.xy', '5.46'], [E10 + '.yy', '0.51984'], [E10 + '.b', '0.0662'], [E10 + '.r2', '0.6951'], ['10*' + E10 + '.r2', '6.95'],
      [H + '.cc(0.05,1)', '3.841'], [H + '.cc(0.05,2)', '5.991'], [H + '.cc(0.05,3)', '7.815'], [H + '.cc(0.05,4)', '9.488'], [H + '.cc(0.01,1)', '6.635'], [H + '.cc(0.01,2)', '9.210'], [H + '.cc(0.01,3)', '11.345'], [H + '.cc(0.01,4)', '13.277'],
      ['100*0.085', '8.50'], [H + '.C(8.5,3)', '0.037'],
      ['0.95/0.15', '6.33'], ['-0.20/0.09', '−2.22'], ['0.21/0.11', '1.91'],
      ['100*(1-0.34)/(1+0.34)', '49.3'], ['Math.sqrt(1.34/0.66)', '1.42'], ['2.5/1.42', '1.76'], ['(0.3+0.4)/(1+0.3*0.4)', '0.625'],
      [H + '.D(' + P + ').n', '2.51'], [H + '.D(' + P + ').q', '5.92'], [H + '.D(' + P + ').d', '0.42'], [H + '.D(' + N + ').n', '20.47'], [H + '.D(' + N + ').q', '5.92'], [H + '.D(' + N + ').d', '3.46'], [H + '.D(' + P + ').r', '0.689'], ['2*(1-0.689)', '0.62'],
      ['1-1.32/2', '0.34'], ['4-1.61', '2.39'],
      ['(0.13/2)/((1-0.13)/94)', '7.02'], ['0.87/94', '0.0092553'], [H + '.cF(0.05,2,94)', '3.09'], ['0.34/0.097', '3.51'], ['3.51*3.51', '12.3'], ['100*0.13', '13.0'],
      ['0.95/0.17', '5.59'], ['-0.20/0.11', '−1.82'], ['0.21/0.12', '1.75'],
      ['0.94/0.11', '8.55'], ['-0.11/0.21', '−0.52'], ['-0.10/0.22', '−0.45'], ['0.20/0.10', '2.00'], ['1-(1-0.521)*99/95', '0.501'],
      ['((0.521-0.479)/2)/((1-0.521)/95)', '4.16'], ['(0.521/4)/((1-0.521)/95)', '25.83'], [H + '.cF(0.05,2,95)', '3.09'], [H + '.cF(0.05,4,95)', '2.47'],
      ['1/(1-0.5)', '2.00'], ['1/(1-0.8)', '5.00'], ['1/(1-0.9)', '10.00'], ['1/(1-0.95)', '20.00'], ['Math.sqrt(2)', '1.41'], ['Math.sqrt(5)', '2.24'], ['Math.sqrt(10)', '3.16'], ['Math.sqrt(20)', '4.47'],
      ['1/0.9', '1.11'], ['1/0.09', '11.11'], ['1/0.08', '12.50'], ['1/0.75', '1.33'], ['1/0.81', '1.23'], ['Math.sqrt(0.81/0.09)', '3.0'], ['0.07*3', '0.21'], ['1/(1-0.9*0.9)', '5.26'], ['1/(1-0.521)', '2.09'],
      ['1/0.7', '1.43'], ['60*0.04', '2.40'], ['4-1.51', '2.49'], ['1-2.61/2', '−0.305'], ['0.36/0.20', '1.80'], ['0.36/0.15', '2.40'], ['Math.sqrt(' + H + '.cF(0.05,1,57))', '2.002']
    ];
  })()
});
