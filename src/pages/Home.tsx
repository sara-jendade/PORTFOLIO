import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, Globe2 } from "lucide-react";
import { Link } from "react-router-dom";
import { featuredProjects, seo, site } from "../data";
import { easeSoft } from "../lib/motion";
import Seo from "../components/Seo";
import Reveal from "../components/Reveal";
import SectionLabel from "../components/SectionLabel";
import Marquee from "../components/Marquee";
import ProjectCard from "../components/ProjectCard";
import Magnetic from "../components/Magnetic";
import FloatingPetals from "../components/effects/FloatingPetals";
import {
  EmailButton,
  GithubButton,
  LinkedinButton,
} from "../components/SocialLinks";

const letters = "PORTFOLIO".split("");

function Hero() {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const titleY = useTransform(scrollY, [0, 700], [0, -80]);
  const orbY = useTransform(scrollY, [0, 700], [0, 70]);
  const orbOpacity = useTransform(scrollY, [0, 800], [1, 0.25]);

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden px-5 pb-20 pt-32 sm:px-8 sm:pb-24 sm:pt-36">
      <FloatingPetals scrollY={scrollY} />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <div>
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: easeSoft }}
            className="inline-flex items-center gap-2.5 rounded-full border border-wine-light/40 bg-wine-light/15 px-4 py-2 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-nude" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-nude" />
            </span>
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-nude">
              {site.status}
            </span>
          </motion.div>

          <motion.div
            style={{ y: reduceMotion ? 0 : titleY }}
            className="mt-8 sm:mt-10"
          >
            <h1
              aria-label="Portfolio"
              className="display-title flex whitespace-nowrap text-[clamp(3.35rem,12.8vw,10.5rem)]"
            >
              {letters.map((letter, index) => (
                <span
                  key={`${letter}-${index}`}
                  className="inline-block overflow-hidden pb-2 pt-1"
                >
                  <motion.span
                    className="inline-block"
                    initial={
                      reduceMotion ? undefined : { y: "115%", opacity: 0 }
                    }
                    animate={reduceMotion ? undefined : { y: "0%", opacity: 1 }}
                    transition={{
                      delay: 0.18 + index * 0.075,
                      duration: 0.95,
                      ease: easeSoft,
                    }}
                  >
                    {letter}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.div
              className="mt-3 h-px w-full max-w-lg origin-left animate-draw-line bg-gradient-to-r from-wine-light to-transparent"
              initial={reduceMotion ? undefined : { opacity: 0 }}
              animate={reduceMotion ? undefined : { opacity: 1 }}
              transition={{ delay: 1.05, duration: 0.6 }}
              aria-hidden="true"
            />
          </motion.div>

          <Reveal delay={0.55}>
            <p className="mt-8 max-w-2xl font-display text-xl leading-snug text-nude/90 sm:text-2xl lg:text-[1.7rem]">
              {site.tagline}
            </p>
          </Reveal>

          <Reveal delay={0.65}>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              {site.heroBio}
            </p>
          </Reveal>

          <Reveal delay={0.75}>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted">
              <Globe2
                className="h-5 w-5 animate-spin-slow text-wine-light"
                aria-hidden="true"
              />
              <span>{site.location.base}</span>
              <span
                className="h-1 w-1 rounded-full bg-wine-light"
                aria-hidden="true"
              />
              <span>{site.location.detail}</span>
            </div>
          </Reveal>

          <Reveal delay={0.85}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.14}>
                <span className="inline-block rounded-full bg-gradient-to-r from-wine-light via-nude/75 to-wine-light bg-[length:200%_200%] p-px animate-gradient-pan">
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 rounded-full bg-wine-deep px-6 py-3 text-sm font-medium text-nude transition-colors duration-300 hover:bg-wine-light"
                  >
                    View projects
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </span>
              </Magnetic>
              <Magnetic strength={0.12}>
                <Link to="/contact" className="pill-link px-6 py-3">
                  Let's talk
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Magnetic>
              <span
                className="mx-1 hidden h-6 w-px bg-white/10 sm:block"
                aria-hidden="true"
              />
              <GithubButton className="h-10 w-10" />
              <LinkedinButton className="h-10 w-10" />
              <EmailButton className="h-10 w-10" />
            </div>
          </Reveal>

          <Reveal delay={1}>
            <div className="mt-12 flex items-end gap-5">
              <span className="font-script text-4xl text-nude/85 sm:text-5xl">
                {site.signature}
              </span>
              <span className="mb-2 h-px w-16 bg-white/15" aria-hidden="true" />
              <span className="label-caps mb-1.5 !text-[0.58rem]">
                Signature
              </span>
            </div>
          </Reveal>
        </div>

        <motion.div
          style={{
            y: reduceMotion ? 0 : orbY,
            opacity: reduceMotion ? 1 : orbOpacity,
          }}
          className="relative mx-auto aspect-square w-full max-w-[29rem] lg:max-w-full"
          aria-hidden="true"
        >
          <div className="absolute inset-[4%] rounded-full border border-white/[0.07]" />
          <div className="absolute inset-[13%] rounded-full border border-wine-light/25" />
          <motion.div
            className="absolute inset-[10%] bg-[conic-gradient(from_140deg,#2a0b0f,#8a2335,#d9b8a0,#5a1620,#2a0b0f)] shadow-glow blur-[1px]"
            animate={
              reduceMotion
                ? undefined
                : {
                    borderRadius: [
                      "42% 58% 52% 48% / 48% 42% 58% 52%",
                      "55% 45% 42% 58% / 55% 55% 45% 45%",
                      "42% 58% 52% 48% / 48% 42% 58% 52%",
                    ],
                  }
            }
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="absolute inset-[19%] rounded-[44%_56%_52%_48%/50%_44%_56%_50%] border border-white/20 bg-[radial-gradient(circle_at_32%_28%,rgba(255,255,255,0.28),transparent_38%),linear-gradient(145deg,rgba(138,35,53,0.9),rgba(28,8,12,0.92))] backdrop-blur-xl" />
          <div className="absolute inset-[27%] flex items-center justify-center rounded-[46%_54%_48%_52%/52%_46%_54%_48%] border border-white/15 bg-white/[0.04] backdrop-blur-md">
            <div className="flex h-[42%] w-[42%] items-center justify-center rounded-full border border-nude/40 bg-gradient-to-br from-wine-light/70 to-wine-deep/80 shadow-[0_0_50px_rgba(217,184,160,0.25)]">
              <span className="font-display text-5xl tracking-tight text-nude sm:text-6xl">
                {site.monogram}
              </span>
            </div>
          </div>
          <motion.div
            className="absolute -right-2 top-[18%] h-16 w-16 rounded-full border border-nude/20"
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          >
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-nude/80" />
          </motion.div>
          <div className="absolute -bottom-2 left-[10%] h-10 w-10 rounded-full bg-wine-light/40 blur-xl" />
        </motion.div>
      </div>

      <div className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2">
        <span className="label-caps !text-[0.58rem]">Scroll to explore</span>
        <span
          className="h-8 w-px rounded-full bg-gradient-to-b from-nude/60 to-transparent"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}

function Featured() {
  return (
    <section className="px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel>Selected work</SectionLabel>
            <h2 className="display-title mt-5 text-[clamp(2.7rem,7vw,5.5rem)]">
              A few things <br className="hidden sm:block" /> I've made
            </h2>
          </div>
          <Magnetic strength={0.12}>
            <Link to="/projects" className="pill-link px-6 py-3">
              All projects
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Magnetic>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            From a fashion identity I built at sixteen to interactive web
            applications — every project is an exercise in clarity, craft and a
            little bit of beautiful chaos.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactCta() {
  return (
    <section className="px-5 pb-28 pt-6 sm:px-8">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-white/[0.08] bg-gradient-to-br from-wine-deep/70 via-card to-wine-light/20 px-6 py-16 text-center sm:px-12 sm:py-20">
        <div
          className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-wine-light/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-wine-light/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative">
          <SectionLabel>Have something in mind?</SectionLabel>
          <h2 className="display-title mx-auto mt-6 max-w-3xl text-[clamp(2.6rem,7vw,5.5rem)]">
            Let's build something{" "}
            <span className="font-script normal-case tracking-normal text-nude">
              beautiful
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
            {site.status.toLowerCase()} — tell me about your idea and let's make
            it real.
          </p>
          <div className="mt-9">
            <Magnetic strength={0.14}>
              <span className="inline-block rounded-full bg-gradient-to-r from-wine-light via-nude/80 to-wine-light bg-[length:200%_200%] p-px animate-gradient-pan">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-wine-deep px-8 py-3.5 text-sm font-medium text-nude transition-colors duration-300 hover:bg-wine-light"
                >
                  Start a conversation
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </span>
            </Magnetic>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Seo {...seo["/"]} />
      <Hero />
      <Marquee />
      <Featured />
      <ContactCta />
    </>
  );
}
