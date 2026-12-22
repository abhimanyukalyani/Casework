/* Level II Ethical and Professional Standards, Learning Module 6: Guidance for Standard V: Investment Analysis, Recommendations, and Actions.
   Original teaching text written for this site. */
LESSON('r2-ethics-06', {
  minutes: 90,
  why: 'Standard V is about the work itself: doing enough homework before you recommend or trade, telling clients honestly what you did and what could go wrong, and keeping the papers that prove it. It appears often in Level II vignettes because research, models, fund selection and client reports are what most members do all day. This chapter teaches each part of the Standard in plain words, then trains the judgement with worked cases, so that you can say what was breached, why, and what should have happened instead.',
  before: ['r1-ethics-07', 'r2-ethics-01'],
  outcomes: [
    'Apply the duties on diligence, client communication and record keeping to specific situations involving investment analysis, recommendations and actions, and decide whether a breach has occurred and why',
    'Recommend practices and procedures, for an individual and for a firm, that prevent breaches of these duties'
  ],
  sections: [
    { id: 'three-parts', h: 'The three parts of Standard V and how they fit together', los: [0], blocks: [
      { p: 'Standard V follows an investment idea through its life. First you do the work. Then you explain the work to the people who rely on it. Then you keep the evidence. Each stage has its own part of the Standard, and each can be breached on its own, even when the other two are handled perfectly.' },
      { fig: { type: 'flow', title: 'Standard V follows one investment idea from start to finish', steps: [
        ['V(A) Do the work', 'Diligence and a reasonable basis'],
        ['V(B) Explain it', 'Services, costs, process, risks, facts and opinions'],
        ['V(C) Keep the proof', 'Records that support what you did and said']
      ] } },
      { def: ['V(A) Diligence and Reasonable Basis', 'Before you analyse, recommend or trade, work with care, independence and thoroughness, and have a sound reason, backed by suitable research, for what you do.'] },
      { def: ['V(B) Communication with Clients and Prospective Clients', 'Tell clients what service they are getting and what it costs, how you choose investments and when that changes, what the main limits and risks are, which factors mattered most, and which statements are facts and which are opinions.'] },
      { def: ['V(C) Record Retention', 'Build and keep suitable records that support your analysis, your recommendations, your actions and your investment-related messages to clients.'] },
      { h3: 'Whom it covers' },
      { p: 'It covers every member and candidate whose work touches an investment decision. That includes analysts and portfolio managers, but also advisers who pass on somebody else’s research, consultants who pick managers, model builders, and salespeople who recommend products. "I did not write the report" is not an exit. If you put a recommendation in front of a client, you need a basis for it.' },
      { h3: 'The version you are tested on' },
      { p: 'The exam uses the Code and Standards that took effect in January 2024. For Standard V the change to know is in V(B): it now asks you to disclose the **nature of the services** you provide and to give clients **information about the costs** of those services. Older question banks may treat costs as good practice only. In the current version, silence about costs is a V(B) problem by name.' },
      { h3: 'Where Standard V stops and its neighbours begin' },
      { table: { caption: 'Neighbouring Standards that vignettes mix with Standard V', head: ['The problem', 'Main Standard', 'How to tell'], rows: [
        ['The work behind the idea was thin', 'V(A)', 'Ask what was done before the recommendation'],
        ['The idea is sound but wrong for this client', 'III(C) Suitability', 'Ask about the client’s needs, not the research'],
        ['A true picture was left incomplete', 'V(B)', 'Ask what the client was not told about process, risk or cost'],
        ['A statement was false, or somebody else’s work was passed off as your own', 'I(C) Misrepresentation', 'Ask whether a reader would be misled about facts or authorship'],
        ['The person lacked the skill for the job', 'I(E) Competence', 'Ask about knowledge and ability, not effort on this one task'],
        ['The files belonged to the old firm and left with the analyst', 'V(C) and IV(A) Loyalty', 'Ask who owns the records and who agreed'],
        ['A tie or payment could bend the advice', 'VI(A) and I(B)', 'Ask who gains from the advice']
      ] } },
      { p: 'One set of facts can break two Standards. A report that states a guess as a fact fails V(B), and if the writer knew it was untrue it also fails I(C). In a vignette, name the Standard that fits the heart of the problem first.' },
      { trap: 'Do not judge by the result. A recommendation that made money can breach V(A), and one that lost half its value can be fully compliant. The Standard looks at what was done and known when the decision was made.' },
      { key: 'Do the work, explain the work, keep the proof: V(A), V(B) and V(C) are separate duties, and passing one does not excuse failing another.' }
    ] },

    { id: 'enough-work', h: 'V(A): how much work is enough', los: [0], blocks: [
      { p: 'A **reasonable basis** means that a careful professional, looking at what you had in front of you on the day, would agree that the conclusion followed from it. It does not mean certainty, and it does not mean that every fact in the world was collected. It means that you gathered what mattered, tested it, and reasoned honestly from it to the conclusion.' },
      { p: 'Clients pay professionals because they cannot do this work themselves. That is why the duty applies to every step: to the analysis, to the recommendation, and to the trade itself.' },
      { h3: 'The amount of work depends on the job' },
      { p: 'No fixed list applies to everybody. The work needed depends on your role, on the product, on how much of the decision rests on you, and on how your firm supports you. An analyst who starts coverage of a company carries a heavier load than an adviser who passes on that firm’s finished research to a client whom it suits.' },
      { table: { caption: 'The same duty, scaled to the role', head: ['Role', 'What a sound basis usually looks like'], rows: [
        ['Company analyst', 'Accounts and their notes, business and industry, competitors, valuation with tested assumptions, discussion with management treated as one source among several'],
        ['Adviser using the firm’s research', 'Reads and understands the research, knows how it was produced, has no reason to doubt it, then checks that it suits the client'],
        ['Portfolio manager using a model', 'Understands what drives the model, its assumptions and when it is likely to fail'],
        ['Consultant choosing a manager', 'Checks people, process, controls, returns and whether the manager sticks to the stated strategy'],
        ['Model builder', 'Tests data, code, assumptions and extreme scenarios to a higher standard than the user']
      ] } },
      { h3: 'What to look at' },
      { p: 'For a typical company or security, the following points are the usual ingredients. You will rarely need all of them, but if one that clearly matters is missing, the basis is weak.' },
      { list: [
        '**The issuer:** its business, finances, history, management, and where it stands in its cycle.',
        '**The industry and economy:** demand, competition, regulation, interest rates and currency where they matter.',
        '**The security itself:** its rank, terms, liquidity, fees and tax features, not just the company behind it.',
        '**The price:** what is already built into it, using more than one valuation method if one method is fragile.',
        '**What could prove you wrong:** the two or three assumptions that carry the conclusion, and what happens if they fail.',
        '**The quality of the information:** who produced it, when, and whether they had a reason to colour it.'
      ] },
      { h3: 'Diligence, independence and thoroughness' },
      { p: 'These three ideas are close, but each catches a different failing. **Diligence** is effort: you kept going until the important questions had answers. **Independence** is a free mind: the conclusion came from the evidence, not from an issuer, a boss or a deal team. **Thoroughness** is coverage: you did not leave out a part of the picture that you knew, or should have known, would matter.' },
      { h3: 'Time pressure and new issues' },
      { p: 'Deadlines are where this duty is most often broken. A new issue, a fast sale or a competitor’s report creates pressure to publish now. The Standard does not relax because the clock is running. If the time available allows only a partial look, there are two honest routes: wait, or say no more than your work supports. The second is only open if what is left can truly stand on its own.' },
      { h3: 'Keeping the basis alive' },
      { p: 'A reasonable basis can expire. If a company loses its largest customer in June, a buy recommendation written in March no longer rests on the facts. The duty then is to review, and to update or withdraw the recommendation. Leaving a stale recommendation on the system, while knowing that its foundations have moved, is a failing of its own.' },
      { trap: 'Meeting management is not the same as diligence. A long interview with the chief executive gives you one interested party’s version. It counts only when it is checked against accounts, customers, competitors or other outside evidence.' },
      { key: 'Enough work means that a careful professional in your role, seeing what you had on the day, would agree that the conclusion followed: scaled to the job, but never skipped because of time.' }
    ] },

    { id: 'others-research', h: 'V(A): relying on research done by somebody else', los: [0], blocks: [
      { p: 'Nobody does everything alone. The Standard lets you rely on others, as long as you have good reason to believe that their work is sound. The duty changes shape: instead of doing all the research, you check the research.' },
      { def: ['Secondary research', 'Research produced by somebody else inside your own firm, such as a report from the firm’s analysts that you pass to a client.'] },
      { def: ['Third-party research', 'Research produced outside your firm, for example by a broker, a data vendor, an independent research house or a ratings provider.'] },
      { h3: 'Four things to test' },
      { list: [
        '**Assumptions:** what does the conclusion rest on, and are those inputs sensible?',
        '**Rigour:** was the analysis careful, or does it jump from a headline to a target price?',
        '**Date:** is it still current? Has something happened since that changes the picture?',
        '**Objectivity:** who paid for it, and does the writer gain if you agree?'
      ] },
      { tip: 'Remember the four tests as **ARDO**: Assumptions, Rigour, Date, Objectivity. If a vignette gives you a detail about outside research, it is usually there to fail one of these four.' },
      { h3: 'Relying on your firm’s approval' },
      { p: 'Many firms have a committee or a senior person who approves outside sources. An individual can normally rely on that approval, because repeating it for every report would be a waste. But the approval covers the source, not every page it will ever publish. The moment you have reason to doubt a specific piece of work, the approval no longer protects you. You must then check, ask, or not use it.' },
      { h3: 'Say whose work it is' },
      { p: 'If you use another firm’s analysis, name it. Presenting it as your own is a misrepresentation under Standard I(C), taught in the Standard I chapter. It also hides something from the client that V(B) wants visible: how the recommendation was really reached.' },
      { h3: 'Research paid for by the issuer' },
      { p: 'Some companies, often small ones, pay a research house to write about them. Such a report can contain useful facts, but its objectivity is in doubt from the first line. You may read it. You may not lean on it as your basis unless you have tested its claims yourself, and if you pass it on you must make plain who paid.' },
      { h3: 'Newsletters, forums and computer-written summaries' },
      { p: 'The same tests apply to newer sources. A forum post, a popular newsletter or a summary written by an artificial intelligence tool is only as good as the evidence under it. A tool may state a figure with full confidence and be wrong. Using it to find questions, or to speed up reading, is fine. Using it as the reason for a recommendation, without going back to the original accounts and documents, is not a reasonable basis.' },
      { key: 'You may rely on others’ research if you have checked, or your firm has checked, its assumptions, rigour, date and objectivity, but any specific reason to doubt it puts the duty straight back on you.' }
    ] },

    { id: 'models', h: 'V(A): quantitative models and testing their inputs', los: [0], blocks: [
      { p: 'A model is a machine for turning assumptions into numbers. It is easy to forget the assumptions, because the output looks so exact. V(A) applies to model-based decisions in full: "the model said so" is a description of what happened, not a reasonable basis.' },
      { h3: 'What users must know, and what builders must know' },
      { p: 'You do not need to be able to rebuild a model to use it. You do need to understand what it is trying to capture, which inputs drive it, what it assumes, and in which conditions it is likely to break. You must be able to explain that in plain words to a client. If you cannot, you are not ready to use it for clients.' },
      { p: 'Those who **build** or oversee models carry more. They must test the data, the logic and the code, try values outside the ones seen in the past, correct errors before release, and tell users what the limits are. A builder who releases an untested model has breached V(A) even if a portfolio manager makes the final trade.' },
      { h3: 'Four questions about inputs' },
      { list: [
        '**Where did the data come from?** Is the source reliable, and does it still include companies that failed?',
        '**What period does it cover?** A sample drawn only from calm years knows nothing about crises.',
        '**Was it knowable then?** A past test may only use what an investor could have seen on that date.',
        '**What happens at the edges?** Push the key inputs well past their history and look at what the output does.'
      ] },
      { p: '**Survivorship bias** is what you get when a database holds only the companies that still exist: the failures have vanished, so the past looks better than it was. **Look-ahead bias** is using information that was not yet public on the test date. Both make a backtest, which is a rehearsal of a strategy on past data, look better than any investor could have achieved.' },
      { worked: { title: 'Worked example: a backtest that falls apart', setup: 'A quant analyst reports that a small-company strategy earned 14.0% a year in a backtest, against 9.0% for the index. The claimed advantage is 5.0% a year. A reviewer finds three flaws. (1) Each year the screen would have bought 50 companies, but the database holds only the 45 that survived. The 5 missing ones returned −22.0% on average. (2) The test buys on 31 December using year-end accounts that were published months later. Delaying the purchase until publication lowers the return by 0.9% a year. (3) The strategy replaces 80% of its holdings each year, and each replacement costs 1.25% to sell the old share and buy the new one. No costs were deducted.',
        steps: [
          'Repair survivorship first. Weighted average of all 50 companies: `(45 × 14.0 + 5 × (−22.0)) ÷ 50 = 520 ÷ 50 = **10.4%**`',
          'Repair look-ahead: `10.4 − 0.9 = **9.5%**`',
          'Work out dealing costs: `80% × 1.25% = **1.0%**` a year',
          'Deduct them: `9.5 − 1.0 = **8.5%**`',
          'Compare with the index: `8.5 − 9.0 = **−0.5%**` a year'
        ],
        answer: 'The advantage of 5.0% a year becomes a shortfall of 0.5% a year. Nothing about the strategy changed; only the honesty of the inputs did. A manager who launched it on the first number would have had no reasonable basis, because each flaw could have been found by asking how the data was built.' } },
      { fig: { type: 'bars', title: 'Backtest return per year as each flaw is repaired', unit: '%', dp: 1, items: [['As first reported', 14.0], ['With failed companies put back', 10.4], ['With publication delay', 9.5], ['After dealing costs', 8.5], ['Index for comparison', 9.0]] } },
      { h3: 'Trying until something works' },
      { p: '**Data mining** is testing many ideas on the same history and keeping the winner. Suppose 40 unrelated and worthless rules are each tested at the 5% significance level. On average `40 × 5% = 2` of them will look significant by luck. The chance that at least one does is `1 − 0.95^40 = 87.1%`. So a good-looking result means little unless you know how many others were thrown away. Ask for the count, and ask for a test on data that was not used to find the rule.' },
      { h3: 'Inputs from calm years' },
      { p: 'A model can be correct in its formula and still be useless because of its inputs. Take a note backed by consumer loans, where other investors absorb the first 4% of losses. With inputs from five calm years, 2% of loans default and 60% is recovered, so the loss is `2% × (1 − 0.60) = 0.8%` and the note looks safe.' },
      { p: 'Now test a recession: 12% default and 35% is recovered. The loss is `12% × (1 − 0.35) = 7.8%`, far past the 4% cushion. V(A) asks for this test before you buy. V(B) then asks you to tell clients what it showed.' },
      { trap: 'If the vignette says that a member "did not fully understand" a model but relied on it because a colleague or vendor did, that is the breach. Trust in the person is not the same as knowing the model’s assumptions and limits.' },
      { key: 'Users of a model must understand its assumptions and limits; builders must test data, logic and extreme inputs; a result built on survivors, hindsight or calm years is no basis at all.' }
    ] },

    { id: 'external-advisers', h: 'V(A): choosing and watching external advisers', los: [0, 1], blocks: [
      { p: 'Firms often hire others to run part of the money: a **sub-adviser** for a foreign market, a fund manager inside a pension plan, a specialist in private loans. Choosing the adviser is itself an investment decision, so it needs its own reasonable basis. You can hand over the stock picking. You cannot hand over the duty to choose with care.' },
      { h3: 'What to check before hiring' },
      { list: [
        '**Ethics:** does the adviser have a written code, and is it followed in practice?',
        '**Compliance and controls:** who checks trades, prices and limits, and is that person independent of the traders?',
        '**Returns:** how were the published figures calculated, do they cover all comparable accounts, and has anybody outside verified them?',
        '**Strategy:** do past holdings match the strategy that the adviser describes?',
        '**People and resources:** who really makes the decisions, and what happens if that person leaves?',
        '**Fees and terms:** what will clients pay in total, and how quickly can the money come back?'
      ] },
      { p: 'The central idea is that past returns are one item on the list, not the list. Returns tell you what happened. They do not tell you whether it was skill, hidden risk, or a mistake in the calculation.' },
      { h3: 'Watching after hiring' },
      { p: 'A sound choice can become an unsound one. The adviser’s star manager may leave, the strategy may drift, or a regulator may step in. So the review repeats on a set timetable, and also when something happens. **Style drift**, which means that holdings slowly move away from the described strategy, is a favourite in vignettes because it is only visible to someone who looks at the holdings.' },
      { h3: 'Specialist mandates' },
      { p: 'The same duty applies to any type of asset. When a mandate lies outside your firm’s usual field, for example insurance-linked bonds or farmland, the need for a careful selection process is greater, since your own instincts are of less help. If nobody at the firm can judge the field, hire independent help or do not enter it.' },
      { trap: 'Watch for a selection based on fame, on a large asset base, on a friendly tie, or on a competitor’s choice. "Two of the largest pension plans use them" is not diligence: those plans have different needs, and you do not know what they checked.' },
      { key: 'Hiring an adviser moves the work, not the responsibility: check ethics, controls, returns and faithfulness to strategy before hiring, and keep checking on a timetable.' }
    ] },

    { id: 'group-and-breadth', h: 'V(A): group decisions, disagreement, and every kind of asset', los: [0], blocks: [
      { p: 'Much research carries a team’s name. A committee may reach a view that one member does not share. Does that member have to resign from the report? Usually not. The question is whether the group’s view has a **reasonable basis**, not whether everybody agrees with it.' },
      { h3: 'The test for a dissenter' },
      { p: 'Investment opinions are judgements. Two careful people can look at the same evidence and disagree. If you believe the group did proper work and reached a view that a reasonable person could hold, you may leave your name on it. You should put your own view on file, so that your position is on record.' },
      { p: 'If you believe that the group’s view does **not** have a proper basis, because evidence was ignored, numbers were wrong or the conclusion was fixed in advance, then disagreement is not enough. Raise it, and ask for your name to be taken off if it is not put right.' },
      { fig: { type: 'sides', title: 'When your team reaches a view you do not share', left: ['Sound work, different judgement', ['The research was careful', 'You weigh the evidence differently', 'Keeping your name on it is allowed', 'Put your own view on file']], right: ['Unsound work', ['Evidence was skipped or bent', 'The conclusion does not follow', 'Raise it with the team and a supervisor', 'Take your name off if it is not repaired']] } },
      { h3: 'All assets, all actions' },
      { p: 'The duty is not only about shares. It covers bonds, funds, real estate, private equity, private loans, commodities, currencies, derivatives, structured products and digital assets. It covers buying, holding and selling. It also covers a recommendation to do nothing, and a recommendation to move money from one account or product to another.' },
      { p: 'What changes across assets is where the work goes. The table shows the point that people tend to skip in each case.' },
      { table: { caption: 'The question that is easiest to skip, by asset', head: ['Asset', 'Easily skipped', 'Why it matters'], rows: [
        ['Investment-grade bond', 'Reading the terms, not only the rating', 'A call feature or weak covenant changes the return'],
        ['Index fund', 'How closely it tracks, and what it costs', 'Two funds on one index can differ every year'],
        ['Private fund', 'How values are set and when money can leave', 'Smooth values can hide risk'],
        ['Currency hedge', 'What the hedge costs and when it must be renewed', 'A sound view can be lost to the cost of carrying it'],
        ['Structured product', 'Who owes the payment', 'If the issuer fails, the formula is worthless'],
        ['Digital asset', 'Who holds it, and how the price is formed', 'Loss of custody can be total']
      ] } },
      { trap: 'A vignette may show a member who disagrees with a buy rating, says so in a meeting, and leaves their name on the report. If the group’s work was sound, there is no breach. Many candidates mark it as one because it feels two-faced.' },
      { key: 'You may stand behind a group view that you do not share, provided it has a reasonable basis; if it does not, have it repaired or have your name removed. The duty covers every asset and every action, including doing nothing.' }
    ] },

    { id: 'va-cases', h: 'V(A): five worked cases', los: [0], blocks: [
      { p: 'Read each case in the same order: what was decided, what work stood behind it, was there a warning sign, and what would a careful colleague have done? Everyone here is invented. Models and group reports get their own case in the vignette at the end.' },
      { worked: { title: 'Case 1: the weekend report', setup: 'Oona Falk, CFA, covers logistics shares at Brackwater Securities. On Friday the firm wins a role in a share sale by Polar Ledge, a cold-storage company. The sales head wants a buy report by Monday. Falk has never covered the company. She reads the company’s own presentation, speaks to its finance director for 40 minutes, copies the forecast from the presentation and publishes a buy. Did she breach V(A)?',
        steps: [
          'The decision: a buy recommendation, sent to clients, on a company she has just met',
          'The work: one presentation and one interview, both from the company that is selling shares',
          'What is missing: past accounts and their notes, competitors, customer concentration, an independent forecast, a valuation test',
          'The pressure: the deadline explains the short cut but does not excuse it',
          'There is also pressure on her independence, which belongs to Standard I(B), but thin work alone settles V(A)'
        ],
        answer: 'Breach. She should have told the sales head that a rating was not possible by Monday, done the research, and published when it was ready. If clients needed something at once, a purely factual description of the sale, with no rating and no forecast of her own, was the most she could support.' } },
      { worked: { title: 'Case 2: the approved source with an old number', setup: 'Kemal Duru, CFA, advises private clients. His firm’s research panel has approved Gantry Research as an outside source. Duru is about to recommend a timber company from a Gantry report. He notices that the report values the forests at the timber price of two years ago, though the price has since fallen by about a third. He recalls that Gantry is approved and sends the recommendation. Did he breach V(A)?',
        steps: [
          'Start with the general rule: relying on a source that the firm has vetted is normally fine',
          'Look for a reason to doubt this particular report: he saw an outdated price himself',
          'Decide whether the input matters: a forest company’s value depends heavily on the timber price, so it does',
          'Once he had a specific doubt, the firm’s general approval could not carry him'
        ],
        answer: 'Breach. He should have asked Gantry or his own research panel about the price, reworked the value with a current one, or not used the report. Without the discovery, his reliance on the approved source would have been acceptable.' } },
      { worked: { title: 'Case 3: careful work, bad outcome', setup: 'Ines Valcourt, a CFA charterholder, spends a month on Merrow Tiles. She studies five years of accounts, visits two plants, talks to three distributors, models a mild and a severe housing slowdown, and publishes a buy that sets out the housing risk. Eight weeks later a fire destroys the main plant and the shares fall 55%. A client complains that she had no basis. Did she breach V(A)?',
        steps: [
          'Judge at the date of the report, not eight weeks later',
          'The work covered the company, its customers, the industry and bad scenarios',
          'The loss came from an event that no reasonable analysis would have forecast',
          'The size of the loss is not evidence about the quality of the work'
        ],
        answer: 'No breach. What she must do now is review the recommendation at once, because the fire has removed part of its basis, and tell clients of any change.' } },
      { worked: { title: 'Case 4: right for the wrong reason', setup: 'Marcus Tyne, a Level II candidate, runs a small client portfolio. A friend who trades for a living says that Orbell Metals is "about to run". Tyne looks at a price chart, sees it rising, and buys for the client. The shares gain 40% in a month. The client is delighted. Did Tyne breach V(A)?',
        steps: [
          'The work: one friend’s opinion and a glance at a chart',
          'Could a careful professional defend it on the day? No: nothing is known about the business, the price or the risk',
          'The gain does not repair the missing work',
          'A happy client does not either: the client did not know how the decision was made'
        ],
        answer: 'Breach. He should have treated the friend’s remark as a prompt to start research. Notice too that if the friend’s remark had rested on inside information, Standard II(A) would be in play. That is a separate question from V(A).' } },
      { worked: { title: 'Case 5: the manager with the famous name', setup: 'Leda Okonjo, CFA, advises the pension plan of a bus company on hiring a private credit manager. She recommends Sable Arch Capital because its founder is well known and its fact sheet shows 11% a year with almost no down months. She does not ask how loans are valued, who checks the values, or whether the returns are audited. The plan invests. Did she breach V(A)?',
        steps: [
          'The decision is the choice of an adviser, which needs its own basis',
          'She used fame and returns, the two easiest and weakest items on the list',
          'The very smooth returns are a warning: loans with no market price are valued by the manager, so smoothness may come from the valuation method',
          'She did not look at ethics, controls, valuation, verification or fit with the described strategy'
        ],
        answer: 'Breach, whether or not Sable Arch turns out to be honest. She should have sent a due diligence questionnaire, spoken to the auditor and administrator, tested a sample of loan values, read the terms on taking money out, and written up why this manager beat the alternatives.' } },
      { key: 'In every V(A) case, look past the result and the excuse, list the work that was done on the day, and look for a warning sign that was ignored.' }
    ] },

    { id: 'va-procedures', h: 'V(A): procedures that prevent breaches', los: [1], blocks: [
      { p: 'The second outcome asks you to recommend procedures. The best answers are specific: they name who does what, when, and what evidence remains. "Be more careful" never wins. Match the procedure to the way the breach happened.' },
      { h3: 'What a member can do alone' },
      { list: [
        '**Use a checklist for each type of work,** so that a tired Friday looks like a fresh Monday.',
        '**Write down the three assumptions that carry the conclusion,** and what would make you change your mind.',
        '**Set a review date,** and list the events that would trigger an earlier review.',
        '**Say no in writing** when the time does not allow proper work, and offer a date when it will.',
        '**Ask to see the model’s guide and change log** before using it, and again after each change.',
        '**Put disagreement on file** when a group view differs from yours.'
      ] },
      { h3: 'What a firm can do' },
      { list: [
        '**Review before release:** a committee or supervising analyst checks that each new report or changed rating has a sound basis.',
        '**Written guidance** on what adequate research looks like for each type of security and each type of report.',
        '**Measurable standards for quality,** used in reviews and pay, so that analysts are rewarded for the work and not only for calls that came good.',
        '**Model rules:** minimum tests for data, code and extreme scenarios, a named owner, a log of changes, and a second person who checks.',
        '**A vetting process for outside research** with an approved list, a review date, and a simple way to report doubts.',
        '**A selection and monitoring process for external advisers,** with a minimum set of checks and a set review timetable.'
      ] },
      { key: 'A good procedure names a person, a time and a piece of evidence, and it attacks the cause of the breach rather than telling people to try harder.' }
    ] },

    { id: 'vb-services-process', h: 'V(B): services, costs, and how you invest', los: [0], blocks: [
      { p: 'V(B) starts from a simple imbalance: you know how the money is run, and the client does not. A client who does not know what service they bought, what it costs or how decisions are made cannot judge whether to stay. So the Standard asks you to close that gap, and to keep it closed as things change.' },
      { p: 'It covers **prospective clients** as well as clients. The person who is deciding whether to hire you needs the information most of all, because it still shapes the choice.' },
      { h3: 'The nature of the service' },
      { p: 'Say plainly what you will do and what you will not do. Will you choose investments for the client, or only suggest them? Will you watch the portfolio after the purchase, or was it a one-off sale? Do you look at the client’s whole wealth, or only the account you hold? Can you choose from the whole market, or only from your own firm’s products? Many disputes begin because the client assumed the larger service.' },
      { h3: 'What it costs' },
      { p: 'Clients need enough information to see what the service costs them. That means the charges they meet directly and the ones that quietly reduce the return: management fees, performance fees, fees inside underlying funds, platform or custody charges, dealing costs, and charges for leaving early. Give amounts where you can, and an honest estimate or range where you cannot.' },
      { worked: { title: 'Worked example: the fee that was only half the story', setup: 'An adviser tells a client that a portfolio of funds "costs 0.90% a year". The client invests $400,000. The funds inside the portfolio charge 0.75% a year on average, and dealing costs inside them are estimated at 0.15% a year. The adviser does not mention either. What did the client think they would pay in a year, and what will they pay?',
        steps: [
          'Cost as described: `$400,000 × 0.90% = **$3,600**`',
          'Total rate: `0.90% + 0.75% + 0.15% = **1.80%**`',
          'Total cost: `$400,000 × 1.80% = **$7,200**`',
          'Compare: `$7,200 ÷ $3,600 = 2`, so the true cost is twice what the client was led to expect'
        ],
        answer: 'The 0.90% was true and still left the client with the wrong picture. Under V(B) the adviser should have explained all the layers and given the total, marking the dealing cost as an estimate.' } },
      { h3: 'The investment process' },
      { p: 'Clients should know, in general terms, how you pick securities, how you build portfolios, and which outside advisers help you. You do not have to give away trade secrets. "We rank companies by cash flow and debt using a computer model, then an analyst reviews the top names" is enough for a client to understand what they own. A one-line answer that "the method is private" is not.' },
      { h3: 'Changes to the process' },
      { p: 'The duty does not end at the first meeting. Tell clients promptly about any change that might **materially** affect the way their money is run. The test is whether a reasonable client would want to know, and might act on it.' },
      { list: [
        '**Method:** moving from analyst judgement to a model, or adding derivatives.',
        '**People:** the lead manager leaves, or part of the money goes to a sub-adviser.',
        '**Limits:** the maximum position size rises, or lower-rated bonds are allowed.',
        '**Style:** a fund that bought cheap companies begins to buy fast-growing ones.'
      ] },
      { p: 'Promptly means close to the change, and before it takes effect where you can. Clients then have time to ask or to leave. A note in the next annual report is too late for a change that began ten months earlier. If the change breaks a limit that is written into the client’s mandate, telling them is not enough: you need their agreement first, because III(C) requires you to stay within the mandate.' },
      { trap: 'Better results do not excuse silence. If a vignette says that the new method "has improved returns since", it is testing whether you will forgive an undisclosed change. Do not.' },
      { key: 'Clients and prospects should know what service they get, what it costs in full, and in general terms how their money is run, and should hear of material changes promptly, not at year end.' }
    ] },

    { id: 'vb-facts-risks', h: 'V(B): facts, opinions, limits and risks', los: [0], blocks: [
      { h3: 'Fact and opinion' },
      { p: 'A **fact** is something that can be checked today. An **opinion** is a judgement or a forecast. Every statement about the future is an opinion, however sure you are and however good the model behind it. Clients give more weight to facts, so if an opinion is dressed as a fact, they take a risk without knowing it.' },
      { fig: { type: 'sides', title: 'The same subject, as a fact and as an opinion', left: ['Fact: can be checked now', ['Sales grew 12% last year', 'The company has announced a dividend of 0.40', 'Management says that it aims to open 30 shops', 'The model gives a value of 52 on these inputs']], right: ['Opinion: a judgement', ['We expect sales to grow by about 12% again', 'We think the dividend can rise', 'We believe that 20 new shops are more likely', 'We think the shares are worth about 52']] } },
      { p: 'Look closely at the third line on the left. "Management aims to open 30 shops" is a fact about what management said. "The company will open 30 shops" is a forecast. Dropping a few words turns one into the other, and vignettes use exactly that trick.' },
      { p: 'The repair is easy: words such as "we expect", "we estimate" and "in our view", plus the assumptions behind the view. The same care applies to model output. A figure from a model with two decimal places is still an opinion, and a projected or backtested return must never look like a return that clients earned.' },
      { tip: 'In a vignette, underline each **will**, **is certain to** and **guaranteed**. If the sentence is about the future and has no "we expect", you have probably found the V(B) problem.' },
      { h3: 'Limitations and risks' },
      { p: 'You must tell clients about the significant limits and risks of the investment process. The word significant matters. It covers risks that could really change the result for the client, not a list of everything that might ever happen. Four risks deserve special attention because clients often do not think of them.' },
      { list: [
        '**Liquidity:** how long it would take to sell without pushing the price down, and whether the client’s money can be held back.',
        '**Capacity:** how much money the strategy can hold before its own trading spoils its returns.',
        '**Leverage:** borrowing or derivatives that make gains and losses larger. If a fund holds $300 million of assets on $100 million of investors’ money, a 10% fall in the assets costs investors `10% × 3 = 30%`. Say it that way to clients, not "the fund may borrow".',
        '**Complexity and model risk:** results that depend on assumptions which may not hold.'
      ] },
      { worked: { title: 'Worked example: turning liquidity into a number that clients understand', setup: 'A fund offers its investors daily withdrawals. Its largest holding is 6,000,000 shares of a small company. On average 500,000 of the shares trade each day. The manager thinks that selling more than 20% of a day’s volume would push the price down.',
        steps: [
          'Shares the fund can sell a day: `500,000 × 20% = **100,000**`',
          'Days to sell the holding: `6,000,000 ÷ 100,000 = **60**` trading days',
          'Compare with the promise: investors can ask for their money every day'
        ],
        answer: 'It would take about 60 trading days, roughly three months, to leave a position that sits in a fund with daily withdrawals. That mismatch is a significant limitation and belongs in plain words in front of clients.' } },
      { p: 'Capacity is easy to forget when things go well. A strategy in tiny companies may work with $50 million and fail with $1 billion, because its own buying moves the price. If the firm keeps taking in new money, clients should hear about the limit before it bites, not after returns fade.' },
      { h3: 'What to put in, what to leave out' },
      { p: 'A report cannot contain everything, and V(B) does not ask it to. You are asked to use sound judgement: include the factors that carried the decision, good and bad, and leave out the trivial. If you did not look at something that readers would expect, say that it was outside the scope. A risk that was judged minor for good reason, and then happens, does not make the report a breach. Leaving out a risk that you knew was important does.' },
      { trap: 'A long list of standard warnings is not the same as disclosure. If page 38 says that "investments may be illiquid" and page 1 says "withdraw any day", the client has not been told that this fund’s main holding takes months to sell.' },
      { key: 'Mark forecasts as opinions, and tell clients in plain terms about the risks that could really hurt them, above all liquidity, capacity, leverage and dependence on a model.' }
    ] },

    { id: 'vb-forms', h: 'V(B): short notes, social media and how a report is presented', los: [0, 1], blocks: [
      { p: 'V(B) covers every way of communicating: a printed report, a slide deck, a phone call, an e-mail, a text message, a video call, a podcast, a post on social media. The rule does not depend on the medium or on the number of readers. A single message to a single client counts.' },
      { h3: 'Short forms are allowed' },
      { p: 'You do not have to put a full report into a text message. A short recommendation is fine if two things are true. The full analysis exists, and the client is told that more information is available and how to get it. The short form must also be fair on its own: it cannot shout the return and whisper the risk.' },
      { table: { caption: 'Using each form of communication well', head: ['Form', 'Main danger', 'What to do'], rows: [
        ['Full report', 'The key risk is buried', 'Put the main risks near the recommendation'],
        ['Short note or buy list', 'No reasons shown', 'Say that the analysis is available, and where'],
        ['Text or chat message', 'No context and no copy', 'Link to the full note, use an approved channel that keeps records'],
        ['Phone or meeting', 'No proof of what was said', 'Write a dated note afterwards and send a summary'],
        ['Social media post', 'Reaches people you do not know; the short form drops the risks', 'Follow firm approval, label opinion, link to the full risks']
      ] } },
      { h3: 'Social media' },
      { p: 'A post travels. It can reach existing clients, possible clients and strangers, and it may be repeated without its second half. The same duties apply: separate fact from opinion, mention the significant risks, and give a route to the full analysis. If the space is too small to be fair about a risky product, that is a reason not to use that form for that product.' },
      { p: 'Two other duties come along. If clients learn of a changed recommendation from a public post later than others, fair dealing under III(B) may be broken. And posts about investments are records, which V(C) covers.' },
      { h3: 'How a report is put together' },
      { p: 'A good report lets the reader follow the path from evidence to conclusion and take a different path if they wish. In practice that means five things.' },
      { list: [
        '**Say what kind of report it is:** a full study, an update, or a brief comment.',
        '**Give the reasons,** including the main points against the view.',
        '**State the key assumptions** and show how the conclusion moves if they change. If a model did the choosing, say in outline how.',
        '**Name the sources,** and the limits of the work: what was not covered, and why.',
        '**Date it,** so that readers can tell how old the facts are.'
      ] },
      { h3: 'Procedures to recommend' },
      { list: [
        '**A member** keeps a list of what was included and left out of each report and why, and asks a colleague who knows nothing of the idea to read it for hidden opinions.',
        '**A firm** uses a review step for all public material, posts included, with a standard check for costs, risks, and fact against opinion.',
        '**A firm** gives clients a clear first document on services, process and total costs, and has a rule that says who tells clients about a material change, and within how many days.',
        '**A firm** makes the full analysis available on request, and trains staff in which channels they may use.'
      ] },
      { key: 'Any form of communication is acceptable if it is fair, marks opinion as opinion, carries the important risks, and tells the reader how to get the rest.' }
    ] },

    { id: 'vb-cases', h: 'V(B): five worked cases', los: [0], blocks: [
      { p: 'For V(B), put yourself in the client’s chair. From what they were told, would they have the right picture of the service, the cost, the method and the risks? A late notice of a changed process comes up in the vignette at the end.' },
      { worked: { title: 'Case 1: daily dealing in slow buildings', setup: 'Greta Lindqvist, CFA, sells the Fenwick Property Fund. Her fact sheet says that investors may "sell any business day". The fund owns 14 office buildings. Its rules allow the manager to stop withdrawals for up to a year if many investors leave together. Lindqvist knows this and does not mention it, because it "has never happened". Is this a breach?',
        steps: [
          'Is the risk significant? A block on withdrawals for a year could badly hurt a client who needs the money',
          'Did she know about it? Yes',
          'Does "it has never happened" help? No: it speaks about likelihood, and the client should be able to weigh that',
          'The statement about business days is true in normal times and gives the wrong picture by omission'
        ],
        answer: 'Breach of V(B). The fact sheet should state next to the dealing terms that buildings take months to sell and that withdrawals can be stopped for up to a year, and should say when that might happen.' } },
      { worked: { title: 'Case 2: thirty hotels', setup: 'Samir Achterberg, a Level II candidate, writes in a report: "Lanternhall Hotels will open 30 sites next year, which will lift profit by 25%." His notes say that management has a target of 30 sites, that 9 leases are signed, and that the profit figure comes from his own spreadsheet. Is this a breach?',
        steps: [
          'First claim: a target of management is written as a certain event. The fact is that 9 leases are signed and that 30 is a target',
          'Second claim: his own forecast is written as a certain result',
          'He had the information to separate them and did not',
          'The research may be sound, so this is about V(B) rather than V(A)'
        ],
        answer: 'Breach of V(B). A fair version: "Management aims to open 30 sites next year; 9 leases have been signed so far. We expect 20 openings and, on our assumptions, profit growth of about 15%, or 25% if the target is met in full."' } },
      { worked: { title: 'Case 3: the two-line message', setup: 'Bea Tornqvist, CFA, sends all clients who follow her energy research this message at the same time: "We have moved Skarn Power from hold to buy on lower fuel costs. Main risk: a price cap now under review. The full 18-page report is on the client site, or ring me for a copy." A client complains that two lines are not enough for a recommendation. Is this a breach?',
        steps: [
          'Short forms are allowed if the full analysis exists: it does',
          'The client must be told how to get more: the message says so',
          'It must be fair on its own: it gives the reason and the main risk',
          'All clients got it together, so there is no fair dealing problem either'
        ],
        answer: 'No breach. This is what a good short message looks like.' } },
      { worked: { title: 'Case 4: the post about doubling', setup: 'Dario Quell, CFA, an adviser, posts on a public page: "Tech will keep climbing this year. Double your gains with TwinTech Daily. Message me!" TwinTech Daily is a fund that uses derivatives to deliver twice the index’s return for each single day. Quell’s firm has a review rule for public posts, which he skips. Is this a breach?',
        steps: [
          '"Will keep climbing" is a forecast written as a fact',
          'The leverage works both ways, and the post speaks only of gains',
          'The fund resets each day, so over weeks its result can differ widely from twice the index. A reader who holds it for a year does not learn that',
          'There is no link to a fuller explanation',
          'A public post counts as communication with prospective clients'
        ],
        answer: 'Breach of V(B). He also ignored his firm’s rule. A product this easy to misread should not have been sold in one line. He should have used the review process and an explanation that shows a loss as well as a gain, or not posted at all.' } },
      { worked: { title: 'Case 5: the risk that was judged small', setup: 'Jonas Wetherill, CFA, writes on a fruit grower. He looks at some twenty risks, discusses the six largest, and says in the text that a fuller list is in the working papers and available on request. A minor supplier dispute, which he had ranked fifteenth for sensible reasons, later grows into a lawsuit. A client says that he hid it. Is this a breach?',
        steps: [
          'V(B) asks for judgement about which factors are important, not for all of them',
          'He made that judgement on the evidence of the day and can show how',
          'He told readers that more was available',
          'That the small risk grew later does not change what was reasonable then'
        ],
        answer: 'No breach. The working papers with his ranking protect him, which shows why V(C) is useful to the writer as well as to the client.' } },
      { key: 'In V(B) cases, ask whether the client had the right picture at the time: a true sentence can still mislead through what it leaves out, and a short message can still be fair.' }
    ] },

    { id: 'vc-records', h: 'V(C): what to keep, who owns it, and for how long', los: [0], blocks: [
      { p: 'Without records, a member who did everything right cannot show it, and a client who was badly served cannot prove it. Records also help the work itself: when a view is reviewed a year later, you can see what you believed and why it went wrong. V(C) therefore asks you to build records as you go and to keep them.' },
      { h3: 'What to keep' },
      { p: 'Keep what another professional would need in order to follow your path from evidence to decision. The final report alone does not do that, since it shows the conclusion but not the support.' },
      { list: [
        '**Research inputs:** accounts used, data sets, third-party reports, notes from meetings, calls and visits.',
        '**Analysis:** spreadsheets, model versions with their inputs and settings, tests of extreme cases.',
        '**Decisions:** who decided, when, on what grounds, and any dissent. Include decisions not to invest.',
        '**Selection of others:** due diligence files on external advisers and research providers.',
        '**Client records:** objectives and limits, instructions, advice given, and notes of calls and meetings.',
        '**Communications:** reports, e-mails, texts, chat messages, posts and recordings about investments.'
      ] },
      { h3: 'Paper or electronic' },
      { p: 'Either form is fine. The content decides, not the medium. A chat message that carries a recommendation is a record, just as a signed letter is. For electronic records, three practical points matter: they must be complete, they must be findable, and they must still open years later. Messages that delete themselves, private phones and personal accounts all fail the first test.' },
      { h3: 'Who owns the records' },
      { p: 'Records that you make as part of your job normally belong to your **firm**. It does not matter that you built the spreadsheet, that you did it at home on a Sunday, or that the ideas are yours. When you leave, the records stay, in original and in copy, unless your employer agrees that you may take them. It is wise to get that agreement in writing.' },
      { p: 'What you do take with you is your skill, your experience and your general knowledge. That is the line: the ability to value a shipping company is yours; the file in which you valued one for your firm is not.' },
      { h3: 'Starting again at a new firm' },
      { p: 'Suppose you held a buy view on a company at your old firm, and still hold it. At the new firm you may recommend it only if the new firm’s files support it. So the work has to be done again: from public documents, from the company itself, and from data that the new firm has a right to use. You may not rebuild the file from copies of the old one, and you may not write it down from memory and call that support.' },
      { fig: { type: 'sides', title: 'What stays and what goes when an analyst changes firm', left: ['Stays with the old firm', ['Models and spreadsheets, copies too', 'Notes, client files and contact lists', 'Published and unpublished reports', 'Research files built in the evenings']], right: ['Goes with the analyst', ['Skill and experience', 'General knowledge of the industry', 'Freedom to research the same company again', 'Records that the old firm agreed to release']] } },
      { h3: 'How long' },
      { p: 'Follow this order. First, look for a **law or regulation** that sets a period: meet it. Second, look at your **firm’s policy**: follow it as well if it asks for more. Third, if no rule applies, CFA Institute recommends that records be kept for at least **seven years**. Seven years is a recommendation for the case where nothing else guides you. It does not replace a legal period, whether that is shorter or longer.' },
      { table: { caption: 'Which retention period applies', head: ['Situation', 'Period to use'], rows: [
        ['The regulator sets 5 years; the firm has no longer policy', '5 years meets the rule; confirm that it covers all your types of record'],
        ['The regulator sets 10 years', '10 years'],
        ['The regulator sets 5 years; the firm’s policy is 8', '8 years, since you must follow your employer’s policy as well'],
        ['No regulation and no firm policy', 'At least 7 years, as the recommended minimum, and suggest that the firm adopt a policy'],
        ['A dispute or inquiry is open', 'Keep everything related to it until it ends, whatever the normal period']
      ] } },
      { h3: 'Who is responsible' },
      { p: 'In practice the firm runs the archive. That does not free the individual. You must put your work into the system, and know that the system keeps it. If your firm has no archive, or a poor one, keep your own supporting files in a way that the firm permits, and press for a proper policy.' },
      { trap: 'Two number traps. Seven years is a recommended minimum where no rule applies, not a requirement that beats the law. And a shorter legal period is not a breach of V(C) just because it is below seven.' },
      { key: 'Keep everything that shows how you got from evidence to decision, in any medium, for the legal period or for seven years where there is none; the records belong to the firm and stay when you go.' }
    ] },

    { id: 'vc-cases', h: 'V(C): five worked cases and the procedures', los: [0, 1], blocks: [
      { p: 'V(C) cases turn on three questions. Does a record exist that supports the decision? Whose is it? Was it kept long enough?' },
      { worked: { title: 'Case 1: the tidy desk', setup: 'Elif Marchetti, CFA, publishes a sell report on a chemicals group and stores the final file. She then deletes her spreadsheet, interview notes and the two outside studies that she used. "The report is the record," she says. Is this a breach?',
        steps: [
          'The report shows the conclusion, not all the support for it',
          'Nobody could now check the forecast or the source of the main claims',
          'V(C) asks for records that support the analysis, so the working material counts'
        ],
        answer: 'Breach. She should have stored the final spreadsheet, dated notes of the interviews and the outside studies with the report. Rough duplicates may go; what carries the conclusion must stay.' } },
      { worked: { title: 'Case 2: the memory stick', setup: 'Callum Thackray, CFA, leaves Northgarth Research for a rival. He built its semiconductor model largely at weekends on his own laptop. On his last day he copies it "so that I can carry on where I left off". The originals stay at Northgarth. He asks nobody. Is this a breach?',
        steps: [
          'Whose model is it? It was made as part of his job, so it is Northgarth’s, whatever the hour and the laptop',
          'Does leaving the original behind help? No: a copy is also the firm’s property',
          'Did the firm agree? He did not ask',
          'The act harms the old employer, so IV(A) is broken too'
        ],
        answer: 'Breach of V(C) and of IV(A). He should have returned or deleted all copies, or asked for written permission. At the new firm he may build a new model from fresh sources.' } },
      { worked: { title: 'Case 3: the same view, built again', setup: 'Yusra Lindholm, CFA, had a buy rating on Pellworm Foods at her old firm. She took no files. At the new firm she wants to publish the same view. She downloads the public accounts, interviews management again, buys industry data through the new firm and builds a new model. Her conclusion is again a buy. Is this a breach?',
        steps: [
          'She may hold the same opinion: opinions and skill travel with her',
          'The support is new, and comes from public sources, the company and the new firm’s own data',
          'The new firm’s files now back the recommendation'
        ],
        answer: 'No breach. Had she published the old conclusion with a line such as "based on my earlier coverage", with nothing on file, she would have failed V(C), and V(A) as well.' } },
      { worked: { title: 'Case 4: five years or seven', setup: 'Orla Beaumaris, CFA, is head of compliance at a firm in a country whose regulator requires investment records to be kept for five years. The firm deletes files after five years and has checked that the rule covers all its types of record. A colleague says that this breaches V(C), because CFA Institute says seven. Who is right?',
        steps: [
          'A regulation applies, and it is met',
          'The firm did not merely assume this: it checked that the rule covers its records',
          'The seven-year figure is a recommendation for places without a rule'
        ],
        answer: 'Beaumaris is right: no breach. Keeping records for longer would be allowed and may be wise, but is not needed for V(C) here.' } },
      { worked: { title: 'Case 5: messages that vanish', setup: 'Three portfolio managers at Tessaly Funds, all charterholders, agree trades in a phone chat group whose messages delete themselves after 24 hours. The trades are recorded in the order system, but the reasons are not written anywhere. Is this a breach?',
        steps: [
          'The order system shows what was traded, not why',
          'The reasons existed only in messages that were set to disappear',
          'A chat is a record like any other when it carries investment decisions',
          'The managers chose a tool that makes it impossible to keep them'
        ],
        answer: 'Breach by all three. They should use a channel that the firm archives, and add a short note of the reasons to each order. Their supervisor should ask how this went unnoticed, which is a matter for IV(C).' } },
      { h3: 'Procedures to recommend' },
      { list: [
        '**A member** opens a file for each idea on the first day, dates every note, saves the version of the model used for each decision, and writes up calls on the same day.',
        '**A member who leaves** agrees a list with the employer of what may go, gets it in writing, and removes the rest from personal devices.',
        '**A firm** has a written policy that names the types of record, the period, the storage and the person in charge.',
        '**A firm** gives staff approved channels that archive automatically, and bans investment talk on others.',
        '**A firm** tests the archive: once a year, somebody picks a few old decisions and tries to find the support.',
        '**A firm** has an exit checklist for leavers, and tells joiners not to bring files from their last job.'
      ] },
      { tip: 'If a vignette asks what a member should do about files on leaving, the safest correct answer is always the one with **the former employer’s consent** in it.' },
      { key: 'Support that cannot be found is support that does not exist: save the working material, write up the calls, use channels that keep records, and leave the files behind when you go.' }
    ] },

    { id: 'vignette', h: 'A mini vignette, worked question by question', los: [0, 1], blocks: [
      { p: 'Read the vignette once, then follow the reasoning for each question. Everything in it is invented.' },
      { h3: 'Halden Reach Asset Management' },
      { p: 'Astrid Noyce, CFA, runs the Small Companies Fund at Halden Reach. Daoud Karim, CFA, is an analyst on its five-person water and power team. Wen Soh, a Level II candidate, builds models. The country where they work has no rule on how long investment records must be kept.' },
      { p: 'In January Karim’s team studies Tarn Valley Water for a month. It works through six years of accounts and the regulator’s published decisions, and compares two rivals. Four members favour a buy. Karim would choose a hold, because he expects a stricter price review, but he tells the team that its case is well argued. He files a note of his own view. The buy report goes out with all five names. In May the regulator surprises the market and the shares fall 22%.' },
      { p: 'Soh builds a model that picks small companies. Each year it would have bought 100 of them. The backtest shows returns 3.8% a year above the index. Soh e-mails Noyce: "The data only has companies that still exist, so I have 90 of each 100 picks. I would like two weeks to add the others." Noyce replies that a rival is about to launch a similar fund. She starts to use the model on 1 March.' },
      { p: 'The fund’s brochure says that analysts select "about 40 companies after meeting each management team". From 1 March the model selects 120 companies and no meetings take place. Noyce plans to explain this in the annual report in December.' },
      { p: 'In April Noyce writes to prospective clients: "Our model will beat the index by 3.8% a year. The management fee is 0.85% and you may withdraw on any day." She does not mention a performance fee of 10% of any return above the index. Nor does she mention that the fund holds 2,400,000 shares of Quillmark Devices, a company whose shares trade only 60,000 a day on average.' },
      { p: 'In June Karim leaves for Ostrey Partners. He copies the Tarn Valley spreadsheet, which he built himself, and does not tell Halden Reach. At Ostrey he recommends Tarn Valley after its fall. The copied spreadsheet is the only support in Ostrey’s files. Meanwhile Noyce learns that Halden Reach deletes research files after three years, and asks for advice.' },
      { worked: { title: 'Question 1', setup: 'Did Karim breach Standard V(A) by leaving his name on the January report? A. Yes, because he disagreed with the rating. B. Yes, because the shares then fell 22%. C. No, because the team’s view had a reasonable basis.',
        steps: [
          'Stage: doing the work. Look at the work of the team in January',
          'It was careful: accounts, regulator, rivals, a month of study',
          'Karim accepted that the case was well argued, so his disagreement was about judgement. That removes A',
          'The later fall says nothing about January. That removes B',
          'His note on file is what good practice asks for'
        ],
        answer: 'C. No breach.' } },
      { worked: { title: 'Question 2', setup: 'By using the model from 1 March, Noyce most likely: A. complied, because Soh built and tested the model. B. breached V(A), because she knew of a flaw in the data and did not have it repaired. C. breached V(A), because model-based selection cannot give a reasonable basis.',
        steps: [
          'She knew that failed companies were missing. That is a specific reason to doubt the result',
          'A rival’s launch is time pressure, which is not an excuse',
          'How much might it matter? Suppose the 10 missing picks trailed the index by 30% on average: `(90 × 3.8 + 10 × (−30)) ÷ 100 = 42 ÷ 100 = **0.42%**` a year in place of 3.8%',
          'A fails because relying on a colleague ends when you know of a problem. C is too strong: models are allowed when they are understood and tested'
        ],
        answer: 'B. She should have given Soh the two weeks, asked for costs and a test on unused data as well, and decided on the corrected figures.' } },
      { worked: { title: 'Question 3', setup: 'Noyce’s plan to explain the new selection method in December is: A. acceptable, because the annual report reaches all clients. B. acceptable if the fund beats its index until then. C. a breach of V(B), because a material change must be disclosed promptly.',
        steps: [
          'Material? Selection has moved from meetings to a model, and from about 40 holdings to 120. A client would want to know',
          'Prompt? From 1 March to December is nine months',
          'Reaching everybody late is still late, so A fails. Results do not matter, so B fails',
          'The brochure is also wrong from 1 March, which misleads new clients'
        ],
        answer: 'C. Clients should have been told before 1 March, and the brochure changed at the same time.' } },
      { worked: { title: 'Question 4', setup: 'How many separate V(B) failings does the April letter contain: a forecast stated as a fact, an incomplete account of costs, a missing liquidity risk? A. One. B. Two. C. Three.',
        steps: [
          '"Will beat the index by 3.8% a year" is a forecast, taken from a backtest, written as a certainty: one',
          'Only the management fee appears. If the fund did beat the index by 3.8%, the performance fee would add `10% × 3.8% = **0.38%**`, for a total of `0.85% + 0.38% = **1.23%**`: two',
          'Liquidity: if the fund sells 25% of daily volume, that is `60,000 × 25% = **15,000**` shares a day',
          'The Quillmark holding would need `2,400,000 ÷ 15,000 = **160**` trading days, yet the letter offers withdrawal on any day: three'
        ],
        answer: 'C. All three are present. Notice that the management fee and the right to withdraw were both true. What was left out made them misleading.' } },
      { worked: { title: 'Question 5', setup: 'With regard to the Tarn Valley spreadsheet, Karim: A. complied, because he had created it. B. complied, because Halden Reach still has the original. C. breached the Standards by taking it without consent and by using it as his support at Ostrey.',
        steps: [
          'Ownership: work done for an employer belongs to the employer, so A fails',
          'A copy is still the firm’s property, so B fails',
          'He did not ask for consent. That breaks V(C) and IV(A)',
          'At Ostrey, the file holds nothing that Ostrey has a right to and nothing new since January. After a 22% fall and a regulator’s surprise, the January numbers are out of date, so V(A) is in trouble as well'
        ],
        answer: 'C. He should have left the file and rebuilt the case at Ostrey from current public accounts, the regulator’s new decision and fresh contact with the company.' } },
      { worked: { title: 'Question 6', setup: 'Which advice should Noyce receive on the firm’s records? A. Keep the present policy, because no regulation applies. B. Keep records for at least seven years, including models and electronic messages. C. Keep only the final reports, but for ever.',
        steps: [
          'No regulation applies, so the recommended minimum of seven years is the guide',
          'Three years falls well short of it, so A fails',
          'Final reports do not show the support, however long they are kept, so C fails',
          'The policy should cover models with their versions, notes and messages, in any medium'
        ],
        answer: 'B. The firm should also name a person in charge, archive its chat and e-mail channels automatically, and test once a year that old files can be found.' } },
      { h3: 'What should have been in place' },
      { p: 'Look back over the story and see how few procedures would have stopped it. A model rule that needs a second signature on data would have caught the backtest. A review step for client letters would have caught all three failings in April. A change rule would have sent the notice to clients in February. An exit checklist would have reminded Karim to ask. That is the second learning outcome: find the cause, then put a named person and a fixed step in its way.' },
      { key: 'Take each person and each act separately: the same vignette can hold a clean group report, a flawed model, a late disclosure, a misleading letter and a copied file.' }
    ] }
  ],
  recap: [
    'V(A) asks for careful, independent and thorough work, and a sound reason, before any analysis, recommendation or trade.',
    'How much work is enough depends on the role and the product, but time pressure never lowers the bar.',
    'Judge a decision by what was done and known on the day, never by the profit or loss that followed.',
    'You may rely on vetted research by others until you have a specific reason to doubt it; test assumptions, rigour, date and objectivity.',
    'Model users must understand assumptions and limits; model builders must test data, logic and extreme inputs, and watch for survivorship and look-ahead bias.',
    'Choosing an external adviser needs checks on ethics, controls, returns and faithfulness to strategy, then regular monitoring.',
    'You may stay on a group report that you disagree with if it has a reasonable basis; put your own view on file.',
    'V(B) asks you to disclose the nature of your services, their costs, the basic investment process and material changes to it, promptly.',
    'Every statement about the future is an opinion and must read like one.',
    'Tell clients about significant limits and risks, especially liquidity, capacity, leverage and model risk, in words that they can use.',
    'Short notes and posts are fine if they are fair on their own and point to the full analysis.',
    'V(C) covers the support behind a decision, not only the final report, in any medium.',
    'Records belong to the firm; take none without consent, and rebuild your case from fresh sources at a new firm.',
    'Keep records for the legal period; where no rule applies, at least seven years is recommended.'
  ],
  formulas: [],
  glossary: [
    ['Reasonable basis', 'Support that a careful professional would accept as enough for the conclusion, given what was known on the day.'],
    ['Diligence', 'Sustained effort to find and check what matters before acting.'],
    ['Secondary research', 'Research produced by somebody else within your own firm.'],
    ['Third-party research', 'Research produced outside your firm, for example by a broker or a research house.'],
    ['Issuer-paid research', 'A report on a company that the company itself paid for, so its objectivity is in doubt.'],
    ['Backtest', 'A rehearsal of a strategy on past data to see how it would have done.'],
    ['Survivorship bias', 'Results that look too good because failed companies or funds are missing from the data.'],
    ['Look-ahead bias', 'Results that look too good because the test used information that was not yet public.'],
    ['Data mining', 'Testing many ideas on the same history and keeping the one that worked, often by luck.'],
    ['Sub-adviser', 'An outside manager hired to run part of a client’s or fund’s money.'],
    ['Style drift', 'A slow move of holdings away from the strategy that was described to clients.'],
    ['Material change', 'A change that a reasonable client would want to know about and might act on.'],
    ['Fact', 'A statement that can be checked today.'],
    ['Opinion', 'A judgement or forecast, including every statement about the future.'],
    ['Liquidity risk', 'The danger that an investment cannot be sold quickly without a poor price, or that withdrawals are held back.'],
    ['Capacity', 'The amount of money that a strategy can hold before its own trading spoils its returns.'],
    ['Leverage', 'Borrowing or derivatives that make gains and losses larger than the money invested.'],
    ['Record retention', 'Building and keeping the documents that support analysis, recommendations, actions and client messages.'],
    ['Seven-year recommendation', 'The minimum period that CFA Institute recommends for records where no regulation gives one.']
  ],
  checks: [
    ['14.0 - 9.0', '5.0'],
    ['14 - (5*(14+22))/50', '10.4'],
    ['45*14 + 5*(-22)', '520'],
    ['(45*14 + 5*(-22))/50 - 0.9', '9.5'],
    ['0.8*1.25', '1.0'],
    ['(45*14 + 5*(-22))/50 - 0.9 - 0.8*1.25', '8.5'],
    ['(45*14 + 5*(-22))/50 - 0.9 - 0.8*1.25 - 9', '−0.5'],
    ['40*0.05', '2'],
    ['100*(1 - Math.exp(40*Math.log(0.95)))', '87.1'],
    ['2*(1-0.60)', '0.8'],
    ['12*(1-0.35)', '7.8'],
    ['400000*0.009', '3,600'],
    ['0.90+0.75+0.15', '1.80'],
    ['400000*0.009 + 400000*0.0075 + 400000*0.0015', '7,200'],
    ['500000/5', '100,000'],
    ['6000000/500000/0.2', '60'],
    ['100*(300*0.1)/(300-200)', '30'],
    ['0.9*3.8 - 0.1*30', '0.42'],
    ['90*3.8 - 10*30', '42'],
    ['0.10*3.8', '0.38'],
    ['0.85 + 0.10*3.8', '1.23'],
    ['60000/4', '15,000'],
    ['2400000/60000/0.25', '160']
  ]
});
