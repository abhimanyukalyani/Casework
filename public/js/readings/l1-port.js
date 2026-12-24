/* Level I Portfolio Construction: reading pages (readings not already taught by a hands-on topic). Written for this site. */
(function () {
  'use strict';
  const Rd = window.Reading;

  Rd({
    id: 'r1-port-03',
    walk: { intro: 'Five shares each have a standard deviation of 20%. Held together, the portfolio’s standard deviation is 12%.',
      steps: ['Average risk of the holdings: 20%.', 'Portfolio risk: 12%.', 'Diversification ratio: 12 ÷ 20 = <b>0.6</b>.', 'Combining them removed 40% of the risk, because the shares don’t all move together.'] },
    struggle: 'Seeing portfolio management as a process with steps and many kinds of clients, not just picking good investments.',
    flow: 'Holding many assets together cuts risk because they don’t all move together. Managing a portfolio is a cycle: plan (understand the client, write the policy), execute (allocate and select), and give feedback (monitor, rebalance, measure). Different investors have different needs, so the process starts with who the client is.',
    ideas: [
      { h: 'The portfolio approach',
        p: 'Judge each investment by what it adds to the whole portfolio, not on its own. Diversification ratio = portfolio risk ÷ average risk of the holdings; lower means more risk removed.',
        eg: 'An umbrella seller and an ice-cream seller who share profits earn steadier income than either alone.',
        trap: 'Diversification fails when correlations jump in a crisis, just when it is needed most.' },
      { h: 'The three steps',
        p: 'Planning: understand the client’s needs, write an investment policy statement (IPS), form capital market expectations. Execution: set the asset allocation, choose securities, build the portfolio. Feedback: monitor, rebalance, and measure and report performance.',
        eg: 'Like a doctor: diagnose, prescribe, then follow up and adjust.',
        trap: 'The IPS comes before choosing investments, not after.' },
      { h: 'Types of investors',
        p: 'Individuals (varied goals and horizons), defined benefit pension plans (long horizon, must meet promised pensions), endowments and foundations (long horizon, spending rules), insurers (match claims; liquidity matters), banks (match deposits; liquidity and regulation), sovereign wealth funds (national goals).',
        eg: 'A life insurer needs bonds that pay out when policies mature; a young professional can take more equity risk.',
        trap: 'Defined contribution plans put the investment decisions and risk on the employee.' },
      { h: 'Pooled products and asset managers',
        p: 'Investors can use mutual funds, ETFs, separately managed accounts, hedge funds and private equity funds. Active managers try to beat a benchmark; passive managers try to match it at low cost.',
        eg: 'Buying a Nifty index fund is passive; buying a fund whose manager picks 30 favourite shares is active.',
        trap: 'Open-end funds issue and redeem units at NAV; closed-end funds trade on an exchange, often at a premium or discount to NAV.' }
    ],
    case: {
      title: 'Three clients, three starting points',
      intro: '<p>A firm’s new clients: (A) a 28-year-old engineer saving for retirement; (B) a company’s defined benefit pension plan with many retirees; (C) a university endowment that must fund 5% of its value in spending each year, forever.</p>',
      qa: [
        { q: 'Which client has the longest time horizon?', a: '<p>(C) the endowment, which is intended to last forever; (A) also has a long horizon.</p>' },
        { q: 'Which most needs to match its assets to known future payments?', a: '<p>(B) the pension plan: it must pay promised pensions, many of them soon.</p>' },
        { q: 'What is the first step for every client?', a: '<p><strong>Planning</strong>: understand their needs and constraints and write an investment policy statement.</p>' },
        { q: 'Who bears the investment risk if the engineer’s employer offers a defined contribution plan?', a: '<p>The <strong>engineer</strong>: the benefit depends on how the investments do.</p>' }
      ]
    },
    questions: [
      { stem: 'A portfolio’s standard deviation is 12%; the average standard deviation of its holdings is 20%. Its diversification ratio is:',
        options: [
          { text: '0.6', correct: true },
          { text: '1.67', tag: 'formula', why: 'This divides the wrong way round.' },
          { text: '8%', tag: 'formula', why: 'This subtracts; the ratio divides portfolio risk by average holding risk.' }
        ],
        explain: '12 ÷ 20 = 0.6.' },
      { stem: 'The investment policy statement is written during the:',
        options: [
          { text: 'planning step', correct: true },
          { text: 'execution step', tag: 'formula', why: 'Execution comes after the policy is set.' },
          { text: 'feedback step', tag: 'formula', why: 'Feedback monitors against the policy already written.' }
        ],
        explain: 'Planning sets the objectives and constraints in the IPS.' },
      { stem: 'In a defined benefit pension plan, the investment risk is borne mainly by:',
        options: [
          { text: 'the sponsoring employer', correct: true },
          { text: 'the employee', tag: 'sign', why: 'That is a defined contribution plan.' },
          { text: 'the government', tag: 'misread', why: 'The sponsor must make up any shortfall.' }
        ],
        explain: 'The employer has promised a benefit and must fund it.' },
      { stem: 'A fund that trades on an exchange, often at a premium or discount to its net asset value, and does not issue new units on demand is a:',
        options: [
          { text: 'closed-end fund', correct: true },
          { text: 'open-end mutual fund', tag: 'formula', why: 'Open-end funds issue and redeem units at NAV.' },
          { text: 'separately managed account', tag: 'misread', why: 'An SMA is an individual account, not traded on an exchange.' }
        ],
        explain: 'A fixed number of units trade between investors on an exchange.' }
    ],
    cards: [
      ['Diversification ratio', 'Portfolio risk ÷ average risk of its holdings; lower means more risk removed.'],
      ['Three steps of portfolio management', 'Planning, execution, feedback.'],
      ['Defined benefit vs defined contribution', 'DB: the employer bears investment risk. DC: the employee does.'],
      ['Open-end vs closed-end fund', 'Open-end: units issued and redeemed at NAV. Closed-end: fixed units trade on an exchange, at a premium or discount.'],
      ['Active vs passive management', 'Active tries to beat a benchmark; passive tries to match it at low cost.']
    ]
  });

  Rd({
    id: 'r1-port-04',
    walk: { intro: 'A retired couple needs ₹6 lakh a year from a ₹1 crore portfolio and wants it to keep pace with 4% inflation.',
      steps: ['Spending need: 6 ÷ 100 = 6% a year.', 'Add inflation: (1.06 × 1.04) − 1 ≈ <b>10.2%</b> nominal return needed.', 'Their ability to take risk is limited: they depend on this money and have no salary.', 'If 10.2% is unrealistic for their risk, they must spend less, accept falling real value, or take more risk than is wise; the IPS records which.'] },
    struggle: 'Writing an IPS that balances what the client wants to earn with the risk they can and will take, then turning it into an allocation.',
    flow: 'An investment policy statement sets out the client’s objectives (return and risk) and constraints (time, taxes, liquidity, legal, unique). Risk tolerance has two sides: ability and willingness. The IPS leads to a strategic asset allocation, which may also reflect ESG preferences.',
    ideas: [
      { h: 'What an IPS contains',
        p: 'Client description, purpose, duties of each party, objectives (return and risk), constraints, guidelines (permitted investments, rebalancing), how performance will be measured and when the IPS will be reviewed.',
        eg: 'Like a written brief for an architect: what the house is for, the budget, and the rules for changes.',
        trap: 'The IPS should be reviewed when the client’s circumstances change, not only on a schedule.' },
      { h: 'Risk: ability vs willingness',
        p: 'Ability to take risk depends on the time horizon, wealth relative to needs, and income stability. Willingness is the client’s attitude. When they differ, the more conservative one usually governs, and the adviser may educate the client.',
        eg: 'A rich young doctor may have high ability but low willingness after losing money once.',
        trap: 'When ability is low, a high willingness should not push the portfolio into more risk.' },
      { h: 'Constraints: TTLLU',
        p: 'Time horizon, taxes, liquidity needs, legal and regulatory factors, and unique circumstances (such as ethical preferences or a concentrated holding).',
        eg: 'A client who must pay a child’s college fees in two years has a short horizon and a liquidity need for that money.',
        trap: 'Liquidity needs often limit how much can go into illiquid assets.' },
      { h: 'From IPS to strategic asset allocation, including ESG',
        p: 'Asset classes should be distinct (low correlation with each other), cover most of the investable world, and be internally similar. The strategic allocation sets long-term weights; ESG can be included by exclusion, best-in-class selection, thematic investing, integration into analysis, or engagement.',
        eg: 'Excluding tobacco companies is negative screening; picking the cleanest company in each industry is best-in-class.',
        trap: 'Negative screening can reduce diversification and tilt the portfolio away from its benchmark.' }
    ],
    case: {
      title: 'Writing an IPS for Meenakshi',
      intro: '<p>Meenakshi, 45, a surgeon earning a high, stable income, has ₹3 crore saved. She plans to retire at 60. She needs ₹40 lakh in three years for her daughter’s studies abroad. After a loss in 2020 she says she “can’t bear another drop of 20%”. She does not want to own fossil fuel companies.</p>',
      qa: [
        { q: 'Is her ability to take risk high or low?', a: '<p><strong>High</strong>: long horizon to retirement, large savings relative to needs, and a high, stable income.</p>' },
        { q: 'And her willingness?', a: '<p><strong>Below average</strong>: her stated fear of a 20% drop.</p>' },
        { q: 'Which constraints apply?', a: '<p><strong>Time horizon</strong> (15 years, with a 3-year sub-goal), <strong>liquidity</strong> (₹40 lakh in three years), and a <strong>unique</strong> constraint (no fossil fuels). Taxes and legal factors should also be noted.</p>' },
        { q: 'How should the ESG preference be applied?', a: '<p>By <strong>negative screening</strong> (excluding fossil fuel companies), noting any effect on diversification.</p>' }
      ]
    },
    questions: [
      { stem: 'A client needs to withdraw 5% a year and wants to keep pace with 3% inflation. The nominal return needed is closest to:',
        options: [
          { text: '8.15%', correct: true },
          { text: '8.00%', tag: 'formula', why: 'Adding is close, but compounding gives (1.05 × 1.03) − 1.' },
          { text: '2.00%', tag: 'sign', why: 'Inflation is added to the spending need, not subtracted.' }
        ],
        explain: '1.05 × 1.03 − 1 = 8.15%.' },
      { stem: 'A client has a long horizon and large wealth but is very nervous about losses. The adviser should most likely:',
        options: [
          { text: 'set risk closer to the client’s lower willingness, and educate the client', correct: true },
          { text: 'set risk at the client’s high ability and ignore the nerves', tag: 'formula', why: 'A portfolio the client can’t stick with may be abandoned at the worst time.' },
          { text: 'refuse to write an IPS', tag: 'misread', why: 'Different ability and willingness are common; the IPS records how they are reconciled.' }
        ],
        explain: 'When the two differ, the more conservative usually governs, with education.' },
      { stem: 'Which is a constraint in an IPS?',
        options: [
          { text: 'Liquidity needs', correct: true },
          { text: 'Return objective', tag: 'formula', why: 'Return is an objective, not a constraint.' },
          { text: 'Risk objective', tag: 'formula', why: 'Risk is an objective, not a constraint.' }
        ],
        explain: 'Constraints are time horizon, taxes, liquidity, legal and unique circumstances.' },
      { stem: 'Choosing the companies with the best ESG ratings in each industry is called:',
        options: [
          { text: 'best-in-class selection', correct: true },
          { text: 'negative screening', tag: 'formula', why: 'Negative screening excludes industries or companies.' },
          { text: 'thematic investing', tag: 'formula', why: 'Thematic investing targets a theme, such as clean energy.' }
        ],
        explain: 'It keeps every industry but picks its ESG leaders.' }
    ],
    cards: [
      ['IPS objectives', 'Return and risk.'],
      ['IPS constraints', 'Time horizon, taxes, liquidity, legal and regulatory, unique circumstances.'],
      ['Ability vs willingness to take risk', 'Ability: horizon, wealth vs needs, income stability. Willingness: attitude. The more conservative usually governs.'],
      ['Tests of a good asset class', 'Distinct (low correlation), covers most investable assets, internally similar.'],
      ['Ways to include ESG', 'Negative screening, best-in-class, thematic investing, ESG integration, engagement.']
    ]
  });

  Rd({
    id: 'r1-port-05',
    walk: { intro: 'An investor bought a share at ₹500. It falls to ₹380. She refuses to sell, saying she will wait until it is “back to ₹500”.',
      steps: ['Anchoring: she judges the share by the ₹500 she paid, which the market doesn’t care about.', 'Loss aversion: selling would make the loss feel real, so she avoids it.', 'The right question: would she buy it today at ₹380 on its merits?', 'If not, holding it is a decision driven by bias.'] },
    struggle: 'Many biases with similar names; the useful split is between thinking errors (which information can fix) and emotional ones (which are harder to change).',
    flow: 'Investors are not always rational. Cognitive errors come from faulty thinking: clinging to beliefs or mishandling information. Emotional biases come from feelings. Cognitive errors can often be corrected with information; emotional biases are usually managed rather than removed.',
    ideas: [
      { h: 'Belief perseverance errors',
        p: 'Conservatism (slow to update views), confirmation (seeking evidence that agrees), representativeness (judging by similarity to a stereotype), illusion of control (thinking you can influence outcomes you can’t), hindsight (thinking past events were predictable).',
        eg: 'An investor who loves a company reads only positive news about it: confirmation bias.',
        trap: 'Representativeness: assuming a good company must be a good investment, whatever its price.' },
      { h: 'Information-processing errors',
        p: 'Anchoring (sticking to an initial number), mental accounting (treating money differently depending on its source or label), framing (answering differently depending on how a question is put), availability (judging likelihood by how easily examples come to mind).',
        eg: 'Spending a tax refund freely while being careful with salary is mental accounting: money is money.',
        trap: 'Anchoring on the purchase price leads to holding losers too long.' },
      { h: 'Emotional biases',
        p: 'Loss aversion (losses hurt more than equal gains please), overconfidence (overrating your knowledge or skill), self-control (putting short-term spending before long-term goals), status quo (sticking with what is), endowment (valuing what you own more), regret aversion (avoiding decisions that might be regretted).',
        eg: 'Keeping a portfolio inherited from a parent unchanged for years, despite its poor fit, mixes status quo and endowment bias.',
        trap: 'Overconfidence leads to too much trading and too little diversification.' },
      { h: 'Biases in markets and what to do',
        p: 'Biases can contribute to momentum, bubbles and crashes, and the value premium. Advisers correct cognitive errors with education and process, and adapt to emotional biases, for example with a slightly more conservative allocation the client can stick with.',
        eg: 'A written rule to review any share that falls 20% forces a fresh decision instead of hoping.',
        trap: 'Ignoring a client’s strong emotional bias can lead them to abandon the plan at the worst time.' }
    ],
    case: {
      title: 'Spotting biases in client notes',
      intro: '<p>Adviser’s notes: (1) “Rahul trades daily; he’s sure he can read the market.” (2) “Priya keeps her bonus in a separate ‘fun’ account she gambles with.” (3) “Arun won’t sell his late father’s shares, though they make up 70% of his savings.” (4) “Sana says after last month’s crash, shares are just too risky now.”</p>',
      qa: [
        { q: 'Name the main bias in each note.', a: '<p>(1) <strong>Overconfidence</strong> (and illusion of control). (2) <strong>Mental accounting</strong>. (3) <strong>Endowment</strong> and <strong>status quo</strong> bias. (4) <strong>Availability</strong>: recent vivid events dominate her view.</p>' },
        { q: 'Which are emotional rather than cognitive?', a: '<p>(1) overconfidence and (3) endowment/status quo are emotional. (2) and (4) are cognitive.</p>' },
        { q: 'How might the adviser handle Arun?', a: '<p>Adapt rather than force: agree a gradual plan to reduce the holding, acknowledging the emotional attachment.</p>' },
        { q: 'How might the adviser handle Priya?', a: '<p>Educate: show that the bonus is part of her total wealth and should follow the same plan.</p>' }
      ]
    },
    questions: [
      { stem: 'An investor refuses to sell a share until it returns to the price she paid. This is most likely:',
        options: [
          { text: 'anchoring', correct: true },
          { text: 'availability bias', tag: 'misread', why: 'Availability is judging likelihood by how easily examples come to mind.' },
          { text: 'confirmation bias', tag: 'misread', why: 'Confirmation is seeking evidence that agrees with your view.' }
        ],
        explain: 'She is fixed on the purchase price as a reference point.' },
      { stem: 'Which is an emotional bias?',
        options: [
          { text: 'Loss aversion', correct: true },
          { text: 'Anchoring', tag: 'formula', why: 'Anchoring is a cognitive (information-processing) error.' },
          { text: 'Conservatism', tag: 'formula', why: 'Conservatism is a cognitive (belief perseverance) error.' }
        ],
        explain: 'Loss aversion comes from feelings about losses.' },
      { stem: 'An adviser dealing with a client’s strong emotional bias should most likely:',
        options: [
          { text: 'adapt the plan to it', correct: true },
          { text: 'correct it with information alone', tag: 'formula', why: 'Information works for cognitive errors; emotional biases are hard to change.' },
          { text: 'ignore it', tag: 'formula', why: 'Ignoring it risks the client abandoning the plan.' }
        ],
        explain: 'Emotional biases are usually accommodated rather than removed.' },
      { stem: 'Treating a lottery win as “free money” to spend on risky bets, while being careful with salary, is:',
        options: [
          { text: 'mental accounting', correct: true },
          { text: 'overconfidence', tag: 'misread', why: 'Overconfidence is overrating your skill or knowledge.' },
          { text: 'status quo bias', tag: 'misread', why: 'Status quo bias is preferring to keep things as they are.' }
        ],
        explain: 'Money is treated differently depending on its label.' }
    ],
    cards: [
      ['Cognitive vs emotional biases', 'Cognitive: thinking errors, often fixed with information. Emotional: feelings, usually adapted to.'],
      ['Belief perseverance biases', 'Conservatism, confirmation, representativeness, illusion of control, hindsight.'],
      ['Information-processing biases', 'Anchoring, mental accounting, framing, availability.'],
      ['Emotional biases', 'Loss aversion, overconfidence, self-control, status quo, endowment, regret aversion.'],
      ['Loss aversion', 'Losses hurt more than equal gains please; leads to holding losers too long.']
    ]
  });

  Rd({
    id: 'r1-port-06',
    walk: { intro: 'A shop owner thinks through the risk of a fire.',
      steps: ['Identify: fire could destroy stock and close the shop.', 'Measure: stock worth ₹20 lakh; a month’s closure costs ₹5 lakh.', 'Choose a response: prevent (alarms and extinguishers), transfer (buy insurance), or accept part (a deductible).', 'Monitor: review each year as the stock and shop change.'] },
    struggle: 'Risk management isn’t about avoiding risk; it’s about taking the right risks knowingly, and the vocabulary (governance, tolerance, budgeting) can blur.',
    flow: 'An organisation decides how much risk it wants (risk tolerance), assigns it to activities (risk budgeting), and oversees it (risk governance). It identifies and measures each risk, then chooses whether to avoid, accept, transfer or shift it.',
    ideas: [
      { h: 'Risk governance and tolerance',
        p: 'Risk governance is the top-level framework: the board sets risk tolerance (how much risk the organisation will accept in pursuit of its goals) and oversees risk across the organisation. Risk management puts it into practice.',
        eg: 'A family deciding it will never borrow more than a year’s income is setting its risk tolerance.',
        trap: 'Risk management is not about minimising risk; it is about taking the right amount.' },
      { h: 'Risk budgeting',
        p: 'Risk budgeting allocates the total risk the organisation can take across activities, for example how much tracking error each fund manager may use, so risk goes where it is best rewarded.',
        eg: 'A household budget for money, but measured in risk: so much for the share portfolio, so much for a new business.',
        trap: 'A risk budget is about risk, not money spent.' },
      { h: 'Financial and non-financial risks',
        p: 'Financial risks: market (prices, rates, currencies), credit (counterparties don’t pay), and liquidity (can’t sell without a big price cut). Non-financial risks: operational (people, systems, processes), legal, compliance, model, tax, settlement, and more. Risks interact and can compound each other.',
        eg: 'A bank that mis-sells products (compliance risk) may face fines and lost customers (financial losses).',
        trap: 'Operational failures can create large financial losses.' },
      { h: 'Measuring and modifying risk',
        p: 'Measures: standard deviation, beta, duration, value at risk, stress tests. Responses: prevent or avoid it, accept it (self-insure), transfer it (insurance), or shift it (derivatives). The best choice compares the cost of each response with the risk reduced.',
        eg: 'An exporter can accept currency risk, hedge it with forwards (shift), or price its sales in rupees (avoid).',
        trap: 'Insurance transfers risk to another party; derivatives shift the distribution of outcomes.' }
    ],
    case: {
      title: 'Risk management at an asset manager',
      intro: '<p>An asset manager’s board says it is willing to accept, at most, a 1-in-20 chance of losing 10% of its fee income in a year. It runs three equity funds and one bond fund. Last year a trading error cost it ₹2 crore, and a key client is a large foreign pension fund.</p>',
      qa: [
        { q: 'What did the board set?', a: '<p>The firm’s <strong>risk tolerance</strong>: an overall limit on how much risk it will accept.</p>' },
        { q: 'How might the firm allocate risk among its four funds?', a: '<p>Through <strong>risk budgeting</strong>: giving each fund a share of the total risk, such as a tracking error limit, according to its expected reward.</p>' },
        { q: 'What kind of risk was the trading error?', a: '<p><strong>Operational</strong> risk, a non-financial risk that still caused a financial loss.</p>' },
        { q: 'How could it respond to the risk of losing the foreign client?', a: '<p>Accept it, reduce it (better service, diversify its client base), or, for currency risk on the fees, <strong>shift</strong> it with currency forwards.</p>' }
      ]
    },
    questions: [
      { stem: 'The level of risk an organisation is willing to accept in pursuit of its goals is its:',
        options: [
          { text: 'risk tolerance', correct: true },
          { text: 'risk budget', tag: 'formula', why: 'The budget allocates the tolerated risk across activities.' },
          { text: 'value at risk', tag: 'formula', why: 'VaR is one way to measure risk.' }
        ],
        explain: 'Risk tolerance sets how much risk is acceptable overall.' },
      { stem: 'Buying insurance against a factory fire is an example of:',
        options: [
          { text: 'risk transfer', correct: true },
          { text: 'risk avoidance', tag: 'formula', why: 'Avoidance would mean not operating the factory.' },
          { text: 'self-insurance', tag: 'sign', why: 'Self-insurance means accepting the risk.' }
        ],
        explain: 'The insurer takes on the loss in exchange for a premium.' },
      { stem: 'A failure of a firm’s trading system that causes losses is:',
        options: [
          { text: 'operational risk', correct: true },
          { text: 'credit risk', tag: 'misread', why: 'Credit risk is a counterparty failing to pay.' },
          { text: 'market risk', tag: 'misread', why: 'Market risk comes from price moves.' }
        ],
        explain: 'Failures of people, systems or processes are operational risk.' },
      { stem: 'Allocating a total permitted tracking error among several portfolio managers is:',
        options: [
          { text: 'risk budgeting', correct: true },
          { text: 'risk governance', tag: 'formula', why: 'Governance is the top-level oversight framework.' },
          { text: 'risk transfer', tag: 'misread', why: 'Nothing is passed to another party.' }
        ],
        explain: 'It shares out the risk the organisation is willing to take.' }
    ],
    cards: [
      ['Risk governance', 'The top-level framework in which the board sets risk tolerance and oversees risk.'],
      ['Risk tolerance', 'How much risk the organisation will accept in pursuit of its goals.'],
      ['Risk budgeting', 'Allocating the total acceptable risk across activities.'],
      ['Financial vs non-financial risks', 'Financial: market, credit, liquidity. Non-financial: operational, legal, compliance, model, tax and others.'],
      ['Four ways to modify risk', 'Prevent or avoid, accept, transfer (insurance), shift (derivatives).']
    ]
  });
})();
