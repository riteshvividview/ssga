import Image from "next/image";
import { SDNY, SDNY_PARTS, SDNY_TONES, type Para } from "@/constants/sarvaDosha";
import { cn } from "@/lib/cn";

/*
 * Sarva Dosha Nivarana Maha Yajna: the Ashram's own four pages (What, Why, Where, How) as one plain
 * page (2026-12-19). Every section has its own solid background, so the page colour never shows.
 */
export const DIR = "/images/sarva-dosha/";
export const SECTION = "relative px-[var(--space-gutter)] text-[#2b1a10]";
export const WRAP = "mx-auto max-w-[80rem]";
export const SOLID = "inline-flex cursor-pointer items-center justify-center gap-3 rounded-full bg-[#7a3413] px-7 py-3 font-label text-sm tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#9a4a1e]";
export const PILL = "inline-flex items-center rounded-full border border-[#7a3413]/40 px-6 py-2.5 font-label text-sm tracking-[0.18em] text-[#7a3413] uppercase transition-colors hover:bg-[#7a3413] hover:text-white";

export const Register = ({ className }: { className?: string }) => (
  <a href={SDNY.register.href} target="_blank" rel="noreferrer" className={cn(SOLID, className)}>
    Register <span aria-hidden>→</span>
  </a>
);

export function Opening() {
  return (
    <section data-tone={SDNY_TONES.dark} data-no-split aria-labelledby="sd-title" className="relative flex h-svh min-h-[34rem] flex-col justify-end overflow-hidden bg-[#1c140e] text-white">
      <Image src={`${DIR}hero.webp`} alt="The yajna under the great tree at the Ashram, garlanded with marigolds" fill priority sizes="(max-aspect-ratio: 16/9) 177vh, 100vw" className="object-cover object-[50%_35%]" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(14,9,5,0.94)_0%,rgba(14,9,5,0.72)_38%,rgba(14,9,5,0.1)_72%)]" />
      <div className="relative px-[var(--space-gutter)] pb-[clamp(2.5rem,8svh,5rem)]">
        <div className={WRAP}>
          <p className="font-label text-sm tracking-[0.34em] text-[#f3dca8] uppercase sm:text-base">{SDNY.date}</p>
          <h1 id="sd-title" className="mt-4 max-w-[14em] text-[clamp(2.3rem,1.4rem+4vw,5rem)] leading-[1.04]! tracking-[-0.035em] text-balance">{SDNY.name}</h1>
          <p className="mt-5 max-w-[34rem] text-[clamp(1.05rem,0.95rem+0.5vw,1.35rem)] leading-relaxed text-white/90">
            {SDNY.programme}, {SDNY.time}
          </p>
          <Register className="mt-7" />
        </div>
      </div>
    </section>
  );
}

export function Verse() {
  return (
    <section data-tone={SDNY_TONES.cream} data-no-split aria-label="Introduction" className={cn(SECTION, "bg-[#fdf8ee] py-[clamp(3rem,9svh,6rem)] text-center")}>
      <div className={WRAP}>
        <blockquote className="mx-auto max-w-[40rem] font-serif text-[clamp(1.4rem,1.1rem+1.3vw,2.2rem)] leading-[1.4] text-[#5a2c10] italic text-balance">{SDNY.verse}</blockquote>
      </div>
    </section>
  );
}

export const Text = ({ items }: { items: readonly Para[] }) => (
  <div className="space-y-5 text-[1.08rem] leading-[1.8] text-pretty">
    {items.map((p) =>
      typeof p === "string" ? (
        <p key={p}>{p}</p>
      ) : (
        <p key={p.lead}>
          <strong className="font-semibold text-[#7a3413]">{p.lead}</strong> {p.text}
        </p>
      ),
    )}
  </div>
);

export const href = (id: string) => `/sarva-dosha/${id}`;

/** What, Why, Where, How: four cards, each opening its own page. */
export function Overview() {
  return (
    <section data-tone={SDNY_TONES.sand} aria-label="What, Why, Where and How" className={cn(SECTION, "bg-[#f3e8d5] py-[clamp(3.5rem,9svh,6rem)]")}>
      <ul className={cn(WRAP, "grid gap-6 md:grid-cols-2")}>
        {SDNY_PARTS.map((part) => (
          <li key={part.id} className="flex flex-col overflow-hidden rounded-2xl bg-[#fdf8ee]">
            <Image src={`${DIR}${part.id}-banner.webp`} alt="" width={1170} height={541} sizes="(min-width: 768px) 40rem, 92vw" className="aspect-[2/1] w-full object-cover" />
            <div className="flex flex-1 flex-col items-start p-[clamp(1.25rem,3vw,2rem)]">
              <h2 className="text-[clamp(1.9rem,1.4rem+1.6vw,2.8rem)] leading-[1.05]! tracking-[-0.025em] text-[#7a3413]">{part.title}</h2>
              <p className="mt-4 font-serif text-[1.15rem] leading-[1.55] text-[#5a2c10] italic">{part.summary}</p>
              <a href={href(part.id)} className={cn(SOLID, "mt-auto")} style={{ marginTop: "1.5rem" }}>
                Read more <span aria-hidden>→</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Join() {
  return (
    <section data-tone={SDNY_TONES.sand} data-no-split aria-labelledby="join-title" className={cn(SECTION, "bg-[#f3e8d5] py-[clamp(3.5rem,9svh,6rem)] text-center")}>
      <div className={WRAP}>
        <h2 id="join-title" className="text-[clamp(1.8rem,1.3rem+1.8vw,2.9rem)] leading-[1.12]! tracking-[-0.025em] text-[#7a3413]">{SDNY.register.label}</h2>
        <p className="mt-4 leading-relaxed">
          {SDNY.date}, {SDNY.time}. Utsavas / SDNMY:{" "}
          <a href={`tel:${SDNY.phone}`} className="whitespace-nowrap underline decoration-[#b07d2a] underline-offset-4">{SDNY.phone}</a>
        </p>
        <Register className="mt-7" />
      </div>
    </section>
  );
}
