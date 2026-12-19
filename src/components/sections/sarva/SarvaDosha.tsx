"use client";

import Image from "next/image";
import { useLenis } from "@/animations/scroll/SmoothScroll";
import { SDNY, SDNY_PARTS, SDNY_SPHERES, SDNY_TONES, type Para } from "@/constants/sarvaDosha";
import { cn } from "@/lib/cn";

/*
 * Sarva Dosha Nivarana Maha Yajna: the Ashram's own four pages (What, Why, Where, How) as one plain
 * page (2026-12-19). Every section has its own solid background, so the page colour never shows.
 */
const DIR = "/images/sarva-dosha/";
const SECTION = "relative px-[var(--space-gutter)] text-[#2b1a10]";
const WRAP = "mx-auto max-w-[80rem]";
const TITLE = "text-[clamp(2.2rem,1.5rem+2.8vw,4rem)] leading-[1.05]! tracking-[-0.03em] text-[#7a3413]";
const SOLID = "inline-flex cursor-pointer items-center justify-center gap-3 rounded-full bg-[#7a3413] px-7 py-3 font-label text-sm tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#9a4a1e]";
const PILL = "inline-flex items-center rounded-full border border-[#7a3413]/40 px-6 py-2.5 font-label text-sm tracking-[0.18em] text-[#7a3413] uppercase transition-colors hover:bg-[#7a3413] hover:text-white";

const Register = ({ className }: { className?: string }) => (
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
  const lenis = useLenis();
  const go = (id: string) => (e: React.MouseEvent) => {
    if (!lenis) return;
    e.preventDefault();
    lenis.scrollTo(`#${id}`, { duration: 1.2 });
  };
  return (
    <section data-tone={SDNY_TONES.cream} data-no-split aria-label="Introduction" className={cn(SECTION, "bg-[#fdf8ee] py-[clamp(3rem,9svh,6rem)] text-center")}>
      <div className={WRAP}>
        <blockquote className="mx-auto max-w-[40rem] font-serif text-[clamp(1.4rem,1.1rem+1.3vw,2.2rem)] leading-[1.4] text-[#5a2c10] italic text-balance">{SDNY.verse}</blockquote>
        <nav aria-label="On this page" className="mt-9 flex flex-wrap justify-center gap-3">
          {SDNY_PARTS.map((p) => (
            <a key={p.id} href={`#${p.id}`} onClick={go(p.id)} className={PILL}>{p.title}</a>
          ))}
        </nav>
      </div>
    </section>
  );
}

const Text = ({ items }: { items: readonly Para[] }) => (
  <div className="space-y-5 text-[1.05rem] leading-[1.75] text-pretty">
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

/** What, Why, Where: the title and its summary on the left, the Ashram's text on the right. */
export function Parts() {
  return (
    <>
      {SDNY_PARTS.map((part, i) => {
        const bg = i % 2 ? "bg-[#fdf8ee]" : "bg-[#f3e8d5]";
        const photo =
          part.id === "what" ? (
            <Image src={`${DIR}coconut.webp`} alt="Sadguruji holding a coconut" width={563} height={393} sizes="(min-width: 1024px) 26rem, 80vw" className="mt-8 w-full max-w-[26rem] rounded-lg" />
          ) : part.id === "where" ? (
            <Image src={`${DIR}where.webp`} alt="A yajna under the trees of the Ashram" width={1600} height={949} sizes="(min-width: 1024px) 30rem, 90vw" className="mt-8 w-full rounded-lg" />
          ) : null;
        return (
          <section key={part.id} id={part.id} data-tone={i % 2 ? SDNY_TONES.cream : SDNY_TONES.sand} aria-labelledby={`${part.id}-title`} className={cn(SECTION, bg, "scroll-mt-4 py-[clamp(3.5rem,9svh,6rem)]")}>
            <div className={cn(WRAP, "grid items-start gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-8 lg:grid-cols-[5fr_7fr]")}>
              <div className="lg:sticky lg:top-28">
                <h2 id={`${part.id}-title`} className={TITLE}>{part.title}</h2>
                <p className="mt-5 max-w-[28rem] font-serif text-[1.25rem] leading-[1.55] text-[#5a2c10] italic">{part.summary}</p>
                {photo}
              </div>
              <div>
                <Text items={part.text} />
                {part.id === "how" && (
                  <ul className="mt-12 grid gap-5 sm:grid-cols-2">
                    {SDNY_SPHERES.map((s) => (
                      <li key={s.name} className="rounded-2xl bg-[#f3e8d5] p-6">
                        <h3 className="text-[1.35rem] leading-tight text-[#7a3413]">{s.name}</h3>
                        <div className="mt-3 space-y-3 text-[0.97rem] leading-[1.7]">
                          {s.text.map((t) => (
                            <p key={t}>{t}</p>
                          ))}
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </section>
        );
      })}
    </>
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
