"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/animations/gsap";
import { REVEAL_EVENT, isRevealed } from "@/components/layout/PageLoader";
import { Stage } from "@/components/layout/Stage";
import { SYNC_INTRO, SYNC_SLOTS, SYNC_TONES, VSK, type SyncPhotos, type SyncSlot } from "@/constants/syncWithNature";
import { cn } from "@/lib/cn";
import { CanopyScene, TrunkScene } from "@/three/sync/CanopyScene";

export const GUTTER = "px-[var(--space-gutter)]";
export const READ = "text-[clamp(1.04rem,0.97rem+0.34vw,1.24rem)] leading-[1.64] text-pretty";
export const H2 = "font-display text-[clamp(2.3rem,1.3rem+3.6vw,5.2rem)] leading-[1.02]! tracking-[-0.035em] text-balance";
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A picture that is only there once the Ashram has supplied it. */
export const Slot = ({ slot, photos, className, sizes }: { slot: SyncSlot; photos: SyncPhotos; className?: string; sizes: string }) =>
  photos[slot] ? (
    <div className={cn("relative overflow-hidden rounded-[0.5rem]", className)}>
      <Image src={`/images/sync-with-nature/${SYNC_SLOTS[slot].file}`} alt={SYNC_SLOTS[slot].alt} fill sizes={sizes} className="object-cover" />
    </div>
  ) : null;

/** Rings that swell and settle with the same breath as the canopy: 4 s in, 6 s out. */
export const BreathRings = ({ className }: { className?: string }) => (
  <div aria-hidden className={cn("relative aspect-square", className)}>
    {[1, 0.78, 0.56, 0.34].map((s, i) => (
      <span key={s} className="breath absolute inset-0 m-auto rounded-full border border-current" style={{ width: `${s * 100}%`, height: `${s * 100}%`, opacity: 0.25 + i * 0.18, animationDelay: `${i * 0.12}s` }} />
    ))}
    <span className="breath absolute inset-0 m-auto size-[14%] rounded-full bg-current opacity-80" />
  </div>
);

/** Looking up into the canopy: the light breathes. */
export function BreatheSection() {
  return (
    <Stage id="breathe" label="Sync with Nature" flow tone={SYNC_TONES.light} edges="none" Scene={CanopyScene} fallback={<Image src="/images/sync-with-nature/still-canopy.webp" alt="" fill sizes="100vw" unoptimized className="object-cover" />}>
      <Opening />
    </Stage>
  );
}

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

const ON_LEAVES = "text-[#fffaf0] [text-shadow:0_1px_2px_rgb(10_30_16/0.35),0_2px_28px_rgb(10_30_16/0.45)]";

function Opening() {
  const ref = useRef<HTMLDivElement>(null);
  const words = useRef<HTMLDivElement>(null);
  useIntro(ref);
  // the words go with the canopy, as the mist rises over it
  useGSAP(() => {
    gsap.fromTo(words.current, { opacity: 1, y: 0 }, { opacity: 0, y: -40, ease: "none", immediateRender: false, scrollTrigger: { trigger: ref.current, start: "bottom bottom", end: "bottom 55%", scrub: true } });
  });
  return (
    <div ref={ref} className="mx-auto max-w-[96rem] text-[#17301f]">
      <div ref={words} className={cn("relative flex min-h-svh flex-col justify-end pb-[10svh]", ON_LEAVES)}>
        <h1 data-no-split className="relative text-[clamp(3rem,1.4rem+6.4vw,8.6rem)] leading-[0.94]! tracking-[-0.045em]">
          <span className="block">{SYNC_INTRO.title[0]}</span>
          <span className="block font-serif text-[#f6e2a8] italic">{SYNC_INTRO.title[1]}</span>
        </h1>
        <div data-sub data-no-split className="relative mt-8 flex flex-wrap items-end justify-between gap-8">
          <p className={cn(READ, "max-w-[34rem]")}>
            {SYNC_INTRO.lines.map((l) => (
              <span key={l} className="block">{l}</span>
            ))}
          </p>
          <BreathRings className="w-16 text-[#fffaf0] md:w-20" />
        </div>
      </div>
      <div aria-hidden className="h-[34svh]" />
    </div>
  );
}

