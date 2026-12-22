/* Level II Quantitative Methods, Learning Module 5: Time-Series Analysis.
   Original teaching text written for this site. */
LESSON('r2-quant-05', {
  minutes: 120,
  why: 'Prices, sales, margins, interest rates and volatility all arrive one period after another, and much of an analyst’s work is saying what comes next. This chapter teaches you how to model such data: when a simple trend line is enough, when today’s value should be explained by yesterday’s, and how to spot the traps (trends that wander, seasons, changing volatility) that make an impressive regression worthless. It leans on the regression chapters before it, and it closes with one step-by-step routine that ties every test together.',
  before: ['r1-quant-10', 'r2-quant-01', 'r2-quant-03'],
  outcomes: [
    'Calculate and assess the value a linear or log-linear trend model predicts, given its estimated coefficients',
    'Decide whether a linear or a log-linear trend suits a series, and explain where trend models fall short',
    'Explain what covariance stationarity requires and what goes wrong when a series is not stationary',
    'Describe an autoregressive model of order p and produce one-period and two-period forecasts from its coefficients',
    'Use the autocorrelations of the residuals to test whether an autoregressive model fits its series',
    'Explain mean reversion and calculate the level a series reverts to',
    'Tell in-sample from out-of-sample forecasts and rank models by root mean squared error',
    'Explain why the coefficients of time-series models are often unstable from one sample period to another',
    'Describe random walks, with and without drift, and contrast them with covariance stationary series',
    'Explain what a unit root implies, when to expect one, how to test for one, and how first differencing makes the series usable in an autoregressive model',
    'Set out the steps of the unit root test for nonstationarity and link the test to the autoregressive model it comes from',
    'Test and correct a time-series model for seasonality, and calculate and interpret a forecast from a model with a seasonal lag',
    'Explain autoregressive conditional heteroskedasticity and use an ARCH model to predict the variance of a series',
    'Explain how to check time series for unit roots and cointegration before using them in a linear regression',
    'Choose a suitable time-series model for an investment problem and justify the choice'
  ],
  sections: [
    { id: 'what-is-a-time-series', h: 'What a time series is, and why it needs its own tools', los: [14], blocks: [
      { p: 'A **time series** is a set of observations on one variable, taken at successive points in time: quarterly sales, monthly inflation, daily exchange rates. The order matters. If you shuffle a list of 500 companies’ price-to-earnings ratios nothing is lost, but if you shuffle a company’s sales history you destroy the story.' },
      { p: 'We study a time series for two reasons. The first is to **explain the past**: how fast has it grown, does it have a season, how quickly do shocks fade? The second is to **predict the future** using nothing more than the series’ own history. This chapter does both, almost entirely with a tool you already own: linear regression.' },
      { def: ['Time series', 'Observations on one variable at successive, usually equally spaced, dates. We write the value at time t as `x_t`, the value one period earlier as `x_(t−1)`, and the value one period later as `x_(t+1)`.'] },
      { h3: 'Two ways to explain today’s value' },
      { p: 'There are two basic ideas. A **trend model** says the calendar explains the series: sales are higher in quarter 40 than in quarter 20 simply because 20 more quarters have passed. An **autoregressive model** says the past of the series explains it: this quarter’s margin is high because last quarter’s was high. "Auto" means self, so an autoregression is a regression of a series on itself.' },
      { eg: 'You want to guess the height of the sea at noon tomorrow. "It rises a little every year because the climate is warming" is a trend idea. "It was high at noon today, so it will probably be highish tomorrow" is an autoregressive idea. Both can be useful; they use different information.' },
      { h3: 'Why ordinary regression can break' },
      { p: 'Regression relies on assumptions about the error term: errors are not correlated with one another, they have constant variance, and the relationship is the same throughout the sample. Time-series data breaks these assumptions far more often than cross-sectional data does. Three breakages fill this chapter.' },
      { list: [
        '**Correlated residuals.** If the model misses upwards this quarter, it tends to miss upwards next quarter. The standard errors are then wrong, and so are the t-statistics.',
        '**A series that is not stationary.** Its mean or variance drifts as time passes, so there is no single "average" for a regression to estimate.',
        '**Changing variance.** Calm periods and stormy periods cluster together, which again spoils the standard errors.'
      ] },
      { h3: 'The running example' },
      { p: 'Most sections use one invented company, **Larkfield**, a chain of garden centres. We have 65 quarters of its history: quarterly sales, which grew from $50.0 million to $248.2 million, and its operating margin in per cent. A few other invented series join in when Larkfield does not show the point: an exchange rate, a central bank’s policy rate, a fund’s returns and a pair of fuel prices.' },
      { table: { caption: 'Larkfield’s sales in selected quarters', head: ['Quarter t', 'Sales ($ million)'], rows: [
        ['1', '50.0'], ['33', '131.0'], ['36', '129.8'], ['60', '254.0'], ['61', '250.5'], ['62', '239.9'], ['63', '250.7'], ['64', '250.7'], ['65', '248.2']
      ] } },
      { tip: 'Number the first observation `t = 1`, the second `t = 2`, and so on. Exam questions often give a start date and ask for a forecast at a later date, so the first job is counting which t you need. With data from the first quarter of year 1, the first quarter of year 6 is `t = 21`, not 20.' },
      { key: 'A time series can be explained by the calendar (a trend) or by its own past (an autoregression), and either way the regression’s error assumptions must be checked before you trust it.' }
    ] },

    { id: 'linear-trend', h: 'Linear trend models', los: [0], blocks: [
      { p: 'The simplest model of a growing series is a straight line drawn through it. A **linear trend** says the series rises (or falls) by the same **amount** every period, apart from random error.' },
      { formula: 'y_t = b₀ + b₁ t + ε_t', name: 'Linear trend model', vars: [['y_t', 'value of the series at time t'], ['b₀', 'intercept: the trend value at time 0'], ['b₁', 'slope: the constant amount added each period'], ['t', 'time, counted 1, 2, 3, and so on'], ['ε_t', 'random error at time t']], where: 'The predicted trend value for period t is `b₀ + b₁ t`, because the expected error is zero.' },
      { p: 'This is an ordinary regression with one independent variable. The unusual thing is that the independent variable is just the count of time: 1, 2, 3, up to T. We estimate `b₀` and `b₁` by least squares exactly as in any simple regression.' },
      { table: { caption: 'Linear trend fitted to Larkfield’s sales, 65 quarters ($ million)', head: ['', 'Coefficient', 'Standard error', 't-statistic'], rows: [
        ['Intercept', '27.06', '3.38', '8.01'],
        ['Trend (t)', '3.35', '0.089', '37.64'],
        ['R-squared', '0.958', '', ''],
        ['Standard error of estimate', '13.46', '', '']
      ] } },
      { p: 'Read the slope first: on average, sales rose by **$3.35 million every quarter**. The t-statistic is the coefficient divided by its standard error, `3.35 ÷ 0.089 = 37.64`, which looks enormously significant. Hold that thought: the section on serial correlation shows why this t-statistic cannot be trusted.' },
      { worked: { title: 'Worked example: predicting with a linear trend', setup: 'Use the table to predict Larkfield’s sales one quarter past the end of the data (`t = 66`) and five years past it (`t = 85`).',
        steps: [
          'One quarter ahead, put 66 in for t: `27.06 + 3.35 × 66`',
          'Multiply first: `3.35 × 66 = 221.10`',
          'Add the intercept: `27.06 + 221.10 = **248.16**`',
          'Five years ahead is 20 quarters, so t = 85: `27.06 + 3.35 × 85 = 27.06 + 284.75 = **311.81**`'
        ],
        answer: 'The linear trend predicts sales of about $248.2 million next quarter and $311.8 million in five years. Every extra quarter adds the same $3.35 million, however far ahead you go.' } },
      { h3: 'How sure is the forecast?' },
      { p: 'A forecast comes with an error band. A rough 95% band is the forecast plus or minus about two standard errors of estimate. For t = 66 that is `248.16 ± 2.00 × 13.46`, or 221.24 to 275.08. The true band is slightly wider, because `b₀` and `b₁` are themselves only estimates, and it is only valid at all if the regression’s assumptions hold.' },
      { h3: 'What a poor linear trend looks like' },
      { p: 'To judge a trend, look at its residuals: actual minus fitted. A good trend leaves residuals that hop above and below zero with no pattern. Here is what the straight line leaves behind for Larkfield.' },
      { table: { caption: 'Linear trend: actual, fitted and residual', head: ['Quarter t', 'Actual', 'Fitted', 'Residual'], rows: [
        ['1', '50.0', '30.41', '+19.59'],
        ['36', '129.8', '147.66', '−17.86'],
        ['60', '254.0', '228.06', '+25.94']
      ] } },
      { p: 'The line is far too low at the start, too high in the middle and too low again near the end. Residuals that go plus, minus, plus like this are the signature of a curve being forced into a straight line. Larkfield’s sales are not growing by a constant amount. They are growing by a roughly constant percentage, and that calls for a different trend.' },
      { eg: 'A child’s money box that gets $5 every week grows in a straight line. A savings account that earns interest on interest curves upwards. If you draw a straight line through the savings account, you will be too high in the middle years and too low at both ends.' },
      { trap: 'The slope of a linear trend is an amount in the units of the series ($ million per quarter), not a growth rate. A constant $3.35 million was 6.7% of sales in quarter 1 but only 1.35% of sales in quarter 65, so a linear trend quietly assumes that percentage growth is fading.' },
      { key: 'A linear trend adds the same amount each period: the forecast is `b₀ + b₁ t`, and residuals that run plus, minus, plus say the true path is curved.' }
    ] },

    { id: 'log-linear-trend', h: 'Log-linear trend models', los: [0], blocks: [
      { p: 'Sales, profits, prices and populations tend to grow by a **percentage** each period, so the bigger they are, the more they add. That is exponential growth, and on a chart it curves upwards. A straight line cannot follow a curve, but there is a simple trick: take natural logarithms, and the curve becomes a straight line.' },
      { formula: 'y_t = e^(b₀ + b₁ t + ε_t)', name: 'Exponential growth', vars: [['y_t', 'value of the series at time t'], ['b₁', 'continuously compounded growth rate per period'], ['e', 'the base of natural logarithms, about 2.71828']] },
      { p: 'Take the natural logarithm of both sides. Because the logarithm undoes the exponential, the right-hand side is now a plain straight line that least squares can estimate. This is the **log-linear trend model**.' },
      { formula: 'ln(y_t) = b₀ + b₁ t + ε_t', name: 'Log-linear trend model', vars: [['ln(y_t)', 'natural logarithm of the series at time t'], ['b₀', 'trend value of the logarithm at time 0'], ['b₁', 'constant growth rate per period, continuously compounded'], ['ε_t', 'random error at time t']], where: 'To predict the series itself, first predict the logarithm, then undo it: `e^(b₀ + b₁ t)`.' },
      { h3: 'What the slope means' },
      { p: 'In a log-linear trend `b₁` is a growth **rate**. Moving on by one period adds `b₁` to the logarithm, which multiplies the series itself by `e^(b₁)`. So the exact percentage growth per period is `e^(b₁) − 1`. For small values the two are nearly equal, which is why people read `b₁` straight off as a percentage.' },
      { table: { caption: 'Log-linear trend fitted to Larkfield’s sales, 65 quarters', head: ['', 'Coefficient', 'Standard error', 't-statistic'], rows: [
        ['Intercept', '3.9540', '0.0133', '297.29'],
        ['Trend (t)', '0.0259', '0.00035', '74.00'],
        ['R-squared', '0.989', '', ''],
        ['Standard error of estimate', '0.0532', '', '']
      ] } },
      { worked: { title: 'Worked example: growth rate and forecasts from a log-linear trend', setup: 'Use the table to find Larkfield’s growth rate per quarter and per year, then predict sales for `t = 66` and `t = 85`.',
        steps: [
          'Growth per quarter: `e^(0.0259) − 1 = 0.02624`, or **2.62%**',
          'Growth per year is four quarters of it: `e^(4 × 0.0259) − 1 = e^(0.1036) − 1 = 0.10916`, or **10.92%**',
          'Logarithm of sales at t = 66: `3.9540 + 0.0259 × 66 = 3.9540 + 1.7094 = 5.6634`',
          'Undo the logarithm: `e^(5.6634) = **288.13**`',
          'Logarithm at t = 85: `3.9540 + 0.0259 × 85 = 3.9540 + 2.2015 = 6.1555`',
          'Undo it: `e^(6.1555) = **471.30**`'
        ],
        answer: 'The log-linear trend predicts $288.1 million next quarter and $471.3 million in five years. The linear trend said $311.8 million for the same date, so the choice of trend matters more and more as you look further ahead.' } },
      { tip: 'On the approved calculators, `e^x` is the second function of the LN key. Keep at least four decimals in the exponent: an error of 0.01 in the logarithm is an error of about 1% in the forecast.' },
      { trap: 'The most common slip is stopping one step early. `5.6634` is the predicted logarithm of sales, not sales. If an answer choice equals the logarithm, it is there to catch you.' },
      { h3: 'A subtle point about the forecast' },
      { p: 'Undoing the logarithm gives the middle (median) of the possible outcomes for sales rather than the exact average, because exponentials stretch upside errors more than downside ones. The gap is small when the standard error of estimate is small, as it is here, and exam questions use the plain `e^(b₀ + b₁ t)`.' },
      { key: 'A log-linear trend grows at a constant rate: predict `ln(y_t)` with `b₀ + b₁ t`, then raise e to that power to get back to the series.' }
    ] },

    { id: 'choosing-a-trend', h: 'Choosing between linear and log-linear trends', los: [1], blocks: [
      { p: 'The question to ask is simple: does the series change by a constant **amount** or by a constant **percentage**? Constant amounts call for a linear trend. Constant percentages call for a log-linear trend.' },
      { fig: { type: 'line', title: 'Larkfield’s sales against the two fitted trends', x: 'Quarter', y: 'Sales ($ million)', xTicks: [1, 13, 25, 37, 49, 65], series: [
        { name: 'Actual', pts: [[1, 50], [5, 57.5], [9, 71.1], [13, 75.2], [17, 82.8], [21, 91], [25, 104], [29, 124.3], [33, 131], [36, 129.8], [41, 161.6], [45, 159.7], [49, 173.1], [53, 214.6], [57, 240.4], [60, 254], [62, 239.9], [65, 248.2]] },
        { name: 'Linear', pts: [[1, 30.41], [65, 244.81]], dash: true },
        { name: 'Log-linear', pts: [[1, 53.51], [9, 65.83], [17, 80.99], [25, 99.64], [33, 122.57], [41, 150.79], [49, 185.51], [57, 228.22], [65, 280.76]] }
      ], note: 'The straight line starts too low and sits too high in the middle. The curve follows the shape far better, although actual sales end the sample well below it.' } },
      { h3: 'Four pieces of evidence' },
      { list: [
        '**The plot of the series.** A straight path suggests linear. A path that bends upwards as it grows suggests log-linear.',
        '**The plot of its logarithm.** If `ln(y_t)` against time looks straight, the log-linear model fits.',
        '**The residuals.** Residuals that stay on one side of zero for long stretches (plus, then minus, then plus) say the shape is wrong.',
        '**Economic sense.** Company sales, share prices, nominal output and populations compound, so they usually suit a log-linear trend. A water utility adding a fixed number of connections a month suits a linear one.'
      ] },
      { table: { caption: 'Fitted values at four dates: which trend tracks the data?', head: ['Quarter t', 'Actual', 'Linear fit', 'Log-linear fit'], rows: [
        ['1', '50.0', '30.41', '53.51'],
        ['36', '129.8', '147.66', '132.48'],
        ['60', '254.0', '228.06', '246.66'],
        ['65', '248.2', '244.81', '280.76']
      ] } },
      { p: 'At quarters 1, 36 and 60 the log-linear trend is much closer. That is the pattern across the whole sample, so a log-linear trend is the better of the two shapes. But look at quarter 65. The log-linear trend says 280.76 while actual sales are 248.2: Larkfield has ended the sample well below its own trend.' },
      { trap: 'Do not pick the winner by comparing the two R-squared figures or standard errors of estimate directly. One regression explains sales in $ million and the other explains the logarithm of sales, so 0.958 and 0.989 measure fit to two different things. Compare the residual patterns, or turn the fitted logarithms back into dollars first.' },
      { h3: 'What trend models cannot do' },
      { p: 'Any trend model assumes that the only thing that matters is the date. It ignores where the series is now. Larkfield’s logarithm of sales is `ln(248.2) = 5.5142`, while its trend value for quarter 65 is `3.9540 + 0.0259 × 65 = 5.6375`. The gap is `5.5142 − 5.6375 = −0.1233`, so sales are about 12% under trend.' },
      { p: 'Yet the trend forecast for quarter 66 is 288.13. To get there from 248.2 in one quarter, sales would have to jump 16.1%, more than six times their usual quarterly growth. Nobody who knew the latest number would forecast that. The trend model does not know, because the latest number is not one of its inputs.' },
      { eg: 'A commuter train is 12 minutes late at its last-but-one stop. The timetable still says it will arrive at 8:40. A trend model reads the timetable; an autoregressive model looks at where the train is.' },
      { p: 'This is the central limitation. When a series can stay above or below its trend for a long time, the residuals are correlated with one another, the trend model leaves information unused, and its standard errors are wrong. The next section shows how to test for exactly that.' },
      { key: 'Use a linear trend for constant amounts and a log-linear trend for constant percentage growth, and distrust both when the series wanders above or below its trend for long stretches.' }
    ] },

    { id: 'serial-correlation-dw', h: 'Serial correlation in trend models and the Durbin-Watson test', los: [1], blocks: [
      { p: 'A trend regression assumes each error is unrelated to the one before. When that fails, the errors have **serial correlation** (also called autocorrelation): knowing this quarter’s miss tells you something about next quarter’s miss. In business and economic data the correlation is nearly always **positive**: highs follow highs and lows follow lows.' },
      { def: ['Serial correlation', 'Correlation between the regression errors of different periods. First-order serial correlation is the correlation between neighbours, `ε_t` and `ε_(t−1)`.'] },
      { h3: 'Why it matters' },
      { p: 'Suppose you ask 65 people for their opinion, but they came in families who all think alike. You really have far fewer independent opinions than 65. Positively correlated residuals are the same: the sample carries less information than its size suggests. The regression formula does not know this, so it reports standard errors that are **too small** and t-statistics that are **too large**.' },
      { p: 'That is why Larkfield’s trend t-statistics of 37.64 and 74.00 cannot be taken at face value. With a pure time trend the coefficient estimates themselves are still reasonable, but the tests and the error bands around the forecast are not.' },
      { h3: 'The Durbin-Watson statistic' },
      { p: 'The **Durbin-Watson (DW) test** checks for first-order serial correlation in the residuals of a trend model. It compares the size of the changes in the residuals with the size of the residuals themselves. If neighbours are alike, the changes are small and DW is close to 0.' },
      { formula: 'DW = (Σ_(t=2)^T (e_t − e_(t−1))^2) ÷ (Σ_(t=1)^T e_t^2) ≈ 2(1 − r)', name: 'Durbin-Watson statistic', vars: [['e_t', 'residual in period t'], ['T', 'number of observations'], ['r', 'correlation between neighbouring residuals']], where: 'The approximation on the right is close in large samples.' },
      { list: [
        '**DW near 2** means `r` is near 0: no first-order serial correlation.',
        '**DW well below 2** means `r` is positive. At the extreme, `r = 1` gives DW of 0.',
        '**DW well above 2** means `r` is negative. At the extreme, `r = −1` gives DW of 4.'
      ] },
      { h3: 'Reading the critical values' },
      { p: 'The test has two critical values, a lower one `d_l` and an upper one `d_u`, that depend on the number of observations and of independent variables. The null hypothesis is that there is no positive serial correlation.' },
      { table: { caption: 'Decision rule for positive serial correlation', head: ['Where DW falls', 'Conclusion'], rows: [
        ['Below `d_l`', 'Reject the null: positive serial correlation is present'],
        ['Between `d_l` and `d_u`', 'The test is inconclusive'],
        ['Above `d_u`', 'Do not reject the null: no evidence of positive serial correlation']
      ] } },
      { worked: { title: 'Worked example: Durbin-Watson for Larkfield’s two trends', setup: 'The linear trend has DW = 0.174 and the log-linear trend has DW = 0.491. With 65 observations and one independent variable the 5% critical values are `d_l = 1.57` and `d_u = 1.63`. The correlation between neighbouring residuals in the log-linear model is 0.697.',
        steps: [
          'Linear trend: 0.174 is below 1.57, so reject the null of no positive serial correlation',
          'Log-linear trend: 0.491 is also below 1.57, so reject the null again',
          'Sense check with the approximation: `2 × (1 − 0.697) = 0.606`, in the same region as 0.491 (it is only approximate, and this is not a large sample)'
        ],
        answer: 'Both trend models have strong positive serial correlation. The log-linear trend has the better shape, but it still breaks a regression assumption, so neither model is good enough for forecasting.' } },
      { p: 'Notice what we learned. Moving from linear to log-linear raised DW from 0.174 to 0.491, because part of the pattern in the residuals came from the wrong shape. The rest did not go away. It comes from sales genuinely drifting above and below trend for years at a time.' },
      { h3: 'What to do about it' },
      { p: 'If neighbouring residuals are correlated, then the past of the series contains information that the trend ignores. The natural remedy is to put that past into the model. That gives an autoregressive model. First, though, we need to know which series an autoregressive model can safely be used on.' },
      { trap: 'Durbin-Watson belongs to trend models and other regressions with no lagged dependent variable. Once a past value of the series appears on the right-hand side, DW is no longer valid. For autoregressive models use the t-test on residual autocorrelations instead. Exam questions often print a DW figure beneath an autoregression to tempt you into using it.' },
      { key: 'DW is about `2(1 − r)`: a value below the lower critical value shows positive serial correlation, which makes a trend model’s t-statistics too large and points towards an autoregressive model.' }
    ] },

    { id: 'covariance-stationarity', h: 'Covariance stationarity: the entry ticket for autoregressions', los: [2], blocks: [
      { p: 'If you want to use the past of a series to predict its future, the past and the future must behave alike. That common-sense requirement has a formal name: **covariance stationarity**. A stationary series can move about, but the rules that govern its movement stay the same.' },
      { def: ['Covariance stationary series', 'A series whose mean, variance and covariances with its own past and future values are all constant over time and finite.'] },
      { p: 'The definition has three conditions, and all three must hold in every period:' },
      { list: [
        '**Constant, finite mean.** The expected value of `x_t` is the same in every period: `E(x_t) = μ`.',
        '**Constant, finite variance.** The spread around that mean is the same in every period.',
        '**Constant, finite covariance at each lag.** The covariance between `x_t` and `x_(t−k)` depends only on the gap k, not on the date t. For example, this quarter and last quarter are as closely linked in year 15 as they were in year 2.'
      ] },
      { eg: 'A thermostat-controlled room is stationary: the temperature wobbles around 20 degrees and the wobble looks the same in any week. The height of a growing child is not: the average for last year is no guide to the average for next year.' },
      { h3: 'Autocovariance and autocorrelation' },
      { p: 'The third condition uses the covariance of a series with its own past, called the **autocovariance**. Divide it by the variance and you get the **autocorrelation**, which always lies between −1 and +1. It answers the question: how strongly does the series today line up with the series k periods ago?' },
      { formula: 'ρ_k = Cov(x_t, x_(t−k)) ÷ σ_x^2', name: 'Autocorrelation at lag k', vars: [['ρ_k', 'autocorrelation of the series at lag k'], ['x_(t−k)', 'value of the series k periods earlier'], ['σ_x', 'standard deviation of the series']] },
      { h3: 'What goes wrong without it' },
      { p: 'You can always ask a computer to run the regression. If the series is not covariance stationary, the least squares estimates of an autoregressive model are **biased**, the usual t-tests do not follow a t distribution, and the results have no economic meaning. There is no fixed mean for the intercept to describe and no fixed relationship for the slope to measure.' },
      { h3: 'How to judge stationarity by eye' },
      { table: { caption: 'Four series and the first question to ask of each', head: ['Series', 'What the plot shows', 'Verdict'], rows: [
        ['Larkfield’s sales', 'Rises from 50.0 to 248.2', 'Not stationary: the mean keeps growing'],
        ['Larkfield’s sales growth', 'Moves around a level near 2.5% a quarter', 'Plausibly stationary, apart from a season to deal with'],
        ['Larkfield’s operating margin', 'Wobbles around 8% with similar swings throughout', 'Plausibly stationary'],
        ['An exchange rate', 'Wanders with no level it returns to', 'Probably not stationary']
      ] } },
      { p: 'A plot is only the start. A trend, a jump to a new level, swings that widen, or a slow wander with no home are all warning signs. A formal test (the unit root test) comes later in the chapter. As a rule, levels of growing things (sales, prices, output) are not stationary, while their growth rates often are.' },
      { trap: 'Stationary in the past does not mean stationary for ever. A company’s margin may hover around 8% for sixteen years and then a new competitor can shift it for good. The test describes the sample; the assumption that the future resembles it is yours.' },
      { key: 'An autoregressive model needs a covariance stationary series: constant, finite mean, variance and covariance at each lag. Without that, its estimates are biased and its tests are meaningless.' }
    ] },

    { id: 'ar-models', h: 'Autoregressive models and chain-rule forecasts', los: [3], blocks: [
      { p: 'An **autoregressive (AR) model** regresses a series on its own past values. The simplest uses just one past value and is called a first-order model, or AR(1).' },
      { formula: 'x_t = b₀ + b₁ x_(t−1) + ε_t', name: 'First-order autoregressive model, AR(1)', vars: [['x_t', 'value of the series this period'], ['x_(t−1)', 'value one period ago, called the first lag'], ['b₀', 'intercept'], ['b₁', 'how much of last period’s value carries over'], ['ε_t', 'new shock this period, with mean zero']] },
      { p: 'Nothing about the estimation is new: it is a regression in which the independent variable happens to be last period’s value of the dependent variable. Notice that we no longer write y for one variable and x for another, because there is only one variable.' },
      { p: 'If one lag is not enough, add more. A model of **order p** uses the last p values. The letter p is always the largest lag in the model.' },
      { formula: 'x_t = b₀ + b₁ x_(t−1) + b₂ x_(t−2) + ... + b_p x_(t−p) + ε_t', name: 'Autoregressive model of order p, AR(p)', vars: [['p', 'number of lags used'], ['b_p', 'coefficient on the value p periods ago'], ['x_(t−p)', 'value of the series p periods ago']] },
      { eg: 'Today’s mood depends on yesterday’s mood plus whatever happens today. That is AR(1). If a bad day still weighs on you directly two days later, over and above its effect on yesterday, you need a second lag: AR(2).' },
      { h3: 'Larkfield’s operating margin' },
      { p: 'Larkfield’s margin has no trend and wobbles around a level, so it is a good candidate. With 65 quarters of data there are only 64 usable pairs, because the first quarter has no earlier value to be regressed on.' },
      { table: { caption: 'AR(1) model of Larkfield’s operating margin (%), 64 observations', head: ['', 'Coefficient', 'Standard error', 't-statistic'], rows: [
        ['Intercept', '2.40', '0.72', '3.33'],
        ['First lag', '0.70', '0.0893', '7.84'],
        ['Standard error of estimate', '0.67', '', '']
      ] } },
      { p: 'The slope of 0.70 means that 70% of last quarter’s level carries into this quarter. The other part of the forecast is the constant 2.40, which keeps topping the margin up.' },
      { h3: 'Forecasting one period ahead' },
      { p: 'Write `F_(t+1)` for the forecast, made at time t, of the value at t + 1. The next shock is unknown, but its expected value is zero, so we simply leave it out.' },
      { formula: 'F_(t+1) = b₀ + b₁ x_t', name: 'One-period-ahead forecast from an AR(1)', vars: [['F_(t+1)', 'forecast made now for the next period'], ['x_t', 'the latest actual value']] },
      { h3: 'Forecasting two periods ahead: the chain rule' },
      { p: 'To forecast two periods ahead, the model wants the value at t + 1, but that has not happened yet. So use the best guess you have for it: the forecast you just made. Feeding each forecast into the next one is called the **chain rule of forecasting**.' },
      { formula: 'F_(t+2) = b₀ + b₁ F_(t+1)', name: 'Two-period-ahead forecast (chain rule)', vars: [['F_(t+1)', 'one-period-ahead forecast, standing in for the unknown actual'], ['F_(t+2)', 'forecast made now for two periods ahead']] },
      { worked: { title: 'Worked example: forecasting Larkfield’s margin', setup: 'Suppose the latest operating margin is 10.0%. Forecast the next two quarters with the AR(1) model.',
        steps: [
          'One quarter ahead: `2.40 + 0.70 × 10.0 = 2.40 + 7.00 = **9.40**`',
          'Two quarters ahead, use the forecast 9.40 in place of the unknown actual: `2.40 + 0.70 × 9.40`',
          'Multiply: `0.70 × 9.40 = 6.58`',
          'Add: `2.40 + 6.58 = **8.98**`'
        ],
        answer: 'The margin is expected to be 9.40% next quarter and 8.98% the quarter after. It is sliding back from an unusually high level, a behaviour we explain two sections from now.' } },
      { h3: 'With two lags' },
      { p: 'The chain rule works for any order. With an AR(2) you need the two latest values. For the one-step forecast both are actual numbers. For the two-step forecast, one is a forecast and the other is still an actual.' },
      { worked: { title: 'Worked example: two-step forecast from an AR(2)', setup: 'Monthly growth in the volume of a shipping line, in per cent, follows `x_t = 0.30 + 0.50 x_(t−1) + 0.35 x_(t−2)`. Growth was 3.2% this month and 2.6% last month.',
        steps: [
          'One month ahead, the first lag is this month (3.2) and the second lag is last month (2.6): `0.30 + 0.50 × 3.2 + 0.35 × 2.6`',
          'Work it out: `0.30 + 1.60 + 0.91 = **2.81**`',
          'Two months ahead, the first lag is the forecast (2.81) and the second lag is this month’s actual (3.2): `0.30 + 0.50 × 2.81 + 0.35 × 3.2`',
          'Work it out: `0.30 + 1.405 + 1.120 = **2.825**`'
        ],
        answer: 'Expected growth is 2.81% next month and about 2.83% the month after. Every lag moves along one place when the forecast date moves along one place.' } },
      { trap: 'In the two-step AR(2) forecast, people often leave 2.6 in the second-lag slot. Once you move one month on, last month’s 2.6 is three months before the target date and drops out of the model.' },
      { h3: 'Uncertainty grows with the horizon' },
      { p: 'A two-step forecast is less certain than a one-step forecast, because it inherits the error in the first step and adds a new one. For the margin model, the one-step error has a standard deviation of 0.67. The two-step error is the second shock plus 0.70 of the first, so its standard deviation is `0.67 × √(1 + 0.70^2) = 0.82`. Uncertainty about the coefficients themselves widens it further.' },
      { key: 'An AR(p) explains a series by its last p values; to forecast further ahead, feed each forecast back into the equation as if it were the actual.' }
    ] },

    { id: 'residual-autocorrelations', h: 'Does the model fit? Testing the residual autocorrelations', los: [4], blocks: [
      { p: 'An autoregressive model is supposed to capture everything the past can tell you. If it has done its job, what is left over should be pure noise: no residual should help predict another. So the test of the model is to look for autocorrelation in its residuals. If you find some, the model is **misspecified** and usually needs another lag.' },
      { h3: 'Why correlated errors are worse here' },
      { p: 'In a trend model, serial correlation spoils the standard errors but leaves the coefficients roughly right. In an autoregression it spoils the **coefficients** as well. The reason is that last period’s error is part of last period’s value, and last period’s value is now an independent variable. If errors are linked, that variable is linked to today’s error, and least squares is no longer consistent: even a huge sample gives the wrong answer.' },
      { h3: 'The test' },
      { p: 'Compute the correlation of the residuals with themselves one period earlier, two periods earlier, and so on. If the true autocorrelation is zero, each sample autocorrelation has a standard error of about 1 divided by the square root of the number of observations. Dividing gives a t-statistic.' },
      { formula: 't = r_k ÷ (1 ÷ √(T)) = r_k √(T)', name: 't-test for a residual autocorrelation', vars: [['r_k', 'sample autocorrelation of the residuals at lag k'], ['T', 'number of observations in the regression'], ['1 ÷ √(T)', 'standard error of each autocorrelation']], where: 'The null hypothesis is that the autocorrelation at lag k is zero. Compare the t-statistic with the two-tailed critical value, about 2 for a 5% test.' },
      { list: [
        '**Step 1.** Estimate the AR model, starting with one lag.',
        '**Step 2.** Compute the autocorrelations of its residuals at the first several lags. For quarterly data look at least as far as lag 4, and for monthly data as far as lag 12.',
        '**Step 3.** Test each one. If none differs significantly from zero, the model is well specified.',
        '**Step 4.** If any is significant, add a lag, estimate again and repeat from step 2.'
      ] },
      { worked: { title: 'Worked example: testing the margin model', setup: 'The AR(1) model of Larkfield’s margin used 64 observations. The first four residual autocorrelations are in the table below. The 5% two-tailed critical value is about 2.00.',
        steps: [
          'Standard error of each autocorrelation: `1 ÷ √(64) = 0.1250`',
          'Lag 1: `0.0410 ÷ 0.1250 = 0.33`',
          'Lag 2: `−0.0720 ÷ 0.1250 = −0.58`',
          'Lag 3: `0.0950 ÷ 0.1250 = 0.76`',
          'Lag 4: `0.1130 ÷ 0.1250 = 0.90`'
        ],
        answer: 'No t-statistic is beyond 2.00 in size, so we cannot reject the null that the residuals are free of autocorrelation. One lag is enough: the AR(1) fits.' } },
      { table: { caption: 'Residual autocorrelations of the margin AR(1), standard error 0.1250', head: ['Lag', 'Autocorrelation', 't-statistic', 'Significant?'], rows: [
        ['1', '0.0410', '0.33', 'No'],
        ['2', '−0.0720', '−0.58', 'No'],
        ['3', '0.0950', '0.76', 'No'],
        ['4', '0.1130', '0.90', 'No']
      ] } },
      { worked: { title: 'Worked example: a model that needs a second lag', setup: 'Return to the shipping line’s monthly volume growth, with 100 observations. An AR(1) leaves residual autocorrelations of −0.27 at lag 1 and 0.22 at lag 2. An AR(2) leaves −0.03, 0.05, 0.04 and −0.06 at the first four lags. Use a critical value of 1.98.',
        steps: [
          'Standard error: `1 ÷ √(100) = 0.10`',
          'AR(1), lag 1: `−0.27 ÷ 0.10 = −2.70`, larger than 1.98 in size, so significant',
          'AR(1), lag 2: `0.22 ÷ 0.10 = 2.20`, also significant, so the AR(1) is misspecified',
          'AR(2): the largest of the four in size is −0.06, giving `−0.06 ÷ 0.10 = −0.60`, not significant'
        ],
        answer: 'The AR(1) fails and the AR(2) passes, which is why the previous section forecast this series with two lags.' } },
      { trap: 'The test looks at the autocorrelations of the **residuals**, not of the series. A series that follows an AR(1) is itself autocorrelated, and that is fine, because it is what the model is built to capture.' },
      { tip: 'Shortcut: multiply the critical value by the standard error once, then scan the list. With 64 observations, `2.00 × 0.1250 = 0.25`, so any residual autocorrelation beyond 0.25 in size is significant.' },
      { key: 'Test each residual autocorrelation with `t = r_k √(T)`; if any is significant the AR model is misspecified, so add a lag and test again.' }
    ] },

    { id: 'mean-reversion', h: 'Mean reversion and the mean-reverting level', los: [5], blocks: [
      { p: 'Larkfield’s margin of 10.0% was forecast to fall to 9.40% and then 8.98%. Start instead from a poor margin of 6.0% and the same model forecasts a rise. A series that tends to fall when it is above some level and rise when it is below it is **mean reverting**, and that level is its **mean-reverting level**.' },
      { eg: 'Pull a swing to one side and let go. Wherever you release it, it heads back towards the bottom. The bottom is the mean-reverting level, and the further you pull it, the harder it heads back.' },
      { h3: 'Finding the level' },
      { p: 'At the mean-reverting level the model forecasts no change: next period’s expected value equals this period’s. So set both equal to the same number and solve. Start from `x = b₀ + b₁ x`. Take `b₁ x` to the left: `x (1 − b₁) = b₀`. Divide.' },
      { formula: 'Mean-reverting level = b₀ ÷ (1 − b₁)', name: 'Mean-reverting level of an AR(1)', vars: [['b₀', 'intercept of the AR(1)'], ['b₁', 'coefficient on the first lag']], where: 'For an AR(p), replace `b₁` in the denominator with the sum of all the lag coefficients.' },
      { list: [
        '**Above the level**, the model predicts the series will fall.',
        '**Below the level**, it predicts the series will rise.',
        '**At the level**, it predicts no change.'
      ] },
      { worked: { title: 'Worked example: where does Larkfield’s margin settle?', setup: 'Use the AR(1) with intercept 2.40 and slope 0.70. Then check a start from 6.0%.',
        steps: [
          'Mean-reverting level: `2.40 ÷ (1 − 0.70) = 2.40 ÷ 0.30 = **8.00**`',
          'From 6.0%, below the level: one quarter ahead `2.40 + 0.70 × 6.0 = 6.60`',
          'Two quarters ahead: `2.40 + 0.70 × 6.60 = 7.02`'
        ],
        answer: 'The margin reverts to 8.00%. From below, the forecasts climb towards it, just as from 10.0% they fall towards it.' } },
      { fig: { type: 'line', title: 'Forecasts from 10% and from 6% both head for 8%', x: 'Quarters ahead', y: 'Forecast margin (%)', series: [
        { name: 'Start at 10%', pts: [[0, 10], [1, 9.4], [2, 8.98], [3, 8.686], [4, 8.4802], [5, 8.3361], [6, 8.2353]] },
        { name: 'Level 8%', pts: [[0, 8], [6, 8]], dash: true },
        { name: 'Start at 6%', pts: [[0, 6], [1, 6.6], [2, 7.02], [3, 7.314], [4, 7.5198], [5, 7.6639], [6, 7.7647]] }
      ] } },
      { h3: 'How fast does it come back?' },
      { p: 'Each quarter the expected gap from 8.00% shrinks to 70% of what it was. From 10.0% the gap goes 2.00, then 1.40, then 0.98. So `b₁` sets the speed: a coefficient of 0.95 comes home slowly, and a coefficient of 0.10 is back almost at once.' },
      { worked: { title: 'Worked example: the level of an AR(2)', setup: 'The shipping line’s model is `x_t = 0.30 + 0.50 x_(t−1) + 0.35 x_(t−2)`.',
        steps: [
          'Add up the lag coefficients: `0.50 + 0.35 = 0.85`',
          'Mean-reverting level: `0.30 ÷ (1 − 0.85) = 0.30 ÷ 0.15 = **2.00**`'
        ],
        answer: 'Volume growth tends back to 2.00% a month.' } },
      { h3: 'When is there a level at all?' },
      { p: 'An AR(1) has a finite mean-reverting level when its slope is less than 1 in absolute value. Every covariance stationary AR series has one. If the slope is exactly 1, the denominator `1 − b₁` is zero and there is no level: the series has no home. That special case is so important that it gets two sections of its own, on random walks and on unit roots.' },
      { trap: 'Do not mistake `b₀` for the mean. The intercept here is 2.40, but the margin has never been near 2.40% on average. The average is 8.00%.' },
      { key: 'A stationary AR(1) is pulled towards `b₀ ÷ (1 − b₁)`: forecasts fall from above it and rise from below it, faster when `b₁` is small.' }
    ] },

    { id: 'comparing-forecasts', h: 'Comparing forecasts: RMSE, and why coefficients shift', los: [6, 7], blocks: [
      { p: 'Suppose two models both pass the residual test. Which should you use to forecast? The one that forecasts better. That sounds obvious, but there are two very different ways to measure it.' },
      { list: [
        '**In-sample forecasts** are predictions for periods that were used to estimate the model. Their errors are just the regression residuals.',
        '**Out-of-sample forecasts** are predictions for periods the model never saw. You estimate on the early data, then test on later data that was kept back.'
      ] },
      { eg: 'In-sample accuracy is like scoring well on the very questions you revised from. Out-of-sample accuracy is the real exam.' },
      { p: 'An extra lag can only improve the fit inside the sample, even when it is fitting noise. That is why the out-of-sample test counts for more. It is closer to the job the model will actually be asked to do.' },
      { h3: 'Root mean squared error' },
      { p: 'The usual yardstick is the **root mean squared error (RMSE)**. Take the forecast errors, square them so that misses in either direction count, average the squares, and take the square root to get back to the original units. Smaller is better.' },
      { formula: 'RMSE = √((Σ_(t=1)^n (x_t − F_t)^2) ÷ n)', name: 'Root mean squared error', vars: [['x_t', 'actual value'], ['F_t', 'forecast of that value'], ['n', 'number of forecasts compared']] },
      { p: 'An analyst wonders whether an AR(2) would forecast Larkfield’s margin better than the AR(1). Both models are estimated on the same data, and then four later quarters are used as a test. The AR(1) is `2.40 + 0.70 x_(t−1)`. The AR(2) is `2.56 + 0.88 x_(t−1) − 0.20 x_(t−2)`. The last two margins before the test were 7.8% and then 8.6%.' },
      { table: { caption: 'Four out-of-sample one-step forecasts of the margin (%)', head: ['Test quarter', 'Actual', 'AR(1) forecast', 'AR(1) error', 'AR(2) forecast', 'AR(2) error'], rows: [
        ['1', '9.0', '8.420', '0.580', '8.568', '0.432'],
        ['2', '7.9', '8.700', '−0.800', '8.760', '−0.860'],
        ['3', '8.8', '7.930', '0.870', '7.712', '1.088'],
        ['4', '8.2', '8.560', '−0.360', '8.724', '−0.524']
      ] } },
      { p: 'Each forecast uses the actual values known at that time. For test quarter 1, the AR(1) gives `2.40 + 0.70 × 8.6 = 8.420` and the AR(2) gives `2.56 + 0.88 × 8.6 − 0.20 × 7.8 = 8.568`. For test quarter 2, the 9.0 that had just happened becomes the first lag.' },
      { worked: { title: 'Worked example: out-of-sample RMSE of the two models', setup: 'In-sample, the AR(1) has an RMSE of 0.66 and the AR(2) an RMSE of 0.64. Work out the out-of-sample figures from the table.',
        steps: [
          'AR(1) squared errors: `0.580^2 + 0.800^2 + 0.870^2 + 0.360^2 = 0.3364 + 0.6400 + 0.7569 + 0.1296 = 1.8629`',
          'AR(1) mean and root: `√(1.8629 ÷ 4) = √(0.4657) = **0.682**`',
          'AR(2) squared errors: `0.432^2 + 0.860^2 + 1.088^2 + 0.524^2 = 0.1866 + 0.7396 + 1.1837 + 0.2746 = 2.3845`',
          'AR(2) mean and root: `√(2.3845 ÷ 4) = √(0.5961) = **0.772**`'
        ],
        answer: 'The AR(2) wins in-sample (0.64 against 0.66) but loses out-of-sample (0.772 against 0.682). Prefer the AR(1): it has the smaller out-of-sample RMSE. The second lag was fitting noise. A real test would use more than four quarters.' } },
      { trap: 'If a question gives both in-sample and out-of-sample RMSE and they disagree, choose by the out-of-sample figure. Compare RMSE only between models of the same variable over the same test periods.' },
      { h3: 'Why coefficients are unstable' },
      { p: 'A good out-of-sample score today is no promise for ever. Estimates from one sample period are often quite different from estimates from another. The world changes: central banks change policy, firms change strategy, rules change. The coefficients also depend on the model chosen and on the frequency of the data.' },
      { p: 'This leaves an awkward choice. A **longer** sample gives more observations and smaller standard errors, but it may mix two different worlds. A **shorter**, more recent sample is more relevant but noisier. Statistics alone cannot settle it. You need to know the history: was there a change in regulation, in policy or in the business that makes the older data a poor guide?' },
      { worked: { title: 'Worked example: one policy rate, two regimes', setup: 'A central bank adopted a strict inflation target halfway through a 30-year sample. An AR(1) of its policy rate (%) gives an intercept of 2.40 and a slope of 0.70 before the change, 0.90 and 0.70 after it, and 0.15 and 0.97 over the whole sample. The rate is now 4.5%. Compare the forecasts.',
        steps: [
          'Mean level before the change: `2.40 ÷ (1 − 0.70) = 8.00`',
          'Mean level after the change: `0.90 ÷ (1 − 0.70) = 3.00`',
          'Whole sample: `0.15 ÷ (1 − 0.97) = 5.00`, a level that belongs to neither period',
          'One-step forecast with the whole-sample model: `0.15 + 0.97 × 4.5 = 4.515`',
          'One-step forecast with the recent model: `0.90 + 0.70 × 4.5 = 4.050`'
        ],
        answer: 'The recent model expects a clear fall towards 3%, while the whole-sample model expects almost no change. If the policy change is real, the recent model is the better guide even though it rests on half the data.' } },
      { p: 'Look at the whole-sample slope: 0.97, although it was 0.70 in both halves. Joining two periods with different means makes a series look far more persistent than it is. A shift in regime can even make a perfectly stationary process look as if it never reverts at all.' },
      { tip: 'Plot the series before choosing the sample. A sudden change of level or of swing size is a sign that the sample should be split.' },
      { key: 'Pick the model with the smallest out-of-sample RMSE, and estimate it on a period in which the process was stable, because coefficients change when the world does.' }
    ] },

    { id: 'random-walks', h: 'Random walks, with and without drift', los: [8], blocks: [
      { p: 'Set the slope of an AR(1) to exactly 1 and the intercept to 0. Then today’s value is yesterday’s value plus a surprise. That is a **random walk**.' },
      { formula: 'x_t = x_(t−1) + ε_t', name: 'Random walk without drift', vars: [['x_t', 'value this period'], ['x_(t−1)', 'value last period'], ['ε_t', 'unpredictable shock with mean zero, constant variance and no serial correlation']], where: 'It is an AR(1) with `b₀ = 0` and `b₁ = 1`.' },
      { eg: 'Someone leaves a doorway and tosses a coin before every step: heads, a step left; tails, a step right. After 50 steps, your best guess for step 51 is simply where they are now. Nothing pulls them back to the door.' },
      { p: 'Because the next shock is unpredictable, the best forecast of the next value is the current value, and the best forecast for any later date is also the current value. A **random walk with drift** adds a constant step each period, so the series tends to move in one direction while still wandering around that path.' },
      { formula: 'x_t = b₀ + x_(t−1) + ε_t', name: 'Random walk with drift', vars: [['b₀', 'drift: the expected change each period, not zero'], ['x_(t−1)', 'value last period'], ['ε_t', 'unpredictable shock']], where: 'It is an AR(1) with `b₁ = 1` and `b₀` not equal to 0. The forecast for h periods ahead is `x_t + h × b₀`.' },
      { worked: { title: 'Worked example: building a random walk by hand', setup: 'A series starts at 100. The next five shocks are +2, −1, +3, −2 and +1. Build the random walk without drift and with a drift of 0.5, then forecast two periods ahead.',
        steps: [
          'Without drift, add each shock to the last value: `100 + 2 = 102`, then 101, 104, 102 and 103',
          'With drift, add 0.5 as well each time: `100 + 0.5 + 2 = 102.5`, then 102.0, 105.5, 104.0 and 105.5',
          'Forecast without drift, two periods ahead: `**103.0**`, the latest value',
          'Forecast with drift, two periods ahead: `105.5 + 2 × 0.5 = **106.5**`'
        ],
        answer: 'The two series share the same shocks. After five periods they differ by `5 × 0.5 = 2.5`, the accumulated drift.' } },
      { h3: 'Shocks never fade' },
      { p: 'The heart of the difference between a random walk and a mean-reverting series is what happens to a shock. In the AR(1) with slope 0.70, a shock of 4 today leaves `0.70 × 4 = 2.80` next period, then 1.96, then 1.37, and soon nothing. In a random walk all 4 is still there next period, and for ever.' },
      { fig: { type: 'line', title: 'One shock of 4: it fades in the AR(1) and stays for good in the random walk', x: 'Periods after the shock', y: 'Effect still present', yMin: 0, series: [
        { name: 'Random walk', pts: [[0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [5, 4], [6, 4]] },
        { name: 'AR(1), slope 0.70', pts: [[0, 4], [1, 2.8], [2, 1.96], [3, 1.372], [4, 0.9604], [5, 0.6723], [6, 0.4706]] }
      ] } },
      { h3: 'Why a random walk is not covariance stationary' },
      { p: 'There are two failures. First, there is **no mean-reverting level**. The formula gives `b₀ ÷ (1 − 1)`, which divides by zero, so it has no answer. Second, the **variance grows without limit**. After t periods the value is the start plus t independent shocks, so the variance of its value, seen from the start, is t times the variance of one shock.' },
      { formula: 'Var(x_t) = t × σ^2', name: 'Variance of a random walk after t periods', vars: [['t', 'number of periods since the known starting value'], ['σ^2', 'variance of one shock']], where: 'As t grows, this grows without an upper bound, so the variance is neither constant nor finite.' },
      { worked: { title: 'Worked example: how the spread grows', setup: 'Each shock has a standard deviation of 2. Find the standard deviation of a random walk after 4 and after 25 periods, and compare an AR(1) with slope 0.70 and the same shocks.',
        steps: [
          'Variance of one shock: `2^2 = 4`',
          'After 4 periods: `√(4 × 4) = 4.00`',
          'After 25 periods: `√(25 × 4) = 10.00`',
          'The AR(1) has a ceiling instead: its long-run standard deviation is `√(4 ÷ (1 − 0.70^2)) = √(4 ÷ 0.51) = 2.80`'
        ],
        answer: 'The random walk’s range keeps widening, while the stationary series never spreads beyond a standard deviation of 2.80 however long you wait.' } },
      { trap: 'Adding drift does not repair a random walk. With drift the mean changes every period as well as the variance, so it fails stationarity twice over.' },
      { p: 'Exchange rates and share prices are the usual suspects. If markets already reflect what is known, then only news moves the price, and news is by nature unpredictable. That gives something close to a random walk. It also means you cannot run the usual AR regression on such a series and trust the t-statistics.' },
      { key: 'A random walk is an AR(1) with a slope of exactly 1: the best forecast is the latest value (plus any drift), shocks are permanent, and with no mean level and an ever-growing variance it is not covariance stationary.' }
    ] },

    { id: 'unit-root-test', h: 'Unit roots and the Dickey-Fuller test', los: [9, 10], blocks: [
      { p: 'When the lag coefficient of an AR(1) equals 1, the series is said to have a **unit root**. "Unit" just means one. Every random walk has a unit root, with or without drift, and a series with a unit root is not covariance stationary.' },
      { table: { caption: 'What the slope of an AR(1) tells you', head: ['Slope', 'Behaviour', 'Covariance stationary?'], rows: [
        ['Between −1 and 1', 'Mean reverting; shocks fade', 'Yes'],
        ['Exactly 1', 'Unit root; shocks are permanent', 'No'],
        ['Above 1', 'Explosive; the series runs away', 'No']
      ] } },
      { h3: 'When to expect a unit root' },
      { list: [
        '**The series is a level that wanders or trends:** share prices, exchange rates, sales, output, price indices.',
        '**The estimated lag coefficient is close to 1,** say 0.97 or 0.99.',
        '**The autocorrelations of the series start near 1 and die away very slowly.** For a stationary series they are either near zero at all lags or drop towards zero fairly quickly.'
      ] },
      { h3: 'Why not just test whether the slope is 1?' },
      { p: 'It is tempting to estimate the AR(1) and run an ordinary t-test of `b₁ = 1`. That does not work. If there really is a unit root, the estimate of `b₁` is biased downwards and its t-statistic does not follow a t distribution. The ordinary table would tell you far too often that the series is stationary.' },
      { h3: 'The Dickey-Fuller test' },
      { p: 'David Dickey and Wayne Fuller found a way round. Start with the AR(1) and subtract `x_(t−1)` from both sides. The left-hand side becomes the change in the series, and the coefficient on the lag becomes `b₁ − 1`.' },
      { formula: 'x_t − x_(t−1) = b₀ + (b₁ − 1) x_(t−1) + ε_t', name: 'Step 1: subtract the first lag from both sides', vars: [['x_t − x_(t−1)', 'change in the series'], ['b₁ − 1', 'the coefficient we care about: zero if there is a unit root']] },
      { formula: 'x_t − x_(t−1) = b₀ + g₁ x_(t−1) + ε_t', name: 'Step 2: the Dickey-Fuller regression', vars: [['g₁', 'short for `b₁ − 1`'], ['b₀', 'intercept']], where: 'If `b₁ = 1` then `g₁ = 0`, and the current level says nothing about the next change.' },
      { list: [
        '**Step 1.** Regress the change in the series on its first lag.',
        '**Step 2.** State the hypotheses. The null is `g₁ = 0`: there is a unit root, and the series is **not** stationary. The alternative is `g₁ < 0`: no unit root, and the series is stationary.',
        '**Step 3.** Compute the t-statistic of `g₁` in the usual way: coefficient divided by standard error.',
        '**Step 4.** Compare it with the special **Dickey-Fuller critical values**, which are larger in size than the ordinary ones. At 5% with an intercept they are about −2.9, not −1.65.',
        '**Step 5.** If the t-statistic is **more negative** than the critical value, reject the unit root. Otherwise you cannot reject it, so treat the series as having one.'
      ] },
      { eg: 'Think of a rubber band tied to a post. If a band exists, then when the series is far above its level the next change tends to be down: `g₁` is negative. If there is no band, being high says nothing about the next move: `g₁` is zero. The test asks whether there is a rubber band.' },
      { worked: { title: 'Worked example: Larkfield’s margin', setup: 'Regressing the change in the margin on its first lag (64 observations) gives an intercept of 2.40 and a `g₁` of −0.30 with a standard error of 0.0893. The 5% Dickey-Fuller critical value is −2.91.',
        steps: [
          'Link to the AR(1): `g₁ = b₁ − 1 = 0.70 − 1 = −0.30`, as expected',
          'Test statistic: `−0.30 ÷ 0.0893 = −3.36`',
          'Compare: −3.36 is more negative than −2.91, so reject the null'
        ],
        answer: 'The margin has no unit root. It is covariance stationary, so the AR(1) we fitted to it is legitimate.' } },
      { worked: { title: 'Worked example: an exchange rate that would fool the ordinary table', setup: 'A Dickey-Fuller regression on 240 months of an exchange rate gives `g₁ = −0.0330` with a standard error of 0.0150. The 5% Dickey-Fuller critical value is −2.87. The ordinary one-tailed 5% t value is −1.65.',
        steps: [
          'Test statistic: `−0.0330 ÷ 0.0150 = −2.20`',
          'With the ordinary table you would reject, since −2.20 is beyond −1.65, and call the series stationary',
          'With the correct table, −2.20 is not beyond −2.87, so you cannot reject the unit root'
        ],
        answer: 'Treat the exchange rate as having a unit root. Using the ordinary table would have led to exactly the wrong conclusion.' } },
      { p: 'The same test applied to the logarithm of Larkfield’s sales gives `g₁ = −0.0134` with a standard error of 0.0095. The t-statistic is `−0.0134 ÷ 0.0095 = −1.41`, nowhere near −2.91. The logarithm of sales has a unit root, which explains why sales could sit far below trend for so long.' },
      { trap: 'The null hypothesis is the bad news. Rejecting it means the series is stationary. Many candidates read "significant" as "there is a unit root", which is backwards.' },
      { h3: 'Two practical notes' },
      { p: 'If the errors in the Dickey-Fuller regression are serially correlated, lagged changes in the series are added to the right-hand side to soak that up. This is the augmented version of the test, and the logic and the decision rule are the same. Also, failing to reject is not proof of a unit root: a series that reverts very slowly looks almost identical to one that never reverts, especially in a short sample.' },
      { key: 'Regress the change on the first lag: the null `g₁ = 0` means a unit root, and only a t-statistic more negative than the Dickey-Fuller critical value lets you call the series stationary.' }
    ] },

    { id: 'first-differencing', h: 'First differencing: turning a unit root into something usable', los: [9], blocks: [
      { p: 'If a series has a unit root, you cannot model its level with an autoregression. You can usually model its **changes**. Subtracting each value from the one after it is called **first differencing**.' },
      { formula: 'y_t = x_t − x_(t−1)', name: 'First difference', vars: [['y_t', 'change in the series this period'], ['x_t', 'level this period'], ['x_(t−1)', 'level last period']] },
      { h3: 'Why it works' },
      { p: 'Take the random walk `x_t = x_(t−1) + ε_t` and move the lag to the left. The change is just the shock: `y_t = ε_t`. The shock has a constant mean of zero, a constant variance and no correlation with its past, so the differenced series is covariance stationary. With drift, the change is `y_t = b₀ + ε_t`, which has a constant mean of `b₀` and is stationary too.' },
      { p: 'Write the change of a pure random walk as an AR(1), `y_t = b₀ + b₁ y_(t−1) + ε_t`, and both coefficients should be zero. Its mean-reverting level is then `0 ÷ (1 − 0) = 0`: the best forecast of the change is no change at all.' },
      { eg: 'You cannot say what the "average mileage" of a car is, because the odometer only climbs. But the distance driven per week does have a stable average. Differencing turns the odometer into weekly distance.' },
      { worked: { title: 'Worked example: differencing the exchange rate', setup: 'The exchange rate of the last section had a unit root. An AR(1) of its monthly changes has an intercept of 0.0004 (standard error 0.0011) and a slope of 0.0512 (standard error 0.0645). The rate now stands at 1.3150. Interpret the model and forecast next month’s rate.',
        steps: [
          'Intercept: `0.0004 ÷ 0.0011 = 0.36`, not significant',
          'Slope: `0.0512 ÷ 0.0645 = 0.79`, not significant',
          'Neither coefficient differs from zero, so the changes look like pure noise',
          'Expected change is zero, so the forecast for next month is `1.3150 + 0 = **1.3150**`'
        ],
        answer: 'The exchange rate behaves like a random walk without drift. The model fits the changes properly, and what it properly tells you is that they cannot be predicted from their own past.' } },
      { p: 'That can feel like a disappointment, but it is useful knowledge. A model with an R-squared near zero that passes its tests is worth more than one with an R-squared of 0.99 on the levels, which mostly says that this month’s rate is close to last month’s.' },
      { h3: 'Differencing the logarithm: growth rates' },
      { p: 'For a series that grows by a percentage, take the logarithm first and then the difference. The change in the logarithm is the continuously compounded growth rate. This one step deals with the exponential growth and the unit root together.' },
      { formula: 'y_t = ln(S_t) − ln(S_(t−1)) = ln(S_t ÷ S_(t−1))', name: 'Growth rate as a difference of logarithms', vars: [['S_t', 'sales in quarter t'], ['S_(t−1)', 'sales in the quarter before'], ['y_t', 'continuously compounded growth rate']] },
      { worked: { title: 'Worked example: Larkfield’s latest growth rate', setup: 'Sales were $250.7 million in quarter 64 and $248.2 million in quarter 65.',
        steps: [
          'Ratio of the two: `248.2 ÷ 250.7 = 0.990028`',
          'Take the logarithm: `ln(0.990028) = **−0.0100**`'
        ],
        answer: 'Sales fell by about 1.0% in the quarter. From unrounded sales the figure is −0.0101, which is what we use from here on.' } },
      { p: 'We now have 64 quarterly growth rates in place of 65 sales figures. Growth moves around a steady level with no trend, so an autoregression is allowed. We build that model in the section on seasonality.' },
      { list: [
        '**You lose one observation** each time you difference.',
        '**The forecast is a change,** so add it back to the latest level (or multiply, for a growth rate) to get a forecast of the level.',
        '**Check again after differencing.** Run the unit root test on the differenced series. If a unit root remains, difference once more.'
      ] },
      { trap: 'Do not difference a series that is already stationary. It adds unnecessary noise and throws away the information in the level. Test first, difference only if the unit root cannot be rejected.' },
      { key: 'If you cannot reject a unit root, model the first differences (or the differences of logarithms for growing series), then add the forecast change back to the last level.' }
    ] },

    { id: 'moving-averages', h: 'Smoothing, moving-average models and ARMA models', los: [4, 14], blocks: [
      { p: 'The words "moving average" are used for two different things in time-series work. One is a way of **smoothing** a chart. The other is a **forecasting model** built from past errors. They share a name and little else, so take them one at a time.' },
      { h3: 'Smoothing with an n-period moving average' },
      { p: 'Raw data is jumpy. To see the underlying direction, replace each value with the average of itself and the values just before it. Every period the window moves on by one: the newest value comes in and the oldest drops out.' },
      { formula: 'MA_t = (x_t + x_(t−1) + ... + x_(t−n+1)) ÷ n', name: 'Simple n-period moving average', vars: [['MA_t', 'smoothed value at time t'], ['n', 'number of periods in the window'], ['x_(t−n+1)', 'oldest value still inside the window']] },
      { worked: { title: 'Worked example: a four-quarter moving average of sales', setup: 'Larkfield’s last five quarters of sales were 250.5, 239.9, 250.7, 250.7 and 248.2 ($ million). Find the four-quarter moving average for quarters 64 and 65.',
        steps: [
          'Quarter 64: `(250.5 + 239.9 + 250.7 + 250.7) ÷ 4 = 991.8 ÷ 4 = 247.950`',
          'Quarter 65: drop 250.5 and bring in 248.2: `(239.9 + 250.7 + 250.7 + 248.2) ÷ 4 = 989.5 ÷ 4 = 247.375`'
        ],
        answer: 'The average barely moves (247.950 to 247.375), although individual quarters ranged from 239.9 to 250.7. With quarterly data a four-quarter window always holds one of each season, so it smooths out the seasonal pattern as well.' } },
      { p: 'The price of smoothness is **lag**. A simple moving average gives the same weight to old values as to new ones, so it turns late. For a series that climbs steadily by 3 a quarter, a four-quarter average always sits `3 × 1.5 = 4.5` below the current value. It is a good tool for seeing the past and a poor one for predicting the future.' },
      { eg: 'A moving average is like the rear window of a car. It gives a steady view of the road you have driven, but by the time a bend shows up in it you are already through the bend.' },
      { h3: 'Moving-average time-series models' },
      { p: 'A **moving-average model** of order 1, written MA(1), says that this period’s value is a constant, plus this period’s shock, plus a fraction of **last** period’s shock. Each shock is felt twice and then forgotten.' },
      { formula: 'x_t = μ + ε_t + θ ε_(t−1)', name: 'First-order moving-average model, MA(1)', vars: [['μ', 'mean of the series'], ['ε_t', 'shock this period'], ['ε_(t−1)', 'shock last period'], ['θ', 'weight on last period’s shock']], where: 'An MA(q) model carries on back to the shock of q periods ago, each with its own weight.' },
      { p: 'Compare the memories. In an AR(1) a shock fades little by little and never quite disappears. In an MA(1) it is completely gone after one period beyond its own. This gives a simple way of telling the two apart: look at the autocorrelations of the **series**.' },
      { table: { caption: 'Telling AR from MA by the autocorrelations of the series', head: ['Pattern of autocorrelations', 'Likely model'], rows: [
        ['Large at first, then decline gradually', 'Autoregressive, AR(p)'],
        ['Clearly nonzero for the first q lags, then suddenly near zero', 'Moving average, MA(q)'],
        ['Near zero at every lag', 'No memory: just a mean plus noise'],
        ['Near 1 and barely declining', 'Unit root: difference first']
      ] } },
      { worked: { title: 'Worked example: spotting and using an MA(1)', setup: 'Over 100 months a property fund’s returns have autocorrelations of 0.38, 0.04, −0.06 and 0.02 at lags 1 to 4. The fitted MA(1) has a mean of 0.60%, `θ = 0.50`, and a latest residual of 0.80%. Identify the model and forecast the next two months.',
        steps: [
          'Standard error of each autocorrelation: `1 ÷ √(100) = 0.10`',
          'Lag 1: `0.38 ÷ 0.10 = 3.80`, significant',
          'Lags 2 to 4: the largest in size is −0.06, giving `−0.06 ÷ 0.10 = −0.60`, not significant',
          'One spike and then nothing points to MA(1)',
          'Next month: the coming shock is expected to be zero, so `0.60 + 0.50 × 0.80 = **1.00**`',
          'The month after: both shocks in the equation are in the future, so the forecast is the mean, `**0.60**`'
        ],
        answer: 'The model forecasts 1.00% and then 0.60%. An MA(1) can only see one period ahead: beyond that, its forecast is always the mean. A property fund valued by appraisal often behaves like this, because part of each month’s news reaches the valuation a month late.' } },
      { h3: 'ARMA models' },
      { p: 'If some series are best described by their past values and others by their past shocks, why not use both? An **autoregressive moving-average model**, ARMA(p, q), has p lags of the series and q lags of the error.' },
      { formula: 'x_t = b₀ + b₁ x_(t−1) + ... + b_p x_(t−p) + ε_t + θ₁ ε_(t−1) + ... + θ_q ε_(t−q)', name: 'ARMA(p, q) model', vars: [['p', 'number of lags of the series'], ['q', 'number of lags of the error'], ['θ_q', 'weight on the shock of q periods ago']] },
      { p: 'An ARMA model can sometimes fit with fewer coefficients than a long AR model. In use, though, it has serious limits:' },
      { list: [
        '**Unstable coefficients.** Small changes in the sample or in the choice of p and q can change the estimates a great deal.',
        '**No clear rule for p and q.** Choosing them is closer to judgement than to a mechanical test, and different analysts may settle on different models.',
        '**A large appetite for data.** Many observations (a common guide is at least 80) are needed before the estimates mean much.',
        '**No guarantee of better forecasts.** Even when it fits well inside the sample, an ARMA model may forecast no better than a simple AR model.'
      ] },
      { trap: 'Keep the two meanings apart. Smoothing averages past **values** of the series. An MA(q) model weights past **shocks**. A question about a "four-quarter moving average of sales" is not a question about an MA(4) model.' },
      { key: 'A moving average smooths but lags; an MA(q) model has a memory of exactly q periods, shown by autocorrelations that cut off after lag q; ARMA combines both ideas but is fragile and data hungry.' }
    ] },

    { id: 'seasonality', h: 'Seasonality: finding it, fixing it and forecasting with it', los: [11], blocks: [
      { p: 'Garden centres are busy in spring. Toy shops are busy in December. **Seasonality** is a pattern that repeats at the same point each year. If a model ignores it, the same quarter keeps being missed in the same direction every year, and that leaves a fingerprint in the residuals.' },
      { eg: 'If you forecast an ice-cream seller’s sales from last month alone, you will be too low every June and too high every October, year after year. Your errors have a 12-month rhythm even though the model looks sensible from one month to the next.' },
      { h3: 'Finding it' },
      { p: 'You already have the tool: the residual autocorrelation test. Seasonality shows up as a significant autocorrelation at the **seasonal lag**, which is lag 4 for quarterly data and lag 12 for monthly data. This quarter’s error lines up with the error in the same quarter a year ago.' },
      { p: 'Take Larkfield’s sales growth, the differenced logarithm of sales. We found that the level has a unit root and that growth can be modelled. Start as always with an AR(1). There are 64 growth rates, and one is lost to the lag, so 63 observations.' },
      { table: { caption: 'AR(1) of Larkfield’s quarterly sales growth, 63 observations', head: ['', 'Coefficient', 'Standard error', 't-statistic'], rows: [
        ['Intercept', '0.0279', '0.0058', '4.81'],
        ['First lag', '−0.1133', '0.1281', '−0.88'],
        ['R-squared', '0.013', '', ''],
        ['Standard error of estimate', '0.0376', '', '']
      ] } },
      { worked: { title: 'Worked example: testing the residuals for a season', setup: 'The residual autocorrelations of this AR(1) are −0.0134, −0.1212, −0.1255 and 0.4603 at lags 1 to 4. The 5% critical value is about 2.00.',
        steps: [
          'Standard error: `1 ÷ √(63) = 0.1260`',
          'Lag 1: `−0.0134 ÷ 0.1260 = −0.11`',
          'Lag 2: `−0.1212 ÷ 0.1260 = −0.96`',
          'Lag 3: `−0.1255 ÷ 0.1260 = −1.00`',
          'Lag 4: `0.4603 ÷ 0.1260 = **3.65**`, far beyond 2.00'
        ],
        answer: 'The first three lags are clean, but lag 4 is strongly significant. The data is quarterly, so this is seasonality, and the AR(1) is misspecified.' } },
      { h3: 'Fixing it' },
      { p: 'The cure is to add the missing information: the value from the same season one year ago. This extra term is called a **seasonal lag**.' },
      { formula: 'y_t = b₀ + b₁ y_(t−1) + b₂ y_(t−4) + ε_t', name: 'AR(1) with a seasonal lag, quarterly data', vars: [['y_t', 'sales growth this quarter'], ['y_(t−1)', 'growth last quarter'], ['y_(t−4)', 'growth in the same quarter last year']], where: 'For monthly data the seasonal lag is `y_(t−12)`.' },
      { table: { caption: 'AR(1) with a seasonal lag, Larkfield’s sales growth, 60 observations', head: ['', 'Coefficient', 'Standard error', 't-statistic'], rows: [
        ['Intercept', '0.0092', '0.0063', '1.46'],
        ['First lag', '0.0168', '0.1152', '0.15'],
        ['Seasonal lag (lag 4)', '0.5494', '0.1173', '4.68'],
        ['R-squared', '0.285', '', ''],
        ['Standard error of estimate', '0.0325', '', '']
      ] } },
      { worked: { title: 'Worked example: checking the repaired model', setup: 'The new residual autocorrelations are 0.1534, −0.0294, −0.1291 and 0.0155 at lags 1 to 4, from 60 observations (three more are lost to the longer lag).',
        steps: [
          'Standard error: `1 ÷ √(60) = 0.1291`',
          'Lag 1: `0.1534 ÷ 0.1291 = 1.19`',
          'Lag 2: `−0.0294 ÷ 0.1291 = −0.23`',
          'Lag 3: `−0.1291 ÷ 0.1291 = −1.00`',
          'Lag 4: `0.0155 ÷ 0.1291 = 0.12`'
        ],
        answer: 'Nothing is significant now, so the seasonal lag has repaired the model. R-squared rose from 0.013 to 0.285, and the standard error of estimate fell from 0.0376 to 0.0325.' } },
      { p: 'Read the coefficients. About 55% of the growth in the same quarter last year carries into this year’s growth. Last quarter’s growth adds almost nothing once the season is allowed for: its t-statistic is 0.15.' },
      { h3: 'Forecasting with a seasonal lag' },
      { p: 'Take care over which past quarter goes where. Larkfield’s last four growth rates are below. To forecast quarter 66, the first lag is quarter 65 and the seasonal lag is `66 − 4 = 62`.' },
      { table: { caption: 'Larkfield’s latest growth rates', head: ['Quarter', '62', '63', '64', '65'], rows: [
        ['Growth `y_t`', '−0.0434', '0.0443', '−0.0001', '−0.0101']
      ] } },
      { worked: { title: 'Worked example: forecasting Larkfield’s sales for two quarters', setup: 'Use the model with the seasonal lag. Sales in quarter 65 were $248.2 million.',
        steps: [
          'Quarter 66 growth: `0.0092 + 0.0168 × (−0.0101) + 0.5494 × (−0.0434)`',
          'Work it out: `0.0092 − 0.0002 − 0.0238 = **−0.0148**`',
          'Turn growth into sales: `248.2 × e^(−0.0148) = **244.55**`',
          'Quarter 67 growth: the first lag is now the forecast −0.0148 and the seasonal lag is quarter 63: `0.0092 + 0.0168 × (−0.0148) + 0.5494 × 0.0443`',
          'Work it out: `0.0092 − 0.0002 + 0.0243 = **0.0333**`',
          'Turn it into sales: `244.55 × e^(0.0333) = **252.83**`'
        ],
        answer: 'Sales are expected to dip to $244.6 million and then rebound to $252.8 million, just as the same two quarters did a year ago.' } },
      { fig: { type: 'bars', title: 'Three forecasts of Larkfield’s sales next quarter', unit: '$', dp: 1, items: [['Latest actual, quarter 65', 248.2], ['Linear trend', 248.2], ['Log-linear trend', 288.1], ['Seasonal AR on growth', 244.6]], note: 'In $ million. Only the last forecast knows both where sales are now and which season comes next.' } },
      { p: 'The contrast is the lesson of the chapter so far. The log-linear trend said 288.1 because it ignored the latest figure. The linear trend lands near today’s sales by luck. The seasonal model starts from today’s level and adjusts it for the time of year.' },
      { trap: 'To forecast `t = 66` with a lag of 4, use quarter 62, not quarter 61. Count back from the quarter you are **forecasting**, not from the last quarter you have.' },
      { tip: 'The model with lags 1 and 4 has only two slope coefficients. Its largest lag is 4, so it can be seen as an AR(4) in which the coefficients on lags 2 and 3 are set to zero.' },
      { key: 'A significant residual autocorrelation at lag 4 (quarterly) or lag 12 (monthly) means seasonality; add that lag to the model, check the residuals again, and forecast with the value from the same season last year.' }
    ] },

    { id: 'arch', h: 'ARCH: when the variance itself has a memory', los: [12], blocks: [
      { p: 'So far we have asked whether the **level** of today’s error can be predicted. Now ask whether its **size** can be. Financial returns are the classic case: big moves, up or down, tend to be followed by more big moves, and quiet days by quiet days. The direction is unpredictable, but the turbulence is not.' },
      { eg: 'Aftershocks follow an earthquake. You cannot say which way the ground will shake next, but in the hours after a big quake you know the shaking is likely to be stronger than on an ordinary day.' },
      { p: 'Regression assumes that the error variance is constant (homoskedastic). When the variance in one period depends on the size of the error in the period before, the series has **autoregressive conditional heteroskedasticity**, or **ARCH**. Take the name apart: heteroskedasticity is variance that changes, conditional means it depends on what has just happened, and autoregressive means it depends on its own past.' },
      { formula: 'σ_t^2 = a₀ + a₁ ε_(t−1)^2', name: 'ARCH(1): variance depends on the last squared error', vars: [['σ_t^2', 'variance of the error in period t, given what happened before'], ['ε_(t−1)^2', 'squared error of the period before'], ['a₀', 'base level of variance'], ['a₁', 'how strongly the last surprise feeds into this period’s variance']], where: 'If `a₁ = 0` the variance is simply the constant `a₀`, and there is no ARCH.' },
      { h3: 'Testing for ARCH(1)' },
      { p: 'We do not see the true errors, but we have the residuals of our model. Square them, and run a regression of each squared residual on the one before it.' },
      { formula: 'e_t^2 = a₀ + a₁ e_(t−1)^2 + u_t', name: 'The ARCH(1) test regression', vars: [['e_t^2', 'squared residual in period t'], ['e_(t−1)^2', 'squared residual one period earlier'], ['u_t', 'error of this second regression']] },
      { list: [
        '**Step 1.** Estimate the time-series model (an AR model, say) and save its residuals.',
        '**Step 2.** Square the residuals and regress them on their own first lag.',
        '**Step 3.** Test `a₁` with an ordinary t-test. The null is `a₁ = 0`: no ARCH.',
        '**Step 4.** If `a₁` is significantly different from zero, the series has ARCH(1) errors.'
      ] },
      { worked: { title: 'Worked example: testing a fund’s returns', setup: 'An analyst models 120 monthly returns (%) of a small-company fund with an AR(1), then regresses the squared residuals on their first lag. The result is `a₀ = 1.80` and `a₁ = 0.40`, with a standard error of 0.10 on `a₁`. The 5% critical value is 1.98.',
        steps: [
          'Test statistic: `0.40 ÷ 0.10 = 4.00`',
          'Compare: 4.00 is larger than 1.98, so reject the null of no ARCH'
        ],
        answer: 'The fund’s errors show ARCH(1). The size of last month’s surprise helps to predict how volatile this month will be.' } },
      { h3: 'Predicting the variance' },
      { p: 'ARCH is a problem for the original regression but a gift for anyone who needs a volatility forecast: option traders, risk managers, portfolio managers with a risk limit. Put the latest squared residual into the equation.' },
      { formula: 'Predicted variance for t+1 = a₀ + a₁ e_t^2', name: 'One-period-ahead variance forecast', tex: '\\hat{\\sigma}_{t+1}^{2} = a_0 + a_1 e_t^{2}', vars: [['e_t', 'the latest residual, in the units of the series'], ['a₀', 'estimated base variance'], ['a₁', 'estimated ARCH coefficient']] },
      { worked: { title: 'Worked example: forecasting next month’s volatility', setup: 'The fund’s residual this month was −3.0%, a bad surprise. Predict the variance and standard deviation of next month’s error, and compare a month after a small surprise of 0.5%.',
        steps: [
          'Square the residual, so the sign disappears: `(−3.0)^2 = 9.00`',
          'Predicted variance: `1.80 + 0.40 × 9.00 = 1.80 + 3.60 = **5.40**`',
          'Predicted standard deviation: `√(5.40) = **2.32**`',
          'After a small surprise: `1.80 + 0.40 × 0.5^2 = 1.80 + 0.10 = 1.90`, a standard deviation of `√(1.90) = 1.38`',
          'Average level over the long run, found as for a mean-reverting level: `1.80 ÷ (1 − 0.40) = 3.00`, a standard deviation of `√(3.00) = 1.73`'
        ],
        answer: 'After the bad month the model expects volatility of 2.32%, well above the long-run 1.73%. After a quiet month it expects only 1.38%.' } },
      { fig: { type: 'line', title: 'Next month’s predicted variance rises with the size of this month’s surprise', x: 'This month’s residual (%)', y: 'Predicted variance', yMin: 0, xTicks: [-4, -3, -2, -1, 0, 1, 2, 3, 4], series: [
        { name: 'ARCH(1) forecast', pts: [[-4, 8.2], [-3, 5.4], [-2, 3.4], [-1, 2.2], [0, 1.8], [1, 2.2], [2, 3.4], [3, 5.4], [4, 8.2]] }
      ], note: 'The curve is symmetric: in this model a good surprise raises next month’s variance just as much as a bad one.' } },
      { h3: 'What ARCH does to your model, and what to do' },
      { p: 'If ARCH is present, the standard errors of the original AR model are wrong, and so are its t-tests. You might keep a lag that means nothing or drop one that matters. Fitting the same model again without change does not help. The standard remedy is to use a method that allows for the changing variance, such as **generalised least squares**, or to report standard errors that are robust to heteroskedasticity.' },
      { p: 'The idea extends naturally. An ARCH(p) model uses the last p squared errors. A **generalised ARCH (GARCH)** model also includes past variances, which lets turbulence fade more slowly with fewer coefficients.' },
      { trap: 'The dependent variable of the ARCH test is the **squared** residual, not the residual. And the forecast of variance uses the latest residual squared, so −3.0 and +3.0 give the same answer. Watch whether the question wants a variance (5.40) or a standard deviation (2.32).' },
      { key: 'Regress squared residuals on their first lag: a significant slope means ARCH, the model’s standard errors cannot be trusted, and `a₀ + a₁ e_t^2` predicts next period’s variance.' }
    ] },

    { id: 'two-time-series', h: 'Regressing one time series on another: unit roots and cointegration', los: [13], blocks: [
      { p: 'Analysts often regress one time series on another: a retailer’s sales on consumer income, or a share price on an oil price. The danger is that two series which simply wander upwards over the same years look strongly related even when they have nothing to do with each other. This is called **spurious regression**: a high R-squared, big t-statistics and no meaning.' },
      { eg: 'Over 30 years, the number of films released and the average height of trees in a new park may both rise steadily. A regression will find a splendid relationship. Neither causes the other, and the link will be useless for prediction.' },
      { h3: 'Test each series for a unit root first' },
      { p: 'Run a Dickey-Fuller test on the dependent variable and on the independent variable **separately**. What you may do next depends on the results. The key question is always whether the regression’s error term is covariance stationary. If it is not, the estimates are inconsistent and the t-tests mislead.' },
      { table: { caption: 'Two time series: can you trust the regression?', head: ['Case', 'Dependent has a unit root?', 'Independent has a unit root?', 'What to do'], rows: [
        ['1', 'No', 'No', 'Linear regression can be used'],
        ['2', 'Yes', 'No', 'Do not use it: the error term is not stationary'],
        ['3', 'No', 'Yes', 'Do not use it: the error term is not stationary'],
        ['4', 'Yes', 'Yes, but not cointegrated', 'Do not use it: likely to be spurious'],
        ['5', 'Yes', 'Yes, and cointegrated', 'It can be used: the coefficients are consistent']
      ] } },
      { p: 'Why do cases 2 and 3 fail? If exactly one of the two series wanders without limit, the other cannot follow it. The gap between them, which is the error term, has to wander too. In cases 4 and 5 both series wander, so the question becomes whether they wander **together**.' },
      { h3: 'Cointegration' },
      { def: ['Cointegrated series', 'Two series that each have a unit root but share a long-run economic link, so that they do not drift apart without limit. A regression of one on the other then has a covariance stationary error term.'] },
      { eg: 'A person walks a dog on a lead through a park. Each path on its own looks random and may end up anywhere. But the distance between them never exceeds the length of the lead. Two strangers in the park also wander, with nothing holding them together. The dog and its owner are cointegrated; the strangers are not.' },
      { h3: 'The Engle-Granger test' },
      { p: 'When both series have a unit root, use the **Engle-Granger test** (often called the Dickey-Fuller Engle-Granger test) to see whether they are cointegrated. It is a unit root test applied to the residuals.' },
      { fig: { type: 'flow', title: 'The Engle-Granger test, step by step', steps: [
        ['Run the regression', 'Regress one series on the other: `y_t = b₀ + b₁ x_t + ε_t`'],
        ['Take the residuals', 'They measure the gap between the two series'],
        ['Test the residuals for a unit root', 'A Dickey-Fuller regression with Engle-Granger critical values'],
        ['Decide', 'Reject the unit root: cointegrated. Fail to reject: not cointegrated']
      ] } },
      { p: 'The null hypothesis is that the residuals have a unit root, so the series are **not** cointegrated. The critical values are not the Dickey-Fuller ones. Because the residuals come from estimated coefficients that least squares chose to make them look as small as possible, they appear more stationary than they are. The Engle-Granger critical values are therefore **more negative** to compensate.' },
      { worked: { title: 'Worked example: diesel and crude oil', setup: 'Larkfield runs its own delivery lorries and wants to link the pump price of diesel to the cost of crude oil, both in $ per litre, over 120 months. The Dickey-Fuller statistics are −1.42 for diesel and −1.65 for crude, with a 5% critical value of −2.89. The regression gives `Diesel = 0.35 + 0.82 × Crude`. The unit root statistic of its residuals is −4.25, and the 5% Engle-Granger critical value is −3.39.',
        steps: [
          'Diesel: −1.42 is not more negative than −2.89, so the unit root cannot be rejected',
          'Crude: −1.65 is not more negative than −2.89, so the unit root cannot be rejected',
          'Both have a unit root, so test for cointegration',
          'Residuals: −4.25 is more negative than −3.39, so reject the unit root in the residuals',
          'The pair is cointegrated (case 5), so the regression can be used',
          'With crude at $0.60 a litre: `0.35 + 0.82 × 0.60 = **0.842**`'
        ],
        answer: 'The long-run price of diesel that goes with crude at $0.60 is $0.842 a litre. If the pump price is $0.900 today, it is `0.900 − 0.842 = 0.058` above its long-run relationship, and we would expect that gap to close over time.' } },
      { worked: { title: 'Worked example: a pair that falls between the two tables', setup: 'Larkfield also regresses diesel on a wage index that has a unit root. The unit root statistic of the residuals is −3.05. The critical values are −2.89 (Dickey-Fuller) and −3.39 (Engle-Granger).',
        steps: [
          'The residuals come from an estimated regression, so the Engle-Granger value of −3.39 applies',
          '−3.05 is not more negative than −3.39, so the unit root in the residuals cannot be rejected'
        ],
        answer: 'The two are not shown to be cointegrated (case 4), so the regression should not be used. The ordinary Dickey-Fuller value would have led to the opposite, wrong answer.' } },
      { h3: 'What a cointegrated regression does and does not tell you' },
      { p: 'It estimates the **long-run** relationship between two series. It is not the best model for next month, because in the short run the two can drift some way apart. The errors may also still be serially correlated, so standard errors need care. A related tool, the **error correction model**, adds the short-run story: it explains this period’s change partly by how large the gap was last period.' },
      { h3: 'More than two series' },
      { p: 'The same logic extends to multiple regression with time series. If no series has a unit root, regression can be used. If some do and others do not, the standard rule is not to use it. If all of them do, test whether they are cointegrated as a group, and use the regression only if they are.' },
      { trap: 'If two series are not cointegrated, first differencing each one and then regressing change on change is a legitimate alternative, but it answers a different question. It links short-run changes and drops the long-run link between the levels.' },
      { key: 'Test each series for a unit root: use the regression if neither has one, or if both do and the Engle-Granger test shows they are cointegrated; otherwise do not trust it.' }
    ] },

    { id: 'choosing-a-model', h: 'Choosing a time-series model, step by step', los: [14], blocks: [
      { p: 'You now have every tool. The last skill is using them in the right order, because the answer to one test decides which test comes next. Exam vignettes are built around this order: they print the results of several tests and ask what the analyst should do.' },
      { fig: { type: 'flow', title: 'From raw data to a forecasting model', steps: [
        ['Decide what you need', 'A long-run path, a next-period forecast, or a link to another series'],
        ['Plot the data', 'Look for a trend, a season, a jump in level, changing swings'],
        ['Try a trend if one is plain', 'Linear or log-linear, then check Durbin-Watson'],
        ['Test for a unit root', 'If you cannot reject it, take first differences'],
        ['Fit an AR(1) and test residuals', 'Add lags until no autocorrelation is significant'],
        ['Check the season and ARCH', 'Add a seasonal lag; correct standard errors for ARCH'],
        ['Compare out-of-sample RMSE', 'Keep the model that forecasts best on unseen data']
      ] } },
      { h3: 'The routine in full' },
      { list: [
        '**1. Understand the problem.** If the job is to link one series to another, go to the two-series tests for unit roots and cointegration. If it is to predict a series from its own history, carry on.',
        '**2. Plot the series.** A visible break, such as a merger or a change in policy, means the sample may need splitting before anything else is done.',
        '**3. If there is a trend and no season or break, try a trend model.** Use a linear trend for constant amounts, log-linear for constant percentages. If Durbin-Watson shows no serial correlation, you can stop there.',
        '**4. If the trend’s residuals are serially correlated, move to an autoregressive model.** First check for covariance stationarity. For a growing series take logarithms, and if there is a unit root take first differences.',
        '**5. Estimate an AR(1).** Test the residual autocorrelations with the t-test. If they are clean, move on. If not, add a lag and test again.',
        '**6. Look at the seasonal lag.** A significant residual autocorrelation at lag 4 or lag 12 calls for a seasonal term.',
        '**7. Test for ARCH.** Regress the squared residuals on their first lag. If the slope is significant, use generalised least squares or robust standard errors.',
        '**8. Compare the survivors out-of-sample.** Choose the lowest RMSE on data not used for estimation.'
      ] },
      { worked: { title: 'Worked example: the whole routine applied to Larkfield’s sales', setup: 'Goal: forecast next quarter’s sales from 65 quarters of history. Each result comes from an earlier section.',
        steps: [
          'Plot: sales curve upwards, which suggests constant percentage growth',
          'Log-linear trend: a better shape than the linear one, but its Durbin-Watson statistic of 0.491 is below 1.57, so its residuals are serially correlated and the trend is rejected',
          'Unit root test on the logarithm of sales: −1.41 is not more negative than −2.91, so take first differences, which gives quarterly growth',
          'AR(1) on growth: the lag 4 residual autocorrelation has a t-statistic of 3.65, so there is a season',
          'Add the seasonal lag: all four t-statistics are now between −1.00 and 1.19, so the residuals are clean',
          'Forecast: growth of −0.0148 and sales of 244.55'
        ],
        answer: 'The justified model is an AR(1) with a seasonal lag, fitted to the first difference of the logarithm of sales. Two checks remain before relying on it: a test of the squared residuals for ARCH, and an out-of-sample comparison with a rival model.' } },
      { table: { caption: 'What you see and what it calls for', head: ['Evidence', 'Problem', 'Action'], rows: [
        ['Trend residuals run plus, minus, plus', 'Growth is a percentage, not an amount', 'Use a log-linear trend'],
        ['Durbin-Watson below the lower critical value', 'Serial correlation in a trend model', 'Move to an AR model'],
        ['Dickey-Fuller statistic not negative enough', 'Unit root', 'First-difference the series'],
        ['Residual autocorrelation significant at lag 1 or 2', 'Too few lags', 'Add lags'],
        ['Residual autocorrelation significant at lag 4 or 12', 'Seasonality', 'Add a seasonal lag'],
        ['Squared residuals depend on their first lag', 'ARCH', 'Generalised least squares or robust errors'],
        ['Coefficients differ between subperiods', 'Regime change', 'Estimate on the relevant period only'],
        ['Both series have unit roots, residuals do not', 'Cointegration', 'The regression can be used for the long-run link']
      ] } },
      { h3: 'Matching the model to the problem' },
      { table: { caption: 'Typical investment problems', head: ['Problem', 'A sensible starting point', 'Why'], rows: [
        ['Next quarter’s margin for a stable firm', 'AR(1) on the level', 'Margins tend to revert to a mean'],
        ['Next month’s exchange rate', 'Random walk: forecast no change', 'The level usually has a unit root and changes are unpredictable'],
        ['Next quarter’s retail sales', 'AR with a seasonal lag on growth', 'Growing, seasonal series'],
        ['Next month’s volatility of a fund', 'ARCH or GARCH', 'Large moves cluster together'],
        ['Long-run link between two commodity prices', 'Regression, if cointegrated', 'Both levels usually have unit roots']
      ] } },
      { trap: 'A high R-squared never settles the choice. A regression of any wandering series on its own first lag has an R-squared near 1. The tests on the residuals and the out-of-sample errors are what count.' },
      { tip: 'For a vignette, find three things first: how often the data is observed (so you know the seasonal lag), how many observations were used (so you can work out the standard error of the autocorrelations), and whether the variable is a level or a change.' },
      { p: 'Finally, keep some humility. Every forecast here carries three kinds of doubt: the random shock that no model can see, the error in the estimated coefficients, and the chance that the model or the world has changed. The numbers in a regression table capture the first, partly capture the second and say nothing about the third.' },
      { key: 'Plot, try a trend, test for serial correlation, test for a unit root and difference if needed, fit an AR model, clean up lags, seasons and ARCH, then let out-of-sample RMSE choose.' }
    ] }
  ],
  recap: [
    'A linear trend adds a constant amount each period; a log-linear trend grows at a constant rate, and you must raise e to the predicted logarithm to get the forecast.',
    'A Durbin-Watson statistic below the lower critical value shows positive serial correlation in a trend model, whose t-statistics are then too large; the test is not valid for autoregressive models.',
    'An autoregressive model needs a covariance stationary series: constant, finite mean, variance and covariance at every lag.',
    'Forecast two periods ahead with the chain rule: put the one-period forecast into the model in place of the unknown actual.',
    'An AR model fits if none of its residual autocorrelations is significant, judged with a standard error of 1 divided by the square root of the number of observations.',
    'A stationary AR(1) reverts to its intercept divided by one minus its slope.',
    'Judge rival forecasting models by out-of-sample RMSE, and remember that coefficients change with the sample period.',
    'A random walk is an AR(1) with a slope of 1: the best forecast is the last value plus any drift, and it has no mean level and an unlimited variance.',
    'In the Dickey-Fuller test the null is a unit root; reject it, and call the series stationary, only if the statistic is more negative than the special critical value.',
    'First differencing usually turns a series with a unit root into a stationary one; for growing series, difference the logarithm.',
    'An MA(q) model has autocorrelations that stop suddenly after lag q, while an AR model’s fade gradually.',
    'Significant residual autocorrelation at lag 4 (quarterly) or lag 12 (monthly) signals seasonality, which a seasonal lag corrects.',
    'ARCH means the size of the last error predicts the next variance: it invalidates the usual standard errors but allows volatility to be forecast.',
    'Two time series can be regressed on one another if neither has a unit root, or if both do and they are cointegrated.'
  ],
  formulas: [
    ['Linear trend', 'y_t = b₀ + b₁ t + ε_t'],
    ['Log-linear trend', 'ln(y_t) = b₀ + b₁ t + ε_t'],
    ['Durbin-Watson statistic', 'DW ≈ 2(1 − r)'],
    ['Autocorrelation at lag k', 'ρ_k = Cov(x_t, x_(t−k)) ÷ σ_x^2'],
    ['AR(p) model', 'x_t = b₀ + b₁ x_(t−1) + ... + b_p x_(t−p) + ε_t'],
    ['One-step and two-step AR(1) forecasts', 'F_(t+1) = b₀ + b₁ x_t; F_(t+2) = b₀ + b₁ F_(t+1)'],
    ['t-test for a residual autocorrelation', 't = r_k ÷ (1 ÷ √(T))'],
    ['Mean-reverting level', 'Mean-reverting level = b₀ ÷ (1 − b₁)'],
    ['Root mean squared error', 'RMSE = √((Σ_(t=1)^n (x_t − F_t)^2) ÷ n)'],
    ['Random walk with drift', 'x_t = b₀ + x_(t−1) + ε_t'],
    ['Variance of a random walk after t periods', 'Var(x_t) = t × σ^2'],
    ['Dickey-Fuller regression', 'x_t − x_(t−1) = b₀ + g₁ x_(t−1) + ε_t'],
    ['First difference', 'y_t = x_t − x_(t−1)'],
    ['Growth rate from logarithms', 'y_t = ln(S_t ÷ S_(t−1))'],
    ['Simple n-period moving average', 'MA_t = (x_t + x_(t−1) + ... + x_(t−n+1)) ÷ n'],
    ['MA(1) model', 'x_t = μ + ε_t + θ ε_(t−1)'],
    ['ARMA(p, q) model', 'x_t = b₀ + b₁ x_(t−1) + ... + b_p x_(t−p) + ε_t + θ₁ ε_(t−1) + ... + θ_q ε_(t−q)'],
    ['AR(1) with a quarterly seasonal lag', 'y_t = b₀ + b₁ y_(t−1) + b₂ y_(t−4) + ε_t'],
    ['ARCH(1) variance', 'σ_t^2 = a₀ + a₁ ε_(t−1)^2']
  ],
  glossary: [
    ['Time series', 'Observations on one variable at successive dates.'],
    ['Linear trend', 'A model in which a series changes by a constant amount each period.'],
    ['Log-linear trend', 'A model in which the logarithm of a series rises in a straight line, so the series grows at a constant rate.'],
    ['Serial correlation', 'Correlation between regression errors in different periods; also called autocorrelation of the errors.'],
    ['Durbin-Watson statistic', 'A test statistic for first-order serial correlation in regressions without a lagged dependent variable; about 2 means none.'],
    ['Covariance stationary', 'Having a mean, a variance and covariances with its own past that are constant over time and finite.'],
    ['Autocorrelation', 'The correlation of a series with its own value a given number of periods earlier.'],
    ['Autoregressive model', 'A regression of a series on its own past values; AR(p) uses p lags.'],
    ['Chain rule of forecasting', 'Using each forecast as an input to the forecast for the period after it.'],
    ['Mean-reverting level', 'The value at which an autoregressive model forecasts no change.'],
    ['In-sample forecast', 'A prediction for a period whose data was used to estimate the model.'],
    ['Out-of-sample forecast', 'A prediction for a period whose data was not used to estimate the model.'],
    ['Root mean squared error', 'The square root of the average squared forecast error; smaller is better.'],
    ['Regime change', 'A shift in the process behind a series, such as a new policy, that changes a model’s coefficients.'],
    ['Random walk', 'A series whose value is last period’s value plus an unpredictable shock.'],
    ['Drift', 'The constant expected change per period in a random walk.'],
    ['Unit root', 'A lag coefficient equal to 1, which makes a series not covariance stationary.'],
    ['Dickey-Fuller test', 'A test whose null hypothesis is that a series has a unit root, using special critical values.'],
    ['First differencing', 'Replacing a series with its period-to-period changes.'],
    ['Moving-average model', 'A model of a series as its mean plus current and past shocks; MA(q) uses q past shocks.'],
    ['Seasonal lag', 'A lag of one year, such as lag 4 for quarterly data or lag 12 for monthly data.'],
    ['ARCH', 'Autoregressive conditional heteroskedasticity: error variance that depends on the size of earlier errors.'],
    ['Spurious regression', 'An apparently strong relationship between unrelated series that merely wander or trend together.'],
    ['Cointegration', 'A long-run link between series with unit roots that keeps them from drifting apart without limit.'],
    ['Engle-Granger test', 'A unit root test on the residuals of a regression between two series, used to detect cointegration.']
  ],
  checks: [
    ['3.35/0.089', '37.64'], ['27.06/3.38', '8.01'], ['3.35*66', '221.10'], ['27.06+3.35*66', '248.16'], ['3.35*85', '284.75'], ['27.06+3.35*85', '311.81'],
    ['27.06+3.35*66-2*13.46', '221.24'], ['27.06+3.35*66+2*13.46', '275.08'],
    ['27.06+3.35', '30.41'], ['50-27.06-3.35', '19.59'], ['27.06+3.35*36', '147.66'], ['129.8-27.06-3.35*36', '−17.86'], ['27.06+3.35*60', '228.06'], ['254-27.06-3.35*60', '25.94'], ['27.06+3.35*65', '244.81'],
    ['100*3.35/50', '6.7%'], ['100*3.35/248.2', '1.35%'],
    ['3.954/0.0133', '297.29'], ['0.0259/0.00035', '74.00'], ['Math.exp(0.0259)-1', '0.02624'], ['100*(Math.exp(0.0259)-1)', '2.62%'], ['Math.exp(0.1036)-1', '0.10916'], ['100*(Math.pow(Math.exp(0.0259),4)-1)', '10.92%'],
    ['0.0259*66', '1.7094'], ['3.954+0.0259*66', '5.6634'], ['Math.exp(3.954)*Math.pow(Math.exp(0.0259),66)', '288.13'], ['0.0259*85', '2.2015'], ['3.954+0.0259*85', '6.1555'], ['Math.exp(3.954)*Math.pow(Math.exp(0.0259),85)', '471.30'],
    ['Math.exp(3.954+0.0259)', '53.51'], ['Math.exp(3.954+0.0259*36)', '132.48'], ['Math.exp(3.954+0.0259*60)', '246.66'], ['Math.exp(3.954+0.0259*65)', '280.76'],
    ['Math.log(248.2)', '5.5142'], ['3.954+0.0259*65', '5.6375'], ['Math.log(248.2)-3.954-0.0259*65', '−0.1233'], ['100*(Math.exp(3.954+0.0259*66)/248.2-1)', '16.1%'], ['100*(1-248.2/Math.exp(3.954+0.0259*65))', '12%'],
    ['2*(1-0.697)', '0.606'],
    ['2.4/0.72', '3.33'], ['0.7/0.0893', '7.84'], ['2.4+0.7*10', '9.40'], ['0.7*9.4', '6.58'], ['2.4*1.7+0.49*10', '8.98'],
    ['0.3+0.5*3.2+0.35*2.6', '2.81'], ['0.3+0.5*(0.3+0.5*3.2+0.35*2.6)+0.35*3.2', '2.825'], ['0.67*Math.sqrt(1+0.7*0.7)', '0.82'],
    ['1/Math.sqrt(64)', '0.1250'], ['0.041*8', '0.33'], ['-0.072*8', '−0.58'], ['0.095*8', '0.76'], ['0.113*8', '0.90'], ['-0.27*Math.sqrt(100)', '−2.70'], ['0.22*Math.sqrt(100)', '2.20'], ['-0.06*Math.sqrt(100)', '−0.60'], ['2/Math.sqrt(64)', '0.25'],
    ['2.4/(1-0.7)', '8.00'], ['2.4+0.7*6', '6.60'], ['2.4*1.7+0.49*6', '7.02'], ['0.3/(1-0.5-0.35)', '2.00'], ['2*0.7', '1.40'], ['2*0.49', '0.98'],
    ['8+0.343*2', '8.686'], ['8+Math.pow(0.7,4)*2', '8.4802'], ['8+Math.pow(0.7,5)*2', '8.3361'], ['8+Math.pow(0.7,6)*2', '8.2353'], ['8-0.343*2', '7.314'], ['8-Math.pow(0.7,4)*2', '7.5198'], ['8-Math.pow(0.7,5)*2', '7.6639'], ['8-Math.pow(0.7,6)*2', '7.7647'],
    ['2.4+0.7*8.6', '8.420'], ['2.4+0.7*9', '8.700'], ['2.4+0.7*7.9', '7.930'], ['2.4+0.7*8.8', '8.560'],
    ['2.56+0.88*8.6-0.2*7.8', '8.568'], ['2.56+0.88*9-0.2*8.6', '8.760'], ['2.56+0.88*7.9-0.2*9', '7.712'], ['2.56+0.88*8.8-0.2*7.9', '8.724'],
    ['9-2.4-0.7*8.6', '0.580'], ['7.9-2.4-0.7*9', '−0.800'], ['8.8-2.4-0.7*7.9', '0.870'], ['8.2-2.4-0.7*8.8', '−0.360'], ['9-8.568', '0.432'], ['7.9-8.76', '−0.860'], ['8.8-7.712', '1.088'], ['8.2-8.724', '−0.524'],
    ['0.58*0.58+0.8*0.8+0.87*0.87+0.36*0.36', '1.8629'], ['Math.hypot(0.58,0.8,0.87,0.36)/2', '0.682'], ['0.432*0.432+0.86*0.86+1.088*1.088+0.524*0.524', '2.3845'], ['Math.hypot(0.432,0.86,1.088,0.524)/2', '0.772'], ['1.8629/4', '0.4657'], ['2.3845/4', '0.5961'],
    ['0.9/(1-0.7)', '3.00'], ['0.15/(1-0.97)', '5.00'], ['0.15+0.97*4.5', '4.515'], ['0.9+0.7*4.5', '4.050'],
    ['100+0.5+2', '102.5'], ['100+2*0.5+2-1', '102.0'], ['100+3*0.5+2-1+3', '105.5'], ['100+4*0.5+2-1+3-2', '104.0'], ['100+2-1+3-2+1', '103.0'], ['100+5*0.5+2-1+3-2+1+2*0.5', '106.5'],
    ['4*0.7', '2.80'], ['4*0.49', '1.96'], ['4*0.343', '1.37'], ['4*0.343', '1.372'], ['4*Math.pow(0.7,4)', '0.9604'], ['4*Math.pow(0.7,5)', '0.6723'], ['4*Math.pow(0.7,6)', '0.4706'],
    ['Math.sqrt(4)*2', '4.00'], ['Math.sqrt(25)*2', '10.00'], ['1-0.49', '0.51'], ['2/Math.sqrt(1-0.49)', '2.80'],
    ['0.7-1', '−0.30'], ['-0.3/0.0893', '−3.36'], ['-0.033/0.015', '−2.20'], ['-0.0134/0.0095', '−1.41'],
    ['0.0004/0.0011', '0.36'], ['0.0512/0.0645', '0.79'], ['248.2/250.7', '0.990028'], ['Math.log(248.2)-Math.log(250.7)', '−0.0100'],
    ['250.5+239.9+250.7+250.7', '991.8'], ['(250.5+239.9+250.7+250.7)/4', '247.950'], ['239.9+250.7+250.7+248.2', '989.5'], ['247.95+(248.2-250.5)/4', '247.375'], ['3*(0+1+2+3)/4', '4.5'], ['0.38*10', '3.80'], ['0.6+0.5*0.8', '1.00'],
    ['0.0279/0.0058', '4.81'], ['-0.1133/0.1281', '−0.88'], ['1/Math.sqrt(63)', '0.1260'], ['-0.0134*Math.sqrt(63)', '−0.11'], ['-0.1212*Math.sqrt(63)', '−0.96'], ['-0.1255*Math.sqrt(63)', '−1.00'], ['0.4603*Math.sqrt(63)', '3.65'],
    ['0.0092/0.0063', '1.46'], ['0.0168/0.1152', '0.15'], ['0.5494/0.1173', '4.68'], ['1/Math.sqrt(60)', '0.1291'], ['0.1534*Math.sqrt(60)', '1.19'], ['-0.0294*Math.sqrt(60)', '−0.23'], ['-0.1291*Math.sqrt(60)', '−1.00'], ['0.0155*Math.sqrt(60)', '0.12'],
    ['0.0092-0.0168*0.0101-0.5494*0.0434', '−0.0148'], ['248.2*Math.exp(0.0092-0.0168*0.0101-0.5494*0.0434)', '244.55'], ['0.5494*0.0434', '0.0238'], ['0.5494*0.0443', '0.0243'], ['0.0092+0.0168*(0.0092-0.0168*0.0101-0.5494*0.0434)+0.5494*0.0443', '0.0333'], ['248.2*Math.exp(-0.0148+0.0333)', '252.83'],
    ['0.4/0.1', '4.00'], ['1.8+0.4*9', '5.40'], ['Math.sqrt(1.8+0.4*9)', '2.32'], ['1.8+0.4*0.25', '1.90'], ['Math.sqrt(1.9)', '1.38'], ['Math.sqrt(1.8/0.6)', '1.73'], ['1.8+0.4*16', '8.2'], ['1.8+0.4*4', '3.4'], ['1.8+0.4', '2.2'],
    ['0.35+0.82*0.6', '0.842'], ['0.9-0.35-0.82*0.6', '0.058']
  ]
});
