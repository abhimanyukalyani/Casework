/* Level III core reading pages: asset allocation, portfolio construction, performance measurement and the Asset Manager Code.
   Written for this site. */
(function () {
  'use strict';
  const Rd = window.Reading;

  Rd({
    id: 'r3-aa-05',
    walk: { intro: 'A client in a 30% tax bracket compares a bond yielding 6% with a share expected to return 9%.',
      steps: ['Bond interest is taxed every year: 6% × (1 − 0.30) = 4.2% after tax.', 'The share’s 2% dividend is taxed at 15% and its 7% gain at 20%: 9 − 0.3 − 1.4 = 7.3%.', 'Taxes also shrink risk: an 18% standard deviation becomes 13.5% at a 25% tax rate.', 'So compare assets on after-tax returns and risks, not pre-tax ones.'] },
    struggle: 'Textbook allocations ignore real limits. This reading adds size, liquidity, horizon, rules and tax, which change the answer.',
    flow: 'Start from a strategic allocation, then adjust for the investor’s real constraints: how big they are, how much cash they need and when, how long they have, what rules bind them, and how taxes change returns and risks. Revisit the allocation when any of these change.',
    ideas: [
      { h: 'Asset size',
        p: 'Very large investors may struggle to deploy money in small markets without moving prices, but can afford staff for private assets. Small investors may be too small for some funds’ minimums or to diversify across managers.',
        eg: 'A ₹50,000 crore pension fund can’t put a meaningful share into a niche fund that takes only ₹200 crore.',
        trap: 'Bigger isn’t always better: large size limits access to capacity-constrained strategies.' },
      { h: 'Liquidity and time horizon',
        p: 'Match the portfolio’s liquidity to expected spending, capital calls and emergencies. As horizons shorten, human capital and liability timing change, and the allocation usually becomes more conservative.',
        eg: 'A foundation that must pay out 5% a year can’t lock most of its assets in 10-year private funds.',
        trap: 'Illiquid assets can force selling liquid ones at bad prices in a crisis (the denominator effect).' },
      { h: 'Regulation',
        p: 'Insurers face capital charges that favour bonds; pensions may face funding rules; sovereign funds may have political limits; banks have liquidity and capital requirements.',
        eg: 'An insurer may hold fewer equities than its risk appetite allows because of capital rules.',
        trap: 'Regulatory constraints can outweigh return goals.' },
      { h: 'Taxes',
        p: 'Use after-tax returns: r(1 − t) for income taxed each year. After-tax standard deviation ≈ σ(1 − t). Put tax-inefficient assets in tax-advantaged accounts (asset location). In taxable accounts, account for embedded capital gains: after-tax value = market value − tax rate × unrealised gain.',
        eg: 'Shares worth ₹100 lakh bought for ₹60 lakh, with 20% gains tax, are worth ₹92 lakh after tax.',
        trap: 'Rebalancing in taxable accounts triggers taxes, so ranges are often wider there.' }
    ],
    case: {
      title: 'Allocating for the Menon family',
      intro: '<p style="margin-top:0">The Menons pay <strong>30%</strong> tax on interest. A bond yields <strong>6%</strong>. A share fund is expected to return <strong>9%</strong>: <strong>2%</strong> dividends taxed at <strong>15%</strong> and <strong>7%</strong> gains taxed at <strong>20%</strong> (assume realised each year). Its standard deviation is <strong>18%</strong>; take its effective tax rate as <strong>25%</strong>. They hold shares worth <strong>₹100 lakh</strong> bought for <strong>₹60 lakh</strong>.</p>',
      steps: [
        { ask: 'Bond’s after-tax return?', unit: ' %', ans: 4.2, tol: 0.01, dp: 2, wrong: [{ v: 1.8, tol: 0.01, msg: 'That is the tax. Keep (1 − 0.30) of the yield.' }], hint: '6% × (1 − 0.30).', show: '6 × 0.70' },
        { ask: 'Share fund’s after-tax return?', unit: ' %', ans: 7.3, tol: 0.01, dp: 2, wrong: [{ v: 6.3, tol: 0.01, msg: 'That taxes everything at 30%. Use 15% on dividends and 20% on gains.' }, { v: 6.75, tol: 0.01, msg: 'That taxes everything at 25%. Tax each part at its own rate.' }], hint: '2 × (1 − 0.15) + 7 × (1 − 0.20).', show: '1.7 + 5.6' },
        { ask: 'Share fund’s after-tax standard deviation?', unit: ' %', ans: 13.5, tol: 0.01, dp: 2, wrong: [{ v: 18, tol: 0.01, msg: 'Taxes share the ups and downs: multiply by (1 − 0.25).' }], hint: '18% × (1 − 0.25).', show: '18 × 0.75' },
        { ask: 'After-tax value of their existing shares (₹ lakh)?', ans: 92, tol: 0.05, dp: 1, wrong: [{ v: 80, tol: 0.05, msg: 'Tax only the gain (₹40 lakh), not the whole value.' }], hint: '100 − 0.20 × (100 − 60).', show: '100 − 8' }
      ],
      done: 'After tax, the share fund’s edge over bonds is 3.1 points, not 3. The embedded gain also makes selling the existing shares to rebalance cost ₹8 lakh in tax.'
    },
    questions: [
      { stem: 'A bond yields 8% and the investor’s tax rate on interest is 35%. The after-tax return is:',
        options: [
          { text: '5.2%', correct: true },
          { text: '2.8%', tag: 'formula', why: 'That is the tax paid. Keep 65% of the yield.' },
          { text: '8.0%', tag: 'formula', why: 'Interest is taxed each year.' }
        ],
        explain: '8% × 0.65 = 5.2%.' },
      { stem: 'A tax-deferred retirement account holds ₹50 lakh; withdrawals are taxed at 30%. Its after-tax value is:',
        options: [
          { text: '₹35 lakh', correct: true },
          { text: '₹50 lakh', tag: 'formula', why: 'Tax is due on withdrawal, so the after-tax value is lower.' },
          { text: '₹15 lakh', tag: 'misread', why: 'That is the tax, not the value.' }
        ],
        explain: '50 × (1 − 0.30) = 35.' },
      { stem: 'Which asset is usually best held in a tax-exempt account?',
        options: [
          { text: 'A high-yield bond fund paying taxable interest', correct: true },
          { text: 'A low-turnover equity index fund', tag: 'misread', why: 'Its returns are mostly deferred gains, which are already tax-efficient.' },
          { text: 'Tax-free municipal bonds', tag: 'misread', why: 'Their income is already tax-free.' }
        ],
        explain: 'Shelter the assets whose returns are taxed most heavily each year.' },
      { stem: 'A very large sovereign fund most likely faces which constraint?',
        options: [
          { text: 'Difficulty deploying meaningful amounts in small, capacity-limited strategies', correct: true },
          { text: 'Being too small to meet private fund minimums', tag: 'sign', why: 'That affects small investors.' },
          { text: 'A short time horizon', tag: 'misread', why: 'Sovereign savings funds usually have very long horizons.' }
        ],
        explain: 'Size can limit access to small markets and strategies.' }
    ],
    cards: [
      ['Real-world constraints on allocation', 'Asset size, liquidity, time horizon, regulation and taxes.'],
      ['After-tax return on annually taxed income', 'r × (1 − t).'],
      ['After-tax standard deviation', 'About σ × (1 − t).'],
      ['After-tax value with an embedded gain', 'Market value − tax rate × (market value − cost basis).'],
      ['Asset location', 'Put tax-inefficient assets in tax-advantaged accounts.'],
      ['Denominator effect', 'Falling liquid assets raise the weight of illiquid ones, pushing them over limits.']
    ]
  });

  Rd({
    id: 'r3-pc-01',
    walk: { intro: 'A pension fund asks how equities fit into its portfolio.',
      steps: ['Role: equities offer capital growth over the long run and some protection against inflation.', 'Segments: it chooses between large and small, value and growth, home and foreign markets.', 'Income and costs: it earns dividends and can earn extra by lending shares, but pays fees and trading costs.', 'Approach: it decides how much to index (passive) and where to pay for active management.'] },
    struggle: 'Many choices in one overview. Tie each to what the investor wants equities to do.',
    flow: 'Start with the roles equities play for the investor. Then decide how to divide the equity universe into segments, what income and costs come with holding shares, how to use shareholder votes, and how much to rely on passive versus active management.',
    ideas: [
      { h: 'Roles of equities',
        p: 'Capital appreciation, dividend income, diversification against other assets, and a partial hedge against inflation over long periods. Client preferences, such as ESG concerns, also shape the equity portfolio.',
        eg: 'A young saver holds equities mainly for long-run growth; a retiree may prize steady dividends.',
        trap: 'Equities are a poor inflation hedge over short periods, even if a reasonable one over decades.' },
      { h: 'Segmenting the universe',
        p: 'By size and style (large, mid, small; value, growth), by geography (developed, emerging, frontier), and by economic activity (sectors and industries).',
        eg: 'A fund may hold Indian large-cap value shares and global small-cap growth shares as separate building blocks.',
        trap: 'Style labels shift over time as shares move between value and growth.' },
      { h: 'Income and costs',
        p: 'Income: dividends, securities lending fees, and premiums from writing options. Costs: management and performance fees, custody and admin, marketing, and trading costs, which rise with turnover and less liquid shares.',
        eg: 'Lending ₹100 crore of shares at an annual fee of 0.5% earns ₹0.5 crore.',
        trap: 'Lent shares bring counterparty and collateral risk; the lender also loses voting rights while they are out.' },
      { h: 'Engagement, passive and active',
        p: 'Shareholder engagement and proxy voting can improve governance. Passive management is cheap and tracks the market; active management aims to beat it but costs more and may lag. Many investors combine the two.',
        eg: 'A fund indexes large caps, where beating the market is hard, and hires active managers for small caps.',
        trap: 'Engagement has costs and benefits; small holders may free-ride on others’ efforts.' }
    ],
    case: {
      title: 'Shaping the equity sleeve for a pension fund',
      intro: '<p>A pension fund holds 50% in equities, all in one active Indian large-cap fund. Fees are 1% a year and the fund has trailed its index for five years. Trustees want inflation protection and better diversification.</p>',
      qa: [
        { q: 'What role should equities play here?', a: '<p>Long-run growth and partial inflation protection to help meet pension promises.</p>' },
        { q: 'How could the fund improve diversification?', a: '<p>Add segments: global developed and emerging markets, and mid and small caps.</p>' },
        { q: 'What would you change about costs and approach?', a: '<p>Index the efficient large-cap segment cheaply, and pay for active management only where skill is more likely to add value.</p>' },
        { q: 'How could the fund earn extra income?', a: '<p>Lend shares for a fee, with good collateral, recalling them for important votes.</p>' }
      ]
    },
    questions: [
      { stem: 'A fund lends ₹100 crore of shares at an annual fee of 0.5%. Its annual lending income is:',
        options: [
          { text: '₹0.5 crore', correct: true },
          { text: '₹5 crore', tag: 'input', why: '0.5% of 100 is 0.5, not 5.' },
          { text: '₹50 crore', tag: 'input', why: 'Check the percentage: 0.5%, not 50%.' }
        ],
        explain: '100 × 0.005 = 0.5.' },
      { stem: 'Which is a source of income from an equity portfolio other than dividends?',
        options: [
          { text: 'Securities lending fees', correct: true },
          { text: 'Custody fees', tag: 'sign', why: 'Custody fees are a cost.' },
          { text: 'Performance fees', tag: 'sign', why: 'Performance fees are paid to managers, a cost to the investor.' }
        ],
        explain: 'Lending shares earns a fee.' },
      { stem: 'A disadvantage of lending shares is that the lender:',
        options: [
          { text: 'loses voting rights while the shares are on loan', correct: true },
          { text: 'loses the dividends permanently', tag: 'misread', why: 'Borrowers pay equivalent amounts to the lender.' },
          { text: 'must pay a fee to the borrower', tag: 'sign', why: 'The borrower pays the lender.' }
        ],
        explain: 'Votes go with the shares; recall them before important votes.' },
      { stem: 'Over short periods, equities are best described as:',
        options: [
          { text: 'a weak hedge against inflation', correct: true },
          { text: 'a perfect hedge against inflation', tag: 'formula', why: 'Equities can fall when inflation jumps.' },
          { text: 'a source of guaranteed income', tag: 'misread', why: 'Dividends are not guaranteed.' }
        ],
        explain: 'They offer better inflation protection over decades than over months.' }
    ],
    cards: [
      ['Roles of equities', 'Capital growth, dividend income, diversification, partial long-run inflation hedge.'],
      ['Ways to segment equities', 'Size and style, geography, and sector or industry.'],
      ['Equity portfolio income', 'Dividends, securities lending fees, option premiums.'],
      ['Equity portfolio costs', 'Management and performance fees, admin and custody, marketing, trading costs.'],
      ['Passive vs active', 'Passive: cheap market tracking. Active: aims to beat the market at higher cost.']
    ]
  });

  Rd({
    id: 'r3-pc-02',
    walk: { intro: 'A bond yields 4% and, as it ages on a stable upward-sloping curve, its price is expected to rise by 0.5% a year. A manager expects yields to rise 0.4%. Duration is 5.',
      steps: ['Rolling yield = yield income + rolldown return = 4% + 0.5% = 4.5%.', 'Price change from the rate rise ≈ −5 × 0.4% = −2.0%.', 'Expected return ≈ 4.5% − 2.0% = <b>2.5%</b>, before credit losses and currency.', 'Each part of the return comes from a different view or exposure.'] },
    struggle: 'Many mandate types and return sources. Group them by what the investor needs from bonds.',
    flow: 'Bonds can diversify, provide cash flows to meet liabilities, and hedge inflation. Mandates either match liabilities or chase total return. Liquidity and costs matter, and expected return breaks into yield, rolldown, rate changes, credit losses and currency.',
    ideas: [
      { h: 'Roles of bonds',
        p: 'Diversification (bonds often rise when equities fall), regular cash flows to meet known payments, and inflation hedging through inflation-linked bonds.',
        eg: 'A retiree uses bond coupons to cover living costs while equities fluctuate.',
        trap: 'Bonds and equities can fall together when inflation rises sharply.' },
      { h: 'Mandates',
        p: 'Liability-based: cash flow matching, duration matching (immunisation), and contingent immunisation. Total return: pure indexing, enhanced indexing (small tilts), and active management (bigger bets).',
        eg: 'An insurer matches bond cash flows to expected claims; a mutual fund tracks a bond index.',
        trap: 'Pure indexing is hard in bonds: indexes hold thousands of issues, many illiquid.' },
      { h: 'Liquidity',
        p: 'Many bonds trade rarely, especially corporates and older issues. Managers use derivatives, ETFs and newly issued bonds to manage liquidity and costs.',
        eg: 'A manager adds duration quickly with bond futures rather than buying dozens of illiquid bonds.',
        trap: 'Bid-ask spreads widen sharply in stressed markets.' },
      { h: 'Sources of expected return',
        p: 'Expected return ≈ yield income + rolldown return − duration × Δyield + ½ × convexity × Δyield² − expected credit losses ± currency gains or losses. Yield income plus rolldown is the rolling yield.',
        eg: 'Rolling yield 4.5% with a 0.4% rise in yields and duration 5 gives about 2.5%.',
        trap: 'Rolldown assumes the yield curve stays put.' }
    ],
    case: {
      title: 'Setting up a bond mandate for Kaveri Insurance',
      intro: '<p>Kaveri Insurance must pay predictable claims over the next 10 years. Its board also wants some extra return. Its current portfolio is a broad bond index fund, and it worries about rising inflation.</p>',
      qa: [
        { q: 'Which mandate fits the claims?', a: '<p>A <strong>liability-based</strong> mandate: cash flow matching or duration matching to the claims.</p>' },
        { q: 'How could it seek extra return?', a: '<p><strong>Contingent immunisation</strong>: manage actively while a cushion remains, switching to immunisation if the surplus shrinks to a floor.</p>' },
        { q: 'How can it protect against inflation?', a: '<p>Hold some <strong>inflation-linked bonds</strong>, whose payments rise with prices.</p>' },
        { q: 'Why might the index fund be a poor fit?', a: '<p>Its duration and cash flows follow the index, not Kaveri’s claims.</p>' }
      ]
    },
    questions: [
      { stem: 'Yield income 4%, rolldown 0.5%, duration 5, expected yield rise 0.4% (ignore convexity, credit and currency). Expected return is:',
        options: [
          { text: '2.5%', correct: true },
          { text: '4.5%', tag: 'formula', why: 'That is the rolling yield; subtract the price loss from rising yields.' },
          { text: '6.5%', tag: 'sign', why: 'Rising yields lower prices; subtract.' }
        ],
        explain: '4.5% − 5 × 0.4% = 2.5%.' },
      { stem: 'A mandate that lets the manager invest actively until the surplus falls to a floor, then immunises, is:',
        options: [
          { text: 'contingent immunisation', correct: true },
          { text: 'cash flow matching', tag: 'misread', why: 'That matches cash flows from the start, with no active phase.' },
          { text: 'enhanced indexing', tag: 'misread', why: 'That is a total-return mandate with small tilts.' }
        ],
        explain: 'Active while a cushion exists; immunise once it is used up.' },
      { stem: 'Why is pure bond indexing hard?',
        options: [
          { text: 'Bond indexes hold very many issues, many of them illiquid', correct: true },
          { text: 'Bond indexes never change', tag: 'misread', why: 'They change constantly as bonds mature and are issued.' },
          { text: 'Bonds can’t be bought by funds', tag: 'misread', why: 'Funds hold bonds every day.' }
        ],
        explain: 'Managers usually sample the index instead.' },
      { stem: 'Rolling yield equals:',
        options: [
          { text: 'yield income plus rolldown return', correct: true },
          { text: 'yield income minus credit losses', tag: 'formula', why: 'Credit losses are a separate component.' },
          { text: 'the coupon rate only', tag: 'formula', why: 'Include rolldown return too.' }
        ],
        explain: 'It is the return if the curve stays put.' }
    ],
    cards: [
      ['Roles of bonds', 'Diversification, cash flows for liabilities, inflation hedging.'],
      ['Liability-based mandates', 'Cash flow matching, duration matching, contingent immunisation.'],
      ['Total-return mandates', 'Pure indexing, enhanced indexing, active management.'],
      ['Expected bond return', 'Yield income + rolldown − D × Δy + ½C × Δy² − credit losses ± currency.'],
      ['Rolling yield', 'Yield income + rolldown return.']
    ]
  });

  Rd({
    id: 'r3-pc-03',
    walk: { intro: 'An endowment commits ₹50 crore to a private equity fund. So far, 40% has been called.',
      steps: ['Called so far: 0.40 × 50 = ₹20 crore.', 'Uncalled commitment: ₹30 crore, which may be called at short notice.', 'The endowment must keep enough liquid assets to meet those calls.', 'Distributions from older funds help pay calls on newer ones.'] },
    struggle: 'Alternatives behave differently from listed assets: smoothed returns, lumpy cash flows and long lock-ups.',
    flow: 'Decide what alternatives should do in the portfolio, classify them by the risks they really carry, size the allocation with methods that correct for smoothed data, and plan liquidity: capital calls, distributions and the pace of new commitments.',
    ideas: [
      { h: 'Roles of alternatives',
        p: 'Capital growth (private equity), income (real estate, infrastructure, private credit), diversification (some hedge funds), inflation protection (commodities, real assets) and risk reduction.',
        eg: 'Toll roads with inflation-linked fees can protect against rising prices.',
        trap: 'Diversification can vanish in a crisis, when many assets fall together.' },
      { h: 'Classifying by risk',
        p: 'Instead of labels, group alternatives by risk factors: equity-like growth, interest-rate and inflation sensitivity, and diversifiers. This avoids treating private equity as a separate risk when it largely behaves like leveraged equity.',
        eg: 'Private equity and listed small caps both respond strongly to economic growth.',
        trap: 'Appraisal-based returns look smoother than the true risk; unsmooth them before comparing.' },
      { h: 'Sizing the allocation',
        p: 'Mean-variance with adjusted inputs, Monte Carlo simulation of cash flows and spending, and risk-factor-based approaches. Consider governance and resources: running a private markets programme needs skilled staff.',
        eg: 'A small family office may use funds of funds rather than build its own team.',
        trap: 'Mean-variance with unadjusted data over-allocates to alternatives.' },
      { h: 'Liquidity planning',
        p: 'Private funds call committed capital over several years and distribute later. Track called and uncalled commitments, expected distributions and NAV. Commitment pacing (how much to commit each year) keeps the target exposure steady.',
        eg: '₹50 crore committed with 40% called leaves ₹30 crore uncalled to plan for.',
        trap: 'Overcommitting and then facing a market fall can force selling liquid assets cheaply.' }
    ],
    case: {
      title: 'Building a private markets programme for a foundation',
      intro: '<p>A ₹2,000 crore foundation spends 5% a year and wants 15% in private equity and infrastructure. It currently has none. It is considering committing ₹300 crore to funds this year.</p>',
      qa: [
        { q: 'Why might committing ₹300 crore at once be unwise?', a: '<p>It concentrates on one vintage year and may lead to calls that strain liquidity; spreading commitments over several years smooths exposure.</p>' },
        { q: 'What liquidity needs must it plan for?', a: '<p>Annual spending of about ₹100 crore plus capital calls, and a buffer for market falls.</p>' },
        { q: 'How should it judge the funds’ risk?', a: '<p>By risk factors and with returns unsmoothed, since appraisal values understate volatility.</p>' },
        { q: 'What resources does it need?', a: '<p>Staff or advisers to select and monitor managers, or a fund of funds for access.</p>' }
      ]
    },
    questions: [
      { stem: 'An investor committed ₹50 crore to a private fund; 40% has been called. The uncalled commitment is:',
        options: [
          { text: '₹30 crore', correct: true },
          { text: '₹20 crore', tag: 'misread', why: 'That is the amount called.' },
          { text: '₹50 crore', tag: 'formula', why: 'Part has already been called.' }
        ],
        explain: '50 × (1 − 0.40) = 30.' },
      { stem: 'Appraisal-based returns on private real estate most likely:',
        options: [
          { text: 'understate true volatility', correct: true },
          { text: 'overstate true volatility', tag: 'sign', why: 'Appraisals smooth values.' },
          { text: 'match listed property returns exactly', tag: 'misread', why: 'Smoothing makes them differ.' }
        ],
        explain: 'Unsmooth returns before using them in allocation models.' },
      { stem: 'Commitment pacing is used mainly to:',
        options: [
          { text: 'keep exposure to private assets near target over time', correct: true },
          { text: 'avoid paying management fees', tag: 'misread', why: 'Fees are paid regardless of pacing.' },
          { text: 'guarantee higher returns', tag: 'misread', why: 'Pacing manages exposure and liquidity, not returns.' }
        ],
        explain: 'Commit steadily across vintage years.' },
      { stem: 'Classifying alternatives by risk factor helps because:',
        options: [
          { text: 'many alternatives share risks with listed assets, such as equity growth', correct: true },
          { text: 'alternatives have no risk', tag: 'misread', why: 'They have plenty.' },
          { text: 'it removes the need for liquidity planning', tag: 'misread', why: 'Liquidity planning is separate.' }
        ],
        explain: 'It avoids hidden concentration in the same underlying risks.' }
    ],
    cards: [
      ['Roles of alternatives', 'Growth, income, diversification, inflation protection, risk reduction.'],
      ['Risk-based classification', 'Group by underlying risk factors instead of asset labels.'],
      ['Smoothed returns', 'Appraisal values understate volatility and correlation; unsmooth them.'],
      ['Uncalled commitment', 'Committed capital not yet drawn; must be covered by liquidity.'],
      ['Commitment pacing', 'Commit steadily each year to hold private exposure near target.']
    ]
  });

  Rd({
    id: 'r3-pc-05',
    walk: { intro: 'A university endowment spends 5% of its average value over the last three years. The values were ₹100, ₹110 and ₹120 crore.',
      steps: ['Average value: (100 + 110 + 120) / 3 = ₹110 crore.', 'Spending: 5% × 110 = <b>₹5.5 crore</b>.', 'Averaging smooths spending, so the university’s budget doesn’t swing with markets.', 'To preserve purchasing power, the fund must earn at least spending plus inflation plus costs.'] },
    struggle: 'Five kinds of institution, each with different goals and limits. Compare them side by side.',
    flow: 'Every institution’s allocation follows from its liabilities, horizon, liquidity needs, rules and governance. Pensions match promises to workers, sovereign funds serve national goals, endowments fund institutions forever, insurers back policies, and banks match deposits and loans.',
    ideas: [
      { h: 'Defined benefit pensions',
        p: 'Liabilities are promised benefits. Risk tolerance depends on the funded status, the sponsor’s strength and the workforce’s age. Liability-driven investing hedges rate risk; a return-seeking portfolio aims to close any deficit.',
        eg: 'A well-funded plan with a strong sponsor can take more risk than an underfunded one with a weak sponsor.',
        trap: 'An older workforce shortens the horizon and raises liquidity needs.' },
      { h: 'Sovereign wealth funds',
        p: 'Types include budget stabilisation (short horizon, liquid), savings for future generations (long horizon), reserve investment, development (domestic projects) and pension reserve funds.',
        eg: 'An oil exporter keeps a liquid fund to cover budget gaps when oil prices fall.',
        trap: 'Political and reputational limits can outweigh pure return goals.' },
      { h: 'Endowments and foundations',
        p: 'Perpetual horizons and spending rules. The aim is intergenerational equity: support today’s needs while keeping real value for future ones. This allows heavy allocations to equities and alternatives.',
        eg: 'Spending 5% of a three-year average value smooths the budget.',
        trap: 'Required return ≈ spending rate + inflation + costs.' },
      { h: 'Insurers and banks',
        p: 'Insurers hold assets to back policies: life insurers have long, predictable liabilities; property and casualty insurers have shorter, less predictable ones. Banks manage assets and liabilities together, with tight liquidity and capital rules.',
        eg: 'A motor insurer needs more liquid assets than a life insurer, because claims can spike.',
        trap: 'Regulation shapes allocations heavily for both.' }
    ],
    case: {
      title: 'Three institutions, three allocations',
      intro: '<p>An analyst advises: a well-funded pension plan of a young, growing company; an oil exporter’s budget stabilisation fund; and a university endowment with a 5% spending rule.</p>',
      qa: [
        { q: 'Which can take the most equity risk, and why?', a: '<p>The <strong>endowment</strong> (perpetual horizon) and the <strong>young pension plan</strong> (long horizon, strong sponsor) can both take substantial risk.</p>' },
        { q: 'What should the stabilisation fund hold?', a: '<p>Mostly liquid, low-risk assets: it must pay out when oil prices fall, often when markets are weak.</p>' },
        { q: 'What return does the endowment need?', a: '<p>About spending + inflation + costs: for example 5% + 3% + 0.5% ≈ 8.5%.</p>' },
        { q: 'What does the pension plan hedge with bonds?', a: '<p>Interest rate risk in its liabilities, through a liability-driven portfolio.</p>' }
      ]
    },
    questions: [
      { stem: 'An endowment spends 5% of its average value over three years. Values were ₹100, ₹110 and ₹120 crore. Spending (₹ crore) is:',
        options: [
          { text: '5.5', correct: true },
          { text: '6.0', tag: 'misread', why: 'That uses only the latest value.' },
          { text: '16.5', tag: 'formula', why: 'Average the values first, then take 5%.' }
        ],
        explain: '5% × 110 = 5.5.' },
      { stem: 'Which institution most likely needs the most liquid portfolio?',
        options: [
          { text: 'A budget stabilisation sovereign fund', correct: true },
          { text: 'A savings fund for future generations', tag: 'misread', why: 'That has a very long horizon.' },
          { text: 'A university endowment', tag: 'misread', why: 'Endowments have perpetual horizons.' }
        ],
        explain: 'It must pay out at short notice when revenues fall.' },
      { stem: 'Compared with a life insurer, a property and casualty insurer typically has:',
        options: [
          { text: 'shorter and less predictable liabilities', correct: true },
          { text: 'longer and more predictable liabilities', tag: 'sign', why: 'That describes life insurers.' },
          { text: 'no regulatory constraints', tag: 'misread', why: 'Both are heavily regulated.' }
        ],
        explain: 'Claims can spike after disasters.' },
      { stem: 'A pension plan’s risk tolerance is most likely higher when:',
        options: [
          { text: 'it is well funded and its sponsor is financially strong', correct: true },
          { text: 'its workforce is mostly retired', tag: 'sign', why: 'That shortens the horizon and lowers risk tolerance.' },
          { text: 'it is underfunded with a weak sponsor', tag: 'sign', why: 'That lowers risk tolerance.' }
        ],
        explain: 'Funding and sponsor strength provide a cushion.' }
    ],
    cards: [
      ['DB pension risk tolerance', 'Higher with strong funding, strong sponsor, young workforce.'],
      ['Types of sovereign wealth fund', 'Budget stabilisation, savings, reserve investment, development, pension reserve.'],
      ['Endowment objective', 'Intergenerational equity; required return ≈ spending + inflation + costs.'],
      ['Life vs P&C insurers', 'Life: long, predictable liabilities. P&C: shorter, less predictable.'],
      ['Banks’ portfolios', 'Managed with liabilities; tight liquidity and capital rules.']
    ]
  });

  Rd({
    id: 'r3-pc-07',
    walk: { intro: 'An oil-exporting country expects budget shortfalls of $5 billion a year if oil prices stay low for two years.',
      steps: ['Its stabilisation tranche must cover 2 × $5 billion = $10 billion.', 'That tranche holds short-term, high-quality, liquid assets.', 'Surplus wealth goes into a long-horizon savings tranche for future generations.', 'Each tranche has its own objective, horizon and allocation.'] },
    struggle: 'A sovereign fund can have several goals at once. The case asks you to separate them.',
    flow: 'Identify the fund’s purposes and the country’s situation, split the money into tranches by purpose, set each tranche’s horizon, liquidity and risk, then choose an allocation and governance that can hold steady through political pressure.',
    ideas: [
      { h: 'Purpose sets the horizon',
        p: 'A stabilisation tranche smooths the budget over years; a savings tranche preserves wealth for decades; a development tranche funds domestic projects; a reserve tranche supports the currency.',
        eg: 'Money that may be needed next year can’t be invested like money meant for 2060.',
        trap: 'Mixing purposes in one pool makes risk too high for some and too low for others.' },
      { h: 'Correlation with the home economy',
        p: 'A commodity exporter’s economy already depends on that commodity. The fund should avoid adding more of the same exposure and diversify into assets that do well when the commodity falls.',
        eg: 'An oil fund holding oil company shares doubles up on oil risk.',
        trap: 'Investing heavily at home increases concentration, not diversification.' },
      { h: 'Allocation by tranche',
        p: 'Stabilisation: cash and short government bonds. Savings: global equities, bonds and alternatives, with a long horizon allowing illiquid assets. Development: domestic infrastructure, judged partly on economic impact.',
        eg: 'A savings tranche might hold 60% global equities and 20% private assets.',
        trap: 'Judge each tranche against its own goal and benchmark.' },
      { h: 'Governance',
        p: 'Clear rules on deposits and withdrawals, independence from short-term politics, transparency and professional management help the fund keep its long-term discipline.',
        eg: 'A rule that the government may withdraw only a set share each year protects the savings tranche.',
        trap: 'Weak governance invites raids on the fund in hard times.' }
    ],
    case: {
      title: 'Designing a fund for an oil exporter',
      intro: '<p>A country earns most of its revenue from oil. It has $60 billion to invest. It fears budget gaps of $5 billion a year if oil stays low for two years, and wants to save for when the oil runs out in about 30 years.</p>',
      qa: [
        { q: 'How big should the stabilisation tranche be?', a: '<p>About 2 × $5 billion = <strong>$10 billion</strong>, in liquid, low-risk assets.</p>' },
        { q: 'How should the remaining $50 billion be invested?', a: '<p>As a long-horizon savings tranche: diversified global equities, bonds and private assets.</p>' },
        { q: 'What should the savings tranche avoid?', a: '<p>Heavy oil and energy exposure, which would add to the country’s existing oil risk.</p>' },
        { q: 'What governance rule would help?', a: '<p>Limits on withdrawals from the savings tranche and independence from yearly budget politics.</p>' }
      ]
    },
    questions: [
      { stem: 'A country expects budget gaps of $5 billion a year for two years. Its stabilisation tranche should be about:',
        options: [
          { text: '$10 billion', correct: true },
          { text: '$5 billion', tag: 'formula', why: 'That covers only one year.' },
          { text: '$2.5 billion', tag: 'formula', why: 'Multiply by two years, don’t divide.' }
        ],
        explain: '2 × 5 = 10.' },
      { stem: 'An oil exporter’s savings fund should most likely:',
        options: [
          { text: 'avoid concentrating in energy assets', correct: true },
          { text: 'invest mainly in oil company shares', tag: 'sign', why: 'That doubles the country’s oil exposure.' },
          { text: 'hold only cash', tag: 'misread', why: 'A long horizon suits growth assets.' }
        ],
        explain: 'Diversify away from the home economy’s main risk.' },
      { stem: 'Which tranche can hold the most illiquid assets?',
        options: [
          { text: 'The long-horizon savings tranche', correct: true },
          { text: 'The budget stabilisation tranche', tag: 'sign', why: 'It must be ready to pay out.' },
          { text: 'The currency reserve tranche', tag: 'misread', why: 'Reserves must be liquid.' }
        ],
        explain: 'A long horizon allows illiquid assets.' },
      { stem: 'Why separate a sovereign fund into tranches?',
        options: [
          { text: 'Each purpose has its own horizon, liquidity need and risk', correct: true },
          { text: 'To pay more management fees', tag: 'misread', why: 'Fees aren’t the reason.' },
          { text: 'Regulators require exactly three tranches', tag: 'misread', why: 'No such rule exists.' }
        ],
        explain: 'Separate goals need separate allocations.' }
    ],
    cards: [
      ['Sovereign fund tranches', 'Stabilisation, savings, development, reserves: each with its own horizon.'],
      ['Stabilisation tranche', 'Liquid, low-risk assets sized to likely budget gaps.'],
      ['Savings tranche', 'Long horizon; diversified global growth and private assets.'],
      ['Home-economy correlation', 'Avoid adding the same risks the economy already carries.'],
      ['SWF governance', 'Clear deposit and withdrawal rules, independence, transparency.']
    ]
  });

  Rd({
    id: 'r3-perf-02',
    walk: { intro: 'A manager returned 8% when the benchmark rose 10%, and lost 6% when the benchmark fell 10%.',
      steps: ['Upside capture = 8 / 10 = 80%.', 'Downside capture = 6 / 10 = 60%.', 'Capture ratio = 80% / 60% = <b>1.33</b>.', 'Above 1 means the manager captures more of the gains than the losses: a convex, defensive profile.'] },
    struggle: 'Selection blends numbers with judgement, and it is easy to hire last year’s winner.',
    flow: 'Define the role the manager will fill, screen a universe on numbers, then dig into the investment process and the business behind it. Check that the manager’s style fits, read the capture and drawdown record, and choose a fee structure that aligns interests.',
    ideas: [
      { h: 'Type I and Type II errors',
        p: 'Type I: hiring (or keeping) a manager who has no skill. Type II: not hiring (or firing) one who has skill. Short records make both likely, because luck and skill look alike.',
        eg: 'Firing a skilled manager after one bad year is a Type II error.',
        trap: 'Investors often worry more about Type I and overlook the cost of Type II.' },
      { h: 'Quantitative screening',
        p: 'Returns-based style analysis (regressing returns on style indexes) and holdings-based analysis show what the manager really does. Upside and downside capture ratios and maximum drawdown show behaviour in good and bad markets.',
        eg: 'A “value” manager whose returns track a growth index is drifting from its style.',
        trap: 'Returns-based analysis can miss recent changes; holdings show more but need data.' },
      { h: 'Qualitative due diligence',
        p: 'Investment due diligence: philosophy, process, people, portfolio. Operational due diligence: controls, valuation, trading, compliance, service providers. A weak business can sink a good investor.',
        eg: 'A fund that values its own illiquid holdings with no independent check is an operational red flag.',
        trap: 'Strong past returns don’t make up for weak operations.' },
      { h: 'Fee structures',
        p: 'Asset-based fees (a % of AUM) are simple. Performance fees share gains: features include a hurdle rate, a high-water mark (no fees until past losses are recovered), and clawbacks. Symmetric fees share losses too.',
        eg: 'A 20% fee on returns above a 5% hurdle, on a 15% return on ₹100 crore, is 20% × ₹10 crore = ₹2 crore.',
        trap: 'Performance fees can encourage risk-taking; caps and high-water marks help.' }
    ],
    case: {
      title: 'Hiring a small-cap manager for a pension fund',
      intro: '<p>A pension fund shortlists two small-cap managers. Manager A has five years of strong returns, upside capture 120% and downside capture 115%. Manager B has ten years of steady results, upside 90% and downside 70%. A charges 1% plus 20% with no high-water mark; B charges 0.8% with no performance fee.</p>',
      qa: [
        { q: 'Compare the capture ratios.', a: '<p>A: 120 / 115 ≈ <strong>1.04</strong>. B: 90 / 70 ≈ <strong>1.29</strong>: B protects better in falls.</p>' },
        { q: 'What concerns A’s fee?', a: '<p>No high-water mark: A could earn performance fees after recovering from losses the fund already paid fees on.</p>' },
        { q: 'What error could the fund make by choosing A on five years of returns?', a: '<p>A <strong>Type I</strong> error: hiring a manager whose good run was luck.</p>' },
        { q: 'What else should the fund check?', a: '<p>Operational due diligence, style consistency, and capacity in small caps.</p>' }
      ]
    },
    questions: [
      { stem: 'Upside capture 80%, downside capture 60%. The capture ratio is closest to:',
        options: [
          { text: '1.33', correct: true },
          { text: '0.75', tag: 'formula', why: 'Divide upside capture by downside capture, not the reverse.' },
          { text: '20', tag: 'formula', why: 'Divide, don’t subtract.' }
        ],
        explain: '80 / 60 = 1.33.' },
      { stem: 'A fund returns 15% on ₹100 crore. The fee is 20% of returns above a 5% hurdle. The performance fee is:',
        options: [
          { text: '₹2 crore', correct: true },
          { text: '₹3 crore', tag: 'formula', why: 'Charge only on returns above the hurdle (10%).' },
          { text: '₹1 crore', tag: 'formula', why: '20% of ₹10 crore is ₹2 crore.' }
        ],
        explain: '20% × (15% − 5%) × 100 = 2.' },
      { stem: 'Firing a manager who actually has skill is a:',
        options: [
          { text: 'Type II error', correct: true },
          { text: 'Type I error', tag: 'sign', why: 'Type I is hiring or keeping one without skill.' },
          { text: 'style drift', tag: 'misread', why: 'That is a change in the manager’s approach.' }
        ],
        explain: 'Rejecting a true skill is the Type II mistake.' },
      { stem: 'A high-water mark means the manager:',
        options: [
          { text: 'earns performance fees only after recovering past losses', correct: true },
          { text: 'earns fees only above a set hurdle rate', tag: 'misread', why: 'That is a hurdle, a different feature.' },
          { text: 'must return fees from earlier years', tag: 'misread', why: 'That is a clawback.' }
        ],
        explain: 'It stops paying twice for the same gains.' }
    ],
    cards: [
      ['Type I vs Type II in manager selection', 'Type I: hire or keep an unskilled manager. Type II: reject or fire a skilled one.'],
      ['Capture ratio', 'Upside capture ÷ downside capture; above 1 is convex.'],
      ['Investment vs operational due diligence', 'Process, people and portfolio; controls, valuation, compliance and service providers.'],
      ['Performance fee features', 'Hurdle rate, high-water mark, clawback, caps.'],
      ['Returns-based vs holdings-based style analysis', 'Regression on style indexes vs examining actual holdings.']
    ]
  });

  Rd({
    id: 'r3-ethics-10',
    walk: { intro: 'An asset management firm wants to tell clients it complies with the Asset Manager Code.',
      steps: ['It must comply with all of the Code’s requirements; partial compliance can’t be claimed.', 'The claim is made by the firm as a whole, not by one team or fund.', 'It should notify CFA Institute of its claim.', 'It can then say so, but not that CFA Institute has checked or certified it.'] },
    struggle: 'The Code looks like the Standards but applies to firms, and its six parts are easy to blur.',
    flow: 'The Asset Manager Code is a voluntary code for firms. It sets general principles (act fairly, put clients first, act with skill and care) and requirements in six areas, with recommendations on how to meet them.',
    ideas: [
      { h: 'Who it applies to',
        p: 'Firms that manage assets for clients. It is voluntary, but a firm that claims compliance must meet every requirement across the whole firm, and should notify CFA Institute.',
        eg: 'A firm can’t claim compliance for its equity funds only.',
        trap: 'CFA Institute doesn’t verify claims; firms may hire third parties to check.' },
      { h: 'Loyalty to clients; investment process and actions',
        p: 'Put client interests first, keep client information confidential, refuse gifts that could compromise independence. Invest with reasonable care, have a reasonable basis for decisions, stick to stated mandates and strategies, and act fairly between clients.',
        eg: 'A firm that drifts from a stated low-risk strategy breaks the investment process requirements.',
        trap: 'Fair treatment includes allocating trades fairly among clients.' },
      { h: 'Trading; risk management, compliance and support',
        p: 'Don’t trade on material nonpublic information or manipulate markets, seek best execution, allocate trades fairly. Maintain compliance policies, appoint a compliance officer, keep records, have business continuity plans and assess risk.',
        eg: 'Using client commissions to pay for research must benefit the clients (soft dollars).',
        trap: 'Firms need a designated compliance officer with real authority.' },
      { h: 'Performance and valuation; disclosures',
        p: 'Present performance fairly and accurately, and use fair-market prices for valuation (independent sources where possible). Disclose conflicts, fees, the investment process, regulatory actions, and any change in key staff or strategy.',
        eg: 'A firm valuing illiquid bonds at its own optimistic prices breaks the valuation requirement.',
        trap: 'Disclosures should be timely, accurate and in plain language.' }
    ],
    case: {
      title: 'Is Sahyadri Asset Management compliant?',
      intro: '<p>Sahyadri Asset Management claims compliance with the Asset Manager Code for its two flagship funds but not its smaller funds. Its CIO values the firm’s unlisted bond holdings himself. It recently changed its lead portfolio manager without telling clients.</p>',
      qa: [
        { q: 'Can Sahyadri claim compliance for only two funds?', a: '<p><strong>No</strong>: compliance must be claimed firm-wide, for every requirement.</p>' },
        { q: 'What is wrong with the CIO’s valuations?', a: '<p>Prices should be fair-market values from independent sources where possible; self-valuation is a conflict.</p>' },
        { q: 'What disclosure did Sahyadri miss?', a: '<p>Changes in key staff must be disclosed to clients promptly.</p>' },
        { q: 'Can Sahyadri say CFA Institute certified it?', a: '<p><strong>No</strong>: CFA Institute doesn’t verify claims of compliance.</p>' }
      ]
    },
    questions: [
      { stem: 'A firm that adopts the Asset Manager Code must:',
        options: [
          { text: 'comply with all requirements, firm-wide', correct: true },
          { text: 'comply only for funds it chooses', tag: 'formula', why: 'Partial or fund-level claims aren’t allowed.' },
          { text: 'be certified by CFA Institute first', tag: 'misread', why: 'CFA Institute doesn’t certify compliance.' }
        ],
        explain: 'Compliance is all or nothing, at firm level.' },
      { stem: 'Which is one of the six areas of the Asset Manager Code?',
        options: [
          { text: 'Performance and valuation', correct: true },
          { text: 'Reference to the CFA designation', tag: 'misread', why: 'That is in the Standards of Practice for individuals.' },
          { text: 'Market manipulation only', tag: 'misread', why: 'That falls within trading, not a separate area.' }
        ],
        explain: 'The six: loyalty, investment process, trading, risk management and compliance, performance and valuation, disclosures.' },
      { stem: 'Under the Code, a change of lead portfolio manager should be:',
        options: [
          { text: 'disclosed to clients promptly', correct: true },
          { text: 'kept confidential', tag: 'sign', why: 'Clients rely on key staff; changes must be disclosed.' },
          { text: 'disclosed only at the annual review', tag: 'formula', why: 'Disclosures should be timely.' }
        ],
        explain: 'Material changes are disclosed promptly.' },
      { stem: 'The Code asks firms to value holdings:',
        options: [
          { text: 'at fair-market prices, from independent sources where possible', correct: true },
          { text: 'at cost', tag: 'misread', why: 'Cost may not reflect current value.' },
          { text: 'at the portfolio manager’s estimate', tag: 'formula', why: 'That is a conflict of interest.' }
        ],
        explain: 'Independent pricing protects clients.' }
    ],
    cards: [
      ['Asset Manager Code: six areas', 'Loyalty to clients; investment process; trading; risk management, compliance and support; performance and valuation; disclosures.'],
      ['Claiming compliance', 'Voluntary, all requirements, firm-wide; notify CFA Institute; no verification by CFA Institute.'],
      ['Compliance officer', 'Firms must designate one with real authority.'],
      ['Valuation under the Code', 'Fair-market prices, independent sources where possible.'],
      ['Required disclosures', 'Conflicts, fees, process, regulatory actions, key staff and strategy changes.']
    ]
  });
})();
