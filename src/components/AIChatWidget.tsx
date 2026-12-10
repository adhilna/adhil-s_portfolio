import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { marked } from "marked";
import { Bot, Send, Sparkles, User, X } from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";

/**
 * AI assistant v2 client.
 *
 * Architecture: the browser sends ONLY the conversation ({ messages }) to
 * /api/chat. The system prompt + grounded profile live server-side in
 * api/_profile.js — the client never builds prompts and cannot inject them.
 * If the API is unreachable (local dev without a key, outage, rate limit),
 * a deterministic local fallback answers common questions from the same
 * typed data files, so the widget is never dead.
 */
interface Message { role: "user" | "assistant"; content: string; id: string }

const MAX_LEN = 1000;
const DEFAULT_SUGGESTIONS = [
  "Where does Adhil currently work?",
  "Tell me about SentinelDocs",
  "What's his experience with payments?",
  "Is Adhil open to work?",
];

let seq = 0;
const uid = () => `m-${Date.now()}-${seq++}`;

/** Local fallback — same facts as src/data, keyword-routed. Used when /api/chat fails. */
function offlineAnswer(qRaw: string): string {
  const q = qRaw.toLowerCase();
  const email = profile.email;
  if (/(phone|number|call|whatsapp)/.test(q))
    return `I don't share Adhil's phone number here. Reach him at **${email}** or via [LinkedIn](${profile.linkedinUrl}).`;
  if (/(email|contact|reach|hire|job|work|opportunit|role|available|open to)/.test(q))
    return `Adhil is **actively changing jobs** and open to Python Full Stack roles. Email **${email}** or connect on [LinkedIn](${profile.linkedinUrl}).`;
  if (/(current|work|geosys|trivandrum|employer|company)/.test(q))
    return `Adhil is currently a **Python Full Stack Developer at GEOSYS IT SOLUTIONS, Trivandrum** (since Feb 2026), building multi-tenant SaaS — Payroll, CRM, Inventory, Billing, Attendance and Workforce Management — with Django, DRF and React.`;
  if (/(mentor|junior|team|lead)/.test(q))
    return `Yes — at GEOSYS he mentors junior developers through code reviews, technical guidance, task breakdowns and debugging help.`;
  if (/(sentinel|rag|document|langchain|gemini|ai )/i.test(q)) {
    const p = projects.find((x) => x.slug === "sentineldocs");
    return p ? `**SentinelDocs** — ${p.highlights.join(" ")} Stack: ${p.stack.join(", ")}.` : "SentinelDocs is an AI document-intelligence (RAG) project built with FastAPI, LangChain and Gemini.";
  }
  if (/(skillconnect|marketplace|freelanc)/.test(q)) {
    const p = projects.find((x) => x.slug === "skillconnect");
    return p ? `**SkillConnect** — ${p.highlights.join(" ")}` : "SkillConnect is a freelancing marketplace with real-time chat and Razorpay escrow payments.";
  }
  if (/(iuml|event|registration|2000|concurrent)/.test(q))
    return `The **IUML event registration platform** served **2,000+ concurrent users**, with automated personalized poster generation, an admin dashboard with Excel export, and AWS deployment via GitHub Actions CI/CD.`;
  if (/(payment|razorpay|easebuzz|gateway)/.test(q))
    return `Adhil integrated **Razorpay and Easebuzz** — payment initiation, verification and transaction-status handling — including Razorpay at Febno and SkillConnect.`;
  if (/(skill|stack|tech|django|fastapi|react|python)/.test(q))
    return `Core stack: **Python, Django/DRF, FastAPI, React/TypeScript, PostgreSQL, Redis, AWS & GCP**. Full breakdown is in the Skills section below.`;
  if (/(aws|gcp|deploy|devops|server|linux|nginx|ci\/cd)/.test(q))
    return `He deploys on **AWS (EC2, RDS, S3, ECS)** and **GCP (Cloud Run, Cloud SQL)**, administers Linux/Ubuntu production servers with NGINX, and ships via **GitHub Actions CI/CD**.`;
  if (/(education|degree|bca|college|certif|keltron)/.test(q))
    return `**BCA** from Spurthy College of Management and Science, Bangalore University (2021–2024), plus a Keltron AI certification and Febno's Full Stack certification. See the Education section.`;
  if (/(resume|cv|download)/.test(q))
    return `You can download Adhil's resume from the "Download Resume" button in the hero, or open it with the Cmd/Ctrl+K palette.`;
  if (/(project|portfolio|built|work)/.test(q))
    return `Featured projects: ${projects.map((p) => `**${p.title}** (${p.subtitle})`).join(" · ")}. Open a project's case study for architecture and details.`;
  void skillGroups;
  return `I can answer questions about Adhil's experience, projects, skills and availability. For anything else, email **${email}**.`;
}

