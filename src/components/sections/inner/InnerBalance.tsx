import Image from "next/image";
import type { ReactNode } from "react";
import { GUIDELINES, GUIDELINE_GROUPS, HMK, IB_PAGE, IB_ROUTES, IB_TONES } from "@/constants/innerBalance";
import { cn } from "@/lib/cn";
import { Button, Mandala } from "./InnerSections";

/*
 * Inner Balance, made simple (client, 2026-12-19): one hero photo, plain sections, four line
 * icons and the mandala. Words from the client's document; no 3D, no shaders.
 */
const DIR = "/images/inner-balance/";
const SECTION = "relative px-[var(--space-gutter)] py-[clamp(3rem,8svh,5.5rem)] text-[#0f2b33]";
const WRAP = "mx-auto max-w-[80rem]";
const TITLE = "text-[clamp(1.9rem,1.3rem+2.2vw,3.2rem)] leading-[1.12]! tracking-[-0.025em] text-balance";
const SUB = "text-[clamp(1.25rem,1.1rem+0.6vw,1.6rem)] leading-tight! tracking-[-0.015em]";
const READ = "text-[clamp(1.02rem,0.97rem+0.28vw,1.15rem)] leading-[1.7] text-pretty text-[#0f2b33]/85";
const EYEBROW = "font-label text-sm tracking-[0.26em] text-[#96661c] uppercase";
const { meaning, programmes, shwasa, tattvam } = IB_PAGE;

/** The hero photo. Both are kept: change HERO to "lake" for the mountains at sunrise. */
const HEROES = {
  grove: { file: "grove-devotees.webp", alt: "Devotees seated under the trees of the Ashram in the morning haze", position: "object-[40%_60%]", shade: "bg-[linear-gradient(to_top,rgba(6,28,32,0.92)_0%,rgba(6,28,32,0.68)_36%,rgba(6,28,32,0)_70%)]" },
  lake: { file: "lake-sunrise.webp", alt: "Mountains at sunrise, mirrored in a still lake", position: "object-[46%_50%]", shade: "bg-[linear-gradient(to_top,rgba(6,28,32,0.86)_0%,rgba(6,28,32,0.5)_38%,rgba(6,28,32,0)_68%)]" },
};
const HERO: keyof typeof HEROES = "grove";

export function Opening() {
  const hero = HEROES[HERO];
  return (
    <section data-tone={IB_TONES.sea} data-no-split aria-labelledby="ib-title" className="relative flex h-svh min-h-[34rem] flex-col justify-end overflow-hidden bg-[#0f2b33] text-white">
      <Image src={`${DIR}${hero.file}`} alt={hero.alt} fill priority sizes="(max-aspect-ratio: 5/3) 166vh, 100vw" className={cn("object-cover", hero.position)} />
      <div aria-hidden className={cn("absolute inset-0", hero.shade)} />
      <div className="relative px-[var(--space-gutter)] pb-[clamp(2.5rem,8svh,5rem)]">
        <div className={WRAP}>
          <h1 id="ib-title" className="font-label! text-sm tracking-[0.34em]! text-[#f3dca8] uppercase sm:text-base">{IB_PAGE.title}</h1>
          <p className="mt-4 max-w-[24em] font-display text-[clamp(1.6rem,1.1rem+2.1vw,3.1rem)] leading-[1.18] tracking-[-0.02em] text-balance">{IB_PAGE.question}</p>
        </div>
      </div>
    </section>
  );
}

const Icon = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 64 64" aria-hidden className="size-16" fill="none" stroke="#b07d2a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

