import Image from "next/image";
import { HUB, VSK } from "@/constants/syncWithNature";
import { cn } from "@/lib/cn";

/*
 * Vriksha Shwasa Kriya, made simple (client, 2026-12-19): a dawn photograph, then plain sections of
 * the Ashram's own words with their photographs. No 3D and no motion beyond the page's own text
 * reveal. Every section has its own solid background.
 */
export const VSK_TONES = { night: "#18142c", dusk: "#2b2147", paper: "#fbf1e3", saffron: "#f6dcae" } as const;
const SECTION = "relative px-[var(--space-gutter)] py-[clamp(3.5rem,9svh,6rem)]";
const WRAP = "mx-auto max-w-[80rem]";
const LABEL = "font-label text-sm tracking-[0.32em] text-[#b8701a] uppercase";
const TITLE = "text-[clamp(2.1rem,1.4rem+2.8vw,4rem)] leading-[1.05]! tracking-[-0.03em] text-balance";
const READ = "text-[1.08rem] leading-[1.75] text-pretty";

export function DawnHero() {
  return (
    <section id="vsk" data-tone={VSK_TONES.night} data-no-split aria-label="Vriksha Shwasa Kriya" className="relative flex h-svh min-h-[34rem] flex-col justify-end overflow-hidden bg-[#18142c] text-[#fbf1e3]">
      <Image src="/images/sync-with-nature/vsk-dawn-tree.webp" alt="An old tree standing in the mist at dawn" fill priority sizes="(max-aspect-ratio: 3/2) 150vh, 100vw" className="object-cover object-[62%_50%]" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(24,20,44,0.92)_0%,rgba(24,20,44,0.62)_40%,rgba(24,20,44,0.12)_75%)]" />
      <div className="relative px-[var(--space-gutter)] pb-[clamp(2.5rem,8svh,5rem)]">
        <div className={WRAP}>
          <p className="font-label text-sm tracking-[0.36em] text-[#f2c55c] uppercase">{VSK.name}</p>
          <h1 className="mt-5 text-[clamp(2.6rem,1.4rem+5vw,6rem)] leading-[1.02]! tracking-[-0.04em]">
            <span className="block">{VSK.nurture[0]}</span>
            <span className="block font-serif tracking-[-0.02em] text-[#f2c55c] italic">{VSK.nurture[1]}</span>
          </h1>
          <blockquote className="mt-7 max-w-[30rem] font-serif text-[clamp(1.05rem,0.95rem+0.5vw,1.35rem)] leading-[1.5] text-[#fbf1e3]/90 italic">
            {VSK.quote.map((l, i) => (
              <span key={l} className={cn("block", i === 3 && "mt-1 font-display text-[#f2c55c] not-italic")}>{l}</span>
            ))}
          </blockquote>
        </div>
      </div>
    </section>
  );
}

const MOVES = [
  { img: "touch", alt: "A hand resting on the bark of a tree", pos: "50% 50%" },
  { img: "sun", alt: "The sun shining through the branches of a tree", pos: "50% 55%" },
  { img: "breath-in", alt: "A woman among the leaves of a tree, eyes closed, breathing in", pos: "40% 42%" },
  { img: "breath-out", alt: "A man resting under the leaves of a tree, eyes closed", pos: "55% 36%" },
] as const;

