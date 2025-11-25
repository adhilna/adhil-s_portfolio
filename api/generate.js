// api/generate.js
// Vercel serverless function: proxy to Google Generative Language
const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 20;

const usage = new Map();

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const prompt = req.body?.prompt;
  if (!prompt) return res.status(400).json({ error: 'Missing prompt' });

  // Simple rate limiting by IP (resets per function instance)
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const entry = usage.get(ip) || { count: 0, start: now };
  if (now - entry.start < RATE_LIMIT_WINDOW_MS) {
    if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
      return res.status(429).json({ error: 'Rate limit exceeded. Try again later.' });
    }
    entry.count += 1;
  } else {
    entry.count = 1;
    entry.start = now;
  }
  usage.set(ip, entry);

  const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'Server misconfigured: missing API key' });

  try {
    const googleRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      }
    );

    const text = await googleRes.text();
    let data;
    try { data = JSON.parse(text); } catch (err) {
      return res.status(googleRes.status || 500).json({ error: text });
    }

    if (!googleRes.ok) {
      return res.status(googleRes.status || 500).json({ error: data || 'Upstream error' });
    }

    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    return res.status(200).json({ reply, raw: data });
  } catch (err) {
    console.error('Proxy error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
}