/** Vriksha Shwasa Kriya opens looking up along a trunk into the sun. */
export function VskOpening() {
  return (
    <Stage id="vsk" label="Vriksha Shwasa Kriya" flow tone={SYNC_TONES.light} edges="none" Scene={TrunkScene} fallback={<Image src="/images/sync-with-nature/still-trunk.webp" alt="" fill sizes="100vw" unoptimized className="object-cover" />}>
      <NurtureWords />
    </Stage>
  );
}

function NurtureWords() {
  const ref = useRef<HTMLDivElement>(null);
  useIntro(ref);
  return (
    <div ref={ref} className={cn("mx-auto flex min-h-[135svh] max-w-[96rem] flex-col justify-start pt-[26svh] pb-[30svh]", ON_LEAVES)}>
      <h1 data-no-split className="text-[clamp(2.8rem,1.4rem+5.6vw,7.6rem)] leading-[0.96]! tracking-[-0.045em]">
        <span className="block">{VSK.nurture[0]}</span>
        <span className="block font-serif text-[#f6e2a8] italic">{VSK.nurture[1]}</span>
      </h1>
      <blockquote data-sub data-no-split className="mt-10 max-w-[32rem] border-l border-white/50 pl-6 font-serif text-[clamp(1.15rem,1rem+0.6vw,1.6rem)] leading-[1.45] italic">
        {VSK.quote.map((l, i) => (
          <span key={l} className={cn("block", i === 3 && "mt-2 font-display not-italic text-[#f6e2a8]")}>{l}</span>
        ))}
      </blockquote>
    </div>
  );
}

/** Recharge Everyday: the touch, and the breath. */
export function RechargeSection({ photos }: { photos: SyncPhotos }) {
  return (
    <section data-tone={SYNC_TONES.light} aria-labelledby="recharge" className={cn("relative text-[#17301f]", GUTTER)}>
      <div className="mx-auto grid max-w-[96rem] gap-14 pt-[8svh] pb-[18svh] md:grid-cols-12 md:items-center">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[0.5rem] md:col-span-5">
          <Image src="/images/nature/hand-on-bark.jpg" alt="A hand resting on the bark of a tree" fill sizes="(min-width: 768px) 36vw, 92vw" className="object-cover" />
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <BreathRings className="mb-10 w-24 text-[#c08a2a]" />
          <h2 id="recharge" className="text-[clamp(1.8rem,1.2rem+2vw,3.2rem)] leading-[1.05]! tracking-[-0.03em]">{VSK.recharge.title}</h2>
          <p className={cn(READ, "mt-6")}>{VSK.recharge.text}</p>
          <Slot slot="practice" photos={photos} sizes="(min-width: 768px) 44vw, 92vw" className="mt-10 aspect-[3/2]" />
        </div>
      </div>
    </section>
  );
}

/** 72,000 nadis: fine lines spring from one centre as the section rises. */
function Nadis({ className }: { className?: string }) {
  const n = 144;
  return (
    <svg viewBox="-500 -500 1000 1000" aria-hidden className={className} fill="none" stroke="currentColor" strokeLinecap="round">
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        const r = 210 + ((i * 37) % 11) * 26;
        const bend = (i % 2 ? 1 : -1) * 0.5;
        const [x1, y1] = [Math.cos(a) * 70, Math.sin(a) * 70];
        const [cx, cy] = [Math.cos(a + bend * 0.3) * r * 0.6, Math.sin(a + bend * 0.3) * r * 0.6];
        const [x2, y2] = [Math.cos(a + bend * 0.2) * r, Math.sin(a + bend * 0.2) * r];
        return <path key={i} data-nadi pathLength={1} d={`M${x1.toFixed(1)} ${y1.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`} strokeWidth={i % 6 ? 0.8 : 1.6} strokeOpacity={i % 6 ? 0.45 : 0.85} />;
      })}
      <circle r={70} strokeWidth={1.2} />
      <circle r={30} fill="currentColor" fillOpacity={0.25} />
    </svg>
  );
}

