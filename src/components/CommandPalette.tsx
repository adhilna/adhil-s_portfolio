import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUp, CornerDownLeft, Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { profile } from "@/data/profile";

const sections = [
  { label: "Hero", href: "#top" }, { label: "About", href: "#about" }, { label: "Impact stats", href: "#impact" },
  { label: "Experience", href: "#experience" }, { label: "Projects", href: "#projects" }, { label: "Skills", href: "#skills" },
  { label: "Education & Certifications", href: "#education" }, { label: "Contact", href: "#contact" },
];

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const filtered = sections.filter((s) => s.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => { setIndex(0); }, [query]);

  const go = (href: string) => { onClose(); document.querySelector(href)?.scrollIntoView({ behavior: "smooth" }); };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setIndex((i) => Math.min(i + 1, filtered.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setIndex((i) => Math.max(i - 1, 0)); }
    if (e.key === "Enter" && filtered[index]) go(filtered[index].href);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="Quick navigation">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
          <motion.div initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 12, opacity: 0 }} className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-popover shadow-2xl">
            <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={onKeyDown} placeholder="Jump to a section…" aria-label="Search sections"
              className="w-full bg-transparent px-5 py-4 text-base outline-none border-b border-border placeholder:text-muted-foreground" />
            <ul className="max-h-72 overflow-y-auto p-2" role="listbox">
              {filtered.map((s, i) => (
                <li key={s.href}>
                  <button onClick={() => go(s.href)} onMouseEnter={() => setIndex(i)} className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm ${i === index ? "bg-primary/15 text-foreground" : "text-muted-foreground"}`} role="option" aria-selected={i === index}>
                    {s.label} {i === index && <CornerDownLeft className="h-4 w-4" aria-hidden />}
                  </button>
                </li>
              ))}
              {filtered.length === 0 && <li className="px-3 py-4 text-sm text-muted-foreground">No section matches “{query}”.</li>}
            </ul>
            <div className="flex flex-wrap items-center gap-4 border-t border-border px-5 py-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1"><ArrowUp className="h-3 w-3" aria-hidden /><ArrowDown className="h-3 w-3" aria-hidden /> navigate</span>
              <span>↵ go · esc close</span>
              <span className="ml-auto flex gap-3">
                <a className="inline-flex items-center gap-1 hover:text-foreground" href={profile.githubUrl} target="_blank" rel="noreferrer"><GithubIcon className="h-3.5 w-3.5" />GitHub</a>
                <a className="inline-flex items-center gap-1 hover:text-foreground" href={profile.linkedinUrl} target="_blank" rel="noreferrer"><LinkedinIcon className="h-3.5 w-3.5" />LinkedIn</a>
                <a className="inline-flex items-center gap-1 hover:text-foreground" href={`mailto:${profile.email}`}><Mail className="h-3.5 w-3.5" aria-hidden />Email</a>
                <a className="inline-flex items-center gap-1 hover:text-foreground" href={profile.resumeUrl} download="Adhil_NA_Resume.pdf"><Download className="h-3.5 w-3.5" aria-hidden />Resume</a>
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