/** Body, breath, mind, consciousness, in the order of the text. */
const ELEMENTS = [
  // a seated figure
  <Icon key="body">
    <circle cx="32" cy="14" r="6" />
    <path d="M32 20v4M32 24c-7 0-10 4-11 11l-8 9M32 24c7 0 10 4 11 11l8 9M24 33l1 10M40 33l-1 10M25 43c-8 1-14 4-15 8 8 4 18 2 22-3 4 5 14 7 22 3-1-4-7-7-15-8M25 43h14" />
  </Icon>,
  // the breath, coming and going
  <Icon key="breath">
    <path d="M6 24h30c6 0 9-3 9-7s-3-6-6-6-5 2-5 5M6 33h42c6 0 10 3 10 8s-4 7-8 7-6-2-6-5M6 42h22c5 0 8 2 8 6s-3 6-6 6-5-2-5-4" />
  </Icon>,
  // still water under a low sun
  <Icon key="mind">
    <path d="M18 32a14 14 0 0 1 28 0M6 32h52M12 39h40M19 46h26M26 53h12M32 8v5M14 15l3 4M50 15l-3 4" />
  </Icon>,
  // an opening lotus
  <Icon key="consciousness">
    <path d="M32 48c-8-7-9-18 0-29 9 11 8 22 0 29zM32 48c-11 0-18-7-19-19 6 0 10 2 13 6M32 48c11 0 18-7 19-19-6 0-10 2-13 6M32 48c-12 4-22 1-27-8 4-2 7-2 10-1M32 48c12 4 22 1 27-8-4-2-7-2-10-1" />
    <circle cx="32" cy="10" r="2" fill="#b07d2a" />
  </Icon>,
];

