import { useEffect, useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";

const ease = [0.76, 0, 0.24, 1] as const;

/** Words that cycle before the final reveal */
const words = ["builds APIs", "builds products", "writes code", "solves problems"];

export const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const [count, setCount] = useState(0);
  const [wordIdx, setWordIdx] = useState(0);
  const [phase, setPhase] = useState<"counting" | "reveal" | "exit" | "done">("counting");
  const raf = useRef(0);
  const start = useRef(0);

  // Count from 0→100 with eased speed (slow→fast)
  const tick = useCallback((now: number) => {
    if (!start.current) start.current = now;
    const elapsed = now - start.current;
    const duration = 1800;
    const t = Math.min(elapsed / duration, 1);
    const eased = t * t;
    const val = Math.round(eased * 100);
    setCount(val);
    if (t < 1) {
      raf.current = requestAnimationFrame(tick);
    } else {
      setPhase("reveal");
    }
  }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [tick]);

  // Cycle words while counting
  useEffect(() => {
    if (phase !== "counting") return;
    const iv = setInterval(() => setWordIdx((i) => (i + 1) % words.length), 420);
    return () => clearInterval(iv);
  }, [phase]);

  // After reveal → exit
  useEffect(() => {
    if (phase === "reveal") {
      const t = setTimeout(() => setPhase("exit"), 1400);
      return () => clearTimeout(t);
    }
  }, [phase]);

  // After exit animation → done
  useEffect(() => {
    if (phase === "exit") {
      const t = setTimeout(() => {
        setPhase("done");
        document.body.style.overflow = "";
        onComplete();
      }, 1000);
      return () => clearTimeout(t);
    }
  }, [phase, onComplete]);

  if (phase === "done") return null;

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col"
      style={{ pointerEvents: phase === "exit" ? "none" : "auto" }}
    >
      {/* =================== TOP CURTAIN =================== */}
      <motion.div
        className="relative flex flex-1 flex-col items-center justify-end overflow-hidden bg-ink"
        animate={phase === "exit" ? { y: "-100%" } : { y: "0%" }}
        transition={{ duration: 0.85, ease }}
      >
        {/* Dot grid pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Counter — visible only during counting */}
        {phase === "counting" && (
          <div className="relative z-10 flex flex-col items-center pb-4">
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-paper/35">
              {words[wordIdx]}
            </span>
            <span className="font-display text-[22vw] font-extrabold leading-none tracking-tighter text-paper/[0.05] sm:text-[160px]">
              {String(count).padStart(3, "0")}
            </span>
          </div>
        )}

        {/* Corner labels */}
        <span className="absolute left-5 top-5 font-mono text-[9px] uppercase tracking-[0.2em] text-paper/25 sm:left-8 sm:top-8">
          jay santoki
        </span>
        <span className="absolute right-5 top-5 font-mono text-[9px] uppercase tracking-[0.2em] text-paper/25 sm:right-8 sm:top-8">
          portfolio / 2026
        </span>
      </motion.div>

      {/* =================== BOTTOM CURTAIN =================== */}
      <motion.div
        className="relative flex flex-1 items-start justify-center overflow-hidden bg-ink"
        animate={phase === "exit" ? { y: "100%" } : { y: "0%" }}
        transition={{ duration: 0.85, ease }}
      >
        {/* Border line at top of bottom curtain */}
        <div className="absolute inset-x-0 top-0 h-px bg-paper/10" />
      </motion.div>

      {/* ======= CENTER NAME — on the seam between curtains ======= */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
        animate={phase === "exit" ? { opacity: 0, scale: 0.92 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease }}
      >
        <div className="relative flex flex-col items-center px-4">
          {/* Small label above */}
          <motion.span
            className="mb-4 font-mono text-[9px] uppercase tracking-[0.35em] text-paper/45 sm:text-[10px]"
            initial={{ opacity: 0, y: 14 }}
            animate={
              phase === "counting"
                ? { opacity: 0, y: 14 }
                : { opacity: 1, y: 0 }
            }
            transition={{ duration: 0.5, ease }}
          >
            full-stack developer
          </motion.span>

          {/* JAY — masked reveal */}
          <div className="overflow-hidden">
            <motion.h1
              className="select-none font-display text-[24vw] font-extrabold leading-[0.82] tracking-[-0.06em] text-paper sm:text-[16vw] lg:text-[200px]"
              initial={{ y: "115%" }}
              animate={
                phase === "counting"
                  ? { y: "115%" }
                  : phase === "reveal"
                    ? { y: "0%" }
                    : { y: "-115%" }
              }
              transition={
                phase === "exit"
                  ? { duration: 0.55, ease }
                  : { duration: 1, ease: [0.16, 1, 0.3, 1] }
              }
            >
              JAY
            </motion.h1>
          </div>

          {/* SANTOKI — masked reveal, slightly delayed */}
          <div className="overflow-hidden">
            <motion.h1
              className="select-none font-display text-[24vw] font-extrabold leading-[0.82] tracking-[-0.06em] sm:text-[16vw] lg:text-[200px]"
              style={{ color: "var(--color-lime)" }}
              initial={{ y: "115%" }}
              animate={
                phase === "counting"
                  ? { y: "115%" }
                  : phase === "reveal"
                    ? { y: "0%" }
                    : { y: "-115%" }
              }
              transition={
                phase === "exit"
                  ? { duration: 0.55, delay: 0.06, ease }
                  : { duration: 1, delay: 0.14, ease: [0.16, 1, 0.3, 1] }
              }
            >
              SANTOKI
            </motion.h1>
          </div>

          {/* Tangerine dot accent — pops in after name */}
          <motion.span
            className="absolute -right-2 bottom-2 select-none font-display text-[10vw] font-extrabold leading-none text-tangerine sm:-right-4 sm:text-[7vw] lg:text-[80px]"
            initial={{ scale: 0, opacity: 0 }}
            animate={
              phase === "reveal"
                ? { scale: 1, opacity: 1 }
                : { scale: 0, opacity: 0 }
            }
            transition={
              phase === "reveal"
                ? { delay: 0.6, type: "spring", stiffness: 200, damping: 14 }
                : { duration: 0.25 }
            }
          >
            .
          </motion.span>

          {/* Loading bar / progress line */}
          <motion.div
            className="mt-5 h-[3px] rounded-full bg-lime"
            initial={{ width: 0 }}
            animate={
              phase === "counting"
                ? { width: `${count}%` }
                : phase === "reveal"
                  ? { width: "100%" }
                  : { width: "0%", opacity: 0 }
            }
            transition={
              phase === "exit"
                ? { duration: 0.35, ease }
                : { duration: 0.2, ease: "easeOut" }
            }
            style={{ maxWidth: "86vw", minWidth: 2 }}
          />

          {/* Bottom label */}
          <motion.span
            className="mt-3 font-mono text-[9px] uppercase tracking-[0.3em] text-paper/35 sm:text-[10px]"
            initial={{ opacity: 0, y: -10 }}
            animate={
              phase === "counting"
                ? { opacity: 0, y: -10 }
                : phase === "reveal"
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 15 }
            }
            transition={{ duration: 0.5, delay: phase === "reveal" ? 0.45 : 0, ease }}
          >
            rajkot, india · 2026
          </motion.span>
        </div>
      </motion.div>
    </motion.div>
  );
};
