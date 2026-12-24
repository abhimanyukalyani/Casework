/* Topic: Behavioural finance (Level III). Plan path: client case file, then a written answer.
   One client, three habits. Spot the main bias in each, classify it, and choose between adapting to it
   and moderating it. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  C['l3-behavioural'] = {
    titles: { casefile: 'Arjun Menon’s file', written: 'Write the recommendation' },
    casefile: [el => window.CaseFile(el, {
      intro: 'Open each note, then answer. Biases overlap, so look for the one the evidence points to most directly, and remember that the response depends on the bias and on how much the client can afford to be wrong.',
      docs: [
        { title: 'Client profile', html: 'Arjun Menon, 62, retired engineer in Kochi. Portfolio ₹4.2 crore. His pension and rental income cover all his living costs; he spends nothing from the portfolio. Goal: leave money to his two children.' },
        { title: 'Note from the review meeting', html: 'Arjun bought Shivalik Pharma at ₹800 three years ago. It trades at ₹520 after a failed drug trial. Asked about it, he said: “I’ll sell when it gets back to 800. Selling now would make the loss real.” His other holdings are diversified funds.' },
        { title: 'Note on his savings', html: 'Arjun keeps ₹15 lakh in fixed deposits earning 7% labelled “granddaughter’s college”, while carrying a ₹3 lakh credit card balance at 36% a year. He says the deposit money “isn’t for spending”.' }
      ],
      questions: [
        { ask: 'Which bias best explains Arjun’s refusal to sell Shivalik Pharma?', options: [
          { t: 'Loss aversion', ok: true, why: 'He feels the loss more than an equal gain and avoids “making it real”, so he holds a loser hoping to break even. This is the disposition effect, driven by loss aversion.' },
          { t: 'Anchoring', ok: false, why: 'The ₹800 is a reference point, but what drives the decision is his reluctance to realise a loss, not a forecast anchored on 800.' },
          { t: 'Confirmation bias', ok: false, why: 'Nothing in the note shows him seeking information that supports his view. He simply refuses to crystallise the loss.' }
        ] },
        { ask: 'How should the adviser respond to that bias?', options: [
          { t: 'Mostly adapt: it is an emotional bias, and his wealth far exceeds his needs, so the harm is limited', ok: true, why: 'Emotional biases are hard to correct, so advisers tend to adapt to them, all the more when the client can afford the cost. A gentle step, such as selling in stages or pairing the sale with a tax benefit, still helps.' },
          { t: 'Moderate: every bias should be corrected', ok: false, why: 'Moderating suits cognitive biases, or emotional ones that threaten a client’s needs. Arjun’s living costs are covered, so pushing hard risks the relationship for little gain.' },
          { t: 'Adapt, because loss aversion is a cognitive bias', ok: false, why: 'Loss aversion is emotional, not cognitive. Cognitive biases come from faulty reasoning and are usually moderated with better information.' }
        ] },
        { ask: 'What best describes the fixed deposit and credit card habit?', options: [
          { t: 'Mental accounting, a cognitive bias to moderate by showing him the cost of the card debt', ok: true, why: 'He treats money differently by its label. Paying 36% to protect a deposit earning 7% costs him about ₹87,000 a year on ₹3 lakh. Information can fix a cognitive bias, and the case for change is clear.' },
          { t: 'Self-control bias, to adapt to', ok: false, why: 'He is not failing to save; he is refusing to use savings because of their label. That is mental accounting.' },
          { t: 'Framing bias, to adapt to', ok: false, why: 'Framing is about how a choice is presented. Here the error is putting money into separate jars, and it is costly enough to correct.' }
        ] }
      ] })],
    written: [el => window.Written(el, {
      prompt: 'In 60 words or fewer: identify the main bias in Arjun’s Shivalik Pharma decision, classify it, and recommend how his adviser should respond. Justify your recommendation.',
      limit: 60,
      model: 'Loss aversion: Arjun holds Shivalik to avoid realising a loss. It is an emotional bias, so it is hard to correct. Because his pension and rent cover his spending and the portfolio is large, the adviser should mainly adapt, for example by agreeing to sell in stages or to use the loss to offset taxable gains, rather than forcing a sale.',
      points: ['Names loss aversion (or the disposition effect it drives)', 'Classifies it as an emotional bias', 'Recommends adapting rather than moderating', 'Justifies the choice with his wealth relative to his needs', 'Gives a specific, practical step such as staged selling or using the loss for tax']
    })]
  };
})();
