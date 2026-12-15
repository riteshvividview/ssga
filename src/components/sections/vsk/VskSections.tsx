"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/animations/gsap";
import { HUB, VSK, type SyncPhotos } from "@/constants/syncWithNature";
import { cn } from "@/lib/cn";
import { GUTTER, READ, Slot, useIntro } from "../sync/Light";

/**
 * Vriksha Shwasa Kriya has its own light: Surya, the sun at dawn. Indigo night turning to saffron,
 * where the Sync with Nature hub is green leaves on cream.
 */
export const VSK_TONES = { night: "#18142c", dusk: "#2b2147", paper: "#fbf1e3", saffron: "#f6dcae" } as const;
const DISPLAY = "font-display leading-[0.98]! tracking-[-0.04em] text-balance";
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------------------------------------------------------- dawn */

/** Dawn: an old tree against the first light; the picture settles closer as you scroll. */
export function DawnHero() {
  const ref = useRef<HTMLElement>(null);
  useIntro(ref);
  useGSAP(
    () => {
      if (still()) return;
      const st = { trigger: ref.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-photo]", { scale: 1.12, yPercent: 6, ease: "none", scrollTrigger: st });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} id="vsk" data-tone={VSK_TONES.night} aria-label="Vriksha Shwasa Kriya" className="relative h-svh overflow-hidden text-[#fbf1e3]">
      <div data-photo className="absolute inset-0 origin-bottom">
        <Image src="/images/sync-with-nature/vsk-dawn-tree.webp" alt="An old tree standing in the mist at dawn" fill priority sizes="100vw" className="object-cover object-[62%_50%]" />
      </div>
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(100deg,rgba(24,20,44,0.78)_0%,rgba(24,20,44,0.35)_45%,transparent_70%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[30svh] bg-gradient-to-t from-[#18142c] to-transparent" />

      <div className={cn("relative mx-auto flex h-svh max-w-[96rem] flex-col justify-center", GUTTER)}>
        <p className="font-label text-xs tracking-[0.4em] text-[#f2c55c] uppercase">{VSK.name}</p>
        <h1 data-no-split className={cn(DISPLAY, "mt-8 text-[clamp(3rem,1.2rem+7vw,9.5rem)]")}>
          <span className="block">{VSK.nurture[0]}</span>
          <span className="block pb-[0.1em] font-serif tracking-[-0.02em] text-[#f2c55c] italic">{VSK.nurture[1]}</span>
        </h1>
        <blockquote data-sub data-no-split className="mt-12 max-w-[30rem] font-serif text-[clamp(1.1rem,1rem+0.5vw,1.45rem)] leading-[1.5] text-[#fbf1e3]/90 italic">
          {VSK.quote.map((l, i) => (
            <span key={l} className={cn("block", i === 3 && "mt-1 font-display text-[#f2c55c] not-italic")}>{l}</span>
          ))}
        </blockquote>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- the four movements, sideways */

const MOVES = [
  { img: "touch", alt: "A hand resting on the bark of a tree", pos: "50% 50%" },
  { img: "sun", alt: "The sun shining through the branches of a tree", pos: "50% 55%" },
  { img: "breath-in", alt: "A woman among the leaves of a tree, eyes closed, breathing in", pos: "40% 42%" },
  { img: "breath-out", alt: "A man resting under the leaves of a tree, eyes closed", pos: "55% 36%" },
] as const;

/** Recharge Everyday: the four movements of VSK pass sideways, one full screen each. */
export function Ritual() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const track = ref.current!.querySelector<HTMLElement>("[data-track]")!;
        gsap.to(track, {
          x: () => -(track.scrollWidth - innerWidth),
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: () => `+=${track.scrollWidth - innerWidth}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <section ref={ref} data-tone={VSK_TONES.paper} aria-labelledby="recharge" className="relative overflow-hidden">
      <div data-track className="flex flex-col md:h-svh md:w-max md:flex-row">
        <div className={cn("flex flex-col justify-center bg-[#fbf1e3] py-[clamp(3rem,8svh,6rem)] md:py-0 text-[#2a1a10] md:h-full md:w-[52vw]", GUTTER)}>
          <p className="font-label text-xs tracking-[0.4em] text-[#b8701a] uppercase">VSK</p>
          <h2 id="recharge" className={cn(DISPLAY, "mt-6 text-[clamp(2.6rem,1.4rem+4.4vw,6.4rem)]")}>{VSK.recharge.title}</h2>
          <p className={cn(READ, "mt-8 max-w-[34rem]")}>{VSK.recharge.text}</p>
          <p aria-hidden className="mt-12 hidden items-center gap-4 font-label text-[0.68rem] tracking-[0.3em] text-[#b8701a] uppercase md:flex">
            Scroll <span className="block h-px w-16 bg-current" />
          </p>
        </div>
        {HUB.steps.map((word, i) => {
          const m = MOVES[i]!;
          return (
            <article key={word} className="relative flex min-h-[70svh] flex-col justify-between overflow-hidden p-[var(--space-gutter)] text-[#fbf1e3] md:h-full md:w-[78vw] lg:w-[62vw]">
              <Image src={`/images/vsk/${m.img}.webp`} alt={m.alt} fill sizes="(min-width: 1024px) 62vw, (min-width: 768px) 78vw, 100vw" className="object-cover" style={{ objectPosition: m.pos }} />
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(24,20,44,0.82),rgba(24,20,44,0.1)_55%,rgba(24,20,44,0.35))]" />
              <span aria-hidden className="relative font-serif text-[clamp(5rem,3rem+9vw,13rem)] leading-[0.8] text-[#f2c55c]/80 italic">{String(i + 1).padStart(2, "0")}</span>
              <h3 className={cn(DISPLAY, "relative text-[clamp(2.8rem,1.4rem+5vw,7rem)]")}>{word}</h3>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- origin */

/** Origin: the words stay put while the photograph of the sun through the branches scrolls past them. */
export function Origin() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (still()) return;
      gsap.fromTo("[data-drift]", { yPercent: -12 }, { yPercent: 12, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} data-tone={VSK_TONES.saffron} aria-labelledby="origin" className={cn("relative text-[#2a1a10]", GUTTER)}>
      <div className="mx-auto grid max-w-[96rem] gap-12 py-[clamp(3rem,8svh,6rem)] md:grid-cols-12">
        <div className="relative h-[70svh] overflow-hidden rounded-[1.5rem] md:col-span-6 md:h-[150svh]">
          <div data-drift className="absolute inset-x-0 -inset-y-[14%]">
            <Image src="/images/vsk/origin.webp" alt="The sun shining through the branches of a tree" fill sizes="(min-width: 768px) 46vw, 92vw" className="object-cover object-[60%_50%]" />
          </div>
        </div>
        <div className="self-start md:sticky md:top-[calc(50svh-14rem)] md:col-span-5 md:col-start-8">
          <p className="font-label text-xs tracking-[0.4em] text-[#b8701a] uppercase">{VSK.origin.title}</p>
          <h2 id="origin" className={cn(DISPLAY, "mt-6 text-[clamp(2.4rem,1.3rem+3.6vw,5rem)]")}>{VSK.origin.name}</h2>
          <p className="mt-6 font-serif text-[clamp(1.15rem,1rem+0.6vw,1.6rem)] leading-snug italic">
            {VSK.origin.by} <span className="text-[#b8701a]">{VSK.origin.year}</span>
          </p>
          <p className={cn(READ, "mt-8 border-t border-[#2a1a10]/15 pt-8")}>{VSK.origin.text}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- the science */

const SCIENCE_IMG = [
  ["s-sun", "Sunlight shining through a green leaf"],
  ["s-tree", "Sunlit leaves of a tree"],
  ["s-you", "A monk sitting in meditation under a large tree"],
  ["s-chakra", "Morning light falling between tree trunks"],
] as const;

/** Sun → Tree → You → Chakra on indigo: each step a photograph and its words, alternating sides. */
export function Science() {
  return (
    <section data-tone={VSK_TONES.night} aria-labelledby="science" className={cn("relative text-[#f6dcae]", GUTTER)}>
      <div className="mx-auto max-w-[96rem] pt-[clamp(3rem,8svh,6rem)] pb-[clamp(2rem,5svh,4rem)]">
        <h2 id="science" className={cn(DISPLAY, "max-w-[14ch] text-[clamp(2.4rem,1.3rem+4vw,5.6rem)]")}>{VSK.science.title}</h2>
        <p className={cn(READ, "mt-6 max-w-[34rem] text-[#f6dcae]/80")}>{VSK.science.lead}</p>
      </div>
      <ol className="mx-auto grid max-w-[96rem] gap-[clamp(2rem,5svh,4rem)] pb-[clamp(3rem,8svh,6rem)]">
        {VSK.science.steps.map(([name, text], i) => (
          <li key={name} className="grid items-center gap-10 md:grid-cols-12">
            <div className={cn("relative aspect-[4/3] overflow-hidden rounded-[1.5rem] md:col-span-6", i % 2 && "md:order-2 md:col-start-7")}>
              <Image src={`/images/vsk/${SCIENCE_IMG[i]![0]}.webp`} alt={SCIENCE_IMG[i]![1]} fill sizes="(min-width: 768px) 46vw, 92vw" className="object-cover" />
            </div>
            <div className={cn("md:col-span-5", i % 2 ? "md:order-1 md:col-start-1" : "md:col-start-8")}>
              <p className="font-serif text-[1.2rem] text-[#f2c55c] italic">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-label text-[clamp(1.8rem,1.3rem+1.8vw,3rem)] tracking-[0.2em] text-[#f2c55c]">{name}</h3>
              <p className={cn(READ, "mt-5 text-[#f6dcae]/85")}>{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------------------------------------------------------------- evident: an editorial page */

/** It's Evident & Tangible: Calm Mind set as a printed page, the breath's numbers in the margin. */
export function Evident() {
  const [intro, count, ...rest] = VSK.calm.text;
  const nums = ["21,600", "900", "15"];
  return (
    <section data-tone={VSK_TONES.paper} aria-labelledby="evident" className={cn("relative text-[#2a1a10]", GUTTER)}>
      <div className="mx-auto max-w-[96rem] border-b border-[#2a1a10]/15 pt-[clamp(3rem,8svh,6rem)] pb-10">
        <h2 id="evident" className={cn(DISPLAY, "text-[clamp(2.6rem,1rem+6vw,8rem)]")}>{VSK.evident}</h2>
      </div>
      <div className="mx-auto grid max-w-[96rem] gap-12 py-[clamp(2rem,5svh,4rem)] md:grid-cols-12">
        <aside className="md:col-span-3">
          <h3 className="font-label text-xs tracking-[0.4em] text-[#b8701a] uppercase">{VSK.calm.title}</h3>
          <dl className="mt-10 grid gap-8">
            {nums.map((n) => (
              <div key={n} className="border-t border-[#2a1a10]/15 pt-4">
                <dd className="font-serif text-[clamp(2.6rem,1.6rem+3vw,4.6rem)] leading-none text-[#b8701a] italic">{n}</dd>
              </div>
            ))}
          </dl>
        </aside>
        <div className="md:col-span-8 md:col-start-5">
          <p data-no-split className={cn(READ, "first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-serif first-letter:text-[4.6em] first-letter:leading-[0.8] first-letter:text-[#b8701a]")}>{intro}</p>
          <p data-no-split className="my-12 border-l-2 border-[#e9973a] pl-6 font-serif text-[clamp(1.3rem,1.05rem+1vw,2rem)] leading-[1.4] italic">{count}</p>
          <div className="gap-12 md:columns-2">
            {rest.map((t) => (
              <p key={t} className={cn(READ, "mb-6 break-inside-avoid")}>{t}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- balancing body: the healing trees */

const TREES = [
  { text: "Arjuna tree is choosen for heart ailments", img: "arjuna", alt: "An Arjuna tree (Terminalia arjuna)" },
  { text: "Blackberry tree for diabetes", img: "jamun", alt: "Ripe fruits of the jamun tree (Syzygium cumini)" },
  { text: "Adusa tree for respiratory problems", img: "adusa", alt: "Leaves of the Adusa plant (Justicia adhatoda)" },
] as const;

/** Balancing Body: three healing trees as cards, the teaching beside them. */
export function Balance() {
  return (
    <section data-tone={VSK_TONES.saffron} aria-labelledby="balance" className={cn("relative text-[#2a1a10]", GUTTER)}>
      <div className="mx-auto grid max-w-[96rem] gap-12 pt-[clamp(3rem,8svh,6rem)] md:grid-cols-12">
        <h2 id="balance" className={cn(DISPLAY, "text-[clamp(2.4rem,1.3rem+4vw,5.6rem)] md:col-span-5")}>{VSK.balance.title}</h2>
        <p className={cn(READ, "md:col-span-6 md:col-start-7")}>{VSK.balance.text[0]}</p>
      </div>
      <ul className="mx-auto mt-[clamp(2rem,5svh,4rem)] grid max-w-[96rem] gap-5 md:grid-cols-3">
        {TREES.map((t) => (
          <li key={t.img} className="overflow-hidden rounded-[1.5rem] bg-[#fbf1e3] shadow-[0_30px_60px_-40px_rgba(120,60,10,0.5)]">
            <figure className="relative aspect-[4/3]">
              <Image src={`/images/vsk/${t.img}.webp`} alt={t.alt} fill sizes="(min-width: 768px) 31vw, 92vw" className="object-cover" />
            </figure>
            <p className="p-7 font-display text-[clamp(1.3rem,1.05rem+0.8vw,1.8rem)] leading-[1.2] tracking-[-0.02em]">{t.text}</p>
          </li>
        ))}
      </ul>
      <div className="mx-auto max-w-[96rem] py-[clamp(3rem,8svh,6rem)] md:grid md:grid-cols-12">
        {VSK.balance.text.slice(1).map((t) => (
          <p key={t} className={cn(READ, "mb-6 md:col-span-8 md:col-start-5")}>{t}</p>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- practice: back to the earth, at dusk */

export function Practice({ photos }: { photos: SyncPhotos }) {
  return (
    <section data-tone={VSK_TONES.dusk} aria-labelledby="practice" className={cn("relative text-[#f6dcae]", GUTTER)}>
      <div className="mx-auto grid max-w-[96rem] gap-12 py-[clamp(3rem,8svh,6rem)] md:grid-cols-12 md:items-start">
        <h2 id="practice" className={cn(DISPLAY, "text-[clamp(2.4rem,1.3rem+4vw,5.6rem)] md:col-span-5")}>{VSK.practice.title}</h2>
        <div className="md:col-span-6 md:col-start-7">
          {VSK.practice.text.map((t) => (
            <p key={t} className={cn(READ, "mb-6 text-[#f6dcae]/85")}>{t}</p>
          ))}
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <Slot slot="practice" photos={photos} sizes="(min-width: 768px) 22vw, 92vw" className="aspect-[3/2]" />
            <Slot slot="earthing" photos={photos} sizes="(min-width: 768px) 22vw, 92vw" className="aspect-[3/2]" />
          </div>
        </div>
      </div>
    </section>
  );
}
