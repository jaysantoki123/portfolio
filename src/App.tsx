import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Preloader } from "./components/Preloader";
import { Cursor } from "./components/Cursor";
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

function App() {
  const [loading, setLoading] = useState(true);

  const handleComplete = useCallback(() => {
    setLoading(false);
    // Scroll to top when site reveals
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Cursor />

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
