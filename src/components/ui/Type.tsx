import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("font-label text-[0.72rem] uppercase tracking-[0.32em] text-gold", className)}>{children}</p>
  );
}

/** Large faint Devanagari word as a background accent. */
export function Sanskrit({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("pointer-events-none absolute select-none font-sanskrit leading-none text-gold/10", className)}
    >
      {children}
    </span>
  );
}
