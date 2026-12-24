import Image from "next/image";
import { CEREMONY, CURING, FOOTSTEPS, GARDENER, GURU_PARENT, KRIYAS, SHOWER, UTTARA_TONES, VOICE } from "@/constants/uttaradhikari";
import { cn } from "@/lib/cn";
import { Gifts, TempleFront } from "./OpeningArt";

const DIR = "/images/uttaradhikari/";
const HALF = "(min-width: 768px) 45vw, 92vw";
const TONE = UTTARA_TONES.jasmine;
const SECTION = "relative px-[var(--space-gutter)] pb-[clamp(4.5rem,13svh,8rem)] text-[#4a1512] max-md:pb-12";
const ROW = "mx-auto grid max-w-[80rem] items-center gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-10 max-md:gap-y-7 md:grid-cols-2";
const LINE = "font-display text-[clamp(1.35rem,1.1rem+1.1vw,2.05rem)] leading-[1.3]! tracking-[-0.018em] text-pretty text-[#8c0f18] max-md:text-[1.15rem] max-md:leading-[1.45]!";
const READ = "text-[clamp(1.02rem,0.97rem+0.28vw,1.18rem)] max-md:text-base leading-[1.65] text-pretty";
const PICTURE = "w-full rounded-[0.4rem] object-cover";

/** Her name and portrait. No text motion here, so nothing is empty when the page opens. */
export function OpeningSection() {
  return (
    <section id="threshold" data-tone={TONE} data-no-split aria-labelledby="uttara-title" className={cn(SECTION, "pt-[clamp(7.5rem,15svh,9rem)] max-md:pt-28")}>
      <div className={cn(ROW, "items-start md:grid-cols-[5fr_7fr]! md:gap-x-[clamp(2rem,4vw,4rem)]")}>
        <div className="md:pt-8">
          <h1 id="uttara-title" className="text-[clamp(2.8rem,1.6rem+3.8vw,5.2rem)] leading-none! tracking-[-0.04em] text-[#8c0f18] max-md:text-[2.4rem]">Ma Srikeerthi</h1>
          <p className="mt-5 font-label text-sm tracking-[0.3em] uppercase">Uttaradhikari</p>
          <p className={cn(LINE, "mt-8")}>{GURU_PARENT[0]}</p>
          <p className={cn(READ, "mt-4")}>{GURU_PARENT[1]}</p>
          <Gifts className="mt-6 border-t border-[#b98a2c]/40 pt-5" />
        </div>
        <TempleFront className="mx-auto w-full max-w-[46rem]" />
      </div>
    </section>
  );
}

/** The chosen flower, in words only. */
export function GardenerSection() {
  return (
    <section data-tone={TONE} aria-label="The chosen flower" className={SECTION}>
      <div className="mx-auto max-w-[52rem] space-y-5 text-center">
        <p className={READ}>{GARDENER[0]}</p>
        <p className={READ}>{GARDENER[1]}</p>
        <p className={cn(LINE, "pt-3 text-balance")}>{GARDENER[2]}</p>
      </div>
    </section>
  );
}

/** Her voice, her word, her nature. */
export function VoiceSection() {
  return (
    <section data-tone={TONE} aria-label="Her voice" className={SECTION}>
      <div className={ROW}>
        <Image src={`${DIR}singing.jpg`} alt="Ma Srikeerthi sings with closed eyes" width={1280} height={851} sizes={HALF} className={cn(PICTURE, "aspect-[5/4] object-[46%_30%]")} />
        <div>
          <h2 className={LINE}>{VOICE.song}</h2>
          <p className={cn(READ, "mt-6")}>{VOICE.word}</p>
          <p className={cn(READ, "mt-4")}>{VOICE.mother}</p>
        </div>
      </div>
      <div className="mx-auto mt-[clamp(3.5rem,10svh,6rem)] max-md:mt-10 max-w-[60rem] text-center">
        <p data-no-split className={READ}>
          {VOICE.virtues[0]} <span className={cn(LINE, "my-4 block text-balance text-[clamp(1.6rem,1.1rem+2.2vw,3rem)] max-md:text-[1.4rem]")}>{VOICE.virtues[1]}</span> {VOICE.virtues[2]}
        </p>
        <p className={cn(READ, "mt-5")}>{VOICE.ashram}</p>
      </div>
    </section>
  );
}

/** The day of the anointing. */
export function CeremonySection() {
  return (
    <section data-tone={TONE} aria-labelledby="ceremony-title" className={SECTION}>
      <div className={ROW}>
        <div>
          <h2 id="ceremony-title" className="text-[clamp(3rem,1.4rem+5.4vw,6.4rem)] max-md:text-[2.4rem] leading-none! tracking-[-0.05em] text-[#8c0f18] tabular-nums">{CEREMONY.date}</h2>
          <p className={cn(READ, "mt-6")}>{CEREMONY.day}</p>
          <p className={cn(READ, "mt-4")}>{CEREMONY.carpet}</p>
          <p className={cn(READ, "mt-4")}>{CEREMONY.homam}</p>
        </div>
        <Image src={`${DIR}offering.jpg`} alt="Sadguruji and Ma Srikeerthi make offerings into the fire" width={704} height={851} sizes={HALF} className={cn(PICTURE, "md:max-h-[84svh]")} />
      </div>
      <p className={cn(LINE, "mx-auto my-[clamp(3rem,9svh,5.5rem)] max-md:my-9 max-w-[52rem] text-center text-balance")}>{CEREMONY.blessed}</p>
      {/* both pictures end at the same height */}
      <div className="mx-auto grid max-w-[80rem] gap-4 md:grid-cols-[1280fr_704fr] md:gap-6">
        <Image src={`${DIR}procession.jpg`} alt="The procession under a ceremonial umbrella" width={1280} height={856} sizes="(min-width: 768px) 58vw, 92vw" className={cn(PICTURE, "md:h-[clamp(20rem,38vw,32rem)]")} />
        <Image src={`${DIR}flower-path.jpg`} alt="Sadguruji and Ma Srikeerthi walk the path strewn with flowers" width={704} height={851} sizes="(min-width: 768px) 32vw, 92vw" className={cn(PICTURE, "md:h-[clamp(20rem,38vw,32rem)]")} />
      </div>
      <p className={cn(READ, "mx-auto mt-8 max-w-[80rem]")}>{CEREMONY.dais}</p>
    </section>
  );
}

