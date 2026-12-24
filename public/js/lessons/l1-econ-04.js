/* Level I Economics, Learning Module 4: Monetary Policy.
   Original teaching text written for this site. */
LESSON('r1-econ-04', {
  minutes: 90,
  why: 'One interest rate, set by a small committee, moves mortgage payments, share prices, exchange rates and the price of bread. This chapter explains who sets that rate, what they are trying to achieve, how a change travels from a meeting room to the whole economy, and why it sometimes fails to arrive. You will use it whenever you read a bond market, value a company or judge a currency.',
  before: ['r1-econ-02', 'r1-econ-03'],
  outcomes: [
    'Describe the roles a central bank plays and the objectives it is given',
    'Describe the tools of monetary policy and trace how a policy change is transmitted to spending and prices',
    'Explain how monetary policy relates to economic growth, inflation, interest rates and exchange rates',
    'Describe the qualities that make a central bank effective, and contrast inflation targeting, interest rate targeting and exchange rate targeting',
    'Decide whether monetary policy is expansionary or contractionary, and describe the limits on what it can do',
    'Explain how monetary policy and fiscal policy interact'
  ],
  sections: [
    { id: 'roles', h: 'What a central bank is and what it does', los: [0], blocks: [
      { p: 'Look at a banknote. It is a piece of paper that costs very little to print, yet a shop will hand over a week of groceries for a few of them. It works because everyone trusts that the next person will accept it too, and that it will buy nearly as much next month as it does today. The institution charged with protecting that trust is the **central bank**.' },
      { def: ['Central bank', 'The public institution that issues a country’s money, acts as banker to the commercial banks and usually to the government, and runs monetary policy.'] },
      { p: '**Monetary policy** means the central bank’s actions to influence the quantity of money and credit in the economy, and the interest rate at which they are available. It is different from **fiscal policy**, which is the government’s use of taxes and spending, covered in the chapter before this one. The quick test is who acts: the central bank for monetary, the government and parliament for fiscal.' },
      { p: 'Today’s central banks grew up gradually. Sweden’s Riksbank dates from 1668 and the Bank of England from 1694; the US Federal Reserve was created only in 1913. Over time most came to hold the same set of jobs.' },
      { table: { caption: 'The usual roles of a central bank', head: ['Role', 'What it means in practice'], rows: [
        ['Monopoly supplier of currency', 'Only the central bank issues legal tender: notes that must by law be accepted for debts'],
        ['Banker to the government and to the banks', 'Holds the government’s account and the deposits that commercial banks keep with it'],
        ['Lender of last resort', 'Lends to a sound bank that has run short of cash when nobody else will'],
        ['Supervisor of the payments system', 'Makes sure large payments between banks settle safely every day'],
        ['Regulator and supervisor of banks', 'Checks that banks hold enough capital and cash; in some countries a separate body does this'],
        ['Holder of gold and foreign currency reserves', 'Manages the nation’s stock of foreign assets'],
        ['Conductor of monetary policy', 'Sets the policy rate and controls the supply of central bank money']
      ] } },
      { h3: 'Legal tender backed by trust' },
      { p: 'Notes were once a claim on gold: you could, in principle, take one to the bank and swap it for metal. Modern money is **fiat money**: it is not convertible into gold or anything else. It has value because the state declares it legal tender and because people expect its supply to be kept under control. That is why a central bank that prints carelessly can destroy its own product.' },
      { h3: 'Lender of last resort' },
      { p: 'A bank takes deposits that customers can withdraw today and lends the money out for years. If every depositor wants cash at the same time, even a healthy bank cannot pay, because its loans cannot be called in overnight. A run on one bank can frighten the customers of the next. Since the central bank creates the currency, it can never run out of it, so it can lend against good assets and stop the panic.' },
      { eg: 'Think of a cinema that has sold 300 tickets and can refund them all, but only has cash for 20 refunds in the till. If one rumour sends everyone to the desk, the cinema looks bankrupt though it is not. A neighbour who can bring unlimited cash in five minutes ends the queue, often just by being known to exist.' },
      { trap: 'Lender of last resort is a role that supports banks which are short of cash. It is not a promise to rescue every badly run bank, and it is not lending to households or companies.' },
      { tip: 'Questions on roles often plant one that belongs to the government. Collecting taxes, deciding public spending and setting the tax rate are never central bank roles.' },
      { key: 'A central bank issues the currency, is banker to the government and the banks, lends as a last resort, usually oversees payments and often banks, and conducts monetary policy.' }
    ] },

    { id: 'objectives', h: 'Objectives: why price stability comes first', los: [0], blocks: [
      { p: 'Ask what a central bank is for and you will hear several answers: low inflation, full employment, steady growth, a stable currency, safe banks. The law that sets up each central bank lists its own goals. Across almost all of them one goal is shared and usually comes first: **price stability**.' },
      { def: ['Inflation', 'A sustained rise in the general level of prices, so that each unit of money buys less than before. It is measured by the yearly percentage change in a price index such as the consumer price index (CPI).'] },
      { def: ['Price stability', 'Inflation that is low, steady and predictable enough that people can ignore it when they make decisions. In practice many central banks aim for about 2% a year.'] },
      { p: 'Other goals often written into the mandate are maximum sustainable employment, growth close to the economy’s potential, a stable financial system, a stable exchange rate and moderate long-term interest rates.' },
      { table: { caption: 'How mandates can differ', head: ['Type of mandate', 'What it says', 'Example'], rows: [
        ['Single or ranked goal', 'Price stability first; support other goals only if that is safe', 'European Central Bank, Bank of England'],
        ['Dual mandate', 'Stable prices and maximum employment side by side', 'US Federal Reserve'],
        ['Exchange rate goal', 'Keep the currency at a set value against another', 'Hong Kong, Denmark']
      ] } },
      { p: 'Goals can conflict. If oil prices jump, inflation rises while output falls. Raising rates helps the first and hurts the second. Many economists answer that, over long periods, the conflict fades: stable prices are the best thing a central bank can contribute to growth and jobs. We will see why when we meet long-run neutrality.' },
      { p: 'Why aim for about 2% and not 0%? There are three common reasons. Price indexes tend to overstate true inflation a little, because they are slow to reflect better quality and new products. A little inflation lets some real wages fall without anyone’s pay being cut in money terms. And a gap above zero keeps the economy away from **deflation**, a sustained fall in the general price level, where interest rate policy works badly.' },
      { eg: 'A sensible driver on a mountain road does not steer along the very edge. A 2% target is the metre of tarmac between the wheels and the drop on the deflation side.' },
      { trap: 'Do not confuse the roles of a central bank with its objectives. "Lender of last resort" and "supplier of currency" are roles, things it does. "Price stability" and "full employment" are objectives, results it aims for.' },
      { key: 'Mandates vary, but the objective shared by nearly all central banks is price stability: low, steady, predictable inflation, usually around 2%.' }
    ] },

    { id: 'inflation-costs', h: 'The costs of inflation, expected and unexpected', los: [0, 2], blocks: [
      { p: 'If all prices, wages and debts rose by exactly 5% on the same morning, nobody would be richer or poorer. So why is inflation bad? The answer depends on whether people saw it coming. **Expected inflation** is the rate people have already built into wages, loans and contracts. **Unexpected inflation** is the difference between what happens and what they had built in.' },
      { h3: 'Costs even when inflation is fully expected' },
      { list: [
        '**Menu costs.** Firms must keep changing price lists, labels, websites and contracts. The name comes from restaurants reprinting menus.',
        '**Shoe leather costs.** Cash loses value, so people hold less of it and make more trips and transfers to keep money in interest-bearing accounts. The worn-out shoes stand for wasted time and effort.'
      ] },
      { p: 'At 2% these are tiny. At very high inflation they become serious: shops reprice daily, and workers rush to spend their pay on the day they receive it.' },
      { h3: 'Extra costs when inflation is a surprise' },
      { list: [
        '**Unfair transfers of wealth.** If inflation is higher than expected, borrowers gain and lenders lose, because the debt is repaid in money that buys less. If inflation is lower than expected, lenders gain and borrowers lose.',
        '**Higher risk premiums.** If inflation is hard to predict, lenders demand extra interest to cover the risk. That raises the cost of borrowing for everyone and discourages investment.',
        '**Muddled price signals.** When all prices are jumping, a shopkeeper cannot tell whether a higher price for chairs means people want more chairs or just that money is worth less. Firms make too much or too little, and the business cycle becomes rougher.'
      ] },
      { formula: 'Real return = (1 + i) ÷ (1 + π) − 1; Real return ≈ i − π', name: 'Real return on a loan', vars: [['i', 'nominal interest rate: the rate stated in money terms'], ['π', 'inflation rate over the same period']], where: 'A **nominal** amount is counted in money. A **real** amount is adjusted for what that money can buy. The second version is the quick approximation.' },
      { worked: { title: 'Worked example: who pays for an inflation surprise?', setup: 'We follow one invented country through this chapter: Velmora, whose currency is the velm. Northgate Bank lends 100,000 velms for one year at 6%. Both sides expect inflation of 2%. Inflation turns out to be 5%.',
        steps: [
          'Real return expected, exact: `1.06 ÷ 1.02 − 1 = 0.0392 = **3.92%**`, or about `6% − 2% = 4%`',
          'Real return earned, exact: `1.06 ÷ 1.05 − 1 = 0.0095 = **0.95%**`, or about `6% − 5% = 1%`',
          'The bank is repaid 106,000 velms as agreed, but each velm buys less than it had planned for'
        ],
        answer: 'About 3 percentage points of real return moved from the lender to the borrower. Nobody broke the contract; the surprise in inflation did it.' } },
      { p: 'Wages work the same way. Suppose workers accept a 3% rise expecting 2% inflation, a real gain of about 1%. If inflation is 5%, their real pay changes by about `3% − 5% = −2%`. The employer gains at their expense, and next year’s wage talks begin angrily, with a higher number on the table.' },
      { trap: 'Read "higher than expected" with care. The words "inflation was high" are not enough to say that borrowers gained. If 8% was expected and built into the loan rate, and 8% happened, there is no transfer. Only the unexpected part moves wealth.' },
      { tip: 'Memory hook: surprise inflation is a gift to whoever owes a fixed amount of money. That includes governments with large debts, a point that returns when we discuss independence.' },
      { key: 'Expected inflation costs menus and shoe leather; unexpected inflation also shifts wealth from lenders to borrowers, adds risk premiums and muddles price signals.' }
    ] },

    { id: 'money-creation', h: 'How banks create money, in brief', los: [1], blocks: [
      { p: 'Before the tools make sense you need one surprising fact: most money is not printed by the central bank. It is created by ordinary banks when they lend. Most of the money you use is a number in a bank account, not a note.' },
      { def: ['Reserves', 'Cash that commercial banks hold, mainly as deposits in their own accounts at the central bank. Banks use reserves to pay one another.'] },
      { def: ['Monetary base', 'Currency in circulation plus bank reserves. This is the part of money that the central bank creates directly. It is also called central bank money or high-powered money.'] },
      { p: 'Under **fractional reserve banking**, a bank keeps only a fraction of its deposits as reserves and lends the rest. When a loan is spent, the money lands in someone’s account at some bank, and that bank can lend most of it again. The deposits add up to many times the reserves that started the chain.' },
      { worked: { title: 'Worked example: 1,000 of new reserves becomes 10,000 of deposits', setup: 'Banks in Velmora must hold 10% of deposits as reserves. The central bank buys a bond from a citizen for 1,000 velms, and the citizen deposits the money at Northgate Bank. Assume that banks lend everything they are allowed to and that every loan is spent and redeposited in full.',
        steps: [
          'Round 1: deposits rise by 1,000. Northgate keeps `10% × 1,000 = 100` and lends `1,000 − 100 = 900`',
          'Round 2: the 900 is spent and deposited in another bank, which keeps 90 and lends `900 − 90 = 810`',
          'Round 3: 810 is deposited; 81 is kept and `810 − 81 = 729` is lent. The amounts shrink by 10% every round',
          'Total deposits: `1,000 + 900 + 810 + 729 + ... = 1,000 ÷ 0.10 = **10,000**`',
          'Of that, `10,000 − 1,000 = 9,000` is money that banks created by lending'
        ],
        answer: 'The chain stops when the whole 1,000 of reserves is tied up as required reserves, because `10% × 10,000 = 1,000`.' } },
      { fig: { type: 'line', title: 'Total deposits after each round of lending, starting from 1,000', x: 'Round of depositing and lending', y: 'Total deposits', series: [{ name: 'Total deposits', pts: [[1, 1000], [2, 1900], [3, 2710], [5, 4095], [10, 6513], [15, 7941], [20, 8784], [30, 9576], [40, 9852]] }], xTicks: [1, 10, 20, 30, 40], note: 'The total climbs quickly at first, then levels off just below its limit of 10,000.' } },
      { formula: 'Money multiplier = 1 ÷ Reserve requirement', name: 'Money multiplier', vars: [['Reserve requirement', 'share of deposits banks must hold as reserves, as a decimal']], where: 'The largest possible change in deposits is the change in reserves times the multiplier.' },
      { worked: { title: 'Worked example: changing the reserve requirement', setup: 'Find the multiplier when the requirement is 10%, 12.5% and 20%, and the most deposits that 1,000 of reserves can support.',
        steps: [
          'At 10%: `1 ÷ 0.10 = 10`, so up to `1,000 × 10 = 10,000`',
          'At 12.5%: `1 ÷ 0.125 = 8`, so up to `1,000 × 8 = 8,000`',
          'At 20%: `1 ÷ 0.20 = 5`, so up to `1,000 × 5 = 5,000`'
        ],
        answer: 'A higher reserve requirement means a smaller multiplier and less money from the same reserves.' } },
      { p: 'The formula gives a ceiling, not a forecast. The chain leaks whenever people keep some cash at home, or banks choose to hold more reserves than they must because good borrowers are scarce or they are nervous. If Velmora’s banks hold 15% in total against a requirement of 10%, the multiplier falls to `1 ÷ 0.15 = 6.67`. After the 2008 financial crisis central banks in several countries created enormous amounts of reserves while bank lending hardly grew.' },
      { trap: 'Two different questions use the same numbers. "Total deposits" from a new 1,000 at 10% is 10,000. "Additional money created by lending" is 9,000, because the first 1,000 was not created by lending.' },
      { key: 'Banks create money by lending; at most, new reserves support deposits of reserves ÷ reserve requirement, and in practice less.' }
    ] },

    { id: 'policy-rate', h: 'Tool 1: the policy rate and the lending and deposit facilities', los: [1], blocks: [
      { p: 'The tool you hear about in the news is the **policy rate**, also called the official interest rate. It is the rate at which the central bank deals with commercial banks for very short periods, or the very short market rate it aims at. Everything else in the economy is priced from it: banks add a margin and pass it on.' },
      { p: 'The rate has a different name in each place: the target for the federal funds rate in the United States, Bank Rate in the United Kingdom, the repo rate in India, and the refinancing and deposit rates in the euro area. For the exam, treat them all as "the policy rate".' },
      { h3: 'How a repo delivers the policy rate' },
      { p: 'Central banks often lend through a **repurchase agreement**, or repo. The central bank buys government bonds from a commercial bank today, and the bank agrees to buy them back at a slightly higher price a few days later. In substance it is a short loan with the bonds as security, and the difference between the two prices is the interest.' },
      { worked: { title: 'Worked example: a one-week repo at the policy rate', setup: 'The Central Bank of Velmora buys bonds from Northgate Bank for 800 million velms and will sell them back in 7 days. The policy rate is 4.50% a year, on a 365-day year.',
        steps: [
          'Interest for a full year: `800,000,000 × 0.045 = 36,000,000`',
          'Interest for 7 days: `36,000,000 × 7 ÷ 365 = 690,411`',
          'Repurchase price: `800,000,000 + 690,411 = **800,690,411**`'
        ],
        answer: 'Northgate has the use of 800 million for a week and pays 690,411 velms for it. If the policy rate rises, so does that cost, and Northgate charges its own borrowers more.' } },
      { p: 'If a central bank raises the rate on its repos, banks find it dearer to fund themselves. They become less keen to lend and charge more when they do. If the rate falls, the opposite happens. The repo rate that the central bank uses is therefore both a price and a signal.' },
      { h3: 'Standing facilities: a ceiling and a floor' },
      { p: 'A **standing facility** is a service that is open to banks every day, at a rate fixed by the central bank, whenever they choose to use it. There are normally two, and together they form a corridor that keeps the overnight market rate near the policy rate.' },
      { list: [
        '**Lending facility.** A bank that is short of reserves at the end of the day can always borrow, at a rate a little above the policy rate. No bank will pay another bank more than this, so it is a ceiling. In the United States this is the discount window and the rate is the discount rate.',
        '**Deposit facility.** A bank with spare reserves can always leave them at the central bank and earn a rate a little below the policy rate. No bank will lend to another for less than this, so it is a floor.'
      ] },
      { fig: { type: 'bars', title: 'Velmora’s interest rate corridor', unit: '%', dp: 2, items: [['Lending facility (ceiling)', 5.00, 'borrow from the central bank'], ['Policy rate (target)', 4.50, 'where the market rate should sit'], ['Deposit facility (floor)', 4.00, 'park spare cash']], note: 'The overnight rate between banks should stay between 4.00% and 5.00%.' } },
      { eg: 'A fruit market sits between two shops. One will sell you any number of apples at 5; the other will buy any number at 4. However wild the bargaining at the stalls, nobody will pay more than 5 or accept less than 4.' },
      { trap: 'Raising the policy rate does not force banks to raise their loan rates by the same amount on the same day. It changes their cost of funds. How much and how fast they pass on depends on competition, and this pass-through is part of transmission.' },
      { key: 'The policy rate sets the price of very short-term central bank money, often through repos, and standing lending and deposit facilities hold the market rate in a corridor around it.' }
    ] },

    { id: 'omo-reserves', h: 'Tools 2 and 3: open market operations and reserve requirements', los: [1], blocks: [
      { p: 'Announcing a rate is not enough; the market has to trade there. Overnight rates are the price of reserves, and a price depends on supply. **Open market operations** are how the central bank adjusts that supply.' },
      { def: ['Open market operations (OMO)', 'The central bank’s purchases and sales of government bonds from and to commercial banks or designated dealers, to add or remove reserves.'] },
      { p: 'Follow one purchase. The central bank buys 500 million velms of government bonds from Northgate Bank. Northgate hands over bonds, and the central bank adds 500 million to Northgate’s reserve account. That money did not exist before: the central bank created it. Northgate now holds more reserves than it needs, so it can lend. With a 10% requirement, the most deposits the whole system could add is `500 ÷ 0.10 = 5,000` million.' },
      { table: { caption: 'Which way does each open market operation push?', head: ['Central bank action', 'Bank reserves', 'Money and lending', 'Short-term rates', 'Stance'], rows: [
        ['Buys bonds', 'Rise', 'Expand', 'Fall', 'Expansionary'],
        ['Sells bonds', 'Fall', 'Contract', 'Rise', 'Contractionary']
      ] } },
      { tip: 'Follow the cash, not the bonds. When the central bank buys, it pays cash into the banking system, so there is more money. When it sells, cash leaves the system and money shrinks.' },
      { p: 'OMOs are the everyday tool. They are quick, can be any size, can be reversed the next day, and are done at the central bank’s own initiative. Many countries’ operations are repos, which reverse themselves after a few days.' },
      { h3: 'Reserve requirements' },
      { p: 'The third tool is the **reserve requirement**: the minimum share of deposits that banks must hold as reserves. Raise it and banks have less to lend, the multiplier falls and money contracts. Lower it and the reverse happens. The last section’s numbers show the force of this: moving from 10% to 12.5% cuts the ceiling on deposits from 10,000 to 8,000, a fall of 20%.' },
      { p: 'That force is why the tool is used sparingly in developed economies. A change upsets every bank’s plans at once. The United States cut its requirement to zero in 2020, and the United Kingdom has no compulsory requirement of this kind. It remains an active tool in several emerging economies, including China and India.' },
      { table: { caption: 'The three traditional tools side by side', head: ['Tool', 'To expand', 'To contract', 'How often used'], rows: [
        ['Policy rate', 'Cut the rate', 'Raise the rate', 'At scheduled meetings'],
        ['Open market operations', 'Buy government bonds', 'Sell government bonds', 'Daily or weekly'],
        ['Reserve requirement', 'Lower it', 'Raise it', 'Rarely in developed economies']
      ] } },
      { trap: 'The government issuing new bonds to pay for spending is fiscal borrowing. It is not an open market operation. In an OMO the central bank trades bonds that already exist.' },
      { key: 'Buying bonds adds reserves and expands money, selling removes them and contracts money; raising the reserve requirement contracts money, lowering it expands money.' }
    ] },

    { id: 'transmission', h: 'The transmission mechanism: from one rate to all prices', los: [1, 2], blocks: [
      { p: 'The central bank changes the cost of money overnight between banks. You never borrow at that rate. So how does it change the price of a haircut? The chain of cause and effect is called the **monetary transmission mechanism**.' },
      { def: ['Monetary transmission mechanism', 'The process by which a change in the policy rate spreads through the economy and finally affects the rate of increase in prices.'] },
      { p: 'Imagine that inflation in Velmora is too high and the central bank raises the policy rate from 4.50% to 5.25%, an increase of 0.75 percentage points. Four things begin at about the same time.' },
      { fig: { type: 'flow', title: 'How a rate rise travels to inflation', steps: [
        ['Policy rate rises', 'From 4.50% to 5.25%'],
        ['Four channels move together', 'Bank lending rates up; asset prices down; expectations and confidence down; currency up'],
        ['Total demand weakens', 'Households and firms spend less at home; exports fall and imports rise'],
        ['Domestic price pressure eases', 'Firms with spare capacity raise prices and wages more slowly'],
        ['Inflation falls', 'Helped by cheaper imports, thanks to the stronger currency']
      ], note: 'A rate cut runs through the same boxes with every arrow reversed.' } },
      { h3: 'Channel 1: bank lending rates' },
      { p: 'Banks pay more for funds, so they raise rates on overdrafts, mortgages and company loans. Borrowers have less to spend, savers have more reason to save, and some projects no longer pay.' },
      { worked: { title: 'Worked example: a household and a company feel the rate rise', setup: 'A family owes 240,000 velms on a 25-year mortgage with monthly payments, and the rate moves from 5.50% to 6.25%. Tarn Furniture is thinking of buying a machine for 1,000,000 that would save 140,000 a year for 10 years, and its cost of finance moves from 6% to 7%.',
        steps: [
          'Mortgage at 5.50%, calculator inputs: N is 300 months, I/Y is `5.50 ÷ 12`, PV is 240,000 and FV is 0. Compute PMT: 1,473.81 a month',
          'Mortgage at 6.25%: change I/Y to `6.25 ÷ 12` and compute PMT again: 1,583.21 a month',
          'Extra cost: `1,583.21 − 1,473.81 = 109.40` a month, or about 1,313 a year that the family cannot spend elsewhere',
          'Machine at 6%: N is 10, I/Y is 6, PMT is 140,000, FV is 0. The present value of the savings is 1,030,412. Net of the price: `1,030,412 − 1,000,000 = 30,412`, so buy',
          'Machine at 7%: the present value of the savings is 983,301. Net: `983,301 − 1,000,000 = −16,699`, so do not buy'
        ],
        answer: 'Nothing about the family’s income or the machine changed. The higher rate alone removed household spending and one investment project.' } },
      { h3: 'Channel 2: asset prices' },
      { p: 'The value of a share, a bond or a house is the present value of what it will pay. Raise the discount rate and the value falls. An asset that pays 50 a year for ever is worth `50 ÷ 0.05 = 1,000` when investors require 5%, and `50 ÷ 0.06 = 833` when they require 6%.' },
      { p: 'People who see their savings and houses fall in value feel poorer and spend less. This is the **wealth effect**. Firms also find it dearer to raise money by issuing shares, and borrowers have less collateral (assets pledged as security for a loan) to offer.' },
      { h3: 'Channel 3: expectations and confidence' },
      { p: 'Rate changes carry a message. A rise says "we expect trouble with inflation and we will act". People may expect slower growth, less secure jobs and lower profits, so they hold back from spending. They may also expect lower inflation, and so ask for smaller pay rises. If markets think more rises will follow, longer-term interest rates move straight away, before the next meeting.' },
      { h3: 'Channel 4: the exchange rate' },
      { p: 'Higher interest rates attract money from abroad, because deposits and bonds in velms now pay more. Foreign investors must buy velms first, so the currency strengthens, or **appreciates**. This hits inflation in two ways.' },
      { worked: { title: 'Worked example: a stronger currency at work', setup: 'One velm was worth 0.50 US dollars. After the rate rise it is worth 0.55. Tarn Furniture exports a chair priced at 120 velms. Velmora also imports a lamp that costs 40 dollars.',
        steps: [
          'Export price to an American buyer before: `120 × 0.50 = 60` dollars. After: `120 × 0.55 = 66` dollars. The chair is 10% dearer abroad, so fewer are sold and demand in Velmora weakens',
          'Import cost in velms before: `40 ÷ 0.50 = 80`. After: `40 ÷ 0.55 = 72.73`. The lamp is about 9% cheaper, which lowers measured inflation directly'
        ],
        answer: 'The first effect works through demand and takes time. The second lowers prices in the shops as soon as cheaper stock arrives.' } },
      { p: 'The channels work together, and all reduce **total demand**: spending by households, firms, government and foreigners on the country’s output. When demand runs below what the economy can comfortably produce, firms discount and wage growth cools. Inflation falls last. The whole chain is slow: the main effect on output is often said to take about a year and the effect on inflation about two, with wide uncertainty.' },
      { trap: 'Know the direction of every link. A rate rise makes the domestic currency appreciate (not depreciate), bond and share prices fall (not rise), exports fall and imports rise. A question will usually offer three chains with a single link reversed.' },
      { key: 'A higher policy rate works through bank lending rates, asset prices, expectations and the exchange rate; all four cut demand, and the stronger currency also cuts import prices.' }
    ] },

    { id: 'relationships', h: 'Money, growth, inflation, interest rates and exchange rates', los: [2], blocks: [
      { p: 'If creating money and cutting rates raises spending, why not do it for ever and become rich? Because output is limited by real things: people, skills, machines and technology. More money does not create more carpenters. This section separates what monetary policy can do for a year or two from what it does in the long run.' },
      { h3: 'Money and prices in the long run' },
      { formula: 'M × V = P × Y', name: 'Quantity equation of exchange', vars: [['M', 'quantity of money'], ['V', 'velocity: how many times a year each unit of money is spent'], ['P', 'average price level'], ['Y', 'real output']], where: 'Both sides are total spending in money terms. In growth rates: money growth + velocity growth ≈ inflation + real output growth.' },
      { p: 'The equation is true by definition. The **quantity theory of money** turns it into a prediction by adding two claims: velocity is fairly stable, and real output depends on real things, not on money. If so, faster growth in money ends up as faster inflation.' },
      { worked: { title: 'Worked example: money growth into inflation', setup: 'Velmora’s money supply grows 6% a year. Real output grows 2.5% and velocity does not change. What inflation results?',
        steps: [
          'Approximation: `π ≈ 6% − 2.5% = **3.5%**`',
          'Exact: `1.06 ÷ 1.025 − 1 = 0.0341 = 3.41%`'
        ],
        answer: 'If the central bank wants inflation of 2%, money growth of 6% is too fast. Something near 4.5% would fit.' } },
      { def: ['Money neutrality', 'The view that, in the long run, a change in the money supply affects only prices and other money values, and leaves real output and real interest rates unchanged.'] },
      { h3: 'Interest rates and expected inflation' },
      { p: 'A lender who wants a real 2% and expects prices to rise 3.5% will ask for about 5.5%. This link between nominal rates and expected inflation is the **Fisher effect**.' },
      { formula: 'i ≈ r + π_e', name: 'Fisher effect', vars: [['i', 'nominal interest rate'], ['r', 'real interest rate'], ['π_e', 'expected inflation']], where: 'Expected inflation, not past inflation, goes into the rate agreed today. If inflation is uncertain, lenders add a risk premium as well.' },
      { p: 'This produces a result that puzzles many candidates. Easy money lowers short-term interest rates today, but if it goes on too long, people expect more inflation and nominal rates rise. Countries that keep money loose for many years tend to end up with high interest rates, not low ones.' },
      { eg: 'Pressing the accelerator makes the car go faster at once. Keep it down for ever and you do not get endless speed, only a hot engine. Money moves output for a while; in the end it only heats up prices.' },
      { h3: 'Four relationships on one page' },
      { table: { caption: 'Effects of an expansionary policy (a rate cut or money growth)', head: ['Variable', 'Short run (about one to two years)', 'Long run'], rows: [
        ['Real growth', 'Rises, especially if there is spare capacity', 'Back to its potential rate; no lasting gain'],
        ['Inflation', 'Rises little at first, then builds', 'Higher if money keeps growing faster'],
        ['Interest rates', 'Short-term rates fall', 'Nominal rates higher if expected inflation is higher; real rate unchanged'],
        ['Exchange rate', 'Currency tends to depreciate as capital leaves for better yields', 'Weaker, in line with higher prices than abroad']
      ] } },
      { p: 'For a contractionary policy, reverse the entries. A famous episode is the United States around 1980. Inflation had passed 13%, and the Federal Reserve under Paul Volcker pushed its policy rate close to 20%. A deep recession followed, and by 1983 inflation was near 3%. The cost in output was temporary; the lower inflation lasted.' },
      { trap: '"In the long run" and "in the short run" change the answer. A central bank can affect real growth in the short run. In the long run it can affect only inflation and other nominal values.' },
      { key: 'Monetary policy moves real growth only in the short run; in the long run it determines inflation, and through expected inflation it moves nominal interest rates and the exchange rate.' }
    ] },

    { id: 'qualities', h: 'What makes a central bank effective: independence, credibility, transparency', los: [3], blocks: [
      { p: 'Two central banks announce the same 2% target and use the same tools. In one country people believe it and plan around 2%. In the other they shrug and demand 10% pay rises. The first will hit its target cheaply. The difference is in three qualities, and an exam question will often describe a central bank and ask which one is missing.' },
      { h3: 'Independence' },
      { p: 'Politicians face elections. A rate cut before polling day brings growth now and inflation later, when the votes are already counted. An independent central bank can refuse. Independence has two degrees.' },
      { table: { caption: 'Two kinds of independence', head: ['Kind', 'What the central bank decides', 'Example'], rows: [
        ['Operational independence', 'Only the policy rate, to meet a target that the government sets', 'Bank of England: the government sets the 2% target'],
        ['Target independence', 'Also the definition of the target, how inflation is measured and the time allowed to reach it', 'European Central Bank: it defines price stability itself']
      ] } },
      { tip: 'Target independence is the larger freedom and in practice comes with operational independence too. Ask "who chose the number?" If the government did, the bank has operational independence at most.' },
      { h3: 'Credibility' },
      { p: '**Credibility** means that people believe the central bank will do what it says. If workers and firms believe that inflation will be 2%, they set wages and prices for 2%, and that behaviour helps to deliver 2%. Belief does part of the work, so rates need to move less.' },
      { p: 'Credibility is hard to win with a poor record or a government deeply in debt. A heavy debtor gains from surprise inflation, because it shrinks the real value of what it owes. If the public suspects that the government could lean on the central bank to allow it, a 2% target is not believed.' },
      { eg: 'A teacher who always collects homework on Friday gets it on Friday without a word. A teacher who has let it slide all year must shout, threaten and punish to get the same result. Credibility is not having to shout.' },
      { h3: 'Transparency' },
      { p: '**Transparency** means explaining openly what the central bank sees, what it expects and why it acted: published forecasts, inflation reports, minutes of meetings and press conferences. When people understand how the bank reacts to news, they can predict its moves, and market rates adjust in the right direction before the bank has done anything.' },
      { p: 'Transparency also allows the public to hold unelected officials to account. That matters because independence without accountability is hard to defend in a democracy.' },
      { p: 'A well-known example of accountability: if UK inflation strays more than one percentage point from the 2% target, the Governor of the Bank of England must write an open letter to the finance minister to explain why and what will be done.' },
      { trap: 'Transparency is not the same as credibility. A central bank may publish everything and still not be believed. Publishing its forecasts is transparency; having people base their wage demands on its target is credibility.' },
      { key: 'Effective central banks are independent of political pressure, credible so that expectations settle on the target, and transparent so that their actions are understood.' }
    ] },

    { id: 'inflation-targeting', h: 'Inflation targeting', los: [3], blocks: [
      { p: 'A central bank needs a guide for its decisions. There are three main choices: aim at inflation itself, aim at an interest rate, or aim at an exchange rate. The most common today is the first. New Zealand led the way around 1990, and dozens of countries have followed.' },
      { def: ['Inflation targeting', 'A framework in which the central bank commits publicly to a numerical inflation rate over a stated horizon and sets policy so that its inflation forecast meets that number.'] },
      { p: 'The target is usually a consumer price measure, often 2%, and often with a band around it, for example 1% to 3%. Emerging economies tend to choose higher targets and wider bands: India’s, for example, was set at 4% with 2 points allowed on either side. The band recognises that prices of food and energy jump around and that nobody can steer inflation exactly.' },
      { h3: 'It looks forward, not back' },
      { p: 'Policy takes a year or two to work, so today’s inflation figure is already out of reach. The central bank must act on what it thinks inflation will be at the end of that horizon, typically about two years away. Today’s number matters only for what it tells you about that forecast.' },
      { worked: { title: 'Worked example: same inflation today, different decisions', setup: 'Velmora’s target is 2%, with a two-year horizon. Inflation today is 4.2%. Consider two different causes.',
        steps: [
          'Case A: a one-off rise in sales tax pushed prices up in one month. The effect drops out of the yearly figure after twelve months, and wages are calm. The two-year forecast is 2.1%. Gap to target: `2.1% − 2.0% = 0.1` points',
          'Case B: unemployment is very low and wages are speeding up. The two-year forecast is 3.4%. Gap to target: `3.4% − 2.0% = 1.4` points',
          'In case A there is little to correct: hold the rate and explain why. In case B the forecast is well above target: raise the rate'
        ],
        answer: 'Inflation is 4.2% in both cases, yet only case B calls for tighter policy. The target is compared with the forecast, not with today’s figure.' } },
      { eg: 'You steer a large ship by looking at where it will be in ten minutes. If you turn the wheel only when the rocks are beside you, the turn comes too late.' },
      { h3: 'What it needs in order to work' },
      { list: [
        '**Independence, credibility and transparency.** The three qualities from the last section are the foundation.',
        '**A single clear priority.** If the central bank must also hold the exchange rate at a fixed level, the two goals will clash sooner or later.',
        '**Good forecasting.** It needs reliable data and a reasonable model of how rates affect prices.',
        '**Working financial markets.** Rate changes must reach borrowers through banks and a liquid bond market.'
      ] },
      { p: 'These conditions explain why it is harder in some developing economies. The government bond market may be too thin for rate changes to spread. The economy may be changing so fast that the normal rate is hard to judge. There may be a history of high inflation and of central banks that took orders, so that promises are not believed. Many people may hold and borrow in foreign currency, which the central bank does not control.' },
      { trap: 'A target of 2% is not a ceiling with "lower is better". Most inflation targeters treat the target as symmetric: inflation forecast at 0.8% is a reason to loosen, just as 3.2% is a reason to tighten.' },
      { key: 'Inflation targeting commits to a public number and sets rates on the inflation forecast, usually about two years out; it depends on independence, credibility, transparency and a working financial system.' }
    ] },

    { id: 'rate-fx-targeting', h: 'Interest rate targeting and exchange rate targeting', los: [3], blocks: [
      { h3: 'Interest rate targeting' },
      { p: 'Under **interest rate targeting** the central bank chooses a level for a market interest rate and then supplies whatever amount of money keeps the rate there. If the market rate drifts above the target, it adds money, normally by buying bonds, and the rate falls. If the rate drops below the target, it removes money by selling bonds.' },
      { eg: 'A thermostat set to 20 degrees does not decide how much gas to burn; it burns whatever is needed to hold 20. An interest rate target fixes the temperature and lets the quantity of money be whatever it has to be.' },
      { p: 'You might object that every central bank sets a rate. The difference is what the rate is for. To an inflation targeter, the policy rate is a tool that is moved as often as the inflation goal requires. Under interest rate targeting, the rate itself is the goal, or the anchor for policy.' },
      { p: 'A vivid modern version is **yield curve control**, where the central bank names a level for a longer-term bond yield and buys as many bonds as it takes. Japan did this for its 10-year yield between 2016 and 2024, and Australia for a 3-year bond in 2020 and 2021.' },
      { p: 'The weakness is that a fixed rate gives no anchor for prices. Suppose expected inflation in Velmora rises from 2% to 4% while the target rate stays at 4.5%. The real rate falls from about 2.5% to about 0.5%. Borrowing becomes cheaper just as the economy overheats, the central bank has to pump in more money to hold the rate, and inflation climbs further. Interest rate targeting works only if the target is moved in time.' },
      { h3: 'Exchange rate targeting' },
      { def: ['Exchange rate targeting', 'A framework in which the central bank keeps the currency at a fixed level, or within a band, against a major currency or a basket, and buys or sells its own currency to hold it there.'] },
      { p: 'Why do this? A small country with a record of high inflation may not be believed when it announces a target. By tying its currency to that of a low-inflation country, it borrows that country’s credibility. If the peg holds, prices of traded goods must move with those of the anchor country, so its inflation is drawn towards the anchor’s.' },
      { p: 'Take a second invented country, Costa Brisa, which pegs its peso at 5 to the US dollar. Suppose home inflation rises above that of the United States. Costa Brisa’s goods become dear, its exports fall and its imports rise, and people sell pesos for dollars. The peso wants to fall. To defend the peg, the central bank must buy pesos with its dollars.' },
      { worked: { title: 'Worked example: defending a peg', setup: 'Costa Brisa’s central bank holds foreign currency reserves of 40 billion dollars. In one week people want to sell pesos worth 3 billion dollars at the pegged rate of 5 pesos per dollar.',
        steps: [
          'The central bank sells 3 billion dollars and buys pesos: `3 × 5 = 15` billion pesos',
          'Those 15 billion pesos leave the banking system, so bank reserves fall and domestic money contracts',
          'With less money about, short-term interest rates rise, demand weakens and inflation slows. This is just the medicine that home inflation needed',
          'Foreign reserves left: `40 − 3 = 37` billion dollars. At this pace they last about `40 ÷ 3 = 13.3` weeks'
        ],
        answer: 'The peg automatically tightens policy when home inflation is too high. It also has a time limit: the central bank can print pesos without end, but not dollars.' } },
      { table: { caption: 'What the central bank does to hold a peg', head: ['Pressure on the currency', 'Action', 'Domestic money', 'Interest rates'], rows: [
        ['To weaken', 'Sells foreign reserves, buys its own currency', 'Contracts', 'Rise'],
        ['To strengthen', 'Sells its own currency, buys foreign currency', 'Expands', 'Fall']
      ] } },
      { p: 'The price of a peg is the loss of independent monetary policy. Money and interest rates must do whatever the peg demands, even if the home economy needs the opposite. If the United States raises rates to cool its own boom, Costa Brisa must follow, even in a recession.' },
      { list: [
        '**What it needs:** ample foreign reserves, a public that believes the commitment, and the will to accept painful interest rates at home.',
        '**What can go wrong:** if markets doubt any of these, they sell the currency on purpose (a speculative attack), reserves drain, and the peg may break with a sudden devaluation.'
      ] },
      { p: 'Stronger forms exist, such as a **currency board**, which backs its currency with foreign reserves by law, and **dollarisation**, where a country simply uses another’s money. The menu of exchange rate regimes is taught in the chapter Capital Flows and the FX Market.' },
      { table: { caption: 'The three approaches compared', head: ['Feature', 'Inflation', 'Interest rate', 'Exchange rate'], rows: [
        ['What is fixed', 'An inflation number', 'A market interest rate', 'The value of the currency'],
        ['What has to adjust', 'Policy rate', 'Money supply', 'Money supply and interest rates'],
        ['Anchor for prices', 'The target itself', 'Weak, unless the rate is moved in time', 'The anchor country’s inflation'],
        ['Home control of policy', 'Kept', 'Kept', 'Largely given up'],
        ['Exchange rate', 'Free to move', 'Free to move', 'Fixed or in a band'],
        ['Main need', 'Credibility and forecasts', 'Willingness to change the target', 'Reserves and commitment']
      ] } },
      { trap: 'With an exchange rate target, a country imports the inflation of the anchor country, not its growth rate. And to support a weak currency it sells foreign reserves and buys its own currency. Answers that reverse the purchase are the usual distractor.' },
      { key: 'Interest rate targeting fixes a rate and lets money adjust; exchange rate targeting fixes the currency, imports the anchor’s inflation and gives up independent policy, and it needs enough foreign reserves.' }
    ] },

    { id: 'neutral-rate', h: 'The neutral rate: is policy expansionary or contractionary?', los: [4], blocks: [
      { p: 'Is a policy rate of 5% high? In a country with 1% growth and 2% inflation it would choke the economy. In one with 6% growth and 4% inflation it would pour fuel on a fire. You need a yardstick, and that yardstick is the **neutral rate**.' },
      { def: ['Neutral rate of interest', 'The policy rate that neither speeds up nor slows down the economy: the rate that is consistent with growth at its long-run trend and inflation at its target.'] },
      { formula: 'Neutral rate = Real trend rate of growth + Target inflation rate', name: 'Neutral rate', vars: [['Real trend rate of growth', 'sustainable long-run growth in real output'], ['Target inflation rate', 'long-run inflation the central bank aims for']], where: 'The first part is the real component and the second is the inflation component, as in the Fisher effect.' },
      { list: [
        '**Contractionary policy:** the policy rate is above the neutral rate. Also called tight or restrictive.',
        '**Expansionary policy:** the policy rate is below the neutral rate. Also called easy, loose or accommodative.',
        '**Neutral policy:** the two are equal.'
      ] },
      { worked: { title: 'Worked example: judging the stance in three countries', setup: 'Velmora: trend growth 2.5%, inflation target 2.0%, policy rate 5.25%. Emerging Karstan: 6.0%, 4.0% and 8.50%. Slow-growing Ostmark: 1.0%, 2.0% and 3.25%.',
        steps: [
          'Velmora: neutral rate `2.5% + 2.0% = 4.5%`. Policy is `5.25% − 4.5% = 0.75` points above, so **contractionary**',
          'Karstan: neutral rate `6.0% + 4.0% = 10.0%`. Policy is `10.0% − 8.50% = 1.50` points below, so **expansionary**',
          'Ostmark: neutral rate `1.0% + 2.0% = 3.0%`. Policy is `3.25% − 3.0% = 0.25` points above, so mildly **contractionary**'
        ],
        answer: 'Karstan has the highest policy rate and the loosest policy. Ostmark has the lowest rate and yet policy is a little tight. The level alone tells you nothing.' } },
      { fig: { type: 'bars', title: 'Policy rate minus neutral rate: the sign gives the stance', unit: '%', dp: 2, items: [['Velmora', 0.75, 'contractionary'], ['Karstan', -1.5, 'expansionary'], ['Ostmark', 0.25, 'mildly contractionary']], note: 'Gaps are in percentage points.' } },
      { p: 'Notice that Velmora was at 4.50% before the rise, exactly neutral. The move to 5.25% took it from neutral to contractionary. That also shows the difference between a direction and a stance. If Velmora later cuts from 5.25% to 5.00%, it is easing, but policy is still contractionary, because 5.00% is above 4.5%.' },
      { p: 'In real life nobody can observe the neutral rate. Trend growth is an estimate, it changes over time, and economists disagree about it by a percentage point or more. A central bank can believe that it is being tight and find out later that it was not.' },
      { trap: 'Use trend growth and target inflation, not this year’s growth and this year’s inflation. A question will often supply all four numbers. If actual inflation is 4.2% and the target is 2.0%, the 4.2% is there to tempt you.' },
      { tip: 'Expansionary policy suits an economy growing below trend with inflation below target. Contractionary policy suits the reverse. If the question gives you only the state of the economy, that is how to pick the policy.' },
      { key: 'Neutral rate = real trend growth + target inflation; a policy rate above it is contractionary, below it expansionary.' }
    ] },

    { id: 'source-of-shock', h: 'Why the source of the inflation matters', los: [4], blocks: [
      { p: 'A doctor does not give the same medicine for every fever. Before raising rates against inflation, a central bank must ask what caused it.' },
      { fig: { type: 'sides', title: 'Two causes of the same inflation', left: ['Demand shock', ['Consumers or firms suddenly spend more', 'Output and prices both rise', 'A rate rise cools the cause: a good match']], right: ['Supply shock', ['Oil, food or shipping becomes scarce', 'Prices rise while output falls', 'A rate rise cuts inflation but deepens the fall in output']] } },
      { p: 'With a **demand shock**, confidence jumps, or cheap credit sets off a spending boom. Growth and inflation are both too high. Higher rates lower both. The central bank has an unpleasant job, but not a dilemma.' },
      { p: 'With a **supply shock**, something the economy needs costs more: a drought, a war, a closed shipping lane. Prices rise and growth slows at the same time. Raising rates cannot produce more oil. It lowers inflation only by weakening demand in an economy that is already weak. Cutting rates supports jobs but risks letting inflation settle in.' },
      { eg: 'Velmora’s bakers raise prices 8% in both stories. In the first, everybody is flush with cash and queues for cakes: slower spending is the cure. In the second, wheat has doubled in price after a failed harvest: higher rates will not grow wheat, they will only make customers poorer.' },
      { p: 'A common response is to look through the first jump in prices, because it is likely to fade, while watching for **second-round effects**: workers winning pay rises to match, and firms raising prices again. If expectations start to move, the central bank tightens even at a cost to growth. Credibility helps here too, because people who trust the target are less likely to turn a one-off jump into a spiral.' },
      { trap: 'If a question describes rising inflation together with falling output, do not choose the answer that says tighter policy will restore growth as well. It will bring down inflation and slow the economy further.' },
      { key: 'Rate rises suit demand-driven inflation; with a supply shock they reduce inflation only by making an already weak economy weaker.' }
    ] },

    { id: 'limits', h: 'The limits: what the central bank does not control', los: [4], blocks: [
      { p: 'A central bank sets one overnight rate and controls the monetary base. Everything beyond that depends on how millions of people respond. Transmission can weaken or fail at several links.' },
      { h3: 'Limit 1: long-term rates and the bond market' },
      { p: 'Mortgages and company investment depend on longer-term rates, and these are set by investors. In simple terms, a 10-year yield contains the average short-term real rate expected over the 10 years plus the average inflation expected, with some extra for risk. So a move in the short rate can pull the long rate either way, depending on what it does to expectations.' },
      { worked: { title: 'Worked example: short rates rise, long yields fall', setup: 'Velmora’s 10-year yield is 5.0%: an expected real rate of 1.5% and expected inflation of 3.5%, ignoring risk premiums. The central bank then raises the policy rate by more than expected. Investors now think that real rates will average 1.8% and that inflation will average only 3.0%.',
        steps: [
          'Before: `1.5% + 3.5% = 5.0%`',
          'After: `1.8% + 3.0% = 4.8%`',
          'Change: `4.8% − 5.0% = −0.2` points'
        ],
        answer: 'The short rate went up and the 10-year yield went down, because investors believed that the rise would beat inflation. That limits how much the policy bites on long-term borrowers.' } },
      { p: 'The opposite case is more dangerous. If policy looks too loose, investors expect inflation, sell long-term bonds and push yields up, even as the central bank is cutting the short rate. Investors who punish loose policy in this way are nicknamed **bond market vigilantes**. They can undo an expansion: the long-term rates that matter for investment go up instead of down.' },
      { eg: 'When the UK government announced large unfunded tax cuts in September 2022, investors sold its long-dated bonds so fast that yields leapt within days, and most of the plan was dropped. Nobody planned that reaction. Many holders sold for their own reasons, some because they had no choice, and together they overruled the plan.' },
      { h3: 'Limit 2: banks may not lend and people may not borrow' },
      { p: 'The central bank can supply reserves, but it cannot make banks lend. After losses in a crisis, banks may hoard reserves to rebuild their strength, and frightened households may pay down debts at any interest rate. The multiplier shrinks. The old saying is that using monetary policy in a slump is like **pushing on a string**: you can pull with it, but you cannot push.' },
      { h3: 'Limit 3: demand for money can shift' },
      { p: 'If people suddenly want to hold more money for safety, they spend each unit less often and velocity falls. More money then produces no more spending. The central bank controls neither how much money people wish to hold nor how fast they spend it.' },
      { h3: 'Limit 4: time and doubt' },
      { p: 'Data arrive late and are revised. The effect of a decision takes one to two years. The neutral rate is a guess. And if the central bank lacks credibility, its announcements do not shift expectations at all, so it must act harder for the same result.' },
      { trap: '"The central bank raised rates, so all interest rates rose" is not safe. It has strong control over the short end of the yield curve and only influence at the long end. After a credible tightening, long-term yields may rise less or even fall.' },
      { key: 'The central bank controls short-term rates and the monetary base, not long-term yields, bank lending or money demand; bond vigilantes and unwilling lenders can blunt or reverse its actions.' }
    ] },

    { id: 'deflation-qe', h: 'Deflation, the zero bound, the liquidity trap and quantitative easing', los: [4], blocks: [
      { p: 'The hardest case for monetary policy is not high inflation. A central bank can always raise rates further. The hardest case is a weak economy with prices falling and a policy rate already near zero.' },
      { h3: 'Why deflation hurts' },
      { list: [
        '**Debts get heavier.** What you owe is fixed in money, while wages, prices and profits fall.',
        '**Spending waits.** If a sofa will be cheaper next year, some buyers hold off, and demand falls further.',
        '**Real rates rise.** With the nominal rate stuck at zero, the real rate goes up as prices fall faster.'
      ] },
      { worked: { title: 'Worked example: what falling prices do to a debt', setup: 'A baker in Velmora owes 200,000 velms, interest aside. Prices, including the price of bread, fall 3% a year for three years. The nominal interest rate is 0% and inflation is then −3%.',
        steps: [
          'Price level after three years, starting from 1: `0.97³ = 0.912673`',
          'Real value of the debt in today’s prices: `200,000 ÷ 0.912673 = 219,137`',
          'Real interest rate, roughly: `0% − (−3%) = 3%` a year, although the stated rate is zero'
        ],
        answer: 'The baker has borrowed no more, yet must sell about 9.6% more bread to clear the same debt. Money looks free and is in fact expensive.' } },
      { h3: 'The zero lower bound' },
      { p: 'People can always hold banknotes, which pay 0%. So a bank that charges savers a large fee on deposits will simply see them withdraw cash. This sets a floor near zero for the policy rate, the **zero lower bound**. It turned out to be a little below zero: the euro area, Switzerland and Japan each ran slightly negative policy rates for some years between 2014 and 2024, because storing large sums in notes is costly and risky. But nobody has gone far below zero.' },
      { h3: 'The liquidity trap' },
      { def: ['Liquidity trap', 'A situation where interest rates are so low that people are willing to hold any extra money the central bank supplies, so adding money no longer lowers rates or raises spending. Demand for money has become infinitely elastic.'] },
      { p: 'Why would anyone sit on idle cash? Look at the alternative. Take a 10-year bond that pays a 0.5% annual coupon, bought at 100. If yields rise only to 1.0%, the price falls to 95.26. (Inputs: N is 10, I/Y is 1.0, PMT is 0.50, FV is 100; compute PV.) The holder risks a loss of `100 − 95.26 = 4.74` to earn 0.50 a year. Cash looks better, so new money goes under the mattress and not into bonds or spending.' },
      { eg: 'Pour water on a dry sponge and it soaks up every drop; nothing reaches the plant below. In a liquidity trap, people and banks are the sponge.' },
      { h3: 'Quantitative easing' },
      { p: 'When the short rate cannot fall further, a central bank can still act on other rates. **Quantitative easing (QE)** is the creation of new reserves to buy large amounts of assets, mainly long-term government bonds and sometimes mortgage-backed or company bonds. Japan began in 2001; the United States, the United Kingdom and the euro area followed after the 2008 crisis, and many countries did again in 2020.' },
      { fig: { type: 'flow', title: 'How quantitative easing is meant to work', steps: [
        ['Central bank creates reserves', 'No banknotes are printed: it credits bank accounts'],
        ['Buys long-term bonds', 'From banks, pension funds and other investors'],
        ['Bond prices rise, long yields fall', 'Sellers move into shares and company bonds, lifting those prices too'],
        ['Cheaper credit, higher wealth, weaker currency', 'The usual channels, started from the long end'],
        ['Demand and inflation rise', 'If banks lend and people spend']
      ] } },
      { table: { caption: 'How QE differs from ordinary open market operations', head: ['Feature', 'Ordinary OMO', 'Quantitative easing'], rows: [
        ['Aim', 'Hold the overnight rate at target', 'Lower long-term yields when the short rate is near zero'],
        ['Size', 'Small adjustments', 'A large share of the bond market'],
        ['Assets', 'Usually short-term, or repos', 'Long-term government bonds, sometimes private debt'],
        ['How long', 'Days or weeks', 'Often held for years']
      ] } },
      { p: 'QE can calm panicking markets and lower long yields. Its limits are those of the last section. Banks may keep the new reserves instead of lending them. Asset owners gain most. And there are risks: losses for the central bank if it buys private debt or if yields rise later, doubts about its independence if it seems to be paying for government spending, and difficulty in reversing. Letting the bonds mature or selling them is called **quantitative tightening**.' },
      { trap: 'QE does not mean that the central bank gives money to the public or lends to the government directly. It swaps new reserves for existing bonds in the market. Nor does it guarantee inflation: with banks unwilling to lend, the multiplier may collapse.' },
      { key: 'Near zero, rate cuts run out and extra money may be hoarded (a liquidity trap); QE tries to lower long-term yields by buying bonds on a large scale, with uncertain results.' }
    ] },

    { id: 'fiscal-interaction', h: 'How monetary and fiscal policy interact', los: [5], blocks: [
      { p: 'The economy is a car with two sets of pedals and two drivers. The government controls taxes and spending; the central bank controls interest rates and money. Both affect total demand, but they do so through different doors, so the mix changes who does the spending even when the total comes out the same.' },
      { p: 'Recall from the fiscal chapter: expansionary (easy) fiscal policy means higher government spending or lower taxes, and contractionary (tight) fiscal policy means the reverse. Easy fiscal policy adds to demand and to government borrowing, so on its own it tends to push interest rates up. Easy monetary policy adds to demand while pushing rates down.' },
      { table: { caption: 'The four combinations of policy', head: ['Fiscal', 'Monetary', 'Total demand', 'Interest rates', 'Who gains in share'], rows: [
        ['Easy', 'Easy', 'Strong rise', 'Pulled both ways; lower if money dominates', 'Both sectors grow'],
        ['Tight', 'Tight', 'Clear fall', 'Pulled both ways; higher if money dominates', 'Both sectors shrink'],
        ['Easy', 'Tight', 'Uncertain; the two offset', 'Higher', 'Government up, private down'],
        ['Tight', 'Easy', 'Uncertain; the two offset', 'Lower', 'Private up, government down']
      ] } },
      { p: 'You can rebuild this table with two questions. First, do the policies agree? If they do, the direction of total demand is clear; if they pull against each other, it depends on which is stronger. Second, what happens to rates? Easy fiscal pushes up and tight money pushes up, so that pair clearly raises rates. Tight fiscal and easy money both push down, so that pair clearly lowers them.' },
      { h3: 'Both easy' },
      { p: 'Government spends more and borrowing is cheap. Demand rises strongly in both the public and the private sector. Interest rates end up lower if the monetary effect is the larger one. This mix suits a deep recession. If it goes on once the economy is at full capacity, the result is inflation.' },
      { h3: 'Both tight' },
      { p: 'Taxes go up or spending is cut while credit becomes dearer. Demand falls in both sectors. Interest rates end up higher, at least if the monetary effect is the larger one. This mix suits an economy that is overheating badly.' },
      { h3: 'Easy fiscal, tight monetary' },
      { p: 'The government spends more, and the central bank raises rates to contain inflation. Higher rates discourage private investment and spending on homes and cars. This is **crowding out**: the public sector’s share of the economy grows and the private sector’s shrinks. Higher rates also tend to attract foreign money and strengthen the currency, which squeezes exporters.' },
      { h3: 'Tight fiscal, easy monetary' },
      { p: 'The government borrows less, which frees savings for others, and the central bank lowers rates. Private investment grows and the private sector’s share increases. This mix is often recommended for long-run growth, because private investment in machines and technology builds future capacity.' },
      { worked: { title: 'Worked example: same total, different economy', setup: 'Velmora’s economy starts with private spending of 800 and government spending of 200 (billions of velms, ignoring trade), so output is 1,000 and the government’s share is 20%. Compare two policy mixes, each of which lifts output to 1,010.',
        steps: [
          'Easy fiscal, tight monetary: government rises to 230 and high rates cut private spending to 780. Total `230 + 780 = 1,010`. Government share `230 ÷ 1,010 = **22.8%**`',
          'Tight fiscal, easy monetary: government falls to 180 and low rates lift private spending to 830. Total `180 + 830 = 1,010`. Government share `180 ÷ 1,010 = **17.8%**`'
        ],
        answer: 'Output is the same in both. In the first, rates are higher and the state is larger. In the second, rates are lower and private firms are doing more of the spending and investing.' } },
      { fig: { type: 'bars', title: 'Government share of output under each mix', unit: '%', dp: 1, items: [['Starting point', 20.0, '200 of 1,000'], ['Easy fiscal, tight money', 22.8, '230 of 1,010'], ['Tight fiscal, easy money', 17.8, '180 of 1,010']] } },
      { h3: 'What else decides how the two fit together' },
      { list: [
        '**Whether the central bank accommodates.** Extra government spending has its largest effect on output when the central bank holds rates down. If the central bank raises rates in response, part of the boost is cancelled.',
        '**How the deficit is paid for.** Borrowing from the public pushes up rates. Paying for it with newly created central bank money avoids that at first and is the most expansionary choice, but if it continues it leads to inflation and destroys credibility.',
        '**Credibility over time.** If markets think that government debt is on a path that only inflation can fix, expected inflation and long-term yields rise, whatever the central bank says. A central bank cannot be fully credible next to a government that is not.',
        '**Speed.** A rate decision can be made and put in place in a day, while budgets take months to pass. Once made, though, a direct increase in public spending can reach demand sooner than a rate cut. Near the zero bound, where rate cuts run out, fiscal policy carries more of the load.'
      ] },
      { trap: 'In the two mixed cases, do not claim a definite direction for output: it depends on which policy is stronger. What is definite is the direction of interest rates and which sector’s share grows.' },
      { key: 'Easy fiscal with tight money raises rates and the government’s share; tight fiscal with easy money lowers rates and raises the private share; when both agree, the effect on demand is clear and strong.' }
    ] }
  ],
  recap: [
    'Central banks issue currency, are bankers to the government and the banks, lend as a last resort, and run monetary policy; their main objective is price stability.',
    'Expected inflation brings menu and shoe leather costs; unexpected inflation also moves wealth from lenders to borrowers, raises risk premiums and blurs price signals.',
    'Banks create money by lending, up to new reserves ÷ reserve requirement, and in practice less.',
    'The three traditional tools are the policy rate, open market operations and reserve requirements; buying bonds expands money and selling bonds contracts it.',
    'A policy rate change works through bank lending rates, asset prices, expectations and the exchange rate to demand, and then to inflation, with long delays.',
    'In the short run monetary policy affects real growth; in the long run money is neutral and only prices and other nominal values change.',
    'Persistently easy money raises expected inflation and therefore nominal interest rates, and it weakens the currency.',
    'Effective central banks are independent, credible and transparent; operational independence means choosing the rate, target independence means choosing the target too.',
    'Inflation targeting acts on the inflation forecast; interest rate targeting lets the money supply adjust; exchange rate targeting imports the anchor’s inflation and gives up independent policy.',
    'Neutral rate = real trend growth + target inflation: a policy rate above it is contractionary and one below it is expansionary.',
    'Rate rises suit demand shocks; with a supply shock they lower inflation at the cost of weaker output.',
    'Policy can fail because long yields follow expectations, banks may not lend, and rates cannot go far below zero; QE is the response at the zero bound, with uncertain results.',
    'Easy fiscal with tight money raises rates and the public share of output; tight fiscal with easy money lowers rates and raises the private share.'
  ],
  formulas: [
    ['Real return on a loan', 'Real return = (1 + i) ÷ (1 + π) − 1'],
    ['Money multiplier', 'Money multiplier = 1 ÷ Reserve requirement'],
    ['Quantity equation of exchange', 'M × V = P × Y'],
    ['Fisher effect', 'i ≈ r + π_e'],
    ['Neutral rate', 'Neutral rate = Real trend rate of growth + Target inflation rate']
  ],
  glossary: [
    ['Central bank', 'The public institution that issues a country’s money and runs its monetary policy.'],
    ['Monetary policy', 'Central bank actions that influence the quantity of money and credit and the interest rate.'],
    ['Fiat money', 'Money that is not convertible into gold or anything else and has value through law and trust.'],
    ['Lender of last resort', 'The central bank’s role of lending to a sound bank that is short of cash when others will not.'],
    ['Price stability', 'Inflation that is low, steady and predictable, often taken as about 2% a year.'],
    ['Menu costs', 'The costs to firms of changing prices often.'],
    ['Shoe leather costs', 'The time and effort people spend to hold less cash when inflation erodes it.'],
    ['Reserves', 'Cash held by commercial banks, mainly on deposit at the central bank.'],
    ['Monetary base', 'Currency in circulation plus bank reserves.'],
    ['Policy rate', 'The very short-term interest rate that the central bank sets or targets.'],
    ['Repurchase agreement (repo)', 'A sale of bonds with an agreement to buy them back at a higher price soon after; in effect a secured short loan.'],
    ['Standing facility', 'A central bank service that lets banks borrow or deposit overnight at fixed rates whenever they wish.'],
    ['Open market operations', 'Central bank purchases and sales of government bonds to add or remove reserves.'],
    ['Reserve requirement', 'The minimum share of deposits that banks must hold as reserves.'],
    ['Monetary transmission mechanism', 'The route by which a policy rate change affects spending and finally inflation.'],
    ['Money neutrality', 'The idea that in the long run money affects only prices and not real output.'],
    ['Operational independence', 'Freedom to choose the policy rate in pursuit of a target set by the government.'],
    ['Target independence', 'Freedom to define the inflation target and its horizon as well as the policy rate.'],
    ['Inflation targeting', 'Setting policy so that forecast inflation meets a public numerical target.'],
    ['Exchange rate targeting', 'Holding the currency at a set value against another currency or a basket.'],
    ['Neutral rate', 'The policy rate that neither stimulates nor slows the economy.'],
    ['Bond market vigilantes', 'Investors who sell long-term bonds and push up yields when they think policy will bring inflation.'],
    ['Liquidity trap', 'A situation where extra money is simply held, so that it no longer lowers rates or raises spending.'],
    ['Quantitative easing', 'Large-scale purchases of assets with newly created reserves, usually when the policy rate is near zero.'],
    ['Crowding out', 'A fall in private spending caused by higher interest rates that follow government borrowing.']
  ],
  checks: [
    ['(1.06/1.02-1)*100', '3.92%'], ['(1.06/1.05-1)*100', '0.95%'], ['3-5', '−2%'],
    ['1000*0.9', '900'], ['1000*0.9**2', '810'], ['1000*0.9**3', '729'], ['1000/0.1', '10,000'], ['1000/0.1-1000', '9,000'],
    ['10000*(1-0.9**5)', '4095'], ['10000*(1-0.9**10)', '6513'], ['10000*(1-0.9**20)', '8784'], ['10000*(1-0.9**40)', '9852'],
    ['1000/0.125', '8,000'], ['1000/0.2', '5,000'], ['1/0.15', '6.67'], ['(1-8000/10000)*100', '20%'], ['500/0.1', '5,000'],
    ['8e8*0.045', '36,000,000'], ['8e8*0.045*7/365', '690,411'], ['8e8*(1+0.045*7/365)', '800,690,411'],
    ['240000*(0.055/12)/(1-(1+0.055/12)**-300)', '1,473.81'], ['240000*(0.0625/12)/(1-(1+0.0625/12)**-300)', '1,583.21'],
    ['240000*(0.0625/12)/(1-(1+0.0625/12)**-300)-240000*(0.055/12)/(1-(1+0.055/12)**-300)', '109.40'],
    ['12*(240000*(0.0625/12)/(1-(1+0.0625/12)**-300)-240000*(0.055/12)/(1-(1+0.055/12)**-300))', '1,313'],
    ['140000*(1-1.06**-10)/0.06', '1,030,412'], ['140000*(1-1.07**-10)/0.07', '983,301'],
    ['140000*(1-1.06**-10)/0.06-1e6', '30,412'], ['140000*(1-1.07**-10)/0.07-1e6', '−16,699'],
    ['50/0.05', '1,000'], ['50/0.06', '833'], ['120*0.5', '60'], ['120*0.55', '66'], ['40/0.5', '80'], ['40/0.55', '72.73'],
    ['(1-0.5/0.55)*100', '9%'],
    ['6-2.5', '3.5%'], ['(1.06/1.025-1)*100', '3.41%'], ['2+2.5', '4.5%'], ['2+3.5', '5.5%'],
    ['3.4-2', '1.4'], ['4.5-4', '0.5%'], ['3*5', '15'], ['40-3', '37'], ['40/3', '13.3'],
    ['5.25-(2.5+2)', '0.75'], ['(6+4)-8.5', '1.50'], ['3.25-(1+2)', '0.25'],
    ['1.8+3', '4.8%'], ['(1.8+3)-(1.5+3.5)', '−0.2'],
    ['0.97**3', '0.912673'], ['200000/0.97**3', '219,137'], ['(1/0.97**3-1)*100', '9.6%'],
    ['0.5*(1-1.01**-10)/0.01+100*1.01**-10', '95.26'], ['100-(0.5*(1-1.01**-10)/0.01+100*1.01**-10)', '4.74'],
    ['230/(230+780)*100', '22.8%'], ['180/(180+830)*100', '17.8%'], ['230+780', '1,010']
  ]
});
