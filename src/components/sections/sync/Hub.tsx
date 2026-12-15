"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/animations/gsap";
import { HUB, PLUG_IN, SYNC_TONES, VSK } from "@/constants/syncWithNature";
import { cn } from "@/lib/cn";
import { GUTTER, H2, READ } from "./Light";
import { FlowerOfLife, Lotus, Yantra } from "./Ornaments";
import { BreathPhoto } from "./BreathPhoto";

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const f = (v: number) => v.toFixed(2);

function Marks({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-end gap-[clamp(0.35rem,1vw,0.7rem)]", className)}>
      {Array.from({ length: 15 }, (_, i) => (
        <span key={i} className="h-[clamp(1.6rem,3.6vw,2.6rem)] w-[3px] rounded-full bg-current" style={{ height: `${70 + 30 * Math.sin((i / 14) * Math.PI)}%` }} />
      ))}
    </div>
  );
}

const COUNTS = [
  ["21,600", "In 24 hrs a day"],
  ["900", "in one hour"],
  ["15", "in 1 minute"],
] as const;

/** Shwasa: the forest photo breathes (4 s in, 6 s out) beside the count of our breaths. */
export function BreathSection() {
  return (
    <section data-tone={SYNC_TONES.light} className={cn(GUTTER, "relative isolate pt-[clamp(2rem,6vh,4rem)] pb-[clamp(5rem,14vh,9rem)] text-[#17301f]")}>
      <Lotus className="-z-10 right-[-4%] bottom-[2%] hidden w-[min(52vw,46rem)] text-[#2f6a45] opacity-[0.07] md:block" />
      <div className="mx-auto grid max-w-[96rem] items-center gap-[clamp(2.5rem,6vw,6rem)] md:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="font-label text-xs tracking-[0.34em] text-[#2f6a45] uppercase">Shwasa</p>
          <p data-no-split className="mt-5 max-w-[30rem] font-display text-[clamp(1.5rem,1.1rem+1.3vw,2.4rem)] leading-[1.2] tracking-[-0.015em] text-balance">{VSK.calm.shwasa}</p>
          <dl className="mt-12 grid grid-cols-3 border-t border-[#2f6a45]/20">
            {COUNTS.map(([n, label], i) => (
              <div key={n} className={cn("pt-6 pr-4", i && "border-l border-[#2f6a45]/20 pl-5")}>
                <dt className="font-label text-[0.68rem] tracking-[0.24em] uppercase opacity-70">{label}</dt>
                <dd className={cn("mt-3 font-serif leading-none text-[#2f6a45]", i === 2 ? "text-[clamp(3.4rem,2rem+4vw,6rem)]" : "text-[clamp(2rem,1.4rem+2vw,3.4rem)]")}>{n}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex items-center gap-6">
            <div className="relative h-[clamp(1.6rem,3.6vw,2.4rem)] w-fit">
              <Marks className="h-full text-[#2f6a45]/20" />
              <div className="breath-count absolute inset-y-0 left-0 overflow-hidden"><Marks className="h-full text-[#2f6a45]" /></div>
            </div>
            <p data-no-split className="max-w-[16rem] font-label text-[0.66rem] tracking-[0.24em] uppercase opacity-70">{HUB.rhythm}</p>
          </div>
          <p data-no-split className="mt-10 max-w-[30rem] font-serif text-[clamp(1.2rem,1rem+0.6vw,1.6rem)] leading-snug italic text-[#2f6a45]">“{VSK.calm.prana}”</p>
        </div>
        <figure className="relative aspect-[10/9] overflow-hidden rounded-[2rem]">
          <BreathPhoto src="/images/sync-with-nature/forest-sunbeams.webp" small="/images/sync-with-nature/forest-sunbeams-1600.webp" depth="/images/sync-with-nature/forest-sunbeams-depth.png" alt="Sunbeams falling through a misty forest" />
          <figcaption aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/45 to-transparent px-7 pt-20 pb-6 text-[#fff7e6]">
            <span className="relative h-[1.1em] w-[14rem] font-serif text-[clamp(1.6rem,1.1rem+1.6vw,2.6rem)] leading-none italic">
              <span className="phase-in absolute inset-0">Inhale</span>
              <span className="phase-out absolute inset-0">Exhale</span>
            </span>
            <span className="grid font-label text-[0.66rem] tracking-[0.3em] uppercase opacity-80 [&>*]:[grid-area:1/1]">
              <span className="phase-in">4 s</span>
              <span className="phase-out">6 s</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

const ICON = { fill: "none", stroke: "currentColor", strokeWidth: 1.3, strokeLinecap: "round", strokeLinejoin: "round" } as const;
/** Touch the tree, feel the sun, inhale, exhale. */
const STEP_ART = [
  <svg key="touch" viewBox="0 0 100 100" {...ICON}>
    <path d="M40 96V54C40 40 34 30 26 22M60 96V50C60 38 66 28 74 20M50 96V30" />
    <path d="M44 70c-6-2-10-8-8-14M56 62c6-2 10-8 8-14" strokeOpacity={0.5} />
    <path d="M50 48h-9c-3 0-4-3-2-5l7-6M50 48h4" />
    <path d="M46 37v-12M50 36v-14M54 37v-12M58 40v-9" />
  </svg>,
  <svg key="sun" viewBox="0 0 100 100" {...ICON}>
    <circle cx={50} cy={50} r={15} />
    {Array.from({ length: 16 }, (_, i) => {
      const a = (i / 16) * Math.PI * 2;
      const r = i % 2 ? 30 : 40;
      return <path key={i} d={`M${f(50 + Math.cos(a) * 22)} ${f(50 + Math.sin(a) * 22)}L${f(50 + Math.cos(a) * r)} ${f(50 + Math.sin(a) * r)}`} />;
    })}
  </svg>,
  <svg key="in" viewBox="0 0 100 100" {...ICON}>
    {[40, 30, 20].map((r, i) => <circle key={r} cx={50} cy={50} r={r} strokeOpacity={0.3 + i * 0.25} />)}
    <path d="M50 4v24M44 22l6 6 6-6M50 96V72M44 78l6-6 6 6M4 50h24M22 44l6 6-6 6M96 50H72M78 44l-6 6 6 6" />
  </svg>,
  <svg key="out" viewBox="0 0 100 100" {...ICON}>
    {[10, 20, 30].map((r, i) => <circle key={r} cx={50} cy={50} r={r} strokeOpacity={0.85 - i * 0.25} />)}
    <path d="M50 36V8M44 14l6-6 6 6M50 64v28M44 86l6 6 6-6M36 50H8M14 44l-6 6 6 6M64 50h28M86 44l6 6-6 6" />
  </svg>,
];

/** Vriksha Shwasa Kriya: the trunk you touch, and the four steps. */
export function VskWay() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (still()) return;
      gsap.from("[data-way]", { autoAlpha: 0, y: 40, duration: 1, ease: "power3.out", stagger: 0.18, scrollTrigger: { trigger: "[data-ways]", start: "top 78%" } });
      gsap.fromTo("[data-arch] img", { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} data-tone={SYNC_TONES.light} aria-labelledby="hub-vsk" className={cn("relative isolate text-[#17301f]", GUTTER)}>
      <FlowerOfLife className="-z-10 top-[8%] left-[-6%] hidden w-[min(46vw,40rem)] text-[#2f6a45] opacity-[0.07] md:block" />
      <div className="mx-auto grid max-w-[96rem] gap-14 pt-[6svh] pb-[16svh] md:grid-cols-12 md:items-center">
        <div data-arch className="relative aspect-[3/4] overflow-hidden rounded-t-full md:col-span-5">
          <Image src="/images/sync-with-nature/foggy-morning-tree.webp" alt="A tree standing in a foggy meadow on a quiet morning" fill sizes="(min-width: 768px) 38vw, 92vw" className="object-cover object-[30%_50%]" />
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <p className="font-label text-xs tracking-[0.34em] text-[#2f6a45]">01</p>
          <h2 id="hub-vsk" className={cn(H2, "mt-4")}>{VSK.origin.name}</h2>
          <p className={cn(READ, "mt-8 max-w-[34rem]")}>{VSK.teaser}</p>
          <ol data-ways className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
            {HUB.steps.map((s, i) => (
              <li key={s} data-way className="text-[#2f6a45]">
                <div className="size-16 md:size-20">{STEP_ART[i]}</div>
                <p className="mt-4 font-display text-[1.05rem] leading-tight text-[#17301f]">{s}</p>
              </li>
            ))}
          </ol>
          <a href="/vsk" className="group mt-14 inline-flex items-center gap-4 font-label text-xs tracking-[0.3em] uppercase">
            Read more
            <span aria-hidden className="block h-px w-12 bg-current transition-all duration-500 group-hover:w-24" />
          </a>
        </div>
      </div>
    </section>
  );
}

/** Plug-in: the roots of one tree, turning slowly under the words. */
export function PlugInWay() {
  return (
    <section data-tone={SYNC_TONES.light} aria-labelledby="hub-plug" className={cn("relative isolate text-[#17301f]", GUTTER)}>
      <Yantra className="-z-10 top-[4%] right-[-6%] hidden w-[min(46vw,42rem)] text-[#8a5a12] opacity-[0.08] md:block" />
      <div className="mx-auto grid max-w-[96rem] gap-14 pt-[6svh] pb-[16svh] md:grid-cols-12 md:items-center">
        <div className="md:col-span-6">
          <p className="font-label text-xs tracking-[0.34em] text-[#2f6a45]">02</p>
          <h2 id="hub-plug" className={cn(H2, "mt-4")}>{PLUG_IN.title}</h2>
          <p className="mt-8 font-display text-[clamp(1.4rem,1.1rem+1.2vw,2.3rem)] leading-[1.25] tracking-[-0.015em] text-balance">{PLUG_IN.teaser}</p>
          <p className={cn(READ, "mt-8")}>{PLUG_IN.walks}</p>
          <ul className="mt-12 grid gap-5">
            {[PLUG_IN.day.start, PLUG_IN.day.steps[1], PLUG_IN.day.groups, PLUG_IN.day.lunch].map((t, i) => (
              <li key={t} className={cn("border-t border-[#2f6a45]/25 pt-4", i ? READ : "font-display text-[clamp(1.3rem,1.1rem+0.8vw,1.8rem)] text-[#8a5a12]")}>{t}</li>
            ))}
          </ul>
          <a href="/plug-in" className="group mt-12 inline-flex items-center gap-4 font-label text-xs tracking-[0.3em] text-[#2f6a45] uppercase">
            Read more
            <span aria-hidden className="block h-px w-12 bg-current transition-all duration-500 group-hover:w-24" />
          </a>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] md:col-span-5 md:col-start-8">
          <Image src="/images/sync-with-nature/mossy-roots.webp" alt="Moss-covered tree roots spreading across the forest floor" fill sizes="(min-width: 768px) 38vw, 92vw" className="object-cover object-[40%_60%]" />
        </div>
      </div>
    </section>
  );
}
