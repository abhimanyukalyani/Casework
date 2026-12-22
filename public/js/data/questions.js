/* Exam-style practice, written from scratch. Each wrong option carries the mistake it most likely comes from:
   input = wrong input or number, formula = wrong formula or step, sign = wrong sign or direction, misread = misread the case. */
window.MISTAKES = {
  input: 'Wrong input',
  formula: 'Wrong formula or step',
  sign: 'Wrong sign or direction',
  misread: 'Misread the case'
};
window.QUESTIONS = [
/* Bond pricing, duration and convexity (Level I) */
{ id: 'q-bd-1', topic: 'l1-bond-duration',
  stem: 'A bond has a modified duration of 5.2 and a convexity of 40. Its yield falls by 0.50 percentage points. The estimated percentage price change is closest to:',
  options: [
    { text: '+2.65%', correct: true },
    { text: '+2.60%', tag: 'formula', why: 'This leaves out the convexity adjustment, ½ × 40 × 0.005² = +0.05%.' },
    { text: '−2.65%', tag: 'sign', why: 'Yields fell, so the price rises. The duration term is −5.2 × (−0.005) = +2.60%.' }
  ],
  explain: '−5.2 × (−0.005) = +2.60%, plus ½ × 40 × (0.005)² = +0.05%. Total +2.65%. The convexity term is positive whichever way yields move.' },
{ id: 'q-bd-2', topic: 'l1-bond-duration',
  stem: 'A 3-year bond pays a 4% coupon once a year and has a yield to maturity of 5%. Its price per 100 of face value is closest to:',
  options: [
    { text: '97.28', correct: true },
    { text: '97.25', tag: 'misread', why: 'This treats the coupon as paid twice a year. The case says once a year.' },
    { text: '100.00', tag: 'input', why: 'This discounts at the 4% coupon rate. Discount at the 5% yield.' }
  ],
  explain: '4 ÷ 1.05 + 4 ÷ 1.05² + 104 ÷ 1.05³ = 3.810 + 3.628 + 89.839 = 97.28. The coupon is below the yield, so the bond trades at a discount.' },
{ id: 'q-bd-3', topic: 'l1-bond-duration',
  stem: 'Two 10-year bonds have the same yield. Bond A pays a 2% coupon and Bond B pays an 8% coupon. Which has the higher duration?',
  options: [
    { text: 'Bond A, the 2% coupon bond', correct: true },
    { text: 'Bond B, the 8% coupon bond', tag: 'sign', why: 'Bigger coupons pull value forward in time, which shortens duration.' },
    { text: 'They are equal, because the maturity is the same', tag: 'formula', why: 'Maturity alone sets duration only for zero-coupon bonds.' }
  ],
  explain: 'More of Bond A’s value sits in the final repayment, so its weighted-average time to cash flow is longer.' },

/* Spot, forward and par rates (Level I) */
{ id: 'q-sf-1', topic: 'l1-spot-forward-par',
  stem: 'Annual-pay par yields are 2.00% for 1 year and 3.00% for 2 years. The 2-year spot rate is closest to:',
  options: [
    { text: '3.02%', correct: true },
    { text: '3.00%', tag: 'formula', why: 'A par yield is not a spot rate when the curve slopes. You have to bootstrap.' },
    { text: '4.04%', tag: 'misread', why: 'That is the 1-year rate one year forward, not the 2-year spot rate.' }
  ],
  explain: '3 ÷ 1.02 = 2.941. Then 103 ÷ (1 + z₂)² = 100 − 2.941 = 97.059, so (1 + z₂)² = 1.06121 and z₂ = 3.015%.' },
{ id: 'q-sf-2', topic: 'l1-spot-forward-par',
  stem: 'The 1-year spot rate is 3% and the 2-year spot rate is 4%. The 1-year rate one year from now (1y1y) is closest to:',
  options: [
    { text: '5.01%', correct: true },
    { text: '3.50%', tag: 'formula', why: 'Averaging spot rates does not give a forward rate.' },
    { text: '4.00%', tag: 'misread', why: 'That is the 2-year spot rate itself.' }
  ],
  explain: '1.04² ÷ 1.03 − 1 = 1.0816 ÷ 1.03 − 1 = 5.01%. Investing for two years at 4% must equal 3% for one year then 5.01% for the next.' },
{ id: 'q-sf-3', topic: 'l1-spot-forward-par',
  stem: 'Spot rates are 2.000%, 3.015% and 4.055% for years 1 to 3. A 3-year bond pays a 5% annual coupon. Its price is closest to:',
  options: [
    { text: '102.81', correct: true },
    { text: '102.62', tag: 'formula', why: 'This discounts every cash flow at the 3-year spot rate. Each cash flow takes the spot rate for its own date.' },
    { text: '102.78', tag: 'input', why: 'This discounts at a flat 4%, the 3-year par yield, not the spot rates.' }
  ],
  explain: '5 ÷ 1.02 + 5 ÷ 1.03015² + 105 ÷ 1.04055³ = 4.902 + 4.712 + 93.197 = 102.81. Its yield to maturity, 3.99%, gives the same price.' },

/* Binomial rate tree and callable bond (Level II item set) */
{ id: 'q-rt-1', topic: 'l2-rate-tree-callable', set: 'tree',
  stem: 'Using the tree in the case, the value of the 3-year 5% annual coupon bond without any option is closest to:',
  options: [
    { text: '102.79', correct: true },
    { text: '101.74', tag: 'misread', why: 'That is the callable bond’s value. This question asks for the straight bond.' },
    { text: '105.00', tag: 'formula', why: 'Each node value has to be discounted at that node’s one-year rate.' }
  ],
  explain: 'Backward induction with no caps gives 102.79, the same as pricing with the spot curve the tree was built from.' },
{ id: 'q-rt-2', topic: 'l2-rate-tree-callable', set: 'tree',
  stem: 'The bond is callable at 100 on any coupon date from year 1. Its value is closest to:',
  options: [
    { text: '101.74', correct: true },
    { text: '102.79', tag: 'formula', why: 'This ignores the call. Cap each node at 100 when its value is higher.' },
    { text: '100.00', tag: 'misread', why: 'The call is not exercised at every node, so value today is above 100.' }
  ],
  explain: 'Three nodes are capped at 100: both low-rate nodes in year 2 and the low node in year 1. The call is worth 102.79 − 101.74 = 1.05.' },
{ id: 'q-rt-3', topic: 'l2-rate-tree-callable', set: 'tree',
  stem: 'At the middle year-2 node the one-year rate is 4.9744%. Is the bond called there?',
  options: [
    { text: 'Yes, because 105 ÷ 1.049744 = 100.02 is above 100', correct: true },
    { text: 'No, because the rate is above the 5% coupon', tag: 'formula', why: 'The test is the node value against the call price, and 4.97% is below 5%.' },
    { text: 'No, because the value is almost exactly 100', tag: 'input', why: 'Any value above the call price means the issuer calls, however small the gap.' }
  ],
  explain: 'The issuer calls whenever the bond is worth more than the call price. 100.02 is above 100, so the node is capped at 100.' },
{ id: 'q-rt-4', topic: 'l2-rate-tree-callable', set: 'tree',
  stem: 'Interest rate volatility rises and the tree is rebuilt to the same par curve. What happens to the callable bond’s value?',
  options: [
    { text: 'It falls', correct: true },
    { text: 'It rises', tag: 'sign', why: 'The investor is short the call. A more valuable call means a less valuable callable bond.' },
    { text: 'It stays the same, because the par curve is unchanged', tag: 'formula', why: 'Only the straight bond is unchanged. The option’s value depends on volatility.' }
  ],
  explain: 'With 25% volatility instead of 15%, the straight bond stays at 102.79 but the callable bond falls to about 101.31.' },
/* Immunisation (Level III item set) */
{ id: 'q-im-1', topic: 'l3-immunisation', set: 'okafor',
  stem: 'How much must the trust invest today to immunise the payment?',
  options: [
    { text: '710,681', correct: true },
    { text: '1,000,000', tag: 'misread', why: 'That is the payment in year 7, not its value today.' },
    { text: '650,000', tag: 'formula', why: 'This takes off 5% a year as simple interest. Discount with compounding: 1,000,000 ÷ 1.05⁷.' }
  ],
  explain: '1,000,000 ÷ 1.05⁷ = 1,000,000 ÷ 1.4071 = 710,681. Either portfolio costs this much today.' },
{ id: 'q-im-2', topic: 'l3-immunisation', set: 'okafor',
  stem: 'What share of the barbell goes into the 3-year bond?',
  options: [
    { text: '55.6%', correct: true },
    { text: '44.4%', tag: 'sign', why: 'That is the weight in the 12-year bond. The short bond needs more weight to pull duration down to 7.' },
    { text: '50.0%', tag: 'formula', why: 'An even split gives a duration of 7.5 years, not 7.' }
  ],
  explain: 'Solve w × 3 + (1 − w) × 12 = 7: w = 5 ÷ 9 = 55.6% in the 3-year bond and 44.4% in the 12-year bond.' },
{ id: 'q-im-3', topic: 'l3-immunisation', set: 'okafor',
  stem: 'Straight after buying, all yields rise by 1 percentage point. Which statement about the barbell is most accurate?',
  options: [
    { text: 'It still covers the liability, with a small surplus', correct: true },
    { text: 'It falls short, because its bonds lose value', tag: 'sign', why: 'The liability’s value falls too, and by slightly more, because the barbell has more convexity.' },
    { text: 'Nothing changes, because zero-coupon bonds don’t move with yields', tag: 'formula', why: 'Zero-coupon bonds are the most rate-sensitive for their duration.' }
  ],
  explain: 'With matched duration, a parallel shift moves assets and liability almost equally. The barbell’s higher convexity (68.9 against 50.8) leaves a surplus of about 596.' },
{ id: 'q-im-4', topic: 'l3-immunisation', set: 'okafor',
  stem: 'Instead, the curve steepens around year 7: the 3-year yield falls to 4.2% and the 12-year yield rises to 6.0%, while the 7-year yield stays at 5%. The barbell is now:',
  options: [
    { text: 'About 24,800 short of the liability', correct: true },
    { text: 'Still fully covered, because its duration matches', tag: 'formula', why: 'Duration matching only protects against parallel shifts. A twist moves the two ends differently.' },
    { text: 'Unaffected, because the 7-year yield didn’t move', tag: 'misread', why: 'The barbell holds no 7-year bond. Its 12-year bond loses more than its 3-year bond gains.' }
  ],
  explain: 'The bullet would be exactly covered, since it sits at the pivot. The barbell’s spread of cash flows around the horizon is what exposes it, which is why the third condition is to keep convexity as low as possible.' },
/* Yield curve strategies (Level III item set) */
{ id: 'q-yc-1', topic: 'l3-yield-curve-strategies', set: 'meridian',
  stem: 'If the curve doesn’t change over the year, the bullet’s one-year return is closest to:',
  options: [
    { text: '6.02%', correct: true },
    { text: '4.00%', tag: 'formula', why: 'That is the 5-year yield. It ignores the gain as the bond rolls down to the 4-year point at 3.5%.' },
    { text: '3.50%', tag: 'misread', why: 'That is the 4-year yield the bond is repriced at, not its return.' }
  ],
  explain: 'Buy at 100 ÷ 1.04⁵ = 82.19. A year later it is a 4-year zero at 3.5%: 100 ÷ 1.035⁴ = 87.14. Return 87.14 ÷ 82.19 − 1 = 6.02%.' },
{ id: 'q-yc-2', topic: 'l3-yield-curve-strategies', set: 'meridian',
  stem: 'What share of the barbell goes into the 2-year bond?',
  options: [
    { text: '62.5%', correct: true },
    { text: '37.5%', tag: 'sign', why: 'That is the 10-year weight. The short bond needs more weight to bring duration down to 5.' },
    { text: '50.0%', tag: 'formula', why: 'An even split gives a duration of 6 years, not 5.' }
  ],
  explain: 'Solve w × 2 + (1 − w) × 10 = 5: w = 5 ÷ 8 = 62.5% in the 2-year bond.' },
{ id: 'q-yc-3', topic: 'l3-yield-curve-strategies', set: 'meridian',
  stem: 'Over the year the curve flattens by 50 bp around the 5-year point, with no change in level. Compared with an unchanged curve, which is most accurate?',
  options: [
    { text: 'The barbell gains on the bullet', correct: true },
    { text: 'The bullet gains on the barbell', tag: 'sign', why: 'Flattening lowers long yields, which helps the barbell’s 10-year bond most.' },
    { text: 'Neither gains, because their durations match', tag: 'formula', why: 'Matched duration protects against parallel moves only, not a change in slope.' }
  ],
  explain: 'The bullet’s return falls from 6.02% to 5.62% while the barbell’s rises from 4.09% to 5.23%. The bullet still earns more, but the gap shrinks from 1.93 to 0.39 points.' },
{ id: 'q-yc-4', topic: 'l3-yield-curve-strategies', set: 'meridian',
  stem: 'The manager expects a large parallel move but doesn’t know which way. Which position suits that view better, relative to its unchanged-curve return?',
  options: [
    { text: 'The barbell, because it has more convexity', correct: true },
    { text: 'The bullet, because it has more convexity', tag: 'formula', why: 'Spreading cash flows away from the duration point raises convexity, so the barbell has more.' },
    { text: 'Neither, because both have a duration of 5', tag: 'misread', why: 'Duration sets the first-order effect; convexity decides who does better in a big move.' }
  ],
  explain: 'For a 1-point rise the barbell loses 3.88 points against the bullet’s 4.00, and for a 1-point fall it gains 4.21 against 4.20. Its convexity is about 41 against the bullet’s 28.' },

/* Credit strategies (Level III item set) */
{ id: 'q-cr-1', topic: 'l3-credit-strategies', set: 'halden',
  stem: 'Spreads widen by 0.40 percentage points straight away. The sleeve’s price change from the spread move alone is closest to:',
  options: [
    { text: '−1.6%', correct: true },
    { text: '−2.0%', tag: 'input', why: 'That uses a spread duration of 5. Halden’s sleeve has a spread duration of 4.' },
    { text: '+1.6%', tag: 'sign', why: 'Wider spreads mean higher yields, so prices fall.' }
  ],
  explain: '−4 × 0.40% = −1.6%.' },
{ id: 'q-cr-2', topic: 'l3-credit-strategies', set: 'halden',
  stem: 'Over the year spreads widen by 0.30 percentage points. The sleeve’s excess return over government bonds is closest to:',
  options: [
    { text: '0.7%', correct: true },
    { text: '1.3%', tag: 'formula', why: 'This leaves out the expected credit loss of 1% × 60% = 0.6%.' },
    { text: '2.5%', tag: 'misread', why: 'That is the spread alone, before the widening and the losses.' }
  ],
  explain: '2.50% carry − 4 × 0.30% from widening − 1% × 60% expected loss = 2.50 − 1.20 − 0.60 = 0.70%.' },
{ id: 'q-cr-3', topic: 'l3-credit-strategies', set: 'halden',
  stem: 'Ignoring defaults, how far can spreads widen over the year before the sleeve earns nothing over government bonds?',
  options: [
    { text: 'About 0.63 percentage points', correct: true },
    { text: 'About 2.50 percentage points', tag: 'formula', why: 'Each point of widening costs 4 points of price, so divide the spread by the spread duration.' },
    { text: 'About 10.0 percentage points', tag: 'sign', why: 'This multiplies by the spread duration instead of dividing.' }
  ],
  explain: 'Breakeven widening = spread ÷ spread duration = 2.50% ÷ 4 = 0.625 percentage points.' },
/* Forward pricing and no-arbitrage (Level I) */
{ id: 'q-fw-1', topic: 'l1-forward-pricing',
  stem: 'A share trades at 80 and pays no dividends. The risk-free rate is 5% a year. The no-arbitrage price of a one-year forward is closest to:',
  options: [
    { text: '84.00', correct: true },
    { text: '76.19', tag: 'sign', why: 'This discounts the spot price. A forward carries the spot price forward to delivery: 80 × 1.05.' },
    { text: '80.00', tag: 'formula', why: 'The forward price is not today’s price. Buying the share now and holding it costs a year of interest.' }
  ],
  explain: 'F = S × (1 + r)^T = 80 × 1.05 = 84.00. Anyone can buy the share with borrowed money and deliver it in a year, so the forward cannot sit above or below that cost.' },
{ id: 'q-fw-2', topic: 'l1-forward-pricing',
  stem: 'The no-arbitrage price of a one-year forward is 105, but a dealer quotes 108. To lock in a profit, a trader should:',
  options: [
    { text: 'Borrow to buy the share now and sell the forward at 108', correct: true },
    { text: 'Short the share now and buy the forward at 108', tag: 'sign', why: 'That trade earns money only when the forward is too cheap. Here it is too dear, so you sell it.' },
    { text: 'Do nothing: 108 is the market’s forecast of the share price', tag: 'misread', why: 'A forward price is set by the cost of carry, not by a forecast. A gap from 105 is free money.' }
  ],
  explain: 'Sell what is too dear, buy what is cheap. Buying the share and carrying it to delivery costs 105, and the forward sale delivers it for 108: a riskless 3 per share.' },
{ id: 'q-fw-3', topic: 'l1-forward-pricing',
  stem: 'A share trades at 50. The present value of a dividend it pays before delivery is 2. The risk-free rate is 4% a year. The one-year forward price is closest to:',
  options: [
    { text: '49.92', correct: true },
    { text: '54.08', tag: 'sign', why: 'This adds the dividend. A dividend goes to whoever holds the share, so it lowers the forward price.' },
    { text: '52.00', tag: 'input', why: 'This leaves out the dividend the holder of the share receives.' }
  ],
  explain: 'F = (S − PV of income) × (1 + r)^T = (50 − 2) × 1.04 = 49.92.' },
/* Valuing forwards, futures and swaps mid-life (Level II) */
{ id: 'q-vs-1', topic: 'l2-valuing-forwards-swaps', set: 'pune',
  stem: 'The value of Pune Logistics’ forward contract today, per share, is closest to:',
  options: [
    { text: '+1.53', correct: true },
    { text: '−1.00', tag: 'formula', why: 'This compares the share price with 105 directly. The 105 is paid in six months, so discount it first.' },
    { text: '+4.00', tag: 'input', why: 'This discounts 105 for a full year. Only six months are left.' }
  ],
  explain: 'Value to the long = S now − F₀ ÷ (1 + r)^(time left) = 104 − 105 ÷ 1.05^0.5 = 104 − 102.47 = +1.53.' },
{ id: 'q-vs-2', topic: 'l2-valuing-forwards-swaps', set: 'pune',
  stem: 'The fixed rate on a new 3-year annual swap today is closest to:',
  options: [
    { text: '4.47%', correct: true },
    { text: '4.50%', tag: 'input', why: 'That is the 3-year spot rate. The swap rate comes from all three discount factors.' },
    { text: '4.00%', tag: 'formula', why: 'This averages the spot rates. Use (1 − DF₃) ÷ (DF₁ + DF₂ + DF₃).' }
  ],
  explain: 'Discount factors 0.966184, 0.924556 and 0.876297 sum to 2.767036. Swap rate = (1 − 0.876297) ÷ 2.767036 = 4.4706%.' },
{ id: 'q-vs-3', topic: 'l2-valuing-forwards-swaps', set: 'pune',
  stem: 'The value of the swap to Pune Logistics, which pays fixed, is closest to:',
  options: [
    { text: '+406,900', correct: true },
    { text: '−406,900', tag: 'sign', why: 'Rates have risen above the 3% Pune pays, so the swap is an asset for Pune, not a liability.' },
    { text: '+441,200', tag: 'formula', why: 'This multiplies the rate gap by 3 years without discounting each payment.' }
  ],
  explain: 'Value to the fixed payer = (4.4706% − 3%) × 2.767036 × 10 million = 406,923. Pune pays 3% when a new swap would cost 4.47%.' },
/* Option valuation and hedging (Level II) */
{ id: 'q-ov-1', topic: 'l2-option-valuation', set: 'kaveri',
  stem: 'To make the short call position delta-neutral, the desk should:',
  options: [
    { text: 'Buy 600 shares', correct: true },
    { text: 'Sell 600 shares', tag: 'sign', why: 'Short calls lose when the share rises, so the hedge has to gain when it rises: buy shares.' },
    { text: 'Buy 400 shares', tag: 'formula', why: 'This uses 1 − delta. The hedge is delta × the number of calls.' }
  ],
  explain: '1,000 calls × 0.60 = 600 shares bought. A one-point rise then costs about 600 on the calls and earns 600 on the shares.' },
{ id: 'q-ov-2', topic: 'l2-option-valuation', set: 'kaveri',
  stem: 'The next day the share has risen and the call delta is 0.70. To stay delta-neutral, the desk should:',
  options: [
    { text: 'Buy 100 more shares', correct: true },
    { text: 'Sell 100 shares', tag: 'sign', why: 'A higher delta means the short calls lose faster as the share rises, so the hedge needs more shares, not fewer.' },
    { text: 'Buy 700 more shares', tag: 'formula', why: '700 is the new total. The desk already holds 600, so it buys only the difference.' }
  ],
  explain: 'New hedge 1,000 × 0.70 = 700 shares. The desk holds 600, so it buys 100. Short-call hedgers buy after rises and sell after falls.' },
{ id: 'q-ov-3', topic: 'l2-option-valuation', set: 'kaveri',
  stem: 'The delta of a put with the same strike and expiry as the desk’s calls is closest to:',
  options: [
    { text: '−0.40', correct: true },
    { text: '+0.40', tag: 'sign', why: 'A put gains when the share falls, so its delta is negative.' },
    { text: '−0.60', tag: 'formula', why: 'Put delta is call delta − 1, not minus the call delta.' }
  ],
  explain: 'Put delta = call delta − 1 = 0.60 − 1 = −0.40. It follows from put-call parity: a put is a call, minus a share, plus a bond.' },
{ id: 'q-ov-4', topic: 'l2-option-valuation', set: 'kaveri',
  stem: 'Once the position is delta-neutral, it is most likely to lose money if the share:',
  options: [
    { text: 'Makes a large move in either direction', correct: true },
    { text: 'Rises sharply, but not if it falls sharply', tag: 'misread', why: 'The hedge removes the direction. What remains is short gamma, which hurts on big moves both ways.' },
    { text: 'Stays close to 100', tag: 'sign', why: 'A quiet share is the desk’s best case: the calls lose time value, which the seller keeps.' }
  ],
  explain: 'Short calls are short gamma: delta changes as the share moves, so a hedge set before a big move falls behind. A quiet week earns the time decay instead.' },
/* Free cash flow valuation (Level II) */
{ id: 'q-fc-1', topic: 'l2-fcff-fcfe', set: 'deccan',
  stem: 'Deccan Foods’ free cash flow to the firm per share for the year just ended is closest to:',
  options: [
    { text: '9.00', correct: true },
    { text: '9.50', tag: 'formula', why: 'Interest is added back after tax: 2.00 × (1 − 0.25) = 1.50.' },
    { text: '11.00', tag: 'sign', why: 'Working capital investment uses cash, so it is subtracted, not added.' }
  ],
  explain: 'FCFF = 10.00 + 3.00 + 2.00 × 0.75 − 4.50 − 1.00 = 9.00.' },
{ id: 'q-fc-2', topic: 'l2-fcff-fcfe', set: 'deccan',
  stem: 'Using a two-stage FCFE model, the value of a Deccan Foods share is closest to:',
  options: [
    { text: '196.29', correct: true },
    { text: '188.61', tag: 'input', why: 'This builds the terminal value from year 4’s FCFE. The Gordon model needs year 5’s: 13.99 × 1.05.' },
    { text: '180.30', tag: 'formula', why: 'The terminal value is a year-4 amount, so discount it 4 years, not 5.' }
  ],
  explain: 'FCFE = 9.00 − 1.50 + 0.50 = 8.00. Years 1 to 4: 9.20, 10.58, 12.17, 13.99, worth 34.99 today. Terminal value 13.99 × 1.05 ÷ 0.06 = 244.86, worth 161.30 today. Total 196.29, about 82% of it from the terminal value.' },
{ id: 'q-fc-3', topic: 'l2-fcff-fcfe', set: 'deccan',
  stem: 'Deccan then announces it will borrow heavily to buy back shares, so its leverage will change a lot. The analyst’s best response is to:',
  options: [
    { text: 'Value the firm with FCFF at the WACC, then subtract the debt', correct: true },
    { text: 'Keep the FCFE model, since borrowing does not affect FCFE', tag: 'formula', why: 'Net borrowing is part of FCFE. Big swings in it make FCFE hard to forecast.' },
    { text: 'Switch to the dividend model, since a buyback is like a dividend', tag: 'misread', why: 'Dividends will say little while the balance sheet is being rebuilt.' }
  ],
  explain: 'FCFF does not depend on how the firm is financed, so it is the cleaner choice when leverage is changing. Discount it at the WACC, then subtract the market value of debt to reach equity.' },
/* Residual income (Level II) */
{ id: 'q-ri-1', topic: 'l2-residual-income', set: 'kestrel',
  stem: 'Kestrel’s expected residual income per share next year is closest to:',
  options: [
    { text: '1.00', correct: true },
    { text: '3.00', tag: 'formula', why: 'That is earnings. Residual income takes off the charge for shareholders’ money, 10% × 20.00.' },
    { text: '2.00', tag: 'misread', why: 'That is the equity charge itself. Residual income is what is left after it.' }
  ],
  explain: 'Earnings = 15% × 20.00 = 3.00. Equity charge = 10% × 20.00 = 2.00. Residual income = 1.00.' },
{ id: 'q-ri-2', topic: 'l2-residual-income', set: 'kestrel',
  stem: 'Using a single-stage residual income model, the value of a Kestrel share is closest to:',
  options: [
    { text: '45.00', correct: true },
    { text: '25.00', tag: 'formula', why: 'That is the value of future residual income alone. Add the book value of 20.00.' },
    { text: '30.00', tag: 'input', why: 'This uses zero growth. Residual income grows at retention × ROE = 40% × 15% = 6%.' }
  ],
  explain: 'g = 0.40 × 15% = 6%. Value = 20.00 + 1.00 ÷ (0.10 − 0.06) = 45.00. The Gordon model gives the same: 1.80 ÷ 0.04 = 45.00.' },
{ id: 'q-ri-3', topic: 'l2-residual-income', set: 'kestrel',
  stem: 'The colleague’s plan to use free cash flow to equity is weakest because:',
  options: [
    { text: 'For a lender, borrowing and lending are the business, so its investment and net borrowing are hard to pin down', correct: true },
    { text: 'Kestrel pays dividends, so FCFE cannot be used', tag: 'misread', why: 'Paying dividends does not rule FCFE out. The problem is defining Kestrel’s cash flows.' },
    { text: 'FCFE ignores the return shareholders require', tag: 'formula', why: 'FCFE is discounted at the required return on equity, so it does not ignore it.' }
  ],
  explain: 'For banks and lenders, debt is raw material rather than financing, so capital spending and net borrowing are hard to separate from operations. Residual income, anchored on book value, suits them better.' },
{ id: 'q-ri-4', topic: 'l2-residual-income', set: 'kestrel',
  stem: 'If Kestrel’s return on equity fell to 10% and stayed there, its value per share would be closest to:',
  options: [
    { text: '20.00, its book value', correct: true },
    { text: '45.00, unchanged', tag: 'misread', why: 'The value came from earning more than 10%. That excess is now gone.' },
    { text: 'Zero, since residual income is zero', tag: 'formula', why: 'Zero residual income means no value above book. The book value of 20.00 remains.' }
  ],
  explain: 'With ROE equal to the required return, residual income is zero each year, so value = book value + 0 = 20.00. The price-to-book ratio is 1.' },
/* Multiple regression (Level II) */
{ id: 'q-rg-1', topic: 'l2-regression', set: 'iyer',
  stem: 'At the 5% level, the Breusch-Pagan test on Iyer’s model leads her to:',
  options: [
    { text: 'Reject no heteroskedasticity: 8.00 is above 7.81', correct: true },
    { text: 'Not reject: 8.00 is below 9.49', tag: 'input', why: 'The test has one degree of freedom per independent variable, so 3, not 4. The critical value is 7.81.' },
    { text: 'Reject, which shows the residuals are serially correlated', tag: 'misread', why: 'Breusch-Pagan tests for conditional heteroskedasticity. Serial correlation needs the Breusch-Godfrey test.' }
  ],
  explain: 'BP = n × R² of the squared-residual regression = 40 × 0.20 = 8.00, against a chi-square critical value of 7.81 with 3 degrees of freedom. Reject: there is conditional heteroskedasticity.' },
{ id: 'q-rg-2', topic: 'l2-regression', set: 'iyer',
  stem: 'Given the test result, the most likely effect on Iyer’s regression is that:',
  options: [
    { text: 'The coefficients are unbiased, but the standard errors are unreliable and t-stats likely too high', correct: true },
    { text: 'The coefficients are biased and inconsistent', tag: 'formula', why: 'Conditional heteroskedasticity leaves the coefficient estimates unbiased. It is the standard errors that go wrong.' },
    { text: 'The standard errors are too large, so she will find too few significant slopes', tag: 'sign', why: 'Usually the opposite: standard errors are understated, so too many slopes look significant.' }
  ],
  explain: 'The fix is robust (White-corrected) standard errors. The coefficients themselves do not change.' },
{ id: 'q-rg-3', topic: 'l2-regression', set: 'iyer',
  stem: 'The variance inflation factor for Iyer’s second independent variable is closest to:',
  options: [
    { text: '10.0', correct: true },
    { text: '1.11', tag: 'formula', why: 'This is 1 ÷ R². The VIF is 1 ÷ (1 − R²).' },
    { text: '0.10', tag: 'input', why: 'That is 1 − R², the part of the variable the others do not explain. Take its reciprocal.' }
  ],
  explain: 'VIF = 1 ÷ (1 − 0.90) = 10. A VIF above 5 calls for a closer look, and above 10 points to serious multicollinearity.' },
{ id: 'q-rg-4', topic: 'l2-regression', set: 'iyer',
  stem: 'The adjusted R² of Iyer’s regression is closest to:',
  options: [
    { text: '0.567', correct: true },
    { text: '0.600', tag: 'formula', why: 'That is the unadjusted R². Adjusted R² charges for each independent variable.' },
    { text: '0.578', tag: 'input', why: 'This divides by n − k = 37. Use n − k − 1 = 36.' }
  ],
  explain: 'Adjusted R² = 1 − (1 − 0.60) × (40 − 1) ÷ (40 − 3 − 1) = 1 − 0.40 × 39 ÷ 36 = 0.567.' },
/* Currency translation (Level II) */
{ id: 'q-fx-1', topic: 'l2-fx-translation', set: 'lisbon',
  stem: 'If Lisbon’s functional currency is the euro, the translation adjustment for the year is closest to:',
  options: [
    { text: '−30.90, in other comprehensive income', correct: true },
    { text: '+20.40, in net income', tag: 'misread', why: 'That is the temporal method, used when the functional currency is the parent’s dollar.' },
    { text: '−24.00, in other comprehensive income', tag: 'formula', why: 'This covers only the opening net assets. The year’s earnings were also translated at 1.14 but now sit at 1.08: 115 × (1.08 − 1.14) = −6.90 more.' }
  ],
  explain: 'Current rate method: exposure is net assets. 200 × (1.08 − 1.20) + 115 × (1.08 − 1.14) = −24.00 − 6.90 = −30.90, booked in other comprehensive income.' },
{ id: 'q-fx-2', topic: 'l2-fx-translation', set: 'lisbon',
  stem: 'If Lisbon’s functional currency is instead the US dollar, the remeasurement result in net income is closest to:',
  options: [
    { text: 'A gain of 20.40', correct: true },
    { text: 'A loss of 20.40', tag: 'sign', why: 'Lisbon owes more euros than it holds. When the euro weakens, that net liability shrinks in dollars, which is a gain.' },
    { text: 'A loss of 30.90', tag: 'misread', why: 'That is the current rate method’s adjustment, which goes to other comprehensive income.' }
  ],
  explain: 'Temporal method: exposure is net monetary assets, −250 at the start, plus a net cash inflow of 160 during the year. −250 × (1.08 − 1.20) + 160 × (1.08 − 1.14) = +30.00 − 9.60 = +20.40.' },
{ id: 'q-fx-3', topic: 'l2-fx-translation', set: 'lisbon',
  stem: 'Under the temporal method, the factory is shown in the year-end balance sheet at a rate of:',
  options: [
    { text: '1.20, the historical rate', correct: true },
    { text: '1.08, the closing rate', tag: 'formula', why: 'Only monetary items, such as cash and debt, use the closing rate under the temporal method.' },
    { text: '1.14, the average rate', tag: 'input', why: 'The average rate is for income and expenses that arose evenly through the year, not for the factory.' }
  ],
  explain: 'Non-monetary items carried at historical cost, and the depreciation on them, use the rate when the asset was bought: 1.20.' },
{ id: 'q-fx-4', topic: 'l2-fx-translation', set: 'lisbon',
  stem: 'Under the current rate method, Lisbon’s net income in dollars is closest to:',
  options: [
    { text: '131.10', correct: true },
    { text: '124.20', tag: 'input', why: 'Income and expenses use the average rate, 1.14, not the closing rate.' },
    { text: '148.80', tag: 'misread', why: 'That is net income under the temporal method, which includes the remeasurement gain.' }
  ],
  explain: '115 × 1.14 = 131.10. Under the current rate method the currency effect stays out of net income.' },
/* Defined benefit pensions (Level II) */
{ id: 'q-pe-1', topic: 'l2-pensions', set: 'godavari',
  stem: 'Godavari’s defined benefit obligation at the end of the year is closest to:',
  options: [
    { text: '1,050', correct: true },
    { text: '1,010', tag: 'sign', why: 'An actuarial loss raises the obligation, so add the 20.' },
    { text: '1,110', tag: 'formula', why: 'Benefits paid settle part of the obligation, so take off the 60.' }
  ],
  explain: '1,000 + service cost 40 + interest cost 5% × 1,000 = 50 − benefits paid 60 + actuarial loss 20 = 1,050.' },
{ id: 'q-pe-2', topic: 'l2-pensions', set: 'godavari',
  stem: 'Under IFRS, the pension cost Godavari reports in profit or loss is closest to:',
  options: [
    { text: '45', correct: true },
    { text: '18', tag: 'misread', why: 'That is the US GAAP figure, built on an expected return on assets.' },
    { text: '40', tag: 'formula', why: 'IFRS adds net interest on the opening deficit: 5% × (1,000 − 900) = 5.' }
  ],
  explain: 'Service cost 40 + net interest 5. The remeasurements (actuarial loss 20, less the 18 by which the actual return beat 5% × 900) go to OCI: a net 2.' },
{ id: 'q-pe-3', topic: 'l2-pensions', set: 'godavari',
  stem: 'Under US GAAP, the pension cost in net income is closest to:',
  options: [
    { text: '18', correct: true },
    { text: '27', tag: 'input', why: 'US GAAP uses the expected return, 8% × 900 = 72, not the actual 63.' },
    { text: '45', tag: 'misread', why: 'That is the IFRS figure.' }
  ],
  explain: '40 + 50 − 72 = 18. The 9 by which the actual return fell short of the expected, and the actuarial loss of 20, go to OCI: 29. The total, 47, is the same as under IFRS.' },
{ id: 'q-pe-4', topic: 'l2-pensions', set: 'godavari',
  stem: 'If Godavari had assumed a US GAAP expected return of 9% instead of 8%, the most likely effect is that:',
  options: [
    { text: 'Reported pension expense falls by 9, and total pension cost is unchanged', correct: true },
    { text: 'Reported pension expense and total pension cost both fall by 9', tag: 'formula', why: 'The assumption only moves cost between net income and OCI. The plan itself has not changed.' },
    { text: 'Nothing changes, since only the actual return matters', tag: 'misread', why: 'That is true of IFRS, which has no expected return. US GAAP net income uses the expected return.' }
  ],
  explain: 'Expected return rises by 1% × 900 = 9, so net income expense drops from 18 to 9 and OCI absorbs the 9. Analysts watch this assumption for flattering earnings.' },
/* Intercorporate investments (Level II) */
{ id: 'q-ic-1', topic: 'l2-intercorporate', set: 'tapti',
  stem: 'Under option A, Narmada’s equity income from Tapti this year is closest to:',
  options: [
    { text: '39', correct: true },
    { text: '45', tag: 'formula', why: 'Narmada paid for its share of the plant’s fair value uplift, so it also takes 30% of the extra depreciation: 30% × 200 ÷ 10 = 6.' },
    { text: '15', tag: 'misread', why: 'That is the dividend Narmada receives. Under the equity method dividends are not income.' }
  ],
  explain: '30% × 150 = 45, less 6 of extra depreciation = 39.' },
{ id: 'q-ic-2', topic: 'l2-intercorporate', set: 'tapti',
  stem: 'Under option A, the investment in Tapti at the end of the year is carried at closest to:',
  options: [
    { text: '354', correct: true },
    { text: '369', tag: 'sign', why: 'Dividends received reduce the investment: they hand back part of it.' },
    { text: '360', tag: 'formula', why: 'This uses 45 of income. Take off the 6 of extra depreciation first.' }
  ],
  explain: '330 + equity income 39 − dividends received 30% × 50 = 15 gives 354.' },
{ id: 'q-ic-3', topic: 'l2-intercorporate', set: 'tapti',
  stem: 'Under option B with the full goodwill method, goodwill is closest to:',
  options: [
    { text: '125', correct: true },
    { text: '100', tag: 'misread', why: 'That is partial goodwill, which covers only Narmada’s 80%.' },
    { text: '25', tag: 'formula', why: 'That is only the goodwill in the non-controlling interest. Full goodwill covers the whole company.' }
  ],
  explain: 'Full goodwill = 900 + NCI fair value 225 − fair value of net assets 1,000 = 125. Partial goodwill would be 900 − 800 = 100.' },
{ id: 'q-ic-4', topic: 'l2-intercorporate', set: 'tapti',
  stem: 'Under option B, the share of this year’s consolidated profit from Tapti that goes to the non-controlling interest is closest to:',
  options: [
    { text: '26', correct: true },
    { text: '30', tag: 'formula', why: 'Consolidated profit from Tapti is after the extra depreciation of 20 on the fair value uplift: 130, not 150.' },
    { text: '104', tag: 'misread', why: 'That is the 80% that belongs to Narmada’s shareholders.' }
  ],
  explain: '(150 − 200 ÷ 10) × 20% = 130 × 20% = 26. Narmada’s shareholders get the other 104.' },
/* Credit analysis and CDS (Level II) */
{ id: 'q-cd-1', topic: 'l2-credit-cds', set: 'hooghly',
  stem: 'The probability that Hooghly’s bond defaults in year 2 is closest to:',
  options: [
    { text: '1.96%', correct: true },
    { text: '2.00%', tag: 'formula', why: 'The 2% hazard rate applies only if the bond survives year 1, which happens with 98% probability: 2% × 98%.' },
    { text: '3.96%', tag: 'misread', why: 'That is the chance of default by the end of year 2. The question asks about year 2 alone.' }
  ],
  explain: 'Probability of default in year 2 = hazard rate × probability of surviving year 1 = 2% × 98% = 1.96%.' },
{ id: 'q-cd-2', topic: 'l2-credit-cds', set: 'hooghly',
  stem: 'The credit valuation adjustment on the bond is closest to:',
  options: [
    { text: '3.56', correct: true },
    { text: '3.77', tag: 'formula', why: 'This adds the expected losses without discounting them to today at the 3% risk-free rate.' },
    { text: '5.93', tag: 'input', why: 'This uses the full exposure. Holders recover 40%, so the loss is 60% of exposure.' }
  ],
  explain: 'Expected losses of 1.306, 1.258 and 1.210 in years 1 to 3, each discounted at 3%, sum to 3.56.' },
{ id: 'q-cd-3', topic: 'l2-credit-cds', set: 'hooghly',
  stem: 'The fair value of the bond is closest to:',
  options: [
    { text: '102.10', correct: true },
    { text: '105.66', tag: 'misread', why: 'That is the value with no default risk. Take off the credit valuation adjustment.' },
    { text: '101.88', tag: 'formula', why: 'This subtracts undiscounted expected losses. The adjustment is their present value, 3.56.' }
  ],
  explain: 'Value without default risk 105.66 − CVA 3.56 = 102.10, a yield of about 4.24%: a credit spread of about 124 bp, close to hazard × loss given default = 120 bp.' },
{ id: 'q-cd-4', topic: 'l2-credit-cds', set: 'hooghly',
  stem: 'For the client’s 10 million of CDS protection, the upfront payment is closest to:',
  options: [
    { text: '108,000, paid by the client as protection buyer', correct: true },
    { text: '108,000, paid to the client by the protection seller', tag: 'sign', why: 'The spread is above the 1% coupon, so the coupon underpays for the risk. The buyer makes up the gap.' },
    { text: '558,000, paid by the client as protection buyer', tag: 'formula', why: 'This uses the whole spread. The upfront covers only the gap between the spread and the 1% coupon.' }
  ],
  explain: '(1.24% − 1.00%) × 4.5 × 10 million = 108,000, paid by the buyer. The CDS price is 100 − 1.08 = 98.92 per 100.' },
/* Exchange rate parity conditions (Level II) */
{ id: 'q-pa-1', topic: 'l2-parity-conditions', set: 'rupee',
  stem: 'The one-year USD/INR forward rate, in rupees per dollar, is closest to:',
  options: [
    { text: '85.39', correct: true },
    { text: '80.67', tag: 'formula', why: 'This puts the rates upside down. The rupee is the price currency, so its rate goes on top: 83 × 1.07 ÷ 1.04.' },
    { text: '85.49', tag: 'input', why: 'This adds the 3% rate gap. Covered interest parity uses the ratio of (1 + rate) in each currency.' }
  ],
  explain: 'F = 83 × 1.07 ÷ 1.04 = 85.39. The dollar trades at a forward premium of about 2.88%, close to the 3% rate gap.' },
{ id: 'q-pa-2', topic: 'l2-parity-conditions', set: 'rupee',
  stem: 'If uncovered interest parity holds, over the next year the rupee is expected to:',
  options: [
    { text: 'Weaken by about 2.9% against the dollar', correct: true },
    { text: 'Strengthen by about 2.9% against the dollar', tag: 'sign', why: 'The higher-rate currency is expected to weaken by about the rate gap, which cancels its extra interest.' },
    { text: 'Stay at 83.00, since interest rates do not predict currencies', tag: 'misread', why: 'That may be true in practice, but the question asks what uncovered interest parity says.' }
  ],
  explain: 'Under uncovered interest parity the expected spot equals the forward, 85.39: the dollar buys about 2.9% more rupees, so the rupee is expected to weaken by about that much.' },
{ id: 'q-pa-3', topic: 'l2-parity-conditions', set: 'rupee',
  stem: 'If the dollar ends the year at 84.00 rupees, the colleague’s carry trade earns closest to, per dollar borrowed:',
  options: [
    { text: '+1.73%', correct: true },
    { text: '+3.00%', tag: 'formula', why: 'This ignores the rupee’s fall from 83 to 84, which costs about 1.2% when converting back.' },
    { text: '−1.19%', tag: 'misread', why: 'That is the currency move alone. The trade also earns 7% and pays 4%.' }
  ],
  explain: '1 dollar buys 83 rupees, which grow to 88.81. At 84 they buy back 1.0573 dollars; repaying 1.04 leaves 0.0173, or +1.73%. The trade wins because the rupee fell less than the 85.39 forward implied.' },
{ id: 'q-pa-4', topic: 'l2-parity-conditions', set: 'rupee',
  stem: 'Using the Fisher relation, the real interest rates in India and the US are closest to:',
  options: [
    { text: 'About 2% in both', correct: true },
    { text: '7% and 4%', tag: 'misread', why: 'Those are the nominal rates. Take out expected inflation.' },
    { text: '12% and 6%', tag: 'sign', why: 'Inflation is subtracted from the nominal rate, not added.' }
  ],
  explain: 'India: 7% − 5% ≈ 2%. US: 4% − 2% ≈ 2% (exactly 1.90% and 1.96% with the ratio form). Equal real rates are what the international Fisher effect expects.' },
/* Ethics in vignettes (Level II) */
{ id: 'q-ev-1', topic: 'l2-ethics-vignettes', set: 'ananya',
  stem: 'By changing her rating after the call from the head of banking, Ananya most likely violates the standard on:',
  options: [
    { text: 'Independence and objectivity', correct: true },
    { text: 'Fair dealing', tag: 'misread', why: 'Fair dealing is about treating clients equally. Here the problem is who shaped her opinion.' },
    { text: 'Material nonpublic information', tag: 'formula', why: 'Nothing in the call was inside information. The issue is pressure on her rating.' }
  ],
  explain: 'She changed the rating because the banking team wanted a deal, with no new analysis. That compromises her independence and objectivity.' },
{ id: 'q-ev-2', topic: 'l2-ethics-vignettes', set: 'ananya',
  stem: 'Telling the hedge fund about the rating change the day before publication:',
  options: [
    { text: 'Breaks the standard on fair dealing', correct: true },
    { text: 'Is acceptable because the fund is Kaveri’s largest client', tag: 'misread', why: 'A client’s size does not earn it an early look at a changed recommendation.' },
    { text: 'Is acceptable as long as the fund does not trade on it', tag: 'formula', why: 'The breach is in giving one client the change first, whatever that client then does.' }
  ],
  explain: 'Changes in recommendations should reach all clients at about the same time. Giving one client a head start is unfair to the rest.' },
{ id: 'q-ev-3', topic: 'l2-ethics-vignettes', set: 'ananya',
  stem: 'How could Ananya correctly describe her CFA Program status?',
  options: [
    { text: 'As a Level II candidate in the CFA Program who has passed Level I', correct: true },
    { text: 'As a Level II charterholder, since she has passed Level I', tag: 'misread', why: 'There is no partial charter. Only those awarded the charter may call themselves charterholders.' },
    { text: 'She may not mention the CFA Program until she holds the charter', tag: 'formula', why: 'Candidates may say they are in the program and which levels they have passed.' }
  ],
  explain: 'She may say she is a candidate in the CFA Program and has passed Level I. She must not imply a partial designation.' },
{ id: 'q-ev-4', topic: 'l2-ethics-vignettes', set: 'ananya',
  stem: 'To deal properly with her Sahyadri shareholding, Ananya should:',
  options: [
    { text: 'Disclose the holding in the report', correct: true },
    { text: 'Sell the shares before the report is published', tag: 'formula', why: 'The standards do not require her to sell. They require readers to know about the conflict.' },
    { text: 'Do nothing, since the shares are in her personal account', tag: 'misread', why: 'Personal holdings are exactly the kind of conflict that could affect her objectivity.' }
  ],
  explain: 'Conflicts that could reasonably be expected to affect her objectivity must be disclosed clearly. Her firm may also limit her trading around the report.' },
/* Cost of capital (Level II) */
{ id: 'q-cc-1', topic: 'l2-cost-of-capital', set: 'satpura',
  stem: 'Vindhya Pipes’ asset beta is closest to:',
  options: [
    { text: '0.80', correct: true },
    { text: '0.71', tag: 'formula', why: 'This ignores tax. Interest is tax-deductible, so debt is weighted by (1 − 25%): divide by 1 + 0.75 × 0.8.' },
    { text: '1.28', tag: 'misread', why: 'That is Vindhya’s equity beta, which includes the risk from its debt.' }
  ],
  explain: 'Asset beta = 1.28 ÷ [1 + (1 − 0.25) × 0.8] = 1.28 ÷ 1.6 = 0.80.' },
{ id: 'q-cc-2', topic: 'l2-cost-of-capital', set: 'satpura',
  stem: 'Satpura Valves’ equity beta is closest to:',
  options: [
    { text: '1.10', correct: true },
    { text: '1.20', tag: 'formula', why: 'This leaves out tax: use 1 + (1 − 0.25) × 0.5, not 1 + 0.5.' },
    { text: '0.80', tag: 'misread', why: 'That is the asset beta. Satpura has debt, so its equity beta is higher.' }
  ],
  explain: '0.80 × [1 + 0.75 × 0.5] = 0.80 × 1.375 = 1.10.' },
{ id: 'q-cc-3', topic: 'l2-cost-of-capital', set: 'satpura',
  stem: 'For the plant abroad, the cost of equity including a country risk premium is closest to:',
  options: [
    { text: '16.9%', correct: true },
    { text: '16.6%', tag: 'formula', why: 'This adds the 3% premium after the beta. The premium joins the equity risk premium, so beta scales it: 1.10 × (6% + 3%).' },
    { text: '13.6%', tag: 'misread', why: 'That is the cost of equity at home, with no country risk premium.' }
  ],
  explain: 'Country risk premium = 2% × 1.5 = 3%. Cost of equity = 7% + 1.10 × (6% + 3%) = 16.9%.' },
{ id: 'q-cc-4', topic: 'l2-cost-of-capital', set: 'satpura',
  stem: 'At home, Satpura’s weighted average cost of capital is closest to:',
  options: [
    { text: '11.32%', correct: true },
    { text: '12.07%', tag: 'input', why: 'This uses the pre-tax cost of debt. Use 9% × (1 − 25%) = 6.75%.' },
    { text: '10.18%', tag: 'formula', why: 'This weights debt and equity equally. With debt-to-equity of 0.5, debt is 1/3 of capital and equity 2/3.' }
  ],
  explain: 'Cost of equity 7% + 1.10 × 6% = 13.6%. WACC = 2/3 × 13.6% + 1/3 × 6.75% = 11.32%.' },
/* Active management (Level II) */
{ id: 'q-am-1', topic: 'l2-active-management', set: 'tungabhadra',
  stem: 'Manager P’s expected information ratio is closest to:',
  options: [
    { text: '0.49', correct: true },
    { text: '2.70', tag: 'formula', why: 'This multiplies by the number of bets. The law uses the square root of breadth: √30 ≈ 5.48.' },
    { text: '0.09', tag: 'misread', why: 'That is the information coefficient, the skill per bet. Breadth scales it up.' }
  ],
  explain: 'IR = TC × IC × √BR = 1 × 0.09 × √30 = 0.49.' },
{ id: 'q-am-2', topic: 'l2-active-management', set: 'tungabhadra',
  stem: 'Manager Q’s expected active return is closest to:',
  options: [
    { text: '1.84%', correct: true },
    { text: '3.67%', tag: 'formula', why: 'This leaves out the transfer coefficient of 0.5, which halves the information ratio.' },
    { text: '0.37%', tag: 'misread', why: 'That is the information ratio, 0.37, read as a percentage. Multiply it by the 5% active risk.' }
  ],
  explain: 'IR = 0.5 × 0.03 × √600 = 0.37. Expected active return = 0.37 × 5% = 1.84%.' },
{ id: 'q-am-3', topic: 'l2-active-management', set: 'tungabhadra',
  stem: 'If the fund combines Manager P with the benchmark, the active risk that maximises its Sharpe ratio is closest to:',
  options: [
    { text: '22.5%', correct: true },
    { text: '11.4%', tag: 'formula', why: 'This turns the ratio upside down. Optimal active risk = IR ÷ benchmark Sharpe × benchmark volatility.' },
    { text: '5.0%', tag: 'misread', why: 'That is the active risk the manager plans to run, not the level that maximises the fund’s Sharpe ratio.' }
  ],
  explain: '0.49 ÷ 0.35 × 16% = 22.5%. That is far more active risk than most funds would accept, which is why the 5% plan is below the optimum.' },
{ id: 'q-am-4', topic: 'l2-active-management', set: 'tungabhadra',
  stem: 'At that optimal active risk, the fund’s Sharpe ratio would be closest to:',
  options: [
    { text: '0.60', correct: true },
    { text: '0.84', tag: 'formula', why: 'Sharpe and information ratios combine as squares: √(0.35² + 0.49²), not 0.35 + 0.49.' },
    { text: '0.49', tag: 'misread', why: 'That is the manager’s information ratio alone. The fund also earns the benchmark’s Sharpe ratio.' }
  ],
  explain: '√(0.35² + 0.49²) = √0.3655 = 0.60.' },
/* Private company valuation (Level II) */
{ id: 'q-pc-1', topic: 'l2-private-company', set: 'malnad',
  stem: 'The discount for lack of control implied by the 25% control premium is closest to:',
  options: [
    { text: '20%', correct: true },
    { text: '25%', tag: 'formula', why: 'A premium is measured on the minority value, a discount on the control value: 1 − 1 ÷ 1.25.' },
    { text: '80%', tag: 'misread', why: 'That is what remains after the discount, not the discount.' }
  ],
  explain: 'DLOC = 1 − 1 ÷ (1 + 0.25) = 20%.' },
{ id: 'q-pc-2', topic: 'l2-private-company', set: 'malnad',
  stem: 'The total discount from the control and marketability discounts is closest to:',
  options: [
    { text: '40%', correct: true },
    { text: '45%', tag: 'formula', why: 'Discounts multiply: the marketability discount applies to a value already reduced for control.' },
    { text: '5%', tag: 'input', why: 'This multiplies the discounts themselves. Multiply what remains: 0.80 × 0.75.' }
  ],
  explain: '1 − (1 − 0.20) × (1 − 0.25) = 1 − 0.60 = 40%.' },
{ id: 'q-pc-3', topic: 'l2-private-company', set: 'malnad',
  stem: 'The value of the 10% stake, in crore rupees, is closest to:',
  options: [
    { text: '8.40', correct: true },
    { text: '7.70', tag: 'formula', why: 'This applies a 45% total discount. The discounts combine to 40%.' },
    { text: '14.00', tag: 'misread', why: 'That is 10% of the control value, before any discounts.' }
  ],
  explain: 'Normalised income 12.0 + 1.2 + 0.8 = 14.0. Control value 14.0 ÷ (14% − 4%) = 140. Ten per cent is 14.0, less 40% = 8.40.' },
{ id: 'q-pc-4', topic: 'l2-private-company', set: 'malnad',
  stem: 'Because the analyst added back the founder’s above-market pay, the 140 value is best described as:',
  options: [
    { text: 'A value on a control basis, so a minority stake needs a discount for lack of control', correct: true },
    { text: 'A minority value, so no control discount is needed', tag: 'sign', why: 'Only a controlling owner could cut the founder’s pay. Adding it back gives a control value.' },
    { text: 'A liquidation value of the company’s assets', tag: 'misread', why: 'It capitalises earnings from running the business, so it is a going-concern value.' }
  ],
  explain: 'Normalising for things only a controlling owner could change produces a control value. A 10% holder cannot change the founder’s pay, so a control discount applies.' },
/* Dividends and share buybacks (Level II) */
{ id: 'q-bb-1', topic: 'l2-dividends-buybacks', set: 'krishna',
  stem: 'Krishna Mills’ EPS after the buyback is closest to:',
  options: [
    { text: '2.13', correct: true },
    { text: '2.00', tag: 'formula', why: 'This charges the full 12 of interest. Interest is tax-deductible, so the cost is 150 × 8% × 0.75 = 9.' },
    { text: '2.50', tag: 'input', why: 'This leaves out the interest on the new debt.' }
  ],
  explain: 'Shares bought: 150 ÷ 25 = 6, leaving 24. Earnings: 60 − 9 = 51. EPS: 51 ÷ 24 = 2.125, up from 2.00.' },
{ id: 'q-bb-2', topic: 'l2-dividends-buybacks', set: 'krishna',
  stem: 'EPS rises because:',
  options: [
    { text: 'The earnings yield of 8% is above the after-tax cost of debt of 6%', correct: true },
    { text: 'Buying back shares always raises EPS', tag: 'formula', why: 'Not when the shares are dear: if the earnings yield is below the after-tax cost of debt, EPS falls.' },
    { text: 'The shares trade below their book value', tag: 'misread', why: 'That decides what happens to book value per share, not EPS.' }
  ],
  explain: 'Earnings yield = 2.00 ÷ 25 = 8%. After-tax cost of debt = 8% × 0.75 = 6%. The shares bought earned more than the debt costs.' },
{ id: 'q-bb-3', topic: 'l2-dividends-buybacks', set: 'krishna',
  stem: 'Book value per share after the buyback is closest to:',
  options: [
    { text: '31.25', correct: true },
    { text: '25.00', tag: 'formula', why: 'This divides by the old 30 shares. Only 24 remain.' },
    { text: '30.00', tag: 'misread', why: 'That is book value per share before the buyback.' }
  ],
  explain: '(900 − 150) ÷ 24 = 31.25. It rises because the shares were bought at 25, below their book value of 30.' },
{ id: 'q-bb-4', topic: 'l2-dividends-buybacks', set: 'krishna',
  stem: 'Above what share price would the same debt-funded buyback reduce EPS?',
  options: [
    { text: '33.33', correct: true },
    { text: '30.00', tag: 'input', why: 'That is book value per share, which decides the effect on book value, not on EPS.' },
    { text: '25.00', tag: 'misread', why: 'That is today’s price, at which EPS rises.' }
  ],
  explain: 'EPS is unchanged when the earnings yield equals the after-tax cost of debt: 2.00 ÷ price = 6%, so price = 33.33.' },
/* Real estate and REITs (Level II) */
{ id: 'q-re-1', topic: 'l2-real-estate', set: 'reit',
  stem: 'Deccan Logistics REIT’s net asset value per unit is closest to:',
  options: [
    { text: '21.83', correct: true },
    { text: '34.33', tag: 'formula', why: 'This leaves out the 250 of debt. Unitholders own what is left after lenders.' },
    { text: '33.33', tag: 'misread', why: 'That is the value of the properties per unit, before cash and debt.' }
  ],
  explain: 'Properties: 50 ÷ 0.075 = 666.67. NAV = 666.67 + 20 − 250 = 436.67, or 21.83 per unit.' },
{ id: 'q-re-2', topic: 'l2-real-estate', set: 'reit',
  stem: 'The REIT’s funds from operations per unit is closest to:',
  options: [
    { text: '2.25', correct: true },
    { text: '2.40', tag: 'formula', why: 'The 3 gain on the sale is not part of recurring operations, so take it out.' },
    { text: '1.50', tag: 'misread', why: 'That is net income per unit. FFO adds back depreciation.' }
  ],
  explain: 'FFO = 30 + 18 − 3 = 45, or 2.25 per unit.' },
{ id: 'q-re-3', topic: 'l2-real-estate', set: 'reit',
  stem: 'Its adjusted funds from operations (AFFO) per unit is closest to:',
  options: [
    { text: '2.00', correct: true },
    { text: '2.25', tag: 'misread', why: 'That is FFO. AFFO also takes off the recurring capital spending needed to keep the buildings lettable.' },
    { text: '2.50', tag: 'sign', why: 'Recurring capital spending uses cash, so subtract it.' }
  ],
  explain: 'AFFO = FFO 45 − recurring capital spending 5 = 40, or 2.00 per unit.' },
{ id: 'q-re-4', topic: 'l2-real-estate', set: 'reit',
  stem: 'If market cap rates for warehouses rose from 7.5% to 8.0%, the REIT’s NAV per unit would be closest to:',
  options: [
    { text: '19.75', correct: true },
    { text: '24.21', tag: 'sign', why: 'A higher cap rate means a lower price for the same income, so values fall. 24.21 is the result for 7.0%.' },
    { text: '21.83', tag: 'misread', why: 'NAV is based on current market values, so a change in cap rates changes it.' }
  ],
  explain: 'Properties: 50 ÷ 0.08 = 625. NAV = 625 + 20 − 250 = 395, or 19.75 per unit, down about 9.5% while the properties fell about 6.3%.' },
/* Machine learning (Level II) */
{ id: 'q-ml-1', topic: 'l2-machine-learning', set: 'fraud',
  stem: 'The fraud model’s precision is closest to:',
  options: [
    { text: '0.60', correct: true },
    { text: '0.75', tag: 'misread', why: 'That is recall: the share of all frauds it caught. Precision is the share of its flags that were fraud.' },
    { text: '0.955', tag: 'formula', why: 'That is accuracy, which counts the many genuine transactions it cleared.' }
  ],
  explain: 'Precision = TP ÷ (TP + FP) = 45 ÷ 75 = 0.60.' },
{ id: 'q-ml-2', topic: 'l2-machine-learning', set: 'fraud',
  stem: 'The model’s recall is closest to:',
  options: [
    { text: '0.75', correct: true },
    { text: '0.60', tag: 'misread', why: 'That is precision. Recall divides by all the real frauds, caught or missed.' },
    { text: '0.25', tag: 'formula', why: 'That is the share of frauds it missed, 15 ÷ 60.' }
  ],
  explain: 'Recall = TP ÷ (TP + FN) = 45 ÷ 60 = 0.75.' },
{ id: 'q-ml-3', topic: 'l2-machine-learning', set: 'fraud',
  stem: 'The model’s F1 score is closest to:',
  options: [
    { text: '0.667', correct: true },
    { text: '0.675', tag: 'formula', why: 'That is the simple average of precision and recall. F1 is their harmonic mean, which leans towards the lower one.' },
    { text: '0.450', tag: 'input', why: 'That is precision × recall. F1 = 2 × P × R ÷ (P + R).' }
  ],
  explain: 'F1 = 2 × 0.60 × 0.75 ÷ (0.60 + 0.75) = 0.90 ÷ 1.35 = 0.667.' },
{ id: 'q-ml-4', topic: 'l2-machine-learning', set: 'fraud',
  stem: 'The model’s accuracy of 95.5% overstates its usefulness mainly because:',
  options: [
    { text: 'Fraud is rare: flagging nothing at all would still be 94% accurate', correct: true },
    { text: 'Accuracy leaves out the true negatives', tag: 'formula', why: 'Accuracy includes them, which is the problem: the 910 easy cases swamp the 60 that matter.' },
    { text: 'Accuracy only applies to regression models', tag: 'misread', why: 'Accuracy is a classification measure. It just misleads when one class is rare.' }
  ],
  explain: 'With 60 frauds in 1,000, a model that never flags anything scores 940 ÷ 1,000 = 94%. Precision, recall and F1 focus on the rare class.' },
/* Backtesting (Level II) */
{ id: 'q-bt-1', topic: 'l2-backtesting', set: 'rohan',
  stem: 'Building the universe from today’s index members introduces:',
  options: [
    { text: 'Survivorship bias, which most likely overstates the strategy’s return', correct: true },
    { text: 'Look-ahead bias, which most likely overstates the strategy’s return', tag: 'misread', why: 'Look-ahead is about using information before it was public. This is about which companies are in the sample.' },
    { text: 'Survivorship bias, which most likely understates the strategy’s return', tag: 'sign', why: 'The missing companies are mostly ones that failed or shrank, so leaving them out flatters the results.' }
  ],
  explain: 'Companies that were delisted or dropped from the index since 2006 are missing. A real investor would have held some of them, and many did badly.' },
{ id: 'q-bt-2', topic: 'l2-backtesting', set: 'rohan',
  stem: 'Forming portfolios on 1 April with earnings for the year ended 31 March is a problem because:',
  options: [
    { text: 'Those earnings are not published until weeks or months later', correct: true },
    { text: 'It is not a problem: the earnings belong to the year that has just ended', tag: 'formula', why: 'The question is when the data became public, not which period it covers.' },
    { text: 'Annual earnings are too old to be useful', tag: 'misread', why: 'The trouble is the opposite: they are used before anyone could have had them.' }
  ],
  explain: 'This is look-ahead bias. Use point-in-time data, or lag accounting figures by the time companies take to report.' },
{ id: 'q-bt-3', topic: 'l2-backtesting', set: 'rohan',
  stem: 'The best response to Rohan having tried 150 combinations is to:',
  options: [
    { text: 'Test the chosen rule on data it was not built on', correct: true },
    { text: 'Rerun all 150 combinations on a longer slice of the same data', tag: 'formula', why: 'Searching harder on the same data only finds more chance patterns.' },
    { text: 'Accept a lower t-stat, since he tested so many', tag: 'sign', why: 'The more versions tried, the higher the bar should be, not lower.' }
  ],
  explain: 'Data snooping: the best of 150 tries looks good partly by luck. Hold out data for a true out-of-sample test, or demand a much higher t-stat.' },
{ id: 'q-bt-4', topic: 'l2-backtesting', set: 'rohan',
  stem: 'Once the biases are fixed, Rohan’s reported 7% a year edge over the market will most likely:',
  options: [
    { text: 'Shrink, possibly to very little', correct: true },
    { text: 'Grow, because fixing biases adds data', tag: 'sign', why: 'Each of these biases flatters a backtest, so removing them lowers the return.' },
    { text: 'Stay the same, because the biases cancel out', tag: 'formula', why: 'They all push the same way: towards results that look better than an investor could have achieved.' }
  ],
  explain: 'Survivorship, look-ahead and data snooping all inflate backtested returns. Real-world costs cut them further.' },
/* Growth accounting (Level II) */
{ id: 'q-ga-1', topic: 'l2-growth-accounting', set: 'mahanadi',
  stem: 'Mahanadi’s GDP growth rate is closest to:',
  options: [
    { text: '5.25%', correct: true },
    { text: '10.50%', tag: 'formula', why: 'Capital and labour count only in proportion to their shares of income: 0.35 × 7% and 0.65 × 2%.' },
    { text: '6.75%', tag: 'input', why: 'This swaps the shares. Capital’s share, 0.35, goes with capital growth.' }
  ],
  explain: '1.5% + 0.35 × 7% + 0.65 × 2% = 1.5% + 2.45% + 1.30% = 5.25%.' },
{ id: 'q-ga-2', topic: 'l2-growth-accounting', set: 'mahanadi',
  stem: 'Growth in output per worker is closest to:',
  options: [
    { text: '3.25%', correct: true },
    { text: '5.25%', tag: 'misread', why: 'That is total GDP growth. Per worker, take out labour growth.' },
    { text: '1.75%', tag: 'formula', why: 'That is the capital deepening part alone. Add productivity growth of 1.5%.' }
  ],
  explain: 'Productivity 1.5% + 0.35 × (7% − 2%) = 1.5% + 1.75% = 3.25%. Equivalently, 5.25% − 2%.' },
{ id: 'q-ga-3', topic: 'l2-growth-accounting', set: 'mahanadi',
  stem: 'In the neoclassical model, Mahanadi’s long-run growth in output per worker is closest to:',
  options: [
    { text: '2.31%', correct: true },
    { text: '1.50%', tag: 'formula', why: 'Productivity growth also raises the return to capital, so capital keeps up: divide by (1 − 0.35).' },
    { text: '4.29%', tag: 'input', why: 'This divides by capital’s share. Divide by labour’s share, 1 − 0.35 = 0.65.' }
  ],
  explain: 'Steady-state growth per worker = TFP growth ÷ (1 − capital’s share) = 1.5% ÷ 0.65 = 2.31%.' },
{ id: 'q-ga-4', topic: 'l2-growth-accounting', set: 'mahanadi',
  stem: 'Mahanadi’s growth per worker is most likely to slow over time because:',
  options: [
    { text: 'Each extra unit of capital per worker adds less output than the last', correct: true },
    { text: 'Its labour force is shrinking', tag: 'misread', why: 'The case has labour growing at 2%.' },
    { text: 'Productivity growth falls as capital grows', tag: 'formula', why: 'In the model productivity growth is set outside it. Diminishing returns to capital do the slowing.' }
  ],
  explain: 'Diminishing marginal returns to capital mean capital deepening adds less and less. In the long run, only productivity growth lifts output per worker.' },
/* Share-based pay and banks (Level II) */
{ id: 'q-sb-1', topic: 'l2-share-pay-banks', set: 'kosi',
  stem: 'Kosi’s expense for the option grant in each of the four years is closest to:',
  options: [
    { text: '300,000', correct: true },
    { text: '1,200,000', tag: 'formula', why: 'The grant’s value is spread over the four years of service needed to earn it.' },
    { text: 'Nothing, since no cash is paid', tag: 'misread', why: 'Options are pay for service, so they are expensed even though they are settled in shares.' }
  ],
  explain: '100,000 × 12 ÷ 4 = 300,000 a year, with the same amount credited to equity.' },
{ id: 'q-sb-2', topic: 'l2-share-pay-banks', set: 'kosi',
  stem: 'If Kosi’s share price doubles in year 2, that year’s option expense will:',
  options: [
    { text: 'Stay at 300,000', correct: true },
    { text: 'Rise, because the options are now worth more', tag: 'formula', why: 'Options settled in shares are measured once, at the grant date. Remeasuring applies to cash-settled awards.' },
    { text: 'Fall to zero, because the options are now in the money', tag: 'misread', why: 'Being in the money does not change the expense, which was fixed at the grant date.' }
  ],
  explain: 'Equity-settled awards are measured at grant-date fair value and not remeasured afterwards.' },
{ id: 'q-sb-3', topic: 'l2-share-pay-banks', set: 'kosi',
  stem: 'Kosi’s CET1 ratio is closest to:',
  options: [
    { text: '9.0%, above the 7.0% it needs', correct: true },
    { text: '7.5%, just above the 7.0% it needs', tag: 'input', why: 'This divides by total loans. Capital ratios use risk-weighted assets.' },
    { text: '9.0%, below the 10% it needs', tag: 'misread', why: 'The requirement in the case is 4.5% plus a 2.5% buffer: 7.0%.' }
  ],
  explain: '90 ÷ 1,000 = 9.0%, against 4.5% + 2.5% = 7.0%.' },
{ id: 'q-sb-4', topic: 'l2-share-pay-banks', set: 'kosi',
  stem: 'Kosi’s liquidity coverage ratio is closest to:',
  options: [
    { text: '125%, which meets the 100% minimum', correct: true },
    { text: '80%, which falls short of the 100% minimum', tag: 'formula', why: 'That divides outflows by liquid assets. LCR = liquid assets ÷ 30-day net outflows.' },
    { text: '12.5%, which meets the 10% minimum', tag: 'input', why: 'This divides liquid assets by risk-weighted assets. The LCR compares them with 30 days of net outflows.' }
  ],
  explain: '150 ÷ 120 = 125%. Kosi could meet a month of stressed outflows from its liquid assets alone.' },
/* Commodities (Level II) */
{ id: 'q-co-1', topic: 'l2-commodities', set: 'copper',
  stem: 'The fund’s roll return when it rolls the copper position is closest to:',
  options: [
    { text: '+2.00%', correct: true },
    { text: '−2.00%', tag: 'sign', why: 'The fund sells the expiring contract at 200 and buys the next at 196: it rolls into a cheaper contract, which is a gain.' },
    { text: '+2.04%', tag: 'formula', why: 'This divides by the next contract’s price. Divide by the expiring contract’s price, 200.' }
  ],
  explain: 'Roll return = (200 − 196) ÷ 200 = +2.00%. The curve is in backwardation.' },
{ id: 'q-co-2', topic: 'l2-commodities', set: 'copper',
  stem: 'The fund’s total return for the year is closest to:',
  options: [
    { text: '10%', correct: true },
    { text: '5%', tag: 'formula', why: 'This leaves out the collateral return. A fully collateralised position also earns interest on its cash.' },
    { text: '6%', tag: 'sign', why: 'This subtracts the roll return. In backwardation the roll adds to the return.' }
  ],
  explain: 'Price return 3% + roll return 2% + collateral return 5% = 10%.' },
{ id: 'q-co-3', topic: 'l2-commodities', set: 'copper',
  stem: 'The copper curve is best described as:',
  options: [
    { text: 'In backwardation, which often signals tight supplies and a high convenience yield', correct: true },
    { text: 'In contango, because the near contract is dearer', tag: 'misread', why: 'Contango means later contracts are dearer. Here the next contract, at 196, is cheaper.' },
    { text: 'In backwardation, caused by high storage costs', tag: 'formula', why: 'High storage costs push later contracts up, towards contango, not down.' }
  ],
  explain: 'A downward-sloping curve is backwardation. The theory of storage links it to scarce inventories, where holding the physical commodity now is valuable.' },
{ id: 'q-co-4', topic: 'l2-commodities', set: 'copper',
  stem: 'Another fund rolls a position from an expiring contract at 100 into the next at 103. Its roll return is closest to:',
  options: [
    { text: '−3.00%', correct: true },
    { text: '−2.91%', tag: 'formula', why: 'This divides by the next contract’s price, 103. Divide by the expiring contract’s price, 100.' },
    { text: '+3.00%', tag: 'sign', why: 'Rolling into a dearer contract in contango is a loss for a long position.' }
  ],
  explain: '(100 − 103) ÷ 100 = −3.00%.' },
{ id: 'q-cm-1', topic: 'l1-capm-sml',
  stem: 'The risk-free rate is 5%, the expected market return is 10%, and a stock’s beta is 1.4. Its required return under CAPM is closest to:',
  options: [
    { text: '12%', correct: true },
    { text: '7%', tag: 'formula', why: 'This is beta times the market risk premium alone, 1.4 × 5%. Add the risk-free rate to it.' },
    { text: '19%', tag: 'input', why: 'This multiplies beta by the market return, 10%, instead of the market risk premium, 10% − 5% = 5%.' }
  ],
  explain: '5% + 1.4 × (10% − 5%) = 12%.' },
{ id: 'q-cm-2', topic: 'l1-capm-sml',
  stem: 'With the same rates, an analyst forecasts 10% for a stock with a beta of 0.9. On the SML, the stock is best described as:',
  options: [
    { text: 'Undervalued, because its forecast is above its required return of 9.5%', correct: true },
    { text: 'Overvalued, because its forecast is above its required return of 9.5%', tag: 'sign', why: 'A forecast above the line means the stock offers more than its risk needs. Buyers would bid it up, so today it is cheap.' },
    { text: 'Fairly valued, because its forecast equals the market return', tag: 'misread', why: 'The market return is the right benchmark only for a beta of 1. With a beta of 0.9, the required return is 9.5%.' }
  ],
  explain: 'Required = 5% + 0.9 × 5% = 9.5%. The forecast of 10% sits 0.5% above the SML: a positive alpha, so the stock looks undervalued.' },
{ id: 'q-cm-3', topic: 'l1-capm-sml',
  stem: 'Which statement about the SML and the capital market line (CML) is most accurate?',
  options: [
    { text: 'The SML prices systematic risk, measured by beta, and applies to any asset', correct: true },
    { text: 'The SML prices total risk, measured by standard deviation', tag: 'misread', why: 'That describes the CML, which only holds for efficient portfolios of the market and the risk-free asset.' },
    { text: 'The CML is the right line for judging a single stock', tag: 'formula', why: 'A single stock carries risk that diversification removes. The market does not pay for that risk, so the CML misjudges single stocks.' }
  ],
  explain: 'Only systematic risk earns a premium, because investors can diversify the rest away. The SML uses beta and works for any asset or portfolio; the CML uses standard deviation and works only for efficient portfolios.' },
{ id: 'q-ta-1', topic: 'l1-two-asset-risk',
  stem: 'A portfolio holds 60% in a fund with risk of 25% and 40% in a fund with risk of 15%. The correlation is 0.3. Portfolio risk (standard deviation) is closest to:',
  options: [
    { text: '17.75%', correct: true },
    { text: '21.00%', tag: 'formula', why: 'This is the weighted average of the two risks. That is only right when correlation is +1.' },
    { text: '3.15%', tag: 'misread', why: 'This is the portfolio variance, 0.0315. Take its square root to get the standard deviation.' }
  ],
  explain: 'Variance = 0.6² × 0.25² + 0.4² × 0.15² + 2 × 0.6 × 0.4 × 0.3 × 0.25 × 0.15 = 0.0225 + 0.0036 + 0.0054 = 0.0315. Risk = √0.0315 = 17.75%.' },
{ id: 'q-ta-2', topic: 'l1-two-asset-risk',
  stem: 'Two funds have risk of 20% and 10% and a correlation of −1. The weight in the 20% fund that removes all risk is closest to:',
  options: [
    { text: 'One third', correct: true },
    { text: 'One half', tag: 'formula', why: 'Equal weights leave risk of 0.5 × 20% − 0.5 × 10% = 5%. The riskier fund needs the smaller weight.' },
    { text: 'Two thirds', tag: 'input', why: 'This swaps the weights. Two thirds in the 20% fund gives risk of 13.33% − 3.33% = 10%.' }
  ],
  explain: 'At a correlation of −1, risk = |w × 20% − (1 − w) × 10%|. Setting it to zero gives 30% × w = 10%, so w = one third.' },
{ id: 'q-ta-3', topic: 'l1-two-asset-risk',
  stem: 'Which statement about combining two risky assets is most accurate?',
  options: [
    { text: 'Portfolio risk is below the weighted average of the two risks whenever correlation is below +1', correct: true },
    { text: 'Portfolio risk only falls below the weighted average when correlation is negative', tag: 'misread', why: 'Any correlation under +1 brings some benefit. Even at a correlation of 0.3, risk falls below the weighted average.' },
    { text: 'A lower correlation raises the portfolio’s expected return', tag: 'formula', why: 'Expected return is the weighted average of the two returns, whatever the correlation. Correlation changes only risk.' }
  ],
  explain: 'The cross term 2w₁w₂ρσ₁σ₂ shrinks as correlation falls, so risk drops below the weighted average for any correlation under +1. Expected return does not depend on correlation.' },
{ id: 'q-lv-1', topic: 'l1-leverage',
  stem: 'A company has sales of ₹500,000, variable costs of ₹300,000 and fixed operating costs of ₹120,000. Its degree of operating leverage is closest to:',
  options: [
    { text: '2.5', correct: true },
    { text: '0.4', tag: 'formula', why: 'This turns the ratio upside down. DOL is contribution ÷ operating profit: 200,000 ÷ 80,000.' },
    { text: '1.67', tag: 'input', why: 'This is sales ÷ variable costs. Use contribution (sales − variable costs) over operating profit.' }
  ],
  explain: 'Contribution = 500,000 − 300,000 = 200,000. Operating profit = 200,000 − 120,000 = 80,000. DOL = 200,000 ÷ 80,000 = 2.5.' },
{ id: 'q-lv-2', topic: 'l1-leverage',
  stem: 'The same company pays ₹30,000 of interest. If sales rise 5%, its profit after interest rises by closest to:',
  options: [
    { text: '20%', correct: true },
    { text: '12.5%', tag: 'formula', why: 'This uses operating leverage alone, 2.5 × 5%. Interest is a fixed cost too, so multiply by financial leverage as well.' },
    { text: '8%', tag: 'formula', why: 'This uses financial leverage alone, 1.6 × 5%. Operating leverage magnifies the change first.' }
  ],
  explain: 'DFL = 80,000 ÷ (80,000 − 30,000) = 1.6. DTL = 2.5 × 1.6 = 4.0. A 5% rise in sales lifts profit after interest by 4.0 × 5% = 20%.' },
{ id: 'q-lv-3', topic: 'l1-leverage',
  stem: 'Which change is most likely to raise a company’s degree of operating leverage?',
  options: [
    { text: 'Replacing hourly contract labour with a salaried workforce', correct: true },
    { text: 'Borrowing to buy back shares', tag: 'misread', why: 'Borrowing adds interest, which raises financial leverage, not operating leverage.' },
    { text: 'Moving from a fixed rent to a rent based on a share of sales', tag: 'sign', why: 'This turns a fixed cost into a variable one, which lowers operating leverage.' }
  ],
  explain: 'Operating leverage comes from fixed operating costs. Salaries are fixed whatever the sales, while hourly contract labour scales with output, so the switch raises DOL.' },
{ id: 'q-mg-1', topic: 'l1-margin',
  stem: 'An investor buys a share at 40 with an initial margin of 60% and a maintenance margin of 30%. The price below which she gets a margin call is closest to:',
  options: [
    { text: '22.86', correct: true },
    { text: '28.00', tag: 'formula', why: 'This is 40 × (1 − 30%). The call price divides the loan per share by (1 − maintenance margin): 16 ÷ 0.70.' },
    { text: '16.00', tag: 'misread', why: 'This is the loan per share, where her equity would be zero. The broker calls well before that.' }
  ],
  explain: 'Loan per share = 40 × (1 − 0.60) = 16. Call price = 16 ÷ (1 − 0.30) = 22.86.' },
{ id: 'q-mg-2', topic: 'l1-margin',
  stem: 'She sells a year later at 46. The broker charged 8% interest on the loan. Ignoring dividends and commissions, her return on the money she put in is closest to:',
  options: [
    { text: '19.67%', correct: true },
    { text: '25.00%', tag: 'formula', why: 'This leaves out the interest on the loan: 8% of 16 = 1.28.' },
    { text: '15.00%', tag: 'input', why: 'This is the return without borrowing, 6 ÷ 40. Her own money was only 24.' }
  ],
  explain: 'Her money = 24, the loan = 16. Gain = 46 − 40 − 1.28 interest = 4.72. Return = 4.72 ÷ 24 = 19.67%.' },
{ id: 'q-mg-3', topic: 'l1-margin',
  stem: 'With an initial margin of 40%, the leverage ratio is closest to:',
  options: [
    { text: '2.5', correct: true },
    { text: '1.67', tag: 'input', why: 'This uses the borrowed share, 60%. Leverage is 1 ÷ the initial margin.' },
    { text: '0.4', tag: 'formula', why: 'This is the margin itself. Leverage is its reciprocal: 1 ÷ 0.40.' }
  ],
  explain: 'Leverage = 1 ÷ 0.40 = 2.5: a 10% move in the price moves the investor’s equity by about 25%.' },
{ id: 'q-dd-1', topic: 'l1-ddm-multiples',
  stem: 'A company has just paid a dividend of 2.00. Dividends grow at 6% a year for ever and the required return is 11%. The share’s value is closest to:',
  options: [
    { text: '42.40', correct: true },
    { text: '40.00', tag: 'input', why: 'This uses the dividend just paid. The model needs next year’s dividend: 2.00 × 1.06 = 2.12.' },
    { text: '19.27', tag: 'formula', why: 'This divides by the required return alone. Divide by r − g: 11% − 6% = 5%.' }
  ],
  explain: 'D₁ = 2.00 × 1.06 = 2.12. Value = 2.12 ÷ (0.11 − 0.06) = 42.40.' },
{ id: 'q-dd-2', topic: 'l1-ddm-multiples',
  stem: 'Next year’s dividend is 3.00, the required return is 9% and growth is 5%. If the growth estimate rises to 6%, the value becomes closest to:',
  options: [
    { text: '100.00', correct: true },
    { text: '78.75', tag: 'formula', why: 'This grows the old value of 75 by 5%. Growth sits in the denominator: the gap r − g shrinks from 4% to 3%.' },
    { text: '75.00', tag: 'misread', why: 'This is the value before the change. A one-point rise in growth cuts r − g by a quarter here.' }
  ],
  explain: '3.00 ÷ (0.09 − 0.06) = 100.00, up from 3.00 ÷ 0.04 = 75.00. A small change in g moves value a lot when r − g is small.' },
{ id: 'q-dd-3', topic: 'l1-ddm-multiples',
  stem: 'The constant-growth dividend discount model gives no sensible value when:',
  options: [
    { text: 'The growth rate is at or above the required return', correct: true },
    { text: 'The required return is above 10%', tag: 'misread', why: 'Any required return works as long as it is above the growth rate.' },
    { text: 'The company pays out less than half of its earnings', tag: 'input', why: 'A low payout lowers the dividend, but the model still gives a value.' }
  ],
  explain: 'With g ≥ r, the denominator r − g is zero or negative, so the formula breaks down. A firm cannot grow faster than its required return for ever.' },
{ id: 'q-fxc-1', topic: 'l1-fx-cross-rates',
  stem: 'GBP/USD is 1.25 (dollars per pound) and USD/INR is 83.00 (rupees per dollar). GBP/INR, in rupees per pound, is closest to:',
  options: [
    { text: '103.75', correct: true },
    { text: '66.40', tag: 'formula', why: 'This divides 83.00 by 1.25. Dollars per pound times rupees per dollar cancels the dollars: multiply.' },
    { text: '0.0151', tag: 'misread', why: 'This is 1.25 ÷ 83.00, which has no meaning here. Check that the middle currency cancels.' }
  ],
  explain: '1.25 dollars per pound × 83.00 rupees per dollar = 103.75 rupees per pound.' },
{ id: 'q-fxc-2', topic: 'l1-fx-cross-rates',
  stem: 'EUR/USD spot is 1.1000 and the six-month forward points are +45. The six-month forward rate is closest to:',
  options: [
    { text: '1.1045', correct: true },
    { text: '1.1450', tag: 'input', why: 'Points are in the fourth decimal place for this pair: 45 points = 0.0045.' },
    { text: '1.0955', tag: 'sign', why: 'Positive points are added to spot. The euro trades at a forward premium here.' }
  ],
  explain: '1.1000 + 45 ÷ 10,000 = 1.1045.' },
{ id: 'q-fxc-3', topic: 'l1-fx-cross-rates',
  stem: 'One-year rates are 3% in euros and 5% in dollars. In the EUR/USD quote, the euro most likely:',
  options: [
    { text: 'Trades at a forward premium', correct: true },
    { text: 'Trades at a forward discount, because its interest rate is lower', tag: 'sign', why: 'The lower-rate currency trades at a forward premium. Otherwise borrowing euros to invest in dollars and selling the dollars forward would lock in a riskless profit.' },
    { text: 'Has a forward rate equal to spot', tag: 'misread', why: 'Forward equals spot only when the two interest rates are equal.' }
  ],
  explain: 'Forward = spot × (1 + 5%) ÷ (1 + 3%), which is above spot, so the euro buys more dollars forward than today: a premium.' },
{ id: 'q-iv-1', topic: 'l1-inventory',
  stem: 'A firm buys 200 units at 5, then 300 units at 6, and sells 400 units. Under LIFO, cost of goods sold is closest to:',
  options: [
    { text: '2,300', correct: true },
    { text: '2,200', tag: 'misread', why: 'This is FIFO: the 200 oldest units first. LIFO sells the newest 300 units at 6 first.' },
    { text: '2,240', tag: 'input', why: 'This is the weighted average, 5.60 a unit. LIFO takes costs in order, newest first.' }
  ],
  explain: 'LIFO: 300 × 6 + 100 × 5 = 2,300.' },
{ id: 'q-iv-2', topic: 'l1-inventory',
  stem: 'Using the same purchases and sales, ending inventory under FIFO is closest to:',
  options: [
    { text: '600', correct: true },
    { text: '500', tag: 'sign', why: 'This is LIFO’s ending inventory, which keeps the oldest units at 5. FIFO keeps the newest units at 6.' },
    { text: '560', tag: 'input', why: 'This is the weighted-average figure, 100 × 5.60.' }
  ],
  explain: 'FIFO sells the oldest units first, so the 100 left are from the 300 bought at 6: 100 × 6 = 600.' },
{ id: 'q-iv-3', topic: 'l1-inventory',
  stem: 'When purchase prices are rising and inventory quantities are stable, a firm using FIFO instead of LIFO most likely reports:',
  options: [
    { text: 'Higher gross profit and higher ending inventory', correct: true },
    { text: 'Lower gross profit and lower ending inventory', tag: 'sign', why: 'That is LIFO. FIFO charges the older, cheaper costs to COGS, so profit is higher.' },
    { text: 'The same gross profit, because total costs are the same', tag: 'misread', why: 'Total costs are the same, but they split differently between COGS and ending inventory.' }
  ],
  explain: 'With rising prices, FIFO puts older, cheaper costs into COGS and leaves newer, dearer costs in inventory.' },
{ id: 'q-cf-1', topic: 'l1-cash-flow-indirect',
  stem: 'Net income is 80 and depreciation 20. Inventory fell by 10, receivables rose by 15 and payables fell by 5. Cash flow from operations is closest to:',
  options: [
    { text: '90', correct: true },
    { text: '110', tag: 'sign', why: 'This flips every working-capital sign. A fall in inventory adds cash; a rise in receivables and a fall in payables use it.' },
    { text: '70', tag: 'formula', why: 'This leaves out depreciation, which is added back because it used no cash.' }
  ],
  explain: '80 + 20 + 10 − 15 − 5 = 90.' },
{ id: 'q-cf-2', topic: 'l1-cash-flow-indirect',
  stem: 'Net income includes a gain of 4 on selling equipment. Under the indirect method, the gain is:',
  options: [
    { text: 'Subtracted from net income, because the sale proceeds belong in investing activities', correct: true },
    { text: 'Added to net income, like depreciation', tag: 'sign', why: 'Depreciation is added back because it is a non-cash expense. A gain is non-operating income, so it comes out.' },
    { text: 'Left in, because the firm did receive cash from the sale', tag: 'misread', why: 'The firm did receive cash, but the whole sale price is shown in investing activities. Leaving the gain in counts part of it twice.' }
  ],
  explain: 'Take gains out of net income and add losses back; the full proceeds appear under investing activities.' },
{ id: 'q-cf-3', topic: 'l1-cash-flow-indirect',
  stem: 'Which of these most likely increases cash flow from operations?',
  options: [
    { text: 'A decrease in accounts receivable', correct: true },
    { text: 'An increase in inventory', tag: 'sign', why: 'Building up stock uses cash, so it lowers operating cash flow.' },
    { text: 'Repaying a bank loan', tag: 'misread', why: 'Repaying debt is a financing cash flow, not an operating one.' }
  ],
  explain: 'Collecting more from customers than this year’s sales releases cash, which raises CFO.' },
{ id: 'q-ll-1', topic: 'l1-long-lived-assets',
  stem: 'In the year a company buys a machine, capitalising its cost rather than expensing it most likely results in:',
  options: [
    { text: 'Higher net income and higher cash flow from operations', correct: true },
    { text: 'Higher net income and lower total assets', tag: 'sign', why: 'Capitalising puts the machine on the balance sheet, so total assets are higher, not lower.' },
    { text: 'Higher net income and the same cash flow from operations', tag: 'misread', why: 'Capitalised, the purchase is an investing cash outflow. Expensed, it would cut operating cash flow.' }
  ],
  explain: 'Only one year of depreciation hits profit, and the purchase moves to investing activities, so both net income and CFO are higher in year 1.' },
{ id: 'q-ll-2', topic: 'l1-long-lived-assets',
  stem: 'Under IFRS, an asset has a carrying amount of 400, a fair value less costs to sell of 330 and a value in use of 360. The impairment loss is closest to:',
  options: [
    { text: '40', correct: true },
    { text: '70', tag: 'input', why: 'This writes the asset down to its sale value. IFRS uses the higher of the sale value and value in use.' },
    { text: '360', tag: 'misread', why: 'That is the recoverable amount. The loss is the carrying amount less it: 400 − 360.' }
  ],
  explain: 'Recoverable amount = max(330, 360) = 360. Loss = 400 − 360 = 40.' },
{ id: 'q-ll-3', topic: 'l1-long-lived-assets',
  stem: 'Two identical firms buy the same machine; one capitalises it and one expenses it. In the years after purchase, the firm that capitalised most likely reports:',
  options: [
    { text: 'Lower profit, because it still charges depreciation', correct: true },
    { text: 'Higher profit, because it avoided the big first-year expense', tag: 'sign', why: 'That advantage was only in year 1. Later, the capitalising firm still charges depreciation and the expensing firm charges nothing.' },
    { text: 'The same profit, because both bought the same machine', tag: 'misread', why: 'Total profit over the machine’s life is the same, but the timing differs year by year.' }
  ],
  explain: 'Expensing front-loads the whole cost; capitalising spreads it, so after year 1 the capitalising firm’s profit is lower.' },
{ id: 'q-tv-1', topic: 'l1-time-value',
  stem: 'What is the value today of 1,000 received at the end of each year for five years, at 8% a year?',
  options: [
    { text: '3,992.71', correct: true },
    { text: '4,312.13', tag: 'misread', why: 'This treats the payments as falling at the start of each year (an annuity due). They come at the end.' },
    { text: '5,000.00', tag: 'formula', why: 'This adds the payments without discounting them. Each later payment is worth less today.' }
  ],
  explain: '1,000 × (1 − 1.08^−5) ÷ 0.08 = 3,992.71.' },
{ id: 'q-tv-2', topic: 'l1-time-value',
  stem: 'A deposit pays a stated 10% a year, compounded quarterly. Its effective annual rate is closest to:',
  options: [
    { text: '10.38%', correct: true },
    { text: '10.00%', tag: 'misread', why: 'That is the stated rate. Quarterly compounding earns interest on interest within the year.' },
    { text: '2.50%', tag: 'input', why: 'That is the rate per quarter, 10% ÷ 4. The effective annual rate compounds it four times.' }
  ],
  explain: '(1 + 0.10 ÷ 4)^4 − 1 = 10.38%.' },
{ id: 'q-tv-3', topic: 'l1-time-value',
  stem: '5,000 is invested for three years at a stated 6% a year, compounded monthly. Its value at the end is closest to:',
  options: [
    { text: '5,983.40', correct: true },
    { text: '5,955.08', tag: 'formula', why: 'This compounds once a year. Monthly compounding uses 0.5% a month over 36 months.' },
    { text: '5,900.00', tag: 'input', why: 'This is simple interest, 6% of 5,000 for three years, with no interest on interest.' }
  ],
  explain: '5,000 × (1 + 0.06 ÷ 12)^36 = 5,983.40.' },
{ id: 'q-ht-1', topic: 'l1-hypothesis-testing',
  stem: 'A manager’s average monthly alpha over 36 months is 0.6%. Monthly volatility is known to be 4%. The z-statistic for testing whether true alpha is zero is closest to:',
  options: [
    { text: '0.90', correct: true },
    { text: '0.15', tag: 'formula', why: 'This divides by the volatility of one month. Divide by the standard error of the average: 4% ÷ √36 = 0.667%.' },
    { text: '5.40', tag: 'input', why: 'This multiplies by the number of months instead of its square root.' }
  ],
  explain: 'Standard error = 4% ÷ √36 = 0.667%. z = 0.6% ÷ 0.667% = 0.90, well below the one-tailed 5% critical value of 1.645: no evidence of skill.' },
{ id: 'q-ht-2', topic: 'l1-hypothesis-testing',
  stem: 'Testing whether managers have skill (null: no skill), a Type I error is best described as:',
  options: [
    { text: 'Concluding that a manager has skill when they have none', correct: true },
    { text: 'Failing to spot a manager who really has skill', tag: 'misread', why: 'That is a Type II error: not rejecting a false null hypothesis.' },
    { text: 'Choosing the wrong test statistic', tag: 'formula', why: 'Type I and Type II errors are about the conclusion, not the choice of test.' }
  ],
  explain: 'A Type I error rejects a true null hypothesis. Its probability is the significance level.' },
{ id: 'q-ht-3', topic: 'l1-hypothesis-testing',
  stem: 'A test gives a p-value of 0.03. At the 5% significance level, the analyst should:',
  options: [
    { text: 'Reject the null hypothesis', correct: true },
    { text: 'Fail to reject the null hypothesis', tag: 'sign', why: 'Reject when the p-value is below the significance level: 0.03 is below 0.05.' },
    { text: 'Conclude there is a 3% chance the null hypothesis is true', tag: 'misread', why: 'The p-value is the chance of a result this extreme if the null were true, not the chance that the null is true.' }
  ],
  explain: 'The p-value is the smallest significance level at which the null would be rejected. 3% is below 5%, so reject.' },
{ id: 'q-e1-1', topic: 'l1-ethics',
  stem: 'A company invites a research analyst to visit its factory and offers to pay for her flights and hotel. To best protect her independence, she should:',
  options: [
    { text: 'Visit, with her employer paying for the flights and hotel', correct: true },
    { text: 'Accept the company’s offer, since the visit improves her research', tag: 'misread', why: 'The trip may be useful, but having the company pay for it threatens her objectivity. Where commercial travel exists, her firm should pay.' },
    { text: 'Decline the visit altogether', tag: 'formula', why: 'The standards do not require her to skip useful research; they ask her to avoid gifts that could sway her.' }
  ],
  explain: 'Standard I(B): use commercial travel paid by her own firm where possible, so the visit cannot be seen as buying her view.' },
{ id: 'q-e1-2', topic: 'l1-ethics',
  stem: 'A client offers a portfolio manager a bonus if next year’s return beats a target. Before accepting, the manager must:',
  options: [
    { text: 'Get written consent from her employer', correct: true },
    { text: 'Disclose the arrangement to the client only', tag: 'misread', why: 'The client already knows. The conflict is with her employer and its other clients, so the employer must agree in writing.' },
    { text: 'Nothing, since the bonus rewards good performance for the client', tag: 'sign', why: 'A reward tied to one client’s results can pull her away from treating all clients fairly.' }
  ],
  explain: 'Standard IV(B), additional compensation arrangements: written consent from all parties involved before accepting.' },
{ id: 'q-e1-3', topic: 'l1-ethics',
  stem: 'An analyst overhears a company director say, before the news is public, that a takeover offer is coming. The analyst:',
  options: [
    { text: 'Must not trade or cause others to trade on it', correct: true },
    { text: 'May trade once all the firm’s clients have traded', tag: 'misread', why: 'Fair dealing among clients does not make it acceptable to act on material nonpublic information at all.' },
    { text: 'May trade small amounts that would not move the price', tag: 'formula', why: 'The standard bars acting on the information at any size.' }
  ],
  explain: 'Standard II(A): material nonpublic information may not be used, however it was learned and whatever the size of the trade.' },
{ id: 'q-os-1', topic: 'l3-option-strategies',
  stem: 'An investor owns a share bought at 100, buys a 90 put for 3 and sells a 110 call for 3. At expiry, the most she can lose per share is closest to:',
  options: [
    { text: '10', correct: true },
    { text: '13', tag: 'formula', why: 'This adds the put premium, but the call premium received pays for it: the collar costs nothing.' },
    { text: '0', tag: 'misread', why: 'The put protects her only below 90. Between 100 and 90 she bears the fall.' }
  ],
  explain: 'Net premium is zero, and the put lets her sell at 90: the worst case is 100 − 90 = 10.' },
{ id: 'q-os-2', topic: 'l3-option-strategies',
  stem: 'An investor owns a share bought at 100 and sells a 110 call for 3. The breakeven share price at expiry is closest to:',
  options: [
    { text: '97', correct: true },
    { text: '103', tag: 'sign', why: 'The premium is received, not paid, so it lowers the breakeven.' },
    { text: '107', tag: 'input', why: 'This works from the strike. The breakeven is the stock’s cost less the premium received.' }
  ],
  explain: 'Breakeven = 100 − 3 = 97. Gains are capped at 110 − 100 + 3 = 13.' },
{ id: 'q-os-3', topic: 'l3-option-strategies',
  stem: 'A long straddle buys a 100 call and a 100 put for a total of 11. At expiry it makes a profit when the share price is:',
  options: [
    { text: 'Below 89 or above 111', correct: true },
    { text: 'Between 89 and 111', tag: 'sign', why: 'That range is where it loses: the move is too small to recover the 11 paid. That would describe a short straddle’s profit zone.' },
    { text: 'Above 111 only', tag: 'misread', why: 'The put pays off on a fall too: below 89 the put’s value exceeds the 11 paid.' }
  ],
  explain: 'Breakevens are 100 − 11 = 89 and 100 + 11 = 111. A straddle bets on a large move in either direction.' },
{ id: 'q-at-1', topic: 'l3-attribution',
  stem: 'A fund overweights technology by 10 percentage points. Technology in the benchmark returned 3% while the whole benchmark returned 7%. The allocation effect from technology is closest to:',
  options: [
    { text: '−0.40%', correct: true },
    { text: '+0.40%', tag: 'sign', why: 'Technology lagged the benchmark, so holding more of it hurt: (0.10) × (3% − 7%) is negative.' },
    { text: '+0.30%', tag: 'input', why: 'This uses the sector’s own return, 3%. Allocation compares the sector with the whole benchmark: 3% − 7%.' }
  ],
  explain: 'Allocation = (fund weight − benchmark weight) × (sector benchmark return − total benchmark return) = 0.10 × (−4%) = −0.40%.' },
{ id: 'q-at-2', topic: 'l3-attribution',
  stem: 'A sector has a benchmark weight of 30%. The fund’s holdings in it returned 10% against the sector benchmark’s 8%. The selection effect is closest to:',
  options: [
    { text: '0.60%', correct: true },
    { text: '3.00%', tag: 'input', why: 'This multiplies the weight by the fund’s sector return. Selection uses the gap between fund and benchmark sector returns: 2%.' },
    { text: '2.00%', tag: 'formula', why: 'This is the return gap alone. Weight it by the sector’s benchmark weight of 30%.' }
  ],
  explain: 'Selection = benchmark weight × (fund sector return − benchmark sector return) = 0.30 × 2% = 0.60%.' },
{ id: 'q-at-3', topic: 'l3-attribution',
  stem: 'A manager adds value mainly by deciding which sectors to hold more or less of, while holding close to the benchmark’s stocks within each sector. Attribution will most likely show:',
  options: [
    { text: 'A large allocation effect and a small selection effect', correct: true },
    { text: 'A large selection effect and a small allocation effect', tag: 'misread', why: 'Selection measures stock picks within sectors. A manager who tracks the benchmark’s stocks adds little there.' },
    { text: 'A large interaction effect only', tag: 'formula', why: 'Interaction needs both a weight bet and a return gap within the sector. With benchmark-like stocks, the return gap is small.' }
  ],
  explain: 'Sector weight bets show up as allocation; stock picking within sectors shows up as selection.' },
{ id: 'q-tc-1', topic: 'l3-trading-costs', set: 'buy-order',
  stem: 'The delay cost is closest to:',
  options: [
    { text: '₹80', correct: true },
    { text: '₹100', tag: 'input', why: 'This charges delay on all 1,000 shares. Delay counts only on the 800 that filled; the rest is a missed-trade cost.' },
    { text: '₹120', tag: 'misread', why: 'That is the execution cost: 800 × (20.25 − 20.10).' }
  ],
  explain: 'Delay = 800 × (20.10 − 20.00) = ₹80.' },
{ id: 'q-tc-2', topic: 'l3-trading-costs', set: 'buy-order',
  stem: 'The missed-trade (opportunity) cost is closest to:',
  options: [
    { text: '₹120', correct: true },
    { text: '₹100', tag: 'input', why: 'This measures from the arrival price. Unfilled shares are measured from the decision price, 20.00.' },
    { text: '₹600', tag: 'formula', why: 'This charges all 1,000 shares. Only the 200 unfilled shares are a missed trade.' }
  ],
  explain: 'Missed trade = 200 × (20.60 − 20.00) = ₹120.' },
{ id: 'q-tc-3', topic: 'l3-trading-costs', set: 'buy-order',
  stem: 'Total implementation shortfall is closest to:',
  options: [
    { text: '₹328', correct: true },
    { text: '₹320', tag: 'formula', why: 'This leaves out the commission: 800 × ₹0.01 = ₹8.' },
    { text: '₹600', tag: 'misread', why: 'That is the paper portfolio’s gain. Shortfall is the paper gain less the actual gain of ₹272.' }
  ],
  explain: 'Delay 80 + execution 800 × 0.15 = 120 + missed trade 120 + fees 8 = ₹328. Check: paper gain 600 − actual gain (800 × 0.35 − 8 = 272) = 328.' },
{ id: 'q-cm3-1', topic: 'l3-cme',
  stem: 'A market has a dividend yield of 1.5%, buybacks that shrink the share count by 1% a year, expected inflation of 4%, real earnings growth of 3% and a P/E expected to fall 0.5% a year. Its expected return is closest to:',
  options: [
    { text: '9.0%', correct: true },
    { text: '7.0%', tag: 'sign', why: 'Buybacks reduce the share count, which adds to the return: subtract a negative change in shares.' },
    { text: '9.5%', tag: 'formula', why: 'This leaves out the expected fall in the P/E, which takes 0.5% off.' }
  ],
  explain: '1.5% − (−1%) + 4% + 3% − 0.5% = 9.0%.' },
{ id: 'q-cm3-2', topic: 'l3-cme',
  stem: 'In the Grinold-Kroner model, the repricing return comes from:',
  options: [
    { text: 'The expected change in the price-to-earnings ratio', correct: true },
    { text: 'The dividend yield', tag: 'misread', why: 'The dividend yield is part of the income return.' },
    { text: 'Expected inflation', tag: 'input', why: 'Inflation is part of nominal earnings growth.' }
  ],
  explain: 'Expected return = income (dividend yield − change in shares) + earnings growth (inflation + real growth) + repricing (change in P/E).' },
{ id: 'q-ovl-1', topic: 'l3-overlay-derivatives',
  stem: 'A bond portfolio has a basis point value of 80,000. The manager wants to cut it to 50,000 using futures with a basis point value of 500 each. She should:',
  options: [
    { text: 'Sell 60 contracts', correct: true },
    { text: 'Buy 60 contracts', tag: 'sign', why: 'Lowering duration means removing rate exposure, so futures are sold.' },
    { text: 'Sell 100 contracts', tag: 'formula', why: 'This divides the target by the contract BPV. Use the gap: (50,000 − 80,000) ÷ 500.' }
  ],
  explain: '(50,000 − 80,000) ÷ 500 = −60: sell 60.' },
{ id: 'q-ovl-2', topic: 'l3-overlay-derivatives',
  stem: 'An ₹20 crore equity portfolio has a beta of 1.1. To bring beta down to 0.8 with index futures (beta 1, ₹10 lakh a contract), the manager should:',
  options: [
    { text: 'Sell 60 contracts', correct: true },
    { text: 'Buy 60 contracts', tag: 'sign', why: 'Lower beta means less market exposure: sell futures.' },
    { text: 'Sell 220 contracts', tag: 'input', why: 'This uses the current beta, 1.1, instead of the change, 0.8 − 1.1.' }
  ],
  explain: '(0.8 − 1.1) ÷ 1 × ₹20 crore ÷ ₹10 lakh = −60: sell 60.' },
{ id: 'q-pd-1', topic: 'l3-private-debt',
  stem: 'A company worth 250 has senior claims of 150, mezzanine claims of 100 and subordinated claims of 100. Under absolute priority, the subordinated lenders recover:',
  options: [
    { text: '0%', correct: true },
    { text: '71%', tag: 'misread', why: 'This shares the value pro rata across all 350 of claims. Claims are paid in order of priority, not shared.' },
    { text: '50%', tag: 'input', why: 'After the senior 150 and mezzanine 100 are paid, nothing of the 250 is left.' }
  ],
  explain: 'Senior gets 150, mezzanine 100, and the value is used up: subordinated lenders recover nothing.' },
{ id: 'q-pd-2', topic: 'l3-private-debt',
  stem: 'A company worth 120 owes its senior secured lenders 200. Their recovery rate is closest to:',
  options: [
    { text: '60%', correct: true },
    { text: '100%', tag: 'misread', why: 'Being senior gives them first claim, not a guarantee. The value of 120 caps what they get.' },
    { text: '40%', tag: 'sign', why: 'That is their loss rate, not their recovery.' }
  ],
  explain: '120 ÷ 200 = 60%. The senior class is the fulcrum here.' },
{ id: 'q-ps-1', topic: 'l3-private-structures',
  stem: 'An investor puts in 100 and receives 250 five years later. The IRR is closest to:',
  options: [
    { text: '20.1%', correct: true },
    { text: '30.0%', tag: 'formula', why: 'This divides the 150 gain by five years without compounding.' },
    { text: '25.0%', tag: 'input', why: 'This compounds over four years instead of five.' }
  ],
  explain: '2.5^(1/5) − 1 = 20.1%.' },
{ id: 'q-ps-2', topic: 'l3-private-structures',
  stem: 'A fund has called 80, distributed 60 and holds investments valued at 70. Its DPI is closest to:',
  options: [
    { text: '0.75×', correct: true },
    { text: '1.63×', tag: 'misread', why: 'That is TVPI, which adds the 70 still held. DPI counts cash returned only.' },
    { text: '0.86×', tag: 'input', why: 'This divides distributions by the value still held. Divide by paid-in capital, 80.' }
  ],
  explain: 'DPI = 60 ÷ 80 = 0.75×. TVPI = (60 + 70) ÷ 80 = 1.63×.' },
{ id: 'q-ra-1', topic: 'l3-real-assets',
  stem: 'A toll road earns net operating income of ₹45 crore a year and pays debt service of ₹30 crore. Its debt service coverage ratio is:',
  options: [
    { text: '1.50×', correct: true },
    { text: '0.67×', tag: 'formula', why: 'This divides debt service by income. Coverage is income over debt service.' },
    { text: '15', tag: 'misread', why: 'That is the spare income in ₹ crore, not a ratio.' }
  ],
  explain: '45 ÷ 30 = 1.50×.' },
{ id: 'q-ra-2', topic: 'l3-real-assets',
  stem: 'A property earns net operating income of ₹6 crore and similar properties trade at a 7.5% cap rate. Its value is closest to:',
  options: [
    { text: '₹80 crore', correct: true },
    { text: '₹6.45 crore', tag: 'misread', why: 'This grows a year’s income by 7.5%. The cap rate turns income into value: income ÷ cap rate.' },
    { text: '₹0.45 crore', tag: 'formula', why: 'This multiplies income by the cap rate.' }
  ],
  explain: '6 ÷ 0.075 = ₹80 crore.' },
/* ---------- Practice for the topics that teach through cases, so every topic feeds the review list ---------- */
{ id: 'q-dt-1', topic: 'l1-deferred-tax',
  stem: 'In year 1 a company deducts 300 of depreciation for tax but charges 200 in its accounts. The tax rate is 25%. The deferred tax created in year 1 is:',
  options: [
    { text: 'A deferred tax liability of 25', correct: true },
    { text: 'A deferred tax asset of 25', tag: 'sign', why: 'Tax paid now is lower than the accounts suggest, so more tax is owed later. That is a liability, not an asset.' },
    { text: 'A deferred tax liability of 75', tag: 'formula', why: 'This applies the 25% to the whole tax deduction. Only the difference of 100 creates deferred tax.' }
  ],
  explain: 'The temporary difference is 300 − 200 = 100. At 25%, that is a deferred tax liability of 25, which reverses as book depreciation catches up.' },
{ id: 'q-dt-2', topic: 'l1-deferred-tax',
  stem: 'A company accrues a warranty expense of 40 in its accounts, but tax law allows the deduction only when repairs are paid. The tax rate is 30%. The result this year is:',
  options: [
    { text: 'A deferred tax asset of 12', correct: true },
    { text: 'A deferred tax liability of 12', tag: 'sign', why: 'The company pays more tax now than the accounts show and gets the deduction later. That is an asset.' },
    { text: 'A deferred tax asset of 40', tag: 'formula', why: 'This is the expense itself. Deferred tax is the difference times the tax rate.' }
  ],
  explain: '40 × 30% = 12. Tax is paid early on the expense, so the company carries a deferred tax asset until the repairs are paid.' },
{ id: 'q-pcp-1', topic: 'l1-put-call-parity',
  stem: 'A stock trades at 100. A one-year European put with a strike of 100 costs 4.00 and the risk-free rate is 5%. By put-call parity, the one-year call with the same strike should cost closest to:',
  options: [
    { text: '8.76', correct: true },
    { text: '4.00', tag: 'formula', why: 'This assumes the call and put cost the same. They do only when the strike equals the forward price, not the spot price.' },
    { text: '−0.76', tag: 'sign', why: 'This rearranges parity the wrong way round. Call = stock + put − present value of the strike.' }
  ],
  explain: 'c = S + p − X ÷ (1 + r) = 100 + 4 − 100 ÷ 1.05 = 100 + 4 − 95.24 = 8.76.' },
{ id: 'q-pcp-2', topic: 'l1-put-call-parity',
  stem: 'Which position copies the payoff of a long European call?',
  options: [
    { text: 'Buy the put, buy the stock and borrow the present value of the strike', correct: true },
    { text: 'Buy the put, short the stock and lend the present value of the strike', tag: 'sign', why: 'Two of the signs are flipped. Parity says c = S + p − PV(X): long stock, long put, short the bond.' },
    { text: 'Buy the stock and lend the present value of the strike', tag: 'formula', why: 'This drops the put, so it has no floor, and lending has the wrong sign.' }
  ],
  explain: 'From c + PV(X) = S + p, a call equals stock plus put minus a bond paying the strike: buy the stock and the put, and borrow PV(X).' },
{ id: 'q-npv-1', topic: 'l1-npv-irr',
  stem: 'A project costs 1,000 today and pays 600 at the end of each of the next two years. At a 10% cost of capital, its NPV is closest to:',
  options: [
    { text: '41.32', correct: true },
    { text: '200.00', tag: 'formula', why: 'This adds the cash flows without discounting them.' },
    { text: '−41.32', tag: 'sign', why: 'The present value of the inflows, 1,041.32, is more than the cost, so NPV is positive.' }
  ],
  explain: '600 ÷ 1.10 + 600 ÷ 1.10² − 1,000 = 545.45 + 495.87 − 1,000 = 41.32.' },
{ id: 'q-npv-2', topic: 'l1-npv-irr',
  stem: 'Two mutually exclusive projects are evaluated at a 10% cost of capital. Project A has an NPV of 50 and an IRR of 18%. Project B has an NPV of 80 and an IRR of 14%. The company should choose:',
  options: [
    { text: 'Project B, because it adds more value', correct: true },
    { text: 'Project A, because its IRR is higher', tag: 'misread', why: 'IRR can rank projects wrongly when they differ in size or timing. NPV measures the value added.' },
    { text: 'Both projects', tag: 'misread', why: 'Mutually exclusive means only one can be taken.' }
  ],
  explain: 'When NPV and IRR disagree for mutually exclusive projects, follow NPV: B adds 80 against A’s 50.' },
{ id: 'q-wc-1', topic: 'l1-working-capital',
  stem: 'A company collects from customers in 45 days, holds inventory for 60 days and pays suppliers in 30 days. Its cash conversion cycle is:',
  options: [
    { text: '75 days', correct: true },
    { text: '135 days', tag: 'sign', why: 'Payables days are subtracted: time the supplier funds you shortens the cycle.' },
    { text: '15 days', tag: 'formula', why: 'This subtracts inventory days. The cycle is receivable days + inventory days − payable days.' }
  ],
  explain: '45 + 60 − 30 = 75 days.' },
{ id: 'q-wc-2', topic: 'l1-working-capital',
  stem: 'A supplier offers terms of 2/10, net 30. The effective annual cost of skipping the discount and paying on day 30 is closest to:',
  options: [
    { text: '44.6%', correct: true },
    { text: '37.2%', tag: 'formula', why: 'This is the simple annual rate, 2/98 × 365/20. The effective cost compounds over 365/20 periods.' },
    { text: '2.0%', tag: 'misread', why: 'The 2% is earned over just 20 extra days, so its annual cost is far higher.' }
  ],
  explain: '(1 + 2/98)^(365/20) − 1 = 44.6%. Paying 20 days later costs about 2.04% per 20 days.' },
{ id: 'q-sec-1', topic: 'l1-securitization',
  stem: 'A 100 million pool backs three tranches: senior 70 million, mezzanine 20 million and equity 10 million. The pool loses 15 million. The mezzanine tranche loses:',
  options: [
    { text: '5 million', correct: true },
    { text: '3 million', tag: 'formula', why: 'This shares losses pro rata (20% of 15). In a waterfall, the equity tranche takes the first 10 million in full.' },
    { text: '15 million', tag: 'misread', why: 'The equity tranche absorbs the first 10 million before the mezzanine loses anything.' }
  ],
  explain: 'Equity absorbs the first 10 million. The remaining 5 million hits the mezzanine, a quarter of its 20 million. The senior tranche is untouched.' },
{ id: 'q-sec-2', topic: 'l1-securitization',
  stem: 'Mortgage rates fall sharply. The main risk for an investor in a mortgage pass-through security is:',
  options: [
    { text: 'Contraction risk: borrowers refinance and principal comes back early, to be reinvested at lower rates', correct: true },
    { text: 'Extension risk: borrowers slow their prepayments', tag: 'sign', why: 'Extension risk comes when rates rise. Falling rates speed prepayments up.' },
    { text: 'Default risk rises because rates are lower', tag: 'misread', why: 'Lower rates make loans easier to carry. The problem is early repayment, not default.' }
  ],
  explain: 'Falling rates trigger refinancing. Principal returns early, the security’s price gains are capped, and cash must be reinvested at lower yields.' },
{ id: 'q-hf-1', topic: 'l1-hedge-fund-fees',
  stem: 'A fund charges 2 and 20. It starts the year at 100 million and ends at 120 million before fees. The management fee is on starting assets, and the incentive fee is on the gain after the management fee. The investor’s net return is closest to:',
  options: [
    { text: '14.4%', correct: true },
    { text: '14.0%', tag: 'input', why: 'This takes the incentive fee on the gross gain of 20 million. Here it is on the gain after the 2 million management fee.' },
    { text: '18.0%', tag: 'formula', why: 'This deducts only the management fee and forgets the incentive fee.' }
  ],
  explain: 'Management fee 2. Incentive fee 20% × (20 − 2) = 3.6. Total fees 5.6, so the net gain is 14.4 million, or 14.4%.' },
{ id: 'q-hf-2', topic: 'l1-hedge-fund-fees',
  stem: 'A fund unit started at 100, peaked at 110 at the end of last year (when fees were charged), fell to 105, and ends this year at 115. With a 20% incentive fee and a high-water mark, ignoring the management fee, this year’s incentive fee per unit is:',
  options: [
    { text: '1.00', correct: true },
    { text: '2.00', tag: 'formula', why: 'This charges on the whole rise from 105. With a high-water mark, the fee is only on value above the old peak of 110.' },
    { text: '0', tag: 'misread', why: 'The fund has passed its high-water mark, so a fee is due on the part above 110.' }
  ],
  explain: '20% × (115 − 110) = 1.00. The high-water mark stops the fund charging twice for recovering lost ground.' },
{ id: 'q-ts-1', topic: 'l2-time-series',
  stem: 'An AR(1) model is x(t) = 1.2 + 0.4 x(t−1). Its mean-reverting level is:',
  options: [
    { text: '2.0', correct: true },
    { text: '3.0', tag: 'formula', why: 'This divides by the slope. The level is b0 ÷ (1 − b1).' },
    { text: '0.857', tag: 'sign', why: 'This divides by 1 + b1. The level is b0 ÷ (1 − b1).' }
  ],
  explain: '1.2 ÷ (1 − 0.4) = 2.0. Above 2.0 the model predicts a fall, below it a rise.' },
{ id: 'q-ts-2', topic: 'l2-time-series',
  stem: 'Using x(t) = 1.2 + 0.4 x(t−1), with the current value at 5.0, the two-period-ahead forecast is:',
  options: [
    { text: '2.48', correct: true },
    { text: '3.20', tag: 'misread', why: 'This is the one-period forecast. Feed it back in for the second period.' },
    { text: '2.00', tag: 'formula', why: 'This applies 0.4² to 5.0 but adds the intercept only once. Chain the forecast one step at a time.' }
  ],
  explain: 'Step 1: 1.2 + 0.4 × 5.0 = 3.20. Step 2: 1.2 + 0.4 × 3.20 = 2.48. Forecasts drift toward the mean level of 2.0.' },
{ id: 'q-crq-1', topic: 'l3-constructed-response',
  stem: 'A Level III question asks you to “justify your response”. What earns the marks?',
  options: [
    { text: 'The reason your answer is right, tied to specific facts in the case', correct: true },
    { text: 'Restating your answer in more words', tag: 'misread', why: 'Restating adds nothing. Justify means give the reason.' },
    { text: 'A general description of the topic', tag: 'misread', why: 'Generic theory without the case facts rarely earns the justification marks.' }
  ],
  explain: 'Justify means connect your answer to the case: “below average, because she needs the money in two years”.' },
{ id: 'q-crq-2', topic: 'l3-constructed-response',
  stem: 'A question asks you to “recommend” one of three hedging strategies. The strongest answer:',
  options: [
    { text: 'Names one strategy and gives the case-based reason it fits best', correct: true },
    { text: 'Lists the pros and cons of all three without choosing', tag: 'misread', why: 'Recommend asks for a choice. A balanced survey leaves the question unanswered.' },
    { text: 'Names two strategies in case one is wrong', tag: 'misread', why: 'Hedging between answers usually earns nothing: the grader looks for one clear choice.' }
  ],
  explain: 'Recommend means choose one, then say why it suits this client better than the others.' },
{ id: 'q-ips-1', topic: 'l3-ips',
  stem: 'A client needs 150,000 a year from a 3,000,000 portfolio, and expects inflation of 3%. Using the additive method, the required return is:',
  options: [
    { text: '8.0%', correct: true },
    { text: '5.0%', tag: 'misread', why: 'This covers spending but not inflation, so the portfolio would shrink in real terms.' },
    { text: '2.0%', tag: 'sign', why: 'Inflation adds to the return needed. It is not subtracted.' }
  ],
  explain: '150,000 ÷ 3,000,000 = 5%, plus 3% inflation = 8.0%. The multiplicative method gives 1.05 × 1.03 − 1 = 8.15%.' },
{ id: 'q-ips-2', topic: 'l3-ips',
  stem: 'A client has large assets and a long horizon, so her ability to take risk is high. She says losses keep her awake at night. Her overall risk tolerance is best described as:',
  options: [
    { text: 'Below average: the lower of ability and willingness usually governs, while the adviser educates her', correct: true },
    { text: 'Above average, because her ability is high', tag: 'misread', why: 'A portfolio she cannot live with will be abandoned at the worst moment.' },
    { text: 'Average, as the midpoint of the two', tag: 'formula', why: 'Risk tolerance is not an average. The more limiting factor usually sets it.' }
  ],
  explain: 'When willingness is below ability, start from the lower and work on the gap through education, not by overriding her.' },
{ id: 'q-bf-1', topic: 'l3-behavioural',
  stem: 'An investor keeps a losing stock to avoid “locking in” the loss but quickly sells stocks that have gained. This is best described as:',
  options: [
    { text: 'The disposition effect, from loss aversion', correct: true },
    { text: 'Overconfidence', tag: 'misread', why: 'Overconfidence is overrating your own skill or information. This behaviour is about avoiding the pain of realising a loss.' },
    { text: 'Anchoring', tag: 'misread', why: 'Anchoring is sticking to a first number. The pattern here, selling winners and holding losers, is the disposition effect.' }
  ],
  explain: 'Loss aversion makes realising a loss painful, so losers are held too long and winners sold too soon.' },
{ id: 'q-bf-2', topic: 'l3-behavioural',
  stem: 'A wealthy, older client shows strong loss aversion, an emotional bias. The usual approach is to:',
  options: [
    { text: 'Adapt to the bias and build the portfolio around it', correct: true },
    { text: 'Moderate it through education until it disappears', tag: 'misread', why: 'Education works better on cognitive errors. Emotional biases are hard to change.' },
    { text: 'Ignore it, because the client is wealthy', tag: 'misread', why: 'Wealth means the bias is unlikely to endanger her goals, which is why adapting suits her. It is still taken into account.' }
  ],
  explain: 'Emotional biases in a client whose goals are not at risk are usually adapted to. Cognitive errors, and biases that threaten goals, are moderated.' },
{ id: 'q-aa-1', topic: 'l3-asset-allocation',
  stem: 'A pension plan has assets of 100 and liabilities of 90. Over a year assets fall 5% and liabilities rise 2%. The change in surplus is:',
  options: [
    { text: '−6.8', correct: true },
    { text: '−7.0', tag: 'input', why: 'This applies the 2% to 100. The liabilities are 90, so they rise by 1.8.' },
    { text: '−3.0', tag: 'sign', why: 'This treats the liability rise as a gain. Rising liabilities reduce the surplus.' }
  ],
  explain: 'Assets go to 95 and liabilities to 91.8, so the surplus falls from 10 to 3.2: a change of −6.8, or −68%.' },
{ id: 'q-aa-2', topic: 'l3-asset-allocation',
  stem: 'Which factor argues for a wider rebalancing range on an asset class?',
  options: [
    { text: 'Higher transaction costs for that asset class', correct: true },
    { text: 'Higher volatility of that asset class', tag: 'misread', why: 'A more volatile asset drifts further, faster, which argues for a narrower range.' },
    { text: 'Lower correlation with the rest of the portfolio', tag: 'sign', why: 'Low correlation means drift moves the portfolio away from target faster, which argues for a narrower range.' }
  ],
  explain: 'Costly trading makes rebalancing less worthwhile, so a wider band makes sense. Higher volatility and lower correlation both argue for narrower bands.' },
{ id: 'q-ccy-1', topic: 'l3-currency-management',
  stem: 'A foreign asset returns 8% in its own currency, and that currency falls 3% against the investor’s home currency. The return in home currency is:',
  options: [
    { text: '4.76%', correct: true },
    { text: '5.00%', tag: 'formula', why: 'This adds the two returns. They compound: (1.08)(0.97) − 1.' },
    { text: '11.24%', tag: 'sign', why: 'This treats the currency fall as a gain.' }
  ],
  explain: '1.08 × 0.97 − 1 = 4.76%.' },
{ id: 'q-ccy-2', topic: 'l3-currency-management',
  stem: 'Home interest rates are 2% and foreign rates are 5%. An investor hedges by selling the foreign currency one year forward. Ignoring spot moves, the hedge’s roll yield is closest to:',
  options: [
    { text: '−2.9%', correct: true },
    { text: '+2.9%', tag: 'sign', why: 'The higher-yielding currency trades at a forward discount, so selling it forward locks in a lower price than spot.' },
    { text: '0%', tag: 'misread', why: 'Hedging is not free here: it gives up the interest rate gap.' }
  ],
  explain: 'F ÷ S = 1.02 ÷ 1.05 = 0.9714, so the forward is 2.9% below spot. Hedging a higher-yielding currency costs roughly the rate gap.' },
{ id: 'q-tx-1', topic: 'l3-taxes-concentrated',
  stem: '100 is invested at 8% a year for 10 years, with returns taxed every year at 30%. The ending value after tax is closest to:',
  options: [
    { text: '172.4', correct: true },
    { text: '215.9', tag: 'misread', why: 'This ignores tax altogether.' },
    { text: '151.1', tag: 'formula', why: 'This taxes the whole ending value, principal included. Only the return is taxed: grow at 8% × (1 − 0.30) = 5.6%.' }
  ],
  explain: '100 × (1 + 0.08 × 0.70)^10 = 100 × 1.056^10 = 172.4.' },
{ id: 'q-tx-2', topic: 'l3-taxes-concentrated',
  stem: 'An executive holds a large, low-cost-basis stock position. She wants less risk, no immediate capital-gains tax and some upside. Which usually fits best?',
  options: [
    { text: 'A zero-cost collar on the shares', correct: true },
    { text: 'Selling the shares outright', tag: 'misread', why: 'An outright sale cuts risk but triggers the tax she wants to avoid.' },
    { text: 'Buying more of the same stock', tag: 'misread', why: 'This adds to the concentration she wants to reduce.' }
  ],
  explain: 'A collar sets a floor and a cap without selling the shares, so it reduces risk and usually defers the tax. Local tax rules can limit how tight the collar may be.' },
{ id: 'q-eg-1', topic: 'l3-ethics-gips',
  stem: 'A firm wants its strategy composite to include only its best-performing portfolios. Under GIPS:',
  options: [
    { text: 'Not allowed: a composite must include all actual, fee-paying, discretionary portfolios managed to that strategy', correct: true },
    { text: 'Allowed if the selection is disclosed', tag: 'misread', why: 'Disclosure does not cure cherry-picking. Inclusion is required.' },
    { text: 'Allowed for the first five years', tag: 'misread', why: 'The five-year figure is about how much history to show, not which portfolios to include.' }
  ],
  explain: 'Composites exist to stop cherry-picking. Every portfolio that fits the composite definition must be in it.' },
{ id: 'q-eg-2', topic: 'l3-ethics-gips',
  stem: 'A manager uses client brokerage commissions to buy research that helps manage that client’s account. Under the Standards this is:',
  options: [
    { text: 'Permitted, because the research benefits the client whose commissions pay for it', correct: true },
    { text: 'Never permitted', tag: 'misread', why: 'Soft dollars are allowed when they buy research that benefits the client.' },
    { text: 'Permitted, and the commissions may also pay the firm’s office rent', tag: 'misread', why: 'Commissions belong to the client. Office rent benefits the firm, not the client.' }
  ],
  explain: 'Under Standard III(A), client brokerage is the client’s asset. It may pay only for goods and services that help manage that client’s money.' },
{ id: 'q-es-1', topic: 'l3-equity-strategies',
  stem: 'A manager delivers an active return of 2% with tracking error of 4%. The information ratio is:',
  options: [
    { text: '0.50', correct: true },
    { text: '2.00', tag: 'formula', why: 'This divides tracking error by active return. The ratio is active return ÷ active risk.' },
    { text: '0.08', tag: 'formula', why: 'This multiplies the two. The ratio is active return ÷ active risk.' }
  ],
  explain: '2% ÷ 4% = 0.50.' },
{ id: 'q-es-2', topic: 'l3-equity-strategies',
  stem: 'A manager has an information coefficient of 0.05 and makes 100 independent bets a year. By the fundamental law, the expected information ratio is closest to:',
  options: [
    { text: '0.50', correct: true },
    { text: '5.00', tag: 'formula', why: 'This multiplies by breadth. The law uses the square root of breadth.' },
    { text: '0.005', tag: 'formula', why: 'This divides by the square root of breadth. Multiply instead.' }
  ],
  explain: 'IR ≈ IC × √breadth = 0.05 × √100 = 0.50 (before any transfer-coefficient loss).' },
{ id: 'q-bo-1', topic: 'l3-buyouts',
  stem: 'A fund buys a company at 10× EBITDA of 50, funding the 500 price with 300 of debt and 200 of equity. Five years later it sells at 9× EBITDA of 80, with 200 of debt left. The multiple on invested capital is:',
  options: [
    { text: '2.6×', correct: true },
    { text: '3.6×', tag: 'formula', why: 'This uses the whole exit price of 720. The equity gets 720 less the 200 of debt.' },
    { text: '1.44×', tag: 'misread', why: 'This compares enterprise values (720 ÷ 500). The fund’s return is on its equity.' }
  ],
  explain: 'Exit equity = 9 × 80 − 200 = 520. 520 ÷ 200 = 2.6×.' },
{ id: 'q-bo-2', topic: 'l3-buyouts',
  stem: 'The same buyout returns 2.6× its equity over five years with no interim cash flows. The IRR is closest to:',
  options: [
    { text: '21.1%', correct: true },
    { text: '32.0%', tag: 'formula', why: 'This is the simple average gain (160% ÷ 5). IRR compounds: 2.6^(1/5) − 1.' },
    { text: '26.0%', tag: 'misread', why: 'This reads 2.6× as 26%. The multiple needs converting to an annual rate.' }
  ],
  explain: '2.6^(1/5) − 1 = 21.1%.' }
];
