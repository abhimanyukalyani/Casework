/* Level II Equities, Learning Module 1: Equity Valuation: Applications and Processes.
   Original teaching text written for this site. */
LESSON('r2-equity-01', {
  minutes: 80,
  why: 'The rest of Level II equities teaches you to run valuation models. This chapter teaches you what those models are for, what kind of value they estimate, and how to pick the right one. You will follow a single company from first questions about its industry to a finished recommendation, so that every later model has a place to sit. Exam questions here are mostly about judgement: which value, which model, which adjustment, and why.',
  before: ['r1-equity-05', 'r1-equity-06', 'r1-equity-09'],
  outcomes: [
    'Define valuation and intrinsic value, and explain where a gap between estimated value and market price can come from',
    'Explain the going concern assumption and contrast going concern value with liquidation value',
    'Describe the main definitions of value and justify which one matters most when valuing a public company',
    'Describe what equity valuation is used for',
    'Describe the questions to ask in an industry and competitive analysis',
    'Contrast absolute and relative valuation models and give examples of each',
    'Describe sum-of-the-parts valuation and the conglomerate discount',
    'Explain the broad criteria for choosing a valuation approach for a given company'
  ],
  sections: [
    { id: 'value-and-price', h: 'What valuation is, and why value can differ from price', los: [0], blocks: [
      { p: 'Price is what a share costs today. You can look it up. Value is what the share is worth, and nobody can look that up: it has to be estimated. **Valuation** is the work of making that estimate.' },
      { def: ['Valuation', 'Estimating what an asset is worth, using things believed to drive its future returns, or the prices of similar assets, or, where it matters, what the asset would fetch if it were sold off now.'] },
      { p: 'The value analysts usually look for is **intrinsic value**: what the share would be worth to someone who understood everything there is to understand about it. That means its future cash flows, its risks, its management and its competitors. No one has that complete knowledge, so every figure an analyst produces is an estimate of intrinsic value, not intrinsic value itself.' },
      { def: ['Intrinsic value', 'The value of an asset given a complete understanding of its investment characteristics. It is a target to aim at, never something you observe.'] },
      { eg: 'You see a second-hand bicycle for $300. The price tag is a fact. Whether the bicycle is worth $300 depends on the frame, the gears and how long it will last. A mechanic’s guess at its worth will be better than yours, but it is still a guess.' },
      { h3: 'Why bother, if markets are efficient?' },
      { p: 'If every price always equalled intrinsic value, active analysis would earn nothing. But analysis costs time and money. If prices already reflected everything for free, nobody would pay to do the analysis, and then prices would stop reflecting it. The sensible middle position is that prices are good but imperfect estimates of value, and that careful analysts are paid, on average, for the work that keeps prices close to value.' },
      { p: 'So active investors treat the market price with respect and with suspicion. They take it as a serious estimate made by many informed people, then look for cases where their own estimate is both different and better founded.' },
      { h3: 'The company we will follow' },
      { p: 'Our running example is **Marrowby Group**, an invented company. It makes kitchen appliances (Kitchens), makes water filtration systems (Filters) and runs self-storage sites (Storage). Here are the figures we will reuse.' },
      { table: { caption: 'Marrowby Group: the running example', head: ['Item', 'Figure'], rows: [
        ['Share price', '$30.00'],
        ['Shares in issue', '200 million'],
        ['Market value of equity', '$6,000 million'],
        ['Net debt', '$900 million'],
        ['Expected earnings per share, next year', '$2.50'],
        ['Expected dividend per share, next year', '$1.50'],
        ['Book value per share, today', '$25.00'],
        ['Required return on equity', '8%'],
        ['Our analyst’s estimate of value per share', '$37.50']
      ] } },
      { p: 'The estimate of $37.50 comes from models we will build later in the chapter. For now, take it as given and ask the first important question: what does the $7.50 gap between $37.50 and $30.00 mean?' },
      { key: 'Price is observed and intrinsic value is not; valuation is the estimate, and it is worth making only because prices are good but not perfect.' }
    ] },

    { id: 'mispricing', h: 'Two sources of perceived mispricing', los: [0], blocks: [
      { p: 'When your estimate differs from the price, there are two possible reasons. The market may be wrong, or you may be wrong. Usually it is some of each. The difference you see is only a **perceived** mispricing, and it splits neatly into these two parts.' },
      { formula: 'V_E − P = (V − P) + (V_E − V)', name: 'Perceived mispricing', vars: [['V_E', 'your estimate of value'], ['P', 'market price'], ['V', 'true (unobservable) intrinsic value']], where: 'The first bracket is the market’s mistake. The second bracket is yours.' },
      { p: 'The true value `V` is added and subtracted, so it cancels out and the equation always holds. That is why it is useful: it reminds you that the left side, which you can see, is made of two things you cannot see separately.' },
      { list: [
        '**True mispricing, `V − P`.** The market price is away from intrinsic value. This is the part that can earn you money.',
        '**Valuation error, `V_E − V`.** Your forecasts, your discount rate or your choice of model is off. This part earns nothing, and it can cost you.'
      ] },
      { worked: { title: 'Worked example: splitting Marrowby’s $7.50 gap', setup: 'The price is $30.00 and the estimate is $37.50. Suppose, with the help of a crystal ball, we learn that true intrinsic value is $35.00.',
        steps: [
          'Perceived mispricing: `37.50 − 30.00 = 7.50`',
          'True mispricing: `35.00 − 30.00 = 5.00`',
          'Valuation error: `37.50 − 35.00 = 2.50`',
          'Check: `5.00 + 2.50 = 7.50`',
          'As a share of the price: `7.50 ÷ 30.00 = 25.00%`, made of `5.00 ÷ 30.00 = 16.67%` and `2.50 ÷ 30.00 = 8.33%`'
        ],
        answer: 'The analyst thinks the share is 25% cheap. Only 16.67% of that is real. The other 8.33% is the analyst’s own optimism.' } },
      { worked: { title: 'Worked example: the same gap, but the bargain is not there', setup: 'Keep the price at $30.00 and the estimate at $37.50, but suppose true value is only $28.00.',
        steps: [
          'True mispricing: `28.00 − 30.00 = −2.00`, so the share is actually overpriced',
          'Valuation error: `37.50 − 28.00 = 9.50`',
          'Check: `−2.00 + 9.50 = 7.50`, exactly the same perceived gap'
        ],
        answer: 'From the outside this case looks identical to the last one. The analyst sees the same 25% bargain and would buy an overpriced share.' } },
      { p: 'This is why professionals ask two questions before acting on a gap. First, why might the market be wrong here? Second, what do I know, or see more clearly, that other investors have missed? A large gap with no good answer to the second question usually points to an error in the model.' },
      { p: 'Valuation error has three common roots: poor forecasts of cash flow or earnings, a discount rate that does not match the risk, and a model that does not suit the company. The rest of this chapter works on all three.' },
      { trap: 'If a question says an analyst’s estimate exceeds the price, that alone does not prove the share is undervalued. The estimate could be too high. Look for whether the question gives intrinsic value or only an estimate of it.' },
      { key: 'Perceived mispricing = true mispricing + your own valuation error; only the first part can earn a return.' }
    ] },

    { id: 'alpha', h: 'From mispricing to expected return and alpha', los: [0], blocks: [
      { p: 'A gap between value and price becomes money only if the price moves towards value while you hold the share. This movement is called **convergence**. Active investors hope for it, but nothing guarantees when it will happen, or that it will happen at all.' },
      { p: 'The reward we care about is not the whole return but the part above what the risk deserves. That excess is **alpha**, also called the abnormal return.' },
      { formula: 'Ex ante alpha = Expected holding period return − Required return', name: 'Expected (ex ante) alpha', where: 'Ex ante means looking ahead. It is a forecast, made before the holding period starts.' },
      { formula: 'Ex post alpha = Actual holding period return − Contemporaneous required return', name: 'Realised (ex post) alpha', where: 'Ex post means looking back. The contemporaneous required return is what investments of similar risk earned over the same period.' },
      { worked: { title: 'Worked example: ex ante alpha if the price converges in one year', setup: 'Marrowby’s price is $30.00, estimated value $37.50, required return 8% and next year’s dividend $1.50. Assume the price reaches estimated value by the end of year 1.',
        steps: [
          'Value does not stand still. It grows at the required return, less the dividend paid out: `37.50 × 1.08 − 1.50 = 39.00`',
          'Expected holding period return: `(39.00 + 1.50) ÷ 30.00 − 1 = 35.00%`',
          'Ex ante alpha: `35% − 8% = **27%**`'
        ],
        answer: 'If the estimate is right and the gap closes within a year, the share returns 35%, of which 27% is alpha.' } },
      { tip: 'A quick approximation is required return plus percentage mispricing: `8% + 25% = 33%`. The exact figure is a little higher (35%) because the gap itself also grows at 8% during the year.' },
      { h3: 'Slow convergence shrinks the reward' },
      { p: 'Suppose the gap takes three years to close instead of one. To keep the arithmetic simple, ignore dividends along the way. The same 25% gap is now spread over three years.' },
      { worked: { title: 'Worked example: convergence over three years', setup: 'Value is 1.25 times the price, and the gap closes evenly over 3 years.',
        steps: [
          'Extra growth per year from closing the gap: `1.25^(1/3) − 1 = 7.72%`',
          'Combine it with the required return: `1.0772 × 1.08 − 1 = 16.34%` a year',
          'Alpha per year: `16.34% − 8% = **8.34%**`'
        ],
        answer: 'The same mispricing is worth 27% of alpha if it closes in one year but only about 8.34% a year if it takes three.' } },
      { fig: { type: 'bars', title: 'Expected yearly alpha on the same 25% gap, by how long it takes to close (dividends ignored)', unit: '%', dp: 2, items: [['Closes in 1 year', 27, 'large, but needs a reason to happen'], ['Closes in 3 years', 8.34, 'slower and spread out'], ['Never closes', 0, 'only the required return is earned']] } },
      { p: 'This is why analysts look for a **catalyst**: an event that will make other investors notice the gap. A new product launch, a change of management, the sale of a division or a strong set of results can all do it.' },
      { h3: 'Looking back: did the idea work?' },
      { worked: { title: 'Worked example: ex post alpha', setup: 'A year later Marrowby trades at $34.00 and has paid its $1.50 dividend. Over that year the risk-free rate was 3%, the market returned 12% and Marrowby’s beta is 1.25.',
        steps: [
          'Actual return: `(34.00 + 1.50) ÷ 30.00 − 1 = 18.33%`',
          'What that risk earned in the same year: `3% + 1.25 × (12% − 3%) = 14.25%`',
          'Ex post alpha: `18.33% − 14.25% = **4.08%**`'
        ],
        answer: 'The investor beat a fair reward for the risk by 4.08%. Most of the 18.33% came from a strong market, not from skill.' } },
      { trap: 'Ex ante alpha uses the required return expected at the start (8% here). Ex post alpha uses what the risk actually earned in that period (14.25% here). Mixing them up would have shown a flattering alpha of over 10%.' },
      { key: 'Alpha is return above the required return; a mispricing produces it only if price converges to value, and the faster it converges the larger the yearly alpha.' }
    ] },

    { id: 'going-concern', h: 'Going concern value and liquidation value', los: [1], blocks: [
      { p: 'Most valuations rest on a quiet assumption: the company will carry on in business. It will keep using its assets to make and sell things for the foreseeable future. This is the **going concern assumption**, and the value based on it is the **going concern value**.' },
      { p: 'The alternative is that the company is about to stop. Its assets will be sold one by one, its debts paid and anything left handed to shareholders. The value under that assumption is the **liquidation value**.' },
      { fig: { type: 'sides', title: 'Two assumptions about the company’s future', left: ['Going concern value', ['The business keeps operating', 'Value comes from future cash flows', 'Assets are worth more together: staff, brand, know-how and machines earn a joint return', 'Fits healthy companies']], right: ['Liquidation value', ['The business is broken up', 'Value comes from selling each asset', 'The joint benefit is lost, and buyers know the seller must sell', 'Fits companies that cannot survive, or should not']] } },
      { eg: 'A working restaurant is worth more than its tables, ovens and lease added up, because customers come back each week. Close it, and all you can sell is second-hand tables and ovens. If the restaurant loses money every week, though, the tables and ovens may be the better deal.' },
      { p: 'Speed matters as well. In an **orderly liquidation** there is time to find good buyers. In a **forced liquidation** everything must go quickly, often to a few buyers who know it. How far prices fall depends on the asset: fresh food loses value in days, while a plot of city land may hardly suffer.' },
      { worked: { title: 'Worked example: Dunmore Print, alive or broken up', setup: 'Dunmore Print is a small invented printing company. As a going concern it should pay its shareholders $9 million a year indefinitely, with no growth, and investors require 12%. The table shows its assets and what an orderly or forced sale would raise. Closing costs would be $6 million and liabilities are $35 million.',
        steps: [
          'Going concern value of equity, a level perpetuity: `9 ÷ 0.12 = 75` million',
          'Orderly sale of assets: `4 + 18 + 15 + 44 + 0 = 81` million',
          'Orderly liquidation value of equity: `81 − 6 − 35 = **40**` million',
          'Forced sale of assets: `4 + 15 + 7.5 + 28 + 0 = 54.5` million',
          'Forced liquidation value of equity: `54.5 − 6 − 35 = **13.5**` million'
        ],
        answer: 'Dunmore is worth $75 million alive, $40 million in an orderly break-up and $13.5 million in a rushed one. It should keep trading.' } },
      { table: { caption: 'Dunmore Print: asset values in $ million', head: ['Asset', 'Book value', 'Orderly sale', 'Forced sale'], rows: [
        ['Cash', '4', '4 (100%)', '4 (100%)'],
        ['Receivables', '20', '18 (90%)', '15 (75%)'],
        ['Inventory', '30', '15 (50%)', '7.5 (25%)'],
        ['Presses and buildings', '80', '44 (55%)', '28 (35%)'],
        ['Goodwill', '10', '0', '0'],
        ['Total', '144', '81', '54.5']
      ] } },
      { p: 'Now suppose demand for print falls and Dunmore can pay shareholders only $4 million a year. Its going concern value drops to `4 ÷ 0.12 = 33.3` million, below the $40 million from an orderly sale. Shareholders would now be better off closing it. A rational owner takes the higher of the two values, so an orderly liquidation value acts as a kind of floor.' },
      { trap: 'Liquidation value is not book value. Book value records past cost less depreciation. Liquidation value is what buyers would pay now. Goodwill, for example, usually fetches nothing on its own.' },
      { key: 'Going concern value assumes the business carries on and is normally the higher figure; liquidation value applies when it will be broken up, and it falls further when the sale is rushed.' }
    ] },

    { id: 'definitions', h: 'Other definitions of value, and which one to use', los: [2], blocks: [
      { p: 'Ask two people what a company is worth and they may both be right with different answers, because they mean different things by worth. Before running a model, settle which definition the job calls for.' },
      { table: { caption: 'Definitions of value', head: ['Term', 'What it means', 'Typical use'], rows: [
        ['Intrinsic value', 'Worth given a full understanding of the asset', 'Public equity research and investing'],
        ['Going concern value', 'Worth if the business carries on', 'Built into most intrinsic value models'],
        ['Liquidation value', 'Worth if the assets are sold off', 'Distressed companies, collateral'],
        ['Fair market value', 'Price between a willing, informed buyer and seller, neither forced', 'Tax and legal settings'],
        ['Fair value (accounting)', 'Exit price in an orderly deal between market participants on the measurement date', 'Financial reporting'],
        ['Investment value', 'Worth to one particular buyer, including that buyer’s own synergies', 'Acquisitions, private deals']
      ] } },
      { h3: 'Fair market value and fair value' },
      { p: '**Fair market value** pictures a deal between a buyer and a seller who both want to trade, who both know the relevant facts, and neither of whom is under pressure. It is a neutral price, the same whoever is buying. A public company’s shares usually trade near it when the market is working well and informed investors are active.' },
      { p: '**Fair value** in accounting standards is close in spirit but has its own wording: the price to sell an asset, or to transfer a liability, in an orderly transaction between market participants at the measurement date. In some legal settings, such as disputes with minority shareholders, fair value is defined by law or by the courts and can mean something else again. Always check whose definition is in force.' },
      { h3: 'Investment value' },
      { p: '**Investment value** is personal. A buyer who can cut costs or cross-sell products will rationally pay more than a buyer who cannot. The extra amount reflects synergies that belong to that buyer alone.' },
      { worked: { title: 'Worked example: what Marrowby is worth to one special buyer', setup: 'Marrowby’s intrinsic value on its own is estimated at $37.50 a share, with 200 million shares. A rival appliance maker believes that owning it would save costs with a present value of $800 million.',
        steps: [
          'Synergies per share: `800 ÷ 200 = 4.00`',
          'Investment value per share to this rival: `37.50 + 4.00 = **41.50**`'
        ],
        answer: 'The rival could pay up to $41.50 before the deal destroys value for it. A fund with no synergies should not pay more than $37.50.' } },
      { eg: 'A spare parking space is worth a normal rent to most people. To the shop next door, whose customers have nowhere to park, it is worth far more. That higher figure is its investment value to the shop.' },
      { h3: 'Which one matters for a public company?' },
      { p: 'For an ordinary investor buying a small stake in a listed company, the relevant definition is **intrinsic value, on a going concern basis**. The investor cannot create synergies, so investment value does not apply. The company is expected to continue, so liquidation value does not apply. Fair market value is roughly what the share price already shows, and the aim is to judge that price, not to repeat it.' },
      { p: 'The answer changes with the task. An acquirer cares about investment value. A tax authority asks for fair market value. A lender to a failing company wants to know liquidation value.' },
      { trap: 'If a question describes a strategic buyer with cost savings, the answer is investment value, not intrinsic value and not fair market value. The clue is that the value is specific to one buyer.' },
      { key: 'For a public company held as a small stake, estimate intrinsic value as a going concern; other definitions belong to other tasks, such as deals, tax, accounts and break-ups.' }
    ] },

    { id: 'uses', h: 'What equity valuation is used for', los: [3], blocks: [
      { p: 'Picking shares is the best known use of valuation, but far from the only one. The same tools answer questions for company boards, courts, bankers and accountants.' },
      { list: [
        '**Selecting shares.** Is this share cheap, fairly priced or expensive? This is the daily work of active managers and analysts.',
        '**Inferring market expectations.** What growth or profitability must investors believe in for today’s price to make sense?',
        '**Evaluating corporate events.** Mergers, divestitures, spin-offs and buyouts all change value, and someone must estimate by how much.',
        '**Issuing fairness opinions.** In a deal, an independent party may be asked to say whether the price is fair to shareholders from a financial point of view.',
        '**Evaluating business strategies.** Managers can compare the effect of different plans on share value and choose the better one.',
        '**Communicating with analysts and shareholders.** Valuation gives companies and investors a shared language for discussing plans and performance.',
        '**Appraising private businesses.** With no market price, owners need valuations for sales, tax, borrowing and disputes.',
        '**Share-based pay.** Shares and options granted to staff must be given a value, especially when the company is not listed.'
      ] },
      { h3: 'Reading the market’s mind' },
      { p: 'Inferring expectations deserves a closer look because it turns a model round. Normally you put in growth and get out value. Here you put in the price and solve for the growth it implies. Then you ask whether that growth is believable. It is often easier to judge whether 3% growth is reasonable than to say precisely what a share is worth.' },
      { p: 'The simplest version uses the Gordon growth model from Level I, `V = D₁ ÷ (r − g)`, which values a dividend growing at a constant rate forever. Rearranged for growth, with the market price in place of value, it reads as follows.' },
      { formula: 'g = r − D_1 ÷ P', name: 'Growth implied by the market price', vars: [['g', 'constant dividend growth rate built into the price'], ['r', 'required return on equity'], ['D_1', 'dividend expected next year'], ['P', 'market price today']] },
      { worked: { title: 'Worked example: the growth built into Marrowby’s price', setup: 'Price $30.00, next year’s dividend $1.50, required return 8%.',
        steps: [
          'Dividend yield: `1.50 ÷ 30.00 = 5%`',
          'Implied growth: `8% − 5% = **3%**`',
          'Growth behind our analyst’s $37.50: `8% − 1.50 ÷ 37.50 = 8% − 4% = **4%**`'
        ],
        answer: 'The disagreement between the analyst and the market comes down to one number: 4% long-run growth against 3%. The analyst now knows exactly what must be defended.' } },
      { key: 'Valuation selects shares, prices deals, tests strategies and values private companies; run in reverse, it tells you what the market price already assumes.' }
    ] },

    { id: 'process-overview', h: 'The valuation process in five steps', los: [3, 4], blocks: [
      { p: 'A good valuation is built in order. Each step feeds the next, and a weak early step cannot be rescued by clever maths later on.' },
      { fig: { type: 'flow', title: 'The valuation process', steps: [['1. Understand the business', 'Industry, competitive position, strategy, results, quality of the accounts'], ['2. Forecast performance', 'Sales, earnings, dividends, cash flows, financial position'], ['3. Choose the model', 'Fit it to the company, the data and the purpose'], ['4. Turn forecasts into a value', 'Run the model, test sensitivity, make adjustments'], ['5. Apply the conclusion', 'Recommend, invest, advise or price a deal']] } },
      { p: 'The order matters for a simple reason. You cannot forecast a business you do not understand. You cannot choose a model until you know what can be forecast. And a value means little until you know how far it moves when an assumption changes.' },
      { eg: 'A doctor asks questions, examines the patient, picks a test, reads the result and then advises. Nobody would trust a doctor who ran the test first and asked about the symptoms afterwards.' },
      { p: 'The next three sections take step 1 and step 2 in detail. We then turn to the models themselves (step 3), adjustments (step 4) and how the conclusion is used (step 5).' },
      { key: 'Understand, forecast, choose a model, convert to value, apply: in that order, because each step depends on the one before.' }
    ] },

    { id: 'industry', h: 'Step 1: questions about the industry and competition', los: [4], blocks: [
      { p: 'Industry and competitive analysis answers three broad questions. How attractive is the industry? How strong is the company’s position in it? And how well is the company carrying out its strategy?' },
      { h3: 'Question 1: how attractive is the industry?' },
      { p: 'An attractive industry is one where the typical company can earn more than its cost of capital for a long time. Growth alone does not guarantee that. Airlines have carried ever more passengers for decades, and many have struggled to earn a fair return. What matters is the **structure** of the industry: who has the power to take the profit away.' },
      { p: 'Michael Porter’s **five forces** give a checklist of who that might be. You met them at Level I. Here we use them as valuation questions, because each force points to a line in the forecast.' },
      { table: { caption: 'The five forces as valuation questions', head: ['Force', 'Question to ask', 'What a strong force does to the forecast'], rows: [
        ['Rivalry among existing companies', 'Is growth slow, are products alike, are fixed costs high, is it hard to leave?', 'Price cuts and heavy marketing squeeze margins'],
        ['Threat of new entrants', 'Do scale, brands, patents, capital or regulation keep newcomers out?', 'High returns fade quickly'],
        ['Threat of substitutes', 'Can customers meet the same need in a different way?', 'Caps the price and slows sales growth'],
        ['Bargaining power of buyers', 'Are there few, large customers who can switch cheaply?', 'Lower prices, longer credit terms'],
        ['Bargaining power of suppliers', 'Are inputs scarce, or controlled by a few sellers?', 'Higher costs that cannot be passed on']
      ] } },
      { trap: 'All five forces reduce industry profitability when they are strong. High barriers to entry are good for companies already inside, because they make the threat of entry weak. Questions often reverse the wording to catch you.' },
      { p: 'Applied to Marrowby, the forces give different answers for different divisions. Kitchens faces heavy rivalry, similar products and a few powerful retail chains. Filters sells patented cartridges that customers must keep buying, so entrants and substitutes are weak threats. We should expect Filters to keep high margins for longer. Remember this when we value the divisions separately.' },
      { h3: 'Question 2: what is the company’s competitive position?' },
      { p: 'Inside an industry, some companies do better than others. Look at market share and its trend, then ask where the advantage comes from. Porter describes three broad **competitive strategies**.' },
      { list: [
        '**Cost leadership.** Be the lowest-cost producer, sell at or near the average price and earn a wider margin. Look for scale, tight cost control and high volumes.',
        '**Differentiation.** Offer something customers will pay extra for: design, quality, service or brand. Look for a price premium larger than the extra cost.',
        '**Focus.** Serve one narrow segment better than broad rivals can, through lower cost or differentiation within that segment.'
      ] },
      { p: 'A company that tries to be everything risks being stuck in the middle: costs too high to compete on price, and products too ordinary to earn a premium.' },
      { h3: 'Question 3: how well does the company carry out its plan?' },
      { p: 'A strategy on a slide earns nothing. Compare what management promised in past years with what happened. Check that spending matches the plan: a company claiming to differentiate through technology should be spending steadily on research. Then compare its margins, growth and return on capital with those of its closest rivals.' },
      { p: 'Do this with an open mind on why past results were good. Results driven by a temporary shortage, a favourable currency or one large contract should not be carried forward as if they came from skill.' },
      { worked: { title: 'Worked example: linking the industry view to a sales forecast', setup: 'The water filtration market is worth $9,000 million a year and Filters has a 12% share. You expect the market to grow 6% next year and Filters’ share to rise to 13%.',
        steps: [
          'Sales this year: `9,000 × 0.12 = 1,080` million',
          'Market next year: `9,000 × 1.06 = 9,540` million',
          'Sales next year: `9,540 × 0.13 = 1,240.2` million',
          'Growth: `1,240.2 ÷ 1,080 − 1 = **14.83%**`',
          'Split it: market growth gives 6%, and the share gain gives `13 ÷ 12 − 1 = 8.33%`; together `1.06 × 1.0833 − 1 = 14.83%`'
        ],
        answer: 'More than half of the forecast growth depends on taking share from rivals. That part needs real evidence, because rivals will respond.' } },
      { key: 'Ask how attractive the industry is (five forces), how the company competes (cost, differentiation or focus) and how well it executes; then let the answers set growth, margins and how long they last.' }
    ] },

    { id: 'reports-quality', h: 'Step 1 continued: company reports and the quality of earnings', los: [4], blocks: [
      { p: 'The raw material for all this is information. Good analysts use many sources and compare them, because each source has its own reasons for telling the story in a certain way.' },
      { list: [
        '**Regulatory filings and annual reports.** Audited statements, notes, risk factors and management’s discussion of results. The notes are often worth more than the headlines.',
        '**Company communications.** Results calls, presentations and press releases. Useful, but written to persuade.',
        '**Industry sources.** Trade bodies, government statistics, and reports by customers, suppliers and competitors.',
        '**Your own work.** Visiting shops, speaking to users, comparing products.'
      ] },
      { trap: 'Information must be both useful and allowed. An analyst who learns material facts that are not public must not trade on them or lead others to trade. Piecing together public facts with small, immaterial private details is acceptable; that is the mosaic approach.' },
      { h3: 'Why the quality of earnings comes before the forecast' },
      { p: 'A forecast usually starts from last year’s figures. If those figures are flattering, everything built on them is too high. **Quality of earnings analysis** asks whether reported results give a fair picture of economic performance, and whether they can be repeated.' },
      { table: { caption: 'Warning signs in the accounts', head: ['Area', 'What to watch for', 'Why it matters'], rows: [
        ['Revenue', 'Sales booked early; receivables growing faster than sales', 'Next year’s sales have been borrowed'],
        ['One-off items', 'Gains on asset sales shown inside operating profit', 'They will not repeat'],
        ['Expenses', 'Costs capitalised, long asset lives, small bad debt or warranty provisions', 'Costs are pushed into the future'],
        ['Reserves', 'Large charges in bad years, quietly released in good ones', 'Profits look smoother than they are'],
        ['Balance sheet', 'Obligations kept off the balance sheet or described vaguely', 'Debt and risk are understated'],
        ['Cash flow', 'Profit rising while operating cash flow does not', 'Profit may come from accounting choices']
      ] } },
      { p: 'Some signs lie outside the figures: frequent changes of auditor, restated accounts, deals with related parties, weak boards, managers paid mainly for hitting short-term targets, and heavy selling by insiders. None of these proves anything alone. Several together call for a lower forecast, a higher required return or no investment at all.' },
      { worked: { title: 'Worked example: cleaning up a rival’s profit', setup: 'Corvane, an invented competitor of Filters, reports operating profit of $100 million. The notes show that this includes a $15 million gain on selling a warehouse, $12 million of development costs capitalised this year for the first time (almost nothing amortised yet), and an $8 million release of old warranty provisions. Similar companies are valued at 10 times operating profit.',
        steps: [
          'Remove the property gain: `100 − 15 = 85`',
          'Treat the $12 million as an expense, as in earlier years: `85 − 12 = 73`',
          'Remove the provision release: `73 − 8 = 65` million',
          'Value on reported profit: `10 × 100 = 1,000` million',
          'Value on repeatable profit: `10 × 65 = **650**` million'
        ],
        answer: 'Poor earnings quality would have led to a value more than 50% too high. The multiple was fine. The number it was applied to was not.' } },
      { tip: 'The full toolkit for judging financial reports, including accruals ratios and fraud scores, is in the Financial Statement Analysis chapter on evaluating the quality of financial reports. Here you only need to know why the check belongs in step 1.' },
      { key: 'Clean the numbers before you forecast from them: remove what will not repeat, and reverse accounting choices that flatter today at tomorrow’s expense.' }
    ] },

    { id: 'forecasting', h: 'Step 2: forecasting performance', los: [4], blocks: [
      { p: 'A forecast turns your understanding of the business into numbers. It can be built from two directions.' },
      { fig: { type: 'sides', title: 'Two routes to a sales forecast', left: ['Top-down', ['Start with the economy', 'Then the industry’s sales', 'Then the company’s share of them', 'Good for keeping forecasts realistic']], right: ['Bottom-up', ['Start with stores, products or units', 'Add them up to the company', 'Add companies up to the industry', 'Good for capturing company detail']] } },
      { p: 'The Filters forecast in the previous section was top-down: market size, then share. A bottom-up version would count installed filtration units and multiply by the cartridges each one uses in a year. Running both is a strong check. If they disagree, one of your assumptions is wrong, and you want to know which.' },
      { h3: 'What to forecast' },
      { p: 'Build in this order: sales, then margins and operating profit, then the investment needed to support those sales, then financing, and finally earnings, dividends and free cash flow. Investment is the part people forget. Growth needs factories, inventory and people, so faster growth usually lowers free cash flow today.' },
      { p: 'Forecasts mix numbers and judgement. Statistical fits and past ratios give a starting point. Judgement about competitors, technology, regulation and management then adjusts it. Write each adjustment down with its reason, so that it can be tested later.' },
      { h3: 'How far ahead?' },
      { p: 'Forecast year by year for as long as you have something specific to say, often until growth and margins settle at a level the company could keep up. After that, use a simple long-run assumption. In the long run, competition drags unusual profits towards normal, and no company can outgrow its economy forever.' },
      { trap: 'A long-run growth rate above the nominal growth of the whole economy implies the company will one day be larger than the economy. If a question gives you a terminal growth rate like 8% in a mature economy, that is the flaw to spot.' },
      { eg: 'Forecasting a company is like planning a long drive. You can name every turn in the first few miles. For the last hundred you just write "motorway at a steady speed".' },
      { key: 'Forecast sales first, then margins, investment and cash flow; check top-down against bottom-up; and let unusual growth and profits fade to a level that can last.' }
    ] },

    { id: 'absolute', h: 'Step 3: absolute valuation models', los: [5], blocks: [
      { p: 'Valuation models come in two families. An **absolute valuation model** gives a value from the asset’s own characteristics, without looking at what similar shares trade for. You compare its answer directly with the market price. A **relative valuation model**, covered in the next section, values the share by comparing it with others.' },
      { h3: 'Present value models' },
      { p: 'The main absolute models are **present value** (or discounted cash flow) models. They all say that a share is worth the present value of what it will give its owners. They differ in what they count as the giving.' },
      { table: { caption: 'Four present value models', head: ['Model', 'What is discounted', 'Discount rate', 'What you get first'], rows: [
        ['Dividend discount (DDM)', 'Dividends paid to shareholders', 'Required return on equity', 'Equity value'],
        ['Free cash flow to equity (FCFE)', 'Cash left for shareholders after reinvestment and debt flows', 'Required return on equity', 'Equity value'],
        ['Free cash flow to the firm (FCFF)', 'Cash left for all capital providers', 'Weighted average cost of capital (WACC)', 'Firm value; subtract net debt'],
        ['Residual income (RI)', 'Earnings above the cost of equity, added to book value', 'Required return on equity', 'Equity value']
      ] } },
      { trap: 'Match the cash flow with the rate. Cash flows to shareholders go with the required return on equity. Cash flows to all providers go with the WACC, and the result is firm value, so net debt must come off before you divide by shares.' },
      { p: 'Each of these models has its own chapter ahead. Here it is enough to see that they are four views of the same thing. The next example uses the simplest case, in which everything grows at a constant 4% forever.' },
      { worked: { title: 'Worked example: Marrowby valued four ways', setup: 'Required return on equity 8%, WACC 7.6%, growth 4%, 200 million shares, net debt $900 million. Next year: dividend $1.50 a share, free cash flow to equity $300 million, free cash flow to the firm $302.4 million, earnings $2.50 a share. Book value today is $25.00 a share.',
        steps: [
          'DDM: `1.50 ÷ (0.08 − 0.04) = **37.50**` per share',
          'FCFE: `300 ÷ (0.08 − 0.04) = 7,500` million, and `7,500 ÷ 200 = **37.50**` per share',
          'FCFF: `302.4 ÷ (0.076 − 0.04) = 8,400` million for the firm; equity `8,400 − 900 = 7,500` million, again **37.50** per share',
          'RI, first the charge for equity: `0.08 × 25.00 = 2.00`, so next year’s residual income is `2.50 − 2.00 = 0.50` per share',
          'RI value: `25.00 + 0.50 ÷ (0.08 − 0.04) = 25.00 + 12.50 = **37.50**` per share'
        ],
        answer: 'All four models give $37.50, because the inputs describe one consistent future. In real work the inputs are rarely this consistent, so the answers differ. The differences tell you where your assumptions disagree.' } },
      { h3: 'Asset-based models' },
      { p: 'The other absolute approach is **asset-based valuation**. Add up the market value of everything the company owns, subtract what it owes, and divide by the number of shares. It works best when the assets can be sold or priced separately and when most of the value sits in them, as with natural resource, property and investment holding companies.' },
      { worked: { title: 'Worked example: Ashmere Timberlands', setup: 'Ashmere, an invented forestry company, owns standing timber worth $420 million, land worth $260 million, cash of $20 million and other assets of $10 million, all at current market values. Its liabilities are $150 million and it has 40 million shares.',
        steps: [
          'Total assets: `420 + 260 + 20 + 10 = 710` million',
          'Net asset value: `710 − 150 = 560` million',
          'Per share: `560 ÷ 40 = **14.00**`'
        ],
        answer: 'Ashmere is worth about $14.00 a share on its assets. For a software company the same method would miss the staff, the code and the customers, which barely appear on a balance sheet.' } },
      { key: 'Absolute models value a share on its own: present value models discount dividends, FCFE, FCFF or residual income, and asset-based models add up net assets at market value.' }
    ] },

    { id: 'relative', h: 'Relative valuation models and pairs trades', los: [5], blocks: [
      { p: 'A **relative valuation model** rests on the law of one price: similar assets should sell at similar prices. Because companies differ in size, the price is first scaled by something such as earnings, book value, sales or cash flow. The result is a **multiple**, and multiples can be compared.' },
      { p: 'Two kinds are common. **Price multiples** divide the share price by a per-share figure, for example price to earnings (P/E). **Enterprise value multiples** divide the value of the whole firm by a figure that belongs to all capital providers, for example EV/EBITDA.' },
      { worked: { title: 'Worked example: Marrowby against its peers on P/E', setup: 'Four comparable companies trade at 13, 14, 14 and 15 times next year’s earnings. Marrowby’s price is $30.00 and next year’s expected earnings are $2.50 a share.',
        steps: [
          'Peer average: `(13 + 14 + 14 + 15) ÷ 4 = 14` times',
          'Marrowby: `30.00 ÷ 2.50 = 12` times',
          'Value at the peer multiple: `14 × 2.50 = **35.00**` per share',
          'Against the price: `35.00 ÷ 30.00 − 1 = 16.67%`'
        ],
        answer: 'Marrowby is relatively undervalued by about 16.67%, provided that it deserves the same multiple as its peers.' } },
      { p: 'That last condition carries all the weight. A lower multiple can be fair. Slower growth, higher risk or poorer earnings quality all justify a lower P/E. A good relative valuation asks why the multiple is different before it calls the share cheap.' },
      { trap: '**Relatively** undervalued does not mean undervalued. If the whole peer group is overpriced, a share that looks cheap beside it can still be above its intrinsic value. Only an absolute model speaks directly to intrinsic value.' },
      { eg: 'The cheapest flat in an expensive street is cheap for that street. Whether it is good value for your money is another question.' },
      { h3: 'Pairs trading' },
      { p: 'A manager can use a relative view without taking a view on the market. In a **pairs trade** you buy the relatively undervalued share and sell short the relatively overvalued one in the same industry, in equal amounts. If the industry falls, the loss on one side is offset by the gain on the other. What is left is the relative move.' },
      { worked: { title: 'Worked example: a pairs trade in a falling market', setup: 'Buy $1,000,000 of Marrowby and sell short $1,000,000 of Sefton Domestic, the invented peer on 15 times earnings. Over six months Marrowby falls 5% and Sefton falls 12%. Ignore dividends and trading costs.',
        steps: [
          'Long position: `1,000,000 × (−0.05) = −50,000`',
          'Short position gains when the price falls: `1,000,000 × 0.12 = 120,000`',
          'Total: `120,000 − 50,000 = **70,000**`'
        ],
        answer: 'The trade makes $70,000 although both shares fell, because Marrowby fell by less. It would have lost money had Sefton held up better than Marrowby.' } },
      { fig: { type: 'sides', title: 'The two families of models side by side', left: ['Absolute', ['Value from the company’s own fundamentals', 'Compare the answer with the price', 'Present value and asset-based models', 'Sensitive to growth and discount rate']], right: ['Relative', ['Value from the prices of similar companies', 'Compare one multiple with another', 'P/E, P/B, EV/EBITDA and others', 'Only as good as the peers, and as their prices']] } },
      { key: 'Relative models value a share against similar shares, so they say cheap or dear compared with peers, never cheap or dear in themselves.' }
    ] },

    { id: 'sum-of-parts', h: 'Sum-of-the-parts valuation and the conglomerate discount', los: [6], blocks: [
      { p: 'Marrowby is really three businesses. Kitchens is mature and competitive. Filters is growing and protected. Storage is a steady property business. One growth rate, one discount rate and one multiple cannot describe all three. **Sum-of-the-parts valuation** values each part separately, by whatever method suits it, and adds the results.' },
      { def: ['Sum-of-the-parts value', 'The total of the separately estimated values of a company’s businesses, as if each stood alone, less central costs and net debt. It is also called break-up value or private market value.'] },
      { p: 'It is most useful when the parts differ in growth, risk or industry, when a hidden asset is not visible in group figures, and when a company is planning a spin-off, sale, listing of a division or other restructuring.' },
      { formula: 'Equity value = Σ (Metric_i × Multiple_i) − Central costs − Net debt', name: 'Sum of the parts using multiples', vars: [['Metric_i', 'EBITDA (or another figure) for business i'], ['Multiple_i', 'multiple of single-business companies like business i'], ['Central costs', 'head office costs, turned into a capital value']] },
      { table: { caption: 'Marrowby’s parts ($ million)', head: ['Part', 'EBITDA', 'Multiple of similar pure companies', 'Value'], rows: [
        ['Kitchens', '560', '6.0', '3,360'],
        ['Filters', '330', '10.0', '3,300'],
        ['Storage', '220', '12.0', '2,640'],
        ['Head office costs', '−60', '9.0', '−540'],
        ['Group', '1,050', '', '8,760']
      ] } },
      { worked: { title: 'Worked example: Marrowby’s sum of the parts', setup: 'Use the table, net debt of $900 million and 200 million shares.',
        steps: [
          'Values of the parts: `560 × 6 = 3,360`, `330 × 10 = 3,300` and `220 × 12 = 2,640`, which total 9,300',
          'Head office costs still have to be paid every year. Valued at 9 times, close to the average multiple of the divisions, they take off `60 × 9 = 540`',
          'Enterprise value: `9,300 − 540 = 8,760` million',
          'Equity: `8,760 − 900 = 7,860` million',
          'Per share: `7,860 ÷ 200 = **39.30**`'
        ],
        answer: 'The parts add up to $39.30 a share. The market pays $30.00 for the whole.' } },
      { p: 'Compare that with a lazy shortcut. If you treated the whole group as an appliance maker and used 6 times EBITDA, you would get `1,050 × 6 = 6,300` million, or `(6,300 − 900) ÷ 200 = 27.00` a share. You would call Marrowby expensive. The better businesses would have been hidden inside the average.' },
      { trap: 'Do not forget central costs and net debt. A sum of the parts that leaves them out is a common way to make a break-up look better than it is.' },
      { h3: 'The conglomerate discount' },
      { p: 'Companies made of unrelated businesses often trade below the sum of their parts. The shortfall is the **conglomerate discount**.' },
      { formula: 'Conglomerate discount = (Sum of the parts − Market price) ÷ Sum of the parts', name: 'Conglomerate discount' },
      { worked: { title: 'Worked example: Marrowby’s discount, and what a break-up might release', setup: 'Sum of the parts $39.30, market price $30.00. Splitting the group would cost $300 million in fees, tax and duplicated functions.',
        steps: [
          'Discount: `(39.30 − 30.00) ÷ 39.30 = **23.66%**`',
          'Cost of the split per share: `300 ÷ 200 = 1.50`',
          'Value per share after the split: `39.30 − 1.50 = 37.80`',
          'Gain over today’s price: `37.80 − 30.00 = **7.80**` per share'
        ],
        answer: 'Even after costs, a break-up could add about $7.80 a share, if the parts really traded at those multiples. This is the sum an activist investor would show the board.' } },
      { h3: 'Why does the discount exist?' },
      { list: [
        '**Poor use of capital inside the group.** Cash from strong divisions may be spent propping up weak ones instead of going to the best projects.',
        '**The type of company that diversifies.** Weak companies tend to buy unrelated businesses, perhaps to escape their own poor prospects. The discount then reflects the weakness that was there already, not the diversifying itself.',
        '**Measurement problems.** The pure companies used as peers may not really match the divisions, so part of the discount may be an error in our own estimate.'
      ] },
      { p: 'Shareholders also gain little from a company diversifying for them, because they can hold shares in several industries themselves at low cost. Groups are also harder to analyse, so some investors stay away.' },
      { tip: 'The three explanations to recall are capital, character and calculation: poor internal use of capital, the character of companies that diversify, and faults in how the discount is calculated.' },
      { key: 'Sum of the parts values each business by its own peers, then takes off central costs and net debt; a price below that total is the conglomerate discount.' }
    ] },

    { id: 'choosing', h: 'Choosing the right model', los: [7], blocks: [
      { p: 'No model is best for every company. Three criteria guide the choice. Exam cases nearly always turn on one of them.' },
      { list: [
        '**It fits the company.** The model should capture what actually creates value there. Ask what assets the company has and how it uses them to make money.',
        '**The data support it.** A model that needs inputs you cannot get, or cannot trust, will give a precise wrong answer.',
        '**It fits the purpose.** Who is asking, and what will they do with the answer? A buyer of control and a buyer of 100 shares can need different models.'
      ] },
      { h3: 'How the criteria point to a model' },
      { table: { caption: 'Which situation suits which model', head: ['Model', 'Suits', 'Does not suit'], rows: [
        ['DDM', 'Steady dividends linked to profits; an investor with a minority stake', 'No dividends, or dividends far from what profits would allow'],
        ['FCFE or FCFF', 'Cash flow that is positive and tracks profits; an investor with, or seeking, control', 'Negative free cash flow for many years ahead'],
        ['Residual income', 'No dividends or negative free cash flow, but reliable book value', 'Book value distorted by accounting or missing key assets'],
        ['Asset-based', 'Resource, property and holding companies; companies being wound up', 'Businesses built on people, brands or software'],
        ['Multiples', 'Good comparable companies with sound figures', 'Unique companies, or negative or unstable earnings']
      ] } },
      { p: 'The link between control and free cash flow is worth understanding. A minority shareholder receives whatever dividend the board decides, so the dividend is the cash that counts. An owner with control can change the dividend policy, so what counts is the cash that could be paid out: free cash flow.' },
      { worked: { title: 'Worked cases: picking a model and saying why', setup: 'Five invented situations. For each, name the feature that decides the matter.',
        steps: [
          '**A mature electricity network** has paid 65% of profits as dividends for 20 years. You are buying a small stake. Choose a DDM: dividends are steady and linked to earnings, and you cannot change them.',
          '**A profitable software company** pays no dividend and has strong, growing free cash flow. Choose FCFE or FCFF: a DDM has nothing to discount for years, and book value misses the software it built.',
          '**A regional bank** is growing fast. Free cash flow is hard to define for a bank, but its assets and liabilities are carried close to market value. Choose residual income, with P/B as a check.',
          '**A supermarket chain** is opening many stores, so free cash flow is negative, but book value is sound. Choose residual income, or a free cash flow model that runs until the building phase ends.',
          '**A gold explorer** has land and proven reserves but no production. Choose an asset-based approach: the value sits in assets that can be priced one by one.'
        ],
        answer: 'In each case the reason is a feature of the company, of the data or of the investor. On the exam, the reason earns the mark as much as the choice.' } },
      { h3: 'Using more than one model' },
      { p: 'Analysts rarely rely on a single model. Two or three different approaches show whether the conclusion depends on one fragile assumption. If the results are close, confidence grows. If they are far apart, find out why before averaging them.' },
      { fig: { type: 'bars', title: 'Marrowby: what each approach says a share is worth', unit: '$', dp: 2, items: [['Market price', 30, 'today'], ['Peer P/E', 35, '14 times earnings'], ['Present value models', 37.5, '4% growth, 8% required return'], ['Sum of the parts', 39.3, 'before any break-up costs']] } },
      { p: 'All three estimates for Marrowby sit above the price, between $35.00 and $39.30. That agreement is more persuasive than any one of them. A useful habit is to write down the range and the reason for the difference: here, group-level peers miss the value of Filters and Storage, which the sum of the parts picks up.' },
      { trap: 'More complex is not more accurate. Every extra input is another thing to get wrong. If a simple model captures how the company creates value, prefer it.' },
      { key: 'Choose the model that fits the company, that the data can support, and that suits the purpose; use a second model as a check.' }
    ] },

    { id: 'converting', h: 'Step 4: sensitivity analysis and situational adjustments', los: [2, 7], blocks: [
      { p: 'Running the model gives you one number. Two jobs remain before it can be used: find out how fragile it is, and adjust it for the circumstances of this particular holding.' },
      { h3: 'Sensitivity analysis' },
      { p: '**Sensitivity analysis** changes one or two inputs at a time and records what happens to the value. It shows which assumptions deserve the most care. In constant growth models the answer is always the same: the gap between the required return and growth.' },
      { table: { caption: 'Marrowby value per share for different inputs, next year’s dividend held at $1.50', head: ['Required return', 'Growth 3.5%', 'Growth 4.0%', 'Growth 4.5%'], rows: [
        ['7.5%', '$37.50', '$42.86', '$50.00'],
        ['8.0%', '$33.33', '$37.50', '$42.86'],
        ['8.5%', '$30.00', '$33.33', '$37.50']
      ] } },
      { worked: { title: 'Worked example: reading the table', setup: 'Start from the base case, 8.0% and 4.0%, worth $37.50.',
        steps: [
          'Growth half a point lower: `1.50 ÷ (0.08 − 0.035) = 33.33`, a change of `33.33 ÷ 37.50 − 1 = −11.1%`',
          'Growth half a point higher: `1.50 ÷ (0.08 − 0.045) = 42.86`, a change of `42.86 ÷ 37.50 − 1 = 14.3%`',
          'Both half a point against us: `1.50 ÷ (0.085 − 0.035) = **30.00**`, exactly the market price'
        ],
        answer: 'Two small, believable changes remove the entire bargain. The recommendation rests on the 4% growth and the 8% required return, so those are what must be researched hardest.' } },
      { p: 'Notice that the effect is not symmetric. The upside from half a point is larger than the downside, because the value depends on 1 divided by the gap. As the gap narrows, small changes have huge effects.' },
      { tip: 'Scenario analysis is a close relative. Instead of one input at a time, it changes several together to tell a consistent story, such as a recession with lower growth, thinner margins and higher risk.' },
      { h3: 'Situational adjustments' },
      { p: 'A model values a share under certain conditions, usually a small stake that trades freely. When the holding is different, the value may need adjusting. Three adjustments appear again and again.' },
      { list: [
        '**Control.** An owner with control can change management, strategy, dividends and debt. That power is worth paying for, so a controlling stake carries a **control premium**. Seen from the other side, a minority stake is worth less per share than its slice of a control value: a **discount for lack of control**.',
        '**Marketability.** A share in a private company cannot be sold quickly on an exchange. Investors pay less for that, a **discount for lack of marketability**.',
        '**Liquidity.** A listed share can also be hard to sell if few change hands or the holding is very large. Selling a big block at speed pushes the price down. The reduction for this is an **illiquidity discount**, and for a large block it is often called a **blockage factor**.'
      ] },
      { trap: 'Marketability and liquidity are different. Marketability is about having a public market at all. Liquidity is about how much you can sell in that market without moving the price.' },
      { worked: { title: 'Worked example: a minority stake in a private company', setup: 'Back to Dunmore Print, worth $75 million to an owner with control. An investor holds 10%. Suppose the discount for lack of control is 20% and for lack of marketability 25%.',
        steps: [
          'A plain 10% slice: `75 × 0.10 = 7.5` million',
          'After lack of control: `7.5 × (1 − 0.20) = 6.0` million',
          'After lack of marketability: `6.0 × (1 − 0.25) = **4.5**` million',
          'Combined discount: `1 − 0.80 × 0.75 = 40%`, not 45%'
        ],
        answer: 'The stake is worth about $4.5 million, not $7.5 million. Discounts are applied one after the other, so they multiply. They do not add.' } },
      { worked: { title: 'Worked example: a large block of a listed share', setup: 'A pension fund must sell 12 million Marrowby shares. About 0.4 million change hands on a normal day, and the fund can be a quarter of that without disturbing the price. A dealer will take the whole block now at 6% below the market price of $30.00.',
        steps: [
          'Shares the fund can sell quietly each day: `0.4 × 0.25 = 0.1` million',
          'Days needed: `12 ÷ 0.1 = 120` trading days',
          'Dealer’s price: `30.00 × (1 − 0.06) = **28.20**`',
          'Cost of selling now: `12 × (30.00 − 28.20) = 21.6` million'
        ],
        answer: 'The quoted price of $30.00 is right for a few hundred shares. For this block, sold quickly, $28.20 is the realistic figure.' } },
      { p: 'Always check what the model already assumes before adjusting. A price multiple taken from traded shares already reflects minority, marketable stakes. A free cash flow model that assumes changes only a controlling owner could make already includes control. Adding a premium on top would count it twice. The chapter on private company valuation works through these adjustments in full.' },
      { key: 'Test how far the value moves when inputs change, then adjust for control, marketability and liquidity, but only for what the model has not already included.' }
    ] },

    { id: 'applying', h: 'Step 5: applying the conclusion and writing the research report', los: [3, 0], blocks: [
      { p: 'What happens to the finished value depends on who asked for it.' },
      { list: [
        '**Sell-side analysts** work for brokers and banks. They publish reports and recommendations for clients.',
        '**Buy-side analysts** work for funds and other investors. Their valuations feed a portfolio manager or an investment committee, and usually stay private.',
        '**Corporate analysts** use valuation inside a company to judge acquisitions, disposals and share repurchases.',
        '**Independent appraisers and advisers** value companies for tax, disputes, listings and deals.'
      ] },
      { p: 'Together, analysts do something useful for everyone. By collecting, checking and passing on information, they help prices reflect value, help investors make better decisions and give managers a reason to use capital well.' },
      { h3: 'What a good research report contains' },
      { p: 'A **research report** has to let the reader follow your reasoning, disagree with it and still learn something. The format varies, but the following parts are usual.' },
      { table: { caption: 'The parts of a research report', head: ['Part', 'What it covers', 'For Marrowby'], rows: [
        ['Summary and conclusion', 'Recommendation, value, price, and the two or three main reasons', 'Buy; value $37.50 against $30.00; the market treats a three-part group as an appliance maker'],
        ['Business summary', 'What the company does, its industry, position and strategy', 'Three divisions; Filters has patents and repeat sales'],
        ['Forecasts', 'Key figures, with the assumptions behind them', 'Earnings of $2.50 a share; 4% long-run growth'],
        ['Valuation', 'Model used, why it was chosen, inputs, sensitivity, cross-checks', 'Present value models, checked with peers ($35.00) and parts ($39.30)'],
        ['Risks', 'What could make the conclusion wrong, in both directions', 'Growth of 3.5% with a required return of 8.5% removes the upside'],
        ['Tables and disclosures', 'Past and forecast statements; conflicts of interest', 'Any holding or business link with Marrowby']
      ] } },
      { p: 'The parts must agree with one another. A report that forecasts falling margins, values the share on a rising multiple and recommends buying is broken, however well it is written.' },
      { h3: 'What makes it effective' },
      { list: [
        'It is timely and written in clear, plain language.',
        'It is objective, and it separates facts from opinions.',
        'It names the key assumptions, so that a reader can change them.',
        'Its analysis, forecasts, valuation and recommendation are consistent.',
        'It gives enough information for the reader to criticise the valuation.',
        'It sets out the risks, and any conflicts of interest.'
      ] },
      { eg: '"Marrowby will grow 4% a year" is an opinion dressed as a fact. "We expect growth of 4% a year, above the 3% implied by the price, because cartridge sales repeat and the patents have nine years to run" can be checked, argued with and used.' },
      { h3: 'The analyst’s responsibilities' },
      { p: 'Readers act on reports with real money, so analysts carry duties as well as opinions. Those bound by the CFA Institute Code and Standards must meet the following in particular.' },
      { list: [
        '**Independence and objectivity.** No gift, fee, or pressure from the company or your own employer may shape the conclusion.',
        '**Diligence and reasonable basis.** Every recommendation needs adequate research behind it.',
        '**Communication.** Explain the process, state significant risks and limitations, and separate fact from opinion.',
        '**Material non-public information.** Do not act on it, or cause others to act on it.',
        '**Fair dealing.** Do not favour some clients over others when a recommendation is issued or changed.',
        '**Disclosure of conflicts.** Tell readers, plainly and prominently, about anything that could affect your objectivity.',
        '**Record keeping.** Keep the evidence that supports the analysis.'
      ] },
      { trap: 'A recommendation that turns out badly is not a breach, and one that turns out well can still be one. The test is whether the analyst had a reasonable basis and communicated it honestly at the time.' },
      { key: 'A sound report states a value, shows the assumptions, model and risks behind it, keeps facts apart from opinions, and discloses every conflict.' }
    ] }
  ],
  recap: [
    'Price is observed, value is estimated, and intrinsic value is the worth of a share to someone who understands it completely.',
    'Perceived mispricing is true mispricing plus your own valuation error: `V_E − P = (V − P) + (V_E − V)`.',
    'Ex ante alpha is expected return less required return; ex post alpha compares the actual return with what the same risk earned in that period.',
    'A mispricing pays only if price converges to value, and slower convergence means less alpha a year.',
    'Going concern value assumes the business continues; liquidation value assumes a break-up and is lower still in a forced sale.',
    'Investment value belongs to one particular buyer; fair market value is between a willing, informed buyer and seller.',
    'For a public company, the relevant definition is usually intrinsic value on a going concern basis.',
    'The valuation process is: understand the business, forecast, choose a model, convert forecasts into a value, apply the conclusion.',
    'Strong competitive forces lower industry profitability; cost leadership, differentiation and focus are the three broad ways to compete.',
    'Clean up earnings before forecasting from them.',
    'Absolute models value a share on its own fundamentals; relative models compare it with similar shares and cannot prove it is cheap in itself.',
    'Sum of the parts values each business separately; a market price below it is a conglomerate discount.',
    'Choose a model that fits the company, the data and the purpose, and cross-check it with another.',
    'Test sensitivity, then adjust for control, marketability and liquidity without counting anything twice.'
  ],
  formulas: [
    ['Perceived mispricing', 'V_E − P = (V − P) + (V_E − V)'],
    ['Ex ante alpha', 'Ex ante alpha = Expected holding period return − Required return'],
    ['Ex post alpha', 'Ex post alpha = Actual holding period return − Contemporaneous required return'],
    ['Growth implied by the price', 'g = r − D_1 ÷ P'],
    ['Sum of the parts', 'Equity value = Σ (Metric_i × Multiple_i) − Central costs − Net debt'],
    ['Conglomerate discount', 'Conglomerate discount = (Sum of the parts − Market price) ÷ Sum of the parts']
  ],
  glossary: [
    ['Valuation', 'Estimating what an asset is worth from its expected returns, from similar assets or from what its parts would sell for.'],
    ['Intrinsic value', 'The worth of an asset given a complete understanding of its investment characteristics.'],
    ['Perceived mispricing', 'The gap between an analyst’s estimate of value and the market price.'],
    ['Alpha (abnormal return)', 'Return above the return required for the risk taken.'],
    ['Convergence', 'The movement of a market price towards intrinsic value.'],
    ['Catalyst', 'An event that leads other investors to recognise a mispricing.'],
    ['Going concern assumption', 'The assumption that a company will keep operating for the foreseeable future.'],
    ['Liquidation value', 'What the owners would receive if the assets were sold separately and the debts repaid.'],
    ['Fair market value', 'The price at which a willing, informed buyer and seller would trade, with neither under pressure.'],
    ['Investment value', 'The value to a particular buyer, including synergies only that buyer can achieve.'],
    ['Fairness opinion', 'An independent view on whether the price in a deal is fair to shareholders from a financial point of view.'],
    ['Five forces', 'Porter’s framework of rivalry, new entrants, substitutes, buyers and suppliers, which together shape industry profitability.'],
    ['Quality of earnings analysis', 'Checking whether reported results reflect economic reality and can be repeated.'],
    ['Absolute valuation model', 'A model that values an asset from its own characteristics, without reference to similar assets.'],
    ['Relative valuation model', 'A model that values an asset by comparison with similar assets, usually through multiples.'],
    ['Asset-based valuation', 'Valuing a company as the market value of its assets less its liabilities.'],
    ['Pairs trade', 'Buying a relatively undervalued share and shorting a relatively overvalued one in the same industry.'],
    ['Sum-of-the-parts valuation', 'Valuing each business of a company separately and adding the results.'],
    ['Conglomerate discount', 'The amount by which a group of unrelated businesses trades below the sum of its parts.'],
    ['Sensitivity analysis', 'Measuring how the estimated value changes when an input changes.'],
    ['Control premium', 'The extra amount paid per share for the power to direct a company.'],
    ['Discount for lack of marketability', 'A reduction in value because there is no ready public market for the shares.'],
    ['Blockage factor', 'A reduction in value because a holding is large compared with normal trading volume.']
  ],
  checks: [
    ['37.5-30', '7.50'], ['1.5/(0.08-0.04)-35', '2.50'], ['100*(1.5/0.04)/30-100', '25.00'], ['100*5/30', '16.67'], ['100*2.5/30', '8.33'], ['28-30', '−2.00'], ['37.5-28', '9.50'],
    ['1.5*1.04/(0.08-0.04)', '39.00'], ['100*((37.5*1.08)/30-1)', '35.00'], ['100*(37.5*1.08/30-1.08)', '27'],
    ['100*(Math.cbrt(1.25)-1)', '7.72'], ['100*(Math.cbrt(1.25)*1.08-1)', '16.34'], ['100*(Math.cbrt(1.25)*1.08-1.08)', '8.34'],
    ['100*(35.5/30-1)', '18.33'], ['3+1.25*9', '14.25'], ['100*(35.5/30-1)-3-1.25*9', '4.08'],
    ['9/0.12', '75'], ['4+20*0.9+30*0.5+80*0.55', '81'], ['4+20*0.9+30*0.5+80*0.55-41', '40'], ['4+20*0.75+30*0.25+80*0.35', '54.5'], ['4+20*0.75+30*0.25+80*0.35-41', '13.5'], ['4+20+30+80+10', '144'], ['4/0.12', '33.3'],
    ['(37.5*200+800)/200', '41.50'], ['100*(0.08-1.5/30)', '3'], ['100*(0.08-1.5/37.5)', '4'],
    ['9000*0.12', '1,080'], ['9000*1.06*0.13', '1,240.2'], ['100*(1.06*13/12-1)', '14.83'],
    ['100-15-12-8', '65'], ['10*(100-15-12-8)', '650'],
    ['300/0.04', '7,500'], ['302.4/0.036', '8,400'], ['(302.4/(0.076-0.04)-900)/200', '37.50'], ['(300+900*(0.076*8400-0.08*7500)/900-0.04*900)', '302.4'], ['25+25*(0.10-0.08)/(0.08-0.04)', '37.50'],
    ['420+260+20+10', '710'], ['(420+260+20+10-150)/40', '14.00'],
    ['(13+14+14+15)/4', '14'], ['30/2.5', '12'], ['14*2.5', '35.00'], ['1e6*(0.12-0.05)', '70,000'],
    ['560*6', '3,360'], ['330*10', '3,300'], ['220*12', '2,640'], ['560+330+220-60', '1,050'], ['560*6+330*10+220*12-60*9', '8,760'], ['(560*6+330*10+220*12-60*9-900)/200', '39.30'], ['(1050*6-900)/200', '27.00'],
    ['100*(1-30/39.3)', '23.66'], ['39.3-300/200', '37.80'], ['39.3-1.5-30', '7.80'],
    ['1.5/0.035', '42.86'], ['1.5/0.03', '50.00'], ['1.5/0.045', '33.33'], ['1.5/0.05', '30.00'], ['100*(0.04/0.045-1)', '−11.1'], ['100*(0.04/0.035-1)', '14.3'],
    ['75*0.1*0.8', '6.0'], ['75*0.1*0.8*0.75', '4.5'], ['100*(1-0.8*0.75)', '40'], ['12/(0.4*0.25)', '120'], ['30*0.94', '28.20'], ['12*30*0.06', '21.6']
  ]
});
