/* Level II Financial Statement Analysis, Learning Module 1: Intercorporate Investments.
   Original teaching text written for this site. */
LESSON('r2-fsa-01', {
  minutes: 115,
  why: 'Companies own pieces of other companies, and the accounting for those pieces depends on how much say the owner has. Two investors with the same economic stake can report very different revenue, debt and margins only because one box was ticked rather than another. This chapter teaches each box in full, from a bond held for its interest to a takeover consolidated line by line, and then shows how to see through the choice when you compare companies. Multinational operations, bank analysis and reporting quality later in Level II all build on it.',
  before: ['r1-fsa-02', 'r1-fsa-03', 'r1-fsa-07', 'r1-fsa-11'],
  outcomes: [
    'Sort an investment in another company into the right accounting category from the degree of influence or control the investor has',
    'Classify and measure investments in financial assets under IFRS, including the equity election, expected credit losses and reclassification, and state where each gain or loss is reported',
    'Compare the US GAAP treatment of financial assets with IFRS in classification, measurement, impairment and transfers',
    'Apply the equity method to associates over several years, including excess purchase price, goodwill, impairment, the fair value option and transactions with the associate',
    'Describe joint ventures and joint operations, and compare their treatment under IFRS and US GAAP',
    'Apply the acquisition method to a business combination: identify and measure what is acquired, treat contingent items and in-process research, and calculate goodwill or a bargain purchase gain',
    'Build consolidated balance sheets and income statements after a combination, with noncontrolling interests under the full and partial goodwill methods',
    'Compare goodwill impairment testing under IFRS and US GAAP and calculate the loss under each',
    'Describe special purpose and variable interest entities, when they are consolidated, and what securitisation does to the sponsor’s statements',
    'Describe the main disclosures required for each category of intercorporate investment under IFRS and US GAAP',
    'Analyse how the method used for an intercorporate investment changes the financial statements and ratios, and adjust a comparison for it'
  ],
  sections: [
    { id: 'five-boxes', h: 'How much say do you have? The categories of investment', los: [0], blocks: [
      { p: 'One company can hold a stake in another for many reasons: to park spare cash, to secure a supplier, to share the cost of a project, or to take the business over completely. Accounting rules do not ask about the motive first. They ask how much **say** the investor has over what the other company does. More say means more of the other company’s numbers appear in the investor’s own statements.' },
      { def: ['Investor and investee', 'The investor is the company that holds the stake and prepares the statements we are studying. The investee is the company whose shares or debt it holds.'] },
      { p: 'There are four levels of say. With **no significant influence** the stake is just a financial asset. With **significant influence** the investee is an associate. With **joint control** the investee is shared with a partner, and nothing important happens unless both agree. With **control** the investee is a subsidiary, and its statements are added to the parent’s.' },
      { table: { caption: 'The categories, with the usual ownership range', head: ['Say over the investee', 'Usual voting stake', 'Name', 'Accounting treatment'], rows: [
        ['None that matters', 'Below 20%', 'Financial asset', 'Amortised cost or fair value'],
        ['Significant influence', '20% to 50%', 'Associate (IFRS) or affiliate', 'Equity method'],
        ['Shared control', 'Often 50/50, but any split', 'Joint venture', 'Equity method'],
        ['Control', 'Above 50%', 'Subsidiary', 'Acquisition method and full consolidation']
      ] } },
      { eg: 'Think of a shared house. A lodger with no vote on house matters is a passive investor. A housemate whose opinion is listened to, but who can be outvoted, has significant influence. Two owners who must both sign every decision have joint control. The sole owner, who decides everything, has control.' },
      { h3: 'The percentages are presumptions, not rules' },
      { p: 'A 20% stake is **presumed** to give significant influence, and a stake below 20% is presumed not to, but evidence can overturn either presumption. IFRS and US GAAP both look at substance. A 15% holder with two seats on the board and a hand in setting prices has significant influence. A 25% holder frozen out by a hostile majority owner may have none.' },
      { list: [
        '**Board seat.** The investor is represented on the board of directors or an equivalent body.',
        '**Policy making.** The investor takes part in decisions, including decisions about dividends.',
        '**Material transactions.** The two companies do large amounts of business with each other.',
        '**Shared managers.** Executives move between the two companies.',
        '**Technical dependence.** One company relies on essential technology or know-how from the other.'
      ] },
      { p: 'Control also looks past the percentage. Under IFRS an investor controls an investee when three things hold together: it has **power** over the activities that matter most, it is **exposed to variable returns** from the investee, and it can **use its power to affect those returns**. That can happen with less than half the votes, for example when the other shareholders are thousands of tiny holders who never act together, or when a contract hands over the decisions.' },
      { p: 'US GAAP reaches the same place by two routes. It first asks whether the investee is a variable interest entity, where control comes from something other than votes (we cover this near the end of the chapter). If not, it uses the voting model: more than half of the votes normally means control.' },
      { fig: { type: 'flow', title: 'Ask the questions in this order, from most say to least', steps: [['Control?', 'Yes: subsidiary. Consolidate it.'], ['Joint control?', 'Yes: joint venture. Equity method.'], ['Significant influence?', 'Yes: associate. Equity method.'], ['None of these', 'Financial asset: amortised cost or fair value.']] } },
      { trap: 'A vignette that gives you 18% ownership and then mentions a board seat, or shared technology, is telling you to use the equity method. A vignette that gives 30% and says another shareholder makes all the decisions is telling you not to. Read the sentence after the percentage.' },
      { p: 'We will follow one invented company, **Calloway Group**, a maker of kitchen equipment, as it makes investments in every category. Amounts are in millions of dollars unless we say otherwise, and we ignore income tax so that each effect stays easy to see.' },
      { key: 'The category follows the degree of influence or control, not the percentage alone: none gives a financial asset, significant influence or joint control gives the equity method, and control gives consolidation.' }
    ] },

    { id: 'ifrs-financial-assets', h: 'Financial assets under IFRS: two tests and three boxes', los: [1], blocks: [
      { p: 'Calloway’s first investments are small holdings of bonds and shares that give it no influence. Under IFRS 9 each one goes into one of three measurement boxes, and the box decides two things: the amount on the balance sheet, and where changes in value are reported.' },
      { list: [
        '**Amortised cost.** The balance sheet shows cost adjusted for discount or premium. Changes in market value are ignored in the accounts.',
        '**Fair value through other comprehensive income (FVOCI).** The balance sheet shows market value. Unrealised gains and losses go to other comprehensive income (OCI), so they reach equity without touching profit.',
        '**Fair value through profit or loss (FVPL).** The balance sheet shows market value, and every change goes straight to profit.'
      ] },
      { eg: 'Picture three ways of tracking the value of a house. Amortised cost records what you paid and never checks the market. FVOCI checks the market each year and notes the change in a side diary. FVPL checks the market each year and counts the change as part of your income.' },
      { h3: 'Debt: the business model test and the cash flow test' },
      { p: 'For a bond or a loan, two questions decide the box. The **business model test** asks how the company manages the asset: does it hold assets to collect the contractual payments, hold them to collect and also sell, or do something else such as trade? The **cash flow characteristics test** asks what the contract pays: are the cash flows only repayments of principal and interest on that principal?' },
      { table: { caption: 'Debt investments under IFRS', head: ['Business model', 'Only principal and interest?', 'Box'], rows: [
        ['Hold to collect payments', 'Yes', 'Amortised cost'],
        ['Hold to collect and to sell', 'Yes', 'FVOCI'],
        ['Trading, or managed on fair value', 'Yes', 'FVPL'],
        ['Any', 'No', 'FVPL']
      ] } },
      { p: 'The business model is judged for a **portfolio**, from how managers really run it and are rewarded, not from what they intend for one bond. The cash flow test is judged for each contract. A plain corporate bond passes. A convertible bond fails, because part of its return depends on the share price, so the whole instrument is measured at FVPL. IFRS does not split the conversion option away from a financial asset.' },
      { p: 'There is one override. A company may designate a debt asset at FVPL when it is first recognised if that removes or greatly reduces an **accounting mismatch**. For example, an insurer whose liabilities are measured at fair value through profit would show false volatility if the bonds backing them were at amortised cost. The choice cannot be undone.' },
      { h3: 'Equity: FVPL, unless you elect otherwise' },
      { p: 'Shares pay no contractual principal or interest, so they fail the cash flow test and default to **FVPL**. IFRS offers one alternative. When a share is first bought, and it is not held for trading, the company may make an **irrevocable election** to report its value changes in OCI. The election is made one investment at a time.' },
      { trap: 'FVOCI for shares and FVOCI for bonds are different after the sale. For bonds, the gain stored in OCI is **recycled** into profit when the bond is sold. For shares under the election, it is **never** recycled. It may be moved to retained earnings inside equity, but it never passes through profit. Only dividends on those shares reach profit.' },
      { p: '**Derivatives** are always at FVPL unless they are part of a qualifying hedge. **Transaction costs** are expensed at once for FVPL assets, and added to the starting carrying amount for the other two boxes.' },
      { table: { caption: 'Where each item goes under IFRS', head: ['Item', 'Amortised cost', 'FVOCI: debt', 'FVOCI: shares elected', 'FVPL'], rows: [
        ['Balance sheet amount', 'Amortised cost, less loss allowance', 'Fair value', 'Fair value', 'Fair value'],
        ['Interest or dividends', 'Profit', 'Profit', 'Profit', 'Profit'],
        ['Unrealised gain or loss', 'Not recorded', 'OCI', 'OCI', 'Profit'],
        ['Expected credit loss', 'Profit', 'Profit', 'None recorded', 'None: already in fair value'],
        ['On sale', 'Gain or loss in profit', 'OCI balance recycled to profit', 'Never recycled', 'Last change in profit']
      ] } },
      { key: 'IFRS debt: hold to collect gives amortised cost, collect and sell gives FVOCI, everything else gives FVPL; shares are FVPL unless irrevocably elected into FVOCI, whose gains never reach profit.' }
    ] },

    { id: 'usgaap-financial-assets', h: 'Financial assets under US GAAP: the same ground, different names', los: [2], blocks: [
      { p: 'US GAAP sorts by the **type of security first**. Debt securities have three boxes, and shares have essentially one. The three debt boxes behave almost exactly like the three IFRS boxes, but the test for getting into them is management’s **intent and ability** for the security, not a business model plus a cash flow test.' },
      { list: [
        '**Held to maturity.** The company has the positive intent and the ability to hold the debt until it matures. Measured at amortised cost.',
        '**Trading.** Bought to sell soon. Measured at fair value with changes in net income.',
        '**Available for sale.** Everything in between. Measured at fair value with unrealised changes in OCI, recycled to net income on sale.'
      ] },
      { p: 'Held to maturity is a strict box. Selling a meaningful amount before maturity, for a reason outside the few permitted ones, throws doubt on the company’s stated intent and can force the whole remaining portfolio out of amortised cost. Analysts call this **tainting** the portfolio.' },
      { p: '**Shares** without significant influence are at fair value through **net income**. There is no OCI election. If a share has no readily determinable fair value, such as a stake in a private company, the investor may instead carry it at cost, less impairment, adjusted up or down when an observable price for the same or a similar share of that company appears.' },
      { table: { caption: 'Matching the boxes', head: ['IFRS', 'Closest US GAAP box', 'Main difference'], rows: [
        ['Amortised cost', 'Held to maturity', 'US test is intent to hold this security to maturity'],
        ['FVOCI debt', 'Available for sale', 'Different impairment model'],
        ['FVPL debt', 'Trading, or fair value option', 'US fair value option does not need an accounting mismatch'],
        ['FVOCI shares (election)', 'None', 'US GAAP sends the changes to net income'],
        ['FVPL shares', 'Fair value through net income', 'US allows a cost-based alternative for some private shares']
      ] } },
      { eg: 'Two identical investment funds each hold the same listed share, which rises by 60 in the year. The IFRS fund elected FVOCI and reports no part of the 60 in profit. The US GAAP fund has no such choice and reports all 60. Total equity is the same in both. Only the profit line differs.' },
      { tip: 'Memory aid: held to maturity is "hold to collect", available for sale is "collect and sell", trading is "sell". Then remember that the OCI election for shares exists only under IFRS.' },
      { key: 'US GAAP uses held to maturity, available for sale and trading for debt, and fair value through net income for shares; only IFRS allows shares’ gains to go to OCI.' }
    ] },

    { id: 'one-bond-three-ways', h: 'One bond and one share, measured every way', los: [1, 2, 10], blocks: [
      { p: 'The clearest way to learn the boxes is to push the same asset through each. Calloway buys a 3-year bond with face value $1,000 (in thousands) and a 4% annual coupon, when the market yield is 5%. It sells the bond at the end of year 2. We leave credit losses to the next section.' },
      { worked: { title: 'Worked example: amortised cost of the bond', setup: 'Find the purchase price, and the amortised cost at the end of years 1 and 2, using the effective interest method.',
        steps: [
          'Price at a 5% yield: `40 ÷ 1.05 + 40 ÷ 1.05² + 1,040 ÷ 1.05³ = **972.768**`',
          'Year 1 interest income is the opening amount times the yield: `972.768 × 0.05 = 48.638`',
          'Cash coupon is 40, so the discount shrinks by `48.638 − 40 = 8.638`',
          'Amortised cost, end of year 1: `972.768 + 8.638 = **981.406**`',
          'Year 2 interest income: `981.406 × 0.05 = 49.070`',
          'Amortised cost, end of year 2: `981.406 + 49.070 − 40 = **990.476**`'
        ],
        answer: 'Interest income is more than the coupon each year because a bond bought at a discount also earns the climb back towards 1,000.' } },
      { p: 'Now add market prices. The bond’s fair value is $990 at the end of year 1. At the end of year 2 it is sold for $985.' },
      { worked: { title: 'Worked example: the bond in each box', setup: 'Work out profit and OCI for each year under amortised cost, FVOCI and FVPL.',
        steps: [
          '**Amortised cost, year 1.** Profit is interest only: 48.638. The balance sheet shows 981.406.',
          '**Amortised cost, year 2.** Interest 49.070, plus the loss on sale `985 − 990.476 = −5.476`. Profit is `49.070 − 5.476 = 43.594`',
          '**FVOCI, year 1.** Profit is the same interest, 48.638. The balance sheet shows 990. OCI is fair value less amortised cost: `990 − 981.406 = 8.594`',
          '**FVOCI, year 2.** Before the sale the stored OCI moves from 8.594 to `985 − 990.476 = −5.476`. On sale that −5.476 is recycled into profit, so profit is again 43.594, and the OCI balance returns to zero. OCI for the year is therefore −8.594.',
          '**FVPL, year 1.** Coupon 40 plus the whole price change `990 − 972.768 = 17.232`. Profit is `40 + 17.232 = 57.232`',
          '**FVPL, year 2.** Coupon 40 plus `985 − 990 = −5`. Profit is 35.000.'
        ],
        answer: 'Under every box, profit over the two years adds to 92.232. The classification changes when profit appears, never how much there is in total for a bond.' } },
      { table: { caption: 'The same bond in three boxes ($ thousands)', head: ['', 'Amortised cost', 'FVOCI', 'FVPL'], rows: [
        ['Year 1 profit', '48.638', '48.638', '57.232'],
        ['Year 1 OCI', '0', '8.594', '0'],
        ['Year 1 balance sheet', '981.406', '990.000', '990.000'],
        ['Year 2 profit', '43.594', '43.594', '35.000'],
        ['Year 2 OCI', '0', '−8.594', '0'],
        ['Two-year profit', '**92.232**', '**92.232**', '**92.232**']
      ] } },
      { p: 'Look at the columns in pairs. Amortised cost and FVOCI always have the **same profit**. They differ on the balance sheet. FVOCI and FVPL always have the **same balance sheet and the same comprehensive income** (profit plus OCI, for example `48.638 + 8.594 = 57.232` in year 1). They differ in where the gain appears.' },
      { worked: { title: 'Worked example: a share at FVPL and at FVOCI', setup: 'Calloway buys shares for $500 thousand, receives a $12 thousand dividend in year 1, sees them worth $560 thousand at year end, and sells for $590 thousand in year 2.',
        steps: [
          '**FVPL, year 1 profit:** `12 + (560 − 500) = 72`. Year 2 profit: `590 − 560 = 30`. Total 102.',
          '**FVOCI election, year 1:** profit is the dividend, 12. OCI is 60.',
          '**FVOCI election, year 2:** profit is 0. OCI is 30. The stored gain of `60 + 30 = 90` stays in equity for good.'
        ],
        answer: 'Total comprehensive income is 102 either way. With the election, 90 of it never appears in profit, not even on sale.' } },
      { h3: 'What this does to ratios' },
      { p: 'Rising prices make FVPL profit, margins and return on equity look better this year, and more volatile over time. Under FVOCI the asset and equity rise but profit does not, so return on assets and return on equity fall slightly even though nothing went wrong. Under amortised cost, a large unrealised loss sits only in the notes. That is why an analyst reads the fair value note for any bank or insurer holding long bonds at amortised cost.' },
      { trap: 'Under FVOCI the OCI gain is measured against amortised cost (981.406), not against the purchase price (972.768). Using the purchase price counts the discount amortisation twice: once as interest and once as a gain.' },
      { key: 'Amortised cost and FVOCI share the same profit for debt; FVOCI and FVPL share the same balance sheet; over the whole life of a bond, total profit is identical in all three.' }
    ] },

    { id: 'credit-losses', h: 'Impairment of financial assets: expected credit losses', los: [1, 2], blocks: [
      { p: 'A borrower may not pay in full. IFRS 9 does not wait for that to happen. It uses an **expected credit loss** model: from the first day, the holder books an allowance for losses it expects on average. The model covers debt at amortised cost, debt at FVOCI, and trade receivables. It does not cover FVPL assets, whose fair value already reflects bad news, or shares.' },
      { formula: 'Expected credit loss = PD × LGD × EAD', name: 'Expected credit loss', vars: [['PD', 'probability of default over the period considered'], ['LGD', 'loss given default, the share of the exposure lost'], ['EAD', 'exposure at default, the amount owed when default happens']], where: 'In practice the losses are discounted and weighted across scenarios. We leave discounting out here.' },
      { h3: 'The three stages' },
      { table: { caption: 'IFRS 9 stages of credit quality', head: ['Stage', 'When', 'Allowance covers', 'Interest income is on'], rows: [
        ['1', 'No significant rise in credit risk since purchase', 'Losses from defaults possible in the next 12 months', 'Gross amount'],
        ['2', 'Credit risk has risen significantly', 'Lifetime expected losses', 'Gross amount'],
        ['3', 'Credit-impaired: default or similar evidence', 'Lifetime expected losses', 'Net amount, after the allowance']
      ] } },
      { worked: { title: 'Worked example: a loan moves through the stages', setup: 'Calloway holds a $1,000 thousand loan note at amortised cost with an effective rate of 5%. Loss given default is 40%. The 12-month probability of default is 1.5% at first. Credit risk then rises, and the lifetime probability of default is 8%. Finally the borrower defaults.',
        steps: [
          'Stage 1 allowance: `0.015 × 0.40 × 1,000 = **6**`. Expense of 6 in profit on day one.',
          'Stage 2 allowance: `0.08 × 0.40 × 1,000 = **32**`. Extra expense: `32 − 6 = 26`',
          'Stage 3: default has happened, so PD is 100%. Allowance: `1.00 × 0.40 × 1,000 = **400**`. Extra expense: `400 − 32 = 368`',
          'Interest in stages 1 and 2: `1,000 × 0.05 = 50`. In stage 3, on the net amount: `(1,000 − 400) × 0.05 = 30`'
        ],
        answer: 'The jump from stage 1 to stage 2 is a cliff: the allowance rises more than five times before any payment is missed. Interest income drops only in stage 3.' } },
      { p: 'If credit quality recovers, the allowance is reduced and the reversal goes to profit. For debt at **FVOCI**, the loss still goes to profit, but the balance sheet must keep showing fair value. So the other side of the entry goes to OCI, not to an allowance against the asset. For trade receivables a simplified approach books lifetime losses from the start, with no stages.' },
      { h3: 'US GAAP: lifetime losses from day one' },
      { p: 'For debt at amortised cost (held-to-maturity securities, loans, receivables), US GAAP uses its own expected loss model, known as **CECL** (current expected credit losses). There are no stages. The holder books **lifetime** expected losses on the first day. If the lifetime probability of default on the note above was 4.5% when bought, the first-day allowance would be `0.045 × 0.40 × 1,000 = 18`, against 6 under IFRS.' },
      { p: 'Available-for-sale debt has a separate test, used only when fair value is below amortised cost. If the holder intends to sell, or will probably have to, the whole shortfall goes to net income. If not, the shortfall is split: the part caused by **credit** goes to net income through an allowance, and the rest goes to OCI.' },
      { worked: { title: 'Worked example: an available-for-sale bond under water', setup: 'Our bond has an amortised cost of $981.406 thousand. Fair value falls to $950 thousand. Calloway does not intend to sell and will not be forced to. It judges that $20 thousand of the fall is due to credit.',
        steps: [
          'Total shortfall: `981.406 − 950 = 31.406`',
          'Credit part, to net income: 20',
          'Remainder, to OCI: `31.406 − 20 = **11.406**`'
        ],
        answer: 'If Calloway had intended to sell, all 31.406 would have gone to net income.' } },
      { trap: 'Shares never get a credit loss allowance under either set of rules. A fall in the price of a share at FVOCI goes to OCI, however deep and lasting the fall.' },
      { key: 'IFRS books 12-month expected losses first and lifetime losses once credit risk rises significantly; US GAAP books lifetime losses from day one for debt at amortised cost.' }
    ] },

    { id: 'reclassification', h: 'Moving between boxes, and what must be disclosed', los: [1, 2, 9], blocks: [
      { p: 'If companies could move assets between boxes freely, they would move winners into profit and hide losers. So the rules make reclassification rare. Under IFRS a **debt** asset is reclassified only when the company **changes its business model** for managing that portfolio, which should be infrequent and visible to outsiders. A change of mind about one bond is not enough.' },
      { p: '**Shares cannot be reclassified** at all under IFRS: the FVOCI election is irrevocable, and FVPL shares cannot move out. When debt does move, the change is **prospective**. It takes effect from the first day of the next reporting period, and earlier periods are not restated.' },
      { table: { caption: 'Reclassifying debt under IFRS', head: ['From', 'To', 'New carrying amount', 'Difference or stored OCI'], rows: [
        ['Amortised cost', 'FVPL', 'Fair value', 'Difference to profit'],
        ['Amortised cost', 'FVOCI', 'Fair value', 'Difference to OCI'],
        ['FVOCI', 'Amortised cost', 'Back to amortised cost', 'Stored OCI removed from equity against the asset'],
        ['FVOCI', 'FVPL', 'Fair value', 'Stored OCI recycled to profit'],
        ['FVPL', 'Amortised cost', 'Fair value becomes the new starting amount', 'None'],
        ['FVPL', 'FVOCI', 'Fair value', 'None: later changes go to OCI']
      ] } },
      { worked: { title: 'Worked example: moving our bond at the end of year 1', setup: 'Amortised cost is $981.406 thousand and fair value is $990 thousand. Calloway’s business model changes.',
        steps: [
          'Amortised cost to FVPL: the asset rises to 990 and `990 − 981.406 = 8.594` goes to profit.',
          'Amortised cost to FVOCI: the asset rises to 990 and 8.594 goes to OCI.',
          'FVOCI to amortised cost: the asset falls from 990 to 981.406, and the stored OCI of 8.594 is cancelled against it. It is as if the bond had always been at amortised cost.'
        ],
        answer: 'The destination box decides where the difference goes. You do not need to memorise the table if you ask what the new box would do with a gain.' } },
      { p: 'US GAAP transfers of debt securities also take place at **fair value**, and also should be rare. Into trading: the unrealised gain or loss goes to net income. From held to maturity into available for sale: it goes to OCI. From available for sale into held to maturity: fair value becomes the new cost, and the gain or loss already in OCI stays there and is amortised over the bond’s remaining life. That last one differs from IFRS, which cancels the stored amount at once.' },
      { h3: 'Disclosures for financial assets' },
      { p: 'Under both systems the notes let you undo most of these choices. Expect to find:' },
      { list: [
        '**Carrying amounts by category**, on the balance sheet or in the notes.',
        '**Fair values**, including for assets carried at amortised cost, with the level of the inputs used: quoted prices, other observable inputs, or the company’s own estimates.',
        '**Gains, losses and interest by category**, showing what went to profit and what went to OCI.',
        '**Credit risk**: the loss allowance, how it moved in the year, and the assumptions behind it.',
        '**Elections and reclassifications**: which shares were elected into FVOCI and why, and the reason for and effect of any move between boxes.'
      ] },
      { key: 'Reclassification needs a change of business model under IFRS, applies to debt only, and works forwards; the destination category tells you where the difference is reported.' }
    ] },

    { id: 'equity-method', h: 'Associates and the equity method: the basic mechanics', los: [3], blocks: [
      { p: 'Calloway now buys 30% of **Dunmere**, a glass maker, and takes two board seats. It has significant influence, so Dunmere is an associate. Neither of the earlier treatments fits. Fair value says nothing about how the business is doing, and counting only dividends would let Calloway pick its own profit by pressing Dunmere to pay more. The **equity method** solves this by recording Calloway’s share of what Dunmere earns, whether or not it is paid out.' },
      { p: 'The investment is one line on the balance sheet, starting at cost. It goes **up** with the investor’s share of the associate’s profit, **down** with its share of losses, and **down** with dividends received. Dividends are not income here. The profit was already recorded when it was earned, so the dividend only turns part of the investment into cash.' },
      { formula: 'Closing investment = Opening investment + Share of net income − Share of dividends', name: 'The equity method roll-forward', where: 'The share of net income is also a single line in the investor’s income statement, often called equity income.' },
      { eg: 'Think of a savings account you share with a friend. Interest earned raises your balance even if you do not touch it. Taking cash out lowers your balance, and nobody would call a withdrawal income.' },
      { worked: { title: 'Worked example: three years of the equity method', setup: 'Calloway pays $120 million for 30% of Dunmere, whose net assets are worth 400 both in its books and at fair value. Dunmere earns 50, 60 and −20 in years 1 to 3, and pays total dividends of 20, 25 and 10.',
        steps: [
          'Cost equals the share of net assets, `0.30 × 400 = 120`, so there is no excess to deal with.',
          'Year 1: equity income `0.30 × 50 = 15`, dividends `0.30 × 20 = 6`. Investment: `120 + 15 − 6 = **129**`',
          'Year 2: equity income `0.30 × 60 = 18`, dividends `0.30 × 25 = 7.5`. Investment: `129 + 18 − 7.5 = **139.5**`',
          'Year 3: share of loss `0.30 × 20 = 6`, dividends `0.30 × 10 = 3`. Investment: `139.5 − 6 − 3 = **130.5**`'
        ],
        answer: 'Income over three years is 27, while cash received is 16.5. The gap of 10.5 is exactly how much the investment has grown from 120 to 130.5.' } },
      { p: 'The equity method is sometimes called **one-line consolidation**. The effect on profit and on the investor’s equity is what you would get from consolidating its share, but it is squeezed into one line on each statement. Dunmere’s revenue, assets and debts never appear.' },
      { p: 'The investor’s share of the associate’s OCI is recorded in the investor’s OCI, and also changes the carrying amount.' },
      { h3: 'When losses pile up' },
      { p: 'An associate can lose so much that the investor’s share exceeds the investment. The investment then stops at **zero**, because the investor is not normally liable for the associate’s debts. Further losses are only noted. If the associate recovers, the investor starts recording profit again only after its share of profit has covered the losses it left out. The exception is an investor that has guaranteed the associate’s debts or promised support: it keeps recording losses as a liability.' },
      { worked: { title: 'Worked example: stopping at zero', setup: 'An investment stands at $12 million. The investor’s share of results is −20 this year, then +5, then +6.',
        steps: [
          'Year 1: record a loss of 12, which takes the investment to 0. Leave `20 − 12 = 8` unrecorded.',
          'Year 2: the +5 is absorbed by the unrecorded losses. Record nothing. `8 − 5 = 3` is still unrecorded.',
          'Year 3: of the +6, the first 3 covers what is left. Record `6 − 3 = **3**`'
        ],
        answer: 'The investment is worth 3 at the end of year 3, even though the associate has been profitable for two years.' } },
      { trap: 'Do not add dividends from an associate to income. If the question gives both net income and dividends of an equity-method investee, the income statement uses net income and the balance sheet uses both.' },
      { key: 'Under the equity method the investment rises with the share of earnings and falls with the share of dividends; income is the share of earnings, never the dividends.' }
    ] },

    { id: 'excess-purchase-price', h: 'Paying more than book value: excess purchase price and goodwill', los: [3], blocks: [
      { p: 'Investors rarely pay exactly their share of book value. They pay more because some assets are worth more than their book amounts, some valuable things are not in the books at all, and the business has prospects no single asset explains. The difference is the **excess purchase price**, and it must be broken into those parts.' },
      { formula: 'Excess purchase price = Purchase price − Ownership % × Book value of net assets', name: 'Excess purchase price' },
      { p: 'First, assign the excess to **identifiable assets and liabilities** whose fair value differs from book value, using the investor’s share of each difference. Whatever is left is **goodwill**. This split stays inside the single investment line. You will not see it on the face of the balance sheet, but it matters because the parts behave differently afterwards.' },
      { list: [
        '**Inventory** uplift is expensed when the inventory is sold, usually in the first year.',
        '**Plant, equipment and patents** uplifts are depreciated or amortised over their remaining lives.',
        '**Land** uplift is not depreciated. It matters only if the land is sold.',
        '**Goodwill** is not amortised. It is tested for impairment as part of the whole investment.'
      ] },
      { p: 'Why reduce equity income for these? The associate’s own profit uses its own, lower, book values. It charges too little depreciation from the investor’s point of view, because the investor paid for the assets at fair value. The adjustment puts the missing cost back.' },
      { worked: { title: 'Worked example: splitting the excess', setup: 'Calloway pays $200 million for 25% of **Elmsworth**, a maker of oven parts, and gains significant influence. Elmsworth’s book net assets are 480. Fair values exceed book values by 8 for inventory, 40 for equipment (10 years left) and 30 for land. An unrecorded patent is worth 40 (8 years left).',
        steps: [
          'Share of book net assets: `0.25 × 480 = 120`',
          'Excess: `200 − 120 = **80**`',
          'Inventory: `0.25 × 8 = 2`. Equipment: `0.25 × 40 = 10`. Patent: `0.25 × 40 = 10`. Land: `0.25 × 30 = 7.5`',
          'Assigned in total: `2 + 10 + 10 + 7.5 = 29.5`',
          'Goodwill is the rest: `80 − 29.5 = **50.5**`'
        ],
        answer: 'Of the 80 paid above book value, 22 will wear off through equity income over time (inventory, equipment and patent), and 58 will not (land and goodwill).' } },
      { fig: { type: 'bars', title: 'What Calloway’s $200 million bought', unit: '$', items: [['Share of book net assets', 120], ['Goodwill', 50.5], ['Equipment uplift', 10], ['Patent', 10], ['Land uplift', 7.5], ['Inventory uplift', 2]], note: '$ millions. The parts add to 200.' } },
      { worked: { title: 'Worked example: two years of equity income with amortisation', setup: 'Elmsworth reports net income of 64 in year 1 and 72 in year 2, and pays dividends of 24 and 28. All the opening inventory is sold in year 1.',
        steps: [
          'Yearly amortisation: equipment `10 ÷ 10 = 1.00`, patent `10 ÷ 8 = 1.25`, together 2.25',
          'Year 1 equity income: `0.25 × 64 − 2 − 2.25 = **11.75**`',
          'Year 1 investment: `200 + 11.75 − 0.25 × 24 = **205.75**`',
          'Year 2 equity income: `0.25 × 72 − 2.25 = **15.75**`',
          'Year 2 investment: `205.75 + 15.75 − 0.25 × 28 = **214.50**`'
        ],
        answer: 'Without the adjustments, year 1 income would have been overstated by 4.25, which is more than a third of the correct figure.' } },
      { p: 'You can prove the closing balance another way. It must equal the share of the associate’s current book net assets plus the excess that has not yet worn off. Elmsworth’s net assets are now `480 + (64 − 24) + (72 − 28) = 564`, and `0.25 × 564 = 141`. The remaining excess is equipment 8, patent 7.5, land 7.5 and goodwill 50.5, which adds to 73.5. And `141 + 73.5 = 214.5`.' },
      { tip: 'Learn the exam routine as four lines: share of income, minus inventory uplift sold, minus uplift ÷ life for each depreciable asset, minus share of unrealised profit (next section). Then subtract dividends for the balance sheet only.' },
      { trap: 'Goodwill inside an equity-method investment is never amortised, and land uplift is not either. A common wrong answer spreads the whole excess of 80 over the equipment’s life.' },
      { key: 'Split the excess into uplifts and goodwill; the inventory and depreciable uplifts reduce equity income as they are used up, while land and goodwill stay in the investment.' }
    ] },

    { id: 'associate-transactions', h: 'Trading with an associate: upstream and downstream sales', los: [3], blocks: [
      { p: 'Investors often buy from and sell to their associates. If goods have been sold between the two but not yet passed on to an outsider, the profit on them has not really been earned. Part of it is Calloway trading with itself. So the investor removes **its share of the unrealised profit** until the goods leave the group’s orbit.' },
      { list: [
        '**Upstream sale:** the associate sells to the investor. The profit sits in the associate’s net income.',
        '**Downstream sale:** the investor sells to the associate. The profit sits in the investor’s own gross profit.'
      ] },
      { eg: 'A river helps: the investor stands upstream, on higher ground. Goods sold down to the associate flow downstream. Goods sold up from the associate go upstream.' },
      { formula: 'Profit to remove = Ownership % × Profit on the sale × Share of goods still unsold', name: 'Unrealised profit adjustment', where: 'The amount is the same for upstream and downstream. It is added back in the period the goods are sold to an outsider.' },
      { worked: { title: 'Worked example: year 3 at Elmsworth with sales both ways', setup: 'In year 3 Elmsworth earns 80 and pays dividends of 30. It sells goods costing 45 to Calloway for 60, and Calloway still holds 40% of them. Calloway sells goods costing 30 to Elmsworth for 40, and Elmsworth still holds 50% of them.',
        steps: [
          'Upstream profit is `60 − 45 = 15`. Unrealised: `15 × 0.40 = 6`. Calloway’s share: `6 × 0.25 = 1.50`',
          'Downstream profit is `40 − 30 = 10`. Unrealised: `10 × 0.50 = 5`. Calloway’s share: `5 × 0.25 = 1.25`',
          'Equity income: `0.25 × 80 − 2.25 − 1.50 − 1.25 = **15.00**`',
          'Investment: `214.50 + 15.00 − 0.25 × 30 = **222.00**`',
          'In year 4, when all these goods are sold to outsiders, add back `1.50 + 1.25 = 2.75`'
        ],
        answer: 'The adjustment moves profit from year 3 to year 4. It does not destroy any.' } },
      { p: 'Only the investor’s share is removed, because the other 75% of Elmsworth belongs to outsiders, and a sale to them is a real sale. This is different from a **subsidiary**, where the whole of the unrealised profit is removed on consolidation because parent and subsidiary report as one company.' },
      { trap: 'Remove profit only on goods still held at the year end. If a vignette says all the goods were resold by December, there is no adjustment, however large the sales were.' },
      { key: 'Remove the investor’s ownership share of profit on goods still unsold, for sales in either direction, and add it back when the goods reach an outside customer.' }
    ] },

    { id: 'associate-impairment', h: 'Impairment, the fair value option, and disclosure for associates', los: [3, 9], blocks: [
      { p: 'The equity method records the associate’s reported results, but the investment can lose value faster than those results show. So it is tested for impairment. The test looks at the **whole carrying amount** as one asset. The goodwill buried inside is not tested on its own.' },
      { table: { caption: 'Impairment of an equity-method investment', head: ['', 'IFRS', 'US GAAP'], rows: [
        ['Trigger', 'Objective evidence of a loss event', 'Fair value below carrying amount, and the fall is not temporary'],
        ['Write down to', 'Recoverable amount: the higher of value in use and fair value less costs of disposal', 'Fair value'],
        ['Where the loss goes', 'Profit', 'Net income'],
        ['Reversal later', 'Allowed if the recoverable amount rises', 'Not allowed']
      ] } },
      { worked: { title: 'Worked example: the same trouble under both systems', setup: 'Suppose that at the end of year 2 Elmsworth had lost its largest customer. Calloway carries the investment at $214.5 million. Value in use is 190, fair value is 185, and disposal would cost 2. The fall is not temporary.',
        steps: [
          'IFRS: fair value less costs of disposal is `185 − 2 = 183`. Recoverable amount is the higher of 190 and 183, which is 190.',
          'IFRS loss: `214.5 − 190 = **24.5**`',
          'US GAAP loss: `214.5 − 185 = **29.5**`'
        ],
        answer: 'The IFRS loss is smaller here because value in use may be used when it is the higher figure, and it may be reversed later. The US GAAP figure becomes the new cost basis.' } },
      { h3: 'The fair value option' },
      { p: 'An investor may be able to skip the equity method and carry the associate at **fair value through profit**. The choice is made when the investment is first recognised, and it is irrevocable. **US GAAP** offers it to all companies. **IFRS** limits it to venture capital organisations, mutual funds, unit trusts and similar investors, including investment-linked insurance funds, whose business is to manage stakes on a fair value basis.' },
      { p: 'Under the option there is no amortisation of the excess, no goodwill, and no separate impairment test. Dividends and all changes in fair value go to profit. The balance sheet shows market value, and the income statement becomes more volatile.' },
      { h3: 'Selling the stake' },
      { p: 'On a sale, the gain or loss is the proceeds less the carrying amount under the equity method, not less the original cost. If Calloway sold its Elmsworth stake at the end of year 3 for 240, the gain would be `240 − 222 = 18`, even though it paid 200. The rest of the increase has already been reported as equity income.' },
      { h3: 'Disclosures for associates' },
      { list: [
        '**The investees**: names, ownership percentages, and the reason for significant influence if the stake is below 20%, or for its absence if above.',
        '**Summarised financial information**: the assets, liabilities, revenue and profit of significant associates. This is what lets you see the debt behind the single line.',
        '**The carrying amount and equity income**, shown separately on the statements or in the notes, and the market value when there is a quoted price.',
        '**Unrecorded losses** and contingent liabilities relating to the associate, and any limits on its ability to pay dividends.',
        '**The difference** between the carrying amount and the share of the associate’s net assets, and how it is treated (a US GAAP requirement).'
      ] },
      { key: 'Test the whole investment, not its goodwill: IFRS writes down to recoverable amount and can reverse, while US GAAP writes down to fair value for lasting falls and cannot reverse.' }
    ] },

    { id: 'joint-arrangements', h: 'Joint ventures and joint operations', los: [4, 9], blocks: [
      { p: 'Sometimes two companies want to share a project so evenly that neither can act alone. That is **joint control**: decisions about the activities that matter need the unanimous consent of the parties sharing control, and a contract says so. The parties might share costs, bring different skills, or meet a local ownership rule in a foreign market.' },
      { def: ['Joint venture', 'A joint arrangement, usually a separate company, in which the partners have rights to the net assets. They own a share of what is left after the venture pays its debts.'] },
      { def: ['Joint operation', 'A joint arrangement in which the partners have direct rights to the assets and direct obligations for the liabilities, for example two oil companies sharing one pipeline.'] },
      { p: 'IFRS treats the two differently. A **joint venture** uses the **equity method**, exactly as for an associate. In a **joint operation** each partner records its own share of every asset, liability, revenue and expense, line by line. That second method is close to the older **proportionate consolidation**, which IFRS no longer allows for joint ventures.' },
      { p: 'US GAAP also uses the **equity method** for joint ventures, which are normally separate legal entities. It allows proportionate consolidation only in limited cases, such as some unincorporated ventures in the extractive and construction industries.' },
      { table: { caption: 'Two ways to show a 50% share of a venture with assets of 320, liabilities of 120 and revenue of 400', head: ['Investor’s statements show', 'Equity method', 'Proportionate share'], rows: [
        ['Assets', 'One line: 100', 'Spread over the lines: 160'],
        ['Liabilities', 'None', '60'],
        ['Net assets', '100', '100'],
        ['Revenue', 'None', '200'],
        ['Profit', 'Same', 'Same']
      ] } },
      { eg: 'You and a sister own a holiday flat worth 320 with a loan of 120. The equity method says "I have 100 in a flat". The proportionate method says "I have 160 of flat and I owe 60". Your wealth is the same, but a bank would find the second version far more useful.' },
      { p: 'Disclosures follow the associate pattern: names, ownership shares, the nature of the arrangement, summarised financial information for significant ventures, and commitments. Under IFRS a company also explains the judgement that led it to call an arrangement a joint venture and not a joint operation.' },
      { h3: 'What an analyst should ask about any equity-method investment' },
      { list: [
        '**Is the method right?** A 19% stake kept at fair value, or a 50% stake kept off the balance sheet, may be a choice made for appearance.',
        '**Is there hidden debt?** The single line is net of the investee’s borrowings. Check the summarised information, and any guarantees.',
        '**Is the margin flattered?** Equity income is in profit, but the investee’s revenue is not in revenue.',
        '**Is the profit cash?** Equity income is non-cash. Cash flow shows only the dividends received, and the investee may never pay them.',
        '**Is it a core business?** Equity income should be valued separately from operating profit, because the investor does not control it.'
      ] },
      { trap: 'An equal 50% stake does not automatically mean a joint venture. Look for a contract that requires unanimous consent. If one 50% owner can direct the key decisions, that owner has control and consolidates.' },
      { key: 'Joint ventures use the equity method under both IFRS and US GAAP; joint operations record a share of each asset, liability, revenue and expense.' }
    ] },

    { id: 'acquisition-method', h: 'Business combinations: the acquisition method step by step', los: [5], blocks: [
      { p: 'Now Calloway wants control. When one company gains control of another business, the event is a **business combination**. Both IFRS and US GAAP require the **acquisition method**: from the date of control, the buyer records everything the target owns and owes at **fair value**, as if it had bought each item one by one.' },
      { p: 'US practice names three legal shapes. In a **merger**, the target is absorbed and disappears (`A + B = A`). In an **acquisition**, both survive as parent and subsidiary (`A + B = A + B`). In a **consolidation**, a new company replaces both (`A + B = C`). IFRS does not separate them, and the accounting is the same for all.' },
      { fig: { type: 'flow', title: 'The acquisition method in five steps', steps: [['Identify the acquirer', 'The company that gains control.'], ['Fix the acquisition date', 'The day control passes.'], ['Measure what was acquired', 'Identifiable assets and liabilities, at fair value.'], ['Measure the price and any outside owners', 'Consideration plus noncontrolling interest.'], ['Find the difference', 'Goodwill, or a bargain purchase gain.']] } },
      { formula: 'Goodwill = Consideration + Noncontrolling interest − Fair value of net identifiable assets', name: 'Goodwill on acquisition', vars: [['Consideration', 'fair value of cash, shares and promises given by the buyer'], ['Noncontrolling interest', 'the stake the buyer did not buy; zero in a 100% deal']], where: 'If the buyer already held a small stake, its fair value is added to the consideration.' },
      { eg: 'Buying a business is like buying a furnished café. You list the ovens, the tables, the lease and the unpaid bills, and value each one. If you paid more than the list adds up to, the extra is for the regulars, the staff and the location. That extra is goodwill.' },
      { h3: 'What counts as identifiable' },
      { p: 'An asset is **identifiable** if it can be separated and sold, or if it comes from a contract or legal right. That test brings in things the target never recorded because it built them itself: brands, customer lists, patents, software. A skilled workforce fails the test and stays inside goodwill.' },
      { list: [
        '**In-process research and development.** A project under way is recorded as an intangible asset at fair value, even though the target expensed its costs. It is not amortised until finished. Then it is amortised over its useful life, or written off if abandoned. Until then it is tested for impairment.',
        '**Contingent liabilities.** Under IFRS a possible cost such as a lawsuit is recorded at fair value if it is a present obligation from a past event and can be measured reliably, **even if payment is not probable**. US GAAP is a little stricter: contractual contingencies are recorded at fair value, while others must clear a likelihood threshold first.',
        '**Indemnification assets.** If the seller promises to cover a loss, the buyer records that promise as an asset, measured on the same basis as the item it protects.',
        '**Financial assets and liabilities.** The target’s bonds, loans and debts are marked to fair value and classified afresh by the buyer.',
        '**Planned restructuring.** Costs the buyer intends to incur are **not** a liability at acquisition. They are expensed later, unless the target was already committed.'
      ] },
      { h3: 'What counts as the price' },
      { p: 'Consideration is the fair value of everything given: cash, shares issued, debts taken on for the seller, and **contingent consideration**, which is a promise to pay more if targets are met (an earn-out). Contingent consideration is measured at fair value on the acquisition date and included in the price, which raises goodwill.' },
      { p: 'Fees to bankers and lawyers are **expensed** as incurred. They are not part of the price or of goodwill. The costs of issuing shares reduce equity, and the costs of issuing debt reduce the carrying amount of that debt.' },
      { h3: 'After the acquisition date' },
      { p: 'The buyer has up to 12 months, the **measurement period**, to finalise fair values using facts that existed at the acquisition date. Those corrections change goodwill. Later events do not. Contingent consideration that is a liability is remeasured to fair value every period, with changes in **profit**. If it is classed as equity, it is never remeasured.' },
      { worked: { title: 'Worked example: an earn-out', setup: 'A buyer pays $340 million now and promises up to 20 more if revenue reaches a target. The promise is worth 12 today. Net identifiable assets are 255. A year later the promise is worth 18.',
        steps: [
          'Consideration: `340 + 12 = 352`',
          'Goodwill: `352 − 255 = **97**`',
          'A year later the liability rises from 12 to 18. The increase of 6 is an **expense in profit**. Goodwill stays at 97.',
          'If the target is missed instead, the liability of 12 is released and 12 appears as a **gain**.'
        ],
        answer: 'A gain from a missed earn-out is an odd signal: profit rises because the acquired business did worse than hoped. Analysts strip it out.' } },
      { p: 'Control is sometimes reached in stages. When a buyer already holds a stake, that old stake is remeasured to fair value on the day control passes, and the gain or loss goes to profit. If Calloway’s 25% of Elmsworth is carried at 222 and is worth 235 when it buys the rest, it reports a gain of `235 − 222 = 13`.' },
      { trap: 'Goodwill uses the fair value of net **identifiable** assets, not book net assets, and it ignores the target’s own old goodwill, which is not an identifiable asset. Remove it before you start.' },
      { key: 'Record every identifiable asset and liability at fair value, including items the target never booked; goodwill is what remains of the price plus any noncontrolling interest.' }
    ] },

    { id: 'full-acquisition', h: 'Buying 100%: the balance sheet built line by line', los: [5, 6], blocks: [
      { p: 'Calloway’s target is **Fenwick**, which makes commercial ovens. To keep the statements short, we leave Calloway’s earlier holdings out and start from a simple balance sheet. Calloway buys all of Fenwick by issuing 10 million new shares worth $34 each. Its shares have a par value of $1.' },
      { table: { caption: 'Both companies just before the deal ($ millions)', head: ['', 'Calloway, book', 'Fenwick, book', 'Fenwick, fair value'], rows: [
        ['Cash', '120', '20', '20'],
        ['Receivables', '180', '40', '40'],
        ['Inventory', '200', '50', '60'],
        ['Plant and equipment', '800', '150', '190'],
        ['Customer relationships', '0', '0', '50'],
        ['In-process research', '0', '0', '15'],
        ['**Total assets**', '**1,300**', '**260**', '**375**'],
        ['Payables', '150', '30', '30'],
        ['Debt', '450', '80', '85'],
        ['Contingent liability', '0', '0', '5'],
        ['**Total liabilities**', '**600**', '**110**', '**120**'],
        ['Share capital', '100', '60', ''],
        ['Additional paid-in capital', '200', '0', ''],
        ['Retained earnings', '400', '90', ''],
        ['**Total equity**', '**700**', '**150**', '']
      ] } },
      { p: 'Three items are new: customer relationships, in-process research and a lawsuit, none of which was in Fenwick’s books. Fenwick’s debt is worth 85 and not 80 because it pays a coupon above today’s market rate.' },
      { worked: { title: 'Worked example: goodwill in the 100% deal', setup: 'Price paid: 10 million shares at $34.',
        steps: [
          'Consideration: `10 × 34 = **340**`',
          'Net identifiable assets at fair value: `375 − 120 = **255**`',
          'Goodwill: `340 − 255 = **85**`'
        ],
        answer: 'Compared with book net assets of 150, Calloway paid 190 extra. Of that, 105 is explained by fair value adjustments and 85 is goodwill.' } },
      { worked: { title: 'Worked example: the combined balance sheet', setup: 'Add Calloway’s **book** values to Fenwick’s **fair** values, then add goodwill and the new shares.',
        steps: [
          'Cash `120 + 20 = 140`; receivables `180 + 40 = 220`; inventory `200 + 60 = 260`',
          'Plant `800 + 190 = 990`; customer relationships 50; in-process research 15; goodwill 85',
          'Total assets: `140 + 220 + 260 + 990 + 50 + 15 + 85 = **1,760**`',
          'Payables `150 + 30 = 180`; debt `450 + 85 = 535`; contingent liability 5. Total liabilities: `180 + 535 + 5 = **720**`',
          'Share capital rises by the par value of the new shares: `100 + 10 × 1 = 110`',
          'Additional paid-in capital takes the rest of the price: `200 + 10 × (34 − 1) = 530`',
          'Retained earnings stay at Calloway’s 400. Total equity: `110 + 530 + 400 = **1,040**`',
          'Check: `720 + 1,040 = 1,760`'
        ],
        answer: 'The combined company has equity of 1,040, which is Calloway’s old 700 plus the 340 of new shares.' } },
      { p: 'Notice what is missing. Fenwick’s share capital and its retained earnings of 90 have **disappeared**. Calloway bought Fenwick’s net assets, not its history, so profits earned before the deal never become Calloway’s. Fenwick’s revenue and costs join the income statement only from the acquisition date.' },
      { eg: 'If you buy a second-hand car, its past mileage does not become miles you have driven. You record what you paid for the car as it stands today, and count your own miles from there.' },
      { p: 'Notice too that the acquirer’s own assets stay at **book value**. The combined balance sheet is therefore a mixture: Calloway’s old plant at depreciated cost beside Fenwick’s plant at current value. If fees of 4 had been paid, cash and retained earnings would both be 4 lower, and goodwill would be unchanged.' },
      { trap: 'Do not add the target’s equity to the buyer’s, and do not revalue the buyer’s own assets. If the buyer pays with shares, equity rises by the value of the shares issued. If it pays with cash or debt, equity does not change at all.' },
      { key: 'Combined balance sheet: acquirer at book value, target at fair value, plus goodwill; the target’s own equity is eliminated and replaced by whatever the buyer issued.' }
    ] },

    { id: 'noncontrolling-interest', h: 'Buying 80%: noncontrolling interest, full and partial goodwill', los: [5, 6], blocks: [
      { p: 'A buyer does not need every share to have control. Suppose Calloway buys only 80% of Fenwick. It controls all of Fenwick’s assets, so it still consolidates **100%** of each line. The 20% it does not own belongs to outsiders, and it is shown inside equity as the **noncontrolling interest** (NCI, also called a minority interest).' },
      { p: 'The question is how to measure that 20%. There are two methods, and the choice changes goodwill.' },
      { list: [
        '**Full goodwill method.** Measure the noncontrolling interest at its **fair value**. Goodwill then includes the outsiders’ share. US GAAP **requires** this method.',
        '**Partial goodwill method.** Measure the noncontrolling interest at its **share of the net identifiable assets**. Goodwill then covers only the parent’s share. IFRS **permits either** method, chosen deal by deal.'
      ] },
      { formula: 'Full goodwill = Fair value of 100% of the company − Fair value of net identifiable assets; Partial goodwill = Price paid − Ownership % × Fair value of net identifiable assets', name: 'Full and partial goodwill' },
      { worked: { title: 'Worked example: goodwill in the 80% deal', setup: 'Calloway issues 8 million shares at $34 for 80% of Fenwick. Net identifiable assets are 255. The fair value of the other 20% is in line with the price paid.',
        steps: [
          'Price: `8 × 34 = 272`. Implied value of the whole company: `272 ÷ 0.80 = 340`',
          'Full method: noncontrolling interest `0.20 × 340 = **68**`',
          'Full goodwill: `272 + 68 − 255 = **85**`',
          'Partial method: noncontrolling interest `0.20 × 255 = **51**`',
          'Partial goodwill: `272 + 51 − 255 = **68**`, or directly `272 − 0.80 × 255 = 68`'
        ],
        answer: 'The two goodwill figures differ by 17, and so do the two noncontrolling interests. That 17 is the outsiders’ share of goodwill, `0.20 × 85`.' } },
      { table: { caption: 'Consolidated balance sheet after buying 80% of Fenwick ($ millions)', head: ['', 'Full goodwill', 'Partial goodwill'], rows: [
        ['Cash', '140', '140'],
        ['Receivables', '220', '220'],
        ['Inventory', '260', '260'],
        ['Plant and equipment', '990', '990'],
        ['Customer relationships', '50', '50'],
        ['In-process research', '15', '15'],
        ['Goodwill', '**85**', '**68**'],
        ['**Total assets**', '**1,760**', '**1,743**'],
        ['Payables', '180', '180'],
        ['Debt', '535', '535'],
        ['Contingent liability', '5', '5'],
        ['Share capital', '108', '108'],
        ['Additional paid-in capital', '464', '464'],
        ['Retained earnings', '400', '400'],
        ['Noncontrolling interest', '**68**', '**51**'],
        ['**Total liabilities and equity**', '**1,760**', '**1,743**']
      ] } },
      { p: 'Every identifiable asset and liability is at 100% of fair value under both methods. Only goodwill and the noncontrolling interest move. Share capital is `100 + 8 = 108`, and additional paid-in capital is `200 + 8 × 33 = 464`. The parent’s own equity is `108 + 464 + 400 = 972` in both cases.' },
      { tip: 'Partial goodwill is always the parent’s percentage of full goodwill when the noncontrolling interest is valued in line with the price: `0.80 × 85 = 68`. In practice the outside stake may be worth a little less per share, because it carries no control. If the question gives a separate fair value for it, use that number.' },
      { p: 'If Calloway later buys some of the outsiders’ shares, or sells a few of its own, and **keeps control** throughout, nothing goes to profit and goodwill is not recalculated. The change is a transaction between owners, recorded inside equity. Profit is affected only if control is gained or lost.' },
      { trap: 'Never consolidate 80% of the assets. Consolidation is always 100% of each line, with the outsiders’ share shown once in equity and once in the income statement. Showing only a percentage of each line is proportionate consolidation.' },
      { key: 'With control you consolidate 100% of every line; full goodwill values the outsiders’ stake at fair value (required by US GAAP, allowed by IFRS), partial goodwill at their share of identifiable net assets (IFRS only).' }
    ] },

    { id: 'first-year-consolidated', h: 'The first year together: income statement and closing balance sheet', los: [6], blocks: [
      { p: 'Consolidation continues every year. Start with the two separate income statements, remove trading between the two companies, and charge the **extra costs that come from the fair value adjustments**, because Fenwick’s own books know nothing about them. We use the 80% deal with full goodwill.' },
      { p: 'Facts for year 1: Fenwick’s inventory uplift of 10 is sold. The plant uplift of 40 is depreciated over 10 years, and the customer relationships of 50 over 10 years. The debt premium of 5 runs off over 5 years, which lowers interest expense. Calloway sold goods to Fenwick for 30, all since resold to customers. Fenwick paid a dividend of 15.' },
      { worked: { title: 'Worked example: the adjustments from fair values', setup: 'Work out the yearly cost of each uplift.',
        steps: [
          'Inventory uplift, added to cost of sales: 10',
          'Extra depreciation: `40 ÷ 10 = 4`. Amortisation of customer relationships: `50 ÷ 10 = 5`',
          'Debt premium, deducted from interest: `5 ÷ 5 = 1`',
          'Net extra cost: `10 + 4 + 5 − 1 = **18**`'
        ],
        answer: 'Fenwick reports a profit of 40 in its own books, but from the group’s point of view it earned only 22.' } },
      { table: { caption: 'Consolidated income statement, year 1 ($ millions)', head: ['', 'Calloway', 'Fenwick', 'Adjustments', 'Group'], rows: [
        ['Revenue', '1,000', '300', '−30', '**1,270**'],
        ['Cost of sales', '−600', '−180', '+30 − 10', '**−760**'],
        ['Depreciation and amortisation', '−80', '−15', '−4 − 5', '**−104**'],
        ['Other operating costs', '−150', '−60', '0', '**−210**'],
        ['Interest', '−27', '−5', '+1', '**−31**'],
        ['Profit', '143', '40', '−18', '**165**'],
        ['Share of noncontrolling interest', '', '', '', '**−4.4**'],
        ['Profit for Calloway’s shareholders', '', '', '', '**160.6**']
      ] } },
      { worked: { title: 'Worked example: splitting the group’s profit', setup: 'Outsiders own 20% of Fenwick, not of the group.',
        steps: [
          'Fenwick’s profit after adjustments: `40 − 18 = 22`',
          'Noncontrolling interest: `0.20 × 22 = **4.4**`',
          'Parent’s shareholders: `165 − 4.4 = **160.6**`',
          'Check: Calloway’s own 143 plus 80% of 22 is `143 + 17.6 = 160.6`'
        ],
        answer: 'Group profit is 165, and the statement shows how it is divided. Earnings per share uses 160.6.' } },
      { p: 'The sale of 30 between the two companies was removed from both revenue and cost of sales, so profit did not change. The group had not sold 30 to anyone outside. If some goods had still been in Fenwick’s warehouse, **all** of the unrealised profit on them would also be removed. Fenwick’s dividend of 15 is not group income: 12 went to Calloway and cancels out, and 3 left the group to the outside owners.' },
      { h3: 'The balance sheet a year later' },
      { p: 'Suppose Calloway pays its own shareholders 50 in dividends, both companies replace exactly as much equipment as they depreciate in their own books, and nothing else changes. Its cash ends at `120 + 143 + 12 − 50 = 225`. Fenwick’s cash ends at `20 + 40 − 15 = 45`.' },
      { table: { caption: 'Consolidated balance sheet at the end of year 1 ($ millions)', head: ['Line', 'How it is built', 'Group'], rows: [
        ['Cash', '`225 + 45`', '270'],
        ['Receivables', '`180 + 40`', '220'],
        ['Inventory', '`200 + 50`, uplift now sold', '250'],
        ['Plant and equipment', '`800 + 150 + (40 − 4)`', '986'],
        ['Customer relationships', '`50 − 5`', '45'],
        ['In-process research', 'Not yet amortised', '15'],
        ['Goodwill', 'Not amortised', '85'],
        ['**Total assets**', '', '**1,871**'],
        ['Payables', '`150 + 30`', '180'],
        ['Debt', '`450 + 80 + (5 − 1)`', '534'],
        ['Contingent liability', 'Unchanged', '5'],
        ['Share capital and paid-in capital', '`108 + 464`', '572'],
        ['Retained earnings', '`400 + 160.6 − 50`', '510.6'],
        ['Noncontrolling interest', '`68 + 4.4 − 3`', '69.4'],
        ['**Total liabilities and equity**', '', '**1,871**']
      ] } },
      { formula: 'Closing NCI = Opening NCI + Share of subsidiary profit − Share of subsidiary dividends', name: 'Noncontrolling interest roll-forward', vars: [['NCI', 'noncontrolling interest in the group’s equity']] },
      { p: 'That roll-forward should look familiar. It is the equity method, seen from the outsiders’ side. Notice too that Calloway’s separate books carry an “investment in Fenwick” of 272, but on consolidation that line is removed, because the assets behind it have taken its place.' },
      { trap: 'Dividends paid by the subsidiary do not reduce the parent’s retained earnings. Only the parent’s own dividends do. The subsidiary’s dividend affects the group only through the part paid to outsiders.' },
      { key: 'Add the two income statements, remove trading within the group, and charge the wear on fair value uplifts; then split the profit, giving outsiders their share of the subsidiary’s adjusted profit.' }
    ] },

    { id: 'goodwill-impairment', h: 'Goodwill impairment and bargain purchases', los: [7, 5], blocks: [
      { p: 'Goodwill is not amortised, because no one can say how long it will last. Instead it is tested for **impairment** at least once a year, and sooner if something goes wrong. (Under US GAAP, private companies may choose to amortise it.) Goodwill earns nothing alone, so it is assigned to the parts of the business expected to benefit, and the test is done on each part as a whole.' },
      { table: { caption: 'Testing goodwill', head: ['', 'IFRS', 'US GAAP'], rows: [
        ['Unit tested', 'Cash-generating unit', 'Reporting unit'],
        ['Compare carrying amount with', 'Recoverable amount: higher of value in use and fair value less costs of disposal', 'Fair value'],
        ['Optional first look', 'No', 'Yes: skip the calculation if impairment is unlikely'],
        ['Loss', 'Carrying amount less recoverable amount', 'Carrying amount less fair value, up to the goodwill balance'],
        ['Loss bigger than goodwill', 'The rest reduces the unit’s other assets, in proportion', 'Goodwill loss stops at zero goodwill; other assets have their own test'],
        ['Reversal', 'Never for goodwill', 'Never for goodwill']
      ] } },
      { def: ['Cash-generating unit', 'The smallest group of assets that produces cash inflows largely independent of other assets. It is often smaller than a US reporting unit, which is an operating segment or one level below, so losses can surface sooner under IFRS.'] },
      { worked: { title: 'Worked example: a moderate loss', setup: 'At the end of year 2 the Fenwick unit has a carrying amount of 340: plant 180, customer relationships 40, goodwill 85 and other net assets 35. Its value in use is 290, its fair value is 300, and disposal would cost 6.',
        steps: [
          'IFRS: fair value less costs of disposal is `300 − 6 = 294`. Recoverable amount is the higher of 290 and 294, so 294.',
          'IFRS loss: `340 − 294 = **46**`. Goodwill falls to `85 − 46 = 39`',
          'US GAAP loss: `340 − 300 = **40**`. Goodwill falls to `85 − 40 = 45`'
        ],
        answer: 'Same business, same day, different loss. Both losses are non-cash and reduce operating profit.' } },
      { worked: { title: 'Worked example: a loss larger than the goodwill', setup: 'Suppose instead that both the recoverable amount and the fair value are 233. The other net assets of 35 are working capital that cannot be written down here.',
        steps: [
          'Shortfall: `340 − 233 = 107`',
          'US GAAP: the goodwill loss is limited to **85**.',
          'IFRS: goodwill absorbs 85 first, leaving `107 − 85 = 22`',
          'IFRS: spread the 22 over plant and customer relationships by carrying amount. Plant: `22 × 180 ÷ (180 + 40) = 18`. Customer relationships: `22 × 40 ÷ (180 + 40) = 4`',
          'IFRS total loss: `85 + 18 + 4 = **107**`'
        ],
        answer: 'IFRS records the full shortfall in one test. Under US GAAP the plant and customer relationships are tested separately, under their own rules and before goodwill.' } },
      { p: 'Older US study material describes a **two-step** test, in which step 2 recalculated the implied fair value of goodwill. That second step has been abolished. The loss is now simply the shortfall from the single comparison, capped at goodwill.' },
      { h3: 'Impairment with a noncontrolling interest' },
      { p: 'Under **full** goodwill the loss is shared: of the 46, the parent bears `0.80 × 46 = 36.8` and the outsiders 9.2. Under **partial** goodwill the balance sheet shows only 68 of goodwill, while the unit’s cash flows belong to everyone. So for the test IFRS grosses goodwill up to `68 ÷ 0.80 = 85`, finds the same loss of 46, and records only the parent’s 80%, which is 36.8. The parent’s shareholders lose the same amount either way.' },
      { h3: 'Bargain purchases' },
      { p: 'Sometimes the price is **below** the fair value of the net identifiable assets, perhaps because the seller is desperate for cash. The buyer must first recheck every fair value, because a mistake is more likely than a gift. If the gap survives, it is reported as a **gain in profit** immediately, under both IFRS and US GAAP. Negative goodwill never appears on the balance sheet.' },
      { worked: { title: 'Worked example: a bargain purchase', setup: 'Calloway buys all of **Gosforth** from a seller in distress for $78 million in cash. Net identifiable assets are worth 90 after a second check.',
        steps: [
          'Difference: `78 − 90 = −12`',
          'Goodwill is zero. Report a gain of **12** in profit on the acquisition date.'
        ],
        answer: 'The gain is one-off and non-cash. Leave it out when you judge the company’s earning power.' } },
      { p: 'For an analyst, an impairment is a late message. It does not cost cash today. It says that cash spent in the past will not earn what was hoped. The share price has often fallen already. Watch what happens next: with a smaller asset base, future return on assets and asset turnover will look better, although nothing has improved.' },
      { trap: 'IFRS allows most impairment losses to be reversed, and that includes the loss on an equity-method investment. A goodwill impairment recognised in a business combination is the exception: it is never reversed.' },
      { key: 'IFRS compares the unit with its recoverable amount and can write down other assets too; US GAAP compares it with fair value and stops at zero goodwill; neither ever reverses a goodwill loss.' }
    ] },

    { id: 'special-entities', h: 'Special purpose entities, variable interests and securitisation', los: [8], blocks: [
      { p: 'Some companies are created for one narrow job, such as owning one aircraft or holding one pool of loans. This is a **special purpose entity** (SPE), also called a structured entity under IFRS. The company that sets it up is the **sponsor**. SPEs can be useful and honest: by ring-fencing good assets away from the sponsor’s other risks, they can borrow more cheaply.' },
      { p: 'They can also be used to hide debt. An SPE’s voting shares may be tiny and held by an outsider, so a simple test of votes says the sponsor does not control it. Yet the sponsor may have designed it, make its decisions through contracts, and absorb its losses. Famous accounting scandals were built on that gap, so both sets of rules now look past the votes.' },
      { eg: 'A parent lends a teenager the money for a car, chooses the car, pays the insurance and covers every repair, but registers it in a cousin’s name. The paperwork says the cousin owns it. Everybody knows whose car it is.' },
      { h3: 'US GAAP: the variable interest entity' },
      { def: ['Variable interest entity (VIE)', 'An entity that cannot finance itself without extra support because its equity at risk is too small, or whose equity holders lack the usual rights: to make the key decisions, to absorb the losses, or to receive the residual profit.'] },
      { p: 'A **variable interest** is any contract whose value rises and falls with the entity’s results: a loan to it, a guarantee, a junior note, a lease with a residual value guarantee. The holder that must consolidate is the **primary beneficiary**. It has both the **power** to direct the activities that matter most to the entity’s results, and the **obligation to absorb losses or right to receive benefits** that could be significant. Share ownership is not needed.' },
      { h3: 'IFRS: one definition of control' },
      { p: 'IFRS uses no separate model. The same three-part test of power, variable returns, and the link between them applies to every entity. For an SPE, where votes matter little, you look at who designed it, who decides what happens when loans go bad, and who bears the variability. In most cases both systems give the same answer.' },
      { h3: 'Securitisation: turning receivables into cash' },
      { p: 'In a **securitisation**, a company sells a pool of receivables or loans to an SPE. The SPE pays with money raised by selling notes to investors, and the payments from customers then repay the notes. The sponsor usually keeps a **junior** slice that takes the first losses, so that the senior notes are safe enough to sell at a low yield.' },
      { fig: { type: 'flow', title: 'How a securitisation works', steps: [['Sponsor', 'Transfers receivables of 100 to the SPE.'], ['SPE', 'Issues senior notes of 90 to investors and a junior note of 10 to the sponsor.'], ['Cash back to sponsor', 'Receives the 90 raised.'], ['Customers pay', 'Cash repays the senior notes first; the junior note takes the first losses.']] } },
      { p: 'Two questions decide the accounting. Must the sponsor **consolidate** the SPE? And has it truly **given up** the receivables? Under IFRS an asset leaves the balance sheet when substantially all its risks and rewards have been transferred. If they are neither transferred nor kept, the question becomes whether control has passed. US GAAP asks whether **control** over the assets has been surrendered, which includes putting them legally out of reach of the seller’s creditors.' },
      { worked: { title: 'Worked example: off balance sheet or on?', setup: 'Before its Fenwick deal, Calloway securitises 100 of its 180 of receivables as in the diagram. Total assets were 1,300, debt 450 and equity 700. Compare the balance sheets if the SPE is not consolidated and if it is.',
        steps: [
          '**Not consolidated.** Receivables `180 − 100 = 80`, cash `120 + 90 = 210`, junior note 10. Total assets stay at 1,300 and debt at 450.',
          'Debt to equity: `450 ÷ 700 = **0.643**`',
          '**Consolidated.** Receivables stay at 180, cash is 210, and the junior note disappears as an internal balance. Total assets: `1,300 + 90 = **1,390**`',
          'Debt now includes the senior notes: `450 + 90 = 540`. Debt to equity: `540 ÷ 700 = **0.771**`',
          'Which is right? If expected losses on the pool are 3, the junior note of 10 absorbs all of them. Calloway designed the SPE, manages the bad debts and takes the first losses, so it should **consolidate**.'
        ],
        answer: 'The same 90 of cash is either the proceeds of a sale or a secured loan. The substance here is a loan.' } },
      { p: 'The label changes other numbers too. As a sale, the 90 looks like operating cash flow and collection seems faster: days of receivables fall from `180 ÷ 1,000 × 365 = 65.7` to `80 ÷ 1,000 × 365 = 29.2`. As a loan, the 90 is a financing inflow and the collection period does not change. An analyst who is unsure adds the receivables and the notes back.' },
      { h3: 'What must be disclosed' },
      { list: [
        '**Judgements:** why the company concluded that it does or does not control the entity.',
        '**Consolidated entities:** restrictions on using their assets, and support given or promised.',
        '**Entities not consolidated:** the nature and size of the interest, the carrying amounts involved, and the **maximum exposure to loss** compared with those amounts.',
        '**Transfers of financial assets:** what was transferred, what risk was kept, and any gain or loss.'
      ] },
      { trap: 'A tiny shareholding, or none at all, does not keep an SPE off the balance sheet. The question to answer is who has the power and who bears the losses.' },
      { key: 'Consolidate a special purpose or variable interest entity if you hold the power over its key activities and significant exposure to its losses or benefits, whatever your share of the votes.' }
    ] },

    { id: 'ratio-effects', h: 'How the method changes the ratios', los: [10], blocks: [
      { p: 'Now we put the methods side by side. Take one stake, change only the accounting, and watch the ratios move. Calloway spends 100 of cash on 50% of **Hollins**, whose net assets of 200 are at fair value, so there is no excess or goodwill. Hollins has assets of 320, liabilities of 120, revenue of 400, operating profit of 50, interest of 10 and net income of 40.' },
      { p: 'Calloway alone has assets of 1,300, liabilities of 600 and equity of 700. It has revenue of 1,000, operating profit of 170, interest of 27 and net income of 143. We use balance sheets at the start of the year. Three treatments are possible, depending on the contract: the equity method, a proportionate share (joint operation), or full consolidation if Calloway has control.' },
      { table: { caption: 'One stake, three presentations ($ millions)', head: ['', 'Equity method', 'Proportionate', 'Consolidated'], rows: [
        ['Revenue', '1,000', '1,200', '1,400'],
        ['Operating profit', '170', '195', '220'],
        ['Interest', '27', '32', '37'],
        ['Net income for Calloway’s owners', '163', '163', '163'],
        ['Total assets', '1,300', '1,360', '1,520'],
        ['Total liabilities', '600', '660', '720'],
        ['Equity of Calloway’s owners', '700', '700', '700'],
        ['Noncontrolling interest', '0', '0', '100']
      ] } },
      { worked: { title: 'Worked example: where the figures come from', setup: 'Follow total assets and net income through each column.',
        steps: [
          'Equity method assets: cash falls by 100 and one investment line of 100 appears, so assets stay at 1,300.',
          'Proportionate assets: `1,300 − 100 + 0.50 × 320 = 1,360`',
          'Consolidated assets: `1,300 − 100 + 320 = 1,520`',
          'Net income, equity method: `143 + 0.50 × 40 = **163**`',
          'Net income, consolidated: `143 + 40 = 183` in total, less 20 for the noncontrolling interest, which is again 163'
        ],
        answer: 'Net income for the owners and their equity are the same three times. Everything in a ratio that changes comes from revenue, assets and liabilities.' } },
      { table: { caption: 'The ratios, using net income for the owners', head: ['Ratio', 'Equity method', 'Proportionate', 'Consolidated'], rows: [
        ['Net margin', '16.3%', '13.6%', '11.6%'],
        ['Return on assets', '12.5%', '12.0%', '10.7%'],
        ['Return on owners’ equity', '23.3%', '23.3%', '23.3%'],
        ['Asset turnover', '0.77', '0.88', '0.92'],
        ['Liabilities to total equity', '0.86', '0.94', '0.90'],
        ['Interest cover', '6.3', '6.1', '5.9']
      ] } },
      { fig: { type: 'bars', title: 'Net margin falls as more of the investee’s revenue is included', unit: '%', dp: 1, items: [['Equity method', 16.3], ['Proportionate', 13.6], ['Consolidated', 11.6]], note: 'Net income for the owners is 163 in every case.' } },
      { p: 'The **equity method gives the most flattering picture** for margin, return on assets and leverage. Income includes a share of the investee’s profit, while its revenue, assets and debts are left out. That is why analysts ask whether a company chose a 50% structure in order to avoid 51%. Consolidation shows the highest revenue, assets and liabilities.' },
      { p: 'Look carefully at leverage in the last column. Consolidated liabilities are the largest, yet liabilities to total equity, `720 ÷ 800 = 0.90`, is lower than the proportionate 0.94. The noncontrolling interest of 100 sits in equity and dilutes the ratio. Against the owners’ equity alone the figure is `720 ÷ 700 = 1.03`. Check which equity a question uses.' },
      { p: 'Total consolidated profit before the outsiders’ share is 183, which would give a net margin of 13.1%. If you use profit before the noncontrolling interest, use total equity. If you use profit after it, use the owners’ equity. Mixing them is a common error.' },
      { h3: 'Full against partial goodwill' },
      { p: 'Return to Calloway and 80% of Fenwick. Group profit is 165 under both methods, because goodwill is not amortised. Only goodwill and total equity change, by 17.' },
      { table: { caption: 'The Fenwick deal under both goodwill methods (opening balance sheet)', head: ['', 'Full goodwill', 'Partial goodwill'], rows: [
        ['Total assets', '1,760', '1,743'],
        ['Total equity', '1,040', '1,023'],
        ['Return on assets, `165 ÷ assets`', '9.38%', '9.47%'],
        ['Return on total equity, `165 ÷ equity`', '15.87%', '16.13%'],
        ['Debt to total equity, `535 ÷ equity`', '0.514', '0.523']
      ] } },
      { p: 'Full goodwill gives higher assets and equity, so **lower returns** and **lower leverage**. Remember the direction by thinking of the denominator: a bigger base makes both sets of ratios smaller. When you compare an IFRS group using partial goodwill with a US GAAP group, gross up the first one: add the outsiders’ share of goodwill to assets and to equity.' },
      { h3: 'What an acquisition does to the trend' },
      { list: [
        '**Growth looks better than it is.** Last year’s figures do not include the target. Separate growth that was bought from growth that was earned.',
        '**Margins and returns fall at first.** The inventory uplift, extra depreciation and new amortisation reduce profit, while assets are marked up. In our case 18 of Fenwick’s 40 disappeared in year 1.',
        '**Old plant and new plant are mixed.** A company that grew by itself shows older, cheaper assets and higher returns than one that grew by buying.',
        '**The form of payment matters.** Paying in shares leaves debt ratios lower but spreads earnings over more shares. Paying with debt does the opposite.'
      ] },
      { worked: { title: 'Worked example: bought growth and earned growth', setup: 'Group revenue in the year after the deal is 1,270. The year before, Calloway reported 960. Fenwick, then separate, had revenue of 290. Sales of 25 between the two companies are included in those figures.',
        steps: [
          'Growth as reported: `1,270 ÷ 960 − 1 = 32.3%`',
          'Last year as if already combined: `960 + 290 − 25 = 1,225`',
          'Growth on a like-for-like basis: `1,270 ÷ 1,225 − 1 = 3.7%`'
        ],
        answer: 'Nearly all of the headline growth was bought. The notes to a business combination give figures as if the deal had happened at the start of the period, which let you do this.' } },
      { trap: 'Do not say that return on equity is best under the equity method. Return on the **owners’** equity is identical under all three presentations. It is margin and return on assets that improve.' },
      { key: 'Net income and equity for the owners do not depend on the presentation; the equity method flatters margin, return on assets and leverage, and full goodwill lowers both returns and leverage compared with partial.' }
    ] },

    { id: 'side-by-side', h: 'IFRS and US GAAP side by side, and how to read a vignette', los: [0, 2, 4, 7, 8, 9], blocks: [
      { p: 'The two systems agree on the big picture: the same categories, the equity method, the acquisition method, and no amortisation of goodwill for listed companies. The exam tests the places where they part. This table gathers them.' },
      { table: { caption: 'Where IFRS and US GAAP differ', head: ['Topic', 'IFRS', 'US GAAP'], rows: [
        ['Sorting debt', 'Business model and cash flow tests', 'Intent and ability: held to maturity, available for sale, trading'],
        ['Shares through OCI', 'Allowed by election, never recycled', 'Not allowed'],
        ['Credit losses at amortised cost', '12 months first, lifetime if risk rises', 'Lifetime from day one'],
        ['Associate: impairment', 'Recoverable amount; can reverse', 'Fair value if not temporary; no reversal'],
        ['Associate: fair value option', 'Venture capital and similar investors', 'Any company'],
        ['Joint operations', 'Share of each line', 'Equity method usual; share of each line in limited cases'],
        ['Noncontrolling interest', 'Fair value or share of net assets', 'Fair value only'],
        ['Contingent liabilities acquired', 'Recorded if reliably measurable, even if not probable', 'Stricter threshold for non-contractual items'],
        ['Goodwill test', 'Cash-generating unit against recoverable amount', 'Reporting unit against fair value, capped at goodwill'],
        ['Consolidating special entities', 'One control model', 'Variable interest model first, then votes']
      ] } },
      { h3: 'Disclosures for business combinations' },
      { p: 'Both systems ask the acquirer to explain the deal well enough for a reader to judge it: the name of the target, the date and the percentage bought; the reasons for the deal; the fair value of the consideration by type, including contingent consideration; the amounts recorded for each class of asset and liability; what makes up goodwill; how the noncontrolling interest was measured; any bargain gain and why it arose; and the target’s revenue and profit since the acquisition, with combined figures as if it had taken place at the start of the year. In later years, the notes show how goodwill moved and the main assumptions in the impairment test.' },
      { h3: 'A method for exam vignettes' },
      { fig: { type: 'flow', title: 'Five steps for an intercorporate investment question', steps: [['Which standards?', 'IFRS or US GAAP: it is stated once, often early.'], ['Which category?', 'Percentage first, then the sentence about influence.'], ['Which date?', 'At purchase, or after one or more years of roll-forward.'], ['Which number?', 'Carrying amount, income, goodwill or a ratio.'], ['Any adjustments?', 'Uplifts, unsold goods, impairment.']] } },
      { list: [
        '**Look for changes in the stake.** Moving from 15% to 30% changes a financial asset into an associate. Moving from 30% to 60% triggers the acquisition method, and the old stake is remeasured to fair value.',
        '**Separate income from the balance sheet.** Dividends change an associate’s carrying amount but not its income.',
        '**Compare by direction before calculating.** Many questions only ask which ratio is higher. The tables in the last section answer them without arithmetic.',
        '**Recompute goodwill on fair values.** Ignore the target’s own goodwill, and remember items it never recorded.'
      ] },
      { eg: 'A vignette says: "Under US GAAP, Harlan owns 40% of Penn, bought two years ago for more than its share of book value; the excess relates to equipment with 10 years left." You already know the plan: equity method, two years of income and dividends, and two lots of amortisation on the share of the excess.' },
      { trap: 'Mixing the systems is the most common way to lose a mark here. If a US GAAP question offers an answer built on partial goodwill, on recoverable amount or on 12-month credit losses, that answer is there for people who missed the first line of the vignette.' },
      { key: 'Settle the standards, the category and the date before you touch a number; most wrong answers come from the right arithmetic done in the wrong box.' }
    ] }
  ],
  recap: [
    'The category follows influence: no influence is a financial asset, significant influence or joint control uses the equity method, and control means consolidation.',
    'Under IFRS, debt goes to amortised cost, FVOCI or FVPL by business model and cash flow tests; shares go to FVPL unless irrevocably elected into FVOCI.',
    'US GAAP sorts debt into held to maturity, available for sale and trading, and takes changes in the fair value of shares to net income.',
    'IFRS credit losses start with 12-month expected losses and move to lifetime losses when risk rises significantly; US GAAP uses lifetime losses from the first day.',
    'Equity method investment: opening balance plus share of income, minus share of dividends; dividends are never income.',
    'Excess purchase price is split into asset uplifts, which wear off through equity income, and goodwill, which does not.',
    'Remove the investor’s share of profit on goods still unsold, whether the sale was upstream or downstream.',
    'In a business combination the target’s identifiable assets and liabilities come in at fair value, its equity is eliminated, and deal costs are expensed.',
    'Full goodwill values the noncontrolling interest at fair value; partial goodwill, allowed only under IFRS, uses its share of net identifiable assets.',
    'Consolidation takes 100% of every line, removes trading within the group, charges the wear on uplifts, and gives outsiders their share of the subsidiary’s adjusted profit.',
    'Goodwill impairment is the shortfall against recoverable amount under IFRS, or against fair value and capped at goodwill under US GAAP, and it never reverses.',
    'A special purpose entity is consolidated by whoever holds the power over it and bears significant risk, whatever the votes say.',
    'Owners’ net income and equity are the same under the equity method, proportionate share and consolidation, but the equity method shows the best margin, return on assets and leverage.'
  ],
  formulas: [
    ['Expected credit loss', 'Expected credit loss = PD × LGD × EAD'],
    ['Equity method roll-forward', 'Closing investment = Opening investment + Share of net income − Share of dividends'],
    ['Excess purchase price', 'Excess purchase price = Purchase price − Ownership % × Book value of net assets'],
    ['Equity income after adjustments', 'Equity income = Ownership % × Net income − Amortisation of uplifts − Share of unrealised profit'],
    ['Unrealised profit adjustment', 'Profit to remove = Ownership % × Profit on the sale × Share of goods still unsold'],
    ['Goodwill on acquisition', 'Goodwill = Consideration + Noncontrolling interest − Fair value of net identifiable assets'],
    ['Partial goodwill', 'Partial goodwill = Price paid − Ownership % × Fair value of net identifiable assets'],
    ['Full goodwill', 'Full goodwill = Fair value of 100% of the company − Fair value of net identifiable assets'],
    ['Noncontrolling interest roll-forward', 'Closing NCI = Opening NCI + Share of subsidiary profit − Share of subsidiary dividends'],
    ['Goodwill impairment, IFRS', 'Loss = Carrying amount of unit − Recoverable amount'],
    ['Goodwill impairment, US GAAP', 'Loss = min(Carrying amount of unit − Fair value of unit, Goodwill)']
  ],
  glossary: [
    ['Significant influence', 'Power to take part in an investee’s financial and operating decisions without controlling them.'],
    ['Associate', 'A company over which the investor has significant influence but not control.'],
    ['Joint control', 'Sharing of control by contract, where key decisions need the consent of all the parties sharing it.'],
    ['Business model test', 'The IFRS 9 question of whether debt assets are managed to collect payments, to collect and sell, or for another purpose.'],
    ['FVOCI', 'Fair value through other comprehensive income: fair value on the balance sheet, with unrealised changes kept out of profit.'],
    ['FVPL', 'Fair value through profit or loss: fair value on the balance sheet, with all changes in profit.'],
    ['Recycling', 'Moving a gain or loss stored in other comprehensive income into profit when the asset is sold.'],
    ['Expected credit loss', 'The probability-weighted loss from borrowers not paying in full, booked before any default.'],
    ['Equity method', 'Carrying an investment at cost plus the share of profits since purchase, less dividends and adjustments.'],
    ['Excess purchase price', 'The amount paid above the investor’s share of the book value of net assets.'],
    ['Upstream sale', 'A sale from the associate or subsidiary to the investor or parent.'],
    ['Downstream sale', 'A sale from the investor or parent to the associate or subsidiary.'],
    ['Acquisition method', 'Recording a business combination by bringing in the target’s identifiable assets and liabilities at fair value.'],
    ['Contingent consideration', 'Extra payment promised to the seller if future targets are met, included in the price at fair value.'],
    ['In-process research and development', 'An unfinished project acquired in a combination and recorded as an intangible asset at fair value.'],
    ['Noncontrolling interest', 'The share of a subsidiary’s equity and profit that belongs to outside owners.'],
    ['Full goodwill', 'Goodwill measured for the whole company, including the outside owners’ share.'],
    ['Partial goodwill', 'Goodwill measured for the parent’s share only; allowed under IFRS, not under US GAAP.'],
    ['Recoverable amount', 'The higher of value in use and fair value less costs of disposal.'],
    ['Bargain purchase', 'An acquisition at a price below the fair value of net identifiable assets, giving an immediate gain.'],
    ['Variable interest entity', 'An entity controlled through contracts and exposure to losses, not through votes.'],
    ['Primary beneficiary', 'The party that must consolidate a variable interest entity because it has the power and the significant exposure.'],
    ['Securitisation', 'Raising cash by transferring receivables or loans to a special purpose entity that sells notes to investors.']
  ],
  checks: [
    ['40/1.05+40/1.05**2+1040/1.05**3', '972.768'],
    ['(40/1.05+40/1.05**2+1040/1.05**3)*0.05', '48.638'],
    ['(40/1.05+40/1.05**2+1040/1.05**3)*0.05-40', '8.638'],
    ['1040/1.05**2+40/1.05', '981.406'],
    ['(1040/1.05**2+40/1.05)*0.05', '49.070'],
    ['1040/1.05', '990.476'],
    ['985-1040/1.05', '−5.476'],
    ['(1040/1.05**2+40/1.05)*0.05+985-1040/1.05', '43.594'],
    ['990-(1040/1.05**2+40/1.05)', '8.594'],
    ['990-(40/1.05+40/1.05**2+1040/1.05**3)', '17.232'],
    ['40+990-(40/1.05+40/1.05**2+1040/1.05**3)', '57.232'],
    ['40-5', '35.000'],
    ['985+80-(40/1.05+40/1.05**2+1040/1.05**3)', '92.232'],
    ['590-500+12', '102'],
    ['0.015*0.4*1000', '6'],
    ['0.08*0.4*1000', '32'],
    ['1000*0.4-32', '368'],
    ['600*0.05', '30'],
    ['0.045*0.4*1000', '18'],
    ['981.406-950', '31.406'],
    ['981.406-950-20', '11.406'],
    ['120+0.3*(50-20)', '129'],
    ['120+0.3*(50-20)+0.3*(60-25)', '139.5'],
    ['120+0.3*(50+60-20-20-25-10)', '130.5'],
    ['0.3*(50+60-20)', '27'],
    ['0.3*(20+25+10)', '16.5'],
    ['200-0.25*480', '80'],
    ['0.25*(8+40+40+30)', '29.5'],
    ['200-0.25*(480+8+40+40+30)', '50.5'],
    ['0.25*64-2-0.25*40/10-0.25*40/8', '11.75'],
    ['200+11.75-0.25*24', '205.75'],
    ['0.25*72-2.25', '15.75'],
    ['0.25*(480+40+44)+8+7.5+7.5+50.5', '214.50'],
    ['2+2.25', '4.25'],
    ['480+64-24+72-28', '564'],
    ['0.25*564', '141'],
    ['8+7.5+7.5+50.5', '73.5'],
    ['(60-45)*0.4*0.25', '1.50'],
    ['(40-30)*0.5*0.25', '1.25'],
    ['0.25*(80-6-5)-2.25', '15.00'],
    ['214.5+0.25*(80-6-5)-2.25-7.5', '222.00'],
    ['214.5-Math.max(190,185-2)', '24.5'],
    ['214.5-185', '29.5'],
    ['240-222', '18'],
    ['340+12-255', '97'],
    ['235-222', '13'],
    ['20+40+60+190+50+15', '375'],
    ['375-30-85-5', '255'],
    ['340-255', '85'],
    ['340-150', '190'],
    ['255-150', '105'],
    ['120+20+180+40+200+60+800+190+50+15+85', '1,760'],
    ['150+30+450+85+5', '720'],
    ['200+10*33', '530'],
    ['700+340', '1,040'],
    ['0.2*272/0.8', '68'],
    ['272/0.8-255', '85'],
    ['0.2*255', '51'],
    ['272-0.8*255', '68'],
    ['1760-17', '1,743'],
    ['180+535+5+108+464+400+51', '1,743'],
    ['200+8*33', '464'],
    ['108+464+400', '972'],
    ['10+4+5-1', '18'],
    ['1000+300-30', '1,270'],
    ['600+180-30+10', '760'],
    ['80+15+4+5', '104'],
    ['27+5-1', '31'],
    ['1270-760-104-210-31', '165'],
    ['0.2*(40-18)', '4.4'],
    ['143+0.8*22', '160.6'],
    ['120+143+12-50', '225'],
    ['270+220+250+986+45+15+85', '1,871'],
    ['180+534+5+572+510.6+69.4', '1,871'],
    ['400+160.6-50', '510.6'],
    ['68+4.4-3', '69.4'],
    ['180+40+85+35', '340'],
    ['340-Math.max(290,300-6)', '46'],
    ['340-300', '40'],
    ['22*180/220', '18'],
    ['85+18+4', '107'],
    ['0.8*46', '36.8'],
    ['0.2*46', '9.2'],
    ['68/0.8', '85'],
    ['450/700', '0.643'],
    ['1300+90', '1,390'],
    ['540/700', '0.771'],
    ['180/1000*365', '65.7'],
    ['80/1000*365', '29.2'],
    ['1000+0.5*400', '1,200'],
    ['170+0.5*50', '195'],
    ['1300-100+160', '1,360'],
    ['1300-100+320', '1,520'],
    ['143+0.5*40', '163'],
    ['163/1000*100', '16.3'],
    ['163/1200*100', '13.6'],
    ['163/1400*100', '11.6'],
    ['163/1300*100', '12.5'],
    ['163/1360*100', '12.0'],
    ['163/1520*100', '10.7'],
    ['163/700*100', '23.3'],
    ['1000/1300', '0.77'],
    ['1200/1360', '0.88'],
    ['1400/1520', '0.92'],
    ['600/700', '0.86'],
    ['660/700', '0.94'],
    ['720/800', '0.90'],
    ['720/700', '1.03'],
    ['170/27', '6.3'],
    ['195/32', '6.1'],
    ['220/37', '5.9'],
    ['183/1400*100', '13.1'],
    ['165/1760*100', '9.38'],
    ['165/1743*100', '9.47'],
    ['165/1040*100', '15.87'],
    ['165/1023*100', '16.13'],
    ['535/1040', '0.514'],
    ['535/1023', '0.523'],
    ['(1270/960-1)*100', '32.3'],
    ['960+290-25', '1,225'],
    ['(1270/1225-1)*100', '3.7']
  ]
});
