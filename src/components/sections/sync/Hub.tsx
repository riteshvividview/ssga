"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/animations/gsap";
import { Stage } from "@/components/layout/Stage";
import { HUB, PLUG_IN, SYNC_INTRO, SYNC_TONES, VSK } from "@/constants/syncWithNature";
import { cn } from "@/lib/cn";
import { RootsScene } from "@/three/sync/RootsScene";
import { GUTTER, H2, READ } from "./Light";

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const f = (v: number) => v.toFixed(2);

/** A ring of leaves round one point; it opens as you breathe in and closes as you breathe out. */
function LeafMandala({ className }: { className?: string }) {
  const leaf = "M0 0C-15 -40 -14 -86 0 -120C14 -86 15 -40 0 0Z";
  const vein = "M0 -4V-112M0 -34L-9 -48M0 -34L9 -48M0 -62L-8 -76M0 -62L8 -76M0 -88L-6 -99M0 -88L6 -99";
  return (
    <svg viewBox="-300 -300 600 600" aria-hidden className={className} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <g className="mandala-turn">
        {Array.from({ length: 24 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 15}) translate(0 -150) scale(0.9)`} strokeWidth={1.3}>
            <path d={leaf} fill="currentColor" fillOpacity={0.05} strokeOpacity={0.85} />
            <path d={vein} strokeOpacity={0.35} />
          </g>
        ))}
      </g>
      <g className="breath-open">
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 30 + 15}) translate(0 -26)`} strokeWidth={1.4}>
            <path d={leaf} fill="currentColor" fillOpacity={0.14} />
            <path d={vein} strokeOpacity={0.5} />
          </g>
        ))}
      </g>
      {Array.from({ length: 72 }, (_, i) => {
        const a = (i / 72) * Math.PI * 2;
        return <circle key={i} cx={f(Math.cos(a) * 285)} cy={f(Math.sin(a) * 285)} r={i % 6 ? 1.2 : 2.6} fill="currentColor" stroke="none" opacity={0.55} />;
      })}
      <circle r={22} strokeWidth={1.2} />
      <circle r={7} fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Breathe with the leaves: the two lines of the title take turns with the breath. */
export function BreathSection() {
  return (
    <section data-tone={SYNC_TONES.light} aria-label="Breathe" className={cn("relative overflow-x-clip text-[#17301f]", GUTTER)}>
      <div className="relative mx-auto grid min-h-[120svh] max-w-[96rem] place-items-center py-[14svh]">
        <LeafMandala className="absolute top-1/2 left-1/2 size-[min(118vw,104svh)] -translate-x-1/2 -translate-y-1/2 text-[#3f7a4f]" />
        <div aria-hidden className="absolute top-1/2 left-1/2 size-[min(54vw,46svh)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,#F4EFD8_55%,rgb(244_239_216/0))]" />
        <div className="relative text-center">
          <p aria-hidden data-no-split className="relative mx-auto h-[1.2em] w-[min(92vw,44rem)] font-serif text-[clamp(1.9rem,1.2rem+2.8vw,4.2rem)] text-[#2f6a45] italic">
            <span className="breath-in absolute inset-x-0">{SYNC_INTRO.title[0]}</span>
            <span className="breath-out absolute inset-x-0">{SYNC_INTRO.title[1]}</span>
          </p>
          <p data-no-split className="mx-auto mt-8 max-w-[22rem] font-label text-[0.72rem] tracking-[0.3em] uppercase opacity-80">{HUB.rhythm}</p>
        </div>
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
    <section ref={ref} data-tone={SYNC_TONES.light} aria-labelledby="hub-vsk" className={cn("relative text-[#17301f]", GUTTER)}>
      <div className="mx-auto grid max-w-[96rem] gap-14 pt-[6svh] pb-[16svh] md:grid-cols-12 md:items-center">
        <div data-arch className="relative aspect-[3/4] overflow-hidden rounded-t-full md:col-span-5">
          <Image src="/images/sync-with-nature/trunk.webp" alt="Looking up along the trunk of a tree into the sky" fill sizes="(min-width: 768px) 38vw, 92vw" className="bg-[linear-gradient(#c9dfe9,#eef3ea)] object-cover object-[40%_60%]" />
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

/** Plug-in: under the ground, the roots of three trees and the threads between them. */
export function PlugInWay() {
  return (
    <Stage id="web" label="Plug-in" flow tone={SYNC_TONES.earth} edges="none" seams={{ top: SYNC_TONES.light }} Scene={RootsScene} fallback={<Image src="/images/sync-with-nature/still-roots.webp" alt="" fill sizes="100vw" unoptimized className="object-cover" />}>
      <div className="mx-auto max-w-[96rem] pt-[52svh] pb-[30svh] text-[#f1e6cf]">
        <div className="max-w-[36rem] rounded-[0.6rem] bg-[rgb(18_13_9/0.5)] p-1 backdrop-blur-[3px]">
          <p className="font-label text-xs tracking-[0.34em] text-[#f2b45c]">02</p>
          <h2 className={cn(H2, "mt-4")}>{PLUG_IN.title}</h2>
          <p className="mt-8 font-display text-[clamp(1.4rem,1.1rem+1.2vw,2.3rem)] leading-[1.25] tracking-[-0.015em] text-balance">{PLUG_IN.teaser}</p>
          <p className={cn(READ, "mt-8 text-[#f1e6cf]/85")}>{PLUG_IN.walks}</p>
        </div>
        <dl className="mt-[22svh] grid max-w-[44rem] gap-px overflow-hidden rounded-[0.6rem] bg-[#f2b45c]/25 sm:grid-cols-2">
          {[PLUG_IN.day.start, PLUG_IN.day.steps[1], PLUG_IN.day.groups, PLUG_IN.day.lunch].map((t, i) => (
            <div key={t} className="bg-[rgb(18_13_9/0.82)] p-7">
              <dt className="sr-only">{i + 1}</dt>
              <dd className={cn(i ? READ : "font-display text-[clamp(1.4rem,1.1rem+1vw,2rem)] text-[#f2c98a]")}>{t}</dd>
            </div>
          ))}
        </dl>
        <a href="/plug-in" className="group mt-14 inline-flex items-center gap-4 font-label text-xs tracking-[0.3em] text-[#f2c98a] uppercase">
          Read more
          <span aria-hidden className="block h-px w-12 bg-current transition-all duration-500 group-hover:w-24" />
        </a>
      </div>
    </Stage>
  );
}