export function OriginSection() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (still()) return;
      gsap.fromTo("[data-nadi]", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", stagger: { each: 0.004, from: "random" }, scrollTrigger: { trigger: ref.current, start: "top 70%", end: "center 45%", scrub: 0.8 } });
      gsap.fromTo("[data-burst]", { rotation: -8 }, { rotation: 8, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} data-tone={SYNC_TONES.gold} aria-labelledby="origin" className={cn("relative overflow-x-clip text-[#3b2508]", GUTTER)}>
      <div className="relative mx-auto flex min-h-[130svh] max-w-[70rem] flex-col items-center justify-center py-[14svh] text-center">
        <div data-burst className="pointer-events-none absolute top-1/2 left-1/2 size-[min(130vw,120svh)] -translate-x-1/2 -translate-y-1/2 text-[#b8701a]">
          <Nadis className="size-full" />
        </div>
        <p id="origin" className="relative font-label text-xs tracking-[0.34em] uppercase">{VSK.origin.title}</p>
        <h2 className="relative mt-6 text-[clamp(2.2rem,1.3rem+3.4vw,4.6rem)] leading-[1.02]! tracking-[-0.03em]">{VSK.origin.name}</h2>
        <p className="relative mt-5 font-serif text-[clamp(1.1rem,1rem+0.6vw,1.6rem)] italic">
          {VSK.origin.by}
          <span className="block">{VSK.origin.year}</span>
        </p>
        <p className={cn(READ, "relative mt-10 max-w-[38rem] rounded-[0.6rem] bg-[rgb(242_212_136/0.72)] p-2 backdrop-blur-[2px]")}>{VSK.origin.text}</p>
      </div>
    </section>
  );
}

const ICON = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;
/** Sun, leaf, breath and the two nadis round the seven centres. */
const STEP_ICONS = [
  <svg key="sun" viewBox="0 0 100 100" {...ICON}>
    <circle cx={50} cy={50} r={17} />
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      const r = i % 2 ? 34 : 42;
      const f = (v: number) => v.toFixed(2);
      return <path key={i} d={`M${f(50 + Math.cos(a) * 26)} ${f(50 + Math.sin(a) * 26)}L${f(50 + Math.cos(a) * r)} ${f(50 + Math.sin(a) * r)}`} />;
    })}
  </svg>,
  <svg key="tree" viewBox="0 0 100 100" {...ICON}>
    <path d="M50 92V38M50 60c-8-8-20-10-30-6M50 52c9-9 20-11 30-7M50 44c-4-10-12-16-22-17M50 40c5-10 12-15 22-16" />
    <path d="M18 54c-8 0-12-6-11-12c7 0 12 5 11 12zM82 45c8 1 12-5 12-11c-8-1-13 4-12 11zM28 27c-6-5-6-12-2-16c5 4 7 10 2 16zM72 24c5-6 4-13 0-16c-5 4-6 10 0 16zM50 38c-5-6-4-14 0-18c4 4 5 12 0 18z" />
    <path d="M50 92c-6 2-14 3-22 2M50 92c6 2 14 3 22 2" />
  </svg>,
  <svg key="you" viewBox="0 0 100 100" {...ICON}>
    <circle cx={50} cy={50} r={12} />
    <circle cx={50} cy={50} r={24} strokeOpacity={0.7} />
    <circle cx={50} cy={50} r={36} strokeOpacity={0.45} />
    <circle cx={50} cy={50} r={46} strokeOpacity={0.25} />
  </svg>,
  <svg key="chakra" viewBox="0 0 100 100" {...ICON}>
    <path d="M50 6V94" strokeOpacity={0.5} />
    <path d="M50 10C70 20 70 30 50 40S30 60 50 70S70 84 50 92" />
    <path d="M50 10C30 20 30 30 50 40S70 60 50 70S30 84 50 92" />
    {[12, 25, 38, 51, 64, 77, 90].map((y) => (
      <circle key={y} cx={50} cy={y} r={3.2} fill="currentColor" />
    ))}
  </svg>,
];

