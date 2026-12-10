import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "@/data/experience";
import { Reveal, SectionHeading, spotlight } from "./Reveal";

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24 py-20 sm:py-24" aria-labelledby="experience-heading">
      <div className="container">
        <SectionHeading eyebrow="// experience" title="Where I've worked." id="experience-heading" />
        <div className="relative mt-12 ml-2 sm:ml-6">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-border" aria-hidden />
          <div className="space-y-10">
            {experience.map((role, i) => (
              <Reveal key={role.title + role.company} delay={i * 0.05}>
                <div className="relative pl-10 sm:pl-14">
                  <motion.span initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 300, damping: 18 }}
                    className="absolute -left-[13px] top-7 flex h-7 w-7 items-center justify-center rounded-full border border-primary/50 bg-background text-primary" aria-hidden>
                    <Briefcase className="h-3.5 w-3.5" />
                  </motion.span>
                  <article onMouseMove={spotlight} className="glass-card rounded-3xl p-6 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl font-bold sm:text-2xl">{role.title}</h3>
                        <p className="mt-1 text-primary font-medium">{role.company} — {role.location}</p>
                      </div>
                      <span className="rounded-full border border-border bg-muted/60 px-3 py-1 font-mono text-xs text-muted-foreground">{role.period}</span>
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {role.bullets.map((b) => (
                        <li key={b.slice(0, 40)} className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
                          <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-primary to-secondary" aria-hidden />{b}
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
