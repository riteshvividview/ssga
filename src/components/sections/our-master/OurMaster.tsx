import Image from "next/image";
import { Eyebrow } from "@/components/ui/Type";
import { ASHRAMS, BLESSED, BOOK, FOREST, MASTER_TONES, SHLOKA, UNSEEN_HAND } from "@/constants/ourMaster";
import { CONTACTS, SITE } from "@/constants/site";
import { cn } from "@/lib/cn";

const DIR = "/images/our-master/";
const HALF = "(min-width: 768px) 45vw, 92vw";
const SECTION = "relative px-[var(--space-gutter)] pb-[clamp(4rem,12svh,7.5rem)] text-[#3a2a1c]";
const ROW = "mx-auto grid max-w-[80rem] items-center gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-10 md:grid-cols-2";
const TITLE = "text-[clamp(2rem,1.4rem+2.2vw,3.4rem)] leading-[1.1]! tracking-[-0.025em] text-balance text-[#7a3413]";
const LINE = "font-display text-[clamp(1.25rem,1.05rem+0.85vw,1.75rem)] leading-[1.4] tracking-[-0.012em] text-pretty text-[#7a3413]";
const READ = "text-[clamp(1.02rem,0.97rem+0.28vw,1.18rem)] leading-[1.65] text-pretty";
const PICTURE = "w-full rounded-[0.4rem] object-cover";

const Text = ({ lines, className }: { lines: readonly string[]; className?: string }) => (
  <div className={cn("space-y-4", className)}>
    {lines.map((l) => (
      <p key={l} className={READ}>{l}</p>
    ))}
  </div>
);

/** Name, verse and portrait. No text motion here, so nothing is empty when the page opens. */
export function MasterSection() {
  return (
    <section id="master" data-tone={MASTER_TONES.paper} data-no-split aria-labelledby="master-title" className={cn(SECTION, "pt-[clamp(7.5rem,17svh,10rem)]")}>
      <div className={ROW}>
        <div>
          <h1 id="master-title" className="text-[clamp(2.8rem,1.8rem+3.6vw,5rem)] leading-none! tracking-[-0.035em] text-[#7a3413]">Our Master</h1>
          <Eyebrow className="mt-5 text-earth">{SITE.founder}</Eyebrow>
          <blockquote className="mt-9 space-y-2 border-l border-[#7a3413]/30 pl-5 font-serif text-[clamp(1rem,0.8rem+0.42vw,1.15rem)] leading-[1.55] text-balance italic">
            {SHLOKA.map((line, i) => (
              <p key={line}>
                {i === 0 && "“"}
                {line}
                {i === SHLOKA.length - 1 && "”"}
              </p>
            ))}
          </blockquote>
        </div>
        <Image src={`${DIR}sadguruji-among-leaves.jpg`} alt="Sadguruji looking up into the leaves of a tree, one hand open" width={728} height={686} priority sizes={HALF} className={cn(PICTURE, "md:max-h-[72svh]")} />
      </div>
    </section>
  );
}

/** The blessing of the land. */
export function BlessedSection() {
  return (
    <section data-tone={MASTER_TONES.paper} aria-label="Bharat" className={SECTION}>
      <div className="mx-auto max-w-[80rem]">
        <Image src={`${DIR}bharat-dawn.jpg`} alt="" width={1916} height={821} sizes="(min-width: 1280px) 80rem, 92vw" className={cn(PICTURE, "max-md:aspect-[4/3]")} />
        <p className={cn(LINE, "mx-auto mt-10 max-w-[62rem]")}>{BLESSED}</p>
      </div>
    </section>
  );
}

/** Childhood and the Maha Yogi. */
export function UnseenHandSection() {
  const { childhood, following, tree, test, touch, grace } = UNSEEN_HAND;
  return (
    <section id="unseen-hand" data-tone={MASTER_TONES.paper} aria-labelledby="unseen-hand-title" className={SECTION}>
      <div className={ROW}>
        <div>
          <h2 id="unseen-hand-title" className={TITLE}>The Unseen Hand</h2>
          <Text lines={[...childhood, ...following]} className="mt-7" />
        </div>
        <Image src={`${DIR}boy-under-stars.jpg`} alt="" width={1122} height={1402} sizes={HALF} className={cn(PICTURE, "max-md:aspect-[4/3] max-md:object-bottom md:max-h-[84svh] md:object-bottom")} />
      </div>
      <div className={cn(ROW, "mt-[clamp(3.5rem,10svh,6rem)]")}>
        <Image src={`${DIR}unseen-hand-painting.jpg`} alt="Painting: the Maha Yogi seated against the fruiting tree, the young Sai Kumar before him with folded hands" width={1800} height={1328} sizes={HALF} className={cn(PICTURE, "max-md:order-last")} />
        <Text lines={[...tree, ...test]} />
      </div>
      <div className={cn(ROW, "mt-[clamp(3rem,8svh,5rem)] items-start!")}>
        <Text lines={touch} />
        <Text lines={grace} />
      </div>
    </section>
  );
}

