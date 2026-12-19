"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/animations/gsap";
import { HW_CONTACT, HW_PROGRAMMES } from "@/constants/healthWellness";
import { EXTRA, NEW_LIFE, PH, TAMING } from "@/constants/healthPrograms";
import { cn } from "@/lib/cn";
import { still } from "../inner/gl";
import { GUTTER, H2, READ, useIntro } from "../sync/Light";
import { Cleanse, IndicatorInk } from "./Shaders";
import { FlaskCanvas } from "./Flask";

/*
 * The Curing Tree's programme pages. Each keeps the morning palette of Health & Wellness and has
 * its own idea: New Life is a dawn after the sea of toxins clears; Taming the Toxins is the
 * five elements of Ayurveda; pH Balance is the scale from acid to alkaline; Extra Services is a
 * menu of therapies.
 */
export const HP_ROUTES = {
  newLife: "/health-and-wellness/new-life",
  taming: "/health-and-wellness/taming-the-toxins",
  ph: "/health-and-wellness/ph-balance",
  extra: "/health-and-wellness/extra-services",
  register: "/register/extra-services",
} as const;

export const HP_TONES = { leaf: "#f4f1e4", sap: "#e6ecd9", grove: "#1d3a2a", dusk: "#1a1209" } as const;

const LABEL = "font-label text-xs tracking-[0.34em] uppercase";
const PAD = "py-[clamp(2.5rem,6svh,4.5rem)]";
const INK = "text-[#1d3a2a]";
/** Programmes that take bookings on thecuringtree.in: "Join" opens the guidelines page there. */
const GUIDELINES: Record<string, string> = Object.fromEntries(HW_PROGRAMMES.map((p) => [p.name, p.join]));
const join = (name: string) => GUIDELINES[name] ?? `mailto:${HW_CONTACT.email}?subject=${encodeURIComponent(`Join our program: ${name}`)}`;

const Leaf = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 16 16" aria-hidden className={cn("size-3.5 shrink-0", className)}>
    <path d="M2 14C2 7 7 2 14 2c0 7-5 12-12 12Z" fill="currentColor" />
  </svg>
);

/** The inclusions of a programme as a field of leaves, each appearing in turn. */
function Inclusions({ title, list, note }: { title: string; list: readonly string[]; note?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [kit, ...rest] = list;
  useGSAP(
    () => {
      if (still()) return;
      gsap.from("[data-inc]", { opacity: 0, y: 20, duration: 0.7, ease: "power3.out", stagger: 0.035, scrollTrigger: { trigger: ref.current, start: "top 75%" } });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} data-tone={HP_TONES.sap} aria-label={title} className={cn("relative bg-[#e6ecd9]", INK, GUTTER)}>
      <div className={cn("mx-auto max-w-[96rem]", PAD)}>
        <h2 className="max-w-[22ch] font-display text-[clamp(1.7rem,1rem+2.4vw,3.2rem)] leading-[1.08] tracking-[-0.02em]">{title}</h2>
        <p className="mt-5 max-w-[40rem] rounded-2xl bg-[#f4f1e4] px-5 py-4 font-serif text-lg text-[#8a5a12] italic ring-1 ring-[#b9741c]/25">{kit}</p>
        <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((x) => (
            <li key={x} data-inc className="flex items-baseline gap-3 border-b border-[#1d3a2a]/10 pb-3 text-[1.02rem]">
              <Leaf className="translate-y-0.5 text-[#2f6a45]" />
              {x}
            </li>
          ))}
        </ul>
        {note && <p className="mt-8 text-sm text-[#1d3a2a]/60">{note}</p>}
      </div>
    </section>
  );
}

function JoinBack({ name, join: label, back }: { name: string; join: string; back: string }) {
  return (
    <section data-tone={HP_TONES.grove} aria-label="Join" className={cn("relative bg-[#1d3a2a] text-[#f4f1e4]", GUTTER)}>
      <div className={cn("mx-auto flex max-w-[96rem] flex-wrap items-center justify-between gap-6", PAD)}>
        <a href="/health-and-wellness#programs" className="group inline-flex items-center gap-3 font-label text-xs tracking-[0.28em] text-[#f4f1e4]/70 uppercase hover:text-[#f4f1e4]">
          <span aria-hidden className="transition-transform group-hover:-translate-x-1">←</span> {back}
        </a>
        <a href={join(name)} {...(GUIDELINES[name] ? { target: "_blank", rel: "noreferrer" } : {})} className="inline-flex items-center gap-3 rounded-full bg-[#f2c98a] px-8 py-3.5 font-label text-xs tracking-[0.26em] text-[#1d3a2a] uppercase transition-colors hover:bg-[#f4f1e4]">
          {label} <span aria-hidden>→</span>
        </a>
      </div>
    </section>
  );
}

