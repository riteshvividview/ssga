import Image from "next/image";
import { Dancing_Script, Nunito, Tinos } from "next/font/google";
import { HW_ABOUT, HW_BENEFITS, HW_CONTACT, HW_FUN, HW_HERO, HW_PHASES, HW_PROGRAMMES, HW_TONES, HW_WHY } from "@/constants/healthWellness";
import { cn } from "@/lib/cn";

/*
 * Health & Wellness in the look of The Curing Tree's own site (client, 2026-12-19): cream and peach
 * grounds, brown and gold, inscription capitals with a gold italic, white rounded cards. No 3D.
 */
const body = Nunito({ subsets: ["latin"], weight: ["400", "600"], display: "swap" });
const script = Dancing_Script({ subsets: ["latin"], weight: ["400"], display: "swap" });
const italic = Tinos({ subsets: ["latin"], weight: ["400"], style: ["italic"], display: "swap" });
/** The face of the whole page; the page file puts it on <main>. */
export const bodyFace = body.className;

const DIR = "/images/health-wellness/";
const SECTION = "px-[var(--space-gutter)] py-[clamp(2.5rem,7svh,4.5rem)] text-[#301003]";
const WRAP = "mx-auto max-w-[80rem]";
const CAPS = "[font-family:var(--font-accent),serif]! font-medium leading-[1.2]! tracking-[0.01em]!";
const TITLE = cn(CAPS, "text-[clamp(1.6rem,1.1rem+1.9vw,2.8rem)]");
const NAME = cn(CAPS, "text-[clamp(1.2rem,1.05rem+0.6vw,1.6rem)] text-[#84550f]");
const READ = "text-[1rem] leading-[1.75] text-pretty text-[#4a3a2c]";
const CARD = "overflow-hidden rounded-[1.5rem] bg-white shadow-[0_18px_44px_-26px_rgba(48,16,3,0.35)]";
const SOLID = "inline-flex items-center rounded-full border border-[#492d03] bg-[#492d03] px-6 py-2.5 text-[0.95rem] font-semibold text-white transition-colors hover:border-[#84550f] hover:bg-[#84550f]";
const LINE = "inline-flex items-center rounded-full border border-[#301003]/70 px-5 py-2.5 text-[0.95rem] transition-colors hover:bg-[#301003] hover:text-white";

const Rule = ({ className }: { className?: string }) => <span aria-hidden className={cn("block h-px w-14 bg-[#b89146]", className)} />;
/** Links to thecuringtree.in open beside this site. */
const away = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {});

export function Welcome() {
  return (
    <section data-tone={HW_TONES.cream} data-no-split aria-labelledby="hw-title" className="bg-[#fdfbf8] px-[var(--space-gutter)] pt-[clamp(7rem,15svh,8.5rem)] text-white">
      <div className={cn(WRAP, "relative flex min-h-[min(66svh,38rem)] items-center overflow-hidden rounded-[1.75rem] bg-[#301003]")}>
        <Image src={`${DIR}tct-hero.webp`} alt="" fill priority sizes="(min-width: 80rem) 80rem, 100vw" className="object-cover object-[72%_50%]" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgba(32,11,2,0.86)_0%,rgba(32,11,2,0.62)_45%,rgba(32,11,2,0.08)_80%)] max-md:bg-[rgba(32,11,2,0.62)]" />
        <div className="relative max-w-[40rem] p-[clamp(1.5rem,5vw,4rem)]">
          <p className={cn(script.className, "text-[clamp(1.5rem,1.2rem+1vw,2.1rem)] text-[#f0cf96]")}>The Curing Tree</p>
          <h1 id="hw-title" className={cn(CAPS, "mt-3 text-[clamp(1.8rem,1.2rem+2.4vw,3.4rem)] text-balance")}>{HW_HERO.title}</h1>
          <p className={cn(italic.className, "mt-5 text-[clamp(1.15rem,1rem+0.6vw,1.5rem)] leading-snug text-white/90")}>{HW_HERO.sub}</p>
          <a href="#programs" className="mt-8 inline-flex items-center rounded-full bg-[#84550f] px-7 py-3 font-semibold transition-colors hover:bg-[#a06b1d]">Our Signature Programmes</a>
        </div>
      </div>
    </section>
  );
}

export function AboutTree() {
  return (
    <section data-tone={HW_TONES.cream} aria-labelledby="hw-about" className={cn(SECTION, "bg-[#fdfbf8]")}>
      <div className={cn(WRAP, "grid gap-x-14 gap-y-6 md:grid-cols-[4fr_8fr]")}>
        <div>
          <Rule className="mb-5" />
          <h2 id="hw-about" className={cn(TITLE, "text-[#20372b]")}>{HW_ABOUT.title}</h2>
        </div>
        <div className="space-y-4">
          {HW_ABOUT.paras.map((p) => (
            <p key={p} className={READ}>{p}</p>
          ))}
          <p className={cn(italic.className, "pt-2 text-[clamp(1.3rem,1.1rem+0.8vw,1.8rem)] leading-snug text-[#84550f]")}>{HW_ABOUT.quote}</p>
        </div>
      </div>
    </section>
  );
}

