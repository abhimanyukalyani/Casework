// The script in front of the site. Every page is a static file from ./public; this only answers /api/*.
// /api/ask is the Ask panel's free model: a Cloudflare Workers AI model, under a per-visitor rate limit and
// two daily caps, so it stays inside Cloudflare's free daily allowance. Question text, IP addresses and keys are
// never logged or stored; only hashed daily counters live in KV. Visitors who bring their own key never reach
// this script: their browser calls their provider directly.
import '../public/js/lib/ask-prompt.js';

const AskPrompt = globalThis.AskPrompt;
const MAX_BODY = 16000;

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
  const gKey = 'd:' + day + ':all', vKey = 'd:' + day + ':v:' + visitor;
  const [g, v] = await Promise.all([env.ASK_KV.get(gKey), env.ASK_KV.get(vKey)]);
  return { gKey, vKey, global: parseInt(g || '0', 10), mine: parseInt(v || '0', 10) };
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
  const dailyCap = parseInt(env.DAILY_CAP || '15', 10);
  const perVisitor = parseInt(env.PER_VISITOR_DAILY || '5', 10);
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const visitor = await sha256((await hashSalt(env)) + '|' + ip + '|' + new Date().toISOString().slice(0, 10));
  const label = env.DEFAULT_MODEL_LABEL || env.DEFAULT_MODEL;

  if (request.method === 'GET' && url.pathname === '/api/ask/status') {
    const c = await counters(env, visitor);
    return json({ model: label, remainingToday: Math.max(0, Math.min(perVisitor - c.mine, dailyCap - c.global)), perVisitor }, 200);
  }
  if (request.method !== 'POST' || url.pathname !== '/api/ask') return json({ error: 'Use POST /api/ask' }, 405);
  if (parseInt(request.headers.get('Content-Length') || '0', 10) > MAX_BODY) return json({ error: 'That message is too long.' }, 413);
  const text = await request.text();
  if (text.length > MAX_BODY) return json({ error: 'That message is too long.' }, 413);
  let body;
  try { body = JSON.parse(text); } catch (e) { return json({ error: 'Body must be JSON.' }, 400); }
  /* check the question before counting it, so a bad one never uses up a free question */
  let msgs;
  try { msgs = AskPrompt.messages(body && body.question, body && body.history, body && body.context); }
  catch (e) { return json({ error: e.message }, 400); }

  const { success } = await env.ASK_LIMITER.limit({ key: visitor });
  if (!success) return json({ error: 'Too many questions in a minute. Wait a moment and try again.', limit: 'minute' }, 429);
  const c = await counters(env, visitor);
  if (c.global >= dailyCap) return json({ error: 'The free model has reached today’s limit for the whole site. It resets at midnight UTC, or you can use your own key.', limit: 'site', remainingToday: 0 }, 429);
  if (c.mine >= perVisitor) return json({ error: 'You’ve used today’s ' + perVisitor + ' free questions. They reset at midnight UTC, or you can use your own key.', limit: 'visitor', remainingToday: 0 }, 429);
  /* count the attempt before calling the model, so failures can't be used to get round the cap */
  await Promise.all([
    env.ASK_KV.put(c.gKey, String(c.global + 1), { expirationTtl: 172800 }),
    env.ASK_KV.put(c.vKey, String(c.mine + 1), { expirationTtl: 172800 })
  ]);
  const remainingToday = Math.max(0, Math.min(perVisitor - c.mine - 1, dailyCap - c.global - 1));
  try {
    const out = await env.AI.run(env.DEFAULT_MODEL, { messages: msgs, max_tokens: 700, temperature: 0.2 });
    const answer = out && typeof out.response === 'string' ? out.response.trim() : '';
    if (!answer) throw new Error('empty');
    return json({ answer, model: label, remainingToday }, 200);
  } catch (e) {
    return json({ error: 'The free model couldn’t answer just now. Try again in a minute.', remainingToday }, 502);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) return handleAsk(request, env);
    return env.ASSETS.fetch(request);
  }
};
