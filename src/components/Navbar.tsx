import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Download, Menu, Moon, Sun, X, Command } from "lucide-react";
import { profile } from "@/data/profile";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [dark, setDark] = useState(true);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const isDark = saved ? saved === "dark" : true;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="glass border-b border-border/60">
        <nav aria-label="Primary" className="container flex items-center justify-between h-16">
          <a href="#top" className="font-display font-bold text-lg tracking-tight" aria-label="Adhil NA — home">
            adhil<span className="text-gradient">.na</span><span className="text-muted-foreground font-mono text-sm"> /portfolio</span>
          </a>
          <ul className="hidden lg:flex items-center gap-7 text-sm text-muted-foreground">
            {links.map((l) => (
              <li key={l.href}><a className="hover:text-foreground transition-colors" href={l.href}>{l.label}</a></li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <button onClick={onOpenPalette} className="hidden md:inline-flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors" aria-label="Open command palette">
              <Command className="h-3.5 w-3.5" aria-hidden /> Jump to… <kbd className="font-mono rounded border border-border px-1">⌘K</kbd>
            </button>
            <button onClick={toggleTheme} className="p-2 rounded-lg border border-border bg-muted/50 hover:text-primary transition-colors" aria-label={`Switch to ${dark ? "light" : "dark"} mode`}>
              {dark ? <Sun className="h-4 w-4" aria-hidden /> : <Moon className="h-4 w-4" aria-hidden />}
            </button>
            <a href={profile.resumeUrl} download="Adhil_NA_Resume.pdf" className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-secondary px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-primary/25 hover:opacity-90 transition-opacity">
              <Download className="h-4 w-4" aria-hidden /> Resume
            </a>
            <button className="lg:hidden p-2 rounded-lg border border-border" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
              {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
            </button>
          </div>
        </nav>
        {open && (
          <ul className="lg:hidden container pb-4 flex flex-col gap-1 text-sm">
            {links.map((l) => (
              <li key={l.href}><a onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-muted" href={l.href}>{l.label}</a></li>
            ))}
            <li><a className="block rounded-lg px-3 py-2 hover:bg-muted" href={profile.resumeUrl} download="Adhil_NA_Resume.pdf">Download Resume</a></li>
          </ul>
        )}
      </div>
      <motion.div style={{ scaleX: progress }} className="h-[2px] origin-left bg-gradient-to-r from-primary to-secondary" aria-hidden />
    </header>
  );
}
