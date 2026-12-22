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
  explain: 'The bullet would be exactly covered, since it sits at the pivot. The barbell’s spread of cash flows around the horizon is what exposes it, which is why the third condition is to keep convexity as low as possible.' }
];
