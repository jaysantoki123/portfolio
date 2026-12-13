import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

const RING_SPRING = { stiffness: 180, damping: 22, mass: 0.6 };

export const Cursor = () => {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [label, setLabel] = useState("");
  const [isTouch, setIsTouch] = useState(false);

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, RING_SPRING);
  const ringY = useSpring(dotY, RING_SPRING);

  const rafRef = useRef(0);
  const mouseRef = useRef({ x: -100, y: -100 });

  // Detect touch
  useEffect(() => {
    const checkTouch = () => {
      setIsTouch(window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window);
    };
    checkTouch();
    window.addEventListener("resize", checkTouch);
    return () => window.removeEventListener("resize", checkTouch);
  }, []);

  // Track mouse with rAF for butter-smooth dot
  const updatePosition = useCallback(() => {
    dotX.set(mouseRef.current.x);
    dotY.set(mouseRef.current.y);
    rafRef.current = requestAnimationFrame(updatePosition);
  }, [dotX, dotY]);

  useEffect(() => {
    if (isTouch) return;

    const onMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      setVisible(true);
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    rafRef.current = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      cancelAnimationFrame(rafRef.current);
    };
  }, [isTouch, updatePosition]);

  // Listen for hover on interactive elements
  useEffect(() => {
    if (isTouch) return;

    const onOver = (e: Event) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest(
        "a, button, [role='button'], input, textarea, select, .cursor-hover"
      );
      if (interactive) {
        setHovered(true);
        const cursorLabel =
          interactive.getAttribute("data-cursor") ||
          interactive.getAttribute("aria-label") ||
          "";
        setLabel(cursorLabel);
      }
    };
    const onOut = (e: Event) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest(
        "a, button, [role='button'], input, textarea, select, .cursor-hover"
      );
      if (interactive) {
        setHovered(false);
        setLabel("");
      }
    };

    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseout", onOut, { passive: true });
    return () => {
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, [isTouch]);

  if (isTouch) return null;

  const ringSize = hovered ? 60 : clicking ? 28 : 36;

  return (
    <>
      {/* Hide default cursor */}
      <style>{`
        *, *::before, *::after {
          cursor: none !important;
        }
      `}</style>

      <AnimatePresence>
        {visible && (
          <motion.div
            className="pointer-events-none fixed left-0 top-0 z-[9998] flex items-center justify-center rounded-full border-[1.5px]"
            style={{
              x: ringX,
              y: ringY,
              translateX: "-50%",
              translateY: "-50%",
              borderColor: hovered ? "var(--color-ink)" : "rgba(11, 11, 15, 0.78)",
              boxShadow: "0 0 0 1.5px rgba(242, 239, 232, 0.8)",
            }}
            initial={{ scale: 0, opacity: 0, width: 36, height: 36 }}
            animate={{
              scale: clicking ? 0.85 : 1,
              opacity: 1,
              width: ringSize,
              height: ringSize,
              backgroundColor: hovered
                ? label
                  ? "rgba(216, 255, 62, 0.92)"
                  : "rgba(216, 255, 62, 0.28)"
                : "transparent",
            }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{
              scale: { type: "spring", stiffness: 400, damping: 22 },
              width: { type: "spring", stiffness: 300, damping: 22 },
              height: { type: "spring", stiffness: 300, damping: 22 },
              backgroundColor: { duration: 0.2 },
              borderColor: { duration: 0.2 },
              opacity: { duration: 0.15 },
            }}
          >
            <AnimatePresence mode="wait">
              {hovered && label && (
                <motion.span
                  key={label}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.15 }}
                  className="whitespace-nowrap font-mono text-[8px] font-semibold uppercase tracking-[0.12em] text-ink"
                >
                  {label}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
