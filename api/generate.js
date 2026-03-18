// api/generate.js
// Vercel serverless function: proxy to Google Generative Language

const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 200;
const usage = new Map();

function getClientIp(req) {
  // x-forwarded-for might be "client, proxy1, proxy2"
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

  // Rate limiting by IP (ephemeral in serverless)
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
  if (!apiKey) return res.status(500).json({ error: 'Server misconfigured: missing API key' });

  // Change from v1beta to v1
  // In api/generate.js, change your url to this:
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
  const body = { contents: [{ parts: [{ text: prompt }] }] };

  try {
    const googleRes = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const text = await googleRes.text();
    let data;
    try { data = text ? JSON.parse(text) : {}; } catch (err) {
      // Non-JSON response from upstream — forward text (rare)
      console.error('Upstream returned non-JSON:', text);
      return res.status(googleRes.status || 500).json({ error: text });
    }

    // Forward Retry-After if provided by Google (useful for frontend)
    const retryAfter = googleRes.headers.get('retry-after');
    if (retryAfter) res.setHeader('Retry-After', retryAfter);

    if (!googleRes.ok) {
      // If quota/rate limit
      if (googleRes.status === 429 || (data?.error?.message && /quota|limit|rate/i.test(data.error.message))) {
        return res.status(429).json({
          error: data?.error?.message || 'Quota or rate limit exceeded upstream',
          upstream: data,
        });
      }
      // Generic upstream error
      return res.status(googleRes.status || 500).json({ error: data?.error || data || 'Upstream error' });
    }

    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
    return res.status(200).json({ reply, raw: data });
  } catch (err) {
    console.error('Proxy error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
}
