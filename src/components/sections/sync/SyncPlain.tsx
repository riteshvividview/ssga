import Image from "next/image";
import { HUB, PLUG_IN, SYNC_INTRO, VSK } from "@/constants/syncWithNature";
import { cn } from "@/lib/cn";

/*
 * Sync with Nature, made simple (client, 2026-12-19): one photograph, the breath, and the two ways in
 * (Vriksha Shwasa Kriya and Plug-in), all in the Ashram's own words. No 3D, no pinned scenes. Every
 * section has its own solid background.
 */
export const SYNC_PLAIN_TONES = { leaf: "#1f3b2a", cream: "#f4efd8", sand: "#e9e1c3" } as const;
const SECTION = "relative px-[var(--space-gutter)] py-[clamp(3.5rem,9svh,6rem)] text-[#17301f]";
const WRAP = "mx-auto max-w-[80rem]";
const LABEL = "font-label text-sm tracking-[0.32em] text-[#2f6a45] uppercase";
const TITLE = "text-[clamp(2.1rem,1.4rem+2.8vw,4rem)] leading-[1.05]! tracking-[-0.03em] text-balance";
const READ = "text-[1.08rem] leading-[1.75] text-pretty";
const BUTTON = "inline-flex items-center gap-3 rounded-full bg-[#17301f] px-7 py-3 font-label text-sm tracking-[0.18em] text-[#f4efd8] uppercase transition-colors hover:bg-[#2f6a45]";

