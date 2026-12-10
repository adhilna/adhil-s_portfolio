// Vercel serverless proxy to Google Gemini. GOOGLE_API_KEY stays server-side only.
const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 20;
const MAX_PROMPT_CHARS = 8_000;
const usage = new Map();

function getClientIp(req) {
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string') return xff.split(',')[0].trim();
  if (Array.isArray(xff) && xff.length) return String(xff[0]).split(',')[0].trim();
  return req.socket?.remoteAddress || 'unknown';
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const prompt = req.body?.prompt;
  if (typeof prompt !== 'string' || !prompt.trim()) {
    return res.status(400).json({ error: 'Missing prompt' });
  }
  if (prompt.length > MAX_PROMPT_CHARS) {
    return res.status(400).json({ error: 'Prompt too long' });
  }

  const ip = getClientIp(req);
  const now = Date.now();
  const entry = usage.get(ip) || { count: 0, start: now };
  if (now - entry.start < RATE_LIMIT_WINDOW_MS) {
    if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
      res.setHeader('Retry-After', String(Math.ceil(RATE_LIMIT_WINDOW_MS / 1000)));
      return res.status(429).json({ error: 'Rate limit exceeded. Try again later.' });
    }
    entry.count += 1;
  } else {
    entry.count = 1;
    entry.start = now;
  }
  usage.set(ip, entry);

  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'AI assistant is not configured.' });

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
  try {
    const googleRes = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
    });
    const text = await googleRes.text();
    let data;
    try { data = text ? JSON.parse(text) : {}; } catch {
      console.error('Upstream returned non-JSON');
      return res.status(googleRes.status || 500).json({ error: 'Upstream error' });
    }
    const retryAfter = googleRes.headers.get('retry-after');
    if (retryAfter) res.setHeader('Retry-After', retryAfter);
    if (!googleRes.ok) {
      if (googleRes.status === 429 || /quota|limit|rate/i.test(data?.error?.message || '')) {
        return res.status(429).json({ error: 'AI assistant is temporarily rate limited. Try again shortly.' });
      }
      return res.status(googleRes.status || 500).json({ error: 'AI assistant unavailable.' });
    }
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
    return res.status(200).json({ reply });
  } catch (err) {
    console.error('Proxy error:', err);
    return res.status(500).json({ error: 'AI assistant unavailable.' });
  }
}