export function Meaning() {
  return (
    <section data-tone={IB_TONES.dawn} aria-labelledby="ib-meaning" className={cn(SECTION, "bg-[#fbf7ee]")}>
      <div className={cn(WRAP, "text-center")}>
        <p className={cn(TITLE, "font-display text-[#96661c]")}>
          {IB_PAGE.motto.map((m) => (
            <span key={m} className="inline-block px-[0.15em]">{m}</span>
          ))}
        </p>
        <h2 id="ib-meaning" className={cn(SUB, "mt-10")}>{meaning.title}</h2>
        <p className={cn(READ, "mx-auto mt-3 max-w-[44rem]")}>{meaning.text}</p>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {meaning.elements.map(([name, text], i) => (
            <li key={name} className="flex flex-col items-center rounded-[1.25rem] border border-[#b07d2a]/25 bg-white/70 px-6 py-8">
              {ELEMENTS[i]}
              <h3 className={cn(SUB, "mt-5")}>{name}</h3>
              <p className="mt-3 leading-relaxed text-pretty text-[#0f2b33]/80">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ShwasaDhyana() {
  const { prepare } = shwasa;
  return (
    <section id="programmes" data-tone={IB_TONES.pearl} aria-labelledby="ib-programmes" className={cn(SECTION, "bg-[#eef0ea]")}>
      <div className={WRAP}>
        <div className="text-center">
          <h2 id="ib-programmes" className={TITLE}>{programmes.title}</h2>
          <p className={cn(EYEBROW, "mt-4")}>{programmes.name}</p>
        </div>

        <div id="shwasa" className="mt-12 grid items-center gap-x-[clamp(2rem,5vw,5rem)] gap-y-8 md:grid-cols-2">
          <Image src={`${DIR}misty-dawn.webp`} alt="Morning mist over a forest, snow mountains behind" width={1400} height={928} sizes="(min-width: 768px) 40rem, 92vw" className="aspect-[4/3] w-full rounded-[1.25rem] object-cover" />
          <div>
            <h3 className={TITLE}>{shwasa.name}</h3>
            <p className="mt-4 font-serif text-[clamp(1.15rem,1.05rem+0.5vw,1.45rem)] leading-snug text-[#96661c] italic">{shwasa.line}</p>
            <div className="mt-5 space-y-4">
              {shwasa.paras.map((p) => (
                <p key={p} className={READ}>{p}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-[1.5rem] bg-white/75 p-[clamp(1.5rem,4vw,3.5rem)]">
          <h3 className={SUB}>{prepare.title}</h3>
          <p className={cn(READ, "mt-3 max-w-[46rem]")}>{prepare.text}</p>
          <ul className="mt-7 grid gap-x-10 gap-y-6 md:grid-cols-3">
            {prepare.steps.map(([name, text]) => (
              <li key={name} className="border-t border-[#b07d2a]/50 pt-4">
                <h4 className="font-display text-[1.25rem] text-[#96661c]">{name}</h4>
                <p className="mt-2 leading-relaxed text-pretty text-[#0f2b33]/85">{text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-x-10 gap-y-4 border-t border-[#0f2b33]/12 pt-7 md:grid-cols-3">
            {prepare.after.map((p) => (
              <p key={p} className="leading-relaxed text-pretty text-[#0f2b33]/85">{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HamsaMandala() {
  return (
    <section id="hamsa" data-tone={IB_TONES.dawn} aria-labelledby="ib-hamsa" className={cn(SECTION, "bg-[#fbf7ee]")}>
      <div className={cn(WRAP, "grid items-center gap-x-[clamp(2rem,5vw,5rem)] gap-y-8 md:grid-cols-2")}>
        <div>
          <h2 id="ib-hamsa" className={TITLE}>{HMK.name}</h2>
          <ul className="mt-6 divide-y divide-[#b07d2a]/30 border-y border-[#b07d2a]/30">
            {HMK.topics.map((t) => (
              <li key={t.title} className="py-5">
                <h3 className={cn(SUB, "text-[#96661c]")}>{t.title}</h3>
                <p className={cn(READ, "mt-2")}>{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="max-md:order-first max-md:mx-auto max-md:max-w-[20rem]">
          <Mandala />
        </div>
      </div>
    </section>
  );
}

export function TattTvamAsi() {
  return (
    <section data-tone={IB_TONES.sea} aria-labelledby="ib-tattvam" className={cn(SECTION, "bg-[#0f2b33] text-[#eef0ea]")}>
      <div className="mx-auto max-w-[52rem] text-center">
        <h2 id="ib-tattvam" className={cn(TITLE, "text-[#f3dca8]")}>{tattvam.title}</h2>
        <p className="mt-5 text-[clamp(1.1rem,1rem+0.55vw,1.4rem)] leading-[1.65] text-pretty">{tattvam.text}</p>
      </div>
    </section>
  );
}

/** Native details elements: they open without JavaScript and by keyboard. */
export function GuidelineGroups() {
  return (
    <section id="guidelines" data-tone={IB_TONES.pearl} aria-labelledby="ib-guidelines" className={cn(SECTION, "bg-[#eef0ea]")}>
      <div className={cn(WRAP, "grid items-start gap-x-[clamp(2rem,5vw,5rem)] gap-y-8 md:grid-cols-[4fr_7fr]")}>
        <div>
          <h2 id="ib-guidelines" className={TITLE}>Guidelines</h2>
          <p className={cn(READ, "mt-4 mb-7")}>{GUIDELINES.intro}</p>
          <Button href={IB_ROUTES.register}>{GUIDELINES.register}</Button>
        </div>
        <div data-no-split className="border-t border-[#0f2b33]/20">
          {GUIDELINE_GROUPS.map(([name, rules], i) => (
            <details key={name} open={i === 0} className="group border-b border-[#0f2b33]/20">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 transition-colors hover:text-[#96661c] [&::-webkit-details-marker]:hidden">
                <h3 className={SUB}>{name}</h3>
                <span aria-hidden className="relative size-4 shrink-0 text-[#96661c]">
                  <span className="absolute top-1/2 left-0 h-px w-full bg-current" />
                  <span className="absolute top-0 left-1/2 h-full w-px bg-current transition-transform duration-300 group-open:scale-y-0" />
                </span>
              </summary>
              <ul className="list-disc space-y-2 pb-6 pl-5 leading-relaxed text-[#0f2b33]/85 marker:text-[#b07d2a]">
                {rules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Credits asked for by the photographs' licences. */
export function PhotoCredits() {
  return (
    <p className="bg-[#eef0ea] px-[var(--space-gutter)] pb-5 text-xs leading-relaxed text-[#0f2b33]/60">
      <span className="mx-auto block max-w-[80rem]">
        Photos via Wikimedia Commons, resized:{" "}
        {(HERO as string) === "lake" && (
          <>“Lake Louise Sunrise1” by David Zhang (<a className="underline" href="https://creativecommons.org/licenses/by-sa/2.0/" target="_blank" rel="noreferrer">CC BY-SA 2.0</a>), </>
        )}
        “Lake in Dome Creek” by Jakub Fryš (<a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>).
      </span>
    </p>
  );
}
