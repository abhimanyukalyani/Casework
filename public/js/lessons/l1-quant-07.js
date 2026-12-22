/* Level I Quantitative Methods, Learning Module 7: Estimation and Hypothesis Testing.
   Original teaching text written for this site. */
LESSON('r1-quant-07', {
  minutes: 105,
  why: 'Nobody ever sees all the data. You see 36 months of a fund’s returns, or 50 bonds out of 1,000, and must decide what they say about the rest. This chapter teaches you to do that honestly: how to draw a sample, how far a sample average can be trusted, and how to test a claim without fooling yourself. Every test you meet later, from regression slopes to machine learning, is a variation on the steps you learn here.',
  before: ['r1-quant-05', 'r1-quant-06'],
  outcomes: [
    'Explain the main ways to draw a sample, probability and non-probability, and what sampling error is',
    'Explain the central limit theorem and the standard error of the sample mean, and why they matter for inference',
    'Construct and interpret confidence intervals, choosing correctly between the z- and t-distributions, and describe resampling with the bootstrap and jackknife',
    'Explain hypothesis testing and its parts: hypotheses, test statistic, significance level, Type I and Type II errors, power, critical values and p-values',
    'Construct tests of one mean, of a difference in means, of paired differences and of one or two variances, and interpret the results, including their economic meaning and the problem of multiple tests',
    'Compare parametric and non-parametric tests, and say when each is the better choice',
    'Construct and interpret tests of correlation (Pearson and Spearman) and of independence in a contingency table'
  ],
  sections: [
    { id: 'sample-and-population', h: 'Samples, populations and sampling error', los: [0], blocks: [
      { p: 'To know whether a pot of soup needs salt, you do not drink the pot. You stir it, taste one spoonful and judge the whole pot from that. Statistics works the same way. The pot is the population, the spoonful is the sample, and "stir it first" turns out to be the most important instruction.' },
      { def: ['Population and parameter', 'The **population** is every member of the group you care about. A **parameter** is a number that describes it, such as the population mean `μ` or the population standard deviation `σ`. Parameters are fixed but usually unknown.'] },
      { def: ['Sample and statistic', 'A **sample** is the part of the population you actually observe. A **statistic** is a number worked out from it, such as the sample mean or the sample standard deviation `s`. A statistic is known, but it changes from sample to sample.'] },
      { p: 'Using a statistic to say something about a parameter is called **statistical inference**. It comes in two forms, and this chapter covers both. **Estimation** asks "what is the value of the parameter?" **Hypothesis testing** asks "is this particular claim about the parameter believable?"' },
      { formula: 'm = (Σ_(i=1)^n X_i) ÷ n', tex: 'm = \\bar{X} = \\frac{\\sum_{i=1}^{n} X_i}{n}', name: 'Sample mean', vars: [['m', 'the sample mean; exam questions print it as X with a bar on top'], ['X_i', 'observation number i'], ['n', 'sample size, the number of observations']], where: 'In this chapter we write `m` for the sample mean, so that the arithmetic stays easy to read.' },
      { p: 'Even a fair, well-stirred spoonful will not match the pot exactly. The gap between a statistic and the parameter it estimates is **sampling error**. For the mean it is `m − μ`. It is not a mistake anyone made. It is the luck of which members happened to be picked.' },
      { eg: 'Five friends guess the average age of everyone in a cinema by asking ten people each. All five do it properly and all five get different answers. The differences are sampling error.' },
      { h3: 'The example we follow through the chapter' },
      { p: 'You work for a pension scheme. The managers of the Larkfield Income Fund say that they beat their benchmark. You have 36 monthly **excess returns** (fund return minus benchmark return). Their average is 0.40% a month and their standard deviation is 1.20%.' },
      { p: 'The population here is every monthly excess return that the managers’ process could produce, past and future. Its mean `μ` is the managers’ true skill, and nobody can see it. The 36 months are a sample. The question for the whole chapter is whether 0.40% reflects skill, or whether a manager with `μ = 0` could easily have got it by luck.' },
      { trap: 'Sampling error is not the same as a badly chosen sample. A larger sample shrinks sampling error. A larger sample does nothing for bias: asking ten thousand of the wrong people is still asking the wrong people.' },
      { key: 'A parameter describes the population and is unknown; a statistic describes a sample and varies; the gap between them by luck of the draw is sampling error.' }
    ] },

    { id: 'sampling-methods', h: 'How to draw a sample', los: [0], blocks: [
      { p: 'Sampling methods fall into two families. In **probability sampling** every member of the population has a known chance of being picked, and chance does the picking. In **non-probability sampling** convenience or someone’s judgement does the picking. The formulas later in this chapter assume probability sampling.' },
      { h3: 'Probability sampling' },
      { list: [
        '**Simple random sampling.** Every member has an equal chance of selection, like drawing numbered balls from a bag. It works best when the population is all of one kind.',
        '**Systematic sampling.** Choose every kth member of a list, for example every 20th trade. It is handy when you cannot number the whole population in advance.',
        '**Stratified random sampling.** Split the population into subgroups (**strata**) that differ from one another, then draw a random sample from every one, in proportion to its size.',
        '**Cluster sampling.** Split the population into groups (**clusters**) that each look like a small copy of the whole, then pick some clusters at random and ignore the rest.'
      ] },
      { p: 'The bond market is the classic home of stratified sampling. A fund that tracks an index of 1,000 bonds cannot buy them all, because many barely trade. A simple random draw of 50 might miss a whole sector by bad luck. Stratifying by sector, maturity and rating makes sure that every important part of the index is there.' },
      { worked: { title: 'Worked example: a stratified sample of 50 bonds', setup: 'An index holds 1,000 bonds: 500 government, 300 investment-grade corporate, 160 high-yield and 40 securitised. You want 50 bonds in the same proportions. Your samples have average yields of 3.0%, 4.2%, 7.0% and 4.5% in that order. Size the strata and estimate the index’s average yield.',
        steps: [
          'Sampling fraction: `50 ÷ 1,000 = 5%` of every stratum',
          'Government: `500 × 5% = 25` bonds. Corporate: `300 × 5% = 15`',
          'High-yield: `160 × 5% = 8`. Securitised: `40 × 5% = 2`. Total: `25 + 15 + 8 + 2 = 50`',
          'Weights of the strata: 50%, 30%, 16% and 4%',
          'Average yield: `0.50 × 3.0% + 0.30 × 4.2% + 0.16 × 7.0% + 0.04 × 4.5%`',
          'Add up: `1.50% + 1.26% + 1.12% + 0.18% = **4.06%**`'
        ],
        answer: 'All four sectors are in the sample in the right weights, so the estimate cannot be thrown off by, say, drawing 15 high-yield bonds by accident.' } },
      { p: 'Cluster sampling looks similar but has the opposite aim. To survey a bank’s customers in 200 branches, you could pick 10 branches at random and interview only there. In **one-stage** cluster sampling you take everybody in the chosen clusters. In **two-stage** cluster sampling you take a random sample inside each chosen cluster.' },
      { fig: { type: 'sides', title: 'Stratified and cluster sampling compared', left: ['Stratified', ['Groups differ from one another', 'Take some members from every group', 'More precise than a simple random sample']], right: ['Cluster', ['Each group is a small copy of the whole', 'Take only a few groups', 'Cheaper and faster, but usually less precise']] } },
      { trap: 'Exam wording: "a random sample from each subgroup" is stratified. "Randomly chosen subgroups" is cluster. Look for which thing is chosen at random: members inside every group, or the groups themselves.' },
      { h3: 'Non-probability sampling' },
      { list: [
        '**Convenience sampling.** Use whoever or whatever is easy to reach, such as the first 30 companies whose reports you have open. It is quick and cheap, and suits a small pilot study. It may represent nothing.',
        '**Judgemental sampling.** An expert hand-picks the members that matter. An auditor may choose the 20 riskiest contracts. It is useful when time is short and expertise is high, but the result carries the expert’s bias.'
      ] },
      { p: 'Even careful sampling can be biased by the data source. **Survivorship bias** arises when a database keeps only the funds that still exist, so the failures have vanished and average returns look too good. **Look-ahead bias** uses information that was not available on the date being tested. **Time-period bias** draws a general conclusion from one unusual stretch of years.' },
      { eg: 'Judging a cookery school by the graduates who now own restaurants is survivorship bias. The ones who burnt the soup are not in the photo on the wall.' },
      { tip: 'Precision is a second reason for stratifying. Differences between strata cannot cause sampling error, because every stratum is always present in its right weight.' },
      { key: 'Probability sampling lets chance choose; stratified takes some from every group, cluster takes only some groups; convenience and judgemental samples may not represent the population.' }
    ] },

    { id: 'central-limit-theorem', h: 'The central limit theorem, seen in a tiny example', los: [1], blocks: [
      { p: 'Imagine a thousand analysts each drawing their own random sample of 36 months and each working out a mean. Those thousand means would not be equal. They would form a distribution of their own. This is the **sampling distribution** of the sample mean, and it is the bridge between one sample and the truth.' },
      { def: ['Sampling distribution', 'The distribution of all the values a statistic can take across every possible sample of the same size from the same population.'] },
      { p: 'Let us build one by hand. Suppose that small stakes in start-ups pay off in a very lopsided way: two times in three the profit is 0, and one time in three it is 6. Nothing about this looks like a bell curve. Its mean and variance are easy to find.' },
      { list: [
        '**Population mean:** `(0 + 0 + 6) ÷ 3 = 2`',
        '**Population variance:** `((0 − 2)² + (0 − 2)² + (6 − 2)²) ÷ 3 = 24 ÷ 3 = 8`',
        '**Population standard deviation:** `√8 = 2.828`'
      ] },
      { worked: { title: 'Worked example: every possible sample of two', setup: 'Draw two stakes, one after the other, from the three equally likely outcomes 0, 0 and 6. There are `3 × 3 = 9` equally likely samples. Find the distribution of the sample mean.',
        steps: [
          'Both are 0: `2 × 2 = 4` of the 9 samples. The mean is 0',
          'One is 0 and the other is 6: `2 × 1 + 1 × 2 = 4` of the 9 samples. The mean is `(0 + 6) ÷ 2 = 3`',
          'Both are 6: `1 × 1 = 1` of the 9 samples. The mean is 6',
          'Average of the sample means: `(4 × 0 + 4 × 3 + 1 × 6) ÷ 9 = 18 ÷ 9 = **2**`',
          'Variance of the sample means: `(4 × (0 − 2)² + 4 × (3 − 2)² + 1 × (6 − 2)²) ÷ 9 = (16 + 4 + 16) ÷ 9 = **4**`'
        ],
        answer: 'The sample means centre on the population mean, 2. Their variance is `8 ÷ 2 = 4`: the population variance divided by the sample size. Both results hold for any population and any sample size, not only here.' } },
      { p: 'Now make the samples bigger. With samples of 4 the means are still lopsided. With samples of 36 they pile up around 2 in a neat, narrow, symmetrical hump, although every single stake still pays either 0 or 6. High and low draws cancel out inside each sample, so extreme averages become rare.' },
      { fig: { type: 'line', title: 'Averages of a lopsided population become bell-shaped as samples grow', x: 'Sample mean', y: 'Relative frequency (density)', xTicks: [0, 1, 2, 3, 4, 5, 6], series: [{ name: 'Samples of 36', pts: [[0, 0], [0.5, 0.0025], [0.667, 0.0101], [0.833, 0.0324], [1, 0.0836], [1.167, 0.1792], [1.333, 0.3247], [1.5, 0.5051], [1.667, 0.6819], [1.833, 0.8059], [2, 0.8395], [2.167, 0.7749], [2.333, 0.6365], [2.5, 0.4668], [2.667, 0.3063], [2.833, 0.1802], [3, 0.0951], [3.167, 0.045], [3.333, 0.0191], [3.5, 0.0073], [3.667, 0.0025], [3.833, 0.0008], [6, 0]] }, { name: 'Samples of 4', pts: [[0, 0.1317], [1.5, 0.2634], [3, 0.1975], [4.5, 0.0658], [6, 0.0082]], dash: true }], note: 'Same population each time: 0 with chance 2/3, 6 with chance 1/3. Both sets of averages centre on 2.' } },
      { def: ['Central limit theorem', 'Take random samples of size n from any population with mean `μ` and finite variance `σ²`. When n is large, the sample mean is approximately normally distributed with mean `μ` and variance `σ² ÷ n`, whatever the shape of the population.'] },
      { p: 'Why does this matter so much? Asset returns are not normal: they are skewed and have fat tails. If tests of a mean needed normal data, we would be stuck. The theorem says that the **average** of enough returns behaves normally anyway, so we can use the normal curve to say how far an average is likely to be from the truth.' },
      { p: 'How large is large? The usual rule is `n ≥ 30`. A population that is already close to normal needs fewer. A very skewed one, with rare huge losses, needs more.' },
      { trap: 'The theorem is about the distribution of the sample mean. It does not say that the data become normal when you collect more. A thousand returns are just as skewed as thirty; only their average is well behaved.' },
      { key: 'For large samples the sample mean is roughly normal with mean `μ` and variance `σ² ÷ n`, whatever the shape of the population.' }
    ] },

    { id: 'standard-error', h: 'The standard error: how much a sample mean wobbles', los: [1], blocks: [
      { p: 'The standard deviation of the sample mean has its own name, the **standard error**. It answers a practical question: if I repeated this whole exercise with a fresh sample, how different would my average typically be? A small standard error means that your average can be trusted to be near the truth.' },
      { formula: 'SE = σ ÷ √n; SE = s ÷ √n', name: 'Standard error of the sample mean', vars: [['SE', 'standard error of the sample mean'], ['σ', 'population standard deviation, if you know it'], ['s', 'sample standard deviation, used when σ is unknown'], ['n', 'sample size']], where: 'Use the first form when `σ` is known and the second when it is not. In practice it is almost always the second.' },
      { p: 'It comes straight from the last section. The variance of the mean is `σ² ÷ n`, and the square root of that is `σ ÷ √n`. When `σ` is unknown we put `s` in its place. Recall from the chapter on statistical characteristics that `s` divides the squared deviations by `n − 1`, not n.' },
      { formula: 's = √(Σ_(i=1)^n (X_i − m)² ÷ (n − 1))', name: 'Sample standard deviation', vars: [['X_i', 'observation number i'], ['m', 'sample mean'], ['n − 1', 'degrees of freedom: one is used up by estimating the mean']] },
      { worked: { title: 'Worked example: the standard error of Larkfield’s average', setup: 'The fund has `n = 36` monthly excess returns with mean 0.40% and `s = 1.20%`.',
        steps: [
          'Square root of the sample size: `√36 = 6`',
          'Standard error: `1.20% ÷ 6 = **0.20%**`'
        ],
        answer: 'One month’s excess return typically strays 1.20% from the average. The average of 36 months typically strays only 0.20% from the true mean. The observed 0.40% is therefore two standard errors away from zero. Keep that thought.' } },
      { h3: 'The square root rule' },
      { p: 'The sample size sits under a square root, so precision is expensive. To halve the standard error you need four times as much data. To cut it to a third you need nine times as much.' },
      { fig: { type: 'bars', title: 'Quadruple the sample to halve the standard error', unit: '%', dp: 2, items: [['9 months', 0.40, '1.20% ÷ 3'], ['36 months', 0.20, '1.20% ÷ 6'], ['144 months', 0.10, '1.20% ÷ 12']], note: 'Standard error of the average when monthly returns have a standard deviation of 1.20%.' } },
      { eg: 'Three years of monthly returns gives a standard error of 0.20%. To reach 0.10% you would need 144 months, which is twelve years. That is why skill is so hard to prove: careers and strategies change before the data arrive.' },
      { trap: 'Standard deviation and standard error are different things. The standard deviation `s` measures how spread out single observations are, and does not shrink as n grows. The standard error `s ÷ √n` measures how uncertain the average is, and does. If a question gives you a variance, take the square root first.' },
      { key: 'Standard error = `s ÷ √n`; it is the standard deviation of the average, and halving it takes four times the data.' }
    ] },

    { id: 'point-estimates', h: 'Point estimates and what makes a good estimator', los: [2], blocks: [
      { p: 'A single number offered as the value of a parameter is a **point estimate**. For Larkfield the point estimate of `μ` is 0.40% a month. The rule that produced it ("add up and divide by n") is the **estimator**. An estimator is a recipe; an estimate is the dish it makes from one sample.' },
      { p: 'Several recipes may be available. You could estimate the centre of a symmetrical population with the mean, the median or the average of the largest and smallest values. Three properties separate good recipes from poor ones.' },
      { list: [
        '**Unbiased.** On average, across all possible samples, it hits the parameter. The sample mean is unbiased, as the nine samples of two showed: their means averaged exactly 2.',
        '**Efficient.** Among unbiased estimators, it has the smallest sampling variance. Its estimates cluster most tightly.',
        '**Consistent.** As the sample grows, its estimates close in on the parameter. The probability of being far off shrinks towards zero.'
      ] },
      { eg: 'Think of darts. Unbiased means that the throws centre on the bullseye, even if they scatter. Efficient means that they scatter less than any other fair player’s. Consistent means that the more you practise, the closer you get.' },
      { p: 'Unbiasedness explains the `n − 1` in the sample variance. Deviations are measured from the sample mean, which sits in the middle of its own sample, so they come out slightly too small. Dividing by `n − 1` instead of n corrects this and makes `s²` an unbiased estimator of `σ²`.' },
      { trap: 'Unbiased and efficient hold at any sample size. Consistency is about what happens as the sample size grows. If the option says "as sample size increases", the word is consistent.' },
      { p: 'A point estimate has one weakness: it almost never equals the parameter exactly, and on its own it does not say how wrong it might be. "Average excess return is 0.40%" sounds the same after 3 months or 300. An **interval estimate** repairs this by giving a range, and that is the next section.' },
      { key: 'A good estimator is unbiased (right on average), efficient (smallest spread) and consistent (closes in as n grows).' }
    ] },

    { id: 'confidence-intervals', h: 'Confidence intervals', los: [2], blocks: [
      { p: 'If a friend says "I will be there at about seven", you ask "give or take what?" A **confidence interval** is the give or take. It is a range of plausible values for the parameter, built from the sample, with a stated degree of confidence.' },
      { formula: 'Confidence interval = Point estimate ± Reliability factor × Standard error', name: 'The shape of every confidence interval', vars: [['Reliability factor', 'how many standard errors to go each way, set by the confidence level'], ['Standard error', 'the standard deviation of the point estimate']], where: 'The part after the ± is the **margin of error**, also called the precision of the estimate.' },
      { p: 'The **confidence level** is written `1 − α`. For 95% confidence `α = 5%`, and it is split equally between the two tails, 2.5% in each. So we need the point on the normal curve with 2.5% beyond it. That is 1.96, written `z_(0.025)`, or `z_(α/2)` in general.' },
      { table: { caption: 'Reliability factors from the standard normal distribution', head: ['Confidence level', '`α`', 'In each tail, `α ÷ 2`', 'Factor `z_(α/2)`'], rows: [
        ['90%', '10%', '5%', '1.645'],
        ['95%', '5%', '2.5%', '1.960'],
        ['99%', '1%', '0.5%', '2.576']
      ] } },
      { formula: 'm ± z_(α/2) × (σ ÷ √n)', tex: '\\bar{X} \\pm z_{\\alpha/2} \\, \\frac{\\sigma}{\\sqrt{n}}', name: 'Confidence interval for a mean, population variance known', vars: [['m', 'sample mean, shown on the card as X-bar'], ['z_(α/2)', 'point with α/2 of the standard normal curve above it'], ['σ', 'known population standard deviation'], ['n', 'sample size']] },
      { worked: { title: 'Worked example: a 95% interval when σ is known', setup: 'A broker knows from years of records that order sizes have a standard deviation of 12 lots. A random sample of 64 recent orders averages 52.40 lots. Build a 95% confidence interval for the mean order size.',
        steps: [
          'Standard error: `12 ÷ √64 = 12 ÷ 8 = 1.50`',
          'Reliability factor for 95%: 1.96',
          'Margin of error: `1.96 × 1.50 = 2.94`',
          'Lower end: `52.40 − 2.94 = **49.46**`',
          'Upper end: `52.40 + 2.94 = **55.34**`'
        ],
        answer: 'We are 95% confident that the mean order size is between 49.46 and 55.34 lots. At 99% the margin would be `2.576 × 1.50 = 3.864`, so more confidence costs a wider interval.' } },
      { h3: 'What 95% confident really means' },
      { p: 'The formal meaning is about the method. If we drew many samples and built an interval from each, about 95% of those intervals would contain `μ`. Any one interval either contains it or does not. In practice we simply say that we are 95% confident that the parameter lies in this interval.' },
      { trap: 'Two false readings appear as wrong answers. A 95% interval does not say that 95% of the individual observations lie inside it. And it does not say that 95% of future sample means will lie inside it. It is a statement about the population parameter.' },
      { h3: 'What makes an interval wide or narrow' },
      { list: [
        '**Higher confidence** widens it, because the reliability factor rises.',
        '**More variable data** widens it, because the standard error rises.',
        '**A bigger sample** narrows it, because the standard error falls.'
      ] },
      { p: 'You can also turn the formula round and ask how many observations you need. Set the margin of error to the size E you can accept and solve for n.' },
      { formula: 'n = (z_(α/2) × σ ÷ E)²', name: 'Sample size for a chosen margin of error', vars: [['E', 'the largest margin of error you will accept'], ['σ', 'standard deviation of the data, or your best estimate of it']], where: 'Always round up to the next whole number.' },
      { worked: { title: 'Worked example: how many months do we need?', setup: 'You want to know a fund’s mean monthly excess return to within `±0.25%`, with 95% confidence. The standard deviation is about 1.20%.',
        steps: [
          'Inside the bracket: `1.96 × 1.20 ÷ 0.25 = 9.408`',
          'Square it: `9.408² = 88.51`',
          'Round up: **89** months'
        ],
        answer: 'You need 89 months, almost seven and a half years. With 88 the margin would be a touch above 0.25%, which is why you round up and never to the nearest number.' } },
      { key: 'Interval = estimate ± reliability factor × standard error; more confidence or more spread widens it, more data narrows it.' }
    ] },

    { id: 't-distribution', h: 'The t-distribution, and choosing between z and t', los: [2], blocks: [
      { p: 'The factor 1.96 assumed that we knew `σ`. We almost never do. We estimate it with s, which is itself a little wrong. That extra uncertainty should make our interval slightly wider, and the **t-distribution** is the tool that does this.' },
      { def: ['Student’s t-distribution', 'A symmetrical, bell-shaped distribution centred on 0, with fatter tails than the normal. It has one parameter, the **degrees of freedom** (`df`). As `df` rises, its tails thin out and it approaches the standard normal.'] },
      { fig: { type: 'line', title: 'The t-distribution has fatter tails than the normal', x: 'Standard errors from the centre', y: 'Density', xTicks: [-4, -3, -2, -1, 0, 1, 2, 3, 4], series: [{ name: 'Normal', pts: [[-4, 0.0001], [-3.75, 0.0004], [-3.5, 0.0009], [-3.25, 0.002], [-3, 0.0044], [-2.75, 0.0091], [-2.5, 0.0175], [-2.25, 0.0317], [-2, 0.054], [-1.75, 0.0863], [-1.5, 0.1295], [-1.25, 0.1826], [-1, 0.242], [-0.75, 0.3011], [-0.5, 0.3521], [-0.25, 0.3867], [0, 0.3989], [0.25, 0.3867], [0.5, 0.3521], [0.75, 0.3011], [1, 0.242], [1.25, 0.1826], [1.5, 0.1295], [1.75, 0.0863], [2, 0.054], [2.25, 0.0317], [2.5, 0.0175], [2.75, 0.0091], [3, 0.0044], [3.25, 0.002], [3.5, 0.0009], [3.75, 0.0004], [4, 0.0001]] }, { name: 't with 5 df', pts: [[-4, 0.0051], [-3.75, 0.0069], [-3.5, 0.0092], [-3.25, 0.0126], [-3, 0.0173], [-2.75, 0.0239], [-2.5, 0.0333], [-2.25, 0.0466], [-2, 0.0651], [-1.75, 0.0905], [-1.5, 0.1245], [-1.25, 0.1679], [-1, 0.2197], [-0.75, 0.2757], [-0.5, 0.3279], [-0.25, 0.3657], [0, 0.3796], [0.25, 0.3657], [0.5, 0.3279], [0.75, 0.2757], [1, 0.2197], [1.25, 0.1679], [1.5, 0.1245], [1.75, 0.0905], [2, 0.0651], [2.25, 0.0466], [2.5, 0.0333], [2.75, 0.0239], [3, 0.0173], [3.25, 0.0126], [3.5, 0.0092], [3.75, 0.0069], [4, 0.0051]], dash: true }], note: 'With 5 degrees of freedom, 95% of the area lies within 2.571 of the centre. For the normal it is 1.960.' } },
      { p: 'For a single mean, `df = n − 1`. Picture four numbers that must average 10. You can choose three of them freely, but the last is then forced. So a sample of n has only `n − 1` free pieces of information about spread, once the mean has been used.' },
      { formula: 'm ± t_(α/2) × (s ÷ √n), with df = n − 1', tex: '\\bar{X} \\pm t_{\\alpha/2,\\,n-1} \\, \\frac{s}{\\sqrt{n}}', name: 'Confidence interval for a mean, population variance unknown', vars: [['m', 'sample mean, shown on the card as X-bar'], ['t_(α/2)', 'point with α/2 of the t-distribution above it, for n − 1 degrees of freedom'], ['s', 'sample standard deviation']] },
      { table: { caption: 'Upper-tail points of the t-distribution: the last row is the normal', head: ['`df`', '5% in the tail', '2.5% in the tail', '0.5% in the tail'], rows: [
        ['5', '2.015', '2.571', '4.032'],
        ['10', '1.812', '2.228', '3.169'],
        ['24', '1.711', '2.064', '2.797'],
        ['35', '1.690', '2.030', '2.724'],
        ['60', '1.671', '2.000', '2.660'],
        ['120', '1.658', '1.980', '2.617'],
        ['Infinite (z)', '1.645', '1.960', '2.576']
      ] } },
      { tip: 'Reading a t-table: go to the row for the degrees of freedom, not the sample size. For a 95% interval use the column with 0.025 in one tail. Some tables label the same column 0.05 for two tails.' },
      { worked: { title: 'Worked example: a 95% interval for Larkfield’s true mean', setup: 'We have `m = 0.40%`, `s = 1.20%`, `n = 36`. The population variance is unknown.',
        steps: [
          'Standard error, from before: 0.20%',
          'Degrees of freedom: `36 − 1 = 35`. From the table, 2.5% in the tail: 2.030',
          'Margin of error: `2.030 × 0.20% = 0.406%`',
          'Interval: `0.40% − 0.406% = **−0.006%**` to `0.40% + 0.406% = **0.806%**`'
        ],
        answer: 'The true mean could plausibly be anything from just below zero to about 0.81% a month. Zero is inside, by a whisker, so we cannot rule out that the managers have no skill at this level of confidence.' } },
      { trap: 'Had we carelessly used 1.96, the interval would have been 0.008% to 0.792%, which leaves zero out and reverses the conclusion. When `σ` is unknown, t is the correct choice. Exam options often include the answer you would get from the wrong table.' },
      { table: { caption: 'Which reliability factor to use for a mean', head: ['Population', 'Variance', 'Small sample (n below 30)', 'Large sample (n of 30 or more)'], rows: [
        ['Normal', 'Known', 'z', 'z'],
        ['Normal', 'Unknown', 't', 't (z is acceptable)'],
        ['Not normal', 'Known', 'None available', 'z'],
        ['Not normal', 'Unknown', 'None available', 't (z is acceptable)']
      ] } },
      { p: 'Two ideas generate the whole table. First, known variance means z, and unknown variance means t. Second, a small sample from a non-normal population has no valid method here, because the central limit theorem has not had enough data to work with. For large samples z and t give nearly the same answer, which is why z is tolerated.' },
      { key: 'Unknown `σ` means t with `n − 1` degrees of freedom; known `σ` means z; a small sample from a non-normal population supports neither.' }
    ] },

    { id: 'resampling', h: 'Resampling: the bootstrap and the jackknife', los: [2], blocks: [
      { p: 'The formula `s ÷ √n` is for a mean. What is the standard error of a median, or of a maximum loss? Often no neat formula exists. **Resampling** gets round this by using the computer: it draws new samples from the sample you already have, and watches how much the statistic moves.' },
      { h3: 'The bootstrap' },
      { p: 'The **bootstrap** treats your sample as if it were the population. It draws many new samples of the same size n from it, **with replacement**, which means that each observation goes back in the bag after it is drawn. One observation can therefore appear twice in a resample and another not at all.' },
      { formula: 'SE_boot = √(Σ_(b=1)^B (θ_b − θ_avg)² ÷ (B − 1))', tex: 's_{\\bar{X}} = \\sqrt{\\frac{1}{B-1}\\sum_{b=1}^{B}\\left(\\hat{\\theta}_b - \\bar{\\theta}\\right)^2}', name: 'Bootstrap standard error', vars: [['B', 'number of resamples drawn, often 1,000 or more'], ['θ_b', 'the statistic worked out from resample b'], ['θ_avg', 'the average of the B values, shown on the card with a bar']], where: 'It is just the standard deviation of the resampled statistics.' },
      { worked: { title: 'Worked example: a bootstrap small enough to do by hand', setup: 'A sample holds five annual returns: 2, 4, 3, −1 and 7 (in %). Its mean is 3. Five resamples of size five, drawn with replacement, are shown. Estimate the standard error of the mean.',
        steps: [
          'Resample 1: 4, 4, 7, 2, 3. Mean `20 ÷ 5 = 4.0`',
          'Resample 2: −1, 3, 3, 2, −1. Mean `6 ÷ 5 = 1.2`',
          'Resample 3: 7, 2, 2, 4, −1. Mean `14 ÷ 5 = 2.8`',
          'Resample 4: 3, 7, 7, 4, 4. Mean `25 ÷ 5 = 5.0`',
          'Resample 5: 2, −1, 3, 4, 2. Mean `10 ÷ 5 = 2.0`',
          'Average of the five means: `15.0 ÷ 5 = 3.0`',
          'Squared deviations: `1.00 + 3.24 + 0.04 + 4.00 + 1.00 = 9.28`',
          'Standard error: `√(9.28 ÷ 4) = √2.32 = **1.52%**`'
        ],
        answer: 'Five resamples are far too few for a stable answer; real work uses thousands. The point is the method: no formula for the standard error of a mean was needed, and the same steps would work for a median.' } },
      { h3: 'The jackknife' },
      { p: 'The **jackknife** is older and simpler. It leaves out one observation at a time and recalculates the statistic, so a sample of n gives exactly n resamples of size `n − 1`. There is no randomness: everybody who does it gets the same answer. It can also estimate and remove bias in an estimator.' },
      { worked: { title: 'Worked example: the jackknife on the same five returns', setup: 'Leave out each of 2, 4, 3, −1 and 7 in turn. The full sum is 15. The jackknife standard error is `√((n − 1) ÷ n × Sum of squared deviations)`.',
        steps: [
          'Leave out 2: `13 ÷ 4 = 3.25`. Leave out 4: `11 ÷ 4 = 2.75`. Leave out 3: `12 ÷ 4 = 3.00`',
          'Leave out −1: `16 ÷ 4 = 4.00`. Leave out 7: `8 ÷ 4 = 2.00`',
          'The five means average 3. Squared deviations: `0.0625 + 0.0625 + 0 + 1 + 1 = 2.125`',
          'Standard error: `√(4 ÷ 5 × 2.125) = √1.70 = **1.304%**`',
          'Compare the formula: `s² = (1 + 1 + 0 + 16 + 16) ÷ 4 = 8.5`, so `√(8.5 ÷ 5) = √1.70 = 1.304%`'
        ],
        answer: 'For a mean, the jackknife gives exactly the textbook `s ÷ √n`. Its value lies in statistics that have no textbook formula.' } },
      { table: { caption: 'Bootstrap and jackknife compared', head: ['', 'Bootstrap', 'Jackknife'], rows: [
        ['How it resamples', 'Random draws with replacement', 'Leaves out one observation at a time'],
        ['Size of each resample', 'n', '`n − 1`'],
        ['Number of resamples', 'As many as you choose', 'Exactly n'],
        ['Same result each time?', 'No, it is random', 'Yes'],
        ['Main uses', 'Standard errors and confidence intervals for any statistic', 'Reducing bias; standard errors']
      ] } },
      { trap: 'The bootstrap needs no assumption about the shape of the population, but it cannot invent information. If your sample contains no crisis month, no resample ever will. It is only as good as the sample you start with.' },
      { p: 'Simulation of asset prices uses the bootstrap as well, and that belongs to the later chapter on simulation. Here the job is narrower: finding how precise an estimate is.' },
      { key: 'The bootstrap redraws samples of size n with replacement; the jackknife drops one observation at a time; both measure a statistic’s standard error without a formula.' }
    ] },

    { id: 'testing-steps', h: 'Hypothesis testing: the idea and the steps', los: [3], blocks: [
      { p: 'A court begins by presuming that the accused is innocent. The prosecution must bring evidence so strong that innocence is no longer believable. If it fails, the verdict is "not guilty", which is not the same as "proved innocent". A **hypothesis test** follows exactly this logic, with data as the evidence.' },
      { def: ['Null hypothesis (`H₀`)', 'The claim that is presumed true until the evidence says otherwise, like innocence. It always contains the equals sign: =, ≤ or ≥.'] },
      { def: ['Alternative hypothesis (`H_a`)', 'What you conclude if the null is rejected. It is usually the thing the researcher hopes or suspects is true, and it never contains the equals sign: ≠, > or <.'] },
      { p: 'The two must cover every possibility and must not overlap. They are always statements about a population parameter, such as `μ`. They are never about the sample statistic: we already know that the sample mean is 0.40%, so there is nothing to test about it.' },
      { h3: 'One tail or two?' },
      { p: 'If a difference in either direction would interest you, use a **two-tailed** test. If only one direction matters, use a **one-tailed** test. The sign in the alternative hypothesis points to the tail where rejection happens.' },
      { table: { caption: 'The three ways to set up a test about a mean', head: ['Question', 'Null', 'Alternative', 'Reject in'], rows: [
        ['Is it different from `μ₀`?', '`H₀: μ = μ₀`', '`H_a: μ ≠ μ₀`', 'Both tails'],
        ['Is it greater than `μ₀`?', '`H₀: μ ≤ μ₀`', '`H_a: μ > μ₀`', 'Upper tail'],
        ['Is it less than `μ₀`?', '`H₀: μ ≥ μ₀`', '`H_a: μ < μ₀`', 'Lower tail']
      ] } },
      { h3: 'The six steps' },
      { fig: { type: 'flow', title: 'Every hypothesis test follows the same six steps', steps: [['1. State the hypotheses', 'Null and alternative, about a parameter'], ['2. Pick the test statistic', 'And the distribution it follows'], ['3. Set the significance level', 'How much risk of a false alarm'], ['4. State the decision rule', 'Find the critical value'], ['5. Calculate', 'Collect data, work out the statistic'], ['6. Decide', 'Statistically, then economically']] } },
      { p: 'The order matters. You choose the hypotheses, the significance level and the decision rule **before** you look at the data. Someone who sees the result first and then picks a one-tailed test because it "works" has rigged the trial.' },
      { formula: 'Test statistic = (Sample statistic − Value under H₀) ÷ Standard error', name: 'The shape of most test statistics', vars: [['Sample statistic', 'what the data say, such as the sample mean'], ['Standard error', 'the standard deviation of that sample statistic']], where: 'It counts how many standard errors separate the evidence from the claim.' },
      { p: 'Read the formula in words: how surprising is this evidence, if the null is true? A value near 0 is no surprise at all. A value of 5 means that the sample landed five standard errors away from where the null said it should be, and that is very hard to blame on luck.' },
      { trap: 'We never "accept" the null hypothesis. We either **reject** it or **fail to reject** it. Failing to reject only means that the evidence was not strong enough. An option that says the test "proves the null" is wrong.' },
      { key: 'Presume the null (which holds the equals sign), measure how many standard errors the evidence is from it, and reject only when that distance is too large to blame on luck.' }
    ] },

    { id: 'errors-and-power', h: 'Type I and Type II errors, significance and power', los: [3], blocks: [
      { p: 'A court can go wrong in two ways. It can convict an innocent person, or free a guilty one. Tests can fail in the same two ways, and because samples involve luck, neither risk can be removed completely.' },
      { table: { caption: 'Four possible outcomes of a test', head: ['Decision', 'The null is really true', 'The null is really false'], rows: [
        ['Do not reject the null', 'Correct. Probability `1 − α`: the confidence level', '**Type II error**. Probability `β`'],
        ['Reject the null', '**Type I error**. Probability `α`: the significance level', 'Correct. Probability `1 − β`: the **power**']
      ] } },
      { def: ['Type I error', 'Rejecting a null hypothesis that is true: a false alarm. Its probability is the **significance level** `α`, which you choose in advance. Common choices are 10%, 5% and 1%.'] },
      { def: ['Type II error', 'Failing to reject a null hypothesis that is false: a missed discovery. Its probability is `β`.'] },
      { def: ['Power of a test', 'The probability of correctly rejecting a false null, `1 − β`. It is the chance that the test finds something that is really there.'] },
      { eg: 'A smoke alarm that rings because of toast has made a Type I error. One that stays silent during a fire has made a Type II error. Turning down its sensitivity gives fewer false alarms and more missed fires. You cannot improve both with the same alarm.' },
      { p: 'For the pension scheme, the null is "the managers have no skill". A Type I error means hiring managers who were only lucky. A Type II error means turning away managers who really are good. Which one hurts more decides how strict `α` should be.' },
      { h3: 'Working out power' },
      { p: 'To calculate power you need a specific value for the true mean, because "not zero" is too vague. Suppose the true skill is 0.50% a month. How likely is our test to detect it?' },
      { worked: { title: 'Worked example: the power of the Larkfield test', setup: 'Test `H₀: μ ≤ 0` against `H_a: μ > 0` at `α = 5%`. To keep the arithmetic short, treat the standard error of 0.20% as known, so that z applies. The true mean is 0.50%.',
        steps: [
          'The upper-tail critical value for 5% is 1.645',
          'In units of return, we reject when the sample mean is above `0 + 1.645 × 0.20% = 0.329%`',
          'If the truth is 0.50%, the cut-off sits `(0.329 − 0.50) ÷ 0.20 = −0.855` standard errors from the true mean',
          'Power is the chance of landing above that point: `P(z > −0.855) = **0.804**`',
          'Type II error: `β = 1 − 0.804 = 0.196`'
        ],
        answer: 'If the managers really add 0.50% a month, this test spots it about 80% of the time and misses it about 20% of the time.' } },
      { fig: { type: 'line', title: 'The cut-off splits both curves: false alarms on one, missed skill on the other', x: 'Sample mean excess return (% a month)', y: 'Density', xTicks: [-0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6, 0.8, 1, 1.2], series: [{ name: 'If the true mean is 0.50%', pts: [[-0.6, 0], [-0.55, 0], [-0.5, 0], [-0.45, 0], [-0.4, 0.0001], [-0.35, 0.0002], [-0.3, 0.0007], [-0.25, 0.0018], [-0.2, 0.0044], [-0.15, 0.0101], [-0.1, 0.0222], [-0.05, 0.0455], [0, 0.0876], [0.05, 0.1587], [0.1, 0.27], [0.15, 0.4314], [0.2, 0.6476], [0.25, 0.9132], [0.3, 1.2099], [0.35, 1.5057], [0.4, 1.7603], [0.45, 1.9333], [0.5, 1.9947], [0.55, 1.9333], [0.6, 1.7603], [0.65, 1.5057], [0.7, 1.2099], [0.75, 0.9132], [0.8, 0.6476], [0.85, 0.4314], [0.9, 0.27], [0.95, 0.1587], [1, 0.0876], [1.05, 0.0455], [1.1, 0.0222], [1.15, 0.0101], [1.2, 0.0044]] }, { name: 'If the true mean is 0%', pts: [[-0.6, 0.0222], [-0.55, 0.0455], [-0.5, 0.0876], [-0.45, 0.1587], [-0.4, 0.27], [-0.35, 0.4314], [-0.3, 0.6476], [-0.25, 0.9132], [-0.2, 1.2099], [-0.15, 1.5057], [-0.1, 1.7603], [-0.05, 1.9333], [0, 1.9947], [0.05, 1.9333], [0.1, 1.7603], [0.15, 1.5057], [0.2, 1.2099], [0.25, 0.9132], [0.3, 0.6476], [0.35, 0.4314], [0.4, 0.27], [0.45, 0.1587], [0.5, 0.0876], [0.55, 0.0455], [0.6, 0.0222], [0.65, 0.0101], [0.7, 0.0044], [0.75, 0.0018], [0.8, 0.0007], [0.85, 0.0002], [0.9, 0.0001], [0.95, 0], [1, 0], [1.05, 0], [1.1, 0], [1.15, 0], [1.2, 0]], dash: true }], marks: [{ x: 0.329, y: 0.5156, label: 'Cut-off 0.329%' }], note: 'Right of the cut-off we reject. The dashed curve has 5% of its area there (Type I error). The solid curve has 19.6% of its area to the left (Type II error).' } },
      { table: { caption: 'What changes the power of this test', head: ['Case', '`α`', 'n', 'True mean', 'Power'], rows: [
        ['Base case', '5%', '36', '0.50%', '80.4%'],
        ['Stricter significance level', '1%', '36', '0.50%', '56.9%'],
        ['Smaller true effect', '5%', '36', '0.30%', '44.2%'],
        ['Bigger sample', '5%', '100', '0.50%', '99.4%']
      ] } },
      { p: 'Read the table as advice. Lowering `α` cuts false alarms but raises `β`, so power falls. Small effects are hard to see. Only a larger sample lets you lower both error rates together, because it squeezes both curves and pulls them apart.' },
      { trap: 'Know the pairs: `α` is the significance level and the probability of a Type I error; `1 − α` is the confidence level; `β` is the probability of a Type II error; `1 − β` is the power. A common wrong option says that power is `1 − α`.' },
      { key: 'Type I is rejecting a true null (`α`); Type II is keeping a false one (`β`); power is `1 − β`; only more data reduces both errors at once.' }
    ] },

    { id: 'decision-rules', h: 'Making the decision: critical values, intervals and p-values', los: [3, 4], blocks: [
      { p: 'There are three ways to reach the verdict. They look different but always agree. We run all three on Larkfield, which also gives us our first fully worked **test of a single mean**.' },
      { formula: 't = (m − μ₀) ÷ (s ÷ √n), with df = n − 1', tex: 't = \\frac{\\bar{X} - \\mu_0}{s/\\sqrt{n}}, \\quad df = n - 1', name: 'Test of a single mean', vars: [['m', 'sample mean, shown on the card as X-bar'], ['μ₀', 'the value of the mean claimed in the null'], ['s', 'sample standard deviation'], ['n', 'sample size']], where: 'If the population standard deviation `σ` is known, use it in place of s and compare with z.' },
      { h3: 'Way 1: critical values' },
      { p: 'A **critical value** is the border of the rejection region. For a 5% two-tailed test, 2.5% goes in each tail. For a 5% one-tailed test, all 5% goes in one tail, so the border is nearer to the centre.' },
      { worked: { title: 'Worked example: is Larkfield’s mean excess return different from zero?', setup: '`m = 0.40%`, `s = 1.20%`, `n = 36`. Use a 5% significance level.',
        steps: [
          'Step 1, hypotheses: `H₀: μ = 0` against `H_a: μ ≠ 0`. Either direction would interest us, so two tails',
          'Step 2, statistic: population variance unknown, so t with `36 − 1 = 35` degrees of freedom',
          'Step 3, significance: `α = 5%`, so 2.5% in each tail',
          'Step 4, decision rule: reject if t is above 2.030 or below −2.030',
          'Step 5, calculate: `t = (0.40 − 0) ÷ 0.20 = **2.00**`',
          'Step 6, decide: 2.00 lies between −2.030 and 2.030, so **do not reject**'
        ],
        answer: 'At the 5% level we cannot say that the mean excess return is different from zero. It is a near miss, not proof that the managers have no skill.' } },
      { p: 'Now suppose that the scheme had decided in advance that it only cares about **positive** skill. The hypotheses become `H₀: μ ≤ 0` and `H_a: μ > 0`. The statistic is still 2.00, but the critical value is now 1.690, with all 5% in the upper tail. Since 2.00 is above 1.690, we reject the null.' },
      { trap: 'The same data gave "do not reject" with two tails and "reject" with one. The first thing to settle in any question is the alternative hypothesis, because it picks the column of the table. Words such as "exceeds", "greater than" or "at least" signal one tail; "different from" or "changed" signals two.' },
      { h3: 'Way 2: confidence intervals' },
      { p: 'A 95% confidence interval holds every value of `μ₀` that a 5% two-tailed test would not reject. If the claimed value is inside, do not reject; if it is outside, reject. Larkfield’s interval was −0.006% to 0.806%. Zero is inside, so we do not reject. The same verdict, by another road.' },
      { tip: 'A two-tailed test at `α` pairs with a `1 − α` interval: 5% with 95%, 1% with 99%. A one-tailed test at 5% pairs with the matching end of a **90%** interval, because that interval also leaves 5% in each tail.' },
      { h3: 'Way 3: p-values' },
      { def: ['p-value', 'The probability, if the null hypothesis is true, of a test statistic at least as extreme as the one you got. It is also the smallest significance level at which you could reject the null.'] },
      { p: 'The rule is short: **reject the null when the p-value is below** `α`. A small p-value says "this result would be very odd if the null were true". For Larkfield, the area above 2.00 under a t-curve with 35 degrees of freedom is 0.0267.' },
      { list: [
        '**One-tailed p-value:** 0.0267. It is below 0.05, so reject.',
        '**Two-tailed p-value:** both tails count, so it doubles to 0.0533 (from the unrounded 0.02665). It is above 0.05, so do not reject.'
      ] },
      { p: 'The p-value tells you more than a yes or no. It shows that the two-tailed result is significant at 10% but not at 5%, without looking up another critical value. That is why software prints p-values.' },
      { trap: 'A p-value of 0.053 does not mean that there is a 5.3% chance that the null is true. It is a statement about the data, given the null. Nor is a small p-value a measure of how large or valuable the effect is.' },
      { key: 'Reject when the statistic is beyond the critical value, when the claimed value is outside the interval, or when the p-value is below `α`: all three give the same answer.' }
    ] },

    { id: 'one-mean-tail', h: 'One more test of a mean, with one tail', los: [4], blocks: [
      { p: 'The mean test is the most common one in the exam, so here is a second case, this time with a claim that is not zero. Lenders ask this kind of question every day: does the borrower’s story match its records?' },
      { worked: { title: 'Worked example: do customers really pay in 45 days?', setup: 'Bluefinch Logistics tells its bank that its customers pay within 45 days on average. The bank suspects that they are slower. A random sample of 49 invoices has a mean of 47.1 days and a standard deviation of 7 days. Test at 5%, then at 1%.',
        steps: [
          'Hypotheses: the bank’s suspicion goes in the alternative. `H₀: μ ≤ 45` against `H_a: μ > 45`',
          'Statistic: t, because the variance is unknown. Degrees of freedom: `49 − 1 = 48`',
          'Decision rule: 5% in the upper tail gives a critical value of 1.677',
          'Standard error: `7 ÷ √49 = 7 ÷ 7 = 1.00` day',
          'Statistic: `t = (47.1 − 45) ÷ 1.00 = **2.10**`',
          'At 5%: 2.10 is above 1.677, so **reject** the null',
          'At 1%: the critical value is 2.407. Since 2.10 is below it, **do not reject**'
        ],
        answer: 'At 5% there is evidence that customers take longer than 45 days. At 1% there is not. The p-value, about 0.021, says both things at once: it is below 0.05 and above 0.01.' } },
      { p: 'Notice where the suspicion went. The burden of proof sits with whoever wants to overturn the claim, so the thing to be shown is the alternative. Notice too that a sample mean of 44 days would have needed no calculation at all: it does not even lean towards the alternative, so the answer is "do not reject" straight away.' },
      { key: 'Put what you want to show in the alternative, divide the gap by the standard error, and compare with the critical value for the correct tail.' }
    ] },

    { id: 'difference-in-means', h: 'Comparing two means from independent samples', los: [4], blocks: [
      { p: 'Many questions compare two groups. Do cheap funds beat expensive ones? Do shares with low valuations beat those with high ones? If the two samples have nothing to do with each other, meaning that which funds are in one tells you nothing about the other, they are **independent**, and we test the difference between their means.' },
      { p: 'We assume that both populations are roughly normal and have unknown but **equal variances**. If the variances are the same, both samples are evidence about one number, so we blend them into a **pooled** estimate, giving the larger sample more weight.' },
      { formula: 's_p² = ((n₁ − 1) × s₁² + (n₂ − 1) × s₂²) ÷ (n₁ + n₂ − 2)', name: 'Pooled variance', vars: [['s_p²', 'pooled estimate of the common variance'], ['s₁², s₂²', 'the two sample variances'], ['n₁, n₂', 'the two sample sizes']], where: 'It is a weighted average, so it must lie between the two sample variances.' },
      { formula: 't = ((m₁ − m₂) − (μ₁ − μ₂)) ÷ √(s_p² ÷ n₁ + s_p² ÷ n₂)', name: 'Test of a difference in means, independent samples', vars: [['m₁, m₂', 'the two sample means'], ['μ₁ − μ₂', 'the difference claimed by the null, usually 0'], ['s_p²', 'pooled variance']], where: 'Degrees of freedom: `n₁ + n₂ − 2`, because two means have been estimated.' },
      { worked: { title: 'Worked example: low-fee against high-fee funds', setup: 'Last year 25 low-fee funds returned 6.8% on average, with a standard deviation of 3.0%. A separate group of 17 high-fee funds returned 5.0%, with a standard deviation of 3.4%. Is the difference in mean returns significant at 5%?',
        steps: [
          'Hypotheses: `H₀: μ₁ − μ₂ = 0` against `H_a: μ₁ − μ₂ ≠ 0`',
          'Degrees of freedom: `25 + 17 − 2 = 40`. Two-tailed 5% critical values: `±2.021`',
          'Variances: `3.0² = 9.00` and `3.4² = 11.56`',
          'Pooled variance: `(24 × 9.00 + 16 × 11.56) ÷ 40 = (216.00 + 184.96) ÷ 40 = 10.024`',
          'Inside the root: `10.024 ÷ 25 + 10.024 ÷ 17 = 0.40096 + 0.58965 = 0.99061`',
          'Standard error of the difference: `√0.99061 = 0.9953`',
          'Statistic: `t = (6.8 − 5.0) ÷ 0.9953 = **1.81**`',
          'Decide: 1.81 is inside `±2.021`, so **do not reject**'
        ],
        answer: 'A gap of 1.8 percentage points looks large, but funds vary so much that chance could produce it. At the 10% level the critical value is 1.684 and we would reject, so the evidence is suggestive and no more.' } },
      { trap: 'Pool the **variances**, not the standard deviations. And use `n₁ + n₂ − 2` degrees of freedom, not `n₁ + n₂ − 1`. Both slips are built into wrong answers.' },
      { p: 'What if the variances are clearly unequal? Then pooling makes no sense. An approximate t-test keeps the two variances separate, with `√(s₁² ÷ n₁ + s₂² ÷ n₂)` as the standard error and an adjusted number of degrees of freedom. You need to know that it exists. The test for equal variances comes shortly.' },
      { key: 'Independent samples with equal variances: pool the variances, divide the difference by its standard error, and use `n₁ + n₂ − 2` degrees of freedom.' }
    ] },

    { id: 'paired-comparisons', h: 'Paired comparisons: when the samples are linked', los: [4], blocks: [
      { p: 'Suppose that you test a diet by weighing ten people before and after. The two sets of weights are not independent, because they come from the same people. Someone heavy before is still fairly heavy after. The sensible thing is to look at each person’s **change**, and forget the levels.' },
      { p: 'That is a **paired comparisons test**. In finance, pairs arise when the same companies are measured before and after an event, or when two funds are measured in the same months, so that both feel the same markets. Take the difference within each pair, and you are back to a test of one mean.' },
      { formula: 't = (m_d − μ_d0) ÷ (s_d ÷ √n), with df = n − 1', tex: 't = \\frac{\\bar{d} - \\mu_{d0}}{s_d/\\sqrt{n}}, \\quad df = n - 1', name: 'Paired comparisons test', vars: [['m_d', 'average of the differences, shown on the card as d-bar'], ['μ_d0', 'average difference claimed by the null, usually 0'], ['s_d', 'standard deviation of the differences'], ['n', 'number of pairs, not number of observations']] },
      { p: 'Eight shares have just joined a large index. Being in an index should make a share easier to trade, which would narrow its **bid-ask spread**, the gap between the buying and selling price. The table gives each spread in basis points (hundredths of a percent).' },
      { table: { caption: 'Bid-ask spreads before and after joining the index (basis points)', head: ['Share', 'Before', 'After', 'Difference d', 'Deviation from 3', 'Squared'], rows: [
        ['A', '24', '20', '4', '1', '1'],
        ['B', '31', '29', '2', '−1', '1'],
        ['C', '18', '17', '1', '−2', '4'],
        ['D', '40', '33', '7', '4', '16'],
        ['E', '27', '28', '−1', '−4', '16'],
        ['F', '22', '19', '3', '0', '0'],
        ['G', '35', '30', '5', '2', '4'],
        ['H', '29', '26', '3', '0', '0'],
        ['Total', '226', '202', '24', '0', '42']
      ] } },
      { worked: { title: 'Worked example: did spreads change?', setup: 'Test at 5% whether the mean difference is zero.',
        steps: [
          'Hypotheses: `H₀: μ_d = 0` against `H_a: μ_d ≠ 0`',
          'Degrees of freedom: `8 − 1 = 7`. Two-tailed 5% critical values: `±2.365`',
          'Mean difference: `24 ÷ 8 = 3.00` basis points',
          'Variance of the differences: `42 ÷ 7 = 6.00`, so `s_d = √6 = 2.449`',
          'Standard error: `2.449 ÷ √8 = 0.866`',
          'Statistic: `t = 3.00 ÷ 0.866 = **3.46**`',
          'Decide: 3.46 is above 2.365, so **reject** the null'
        ],
        answer: 'Spreads narrowed by 3 basis points on average, and that is statistically significant at 5%. At 1% the critical value is 3.499, so we would just fail to reject.' } },
      { p: 'See what happens if you ignore the pairing and treat the columns as independent samples. The means are 28.25 and 25.25, the same gap of 3. But each column is full of differences between shares, which have nothing to do with the index, and the statistic drops to only 0.92. Pairing removes that noise.' },
      { trap: 'Before calculating, ask whether the samples are linked. Same companies, same months or same people means paired: a mean of differences. Different members in each group means independent: a difference of means. The names sound alike, and the exam relies on that.' },
      { key: 'For linked samples, take the difference within each pair and run a one-mean t-test on the differences with `n − 1` degrees of freedom, where n counts pairs.' }
    ] },

    { id: 'variance-tests', h: 'Testing one variance and comparing two', los: [4], blocks: [
      { p: 'Risk is a claim too. A fund may promise that its volatility stays below a limit, or a regulator may ask whether a new rule calmed a market. Those are questions about variances, and they need different distributions, because a variance can never be negative.' },
      { h3: 'One variance: the chi-square test' },
      { formula: 'χ² = (n − 1) × s² ÷ σ₀²', name: 'Test of a single variance', vars: [['χ²', 'chi-square statistic with n − 1 degrees of freedom'], ['s²', 'sample variance'], ['σ₀²', 'variance claimed by the null']], where: 'The population must be normal. If the null is exactly right, the statistic should be close to `n − 1`.' },
      { p: 'The **chi-square distribution** starts at zero and has a long right tail, so it is not symmetrical. There is one curve for each number of degrees of freedom. For a two-tailed test you must look up two separate critical values, since the lower one is not simply the upper one with a minus sign.' },
      { worked: { title: 'Worked example: has the fund broken its risk limit?', setup: 'A fund promises a monthly standard deviation of no more than 4%. Over 25 months the sample standard deviation is 4.8%. Is there evidence at 5% that the true figure is above 4%?',
        steps: [
          'Square the limit, because the test is about variances: `4² = 16`',
          'Hypotheses: `H₀: σ² ≤ 16` against `H_a: σ² > 16`',
          'Degrees of freedom: `25 − 1 = 24`. Upper 5% critical value: 36.415',
          'Sample variance: `4.8² = 23.04`',
          'Statistic: `χ² = 24 × 23.04 ÷ 16 = **34.56**`',
          'Decide: 34.56 is below 36.415, so **do not reject**'
        ],
        answer: 'A sample figure of 4.8% is not enough to show that the promise was broken, given only 25 months. At 10% the critical value is 33.196 and we would reject.' } },
      { p: 'For a two-tailed test at 5% with the same 24 degrees of freedom, you would reject below 12.401 or above 39.364. The two values are not the same distance from 24, which shows the skew.' },
      { h3: 'Two variances: the F-test' },
      { formula: 'F = s₁² ÷ s₂²', name: 'Test of equal variances', vars: [['s₁²', 'sample variance on top, with `n₁ − 1` degrees of freedom'], ['s₂²', 'sample variance below, with `n₂ − 1` degrees of freedom']], where: 'Both populations must be normal and the samples independent. If the variances are equal, F should be near 1.' },
      { p: 'By convention we put the **larger** sample variance on top. F is then at least 1, and only the upper critical value matters. The F-distribution also starts at zero and leans right. It has two degrees of freedom, and the numerator’s comes first when you read the table.' },
      { worked: { title: 'Worked example: did a new rule calm the market?', setup: 'In the 31 weeks before a trading rule changed, weekly returns had a standard deviation of 3.2%. In the 31 weeks after, it was 2.0%. Test at 5% whether the variance was higher before the change.',
        steps: [
          'Hypotheses: `H₀: σ₁² ≤ σ₂²` against `H_a: σ₁² > σ₂²`, where 1 is "before"',
          'Degrees of freedom: 30 and 30. Upper 5% critical value: 1.84',
          'Variances: `3.2² = 10.24` and `2.0² = 4.00`',
          'Statistic: `F = 10.24 ÷ 4.00 = **2.56**`',
          'Decide: 2.56 is above 1.84, so **reject** the null'
        ],
        answer: 'The variance was significantly higher before the rule. Had the question asked whether the variances were **different**, the upper critical value would be 2.07, with 2.5% in that tail, and we would still reject.' } },
      { p: 'The F-test also answers the question we left open. For the fee study, `F = 11.56 ÷ 9.00 = 1.28`. With 16 and 24 degrees of freedom, the two-tailed 5% critical value is 2.41. We cannot reject equal variances, so pooling was reasonable.' },
      { trap: 'Questions quote standard deviations and hope that you forget to square them. `3.2 ÷ 2.0 = 1.60` is not the F-statistic. In a two-tailed F-test at 5%, look up the 2.5% table, even though you only check the upper tail.' },
      { tip: 'Match the parameter to the distribution: means use t (or z), one variance uses chi-square, two variances use F. Both variance tests are sensitive to non-normal data, unlike the test of a mean with a large sample.' },
      { key: 'One variance: `χ² = (n − 1) × s² ÷ σ₀²`; two variances: F, with the larger on top; both need normal populations and squared standard deviations.' }
    ] },

    { id: 'multiple-tests', h: 'Testing many ideas: the multiple testing problem', los: [4], blocks: [
      { p: 'Toss a coin ten times and getting ten heads is astonishing. Ask two thousand people to do it and somebody probably will. If you interview only that person, you will write a very silly article. Testing many trading strategies and reporting the best one is the same mistake.' },
      { p: 'At a 5% level, each test of a true null has a 5% chance of a false alarm. Run many tests and false alarms are almost certain. If the tests are independent and every null is true, the chance of at least one is found from its opposite, the chance of none.' },
      { formula: 'P(at least one false alarm) = 1 − (1 − α)^k', name: 'False alarms across many independent tests', vars: [['α', 'significance level of each test'], ['k', 'number of tests, with every null true']] },
      { p: 'With 10 tests it is `1 − 0.95^10 = 40.1%`. With 20 tests it is `1 − 0.95^20 = 64.2%`. So a researcher who tries 20 useless signals will more often than not find one that looks "significant at 5%". This is the **multiple testing problem**, and searching data until something turns up is called **data snooping**.' },
      { p: 'One remedy accepts that some false alarms will occur and controls their share. The **false discovery rate** is the expected proportion of rejected nulls that were actually true. The **Benjamini-Hochberg** method keeps it at a chosen level by giving each p-value its own, stricter hurdle.' },
      { formula: 'Hurdle for rank i = α × i ÷ k', name: 'Benjamini-Hochberg adjusted hurdle', vars: [['i', 'rank of the p-value, from 1 for the smallest'], ['k', 'number of tests'], ['α', 'chosen level']], where: 'Find the highest rank whose p-value is at or below its hurdle. Reject the null for that test and for every test ranked above it.' },
      { worked: { title: 'Worked example: ten signals, one honest answer', setup: 'You test ten stock-picking signals at 5%. Six p-values fall below 0.05: 0.003, 0.008, 0.012, 0.028, 0.041 and 0.049. The other four are all above 0.10. How many signals survive the adjustment?',
        steps: [
          'Rank 1: hurdle `0.05 × 1 ÷ 10 = 0.005`. The p-value 0.003 is below it: passes',
          'Rank 2: hurdle 0.010. The p-value 0.008 passes',
          'Rank 3: hurdle 0.015. The p-value 0.012 passes',
          'Rank 4: hurdle 0.020. The p-value 0.028 fails',
          'Rank 5: hurdle 0.025. The p-value 0.041 fails',
          'Rank 6: hurdle 0.030. The p-value 0.049 fails',
          'Ranks 7 to 10: hurdles 0.035 to 0.050, and every p-value is above 0.10, so all fail',
          'The highest rank that passes is 3, so reject three nulls'
        ],
        answer: 'Six signals looked significant one at a time. After allowing for ten attempts, only **three** do.' } },
      { p: 'The strictest approach (Bonferroni) uses the rank 1 hurdle, 0.005, for all ten tests. Only one signal would survive. It makes false alarms rare but throws away real discoveries: lower Type I risk, higher Type II risk, exactly as we saw earlier.' },
      { trap: 'When a report shows one brilliant strategy, ask how many were tried. A p-value of 0.03 from a single planned test is evidence. The same p-value as the best of 50 attempts is not.' },
      { key: 'Run enough tests at 5% and some will look significant by luck; raise the bar by ranking the p-values and comparing each with `α × i ÷ k`.' }
    ] },

    { id: 'statistical-vs-economic', h: 'Statistically significant is not the same as worth doing', los: [4], blocks: [
      { p: 'A bathroom scale that is accurate to a gram can prove that you lost two grams. The result is real and it does not matter. **Statistical significance** says that an effect is unlikely to be luck. **Economic significance** says that it is large enough to act on after costs, taxes and risk.' },
      { p: 'The two part company because the standard error shrinks as n grows. With enough data, even a tiny effect gets a large test statistic. Modern trading data has thousands or millions of rows, so nearly everything is "significant".' },
      { worked: { title: 'Worked example: significant and useless', setup: 'A trading rule earned an average of 0.06% per trade before costs over 1,600 trades, with a standard deviation of 0.80%. Each trade costs 0.10%. Is the rule significant, and is it worth using?',
        steps: [
          'Standard error: `0.80% ÷ √1,600 = 0.80% ÷ 40 = 0.02%`',
          'Test statistic against zero: `0.06 ÷ 0.02 = **3.00**`',
          'The 1% two-tailed critical value is about 2.58, so the result is highly significant',
          'Average profit after costs: `0.06% − 0.10% = **−0.04%**` per trade'
        ],
        answer: 'The pattern is almost certainly real, and trading it would lose money on every average trade.' } },
      { list: [
        '**Transaction costs:** commissions, bid-ask spreads and the price impact of your own orders.',
        '**Taxes:** frequent trading may turn long-term gains into heavily taxed short-term ones.',
        '**Risk:** a small average gain may come with rare, severe losses.',
        '**Staying power:** a pattern found in past data may fade once others trade on it.'
      ] },
      { p: 'It works the other way as well. Larkfield’s average of 0.40% a month is about 4.8% a year, which would be valuable if it were true. The two-tailed test could not confirm it with 36 months. That is economically interesting but statistically unproven, and the sensible response is more data, not a shrug.' },
      { tip: 'If the exam gives you a significant result plus trading costs, the question is almost always about economic significance. Subtract the costs before you recommend anything.' },
      { key: 'Statistical significance says the effect is probably real; economic significance says it is big enough to pay after costs, taxes and risk. You need both.' }
    ] },

    { id: 'parametric-nonparametric', h: 'Parametric and non-parametric tests', los: [5], blocks: [
      { p: 'Every test so far was about a parameter (a mean or a variance) and leaned on an assumption about the distribution. These are **parametric tests**. A **non-parametric test** either is not about a parameter at all, or makes very few assumptions about the population.' },
      { p: 'Most non-parametric tests share one trick. They throw away the actual values and keep the **ranks**: first, second, third. Ranks do not care whether the largest value is 10 or 10,000, so a single wild observation cannot wreck the result.' },
      { eg: 'Nine people in a café earn ordinary wages and a billionaire walks in. The mean income is now absurd. The billionaire’s rank is just "tenth", so any method based on ranks hardly notices.' },
      { h3: 'When to choose a non-parametric test' },
      { list: [
        '**The assumptions fail.** The sample is small and the population is clearly not normal, so a t-test has nothing to stand on.',
        '**There are outliers.** Extreme values distort a mean. A test about the median is safer.',
        '**The data are ranks or categories.** Analysts’ rankings, credit ratings and star ratings have an order but no true distances.',
        '**The question is not about a parameter.** For example, "is this series random?" or "are these two classifications related?"'
      ] },
      { table: { caption: 'Parametric tests and their non-parametric partners', head: ['Question', 'Parametric', 'Non-parametric'], rows: [
        ['One mean', 't-test or z-test', 'Wilcoxon signed-rank test'],
        ['Difference between independent groups', 'Pooled or approximate t-test', 'Mann-Whitney U test (Wilcoxon rank sum)'],
        ['Paired comparisons', 't-test on the differences', 'Wilcoxon signed-rank test or sign test'],
        ['Correlation', 'Pearson t-test', 'Spearman rank correlation test'],
        ['Relationship between categories', 'None', 'Chi-square test of independence']
      ] } },
      { p: 'Why not use non-parametric tests all the time, if they are so easy-going? Because they pay for it in **power**. Turning returns into ranks throws information away. When the parametric assumptions do hold, the parametric test is more likely to find a real effect with the same data, so it is preferred.' },
      { p: 'In practice analysts often report both. If the t-test and the rank test agree, the conclusion is sturdy. If they disagree, a few extreme observations or a badly broken assumption are probably driving the parametric result, and it pays to look at the data.' },
      { trap: 'A large sample from a non-normal population does not force you into a non-parametric test of the mean. The central limit theorem rescues the t-test. It is **small and non-normal** that points to the non-parametric choice.' },
      { key: 'Use parametric tests when their assumptions hold, because they have more power; use non-parametric ones for small non-normal samples, outliers, ranks, or questions that are not about a parameter.' }
    ] },

    { id: 'correlation-tests', h: 'Testing a correlation: Pearson and Spearman', los: [6], blocks: [
      { p: 'Do two things move together, or did they just happen to in this sample? The **correlation coefficient** r runs from −1 to +1 and measures how closely two variables follow a straight line. Any two random series will show some correlation by luck, so we test whether the population correlation `ρ` could be zero.' },
      { h3: 'Pearson correlation: the parametric test' },
      { formula: 'r = s_XY ÷ (s_X × s_Y)', name: 'Pearson correlation', vars: [['s_XY', 'sample covariance of X and Y'], ['s_X, s_Y', 'sample standard deviations of X and Y']], where: 'The later chapter on portfolio return and risk works through covariance in detail.' },
      { formula: 't = r × √(n − 2) ÷ √(1 − r²)', name: 'Test of a correlation', vars: [['r', 'sample correlation'], ['n', 'number of pairs']], where: 'Degrees of freedom: `n − 2`. The null is `H₀: ρ = 0`. Both variables should be normally distributed.' },
      { worked: { title: 'Worked example: oil and an airline', setup: 'Over 27 months the correlation between oil price changes and an airline’s costs is 0.42. Is it different from zero at 5%?',
        steps: [
          'Hypotheses: `H₀: ρ = 0` against `H_a: ρ ≠ 0`',
          'Degrees of freedom: `27 − 2 = 25`. Critical values: `±2.060`',
          'Top: `0.42 × √25 = 0.42 × 5 = 2.10`',
          'Bottom: `√(1 − 0.42²) = √0.8236 = 0.9075`',
          'Statistic: `t = 2.10 ÷ 0.9075 = **2.31**`',
          'Decide: 2.31 is above 2.060, so **reject**. The correlation is significant'
        ],
        answer: 'With only 12 months, the same 0.42 would give `t = 0.42 × √10 ÷ 0.9075 = 1.46` against a critical value of 2.228, and we could not reject. A correlation means nothing until you know the sample size.' } },
      { trap: 'Here the degrees of freedom are `n − 2`, not `n − 1`. Two quantities are estimated, one mean for each variable. And a significant correlation is never proof that one variable causes the other.' },
      { h3: 'Spearman rank correlation: the non-parametric test' },
      { p: 'If the variables are far from normal, or have outliers, we correlate their **ranks** instead. The **Spearman rank correlation** `r_S` is simply the Pearson correlation of the ranks, and without ties it has a shortcut that needs only the differences between ranks.' },
      { formula: 'r_S = 1 − (6 × Σ_(i=1)^n d_i²) ÷ (n × (n² − 1))', name: 'Spearman rank correlation', vars: [['d_i', 'difference between the two ranks of observation i'], ['n', 'number of pairs']], where: 'Tied values share the average of the ranks they cover: two values tied for ranks 3 and 4 both get 3.5.' },
      { p: 'Do funds that charge more perform better? The table shows ten funds, each with its annual fee and its excess return after fees. For each variable, rank 1 goes to the largest value. Then take the difference between the two ranks and square it.' },
      { table: { caption: 'Ranking ten funds by fee and by excess return', head: ['Fund', 'Fee (%)', 'Excess return (%)', 'Fee rank', 'Return rank', 'd', 'd squared'], rows: [
        ['1', '0.40', '1.2', '10', '3', '7', '49'],
        ['2', '0.55', '1.8', '9', '2', '7', '49'],
        ['3', '0.65', '0.3', '8', '6', '2', '4'],
        ['4', '0.80', '2.4', '7', '1', '6', '36'],
        ['5', '0.95', '0.7', '6', '5', '1', '1'],
        ['6', '1.10', '−0.4', '5', '8', '−3', '9'],
        ['7', '1.25', '0.9', '4', '4', '0', '0'],
        ['8', '1.40', '−1.6', '3', '10', '−7', '49'],
        ['9', '1.60', '−0.1', '2', '7', '−5', '25'],
        ['10', '1.90', '−1.1', '1', '9', '−8', '64'],
        ['Total', '', '', '', '', '0', '286']
      ] } },
      { worked: { title: 'Worked example: Spearman by hand', setup: 'Use the ten funds. Test at 5% whether the rank correlation between fee and excess return is zero.',
        steps: [
          'Check: the differences d add to 0, as they always should',
          'Sum of squared differences: 286',
          'Top of the fraction: `6 × 286 = 1,716`',
          'Bottom of the fraction: `10 × (10² − 1) = 10 × 99 = 990`',
          '`r_S = 1 − 1,716 ÷ 990 = 1 − 1.7333 = **−0.733**`',
          'Statistic, same form as Pearson: `t = −0.7333 × √8 ÷ √(1 − 0.5378) = −2.0742 ÷ 0.6799 = **−3.05**`',
          'Degrees of freedom `10 − 2 = 8`, critical values `±2.306`. Since −3.05 is below −2.306, **reject**'
        ],
        answer: 'Higher fees go with worse results after fees in this sample, and the link is unlikely to be luck.' } },
      { p: 'One caution on the last step. The t-statistic for `r_S` is an approximation that is good for larger samples, above roughly 30. For a small sample you should compare `r_S` directly with a table made for it. For `n = 10` at 5% with two tails that table gives 0.648, and 0.733 is beyond it, so the verdict stands.' },
      { tip: 'Rank both variables in the same direction, both from largest to smallest or both from smallest to largest. If you mix them, the sign of `r_S` flips.' },
      { key: 'Test a correlation with `t = r × √(n − 2) ÷ √(1 − r²)` and `n − 2` degrees of freedom; when normality fails or outliers rule, use Spearman’s correlation of the ranks.' }
    ] },

    { id: 'independence-tests', h: 'Testing independence in a contingency table', los: [6], blocks: [
      { p: 'Correlation needs numbers, or at least ranks. Some data are only labels: sector, country, rated or unrated, defaulted or not. To ask whether two sets of labels are related, count how many cases fall into each combination and lay the counts out in a **contingency table**, also called a two-way table.' },
      { p: 'A stewardship team sorts 200 companies by the quality of their governance and by whether they cut their dividend in the last recession. If the two are unrelated, companies with weak governance should have cut about as often as everyone else.' },
      { table: { caption: 'Observed counts: governance rating and dividend cuts', head: ['Governance', 'Cut the dividend', 'Did not cut', 'Row total'], rows: [
        ['Strong', '6', '54', '60'],
        ['Average', '14', '66', '80'],
        ['Weak', '20', '40', '60'],
        ['Column total', '40', '160', '200']
      ] } },
      { h3: 'What the table would look like with no relationship' },
      { p: 'Overall, 40 of 200 companies cut their dividend, which is 20%. If governance made no difference, 20% of each group should have cut: 12 of the 60 strong ones, 16 of the 80 average ones and 12 of the 60 weak ones. Those are the **expected frequencies**, and there is a formula that gives them directly.' },
      { formula: 'E_(ij) = (Row total × Column total) ÷ Overall total', tex: 'E_{ij} = \\frac{\\text{Row } i \\text{ total} \\times \\text{Column } j \\text{ total}}{\\text{Overall total}}', name: 'Expected frequency in a cell', vars: [['E_(ij)', 'expected count in row i and column j if the two labels are independent']] },
      { formula: 'χ² = Σ (O_(ij) − E_(ij))² ÷ E_(ij)', tex: '\\chi^2 = \\sum_{i,j} \\frac{(O_{ij} - E_{ij})^2}{E_{ij}}', name: 'Chi-square test of independence', vars: [['O_(ij)', 'observed count in the cell'], ['E_(ij)', 'expected count in the cell']], where: 'Add over every cell. Degrees of freedom: `(r − 1) × (c − 1)`, where r is the number of rows and c the number of columns, leaving out the totals.' },
      { p: 'The statistic measures the total mismatch between what we saw and what independence predicts. Squaring stops positive and negative gaps from cancelling. Dividing by the expected count keeps things fair: missing by 8 matters more when you expected 12 than when you expected 48.' },
      { worked: { title: 'Worked example: are governance and dividend cuts related?', setup: '`H₀`: governance rating and dividend cuts are independent. `H_a`: they are not. Test at 5%.',
        steps: [
          'Expected, strong and cut: `60 × 40 ÷ 200 = 12`. Strong and no cut: `60 × 160 ÷ 200 = 48`',
          'Expected, average and cut: `80 × 40 ÷ 200 = 16`. Average and no cut: `80 × 160 ÷ 200 = 64`',
          'Expected, weak: the same as strong, 12 and 48',
          'Strong: `(6 − 12)² ÷ 12 + (54 − 48)² ÷ 48 = 3.0000 + 0.7500`',
          'Average: `(14 − 16)² ÷ 16 + (66 − 64)² ÷ 64 = 0.2500 + 0.0625`',
          'Weak: `(20 − 12)² ÷ 12 + (40 − 48)² ÷ 48 = 5.3333 + 1.3333`',
          'Total: `χ² = **10.73**`',
          'Degrees of freedom: `(3 − 1) × (2 − 1) = 2`. Upper 5% critical value: 5.991',
          'Decide: 10.73 is above 5.991, so **reject** independence'
        ],
        answer: 'Governance and dividend cuts are related in this population. The result even holds at 1%, where the critical value is 9.210.' } },
      { p: 'Rejecting tells you that a link exists, not where it is. For that, look at the **standardised residual** of each cell, `(O − E) ÷ √E`. For weak companies that cut it is `(20 − 12) ÷ √12 = 2.31`, the largest in the table. For strong ones it is `(6 − 12) ÷ √12 = −1.73`. Weak companies cut far more often than independence would predict.' },
      { trap: 'This test always has **one tail, on the right**. Only a large statistic counts against independence, because a small one means that the observed and expected counts agree. Do not halve the significance level.' },
      { trap: 'Degrees of freedom come from the table’s shape, not from the number of companies. Three rows and two columns give 2, whether you studied 200 companies or 2,000.' },
      { key: 'Expected count = row total × column total ÷ overall total; add `(O − E)² ÷ E` over all cells and compare with chi-square on `(r − 1) × (c − 1)` degrees of freedom, upper tail only.' }
    ] },

    { id: 'choosing-a-test', h: 'Choosing the right test', los: [3, 4, 5, 6], blocks: [
      { p: 'By now the arithmetic is the easy part. The skill the exam rewards is reading a short story and naming the right test. Ask three questions in order. What is the question about: a mean, a variance, a correlation or categories? How many samples are there, and are they linked? Do the assumptions hold?' },
      { table: { caption: 'The whole chapter on one page', head: ['Question about', 'Test statistic', 'Distribution', 'Degrees of freedom'], rows: [
        ['One mean, variance unknown', '`t = (m − μ₀) ÷ (s ÷ √n)`', 't', '`n − 1`'],
        ['One mean, variance known', '`z = (m − μ₀) ÷ (σ ÷ √n)`', 'Normal', 'None'],
        ['Two means, independent', '`t = (m₁ − m₂) ÷ √(s_p² ÷ n₁ + s_p² ÷ n₂)`', 't', '`n₁ + n₂ − 2`'],
        ['Paired differences', '`t = m_d ÷ (s_d ÷ √n)`', 't', '`n − 1` (pairs)'],
        ['One variance', '`(n − 1) × s² ÷ σ₀²`', 'Chi-square', '`n − 1`'],
        ['Two variances', '`s₁² ÷ s₂²`', 'F', '`n₁ − 1` and `n₂ − 1`'],
        ['Correlation', '`r × √(n − 2) ÷ √(1 − r²)`', 't', '`n − 2`'],
        ['Independence of categories', '`Σ (O − E)² ÷ E`', 'Chi-square', '`(r − 1) × (c − 1)`']
      ] } },
      { p: 'Two of the distributions, t and z, are symmetrical and centred on zero. The other two, chi-square and F, start at zero and lean to the right. If a statistic can never be negative, it belongs to the second pair.' },
      { eg: 'A story in one line: "The same 40 shares were measured in the month before and the month after a stock split. Did average volume change?" It is about a mean, there are two linked samples, and the direction is open. So: paired comparisons, t with 39 degrees of freedom, two tails.' },
      { tip: 'On the calculator, enter raw data in the statistics worksheet to get the mean and the sample standard deviation (the one labelled Sx, which divides by `n − 1`). Then divide Sx by the square root of n for the standard error. The key labelled σx divides by n and is the wrong one here.' },
      { key: 'Name the parameter, count the samples, check whether they are linked, and check the assumptions: those four steps pick the test for you.' }
    ] }
  ],
  recap: [
    'A statistic from a sample estimates an unknown population parameter, and the gap due to luck is sampling error.',
    'Stratified sampling draws from every subgroup; cluster sampling draws a few whole groups; convenience and judgemental sampling do not rely on chance and may mislead.',
    'The central limit theorem makes the mean of a large sample roughly normal, whatever the shape of the population.',
    'The standard error of the mean is `s ÷ √n`, so four times the data halves it.',
    'A confidence interval is the estimate plus or minus a reliability factor times the standard error; use t when the population variance is unknown.',
    'The bootstrap redraws with replacement and the jackknife leaves one out; both estimate standard errors without a formula.',
    'The null hypothesis holds the equals sign and is never accepted, only rejected or not rejected.',
    'The significance level is the chance of a Type I error; power is one minus the chance of a Type II error; only a bigger sample improves both.',
    'Reject when the p-value is below the significance level, which always agrees with the critical value and the matching confidence interval.',
    'Independent samples use pooled variances and `n₁ + n₂ − 2` degrees of freedom; linked samples use the differences and `n − 1`.',
    'One variance is tested with chi-square and two variances with F, after squaring any standard deviations.',
    'Many tests produce false discoveries, so rank the p-values and compare each with a stricter hurdle.',
    'A statistically significant result still has to beat costs, taxes and risk before it is worth acting on.',
    'Non-parametric tests, such as Spearman’s rank correlation and the chi-square test of independence, are for ranks, categories, outliers and small non-normal samples.'
  ],
  formulas: [
    ['Standard error of the mean', 'SE = s ÷ √n'],
    ['Confidence interval, σ known', 'm ± z_(α/2) × (σ ÷ √n)'],
    ['Confidence interval, σ unknown', 'm ± t_(α/2) × (s ÷ √n)'],
    ['Sample size for a margin of error E', 'n = (z_(α/2) × σ ÷ E)²'],
    ['Bootstrap standard error', 'SE_boot = √(Σ_(b=1)^B (θ_b − θ_avg)² ÷ (B − 1))'],
    ['Test of one mean (df = n − 1)', 't = (m − μ₀) ÷ (s ÷ √n)'],
    ['Pooled variance', 's_p² = ((n₁ − 1) × s₁² + (n₂ − 1) × s₂²) ÷ (n₁ + n₂ − 2)'],
    ['Difference in means (df = n₁ + n₂ − 2)', 't = (m₁ − m₂) ÷ √(s_p² ÷ n₁ + s_p² ÷ n₂)'],
    ['Paired comparisons (df = n − 1)', 't = m_d ÷ (s_d ÷ √n)'],
    ['One variance (df = n − 1)', 'χ² = (n − 1) × s² ÷ σ₀²'],
    ['Two variances', 'F = s₁² ÷ s₂²'],
    ['At least one false alarm in k tests', 'P = 1 − (1 − α)^k'],
    ['Benjamini-Hochberg hurdle', 'Hurdle = α × i ÷ k'],
    ['Test of a correlation (df = n − 2)', 't = r × √(n − 2) ÷ √(1 − r²)'],
    ['Spearman rank correlation', 'r_S = 1 − (6 × Σ d_i²) ÷ (n × (n² − 1))'],
    ['Expected frequency', 'E = (Row total × Column total) ÷ Overall total'],
    ['Test of independence (df = (r − 1)(c − 1))', 'χ² = Σ (O − E)² ÷ E']
  ],
  glossary: [
    ['Sampling error', 'The difference between a sample statistic and the population parameter, caused by the luck of the draw.'],
    ['Stratified random sampling', 'Dividing a population into differing subgroups and drawing a random sample from every one in proportion to its size.'],
    ['Cluster sampling', 'Dividing a population into groups that each resemble the whole and sampling only some of the groups.'],
    ['Judgemental sampling', 'Choosing sample members by an expert’s opinion instead of by chance.'],
    ['Sampling distribution', 'The distribution of a statistic across all possible samples of the same size.'],
    ['Central limit theorem', 'The result that the mean of a large random sample is approximately normal, whatever the population’s shape.'],
    ['Standard error', 'The standard deviation of a sample statistic, such as the mean.'],
    ['Confidence interval', 'A range built from a sample that contains the parameter with a stated degree of confidence.'],
    ['Degrees of freedom', 'The number of independent pieces of information left for estimating spread.'],
    ['Bootstrap', 'Drawing repeated samples with replacement from the observed sample to see how much a statistic varies.'],
    ['Jackknife', 'Recalculating a statistic with one observation left out each time.'],
    ['Null hypothesis', 'The claim presumed true until the evidence says otherwise; it contains the equals sign.'],
    ['Significance level', 'The probability of rejecting a null hypothesis that is true, chosen in advance.'],
    ['Type I error', 'Rejecting a true null hypothesis: a false alarm.'],
    ['Type II error', 'Failing to reject a false null hypothesis: a missed discovery.'],
    ['Power of a test', 'The probability of rejecting a null hypothesis that is false.'],
    ['Critical value', 'The border of the rejection region for a test statistic.'],
    ['p-value', 'The probability, if the null is true, of a result at least as extreme as the one observed.'],
    ['Pooled variance', 'A weighted average of two sample variances, used when the populations are assumed to have equal variances.'],
    ['Paired comparisons test', 'A test on the differences between linked observations.'],
    ['False discovery rate', 'The expected share of rejected null hypotheses that were actually true.'],
    ['Economic significance', 'Whether an effect is large enough to be worth acting on after costs, taxes and risk.'],
    ['Non-parametric test', 'A test that is not about a parameter or that makes few assumptions about the population.'],
    ['Spearman rank correlation', 'The correlation between the ranks of two variables.'],
    ['Contingency table', 'A table of counts for every combination of two sets of categories.']
  ],
  checks: [
    ['0.05*500', '25'],
    ['0.05*160', '8'],
    ['(500*3+300*4.2+160*7+40*4.5)/1000', '4.06%'],
    ['Math.sqrt((0+0+36)/3 - 4)', '2.828'],
    ['(4*0+4*9+1*36)/9 - 4', '4'],
    ['1.2/Math.sqrt(36)', '0.20%'],
    ['1.2/Math.sqrt(9)', '0.40'],
    ['1.2/Math.sqrt(144)', '0.10%'],
    ['1.96*12/8', '2.94'],
    ['52.4-1.96*12/8', '49.46'],
    ['52.4+1.96*12/8', '55.34'],
    ['2.576*12/8', '3.864'],
    ['(() => { let s = 0; const h = 0.001; for (let x = 1.96 + h / 2; x < 9; x += h) s += Math.exp(-x * x / 2) * h; return s / Math.sqrt(2 * Math.PI); })()', '0.025'],
    ['2*(() => { let s = 0; const h = 0.001; for (let x = 1.645 + h / 2; x < 9; x += h) s += Math.exp(-x * x / 2) * h; return s / Math.sqrt(2 * Math.PI); })()*100', '10%'],
    ['2*(() => { let s = 0; const h = 0.001; for (let x = 2.576 + h / 2; x < 9; x += h) s += Math.exp(-x * x / 2) * h; return s / Math.sqrt(2 * Math.PI); })()*100', '1%'],
    ['1.96*1.2/0.25', '9.408'],
    ['(1.96*1.2/0.25)**2', '88.51'],
    ['Math.ceil((1.96*1.2/0.25)**2)', '89'],
    ['(() => { const I = (a, b) => { let s = 0; const n = 20000, h = (b - a) / n; for (let i = 0; i < n; i++) s += Math.cos(a + (i + 0.5) * h) ** (35 - 1) * h; return s; }; return I(Math.atan(2.030 / Math.sqrt(35)), Math.PI / 2) / I(-Math.PI / 2, Math.PI / 2); })()', '0.025'],
    ['(() => { const I = (a, b) => { let s = 0; const n = 20000, h = (b - a) / n; for (let i = 0; i < n; i++) s += Math.cos(a + (i + 0.5) * h) ** (5 - 1) * h; return s; }; return I(Math.atan(2.571 / Math.sqrt(5)), Math.PI / 2) / I(-Math.PI / 2, Math.PI / 2); })()', '0.025'],
    ['2.03*1.2/6', '0.406%'],
    ['0.4-2.03*1.2/6', '−0.006%'],
    ['0.4+2.03*1.2/6', '0.806%'],
    ['0.4-1.96*0.2', '0.008%'],
    ['0.4+1.96*0.2', '0.792%'],
    ['(() => { const v = a => { const m = a.reduce((p, q) => p + q) / a.length; return a.reduce((p, q) => p + (q - m) ** 2, 0) / (a.length - 1); }; return Math.sqrt(v([4, 1.2, 2.8, 5, 2])); })()', '1.52%'],
    ['(4+4+7+2+3)/5', '4.0'],
    ['(-1+3+3+2-1)/5', '1.2'],
    ['(7+2+2+4-1)/5', '2.8'],
    ['(3+7+7+4+4)/5', '5.0'],
    ['(2-1+3+4+2)/5', '2.0'],
    ['(() => { const v = a => { const m = a.reduce((p, q) => p + q) / a.length; return a.reduce((p, q) => p + (q - m) ** 2, 0) / (a.length - 1); }; return Math.sqrt(4 * 4 / 5 * v([2, 4, 3, -1, 7].map(x => (15 - x) / 4))); })()', '1.304%'],
    ['(() => { const v = a => { const m = a.reduce((p, q) => p + q) / a.length; return a.reduce((p, q) => p + (q - m) ** 2, 0) / (a.length - 1); }; return v([2, 4, 3, -1, 7]); })()', '8.5'],
    ['(15-2)/4', '3.25'],
    ['(15-4)/4', '2.75'],
    ['1.645*0.2', '0.329%'],
    ['(1.645*0.2-0.5)/0.2', '−0.855'],
    ['(() => { let s = 0; const h = 0.001; for (let x = (1.645*0.2-0.5)/0.2 + h / 2; x < 9; x += h) s += Math.exp(-x * x / 2) * h; return s / Math.sqrt(2 * Math.PI); })()', '0.804'],
    ['100*(() => { let s = 0; const h = 0.001; for (let x = 1.645-2.5 + h / 2; x < 9; x += h) s += Math.exp(-x * x / 2) * h; return s / Math.sqrt(2 * Math.PI); })()', '80.4%'],
    ['100*(1-(() => { let s = 0; const h = 0.001; for (let x = 1.645-2.5 + h / 2; x < 9; x += h) s += Math.exp(-x * x / 2) * h; return s / Math.sqrt(2 * Math.PI); })())', '19.6%'],
    ['100*(() => { let s = 0; const h = 0.001; for (let x = 2.326-2.5 + h / 2; x < 9; x += h) s += Math.exp(-x * x / 2) * h; return s / Math.sqrt(2 * Math.PI); })()', '56.9%'],
    ['100*(() => { let s = 0; const h = 0.001; for (let x = 1.645-1.5 + h / 2; x < 9; x += h) s += Math.exp(-x * x / 2) * h; return s / Math.sqrt(2 * Math.PI); })()', '44.2%'],
    ['100*(() => { let s = 0; const h = 0.001; for (let x = 1.645-0.5/0.12 + h / 2; x < 9; x += h) s += Math.exp(-x * x / 2) * h; return s / Math.sqrt(2 * Math.PI); })()', '99.4%'],
    ['0.4/(1.2/6)', '2.00'],
    ['(() => { const I = (a, b) => { let s = 0; const n = 20000, h = (b - a) / n; for (let i = 0; i < n; i++) s += Math.cos(a + (i + 0.5) * h) ** (35 - 1) * h; return s; }; return I(Math.atan(2 / Math.sqrt(35)), Math.PI / 2) / I(-Math.PI / 2, Math.PI / 2); })()', '0.0267'],
    ['2*(() => { const I = (a, b) => { let s = 0; const n = 20000, h = (b - a) / n; for (let i = 0; i < n; i++) s += Math.cos(a + (i + 0.5) * h) ** (35 - 1) * h; return s; }; return I(Math.atan(2 / Math.sqrt(35)), Math.PI / 2) / I(-Math.PI / 2, Math.PI / 2); })()', '0.0533'],
    ['(47.1-45)/(7/Math.sqrt(49))', '2.10'],
    ['(() => { const I = (a, b) => { let s = 0; const n = 20000, h = (b - a) / n; for (let i = 0; i < n; i++) s += Math.cos(a + (i + 0.5) * h) ** (48 - 1) * h; return s; }; return I(Math.atan(2.1 / Math.sqrt(48)), Math.PI / 2) / I(-Math.PI / 2, Math.PI / 2); })()', '0.021'],
    ['(() => { const I = (a, b) => { let s = 0; const n = 20000, h = (b - a) / n; for (let i = 0; i < n; i++) s += Math.cos(a + (i + 0.5) * h) ** (48 - 1) * h; return s; }; return I(Math.atan(1.677 / Math.sqrt(48)), Math.PI / 2) / I(-Math.PI / 2, Math.PI / 2); })()', '0.05'],
    ['(() => { const I = (a, b) => { let s = 0; const n = 20000, h = (b - a) / n; for (let i = 0; i < n; i++) s += Math.cos(a + (i + 0.5) * h) ** (48 - 1) * h; return s; }; return I(Math.atan(2.407 / Math.sqrt(48)), Math.PI / 2) / I(-Math.PI / 2, Math.PI / 2); })()', '0.01'],
    ['(24*3**2+16*3.4**2)/40', '10.024'],
    ['Math.sqrt((24*3**2+16*3.4**2)/40*(1/25+1/17))', '0.9953'],
    ['1.8/Math.sqrt((24*3**2+16*3.4**2)/40*(1/25+1/17))', '1.81'],
    ['(() => { const I = (a, b) => { let s = 0; const n = 20000, h = (b - a) / n; for (let i = 0; i < n; i++) s += Math.cos(a + (i + 0.5) * h) ** (40 - 1) * h; return s; }; return I(Math.atan(2.021 / Math.sqrt(40)), Math.PI / 2) / I(-Math.PI / 2, Math.PI / 2); })()', '0.025'],
    ['[24,31,18,40,27,22,35,29].reduce((p, q) => p + q, 0) / [24,31,18,40,27,22,35,29].length - [20,29,17,33,28,19,30,26].reduce((p, q) => p + q, 0) / [20,29,17,33,28,19,30,26].length', '3.00'],
    ['[24,31,18,40,27,22,35,29].reduce((p, q) => p + q, 0) / [24,31,18,40,27,22,35,29].length', '28.25'],
    ['[20,29,17,33,28,19,30,26].reduce((p, q) => p + q, 0) / [20,29,17,33,28,19,30,26].length', '25.25'],
    ['(() => { const v = a => { const m = a.reduce((p, q) => p + q) / a.length; return a.reduce((p, q) => p + (q - m) ** 2, 0) / (a.length - 1); }; const b = [24,31,18,40,27,22,35,29], a = [20,29,17,33,28,19,30,26]; return v(b.map((x, i) => x - a[i])); })()', '6.00'],
    ['Math.sqrt(6/8)', '0.866'],
    ['(() => { const v = a => { const m = a.reduce((p, q) => p + q) / a.length; return a.reduce((p, q) => p + (q - m) ** 2, 0) / (a.length - 1); }; const b = [24,31,18,40,27,22,35,29], a = [20,29,17,33,28,19,30,26], d = b.map((x, i) => x - a[i]); return 3 / Math.sqrt(v(d) / 8); })()', '3.46'],
    ['(() => { const v = a => { const m = a.reduce((p, q) => p + q) / a.length; return a.reduce((p, q) => p + (q - m) ** 2, 0) / (a.length - 1); }; const b = [24,31,18,40,27,22,35,29], a = [20,29,17,33,28,19,30,26]; return 3 / Math.sqrt((v(a) + v(b)) / 2 * (2 / 8)); })()', '0.92'],
    ['(() => { const I = (a, b) => { let s = 0; const n = 20000, h = (b - a) / n; for (let i = 0; i < n; i++) s += Math.cos(a + (i + 0.5) * h) ** (7 - 1) * h; return s; }; return I(Math.atan(2.365 / Math.sqrt(7)), Math.PI / 2) / I(-Math.PI / 2, Math.PI / 2); })()', '0.025'],
    ['24*4.8**2/4**2', '34.56'],
    ['4.8**2', '23.04'],
    ['(3.2/2)**2', '2.56'],
    ['3.4**2/3**2', '1.28'],
    ['3.2**2', '10.24'],
    ['100*(1-0.95**10)', '40.1%'],
    ['100*(1-0.95**20)', '64.2%'],
    ['0.05/10', '0.005'],
    ['0.05*3/10', '0.015'],
    ['0.05*4/10', '0.020'],
    ['0.06/(0.8/Math.sqrt(1600))', '3.00'],
    ['0.06-0.1', '−0.04%'],
    ['0.4*12', '4.8%'],
    ['0.42*5/Math.sqrt(1-0.42**2)', '2.31'],
    ['0.42*Math.sqrt(10)/Math.sqrt(1-0.42**2)', '1.46'],
    ['Math.sqrt(1-0.42**2)', '0.9075'],
    ['49+49+4+36+1+9+0+49+25+64', '286'],
    ['1-6*286/990', '−0.733'],
    ['(() => { const f = [0.40,0.55,0.65,0.80,0.95,1.10,1.25,1.40,1.60,1.90], a = [1.2,1.8,0.3,2.4,0.7,-0.4,0.9,-1.6,-0.1,-1.1], k = v => v.map(x => 1 + v.filter(y => y > x).length), F = k(f), A = k(a); let u = 0; for (let i = 0; i < 10; i++) u += (F[i] - 5.5) * (A[i] - 5.5); return u / 82.5; })()', '−0.733'],
    ['(1-6*286/990)*Math.sqrt(8/(1-(1-6*286/990)**2))', '−3.05'],
    ['(1-6*286/990)*Math.sqrt(8)', '−2.0742'],
    ['Math.sqrt(1-(1-6*286/990)**2)', '0.6799'],
    ['(() => { const o = [[6, 54], [14, 66], [20, 40]], r = o.map(x => x[0] + x[1]), c = [40, 160]; let s = 0; o.forEach((x, i) => x.forEach((v, j) => { const e = r[i] * c[j] / 200; s += (v - e) ** 2 / e; })); return s; })()', '10.73'],
    ['80*160/200', '64'],
    ['8/Math.sqrt(12)', '2.31'],
    ['-6/Math.sqrt(12)', '−1.73'],
    ['64/12', '5.3333'],
    ['64/48', '1.3333'],
    ['Math.exp(-5.991/2)', '0.05'],
    ['Math.exp(-9.210/2)', '0.01']
  ]
});
