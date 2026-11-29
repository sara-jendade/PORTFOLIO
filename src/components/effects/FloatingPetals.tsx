import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect } from "react";

interface PetalConfig {
  left: string;
  top: string;
  size: number;
  depth: number;
  duration: number;
  delay: number;
  rotate: number;
  color: string;
  opacity: number;
  flower?: boolean;
}

const petals: PetalConfig[] = [
  {
    left: "3%",
    top: "14%",
    size: 52,
    depth: 0.7,
    duration: 13,
    delay: 0,
    rotate: 18,
    color: "#d9b8a0",
    opacity: 0.42,
  },
  {
    left: "12%",
    top: "68%",
    size: 34,
    depth: 1.1,
    duration: 10,
    delay: 1.4,
    rotate: -28,
    color: "#a8505f",
    opacity: 0.5,
  },
  {
    left: "23%",
    top: "9%",
    size: 26,
    depth: 0.5,
    duration: 16,
    delay: 2.1,
    rotate: 44,
    color: "#e4c7b1",
    opacity: 0.36,
  },
  {
    left: "38%",
    top: "82%",
    size: 44,
    depth: 0.9,
    duration: 12,
    delay: 0.7,
    rotate: -12,
    color: "#8a2335",
    opacity: 0.4,
  },
  {
    left: "58%",
    top: "6%",
    size: 30,
    depth: 1.2,
    duration: 11,
    delay: 3.2,
    rotate: 62,
    color: "#d9b8a0",
    opacity: 0.38,
  },
  {
    left: "72%",
    top: "62%",
    size: 58,
    depth: 0.6,
    duration: 15,
    delay: 1.1,
    rotate: -40,
    color: "#a8505f",
    opacity: 0.42,
    flower: true,
  },
  {
    left: "88%",
    top: "22%",
    size: 40,
    depth: 1,
    duration: 12,
    delay: 2.6,
    rotate: 30,
    color: "#e6c6ae",
    opacity: 0.4,
  },
  {
    left: "94%",
    top: "78%",
    size: 24,
    depth: 0.8,
    duration: 14,
    delay: 0.3,
    rotate: -55,
    color: "#d9b8a0",
    opacity: 0.3,
  },
  {
    left: "50%",
    top: "46%",
    size: 46,
    depth: 1.3,
    duration: 13,
    delay: 4,
    rotate: 12,
    color: "#8a2335",
    opacity: 0.28,
    flower: true,
  },
];

const petalPath = "M32 2C46 10 55 24 32 62 9 24 18 10 32 2Z";

function PetalShape({ config }: { config: PetalConfig }) {
  if (config.flower) {
    return (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
        {[0, 72, 144, 216, 288].map((angle) => (
          <path
            key={angle}
            d={petalPath}
            fill={config.color}
            opacity={config.opacity}
            transform={`rotate(${angle} 32 32) translate(0 -6) scale(0.72)`}
            transformOrigin="32px 32px"
          />
        ))}
        <circle cx="32" cy="32" r="4.5" fill="#e6c6ae" opacity=".7" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <path d={petalPath} fill={config.color} opacity={config.opacity} />
      <path
        d="M32 8C31 24 32 40 32 58"
        stroke="#0b0707"
        strokeOpacity=".18"
        strokeWidth="1.4"
        fill="none"
      />
    </svg>
  );
}

function PetalLayer({
  config,
  mx,
  my,
  scroll,
}: {
  config: PetalConfig;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  scroll: MotionValue<number>;
}) {
  const reduceMotion = useReducedMotion();
  const parallaxX = useTransform(mx, (value) => value * config.depth * 26);
  const parallaxY = useTransform(my, (value) => value * config.depth * 18);
  const scrollShift = useTransform(
    scroll,
    (value) => value * config.depth * -0.09,
  );

  return (
    <motion.div
      className="absolute"
      style={{ left: config.left, top: config.top, y: scrollShift }}
    >
      <motion.div style={{ x: parallaxX, y: parallaxY }}>
        <motion.div
          className="will-change-transform"
          style={{
            width: config.size,
            height: config.size,
            rotate: config.rotate,
          }}
          animate={
            reduceMotion
              ? undefined
              : {
                  y: [0, -20 - config.depth * 12, 0],
                  x: [0, config.depth * 10, 0],
                  rotate: [config.rotate, config.rotate + 20, config.rotate],
                }
          }
          transition={{
            duration: config.duration,
            delay: config.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <PetalShape config={config} />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

interface FloatingPetalsProps {
  scrollY?: MotionValue<number>;
  className?: string;
}

export default function FloatingPetals({
  scrollY,
  className = "",
}: FloatingPetalsProps) {
  const reduceMotion = useReducedMotion();
  const ownScroll = useScroll().scrollY;
  const source = scrollY ?? ownScroll;

  const mx = useSpring(0, { stiffness: 40, damping: 20 });
  const my = useSpring(0, { stiffness: 40, damping: 20 });
  const smoothScroll = useSpring(source, { stiffness: 60, damping: 25 });

  useEffect(() => {
    if (reduceMotion) return;
    const onMove = (event: PointerEvent) => {
      mx.set((event.clientX / window.innerWidth - 0.5) * 2);
      my.set((event.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my, reduceMotion]);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {petals.map((config, index) => (
        <PetalLayer
          key={index}
          config={config}
          mx={mx}
          my={my}
          scroll={smoothScroll}
        />
      ))}
    </div>
  );
}