const PLACES = [
  ["idukki-forest.jpg", "Idukki"],
  ["anamudi-peak.jpg", "Anamudi"],
  ["pamba-river.jpg", "Pamba"],
] as const;

/** The forests of Kerala, and the book that tells the rest. */
export function ForestSection() {
  return (
    <section id="forest" data-tone={MASTER_TONES.paper} aria-label="The forests of Kerala" className={SECTION}>
      <div className={cn(ROW, "items-start!")}>
        <p className={LINE}>{FOREST[0]}</p>
        <Text lines={FOREST.slice(1)} />
      </div>
      <ul className="mx-auto mt-12 grid max-w-[80rem] grid-cols-3 gap-3 md:gap-8">
        {PLACES.map(([file, name]) => (
          <li key={name}>
            <Image src={DIR + file} alt="" width={1122} height={1402} sizes="(min-width: 768px) 30vw, 30vw" className={cn(PICTURE, "aspect-[4/5]")} />
            <p className="mt-3 text-sm md:text-base">{name}</p>
          </li>
        ))}
      </ul>
      <div className={cn(ROW, "mt-[clamp(4rem,12svh,7.5rem)]")}>
        <Image src={`${DIR}the-tree-master-book.jpg`} alt="The book The Tree Master" width={1254} height={1254} sizes={HALF} className={cn(PICTURE, "md:max-h-[64svh]")} />
        <div>
          <p className={READ}>{BOOK.lead}</p>
          <h2 className={cn(TITLE, "mt-3")}>{BOOK.title}</h2>
        </div>
      </div>
    </section>
  );
}

/** The two ashrams he founded. */
export function AshramsSection() {
  const { vyadhiNivarana, saiGeetha } = ASHRAMS;
  const list = [
    ["1973", vyadhiNivarana, "padmarao-nagar-idol.jpg", "Sadguruji offers worship to the marble idol of Sai Baba at Padmarao Nagar", 2160, 1195, "object-[30%_0%]"],
    ["1987", saiGeetha, "ashram-trees.jpg", "Trees at Sai Geetha Ashram, each with its name board", 720, 900, "object-[50%_85%]"],
  ] as const;
  return (
    <section id="ashrams" data-tone={MASTER_TONES.paper} aria-label="The two ashrams" className={SECTION}>
      <div className="mx-auto grid max-w-[80rem] gap-x-[clamp(2rem,4vw,4rem)] gap-y-14 md:grid-cols-2">
        {list.map(([year, { name, text }, file, alt, w, h, at]) => (
          <article key={year}>
            <Image src={DIR + file} alt={alt} width={w} height={h} sizes="(min-width: 768px) 65vw, 130vw" className={cn(PICTURE, "aspect-[8/5]", at)} />
            <p aria-hidden className="mt-6 font-display text-[clamp(1.4rem,1.2rem+0.8vw,1.9rem)] leading-none text-earth">{year}</p>
            <h2 className="mt-3 text-[clamp(1.4rem,1.2rem+0.9vw,2rem)] leading-[1.2]! text-balance text-[#7a3413]">{name}</h2>
            <p className={cn(READ, "mt-4")}>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/** How to reach the Ashram. A plain block of its own colour: the page behind it stays paper, so nothing above it changes while it is read. */
export function ClosingSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative text-ivory" style={{ background: MASTER_TONES.close }}>
      <div className="px-[var(--space-gutter)] pt-[11svh] pb-[9svh]">
      <div className={cn(ROW, "items-start!")}>
        <div>
          <h2 id="contact-title" className="text-[length:var(--text-h2)] leading-tight">{SITE.name}</h2>
          <address className="mt-4 max-w-sm leading-relaxed text-ivory/75 not-italic">{SITE.address}</address>
        </div>
        <dl className="divide-y divide-gold/20 border-y border-gold/20">
          {CONTACTS.map(([label, phone]) => (
            <div key={label} className="flex items-baseline justify-between gap-4 py-3">
              <dt className="text-sm text-ivory/70">{label}</dt>
              <dd>
                <a href={`tel:${phone.replace("-", "")}`} className="tabular-nums transition-colors hover:text-gold-soft">{phone}</a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      </div>
      <footer className="border-t border-gold/15 px-[var(--space-gutter)] py-6 text-xs text-ivory/60">
        <p className="mx-auto max-w-[80rem]">© {SITE.name}</p>
      </footer>
    </section>
  );
}
