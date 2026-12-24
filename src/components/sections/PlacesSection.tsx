"use client";

import { useRef } from "react";
import { Eyebrow, Sanskrit } from "@/components/ui/Type";
import { Plate } from "@/components/ui/Plate";
import { gsap, useGSAP } from "@/animations/gsap";
import type { ImageKey } from "@/constants/images";

const PLACES: { name: string; img: ImageKey; line: string; detail: string }[] = [
  { name: "Sai Darbar", img: "saiDarbar", line: "A sanctum among the trees", detail: "Home to a 5½ ft marble idol of Sai Baba." },
  { name: "Abhaya Murthula Kshetra", img: "abhaya", line: "Hanuman, Ganesha and Garuda under one roof", detail: "Devotees circumambulate it chanting “Sai Shiva Hari Om” 108 times, then feed the rice they hold to birds, cows or the poor." },
  { name: "Garuda Kshetra", img: "garuda", line: "The bearer of the nectar", detail: "Prayed to for the return of loved ones and protection from fear." },
  { name: "Navagraha Shanti Kund", img: "navagrahaKund", line: "Kindled with sunlight, 1991", detail: "A perpetual fire. Devotees circumambulate it with the Navagraha mantra and take home its sacred ash." },
  { name: "The Divine Clock", img: "divineClock", line: "65 feet, unique in the world", detail: "Every hour a conch sounds and OM resonates five times; devotees embrace a tree as the bell is struck." },
  { name: "Drishti Kund", img: "drishtiKund", line: "Release from the evil eye", detail: "A sacred fire beside the Shiva Ganga tree." },
];

/**
 * III · Sacred Places. Pinned horizontal gallery: vertical scroll moves the cards sideways,
 * each card's image drifts within its frame for depth.
 */
export function PlacesSection() {
  const ref = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const r = rail.current!;
      // measure to the end of the last child (the spacer): scrollWidth ignores trailing space
      const distance = () => {
        const end = r.lastElementChild as HTMLElement | null;
        return Math.max(0, (end ? end.offsetLeft + end.offsetWidth : r.scrollWidth) - window.innerWidth);
      };
      const tween = gsap.to(r, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
        gsap.fromTo(el, { xPercent: -8 }, {
          xPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="sacred-places" data-tone="#E6DCC8" aria-label="Sacred places" className="relative h-svh overflow-hidden text-ink">
      <div ref={rail} className="flex h-full items-center gap-[4vw] pb-[2svh] max-md:items-start max-md:gap-6 max-md:pt-[13svh] pl-[var(--space-gutter)] pt-[11svh]">
        <div className="relative w-[min(30rem,80vw)] shrink-0">
          <Sanskrit className="-left-2 -top-28 max-md:-top-16 max-md:text-[6rem] text-[8rem] text-earth/10 md:text-[11rem]">क्षेत्र</Sanskrit>
          <Eyebrow className="text-earth">III · Sacred Places</Eyebrow>
          <h2 className="mt-5 font-display text-[length:var(--text-h2)] font-light leading-[1.1]">
            Six Paths <em className="text-earth">to Spiritual Harmony</em>
          </h2>
          <p className="mt-6 max-w-md text-ink/70 max-md:mt-4 max-md:text-[0.95rem]">
            Each shrine at the Ashram was made for a purpose: to protect, to heal, to remind us
            that time is passing.
          </p>
        </div>

        {PLACES.map((p, i) => (
          <article key={p.name} className={`group relative shrink-0 ${i % 2 ? "md:mt-[6svh]" : "md:-mt-[6svh]"}`}>
            <div className="relative aspect-[4/5] h-[50svh] max-w-[72vw] max-md:h-[46svh] overflow-hidden rounded-sm">
              <div data-drift className="absolute inset-[-6%]">
                <Plate name={p.img} className="h-full w-full" sizes="30vw" />
              </div>
            </div>
            <div className="mt-4 flex max-w-[40svh] items-baseline gap-3">
              <span className="font-display text-sm text-earth">0{i + 1}</span>
              <h3 className="font-display text-xl leading-tight md:text-2xl">{p.name}</h3>
            </div>
            <p className="mt-1 max-w-[40svh] font-label text-[0.62rem] uppercase tracking-[0.22em] text-earth">{p.line}</p>
            <p className="mt-2 max-w-[40svh] text-sm leading-relaxed text-ink/70">{p.detail}</p>
          </article>
        ))}
        {/* End spacer (padding-right is ignored in an overflowing flex row): lets the
            last card travel in toward the centre before the section unpins */}
        <div aria-hidden className="w-[34vw] shrink-0" />
      </div>
    </section>
  );
}
