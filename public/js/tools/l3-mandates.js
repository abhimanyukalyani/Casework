/* Topics: currency management, asset allocation, and ethics with GIPS (Level III). */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const fxEffect = (weight, fxMove, hedge) => weight * fxMove * (1 - hedge);
  window.L3M = { fxEffect, funded: (a, l) => a / l };

  C['l3-currency-management'] = {
    titles: { casefile: 'Kaveri Pension Fund’s dollar exposure', written: 'Recommend a hedge' },
    casefile: [el => window.CaseFile(el, {
      intro: 'Read the mandate before choosing a hedge ratio: the right answer depends on what the client wants currency exposure to do.',
      docs: [
        { title: 'Portfolio', html: 'Kaveri Pension Fund reports in rupees. 30% of its assets are US shares, priced in dollars; the rest is in India.' },
        { title: 'Investment policy', html: 'The trustees regard currency as a risk to manage, not a source of return. They want steady rupee results, because members’ pensions are paid in rupees and the fund has little room for a bad year.' },
        { title: 'Market notes', html: 'One-year interest rates are 6.5% in India and 4.5% in the US. Rolling one-month currency forwards are cheap to trade; currency options would cost about 3% of the amount hedged each year.' }
      ],
      questions: [
        { ask: 'If US shares are flat but the dollar falls 10% against the rupee, the unhedged effect on the whole fund is closest to:', options: [
          { t: '−3%', ok: true, why: '30% of the fund × −10% = −3%. The currency move hits only the dollar part.' },
          { t: '−10%', ok: false, why: 'Only 30% of the fund is in dollars.' },
          { t: '0%, since US shares did not move', ok: false, why: 'A rupee investor earns the share return and the currency return. The dollar’s fall cuts the rupee value even if prices are flat.' }
        ] },
        { ask: 'Which strategic hedge ratio fits the mandate best?', options: [
          { t: 'Close to 100%: hedge nearly all the dollar exposure', ok: true, why: 'Trustees who see currency as a risk, want steady rupee results and have little room for losses point to a full or near-full passive hedge.' },
          { t: '0%: currency risk diversifies over time', ok: false, why: 'That suits a long-horizon fund that accepts currency swings, not one that wants steady results.' },
          { t: '50%, to split the difference', ok: false, why: 'A half hedge can be a sensible default when there is no clear view, but this mandate is clear.' }
        ] },
        { ask: 'Which tool and cost picture best fit?', options: [
          { t: 'Rolling forwards; selling dollars forward also earns roughly the 2% rate gap, because the dollar trades at a forward premium', ok: true, why: 'The currency with the lower interest rate trades at a forward premium, so an investor selling it forward locks in a higher price: here the hedge adds about 6.5% − 4.5% a year.' },
          { t: 'Currency options, because they keep the upside', ok: false, why: 'Options keep the upside, but at about 3% a year they are expensive for a passive, near-full hedge whose purpose is steadiness.' },
          { t: 'Forwards, but they cost about 2% a year here', ok: false, why: 'The sign is the other way: with rupee rates above dollar rates, selling dollars forward earns the gap rather than costing it.' }
        ] }
      ] })],
    written: [el => window.Written(el, {
      prompt: 'In 60 words or fewer, recommend a strategic hedge ratio and instrument for Kaveri Pension Fund’s dollar exposure, and justify both.',
      limit: 60,
      model: 'Hedge close to 100% with rolling currency forwards. The trustees treat currency as a risk, want steady rupee results and have little room for losses. Forwards are cheap and, with rupee rates above dollar rates, selling dollars forward earns roughly the 2% rate gap; options would cost about 3% a year.',
      points: ['Recommends a full or near-full hedge', 'Justifies the ratio with the mandate (currency as a risk, steady rupee results, low tolerance for losses)', 'Recommends forwards', 'Justifies forwards on cost, or notes the positive roll from the rate gap', 'Explains why options are less suitable']
    })]
  };

  C['l3-asset-allocation'] = {
    titles: { casefile: 'Godavari Steel’s pension plan', written: 'Compare two approaches' },
    casefile: [el => window.CaseFile(el, {
      intro: 'A pension plan does not just need returns; it needs its assets to keep pace with what it owes. Read the file, then choose.',
      docs: [
        { title: 'Plan summary', html: 'Godavari Steel’s defined benefit plan has assets of ₹900 crore. The present value of the pensions it owes is ₹1,000 crore, with a duration of about 14 years.' },
        { title: 'Current mix', html: '60% Indian equities, 40% short-term bonds with a duration of about 3 years.' },
        { title: 'Board minutes', html: 'The board’s main worry is that the funding gap widens. If interest rates fall, the value of what the plan owes rises.' }
      ],
      questions: [
        { ask: 'Which approach to asset allocation fits best?', options: [
          { t: 'Liability-relative: manage the assets against the pensions owed', ok: true, why: 'The board measures success by the funding gap, so risk should be measured as surplus risk, against the liabilities.' },
          { t: 'Asset-only mean-variance', ok: false, why: 'It finds efficient mixes of assets but ignores the liabilities the board is worried about.' },
          { t: 'Goals-based', ok: false, why: 'Goals-based allocation suits individuals with separate goals, like a home and retirement, not a single pension promise.' }
        ] },
        { ask: 'What is the plan’s funded ratio?', options: [
          { t: '90%', ok: true, why: '₹900 crore of assets ÷ ₹1,000 crore owed = 90%: underfunded by ₹100 crore.' },
          { t: '111%', ok: false, why: 'That is liabilities over assets. The funded ratio is assets over liabilities.' },
          { t: '10%', ok: false, why: 'That is the shortfall as a share of liabilities, not the funded ratio.' }
        ] },
        { ask: 'Which change best protects the funded ratio if rates fall?', options: [
          { t: 'Replace short bonds with long-duration bonds that track the liabilities', ok: true, why: 'With duration of 3 against 14, a fall in rates lifts liabilities far more than the bonds. Long bonds make the assets move with the liabilities.' },
          { t: 'Move more into equities to close the gap with higher returns', ok: false, why: 'Equities may close the gap over time, but they do not hedge rate risk and add volatility to the surplus.' },
          { t: 'Move into cash for safety', ok: false, why: 'Cash has almost no duration. It is safe in rupee terms but makes the mismatch with the liabilities worse.' }
        ] }
      ] })],
    written: [el => window.Written(el, {
      prompt: 'In 70 words or fewer, explain why an asset-only optimiser might recommend a different mix for Godavari Steel’s plan than a liability-relative approach.',
      limit: 70,
      model: 'An asset-only optimiser treats short bonds and cash as the lowest-risk assets, because their prices barely move. Against the pensions owed, they are risky: when rates fall, the 14-year liabilities rise far more than they do. A liability-relative approach measures risk against the liabilities, so it favours long-duration bonds that move with them, and sizes equities by the surplus risk they add.',
      points: ['Explains that asset-only treats short bonds or cash as low risk', 'Explains that they are risky against long-duration liabilities', 'States that liability-relative measures risk against the liabilities (surplus risk)', 'Concludes that liability-relative favours long-duration bonds']
    })]
  };

  const LINES = [
    { t: 'Sahyadri Asset Managers left a discretionary, fee-paying account out of its composite because its returns were poor.', b: true, why: 'Every actual, fee-paying, discretionary portfolio must be in at least one composite. Leaving out the poor ones flatters the record.' },
    { t: 'Its presentations say the firm “complies with GIPS for our flagship composite”.', b: true, why: 'Compliance is firm-wide. A firm either complies for all its composites or cannot claim compliance at all.' },
    { t: 'Its new composite shows five years of returns, adding a year each year until it reaches ten.', b: false, why: 'This is what GIPS asks for at first: at least five years (or since inception), building to ten.' },
    { t: 'When a portfolio’s returns slipped, the firm moved it into another composite, with no change in its strategy.', b: true, why: 'Portfolios may move between composites only for a documented change in strategy or mandate, never to improve the record.' },
    { t: 'The firm hired an independent verifier to review its policies.', b: false, why: 'Verification is recommended, not required, and is good practice.' },
    { t: 'A portfolio manager placed a hot new issue in her family’s account before filling client orders.', b: true, why: 'Clients come first. Standard VI(B), priority of transactions, and fair dealing with clients are both broken.' }
  ];
  C['l3-ethics-gips'] = {
    titles: { spot: 'Review Sahyadri Asset Managers', written: 'Fix the firm’s compliance' },
    spot: [el => {
      el.innerHTML = '<p style="margin-top:0">Flag every statement that breaks the GIPS standards or the Code and Standards, then check.</p><div class="tool"><div class="tool-body">' +
        LINES.map((l, i) => '<div style="display:flex;gap:10px;align-items:flex-start;margin-bottom:10px"><button type="button" class="btn small" data-f="' + i + '" aria-pressed="false" style="flex:0 0 auto">Flag</button><div><p style="margin:0">' + l.t + '</p><p class="small" id="egW' + i + '" style="margin:4px 0 0"></p></div></div>').join('') +
        '<div class="btn-row"><button type="button" class="btn" id="egCheck">Check my flags</button></div><p id="egOut" style="margin:10px 0 0;font-weight:600"></p></div></div>';
      const flag = LINES.map(() => false);
      el.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.f; flag[i] = !flag[i]; b.setAttribute('aria-pressed', flag[i]); b.textContent = flag[i] ? 'Flagged' : 'Flag'; }));
      el.querySelector('#egCheck').addEventListener('click', () => {
        let right = 0;
        LINES.forEach((l, i) => { const ok = flag[i] === l.b; if (ok) right++; el.querySelector('#egW' + i).textContent = (ok ? '✓ ' : '✗ ') + (l.b ? 'Breach. ' : 'No breach. ') + l.why; });
        el.querySelector('#egOut').textContent = right + ' of ' + LINES.length + ' right.';
      });
    }],
    written: [el => window.Written(el, {
      prompt: 'In 60 words or fewer, state two changes Sahyadri must make before it can claim compliance with GIPS.',
      limit: 60,
      model: 'First, include every actual, fee-paying, discretionary portfolio in at least one composite, including the poor performer it left out. Second, keep portfolios in their composites unless the strategy changes, with the reason documented. It must also stop claiming compliance for one composite only: compliance is claimed for the whole firm or not at all.',
      points: ['All fee-paying discretionary portfolios must be in a composite', 'No moving portfolios between composites without a documented strategy change', 'Compliance is firm-wide, with no partial claims']
    })]
  };
})();
