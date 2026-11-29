import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Braces,
  Code2,
  Figma,
  GitBranch,
  Github,
  GraduationCap,
  Hash,
  Palette,
  PenTool,
  Sparkles,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  processSteps,
  projects,
  seo,
  site,
  storySteps,
  tools,
  type ToolIconName,
} from "../data";
import { useCountUp } from "../hooks/useCountUp";
import Seo from "../components/Seo";
import Reveal from "../components/Reveal";
import SectionLabel from "../components/SectionLabel";

gsap.registerPlugin(ScrollTrigger);

const toolIcons: Record<ToolIconName, LucideIcon> = {
  figma: Figma,
  palette: Palette,
  pen: PenTool,
  sparkles: Sparkles,
  code: Code2,
  hash: Hash,
  wind: Wind,
  braces: Braces,
  git: GitBranch,
  github: Github,
};

function FlowerGlyph() {
  const reduceMotion = useReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 200 200"
      className="h-full w-full"
      aria-hidden="true"
      animate={reduceMotion ? undefined : { rotate: 360 }}
      transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
    >
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <path
          key={angle}
          d="M100 96C118 72 132 44 100 12 68 44 82 72 100 96Z"
          fill="#8a2335"
          fillOpacity="0.55"
          stroke="#d9b8a0"
          strokeOpacity="0.35"
          strokeWidth="1"
          transform={`rotate(${angle} 100 100)`}
        />
      ))}
      <circle cx="100" cy="100" r="20" fill="#d9b8a0" fillOpacity="0.7" />
      <circle cx="100" cy="100" r="9" fill="#5a1620" />
    </motion.svg>
  );
}

function Stat({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix?: string;
  label: string;
}) {
  const { ref, value: current } = useCountUp(value);
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] px-5 py-5 text-center sm:px-8">
      <span ref={ref} className="font-display text-4xl text-nude sm:text-5xl">
        {current}
        {suffix && <span className="text-wine-light">{suffix}</span>}
      </span>
      <span className="label-caps mt-2 block !text-[0.58rem]">{label}</span>
    </div>
  );
}

