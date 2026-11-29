import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projects, seo, type ProjectCategory } from "../data";
import { easeSoft } from "../lib/motion";
import Seo from "../components/Seo";
import Reveal from "../components/Reveal";
import SectionLabel from "../components/SectionLabel";
import ProjectCard from "../components/ProjectCard";

type Filter = "All" | ProjectCategory;
const filters: Filter[] = ["All", "Design", "Web"];

export default function Projects() {
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("All");

  const visible = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter],
  );

  return (
    <>
      <Seo {...seo["/projects"]} />
      <section className="px-5 pb-10 pt-36 sm:px-8 sm:pt-44">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <SectionLabel>The archive</SectionLabel>
            <h1 className="display-title mt-6 text-[clamp(3.5rem,11vw,9rem)]">
              Projects
            </h1>
          </Reveal>
          <Reveal
            delay={0.1}
            className="mt-7 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          >
            <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              A collection of identities, interfaces and experiments. Each one
              taught me something new about turning an idea into something
              people can feel.
            </p>
            <p className="label-caps whitespace-nowrap">
              {String(projects.length).padStart(2, "0")} projects in the archive
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-5 pb-28 sm:px-8" aria-label="Project list">
        <div className="mx-auto max-w-6xl">
          <div
            className="relative grid w-full max-w-md grid-cols-3 rounded-full border border-white/[0.08] bg-white/[0.025] p-1.5"
            role="group"
            aria-label="Filter projects by category"
          >
            <motion.span
              className="absolute bottom-1.5 left-1.5 top-1.5 w-[calc((100%-0.75rem)/3)] rounded-full border border-wine-light/50 bg-wine-light/30"
              animate={{ x: `${filters.indexOf(filter) * 100}%` }}
              transition={{ type: "spring", stiffness: 360, damping: 30 }}
              aria-hidden="true"
            />
            {filters.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFilter(option)}
                  aria-pressed={active}
                  className={`relative z-10 rounded-full py-2.5 text-sm font-medium transition-colors duration-300 ${
                    active ? "text-nude" : "text-muted hover:text-nude"
                  }`}
                >
                  {option}
                  <span className="ml-1.5 text-[0.68rem] text-muted">
                    {option === "All"
                      ? projects.length
                      : projects.filter(
                          (project) => project.category === option,
                        ).length}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence>
              {visible.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={
                    reduceMotion
                      ? undefined
                      : { opacity: 0, scale: 0.96, y: 20 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    reduceMotion
                      ? undefined
                      : { opacity: 0, scale: 0.96, y: -12 }
                  }
                  transition={{
                    duration: 0.45,
                    delay: Math.min(index * 0.04, 0.2),
                    ease: easeSoft,
                  }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <Reveal className="mt-16 text-center">
            <p className="font-script text-3xl text-nude/70 sm:text-4xl">
              More to come, always.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
