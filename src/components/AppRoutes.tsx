import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Route, Routes, useLocation } from "react-router-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "../data";
import { easeInOut, easeSoft } from "../lib/motion";
import { useSmoothScroll } from "./SmoothScroll";

const Home = lazy(() => import("../pages/Home"));
const Projects = lazy(() => import("../pages/Projects"));
const About = lazy(() => import("../pages/About"));
const Contact = lazy(() => import("../pages/Contact"));

function Curtain({ onDone }: { onDone: () => void }) {
  return (
    <motion.div
      className="pointer-events-none fixed inset-y-3 left-0 right-0 z-[75] flex items-center justify-center rounded-[2rem] shadow-[0_0_100px_20px_rgba(90,22,32,0.5)]"
      initial={{ x: "-106%" }}
      animate={{ x: "106%" }}
      transition={{ duration: 0.9, ease: easeInOut }}
      onAnimationComplete={onDone}
      aria-hidden="true"
    >
      <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-r from-wine-deep via-wine-light to-wine-deep" />
      <div className="absolute inset-0 rounded-[inherit] opacity-30 bg-[radial-gradient(circle_at_50%_50%,rgba(217,184,160,0.5),transparent_60%)]" />
      <span className="relative font-display text-6xl tracking-tight text-nude/90">
        {site.monogram}
      </span>
    </motion.div>
  );
}

function RouteFallback() {
  return (
    <div
      className="flex min-h-[65vh] items-center justify-center"
      role="status"
      aria-label="Loading page"
    >
      <span className="animate-pulse font-display text-5xl text-nude/70">
        {site.monogram}
      </span>
    </div>
  );
}

/** Route-aware page swapping: curtain wipe, scroll reset, and AnimatePresence transitions. */
export default function AppRoutes() {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [curtainKey, setCurtainKey] = useState<number | null>(null);
  const firstRender = useRef(true);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (location.pathname === displayLocation.pathname) return;

    setCurtainKey(Date.now());
    const timer = window.setTimeout(() => {
      setDisplayLocation(location);
      scrollTo(0);
      window.scrollTo(0, 0);
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, 430);

    return () => window.clearTimeout(timer);
  }, [location, displayLocation, scrollTo]);

  return (
    <>
      {curtainKey !== null && (
        <Curtain key={curtainKey} onDone={() => setCurtainKey(null)} />
      )}
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          id="main-content"
          key={displayLocation.pathname}
          className="relative z-10"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.42, ease: easeSoft }}
        >
          <Suspense fallback={<RouteFallback />}>
            <Routes location={displayLocation}>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </motion.main>
      </AnimatePresence>
    </>
  );
}