export default function About() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const context = gsap.context(() => {
      gsap.from(".timeline-item", {
        opacity: 0,
        x: -26,
        duration: 0.8,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".story-timeline",
          start: "top 78%",
          once: true,
        },
      });

      gsap.utils
        .toArray<HTMLElement>(".process-step")
        .forEach((step, index) => {
          gsap.from(step, {
            opacity: 0,
            y: 36,
            filter: "blur(6px)",
            duration: 0.75,
            delay: index * 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: step, start: "top 90%", once: true },
          });
        });

      gsap.from(".tool-tile", {
        opacity: 0,
        y: 24,
        duration: 0.6,
        stagger: 0.05,
        ease: "power2.out",
        scrollTrigger: { trigger: ".tools-grid", start: "top 85%", once: true },
      });
    }, rootRef);

    return () => context.revert();
  }, [reduceMotion]);

  return (
    <div ref={rootRef}>
      <Seo {...seo["/about"]} />

      <section className="px-5 pb-12 pt-36 sm:px-8 sm:pt-44">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <SectionLabel>About me</SectionLabel>
            <h1 className="display-title mt-6 text-[clamp(3.2rem,10vw,8.5rem)]">
              The person <br /> behind the{" "}
              <span className="font-script normal-case tracking-normal">
                pixels
              </span>
            </h1>
          </Reveal>
          <Reveal delay={0.12} className="mt-9 max-w-2xl">
            <p className="text-sm leading-[1.9] text-muted sm:text-base">
              {site.aboutBio}
            </p>
          </Reveal>
          <Reveal
            delay={0.2}
            className="mt-10 grid grid-cols-3 gap-3 sm:max-w-2xl sm:gap-4"
          >
            <Stat value={16} label="Where it began" />
            <Stat value={projects.length} label="Projects" />
            <Stat value={processSteps.length} label="Steps in my process" />
          </Reveal>
        </div>
      </section>

      <section
        className="px-5 py-20 sm:px-8 sm:py-24"
        aria-labelledby="story-heading"
      >
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <SectionLabel>Experience & education</SectionLabel>
            <h2
              id="story-heading"
              className="display-title mt-5 text-[clamp(2.6rem,6vw,4.8rem)]"
            >
              My professional <br /> journey
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              From cultural projects to community design and full-time development
              studies — building skills across every experience.
            </p>
          </Reveal>

          <ol className="story-timeline relative space-y-8 border-l border-white/10 pl-8 sm:pl-10">
            {storySteps.map((step, index) => (
              <li key={step.title} className="timeline-item relative">
                <span className="absolute -left-[2.15rem] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-wine-light/60 bg-wine-deep sm:-left-[2.65rem]">
                  <span className="h-1.5 w-1.5 rounded-full bg-nude" />
                </span>
                <span className="label-caps !text-[0.6rem] text-wine-light">
                  {step.era}
                </span>
                <h3 className="mt-2 font-display text-2xl uppercase tracking-tight text-nude sm:text-3xl">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                  {step.text}
                </p>
                <span
                  className="mt-5 block h-px w-full bg-gradient-to-r from-white/10 to-transparent"
                  aria-hidden="true"
                />
                <span className="sr-only">
                  Step {index + 1} of {storySteps.length}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="px-5 py-20 sm:px-8 sm:py-28"
        aria-labelledby="process-heading"
      >
        <div className="mx-auto max-w-6xl">
          <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionLabel>My process</SectionLabel>
              <h2
                id="process-heading"
                className="display-title mt-5 text-[clamp(2.6rem,6.5vw,5rem)]"
              >
                How I work
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Clear thinking first, beautiful details after — and care in every
              step between.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
            <ol className="space-y-4">
              {processSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="process-step group flex gap-5 rounded-3xl border border-white/[0.08] bg-card p-5 transition-all duration-500 hover:-translate-y-1 hover:border-wine-light/40 hover:shadow-glow sm:gap-7 sm:p-7"
                >
                  <span className="font-display text-3xl leading-none text-wine-light/70 sm:text-4xl">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl uppercase tracking-tight text-nude sm:text-3xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {step.text}
                    </p>
                  </div>
                  <span
                    className="ml-auto mt-1 h-px w-10 origin-left scale-x-0 bg-nude/50 transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ol>

            <div className="lg:sticky lg:top-32 lg:self-start">
              <Reveal className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-full border border-white/10 bg-[radial-gradient(circle_at_35%_30%,rgba(138,35,53,0.55),transparent_60%),linear-gradient(160deg,#1c1012,#0b0707)] shadow-soft">
                <div className="absolute inset-5 rounded-full border border-white/[0.07]" />
                <div className="absolute inset-12 rounded-full border border-wine-light/25" />
                <div className="absolute inset-[16%] opacity-80">
                  <FlowerGlyph />
                </div>
                <p className="absolute bottom-[16%] left-1/2 w-[70%] -translate-x-1/2 text-center font-display text-lg leading-snug text-nude sm:text-xl">
                  A thoughtful process for meaningful results.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-28 sm:px-8" aria-labelledby="tools-heading">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <SectionLabel>Tools I use</SectionLabel>
            <h2
              id="tools-heading"
              className="display-title mt-5 text-[clamp(2.6rem,6.5vw,5rem)]"
            >
              The kit
            </h2>
          </Reveal>

          <div className="tools-grid mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {tools.map((tool) => {
              const Icon = toolIcons[tool.icon];
              return (
                <div
                  key={tool.name}
                  className="tool-tile group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-card p-4 transition-all duration-500 hover:-translate-y-2 hover:border-wine-light/50 hover:shadow-glow sm:p-5"
                  data-cursor-hover
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_50%_20%,rgba(217,184,160,0.12),transparent_70%)]"
                    aria-hidden="true"
                  />
                  <div
                    className={`relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${tool.gradient} text-nude ring-1 ring-inset ring-white/10 transition-transform duration-500 group-hover:rotate-12 sm:h-14 sm:w-14`}
                  >
                    <Icon
                      className="h-5 w-5 sm:h-6 sm:w-6"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="relative mt-5 text-sm font-medium text-nude sm:text-base">
                    {tool.name}
                  </p>
                  <span className="relative mt-1 block font-display text-xs text-muted/50">
                    {tool.mark}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <Reveal
              delay={0.1}
              className="flex flex-col gap-5 overflow-hidden rounded-3xl border border-[#78968a]/30 bg-[linear-gradient(135deg,rgba(108,142,125,0.16),rgba(11,7,7,0.0)_55%)] p-6 transition-colors duration-500 hover:border-[#9ab0a5]/55 sm:p-8"
              data-cursor-hover
            >
              <div className="flex items-center gap-4">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#a8bca9]/35 bg-[#8fae9d]/10 text-[#a8bca9] shadow-[0_0_30px_rgba(143,174,157,0.10)]">
                  <GraduationCap className="h-7 w-7" aria-hidden="true" />
                </span>
                <div>
                  <span className="label-caps text-[#a8bca9]">Education</span>
                  <p className="mt-2 font-display text-2xl uppercase tracking-[0.08em] text-nude">
                    YouCode
                  </p>
                  <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.28em] text-[#8fae9d]">
                    UM6P · Safi
                  </span>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-muted">
                Full-time student from October 2026 — front-end development and
                digital product design.
              </p>
            </Reveal>

            <Reveal
              delay={0.16}
              className="flex flex-col gap-5 overflow-hidden rounded-3xl border border-[#78968a]/30 bg-[linear-gradient(135deg,rgba(108,142,125,0.16),rgba(11,7,7,0.0)_55%)] p-6 transition-colors duration-500 hover:border-[#9ab0a5]/55 sm:p-8"
              data-cursor-hover
            >
              <div className="flex items-center gap-4">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#a8bca9]/35 bg-[#8fae9d]/10 text-[#a8bca9] shadow-[0_0_30px_rgba(143,174,157,0.10)]">
                  <GraduationCap className="h-7 w-7" aria-hidden="true" />
                </span>
                <div>
                  <span className="label-caps text-[#a8bca9]">Licence</span>
                  <p className="mt-2 font-display text-xl uppercase tracking-tight text-nude">
                    Sultan Moulay Slimane
                  </p>
                  <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.22em] text-[#8fae9d]">
                    Physical Sciences · 2026
                  </span>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-muted">
                Undergraduate studies beginning in September 2026, strengthening
                scientific reasoning and analytical foundations.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
