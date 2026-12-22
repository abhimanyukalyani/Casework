/* Level II Ethical and Professional Standards, Learning Module 3: Guidance for Standard II: Integrity of Capital Markets.
   Original teaching text written for this site. All people, firms and events are invented. */
LESSON('r2-ethics-03', {
  minutes: 105,
  why: 'Markets only work if people believe that prices come from honest news and honest trading. Standard II protects that belief with two duties: do not use inside information, and do not rig prices or volume. This chapter teaches both from the ground up, then works through twelve cases and a mini vignette, because Level II tests these rules inside stories where the answer turns on one small fact. The other chapters in this topic teach the remaining Standards and point back here whenever a case touches market integrity.',
  before: ['r1-ethics-02', 'r1-ethics-04', 'r2-ethics-01'],
  outcomes: [
    'Decide whether a piece of information is material and whether it is still nonpublic, and explain the reasons in a specific case',
    'Apply Standard II(A) to trading, recommending, tipping, deal work, tender offers and selective disclosure by issuers',
    'Separate a legitimate mosaic conclusion from the use of inside information, and document it properly',
    'Apply Standard II(A) to social media, expert networks, alternative data and an analyst’s own unpublished research',
    'Recommend the steps a person should take on receiving inside information, and the firewalls, lists and trading limits a firm should have',
    'Apply Standard II(B) to information-based and transaction-based manipulation, using intent as the deciding factor',
    'Tell manipulation apart from legitimate trading that looks similar, such as tax trades, arbitrage and disclosed liquidity agreements',
    'Recommend practices that prevent market manipulation, and judge a full Level II style vignette under both parts of Standard II'
  ],
  sections: [
    { id: 'two-duties', h: 'Two duties, one purpose: a market people can trust', los: [0, 5], blocks: [
      { p: 'Standard II has two parts. **II(A) Material Nonpublic Information** is about the unfair use of knowledge: you may not trade on, or lead others to trade on, important news that the market does not have. **II(B) Market Manipulation** is about faking the market itself: you may not create false prices, false volume or false news in order to fool other people.' },
      { p: 'Notice who is being protected. Most of the Code and Standards protects a client or an employer. Standard II protects everyone who relies on a market price, including people you will never meet. That is why "but my client benefited" and "but nobody at my firm lost money" are never defences here.' },
      { eg: 'Picture a village auction. If one bidder has secretly seen inside the locked box, the bidding is unfair: that is II(A). If the seller’s cousins shout fake bids to push the price up, the bidding is false: that is II(B). In both cases honest villagers stop coming, and then nobody can buy or sell anything well.' },
      { h3: 'Why unfair information hurts even when a trade looks harmless' },
      { p: 'Suppose an insider sells 1,000 shares to a stranger an hour before bad news. The stranger was willing to buy anyway, so where is the harm? The harm is to the next thousand strangers. Once investors suspect that the other side may know something they cannot find out, they trade less, demand a bigger discount, or leave. Companies then pay more for capital. Trust is the asset being stolen.' },
      { table: { caption: 'The two halves of Standard II side by side', head: ['', 'II(A) Material nonpublic information', 'II(B) Market manipulation'], rows: [
        ['The wrong', 'Using true information unfairly', 'Creating a false price, volume or story'],
        ['The deciding tests', 'Is it material? Is it nonpublic? Did you act, or cause someone to act?', 'Does the action distort the market? Was the aim to mislead?'],
        ['Does intent matter?', 'You need not mean harm; using the information is enough', 'Yes, intent to deceive separates a breach from an ordinary trade'],
        ['Typical facts', 'A loose remark, a deal, a leaked email, an expert call', 'A false rumour, trades with yourself, buying at the close'],
        ['Main defence for a firm', 'Firewalls, lists, pre-clearance, training', 'Trade surveillance, review of messages, clear rules on closing trades']
      ] } },
      { p: 'This chapter follows the version of the Code and Standards in force since January 2024. That revision added a competence duty under Standard I and widened some wording on conflicts and client disclosure, which sibling chapters teach. The two duties in Standard II kept their shape, so older practice cases on inside information and manipulation still point the right way.' },
      { p: 'Local law sits beside the Standards. Some countries define insider dealing narrowly, others broadly. Under Standard I(A), taught in the previous chapter, you follow whichever is stricter: the law or the Code and Standards. So "it is legal here" does not settle a Standard II question.' },
      { trap: 'Do not mix the two parts. True news used too early is II(A). False news, or trades designed to fake a price, is II(B). A vignette may offer both as answer choices, and only one matches the facts.' },
      { key: 'II(A) bars the unfair use of true but hidden information; II(B) bars creating false information or false trading. Both protect the whole market, not just clients.' }
    ] },

    { id: 'material', h: 'Is it material? The first test', los: [0], blocks: [
      { p: 'Information is **material** if it matters to the value of a security. There are two ways to pass the test, and either one is enough. First, the news would probably move the price once it became known. Second, a sensible investor would want to have it before deciding whether to buy, sell or hold.' },
      { def: ['Material information', 'News big enough to shift a security’s price once it is known, or that a careful investor would want to weigh before making a choice.'] },
      { p: 'The test looks forward from the moment you learn the news. You do not need to prove that the price later moved. If the market later shrugs, the information may still have been material when you used it, because a reasonable person would have expected it to matter.' },
      { h3: 'Kinds of news that usually pass' },
      { list: [
        '**Results and guidance:** earnings, sales or margins that differ from what the market expects, or a coming change in guidance',
        '**Deals:** mergers, takeovers, tender offers, joint ventures, and the sale or purchase of a large asset',
        '**Products and permissions:** a major new product, a patent, a licence, a drug approval or a refusal',
        '**Customers and suppliers:** winning or losing a contract that is large for that company',
        '**People and controls:** a change of chief executive, an auditor who resigns, accounts that can no longer be relied on',
        '**The company’s own securities:** a dividend change, a buyback, a share split, a new issue, a missed payment, a covenant breach',
        '**Legal and financial distress:** a serious lawsuit, a regulator’s investigation, a coming insolvency',
        '**News from outside the company:** an official economic release before its publication time, a credit rating change before it is announced, or a very large client order before it is executed'
      ] },
      { p: 'The last item surprises people. Material information does not have to come from the issuer. A trader who knows that a pension fund is about to sell a block equal to several days of normal volume holds material nonpublic information about that share, although nothing at the company has changed.' },
      { h3: 'Four dials that turn materiality up or down' },
      { p: 'Real information comes in shades. Four features help you decide. Think of them as dials: the further each one is turned up, the more likely the information is material.' },
      { table: { caption: 'Four dials for judging materiality', head: ['Dial', 'Turned up', 'Turned down'], rows: [
        ['**Source**', 'The finance director, a deal lawyer, a regulator’s own staff', 'A stranger in a queue, an anonymous comment'],
        ['**Specific detail**', '"Sales will be 14% below guidance"', '"Things feel a bit slow"'],
        ['**Gap from what is known**', 'Contradicts the public view', 'Repeats what analysts already say'],
        ['**Clear link to price**', 'A lost contract worth a third of revenue', 'A change of canteen supplier']
      ] } },
      { eg: 'A shop assistant at a listed clothing chain says her branch had a quiet Tuesday. Low-ranking source, one branch out of hundreds, no surprise: not material. The chain’s finance director says all branches are 14% below plan and guidance will be cut. Every dial is at maximum: clearly material.' },
      { p: 'Size is always relative to the company. A lost order of $5 million is trivial for a group with revenue of $20 billion: `5 ÷ 20,000 = 0.025%` of sales. For a small firm with revenue of $25 million the same order is `5 ÷ 25 = 20%` of sales, and it is plainly material. The vignette will give you the figures, so do the division.' },
      { trap: 'Do not judge materiality by how the information reached you, or by what the price later did. A chance remark can be material, and news that failed to move the price can still have been material when it was used.' },
      { tip: 'If you catch yourself thinking "I should trade before this gets out", you have just answered both tests. The urge to hurry is evidence that the news is material and nonpublic.' },
      { key: 'Information is material if it would probably move the price or a reasonable investor would want it before deciding; judge the source, the detail, the gap from public knowledge and the link to value.' }
    ] },

    { id: 'nonpublic', h: 'Is it nonpublic? Release, selective disclosure and analyst calls', los: [0, 1], blocks: [
      { p: 'Information is **nonpublic** until it has been made available to the market in general. The question is not how many people know it. The question is whether an ordinary investor, with normal effort, could get it. A release through a recognised news service, a regulatory filing or a prominent notice that all investors can open normally does the job.' },
      { def: ['Nonpublic information', 'Information that ordinary investors have no fair way of getting yet, even if a chosen group already has it.'] },
      { p: 'Release is also not quite instant. The news must actually reach the market. If you know that a press release will go out at 4:00 p.m., trading at 3:59 p.m. is trading on nonpublic information. Many firms go further and make staff wait a set time after a release before trading, so that the news has been absorbed. That is a sensible house rule.' },
      { h3: 'Selective disclosure' },
      { p: '**Selective disclosure** happens when an issuer tells market-sensitive facts to a favoured few, often analysts or large shareholders, and not to everyone. The people who hear it may feel that they were "told officially". They were, but the market was not. For them the information is still nonpublic.' },
      { eg: 'A school posts exam results online at noon. At 9:00 a.m. the head teacher tells the parents at the front gate. Those parents did nothing wrong by hearing it, and it came from the top. But the other parents still do not know. The results are not public because a small crowd has them.' },
      { p: 'Many regulators limit selective disclosure directly. In the United States, Regulation FD requires issuers that tell market professionals something material to tell the public as well. Such rules bind the issuer. Standard II(A) binds you, the listener, whatever the issuer did and wherever you are.' },
      { h3: 'Analyst calls, briefings and one-to-one meetings' },
      { p: 'Companies often discuss results with analysts. The danger is the unplanned extra. An answer to a question may reveal more than the press release did. Whether you may use that answer depends on who could hear it.' },
      { table: { caption: 'Has this information become public?', head: ['Where it was said', 'Public?', 'Why'], rows: [
        ['A press release on a recognised news service', 'Yes', 'Any investor can read it'],
        ['A regulatory filing on an open website', 'Yes', 'Free to all, even if few people look'],
        ['An open webcast that was announced in advance', 'Normally yes', 'Anyone could join; check that access really was open'],
        ['An invitation-only call for 60 analysts', 'No', 'Sixty chosen listeners are not the market'],
        ['A one-to-one meeting with management', 'No', 'One listener'],
        ['A slide shown to lenders under a confidentiality agreement', 'No', 'Shared for one limited purpose'],
        ['A long, dull court document that anybody can request', 'Yes', 'Hard work to find is not the same as hidden']
      ] } },
      { p: 'The last row matters. Public does not mean famous. If you read a 300-page planning file at the town hall and spot something nobody else noticed, you have done research. The information was available to all. Diligence is rewarded; secret access is not.' },
      { worked: { title: 'Worked example: the extra sentence on a call', setup: 'Bakery group Oatlands holds a call for 45 invited analysts after its results. The press release gave no outlook. When asked about next year, the chief executive says, "Between us, we expect to close a third of our shops." No recording is published. Yusuf Demirel, an analyst, wants to cut his rating at once.',
        steps: [
          'Material? Closing a third of the shops would change sales, costs and value, and the speaker is the chief executive. Yes',
          'Public? The press release said nothing and the call was by invitation. Forty-five listeners are a select group. No',
          'So the remark is material and nonpublic. If he changes his rating because of it, clients will act on it, and he will have caused that',
          'His remedy: contact the company and press it to publish the statement; report to his compliance officer; hold the rating until the news is released'
        ],
        answer: 'He may not cut the rating yet. Once Oatlands publishes the plan, he is free to use it, and he may then be quick, because he has had time to think.' } },
      { trap: 'Phrases such as "the company said it on the call", "several analysts heard it" or "everyone in the industry knows" are written to make you think the news is public. Look for a release that any investor could read. If the vignette does not mention one, treat the news as nonpublic.' },
      { key: 'Information becomes public only when the market in general can get it; telling a selected audience, however large or senior, leaves it nonpublic.' }
    ] },

    { id: 'act', h: 'Acting, tipping, deals and tender offers', los: [1], blocks: [
      { p: 'Once information is both material and nonpublic, Standard II(A) asks two things of you. You must not **act** on it. And you must not **cause others to act** on it. The second half is wider than many candidates expect.' },
      { list: [
        '**Trading for anyone:** your own account, a client’s, the firm’s, or a relative’s',
        '**Recommending:** changing a rating, price target or model portfolio because of it',
        '**Tipping:** passing the news on, even as a favour and even if you gain nothing',
        '**Hinting:** saying "I would not add to that position, but I cannot tell you why". The hint does the same work as the fact',
        '**Pulling a planned trade because of it:** cancelling an order in reaction to inside news is also a use of that news. Take it to compliance and do not decide alone'
      ] },
      { p: 'The ban follows the information into every instrument it affects. If you know that a company will miss a bond payment, you may not trade its shares, its bonds, options or swaps on it, or a fund whose value hangs on it. News about one company can also be material for another, such as its only big supplier.' },
      { eg: 'Knowing which horse has been injured before the race, you may not bet on it, bet against it, bet on its rival, or whisper to a friend at the counter. Switching to another betting window does not make the knowledge fair.' },
      { h3: 'You may use it for the job it was given for' },
      { p: 'Inside information is not poison in itself. A banker advising on a merger has to read secret forecasts. A lender must see private accounts. A rating analyst may be shown a draft plan. Using it for that agreed purpose is proper. What is banned is letting it leak into trading, recommendations or gossip.' },
      { p: 'Sometimes an issuer asks a few investors, in confidence, whether they would buy a planned share sale. This is often called **wall-crossing**. An investor who agrees to listen accepts secrecy and stops trading that issuer until the plan is announced or dropped. An investor who wants to stay free to trade should refuse before hearing the details.' },
      { h3: 'Deals and tender offers' },
      { def: ['Tender offer', 'A public offer to buy shares directly from a company’s shareholders at a stated price, usually above the market price, often to gain control.'] },
      { p: 'Takeovers are the classic setting for insider cases because the effect on price is so predictable. Bidders pay a premium, so the target’s shares usually jump. Suppose a target trades at $20.00 and the secret offer is $27.00. The premium is `(27 − 20) ÷ 20 = 35%`. Anyone who learns of it early has close to a certain gain, taken from the shareholders who sell at $20.00.' },
      { p: 'Three points are worth holding on to. First, the fact that talks exist can be material before any price is agreed, more so as the deal becomes more likely. Second, news of the bidder can matter as well as the target. Third, regulators in many markets treat advance knowledge of a tender offer with special severity, and in some of them it is unlawful to trade on it no matter how you came to know.' },
      { p: 'Duty also continues when the source had no right to talk. Whether the news was stolen, leaked, overheard, or sent to you by mistake, the tests are the same: material, nonpublic, acted on. Do not look for an innocent route as an excuse.' },
      { trap: 'A character who "did not trade" may still breach II(A). Look for a friend, a client, a colleague on another desk or a changed rating. Causing someone else to act is a breach by itself.' },
      { key: 'Do not trade, recommend, tip or hint on material nonpublic information in any related instrument; using it only for the confidential job it was given for is allowed.' }
    ] },

    { id: 'mosaic', h: 'The mosaic theory: how good research stays legal', los: [2], blocks: [
      { p: 'If analysts could never learn anything that others do not know, research would be pointless. The **mosaic theory** draws the line. An analyst may combine public information, whether material or not, with nonpublic information that is not material, and may act on the conclusion. This holds even if the conclusion itself is so striking that it would have been material had the company stated it.' },
      { def: ['Mosaic theory', 'The principle that a conclusion built by analysing public information together with nonmaterial nonpublic information may be used, because the insight comes from the analyst’s work and not from an inside fact.'] },
      { eg: 'A mosaic is a picture made of small tiles. No tile shows a face. The artist arranges hundreds of dull tiles and a face appears. Selling the picture is fair, because the artist made it. Being handed a photograph of the face by an insider is something else.' },
      { table: { caption: 'Which tiles may go into the mosaic?', head: ['', 'Public', 'Nonpublic'], rows: [
        ['**Material**', 'Allowed: accounts, releases, filings', '**Not allowed**: a single tile spoils the picture'],
        ['**Not material**', 'Allowed: job adverts, old news', 'Allowed: one dealer’s stock level, a plant visit with nothing price-sensitive']
      ] } },
      { h3: 'A full build, tile by tile' },
      { p: 'Ifeoma Nwachukwu covers Larkspur Cycles, a listed maker of electric bicycles. Last year it sold 160,000 bicycles at an average price of $2,750. Management has publicly guided to revenue of $480 million this year. She wants her own view. Follow what she collects, and what each tile is.' },
      { table: { caption: 'Ifeoma’s tiles on Larkspur Cycles', head: ['Tile', 'Source', 'Public?', 'Material alone?'], rows: [
        ['Guidance of $480 million; 160,000 units last year', 'Annual report', 'Yes', 'Yes, and allowed because it is public'],
        ['Battery imports up 22% on last year', 'Open customs records', 'Yes', 'Allowed either way'],
        ['Forty extra assembly workers being hired', 'Company careers page', 'Yes', 'Allowed either way'],
        ['Stock at 40 dealers down from 9 to 5 weeks of sales', 'Her own phone survey', 'No', 'No single dealer’s stock would move the price'],
        ['Showroom prices are about 2% higher', 'Her own visits', 'Yes', 'Allowed either way'],
        ['How long an e-bike motor lasts', 'A paid independent engineer', 'No', 'No, general know-how']
      ] } },
      { worked: { title: 'Worked example: turning the tiles into a forecast', setup: 'Ifeoma judges that unit sales will grow 18% and that the average price will rise to $2,800. What does this imply for revenue, and how does it compare with guidance?',
        steps: [
          'Last year’s revenue: `160,000 × 2,750 = $440,000,000`, or $440 million, which matches the accounts',
          'Units this year: `160,000 × 1.18 = 188,800`. She picks 18%, below the 22% rise in battery imports, because some of the batteries will be held as spares',
          'Revenue this year: `188,800 × 2,800 = $528,640,000`, or about $528.6 million',
          'Gap from guidance: `528.64 − 480 = 48.64`, or $48.64 million more',
          'In percentage terms: `48.64 ÷ 480 = 10.1%` above guidance'
        ],
        answer: 'Her conclusion, that sales will beat guidance by about 10%, would be market-moving if the company announced it. She may still publish and trade on it for clients, because every tile was public or not material. The surprise is her own product.' } },
      { h3: 'The tile that spoils the picture' },
      { p: 'Now change one fact. Before she publishes, Larkspur’s finance director tells her on the phone, "Do not be too cautious. We raise guidance to about $530 million on Tuesday." This is material and nonpublic. It also happens to agree with her model. She may be tempted to argue that she already knew.' },
      { p: 'She must stop. Her work up to that call remains legitimate, but she now holds an inside fact that confirms it, and nobody can show that her next step does not rest on it. She should report the call to compliance, give them her dated file, press the company to release the guidance, and hold the report until compliance clears her or the news is out.' },
      { fig: { type: 'sides', title: 'Same conclusion, two different routes', left: ['Legitimate mosaic', ['Public filings and records', 'Dealer survey: many small, unimportant facts', 'General advice from an independent engineer', 'Dated notes show each step', 'Conclusion: revenue near $529 million']], right: ['Inside information', ['A finance director says guidance will rise to $530 million', 'One fact does all the work', 'The model is used as cover', 'Conclusion: the same, but not usable until released']] } },
      { h3: 'Records are the proof' },
      { p: 'From outside, a brilliant mosaic and an insider tip can look identical: a bold call just before a big announcement. The difference is in the file. Keep dated notes of every source, survey, call and assumption, and the model versions that show the forecast building up. The record-keeping duty in Standard V(C) and the reasonable-basis duty in V(A) support this, and both are taught later in the topic.' },
      { trap: 'The exam likes an analyst with excellent research plus one inside remark. The amount of good work does not dilute the remark. Mosaic theory never covers a tile that is both material and nonpublic.' },
      { tip: 'Test each tile by itself, not the conclusion. Ask of each one: public? If not, material? One "nonpublic and material" ends the matter. If there is none, the size of the final surprise is irrelevant.' },
      { key: 'You may act on a striking conclusion built from public facts and nonmaterial nonpublic facts; one material nonpublic tile spoils it, and dated notes prove which case you are in.' }
    ] },

    { id: 'modern-sources', h: 'Social media, expert networks, alternative data and your own research', los: [3], blocks: [
      { p: 'New sources do not need new rules. They need the same two questions asked with more care, because it is less obvious who can see the information and where it began.' },
      { h3: 'Social media' },
      { p: 'A post is public only if investors in general can reach it. An open post on a company’s official account, on a channel that the company has told investors it uses for news, can count as public, subject to local rules. A message in a private group, a members-only forum or a channel limited to followers approved by the owner does not, even if thousands of people belong.' },
      { p: 'Reading a leak in a closed group makes you a holder of inside information, not a member of the public. If you cannot tell whether something was properly released, look for the same fact in a filing or a news release. If it is not there, treat it as nonpublic and unverified. Your own posts must also follow the Standards and your firm’s rules on client communication.' },
      { h3: 'Expert networks' },
      { p: 'An **expert network** connects investors with specialists for a fee: doctors, engineers, former managers. Paying for expertise is fine. The expert may explain how a technology works or how hospitals choose equipment. The payment does not buy the right to hear secrets, and it can tempt the expert to offer them.' },
      { list: [
        '**Before the call:** learn who employs the expert and what they have promised to keep secret; avoid current staff of the company you follow; get compliance approval where the firm requires it',
        '**At the start:** say that you do not want confidential or material nonpublic information, and note that you said it',
        '**During the call:** stay on general knowledge. If the expert strays into a secret, stop them and end that line of questions',
        '**After the call:** write up what was said. If something slipped out, go to compliance before doing anything else'
      ] },
      { h3: 'Alternative data' },
      { p: '**Alternative data** means unusual data sets: satellite pictures of car parks, card spending panels, web prices, app downloads, shipping signals. Data that anyone may buy on normal terms, lawfully collected and with personal details removed, is generally usable. That it is expensive, or needs skill to analyse, does not make it inside information.' },
      { table: { caption: 'Questions to ask before using a data set', head: ['Question', 'Comfortable answer', 'Warning sign'], rows: [
        ['Where did it come from?', 'Collected lawfully, with permission', 'Taken from a company’s private systems'],
        ['Who may buy it?', 'Any customer who pays the fee', 'Offered to you alone, "before the market"'],
        ['Whose confidence might it break?', 'Nobody’s', 'A vendor passing on a client’s secret figures'],
        ['How direct is it?', 'A sample from which you must estimate', 'The issuer’s own unreleased sales total']
      ] } },
      { eg: 'Counting cars in a shop’s car park from a hill is research. Paying a security guard to hand you the shop’s sales printout is not. A satellite is just a higher hill.' },
      { p: 'Exclusive data deserves care. Paying for sole use of a data set you commissioned, such as your own survey, is normally research. A sole supply of figures that belong to the issuer, or that were given to the vendor in confidence, is a tip with an invoice attached.' },
      { h3: 'Your own unpublished report' },
      { p: 'An analyst’s independent conclusions do not have to be given to the whole world before the analyst’s clients use them. A firm can sell research to subscribers. That is why clients pay. But a coming report from an influential analyst can itself move the price, so the fact that it is about to appear can be material nonpublic information.' },
      { p: 'So no one inside the firm should trade for themselves or for the firm ahead of the report, and no favoured client should be tipped early. Such conduct can break several Standards at once: II(A) on inside information, III(B) on fair dealing between clients, and VI(B) on the order of trades. The last two have their own chapters.' },
      { trap: '"I paid for it" is not a defence, and neither is "it was on the internet". Price does not make information public and a screen does not either. Access by investors in general does.' },
      { key: 'For posts, experts, data sets and drafts, ask who else could get this and whose confidence it breaks; lawful, generally available sources are fine, secrets for a fee are not.' }
    ] },

    { id: 'on-receipt', h: 'You have just heard it: what to do, step by step', los: [4], blocks: [
      { p: 'Sooner or later it happens to careful people: a slip in a meeting, a wrong attachment, a relative who talks too much. Receiving inside information is not a violation. What you do in the next hour decides that. Learn the order, because the exam offers answers that contain the right steps in the wrong sequence, or that skip one.' },
      { fig: { type: 'flow', title: 'What to do when you receive information that may be inside information', steps: [
        ['1. Stop', 'No trade, no advice, no hint'],
        ['2. Test', 'Is it material? Is it nonpublic? If unsure, treat as both'],
        ['3. Report', 'Tell only compliance or the designated supervisor'],
        ['4. Seek release', 'Urge the issuer to publish the news'],
        ['5. Stay restricted', 'Follow compliance; keep the news to yourself'],
        ['6. Resume', 'After general release, or when compliance clears you']
      ], note: 'If step 2 shows that the information is public or not material, note why and carry on with normal work.' } },
      { list: [
        '**Stop:** freeze anything you control in that issuer and its related instruments. If an order is already waiting, do not decide its fate alone; ask compliance',
        '**Test:** apply the two tests and write down the time, the source, the words and your reasoning. If you cannot decide, act as if the answer to both is yes. Being wrong that way costs a few days; being wrong the other way can cost a career',
        '**Report:** tell your compliance officer or the supervisor chosen for this purpose, and no one else. Everyone who is told must also stop trading',
        '**Seek release:** publication by the issuer is the best cure, because then everybody is equal. Encourage it, normally through compliance and the issuer’s investor relations or legal staff. You must not publish the secret yourself',
        '**Stay restricted:** if the issuer will not publish, remain silent. Compliance may list the name or reassign coverage quietly. Do not announce "coverage suspended owing to events", because that is a signal',
        '**Resume:** act again after a real public release, or once the information is stale and compliance agrees. Keep the file'
      ] },
      { worked: { title: 'Worked example: a slip at a factory visit', setup: 'Anders Hovland is touring a plant of Brightmere Glass with two other analysts. The plant manager says, "Enjoy the view, we shut this site in March, but head office tells investors next month." The site makes 40% of output. Anders’s firm has a buy rating and holds the shares.',
        steps: [
          'Stop: he sends no message to his desk about it and touches no order',
          'Test: the manager is inside the firm, the event is specific, and 40% of output is at stake, so it is material. Investors will be told next month, so it is nonpublic, even though three analysts heard it',
          'Report: that afternoon he tells his compliance officer, and only that person, and hands over his notes',
          'Seek release: with compliance he urges Brightmere’s investor relations head to announce the closure now',
          'Stay restricted: Brightmere refuses. Compliance places the shares on a restricted or watch list and Anders’s report is frozen. The buy rating stays as it was and he does not comment on it',
          'Resume: next month the closure is announced through a news service. He may then publish his new view'
        ],
        answer: 'Anders did nothing wrong by hearing it, and his firm took a possible loss by waiting. That is the price of the rule: the duty to the market comes before the client’s and the firm’s gain on this trade.' } },
      { p: 'Candidates often worry about duty to clients here. Is it not disloyal to sit on news that would save them money? No. Loyalty to clients under Standard III works inside the law and the Code. A client has no right to a benefit that you could give only by cheating other investors.' },
      { trap: 'Three tempting wrong answers: "tell all clients at the same time" (still a select group), "publish it in a report" (you are not the issuer), and "resign from coverage and explain why" (that is a signal). Reporting to compliance and seeking release by the issuer is the pattern to look for.' },
      { key: 'Stop, test, report only to compliance, press the issuer to publish, stay silent and frozen, and resume only after general release or clearance.' }
    ] },

    { id: 'firm-defences', h: 'How a firm protects itself: firewalls, lists and trading limits', los: [4], blocks: [
      { p: 'Large firms hold secrets as part of daily business. One team advises on a takeover while another manages funds and a third trades the firm’s own money. The firm cannot avoid having inside information, so it must stop it from travelling. The recommended answer is a set of controls that work together.' },
      { h3: 'The firewall' },
      { def: ['Firewall (information barrier)', 'A set of physical, electronic and procedural barriers that keeps confidential information held by one part of a firm from reaching the parts that trade, manage money or publish research.'] },
      { eg: 'Think of a hospital with a pharmacy. The medicine cupboard is locked, only named staff hold keys, each opening is logged, and one pharmacist approves every request. A sign saying "please do not take medicines" would not do. A firewall is the lock, the key list, the log and the pharmacist.' },
      { list: [
        '**One control point:** the compliance or legal department clears any contact between, say, corporate finance and research. No informal messages across the wall',
        '**Separate places and systems:** different floors, locked rooms, restricted files, code names for deals',
        '**No double-hatting:** a person should not sit on both sides at once. When someone is brought over the wall for a deal, record it and stop their normal role for that issuer',
        '**Authorised reviewers:** named, senior people review and approve what crosses, with enough independence to say no',
        '**Records:** a log of who knew what and when, contacts between departments, and trade reviews',
        '**Training:** all staff, including support staff, know the rules and whom to call'
      ] },
      { p: 'Small firms cannot build floors of separation, but they still need written procedures, a named person to report to, locked files and trade review. If a firm is too small to separate duties at all, the safest course may be to avoid taking the confidential role, or to stop trading in the name while it holds the secret.' },
      { h3: 'Watch, restricted and rumour lists' },
      { table: { caption: 'Three lists and what each one does', head: ['List', 'Who sees it', 'What happens'], rows: [
        ['**Watch list**', 'Only compliance and a few senior people', 'Trading may continue, but compliance quietly checks trades and research in the name'],
        ['**Restricted list**', 'Staff who trade, advise or publish', 'Trading and new recommendations in the name are banned or need approval'],
        ['**Rumour list**', 'Compliance and those who need it', 'Names that are the subject of market talk are monitored in case staff know, or spread, more than they should']
      ] } },
      { p: 'Why have a secret list as well as an open one? Because an open ban is itself a message. If a bank suddenly forbids all staff to trade a quiet company that it does not normally advise, staff can guess that a deal is on. So a name often sits on the watch list while the deal is secret, and moves to the restricted list when the deal is announced or when the risk calls for it.' },
      { h3: 'Personal trading limits' },
      { p: 'Employees’ own accounts are a common leak. Sensible limits include approval in advance for personal trades, copies of statements sent to compliance, blackout periods around research and client trades, holding periods, and a ban on trading names on the restricted list. The limits should reach family accounts that the employee controls or benefits from. The conflict side of personal trading belongs to Standard VI(B), taught later.' },
      { h3: 'The firm’s own book' },
      { p: 'Trading for the firm’s own account is the hardest area. If the firm holds inside information, its proprietary desk should be reviewed closely or stopped in that name. Simply banning everything can backfire, because the sudden silence of an active dealer tells the market that something is happening.' },
      { list: [
        '**Market making:** a desk that normally quotes prices may continue, but it should become passive. It fills unsolicited customer orders and does not take a view of its own',
        '**Merger arbitrage:** a desk that bets on deals should normally stop trading the names while the firm holds a secret about them, since its whole purpose is to profit from deal outcomes',
        '**Client accounts:** managers behind an effective wall, who do not have the information, may carry on as usual'
      ] },
      { h3: 'What issuers should do' },
      { p: 'Members also work for listed companies. Good practice there is to publish first and talk second: issue the press release before the analyst meeting or call, script the call, open it to all, route contacts through trained spokespeople, and have a plan for quick public release if somebody says too much.' },
      { trap: 'A firewall on paper is not enough. If the vignette mentions a policy and then shows a shared printer, a banker who also approves research, or an unlogged chat across departments, the barrier has failed.' },
      { key: 'Control what crosses the wall through one clearing point, use a quiet watch list and an open restricted list, limit personal trades, keep dealers passive and stop merger arbitrage while the firm holds a secret.' }
    ] },

    { id: 'cases-people', h: 'Inside information: three worked cases on people and sources', los: [0, 1, 3], blocks: [
      { p: 'Work every case in the same order. What was the fact? Material? Nonpublic? Did someone act or cause action? Only then look at what else the characters did. The habit stops you from being pulled about by sympathetic details.' },
      { worked: { title: 'Case 1: the wrong attachment', setup: 'Radha Venkatesan manages bond funds at Wexcombe Asset Management. The treasury office of Penhallow Ports emails her a file by mistake. It is a draft showing that Penhallow has broken a loan covenant, which no one outside knows. The email asks unintended readers to delete it. Radha sells her fund’s Penhallow bonds that afternoon to protect clients. Question: did she violate II(A)?',
        steps: [
          'Fact: a covenant breach, taken from the company’s own draft. The source is reliable and the fact is precise',
          'Material? Lenders could demand repayment, so the bonds would probably fall. Yes',
          'Nonpublic? It is an unreleased draft sent in error. Yes',
          'Did she act? She sold because of it. Bonds count just as shares do',
          'Excuses: she did not ask for it, and she acted for clients. Neither matters. The test is use, not how it arrived or who gained'
        ],
        answer: 'Verdict: violation. What she should have done: close the file, tell compliance at once, let compliance deal with Penhallow and urge disclosure, and leave the bonds alone until the news was public.' } },
      { worked: { title: 'Case 2: gossip in the lift', setup: 'Kwabena Osei-Tutu, a portfolio manager, shares an office block with a listed software firm, Quillon. In the lift a receptionist for the block says, "They seem cheerful up there lately." Kwabena already holds a researched buy case on Quillon with dated notes, and two days later he buys as planned. Question: did he trade on inside information?',
        steps: [
          'Fact: an impression of mood, with no event, number or date',
          'Source: a receptionist for the building, not an employee of Quillon with access to its results',
          'Material? No price effect can be drawn from it, and no reasonable investor would base a decision on it. No',
          'Nonpublic? It is private chatter, but nonpublic facts that are not material may be used',
          'Reason for the trade: his own research, written down before the ride in the lift'
        ],
        answer: 'Verdict: no violation. What he should do: nothing special, apart from keeping his research file, which shows the real basis for the trade. Had an executive said, "We signed the big contract last night", the answer would flip.' } },
      { worked: { title: 'Case 3: a cancelled weekend and a tender offer', setup: 'Hana Kobori, a CFA charterholder, works at an investment bank on a secret tender offer for Mossgrove Mills. She tells her flatmate, Luis Arrieta, a candidate and fund analyst, "I must miss the trip. Mossgrove launches on Monday and we are working all weekend." Luis works out what this means and buys call options on Mossgrove in his own account. Question: who violated the Standards?',
        steps: [
          'Fact: a deal banker says that something launches for a named company on Monday. Luis knows her job, so he can read the meaning',
          'Material? An offer usually brings a premium. Yes. Nonpublic? It launches on Monday. Yes',
          'Luis acted. Options on the target are covered as much as its shares. Not being told the price does not help him',
          'Hana gained nothing and did not mean him to trade, but she carelessly revealed confidential information about a client’s deal. That breaches confidentiality under III(E), and because her words led to a trade, she is exposed under II(A) as well'
        ],
        answer: 'Verdict: Luis clearly violated II(A). Hana failed to protect the information. What they should have done: Hana should have said only that she had to work. Luis, once he understood, should have done nothing, told no one but his own compliance officer, and stayed out of Mossgrove and related instruments.' } },
      { p: 'Look at what changed the verdicts. In cases 1 and 3 a precise, reliable, hidden fact drove an action. In case 2 there was no fact worth the name, and the reason for the trade was written down in advance. Good intentions and an accidental route changed nothing.' },
      { trap: 'A character who misuses information "to protect clients" is made to look noble. The duty to clients never permits a breach of II(A).' },
      { key: 'Find the fact, test it for material and nonpublic, then find the action; accident, kindness and client benefit do not change the verdict.' }
    ] },

    { id: 'cases-firms', h: 'Inside information: three worked cases on experts, data and firms', los: [3, 4], blocks: [
      { worked: { title: 'Case 4: the talkative expert', setup: 'Priyanka Deshmukh analyses chip makers. Through an expert network she pays a consultant for an hour on factory methods. The network has certified that its experts share no secrets. The consultant, who is still under contract to Halden Semiconductor, says that Halden’s new line is failing and that the product launch will slip by nine months. Priyanka asks for details, then recommends selling the shares. Question: does the certificate protect her?',
        steps: [
          'Fact: a nine-month slip in a launch, from a person who works for the company now',
          'Material? A delay to the main new product would change forecasts. Yes',
          'Nonpublic? No release has been made. The expert is breaking a confidence. Yes',
          'Action: she asked for more and then recommended a sale',
          'The certificate shows that a control existed. It does not change what she heard or what she did with it'
        ],
        answer: 'Verdict: violation. What she should have done: check the consultant’s current contracts first and refuse a call with someone tied to Halden; state the ground rules at the start; end the call when the secret came out; report it to compliance; drop the recommendation until the news was public.' } },
      { worked: { title: 'Case 5: two data offers from one vendor', setup: 'Emeka Balogun buys a card spending panel from a data vendor. It covers a sample of shoppers, has no names, was lawfully collected, and is sold to any subscriber. From it he estimates that retailer Juniper Lane will beat forecasts. The vendor then offers a second product: "We also host Juniper Lane’s own till data for its IT team. For an extra fee you can see the weekly total before anyone." Question: which product may he use?',
        steps: [
          'First product: any subscriber can buy it, and it is a sample from which he must estimate. The skill is his. This is research of the mosaic kind',
          'Being costly and little known does not make it nonpublic in the sense of the Standard, because access is open on ordinary terms',
          'Second product: this is the issuer’s own unreleased total sales. It is precise and price-moving, so it is material',
          'It was entrusted to the vendor for IT work and has not been released, so it is nonpublic, and selling it breaks a confidence'
        ],
        answer: 'Verdict: he may use the first and must refuse the second. Refusing is not the end. He should also tell compliance about the offer, since a vendor willing to sell one client’s secrets puts the origin of the first data set in doubt.' } },
      { worked: { title: 'Case 6: the bank’s own book', setup: 'Redmarsh Bank is hired in secret to sell Colbeck Foods. The deal team tells compliance. Compliance puts Colbeck on the watch list. The market-making desk goes on quoting two-way prices and fills customer orders without building a position. The merger arbitrage desk, which was not told anything, asks to buy Colbeck because "it looks cheap". The head of trading, Ingrid Falk, who has seen the watch list, approves the purchase. Question: which acts were proper?',
        steps: [
          'Telling compliance and using a quiet watch list: proper. The secret stays in few hands and trades can be checked',
          'Passive market making: proper. Stopping all quotes at once could itself alert the market',
          'Arbitrage purchase: the desk may be innocent, but the firm holds the secret, and the person who approved the trade had been told that the name was sensitive',
          'Ingrid therefore allowed the firm’s capital into a security while the firm held inside information, and she had reason to know it. The barrier failed at her desk'
        ],
        answer: 'Verdict: Ingrid’s approval is a violation. What she should have done: refuse without giving a reason that reveals the deal, refer the request to compliance, and keep the arbitrage desk out of Colbeck until the sale was announced or dropped.' } },
      { tip: 'Under time pressure, underline two things in the text: the sentence that says who could have known, and the sentence that says what was done. Most II(A) answers follow from those two sentences.' },
      { key: 'Paying for access, buying data or being part of a big firm changes nothing: ask what was known, who could have known it, and what was done with it.' }
    ] },

    { id: 'manipulation', h: 'Market manipulation: what II(B) forbids and why intent decides', los: [5], blocks: [
      { p: 'We now move from unfair knowledge to false appearances. **Market manipulation** is conduct that distorts a price or puffs up trading volume in order to mislead people who rely on them. Prices and volume are signals. A manipulator forges the signal.' },
      { def: ['Market manipulation', 'Deliberately creating a false or misleading picture of a security’s price, trading activity or prospects so that other market participants are deceived.'] },
      { p: 'There are two families. **Information-based** manipulation works through words: false or misleading statements that lead others to trade. **Transaction-based** manipulation works through orders and trades: activity designed to create a false price, or a false look of interest. Many schemes use both.' },
      { eg: 'A café wants to look popular. Posting invented five-star reviews is the information route. Paying twenty people to stand in a queue is the transaction route. Making excellent coffee also produces a queue, but an honest one.' },
      { h3: 'Intent is the hinge' },
      { p: 'Almost every trade affects price a little. A large, honest buy order can push a small share up by 5%. That is not manipulation, because the buyer wants the shares and wishes that the price had not moved. In manipulation, the false price or the false volume is the purpose. The same screen can show either, so you must ask why the trade was made.' },
      { p: 'Nobody writes "I intend to deceive" on an order. Intent is worked out from the facts. A vignette gives you clues, and you should collect them as an investigator would.' },
      { table: { caption: 'Reading intent from the facts', head: ['Clue', 'Points to manipulation', 'Points to honest trading'], rows: [
        ['Reason for the trade', 'It makes sense only if others are fooled', 'It makes sense even if nobody notices it'],
        ['Risk and ownership', 'No real change: you trade with yourself', 'Real change of owner, real market risk'],
        ['How the order is worked', 'At the worst price, at the most visible moment', 'In a way that keeps impact and cost low'],
        ['What happens next', 'Orders vanish or positions are dumped on those who followed', 'The position is held or closed for a stated reason'],
        ['Openness', 'Hidden, denied or disguised', 'Disclosed, documented and explainable']
      ] } },
      { p: 'You do not need to show that the scheme worked or made a profit. An attempt to mislead the market is enough. A failed rumour is still a rumour spread to deceive. Equally, a profit does not prove manipulation.' },
      { tip: 'Ask one question: "Would this person still have done this if no one else could see it?" An honest trader would, and would often prefer it. A manipulator would not, since being seen is the whole point.' },
      { trap: 'Do not call something manipulation because it is large, clever, fast, or moved the price. Without an aim to mislead, II(B) is not breached. Another Standard may be.' },
      { key: 'Manipulation creates a false signal, through words or trades, in order to deceive; intent, read from the facts, separates it from ordinary trading.' }
    ] },

    { id: 'information-based', h: 'Information-based manipulation: rumours and pump and dump', los: [5], blocks: [
      { p: 'Information-based schemes give the market a false reason to trade. The manipulator first takes a position, then supplies the story, then trades against the people who believed it.' },
      { h3: 'Pump and dump' },
      { def: ['Pump and dump', 'Buying a security, talking its price up with false or misleading optimism, and then selling to those who were persuaded. The mirror image, spreading false gloom after selling short, is often called short and distort.'] },
      { p: 'Thinly traded small companies are the usual target, because a modest amount of buying moves the price and few analysts are there to contradict the story. Follow the numbers in an invented scheme.' },
      { worked: { title: 'Worked example: the anatomy of a pump and dump', setup: 'A group buys 2,000,000 shares of Harrowgate Tin at an average price of $1.10. It then floods forums with claims of a giant new ore body, for which no survey exists. The price reaches $4.20. The group sells everything at an average of $3.90. When no survey appears, the price falls to $0.80.',
        steps: [
          'Cost: `2,000,000 × 1.10 = $2,200,000`',
          'Proceeds: `2,000,000 × 3.90 = $7,800,000`',
          'Profit for the group: `7,800,000 − 2,200,000 = $5,600,000`',
          'Loss per share for a follower who bought at the average exit price: `3.90 − 0.80 = $3.10`',
          'Loss in percentage terms: `3.10 ÷ 3.90 = 79.5%`'
        ],
        answer: 'Nothing about the company changed. The profit was moved from people who trusted a false story to those who wrote it.' } },
      { fig: { type: 'line', title: 'Harrowgate Tin: buy quietly, talk loudly, sell to believers', x: 'Week', y: 'Share price ($)', series: [{ name: 'Price', pts: [[0, 1.0], [1, 1.1], [2, 1.2], [3, 2.1], [4, 3.4], [5, 4.2], [6, 3.6], [7, 1.5], [8, 0.8]] }], marks: [{ x: 1, y: 1.1, label: 'Group buys' }, { x: 5, y: 4.2, label: 'Group sells near the top' }], note: 'The story starts in week 2, after the buying. By week 8 no survey has appeared and the price is $0.80.' } },
      { h3: 'Other false signals made of words' },
      { list: [
        '**Spreading rumours:** passing on a story you know to be false, or do not care to check, in order to move a price',
        '**Statements true in part:** quoting the one good trial out of ten and hiding the nine failures',
        '**Fake independence:** paying for "research" on a stock you own and hiding both the payment and the position',
        '**Corrupted inputs:** submitting a false rate to a benchmark, or feeding a pricing model or a rating with assumptions known to be wrong, so that a complex product looks safer than it is',
        '**Issuer spin:** a finance officer who releases a misleading update to lift the price before a share sale'
      ] },
      { p: 'Such conduct normally breaches Standard I(C) on misrepresentation as well, because a false statement was made. The two are not the same. I(C) asks if the statement was false or misleading. II(B) asks whether it was meant to mislead the market about a security. A pump and dump does both.' },
      { h3: 'Honest opinions are safe' },
      { p: 'You may be publicly bullish on a share you own, or bearish on one you have sold short. Markets need argument. Keep to facts you have checked, label opinion as opinion, and disclose your position. Being wrong is not manipulation. Knowing that it is false, or not caring, is the problem.' },
      { trap: 'Repeating a rumour "for information only" is not a safe harbour. If you pass on an unchecked story and trade on the reaction, the label does not save you. Reporting to compliance that a rumour is going round is a different act and is quite proper.' },
      { key: 'Words manipulate when they are false or misleading and meant to move others to trade; checked facts, honest opinion and disclosed positions are legitimate, even when they move the price.' }
    ] },

    { id: 'transaction-based', h: 'Transaction-based manipulation: false trades and forced prices', los: [5], blocks: [
      { p: 'Here the lie is told by the order book. Other traders see volume, bids or a closing price and draw natural conclusions. The manipulator has arranged for those conclusions to be wrong.' },
      { h3: 'Trades that are not real' },
      { p: 'In a **wash trade** the same person is, in effect, both buyer and seller. Ownership does not change and no risk is taken, but the tape shows volume. **Matched orders** do the same through a friend: two people agree on size, price and time so that their orders meet. Viewers think the stock is active.' },
      { eg: 'You sell a chair to yourself ten times at a rising price and then show buyers the "sales history". Every sale is recorded and none of them is real.' },
      { h3: 'Orders that are not meant' },
      { def: ['Spoofing', 'Placing visible orders that you intend to cancel before they are filled, to create a false look of demand or supply. Layering is the same trick with several orders stacked at different prices.'] },
      { worked: { title: 'Worked example: spoofing an order book', setup: 'Shares of Orrin Paper are quoted at $20.00 bid and $20.04 offered, with about 3,000 shares on each side. A trader holds 10,000 shares and wants to sell them for more than $20.00.',
        steps: [
          'He enters visible buy orders for 90,000 shares, spread between $19.96 and $19.99, just below the best bid so that they are unlikely to be filled',
          'The visible wish to buy looks like `(90,000 + 3,000) ÷ 3,000 = 31` times the wish to sell. Others conclude that the price will rise and raise their bids to $20.11',
          'He sells his 10,000 shares at $20.11 and at once cancels all 90,000 shares of buy orders',
          'Extra money taken: `10,000 × (20.11 − 20.00) = $1,100`'
        ],
        answer: 'The buy orders were never meant. Their only job was to be seen. Repeated hundreds of times a day by a computer program, small sums add up, and the programmer and supervisor share the responsibility.' } },
      { h3: 'Prices pushed at the moment that counts' },
      { p: '**Marking the close** means trading just before the market shuts in order to set the closing price. Closing prices feed fund values, fees, bonuses, index levels, margin calls and option payoffs, so a small trade can move a lot of money. The last moments of a month or quarter are the favourite time.' },
      { worked: { title: 'Worked example: a small trade that moves a large valuation', setup: 'A fund with net assets of $60 million owns 3,000,000 shares of thinly traded Tarn Valley Dairy, last traded at $8.00. In the final minute of the quarter the manager buys 4,000 shares and lifts the close to $8.40. The fund charges a performance fee of 20% of gains.',
        steps: [
          'Most she can have overpaid on the trade: `4,000 × 0.40 = $1,600`',
          'Rise in the stated value of the holding: `3,000,000 × 0.40 = $1,200,000`',
          'Added return for the quarter: `1.2 ÷ 60 = 2.0%`',
          'Extra performance fee: `20% × 1,200,000 = $240,000`'
        ],
        answer: 'About $1,600 of overpayment created $240,000 of fees and a false record. The trade makes no sense as an investment, which is why its purpose is easy to read.' } },
      { p: 'Related tricks include **ramping**, a run of purchases at ever higher prices to create a trend that others will follow, and trading in a share just before an option expires in order to push it past the strike price.' },
      { h3: 'Control of supply: corners and squeezes' },
      { def: ['Corner', 'Gaining enough control over the supply of an asset to dictate the price to people who must buy it, such as traders who have sold it short or must deliver it under a futures contract.'] },
      { p: 'A common route runs through derivatives. A trader buys futures, then buys up most of the asset that sellers of those futures must deliver. When delivery is due, they can get it only from the trader, at the trader’s price. Case 12 works through the numbers. Links between a derivative and its underlying asset are a favourite exam setting.' },
      { p: 'Holding a large position is not the offence. A mill that stores a lot of metal because it needs it has done nothing wrong. The offence is gaining or using control in order to force an artificial price.' },
      { trap: 'Cancelling an order is not spoofing by itself. Traders cancel all day as conditions change. Look for orders placed with no wish to trade: large, visible, just away from the market, pulled as soon as the opposite trade is done.' },
      { key: 'Wash trades fake volume, spoofing fakes demand, closing trades fake a valuation and corners fake scarcity; in each one the trade exists to mislead or to force a price.' }
    ] },

    { id: 'legitimate', h: 'Legitimate trading that looks similar', los: [6], blocks: [
      { p: 'The Standard is not a ban on being clever. Traders may use better analysis, faster systems, bigger resources and differences between markets. They may also trade for reasons unrelated to value, such as tax. The exam often describes such a trade in suspicious language and waits for you to call it a breach.' },
      { table: { caption: 'Pairs that look alike', head: ['Legitimate', 'Why it is fine', 'Manipulative twin'], rows: [
        ['**Tax trade:** selling at a loss to use the loss against gains', 'Real sale, real tax reason, nobody misled', 'Selling to yourself or an ally to show volume or a price'],
        ['**Arbitrage:** buying in one market and selling in another', 'It profits from a gap that already exists and helps to close it', 'Creating the gap with false trades or news'],
        ['**Large order worked over days**', 'The aim is a low impact on price', 'Ramping, where the impact is the aim'],
        ['**Trading in the closing auction** to match an index', 'A real need for the closing price, by a stated method', 'Marking the close to lift a valuation'],
        ['**Market making or a disclosed liquidity agreement**', 'Real quotes, real risk, terms made public', 'Secretly paid or circular trades to fake activity'],
        ['**A public negative report by a short seller**', 'Researched, honest, position disclosed', 'Short and distort'],
        ['**Cancelling orders when news arrives**', 'The wish to trade was real when the order was placed', 'Spoofing']
      ] } },
      { h3: 'Tax trades' },
      { p: 'An investor sells shares at a loss to reduce tax, and buys a similar but different share to stay invested. The sale is real and the purpose is honest. The word "wash" causes confusion here. A **wash sale** in some tax systems is a sale followed quickly by buying back the same thing, which may mean that the tax loss is refused. That is a tax rule. A **wash trade** is a fake trade made to mislead the market.' },
      { h3: 'Arbitrage' },
      { p: 'Suppose a share trades at $50.00 in one city and at the equivalent of $50.30 in another. A trader buys the first and sells the second, earning `50.30 − 50.00 = $0.30` a share before costs. Her trades push the first price up and the second down. She does move prices, but towards each other and towards accuracy. The market becomes more truthful, not less.' },
      { h3: 'Liquidity agreements' },
      { p: 'A company with few trades may pay a dealer to quote buying and selling prices every day. This helps investors to trade. It is acceptable when the arrangement is disclosed, the rules of the market allow it, and the dealer’s trades are real and at risk. Disclosure is what keeps the signal honest: investors who see higher volume know part of the reason.' },
      { p: 'Take away the disclosure and the same payments become a hidden way of making a share look popular. Add trades between the dealer’s own accounts, and disclosure no longer helps, because those trades are false in themselves.' },
      { eg: 'A new restaurant offers a half-price opening week with a sign in the window. The crowd is real and everyone knows why it is there. If it paid the crowd in secret, passers-by would be misled by the same sight.' },
      { trap: 'Disclosure helps an arrangement that is real. It does not cure a sham. "We told the exchange that we would trade with ourselves" does not turn a wash trade into liquidity.' },
      { key: 'Real reasons, real risk and openness mark legitimate trading; moving a price, saving tax, exploiting a gap or being paid for disclosed liquidity is not manipulation.' }
    ] },

    { id: 'prevent-manipulation', h: 'Preventing manipulation: procedures for a person and a firm', los: [7], blocks: [
      { p: 'II(B) is a rule about purpose, so the best controls make purpose visible. If every unusual trade has a reason written down before it happens, honest people are protected and dishonest ones are exposed.' },
      { h3: 'What a member should do' },
      { list: [
        '**Write the reason first:** note why a trade is being made, above all for a large order in a thin security or near the close',
        '**Work orders to limit impact:** and use recognised methods when you need the closing price',
        '**Check before you speak:** verify facts in reports, posts and interviews; separate fact from opinion; disclose positions',
        '**Refuse to pass on rumours:** take suspicious stories to compliance, not to clients or chat groups',
        '**Decline odd instructions:** if a client or a boss asks for a trade "to tidy up the price", refuse and report it',
        '**Step away:** if the firm continues after you object, disassociate yourself from the activity, as Standard I(A) requires, and take advice on any duty to report'
      ] },
      { h3: 'What a firm should do' },
      { list: [
        '**Surveillance:** alerts for wash trades, trades between related accounts, high cancellation rates, and purchases in the last minutes of a period',
        '**Rules for the close:** approval for month-end trades in thin holdings, with somebody other than the manager setting the valuation',
        '**Position limits:** checks on large holdings in a security that is also deliverable against a derivative the firm holds',
        '**Review of words:** approval for public statements on securities, checks on social media, and a ban on trading around the firm’s own publicity',
        '**Testing algorithms:** review of what an order program is designed to do, with a named person responsible',
        '**Pay that does not tempt:** bonuses and fees that do not hang on one closing price',
        '**Openness:** written, approved and public terms for any liquidity agreement'
      ] },
      { worked: { title: 'Worked example: reading a surveillance report', setup: 'Compliance officer Noor Rahimi sees three alerts. (A) An index fund bought 2% of a share’s daily volume in the closing auction on the day the index changed. (B) A trader cancelled 98% of his large orders within two seconds, each time just after a small trade on the opposite side. (C) Two accounts run by one manager swapped the same 5,000 shares six times in a day, each time a little higher.',
        steps: [
          'Alert A: the fund must match the index at the closing price, the size is small, and the method is stated. Record the reason and close the alert',
          'Alert B: the cancellations follow the opposite trades like clockwork. This is the pattern of spoofing. Suspend the trader’s access, keep the data and investigate',
          'Alert C: shares going back and forth six times between accounts under one control have no investment purpose. This is the pattern of wash trading, and the rising price makes it worse. Stop it and escalate'
        ],
        answer: 'A is legitimate, B and C need action. In each one Noor asked the same thing: does this trade have a purpose that survives if nobody is fooled?' } },
      { p: 'A supervisor who sees such alerts and does nothing has a problem of her own under Standard IV(C). An analyst who writes up the false volume as a sign of "growing interest" may have one under V(A), since a reasonable basis requires asking where the volume came from.' },
      { key: 'Make purpose visible: written reasons, checked statements, limited price impact and trade surveillance, with someone independent reviewing closing trades, large positions and algorithms.' }
    ] },

    { id: 'cases-manipulation-words', h: 'Manipulation: three worked cases on words, prices and orders', los: [5, 6], blocks: [
      { p: 'Use the same order for every case: what did others see, was it false, and why was it done? If the purpose survives without anyone being fooled, look elsewhere for a breach.' },
      { worked: { title: 'Case 7: the channel with 40,000 followers', setup: 'Dario Venn, a CFA candidate, owns shares of Copse Robotics. On his investing channel he says, "I am hearing of a huge government order." He heard nothing of the kind. He says that viewers should do their own research. The price rises 30% and he sells. Question: does the disclaimer help?',
        steps: [
          'What others saw: news of an order. False? Yes, he made it up',
          'Purpose: he owned the shares, spoke, and sold into the rise. The sequence shows the aim',
          'The disclaimer does not make a false statement true, nor does it tell viewers that he owns the shares',
          'Is this II(A)? No. There was no true inside news. It is false information'
        ],
        answer: 'Verdict: violation of II(B), and also of I(C) on misrepresentation. What he should have done: speak only on checked facts, label opinions, disclose his holding, and never invent or pass on a rumour.' } },
      { worked: { title: 'Case 8: buying what falls out of an index', setup: 'Mateus Farias knows from the index provider’s public notice that Elmbrook Tools will leave an index on Friday. Index funds must sell. He buys the shares cheaply in Friday’s closing auction, plans to hold them until the pressure fades, and makes 4% in two weeks. His order was 12% of the day’s volume. Question: did he exploit the market improperly?',
        steps: [
          'Information: the notice was public, so II(A) is not in play',
          'What others saw: a real buyer who took real risk. If the share had gone on falling, he would have lost',
          'His buying supported the price at a moment of forced selling, which reduced the distortion',
          'Purpose: profit from a known inefficiency. This does not depend on anyone being deceived'
        ],
        answer: 'Verdict: no violation. Trading at the close is not marking the close unless the aim is to set a false price. Mateus wanted shares at a low price, not a high print.' } },
      { worked: { title: 'Case 9: "any of my orders could have been filled"', setup: 'Kaito Morland trades index futures. He puts in large sell orders on several price levels above the market, buys a small amount as the price slips, and then cancels the sell orders within a second. He does this 300 times in a week. He argues that the orders were real, because anyone could have hit them. Question: does the chance of a fill make them honest?',
        steps: [
          'What others saw: heavy supply, so they lowered their prices. Did he wish to sell? The pattern says no: he was buying',
          'A risk of being filled is not a wish to be filled. He placed the orders away from the market and pulled them as soon as the purchase was done',
          'The repeated sequence, 300 times, rules out changes of mind'
        ],
        answer: 'Verdict: violation, by spoofing and layering. What he should have done: enter only orders that he was willing to have filled. What the firm should have done: monitor cancellation patterns and question him after the first few, not after 300.' } },
      { key: 'Invented news with a position behind it is manipulation, whatever the disclaimer says. Trades at the close and cancelled orders are judged by their purpose.' }
    ] },

    { id: 'cases-manipulation-trades', h: 'Manipulation: three worked cases on tax, liquidity and supply', los: [5, 6, 7], blocks: [
      { worked: { title: 'Case 10: a tax sale in December', setup: 'Solveig Aune manages a taxable account for a client. The client has large gains this year. She sells a utility share at a loss and on the same day buys a different utility with similar features. In a different matter, a colleague suggests that she cross 20,000 shares of a small stock between two of her discretionary accounts each Friday, "so that people see some volume". Question: which of the two is a problem?',
        steps: [
          'The tax sale: a true change of ownership to an outside buyer, done to use the loss against gains, with no wish to mislead. The purchase keeps the client invested',
          'She must check the tax rules on repurchases, but that is a matter of competent advice and not of manipulation',
          'The Friday cross: ownership moves only between accounts that she controls. Its stated aim is for others to see volume that is not real demand'
        ],
        answer: 'Verdict: the tax trade is fine. The Friday crosses would violate II(B), and she must refuse. Crossing shares between clients can be proper when each side has a real need, the price is fair, and it is disclosed and permitted. Here the only reason was the appearance.' } },
      { worked: { title: 'Case 11: paid to provide liquidity', setup: 'Small company Whinfell Labs hires broker Tarrant & Coe to quote prices in its shares every day for a fixed fee. An exchange notice discloses the agreement and the fee, and the broker’s own capital is at risk. Three months later Whinfell needs higher average volume to qualify for an index. Its finance director asks the broker’s two desks to trade with each other every afternoon, "as part of the same agreement". Question: where is the line?',
        steps: [
          'First stage: the quotes are real, outsiders can trade on them, and the market knows about the payment. The signal is honest',
          'Second stage: the two desks belong to one firm, so nobody’s ownership or risk really changes. The volume is false',
          'Purpose: to mislead the index provider and investors about how actively the share trades',
          'The old disclosure described real quoting. It did not cover sham trades, and no disclosure could make them real'
        ],
        answer: 'Verdict: the disclosed agreement is legitimate; the afternoon trades would violate II(B). What the broker should do: refuse in writing, tell its compliance team, and consider ending the contract. The finance director, if a member or candidate, has violated by arranging it.' } },
      { worked: { title: 'Case 12: buying the whole bond issue', setup: 'Rafael Quintero’s fund sees that a $400 million bond issue of Ostler Rail is the only bond that sellers of a certain futures contract can deliver. The fund buys $320 million of it and refuses to lend or sell, having bought $250 million face value of the futures. His email says, "They will have to come to us." A second fund, a pension plan, holds the other $80 million to match its liabilities and does not wish to sell either. Question: are both holders guilty?',
        steps: [
          'Quintero’s share of the issue: `320 ÷ 400 = 80%`',
          'Bonds available elsewhere: `400 − 320 = 80`, or $80 million, against $250 million that must be delivered',
          'Shortfall: `250 − 80 = 170`, or $170 million, which only he can supply',
          'His email states the purpose: to force the short side to pay his price. This is a squeeze through control of the deliverable asset',
          'The pension plan also declines to sell, but it holds the bonds for its liabilities, has no futures and does not seek to move the price'
        ],
        answer: 'Verdict: Quintero violated II(B). The pension plan did not. What he should have done: keep the position within limits, and never combine control of the supply with a futures position designed to trap the other side.' } },
      { trap: 'Several cases hold one proper act and one improper act by the same person. The exam does this too. Read which act the question asks about before you answer.' },
      { key: 'Trades with yourself and supply held back to force a price are manipulation; tax reasons, disclosed quoting and long-term holding are not.' }
    ] },

    { id: 'vignette', h: 'A mini vignette, worked question by question', los: [0, 1, 2, 4, 5, 6, 7], blocks: [
      { p: 'Level II sets ethics as a case of about a page followed by linked questions. Read the story first, then follow the reasoning for each question. Everyone named is a CFA charterholder or candidate.' },
      { h3: 'Ardenbrook Capital' },
      { p: 'Oskar Lindgaard is a health analyst at Ardenbrook Capital. For three months he studies Kestrel Diagnostics, a listed maker of blood tests. He reads its filings and public hospital tenders, and interviews 25 laboratory managers about how many tests they run. No single laboratory is an important customer. He forecasts revenue of $336 million against a published consensus of $300 million, and drafts a buy recommendation with dated notes.' },
      { p: 'On Tuesday he makes a last call. The laboratory manager says, "I also sit on the regulator’s expert panel. Yesterday we voted to refuse approval of Kestrel’s new heart test. It will be announced on Friday." The consensus forecast counts on that test. Oskar withdraws his draft.' },
      { p: 'He then says to portfolio manager Meera Sandhu, "I would leave Kestrel alone this week. I cannot tell you why." Meera had planned to buy that afternoon. She cancels the order.' },
      { p: 'Only afterwards does Oskar tell compliance officer Paul Achterberg. Paul sends an email to all staff: "Kestrel Diagnostics is restricted until Friday’s regulatory news." The firm’s market-making desk goes on filling customer orders in Kestrel without taking positions of its own.' },
      { p: 'The same week, on the last trading day of the month, senior trader Celeste Moreau looks after a fund that owns 2,400,000 shares of thinly traded Brackenfell Quarry. In the last two minutes she buys 6,000 shares in rising steps and the close moves from $5.20 to $5.46. In a client’s taxable account she also sells a bond at a loss to offset gains and buys a similar bond from another issuer.' },
      { p: 'Last, junior analyst Theo Marchetti belongs to a paid forum with 300 members. A member who works in the accounts team of listed retailer Hollin Stores posts its sales for the month, which are not yet released. Theo tells his manager, "It is on the internet, so it is public," and proposes a trade.' },
      { worked: { title: 'Question 1: before Tuesday’s call, could Oskar have issued his buy recommendation?', setup: 'Consider only what he had before the last call.',
        steps: [
          'Tiles: filings and public tenders are public. The 25 interviews are nonpublic, but no single laboratory is an important customer, so each fact is not material',
          'Conclusion: `(336 − 300) ÷ 300 = 12%` above consensus. That is striking, but the size of a conclusion does not matter when the tiles are clean',
          'Records: dated notes support the route he took'
        ],
        answer: 'Yes. This is a legitimate mosaic.' } },
      { worked: { title: 'Question 2: did Oskar comply with II(A) on Tuesday?', setup: 'He withdrew the draft, spoke to Meera, and then told compliance.',
        steps: [
          'The vote is material, because forecasts count on the test, and it is nonpublic until Friday. Withdrawing the draft was right',
          'His words to Meera carried the message without the detail. She changed her action because of them. That is causing another person to act',
          'Going to compliance was right, but the order was wrong: compliance should have come first, and Meera not at all'
        ],
        answer: 'No. He violated II(A) by the hint. He should have stopped, told only Paul, and answered any question from Meera with "speak to compliance". Meera, warned by the hint, should have asked compliance before touching her order, since cancelling it alone was a reaction to inside news.' } },
      { worked: { title: 'Question 3: which part of the firm’s response most needs to change?', setup: 'Compare Paul’s email with the conduct of the market-making desk.',
        steps: [
          'The desk stayed passive and filled customer orders. That is the recommended practice, because stopping all quotes might itself be a signal',
          'Paul’s email restricted the name, which is a sound aim, but it told all staff that regulatory news is due on Friday. It spread part of the secret and pointed at its nature'
        ],
        answer: 'The email. He should have used a watch list, or a restricted notice without a reason, and he should have pressed for early release through the proper channel, here the regulator or Kestrel.' } },
      { worked: { title: 'Question 4: did Celeste violate II(B) in either trade?', setup: 'Look at the month-end purchase and the bond switch one at a time.',
        steps: [
          'Rise in the close: `5.46 − 5.20 = $0.26`, which is `0.26 ÷ 5.20 = 5%`',
          'Effect on the fund’s stated value: `2,400,000 × 0.26 = $624,000`, from a purchase of only 6,000 shares',
          'Clues: month end, last two minutes, rising steps in a thin share, and no other reason given. The purpose reads as marking the close',
          'The bond switch: a real sale, a real tax reason, a different issuer. No false signal'
        ],
        answer: 'Yes for the share purchase, no for the bond switch. She should have worked any true order patiently and left the month-end price alone.' } },
      { worked: { title: 'Question 5: is Theo right that the forum post is public?', setup: 'The post holds a retailer’s unreleased monthly sales.',
        steps: [
          'Who can see it? The 300 members who pay. The market in general cannot',
          'Material? Monthly sales from someone in the company’s accounts team are precise and matter to value',
          'So it is material nonpublic information, and proposing a trade is an attempt to have the firm act on it'
        ],
        answer: 'No. He should report the post to compliance, tell no one else, and make no proposal on Hollin until the company releases the figures.' } },
      { h3: 'How to carry this into the exam' },
      { list: [
        '**Mark the moment:** draw a line in the text at the point where the inside fact appears. Judge conduct before and after it separately',
        '**Judge acts, not people:** the same person may do one proper and one improper thing',
        '**Pick the exact Standard:** true and hidden is II(A), false or staged is II(B)',
        '**Look for the hint:** a warning, a sudden silence or a named reason can tip as surely as a full story',
        '**Choose the full remedy:** compliance first, release by the issuer, no trade meanwhile'
      ] },
      { key: 'Take each act on its own, find the moment the hidden fact or the false signal enters, and match it to the right half of Standard II and to the full remedy.' }
    ] }
  ],
  recap: [
    'Standard II protects everyone who relies on market prices, so benefit to a client or an employer is never a defence.',
    'Information is material if it would probably move the price or a reasonable investor would want it before deciding.',
    'Information is nonpublic until the market in general can get it; a call, a breakfast or a paid forum reaches only a selected group.',
    'You may not trade on material nonpublic information, recommend from it, pass it on or hint at it, in any related instrument.',
    'Inside information may be used for the confidential job it was given for, such as advising on a deal.',
    'The mosaic theory allows a striking conclusion built from public facts and nonmaterial nonpublic facts; one material nonpublic tile spoils it.',
    'Paying an expert or a data vendor does not turn a secret into public information.',
    'On receiving inside information: stop, test, report only to compliance, press the issuer to publish, stay restricted, resume after release.',
    'Firms need one clearing point, a firewall that works in practice, a quiet watch list, an open restricted list, personal trading limits and care with their own book.',
    'A market-making desk should become passive while the firm holds a secret; a merger arbitrage desk should stop trading the name.',
    'Manipulation is a false signal made with intent to deceive, either by words or by trades.',
    'Pump and dump, wash trades, spoofing, marking the close and corners all depend on others being fooled or trapped.',
    'Tax trades, arbitrage, honest research with a disclosed position and disclosed liquidity agreements are legitimate because their purpose is real.'
  ],
  formulas: [],
  glossary: [
    ['Material information', 'Information that would probably affect a security’s price or that a reasonable investor would want before deciding.'],
    ['Nonpublic information', 'Information that is not yet available to the market in general.'],
    ['Selective disclosure', 'An issuer telling material news to a chosen few instead of to everyone.'],
    ['Tipping', 'Passing inside information, or a hint of it, to someone who may act on it.'],
    ['Wall-crossing', 'Agreeing to receive confidential deal information and to stop trading the name until it is released or dropped.'],
    ['Tender offer', 'A public offer to buy shares directly from shareholders, usually at a premium.'],
    ['Mosaic theory', 'Reaching a usable conclusion from public facts plus nonpublic facts that are not material.'],
    ['Alternative data', 'Unusual data sets such as card spending panels or satellite pictures, used to estimate business activity.'],
    ['Firewall', 'Barriers that stop confidential information from moving between parts of a firm.'],
    ['Watch list', 'A confidential list of names that compliance monitors without telling staff.'],
    ['Restricted list', 'A list of names that staff may not trade or recommend without approval.'],
    ['Market manipulation', 'Creating a false picture of price, volume or prospects in order to deceive others.'],
    ['Pump and dump', 'Buying, spreading false optimism, then selling to those who believed it.'],
    ['Short and distort', 'Selling short, then spreading false bad news.'],
    ['Wash trade', 'A trade in which the same party is in effect both buyer and seller.'],
    ['Spoofing', 'Placing orders with the intention of cancelling them, to mislead others about demand or supply.'],
    ['Marking the close', 'Trading near the end of the day in order to set a false closing price.'],
    ['Corner', 'Control of enough supply to dictate the price to those who must buy.'],
    ['Liquidity agreement', 'A contract under which a dealer is paid to quote prices; acceptable when disclosed and real.']
  ],
  checks: [
    ['5/20000*100', '0.025%'],
    ['5/25*100', '20%'],
    ['(27/20-1)*100', '35%'],
    ['160000*2750', '440,000,000'],
    ['160000+160000*0.18', '188,800'],
    ['160000*1.18*2800', '528,640,000'],
    ['160000*1.18*2800/1e6-480', '48.64'],
    ['(160000*1.18*2800/480e6-1)*100', '10.1%'],
    ['2000000*1.10', '2,200,000'],
    ['2000000*3.90', '7,800,000'],
    ['2000000*(3.90-1.10)', '5,600,000'],
    ['3.90-0.80', '3.10'],
    ['(1-0.80/3.90)*100', '79.5%'],
    ['93000/3000', '31'],
    ['10000*0.11', '1,100'],
    ['4000*(8.40-8.00)', '1,600'],
    ['3000000*(8.40-8.00)', '1,200,000'],
    ['3000000*(8.40-8.00)/60e6*100', '2.0%'],
    ['0.2*3000000*0.4', '240,000'],
    ['50.30-50.00', '0.30'],
    ['320/400*100', '80%'],
    ['250-(400-320)', '170'],
    ['(336/300-1)*100', '12%'],
    ['5.46-5.20', '0.26'],
    ['(5.46/5.20-1)*100', '5%'],
    ['2400000*(5.46-5.20)', '624,000']
  ]
});
