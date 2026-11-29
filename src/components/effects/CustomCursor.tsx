import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/** A small dot plus a larger rounded follower ring. Pointer devices only. */
export default function CustomCursor() {
  const reduceMotion = useReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;

    document.body.classList.add("custom-cursor-active");
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let ringX = targetX;
    let ringY = targetY;
    let hovered = false;
    let frame = 0;
    let seen = false;

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!seen) {
        seen = true;
        ringX = targetX;
        ringY = targetY;
        if (dotRef.current) dotRef.current.style.opacity = "1";
        if (ringRef.current) ringRef.current.style.opacity = "1";
      }
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target as Element | null;
      hovered = Boolean(
        target?.closest("a, button, input, textarea, [data-cursor-hover]"),
      );
    };

    const loop = () => {
      ringX += (targetX - ringX) * 0.15;
      ringY += (targetY - ringY) * 0.15;
      const scale = hovered ? 1.65 : 1;
      const ring = ringRef.current;
      if (ring) {
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
        ring.style.borderColor = hovered
          ? "rgba(217, 184, 160, 0.8)"
          : "rgba(217, 184, 160, 0.4)";
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }
      frame = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    frame = requestAnimationFrame(loop);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      cancelAnimationFrame(frame);
    };
  }, [reduceMotion]);

  if (reduceMotion) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[80] hidden md:block"
      aria-hidden="true"
    >
      <div
        ref={ringRef}
        className="absolute left-0 top-0 h-7 w-7 rounded-full border border-nude/40 opacity-0 transition-[border-color] duration-300"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      />
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-nude opacity-0"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      />
    </div>
  );
}
