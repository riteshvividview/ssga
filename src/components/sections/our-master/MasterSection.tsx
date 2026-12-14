"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, SplitText, useGSAP } from "@/animations/gsap";
import { useChapter } from "@/animations/scroll/useChapter";
import { REVEAL_EVENT, isRevealed } from "@/components/layout/PageLoader";
import { Stage } from "@/components/layout/Stage";
import { Eyebrow } from "@/components/ui/Type";
import { SacredDrawing } from "@/components/ui/svg/SacredDrawing";
import { MASTER_TONES, SHLOKA } from "@/constants/ourMaster";
import { SITE } from "@/constants/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MasterScene } from "@/three/scenes/MasterScene";

/** Lotus rings that spread from the conch like its sound. */
const ConchDrawing = () => (
  <SacredDrawing
    variant="padma"
    chapter={[0.36, 0.78]}
    className="absolute top-[27%] left-1/2 w-[58svh] -translate-x-1/2 -translate-y-1/2 text-gold opacity-55 md:top-[51%] md:left-[calc(50%-46svh)] md:w-[96svh]"
  />
);

function Overlay() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useChapter(ref, (tl, q) => {
    tl.to(q("[data-master-intro]"), { autoAlpha: 0, y: -60, duration: 0.16 }, 0.08)
      .fromTo(q("[data-shloka] > *"), { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, stagger: 0.055, duration: 0.1 }, 0.4)
      .to(q("[data-shloka]"), { y: -24, duration: 0.2, ease: "none" }, 0.8);
  });

  // the title rises once the loader has lifted
  useGSAP(
    () => {
      if (reduced) return;
      let split: SplitText | undefined;
      const start = () => {
        split = SplitText.create(ref.current!.querySelector("h1"), { type: "chars", mask: "chars" });
        gsap.from(split.chars, { yPercent: 105, duration: 1.1, ease: "expo.out", stagger: 0.035, delay: 0.35 });
        gsap.from(ref.current!.querySelectorAll("[data-master-intro] > p"), { autoAlpha: 0, y: 14, duration: 0.9, ease: "power3.out", delay: 0.9 });
      };
      if (isRevealed()) start();
      else window.addEventListener(REVEAL_EVENT, start, { once: true });
      return () => {
        window.removeEventListener(REVEAL_EVENT, start);
        split?.revert();
      };
    },
    { scope: ref, dependencies: [reduced] },
  );

  return (
    <div ref={ref} className="relative h-full" data-no-split>
      <div data-master-intro className="absolute inset-x-0 bottom-[9svh] text-center">
        <h1 className="text-[clamp(3.2rem,1.6rem+6.4vw,7.5rem)] leading-[0.95] tracking-[-0.03em] text-ivory">Our Master</h1>
        <Eyebrow className="mt-6 text-gold-soft/90">{SITE.founder}</Eyebrow>
      </div>
      <div className="flex h-full items-end justify-center pb-[10svh] md:items-center md:justify-end md:pb-0 lg:pr-[4vw]">
        <blockquote data-shloka className="max-w-[34rem] space-y-4 text-center font-display text-[clamp(1.05rem,0.9rem+0.75vw,1.55rem)] leading-snug text-ivory md:text-left [&>*]:invisible">
          {SHLOKA.map((line, i) => (
            <p key={line}>
              {i === 0 && "“"}
              {line}
              {i === SHLOKA.length - 1 && "”"}
            </p>
          ))}
        </blockquote>
      </div>
    </div>
  );
}

/** Opening: the portrait in leaf light, then the verse beside the conch. */
export function MasterSection() {
  return (
    <Stage
      id="master"
      label="Our Master"
      length={3}
      tone={MASTER_TONES.shade}
      edges="none"
      className="z-[6]" // above the panorama (z 5) that slides in behind the conch and the verse
      backdrop={<ConchDrawing />}
      Scene={MasterScene}
      fallback={
        <div className="relative h-[78%]">
          <Image src="/images/our-master/sadguruji-portrait.jpg" alt={SITE.founder} fill priority sizes="100vw" className="object-cover object-top md:object-contain" />
        </div>
      }
    >
      <Overlay />
    </Stage>
  );
}
