// Zara's endpoint. The Gemini key stays here and never reaches the browser.
//   GET  /api/zara -> { enabled }
//   POST /api/zara { question, history: [{role, text}], sections: [id] } -> { answer }
import { SYSTEM_PROMPT } from './prompt.mjs';

const MODEL = 'gemini-3.5-flash';
const MAX_BODY = 32 * 1024;
const MAX_QUESTION = 500;
const MAX_HISTORY = 4;
const MAX_HISTORY_TEXT = 2000;
const MAX_SECTIONS = 4;
const MAX_SECTION_TEXT = 6000;
const MAX_IN_FLIGHT = 8;
const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;

/** Counts hits per key in a fixed window. Memory only: per container, reset on restart. */
function limiter(max, windowMs, now) {
  const hits = new Map();
  return key => {
    const t = now();
    if (hits.size > 10000) for (const [k, v] of hits) if (t >= v.until) hits.delete(k);
    let h = hits.get(key);
    if (!h || t >= h.until) hits.set(key, h = { n: 0, until: t + windowMs });
    return ++h.n <= max;
  };
}

async function readBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) return null;
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

/** Returns a safe request, or null if the input is not one Zara's page would send. */
function parse(raw, pages) {
  let body;
  try { body = JSON.parse(raw); } catch { return null; }
  const { question, history = [], sections = [] } = body ?? {};
  if (typeof question !== 'string' || !question.trim() || question.length > MAX_QUESTION) return null;
  if (!Array.isArray(history) || !Array.isArray(sections)) return null;

  const turns = [];
  for (const m of history.slice(-MAX_HISTORY)) {
    if (typeof m?.text !== 'string' || !['user', 'assistant'].includes(m.role)) return null;
    if (!m.text.trim()) continue;
    if (!turns.length && m.role !== 'user') continue; // Gemini wants a user turn first
    turns.push({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.text.slice(0, MAX_HISTORY_TEXT) }] });
  }
  turns.push({ role: 'user', parts: [{ text: question }] });

  const excerpts = sections.slice(0, MAX_SECTIONS)
    .map(id => pages.get(id))
    .filter(Boolean)
    .map(p => `=== ${p.parentTitle} > ${p.title} ===\n${p.content.slice(0, MAX_SECTION_TEXT)}`)
    .join('\n\n');
  return { turns, excerpts };
}

export function createZara({ env, pages, fetch = globalThis.fetch, now = Date.now, log = console.error }) {
  const key = env.GEMINI_API_KEY;
  // Off unless switched on explicitly, so an old key left on the service changes nothing.
  const enabled = env.ZARA_ENABLED === 'true' && Boolean(key);
  const origin = env.ZARA_ORIGIN || 'https://docs.jmdt.io';
  const byId = new Map(pages.map(p => [p.id, p]));
  const perMinute = limiter(8, MINUTE, now);
  const perDay = limiter(60, DAY, now);
  const total = limiter(Number(env.ZARA_DAILY_LIMIT) || 1000, DAY, now);
  let inFlight = 0;

  return async function handle(req, res) {
    const send = (status, data) => {
      res.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      });
      res.end(JSON.stringify(data));
    };

    if (req.method === 'GET') return send(200, { enabled });
    if (req.method !== 'POST') return send(405, { error: 'Not allowed.' });
    if (!enabled) return send(503, { error: 'Zara is switched off.' });
    if (req.headers.origin !== origin) return send(403, { error: 'Not allowed.' });
    if (!/^application\/json\b/i.test(req.headers['content-type'] ?? '')) return send(415, { error: 'Not allowed.' });

    const raw = await readBody(req);
    if (raw === null) return send(413, { error: 'That question is too long.' });
    const ask = parse(raw, byId);
    if (!ask) return send(400, { error: 'Zara could not read that question.' });

    // Cloudflare sets cf-connecting-ip. A caller that skips Cloudflare can fake it;
    // the total limit still holds for them.
    const ip = req.headers['cf-connecting-ip'] || req.socket.remoteAddress;
    if (!perMinute(ip) || !perDay(ip)) return send(429, { error: 'Too many questions. Please try again later.' });
    if (inFlight >= MAX_IN_FLIGHT) return send(503, { error: 'Zara is busy. Please try again in a moment.' });
    if (!total('all')) return send(429, { error: 'Zara has reached its limit for today.' });

    inFlight++;
    try {
      const reply = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        signal: AbortSignal.timeout(30000),
        body: JSON.stringify({
          system_instruction: { parts: [{
            text: ask.excerpts
              ? `${SYSTEM_PROMPT}\n\n--- JMDT DOCUMENTATION EXCERPTS ---\n\n${ask.excerpts}`
              : SYSTEM_PROMPT,
          }] },
          contents: ask.turns,
          generationConfig: { temperature: 0.7, maxOutputTokens: 2048 },
        }),
      });
      if (!reply.ok) {
        log(`[zara] Gemini answered HTTP ${reply.status}`); // never its body
        return send(502, { error: 'Zara is not available right now.' });
      }
      const data = await reply.json();
      const answer = (data?.candidates?.[0]?.content?.parts ?? [])
        .filter(p => typeof p.text === 'string' && !p.thought).map(p => p.text).join('');
      return send(200, { answer });
    } catch (err) {
      log(`[zara] Gemini request failed: ${err.name}`);
      return send(502, { error: 'Zara is not available right now.' });
    } finally {
      inFlight--;
    }
  };
}
