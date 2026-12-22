/* Level II Quantitative Methods, Learning Module 6: Machine Learning.
   Original teaching text written for this site. */
LESSON('r2-quant-06', {
  minutes: 140,
  why: 'Regression starts with a shape you choose and asks how well the data fit it. Machine learning turns that round: it lets the data suggest the shape, which is powerful and also dangerous, because a flexible method can learn noise as easily as signal. This chapter teaches you what each main method does, works each one by hand on a handful of numbers so that nothing stays a black box, and shows you how to tell a model that has learned from one that has memorised. The exam rarely asks for heavy arithmetic here: it gives you a problem and asks which method fits it, what has gone wrong, and how to put it right. The next module, on big data projects, builds on all of it.',
  before: ['r2-quant-01', 'r2-quant-02', 'r2-quant-04', 'r1-quant-11'],
  outcomes: [
    'Describe supervised learning, unsupervised learning and deep learning, and tell them apart from each other and from traditional statistics',
    'Describe overfitting, explain where out-of-sample error comes from, and identify the ways to reduce overfitting',
    'Describe the main supervised algorithms (penalised regression, support vector machines, k-nearest neighbour, classification and regression trees, ensembles and random forests) and decide which problems each suits best',
    'Describe the main unsupervised algorithms (principal components analysis, k-means clustering and hierarchical clustering) and decide which problems each suits best',
    'Describe neural networks, deep learning nets and reinforcement learning'
  ],
  sections: [
    { id: 'what-is-ml', h: 'What machine learning is, and how it differs from statistics', los: [0], blocks: [
      { p: '**Machine learning** is a set of methods that let a computer find a pattern in data and then apply that pattern to new data, without a person writing down the rule in advance. A useful short version is: find the pattern, apply the pattern. The second half matters as much as the first, because a pattern that works only on the data it came from is worth nothing to an investor.' },
      { eg: 'A parent does not teach a child to recognise dogs by listing rules about ears and tails. The child sees many animals, is told "dog" or "not a dog", and soon recognises breeds never seen before. Machine learning works the same way: examples first, rule second.' },
      { p: 'Compare this with the regression modules you have just finished. In a multiple regression, you choose the variables, you assume the relationship is linear, and you assume the errors behave in a certain way. The data then fill in the coefficients, and the assumptions let you attach standard errors and test hypotheses. This is the traditional **statistical approach**: start from a structure, then estimate and test it.' },
      { p: 'Machine learning makes far fewer assumptions. It does not usually need the data to follow a known probability distribution, and many methods do not assume any particular shape for the relationship. The aim shifts too: from explaining how variables are related and testing whether a coefficient is significant, to predicting well on cases the model has not seen.' },
      { fig: { type: 'sides', title: 'Two starting points', left: ['Traditional statistics', ['Choose a structure, such as a straight line', 'Assume how the errors are distributed', 'Estimate a few parameters and test them', 'Main question: is this relationship real?']], right: ['Machine learning', ['Let an algorithm search for the structure', 'Few or no distribution assumptions', 'Judge it by its errors on unseen data', 'Main question: does this predict well?']] } },
      { p: 'Machine learning earns its place when a problem has many variables (called **high dimensionality**), when relationships are strongly non-linear, or when variables work in combination. Suppose high debt is harmless when profits are steady and dangerous when they swing. A linear regression misses that unless you think of adding the interaction yourself. A tree or a neural network can find it unprompted.' },
      { list: [
        '**The gain:** complex, non-linear and combined effects can be found without being specified first.',
        '**The first cost:** flexible methods need a lot of data and can fit noise. This is overfitting, the central risk of the chapter.',
        '**The second cost:** the result can be hard to explain. A model whose reasoning cannot be seen is called a **black box**, which is a real problem when a client, a regulator or an investment committee asks why.'
      ] },
      { p: 'Throughout the chapter we follow Harrow Lane Credit, an invented bond team. It holds data on 1,000 corporate issuers: debt relative to earnings (leverage), interest coverage, size, margins and more. It wants to know which issuers will be downgraded in the next year, what yield spread each should pay, and which issuers behave alike. Those three questions turn out to be three different kinds of machine learning problem.' },
      { trap: 'Statistics and machine learning overlap: linear regression is used in both. Do not mark a method as "not machine learning" because it is familiar. The difference lies in the assumptions made, the goal, and how success is judged.' },
      { key: 'Statistics starts with an assumed structure and tests it; machine learning searches for the structure with few assumptions and is judged by how well it predicts data it has not seen.' }
    ] },

    { id: 'families', h: 'The families: supervised, unsupervised and deep learning', los: [0], blocks: [
      { p: 'Almost every exam question on this topic starts with one test: **does the data come with the right answers attached?** If each past case carries the outcome you want to predict, the data are **labelled**. If you only have descriptions of the cases and no outcome, the data are **unlabelled**.' },
      { def: ['Target and features', 'The target (written Y, also called the dependent variable or label) is what you want to predict. The features (written X, also called independent or explanatory variables) are the characteristics used to predict it.'] },
      { h3: 'Supervised learning' },
      { p: '**Supervised learning** uses labelled data. The algorithm sees many pairs of features and known targets, and learns a rule that turns one into the other. It is "supervised" because the known answers act like a teacher marking each attempt. The rule is then used on new cases whose target is unknown.' },
      { p: 'Supervised problems split into two by the kind of target. If the target is a continuous number, such as a return, a price or a spread, the problem is **regression**. If the target is a category or a rank, such as downgraded or not, or a credit rating from A to D, the problem is **classification**.' },
      { table: { caption: 'The target decides the type of supervised problem', head: ['Harrow Lane’s question', 'Target', 'Type'], rows: [
        ['What spread should this bond pay?', 'A number, such as 2.4%', 'Regression'],
        ['Will the issuer be downgraded within a year?', 'Yes or no', 'Classification (binary)'],
        ['Which rating will it have next year?', 'One of several ranked grades', 'Classification (several ordered classes)'],
        ['How much will earnings grow?', 'A number, such as 6%', 'Regression']
      ] } },
      { trap: 'In machine learning, "regression" means that the target is continuous. It does not mean that the method is linear regression. And logistic regression, despite its name, is mostly used for classification, because its target is a category.' },
      { h3: 'Unsupervised learning' },
      { p: '**Unsupervised learning** has features but no target. Nobody tells the algorithm what the right answer is; it looks for structure in the features themselves. There are two main jobs. **Dimension reduction** squeezes many features into a few while keeping most of the information. **Clustering** sorts observations into groups so that members of a group are alike and the groups differ.' },
      { eg: 'Imagine a box of a thousand unlabelled holiday photos. Sorting them into piles that look alike is clustering: you invent the piles as you go. If someone had already written "beach" or "mountain" on the back of half of them and asked you to label the rest, that would be classification.' },
      { h3: 'Deep learning and reinforcement learning' },
      { p: '**Neural networks** are flexible models built from layers of simple connected units. **Deep learning** uses neural networks with many layers, and handles very complex jobs such as reading images, speech and text. **Reinforcement learning** has a program, called an agent, learn by trial and error which actions earn the most reward.' },
      { p: 'Deep learning uses neural networks by definition, and reinforcement learning often does. Neural networks can be trained with labels, for regression or classification, and can also be used without them.' },
      { table: { caption: 'Which algorithms belong where', head: ['Family', 'Target known?', 'Job', 'Algorithms in this chapter'], rows: [
        ['Supervised', 'Yes, continuous', 'Regression', 'Penalised regression and LASSO, k-nearest neighbour, regression trees, random forest, neural networks'],
        ['Supervised', 'Yes, categories', 'Classification', 'Support vector machine, k-nearest neighbour, classification trees, random forest, neural networks'],
        ['Unsupervised', 'No', 'Dimension reduction', 'Principal components analysis'],
        ['Unsupervised', 'No', 'Clustering', 'k-means, hierarchical clustering'],
        ['Reinforcement', 'No labels, but rewards', 'Choosing actions', 'Agents that learn by trial and error, often with deep networks']
      ] } },
      { tip: 'Read the vignette for two clues: is there a known outcome (supervised or not), and is that outcome a number or a category (regression or classification)? Those two answers remove most of the wrong options.' },
      { key: 'Labels mean supervised learning, where a numerical target is regression and a categorical target is classification; no labels means unsupervised learning, where the jobs are dimension reduction and clustering.' }
    ] },

    { id: 'samples', h: 'Training, validation and test samples', los: [0, 1], blocks: [
      { p: 'A model is only useful if it works on data it has never seen. So before any modelling starts, the data are split into parts with different jobs. If you judge a model on the same data it learned from, you are asking a student to sit an exam made of the exact questions they practised with.' },
      { list: [
        '**Training sample:** used to fit the model. Errors measured here are called in-sample errors.',
        '**Validation sample:** used to compare models and tune their settings. The model did not learn from these cases, so its errors here show whether the pattern carries over.',
        '**Test sample:** used once, at the end, to estimate how the finished model will do on new data. Errors here and in the validation sample are out-of-sample errors.'
      ] },
      { eg: 'The training sample is the textbook with answers. The validation sample is the set of mock exams you use to decide how to study. The test sample is the real exam: you sit it once, and you do not change your method and sit it again until you like the mark.' },
      { p: 'Two kinds of number appear in a model. A **parameter** is learned from the training data, such as a regression coefficient. A **hyperparameter** is a setting that a person fixes before training, such as how many neighbours to look at or how deep a tree may grow. Parameters come from the training sample. Hyperparameters are chosen with the validation sample.' },
      { def: ['Hyperparameter', 'A model setting whose value is chosen by the researcher before learning begins and is not estimated from the training data. Examples: the penalty strength in LASSO, k in k-nearest neighbour, the maximum depth of a tree, the learning rate of a neural network.'] },
      { worked: { title: 'Worked example: choosing and then judging a model', setup: 'Harrow Lane splits its 1,000 issuers at random: 60% for training, 20% for validation and 20% for testing. Three candidate models predict downgrades. The share of issuers classified correctly is: model A, 74% in training and 73% in validation; model B, 86% and 82%; model C, 99% and 70%.',
        steps: [
          'Size of each sample: `1,000 × 0.60 = 600` for training, `1,000 × 0.20 = 200` for validation and 200 for testing',
          'Do not pick by training accuracy. Model C looks best at 99%, but it falls to 70% on cases it has not seen',
          'The drop for each model: A `74 − 73 = 1` point, B `86 − 82 = 4` points, C `99 − 70 = **29**` points',
          'Pick the best validation accuracy: model B at 82%',
          'Now run model B once on the 200 test issuers. Suppose it classifies 160 correctly: `160 ÷ 200 = **80%**`'
        ],
        answer: 'Harrow Lane should expect model B to be right about 80% of the time on new issuers, not 86% or even 82%. The validation figure is slightly flattering, because B was chosen for doing well on that sample.' } },
      { p: 'Why does validation accuracy flatter the winner? If you try fifty models on one validation sample, one of them will suit that sample partly by luck. The test sample was not used in any choice, so it gives a clean reading. Once you go back and adjust the model after seeing test results, the test sample has turned into another validation sample and its protection is gone.' },
      { trap: 'With financial data, order matters. If you train on 2024 and validate on 2022, the model has seen the future. For time series, train on earlier dates and test on later ones. In the same way, any averages used to scale the features must come from the training sample alone, or information leaks across the split.' },
      { key: 'Fit on the training sample, choose on the validation sample, and judge once on the test sample; only out-of-sample results tell you whether the model has learned something general.' }
    ] },

    { id: 'overfitting', h: 'Overfitting and generalisation', los: [1], blocks: [
      { p: 'Every data set contains two things mixed together: **signal**, the real pattern that will repeat, and **noise**, the random part that will not. A good model captures the signal and ignores the noise. When it does, we say that it **generalises**: it performs about as well on new data as it did on the training data.' },
      { def: ['Overfitting', 'Fitting a model so closely to the training sample that it learns the noise as well as the signal. In-sample errors are very small; out-of-sample errors are much larger.'] },
      { def: ['Underfitting', 'Using a model too simple to capture the real pattern, such as a straight line for a curved relationship. Errors are large both in the training sample and outside it.'] },
      { eg: 'A tailor who fits a suit to you while you are holding your breath, one shoulder raised, makes a suit that is perfect for that one second and useless afterwards. That is overfitting. A tailor who hands every customer the same loose sack is underfitting. A good suit follows your shape and leaves out the pose.' },
      { p: 'You can watch overfitting happen with only four numbers. Harrow Lane wants to predict a bond’s spread from its issuer’s leverage, and has four issuers to learn from.' },
      { table: { caption: 'Four training issuers', head: ['Leverage (x)', 'Spread, % (y)'], rows: [['1', '2.1'], ['2', '2.7'], ['3', '4.3'], ['4', '4.9']] } },
      { worked: { title: 'Worked example: a straight line against a perfect curve', setup: 'Model 1 is the least squares line. Model 2 is a cubic curve, which has four coefficients and so can pass exactly through four points. A fifth issuer, with leverage of 5, then turns out to have a spread of 6.2%. Compare the two.',
        steps: [
          'Average leverage is 2.5 and average spread is 3.5',
          'Slope numerator: `(−1.5) × (−1.4) + (−0.5) × (−0.8) + 0.5 × 0.8 + 1.5 × 1.4 = 5.0`',
          'Slope denominator: `(−1.5)² + (−0.5)² + 0.5² + 1.5² = 5.0`, so the slope is `5.0 ÷ 5.0 = 1.0`',
          'Intercept: `3.5 − 1.0 × 2.5 = 1.0`. Model 1 is therefore: spread = 1.0 + 1.0 × leverage',
          'Model 1 fits 2, 3, 4 and 5, so its training errors are 0.1, −0.3, 0.3 and −0.1. The mean squared error is `(0.01 + 0.09 + 0.09 + 0.01) ÷ 4 = 0.05`',
          'Model 2 passes through all four points, so its training error is exactly 0',
          'New issuer, model 1: `1.0 + 1.0 × 5 = 6.0`. The error is `6.2 − 6.0 = **0.2**`',
          'New issuer, model 2: the cubic through the four points gives 2.5 at a leverage of 5. The error is `6.2 − 2.5 = **3.7**`'
        ],
        answer: 'The model with a perfect training record misses by 3.7 percentage points; the simple line misses by 0.2. Model 2 treated each small wobble in the four points as part of the pattern, so past the last point it dives downwards for no economic reason.' } },
      { fig: { type: 'line', title: 'The cubic hits every training point and then dives', x: 'Leverage', y: 'Spread (%)', series: [{ name: 'Straight line', pts: [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6]] }, { name: 'Cubic', pts: [[1, 2.1], [1.5, 2.15], [2, 2.7], [2.5, 3.5], [3, 4.3], [3.5, 4.85], [4, 4.9], [4.5, 4.2], [5, 2.5]] }], xTicks: [1, 2, 3, 4, 5], marks: [{ x: 5, y: 6.2, label: 'New issuer, 6.2' }], note: 'The training issuers sit at leverage 1 to 4. The curve touches all four; the line touches none, yet predicts the fifth far better.' } },
      { p: 'Overfitting becomes more likely when the model is more complex (more features, more parameters, more branches), when there are few observations for that complexity, and when the data are noisy. Financial returns are very noisy, so overfitting is the normal danger in investment work, not a rare accident.' },
      { trap: 'A very high in-sample fit is a warning, not a reward. If a vignette says that a model explains nearly all of the training data and little of the new data, the answer is overfitting. If it does badly on both, the answer is underfitting.' },
      { key: 'An overfitted model has learned the noise, so it has tiny errors in the training sample and large errors outside it; an underfitted model does badly everywhere.' }
    ] },

    { id: 'error-sources', h: 'Bias error, variance error and base error', los: [1], blocks: [
      { p: 'When a model misses on new data, the miss has three possible causes. Naming them tells you what to do about it.' },
      { list: [
        '**Bias error:** the model is too simple or makes wrong assumptions, so it cannot fit even the training data well. High bias goes with underfitting and shows up as a high in-sample error.',
        '**Variance error:** the model reacts too strongly to the particular training sample it was given. Train it on a different sample and you get quite different predictions. High variance goes with overfitting and shows up as a high out-of-sample error.',
        '**Base error:** the randomness in the data itself. No model can remove it.'
      ] },
      { formula: 'Out-of-sample error = Bias error + Variance error + Base error', name: 'Where out-of-sample error comes from', where: 'Only the first two can be managed. They pull in opposite directions as a model becomes more complex.' },
      { eg: 'Picture darts thrown at a board. Bias is a thrower whose darts all land in a tight group, but to the left of the bull. Variance is a thrower whose darts are centred on the bull but scattered widely. Base error is a gusty wind that moves every dart a little, whoever throws it.' },
      { h3: 'The complexity trade-off' },
      { p: 'Take a simple model and make it steadily more complex. Bias error falls, because the model can follow the true pattern more closely. Variance error rises, because the model has more freedom to chase noise. At first the fall in bias is the larger effect, so total error drops. Later the rise in variance wins, and total error climbs. The best model sits at the bottom of that U shape. A plot of error against complexity is called a **fitting curve**.' },
      { table: { caption: 'Harrow Lane’s spread model at six levels of complexity (error scores, where lower is better)', head: ['Complexity', 'Bias error', 'Variance error', 'Base error', 'Out-of-sample error', 'In-sample error'], rows: [
        ['1', '9.0', '0.3', '2.0', '11.3', '10.6'],
        ['2', '5.0', '0.7', '2.0', '7.7', '6.6'],
        ['3', '3.0', '1.2', '2.0', '6.2', '4.4'],
        ['4', '2.0', '2.4', '2.0', '6.4', '3.1'],
        ['5', '1.5', '4.0', '2.0', '7.5', '1.9'],
        ['6', '1.2', '6.5', '2.0', '9.7', '0.8']
      ] } },
      { worked: { title: 'Worked example: finding the best complexity', setup: 'Use the table to compare levels 2, 3, 4 and 6.',
        steps: [
          'Level 2: `5.0 + 0.7 + 2.0 = 7.7`',
          'Level 3: `3.0 + 1.2 + 2.0 = **6.2**`',
          'Level 4: `2.0 + 2.4 + 2.0 = 6.4`',
          'From level 3 to level 4, bias falls by `3.0 − 2.0 = 1.0` but variance rises by `2.4 − 1.2 = 1.2`, so the total rises by 0.2',
          'Level 6 has the lowest in-sample error, 0.8, yet its out-of-sample error is `1.2 + 6.5 + 2.0 = 9.7`'
        ],
        answer: 'Level 3 is best, even though levels 4, 5 and 6 all fit the training data more closely. Stop adding complexity when the next step adds more variance than it removes bias.' } },
      { fig: { type: 'line', title: 'The fitting curve: out-of-sample error is a U, in-sample error only falls', x: 'Model complexity', y: 'Error', series: [{ name: 'Out-of-sample', pts: [[1, 11.3], [2, 7.7], [3, 6.2], [4, 6.4], [5, 7.5], [6, 9.7]] }, { name: 'In-sample', pts: [[1, 10.6], [2, 6.6], [3, 4.4], [4, 3.1], [5, 1.9], [6, 0.8]], dash: true }], marks: [{ x: 3, y: 6.2, label: 'Best: level 3', below: true }], note: 'The gap between the two lines is the sign of overfitting. It widens as complexity grows.' } },
      { p: 'Different methods sit at different places on this scale. Linear models tend to have more bias error and less variance error: they are stable but may be too simple. Non-linear models, such as deep trees and neural networks, tend to have less bias and more variance: they are flexible but restless.' },
      { trap: 'Do not mix up the two words. High **bias** means a bad fit in the training sample itself. High **variance** means a good fit in the training sample that does not carry over. "Accurate in training, poor in validation" is variance.' },
      { key: 'Out-of-sample error is bias plus variance plus base error; more complexity trades bias for variance, and the best model is where their total is lowest.' }
    ] },

    { id: 'learning-curves', h: 'Learning curves: diagnosing a model by adding data', los: [1], blocks: [
      { p: 'A fitting curve changes the complexity and holds the data still. A **learning curve** does the opposite: it keeps the same model and gives it more and more training data, and plots the accuracy (1 minus the error rate) in the training sample and in the validation sample. The shape tells you whether your problem is bias or variance.' },
      { p: 'Start with what always happens. With a tiny training sample, a model fits it easily, so training accuracy is high and validation accuracy is poor. As the sample grows, training accuracy drifts down, because more cases are harder to fit perfectly. Validation accuracy climbs, because the model has seen more of the real pattern. What matters is where the two lines settle, compared with each other and with the accuracy you need.' },
      { table: { caption: 'Harrow Lane needs 85% accuracy. Three models, trained on more and more issuers', head: ['Training issuers', 'Model P: training / validation', 'Model Q: training / validation', 'Model R: training / validation'], rows: [
        ['100', '80% / 60%', '99% / 58%', '95% / 66%'],
        ['200', '76% / 66%', '98% / 65%', '92% / 76%'],
        ['400', '73% / 69%', '97% / 71%', '89% / 83%'],
        ['600', '72% / 70%', '96% / 75%', '88% / 86%']
      ] } },
      { list: [
        '**Model P, high bias:** the two lines have nearly met (72% and 70%), but well below the 85% needed. The model is too simple. More data will not help, because it has already learned all that it is able to. Use a more flexible model or better features.',
        '**Model Q, high variance:** training accuracy is excellent (96%) and validation accuracy is far behind (75%). The gap is `96 − 75 = 21` points and is closing slowly. More data would help, and so would a simpler model or a stronger penalty.',
        '**Model R, a good balance:** the lines have come together (88% and 86%) and both are above 85%. The model generalises.'
      ] },
      { fig: { type: 'line', title: 'Model Q: a wide gap between the lines is variance error', x: 'Training issuers', y: 'Accuracy (%)', series: [{ name: 'Training', pts: [[100, 99], [200, 98], [400, 97], [600, 96]] }, { name: 'Validation', pts: [[100, 58], [200, 65], [400, 71], [600, 75]] }, { name: 'Accuracy needed', pts: [[100, 85], [600, 85]], dash: true }], note: 'The validation line is still rising, so more data should help. A model with high bias would show two lines that have met below the dashed one.' } },
      { eg: 'If a pupil scores 50% on both homework and exams, more homework of the same kind will not help: they need a different way of learning the subject. If a pupil scores 100% on homework and 50% in exams, they are memorising, and a wider range of questions is exactly what they need.' },
      { trap: '"Collect more data" is the right cure for variance and the wrong cure for bias. Check whether the two lines have already met before you choose it.' },
      { key: 'On a learning curve, two lines that meet too low mean bias (change the model), a wide gap between them means variance (more data or less complexity), and lines that meet above the target mean a good fit.' }
    ] },

    { id: 'prevention', h: 'Preventing overfitting: complexity penalties and cross-validation', los: [1], blocks: [
      { p: 'There are two main defences. The first limits the model: do not let it become more complex than it needs to be. The second improves the check: sample the data well, so that you find out about overfitting before the money does.' },
      { h3: 'Defence 1: put a price on complexity' },
      { p: 'The idea is an old one: prefer the simplest explanation that works. In practice, a **complexity penalty** (also called **regularisation**) is added to what the algorithm is trying to minimise. Every extra feature, branch or large coefficient then has a cost, and gets in only if it reduces the error by more than that cost. LASSO charges for the size of its coefficients, and a tree can be charged for its branches.' },
      { h3: 'Defence 2: cross-validation' },
      { p: 'Setting data aside has a price. The validation and test cases are not available for training, and with a small data set that hurts. This is the **holdout sample problem**: the more you hold out, the less you have to learn from. **Cross-validation** eases it by letting the same observations take turns in training and in validation.' },
      { def: ['k-fold cross-validation', 'Shuffle the data (leaving out the final test sample) and divide it into k equal parts, or folds. Train on k − 1 folds and measure the error on the remaining one. Repeat k times, so that each fold is the validation sample once. The average of the k errors estimates the out-of-sample error.'] },
      { formula: 'CV error = (1 ÷ k) × Σ_(j=1)^k E_j', name: 'Cross-validation error', vars: [['k', 'number of folds, often 5 or 10'], ['E_j', 'validation error when fold j is held out']] },
      { p: 'Every observation is used for validation exactly once and for training `k − 1` times. That makes full use of limited data, and an average over several validation samples depends much less on one lucky or unlucky split.' },
      { table: { caption: 'Six issuers in three folds', head: ['Issuer', 'Leverage (x)', 'Spread, % (y)', 'Fold'], rows: [
        ['1', '1.0', '1.5', '1'], ['2', '1.8', '1.9', '2'], ['3', '3.0', '3.9', '3'], ['4', '4.0', '4.4', '1'], ['5', '5.2', '6.6', '2'], ['6', '6.0', '6.9', '3']
      ] } },
      { worked: { title: 'Worked example: 3-fold cross-validation by hand', setup: 'Compare two models. Model S (simple): the spread is a constant b times leverage, where least squares gives b as the sum of xy divided by the sum of `x²`. Model C (copycat): the spread equals that of the training issuer with the closest leverage. The copycat has a training error of zero, because each training issuer’s closest match is itself.',
        steps: [
          '**Hold out fold 1** (issuers 1 and 4), train on issuers 2, 3, 5 and 6. Sum of xy: `1.8 × 1.9 + 3.0 × 3.9 + 5.2 × 6.6 + 6.0 × 6.9 = 90.84`',
          'Sum of x²: `1.8² + 3.0² + 5.2² + 6.0² = 75.28`, so `b = 90.84 ÷ 75.28 = 1.2067`',
          'Model S predicts `1.2067 × 1.0 = 1.2067` against 1.5 and `1.2067 × 4.0 = 4.8268` against 4.4. Squared errors are 0.0860 and 0.1821, with a mean of `E₁ = 0.1341`',
          'Model C copies issuer 2 for issuer 1 (1.9 against 1.5) and issuer 3 for issuer 4 (3.9 against 4.4). Squared errors are 0.16 and 0.25, with a mean of 0.2050',
          '**Hold out fold 2** (issuers 2 and 5). Model S: `b = 72.20 ÷ 62.00 = 1.1645`, predictions 2.0961 and 6.0555, and a mean squared error of 0.1675. Model C copies issuers 1 and 6: `(0.4² + 0.3²) ÷ 2 = 0.1250`',
          '**Hold out fold 3** (issuers 3 and 6). Model S: `b = 56.84 ÷ 47.28 = 1.2022`, predictions 3.6066 and 7.2132, and a mean squared error of 0.0921. Model C copies issuers 4 and 5: `(0.5² + 0.3²) ÷ 2 = 0.1700`',
          'Cross-validation error of model S: `(0.1341 + 0.1675 + 0.0921) ÷ 3 = **0.1312**`',
          'Cross-validation error of model C: `(0.2050 + 0.1250 + 0.1700) ÷ 3 = **0.1667**`'
        ],
        answer: 'Model S has the lower cross-validation error, so it is the one to use. Training error would have chosen model C, whose training error is zero. Notice fold 2: judged on that one split, the copycat would have won, which is why we average over all the folds.' } },
      { p: 'After choosing, retrain the winning model on all of the training and validation data, because more data give better estimates. Then judge it once on the test sample. The three trial fits have done their job and are thrown away.' },
      { tip: 'If k equals the number of observations, each fold holds one case. This is called leave-one-out cross-validation. It uses the data fully but needs as many fits as there are observations, so k of 5 or 10 is the usual compromise.' },
      { trap: 'The k in k-fold (number of folds), the k in k-nearest neighbour (number of neighbours) and the k in k-means (number of clusters) are three unrelated numbers. Check which one a question means.' },
      { key: 'Fight overfitting by charging for complexity and by testing on data the model has not seen; k-fold cross-validation lets every observation validate once and train k − 1 times, then averages the errors.' }
    ] },

    { id: 'lasso', h: 'Penalised regression and LASSO', los: [1, 2], blocks: [
      { p: 'Ordinary least squares picks the coefficients that make the sum of squared errors as small as possible. Give it more features and that sum can only go down, even if the new features are useless. With dozens of features and not many issuers, the result is an overfitted regression with many small, meaningless coefficients. **Penalised regression** fixes this by adding a charge that grows with the number and size of the coefficients.' },
      { p: 'The most popular version is **LASSO**, short for least absolute shrinkage and selection operator. Its charge is a constant, lambda, times the sum of the absolute values of the slope coefficients.' },
      { formula: 'Penalised SSE = Σ_(i=1)^n (Y_i − Y_hat)² + λ × Σ_(k=1)^K abs(b_k)', tex: '\\text{Penalised SSE} = \\sum_{i=1}^{n} (Y_i - \\hat{Y}_i)^2 + \\lambda \\sum_{k=1}^{K} |\\hat{b}_k|', name: 'What LASSO minimises', vars: [['n', 'number of training observations'], ['K', 'number of features'], ['b_k', 'slope coefficient on feature k (the intercept is not charged)'], ['λ', 'strength of the penalty, a hyperparameter, zero or more']], where: 'The first part is the usual sum of squared errors (SSE). The second part is the penalty.' },
      { p: 'A feature now has to earn its keep: it stays only if it cuts the squared errors by more than its own coefficient adds to the penalty. When `λ = 0` there is no penalty, and LASSO is ordinary least squares. As lambda rises, coefficients shrink and more of them become exactly zero, which removes those features from the model. So LASSO chooses the features and fits the model in one step.' },
      { eg: 'Packing for a flight with free luggage, you throw everything in. With a charge per kilo, you take only what is worth its fee. Lambda is the charge per kilo: raise it and the suitcase gets lighter, starting with the things you hardly use.' },
      { table: { caption: 'Three spread models fitted by Harrow Lane on 20 bonds', head: ['Model', 'Features kept', 'SSE', 'Sum of absolute slopes'], rows: [
        ['Small', '2', '52.0', '1.1'],
        ['Medium', '4', '47.0', '2.0'],
        ['Large', '7', '44.5', '3.6']
      ] } },
      { worked: { title: 'Worked example: the penalty changes the winner', setup: 'Work out the penalised SSE of each model for lambda of 0, 5 and 10. The lowest total wins.',
        steps: [
          'Lambda 0: the totals are just the SSEs, 52.0, 47.0 and 44.5. The large model wins, as it always would under least squares',
          'Lambda 5, small: `52.0 + 5 × 1.1 = 57.5`',
          'Lambda 5, medium: `47.0 + 5 × 2.0 = **57.0**`',
          'Lambda 5, large: `44.5 + 5 × 3.6 = 62.5`. The medium model wins',
          'Lambda 10, small: `52.0 + 10 × 1.1 = **63.0**`',
          'Lambda 10, medium: `47.0 + 10 × 2.0 = 67.0`',
          'Lambda 10, large: `44.5 + 10 × 3.6 = 80.5`. The small model wins'
        ],
        answer: 'As the penalty rises from 0 to 5 to 10, the chosen model shrinks from 7 features to 4 to 2. At lambda 5, the three extra features of the large model cut the SSE by only 2.5 but add 8.0 of penalty, so they are not worth it.' } },
      { h3: 'Why some coefficients become exactly zero' },
      { p: 'Look at one feature at a time. Suppose the features are standardised and unrelated to one another, and the sum of squares of each is 10. Moving a slope away from its least squares value `b₀` raises the SSE by `10 × (b − b₀)²`. The penalty charges `λ` per unit of slope. LASSO weighs the two.' },
      { worked: { title: 'Worked example: one strong feature and one weak feature', setup: 'Least squares gives a slope of 1.2 on leverage and 0.3 on company age. Lambda is 10. Compare the cost of each candidate slope, where cost is the rise in SSE plus the penalty.',
        steps: [
          'Leverage, left at 1.2: no rise in SSE, penalty `10 × 1.2 = 12.0`, cost 12.0',
          'Leverage, shrunk to 0.7: `10 × (0.7 − 1.2)² + 10 × 0.7 = 2.5 + 7.0 = **9.5**`',
          'Leverage, cut to 0: `10 × (0 − 1.2)² + 0 = 14.4`. So 0.7 is better than either extreme',
          'Age, left at 0.3: penalty `10 × 0.3 = 3.0`, cost 3.0',
          'Age, shrunk to 0.1: `10 × (0.1 − 0.3)² + 10 × 0.1 = 0.4 + 1.0 = 1.4`',
          'Age, cut to 0: `10 × (0 − 0.3)² + 0 = **0.9**`. Zero is the cheapest'
        ],
        answer: 'The strong feature is kept but shrunk from 1.2 to 0.7. The weak one is dropped completely. In this simple setting, every slope is pulled towards zero by `λ ÷ (2 × 10) = 10 ÷ 20 = 0.5`, and any slope that starts closer to zero than 0.5 is removed.' } },
      { p: 'A close relative, **ridge regression**, charges for the squared coefficients instead. Squaring makes a tiny coefficient almost free to keep, so ridge shrinks coefficients but does not set them exactly to zero. The practical difference is this: LASSO selects features, ridge only shrinks them.' },
      { h3: 'Choosing lambda' },
      { p: 'Lambda is a hyperparameter, so it is chosen by out-of-sample error, usually with cross-validation. Too small a lambda leaves the overfitting in place; too large a lambda strips out features that matter and underfits.' },
      { table: { caption: 'Choosing lambda for the 20 bonds', head: ['Lambda', 'Features kept', 'Training error (SSE ÷ 20)', 'Cross-validation error'], rows: [
        ['0', '7', '2.225', '3.90'],
        ['5', '4', '2.350', '**3.10**'],
        ['10', '2', '2.600', '3.45']
      ] } },
      { p: 'Training error is lowest at a lambda of 0, but cross-validation error is lowest at 5, so Harrow Lane uses 5 and keeps four features. The penalty is only used while fitting. When the finished model predicts a new bond, it is an ordinary equation: multiply the features by the coefficients and add them up, with no penalty term. Its quality on new data is judged by plain squared errors.' },
      { trap: 'The penalty depends on the size of the coefficients, and coefficients depend on units. Leverage measured in per cent has a coefficient one hundredth of the size it has when measured as a ratio, so it would be charged far less for the same information. Standardise the features (mean 0, standard deviation 1) before using LASSO.' },
      { list: [
        '**Best for:** predicting a number when there are many candidate features, some of them useless or overlapping, and a model that stays easy to read is wanted.',
        '**In investment work:** picking a few factors out of a long list to explain returns, or building steadier estimates for portfolio construction.',
        '**Limit:** it is still a linear model. If the true relationship bends, LASSO will not find the bend by itself.',
        '**The wider idea:** regularisation means any method that holds down complexity. It can be applied to non-linear models too.'
      ] },
      { key: 'LASSO minimises squared errors plus lambda times the sum of absolute slopes, so weak features fall to exactly zero; a higher lambda means a simpler model, and cross-validation picks lambda.' }
    ] },

    { id: 'svm', h: 'Support vector machines and the soft margin', los: [2], blocks: [
      { p: 'Plot Harrow Lane’s issuers with leverage across and interest coverage up. The downgraded issuers sit at the bottom right (much debt, little coverage), and the stable ones at the top left. You could draw many straight lines between the two groups. Which one is best? A **support vector machine (SVM)** answers: the one that leaves the widest empty street between the groups.' },
      { def: ['Support vector machine', 'A supervised algorithm, used mainly for classification, that finds the boundary separating two classes with the largest possible margin. With two features the boundary is a line, with three it is a plane, and with more it is called a hyperplane.'] },
      { p: 'The **margin** is the width of the empty street. The boundary runs down the middle of it. The observations that sit right on the edges of the street are the **support vectors**: they alone hold the boundary in place. Move any other point (without entering the street) and nothing changes.' },
      { eg: 'Imagine building a straight road between two villages, as wide as possible without knocking anything down. Only the houses nearest to the road decide where it goes. A house at the far end of either village has no say.' },
      { p: 'Why does a wide margin matter? A boundary that brushes past the training points will misclassify new issuers that differ from them only slightly. A boundary with space on both sides leaves room for error. That is the SVM’s built-in protection against overfitting.' },
      { formula: 'Score = b + w₁x₁ + w₂x₂', name: 'A linear classifier with two features', vars: [['x₁, x₂', 'feature values, here leverage and interest coverage'], ['w₁, w₂', 'weights that set the direction of the boundary'], ['b', 'a constant that sets its position']], where: 'The boundary is where the score is 0. A positive score means one class and a negative score the other. The weights are scaled so that support vectors score exactly `+1` or `−1`.' },
      { formula: 'Margin = 2 ÷ √(w₁² + w₂²)', name: 'Width of the margin', where: 'Smaller weights mean a wider street, so maximising the margin is the same as minimising the size of the weights.' },
      { table: { caption: 'Six issuers (leverage, coverage)', head: ['Issuer', 'Leverage', 'Coverage', 'Outcome'], rows: [
        ['S1', '3', '6', 'Stable'], ['S2', '2', '7', 'Stable'], ['S3', '3', '8', 'Stable'],
        ['D1', '6', '2', 'Downgraded'], ['D2', '8', '2', 'Downgraded'], ['D3', '7', '1', 'Downgraded']
      ] } },
      { worked: { title: 'Worked example: the widest street, then a new issuer', setup: 'The two closest points of opposite classes here are S1 (3, 6) and D1 (6, 2). The boundary runs halfway between them, at right angles to the line that joins them. The fitted classifier is: score = 0.2 + 0.24 × leverage − 0.32 × coverage, where positive means downgrade.',
        steps: [
          'S1: `0.2 + 0.24 × 3 − 0.32 × 6 = −1.00`, right on the stable edge, so it is a support vector',
          'D1: `0.2 + 0.24 × 6 − 0.32 × 2 = 1.00`, right on the downgrade edge, so it is the other support vector',
          'The rest lie further out. For example, D2: `0.2 + 0.24 × 8 − 0.32 × 2 = 1.48`, and S2: `0.2 + 0.24 × 2 − 0.32 × 7 = −1.56`',
          'Size of the weights: `√(0.24² + 0.32²) = 0.40`',
          'Margin: `2 ÷ 0.40 = **5.0**`',
          'Check: the distance between S1 and D1 is `√((6 − 3)² + (2 − 6)²) = 5.0`, the same',
          'New issuer with leverage 5 and coverage 3: `0.2 + 0.24 × 5 − 0.32 × 3 = **0.44**`, which is positive, so predict a downgrade'
        ],
        answer: 'The new issuer falls on the downgrade side but inside the street (0.44 is less than 1). Its distance from the boundary is `0.44 ÷ 0.40 = 1.1` out of a possible 2.5 to the edge, so it is a less clear case than D1.' } },
      { fig: { type: 'line', title: 'The boundary runs down the middle of the widest street', x: 'Leverage', y: 'Interest coverage', series: [{ name: 'Boundary', pts: [[2, 2.125], [8, 6.625]] }, { name: 'Stable edge', pts: [[2, 5.25], [6, 8.25]], dash: true }, { name: 'Downgrade edge', pts: [[4, 0.5], [8, 3.5]], dash: true }], xTicks: [2, 3, 4, 5, 6, 7, 8], marks: [{ x: 3, y: 6, label: 'S1', below: true }, { x: 2, y: 7, label: 'S2' }, { x: 3, y: 8, label: 'S3' }, { x: 6, y: 2, label: 'D1', below: true }, { x: 8, y: 2, label: 'D2' }, { x: 7, y: 1, label: 'D3' }], note: 'S1 and D1 are the support vectors. The other four could be deleted without moving the boundary.' } },
      { h3: 'When the groups overlap: soft margin classification' },
      { p: 'Real data are rarely this tidy. Suppose a seventh issuer, S4, is stable even though its leverage is 5 and its coverage is 4. A strict rule (every point on its own side) can still squeeze a line between S4 and D1, but they are only `√((6 − 5)² + (2 − 4)²) = 2.24` apart. One unusual company has cut the street from 5.0 to 2.24. In other data, no straight line would work at all.' },
      { def: ['Soft margin classification', 'An SVM that allows some training points to fall inside the margin or on the wrong side, and adds a penalty to its objective for each of them. It balances a wide margin against the total penalty.'] },
      { worked: { title: 'Worked example: what S4 costs under a soft margin', setup: 'Keep the wide street. A stable issuer should score −1 or lower. The penalty distance, called slack, is how far its score lies above −1.',
        steps: [
          'Score of S4: `0.2 + 0.24 × 5 − 0.32 × 4 = 0.12`. It is just on the wrong side, so it is misclassified',
          'Slack: `0.12 − (−1) = **1.12**`. A slack between 0 and 1 means inside the street but on the correct side; above 1 means misclassified',
          'All six other issuers have a slack of 0'
        ],
        answer: 'The algorithm can keep a margin of 5.0 and pay for 1.12 of slack, or shrink the margin to 2.24 and pay nothing. A hyperparameter sets the price of slack. With a low price it keeps the wide street and treats S4 as noise; with a high price it bends to fit S4, which risks overfitting.' } },
      { p: 'The other answer to overlapping groups is a **non-linear SVM**, which draws a curved boundary by working with transformed combinations of the features. It can cut classification errors in the training data, but at the price of more complexity, and so more risk of overfitting.' },
      { list: [
        '**Best for:** two-class problems with many features and a small to medium data set, such as default or no default, or whether a filing or news story is good or bad news based on its words.',
        '**Strengths:** resists outliers that are far from the boundary, since only support vectors count, and copes with correlated features.',
        '**Weaknesses:** gives a class and not, by itself, a probability; and does not show clearly how each feature contributes when the boundary is non-linear.'
      ] },
      { trap: 'Support vectors are the points closest to the boundary, not the average or the most typical members of each class. Deleting a point far from the boundary changes nothing.' },
      { key: 'An SVM chooses the boundary with the widest margin, held in place by the support vectors; a soft margin accepts a few violations at a penalty in exchange for a boundary that generalises better.' }
    ] },

    { id: 'knn', h: 'k-nearest neighbour', los: [2], blocks: [
      { p: 'The simplest idea in the chapter: to predict something about a new case, find the most similar past cases and see what happened to them. **k-nearest neighbour (KNN)** looks up the k training observations closest to the new one. For classification it takes a vote and gives the new case the most common class. For regression it takes the average of the neighbours’ target values.' },
      { eg: 'You want to price a flat, so you look at the five most similar flats sold nearby and take the average. Every estate agent uses k-nearest neighbour with k equal to 5.' },
      { p: '"Closest" needs a measure. The usual one is **Euclidean distance**, the straight-line distance you know from Pythagoras.' },
      { formula: 'd = √(Σ_(j=1)^n (x_j − z_j)²)', name: 'Euclidean distance', vars: [['x_j', 'value of feature j for the first observation'], ['z_j', 'value of feature j for the second observation'], ['n', 'number of features']] },
      { table: { caption: 'Six known issuers, with leverage and coverage standardised. The new issuer is at (0.2, 0.1)', head: ['Issuer', 'Leverage', 'Coverage', 'Outcome', 'Spread, %', 'Distance to new issuer'], rows: [
        ['A', '0.5', '0.5', 'Downgraded', '4.2', '0.5'],
        ['B', '−0.4', '0.1', 'Stable', '2.9', '0.6'],
        ['C', '0.8', '−0.7', 'Stable', '3.1', '1.0'],
        ['D', '0.2', '1.3', 'Downgraded', '4.0', '1.2'],
        ['E', '−0.3', '−1.1', 'Downgraded', '4.4', '1.3'],
        ['F', '1.4', '1.7', 'Stable', '2.6', '2.0']
      ] } },
      { worked: { title: 'Worked example: the answer depends on k', setup: 'Classify the new issuer with k of 1, 3 and 5, then predict its spread with k of 3.',
        steps: [
          'Distance to A: `√((0.5 − 0.2)² + (0.5 − 0.1)²) = √(0.09 + 0.16) = 0.5`',
          'Distance to C: `√((0.8 − 0.2)² + (−0.7 − 0.1)²) = √(0.36 + 0.64) = 1.0`. The others are found in the same way',
          'With `k = 1`, the only neighbour is A: predict **downgraded**',
          'With `k = 3`, the neighbours are A, B and C: one downgraded, two stable. Predict **stable**',
          'With `k = 5`, the neighbours are A to E: three downgraded, two stable. Predict **downgraded**',
          'Spread with k = 3: `(4.2 + 2.9 + 3.1) ÷ 3 = **3.4**`, so predict a spread of 3.4%'
        ],
        answer: 'The same data give different answers for different values of k. That is why k is a hyperparameter to be chosen with validation data, not by taste.' } },
      { h3: 'Choosing k' },
      { list: [
        '**k too small:** the prediction hangs on one or two neighbours, so noise decides it. High variance, overfitting.',
        '**k too large:** distant and unlike cases join the vote and the answer drifts towards the overall average. High bias, underfitting. With k equal to 6 here, every issuer votes, whatever the new one looks like.',
        '**k even:** with two classes, the vote can tie. Here k of 2 gives one each, and so does k of 6 with three each. An odd k avoids that.'
      ] },
      { p: 'KNN makes no assumption about the shape of the relationship or the distribution of the data, so it is called **non-parametric**. It copes naturally with more than two classes. It also does no real training: it stores the data and does all its work when a prediction is needed, so it can be slow with very large data sets.' },
      { h3: 'What "similar" means is up to you' },
      { p: 'The method’s weak point is the distance. Features measured on large scales swamp the others, irrelevant features add noise to every distance, and two features that measure the same thing count twice. So choose a small set of relevant features using your knowledge of the subject, and standardise them.' },
      { worked: { title: 'Worked example: why the features must be scaled', setup: 'A new issuer has leverage of 2.0 and revenue of 500 (million). Issuer Y has leverage of 8.0 and revenue of 505. Issuer Z has leverage of 2.1 and revenue of 540. Which is nearer in raw units?',
        steps: [
          'To Y: `√((8.0 − 2.0)² + (505 − 500)²) = √(36 + 25) = 7.81`',
          'To Z: `√((2.1 − 2.0)² + (540 − 500)²) = √(0.01 + 1600) = 40.00`',
          'Raw distances say that Y is the closer match, although it has four times the leverage'
        ],
        answer: 'Revenue swamps the comparison only because its numbers are bigger. A difference of 40 million in revenue is trivial between companies; a jump in leverage from 2 to 8 is not. Standardising puts each feature on the same footing.' } },
      { trap: 'KNN is supervised: the neighbours’ outcomes are known and used. k-means is unsupervised: there are no outcomes, and the groups are created from scratch. Similar names, opposite families.' },
      { key: 'KNN predicts from the k most similar known cases, by vote for a class or by average for a number; it depends on scaled, relevant features and on a k that is neither too small nor too large.' }
    ] },

    { id: 'cart-build', h: 'Classification and regression trees: how a tree is grown', los: [2], blocks: [
      { p: 'A doctor in a busy ward asks a quick series of yes-or-no questions, and each answer decides the next question. A **classification and regression tree (CART)** does the same with data. It produces a **classification tree** when the target is a category and a **regression tree** when it is a number.' },
      { list: [
        '**Root node:** the starting point, with all the training observations and the first question.',
        '**Decision node:** a later question. Each question uses one feature and one cutoff value, such as "is leverage above 4?".',
        '**Terminal node (leaf):** where the questions stop and a prediction is given: the most common class in that leaf for classification, or the average target value for regression.'
      ] },
      { p: 'The tree is built from the top down. At each node, the algorithm tries every feature and every possible cutoff, and keeps the pair that separates the observations best. It then repeats this inside each branch. The same feature can be used again lower down with a different cutoff.' },
      { h3: 'Measuring how mixed a group is' },
      { p: 'A good split takes a mixed group and produces purer ones. So we need a number for how mixed a group is. There are two common choices. Both are 0 when every member belongs to one class, and both are largest when the classes are equally represented.' },
      { formula: 'Gini = 1 − Σ_(i=1)^m p_i²', name: 'Gini impurity', vars: [['p_i', 'proportion of the group in class i'], ['m', 'number of classes']], where: 'With two classes it runs from 0 (pure) to 0.5 (an even mix). It is the chance of being wrong if you label a random member by drawing a label at random from the same group.' },
      { formula: 'Entropy = −Σ_(i=1)^m p_i × log₂(p_i)', name: 'Entropy', vars: [['p_i', 'proportion of the group in class i'], ['m', 'number of classes']], where: 'With two classes it runs from 0 (pure) to 1 (an even mix). A class with a proportion of 0 adds nothing.' },
      { formula: 'Information gain = Entropy before split − Σ_(c=1)^C w_c × Entropy_c', name: 'Information gain', vars: [['w_c', 'share of the observations that go to branch c'], ['Entropy_c', 'entropy of branch c'], ['C', 'number of branches, which is 2 in CART']], where: 'The best split has the highest information gain. With Gini, choose the split with the largest fall in weighted Gini.' },
      { table: { caption: 'Ten training issuers', head: ['Issuer', 'Leverage', 'Coverage', 'Outcome'], rows: [
        ['1', '2.0', '8.0', 'Stable'], ['2', '2.5', '6.0', 'Stable'], ['3', '3.0', '2.7', 'Stable'], ['4', '3.2', '2.5', 'Stable'], ['5', '3.6', '4.0', 'Stable'],
        ['6', '3.8', '3.5', 'Downgraded'], ['7', '4.5', '4.5', 'Stable'], ['8', '5.0', '2.0', 'Downgraded'], ['9', '5.5', '2.8', 'Downgraded'], ['10', '6.0', '1.5', 'Downgraded']
      ] } },
      { worked: { title: 'Worked example: choosing the first split with Gini', setup: 'Four of the ten issuers were downgraded and six were stable. Compare two candidate questions: is leverage above 4, or is coverage below 3?',
        steps: [
          'Root: `Gini = 1 − (0.4² + 0.6²) = 1 − 0.52 = 0.48`',
          '**Leverage above 4.** Yes: issuers 7, 8, 9 and 10, with 3 downgraded and 1 stable. `Gini = 1 − (0.75² + 0.25²) = 0.3750`',
          'No: issuers 1 to 6, with 1 downgraded and 5 stable. `Gini = 1 − ((1 ÷ 6)² + (5 ÷ 6)²) = 0.2778`',
          'Weighted average: `0.4 × 0.3750 + 0.6 × 0.2778 = 0.3167`. The fall in Gini is `0.48 − 0.3167 = **0.1633**`',
          '**Coverage below 3.** Yes: issuers 3, 4, 8, 9 and 10, with 3 downgraded and 2 stable. `Gini = 1 − (0.6² + 0.4²) = 0.4800`',
          'No: issuers 1, 2, 5, 6 and 7, with 1 downgraded and 4 stable. `Gini = 1 − (0.2² + 0.8²) = 0.3200`',
          'Weighted average: `0.5 × 0.4800 + 0.5 × 0.3200 = 0.4000`. The fall in Gini is `0.48 − 0.4000 = **0.0800**`'
        ],
        answer: 'Leverage cuts the impurity by twice as much, so "leverage above 4?" becomes the root question. The full algorithm would test every other cutoff of both features in the same way.' } },
      { worked: { title: 'Worked example: the same choice with information gain', setup: 'Repeat the comparison with entropy.',
        steps: [
          'Root: `−0.4 × log₂(0.4) − 0.6 × log₂(0.6) = 0.5288 + 0.4422 = 0.9710`',
          'Leverage, yes branch: `−0.75 × log₂(0.75) − 0.25 × log₂(0.25) = 0.3113 + 0.5000 = 0.8113`',
          'Leverage, no branch (one in six downgraded): `0.4308 + 0.2192 = 0.6500`',
          'Weighted: `0.4 × 0.8113 + 0.6 × 0.6500 = 0.7145`. Information gain: `0.9710 − 0.7145 = **0.2564**` with unrounded inputs',
          'Coverage: the branch entropies are 0.9710 and 0.7219, with a weighted average of 0.8464. Information gain: `0.9710 − 0.8464 = **0.1245**` with unrounded inputs'
        ],
        answer: 'Information gain also picks leverage. The two measures usually agree on the ranking of splits. On a calculator without a base 2 logarithm, use `log₂(x) = ln(x) ÷ ln(2)`.' } },
      { fig: { type: 'tree', title: 'The first split', times: ['Root node', 'After one question'], levels: [[['10 issuers', '4 down, 6 stable']], [['4 or below', '1 down, 5 stable'], ['Above 4', '3 down, 1 stable']]], note: 'The question is: is leverage above 4? Stopping here, the tree predicts "downgraded" on the upper branch and "stable" on the lower one.' } },
      { p: 'Now split again inside each branch. Among the four issuers with leverage above 4, ask whether coverage is below 3. Issuers 8, 9 and 10 say yes and were all downgraded; issuer 7 says no and was stable. Both new groups are pure, so their impurity is 0. Notice what the tree has found: high leverage is dangerous **when coverage is also low**. That is an interaction between two features, and nobody had to suggest it.' },
      { h3: 'Regression trees' },
      { p: 'When the target is a number, "mixed" means spread out. The tree then picks the split that most reduces the **mean squared error** around the average of each group, and each leaf predicts its average.' },
      { worked: { title: 'Worked example: one split of a regression tree', setup: 'Four bonds have spreads of 2.0%, 2.4%, 5.0% and 5.4%. The first two issuers have low leverage and the last two have high leverage. How much does splitting on leverage help?',
        steps: [
          'Before the split, the average is `(2.0 + 2.4 + 5.0 + 5.4) ÷ 4 = 3.7`',
          'Mean squared error: `((−1.7)² + (−1.3)² + 1.3² + 1.7²) ÷ 4 = 2.29`',
          'After the split, the averages are 2.2 and 5.2, and every bond is 0.2 from its group’s average',
          'Mean squared error in each group: `(0.2² + 0.2²) ÷ 2 = **0.04**`'
        ],
        answer: 'The split cuts the mean squared error from 2.29 to 0.04. A new bond from a highly leveraged issuer is predicted to have a spread of 5.2%, the average of its leaf.' } },
      { trap: 'A classification leaf predicts the most common class (the mode). A regression leaf predicts the average (the mean). Questions like to swap them.' },
      { key: 'CART repeatedly asks the one-feature question that most reduces impurity (Gini or entropy) or mean squared error, and each leaf predicts its majority class or its average.' }
    ] },

    { id: 'cart-prune', h: 'Pruning trees, and when trees are useful', los: [1, 2], blocks: [
      { p: 'Left alone, a tree keeps splitting until every leaf is pure. It can always get there by giving awkward cases a leaf of their own. In our data, issuer 6 was downgraded with leverage of only 3.8. Among the six issuers with leverage of 4 or below, a further question, "is leverage above 3.7?", isolates issuer 6 perfectly. Training error is now zero.' },
      { p: 'But that rule says leverage between 3.7 and 4.0 means a downgrade, while leverage slightly above 4 with good coverage means stable. No analyst would believe it. The tree has memorised one company. It has overfitted.' },
      { p: 'There are two ways to stop this. The first is **regularisation while growing**: set limits in advance, such as a maximum depth, a minimum number of observations in a leaf, a maximum number of decision nodes, or a minimum improvement for a split to be allowed. All of these are hyperparameters. The second is **pruning**: grow a large tree, then cut back the branches that add little predictive power.' },
      { eg: 'A gardener lets the rose bush grow, then cuts away the thin shoots that take energy and give no flowers. The bush looks smaller and does better next season.' },
      { worked: { title: 'Worked example: pruning with a validation sample', setup: 'Harrow Lane compares three versions of its tree on the 10 training issuers and on 20 validation issuers. The full tree has 4 leaves. The pruned tree has 3 leaves (the 3.7 split is removed). The stump has 2 leaves (only the leverage split at 4). Validation errors are 5, 3 and 4 issuers.',
        steps: [
          'Full tree, training: 0 of 10 wrong, so 100% correct. Validation: `(20 − 5) ÷ 20 = 75%`',
          'Pruned tree, training: only issuer 6 is wrong, `(10 − 1) ÷ 10 = 90%`. Validation: `(20 − 3) ÷ 20 = **85%**`',
          'Stump, training: issuers 6 and 7 are wrong, `(10 − 2) ÷ 10 = 80%`. Validation: `(20 − 4) ÷ 20 = 80%`'
        ],
        answer: 'Choose the pruned tree. Cutting the last split costs 10 points of training accuracy and gains 10 points of validation accuracy. Cutting further goes too far: the stump throws away the useful interaction between leverage and coverage.' } },
      { p: 'Pruning can also be written as a complexity penalty: minimise the training error plus a charge for every leaf. It is the same idea as LASSO, with leaves in place of coefficients.' },
      { list: [
        '**Strengths:** easy to draw, read and explain; no assumption of linearity; handles interactions; needs no scaling, because each question uses one feature at a time.',
        '**Weaknesses:** a single deep tree overfits easily, and a small change in the data can change the top split and so the whole tree. That is high variance.',
        '**In investment work:** flagging possible fraud in financial statements, sorting companies by credit quality or by chance of a dividend cut, and simplifying the way a selection process is explained to clients.'
      ] },
      { trap: 'If a question asks for a supervised method that is non-linear **and** easy to explain visually, the answer is a single classification or regression tree. A random forest or a neural network may be more accurate, but it is not easy to explain.' },
      { key: 'Unlimited trees memorise the training data, so limit their growth or prune them back; a single tree remains the most readable non-linear method.' }
    ] },

    { id: 'ensembles', h: 'Ensembles: voting, bagging and random forests', los: [1, 2], blocks: [
      { p: 'One doctor can be wrong. Three doctors who examine you separately and then vote are wrong less often. **Ensemble learning** combines the predictions of many models. The combination is usually more accurate and more stable than a single model, because errors that are not shared tend to cancel.' },
      { h3: 'Voting: different algorithms, same data' },
      { p: 'A **majority-vote classifier** trains several different algorithms (say an SVM, a KNN and a tree) on the same training data, and gives each new case the class with the most votes. How much does this help? If the models’ mistakes are independent, quite a lot.' },
      { worked: { title: 'Worked example: three models that are each right 70% of the time', setup: 'Three classifiers make independent mistakes, and each is correct with probability 0.7. How often is the majority correct?',
        steps: [
          'All three correct: `0.7³ = 0.343`',
          'Exactly two correct: there are 3 ways to choose the one that is wrong, so `3 × 0.7² × 0.3 = 0.441`',
          'Majority correct: `0.343 + 0.441 = **0.784**`',
          'With five such models, the same method (three, four or five correct) gives `0.30870 + 0.36015 + 0.16807 = 0.83692`'
        ],
        answer: 'Accuracy rises from 70% to 78.4% with three models and to 83.7% with five, although no single model has improved.' } },
      { trap: 'The gain depends on the mistakes being different. If the three models always make the same mistakes, the vote is right 70% of the time, exactly like one model. This is why an ensemble should mix methods that differ, or train on data that differ.' },
      { h3: 'Bagging: the same algorithm, different data' },
      { p: '**Bootstrap aggregating**, or **bagging**, creates the variety from the data. From n training observations, draw n at random **with replacement**, so some appear twice or more and some not at all. That is one bootstrap sample. Do it many times, train the same algorithm on each sample, and combine the results: a majority vote for classification, or an average for regression.' },
      { eg: 'Put ten numbered balls in a bag. Draw one, write down its number, put it back, and repeat until you have ten numbers. You might get 3, 7, 7, 1, 9, 3, 10, 5, 7, 2. Balls 4, 6 and 8 are missing, and 7 counts three times. Each draw of ten gives a slightly different picture of the same bag.' },
      { worked: { title: 'Worked example: how different are the bootstrap samples?', setup: 'With 10 issuers, what is the chance that a given issuer appears at least once in a bootstrap sample of 10?',
        steps: [
          'The chance of being missed in one draw is `9 ÷ 10 = 0.9`',
          'The chance of being missed in all ten draws is `0.9^10 = 0.3487`',
          'The chance of appearing is `1 − 0.3487 = **0.6513**`'
        ],
        answer: 'Each sample contains about two thirds of the issuers (about 63% when n is large). Every tree therefore sees somewhat different data, and an odd case like issuer 6 influences only some of them.' } },
      { p: 'Bagging mainly attacks variance error. An unstable model, such as a deep tree, jumps about from sample to sample, and averaging many of them smooths the jumps. That makes bagging a good defence against overfitting.' },
      { h3: 'Random forest: bagging plus random features' },
      { p: 'Bagged trees have one remaining problem. If leverage is by far the strongest feature, almost every tree asks about leverage first, and the trees look alike. Alike trees make alike mistakes.' },
      { p: 'A **random forest** is a large collection of bagged trees with one more twist: at each split, the tree may choose only from a **random subset of the features**. Some trees cannot start with leverage and must find other clues. The trees become less correlated, so their average is better.' },
      { formula: 'Variance of the average = ρ × σ² + ((1 − ρ) × σ²) ÷ B', name: 'Why less correlated trees help', vars: [['σ²', 'variance of the prediction of one tree'], ['ρ', 'average correlation between the trees'], ['B', 'number of trees']], where: 'It is the portfolio diversification formula with trees in place of shares. More trees remove the second part; only lower correlation reduces the first.' },
      { worked: { title: 'Worked example: diversifying across trees', setup: 'One tree’s prediction has a variance of 4. Compare 100 bagged trees with a correlation of 0.6 and 100 random forest trees with a correlation of 0.2.',
        steps: [
          'Bagged trees: `0.6 × 4 + ((1 − 0.6) × 4) ÷ 100 = 2.4 + 0.016 = 2.416`',
          'Random forest: `0.2 × 4 + ((1 − 0.2) × 4) ÷ 100 = 0.8 + 0.032 = **0.832**`'
        ],
        answer: 'Adding trees takes the variance from 4 to 2.416. Making the trees less alike takes it down to 0.832. Compare an equity portfolio: a hundred shares in the same sector diversify less than a hundred shares spread across many.' } },
      { p: 'The main hyperparameters of a random forest are the number of features allowed at each split (often about the square root of the total, so 4 out of 16), the number of trees, the minimum number of observations in a leaf, and the maximum depth. New cases run through every tree, and the forest reports the majority class or the average.' },
      { list: [
        '**Strengths:** accurate, resists overfitting, reduces noise in relation to signal, handles non-linear effects and interactions.',
        '**Weakness:** nobody can read hundreds of trees, so it is a black box. It can rank features by how much they contribute, but it cannot show one simple path to a decision.',
        '**In investment work:** ranking shares on many factors, or predicting which new share issues will do well.'
      ] },
      { p: 'You may also meet a third route, **boosting**, which builds simple models one after another, each concentrating on the cases that the earlier ones got wrong. It is sequential, while bagging trains its models independently of one another.' },
      { trap: 'Bagging randomises the observations. A random forest randomises the observations **and** the features considered at each split. Voting classifiers use different algorithms on the same data. Exam options often mix these up.' },
      { key: 'Ensembles win because unshared errors cancel: voting mixes algorithms, bagging mixes bootstrap samples, and a random forest also mixes features so that its trees are less alike.' }
    ] },

    { id: 'pca', h: 'Principal components analysis', los: [3], blocks: [
      { p: 'We now leave the labels behind. Nothing in this section or the next two has a target. The first job is **dimension reduction**: turning many overlapping features into a few that carry most of the information.' },
      { p: 'Why bother? Harrow Lane has eight measures of financial health, and many say nearly the same thing: an issuer with high debt to earnings usually also has low coverage. Eight tangled features are hard to picture, slow to work with and easy to overfit. **Principal components analysis (PCA)** replaces them with new, uncorrelated features called **principal components**.' },
      { eg: 'Hold a pencil under a lamp and look at its shadow. Turn it one way and the shadow is a dot; turn it another and you see its full length. PCA turns the data until the shadow shows as much of the shape as possible. You go from three dimensions to one and still know that it is a pencil.' },
      { def: ['Principal component', 'A weighted sum of the original (standardised) features. The first component is the direction along which the data vary most. The second captures as much as possible of the variation that is left, and is uncorrelated with the first. And so on.'] },
      { list: [
        '**Eigenvector:** the list of weights that defines one component, that is, its direction. The components are at right angles to each other, which makes them uncorrelated.',
        '**Eigenvalue:** the amount of variance along that component. Dividing it by the sum of all the eigenvalues gives the proportion of total variance explained.'
      ] },
      { formula: 'Share explained by component j = λ_j ÷ Σ_(i=1)^n λ_i', name: 'Proportion of variance explained', vars: [['λ_j', 'eigenvalue of component j (not the lambda of LASSO)'], ['n', 'number of original features']], where: 'With standardised features, each has a variance of 1, so the eigenvalues add up to n.' },
      { p: 'Features are standardised first, by subtracting the mean and dividing by the standard deviation. Otherwise a feature with large numbers, such as revenue, would have the largest variance and would take over the first component for no good reason.' },
      { worked: { title: 'Worked example: PCA with two features', setup: 'Two standardised features, debt to earnings and debt to assets, have a correlation of 0.8. For two features, the eigenvalues are simply 1 plus the correlation and 1 minus the correlation. The first eigenvector weights both features by 0.7071; the second weights them by 0.7071 and −0.7071. An issuer scores 1.5 on the first feature and 0.9 on the second.',
        steps: [
          'Eigenvalues: `1 + 0.8 = 1.8` and `1 − 0.8 = 0.2`. They add up to 2, the number of features',
          'Share explained by the first component: `1.8 ÷ 2 = **90%**`. By the second: `0.2 ÷ 2 = 10%`',
          'Why 0.7071? The weights are scaled so that their squares add to 1: `0.7071² + 0.7071² = 1.0000`',
          'The issuer’s value on the first component: `0.7071 × 1.5 + 0.7071 × 0.9 = **1.6970**`',
          'Its value on the second component: `0.7071 × 1.5 − 0.7071 × 0.9 = 0.4243`'
        ],
        answer: 'One new number, 1.6970, replaces two and keeps 90% of the variation. The first component weights both debt measures equally, so it can be read as "overall indebtedness". The second is the difference between them and holds only 10%.' } },
      { h3: 'How many components to keep: the scree plot' },
      { p: 'A **scree plot** shows the share of variance explained by each component, from the largest to the smallest. Usually a few tall bars are followed by a long low tail. You keep the components before the tail, or the smallest number that explains a chosen share of the total, often somewhere between 85% and 95%.' },
      { table: { caption: 'PCA on Harrow Lane’s eight features (the eigenvalues add up to 8)', head: ['Component', 'Eigenvalue', 'Share of variance', 'Cumulative share'], rows: [
        ['1', '3.6', '45.00%', '45.00%'], ['2', '1.9', '23.75%', '68.75%'], ['3', '1.0', '12.50%', '81.25%'], ['4', '0.5', '6.25%', '87.50%'],
        ['5', '0.4', '5.00%', '92.50%'], ['6', '0.3', '3.75%', '96.25%'], ['7', '0.2', '2.50%', '98.75%'], ['8', '0.1', '1.25%', '100.00%']
      ] } },
      { worked: { title: 'Worked example: reading the scree plot', setup: 'Harrow Lane wants to keep at least 85% of the variance with as few components as possible.',
        steps: [
          'Component 1: `3.6 ÷ 8 = 45.00%`',
          'First three together: `(3.6 + 1.9 + 1.0) ÷ 8 = 81.25%`, which is not enough',
          'First four together: `(3.6 + 1.9 + 1.0 + 0.5) ÷ 8 = **87.50%**`, which is enough'
        ],
        answer: 'Keep four components. Half the number of features holds 87.5% of the variation, and the 12.5% given up is mostly small detail and noise.' } },
      { fig: { type: 'bars', title: 'Scree plot: a few components do most of the work', unit: '%', dp: 2, items: [['Component 1', 45], ['Component 2', 23.75], ['Component 3', 12.5], ['Component 4', 6.25], ['Component 5', 5], ['Component 6', 3.75], ['Component 7', 2.5], ['Component 8', 1.25]], note: 'The drop levels off after the third or fourth bar. Later components add little.' } },
      { list: [
        '**Uses:** exploring data with many features; cutting the number of features before a supervised method is trained, which speeds up training and reduces overfitting; and finding the common drivers of a set of returns or yields.',
        '**Drawback:** components are mixtures of all the features, so they rarely have a natural name. A model built on them is harder to explain.'
      ] },
      { trap: 'PCA does not pick the best four of the eight original features. It builds four new ones, each a blend of all eight. If a question wants a method that keeps some original features and drops others, that is LASSO.' },
      { key: 'PCA turns correlated features into uncorrelated components ranked by variance: eigenvectors give the weights, eigenvalues give the variance, and the scree plot shows how many to keep.' }
    ] },

    { id: 'kmeans', h: 'k-means clustering, step by step', los: [3], blocks: [
      { p: '**Clustering** sorts observations into groups, or clusters, using only their features. A good clustering has two properties: members of the same cluster are close together (**cohesion**), and different clusters are far apart (**separation**). As with KNN, "close" is usually measured by Euclidean distance on scaled features.' },
      { p: 'Why would an investor want this? Official sector labels group companies by what they sell. Clusters can group them by how they behave: by their returns, their margins or their debt. Two companies in different sectors that fall in one cluster may offer less diversification than their labels suggest.' },
      { p: '**k-means** divides the observations into k clusters that do not overlap. You choose k in advance, so it is a hyperparameter. Each cluster is represented by its **centroid**, the average position of its members.' },
      { fig: { type: 'flow', title: 'The k-means loop', steps: [['Place k centroids', 'Usually at random'], ['Assign', 'Each point joins its nearest centroid'], ['Recalculate', 'Move each centroid to the average of its members'], ['Repeat', 'Assign and recalculate until no point changes cluster']] } },
      { worked: { title: 'Worked example: six issuers, two clusters', setup: 'The points are A (1, 2), B (2, 1), C (3, 3), D (6, 5), E (7, 7) and F (8, 6), where the axes are scaled leverage and scaled earnings volatility. Set `k = 2` and start with the centroids at A and C.',
        steps: [
          '**Round 1, assign.** B to the centroid (1, 2): `√((2 − 1)² + (1 − 2)²) = 1.414`. B to the centroid (3, 3): `√((2 − 3)² + (1 − 3)²) = 2.236`. B joins the first cluster',
          'D, E and F are all nearer to (3, 3) than to (1, 2). Clusters: {A, B} and {C, D, E, F}',
          '**Round 1, recalculate.** First centroid: `((1 + 2) ÷ 2, (2 + 1) ÷ 2) = (1.5, 1.5)`',
          'Second centroid: `((3 + 6 + 7 + 8) ÷ 4, (3 + 5 + 7 + 6) ÷ 4) = (6, 5.25)`',
          '**Round 2, assign.** C is now `√((3 − 1.5)² + (3 − 1.5)²) = 2.121` from the first centroid and `√((3 − 6)² + (3 − 5.25)²) = 3.750` from the second. C changes cluster. Nobody else moves',
          '**Round 2, recalculate.** Clusters {A, B, C} and {D, E, F}. First centroid: `((1 + 2 + 3) ÷ 3, (2 + 1 + 3) ÷ 3) = (2, 2)`. Second: `((6 + 7 + 8) ÷ 3, (5 + 7 + 6) ÷ 3) = (7, 6)`',
          '**Round 3, assign.** Every point is nearest to its own centroid, so nothing changes. The algorithm stops'
        ],
        answer: 'The final clusters are {A, B, C}, with low leverage and calm earnings, and {D, E, F}, with high leverage and unsteady earnings. The names are ours: the algorithm only returns groups.' } },
      { p: 'What is k-means trying to minimise? The total squared distance from each point to its own centroid, called the within-cluster sum of squares or **inertia**. In the final answer, the squared distances are 1 for A, 1 for B and 2 for C in the first cluster, and 2 for D, 1 for E and 1 for F in the second. The total is `1 + 1 + 2 + 2 + 1 + 1 = 8`. After round 1 it was 23.75.' },
      { h3: 'The starting points matter' },
      { worked: { title: 'Worked example: a bad start gets stuck', setup: 'Four points sit at the corners of a wide, flat rectangle: (0, 0), (0, 1), (4, 0) and (4, 1). The natural clusters are the left pair and the right pair. Start instead with centroids at (2, 0) and (2, 1).',
        steps: [
          'The two bottom points are nearer to (2, 0) and the two top points are nearer to (2, 1)',
          'Recalculate: the averages are again (2, 0) and (2, 1). Nothing changes, so the algorithm stops at once',
          'Every point is 2 from its centroid, so inertia is `4 × 2² = 16`',
          'With left and right pairs, the centroids are (0, 0.5) and (4, 0.5), every point is 0.5 away, and inertia is `4 × 0.5² = **1**`'
        ],
        answer: 'k-means stops when no single reassignment helps, not when it has found the best clusters. The remedy is to run it many times from different random starts and keep the run with the lowest inertia.' } },
      { h3: 'Choosing k' },
      { p: 'Too few clusters lump unlike cases together. Too many create groups with no meaning. Inertia always falls as k rises (with one cluster per point it is zero), so you cannot simply pick the lowest. Run a range of values for k, and look for the point beyond which an extra cluster reduces inertia only a little, or use hierarchical clustering first to suggest a number.' },
      { list: [
        '**Strengths:** simple and fast, and works on very large data sets with thousands of observations.',
        '**Weaknesses:** k must be fixed beforehand; the result depends on the starting centroids; outliers pull centroids towards them.',
        '**In investment work:** grouping shares by return behaviour, sorting funds by what they actually hold, and finding unusual observations that fit no group.'
      ] },
      { trap: 'Which hyperparameter must be set before k-means runs? The number of clusters. Hierarchical clustering does not need it. That contrast is a favourite question.' },
      { key: 'k-means assigns each point to its nearest centroid, moves each centroid to the average of its members, and repeats until nothing changes; you must choose k first, and the start can affect the finish.' }
    ] },

    { id: 'hierarchical', h: 'Hierarchical clustering and dendrograms', los: [3], blocks: [
      { p: '**Hierarchical clustering** does not produce one set of groups. It produces a whole family of them, nested inside one another, from many small clusters to one big one. You can then look at the picture and decide how many groups are useful. You do not have to choose the number in advance.' },
      { eg: 'A postal address is a hierarchy: house, street, district, city, country. No level is the right one. A courier cares about streets and an airline about cities. Hierarchical clustering gives you all the levels at once.' },
      { h3: 'Two directions' },
      { list: [
        '**Agglomerative (bottom up):** start with each observation as its own cluster. Join the two closest clusters. Repeat until only one is left. It decides on local closeness first, so it is good at finding small clusters.',
        '**Divisive (top down):** start with all observations in one cluster. Split it into two. Keep splitting until each observation stands alone. It considers the whole data set first, so it is good at finding large clusters.'
      ] },
      { p: 'Joining clusters needs a distance between two **groups**, not just two points. The rule used for this is called the **linkage**.' },
      { table: { caption: 'Three common ways to measure the distance between two clusters', head: ['Linkage', 'Distance used'], rows: [
        ['Single', 'Between the two closest members'],
        ['Complete', 'Between the two farthest members'],
        ['Average', 'Average over all pairs, one member from each cluster']
      ] } },
      { worked: { title: 'Worked example: agglomerative clustering of five issuers', setup: 'Use one feature, scaled leverage: `P = 2`, `Q = 3`, `R = 7`, `S = 8.5` and `T = 14`. Use average linkage.',
        steps: [
          'Start with five clusters of one. The gaps between neighbours are P to Q 1, Q to R 4, R to S 1.5 and S to T 5.5',
          '**First join:** P and Q, at a distance of 1',
          '**Second join:** R and S, at a distance of `8.5 − 7 = 1.5`',
          'Now there are three clusters: {P, Q}, {R, S} and {T}. Distance from {P, Q} to {R, S}: the four pairs are 5, 6.5, 4 and 5.5, with an average of `(5 + 6.5 + 4 + 5.5) ÷ 4 = 5.25`',
          'Distance from {R, S} to T: `(7 + 5.5) ÷ 2 = 6.25`. From {P, Q} to T: `(12 + 11) ÷ 2 = 11.50`',
          '**Third join:** {P, Q} with {R, S}, at a distance of 5.25, the smallest of the three',
          '**Last join:** {P, Q, R, S} with T, at `(12 + 11 + 7 + 5.5) ÷ 4 = **8.875**`'
        ],
        answer: 'The joining distances are 1, 1.5, 5.25 and 8.875. The big jump from 1.5 to 5.25 says that the third join puts together groups that are really different. T joins last and alone, which marks it as an outlier.' } },
      { p: 'With other linkages the same joins happen here at different distances. {P, Q} and {R, S} are 4 apart under single linkage (Q to R) and 6.5 apart under complete linkage (P to S). In other data sets the linkage can change which clusters join, so it is a choice worth stating.' },
      { h3: 'Reading a dendrogram' },
      { p: 'The history of the joins is drawn as a tree called a **dendrogram**. The observations stand along the bottom. Each join is drawn as an arch: a horizontal line that connects two vertical lines (sometimes called dendrites). The height of the arch is the distance at which the two clusters joined. Low arches join similar things; high arches join different ones.' },
      { fig: { type: 'bars', title: 'Heights of the four arches in the dendrogram', unit: '', items: [['P with Q', 1], ['R with S', 1.5], ['{P, Q} with {R, S}', 5.25], ['{P, Q, R, S} with T', 8.875]], note: 'Cut between two heights to get your clusters. A cut anywhere between 1.5 and 5.25 leaves three groups.' } },
      { worked: { title: 'Worked example: cutting the tree', setup: 'To get a set of clusters, draw a horizontal line across the dendrogram at a chosen height. Every join below the line has happened; every join above it has not. How many clusters are there at heights of 1.2, 3 and 7?',
        steps: [
          'Height 1.2: only P and Q have joined. One join from five leaves `5 − 1 = 4` clusters: {P, Q}, {R}, {S}, {T}',
          'Height 3: two joins have happened, which leaves `5 − 2 = **3**` clusters: {P, Q}, {R, S}, {T}',
          'Height 7: three joins have happened, which leaves `5 − 3 = 2` clusters: {P, Q, R, S}, {T}'
        ],
        answer: 'On the picture, you simply count the vertical lines that the cut crosses. A lower cut gives more and tighter clusters. Three looks natural here, since the longest stretch of height with no join is the one between 1.5 and 5.25.' } },
      { table: { caption: 'k-means against hierarchical clustering', head: ['', 'k-means', 'Hierarchical'], rows: [
        ['Number of clusters', 'Must be fixed first', 'Chosen afterwards from the dendrogram'],
        ['Result', 'One flat set of groups', 'Nested groups at every level'],
        ['Speed on large data', 'Fast', 'Slow, because many distances are needed'],
        ['Can a point change group?', 'Yes, in later rounds', 'No, a join or split is never undone'],
        ['Repeat runs', 'Can differ with the starting centroids', 'Same answer every time, for a given linkage']
      ] } },
      { trap: 'Agglomerative starts with many clusters and ends with one. Divisive starts with one and ends with many. Think: to agglomerate is to gather together.' },
      { tip: 'Clusters come with no labels and no right answers, so you cannot measure accuracy as you do in supervised learning. Judge them by whether the groups make economic sense and stay stable when the data change a little.' },
      { key: 'Hierarchical clustering builds nested groups, bottom up (agglomerative) or top down (divisive); the dendrogram shows the distance of each join, and the height of your cut sets the number of clusters.' }
    ] },

    { id: 'nn-structure', h: 'Neural networks: layers, nodes and one node by hand', los: [4], blocks: [
      { p: 'A **neural network** is a chain of very simple calculations, wired together so that the whole can represent very complicated relationships. The name comes from the brain, but you do not need any biology: each unit does one weighted sum and one small transformation.' },
      { list: [
        '**Input layer:** one node for each feature. The features are scaled first, often to lie between 0 and 1, so that none dominates.',
        '**Hidden layers:** one or more layers of nodes where the calculation happens. "Hidden" only means that they are neither the input nor the output.',
        '**Output layer:** the prediction. One node for a number or a yes-or-no question; one node per class when there are several classes.'
      ] },
      { p: 'The nodes are joined by links, and each link has a **weight**. These weights are the parameters that the network learns. The structure is described by the number of nodes in each layer: a 4-5-1 network has four inputs, one hidden layer of five nodes, and one output.' },
      { h3: 'What happens inside one node' },
      { p: 'Each node outside the input layer has two parts. The **summation operator** multiplies each incoming value by the weight of its link, adds the results, and adds a constant called the **bias term**. The sum is the total net input. The **activation function** then transforms that sum into the node’s output, which is passed on to the next layer.' },
      { formula: 'z = b + Σ_(j=1)^n w_j × x_j', name: 'Summation operator', vars: [['z', 'total net input to the node'], ['x_j', 'value arriving on link j'], ['w_j', 'weight of link j'], ['b', 'bias term, a constant learned with the weights (not the same as bias error)']] },
      { formula: 'Sigmoid(z) = 1 ÷ (1 + e^(−z)); ReLU(z) = max(0, z)', name: 'Two common activation functions', where: 'The sigmoid squeezes any number into the range from 0 to 1 along an S-shaped curve. ReLU (rectified linear unit) passes on positive numbers unchanged and turns negative ones into 0.' },
      { worked: { title: 'Worked example: one node computed by hand', setup: 'A hidden node receives three scaled features: 0.6 (leverage), 0.2 (coverage) and 0.9 (earnings volatility). The weights are 0.5, −0.8 and 0.4, and the bias term is 0.1.',
        steps: [
          'Multiply: `0.5 × 0.6 = 0.30`, `−0.8 × 0.2 = −0.16` and `0.4 × 0.9 = 0.36`',
          'Add, with the bias term: `z = 0.1 + 0.30 − 0.16 + 0.36 = **0.60**`',
          'With a sigmoid activation: `1 ÷ (1 + e^(−0.6)) = 1 ÷ 1.5488 = **0.6457**`',
          'With a ReLU activation: `max(0, 0.6) = 0.60`',
          'If the total had been −0.60, the sigmoid would give `1 ÷ (1 + e^(0.6)) = 0.3543` and ReLU would give 0'
        ],
        answer: 'The node sends 0.6457 (sigmoid) or 0.60 (ReLU) to the next layer. Leverage and volatility raise the signal and coverage lowers it, as the signs of the weights say.' } },
      { fig: { type: 'line', title: 'Activation functions bend the signal', x: 'Total net input, z', y: 'Output of the node', series: [{ name: 'Sigmoid', pts: [[-3, 0.0474], [-2, 0.1192], [-1, 0.2689], [0, 0.5], [1, 0.7311], [2, 0.8808], [3, 0.9526]] }, { name: 'ReLU', pts: [[-3, 0], [0, 0], [3, 3]] }], xTicks: [-3, -2, -1, 0, 1, 2, 3], note: 'The sigmoid never leaves the range 0 to 1. ReLU is flat below zero and a straight line above it.' } },
      { h3: 'Why the activation function has to be non-linear' },
      { p: 'Suppose there were no activation function, only weighted sums. The first node gives `2 × x + 1`, and the second takes that and gives `3 × (2 × x + 1) = 6 × x + 3`. Two layers have collapsed into one straight line. Any number of purely linear layers is just one linear regression. The bend added by the activation function is what lets the network represent curves, thresholds and interactions.' },
      { eg: 'With only straight planks laid flat end to end, you can build a longer straight path but never a corner. The activation function is the hinge. A few hinges give you a corner; hundreds give you something that looks like a smooth curve.' },
      { worked: { title: 'Worked example: counting what must be learned', setup: 'How many parameters does a 4-5-1 network have, if each node outside the input layer has a bias term?',
        steps: [
          'Links from the input to the hidden layer: `4 × 5 = 20`, plus 5 bias terms, makes 25',
          'Links from the hidden layer to the output: `5 × 1 = 5`, plus 1 bias term, makes 6',
          'Total: `25 + 6 = **31**`'
        ],
        answer: 'A linear regression on the same four features has 5 coefficients. The network has 31, which gives it more flexibility and a much larger appetite for data. This is why neural networks overfit small samples so easily.' } },
      { trap: 'The hyperparameters of a network are chosen by the researcher: the number of hidden layers, the nodes in each, the activation function and the learning rate. The weights and bias terms are parameters: they are learned from the training data.' },
      { key: 'A node takes a weighted sum of its inputs plus a bias term and passes it through a non-linear activation function; layers of such nodes can represent relationships that no straight line can.' }
    ] },

    { id: 'nn-training', h: 'How a network learns: forward and backward propagation', los: [4], blocks: [
      { p: 'At the start, the weights are random and the predictions are useless. Learning means adjusting the weights, little by little, until the errors are small. Each round has two halves.' },
      { list: [
        '**Forward propagation:** the features go in, each layer passes its outputs to the next, and a prediction comes out. Compare it with the known target to get the error.',
        '**Backward propagation:** work back from the output to the input, finding how much each weight contributed to the error, and change each weight a little in the direction that reduces it.'
      ] },
      { eg: 'You are cooking a sauce to match one you tasted in a restaurant. Make it, taste it, and compare: that is the forward pass. Too salty? Trace the salt back to the stock and use a little less next time: that is the backward pass. Repeat until you cannot tell the two apart.' },
      { p: 'How does the network know which way to move a weight? It works out a slope (a partial derivative): how much the total error would change if that one weight were raised slightly, with all the others held still. If the slope is negative, raising the weight reduces the error, so raise it. If the slope is positive, lower it. Following the slope downhill in this way is called **gradient descent**.' },
      { formula: 'New weight = Old weight − Learning rate × Slope of the error', name: 'Updating a weight', where: 'The slope is the partial derivative of the total error with respect to that weight. The minus sign makes the move go downhill.' },
      { def: ['Learning rate', 'The hyperparameter that sets the size of each step. If it is too large, the weights overshoot and the error may jump about or grow. If it is too small, learning takes a very long time.'] },
      { worked: { title: 'Worked example: a full forward pass', setup: 'A tiny 2-2-1 network predicts a spread. An issuer has inputs of 0.5 and 0.8, and its true spread is 1.8%. Hidden node 1 has weights 0.4 and 0.6 and a bias term of 0.1. Hidden node 2 has weights −0.7 and 0.2 and a bias term of 0.1. Both use ReLU. The output node has weights 1.5 and 0.9 on the two hidden nodes, a bias term of 0.2, and no activation, since the target is a number.',
        steps: [
          'Hidden node 1: `0.4 × 0.5 + 0.6 × 0.8 + 0.1 = 0.78`. ReLU leaves it at 0.78',
          'Hidden node 2: `−0.7 × 0.5 + 0.2 × 0.8 + 0.1 = −0.09`. ReLU turns it into 0, so this node is silent',
          'Output: `1.5 × 0.78 + 0.9 × 0 + 0.2 = **1.37**`',
          'Error: `1.8 − 1.37 = 0.43`. Squared error: `0.43² = **0.1849**`'
        ],
        answer: 'The network predicts 1.37% against a true 1.8%. It is too low, so the weights that push the output up need to rise.' } },
      { worked: { title: 'Worked example: one backward pass', setup: 'Use a learning rate of 0.1 on the network above. You will not have to do this by hand in the exam, but one pass shows that there is no magic in it. For a squared error, the slope at the output is −2 × error.',
        steps: [
          'Slope at the output: `−2 × 0.43 = −0.86`',
          'Output weight on node 1 (1.5): its slope is −0.86 times the value it multiplies, `−0.86 × 0.78 = −0.6708`. New weight: `1.5 − 0.1 × (−0.6708) = **1.5671**`',
          'Output bias term (0.2): slope −0.86. New value: `0.2 − 0.1 × (−0.86) = 0.2860`',
          'First weight of node 1 (0.4): pass back through the output weight and then multiply by the input, `−0.86 × 1.5 × 0.5 = −0.6450`. New weight: `0.4 − 0.1 × (−0.6450) = 0.4645`',
          'Second weight of node 1 (0.6): `−0.86 × 1.5 × 0.8 = −1.0320`. New weight: `0.6 − 0.1 × (−1.0320) = 0.7032`',
          'Bias term of node 1 (0.1): `−0.86 × 1.5 = −1.2900`. New value: `0.1 − 0.1 × (−1.2900) = 0.2290`',
          'Node 2 was silent, so it had no part in the error and its weights stay as they are',
          'Forward again. Node 1: `0.4645 × 0.5 + 0.7032 × 0.8 + 0.2290 = 1.0238`. Output: `1.5671 × 1.0238 + 0.2860 = **1.8904**`',
          'New squared error: `(1.8 − 1.8904)² = **0.0082**`'
        ],
        answer: 'One small step cut the squared error from 0.1849 to 0.0082. A real network repeats this over thousands of cases, many times over, until the error stops falling.' } },
      { h3: 'Why the learning rate matters' },
      { p: 'Repeat the same step with a learning rate of 0.5. Each weight moves five times as far. The new values are 1.8354 for the output weight, 0.63 for the output bias term, and 0.7225, 1.1160 and 0.7450 for hidden node 1. The prediction leaps to 4.2991, far above 1.8, and the squared error becomes 6.2453. The direction was right, but the step was so long that it went past the bottom of the valley and high up the other side.' },
      { fig: { type: 'bars', title: 'Squared error after one update, by learning rate', unit: '', dp: 4, items: [['Before any update', 0.1849], ['Learning rate 0.1', 0.0082], ['Learning rate 0.5', 6.2453]], note: 'The same direction with a different step size. A step that is too long makes things worse.' } },
      { p: 'Because networks have so many weights, they can go on lowering the training error long after they have stopped learning anything general. The defences are the ones you know: a complexity penalty on the weights, and watching the validation error during training and stopping when it starts to rise.' },
      { trap: 'Forward propagation makes the prediction and changes no weights. The weights are changed in backward propagation. If a question asks where learning happens, it is the backward pass.' },
      { key: 'A network predicts forwards, measures its error, and works backwards adjusting each weight by the learning rate times its slope; too large a rate overshoots, and too small a rate crawls.' }
    ] },

    { id: 'deep-rl', h: 'Deep learning and reinforcement learning', los: [0, 4], blocks: [
      { h3: 'Deep learning nets' },
      { p: 'A **deep neural network**, or **deep learning net**, is a neural network with many hidden layers: at least two, and often far more than that. Extra layers let it build complicated ideas out of simple ones. In a network that reads scanned company reports, early layers may respond to lines and edges, middle layers to letters, and later layers to words.' },
      { p: 'For classification, the output layer has a node for each class, and gives a probability for each one. The prediction is the class with the highest probability. For example, a net that rates news about an issuer might give 0.15 for good, 0.25 for neutral and 0.60 for bad. The three add up to 1, and the net predicts "bad".' },
      { list: [
        '**Why now:** very large data sets, much faster computer chips, and better training methods have made nets with huge numbers of weights practical.',
        '**What it is good at:** images, speech, text and other unstructured data, and relationships with a great many interacting features.',
        '**In investment work:** reading reports and transcripts, recognising patterns in images, pricing complex derivatives quickly once trained, and predicting company fundamentals.',
        '**What it costs:** a great deal of data and computing time, many hyperparameters to tune, a high risk of overfitting, and results that are hard to explain.'
      ] },
      { trap: 'Deep learning is not automatically the best choice. With a few hundred observations and a dozen features, a penalised regression or a random forest will often beat it, because the net has too little data for its many weights.' },
      { h3: 'Reinforcement learning' },
      { p: '**Reinforcement learning** has no table of right answers. An **agent** takes an **action** in an **environment**, sees the new situation (the **state**), and receives a **reward** or a penalty. Its aim is to find the way of acting that earns the greatest total reward over time. It learns by trial and error, often through a huge number of simulated attempts.' },
      { eg: 'A puppy learns to sit without a lecture. It tries things; sitting earns a treat, and jumping on the sofa does not. Over many attempts it does more of what pays. Computer programs have learned to beat the strongest human players of the board game Go in a similar spirit, partly by playing against themselves an enormous number of times.' },
      { table: { caption: 'Reinforcement learning on a trading desk', head: ['Term', 'What it means', 'An agent that executes large orders'], rows: [
        ['Agent', 'The learner', 'The program that sends the orders'],
        ['Environment', 'What it acts on', 'A simulated bond market'],
        ['State', 'The situation it sees', 'Amount left to buy, time left, current price'],
        ['Action', 'What it can do', 'Buy now, or wait'],
        ['Reward', 'What it tries to maximise', 'Cost saved against a benchmark price'],
        ['Constraint', 'What it must respect', 'Finish by the close, and stay within risk limits']
      ] } },
      { worked: { title: 'Worked example: learning which action pays', setup: 'In simulation, the agent has tried "buy now" three times and saved 4, 6 and 5 basis points. It has tried "wait" three times and saved 1, 9 and 11. It keeps a running average for each action.',
        steps: [
          'Average for buy now: `(4 + 6 + 5) ÷ 3 = 5.0`',
          'Average for wait: `(1 + 9 + 11) ÷ 3 = **7.0**`. So far, waiting looks better, and the agent chooses it more often',
          'It waits again and saves only 3. The new average is `(1 + 9 + 11 + 3) ÷ 4 = **6.0**`',
          'The same update as a small correction: old average plus a share of the surprise, `7.0 + 0.25 × (3 − 7.0) = 6.0`'
        ],
        answer: 'Waiting still looks better, 6.0 against 5.0, but less clearly. Nobody told the agent that waiting is right: it worked that out from rewards.' } },
      { p: 'The agent faces a tension. If it always repeats the action with the best average (**exploitation**), it may never discover something better. If it always tries new things (**exploration**), it never uses what it has learned. Good agents explore a lot at first and less later on.' },
      { list: [
        '**How it differs from supervised learning:** there are no labels saying which action was right, only rewards, and these may come long after the action that earned them.',
        '**How it differs from unsupervised learning:** it is not searching for groups or components. It is learning what to do.',
        '**The difficulty in markets:** an agent needs a very large number of attempts. Market history happened only once and conditions change, so it usually learns in a simulator, and it is only as good as that simulator.'
      ] },
      { key: 'Deep learning nets are neural networks with many hidden layers, suited to complex and unstructured data; reinforcement learning trains an agent by trial and error to choose the actions that earn the most reward over time.' }
    ] },

    { id: 'choosing', h: 'Choosing the right algorithm', los: [0, 2, 3, 4], blocks: [
      { p: 'Most exam questions on this module describe a task and ask which algorithm fits. Work through four questions in order and the choice is nearly made for you.' },
      { fig: { type: 'flow', title: 'Four questions that lead to an algorithm', steps: [['Too many features?', 'If they overlap heavily, reduce them first with PCA'], ['Is there a known target?', 'No: clustering. Yes: supervised learning'], ['Number or category?', 'A number is regression, a category is classification'], ['Simple or complex pattern?', 'Simple: a linear or easily read method. Complex: forest or neural network']] } },
      { h3: 'If there is a known numerical target' },
      { p: 'If the relationship is roughly linear and there are many candidate features, use penalised regression such as LASSO. If it is non-linear, use a regression tree when it has to be easy to explain, a random forest when accuracy matters more, or a neural network when there are plenty of data and the pattern is very complex. KNN is an option when similar cases are a sensible guide and there are only a few relevant features.' },
      { h3: 'If there is a known category' },
      { p: 'If the classes can be separated in a fairly simple way, use an SVM or KNN. If the pattern is non-linear with many interactions, use a classification tree for readability, a random forest for accuracy, or a neural network for very complex data.' },
      { h3: 'If there is no target' },
      { p: 'If you want groups and know how many, use k-means. If you do not know how many, or want to see how the groups nest, use hierarchical clustering. For very complex data, neural networks can cluster too. If you want fewer features and not groups of observations, use PCA.' },
      { table: { caption: 'All the methods side by side', head: ['Method', 'Job', 'Key hyperparameter', 'Main strength', 'Main weakness'], rows: [
        ['LASSO', 'Regression', 'Penalty strength, lambda', 'Drops useless features and stays readable', 'Linear only'],
        ['SVM', 'Classification', 'Price of slack', 'Wide margin resists distant outliers', 'Harder to read when non-linear'],
        ['KNN', 'Both', 'Number of neighbours', 'No assumptions, simple idea', 'Sensitive to scale and irrelevant features'],
        ['CART', 'Both', 'Depth, leaf size', 'Easy to read, finds interactions', 'A single tree overfits'],
        ['Random forest', 'Both', 'Features per split, number of trees', 'Accurate and stable', 'Black box'],
        ['PCA', 'Dimension reduction', 'Number of components', 'Removes overlap between features', 'Components are hard to name'],
        ['k-means', 'Clustering', 'Number of clusters', 'Fast on large data', 'k must be fixed first'],
        ['Hierarchical', 'Clustering', 'Linkage, height of the cut', 'No need to fix the number of clusters', 'Slow on large data'],
        ['Neural network', 'Both, and more', 'Layers, nodes, learning rate', 'Captures very complex patterns', 'Needs much data, black box']
      ] } },
      { worked: { title: 'Worked example: five short cases', setup: 'Match each request made to Harrow Lane’s data team with a method.',
        steps: [
          '"We have 80 possible factors and want a readable model of next quarter’s spread." Known target, a number, many features, readable: **LASSO**',
          '"Sort 5,000 issuers into exactly 12 groups by how their bonds behave." No target, number of groups given, large data: **k-means**',
          '"Show how our 40 holdings relate to each other. We do not know how many groups there are." No target, unknown number, small data: **hierarchical clustering**',
          '"Predict default from features that interact in ways we cannot specify. Accuracy matters more than explaining it." Known category, non-linear, black box accepted: **random forest**',
          '"These 30 yield measures move together. Give us a few numbers that sum them up." No target, fewer features wanted: **PCA**'
        ],
        answer: 'In each case, two or three words in the request decide the answer. Look for "how many groups", "easy to explain", "known outcome" and "interact".' } },
      { h3: 'Methods also work in teams' },
      { p: 'Real projects combine methods. Harrow Lane might use PCA to turn 30 yield measures into three components, k-means to group the issuers, and then train a random forest in each group to predict downgrades. Unsupervised methods often prepare the ground for supervised ones.' },
      { p: 'And no method rescues a poor question or poor data. Test on data from after the training period, compare every complex model with a simple one, and ask whether the pattern makes economic sense. If a simple model does nearly as well, use it: it is easier to explain, cheaper to run and less likely to break.' },
      { trap: 'Wrong options in these questions often come from the wrong family: k-means offered for a problem with labels, or KNN offered for one without. Settle "supervised or not" first and you will remove them at once.' },
      { key: 'Ask in order: too many features, is there a target, is it a number or a category, and is the pattern simple or complex; the answers, together with how readable the model must be, point to the method.' }
    ] }
  ],
  recap: [
    'Machine learning searches for a pattern with few assumptions and is judged by how well it predicts unseen data; traditional statistics starts with an assumed structure and tests it.',
    'Supervised learning has labels (a numerical target is regression, a categorical target is classification); unsupervised learning has none and does dimension reduction or clustering.',
    'Fit on the training sample, choose on the validation sample, and judge once on the test sample.',
    'Out-of-sample error is bias error (too simple) plus variance error (too sensitive to the training data) plus base error (noise nobody can remove).',
    'On learning curves, lines that meet too low mean bias, and a wide gap between them means variance.',
    'Overfitting is fought with complexity penalties, which charge for each extra piece of the model, and with cross-validation, where each fold validates once.',
    'LASSO adds lambda times the sum of absolute slopes to the squared errors, and sets weak coefficients to exactly zero.',
    'An SVM finds the boundary with the widest margin, set by the support vectors; a soft margin allows some violations at a cost.',
    'KNN predicts from the most similar known cases, needs scaled and relevant features, and depends on the choice of k.',
    'CART picks the split with the greatest fall in impurity or squared error; limits on growth and pruning keep it from memorising.',
    'Voting mixes algorithms, bagging mixes bootstrap samples, and a random forest also randomises the features at each split so that its trees are less correlated.',
    'PCA builds uncorrelated components ranked by variance; eigenvectors are the weights and eigenvalues the variances, and the scree plot shows how many to keep.',
    'k-means needs the number of clusters first and is fast; hierarchical clustering needs no number and shows nested groups on a dendrogram.',
    'A neural network passes weighted sums through non-linear activation functions, predicts forwards and learns backwards; deep nets have many hidden layers, and reinforcement learning learns from rewards.'
  ],
  formulas: [
    ['Out-of-sample error', 'Out-of-sample error = Bias error + Variance error + Base error'],
    ['Cross-validation error', 'CV error = (1 ÷ k) × Σ_(j=1)^k E_j'],
    ['LASSO penalty term', 'Penalty = λ × Σ_(k=1)^K abs(b_k)'],
    ['Linear classifier (SVM)', 'Score = b + w₁x₁ + w₂x₂'],
    ['SVM margin', 'Margin = 2 ÷ √(w₁² + w₂²)'],
    ['Euclidean distance', 'd = √(Σ_(j=1)^n (x_j − z_j)²)'],
    ['Gini impurity', 'Gini = 1 − Σ_(i=1)^m p_i²'],
    ['Entropy', 'Entropy = −Σ_(i=1)^m p_i × log₂(p_i)'],
    ['Information gain', 'Information gain = Entropy before split − Σ_(c=1)^C w_c × Entropy_c'],
    ['Variance of an average of trees', 'Variance of the average = ρ × σ² + ((1 − ρ) × σ²) ÷ B'],
    ['Variance explained (PCA)', 'Share explained by component j = λ_j ÷ Σ_(i=1)^n λ_i'],
    ['Summation operator', 'z = b + Σ_(j=1)^n w_j × x_j'],
    ['Activation functions', 'Sigmoid(z) = 1 ÷ (1 + e^(−z)); ReLU(z) = max(0, z)'],
    ['Weight update', 'New weight = Old weight − Learning rate × Slope of the error']
  ],
  glossary: [
    ['Activation function', 'The non-linear transformation that a neural network node applies to its total net input.'],
    ['Bagging', 'Training the same algorithm on many bootstrap samples and combining the results by vote or average.'],
    ['Base error', 'Error that comes from randomness in the data and cannot be removed by any model.'],
    ['Bias error', 'Error from a model too simple to fit the pattern, seen as a high in-sample error.'],
    ['Black box', 'A model whose route from inputs to prediction cannot easily be explained.'],
    ['Centroid', 'The average position of the members of a cluster.'],
    ['Cross-validation', 'Estimating out-of-sample error by letting parts of the data take turns as the validation sample.'],
    ['Dendrogram', 'The tree diagram of hierarchical clustering, in which the height of each arch is the distance between the clusters joined.'],
    ['Eigenvalue', 'The variance of the data along one principal component.'],
    ['Eigenvector', 'The set of weights on the original features that defines one principal component.'],
    ['Ensemble learning', 'Combining the predictions of several models to get a more accurate and stable result.'],
    ['Feature', 'An input variable used to predict the target or to describe an observation.'],
    ['Hyperparameter', 'A setting chosen by the researcher before training, such as lambda, k or the learning rate.'],
    ['Information gain', 'The fall in entropy achieved by a split in a tree.'],
    ['Labelled data', 'Observations for which the value of the target is known.'],
    ['LASSO', 'Penalised regression that charges for the sum of absolute slopes and drops weak features.'],
    ['Learning rate', 'The hyperparameter that sets how far weights move in each update.'],
    ['Overfitting', 'Learning the noise in the training sample, so that performance falls on new data.'],
    ['Pruning', 'Cutting back branches of a grown tree that add little predictive power.'],
    ['Random forest', 'Many bagged trees that each consider only a random subset of features at every split.'],
    ['Regularisation', 'Any method that holds down the complexity of a model to reduce overfitting.'],
    ['Scree plot', 'A chart of the share of variance explained by each principal component, largest first.'],
    ['Soft margin', 'An SVM setting that accepts some points inside the margin or misclassified, at a penalty.'],
    ['Support vectors', 'The observations nearest to an SVM’s boundary, which fix its position.'],
    ['Variance error', 'Error from a model that reacts too strongly to its particular training sample, seen as a high out-of-sample error.']
  ],
  checks: [
    ['1000*0.6', '600'], ['1000*0.2', '200'], ['99-70', '29'], ['160/200*100', '80%'],
    ['(1-2.5)*(2.1-3.5)+(2-2.5)*(2.7-3.5)+(3-2.5)*(4.3-3.5)+(4-2.5)*(4.9-3.5)', '5.0'],
    ['((2.1-2)**2+(2.7-3)**2+(4.3-4)**2+(4.9-5)**2)/4', '0.05'],
    ['6.2-(1+5)', '0.2'],
    ['(()=>{const X=[1,2,3,4],Y=[2.1,2.7,4.3,4.9];let s=0;for(let i=0;i<4;i++){let t=Y[i];for(let j=0;j<4;j++)if(j!==i)t*=(5-X[j])/(X[i]-X[j]);s+=t}return s})()', '2.5'],
    ['6.2-(()=>{const X=[1,2,3,4],Y=[2.1,2.7,4.3,4.9];let s=0;for(let i=0;i<4;i++){let t=Y[i];for(let j=0;j<4;j++)if(j!==i)t*=(5-X[j])/(X[i]-X[j]);s+=t}return s})()', '3.7'],
    ['5+0.7+2', '7.7'], ['3+1.2+2', '6.2'], ['2+2.4+2', '6.4'], ['1.5+4+2', '7.5'], ['1.2+6.5+2', '9.7'], ['9+0.3+2', '11.3'], ['96-75', '21'],
    ['1.8*1.9+3*3.9+5.2*6.6+6*6.9', '90.84'], ['1.8**2+9+5.2**2+36', '75.28'], ['90.84/75.28', '1.2067'], ['4*90.84/75.28', '4.8268'],
    ['((1.5-90.84/75.28)**2+(4.4-4*90.84/75.28)**2)/2', '0.1341'], ['(0.16+0.25)/2', '0.2050'],
    ['(1.5-90.84/75.28)**2', '0.0860'], ['(4.4-4*90.84/75.28)**2', '0.1821'],
    ['1.5+3*3.9+4*4.4+6*6.9', '72.20'], ['1+9+16+36', '62.00'], ['72.2/62', '1.1645'], ['1.8*72.2/62', '2.0961'], ['5.2*72.2/62', '6.0555'],
    ['((1.9-1.8*72.2/62)**2+(6.6-5.2*72.2/62)**2)/2', '0.1675'], ['(0.4**2+0.3**2)/2', '0.1250'],
    ['1.5+1.8*1.9+4*4.4+5.2*6.6', '56.84'], ['1+1.8**2+16+5.2**2', '47.28'], ['56.84/47.28', '1.2022'], ['3*56.84/47.28', '3.6066'], ['6*56.84/47.28', '7.2132'],
    ['((3.9-3*56.84/47.28)**2+(6.9-6*56.84/47.28)**2)/2', '0.0921'], ['(0.5**2+0.3**2)/2', '0.1700'],
    ['(()=>{const x=[1,1.8,3,4,5.2,6],y=[1.5,1.9,3.9,4.4,6.6,6.9];let t=0;for(const f of [[0,3],[1,4],[2,5]]){let a=0,b=0;x.forEach((v,i)=>{if(!f.includes(i)){a+=v*y[i];b+=v*v}});f.forEach(i=>t+=(y[i]-a/b*x[i])**2/2)}return t/3})()', '0.1312'],
    ['(()=>{const x=[1,1.8,3,4,5.2,6],y=[1.5,1.9,3.9,4.4,6.6,6.9];let t=0;for(const f of [[0,3],[1,4],[2,5]])f.forEach(i=>{let m=9,p=0;x.forEach((v,j)=>{if(!f.includes(j)&&Math.abs(v-x[i])<m){m=Math.abs(v-x[i]);p=y[j]}});t+=(y[i]-p)**2/2});return t/3})()', '0.1667'],
    ['52+5*1.1', '57.5'], ['47+5*2', '57.0'], ['44.5+5*3.6', '62.5'], ['52+10*1.1', '63.0'], ['47+10*2', '67.0'], ['44.5+10*3.6', '80.5'],
    ['47-44.5', '2.5'], ['5*(3.6-2)', '8.0'],
    ['10*(0.7-1.2)**2+7', '9.5'], ['10*1.2**2', '14.4'], ['10*(0.1-0.3)**2+1', '1.4'], ['10*0.3**2', '0.9'],
    ['(()=>{let m=1e9,a=0;for(let b=-2;b<=2;b+=0.001){const c=10*(b-1.2)**2+10*Math.abs(b);if(c<m){m=c;a=b}}return a})()', '0.7'], ['10/20', '0.5'],
    ['44.5/20', '2.225'], ['47/20', '2.350'], ['52/20', '2.600'],
    ['0.2+0.24*3-0.32*6', '−1.00'], ['0.2+0.24*6-0.32*2', '1.00'], ['0.2+0.24*8-0.32*2', '1.48'], ['0.2+0.24*2-0.32*7', '−1.56'],
    ['Math.hypot(0.24,0.32)', '0.40'], ['2/Math.hypot(0.24,0.32)', '5.0'], ['0.2+0.24*5-0.32*3', '0.44'], ['0.44/0.4', '1.1'],
    ['Math.sqrt(5)', '2.24'], ['0.2+0.24*5-0.32*4', '0.12'], ['1+0.2+0.24*5-0.32*4', '1.12'],
    ['Math.hypot(0.3,0.4)', '0.5'], ['Math.hypot(0.6,0)', '0.6'], ['Math.hypot(0.6,-0.8)', '1.0'], ['Math.hypot(0,1.2)', '1.2'], ['Math.hypot(-0.5,-1.2)', '1.3'], ['Math.hypot(1.2,1.6)', '2.0'],
    ['(4.2+2.9+3.1)/3', '3.4'], ['Math.sqrt(61)', '7.81'], ['Math.hypot(0.1,40)', '40.00'],
    ['1-(0.16+0.36)', '0.48'], ['1-(0.75**2+0.25**2)', '0.3750'], ['1-(1/36+25/36)', '0.2778'], ['0.4*0.375+0.6*(1-26/36)', '0.3167'], ['0.48-(0.4*0.375+0.6*(1-26/36))', '0.1633'],
    ['1-(0.36+0.16)', '0.4800'], ['1-(0.04+0.64)', '0.3200'], ['(0.48+0.32)/2', '0.4000'], ['0.48-(0.48+0.32)/2', '0.0800'],
    ['-0.4*Math.log2(0.4)', '0.5288'], ['-0.6*Math.log2(0.6)', '0.4422'], ['-0.4*Math.log2(0.4)-0.6*Math.log2(0.6)', '0.9710'],
    ['-0.75*Math.log2(0.75)', '0.3113'], ['-0.75*Math.log2(0.75)-0.25*Math.log2(0.25)', '0.8113'], ['-Math.log2(1/6)/6', '0.4308'], ['-5*Math.log2(5/6)/6', '0.2192'], ['-Math.log2(1/6)/6-5*Math.log2(5/6)/6', '0.6500'],
    ['0.4*(-0.75*Math.log2(0.75)-0.25*Math.log2(0.25))+0.6*(-Math.log2(1/6)/6-5*Math.log2(5/6)/6)', '0.7145'],
    ['-0.4*Math.log2(0.4)-0.6*Math.log2(0.6)-0.4*(-0.75*Math.log2(0.75)-0.25*Math.log2(0.25))-0.6*(-Math.log2(1/6)/6-5*Math.log2(5/6)/6)', '0.2564'],
    ['-0.2*Math.log2(0.2)-0.8*Math.log2(0.8)', '0.7219'], ['0.5*(-0.4*Math.log2(0.4)-0.6*Math.log2(0.6))+0.5*(-0.2*Math.log2(0.2)-0.8*Math.log2(0.8))', '0.8464'],
    ['0.5*(-0.4*Math.log2(0.4)-0.6*Math.log2(0.6))-0.5*(-0.2*Math.log2(0.2)-0.8*Math.log2(0.8))', '0.1245'],
    ['(2+2.4+5+5.4)/4', '3.7'], ['(1.7**2*2+1.3**2*2)/4', '2.29'], ['(0.2**2+0.2**2)/2', '0.04'],
    ['15/20*100', '75%'], ['17/20*100', '85%'], ['16/20*100', '80%'],
    ['0.7**3', '0.343'], ['3*0.49*0.3', '0.441'], ['0.7**3+3*0.49*0.3', '0.784'], ['10*0.7**3*0.3**2+5*0.7**4*0.3+0.7**5', '0.83692'],
    ['0.9**10', '0.3487'], ['1-0.9**10', '0.6513'], ['0.6*4+0.4*4/100', '2.416'], ['0.2*4+0.8*4/100', '0.832'],
    ['1.8/2*100', '90%'], ['0.7071*(1.5+0.9)', '1.6970'], ['Math.SQRT1_2*(1.5-0.9)', '0.4243'], ['2*0.7071**2', '1.0000'],
    ['3.6/8*100', '45.00%'], ['1.9/8*100', '23.75%'], ['5.5/8*100', '68.75%'], ['6.5/8*100', '81.25%'], ['7/8*100', '87.50%'], ['7.4/8*100', '92.50%'], ['7.7/8*100', '96.25%'], ['7.9/8*100', '98.75%'], ['3.6+1.9+1+0.5+0.4+0.3+0.2+0.1', '8'],
    ['Math.hypot(1,1)', '1.414'], ['Math.hypot(1,2)', '2.236'], ['Math.hypot(1.5,1.5)', '2.121'], ['Math.hypot(3,2.25)', '3.750'], ['21/4', '5.25'],
    ['(()=>{const P=[[1,2],[2,1],[3,3],[6,5],[7,7],[8,6]];let c=[[1,2],[3,3]];for(let r=0;r<9;r++){const g=[[],[]];P.forEach(p=>g[Math.hypot(p[0]-c[0][0],p[1]-c[0][1])<=Math.hypot(p[0]-c[1][0],p[1]-c[1][1])?0:1].push(p));c=g.map(h=>[0,1].map(k=>h.reduce((a,p)=>a+p[k],0)/h.length))}return P.reduce((a,p)=>a+Math.min(...c.map(q=>(p[0]-q[0])**2+(p[1]-q[1])**2)),0)})()', '8'],
    ['[[1,2,1.5,1.5],[2,1,1.5,1.5],[3,3,6,5.25],[6,5,6,5.25],[7,7,6,5.25],[8,6,6,5.25]].reduce((a,p)=>a+(p[0]-p[2])**2+(p[1]-p[3])**2,0)', '23.75'],
    ['4*4', '16'], ['(5+6.5+4+5.5)/4', '5.25'], ['(7+5.5)/2', '6.25'], ['(12+11)/2', '11.50'], ['((14-2)+(14-3)+(14-7)+(14-8.5))/4', '8.875'],
    ['0.5*0.6-0.8*0.2+0.4*0.9+0.1', '0.60'], ['1+Math.exp(-0.6)', '1.5488'], ['1/(1+Math.exp(-0.6))', '0.6457'], ['1/(1+Math.exp(0.6))', '0.3543'], ['(4+1)*5+(5+1)', '31'],
    ['0.4*0.5+0.6*0.8+0.1', '0.78'], ['-0.7*0.5+0.2*0.8+0.1', '−0.09'], ['1.5*0.78+0.2', '1.37'], ['(1.8-1.37)**2', '0.1849'],
    ['-0.86*0.78', '−0.6708'], ['1.5+0.1*0.86*0.78', '1.5671'], ['0.2+0.086', '0.2860'], ['0.4+0.1*0.86*1.5*0.5', '0.4645'], ['0.6+0.1*0.86*1.5*0.8', '0.7032'], ['0.1+0.1*0.86*1.5', '0.2290'],
    ['0.4645*0.5+0.7032*0.8+0.229', '1.0238'], ['(1.5+0.1*0.86*0.78)*(0.4645*0.5+0.7032*0.8+0.229)+0.286', '1.8904'], ['(1.8-((1.5+0.1*0.86*0.78)*(0.4645*0.5+0.7032*0.8+0.229)+0.286))**2', '0.0082'],
    ['1.5+0.5*0.86*0.78', '1.8354'], ['0.6+0.5*0.86*1.5*0.8', '1.1160'], ['0.4+0.5*0.86*1.5*0.5', '0.7225'], ['0.1+0.5*0.86*1.5', '0.7450'],
    ['1.8354*(0.7225*0.5+1.116*0.8+0.745)+0.63', '4.2991'], ['(1.8-(1.8354*(0.7225*0.5+1.116*0.8+0.745)+0.63))**2', '6.2453'],
    ['1-0.15-0.25', '0.60'], ['(4+6+5)/3', '5.0'], ['(1+9+11)/3', '7.0'], ['(1+9+11+3)/4', '6.0']
  ]
});
