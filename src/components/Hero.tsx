import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Check, Copy, MapPin, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedin, FaCode } from "react-icons/fa";
import { personalInfo } from "../data";

const ease = [0.16, 1, 0.3, 1] as const;

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.9, delay: delay + 0.15, ease },
});

const BROWSER_SCREENS = [
  {
    webp: "/images/akshartech-home.webp",
    fallback: "/images/akshartech-home.png",
    alt: "Home page of the AksharTech Industries website",
  },
  {
    webp: "/images/akshartech-product.webp",
    fallback: "/images/akshartech-product.png",
    alt: "Product range page of the AksharTech Industries website",
  },
] as const;

export const Hero = () => {
  const [copied, setCopied] = useState(false);
  const [ready, setReady] = useState(false);
  const [activeScreen, setActiveScreen] = useState(0);
  const [isTouch, setIsTouch] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const portraitParallaxRef = useRef<HTMLDivElement>(null);
  const browserParallaxRef = useRef<HTMLDivElement>(null);

  // Detect touch devices and prefers-reduced-motion
  useEffect(() => {
    const touchMq = window.matchMedia("(pointer: coarse)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setIsTouch(touchMq.matches);
      setReducedMotion(motionMq.matches);
    };

    update();
    touchMq.addEventListener("change", update);
    motionMq.addEventListener("change", update);
    return () => {
      touchMq.removeEventListener("change", update);
      motionMq.removeEventListener("change", update);
    };
  }, []);

  // Trigger the one-time hero entrance sequence once the preloader unlocks scrolling
  useEffect(() => {
    if (document.body.style.overflow !== "hidden") {
      setReady(true);
      return;
    }

    const observer = new MutationObserver(() => {
      if (document.body.style.overflow !== "hidden") {
        setReady(true);
        observer.disconnect();
      }
    });

    observer.observe(document.body, { attributes: true, attributeFilter: ["style"] });
    return () => observer.disconnect();
  }, []);

  // Crossfade AksharTech screens every 4s (disabled under prefers-reduced-motion)
  useEffect(() => {
    if (!ready || reducedMotion) {
      setActiveScreen(0);
      return;
    }

    const interval = window.setInterval(() => {
      setActiveScreen((prev) => (prev + 1) % BROWSER_SCREENS.length);
    }, 4000);

    return () => window.clearInterval(interval);
  }, [ready, reducedMotion]);

  // Light cursor parallax using requestAnimationFrame and transforms only
  useEffect(() => {
    const portraitEl = portraitParallaxRef.current;
    const browserEl = browserParallaxRef.current;

    if (isTouch || reducedMotion) {
      if (portraitEl) portraitEl.style.transform = "";
      if (browserEl) browserEl.style.transform = "";
      return;
    }

    const section = sectionRef.current;
    if (!section) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const step = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;

      if (portraitParallaxRef.current) {
        portraitParallaxRef.current.style.transform = `translate3d(${(currentX * 8).toFixed(2)}px, ${(currentY * 8).toFixed(2)}px, 0)`;
      }
      if (browserParallaxRef.current) {
        browserParallaxRef.current.style.transform = `translate3d(${(-currentX * 14).toFixed(2)}px, ${(-currentY * 14).toFixed(2)}px, 0)`;
      }

      if (Math.abs(targetX - currentX) > 0.002 || Math.abs(targetY - currentY) > 0.002) {
        rafId = window.requestAnimationFrame(step);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const anchor = stageRef.current || section;
      const rect = anchor.getBoundingClientRect();
      const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
      startLoop();
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      startLoop();
    };

    section.addEventListener("pointermove", onPointerMove, { passive: true });
    section.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isTouch, reducedMotion]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-x-clip px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:pb-24 lg:pt-36"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 min-[1025px]:grid-cols-12 min-[1025px]:gap-8">
        {/* ---------- Type-driven intro ---------- */}
        <div className="relative z-10 min-[1025px]:col-span-7">
          <motion.div {...fade(0)} className="mb-6 flex flex-wrap items-center gap-2">
            <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em]">
              <span className="pulse-dot h-2 w-2 rounded-full bg-ink" aria-hidden="true" />
              Open to internships
            </span>
            <span className="tag">
              <MapPin className="h-3 w-3" aria-hidden="true" /> Rajkot, IN
            </span>
          </motion.div>

          <motion.div {...fade(0.06)} className="mb-2 flex items-center gap-3">
            <span className="h-px w-8 bg-ink" aria-hidden="true" />
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink/60 sm:text-[11px]">
              full-stack developer / computer engineering
            </p>
          </motion.div>

          <motion.h1
            {...fade(0.12)}
            className="font-display text-[17vw] font-extrabold leading-[0.82] tracking-[-0.055em] text-ink sm:text-[13vw] lg:text-[104px] xl:text-[118px]"
          >
            JAY
            <br />
            <span className="relative inline-block tracking-[-0.015em]">
              <span
                aria-hidden="true"
                className="absolute left-0 -right-2 bottom-[8%] top-[16%] -z-10 origin-bottom-left -rotate-[1.2deg] bg-lime"
              />
              SANTOKI
            </span>
            <span className="text-tangerine">.</span>
          </motion.h1>

          <motion.div {...fade(0.2)} className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-display text-xl font-bold tracking-tight sm:text-2xl">
              Full-Stack Developer
            </span>
            <span className="hidden h-5 w-px bg-ink/25 sm:block" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">
              Node · React · MySQL · security
            </span>
          </motion.div>

          <motion.p {...fade(0.26)} className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink/70 sm:text-base">
            I build secure, database-driven products end to end, REST APIs and auth on the
            backend, interfaces that feel effortless on the front. Currently sharpening Java
            and Spring Boot.
          </motion.p>

          <motion.div {...fade(0.34)} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              data-cursor="explore"
              className="brut press group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-paper"
            >
              explore work
              <span className="grid h-6 w-6 place-items-center rounded-full bg-lime text-ink" aria-hidden="true">
                <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </span>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              data-cursor="copy"
              className="glass brut-sm press inline-flex items-center gap-2.5 rounded-full px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink"
            >
              {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              {copied ? "email copied" : "copy email"}
            </button>
          </motion.div>

          <motion.div {...fade(0.42)} className="mt-9 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              {[
                { icon: FaGithub, href: `https://${personalInfo.github}`, label: "GitHub" },
                { icon: FaLinkedin, href: `https://${personalInfo.linkedin}`, label: "LinkedIn" },
                { icon: FaCode, href: `https://${personalInfo.leetcode}`, label: "LeetCode" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="glass-tint grid h-9 w-9 place-items-center rounded-full text-ink/70 transition-all duration-300 hover:-translate-y-0.5 hover:text-ink"
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
            <span className="hidden h-4 w-px bg-ink/20 sm:block" aria-hidden="true" />
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/50">
              1st place · TechFusion 2025
            </p>
          </motion.div>
        </div>

        {/* ---------- Editorial portrait + CSS browser window mockup ---------- */}
        <div className="relative z-10 flex justify-center pb-28 pt-4 sm:pb-32 min-[1025px]:col-span-5 min-[1025px]:justify-end min-[1025px]:pb-40 min-[1025px]:pr-20 xl:pr-28">
          <div
            ref={stageRef}
            className="relative w-[min(88vw,380px)] min-[1025px]:w-[290px] xl:w-[340px]"
          >
            {/* 1. Tilted lime backdrop frame */}
            <div
              aria-hidden="true"
              className="brut pointer-events-none absolute -inset-2 -z-10 rotate-[3deg] overflow-hidden rounded-[34px] bg-lime sm:-inset-4 sm:rounded-[38px]"
            >
              <div
                className="absolute inset-0 opacity-[0.16]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(-45deg, #0b0b0f 0, #0b0b0f 1px, transparent 1px, transparent 12px)",
                }}
              />
            </div>

            {/* 2. Portrait */}
            <div ref={portraitParallaxRef} className="relative z-10 will-change-transform">
              <div className="-rotate-[2deg] rounded-[28px] border-[3px] border-ink bg-lav shadow-[10px_10px_0_var(--color-ink)]">
                <div
                  data-water-refract="portrait"
                  className={`hero-portrait-wipe relative aspect-[4/5] overflow-hidden rounded-[25px] ${
                    ready ? "is-ready" : ""
                  }`}
                >
                  <picture className="block h-full w-full">
                    <source srcSet="/images/jay-portrait.webp" type="image/webp" />
                    <img
                      src="/images/jay-portrait.jpg"
                      alt="Portrait of Jay Santoki"
                      width={1200}
                      height={1600}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </picture>
                </div>
              </div>
            </div>

            {/* 4. Spinning circular text sticker */}
            <div
              aria-hidden="true"
              className={`hero-sticker-pop pointer-events-none absolute -right-3 -top-6 z-30 h-[86px] w-[86px] sm:-right-6 sm:-top-7 sm:h-24 sm:w-24 ${
                ready ? "is-ready" : ""
              }`}
            >
              <div className="brut-sm absolute inset-0 rounded-full bg-blush" />
              <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full">
                <defs>
                  <path
                    id="seal-path"
                    d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"
                  />
                </defs>
                <text className="fill-ink font-mono" fontSize="8.4" letterSpacing="2.1">
                  <textPath href="#seal-path" startOffset="0%">
                    OPEN TO WORK · LET'S BUILD ·
                  </textPath>
                </text>
              </svg>
              <span className="absolute inset-0 grid place-items-center text-ink">
                <Sparkles className="h-5 w-5" />
              </span>
            </div>

            {/* 3. CSS-only Browser Window Mockup */}
            <div
              ref={browserParallaxRef}
              className="hero-browser-pos absolute z-20 will-change-transform"
            >
              <div className={`hero-phone-enter ${ready ? "is-ready" : ""}`}>
                <a
                  href="https://www.akshartechindustries.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open the AksharTech Industries website, opens in a new tab"
                  data-cursor="visit"
                  className="group block rounded-[14px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  <div className="transition-transform duration-150 ease-out group-hover:-translate-y-1.5 group-focus-visible:-translate-y-1.5">
                    <div className="hero-browser-frame relative rotate-[3deg] rounded-[14px] border-[3px] border-ink bg-paper shadow-[10px_10px_0_var(--color-ink)]">
                      {/* Browser top bar */}
                      <div className="flex h-[28px] items-center gap-1.5 rounded-t-[11px] border-b-[3px] border-ink bg-lime px-1.5 sm:gap-2 sm:px-2.5">
                        <span className="flex shrink-0 items-center gap-1" aria-hidden="true">
                          <span className="h-1.5 w-1.5 rounded-full border-[1.5px] border-ink sm:h-2 sm:w-2" />
                          <span className="h-1.5 w-1.5 rounded-full border-[1.5px] border-ink sm:h-2 sm:w-2" />
                          <span className="h-1.5 w-1.5 rounded-full border-[1.5px] border-ink sm:h-2 sm:w-2" />
                        </span>
                        <span className="hero-browser-url min-w-0 flex-1 truncate rounded-full border border-ink/25 bg-white px-1.5 py-0.5 text-center font-mono leading-none text-ink sm:px-2">
                          akshartechindustries.com
                        </span>
                      </div>

                      {/* Stacked AksharTech screens */}
                      <div className="relative aspect-[2/1] w-full overflow-hidden rounded-b-[11px] bg-paper">
                        {BROWSER_SCREENS.map((screen, idx) => {
                          const isTop = idx === 1;
                          const isVisible = idx === 0 || activeScreen === 1;
                          return (
                            <picture
                              key={screen.fallback}
                              aria-hidden={idx !== activeScreen}
                              className={`absolute inset-0 block h-full w-full ${
                                isTop
                                  ? `z-10 transition-opacity duration-[600ms] ease-in-out ${
                                      isVisible ? "opacity-100" : "opacity-0"
                                    }`
                                  : "z-0 opacity-100"
                              }`}
                            >
                              <source srcSet={screen.webp} type="image/webp" />
                              <img
                                src={screen.fallback}
                                alt={screen.alt}
                                width={1905}
                                height={967}
                                loading="eager"
                                decoding="sync"
                                className="h-full w-full object-cover object-top"
                              />
                            </picture>
                          );
                        })}
                      </div>

                      {/* Pink pill label under the browser frame */}
                      <div className="pointer-events-none absolute -bottom-3.5 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-ink bg-blush px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.04em] text-ink shadow-[3px_3px_0_var(--color-ink)]">
                        Live site
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-6xl items-center justify-between border-t border-ink/10 pt-5">
        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink/45">
          scroll to explore ↓
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink/45">
          portfolio / 2026
        </span>
      </div>
    </section>
  );
};
