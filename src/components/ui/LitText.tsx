"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/animations/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

/**
 * A passage that lights up word by word at the reader's own pace: dim ahead, full behind.
 * Opts out of TextMotion (data-no-split). Plain text under reduced motion.
 */
export function LitText({ children, className, dim = 0.28 }: { children: string; className?: string; dim?: number }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  useGSAP(
    () => {
      if (reduced) return;
      const split = SplitText.create(ref.current, { type: "words" });
      gsap.fromTo(
        split.words,
        { opacity: dim },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.12,
          duration: 0.5,
          scrollTrigger: { trigger: ref.current, start: "top 82%", end: "bottom 52%", scrub: 0.4 },
        },
      );
      return () => split.revert();
    },
    { scope: ref, dependencies: [reduced, dim] },
  );
  return (
    <p ref={ref} data-no-split className={cn("text-pretty", className)}>
      {children}
    </p>
  );
}
