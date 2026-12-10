import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ExternalLink, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { projects, type Project } from "@/data/projects";
import { Reveal, SectionHeading, spotlight } from "./Reveal";

function ProjectVisual({ project }: { project: Project }) {
  if (project.coverImage) {
    return (
      <div className="relative h-52 overflow-hidden">
        <img src={project.coverImage} alt={`${project.title} — ${project.subtitle} screenshot`} loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" aria-hidden />
        <span className="absolute bottom-3 right-3 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-white/85 backdrop-blur">Screenshot</span>
      </div>
    );
  }
  return <ArchitectureVisual project={project} />;
}

function ArchitectureVisual({ project }: { project: Project }) {
  return (
    <div className={`bg-gradient-to-br ${project.accent} p-5`} role="img" aria-label={`Architecture diagram for ${project.title}: ${project.architecture.map((a) => a.label).join(", ")}`}>
      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/60">Architecture · TODO: replace with real screenshot</p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {project.architecture.map((node, i) => (
          <span key={node.label} className="flex items-center gap-2">
            <span className="rounded-xl border border-white/20 bg-black/35 px-3 py-2 backdrop-blur">
              <span className="block text-xs font-semibold text-white">{node.label}</span>
              <span className="block text-[10px] text-white/70">{node.sub}</span>
            </span>
            {i < project.architecture.length - 1 && <ArrowRight className="h-4 w-4 shrink-0 text-white/70" aria-hidden />}
          </span>
        ))}
      </div>
    </div>
  );
}

function CaseStudyModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);
  const rows: [string, string][] = [
    ["Problem", project.caseStudy.problem], ["Architecture", project.caseStudy.architecture],
    ["My role", project.caseStudy.role], ["Key challenges", project.caseStudy.challenges], ["Tech used", project.caseStudy.tech],
  ];
  return (
    <motion.div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label={`Case study: ${project.title}`}>
      <div className="absolute inset-0 bg-black/65 backdrop-blur-sm" onClick={onClose} />
      <motion.div initial={{ y: 32, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 32, opacity: 0 }} className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-border bg-popover shadow-2xl">
        <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-border bg-popover/90 p-6 backdrop-blur">
          <div>
            <h3 className="font-display text-2xl font-bold">{project.title}</h3>
            <p className="text-sm text-muted-foreground">{project.subtitle}</p>
          </div>
          <button onClick={onClose} aria-label="Close case study" className="rounded-full border border-border p-2 hover:bg-muted"><X className="h-5 w-5" aria-hidden /></button>
        </div>
        <div className="p-6">
          <ProjectVisual project={project} />
          {project.coverImage && <div className="mt-4"><ArchitectureVisual project={project} /></div>}
          <dl className="mt-6 space-y-5">
            {rows.map(([k, v]) => (
              <div key={k}><dt className="font-mono text-xs uppercase tracking-widest text-primary">{k}</dt><dd className="mt-1.5 leading-relaxed text-muted-foreground">{v}</dd></div>
            ))}
          </dl>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold hover:border-primary/50"><GithubIcon className="h-4 w-4" /> View code</a>
            {project.liveUrl
              ? <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-4 py-2.5 text-sm font-semibold text-white"><ExternalLink className="h-4 w-4" aria-hidden /> Live demo</a>
              : <span className="inline-flex items-center rounded-xl border border-dashed border-border px-4 py-2.5 text-sm text-muted-foreground">Demo offline: see code and case study</span>}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null);
  return (
    <section id="projects" className="scroll-mt-24 py-20 sm:py-24" aria-labelledby="projects-heading">
      <div className="container">
        <SectionHeading eyebrow="// projects" title="Featured work." id="projects-heading" />
        <Reveal delay={0.05}><p className="mt-4 max-w-2xl text-muted-foreground">Live demos are currently offline — open a case study for the architecture, my role and the challenges instead of chasing broken links.</p></Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.08}>
              <article onMouseMove={spotlight} className="glass-card group h-full rounded-3xl transition-transform hover:-translate-y-1">
                <ProjectVisual project={p} />
                <div className="p-6 sm:p-7">
                  <h3 className="font-display text-2xl font-bold">{p.title}</h3>
                  <p className="mt-0.5 text-sm text-primary">{p.subtitle}</p>
                  <ul className="mt-4 space-y-2">
                    {p.highlights.map((h) => (
                      <li key={h.slice(0, 36)} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                        <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-primary to-secondary" aria-hidden />{h}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${p.title} tech stack`}>
                    {p.stack.map((t) => <li key={t} className="rounded-full border border-border bg-muted/50 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">{t}</li>)}
                  </ul>
                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-border/70 pt-5">
                    <button onClick={() => setSelected(p)} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 hover:opacity-90">
                      Case study <ArrowRight className="h-4 w-4" aria-hidden />
                    </button>
                    <a href={p.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold hover:border-primary/50"><GithubIcon className="h-4 w-4" /> Code</a>
                    {p.liveUrl
                      ? <a href={p.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold hover:border-primary/50"><ExternalLink className="h-4 w-4" aria-hidden /> Live</a>
                      : <span className="text-xs italic text-muted-foreground">Demo offline: see code and case study</span>}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
      <AnimatePresence>{selected && <CaseStudyModal project={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </section>
  );
}
