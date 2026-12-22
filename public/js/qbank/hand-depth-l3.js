/* Hand-written Level III single questions that add depth where topics had few genuinely different questions.
   All original. Mostly concept and judgement questions; every numeric answer is worked again a second way in
   tests/checks/hand-depth.mjs. Mistake tags: 'input', 'formula', 'sign', 'misread'. */
(function () {
  'use strict';
  const QB = window.QB;
  if (!QB || !QB.addQuestion) return;
  const T = id => (window.TOPICS || []).find(t => t.id === id) || {};
  const Q = (topic, n, diff, stem, right, w1, w2, explain) => {
    const t = T(topic);
    QB.addQuestion({ id: 'h-d3-' + topic.replace(/^l3-/, '') + '-' + n, level: 3, subject: t.subject, topic, difficulty: diff, stem,
      options: [{ text: right, correct: true }, { text: w1[0], tag: w1[1], why: w1[2] }, { text: w2[0], tag: w2[1], why: w2[2] }], explain });
  };

  /* ---------- written (constructed-response) answers ---------- */
  Q('l3-constructed-response', 1, 1, 'A question says: “Determine which portfolio is most appropriate and justify your answer with two reasons.” A full-marks answer most likely:',
    'Names the portfolio and gives two reasons, each tied to a fact in the case',
    ['Explains the theory of asset allocation at length first', 'misread', 'Graders look for the decision and case-specific reasons, not general theory.'],
    ['Names the portfolio only, because the reasons are obvious', 'formula', '“Justify” means the reasons earn the marks.'],
    'Command words tell you what earns marks. “Justify” needs reasons linked to the client’s facts, such as a stated return need or a liquidity date.');
  Q('l3-constructed-response', 2, 1, 'For a calculation in a written answer, the best approach is to:',
    'Show the formula, the inputs and the result, because method can earn marks even if the final number slips',
    ['Write only the final number, to save time', 'formula', 'A wrong final number with no working earns nothing.'],
    ['Describe the method in words and skip the numbers', 'misread', 'The question asks for a number; the working supports it.'],
    'Graders give partial credit for correct steps. Clear working also lets them follow an error carried forward.');
  Q('l3-constructed-response', 3, 2, 'A question asks you to “state one weakness” of a proposed strategy. The best answer is:',
    'One short, specific weakness that applies to this client',
    ['Three weaknesses, in case the first is wrong', 'formula', 'Graders mark only as many points as asked for, usually the first ones.'],
    ['A long paragraph on the strategy’s pros and cons', 'misread', '“State” asks for a brief answer, not a discussion.'],
    'Answer exactly what is asked. Extra points rarely earn more and can cost time you need later.');
  Q('l3-constructed-response', 4, 1, 'Running short of time on a written question, the best approach is most likely to:',
    'Write short bullet points that cover every part, because graders look for the key ideas',
    ['Finish the first part in full sentences and leave the rest', 'formula', 'Unanswered parts score zero; brief answers to each part can score.'],
    ['Copy the question back before answering', 'misread', 'Restating the question earns no marks.'],
    'Full sentences aren’t needed. Clear, specific bullet points that answer each part are graded the same.');

  /* ---------- behavioural finance ---------- */
  Q('l3-behavioural', 1, 1, 'A client keeps selling shares that have risen and holding on to shares that have fallen, hoping they recover. This is most likely:',
    'The disposition effect, which comes from loss aversion',
    ['Overconfidence', 'misread', 'Overconfidence shows as trading too much or under-diversifying, not this pattern.'],
    ['Anchoring', 'misread', 'Anchoring is sticking to a first number; here the pattern is avoiding the pain of locking in losses.'],
    'Loss aversion makes realising a loss feel worse than an equal gain feels good, so losers are held and winners sold too early.');
  Q('l3-behavioural', 2, 2, 'An analyst sets a target price, then barely changes it when strong new results come out. This is most likely:',
    'Anchoring and adjustment bias',
    ['Hindsight bias', 'misread', 'Hindsight bias is believing past events were predictable.'],
    ['Regret aversion', 'misread', 'Regret aversion is avoiding decisions that might be regretted; this is under-reacting to new data.'],
    'An anchored analyst adjusts too little from the first estimate. Rebuilding the estimate from scratch helps.');
  Q('l3-behavioural', 3, 2, 'An adviser is more likely to adapt to a client’s bias than try to correct it when:',
    'The bias is emotional and the client’s wealth is high relative to their needs',
    ['The bias is cognitive and the client’s wealth is low', 'sign', 'Cognitive biases are easier to correct, and low wealth leaves little room for bias-driven risk.'],
    ['Any bias is present, because clients should never be challenged', 'misread', 'Advisers should moderate biases that put the client’s goals at risk.'],
    'Cognitive errors come from faulty reasoning and can be corrected with information. Emotional biases are harder to change, and a wealthy client can afford some adaptation.');
  Q('l3-behavioural', 4, 2, 'A client wants a safe pot for school fees and a separate “fun money” pot for speculative shares. Goals-based advice most likely:',
    'Uses this mental accounting to build layered portfolios, each matched to a goal',
    ['Ignores it, because only the total portfolio matters', 'formula', 'Goals-based investing works with the client’s mental accounts.'],
    ['Merges the pots into one moderate portfolio', 'misread', 'That may be efficient on paper but ignores how the client thinks about the money.'],
    'Mental accounting isn’t fully rational, but a layered structure makes the plan easier for the client to stick with.');

  /* ---------- liability-driven investing and immunisation ---------- */
  Q('l3-immunisation', 1, 2, 'To immunise a single liability, a bond portfolio’s Macaulay duration should match the horizon, and its convexity should be:',
    'As low as possible, to limit structural risk from non-parallel yield moves',
    ['As high as possible', 'sign', 'For a single liability, extra convexity means more dispersion of cash flows and more risk from twists.'],
    ['Irrelevant once duration is matched', 'formula', 'Convexity still matters for non-parallel shifts.'],
    'A portfolio clustered around the liability date (like a zero) has the least dispersion and so the least structural risk.');
  Q('l3-immunisation', 2, 2, 'To immunise several liabilities, the asset portfolio should match the liabilities’ money duration and have:',
    'Convexity greater than that of the liabilities',
    ['Convexity lower than that of the liabilities', 'sign', 'Assets need slightly more convexity so they keep pace with liabilities as rates move.'],
    ['Exactly the same cash flows as the liabilities', 'formula', 'That would be cash flow matching, a different approach.'],
    'Matching money duration and having slightly higher (but not much higher) convexity keeps assets covering liabilities for parallel moves.');
  Q('l3-immunisation', 3, 1, 'An immunised portfolio needs rebalancing over time mainly because:',
    'Its duration drifts away from the liability’s horizon as time passes and yields move',
    ['Coupons stop being paid', 'misread', 'Coupons keep coming; they are part of what changes duration.'],
    ['Immunisation only works for one day', 'formula', 'It holds for small parallel moves but needs keeping on track.'],
    'Duration and the remaining horizon don’t fall at the same pace, so periodic rebalancing keeps them aligned.');
  Q('l3-immunisation', 4, 3, 'Under contingent immunisation, the manager:',
    'Manages actively while the surplus stays above a floor, then switches to immunisation if it falls to that floor',
    ['Immunises first, then manages actively once the surplus is used up', 'sign', 'It’s the other way round: active first, immunise if the cushion runs out.'],
    ['Never manages actively', 'formula', 'The point is to allow active management while protecting a minimum.'],
    'The cushion between the portfolio value and the value needed to immunise is what pays for active risk.');

  /* ---------- option strategies ---------- */
  Q('l3-option-strategies', 1, 1, 'Writing a covered call (long shares, short call) is most suited to an investor who expects:',
    'Flat or slightly rising prices and wants extra income',
    ['A large rise in prices', 'sign', 'The short call caps gains above the strike.'],
    ['A large fall in prices', 'formula', 'The premium only softens a fall; it doesn’t protect against it.'],
    'The call premium adds income in a quiet market, at the cost of giving up gains above the strike.');
  Q('l3-option-strategies', 2, 2, 'Compared with a protective put alone, adding a short call to make a collar mainly:',
    'Lowers the cost of downside protection by giving up gains above the call strike',
    ['Removes all downside risk at no cost', 'formula', 'Some loss down to the put strike remains, and the upside is given up.'],
    ['Adds more upside', 'sign', 'The short call caps upside.'],
    'The call premium pays for some or all of the put. A zero-cost collar sets the strikes so the two premiums match.');
  Q('l3-option-strategies', 3, 2, 'An investor buys a call and a put with the same strike and expiry. This strategy profits most if:',
    'The share moves sharply in either direction',
    ['The share price stays near the strike', 'sign', 'A long straddle loses both premiums if nothing moves.'],
    ['Volatility falls', 'sign', 'Lower volatility hurts a long straddle.'],
    'A long straddle is a bet on volatility, not direction. It needs a move bigger than the two premiums combined.');
  Q('l3-option-strategies', 4, 2, 'An investor buys a share at 100 and sells a call with a strike of 110 for 3. The maximum profit at expiry is closest to:',
    '13',
    ['10', 'input', 'That leaves out the 3 premium received.'],
    ['3', 'formula', 'That is only the premium; the share can also gain up to the strike.'],
    'Above 110 the share is called away. Profit = (110 − 100) + 3 = 13. Breakeven is 100 − 3 = 97.');

  /* ---------- private debt ---------- */
  Q('l3-private-debt', 1, 1, 'Direct lending funds mostly make:',
    'Senior secured, floating-rate loans to mid-sized companies',
    ['Unsecured fixed-rate loans to large listed companies', 'misread', 'Large listed companies usually borrow in public bond markets.'],
    ['Equity investments in start-ups', 'misread', 'That is venture capital.'],
    'Direct lenders step in where banks lend less, usually at the top of the capital structure, with floating rates.');
  Q('l3-private-debt', 2, 2, 'Compared with senior direct loans, mezzanine debt typically:',
    'Ranks below senior debt and offers higher returns, often with warrants or other equity upside',
    ['Ranks above senior debt', 'sign', 'Mezzanine sits between senior debt and equity.'],
    ['Carries less risk and a lower return', 'sign', 'Being subordinated means more risk, which needs more return.'],
    'Mezzanine fills the gap between what senior lenders will lend and the equity, and is paid for that extra risk.');
  Q('l3-private-debt', 3, 2, 'A distressed debt investor buys a struggling company’s loans at a deep discount, aiming to take ownership in a restructuring. This is called:',
    'A loan-to-own strategy',
    ['Direct lending', 'misread', 'Direct lending makes new loans to healthy borrowers.'],
    ['Venture debt', 'misread', 'Venture debt lends to young, venture-backed companies.'],
    'Distressed investors can turn cheap debt into control when the debt is converted into equity in a restructuring.');
  Q('l3-private-debt', 4, 2, 'Compared with fixed-rate bonds, floating-rate private loans mainly reduce:',
    'Interest rate (duration) risk, not credit risk',
    ['Credit risk', 'formula', 'A floating coupon doesn’t make the borrower more likely to pay.'],
    ['Liquidity risk', 'misread', 'Private loans are usually less liquid than bonds.'],
    'Coupons reset with market rates, so prices move little with rates. Default risk and illiquidity remain.');

  /* ---------- real assets ---------- */
  Q('l3-real-assets', 1, 1, 'Investors often add timberland, farmland and infrastructure to a portfolio mainly for:',
    'Some protection against inflation and diversification from shares and bonds',
    ['Daily liquidity', 'misread', 'These assets are usually illiquid.'],
    ['Guaranteed returns', 'misread', 'Their returns vary with prices, weather and regulation.'],
    'Many real assets have income or values linked to prices in the economy, and their returns move differently from listed markets.');
  Q('l3-real-assets', 2, 2, 'Compared with greenfield infrastructure, brownfield infrastructure investments are most likely:',
    'Lower risk, because the assets already exist and produce cash flows',
    ['Higher risk, because they need building', 'sign', 'That describes greenfield projects.'],
    ['Identical in risk', 'formula', 'Construction and demand risk make greenfield riskier.'],
    'Brownfield assets, such as an operating toll road, have a track record; greenfield ones must still be built and filled with users.');
  Q('l3-real-assets', 3, 2, 'One feature that sets timberland apart from many other real assets is that:',
    'Trees keep growing, so owners can delay harvesting when timber prices are low',
    ['It pays a fixed coupon', 'misread', 'Timber income depends on harvests and prices.'],
    ['It has no exposure to timber prices', 'misread', 'Timber prices are a main source of return.'],
    'Timberland returns come from biological growth, timber prices and land values, and the option to wait adds flexibility.');
  Q('l3-real-assets', 4, 1, 'Core real estate strategies typically:',
    'Own fully let, high-quality buildings with low leverage, for steady income',
    ['Develop new buildings with high leverage', 'misread', 'That is an opportunistic strategy.'],
    ['Buy run-down buildings to refurbish', 'misread', 'That is value-add.'],
    'Core is the low-risk end of real estate: income-led returns, stable tenants and little debt.');

  /* ---------- investment policy statement ---------- */
  Q('l3-ips', 1, 2, 'A client’s ability to take risk is above average but their willingness is below average. The overall risk tolerance in the IPS is most likely:',
    'Below average, reflecting the lower willingness, while the adviser explains what that costs',
    ['Above average, because ability matters more', 'formula', 'When willingness is lower, the adviser usually respects it and educates rather than overrides.'],
    ['Average, by splitting the difference', 'formula', 'Risk tolerance isn’t averaged; the binding factor usually sets it.'],
    'Advisers can try to educate a client whose willingness is lower than their ability, but shouldn’t push risk the client won’t accept.');
  Q('l3-ips', 2, 1, 'A client plans to buy a house in 18 months with money from the portfolio. In the IPS this is mainly:',
    'A liquidity requirement, which also shortens part of the time horizon',
    ['A return objective', 'formula', 'It sets when cash is needed, not how much return is needed.'],
    ['A legal constraint', 'misread', 'There is no legal rule involved.'],
    'Known near-term spending must be held in liquid, low-risk assets so it’s there when needed.');
  Q('l3-ips', 3, 1, 'A client asks that the portfolio hold no tobacco or weapons makers. In the IPS this goes under:',
    'Unique circumstances',
    ['Legal and regulatory factors', 'misread', 'These exclusions are the client’s choice, not a legal rule.'],
    ['Liquidity', 'misread', 'Exclusions don’t affect when cash is needed.'],
    'Personal preferences such as ethical exclusions are recorded as unique circumstances and limit what can be bought.');

  /* ---------- capital market expectations ---------- */
  Q('l3-cme', 1, 3, 'Using the Grinold–Kroner model: dividend yield 2.0%, share count falling 1.0% a year through buybacks, inflation 2.5%, real earnings growth 2.0%, and the P/E expected to fall 0.5% a year. The expected equity return is closest to:',
    '7.0%',
    ['5.0%', 'sign', 'A falling share count adds to return per share, so the buyback effect is +1.0%, not −1.0%.'],
    ['7.5%', 'input', 'That leaves out the expected fall in the P/E.'],
    'Return = 2.0% + 1.0% + 2.5% + 2.0% − 0.5% = 7.0%. The model adds income, nominal earnings growth and repricing.');
  Q('l3-cme', 2, 1, 'Under the Taylor rule, a central bank’s policy rate should be set higher when:',
    'Inflation is above target or output is above potential',
    ['Inflation is below target', 'sign', 'Low inflation calls for a lower rate.'],
    ['The currency is strong', 'misread', 'The basic Taylor rule uses inflation and the output gap only.'],
    'Taylor rule: neutral rate + 0.5 × (inflation − target) + 0.5 × output gap, plus current inflation for the nominal rate.');
  Q('l3-cme', 3, 2, 'Under the Singer–Terhaar approach, as a market becomes less integrated with world markets, its equity risk premium is most likely:',
    'Higher, because more weight goes on the segmented estimate, which prices the market’s total risk',
    ['Lower, because local investors bear less global risk', 'sign', 'A segmented market prices its own total risk, which gives a higher premium.'],
    ['Unchanged, because integration doesn’t affect risk premiums', 'formula', 'The degree of integration sets the blend of the two estimates.'],
    'The integrated premium uses correlation with the global market; the segmented one uses the market’s own volatility. More segmentation means a higher blend.');

  /* ---------- asset allocation ---------- */
  Q('l3-asset-allocation', 1, 2, 'Surplus optimisation differs from ordinary mean-variance optimisation because it:',
    'Optimises the return and risk of assets minus liabilities',
    ['Ignores risk', 'misread', 'It still trades off return against risk, but of the surplus.'],
    ['Only works for individuals', 'misread', 'It is mainly used by pension plans and other liability-driven investors.'],
    'Assets that move with the liabilities, such as long bonds for a pension, look less risky when measured against the surplus.');
  Q('l3-asset-allocation', 2, 2, 'A risk parity allocation sets weights so that:',
    'Each asset class contributes the same amount of risk to the portfolio',
    ['Each asset class has the same weight', 'formula', 'That is equal weighting; risk parity equalises risk contributions.'],
    ['The portfolio has the highest expected return', 'formula', 'Risk parity uses risk estimates only, not expected returns.'],
    'Because bonds are less volatile than shares, risk parity holds more bonds, often with leverage to reach a return target.');
  Q('l3-asset-allocation', 3, 3, 'Which of these calls for a wider rebalancing corridor around an asset class’s target weight?',
    'Higher transaction costs to trade it',
    ['Higher volatility of the asset class', 'sign', 'More volatile assets drift further, faster, so tighter corridors are used.'],
    ['Lower correlation with the rest of the portfolio', 'sign', 'Lower correlation means drift changes portfolio risk more, so corridors are tighter.'],
    'Wider corridors suit costly-to-trade assets, a more risk-tolerant investor and assets that move with the rest of the portfolio.');

  /* ---------- taxes and concentrated positions ---------- */
  Q('l3-taxes-concentrated', 1, 1, 'Tax-loss harvesting mainly helps an investor by:',
    'Realising losses to offset taxable gains now, deferring tax',
    ['Turning losses into gains', 'misread', 'The losses are real; harvesting only uses them for tax.'],
    ['Avoiding tax on the position for ever', 'formula', 'The lower cost basis usually means more tax later; the gain is deferral.'],
    'Selling a loser and buying a similar asset keeps market exposure while booking a loss that reduces this year’s tax.');
  Q('l3-taxes-concentrated', 2, 2, 'A founder with a large, low-basis stake wants to diversify without selling. An exchange fund lets the founder:',
    'Swap the shares into a pooled, diversified fund, deferring the tax on the gain',
    ['Sell the shares with no tax ever due', 'formula', 'Tax is deferred, not removed.'],
    ['Keep full control over the original company', 'misread', 'The shares go into the pool.'],
    'Exchange funds pool concentrated holdings from several investors, giving each a diversified stake without a taxable sale.');
  Q('l3-taxes-concentrated', 3, 2, 'An investment earns 7% a year before tax, and all returns are taxed each year at 30%. The after-tax return is closest to:',
    '4.9%',
    ['2.1%', 'formula', 'That is the tax paid, not the return kept.'],
    ['7.0%', 'input', 'That ignores the tax.'],
    'After-tax return = 7% × (1 − 0.30) = 4.9% a year when returns are taxed every year.');

  /* ---------- equity portfolio management ---------- */
  Q('l3-equity-strategies', 1, 2, 'Full replication of an index is most practical when the index:',
    'Has a moderate number of liquid shares',
    ['Has thousands of illiquid small companies', 'formula', 'Sampling or optimisation suits large, illiquid indexes.'],
    ['Changes its members every day', 'misread', 'Frequent changes make any approach costly.'],
    'Holding every share in its index weight tracks closely but becomes costly when many holdings are tiny or hard to trade.');
  Q('l3-equity-strategies', 2, 1, 'A fund weights shares by a rule such as dividends paid, rather than by market value. This is best described as:',
    'A rules-based factor (smart beta) strategy',
    ['A cap-weighted index fund', 'formula', 'Cap-weighted funds weight by market value.'],
    ['A discretionary stock-picking fund', 'misread', 'The weights follow a fixed rule, not a manager’s view on each share.'],
    'Smart beta tilts towards factors such as value, size or dividend yield through a transparent rule.');
  Q('l3-equity-strategies', 3, 2, 'A market-neutral long/short equity fund aims for:',
    'A beta near zero, so returns come mainly from stock selection',
    ['A beta near one, to track the market', 'formula', 'Market neutral means removing market exposure.'],
    ['Higher returns than the market in every year', 'misread', 'It aims for returns that don’t depend on the market, not to beat it every year.'],
    'Matching long and short exposure removes most market risk, leaving the spread between winners and losers.');

  /* ---------- credit strategies ---------- */
  Q('l3-credit-strategies', 1, 2, 'A corporate bond portfolio has a spread duration of 5. Credit spreads widen by 40 basis points. The approximate price change from the spread move is:',
    '−2.0%',
    ['−20%', 'input', '40 basis points is 0.40%, not 4%.'],
    ['+2.0%', 'sign', 'Wider spreads mean lower prices.'],
    'Price change ≈ −spread duration × change in spread = −5 × 0.0040 = −2.0%.');
  Q('l3-credit-strategies', 2, 1, 'Compared with investment-grade bonds, high-yield bond returns depend more on:',
    'Changes in credit spreads and expected defaults',
    ['Changes in government bond yields', 'sign', 'Investment-grade bonds are more sensitive to government yields.'],
    ['Changes in currency rates', 'misread', 'Currency is a separate exposure.'],
    'High-yield spreads are wide and move a lot with the economy, so credit is the main driver of their returns.');
  Q('l3-credit-strategies', 3, 2, 'A manager wants to cut credit exposure quickly without selling bonds. A practical way is to:',
    'Buy protection on a credit default swap index',
    ['Sell protection on a CDS index', 'sign', 'Selling protection adds credit exposure.'],
    ['Buy government bond futures', 'formula', 'That changes interest rate exposure, not credit exposure.'],
    'CDS indexes are liquid; buying protection offsets losses if spreads widen across the market.');

  /* ---------- buyouts ---------- */
  Q('l3-buyouts', 1, 2, 'The equity return in a leveraged buyout mainly comes from:',
    'Earnings growth, a higher exit multiple and paying down debt',
    ['Dividends paid by the target only', 'misread', 'Dividends may help, but most value comes at exit.'],
    ['Lower taxes on the purchase price', 'misread', 'Interest tax shields help, but they are not the main source.'],
    'Value creation in a buyout comes from better operations, multiple expansion and deleveraging, which moves value from lenders to the owners.');
  Q('l3-buyouts', 2, 1, 'High leverage in a buyout most likely:',
    'Magnifies both the equity returns and the risk of losing the equity',
    ['Reduces the equity risk', 'sign', 'More debt makes the equity more sensitive to the business’s results.'],
    ['Has no effect on equity returns', 'formula', 'Debt magnifies changes in enterprise value for the equity holders.'],
    'With a thin slice of equity, a small change in company value is a large percentage change for the owners.');
  Q('l3-buyouts', 3, 1, 'A private equity fund sells a portfolio company to another private equity fund. This exit is called:',
    'A secondary buyout',
    ['An initial public offering', 'misread', 'An IPO lists the company on a stock exchange.'],
    ['A trade sale', 'misread', 'A trade sale is to a strategic buyer such as a competitor.'],
    'Main exits are trade sales, IPOs, secondary buyouts, recapitalisations and, in failures, write-offs.');

  /* ---------- currency management ---------- */
  Q('l3-currency-management', 1, 2, 'An active currency manager expects a foreign currency to rise by more than the forward premium implies. The manager is most likely to:',
    'Hedge less than usual, keeping more of the currency exposure',
    ['Hedge more than usual', 'sign', 'Hedging locks in the forward rate and gives up the expected gain.'],
    ['Hedge exactly as usual', 'formula', 'An active view should move the hedge ratio.'],
    'Under-hedging keeps exposure to a currency the manager expects to beat the forward rate.');

  /* ---------- performance attribution ---------- */
  Q('l3-attribution', 1, 1, 'A manager overweights a sector whose benchmark return beat the total benchmark return. In a Brinson attribution this gives a positive:',
    'Allocation effect',
    ['Selection effect', 'misread', 'Selection measures picking better shares within the sector.'],
    ['Currency effect', 'misread', 'No currency decision is described.'],
    'Allocation effect = (portfolio weight − benchmark weight) × (sector benchmark return − total benchmark return).');

  /* ---------- trading costs ---------- */
  Q('l3-trading-costs', 1, 2, 'In implementation shortfall, the cost of the part of an order that was never filled is the:',
    'Opportunity cost',
    ['Delay cost', 'misread', 'Delay cost is the price move between deciding and placing the order.'],
    ['Execution cost', 'misread', 'Execution cost is on the shares that were traded.'],
    'Implementation shortfall splits into delay, execution and opportunity costs, plus fees, against the price when the decision was made.');
  Q('l3-trading-costs', 2, 2, 'A large order must be completed today, and the trader fears prices will move away. The most suitable algorithm is most likely:',
    'An implementation shortfall (arrival price) algorithm that trades faster early on',
    ['A VWAP schedule spread evenly across the day', 'formula', 'VWAP suits low-urgency orders; this one has high urgency.'],
    ['Waiting until tomorrow’s open', 'misread', 'The order must be done today.'],
    'Urgent orders face more risk from waiting, so the algorithm front-loads trading to reduce that risk.');

  /* ---------- private market structures ---------- */
  Q('l3-private-structures', 1, 2, 'During a private equity fund’s investment period, the management fee is usually charged on:',
    'Committed capital, whether or not it has been drawn yet',
    ['Net asset value only', 'formula', 'Fees on NAV are more usual later in the fund’s life, if at all; early on the base is commitments.'],
    ['Realised profits', 'misread', 'A share of profits is carried interest, a separate fee.'],
    'Charging on commitments gives the manager steady income while it finds deals. After the investment period, the base often steps down to invested capital.');
})();
