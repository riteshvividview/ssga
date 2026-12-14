"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/animations/gsap";
import { useChapter } from "@/animations/scroll/useChapter";
import { CEREMONY, SHOWER, UTTARA_TONES } from "@/constants/uttaradhikari";
import { cn } from "@/lib/cn";
import { BIG, Cue, IMG, READ } from "./shared";

/** A photograph hung on a thread from the festoon. */
const Hung = ({ src, alt, w, h, tilt, height }: { src: string; alt: string; w: number; h: number; tilt: string; height: string }) => (
  <figure className={cn("relative max-w-[84vw] shrink-0", tilt, height)} style={{ aspectRatio: `${w}/${h}` }}>
    <span aria-hidden className="absolute -top-[14svh] left-1/2 h-[14svh] w-px bg-[#6d0d14]/45" />
    <div className="relative h-full w-full overflow-hidden border-[7px] border-[#fffaf0] shadow-[0_30px_60px_-28px_rgba(80,20,0,0.65)]">
      <Image src={IMG + src} alt={alt} fill sizes="90svh" className="object-cover" />
    </div>
  </figure>
);

/** The day of the anointing, walked along under the festoon. */
export function CeremonySection() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      // reduced motion: an ordinary sideways scroller instead (motion-reduce classes below)
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const el = track.current!;
      gsap.fromTo(
        el,
        { x: 0 },
        {
          x: () => document.documentElement.clientWidth - el.scrollWidth,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true },
        },
      );
    },
    { scope: ref },
  );
  const WORDS = "w-[min(27rem,80vw)] shrink-0";
  return (
    <section ref={ref} data-tone={UTTARA_TONES.turmeric} aria-label="The anointing, 31 January 2010" className="relative h-[480svh] text-[#4d0b10] motion-reduce:h-auto">
      <Cue to="swag" on="#festoon" span={0.95} className="top-0" />
      <div data-no-split className="sticky top-0 z-30 h-svh overflow-hidden motion-reduce:static motion-reduce:overflow-x-auto">
        <div ref={track} className="relative flex h-full w-max items-center gap-[clamp(2.5rem,6vw,7rem)] px-[8vw] pt-[17svh]">
          <div id="festoon" aria-hidden className="absolute inset-x-0 top-[12svh] h-[13svh]" />
          <p className="shrink-0">
            <span className="block font-display text-[clamp(4rem,1rem+13vw,15rem)] leading-[0.9] tracking-[-0.055em] tabular-nums text-[#8c0f18]">{CEREMONY.date}</span>
            <span className="sr-only">, </span>
            <span className={cn(READ, "mt-6 block max-w-[min(34rem,80vw)]")}>{CEREMONY.day}</span>
          </p>
          <Hung src="offering.jpg" alt="Sadguruji and Ma Srikeerthi make offerings into the fire" w={704} h={851} tilt="-rotate-1" height="md:h-[60svh] max-md:w-[70vw]" />
          <p className={cn(READ, WORDS)}>{CEREMONY.carpet}</p>
          <Hung src="procession.jpg" alt="The procession under a ceremonial umbrella" w={1280} h={856} tilt="rotate-1" height="md:h-[56svh] max-md:w-[84vw]" />
          <p className={cn(READ, "w-[min(32rem,82vw)] shrink-0")}>{CEREMONY.homam}</p>
          <Hung src="flower-path.jpg" alt="Sadguruji and Ma Srikeerthi walk the path strewn with flowers" w={704} h={851} tilt="-rotate-[1.5deg]" height="md:h-[60svh] max-md:w-[70vw]" />
          <p className={cn(BIG, "w-[min(40rem,84vw)] shrink-0 text-[clamp(1.5rem,1rem+2vw,2.9rem)] leading-[1.2]! text-[#8c0f18]")}>{CEREMONY.blessed}</p>
          <p className={cn(READ, WORDS)}>{CEREMONY.dais}</p>
        </div>
      </div>
    </section>
  );
}

/** The outpouring of flowers; her name, announced three times. */
export function ShowerSection() {
  const ref = useRef<HTMLElement>(null);
  useChapter(ref, (tl, q) => {
    const [a, b, c] = q("[data-step]");
    tl.fromTo(q("[data-shot]"), { scale: 1 }, { scale: 1.07, duration: 1, ease: "none" }, 0)
      .fromTo(q("[data-second]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, 0.16)
      .to(a!, { autoAlpha: 0, y: -30, duration: 0.05 }, 0.36)
      .to(q("[data-frame]"), { autoAlpha: 0.2, duration: 0.07 }, 0.39)
      .fromTo(b!, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.04 }, 0.42)
      .fromTo(q("[data-name]"), { autoAlpha: 0, yPercent: 60 }, { autoAlpha: 1, yPercent: 0, duration: 0.07, stagger: 0.085, ease: "expo.out" }, 0.45)
      .to(b!, { autoAlpha: 0, duration: 0.05 }, 0.77)
      .to(q("[data-frame]"), { autoAlpha: 1, duration: 0.08 }, 0.78)
      .fromTo(c!, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.06 }, 0.83);
  });
  const COLUMN = "absolute inset-x-[var(--space-gutter)] bottom-[4svh] md:inset-x-auto md:right-[7vw] md:bottom-0 md:flex md:h-full md:w-[min(34rem,40vw)] md:flex-col md:justify-center";
  const LEAD = cn(READ, "max-md:text-[1rem] max-md:leading-[1.5] md:text-[clamp(1.2rem,0.9rem+0.9vw,1.7rem)] md:leading-[1.45]");
  return (
    <section ref={ref} data-tone={UTTARA_TONES.kumkum} aria-label="The outpouring of flowers" className="relative h-[440svh] text-[#fff1da]">
      <Cue to="pour" on="#shower" span={0.8} className="top-0" />
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="absolute top-[11svh] left-1/2 aspect-[589/851] h-[43svh] -translate-x-1/2 md:top-1/2 md:left-[27%] md:h-[80svh] md:-translate-y-[47%]">
          <div data-frame id="shower" className="relative h-full w-full overflow-hidden">
            <div data-shot className="absolute inset-0">
              <Image src={`${IMG}shower-first.jpg`} alt="Flowers are poured over Ma Srikeerthi" fill sizes="80svh" className="object-cover" />
              <div data-second className="absolute inset-0">
                <Image src={`${IMG}shower-full.jpg`} alt="" fill sizes="80svh" className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 z-30">
        <div className="sticky top-0 h-svh overflow-hidden" data-no-split>
          <div data-step className={COLUMN}>
            <p className={LEAD}>{SHOWER.pouring}</p>
            <p className={cn(READ, "mt-4 max-md:text-[0.94rem] max-md:leading-[1.45] md:mt-7")}>{SHOWER.delight}</p>
          </div>
          <div data-step className="absolute inset-0 flex flex-col items-center justify-center pt-[9svh] text-center max-md:justify-end max-md:pb-[9svh]">
            <p className={cn(READ, "mb-[4svh] max-w-[40rem] px-[var(--space-gutter)]")}>{SHOWER.thrice}</p>
            {[0, 1, 2].map((i) => (
              <span key={i} aria-hidden data-name className="block font-display text-[min(13.4vw,21svh)] leading-[0.92] tracking-[-0.05em] text-[#ffc766]">
                {SHOWER.name}
              </span>
            ))}
          </div>
          <div data-step className={COLUMN}>
            <p className={LEAD}>{SHOWER.garlands}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
