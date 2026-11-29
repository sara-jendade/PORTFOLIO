import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { easeSoft } from "../lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  blur?: number;
  once?: boolean;
  amount?: number;
}

/** Scroll-triggered fade + slide (+ optional soft blur) reveal. */
export default function Reveal({
  children,
  className,
  delay = 0,
  y = 34,
  blur = 0,
  once = true,
  amount = 0.2,
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y,
        filter: blur ? `blur(${blur}px)` : "blur(0px)",
      }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, amount }}
      transition={{ duration: 0.75, delay, ease: easeSoft }}
    >
      {children}
    </motion.div>
  );
}
