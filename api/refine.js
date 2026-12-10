// Vercel serverless: politely rewrite a contact-form draft. GOOGLE_API_KEY server-side only.
const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 10;
const MAX_MESSAGE_CHARS = 2000;
const usage = new Map();
function getClientIp(req) {
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string') return xff.split(',')[0].trim();
  if (Array.isArray(xff) && xff.length) return String(xff[0]).split(',')[0].trim();
  return req.socket?.remoteAddress || 'unknown';
}
export default async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'Method Not Allowed' }); }
  const message = req.body?.message;
  if (typeof message !== 'string' || !message.trim()) return res.status(400).json({ error: 'Missing message' });
  if (message.length > MAX_MESSAGE_CHARS) return res.status(400).json({ error: 'Message too long' });
  const ip = getClientIp(req); const now = Date.now();
  const entry = usage.get(ip) || { count: 0, start: now };
  if (now - entry.start < RATE_LIMIT_WINDOW_MS) {
    if (entry.count >= MAX_REQUESTS_PER_WINDOW) { res.setHeader('Retry-After', String(Math.ceil(RATE_LIMIT_WINDOW_MS/1000))); return res.status(429).json({ error: 'Rate limit exceeded. Try again later.' }); }
    entry.count += 1;
  } else { entry.count = 1; entry.start = now; }
  usage.set(ip, entry);
  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'AI polish is not configured.' });
  const prompt = ["You are a professional communication assistant for a software developer's portfolio.","Rewrite the user's message professionally for a recruiter or collaborator.","STRICT RULES: 1. Return ONLY the rewritten message. 2. No conversational filler. 3. Expand very short inputs into a polite greeting. 4. Rewrite requests as formal inquiries. 5. Confident, humble tone for developer Adhil.",`MESSAGE TO REWRITE: "${message.trim()}"`].join("\n");
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }) });
    if (response.status === 429) return res.status(429).json({ error: 'AI polish is temporarily rate limited.' });
    if (!response.ok) return res.status(502).json({ error: 'AI polish unavailable.' });
    const data = await response.json();
    return res.status(200).json({ reply: data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '' });
  } catch (err) { console.error('Refine error:', err); return res.status(500).json({ error: 'AI polish unavailable.' }); }
}
