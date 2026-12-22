/* Level I Quantitative Methods, Learning Module 5: Statistical Characteristics of Asset Returns.
   Original teaching text written for this site. */
LESSON('r1-quant-05', {
  minutes: 90,
  why: 'A list of monthly returns is hard to judge by eye. This chapter teaches the handful of numbers that sum such a list up: where its centre is, how widely it spreads, whether it leans to one side, how often it surprises, and whether it moves with something else. Every later topic in risk and portfolio management uses them, so we work each one out by hand on the same ten monthly returns until you know what each number is really saying.',
  before: ['r1-quant-01'],
  outcomes: [
    'Calculate, interpret and evaluate measures of central tendency and location (mean, median, mode, trimmed and winsorised means, quantiles) and measures of dispersion (range, mean absolute deviation, variance, standard deviation)',
    'Describe, interpret and evaluate skewness and kurtosis, and say what each means for an investor',
    'Calculate, interpret and evaluate the covariance and correlation between two sets of returns, including their limits',
    'Calculate, interpret and evaluate semi-deviation (downside deviation) and the coefficient of variation'
  ],
  sections: [
    { id: 'data-and-mean', h: 'The ten returns we use all chapter, and their mean', los: [0], blocks: [
      { p: 'Suppose a friend asks, "How has your fund been doing?" You would not read out every monthly return. You would say something like "about 1% a month, but one month was awful". Without noticing, you gave a **statistic**: a number that sums up a set of data. This chapter makes that answer precise.' },
      { p: 'Our data are ten monthly returns on an invented fund, Alder Growth Fund. Later we compare it with a second invented fund, Birch Frontier Fund, over the same ten months.' },
      { table: { caption: 'Monthly returns in percent, the only data in this chapter', head: ['Month', 'Alder', 'Birch'], rows: [
        ['1', '3', '6'], ['2', '4', '0'], ['3', '−1', '5'], ['4', '2', '−1'], ['5', '3', '7'], ['6', '0', '−4'], ['7', '4', '9'], ['8', '−9', '−10'], ['9', '3', '3'], ['10', '1', '5']
      ] } },
      { h3: 'Population and sample' },
      { p: 'A **population** is every member of the group you care about. A **sample** is the part of it you actually have. Ten months of returns are a sample: the fund had other months before and will have more after. A number that describes a population is a **parameter**; the matching number worked out from a sample is a **sample statistic**, and we use it to estimate the parameter.' },
      { eg: 'You taste one spoonful of soup to judge the whole pot. The pot is the population, the spoonful is the sample, and "a bit salty" is the statistic. The spoonful is useful only because it says something about the pot.' },
      { h3: 'The arithmetic mean' },
      { p: 'A **measure of central tendency** says where the middle of the data is. The best known is the **arithmetic mean**, the everyday average: add up the observations and divide by how many there are.' },
      { formula: 'X_bar = Σ_(i=1)^n X_i ÷ n', tex: '\\bar{X} = \\frac{1}{n}\\sum_{i=1}^{n} X_i', name: 'Sample mean', vars: [['X with a bar', 'the sample mean'], ['X_i', 'observation number i, here the return in month i'], ['n', 'number of observations'], ['Sigma sign', 'add up the terms, from the first to the nth']] },
      { worked: { title: 'Worked example: the mean return of each fund', setup: 'Use the ten returns in the table.',
        steps: [
          'Add Alder’s returns: `3 + 4 − 1 + 2 + 3 + 0 + 4 − 9 + 3 + 1 = 10`',
          'Divide by the ten months: `10 ÷ 10 = **1%**` a month',
          'Add Birch’s returns: `6 + 0 + 5 − 1 + 7 − 4 + 9 − 10 + 3 + 5 = 20`',
          'Divide by the ten months: `20 ÷ 10 = **2%**` a month'
        ],
        answer: 'Alder earned 1% in an average month and Birch 2%. Keep both numbers: almost every later calculation starts from them.' } },
      { h3: 'What the mean is really doing' },
      { p: 'The mean is the balance point of the data. A **deviation** is the distance of an observation from the mean, with its sign. Deviations above the mean and deviations below it always cancel, so **the deviations from the mean add up to zero**. For Alder they are 2, 3, −2, 1, 2, −1, 3, −10, 2 and 0, and `2 + 3 − 2 + 1 + 2 − 1 + 3 − 10 + 2 + 0 = 0`.' },
      { eg: 'Picture a seesaw with ten equal weights placed at the ten returns. It balances only if the pivot sits at 1%. The single weight far out at −9% needs several weights on the other side to hold it up.' },
      { p: 'The mean has two strengths: it uses every observation, and it is easy to work with in later formulas. Its weakness is the other side of the same coin. Because it uses every observation at full size, one extreme value can drag it a long way. Take out month 8 and Alder’s nine other returns add up to 19, so their mean is `19 ÷ 9 = 2.11%`. One bad month out of ten halves the average.' },
      { p: 'This is the arithmetic mean, the right average for describing a typical single month. If you want the constant rate that turns your starting money into your ending money, you need the geometric mean, taught in Learning Module 1. It is never above the arithmetic mean, and the section on variance below shows what drives the gap.' },
      { tip: 'Check your deviations by adding them. If they do not sum to zero (apart from rounding), the mean or one of the subtractions is wrong, and everything built on them will be too.' },
      { key: 'The mean is the balance point of the data: it uses every observation, its deviations add up to zero, and one extreme value can pull it a long way.' }
    ] },

    { id: 'median-mode', h: 'The median and the mode', los: [0], blocks: [
      { p: 'Imagine nine people in a café earning ordinary salaries when a billionaire walks in. The average salary in the room shoots up, yet nobody’s pay has changed. For a question like "what does a typical person here earn?" you would rather line everyone up by salary and ask the person in the middle. That person’s salary is the **median**.' },
      { def: ['Median', 'The middle value once the observations are sorted from smallest to largest. Half the observations lie at or below it and half at or above it.'] },
      { p: 'Finding it takes two steps: sort, then pick the middle. If the number of observations n is odd, the median is the one in position `(n + 1) ÷ 2`. If n is even there are two middle values, in positions `n ÷ 2` and `(n + 2) ÷ 2`, and the median is their average.' },
      { table: { caption: 'The ten returns sorted from lowest to highest, in percent', head: ['Position', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], rows: [
        ['Alder', '−9', '−1', '0', '1', '2', '3', '3', '3', '4', '4'],
        ['Birch', '−10', '−4', '−1', '0', '3', '5', '5', '6', '7', '9']
      ] } },
      { worked: { title: 'Worked example: the median return of each fund', setup: 'There are ten observations, an even number, so average the 5th and 6th.',
        steps: [
          'Alder: the 5th value is 2 and the 6th is 3, so the median is `(2 + 3) ÷ 2 = **2.5%**`',
          'Birch: the 5th value is 3 and the 6th is 5, so the median is `(3 + 5) ÷ 2 = **4%**`',
          'If Alder’s worst month were left out, nine values would remain and the median would be the 5th of them: 3%'
        ],
        answer: 'In both funds the median is above the mean (2.5% against 1%, and 4% against 2%). That is a first sign that the low side of the data holds the extreme values.' } },
      { p: 'The median does not care how extreme the extremes are. If month 8 had been −40% in place of −9%, Alder’s median would still be 2.5%, while its mean would collapse to −2.1%. That resistance is its strength. Its weakness is that it uses only the order of the data and ignores the size of everything but the middle.' },
      { trap: 'Sort first. The exam likes to list returns in time order, and the middle of an unsorted list is not the median. In our original table months 5 and 6 are 3% and 0%, which would give a wrong answer of 1.5%.' },
      { h3: 'The mode' },
      { p: 'The **mode** is the value that appears most often. Alder’s mode is 3%, which appears three times. Birch’s is 5%, which appears twice. A data set can have one mode (**unimodal**), two (**bimodal**), more, or none at all when every value is different. It is the only one of the three averages that works for data that are labels, not numbers, such as "the most common sector in the portfolio".' },
      { p: 'Real returns have many decimals, so exact repeats are rare and the mode of the raw numbers is meaningless. The usual fix is to group returns into equal ranges and count how many fall in each. That count is a **frequency distribution**, a bar chart of it is a **histogram**, and the range with the most observations is the **modal interval**.' },
      { fig: { type: 'bars', title: 'How many of Alder’s ten months fell in each range of returns', unit: 'months', items: [
        ['−10% to below −7.5%', 1, 'month 8'], ['−7.5% to below −5%', 0], ['−5% to below −2.5%', 0], ['−2.5% to below 0%', 1], ['0% to below 2.5%', 3], ['2.5% to 5%', 5, 'the modal interval']
      ], note: 'Most months sit at the top end, with a gap and then one month far below. We come back to this lopsided shape under skewness.' } },
      { key: 'The median is the middle sorted value and shrugs off extremes; the mode is the most frequent value, and for returns we usually quote a modal interval.' }
    ] },

    { id: 'outliers', h: 'Outliers, trimmed means and winsorised means', los: [0], blocks: [
      { p: 'An **outlier** is an observation unusually far from the rest. Alder’s −9% is one: every other month lies between −1% and 4%. The question is what to do about it, and the answer depends on why it is there.' },
      { list: [
        '**Do nothing.** If the value is genuine, it is information. A crash month really happened, investors really lost the money, and it may be the most useful observation you have about risk.',
        '**Delete the outliers.** This suits values that are plainly errors, or cases where you want the centre of the ordinary observations. A **trimmed mean** does this in an orderly way.',
        '**Replace the outliers with a less extreme value.** This keeps the number of observations and still counts the month as a bad one, only not as bad as it was. A **winsorised mean** does this.'
      ] },
      { eg: 'In some sports a panel of judges scores each routine, the highest and lowest marks are thrown away, and the rest are averaged. That is a trimmed mean. If the panel instead changed the lowest mark up to the next lowest, and the highest down to the next highest, then averaged all of them, that would be a winsorised mean.' },
      { def: ['Trimmed mean', 'The mean after removing a stated percentage of the observations, half of it from the lowest end and half from the highest. A 5% trimmed mean drops the lowest 2.5% and the highest 2.5%.'] },
      { def: ['Winsorised mean', 'The mean after replacing a stated percentage of the lowest observations with one cut-off value near the bottom, and the same percentage of the highest with one near the top. In a 95% winsorised mean the lowest 2.5% are set to the 2.5th percentile and the highest 2.5% to the 97.5th percentile.'] },
      { worked: { title: 'Worked example: Alder’s 20% trimmed mean', setup: 'With ten observations, 20% is two observations: one from each end.',
        steps: [
          'Sorted returns: −9, −1, 0, 1, 2, 3, 3, 3, 4, 4',
          'Remove the lowest (−9) and one of the highest (4)',
          'Add the eight that remain: `−1 + 0 + 1 + 2 + 3 + 3 + 3 + 4 = 15`',
          'Divide by eight, not ten: `15 ÷ 8 = **1.875%**`'
        ],
        answer: 'The trimmed mean is 1.875%, close to double the ordinary mean of 1%, because the disaster month no longer counts.' } },
      { worked: { title: 'Worked example: Alder’s 80% winsorised mean', setup: 'Keep the middle 80% as it is. Set the lowest observation to the next lowest and the highest to the next highest, which is the simple way to do it with only ten numbers.',
        steps: [
          'The lowest, −9, becomes −1. The highest, 4, becomes the next highest, which is also 4',
          'The set is now −1, −1, 0, 1, 2, 3, 3, 3, 4, 4',
          'Add all ten: `−1 − 1 + 0 + 1 + 2 + 3 + 3 + 3 + 4 + 4 = 18`',
          'Divide by ten, because no observation was removed: `18 ÷ 10 = **1.8%**`'
        ],
        answer: 'The winsorised mean is 1.8%. It is a little below the trimmed mean because the bad month still counts, now as a −1% month.' } },
      { trap: 'Trimming changes n; winsorising does not. Watch the names too. The percentage in "20% trimmed" is the total removed, split between both ends. The percentage in "95% winsorised" is the part left unchanged in the middle.' },
      { p: 'Which average is "right"? It depends on the question. To describe the usual month at Alder, the median (2.5%), trimmed mean (1.875%) or winsorised mean (1.8%) serve well. To say what an investor earned on average, or to feed a risk model, use the ordinary mean of 1%: quietly dropping the worst month would flatter the fund.' },
      { fig: { type: 'bars', title: 'Five answers to the question "what is Alder’s centre?"', unit: '%', items: [
        ['Mean', 1, 'counts month 8 in full'], ['Winsorised mean, 80%', 1.8, 'softens month 8'], ['Trimmed mean, 20%', 1.875, 'drops month 8'], ['Median', 2.5, 'ignores its size'], ['Mode', 3, 'the most common return']
      ] } },
      { key: 'Keep genuine outliers unless you have a reason not to; a trimmed mean removes both extremes, a winsorised mean pulls them in, and only trimming reduces n.' }
    ] },

    { id: 'quantiles', h: 'Quantiles: where a value sits in the queue', los: [0], blocks: [
      { p: 'The median splits sorted data into two halves. Nothing stops us from splitting into four parts, or ten, or a hundred. A **quantile** is a value at or below which a stated fraction of the data lies. Together with the median, quantiles are called **measures of location**, because they tell you where a value stands in the queue.' },
      { eg: 'A parent is told that a child is at the 80th percentile for height. It does not mean the child is 80 of anything. It means that 80% of children of that age are the same height or shorter.' },
      { table: { caption: 'The common quantiles', head: ['Name', 'Splits the data into', 'Cut points as percentiles'], rows: [
        ['Median', '2 halves', '50th'], ['Quartiles', '4 quarters', '25th, 50th, 75th'], ['Quintiles', '5 fifths', '20th, 40th, 60th, 80th'], ['Deciles', '10 tenths', '10th, 20th, up to 90th'], ['Percentiles', '100 hundredths', '1st, 2nd, up to 99th']
      ] } },
      { p: 'So the first quartile `Q₁` is the 25th percentile, the third quartile `Q₃` is the 75th, the second quintile is the 40th, and the median is `Q₂`, the 5th decile and the 50th percentile all at once. The way to solve any of them is to turn it into a percentile first and then find its position in the sorted list.' },
      { formula: 'L_y = (n + 1) × y ÷ 100', name: 'Location of the yth percentile', vars: [['L_y', 'position in the list sorted from lowest to highest'], ['n', 'number of observations'], ['y', 'the percentile wanted, such as 25 for the first quartile']], where: 'The answer is a position in the queue, not a return. The value standing at that position is the percentile.' },
      { h3: 'When the position falls between two observations' },
      { p: 'The position is often not a whole number. A position of 2.75 means "three quarters of the way from the 2nd value to the 3rd". Moving in proportion between two known values is called **linear interpolation**. Take the lower value, then add the decimal part of the position times the gap up to the next value.' },
      { formula: 'P_y = X_lower + (decimal part of L_y) × (X_upper − X_lower)', tex: 'P_y = X_{\\text{lower}} + (\\text{decimal part of } L_y) \\times (X_{\\text{upper}} - X_{\\text{lower}})', name: 'Interpolating a percentile', vars: [['P_y', 'the yth percentile, a value in the units of the data'], ['X_lower', 'the sorted value just below the position'], ['X_upper', 'the sorted value just above it']] },
      { worked: { title: 'Worked example: Alder’s quartiles', setup: 'Sorted returns: −9, −1, 0, 1, 2, 3, 3, 3, 4, 4, so n is 10.',
        steps: [
          'Position of Q₁: `L₂₅ = (10 + 1) × 25 ÷ 100 = 2.75`',
          'The 2nd value is −1 and the 3rd is 0. Go 0.75 of the way: `−1 + 0.75 × (0 − (−1)) = **−0.25%**`',
          'Position of the median: `L₅₀ = 11 × 50 ÷ 100 = 5.5`, halfway from the 5th value to the 6th: `2 + 0.5 × (3 − 2) = **2.5%**`, as before',
          'Position of Q₃: `L₇₅ = 11 × 75 ÷ 100 = 8.25`',
          'The 8th value is 3 and the 9th is 4. Go 0.25 of the way: `3 + 0.25 × (4 − 3) = **3.25%**`'
        ],
        answer: 'A quarter of Alder’s months returned −0.25% or less, half returned 2.5% or less, and three quarters returned 3.25% or less.' } },
      { worked: { title: 'Worked example: other quantiles of the same data', setup: 'Find Alder’s first quintile and its 10th percentile (its first decile).',
        steps: [
          'The first quintile is the 20th percentile: `L₂₀ = 11 × 20 ÷ 100 = 2.2`',
          'Go 0.2 of the way from the 2nd value to the 3rd: `−1 + 0.2 × (0 − (−1)) = **−0.8%**`',
          'The 10th percentile: `L₁₀ = 11 × 10 ÷ 100 = 1.1`',
          'Go 0.1 of the way from the 1st value to the 2nd: `−9 + 0.1 × (−1 − (−9)) = −9 + 0.8 = **−8.2%**`'
        ],
        answer: 'The worst tenth of months were at −8.2% or lower. With only ten observations that figure rests almost entirely on one month, so treat it with care.' } },
      { trap: 'Three slips cost marks here. Using n in place of n + 1. Reporting the position (2.75) as if it were the return. And interpolating upwards from the wrong side: with negative numbers, moving up from −1 towards 0 makes the value larger, not more negative.' },
      { p: 'Software packages use slightly different position rules, so a spreadsheet may give another answer for the same small data set. The differences fade as the sample grows. In the exam, use the (n + 1) rule.' },
      { h3: 'How investors use quantiles' },
      { list: [
        '**Ranking managers.** Funds are sorted by return over a period and reported by quartile or decile among their peers.',
        '**Building research portfolios.** An analyst sorts shares by, say, size or price-to-earnings ratio into ten deciles, then compares the later returns of the top and bottom deciles.',
        '**Describing bad outcomes.** The 5th percentile of returns is the level that is undercut only one month in twenty. Value at risk, met later in the curriculum, is a quantile of losses.'
      ] },
      { trap: 'In statistics the first quartile is the lowest quarter. In a fund league table "first quartile" or "top quartile" usually means the best performers. Read which way the ranking runs before you answer.' },
      { key: 'Turn any quantile into a percentile, find its position with `(n + 1) × y ÷ 100` in the sorted list, and interpolate between neighbours when the position is not whole.' }
    ] },

    { id: 'box-plots', h: 'The interquartile range and box plots', los: [0], blocks: [
      { p: 'Quartiles also give a first measure of spread. The **interquartile range** (IQR) is the distance between the first and third quartiles, so it is the width of the middle half of the data. The extremes at either end do not affect it.' },
      { formula: 'IQR = Q₃ − Q₁', name: 'Interquartile range', vars: [['Q₁', 'first quartile, the 25th percentile'], ['Q₃', 'third quartile, the 75th percentile']] },
      { p: 'A **box and whisker plot** (box plot) draws five facts in one small picture. The box runs from `Q₁` to `Q₃`, so its length is the IQR. A line inside marks the median. The lines sticking out, the **whiskers**, show how far the rest of the data reaches.' },
      { p: 'There are two ways to end the whiskers. The simple way takes them to the lowest and highest observations. The other sets a **fence** on each side at 1.5 times the IQR beyond the box, takes each whisker to the last observation inside the fence, and plots anything beyond as a separate point: an outlier. The 1.5 is a convention, not a law.' },
      { formula: 'Lower fence = Q₁ − 1.5 × IQR; Upper fence = Q₃ + 1.5 × IQR', name: 'Fences for spotting outliers', where: 'An observation outside the fences is flagged as an outlier. Flagged means "look at this", not "delete this".' },
      { worked: { title: 'Worked example: is Alder’s month 8 an outlier?', setup: 'Use `Q₁` of −0.25% and `Q₃` of 3.25% from the last section.',
        steps: [
          '`IQR = 3.25 − (−0.25) = **3.5**` percentage points',
          'Lower fence: `−0.25 − 1.5 × 3.5 = −0.25 − 5.25 = **−5.5%**`',
          'Upper fence: `3.25 + 5.25 = **8.5%**`',
          'Month 8 at −9% is below −5.5%, so it is flagged. No other month is outside',
          'The lower whisker stops at −1%, the lowest observation inside the fence, and the upper one at 4%'
        ],
        answer: 'The rule confirms what the eye saw: month 8 does not belong with the other nine.' } },
      { worked: { title: 'Worked example: the same test for Birch', setup: 'Sorted returns: −10, −4, −1, 0, 3, 5, 5, 6, 7, 9. The positions are the same as before because n is still 10.',
        steps: [
          'Q₁ is 0.75 of the way from the 2nd value to the 3rd: `−4 + 0.75 × (−1 − (−4)) = −4 + 2.25 = **−1.75%**`',
          'Q₃ is 0.25 of the way from the 8th value to the 9th: `6 + 0.25 × (7 − 6) = **6.25%**`',
          '`IQR = 6.25 − (−1.75) = **8.0**`',
          'Lower fence: `−1.75 − 1.5 × 8 = **−13.75%**`',
          'Upper fence: `6.25 + 1.5 × 8 = **18.25%**`'
        ],
        answer: 'Birch fell even further than Alder in month 8, yet its −10% is not flagged. Birch is so variable all the time that a −10% month is not out of character.' } },
      { fig: { type: 'line', title: 'Box plots of the two funds: Alder at position 1, Birch at position 2', x: 'Fund (1 = Alder, 2 = Birch)', y: 'Monthly return (%)', xTicks: [1, 2], series: [
        { name: 'Alder', pts: [[1, -1], [1, -0.25], [0.75, -0.25], [0.75, 2.5], [1.25, 2.5], [0.75, 2.5], [0.75, 3.25], [1, 3.25], [1, 4], [1, 3.25], [1.25, 3.25], [1.25, -0.25], [1, -0.25]] },
        { name: 'Birch', pts: [[2, -10], [2, -1.75], [1.75, -1.75], [1.75, 4], [2.25, 4], [1.75, 4], [1.75, 6.25], [2, 6.25], [2, 9], [2, 6.25], [2.25, 6.25], [2.25, -1.75], [2, -1.75]] }
      ], marks: [{ x: 1, y: -9, label: 'Month 8, an outlier' }], note: 'Alder: box from −0.25% to 3.25%, median 2.5%, whiskers to −1% and 4%, one outlier at −9%. Birch: box from −1.75% to 6.25%, median 4%, whiskers to −10% and 9%.' } },
      { p: 'Read a box plot in this order. The height of the median line tells you the centre. The length of the box tells you the everyday spread. The median’s place inside the box, and the longer whisker, tell you which way the data lean: here both medians sit near the top of their boxes, with the long reach downwards. Points beyond the whiskers are the surprises.' },
      { key: 'The box holds the middle half of the data (its length is the IQR), the line is the median, and points more than 1.5 IQRs beyond the box are flagged as outliers.' }
    ] },

    { id: 'range-mad', h: 'Dispersion: the range and the mean absolute deviation', los: [0], blocks: [
      { p: 'Two buses each take 30 minutes on average. One always takes 28 to 32 minutes. The other takes anything from 10 to 60. The averages match, but you would only trust the first one for an interview. **Dispersion** is how spread out the data are around their centre. In investments, central tendency describes reward and dispersion describes risk.' },
      { p: 'The simplest measure is the **range**: the highest value minus the lowest.' },
      { formula: 'Range = Maximum value − Minimum value', name: 'Range' },
      { p: 'Alder’s range is `4 − (−9) = 13` percentage points and Birch’s is `9 − (−10) = 19`. It takes a second to compute, but it uses only two of the ten observations. It says nothing about the months in between, one extreme value can set it on its own, and it can only grow as you add data.' },
      { h3: 'Using every observation' },
      { p: 'A better idea is to ask how far a typical observation is from the mean. The plain deviations are no use, because they always add up to zero. We have to get rid of the minus signs. There are two ways: ignore the sign (the absolute value) or square the deviation. The first gives the **mean absolute deviation** (MAD).' },
      { formula: 'MAD = Σ_(i=1)^n [X_i − X_bar] ÷ n', tex: '\\text{MAD} = \\frac{1}{n}\\sum_{i=1}^{n} \\left| X_i - \\bar{X} \\right|', name: 'Mean absolute deviation', vars: [['X_i', 'observation i'], ['X with a bar', 'the sample mean'], ['n', 'number of observations']], where: 'The upright bars mean absolute value: drop any minus sign, so a deviation of −10 counts as 10.' },
      { p: 'Here is the working table for both funds. It is worth copying the layout, since the next sections all use these columns.' },
      { table: { caption: 'Deviations from the mean, in percentage points (Alder’s mean is 1, Birch’s is 2)', head: ['Month', 'Alder return', 'Alder deviation', 'Alder squared', 'Birch return', 'Birch deviation', 'Birch squared'], rows: [
        ['1', '3', '2', '4', '6', '4', '16'],
        ['2', '4', '3', '9', '0', '−2', '4'],
        ['3', '−1', '−2', '4', '5', '3', '9'],
        ['4', '2', '1', '1', '−1', '−3', '9'],
        ['5', '3', '2', '4', '7', '5', '25'],
        ['6', '0', '−1', '1', '−4', '−6', '36'],
        ['7', '4', '3', '9', '9', '7', '49'],
        ['8', '−9', '−10', '100', '−10', '−12', '144'],
        ['9', '3', '2', '4', '3', '1', '1'],
        ['10', '1', '0', '0', '5', '3', '9'],
        ['**Sum**', '10', '0', '**136**', '20', '0', '**302**']
      ] } },
      { worked: { title: 'Worked example: the mean absolute deviation of each fund', setup: 'Take the deviation columns and drop the minus signs.',
        steps: [
          'Alder: `2 + 3 + 2 + 1 + 2 + 1 + 3 + 10 + 2 + 0 = 26`',
          'Divide by ten: `26 ÷ 10 = **2.6**` percentage points',
          'Birch: `4 + 2 + 3 + 3 + 5 + 6 + 7 + 12 + 1 + 3 = 46`',
          'Divide by ten: `46 ÷ 10 = **4.6**` percentage points'
        ],
        answer: 'In a typical month Alder lands 2.6 points away from its mean and Birch 4.6 points away. Birch is the more variable fund.' } },
      { trap: 'The MAD divides by n. The sample variance in the next section divides by n − 1. Exam answers often include the version with the wrong divisor.' },
      { p: 'The MAD is honest and easy to explain. Its drawback is mathematical: absolute values are awkward to handle in further formulas, for example when combining assets in a portfolio. Squares behave much better, which is the main reason the next measure rules finance.' },
      { key: 'The range uses only the two extremes; the mean absolute deviation is the average distance from the mean, with signs dropped and n as the divisor.' }
    ] },

    { id: 'variance', h: 'Variance and standard deviation, and why we divide by n minus 1', los: [0], blocks: [
      { p: 'The second way to remove minus signs is to square. Squaring also gives large deviations extra weight: a miss of 10 counts 100, while ten misses of 1 count only 10 in total. That suits investors, who usually mind one large shock more than many small wobbles.' },
      { p: 'The **variance** is the average squared deviation from the mean. Its trouble is the unit. Squaring percentages gives "percent squared", which nobody can picture. So we take the square root at the end, which brings us back to ordinary percentage points. That is the **standard deviation**, and in finance it is usually called **volatility**.' },
      { formula: 's² = Σ_(i=1)^n (X_i − X_bar)² ÷ (n − 1)', tex: 's^2 = \\frac{\\sum_{i=1}^{n} (X_i - \\bar{X})^2}{n - 1}', name: 'Sample variance', vars: [['s²', 'sample variance, in squared units'], ['X_i', 'observation i'], ['X with a bar', 'the sample mean'], ['n − 1', 'degrees of freedom, explained below']] },
      { formula: 's = √(s²)', name: 'Sample standard deviation', vars: [['s', 'sample standard deviation, in the same units as the data']] },
      { worked: { title: 'Worked example: Alder’s variance and standard deviation', setup: 'The squared deviations in the working table add up to 136.',
        steps: [
          'Divide by `n − 1 = 9`: `s² = 136 ÷ 9 = **15.1111**` (percent squared)',
          'Take the square root: `s = √(15.1111) = **3.8873%**`'
        ],
        answer: 'Alder’s monthly volatility is about 3.89%. Loosely, that is the size of a typical swing around the 1% mean, with big swings given extra weight.' } },
      { worked: { title: 'Worked example: the same for Birch', setup: 'Birch’s squared deviations add up to 302.',
        steps: [
          'Divide by 9: `s² = 302 ÷ 9 = **33.5556**`',
          'Take the square root: `s = √(33.5556) = **5.7927%**`'
        ],
        answer: 'Birch is about one and a half times as volatile as Alder.' } },
      { p: 'Compare these with the mean absolute deviations: 3.89 against 2.6 for Alder, and 5.79 against 4.6 for Birch. The standard deviation is never smaller than the MAD for the same data, because squaring stresses the big misses. The gap is wide for Alder since one month supplies 100 of the 136.' },
      { h3: 'Why n minus 1?' },
      { p: 'If the variance is an average, why not divide by n? Because we measured the deviations from the sample’s own mean, not from the true population mean, which we do not know. The sample mean is, by construction, the point closest to this particular sample. So the squared deviations come out a little too small, and dividing by n would make risk look lower than it is. Dividing by n − 1 corrects for that exactly, on average.' },
      { p: 'Here is a tiny case where we can check it. Let the whole population be three numbers: 2, 4 and 6. The mean is 4 and the true variance is `((−2)² + 0² + 2²) ÷ 3 = 8 ÷ 3 = 2.6667`. Now draw every possible sample of two, with repeats allowed. There are nine.' },
      { table: { caption: 'All nine samples of two from the population 2, 4, 6', head: ['Samples', 'How many', 'Sum of squared deviations from the sample mean', 'Divide by `n = 2`', 'Divide by `n − 1 = 1`'], rows: [
        ['Both the same: (2,2), (4,4), (6,6)', '3', '0', '0', '0'],
        ['Two apart: (2,4), (4,2), (4,6), (6,4)', '4', '2', '1', '2'],
        ['Four apart: (2,6), (6,2)', '2', '8', '4', '8'],
        ['**Average over the nine samples**', '', '', '**1.3333**', '**2.6667**']
      ] } },
      { p: 'Averaged over all samples, dividing by n gives 1.3333, far too low. Dividing by n − 1 gives 2.6667, exactly the true variance. Statisticians say that the sample variance with n − 1 is an **unbiased** estimate of the population variance.' },
      { eg: 'Another way to see it: once you know Alder’s mean is 1 and you have seen nine of its deviations, the tenth is forced, because they must add up to zero. Only nine of the ten carry fresh information. That count of free pieces is called the **degrees of freedom**.' },
      { p: 'If your data really are the whole population, there is nothing to estimate and you divide by the full count. The symbols change too: `σ²` for the population variance and `μ` for the population mean. If the ten months were Alder’s entire life, its variance would be `136 ÷ 10 = 13.6` and its standard deviation `√(13.6) = 3.6878%`.' },
      { trap: 'Read the question for the word "sample" or "population". Returns over some past months are a sample, so use n − 1 unless you are told otherwise. The answer choices will usually contain both 3.89% and 3.69%.' },
      { tip: 'On a BA II Plus: press [2nd] [DATA], clear the list with [2nd] [CLR WORK], type each return as an X value with [ENTER] and move down twice to skip the Y (its 1 is a count of one). Then press [2nd] [STAT], press [2nd] [SET] until the screen shows 1-V, and scroll down. You will see n, the mean, Sx (3.8873, the sample figure) and σx (3.6878, the population figure).' },
      { h3: 'Three things to know about standard deviation' },
      { list: [
        '**Adding a constant changes nothing.** If every return were 2 points higher, the mean would rise by 2 and the standard deviation would stay the same: the spread has only moved along.',
        '**Multiplying scales it.** Double every return and the mean and the standard deviation both double, while the variance goes up four times.',
        '**It treats up and down alike.** A month 5 points above the mean adds as much as a month 5 points below. The section on semi-deviation deals with that.'
      ] },
      { p: 'Variance also explains the gap between the arithmetic and geometric means from Learning Module 1: the geometric mean is roughly the arithmetic mean minus half the variance, all in decimals. For Alder that is `0.01 − 0.00151111 ÷ 2 = 0.009244`, or 0.924%, very close to the exact compound rate of 0.929% a month. More dispersion means slower growth of actual wealth for the same average return.' },
      { key: 'Sample variance is the sum of squared deviations divided by n − 1, standard deviation is its square root in the original units, and n − 1 corrects for using the sample’s own mean.' }
    ] },

    { id: 'coefficient-of-variation', h: 'The coefficient of variation: risk per unit of return', los: [3], blocks: [
      { p: 'A 5 kg error is trivial when weighing a lorry and enormous when weighing a cat. Spread means little until you compare it with the size of the thing being measured. The **coefficient of variation** (CV) does that by dividing the standard deviation by the mean.' },
      { formula: 'CV = s ÷ X_bar', tex: '\\text{CV} = \\frac{s}{\\bar{X}}', name: 'Coefficient of variation', vars: [['s', 'sample standard deviation'], ['X with a bar', 'sample mean, which must be positive for the ratio to make sense']], where: 'It has no units, because percent divided by percent cancels. That is what lets you compare very different data sets.' },
      { p: 'For returns, read it as the amount of risk carried for each unit of average return. **Lower is better**, other things being equal.' },
      { worked: { title: 'Worked example: which fund carries more risk per unit of return?', setup: 'Alder: mean 1%, standard deviation 3.8873%. Birch: mean 2%, standard deviation 5.7927%.',
        steps: [
          'Alder: `CV = 3.8873 ÷ 1 = **3.89**`',
          'Birch: `CV = 5.7927 ÷ 2 = **2.90**`'
        ],
        answer: 'Birch is the more volatile fund, but Alder carries more volatility for each point of average return: 3.89 points against 2.90. In absolute terms Birch is riskier; in relative terms Alder is.' } },
      { p: 'Because it has no units, the CV also compares things measured on different scales. Say a shop’s monthly sales average $400,000 with a standard deviation of $60,000, and its number of customers averages 5,000 with a standard deviation of 400. The CVs are `60,000 ÷ 400,000 = 0.15` and `400 ÷ 5,000 = 0.08`, so sales are relatively more variable than footfall, even though dollars and people cannot be compared directly.' },
      { h3: 'Where it fails' },
      { list: [
        '**Mean close to zero.** Dividing by a tiny number gives a huge ratio that says nothing. A fund with a mean of 0.01% and a standard deviation of 1% has a CV of 100.',
        '**Negative mean.** The ratio turns negative and the ranking breaks down: a riskier fund with the same loss would look "lower".',
        '**It ignores the risk-free rate.** It gives credit for return that could have been earned with no risk at all. The Sharpe ratio, covered with portfolio risk and return, fixes this by using the return above the risk-free rate, and puts return on top, so there higher is better.'
      ] },
      { trap: 'CV is risk over return, not return over risk. If you flip it you will pick the wrong fund: `1 ÷ 3.8873 = 0.26` for Alder and `2 ÷ 5.7927 = 0.35` for Birch are return per unit of risk, where higher is better.' },
      { key: 'The coefficient of variation is standard deviation divided by mean: a unit-free measure of relative dispersion where a lower figure means less risk per unit of return.' }
    ] },

    { id: 'semi-deviation', h: 'Semi-deviation: counting only the bad side', los: [3], blocks: [
      { p: 'Nobody complains when a train arrives early. Standard deviation does: it counts a wonderful month as just as "risky" as a dreadful one. Most investors think of risk as falling short of what they need, so it makes sense to measure only the shortfalls. That is **downside risk**.' },
      { p: 'First choose a **target** return, written B. It might be zero (do not lose money), the risk-free rate, a rate the investor must earn, or the mean itself. Then use only the observations at or below the target, and work out their squared distances from it.' },
      { formula: 's_target = √(Σ (X_i − B)² ÷ (n − 1))', tex: 's_{\\text{Target}} = \\sqrt{\\frac{\\sum_{X_i \\le B} (X_i - B)^2}{n - 1}}', name: 'Target semi-deviation (target downside deviation)', vars: [['B', 'the target return, chosen by the investor'], ['X_i ≤ B', 'add up only the observations at or below the target'], ['n', 'the total number of observations, not only those below the target']], where: 'When the target B is the mean, the result is called simply the semi-deviation. Without the square root it is the semi-variance.' },
      { worked: { title: 'Worked example: Alder’s downside deviation with a target of 0%', setup: 'The investor’s aim is simply not to lose money in any month.',
        steps: [
          'Find the months at or below 0%: month 3 (−1%), month 6 (0%) and month 8 (−9%)',
          'Square each distance from the target: `(−1 − 0)² = 1`, `(0 − 0)² = 0`, `(−9 − 0)² = 81`',
          'Add them: `1 + 0 + 81 = 82`',
          'Divide by `n − 1`, with n still 10: `82 ÷ 9 = 9.1111`',
          'Take the square root: `√(9.1111) = **3.0185%**`'
        ],
        answer: 'Measured against a target of zero, Alder’s downside deviation is 3.02%, a little below its standard deviation of 3.89%.' } },
      { worked: { title: 'Worked example: raising the target', setup: 'Repeat with targets of 1% (which is Alder’s mean, so this is the semi-deviation) and 2%.',
        steps: [
          'Target 1%: the months at or below it are −1, 0, −9 and 1. Squared distances: `4 + 1 + 100 + 0 = 105`',
          '`√(105 ÷ 9) = √(11.6667) = **3.4157%**`',
          'Target 2%: the months at or below it are −1, 2, 0, −9 and 1. Squared distances: `9 + 0 + 4 + 121 + 1 = 135`',
          '`√(135 ÷ 9) = √(15) = **3.8730%**`'
        ],
        answer: 'The higher the target, the more months count as failures and the further below it they fall, so target semi-deviation rises with the target.' } },
      { trap: 'Divide by the full n − 1 (here 9), not by the number of months below the target less one. Using only the bad months in the divisor is the wrong answer you will most often see among the choices. And measure distances from B, not from the mean, unless B is the mean.' },
      { p: 'What do you learn by comparing it with the standard deviation? If returns were perfectly symmetric around the mean, half the squared deviations would lie on each side, and the semi-deviation around the mean would be `√(½) = 0.7071` times the standard deviation. Alder’s ratio is `3.4157 ÷ 3.8873 = 0.8787`. More of its risk than that lies on the losing side.' },
      { p: 'The same check on Birch: below or at its 2% mean lie the returns 0, −1, −4 and −10, with squared distances `4 + 9 + 36 + 144 = 193`. Its semi-deviation is `√(193 ÷ 9) = 4.6308%`, and the ratio to its standard deviation is `4.6308 ÷ 5.7927 = 0.7994`. Birch leans to the downside as well, but less than Alder.' },
      { p: 'The measure has its costs. It uses fewer observations, so it is less reliable in small samples. Its value depends on a target someone chose, so figures from two sources can only be compared if the targets match. And it does not combine neatly across the assets in a portfolio the way variance does.' },
      { key: 'Target semi-deviation uses only observations at or below the target, squares their distance from the target, and still divides by the full n − 1 before taking the root.' }
    ] },

    { id: 'skewness', h: 'Skewness: which way the surprises lean', los: [1], blocks: [
      { p: 'Compare two games. In the first you usually lose a pound and very rarely win a hundred. In the second you usually win a pound and very rarely lose a hundred. They could have the same standard deviation, yet they feel nothing alike. What differs is the side on which the rare, large outcome sits. **Skewness** measures that.' },
      { p: 'A distribution is **symmetric** if its left and right sides are mirror images. The bell-shaped **normal distribution**, taught in the next chapter, is the standard example, and its mean, median and mode are all equal. A distribution that is not symmetric is **skewed**, and it is named after its long tail.' },
      { list: [
        '**Positive skew (skewed to the right).** Frequent small losses and a few extreme gains. The long tail is on the right. A lottery ticket and a young biotech company behave like this.',
        '**Negative skew (skewed to the left).** Frequent small gains and a few extreme losses. The long tail is on the left. Selling insurance against earthquakes behaves like this: steady premiums, then one terrible bill.'
      ] },
      { fig: { type: 'line', title: 'Two distributions with the same mean and the same standard deviation, leaning opposite ways', x: 'Return, in standard deviations from the mean', y: 'How likely (density)', xTicks: [-4, -2, 0, 2, 4], series: [
        { name: 'Negative skew', pts: [[-4.5, 0.0017], [-4, 0.0035], [-3.5, 0.0074], [-3, 0.0151], [-2.5, 0.03], [-2, 0.0573], [-1.5, 0.1043], [-1.25, 0.1376], [-1, 0.1785], [-0.75, 0.2266], [-0.5, 0.2807], [-0.25, 0.3374], [0, 0.3907], [0.25, 0.4316], [0.5, 0.4481], [0.75, 0.4275], [1, 0.3609], [1.25, 0.251], [1.5, 0.1226], [1.75, 0.0253], [2, 0], [3, 0], [4.5, 0]] },
        { name: 'Positive skew', dash: true, pts: [[-4.5, 0], [-3, 0], [-2, 0], [-1.75, 0.0253], [-1.5, 0.1226], [-1.25, 0.251], [-1, 0.3609], [-0.75, 0.4275], [-0.5, 0.4481], [-0.25, 0.4316], [0, 0.3907], [0.25, 0.3374], [0.5, 0.2807], [0.75, 0.2266], [1, 0.1785], [1.25, 0.1376], [1.5, 0.1043], [2, 0.0573], [2.5, 0.03], [3, 0.0151], [3.5, 0.0074], [4, 0.0035], [4.5, 0.0017]] }
      ], note: 'The solid curve is the negative skew, the dashed curve the positive skew. With negative skew the peak sits to the right of the mean and the long tail runs to the left. With positive skew it is the mirror image.' } },
      { h3: 'What skew does to the mean, median and mode' },
      { p: 'The mean is dragged towards the long tail, because it feels extreme values in full. The median is moved less, and the mode, the top of the hill, not at all. For a distribution with one peak this gives a simple order to remember.' },
      { table: { caption: 'The usual order of the three averages', head: ['Shape', 'Order from low to high', 'Long tail'], rows: [
        ['Positive skew', 'mode, median, mean', 'right'], ['Symmetric', 'all equal', 'neither'], ['Negative skew', 'mean, median, mode', 'left']
      ] } },
      { p: 'Alder follows the pattern exactly: its mean of 1% is below its median of 2.5%, which is below its mode of 3%. So we expect negative skewness before calculating anything. Birch agrees, at 2%, 4% and 5%.' },
      { tip: 'The mean always moves furthest into the tail, and the median sits between the other two. If you can remember which side the tail is on, you can write the order down.' },
      { h3: 'Calculating it' },
      { p: 'To make a number that knows left from right, use cubes. The cube of a negative number stays negative, so losses and gains no longer look the same as they did when squared. And cubing gives large deviations far more weight than small ones. Averaging the cubes and dividing by the cubed standard deviation removes the units.' },
      { formula: 'Skewness ≈ (1 ÷ n) × Σ_(i=1)^n (X_i − X_bar)³ ÷ s³', tex: '\\text{Skewness} \\approx \\left(\\frac{1}{n}\\right) \\frac{\\sum_{i=1}^{n} (X_i - \\bar{X})^3}{s^3}', name: 'Sample skewness', vars: [['s', 'sample standard deviation'], ['n', 'number of observations']], where: 'The sign says ≈ because this is the simple version for large samples. We use it on ten numbers only to see how it works.' },
      { table: { caption: 'Alder’s deviations raised to the third and fourth powers', head: ['Month', 'Deviation', 'Cubed', 'To the fourth power'], rows: [
        ['1', '2', '8', '16'], ['2', '3', '27', '81'], ['3', '−2', '−8', '16'], ['4', '1', '1', '1'], ['5', '2', '8', '16'], ['6', '−1', '−1', '1'], ['7', '3', '27', '81'], ['8', '−10', '−1,000', '10,000'], ['9', '2', '8', '16'], ['10', '0', '0', '0'],
        ['**Sum**', '0', '**−930**', '**10,228**']
      ] } },
      { worked: { title: 'Worked example: Alder’s skewness', setup: 'The cubed deviations add up to −930 and s is 3.8873.',
        steps: [
          'Average the cubes: `−930 ÷ 10 = −93`',
          'Cube the standard deviation: `3.8873³ = 58.741`',
          'Divide: `−93 ÷ 58.741 = **−1.583**`'
        ],
        answer: 'Skewness is about −1.58, strongly negative. One month supplies −1,000 of the −930 total; the other nine together add only +70. Alder’s skew is the story of month 8.' } },
      { p: 'A figure of zero means that large gains and large losses balance. As a rough guide, a value beyond 0.5 in either direction is worth noticing in a sample of a decent size. Birch’s cubed deviations add up to −1,392, which gives a skewness of −0.716: also negative, but milder.' },
      { h3: 'What it means for an investor' },
      { p: 'With the same mean and standard deviation, most investors prefer positive skew: they would rather have the rare surprise be a windfall than a disaster. Negative skew is dangerous mostly because it hides. A strategy that earns a little almost every month looks superb on its average and its volatility until the month in the left tail arrives. Many strategies that sell insurance or options have this shape, and share index returns have often been negatively skewed.' },
      { trap: 'The name follows the tail, not the hump. "Skewed to the left" means negative skew: a long left tail, with most of the observations bunched on the right. Picking the side where the bars are tallest gives the wrong answer.' },
      { key: 'Negative skew means many small gains and a few extreme losses, with mean below median below mode; positive skew is the reverse, and most investors prefer it.' }
    ] },

    { id: 'kurtosis', h: 'Kurtosis: how fat the tails are', los: [1], blocks: [
      { p: 'Skewness asks which side the surprises are on. **Kurtosis** asks how much of the distribution sits in the tails, on both sides together, compared with a normal distribution. A distribution with **fat tails** produces extreme results more often than the bell curve says it should.' },
      { eg: 'Think of two commuters whose journey times have the same standard deviation. One is a few minutes early or late every day. The other arrives on the dot nearly always, but now and then the line breaks down and the journey takes three hours. The second commuter’s journey has fat tails.' },
      { p: 'The calculation follows the same pattern as skewness, now with fourth powers. A fourth power is always positive, so the side does not matter, and it gives huge weight to the largest deviations. The normal distribution scores exactly 3 on this scale. It is common to subtract that 3 and report **excess kurtosis**, so that zero means "tails like the normal".' },
      { formula: 'Excess kurtosis ≈ (1 ÷ n) × Σ_(i=1)^n (X_i − X_bar)^4 ÷ s^4 − 3', tex: 'K_E \\approx \\left[ \\left(\\frac{1}{n}\\right) \\frac{\\sum_{i=1}^{n} (X_i - \\bar{X})^4}{s^4} \\right] - 3', name: 'Sample excess kurtosis', vars: [['s', 'sample standard deviation'], ['n', 'number of observations'], ['3', 'the kurtosis of a normal distribution']], where: 'Without the minus 3 it is simply the kurtosis. As with skewness, this is the simple form for large samples.' },
      { table: { caption: 'Three names to know', head: ['Name', 'Excess kurtosis', 'Kurtosis', 'Tails compared with the normal'], rows: [
        ['Leptokurtic', 'above 0', 'above 3', 'fatter: extremes are more common'], ['Mesokurtic', '0', '3', 'the same'], ['Platykurtic', 'below 0', 'below 3', 'thinner: extremes are rarer']
      ] } },
      { worked: { title: 'Worked example: Alder’s kurtosis', setup: 'The fourth powers in the last section’s table add up to 10,228, and `s²` is 15.1111.',
        steps: [
          'Average the fourth powers: `10,228 ÷ 10 = 1,022.8`',
          'The fourth power of s is the variance squared: `15.1111² = 228.346`',
          'Kurtosis: `1,022.8 ÷ 228.346 = **4.479**`',
          'Excess kurtosis: `4.479 − 3 = **1.479**`'
        ],
        answer: 'Excess kurtosis is about +1.48, so Alder is leptokurtic: fat-tailed. Month 8 alone supplies 10,000 of the 10,228.' } },
      { worked: { title: 'Worked example: Birch’s kurtosis', setup: 'Birch’s deviations are 4, −2, 3, −3, 5, −6, 7, −12, 1 and 3, and its variance is 33.5556.',
        steps: [
          'Fourth powers: `256 + 16 + 81 + 81 + 625 + 1,296 + 2,401 + 20,736 + 1 + 81 = 25,574`',
          'Average: `25,574 ÷ 10 = 2,557.4`',
          'Variance squared: `33.5556² = 1,125.98`',
          'Kurtosis `2,557.4 ÷ 1,125.98 = 2.271`, so excess kurtosis is `2.271 − 3 = **−0.729**`'
        ],
        answer: 'On this measure Birch is platykurtic even though it is the more volatile fund. Volatility says how wide the usual swings are; kurtosis says how often something happens that is extreme by the fund’s own standards.' } },
      { fig: { type: 'line', title: 'A normal curve and a fat-tailed curve with the same standard deviation', x: 'Return, in standard deviations from the mean', y: 'How likely (density)', xTicks: [-4, -2, 0, 2, 4], series: [
        { name: 'Normal', pts: [[-4, 0.0001], [-3.5, 0.0009], [-3, 0.0044], [-2.5, 0.0175], [-2, 0.054], [-1.5, 0.1295], [-1.25, 0.1826], [-1, 0.242], [-0.75, 0.3011], [-0.5, 0.3521], [-0.25, 0.3867], [0, 0.3989], [0.25, 0.3867], [0.5, 0.3521], [0.75, 0.3011], [1, 0.242], [1.25, 0.1826], [1.5, 0.1295], [2, 0.054], [2.5, 0.0175], [3, 0.0044], [3.5, 0.0009], [4, 0.0001]] },
        { name: 'Fat-tailed', dash: true, pts: [[-4, 0.0019], [-3.5, 0.0037], [-3, 0.0077], [-2.5, 0.0167], [-2, 0.0386], [-1.5, 0.0914], [-1.25, 0.1393], [-1, 0.2067], [-0.75, 0.2927], [-0.5, 0.3855], [-0.25, 0.4607], [0, 0.4901], [0.25, 0.4607], [0.5, 0.3855], [0.75, 0.2927], [1, 0.2067], [1.25, 0.1393], [1.5, 0.0914], [2, 0.0386], [2.5, 0.0167], [3, 0.0077], [3.5, 0.0037], [4, 0.0019]] }
      ], note: 'The dashed curve is the fat-tailed one. It is higher in the middle, lower at the shoulders and higher again far out. The far ends look tiny here, but that is where the large losses are.' } },
      { p: 'A fat-tailed distribution with the same standard deviation as a normal one usually has more observations close to the mean and more very far from it, and fewer in between. The extra peak in the middle is easy to see. The extra weight in the tails is hard to see but matters far more. The table puts numbers on it for the two curves drawn above.' },
      { table: { caption: 'Chance of a return more than this many standard deviations from the mean, either way', head: ['Distance', 'Normal', 'Fat-tailed curve', 'Fat-tailed ÷ normal'], rows: [
        ['1 standard deviation', '31.73%', '25.32%', 'about 0.8 times'],
        ['2 standard deviations', '4.55%', '4.93%', 'about 1.1 times'],
        ['3 standard deviations', '0.27%', '1.17%', 'about 4 times'],
        ['4 standard deviations', '0.0063%', '0.3573%', 'about 56 times']
      ] } },
      { h3: 'What it means for an investor' },
      { p: 'Returns on most shares, bonds and currencies have been found to have fat tails. If a risk model assumes a normal distribution, it will be about right for ordinary days and badly wrong about crashes: a four standard deviation month is over fifty times as likely under this fat-tailed curve as the normal curve claims. So high excess kurtosis means that standard deviation alone understates the risk of an extreme result.' },
      { p: 'The combination to fear is negative skew with high excess kurtosis: extreme results are common, and they tend to be losses. Alder shows both.' },
      { trap: 'Check whether a question gives kurtosis or excess kurtosis. A kurtosis of 2.5 is thin-tailed, because it is below 3. An excess kurtosis of 2.5 is fat-tailed, because it is above 0.' },
      { tip: 'Spreadsheets use longer formulas that adjust for small samples. For Alder they give a skewness of −2.20 and an excess kurtosis of 5.44, against our −1.58 and 1.48. The signs agree and the gap closes as n grows. With only ten observations neither version is reliable, so let the shape of the data guide you, not the decimals.' },
      { key: 'Kurtosis measures tail weight against a normal distribution: positive excess kurtosis (leptokurtic) means extreme results come more often than the bell curve and standard deviation suggest.' }
    ] },

    { id: 'covariance', h: 'Covariance: do two funds move together?', los: [2], blocks: [
      { p: 'So far each fund has been studied on its own. But investors hold several things at once, and what matters then is whether they fall together. Umbrella sales and ice cream sales each swing with the weather. A shop that sells both has a calm income, because one tends to be up when the other is down.' },
      { p: '**Covariance** measures how two variables move together. For each month, take Alder’s deviation from its mean and Birch’s deviation from its mean, and multiply them. If both are above their means the product is positive. If both are below, it is positive too, since a minus times a minus is a plus. If one is above and the other below, it is negative. Then average the products.' },
      { formula: 's_(XY) = Σ_(i=1)^n (X_i − X_bar)(Y_i − Y_bar) ÷ (n − 1)', tex: 's_{XY} = \\frac{\\sum_{i=1}^{n} (X_i - \\bar{X})(Y_i - \\bar{Y})}{n - 1}', name: 'Sample covariance', vars: [['s_(XY)', 'sample covariance of X and Y'], ['X_i', 'return on the first asset in period i'], ['Y_i', 'return on the second asset in the same period'], ['n', 'number of pairs of returns']], where: 'It divides by n − 1 for the same reason as the sample variance.' },
      { table: { caption: 'Multiplying the deviations month by month', head: ['Month', 'Alder deviation', 'Birch deviation', 'Product', 'Same side of their means?'], rows: [
        ['1', '2', '4', '8', 'yes'], ['2', '3', '−2', '−6', 'no'], ['3', '−2', '3', '−6', 'no'], ['4', '1', '−3', '−3', 'no'], ['5', '2', '5', '10', 'yes'], ['6', '−1', '−6', '6', 'yes'], ['7', '3', '7', '21', 'yes'], ['8', '−10', '−12', '120', 'yes'], ['9', '2', '1', '2', 'yes'], ['10', '0', '3', '0', 'Alder is at its mean'],
        ['**Sum**', '0', '0', '**152**', '']
      ] } },
      { worked: { title: 'Worked example: the covariance of Alder and Birch', setup: 'The products of the deviations add up to 152 over ten pairs.',
        steps: [
          'Add the products: `8 − 6 − 6 − 3 + 10 + 6 + 21 + 120 + 2 + 0 = 152`',
          'Divide by `n − 1 = 9`: `s_(XY) = 152 ÷ 9 = **16.8889**` (percent squared)',
          'In decimals, each return is divided by 100, so the covariance is divided by `100 × 100 = 10,000`: `16.8889 ÷ 10,000 = 0.00168889`'
        ],
        answer: 'The covariance is positive, so the two funds tended to be above their means in the same months and below them in the same months.' } },
      { list: [
        '**Positive covariance:** the two tend to be on the same side of their means at the same time.',
        '**Negative covariance:** one tends to be above its mean when the other is below.',
        '**Zero covariance:** no straight-line link between them.'
      ] },
      { p: 'Two facts are worth holding on to. The order does not matter: the covariance of Alder with Birch equals the covariance of Birch with Alder. And the covariance of anything with itself is its variance, because the product of a deviation with itself is the deviation squared.' },
      { h3: 'Why covariance alone is hard to read' },
      { p: 'Is 16.8889 large? There is no way to tell. It is in percent squared, and its size depends on how volatile each fund is as well as on how closely they move together. Double all of Birch’s returns and the covariance doubles to 33.7778, although the link between the funds is no stronger. The sign is informative; the size is not. We need to strip the units out.' },
      { trap: 'Watch the units. A covariance of 16.8889 from returns in percent and 0.00168889 from returns in decimals are the same thing. Moving between them takes a factor of 10,000, not 100. The same holds for variance.' },
      { key: 'Covariance averages the products of paired deviations (divided by n − 1): its sign shows whether two variables move together or in opposition, but its size cannot be read on its own.' }
    ] },

    { id: 'correlation', h: 'Correlation and scatter plots', los: [2], blocks: [
      { p: 'The **correlation coefficient** is covariance with the units taken out. Divide the covariance by both standard deviations, and what is left is a pure number between −1 and +1 that measures how closely the two variables follow a straight line.' },
      { formula: 'r_(XY) = s_(XY) ÷ (s_X × s_Y)', name: 'Sample correlation coefficient', vars: [['r_(XY)', 'sample correlation of X and Y, from −1 to +1'], ['s_(XY)', 'their sample covariance'], ['s_X', 'sample standard deviation of X'], ['s_Y', 'sample standard deviation of Y']], where: 'Rearranged, `s_(XY) = r_(XY) × s_X × s_Y`. The exam uses it in both directions.' },
      { worked: { title: 'Worked example: the correlation of Alder and Birch', setup: 'Covariance 16.8889, Alder’s standard deviation 3.8873, Birch’s 5.7927.',
        steps: [
          'Multiply the standard deviations: `3.8873 × 5.7927 = 22.518`',
          'Divide: `r_(XY) = 16.8889 ÷ 22.518 = **0.750**`',
          'Check straight from the sums, since the `n − 1` terms cancel: `152 ÷ √(136 × 302) = 152 ÷ 202.66 = 0.750`'
        ],
        answer: 'A correlation of 0.75 is a fairly strong positive straight-line relationship.' } },
      { worked: { title: 'Worked example: from correlation back to covariance', setup: 'Two share indexes have standard deviations of 4% and 6% and a correlation of −0.3. Find their covariance.',
        steps: [
          'Multiply all three, in percent: `−0.3 × 4 × 6 = **−7.2**` (percent squared)',
          'In decimals: `−0.3 × 0.04 × 0.06 = −0.00072`'
        ],
        answer: 'The two forms are the same covariance. Notice that the sign comes only from the correlation, because standard deviations are never negative.' } },
      { h3: 'Reading the number' },
      { table: { caption: 'What different correlations say', head: ['Correlation', 'Meaning', 'What the points on a chart look like'], rows: [
        ['+1', 'perfect positive straight-line link', 'exactly on a rising line'], ['between 0 and +1', 'tend to move the same way', 'a cloud that slopes upwards, tighter as it nears +1'], ['0', 'no straight-line link', 'no slope to be seen'], ['between −1 and 0', 'tend to move in opposite ways', 'a cloud that slopes downwards'], ['−1', 'perfect negative straight-line link', 'exactly on a falling line']
      ] } },
      { p: 'Unlike covariance, correlation does not change with scale. Double Birch’s returns and both the covariance and Birch’s standard deviation double, so the correlation stays at 0.75. Adding a constant to every return leaves it unchanged as well. If your calculation gives a figure above 1 or below −1, you have made a mistake.' },
      { h3: 'Scatter plots' },
      { p: 'A **scatter plot** draws one point for each pair of observations: one variable along the bottom, the other up the side. It shows at a glance the direction of a relationship, how tight it is, whether it is straight or curved, and whether a few odd points are doing all the work. A single number cannot show you all of that.' },
      { fig: { type: 'line', title: 'Scatter plot: each marked point is one month, with the line of best fit drawn through them', x: 'Alder return (%)', y: 'Birch return (%)', xTicks: [-10, -8, -6, -4, -2, 0, 2, 4], series: [
        { name: 'Line of best fit', dash: true, pts: [[-10, -10.29], [-9, -9.18], [-8, -8.06], [-7, -6.94], [-6, -5.82], [-5, -4.71], [-4, -3.59], [-3, -2.47], [-2, -1.35], [-1, -0.24], [0, 0.88], [1, 2], [2, 3.12], [3, 4.24], [4, 5.35], [5, 6.47]] }
      ], marks: [{ x: 3, y: 6, label: '' }, { x: 4, y: 0, label: '2' }, { x: -1, y: 5, label: '3' }, { x: 2, y: -1, label: '4' }, { x: 3, y: 7, label: '5 above 1' }, { x: 0, y: -4, label: '6' }, { x: 4, y: 9, label: '7' }, { x: -9, y: -10, label: 'Month 8' }, { x: 3, y: 3, label: '9', below: true }, { x: 1, y: 5, label: '10' }], note: 'The numbers are the months. Nine points form a loose cloud on the right. Month 8 sits alone at the bottom left.' } },
      { p: 'The line of best fit is there only to guide the eye; how to calculate it is the subject of the later chapter on simple linear regression. Look at where the points are. Cover month 8 with your thumb and most of the slope seems to vanish. We test that suspicion next.' },
      { h3: 'Why investors care' },
      { p: 'Correlation is what makes diversification work. If two assets have a correlation below +1, their ups and downs do not fully line up, so a mix of them is less volatile than the average of the two. The lower the correlation, the greater the benefit. The chapter on the return and risk of a portfolio puts this into formulas.' },
      { trap: 'Correlation says how close the points are to a line, not how steep the line is. Two assets can have a correlation of +1 while one moves ten times as much as the other.' },
      { tip: 'On a BA II Plus, enter Alder’s returns as X and Birch’s as Y in the DATA list, then choose LIN in the STAT screen and scroll down to r. It shows 0.7500.' },
      { key: 'Correlation is covariance divided by both standard deviations: a unit-free figure from −1 to +1 for the direction and tightness of a straight-line relationship.' }
    ] },

    { id: 'limits-of-correlation', h: 'The limits of correlation', los: [2], blocks: [
      { p: 'Correlation is popular because it is one tidy number. That is also why it misleads. There are four ways it can go wrong, and the exam tests each of them in words.' },
      { h3: 'It only sees straight lines' },
      { p: 'Imagine a fund built to profit from big market moves in either direction, and to lose a little when nothing happens. Here is its return in five months, against the market.' },
      { table: { caption: 'An invented fund that likes big moves, returns in percent', head: ['Market return', 'Fund return', 'Market deviation (mean 0)', 'Fund deviation (mean 1)', 'Product'], rows: [
        ['−4', '5', '−4', '4', '−16'], ['−2', '−1', '−2', '−2', '4'], ['0', '−3', '0', '−4', '0'], ['2', '−1', '2', '−2', '−4'], ['4', '5', '4', '4', '16']
      ] } },
      { p: 'The products add up to `−16 + 4 + 0 − 4 + 16 = 0`, so the covariance and the correlation are both exactly zero. Yet if you know the market’s return you know the fund’s return perfectly. The relationship is total; it is just curved. **Zero correlation means no straight-line relationship. It does not mean that the variables are independent.**' },
      { fig: { type: 'line', title: 'A perfect relationship with a correlation of zero', x: 'Market return (%)', y: 'Fund return (%)', series: [
        { name: 'Fund', pts: [[-4, 5], [-2, -1], [0, -3], [2, -1], [4, 5]] }
      ], note: 'The fund gains when the market moves a lot either way. A straight line cannot describe a U shape, so correlation reports nothing.' } },
      { h3: 'Outliers can create it or hide it' },
      { p: 'Correlation is built from products of deviations, so one extreme pair can dominate it. Month 8 supplies 120 of the total of 152 in our covariance. Let us see what the other nine months say on their own.' },
      { worked: { title: 'Worked example: the correlation without month 8', setup: 'Drop month 8 and recompute everything on the nine months left. The means change, so the deviations do too.',
        steps: [
          'New means: Alder `19 ÷ 9 = 2.1111`, Birch `30 ÷ 9 = 3.3333`',
          'Squared deviations from the new means now add up to 24.8889 for Alder and 142 for Birch',
          'Products of the paired deviations now add up to 18.6667, so the covariance is `18.6667 ÷ 8 = 2.3333`',
          'New correlation: `18.6667 ÷ √(24.8889 × 142) = 18.6667 ÷ 59.449 = **0.314**`'
        ],
        answer: 'One month out of ten takes the correlation from 0.314 to 0.750. In ordinary months the two funds are only loosely linked; the high figure comes mostly from one shared crash.' } },
      { p: 'Which is right? Neither is an error in arithmetic. If month 8 was a data mistake, use 0.314. If it was real, it carries a warning: the two funds look like good diversifiers until a crisis, when both fall. Correlations between risky assets have often risen in market crises, which is just when diversification is needed most. So look at the scatter plot, compute the figure with and without the outlier, and say which you are reporting.' },
      { h3: 'Correlation is not causation, and may be spurious' },
      { p: 'A high correlation does not show that one variable causes the other. The cause could run the other way, or a third factor could drive both. A **spurious correlation** is one that exists in the data but does not reflect a real link between the two variables. There are three usual sources.' },
      { list: [
        '**Chance.** Test enough pairs of series against each other and some will line up by luck in that period. The link then disappears in new data.',
        '**A shared divisor.** Take two unrelated company figures and divide both by the same third figure, such as total assets. Whenever assets are small, both ratios are large. The ratios are correlated because of the calculation, not because the original figures are related.',
        '**A third variable.** Ice cream sales and drownings rise and fall together. Neither causes the other: hot weather drives both. Two shares may both follow the oil price without having any direct link.'
      ] },
      { h3: 'One number cannot describe a picture' },
      { p: 'Very different scatter plots can share the same correlation. In 1973 the statistician Francis Anscombe published four small data sets with nearly identical means, variances and correlations. One is an ordinary cloud, one a smooth curve, one a straight line spoiled by a single point, and one has almost all its points stacked at one value with a single outlier creating the slope. His advice still holds: draw the data first.' },
      { p: 'Finally, a sample correlation describes one period. It is an estimate, it can change as markets change, and a figure based on ten months deserves far less trust than one based on several hundred observations. Testing whether a correlation differs from zero by more than chance belongs to the chapter on estimation and hypothesis testing.' },
      { trap: 'Statements such as "the correlation is zero, so the two returns are unrelated" and "the correlation is 0.9, so X drives Y" are both false. The first ignores curved links. The second confuses moving together with causing.' },
      { key: 'Correlation can miss curved relationships, be created or hidden by outliers, arise by chance or through a third variable, and never proves causation, so look at the scatter plot first.' }
    ] },

    { id: 'report-card', h: 'Putting it together: a report card for two funds', los: [0, 1, 2, 3], blocks: [
      { p: 'Now we can answer the friend’s question from the start of the chapter properly. Here is everything we have worked out, side by side.' },
      { table: { caption: 'Ten months of Alder and Birch in one table', head: ['Measure', 'Alder', 'Birch', 'What it says'], rows: [
        ['Mean', '1%', '2%', 'Birch earned more in an average month'],
        ['Median', '2.5%', '4%', 'both typical months beat the mean'],
        ['Mode', '3%', '5%', 'the most common return'],
        ['Range', '13', '19', 'distance from worst to best'],
        ['Interquartile range', '3.5', '8.0', 'width of the middle half'],
        ['Mean absolute deviation', '2.6', '4.6', 'average distance from the mean'],
        ['Standard deviation', '3.89%', '5.79%', 'Birch is more volatile'],
        ['Coefficient of variation', '3.89', '2.90', 'Alder has more risk per unit of return'],
        ['Semi-deviation (target = mean)', '3.42%', '4.63%', 'spread on the losing side only'],
        ['Skewness', '−1.58', '−0.72', 'both lean to losses, Alder more'],
        ['Excess kurtosis', '1.48', '−0.73', 'Alder’s shocks are extreme by its own standards'],
        ['Correlation between them', '0.75', '0.75', 'falls to 0.31 without month 8']
      ] } },
      { p: 'A manager selling Alder could truthfully say, "lower volatility than Birch, and a typical month of 2.5%". An investor who has read this chapter would add the rest. The mean is only 1%, because one month took back most of the gains. The risk per unit of return is higher than Birch’s. And its surprises are large, and they are losses. Each number is correct. Only together do they tell the truth.' },
      { h3: 'Which measure for which question?' },
      { table: { caption: 'Choosing the right tool', head: ['The question', 'Use', 'Because'], rows: [
        ['What did it earn on average?', 'mean', 'every return counts'],
        ['What is a typical result when some values are extreme?', 'median, trimmed or winsorised mean', 'extremes do not drag them'],
        ['Where does this fund rank among its peers?', 'quantiles', 'they give a place in the queue'],
        ['How uncertain is the return?', 'standard deviation', 'it uses every deviation and works in later formulas'],
        ['Which has less risk for its return?', 'coefficient of variation', 'it has no units and allows for the mean'],
        ['How badly can it miss my target?', 'target semi-deviation', 'it ignores good surprises'],
        ['Are the surprises gains or losses?', 'skewness', 'cubes keep the sign'],
        ['How often do extremes happen?', 'kurtosis', 'fourth powers pick out the tails'],
        ['Does it move with my other holdings?', 'correlation, with a scatter plot', 'it is unit-free and shows direction']
      ] } },
      { h3: 'Moments: the thread through the chapter' },
      { p: 'You may notice one idea repeated. The mean averages the returns themselves. Variance averages the squares of the deviations, skewness the cubes, and kurtosis the fourth powers. Statisticians call these the first four **moments** of a distribution. Each higher power gives more weight to the extremes, which is why month 8 supplied 100 of 136 in the squares, but 10,000 of 10,228 in the fourth powers. The next chapter works with these same four moments for whole distributions, not only for samples.' },
      { fig: { type: 'flow', title: 'Four moments, four questions', steps: [['Mean', 'Where is the centre?'], ['Variance', 'How wide is the spread?'], ['Skewness', 'Which side has the long tail?'], ['Kurtosis', 'How fat are the tails?']] } },
      { tip: 'A quick order for any data question: sort the data, find the mean, list the deviations and check that they sum to zero, then square them. With those columns written down, every measure in this chapter is one or two lines away.' },
      { key: 'No single statistic describes an investment: read centre, spread, skew, tails and co-movement together before you judge it.' }
    ] }
  ],
  recap: [
    'The mean uses every observation and is pulled by extremes; the median is the middle sorted value and resists them; the mode is the most frequent value.',
    'A trimmed mean removes the extreme observations at both ends, and a winsorised mean replaces them with less extreme values and keeps n the same.',
    'To find the yth percentile, sort the data, compute the position `(n + 1) × y ÷ 100`, and interpolate between the two neighbours.',
    'The interquartile range is `Q₃ − Q₁`, and points more than 1.5 times that distance beyond the box of a box plot are flagged as outliers.',
    'The range uses two observations; the mean absolute deviation averages the distances from the mean and divides by n.',
    'Sample variance divides the squared deviations by n − 1, because measuring from the sample’s own mean makes them too small; standard deviation is its square root.',
    'The coefficient of variation is standard deviation divided by mean, and a lower figure means less risk per unit of return.',
    'Target semi-deviation counts only observations at or below the target but still divides by the full n − 1.',
    'Negative skew means frequent small gains, a few extreme losses, and mean below median below mode; positive skew is the reverse.',
    'Positive excess kurtosis means fat tails: extreme results are more common than a normal distribution predicts.',
    'Covariance shows the direction in which two variables move together, but its size depends on their units and volatility.',
    'Correlation is covariance divided by both standard deviations and always lies between −1 and +1.',
    'Zero correlation rules out only a straight-line link; outliers, chance and third variables can all distort it, and it never proves causation.'
  ],
  formulas: [
    ['Sample mean', 'Mean = Σ X_i ÷ n'],
    ['Location of a percentile', 'L_y = (n + 1) × y ÷ 100'],
    ['Interquartile range', 'IQR = Q₃ − Q₁'],
    ['Outlier fences', 'Lower = Q₁ − 1.5 × IQR; Upper = Q₃ + 1.5 × IQR'],
    ['Range', 'Range = Maximum − Minimum'],
    ['Mean absolute deviation (drop minus signs)', 'MAD = Σ (Absolute deviation from the mean) ÷ n'],
    ['Sample variance', 's² = Σ (X_i − Mean)² ÷ (n − 1)'],
    ['Sample standard deviation', 's = √(s²)'],
    ['Coefficient of variation', 'CV = s ÷ Mean'],
    ['Target semi-deviation (observations at or below target B only)', 's_target = √(Σ (X_i − B)² ÷ (n − 1))'],
    ['Sample skewness', 'Skewness ≈ (1 ÷ n) × Σ (X_i − Mean)³ ÷ s³'],
    ['Sample excess kurtosis', 'Excess kurtosis ≈ (1 ÷ n) × Σ (X_i − Mean)^4 ÷ s^4 − 3'],
    ['Sample covariance', 's_(XY) = Σ (X_i − Mean_X)(Y_i − Mean_Y) ÷ (n − 1)'],
    ['Sample correlation', 'r_(XY) = s_(XY) ÷ (s_X × s_Y)']
  ],
  glossary: [
    ['Population and sample', 'A population is every member of a group; a sample is the part of it that you observe.'],
    ['Arithmetic mean', 'The sum of the observations divided by their number.'],
    ['Median', 'The middle value of sorted data.'],
    ['Mode', 'The value that appears most often; the modal interval is the most frequent range of values.'],
    ['Outlier', 'An observation unusually far from the rest.'],
    ['Trimmed mean', 'A mean taken after removing a stated percentage of the lowest and highest observations.'],
    ['Winsorised mean', 'A mean taken after replacing the extreme observations with less extreme cut-off values.'],
    ['Quantile', 'A value at or below which a stated fraction of the data lies; quartiles, quintiles, deciles and percentiles are examples.'],
    ['Linear interpolation', 'Estimating a value between two known values by moving in proportion to the distance.'],
    ['Interquartile range', 'The third quartile minus the first, the width of the middle half of the data.'],
    ['Box and whisker plot', 'A picture of the quartiles, the median, the reach of the data and any outliers.'],
    ['Dispersion', 'How spread out observations are around their centre.'],
    ['Mean absolute deviation', 'The average distance of observations from the mean, ignoring sign.'],
    ['Variance', 'The average squared deviation from the mean, using n − 1 for a sample.'],
    ['Standard deviation', 'The square root of variance, in the units of the data; called volatility for returns.'],
    ['Degrees of freedom', 'The number of independent pieces of information left for an estimate, n − 1 for a sample variance.'],
    ['Coefficient of variation', 'Standard deviation divided by mean, a unit-free measure of relative dispersion.'],
    ['Target semi-deviation', 'A dispersion measure that uses only observations at or below a chosen target.'],
    ['Skewness', 'A measure of how far a distribution leans to one side; its sign follows the long tail.'],
    ['Excess kurtosis', 'Kurtosis minus 3, the weight of the tails compared with a normal distribution.'],
    ['Leptokurtic', 'Having fatter tails than a normal distribution, with excess kurtosis above zero.'],
    ['Covariance', 'The average product of the paired deviations of two variables from their means.'],
    ['Correlation coefficient', 'Covariance divided by both standard deviations, a figure from −1 to +1.'],
    ['Scatter plot', 'A chart with one point for each pair of observations of two variables.'],
    ['Spurious correlation', 'A correlation in the data that does not reflect a real link between the variables.']
  ],
  checks: [
    ['[3,4,-1,2,3,0,4,-9,3,1].reduce((a,b)=>a+b,0)/10', '1%'],
    ['[6,0,5,-1,7,-4,9,-10,3,5].reduce((a,b)=>a+b,0)/10', '2%'],
    ['(10+9)/9', '2.11'],
    ['(10-31)/10', '−2.1'],
    ['(2+3)/2', '2.5%'],
    ['(3+5)/2', '4%'],
    ['(3+0)/2', '1.5'],
    ['(10+9-4)/8', '1.875%'],
    ['(10+9-1)/10', '1.8%'],
    ['11*0.25', '2.75'],
    ['11*0.75', '8.25'],
    ['11*0.2', '2.2'],
    ['11*0.1', '1.1'],
    ['-1*0.25+0*0.75', '−0.25%'],
    ['3*0.75+4*0.25', '3.25%'],
    ['-1*0.8+0*0.2', '−0.8%'],
    ['-9*0.9-1*0.1', '−8.2%'],
    ['3.25+0.25', '3.5'],
    ['-0.25-1.5*3.5', '−5.5%'],
    ['3.25+1.5*3.5', '8.5%'],
    ['-4*0.25-1*0.75', '−1.75%'],
    ['6*0.75+7*0.25', '6.25%'],
    ['-1.75-1.5*8', '−13.75%'],
    ['6.25+1.5*8', '18.25%'],
    ['4+9', '13'],
    ['9+10', '19'],
    ['[3,4,-1,2,3,0,4,-9,3,1].reduce((a,x)=>a+Math.abs(x-1),0)/10', '2.6'],
    ['[6,0,5,-1,7,-4,9,-10,3,5].reduce((a,x)=>a+Math.abs(x-2),0)/10', '4.6'],
    ['[3,4,-1,2,3,0,4,-9,3,1].reduce((a,x)=>a+x*x,0)-10*1', '136'],
    ['[6,0,5,-1,7,-4,9,-10,3,5].reduce((a,x)=>a+x*x,0)-10*4', '302'],
    ['136/9', '15.1111'],
    ['Math.sqrt(136/9)', '3.8873'],
    ['302/9', '33.5556'],
    ['Math.sqrt(302/9)', '5.7927'],
    ['(4+0+4)/3', '2.6667'],
    ['[2,4,6].flatMap(a=>[2,4,6].map(b=>(a-b)**2/2)).reduce((a,b)=>a+b,0)/9', '2.6667'],
    ['[2,4,6].flatMap(a=>[2,4,6].map(b=>(a-b)**2/2/2)).reduce((a,b)=>a+b,0)/9', '1.3333'],
    ['136/10', '13.6'],
    ['Math.sqrt(13.6)', '3.6878'],
    ['0.01-136/9/10000/2', '0.009244'],
    ['100*([3,4,-1,2,3,0,4,-9,3,1].reduce((a,x)=>a*(1+x/100),1)**0.1-1)', '0.929%'],
    ['Math.sqrt(136/9)/1', '3.89'],
    ['Math.sqrt(302/9)/2', '2.90'],
    ['60000/400000', '0.15'],
    ['400/5000', '0.08'],
    ['1/0.01', '100'],
    ['1/Math.sqrt(136/9)', '0.26'],
    ['2/Math.sqrt(302/9)', '0.35'],
    ['82/9', '9.1111'],
    ['Math.sqrt([3,4,-1,2,3,0,4,-9,3,1].filter(x=>x<=0).reduce((a,x)=>a+x*x,0)/9)', '3.0185%'],
    ['105/9', '11.6667'],
    ['Math.sqrt([3,4,-1,2,3,0,4,-9,3,1].filter(x=>x<=1).reduce((a,x)=>a+(x-1)**2,0)/9)', '3.4157%'],
    ['Math.sqrt([3,4,-1,2,3,0,4,-9,3,1].filter(x=>x<=2).reduce((a,x)=>a+(x-2)**2,0)/9)', '3.8730%'],
    ['Math.sqrt(0.5)', '0.7071'],
    ['Math.sqrt(105/136)', '0.8787'],
    ['Math.sqrt([6,0,5,-1,7,-4,9,-10,3,5].filter(x=>x<=2).reduce((a,x)=>a+(x-2)**2,0)/9)', '4.6308%'],
    ['Math.sqrt(193/302)', '0.7994'],
    ['[3,4,-1,2,3,0,4,-9,3,1].reduce((a,x)=>a+(x-1)**3,0)', '−930'],
    ['(136/9)**1.5', '58.741'],
    ['-93/(136/9)**1.5', '−1.583'],
    ['[6,0,5,-1,7,-4,9,-10,3,5].reduce((a,x)=>a+(x-2)**3,0)', '−1,392'],
    ['-139.2/(302/9)**1.5', '−0.716'],
    ['[3,4,-1,2,3,0,4,-9,3,1].reduce((a,x)=>a+(x-1)**4,0)', '10,228'],
    ['(136/9)**2', '228.346'],
    ['1022.8/(136/9)**2', '4.479'],
    ['1022.8/(136/9)**2-3', '1.479'],
    ['[6,0,5,-1,7,-4,9,-10,3,5].reduce((a,x)=>a+(x-2)**4,0)', '25,574'],
    ['(302/9)**2', '1,125.98'],
    ['2557.4/(302/9)**2', '2.271'],
    ['2557.4/(302/9)**2-3', '−0.729'],
    ['100*(1-(2/Math.PI)*(t=>t+Math.sin(t)*(Math.cos(t)+2/3*Math.cos(t)**3))(Math.atan(1/Math.sqrt(3))))', '25.32%'],
    ['100*(1-(2/Math.PI)*(t=>t+Math.sin(t)*(Math.cos(t)+2/3*Math.cos(t)**3))(Math.atan(2/Math.sqrt(3))))', '4.93%'],
    ['100*(1-(2/Math.PI)*(t=>t+Math.sin(t)*(Math.cos(t)+2/3*Math.cos(t)**3))(Math.atan(3/Math.sqrt(3))))', '1.17%'],
    ['100*(1-(2/Math.PI)*(t=>t+Math.sin(t)*(Math.cos(t)+2/3*Math.cos(t)**3))(Math.atan(4/Math.sqrt(3))))', '0.3573%'],
    ['100*(z=>{let s=0,h=1e-4;for(let x=z+h/2;x<9;x+=h)s+=Math.exp(-x*x/2)*h;return 2*s/Math.sqrt(2*Math.PI)})(1)', '31.73%'],
    ['100*(z=>{let s=0,h=1e-4;for(let x=z+h/2;x<9;x+=h)s+=Math.exp(-x*x/2)*h;return 2*s/Math.sqrt(2*Math.PI)})(2)', '4.55%'],
    ['100*(z=>{let s=0,h=1e-4;for(let x=z+h/2;x<9;x+=h)s+=Math.exp(-x*x/2)*h;return 2*s/Math.sqrt(2*Math.PI)})(3)', '0.27%'],
    ['100*(z=>{let s=0,h=1e-4;for(let x=z+h/2;x<9;x+=h)s+=Math.exp(-x*x/2)*h;return 2*s/Math.sqrt(2*Math.PI)})(4)', '0.0063%'],
    ['0.35728/0.0063342', '56'],
    ['10/72*-930/(136/9)**1.5', '−2.20'],
    ['110/504*10228/(136/9)**2-3*81/56', '5.44'],
    ['((a,b)=>a.reduce((s,x,i)=>s+x*b[i],0)-10*1*2)([3,4,-1,2,3,0,4,-9,3,1],[6,0,5,-1,7,-4,9,-10,3,5])', '152'],
    ['152/9', '16.8889'],
    ['152/9/10000', '0.00168889'],
    ['2*152/9', '33.7778'],
    ['Math.sqrt(136*302)/9', '22.518'],
    ['Math.sqrt(136*302)', '202.66'],
    ['152/Math.sqrt(136*302)', '0.750'],
    ['-0.3*4*6', '−7.2'],
    ['-0.3*0.04*0.06', '−0.00072'],
    ['19/9', '2.1111'],
    ['30/9', '3.3333'],
    ['[3,4,-1,2,3,0,4,3,1].reduce((a,x)=>a+(x-19/9)**2,0)', '24.8889'],
    ['[6,0,5,-1,7,-4,9,3,5].reduce((a,x)=>a+(x-30/9)**2,0)', '142'],
    ['((a,b)=>a.reduce((s,x,i)=>s+x*b[i],0)-19*30/9)([3,4,-1,2,3,0,4,3,1],[6,0,5,-1,7,-4,9,3,5])', '18.6667'],
    ['(152-120-10*12/9)/8', '2.3333'],
    ['Math.sqrt((136-100-100/9)*(302-144-144/9))', '59.449'],
    ['(152-120-10*12/9)/Math.sqrt((136-100-100/9)*(302-144-144/9))', '0.314']
  ]
});
