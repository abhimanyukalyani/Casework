/* Level I Economics: reading pages (readings not already taught by a hands-on topic). Written for this site. */
(function () {
  'use strict';
  const Rd = window.Reading;

  Rd({
    id: 'r1-econ-01',
    walk: { intro: "A town’s three bakeries hold 50%, 30% and 20% of sales. A nearby town has one baker facing demand P = 60 − Q, so MR = 60 − 2Q, with marginal cost 20.", steps: ["HHI: 0.50² + 0.30² + 0.20² = 0.25 + 0.09 + 0.04 = <b>0.38</b>.", "Monopoly output: set MR = MC, 60 − 2Q = 20, so Q = <b>20</b>.", "Monopoly price from demand: P = 60 − 20 = <b>40</b>, double the marginal cost."] },
    struggle: 'Four market structures with similar-sounding features, and the profit-maximising rule (MR = MC) that has to be applied in each.',
    flow: 'How many sellers there are, and how different their products are, decides how much power each firm has over price. Every firm still produces where marginal revenue equals marginal cost; what changes is what that means for price and profit.',
    ideas: [
      { h: 'The four structures run from many sellers to one',
        p: 'Perfect competition: many firms, identical products, no pricing power. Monopolistic competition: many firms, slightly different products, some pricing power through branding. Oligopoly: a few large firms that watch each other. Monopoly: one seller, with high barriers to entry.',
        eg: 'Vegetable sellers in a market are close to perfect competition; restaurants are monopolistic competition; telecom operators are an oligopoly; the local water supplier is a monopoly.',
        trap: 'Monopolistic competition has many firms. Don’t confuse it with monopoly.' },
      { h: 'Every firm produces where marginal revenue equals marginal cost',
        p: 'Profit is greatest where the extra revenue from one more unit (MR) equals its extra cost (MC). In perfect competition MR equals the market price; for a firm with pricing power MR is below price, because selling more means cutting the price on every unit.',
        eg: 'A bakery keeps adding a batch while the batch adds more to sales than it costs to bake. When the next batch adds less, it stops.',
        trap: 'A monopolist does not charge the highest possible price; it picks the quantity where MR = MC, then the price buyers will pay for that quantity.' },
      { h: 'Shut down or stay open: compare price with average costs',
        p: 'In the short run a firm keeps operating if price covers average variable cost, because it then pays something toward fixed costs it must pay anyway. In the long run it leaves if price stays below average total cost.',
        eg: 'A taxi owner keeps driving while fares cover fuel and the driver’s pay, even if they don’t yet cover the car loan. If fares never cover the loan, he sells the car.',
        trap: 'Short run: price vs average variable cost. Long run: price vs average total cost.' },
      { h: 'Measuring concentration: concentration ratio and HHI',
        p: 'The N-firm concentration ratio adds the market shares of the largest N firms. The Herfindahl-Hirschman Index (HHI) adds the squared market shares of all firms, so it gives more weight to big firms and also responds to mergers among the top firms.',
        eg: 'Four firms with 25% each and one firm with 70% plus three with 10% both have a four-firm ratio of 100%, but the HHI (0.25 vs 0.52) shows the second market is far more dominated.',
        trap: 'The concentration ratio ignores how share is split among the top firms; the HHI does not.' },
      { h: 'Oligopolies can price in several ways',
        p: 'A few firms may follow a price leader, collude like a cartel, or fear that rivals will match price cuts but not price rises, giving a “kinked” demand curve and sticky prices. Game theory (such as the prisoner’s dilemma) explains why cartels tend to break down.',
        eg: 'When one airline cuts fares on a route, the others match within hours; when one raises fares, the others often don’t.',
        trap: 'In the kinked-demand model, demand is more elastic for a price rise than for a price cut.' }
    ],
    case: {
      title: 'A cable network and its rivals',
      intro: '<p style="margin-top:0">A regional cable network has no competitor in one city. Its demand is <strong>P = 100 − 2Q</strong> (Q in thousands of subscribers, P in ₹ per month), so its marginal revenue is <strong>MR = 100 − 4Q</strong>. Marginal cost is a constant <strong>₹20</strong>. In a nearby city, four providers hold market shares of 40%, 30%, 20% and 10%.</p>',
      steps: [
        { ask: 'Profit-maximising number of subscribers (thousands)?', ans: 20, tol: 0.01, dp: 0,
          wrong: [{ v: 40, tol: 0.01, msg: 'That sets price equal to marginal cost (100 − 2Q = 20). A monopolist sets marginal revenue equal to marginal cost.' }],
          hint: 'Set MR = MC: 100 − 4Q = 20.', show: '100 − 4Q = 20, so Q = 20' },
        { ask: 'Monthly price it charges (₹)?', ans: 60, tol: 0.01, dp: 0,
          wrong: [{ v: 20, tol: 0.01, msg: 'That is marginal cost. Read the price from the demand curve at Q = 20.' }],
          hint: 'Put Q = 20 into the demand curve.', show: '100 − 2 × 20' },
        { ask: 'HHI of the nearby city’s market (as a decimal)?', ans: 0.3, tol: 0.001, dp: 2,
          wrong: [{ v: 1, tol: 0.001, msg: 'That adds the shares. The HHI adds the squared shares.' }],
          hint: 'Square each share as a decimal and add.', show: '0.16 + 0.09 + 0.04 + 0.01' },
        { ask: 'Equivalent number of equal-sized firms (1 ÷ HHI)?', ans: 3.33, tol: 0.01, dp: 2,
          hint: '1 divided by the HHI.', show: '1 ÷ 0.30' }
      ],
      done: 'The monopoly sells to 20,000 subscribers at ₹60, well above its ₹20 marginal cost. The nearby market behaves like about 3.3 equal-sized firms: a concentrated oligopoly.'
    },
    questions: [
      { stem: 'Two firms each hold 50% of a market. Its Herfindahl-Hirschman Index is:',
        options: [
          { text: '0.50', correct: true },
          { text: '1.00', tag: 'formula', why: 'That adds the shares. Square each one first: 0.25 + 0.25.' },
          { text: '0.25', tag: 'formula', why: 'That squares only one firm’s share. Add both squares.' }
        ],
        explain: '0.5² + 0.5² = 0.50.' },
      { stem: 'A firm’s price is ₹40. Its average variable cost is ₹45 and its average total cost is ₹60. In the short run the firm should:',
        options: [
          { text: 'shut down', correct: true },
          { text: 'keep operating, because it covers its fixed costs', tag: 'misread', why: 'The price doesn’t even cover variable cost, so it covers none of the fixed costs.' },
          { text: 'keep operating until price falls below ₹60', tag: 'formula', why: '₹60 is the long-run exit point. In the short run compare price with average variable cost.' }
        ],
        explain: 'Price below average variable cost means every unit adds to losses, so the firm shuts down in the short run.' },
      { stem: 'Which market structure has many firms selling products that are slightly different from each other?',
        options: [
          { text: 'Monopolistic competition', correct: true },
          { text: 'Perfect competition', tag: 'misread', why: 'In perfect competition the products are identical.' },
          { text: 'Oligopoly', tag: 'misread', why: 'An oligopoly has only a few firms.' }
        ],
        explain: 'Many firms plus product differences (brands, location, style) is monopolistic competition.' },
      { stem: 'In the kinked demand curve model of oligopoly, prices tend to be stable because rivals are expected to:',
        options: [
          { text: 'match price cuts but not price rises', correct: true },
          { text: 'match price rises but not price cuts', tag: 'sign', why: 'It is the other way round: a cut is matched, so it wins few customers; a rise is not, so it loses many.' },
          { text: 'ignore all price changes', tag: 'formula', why: 'If rivals ignored price changes, there would be no kink.' }
        ],
        explain: 'Matching cuts and ignoring rises makes demand elastic above the current price and inelastic below it, so firms leave prices alone.' }
    ],
    cards: [
      ['Profit-maximising rule for any firm', 'Produce where marginal revenue = marginal cost.'],
      ['Short-run shutdown point', 'Shut down if price is below average variable cost.'],
      ['Long-run exit point', 'Leave the industry if price stays below average total cost.'],
      ['Herfindahl-Hirschman Index', 'Sum of the squared market shares of all firms; higher means more concentrated.'],
      ['Monopolistic competition vs oligopoly', 'Many firms with differentiated products vs a few firms that watch each other.'],
      ['Monopoly pricing', 'Set MR = MC to find quantity, then charge the price on the demand curve for that quantity.']
    ]
  });

  Rd({
    id: 'r1-econ-02',
    walk: { intro: "Placing the economy in its cycle from a handful of data.", steps: ["Check output growth: positive but slowing after a peak points to a slowdown.", "Check the leading indicators (orders, permits, yield curve) for where it goes next.", "Use coincident indicators (production, employment) to confirm where it is now.", "Treat lagging indicators (unemployment, unit labour costs) as confirmation of where it has been."] },
    struggle: 'Remembering which indicators lead, which move with, and which lag the cycle, and why inventories and credit swing so much.',
    flow: 'Economies grow in waves. Learn the four phases, then the forces that push the economy from one to the next (inventories, credit, confidence), and finally the indicators that tell you where you are.',
    ideas: [
      { h: 'The cycle has four phases',
        p: 'Recovery (output starts rising from a trough), expansion (growth above trend), slowdown (growth fades after the peak) and contraction (output falls; a recession if it is long and broad enough). Phases differ in length and depth each time.',
        eg: 'Like seasons, the phases come in order, but some winters are short and mild and others long and harsh.',
        trap: 'A slowdown is not yet a contraction: output is still growing, just more slowly.' },
      { h: 'Inventories and credit make the swings bigger',
        p: 'When sales surprise on the upside, firms run down stock and then order more, adding to growth; when sales disappoint, they cut orders sharply to clear unsold stock. Credit does the same: lenders lend freely in good times and pull back in bad times.',
        eg: 'A clothes shop caught with unsold winter stock orders almost nothing for months, which hits its suppliers far harder than the shop’s own fall in sales.',
        trap: 'A rising inventory-to-sales ratio late in an expansion signals a slowdown is coming.' },
      { h: 'Unemployment and inflation follow the cycle with a delay',
        p: 'Firms are slow to hire after a trough (they first work existing staff harder) and slow to fire after a peak. Inflation tends to rise late in an expansion as spare capacity is used up, and fall during and after a contraction.',
        eg: 'After a recession, a factory first adds overtime shifts; only when orders keep coming does it hire.',
        trap: 'The unemployment rate is a lagging indicator, so it can still be rising when the economy is already recovering.' },
      { h: 'Leading, coincident and lagging indicators',
        p: 'Leading indicators turn before the economy (new orders, building permits, share prices, the yield curve, consumer expectations). Coincident indicators move with it (industrial production, employment, real income). Lagging indicators turn after it (unemployment duration, unit labour costs, bank lending rates, inventory-to-sales ratio).',
        eg: 'A rise in building permits today means more construction activity in the months ahead.',
        trap: 'Share prices are a leading indicator, because markets price in what they expect next.' }
    ],
    case: {
      title: 'Where is the economy now?',
      intro: '<p>An economist sees this data: GDP grew 1.0% last quarter after 3.5% a year earlier. New factory orders have fallen for three months and building permits are down. Unemployment is still at a 10-year low and rising wages are pushing up unit labour costs. Shops report rising stock relative to sales, and the yield curve has flattened.</p>',
      qa: [
        { q: 'Which phase of the cycle is this most likely?', a: '<p><strong>Slowdown</strong>: growth is still positive but fading after a strong expansion, and leading indicators are turning down.</p>' },
        { q: 'Which of the data are leading indicators?', a: '<p>New factory orders, building permits and the flattening yield curve.</p>' },
        { q: 'Why is low unemployment not a sign the economy is still strong?', a: '<p>Unemployment <strong>lags</strong> the cycle. Firms are slow to cut staff, so it stays low for a while after growth peaks.</p>' },
        { q: 'What does rising stock relative to sales suggest firms will do next?', a: '<p>Cut orders to clear the excess, which will slow production further. This inventory adjustment often deepens a slowdown.</p>' }
      ]
    },
    questions: [
      { stem: 'Which is a leading economic indicator?',
        options: [
          { text: 'Building permits', correct: true },
          { text: 'Industrial production', tag: 'misread', why: 'Industrial production moves with the economy: a coincident indicator.' },
          { text: 'Average duration of unemployment', tag: 'misread', why: 'Unemployment duration is a lagging indicator.' }
        ],
        explain: 'Permits are issued before building starts, so they turn before the economy does.' },
      { stem: 'Growth is positive but has been falling for several quarters after a peak. The economy is most likely in:',
        options: [
          { text: 'a slowdown', correct: true },
          { text: 'a contraction', tag: 'misread', why: 'In a contraction output actually falls. Here growth is still positive.' },
          { text: 'a recovery', tag: 'sign', why: 'A recovery follows a trough and sees growth picking up, not fading.' }
        ],
        explain: 'Fading but positive growth after a peak is a slowdown.' },
      { stem: 'Early in a recovery, firms most likely respond to rising demand by first:',
        options: [
          { text: 'increasing hours and overtime for existing staff', correct: true },
          { text: 'hiring large numbers of new workers', tag: 'formula', why: 'Firms are cautious early in a recovery and hire only once demand looks lasting.' },
          { text: 'raising prices sharply', tag: 'formula', why: 'Spare capacity is still high early in a recovery, so inflation pressure is low.' }
        ],
        explain: 'Hiring lags the cycle; firms stretch their existing workforce first.' },
      { stem: 'A rising inventory-to-sales ratio late in an expansion most likely signals:',
        options: [
          { text: 'cuts in production ahead', correct: true },
          { text: 'faster production growth ahead', tag: 'sign', why: 'Unsold stock leads firms to order and produce less, not more.' },
          { text: 'falling unemployment ahead', tag: 'sign', why: 'Production cuts tend to raise unemployment later.' }
        ],
        explain: 'Firms with too much stock cut orders, which slows output.' }
    ],
    cards: [
      ['Four phases of the business cycle', 'Recovery, expansion, slowdown, contraction.'],
      ['Examples of leading indicators', 'New orders, building permits, share prices, the yield curve, consumer expectations.'],
      ['Examples of coincident indicators', 'Industrial production, employment, real personal income, manufacturing sales.'],
      ['Examples of lagging indicators', 'Unemployment duration, unit labour costs, bank lending rates, inventory-to-sales ratio.'],
      ['Why inventories amplify the cycle', 'Firms over-order when sales surprise up and cut orders sharply to clear stock when sales disappoint.']
    ]
  });

  Rd({
    id: 'r1-econ-03',
    walk: { intro: "The government spends ₹100 crore more. Households spend 80% of extra after-tax income; the tax rate is 25%.", steps: ["Share of each extra rupee spent again: 0.8 × (1 − 0.25) = 0.6.", "Multiplier: 1 ÷ (1 − 0.6) = 2.5.", "Total effect before offsets: 2.5 × 100 = ₹250 crore.", "Then ask what cuts it: crowding out, lags, and households saving in expectation of future taxes."] },
    struggle: 'Fiscal policy looks simple (spend more, tax less) until you add lags, crowding out and the difference between deliberate and automatic changes.',
    flow: 'Government uses spending and taxes to steady the economy. Some changes happen by themselves; others are chosen. How much they move output depends on the multiplier, and their effect is weakened by delays and by private spending they push out.',
    ideas: [
      { h: 'Tools and goals',
        p: 'Fiscal policy is the government’s use of spending and taxation. It aims to smooth the cycle, provide public goods, and redistribute income. Expansionary policy raises spending or cuts taxes; contractionary policy does the reverse.',
        eg: 'Cutting income tax during a downturn leaves families more to spend; building roads adds both jobs now and capacity later.',
        trap: 'A budget deficit alone doesn’t show the stance; it may be large simply because a recession has cut tax receipts.' },
      { h: 'Automatic stabilisers work without new laws',
        p: 'Progressive income taxes and unemployment benefits act on their own: in a downturn, tax receipts fall and benefit payments rise, supporting spending; in a boom the opposite happens. Discretionary policy is a deliberate change passed by government.',
        eg: 'When a worker loses a job, her tax bill drops and she receives benefits immediately, without parliament doing anything.',
        trap: 'Use the structural (cyclically adjusted) balance to judge discretionary policy, not the actual deficit.' },
      { h: 'The multiplier: one rupee of spending becomes more',
        p: 'Spending becomes someone’s income, part of which is spent again. With a marginal propensity to consume c and a tax rate t, the fiscal multiplier is 1 ÷ (1 − c(1 − t)). Higher saving or higher taxes make it smaller.',
        eg: 'The government pays a builder ₹100; the builder spends ₹60 at shops, the shopkeepers spend part of that, and so on. Total spending ends up well above ₹100.',
        trap: 'Taxes reduce the multiplier because they take a slice out at every round.' },
      { h: 'Why fiscal policy can disappoint',
        p: 'Lags: it takes time to see the problem (recognition), pass the law (action) and feel the effect (impact). Crowding out: heavy government borrowing can push up rates and reduce private investment. Ricardian equivalence: if people expect future tax rises to repay debt, they save today’s tax cut instead of spending it.',
        eg: 'A stimulus passed a year after a recession starts may arrive just as the recovery is already under way, adding to inflation instead.',
        trap: 'Crowding out is a reason the multiplier can be smaller than the simple formula suggests.' }
    ],
    case: {
      title: 'A budget for a slowing economy',
      intro: '<p>A country’s growth has fallen to 1%. The finance minister proposes ₹50,000 crore of new infrastructure spending, financed by borrowing. Households spend 80% of extra after-tax income, and the average tax rate is 25%. Government debt is already high, and the central bank is worried about inflation.</p>',
      qa: [
        { q: 'What is the simple fiscal multiplier?', a: '<p>1 ÷ (1 − 0.8 × (1 − 0.25)) = 1 ÷ 0.4 = <strong>2.5</strong>.</p>' },
        { q: 'What total boost to output does the simple multiplier imply?', a: '<p>2.5 × ₹50,000 crore = <strong>₹1.25 lakh crore</strong>, before any offsets.</p>' },
        { q: 'Give two reasons the real effect may be smaller.', a: '<p><strong>Crowding out</strong>: extra borrowing on top of high debt can push rates up and cut private investment, especially if the central bank tightens. <strong>Lags</strong>: infrastructure takes time to plan and start, so the spending may arrive after the slowdown has passed.</p>' },
        { q: 'If unemployment benefits rise this year with no new law, is that discretionary or automatic?', a: '<p><strong>Automatic</strong>: the rules already in place pay more when more people are out of work.</p>' }
      ]
    },
    questions: [
      { stem: 'The marginal propensity to consume is 0.75 and the tax rate is 20%. The fiscal multiplier is closest to:',
        options: [
          { text: '2.5', correct: true },
          { text: '4.0', tag: 'formula', why: 'That ignores taxes: 1 ÷ (1 − 0.75). Taxes take a slice at every round.' },
          { text: '1.25', tag: 'formula', why: 'That divides 1 by (1 − 0.2). Use 1 ÷ (1 − c(1 − t)).' }
        ],
        explain: '1 ÷ (1 − 0.75 × 0.8) = 1 ÷ 0.4 = 2.5.' },
      { stem: 'Which is an automatic stabiliser?',
        options: [
          { text: 'A progressive income tax system', correct: true },
          { text: 'A one-off rebate passed during a recession', tag: 'formula', why: 'That needed a new decision, so it is discretionary.' },
          { text: 'A new highway building programme', tag: 'formula', why: 'A new programme is a discretionary choice.' }
        ],
        explain: 'Progressive taxes take more in booms and less in downturns without any new law.' },
      { stem: 'Ricardian equivalence suggests a debt-financed tax cut will:',
        options: [
          { text: 'have little effect on spending, as households save it for future taxes', correct: true },
          { text: 'raise spending by the full amount of the cut', tag: 'sign', why: 'Under Ricardian equivalence households expect higher future taxes, so they save the cut.' },
          { text: 'raise interest rates through money creation', tag: 'formula', why: 'Ricardian equivalence is about household saving, not money creation.' }
        ],
        explain: 'If households see today’s tax cut as tomorrow’s tax bill, they save it.' },
      { stem: 'Crowding out refers to:',
        options: [
          { text: 'government borrowing pushing up rates and reducing private investment', correct: true },
          { text: 'private firms pushing the government out of infrastructure', tag: 'sign', why: 'It is the other way round: government borrowing displaces private spending.' },
          { text: 'automatic stabilisers offsetting discretionary policy', tag: 'formula', why: 'That is a different idea; crowding out is about borrowing and interest rates.' }
        ],
        explain: 'More government borrowing can raise interest rates, making private projects less attractive.' }
    ],
    cards: [
      ['Fiscal multiplier', '1 ÷ (1 − c(1 − t)), with c the marginal propensity to consume and t the tax rate.'],
      ['Automatic stabilisers', 'Progressive taxes and unemployment benefits that support demand in downturns without new laws.'],
      ['Three fiscal lags', 'Recognition, action, impact.'],
      ['Crowding out', 'Government borrowing raises rates and displaces private investment.'],
      ['Ricardian equivalence', 'Households save a debt-financed tax cut because they expect future taxes to repay the debt.'],
      ['How to judge the fiscal stance', 'Look at the structural (cyclically adjusted) balance, not the headline deficit.']
    ]
  });

  Rd({
    id: 'r1-econ-04',
    walk: { intro: "Trend real growth is 3%, the inflation target 4%, the policy rate 6%.", steps: ["Neutral rate: 3% + 4% = 7%.", "Compare: 6% is below 7%, so policy is expansionary.", "If inflation is above target and rising, the bank is likely to raise rates toward or above 7%."] },
    struggle: 'The chain from a central bank’s rate decision to prices in the shops is long, and its limits (liquidity traps, credibility) are easy to forget.',
    flow: 'A central bank wants stable prices. It moves a short-term rate, which travels through markets, credit and expectations to spending and inflation. Whether policy is loose or tight depends on where the rate sits against a neutral level.',
    ideas: [
      { h: 'What central banks do and how',
        p: 'Central banks aim mainly at low, stable inflation, often with a growth or employment goal too. Their tools are the policy rate, open market operations (buying or selling bonds to add or drain money) and reserve requirements.',
        eg: 'When the Reserve Bank of India buys government bonds from banks, banks get cash to lend, and short-term rates fall.',
        trap: 'Buying bonds adds money (expansionary); selling bonds drains it (contractionary).' },
      { h: 'The transmission mechanism',
        p: 'A lower policy rate lowers other short-term rates, cheapens borrowing, lifts asset prices, tends to weaken the currency, and raises expectations of future growth. Together these increase spending and, later, inflation.',
        eg: 'A rate cut makes home loans cheaper, so more people buy flats; builders hire; cement and steel sell more.',
        trap: 'The effect takes time, often a year or more, to reach inflation.' },
      { h: 'Neutral rate: the yardstick for loose or tight',
        p: 'The neutral policy rate neither speeds up nor slows the economy. A common estimate is trend real growth plus the inflation target. A policy rate above neutral is contractionary; below it, expansionary.',
        eg: 'With 2% trend growth and a 2% inflation target, neutral is about 4%. A 3% policy rate is loose; 5% is tight.',
        trap: 'A rate rise from 2% to 3% can still be expansionary if neutral is 4%.' },
      { h: 'Credibility and independence matter',
        p: 'A central bank that is independent of government and believed to hit its target can steady inflation with smaller moves, because expectations stay anchored. Inflation targeting makes the goal public and clear.',
        eg: 'If shops and workers believe prices will rise 4% next year, they set prices and wages around 4%, which helps make it true.',
        trap: 'Losing credibility makes inflation expectations, and so inflation, harder to control.' },
      { h: 'Limits of monetary policy',
        p: 'When rates are already near zero or people hoard cash (a liquidity trap), cutting rates further does little, so central banks turn to quantitative easing: large bond purchases. Policy also can’t fix supply problems, and loose money and loose budgets together can overheat an economy.',
        eg: 'Lowering a loan rate doesn’t help if nobody wants to borrow because they fear for their jobs.',
        trap: 'Quantitative easing is used when the usual rate tool has run out of room.' }
    ],
    case: {
      title: 'Should the central bank cut?',
      intro: '<p>A central bank targets 4% inflation. Trend real growth is about 6%. The policy rate is 9%. Inflation is 3.5% and falling, growth has slowed to 4.5%, and the currency has strengthened. Inflation expectations surveyed among households are steady at 4%.</p>',
      qa: [
        { q: 'Estimate the neutral policy rate.', a: '<p>Trend real growth + inflation target = 6% + 4% = <strong>10%</strong>.</p>' },
        { q: 'Is the 9% policy rate loose or tight?', a: '<p><strong>Loose (expansionary)</strong>: it is below the 10% neutral estimate, even though 9% sounds high.</p>' },
        { q: 'Growth is below trend and inflation below target. Does that support a cut?', a: '<p>Yes, both point to easing, and a stronger currency is already tightening conditions. Steady expectations at 4% give the bank room to act without losing credibility.</p>' },
        { q: 'Through which channels would a cut reach inflation?', a: '<p>Cheaper borrowing for firms and households, higher asset prices, a weaker currency that raises import prices, and higher expected growth, all lifting spending and, after a lag, prices.</p>' }
      ]
    },
    questions: [
      { stem: 'Trend real GDP growth is 2.5% and the inflation target is 2%. The neutral policy rate is closest to:',
        options: [
          { text: '4.5%', correct: true },
          { text: '0.5%', tag: 'sign', why: 'This subtracts. The neutral rate adds the inflation target to trend real growth.' },
          { text: '2.0%', tag: 'formula', why: 'That is the inflation target alone.' }
        ],
        explain: '2.5% + 2% = 4.5%.' },
      { stem: 'A central bank sells government bonds to commercial banks in open market operations. This most likely:',
        options: [
          { text: 'reduces bank reserves and tightens policy', correct: true },
          { text: 'increases bank reserves and loosens policy', tag: 'sign', why: 'Buying bonds adds reserves. Selling them drains reserves.' },
          { text: 'has no effect on short-term rates', tag: 'formula', why: 'Draining reserves pushes short-term rates up.' }
        ],
        explain: 'Banks pay for the bonds with reserves, leaving less to lend.' },
      { stem: 'The policy rate is 3% and the neutral rate is estimated at 4.5%. Monetary policy is best described as:',
        options: [
          { text: 'expansionary', correct: true },
          { text: 'contractionary', tag: 'sign', why: 'A policy rate below neutral stimulates the economy.' },
          { text: 'neutral', tag: 'input', why: 'It is neutral only when the policy rate equals the neutral rate.' }
        ],
        explain: 'Below neutral is expansionary.' },
      { stem: 'A liquidity trap is a situation in which:',
        options: [
          { text: 'cutting rates further fails to raise spending because people hold extra money', correct: true },
          { text: 'banks have too little cash to meet withdrawals', tag: 'misread', why: 'That is a bank run or liquidity crisis, not a liquidity trap.' },
          { text: 'high interest rates trap borrowers in debt', tag: 'sign', why: 'A liquidity trap happens at very low rates, not high ones.' }
        ],
        explain: 'At very low rates, extra money is simply held, so rate cuts lose their effect.' }
    ],
    cards: [
      ['Neutral policy rate', 'Trend real growth + inflation target. Above it is tight; below it is loose.'],
      ['Open market purchase', 'Central bank buys bonds, adds reserves: expansionary.'],
      ['Monetary transmission channels', 'Market rates, asset prices, the exchange rate, expectations, and bank lending.'],
      ['Why central bank credibility matters', 'Anchored expectations make it easier to hold inflation at target with smaller moves.'],
      ['Liquidity trap', 'Rates near zero and people hold extra money, so rate cuts don’t lift spending; QE is used instead.']
    ]
  });

  Rd({
    id: 'r1-econ-05',
    walk: { intro: "A trade dispute threatens a company’s exports.", steps: ["Who is acting and why: two governments protecting key industries.", "Which tool: tariffs and export controls, economic tools.", "Which type of risk: thematic (building over years), with possible event dates at trade talks.", "Size it: likelihood, velocity (how fast it would hit sales) and size of impact on profit."] },
    struggle: 'Geopolitics feels like news, not finance. The reading gives a framework to turn it into investment risk.',
    flow: 'Countries choose how much to cooperate and how far to open their economies. Those two choices define the world we are in. Within it, governments use security, economic and financial tools, and each event can be judged by how likely it is, how fast it hits and how big it is.',
    ideas: [
      { h: 'Actors and their interests',
        p: 'States (and non-state actors such as multinationals and international bodies) pursue security, prosperity and influence. Their choices depend on their resources, geography, politics and history.',
        eg: 'A country with large oil reserves but few other exports cares deeply about energy prices and shipping routes.',
        trap: 'Non-state actors, such as large companies and international organisations, also shape outcomes.' },
      { h: 'Two axes: cooperation and globalisation',
        p: 'Cooperation runs from working closely with other countries to acting alone. Globalisation runs from open trade and capital flows to nationalism and self-reliance. Combining them gives four broad worlds: multilateralism (cooperative and global), regionalism (cooperative within a bloc), bilateralism (one-to-one deals) and autarky (self-sufficiency).',
        eg: 'A free-trade agreement among neighbouring countries is regionalism; a country trying to make all its own semiconductors is moving toward autarky.',
        trap: 'Less globalisation usually means higher costs and less diversification for investors, but it can reduce dependence on rivals.' },
      { h: 'Tools of statecraft',
        p: 'Governments use national security tools (armed forces, alliances), economic tools (tariffs, trade deals, subsidies) and financial tools (sanctions, capital controls, currency policy).',
        eg: 'Cutting a country off from international payment systems is a financial tool; raising tariffs on its exports is an economic tool.',
        trap: 'Sanctions and capital controls can freeze investors’ assets overnight, a risk with no simple hedge.' },
      { h: 'Types of geopolitical risk and how to size them',
        p: 'Event risk comes from known dates (elections, treaty deadlines). Exogenous risk comes from sudden shocks (a war, a coup). Thematic risk builds over time (climate, cyber threats, migration). Judge each by its likelihood, its velocity (how fast it hits markets) and its size of impact.',
        eg: 'A scheduled election is event risk; a surprise border conflict is exogenous risk; rising cyber attacks on banks are thematic risk.',
        trap: 'A high-velocity risk hits prices before investors can react, so it is worth planning for even if unlikely.' }
    ],
    case: {
      title: 'A shipping lane under threat',
      intro: '<p>An investor holds shares in a European car maker that sources chips from East Asia and sells heavily in China. Tension rises around a key shipping lane. One government threatens export controls on chip-making equipment, and another hints at sanctions on its rival’s banks. A national election in a major market is due in six months.</p>',
      qa: [
        { q: 'Which risks here are event, exogenous and thematic?', a: '<p>The <strong>election</strong> is event risk (known date). A sudden blockade of the shipping lane would be <strong>exogenous</strong>. The slow move toward self-sufficiency in chips is <strong>thematic</strong>.</p>' },
        { q: 'Which tools of statecraft are in play?', a: '<p>Export controls are an <strong>economic</strong> tool; sanctions on banks are a <strong>financial</strong> tool; naval activity around the lane is a <strong>national security</strong> tool.</p>' },
        { q: 'Which risk has the highest velocity for the car maker?', a: '<p>A blockade of the lane: it would stop chip deliveries and hit production and the share price almost at once.</p>' },
        { q: 'If the world moves from multilateralism toward regionalism, what might the company face?', a: '<p>Higher costs as it builds supply chains inside each bloc, possible loss of sales in markets outside its bloc, but less exposure to any one rival’s controls.</p>' }
      ]
    },
    questions: [
      { stem: 'A sudden coup in a country with no warning is best classified as:',
        options: [
          { text: 'exogenous risk', correct: true },
          { text: 'event risk', tag: 'misread', why: 'Event risk has a known date, such as an election.' },
          { text: 'thematic risk', tag: 'misread', why: 'Thematic risk builds slowly over time.' }
        ],
        explain: 'An unexpected shock is exogenous risk.' },
      { stem: 'Countries that cooperate closely but mainly within a trading bloc are best described as following:',
        options: [
          { text: 'regionalism', correct: true },
          { text: 'multilateralism', tag: 'misread', why: 'Multilateralism means broad cooperation across many countries, not just a bloc.' },
          { text: 'autarky', tag: 'misread', why: 'Autarky means self-sufficiency, with little trade.' }
        ],
        explain: 'Cooperation within a bloc is regionalism.' },
      { stem: 'Freezing a rival country’s central bank reserves is an example of a:',
        options: [
          { text: 'financial tool', correct: true },
          { text: 'national security tool', tag: 'formula', why: 'National security tools involve armed forces and alliances.' },
          { text: 'trade tool such as a tariff', tag: 'formula', why: 'Freezing reserves acts through the financial system, not trade.' }
        ],
        explain: 'Sanctions, asset freezes and capital controls are financial tools.' },
      { stem: 'Velocity in geopolitical risk assessment refers to:',
        options: [
          { text: 'how quickly a risk affects markets', correct: true },
          { text: 'how likely the risk is to occur', tag: 'formula', why: 'That is likelihood, a separate measure.' },
          { text: 'how large the financial loss would be', tag: 'formula', why: 'That is the size of impact.' }
        ],
        explain: 'Likelihood, velocity and size of impact are the three measures.' }
    ],
    cards: [
      ['Two axes of the geopolitical framework', 'Cooperation (alone vs together) and globalisation (open vs nationalist).'],
      ['Event vs exogenous vs thematic risk', 'Known date; sudden shock; builds over time.'],
      ['Three tools of statecraft', 'National security, economic, financial.'],
      ['Three measures of a geopolitical risk', 'Likelihood, velocity, size of impact.'],
      ['Autarky', 'A country aiming to be self-sufficient, with little trade or outside dependence.']
    ]
  });

  Rd({
    id: 'r1-econ-06',
    walk: { intro: "In an hour, Country A makes 6 shirts or 3 phones; Country B makes 4 shirts or 1 phone.", steps: ["A’s cost of a phone: 6 ÷ 3 = 2 shirts. B’s: 4 ÷ 1 = 4 shirts.", "A gives up less for a phone, so A specialises in phones.", "B’s cost of a shirt: ¼ phone; A’s: ½ phone. B specialises in shirts.", "Both gain by trading at any price between 2 and 4 shirts per phone."] },
    struggle: 'Comparative advantage is counter-intuitive, and the effects of tariffs, quotas and subsidies on each group are easy to mix up.',
    flow: 'Countries gain from trade by specialising in what they give up least to make. Barriers such as tariffs protect some groups at a cost to others and to the country as a whole. Trading blocs remove barriers in steps, from free trade areas to full economic union.',
    ideas: [
      { h: 'Comparative advantage, not absolute advantage',
        p: 'A country has a comparative advantage in a good if its opportunity cost of making it (what it gives up) is lower than another country’s. Both countries gain by specialising in their comparative advantage and trading, even if one is better at making everything.',
        eg: 'A surgeon may type faster than her assistant, but she still hires the assistant to type, because each hour she spends typing costs her an hour of surgery.',
        trap: 'Absolute advantage (making more with the same inputs) does not decide who should specialise.' },
      { h: 'Who wins and loses from trade',
        p: 'Exporters and consumers of cheaper imports gain; producers competing with imports lose. The country as a whole usually gains, because the winners gain more than the losers lose, but the losses are concentrated and visible.',
        eg: 'Cheap imported phones help millions of buyers a little; a local phone maker that closes hurts its workers a lot.',
        trap: 'Gains from trade are for the country overall; specific groups can be worse off.' },
      { h: 'Tariffs, quotas and subsidies',
        p: 'A tariff is a tax on imports: domestic prices rise, domestic producers gain, consumers lose, and the government collects revenue. A quota limits the quantity imported: similar price effects, but the extra profit goes to whoever holds import licences. An export subsidy pays producers to export.',
        eg: 'A 20% tariff on imported steel raises steel prices at home: steel makers gain, car makers using steel pay more.',
        trap: 'Both tariffs and quotas cause a deadweight loss: some trades worth making no longer happen.' },
      { h: 'Trading blocs build up in stages',
        p: 'Free trade area: no barriers among members. Customs union: also a common external tariff. Common market: also free movement of labour and capital. Economic union: also common economic institutions and policies. Monetary union: also a single currency.',
        eg: 'The European Union is an economic union; the euro area within it is a monetary union.',
        trap: 'A customs union adds a common tariff against non-members, which a free trade area doesn’t have.' }
    ],
    case: {
      title: 'Textiles and software',
      intro: '<p>In one day, Country A can make either 10 bolts of cloth or 5 software modules. Country B can make either 6 bolts of cloth or 2 software modules. Country A is considering a 25% tariff on imported cloth to protect its own weavers.</p>',
      qa: [
        { q: 'Who has the absolute advantage in each good?', a: '<p><strong>Country A</strong> in both: it makes more cloth and more software in a day.</p>' },
        { q: 'What is each country’s opportunity cost of one software module?', a: '<p>A gives up 10 ÷ 5 = <strong>2 bolts</strong> of cloth. B gives up 6 ÷ 2 = <strong>3 bolts</strong>.</p>' },
        { q: 'Who should specialise in what?', a: '<p>A has the lower opportunity cost of software (2 vs 3 bolts), so A specialises in <strong>software</strong>. B gives up only 1/3 of a module per bolt of cloth (A gives up 1/2), so B specialises in <strong>cloth</strong>.</p>' },
        { q: 'Who gains and who loses in A from a 25% cloth tariff?', a: '<p>A’s weavers and its government (tariff revenue) gain; A’s cloth buyers pay more. A also loses some gains from trade (deadweight loss), and B’s cloth makers sell less.</p>' }
      ]
    },
    questions: [
      { stem: 'Country X can produce 8 cars or 4 tractors with the same resources; Country Y can produce 6 cars or 2 tractors. Which is true?',
        options: [
          { text: 'X has the comparative advantage in tractors', correct: true },
          { text: 'Y has the comparative advantage in tractors', tag: 'formula', why: 'Y gives up 3 cars per tractor; X gives up only 2.' },
          { text: 'X should make both goods because it has an absolute advantage in both', tag: 'formula', why: 'Absolute advantage doesn’t decide specialisation; opportunity cost does.' }
        ],
        explain: 'Opportunity cost of a tractor: X = 2 cars, Y = 3 cars. X specialises in tractors, Y in cars.' },
      { stem: 'Compared with free trade, a tariff on imports most likely:',
        options: [
          { text: 'raises domestic prices and helps domestic producers', correct: true },
          { text: 'lowers domestic prices and helps consumers', tag: 'sign', why: 'A tariff makes imports dearer, so prices rise and consumers lose.' },
          { text: 'leaves prices unchanged but cuts government revenue', tag: 'sign', why: 'A tariff raises revenue for the government.' }
        ],
        explain: 'Domestic producers and the government gain; consumers lose more than they gain, so there is a deadweight loss.' },
      { stem: 'A group of countries removes trade barriers among themselves and adopts a common tariff on outsiders, but labour cannot move freely. This is a:',
        options: [
          { text: 'customs union', correct: true },
          { text: 'free trade area', tag: 'misread', why: 'A free trade area has no common external tariff.' },
          { text: 'common market', tag: 'misread', why: 'A common market also allows free movement of labour and capital.' }
        ],
        explain: 'Free trade inside plus a common external tariff is a customs union.' },
      { stem: 'Who receives the extra profit created by an import quota, as opposed to a tariff?',
        options: [
          { text: 'The holders of import licences', correct: true },
          { text: 'The government, as tax revenue', tag: 'formula', why: 'That happens with a tariff. Under a quota the gain goes to whoever is allowed to import.' },
          { text: 'Domestic consumers', tag: 'sign', why: 'Consumers pay higher prices under a quota.' }
        ],
        explain: 'Quota rents go to licence holders unless the government auctions the licences.' }
    ],
    cards: [
      ['Comparative advantage', 'Lower opportunity cost of producing a good; decides who should specialise.'],
      ['Effect of a tariff', 'Higher domestic price; producers and government gain; consumers lose; deadweight loss for the country.'],
      ['Quota vs tariff: who gets the extra', 'Tariff: government revenue. Quota: import licence holders.'],
      ['Customs union', 'Free trade among members plus a common external tariff.'],
      ['Order of trading blocs', 'Free trade area → customs union → common market → economic union → monetary union.']
    ]
  });

  Rd({
    id: 'r1-econ-07',
    walk: { intro: "A country imports more than it exports by ₹50,000 crore.", steps: ["Current account: a deficit of ₹50,000 crore.", "It must be paid for: foreigners buy its bonds, shares or companies, a financial account surplus of about ₹50,000 crore.", "If those inflows stop, the currency comes under pressure.", "With a fixed exchange rate, the central bank must sell reserves, raise rates or limit outflows."] },
    struggle: 'Many players, many exchange-rate regimes, and three balance-of-payments accounts that must add up.',
    flow: 'Money moves across borders to pay for goods (the current account) and to buy assets (the financial account). The FX market is where that money changes currency. How freely a currency floats depends on the regime its country picks, and some countries limit capital flows.',
    ideas: [
      { h: 'The balance of payments always balances',
        p: 'The current account records trade in goods and services, income and transfers. The capital account records small items such as debt forgiveness. The financial account records purchases and sales of assets. A current account deficit is paid for by a financial account surplus (foreigners buying the country’s assets or lending to it).',
        eg: 'A family that spends more than it earns must borrow or sell something. A country with a trade deficit does the same by selling bonds, shares or property to foreigners.',
        trap: 'A current account deficit means the country borrows from or sells assets to the rest of the world.' },
      { h: 'Who trades currencies and why',
        p: 'Banks and dealers make markets; companies buy and sell currency for trade and hedging; investors and funds buy foreign assets; governments and central banks manage reserves or the currency; retail traders and tourists trade small amounts. The market trades in the trillions each day, mostly between banks.',
        eg: 'An Indian software exporter paid in dollars sells them for rupees; an Indian family paying a child’s US tuition buys dollars.',
        trap: 'Most FX trading is financial (investment and hedging), not trade in goods.' },
      { h: 'Exchange-rate regimes from rigid to free',
        p: 'No separate currency (using another country’s, such as the dollar); currency board (fixed by law and fully backed by reserves); fixed peg; target zone; crawling peg (adjusted in small steps); managed float (the central bank steps in at times); free float.',
        eg: 'Hong Kong’s dollar is tied to the US dollar by a currency board; the rupee is a managed float.',
        trap: 'The more rigid the regime, the less freedom the country has to run its own monetary policy if capital flows freely.' },
      { h: 'Capital controls and why countries use them',
        p: 'Capital controls limit money flowing in or out: taxes on foreign purchases, limits on foreign ownership, or bans on moving money abroad. Countries use them to prevent sudden outflows, hot-money surges or a currency crash, at the cost of less investment and efficiency.',
        eg: 'A country in crisis may stop residents moving savings abroad to slow a run on its currency.',
        trap: 'A country can’t have a fixed exchange rate, free capital flows and independent monetary policy all at once; it must give up one.' }
    ],
    case: {
      title: 'A small economy under pressure',
      intro: '<p>A small country runs a current account deficit of 5% of GDP. Foreign investors have been buying its government bonds heavily. Its currency is held in a narrow band around the US dollar. US rates rise sharply, and foreign investors start selling the country’s bonds.</p>',
      qa: [
        { q: 'How has the deficit been paid for until now?', a: '<p>By a <strong>financial account surplus</strong>: foreign purchases of the country’s bonds.</p>' },
        { q: 'What happens to the currency as investors sell the bonds?', a: '<p>They sell the local currency to buy dollars, pushing it down. To hold the band, the central bank must sell dollar reserves and buy its own currency.</p>' },
        { q: 'What are the central bank’s options if reserves run low?', a: '<p>Raise interest rates to attract money back, widen or drop the band and let the currency fall, or impose <strong>capital controls</strong> to slow outflows.</p>' },
        { q: 'Why can’t it keep the band, free capital flows and set rates purely for the local economy?', a: '<p>With free flows and a fixed rate, local rates must follow US rates to stop money leaving. It has to give up one of the three.</p>' }
      ]
    },
    questions: [
      { stem: 'A country running a large current account deficit must have:',
        options: [
          { text: 'a financial account surplus of about the same size', correct: true },
          { text: 'a financial account deficit of about the same size', tag: 'sign', why: 'The deficit is financed by foreigners investing in or lending to the country, which is a financial account surplus.' },
          { text: 'a government budget surplus', tag: 'misread', why: 'The government budget is a separate account; it need not be in surplus.' }
        ],
        explain: 'The accounts sum to zero, so a current account deficit is matched by net inflows on the financial account.' },
      { stem: 'A regime in which the domestic currency is fixed by law and fully backed by foreign reserves is a:',
        options: [
          { text: 'currency board', correct: true },
          { text: 'crawling peg', tag: 'misread', why: 'A crawling peg is adjusted in small steps over time.' },
          { text: 'managed float', tag: 'misread', why: 'A managed float lets the market set the rate with occasional intervention.' }
        ],
        explain: 'A currency board commits by law to exchange at a fixed rate, with reserves behind every unit.' },
      { stem: 'A country wants a fixed exchange rate and free capital flows. It must give up:',
        options: [
          { text: 'independent monetary policy', correct: true },
          { text: 'a current account', tag: 'misread', why: 'Every country has a current account; this is about policy choices.' },
          { text: 'its foreign exchange market', tag: 'misread', why: 'The FX market still exists; the country loses control of its interest rates.' }
        ],
        explain: 'With fixed rates and free flows, domestic interest rates must follow the anchor country’s.' },
      { stem: 'The US dollar per rupee rate moves so that one dollar buys ₹85 instead of ₹83. Measured against the dollar, the rupee has:',
        options: [
          { text: 'depreciated by about 2.35%', correct: true },
          { text: 'appreciated by about 2.41%', tag: 'sign', why: 'More rupees are needed for a dollar, so the rupee is worth less.' },
          { text: 'depreciated by about 2.41%', tag: 'formula', why: 'That is how much the dollar rose against the rupee. The rupee’s fall is 83 ÷ 85 − 1.' }
        ],
        explain: 'A rupee was worth 1/83 of a dollar and is now worth 1/85: 83 ÷ 85 − 1 = −2.35%.' }
    ],
    cards: [
      ['Current account deficit is financed by…', 'A financial account surplus: foreigners buying the country’s assets or lending to it.'],
      ['Currency board', 'Fixed rate set by law, fully backed by foreign reserves.'],
      ['The impossible trinity', 'A country can’t have a fixed exchange rate, free capital flows and independent monetary policy together.'],
      ['Main reasons for capital controls', 'To prevent sudden outflows, hot-money surges or a currency crash.'],
      ['Main FX market participants', 'Dealers and banks, companies, investors and funds, governments and central banks, retail traders.']
    ]
  });
})();
