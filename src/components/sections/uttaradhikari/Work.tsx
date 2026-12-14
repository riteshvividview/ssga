"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/animations/gsap";
import { CONTACTS, SITE } from "@/constants/site";
import { CURING, FOOTSTEPS, KRIYAS, UTTARA_TONES, type UttaraPhotos } from "@/constants/uttaradhikari";
import { cn } from "@/lib/cn";
import { CuringTree } from "./Drawings";
import { BIG, Cue, GUTTER, IMG, READ, Slot, StillFlower } from "./shared";

/** What she teaches: the petals lie down as a mandala and breathe. */
export function TeachingSection({ photos }: { photos: UttaraPhotos }) {
  return (
    <section data-tone={UTTARA_TONES.jasmine} aria-label="Her teaching" className={cn("relative text-[#4a1512]", GUTTER)}>
      <Cue to="mandala" on="#mandala" span={0.95} className="top-0" />
      <div className="mx-auto grid max-w-[88rem] md:grid-cols-12">
        <div className="md:col-span-6">
          <div className="flex h-[62svh] items-center justify-center md:sticky md:top-0 md:h-svh">
            <div id="mandala" className="relative size-[min(72svh,78vw)] md:size-[min(70svh,40vw,42rem)]">
              <StillFlower name="mandala" />
            </div>
          </div>
        </div>
        <div className="relative z-30 space-y-[14svh] pb-[16svh] md:col-span-5 md:col-start-8 md:pt-[32svh]">
          <h2 className={cn(BIG, "text-[clamp(1.5rem,1.1rem+1.5vw,2.4rem)] leading-[1.28]! text-[#6d0d14]")}>{KRIYAS.boon}</h2>
          <Slot slot="kriya" photos={photos} className="aspect-[4/5] w-full" sizes="(min-width: 768px) 36vw, 90vw" />
          <p className={READ}>{KRIYAS.classes}</p>
          <p className={cn(BIG, "text-[clamp(1.5rem,1rem+1.6vw,2.4rem)] leading-[1.26]! text-[#6d0d14]")}>{KRIYAS.path}</p>
          <p className={READ}>{KRIYAS.saptah}</p>
        </div>
      </div>
    </section>
  );
}

/** The Curing Tree and the Sunflower Vedic School. */
export function CareSection({ photos }: { photos: UttaraPhotos }) {
  return (
    <section data-tone={UTTARA_TONES.sky} aria-label="The Curing Tree and the Sunflower Vedic School" className="relative overflow-x-clip text-[#173b34]">
      <Cue to="none" span={0.6} className="top-0" />
      <div className={cn("relative z-30 mx-auto max-w-[88rem] pt-[14svh]", GUTTER)} data-no-split>
        <div className={cn("grid gap-12 md:grid-cols-12", photos.herbs && "md:items-center")}>
          <div className={cn("relative", photos.herbs ? "md:col-span-7" : "md:col-span-12")}>
            <p className={cn(READ, "max-w-[34rem]")}>{CURING.lead}</p>
            <ul className="relative mt-8 border-b border-[#173b34]/20">
              {/* stands on the last line of the list; gives way to the photograph once there is one */}
              {!photos.herbs && <li aria-hidden className="absolute right-0 bottom-0 w-[32%] max-[1100px]:hidden"><CuringTree tone={UTTARA_TONES.sky} className="block w-full" /></li>}
              {CURING.programmes.map(([name, days]) => (
                <li
                  key={name}
                  className={cn(
                    "flex flex-wrap items-baseline gap-x-5 max-md:justify-between border-t border-[#173b34]/20 py-[0.32em] font-display leading-[1.06] tracking-[-0.035em]",
                    photos.herbs ? "text-[clamp(2.1rem,1.1rem+3vw,4rem)]" : "text-[clamp(2.1rem,1.1rem+5vw,6.2rem)]",
                  )}
                >
                  {name} <span className="font-sans text-[clamp(1rem,0.9rem+0.5vw,1.35rem)] tracking-normal">{days}</span>
                </li>
              ))}
            </ul>
            <p className={cn(READ, "mt-8 max-w-[38rem]", !photos.herbs && "md:ml-auto")}>{CURING.rest}</p>
          </div>
          <Slot slot="herbs" photos={photos} className="aspect-[4/5] md:col-span-5" sizes="(min-width: 768px) 38vw, 90vw" />
        </div>
      </div>
      <div className={cn("relative mx-auto grid max-w-[88rem] items-center gap-10 pt-[12svh] pb-[18svh] md:grid-cols-12", GUTTER)}>
        <Cue to="sunflower" on="#sunflower" span={0.75} className="top-0" />
        <div className="relative z-30 order-2 md:order-1 md:col-span-5">
          <h2 className={cn(BIG, "text-[clamp(1.6rem,1.1rem+1.9vw,2.9rem)]")}>{CURING.school}</h2>
          <Slot slot="school" photos={photos} className="mt-10 aspect-[3/2] w-full" sizes="(min-width: 768px) 38vw, 90vw" />
        </div>
        <div className="order-1 flex justify-center md:order-2 md:col-span-7">
          <div id="sunflower" className="relative size-[min(74svh,82vw)] md:size-[min(74svh,44vw,44rem)]">
            <StillFlower name="sunflower" />
          </div>
        </div>
      </div>
    </section>
  );
}

