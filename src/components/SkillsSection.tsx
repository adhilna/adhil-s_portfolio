import { Brain, Cloud, CreditCard, Database, Languages, LayoutGrid, Server, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";
import { certifications, education, skillGroups } from "@/data/skills";
import { Reveal, SectionHeading, spotlight } from "./Reveal";

const icons: Record<string, LucideIcon> = { server: Server, layout: LayoutGrid, database: Database, creditCard: CreditCard, cloud: Cloud, shield: ShieldCheck, brain: Brain, sparkles: Sparkles, languages: Languages };

export function SkillsSection() {
  return (
    <>
      <section id="skills" className="scroll-mt-24 py-20 sm:py-24" aria-labelledby="skills-heading">
        <div className="container">
          <SectionHeading eyebrow="// skills" title="Tech stack, grouped." id="skills-heading" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((g, i) => {
              const Icon = icons[g.icon] ?? Server;
              return (
                <Reveal key={g.title} delay={(i % 3) * 0.07} className={g.span ? "sm:col-span-2 lg:col-span-1" : undefined}>
                  <article onMouseMove={spotlight} className="glass-card h-full rounded-3xl p-6 transition-transform hover:-translate-y-1">
                    <div className="flex items-center gap-3">
                      <span className="rounded-xl bg-gradient-to-br from-primary/25 to-secondary/20 p-2.5 text-primary"><Icon className="h-5 w-5" aria-hidden /></span>
                      <h3 className="font-display font-semibold">{g.title}</h3>
                    </div>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {g.items.map((item) => (
                        <li key={item} className="rounded-full border border-border bg-muted/50 px-3 py-1.5 text-xs text-foreground/85 transition-colors hover:border-primary/50 hover:text-foreground">{item}</li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="education" className="scroll-mt-24 py-20 sm:py-24" aria-labelledby="education-heading">
        <div className="container">
          <SectionHeading eyebrow="// education" title="Education & certifications." id="education-heading" />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <Reveal>
              <article onMouseMove={spotlight} className="glass-card h-full rounded-3xl p-7">
                <h3 className="font-display text-lg font-bold">Education</h3>
                <ul className="mt-5 space-y-5">
                  {education.map((e) => (
                    <li key={e.title} className="border-l-2 border-primary/50 pl-4">
                      <p className="font-semibold">{e.title}</p>
                      <p className="text-sm text-muted-foreground">{e.org}</p>
                      {e.period && <p className="mt-1 font-mono text-xs text-primary">{e.period}</p>}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <article onMouseMove={spotlight} className="glass-card h-full rounded-3xl p-7">
                <h3 className="font-display text-lg font-bold">Certifications</h3>
                <ul className="mt-5 space-y-5">
                  {certifications.map((c) => (
                    <li key={c.title} className="border-l-2 border-secondary/60 pl-4">
                      <p className="font-semibold">{c.title}</p>
                      <p className="text-sm text-muted-foreground">{c.detail}</p>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
