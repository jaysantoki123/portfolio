import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personalInfo } from "../data";

const links = [
  { label: "Index", href: "#top" },
  { label: "Toolkit", href: "#toolkit" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export const Nav = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX: progress }}
        className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left bg-ink"
      />

      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
        <div
          className={`glass mx-auto flex max-w-6xl items-center justify-between rounded-[20px] transition-all duration-300 ${
            scrolled ? "px-3 py-2 sm:px-4" : "px-3 py-2.5 sm:px-5 sm:py-3"
          }`}
        >
          <a href="#top" className="group flex items-center gap-3">
            <span className="brut-sm grid h-10 w-10 place-items-center rounded-[11px] bg-ink font-display text-[17px] font-extrabold text-lime transition-transform duration-300 group-hover:-rotate-6">
              JS
            </span>
            <span className="hidden leading-none sm:block">
              <span className="block font-display text-[15px] font-bold tracking-tight">
                Jay Santoki
              </span>
              <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.18em] text-ink/50">
                full-stack developer
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative rounded-full px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink/70 transition-colors hover:text-ink"
              >
                {link.label}
                <span className="absolute inset-x-3 bottom-1.5 h-[2px] origin-left scale-x-0 bg-ink transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-2 rounded-full border border-ink/15 bg-white/60 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/70 lg:flex">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-ink" />
              open to work
            </span>
            <a
              href={`mailto:${personalInfo.email}`}
              className="brut-sm press group hidden items-center gap-2 rounded-full bg-ink px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-paper sm:flex"
            >
              hire me
              <ArrowUpRight className="h-3.5 w-3.5 text-lime transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="brut-sm grid h-10 w-10 place-items-center rounded-[11px] bg-lime text-ink md:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="glass mx-auto mt-2 max-w-6xl overflow-hidden rounded-[20px] p-2 md:hidden"
            >
              {links.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-[14px] px-4 py-3.5 font-display text-lg font-semibold text-ink transition-colors hover:bg-white/70"
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-ink/40">0{i + 1}</span>
                    {link.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink/50" />
                </a>
              ))}
              <div className="mt-1 flex items-center justify-between gap-2 rounded-[14px] bg-ink px-4 py-3.5">
                <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-paper">
                  <Mail className="h-4 w-4 text-lime" /> say hello
                </a>
                <div className="flex items-center gap-3 text-paper">
                  <a href={`https://${personalInfo.github}`} target="_blank" rel="noreferrer" aria-label="GitHub">
                    <FaGithub className="h-4 w-4" />
                  </a>
                  <a href={`https://${personalInfo.linkedin}`} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                    <FaLinkedin className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
