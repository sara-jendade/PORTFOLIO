import { motion, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import type { CSSProperties, PointerEvent } from "react";
import type { PreviewPattern, Project } from "../data";
import { easeSoft } from "../lib/motion";

function patternStyle(pattern: PreviewPattern, accent: string): CSSProperties {
  const faint = `${accent}30`;
  switch (pattern) {
    case "grid":
      return {
        backgroundImage: `linear-gradient(${faint} 1px, transparent 1px), linear-gradient(90deg, ${faint} 1px, transparent 1px)`,
        backgroundSize: "34px 34px",
      };
    case "dots":
      return {
        backgroundImage: `radial-gradient(circle, ${accent}55 1.5px, transparent 1.5px)`,
        backgroundSize: "22px 22px",
      };
    case "bars":
      return {
        backgroundImage: `repeating-linear-gradient(90deg, ${faint} 0 10px, transparent 10px 28px)`,
      };
    case "lines":
      return {
        backgroundImage: `repeating-linear-gradient(135deg, transparent 0 20px, ${faint} 20px 21px)`,
      };
    case "arc":
      return {
        backgroundImage: `radial-gradient(circle at 50% 115%, transparent 38%, ${accent}40 39%, transparent 40%, transparent 49%, ${accent}30 50%, transparent 51%)`,
      };
    case "blocks":
      return {
        backgroundImage: `conic-gradient(from 210deg at 70% 30%, ${accent}35, transparent 25%, ${faint} 50%, transparent 75%, ${accent}30)`,
      };
  }
}

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 160, damping: 18 });
  const rotateY = useSpring(0, { stiffness: 160, damping: 18 });

  const handleMove = (event: PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * 9);
    rotateX.set(-(py - 0.5) * 9);
    event.currentTarget.style.setProperty("--spot-x", `${px * 100}%`);
    event.currentTarget.style.setProperty("--spot-y", `${py * 100}%`);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      className="spotlight group relative h-full rounded-3xl border border-white/[0.08] bg-card p-2 shadow-soft transition-colors duration-500 hover:border-wine-light/50"
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      data-cursor-hover
      initial={reduceMotion ? undefined : { opacity: 0, y: 34 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        delay: Math.min(index * 0.07, 0.35),
        ease: easeSoft,
      }}
    >
      <div className="relative aspect-[16/11] overflow-hidden rounded-[1.35rem] bg-ink sm:aspect-[16/10]">
        <div
          className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.08]"
          style={{
            background: `linear-gradient(135deg, ${project.preview.from}, ${project.preview.to})`,
          }}
        />
        <div
          className="absolute inset-0 opacity-70"
          style={patternStyle(project.preview.pattern, project.preview.accent)}
        />
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl transition-transform duration-700 group-hover:scale-125" />
        <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-wine-light/20 blur-3xl" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="select-none font-display text-[clamp(3.5rem,8vw,7rem)] leading-none tracking-[-0.06em] text-white/85 drop-shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform duration-700 group-hover:scale-105"
            aria-hidden="true"
          >
            {project.preview.glyph}
          </span>
        </div>
        <span className="absolute bottom-3 left-3 rounded-full border border-white/15 bg-black/25 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-nude/90 backdrop-blur-md">
          {project.meta}
        </span>
        <span className="absolute right-3 top-3 flex h-10 w-10 translate-x-3 items-center justify-center rounded-full border border-white/15 bg-black/30 text-nude opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>

      <div className="relative px-4 pb-5 pt-5 sm:px-5 sm:pb-6 sm:pt-6">
        <p className="label-caps !text-[0.62rem]">{project.categoryLabel}</p>
        <h3 className="mt-2.5 font-display text-3xl uppercase tracking-tight text-nude sm:text-[2rem]">
          {project.title}
        </h3>
        <p className="mt-3 min-h-[3.75rem] text-sm leading-relaxed text-muted text-pretty">
          {project.description}
        </p>

        <ul
          className="mt-5 flex flex-wrap gap-2"
          aria-label="Technologies and skills"
        >
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-[0.7rem] font-medium text-nude/80"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-5">
          <span className="text-xs text-muted">View the repository</span>
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} on GitHub in a new tab`}
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-xs font-medium text-nude transition-all duration-300 hover:border-wine-light/60 hover:bg-wine-light/25"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            GitHub
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
