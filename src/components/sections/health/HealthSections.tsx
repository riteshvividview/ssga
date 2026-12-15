"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/animations/gsap";
import { HW_ABOUT, HW_BENEFITS, HW_CONTACT, HW_FUN, HW_HERO, HW_PHASES, HW_PROGRAMS, HW_TONES, HW_WHY } from "@/constants/healthWellness";
import { cn } from "@/lib/cn";
import { still } from "../inner/gl";
import { GUTTER, H2, READ, useIntro } from "../sync/Light";
import { CanopyEdge, Cleanse } from "./Shaders";
import { HP_ROUTES } from "./ProgramPages";

const PROGRAM_PAGES = [HP_ROUTES.newLife, HP_ROUTES.taming, HP_ROUTES.ph];
import { MortarCanvas } from "./Mortar";

/*
 * Health & Wellness: The Curing Tree. The page works "inside out", as the programs do: morning
 * light through the canopy, the reasons to cleanse (clouded water that clears as one reads), the
 * programs as growth rings of the tree (3, 7, 14 and 21 days), and the four phases as sap rising
 * from root to crown.
 */
const LABEL = "font-label text-xs tracking-[0.34em] uppercase";
const PAD = "py-[clamp(2rem,5svh,4rem)]";
const INK = "text-[#1d3a2a]";
const mail = (subject: string) => `mailto:${HW_CONTACT.email}?subject=${encodeURIComponent(subject)}`;

/** "You", wherever it is the reader, in the turmeric of the page. */
const You = ({ text }: { text: string }) =>
  text.split(/\b(you)\b/i).map((part, i) =>
    i % 2 ? (
      <span key={i} className="text-[#b9741c]">
        {part}
      </span>
    ) : (
      part
    ),
  );

const Pill = ({ href, children, solid }: { href: string; children: React.ReactNode; solid?: boolean }) => (
  <a
    href={href}
    className={cn(
      "inline-flex items-center gap-3 rounded-full border px-6 py-2.5 font-label text-[0.7rem] tracking-[0.24em] uppercase transition-colors duration-300",
      solid ? "border-[#1d3a2a] bg-[#1d3a2a] text-[#f4f1e4] hover:bg-transparent hover:text-[#1d3a2a]" : "border-[#1d3a2a]/40 text-[#1d3a2a] hover:bg-[#1d3a2a] hover:text-[#f4f1e4]",
    )}
  >
    {children}
    <span aria-hidden>→</span>
  </a>
);

/* ---------------------------------------------------------------- I. morning under the tree */