/** The four programmes, two by two, as on The Curing Tree's programmes page. */
export function Programmes() {
  return (
    <section id="programs" data-tone={HW_TONES.cream} aria-labelledby="hw-programs" className={cn(SECTION, "scroll-mt-16 bg-[#fdfbf8]")}>
      <div className="mx-auto max-w-[92rem]">
        <h2 id="hw-programs" data-no-split className={cn(script.className, "text-center text-[clamp(1.9rem,1.5rem+1.4vw,2.8rem)] leading-tight! text-[#84550f]")}>
          Our <span className={cn(italic.className, "text-[#301003]")}>Signature</span> Programmes
        </h2>
        <ul className="mt-8 grid gap-3 lg:grid-cols-2">
          {HW_PROGRAMMES.map((p, i) => (
            <li key={p.name} className={cn("grid items-center gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-6 rounded-[2.25rem] p-[clamp(1.5rem,3vw,3rem)] sm:grid-cols-[2fr_3fr]", i % 2 ? "bg-[#e9ecea]" : "bg-[#efe6da]")}>
              <div className="relative aspect-[356/370] w-full overflow-hidden rounded-[24%] max-sm:max-w-[15rem]">
                <Image src={p.img} alt="" fill sizes="(min-width: 1024px) 18rem, (min-width: 640px) 36vw, 15rem" className="object-cover" />
              </div>
              <div>
                <h3 className={cn(italic.className, "text-[clamp(1.3rem,1.15rem+0.6vw,1.65rem)] leading-tight! tracking-normal! uppercase")}>{p.name}</h3>
                <p className="mt-1 font-semibold">{p.tag}</p>
                <p className="mt-4 leading-relaxed text-pretty">{p.text}</p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  <a href={p.details} {...away(p.details)} aria-label={`View details: ${p.name}`} className={LINE}>View Details</a>
                  <a href={p.join} {...away(p.join)} aria-label={`Join in: ${p.name}`} className={SOLID}>Join In</a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function RenewRelaxRejoice() {
  return (
    <section data-tone={HW_TONES.peach} aria-labelledby="hw-fun" className={cn(SECTION, "bg-[#fdf0e1]")}>
      <div className={WRAP}>
        <div className="text-center">
          <Rule className="mx-auto mb-5" />
          <h2 id="hw-fun" className={cn(TITLE, "mx-auto max-w-[26ch] text-balance text-[#20372b]")}>{HW_FUN.title}</h2>
          <p className={cn(italic.className, "mt-3 text-[clamp(1.2rem,1.05rem+0.6vw,1.6rem)] text-[#84550f]")}>{HW_FUN.lead}</p>
        </div>
        <ul className="mt-9 grid gap-6 md:grid-cols-3">
          {HW_FUN.items.map((it) => (
            <li key={it.word} className={CARD}>
              <div className="relative aspect-[16/10]">
                <Image src={it.img} alt="" fill sizes="(min-width: 768px) 26rem, 90vw" className="object-cover" />
              </div>
              <div className="p-6">
                <Rule className="mb-3 w-9" />
                <h3 className={NAME}>{it.word}</h3>
                <p className={cn(READ, "mt-2")}>{it.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-9 grid gap-x-14 gap-y-5 md:grid-cols-2">
          <p className={READ}>{HW_FUN.care}</p>
          <p className={READ}>{HW_FUN.rest}</p>
        </div>
      </div>
    </section>
  );
}

const REASONS = ["tct-modern-reality", "tct-global-impact", "tct-biological-reset"];

export function WhyCleanse() {
  const [first, ...rest] = HW_WHY.paras;
  return (
    <section data-tone={HW_TONES.cream} aria-labelledby="hw-why" className={cn(SECTION, "bg-[#fdfbf8]")}>
      <div className={WRAP}>
        <div className="rounded-[1.75rem] bg-[#301003] px-[clamp(1.5rem,4vw,3.5rem)] pt-[clamp(2rem,4vw,3.25rem)] pb-28 text-white">
          <h2 id="hw-why" className={TITLE}>{HW_WHY.title}</h2>
          <p className="mt-4 max-w-[46rem] text-[1.05rem] leading-[1.75] text-white/85">{first}</p>
        </div>
        <ul className="-mt-20 grid gap-6 px-[clamp(0rem,2vw,1.5rem)] md:grid-cols-3">
          {rest.slice(0, 3).map((p, i) => (
            <li key={p} className={cn(CARD, "relative")}>
              <div className="relative aspect-[16/10]">
                <Image src={`${DIR}${REASONS[i]}.webp`} alt="" fill sizes="(min-width: 768px) 25rem, 90vw" className="object-cover" />
              </div>
              <p className={cn(READ, "p-6")}>{p}</p>
            </li>
          ))}
        </ul>
        <Rule className="mx-auto mt-10 mb-5" />
        <p className={cn(CAPS, "mx-auto max-w-[44rem] text-center text-[clamp(1.1rem,1rem+0.7vw,1.6rem)] leading-[1.5]! text-balance")}>{rest[3]}</p>
      </div>
    </section>
  );
}

export function Benefits() {
  return (
    <section data-tone={HW_TONES.cream} aria-labelledby="hw-benefits" className={cn(SECTION, "bg-[#fdfbf8] pt-0")}>
      <div className={cn(WRAP, "grid items-stretch gap-x-10 gap-y-6 rounded-[1.75rem] bg-[#fdf0e1] p-[clamp(1rem,2vw,1.75rem)] md:grid-cols-[5fr_7fr]")}>
        <div className="relative overflow-hidden rounded-[1.25rem] max-md:aspect-[4/3]">
          <Image src={`${DIR}tct-spa.webp`} alt="" fill sizes="(min-width: 768px) 32rem, 90vw" className="object-cover" />
        </div>
        <div className="py-3 max-md:px-2 md:pr-4">
          <h2 id="hw-benefits" className={TITLE}>{HW_BENEFITS.title}</h2>
          <ul className="mt-4 divide-y divide-[#b89146]/35">
            {HW_BENEFITS.list.map((b) => (
              <li key={b} className={cn(READ, "py-2.5 leading-relaxed")}>{b}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const STAGES = ["tct-prepare", "new-life-juice", "toxins-turmeric", "diabetes-mint"];

export function FourStages() {
  return (
    <section data-tone={HW_TONES.cream} aria-labelledby="hw-stages" className={cn(SECTION, "bg-[#fdfbf8] pt-0")}>
      <div className={WRAP}>
        <h2 id="hw-stages" className={cn(TITLE, "text-center")}>How our cleanse programs work?</h2>
        <ol className="mt-8 space-y-5">
          {HW_PHASES.map((p, i) => {
            const [lead, ...more] = p.paras;
            return (
              <li key={p.name} className={cn("relative grid rounded-[1.5rem] shadow-[0_18px_44px_-28px_rgba(48,16,3,0.3)] md:grid-cols-[17rem_1fr]", i % 2 ? "bg-[#fdf0e1]" : "bg-white")}>
                <span aria-hidden className="absolute top-4 -left-2 z-10 grid size-12 place-items-center rounded-full bg-[#301003] [font-family:var(--font-accent),serif] text-sm text-white">0{i + 1}</span>
                <div className="relative min-h-[13rem] overflow-hidden rounded-t-[1.5rem] md:rounded-l-[1.5rem] md:rounded-tr-none">
                  <Image src={`${DIR}${STAGES[i]}.webp`} alt="" fill sizes="(min-width: 768px) 17rem, 90vw" className="object-cover object-[50%_85%]" />
                </div>
                <div className="p-[clamp(1.4rem,2.6vw,2.25rem)]">
                  <h3 className={NAME}>{p.name}</h3>
                  <p className={cn(READ, "mt-2")}>{lead}</p>
                  {more.length > 0 && (
                    <details data-no-split className="group mt-3">
                      <summary className="cursor-pointer list-none font-semibold text-[#84550f] underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
                        <span className="group-open:hidden">Read more</span>
                        <span className="hidden group-open:inline">Read less</span>
                      </summary>
                      <div className="mt-3 space-y-3">
                        {more.map((t) => (
                          <p key={t} className={READ}>{t}</p>
                        ))}
                      </div>
                    </details>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function ReachTheTree() {
  return (
    <section id="register" data-tone={HW_TONES.peach} aria-labelledby="hw-contact" className={cn(SECTION, "bg-[#fdf0e1]")}>
      <div className={cn(WRAP, "flex flex-wrap items-center justify-between gap-x-12 gap-y-6")}>
        <div>
          <h2 id="hw-contact" className={TITLE}>The Curing Tree</h2>
          <p data-no-split className="mt-3 flex flex-wrap gap-x-8 gap-y-1 text-[1.1rem]">
            <a href={`tel:${HW_CONTACT.phone}`} className="hover:text-[#84550f]">Contact : {HW_CONTACT.phone}</a>
            <a href={`mailto:${HW_CONTACT.email}`} className="hover:text-[#84550f]">Email : {HW_CONTACT.email}</a>
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <a href="/health-and-wellness/extra-services" className={LINE}>Extra Services</a>
          <a href="https://thecuringtree.in/" {...away("https")} className={SOLID}>Visit thecuringtree.in</a>
        </div>
      </div>
      <p className={cn(WRAP, "mt-8 text-xs leading-relaxed text-[#301003]/60")}>
        Some photos via Wikimedia Commons: Shixart1985 (CC BY 2.0), Nerissa Lyra (CC BY-SA 4.0), SnapMeUp (CC BY 4.0), Scott Bauer / USDA (public domain), Équinoxe Madagascar (CC BY-SA 4.0), Ivar Leidus (CC BY-SA 4.0), Mangosapiens (CC BY-SA 4.0).
      </p>
    </section>
  );
}
