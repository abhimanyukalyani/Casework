/* Level II Quantitative Methods, Learning Module 7: Big Data Projects.
   Original teaching text written for this site. */
LESSON('r2-quant-07', {
  minutes: 115,
  why: 'The machine learning chapter introduced the algorithms. This chapter is about everything around them: getting raw data into a usable state, exploring it, choosing what the model sees, training it, and judging whether it is any good. Most of the effort in a real project sits here, and so do most of the exam questions: naming the error in a messy table, computing a TF-IDF or an F1 score, and saying what to fix when a model performs badly.',
  before: ['r2-quant-06', 'r2-quant-04', 'r1-quant-05'],
  outcomes: [
    'Identify the steps of a data analysis project, for structured data and for text, and explain what each one does',
    'Describe the aims and steps of preparing and wrangling data, with examples of each kind of error and transformation',
    'Evaluate how well a machine learning algorithm fits, using a confusion matrix, precision, recall, F1, accuracy, ROC and AUC, and RMSE',
    'Describe the aims and methods of data exploration: exploratory analysis, feature selection and feature engineering',
    'Describe how features are extracted, selected and engineered from text, including term frequency, TF-IDF, chi-square, mutual information, n-grams, named entities and parts of speech',
    'Describe the aims, steps and techniques of model training: method selection, performance evaluation and tuning',
    'Describe how text is prepared, wrangled and explored so that it can be used in a financial forecast'
  ],
  sections: [
    { id: 'what-is-big-data', h: 'What makes data big: volume, variety, velocity and veracity', los: [0], blocks: [
      { p: 'Analysts have always used data. What changed is how much there is, how many shapes it comes in and how quickly it arrives. **Big data** is the name for data sets that are too large, too mixed or too fast for a spreadsheet and a careful person to handle. Four words, all starting with V, describe what makes them different.' },
      { list: [
        '**Volume** is the sheer quantity. Think of every card payment a bank processes in a year, or every message posted about listed companies. Storage and computing time become real constraints.',
        '**Variety** is the range of types and sources. Prices and balance sheets sit in tidy tables. News, call recordings, satellite pictures and web pages do not.',
        '**Velocity** is the speed at which data is created and has to be processed. A daily price file is slow; a live feed of quotes or posts is fast. Live data is called low-latency or real-time data.',
        '**Veracity** is how far the data can be trusted. Online text contains errors, spam, jokes, fake accounts and paid promotion.'
      ] },
      { p: 'The first three describe the data itself. Veracity is about its credibility, and it matters most when the data is used to **infer or predict** something. A model trained on unreliable data gives unreliable answers with a great deal of confidence. Larger volume does not repair poor veracity: a million biased posts are still biased.' },
      { eg: 'Picture a large market. Volume is how many stalls there are. Variety is that they sell fish, books and shoes. Velocity is how fast the stock turns over. Veracity is whether the label on the fish is true.' },
      { h3: 'Structured and unstructured data' },
      { p: '**Structured data** fits into rows and columns. Each row is one observation, also called an **instance**, and each column is one attribute, called a **feature**. **Unstructured data** has no such layout: text, sound, pictures and video. A computer cannot fit a model to a paragraph, so unstructured data must first be turned into numbers in a table. Much of this chapter is about that conversion.' },
      { def: ['Target variable', 'The outcome a supervised model learns to predict, such as "paid late: yes or no". It is also called the label. The other columns, the features, are the inputs used to predict it.'] },
      { h3: 'The two projects we follow' },
      { p: 'We use two invented projects. In the first, **Tamarind Capital** lends to small suppliers by buying their unpaid invoices. It wants to predict which invoices will be **paid late**. Its data is structured: one row for each invoice. In the second, the fund manager **Harbour Lane** wants to read news sentences about Kestrel Motors and other companies and judge whether each is good or bad news. Its data is text.' },
      { table: { caption: 'The two running projects', head: ['', 'Tamarind Capital', 'Harbour Lane'], rows: [
        ['Question', 'Will this invoice be paid late?', 'Is this sentence good or bad news?'],
        ['Data', 'Structured table of invoices', 'Unstructured news text'],
        ['One instance', 'One invoice', 'One sentence'],
        ['Features', 'Amount, credit days, sector, buyer’s age', 'Words and short phrases'],
        ['Target', 'Late or on time', 'Positive or negative']
      ] } },
      { trap: 'Exam vignettes describe a V without naming it. "Posts could be from fake accounts" is veracity, not variety. "Text, audio and tables from nine sources" is variety, not volume. "Updated every few milliseconds" is velocity.' },
      { key: 'Volume is how much, variety is how many kinds, velocity is how fast, and veracity is how trustworthy, which matters most when you use the data to predict.' }
    ] },

    { id: 'project-steps', h: 'The steps of a project, for tables and for text', los: [0], blocks: [
      { p: 'A data project is a chain. If the question is vague, the wrong data is collected; if the data is dirty, a clever model learns the dirt. The steps below keep the chain in order. The list for structured data and the list for text match closely: only the names of the early steps differ.' },
      { fig: { type: 'flow', title: 'Five steps when the data is structured', steps: [['1. Conceptualise the task', 'What is predicted, for whom, and how will it be used?'], ['2. Collect data', 'Internal records and outside sources'], ['3. Prepare and wrangle', 'Clean errors, then reshape for the model'], ['4. Explore', 'Look, select features, engineer features'], ['5. Train the model', 'Choose a method, evaluate, tune']] } },
      { h3: 'Structured data, step by step' },
      { list: [
        '**Conceptualisation of the modelling task.** Decide what the output is, who will use it, how it fits into the business, and what a wrong answer costs. Tamarind’s output is "late or on time" for each invoice, used by a credit officer before buying the invoice.',
        '**Data collection.** Gather numbers from inside the firm and from outside providers. Tamarind has its own payment history and buys credit scores for the buyers.',
        '**Data preparation and wrangling.** Preparation, or **cleansing**, finds and fixes errors in the raw data. Wrangling, or **preprocessing**, reshapes the clean data so that a model can read it.',
        '**Data exploration.** Study the data with charts and summary statistics, choose the useful features, and build new ones.',
        '**Model training.** Choose a suitable method, measure its performance, and tune it.'
      ] },
      { h3: 'Text data, step by step' },
      { list: [
        '**Text problem formulation.** State the inputs and outputs precisely. Harbour Lane’s input is a sentence; its output is a class, positive or negative. In a supervised project, someone must also decide how the training text will be labelled.',
        '**Data (text) curation.** Gather the text, from web pages, news services, filings or internal notes, and for supervised learning attach reliable labels. Labels made by people are called **annotations**.',
        '**Text preparation and wrangling.** Clean the text, split it into words, and convert it into a structured table.',
        '**Text exploration.** Study word counts, choose useful words, and build new features such as phrases.',
        'After these four, **model training** works on the resulting table just as it does for structured data.'
      ] },
      { fig: { type: 'sides', title: 'The same journey under two sets of names', left: ['Structured data', ['Conceptualise the modelling task', 'Collect data', 'Prepare and wrangle data', 'Explore data', 'Train the model']], right: ['Text data', ['Formulate the text problem', 'Curate the text', 'Prepare and wrangle text', 'Explore text', 'Train the model']] } },
      { h3: 'Collecting data in practice' },
      { p: 'Internal data usually lives in the firm’s databases. External data often arrives through an **application programming interface (API)**, a set of agreed commands that lets one program request data from another, or as a plain file such as a comma-separated file.' },
      { p: 'Files from vendors normally come with a **readme** document that says what each field means. Buying clean data saves time; collecting and cleaning your own costs time but can give an edge that rivals lack.' },
      { p: 'Web pages can be gathered by automated programs called **web spiders** or crawlers, a practice known as web scraping. Whether a site permits this, and whether the data holds personal details, are legal and ethical questions to settle before collection, not afterwards.' },
      { h3: 'The steps loop back' },
      { p: 'The list looks like a straight line but the work is **iterative**. If the first model performs poorly, the team may go back to build a better feature, clean a column again, or collect more examples. Say Tamarind’s model misses many late invoices from one country: the remedy may be more data from that country, not a new algorithm.' },
      { trap: 'Know which activity belongs to which step. Removing a duplicate row is preparation. Turning a birth date into an age is wrangling. Dropping an unhelpful column because it does not predict the target is feature selection, part of exploration. Changing a penalty setting is tuning, part of training.' },
      { key: 'Define the problem, gather the data, prepare and wrangle it, explore it, then train the model; text follows the same path, with formulation and curation as its first two steps, and any step can send you back.' }
    ] },

    { id: 'cleansing', h: 'Data preparation: six kinds of error in a raw table', los: [1], blocks: [
      { p: 'Raw data is almost never ready to use. People skip boxes, type numbers in the wrong place, and enter the same record twice. **Data cleansing** is the work of finding and fixing those errors before any modelling. Here are seven raw rows from Tamarind’s invoice file. Nearly every row has something wrong with it.' },
      { table: { caption: 'Tamarind’s raw invoice file', head: ['Row', 'Invoice', 'Buyer', 'Issued', 'Due', 'Amount', 'Buyer founded', 'Paid late?'], rows: [
        ['1', 'INV-101', 'Aldergate Foods', '4 Mar 2026', '3 Apr 2026', '$42,000', '1998', 'Yes'],
        ['2', 'INV-102', 'Brightwell Toys', '2026/03/06', '5 Apr 2026', '18.5K', '2004', 'No'],
        ['3', 'INV-103', 'Corran Steel', '9 Mar 2026', '8 Apr 2026', '$65,000', '2199', 'No'],
        ['4', 'INV-104', 'Dunmore Print', '10 Mar 2026', '9 May 2026', '(blank)', '2011', 'No'],
        ['5', 'INV-105', 'Elmsby Dairy', '12 Mar 2026', '2 Mar 2026', '$9,000', '1987', 'No'],
        ['6', 'INV-106', 'Farrow Retail', '13 Mar 2026', '12 Apr 2026', '$27,000', '2015', 'Don’t know'],
        ['7', 'INV-101', 'Aldergate Foods', '4 Mar 2026', '3 Apr 2026', '$42,000', '1998', 'Yes']
      ] } },
      { p: 'There are six error types to recognise. The names are close to one another, so learn each with its test question.' },
      { table: { caption: 'The six error types, using the table above', head: ['Error', 'Test question', 'In our table', 'Usual fix'], rows: [
        ['Incompleteness', 'Is a value missing?', 'Row 4 has no amount', 'Find the value, fill it with a sensible estimate, or drop the row'],
        ['Invalidity', 'Is the value outside its possible range?', 'Row 3: a buyer founded in 2199', 'Check another record and correct it'],
        ['Inaccuracy', 'Does the entry fail to record the true value?', 'Row 6: "Don’t know" for a fact that is either yes or no', 'Look up the true value in business records, or drop the row'],
        ['Inconsistency', 'Does the value clash with another value or with reality?', 'Row 5: due before it was issued', 'Check against another source and correct whichever is wrong'],
        ['Non-uniformity', 'Is the same thing written in different formats?', 'Row 2: another date format, and 18.5K in place of $18,500', 'Convert everything to one standard format'],
        ['Duplication', 'Does the same observation appear twice?', 'Row 7 repeats row 1', 'Remove the repeat']
      ] } },
      { p: 'Some pairs need care. An **invalid** value is impossible by itself: no company was founded in 2199. An **inconsistent** value may look perfectly normal by itself: 2 March 2026 is a real date. It is only wrong when set beside the issue date of 12 March. An **inaccurate** value is one that does not give the true value of what was asked.' },
      { eg: 'On a form, an age of 240 is invalid. An age of 6 next to "job: airline pilot" is inconsistent. An age left empty is incomplete. An age of "forty" when all the others are digits is non-uniform.' },
      { h3: 'Finding and fixing the errors' },
      { p: 'Nobody can read a million rows. Analysts start with **metadata**, which is data about the data: how many values each column has, its smallest and largest value, its type and its number of missing entries. A maximum of 2199 in "Buyer founded" shows up at once. Software then applies rules to every row, and a person reviews the few cases that rules cannot settle.' },
      { p: 'Missing values can be dropped or filled. Filling is called **imputation**: use the mean or median for a numeric column, the most common value for a category, or an estimate from similar rows. Dropping rows is simple, but if invoices with missing amounts are more often late, dropping them distorts the sample.' },
      { worked: { title: 'Worked example: cleaning Tamarind’s seven rows', setup: 'Go through the raw table row by row and decide what to do, using the firm’s own invoice copies as the second source.',
        steps: [
          'Row 7 is the same invoice as row 1, so delete row 7. Six rows remain',
          'Row 2: rewrite the date as 6 Mar 2026 and the amount as `18.5 × $1,000 = $18,500`',
          'Row 3: the invoice copy shows that Corran Steel was founded in 1999, so correct 2199 to 1999',
          'Row 4: the invoice copy shows an amount of $31,000, so fill it in',
          'Row 5: the copy shows a due date of 2 May 2026, so correct the month',
          'Row 6: the bank record shows payment arrived on time, so replace "Don’t know" with No'
        ],
        answer: 'Six complete, valid and consistent rows, all in one format. Each correction came from a second source, not from a guess.' } },
      { trap: 'The commonest slip is to call every wrong value "inaccurate". On the exam, choose the most specific label: missing is incomplete, impossible is invalid, clashing is inconsistent, a different format is non-uniform, repeated is a duplicate.' },
      { key: 'Cleansing fixes six errors: incomplete, invalid, inaccurate, inconsistent, non-uniform and duplicate entries, preferably by checking a second source.' }
    ] },

    { id: 'wrangling', h: 'Data wrangling: reshaping clean data for the model', los: [1], blocks: [
      { p: 'Clean data is correct, but it may still be in the wrong shape. A model cannot use the text "Yes", learns little from a raw issue date, and is distracted by an invoice number. **Data wrangling**, also called preprocessing, reshapes the data. It has two parts: **transformation**, covered here, and **scaling**, covered two sections from now. Outliers, which we handle in between, are normally dealt with before scaling.' },
      { p: 'Five transformations have names you must know.' },
      { table: { caption: 'The five transformations', head: ['Name', 'What it does', 'Tamarind example'], rows: [
        ['Extraction', 'Creates a new variable out of an existing one', 'Credit days, taken from the issue and due dates'],
        ['Aggregation', 'Combines two or more variables or records into one', 'Total owed by a buyer, summed over its invoices'],
        ['Filtration', 'Removes rows that are not needed', 'Drop invoices from buyers outside the lending region'],
        ['Selection', 'Removes columns that are not needed', 'Drop the invoice number and the buyer’s name'],
        ['Conversion', 'Changes a variable to a suitable type', 'Yes and No become 1 and 0']
      ] } },
      { tip: 'Filtration works on **rows**, selection works on **columns**. Think of filtering out people from a queue, but selecting which questions to put on the form.' },
      { worked: { title: 'Worked example: wrangling the Aldergate invoice', setup: 'After cleaning, row 1 reads: INV-101, Aldergate Foods, issued 4 Mar 2026, due 3 Apr 2026, $42,000, founded 1998, sector Food, late Yes. Aldergate has two other open invoices, of $15,500 and $7,000. Apply the five transformations.',
        steps: [
          'Extraction: from 4 March to 3 April is 30 days, so credit days = 30',
          'Extraction again: buyer’s age is `2026 − 1998 = 28` years',
          'Aggregation: total owed by Aldergate is `$42,000 + $15,500 + $7,000 = $64,500`',
          'Filtration: Aldergate is inside the lending region, so the row stays',
          'Selection: drop the invoice number, name, two dates and founding year, whose useful content is now in other columns',
          'Conversion: late Yes becomes 1, and the text "$42,000" becomes the number 42,000'
        ],
        answer: 'The row the model sees is: credit days 30, amount 42,000, total owed 64,500, buyer’s age 28, sector Food, late 1. The word Food still needs treatment, which comes with one-hot encoding later.' } },
      { h3: 'Variable types, and why conversion matters' },
      { p: 'A column that looks like a number is not always a quantity. Before converting, decide what type each variable really is.' },
      { list: [
        '**Continuous** or numeric: amounts, ages, scores. Arithmetic makes sense.',
        '**Nominal**: labels with no order, such as sector or country.',
        '**Ordinal**: labels with an order, such as low, medium and high risk. Codes 1, 2 and 3 keep the order, though the gaps between them need not be equal.',
        '**Date**: must be stored as a date, so that differences in days can be calculated.'
      ] },
      { trap: 'Coding Food as 1, Retail as 2 and Steel as 3 tells the model that Steel is three times Food. For a nominal variable that is nonsense. Use a separate 0 or 1 column for each label.' },
      { p: 'Rows and columns removed during wrangling are ones that are plainly irrelevant to the task. Judging whether a relevant column **predicts** the target comes later, in feature selection. An identity number is dropped here. A credit score that turns out to add nothing is dropped there.' },
      { key: 'Extraction creates, aggregation combines, filtration drops rows, selection drops columns, and conversion changes the type.' }
    ] },

    { id: 'outliers', h: 'Outliers: finding them, then trimming or winsorising', los: [1], blocks: [
      { p: 'An **outlier** is a value far away from the rest. It may be a mistake, such as an extra zero, or it may be real, such as one very large customer. Either way it can pull a mean, stretch a scale and bend a fitted line. So you look for outliers after cleaning and before scaling, and decide what to do with each.' },
      { h3: 'Two ways to detect them' },
      { p: 'If a variable is roughly normal, a common rule flags any value more than **3 standard deviations** from the mean. A rule that does not rely on normality uses the **interquartile range (IQR)**, the distance between the 25th and 75th percentiles. Values beyond 1.5 times the IQR from the box are outliers, and values beyond 3 times the IQR are called **extreme values**.' },
      { formula: 'Lower fence = Q1 − k × IQR; Upper fence = Q3 + k × IQR', name: 'Interquartile range rule', vars: [['Q1', 'first quartile, the 25th percentile'], ['Q3', 'third quartile, the 75th percentile'], ['IQR', 'interquartile range, `Q3 − Q1`'], ['k', '1.5 for outliers, 3 for extreme values']], where: 'A value below the lower fence or above the upper fence is flagged.' },
      { worked: { title: 'Worked example: eleven invoice amounts', setup: 'Tamarind has eleven invoices, in thousands of dollars: 12, 15, 18, 20, 22, 25, 28, 30, 34, 40 and 210. Apply both rules.',
        steps: [
          'With 11 sorted values, the quartiles sit at positions `(11 + 1) × 0.25 = 3` and `(11 + 1) × 0.75 = 9`',
          'The third value is 18 and the ninth is 34, so `IQR = 34 − 18 = 16`',
          'Outlier fences: `18 − 1.5 × 16 = −6` and `34 + 1.5 × 16 = 58`',
          'Extreme value fence at the top: `34 + 3 × 16 = 82`. The value 210 is far above it, so it is an extreme value',
          'Now the other rule. The mean of all eleven is `454 ÷ 11 = 41.27` and the sample standard deviation is 56.57',
          'The value 210 is `(210 − 41.27) ÷ 56.57 = 2.98` standard deviations from the mean, just under 3'
        ],
        answer: 'The IQR rule catches 210 easily. The 3 standard deviation rule misses it, because 210 itself inflates both the mean and the standard deviation it is judged by.' } },
      { eg: 'If one very tall person stands on the measuring platform with everyone else, the platform sinks and the person looks shorter. The mean and standard deviation sink like that. Quartiles hardly move, because they depend on position in the queue and not on size.' },
      { h3: 'Two ways to treat them' },
      { def: ['Trimming (truncation)', 'Removing the outliers from the data set. A trimmed data set has fewer observations than the original.'] },
      { def: ['Winsorisation', 'Replacing each outlier with the largest or smallest value that is not an outlier. The number of observations stays the same.'] },
      { worked: { title: 'Worked example: trim or winsorise the 210', setup: 'Use the eleven amounts above and compare the mean after each treatment.',
        steps: [
          'Untreated mean: 41.27',
          'Trimmed: delete 210. Ten values remain with a total of 244, so the mean is `244 ÷ 10 = 24.40`',
          'Winsorised: replace 210 with 40, the largest value that is not an outlier. The total is `244 + 40 = 284` over eleven values, so the mean is `284 ÷ 11 = 25.82`'
        ],
        answer: 'Trimming loses the invoice. Winsorising keeps it, still as a large one, but no longer lets it dominate.' } },
      { fig: { type: 'bars', title: 'One outlier moves the mean invoice a long way (thousands of dollars)', unit: '', dp: 2, items: [['Untreated', 41.27, '11 invoices'], ['Winsorised', 25.82, '11 invoices, 210 replaced by 40'], ['Trimmed', 24.40, '10 invoices, 210 removed']], note: 'The median of the eleven values is 25, close to both treated means.' } },
      { p: 'Both can also be done by percentage. Data might be trimmed at 1% in each tail, or winsorised so that everything below the 1st percentile is set to the 1st percentile and everything above the 99th is set to the 99th. Sources differ on whether "5%" means each tail or both together, so use whatever the question states.' },
      { trap: 'Do not remove an outlier only because it is inconvenient. If the business really has customers that large, or the task is to detect fraud or defaults, the unusual cases may be the ones that matter most.' },
      { key: 'Flag outliers with 3 standard deviations or, more robustly, 1.5 times the IQR; trimming deletes them, winsorising pulls them in to the nearest value that is not an outlier.' }
    ] },

    { id: 'scaling', h: 'Scaling: normalisation and standardisation', los: [1], blocks: [
      { p: 'Tamarind’s features have very different sizes. Credit days run from about 10 to 90 while amounts run into the tens of thousands. Several algorithms compare instances by distance or penalise large coefficients, and they would treat the amount as far more important simply because its numbers are bigger. **Scaling** puts the features on a common footing.' },
      { eg: 'Comparing two flats by "price difference plus bedroom difference" is silly if price is in dollars: a gap of $5,000 swamps a gap of three bedrooms. Put each on a similar scale first, and both count.' },
      { h3: 'Normalisation' },
      { p: '**Normalisation** squeezes a feature into the range from 0 to 1. Take the distance from the minimum and divide by the full range.' },
      { formula: 'X_(i,norm) = (X_i − X_min) ÷ (X_max − X_min)', name: 'Normalisation (min-max scaling)', vars: [['X_i', 'the value being scaled'], ['X_min', 'smallest value of the feature'], ['X_max', 'largest value of the feature']] },
      { h3: 'Standardisation' },
      { p: '**Standardisation** centres the feature at 0 and measures it in standard deviations. The result can be negative and has no fixed limits.' },
      { formula: 'X_(i,std) = (X_i − μ) ÷ σ', name: 'Standardisation', vars: [['μ', 'mean of the feature'], ['σ', 'standard deviation of the feature']], where: 'The scaled feature has a mean of 0 and a standard deviation of 1.' },
      { worked: { title: 'Worked example: scaling the $25,000 invoice both ways', setup: 'Use the winsorised amounts in thousands: 12, 15, 18, 20, 22, 25, 28, 30, 34, 40 and 40. The minimum is 12, the maximum 40, the mean 25.82 and the sample standard deviation 9.54.',
        steps: [
          'Normalise: `(25 − 12) ÷ (40 − 12) = 13 ÷ 28 = **0.4643**`',
          'Standardise: `(25 − 25.82) ÷ 9.54 = **−0.0860**`',
          'For the largest invoice: normalised `(40 − 12) ÷ 28 = 1`, standardised `(40 − 25.82) ÷ 9.54 = 1.4864`'
        ],
        answer: 'Normalisation says $25,000 lies 46% of the way from smallest to largest. Standardisation says it is slightly below average, by less than a tenth of a standard deviation.' } },
      { worked: { title: 'Worked example: what an untreated outlier does to normalisation', setup: 'Repeat the normalisation with the original data, where the maximum is 210.',
        steps: [
          '`(25 − 12) ÷ (210 − 12) = 13 ÷ 198 = 0.0657`',
          'The second largest, 40, becomes `(40 − 12) ÷ 198 = 0.1414`'
        ],
        answer: 'Ten of the eleven invoices are now squashed between 0 and 0.1414, and the model can hardly tell them apart. This is why outliers are treated before scaling.' } },
      { table: { caption: 'Choosing between the two', head: ['', 'Normalisation', 'Standardisation'], rows: [
        ['Range', '0 to 1', 'No fixed limits'],
        ['Uses', 'Minimum and maximum', 'Mean and standard deviation'],
        ['Outliers', 'Very sensitive', 'Less sensitive, though not immune'],
        ['Distribution', 'No assumption, so useful when it is unknown', 'Works best when the data is roughly normal']
      ] } },
      { trap: 'Neither method changes the shape of the distribution. A skewed feature is still skewed after standardising. Standardising does not make data normal.' },
      { p: 'Work out the minimum, maximum, mean and standard deviation from the **training data only**, then apply those same figures to validation, test and live data. If the test data helps set the scale, information from the exam has leaked into the revision notes, and the measured performance looks better than it is.' },
      { key: 'Normalisation maps a feature onto 0 to 1 and is sensitive to outliers; standardisation gives mean 0 and standard deviation 1 and suits data that is roughly normal.' }
    ] },

    { id: 'text-cleaning', h: 'Preparing text: cleaning, tokens and normalisation', los: [6, 1], blocks: [
      { p: 'Text has to travel a long way before a model can use it. We take one scrap of a web page all the way, then move to four short headlines. The first job, **text preparation** or cleansing, strips out whatever carries no meaning. The second, **text wrangling**, breaks the text into words and simplifies them.' },
      { h3: 'Cleaning with regular expressions' },
      { p: 'Text cleaning is done with **regular expressions**, usually shortened to **regex**. A regex is a pattern that describes a family of character strings, such as "one or more digits" or "anything between two angle brackets". The software finds every match and removes or replaces it. One line of regex can clean a million pages.' },
      { list: [
        '**Remove web page tags.** Text from a web page carries layout codes between angle brackets. They mean nothing to an investor.',
        '**Remove or replace punctuation.** Commas and brackets usually go. Marks that carry meaning, such as a percent sign, a currency sign or a question mark, are replaced with a word-like marker so that the meaning survives.',
        '**Remove or replace numbers.** If the exact value does not matter, replace digits with a marker such as /number/. If the value does matter, extract it into its own column first.',
        '**Remove extra white space.** Tabs, blank lines and double spaces left by the earlier steps are cut to one space.'
      ] },
      { worked: { title: 'Worked example: cleaning one scrap of a web page', setup: 'The raw text, with web tags drawn between ‹ and ›, is: ‹p›Is the rally over? Kestrel’s orders rose 12% to $4.6 million.‹/p›',
        steps: [
          'Remove the tags: Is the rally over? Kestrel’s orders rose 12% to $4.6 million.',
          'Replace the signs that carry meaning: the question mark becomes /questionmark/, the percent sign /percentsign/ and the dollar sign /dollarsign/',
          'Replace the numbers 12 and 4.6 with /number/. Do this before deleting full stops, or 4.6 would become 46 or two numbers',
          'Remove the remaining punctuation: the final full stop and the apostrophe with its s',
          'Cut the extra spaces'
        ],
        answer: 'Clean text: Is the rally over /questionmark/ Kestrel orders rose /number/ /percentsign/ to /dollarsign/ /number/ million. The question, the percentage and the money amount are still visible as markers.' } },
      { trap: 'Order matters and so does purpose. Removing every full stop first damages decimals and loses the sentence breaks. Deleting question marks throws away a clue that a sentence is asking and not stating.' },
      { h3: 'Tokenisation' },
      { def: ['Token', 'One unit of text, most often a single word, treated as an item in its own right. **Tokenisation** is splitting text into tokens.'] },
      { p: 'The headline "Kestrel profit rose, and margins rose." becomes six tokens: Kestrel, profit, rose, and, margins, rose. A token can be a single word, a marker such as /number/, or a phrase of several words. The whole collection of texts in a project is called the **corpus**.' },
      { h3: 'Normalising the tokens' },
      { p: 'A computer sees "Profit", "profit" and "profits" as three unrelated items. **Text normalisation** merges such variants, which cuts the number of distinct tokens. Do not confuse it with normalising a numeric feature to between 0 and 1: the word is the same but the job is different. Four operations do the work.' },
      { list: [
        '**Lowercasing.** Every letter becomes lower case, so "Profit" at the start of a sentence matches "profit" in the middle.',
        '**Removing stop words.** Very common words such as "the", "and", "is" and "of" appear everywhere and separate nothing, so they are dropped.',
        '**Stemming.** A set of simple rules chops the word to its stem, mostly by cutting endings: "margins" becomes "margin", and "companies" becomes "compani". The stem need not be a real word.',
        '**Lemmatisation.** The word is turned into its dictionary form, its **lemma**, using vocabulary and grammar: "companies" becomes "company", and "rose" and "rising" both become "rise".'
      ] },
      { fig: { type: 'sides', title: 'Stemming cuts by rule, lemmatisation looks the word up', left: ['Stemming', ['companies → compani', 'margins → margin', 'rose → rose', 'Fast and simple']], right: ['Lemmatisation', ['companies → company', 'margins → margin', 'rose → rise', 'Slower, needs a dictionary and grammar']] } },
      { p: 'Stemming is used more often because it is quick and cheap. Lemmatisation is more accurate but takes more computing. Both reduce **sparseness**: with many rare variants, most tokens appear in only a few texts, and the model has little to learn from each. Merging the variants pools the evidence.' },
      { eg: 'Stemming is like trimming every hedge in the street at the same height. Lemmatisation is like a gardener who looks up what each plant is first.' },
      { trap: 'Stop words are not always useless. For sentiment, "not" changes everything: "profits did not rise" loses its meaning if "not" is on the stop list. Check the list against the task.' },
      { key: 'Clean with regex, split into tokens, then lowercase, drop stop words, and stem (fast, rough) or lemmatise (slower, exact) so that variants of a word count as one.' }
    ] },

    { id: 'bag-of-words', h: 'Bag of words, the document term matrix and n-grams', los: [6, 4], blocks: [
      { p: 'Now the text becomes a table. We follow four invented headlines from start to finish, and use the same four again when we reach TF-IDF. Each headline counts as one **document**. In text work a document is simply one instance of text, which could be a sentence, an article or a full report.' },
      { table: { caption: 'Four headlines, before and after normalisation', head: ['Headline', 'Original', 'Tokens after lowercasing, stop word removal and stemming'], rows: [
        ['1', 'Kestrel profit rose, and margins rose.', 'kestrel, profit, rose, margin, rose'],
        ['2', 'Kestrel profits fell as costs were rising.', 'kestrel, profit, fell, cost, rise'],
        ['3', 'The costs fell and the margin rose.', 'cost, fell, margin, rose'],
        ['4', 'Orders fell; costs rose.', 'order, fell, cost, rose']
      ] } },
      { p: 'The stop words removed were "and", "as", "were" and "the". Stemming cut the plural s and reduced "rising" to "rise". It left "rose" alone, so "rose" and "rise" stay separate tokens. Lemmatisation would have merged them, and "fell" would have become "fall".' },
      { def: ['Bag of words (BOW)', 'The set of distinct tokens found in the whole corpus. It ignores the order and position in which the words appeared.'] },
      { p: 'Our bag of words holds eight tokens: kestrel, profit, rose, margin, fell, cost, rise and order. The next step uses that list as the column headings of a table.' },
      { def: ['Document term matrix (DTM)', 'A table with one row for each document and one column for each token in the bag of words. Each cell counts how many times the token appears in the document.'] },
      { table: { caption: 'The document term matrix for the four headlines', head: ['Headline', 'kestrel', 'profit', 'rose', 'margin', 'fell', 'cost', 'rise', 'order', 'Total'], rows: [
        ['1', '1', '1', '2', '1', '0', '0', '0', '0', '5'],
        ['2', '1', '1', '0', '0', '1', '1', '1', '0', '5'],
        ['3', '0', '0', '1', '1', '1', '1', '0', '0', '4'],
        ['4', '0', '0', '1', '0', '1', '1', '0', '1', '4'],
        ['Total', '2', '2', '4', '2', '3', '3', '1', '1', '18']
      ] } },
      { p: 'This is the moment when unstructured text becomes structured data. Each row is an instance and each column a feature, exactly like Tamarind’s table. Notice how many cells are 0 even in a tiny example. With thousands of tokens almost every cell is 0, which is what a **sparse** matrix means.' },
      { h3: 'What the bag throws away' },
      { p: 'Look at headlines 3 and 4. "Costs fell and the margin rose" is good news. "Orders fell; costs rose" is bad news. Yet both contain fell, cost and rose, once each. The bag of words cannot say **what** fell and **what** rose, because it has lost the order.' },
      { eg: 'Tip a finished jigsaw back into its box. Every piece is still there, but the picture is gone. That is a bag of words.' },
      { h3: 'N-grams bring back some of the order' },
      { def: ['N-gram', 'A sequence of n neighbouring tokens treated as a single token. One word is a **unigram**, two are a **bigram** and three are a **trigram**.'] },
      { formula: 'Number of n-grams = k − n + 1', name: 'How many n-grams a text gives', vars: [['k', 'number of tokens in the text'], ['n', 'length of each n-gram']] },
      { worked: { title: 'Worked example: bigrams for headlines 3 and 4', setup: 'Join each pair of neighbouring tokens with an underscore.',
        steps: [
          'Each headline has 4 tokens, so each gives `4 − 2 + 1 = 3` bigrams',
          'Headline 3: cost_fell, fell_margin, margin_rose',
          'Headline 4: order_fell, fell_cost, cost_rose'
        ],
        answer: 'The two headlines now share no bigram at all. The token cost_fell points to good news and cost_rose to bad news, so a model can finally tell them apart.' } },
      { p: 'The bag of words can hold unigrams, bigrams and trigrams together. The price is size: phrases are far more numerous than words, so the matrix gets wider and sparser. When n-grams are planned, the stop word step also needs thought. Removing stop words first can join words that were never neighbours, while keeping them creates bigrams such as "of_the" that carry nothing.' },
      { trap: 'Rows of the DTM are documents and columns are tokens. The number in a cell is a count of a token in one document. Questions swap these round. The bag of words itself is only the list of tokens, not the table.' },
      { key: 'The bag of words lists the distinct tokens, the document term matrix counts them for each document, and n-grams keep short stretches of word order that the bag would lose.' }
    ] },

    { id: 'explore-structured', h: 'Exploring structured data: look, select, engineer', los: [3], blocks: [
      { p: 'With a clean, well-shaped table, the temptation is to start training at once. **Data exploration** comes first, because it tells you what the data can support. It has three parts: exploratory data analysis, feature selection and feature engineering.' },
      { h3: 'Exploratory data analysis' },
      { p: '**Exploratory data analysis (EDA)** uses charts, tables and summary statistics to understand the data. Its aims are to see what the values look like, spot patterns and relationships, check assumptions, form hypotheses, and plan the later steps. It is also how you explain the data to colleagues who will never see the code.' },
      { table: { caption: 'Tools for a first look at the data', head: ['Looking at', 'Charts', 'Statistics'], rows: [
        ['One numeric feature', 'Histogram, density plot, box plot', 'Mean, median, standard deviation, skew, kurtosis'],
        ['One category', 'Bar chart', 'Counts and proportions'],
        ['Two numeric features', 'Scatter plot, line chart', 'Correlation'],
        ['Many features together', 'Matrix of scatter plots, or principal components', 'Correlation matrix']
      ] } },
      { p: 'Tests support what the eye sees. **Parametric** tests, which assume a distribution, include the t-test, analysis of variance (ANOVA) and the usual correlation. **Non-parametric** ones, such as the chi-square test and the Spearman rank correlation, need no such assumption. Tamarind might use a t-test to ask whether late and prompt invoices differ in average credit days.' },
      { h3: 'Feature selection' },
      { p: '**Feature selection** keeps only the features that help to predict the target. Fewer features make a model simpler, faster to train and easier to explain, and they lower the risk of fitting noise. Good features are relevant to the target and are not copies of one another.' },
      { p: 'Statistical measures score each feature against the target: correlation for numeric pairs, chi-square for categories, or information gain. Features are ranked and the best kept. This is repeated during training, because the usefulness of a feature can depend on which others are present.' },
      { p: 'Tamarind has both "credit score" and "credit grade" for each buyer, and the grade is just a banded version of the score. Keeping both adds no information and makes the model’s coefficients unstable. One of them goes.' },
      { trap: 'Feature selection is not **dimensionality reduction**. Selection keeps some original columns untouched and drops the others. Dimensionality reduction, such as principal components analysis, builds new columns that are mixtures of the originals. Both leave fewer columns.' },
      { h3: 'Feature engineering' },
      { p: '**Feature engineering** creates new features, by changing, splitting or combining existing ones, so that a pattern becomes easier for the model to see. A good engineered feature can improve results more than a change of algorithm. A poor one adds noise.' },
      { list: [
        '**Combine.** An invoice of $42,000 to a buyer whose average monthly purchases are $280,000 gives a ratio of `42,000 ÷ 280,000 = 0.15`. The ratio says more about strain than either number alone.',
        '**Split.** A due date becomes a month and a weekday, in case invoices due in December or on Fridays run late.',
        '**Transform.** Taking the natural log pulls in a long right tail. `ln(12) = 2.48` and `ln(210) = 5.35`, so an amount 17.5 times larger ends up only about 2.9 units higher.',
        '**Group.** Buyer’s age becomes a band: under 5 years, 5 to 20, over 20.'
      ] },
      { h3: 'One-hot encoding' },
      { p: 'Most algorithms need numbers, but sector is a word. **One-hot encoding** replaces one category column with several columns of 0 and 1, one for each label. Exactly one of them is "hot", meaning 1, in each row.' },
      { table: { caption: 'One-hot encoding the sector column', head: ['Buyer', 'Sector before', 'Sector: food', 'Sector: retail', 'Sector: steel'], rows: [
        ['Aldergate Foods', 'Food', '1', '0', '0'],
        ['Brightwell Toys', 'Retail', '0', '1', '0'],
        ['Corran Steel', 'Steel', '0', '0', '1'],
        ['Elmsby Dairy', 'Food', '1', '0', '0'],
        ['Farrow Retail', 'Retail', '0', '1', '0']
      ] } },
      { tip: 'This is the same idea as the dummy variables in multiple regression. In a regression with an intercept, use one fewer column than there are labels, because the last can be worked out from the others and would cause perfect multicollinearity. Tree methods do not mind having all of them.' },
      { p: 'Getting the balance right matters. Too few features, or weak ones, leave the model unable to see the pattern: it **underfits**. Too many let it memorise accidents of the sample: it **overfits**. We return to both ideas in the training sections.' },
      { key: 'EDA looks at the data, feature selection keeps the original columns that predict, and feature engineering builds new ones such as ratios, logs and one-hot columns.' }
    ] },

    { id: 'tf-idf', h: 'Exploring text: term frequency, document frequency and TF-IDF', los: [4, 3], blocks: [
      { p: 'Exploring text also starts by looking, but what you look at is word counts. The basic questions are how often a token appears, in how many documents it appears, and whether it helps to separate the classes. Frequent tokens are often drawn as a **word cloud**, where the size of a word shows its count.' },
      { p: 'Such counts serve several uses. **Sentiment analysis** judges whether a text is favourable or not. **Text classification** sorts texts into known groups. **Topic modelling** groups texts by subject without labels: words that keep turning up together suggest a theme. Fraud detection looks for wording that is unusual for its source.' },
      { h3: 'Term frequency' },
      { def: ['Term frequency (TF)', 'The share of all tokens that are the given token. It can be measured over the whole corpus or within a single document.'] },
      { formula: 'TF = Count of the token ÷ Total number of tokens', name: 'Term frequency', vars: [['TF', 'term frequency, between 0 and 1']], where: 'Count both numbers over the same text: one document, or the whole corpus.' },
      { worked: { title: 'Worked example: term frequency of "rose"', setup: 'Use the document term matrix of the four headlines.',
        steps: [
          'Across the corpus: "rose" appears 4 times out of 18 tokens, so `TF = 4 ÷ 18 = 0.2222`',
          'Within headline 1: "rose" appears twice out of 5 tokens, so `TF = 2 ÷ 5 = 0.40`',
          'Within headline 4: once out of 4 tokens, so `TF = 1 ÷ 4 = 0.25`'
        ],
        answer: 'The same word has different frequencies depending on the text you measure. Read the question to see which one it wants.' } },
      { h3: 'Document frequency and its inverse' },
      { p: 'A word that fills one document may be a clue to what that document is about. A word that appears in **every** document is a clue to nothing. **Document frequency** measures how widespread a word is.' },
      { formula: 'DF = Number of documents containing the token ÷ Total number of documents', name: 'Document frequency', vars: [['DF', 'document frequency, between 0 and 1']], where: 'A document counts once, however many times the token appears in it.' },
      { formula: 'IDF = ln(1 ÷ DF)', name: 'Inverse document frequency', vars: [['IDF', 'inverse document frequency: high for rare tokens, 0 for a token in every document'], ['DF', 'document frequency'], ['ln', 'natural logarithm']], where: 'The log keeps very rare words from getting enormous scores.' },
      { h3: 'Putting them together' },
      { formula: 'TF-IDF = TF × IDF', name: 'TF-IDF', tex: '\\text{TF-IDF} = \\mathrm{TF} \\times \\mathrm{IDF}', vars: [['TF', 'term frequency of the token within the document'], ['IDF', 'inverse document frequency of the token across the corpus']], where: 'High when the token is frequent in this document but rare elsewhere.' },
      { worked: { title: 'Worked example: TF-IDF of every token in headline 4', setup: 'Headline 4 has the tokens order, fell, cost and rose, once each. There are 4 documents. Find which token marks this headline out.',
        steps: [
          'Every token has `TF = 1 ÷ 4 = 0.25`',
          'The token "order" appears in 1 of 4 headlines: `DF = 1 ÷ 4 = 0.25`, `IDF = ln(1 ÷ 0.25) = 1.3863`, so `TF × IDF = 0.25 × 1.3863 = **0.3466**`',
          'The token "fell" appears in headlines 2, 3 and 4: `DF = 3 ÷ 4 = 0.75`, `IDF = ln(1 ÷ 0.75) = 0.2877`, so `TF × IDF = 0.25 × 0.2877 = **0.0719**`',
          'The token "cost" appears in headlines 2, 3 and 4, so it also scores 0.0719',
          'The token "rose" appears in headlines 1, 3 and 4, so it scores 0.0719 too'
        ],
        answer: 'All four words are equally frequent here, but "order" is what makes headline 4 different from the rest. Its TF-IDF is almost five times that of the others.' } },
      { worked: { title: 'Worked example: can a high count still lose?', setup: 'In headline 1, compare "rose", which appears twice, with "margin", which appears once. Headline 1 has 5 tokens.',
        steps: [
          '"rose": `TF = 2 ÷ 5 = 0.40` and `IDF = 0.2877`, so `0.40 × 0.2877 = 0.1151`',
          '"margin": `TF = 1 ÷ 5 = 0.20`. It is in headlines 1 and 3, so `DF = 2 ÷ 4 = 0.50` and `IDF = ln(2) = 0.6931`',
          '"margin": `0.20 × 0.6931 = 0.1386`'
        ],
        answer: 'The word "margin" scores higher with half the count, because fewer headlines contain it.' } },
      { eg: 'At a conference for doctors, a badge that says "doctor" tells you nothing, since everyone wears one. A badge that says "pilot" tells you a lot. IDF gives the pilot’s badge the higher score.' },
      { p: 'The TF-IDF values can replace the plain counts in the cells of the document term matrix. The model then sees a weight that reflects how informative the word is, instead of a raw count.' },
      { tip: 'If a token is in every document, `DF = 1`, `IDF = ln(1) = 0` and TF-IDF is 0 however often it appears. Software packages use slightly different versions of the formula, so follow the version in the question. Base 10 logs give different numbers but the same ranking.' },
      { trap: 'Document frequency counts **documents**, not appearances. "rose" appears 4 times in total but only in 3 headlines, so its DF is `3 ÷ 4`, not `4 ÷ 4`.' },
      { key: 'TF says how common a token is in a text, IDF says how rare it is across texts, and their product picks out the tokens that make a document distinctive.' }
    ] },

    { id: 'text-selection', h: 'Selecting text features: frequency, chi-square and mutual information', los: [4], blocks: [
      { p: 'A bag of words from a few thousand sentences can hold tens of thousands of tokens. Most are useless, and keeping them invites overfitting. **Feature selection for text** cuts the vocabulary to the tokens that help tell the classes apart. The useless ones are called **noise features**.' },
      { h3: 'Noise at both ends' },
      { p: 'Noise sits at the two extremes of frequency. The **most frequent** tokens, such as "said" or "company", appear in every class alike. A model that depends on them learns too little and tends to underfit. The **rarest** tokens, such as a misspelling or a one-off name, may appear in a single text. A model can use them to memorise that text, which leads to overfitting. The useful tokens usually lie in between.' },
      { p: 'The first filter is therefore document frequency: drop tokens found in nearly all documents and those found in only a handful. It is quick, and it often removes most of the vocabulary. But it never looks at the classes. For that, use chi-square or mutual information.' },
      { h3: 'Chi-square: is the token independent of the class?' },
      { p: 'The **chi-square test** of independence compares the counts you see with the counts you would expect if the token had nothing to do with the class. A large value means the token and the class are linked. Tokens are ranked by their chi-square value and the highest are kept.' },
      { formula: 'χ^2 = Σ (O − E)^2 ÷ E', name: 'Chi-square statistic', vars: [['O', 'observed count in a cell'], ['E', 'expected count if token and class were independent']], where: '`E = Row total × Column total ÷ Grand total`. Add up over all four cells of the two-by-two table.' },
      { p: 'Harbour Lane has 1,000 labelled sentences: 400 positive and 600 negative. The token "downgrade" appears in 100 of them, 10 positive and 90 negative. If the word were unrelated to the class, those 100 would split in the same 40 to 60 proportion as the whole set.' },
      { table: { caption: 'Sentences with and without "downgrade": observed, with expected in brackets', head: ['', 'Positive', 'Negative', 'Total'], rows: [
        ['Contains it', '10 (40)', '90 (60)', '100'],
        ['Does not', '390 (360)', '510 (540)', '900'],
        ['Total', '400', '600', '1,000']
      ] } },
      { worked: { title: 'Worked example: chi-square for "downgrade"', setup: 'Use the observed and expected counts above.',
        steps: [
          'Expected count, contains it and positive: `100 × 400 ÷ 1,000 = 40`. The other three follow from the totals: 60, 360 and 540',
          'Every gap between observed and expected is 30, so every squared gap is 900',
          'Divide each by its expected count: `900 ÷ 40 = 22.50`, `900 ÷ 60 = 15.00`, `900 ÷ 360 = 2.50` and `900 ÷ 540 = 1.67`',
          'Add: `22.50 + 15.00 + 2.50 + 1.67 = **41.67**`'
        ],
        answer: 'With one degree of freedom the 5% critical value is about 3.84. A value of 41.67 is far above it, so the word is strongly tied to the class and is worth keeping.' } },
      { p: 'Compare the token "quarter", which also appears in 100 sentences, 41 positive and 59 negative. Each gap is only 1, so chi-square is `1 ÷ 40 + 1 ÷ 60 + 1 ÷ 360 + 1 ÷ 540 = 0.0463`. The word is just as frequent as "downgrade" but tells you nothing about sentiment. Frequency alone could not have shown this.' },
      { h3: 'Mutual information: how much does the token tell you?' },
      { p: '**Mutual information (MI)** measures how much knowing that the token is present reduces your uncertainty about the class. If the token is spread across the classes in the same proportion as the texts themselves, MI is 0. If it appears in one class only, MI is high, and in the usual scaling it moves towards 1.' },
      { formula: 'MI = Σ P(t, c) × ln(P(t, c) ÷ (P(t) × P(c)))', name: 'Mutual information of a token and a class', vars: [['P(t, c)', 'share of texts in one cell of the two-by-two table'], ['P(t)', 'share of texts in that row (token present or absent)'], ['P(c)', 'share of texts in that column (the class)']], where: 'Add up over the four cells. If token and class are independent, every ratio is 1, every log is 0 and MI is 0.' },
      { worked: { title: 'Worked example: mutual information for "downgrade"', setup: 'Turn the four counts into shares of the 1,000 sentences. The expected share of each cell is `P(t) × P(c)`.',
        steps: [
          'Present and positive: `0.01 × ln(0.01 ÷ 0.04) = −0.01386`',
          'Present and negative: `0.09 × ln(0.09 ÷ 0.06) = 0.03649`',
          'Absent and positive: `0.39 × ln(0.39 ÷ 0.36) = 0.03122`',
          'Absent and negative: `0.51 × ln(0.51 ÷ 0.54) = −0.02915`',
          'Add: `−0.01386 + 0.03649 + 0.03122 − 0.02915 = **0.0247**`'
        ],
        answer: 'For "quarter" the same sum gives 0.0000 to four decimals. So "downgrade" carries information about the class and "quarter" carries none. The size depends on the base of the log, so use MI to rank tokens.' } },
      { p: 'The figure 0.0247 looks small because "downgrade" is absent from 90% of sentences, and its absence says little. What matters is the ranking against other tokens. The exam is far more likely to ask what a value near 0 or near 1 means than to ask for this sum.' },
      { table: { caption: 'Three ways to choose tokens', head: ['Method', 'Looks at the class?', 'Keep tokens with'], rows: [
        ['Document frequency', 'No', 'Middling frequency'],
        ['Chi-square', 'Yes', 'The highest values'],
        ['Mutual information', 'Yes', 'The highest values']
      ] } },
      { trap: 'Which end of the frequency scale causes which problem? Very common tokens lead to underfitting. Very rare tokens lead to overfitting. The two are often swapped in the answer choices.' },
      { key: 'Drop the most common and the rarest tokens, then rank the rest by chi-square or mutual information, where a high value means the token is concentrated in one class.' }
    ] },

    { id: 'text-engineering', h: 'Engineering text features: numbers, n-grams, names and parts of speech', los: [4], blocks: [
      { p: 'Feature selection removes tokens. **Feature engineering for text** enriches the ones that remain, so that each says more. The danger in merging and cleaning text is that useful differences vanish. Four techniques bring the meaning back.' },
      { h3: 'Numbers' },
      { p: 'During cleaning, every number may have become the same marker. That loses a lot: "2025" is probably a year, and "4.6 million" is an amount. A simple remedy is to use different markers for different lengths or kinds. Four-digit numbers might become /number4/, since most are years. Currency amounts and percentages can have markers of their own.' },
      { h3: 'N-grams' },
      { p: 'You met n-grams as a way to keep word order. They are also engineered features: phrases that mean more than their parts. "Interest rate", "going concern" and "margin call" are each one idea. Using mutual information, the most telling n-grams can be kept as single tokens while the rest are dropped.' },
      { h3: 'Named entity recognition' },
      { p: '**Named entity recognition (NER)** labels tokens that name something: a person, an organisation, a place, a date, a sum of money. The algorithm looks at the word and at its context. The labels let the model learn from kinds of things, not only from exact words: "an ORGANISATION fined a MONEY amount" is bad news whichever firm it is.' },
      { h3: 'Parts of speech' },
      { p: '**Part of speech (POS)** tagging labels each token by its grammar: noun, verb, adjective, proper noun and so on. It separates two uses of the same spelling. In "the board will issue bonds" the word is a verb; in "a pricing issue" it is a noun, and one that hints at trouble. As plain tokens they are identical. Tagged, they become issue_verb and issue_noun.' },
      { table: { caption: 'One sentence with both kinds of label: "Kestrel opened a factory in Pune for $4 million in March"', head: ['Token', 'Named entity', 'Part of speech'], rows: [
        ['Kestrel', 'Organisation', 'Proper noun'],
        ['opened', 'none', 'Verb'],
        ['a', 'none', 'Determiner'],
        ['factory', 'none', 'Noun'],
        ['in', 'none', 'Preposition'],
        ['Pune', 'Place', 'Proper noun'],
        ['for', 'none', 'Preposition'],
        ['$4 million', 'Money', 'Number'],
        ['in', 'none', 'Preposition'],
        ['March', 'Date', 'Proper noun']
      ] } },
      { eg: 'A kestrel is also a bird. A nature article saying "a kestrel fell on its prey" should not count as news about Kestrel Motors. The entity label, organisation or not, keeps the two apart.' },
      { p: 'The order of the work matters here. Capital letters and sentence structure help both kinds of tagging, so the tags are best added before the text is lowercased and stripped of stop words. This is another case of a later step sending you back to an earlier one.' },
      { trap: 'NER and POS answer different questions. NER asks "what kind of thing does this name?". POS asks "what is this word’s job in the sentence?". Pune is a place in the first and a proper noun in the second.' },
      { key: 'Special markers for numbers, n-grams for phrases, NER for names and POS for grammar all give tokens back the meaning that simple word counts lose.' }
    ] },

    { id: 'training-setup', h: 'Training, part one: choosing a method and splitting the data', los: [5], blocks: [
      { p: 'The features are ready and stored in a table, whether the project began with numbers or with text. **Model training** now has three tasks: choose a method, evaluate its performance, and tune it. They form a loop. You train, measure, adjust and train again until the result is good enough for its purpose.' },
      { fig: { type: 'flow', title: 'Training is a loop of three tasks', steps: [['Method selection', 'Which algorithm suits the task and the data?'], ['Performance evaluation', 'How good are its predictions on data it has not seen?'], ['Tuning', 'What can be adjusted to do better? Then evaluate again']] } },
      { p: 'Before fitting anything, talk to the people who know the business. A credit officer can say which features matter and which patterns are only an accident of one bad year. Training aims for a model that captures the lasting pattern and ignores the accidents.' },
      { h3: 'Underfitting and overfitting' },
      { p: 'A model that is too simple misses the real pattern and does badly even on its own training data: it **underfits**. A model that is too flexible learns the training data by heart, noise included, and does badly on anything new: it **overfits**. The size of the data set and the number of features are the usual causes. Too few rows leave the pattern hard to see. Too many features for the rows make noise look like a pattern.' },
      { eg: 'One student reads only the chapter titles and fails everything. Another memorises last year’s answers and fails when the questions change. The first underfits, the second overfits.' },
      { h3: 'Task one: method selection' },
      { p: 'Three questions narrow the choice.' },
      { list: [
        '**Is there a target?** With labelled data, use **supervised** learning. Without labels, use **unsupervised** learning, such as clustering or dimensionality reduction.',
        '**What type of data is it?** Numeric tables suit decision trees and their relatives, and regression. Text is often handled by generalised linear models, such as logistic regression, and by support vector machines (SVMs). Images and speech usually call for neural networks and deep learning.',
        '**What shape is the data?** **Tall** data has many instances and few features, which suits neural networks. **Wide** data has many features and few instances, which suits SVMs. Text, with its thousands of tokens, is usually wide.'
      ] },
      { p: 'Mixed data may need two methods, with one feeding the other. Harbour Lane could use a text model to score sentiment and then feed that score, as one more column, into a model built on numeric features. More than one candidate method is normally tried, and the results compared.' },
      { h3: 'Splitting the data' },
      { p: 'For supervised learning, the data is divided into three parts that never overlap. The **training set** fits the model. The **validation set**, also called the cross-validation set, is used to tune it. The **test set** is kept locked away and used once at the end, to estimate performance on new data. A common split is 60%, 20% and 20%.' },
      { worked: { title: 'Worked example: splitting Tamarind’s history', setup: 'Tamarind has 10,000 past invoices, of which 600 (6%) were paid late. It splits them 60/20/20 and keeps the 6% share in every part.',
        steps: [
          'Training: `10,000 × 0.60 = 6,000` invoices, of which `6,000 × 0.06 = 360` are late',
          'Validation: `10,000 × 0.20 = 2,000` invoices, of which `2,000 × 0.06 = 120` are late',
          'Test: another 2,000 invoices, with 120 late'
        ],
        answer: 'Splitting so that each part keeps the same mix of classes is called stratified sampling. A plain random split might leave too few late invoices in one part.' } },
      { p: 'When data is scarce, **k-fold cross-validation**, from the machine learning chapter, lets each instance take turns in training and validation. For unsupervised learning no split is needed, because there is no target to test against. For time-based data, train on earlier periods and test on later ones, so that the model never learns from the future.' },
      { h3: 'Class imbalance' },
      { p: 'Only 6% of Tamarind’s invoices are late. This is **class imbalance**: one class, the majority, is far bigger than the other. A lazy model can say "on time" for every invoice and be right 94% of the time while being useless. Many algorithms drift towards that answer, because the rare class hardly affects their total error.' },
      { p: 'The remedy is to rebalance the **training set**. **Undersampling** takes only a random part of the majority class. **Oversampling** repeats instances of the minority class, or creates artificial ones similar to them.' },
      { worked: { title: 'Worked example: rebalancing the training set', setup: 'The training set has 360 late invoices and `6,000 − 360 = 5,640` on time. Balance the classes at 50/50 each way.',
        steps: [
          'Undersampling: keep all 360 late invoices and pick 360 on-time ones at random. New size: `360 + 360 = 720`',
          'Oversampling: keep all 5,640 on-time invoices and repeat late ones until there are also 5,640. New size: `5,640 + 5,640 = 11,280`',
          'On average each late invoice now appears `5,640 ÷ 360 = 15.67` times'
        ],
        answer: 'Undersampling throws away 5,280 on-time invoices, which is a lot of information. Oversampling keeps everything, but the repeated late invoices are easier to memorise, so watch for overfitting.' } },
      { trap: 'Rebalance the training data only. The validation and test sets must keep the real 6% share, or the measured performance will not describe the world in which the model will work. Oversample after splitting, so that copies of one invoice cannot land in both training and test sets.' },
      { key: 'Choose the method by target, data type and data shape; split into training, validation and test sets; and fix class imbalance by undersampling the majority or oversampling the minority in the training set only.' }
    ] },

    { id: 'confusion-matrix', h: 'Performance: the confusion matrix, precision, recall, F1 and accuracy', los: [2, 5], blocks: [
      { p: 'A classifier can be wrong in two different ways, and the two rarely cost the same. **Error analysis** separates them. The tool is a two-by-two table called the **confusion matrix**, which sets what the model said against what really happened.' },
      { p: 'First decide which class is called **positive**. It is normally the event you are looking for, and "positive" does not mean "good". For Tamarind, positive means **paid late**. Each prediction then falls into one of four boxes. The second word is what the model said, and the first word says whether it was right.' },
      { list: [
        '**True positive (TP):** predicted late, was late.',
        '**False positive (FP):** predicted late, was on time. A false alarm, also called a **Type I error**.',
        '**True negative (TN):** predicted on time, was on time.',
        '**False negative (FN):** predicted on time, was late. A miss, also called a **Type II error**.'
      ] },
      { p: 'Tamarind’s model is run on the 2,000 invoices of the test set, of which 120 were late. It flags 140 invoices as late. Of those, 84 really were.' },
      { table: { caption: 'Tamarind’s confusion matrix on the test set (positive = late)', head: ['', 'Actually late', 'Actually on time', 'Total predicted'], rows: [
        ['Predicted late', 'TP = 84', 'FP = 56', '140'],
        ['Predicted on time', 'FN = 36', 'TN = 1,824', '1,860'],
        ['Total actual', '120', '1,880', '2,000']
      ] } },
      { h3: 'Precision and recall' },
      { p: '**Precision** looks along the row of predicted positives. When the model raises the alarm, how often is it right? It is the measure to watch when a false alarm is costly.' },
      { formula: 'Precision = TP ÷ (TP + FP)', name: 'Precision', vars: [['TP', 'true positives'], ['FP', 'false positives']] },
      { p: '**Recall**, also called **sensitivity** or the **true positive rate**, looks down the column of actual positives. Of all the late invoices, how many did the model catch? It is the measure to watch when a miss is costly.' },
      { formula: 'Recall = TP ÷ (TP + FN)', name: 'Recall (true positive rate)', vars: [['TP', 'true positives'], ['FN', 'false negatives']] },
      { eg: 'A smoke alarm that goes off whenever you make toast has high recall and low precision: it never misses a fire but cries wolf. One that sounds only when the flames reach it has high precision and low recall.' },
      { h3: 'Accuracy and F1' },
      { p: '**Accuracy** is the share of all predictions that were right. It is easy to understand, but it is misleading when one class is rare. The **F1 score** combines precision and recall in one number. It ignores true negatives, so a huge pile of easy "on time" answers cannot flatter it.' },
      { formula: 'Accuracy = (TP + TN) ÷ (TP + FP + TN + FN)', name: 'Accuracy', vars: [['TN', 'true negatives']] },
      { formula: 'F1 = (2 × Precision × Recall) ÷ (Precision + Recall)', name: 'F1 score', where: 'The harmonic mean of precision and recall. It sits nearer to the lower of the two.' },
      { worked: { title: 'Worked example: all four measures for Tamarind', setup: 'Use TP = 84, FP = 56, FN = 36 and TN = 1,824.',
        steps: [
          '`Precision = 84 ÷ (84 + 56) = 84 ÷ 140 = **0.60**`',
          '`Recall = 84 ÷ (84 + 36) = 84 ÷ 120 = **0.70**`',
          '`F1 = (2 × 0.60 × 0.70) ÷ (0.60 + 0.70) = 0.84 ÷ 1.30 = **0.6462**`',
          '`Accuracy = (84 + 1,824) ÷ 2,000 = 1,908 ÷ 2,000 = **0.9540**`'
        ],
        answer: 'Accuracy of 95.4% sounds superb. Precision and recall tell the fuller story: four in ten alarms are false and three in ten late invoices slip through.' } },
      { worked: { title: 'Worked example: why accuracy fools you', setup: 'Compare with a lazy model that calls every one of the 2,000 test invoices "on time". Suppose a missed late invoice costs Tamarind $9,000 and a false alarm costs $600 in lost business.',
        steps: [
          'Lazy model: TP = 0, FP = 0, FN = 120, TN = 1,880. `Accuracy = 1,880 ÷ 2,000 = 0.94`',
          'Its recall is `0 ÷ 120 = 0`. Its precision cannot be calculated, because it never predicts late',
          'Cost of the lazy model: `120 × $9,000 = $1,080,000`',
          'Cost of the real model: `36 × $9,000 + 56 × $600 = $324,000 + $33,600 = $357,600`'
        ],
        answer: 'Accuracy differs by only 1.4 percentage points (95.4% against 94%), yet the real model cuts the cost by about two thirds. Judge a model by the errors that matter.' } },
      { fig: { type: 'bars', title: 'One model, four measures: accuracy hides the weakness', unit: '%', dp: 1, items: [['Accuracy', 95.4], ['Recall', 70], ['F1 score', 64.6], ['Precision', 60]], note: 'With 94% of invoices on time, high accuracy is almost automatic.' } },
      { h3: 'Which measure to use' },
      { table: { caption: 'Matching the measure to the situation', head: ['Situation', 'Measure', 'Why'], rows: [
        ['A false alarm is expensive', 'Precision', 'Falls when FP rises'],
        ['A miss is expensive', 'Recall', 'Falls when FN rises'],
        ['Classes are unequal and both errors matter', 'F1', 'Balances the two and ignores TN'],
        ['Classes are about equal and errors cost the same', 'Accuracy', 'Counts every correct answer alike']
      ] } },
      { p: 'Precision and recall pull against each other. If Tamarind raises the alarm more readily, it catches more late invoices, so recall rises, but it also makes more false alarms, so precision usually falls. The balance is set by the threshold, which is the subject of the next section.' },
      { trap: 'Check how the matrix in the question is laid out before you read off the numbers. Some put actual classes in columns, some in rows. Also check which class is positive: swapping the classes changes precision, recall and F1, though not accuracy.' },
      { tip: '**P**recision divides by everything **P**redicted positive. **R**ecall divides by everything **R**eally positive. TP is on top in both.' },
      { key: 'Precision asks how many alarms were right, recall asks how many real cases were caught, F1 balances the two, and accuracy misleads when one class is rare.' }
    ] },

    { id: 'roc-rmse', h: 'Performance: ROC, AUC and RMSE', los: [2, 5], blocks: [
      { h3: 'The threshold behind every yes or no' },
      { p: 'Many classifiers do not say "late" or "on time" directly. They give a **probability**, and a cut-off called the **threshold** turns it into a class. At a threshold of 0.50, an invoice with a score of 0.55 is called late. At 0.60 it is called on time. So one model has a whole family of confusion matrices, one for each threshold.' },
      { p: 'The **receiver operating characteristic (ROC)** curve shows them all in one picture. For each threshold it plots the true positive rate, going up, against the false positive rate, going across.' },
      { formula: 'TPR = TP ÷ (TP + FN); FPR = FP ÷ (FP + TN)', name: 'The two axes of the ROC curve', vars: [['TPR', 'true positive rate, the same as recall'], ['FPR', 'false positive rate: the share of actual negatives that were wrongly flagged']], where: 'Tamarind’s test set gives `TPR = 84 ÷ 120 = 0.70` and `FPR = 56 ÷ 1,880 = 0.0298`.' },
      { p: 'To see how the curve is built, take ten invoices whose outcome is known, sorted by the model’s score. Four were late (L) and six were on time (T).' },
      { table: { caption: 'Ten scored invoices, highest risk first', head: ['Score', '0.92', '0.81', '0.74', '0.66', '0.55', '0.48', '0.37', '0.30', '0.18', '0.09'], rows: [
        ['Outcome', 'L', 'L', 'T', 'L', 'T', 'T', 'L', 'T', 'T', 'T']
      ] } },
      { worked: { title: 'Worked example: moving the threshold', setup: 'For each threshold, call every invoice with a score at or above it "late". There are 4 late and 6 on-time invoices in total.',
        steps: [
          'Threshold 0.80: two flagged, both late. `TPR = 2 ÷ 4 = 0.50`, `FPR = 0 ÷ 6 = 0`',
          'Threshold 0.60: four flagged, three late and one on time. `TPR = 3 ÷ 4 = 0.75`, `FPR = 1 ÷ 6 = 0.1667`',
          'Threshold 0.50: five flagged, three late and two on time. `TPR = 3 ÷ 4 = 0.75`, `FPR = 2 ÷ 6 = 0.3333`',
          'Threshold 0.35: seven flagged, four late and three on time. `TPR = 4 ÷ 4 = 1`, `FPR = 3 ÷ 6 = 0.50`'
        ],
        answer: 'Lowering the threshold moves you up and to the right: more late invoices caught, more false alarms raised.' } },
      { fig: { type: 'line', title: 'The ROC curve for the ten invoices bows above the line of pure chance', x: 'False positive rate', y: 'True positive rate', yMin: 0, series: [{ name: 'Model', pts: [[0, 0], [0, 0.5], [0.1667, 0.5], [0.1667, 0.75], [0.3333, 0.75], [0.5, 0.75], [0.5, 1], [1, 1]] }, { name: 'Random guess', pts: [[0, 0], [1, 1]], dash: true }], marks: [{ x: 0.1667, y: 0.75, label: 'Threshold 0.60' }], note: 'The top left corner is perfection: every late invoice caught and no false alarm.' } },
      { h3: 'AUC: the whole curve in one number' },
      { def: ['AUC (area under the curve)', 'The area beneath the ROC curve. A value of 1 is a perfect ranking, 0.5 is no better than tossing a coin, and below 0.5 is worse than guessing.'] },
      { p: 'The more the curve bows towards the top left corner, the larger the area and the better the model. AUC has a helpful meaning: it is the chance that a randomly chosen late invoice gets a higher score than a randomly chosen on-time one. That gives an easy way to compute it for a small sample.' },
      { worked: { title: 'Worked example: AUC by counting pairs', setup: 'There are `4 × 6 = 24` pairs of one late and one on-time invoice. Count the pairs in which the late one has the higher score.',
        steps: [
          'Late invoice at 0.92: beats all 6 on-time invoices',
          'Late invoice at 0.81: beats all 6',
          'Late invoice at 0.66: beats 5, losing only to the one at 0.74',
          'Late invoice at 0.37: beats 3, namely 0.30, 0.18 and 0.09',
          '`AUC = (6 + 6 + 5 + 3) ÷ 24 = 20 ÷ 24 = **0.8333**`'
        ],
        answer: 'In about 83% of pairs the model ranks the late invoice as riskier. That is well above the 0.5 of a coin toss.' } },
      { p: 'AUC judges the model’s **ranking** over all thresholds at once. It does not tell you which threshold to use. For that you go back to the costs of each error, or pick the threshold with the best F1 or accuracy on the validation set.' },
      { trap: 'A curve lying along the diagonal means AUC of 0.5 and no skill, not "50% accuracy". And when two curves are compared, the better model is the one closer to the top left, not the top right.' },
      { h3: 'RMSE: when the target is a number' },
      { p: 'The confusion matrix needs classes. If the target is **continuous**, such as the number of days late, use the **root mean squared error (RMSE)**. Square each error, average the squares, and take the square root, which brings the answer back to the units of the target.' },
      { formula: 'RMSE = √(Σ_(i=1)^n (Predicted_i − Actual_i)^2 ÷ n)', name: 'Root mean squared error', vars: [['Predicted_i', 'the model’s value for instance i'], ['Actual_i', 'the true value for instance i'], ['n', 'number of instances']], where: 'Smaller is better, and 0 is a perfect fit.' },
      { table: { caption: 'Predicted and actual days late for five invoices', head: ['Invoice', 'Predicted', 'Actual', 'Error', 'Squared error'], rows: [
        ['A', '10', '12', '−2', '4'],
        ['B', '4', '3', '1', '1'],
        ['C', '0', '0', '0', '0'],
        ['D', '12', '20', '−8', '64'],
        ['E', '6', '5', '1', '1'],
        ['Total', '', '', '', '70']
      ] } },
      { worked: { title: 'Worked example: RMSE for days late', setup: 'Use the five invoices in the table.',
        steps: [
          'Mean squared error: `70 ÷ 5 = 14`',
          'Square root: `RMSE = √(14) = **3.74**` days'
        ],
        answer: 'A typical error is about 3.7 days. Invoice D alone supplies 64 of the 70: squaring makes RMSE punish one large error far more than several small ones.' } },
      { key: 'ROC plots the true positive rate against the false positive rate for every threshold, AUC sums it up from 0.5 (chance) to 1 (perfect), and RMSE measures error when the target is a number.' }
    ] },

    { id: 'tuning', h: 'Training, part two: tuning, grid search and ceiling analysis', los: [5, 2], blocks: [
      { p: 'The first version of a model is rarely the last. **Tuning** adjusts the model to improve its performance. The first job is to diagnose what kind of error it makes, because the two kinds need opposite treatment.' },
      { h3: 'Bias error and variance error' },
      { list: [
        '**Bias error** is high when the model is too simple. It underfits: performance is poor on the training set and poor on the validation set.',
        '**Variance error** is high when the model is too sensitive to its training sample. It overfits: performance is good on the training set and much worse on the validation set.'
      ] },
      { table: { caption: 'Reading the two error rates', head: ['Training error', 'Validation error', 'Diagnosis', 'Remedies'], rows: [
        ['High', 'High', 'Underfitting, bias error', 'Add or improve features, allow a more flexible model, reduce regularisation'],
        ['Low', 'High', 'Overfitting, variance error', 'Remove features, increase regularisation, add training data'],
        ['Low', 'Low and close to it', 'Good fit', 'Move on to the test set']
      ] } },
      { p: 'You cannot drive both errors to nothing at once. Reducing bias by adding flexibility tends to raise variance, and the other way round. The aim is the lowest **total** error on data the model has not seen.' },
      { h3: 'Parameters and hyperparameters' },
      { def: ['Parameter', 'A value the algorithm learns from the training data, such as a regression coefficient or a weight in a neural network.'] },
      { def: ['Hyperparameter', 'A setting chosen by the analyst before training, such as the regularisation strength, the depth of a tree, the number of neighbours k, or the number of hidden layers.'] },
      { p: 'Parameters are found by the training itself. Hyperparameters are found by tuning: try values, look at the validation results, and choose the best. The probability threshold for calling a class is set in the same way.' },
      { trap: 'Regression slopes are parameters. The penalty λ in LASSO is a hyperparameter. The number of clusters k in k-means is a hyperparameter too. The question to ask is: did the data decide it, or did the analyst?' },
      { h3: 'The fitting curve' },
      { p: '**Regularisation** adds a penalty for complexity, and its strength is a hyperparameter, λ. When λ is tiny there is almost no penalty, so the model is complex and overfits. When λ is large the model is forced to be too simple, and underfits. Plotting the error against λ gives a **fitting curve**.' },
      { table: { caption: 'Tamarind’s errors at five strengths of regularisation', head: ['λ', 'Training error', 'Validation error', 'Gap', 'Reading'], rows: [
        ['0.001', '2%', '14%', '12 points', 'Overfit'],
        ['0.01', '5%', '10%', '5 points', 'Some overfit'],
        ['0.1', '8%', '9%', '1 point', 'Best'],
        ['1', '12%', '13%', '1 point', 'Some underfit'],
        ['10', '21%', '22%', '1 point', 'Underfit']
      ] } },
      { fig: { type: 'line', title: 'Validation error is lowest in the middle, between overfitting and underfitting', x: 'Regularisation setting (1 = weakest, 5 = strongest)', y: 'Error rate (%)', yMin: 0, series: [{ name: 'Validation error', pts: [[1, 14], [2, 10], [3, 9], [4, 13], [5, 22]] }, { name: 'Training error', pts: [[1, 2], [2, 5], [3, 8], [4, 12], [5, 21]], dash: true }], marks: [{ x: 3, y: 9, label: 'λ = 0.1' }], note: 'Settings 1 to 5 are λ = 0.001, 0.01, 0.1, 1 and 10. A wide gap means variance error; two high lines mean bias error.' } },
      { h3: 'Grid search' },
      { p: 'Models often have several hyperparameters, and the best value of one depends on the others. **Grid search** trains the model with every combination from a list you set, scores each on validation data, and keeps the best.' },
      { table: { caption: 'Grid search for a decision tree: F1 on validation data', head: ['Maximum depth', 'Smallest leaf 20', 'Smallest leaf 50', 'Smallest leaf 100'], rows: [
        ['3', '0.55', '0.54', '0.51'],
        ['5', '0.62', '0.65', '0.60'],
        ['8', '0.57', '0.61', '0.59']
      ] } },
      { worked: { title: 'Worked example: reading and costing the grid', setup: 'Tamarind tries 3 depths and 3 leaf sizes, and scores each combination with 5-fold cross-validation.',
        steps: [
          'Combinations: `3 × 3 = 9`',
          'Each is trained 5 times, once for each fold, so the number of training runs is `9 × 5 = 45`',
          'The highest F1 in the grid is 0.65, at a depth of 5 and a smallest leaf of 50'
        ],
        answer: 'Choose depth 5 and leaf 50. Adding a third hyperparameter with 4 values would raise the work to `45 × 4 = 180` runs, which is why grids are kept small.' } },
      { p: 'The test set plays no part in any of this. If you pick the setting that does best on the test set, that set has become a tuning set, and you no longer have an honest estimate of future performance.' },
      { h3: 'Ceiling analysis' },
      { p: 'A large project is a chain of several models and steps, and its final score depends on all of them. Where should the next month of work go? **Ceiling analysis** answers by replacing each part in turn with perfect output, made by hand, and seeing how much the final score rises. That rise is the ceiling on what improving the part could ever bring.' },
      { worked: { title: 'Worked example: where should Harbour Lane work next?', setup: 'The text pipeline has three stages and a final F1 of 0.72. The team makes each stage perfect by hand, one after another, keeping the earlier ones perfect.',
        steps: [
          'Perfect text cleaning: F1 rises to 0.74, a gain of `0.74 − 0.72 = 0.02`',
          'Perfect feature selection as well: F1 rises to 0.87, a gain of `0.87 − 0.74 = 0.13`',
          'Perfect classifier as well: F1 rises to 1.00, a gain of `1.00 − 0.87 = 0.13`'
        ],
        answer: 'Better cleaning can add at most 0.02, so stop polishing it. Feature selection and the classifier each offer up to 0.13, so the effort belongs there.' } },
      { eg: 'If traffic lights cost you 1 minute of a 40-minute journey and the bridge queue costs 20, do not spend your time finding a route with fewer lights.' },
      { key: 'Compare training and validation error to diagnose bias or variance, tune hyperparameters with a grid search on validation data, and use ceiling analysis to find the part most worth improving.' }
    ] },

    { id: 'sentiment-project', h: 'A full project: from news sentences to a sentiment signal', los: [6, 0, 4, 5, 2], blocks: [
      { p: 'Now we join everything up. Harbour Lane wants a daily sentiment score for each company it follows, to be used as one input in forecasting short-term returns. We follow the project through every step and point out the decisions an exam question would ask about.' },
      { h3: 'Step 1: formulate the problem' },
      { p: 'The unit of analysis is a sentence from a financial news article. The output is a class, positive or negative, from an investor’s point of view. That last phrase matters. "Costs fell sharply" is good news for a shareholder, though a general dictionary of moods would mark "fell" as negative. The project therefore needs labels made by people who know finance.' },
      { h3: 'Step 2: curate the text' },
      { p: 'The team collects 5,000 sentences. Three analysts label each one, and only labels they agree on are kept. The result is 1,500 positive, 800 negative and 2,700 neutral sentences. Since the aim is to separate good news from bad, the neutral sentences are set aside for this first model.' },
      { worked: { title: 'Worked example: sizes, splits and balance', setup: 'Start from 1,500 positive and 800 negative sentences and split them 60/20/20, keeping the class shares.',
        steps: [
          'Total: `1,500 + 800 = 2,300` sentences',
          'Training: `2,300 × 0.60 = 1,380`. Validation and test: `2,300 × 0.20 = 460` each',
          'Share positive: `1,500 ÷ 2,300 = 0.6522`',
          'So the test set holds 300 positive and 160 negative sentences'
        ],
        answer: 'The classes are unequal but not badly so. A lazy model that always says "positive" would score 65.2% accuracy, and that is the bar to beat.' } },
      { h3: 'Step 3: prepare and wrangle' },
      { p: 'The sentences are cleaned with regex: web tags go, and percent signs, currency signs and numbers become markers. They are lowercased, stop words are removed (but "not" and "no" are kept), words are stemmed, and the text is split into single words and bigrams. The training sentences give 9,400 distinct tokens.' },
      { h3: 'Step 4: explore' },
      { p: 'Counts show the usual shape: a few tokens everywhere and a long tail seen once or twice. The team drops the 40 most frequent tokens, such as "company" and "said", and the 7,880 that appear in fewer than five sentences. That leaves `9,400 − 40 − 7,880 = 1,480`. The rest are ranked by chi-square, and the document term matrix is built from the best 600.' },
      { p: 'Note that everything here, the vocabulary, the counts and the ranking, comes from the **training** sentences alone. The validation and test sentences are then expressed in that fixed vocabulary. A new word in them is simply ignored.' },
      { h3: 'Step 5: train, evaluate and tune' },
      { p: 'The data is text, labelled and wide: 600 features for 1,380 sentences. Candidates are logistic regression, a support vector machine and a decision tree. The team chooses logistic regression because its coefficients can be read and explained. It gives each sentence a probability of being positive.' },
      { formula: 'p = 1 ÷ (1 + e^(−z)); z = b_0 + Σ b_j X_j', name: 'Logistic model for the probability of good news', tex: 'p = \\frac{1}{1 + e^{-z}} \\qquad z = b_0 + \\sum_{j} b_j X_j', vars: [['p', 'probability that the sentence is positive'], ['b_j', 'coefficient of token j: above 0 for good news, below 0 for bad'], ['X_j', 'count of token j in the sentence']] },
      { worked: { title: 'Worked example: scoring headlines 3 and 4', setup: 'The fitted intercept is 0.3. The relevant coefficients are: fell −0.5, cost_fell 0.9, margin_rose 1.1, order_fell −1.3 and cost_rose −0.8. The other tokens in the two headlines have coefficients of 0. The threshold is 0.50.',
        steps: [
          'Headline 3, "The costs fell and the margin rose": `z = 0.3 − 0.5 + 0.9 + 1.1 = 1.8`',
          '`p = 1 ÷ (1 + e^(−1.8)) = 0.8581`, which is above 0.50: positive',
          'Headline 4, "Orders fell; costs rose": `z = 0.3 − 0.5 − 1.3 − 0.8 = −2.3`',
          '`p = 1 ÷ (1 + e^(2.3)) = 0.0911`, which is below 0.50: negative'
        ],
        answer: 'The bigrams do the work. With single words alone, the two headlines shared fell, cost and rose, and the model could barely have told them apart.' } },
      { p: 'The first version is 98% accurate on training data but only 81% on validation data. The gap of 17 points is the mark of overfitting. The team cuts the features from 600 to 250, adds a LASSO penalty and searches a grid of penalty strengths. Accuracy becomes 90% in training and 88% in validation: a little worse on what it has seen, much better on what it has not.' },
      { p: 'Next they tune the threshold on the validation set. The F1 score is 0.90 at a threshold of 0.50, 0.92 at 0.60 and 0.89 at 0.70, so they fix it at 0.60. Only then is the test set opened, once.' },
      { table: { caption: 'Harbour Lane’s final test result (positive = good news)', head: ['', 'Actually positive', 'Actually negative', 'Total predicted'], rows: [
        ['Predicted positive', 'TP = 276', 'FP = 28', '304'],
        ['Predicted negative', 'FN = 24', 'TN = 132', '156'],
        ['Total actual', '300', '160', '460']
      ] } },
      { worked: { title: 'Worked example: judging the final model', setup: 'Compute the four measures from the test table.',
        steps: [
          '`Accuracy = (276 + 132) ÷ 460 = 408 ÷ 460 = 0.8870`',
          '`Precision = 276 ÷ 304 = 0.9079`',
          '`Recall = 276 ÷ 300 = 0.9200`',
          '`F1 = (2 × 0.9079 × 0.9200) ÷ (0.9079 + 0.9200) = **0.9139**`'
        ],
        answer: 'Test accuracy of 88.7% matches the 88% seen in validation, so the model generalises, and it comfortably beats the 65.2% of the lazy model. Its weak spot is bad news: 28 of the 160 negative sentences, or 17.5%, are called positive.' } },
      { h3: 'From sentences to a forecast' },
      { p: 'The classifier labels sentences, but the forecast needs one number for each company each day. A simple score is the balance of good and bad sentences.' },
      { formula: 'Score = (N_pos − N_neg) ÷ (N_pos + N_neg)', name: 'Daily sentiment score', vars: [['N_pos', 'sentences classed as positive that day'], ['N_neg', 'sentences classed as negative that day']], where: 'Runs from −1 (all bad) to 1 (all good).' },
      { worked: { title: 'Worked example: Kestrel’s score for one day', setup: 'On Tuesday the model finds 14 positive and 6 negative sentences about Kestrel Motors.',
        steps: [
          'Difference: `14 − 6 = 8`. Total: `14 + 6 = 20`',
          'Score: `8 ÷ 20 = **0.40**`'
        ],
        answer: 'News on Kestrel was fairly good. The figure goes into the next model as one more numeric feature, next to recent returns, volume and valuation.' } },
      { p: 'The text has now become a structured column, and the project continues as a structured one. Scores are lined up with later returns, and the forecast is tested on later periods. Three cautions decide whether it is worth anything.' },
      { list: [
        '**Timing.** Tuesday’s score may only be used to forecast returns after the news was published. Matching it with Tuesday’s full-day return would let the model use information it could not have had, which is look-ahead bias.',
        '**Classification is not prediction.** An F1 of 0.91 says the model reads sentences well. It does not say that sentiment forecasts returns: prices may already reflect the news. That needs its own test, after trading costs.',
        '**Drift.** Language and markets change. New words appear and old ones shift meaning, so performance must be monitored and the model retrained.'
      ] },
      { trap: 'Do not judge a trading signal by the classifier’s F1 score, or a classifier by the profits of a strategy. They are two models with two targets, and each needs its own evaluation on unseen data.' },
      { key: 'A text project turns sentences into tokens, tokens into a matrix, the matrix into a class and classes into a score, which then joins a structured model that must be tested in its own right.' }
    ] }
  ],
  recap: [
    'Big data is marked by volume, variety and velocity, and veracity, its trustworthiness, matters most when you predict from it.',
    'A structured project conceptualises the task, collects data, prepares and wrangles it, explores it and trains a model; a text project formulates the problem and curates text first, then follows the same path.',
    'Cleansing deals with incomplete, invalid, inaccurate, inconsistent, non-uniform and duplicate entries.',
    'Wrangling extracts, aggregates, filters rows, selects columns and converts types, then scales.',
    'Trimming deletes outliers, while winsorising replaces them with the nearest value that is not an outlier.',
    'Normalisation maps to 0 to 1 and is sensitive to outliers; standardisation gives mean 0 and standard deviation 1.',
    'Text is cleaned with regex, tokenised, lowercased, stripped of stop words, and stemmed or lemmatised, then counted in a document term matrix.',
    'N-grams keep some of the word order that a bag of words throws away.',
    'TF-IDF is high for a token that is common in one document and rare in the others; a token in every document scores 0.',
    'Very common tokens lead to underfitting and very rare ones to overfitting; chi-square and mutual information pick the tokens tied to a class.',
    'Precision is about false alarms, recall is about misses, F1 balances them, and accuracy misleads when classes are unequal.',
    'AUC runs from 0.5 for guessing to 1 for a perfect ranking, and RMSE is used when the target is continuous.',
    'High error in training and validation means bias; low training error with high validation error means variance.',
    'Grid search tunes hyperparameters on validation data, and ceiling analysis shows which stage of the pipeline is worth improving.'
  ],
  formulas: [
    ['Outlier fences', 'Lower fence = Q1 − 1.5 × IQR; Upper fence = Q3 + 1.5 × IQR'],
    ['Normalisation', 'X_(i,norm) = (X_i − X_min) ÷ (X_max − X_min)'],
    ['Standardisation', 'X_(i,std) = (X_i − μ) ÷ σ'],
    ['Number of n-grams in k tokens', 'Number of n-grams = k − n + 1'],
    ['Term frequency', 'TF = Count of the token ÷ Total number of tokens'],
    ['Document frequency', 'DF = Number of documents containing the token ÷ Total number of documents'],
    ['Inverse document frequency', 'IDF = ln(1 ÷ DF)'],
    ['TF-IDF', 'Score = TF × IDF'],
    ['Chi-square', 'χ^2 = Σ (O − E)^2 ÷ E'],
    ['Mutual information', 'MI = Σ P(t, c) × ln(P(t, c) ÷ (P(t) × P(c)))'],
    ['Precision', 'Precision = TP ÷ (TP + FP)'],
    ['Recall (true positive rate)', 'Recall = TP ÷ (TP + FN)'],
    ['False positive rate', 'FPR = FP ÷ (FP + TN)'],
    ['F1 score', 'F1 = (2 × Precision × Recall) ÷ (Precision + Recall)'],
    ['Accuracy', 'Accuracy = (TP + TN) ÷ (TP + FP + TN + FN)'],
    ['Root mean squared error', 'RMSE = √(Σ_(i=1)^n (Predicted_i − Actual_i)^2 ÷ n)'],
    ['Logistic probability', 'p = 1 ÷ (1 + e^(−z))'],
    ['Daily sentiment score', 'Score = (N_pos − N_neg) ÷ (N_pos + N_neg)']
  ],
  glossary: [
    ['Veracity', 'How credible and reliable a data source is.'],
    ['Feature', 'A column of data used as an input to a model.'],
    ['Metadata', 'Data that describes other data, such as the type, range and number of missing values of a column.'],
    ['Data wrangling', 'Transforming and scaling clean data so that a model can use it; also called preprocessing.'],
    ['Trimming', 'Deleting outliers from a data set; also called truncation.'],
    ['Winsorisation', 'Replacing outliers with the largest or smallest value that is not an outlier.'],
    ['Regular expression (regex)', 'A pattern used to find, remove or replace matching strings of text.'],
    ['Token', 'A unit of text, usually a word, treated as one item.'],
    ['Corpus', 'The whole collection of texts used in a project.'],
    ['Stemming', 'Cutting a word to its stem by simple rules.'],
    ['Lemmatisation', 'Changing a word to its dictionary form.'],
    ['Bag of words', 'The set of distinct tokens in a corpus, without regard to order.'],
    ['Document term matrix', 'A table with documents as rows, tokens as columns and counts in the cells.'],
    ['N-gram', 'A sequence of n neighbouring tokens treated as one token.'],
    ['One-hot encoding', 'Turning a category into one column of 0 and 1 for each label.'],
    ['Mutual information', 'A measure of how much a token tells you about the class of a text.'],
    ['Named entity recognition', 'Labelling tokens that name people, organisations, places, dates or amounts.'],
    ['Class imbalance', 'One class having far more instances than another.'],
    ['Confusion matrix', 'A table of predicted classes against actual classes.'],
    ['Hyperparameter', 'A model setting chosen by the analyst and not learned from the data.'],
    ['Grid search', 'Trying every combination of listed hyperparameter values and keeping the best.'],
    ['Ceiling analysis', 'Replacing each part of a pipeline with perfect output to see how much improving it could add.']
  ],
  checks: [
    ['18.5*1000', '18,500'],
    ['2026-1998', '28'],
    ['42000+15500+7000', '64,500'],
    ['34-18', '16'],
    ['18-1.5*16', '−6'],
    ['34+1.5*16', '58'],
    ['34+3*16', '82'],
    ['[12,15,18,20,22,25,28,30,34,40,210].reduce((a,b)=>a+b)/11', '41.27'],
    ['(()=>{const a=[12,15,18,20,22,25,28,30,34,40,210],m=a.reduce((x,y)=>x+y)/11;return Math.sqrt(a.reduce((s,x)=>s+(x-m)**2,0)/10)})()', '56.57'],
    ['(()=>{const a=[12,15,18,20,22,25,28,30,34,40,210],m=a.reduce((x,y)=>x+y)/11;return (210-m)/Math.sqrt(a.reduce((s,x)=>s+(x-m)**2,0)/10)})()', '2.98'],
    ['[12,15,18,20,22,25,28,30,34,40].reduce((a,b)=>a+b)/10', '24.40'],
    ['[12,15,18,20,22,25,28,30,34,40,40].reduce((a,b)=>a+b)/11', '25.82'],
    ['(()=>{const a=[12,15,18,20,22,25,28,30,34,40,40],m=a.reduce((x,y)=>x+y)/11;return Math.sqrt(a.reduce((s,x)=>s+(x-m)**2,0)/10)})()', '9.54'],
    ['(25-12)/(40-12)', '0.4643'],
    ['(25-25.82)/9.54', '−0.0860'],
    ['(40-25.82)/9.54', '1.4864'],
    ['(25-12)/(210-12)', '0.0657'],
    ['(40-12)/(210-12)', '0.1414'],
    ['5+5+4+4', '18'],
    ['4-2+1', '3'],
    ['42000/280000', '0.15'],
    ['Math.log(12)', '2.48'],
    ['Math.log(210)', '5.35'],
    ['210/12', '17.5'],
    ['Math.log(210)-Math.log(12)', '2.9'],
    ['4/18', '0.2222'],
    ['2/5', '0.40'],
    ['Math.log(4/1)', '1.3863'],
    ['Math.log(4/3)', '0.2877'],
    ['Math.log(4/2)', '0.6931'],
    ['1/4*Math.log(4)', '0.3466'],
    ['1/4*Math.log(4/3)', '0.0719'],
    ['2/5*Math.log(4/3)', '0.1151'],
    ['1/5*Math.log(2)', '0.1386'],
    ['100*400/1000', '40'],
    ['900/40', '22.50'],
    ['900/540', '1.67'],
    ['1000*(10*510-90*390)**2/(100*900*400*600)', '41.67'],
    ['1000*(41*541-59*359)**2/(100*900*400*600)', '0.0463'],
    ['0.01*Math.log(0.01/0.04)', '−0.01386'],
    ['0.09*Math.log(0.09/0.06)', '0.03649'],
    ['0.39*Math.log(0.39/0.36)', '0.03122'],
    ['0.51*Math.log(0.51/0.54)', '−0.02915'],
    ['0.01*Math.log(0.01/0.04)+0.09*Math.log(0.09/0.06)+0.39*Math.log(0.39/0.36)+0.51*Math.log(0.51/0.54)', '0.0247'],
    ['0.041*Math.log(0.041/0.04)+0.059*Math.log(0.059/0.06)+0.359*Math.log(0.359/0.36)+0.541*Math.log(0.541/0.54)', '0.0000'],
    ['10000*0.6*0.06', '360'],
    ['10000*0.2*0.06', '120'],
    ['6000*0.94', '5,640'],
    ['2*5640', '11,280'],
    ['5640/360', '15.67'],
    ['5640-360', '5,280'],
    ['84/140', '0.60'],
    ['84/120', '0.70'],
    ['2*84/(2*84+56+36)', '0.6462'],
    ['1-(56+36)/2000', '0.9540'],
    ['1880/2000', '0.94'],
    ['120*9000', '1,080,000'],
    ['36*9000+56*600', '357,600'],
    ['95.4-94', '1.4'],
    ['2*84/(2*84+56+36)*100', '64.6'],
    ['56/1880', '0.0298'],
    ['1/6', '0.1667'],
    ['2/6', '0.3333'],
    ['0.5*(1/6)+0.75*(2/6)+1*0.5', '0.8333'],
    ['4+1+0+64+1', '70'],
    ['Math.sqrt(((10-12)**2+(4-3)**2+0+(12-20)**2+(6-5)**2)/5)', '3.74'],
    ['3*3*5', '45'],
    ['45*4', '180'],
    ['0.87-0.74', '0.13'],
    ['1500+800', '2,300'],
    ['2300*0.6', '1,380'],
    ['2300*0.2', '460'],
    ['1500/2300', '0.6522'],
    ['460*1500/2300', '300'],
    ['5000-1500-800', '2,700'],
    ['9400-40-7880', '1,480'],
    ['1/(1+Math.exp(-(0.3-0.5+0.9+1.1)))', '0.8581'],
    ['1/(1+Math.exp(-(0.3-0.5-1.3-0.8)))', '0.0911'],
    ['1-(28+24)/460', '0.8870'],
    ['276/(276+28)', '0.9079'],
    ['276/(276+24)', '0.9200'],
    ['2*276/(2*276+28+24)', '0.9139'],
    ['28/160*100', '17.5'],
    ['(14-6)/(14+6)', '0.40']
  ]
});