export function Morning() {
  const ref = useRef<HTMLElement>(null);
  const spin = useRef(0);
  useIntro(ref);
  useGSAP(
    () => {
      if (still()) return;
      gsap.to(spin, { current: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: 0.8 } });
      gsap.to("[data-plant]", { yPercent: -12, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
      gsap.from("[data-sun]", { scale: 0.6, opacity: 0, duration: 2.2, ease: "power3.out" });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} data-tone={HW_TONES.leaf} aria-label="Health and Wellness" className={cn("relative h-svh min-h-[38rem] overflow-hidden bg-[#f4f1e4]", INK)}>
      {/* the morning sun behind the plant, with the tree's rings around it */}
      <div aria-hidden data-sun className="absolute top-1/2 right-[-8vw] size-[min(92svh,62vw)] -translate-y-[46%] max-md:top-[30%] max-md:right-1/2 max-md:size-[105vw] max-md:translate-x-1/2">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,#fbe7b0_0%,#f6e2b4_30%,#efe6c8_52%,rgba(244,241,228,0)_70%)]" />
        <svg viewBox="-100 -100 200 200" className="absolute inset-0 size-full text-[#8a6a3a] opacity-25">
          {[38, 52, 66, 80, 94].map((r) => (
            <circle key={r} r={r} fill="none" stroke="currentColor" strokeWidth={0.25} />
          ))}
        </svg>
      </div>
      <div data-plant className="absolute inset-y-0 right-0 w-[56%] max-md:inset-x-0 max-md:top-0 max-md:bottom-[42%] max-md:w-full">
        <MortarCanvas spin={spin} />
      </div>
      <div className={cn("pointer-events-none relative mx-auto flex h-full max-w-[96rem] flex-col justify-center max-md:justify-end max-md:pb-[10svh]", GUTTER)}>
        <div className="pointer-events-auto max-w-[40rem]">
          <p className={cn(LABEL, "text-[#2f6a45]")}>The Curing Tree · Health & Wellness</p>
          <h1 data-no-split className="mt-6 max-w-[15ch] font-display text-[clamp(2rem,1rem+3.2vw,4.4rem)] leading-[1.04]! tracking-[-0.03em] text-balance">
            <You text={HW_HERO.title} />
          </h1>
          <p className="mt-6 max-w-[32rem] font-serif text-[clamp(1.1rem,0.95rem+0.6vw,1.5rem)] leading-snug text-[#1d3a2a]/80 italic">
            <You text={HW_HERO.sub} />
          </p>
          <a href="#programs" className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#1d3a2a] px-7 py-3 font-label text-xs tracking-[0.24em] text-[#f4f1e4] uppercase transition-colors hover:bg-[#2f6a45]">
            Wellness Programs <span aria-hidden>↓</span>
          </a>
        </div>
      </div>
      <p className="absolute right-[var(--space-gutter)] bottom-5 font-serif text-sm text-[#1d3a2a]/55 italic">The Curing Tree</p>
    </section>
  );
}

/* ---------------------------------------------------------------- II. about */

/** The tree in cross-section: one ring for each program, drawn as the reader arrives. */
function Rings({ active, className }: { active?: number | null; className?: string }) {
  const radii = HW_PROGRAMS.list.map((p) => 18 + p.days * 3.6);
  return (
    <svg viewBox="-100 -100 200 200" aria-hidden className={className}>
      <defs>
        <radialGradient id="heart" cx="0" cy="0" r="100" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f2d48a" />
          <stop offset="0.6" stopColor="#e9dcb4" />
          <stop offset="1" stopColor="#e6ecd9" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle r="98" fill="url(#heart)" opacity="0.55" />
      {/* fine growth lines, slightly wavy like real wood */}
      {Array.from({ length: 22 }, (_, i) => {
        const r = 6 + i * 4.2;
        const d = Array.from({ length: 49 }, (_, k) => {
          const a = (k / 48) * Math.PI * 2;
          const rr = r + Math.sin(a * 3 + i) * 0.9 + Math.sin(a * 7 + i * 2) * 0.4;
          return `${k ? "L" : "M"}${(Math.cos(a) * rr).toFixed(2)},${(Math.sin(a) * rr).toFixed(2)}`;
        }).join("");
        return <path key={i} data-ring d={d + "Z"} fill="none" stroke="#8a6a3a" strokeOpacity={0.16} strokeWidth={0.5} pathLength={1} />;
      })}
      {radii.map((r, i) => (
        <circle
          key={i}
          data-ring
          r={r}
          fill="none"
          pathLength={1}
          stroke={active === i ? "#b9741c" : "#2f6a45"}
          strokeOpacity={active == null || active === i ? 0.9 : 0.25}
          strokeWidth={active === i ? 1.6 : 0.9}
          className="transition-[stroke,stroke-opacity,stroke-width] duration-500"
        />
      ))}
      <circle r="3" fill="#b9741c" />
    </svg>
  );
}

export function About() {
  const ref = useRef<HTMLElement>(null);
  useIntro(ref);
  useGSAP(
    () => {
      if (still()) return;
      gsap.fromTo("[data-ring]", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.4, ease: "power2.out", stagger: 0.04, scrollTrigger: { trigger: ref.current, start: "top 70%" } });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} data-tone={HW_TONES.leaf} aria-labelledby="hw-about" className={cn("relative bg-[#f4f1e4]", INK, GUTTER)}>
      <div className={cn("mx-auto grid max-w-[96rem] items-center gap-12 md:grid-cols-12", PAD)}>
        <div className="relative md:col-span-5">
          <Rings className="mx-auto w-full max-w-[30rem]" />
          <p className="absolute inset-0 grid place-content-center text-center">
            <span className={cn(LABEL, "text-[#2f6a45]")}>{HW_ABOUT.label}</span>
          </p>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <h2 id="hw-about" className={H2}>
            {HW_ABOUT.title}
          </h2>
          <div className={cn("mt-8 space-y-5 text-[#1d3a2a]/85", READ)}>
            {HW_ABOUT.paras.map((p) => (
              <p key={p}>
                <You text={p} />
              </p>
            ))}
          </div>
          <p className="mt-10 border-l-2 border-[#b9741c] pl-6 font-serif text-[clamp(1.3rem,1rem+1vw,1.9rem)] leading-snug italic">{HW_ABOUT.quote}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- III. renew, relax, rejoice */

export function Fun() {
  const ref = useRef<HTMLElement>(null);
  useIntro(ref);
  useGSAP(
    () => {
      if (still()) return;
      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el, i) => {
        gsap.fromTo(el, { yPercent: 8 + i * 4 }, { yPercent: -8 - i * 4, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} data-tone={HW_TONES.leaf} aria-labelledby="hw-fun" className={cn("relative bg-gradient-to-b from-[#f4f1e4] to-[#e6ecd9]", INK, GUTTER)}>
      <div className={cn("mx-auto max-w-[96rem]", PAD)}>
        <h2 id="hw-fun" className="max-w-[24ch] font-display text-[clamp(1.7rem,1rem+2.4vw,3.4rem)] leading-[1.08]! tracking-[-0.02em] text-balance">
          {HW_FUN.title}
        </h2>
        <p className="mt-4 font-serif text-xl text-[#1d3a2a]/70 italic">{HW_FUN.lead}</p>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {HW_FUN.items.map((it, i) => (
            <li key={it.word} className={cn("group", i === 1 && "md:mt-16", i === 2 && "md:mt-8")}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
                <div data-drift className="absolute -inset-y-[12%] inset-x-0">
                  <Image src={it.img} alt="" fill sizes="(min-width: 768px) 30vw, 90vw" className="object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-105" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#1d3a2a]/70 via-transparent to-transparent" />
                <span className="absolute bottom-5 left-6 font-display text-[clamp(2.2rem,1.6rem+2vw,3.6rem)] tracking-[-0.03em] text-[#f4f1e4]">{it.word}</span>
              </div>
              <p className={cn("mt-5 max-w-[26rem] text-[#1d3a2a]/80", READ)}>
                <You text={it.text} />
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-16 grid gap-8 md:grid-cols-2 md:gap-16">
          <p className="font-serif text-[clamp(1.2rem,1rem+0.8vw,1.7rem)] leading-snug italic">
            <You text={HW_FUN.care} />
          </p>
          <p className={cn("self-end text-[#1d3a2a]/80", READ)}>
            <You text={HW_FUN.rest} />
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- IV. why a cleanse */

/** The water clears as the reasons are read. */
export function Why() {
  const ref = useRef<HTMLElement>(null);
  const clear = useRef(0);
  const n = HW_WHY.paras.length;
  useGSAP(
    () => {
      if (still()) {
        clear.current = 1;
        return;
      }
      gsap.to(clear, { current: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom bottom", scrub: 0.8 } });
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom bottom", scrub: 0.6 } });
      gsap.utils.toArray<HTMLElement>("[data-why]").forEach((el, i) => {
        tl.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5 }, i);
        if (i < n - 1) tl.to(el, { opacity: 0, y: -40, duration: 0.5 }, i + 0.75);
      });
      tl.to("[data-why-dot]", { scaleY: 1, ease: "none", duration: n }, 0);
    },
    { scope: ref },
  );
  return (
    <section ref={ref} data-tone={HW_TONES.sap} aria-labelledby="hw-why" className={cn("relative h-[260svh] bg-[#e6ecd9] motion-reduce:h-auto", INK)}>
      <div className="sticky top-0 flex h-svh items-center overflow-hidden motion-reduce:relative motion-reduce:h-auto">
        <div className={cn("relative mx-auto grid w-full max-w-[96rem] items-center gap-8 md:grid-cols-12", GUTTER)}>
          <div className="md:col-span-5">
            <h2 id="hw-why" className={H2}>
              <You text={HW_WHY.title} />
            </h2>
            <div className="relative mt-10 h-[13rem] motion-reduce:h-auto">
              {HW_WHY.paras.map((p, i) => (
                <p key={p} data-why className={cn("absolute inset-0 font-serif text-[clamp(1.15rem,0.95rem+0.8vw,1.6rem)] leading-snug motion-reduce:static motion-reduce:mb-5", i === n - 1 && "italic")}>
                  <You text={p} />
                </p>
              ))}
            </div>
          </div>
          {/* the vessel */}
          <div className="relative md:col-span-6 md:col-start-7">
            <div className="relative mx-auto aspect-[3/4] max-h-[78svh] overflow-hidden rounded-[45%_45%_2.5rem_2.5rem/22%_22%_2.5rem_2.5rem] shadow-[0_40px_80px_-40px_rgba(29,58,42,0.45)] ring-1 ring-white/60">
              <div className="absolute inset-0 bg-[#cdbf9c]" />
              <Cleanse clear={clear} />
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(100deg,rgba(255,255,255,0.35)_0%,transparent_18%,transparent_80%,rgba(255,255,255,0.2)_100%)]" />
            </div>
            <div aria-hidden className="absolute top-[10%] bottom-[10%] -right-2 hidden w-px bg-[#1d3a2a]/15 md:block">
              <span data-why-dot className="absolute inset-0 origin-top scale-y-0 bg-[#b9741c] motion-reduce:scale-y-100" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- V. the programs */

export function Programs() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);
  useIntro(ref);
  useGSAP(
    () => {
      if (still()) return;
      gsap.fromTo("[data-ring]", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2, ease: "power2.out", stagger: 0.03, scrollTrigger: { trigger: ref.current, start: "top 65%" } });
      gsap.from("[data-card]", { y: 30, opacity: 0, duration: 1.1, ease: "power3.out", stagger: 0.12, scrollTrigger: { trigger: "[data-cards]", start: "top 80%" } });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} id="programs" data-tone={HW_TONES.leaf} aria-labelledby="hw-programs" className={cn("relative z-10 bg-gradient-to-b from-[#e6ecd9] via-[#f4f1e4] to-[#f4f1e4]", INK, GUTTER)}>
      <div className={cn("mx-auto max-w-[96rem]", PAD)}>
        <div className="grid items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="font-serif text-2xl text-[#2f6a45] italic">{HW_PROGRAMS.pre}</p>
            <h2 id="hw-programs" className={cn(H2, "mt-2")}>
              {HW_PROGRAMS.title}
            </h2>
          </div>
          <div className="relative md:col-span-4 md:col-start-9">
            <Rings active={active} className="mx-auto w-full max-w-[12rem]" />
            <p className="absolute inset-0 grid place-content-center text-center font-display text-4xl tabular-nums transition-opacity duration-300" style={{ opacity: active == null ? 0 : 1 }}>
              {active != null && HW_PROGRAMS.list[active]!.days}
            </p>
          </div>
        </div>

        <ol data-cards className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {HW_PROGRAMS.list.map((p, i) => {
            const soon = p.cta.startsWith("Coming");
            return (
              <li key={p.name} data-card onPointerEnter={() => setActive(i)} onPointerLeave={() => setActive(null)} onFocus={() => setActive(i)} onBlur={() => setActive(null)} className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-white/70 ring-1 ring-[#1d3a2a]/10 backdrop-blur transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(29,58,42,0.4)]">
                <div className="relative aspect-[16/11] overflow-hidden">
                  <Image src={p.img} alt="" fill sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 90vw" className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105" />
                  <span className="absolute top-4 left-4 rounded-full bg-[#f4f1e4]/90 px-3 py-1 font-label text-[0.65rem] tracking-[0.2em] uppercase">{p.days} Days</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-[1.7rem] leading-tight tracking-[-0.02em]">{p.name}</h3>
                  {p.tag && <p className="mt-1 font-serif text-[#2f6a45] italic">{p.tag}</p>}
                  <p className="mt-4 flex-1 text-[0.98rem] leading-relaxed text-[#1d3a2a]/75">
                    <You text={p.text} />
                  </p>
                  <div className="mt-6">
                    {soon ? <span className={cn(LABEL, "text-[0.68rem] text-[#b9741c]")}>{p.cta}</span> : <Pill href={PROGRAM_PAGES[i] ?? mail(p.name)}>{p.cta}</Pill>}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- VI. root to crown */

/** The four phases as sap rising: prepare at the root, maintain at the crown. */
export function Phases() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);
  useIntro(ref);
  useGSAP(
    () => {
      if (still()) return;
      gsap.fromTo("[data-sap]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 75%", end: "top 25%", scrub: true } });
    },
    { scope: ref },
  );
  useGSAP(
    () => {
      if (still()) return;
      gsap.fromTo("[data-panel] > *", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.06 });
    },
    { scope: ref, dependencies: [open] },
  );
  const phase = HW_PHASES[open]!;
  return (
    <section ref={ref} data-tone={HW_TONES.leaf} aria-labelledby="hw-phases" className={cn("relative bg-[#f4f1e4]", INK, GUTTER)}>
      <div className={cn("mx-auto max-w-[96rem]", PAD)}>
        <h2 id="hw-phases" className={H2}>
          From root to crown
        </h2>
        <div role="tablist" aria-label="Phases of the program" className="relative mt-12 grid grid-cols-2 gap-y-6 md:grid-cols-4">
          <span aria-hidden className="absolute top-[0.6rem] right-0 left-0 hidden h-px bg-[#1d3a2a]/15 md:block" />
          <span aria-hidden data-sap className="absolute top-[0.6rem] right-0 left-0 hidden h-px origin-left bg-[#2f6a45] md:block" />
          {HW_PHASES.map((p, i) => (
            <button
              key={p.name}
              role="tab"
              aria-selected={open === i}
              aria-controls="hw-phase-panel"
              onClick={() => setOpen(i)}
              className="group relative flex flex-col items-start gap-4 text-left"
            >
              <span className={cn("relative z-10 size-5 rounded-full border-2 border-[#2f6a45] bg-[#f4f1e4] transition-colors duration-300", open === i && "bg-[#b9741c] border-[#b9741c]")} />
              <span className="font-serif text-sm text-[#1d3a2a]/50 italic">0{i + 1}</span>
              <span className={cn("font-display text-[clamp(1.3rem,1rem+1vw,2rem)] tracking-[0.04em] transition-colors", open === i ? "text-[#b9741c]" : "group-hover:text-[#2f6a45]")}>{p.name}</span>
              <span className={cn(LABEL, "text-[0.62rem] text-[#1d3a2a]/55")}>{open === i ? "Reading" : "Know more"}</span>
            </button>
          ))}
        </div>

        <div id="hw-phase-panel" role="tabpanel" data-panel key={open} className="mt-14 grid gap-10 rounded-[2rem] bg-[#e6ecd9]/70 p-[clamp(1.5rem,4vw,3.5rem)] md:grid-cols-12">
          <div className={cn("space-y-5 text-[#1d3a2a]/85 md:col-span-7", READ)}>
            {"benefits" in phase && <p className="font-display text-2xl text-[#1d3a2a]">How our cleanse programs work?</p>}
            {phase.paras.map((p) => (
              <p key={p}>
                <You text={p} />
              </p>
            ))}
          </div>
          {"benefits" in phase ? (
            <div className="md:col-span-5">
              <p className={cn(LABEL, "text-[#2f6a45]")}>{HW_BENEFITS.title}</p>
              <ul className="mt-5 space-y-3">
                {HW_BENEFITS.list.map((b) => (
                  <li key={b} className="flex gap-3 text-[0.98rem] leading-relaxed text-[#1d3a2a]/80">
                    <svg viewBox="0 0 16 16" aria-hidden className="mt-1.5 size-3.5 shrink-0 text-[#2f6a45]">
                      <path d="M2 14C2 7 7 2 14 2c0 7-5 12-12 12Z" fill="currentColor" />
                    </svg>
                    <span><You text={b} /></span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p aria-hidden className="self-end text-right font-display text-[clamp(5rem,3rem+8vw,11rem)] leading-none tracking-[-0.05em] text-[#2f6a45]/15 md:col-span-5">
              0{open + 1}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- VII. register */

export function Register() {
  const ref = useRef<HTMLElement>(null);
  useIntro(ref);
  return (
    <section ref={ref} id="register" data-tone={HW_TONES.grove} aria-label="Register" className={cn("relative bg-[#1d3a2a] text-[#f4f1e4]", GUTTER)}>
      <div className={cn("mx-auto grid max-w-[96rem] items-end gap-10 md:grid-cols-12", PAD)}>
        <div className="md:col-span-7">
          <a href={HP_ROUTES.extra} className={cn(LABEL, "inline-flex items-center gap-2 text-[#f2c98a] underline-offset-4 hover:underline")}>
            {HW_CONTACT.extra} <span aria-hidden>→</span>
          </a>
          <p className="mt-6 font-display text-[clamp(2.4rem,1.4rem+3.6vw,5rem)] leading-[1.02] tracking-[-0.035em]">The Curing Tree</p>
          <a href={`tel:${HW_CONTACT.phone}`} className="mt-6 block font-display text-[clamp(1.6rem,1.2rem+1.6vw,2.6rem)] tabular-nums hover:text-[#f2c98a]">
            Contact : {HW_CONTACT.phone}
          </a>
          <a href={`mailto:${HW_CONTACT.email}`} className="mt-2 block text-lg underline-offset-4 hover:underline">
            Email : {HW_CONTACT.email}
          </a>
        </div>
        <div className="md:col-span-5 md:text-right">
          <a href={mail("Register")} className="inline-flex items-center gap-3 rounded-full bg-[#f2c98a] px-8 py-3.5 font-label text-xs tracking-[0.26em] text-[#1d3a2a] uppercase transition-colors hover:bg-[#f4f1e4]">
            {HW_CONTACT.register} <span aria-hidden>→</span>
          </a>
        </div>
      </div>
      <p className="mx-auto max-w-[96rem] pb-6 text-xs leading-relaxed text-[#f4f1e4]/45">
        Photos via Wikimedia Commons: Shixart1985 (CC BY 2.0), Nerissa Lyra (CC BY-SA 4.0), SnapMeUp (CC BY 4.0), Scott Bauer / USDA (public domain), Équinoxe Madagascar (CC BY-SA 4.0), Ivar Leidus (CC BY-SA 4.0), Mangosapiens (CC BY-SA 4.0). Mortar and pestle: 3D model by MOHMAX1 on Sketchfab (CC BY 4.0).
      </p>
    </section>
  );
}

/** Into the grove through the hanging leaves of the tree. */
export const LeafToGrove = () => <CanopyEdge />;
