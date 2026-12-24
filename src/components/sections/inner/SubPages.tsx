"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/animations/gsap";
import { GUIDELINES, HMK, HMK_FORM, IB_ROUTES, IB_TONES, SDK, SDK_FORM } from "@/constants/innerBalance";
import { COUNTRIES, STATES } from "@/constants/registerOptions";
import { RegistrationResult, Trap, useRegistration } from "@/components/forms/useRegistration";
import { HMK_REGISTER, SDK_REGISTER, type RegForm } from "@/constants/forms";
import { cn } from "@/lib/cn";
import { GUTTER, H2, READ, useIntro } from "../sync/Light";
import { still } from "./gl";
import { Button, LABEL, Mandala, PAD, You } from "./InnerSections";
import { CloudBand, TattvamLight } from "./Shaders";
import { EnergyColumn } from "./SubShaders";

/*
 * The pages behind Inner Balance. Shwasa Dhyana Kriya is the breath: dark water and a light that
 * breathes. Hamsa Mandala Kriya is the rising: a column of light with seven centres, the mandala of
 * eighteen steps, and light and sound. Both lead to the guidelines, and the guidelines to the form.
 */

const Back = ({ dark }: { dark?: boolean }) => (
  <a href="/inner-balance" className={cn("group inline-flex items-center gap-3 font-label text-xs tracking-[0.28em] uppercase", dark ? "text-[#dfe9e7]/70 hover:text-[#dfe9e7]" : "text-[#0f2b33]/60 hover:text-[#0f2b33]")}>
    <span aria-hidden className="transition-transform group-hover:-translate-x-1">←</span> Back
  </a>
);

/* ================================================================ SHWASA DHYANA KRIYA */

export function SdkBreath() {
  const ref = useRef<HTMLElement>(null);
  useIntro(ref);
  return (
    <section ref={ref} data-tone={IB_TONES.deep} aria-label={SDK.name} className="relative h-svh min-h-[36rem] overflow-hidden bg-[#08161c] text-[#dfe9e7] max-md:h-auto max-md:min-h-0">
      {/* phones: the photo is a block of its own and the title sits below it, never over the figure */}
      <div className="absolute inset-0 max-md:relative max-md:h-[68svh]">
        <Image src="/images/inner-balance/sdk-breath.webp" alt="A figure meditating under a tree in the morning light, breath flowing around them" fill priority sizes="(max-aspect-ratio: 16/9) 177vh, 100vw" className="object-cover object-[50%_45%]" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_right,rgba(8,22,28,0.85)_0%,rgba(8,22,28,0.45)_45%,rgba(8,22,28,0)_75%)] max-md:hidden" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[24svh] bg-gradient-to-t from-[#08161c] to-transparent max-md:h-[16svh]" />
      </div>
      <div className={cn("relative mx-auto flex h-full max-w-[96rem] flex-col justify-center max-md:-mt-6 max-md:pb-12", GUTTER)}>
        <p className={cn(LABEL, "text-[#e8c27a]")}>Inner Balance · II</p>
        <h1 data-no-split className="mt-6 max-w-[12ch] font-display text-[clamp(2.4rem,1.2rem+4vw,5.6rem)] leading-[1.02]! tracking-[-0.035em]">{SDK.name}</h1>
        <p className="mt-5 font-serif text-[clamp(1.15rem,1rem+0.7vw,1.6rem)] text-[#dfe9e7]/75 italic">{SDK.dimension}</p>
      </div>
    </section>
  );
}

