"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/animations/gsap";
import { isShown } from "@/lib/shown";

/**
 * One fixed background for the whole page. Sections are transparent and declare a
 * `data-tone`; as each section rises into view the colour is interpolated from the
 * previous tone to the next. There is no boundary to see, only a slow change of light.
 * A single scroll listener computes the colour (several tweens on one property fight).
 */
export function BackgroundFlow() {
  const bg = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = bg.current;
    const all = gsap.utils.toArray<HTMLElement>("[data-tone]");
    if (!el || !all.length) return;

    // line drawings that hide what is behind them are filled with the page colour
    const fills = gsap.utils.toArray<SVGElement>("[data-page-fill]");

    const paint = () => {
      // only this page: visited pages stay hidden in the document
      const sections = all.filter(isShown);
      if (!sections.length) return;
      const tones = sections.map((s) => s.dataset.tone!);
      const vh = window.innerHeight;
      let color = tones[0]!;
      for (let i = 1; i < sections.length; i++) {
        const top = sections[i]!.getBoundingClientRect().top;
        // transition while this section's top travels from 85% to 15% of the viewport;
        // `data-tone-early`: the previous stage ends in a full-frame fade to this tone, so the
        // page colour changes underneath it in the last ~0.3 viewport before this section enters
        const early = sections[i]!.dataset.toneEarly !== undefined;
        const p = early
          ? gsap.utils.clamp(0, 1, (vh * 1.4 - top) / (vh * 0.4))
          : gsap.utils.clamp(0, 1, (vh * 0.85 - top) / (vh * 0.7));
        if (p <= 0) break;
        color = p >= 1 ? tones[i]! : gsap.utils.interpolate(tones[i - 1]!, tones[i]!, p);
      }
      el.style.backgroundColor = color;
      for (const s of fills) s.style.color = color;
    };

    paint();
    const st = ScrollTrigger.create({ start: 0, end: "max", onUpdate: paint, onRefresh: paint });
    return () => st.kill();
  });

  return (
    <>
      <div ref={bg} aria-hidden data-page-bg className="fixed inset-0 -z-10" />
      {/* Fine film grain over everything: analogue warmth, kills gradient banding */}
      <div aria-hidden className="grain pointer-events-none fixed inset-0 z-50" />
    </>
  );
}
