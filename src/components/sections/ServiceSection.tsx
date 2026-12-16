"use client";

import { useRef } from "react";
import Image from "next/image";
import { useParallax } from "@/animations/scroll/useChapter";
import { useReveal } from "@/animations/gsap/useReveal";
import { CloudSeam } from "@/components/ui/CloudSeam";

/**
 * Seva and contributions: two alternating image-and-text rows on a deep earth ground.
 * Copy stays within docs/ASHRAM_RESEARCH.md (Seva in every Utsava; the contributions page).
 */
const ROWS = [
  {
    title: "Seva",
    line: "is a way of giving back",
    body: "Every Utsava at the Ashram is offered as service of the divine, through Yajnas, Pujas and Sevas. Give your hands to it: write or call to offer Seva at the next festival.",
    cta: ["Offer Seva", "mailto:saigeethaashram@gmail.com?subject=Offering%20Seva"],
    image: ["/images/seva/seva.jpg", "A volunteer laying out mats and cushions in a meditation hall"],
  },
  {
    title: "Your Contribution",
    line: "keeps the fire burning",
    body: "From Sai Anna Prasada Seva to the Yajnas of every season, your support sustains the Ashram's worship, its festivals and the forest it tends.",
    cta: ["Contribute", "https://saigeethaashram.org/donations-2/"],
    image: ["/images/seva/garlands.jpg", "Rose and marigold garlands strung for offering"],
  },
] as const;

export function ServiceSection() {
  const ref = useRef<HTMLElement>(null);
  useParallax(ref);
  useReveal(ref);

  return (
    <section ref={ref} id="seva" data-tone="#24110A" aria-label="Seva and contributions" className="relative overflow-hidden px-[var(--space-gutter)] pt-[9svh] pb-10 text-ivory">
      {/* soft mist dissolving the Utsava night into the Seva ground */}
      <CloudSeam className="pointer-events-none absolute left-0 top-0 h-[22svh] w-full" />
      <p data-reveal className="relative mx-auto max-w-3xl text-center font-serif text-xl font-light italic leading-relaxed text-ivory/90 md:text-2xl">
        Service is the simplest prayer. Every hand that serves at the Ashram becomes part of its offering.
      </p>

      <div className="relative mx-auto mt-10 max-w-7xl space-y-14">
        {ROWS.map((row, i) => {
          const flip = i % 2 === 1;
          return (
            <div key={row.title} className="grid items-center gap-10 md:grid-cols-12">
              <div data-reveal className={`relative aspect-[3/2] overflow-hidden rounded-sm md:col-span-6 ${flip ? "md:order-2 md:col-start-7" : ""}`}>
                <div data-speed="-6" className="absolute inset-[-8%_0]">
                  <Image src={row.image[0]} alt={row.image[1]} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
              </div>
              <div className={`md:col-span-5 ${flip ? "md:order-1 md:col-start-1 md:text-right" : "md:col-start-8"}`}>
                <h2 data-reveal className="font-display text-[length:var(--text-h1)] font-light leading-none">{row.title}</h2>
                <p data-reveal className="mt-3 font-serif text-xl italic text-gold-soft md:text-2xl">{row.line}</p>
                <p data-reveal className={`mt-6 max-w-md text-sm leading-relaxed text-ivory/80 ${flip ? "md:ml-auto" : ""}`}>{row.body}</p>
                <div data-reveal className="mt-8">
                  <a
                    href={row.cta[1]}
                    {...(row.cta[1].startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="inline-flex items-center gap-3 rounded-full border border-gold-soft/50 px-6 py-3 font-label text-xs uppercase tracking-[0.3em] text-ivory transition-colors hover:bg-gold-soft hover:text-[#1b140e]"
                  >
                    {row.cta[0]} <span aria-hidden>→</span>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
