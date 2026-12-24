/* Topic: Investment policy statement (Level III). Plan path: client case file, then a written answer.
   Build the policy one constraint at a time: return, risk (ability vs willingness), liquidity. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const reqReturn = (spend, infl) => (1 + spend) * (1 + infl) - 1;
  window.IPS = { reqReturn };
  C['l3-ips'] = {
    titles: { casefile: 'Dr Lakshmi Rao’s file', written: 'Write her return and risk objectives' },
    casefile: [el => window.CaseFile(el, {
      intro: 'Read the file, then set her policy one piece at a time. Work out the return she needs before deciding how much risk she should take.',
      docs: [
        { title: 'Client profile', html: 'Dr Lakshmi Rao, 55, surgeon in Hyderabad. Portfolio ₹3 crore. Her salary is high and secure until she retires at 65. From the portfolio she wants ₹12 lakh a year (4% of it) to fund a charity she runs, rising with inflation, which she expects at 5% a year. She wants the portfolio’s real value kept intact.' },
        { title: 'Interview notes', html: '“In 2020 my portfolio fell 18% and I sold half of it near the bottom. I couldn’t sleep. I never want to see a drop like that again.” She has no debts and owns her home.' },
        { title: 'Upcoming needs', html: 'Her daughter’s wedding in two years will cost about ₹40 lakh, to be paid from the portfolio.' }
      ],
      questions: [
        { ask: 'What nominal return does the portfolio need each year?', options: [
          { t: 'About 9.2%: (1.04 × 1.05) − 1, so she can spend 4% and keep pace with 5% inflation', ok: true, why: 'Right. Adding the two (9%) is a fair approximation; compounding them gives 9.2%. Show the formula in the exam.' },
          { t: '4%, her spending rate', ok: false, why: 'Spending 4% with no growth would let inflation erode the portfolio’s real value, which she wants kept intact.' },
          { t: '5%, the inflation rate', ok: false, why: 'Matching inflation keeps the value intact only if she spends nothing.' }
        ] },
        { ask: 'What is her overall risk tolerance?', options: [
          { t: 'Below average: her ability to take risk is high, but her willingness is low, as her 2020 selling shows', ok: true, why: 'Ability is high (secure income, long horizon, no debt); willingness is low. Where they conflict, the policy usually follows the lower of the two, while the adviser explains the cost of being too cautious.' },
          { t: 'Above average, because her ability to take risk is high', ok: false, why: 'Ability is only half the picture. A client who sells in a panic turns paper losses into real ones.' },
          { t: 'Average, splitting the difference', ok: false, why: 'The exam expects a reasoned call, not an average. With a clear history of panic selling, willingness governs.' }
        ] },
        { ask: 'How should the policy handle the wedding?', options: [
          { t: 'As a liquidity need: keep about ₹40 lakh in low-risk, liquid assets for the next two years', ok: true, why: 'A known outflow in a short horizon should not depend on markets. Set it aside and invest the rest for the long term.' },
          { t: 'Ignore it: her salary will cover it', ok: false, why: 'The file says it will be paid from the portfolio.' },
          { t: 'Invest it in equities to grow it before the wedding', ok: false, why: 'Two years is too short for money that must be there on a date. A fall like 2020’s would leave a gap.' }
        ] }
      ] })],
    written: [el => window.Written(el, {
      prompt: 'In 80 words or fewer, write the return objective and the risk objective of Dr Rao’s investment policy statement. Justify each.',
      limit: 80,
      model: 'Return: about 9.2% a year, (1.04 × 1.05) − 1, to fund ₹12 lakh (4%) for the charity, rising with 5% inflation, while keeping the portfolio’s real value intact. Risk: below average. Her ability is high, given secure income to 65, a long horizon and no debt, but her willingness is low: she sold in a panic after an 18% fall in 2020. Willingness governs; the adviser should explain the cost of too much caution.',
      points: ['States the required return of about 9.2% (or 9% approximate) with the calculation', 'Links the return to her 4% spending and 5% inflation', 'States below-average overall risk tolerance', 'Assesses ability as high, with a reason (income, horizon or no debt)', 'Assesses willingness as low, with the 2020 panic selling as evidence', 'Explains why the lower of the two governs']
    })]
  };
})();
