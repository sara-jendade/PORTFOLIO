import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navLinks, site } from "../data";
import { easeSoft } from "../lib/motion";
import { GithubButton, LinkedinButton } from "./SocialLinks";

export default function Navbar() {
  const { pathname } = useLocation();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const saved = localStorage.getItem("theme");
    return saved === "light" || saved === "dark" ? saved : "dark";
  });
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > lastY + 2 && y > 140 && !open) setHidden(true);
      else if (y < lastY - 2) setHidden(false);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const timer = window.setTimeout(() => firstLinkRef.current?.focus(), 80);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(timer);
    };
  }, [open]);

  return (
    <>
      <div className="fixed left-1/2 top-4 z-[65] w-[min(94vw,58rem)] -translate-x-1/2 md:top-6">
        <motion.header
          animate={{
            y: hidden && !open ? -140 : 0,
            opacity: hidden && !open ? 0 : 1,
          }}
          transition={{ duration: 0.45, ease: easeSoft }}
        >
          <nav
            aria-label="Main navigation"
            className="glass flex items-center gap-1 rounded-full py-1.5 pl-1.5 pr-2 shadow-soft sm:gap-2 sm:pl-2 sm:pr-3"
          >
            <Link
              to="/"
              aria-label={`${site.name} — home`}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-wine-light to-wine-deep font-display text-sm tracking-tight text-nude ring-1 ring-inset ring-white/15 transition-transform duration-300 hover:scale-105 sm:h-11 sm:w-11 sm:text-base"
            >
              {site.monogram}
            </Link>

            <div className="mx-auto hidden items-center gap-0.5 rounded-full md:flex">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  className="relative rounded-full px-4 py-2.5 text-[0.82rem] font-medium text-muted transition-colors duration-300 hover:text-nude"
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          className="absolute inset-0 rounded-full border border-white/10 bg-wine-light/35"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                        />
                      )}
                      <span
                        className={`relative z-10 ${isActive ? "text-nude" : ""}`}
                      >
                        {link.label}
                      </span>
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            <span
              className="mx-auto hidden h-5 w-px bg-white/10 md:block"
              aria-hidden="true"
            />

            <div className="ml-auto flex items-center gap-1.5 md:ml-0">
              <GithubButton className="h-9 w-9" />
              <LinkedinButton className="h-9 w-9" />
              <button
                type="button"
                onClick={() => setTheme((value) => value === "dark" ? "light" : "dark")}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-nude transition-colors hover:bg-wine-light/30"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="ml-1 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-nude transition-colors hover:bg-wine-light/30 md:hidden"
              >
                {open ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
            </div>
          </nav>
        </motion.header>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-3 z-[64] flex flex-col rounded-[2rem] border border-white/10 bg-ink/95 p-6 backdrop-blur-2xl md:hidden"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.4, ease: easeSoft }}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <span className="font-display text-2xl text-nude">
                {site.monogram}
              </span>
              <span className="label-caps">Menu</span>
            </div>
            <nav
              aria-label="Mobile navigation"
              className="flex flex-1 flex-col justify-center"
            >
              <ul className="space-y-3">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.to}
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.09 + index * 0.07, ease: easeSoft }}
                  >
                    <NavLink
                      ref={index === 0 ? firstLinkRef : undefined}
                      to={link.to}
                      end={link.to === "/"}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-2xl border px-5 py-4 font-display text-4xl uppercase tracking-tight transition-colors ${
                          isActive
                            ? "border-wine-light/50 bg-wine-light/20 text-nude"
                            : "border-white/[0.07] text-nude/80 hover:border-white/20"
                        }`
                      }
                    >
                      {link.label}
                      <span className="font-sans text-sm text-muted">
                        0{index + 1}
                      </span>
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center justify-between border-t border-white/10 pt-6">
              <span className="text-sm text-muted">{site.email}</span>
              <div className="flex gap-2">
                <GithubButton />
                <LinkedinButton />
                <button
                  type="button"
                  onClick={() => setTheme((value) => value === "dark" ? "light" : "dark")}
                  aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-nude"
                >
                  {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
