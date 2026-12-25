// The script in front of the site. Every page is a static file from ./public; this only answers /api/*.
// /api/ask is the Ask panel's free model: a Cloudflare Workers AI model under a per-visitor rate limit, a
// per-visitor daily cap and a site-wide daily budget counted in neurons (Workers AI's unit of use), so the site
// serves as many answers as fit inside its share of Cloudflare's free daily allowance and never goes past it. Question text, IP addresses and keys are
// never logged or stored; only hashed daily counters live in KV. Visitors who bring their own key never reach
// this script: their browser calls their provider directly. /api/ask/mark marks a practice essay against its guide with the
// same model, and counts in the same daily numbers.
import '../public/js/lib/ask-prompt.js';
import '../public/js/lib/mark-prompt.js';

const AskPrompt = globalThis.AskPrompt, AskMark = globalThis.AskMark;
const MAX_BODY = 16000;

/* Neurons per million tokens for the models this site may use, from Cloudflare's Workers AI pricing page
   (checked 22 Dec 2026). A model not listed here is costed at the dearest rate, so the budget stays safe. */
const RATES = {
  '@cf/google/gemma-4-26b-a4b-it': [9091, 27273],
  '@cf/meta/llama-3.1-8b-instruct-fp8-fast': [4119, 34868],
  '@cf/meta/llama-3.3-70b-instruct-fp8-fast': [26668, 204805]
};
const DEAR = [26668, 204805];
const MAX_TOKENS = 450;
const tokensOf = text => Math.ceil(String(text || '').length / 3.5);   /* a cautious count: ~4 characters a token in English */
export function neuronsFor(model, inTok, outTok) {
  const r = RATES[model] || DEAR;
  return (inTok * r[0] + outTok * r[1]) / 1e6;
}
/* Answers from Workers AI come either as { response } or OpenAI-style { choices }, depending on the model */
export function readAnswer(out) {
  if (!out) return { text: '', cut: false };
  if (typeof out.response === 'string') return { text: out.response.trim(), cut: false };
  const c = (out.choices || [])[0] || {};
  const text = String((c.message && c.message.content) || c.text || '').trim();
  return { text, cut: c.finish_reason === 'length' };
}

const json = (data, status, headers) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...(headers || {}) } });

async function sha256(s) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
}

/* A random salt kept in KV, so hashed counters can't be traced back to an address and nothing sits in the repo */
let salt;
async function hashSalt(env) {
  if (env.HASH_SALT) return env.HASH_SALT;
  if (salt) return salt;
  salt = (await env.ASK_KV.get('config:hash-salt')) || undefined;
  if (!salt) {
    salt = [...crypto.getRandomValues(new Uint8Array(32))].map(b => b.toString(16).padStart(2, '0')).join('');
    await env.ASK_KV.put('config:hash-salt', salt);
  }
  return salt;
}

async function counters(env, visitor) {
  const day = new Date().toISOString().slice(0, 10);
  const gKey = 'd:' + day + ':site', vKey = 'd:' + day + ':v:' + visitor;
  const [g, v] = await Promise.all([env.ASK_KV.get(gKey), env.ASK_KV.get(vKey)]);
  let site = {}; try { site = JSON.parse(g || '{}') || {}; } catch (e) { site = {}; }
  return { gKey, vKey, used: +site.used || 0, answers: +site.answers || 0, mine: parseInt(v || '0', 10) };
}

/* Same-site only: the page and this script share an address, so a browser POST from anywhere else is refused */
function sameSite(request) {
  const origin = request.headers.get('Origin');
  if (!origin) return true;
  try { return new URL(origin).host === new URL(request.url).host; } catch (e) { return false; }
}

