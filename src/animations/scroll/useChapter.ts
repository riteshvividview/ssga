"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/animations/gsap";

/**
 * A timeline scrubbed across the enclosing <section> (its top → its bottom).
 * Positions are fractions 0..1 of the section, like the 3D camera keyframes.
 */
export function useChapter(
  ref: RefObject<HTMLElement | null>,
  build: (tl: gsap.core.Timeline, q: (sel: string) => Element[]) => void,
) {
  useGSAP(
    () => {
      const el = ref.current!;
      const trigger = el.closest("section") ?? el;
      const tl = gsap.timeline({
        defaults: { ease: "power2.out", duration: 0.08 },
        scrollTrigger: { trigger, start: "top top", end: "bottom bottom", scrub: 0.9 },
      });
      build(tl, gsap.utils.selector(el));
      tl.set({}, {}, 1);
    },
    { scope: ref },
  );
}

/**
 * Deep parallax: every [data-speed] inside `ref` drifts vertically while its section
 * crosses the viewport. speed 0 = locked to the page, negative = slower (far away),
 * positive = faster (near). Values are % of the element's own height.
 */
export function useParallax(ref: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const el = ref.current!;
      gsap.utils.toArray<HTMLElement>("[data-speed]", el).forEach((layer) => {
        const speed = parseFloat(layer.dataset.speed ?? "0");
        gsap.fromTo(
          layer,
          { yPercent: -speed },
          {
            yPercent: speed,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    },
    { scope: ref },
  );
}
