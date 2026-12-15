"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/animations/gsap";
import { HMK, IB_INTRO, IB_ROUTES, IB_TONES, SDK } from "@/constants/innerBalance";
import { VSK } from "@/constants/syncWithNature";
import { cn } from "@/lib/cn";
import { GUTTER, H2, READ, useIntro } from "../sync/Light";
import { still } from "./gl";
import { CloudBand, MindLake, MuskDeer, TattvamLight } from "./Shaders";

/*
 * Inner Balance: a dive within. The page goes down through still water (the first dimension, VSK,
 * is the surface already crossed), clears the turbulent mind (Shwasa Dhyana Kriya), meets the
 * musk deer in the dark, and surfaces into light and sound (Hamsa Mandala Kriya, Tattvam Asi).
 */
export const LABEL = "font-label text-xs tracking-[0.34em] uppercase";
export const PAD = "py-[clamp(3rem,9svh,7rem)]";

export const Button = ({ href, children, dark, newTab }: { href: string; children: React.ReactNode; dark?: boolean; newTab?: boolean }) => (
  <a
    href={href}
    {...(newTab ? { target: "_blank", rel: "noopener" } : {})}
    className={cn(
      "inline-flex items-center gap-3 rounded-full border px-7 py-3 font-label text-xs tracking-[0.24em] uppercase transition-colors duration-300",
      dark ? "border-[#e8c27a]/70 text-[#f3dca8] hover:bg-[#e8c27a] hover:text-[#08161c]" : "border-[#0f2b33]/40 text-[#0f2b33] hover:bg-[#0f2b33] hover:text-[#eef0ea]",
    )}
  >
    {children}
    <span aria-hidden>→</span>
  </a>
);

/** Every "you" on the page in leaf green: the reader is the one diving within. */
export const You = ({ text, light }: { text: string; light?: boolean }) =>
  text.split(/\b(you)\b/i).map((part, i) =>
    i % 2 ? (
      <span key={i} className={light ? "text-[#4f7f4a]" : "text-[#b9dcb0]"}>
        {part}
      </span>
    ) : (
      part
    ),
  );

/* ---------------------------------------------------------------- I. the dive */

