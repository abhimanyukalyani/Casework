export default { sets: [
  { t: 'Okafor rebuilds the forward curve', d: 2,
    v: [
      'Chidi Okafor runs a government bond fund and is preparing for Monday’s positioning meeting. Annual-pay bonds are priced off the spot curve below.',
      { table: { head: ['Maturity', 'Spot rate'], rows: [['1 year', '2.40%'], ['2 years', '3.10%'], ['3 years', '3.60%']] } },
      'Okafor’s economist expects the one-year spot rate to be 3.20% a year from now and 3.90% two years from now. Okafor must place cash for exactly one year and is comparing the 1-year zero-coupon bond with buying the 3-year zero and selling it after a year.',
      'A trainee, Mira Lund, writes in her notes: “If the forward rates turn out to be right, the 3-year zero must beat the 1-year zero over the coming year, because its yield is higher.”'
    ],
    q: [
      { d: 2, s: 'The one-year rate, two years from now, that is implied by the spot curve is closest to:',
        a: '4.61%',
        w: [['4.10%', 'formula', 'This adds the 0.50% gap between the 2- and 3-year spot rates once; the gap has to make up for two earlier years as well.'],
            ['3.80%', 'misread', 'This is the one-year rate one year from now, f(1,1), not two years from now.']],
        e: '(1.036)³ = (1.031)² × (1 + f). So 1 + f = 1.111935 ÷ 1.062961 = 1.04607, or about 4.61%.',
        c: () => (1.036 ** 3 / 1.031 ** 2 - 1) * 100, cw: [() => 3.6 + 0.5, () => (1.031 ** 2 / 1.024 - 1) * 100] },
      { d: 3, s: 'If the economist’s forecast for the one-year rate next year is right and the two-year spot rate is then 3.55%, the one-year return from buying the 3-year zero today and selling it after a year is closest to:',
        a: '3.70%',
        w: [['3.60%', 'formula', 'This is the 3-year zero’s yield, which is earned only by holding to maturity.'],
            ['2.40%', 'misread', 'This is the return if the curve moves exactly to the forward path, and the 2-year rate assumed here is lower than that path.']],
        e: 'Buy at 1 ÷ 1.036³ = 0.89933. In a year it is a 2-year zero, worth 1 ÷ 1.0355² = 0.93261. Return = 0.93261 ÷ 0.89933 − 1 = 3.70%. The one-year forecast is not needed: a 2-year zero is priced off the 2-year spot rate.',
        c: () => (1.036 ** 3 / 1.0355 ** 2 - 1) * 100, cw: [() => 3.6, () => 2.4] },
      { d: 2, s: 'Lund’s note is best described as:',
        a: 'incorrect, because every maturity then earns 2.40% over the year',
        w: [['correct, because the 3-year zero locks in 3.60% each year', 'formula', 'The 3.60% is an average over three years. The first year of it is the 1-year rate.'],
            ['incorrect, because the 3-year zero would then lose money', 'sign', 'Its price still rises, by the 1-year spot rate of 2.40%.']],
        e: 'When spot rates evolve exactly as forwards predict, the one-year return on a bond of any maturity equals the one-year spot rate. A longer zero only wins if future rates come in below the forwards.' },
      { d: 3, s: 'Based only on the economist’s forecasts compared with the forward curve, Okafor should most likely:',
        a: 'extend maturity, because expected one-year rates are below the forwards',
        w: [['shorten maturity, because the one-year rate is expected to rise from 2.40%', 'misread', 'Rising rates are already in the forwards. What matters is the forecast compared with the forward, not with today’s rate.'],
            ['stay neutral, because the forecasts and the forwards both rise', 'formula', 'Both rise, but the forecasts of 3.20% and 3.90% rise by less than the forwards of 3.80% and 4.61%.']],
        e: 'f(1,1) = 1.031² ÷ 1.024 − 1 = 3.80% and f(2,1) = 4.61%. The forecasts of 3.20% and 3.90% are lower, so longer bonds look underpriced to Okafor and should beat shorter ones if the forecasts are right.' }
    ] }
] };
