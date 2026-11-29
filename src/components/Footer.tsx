import { ArrowUp } from "lucide-react";
import { site } from "../data";
import { useSmoothScroll } from "./SmoothScroll";
import { EmailButton, GithubButton, LinkedinButton } from "./SocialLinks";
import Magnetic from "./Magnetic";
import Reveal from "./Reveal";

export default function Footer() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="relative z-10 border-t border-white/[0.07] px-5 pb-8 pt-16 sm:px-8 sm:pt-20">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="label-caps">The end of this chapter</span>
            <p className="mt-4 font-script text-5xl leading-none text-nude sm:text-6xl">
              Thank you for visiting
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
              {site.role} — {site.location.base.toLowerCase()},{" "}
              {site.location.detail.toLowerCase()}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <EmailButton className="h-11 w-11" />
            <GithubButton className="h-11 w-11" />
            <LinkedinButton className="h-11 w-11" />
            <Magnetic strength={0.18}>
              <button
                type="button"
                onClick={() => scrollTo(0)}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 text-sm text-nude transition-colors hover:border-wine-light/60 hover:bg-wine-light/20"
              >
                Back to top
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
              </button>
            </Magnetic>
          </div>
        </Reveal>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/[0.06] pt-6 text-xs text-muted/70 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </span>
          <span>Designed &amp; developed with intention.</span>
        </div>
      </div>
    </footer>
  );
}
