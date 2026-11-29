import { Github, Linkedin, Mail } from "lucide-react";
import { site } from "../data";

interface SocialButtonProps {
  href: string;
  label: string;
  children: React.ReactNode;
  className?: string;
}

export function SocialButton({
  href,
  label,
  children,
  className = "",
}: SocialButtonProps) {
  const external = href.startsWith("http");

  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-wine-light/60 hover:bg-wine-light/25 hover:text-nude ${className}`}
    >
      {children}
    </a>
  );
}

export function GithubButton({ className = "" }: { className?: string }) {
  return (
    <SocialButton
      href={site.github}
      label="GitHub profile (opens in a new tab)"
      className={className}
    >
      <Github className="h-[18px] w-[18px]" aria-hidden="true" />
    </SocialButton>
  );
}

export function LinkedinButton({ className = "" }: { className?: string }) {
  return (
    <SocialButton
      href={site.linkedin}
      label="LinkedIn profile (opens in a new tab)"
      className={className}
    >
      <Linkedin className="h-[18px] w-[18px]" aria-hidden="true" />
    </SocialButton>
  );
}

export function EmailButton({ className = "" }: { className?: string }) {
  return (
    <SocialButton
      href={`mailto:${site.email}`}
      label={`Email ${site.email}`}
      className={className}
    >
      <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
    </SocialButton>
  );
}

interface SocialRowProps {
  className?: string;
}

/** Email, GitHub and LinkedIn as labelled rows (used on the Contact page). */
export function SocialRows({ className = "" }: SocialRowProps) {
  const rows = [
    {
      href: `mailto:${site.email}`,
      label: "Email",
      value: site.email,
      icon: Mail,
      external: false,
    },
    {
      href: site.github,
      label: "GitHub",
      value: "github.com/sara-jendade",
      icon: Github,
      external: true,
    },
    {
      href: site.linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/sara-jendade",
      icon: Linkedin,
      external: true,
    },
  ];

  return (
    <ul className={`space-y-3 ${className}`}>
      {rows.map(({ href, label, value, icon: Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            {...(external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-wine-light/50 hover:bg-wine-light/10 sm:p-5"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-wine-light/20 text-nude transition-transform duration-300 group-hover:rotate-6">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-muted">
                {label}
              </span>
              <span className="block truncate text-sm text-nude sm:text-base">
                {value}
              </span>
            </span>
            <span
              className="ml-auto text-muted transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            >
              ↗
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
