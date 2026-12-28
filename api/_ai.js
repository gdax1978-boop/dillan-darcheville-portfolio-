// Shared helper for the AI endpoints. Internal module (Vercel does not route files in
// /api that start with an underscore).
//
// The key lives here, on the server. It used to be read in the browser through a
// VITE_ variable, which copied it into the public JavaScript for anyone to take.
//   GROQ_API_KEY = <key>      (preferred name)
// The old VITE_ names are still accepted so an existing deployment keeps working;
// that is safe now because no browser code refers to them.

const ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'llama-3.1-8b-instant';

export function aiKey() {
  return process.env.GROQ_API_KEY || process.env.VITE_GROQ_API_KEY || process.env.VITE_GROK_API_KEY || '';
}

/** Only this site's own pages may call the AI endpoints. */
export function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return false;
  try {
    return new URL(origin).host === (req.headers['x-forwarded-host'] || req.headers.host);
  } catch {
    return false;
  }
}

// Best effort: memory is per server instance, so this slows abuse down rather than
// guaranteeing a global limit. The spending cap on the Groq account is the backstop.
const hits = new Map();
export function rateLimited(req, bucket, max, windowMs = 60_000) {
  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
  const id = `${bucket}:${ip}`;
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(id) || []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(id, recent);
  return recent.length > max;
}

/** The parsed JSON body, or null. Works with Vercel's parsed body and a raw stream. */
export async function readJson(req, maxBytes = 12_000) {
  try {
    if (req.body && typeof req.body === 'object') {
      return JSON.stringify(req.body).length > maxBytes ? null : req.body;
    }
    if (typeof req.body === 'string') return req.body.length > maxBytes ? null : JSON.parse(req.body);
    let raw = '';
    for await (const chunk of req) {
      raw += chunk;
      if (raw.length > maxBytes) return null;
    }
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export async function complete(messages, { maxTokens = 300, temperature = 0.5, json = false } = {}) {
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), 20_000);
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      signal: ac.signal,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${aiKey()}` },
      body: JSON.stringify({
        model: MODEL,
        messages,
        max_tokens: maxTokens,
        temperature,
        ...(json ? { response_format: { type: 'json_object' } } : {}),
      }),
    });
    if (!res.ok) throw new Error(`AI provider returned ${res.status}`);
    const data = await res.json();
    const text = data.choices?.[0]?.message?.content;
    if (!text) throw new Error('AI provider returned an empty reply');
    return text;
  } finally {
    clearTimeout(timer);
  }
}
