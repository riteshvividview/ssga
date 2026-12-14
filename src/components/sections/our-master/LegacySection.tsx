"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/animations/gsap";
import { SacredDrawing } from "@/components/ui/svg/SacredDrawing";
import { ASHRAMS, BOOK, MASTER_TONES, type SuppliedPhotos } from "@/constants/ourMaster";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";
import { Photo } from "./Photo";

/** Daylight: the book, then the first ashram. */
export function LegacySection({ photos }: { photos: SuppliedPhotos }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useGSAP(
    () => {
      if (reduced) return;
      // the photograph opens from a narrow doorway to its full width
      gsap.fromTo(
        "[data-door]",
        { clipPath: "inset(14% 34% 14% 34%)" },
        { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: "[data-door]", start: "top 92%", end: "top 22%", scrub: 0.6 } },
      );
      gsap.fromTo("[data-door] img", { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: "[data-door]", start: "top bottom", end: "bottom top", scrub: true } });
    },
    { scope: ref, dependencies: [reduced] },
  );

  return (
    <section ref={ref} data-tone={MASTER_TONES.paper} data-tone-early aria-label="The book and the first ashram" className="relative overflow-x-clip px-[var(--space-gutter)] text-ink">
      <div className={cn("mx-auto flex max-w-6xl flex-col items-center gap-12 pb-[18svh] pt-[16svh]", photos.book && "md:flex-row md:justify-center md:gap-20")}>
        <div className="relative">
          <SacredDrawing variant="kolam" className="absolute top-1/2 left-1/2 w-[min(50rem,150vw)] max-w-none -translate-x-1/2 -translate-y-1/2 text-earth opacity-40" />
          <Photo slot="book" photos={photos} className="aspect-square w-[min(26rem,78vw)] shadow-[0_40px_80px_-35px_rgba(60,40,20,0.6)]" sizes="26rem" />
        </div>
        <h2 className={cn("relative text-center", photos.book && "md:text-left")}>
          <span className="block text-[length:var(--text-lead)] leading-normal tracking-normal text-ink/70">{BOOK.lead}</span>{" "}
          <span className="mt-4 block text-[clamp(2.4rem,1.5rem+3.8vw,5.2rem)] leading-none tracking-[-0.025em] text-earth">{BOOK.title}</span>
        </h2>
      </div>

      <div className="mx-auto max-w-[88rem] pb-[var(--space-section)]">
        <div data-door className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/9]">
          <Image
            src="/images/our-master/padmarao-nagar-idol.jpg"
            alt="Sadguruji offers worship to the marble idol of Sai Baba at Padmarao Nagar"
            fill
            sizes="(min-width: 1408px) 88rem, 100vw"
            className="origin-top object-cover object-[72%_0%] sm:object-top"
          />
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-12">
          <p aria-hidden className="font-display text-[clamp(3.5rem,2rem+6vw,7.5rem)] leading-[0.8] tracking-[-0.04em] text-earth md:col-span-5">1973</p>
          <div className="md:col-span-6 md:col-start-7">
            <h3 className="text-[length:var(--text-h3)] leading-tight">{ASHRAMS.vyadhiNivarana.name}</h3>
            <p className="mt-5 max-w-[34rem] text-[length:var(--text-lead)] leading-relaxed text-ink/80">{ASHRAMS.vyadhiNivarana.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
