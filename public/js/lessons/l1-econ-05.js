/* Level I Economics, Learning Module 5: Introduction to Geopolitics.
   Original teaching text written for this site. */
LESSON('r1-econ-05', {
  minutes: 75,
  why: 'Countries trade, lend, borrow, threaten and make deals, and all of it reaches the price of what you own. This chapter gives you a calm way to think about that. You learn why countries cooperate or compete, how that fits with globalisation, what the big international organisations do, which tools governments use on one another, and how an investor sorts, scores and prepares for geopolitical risk. No forecasting talent is needed, only a clear framework.',
  before: ['r1-econ-02'],
  outcomes: [
    'Describe geopolitics in terms of cooperation versus competition between countries, including who the actors are and what drives their choices',
    'Describe globalisation and nationalism, why globalisation happens, what it costs, how it can be rolled back, and how it combines with cooperation to give four archetypes of country behaviour',
    'Describe what the World Bank, the International Monetary Fund and the World Trade Organization are for and how each one supports international trade',
    'Describe geopolitical risk, its three types, and how its likelihood, velocity and impact are judged',
    'Describe the national security, economic and financial tools of geopolitics and how they affect regions and economies',
    'Describe how geopolitical risk affects investments, and how investors use scenarios and signposts to prepare for it'
  ],
  sections: [
    { id: 'what-and-who', h: 'What geopolitics is, and who takes part', los: [0], blocks: [
      { p: 'Think of a street of shops that share one narrow road. The baker needs the road for flour deliveries. The shop on the corner can block it. One shop owns the only car park. Before you know anything about the owners, you can already guess who depends on whom, who has power, and what they will argue about. Position and resources shape behaviour.' },
      { p: '**Geopolitics** applies that thought to countries. It is the study of how geography affects politics and relations between countries. Geography here means more than maps: it covers location, neighbours, access to the sea, climate, population, and what is in the ground.' },
      { def: ['Geopolitics', 'The study of how geography affects politics and international relations. For investors, the interest is in how those relations change growth, trade, capital flows and the prices of assets.'] },
      { p: 'The people and bodies that take part are called **actors**. The exam sorts them into two groups, and the test is simple: does this actor carry the authority of a country?' },
      { list: [
        '**State actors** hold a country’s authority: national governments, political organisations and country leaders. They can sign treaties, set tariffs, close borders and use armed force.',
        '**Non-state actors** take part in global affairs without holding that authority: multinational companies, charities, non-governmental organisations (NGOs), and even individuals with great influence. They act through money, information, persuasion and skills.'
      ] },
      { trap: 'Size does not make a state actor. A multinational company with sales larger than the output of a small country is still a non-state actor, and the small country’s government is still a state actor.' },
      { p: 'We will follow one invented region through the whole chapter: three countries around the Merran Sea. We will also follow one invented investor, Ilona Reyes, who manages money at Harbourline, and one invented company, Tarn Motors, which makes electric motors in Karvia.' },
      { table: { caption: 'The three invented countries of the Merran Sea', head: ['Country', 'Geography', 'What it has', 'What it needs'], rows: [
        ['Karvia', 'Large, landlocked', 'Factories and skilled workers', 'Gas, and a route to the sea'],
        ['Selmora', 'Long coast, controls the Merran Strait', 'Gas fields and the main port', 'Machinery and investment'],
        ['Osmere', 'Small island', 'Banks, ships, respected courts', 'Food, energy and open markets']
      ] } },
      { p: 'Look at what the table already tells you. Karvia cannot ship a motor abroad without crossing a neighbour. Selmora earns money from being crossed. Osmere imports almost everything it eats. Each one has a strong reason to care how the other two behave.' },
      { key: 'Geopolitics studies how geography shapes relations between countries; state actors carry a country’s authority, while non-state actors influence events without it.' }
    ] },

    { id: 'cooperate-or-compete', h: 'Cooperation versus competition', los: [0], blocks: [
      { p: 'Every relationship between two countries sits somewhere on a scale. At one end they work together: they share rules, trade freely and settle arguments by talking. At the other end they work against each other. Most pairs of countries live in between, and they cooperate on some subjects while competing on others.' },
      { def: ['Cooperation', 'Countries working together towards a shared goal, or towards separate goals in a way that suits both. In practice it means agreeing rules, making standards match, and allowing goods, services, money, people and technology to move between them.'] },
      { def: ['Non-cooperation (competition)', 'Countries pursuing their own goals without agreed rules, or against each other. In practice it means inconsistent or one-sided rules, restricted movement of goods, money and people, and retaliation.'] },
      { fig: { type: 'flow', title: 'The scale from full cooperation to conflict', steps: [['Deep cooperation', 'Shared rules, open borders, joint projects'], ['Partial cooperation', 'Open in some areas, closed in others'], ['Rivalry', 'Tariffs, limits and retaliation'], ['Conflict', 'Coercion, up to armed force']], note: 'A country can sit at different points on the scale with different partners, and on different subjects.' } },
      { p: 'Cooperation is not kindness. Countries cooperate when they expect to gain from it, and they stop when they do not. So the useful question is not whether two countries are friends, but what each one wants and whether working together is the cheaper way to get it.' },
      { eg: 'Karvia and Selmora argue bitterly about who may draw water from the river they share. They still keep the railway from Karvia’s factories to Selmora’s port running every day, because Karvia needs the port and Selmora needs the fees. They compete on one subject and cooperate on another.' },
      { p: 'The next two sections go through what pushes a country one way or the other: security, economic needs, shared standards, culture, institutions, and the people in charge.' },
      { trap: 'Exam wording often offers "always cooperative" or "purely competitive" as an answer about a country. Reject absolute words. A country’s stance varies by partner, by topic and over time.' },
      { key: 'Countries cooperate when working together serves their own goals better than going alone, and the same pair can cooperate on one subject and compete on another.' }
    ] },

    { id: 'national-interest', h: 'National interest: security, resources and shared standards', los: [0], blocks: [
      { p: 'A **national interest** is a goal a country’s leaders treat as important for the country as a whole. Two kinds matter most here: staying safe, and staying supplied and prosperous.' },
      { h3: 'National security' },
      { p: '**National security** is the protection of a country, its citizens, its institutions and its economy from outside threats. These threats can be military, but they can also be digital (an attack on a power grid), or practical (losing the only pipeline that heats people’s homes).' },
      { p: 'Geography changes how a country gets security. A landlocked country depends on its neighbours to reach the world, so it usually has strong reasons to keep relations smooth. A country with coastline on a major shipping route has something others need. That gives it bargaining power, and it also gives others a reason to try to influence it.' },
      { h3: 'Economic interest and resources' },
      { p: 'Economic interest is closely tied to security, because a country that cannot get energy, food, water or key materials is not safe. Economists call what a country has naturally its **geophysical resource endowment**: such things as fertile land, water, climate, minerals and fuel.' },
      { p: 'Endowments are very unequal. A country short of something essential must trade for it, so it tends to value cooperation. A country rich in something essential gains power over the others. That power can be used gently, as a trading partner, or harshly, by threatening to cut supply.' },
      { worked: { title: 'Worked example: how exposed is Karvia to one supplier?', setup: 'Karvia uses 100 units of gas a year and buys 70 of them from Selmora. Selmora cuts its deliveries by half. Karvia has 14 units in storage. How large is the gap, and how long will storage cover it?',
        steps: [
          'Share of Karvia’s gas that comes from Selmora: `70 ÷ 100 = 70%`',
          'Gas lost in a year: `70 × 50% = 35` units',
          'As a share of all Karvia’s gas: `35 ÷ 100 = **35%**`',
          'Storage lasts `14 ÷ 35 = 0.4` of a year, which is `0.4 × 12 = **4.8**` months'
        ],
        answer: 'A half cut by one neighbour removes over a third of the country’s gas, and storage buys under five months. That is why Karvia tries to stay on good terms with Selmora, and why it looks for a second supplier.' } },
      { h3: 'Standardisation' },
      { p: 'Cooperation often looks dull, and that is a good sign. **Standardisation** is the process of agreeing common rules for making, selling, moving or using something, so that things made in one place work in another. It can cover products, processes, accounting or payments.' },
      { list: [
        '**Transport**: shipping containers come in standard sizes, so the same box fits ships, trains, lorries and cranes all over the world.',
        '**Payments**: banks in different countries use shared message formats, such as those of the SWIFT network, so a payment instruction is understood at both ends.',
        '**Finance**: the Basel standards give bank supervisors a common approach to bank capital, and International Financial Reporting Standards (IFRS) let investors read company accounts from many countries in one language.'
      ] },
      { p: 'Standards are quiet infrastructure. They cut the cost of trading with strangers. They also spread influence: a country or company whose way of working becomes the standard starts ahead, because everyone else has to adapt. That is why rivals sometimes compete over whose standard wins.' },
      { key: 'Security and access to resources push countries to cooperate when they are dependent and give them power when others depend on them; shared standards make cooperation cheap and lasting.' }
    ] },

    { id: 'soft-power-institutions', h: 'Culture, institutions, and the people who decide', los: [0], blocks: [
      { h3: 'Soft power' },
      { p: 'Force and payment are not the only ways to get your way. **Soft power** is influencing another country’s decisions without force or coercion, through attraction and respect. It is built slowly through cultural programmes, university exchanges, travel, sport, films, food, advertising and a reputation for keeping promises. A shared language or long experience of trading together helps, and an old grievance gets in the way.' },
      { eg: 'Osmere has a tiny navy, but thousands of people who now run ministries and companies in Karvia and Selmora studied at its universities. When a dispute needs a neutral judge, all sides suggest Osmere. That is soft power doing work that ships could not.' },
      { h3: 'Strong institutions' },
      { p: 'An **institution** is an established organisation or practice in a society. Some are formal, such as courts, central banks, parliaments and regulators. Others are informal, such as customs and shared expectations about how people behave.' },
      { p: 'Strong institutions make a country steadier at home and more trustworthy abroad. If contracts are enforced and rules survive a change of government, a foreign partner can believe a promise that lasts ten years. A country with weak institutions may promise just as sincerely, but its partners must price in the chance that the promise dies with the current leader.' },
      { h3: 'Ranking interests, and what cooperation costs' },
      { p: 'Countries have many goals and cannot meet them all, so they rank them. Security and basic supplies tend to come first. When two goals clash, the higher one wins. That is why a country may accept a clear economic loss to protect something it sees as vital.' },
      { p: 'Cooperation has a price too. Sharing rules means giving up some freedom to set your own, and opening markets means some local firms lose. A country cooperates as long as the benefits, as its leaders see them, are greater than those costs.' },
      { h3: 'The power and the clock of the decision maker' },
      { p: 'Decisions are made by people who have their own time limits. A leader facing an election in six months may prefer a quick, visible win to a slow, larger gain. A leader with a long and secure hold on power may plan further ahead, but may also face fewer checks. So the same country, with the same geography, can change its stance when the decision maker or the political calendar changes.' },
      { trap: 'Do not confuse soft power with financial aid tied to conditions or with sanctions. If the method is pressure or payment, it is not soft power. Soft power works by making others want the same thing.' },
      { tip: 'To analyse any country quickly, ask four questions in order: What does it need? What does it have that others need? Can its institutions keep a promise? What does its decision maker need this year?' },
      { key: 'Soft power attracts instead of forcing, strong institutions make promises believable, and leaders rank interests and act on their own political timetable.' }
    ] },

    { id: 'globalisation-nationalism', h: 'Globalisation and nationalism', los: [1], blocks: [
      { p: 'Look at the label on your shirt, then think about the phone in your hand. The cotton, the design, the chips and the app all came from different countries. That web of connections is globalisation.' },
      { def: ['Globalisation', 'The process of interaction and integration among people, companies and governments worldwide. It shows up as cross-border movement of products, information, jobs, money and culture.'] },
      { def: ['Nationalism (anti-globalisation)', 'As used in this module, the promotion of a country’s own economic interests to the exclusion or detriment of other nations’ interests. It shows up as limited economic and financial exchange with others.'] },
      { p: 'Cooperation is mostly about what **governments** agree. Globalisation is mostly about what **people and companies** do: buying, selling, investing, moving. The two often travel together, but not always. A country can trade enormously while refusing to follow shared rules, and it can keep one close ally while trading little with anyone else. That gap makes the four archetypes later in the chapter possible.' },
      { h3: 'How open is an economy?' },
      { p: 'A common measure is **trade openness**: exports plus imports as a share of **gross domestic product (GDP)**, the value of everything an economy produces in a year. The higher it is, the more the economy is tied to others.' },
      { formula: 'Trade openness = (Exports + Imports) ÷ GDP', name: 'Trade openness', where: 'All three are measured over the same year in the same currency. Imports are added, not subtracted, because the ratio measures the size of the links, not the balance.' },
      { worked: { title: 'Worked example: openness around the Merran Sea', setup: 'Yearly figures in billions of dollars. Karvia: exports 180, imports 140, GDP 800. Selmora: exports 90, imports 60, GDP 250. Osmere: exports 110, imports 95, GDP 100.',
        steps: [
          'Karvia: `(180 + 140) ÷ 800 = 320 ÷ 800 = **40%**`',
          'Selmora: `(90 + 60) ÷ 250 = 150 ÷ 250 = **60%**`',
          'Osmere: `(110 + 95) ÷ 100 = 205 ÷ 100 = **205%**`'
        ],
        answer: 'Osmere’s ratio is above 100% because goods it imports are processed or repacked and exported again, so the same goods are counted on the way in and on the way out. Osmere has the most to lose if trade around the sea is disrupted.' } },
      { h3: 'Why globalisation happens' },
      { p: 'Mostly it is driven by the choices of non-state actors: companies, investors and individuals who see something to gain. Three motivations cover nearly everything.' },
      { list: [
        '**Increasing profits.** Companies can raise sales by selling to more customers abroad, and cut costs by producing where wages, tax or materials are cheaper.',
        '**Access to resources and markets.** Companies look for reliable supplies of materials, talent and customers. Investors look for returns and for diversification that their home market cannot offer.',
        '**Intrinsic gain.** This is a benefit beyond profit: people learn, discover other ways of working, and become more productive or more open-minded through contact with others.'
      ] },
      { p: 'Money crosses borders in two main ways, and you will meet both terms often. **Portfolio investment flows** are purchases of foreign shares and bonds, short-term or long-term, without control over what is bought. **Foreign direct investment (FDI)** is long-term investment in productive assets abroad, such as building a factory or buying a controlling stake in a company. FDI is much harder to reverse in a hurry.' },
      { eg: 'Ilona buys $2 million of shares in a Selmoran port company for clients at Harbourline. That is portfolio investment, and it can be sold tomorrow. Tarn Motors builds a warehouse beside the same port. That is FDI, and it cannot be put on a train home.' },
      { trap: 'If a question asks for a motivation of globalisation, the answer is a gain someone seeks: profit, access, or intrinsic gain. Interdependence, inequality and lower standards are costs of globalisation, not motivations.' },
      { key: 'Globalisation is cross-border integration driven mainly by companies and people seeking profit, access and intrinsic gain; nationalism puts a country’s own economic interest first, at the expense of others.' }
    ] },

    { id: 'costs-rollback', h: 'The costs of globalisation and the threat of rollback', los: [1], blocks: [
      { p: 'Globalisation tends to raise total output, but totals hide people. When a cheaper supplier abroad wins an order, shoppers save a little each and one town loses its factory. The gain is spread thinly over many; the loss lands heavily on a few. Most of the pushback against globalisation starts there.' },
      { list: [
        '**Unequal gains.** Overall gains do not reach everyone. Some workers, firms and regions lose, even when the country as a whole benefits.',
        '**Lower environmental, social and governance (ESG) standards.** Companies may move production to where rules on pollution, safety or pay are weaker, or press for weaker rules at home to stay competitive.',
        '**Political consequences.** Income and wealth inequality, and the sense of being left behind, can feed movements that want to restrict trade or migration.',
        '**Interdependence.** Companies and countries come to rely on suppliers they do not control. If one link breaks, everything after it stops.'
      ] },
      { p: 'A **supply chain** is the sequence of steps and firms that turns raw material into a finished product in a customer’s hands. Long chains spread across countries are cheap in calm times and fragile in rough ones. The disruption during the COVID-19 pandemic taught this to firms everywhere: a shortage of small parts stopped the production of large things.' },
      { h3: 'What rollback looks like' },
      { p: '**Rollback** means reversing some of the integration. Total reversal is unlikely, because the cost of undoing it is so high. More often, firms and governments reshape their links in one of three ways.' },
      { list: [
        '**Reshoring the essentials.** Bringing production of vital goods, such as medicines or key components, back home so that supply cannot be cut from outside.',
        '**Spreading production again.** Adding suppliers or plants in other countries, so that no single place can stop the whole chain. The firm stays global but is less concentrated.',
        '**Doubling down on key markets.** Deepening ties with the most important markets, for example by producing inside a large market for that market’s own customers.'
      ] },
      { worked: { title: 'Worked example: is a second supplier worth paying for?', setup: 'Tarn Motors buys all its magnets through the Merran Strait. It judges there is a 5% chance each year that the route is cut, which would cost it $9.0 million. A second supplier, reached by rail, would add $0.30 million a year to costs and shrink the loss from a cut to $2.0 million.',
        steps: [
          'Expected yearly loss with one supplier: `5% × 9.0 = 0.45`, so $0.45 million',
          'Expected yearly loss with two suppliers: `5% × 2.0 = 0.10`, so $0.10 million',
          'Add the certain extra cost: `0.10 + 0.30 = 0.40`, so $0.40 million',
          'Compare: `0.45 − 0.40 = **0.05**`, a saving of $0.05 million a year on average'
        ],
        answer: 'The second supplier looks wasteful in every calm year and pays for itself on average. It also removes the $9.0 million year. This is the trade-off behind much supply chain redesign: a little efficiency given up for resilience.' } },
      { trap: 'Adding suppliers in new countries is a change in the shape of globalisation, not the end of it. Only reshoring brings the activity home.' },
      { key: 'Globalisation’s costs are unequal gains, pressure on standards, political backlash and interdependence; rollback usually means reshaping supply chains, not abandoning them.' }
    ] },

    { id: 'archetypes', h: 'Four archetypes of country behaviour', los: [0, 1], blocks: [
      { p: 'We now have two separate scales. One runs from cooperation to non-cooperation and is about governments and rules. The other runs from globalisation to nationalism and is about how much economic and financial exchange there is. Cross them and you get four corners. Each corner has a name.' },
      { table: { caption: 'The four archetypes, placed on the two scales', head: ['', 'Non-cooperation', 'Cooperation'], rows: [
        ['**Globalisation**', '**Hegemony**', '**Multilateralism**'],
        ['**Nationalism**', '**Autarky**', '**Bilateralism**']
      ] } },
      { p: 'An **archetype** is a pure type, used for thinking. Real countries do not sit in a corner. They sit somewhere inside the square, lean different ways on different subjects, and move over time. What helps an investor is the direction of movement: a drift towards autarky, for example, raises the risk that foreign capital is trapped or taken over by the state.' },
      { def: ['Autarky', 'A country that aims for political self-sufficiency, with little or no external trade or finance. State-owned enterprises usually control the strategic industries at home.'] },
      { p: 'Autarky appeals to leaders who want independence from outside pressure. It can sometimes speed up early development by protecting new industries and focusing resources. Over longer periods it tends to be costly, because the country gives up specialisation, foreign technology and competition, and living standards usually fall behind.' },
      { def: ['Hegemony', 'A regional or global leader uses its political or economic influence over others to control resources. State-owned enterprises often control key export markets.'] },
      { p: 'A hegemon is deeply linked to the world, but on its own terms: it sets rules more than it negotiates them. Others can gain from the stability it provides, such as safe sea lanes or a widely used currency. The risk comes when its influence fades or is challenged, because it may then become more competitive or more forceful.' },
      { def: ['Multilateralism', 'Countries take part in mutually beneficial trade relationships and extensive harmonisation of rules, with many partners at once. Private firms are fully integrated into global supply chains.'] },
      { def: ['Bilateralism', 'Political, economic, financial or cultural cooperation between two countries. Such a country may have several two-way deals, but negotiates each one separately and does not join broad shared rules.'] },
      { p: 'Between bilateralism and multilateralism lies **regionalism**, in which a group of countries in one area cooperates closely. It has features of both: open and harmonised inside the group, often less open to outsiders. Trade blocs are the usual example, and the next chapter, International Trade, covers how they work.' },
      { table: { caption: 'Spotting each archetype from a short description', head: ['Invented country', 'What it does', 'Archetype'], rows: [
        ['Brask', 'Bans most imports, runs steel, fuel and food through state companies, has almost no foreign lenders', 'Autarky'],
        ['Selmora, if it hardens', 'Exports gas everywhere, uses supply cuts to make neighbours accept its terms', 'Hegemony'],
        ['Osmere', 'Follows global trade rules, trades with nearly everyone, its firms sit in long supply chains', 'Multilateralism'],
        ['Dorrin', 'Keeps most markets closed, but has one deep trade and rail treaty with one neighbour', 'Bilateralism']
      ] } },
      { trap: 'Two mix-ups are common. Hegemony is non-cooperative but highly globalised, so "trades a lot" does not mean "cooperates". Bilateralism is cooperative but sits on the nationalism side, so "has a trade deal" does not mean "multilateral".' },
      { tip: 'Ask two questions of any description. Does it exchange a lot with the outside world? Does it follow shared rules? Yes and yes is multilateralism. Yes and no is hegemony. No and yes (with one partner at a time) is bilateralism. No and no is autarky.' },
      { key: 'Autarky is closed and non-cooperative, hegemony is open and non-cooperative, multilateralism is open and cooperative, bilateralism is less open and cooperates with one partner at a time.' }
    ] },

    { id: 'organisations', h: 'The IMF, the World Bank and the WTO', los: [2], blocks: [
      { p: 'Trade between strangers needs money that can be exchanged and trusted, the roads, ports and skills to produce something worth selling, and rules that everyone accepts. Three organisations each look after one of these. Keep the three jobs apart and most exam questions here answer themselves.' },
      { table: { caption: 'Three organisations, three jobs', head: ['', 'IMF', 'World Bank', 'WTO'], rows: [
        ['In one line', 'Guards monetary stability', 'Fights poverty through development', 'Hosts and oversees trade rules'],
        ['Helps when', 'A country runs short of foreign currency', 'A country lacks infrastructure, skills or institutions', 'Members disagree over trade barriers'],
        ['What it gives', 'Loans with conditions, monitoring, advice', 'Long-term loans, grants, knowledge', 'A forum for deals and a process for disputes'],
        ['Lends money?', 'Yes, for payment problems', 'Yes, for development', 'No']
      ] } },
      { h3: 'International Monetary Fund (IMF)' },
      { p: 'The IMF was agreed at the Bretton Woods conference in 1944, near the end of the Second World War. In the 1930s many countries had cut the value of their currencies and put up barriers to protect their own sales, and world trade had collapsed. The founders wanted to make that less likely. Almost every country in the world is now a member.' },
      { p: 'To buy goods from abroad, a country needs **foreign exchange**: other countries’ money. The record of all its payments to and from the rest of the world is its **balance of payments**. If foreign exchange runs out, it cannot pay for imports or repay foreign debts, and its currency may collapse. That is a balance of payments crisis, and it is the IMF’s speciality.' },
      { list: [
        '**Promote international monetary cooperation**, by giving countries a permanent place to consult each other.',
        '**Support the expansion and balanced growth of international trade.**',
        '**Promote exchange rate stability** and discourage competitive devaluation, which means deliberately pushing down your currency to take sales from others.',
        '**Help build a multilateral system of payments**, so that money can move across borders for trade.',
        '**Lend to members with balance of payments difficulties**, temporarily and with safeguards.'
      ] },
      { p: 'Those safeguards are usually policy conditions: the borrower agrees to steps such as reducing a budget deficit or repairing its banks. The IMF also watches the economies of its members and the links between them, which it calls surveillance, and it gives technical advice. For an investor, an IMF programme is a signal in two directions. It means the country is in trouble, and it means someone is lending on condition that the trouble is fixed.' },
      { h3: 'World Bank' },
      { p: 'The World Bank came out of the same 1944 conference. It first helped to rebuild countries after the war. Its aim now is to help developing countries fight poverty and grow in an environmentally sound way. It lends for the long term and for purposes such as roads, power, schools, health and better government.' },
      { list: [
        '**International Bank for Reconstruction and Development (IBRD)**: lends to middle-income countries and to creditworthy poorer ones.',
        '**International Development Association (IDA)**: gives grants and very cheap long-term loans to the poorest countries.'
      ] },
      { p: 'How does this help trade? A farmer with a good crop and no road has nothing to export. By helping to pay for infrastructure, strengthen legal and financial systems, train people and reduce corruption, the World Bank helps a country produce, sell and attract private investment.' },
      { h3: 'World Trade Organization (WTO)' },
      { p: 'The WTO began work in 1995. It replaced and widened the **General Agreement on Tariffs and Trade (GATT)**, a set of trade rules in force from the late 1940s that covered goods. The WTO’s agreements also cover services and intellectual property, such as patents and copyrights. Its members account for the great majority of world trade.' },
      { list: [
        '**Provides the framework for negotiating** trade agreements among many countries.',
        '**Administers and monitors** the agreements, and reviews members’ trade policies.',
        '**Settles disputes** between members through an agreed process.',
        '**Gives technical help and training** to developing countries.'
      ] },
      { p: 'A key principle is **non-discrimination**. A favour given to one member, such as a lower tariff, should normally be given to all members. This is called the most-favoured-nation rule. Imported goods should also be treated like local goods once they are inside the country. Exceptions exist, for example for free trade areas.' },
      { p: 'The WTO’s strength depends on its members. It does not set any country’s tariffs, and it has no police. When a member loses a case and does not comply, the WTO can authorise the other side to retaliate within limits. The process can also be weakened: the final appeal stage has been unable to hear new cases since late 2019, because members have not agreed on appointing its judges.' },
      { eg: 'Karvia runs out of foreign currency after a bad year: it calls the IMF. Selmora wants to connect its poorest province to the port by rail: it talks to the World Bank. Osmere finds that Karvia has raised tariffs on Osmere’s goods alone, against the agreed rules: it goes to the WTO.' },
      { trap: 'The classic trick swaps the IMF and the World Bank. Short-term help to pay the outside world is the IMF. Long-term help to develop is the World Bank. If the answer mentions loans from the WTO, it is wrong, because the WTO does not lend.' },
      { key: 'The IMF supports monetary stability and lends for balance of payments problems, the World Bank finances long-term development, and the WTO provides trade rules and settles trade disputes.' }
    ] },

    { id: 'tools', h: 'The tools of geopolitics', los: [4], blocks: [
      { p: 'When you want something from a neighbour you can ask, offer a trade, stop lending your lawnmower, or build a taller fence. Countries have a similar set of moves. The module sorts them by **what they act on** (security, the economy or finance) and by **which way they push** (cooperative or non-cooperative).' },
      { table: { caption: 'The tools of geopolitics', head: ['Type', 'Cooperative', 'Non-cooperative'], rows: [
        ['National security', 'Military alliances, shared intelligence, treaties on weapons or borders', 'Armed conflict, espionage, threats, blockades'],
        ['Economic', 'Trade agreements, common markets, a common currency, agreed standards', 'Tariffs, quotas, voluntary export restraints, local content rules, nationalisation'],
        ['Financial', 'Free exchange of currencies, openness to foreign investment', 'Limits on access to currency or capital markets, limits on foreign ownership, financial sanctions']
      ] } },
      { h3: 'National security tools' },
      { p: '**National security tools** influence or coerce another state by acting, directly or indirectly, on its resources, people or borders. They can be **active**, meaning in use now, or **threatened**. A threat can move markets nearly as much as the act, because investors react to what might happen.' },
      { p: 'Armed conflict is the most extreme tool: it destroys infrastructure and displaces people. **Espionage** is the secret gathering of information, from companies as well as governments. On the cooperative side, a **military alliance** pools defence: members agree to help one another, which discourages attack. The same alliance can look threatening to a country outside it.' },
      { h3: 'Economic tools' },
      { p: '**Economic tools** act through trade and production. Cooperative ones make exchange easier. A **common market** lets goods, services, workers and capital move freely among its members. Some groups go further and share a currency, which removes exchange rate risk inside the group but also removes each member’s own monetary policy.' },
      { list: [
        '**Tariff**: a tax on imports. The next chapter, International Trade, measures who gains and loses from it.',
        '**Quota**: a limit on the quantity that may be imported.',
        '**Voluntary export restraint**: the exporting country agrees to limit its sales, usually to avoid something worse.',
        '**Domestic (local) content requirement**: a rule that a set share of a product must be made at home.',
        '**Nationalisation**: the state takes over a private company or industry, sometimes with little or no payment to its owners.',
        '**Trade embargo**: a ban on trade with a particular country.'
      ] },
      { h3: 'Financial tools' },
      { p: '**Financial tools** act through money and capital. Cooperation means letting currencies be exchanged freely and letting foreigners invest. Non-cooperation means the reverse: restricting who may hold or exchange the currency, limiting foreign ownership, or cutting a target off.' },
      { p: '**Sanctions** are restrictions placed on a country, company or person to change behaviour or punish it. Financial sanctions may freeze assets held abroad or bar a bank from cross-border payments. Their force comes from the network: they bite hardest when the country imposing them is at the centre of the payment system and the target depends on it.' },
      { h3: 'Tools that do several jobs' },
      { p: 'Some tools cross the boundaries. **Cabotage** is the right of a foreign company to carry goods or passengers between two points inside a country. Many countries restrict it. The rule protects local jobs (economic), and also keeps ships and pilots available in an emergency (security).' },
      { trap: 'Classify a tool by what it acts on, not by the reason a politician gives. A tariff imposed "for national security" is still an economic tool. And watch the word "voluntary": a voluntary export restraint limits trade under pressure, so it is non-cooperative.' },
      { key: 'Tools are grouped into national security, economic and financial, each with cooperative and non-cooperative versions, and they can influence behaviour even when only threatened.' }
    ] },

    { id: 'tools-impact', h: 'How the tools affect regions and economies', los: [4], blocks: [
      { p: 'A tool aimed at one country rarely stops at its border. Throw a stone in a pond and the ripples reach every bank. To trace an effect, follow three rings: the country targeted, the country that used the tool, and the neighbours connected to both.' },
      { table: { caption: 'Following the ripples: Selmora halves its gas exports to Karvia', head: ['Ring', 'Who', 'What happens'], rows: [
        ['Target', 'Karvia', 'Energy costs rise, factories slow, inflation rises, the currency may weaken'],
        ['User', 'Selmora', 'Loses export income and tax, and its name as a reliable supplier'],
        ['Neighbours', 'Osmere and others', 'Pay more for gas, because Karvia now bids for the same cargoes; its ports may win new trade']
      ] } },
      { p: 'Three lessons follow. First, using a tool costs the user something, so a threat is more believable when the user can bear that cost. Second, some bystanders gain, and an investor may find opportunity there. Third, a small economy next door may suffer more than either of the two in the dispute, because it has no say and few alternatives.' },
      { worked: { title: 'Worked example: a tariff that moves an order', setup: 'Tarn Motors buys a gearbox from Selmora for $40 plus $4 of freight. A Karvian supplier would charge $52. Karvia puts a 25% tariff on the $40 price of imported gearboxes. Tarn buys 200,000 a year.',
        steps: [
          'Imported cost before the tariff: `40 + 4 = 44`, so $44, which is cheaper than $52',
          'The tariff: `40 × 25% = 10`, so $10 per gearbox',
          'Imported cost after the tariff: `44 + 10 = **54**`, so $54, which is now dearer than $52',
          'Tarn switches to the local supplier. Its cost rises by `52 − 44 = 8` dollars each',
          'Extra cost a year: `200,000 × 8 = $1,600,000`'
        ],
        answer: 'The Karvian supplier wins an order and hires. Selmora loses one. Tarn, a Karvian company, pays $1.6 million a year more, and its motors become less competitive abroad. The government collects no tariff on these gearboxes at all, because the imports have stopped. One tool, and four different effects.' } },
      { h3: 'Does cooperation always lower risk?' },
      { p: 'Cooperative tools generally lower the chance of conflict. Countries that trade, invest and settle disputes together have more to lose by fighting, and more ways to solve a problem early. That is good for growth and for the price of risky assets.' },
      { p: 'But close ties also carry shocks. If one member of a tightly connected group gets into trouble, the trouble spreads through trade, banks and shared currencies. So cooperation and globalisation tend to make conflict **less likely**, and make each country **more exposed** when a shock does arrive. The exam tests both halves.' },
      { p: 'Effects also differ in length. A tariff can be cut again in a day, but a factory that has moved will not come back for years. The tool may be temporary while its effect is lasting.' },
      { key: 'Follow each tool through the target, the user and the neighbours; cooperation makes conflict less likely but leaves connected economies more exposed to one another’s shocks.' }
    ] },

    { id: 'risk-types', h: 'Geopolitical risk and its three types', los: [3], blocks: [
      { p: 'You know roughly when exam results come out, you do not know when your phone will break, and you know your knees will slowly get worse. These are three different kinds of uncertainty, and you prepare for each one differently. Geopolitical risk divides in the same way.' },
      { def: ['Geopolitical risk', 'The risk associated with tensions or actions between actors, state or non-state, that affect the normal and peaceful course of international relations.'] },
      { p: 'The risk rises when the balance of cooperation shifts. A stable relationship, even a cold one, can be priced. It is a **change** in the relationship that makes investors revise what they expected about growth, trade, inflation and safety.' },
      { list: [
        '**Event risk** evolves around a set date that is known in advance: an election, a referendum, the expiry of a treaty, a summit. You know when, but not what the result will be.',
        '**Exogenous risk** is sudden or unanticipated: an unexpected attack, an invasion, an uprising, a natural disaster that triggers a political crisis. You know neither when nor what. A **black swan** is an extreme case: rare, very hard to predict, with a very large effect.',
        '**Thematic risk** is a known issue that evolves and expands over a long time: climate change, cyber threats, changing patterns of migration, the rise of political movements, long-lasting terrorism. You know what, but not how fast or how far.'
      ] },
      { table: { caption: 'Telling the three apart', head: ['Type', 'Is the date known?', 'Merran Sea example', 'How you prepare'], rows: [
        ['Event', 'Yes', 'Selmora votes on 14 May; one party wants a gas export tax', 'Plan for each result before the date'],
        ['Exogenous', 'No', 'A sudden closure of the Merran Strait', 'Build resilience beforehand'],
        ['Thematic', 'It has no single date', 'Slow drought shrinks the river that carries Karvia’s freight', 'Adjust long-term positions gradually']
      ] } },
      { trap: 'An election with a shocking result is still event risk, because the date was known. A cyber threat building over many years is thematic, while one surprise attack that shuts a port overnight is exogenous. Decide by timing, not by drama.' },
      { key: 'Event risk has a known date, exogenous risk arrives without warning, and thematic risk is known and develops over time.' }
    ] },

    { id: 'assessing', h: 'Judging a risk: likelihood, velocity and impact', los: [3], blocks: [
      { p: 'A newspaper can give you twenty worries before breakfast. Nobody can act on twenty. To rank them, ask three questions about each: how likely is it, how quickly would it reach my investments, and how big and what kind of damage would it do?' },
      { fig: { type: 'flow', title: 'Three questions to put to every geopolitical risk', steps: [['Likelihood', 'How probable is it?'], ['Velocity', 'How fast would it reach the portfolio?'], ['Impact', 'How large, and how wide?'], ['Response', 'Act, prepare, watch or ignore']] } },
      { h3: 'Likelihood' },
      { p: '**Likelihood** is the probability that the risk will happen. It cannot be measured like the odds of a dice roll, so it is a judgement. Countries that are cooperative, connected and well governed are less likely to start a conflict, because they have more to lose. Then look at motives: who gains, what would it cost them, and does their political calendar push them towards it?' },
      { h3: 'Velocity' },
      { p: '**Velocity** is the speed at which the risk, once it happens, affects an investment portfolio. It matters because it decides whether you can wait and think.' },
      { list: [
        '**High velocity (days to weeks).** Markets react at once: prices swing and investors run to safety. Exogenous shocks are often like this. There is little time to act, so preparation has to come first.',
        '**Medium velocity (weeks to months).** Effects pass through companies: supply chains are interrupted, costs rise, some sectors lose more than others. An investor has time to tilt between sectors or countries.',
        '**Low velocity (months to years).** Effects build slowly through technology, regulation, population or climate. They belong in long-term decisions about which assets to own.'
      ] },
      { fig: { type: 'line', title: 'The same total damage can arrive at three very different speeds', x: 'Months after the event', y: 'Share of the full damage already felt (%)', xTicks: [0, 6, 12, 18, 24], series: [{ name: 'High velocity', pts: [[0, 0], [1, 90], [3, 100], [24, 100]] }, { name: 'Medium velocity', pts: [[0, 0], [3, 30], [6, 60], [12, 95], [24, 100]] }, { name: 'Low velocity', dash: true, pts: [[0, 0], [6, 5], [12, 15], [24, 40]] }], note: 'Invented figures. After one month the fast risk has done 90% of its damage; after two years the slow one has done only 40%.' } },
      { h3: 'Size and nature of the impact' },
      { p: 'Impact has two sides. **Size** runs from low to high. **Nature** runs from discrete to broad. A **discrete** impact touches one company, one sector or one country. A **broad** impact touches many sectors, a whole region or the world.' },
      { p: 'The surroundings matter too. The same shock hurts more when the economy is already weak, because households, firms and governments have less room to absorb it. A fuel price jump that a booming economy shrugs off can push a slow one into recession.' },
      { h3: 'A simple scorecard' },
      { p: 'Many investment teams turn these judgements into numbers. There is no official scale. The one below is Ilona’s: likelihood from 1 (remote) to 5 (almost certain), impact from 1 (tiny) to 5 (severe), and velocity as a label.' },
      { formula: 'Score = Likelihood × Impact', name: 'Simple risk score', where: 'Each is rated 1 to 5, so the score runs from 1 to 25. Velocity is kept beside the score, because it decides the type of response rather than the rank.' },
      { worked: { title: 'Worked example: ranking four risks for one portfolio', setup: 'Ilona’s portfolio owns Selmoran and Karvian shares. The team rates four risks.',
        steps: [
          '**Gas export tax after the May election** (event). Likelihood 3, impact 4: `3 × 4 = **12**`. Medium velocity, impact mainly on energy users',
          '**Sudden closure of the strait** (exogenous). Likelihood 1, impact 5: `1 × 5 = **5**`. High velocity, broad impact',
          '**Firms moving supply chains away from the region** (thematic). Likelihood 4, impact 3: `4 × 3 = **12**`. Low velocity, broad impact',
          '**Fishing dispute between Selmora and Osmere.** Likelihood 4, impact 1: `4 × 1 = **4**`. Discrete impact'
        ],
        answer: 'The tax and the supply chain shift tie at 12 but need different work: the tax needs a plan before May, and the shift needs a change in the long-term mix. The strait scores only 5, yet it cannot be ignored, because its high velocity leaves no time to react later. The fishing dispute is loud in the news and can be left alone.' } },
      { trap: 'Velocity is not likelihood. A high-velocity risk is one that hits quickly once it occurs, even if it hardly ever occurs. Exam options often swap the two definitions.' },
      { key: 'Judge a risk by likelihood (how probable), velocity (how fast it reaches the portfolio) and impact (how large, and discrete or broad), and let velocity decide the kind of response.' }
    ] },

    { id: 'scenarios-signposts', h: 'Scenario analysis and signposts', los: [3, 5], blocks: [
      { p: 'You check two routes to the airport before you leave, not because you can predict the traffic but because you will not have time to plan when you are stuck in it. Investors do the same with scenarios.' },
      { def: ['Scenario analysis', 'Working through how a portfolio would perform under several different, clearly described possible futures. It can be qualitative (a written story), quantitative (numbers), or both.'] },
      { p: 'A good set of scenarios is small and clearly different: usually a base case, something worse and something much worse, with a better one if it is realistic. Each one is a story with a cause, a chain of effects and an ending.' },
      { worked: { title: 'Worked example: three futures for a $50 million portfolio', setup: 'Ilona’s portfolio holds 30% Selmoran shares, 20% Karvian shares, 40% high-quality government bonds from outside the region and 10% cash. The team writes three scenarios for the coming year. Their estimated returns are in the table that follows.',
        steps: [
          '**Smooth**: `0.30 × 10% + 0.20 × 8% + 0.40 × 3% + 0.10 × 2% = 3.0% + 1.6% + 1.2% + 0.2% = **6.0%**`',
          '**Friction**: `0.30 × (−12%) + 0.20 × (−8%) + 0.40 × 4% + 0.10 × 2% = −3.6% − 1.6% + 1.6% + 0.2% = **−3.4%**`',
          '**Rupture**: `0.30 × (−45%) + 0.20 × (−35%) + 0.40 × 6% + 0.10 × 2% = −13.5% − 7.0% + 2.4% + 0.2% = **−17.9%**`',
          'Weight by probability: `0.60 × 6.0% + 0.30 × (−3.4%) + 0.10 × (−17.9%) = 3.60% − 1.02% − 1.79% = **0.79%**`',
          'In money, a rupture would lose `17.9% × 50 = 8.95`, so $8.95 million'
        ],
        answer: 'The most likely result is a gain of 6.0%, but the probability-weighted return is only 0.79%, because the bad cases are so much larger than the good one. A plan based only on the most likely case would have missed that.' } },
      { table: { caption: 'Ilona’s scenarios and estimated one-year returns', head: ['Scenario', 'Probability', 'Selmoran shares', 'Karvian shares', 'Bonds', 'Cash', 'Portfolio'], rows: [
        ['Smooth: no tax, trade grows', '60%', '10%', '8%', '3%', '2%', '6.0%'],
        ['Friction: tax and retaliation', '30%', '−12%', '−8%', '4%', '2%', '−3.4%'],
        ['Rupture: strait closed', '10%', '−45%', '−35%', '6%', '2%', '−17.9%']
      ] } },
      { p: 'The bonds do better when things go wrong. In a crisis many investors sell risky assets and buy the safest ones, which lifts the price of those bonds. This is called a **flight to safety**, and it is why a mixed portfolio falls much less than its shares do.' },
      { h3: 'Building scenarios honestly' },
      { p: 'The main danger is **groupthink**: a team settles on a view because everyone else seems to hold it. Ask people to write down their own probabilities before they talk, and give someone the job of arguing the other side. Treat the probabilities as rough: test whether your decision would change if 10% were really 20%.' },
      { h3: 'Tracking risks with signposts' },
      { p: 'Once you have scenarios, you need to know which one you are drifting towards. A **signpost** is an indicator, market level, piece of data or event, such as an opinion poll, a cancelled meeting or a freight insurance price, that tells you a risk is becoming more or less likely. Choose it in advance, so that you are not swayed by the loudest headline.' },
      { table: { caption: 'Ilona’s traffic lights for the gas export tax', head: ['Signpost', 'Green', 'Amber', 'Red'], rows: [
        ['Poll share of the pro-tax party', 'Below 35%', '35% to 45%', 'Above 45%'],
        ['Monthly gas talks', 'Held', 'Postponed', 'Cancelled'],
        ['Cost of insuring cargo in the strait', 'Normal', 'Up by half', 'More than doubled']
      ] } },
      { p: 'Decide beforehand what each colour means for the portfolio. Red on two of three might mean "cut Selmoran shares by a third". Choosing good signposts takes trial and error: over time you learn which ones carry a real **signal** and which are only **noise**, movements that mean nothing.' },
      { trap: 'A signpost does not cause the risk and does not prove it will happen. It shifts your estimate of the likelihood. Politicians’ words are often noise; what they sign, spend or move is more often signal.' },
      { key: 'Scenario analysis works out in advance what each future would do to the portfolio, and signposts chosen beforehand tell you which future is becoming more likely.' }
    ] },

    { id: 'investment-effects', h: 'How geopolitical risk reaches an investment', los: [5], blocks: [
      { p: 'Every investment is worth the cash it is expected to pay, reduced for time and risk. So a geopolitical event can change its value in only two ways. It can change the **cash flows** people expect, or it can change the **return they demand** for taking the risk. Often it does both.' },
      { fig: { type: 'flow', title: 'From a political event to an asset price', steps: [['The event', 'A tool is used or threatened'], ['The economy', 'Trade, energy, inflation and capital flows change'], ['The asset', 'Expected cash falls, or the demanded return rises'], ['The price', 'Investors will pay less today']] } },
      { p: 'The extra return demanded for a risk is called a **risk premium**. Assets in places with higher geopolitical risk usually carry a higher one, which means a lower price for the same expected cash. If tension eases, the premium shrinks and prices rise, even before the cash flows improve.' },
      { p: 'To see the size of this, use the simplest valuation there is: an asset that pays the same amount every year for ever. Its value is the yearly payment divided by the required return. You met this as a perpetuity in Quantitative Methods.' },
      { formula: 'Value = Yearly cash flow ÷ Required return', name: 'Value of a level payment for ever', where: 'The required return is the risk-free rate plus the risk premium investors ask for. This shortcut has no growth in it.' },
      { worked: { title: 'Worked example: one shock, two effects on a port company', setup: 'A Selmoran port company is expected to pay $6.00 a share every year. Investors demand 8.0%. After a hostile incident they demand 1.5 percentage points more. Later, traffic also falls, and the expected payment drops to $5.40.',
        steps: [
          'Before: `6.00 ÷ 0.080 = **75.00**`',
          'The new required return is `8.0% + 1.5% = 9.5%`',
          'After the premium rises: `6.00 ÷ 0.095 = **63.16**`, a change of `63.16 ÷ 75.00 − 1 = **−15.8%**`',
          'After the cash flow falls too: `5.40 ÷ 0.095 = **56.84**`, a total change of `56.84 ÷ 75.00 − 1 = **−24.2%**`'
        ],
        answer: 'The share fell 15.8% before one ship had changed its route. A rise in the premium alone does that. If the incident passes and the premium returns to normal, that part of the loss is recovered. The part from lost traffic is not.' } },
      { h3: 'Where to look for the effects' },
      { table: { caption: 'Common channels from geopolitics to asset classes', head: ['Asset', 'What tends to happen when tension rises'], rows: [
        ['Shares in the affected region', 'Fall, with exporters and energy users often hit hardest'],
        ['Shares elsewhere', 'Mixed: rival suppliers may gain'],
        ['Bonds of governments seen as safe', 'Often rise as investors look for safety'],
        ['Bonds of the exposed country', 'Fall, because lenders demand a higher yield'],
        ['Currencies', 'The exposed one tends to weaken, and those seen as safe tend to strengthen'],
        ['Commodities', 'Rise if supply is threatened'],
        ['Property and factories in the region', 'Fall in value and become hard to sell']
      ] } },
      { p: 'These are tendencies and not laws. If the event also causes inflation, for example through energy prices, even safe bonds can fall. Tension can also cut off **liquidity**, the ability to sell quickly near the current price. That hurts most in small markets, and capital controls may stop foreigners from taking money out at all. The chapter Capital Flows and the FX Market explains those controls.' },
      { trap: 'A higher risk premium means a **higher** required return and a **lower** price today. Some candidates see "higher return" and pick the answer in which the asset is worth more.' },
      { key: 'Geopolitical risk lowers the value of an investment by cutting expected cash flows, by raising the risk premium in the required return, or both.' }
    ] },

    { id: 'acting', h: 'What an investor does about it', los: [5], blocks: [
      { p: 'Preparation is not prediction. The goal is a portfolio that can live with several futures, and a list of decisions made calmly before they are needed.' },
      { table: { caption: 'Matching the response to the risk', head: ['Risk', 'Typical speed', 'Sensible response'], rows: [
        ['Exogenous shock', 'High', 'Diversify and hold some safe, liquid assets beforehand'],
        ['Event with a date', 'High or medium', 'Work out each result in advance; reduce positions that are too large; decide your triggers'],
        ['Theme', 'Medium or low', 'Change long-term weights, and favour firms that are adapting']
      ] } },
      { h3: 'Decisions at three levels' },
      { list: [
        '**Asset allocation (the long-term mix).** How much belongs in each region and asset class? Slow, broad risks belong here.',
        '**Tactical tilts (months).** Medium-speed risks can be handled by shifting between countries or sectors, such as from energy users to energy producers.',
        '**Security selection (single companies).** Two firms in the same country can differ hugely. Ask where each one sells, where it buys, whether it has a second supplier, and which government could stop it.'
      ] },
      { worked: { title: 'Worked example: what a smaller weight buys', setup: 'Before the election Ilona moves 10% of the portfolio from Selmoran shares to the government bonds, so the weights become 20%, 20%, 50% and 10%. The scenario returns are the same as before.',
        steps: [
          '**Smooth**: `0.20 × 10% + 0.20 × 8% + 0.50 × 3% + 0.10 × 2% = 2.0% + 1.6% + 1.5% + 0.2% = **5.3%**`',
          '**Friction**: `0.20 × (−12%) + 0.20 × (−8%) + 0.50 × 4% + 0.10 × 2% = −2.4% − 1.6% + 2.0% + 0.2% = **−1.8%**`',
          '**Rupture**: `0.20 × (−45%) + 0.20 × (−35%) + 0.50 × 6% + 0.10 × 2% = −9.0% − 7.0% + 3.0% + 0.2% = **−12.8%**`',
          'Weight by probability: `0.60 × 5.3% + 0.30 × (−1.8%) + 0.10 × (−12.8%) = 3.18% − 0.54% − 1.28% = **1.36%**`'
        ],
        answer: 'The change gives up 0.7 of a percentage point if all goes well and saves 5.1 points if the strait closes. With these probabilities the average also rises from 0.79% to 1.36%. If Ilona thought the smooth case was far more likely, the same move could lower the average, so the decision depends on a judgement that must be written down and reviewed.' } },
      { fig: { type: 'bars', title: 'The smaller Selmoran holding loses less in a rupture and gains a little less in calm', unit: '%', dp: 1, items: [['Smooth, 30% held', 6.0], ['Smooth, 20% held', 5.3], ['Friction, 30% held', -3.4], ['Friction, 20% held', -1.8], ['Rupture, 30% held', -17.9], ['Rupture, 20% held', -12.8]] } },
      { h3: 'Resisting the urge to react to everything' },
      { p: 'Geopolitical news is frightening and constant, and most of it never reaches company profits. After a sudden shock, prices in broad markets have often fallen quickly and recovered once the damage proved limited. An investor who sells at the bottom turns a temporary fall into a permanent loss. An event deserves action when it changes long-term cash flows or the long-term risk premium.' },
      { p: 'The opposite mistake is to assume that every shock fades. Some do lasting harm: assets are seized, a market closes to foreigners, a supply chain moves for good.' },
      { list: [
        '**Match it to the client.** An investor with a long horizon and little need for cash can sit through a fast shock. One who must pay out next month cannot, and should hold less risk before the event.',
        '**Ask whether the risk is paid for.** Avoiding all geopolitical risk means owning very little. If the price already offers a fair premium, holding a modest, diversified amount can be the right choice.',
        '**Watch for hidden concentration.** Ten companies in ten countries that all ship through one strait are one bet, not ten.'
      ] },
      { p: 'Finally, keep your own politics out of it. The question is not who is right, but what each actor is likely to do, what that would do to the portfolio, and whether the price already reflects it.' },
      { trap: 'If a question asks for the best response to a low-velocity thematic risk, choose the gradual change in long-term allocation. If it asks about a high-velocity shock, choose preparation beforehand. An immediate large sale after a sudden shock is usually the wrong answer.' },
      { key: 'Prepare for fast shocks before they happen, plan for dated events, adjust slowly for themes, and act on lasting changes to cash flows or risk premiums, not on headlines.' }
    ] }
  ],
  recap: [
    'Geopolitics studies how geography affects politics and relations between countries, through state actors and non-state actors.',
    'Countries cooperate when it serves their interests, and one country can cooperate on some subjects and compete on others.',
    'Security, resources, standards, culture, institutions and the decision maker’s own timetable all shape how cooperative a country is.',
    'Globalisation is driven by the search for profit, for access to resources and markets, and for intrinsic gain.',
    'Its costs are unequal gains, pressure on ESG standards, political backlash and interdependence, and rollback usually reshapes supply chains without ending them.',
    'Autarky is closed and non-cooperative; hegemony is globalised and non-cooperative; multilateralism is globalised and cooperative; bilateralism cooperates with one partner at a time.',
    'The IMF looks after monetary stability and balance of payments lending, the World Bank after long-term development, and the WTO after trade rules and disputes.',
    'National security, economic and financial tools each have cooperative and non-cooperative versions, and a threat alone can have an effect.',
    'Close ties make conflict less likely but make each country more vulnerable to a shock elsewhere.',
    'Event risk has a known date, exogenous risk is sudden, and thematic risk is known and evolves over time.',
    'Rank risks by likelihood, velocity and impact; velocity is the speed at which the effect reaches the portfolio, not the chance that it happens.',
    'Scenarios show what each future would do to a portfolio, and signposts chosen in advance show which one is becoming more likely.',
    'Geopolitical risk lowers value through smaller expected cash flows, a higher risk premium, or both.',
    'Prepare before fast shocks, plan around dated events, adjust gradually to themes, and avoid selling on headlines alone.'
  ],
  formulas: [
    ['Trade openness', 'Trade openness = (Exports + Imports) ÷ GDP'],
    ['Simple risk score', 'Score = Likelihood × Impact'],
    ['Value of a level payment for ever', 'Value = Yearly cash flow ÷ Required return']
  ],
  glossary: [
    ['Geopolitics', 'The study of how geography affects politics and international relations.'],
    ['State actor', 'A participant with the authority of a country, such as a national government or its leader.'],
    ['Non-state actor', 'A participant in global affairs without a country’s authority, such as a multinational company, a charity or an NGO.'],
    ['Geophysical resource endowment', 'What a country has naturally: land, water, climate, minerals and fuel.'],
    ['Standardisation', 'Agreeing common rules for making, selling, moving or using something.'],
    ['Soft power', 'Influencing another country without force or coercion, through attraction and respect.'],
    ['Globalisation', 'Interaction and integration among people, companies and governments worldwide.'],
    ['Nationalism', 'Here, promoting a country’s own economic interests to the exclusion or detriment of others.'],
    ['Foreign direct investment (FDI)', 'Long-term investment in productive assets abroad, such as a factory or a controlling stake.'],
    ['Portfolio investment flows', 'Cross-border purchases of securities such as shares and bonds, without control.'],
    ['Reshoring', 'Bringing production back to the home country.'],
    ['Autarky', 'Aiming for self-sufficiency, with little or no external trade or finance.'],
    ['Hegemony', 'A regional or global leader using its influence over others to control resources.'],
    ['Multilateralism', 'Mutually beneficial trade and harmonised rules with many partners at once.'],
    ['Bilateralism', 'Cooperation between two countries, negotiated one partner at a time.'],
    ['Regionalism', 'Close cooperation among a group of countries in one area, between bilateralism and multilateralism.'],
    ['Balance of payments', 'The record of all a country’s payments to and from the rest of the world.'],
    ['Sanctions', 'Restrictions placed on a country, company or person to change or punish behaviour.'],
    ['Cabotage', 'The right of a foreign company to carry goods or passengers between points inside a country.'],
    ['Nationalisation', 'The state taking over a private company or industry.'],
    ['Geopolitical risk', 'Risk from tensions or actions between actors that affect the normal and peaceful course of international relations.'],
    ['Velocity', 'The speed at which a risk, once it happens, affects a portfolio.'],
    ['Signpost', 'An indicator, chosen in advance, that a risk is becoming more or less likely.'],
    ['Risk premium', 'The extra return investors demand for taking a risk.'],
    ['Flight to safety', 'Investors selling risky assets to buy the safest ones during a crisis.']
  ],
  checks: [
    ['70*0.5/100*100', '35%'],
    ['12*14/(70*0.5)', '4.8'],
    ['(180+140)/800*100', '40%'],
    ['(90+60)/250*100', '60%'],
    ['(110+95)/100*100', '205%'],
    ['0.05*9', '0.45'],
    ['0.05*2+0.3', '0.40'],
    ['0.05*(9-2)-0.3', '0.05'],
    ['40*1.25+4', '54'],
    ['200000*(52-40-4)', '1,600,000'],
    ['3*4', '12'],
    ['0.3*10+0.2*8+0.4*3+0.1*2', '6.0%'],
    ['0.3*-12+0.2*-8+0.4*4+0.1*2', '−3.4%'],
    ['0.3*-45+0.2*-35+0.4*6+0.1*2', '−17.9%'],
    ['0.6*6+0.3*(0.3*-12+0.2*-8+0.4*4+0.2)+0.1*(0.3*-45+0.2*-35+0.4*6+0.2)', '0.79%'],
    ['50*(0.3*0.45+0.2*0.35-0.4*0.06-0.1*0.02)', '8.95'],
    ['6/0.08', '75.00'],
    ['6/(0.08+0.015)', '63.16'],
    ['(0.08/0.095-1)*100', '−15.8%'],
    ['5.4/0.095', '56.84'],
    ['(5.4/0.095/75-1)*100', '−24.2%'],
    ['0.2*10+0.2*8+0.5*3+0.1*2', '5.3%'],
    ['0.2*-12+0.2*-8+0.5*4+0.1*2', '−1.8%'],
    ['0.2*-45+0.2*-35+0.5*6+0.1*2', '−12.8%'],
    ['0.6*5.3+0.3*-1.8+0.1*-12.8', '1.36%'],
    ['0.1*(10-3)', '0.7'],
    ['0.1*(45+6)', '5.1']
  ]
});
