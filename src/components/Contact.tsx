import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Download, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { FaCode, FaGithub, FaLinkedin } from "react-icons/fa";
import { personalInfo } from "../data";
import { Reveal } from "./Reveal";

export const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  const socials = [
    { icon: FaGithub, label: "GitHub", href: `https://${personalInfo.github}`, handle: "jaysantoki123" },
    { icon: FaLinkedin, label: "LinkedIn", href: `https://${personalInfo.linkedin}`, handle: "in/jaysantoki" },
    { icon: FaCode, label: "LeetCode", href: `https://${personalInfo.leetcode}`, handle: "santoki_jay" },
  ];

  return (
    <section id="contact" className="relative scroll-mt-24 px-4 pb-28 pt-16 sm:px-6 sm:pb-10 sm:pt-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="glass rounded-[34px] p-2">
            <div className="glass-dark relative overflow-hidden rounded-[27px] px-5 py-9 text-paper sm:px-8 sm:py-11 lg:px-10">
              <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-lime/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-blush/10 blur-3xl" />

              <div className="relative mb-8 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-paper/50">
                  <span className="pulse-dot h-2 w-2 rounded-full bg-lime" />
                  06 / contact — open for work
                </div>
                <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-paper/40">
                  <MapPin className="h-3.5 w-3.5" /> Rajkot, Gujarat, IN
                </span>
              </div>

              <div className="relative grid gap-9 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
                <div>
                  <h2 className="font-display text-[14.5vw] font-extrabold leading-[0.82] tracking-[-0.05em] sm:text-[76px] lg:text-[82px]">
                    LET'S BUILD
                    <br />
                    <span className="text-lime">SOMETHING</span>
                    <br />
                    <span className="text-paper/90">USEFUL.</span>
                  </h2>
                  <p className="mt-5 max-w-md text-[13.5px] leading-relaxed text-paper/60">
                    Have a product to build, an API to untangle, or a role that needs someone
                    who learns fast? My inbox is open — and I reply like a human.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5">
                    <a
                      href={`mailto:${personalInfo.email}`}
                      data-cursor="email"
                      className="brut-lime press inline-flex items-center gap-2 rounded-full bg-lime px-5 py-3 font-mono text-[10px] uppercase tracking-[0.12em] text-ink"
                    >
                      start a conversation
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <a
                      href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
                      data-cursor="call"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.1em] text-paper backdrop-blur-xl transition-colors hover:bg-white/20"
                    >
                      <Phone className="h-3.5 w-3.5 text-lime" aria-hidden="true" /> call me
                    </a>
                    <a
                      href="/resume.pdf"
                      download="Jay_Santoki_Resume.pdf"
                      data-cursor="resume"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.1em] text-paper backdrop-blur-xl transition-colors hover:bg-white/20"
                    >
                      <Download className="h-3.5 w-3.5 text-lime" aria-hidden="true" /> download resume
                    </a>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="rounded-2xl border border-white/80 bg-paper/90 p-4 text-ink backdrop-blur-2xl">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/50">
                        preferred channel
                      </span>
                      <Mail className="h-3.5 w-3.5 text-ink/40" />
                    </div>
                    <p className="mt-2 break-all font-display text-lg font-bold leading-tight tracking-tight sm:text-xl">
                      {personalInfo.email}
                    </p>
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        onClick={copyEmail}
                        className="brut-sm press inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-lime px-3 py-2 font-mono text-[9px] uppercase tracking-[0.1em] text-ink"
                      >
                        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        {copied ? "copied" : "copy email"}
                      </button>
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="brut-sm press inline-flex items-center justify-center gap-2 rounded-lg bg-white px-3 py-2 font-mono text-[9px] uppercase tracking-[0.1em]"
                      >
                        write
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {socials.map(({ icon: Icon, label, href, handle }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="group rounded-xl border border-white/12 bg-white/5 p-3 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-lime/50 hover:bg-white/10"
                      >
                        <Icon className="h-4 w-4 text-paper/70 transition-colors group-hover:text-lime" />
                        <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.08em] text-paper/80">
                          {label}
                        </p>
                        <p className="mt-0.5 truncate font-mono text-[8px] tracking-tight text-paper/35">
                          {handle}
                        </p>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-paper/40">
                  <Sparkles className="h-3.5 w-3.5 text-lime" /> glass on the surface, grit underneath
                </span>
                <a href="#top" className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-paper/45 transition-colors hover:text-lime">
                  back to top <ArrowUp className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <footer className="mt-8 pb-8">
          <div className="flex flex-col gap-6 border-t border-ink/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="brut-sm grid h-10 w-10 place-items-center rounded-[11px] bg-ink font-display text-[16px] font-extrabold text-lime">
                JS
              </span>
              <div>
                <p className="font-display text-[15px] font-bold leading-none tracking-tight">
                  Jay Santoki
                </p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/45">
                  full-stack developer · {new Date().getFullYear()}
                </p>
              </div>
            </div>

            <nav className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/50">
              <a href="#toolkit" className="hover:text-ink">Toolkit</a>
              <a href="#experience" className="hover:text-ink">Experience</a>
              <a href="#work" className="hover:text-ink">Work</a>
              <a href="#education" className="hover:text-ink">Education</a>
              <a href={`https://${personalInfo.github}`} target="_blank" rel="noreferrer" className="hover:text-ink">GitHub</a>
            </nav>

            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink/35">
              designed & built by jay
            </p>
          </div>
          <div className="mt-8 select-none overflow-hidden" aria-hidden="true">
            <p className="outline-type -mb-[1.5vw] whitespace-nowrap font-display text-[15.5vw] font-extrabold leading-[0.8] tracking-[-0.055em]">
              JAY SANTOKI
            </p>
          </div>
          <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.16em] text-ink/30">
            thanks for scrolling — now say hello
          </p>
        </footer>
      </div>
    </section>
  );
};
