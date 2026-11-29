import type { ReactNode } from "react";

export function Sparkle({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2.5c.6 5.3 2.2 7 7.5 7.5-5.3.6-7 2.2-7.5 7.5-.6-5.3-2.2-7-7.5-7.5 5.3-.6 7-2.2 7.5-7.5Z"
        fill="currentColor"
      />
      <path
        d="M19 16c.25 2 .9 2.65 2.8 2.9-1.9.25-2.55.9-2.8 2.9-.25-2-.9-2.65-2.8-2.9 1.9-.25 2.55-.9 2.8-2.9Z"
        fill="currentColor"
        opacity=".6"
      />
    </svg>
  );
}

export default function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span className="label-caps inline-flex items-center gap-2.5 text-wine-light/90">
      <Sparkle className="h-3 w-3 shrink-0" />
      {children}
    </span>
  );
}
