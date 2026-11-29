import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/** Soft burgundy light that trails the pointer behind the content. */
export default function CursorGlow() {
  const reduceMotion = useReducedMotion();
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let x = targetX;
    let y = targetY;
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
    };

    const loop = () => {
      x += (targetX - x) * 0.045;
      y += (targetY - y) * 0.045;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }
      frame = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    frame = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [reduceMotion]);

  if (reduceMotion) return null;

  return (
    <div
      ref={glowRef}
      className="pointer-events-none fixed left-0 top-0 z-0 h-[36rem] w-[36rem] rounded-full opacity-60 blur-[100px]"
      style={{
        background:
          "radial-gradient(circle, rgba(138,35,53,0.32) 0%, rgba(90,22,32,0.12) 45%, transparent 70%)",
      }}
      aria-hidden="true"
    />
  );
}
