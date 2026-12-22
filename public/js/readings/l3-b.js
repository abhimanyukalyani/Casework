/* Level III pathway reading pages: portfolio management, private markets and private wealth. Written for this site. */
(function () {
  'use strict';
  const Rd = window.Reading;

  Rd({
    id: 'r3-pwpm-03',
    walk: { intro: 'A portfolio holds shares A, B and C at 50%, 30% and 20%. The benchmark holds them at 40%, 40% and 20%.',
      steps: ['Active weights: A +10%, B −10%, C 0%.', 'Active share = ½ × (10 + 10 + 0) = <b>10%</b>.', 'If A returns 10% and B 5%, active return = 0.10 × 10% − 0.10 × 5% = 0.5%.', 'Active risk then shows how much that return could vary.'] },
    struggle: 'Active share and active risk sound alike but measure different things.',
    flow: 'Active managers express views through active weights. Active share measures how different the holdings are; active risk measures how much returns may differ from the benchmark. Position sizes, constraints and diversification decide how much risk each idea gets.',
    ideas: [
      { h: 'Active share',
        p: 'Active share = ½ × Σ |portfolio weight − benchmark weight|. Zero means the portfolio is the benchmark; 100% means no overlap.',
        eg: 'A portfolio of shares not in the index at all has an active share of 100%.',
        trap: 'High active share doesn’t mean high active risk: many small, offsetting bets can diversify risk away.' },
      { h: 'Active risk',
        p: 'Active risk (tracking error) is the standard deviation of active returns. Active risk² ≈ (portfolio beta − 1)² × market variance + active specific variance. It rises with bigger active weights and fewer, more correlated positions.',
        eg: 'Beta 1.1 with market volatility 20% adds (0.1 × 20%)² = 4 units of variance; with specific variance of 5, active risk is 3%.',
        trap: 'A closet indexer has low active share and low active risk but charges active fees.' },
      { h: 'Building the portfolio',
        p: 'Decide where active risk comes from (factor tilts, stock picks, sector bets), set limits on single positions and sectors, and size positions by conviction and risk. Consider liquidity and turnover costs.',
        eg: 'A manager caps any one share at 5% above its benchmark weight.',
        trap: 'Strong conviction doesn’t justify a position too big to sell easily.' },
      { h: 'Information ratio',
        p: 'Information ratio = active return ÷ active risk. It measures how much excess return is earned per unit of active risk.',
        eg: 'Active return 2% with active risk 4% gives an information ratio of 0.5.',
        trap: 'Adding leverage to active bets scales both return and risk, leaving the ratio unchanged.' }
    ],
    case: {
      title: 'Measuring Aarav’s active bets',
      intro: '<p style="margin-top:0">Aarav holds shares A, B and C at <strong>50%, 30%, 20%</strong>; the benchmark holds <strong>40%, 40%, 20%</strong>. This year A returned <strong>10%</strong>, B <strong>5%</strong> and C <strong>8%</strong>. His beta is <strong>1.1</strong>, market volatility <strong>20%</strong>, and active specific variance <strong>5</strong> (in %²). Give answers to two decimals.</p>',
      steps: [
        { ask: 'Active share?', unit: ' %', ans: 10, tol: 0.01, dp: 2, wrong: [{ v: 20, tol: 0.01, msg: 'Halve the sum of absolute active weights.' }, { v: 0, tol: 0.01, msg: 'Use absolute values: +10 and −10 both count.' }], hint: '½ × (|+10| + |−10| + 0).', show: '0.5 × 20' },
        { ask: 'Active return?', unit: ' %', ans: 0.5, tol: 0.01, dp: 2, wrong: [{ v: 1.5, tol: 0.01, msg: 'B’s active weight is negative: subtract 0.10 × 5%.' }], hint: '0.10 × 10% + (−0.10) × 5%.', show: '1.0 − 0.5' },
        { ask: 'Active risk?', unit: ' %', ans: 3, tol: 0.01, dp: 2, wrong: [{ v: 9, tol: 0.01, msg: 'That is the variance. Take the square root.' }, { v: 4.24, tol: 0.01, msg: 'Square the beta term: (0.1 × 20)² = 4.' }], hint: '√[(1.1 − 1)² × 20² + 5].', show: '√(4 + 5)' },
        { ask: 'Information ratio?', ans: 0.17, tol: 0.005, dp: 2, wrong: [{ v: 6, tol: 0.01, msg: 'Divide active return by active risk, not the reverse.' }], hint: '0.5 / 3.', show: '0.5 / 3' }
      ],
      done: 'Aarav’s portfolio is close to the benchmark (10% active share) yet carries 3% active risk, partly from his beta. His information ratio of 0.17 is modest.'
    },
    questions: [
      { stem: 'A portfolio holds no shares that are in its benchmark. Its active share is:',
        options: [
          { text: '100%', correct: true },
          { text: '50%', tag: 'formula', why: 'With no overlap, ½ × (100 + 100) = 100%.' },
          { text: '200%', tag: 'formula', why: 'Halve the sum of absolute differences.' }
        ],
        explain: '½ × Σ|differences| = ½ × 200% = 100%.' },
      { stem: 'Active return 2%, active risk 4%. The information ratio is:',
        options: [
          { text: '0.5', correct: true },
          { text: '2', tag: 'formula', why: 'Divide return by risk.' },
          { text: '8', tag: 'formula', why: 'Divide, don’t multiply.' }
        ],
        explain: '2 / 4 = 0.5.' },
      { stem: 'A manager holds 40 shares from a 500-share index with weights far from the benchmark. Active share is most likely:',
        options: [
          { text: 'high', correct: true },
          { text: 'close to zero', tag: 'sign', why: 'Holding few index shares at different weights means little overlap.' },
          { text: 'negative', tag: 'misread', why: 'Active share can’t be negative.' }
        ],
        explain: 'Few holdings and different weights mean low overlap.' },
      { stem: 'A “closet indexer” typically has:',
        options: [
          { text: 'low active share and low active risk', correct: true },
          { text: 'high active share and high active risk', tag: 'sign', why: 'That describes a concentrated stock-picker.' },
          { text: 'high active share and low active risk', tag: 'misread', why: 'That is a diversified stock-picker.' }
        ],
        explain: 'It hugs the benchmark while charging active fees.' }
    ],
    cards: [
      ['Active share', '½ × Σ |portfolio weight − benchmark weight|; 0 = index, 100% = no overlap.'],
      ['Active risk', 'Standard deviation of active returns; ² ≈ (β − 1)²σm² + specific variance.'],
      ['Information ratio', 'Active return ÷ active risk.'],
      ['Closet indexer', 'Low active share and active risk, but active fees.'],
      ['Position limits', 'Caps on single-stock and sector active weights to control risk and liquidity.']
    ]
  });

  Rd({
    id: 'r3-pwpm-08',
    walk: { intro: 'An endowment uses a smoothing rule: spending = 70% × last year’s spending adjusted for inflation + 30% × (5% × last year’s value).',
      steps: ['Last year’s spending was ₹50 crore; inflation 4%: 50 × 1.04 = ₹52 crore.', '5% of last year’s value of ₹1,000 crore = ₹50 crore.', 'Spending = 0.7 × 52 + 0.3 × 50 = 36.4 + 15 = <b>₹51.4 crore</b>.', 'The university gets a steady, slowly adjusting budget.'] },
    struggle: 'The case blends spending rules, intergenerational fairness and an aggressive allocation.',
    flow: 'An endowment must fund today’s university and tomorrow’s equally. That sets a return target (spending + inflation + costs), a spending rule that smooths payouts, and an allocation, often rich in equities and private assets, that the endowment’s liquidity and governance can actually support.',
    ideas: [
      { h: 'Intergenerational equity',
        p: 'Spend enough to support current students and research while keeping the fund’s real value for future generations. Required return ≈ spending rate + inflation + costs.',
        eg: 'Spending 5% with 3% inflation and 0.5% costs needs about 8.5% a year.',
        trap: 'Spending more in good years without cutting in bad ones erodes real value.' },
      { h: 'Spending rules',
        p: 'Simple rule: a fixed % of current value (volatile). Rolling average: a % of the average of recent values (smoother). Geometric smoothing: a weighted blend of last year’s inflation-adjusted spending and a % of value.',
        eg: '0.7 × (50 × 1.04) + 0.3 × (5% × 1,000) = ₹51.4 crore.',
        trap: 'Smoother rules adjust slowly, so a big market fall can leave spending too high for a while.' },
      { h: 'The endowment model',
        p: 'Long horizons and expert staff let large endowments hold big shares in private equity, venture capital, hedge funds and real assets, aiming for illiquidity and skill premiums.',
        eg: 'Some large university funds hold more than half their assets in alternatives.',
        trap: 'Smaller endowments without access or staff may not reproduce these results.' },
      { h: 'Liquidity and governance',
        p: 'Keep enough liquid assets for spending, capital calls and a downturn. An investment committee sets policy; staff or an outsourced CIO run the portfolio. Donor restrictions may limit how some money is used.',
        eg: 'In a crash, a fund with too few liquid assets may have to sell private stakes at a discount.',
        trap: 'Restricted gifts can’t be spent on just anything.' }
    ],
    case: {
      title: 'Reviewing the Godavari University endowment',
      intro: '<p>The ₹1,000 crore Godavari University endowment spends 6% of current value each year. Inflation is 4% and costs 0.5%. It holds 60% in private assets, managed by two staff. Spending swung by 25% last year after markets fell.</p>',
      qa: [
        { q: 'What return does it need?', a: '<p>About 6% + 4% + 0.5% = <strong>10.5%</strong>, which is ambitious.</p>' },
        { q: 'How could it stop spending swinging so much?', a: '<p>Use a rolling-average or geometric smoothing rule rather than a % of current value.</p>' },
        { q: 'What concerns the 60% private allocation?', a: '<p>Liquidity for spending and calls in a downturn, and whether two staff can select and monitor so many funds.</p>' },
        { q: 'What might the committee change?', a: '<p>Lower the spending rate, smooth it, and size private assets to its liquidity and staff.</p>' }
      ]
    },
    questions: [
      { stem: 'Smoothing rule: 70% × last year’s spending × (1 + inflation) + 30% × (5% × last year’s value). Last spending ₹50 crore, inflation 4%, last value ₹1,000 crore. Spending is:',
        options: [
          { text: '₹51.4 crore', correct: true },
          { text: '₹52.0 crore', tag: 'formula', why: 'That is 100% of last year’s spending adjusted for inflation; blend with 30% of the value rule.' },
          { text: '₹50.0 crore', tag: 'misread', why: 'That is the value-based part alone.' }
        ],
        explain: '0.7 × 52 + 0.3 × 50 = 51.4.' },
      { stem: 'Spending 5%, inflation 3%, costs 0.5%. The approximate return needed to preserve real value is:',
        options: [
          { text: '8.5%', correct: true },
          { text: '5%', tag: 'formula', why: 'Add inflation and costs to spending.' },
          { text: '7.5%', tag: 'formula', why: 'Include costs too.' }
        ],
        explain: '5 + 3 + 0.5 = 8.5.' },
      { stem: 'Which spending rule produces the most volatile spending?',
        options: [
          { text: 'A fixed % of current market value', correct: true },
          { text: 'A % of a rolling three-year average', tag: 'sign', why: 'Averaging smooths spending.' },
          { text: 'A geometric smoothing rule', tag: 'sign', why: 'It blends in last year’s spending, which smooths it.' }
        ],
        explain: 'Spending moves with each year’s market value.' },
      { stem: 'A small endowment copying a large one’s 60% private allocation most likely faces:',
        options: [
          { text: 'limited access to top managers and too few staff', correct: true },
          { text: 'too much liquidity', tag: 'sign', why: 'Private assets reduce liquidity.' },
          { text: 'a shorter horizon', tag: 'misread', why: 'Endowments are perpetual regardless of size.' }
        ],
        explain: 'Scale and expertise drive endowment-model results.' }
    ],
    cards: [
      ['Intergenerational equity', 'Fund today’s needs while preserving real value for the future.'],
      ['Endowment required return', '≈ spending rate + inflation + costs.'],
      ['Spending rules', 'Simple % of value, rolling average, geometric smoothing.'],
      ['Geometric smoothing', 'w × last spending × (1 + inflation) + (1 − w) × (rate × last value).'],
      ['Endowment model', 'Heavy alternatives, relying on long horizon, access and skill.']
    ]
  });

  Rd({
    id: 'r3-pwpmk-02',
    walk: { intro: 'An investor commits ₹500 crore to a private equity fund that charges 2% a year on commitments and 20% carried interest.',
      steps: ['During the investment period, the management fee is 2% × ₹500 crore = ₹10 crore a year.', 'The general partner calls capital as it finds deals, over about five years.', 'If the fund later earns ₹200 crore of profit (above any hurdle, with full catch-up), carry is 20% × 200 = ₹40 crore.', 'The investor nets ₹160 crore of that profit.'] },
    struggle: 'Private funds look simple from outside; the fees, timing and incentives take work to see.',
    flow: 'A general partner (GP) raises a fund from limited partners (LPs), invests over a few years, then improves and sells the companies. LPs choose GPs by track record and process, negotiate terms, monitor the fund, and may add co-investments or trade in the secondary market.',
    ideas: [
      { h: 'The fund life cycle',
        p: 'Fundraising (commitments), investment period (capital calls, usually 3 to 5 years), holding and value creation, and harvesting (exits and distributions). Most funds last about 10 years, with extensions.',
        eg: 'Early years show negative returns from fees before exits begin: the J-curve.',
        trap: 'Interim IRRs early in a fund’s life say little about its final result.' },
      { h: 'GP economics',
        p: 'Management fee (often about 2% of commitments, then of invested capital); carried interest (often 20% of profits) after a hurdle (preferred return, often 8%) with a catch-up; waterfalls are whole-fund (European) or deal-by-deal (American).',
        eg: 'On ₹500 crore committed, a 2% fee is ₹10 crore a year.',
        trap: 'Deal-by-deal waterfalls pay carry earlier and favour the GP; clawbacks protect LPs.' },
      { h: 'LP due diligence and monitoring',
        p: 'Assess the team, strategy, track record (and its persistence), alignment (GP’s own commitment), terms and operations. Monitor with regular reports, valuations and advisory committee seats.',
        eg: 'A GP investing 3% of its own money alongside LPs signals alignment.',
        trap: 'Past top-quartile results persist less than many assume, especially in buyouts.' },
      { h: 'Co-investments and secondaries',
        p: 'Co-investments let LPs invest directly alongside a fund, often with lower or no fees. Secondaries let LPs sell fund stakes before the end, or buy into mature funds, shortening the J-curve.',
        eg: 'An LP needing cash sells a 7-year-old fund stake at a 10% discount to NAV.',
        trap: 'Co-investments need quick decisions and add concentration risk.' }
    ],
    case: {
      title: 'Choosing a buyout fund for a pension plan',
      intro: '<p>A pension plan is weighing two buyout funds. Fund X: 2% fee, 20% carry, 8% hurdle, whole-fund waterfall, GP commits 1%. Fund Y: 1.75% fee, 20% carry, no hurdle, deal-by-deal waterfall without clawback, GP commits 3%.</p>',
      qa: [
        { q: 'Which fee terms favour the LP?', a: '<p>Fund X’s hurdle and whole-fund waterfall; Fund Y’s lower fee and higher GP commitment.</p>' },
        { q: 'What is the risk in Fund Y’s waterfall?', a: '<p>Carry is paid on early winning deals; without a clawback, the GP keeps it even if later deals lose money.</p>' },
        { q: 'What would you ask both GPs?', a: '<p>About team stability, how past returns were created, valuation policy and co-investment rights.</p>' },
        { q: 'How might the plan manage its J-curve?', a: '<p>Commit steadily across vintages and consider buying some secondaries.</p>' }
      ]
    },
    questions: [
      { stem: 'An LP commits ₹500 crore to a fund with a 2% annual management fee on commitments. The annual fee is:',
        options: [
          { text: '₹10 crore', correct: true },
          { text: '₹100 crore', tag: 'input', why: '2% of 500 is 10, not 100.' },
          { text: '₹1 crore', tag: 'input', why: 'Check the percentage: 2% of 500 is 10.' }
        ],
        explain: '500 × 0.02 = 10.' },
      { stem: 'A fund earns ₹200 crore of profit; carried interest is 20% (assume the hurdle is met with full catch-up). Carry is:',
        options: [
          { text: '₹40 crore', correct: true },
          { text: '₹160 crore', tag: 'misread', why: 'That is the LPs’ share.' },
          { text: '₹20 crore', tag: 'formula', why: '20% of 200 is 40.' }
        ],
        explain: '0.20 × 200 = 40.' },
      { stem: 'Which waterfall structure generally favours the limited partners?',
        options: [
          { text: 'Whole-fund (European)', correct: true },
          { text: 'Deal-by-deal (American) without clawback', tag: 'sign', why: 'That pays carry earlier, favouring the GP.' },
          { text: 'Neither; they always give the same result', tag: 'misread', why: 'Timing and clawbacks make them differ.' }
        ],
        explain: 'Carry is paid only after LPs get their capital and hurdle back across the fund.' },
      { stem: 'The J-curve describes:',
        options: [
          { text: 'negative early returns from fees and costs before exits lift returns', correct: true },
          { text: 'a fund’s fee falling over time', tag: 'misread', why: 'That is a fee step-down.' },
          { text: 'the shape of the yield curve', tag: 'misread', why: 'Unrelated.' }
        ],
        explain: 'Early fees and unrealised holdings depress interim returns.' }
    ],
    cards: [
      ['Private fund life cycle', 'Fundraising, investment period, value creation, harvesting; about 10 years.'],
      ['Management fee and carry', 'Fee ≈ 2% of commitments; carry ≈ 20% of profits after a hurdle and catch-up.'],
      ['Whole-fund vs deal-by-deal waterfall', 'Whole-fund pays carry after all LP capital and hurdle; deal-by-deal pays earlier.'],
      ['J-curve', 'Negative early returns from fees before exits.'],
      ['Co-investments and secondaries', 'Direct deals alongside funds at low fees; buying or selling fund stakes early.']
    ]
  });

  Rd({
    id: 'r3-pwpw-01',
    walk: { intro: 'A client with ₹5 crore of investable assets is choosing an adviser who charges 1% a year of assets under management.',
      steps: ['Annual fee: 1% × ₹5 crore = ₹5 lakh.', 'Alternatives: a flat retainer, hourly fees, or commissions on products sold.', 'Each model creates different incentives: commissions reward selling; AUM fees reward growing assets.', 'The client should choose the model that best aligns with their needs.'] },
    struggle: 'Many kinds of firm, client and fee model. Sort them by who they serve and how they are paid.',
    flow: 'Private wealth clients range from the mass affluent to ultra-high-net-worth families. They are served by private banks, wealth managers, family offices and independent advisers, paid in different ways and regulated differently. Technology is reshaping service and cost.',
    ideas: [
      { h: 'Client segments',
        p: 'Mass affluent, high-net-worth and ultra-high-net-worth. Wealthier clients need broader services: tax, estate, philanthropy, family governance, lending.',
        eg: 'A mass-affluent saver may need a simple plan and low-cost funds; a UHNW family may need trusts and a family office.',
        trap: 'Wealth isn’t the only factor: complexity matters too.' },
      { h: 'Who serves them',
        p: 'Private banks (lending plus advice), wealth management firms, independent advisers, and family offices: single-family offices serve one family; multi-family offices share costs across several.',
        eg: 'A family with ₹2,000 crore may set up its own single-family office.',
        trap: 'Single-family offices are costly; they suit only very large fortunes.' },
      { h: 'How advisers are paid',
        p: 'Asset-based fees (a % of AUM), flat retainers, hourly fees, commissions, or a mix. Each has its own conflicts.',
        eg: '1% of ₹5 crore is ₹5 lakh a year.',
        trap: 'Commission-based advice can push products that pay the adviser best.' },
      { h: 'Regulation and technology',
        p: 'Advisers may be held to a fiduciary standard (client’s best interest) or a suitability standard. Robo-advisers and hybrid models cut costs for simpler needs.',
        eg: 'A robo-adviser builds a diversified portfolio for a low fee, with a human available on request.',
        trap: 'Technology handles simple needs well but not complex family situations.' }
    ],
    case: {
      title: 'Choosing an adviser for the Rao family',
      intro: '<p>The Raos have ₹25 crore, a family business and two adult children. They are choosing between a private bank (lending plus advice, partly commission-based), an independent fee-only adviser at 0.8% of assets, and a multi-family office.</p>',
      qa: [
        { q: 'What is the independent adviser’s annual fee?', a: '<p>0.8% × ₹25 crore = <strong>₹20 lakh</strong>.</p>' },
        { q: 'What conflict might the private bank have?', a: '<p>Commissions could encourage it to sell its own products or more trades.</p>' },
        { q: 'Why might the multi-family office suit them?', a: '<p>It offers tax, estate and business succession help, sharing costs with other families.</p>' },
        { q: 'Why not a single-family office?', a: '<p>₹25 crore is too small to justify its cost.</p>' }
      ]
    },
    questions: [
      { stem: 'An adviser charges 1% a year on ₹5 crore of assets. The annual fee (₹ lakh) is:',
        options: [
          { text: '5', correct: true },
          { text: '50', tag: 'input', why: '1% of ₹5 crore is ₹5 lakh (1 crore = 100 lakh).' },
          { text: '0.5', tag: 'input', why: 'Check the units: 1% of 500 lakh is 5 lakh.' }
        ],
        explain: '500 lakh × 1% = 5 lakh.' },
      { stem: 'Which fee model creates the strongest incentive to sell products?',
        options: [
          { text: 'Commissions', correct: true },
          { text: 'Flat retainer', tag: 'misread', why: 'Retainers don’t depend on sales.' },
          { text: 'Hourly fees', tag: 'misread', why: 'Hourly fees don’t depend on product sales.' }
        ],
        explain: 'Commissions are paid per sale.' },
      { stem: 'A single-family office is most suitable for:',
        options: [
          { text: 'a very large fortune with complex needs', correct: true },
          { text: 'a mass-affluent saver', tag: 'sign', why: 'The cost would be far too high.' },
          { text: 'any client who wants a robo-adviser', tag: 'misread', why: 'They are opposite ends of the service range.' }
        ],
        explain: 'Its cost is justified only by large, complex wealth.' },
      { stem: 'An adviser held to a fiduciary standard must:',
        options: [
          { text: 'act in the client’s best interest', correct: true },
          { text: 'only recommend suitable products', tag: 'formula', why: 'That is the lower suitability standard.' },
          { text: 'guarantee returns', tag: 'misread', why: 'No standard requires guaranteed returns.' }
        ],
        explain: 'Fiduciary duty is the stricter standard.' }
    ],
    cards: [
      ['Wealth client segments', 'Mass affluent, high-net-worth, ultra-high-net-worth.'],
      ['Single vs multi-family office', 'One family bears all costs vs several families sharing.'],
      ['Adviser fee models', 'AUM %, retainer, hourly, commission, or a mix.'],
      ['Fiduciary vs suitability', 'Best interest vs merely suitable recommendations.'],
      ['Robo and hybrid advice', 'Low-cost automated portfolios, with or without human support.']
    ]
  });

  Rd({
    id: 'r3-pwpw-02',
    walk: { intro: 'A founder who just sold her company for ₹200 crore says she wants to “never lose money again”.',
      steps: ['Listen first: what does she want the money to do for her, her family and her causes?', 'Separate her willingness to take risk (low, after the sale) from her ability to take it (high, given her wealth).', 'Explore her history: she built wealth through one concentrated bet, which shapes how she thinks.', 'Agree goals and a plan she understands before choosing investments.'] },
    struggle: 'The numbers are easy; the people are not. This reading is about understanding the client.',
    flow: 'Wealthy clients differ in how they made their money, what they value and how their families work. Good advisers discover goals and constraints, read risk tolerance and behaviour carefully, communicate clearly, and plan for family members and the next generation.',
    ideas: [
      { h: 'Discovery',
        p: 'Ask open questions about goals, values, family, health, career, and past experiences with money. Gather the full balance sheet, including businesses and property.',
        eg: '“What would you do if the portfolio fell 20%?” tells you more than a questionnaire score.',
        trap: 'Clients may state goals that conflict; help them prioritise.' },
      { h: 'Risk tolerance and capacity',
        p: 'Willingness (psychological) and ability (financial) to bear risk can differ. When they conflict, advisers usually lean to the lower, while helping the client understand the trade-off.',
        eg: 'A rich but anxious client may have high ability but low willingness.',
        trap: 'Ignoring low willingness can lead to panic selling at the bottom.' },
      { h: 'Source of wealth and behaviour',
        p: 'Entrepreneurs who built wealth through one business may be comfortable with concentration and control; inheritors may be more cautious. Behavioural biases such as overconfidence, loss aversion and anchoring shape decisions.',
        eg: 'A founder may want to keep most money in her old industry because she knows it well.',
        trap: 'Familiarity isn’t diversification.' },
      { h: 'Family and communication',
        p: 'Involve spouses and the next generation as appropriate, clarify roles, and agree how to communicate and how often. Family dynamics can matter more than markets.',
        eg: 'Holding regular family meetings helps heirs learn before they inherit.',
        trap: 'Advising only one family member can leave others unprepared.' }
    ],
    case: {
      title: 'Advising Meera after the sale of her company',
      intro: '<p>Meera sold her logistics company for ₹200 crore. She wants to “never lose money again”, give generously to education, and wants her two teenage children not to be spoiled. She plans to invest half in two logistics start-ups run by friends.</p>',
      qa: [
        { q: 'How do her willingness and ability to take risk compare?', a: '<p>Ability is high; willingness, after the sale, is low. Explain the trade-off and lean towards the lower.</p>' },
        { q: 'What concerns her start-up plan?', a: '<p>Concentration in a familiar industry and with friends: familiarity and overconfidence biases.</p>' },
        { q: 'How can the adviser address her children?', a: '<p>Suggest family education, gradual responsibility and clear values, and plan inheritance structures.</p>' },
        { q: 'What does “never lose money again” tell you?', a: '<p>Strong loss aversion. A goals-based plan with a safe core for essential needs can address it.</p>' }
      ]
    },
    questions: [
      { stem: 'A wealthy client with low willingness to take risk but high ability to bear it. An adviser should usually:',
        options: [
          { text: 'lean towards the lower risk tolerance while explaining the trade-off', correct: true },
          { text: 'ignore willingness and take high risk', tag: 'sign', why: 'That risks panic selling and a broken relationship.' },
          { text: 'refuse to advise the client', tag: 'misread', why: 'This is a normal conflict to manage.' }
        ],
        explain: 'Use the lower, but help the client understand the cost.' },
      { stem: 'An entrepreneur wants to keep most wealth in her former industry because she knows it well. This reflects:',
        options: [
          { text: 'familiarity bias', correct: true },
          { text: 'loss aversion', tag: 'misread', why: 'Loss aversion is about feeling losses more than gains.' },
          { text: 'mental accounting', tag: 'misread', why: 'That is about treating money in separate buckets.' }
        ],
        explain: 'Comfort with the familiar leads to concentration.' },
      { stem: 'The best first step with a new wealthy client is to:',
        options: [
          { text: 'understand their goals, values and family situation', correct: true },
          { text: 'recommend a model portfolio', tag: 'formula', why: 'Investments come after discovery.' },
          { text: 'transfer their assets to the firm', tag: 'misread', why: 'That isn’t advice.' }
        ],
        explain: 'Discovery comes before recommendations.' },
      { stem: 'Why involve the next generation in planning?',
        options: [
          { text: 'To prepare heirs to manage wealth responsibly', correct: true },
          { text: 'Because heirs must approve every trade', tag: 'misread', why: 'They don’t.' },
          { text: 'To reduce the adviser’s fees', tag: 'misread', why: 'Fees aren’t the reason.' }
        ],
        explain: 'Prepared heirs protect the family’s wealth and harmony.' }
    ],
    cards: [
      ['Client discovery', 'Goals, values, family, history with money, full balance sheet.'],
      ['Willingness vs ability to take risk', 'Psychological vs financial; lean to the lower when they differ.'],
      ['Source of wealth', 'Entrepreneurs may favour concentration; inheritors may be more cautious.'],
      ['Common biases of the wealthy', 'Overconfidence, familiarity, loss aversion, anchoring.'],
      ['Next generation', 'Educate and involve heirs before they inherit.']
    ]
  });

  Rd({
    id: 'r3-pwpw-03',
    walk: { intro: 'A client puts ₹10 lakh of pre-tax money into a tax-deferred retirement account earning 8% a year for 10 years. Withdrawals are taxed at 30%.',
      steps: ['Growth: 10 × 1.08¹⁰ = ₹21.59 lakh.', 'Tax on withdrawal: 30% of the whole amount.', 'After-tax value: 21.59 × 0.70 = <b>₹15.11 lakh</b>.', 'Deferral lets the full amount compound before tax is paid.'] },
    struggle: 'Wealth planning spans tax, retirement, education, insurance and philanthropy, all tied to one family balance sheet.',
    flow: 'Start with the family’s full balance sheet, including human capital and future liabilities. Plan for taxes on income, gains and transfers; fund retirement and education goals; manage risks with insurance; and include charitable aims.',
    ideas: [
      { h: 'The family balance sheet',
        p: 'Assets: financial assets, property, businesses, and human capital (the present value of future earnings). Liabilities: debts plus future goals such as retirement and education.',
        eg: 'A young doctor has little financial wealth but large human capital.',
        trap: 'Human capital that is bond-like (stable salary) supports more equity risk in the financial portfolio.' },
      { h: 'Tax planning',
        p: 'Defer taxes (retirement accounts), reduce them (tax-exempt accounts, loss harvesting), and choose asset location. A tax-deferred account’s after-tax value is (1 + r)ⁿ × (1 − T) when contributions were pre-tax.',
        eg: '₹10 lakh at 8% for 10 years with 30% tax on withdrawal ends at ₹15.11 lakh.',
        trap: 'Taxable gains realised every year compound more slowly than deferred gains.' },
      { h: 'Retirement and education',
        p: 'Estimate spending needs, income sources (pensions, savings), longevity and inflation. For education, estimate costs and save early, often in tax-advantaged plans.',
        eg: 'Saving for a child’s university fees from birth spreads the cost over 18 years.',
        trap: 'Underestimating longevity risks running out of money.' },
      { h: 'Insurance and philanthropy',
        p: 'Life, disability, health and liability insurance protect human capital and assets. Philanthropy can use direct gifts, foundations or donor-advised funds, often with tax benefits.',
        eg: 'Term life insurance protects a family that depends on one earner’s income.',
        trap: 'Insurance is about protecting against large losses, not making a return.' }
    ],
    case: {
      title: 'Planning for the Iyers',
      intro: '<p>The Iyers are 40, with ₹2 crore in savings, two children aged 8 and 10, and stable government salaries. They want to retire at 60, fund university abroad, and support a local school.</p>',
      qa: [
        { q: 'How does their human capital affect their portfolio?', a: '<p>Stable, bond-like salaries support a higher equity share in their savings.</p>' },
        { q: 'Which goal comes first in time?', a: '<p>University fees, in about 8 to 10 years, need a dedicated, less risky pot.</p>' },
        { q: 'What tax tools should they use?', a: '<p>Tax-deferred retirement accounts and tax-efficient asset location.</p>' },
        { q: 'How could they support the school?', a: '<p>Regular gifts, or a donor-advised fund, with any available tax benefits.</p>' }
      ]
    },
    questions: [
      { stem: '₹10 lakh of pre-tax contributions grows at 8% for 10 years in a tax-deferred account; withdrawals are taxed at 30%. The after-tax value (₹ lakh) is closest to:',
        options: [
          { text: '15.11', correct: true },
          { text: '21.59', tag: 'formula', why: 'That is before the 30% tax on withdrawal.' },
          { text: '17.24', tag: 'formula', why: 'That taxes returns each year at 30%, as in a taxable account.' }
        ],
        explain: '10 × 1.08¹⁰ × 0.70 = 15.11.' },
      { stem: 'A client with a very stable, bond-like salary can most likely hold:',
        options: [
          { text: 'more equities in the financial portfolio', correct: true },
          { text: 'more bonds in the financial portfolio', tag: 'sign', why: 'Bond-like human capital already gives bond-like exposure.' },
          { text: 'no investments at all', tag: 'misread', why: 'Human capital doesn’t replace saving.' }
        ],
        explain: 'Balance the total balance sheet.' },
      { stem: 'The main purpose of life insurance in wealth planning is to:',
        options: [
          { text: 'protect dependants against the loss of an earner’s human capital', correct: true },
          { text: 'earn high investment returns', tag: 'misread', why: 'Insurance protects; it isn’t mainly an investment.' },
          { text: 'avoid paying any taxes', tag: 'misread', why: 'Tax effects are secondary.' }
        ],
        explain: 'It replaces income if the earner dies.' },
      { stem: 'Underestimating life expectancy in retirement planning most likely leads to:',
        options: [
          { text: 'running out of money', correct: true },
          { text: 'leaving too large an estate', tag: 'sign', why: 'Living longer uses up more, not less.' },
          { text: 'lower inflation', tag: 'misread', why: 'Unrelated.' }
        ],
        explain: 'Longevity risk is outliving savings.' }
    ],
    cards: [
      ['Family balance sheet', 'Financial assets, property, businesses, human capital; debts and future goals.'],
      ['Human capital', 'Present value of future earnings; its riskiness shapes the financial portfolio.'],
      ['Tax-deferred account (pre-tax contributions)', 'After-tax value = (1 + r)ⁿ × (1 − T).'],
      ['Longevity risk', 'The risk of outliving savings.'],
      ['Philanthropy vehicles', 'Direct gifts, foundations, donor-advised funds.']
    ]
  });

  Rd({
    id: 'r3-pwpw-04',
    walk: { intro: 'A client has ₹50 lakh and wants ₹1 crore for a home in 10 years.',
      steps: ['Required return: (100 / 50)^(1/10) − 1 = <b>7.18%</b> a year.', 'Ask how important this goal is: a need, a want or a dream?', 'For an important goal, choose a portfolio with a high chance of reaching 7.18%.', 'Other goals get their own pots and risk levels.'] },
    struggle: 'Goals-based investing replaces one portfolio with several. Each needs its own target and risk.',
    flow: 'Break the client’s wealth into goals, rank them by importance and timing, give each goal a sub-portfolio sized to reach it with a chosen probability, and write it all into an investment policy statement that also covers constraints, asset location and rebalancing.',
    ideas: [
      { h: 'Goals-based investing',
        p: 'Each goal (needs, wants, wishes, dreams) gets its own sub-portfolio with a horizon and a required probability of success. Essential needs get safe allocations; aspirational goals can take more risk.',
        eg: 'Retirement income is a need; a holiday home is a wish.',
        trap: 'The overall portfolio is the sum of the pots, which may not be mean-variance efficient as a whole.' },
      { h: 'Required return',
        p: 'Required return = (target / current)^(1/n) − 1, before considering additional savings or withdrawals.',
        eg: '₹50 lakh to ₹1 crore in 10 years needs 7.18% a year.',
        trap: 'Add regular contributions to the calculation if the client will save more.' },
      { h: 'The private client IPS',
        p: 'Covers background, goals, return and risk objectives, constraints (liquidity, horizon, taxes, legal, unique circumstances), asset allocation, rebalancing policy and reporting.',
        eg: 'A clause that the client won’t hold tobacco shares belongs under unique circumstances.',
        trap: 'Review the IPS when circumstances change, not just annually.' },
      { h: 'Asset location and rebalancing',
        p: 'Place tax-inefficient assets in tax-advantaged accounts. Rebalance with ranges (corridors), using new cash and tax-loss harvesting to limit taxes.',
        eg: 'Using a dividend to buy the underweight asset avoids selling.',
        trap: 'Rebalancing too often in taxable accounts raises taxes and costs.' }
    ],
    case: {
      title: 'Planning goals for the Kapoors',
      intro: '<p>The Kapoors have ₹3 crore. Their goals: secure retirement income from age 60 (in 15 years), a home for their daughter in 8 years, and a sailing boat “one day”.</p>',
      qa: [
        { q: 'Rank the goals by importance.', a: '<p>Retirement income (need), daughter’s home (want), boat (dream).</p>' },
        { q: 'How should the retirement pot be invested?', a: '<p>For a high probability of success: diversified and fairly conservative.</p>' },
        { q: 'And the boat pot?', a: '<p>It can take more risk, since missing it causes little harm.</p>' },
        { q: 'What goes in their IPS?', a: '<p>Goals, return and risk for each pot, liquidity for the home purchase, taxes, rebalancing ranges and reporting.</p>' }
      ]
    },
    questions: [
      { stem: 'A client has ₹50 lakh and needs ₹1 crore in 10 years, with no further savings. The required annual return is closest to:',
        options: [
          { text: '7.18%', correct: true },
          { text: '10.00%', tag: 'formula', why: 'That is simple interest (100% ÷ 10). Use compounding.' },
          { text: '5.00%', tag: 'formula', why: 'Too low: 1.05¹⁰ is only about 1.63.' }
        ],
        explain: '2^(1/10) − 1 = 7.18%.' },
      { stem: 'In goals-based investing, an essential goal such as retirement income should usually be funded with:',
        options: [
          { text: 'a portfolio with a high probability of success', correct: true },
          { text: 'the most aggressive portfolio', tag: 'sign', why: 'Essential goals can’t afford a high chance of failure.' },
          { text: 'only cash', tag: 'formula', why: 'Too little return may fail the goal too.' }
        ],
        explain: 'Match risk to the goal’s importance.' },
      { stem: 'A client’s wish to exclude tobacco shares belongs in the IPS under:',
        options: [
          { text: 'unique circumstances', correct: true },
          { text: 'liquidity', tag: 'misread', why: 'Liquidity covers cash needs.' },
          { text: 'time horizon', tag: 'misread', why: 'Horizon covers timing.' }
        ],
        explain: 'Personal restrictions go under unique circumstances.' },
      { stem: 'Which helps limit taxes when rebalancing a taxable account?',
        options: [
          { text: 'Using new cash flows to buy underweight assets', correct: true },
          { text: 'Rebalancing every week', tag: 'sign', why: 'Frequent trading raises taxes.' },
          { text: 'Selling assets with the largest gains first', tag: 'sign', why: 'That maximises tax.' }
        ],
        explain: 'Direct new money to the gaps instead of selling.' }
    ],
    cards: [
      ['Goals-based investing', 'A sub-portfolio for each goal, with its own horizon and probability of success.'],
      ['Goal hierarchy', 'Needs, wants, wishes, dreams.'],
      ['Required return for a goal', '(Target / current)^(1/n) − 1, ignoring extra savings.'],
      ['Private client IPS', 'Background, goals, return and risk, constraints, allocation, rebalancing, reporting.'],
      ['Tax-aware rebalancing', 'Use ranges, new cash and loss harvesting.']
    ]
  });

  Rd({
    id: 'r3-pwpw-06',
    walk: { intro: 'A ₹10 crore portfolio has a 60% equity target with a range of 55% to 65%. Equities have risen to 66%.',
      steps: ['66% is outside the 65% upper limit, so rebalance.', 'Back to target: sell 6% of ₹10 crore = ₹0.6 crore of equities.', 'In a taxable account, consider selling high-cost lots first or using new cash.', 'Report the change and the reason to the client.'] },
    struggle: 'After the plan comes the long job: reporting, reviews, rebalancing and keeping the client relationship working.',
    flow: 'Report clearly, including net and after-tax returns. Review the plan regularly and when life changes. Rebalance with a disciplined policy. Communicate in ways the client values, and manage changes such as a business sale, a new family member, or the end of the relationship.',
    ideas: [
      { h: 'Reporting',
        p: 'Show returns net of fees, after tax where relevant, against suitable benchmarks and progress towards goals. Keep it understandable.',
        eg: 'Showing that the retirement pot is 85% funded means more to a client than a return figure.',
        trap: 'Gross returns overstate what the client actually earned.' },
      { h: 'Reviews',
        p: 'Hold regular reviews (often annually) and extra ones after major events: a marriage, a sale of a business, a death, a move abroad.',
        eg: 'A client who sells a company needs an urgent review of liquidity, taxes and goals.',
        trap: 'Waiting for the annual review after a major life event can be costly.' },
      { h: 'Rebalancing',
        p: 'Calendar rebalancing (fixed dates) or range-based rebalancing (when weights breach corridors). Rebalance back to target or to the edge of the range. Consider taxes and costs.',
        eg: 'Equity at 66% with a 55% to 65% range: sell ₹0.6 crore on ₹10 crore to return to 60%.',
        trap: 'Wider ranges suit higher-cost or taxable portfolios.' },
      { h: 'Managing the relationship',
        p: 'Agree how and how often to communicate. Spot changes in the client’s needs or satisfaction early. Ending a relationship should be orderly, with records and assets transferred properly.',
        eg: 'A client who prefers short calls to long reports should get them.',
        trap: 'Silence from a client isn’t satisfaction.' }
    ],
    case: {
      title: 'Annual review for the Shahs',
      intro: '<p>The Shahs’ ₹10 crore portfolio targets 60% equities with a 55% to 65% range. Equities are now 66%. Mr Shah has just retired, and their son is getting married next year.</p>',
      qa: [
        { q: 'Should they rebalance?', a: '<p><strong>Yes</strong>: 66% is above the 65% limit. Selling ₹0.6 crore returns equities to 60%.</p>' },
        { q: 'What else should the review cover?', a: '<p>Retirement income needs now that salary has stopped, and cash for the wedding.</p>' },
        { q: 'How should taxes affect the sale?', a: '<p>Sell high-cost lots first, or harvest losses elsewhere, to limit tax.</p>' },
        { q: 'How should results be reported?', a: '<p>Net of fees, after tax, and as progress towards their goals.</p>' }
      ]
    },
    questions: [
      { stem: 'A ₹10 crore portfolio targets 60% equities. Equities are at 66%. To return to target, sell equities of:',
        options: [
          { text: '₹0.6 crore', correct: true },
          { text: '₹6.6 crore', tag: 'misread', why: 'That is the whole equity holding.' },
          { text: '₹0.1 crore', tag: 'formula', why: 'That only reaches the range edge of 65%.' }
        ],
        explain: '(66% − 60%) × ₹10 crore = ₹0.6 crore.' },
      { stem: 'Which event most likely calls for an immediate review, not waiting for the annual meeting?',
        options: [
          { text: 'The client sells their business', correct: true },
          { text: 'A small rise in the stock market', tag: 'misread', why: 'Normal moves don’t need a special review.' },
          { text: 'A change of the adviser’s office address', tag: 'misread', why: 'Irrelevant to the client’s plan.' }
        ],
        explain: 'Major life and financial events change goals and constraints.' },
      { stem: 'Range-based rebalancing triggers a trade when:',
        options: [
          { text: 'a weight moves outside its allowed corridor', correct: true },
          { text: 'a fixed date arrives', tag: 'misread', why: 'That is calendar rebalancing.' },
          { text: 'the client asks for a meeting', tag: 'misread', why: 'Meetings don’t trigger rebalancing rules.' }
        ],
        explain: 'Corridors set the trigger.' },
      { stem: 'Reported returns are most useful to a private client when they are:',
        options: [
          { text: 'net of fees and, where relevant, after tax', correct: true },
          { text: 'gross of all fees', tag: 'formula', why: 'Gross returns overstate what the client earned.' },
          { text: 'shown without any benchmark', tag: 'misread', why: 'Benchmarks give context.' }
        ],
        explain: 'Clients care what they actually keep.' }
    ],
    cards: [
      ['Client reporting', 'Net of fees, after tax, versus benchmarks and goals.'],
      ['Review triggers', 'Regular schedule plus major life or financial events.'],
      ['Calendar vs range rebalancing', 'Fixed dates vs when weights breach corridors.'],
      ['Tax-aware rebalancing', 'Sell high-cost lots, use new cash, harvest losses.'],
      ['Ending a relationship', 'Orderly transfer of records and assets.']
    ]
  });

  Rd({
    id: 'r3-pwpw-07',
    walk: { intro: 'A parent can give ₹1 crore to a child now, tax-free, or leave it as a bequest later, when estate tax will take 40%. Assume the same investment returns either way.',
      steps: ['If both pots grow at the same after-tax rate, growth cancels out.', 'The gift is untaxed; the bequest loses 40%.', 'Relative value = 1 / (1 − 0.40) = <b>1.67</b>.', 'So the gift delivers about 67% more to the child.'] },
    struggle: 'Estate planning mixes law, tax and family. The core question is simple: when and how to pass wealth on.',
    flow: 'Decide what to pass on, to whom and when. Compare lifetime gifts with bequests after tax, use trusts and other structures to control and protect wealth, plan for business succession and philanthropy, and watch cross-border rules.',
    ideas: [
      { h: 'Gifts versus bequests',
        p: 'Relative value of a gift = [1 + r_g(1 − t_g)]ⁿ(1 − T_g) / [1 + r_e(1 − t_e)]ⁿ(1 − T_e). Gifts help when gift tax is lower than estate tax or when the recipient pays less tax on returns.',
        eg: 'A tax-free gift versus a bequest taxed at 40%, same returns: 1 / 0.6 = 1.67.',
        trap: 'Giving away assets gives up control and the income they produce.' },
      { h: 'Trusts and other structures',
        p: 'Revocable trusts can be changed; irrevocable trusts can’t, but may offer tax and creditor protection. Fixed trusts set distributions; discretionary trusts leave them to the trustee. Foundations and holding companies are alternatives.',
        eg: 'A discretionary trust lets the trustee support a child who is not yet ready to handle money.',
        trap: 'An irrevocable transfer gives up the ability to take assets back.' },
      { h: 'Business succession and philanthropy',
        p: 'Plan who will own and run a family business, and how to treat heirs fairly when only some work in it. Philanthropy can use foundations, donor-advised funds and charitable trusts.',
        eg: 'Shares can go to children who run the business, with other assets to those who don’t.',
        trap: 'Equal isn’t always fair; equal shares in a business can cause conflict.' },
      { h: 'Cross-border issues',
        p: 'Different countries tax and govern inheritance differently. Forced heirship rules in some countries fix shares for children or spouses. Residency and citizenship affect taxes.',
        eg: 'A family with heirs in two countries may face estate tax in both without planning.',
        trap: 'A will that ignores forced heirship may be overridden.' }
    ],
    case: {
      title: 'Passing on the Patel family’s wealth',
      intro: '<p>Mr Patel, 70, owns a textile company worth ₹100 crore and investments of ₹50 crore. His elder daughter runs the business; his son lives abroad and isn’t involved. He wants to treat them fairly, support a hospital, and reduce taxes.</p>',
      qa: [
        { q: 'How could he split assets fairly?', a: '<p>Business shares to the daughter who runs it; investments and other assets to the son, balanced in value.</p>' },
        { q: 'Why consider lifetime gifts?', a: '<p>If gift taxes are lower than estate taxes, or the children pay less tax on returns, gifts pass on more.</p>' },
        { q: 'Which structure helps support the hospital?', a: '<p>A charitable foundation or donor-advised fund.</p>' },
        { q: 'What cross-border issue arises?', a: '<p>The son’s country may tax his inheritance; check both countries’ rules and any forced heirship.</p>' }
      ]
    },
    questions: [
      { stem: 'A gift is tax-free; a bequest is taxed at 40%. With identical after-tax returns, the relative value of giving now is closest to:',
        options: [
          { text: '1.67', correct: true },
          { text: '0.60', tag: 'formula', why: 'That is the bequest’s after-tax share. Divide 1 by 0.6.' },
          { text: '1.40', tag: 'formula', why: 'Divide by (1 − 0.40), don’t add 40%.' }
        ],
        explain: '1 / (1 − 0.40) = 1.67.' },
      { stem: 'A trust that the creator can change or cancel is:',
        options: [
          { text: 'revocable', correct: true },
          { text: 'irrevocable', tag: 'sign', why: 'That can’t be changed.' },
          { text: 'discretionary', tag: 'misread', why: 'That describes how distributions are decided.' }
        ],
        explain: 'Revocable trusts can be altered by the creator.' },
      { stem: 'Forced heirship rules:',
        options: [
          { text: 'fix shares of an estate for certain heirs', correct: true },
          { text: 'require all assets to go to charity', tag: 'misread', why: 'They protect family members.' },
          { text: 'abolish estate taxes', tag: 'misread', why: 'They govern distribution, not tax.' }
        ],
        explain: 'They limit freedom to leave assets as the owner wishes.' },
      { stem: 'A lifetime gift is most attractive when:',
        options: [
          { text: 'the gift tax rate is below the estate tax rate', correct: true },
          { text: 'the estate tax rate is zero', tag: 'sign', why: 'Then a bequest loses nothing to tax.' },
          { text: 'the giver needs the income from the assets', tag: 'misread', why: 'Giving them away gives up the income.' }
        ],
        explain: 'Lower tax now beats higher tax later.' }
    ],
    cards: [
      ['Relative value of a gift', '[1 + r_g(1 − t_g)]ⁿ(1 − T_g) / [1 + r_e(1 − t_e)]ⁿ(1 − T_e).'],
      ['Revocable vs irrevocable trust', 'Can be changed vs can’t; irrevocable may protect assets and reduce tax.'],
      ['Fixed vs discretionary trust', 'Set distributions vs trustee’s choice.'],
      ['Business succession', 'Plan ownership and control; equal isn’t always fair.'],
      ['Forced heirship', 'Laws fixing shares for children or spouses.']
    ]
  });
})();
