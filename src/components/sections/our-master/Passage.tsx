import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const SHADE = {
  left: "left-0 w-[calc(100%+2*var(--space-gutter))] bg-gradient-to-r md:w-[68vw]",
  right: "right-0 w-[calc(100%+2*var(--space-gutter))] bg-gradient-to-l md:w-[68vw]",
  center: "inset-x-0 bg-[radial-gradient(60%_60%_at_50%_50%,rgba(5,9,10,0.78),transparent)]",
};

/**
 * One step of a story told over a pinned scene: a column of text on one side, with the
 * scene darkened only behind it. `data-beat` moves the scene along (see useBeats).
 */
export function Passage({ side, children, className, wide }: { side: "left" | "right" | "center"; children: ReactNode; className?: string; wide?: boolean }) {
  return (
    <div data-beat className="relative flex min-h-[115svh] items-center py-[14svh]">
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-y-0 -mx-[var(--space-gutter)] [mask-image:linear-gradient(to_bottom,transparent,black_22%,black_78%,transparent)]",
          side !== "center" && "from-[rgba(6,9,11,0.86)] via-[rgba(6,9,11,0.55)] to-transparent max-md:to-[rgba(6,9,11,0.4)]",
          SHADE[side],
        )}
      />
      <div
        className={cn(
          "relative w-full space-y-7",
          !wide && "max-w-[33rem]",
          side === "left" && "lg:mx-[5vw]",
          side === "right" && "md:ml-auto lg:mr-[5vw]",
          side === "center" && "mx-auto text-center",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}

export const PASSAGE_TEXT = "text-[clamp(1.08rem,0.98rem+0.42vw,1.36rem)] leading-[1.62] text-ivory";
