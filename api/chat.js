// AI assistant v2 — server-owned chat endpoint.
//
// Client contract:  POST { messages: [{ role: "user"|"assistant", content: string }] }
//                   (last message must be from the user; max 12 turns; 1000 chars each)
// Server owns:      system prompt + grounded profile (api/_profile.js), the
//                   Gemini key, rate limiting, origin check, upstream timeout.
// Response:         { reply, suggestions? }  |  { error } with a proper status.
//
// The old /api/generate { prompt } contract is kept working (see bottom) so
// nothing breaks during rollout, but new clients must use this endpoint.

import { PROFILE_CONTEXT, SUGGESTIONS } from "./_profile.js";

const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 15;
const MAX_TURNS = 12;
const MAX_MESSAGE_CHARS = 1000;
const UPSTREAM_TIMEOUT_MS = 25_000;
const MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";
const ALLOWED_ORIGINS = [
  /^https:\/\/adhil-s-portfolio\.vercel\.app$/,
  /^https:\/\/adhil-s-portfolio.*\.vercel\.app$/,
  /^http:\/\/localhost(:\d+)?$/,
  /^http:\/\/127\.0\.0\.1(:\d+)?$/,
];

const usage = new Map();

function getClientIp(req) {
  const xff = req.headers?.["x-forwarded-for"];
  if (typeof xff === "string") return xff.split(",")[0].trim();
  if (Array.isArray(xff) && xff.length) return String(xff[0]).split(",")[0].trim();
  return req.socket?.remoteAddress || "unknown";
}

function originAllowed(req) {
  const origin = req.headers?.origin;
  // Non-browser callers (curl/tests) send no Origin — allow; browsers always do.
  if (!origin) return true;
  return ALLOWED_ORIGINS.some((re) => re.test(origin));
}

function rateLimited(req) {
  const ip = getClientIp(req);
  const now = Date.now();
  const entry = usage.get(ip) || { count: 0, start: now };
  if (now - entry.start >= RATE_LIMIT_WINDOW_MS) {
    entry.count = 0;
    entry.start = now;
  }
  entry.count += 1;
  usage.set(ip, entry);
  return entry.count > MAX_REQUESTS_PER_WINDOW;
}

/**
 * Validate + normalize the conversation. Returns either { messages } ready to
 * send upstream, or { error, status }.
 */
export function sanitizeConversation(body) {
  const raw = body?.messages;
  if (!Array.isArray(raw) || raw.length === 0) {
    return { error: "messages must be a non-empty array", status: 400 };
  }
  const messages = [];
  for (const m of raw.slice(-MAX_TURNS)) {
    if (!m || typeof m.content !== "string") continue;
    const role = m.role === "assistant" || m.role === "model" ? "model" : m.role === "user" ? "user" : null;
    if (!role) continue;
    const content = m.content.trim().slice(0, MAX_MESSAGE_CHARS);
    if (!content) continue;
    // Merge consecutive same-role turns (Gemini requires alternating roles).
    if (messages.length && messages[messages.length - 1].role === role) {
      messages[messages.length - 1].parts[0].text += `\n${content}`;
    } else {
      messages.push({ role, parts: [{ text: content }] });
    }
  }
  // Gemini requires the conversation to START with a user turn. Clients often
  // seed the chat with a welcome assistant message — drop leading non-user
  // turns instead of rejecting the whole request.
  while (messages.length && messages[0].role !== "user") messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return { error: "last message must be from the user", status: 400 };
  }
  return { messages };
}

async function callGemini(apiKey, messages) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${apiKey}`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: PROFILE_CONTEXT }] },
        contents: messages,
        generationConfig: { temperature: 0.4, maxOutputTokens: 600 },
      }),
    });
    const text = await res.text();
    let data = {};
    try { data = text ? JSON.parse(text) : {}; } catch { /* handled by status below */ }
    return { ok: res.ok, status: res.status, data, retryAfter: res.headers.get("retry-after") };
  } finally {
    clearTimeout(timer);
  }
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method Not Allowed" });
  }
  if (!originAllowed(req)) {
    return res.status(403).json({ error: "Forbidden origin" });
  }

  // ---- Legacy contract: { prompt } (kept for backward compat during rollout) ----
  if (typeof req.body?.prompt === "string" && !Array.isArray(req.body?.messages)) {
    const prompt = req.body.prompt.trim();
    if (!prompt) return res.status(400).json({ error: "Missing prompt" });
    if (prompt.length > 8000) return res.status(400).json({ error: "Prompt too long" });
    if (rateLimited(req)) {
      res.setHeader("Retry-After", "60");
      return res.status(429).json({ error: "Rate limit exceeded. Try again later." });
    }
    const apiKey = process.env.GOOGLE_API_KEY;
    if (!apiKey) return res.status(500).json({ error: "AI assistant is not configured." });
    try {
      const upstream = await callGemini(apiKey, [{ role: "user", parts: [{ text: prompt }] }]);
      if (!upstream.ok) {
        return res.status(upstream.status === 429 ? 429 : 502).json({ error: "AI assistant unavailable." });
      }
      const reply = upstream.data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
      return res.status(200).json({ reply });
    } catch {
      return res.status(502).json({ error: "AI assistant unavailable." });
    }
  }

  // ---- v2 contract: { messages } ----
  const { messages, error, status } = sanitizeConversation(req.body || {});
  if (error) return res.status(status).json({ error });

  if (rateLimited(req)) {
    res.setHeader("Retry-After", "60");
    return res.status(429).json({ error: "Too many messages — please wait a few seconds and try again." });
  }

  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) return res.status(500).json({ error: "AI assistant is not configured." });

  try {
    const upstream = await callGemini(apiKey, messages);
    if (upstream.retryAfter) res.setHeader("Retry-After", upstream.retryAfter);
    if (!upstream.ok) {
      if (upstream.status === 429) {
        return res.status(429).json({ error: "The AI is busy right now — please try again in a moment." });
      }
      console.error("Gemini upstream error:", upstream.status);
      return res.status(502).json({ error: "AI assistant unavailable." });
    }
    const reply = (upstream.data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "").trim();
    if (!reply) return res.status(502).json({ error: "AI assistant returned an empty reply." });
    return res.status(200).json({ reply, suggestions: SUGGESTIONS });
  } catch (err) {
    if (err?.name === "AbortError") {
      return res.status(504).json({ error: "The AI took too long to respond — please try again." });
    }
    console.error("Chat error:", err);
    return res.status(502).json({ error: "AI assistant unavailable." });
  }
}
