"use client";

import { gsap, SplitText, useGSAP } from "@/animations/gsap";
import { REVEAL_EVENT, isRevealed } from "@/components/layout/PageLoader";

export const GUTTER = "px-[var(--space-gutter)]";
export const READ = "text-[clamp(1.04rem,0.97rem+0.34vw,1.24rem)] leading-[1.64] text-pretty";
export const H2 = "font-display text-[clamp(2.3rem,1.3rem+3.6vw,5.2rem)] leading-[1.02]! tracking-[-0.035em] text-balance";
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The opening title rises word by word once the loader has gone. */
export function useIntro(ref: React.RefObject<HTMLElement | null>) {
  useGSAP(
    (_, contextSafe) => {
      if (still()) return;
      let split: SplitText | undefined;
      const start = contextSafe!(() => {
        split = SplitText.create(ref.current!.querySelectorAll("h1 > span"), { type: "words", mask: "words" });
        // room under each mask so descenders (g, p, y) are not cut off
        for (const m of split.masks as HTMLElement[]) Object.assign(m.style, { paddingBottom: "0.18em", marginBottom: "-0.18em" });
        gsap.from(split.words, { yPercent: 115, duration: 1.2, ease: "expo.out", stagger: 0.09, delay: 0.2 });
        gsap.from("[data-sub] > *", { autoAlpha: 0, y: 16, duration: 1, ease: "power3.out", stagger: 0.14, delay: 0.9 });
      });
      if (isRevealed()) start();
      else window.addEventListener(REVEAL_EVENT, start, { once: true });
      return () => {
        window.removeEventListener(REVEAL_EVENT, start);
        split?.revert();
      };
    },
    { scope: ref },
  );
}
