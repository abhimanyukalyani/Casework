/* Ask: a chat panel for questions about what's on the page, closed until opened.
   Free by default: a small Cloudflare Workers AI model on this site's own /api/ask, capped each day.
   Or the visitor's own key (OpenRouter, Anthropic or OpenAI): the key stays in this browser and goes only to that company.
   The chat itself is kept in this tab only (session storage) and is cleared when the tab closes. */
(function () {
  'use strict';
  const AP = window.AskPrompt;
  const $ = (s, el) => (el || document).querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k) { try { return sessionStorage.getItem(k) ?? localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v, keep) { try { sessionStorage.removeItem(k); localStorage.removeItem(k); (keep ? localStorage : sessionStorage).setItem(k, v); } catch (e) { /* storage blocked */ } },
    del(k) { try { sessionStorage.removeItem(k); localStorage.removeItem(k); } catch (e) { /* nothing stored */ } }
  };
  const VENDORS = {
    openrouter: { label: 'OpenRouter', hint: 'sk-or-…', where: 'https://openrouter.ai/keys', prefix: 'sk-or-', def: 'openrouter/auto' },
    anthropic: { label: 'Anthropic (Claude)', hint: 'sk-ant-…', where: 'https://console.anthropic.com/', prefix: 'sk-ant-' },
    openai: { label: 'OpenAI (GPT)', hint: 'sk-…', where: 'https://platform.openai.com/api-keys', prefix: 'sk-' }
  };
  const KEY = v => 'casework-ask-key-' + v, MODEL = v => 'casework-ask-model-' + v, CHAT = 'casework-ask-chat', PROV = 'casework-ask-provider', OWN = 'casework-ask-own';
  const S = { open: false, provider: store.get(PROV) || 'free', own: store.get(OWN) || (store.get(PROV) && store.get(PROV) !== 'free' ? store.get(PROV) : 'openrouter'), free: null, remaining: null, freeLabel: '', busy: false, msgs: [], extra: null, models: {} };
  try { S.msgs = JSON.parse(sessionStorage.getItem(CHAT) || '[]'); } catch (e) { S.msgs = []; }
  const saveChat = () => { try { sessionStorage.setItem(CHAT, JSON.stringify(S.msgs.slice(-30))); } catch (e) { /* storage blocked */ } };

  /* ---------- what the visitor is looking at ---------- */
  const LV = { 1: 'Level I', 2: 'Level II', 3: 'Level III' };
  function pageContext() {
    const h = location.hash.replace(/^#\/?/, '');
    const [path] = h.split('?');
    const parts = path.split('/');
    const ctx = { site: 'Casework (CFA Program lessons and practice)' };
    if (parts[0] === 'topic' && parts[1]) {
      const t = (window.TOPICS || []).find(x => x.id === parts[1]);
      if (t) {
        const s = (window.SUBJECTS || []).find(x => x.id === t.subject);
        Object.assign(ctx, { page: 'topic', topic: t.title, level: LV[t.level], subject: s ? s.name : t.subject, whyItIsHard: t.struggle });
      }
    } else if ((parts[0] === 'lesson' || parts[0] === 'practice') && lessonAt(parts)) {
      Object.assign(ctx, lessonAt(parts));
    } else if (parts[0]) ctx.page = parts[0];
    else ctx.page = 'home';
    if (S.extra) ctx.question = S.extra;
    return ctx;
  }
  /* The chapter open on screen, and in a lesson the section with the start of its text */
  function lessonAt(parts) {
    const id = parts[0] === 'lesson' ? parts[1] : parts[3], r = (window.READINGS || []).find(x => x.id === id);
    if (!r) return null;
    const out = { page: parts[0], chapter: r.title, level: LV[r.level], subject: r.areaName };
    const I = (window.LESSON_INDEX || {})[id], sid = (location.hash.match(/[?&]s=([^&]+)/) || [])[1];
    if (parts[0] !== 'lesson' || !I || !sid) return out;
    const sec = I.sections.find(x => x[0] === decodeURIComponent(sid)), L = (window.LESSONS || {})[id];
    if (!sec) return Object.assign(out, sid === 'recap' ? { section: 'Recap' } : {});
    out.section = sec[1];
    const S0 = L && L.sections.find(x => x.id === sec[0]);
    if (S0) out.sectionText = S0.blocks.map(b => b.p || b.key || (b.formula ? (b.name ? b.name + ': ' : '') + b.formula : '') || (b.def ? b.def.join(': ') : '')).filter(Boolean).join(' ').replace(/[`*]/g, '').slice(0, 900);
    return out;
  }
  function contextLabel() {
    const c = pageContext();
    if (c.question) return 'The question you just answered';
    if (c.page === 'topic') return c.topic + ' · ' + c.level;
    if (c.chapter) return (c.section ? c.section + ' · ' : '') + c.chapter + ' · ' + c.level;
    return '';
  }
  function starters() {
    const c = pageContext();
    if (c.question) return ['Why is my answer wrong?', 'Show me the working step by step', 'Give me a similar question to try'];
    if (c.page === 'topic') return ['Explain ' + c.topic + ' simply, with an everyday example', 'Why do candidates get this wrong?', 'Walk me through a short worked example'];
    if (c.section && c.section !== 'Recap') return ['Explain this section simply, with an everyday example', 'Walk me through a short worked example of this', 'How is this tested in the exam?'];
    if (c.chapter) return ['What are the main ideas in this chapter?', 'What do candidates get wrong in this chapter?', 'Give me a question on this chapter to try'];
    if (c.page === 'qbank') return ['How should I pace a Level I session?', 'How do I read a Level II item set faster?'];
    if (c.page === 'plan' || c.page === 'today') return ['How should I split my week between new topics and revision?'];
    return ['What is the difference between Macaulay and modified duration?', 'Explain FCFF and FCFE with a simple example', 'How do I structure a Level III written answer?'];
  }

  /* ---------- answers: a small, safe markdown subset ---------- */
  function md(text) {
    const inline = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
    const out = []; let list = null;
    const close = () => { if (list) { out.push('</' + list + '>'); list = null; } };
    String(text).split(/\r?\n/).forEach(line => {
      const ul = line.match(/^\s*[-*•]\s+(.*)$/), ol = line.match(/^\s*\d+[.)]\s+(.*)$/), hd = line.match(/^\s*#{1,4}\s+(.*)$/);
      if (ul || ol) { const want = ul ? 'ul' : 'ol'; if (list !== want) { close(); out.push('<' + want + '>'); list = want; } out.push('<li>' + inline((ul || ol)[1]) + '</li>'); return; }
      close();
      if (hd) out.push('<p><b>' + inline(hd[1]) + '</b></p>');
      else if (line.trim()) out.push('<p>' + inline(line) + '</p>');
    });
    close();
    return out.join('');
  }

  /* ---------- the panel ---------- */
  let panel, btn, lastFocus;
  function build() {
    btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'ask-btn'; btn.id = 'askBtn';
    btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'askPanel');
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/><path d="M9 10h6"/></svg><span>Ask AI</span>';
    const row = $('.site-head .head-row'), menu = $('#menuBtn');
    if (row) row.insertBefore(btn, menu || null);
    btn.addEventListener('click', () => (S.open ? close() : open()));
    panel = document.createElement('section');
    panel.className = 'ask'; panel.id = 'askPanel'; panel.hidden = true;
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-labelledby', 'askH');
    document.body.appendChild(panel);
    panel.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); close(); } });
    document.addEventListener('click', e => {
      const w = e.target.closest && e.target.closest('[data-ask-why]');
      if (w) { e.preventDefault(); explainWrong(w.dataset.askWhy, w.dataset.qid, +w.dataset.pick); }
      const t = e.target.closest && e.target.closest('[data-ask-topic]');
      if (t) { e.preventDefault(); S.extra = null; open(); }
    });
    window.addEventListener('hashchange', () => { if (S.extra && !S.busy) S.extra = null; if (S.open) draw(); });
  }
  function providerName(p) { return p === 'free' ? (S.freeLabel || 'Free model') : VENDORS[p].label; }
  function draw() {
    /* keep what the visitor was typing, and where they were, across a redraw */
    const act = document.activeElement, fid = act && panel.contains(act) ? act.id : '';
    const prevQ = $('#askQ', panel) ? $('#askQ', panel).value : '';
    const label = contextLabel();
    const hasKey = p => p === 'free' || !!store.get(KEY(p));
    const needKey = S.provider !== 'free' && !hasKey(S.provider);
    const freeOff = S.provider === 'free' && S.free === false;
    const msgs = S.msgs.map(m => '<div class="ask-m ' + m.role + (m.error ? ' err' : '') + '">' + (m.role === 'user' ? '<p>' + esc(m.content) + '</p>' : md(m.content)) +
      (m.meta ? '<p class="ask-meta">' + esc(m.meta) + '</p>' : '') +
      (m.action === 'own' && S.provider === 'free' ? '<button type="button" class="btn small" data-mode="own">Use your own key</button>' : '') + '</div>').join('');
    const isFree = S.provider === 'free';
    const freeTag = S.free === false ? 'not on yet' : S.remaining == null ? 'checking…' : S.remaining === 0 ? 'used up today' : S.remaining + ' left today';
    const mode = '<div class="ask-mode" role="group" aria-label="Who answers">' +
        '<button type="button" data-mode="free" aria-pressed="' + isFree + '"><b>Free</b><span>' + esc(freeTag) + '</span></button>' +
        '<button type="button" data-mode="own" aria-pressed="' + !isFree + '"><b>Your own key</b><span>' + (hasKey(S.own) ? esc(VENDORS[S.own].label.split(' ')[0]) + ' · no daily cap' : 'no daily cap') + '</span></button></div>' +
      (isFree && S.free !== false ? '<p class="ask-mode-note">' + (S.remaining === 0 ? 'You’ve used today’s free answers. They come back at midnight UTC, or switch to your own key to keep going.' : 'Free answers are shared by everyone and capped each day. Your own key answers as often as you like.') + '</p>' : '');
    panel.innerHTML =
      '<header class="ask-h"><h2 id="askH">Ask AI</h2>' +
        (S.msgs.length ? '<button type="button" class="ask-link" data-a="clear">Clear chat</button>' : '') +
        '<button type="button" class="ask-x" data-a="close" aria-label="Close Ask AI">✕</button></header>' +
      mode +
      (label ? '<p class="ask-ctx"><span>About: ' + esc(label) + '</span><button type="button" class="ask-link" data-a="noctx" aria-label="Ask without this context">Ask without it</button></p>' : '') +
      '<div class="ask-log" aria-live="polite">' + (msgs || '<div class="ask-empty"><p>Ask about any CFA topic, or about what’s on this page. Answers explain step by step, with an everyday example where it helps.</p></div>') +
        (S.busy ? '<div class="ask-m assistant busy"><p>Thinking…</p></div>' : '') + '</div>' +
      (!S.msgs.length && !needKey && !freeOff ? '<div class="ask-starters">' + starters().map(s => '<button type="button" class="chip" data-start="' + esc(s) + '">' + esc(s) + '</button>').join('') + '</div>' : '') +
      (needKey ? keyForm(S.provider) : '') +
      (freeOff ? '<p class="ask-note">The free model isn’t switched on for this copy of the site yet. You can use your own key instead.</p>' : '') +
      '<form class="ask-f" data-a="send"><label class="sr-only" for="askQ">Your question</label><textarea id="askQ" rows="2" maxlength="' + AP.MAX_QUESTION + '" placeholder="Ask a question" ' + (needKey || freeOff ? 'disabled' : '') + '></textarea>' +
        '<button class="btn primary" type="submit" ' + (S.busy || needKey || freeOff ? 'disabled' : '') + '>Send</button></form>' +
      (isFree ? '<p class="ask-foot">Answered by ' + esc(S.freeLabel || 'the free model') + '</p>' :
        '<div class="ask-foot"><label for="askProv">Your key with</label><select id="askProv">' +
        ['openrouter', 'anthropic', 'openai'].map(p => '<option value="' + p + '"' + (p === S.provider ? ' selected' : '') + '>' + esc(VENDORS[p].label + (hasKey(p) ? ' · saved' : '')) + '</option>').join('') + '</select>' +
        (hasKey(S.provider) ? modelPicker(S.provider) + '<button type="button" class="ask-link" data-a="forget">Forget key</button>' : '') + '</div>') +
      '<p class="ask-dis">AI can be wrong. Check answers against the CFA Institute curriculum. Casework is not endorsed by CFA Institute.</p>';
    wire();
    const q = $('#askQ', panel); if (q && prevQ && !q.value) q.value = prevQ;
    if (fid) { const el = document.getElementById(fid); if (el && !el.disabled) el.focus(); }
  }
  function keyForm(v) {
    const V = VENDORS[v];
    return '<form class="ask-key" data-a="key"><p class="ask-note">Paste your ' + esc(V.label) + ' key. It stays in this browser and goes only to ' + esc(V.label.split(' ')[0]) + '. Questions are billed to your account there. <a href="' + V.where + '" target="_blank" rel="noopener">Get a key</a></p>' +
      '<label class="sr-only" for="askKey">' + esc(V.label) + ' key</label><input id="askKey" type="password" autocomplete="off" spellcheck="false" placeholder="' + esc(V.hint) + '">' +
      '<label class="ask-keep"><input type="checkbox" id="askKeep"> Remember on this device</label>' +
      '<p class="ask-err" id="askKeyErr" aria-live="polite"></p><button class="btn small primary" type="submit">Save key</button></form>';
  }
  function modelPicker(v) {
    const list = S.models[v], cur = store.get(MODEL(v)) || VENDORS[v].def || '';
    if (!list) { loadModels(v); return '<span class="ask-meta">Loading models…</span>'; }
    if (!list.length) return '<span class="ask-meta">Couldn’t list models</span>';
    return '<label class="sr-only" for="askModel">Model</label><select id="askModel">' + list.map(id => '<option' + (id === cur ? ' selected' : '') + '>' + esc(id) + '</option>').join('') + '</select>';
  }
  function wire() {
    panel.querySelectorAll('[data-a="close"]').forEach(b => b.addEventListener('click', close));
    panel.querySelectorAll('[data-a="clear"]').forEach(b => b.addEventListener('click', () => { S.msgs = []; saveChat(); draw(); focusInput(); }));
    panel.querySelectorAll('[data-a="noctx"]').forEach(b => b.addEventListener('click', () => { S.extra = null; S.noctx = true; draw(); }));
    panel.querySelectorAll('[data-a="forget"]').forEach(b => b.addEventListener('click', () => { store.del(KEY(S.provider)); draw(); }));
    panel.querySelectorAll('[data-start]').forEach(b => b.addEventListener('click', () => send(b.dataset.start)));
    const f = $('[data-a="send"]', panel);
    f.addEventListener('submit', e => { e.preventDefault(); send($('#askQ', panel).value); });
    $('#askQ', panel).addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(e.target.value); } });
    const prov = $('#askProv', panel);
    if (prov) prov.addEventListener('change', e => { S.provider = S.own = e.target.value; store.set(PROV, S.provider, true); store.set(OWN, S.own, true); draw(); focusInput(); });
    panel.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => {
      S.provider = b.dataset.mode === 'free' ? 'free' : S.own; store.set(PROV, S.provider, true);
      draw(); focusInput();
    }));
    const m = $('#askModel', panel); if (m) m.addEventListener('change', () => store.set(MODEL(S.provider), m.value, true));
    const k = $('[data-a="key"]', panel);
    if (k) k.addEventListener('submit', e => {
      e.preventDefault();
      const v = S.provider, key = $('#askKey', panel).value.trim();
      if (key.length < 20 || /\s/.test(key) || !key.startsWith(VENDORS[v].prefix)) { $('#askKeyErr', panel).textContent = 'That doesn’t look like a ' + VENDORS[v].label + ' key. It should start ' + VENDORS[v].hint; return; }
      store.set(KEY(v), key, $('#askKeep', panel).checked);
      S.models[v] = null; draw(); focusInput();
    });
  }
  function focusInput() { const q = $('#askQ', panel); if (q && !q.disabled) q.focus(); else { const k = $('#askKey', panel) || $('[data-mode][aria-pressed="true"]', panel); if (k) k.focus(); } }
  function open(opts) {
    if (!panel) return;
    if (opts && opts.extra !== undefined) S.extra = opts.extra;
    S.noctx = false;
    lastFocus = document.activeElement;
    S.open = true; panel.hidden = false; btn.setAttribute('aria-expanded', 'true'); document.body.classList.add('ask-on');
    draw(); focusInput();
    if (S.free === null) checkFree();
  }
  function close() {
    S.open = false; panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); document.body.classList.remove('ask-on');
    if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus(); else btn.focus();
  }
  async function checkFree() {
    try {
      const r = await fetch('/api/ask/status', { headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(String(r.status));
      const d = await r.json();
      S.free = true; S.remaining = d.remainingToday; S.freeLabel = d.model || '';
    } catch (e) { S.free = false; }
    if (S.open) draw();
  }

  /* ---------- calling a model ---------- */
  async function fail(who, res) {
    if (res.status === 401 || res.status === 403) throw new Error(who + ' didn’t accept this key.');
    if (res.status === 402) throw new Error('Your ' + who + ' account is out of credit.');
    if (res.status === 429) throw new Error(who + ' says this key has hit its rate or spending limit.');
    throw new Error(who + ' returned an error (' + res.status + ').');
  }
  async function loadModels(v) {
    S.models[v] = null;
    const key = store.get(KEY(v));
    try {
      let ids = [];
      if (v === 'openrouter') { const r = await fetch('https://openrouter.ai/api/v1/models'); if (!r.ok) throw 0; ids = ['openrouter/auto'].concat((await r.json()).data.map(m => m.id)); }
      if (v === 'anthropic') { const r = await fetch('https://api.anthropic.com/v1/models?limit=50', { headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' } }); if (!r.ok) await fail('Anthropic', r); ids = (await r.json()).data.map(m => m.id); }
      if (v === 'openai') { const r = await fetch('https://api.openai.com/v1/models', { headers: { Authorization: 'Bearer ' + key } }); if (!r.ok) await fail('OpenAI', r); ids = (await r.json()).data.map(m => m.id).filter(id => /^(gpt-|o\d)/.test(id) && !/(audio|realtime|image|tts|transcribe|search|embedding|instruct)/.test(id)).sort().reverse(); }
      S.models[v] = ids;
      if (ids.length && !ids.includes(store.get(MODEL(v)))) store.set(MODEL(v), VENDORS[v].def && ids.includes(VENDORS[v].def) ? VENDORS[v].def : ids[0], true);
    } catch (e) { S.models[v] = []; }
    if (S.open && S.provider === v) draw();
  }
  async function callOwn(v, msgs) {
    const key = store.get(KEY(v)), model = store.get(MODEL(v)) || VENDORS[v].def;
    if (!model) throw new Error('Pick a model first.');
    if (v === 'anthropic') {
      const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true', 'content-type': 'application/json' },
        body: JSON.stringify({ model, max_tokens: 900, system: msgs[0].content, messages: msgs.slice(1) }) });
      if (!r.ok) await fail('Anthropic', r);
      const d = await r.json();
      return { answer: (d.content || []).filter(c => c.type === 'text').map(c => c.text).join('\n').trim(), model };
    }
    const url = v === 'openrouter' ? 'https://openrouter.ai/api/v1/chat/completions' : 'https://api.openai.com/v1/chat/completions';
    const body = v === 'openai' ? { model, messages: msgs, max_completion_tokens: 900 } : { model, messages: msgs, max_tokens: 900 };
    const r = await fetch(url, { method: 'POST', headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (!r.ok) await fail(VENDORS[v].label.split(' ')[0], r);
    const d = await r.json();
    return { answer: String(((d.choices || [])[0] || {}).message ? d.choices[0].message.content || '' : '').trim(), model: d.model || model };
  }
  async function callFree(question, history, context) {
    const r = await fetch('/api/ask', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ question, history, context }) });
    let d = {}; try { d = await r.json(); } catch (e) { /* not JSON */ }
    if (d.remainingToday != null) S.remaining = d.remainingToday;
    if (r.status === 503 || r.status === 404) { S.free = false; throw new Error('The free model isn’t switched on here yet. Pick your own key below.'); }
    if (!r.ok) { const e = new Error(d.error || 'The free model couldn’t answer just now. Try again in a minute.'); if (d.limit === 'site' || d.limit === 'visitor') e.own = true; throw e; }
    return { answer: d.answer, model: d.model };
  }
  async function send(text) {
    if (S.busy) return;
    let q;
    try { q = AP.cleanQuestion(text); } catch (e) { return; }
    const history = S.msgs.filter(m => !m.error).map(m => ({ role: m.role, content: m.content }));
    const context = S.noctx ? { site: 'Casework (CFA Program lessons and practice)' } : pageContext();
    const box = $('#askQ', panel); if (box) box.value = '';
    S.msgs.push({ role: 'user', content: q }); S.busy = true; saveChat(); draw();
    try {
      const res = S.provider === 'free' ? await callFree(q, history, context) : await callOwn(S.provider, AP.messages(q, history, context));
      if (!res.answer) throw new Error('The model sent back an empty answer. Try again.');
      S.msgs.push({ role: 'assistant', content: res.answer, meta: 'Answered by ' + (res.model || providerName(S.provider)) });
    } catch (e) {
      S.msgs.push({ role: 'assistant', content: (e && e.message) || 'Something went wrong. Try again.', error: true, action: e && e.own ? 'own' : undefined });
    }
    S.busy = false; saveChat();
    if (S.open) { draw(); const log = $('.ask-log', panel); if (log) log.scrollTop = log.scrollHeight; focusInput(); }
  }

  /* ---------- marking an essay (js/lib/essay-mark.js) ---------- */
  /* x is AskMark.clean()'s result. The free model marks on the server; with your own key, the browser asks that company itself. */
  async function mark(x) {
    const AM = window.AskMark, own = S.provider !== 'free' && store.get(KEY(S.provider));
    if (own) {
      const r = await callOwn(S.provider, AM.messages(x)), marks = AM.parse(r.answer, x);
      if (!marks) throw new Error('The model’s marks could not be read.');
      return { marks, model: r.model };
    }
    const bad = (msg, o) => { throw Object.assign(new Error(msg), o); };
    let r, d = {};
    try { r = await fetch('/api/ask/mark', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(x) }); } catch (e) { bad('The marker could not be reached. Check your connection.'); }
    try { d = await r.json(); } catch (e) { /* not JSON */ }
    if (d.remainingToday != null) S.remaining = d.remainingToday;
    if ([404, 405, 501, 503].includes(r.status)) { S.free = false; bad('Free AI marking is not switched on yet.', { own: true, stop: true }); }
    if (d.limit === 'site' || d.limit === 'visitor') bad('Today’s free AI answers are used up. They come back at midnight UTC.', { own: true, stop: true });
    if (!r.ok || !Array.isArray(d.marks)) bad(d.error || 'The marker did not answer just now.');
    return { marks: d.marks, model: d.model };
  }
  /* opens the panel on "Your own key" */
  function ownKey() { S.provider = S.own; store.set(PROV, S.provider, true); open(); }

  /* ---------- explain a wrong answer ---------- */
  function findQ(src, id) {
    if (src === 'bank') return window.QB && window.QB.q ? window.QB.q(id) : null;
    return (window.QUESTIONS || []).find(q => q.id === id);
  }
  function explainWrong(src, id, k) {
    const q = findQ(src, id);
    if (!q || !q.options || !q.options[k]) { open(); return; }
    const right = q.options.find(o => o.correct);
    S.extra = { stem: q.stem, options: q.options.map(o => o.text), yourAnswer: q.options[k].text, correctAnswer: right ? right.text : '', siteExplanation: q.explain || '' };
    open();
    const usable = S.provider === 'free' ? S.free !== false : !!store.get(KEY(S.provider));
    const ask = 'I chose “' + q.options[k].text + '”, which was wrong. Why is it wrong, and how do I get to the right answer?';
    if (usable) send(ask); else { const t = $('#askQ', panel); if (t) t.value = ask; }
  }

  window.Ask = { open, close, explainWrong, mark, ownKey, _state: S, _md: md };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
