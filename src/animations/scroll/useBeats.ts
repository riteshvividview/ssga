"use client";

import type { RefObject } from "react";
import { ScrollTrigger, useGSAP } from "@/animations/gsap";
import type { Progress } from "@/three/journey/store";

/**
 * Ties a scene to the text being read: writes (index of the current [data-beat] block +
 * how far it has passed the middle of the screen) / number of blocks into `target`.
 */
export function useBeats(ref: RefObject<HTMLElement | null>, target: Progress) {
  useGSAP(
    () => {
      const blocks = Array.from(ref.current!.querySelectorAll<HTMLElement>("[data-beat]"));
      const update = () => {
        const mid = window.innerHeight / 2;
        let v = 0;
        blocks.forEach((b, i) => {
          const r = b.getBoundingClientRect();
          if (r.top <= mid) v = i + Math.min(1, (mid - r.top) / Math.max(r.height, 1));
        });
        target.value = v / blocks.length;
      };
      ScrollTrigger.create({ trigger: ref.current, start: "top bottom", end: "bottom top", onUpdate: update, onRefresh: update });
    },
    { scope: ref },
  );
}
