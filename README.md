# Adhil NA — Portfolio

Personal portfolio of **Adhil NA**, Python Full Stack Developer (Django, FastAPI, React).
Dark-first single-page site with an AI assistant backed by Vercel serverless functions.

## Stack

Vite · React · TypeScript · Tailwind CSS · Framer Motion · Lucide · Gemini API (server-side proxy)

## Run locally

```sh
npm i
npm run dev          # frontend only (AI features need the serverless functions below)
npm run lint
npm run build
```

### Run the AI locally (needs a Gemini key)

`npm run dev` mounts `api/chat.js` (+ legacy `/api/generate`) and `api/refine.js` on the Vite dev server, so the
chat widget and contact "Polish with AI" work locally — **as long as `GOOGLE_API_KEY` is set**.
Without it you'll see "AI assistant is unavailable right now" (that's the graceful fallback).

```sh
cp .env.example .env.local   # then paste your key from https://aistudio.google.com/apikey
npm run dev
```

Alternative: `npm run dev:vercel` (Vercel CLI) serves frontend + functions exactly like production.
The key is only ever read by the serverless functions — never by frontend code.

### Environment variables (names only — never commit values)

| Variable | Where | Purpose |
|---|---|---|
| `GOOGLE_API_KEY` | Vercel project env (server-side only) | Gemini API key used by `api/chat.js` and `api/refine.js` |
| `GEMINI_MODEL` | optional | Defaults to `gemini-2.5-flash` |

Set it in Vercel → Settings → Environment Variables (and in `.env.local` for `vercel dev`).

## Edit content (no component edits needed)

All copy lives in typed files under `src/data/`:

- `src/data/profile.ts` — name, title, links, summary, verified stats, marquee
- `src/data/experience.ts` — roles & bullets (newest first)
- `src/data/projects.ts` — projects, stack, case studies, `liveUrl` / `githubUrl`
  - Set a project's `liveUrl` only when its demo is actually back online; the button renders only then.
- `src/data/skills.ts` — skill groups, education, certifications

To update the resume: replace `public/Adhil_NA_Resume.pdf` (every download button points there).

## Deploy

Push to `main` and Vercel deploys automatically (or import the repo in Vercel).
The redesign work lived on branch `redesign-2026` before merging.

## Notes on TODOs

Greppable `TODO` markers remain where facts weren't provided: exact SentinelDocs/IUML/portfolio
repo URLs, live demo URLs (offline), real project screenshots (styled SVG architecture diagrams
are shown meanwhile), and parts of the case studies (problem / challenges).


## AI assistant architecture (v2)

```
Browser (AIChatWidget) ──{ messages }──▶ POST /api/chat ──▶ Gemini
   sends conversation only        server owns: system prompt + grounded
                                  profile (api/_profile.js), API key,
                                  validation, rate limit, origin check
```

- The client **never** builds prompts (v1 sent `{ prompt }` scraped from the DOM — injectable and costly).
- `api/_profile.js` is the server-side source of truth; **keep it in sync with `src/data/*.ts`** when editing content.
- If `/api/chat` fails (no key locally, outage, rate limit), the widget falls back to a local keyword router over `src/data/*` and says so in a notice — it never goes dead.
- `/api/generate` is kept as a legacy shim over `/api/chat` for backward compatibility.
