import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { site } from "../../data";
import { easeInOut } from "../../lib/motion";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (reduceMotion) {
      setProgress(100);
      const timer = window.setTimeout(() => setLeaving(true), 120);
      return () => window.clearTimeout(timer);
    }

    const start = performance.now();
    let frame = 0;
    let finishTimer = 0;

    const tick = (now: number) => {
      const next = Math.min(100, Math.round(((now - start) / 1500) * 100));
      setProgress(next);
      if (next < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        finishTimer = window.setTimeout(() => setLeaving(true), 320);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(finishTimer);
    };
  }, [reduceMotion]);

  const circumference = 2 * Math.PI * 62;

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!leaving && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
          initial={{ opacity: 1 }}
          exit={{ y: "-100%" }}
          transition={{ duration: reduceMotion ? 0.01 : 0.95, ease: easeInOut }}
          role="status"
          aria-live="polite"
          aria-label={`Loading portfolio, ${progress} percent`}
        >
          <div
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(90,22,32,0.45),transparent_62%)]"
            aria-hidden="true"
          />
          <div className="relative flex flex-col items-center">
            <div className="relative h-40 w-40">
              <svg
                className="absolute inset-0 h-full w-full -rotate-90"
                viewBox="0 0 140 140"
                aria-hidden="true"
              >
                <circle
                  cx="70"
                  cy="70"
                  r="62"
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1"
                />
                <motion.circle
                  cx="70"
                  cy="70"
                  r="62"
                  fill="none"
                  stroke="#d9b8a0"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={circumference * (1 - progress / 100)}
                />
              </svg>
              <div className="absolute inset-4 flex items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-wine-light/50 to-wine-deep/60 shadow-glow">
                <span className="font-display text-4xl tracking-tight text-nude">
                  {site.monogram}
                </span>
              </div>
            </div>
            <p className="mt-9 font-display text-2xl uppercase tracking-[0.28em] text-nude/90">
              {String(progress).padStart(3, "0")}%
            </p>
            <p className="label-caps mt-3">Crafting the experience</p>
          </div>
          <div className="absolute bottom-8 h-px w-40 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-wine-light to-nude"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
