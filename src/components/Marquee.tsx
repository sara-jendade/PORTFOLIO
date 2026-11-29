import { marqueeKeywords } from "../data";
import { Sparkle } from "./SectionLabel";

export default function Marquee() {
  const group = (
    <div className="flex shrink-0 items-center gap-10 pr-10 sm:gap-16 sm:pr-16">
      {marqueeKeywords.map((keyword) => (
        <span key={keyword} className="flex items-center gap-10 sm:gap-16">
          <span className="whitespace-nowrap font-display text-2xl uppercase tracking-[0.12em] text-nude/70 sm:text-3xl">
            {keyword}
          </span>
          <Sparkle className="h-3 w-3 shrink-0 text-wine-light" />
        </span>
      ))}
    </div>
  );

  return (
    <section
      aria-label="Areas of expertise"
      className="mask-fade-x relative overflow-hidden border-y border-white/[0.08] bg-white/[0.015] py-5 sm:py-6"
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {group}
        {group}
      </div>
    </section>
  );
}
