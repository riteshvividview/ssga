"use client";

import { useRef } from "react";
import { Eyebrow, Sanskrit } from "@/components/ui/Type";
import { CloudSeam } from "@/components/ui/CloudSeam";
import { Plate } from "@/components/ui/Plate";
import Link from "next/link";
import { PROGRAMMES } from "@/constants/programmes";
import { useParallax } from "@/animations/scroll/useChapter";
import { useReveal } from "@/animations/gsap/useReveal";

/**
 * IV · Our Programmes. A deep-parallax "window" into the grove (back plate, mist,
 * hanging roots, leaves at four depths) with the heading, and nothing more.
 */
export function NatureSection() {
  const ref = useRef<HTMLElement>(null);
  useParallax(ref);
  useReveal(ref);

  return (
    <section ref={ref} id="nature" data-tone="#183D2B" aria-label="Our Programmes" className="relative text-ivory max-md:-mt-[12svh]">
      {/* Parallax window: its foot dissolves into the live page colour, so there is no line below it */}
      <div className="relative h-[120svh] overflow-hidden [mask-image:linear-gradient(to_bottom,black_68%,transparent)] max-md:h-auto max-md:[mask-image:linear-gradient(to_bottom,black_95%,transparent)]">
        <div data-speed="-12" className="absolute inset-[-12%_0]">
          <Plate name="natureBack" className="h-full w-full max-md:hidden" />
          <Plate name="natureBackMobile" className="h-full w-full opacity-45 md:hidden" sizes="100vw" />
        </div>
        <div data-speed="4" className="absolute inset-x-0 top-[44%] max-md:hidden h-[50%] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,black_40%,transparent_100%)]">
          <div className="mist-drift h-full w-full">
            <Plate name="natureMist" className="h-full w-full" />
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-forest/0 via-forest/10 to-forest" />
        {/* Soft shade behind the heading for legibility */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_22%_52%,rgba(8,20,14,0.72),rgba(8,20,14,0.3)_55%,transparent_85%)]" />
        <div className="relative z-10 flex h-full items-center px-[var(--space-gutter)] max-md:pt-[15svh] max-md:pb-[8svh]">
          <div className="max-w-3xl">
            <Sanskrit className="-left-4 -top-32 text-[10rem] max-md:-top-20 max-md:text-[7rem] md:text-[15rem]">वृक्ष</Sanskrit>
            <div data-reveal>
              <Eyebrow className="text-gold-soft">IV · Our Programmes</Eyebrow>
            </div>
            <div data-reveal className="mt-6 space-y-5 text-[clamp(1.05rem,0.95rem+0.45vw,1.3rem)] leading-[1.7] text-ivory/90 max-md:mt-4 max-md:space-y-4 max-md:text-base max-md:leading-relaxed">
              <p>
                Through its programmes, In Sync with Nature, Inner Balance, Vriksha Shwasa Kriya and many other programmes, Sai
                Geetha Ashram seeks to advance an integrated approach to community well-being that extends beyond conventional
                healthcare.
              </p>
              <p>
                By combining nature-based experiences with yoga, mindfulness, meditation and preventive wellness practices, these
                initiatives aim to nurture physical vitality, mental resilience, emotional harmony and environmental consciousness.
                The programmes are designed to make holistic wellness accessible to diverse communities, fostering healthier
                lifestyles and a sustained culture of well-being.
              </p>
            </div>
            <div data-reveal className="mt-9 flex flex-wrap gap-3 max-md:mt-7 max-md:gap-2.5">
              {PROGRAMMES.filter((p) => ["/inner-balance", "/sync-with-nature", "/yoga"].includes(p.href)).map((p) => (
                <Link key={p.href} href={p.href} className="inline-flex items-center gap-3 rounded-full border border-gold-soft/70 bg-[#08140e]/40 px-6 py-3 font-label text-xs tracking-[0.3em] text-ivory uppercase max-md:gap-2 max-md:px-4 max-md:py-2.5 max-md:text-[0.64rem] max-md:tracking-[0.2em] transition-colors hover:bg-gold-soft hover:text-[#1b140e]">
                  {p.title} <span aria-hidden>→</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
        {/* Cloud seam over every layer: hides the join with the section above (no straight line) */}
        <CloudSeam className="absolute left-0 top-0 h-[30svh] w-full max-md:h-[20svh]" />
      </div>
    </section>
  );
}