/** The outpouring and the announcing of her name: the one passage on kumkum red. */
export function ShowerSection() {
  return (
    <section data-tone={TONE} aria-label="The outpouring of flowers" className="relative mb-[clamp(4.5rem,13svh,8rem)] px-[var(--space-gutter)] py-[clamp(4.5rem,13svh,8rem)] max-md:mb-12 max-md:py-12 text-[#fff1da]" style={{ background: UTTARA_TONES.kumkum }}>
      <div className={ROW}>
        <div className="grid grid-cols-2 gap-3 md:gap-5">
          <Image src={`${DIR}shower-first.jpg`} alt="Flowers are poured over Ma Srikeerthi" width={589} height={851} sizes="(min-width: 768px) 24vw, 46vw" className={PICTURE} />
          <Image src={`${DIR}shower-full.jpg`} alt="" width={589} height={851} sizes="(min-width: 768px) 24vw, 46vw" className={PICTURE} />
        </div>
        <div>
          <p className={cn(LINE, "text-[clamp(1.2rem,1.02rem+0.75vw,1.65rem)] max-md:text-[1.1rem] leading-[1.4]! text-[#fff1da]")}>{SHOWER.pouring}</p>
          <p className={cn(READ, "mt-6 text-[#fff1da]/85")}>{SHOWER.delight}</p>
        </div>
      </div>
      <div className="mx-auto mt-[clamp(3.5rem,10svh,6rem)] max-md:mt-10 max-w-[60rem] text-center">
        <p className={READ}>{SHOWER.thrice}</p>
        <p aria-hidden data-no-split className="my-7 font-display text-[clamp(2.6rem,1rem+8vw,8rem)] leading-none tracking-[-0.045em] text-[#ffc766]">{SHOWER.name}</p>
        <p className={cn(READ, "text-[#fff1da]/85")}>{SHOWER.garlands}</p>
      </div>
    </section>
  );
}

/** What she teaches. */
export function TeachingSection() {
  return (
    <section data-tone={TONE} aria-label="Her teaching" className={SECTION}>
      <div className={ROW}>
        <div>
          <h2 className={LINE}>{KRIYAS.boon}</h2>
          <p className={cn(READ, "mt-6")}>{KRIYAS.classes}</p>
          <p className={cn(READ, "mt-4")}>{KRIYAS.path}</p>
          <p className={cn(READ, "mt-4")}>{KRIYAS.saptah}</p>
        </div>
        <Image src={`${DIR}hands-on-tree.jpg`} alt="Two open palms resting on the bark of an old tree" width={1122} height={1402} sizes={HALF} className={cn(PICTURE, "max-md:aspect-[4/3] md:max-h-[84svh]")} />
      </div>
    </section>
  );
}

/** The Curing Tree and the Sunflower Vedic School. */
export function CareSection() {
  return (
    <section data-tone={TONE} aria-label="The Curing Tree and the Sunflower Vedic School" className={SECTION}>
      <div className="mx-auto max-w-[80rem]">
        <p className={cn(READ, "max-w-[44rem]")}>{CURING.lead}</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
          {CURING.programmes.map(([name, days, href]) => (
            <li key={name} className="flex flex-col rounded-[0.4rem] border border-[#c79a3b]/55 px-6 py-7 md:py-9">
              <h3 className="text-[clamp(1.5rem,1.2rem+1vw,2.1rem)] max-md:text-[1.3rem] leading-[1.15]! text-[#8c0f18]">{name}</h3>
              <p className="mt-2">{days}</p>
              <a href={href} target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-[#8c0f18] underline-offset-4 hover:underline">
                View programme <span aria-hidden>↗</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-9 grid gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-6 md:grid-cols-2">
          <p className={READ}>{CURING.rest}</p>
          <p className={READ}>{CURING.school}</p>
        </div>
      </div>
    </section>
  );
}

/** In the footsteps of Sadguruji. */
export function FootstepsSection() {
  return (
    <section data-tone={TONE} aria-label="In the footsteps of Sadguruji" className={SECTION}>
      <div className={ROW}>
        <Image src={`${DIR}padukas.jpg`} alt="Sadguruji blesses Ma Srikeerthi as she kneels with his padukas on her head" width={1280} height={851} sizes={HALF} className={cn(PICTURE, "aspect-[5/4] object-[42%_50%]")} />
        <div>
          <h2 className={LINE}>{FOOTSTEPS.beacon}</h2>
          <p className={cn(READ, "mt-6")}>{FOOTSTEPS.steps}</p>
        </div>
      </div>
      <div className="mx-auto mt-[clamp(3.5rem,10svh,6rem)] max-md:mt-10 max-w-[80rem]">
        <Image src={`${DIR}doorway.jpg`} alt="Sadguruji and Ma Srikeerthi come through the temple door, sunlight and flowers behind them" width={1280} height={856} sizes="(min-width: 1280px) 80rem, 92vw" className={cn(PICTURE, "md:aspect-[2/1] md:object-[50%_55%]")} />
      </div>
    </section>
  );
}
