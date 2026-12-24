import Image from "next/image";
import { PLUG_IN } from "@/constants/syncWithNature";
import { cn } from "@/lib/cn";

/*
 * Plug-in (tree bathing), made simple (client, 2026-12-19): one photograph, the three parts and the day,
 * all in the Ashram's own words. No 3D. Every section has its own solid background.
 */
export const PLUG_TONES = { earth: "#120d09", cream: "#f4efd8", sand: "#e9e1c3" } as const;
const SECTION = "relative px-[var(--space-gutter)] py-[clamp(3.5rem,9svh,6rem)] text-[#17301f]";
const WRAP = "mx-auto max-w-[80rem]";
const TITLE = "text-[clamp(2.1rem,1.4rem+2.8vw,4rem)] leading-[1.05]! tracking-[-0.03em] text-balance";
const READ = "text-[1.08rem] leading-[1.75] text-pretty";

/** `part`: shown as a section of the Vriksha Shwasa Kriya page (Plug-in is part of VSK), not as a page of its own. */
export function PlugOpening({ part }: { part?: boolean }) {
  const Title = part ? "h2" : "h1";
  return (
    <section id="plug-in" data-tone={PLUG_TONES.earth} data-no-split aria-labelledby="plug-title" className="relative flex h-svh min-h-[34rem] flex-col justify-end overflow-hidden bg-[#120d09] text-[#f1e6cf]">
      <Image src="/images/sync-with-nature/plugin-grove.webp" alt="A path between tall trees and green tea bushes in the morning light" fill priority={!part} sizes="(max-aspect-ratio: 16/9) 177vh, 100vw" className="object-cover object-[50%_50%]" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(18,13,9,0.92)_0%,rgba(18,13,9,0.62)_40%,rgba(18,13,9,0)_75%)]" />
      <div className="relative px-[var(--space-gutter)] pb-[clamp(2.5rem,8svh,5rem)]">
        <div className={WRAP}>
          <p className="font-label text-sm tracking-[0.34em] text-[#f2b45c] uppercase">{PLUG_IN.science}</p>
          <Title id="plug-title" className="mt-4 text-[clamp(3rem,1.6rem+6vw,7.5rem)] leading-[0.96]! tracking-[-0.05em]">{PLUG_IN.title}</Title>
          <p className="mt-6 max-w-[36rem] text-[1.15rem] leading-relaxed text-[#f1e6cf]/90">{PLUG_IN.walks}</p>
          <p className="mt-5 font-serif text-[clamp(1.2rem,1rem+0.8vw,1.7rem)] text-[#f2c98a] italic">{PLUG_IN.date}</p>
        </div>
      </div>
    </section>
  );
}

const PHOTOS = [
  ["/images/sync-with-nature/trunk.webp", "The trunk of an old tree", "50% 50%"],
  ["/images/sync-with-nature/mossy-roots.webp", "Moss-covered roots of a tree", "50% 55%"],
  ["/images/sync-with-nature/canopy.webp", "Looking up into the canopy of the trees", "50% 50%"],
] as const;

export function PlugParts() {
  return (
    <section data-tone={PLUG_TONES.cream} aria-labelledby="plug-parts" className={cn(SECTION, "bg-[#f4efd8]")}>
      <div className={WRAP}>
        <h2 id="plug-parts" className={TITLE}>
          {PLUG_IN.heading[0]} <span className="font-serif text-[#8a5a12] italic">{PLUG_IN.heading[1]}</span>
        </h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {PLUG_IN.parts.map(([title, text], i) => (
            <li key={title} className="overflow-hidden rounded-xl bg-[#e9e1c3]">
              <Image src={PHOTOS[i]![0]} alt={PHOTOS[i]![1]} width={900} height={900} sizes="(min-width: 768px) 26rem, 92vw" className="aspect-[4/3] w-full object-cover" style={{ objectPosition: PHOTOS[i]![2] }} />
              <div className="p-6">
                <h3 className="text-[1.6rem] leading-[1.12] tracking-[-0.02em]">{title}</h3>
                <div className="mt-4 space-y-3 text-[1rem] leading-[1.7]">
                  {text.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The day: a line from 6:00 A.M. with a point at each part of it. */
export function PlugDay() {
  const d = PLUG_IN.day;
  return (
    <section data-tone={PLUG_TONES.sand} aria-labelledby="plug-day" className={cn(SECTION, "bg-[#e9e1c3]")}>
      <div className={cn(WRAP, "grid gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-8 md:grid-cols-[5fr_7fr]")}>
        <h2 id="plug-day" className={TITLE}>{d.title}</h2>
        <div>
          <ol className="relative border-l border-[#8a5a12]/45 pl-8">
            <li className="relative pb-7 font-display text-[1.6rem] text-[#8a5a12]">
              <span aria-hidden className="absolute top-[0.6em] -left-[2.3rem] size-3 rounded-full bg-[#c98a2b]" />
              {d.start}
            </li>
            {d.steps.map((s) => (
              <li key={s} className={cn(READ, "relative pb-6")}>
                <span aria-hidden className="absolute top-[0.7em] -left-[2.2rem] size-2 rounded-full bg-[#c98a2b]/80" />
                {s}
              </li>
            ))}
          </ol>
          <p className={cn(READ, "mt-4")}>{d.note}</p>
          <p className={cn(READ, "mt-5 font-semibold")}>{d.groups}</p>
          <p className="mt-2 text-sm text-[#17301f]/75">{d.lunch}</p>
          <a href="/plug-in/guidelines" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#17301f] px-7 py-3 font-label text-sm tracking-[0.18em] text-[#f4efd8] uppercase transition-colors hover:bg-[#2f6a45]">
            {d.book} <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