/** The four cleansings of the initiation, each with a small sign drawn in line. */
const SIGNS = [
  // five senses: five points on a circle
  <g key="0">{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={Math.cos((i / 5) * Math.PI * 2 - Math.PI / 2) * 22} cy={Math.sin((i / 5) * Math.PI * 2 - Math.PI / 2) * 22} r="3.5" fill="currentColor" />)}<circle r="30" fill="none" stroke="currentColor" strokeWidth="0.8" /></g>,
  // the body cleansed: a vessel being filled
  <g key="1" fill="none" stroke="currentColor" strokeWidth="1"><path d="M-16 -26 C-26 0 -20 26 0 28 C20 26 26 0 16 -26 Z" /><path d="M-21 4 C-8 0 8 8 21 4" /><path d="M-19 14 C-6 10 8 18 19 14" opacity="0.6" /></g>,
  // the five elements: square, circle, triangle, crescent, point
  <g key="2" fill="none" stroke="currentColor" strokeWidth="1"><rect x="-26" y="-26" width="52" height="52" /><circle r="22" /><path d="M0 -18 L16 10 L-16 10 Z" /><path d="M-8 -2 A9 9 0 1 0 8 -2 A7 7 0 1 1 -8 -2" /><circle r="1.8" fill="currentColor" /></g>,
  // the journey far and near: a spiral inward
  <path key="3" fill="none" stroke="currentColor" strokeWidth="1" d={Array.from({ length: 120 }, (_, i) => { const a = i * 0.21, r = 30 - i * 0.24; return `${i ? "L" : "M"}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join(" ")} />,
];

export function SdkInitiation() {
  const ref = useRef<HTMLElement>(null);
  useIntro(ref);
  useGSAP(
    () => {
      if (still()) return;
      gsap.from("[data-clean]", { y: 50, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.14, scrollTrigger: { trigger: "[data-cleanings]", start: "top 78%" } });
      gsap.fromTo("[data-flow]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: "[data-cleanings]", start: "top 75%", end: "bottom 50%", scrub: true } });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} data-tone={IB_TONES.pearl} aria-label="The initiation" className={cn("relative bg-[#eef0ea] text-[#0f2b33]", GUTTER)}>
      <div className={cn("mx-auto max-w-[96rem]", PAD)}>
        <p className="max-w-[52rem] font-serif text-[clamp(1.35rem,1rem+1.2vw,2.2rem)] leading-[1.4] italic max-md:text-[1.15rem]">
          <You text={SDK.initiation} light />
        </p>
        <ol data-cleanings className="relative mt-[clamp(3rem,8svh,5rem)] grid gap-px md:grid-cols-4">
          <span aria-hidden className="absolute top-[3.25rem] right-[12%] left-[12%] hidden h-px bg-[#0f2b33]/12 md:block" />
          <span aria-hidden data-flow className="absolute top-[3.25rem] right-[12%] left-[12%] hidden h-px origin-left bg-[#b07d2a] md:block" />
          {SDK.path.map((s, i) => (
            <li key={s} data-clean className="relative flex flex-col items-center px-4 pb-6 text-center">
              <svg viewBox="-34 -34 68 68" aria-hidden className="relative size-[6.5rem] rounded-full bg-[#eef0ea] p-3 text-[#3b7480]">
                {SIGNS[i]}
              </svg>
              <span className={cn(LABEL, "mt-5 text-[0.65rem] text-[#b07d2a]")}>0{i + 1}</span>
              <span className="mt-3 font-display text-[clamp(1.3rem,1rem+0.9vw,1.9rem)] leading-tight tracking-[-0.02em]">{s}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Contemplation and meditation: two circles drawn together as the reader scrolls, until they overlap. */
export function SdkHandInHand() {
  const ref = useRef<HTMLElement>(null);
  const [lead, ...rest] = SDK.contemplation.split(/(?<=hand\.)\s+/);
  useGSAP(
    () => {
      if (still()) return;
      const st = { trigger: ref.current, start: "top 75%", end: "center 45%", scrub: true };
      const off = window.innerWidth < 768 ? 22 : 70; // phones: the circles stay inside the screen
      gsap.fromTo("[data-c-left]", { x: -off }, { x: 0, ease: "none", scrollTrigger: st });
      gsap.fromTo("[data-c-right]", { x: off }, { x: 0, ease: "none", scrollTrigger: st });
      gsap.fromTo("[data-c-meet]", { opacity: 0 }, { opacity: 1, ease: "none", scrollTrigger: { ...st, start: "top 45%" } });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} data-tone={IB_TONES.pearl} aria-label="Contemplation and meditation" className={cn("relative bg-[#eef0ea] text-[#0f2b33]", GUTTER)}>
      <div className={cn("mx-auto grid max-w-[96rem] items-center gap-12 md:grid-cols-12", PAD)}>
        <svg viewBox="-200 -110 400 220" aria-hidden className="w-full max-md:mx-auto max-md:w-[88%] md:col-span-6">
          <g data-c-left>
            <circle cx="-55" r="95" fill="#3b7480" fillOpacity="0.08" stroke="#3b7480" strokeWidth="1" />
            <text x="-95" y="5" textAnchor="middle" className="fill-[#3b7480] font-label text-[11px] tracking-[0.3em] uppercase">Contemplation</text>
          </g>
          <g data-c-right>
            <circle cx="55" r="95" fill="#b07d2a" fillOpacity="0.08" stroke="#b07d2a" strokeWidth="1" />
            <text x="95" y="5" textAnchor="middle" className="fill-[#b07d2a] font-label text-[11px] tracking-[0.3em] uppercase">Meditation</text>
          </g>
          <circle data-c-meet r="6" fill="#b07d2a" />
        </svg>
        <div className="md:col-span-5 md:col-start-8">
          <h2 className={H2}>{lead}</h2>
          <p className={cn(READ, "mt-6 text-[#0f2b33]/80")}>{rest.join(" ")}</p>
        </div>
      </div>
    </section>
  );
}

export function SdkRetreat() {
  return (
    <section data-tone={IB_TONES.sea} aria-label="Duration" className={cn("relative bg-[#0f2b33] text-[#dfe9e7]", GUTTER)}>
      <div className={cn("mx-auto grid max-w-[96rem] items-end gap-10 md:grid-cols-12", PAD)}>
        <div className="md:col-span-7">
          <p className={cn(LABEL, "text-[#e8c27a]")}>{SDK.duration[0]}</p>
          <p className="mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <span className="font-display text-[clamp(6rem,3rem+12vw,15rem)] leading-[0.8] tracking-[-0.06em] text-[#e8c27a]">3.5</span>
            <span className="max-w-[22rem] font-serif text-[clamp(1.3rem,1rem+1vw,1.9rem)] leading-tight italic max-md:text-[1.15rem]">{SDK.duration[1].replace(/^3\.5\s*/, "")}</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-6 md:col-span-5 md:justify-end">
          <Back dark />
          <Button href={IB_ROUTES.register} dark>
            {GUIDELINES.register}
          </Button>
        </div>
      </div>
    </section>
  );
}

export const SdkDeepToPearl = () => <CloudBand from={IB_TONES.deep} to={IB_TONES.pearl} />;
export const SdkPearlToSea = () => <CloudBand from={IB_TONES.pearl} to={IB_TONES.sea} />;

/* ================================================================ HAMSA MANDALA KRIYA */

const [CHAKRAS, CHAOS, JOURNEY] = HMK.topics;

/** One of the first two topics, laid over the column. */
const Topic = ({ t, attr }: { t: (typeof HMK.topics)[number]; attr: string }) => (
  <div {...{ [attr]: "" }} className="absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-0 motion-reduce:static motion-reduce:mb-10 motion-reduce:translate-y-0 motion-reduce:opacity-100">
    <h2 className="font-display text-[clamp(1.9rem,1.3rem+2vw,3.4rem)] leading-[1.05] tracking-[-0.03em]">{t.title}</h2>
    <p className={cn(READ, "mt-5 text-[#dfe9e7]/80")}>{t.text}</p>
  </div>
);

/** The rising: the column of light wakes centre by centre while the first two topics are read. */
export function HmkRising() {
  const ref = useRef<HTMLElement>(null);
  const rise = useRef(0.04);
  useIntro(ref);
  useGSAP(
    () => {
      if (still()) {
        rise.current = 1;
        return;
      }
      gsap.to(rise, { current: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom bottom", scrub: 0.8 } });
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom bottom", scrub: 0.6 } });
      tl.to("[data-h-title]", { opacity: 0, y: -40, duration: 0.6 }, 0.4)
        .fromTo("[data-h-a]", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6 }, 0.8)
        .to("[data-h-a]", { opacity: 0, y: -40, duration: 0.6 }, 2)
        .fromTo("[data-h-b]", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6 }, 2.4)
        .to({}, { duration: 0.8 });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} data-tone={IB_TONES.deep} aria-label={HMK.name} className="relative h-[320svh] bg-[#050b10] text-[#dfe9e7] motion-reduce:h-auto">
      <div className="sticky top-0 h-svh overflow-hidden motion-reduce:relative motion-reduce:h-auto">
        <div className="absolute inset-y-0 right-0 w-[48%] max-md:w-full max-md:opacity-50">
          <EnergyColumn rise={rise} />
        </div>
        <div className={cn("relative mx-auto grid h-full max-w-[96rem] items-center md:grid-cols-12", GUTTER)}>
          <div className="relative h-[60svh] md:col-span-6 motion-reduce:h-auto">
            <div data-h-title className="absolute inset-x-0 top-1/2 -translate-y-1/2 motion-reduce:static motion-reduce:mb-12 motion-reduce:translate-y-0">
              <p className={cn(LABEL, "text-[#e8c27a]")}>Inner Balance · III</p>
              <h1 data-no-split className="mt-6 max-w-[12ch] font-display text-[clamp(2.4rem,1.2rem+4vw,5.6rem)] leading-[1.02]! tracking-[-0.035em]">{HMK.name}</h1>
              <p className="mt-5 font-serif text-[clamp(1.15rem,1rem+0.7vw,1.6rem)] text-[#dfe9e7]/75 italic">{HMK.dimension}</p>
            </div>
            <Topic t={CHAKRAS!} attr="data-h-a" />
            <Topic t={CHAOS!} attr="data-h-b" />
          </div>
        </div>
      </div>
    </section>
  );
}

/** The journey: the eighteen-step mandala builds while the passage is read. */
export function HmkJourney() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (still()) return;
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ref.current, start: "top 75%", end: "bottom 70%", scrub: 0.8 } });
      tl.fromTo("[data-layer]", { opacity: 0 }, { opacity: 1, stagger: 0.1, duration: 0.5 }, 0)
        .fromTo("[data-draw]", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.15, duration: 0.6 }, 0.2)
        .fromTo("[data-inner]", { opacity: 0 }, { opacity: 1, stagger: 0.03, duration: 0.5 }, 0.5)
        .fromTo("[data-petal]", { strokeDasharray: 1, strokeDashoffset: 1, fillOpacity: 0 }, { strokeDashoffset: 0, fillOpacity: 0.07, stagger: 0.08, duration: 0.6 }, 0.9)
        .fromTo("[data-petal-in]", { opacity: 0 }, { opacity: 0.6, stagger: 0.04, duration: 0.4 }, 1.3)
        .fromTo("[data-seed]", { opacity: 0, scale: 0, svgOrigin: "0 0" }, { opacity: 1, scale: 1, stagger: 0.08, duration: 0.3 }, 1.4);
      // the count of steps follows the seeds
      const n = { v: 0 };
      tl.to(n, { v: 18, duration: 1.44, onUpdate: () => { const el = ref.current?.querySelector("[data-count]"); if (el) el.textContent = String(Math.round(n.v)); } }, 1.4);
      gsap.to("[data-spin-a]", { rotate: 30, svgOrigin: "0 0", ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} data-tone={IB_TONES.dawn} aria-label={JOURNEY!.title} className={cn("relative bg-[#fbf7ee] text-[#0f2b33]", GUTTER)}>
      <div className={cn("mx-auto grid max-w-[96rem] items-center gap-12 md:grid-cols-12", PAD)}>
        <div className="md:col-span-6">
          <Mandala />
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <p className="flex items-baseline gap-4">
            <span data-count className="font-display text-[clamp(5rem,3rem+7vw,10rem)] leading-[0.85] tracking-[-0.06em] text-[#a8741f] tabular-nums motion-reduce:hidden">0</span>
            <span className="hidden font-display text-[clamp(5rem,3rem+7vw,10rem)] leading-[0.85] tracking-[-0.06em] text-[#a8741f] motion-reduce:inline">18</span>
            <span className={cn(LABEL, "text-[#a8741f]")}>steps</span>
          </p>
          <h2 className={cn(H2, "mt-6")}>{JOURNEY!.title}</h2>
          <p className={cn(READ, "mt-6 text-[#0f2b33]/80")}>
            <You text={JOURNEY!.text} light />
          </p>
        </div>
      </div>
    </section>
  );
}

const TAT_BODY = HMK.tattvam.text.replace(/\s*Know Thyself.*$/, "");
const TAT_LAST = HMK.tattvam.text.slice(TAT_BODY.length).trim();

/** Tattvam Asi: the plate of light and sound fills the page, the words laid over it. */
export function HmkTattvam() {
  return (
    <section data-tone={IB_TONES.dawn} aria-label={HMK.tattvam.title} className={cn("relative overflow-hidden bg-[#fbf7ee] text-[#2a1d0c]", GUTTER)}>
      <div className={cn("relative mx-auto max-w-[96rem] text-center", PAD)}>
        <div aria-hidden className="absolute top-1/2 left-1/2 aspect-square w-[min(56rem,120vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#fffdf8_0%,#f6eedd_70%,rgba(251,247,238,0)_100%)] opacity-90">
          <div className="absolute inset-[8%] overflow-hidden rounded-full opacity-70 [mask-image:radial-gradient(circle,black_55%,transparent_72%)]">
            <TattvamLight />
          </div>
        </div>
        <div className="relative mx-auto max-w-[44rem] rounded-[2rem] bg-[#fbf7ee]/75 px-6 py-10 backdrop-blur-sm max-md:px-4 max-md:py-6">
          <h2 data-no-split className="overflow-visible pb-[0.08em] font-serif text-[clamp(3rem,1.6rem+4.4vw,6.4rem)] leading-[1.02] max-md:text-[2.4rem] tracking-[-0.02em] italic">{HMK.tattvam.title}</h2>
          <p className={cn(READ, "mt-6 text-[#2a1d0c]/80")}>{TAT_BODY}</p>
          <p data-no-split className="mt-8 max-md:mt-6 font-serif text-[clamp(1.35rem,1rem+1.1vw,2.1rem)] leading-[1.3] max-md:text-[1.15rem] text-[#6b4a12] italic">{TAT_LAST}</p>
        </div>
      </div>
    </section>
  );
}

export function HmkRetreat() {
  return (
    <section data-tone={IB_TONES.sea} aria-label={HMK.retreat.title} className={cn("relative bg-[#0f2b33] text-[#dfe9e7]", GUTTER)}>
      <div className={cn("mx-auto grid max-w-[96rem] items-end gap-10 md:grid-cols-12", PAD)}>
        <div className="md:col-span-7">
          <p className={cn(LABEL, "text-[#e8c27a]")}>{HMK.retreat.title}</p>
          <p className="mt-6 flex items-baseline gap-5">
            <span className="font-display text-[clamp(6rem,3rem+12vw,15rem)] leading-[0.8] tracking-[-0.06em] text-[#e8c27a]">14</span>
            <span className="max-w-[22rem] font-serif text-[clamp(1.3rem,1rem+1vw,1.9rem)] leading-tight italic max-md:text-[1.15rem]">{HMK.retreat.text}</span>
          </p>
          <p className="mt-6 text-sm text-[#dfe9e7]/65">{HMK.retreat.note}</p>
        </div>
        <div className="flex flex-wrap items-center gap-6 md:col-span-5 md:justify-end">
          <Back dark />
          <Button href={IB_ROUTES.hmkRegister} dark>
            {GUIDELINES.register}
          </Button>
        </div>
      </div>
    </section>
  );
}

export const HmkDeepToDawn = () => <CloudBand from={IB_TONES.deep} to={IB_TONES.dawn} />;
export const HmkDawnToSea = () => <CloudBand from={IB_TONES.dawn} to={IB_TONES.sea} />;

/* ================================================================ GUIDELINES */

export function Guidelines() {
  const ref = useRef<HTMLElement>(null);
  useIntro(ref);
  useGSAP(
    () => {
      if (still()) return;
      gsap.utils.toArray<HTMLElement>("[data-rule]").forEach((el) =>
        gsap.from(el, { opacity: 0, y: 24, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } }),
      );
    },
    { scope: ref },
  );
  return (
    <section ref={ref} data-tone={IB_TONES.pearl} aria-labelledby="gl-title" className={cn("relative min-h-svh bg-[#eef0ea] text-[#0f2b33]", GUTTER)}>
      <div className="mx-auto grid max-w-[96rem] gap-12 pt-[clamp(8rem,20svh,12rem)] pb-[clamp(3rem,9svh,7rem)] md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <p className={cn(LABEL, "text-[#3b7480]")}>{SDK.name}</p>
            <h1 id="gl-title" className={cn(H2, "mt-5")}>
              {GUIDELINES.title}
            </h1>
            <p className={cn(READ, "mt-6 text-[#0f2b33]/80")}>{GUIDELINES.intro}</p>
            <dl className="mt-10 grid grid-cols-2 gap-4">
              {[GUIDELINES.checkIn, GUIDELINES.checkOut].map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-white/60 p-5 ring-1 ring-[#0f2b33]/10">
                  <dt className={cn(LABEL, "text-[0.62rem] text-[#b07d2a]")}>{k}</dt>
                  <dd className="mt-2 font-display text-xl leading-tight">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Button href={IB_ROUTES.register}>{GUIDELINES.register}</Button>
              <a href={IB_ROUTES.sdk} className="font-label text-xs tracking-[0.28em] text-[#0f2b33]/60 uppercase hover:text-[#0f2b33]">
                ← {GUIDELINES.back}
              </a>
            </div>
          </div>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <p className="font-serif text-2xl text-[#3b7480] italic">{GUIDELINES.note}</p>
          <ol className="mt-8 divide-y divide-[#0f2b33]/10 border-y border-[#0f2b33]/10">
            {GUIDELINES.items.map((g, i) => (
              <li key={g} data-rule className="flex gap-6 py-5">
                <span className="w-8 shrink-0 font-display text-lg text-[#b07d2a] tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[1.05rem] leading-relaxed text-[#0f2b33]/85">
                  <You text={g} light />
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ REGISTRATION */

const FIELD = "w-full rounded-xl border border-[#0f2b33]/15 bg-white/70 px-4 py-3 text-[1rem] text-[#0f2b33] placeholder:text-[#0f2b33]/40 outline-none transition focus:border-[#b07d2a] focus:bg-white focus:ring-2 focus:ring-[#b07d2a]/20";

const Field = ({ name, label, type = "text", span, ...rest }: { name: string; label: string; type?: string; span?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) => (
  <label className={cn("block", span && "sm:col-span-2")}>
    <span className="mb-2 block font-label text-[0.65rem] tracking-[0.22em] text-[#0f2b33]/65 uppercase">{label}</span>
    <input name={name} type={type} placeholder={label} className={FIELD} {...rest} />
  </label>
);

const KRIYAS = {
  sdk: { form: SDK_REGISTER, text: SDK_FORM, back: IB_ROUTES.sdk, name: SDK.name },
  hmk: { form: HMK_REGISTER, text: HMK_FORM, back: IB_ROUTES.hmk, name: HMK.name },
} satisfies Record<string, { form: RegForm; text: { title: string; submit: string }; back: string; name: string }>;

/** The Ashram's own registration form, restyled. Sent and checked like every other form (constants/forms.ts). */
export function RegisterForm({ kriya = "sdk" }: { kriya?: keyof typeof KRIYAS }) {
  const k = KRIYAS[kriya];
  const ref = useRef<HTMLElement>(null);
  const { busy, result, submit, clear } = useRegistration(k.form);
  useIntro(ref);
  return (
    <section ref={ref} data-tone={IB_TONES.pearl} aria-labelledby="rg-title" className={cn("relative min-h-svh bg-[#eef0ea] text-[#0f2b33]", GUTTER)}>
      <div className="mx-auto grid max-w-[80rem] gap-12 pt-[clamp(8rem,20svh,12rem)] pb-[clamp(3rem,9svh,7rem)] md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <p className={cn(LABEL, "text-[#3b7480]")}>Registration</p>
            <h1 id="rg-title" className="mt-5 font-display text-[clamp(2rem,1.3rem+2.4vw,3.6rem)] leading-[1.04] tracking-[-0.03em]">
              {k.text.title}
            </h1>
            <a href={k.back} className="mt-8 inline-block font-label text-xs tracking-[0.28em] text-[#0f2b33]/60 uppercase hover:text-[#0f2b33]">
              ← {k.name}
            </a>
          </div>
        </div>
        <form onSubmit={submit} onChange={clear} className="relative grid gap-5 rounded-[2rem] bg-white/45 p-[clamp(1.25rem,3vw,2.5rem)] ring-1 ring-[#0f2b33]/10 sm:grid-cols-2 md:col-span-8">
          <Trap />
          <fieldset className="flex gap-3 sm:col-span-2">
            <legend className="sr-only">Gender</legend>
            {["Male", "Female"].map((g, i) => (
              <label key={g} className="cursor-pointer">
                <input type="radio" name="gender" value={g} defaultChecked={i === 0} className="peer sr-only" />
                <span className="inline-block rounded-full border border-[#0f2b33]/20 px-6 py-2.5 font-label text-xs tracking-[0.2em] uppercase transition peer-checked:border-[#0f2b33] peer-checked:bg-[#0f2b33] peer-checked:text-[#eef0ea] peer-focus-visible:ring-2 peer-focus-visible:ring-[#b07d2a]">
                  {g}
                </span>
              </label>
            ))}
          </fieldset>
          <Field name="first_name" label="First Name" required autoComplete="given-name" />
          <Field name="last_name" label="Last Name" required autoComplete="family-name" />
          <Field name="father_husband" label="Father/Husband Name" />
          <Field name="age" label="Age" required inputMode="numeric" />
          <Field name="email" label="E-Mail Address" required type="email" autoComplete="email" />
          <Field name="phone" label="Phone Number" required type="tel" autoComplete="tel" placeholder="Enter 10 Digit Phone Number" />
          <Field name="occupation" label="Occupation" />
          <Field name="emergency_no" label="Emergency No" required type="tel" placeholder="Incase of emergency, Contact Number" />
          <Field name="pan" label="PAN Card" autoComplete="off" />
          <Field name="house" label="H.No" />
          <Field name="street" label="St.No" autoComplete="street-address" />
          <Field name="city" label="City / Town" required autoComplete="address-level2" />
          <Field name="pincode" label="PIN Code" inputMode="numeric" autoComplete="postal-code" />
          <label className="block">
            <span className="mb-2 block font-label text-[0.65rem] tracking-[0.22em] text-[#0f2b33]/65 uppercase">State</span>
            <select name="state" defaultValue="" className={FIELD}>
              <option value="">
                Select State
              </option>
              {STATES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block font-label text-[0.65rem] tracking-[0.22em] text-[#0f2b33]/65 uppercase">Country</span>
            <select name="country" required defaultValue="India" className={FIELD}>
              <option value="" disabled>
                Select Country
              </option>
              {COUNTRIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className="block sm:col-span-2">
            <span className="mb-2 block font-label text-[0.65rem] tracking-[0.22em] text-[#0f2b33]/65 uppercase">Present Medical History</span>
            <textarea name="notes" rows={4} placeholder="Present Medical History: (If Any Please mention in detail)...." className={FIELD} />
          </label>
          <div className="sm:col-span-2">
            <button type="submit" disabled={busy} className="inline-flex items-center gap-3 rounded-full bg-[#0f2b33] px-8 py-3.5 font-label text-xs tracking-[0.26em] text-[#eef0ea] uppercase transition-colors hover:bg-[#b07d2a]">
              {busy ? "Please wait" : k.text.submit} <span aria-hidden>→</span>
            </button>
            <RegistrationResult form={k.form} result={result} />
          </div>
        </form>
      </div>
    </section>
  );
}