/** The lake of the mind. Scrolling stills the water until the moon is reflected whole. */
export function Dive() {
  const ref = useRef<HTMLElement>(null);
  const calm = useRef(0);
  useIntro(ref);
  useGSAP(
    () => {
      if (still()) {
        calm.current = 1;
        return;
      }
      gsap.to(calm, { current: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom bottom", scrub: 0.8 } });
      gsap.to("[data-words]", { opacity: 0, y: -50, ease: "none", scrollTrigger: { trigger: ref.current, start: "12% top", end: "32% top", scrub: true } });
      gsap.fromTo("[data-invite]", { opacity: 0, y: 30 }, { opacity: 1, y: 0, ease: "none", scrollTrigger: { trigger: ref.current, start: "36% top", end: "52% top", scrub: true } });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} data-tone={IB_TONES.deep} aria-label="Inner Balance Programs" className="relative h-[230svh] bg-[#08161c] text-[#dfe9e7] motion-reduce:h-auto">
      <div className="sticky top-0 h-svh overflow-hidden motion-reduce:relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,#123640_0%,#08161c_70%)]" />
        <MindLake calm={calm} />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[22svh] bg-gradient-to-t from-[#08161c] to-transparent" />

        <div className={cn("relative mx-auto flex h-full max-w-[96rem] flex-col justify-end pb-[26svh]", GUTTER)}>
          <div data-words className="md:pl-[7vw]">
            <h1 data-no-split className="font-display text-[clamp(1.45rem,0.8rem+1.9vw,2.9rem)] leading-[1.12]! tracking-[-0.005em] [text-shadow:0_2px_30px_rgb(3_12_16/0.6)]">
              <span className="block">
                Are <span className="text-[#b9dcb0]">YOU</span> on a lookout to dive <em className="font-[family-name:var(--font-accent)] text-[0.9em] tracking-[0.06em] text-[#e8c27a] not-italic">WITHIN</em>
              </span>
              <span className="block text-[#dfe9e7]/75">{IB_INTRO.lines[1]}</span>
              <span className="block">
                your very  <em className="font-[family-name:var(--font-accent)] text-[0.9em] tracking-[0.06em] text-[#e8c27a] not-italic">EXISTENCE</em>
              </span>
            </h1>
          </div>
          <p data-invite className="absolute inset-x-0 top-[44%] text-center font-serif text-[clamp(1.3rem,1rem+1.4vw,2.4rem)] leading-tight italic motion-reduce:static motion-reduce:mt-10 motion-reduce:text-left">
            <span className="block text-[#dfe9e7]/80"><You text={IB_INTRO.invite[0]} /></span>
            <span className="mt-3 block font-label text-[clamp(0.8rem,0.7rem+0.4vw,1.05rem)] tracking-[0.5em] text-[#e8c27a] not-italic uppercase">{IB_INTRO.invite[1]}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- II. three dimensions */

const DIMENSIONS = [
  { n: "I", name: VSK.name, line: null, href: "/vsk" },
  { n: "II", name: SDK.name, line: SDK.dimension, href: IB_ROUTES.sdk },
  { n: "III", name: HMK.name, line: HMK.dimension, href: IB_ROUTES.hmk },
] as const;

/** The depths ahead: each awakening one dimension further in. */
export function Dimensions() {
  return (
    <section data-tone={IB_TONES.deep} aria-label="Three dimensions of awakening" className={cn("relative bg-[#08161c] text-[#dfe9e7]", GUTTER)}>
      <ol className="mx-auto grid max-w-[96rem] gap-px py-[clamp(2.5rem,7svh,5rem)] md:grid-cols-3">
        {DIMENSIONS.map((d, i) => (
          <li key={d.n}>
            <a href={d.href} className="group relative flex h-full flex-col gap-6 border-t border-[#dfe9e7]/20 pt-6 pr-6 pb-4 transition-colors md:border-t-0 md:border-l md:pt-2 md:pl-8">
              <span aria-hidden className="absolute top-0 left-0 hidden h-full w-px origin-top scale-y-0 bg-[#e8c27a] transition-transform duration-700 group-hover:scale-y-100 md:block" />
              <span className="font-serif text-5xl text-[#e8c27a] italic" style={{ opacity: 0.45 + i * 0.25 }}>{d.n}</span>
              <span className={cn(LABEL, "text-[#dfe9e7]")}>{d.name}</span>
              {d.line && <span className="font-serif text-lg text-[#dfe9e7]/70 italic">{d.line}</span>}
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------------------------------------------------------------- III. Shwasa Dhyana Kriya */

/** Three wave lines, the restless patterns of the mind, that flatten as the reader goes on. */
function StillingLines() {
  const d = (amp: number, f: number) => {
    let s = "M0 50";
    for (let x = 0; x <= 600; x += 10) s += ` L${x} ${(50 + Math.sin((x / 600) * Math.PI * f) * amp * Math.sin((x / 600) * Math.PI)).toFixed(1)}`;
    return s;
  };
  return (
    <svg aria-hidden viewBox="0 0 600 100" preserveAspectRatio="none" className="h-24 w-full overflow-visible md:h-32">
      {[
        [38, 7],
        [30, 11],
        [24, 5],
      ].map(([a, f], i) => (
        <g key={i} data-wave style={{ transformOrigin: "50% 50%" }}>
          <path d={d(a, f)} fill="none" stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" opacity={0.85 - i * 0.22} />
        </g>
      ))}
    </svg>
  );
}

export function Shwasa() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (still()) return;
      gsap.fromTo("[data-wave]", { scaleY: 1 }, { scaleY: 0.03, ease: "none", stagger: 0.08, scrollTrigger: { trigger: "[data-lines]", start: "top 80%", end: "bottom 25%", scrub: true } });
      gsap.fromTo("[data-path-fill]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-path]", start: "top 70%", end: "bottom 60%", scrub: true } });
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el) =>
        gsap.fromTo(el, { opacity: 0.25 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 72%", end: "top 55%", scrub: true } }),
      );
    },
    { scope: ref },
  );
  return (
    <section ref={ref} id="sdk" data-tone={IB_TONES.pearl} aria-label={SDK.name} className={cn("relative bg-[#eef0ea] scroll-mt-24 text-[#0f2b33]", GUTTER)}>
      <div className={cn("mx-auto max-w-[96rem]", PAD)}>
        <p className={cn(LABEL, "text-[#3b7480]")}>II · {SDK.dimension}</p>
        <h2 className={cn(H2, "mt-6 max-w-[14ch]")}>{SDK.name}</h2>

        <div data-lines className="mt-[clamp(2rem,6svh,4rem)] grid items-center gap-10 md:grid-cols-12">
          <p className={cn(READ, "md:col-span-6")}>{SDK.summary}</p>
          <div className="text-[#3b7480] md:col-span-6">
            <StillingLines />
          </div>
        </div>

        <div className="mt-[clamp(3rem,9svh,6rem)] grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-[clamp(1.3rem,1rem+1vw,1.9rem)] leading-[1.45] italic md:sticky md:top-32">{SDK.initiation}</p>
          </div>
          <ol data-path className="relative md:col-span-6 md:col-start-7">
            <span aria-hidden className="absolute top-3 bottom-3 left-[0.45rem] w-px bg-[#0f2b33]/15" />
            <span aria-hidden data-path-fill className="absolute top-3 bottom-3 left-[0.45rem] w-px origin-top bg-[#b07d2a]" />
            {SDK.path.map((s, i) => (
              <li key={s} data-step className="relative flex gap-8 pb-[clamp(2rem,6svh,3.5rem)] last:pb-0">
                <span aria-hidden className={cn("relative mt-2 size-[0.95rem] shrink-0 rounded-full border border-[#b07d2a] bg-[#eef0ea]", i === SDK.path.length - 1 && "bg-[#b07d2a]")} />
                <span className="font-display text-[clamp(1.5rem,1.1rem+1.5vw,2.6rem)] leading-[1.1] tracking-[-0.02em]">{s}</span>
              </li>
            ))}
          </ol>
        </div>

        <figure className="mx-auto mt-[clamp(3.5rem,10svh,7rem)] max-w-[60rem] text-center">
          <blockquote className="font-serif text-[clamp(1.4rem,1rem+1.4vw,2.4rem)] leading-[1.4] text-balance italic">{SDK.contemplation}</blockquote>
        </figure>

        <div className="mt-[clamp(3rem,8svh,5rem)] flex flex-wrap items-end justify-between gap-8 border-t border-[#0f2b33]/15 pt-8">
          <p>
            <span className={cn(LABEL, "block text-[#3b7480]")}>{SDK.duration[0]}</span>
            <span className="mt-3 block max-w-[30rem] font-display text-[clamp(1.4rem,1.1rem+1vw,2rem)] leading-tight">{SDK.duration[1]}</span>
          </p>
          <div className="flex flex-wrap gap-4">
            <Button href={IB_ROUTES.sdk}>{SDK.cta}</Button>
            <Button href={IB_ROUTES.guidelines} newTab>{SDK.details}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- IV. the musk deer */

const PARABLE = HMK.summary.split(/(?<=\.)\s+/);

/** The parable: the deer gathers out of the dark, the musk glowing at its own navel. */
export function Musk() {
  const ref = useRef<HTMLElement>(null);
  const progress = useRef(0);
  useGSAP(
    () => {
      if (still()) return;
      gsap.to(progress, { current: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.utils.toArray<HTMLElement>("[data-line]").forEach((el) =>
        gsap.fromTo(el, { opacity: 0.12 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "top 50%", scrub: true } }),
      );
    },
    { scope: ref },
  );
  return (
    <section ref={ref} id="hmk" data-tone={IB_TONES.deep} aria-label={HMK.name} className="relative bg-[#08161c] scroll-mt-24 text-[#dfe9e7]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,#10303a_0%,#08161c_65%)]" />
        <MuskDeer progress={progress} />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[30svh] bg-gradient-to-b from-transparent to-[#08161c]" />
      </div>
      <div className={cn("relative -mt-[100svh] mx-auto max-w-[96rem]", GUTTER)}>
        <div className="flex min-h-svh flex-col justify-start pt-[18svh]">
          <p className={cn(LABEL, "text-[#e8c27a]")}>III · {HMK.dimension}</p>
          <h2 className={cn(H2, "mt-6 max-w-[14ch] text-[#dfe9e7]")}>{HMK.name}</h2>
        </div>
        <div className="space-y-[40svh] pb-[30svh]">
          {PARABLE.map((l, i) => (
            <p
              key={l}
              data-line
              data-no-split
              className={cn(
                "max-w-[26rem] font-serif text-[clamp(1.5rem,1.1rem+1.5vw,2.6rem)] leading-[1.3] italic [text-shadow:0_2px_24px_rgb(3_12_16/0.9)]",
                i % 2 ? "ml-auto text-right" : "",
                i === PARABLE.length - 1 && "text-[#f3dca8]",
              )}
            >
              <You text={l} />
            </p>
          ))}
          <div className="flex justify-center">
            <Button href={IB_ROUTES.hmk} dark>{HMK.cta}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- V. the mandala */

const f1 = (n: number) => n.toFixed(1);
/** A pointed lotus petal from radius r0 to r1, w wide, pointing up. */
const petal = (r0: number, r1: number, w: number) => {
  const l = r1 - r0;
  return `M0 ${f1(-r0)} C ${f1(w)} ${f1(-r0 - l * 0.28)} ${f1(w * 0.85)} ${f1(-r0 - l * 0.72)} 0 ${f1(-r1)} C ${f1(-w * 0.85)} ${f1(-r0 - l * 0.72)} ${f1(-w)} ${f1(-r0 - l * 0.28)} 0 ${f1(-r0)} Z`;
};
const ring = (n: number) => Array.from({ length: n }, (_, i) => i);
const tri = (r: number, rot: number) =>
  ring(3)
    .map((i) => {
      const a = ((i * 120 + rot - 90) * Math.PI) / 180;
      return `${f1(Math.cos(a) * r)},${f1(Math.sin(a) * r)}`;
    })
    .join(" ");

/**
 * The Mandala of the eighteen steps. Layers from the rim inward: a scalloped border, a ring of
 * ticks, eighteen great petals (each topic draws six), eighteen inner petals between them, a
 * hexagram, a small eight-petalled lotus and the bindu.
 */
export function Mandala() {
  return (
    <svg aria-hidden viewBox="-250 -250 500 500" className="mx-auto w-full max-w-[36rem] text-[#a8741f]">
      <g data-layer fill="none" stroke="currentColor">
        <circle r="238" strokeWidth="0.7" opacity="0.5" />
        <circle r="231" strokeWidth="0.5" opacity="0.35" />
        {ring(36).map((i) => (
          <path key={i} transform={`rotate(${i * 10})`} d="M-20 -231 A 20.2 20.2 0 0 1 20 -231" strokeWidth="0.6" opacity="0.45" />
        ))}
        {ring(72).map((i) => (
          <line key={i} transform={`rotate(${i * 5})`} y1="-200" y2={i % 4 ? "-205" : "-211"} strokeWidth="0.6" opacity="0.5" />
        ))}
        <circle r="198" strokeWidth="0.6" opacity="0.4" strokeDasharray="1 4" />
      </g>
      <g data-spin-a>
        {ring(18).map((i) => (
          <g key={i} transform={`rotate(${i * 20})`}>
            <path data-petal d={petal(96, 192, 26)} pathLength={1} fill="currentColor" fillOpacity="0.07" stroke="currentColor" strokeWidth="1.1" />
            <path data-petal-in d={petal(112, 176, 15)} fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.6" />
            <line data-petal-in y1="-104" y2="-184" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
            <circle data-seed cy="-218" r="3" fill="currentColor" />
          </g>
        ))}
      </g>
      <g data-spin-b>
        {ring(18).map((i) => (
          <path key={i} data-inner transform={`rotate(${i * 20 + 10})`} d={petal(84, 140, 14)} fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="0.7" />
        ))}
      </g>
      <g data-layer fill="none" stroke="currentColor">
        <circle r="88" fill="#fbf7ee" strokeWidth="1" />
        <circle r="80" strokeWidth="0.5" opacity="0.6" />
        <polygon data-draw pathLength={1} points={tri(76, 0)} strokeWidth="0.9" />
        <polygon data-draw pathLength={1} points={tri(76, 180)} strokeWidth="0.9" />
        <circle r="38" strokeWidth="0.7" />
        {ring(8).map((i) => (
          <path key={i} transform={`rotate(${i * 45})`} d={petal(8, 34, 9)} fill="currentColor" fillOpacity="0.14" strokeWidth="0.7" />
        ))}
        {ring(6).map((i) => (
          <circle key={i} transform={`rotate(${i * 60 + 30})`} cy="-62" r="2.2" fill="currentColor" stroke="none" />
        ))}
      </g>
      <circle data-bindu r="6" fill="currentColor" />
    </svg>
  );
}

export function MandalaJourney() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (still()) return;
      /* the mandala builds as the section passes: rim, star, inner petals, the eighteen, seeds */
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ref.current, start: "top 80%", end: "bottom 75%", scrub: 0.8 } });
      tl.fromTo("[data-layer]", { opacity: 0 }, { opacity: 1, stagger: 0.1, duration: 0.5 }, 0)
        .fromTo("[data-draw]", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.15, duration: 0.6 }, 0.2)
        .fromTo("[data-inner]", { opacity: 0 }, { opacity: 1, stagger: 0.03, duration: 0.5 }, 0.5)
        .fromTo("[data-petal]", { strokeDasharray: 1, strokeDashoffset: 1, fillOpacity: 0 }, { strokeDashoffset: 0, fillOpacity: 0.07, stagger: 0.08, duration: 0.6 }, 0.9)
        .fromTo("[data-petal-in]", { opacity: 0 }, { opacity: 0.6, stagger: 0.04, duration: 0.4 }, 1.3)
        .fromTo("[data-seed]", { opacity: 0, scale: 0, svgOrigin: "0 0" }, { opacity: 1, scale: 1, stagger: 0.08, duration: 0.3 }, 1.4);
      const spin = { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true };
      gsap.to("[data-spin-a]", { rotate: 30, svgOrigin: "0 0", ease: "none", scrollTrigger: spin });
      gsap.to("[data-spin-b]", { rotate: -40, svgOrigin: "0 0", ease: "none", scrollTrigger: spin });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} data-tone={IB_TONES.dawn} aria-label="The journey within the Mandala" className={cn("relative bg-[#fbf7ee] text-[#0f2b33]", GUTTER)}>
      <div className={cn("mx-auto grid max-w-[96rem] gap-12 md:grid-cols-12", PAD)}>
        <div className="md:col-span-6">
          <div data-mandala className="md:sticky md:top-[calc(50svh-17rem)]">
            <Mandala />
          </div>
        </div>
        <ol data-topics className="space-y-[clamp(3rem,14svh,9rem)] md:col-span-5 md:col-start-8 md:py-[16svh]">
          {HMK.topics.map((t, i) => (
            <li key={t.title}>
              <span className={cn(LABEL, "text-[#b07d2a]")}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-display text-[clamp(1.8rem,1.3rem+1.6vw,3rem)] leading-[1.05] tracking-[-0.03em]">{t.title}</h3>
              <p className={cn(READ, "mt-5 text-[#0f2b33]/80")}><You text={t.text} light /></p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- VI. Tattvam Asi */

const TAT_BODY = HMK.tattvam.text.replace(/\s*Know Thyself.*$/, "");
const TAT_LAST = HMK.tattvam.text.slice(TAT_BODY.length).trim();

/** Tattvam Asi: the self as light and sound, shown as sand gathering on a singing plate. */
export function Tattvam() {
  return (
    <section data-tone={IB_TONES.dawn} aria-label={HMK.tattvam.title} className={cn("relative bg-[#fbf7ee] text-[#2a1d0c]", GUTTER)}>
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_24%,black_76%,transparent)]">
        <Image src="/images/inner-balance/light-sky.webp" alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <div className="relative mx-auto grid max-w-[96rem] items-center gap-[clamp(2rem,5vw,5rem)] py-[clamp(2rem,6svh,4.5rem)] md:grid-cols-12">
        <div className="relative md:col-span-6">
          <div aria-hidden className="absolute inset-[-6%] rounded-full bg-[radial-gradient(circle,rgb(232_194_122/0.28)_0%,transparent_70%)]" />
          <div className="relative mx-auto aspect-square w-full max-w-[36rem] rounded-full bg-[radial-gradient(circle,#fffdf8_0%,#f6eedd_70%,#efe3c8_100%)] shadow-[0_30px_80px_-30px_rgb(120_80_20/0.35),inset_0_0_0_1px_rgb(168_116_31/0.25)]">
            <TattvamLight />
          </div>
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <p className={cn(LABEL, "text-[#a8741f]")}>Light · Sound</p>
          <h2 data-no-split className="mt-5 overflow-visible pr-[0.12em] pb-[0.08em] font-serif text-[clamp(3rem,1.6rem+4.4vw,6.4rem)] leading-[1.02] tracking-[-0.02em] italic">{HMK.tattvam.title}</h2>
          <p className={cn(READ, "mt-6 text-[#2a1d0c]/80")}>{TAT_BODY}</p>
          <p data-no-split className="mt-8 border-t border-[#a8741f]/30 pt-6 font-serif text-[clamp(1.35rem,1rem+1.1vw,2.1rem)] leading-[1.3] text-[#6b4a12] italic">{TAT_LAST}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- VII. Recharge Retreat */

export function Retreat() {
  return (
    <section data-tone={IB_TONES.sea} aria-label={HMK.retreat.title} className={cn("relative bg-[#0f2b33] text-[#dfe9e7]", GUTTER)}>
      <div className={cn("mx-auto grid max-w-[96rem] items-end gap-10 md:grid-cols-12", PAD)}>
        <div className="md:col-span-7">
          <p className={cn(LABEL, "text-[#e8c27a]")}>{HMK.retreat.title}</p>
          <p className="mt-6 flex items-baseline gap-5">
            <span className="font-display text-[clamp(6rem,3rem+12vw,15rem)] leading-[0.8] tracking-[-0.06em] text-[#e8c27a]">14</span>
            <span className="max-w-[22rem] font-serif text-[clamp(1.3rem,1rem+1vw,1.9rem)] leading-tight italic">{HMK.retreat.text}</span>
          </p>
          <p className="mt-6 text-sm text-[#dfe9e7]/65">{HMK.retreat.note}</p>
        </div>
        <div className="flex flex-wrap gap-4 md:col-span-5 md:justify-end">
          <Button href={IB_ROUTES.hmk} dark>{HMK.cta}</Button>
          <Button href={IB_ROUTES.guidelines} dark>{HMK.guide}</Button>
        </div>
      </div>
      <p className="mx-auto max-w-[96rem] pb-6 text-xs text-[#dfe9e7]/45">
        Musk deer: 3D scan by the Natural History Museum Vienna (NHMW-ZOO-MAMM-ST480), CC BY-NC 4.0, via Sketchfab.
      </p>
    </section>
  );
}


/* ---------------------------------------------------------------- edges */

export const DeepToPearl = () => <CloudBand from={IB_TONES.deep} to={IB_TONES.pearl} />;
export const PearlToDeep = () => <CloudBand from={IB_TONES.pearl} to={IB_TONES.deep} />;
export const DeepToDawn = () => <CloudBand from={IB_TONES.deep} to={IB_TONES.dawn} />;
export const DawnToSea = () => <CloudBand from={IB_TONES.dawn} to={IB_TONES.sea} />;
