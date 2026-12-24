/* Topic: Ethics standards (Level I). Plan path: branching scenario, then practice.
   One analyst's month, told in four scenes. Each choice shows which standard it keeps or breaks. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const SCENES = [
    { t: 'Meera Pillai manages client portfolios at Godavari Wealth. After a strong year, a long-standing client sends her a gift voucher worth ₹20,000 with a thank-you note.',
      choices: [
        { a: 'Accept it and tell her employer about the gift.', ok: true, std: 'I(B) Independence and objectivity', why: 'A gift from a client for past results is less of a threat to independence than one from someone seeking business. Accepting it is fine, as long as her employer knows.' },
        { a: 'Accept it and say nothing; it is a thank-you, not a bribe.', ok: false, std: 'I(B) Independence and objectivity', why: 'The gift itself is acceptable, but her employer should be told, so it can judge whether the gift could affect her work.' },
        { a: 'Send it back with a note saying gifts are against the rules.', ok: null, std: 'No breach, but not required', why: 'Returning it breaks nothing, but the standards do not ban client gifts for past results. Disclosure to her employer is what they ask for.' }
      ] },
    { t: 'The same client then offers Meera a personal bonus of ₹2 lakh if the portfolio beats 15% next year.',
      choices: [
        { a: 'Accept, and mention it to her manager when the bonus arrives.', ok: false, std: 'IV(B) Additional compensation arrangements', why: 'A reward tied to future results could pull her towards this client at others’ expense. She needs her employer’s written consent before accepting, not after.' },
        { a: 'Tell her employer in writing about the offer and accept only with its written consent.', ok: true, std: 'IV(B) Additional compensation arrangements', why: 'Right. Extra pay from outside that could conflict with her employer’s interests needs written consent from all parties involved, in advance.' },
        { a: 'Accept quietly; the client benefits too if returns are high.', ok: false, std: 'IV(B) Additional compensation arrangements', why: 'Aligned interests with one client do not remove the conflict with her duty to her employer and to other clients.' }
      ] },
    { t: 'At a dinner, the finance director of Tunga Cement, a company held in many of Meera’s portfolios, tells her the coming results will badly miss forecasts. The results are not public yet.',
      choices: [
        { a: 'Sell Tunga Cement in her clients’ portfolios before the news comes out.', ok: false, std: 'II(A) Material nonpublic information', why: 'The information is material and not public. She must not trade on it, even to protect clients.' },
        { a: 'Make no trades, and report the conversation to her compliance team.', ok: true, std: 'II(A) Material nonpublic information', why: 'Right. She may not act or cause others to act on it. Compliance can restrict the stock and, where appropriate, encourage the company to release the news.' },
        { a: 'Tell her brother, who holds Tunga shares, to think about selling.', ok: false, std: 'II(A) Material nonpublic information', why: 'Passing it on so someone else can trade is as much a breach as trading herself.' }
      ] },
    { t: 'With a report due in an hour, Meera finds a colleague’s valuation model of Tunga Cement on the shared drive. She has not checked how it was built.',
      choices: [
        { a: 'Use its target price as it stands; the colleague is experienced.', ok: false, std: 'V(A) Diligence and reasonable basis', why: 'She may rely on others’ work only if she has reason to believe it is sound. An unchecked model is not a reasonable basis.' },
        { a: 'Check the model’s inputs and assumptions, ask for more time if needed, and credit her colleague.', ok: true, std: 'V(A) Diligence and reasonable basis', why: 'Right. Review the work, then use it with credit. Missing a deadline is better than publishing a view she cannot support.' },
        { a: 'Copy the model into her report as her own work to save time.', ok: false, std: 'I(C) Misrepresentation', why: 'Presenting a colleague’s work as her own is plagiarism, whatever the deadline.' }
      ] }
  ];
  window.ETH1 = { SCENES };
  C['l1-ethics'] = {
    titles: { branching: 'A month in Meera’s job, one choice at a time', practice: 'Practice' },
    branching: [mount]
  };
  function mount(el) {
    let i = 0, score = 0;
    const picked = [];
    const draw = () => {
      if (i >= SCENES.length) {
        el.innerHTML = '<div class="tool"><div class="tool-body"><h3 style="margin:0 0 6px;font-size:18px">' + score + ' of ' + SCENES.length + ' choices kept to the standards</h3>' +
          '<ul class="small" style="padding-left:0;list-style:none;margin:8px 0 0">' + picked.map((p, k) => '<li style="margin-bottom:6px">' + (p.ok === false ? '✗ ' : '✓ ') + 'Scene ' + (k + 1) + ': ' + p.std + '</li>').join('') + '</ul>' +
          '<div class="btn-row" style="margin-top:12px"><button type="button" class="btn small" id="e1Again">Start again</button></div></div></div>';
        el.querySelector('#e1Again').addEventListener('click', () => { i = 0; score = 0; picked.length = 0; draw(); });
        return;
      }
      const S = SCENES[i];
      el.innerHTML = '<div class="tool"><div class="tool-body"><p class="small" style="margin:0 0 6px;font-weight:600">Scene ' + (i + 1) + ' of ' + SCENES.length + '</p><p style="margin:0 0 12px">' + S.t + '</p>' +
        '<div class="btn-row" style="flex-direction:column;align-items:stretch;gap:8px">' + S.choices.map((c, k) => '<button type="button" class="btn small" data-k="' + k + '" style="justify-content:flex-start;text-align:left;white-space:normal;line-height:1.35;padding:10px 12px;height:auto;min-height:44px">' + c.a + '</button>').join('') + '</div><div id="e1Fb" style="margin-top:12px"></div></div></div>';
      el.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => {
        const c = S.choices[+b.dataset.k];
        el.querySelectorAll('[data-k]').forEach(x => { x.disabled = true; x.setAttribute('aria-pressed', x === b); });
        if (c.ok !== false) score++;
        picked.push(c);
        el.querySelector('#e1Fb').innerHTML = '<div class="panel ' + (c.ok === false ? '' : 'blue') + '" style="padding:12px 14px"><p style="margin:0 0 4px;font-weight:600">' + (c.ok === false ? 'Breach: ' : c.ok ? 'Kept: ' : '') + c.std + '</p><p class="small" style="margin:0">' + c.why + '</p></div>' +
          '<div class="btn-row" style="margin-top:10px"><button type="button" class="btn small" id="e1Next">' + (i + 1 < SCENES.length ? 'Next scene' : 'See how you did') + '</button></div>';
        el.querySelector('#e1Next').addEventListener('click', () => { i++; draw(); });
      }));
    };
    draw();
  }
})();
