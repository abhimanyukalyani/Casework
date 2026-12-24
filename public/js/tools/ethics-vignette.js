/* Topic: Ethics in vignettes (Level II). Plan path: spot the problem, then item set.
   One long case. Flag every sentence that breaks a standard, name the standard, then see what you missed. */
(function () {
  'use strict';
  const C = (window.TOPIC_CONTENT = window.TOPIC_CONTENT || {});
  const STD = {
    ib: 'I(B) Independence and objectivity',
    ic: 'I(C) Misrepresentation',
    iia: 'II(A) Material nonpublic information',
    iiib: 'III(B) Fair dealing',
    vb: 'V(B) Communication with clients',
    via: 'VI(A) Disclosure of conflicts',
    viib: 'VII(B) Reference to CFA Institute and the CFA designation'
  };
  const LINES = [
    { t: 'Ananya Rao covers cement companies at Kaveri Capital, a broker that also has an investment banking team.' },
    { t: 'She is finishing a sell rating on Sahyadri Cement, which the banking team is pitching for a bond deal.' },
    { t: 'The head of banking calls and asks her to “soften the tone”, so she changes the rating to hold without doing any new analysis.', s: 'ib',
      why: 'The rating moved because of pressure from the banking team, not because of new analysis. Her judgement is no longer her own.' },
    { t: 'Kaveri pays for her flight to Sahyadri’s new plant; she turns down Sahyadri’s offer to pay.',
      why: 'This is good practice. Paying her own way protects her independence.' },
    { t: 'She bases her view of the plant on her site visit and her own model, and keeps the model and her notes on file.',
      why: 'A reasonable basis, with records kept. No breach here.' },
    { t: 'Her report says the new plant “will lift margins to 18% next year”, without saying that this is her estimate.', s: 'vb',
      why: 'A forecast is presented as a fact. Reports must separate fact from opinion.' },
    { t: 'She cites an industry association’s published capacity figures, naming the source.',
      why: 'Using others’ work with credit is fine. Copying it without credit would be misrepresentation.' },
    { t: 'The day before the report goes out, she tells Kaveri’s largest client, a hedge fund, that her rating is changing.', s: 'iiib',
      why: 'One client hears about a rating change before the others. Clients must be treated fairly when recommendations change.' },
    { t: 'She owns Sahyadri shares in her personal account, and the report does not say so.', s: 'via',
      why: 'Her holding could affect her objectivity, and readers are not told. Conflicts like this must be disclosed.' },
    { t: 'In a podcast, she describes herself as a “CFA Level II charterholder”.', s: 'viib',
      why: 'There is no partial charter. A candidate may say she is in the CFA Program or has passed a level, but not imply a designation.' }
  ];
  const BREACHES = LINES.filter(l => l.s).length;
  window.ETH = { LINES, STD, BREACHES };

  C['l2-ethics-vignettes'] = {
    titles: { spot: 'Find every breach in one analyst’s week', practice: 'Item set: Ananya Rao at Kaveri Capital' },
    spot: [mount],
    vignette:
      '<p style="margin-top:0"><strong>Ananya Rao</strong> is a research analyst at Kaveri Capital, a broker with an investment banking team. She is a CFA Level II candidate and has passed Level I. She was about to publish a sell rating on Sahyadri Cement, a company the banking team is pitching for a bond deal.</p>' +
      '<p style="margin-bottom:0">After a call from the head of banking asking her to soften the tone, she changes the rating to hold without new analysis. The day before publication she tells Kaveri’s largest client about the change. She owns Sahyadri shares, which the report does not mention. On a podcast she calls herself a “CFA Level II charterholder”.</p>'
  };

  function mount(el) {
    const st = { flags: {}, stage: 'flag', named: {} };
    el.innerHTML = '<p style="margin-top:0">Read Ananya’s week. Tap every sentence where she breaks a standard; some sentences are fine. Then name the standard for each one you flagged.</p><div class="tool"><div class="tool-body" id="evBody"></div></div>';
    const body = el.querySelector('#evBody');
    function draw() {
      if (st.stage === 'flag') {
        const n = Object.keys(st.flags).filter(k => st.flags[k]).length;
        body.innerHTML = '<ol style="list-style:none;margin:0;padding:0;display:grid;gap:8px">' + LINES.map((l, i) =>
          '<li><button type="button" class="btn small" data-i="' + i + '" aria-pressed="' + !!st.flags[i] + '" style="justify-content:flex-start;text-align:left;width:100%;white-space:normal;line-height:1.45;padding:10px 12px;font-weight:400">' + (st.flags[i] ? '⚑ ' : '') + l.t + '</button></li>').join('') + '</ol>' +
          '<div class="btn-row" style="margin-top:12px"><button class="btn primary" type="button" id="evGo"' + (n ? '' : ' disabled') + '>Check my ' + n + ' flag' + (n === 1 ? '' : 's') + '</button></div>';
        body.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.i; st.flags[i] = !st.flags[i]; draw(); }));
        body.querySelector('#evGo').addEventListener('click', () => { st.stage = 'name'; draw(); });
        return;
      }
      const flagged = LINES.map((l, i) => i).filter(i => st.flags[i]);
      if (st.stage === 'name') {
        const real = flagged.filter(i => LINES[i].s);
        if (!real.length) { st.stage = 'done'; draw(); return; }
        body.innerHTML = '<p style="margin:0 0 10px">' + real.length + ' of your flags ' + (real.length === 1 ? 'is a breach' : 'are breaches') + '. Name the standard for each.</p>' +
          real.map(i => '<div class="panel" style="padding:12px;margin-bottom:10px"><p style="margin:0 0 8px">' + LINES[i].t + '</p><label class="sr-only" for="evS' + i + '">Standard</label><select id="evS' + i + '" data-n="' + i + '" style="width:100%"><option value="">Choose the standard…</option>' +
            Object.keys(STD).map(k => '<option value="' + k + '"' + (st.named[i] === k ? ' selected' : '') + '>' + STD[k] + '</option>').join('') + '</select></div>').join('') +
          '<button class="btn primary" type="button" id="evShow">See the full answer</button>';
        body.querySelectorAll('[data-n]').forEach(s => s.addEventListener('change', () => { st.named[+s.dataset.n] = s.value; }));
        body.querySelector('#evShow').addEventListener('click', () => { st.stage = 'done'; draw(); });
        return;
      }
      const found = LINES.filter((l, i) => l.s && st.flags[i]).length, falseFlags = LINES.filter((l, i) => !l.s && st.flags[i]).length;
      const namedRight = LINES.filter((l, i) => l.s && st.flags[i] && st.named[i] === l.s).length;
      body.innerHTML = '<div class="callout info" style="margin-bottom:12px"><strong>You found ' + found + ' of ' + BREACHES + ' breaches</strong>, named ' + namedRight + ' correctly' + (falseFlags ? ', and flagged ' + falseFlags + ' sentence' + (falseFlags === 1 ? '' : 's') + ' that ' + (falseFlags === 1 ? 'was' : 'were') + ' fine' : '') + '.</div>' +
        '<ol style="list-style:none;margin:0;padding:0;display:grid;gap:8px">' + LINES.map((l, i) => {
          const ok = !!l.s === !!st.flags[i], tag = l.s ? (st.flags[i] ? (st.named[i] === l.s ? 'Found and named' : 'Found; the standard is ' + STD[l.s]) : 'Missed: ' + STD[l.s]) : (st.flags[i] ? 'Flagged, but fine' : 'Fine');
          return '<li class="panel" style="padding:10px 12px' + (l.s ? ';border-left:4px solid ' + (st.flags[i] ? '#2f7a4d' : '#b3473b') : '') + '"><p style="margin:0 0 4px">' + l.t + '</p><p class="small" style="margin:0;color:' + (ok ? '#1e5535' : '#7d2a22') + '"><strong>' + tag + '.</strong> ' + (l.why || '') + '</p></li>';
        }).join('') + '</ol><button class="btn" type="button" id="evAgain" style="margin-top:12px">Try the case again</button>';
      body.querySelector('#evAgain').addEventListener('click', () => { st.flags = {}; st.named = {}; st.stage = 'flag'; draw(); });
    }
    draw();
  }
})();
