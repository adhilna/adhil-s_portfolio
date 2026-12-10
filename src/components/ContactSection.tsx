import { useState } from "react";
import { CheckCircle2, EyeOff, Loader2, Mail, MapPin, Phone, Send, Sparkles } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { profile } from "@/data/profile";
import { Reveal, SectionHeading, spotlight } from "./Reveal";

type Status = { kind: "idle" | "sending" | "success" | "error" | "polishing"; message?: string };

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [showPhone, setShowPhone] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (name.trim().length < 2) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Please enter a valid email address.";
    if (message.trim().length < 10) e.message = "Please write at least 10 characters.";
    if (message.length > 2000) e.message = "Please keep it under 2,000 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const polish = async () => {
    if (!message.trim()) { setErrors((p) => ({ ...p, message: "Write a draft first, then polish." })); return; }
    setStatus({ kind: "polishing" });
    try {
      const res = await fetch("/api/refine", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message }) });
      const data = await res.json().catch(() => ({}));
      const text: string | undefined = data?.reply ?? data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!res.ok || !text) throw new Error("polish failed");
      setMessage(text.trim());
      setStatus({ kind: "idle", message: "Message polished." });
    } catch {
      setStatus({ kind: "error", message: "Couldn't polish right now — your draft is unchanged. You can still send it as-is." });
    }
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus({ kind: "sending" });
    const subject = encodeURIComponent(`Message from ${name} via portfolio`);
    const body = encodeURIComponent(`From: ${name} <${email}>\n\n${message}`);
    // mailto fallback: no backend inbox configured (TODO: add a serverless send endpoint).
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus({ kind: "success", message: "Opening your email client — just press send there. You can also reach Adhil directly at the address beside the form." });
  };

  const inputCls = "w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none";

  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-24" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHeading eyebrow="// contact" title="Let's talk." id="contact-heading" />
        <div className="mt-10 grid gap-4 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div onMouseMove={spotlight} className="glass-card h-full rounded-3xl p-7">
              <h3 className="font-display text-lg font-bold">Direct channels</h3>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-center gap-3"><Mail className="h-5 w-5 text-primary" aria-hidden /><a className="hover:text-primary" href={`mailto:${profile.email}`}>{profile.email}</a></li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary" aria-hidden />
                  {showPhone ? <a className="hover:text-primary" href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
                    : <button onClick={() => setShowPhone(true)} className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"><EyeOff className="h-4 w-4" aria-hidden /> Click to reveal phone</button>}
                </li>
                <li className="flex items-center gap-3"><MapPin className="h-5 w-5 text-primary" aria-hidden />{profile.location} · working in Trivandrum</li>
                <li className="flex items-center gap-3"><GithubIcon className="h-5 w-5 text-primary" /><a className="hover:text-primary" href={profile.githubUrl} target="_blank" rel="noreferrer">github.com/adhilna</a></li>
                <li className="flex items-center gap-3"><LinkedinIcon className="h-5 w-5 text-primary" /><a className="hover:text-primary" href={profile.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn — Adhil NA</a></li>
              </ul>
              <p className="mt-6 rounded-2xl border border-border bg-muted/40 p-4 text-sm leading-relaxed text-muted-foreground">
                <span className="relative mr-2 inline-flex h-2.5 w-2.5" aria-hidden><span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" /><span className="relative h-2.5 w-2.5 rounded-full bg-emerald-400" /></span>
                Actively changing jobs — Python Full Stack roles with Django, FastAPI and React.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-3">
            <form onSubmit={handleSubmit} noValidate onMouseMove={spotlight} className="glass-card h-full rounded-3xl p-7" aria-label="Contact form">
              <h3 className="font-display text-lg font-bold">Send a message</h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="mb-1.5 block text-sm font-medium">Name</label>
                  <input id="c-name" className={inputCls} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" autoComplete="name" aria-invalid={!!errors.name} />
                  {errors.name && <p className="mt-1 text-xs text-destructive" role="alert">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="c-email" className="mb-1.5 block text-sm font-medium">Email</label>
                  <input id="c-email" type="email" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" autoComplete="email" aria-invalid={!!errors.email} />
                  {errors.email && <p className="mt-1 text-xs text-destructive" role="alert">{errors.email}</p>}
                </div>
              </div>
              <div className="relative mt-4">
                <label htmlFor="c-message" className="mb-1.5 block text-sm font-medium">Message</label>
                <textarea id="c-message" rows={5} maxLength={2000} className={inputCls} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Hi Adhil, I saw your work on…" aria-invalid={!!errors.message} />
                <button type="button" onClick={polish} disabled={status.kind === "polishing"} className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-primary/40 bg-primary/15 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/25 disabled:opacity-50">
                  {status.kind === "polishing" ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : <Sparkles className="h-3.5 w-3.5" aria-hidden />}
                  {status.kind === "polishing" ? "Polishing…" : "Polish with AI"}
                </button>
                {errors.message && <p className="mt-1 text-xs text-destructive" role="alert">{errors.message}</p>}
              </div>
              {status.message && (
                <p role="status" className={`mt-4 flex items-start gap-2 rounded-xl border p-3.5 text-sm ${status.kind === "success" ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-500" : status.kind === "error" ? "border-destructive/40 bg-destructive/10 text-destructive" : "border-border bg-muted/50 text-muted-foreground"}`}>
                  {status.kind === "success" && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />}{status.message}
                </p>
              )}
              <div className="mt-6 flex justify-end">
                <button type="submit" disabled={status.kind === "sending"} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-3 font-semibold text-white shadow-lg shadow-primary/25 hover:opacity-90 disabled:opacity-60">
                  {status.kind === "sending" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />} Send message
                </button>
              </div>
              <p className="mt-3 text-right text-xs text-muted-foreground">Opens your email client addressed to {profile.email}.</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border/70 py-10">
      <div className="container flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
        <p><span className="font-display font-bold text-foreground">adhil<span className="text-gradient">.na</span></span> — © {new Date().getFullYear()} Adhil NA</p>
        <p className="font-mono text-xs">Django · FastAPI · React · AWS · GCP</p>
        <div className="flex gap-4">
          <a className="hover:text-foreground" href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon className="h-5 w-5" /></a>
          <a className="hover:text-foreground" href={profile.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon className="h-5 w-5" /></a>
          <a className="hover:text-foreground" href={`mailto:${profile.email}`} aria-label="Email"><Mail className="h-5 w-5" aria-hidden /></a>
        </div>
      </div>
    </footer>
  );
}
