/* Topic: Writing constructed-response answers (Level III). Plan path: written answer.
   Two short prompts with a model answer and marking guide each, plus the habits that earn marks. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const TIPS = '<div class="panel blue" style="padding:12px 14px;margin-bottom:14px"><p style="margin:0 0 6px;font-weight:600">What earns the marks</p><ul class="small" style="margin:0;padding-left:18px">' +
    '<li>Answer the command word. “Recommend” means pick one; “justify” means give the reason from the case.</li>' +
    '<li>Conclusion first, then one or two reasons tied to the client’s numbers.</li>' +
    '<li>Do not copy out the data. The grader already has it.</li>' +
    '<li>Justify your choice on its own merits. Saying why the others fail earns marks only when the question asks for it.</li></ul></div>';
  C['l3-constructed-response'] = {
    titles: { written: 'Recommend, then justify' },
    written: [
      TIPS,
      '<p style="margin:0 0 8px;font-weight:600">Question 1</p><p style="margin:0 0 8px">The Narmada Trust needs a return of at least 5% a year and its board will not accept a standard deviation above 10%.</p>' +
      '<table class="data tight" style="margin-bottom:12px"><thead><tr><th>Mix</th><th>Expected return</th><th>Standard deviation</th></tr></thead><tbody><tr><td>A</td><td>6.5%</td><td>12%</td></tr><tr><td>B</td><td>5.6%</td><td>8%</td></tr><tr><td>C</td><td>4.5%</td><td>5%</td></tr></tbody></table>',
      el => window.Written(el, {
        prompt: 'Recommend the most appropriate mix for the trust and justify your recommendation. (Aim for 40 words or fewer.)',
        limit: 40,
        model: 'Mix B. Its expected return of 5.6% meets the trust’s 5% requirement, and its 8% standard deviation is within the board’s 10% limit.',
        points: ['Recommends Mix B', 'Shows B’s 5.6% return meets the 5% requirement', 'Shows B’s 8% risk is within the 10% limit', 'Leads with the conclusion and does not copy out the whole table']
      }),
      '<p style="margin:18px 0 8px;font-weight:600">Question 2</p><p style="margin:0 0 8px">A client, 70, has just sold a business. Her advisor proposes moving all ₹10 crore into a single high-yield bond fund because “it pays the most income”.</p>',
      el => window.Written(el, {
        prompt: 'State whether the proposal is appropriate and justify your answer with one reason. (Aim for 40 words or fewer.)',
        limit: 40,
        model: 'Not appropriate. Putting the whole ₹10 crore into one high-yield fund concentrates her in one asset class with significant credit risk, which does not suit a 70-year-old who needs her capital to last.',
        points: ['States clearly that it is not appropriate', 'Gives a reason tied to concentration or credit risk', 'Ties the reason to the client (age, need for capital to last)']
      })
    ]
  };
})();