export function SyncOpening() {
  return (
    <section id="breathe" data-tone={SYNC_PLAIN_TONES.leaf} data-no-split aria-labelledby="sync-title" className="relative flex h-svh min-h-[34rem] flex-col justify-end overflow-hidden bg-[#1f3b2a] text-[#fffaf0]">
      <Image src="/images/sync-with-nature/foggy-morning-tree.webp" alt="A tree standing in a foggy meadow on a quiet morning" fill priority sizes="(max-aspect-ratio: 3/2) 150vh, 100vw" className="object-cover object-[50%_30%]" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(12,28,18,0.9)_0%,rgba(12,28,18,0.55)_38%,rgba(12,28,18,0)_72%)]" />
      <div className="relative px-[var(--space-gutter)] pb-[clamp(2.5rem,8svh,5rem)]">
        <div className={WRAP}>
          <h1 id="sync-title" className="text-[clamp(2.6rem,1.4rem+5vw,6.4rem)] leading-[1.02]! tracking-[-0.04em]">
            <span className="block">{SYNC_INTRO.title[0]}</span>
            <span className="block font-serif tracking-[-0.02em] text-[#f6e2a8] italic">{SYNC_INTRO.title[1]}</span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-[1.12rem] leading-relaxed text-[#fffaf0]/90">
            {SYNC_INTRO.lines.map((l) => (
              <span key={l} className="block">{l}</span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}

const COUNTS = [
  ["21,600", "In 24 hrs a day"],
  ["900", "in one hour"],
  ["15", "in 1 minute"],
] as const;

/** Shwasa: the count of our breaths beside the forest in sunbeams. */
export function Shwasa() {
  return (
    <section data-tone={SYNC_PLAIN_TONES.cream} aria-labelledby="shwasa" className={cn(SECTION, "bg-[#f4efd8]")}>
      <div className={cn(WRAP, "grid items-center gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-10 md:grid-cols-2")}>
        <div>
          <p id="shwasa" className={LABEL}>Shwasa</p>
          <p data-no-split className="mt-5 max-w-[30rem] font-display text-[clamp(1.5rem,1.1rem+1.3vw,2.4rem)] leading-[1.2] tracking-[-0.015em] text-balance">{VSK.calm.shwasa}</p>
          <dl className="mt-10 grid grid-cols-3 border-t border-[#2f6a45]/25">
            {COUNTS.map(([n, label], i) => (
              <div key={n} className={cn("pt-5 pr-3", i && "border-l border-[#2f6a45]/25 pl-4")}>
                <dt className="font-label text-[0.68rem] tracking-[0.2em] uppercase opacity-70">{label}</dt>
                <dd className="mt-3 font-serif text-[clamp(2rem,1.4rem+2vw,3.4rem)] leading-none text-[#2f6a45]">{n}</dd>
              </div>
            ))}
          </dl>
          <p data-no-split className="mt-6 font-label text-[0.68rem] tracking-[0.2em] uppercase opacity-70">{HUB.rhythm}</p>
          <p data-no-split className="mt-8 max-w-[30rem] font-serif text-[clamp(1.2rem,1rem+0.6vw,1.6rem)] leading-snug text-[#2f6a45] italic">“{VSK.calm.prana}”</p>
        </div>
        <Image src="/images/sync-with-nature/forest-sunbeams-1600.webp" alt="Sunbeams falling through a misty forest" width={1600} height={1440} sizes="(min-width: 768px) 40rem, 92vw" className="aspect-[10/9] w-full rounded-xl object-cover" />
      </div>
    </section>
  );
}

/** Vriksha Shwasa Kriya: its teaser and the four steps. */
export function VskWay() {
  return (
    <section data-tone={SYNC_PLAIN_TONES.sand} aria-labelledby="hub-vsk" className={cn(SECTION, "bg-[#e9e1c3]")}>
      <div className={cn(WRAP, "grid items-center gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-8 md:grid-cols-2")}>
        <Image src="/images/vsk/touch.webp" alt="A hand resting on the bark of a tree" width={1400} height={1000} sizes="(min-width: 768px) 40rem, 92vw" className="aspect-[4/3] w-full rounded-xl object-cover" />
        <div>
          <p className={LABEL}>01</p>
          <h2 id="hub-vsk" className={cn(TITLE, "mt-4")}>{VSK.origin.name}</h2>
          <p className={cn(READ, "mt-6 max-w-[34rem]")}>{VSK.teaser}</p>
          <ol className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-[#2f6a45]/25 pt-6 sm:grid-cols-4">
            {HUB.steps.map((s, i) => (
              <li key={s} className="text-[1.05rem] leading-tight">
                <span aria-hidden className="mb-1 block font-serif text-[#2f6a45] italic">{String(i + 1).padStart(2, "0")}</span>
                {s}
              </li>
            ))}
          </ol>
          <a href="/vsk" className={cn(BUTTON, "mt-9")}>Read more <span aria-hidden>→</span></a>
        </div>
      </div>
    </section>
  );
}

/** Plug-in: its teaser and the day in brief. */
export function PlugInWay() {
  return (
    <section data-tone={SYNC_PLAIN_TONES.cream} aria-labelledby="hub-plug" className={cn(SECTION, "bg-[#f4efd8]")}>
      <div className={cn(WRAP, "grid items-center gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-8 md:grid-cols-2")}>
        <div className="md:order-2">
          <Image src="/images/sync-with-nature/mossy-roots.webp" alt="Moss-covered tree roots spreading across the forest floor" width={1400} height={1000} sizes="(min-width: 768px) 40rem, 92vw" className="aspect-[4/3] w-full rounded-xl object-cover object-[40%_60%]" />
        </div>
        <div>
          <p className={LABEL}>02</p>
          <h2 id="hub-plug" className={cn(TITLE, "mt-4")}>{PLUG_IN.title}</h2>
          <p className="mt-6 font-display text-[clamp(1.3rem,1.05rem+1vw,2rem)] leading-[1.25] tracking-[-0.015em] text-balance">{PLUG_IN.teaser}</p>
          <p className={cn(READ, "mt-5 max-w-[34rem]")}>{PLUG_IN.walks}</p>
          <ul className="mt-8 space-y-3 border-t border-[#2f6a45]/25 pt-6">
            {[PLUG_IN.day.start, PLUG_IN.day.steps[1], PLUG_IN.day.groups, PLUG_IN.day.lunch].map((t, i) => (
              <li key={t} className={i ? "leading-snug" : "font-display text-[1.4rem] text-[#8a5a12]"}>{t}</li>
            ))}
          </ul>
          <a href="/plug-in" className={cn(BUTTON, "mt-9")}>Read more <span aria-hidden>→</span></a>
        </div>
      </div>
    </section>
  );
}