/** Recharge Everyday: the four movements, one photograph each. */
export function Ritual() {
  return (
    <section data-tone={VSK_TONES.paper} aria-labelledby="recharge" className={cn(SECTION, "bg-[#fbf1e3] text-[#2a1a10]")}>
      <div className={WRAP}>
        <p className={LABEL}>VSK</p>
        <h2 id="recharge" className={cn(TITLE, "mt-4")}>{VSK.recharge.title}</h2>
        <p className={cn(READ, "mt-6 max-w-[42rem]")}>{VSK.recharge.text}</p>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HUB.steps.map((word, i) => {
            const m = MOVES[i]!;
            return (
              <li key={word} className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-xl p-5 text-[#fbf1e3]">
                <Image src={`/images/vsk/${m.img}.webp`} alt={m.alt} fill sizes="(min-width: 1024px) 20rem, (min-width: 640px) 45vw, 92vw" className="object-cover" style={{ objectPosition: m.pos }} />
                <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(24,20,44,0.85),rgba(24,20,44,0.05)_60%,rgba(24,20,44,0.3))]" />
                <span aria-hidden className="relative font-serif text-5xl leading-none text-[#f2c55c] italic">{String(i + 1).padStart(2, "0")}</span>
                <span className="relative text-[1.7rem] leading-tight tracking-[-0.02em]">{word}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** The Ashram's own film of the practice. Loads only its first frame until played. */
export function VskFilm() {
  return (
    <section data-tone="#1b1530" aria-label="Vriksha Shwasa Kriya, the film" className={cn(SECTION, "bg-[#1b1530] text-[#f6dcae]")}>
      <div className={cn(WRAP, "max-w-[64rem]")}>
        <p className={cn(LABEL, "text-[#f2c55c]")}>Watch</p>
        <video controls playsInline preload="metadata" className="mt-6 aspect-video w-full rounded-[1.25rem] bg-black object-contain">
          <source src="/videos/vriksha-shwasa-kriya.mp4#t=0.5" type="video/mp4" />
        </video>
      </div>
    </section>
  );
}

export function Origin() {
  return (
    <section data-tone={VSK_TONES.saffron} aria-labelledby="origin" className={cn(SECTION, "bg-[#f6dcae] text-[#2a1a10]")}>
      <div className={cn(WRAP, "grid items-center gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-8 md:grid-cols-2")}>
        <Image src="/images/vsk/origin.webp" alt="The sun shining through the branches of a tree" width={1400} height={933} sizes="(min-width: 768px) 40rem, 92vw" className="aspect-[3/2] w-full rounded-xl object-cover object-[60%_50%]" />
        <div>
          <p className={LABEL}>{VSK.origin.title}</p>
          <h2 id="origin" className={cn(TITLE, "mt-4")}>{VSK.origin.name}</h2>
          <p className="mt-5 font-serif text-[1.3rem] leading-snug italic">
            {VSK.origin.by} <span className="text-[#b8701a]">{VSK.origin.year}</span>
          </p>
          <p className={cn(READ, "mt-6 border-t border-[#2a1a10]/15 pt-6")}>{VSK.origin.text}</p>
        </div>
      </div>
    </section>
  );
}

const SCIENCE_IMG = [
  ["s-sun", "Sunlight shining through a green leaf"],
  ["s-tree", "Sunlit leaves of a tree"],
  ["s-you", "A monk sitting in meditation under a large tree"],
  ["s-chakra", "Morning light falling between tree trunks"],
] as const;

/** Sun, Tree, You, Chakra: four steps, each a photograph and its words. */
export function Science() {
  return (
    <section data-tone={VSK_TONES.night} aria-labelledby="science" className={cn(SECTION, "bg-[#18142c] text-[#f6dcae]")}>
      <div className={WRAP}>
        <h2 id="science" className={TITLE}>{VSK.science.title}</h2>
        <p className={cn(READ, "mt-5 max-w-[40rem] text-[#f6dcae]/80")}>{VSK.science.lead}</p>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VSK.science.steps.map(([name, text], i) => (
            <li key={name}>
              <Image src={`/images/vsk/${SCIENCE_IMG[i]![0]}.webp`} alt={SCIENCE_IMG[i]![1]} width={800} height={1000} sizes="(min-width: 1024px) 19rem, (min-width: 640px) 45vw, 92vw" className="aspect-[4/5] w-full rounded-xl object-cover" />
              <p className="mt-4 font-serif text-lg text-[#f2c55c] italic">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 font-label text-2xl tracking-[0.2em] text-[#f2c55c]">{name}</h3>
              <p className="mt-3 text-[1rem] leading-[1.7] text-[#f6dcae]/85">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** It's Evident & Tangible: Calm Mind, with the breath's numbers. */
export function Evident() {
  const [intro, count, ...rest] = VSK.calm.text;
  return (
    <section data-tone={VSK_TONES.paper} aria-labelledby="evident" className={cn(SECTION, "bg-[#fbf1e3] text-[#2a1a10]")}>
      <div className={WRAP}>
        <h2 id="evident" className={TITLE}>{VSK.evident}</h2>
        <p className={cn(LABEL, "mt-8")}>{VSK.calm.title}</p>
        <div className="mt-5 grid gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-8 md:grid-cols-2">
          <p className={READ}>{intro}</p>
          <p className="border-l-2 border-[#e9973a] pl-6 font-serif text-[clamp(1.2rem,1rem+0.8vw,1.7rem)] leading-[1.45] italic">{count}</p>
        </div>
        <p aria-hidden className="mt-8 flex flex-wrap gap-x-12 gap-y-3 font-serif text-[clamp(2.4rem,1.6rem+3vw,4.2rem)] leading-none text-[#b8701a] italic">
          <span>21,600</span>
          <span>900</span>
          <span>15</span>
        </p>
        <div className="mt-10 grid gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-6 md:grid-cols-2">
          {rest.map((t) => (
            <p key={t} className={READ}>{t}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

const TREES = [
  { text: "Arjuna tree is choosen for heart ailments", img: "arjuna", alt: "An Arjuna tree (Terminalia arjuna)" },
  { text: "Blackberry tree for diabetes", img: "jamun", alt: "Ripe fruits of the jamun tree (Syzygium cumini)" },
  { text: "Adusa tree for respiratory problems", img: "adusa", alt: "Leaves of the Adusa plant (Justicia adhatoda)" },
] as const;

/** Balancing Body: three healing trees and the teaching. */
export function Balance() {
  return (
    <section data-tone={VSK_TONES.saffron} aria-labelledby="balance" className={cn(SECTION, "bg-[#f6dcae] text-[#2a1a10]")}>
      <div className={WRAP}>
        <h2 id="balance" className={TITLE}>{VSK.balance.title}</h2>
        <div className="mt-6 grid gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-6 md:grid-cols-2">
          {VSK.balance.text.map((t) => (
            <p key={t} className={READ}>{t}</p>
          ))}
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {TREES.map((t) => (
            <li key={t.img} className="overflow-hidden rounded-xl bg-[#fbf1e3]">
              <Image src={`/images/vsk/${t.img}.webp`} alt={t.alt} width={900} height={675} sizes="(min-width: 768px) 26rem, 92vw" className="aspect-[4/3] w-full object-cover" />
              <p className="p-6 text-[1.3rem] leading-[1.25] tracking-[-0.01em]">{t.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Practice() {
  return (
    <section data-tone={VSK_TONES.dusk} aria-labelledby="practice" className={cn(SECTION, "bg-[#2b2147] text-[#f6dcae]")}>
      <div className={cn(WRAP, "grid gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-8 md:grid-cols-[5fr_7fr]")}>
        <div>
          <h2 id="practice" className={TITLE}>{VSK.practice.title}</h2>
          <Image src="/images/vsk/practice-under-tree.webp" alt="A woman in white meditating under a large tree in the morning light" width={941} height={528} sizes="(min-width: 768px) 30rem, 92vw" className="mt-8 w-full rounded-[1.25rem] object-cover" />
        </div>
        <div>
          {VSK.practice.text.map((t) => (
            <p key={t} className={cn(READ, "mb-6 text-[#f6dcae]/85")}>{t}</p>
          ))}
          <a href="/vsk/guidelines" className="mt-4 inline-flex items-center gap-3 rounded-full border border-[#f2c55c] px-7 py-3 font-label text-sm tracking-[0.2em] text-[#f2c55c] uppercase transition-colors hover:bg-[#f2c55c] hover:text-[#2b2147]">
            Register <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
