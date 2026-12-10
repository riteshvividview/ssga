import { Vector2 } from "three";

/**
 * Frame-rate state shared between the DOM and WebGL scenes. Mutable on purpose:
 * useFrame reads it every frame without React re-renders.
 */
export const journey = {
  /** Pointer in NDC (-1..1), raw + smoothed (smoothed by whichever canvas is live) */
  pointer: new Vector2(),
  pointerSmooth: new Vector2(),
  /** Inner-balance breath: target (held = 1) and smoothed value */
  breathHold: false,
  breath: 0,
  /** Inner-balance: screen position (CSS px) of each chakra on the figure, root → crown,
   *  written by BalanceScene every frame so the DOM symbols can line up with the body. */
  /** Events section: flame flare 0..1 (decays in the scene) and the diya's screen anchor */
  flare: 0,
  eventAnchor: { x: 0, y: 0, r: 0, ok: false },
  /** performance.now() when the page loader finished revealing the site (null before) */
  revealedAt: null as number | null,
  chakraScreen: Array.from({ length: 7 }, () => ({ x: 0, y: 0, ok: false })),
};

if (typeof window !== "undefined") {
  window.addEventListener(
    "pointermove",
    (e) => journey.pointer.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1),
    { passive: true },
  );
}

/** A section's scroll progress, written by GSAP and read by its scene each frame. */
export type Progress = { value: number };

/** Flare the Gatherings lamp (decays in EventsScene). */
export function flareLamp() {
  journey.flare = 1;
}
