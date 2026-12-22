/* Level I Equity Investments, Learning Module 6: Discounted Cash Flow (DCF) and Growth Models.
   Original teaching text written for this site. */
LESSON('r1-equity-06', {
  minutes: 95,
  why: 'A share gives you no promise: no fixed payment, no end date, no money back. Yet it has a value, because it entitles you to a slice of the cash a company will produce. This chapter turns that idea into numbers. You will value one bakery company from start to finish with four different models, find that they agree, and then learn where each one breaks. Level II equity valuation is built directly on these pages.',
  before: ['r1-quant-04', 'r1-fsa-05', 'r1-equity-05'],
  outcomes: [
    'Contrast the inputs of the dividend discount, free cash flow to equity, free cash flow to the firm and residual income models, and explain the steps for valuing equity with a present value model',
    'Calculate and interpret the intrinsic value of a share with present value models that assume constant growth in cash flow or several stages of growth',
    'Explain the weaknesses of assuming constant growth, or several stages of growth, in a present value model',
    'Calculate the intrinsic value of a non-callable, non-convertible preferred share and describe how call, put and conversion features change that value'
  ],
  /* the path through the chapter: each part says why it comes where it does */
  parts: [
    { from: 'cash-to-value', h: 'The idea', why: 'Before any formula, settle what is being discounted, at what rate, and why.' },
    { from: 'finite-holding', h: 'Value the dividends', why: 'Dividends are the cash a shareholder actually receives, so the first model is built on them, from one year up to forever.' },
    { from: 'gordon', h: 'Let the dividend grow', why: 'Ordinary dividends rarely stay level, so growth comes in next: one steady rate first, then rates that change with age.' },
    { from: 'fcfe', h: 'Use other cash flows', why: 'Some companies pay no sensible dividend, so the same method is applied to free cash flow and residual income.' },
    { from: 'shortcomings', h: 'Judge the answer', why: 'With every model in hand, you can see what they share: where they fail, and which one fits which company.' }
  ],
  sections: [
    { id: 'cash-to-value', h: 'A share is worth the cash it will bring its owner', q: 'What makes a share worth anything at all?',
      link: 'Every model in this chapter is one idea in different clothes, so we start with the idea and the steps that never change.',
      los: [0], blocks: [
      { h3: 'What you are buying' },
      { p: 'When you buy a share you buy a small piece of a company. The piece is useful to you because of the cash it can bring: payments the company makes to you, and the price someone else pays you when you sell. No cash, now or later, would mean no value.' },
      { eg: 'Imagine buying a vending machine in a train station. You would not ask what colour it is. You would ask how much cash it will hand you each year, how sure that cash is, and how long the machine will last. Then you would work out the most you should pay today. A share is the same purchase with a longer life and a foggier future.' },
      { h3: 'Three questions about every cash flow' },
      { list: [
        '**How much?** A forecast of the cash in each future period.',
        '**When?** Cash next year is worth more than the same cash in ten years, because you can invest the earlier cash.',
        '**How risky?** The less certain the cash, the higher the return you insist on, and the less you pay for it today.'
      ] },
      { p: 'You met the tool that joins the three in the time value of money chapter: **discounting**. A cash flow due in `t` years is worth `CF_t ÷ (1 + r)^t` today, where `r` is the yearly return you require. Add up the discounted amounts and you have a value for the whole stream.' },
      { formula: 'V_0 = CF_1 ÷ (1 + r) + CF_2 ÷ (1 + r)^2 + CF_3 ÷ (1 + r)^3 + ...', name: 'Every present value model', vars: [['V_0', 'intrinsic value today'], ['CF_t', 'expected cash flow at the end of year t'], ['r', 'required rate of return for that cash flow, as a decimal']], where: 'The dots matter: a share has no maturity date, so the stream has no agreed end.' },
      { def: ['Intrinsic value', 'What an asset is worth based on its own expected cash flows and their risk, whatever price the market shows today. It is an estimate made by an analyst, not a fact that can be looked up.'] },
      { def: ['Discounted cash flow (DCF) model', 'Any model that estimates value as the present value of expected future cash flows. Another name is a present value model.'] },
      { h3: 'The rate that belongs to shareholders' },
      { p: 'The **required return on equity** is the least return shareholders accept for the risk they carry. The usual way to estimate it is the capital asset pricing model, taught in its own chapter: the risk-free rate plus beta times the extra return shares are expected to earn over the risk-free rate.' },
      { worked: { title: 'Worked example: the required return for our bakery', setup: 'We follow one invented company all chapter: Ashcombe Bakeries, a steady chain of bread shops. The risk-free rate is 3.5%, Ashcombe’s beta is 1.1 and the equity risk premium is 5%.',
        steps: [
          'Reward for risk: `1.1 × 5% = 5.5%`',
          'Add the risk-free rate: `r = 3.5% + 5.5% = **9%**`'
        ],
        answer: 'Shareholders want 9% a year from Ashcombe. We use this rate until the end of the chapter.' } },
      { h3: 'The process, step by step' },
      { p: 'Whatever cash flow you choose, the work runs in the same order. Exam questions often test the order in words, so it is worth knowing as a list.' },
      { fig: { type: 'flow', title: 'Valuing a share with a present value model', steps: [['1. Understand', 'The business, its industry and its strategy'], ['2. Forecast', 'Sales, profit and cash for the years ahead'], ['3. Choose', 'The cash flow that fits this company, and its growth pattern'], ['4. Discount', 'At the required return that matches that cash flow'], ['5. Decide', 'Compare the value with the price, and test the assumptions']] } },
      { p: 'The last step gives the decision. If intrinsic value is above the market price, the share looks **undervalued**. If it is below, the share looks **overvalued**. If they are about equal, it looks **fairly valued**. Because the value is an estimate, a careful analyst wants a clear gap before acting on it.' },
      { trap: 'An undervalued share is one whose value is above its price, not one whose price has recently fallen. Questions like to offer “the price dropped 30%” as if it settled the matter.' },
      { key: 'A share is worth the present value of the cash it is expected to bring, discounted at a rate that matches the risk of that cash.' }
    ] },

    { id: 'four-cash-flows', h: 'Four models, four things to discount', q: 'Which cash do we count?',
      link: 'You have the method: forecast cash and discount it. The method leaves one gap, namely which cash, and there are four sensible answers.',
      los: [0], blocks: [
      { h3: 'One café, four answers' },
      { eg: 'Your cousin owns a café and has a bank loan. How much does the café “make”? You could count the cash your cousin takes home. Or the cash your cousin could take home without hurting the café. Or the cash the café makes before the bank gets its share. Or the profit left after charging for the cousin’s own savings tied up in it. All four are fair answers, and each leads to a valuation model.' },
      { h3: 'The four measures' },
      { list: [
        '**Dividends:** cash the company actually pays to its shareholders. Used in the **dividend discount model (DDM)**.',
        '**Free cash flow to equity (FCFE):** cash the company could pay to shareholders after running costs, taxes, investment, and payments to and from lenders. What is paid may be more or less.',
        '**Free cash flow to the firm (FCFF):** cash left after running costs, taxes and investment, but before anything goes to lenders. It belongs to lenders and shareholders together.',
        '**Residual income:** profit left for shareholders after a charge for the equity money they have in the business. It is not a cash flow at all, but a present value model can still be built on it.'
      ] },
      { h3: 'Match the rate to the owner of the cash' },
      { p: 'Three of the four belong to shareholders alone, so they are discounted at the required return on equity. FCFF belongs to everyone who funds the company, so it is discounted at the blended rate all of them require: the **weighted average cost of capital (WACC)**, from the capital structure chapter. It gives the value of the whole firm, and debt must then be taken off to reach the value of the shares.' },
      { table: { caption: 'What goes into each model and what comes out', head: ['Model', 'Flow discounted', 'Discount rate', 'First result', 'To reach equity value'], rows: [
        ['Dividend discount', 'Dividends expected', 'Required return on equity', 'Equity value', 'Nothing more to do'],
        ['FCFE', 'Cash that could be paid to shareholders', 'Required return on equity', 'Equity value', 'Nothing more to do'],
        ['FCFF', 'Cash for all providers of capital', 'WACC', 'Firm value', 'Subtract the value of debt (and preferred shares)'],
        ['Residual income', 'Net income minus a charge for equity', 'Required return on equity', 'Value above book', 'Add today’s book value of equity']
      ] } },
      { h3: 'What you must forecast for each' },
      { list: [
        '**DDM:** dividends per share and their growth. It needs the fewest inputs.',
        '**FCFE:** profit, non-cash charges, investment in long-term assets and working capital, and net borrowing.',
        '**FCFF:** the same operating and investment items, the tax rate and interest, plus the weights and costs behind the WACC and the value of debt.',
        '**Residual income:** starting book value of equity, future earnings and the required return on equity.'
      ] },
      { trap: 'The favourite swap in questions: FCFE with the WACC, or FCFF with the required return on equity. Ask who owns the cash. Shareholders only means the equity rate. Lenders and shareholders means the WACC.' },
      { tip: 'Read the last letter. FCF**E** goes with the cost of **e**quity. FCF**F** goes with the **f**irm-wide cost, the WACC.' },
      { key: 'Dividends, FCFE and residual income are discounted at the required return on equity; FCFF is discounted at the WACC and gives firm value, from which debt is subtracted.' }
    ] },

    { id: 'finite-holding', h: 'Holding a share for one year, or for a few', q: 'What should you pay if you plan to sell the share later?',
      link: 'Of the four, dividends are the easiest to picture, because they land in your account. So we begin with an investor who collects a few dividends and then sells.',
      los: [1], blocks: [
      { h3: 'One year' },
      { p: 'Suppose you will own a share for exactly one year. You receive two things, both at the end of that year: a dividend and the selling price. So today’s value is simply those two amounts, discounted for one year.' },
      { formula: 'V_0 = (D_1 + P_1) ÷ (1 + r)', name: 'One-period dividend discount model', vars: [['V_0', 'value of the share today'], ['D_1', 'dividend expected at the end of year 1'], ['P_1', 'price expected at the end of year 1, just after the dividend'], ['r', 'required return on equity']] },
      { worked: { title: 'Worked example: Ashcombe for one year', setup: 'Ashcombe is expected to pay a dividend of $2.08 in one year. You expect to sell the share for $43.26 straight afterwards. You require 9%.',
        steps: [
          'Cash at the end of the year: `$2.08 + $43.26 = $45.34`',
          'Discount one year: `45.34 ÷ 1.09 = **$41.60**`'
        ],
        answer: 'Pay $41.60 today and, if the forecasts come true, you earn exactly 9%. Pay less and you earn more than 9%. Pay more and you earn less.' } },
      { p: 'You can check that claim. At $41.60, the dividend is a return of `2.08 ÷ 41.60 = 5%`. The price gain is `43.26 ÷ 41.60 − 1 = 4%`. Together they make 9%. A share’s return always has these two parts: a dividend yield and a capital gain.' },
      { h3: 'Several years' },
      { p: 'A longer holding period adds more dividends. Each is discounted from its own date, and the selling price is discounted from the last date.' },
      { formula: 'V_0 = D_1 ÷ (1 + r) + D_2 ÷ (1 + r)^2 + ... + (D_n + P_n) ÷ (1 + r)^n', name: 'Multi-period dividend discount model', vars: [['D_t', 'dividend expected at the end of year t'], ['P_n', 'price expected at the end of year n, called the terminal price'], ['n', 'number of years the share is held']] },
      { fig: { type: 'timeline', title: 'Ashcombe held for three years: three dividends and a sale', from: 0, to: 3, unit: 'Year', flows: [[1, '+2.08', 'dividend'], [2, '+2.16', 'dividend'], [3, '+49.04', 'div + sale']], note: 'Year 3 brings the dividend of 2.25 and the selling price of 46.79.' } },
      { worked: { title: 'Worked example: Ashcombe for three years', setup: 'Expected dividends are $2.08, $2.16 and $2.25 at the ends of years 1, 2 and 3. The expected price at the end of year 3 is $46.79. The required return is 9%.',
        steps: [
          'Year 1: `2.08 ÷ 1.09 = 1.9083`',
          'Year 2: `2.16 ÷ 1.09^2 = 2.16 ÷ 1.1881 = 1.8180`',
          'Year 3: `(2.25 + 46.79) ÷ 1.09^3 = 49.04 ÷ 1.295029 = 37.8679`',
          'Add: `1.9083 + 1.8180 + 37.8679 = **$41.59**`'
        ],
        answer: 'About $41.59, the same as the one-year answer apart from rounding in the forecasts. The next section shows why the holding period made no difference.' } },
      { tip: 'On a BA II Plus, use the cash flow keys: CF0 = 0, C01 = 2.08, C02 = 2.16, C03 = 49.04, then NPV with an interest rate of 9 and compute. Put the last dividend and the selling price together in one entry.' },
      { trap: 'The first dividend counted is `D_1`, the one still to come. A dividend that has just been paid went to the previous owner. It never appears in the sum, however prominently the question prints it.' },
      { key: 'For a limited holding period, value is the present value of the dividends you will collect plus the present value of the price you will sell at.' }
    ] },

    { id: 'infinite-dividends', h: 'Why the selling price is really more dividends', q: 'Where does the future selling price come from?',
      link: 'The sums so far leaned on a selling price that we simply made up. A price needs a reason, and finding it leads to the general model.',
      los: [1], blocks: [
      { h3: 'Ask the next buyer' },
      { p: 'You plan to sell in one year for $43.26. Why would anyone pay that? Because the buyer has done your sum too: the dividend in year 2 plus the price in year 2, discounted for one year. And that price rests on the year after. Follow the chain and every selling price turns into later dividends.' },
      { eg: 'Think of a flat with a tenant, sold from landlord to landlord. Each landlord pays the last one because of the rent still to come. The price tags pass from hand to hand, but the only fresh money entering the chain is the rent.' },
      { h3: 'The same thing in symbols' },
      { list: [
        'Your value today: `V_0 = (D_1 + P_1) ÷ (1 + r)`',
        'The next buyer’s value: `P_1 = (D_2 + P_2) ÷ (1 + r)`',
        'Put the second line into the first: `V_0 = D_1 ÷ (1 + r) + (D_2 + P_2) ÷ (1 + r)^2`',
        'Replace `P_2` in the same way, then `P_3`, and so on. The price moves further away each time and the dividends pile up.'
      ] },
      { formula: 'V_0 = D_1 ÷ (1 + r) + D_2 ÷ (1 + r)^2 + D_3 ÷ (1 + r)^3 + ...', name: 'General dividend discount model', vars: [['D_1', 'dividend expected at the end of year 1, and so on'], ['r', 'required return on equity']], where: 'The dots mean the sum never stops, because a share has no maturity. There is no selling price left in it.' },
      { p: 'This is why one year and three years gave the same value for Ashcombe. The length of time you hold a share does not change what it is worth, as long as each selling price is itself based on the dividends that follow.' },
      { h3: 'How far ahead does the value sit?' },
      { p: 'Ashcombe’s dividends grow by 4% a year and are discounted at 9%. Each year’s dividend is therefore worth a little less today than the one before, and the pile fills up slowly. The picture shows how much of the $41.60 arrives within a given number of years.' },
      { fig: { type: 'line', title: 'Share of Ashcombe’s value paid by dividends up to each year', x: 'Years of dividends counted', y: 'Share of today’s value (%)', yMin: 0, xTicks: [1, 10, 20, 30, 40, 50], series: [{ name: 'Value so far', pts: [[1, 4.6], [5, 20.9], [10, 37.5], [20, 60.9], [30, 75.6], [40, 84.7], [50, 90.4]] }], marks: [{ x: 10, y: 37.5, label: '37.5% by year 10', below: true }] } },
      { p: 'Only 37.5% of the value comes from the first ten years. Even after fifty years about a tenth is still to come. This is normal for shares, and it is a warning: most of the value rests on years nobody can forecast in detail. So we need a simple pattern for the far future, and the rest of the chapter is about choosing one.' },
      { h3: 'What about a company that pays nothing today?' },
      { p: 'The model does not say that a company without dividends is worthless. It says that value depends on cash reaching shareholders **at some time**. A young company may pay nothing for years because it is investing, and pay a great deal later. Later dividends still count, only discounted more.' },
      { trap: 'If a statement says “the dividend discount model cannot value a share that will be sold next year”, it is wrong. The selling price already contains all the later dividends.' },
      { key: 'A selling price is the present value of the dividends after it, so a share is worth all its future dividends, whoever collects them.' }
    ] },

    { id: 'preferred', h: 'Preferred shares: the dividend that never changes', q: 'What is a fixed payment that never ends worth?',
      link: 'The general model asks for endless forecasts. The easiest endless pattern is a dividend that stays the same, and one real security has exactly that.',
      los: [3], blocks: [
      { h3: 'What a preferred share pays' },
      { p: 'A **preferred share** (or preference share) usually pays a fixed dividend, stated as a percentage of its **par value**, the face amount printed in its terms. It is paid before ordinary shareholders receive anything. Many preferred shares have no maturity date. If the company cannot call it back and the holder cannot convert it, the owner simply holds an endless level payment.' },
      { eg: 'It is like a promise of $3 on every birthday, forever, passed on to whoever owns the promise. To produce $3 a year at an interest rate of 6% you would need $50 in the bank, untouched. So the promise is worth $50.' },
      { h3: 'The formula, and where it comes from' },
      { p: 'Turn the birthday example into symbols. A sum `V_0` invested at `r` earns `V_0 × r` each year. If you take out exactly those earnings, the sum lasts forever. So to pay `D` a year forever you need `V_0 × r = D`. Divide both sides by `r`.' },
      { formula: 'V_0 = D ÷ r', name: 'Non-callable, non-convertible perpetual preferred share', vars: [['D', 'fixed dividend per period = dividend rate × par value'], ['r', 'required return on the preferred share for the same period']], where: 'This is a level perpetuity, or the dividend discount model with zero growth.' },
      { worked: { title: 'Worked example: Ashcombe’s perpetual preferred share', setup: 'Ashcombe has a preferred share with a par value of $50 and a dividend rate of 5.6%, paid once a year, with no maturity. It is non-callable and non-convertible. Investors require 7%.',
        steps: [
          'Dividend: `0.056 × $50 = $2.80` a year',
          'Value: `2.80 ÷ 0.07 = **$40.00**`'
        ],
        answer: 'The share is worth $40, which is below its $50 par value. The reason is that it pays 5.6% of par while investors want 7%, so they pay less than par.' } },
      { p: 'The comparison works as it does for bonds. If the dividend rate equals the required return, value equals par. If the dividend rate is lower, value is below par. If it is higher, value is above par.' },
      { h3: 'Which required return?' },
      { p: 'Use the return required on the preferred share itself, not on the ordinary share. Preferred holders are paid after lenders but before ordinary shareholders, so their risk lies between the two, and usually so does their return. At Ashcombe the debt costs 6%, the preferred share 7% and the ordinary share 9%.' },
      { h3: 'A preferred share with a maturity date' },
      { p: 'Some preferred shares are paid back at par on a set date. These are **term** (or retractable) shares. Then there is no perpetuity. There is a run of equal dividends and one final repayment, just like a bond with annual coupons.' },
      { worked: { title: 'Worked example: the same share with 10 years to run', setup: 'Keep the $2.80 dividend and the 7% required return, but let the $50 par value be repaid at the end of year 10.',
        steps: [
          'Value of 1 a year for 10 years at 7%: `(1 − 1.07^(−10)) ÷ 0.07 = 7.023582`',
          'Dividends: `2.80 × 7.023582 = 19.6660`',
          'Repayment of par: `50 ÷ 1.07^10 = 50 ÷ 1.967151 = 25.4175`',
          'Add: `19.6660 + 25.4175 = **$45.08**`',
          'Calculator: enter 10 in N, 7 in I/Y, 2.80 in PMT and 50 in FV, then compute PV. The display shows −45.08, and the minus sign only means money paid out.'
        ],
        answer: 'The dated share is worth $45.08, more than the $40.00 perpetual one. The holder waits only ten years for $50, instead of being locked into a low dividend forever.' } },
      { trap: 'The dividend rate applies to **par**, not to the market price. A 5.6% preferred share with $50 par pays $2.80 whether it trades at $40 or $60.' },
      { trap: 'If dividends are quarterly, use the quarterly dividend with the quarterly required return. Mixing a quarterly dividend with an annual rate gives a value four times too small.' },
      { key: 'A plain perpetual preferred share is worth its fixed dividend divided by its own required return, `V_0 = D ÷ r`.' }
    ] },

    { id: 'preferred-features', h: 'Call, put and conversion features', q: 'What if someone has the right to change the deal?',
      link: 'The value of $40.00 assumed that the payments run on untouched. Many preferred shares give one side the right to alter them, and a right is worth something to whoever holds it.',
      los: [3], blocks: [
      { h3: 'Ask who holds the right' },
      { p: 'A **contingency feature** is a term that lets one side act if it suits them: “if this happens, I may do that”. The side that holds the right will use it only when it gains, and the gain comes from the other side. That single thought tells you the direction every time.' },
      { eg: 'You rent out a room. If the tenant may leave at any time, you want a higher rent to make up for it. If you may end the lease at any time, the tenant wants a lower rent. The party without the right asks to be paid for giving it.' },
      { list: [
        '**Callable:** the **issuer** may buy the share back at a set call price. Bad for the investor, so the share is worth less than a plain one.',
        '**Putable:** the **investor** may sell the share back to the issuer at a set price. Good for the investor, so it is worth more.',
        '**Convertible:** the **investor** may swap the share for a set number of ordinary shares. Good for the investor, so it is worth more.'
      ] },
      { formula: 'Callable value = Plain value − Value of the call right; Putable value = Plain value + Value of the put right; Convertible value = Plain value + Value of the conversion right', name: 'How the features change value', vars: [['Plain value', 'value of the same share with no such feature, from `V = D ÷ r`']], where: 'Putting a price on the right itself needs an option model, which is beyond this chapter. The direction is what you must know.' },
      { h3: 'Callable: the issuer takes away your good fortune' },
      { p: 'When required returns fall, a plain preferred share rises in value, because its fixed dividend now looks generous. That is exactly when the issuer wants to buy it back and sell a new share with a lower dividend. The holder loses the gain and has to reinvest at the new lower return.' },
      { worked: { title: 'Worked example: required returns fall to 5%', setup: 'Compare Ashcombe’s plain preferred share, which pays $2.80, with a version the company may call today at $50.',
        steps: [
          'Plain share: `2.80 ÷ 0.05 = $56.00`',
          'Callable share: Ashcombe can pay $50 for something worth $56, so it calls',
          'What the holder misses: `56 − 50 = **$6.00**`'
        ],
        answer: 'No investor would pay much above $50 for the callable share, because it can be taken away for $50. The call price acts like a ceiling.' } },
      { fig: { type: 'line', title: 'A plain preferred share against a call price of $50', x: 'Required return (%)', y: 'Value ($)', xTicks: [4, 5, 6, 7, 8], series: [{ name: 'Plain share', pts: [[4, 70], [5, 56], [5.6, 50], [7, 40], [8, 35]] }, { name: 'Call price', dash: true, pts: [[4, 50], [8, 50]] }], note: 'Below a required return of 5.6% the plain share climbs past 50, and that is where a call right starts to bite.' } },
      { p: 'So investors accept a callable share only if it offers something extra, usually a higher dividend rate. Compared with a similar plain share, a callable one has a lower price for the same dividend and therefore a higher yield.' },
      { h3: 'Putable: the investor has a safety net' },
      { p: 'Now let required returns rise to 8%. The plain share falls to `2.80 ÷ 0.08 = $35.00`. If the holder may sell it back to Ashcombe at $45, the holder does so and is $10.00 better off than the owner of the plain share. The put price acts like a floor, as long as the issuer is able to pay. Investors accept a lower dividend for that comfort.' },
      { h3: 'Convertible: the investor can join the owners' },
      { p: 'Suppose each preferred share can be exchanged for 1.2 ordinary Ashcombe shares, and an ordinary share is worth $41.60. Converting now gives `1.2 × 41.60 = $49.92`. That beats the $40.00 plain value, so the convertible share must be worth at least $49.92. If the ordinary share does badly, the holder keeps the preferred dividend instead.' },
      { table: { caption: 'Contingency features at a glance', head: ['Feature', 'Who holds the right', 'Used when', 'Value against a plain share', 'Dividend rate at issue'], rows: [
        ['Callable', 'Issuer', 'Required returns fall', 'Lower', 'Higher'],
        ['Putable', 'Investor', 'Required returns rise', 'Higher', 'Lower'],
        ['Convertible', 'Investor', 'Ordinary share price rises', 'Higher', 'Lower']
      ] } },
      { trap: 'Do not apply `D ÷ r` to a callable or convertible share and stop. The formula is for a non-callable, non-convertible share. For a callable share it overstates value; for a putable or convertible share it understates it.' },
      { key: 'A right held by the issuer (call) lowers a preferred share’s value; a right held by the investor (put, conversion) raises it.' }
    ] },

    { id: 'gordon', h: 'The Gordon growth model', q: 'What if the dividend grows at a steady pace?',
      link: 'A level dividend suits a preferred share. An ordinary share is different: as sales, prices and profits rise, so should its dividend. The next easiest pattern is steady growth.',
      los: [1], blocks: [
      { h3: 'One growth rate, forever' },
      { p: 'The **Gordon growth model**, also called the constant growth model, assumes that the dividend rises by the same percentage every year without end. If the dividend just paid is `D_0`, next year’s is `D_0 × (1 + g)`, the one after is `D_0 × (1 + g)^2`, and so on.' },
      { eg: 'Picture walking up an escalator that is running down. Growth is your steps up: each year’s dividend is a little bigger. Discounting is the escalator: each year further away makes a dividend worth a little less today. If the escalator is faster than you, the dividends shrink towards nothing in today’s money, and even an endless line of them adds up to a limited sum.' },
      { h3: 'Building the formula line by line' },
      { p: 'Let `k` stand for `(1 + g) ÷ (1 + r)`: the growth in one year, brought back by one year of discounting. For Ashcombe, `k = 1.04 ÷ 1.09 = 0.954128`. Each dividend is worth 0.954128 times the one before it, in today’s money.' },
      { list: [
        'Write out the sum: `V_0 = D_0 × k + D_0 × k^2 + D_0 × k^3 + ...`',
        'Multiply every term by `k`: `k × V_0 = D_0 × k^2 + D_0 × k^3 + ...`',
        'Subtract the second line from the first. Everything cancels except one term: `V_0 − k × V_0 = D_0 × k`',
        'Take out `V_0`: `V_0 × (1 − k) = D_0 × k`',
        'Put `k` back in: `V_0 × (r − g) ÷ (1 + r) = D_0 × (1 + g) ÷ (1 + r)`',
        'The `(1 + r)` is on both sides and drops out: `V_0 × (r − g) = D_0 × (1 + g)`'
      ] },
      { formula: 'V_0 = D_0 × (1 + g) ÷ (r − g) = D_1 ÷ (r − g)', name: 'Gordon growth model', vars: [['D_0', 'dividend just paid'], ['D_1', 'dividend expected in one year'], ['r', 'required return on equity'], ['g', 'constant growth rate of dividends, forever']], where: 'It works only if r is greater than g. With `g = 0` it becomes `D ÷ r`, the preferred share formula.' },
      { worked: { title: 'Worked example: Ashcombe with steady growth', setup: 'Ashcombe has just paid a dividend of $2.00. Dividends are expected to grow by 4% a year forever. The required return is 9%.',
        steps: [
          'Next dividend: `D_1 = 2.00 × 1.04 = 2.08`',
          'Gap between return and growth: `r − g = 0.09 − 0.04 = 0.05`',
          'Value: `2.08 ÷ 0.05 = **$41.60**`'
        ],
        answer: 'The share is worth $41.60. This is the figure behind the earlier sections, reached now with one division.' } },
      { p: 'How much of that comes from growth? If the $2.00 dividend never grew, the share would be worth `2.00 ÷ 0.09 = $22.22`. Steady growth of only 4% a year adds the other `41.60 − 22.22 = $19.38`, which is nearly half the value.' },
      { h3: 'The value at a later date' },
      { p: 'The formula always gives the value **one period before** the dividend on top. Put in the dividend of year 1 and you get the value today. Put in the dividend of year 6 and you get the value at the end of year 5. This matters a great deal in the multistage models ahead.' },
      { formula: 'V_n = D_(n+1) ÷ (r − g)', name: 'Gordon value at the end of year n', vars: [['V_n', 'value at the end of year n, just after that year’s dividend'], ['D_(n+1)', 'the dividend one year later']] },
      { p: 'For Ashcombe at the end of year 1, `D_2 = 2.08 × 1.04 = 2.1632`, so the value is `2.1632 ÷ 0.05 = $43.26`. That is the selling price we were handed in the one-year example. It is 4% above $41.60: in this model, the value grows at the same rate as the dividend.' },
      { h3: 'What the model quietly assumes' },
      { list: [
        'Dividends are a sensible measure of what the company can pay its owners.',
        'The growth rate `g` never changes.',
        'The required return `r` never changes.',
        '`r` is greater than `g`.'
      ] },
      { p: 'These fit a mature, stable, dividend-paying company in an industry that moves roughly with the economy: a bakery chain, a water supplier, a maker of soap. They do not fit a young company growing at 25% a year. The growth rate may be negative, though. If Ashcombe’s dividend were expected to shrink by 3% a year, the value would be `2.00 × 0.97 ÷ (0.09 + 0.03) = 1.94 ÷ 0.12 = $16.17`.' },
      { trap: 'Read the timing words. “Just paid”, “last year’s” or “current” dividend means `D_0`, so multiply by `1 + g`. “Expected”, “next year’s” or “will pay” means `D_1`, so do not. Using 2.00 instead of 2.08 gives $40.00, and that wrong answer will be one of the options.' },
      { key: 'With steady growth forever, `V_0 = D_1 ÷ (r − g)`: next year’s dividend divided by the gap between required return and growth.' }
    ] },

    { id: 'growth-source', h: 'Where the growth rate comes from', q: 'How fast can a dividend keep growing?',
      link: 'The model gave a clean answer because it was handed 4%. That one number supplied nearly half the value, so it needs a source.',
      los: [1], blocks: [
      { h3: 'Growth has to be paid for' },
      { p: 'A bakery chain that wants more profit next year needs another shop, and the shop costs money. One source of money is profit the company does not pay out. So growth depends on two things: how much profit is kept, and how much profit each dollar kept will earn.' },
      { eg: 'You have 100 fruit trees. Each year you eat some fruit and plant the rest. How fast the orchard grows depends on the share you plant and on how many new trees each planted fruit gives. Eat everything and the orchard stays at 100 trees.' },
      { h3: 'Two ratios' },
      { def: ['Retention rate (`b`)', 'The share of earnings kept in the business: 1 minus the dividend payout ratio. If a company earns $3.00 and pays $2.00, the payout ratio is two thirds and the retention rate is one third.'] },
      { def: ['Return on equity (ROE)', 'Net income divided by the book value of shareholders’ equity, here measured at the start of the year. It shows what each dollar of owners’ money earns.'] },
      { h3: 'From ratios to growth' },
      { p: 'Take equity of 100 at the start of a year. It earns `100 × ROE`. A share `b` of that is kept, so equity grows by `100 × b × ROE`, which is a growth rate of `b × ROE`. If ROE stays the same, earnings are the same percentage of a larger base, so they grow at that rate too. If the payout ratio stays the same, so do dividends.' },
      { formula: 'g = b × ROE', name: 'Sustainable growth rate', vars: [['g', 'growth rate that can be kept up without issuing new shares'], ['b', 'retention rate = 1 − dividend payout ratio'], ['ROE', 'return on equity']], where: 'It assumes a steady ROE, a steady payout ratio, a steady mix of debt and equity, and no new shares sold.' },
      { worked: { title: 'Worked example: Ashcombe’s growth rate', setup: 'Last year Ashcombe started with book equity of $25.00 a share, earned $3.00 a share and paid $2.00 a share.',
        steps: [
          'Return on equity: `3.00 ÷ 25.00 = 12%`',
          'Retention rate: `b = 1 − 2.00 ÷ 3.00 = 1 ÷ 3`',
          'Growth: `g = 12% ÷ 3 = **4%**`',
          'Check with the book value: `25.00 + 1.00 = 26.00`, and `26.00 ÷ 25.00 − 1 = 4%`'
        ],
        answer: 'Ashcombe can grow by 4% a year from its own profits. This year it starts with $26.00 of book equity, so it should earn `26.00 × 12% = $3.12` and pay two thirds of that, `$2.08`.' } },
      { h3: 'Does keeping more profit raise the value?' },
      { p: 'Keeping more profit raises growth but cuts the dividend today. Which effect wins depends on whether the company earns more on the money than shareholders require. Take Ashcombe’s book equity of $26.00 and required return of 9%, and compare keeping a third of earnings with keeping half.' },
      { table: { caption: 'Value per share under two retention rates (book equity $26.00, `r = 9%`)', head: ['ROE', 'Keep one third', 'Keep one half', 'Keeping more...'], rows: [
        ['12% (above r)', '`2.08 ÷ (0.09 − 0.04) = $41.60`', '`1.56 ÷ (0.09 − 0.06) = $52.00`', 'raises value'],
        ['9% (equal to r)', '`1.56 ÷ (0.09 − 0.03) = $26.00`', '`1.17 ÷ (0.09 − 0.045) = $26.00`', 'changes nothing'],
        ['6% (below r)', '`1.04 ÷ (0.09 − 0.02) = $14.86`', '`0.78 ÷ (0.09 − 0.03) = $13.00`', 'lowers value']
      ] } },
      { p: 'Growth is therefore not good in itself. It adds value only when each dollar kept earns more than shareholders could earn elsewhere at the same risk. A company with a 6% ROE and a 9% required return serves its owners better by handing the money back.' },
      { h3: 'Other ways to estimate growth' },
      { list: [
        '**The company’s own history.** If the dividend rose from $1.65 to $2.00 in five years, growth was `(2.00 ÷ 1.65)^(1/5) − 1 = 3.92%` a year.',
        '**The industry.** Use the typical growth rate of similar mature companies.',
        '**Analysts’ forecasts.** Useful for the next few years, and often too hopeful beyond them.'
      ] },
      { p: 'Whatever the source, apply one ceiling. A growth rate that lasts forever cannot stay above the long-run growth of the whole economy, because the company would in the end be larger than the economy it belongs to.' },
      { trap: 'Questions often give the **payout** ratio and wait for you to use it as `b`. With a 60% payout and a 10% ROE, growth is `0.40 × 10% = 4%`, not 6%.' },
      { key: 'Sustainable growth is the retention rate times return on equity, and keeping profit adds value only when ROE is above the required return.' }
    ] },

    { id: 'sensitivity', h: 'How sensitive the answer is, and running the model backwards', q: 'What if our growth rate is slightly wrong?',
      link: 'You have a growth rate with a reason behind it, but it is still an estimate. Before trusting $41.60, find out how much it moves when an input moves.',
      los: [1, 2], blocks: [
      { h3: 'A small gap on the bottom' },
      { p: 'The model divides by `r − g`. For Ashcombe that gap is 5 percentage points. Raise growth by only 1 point and the gap shrinks to 4 points, a fifth smaller. Dividing by a number a fifth smaller makes the answer a quarter larger, before the dividend itself has changed.' },
      { table: { caption: 'Ashcombe’s value per share for different inputs (`D₀ = $2.00`)', head: ['Required return', '`g = 3%`', '`g = 4%`', '`g = 5%`'], rows: [
        ['8%', '$41.20', '$52.00', '$70.00'],
        ['9%', '$34.33', '$41.60', '$52.50'],
        ['10%', '$29.43', '$34.67', '$42.00']
      ] } },
      { p: 'Move both inputs by a single point and the value runs from $29.43 to $70.00. No honest analyst can forecast either input to within a point. That is why a value from this model should be shown as a range, not one figure.' },
      { h3: 'When growth gets close to the required return' },
      { p: 'Hold the required return at 9% and let growth climb. The value rises slowly, then steeply, then without limit.' },
      { fig: { type: 'line', title: 'Ashcombe’s value as growth nears the 9% required return', x: 'Constant growth rate (%)', y: 'Value per share ($)', yMin: 0, xTicks: [0, 2, 4, 6, 8], series: [{ name: 'Value', pts: [[0, 22.22], [1, 25.25], [2, 29.14], [3, 34.33], [4, 41.6], [5, 52.5], [6, 70.67], [7, 107], [8, 216]] }], marks: [{ x: 4, y: 41.6, label: '41.60 at 4%' }], note: 'At 8% growth the value is $216.00, more than five times the value at 4%.' } },
      { list: [
        '**Growth just below `r`:** the value is huge and meaningless, since a tiny change in either input changes it wildly.',
        '**Growth equal to `r`:** the formula divides by zero. Every dividend is worth the same today, and an endless line of equal amounts has no limit.',
        '**Growth above `r`:** the formula gives a negative number. At `g = 10%` it gives `2.20 ÷ (−0.01) = −$220.00`. A share cannot be worth less than nothing. The formula has broken, because its algebra needed dividends that shrink in today’s money.'
      ] },
      { p: 'The cure is not to nudge `g` down until the answer looks nice. High growth is real, but it is temporary, so it needs a model with more than one stage. That comes next.' },
      { h3: 'Backwards: the growth the market expects' },
      { p: 'So far the inputs gave a value. You can also start from the market price and ask what it implies. Suppose Ashcombe trades at $38.00. Set the price equal to the model and solve for growth.' },
      { list: [
        'Start: `P_0 = D_0 × (1 + g) ÷ (r − g)`',
        'Multiply by the gap: `P_0 × r − P_0 × g = D_0 + D_0 × g`',
        'Put the growth terms together: `P_0 × r − D_0 = g × (P_0 + D_0)`',
        'Divide: `g = (P_0 × r − D_0) ÷ (P_0 + D_0)`'
      ] },
      { formula: 'g = (P_0 × r − D_0) ÷ (P_0 + D_0); r = D_1 ÷ P_0 + g', name: 'Implied growth and implied return', vars: [['P_0', 'market price today'], ['D_0', 'dividend just paid'], ['D_1', 'dividend expected in one year']], where: 'If you are given `D₁`, implied growth is simpler: `g = r − D₁ ÷ P₀`.' },
      { worked: { title: 'Worked example: what a price of $38.00 implies', setup: 'Ashcombe trades at $38.00, has just paid $2.00 and has a required return of 9%. Our own growth forecast is 4%.',
        steps: [
          'Implied growth: `(38.00 × 0.09 − 2.00) ÷ (38.00 + 2.00) = 1.42 ÷ 40.00 = **3.55%**`',
          'Implied return, using our 4% growth: `2.08 ÷ 38.00 + 0.04 = 5.47% + 4% = **9.47%**`'
        ],
        answer: 'The market price is consistent with growth of 3.55%, less than our 4%. Or, if we are right about growth, a buyer at $38.00 can expect 9.47%, more than the 9% required. Both say the same as comparing $41.60 with $38.00: undervalued, if our inputs are right.' } },
      { p: 'The implied return formula is worth reading in words: expected return equals dividend yield plus growth. Growth here is also the expected yearly rise in the price.' },
      { trap: 'In `r = D_1 ÷ P_0 + g`, the yield uses the **next** dividend. Dividing the dividend just paid by the price gives `2.00 ÷ 38.00 = 5.26%`, which is too low.' },
      { key: 'The value depends on the small gap `r − g`, so slight changes in either input move it a lot, and the model fails completely when `g` reaches `r`.' }
    ] },

    { id: 'two-stage', h: 'Two-stage models: fast now, steady later', q: 'How do you value a company growing too fast to last?',
      link: 'One growth rate forever breaks down for fast growers. The repair is to forecast the fast years one by one, and use the Gordon model only once growth has settled.',
      los: [1], blocks: [
      { h3: 'Split the future in two' },
      { p: 'A **two-stage model** has a first stage of unusual growth that lasts a set number of years, and a second stage of steady growth that lasts forever. In the first stage we write down each dividend. At the end of it we replace all the later dividends with a single amount: the **terminal value**.' },
      { eg: 'A child grows several centimetres a year, then stops. You would never predict their adult height by using the growth rate at age twelve forever. You would follow the growing years one at a time, then switch to a different rule.' },
      { formula: 'V_0 = Σ_(t=1)^n D_0 × (1 + g_S)^t ÷ (1 + r)^t + V_n ÷ (1 + r)^n; V_n = D_0 × (1 + g_S)^n × (1 + g_L) ÷ (r − g_L)', name: 'Two-stage dividend discount model', vars: [['g_S', 'growth rate in the short first stage'], ['g_L', 'growth rate in the long second stage'], ['n', 'length of the first stage in years'], ['V_n', 'terminal value: the Gordon value at the end of year n']], where: 'Only the long-run rate has to be below r. The short-run rate may be above it, because it does not last.' },
      { h3: 'Four steps that always work' },
      { list: [
        '**Step 1:** grow the dividend at the first rate, year by year, up to year `n`.',
        '**Step 2:** grow it once more, at the long-run rate, to get the dividend of year `n + 1`.',
        '**Step 3:** divide that by `r − g_L`. This is the terminal value, and it sits at the end of year `n`.',
        '**Step 4:** discount the dividends of years 1 to `n` and the terminal value back to today, and add.'
      ] },
      { h3: 'A fast grower, valued' },
      { p: 'Meet Fenwright Instruments, an invented maker of sensors. It has just paid $1.50. Its dividend should grow by 12% a year for three years, then by 4% a year forever. The required return is 10%, higher than Ashcombe’s because the business is riskier. Notice that 12% is above 10%, so the Gordon model alone could not be used.' },
      { fig: { type: 'timeline', title: 'Fenwright: three fast years, then one terminal value', from: 0, to: 3, unit: 'Year', flows: [[1, '+1.68', 'dividend'], [2, '+1.88', 'dividend'], [3, '+38.64', 'div + TV']], note: 'Year 3 brings the dividend of 2.1074 and the terminal value of 36.5281, which stands for every dividend from year 4 on.' } },
      { worked: { title: 'Worked example: Fenwright with two stages', setup: '`D_0 = $1.50`, `g_S = 12%` for 3 years, `g_L = 4%`, `r = 10%`.',
        steps: [
          'Fast dividends: `D_1 = 1.50 × 1.12 = 1.6800`, `D_2 = 1.68 × 1.12 = 1.8816`, `D_3 = 1.8816 × 1.12 = 2.1074`',
          'First steady dividend: `D_4 = 2.1074 × 1.04 = 2.1917`',
          'Terminal value at the end of year 3: `V_3 = 2.1917 ÷ (0.10 − 0.04) = 36.5281`, using the unrounded dividend',
          'Discount the dividends: `1.68 ÷ 1.1 = 1.5273`, `1.8816 ÷ 1.21 = 1.5550`, `2.1074 ÷ 1.331 = 1.5833`',
          'Discount the terminal value by 3 years: `36.5281 ÷ 1.331 = 27.4441`',
          'Add: `1.5273 + 1.5550 + 1.5833 + 27.4441 = **$32.11**`'
        ],
        answer: 'Fenwright is worth $32.11 a share. The three dividends we forecast one by one supply $4.67 of it. The other $27.44, about 85%, is the terminal value.' } },
      { tip: 'Calculator: CF0 = 0, C01 = 1.68, C02 = 1.8816, C03 = `2.1074 + 36.5281 = 38.6355`, then NPV with an interest rate of 10. The answer is 32.11.' },
      { h3: 'What the first stage is worth' },
      { p: 'If the fast years were ignored and 4% growth began at once, the share would be worth `1.50 × 1.04 ÷ 0.06 = $26.00`. So three years of faster growth add `32.11 − 26.00 = $6.11`. The gain does not end with year 3: every later dividend starts from a higher level.' },
      { trap: 'Discount the terminal value by `n` years, not `n + 1`. It is built from the dividend of year 4, but the Gordon formula places it one year earlier, at the end of year 3. Using four years gives an answer that is too low.' },
      { trap: 'Do not leave out the last fast dividend. The terminal value covers year 4 onwards only, so the year 3 dividend must be counted separately.' },
      { key: 'Forecast the fast years one by one, put a Gordon terminal value at the end of the last fast year, and discount everything to today.' }
    ] },

    { id: 'three-stage', h: 'Three stages, and companies that pay nothing yet', q: 'What if growth fades slowly instead of stopping overnight?',
      link: 'The two-stage model made Fenwright’s growth fall from 12% to 4% in a single night. Real companies slow down gradually, so we add a stage in the middle.',
      los: [1], blocks: [
      { h3: 'Growth, transition, maturity' },
      { p: 'A **three-stage model** follows the life of a company. In the growth stage, demand is rising fast and rivals are few. In the transition stage, rivals arrive, the market fills up and growth slips. In the mature stage, the company grows in line with the economy and pays out more of its profit.' },
      { eg: 'An aeroplane climbs steeply, eases off, then cruises. The two-stage model goes from steep climb to level flight in one jolt. The three-stage model includes the easing off.' },
      { p: 'The arithmetic holds no surprises. You write down more dividends, each with its own growth rate, and put the terminal value at the end of the transition. The middle stage may have its own constant rate, or a rate that falls each year. Exam questions simply state it.' },
      { fig: { type: 'line', title: 'Fenwright’s dividend growth under the two models', x: 'Year', y: 'Dividend growth (%)', yMin: 0, xTicks: [1, 2, 3, 4, 5, 6, 7], series: [{ name: 'Three-stage', pts: [[1, 12], [2, 12], [3, 12], [4, 9], [5, 6], [6, 4], [7, 4]] }, { name: 'Two-stage', dash: true, pts: [[1, 12], [2, 12], [3, 12], [4, 4], [5, 4], [6, 4], [7, 4]] }], note: 'The space between the lines in years 4 and 5 is the transition stage.' } },
      { worked: { title: 'Worked example: Fenwright with a transition', setup: 'As before, but growth is 12% for years 1 to 3, then 9% in year 4 and 6% in year 5, then 4% forever. `D_0 = $1.50` and `r = 10%`.',
        steps: [
          'Years 1 to 3 as before: 1.6800, 1.8816 and 2.1074, worth 1.5273, 1.5550 and 1.5833 today',
          'Year 4: `D_4 = 2.107392 × 1.09 = 2.2971`, worth `2.2971 ÷ 1.4641 = 1.5689`',
          'Year 5: `D_5 = 2.297057 × 1.06 = 2.4349`, worth `2.4349 ÷ 1.61051 = 1.5119`',
          'Year 6, the first steady dividend: `D_6 = 2.434881 × 1.04 = 2.5323`',
          'Terminal value at the end of year 5: `V_5 = 2.532276 ÷ 0.06 = 42.2046`',
          'Discount it by 5 years: `42.2046 ÷ 1.61051 = 26.2057`',
          'Add: `1.5273 + 1.5550 + 1.5833 + 1.5689 + 1.5119 + 26.2057 = **$33.95**`'
        ],
        answer: 'The gentle slowdown makes the share worth $33.95, which is $1.84 more than the two-stage figure. Stopping growth too suddenly undervalued it.' } },
      { h3: 'A stage with no dividends at all' },
      { p: 'The same steps handle a company that pays nothing now. Its early dividends are zero, so only the later part is left. You need the date of the first dividend and the growth after it.' },
      { worked: { title: 'Worked example: the first dividend is five years away', setup: 'Nimbrel Software pays no dividend. Its first, $2.00, is expected at the end of year 5, and dividends should then grow by 5% a year forever. The required return is 12%.',
        steps: [
          'Gordon value one year before the first dividend: `V_4 = 2.00 ÷ (0.12 − 0.05) = 28.5714`',
          'Discount by 4 years: `28.5714 ÷ 1.12^4 = 28.5714 ÷ 1.573519 = **$18.16**`'
        ],
        answer: 'Nimbrel is worth $18.16 today although it will pay nothing for more than four years.' } },
      { trap: 'With a first dividend in year 5, the Gordon value lands at year **4**. Discounting by five years is the planned wrong answer: it gives $16.21.' },
      { tip: 'Draw a timeline before touching the calculator. Mark each dividend, circle the first one that grows at the long-run rate, and write the terminal value one year before it.' },
      { key: 'Three-stage models add a fading transition between fast growth and maturity; the terminal value always sits one year before the first dividend that grows at the long-run rate.' }
    ] },

    { id: 'fcfe', h: 'The free cash flow to equity model', q: 'What if the dividend tells you little about the company?',
      link: 'You can now handle any growth pattern, but every sum so far started from dividends. Some companies could pay far more than they do, so we change what goes into the sum and keep the method.',
      los: [0, 1], blocks: [
      { h3: 'Could pay, not did pay' },
      { p: 'A dividend is a decision made by a board. One company pays out every spare dollar, another lets cash pile up, and a third borrows to keep the dividend from falling. **Free cash flow to equity (FCFE)** looks past the decision. It asks how much cash was available to shareholders, whether or not they received it.' },
      { eg: 'Two friends each have $300 left at the end of the month after rent, food and loan payments. One spends $300, the other spends $50 and leaves $250 in the bank. Judged by spending they look very different. Judged by what they could spend they are the same.' },
      { h3: 'From profit to cash for owners' },
      { p: 'The cash flow statement chapter builds this in detail, so here is the short version. Start with net income. Add back depreciation and other non-cash charges, because no cash left. Subtract spending on long-term assets and the extra cash tied up in working capital. Add **net borrowing**, which is new debt raised minus debt repaid, because money from lenders can be used by the owners.' },
      { formula: 'FCFE = Net income + Non-cash charges − Capital spending − Increase in working capital + Net borrowing', name: 'Free cash flow to equity', vars: [['Capital spending', 'cash spent on long-term assets, net of any sold'], ['Net borrowing', 'new debt raised minus debt repaid']], where: 'The first two items minus the increase in working capital make up cash flow from operations (CFO), so FCFE is also CFO − Capital spending + Net borrowing.' },
      { worked: { title: 'Worked example: Ashcombe’s FCFE last year', setup: 'Ashcombe has 100 million shares. In $ millions: net income 300, depreciation 180, capital spending 260, increase in working capital 40, new debt raised less debt repaid 20.',
        steps: [
          'Cash from operations: `300 + 180 − 40 = 440`',
          'Take off capital spending: `440 − 260 = 180`',
          'Add net borrowing: `180 + 20 = **200**`',
          'Per share: `200 ÷ 100 = $2.00`'
        ],
        answer: 'FCFE is $2.00 a share, exactly the dividend. Ashcombe pays out all the cash it can spare, so its dividend is a fair signal.' } },
      { h3: 'Valuing with FCFE' },
      { p: 'Now put FCFE where the dividend was. The discount rate stays at the required return on equity, because the cash still belongs to shareholders alone. Every formula you know carries over: finite, constant growth and multistage.' },
      { formula: 'V_0 = FCFE_1 ÷ (r − g) = FCFE_0 × (1 + g) ÷ (r − g)', name: 'Constant growth FCFE model', vars: [['FCFE_1', 'free cash flow to equity expected in one year'], ['r', 'required return on equity'], ['g', 'constant growth rate of FCFE']] },
      { p: 'For Ashcombe that is `2.00 × 1.04 ÷ (0.09 − 0.04) = $41.60`, as before. It has to be, because the two streams of cash are the same.' },
      { h3: 'When dividends mislead' },
      { p: 'Cobbold Freight is a different case. It pays a small dividend of $0.50 out of habit. In $ millions, net income is 90, depreciation 40, capital spending 70, the increase in working capital 10 and net borrowing 15. There are 25 million shares. FCFE should grow by 10% a year for three years and by 3% after that. The required return is 11%.' },
      { worked: { title: 'Worked example: Cobbold with a two-stage FCFE model', setup: 'Find FCFE per share, then value it as you valued Fenwright’s dividends.',
        steps: [
          'FCFE: `90 + 40 − 70 − 10 + 15 = 65`, and per share `65 ÷ 25 = $2.60`',
          'Fast years: `2.60 × 1.10 = 2.8600`, `2.86 × 1.10 = 3.1460`, `3.146 × 1.10 = 3.4606`',
          'Year 4: `3.4606 × 1.03 = 3.5644`',
          'Terminal value at the end of year 3: `3.564418 ÷ (0.11 − 0.03) = 44.5552`',
          'Discount: `2.86 ÷ 1.11 = 2.5766`, `3.146 ÷ 1.2321 = 2.5534`, `3.4606 ÷ 1.367631 = 2.5304`, `44.5552 ÷ 1.367631 = 32.5784`',
          'Add: `2.5766 + 2.5534 + 2.5304 + 32.5784 = **$40.24**`'
        ],
        answer: 'Cobbold is worth about $40.24 a share. A Gordon model on its $0.50 dividend with 3% growth would give `0.50 × 1.03 ÷ 0.08 = $6.44`, because it ignores the cash the company could pay and does not.' } },
      { p: 'Is the $40.24 real if the cash is never handed over? It is, provided it is one day used for the owners: paid out, spent on buying back shares, or invested well. A buyer who takes control can change the dividend, so FCFE is the natural choice for someone valuing the whole company.' },
      { trap: 'Net borrowing is **added**, which feels wrong at first. New loans are cash the owners can use. If the company repays more than it borrows, net borrowing is negative and FCFE falls.' },
      { trap: 'FCFE is not the same as dividends paid. Dividends are one possible use of FCFE, so never subtract them when you calculate it.' },
      { key: 'FCFE is the cash that could be paid to shareholders; discount it at the required return on equity with the same one-stage or multistage formulas.' }
    ] },

    { id: 'fcff-residual', h: 'Two more routes: FCFF and residual income', q: 'Do the other two models give the same answer?',
      link: 'Dividends and FCFE agreed for Ashcombe. Two models from the opening list remain, and running them on the same company shows how their inputs fit together.',
      los: [0, 1], blocks: [
      { h3: 'FCFF: value everything, then pay the lenders' },
      { p: 'To value the owners’ share of a house you can take the whole house and subtract the mortgage. The FCFF model does that for a company. First value the cash that belongs to all providers of capital, then subtract what the lenders are owed.' },
      { p: '**Free cash flow to the firm (FCFF)** starts from net income as well, but it must not depend on how the company is financed. So interest, which was deducted on the way to net income, is added back. Only the after-tax amount is added, since interest also reduced the tax bill. Net borrowing is left out, because it is a deal with lenders and not cash earned by the firm.' },
      { formula: 'FCFF = Net income + Non-cash charges + Interest × (1 − Tax rate) − Capital spending − Increase in working capital', name: 'Free cash flow to the firm', vars: [['Interest × (1 − Tax rate)', 'interest cost after its tax saving']], where: 'The bridge to equity: FCFE = FCFF − Interest × (1 − Tax rate) + Net borrowing.' },
      { formula: 'Firm value = FCFF_1 ÷ (WACC − g); Equity value = Firm value − Debt', name: 'Constant growth FCFF model', vars: [['WACC', 'weighted average cost of capital, with interest after tax'], ['Debt', 'market value of debt; subtract preferred shares too if there are any']] },
      { worked: { title: 'Worked example: Ashcombe through FCFF', setup: 'In $ millions: last year’s net income 300, depreciation 180, interest 30, capital spending 260, increase in working capital 40. The tax rate is 25%. Debt is now 520 and costs 6%. In the capital structure, equity is 88.89% and debt 11.11%. To keep the sum simple, ignore the preferred share here.',
        steps: [
          'After-tax interest: `30 × (1 − 0.25) = 22.5`',
          'FCFF last year: `300 + 180 + 22.5 − 260 − 40 = 202.5`',
          'FCFF next year, growing at 4%: `202.5 × 1.04 = 210.6`',
          'After-tax cost of debt: `6% × 0.75 = 4.5%`',
          'WACC: `0.8889 × 9% + 0.1111 × 4.5% = 8.5%`',
          'Firm value: `210.6 ÷ (0.085 − 0.04) = 4,680`',
          'Equity value: `4,680 − 520 = 4,160`, and per share `4,160 ÷ 100 = **$41.60**`'
        ],
        answer: 'The same $41.60, reached through the whole firm. The bridge holds as well: `202.5 − 22.5 + 20 = 200`, which is last year’s FCFE.' } },
      { p: 'FCFF is the better choice when debt is going to change a lot, because borrowing and repaying make FCFE jump around, or when FCFE is negative while FCFF is positive.' },
      { h3: 'Residual income: start from what is already there' },
      { p: 'The last model begins with the book value of equity and asks whether the company earns more on it than shareholders could get elsewhere. Net income has already been charged for the lenders’ money, as interest. It has not been charged for the owners’ money. Residual income makes that charge.' },
      { eg: 'You put $26 of savings into a stall and earn $3.12 in the year. The same money at the same risk would earn 9% elsewhere, or $2.34. Your stall has earned only $0.78 more than you gave up. That $0.78 is residual income.' },
      { formula: 'RI_t = E_t − r × B_(t−1); V_0 = B_0 + RI_1 ÷ (1 + r) + RI_2 ÷ (1 + r)^2 + ...', name: 'Residual income model', vars: [['RI_t', 'residual income per share in year t'], ['E_t', 'earnings per share in year t'], ['B_(t−1)', 'book value of equity per share at the start of year t'], ['B_0', 'book value of equity per share today']], where: 'If residual income grows at a constant rate g, the sum becomes RI₁ ÷ (r − g).' },
      { worked: { title: 'Worked example: Ashcombe through residual income', setup: 'Book value today is $26.00 a share. Next year’s earnings are $3.12 a share, the required return is 9%, and residual income grows at 4%.',
        steps: [
          'Charge for equity: `0.09 × 26.00 = 2.34`',
          'Residual income: `3.12 − 2.34 = 0.78`',
          'Present value of all residual income: `0.78 ÷ (0.09 − 0.04) = 15.60`',
          'Add book value: `26.00 + 15.60 = **$41.60**`'
        ],
        answer: 'The same value once more. Of the $41.60, $26.00 is on the balance sheet already and $15.60 is the reward for earning 12% on equity that needs only 9%.' } },
      { p: 'This model relies less on the far future, because the book value is known today. It suits companies that pay no dividends and have negative free cash flow for years. Its weak spot is accounting: if book value or earnings are poor measures, so is the answer.' },
      { h3: 'Why all four agree' },
      { table: { caption: 'Ashcombe under four models', head: ['Model', 'Next year’s flow', 'Rate', 'Sum', 'Value per share'], rows: [
        ['Dividend discount', '$2.08 a share', '9%', '`2.08 ÷ 0.05`', '$41.60'],
        ['FCFE', '$2.08 a share', '9%', '`2.08 ÷ 0.05`', '$41.60'],
        ['FCFF', '$210.6 million', '8.5%', '`(210.6 ÷ 0.045 − 520) ÷ 100`', '$41.60'],
        ['Residual income', '$0.78 a share', '9%', '`26.00 + 0.78 ÷ 0.05`', '$41.60']
      ] } },
      { p: 'The models are four descriptions of one company, so with fully consistent forecasts they must agree. In practice they differ, because each needs different inputs and those inputs are estimated separately. A large difference is useful: it tells you that two of your assumptions contradict each other.' },
      { trap: 'If a question gives FCFF, the WACC and debt, the value of `FCFF_1 ÷ (WACC − g)` is not the answer to “what is the equity worth?”. Subtract the debt, then divide by the number of shares.' },
      { key: 'FCFF at the WACC gives firm value, so subtract debt; residual income starts from book value and adds the present value of profit above the required return.' }
    ] },

    { id: 'shortcomings', h: 'What can go wrong with constant and multistage growth', q: 'When should you distrust the answer?',
      link: 'All the models now work, and they even agree. That agreement proves only that the arithmetic is right. The assumptions underneath can still be wrong, and the exam asks you to say how.',
      los: [2], blocks: [
      { h3: 'Constant growth: neat, and rarely true' },
      { list: [
        '**Nothing grows at one rate forever.** Demand, rivals and costs change. The model fits a few mature businesses and misfits the rest.',
        '**It is very sensitive.** Because it divides by `r − g`, a one-point error in either input moved Ashcombe’s value by between $6.93 and $10.90.',
        '**It cannot take fast growth.** If `g` is at or above `r`, there is no answer.',
        '**It needs a flow to grow.** A company with no dividend, or with negative free cash flow, gives the formula nothing to work on.',
        '**It keeps risk fixed.** The required return is assumed never to change, although a company’s risk does.'
      ] },
      { p: 'There is also a wrinkle in modern payouts. Many companies return cash by buying back their own shares, in some years more than they pay in dividends. A dividend model that looks only at dividends per share, and forgets that buybacks lift them later by cutting the number of shares, will undervalue such a company. Using FCFE avoids the problem.' },
      { h3: 'Multistage growth: more realistic, more to guess' },
      { p: 'More stages fix the worst of these faults. They allow growth above `r` for a time and follow a company’s life more closely. They bring faults of their own.' },
      { list: [
        '**The terminal value dominates.** It was about 85% of Fenwright’s value, and it comes from a constant growth model, with all the weaknesses above.',
        '**More inputs, more room for error.** You must now guess several growth rates and the length of each stage. Nobody knows that fast growth will last exactly three years.',
        '**Sudden jumps.** In a two-stage model growth falls overnight, which is rarely how companies age.',
        '**False precision.** A long spreadsheet looks scientific. The detail in the early years can hide the guess at the end.'
      ] },
      { h3: 'Measuring the damage' },
      { p: 'The best defence is to change one assumption at a time and see what happens. This is called **sensitivity analysis**. Here is Fenwright’s two-stage value of $32.11 with one input changed in each row.' },
      { table: { caption: 'Fenwright’s value when one assumption changes', head: ['Change', 'New value', 'Difference from $32.11'], rows: [
        ['Long-run growth 3% instead of 4%', '$27.96', '−$4.15'],
        ['Long-run growth 5% instead of 4%', '$37.92', '+$5.81'],
        ['Fast stage lasts 2 years instead of 3', '$30.04', '−$2.07'],
        ['Fast stage lasts 5 years instead of 3', '$36.37', '+$4.26'],
        ['Required return 9% instead of 10%', '$38.60', '+$6.49'],
        ['Required return 11% instead of 10%', '$27.48', '−$4.63']
      ] } },
      { fig: { type: 'bars', title: 'Where Fenwright’s $32.11 comes from', unit: '$', dp: 2, items: [['Year 1 dividend', 1.53], ['Year 2 dividend', 1.56], ['Year 3 dividend', 1.58], ['Terminal value', 27.44]], note: 'Present values. The part we forecast in detail is small; the part we assume is large.' } },
      { p: 'Adding a middle stage did not remove the problem either. In the three-stage version the terminal value was still `26.2057 ÷ 33.9521 = 77%` of the total.' },
      { h3: 'What a good analyst does about it' },
      { list: [
        'Shows a range of values and the assumptions behind each end of it.',
        'Keeps long-run growth at or below what the economy can sustain.',
        'Checks the result with another method, such as price multiples, which the next chapter teaches.',
        'Asks what growth the market price implies, and whether that is believable.'
      ] },
      { trap: 'A statement such as “multistage models remove the sensitivity to the long-run growth rate” is wrong. The terminal value is itself a constant growth model, so the sensitivity stays.' },
      { key: 'Constant growth is too simple for most companies; multistage growth is more realistic but needs more guesses, and most of its value still rests on a constant growth terminal value.' }
    ] },

    { id: 'choosing', h: 'Choosing the model that fits the company', q: 'Which model do you reach for?',
      link: 'You know what each model needs and how each can fail. Put the two together and the choice becomes a short series of questions about the company.',
      los: [0, 1, 2], blocks: [
      { h3: 'First question: which cash flow?' },
      { p: 'Look at how the company pays its owners and how it is financed. The best cash flow is one that is positive, tracks the company’s profits and can be forecast with some confidence.' },
      { table: { caption: 'Matching the cash flow to the company', head: ['What you see', 'Model to use', 'Why'], rows: [
        ['Steady dividends that follow earnings', 'Dividend discount', 'Dividends show what owners get'],
        ['No dividend, or one far from what could be paid', 'FCFE', 'Measures the cash available'],
        ['A buyer who will control the company', 'FCFE or FCFF', 'Control decides how cash is used'],
        ['Debt changing a lot, or negative FCFE', 'FCFF', 'Not disturbed by borrowing'],
        ['No dividends, negative free cash flow, reliable accounts', 'Residual income', 'Starts from book value'],
        ['Fixed dividend, no maturity, no options', '`D ÷ r`', 'A level perpetuity']
      ] } },
      { h3: 'Second question: which growth pattern?' },
      { list: [
        '**Constant growth:** mature companies growing no faster than the economy. A water supplier, a food maker, Ashcombe.',
        '**Two stages:** companies whose fast growth has a clear end, such as a patent that expires or a building programme that finishes.',
        '**Three stages:** young companies in young industries that will pass through growth, transition and maturity.'
      ] },
      { eg: 'It is like choosing transport. A bicycle, a car and a plane all get you there. The question is how far, and over what ground. A three-stage model for a water supplier is a plane to the corner shop.' },
      { p: 'If two models fit equally well, prefer the simpler one. Extra stages are worth having only when you know something about them.' },
      { h3: 'One full run' },
      { worked: { title: 'Worked example: the whole process for Ashcombe', setup: 'Ashcombe trades at $38.00. Should an investor buy?',
        steps: [
          'Understand: a mature bakery chain that has raised its dividend by about 4% a year',
          'Forecast: `g = b × ROE = (1 ÷ 3) × 12% = 4%`, and `D_1 = 2.00 × 1.04 = 2.08`',
          'Choose: the dividend equals FCFE and growth is moderate, so the Gordon growth model fits',
          'Discount: `2.08 ÷ (0.09 − 0.04) = $41.60`',
          'Decide: `41.60 ÷ 38.00 − 1 = 9.5%`, so the value is 9.5% above the price',
          'Test: if growth were 3%, the value would be `2.06 ÷ 0.06 = $34.33`, which is below the price'
        ],
        answer: 'On our main forecast the share is undervalued, but one point less growth would reverse the verdict. The honest conclusion is “slightly undervalued, with a thin margin for error”, not “a certain gain”.' } },
      { h3: 'What a value does and does not tell you' },
      { p: 'A value above the price means one of three things. The market is wrong and you are right. The market is right and one of your inputs is wrong. Or the market knows something you do not. A model cannot tell you which. It does show exactly what you would have to believe for the price to be fair, and that is its real use.' },
      { tip: 'For any question in this module, ask in order: whose cash flow, which discount rate, `D_0` or `D_1`, one growth rate or several, and is there debt to subtract? Those five checks catch most of the planned wrong answers.' },
      { trap: 'Do not choose the DDM merely because a dividend exists. If the dividend bears no relation to earnings, as at Cobbold, a free cash flow model is the better choice.' },
      { key: 'Choose the cash flow by how the company pays and funds itself, choose the growth stages by its age, then treat the result as a range to compare with the price.' }
    ] }
  ],
  recap: [
    'A share is worth the present value of the cash it is expected to bring, and an estimate above the market price means it looks undervalued.',
    'Dividends, FCFE and residual income use the required return on equity; FCFF uses the WACC and needs debt subtracted.',
    'For a limited holding period, discount the dividends and the selling price; the selling price is itself worth the dividends after it.',
    'A non-callable, non-convertible perpetual preferred share is worth `D ÷ r`, using its own required return and a dividend based on par.',
    'A call right belongs to the issuer and lowers value; put and conversion rights belong to the investor and raise it.',
    'The Gordon growth model is `D_1 ÷ (r − g)`, and it needs growth to be constant, permanent and below the required return.',
    'Sustainable growth is the retention rate times ROE, and growth adds value only when ROE exceeds the required return.',
    'As growth nears the required return the value explodes, and at or beyond it the formula has no meaning.',
    'A price can be run backwards into an implied growth rate or an implied return, which is dividend yield plus growth.',
    'In multistage models, forecast the unusual years one by one and place a Gordon terminal value one year before the first dividend that grows at the long-run rate.',
    'FCFE is the cash that could be paid to shareholders, so it is better than the dividend when the two are far apart.',
    'Residual income is earnings minus a charge for equity; its present value is added to book value.',
    'More stages bring realism but also more guesses, and most of the value still sits in a sensitive terminal value.'
  ],
  formulas: [
    ['Multi-period dividend discount model', 'V_0 = D_1 ÷ (1 + r) + D_2 ÷ (1 + r)^2 + ... + (D_n + P_n) ÷ (1 + r)^n'],
    ['General dividend discount model', 'V_0 = D_1 ÷ (1 + r) + D_2 ÷ (1 + r)^2 + D_3 ÷ (1 + r)^3 + ...'],
    ['Perpetual preferred share', 'V_0 = D ÷ r'],
    ['Gordon growth model', 'V_0 = D_0 × (1 + g) ÷ (r − g) = D_1 ÷ (r − g)'],
    ['Value at a later date', 'V_n = D_(n+1) ÷ (r − g)'],
    ['Sustainable growth rate', 'g = b × ROE'],
    ['Implied growth', 'g = (P_0 × r − D_0) ÷ (P_0 + D_0)'],
    ['Implied return', 'r = D_1 ÷ P_0 + g'],
    ['Two-stage model', 'V_0 = Σ_(t=1)^n D_0 × (1 + g_S)^t ÷ (1 + r)^t + V_n ÷ (1 + r)^n; V_n = D_0 × (1 + g_S)^n × (1 + g_L) ÷ (r − g_L)'],
    ['Free cash flow to equity', 'FCFE = Net income + Non-cash charges − Capital spending − Increase in working capital + Net borrowing'],
    ['Constant growth FCFE model', 'V_0 = FCFE_1 ÷ (r − g)'],
    ['Free cash flow to the firm', 'FCFF = Net income + Non-cash charges + Interest × (1 − Tax rate) − Capital spending − Increase in working capital'],
    ['Constant growth FCFF model', 'Firm value = FCFF_1 ÷ (WACC − g); Equity value = Firm value − Debt'],
    ['Residual income model', 'RI_t = E_t − r × B_(t−1); V_0 = B_0 + RI_1 ÷ (1 + r) + RI_2 ÷ (1 + r)^2 + ...']
  ],
  glossary: [
    ['Intrinsic value', 'An estimate of what an asset is worth based on its own expected cash flows and their risk.'],
    ['Discounted cash flow model', 'A model that values an asset as the present value of its expected future cash flows; also called a present value model.'],
    ['Required return on equity', 'The least return shareholders accept for the risk of holding a share.'],
    ['WACC', 'Weighted average cost of capital: the blended return required by lenders and shareholders, with interest taken after tax.'],
    ['Dividend discount model', 'A present value model whose cash flows are the dividends expected on a share.'],
    ['Gordon growth model', 'A dividend discount model in which dividends grow at one constant rate forever.'],
    ['Terminal value', 'The value, at the end of the detailed forecast, of all the cash flows that come after it.'],
    ['Multistage model', 'A present value model with two or more periods of different growth, the last of them constant.'],
    ['Retention rate', 'The share of earnings kept in the business, equal to 1 minus the dividend payout ratio.'],
    ['Sustainable growth rate', 'The growth a company can keep up from its own profits: the retention rate times return on equity.'],
    ['Free cash flow to equity (FCFE)', 'Cash that could be paid to shareholders after costs, taxes, investment and dealings with lenders.'],
    ['Free cash flow to the firm (FCFF)', 'Cash available to all providers of capital after costs, taxes and investment, before payments to lenders.'],
    ['Net borrowing', 'New debt raised minus debt repaid in the period.'],
    ['Residual income', 'Net income minus a charge for shareholders’ capital, equal to the required return times opening book equity.'],
    ['Preferred share', 'A share with a fixed dividend, paid after lenders and before ordinary shareholders.'],
    ['Par value', 'The face amount of a preferred share, on which its dividend rate is calculated.'],
    ['Contingency feature', 'A term giving one side the right to act if it suits them, such as a call, put or conversion right.'],
    ['Callable share', 'A share the issuer may buy back at a set price.'],
    ['Putable share', 'A share the investor may sell back to the issuer at a set price.'],
    ['Convertible share', 'A preferred share the investor may swap for a set number of ordinary shares.'],
    ['Sensitivity analysis', 'Changing one assumption at a time to see how much the value moves.']
  ],
  checks: [
    ['3.5+1.1*5', '9%'], ['1.1*5', '5.5%'],
    ['2.08+43.26', '45.34'], ['(2.08+43.26)/1.09', '41.60'], ['100*2.08/41.60', '5%'], ['100*(43.26/41.60-1)', '4%'],
    ['2.08/1.09', '1.9083'], ['1.09**2', '1.1881'], ['2.16/1.09**2', '1.8180'], ['1.09**3', '1.295029'], ['2.25+46.79', '49.04'], ['(2.25+46.79)/1.09**3', '37.8679'],
    ['2.08/1.09+2.16/1.09**2+(2.25+46.79)/1.09**3', '41.59'],
    ['100*(1-(1.04/1.09)**1)', '4.6'], ['100*(1-(1.04/1.09)**5)', '20.9'], ['100*(1-(1.04/1.09)**10)', '37.5'], ['100*(1-(1.04/1.09)**20)', '60.9'], ['100*(1-(1.04/1.09)**30)', '75.6'], ['100*(1-(1.04/1.09)**40)', '84.7'], ['100*(1-(1.04/1.09)**50)', '90.4'],
    ['3/0.06', '50'], ['0.056*50', '2.80'], ['0.056*50/0.07', '40.00'], ['(1-1.07**-10)/0.07', '7.023582'], ['2.8*(1-1.07**-10)/0.07', '19.6660'], ['1.07**10', '1.967151'], ['50/1.07**10', '25.4175'], ['2.8*(1-1.07**-10)/0.07+50/1.07**10', '45.08'],
    ['2.8/0.05', '56.00'], ['2.8/0.05-50', '6.00'], ['2.8/0.08', '35.00'], ['45-2.8/0.08', '10.00'], ['1.2*41.6', '49.92'],
    ['1.04/1.09', '0.954128'], ['2*1.04/(0.09-0.04)', '41.60'], ['2/0.09', '22.22'], ['2.08/0.05-2/0.09', '19.38'], ['2*1.04**2', '2.1632'], ['2*1.04**2/0.05', '43.26'], ['2*0.97/0.12', '16.17'], ['2/0.05', '40.00'],
    ['100*3/25', '12%'], ['100*(1-2/3)*3/25', '4%'], ['26*0.12', '3.12'], ['26*0.12*2/3', '2.08'],
    ['26*0.12*0.5/(0.09-0.5*0.12)', '52.00'], ['26*0.09*2/3/(0.09-0.03)', '26.00'], ['26*0.09*0.5/(0.09-0.045)', '26.00'], ['26*0.09/2', '1.17'], ['26*0.06*2/3/(0.09-0.02)', '14.86'], ['26*0.06*0.5/(0.09-0.03)', '13.00'],
    ['100*((2/1.65)**0.2-1)', '3.92%'], ['0.4*10', '4%'],
    ['2*1.03/0.05', '41.20'], ['2*1.04/0.04', '52.00'], ['2*1.05/0.03', '70.00'], ['2*1.03/0.06', '34.33'], ['2*1.05/0.04', '52.50'], ['2*1.03/0.07', '29.43'], ['2*1.04/0.06', '34.67'], ['2*1.05/0.05', '42.00'],
    ['2*1.08/0.01', '216.00'], ['2*1.1/(0.10-0.09)', '220.00'],
    ['100*(38*0.09-2)/(38+2)', '3.55%'], ['38*0.09-2', '1.42'], ['100*2.08/38', '5.47%'], ['100*(2.08/38+0.04)', '9.47%'], ['100*2/38', '5.26%'],
    ['1.5*1.12', '1.6800'], ['1.5*1.12**2', '1.8816'], ['1.5*1.12**3', '2.1074'], ['1.5*1.12**3', '2.107392'], ['1.5*1.12**3*1.04', '2.1917'], ['1.5*1.12**3*1.04/0.06', '36.5281'],
    ['1.68/1.1', '1.5273'], ['1.8816/1.21', '1.5550'], ['1.5*1.12**3/1.1**3', '1.5833'], ['1.5*1.12**3*1.04/0.06/1.1**3', '27.4441'],
    ['[1,2,3].reduce((a,t)=>a+1.5*(1.12/1.1)**t,0)+1.5*1.12**3*1.04/0.06/1.1**3', '32.11'], ['[1,2,3].reduce((a,t)=>a+1.5*(1.12/1.1)**t,0)', '4.67'],
    ['100*27.4441/32.1097', '85%'], ['2.1074+36.5281', '38.6355'], ['1.5*1.04/0.06', '26.00'], ['32.11-26', '6.11'],
    ['1.5*1.12**3*1.09', '2.2971'], ['1.5*1.12**3*1.09/1.1**4', '1.5689'], ['1.1**4', '1.4641'], ['1.5*1.12**3*1.09*1.06', '2.4349'], ['1.5*1.12**3*1.09*1.06/1.1**5', '1.5119'], ['1.1**5', '1.61051'], ['1.5*1.12**3*1.09*1.06*1.04', '2.5323'],
    ['1.5*1.12**3*1.09*1.06*1.04/0.06', '42.2046'], ['1.5*1.12**3*1.09*1.06*1.04/0.06/1.1**5', '26.2057'],
    ['[1,2,3].reduce((a,t)=>a+1.5*(1.12/1.1)**t,0)+1.5*1.12**3*1.09/1.1**4+1.5*1.12**3*1.09*1.06*(1+1.04/0.06)/1.1**5', '33.95'], ['33.95215-32.10975', '1.84'], ['100*26.2057/33.9521', '77%'],
    ['2/0.07', '28.5714'], ['1.12**4', '1.573519'], ['2/0.07/1.12**4', '18.16'], ['2/0.07/1.12**5', '16.21'],
    ['300+180-40', '440'], ['300+180-40-260+20', '200'], ['(300+180-260-40+20)/100', '2.00'],
    ['90+40-70-10+15', '65'], ['65/25', '2.60'], ['2.6*1.1**2', '3.1460'], ['2.6*1.1**3', '3.4606'], ['2.6*1.1**3*1.03', '3.5644'], ['2.6*1.1**3*1.03/0.08', '44.5552'], ['2.6*1.1/1.11', '2.5766'], ['2.6*(1.1/1.11)**2', '2.5534'], ['2.6*(1.1/1.11)**3', '2.5304'], ['2.6*(1.1/1.11)**3*1.03/0.08', '32.5784'],
    ['[1,2,3].reduce((a,t)=>a+2.6*(1.1/1.11)**t,0)+2.6*(1.1/1.11)**3*1.03/0.08', '40.24'], ['0.5*1.03/0.08', '6.44'], ['1.11**3', '1.367631'],
    ['30*0.75', '22.5'], ['300+180+22.5-260-40', '202.5'], ['202.5*1.04', '210.6'], ['100*4160/4680', '88.89%'], ['100*520/4680', '11.11%'], ['100*(4160/4680*0.09+520/4680*0.06*0.75)', '8.5%'], ['202.5*1.04/(0.085-0.04)', '4,680'], ['202.5*1.04/0.045-520', '4,160'], ['202.5-22.5+20', '200'],
    ['0.09*26', '2.34'], ['26*(0.12-0.09)', '0.78'], ['26*(0.12-0.09)/0.05', '15.60'], ['26+26*0.03/0.05', '41.60'],
    ['41.6-2*1.04/0.06', '6.93'], ['52.5-41.6', '10.90'],
    ['[1,2,3].reduce((a,t)=>a+1.5*(1.12/1.1)**t,0)+1.5*1.12**3*1.03/0.07/1.1**3', '27.96'], ['[1,2,3].reduce((a,t)=>a+1.5*(1.12/1.1)**t,0)+1.5*1.12**3*1.05/0.05/1.1**3', '37.92'],
    ['[1,2].reduce((a,t)=>a+1.5*(1.12/1.1)**t,0)+1.5*(1.12/1.1)**2*1.04/0.06', '30.04'], ['[1,2,3,4,5].reduce((a,t)=>a+1.5*(1.12/1.1)**t,0)+1.5*(1.12/1.1)**5*1.04/0.06', '36.37'],
    ['[1,2,3].reduce((a,t)=>a+1.5*(1.12/1.09)**t,0)+1.5*(1.12/1.09)**3*1.04/0.05', '38.60'], ['[1,2,3].reduce((a,t)=>a+1.5*(1.12/1.11)**t,0)+1.5*(1.12/1.11)**3*1.04/0.07', '27.48'],
    ['32.11-27.96', '4.15'], ['37.92-32.11', '5.81'], ['32.11-30.04', '2.07'], ['36.37-32.11', '4.26'], ['38.60-32.11', '6.49'], ['32.11-27.48', '4.63'],
    ['100*(41.6/38-1)', '9.5%']
  ]
});
