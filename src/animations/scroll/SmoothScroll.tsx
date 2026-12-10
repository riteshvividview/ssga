"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export { useLenis };

/** Keeps ScrollTrigger in step with Lenis' virtual scroll position. */
function ScrollTriggerSync() {
  const lenis = useLenis(ScrollTrigger.update);
  useEffect(() => {
    // Dev only: lets visual QA jump with lenis.scrollTo (window.scrollTo fights Lenis' target)
    if (process.env.NODE_ENV !== "production") (window as unknown as { __lenis?: unknown }).__lenis = lenis;
  }, [lenis]);
  return null;
}

/**
 * The ONLY scroll system in the app.
 * Lenis' own RAF is disabled (autoRaf:false) and driven by GSAP's ticker, so
 * Lenis, ScrollTrigger and GSAP tweens share one frame loop.
 * Under prefers-reduced-motion Lenis is not mounted and native scroll is used;
 * useLenis() then returns undefined.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    if (reduced) return;
    const onTick = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(onTick);
  }, [reduced]);

  if (reduced) return <>{children}</>;

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false,
        lerp: 0.085,
        smoothWheel: true,
        // Native touch scrolling on mobile: better feel and accessibility.
        syncTouch: false,
      }}
    >
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  );
}
