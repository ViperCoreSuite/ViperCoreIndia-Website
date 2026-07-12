import { clsx } from "clsx";
import type { ReactNode } from "react";

interface KickerProps {
  children: ReactNode;
  invert?: boolean;
  className?: string;
}

/**
 * Small eyebrow label used above section headlines: a short gold rule
 * followed by a mono, tracked-out caption. Reused across the site so the
 * same signature detail appears everywhere instead of a generic pill/tag.
 */
export function Kicker({ children, invert = false, className }: KickerProps) {
  return (
    <div className={clsx("flex items-center gap-3 mb-5", className)}>
      <span className={clsx("block w-8 h-px", invert ? "bg-gold/70" : "bg-gold")} />
      <span
        className={clsx(
          "font-mono text-[11px] uppercase tracking-[0.15em]",
          invert ? "text-cream/50" : "text-muted"
        )}
      >
        {children}
      </span>
    </div>
  );
}