/** Sun → Tree → You → Chakra: one line of light, lit step by step. */
export function ScienceSection() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const steps = gsap.utils.toArray<HTMLElement>("[data-step]", ref.current!);
      const icons = gsap.utils.toArray<HTMLElement>("[data-icon]", ref.current!);
      const set = (k: number) => icons.forEach((el, i) => el.classList.toggle("is-on", i <= k));
      set(-1);
      steps.forEach((el, i) => ScrollTrigger.create({ trigger: el, start: "top 62%", end: "bottom 62%", onToggle: (s) => s.isActive && set(i), onLeaveBack: () => i === 0 && set(-1) }));
      gsap.fromTo("[data-beam]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-steps]", start: "top 62%", end: "bottom 62%", scrub: true } });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} data-tone={SYNC_TONES.light} aria-labelledby="science" className={cn("relative text-[#17301f]", GUTTER)}>
      <div className="mx-auto max-w-[96rem] pt-[16svh] pb-[10svh]">
        <h2 id="science" className={H2}>{VSK.science.title}</h2>
        <p className={cn(READ, "mt-6 max-w-[34rem]")}>{VSK.science.lead}</p>
      </div>
      <div data-steps className="relative mx-auto grid max-w-[96rem] grid-cols-[4.5rem_1fr] gap-x-6 pb-[18svh] md:grid-cols-12 md:gap-x-10">
        {/* the line of light */}
        <div aria-hidden className="col-start-1 row-span-4 row-start-1 md:col-span-1 md:col-start-4">
          <div className="sticky top-[30svh] mx-auto h-[40svh] w-px bg-[#2f6a45]/15">
            <div data-beam className="beam absolute inset-0 origin-top bg-[linear-gradient(#f2b23a,#e98b2a_60%,#7a3db8)]" />
          </div>
        </div>
        {VSK.science.steps.map(([name, text], i) => (
          <article key={name} data-step className="col-start-2 grid min-h-[70svh] items-center md:col-span-7 md:col-start-5 md:grid-cols-7 md:gap-10" style={{ gridRowStart: i + 1 }}>
            <div data-icon className="step-icon size-16 text-[#2f6a45] md:col-span-2 md:size-full md:max-w-[11rem]">{STEP_ICONS[i]}</div>
            <div className="md:col-span-5">
              <h3 className="font-label text-[clamp(1.6rem,1.2rem+1.4vw,2.6rem)] tracking-[0.22em]">{name}</h3>
              <p className={cn(READ, "mt-4")}>{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/** It's evident: the breath counted, the body balanced. */
export function EvidentSection() {
  const [intro, count, ...rest] = VSK.calm.text;
  return (
    <section data-tone={SYNC_TONES.leaf} aria-labelledby="evident" className={cn("relative text-[#eef1df]", GUTTER)}>
      <div className="mx-auto max-w-[96rem] pt-[18svh]">
        <h2 id="evident" className={cn(H2, "max-w-[14ch]")}>{VSK.evident}</h2>
      </div>
      <div className="mx-auto mt-[12svh] grid max-w-[96rem] gap-12 md:grid-cols-12">
        <h3 className="text-[clamp(1.8rem,1.2rem+2vw,3.2rem)] leading-[1.05]! tracking-[-0.03em] md:col-span-3">{VSK.calm.title}</h3>
        <div className="md:col-span-7 md:col-start-5">
          <p className={READ}>{intro}</p>
          <p data-no-split className="my-12 font-display text-[clamp(1.4rem,1.1rem+1.3vw,2.4rem)] leading-[1.35] tracking-[-0.015em] text-balance">
            {count.split(/(21,600|900|15)/).map((part, i) =>
              i % 2 ? (
                <span key={i} className="mx-1 inline-block text-[1.9em] leading-none tracking-[-0.04em] text-[#f2c55c]">{part}</span>
              ) : (
                <span key={i}>{part}</span>
              ),
            )}
          </p>
          {rest.map((t) => (
            <p key={t} className={cn(READ, "mt-6 text-[#eef1df]/85")}>{t}</p>
          ))}
        </div>
      </div>
      <div className="mx-auto grid max-w-[96rem] gap-12 py-[18svh] md:grid-cols-12 md:items-center">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[0.5rem] md:col-span-5">
          <Image src="/images/nature/canopy-light.jpg" alt="Morning sun through the leaves of a tree" fill sizes="(min-width: 768px) 38vw, 92vw" className="object-cover" />
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <h3 className="text-[clamp(1.8rem,1.2rem+2vw,3.2rem)] leading-[1.05]! tracking-[-0.03em]">{VSK.balance.title}</h3>
          {VSK.balance.text.map((t) => (
            <p key={t} className={cn(READ, "mt-6 text-[#eef1df]/85")}>{t}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
