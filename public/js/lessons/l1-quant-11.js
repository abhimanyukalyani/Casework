/* Level I Quantitative Methods, Learning Module 11: Introduction to Financial Data Science.
   Original teaching text written for this site. */
LESSON('r1-quant-11', {
  minutes: 80,
  why: 'Investors now have far more information than any person can read: every trade, every news story, and new trails such as card payments and satellite pictures. This chapter explains what that data is, how it is made fit to use, how computers learn patterns from it, and where the results help or mislead in managing money. It is a chapter of ideas and definitions more than calculation, and Level II builds directly on it.',
  before: ['r1-quant-07', 'r1-quant-10'],
  outcomes: [
    'Explain what fintech and financial data science are, and which parts of them matter for gathering and analysing investment data',
    'Describe big data: its defining features, its traditional and alternative sources, its structured and unstructured forms, and the problems that come with it',
    'Describe how data is captured, curated, stored, searched and transferred, and how to choose a suitable way to visualise it',
    'Describe artificial intelligence and machine learning, and distinguish supervised learning, unsupervised learning and deep learning',
    'Explain the roles of training, validation and test data, and recognise overfitting and underfitting',
    'Describe text analytics, natural language processing and generative artificial intelligence, with their uses and limits in finance',
    'Describe how big data, artificial intelligence and machine learning are applied in investment research, portfolio management, trading and risk management',
    'Explain the ethical, privacy and governance questions raised by using data and models in investment work'
  ],
  sections: [
    { id: 'fintech', h: 'Fintech and data science: what the words mean', los: [0], blocks: [
      { p: 'Think about how you last paid a friend. You probably tapped a phone, and a chain of software moved the money in seconds. The payment is old; the technology that delivers it is new. That is the heart of **fintech**, a blend of the words "finance" and "technology".' },
      { def: ['Fintech', 'New technology that changes how financial products and services are designed and delivered. People also use the word for the companies that build it and for the sector those companies form.'] },
      { p: 'Fintech began with the plain automation of routine tasks, such as processing payments and keeping records. It then moved to systems that follow fixed rules, such as "approve the loan if income is above this level". Today it includes systems that learn their own rules from data, and that is where this chapter spends its time.' },
      { p: 'For an investment professional, four areas matter most.' },
      { list: [
        '**Analysing large sets of data.** This includes traditional data such as prices and accounts, and newer, non-traditional data such as sensor readings and social media posts.',
        '**Analytical tools.** For very large or messy data, techniques based on **artificial intelligence** may find complex patterns that simpler methods miss.',
        '**Automated trading.** Computer programs decide how, when and where to trade, which can mean better prices, lower costs and more privacy for large orders.',
        '**Automated advice.** Online services build and look after portfolios for individuals, often at a lower cost than a human adviser.'
      ] },
      { h3: 'Where data science fits' },
      { p: '**Data science** is the skill set that turns raw data into something useful. It sits where three fields meet: computer science (storing data and writing programs), statistics (separating pattern from chance) and knowledge of the subject. Financial data science applies it to financial questions.' },
      { eg: 'Picture a busy restaurant kitchen. Big data is the lorry of ingredients arriving at the back door. Machine learning is a powerful oven. Data science is the cook, who checks the ingredients, chooses the method, tastes the result and decides whether it should leave the kitchen.' },
      { h3: 'Our running example' },
      { p: 'We will follow one invented firm, **Harbourline Asset Management**. A junior analyst, Ines, covers Marlow Home, an invented chain of furniture shops. Marlow reports its sales once a quarter. Ines wants to know, before the report, whether sales are growing faster or slower than other investors think, and she has more data available to her than any analyst had a generation ago.' },
      { trap: 'Fintech is not only about cryptocurrencies or payment apps, and it does not mean only new, small companies. A large bank using a learning model to spot fraud is using fintech too. Blockchains and digital tokens have their own chapter, Introduction to Digital Assets.' },
      { key: 'Fintech is technology-driven innovation in financial services; data science is the mix of computing, statistics and subject knowledge that extracts information from data.' }
    ] },

    { id: 'big-data', h: 'What makes data big: the Vs', los: [1], blocks: [
      { p: 'Ines could once do her job with a spreadsheet of quarterly figures. A few hundred numbers would cover ten years of Marlow’s history. Now she can get every card payment made by a large sample of shoppers, minute by minute. The difference is not only size. It is also speed and shape.' },
      { def: ['Big data', 'Data sets that are too large, too fast-moving or too varied for ordinary tools to handle easily. They come from traditional sources, such as markets and company accounts, and from newer ones, such as phones, web pages and machines.'] },
      { p: 'Three features define big data, and all three happen to begin with V.' },
      { table: { caption: 'The defining features of big data', head: ['Feature', 'The question it answers', 'What it looks like'], rows: [
        ['Volume', 'How much is there?', 'Millions or billions of records in files, tables and streams'],
        ['Velocity', 'How fast does it arrive and get used?', 'Real time or near real time in place of monthly or quarterly'],
        ['Variety', 'How many sources and formats?', 'Tables, web pages, text, photos, sound, video, sensor signals']
      ] } },
      { h3: 'Volume' },
      { p: 'Data is measured in **bytes**; one byte holds roughly one typed character. The units climb in steps of a thousand: a megabyte (MB) is a million bytes, a gigabyte (GB) is a thousand megabytes, a terabyte (TB) is a thousand gigabytes, and a petabyte (PB) is a thousand terabytes.' },
      { worked: { title: 'Worked example: how quickly market data piles up', setup: 'An invented exchange sends out 500 million price quotes a day. Each quote takes 40 bytes to store. There are 250 trading days in a year. How much storage does one year need?',
        steps: [
          'Bytes a day: `500,000,000 × 40 = 20,000,000,000`',
          'A gigabyte is a billion bytes, so that is 20 GB a day',
          'Over a year: `20 × 250 = 5,000` GB',
          'A terabyte is 1,000 GB, so that is **5 TB** a year'
        ],
        answer: 'One feed from one exchange fills 5 terabytes a year. A spreadsheet cannot open that, so new tools are needed simply because of volume.' } },
      { h3: 'Velocity' },
      { p: '**Velocity** is the speed at which data is created, sent and recorded. Some data comes in **real time**, meaning as the event happens. The delay between an event and the moment you can use its data is called **latency**. Low latency means little delay. Data sent out once a day or once a month has high latency.' },
      { h3: 'Variety' },
      { p: '**Variety** means the data comes from many sources and in many formats. Ines may have a neat table of payments, a folder of customer reviews, recordings of company calls and photos of car parks. We return to these formats in the section on structure.' },
      { h3: 'The fourth V: veracity' },
      { p: 'When data is used to infer something or to predict, a fourth V becomes vital. **Veracity** is how credible and reliable the data is. A social media post may be false, written by a program, or paid for. With so many sources, separating good data from bad is a large part of the work.' },
      { eg: 'Restaurant reviews show all four Vs. There are millions of them (volume), new ones arrive every second (velocity), they contain stars, words and photos (variety), and some were written by the owner’s cousin (veracity).' },
      { trap: 'Do not mix up velocity with volatility, or variety with veracity. Velocity is the speed of data, not of prices. Variety is the range of formats; veracity is whether you can believe the content.' },
      { key: 'Big data is defined by volume, velocity and variety; veracity, the reliability of the data, matters most when you draw conclusions from it.' }
    ] },

    { id: 'sources', h: 'Where data comes from: traditional and alternative sources', los: [1], blocks: [
      { p: 'Analysts have always used data. **Traditional data** comes from the sources that finance has relied on for decades: stock exchanges and other markets (prices and trading volumes), companies (annual reports, regulatory filings, conference calls) and governments (trade, employment, inflation and spending figures).' },
      { p: '**Alternative data** is data from non-traditional sources. It is often a by-product of something else. Nobody uses a bank card in order to inform investors, yet millions of card payments added together say a good deal about how a shop is doing.' },
      { p: 'Alternative data is sorted by who or what produces it. There are three groups.' },
      { table: { caption: 'Three kinds of alternative data', head: ['Produced by', 'Typical examples', 'What Ines could use for Marlow'], rows: [
        ['Individuals', 'Social media posts, product reviews, web searches, time spent on web pages', 'Online reviews of Marlow’s sofas'],
        ['Business processes', 'Card payments, supermarket scanner records, supply chain and banking records', 'Card payments made in Marlow’s shops'],
        ['Sensors', 'Satellites, cameras, phones, smart devices, vehicle and ship trackers', 'Counts of cars in Marlow’s car parks']
      ] } },
      { h3: 'Individuals' },
      { p: 'Data from individuals is mostly text, pictures, sound and video, plus the trail of clicks people leave online. It is usually **unstructured**, a word explained in the next section. It can show opinions and interests early, but it is noisy, and those who post are not typical of everyone.' },
      { h3: 'Business processes' },
      { p: 'Businesses record sales, payments and deliveries as they go. The information a company gives off simply by operating is sometimes called **corporate exhaust**. It is usually structured, and it can be a leading or real-time sign of how the business is doing, while reported accounts look back at a period that has already ended.' },
      { h3: 'Sensors' },
      { p: '**Sensors** are devices that measure something and send the result: a satellite camera, a phone’s location chip, a tag on a shipping container. They produce data without anyone typing it, and in most cases far more of it than the other two groups.' },
      { def: ['Internet of Things', 'Everyday objects, from fridges and cars to whole buildings, that carry sensors and software and are connected so that they can collect data and pass it on. It is a major reason why sensor data grows so fast.'] },
      { fig: { type: 'sides', title: 'Two views of the same shop', left: ['Traditional data', ['Quarterly sales report, weeks after the quarter ends', 'Share price and trading volume', 'Government retail sales figures', 'Same for every investor']], right: ['Alternative data', ['Card payments, days old', 'Cars in the car park, counted from satellite pictures', 'Customer reviews, posted today', 'Often bought from a specialist, so fewer investors have it']] } },
      { h3: 'Why investors want it' },
      { p: 'Managers look for **alpha**, which is return beyond what the risk taken would normally earn. If everyone reads the same accounts at the same moment, those accounts give no one an edge. Alternative data may show something sooner or in more detail. It can suggest new factors that drive prices, sharpen a forecast, or help choose when to trade.' },
      { p: 'The edge fades with use. Once many investors buy the same card data, prices react to it quickly and it stops being special. Alternative data also costs money to buy, clean and store, so the improvement must be worth the bill.' },
      { trap: 'A data set does not become alternative because it is large or fast. Every trade on an exchange is a vast, quick stream, but it is traditional data because it comes from a market. Look at the source, not the size.' },
      { key: 'Traditional data comes from markets, companies and governments; alternative data comes from individuals, business processes and sensors.' }
    ] },

    { id: 'structure', h: 'Structured, semi-structured and unstructured data', los: [1], blocks: [
      { p: 'Compare a train timetable with a letter from a friend. Both hold information. In the timetable you can point to the exact cell with the 9.15 departure. In the letter, the plan to meet at 9.15 is somewhere in the third paragraph, in words only a reader can interpret. Computers face the same difference.' },
      { table: { caption: 'Three degrees of structure', head: ['Type', 'How it is arranged', 'Examples'], rows: [
        ['Structured', 'Fixed rows and columns, each column holding one kind of item', 'Price tables, balance sheets, card payment records'],
        ['Unstructured', 'No set arrangement', 'News stories, reviews, photos, recorded calls, video'],
        ['Semi-structured', 'Some labels, but no strict table', 'Web pages, where tags mark the title, links and text']
      ] } },
      { p: '**Structured data** drops straight into a table and is easy to sort, add up and search. **Unstructured data** has to be turned into numbers before most models can use it. A photo becomes a grid of brightness values. A review becomes a count of its words. **Semi-structured data** has features of both.' },
      { worked: { title: 'Worked example: giving structure to a review', setup: 'A customer writes: "Ordered the oak table on 3 May, arrived 19 May. Lovely wood but one leg was scratched." Turn it into a row that Ines can analyse.',
        steps: [
          'Choose the columns that matter: product, days to deliver, positive words, negative words',
          'Product: oak table',
          'Days to deliver: `19 − 3 = 16`',
          'Positive words: 1 ("lovely"). Negative words: 1 ("scratched")',
          'The row is: oak table, 16, 1, 1'
        ],
        answer: 'One sentence of free text is now a structured row. Do this for 50,000 reviews and Ines can chart average delivery time by month, something no single review could show.' } },
      { p: 'Notice what was lost. The row does not record that only one leg was damaged or how the customer felt overall. Turning unstructured data into numbers always needs choices, and those choices shape the answer.' },
      { tip: 'Ask: "Could I paste it into a spreadsheet and sort it straight away?" If yes, it is structured. Data from business processes is usually structured; data from individuals is usually unstructured.' },
      { trap: 'Unstructured does not mean poor quality, and structured does not mean correct. A neat table can be full of errors, and a clear photo can be perfectly reliable.' },
      { key: 'Structured data sits in rows and columns, unstructured data has no set form and must be converted before modelling, and semi-structured data lies between.' }
    ] },

    { id: 'quality', h: 'What can go wrong with big data', los: [1], blocks: [
      { p: 'More data feels safer, but a million wrong answers are not better than ten right ones. Before using a data set, Ines asks three questions. Is its **quality** good? Is there **enough** of it? Is it **appropriate**, meaning suited to the question?' },
      { h3: 'Selection bias: the wrong people in the sample' },
      { p: '**Selection bias** means that the way the data was gathered leaves out or over-weights part of the group you care about. Making the sample larger does not cure it. If the method favours one group, a bigger sample gives a more precise wrong answer.' },
      { worked: { title: 'Worked example: a card panel that is too young', setup: 'Ines buys payment records from an app used mostly by younger shoppers. In the app’s data, 80% of Marlow shoppers are under 35, but in reality only 30% of its customers are. Spending by under-35s grew 12%. Spending by everyone else fell 2%. The two groups spend similar amounts per head. What growth does the raw data show, and what is a better estimate?',
        steps: [
          'Raw data, using the app’s mix: `0.80 × 12% + 0.20 × (−2%) = 9.6% − 0.4% = **9.2%**`',
          'Corrected, using Marlow’s true mix: `0.30 × 12% + 0.70 × (−2%) = 3.6% − 1.4% = **2.2%**`'
        ],
        answer: 'The raw figure of 9.2% is more than four times the reweighted figure of 2.2%. Nothing in the records was false. The sample simply was not a small copy of Marlow’s customers.' } },
      { h3: 'Missing data and outliers' },
      { p: 'Real data has gaps: a camera fails, a person skips a question. It also has **outliers**, values far from the rest. An outlier may be a typing error or a true and important event, so it needs checking, not automatic deletion.' },
      { worked: { title: 'Worked example: one bad number', setup: 'A counter at the door of a Marlow shop gives these visitor numbers for six days: 410, 395, 4,050, 405, (blank), 390. The other days are near 400. The shop’s own log shows that day 3 was really 405 and that an extra zero slipped in. How much does it matter?',
        steps: [
          'Average of the five recorded values as received: `(410 + 395 + 4,050 + 405 + 390) ÷ 5 = 5,650 ÷ 5 = **1,130**`',
          'After correcting day 3: `(410 + 395 + 405 + 405 + 390) ÷ 5 = 2,005 ÷ 5 = **401**`',
          'The blank on day 5 must not be counted as zero. Leave it out, or fill it with a sensible estimate and record that you did',
          'The median, the middle value when the raw figures are sorted (390, 395, 405, 410, 4,050), is 405, so it hardly notices the error'
        ],
        answer: 'One extra zero almost tripled the average. The fix came from a second source, the shop’s log, not from a guess.' } },
      { h3: 'Other traps in the data' },
      { list: [
        '**Too short a history.** A new sensor may have only two years of data, with no recession in it. The model cannot learn what it has never seen.',
        '**Changing meaning.** If the payment app doubles its users, recorded spending doubles as well, although shoppers did nothing new.',
        '**Look-ahead bias.** Using figures in a test before they were truly available, such as year-end accounts on 31 December when they were published in March.',
        '**Survivorship bias.** Keeping only the companies that still exist, so failures vanish from the history and results look too good.',
        '**Data snooping.** Searching the same data again and again until something looks good by luck. We measure this one in the section on fitting.'
      ] },
      { p: 'These biases are taught with sampling and testing in Estimation and Hypothesis Testing. The new point is scale: with big, messy, unstructured data the checks are harder, and much of an analyst’s time goes on them.' },
      { trap: 'A larger sample reduces random sampling error. It does nothing for selection bias. An option that says "the bias can be removed by collecting more data the same way" is wrong.' },
      { key: 'Check that data is of good quality, sufficient and appropriate; size cannot repair a biased sample, a gap or a wrong value.' }
    ] },

    { id: 'processing', h: 'Data processing: capture, curation, storage, search and transfer', los: [2], blocks: [
      { p: 'Data scientists use five named methods to look after data between its source and the analyst. A library is a good picture: books are acquired, checked and catalogued, shelved, looked up, and lent out.' },
      { fig: { type: 'flow', title: 'Five steps from raw data to a usable answer', steps: [['Capture', 'Collect it and put it in a usable format'], ['Curation', 'Clean it and check its quality'], ['Storage', 'Record, archive and access it'], ['Search', 'Find the part you need'], ['Transfer', 'Move it to the tool or person that uses it']] } },
      { list: [
        '**Capture** means collecting the data and changing it into a form that the analysis can work with. Speed matters here. A **low-latency** system passes on large amounts of data with very little delay, which automated trading needs. High-latency systems are fine where real-time access is not required.',
        '**Curation** means cleaning: going through the data to find errors, and correcting or allowing for wrong and missing values where possible. Its purpose is good quality and accuracy.',
        '**Storage** covers where and how data is kept so that it can be reached later, including the design of the **database** that holds it. The choice depends on whether the data is structured and on how quickly it must be reached.',
        '**Search** is how you query data. A **query** is a request such as "all Marlow payments over $500 in May". Huge data sets need special programs to find one item among billions.',
        '**Transfer** is the movement of data from where it starts or is kept to the tool that analyses it, for example a direct feed of prices from an exchange.'
      ] },
      { eg: 'Ines’s card data arrives overnight as a file (capture). A program removes duplicates and flags blank amounts (curation). The clean rows go into a database (storage). She asks for Marlow’s weekly totals (search), and they flow into her charting tool (transfer).' },
      { h3: 'Low latency and who needs it' },
      { p: 'A trading program that reacts to price changes may need answers in a tiny fraction of a second, so its systems are built for low latency, at high cost. Ines is forecasting a quarter. A one-day delay costs her nothing, so a cheaper, higher-latency service is the sensible choice.' },
      { h3: 'The tools: languages and databases' },
      { p: 'You do not need to write code for the exam, but you should know what the common tools are for.' },
      { table: { caption: 'Common tools and what they are known for', head: ['Tool', 'Kind', 'Known for'], rows: [
        ['Python', 'Programming language', 'Free, open source, easy to learn, widely used in finance and machine learning'],
        ['R', 'Programming language', 'Free, open source, built for statistical analysis'],
        ['Java', 'Programming language', 'Runs on many kinds of computer; popular for internet applications'],
        ['C and C++', 'Programming languages', 'Great control and speed; used where low latency matters'],
        ['Excel VBA', 'Programming language', 'Automates tasks in spreadsheets, a bridge between spreadsheets and full programming'],
        ['SQL', 'Database language', 'Structured data held in linked tables, usually on a server'],
        ['SQLite', 'Database', 'Structured data stored inside the program itself; common in phone apps'],
        ['NoSQL', 'Family of databases', 'Data that does not fit neatly into rows and columns, such as text and images']
      ] } },
      { tip: 'NoSQL is for data that will not sit neatly in rows and columns; SQL and SQLite are for structured data in tables.' },
      { trap: 'Capture and curation are easy to swap in a question. Collecting and formatting is capture. Cleaning, checking and dealing with missing values is curation. Moving data to the analysis tool is transfer, not capture.' },
      { key: 'Data is captured, curated for quality, stored, searched and transferred; how fast each step must be depends on the use.' }
    ] },

    { id: 'visualisation', h: 'Choosing a way to show the data', los: [2], blocks: [
      { p: 'A table of a million rows tells a person nothing. **Data visualisation** means summarising data in a picture so that a pattern can be seen at a glance. It is used twice: early on, to explore the data and spot errors, and at the end, to explain the result to others.' },
      { p: 'Start with the question you want answered, then pick the picture.' },
      { table: { caption: 'Match the picture to the question', head: ['Question', 'Good choice', 'Example at Harbourline'], rows: [
        ['How did it change over time?', 'Line chart', 'Marlow’s weekly card sales'],
        ['Which is bigger?', 'Bar chart', 'Sales by region'],
        ['Do two variables move together?', 'Scatter plot', 'Car park counts against sales growth'],
        ['Where are the high and low spots in a grid?', 'Heat map, with colour for size', 'Correlations between 30 shares'],
        ['How do parts make up a whole with layers?', 'Tree map or tree diagram', 'Portfolio by sector, then by company'],
        ['Which words come up most?', 'Tag cloud (word cloud)', 'Words in customer reviews'],
        ['How do ideas branch from a theme?', 'Mind map', 'Reasons given for complaints'],
        ['Who is connected to whom?', 'Network graph', 'Marlow’s suppliers and their other customers']
      ] } },
      { p: 'Structured data suits the familiar forms: tables, charts and trend lines. Unstructured data needs others. In a **tag cloud**, each word is drawn in a size that reflects how often it appears. A **mind map** goes a step further and shows how the ideas relate to one another.' },
      { eg: 'In a tag cloud of Marlow’s reviews, "delivery" is the largest word and "late" is almost as large. Ines has not read a single review yet, but she already knows where to look first.' },
      { p: 'Data with many variables is harder to draw. Adding colour, size, movement or a third dimension can show more than two variables at once, but each addition makes the picture harder to read. A three-dimensional chart is worth it only if the extra dimension carries real information.' },
      { h3: 'Honest pictures' },
      { p: 'A chart can mislead without a single false number. Suppose Marlow’s sales were $100m last year and $104m this year. Drawn with an axis that starts at $98m, the second bar is three times as tall as the first (`(104 − 98) ÷ (100 − 98) = 3`). The true increase is 4%. Bars should start at zero, and titles should say what is measured, over what period and from which source.' },
      { trap: 'A tag cloud shows how often a word appears, not whether it is good or bad news. "Growth" may be large because everyone is complaining that there is none.' },
      { key: 'Choose the picture by the question: lines for time, bars for size, scatter for relationships, heat maps for grids, tag clouds for word frequency, network graphs for links.' }
    ] },

    { id: 'ai-ml', h: 'Artificial intelligence and machine learning', los: [3], blocks: [
      { p: 'Imagine teaching a child to recognise a dog. You could write down rules: four legs, fur, a tail. The child would then call a cat a dog. Or you could point at fifty dogs and fifty cats and say which is which. The child soon gets it right without being able to state the rule. Those are the two roads to artificial intelligence.' },
      { def: ['Artificial intelligence (AI)', 'Computer systems that do tasks which once needed human intelligence, such as recognising, reasoning or deciding, as well as a person can or better.'] },
      { h3: 'The first road: rules written by people' },
      { p: 'An early form of AI was the **expert system**. It copies the knowledge of specialists as a long list of "if this, then that" rules. For example: if a payment is over $5,000, and it is made abroad, and the card has never been used abroad, then block it. Such rules are clear and easy to check, but people must think of every case in advance.' },
      { h3: 'The second road: learning from examples' },
      { def: ['Machine learning (ML)', 'Techniques by which a computer learns patterns from large amounts of data and uses them to predict or decide. Unlike much of classical statistics, they do not start by assuming a probability distribution for the data.'] },
      { p: 'The working motto is "find the pattern, apply the pattern". Nobody tells the program the rule. It is given data and a goal, such as making the smallest possible prediction error, and an **algorithm**, which is a set of step-by-step instructions, adjusts the model until the goal is met as well as it can be.' },
      { table: { caption: 'Three ways to get from data to an answer', head: ['', 'Expert system', 'Classical statistics', 'Machine learning'], rows: [
        ['Who sets the rule?', 'A human expert', 'A human picks the form, data sets the numbers', 'The algorithm finds much of the rule itself'],
        ['Assumptions', 'The expert is right', 'Often a distribution, such as the normal', 'Few about the distribution'],
        ['Data needed', 'Little', 'Moderate', 'Usually a great deal'],
        ['Easy to explain?', 'Yes', 'Usually', 'Often not']
      ] } },
      { p: 'Simple linear regression, from the previous chapter, is a useful bridge. There the analyst decided that the relationship was a straight line, and the data gave the slope and intercept. When a computer fits such a line in order to predict new cases, the same method counts as a simple form of machine learning.' },
      { h3: 'What it needs and where it struggles' },
      { list: [
        '**A lot of data.** ML needs enough cases to learn from and more to be tested on. Quarterly figures for one company are far too few.',
        '**Clean data.** A model copies the errors and biases in its examples.',
        '**Human judgement.** People choose the question, the data and the method, and decide whether a result makes sense.',
        '**Patience with opacity.** Some models are a **black box**: they give an answer that cannot be easily explained, so users may not know why a share was rated a sell.'
      ] },
      { fig: { type: 'flow', title: 'From the widest idea to the narrowest', steps: [['Artificial intelligence', 'Any system doing tasks that needed human intelligence, including expert systems'], ['Machine learning', 'The part of AI that learns patterns from data'], ['Deep learning', 'The part of ML that uses neural networks with many layers']] } },
      { trap: 'Expert systems are AI but not machine learning, because the rules come from people and do not improve from data. Also, "ML makes no assumptions" goes too far: it avoids assumptions about the probability distribution, but it still assumes that past patterns will hold.' },
      { key: 'AI is any system doing work that needed human intelligence; machine learning is the branch that learns its patterns from data and does not have its rules written by hand.' }
    ] },

    { id: 'learning-types', h: 'Supervised, unsupervised and deep learning', los: [3], blocks: [
      { p: 'Machine learning methods are grouped by the kind of examples they learn from. The key word is **label**. A label is the known right answer attached to an example, such as "this loan was repaid" or "this share returned 7%".' },
      { h3: 'Supervised learning: the answers are given' },
      { p: 'In **supervised learning**, the computer learns the relationship between inputs and outputs from labelled data. It sees many past cases with their answers, then predicts the answer for new cases. The inputs are often called **features** and the output is called the **target**.' },
      { list: [
        '**Regression** is the name when the target is a number on a scale, such as next month’s sales growth.',
        '**Classification** is the name when the target is a category, such as default or no default, or beat, meet or miss the forecast.'
      ] },
      { eg: 'A language student with an answer book is learning under supervision: try the exercise, look up the answer, correct yourself, repeat.' },
      { h3: 'Unsupervised learning: no answers, only structure' },
      { p: 'In **unsupervised learning**, the data has no labels. The computer is given only the data and is asked to describe its structure. The most common task is **clustering**, which puts similar items into groups that nobody defined beforehand. Another is **dimension reduction**, which squeezes many overlapping variables into a few that keep most of the information.' },
      { worked: { title: 'Worked example: six shares with no labels', setup: 'Harbourline has two facts about each of six shares and no sector names. What groups does the data suggest?',
        steps: [
          'Sales growth and dividend yield: A 18% and 0.2%; B 2% and 4.8%; C 20% and 0.0%; D 3% and 5.2%; E 16% and 0.4%; F 1% and 4.4%',
          'A, C and E lie close together: high growth, almost no dividend. B, D and F lie close together: low growth, high dividend',
          'Centre of the first group: growth `(18 + 20 + 16) ÷ 3 = 18`, yield `(0.2 + 0.0 + 0.4) ÷ 3 = 0.2`',
          'Centre of the second group: growth `(2 + 3 + 1) ÷ 3 = 2`, yield `(4.8 + 5.2 + 4.4) ÷ 3 = 4.8`',
          'Any new share can now be placed in the group whose centre it is nearer to'
        ],
        answer: 'Two natural groups appear. The computer did not know the words "growth share" or "income share"; a person looks at the groups and gives them a meaning.' } },
      { p: 'This is useful for building a portfolio. Company labels such as "technology" or "retail" may hide the fact that two shares behave alike. Grouping by actual behaviour can give a better spread of risk.' },
      { fig: { type: 'sides', title: 'With an answer book, or without one', left: ['Supervised', ['Data has labels', 'Learns to predict a known target', 'Regression: how much?', 'Classification: which group, from a known list?']], right: ['Unsupervised', ['Data has no labels', 'Learns the structure of the data', 'Clustering: which items are alike?', 'Dimension reduction: can fewer variables do?']] } },
      { h3: 'Deep learning: many layers' },
      { p: 'A **neural network** is a model loosely inspired by the brain. It is made of simple units joined together. Each unit takes in numbers, weighs them, and passes a result forward. Training means adjusting those weights until the final output is good.' },
      { p: '**Deep learning** uses neural networks with many layers between input and output. The early layers pick out simple patterns and the later ones combine them into complex ones. It can use supervised or unsupervised learning, and it is strong at tasks such as recognising images, speech and text, where the patterns are far from a straight line.' },
      { eg: 'To count cars in a satellite photo, the first layers may respond to edges, the next to corners and rectangles, and the last to whole cars. Nobody wrote a rule describing a car from above.' },
      { p: 'The price is a need for very large amounts of data and computing power, and an answer that is hard to explain. A fourth style, reinforcement learning, in which a program learns by trial, error and reward, is taught with the individual algorithms at Level II.' },
      { trap: 'Classification and clustering both produce groups. If the groups are known in advance and past cases are labelled, it is classification, which is supervised. If the groups emerge from the data, it is clustering, which is unsupervised.' },
      { key: 'Labels mean supervised learning, no labels means unsupervised learning, and many-layered neural networks mean deep learning, which can be either.' }
    ] },

    { id: 'fitting', h: 'Training, validation and testing; overfitting and underfitting', los: [4], blocks: [
      { p: 'A student who memorises last year’s exam paper can score 100% on it and still fail this year’s. The real test is a paper the student has not seen. A model is judged in the same way, so the data is split into three parts, each used for one job.' },
      { table: { caption: 'Three data sets, three jobs', head: ['Data set', 'Its job', 'Student comparison'], rows: [
        ['Training', 'The algorithm finds the relationship between inputs and outputs', 'Textbook exercises with answers'],
        ['Validation', 'The relationship found is checked and the model is tuned; competing versions are compared', 'Practice papers'],
        ['Test', 'The final model’s ability to predict well on new data is measured, once', 'The real exam']
      ] } },
      { p: 'For example, with 1,000 cases a common kind of split is 60%, 20% and 20%, giving 600 for training, 200 for validation and 200 for the test. There is no fixed rule for the shares. What matters is that the test data plays no part in building the model. With data in time order, the test set should come from the latest period.' },
      { h3: 'Two ways to fail' },
      { list: [
        '**Overfitting** happens when a model learns the training data too precisely. It treats **noise**, meaning random ups and downs, as if it were a true pattern. It looks excellent on training data and predicts poorly on new data. The model is too complex.',
        '**Underfitting** happens when a model is too simple. It treats true patterns as if they were noise, so it misses the relationship and does badly even on the training data.'
      ] },
      { eg: 'Think of a tailor. A one-size cloak hides the shape of everybody: underfitted. A suit cut so closely that it copies the wallet in your pocket fits only at that moment: overfitted. A good suit follows your build and ignores the wallet.' },
      { h3: 'Overfitting with real numbers' },
      { p: 'Ines has five past quarters for shops like Marlow. For each she knows the growth in car park visits, `x`, and the sales growth later reported, `y`, both in per cent: (1, 3), (2, 4), (3, 8), (4, 9) and (5, 11). She tries three models.' },
      { list: [
        '**Model A, too simple:** ignore visits and always predict the average of `y`, which is `(3 + 4 + 8 + 9 + 11) ÷ 5 = 7`.',
        '**Model B, a straight line:** the least-squares line is `y = 0.7 + 2.1x`, found as in the chapter on simple linear regression.',
        '**Model C, too complex:** a curve that bends as often as it must to pass exactly through all five points.'
      ] },
      { fig: { type: 'line', title: 'Three models fitted to the same five training points', x: 'Growth in car park visits (%)', y: 'Sales growth (%)', xTicks: [1, 2, 3, 4, 5], series: [
        { name: 'C: exact curve', pts: [[1, 3], [1.2, 2.34], [1.4, 2.24], [1.6, 2.57], [1.8, 3.19], [2, 4], [2.2, 4.9], [2.4, 5.8], [2.6, 6.65], [2.8, 7.39], [3, 8], [3.2, 8.46], [3.4, 8.76], [3.6, 8.93], [3.8, 8.99], [4, 9], [4.2, 9.02], [4.4, 9.12], [4.6, 9.41], [4.8, 9.99], [5, 11]] },
        { name: 'B: straight line', pts: [[1, 2.8], [5, 11.2]] },
        { name: 'A: always 7', pts: [[1, 7], [5, 7]], dash: true }
      ], marks: [{ x: 1, y: 3, label: '' }, { x: 2, y: 4, label: '' }, { x: 3, y: 8, label: '' }, { x: 4, y: 9, label: '' }, { x: 5, y: 11, label: '' }], note: 'The five marked points are the training data. The exact curve touches all of them, but its bends come from chance.' } },
      { p: 'To score them we use the **mean squared error (MSE)**: take each prediction error, square it, and average the squares. Zero is perfect, and squaring makes big misses count heavily.' },
      { formula: 'MSE = (Σ (Actual − Predicted)^2) ÷ n', name: 'Mean squared error', vars: [['Actual', 'the value that really occurred'], ['Predicted', 'the value the model gave'], ['n', 'number of observations']], where: 'Add up the squared errors first, then divide the total by `n`.' },
      { worked: { title: 'Worked example: training error', setup: 'Score each model on the five points it was built from.',
        steps: [
          'Model A errors: `3 − 7 = −4`, `4 − 7 = −3`, `8 − 7 = 1`, `9 − 7 = 2`, `11 − 7 = 4`',
          'Model A MSE: `(16 + 9 + 1 + 4 + 16) ÷ 5 = 46 ÷ 5 = **9.20**`',
          'Model B predictions from `0.7 + 2.1x`: 2.8, 4.9, 7.0, 9.1, 11.2, so the errors are 0.2, −0.9, 1.0, −0.1 and −0.2',
          'Model B MSE: `(0.04 + 0.81 + 1.00 + 0.01 + 0.04) ÷ 5 = 1.90 ÷ 5 = **0.38**`',
          'Model C passes through every point, so every error is 0 and its MSE is **0.00**'
        ],
        answer: 'On training data Model C looks perfect. If Ines stopped here, she would choose it.' } },
      { worked: { title: 'Worked example: error on new data', setup: 'Four new shops, not used in the fitting, give these pairs: (2, 5.5), (3, 6), (4, 10) and (5, 10). Score the models again.',
        steps: [
          'Model A still predicts 7: errors −1.5, −1, 3, 3. MSE: `(2.25 + 1 + 9 + 9) ÷ 4 = 21.25 ÷ 4 = **5.31**`',
          'Model B predicts 4.9, 7.0, 9.1, 11.2: errors 0.6, −1.0, 0.9, −1.2. MSE: `(0.36 + 1.00 + 0.81 + 1.44) ÷ 4 = 3.61 ÷ 4 = **0.90**`',
          'Model C repeats the values it memorised, 4, 8, 9, 11: errors 1.5, −2, 1, −1. MSE: `(2.25 + 4 + 1 + 1) ÷ 4 = 8.25 ÷ 4 = **2.06**`'
        ],
        answer: 'The straight line wins on new data. Model C went from perfect to more than twice the error of the line, because the exact heights of its bends were luck.' } },
      { table: { caption: 'How to read the two errors together', head: ['Model', 'Training MSE', 'New data MSE', 'Diagnosis'], rows: [
        ['A: always 7', '9.20', '5.31', 'Underfitted: poor on both'],
        ['B: straight line', '0.38', '0.90', 'Good fit: low on both, small gap'],
        ['C: exact curve', '0.00', '2.06', 'Overfitted: tiny in training, much worse on new data']
      ] } },
      { p: 'It gets worse outside the range already seen. For a visit growth of 6%, the line gives `0.7 + 2.1 × 6 = 13.3`. The exact curve, continued one step further, shoots up to 28. Nothing in the data supports sales growth of 28%.' },
      { p: 'Because Ines used the four new shops to choose between models, they served as her **validation** set. To report how good the line really is, she needs a further set that has played no part at all: the **test** set.' },
      { h3: 'Data snooping: the same trap in another form' },
      { p: 'Trying many ideas on one data set is a hidden way to overfit. A test at the 5% significance level gives a false alarm 5% of the time. If Harbourline tests 200 useless trading signals, about `200 × 0.05 = 10` will look significant by pure luck.' },
      { p: 'Even with 20 independent useless signals, the chance that at least one looks good is `1 − 0.95^20 = 64.2%`. So ask how many ideas were tried, not only how good the winner looks.' },
      { h3: 'Guarding against overfitting' },
      { list: [
        '**Hold back data** and judge the model only on data it has not seen.',
        '**Prefer the simpler model** when two perform about as well.',
        '**Use more and better training data**, so that chance patterns matter less.',
        '**Ask for a reason.** A pattern with a sensible economic story is more likely to last.'
      ] },
      { trap: 'Learn the two sentences the right way round. Overfitting treats noise as true parameters. Underfitting treats true parameters as noise. Also, a very low training error is not proof of a good model; it can be the warning sign.' },
      { key: 'Train on one set, tune on a second, test once on a third; overfitting is great in training and poor on new data, while underfitting is poor on both.' }
    ] },

    { id: 'text', h: 'Text analytics and natural language processing', los: [5], blocks: [
      { p: 'A large part of what investors want to know is written or spoken: annual reports, news, analyst notes, speeches by central bankers. A person can read a few of these a day. A program can read thousands and never gets tired, though it understands far less.' },
      { def: ['Text analytics', 'Using computer programs to pull meaning out of large, unstructured collections of written or spoken words, such as filings, earnings calls, emails and social media posts.'] },
      { def: ['Natural language processing (NLP)', 'The branch of artificial intelligence, drawing on linguistics (the study of language), that builds programs able to process and interpret human language.'] },
      { p: 'Text analytics is the goal of getting information out of text. NLP is the set of language techniques that makes it possible. Typical NLP jobs are translation, speech recognition, text mining, **sentiment analysis** (is the tone positive or negative?) and **topic analysis** (what is it about?).' },
      { h3: 'Uses in finance' },
      { list: [
        '**Tone of company calls.** Is management more cautious than last quarter?',
        '**Analyst reports.** Changes in wording may come before a change in the official rating. An analyst may sound worried for weeks before moving from buy to hold.',
        '**Central bank statements.** The choice of words may hint at the direction of interest rates.',
        '**News and social media.** A sudden burst of posts can be an early sign of a product fault or a change in mood.',
        '**Compliance.** Scanning staff messages for signs of misconduct, or long documents for clauses that matter.'
      ] },
      { h3: 'A simple sentiment count' },
      { p: 'The simplest method uses a **lexicon**, a list of words already marked as positive or negative. Count each kind and combine them into one score.' },
      { formula: 'Sentiment score = (P − N) ÷ (P + N)', name: 'Net sentiment score', vars: [['P', 'number of positive words'], ['N', 'number of negative words']], where: 'The score runs from −1 (only negative words) to +1 (only positive words). Zero means the two are balanced. This is one common version; other versions divide by all the words in the text.' },
      { worked: { title: 'Worked example: scoring Marlow’s call', setup: 'Marlow’s chief executive says: "Demand was strong and margins improved. We saw healthy growth in kitchens, although freight delays hurt deliveries and one supplier remains weak. We are confident about spring." Last quarter’s call had 9 positive and 3 negative words.',
        steps: [
          'Positive words: strong, improved, healthy, growth, confident, so `P = 5`',
          'Negative words: delays, hurt, weak, so `N = 3`',
          'This quarter: `(5 − 3) ÷ (5 + 3) = 2 ÷ 8 = **0.25**`',
          'Last quarter: `(9 − 3) ÷ (9 + 3) = 6 ÷ 12 = **0.50**`',
          'Change in tone: `0.25 − 0.50 = −0.25`'
        ],
        answer: 'The tone is still positive but clearly less so than three months ago. The change is usually more telling than the level, because managers tend to sound positive every time.' } },
      { h3: 'Why word counting misleads' },
      { list: [
        '**Negation.** "Margins did not improve" contains the good word "improve".',
        '**Meaning depends on the field.** In everyday English "liability" sounds bad. On a balance sheet it is a neutral term. A lexicon for finance is needed.',
        '**Sarcasm and context.** "Great, another late delivery" is not praise.',
        '**Speakers adapt.** Once managers know that programs score their words, they may choose the words to suit.'
      ] },
      { p: 'Newer methods learn from many examples how words work together, so they handle "did not improve" far better than a simple count. How text is cleaned, split and turned into a table of numbers is taught step by step at Level II.' },
      { trap: 'NLP covers spoken as well as written language, since speech can be turned into text. And sentiment measures tone, not truth: a cheerful call can come before a bad quarter.' },
      { key: 'Text analytics turns words into data and NLP supplies the language techniques; a sentiment score is a rough gauge of tone, best read as a change over time.' }
    ] },

    { id: 'generative-ai', h: 'Generative artificial intelligence: uses and limits', los: [5], blocks: [
      { p: 'The models so far mostly sort, score or predict. **Generative AI** creates new content, such as text, pictures, computer code or summaries, in answer to a request written in ordinary language. The request is called a **prompt**.' },
      { def: ['Large language model (LLM)', 'A deep learning model trained on a very large body of text. It produces text by repeatedly choosing a likely next piece of a word or sentence, given everything that came before.'] },
      { p: 'That definition explains both the strength and the weakness. The model has seen so much language that its answers are fluent and often useful. But it is built to give a plausible continuation, not to look up a fact. Fluent and true are different things.' },
      { h3: 'Where it helps' },
      { list: [
        '**Summarising** a 200-page filing or a long call into a page.',
        '**Extracting** items, such as every debt repayment date, from a stack of contracts.',
        '**Drafting** a first version of a client letter, a report section or a piece of computer code.',
        '**Answering questions** about a set of documents, with the passage it used shown for checking.'
      ] },
      { h3: 'Where it can hurt' },
      { list: [
        '**Hallucination.** The model may state something false with full confidence, such as an invented figure or a source that does not exist.',
        '**Out-of-date knowledge.** Unless it is connected to current sources, it knows only what was in its training data.',
        '**Weak or uneven arithmetic.** It may set out a calculation neatly and still get it wrong.',
        '**Confidentiality.** Text typed into a public service may be stored or seen by others, so client or company secrets must not go there.',
        '**Ownership and bias.** Its output may echo protected work or unfair patterns from its training data.',
        '**Look-ahead in tests.** If its training text covers the years you are testing, it may already "know" what happened next.'
      ] },
      { eg: 'Treat it like a quick, well-read intern on the first day. The draft arrives in seconds and reads well. You would still check every number and every source before a client saw it, and your name goes on the report.' },
      { p: 'Ines asks an approved in-house tool to summarise Marlow’s last four annual reports. The summary says that the company closed 14 shops. She opens the report at the page cited and finds that it opened 14 and closed 4. The tool saved her a day of reading; the check saved her from a bad recommendation.' },
      { p: 'The sound pattern is always the same: use an approved tool, keep private information out of public ones, ask for sources, verify the facts against the original, and keep a human responsible for the final decision.' },
      { trap: 'Do not describe generative AI as a search engine or a database. It generates likely text. An answer that says its output "can be relied on without checking because it was trained on more data" is wrong.' },
      { key: 'Generative AI is quick at drafting, summarising and extracting, but it can be confidently wrong, so its output must be checked and a person stays responsible.' }
    ] },

    { id: 'investing', h: 'Uses in research, portfolio management and advice', los: [6], blocks: [
      { p: 'Now we put the tools to work. A useful way to remember the uses is to follow an investment from idea to portfolio to client.' },
      { h3: 'Research and security selection' },
      { p: 'Data science helps an analyst forecast sales and earnings with fresher information, screen thousands of companies quickly, and pick out signs of trouble such as unusual accounting entries. It can also search for new factors that explain returns.' },
      { worked: { title: 'Worked example: Ines’s estimate for Marlow', setup: 'Growth in car park visits, corrected for sampling, is 2%. Use the straight line `y = 0.7 + 2.1x` from the section on fitting. Other analysts expect sales growth of 7%.',
        steps: [
          'Predicted growth: `0.7 + 2.1 × 2 = 4.9%`',
          'Gap to other analysts: `4.9% − 7% = −2.1` percentage points',
          'Second source: the reweighted card data showed growth of 2.2%, which is also below 7%',
          'Third source: the tone of the last call fell from 0.50 to 0.25'
        ],
        answer: 'Three separate sources point the same way: sales may disappoint. It is evidence, not proof. The line was fitted to only five points, so Ines treats 4.9% as a rough guide and says so in her note.' } },
      { p: 'Agreement between independent sources is worth more than one impressive model. If the sources disagreed, that would be a finding too: something about the data or the business is not yet understood.' },
      { h3: 'Building and running portfolios' },
      { list: [
        '**Grouping holdings** by how they behave, using clustering, to spread risk better.',
        '**Weighing many inputs** at once, including non-linear links, when deciding how much of each asset to hold.',
        '**Monitoring** thousands of positions for news, unusual moves or breaches of client limits.',
        '**Testing** a strategy on many simulated futures, as taught in Simulation of Financial Asset Prices and Returns.'
      ] },
      { h3: 'Robo-advisers' },
      { p: 'A **robo-adviser** is an online service that uses algorithms to build and manage a portfolio with little human contact. The client fills in a digital questionnaire about goals, time horizon, income and attitude to risk. The program recommends a mix, usually of low-cost funds, then **rebalances** it: when prices move the mix away from the plan, it sells a little of what has grown and buys what has lagged.' },
      { list: [
        '**Fully automated** services have no human adviser in the process. They suit people with simple needs and smaller sums.',
        '**Adviser-assisted** services add a person, often by phone or video, who can discuss plans and handle more complex cases.'
      ] },
      { p: 'The benefits are lower cost, a low minimum investment, easy access and consistent treatment. The limits are just as testable. A questionnaire may miss an illness, a family business or a change of heart. In a sharp market fall there may be no one to talk to, and the reasons for a recommendation may not be clear. A robo-adviser is normally subject to the same duties of care to clients as a human adviser.' },
      { trap: 'Robo-advice does not mean stock picking by a super-intelligent machine. Most services follow fairly conservative, rule-based plans with low-cost index funds. The innovation is in delivery and cost.' },
      { key: 'In research and portfolio work, data science gives fresher forecasts, wider screening and automatic upkeep; robo-advisers offer this to individuals cheaply, but with less room for complex needs.' }
    ] },

    { id: 'trading-risk', h: 'Uses in trading and risk management', los: [6], blocks: [
      { h3: 'Algorithmic trading' },
      { p: 'Imagine selling 500 crates of tomatoes in a small market. Put them all out at once and the price collapses. Sell a few each hour and buyers hardly notice. Large investors have the same problem with shares, and they use programs to solve it.' },
      { def: ['Algorithmic trading', 'Trading in which a computer program places the orders, following rules that people set beforehand. The rules may cover price, size, timing and the choice of market.'] },
      { p: 'A common use is to slice a large order into small pieces so that it does not move the price or reveal the plan. One simple rule is to trade a fixed share of the volume that the market itself is trading.' },
      { worked: { title: 'Worked example: hiding a large order', setup: 'Harbourline wants to sell 115,000 Marlow shares today without being more than 10% of trading. From past data the desk expects these hourly volumes: 300,000, 150,000, 100,000, 100,000, 150,000 and 350,000 shares.',
        steps: [
          'Expected volume for the day: `300,000 + 150,000 + 100,000 + 100,000 + 150,000 + 350,000 = 1,150,000`',
          'Ten per cent of it: `0.10 × 1,150,000 = 115,000`, so the whole order just fits',
          'Hourly slices at 10%: 30,000, 15,000, 10,000, 10,000, 15,000 and 35,000',
          'Check the total: `30,000 + 15,000 + 10,000 + 10,000 + 15,000 + 35,000 = 115,000`'
        ],
        answer: 'The program sells more when the market is busy, near the open and the close, and less at midday. In real use it adjusts as true volume appears.' } },
      { fig: { type: 'bars', title: 'The order follows the market’s own rhythm', unit: 'shares', items: [['Hour 1', 30000, 'market 300,000'], ['Hour 2', 15000, 'market 150,000'], ['Hour 3', 10000, 'market 100,000'], ['Hour 4', 10000, 'market 100,000'], ['Hour 5', 15000, 'market 150,000'], ['Hour 6', 35000, 'market 350,000']] } },
      { p: 'The benefits are speed of execution, lower trading costs, anonymity, and the ability to search many trading venues for the best price. Execution programs can also change tactics during the day as they see how the market responds.' },
      { p: '**High-frequency trading** is one special form. It uses very fast systems and low-latency data to trade in tiny fractions of a second, earning small amounts many times. Speed itself is the edge, so these firms spend heavily on it.' },
      { p: 'There are dangers too. A faulty program can send thousands of wrong orders before a person reacts, and many similar programs acting together can make a price move sharper. Firms use limits, constant monitoring and an off switch.' },
      { trap: 'All high-frequency trading is algorithmic, but not all algorithmic trading is high-frequency. A pension fund’s day-long sell order run by a program is algorithmic trading and not at all fast.' },
      { h3: 'Risk management' },
      { p: 'Risk managers must measure many exposures quickly, and often must report them to regulators. Data science helps in several ways.' },
      { list: [
        '**Watching in real time.** Combining data from many systems to show where risk is building up while there is still time to act.',
        '**Stress tests and scenarios.** Running large numbers of "what if" cases, such as a rate rise together with a fall in house prices. This needs a great deal of computing power.',
        '**Early warnings.** Using news, payment patterns or supply chain data to spot weakening borrowers before the accounts show it.',
        '**Fraud and error checks.** Learning what normal transactions look like and flagging the odd ones.',
        '**Data quality.** Using ML to find doubtful values in the data that feeds the risk reports themselves.'
      ] },
      { p: 'Rare events are the hard part. The losses that matter most happen seldom, so there are few examples to learn from, and a high score can mean nothing.' },
      { worked: { title: 'Worked example: 97% accurate and useless', setup: 'Of 1,000 small loans, 30 default. A lazy model simply says "no default" every time. How accurate is it?',
        steps: [
          'It is right for every loan that is repaid: `1,000 − 30 = 970`',
          'Accuracy: `970 ÷ 1,000 = **97%**`',
          'Defaults it caught: 0 out of 30'
        ],
        answer: 'The score sounds excellent and the model is worthless for its purpose. Always ask how it did on the cases that matter. Better measures for this are taught at Level II.' } },
      { key: 'Algorithms slice orders and seek good prices by preset rules, and risk teams use data science for real-time watching, stress tests and early warnings; rare events and faulty programs remain the weak points.' }
    ] },

    { id: 'ethics', h: 'Ethics, privacy and governance', los: [7], blocks: [
      { p: 'That data can be collected does not mean it may be used. And that a model gives an answer does not mean it should be followed. This last section covers the questions to settle before the data is bought and after the model is built.' },
      { h3: 'Before you use the data' },
      { list: [
        '**Is it legal to have?** Copying a website’s content by program, called **web scraping**, may break the site’s terms or the law. Buying from a vendor does not remove the duty to ask how the data was gathered.',
        '**Does it invade privacy?** Location trails, health details and payment records can point to a person even when names are removed, because the pattern itself is unique. Many places have strict laws, such as the European Union’s General Data Protection Regulation.',
        '**Was there consent?** People may have agreed to one use, such as navigation, and not to having the data sold to investors.',
        '**Is it material nonpublic information?** If a data set reveals facts that would move the price and that the public could not obtain, trading on it can be illegal.'
      ] },
      { p: 'The last point is subtle. Combining public information and nonpublic information that is not material into an original conclusion is legitimate, and is known as the mosaic approach. But a supplier’s employee selling Marlow’s unpublished sales file is a different matter altogether. The chapter on Standard II, Integrity of Capital Markets, draws this line.' },
      { worked: { title: 'Worked example: three offers in Ines’s inbox', setup: 'Three vendors offer data on Marlow. Which can she use?',
        steps: [
          'Vendor 1 sells car park counts made from satellite pictures that any customer may buy. Nobody is identified. With a check of the licence, this is normally acceptable',
          'Vendor 2 sells phone location trails, with names removed but home addresses easy to work out. This raises a serious privacy problem. She stops and asks the compliance team',
          'Vendor 3 has "someone inside" who sends the shops’ daily sales before they are published. This looks material and nonpublic, and is a breach of the insider’s duty. She refuses it, does not trade and reports it to compliance'
        ],
        answer: 'The most accurate source of the three is the one she must not touch. Usefulness is never the test of whether data may be used.' } },
      { h3: 'Fairness: models copy the past' },
      { p: 'A model trained on past decisions learns the unfairness in them. If a lender once turned down good applicants from certain districts, a model trained on its records may do the same, even with no field for race or income group, because the postcode stands in for it. Removing a sensitive column is not enough; the results must be tested for fairness.' },
      { h3: 'Governance: who is answerable?' },
      { p: '**Governance** means the rules, roles and checks that keep data and models under control. The aim is that somebody always knows what a model does, why it is used and when to stop using it.' },
      { table: { caption: 'What good governance looks like', head: ['Area', 'Good practice'], rows: [
        ['Ownership', 'A named person is responsible for each data set and each model'],
        ['Documentation', 'Sources, cleaning steps, assumptions and limits are written down'],
        ['Independent review', 'Someone other than the builder checks the model before use'],
        ['Explainability', 'The firm can give the main reasons for a decision, above all one that affects a client'],
        ['Monitoring', 'Results are watched, because a pattern that worked can stop working'],
        ['Security and access', 'Data is protected, used only by those who need it, and deleted when no longer needed'],
        ['Human oversight', 'A person can question, override or switch off the system']
      ] } },
      { h3: 'What the Code and Standards expect' },
      { p: 'Using a model does not pass responsibility to the machine. Under Standard V(A), Diligence and Reasonable Basis, an analyst needs an adequate basis for a recommendation, which means understanding the assumptions and limits of any model relied on.' },
      { p: 'Under Standard V(B), Communication with Clients and Prospective Clients, important limitations and risks must be disclosed. Under Standard III(E), Preservation of Confidentiality, client information stays private.' },
      { eg: 'If a satellite navigation system tells you to drive into a river, you are still the driver. "The model said so" is no defence with a client, an employer or a regulator.' },
      { p: 'So Ines writes in her note where each data set came from, how the card sample was reweighted, that the line rests on five observations, and that the estimate may be wrong. A reader can then judge the evidence, which is the whole point of doing it properly.' },
      { trap: 'Taking names off a data set does not always make it anonymous, and buying data from a reputable vendor does not transfer responsibility to the vendor. Watch for options that claim either.' },
      { key: 'Ask whether data may be used before asking whether it is useful, test models for fairness, and keep a named person accountable for every model’s decision.' }
    ] }
  ],
  recap: [
    'Fintech is technology-driven change in financial services and products; data science combines computing, statistics and subject knowledge to extract information from data.',
    'Big data is defined by volume, velocity and variety, with veracity (reliability) the fourth V that matters when you infer or predict.',
    'Traditional data comes from markets, companies and governments; alternative data comes from individuals, business processes and sensors.',
    'Structured data fits rows and columns; unstructured data such as text and images must be converted before most models can use it.',
    'A larger sample does not cure selection bias, and outliers and missing values must be checked, not ignored.',
    'The five processing methods are capture, curation, storage, search and transfer; curation is the cleaning and quality step.',
    'Choose a visual by the question it must answer: heat maps for grids, tag clouds for word frequency, network graphs for connections.',
    'Machine learning finds patterns from data without assuming a probability distribution; expert systems are AI that follows rules written by people.',
    'Supervised learning uses labelled data (regression and classification); unsupervised learning finds structure without labels (clustering and dimension reduction); deep learning uses many-layered neural networks.',
    'Training data builds the model, validation data tunes it, and test data measures the final model on cases it has never seen.',
    'Overfitting treats noise as a true pattern and fails on new data; underfitting treats a true pattern as noise and fails everywhere.',
    'Text analytics and NLP turn words into data; a sentiment score measures tone, not truth.',
    'Generative AI produces fluent new content that can be false, so facts must be checked and private data kept out of public tools.',
    'Applications include forecasting, robo-advice, order slicing, real-time risk watching and stress tests, always with a person accountable for the outcome.'
  ],
  formulas: [
    ['Mean squared error', 'MSE = (Σ (Actual − Predicted)^2) ÷ n'],
    ['Net sentiment score', 'Sentiment score = (P − N) ÷ (P + N)']
  ],
  glossary: [
    ['Fintech', 'New technology that changes how financial products and services are designed and delivered.'],
    ['Data science', 'The use of computing, statistics and subject knowledge to extract information from data.'],
    ['Big data', 'Very large, fast and varied data from traditional and non-traditional sources.'],
    ['Veracity', 'How credible and reliable a data source is.'],
    ['Latency', 'The delay between an event and the moment its data can be used.'],
    ['Alternative data', 'Data from non-traditional sources: individuals, business processes and sensors.'],
    ['Corporate exhaust', 'Data a company produces as a by-product of its normal operations.'],
    ['Internet of Things', 'The network of physical devices with sensors and software that collect and share data.'],
    ['Unstructured data', 'Data with no set arrangement, such as text, images, sound and video.'],
    ['Selection bias', 'Distortion because the way data was gathered over- or under-represents part of the group of interest.'],
    ['Curation', 'Ensuring data quality and accuracy by detecting and correcting errors and gaps.'],
    ['Tag cloud', 'A picture in which words appear larger the more often they occur in a text.'],
    ['Artificial intelligence', 'Computer systems that perform tasks which used to need human intelligence.'],
    ['Expert system', 'An early form of AI that applies if-then rules written by human specialists.'],
    ['Machine learning', 'Techniques that learn patterns from data and apply them to new cases.'],
    ['Supervised learning', 'Learning from labelled examples in order to predict a known kind of output.'],
    ['Unsupervised learning', 'Finding structure in data that has no labels.'],
    ['Deep learning', 'Machine learning with neural networks that have many layers.'],
    ['Overfitting', 'Learning the training data so closely that noise is treated as a true pattern.'],
    ['Underfitting', 'Using a model so simple that true patterns are treated as noise.'],
    ['Black box', 'A model whose results cannot easily be explained.'],
    ['Natural language processing', 'Programs that analyse and interpret human language.'],
    ['Generative AI', 'AI that creates new content such as text, images or code in answer to a prompt.'],
    ['Robo-adviser', 'An online service that uses algorithms to build and manage portfolios with little human contact.'],
    ['Algorithmic trading', 'Trading in which a program places orders by rules that people set beforehand.']
  ],
  checks: [
    ['500e6*40/1e9*250', '5,000'],
    ['500e6*40/1e9*250/1000', '5'],
    ['500e6*40', '20,000,000,000'],
    ['19-3', '16'],
    ['12 - 0.2*(12+2)', '9.2'],
    ['12 - 0.7*(12+2)', '2.2'],
    ['410+395+4050+405+390', '5,650'],
    ['(410+395+4050+405+390)/5', '1,130'],
    ['(410+395+405+405+390)/5', '401'],
    ['[410,395,4050,405,390].sort((a,b)=>a-b)[2]', '405'],
    ['(104-98)/(100-98)', '3'],
    ['(104/100-1)*100', '4'],
    ['(18+20+16)/3', '18'],
    ['(0.2+0+0.4)/3', '0.2'],
    ['(4.8+5.2+4.4)/3', '4.8'],
    ['[3,4,8,9,11].reduce((a,b)=>a+b)/5', '7'],
    ['(()=>{const x=[1,2,3,4,5],y=[3,4,8,9,11];let a=0,b=0;x.forEach((v,i)=>{a+=(v-3)*(y[i]-7);b+=(v-3)**2});return a/b})()', '2.1'],
    ['7-2.1*3', '0.7'],
    ['[3,4,8,9,11].reduce((s,v)=>s+(v-7)**2,0)/5', '9.20'],
    ['[3,4,8,9,11].reduce((s,v,i)=>s+(v-0.7-2.1*(i+1))**2,0)/5', '0.38'],
    ['[5.5,6,10,10].reduce((s,v)=>s+(v-7)**2,0)/4', '5.31'],
    ['[5.5,6,10,10].reduce((s,v,i)=>s+(v-0.7-2.1*(i+2))**2,0)/4', '0.90'],
    ['[5.5,6,10,10].reduce((s,v,i)=>s+(v-[4,8,9,11][i])**2,0)/4', '2.06'],
    ['0.7+2.1*6', '13.3'],
    ['5*11-10*9+10*8-5*4+3', '28'],
    ['200*0.05', '10'],
    ['(1-Math.pow(0.95,20))*100', '64.2'],
    ['(5-3)/8', '0.25'],
    ['(9-3)/12', '0.50'],
    ['0.7+2.1*2', '4.9'],
    ['0.7+2.1*2-7', '−2.1'],
    ['300000+150000+100000+100000+150000+350000', '1,150,000'],
    ['0.1*1150000', '115,000'],
    ['(1000-30)/1000*100', '97']
  ]
});