/** His sandals on her head; then the open door they walk through together. */
export function FootstepsSection() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo("[data-door] img", { scale: 1.14 }, { scale: 1, ease: "none", scrollTrigger: { trigger: "[data-door]", start: "top bottom", end: "bottom bottom", scrub: 0.4 } });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} data-tone={UTTARA_TONES.door} aria-label="In the footsteps of Sadguruji" className="relative text-[#fff1da]">
      <Cue to="none" span={0.6} className="top-0" />
      <div className={cn("relative mx-auto grid max-w-[88rem] items-center gap-10 pt-[18svh] pb-[10svh] md:grid-cols-12", GUTTER)}>
        <div className="relative aspect-[1280/851] [mask-image:radial-gradient(50%_50%,black_52%,transparent)] md:col-span-7 md:-ml-[6vw]">
          <Image src={`${IMG}padukas.jpg`} alt="Sadguruji blesses Ma Srikeerthi as she kneels with his padukas on her head" fill sizes="(min-width: 768px) 58vw, 92vw" className="object-cover" />
        </div>
        <h2 className={cn(BIG, "relative z-30 text-[clamp(1.4rem,1.05rem+1.3vw,2.2rem)] leading-[1.32]! md:col-span-5")}>{FOOTSTEPS.beacon}</h2>
      </div>
      <div data-door className="relative h-[92svh] overflow-hidden md:h-[112svh]">
        <Image src={`${IMG}doorway.jpg`} alt="Sadguruji and Ma Srikeerthi come through the temple door, sunlight and flowers behind them" fill sizes="100vw" className="object-cover object-[46%_50%]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#0c0604,transparent_22%,transparent_46%,rgb(12_6_4/0.74)_76%,#0c0604)]" />
      </div>
      <p className={cn(BIG, "relative z-30 mx-auto -mt-[26svh] max-w-[calc(40ch+2*var(--space-gutter))] text-center text-[clamp(1.5rem,1.1rem+1.8vw,2.9rem)] leading-[1.22]!", GUTTER)}>{FOOTSTEPS.steps}</p>
    </section>
  );
}

/** How to reach the Ashram; the petals come to rest along the last edge of the page. */
export function ContactFooter() {
  return (
    <footer id="contact" data-tone={UTTARA_TONES.door} aria-label="Contact" className="relative text-[#fff1da]">
      <Cue to="heap" on="#sill" span={0.75} className="-top-[25svh]" />
      <div className={cn("relative z-30 mx-auto grid max-w-[88rem] gap-12 pt-[16svh] pb-36 md:grid-cols-12", GUTTER)}>
        <div className="md:col-span-5">
          <h2 className="text-[length:var(--text-h3)] leading-tight">{SITE.name}</h2>
          <address className="mt-4 max-w-sm leading-relaxed text-[#fff1da]/75 not-italic">{SITE.address}</address>
          <p className="mt-8 text-xs text-[#fff1da]/60">© {SITE.name}</p>
        </div>
        <dl className="gap-x-12 md:col-span-7 md:columns-2">
          {CONTACTS.map(([label, phone]) => (
            <div key={label} className="flex break-inside-avoid items-baseline justify-between gap-4 border-b border-[#fff1da]/15 py-3">
              <dt className="text-sm text-[#fff1da]/75">{label}</dt>
              <dd>
                <a href={`tel:${phone.replace("-", "")}`} className="tabular-nums transition-colors hover:text-[#ffc766]">
                  {phone}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <i aria-hidden id="sill" className="absolute inset-x-0 bottom-0 block h-px" />
    </footer>
  );
}
