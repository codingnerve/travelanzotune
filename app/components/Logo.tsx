import React from "react";

interface LogoProps {
  /** "dark" for light backgrounds, "light" for dark (forest) backgrounds. */
  variant?: "dark" | "light";
  className?: string;
  showTagline?: boolean;
}

export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="11" fill="#0f4334" />
      <path d="M4 33.5h32" stroke="#e3bd5c" strokeWidth="1.6" strokeDasharray="3.5 3" strokeLinecap="round" opacity="0.55" />
      <g fill="none" stroke="#e3bd5c" strokeLinecap="round">
        <path d="M12 21a7 7 0 0 1 7 7" strokeWidth="2.6" />
        <path d="M12 15.5a12.5 12.5 0 0 1 12.5 12.5" strokeWidth="2.6" opacity="0.8" />
        <path d="M12 10a18 18 0 0 1 18 18" strokeWidth="2.6" opacity="0.55" />
      </g>
      <circle cx="12" cy="28" r="3.2" fill="#faf1d9" />
    </svg>
  );
}

export function Logo({ variant = "dark", className = "", showTagline = false }: LogoProps) {
  const base = variant === "light" ? "text-cream" : "text-forest-900";
  const accent = variant === "light" ? "text-gold-400" : "text-gold-600";
  return (
    <span className={`inline-flex select-none items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-xl font-bold tracking-tight sm:text-[1.35rem] ${base}`}>
          Travelanzo<span className={accent}>Tune</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 font-mono text-[9.5px] uppercase tracking-[0.18em] ${
              variant === "light" ? "text-cream/60" : "text-ink-muted"
            }`}
          >
            Drive &amp; Tune In
          </span>
        )}
      </span>
    </span>
  );
}
