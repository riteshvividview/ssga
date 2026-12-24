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
    images: [["/images/contributions/annadana.webp", "Annadana Seva: food served to a line of devotees at the Ashram", "50% 40%"]],
  },
  {
    title: "Your Contribution",
    line: "keeps the fire burning",
    body: "From Sai Anna Prasada Seva to the Yajnas of every season, your support sustains the Ashram's worship, its festivals and the forest it tends.",
    cta: ["Contribute", "/contributions"],
    // a collage of what contributions support: the forest, the medical camps and seva
    images: [
      ["/images/our-master/ashram-trees.jpg", "The old trees of the Ashram that contributions help tend", "50% 50%"],
      ["/images/contributions/ayur-yogic.webp", "Medicine given to a devotee at a medical camp", "55% 40%"],
      ["/images/yoga/ashram-seva.webp", "Volunteers in seva, washing the temple courtyard", "50% 60%"],
    ],
  },
] as const;

export function ServiceSection() {
  const ref = useRef<HTMLElement>(null);
  useParallax(ref);
  useReveal(ref);

  return (
    <section ref={ref} id="seva" data-tone="#24110A" aria-label="Seva and contributions" className="relative overflow-hidden px-[var(--space-gutter)] pt-[9svh] pb-10 text-ivory max-md:pt-[7svh] max-md:pb-6">
      {/* soft mist between Utsava and Seva */}
      <CloudSeam className="pointer-events-none absolute left-0 top-0 h-[22svh] w-full" />
      <p data-reveal className="relative mx-auto max-w-3xl text-center font-serif text-xl font-light italic max-md:text-lg leading-relaxed text-ivory/90 md:text-2xl">
        Service is the simplest prayer. Every hand that serves at the Ashram becomes part of its offering.
      </p>

      <div className="relative mx-auto mt-10 max-w-7xl space-y-14 max-md:mt-8 max-md:space-y-12">
        {ROWS.map((row, i) => {
          const flip = i % 2 === 1;
          return (
            <div key={row.title} className="grid items-center gap-10 max-md:gap-5 md:grid-cols-12">
              <div data-reveal className={`relative aspect-[3/2] overflow-hidden rounded-sm md:col-span-6 ${flip ? "md:order-2 md:col-start-7" : ""}`}>
                <div data-speed="-6" className={`absolute inset-[-8%_0] grid gap-1.5 ${row.images.length > 1 ? "grid-cols-2 grid-rows-2" : ""}`}>
                  {row.images.map(([src, alt, pos], k) => (
                    <div key={src} className={`relative ${row.images.length > 1 && k === 0 ? "row-span-2" : ""}`}>
                      <Image src={src} alt={alt} fill sizes={row.images.length > 1 ? "(min-width: 768px) 25vw, 50vw" : "(min-width: 768px) 50vw, 100vw"} className="object-cover" style={{ objectPosition: pos }} />
                    </div>
                  ))}
                </div>
              </div>
              <div className={`md:col-span-5 ${flip ? "md:order-1 md:col-start-1 md:text-right" : "md:col-start-8"}`}>
                <h2 data-reveal className="font-display text-[length:var(--text-h1)] font-light leading-none max-md:text-[2.1rem]">{row.title}</h2>
                <p data-reveal className="mt-3 font-serif text-xl italic text-gold-soft max-md:mt-2 max-md:text-lg md:text-2xl">{row.line}</p>
                <p data-reveal className={`mt-6 max-md:mt-4 max-w-md text-sm leading-relaxed text-ivory/80 ${flip ? "md:ml-auto" : ""}`}>{row.body}</p>
                <div data-reveal className="mt-8 max-md:mt-6">
                  <a
                    href={row.cta[1]}
                    {...(row.cta[1].startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="inline-flex items-center gap-3 rounded-full border border-gold-soft/50 px-6 py-3 font-label text-xs uppercase tracking-[0.3em] text-ivory max-md:px-5 max-md:py-2.5 max-md:text-[0.68rem] max-md:tracking-[0.24em] transition-colors hover:bg-gold-soft hover:text-[#1b140e]"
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
