"use client";

import { useRef } from "react";
import { Eyebrow, Sanskrit } from "@/components/ui/Type";
import { CloudSeam } from "@/components/ui/CloudSeam";
import { Plate } from "@/components/ui/Plate";
import { RootsDrawing } from "@/components/ui/svg/RootsDrawing";
import { gsap, useGSAP } from "@/animations/gsap";
import { useParallax } from "@/animations/scroll/useChapter";
import { useReveal } from "@/animations/gsap/useReveal";

const CATEGORIES = [
  ["Dhanwantari Vrikshas", "Trees of good health"],
  ["Divine Trees", "For closeness to the Divine"],
  ["Nakshatra Vrikshas", "Birth-star trees that ease planetary doshas"],
  ["Kalpa Vrikshas", "For the fulfilment of sincere wishes"],
  ["Bhavya Vrikshas", "For livelihood, learning and prosperity"],
] as const;

/**
 * III · Sync with Nature. A deep-parallax "window" into the grove (back plate, mist,
 * hanging roots, leaves at four depths), then the sacred tree categories and practices.
 */
export function NatureSection() {
  const ref = useRef<HTMLElement>(null);
  useParallax(ref);
  useReveal(ref);

  useGSAP(
    () => {
      gsap.to("[data-draw]", {
        strokeDashoffset: 0,
        stagger: 0.05,
        ease: "none",
        scrollTrigger: { trigger: "[data-roots]", start: "top 85%", end: "bottom 40%", scrub: true },
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="nature" data-tone="#183D2B" aria-label="Sync with Nature" className="relative text-ivory">
      {/* Parallax window */}
      <div className="relative h-[120svh] overflow-hidden">
        <div data-speed="-12" className="absolute inset-[-12%_0]">
          <Plate name="natureBack" className="h-full w-full" />
        </div>
        <div data-speed="4" className="absolute inset-x-0 top-[44%] h-[50%] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,black_40%,transparent_100%)]">
          <div className="mist-drift h-full w-full">
            <Plate name="natureMist" className="h-full w-full" />
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-forest/0 via-forest/10 to-forest" />
        {/* Soft shade behind the heading for legibility */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_22%_52%,rgba(8,20,14,0.72),rgba(8,20,14,0.3)_55%,transparent_85%)]" />
        <div className="relative flex h-full items-center px-[var(--space-gutter)]">
          <div className="max-w-2xl">
            <Sanskrit className="-left-4 -top-32 text-[10rem] md:text-[15rem]">वृक्ष</Sanskrit>
            <div data-reveal>
              <Eyebrow className="text-gold-soft">III · Sync with Nature</Eyebrow>
            </div>
            <h2 data-reveal className="mt-6 font-display text-[length:var(--text-hero)] font-light leading-[0.95]">
              Breathe in nature.
              <br />
              <em className="text-gold-soft">Breathe out awareness.</em>
            </h2>
          </div>
        </div>
        <div data-speed="22" className="absolute -right-[4%] top-0 h-[90%] w-[34%] [mask-image:linear-gradient(to_bottom,black_70%,transparent)]">
          <Plate name="natureRoots" className="h-full w-full" position="right top" sizes="40vw" />
        </div>
        <div data-speed="34" className="absolute -left-[6%] bottom-[4%] h-[34%] w-[46%]">
          <Plate name="natureLeaves" className="h-full w-full" position="left bottom" sizes="50vw" />
        </div>
        {/* Cloud seam over every layer: hides the join with the section above (no straight line) */}
        <CloudSeam className="absolute left-0 top-0 h-[30svh] w-full" />
      </div>

      {/* Sacred trees */}
      <div className="relative px-[var(--space-gutter)] pb-6">
        <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p data-reveal className="text-[length:var(--text-lead)] leading-relaxed text-ivory/80">
              More than 500 rare and sacred trees grow at the Ashram. Each belongs to a family with a
              purpose, and devotees walk around them in prayer.
            </p>
            <ul className="mt-12 space-y-7">
              {CATEGORIES.map(([name, meaning]) => (
                <li data-reveal key={name} className="border-l border-gold/40 pl-5">
                  <span className="block font-display text-[length:var(--text-h3)]">{name}</span>
                  <span className="text-sm text-ivory/60">{meaning}</span>
                </li>
              ))}
            </ul>
            <div className="mt-14 grid grid-cols-3 gap-3">
              {(["banyanTrunk", "lotusDrops", "lotusLeaves"] as const).map((n, i) => (
                <div key={n} data-reveal data-speed={String(4 + i * 5)} className="relative aspect-[3/4]">
                  <Plate name={n} className="h-full w-full rounded-sm" sizes="15vw" />
                </div>
              ))}
            </div>
          </div>

          <div className="relative md:col-span-6 md:col-start-7">
            <div data-speed="-6" className="relative aspect-[4/5] w-full">
              <Plate name="barkHand" className="h-full w-full rounded-sm" sizes="45vw" />
            </div>
            <div data-speed="18" className="relative -mt-24 ml-auto w-[85%] bg-forest-deep/90 p-8 backdrop-blur">
              <Eyebrow className="text-gold-soft">Vriksha Shwasa Kriya</Eyebrow>
              <p className="mt-3 font-display text-[length:var(--text-h2)] font-light italic leading-tight">
                Touch a tree. Feel the sun.
              </p>
              <p className="mt-4 text-sm text-ivory/70">
                An ancient practice of breath with a living tree, for deep awareness and calm.
              </p>
              <div className="mt-6 border-t border-gold/25 pt-5">
                <Eyebrow className="text-gold-soft">Plug-In</Eyebrow>
                <p className="mt-2 text-sm text-ivory/70">
                  A walk into the wood-wide-web of Mother Earth: an unhurried date with a tree.
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* negative margin: the next section (Inner Balance) rises over the lower roots */}
        <div data-roots className="-mb-[30svh]">
          <RootsDrawing className="mx-auto mt-6 h-[52svh] w-full max-w-7xl" />
        </div>
      </div>
    </section>
  );
}
