"use client";

import { useRef } from "react";
import { Stage } from "@/components/layout/Stage";
import { Eyebrow } from "@/components/ui/Type";
import { useChapter } from "@/animations/scroll/useChapter";
import { HeroScene } from "@/three/scenes/HeroScene";

function HeroOverlay() {
  const ref = useRef<HTMLDivElement>(null);
  useChapter(ref, (tl, q) => {
    // Intro leaves as the camera drifts toward the man (0.1–0.26)
    tl.to(q("[data-intro]"), { autoAlpha: 0, y: -50, filter: "blur(6px)", stagger: 0.02, duration: 0.14 }, 0.1)
      .to(q("[data-scrim]"), { autoAlpha: 0, duration: 0.14 }, 0.12)
      // A line while we rise along the trunk
      .fromTo(
        q("[data-arrive] > *"),
        { autoAlpha: 0, y: 30, filter: "blur(8px)" },
        { autoAlpha: 1, y: 0, filter: "blur(0px)", stagger: 0.03, duration: 0.1 },
        0.42,
      )
      .to(q("[data-arrive]"), { autoAlpha: 0, filter: "blur(6px)", duration: 0.08 }, 0.7)
      // The 3D clouds (CloudPass) do the transition; this flat ivory only guarantees the
      // very last frames match the next chapter exactly, even if the camera damping lags.
      .fromTo(q("[data-whiteout]"), { autoAlpha: 0 }, { autoAlpha: 1, ease: "power1.in", duration: 0.05 }, 0.95);
  });

  return (
    <div ref={ref} className="relative h-full">
      <div
        data-whiteout
        aria-hidden
        className="invisible absolute inset-y-0 -inset-x-[var(--space-gutter)] z-20 bg-[#f8f6f1]"
      />
      {/* Left-side scrim so type stays legible over the lit hall */}
      <div data-scrim className="absolute inset-y-0 -left-[var(--space-gutter)] w-[62vw] bg-gradient-to-r from-[#1b140e] via-[#1b140e]/55 to-transparent" />
      <div className="relative flex h-full max-w-xl flex-col justify-center">
        <div data-intro>
          <Eyebrow className="text-gold-soft">Sai Geetha Ashram · Medchal, Hyderabad · Since 1987</Eyebrow>
        </div>
        <h1 className="mt-6 font-display text-[length:var(--text-hero)] font-normal leading-[1.08] tracking-[-0.02em] text-ivory">
          <span data-intro className="block">Reconnect with Nature.</span>
          <span data-intro className="font-serif block italic font-light tracking-[-0.01em] text-gold-soft">Rediscover Yourself.</span>
        </h1>
        <p data-intro className="mt-7 max-w-md text-[length:var(--text-lead)] font-light leading-relaxed text-ivory/80">
          A sanctuary of sacred trees, perpetual fire and quiet practice, founded by H.H. Sadguru
          Sri Sri Sri Sai Kumarji.
        </p>
      </div>

      <div data-arrive className="isolate absolute inset-x-0 [&>*]:invisible bottom-[14svh] max-w-2xl [text-shadow:0_2px_24px_rgba(0,0,0,0.55)]">
        {/* black shade from the bottom-left corner so the line reads over the bright canopy */}
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-[14svh] -left-[var(--space-gutter)] -z-10 h-[85svh] w-[85vw] bg-[radial-gradient(ellipse_100%_100%_at_bottom_left,rgba(0,0,0,0.95)_0%,rgba(0,0,0,0.8)_40%,rgba(0,0,0,0.35)_60%,transparent_75%)]"
        />
        <Eyebrow className="text-gold-soft">Where nature meets divinity</Eyebrow>
        <p className="mt-5 font-display text-[length:var(--text-h2)] leading-snug text-ivory">
          Leave the city at the gate. Here, the trees keep time.
        </p>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <Stage
      id="welcome"
      label="Welcome"
      length={3.2}
      tone="#1B140E"
      edges="none" // the flight ends fully clouded in the next tone: no seam to hide
      Scene={HeroScene}
      fallback={<div className="h-full bg-[radial-gradient(90%_70%_at_70%_30%,#6b5236,#1b140e)]" />}
    >
      <HeroOverlay />
    </Stage>
  );
}