export function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hi! I'm Adhil's AI assistant. Ask me about his experience at GEOSYS, his Django/FastAPI/React projects, skills, or availability.", id: "welcome" },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(DEFAULT_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, isOpen]);

  const send = async (rawQuestion: string) => {
    const question = rawQuestion.trim().slice(0, MAX_LEN);
    if (!question || isLoading) return;
    const userMsg: Message = { role: "user", content: question, id: uid() };
    const history = [...messages, userMsg];
    setMessages(history);
    setInput("");
    setIsLoading(true);
    setNotice(null);
    // Never send the seeded welcome message: Gemini requires conversations to
    // start with a user turn, and server-side stripping is just a backstop.
    const payload = history
      .filter((m) => m.id !== "welcome")
      .slice(-12)
      .map(({ role, content }) => ({ role, content }));
    const postChat = async () => {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payload }),
      });
      const data: { reply?: string; suggestions?: string[]; error?: string } = await res.json().catch(() => ({}));
      if (!res.ok || !data.reply) throw new Error(data.error || `HTTP ${res.status}`);
      return data;
    };
    try {
      let data;
      try {
        data = await postChat();
      } catch (firstErr) {
        // One retry absorbs transient network / cold-start failures.
        await new Promise((r) => setTimeout(r, 800));
        try {
          data = await postChat();
        } catch {
          throw firstErr;
        }
      }
      setMessages((p) => [...p, { role: "assistant", content: data.reply as string, id: uid() }]);
      if (data.suggestions?.length) setSuggestions(data.suggestions);
    } catch (err) {
      // Graceful degradation: answer locally from typed data instead of dying.
      setMessages((p) => [...p, { role: "assistant", content: offlineAnswer(question), id: uid() }]);
      const reason = err instanceof Error && err.message ? ` (${err.message})` : "";
      setNotice(`Live AI is unavailable right now — answering from Adhil's profile data offline.${reason}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); void send(input); };

  return (
    <div className="fixed bottom-5 right-5 z-[60] sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: 16, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.97 }}
            className="absolute bottom-[4.5rem] right-0 flex h-[min(540px,72vh)] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-3xl border border-border bg-popover/95 shadow-2xl backdrop-blur-xl"
            role="dialog" aria-label="Chat with Adhil's AI assistant">
            <div className="flex items-center justify-between border-b border-border bg-gradient-to-r from-primary/15 to-secondary/10 p-4">
              <div className="flex items-center gap-3">
                <span className="rounded-xl bg-gradient-to-br from-primary to-secondary p-2 text-white"><Sparkles className="h-4 w-4" aria-hidden /></span>
                <div>
                  <h3 className="text-sm font-bold">Ask Adhil's AI</h3>
                  <p className="flex items-center gap-1.5 text-[11px] text-emerald-500"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden /> Online — grounded in Adhil's profile</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} aria-label="Close chat" className="rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"><X className="h-5 w-5" aria-hidden /></button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm" aria-live="polite">
              {messages.map((m) => (
                <div key={m.id} className={`flex gap-2.5 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                  <span className="mt-0.5 shrink-0 rounded-full border border-border bg-muted p-1.5" aria-hidden>{m.role === "assistant" ? <Bot className="h-3.5 w-3.5" /> : <User className="h-3.5 w-3.5" />}</span>
                  <div className={`prose-chat max-w-[82%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${m.role === "assistant" ? "rounded-tl-md border border-border bg-muted/50 text-foreground/90" : "rounded-tr-md bg-gradient-to-r from-primary to-secondary text-white"}`}
                    dangerouslySetInnerHTML={{ __html: marked.parse(m.content) }} />
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-2.5" aria-label="Assistant is typing">
                  <span className="rounded-full border border-border bg-muted p-1.5" aria-hidden><Bot className="h-3.5 w-3.5" /></span>
                  <span className="flex items-center gap-1 rounded-2xl rounded-tl-md border border-border bg-muted/50 px-3.5 py-3"><span className="typing-dot h-1.5 w-1.5 rounded-full bg-muted-foreground" /><span className="typing-dot h-1.5 w-1.5 rounded-full bg-muted-foreground" /><span className="typing-dot h-1.5 w-1.5 rounded-full bg-muted-foreground" /></span>
                </div>
              )}
              {suggestions.length > 0 && !isLoading && (
                <div className="flex flex-wrap gap-1.5 pl-9" aria-label="Suggested questions">
                  {suggestions.map((s) => (
                    <button key={s} onClick={() => void send(s)} className="rounded-full border border-border bg-background/60 px-2.5 py-1 text-[11px] text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground">{s}</button>
                  ))}
                </div>
              )}
              {notice && <p className="rounded-xl border border-border bg-muted/50 px-3 py-2 text-[11px] text-muted-foreground" role="status">{notice}</p>}
              <div ref={endRef} />
            </div>

            <form onSubmit={handleSubmit} className="border-t border-border p-3">
              <div className="flex gap-2">
                <label htmlFor="ai-input" className="sr-only">Ask about Adhil</label>
                <input id="ai-input" type="text" value={input} onChange={(e) => setInput(e.target.value)} maxLength={MAX_LEN}
                  placeholder="Ask about Adhil…" disabled={isLoading} autoComplete="off"
                  className="w-full rounded-full border border-input bg-background/70 px-4 py-2.5 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none disabled:opacity-60" />
                <button type="submit" disabled={isLoading || !input.trim()} aria-label="Send message"
                  className="shrink-0 rounded-full bg-gradient-to-r from-primary to-secondary p-2.5 text-white shadow-lg shadow-primary/25 hover:opacity-90 disabled:opacity-50">
                  <Send className="h-4 w-4" aria-hidden />
                </button>
              </div>
              <p className="mt-2 px-1 text-[10px] text-muted-foreground">Answers from Adhil's verified profile via a rate-limited serverless API. Key never leaves the server.</p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      <button onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"} aria-expanded={isOpen}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary text-white shadow-xl shadow-primary/35 transition-transform hover:scale-105">
        {isOpen ? <X className="h-6 w-6" aria-hidden /> : <Bot className="h-6 w-6" aria-hidden />}
        <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5" aria-hidden>
          <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
          <span className="relative h-3.5 w-3.5 rounded-full border-2 border-background bg-emerald-400" />
        </span>
      </button>
    </div>
  );
}
