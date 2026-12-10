import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Download, Eye, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { profile, marqueeItems } from "@/data/profile";

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  });
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-16 sm:pt-44" aria-label="Introduction">
      <div className="absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
        <motion.div animate={reduce ? undefined : { x: [0, 40, 0], y: [0, -20, 0] }} transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }} className="absolute -top-32 left-[8%] h-96 w-96 rounded-full bg-primary/25 blur-[110px]" />
        <motion.div animate={reduce ? undefined : { x: [0, -30, 0], y: [0, 25, 0] }} transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }} className="absolute top-24 right-[4%] h-96 w-96 rounded-full bg-secondary/20 blur-[110px]" />
      </div>

      <div className="container">
        <motion.p {...fade(0)} className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-sm text-muted-foreground">
          <span className="relative flex h-2.5 w-2.5" aria-hidden>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </span>
          Open to work
          <span className="text-border" aria-hidden>|</span>
          <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" aria-hidden />{profile.location} · working in Trivandrum</span>
        </motion.p>

        <motion.h1 {...fade(0.1)} className="font-display mt-7 max-w-4xl text-[2.6rem] leading-[1.05] font-bold tracking-tight sm:text-6xl lg:text-7xl">
          I build and ship <span className="text-gradient">production-grade SaaS</span> products, from API to deployment.
        </motion.h1>

        <motion.p {...fade(0.2)} className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{profile.subline}</motion.p>
        <motion.p {...fade(0.25)} className="mt-4 font-mono text-sm text-primary">{profile.tagline}</motion.p>

        <motion.div {...fade(0.3)} className="mt-9 flex flex-wrap items-center gap-3">
          <a href="#projects" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-3 font-semibold text-white shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5">
            View Projects <ArrowDown className="h-4 w-4" aria-hidden />
          </a>
          <a href={profile.resumeUrl} download="Adhil_NA_Resume.pdf" className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/70 px-6 py-3 font-semibold hover:border-primary/50 transition-colors">
            <Download className="h-4 w-4" aria-hidden /> Download Resume
          </a>
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm text-muted-foreground hover:text-foreground">
            <Eye className="h-4 w-4" aria-hidden /> Preview in new tab
          </a>
        </motion.div>

        <motion.div {...fade(0.4)} className="mt-8 flex items-center gap-3">
          {[
            { href: profile.githubUrl, label: "GitHub profile", Icon: GithubIcon },
            { href: profile.linkedinUrl, label: "LinkedIn profile", Icon: LinkedinIcon },
            { href: `mailto:${profile.email}`, label: `Email ${profile.email}`, Icon: Mail },
          ].map(({ href, label, Icon }) => (
            <a key={label} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} aria-label={label}
              className="rounded-full border border-border bg-card/70 p-3 text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-foreground">
              <Icon className="h-5 w-5" aria-hidden />
            </a>
          ))}
          <span className="font-mono text-xs text-muted-foreground">{profile.email}</span>
        </motion.div>
      </div>

      <div className="mt-16 border-y border-border/70 py-4 overflow-hidden" aria-hidden>
        <div className="marquee-track flex w-max gap-10 pr-10">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-10 font-mono text-sm uppercase tracking-widest text-muted-foreground">
              {item} <span className="text-primary">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
