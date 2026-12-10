"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "./index";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type RevealOptions = {
  /** Selector (scoped to the container) for children to stagger. Defaults to "[data-reveal]". */
  targets?: string;
  y?: number;
  stagger?: number;
  start?: string;
};

/**
 * Reusable scroll-triggered section reveal. Uses useGSAP's scope so every tween
 * and ScrollTrigger is reverted on unmount. Respects reduced motion.
 */
export function useReveal(
  scope: RefObject<HTMLElement | null>,
  { targets = "[data-reveal]", y = 32, stagger = 0.08, start = "top 80%" }: RevealOptions = {},
) {
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from(targets, {
        autoAlpha: 0,
        y,
        stagger,
        duration: 1.2,
        scrollTrigger: { trigger: scope.current, start, once: true },
      });
    },
    { scope, dependencies: [reduced] },
  );
}