/** A row of tabs and the open panel, for passages the old site kept behind tabs. */
function Tabs({ tabs, tone = "#2f6a45" }: { tabs: readonly { name: string; paras: readonly string[] }[]; tone?: string }) {
  const [open, setOpen] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (still()) return;
      gsap.fromTo("[data-tabpanel] > *", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.06 });
    },
    { scope: ref, dependencies: [open] },
  );
  return (
    <div ref={ref}>
      <div role="tablist" className="flex flex-wrap gap-2">
        {tabs.map((t, i) => (
          <button
            key={t.name}
            role="tab"
            aria-selected={open === i}
            onClick={() => setOpen(i)}
            className="rounded-full border px-5 py-2 font-label text-[0.68rem] tracking-[0.2em] uppercase transition-colors"
            style={open === i ? { background: tone, borderColor: tone, color: "#f4f1e4" } : { borderColor: `${tone}55`, color: tone }}
          >
            {t.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" data-tabpanel key={open} className={cn("mt-8 max-w-[52rem] space-y-5 text-[#1d3a2a]/85", READ)}>
        {tabs[open]!.paras.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </div>
  );
}

/* ================================================================ NEW LIFE */

export function NewLifeHero() {
  const ref = useRef<HTMLElement>(null);
  useIntro(ref);
  useGSAP(
    () => {
      if (still()) return;
      gsap.to("[data-dawn]", { scale: 1.12, yPercent: 6, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} data-tone={HP_TONES.dusk} aria-label={NEW_LIFE.title} className="relative h-svh min-h-[36rem] overflow-hidden bg-[#1a1209] text-[#fbf3e2]">
      <div data-dawn className="absolute inset-0">
        <Image src="/images/health-wellness/new-life-dawn.webp" alt="" fill priority sizes="100vw" className="object-cover" />
      </div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#1a1209]/80 via-[#1a1209]/30 to-transparent" />
      <div className={cn("relative mx-auto flex h-full max-w-[96rem] flex-col justify-end pb-[12svh]", GUTTER)}>
        <p className={cn(LABEL, "text-[#f2c98a]")}>The Curing Tree · {NEW_LIFE.sub}</p>
        <h1 data-no-split className="mt-5 flex items-end gap-6 font-display leading-[0.9]! tracking-[-0.04em]">
          <span className="text-[clamp(7rem,4rem+12vw,16rem)] text-[#f2c98a]">3</span>
          <span className="pb-[0.3em] text-[clamp(2.4rem,1.4rem+4vw,5.6rem)]">{NEW_LIFE.title}</span>
        </h1>
        <p className="mt-6 max-w-[34rem] font-serif text-[clamp(1.2rem,1rem+0.8vw,1.7rem)] text-[#fbf3e2]/85 italic">{NEW_LIFE.wonder.title}</p>
      </div>
    </section>
  );
}

export function NewLifeRoot() {
  const ref = useRef<HTMLElement>(null);
  useIntro(ref);
  return (
    <section ref={ref} data-tone={HP_TONES.leaf} aria-label="The root cause" className={cn("relative bg-[#f4f1e4]", INK, GUTTER)}>
      <div className={cn("mx-auto grid max-w-[96rem] gap-10 md:grid-cols-12", PAD)}>
        <div className="md:col-span-7">
          <p className="font-serif text-[clamp(1.35rem,1rem+1.2vw,2.2rem)] leading-[1.35] italic">{NEW_LIFE.wonder.paras[0]}</p>
          <p className={cn(READ, "mt-6 text-[#1d3a2a]/80")}>{NEW_LIFE.wonder.paras[1]}</p>
        </div>
        <div className="relative aspect-[384/280] overflow-hidden rounded-[2rem] md:col-span-5">
          <Image src="/images/health-programs/nl-addiction.webp" alt="" fill sizes="(min-width: 768px) 40vw, 90vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}

const STAGES = ["birth", "infancy", "childhood", "adolescence", "adulthood", "Old age"];

/** The journey of life, from birth to old age, drawn as a rising and falling path as the reader scrolls. */
export function NewLifeJourney() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (still()) return;
      const st = { trigger: ref.current, start: "top 70%", end: "center 40%", scrub: true };
      gsap.fromTo("[data-life]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", scrollTrigger: st });
      gsap.from("[data-stage]", { opacity: 0, y: 14, stagger: 0.15, ease: "none", scrollTrigger: st });
    },
    { scope: ref },
  );
  const pts = STAGES.map((_, i) => [60 + i * 176, 150 - Math.sin((i / (STAGES.length - 1)) * Math.PI) * 100] as const);
  const d = pts.map(([x, y], i) => (i ? `S${x - 88},${y} ${x},${y}` : `M${x},${y}`)).join(" ");
  return (
    <section ref={ref} data-tone={HP_TONES.leaf} aria-label={NEW_LIFE.journey.title} className={cn("relative bg-[#f4f1e4]", INK, GUTTER)}>
      <div className={cn("mx-auto max-w-[96rem]", PAD)}>
        <h2 className={H2}>{NEW_LIFE.journey.title}</h2>
        <svg viewBox="0 0 1000 200" aria-hidden className="mt-8 w-full overflow-visible">
          <path d={d} fill="none" stroke="#1d3a2a" strokeOpacity="0.12" strokeWidth="1.5" />
          <path data-life d={d} fill="none" stroke="#b9741c" strokeWidth="2" pathLength={1} strokeDasharray="1" />
          {pts.map(([x, y], i) => (
            <g key={STAGES[i]} data-stage>
              <circle cx={x} cy={y} r="6" fill="#f4f1e4" stroke="#b9741c" strokeWidth="2" />
              <text x={x} y={y + 30} textAnchor="middle" className="fill-[#1d3a2a] font-label text-[13px] tracking-[0.15em] uppercase">
                {STAGES[i]}
              </text>
            </g>
          ))}
        </svg>
        <p className={cn(READ, "mt-10 max-w-[52rem] text-[#1d3a2a]/85")}>{NEW_LIFE.journey.text}</p>
        <div className="mt-12 grid gap-6 rounded-[2rem] bg-[#e6ecd9]/70 p-[clamp(1.5rem,4vw,3rem)] md:grid-cols-12">
          <div className="relative aspect-[384/280] overflow-hidden rounded-[1.5rem] md:col-span-4">
            <Image src="/images/health-programs/nl-service.webp" alt="" fill sizes="(min-width: 768px) 30vw, 90vw" className="object-cover" />
          </div>
          <div className="md:col-span-8 md:self-center">
            <p className="font-display text-[clamp(2rem,1.4rem+2vw,3.4rem)] leading-none text-[#b9741c]">{NEW_LIFE.why.title}</p>
            <p className={cn(READ, "mt-5 text-[#1d3a2a]/85")}>{NEW_LIFE.why.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** The sea of toxins: the clouded water of the main page again, clearing as the signals are read. */
export function NewLifeSea() {
  const ref = useRef<HTMLElement>(null);
  const clear = useRef(0);
  const signals = useMemo(() => NEW_LIFE.signals.text.replace(/[….\s]+$/, "").split(/\s*,\s*/), []);
  useGSAP(
    () => {
      if (still()) {
        clear.current = 1;
        return;
      }
      gsap.to(clear, { current: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 60%", end: "bottom 60%", scrub: 0.8 } });
      gsap.from("[data-signal]", { opacity: 0, scale: 0.8, stagger: 0.04, ease: "back.out(2)", duration: 0.5, scrollTrigger: { trigger: "[data-signals]", start: "top 80%" } });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} data-tone={HP_TONES.sap} aria-label={NEW_LIFE.sea.title} className={cn("relative overflow-hidden bg-[#e6ecd9]", INK, GUTTER)}>
      <div className="absolute inset-0 opacity-70">
        <Cleanse clear={clear} />
      </div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[#f4f1e4] via-transparent to-[#e6ecd9]" />
      <div className={cn("relative mx-auto grid max-w-[96rem] gap-10 md:grid-cols-12", PAD)}>
        <div className="rounded-[2rem] bg-[#f4f1e4]/85 p-[clamp(1.5rem,3vw,2.5rem)] backdrop-blur md:col-span-6">
          <h2 className={H2}>{NEW_LIFE.sea.title}</h2>
          <p className={cn(READ, "mt-6 text-[#1d3a2a]/85")}>{NEW_LIFE.sea.text}</p>
        </div>
        <div className="rounded-[2rem] bg-[#f4f1e4]/85 p-[clamp(1.5rem,3vw,2.5rem)] backdrop-blur md:col-span-6">
          <div className="relative -mx-[clamp(1.5rem,3vw,2.5rem)] -mt-[clamp(1.5rem,3vw,2.5rem)] mb-6 aspect-[16/7] overflow-hidden rounded-t-[2rem]">
            <Image src="/images/health-programs/nl-stress.webp" alt="" fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" />
          </div>
          <h2 className="font-display text-[clamp(1.6rem,1.1rem+1.6vw,2.6rem)] leading-tight tracking-[-0.02em]">{NEW_LIFE.signals.title}</h2>
          <ul data-signals className="mt-6 flex flex-wrap gap-2">
            {signals.map((s) => (
              <li key={s} data-signal className="rounded-full bg-[#5c4a2e]/10 px-4 py-1.5 text-[0.95rem] text-[#4a3a22]">
                {s}
              </li>
            ))}
          </ul>
          <p className="mt-8 font-display text-[clamp(1.4rem,1rem+1.2vw,2.2rem)] text-[#2f6a45]">{NEW_LIFE.signals.close}</p>
        </div>
      </div>
    </section>
  );
}

export const NewLifeMore = () => <Inclusions title={NEW_LIFE.more.title} list={NEW_LIFE.more.list} />;
export const NewLifeJoin = () => <JoinBack name="New Life" join={NEW_LIFE.join} back={NEW_LIFE.back} />;

/* ================================================================ TAMING THE TOXINS */

/** The five elements as their traditional signs: square, crescent, triangle, circle, point. */
const ELEMENT_SIGN = [
  { color: "#b9741c", img: "/images/health-programs/el-earth.webp", sign: <rect x="-22" y="-22" width="44" height="44" /> },
  { color: "#3b7480", img: "/images/health-programs/el-water.webp", sign: <path d="M-24 -4 A24 24 0 0 0 24 -4 A20 16 0 0 1 -24 -4 Z" /> },
  { color: "#c2512b", img: "/images/health-programs/el-fire.webp", sign: <path d="M0 -24 L24 18 L-24 18 Z" /> },
  { color: "#6f8f9c", img: "/images/health-programs/el-air.webp", sign: <circle r="22" /> },
  { color: "#6b5aa8", img: "/images/health-programs/el-space.webp", sign: <circle r="5" /> },
];

export function TamingHero() {
  const ref = useRef<HTMLElement>(null);
  useIntro(ref);
  useGSAP(
    () => {
      if (still()) return;
      gsap.to("[data-wheel]", { rotate: 360, svgOrigin: "0 0", duration: 120, repeat: -1, ease: "none" });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} data-tone={HP_TONES.leaf} aria-label={TAMING.title} className={cn("relative min-h-svh overflow-hidden bg-[radial-gradient(ellipse_at_75%_45%,#f6e2b4_0%,#f4f1e4_55%)]", INK, GUTTER)}>
      <svg viewBox="-160 -160 320 320" aria-hidden className="absolute top-1/2 right-[2vw] w-[min(80svh,50vw)] -translate-y-1/2 max-md:top-[28%] max-md:right-1/2 max-md:w-[90vw] max-md:translate-x-1/2 max-md:opacity-50">
        <g data-wheel>
          <circle r="140" fill="none" stroke="#b9741c" strokeOpacity="0.25" />
          <circle r="96" fill="none" stroke="#b9741c" strokeOpacity="0.2" strokeDasharray="2 5" />
        </g>
        {/* the five elements, each a photograph in a circle ringed in its colour, with its sign */}
        {ELEMENT_SIGN.map((e, i) => {
          const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
          const x = Math.cos(a) * 112, y = Math.sin(a) * 112;
          return (
            <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
              <clipPath id={`el-${i}`}>
                <circle r="34" />
              </clipPath>
              <image href={e.img} x="-46" y="-36" width="92" height="72" preserveAspectRatio="xMidYMid slice" clipPath={`url(#el-${i})`} />
              <circle r="34" fill="none" stroke={e.color} strokeWidth="2" />
              <g transform="translate(26 26) scale(0.32)" fill={e.color} stroke="#fbf3e2" strokeWidth="4">
                <circle r="30" fill="#fbf3e2" stroke={e.color} strokeWidth="3" />
                {e.sign}
              </g>
            </g>
          );
        })}
        <text textAnchor="middle" y="10" className="fill-[#8a5a12] text-[30px]">ॐ</text>
      </svg>
      <div className="relative mx-auto flex min-h-svh max-w-[96rem] flex-col justify-center py-[16svh]">
        <p className={cn(LABEL, "text-[#2f6a45]")}>The Curing Tree · {TAMING.days}</p>
        <h1 data-no-split className="mt-6 max-w-[12ch] font-display text-[clamp(2.6rem,1.4rem+4.4vw,6rem)] leading-[1]! tracking-[-0.035em]">{TAMING.title}</h1>
        <p className="mt-5 font-serif text-[clamp(1.2rem,1rem+0.8vw,1.7rem)] text-[#8a5a12] italic">{TAMING.sub}</p>
      </div>
    </section>
  );
}

/** The two verses of the Charaka Samhita, in Devanagari, with their meaning. */
export function TamingVerses() {
  return (
    <section data-tone={HP_TONES.leaf} aria-label="Charaka Samhita" className={cn("relative bg-[#f4f1e4]", INK, GUTTER)}>
      <div className={cn("mx-auto grid max-w-[96rem] gap-6 md:grid-cols-2", PAD)}>
        {TAMING.verses.map((v) => (
          <figure key={v.ref} className="rounded-[2rem] bg-white/55 p-[clamp(1.5rem,3vw,2.5rem)] ring-1 ring-[#b9741c]/20">
            <blockquote lang="sa" className="font-serif text-[clamp(1.4rem,1.1rem+1vw,2rem)] leading-[1.5] whitespace-pre-line text-[#8a5a12]">
              {v.sa}
            </blockquote>
            <p className={cn(READ, "mt-6 text-[#1d3a2a]/85")}>{v.en}</p>
            <figcaption className={cn(LABEL, "mt-5 text-[0.62rem] text-[#2f6a45]")}>{v.ref}</figcaption>
          </figure>
        ))}
        <p className={cn(READ, "text-[#1d3a2a]/85 md:col-span-2 md:max-w-[60rem]")}>{TAMING.intro}</p>
      </div>
    </section>
  );
}

/** Ama: how undigested food becomes the mother of disease, in three steps that light in turn. */
export function TamingAma() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (still()) return;
      gsap.utils.toArray<HTMLElement>("[data-ama]").forEach((el) =>
        gsap.fromTo(el, { opacity: 0.25 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "top 55%", scrub: true } }),
      );
    },
    { scope: ref },
  );
  return (
    <section ref={ref} data-tone={HP_TONES.sap} aria-label={TAMING.ama.title} className={cn("relative bg-gradient-to-b from-[#f4f1e4] to-[#e6ecd9]", INK, GUTTER)}>
      <div className={cn("mx-auto grid max-w-[96rem] gap-10 md:grid-cols-12", PAD)}>
        <h2 className={cn(H2, "md:col-span-5")}>{TAMING.ama.title}</h2>
        <ol className="space-y-6 md:col-span-6 md:col-start-7">
          {TAMING.ama.steps.map((s, i) => (
            <li key={s} data-ama className="flex gap-5">
              <span className="font-display text-3xl text-[#b9741c] tabular-nums">0{i + 1}</span>
              <p className={cn(READ, "text-[#1d3a2a]/85")}>{s}</p>
            </li>
          ))}
        </ol>
        <div className={cn(READ, "space-y-5 text-[#1d3a2a]/85 md:col-span-7")}>
          {TAMING.program.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The six filters of the body, behind tabs as on the old page. */
export function TamingOrgans() {
  return (
    <section data-tone={HP_TONES.sap} aria-label="The filters of the body" className={cn("relative bg-[#e6ecd9]", INK, GUTTER)}>
      <div className={cn("mx-auto max-w-[96rem]", PAD)}>
        <p className="mb-8 font-serif text-2xl text-[#2f6a45] italic">{TAMING.simple}</p>
        <Tabs tabs={TAMING.organs} />
      </div>
    </section>
  );
}

export function TamingPanchakarma() {
  return (
    <section data-tone={HP_TONES.leaf} aria-label={TAMING.panchakarma.label} className={cn("relative bg-gradient-to-b from-[#e6ecd9] to-[#f4f1e4]", INK, GUTTER)}>
      <div className={cn("mx-auto grid max-w-[96rem] gap-10 md:grid-cols-12", PAD)}>
        <div className="md:col-span-5">
          <p className={cn(LABEL, "text-[#b9741c]")}>{TAMING.panchakarma.label}</p>
          <h2 className="mt-5 font-display text-[clamp(1.8rem,1.2rem+2vw,3.2rem)] leading-[1.08] tracking-[-0.02em]">{TAMING.panchakarma.title}</h2>
        </div>
        <div className={cn(READ, "space-y-5 text-[#1d3a2a]/85 md:col-span-7")}>
          {/* the old page's last paragraph introduced a list of therapies shown only as pictures; it is left out */}
          {TAMING.panchakarma.paras.slice(0, 4).map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Panchabhuta: five cards, one for each element, each with its sign. */
export function TamingElements() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (still()) return;
      gsap.from("[data-el]", { y: 50, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.1, scrollTrigger: { trigger: ref.current, start: "top 70%" } });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} data-tone={HP_TONES.leaf} aria-label="Panchabhuta" className={cn("relative bg-[#f4f1e4]", INK, GUTTER)}>
      <div className={cn("mx-auto max-w-[96rem]", PAD)}>
        <p className={cn(READ, "max-w-[56rem] text-[#1d3a2a]/85")}>{TAMING.panchabhuta}</p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {TAMING.elements.map((e, i) => (
            <li key={e.name} data-el className="overflow-hidden rounded-[1.75rem] pb-6 ring-1" style={{ background: `${ELEMENT_SIGN[i]!.color}12`, boxShadow: `inset 0 0 0 1px ${ELEMENT_SIGN[i]!.color}30` }}>
              <div className="relative aspect-[4/3]">
                <Image src={ELEMENT_SIGN[i]!.img} alt="" fill sizes="(min-width: 1024px) 18vw, 45vw" className="object-cover" />
              </div>
              <div className="px-6">
              <svg viewBox="-30 -30 60 60" aria-hidden className="-mt-7 relative size-14 rounded-full bg-[#fbf3e2] p-2" fill={ELEMENT_SIGN[i]!.color} fillOpacity="0.18" stroke={ELEMENT_SIGN[i]!.color} strokeWidth="1.6">
                {ELEMENT_SIGN[i]!.sign}
              </svg>
              <h3 className="mt-5 font-display text-2xl tracking-[-0.02em]" style={{ color: ELEMENT_SIGN[i]!.color }}>
                {e.name}
              </h3>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-[#1d3a2a]/80">{e.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <ul aria-label="Tridosha" className="mt-14 grid grid-cols-3 gap-3 md:gap-5">
          {["kapha", "pitta", "vata"].map((d) => (
            <li key={d} className="relative aspect-[77/45] overflow-hidden rounded-[1.5rem]">
              <Image src={`/images/health-programs/dosha-${d}.webp`} alt={d} fill sizes="33vw" className="object-cover" />
            </li>
          ))}
        </ul>
        <div className={cn(READ, "mt-10 grid gap-6 text-[#1d3a2a]/85 md:grid-cols-3")}>
          {TAMING.tridosha.map((p, i) => (
            <p key={p} className={i === 2 ? "font-serif text-[1.3em] leading-snug text-[#2f6a45] italic" : undefined}>
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

export const TamingMore = () => <Inclusions title={TAMING.more.title} list={TAMING.more.list} note={TAMING.more.note} />;
export const TamingJoin = () => <JoinBack name="Taming the Toxins" join={TAMING.join} back={TAMING.back} />;

/* ================================================================ pH BALANCE */

/** The colours of a universal indicator, 0 to 14. */
const PH_COLORS = ["#d7263d", "#e8432e", "#f2672a", "#f7932b", "#f9b92c", "#f3d230", "#c7d93a", "#7fc241", "#3fae58", "#249e86", "#1e8bb0", "#2a6fc0", "#3e54b8", "#55409f", "#5b2f86"];
const phColor = (v: number) => PH_COLORS[Math.max(0, Math.min(14, Math.round(v)))]!;
const phWord = (v: number) => (v < 6.95 ? "Acidic" : v > 7.05 ? "Alkaline" : "Neutral");

/** The pH scale: drag along it. The stomach (2), neutral (7) and the body's fluids (7.35 to 7.45) are marked. */
function PhScale({ dark, onValue }: { dark?: boolean; onValue?: (v: number) => void }) {
  const [v, setV] = useState(7.4);
  const marks = [
    { at: 2, label: "Stomach ~2" },
    { at: 7, label: "Neutral 7" },
    { at: 7.4, label: "7.35 – 7.45" },
  ];
  return (
    <div>
      <div className="relative">
        <div className="h-5 rounded-full" style={{ background: `linear-gradient(90deg, ${PH_COLORS.join(",")})` }} />
        <input type="range" min={0} max={14} step={0.05} value={v} onChange={(e) => { setV(+e.target.value); onValue?.(+e.target.value); }} aria-label="pH value" className="absolute inset-0 h-5 w-full cursor-pointer opacity-0" />
        <span aria-hidden className="pointer-events-none absolute top-1/2 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white shadow-lg transition-colors" style={{ left: `${(v / 14) * 100}%`, background: phColor(v) }} />
        {marks.map((m, i) => (
          <span key={m.label} aria-hidden className={cn("absolute font-label text-[0.6rem] tracking-[0.15em] whitespace-nowrap uppercase", i === 2 ? "top-8" : "-top-6", dark ? "text-white/70" : "text-[#1d3a2a]/60")} style={{ left: `${(m.at / 14) * 100}%`, transform: "translateX(-50%)" }}>
            {m.label}
          </span>
        ))}
      </div>
      <div className={cn("mt-14 flex items-baseline gap-4", dark ? "text-white" : INK)}>
        <span className="font-display text-[clamp(3rem,2rem+3vw,5rem)] leading-none tabular-nums" style={{ color: phColor(v) }}>
          {v.toFixed(2)}
        </span>
        <span className={LABEL}>{phWord(v)}</span>
      </div>
      <div className={cn("mt-3 flex justify-between font-label text-[0.6rem] tracking-[0.2em] uppercase", dark ? "text-white/55" : "text-[#1d3a2a]/50")}>
        <span>0 · Acid</span>
        <span>14 · Alkaline</span>
      </div>
    </div>
  );
}

const rgb = (hex: string): [number, number, number] => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number];

export function PhHero() {
  const ref = useRef<HTMLElement>(null);
  const tint = useRef(rgb(phColor(7.4)));
  useIntro(ref);
  return (
    <section ref={ref} data-tone={HP_TONES.leaf} aria-label={PH.title} className={cn("relative overflow-hidden bg-[#f4f1e4]", INK, GUTTER)}>
      <IndicatorInk tint={tint} />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_45%,#f4f1e4_10%,transparent_55%)]" />
      <div className="relative mx-auto grid min-h-svh max-w-[96rem] items-center gap-12 pt-[13svh] pb-[8svh] md:grid-cols-12">
        <div className="md:col-span-6">
          <p className={cn(LABEL, "text-[#2f6a45]")}>The Curing Tree · {PH.days}</p>
          <h1 data-no-split className="mt-6 font-display text-[clamp(2.6rem,1.4rem+4.4vw,6rem)] leading-[1]! tracking-[-0.035em]">{PH.title}</h1>
          <p className="mt-5 font-serif text-[clamp(1.2rem,1rem+0.8vw,1.7rem)] text-[#8a5a1c] italic">{PH.sub}</p>
        </div>
        <div className="relative md:col-span-6 md:col-start-7">
          <div aria-hidden className="h-[clamp(18rem,48svh,30rem)]">
            <FlaskCanvas tint={tint} />
          </div>
          <div className="relative -mt-6 rounded-[2rem] bg-white/55 p-[clamp(1.25rem,2.5vw,2rem)] shadow-[0_30px_80px_-40px_rgba(29,58,42,0.45)] ring-1 ring-white/70 backdrop-blur-xl">
            <PhScale onValue={(v) => (tint.current = rgb(phColor(v)))} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function PhIntro() {
  return (
    <section data-tone={HP_TONES.leaf} aria-label="pH gut Balance" className={cn("relative bg-[#f4f1e4]", INK, GUTTER)}>
      <div className={cn("mx-auto grid max-w-[96rem] gap-10 md:grid-cols-12", PAD)}>
        <p className="font-serif text-[clamp(1.3rem,1rem+1vw,2rem)] leading-[1.4] italic md:col-span-6">{PH.intro[0]}</p>
        <p className={cn(READ, "text-[#1d3a2a]/85 md:col-span-6")}>{PH.intro[1]}</p>
        <div className="grid grid-cols-3 gap-3 md:col-span-12 md:gap-5">
          {["ph-water", "ph-strip", "ph-tube"].map((n) => (
            <div key={n} className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
              <Image src={`/images/health-programs/${n}.webp`} alt="" fill sizes="33vw" className="object-cover" />
            </div>
          ))}
        </div>
        <div className="grid gap-6 rounded-[2rem] bg-[#e6ecd9]/70 p-[clamp(1.5rem,4vw,3rem)] md:col-span-12 md:grid-cols-2">
          <div>
            <h2 className="font-display text-[clamp(1.6rem,1.1rem+1.6vw,2.6rem)] tracking-[-0.02em]">{PH.understand.title}</h2>
            <p className={cn(READ, "mt-4 text-[#1d3a2a]/85")}>{PH.understand.text}</p>
          </div>
          <div>
            <h2 className="font-display text-[clamp(1.6rem,1.1rem+1.6vw,2.6rem)] tracking-[-0.02em]">{PH.know.title}</h2>
            <ul aria-label="pH across the body" className="mt-5 flex flex-wrap gap-2">
              {["stomach", "intestine", "saliva", "urine", "blood"].map((n) => (
                <li key={n} className="w-[5.5rem] overflow-hidden rounded-2xl bg-white p-1">
                  <Image src={`/images/health-programs/ph-${n}.webp`} alt={n} width={344} height={468} className="w-full" />
                </li>
              ))}
            </ul>
            <div className={cn(READ, "mt-4 space-y-4 text-[#1d3a2a]/85")}>
              {PH.know.paras.map((p, i) => (
                <p key={p} className={i === 2 ? "font-display text-[#c2512b]" : undefined}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PhAcid() {
  return (
    <section data-tone={HP_TONES.leaf} aria-label={PH.acidic.title} className={cn("relative bg-gradient-to-b from-[#f4f1e4] to-[#e6ecd9]", INK, GUTTER)}>
      <div className={cn("mx-auto max-w-[96rem]", PAD)}>
        <h2 className={cn(H2, "mb-10 max-w-[18ch]")}>{PH.acidic.title}</h2>
        <Tabs tabs={PH.acidic.tabs} tone="#c2512b" />
      </div>
    </section>
  );
}

export function PhEffects() {
  return (
    <section data-tone={HP_TONES.sap} aria-label={PH.effects.title} className={cn("relative bg-[#e6ecd9]", INK, GUTTER)}>
      <div className={cn("mx-auto max-w-[96rem]", PAD)}>
        <h2 className={cn(H2, "mb-10")}>{PH.effects.title}</h2>
        <Tabs tabs={PH.effects.tabs} tone="#2a6fc0" />
        <div className="mt-14 grid gap-6 rounded-[2rem] bg-[#f4f1e4] p-[clamp(1.5rem,4vw,3rem)] md:grid-cols-2">
          <div>
            <p className="font-display text-[clamp(1.5rem,1.1rem+1.4vw,2.4rem)] leading-tight tracking-[-0.02em]">{PH.bodytype[0]}</p>
            <Image src="/images/health-programs/ph-body-types.webp" alt="Four body types" width={1024} height={290} className="mt-6 w-full mix-blend-multiply" />
          </div>
          <div className={cn(READ, "space-y-4 text-[#1d3a2a]/85")}>
            {PH.bodytype.slice(1).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export const PhMore = () => <Inclusions title={PH.more.title} list={PH.more.list} />;
export const PhJoin = () => <JoinBack name="pH Balance" join={PH.join} back={PH.back} />;

/* ================================================================ EXTRA SERVICES */

/** Photographs from the old Extra Services pages, for the kinds of service they show. */
const CAT_IMG: Record<string, string> = {
  "SPA THERAPIES": "sp-stones",
  "BODY WRAPS": "sp-mud",
  "AGELESS AYURVEDA": "sp-massage",
  "ORJA PATRA PINDA(KIZHI)": "sp-bamboo",
  "VASTI": "sp-acupuncture",
  "ANCIENT MYSTICAL HEALING THERAPIES": "sp-reflexology",
};

const price = (p: string) => +p.replace(/[^\d]/g, "");

/** All the services in the order of the registration form (its ids are 1 to 38 in this order). */
export const SERVICES = [
  ...EXTRA.categories.flatMap((c) => c.services.map((s) => ({ name: s.name, price: price(s.price), cat: c.name }))),
  { name: EXTRA.reso.name, price: price(EXTRA.reso.price), cat: EXTRA.reso.name },
  { name: EXTRA.ear.name, price: price(EXTRA.ear.price), cat: EXTRA.ear.name },
].map((s, i) => ({ ...s, id: i + 1 }));

const RegisterLink = () => (
  <a href={HP_ROUTES.register} className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#1d3a2a]/30 px-4 py-1.5 font-label text-[0.62rem] tracking-[0.22em] uppercase transition-colors hover:bg-[#1d3a2a] hover:text-[#f4f1e4]">
    {EXTRA.register} <span aria-hidden>→</span>
  </a>
);

export function ExtraServices() {
  const ref = useRef<HTMLElement>(null);
  const [cat, setCat] = useState(0);
  useIntro(ref);
  const c = EXTRA.categories[cat]!;
  useGSAP(
    () => {
      if (still()) return;
      gsap.fromTo("[data-svc]", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.06 });
    },
    { scope: ref, dependencies: [cat] },
  );
  return (
    <section ref={ref} data-tone={HP_TONES.leaf} aria-labelledby="ex-title" className={cn("relative bg-[radial-gradient(ellipse_at_80%_0%,#f6e2b4_0%,#f4f1e4_45%)]", INK, GUTTER)}>
      <div className="mx-auto max-w-[96rem] pt-[clamp(8rem,20svh,12rem)] pb-[clamp(2.5rem,6svh,4.5rem)]">
        <p className={cn(LABEL, "text-[#2f6a45]")}>The Curing Tree</p>
        <h1 id="ex-title" data-no-split className="mt-5 font-display text-[clamp(2.6rem,1.4rem+4.4vw,6rem)] leading-[1]! tracking-[-0.035em]">
          {EXTRA.title}
        </h1>
        <div className="mt-10 grid gap-10 md:grid-cols-12">
          <nav aria-label="Kinds of service" className="md:col-span-3">
            <ul className="flex flex-wrap gap-2 md:sticky md:top-28 md:flex-col md:gap-1">
              {EXTRA.categories.map((k, i) => (
                <li key={k.name}>
                  <button onClick={() => setCat(i)} aria-pressed={cat === i} className={cn("rounded-full px-4 py-2 text-left font-label text-[0.66rem] tracking-[0.18em] uppercase transition-colors md:w-full", cat === i ? "bg-[#1d3a2a] text-[#f4f1e4]" : "hover:bg-[#1d3a2a]/8")}>
                    {k.name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <ul key={cat} className="grid content-start gap-4 md:col-span-9 lg:grid-cols-2">
            {CAT_IMG[c.name] && (
              <li data-svc className="relative aspect-[21/8] overflow-hidden rounded-[1.5rem] lg:col-span-2">
                <Image src={`/images/health-programs/${CAT_IMG[c.name]}.webp`} alt="" fill sizes="(min-width: 768px) 70vw, 95vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#1d3a2a]/70 to-transparent" />
                <p className="absolute bottom-5 left-6 font-display text-[clamp(1.4rem,1rem+1.4vw,2.4rem)] text-[#f4f1e4]">{c.name}</p>
              </li>
            )}
            {c.services.map((s) => (
              <li key={s.name} data-svc className="flex flex-col rounded-[1.5rem] bg-white/65 p-6 ring-1 ring-[#1d3a2a]/10">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-display text-[1.5rem] leading-tight tracking-[-0.02em]">{s.name}</h2>
                    {s.sub && <p className="mt-1 font-serif text-[#2f6a45] italic">{s.sub}</p>}
                  </div>
                  <span className="shrink-0 font-display text-lg text-[#b9741c] tabular-nums">{s.price}</span>
                </div>
                <p className="mt-4 flex-1 text-[0.98rem] leading-relaxed text-[#1d3a2a]/80">{s.text}</p>
                <div className="mt-5">
                  <RegisterLink />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Reso therapy and ear coning, which the old page set apart from the menu. */
export function ExtraReso() {
  const r = EXTRA.reso;
  return (
    <section data-tone={HP_TONES.sap} aria-label={r.name} className={cn("relative bg-gradient-to-b from-[#f4f1e4] to-[#e6ecd9]", INK, GUTTER)}>
      <div className={cn("mx-auto grid max-w-[96rem] gap-10 md:grid-cols-12", PAD)}>
        <div className="md:col-span-7">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className={H2}>{r.name}</h2>
            <span className="font-display text-2xl text-[#b9741c]">{r.price}</span>
          </div>
          <div className={cn(READ, "mt-6 space-y-4 text-[#1d3a2a]/85")}>
            {r.paras.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-6">
            <RegisterLink />
          </div>
        </div>
        <div className="space-y-6 md:col-span-4 md:col-start-9">
          <div className="rounded-[1.5rem] bg-[#f4f1e4] p-6 ring-1 ring-[#c2512b]/20">
            <p className={cn(LABEL, "text-[0.62rem] text-[#c2512b]")}>{r.avoidTitle}</p>
            <ul className="mt-4 space-y-2">
              {r.avoid.map((a) => (
                <li key={a} className="flex gap-3 text-[0.98rem]">
                  <span aria-hidden className="text-[#c2512b]">×</span>
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[1.5rem] bg-[#f4f1e4] p-6 ring-1 ring-[#2f6a45]/20">
            <p className={cn(LABEL, "text-[0.62rem] text-[#2f6a45]")}>{r.dayTitle}</p>
            <p className="mt-3 text-[0.98rem] leading-relaxed">{r.day}</p>
          </div>
          <div className="rounded-[1.5rem] bg-white/65 p-6 ring-1 ring-[#1d3a2a]/10">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-xl">{EXTRA.ear.name}</h3>
              <span className="font-display text-lg text-[#b9741c]">{EXTRA.ear.price}</span>
            </div>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-[#1d3a2a]/80">{EXTRA.ear.text}</p>
            <div className="mt-4">
              <RegisterLink />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ EXTRA SERVICES: REGISTRATION */

const FIELD = "w-full rounded-xl border border-[#1d3a2a]/15 bg-white/70 px-4 py-3 text-[1rem] text-[#1d3a2a] placeholder:text-[#1d3a2a]/40 outline-none transition focus:border-[#b9741c] focus:bg-white focus:ring-2 focus:ring-[#b9741c]/20";
const FLABEL = "mb-2 block font-label text-[0.65rem] tracking-[0.22em] text-[#1d3a2a]/65 uppercase";

/**
 * The Ashram's Extra Services form, restyled. It posts to the Ashram's own endpoint with the same
 * field names; the total shown is the sum of the listed prices (the Ashram's server sets the charge).
 */
export function ExtraRegister() {
  const ref = useRef<HTMLElement>(null);
  const [picked, setPicked] = useState<number[]>([]);
  useIntro(ref);
  const total = SERVICES.filter((s) => picked.includes(s.id)).reduce((a, s) => a + s.price, 0);
  const toggle = (id: number) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const groups = SERVICES.reduce<Record<string, typeof SERVICES>>((g, s) => ((g[s.cat] ||= []).push(s), g), {});
  return (
    <section ref={ref} data-tone={HP_TONES.leaf} aria-labelledby="rx-title" className={cn("relative min-h-svh bg-[#f4f1e4]", INK, GUTTER)}>
      <div className="mx-auto max-w-[80rem] pt-[clamp(8rem,20svh,12rem)] pb-[clamp(3rem,9svh,7rem)]">
        <p className={cn(LABEL, "text-[#2f6a45]")}>Registration</p>
        <h1 id="rx-title" className="mt-5 font-display text-[clamp(2.2rem,1.3rem+3vw,4.2rem)] leading-[1.02] tracking-[-0.03em]">
          {EXTRA.title}
        </h1>
        <form action="https://saigeethaashram.org/register/extra_service_payment" method="post" className="mt-10 grid gap-8 lg:grid-cols-12">
          <input type="hidden" name="total_amount" value={total ? total.toFixed(2) : ""} />
          <div className="grid content-start gap-5 rounded-[2rem] bg-white/45 p-[clamp(1.25rem,3vw,2.5rem)] ring-1 ring-[#1d3a2a]/10 sm:grid-cols-2 lg:col-span-5">
            <fieldset className="flex gap-3 sm:col-span-2">
              <legend className="sr-only">Gender</legend>
              {["Male", "Female"].map((g, i) => (
                <label key={g} className="cursor-pointer">
                  <input type="radio" name="radio" value={g} defaultChecked={i === 0} className="peer sr-only" />
                  <span className="inline-block rounded-full border border-[#1d3a2a]/20 px-6 py-2.5 font-label text-xs tracking-[0.2em] uppercase transition peer-checked:border-[#1d3a2a] peer-checked:bg-[#1d3a2a] peer-checked:text-[#f4f1e4] peer-focus-visible:ring-2 peer-focus-visible:ring-[#b9741c]">
                    {g}
                  </span>
                </label>
              ))}
            </fieldset>
            <label className="block sm:col-span-2">
              <span className={FLABEL}>Name</span>
              <input name="name" placeholder="Name" autoComplete="name" className={FIELD} />
            </label>
            <label className="block sm:col-span-2">
              <span className={FLABEL}>Date</span>
              <input name="batch_date" type="date" required className={FIELD} />
            </label>
            <label className="block sm:col-span-2">
              <span className={FLABEL}>Address</span>
              <input name="address" placeholder="Address" autoComplete="street-address" className={FIELD} />
            </label>
            <label className="block">
              <span className={FLABEL}>Phone Number</span>
              <input name="contact_no" type="tel" placeholder="Enter 10 Digit Phone Number" autoComplete="tel" className={FIELD} />
            </label>
            <label className="block">
              <span className={FLABEL}>E-Mail Address</span>
              <input name="email" type="email" placeholder="E-Mail Address" autoComplete="email" className={FIELD} />
            </label>
          </div>
          <fieldset className="lg:col-span-7">
            <legend className={cn(LABEL, "mb-5 text-[#2f6a45]")}>Services:</legend>
            <div className="relative max-h-[60svh] space-y-6 overflow-y-auto pr-2" data-lenis-prevent>
              {Object.entries(groups).map(([g, list]) => (
                <div key={g}>
                  <p className="mb-2 font-label text-[0.62rem] tracking-[0.22em] text-[#1d3a2a]/55 uppercase">{g}</p>
                  <div className="flex flex-wrap gap-2">
                    {list.map((s) => (
                      <label key={s.id} className="cursor-pointer">
                        <input type="checkbox" name="service[]" value={s.id} checked={picked.includes(s.id)} onChange={() => toggle(s.id)} className="peer sr-only" />
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#1d3a2a]/20 bg-white/60 px-4 py-2 text-[0.95rem] transition peer-checked:border-[#2f6a45] peer-checked:bg-[#2f6a45] peer-checked:text-[#f4f1e4] peer-focus-visible:ring-2 peer-focus-visible:ring-[#b9741c]">
                          {s.name}
                          <span className="text-[0.8em] opacity-70 tabular-nums">₹{s.price}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-[#1d3a2a]/15 pt-6">
              <p aria-live="polite" className="font-display text-[clamp(1.8rem,1.3rem+1.5vw,2.8rem)] tabular-nums">
                INR {total.toFixed(2)}
              </p>
              <button type="submit" disabled={!picked.length} className="inline-flex items-center gap-3 rounded-full bg-[#1d3a2a] px-8 py-3.5 font-label text-xs tracking-[0.26em] text-[#f4f1e4] uppercase transition-colors hover:bg-[#b9741c] disabled:cursor-not-allowed disabled:opacity-40">
                Proceed to Register <span aria-hidden>→</span>
              </button>
            </div>
          </fieldset>
        </form>
        <a href={HP_ROUTES.extra} className="mt-10 inline-block font-label text-xs tracking-[0.28em] text-[#1d3a2a]/60 uppercase hover:text-[#1d3a2a]">
          ← {EXTRA.title}
        </a>
      </div>
    </section>
  );
}