export async function handleAsk(request, env) {
  const url = new URL(request.url);
  if (!url.pathname.startsWith('/api/ask')) return json({ error: 'Not found' }, 404);
  if (!env.AI || !env.ASK_KV || !env.ASK_LIMITER) return json({ error: 'The free model is not switched on for this copy of the site. You can use your own key instead.', limit: 'off' }, 503);
  if (!sameSite(request)) return json({ error: 'This site isn’t allowed to use the Ask service.' }, 403);
  const model = env.DEFAULT_MODEL;
  const budget = parseFloat(env.DAILY_NEURON_BUDGET || '6000');
  const hardCap = parseInt(env.DAILY_CAP || '400', 10);          /* a ceiling on answers too, so KV's free writes are never used up */
  const perVisitor = parseInt(env.PER_VISITOR_DAILY || '15', 10);
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const visitor = await sha256((await hashSalt(env)) + '|' + ip + '|' + new Date().toISOString().slice(0, 10));
  const label = env.DEFAULT_MODEL_LABEL || model;
  /* the most one answer can cost: the largest request the prompt allows plus the longest answer */
  const marking = url.pathname === '/api/ask/mark', maxOut = marking ? AskMark.MAX_TOKENS : MAX_TOKENS;
  const L = AskPrompt.LITE, M = AskMark.MAX;
  const worst = neuronsFor(model, tokensOf('x'.repeat(marking ? 2200 + M.prompt + M.model + M.points * M.text + M.essay : 2200 + L.context + L.history * L.each + AskPrompt.MAX_QUESTION)), maxOut);
  const left = c => Math.max(0, Math.min(perVisitor - c.mine, hardCap - c.answers, Math.floor((budget - c.used) / worst)));

  if (request.method === 'GET' && url.pathname === '/api/ask/status') {
    const c = await counters(env, visitor);
    return json({ model: label, remainingToday: left(c), perVisitor }, 200);
  }
  if (request.method !== 'POST' || (url.pathname !== '/api/ask' && !marking)) return json({ error: 'Use POST /api/ask' }, 405);
  if (parseInt(request.headers.get('Content-Length') || '0', 10) > MAX_BODY) return json({ error: 'That message is too long.' }, 413);
  const text = await request.text();
  if (text.length > MAX_BODY) return json({ error: 'That message is too long.' }, 413);
  let body;
  try { body = JSON.parse(text); } catch (e) { return json({ error: 'Body must be JSON.' }, 400); }
  /* check the question before counting it, so a bad one never uses up a free question */
  let msgs, essay;
  try { if (marking) { essay = AskMark.clean(body); msgs = AskMark.messages(essay); } else msgs = AskPrompt.messages(body && body.question, body && body.history, body && body.context, true); }
  catch (e) { return json({ error: e.message }, 400); }
  const none = marking && AskMark.quick(essay);
  if (none) return json({ marks: none, model: '' }, 200);   /* a blank answer needs no model and uses up nothing */

  const { success } = await env.ASK_LIMITER.limit({ key: visitor });
  if (!success) return json({ error: 'Too many questions in a minute. Wait a moment and try again.', limit: 'minute' }, 429);
  const c = await counters(env, visitor);
  if (budget - c.used < worst || c.answers >= hardCap) return json({ error: 'The free model has used up today’s free allowance for the whole site. It resets at midnight UTC, or you can use your own key.', limit: 'site', remainingToday: 0 }, 429);
  if (c.mine >= perVisitor) return json({ error: 'You’ve used today’s ' + perVisitor + ' free questions. They reset at midnight UTC, or you can use your own key.', limit: 'visitor', remainingToday: 0 }, 429);
  /* count the visitor's question before calling the model, so failures can't be used to get round the cap */
  await env.ASK_KV.put(c.vKey, String(c.mine + 1), { expirationTtl: 172800 });
  const inTok = tokensOf(msgs.map(m => m.content).join('\n'));
  let answer = '', cut = false, spent = neuronsFor(model, inTok, 0), usage = null;
  try {
    const out = await env.AI.run(model, { messages: msgs, max_tokens: maxOut, temperature: marking ? 0 : 0.2, chat_template_kwargs: { enable_thinking: false } });
    ({ text: answer, cut } = readAnswer(out));
    usage = out && out.usage;
    const outTok = usage && usage.completion_tokens != null ? usage.completion_tokens : tokensOf(answer);
    if (usage && usage.completion_tokens >= maxOut) cut = true;
    spent = neuronsFor(model, usage && usage.prompt_tokens != null ? usage.prompt_tokens : inTok, outTok);
  } catch (e) { answer = ''; }
  /* one write for the whole site: neurons used and answers given today */
  await env.ASK_KV.put(c.gKey, JSON.stringify({ used: Math.round((c.used + spent) * 100) / 100, answers: c.answers + 1 }), { expirationTtl: 172800 });
  const remainingToday = left({ mine: c.mine + 1, answers: c.answers + 1, used: c.used + spent });
  if (!answer) return json({ error: 'The free model couldn’t answer just now. Try again in a minute.', remainingToday }, 502);
  if (marking) {
    const marks = AskMark.parse(answer, essay);
    return marks ? json({ marks, model: label, remainingToday }, 200) : json({ error: 'The marker’s reply could not be read.', remainingToday }, 502);
  }
  if (cut) answer += '\n\n*(This answer hit the free model’s length limit. Ask “carry on” for the rest.)*';
  return json({ answer, model: label, remainingToday }, 200);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) return handleAsk(request, env);
    return env.ASSETS.fetch(request);
  }
};
