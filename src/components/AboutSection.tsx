import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Blocks, Code2, Server, ShieldCheck, CreditCard, Gauge, Users } from "lucide-react";
import { profile, stats } from "@/data/profile";
import { Reveal, SectionHeading, spotlight } from "./Reveal";

const dayIcons = [Blocks, ShieldCheck, CreditCard, Gauge, Server, Users];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setValue(target); return; }
    const start = performance.now(); const dur = 1400;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);
  return <span ref={ref}>{value.toLocaleString()}{suffix}</span>;
}

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-24" aria-labelledby="about-heading">
      <div className="container">
        <SectionHeading eyebrow="// about" title="Owns it end to end." id="about-heading" />

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          <Reveal className="min-w-0 lg:col-span-2">
            <article onMouseMove={spotlight} className="glass-card h-full rounded-3xl p-7 sm:p-8">
              <h3 className="font-display text-xl font-semibold">Professional summary</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{profile.summary}</p>
            </article>
          </Reveal>

          <Reveal delay={0.1} className="min-w-0">
            <div className="glass-card h-full rounded-3xl overflow-hidden" aria-label="Terminal-style about snippet">
              <div className="flex items-center gap-2 border-b border-border/70 px-4 py-3" aria-hidden>
                <span className="h-3 w-3 rounded-full bg-red-500/80" /><span className="h-3 w-3 rounded-full bg-amber-400/80" /><span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                <span className="ml-2 font-mono text-xs text-muted-foreground">adhil@production:~</span>
              </div>
              <pre className="whitespace-pre-wrap break-words p-5 font-mono text-[12px] leading-relaxed sm:text-[13px]">
                <code>
                  <span className="text-primary">$</span> whoami{"\n"}
                  <span className="text-foreground">Python Full Stack Developer</span>{"\n"}
                  <span className="text-primary">$</span> cat stack.txt{"\n"}
                  <span className="text-muted-foreground">django · fastapi · react · aws · gcp</span>{"\n"}
                  <span className="text-primary">$</span> ./current_role --company GEOSYS{"\n"}
                  <span className="text-muted-foreground">multi-tenant SaaS, end to end</span>{"\n"}
                  <span className="text-primary">$</span> status <span className="text-emerald-400">● open_to_work</span>
                </code>
              </pre>
            </div>
          </Reveal>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {profile.dayToDay.map((item, i) => {
            const Icon = dayIcons[i] ?? Code2;
            return (
              <Reveal key={item.title} delay={i * 0.06}>
                <article onMouseMove={spotlight} className="glass-card h-full rounded-3xl p-6 transition-transform hover:-translate-y-1">
                  <Icon className="h-6 w-6 text-primary" aria-hidden />
                  <h3 className="font-display mt-4 font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div id="impact" className="mt-14 scroll-mt-28" aria-label="Impact stats">
          <Reveal><h3 className="font-display text-2xl font-bold">Impact in verified numbers</h3></Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.07}>
                <div onMouseMove={spotlight} className="glass-card h-full rounded-3xl p-6 text-center">
                  <p className="font-display text-4xl font-bold text-gradient">
                    {s.value !== null ? <CountUp target={s.value} suffix={s.suffix} /> : "AWS + GCP"}
                  </p>
                  <p className="mt-2 text-sm font-semibold">{s.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{s.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
