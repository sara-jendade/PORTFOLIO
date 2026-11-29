import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type ScrollTarget = number | string | HTMLElement;

interface SmoothScrollValue {
  scrollTo: (target?: ScrollTarget) => void;
}

const SmoothScrollContext = createContext<SmoothScrollValue>({
  scrollTo: (target = 0) => {
    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
    }
  },
});

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reduceMotion) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.15,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduceMotion]);

  const scrollTo = useCallback(
    (target: ScrollTarget = 0) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { duration: 1.1 });
        return;
      }
      if (typeof target === "number") {
        window.scrollTo({
          top: target,
          behavior: reduceMotion ? "auto" : "smooth",
        });
      } else {
        const element =
          typeof target === "string" ? document.querySelector(target) : target;
        element?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      }
    },
    [reduceMotion],
  );

  return (
    <SmoothScrollContext.Provider value={{ scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export const useSmoothScroll = () => useContext(SmoothScrollContext);
