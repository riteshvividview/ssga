"use client";

import { useRef } from "react";
import Image from "next/image";
import { Stage } from "@/components/layout/Stage";
import { Eyebrow } from "@/components/ui/Type";
import { useChapter } from "@/animations/scroll/useChapter";
import { SITE } from "@/constants/site";
import { CloudBand } from "@/components/sections/inner/Shaders";
import { HomeMasterScene } from "@/three/scenes/MasterScene";

/*
 * Home, opening: Sadguruji's portrait in leaf light (the Our Master opening, turned to the right),
 * the welcome on the left. Scrolling moves every layer at its own depth, the portrait sinks into shade
 * and layered mist carries the page into the Ashram chapter.
 * (The earlier tree-hall hero is kept as git tag `swapwithtree`.)
 */
function HeroOverlay() {
  const ref = useRef<HTMLDivElement>(null);
  // deep parallax: each line of the welcome drifts up at its own speed while the portrait
  // grows and the branches part at theirs; then everything sinks into shade
  useChapter(ref, (tl, q) => {
    // phones: the welcome stays where it is and simply fades as the portrait zooms (no climbing text)
    const phone = window.matchMedia("(max-width: 767px)").matches;
    const layers: [string, number][] = [["[data-l1]", -320], ["[data-l2]", -220], ["[data-l3]", -130], ["[data-l4]", -60]];
    if (!phone) layers.forEach(([sel, y]) => tl.to(q(sel), { y, ease: "none", duration: 0.9 }, 0));
    tl.to(q("[data-intro]"), phone ? { autoAlpha: 0, stagger: 0.02, duration: 0.2 } : { autoAlpha: 0, filter: "blur(6px)", stagger: 0.03, duration: 0.25 }, phone ? 0.3 : 0.55).to(q("[data-scrim]"), { autoAlpha: 0, duration: 0.3 }, 0.6);
    // the soft edge under the portrait only comes in as the section leaves
    tl.to(q("[data-fade]"), { autoAlpha: 1, duration: 0.25 }, 0.7);
  });

  return (
    <div ref={ref} className="relative h-full">
      {/* the portrait melts into the mist below instead of ending on a line */}
      <div data-fade aria-hidden className="pointer-events-none invisible absolute -inset-x-[50vw] bottom-0 h-[24svh] bg-gradient-to-b from-transparent to-[#050505] opacity-0" />
      <div data-scrim className="absolute inset-y-0 -left-[var(--space-gutter)] w-[58vw] bg-gradient-to-r from-[#050505] via-[#050505]/60 to-transparent max-md:-inset-x-[var(--space-gutter)] max-md:top-auto max-md:h-[60%] max-md:w-auto max-md:[mask-image:linear-gradient(to_left,transparent,black_32%)] max-md:bg-gradient-to-t" />
      <div className="relative flex h-full max-w-xl flex-col justify-center max-md:justify-end max-md:pb-[7svh]">
        <div data-intro data-l1 className="max-md:hidden">
          <Eyebrow className="text-gold-soft">Sai Geetha Ashram · Medchal, Hyderabad · Since 1987</Eyebrow>
        </div>
        <h1 data-l2 className="mt-6 font-display text-[length:var(--text-hero)] max-md:mt-4 font-normal leading-[1.08] tracking-[-0.02em] text-ivory">
          <span data-intro className="block">Reconnect with Nature.</span>
          <span data-intro className="block font-serif font-light tracking-[-0.01em] text-gold-soft italic">Rediscover Yourself.</span>
        </h1>
        <div data-intro data-l3 className="mt-8 max-md:mt-6 flex items-center gap-4">
          <span aria-hidden className="h-px w-12 bg-gold-soft/60" />
          <p className="font-label text-[0.7rem] tracking-[0.3em] text-ivory/80 uppercase">{SITE.founder}</p>
        </div>
        <div data-intro data-l4 className="mt-8 max-md:mt-6">
          <a href="/our-master" className="inline-flex items-center gap-3 rounded-full border border-gold-soft/50 px-6 py-3 font-label text-xs tracking-[0.3em] text-ivory uppercase max-md:px-5 max-md:py-2.5 max-md:text-[0.68rem] max-md:tracking-[0.24em] transition-colors hover:bg-gold-soft hover:text-[#1b140e]">
            Our Master <span aria-hidden>→</span>
          </a>
        </div>
      </div>

    </div>
  );
}

export function HeroSection() {
  return (
    <>
    <Stage
      id="welcome"
      label="Welcome"
      length={1.8}
      tone="#050505"
      edges="none"
      Scene={HomeMasterScene}
      backdrop={<div className="absolute inset-0 bg-[#050505]" />}
      fallback={
        <div className="relative h-full">
          <Image src="/images/our-master/sadguruji-portrait.jpg" alt={SITE.founder} fill priority sizes="100vw" className="object-cover object-[70%_top]" />
        </div>
      }
    >
      <HeroOverlay />
    </Stage>
    {/* layered mist from the shade into the Ashram chapter, no edge between them */}
    <CloudBand from="#050505" to="#F8F6F1" className="-mt-px z-10 max-md:-mt-[34svh] max-md:!h-[18svh] max-md:[mask-image:linear-gradient(to_bottom,transparent,black_40%)]" />
    </>
  );
}
