import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Preloader } from "./components/Preloader";
import { Background } from "./components/Background";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { BentoGrid } from "./components/BentoGrid";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Extras } from "./components/Extras";
import { Contact } from "./components/Contact";
import { Dock } from "./components/Dock";
import { BackToTop } from "./components/BackToTop";

const LazyWaterCursor = lazy(() => import("./components/WaterCursor"));

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    if (!gl) return false;
    (gl as WebGLRenderingContext).getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

const WaterCursorGate = ({ ready }: { ready: boolean }) => {
  const [eligible, setEligible] = useState(false);
  const [readyToLoad, setReadyToLoad] = useState(false);

  useEffect(() => {
    const touchMq = window.matchMedia("(pointer: coarse)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMedia = () => {
      const ok = !touchMq.matches && !motionMq.matches;
      setEligible(ok);
      return ok;
    };

    if (!updateMedia() || !ready) {
      touchMq.addEventListener("change", updateMedia);
      motionMq.addEventListener("change", updateMedia);
      return () => {
        touchMq.removeEventListener("change", updateMedia);
        motionMq.removeEventListener("change", updateMedia);
      };
    }

    let cancelled = false;
    let idleId = 0;
    let timeoutId = 0;

    const trigger = () => {
      if (cancelled) return;
      if (supportsWebGL()) {
        setReadyToLoad(true);
      } else {
        setEligible(false);
      }
    };

    const scheduleIdle = () => {
      if (cancelled) return;
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(trigger, { timeout: 1500 });
      } else {
        timeoutId = window.setTimeout(trigger, 200);
      }
    };

    if (document.readyState === "complete") {
      scheduleIdle();
    } else {
      window.addEventListener("load", scheduleIdle, { once: true });
    }

    touchMq.addEventListener("change", updateMedia);
    motionMq.addEventListener("change", updateMedia);

    return () => {
      cancelled = true;
      window.removeEventListener("load", scheduleIdle);
      if (idleId && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId) window.clearTimeout(timeoutId);
      touchMq.removeEventListener("change", updateMedia);
      motionMq.removeEventListener("change", updateMedia);
    };
  }, [ready]);

  if (!eligible || !readyToLoad) return null;

  return (
    <Suspense fallback={null}>
      <LazyWaterCursor />
    </Suspense>
  );
};

function App() {
  const [loading, setLoading] = useState(true);

  const handleComplete = useCallback(() => {
    setLoading(false);
    // Scroll to top when site reveals
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <WaterCursorGate ready={!loading} />

      {loading && <Preloader onComplete={handleComplete} />}

      <motion.div
        className="relative min-h-screen w-full overflow-x-clip font-sans text-ink"
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
      >
        <Background />
        <Nav />
        <main>
          <Hero />
          <Marquee />
          <BentoGrid />
          <Experience />
          <Projects />
          <Extras />
          <Contact />
        </main>
        <Dock />
        <BackToTop />
      </motion.div>
    </>
  );
}

export default App;
