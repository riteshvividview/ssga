import Link from "next/link";
import { Plate } from "@/components/ui/Plate";
import { FESTIVAL_PAGES, TARANGINI, type FestivalPage } from "@/constants/festivals";
import { UTSAVA, WISH_LIST } from "@/constants/utsava";
import type { ImageKey } from "@/constants/images";
import { cn } from "@/lib/cn";

/*
 * Utsava Tarangini and one page per festival. Text from the client's document, in
 * src/constants/festivals.ts. Each festival page takes its colours from its own photograph.
 */
const X = "relative px-[var(--space-gutter)]";
const WRAP = "mx-auto max-w-[76rem]";
const PAD = "py-[clamp(3.5rem,10svh,6.5rem)]";
const H2 = "font-display text-[clamp(1.8rem,1.3rem+1.8vw,2.8rem)] leading-[1.1] tracking-[-0.02em] text-balance";
const LABEL = "font-label text-[0.7rem] uppercase tracking-[0.26em]";
const READ = "text-[1.06rem] leading-[1.8] text-pretty";

/** Real photographs from the Ashram, used in the collage in place of the illustrations where we have one */
const REAL: Partial<Record<string, ImageKey>> = { "maha-shivaratri": "realBanyan", "guru-purnima": "realGuru", navaratri: "realHomam", "sarva-dosha": "realSdny" };
const SDNY = { slug: "sarva-dosha", name: "Sarva Dosha Nivarana Mahayajnam", image: "evSdny" as ImageKey, href: "/sarva-dosha" };
const ALL = [...FESTIVAL_PAGES.map((f) => ({ slug: f.slug, name: f.name, image: f.image, href: `/festivals/${f.slug}` })), SDNY];
const COLLAGE = ALL.map((f) => ({ ...f, image: REAL[f.slug] ?? f.image }));

/* ------------------------------------------------------------------ Utsava Tarangini */

export function Tarangini() {
  return (
    <>
      <section data-tone="#1a110c" aria-labelledby="ut-title" className={cn(X, "bg-[#1a110c] pt-[clamp(8rem,18svh,10.5rem)] pb-[clamp(3rem,8svh,5rem)] text-ivory")}>
        <div className={cn(WRAP, "text-center")}>
          <p className={cn(LABEL, "text-gold-soft")}>A year of sacred celebrations</p>
          <h1 id="ut-title" className="mt-5 font-display text-[clamp(3rem,1.8rem+5vw,6.4rem)] leading-[0.98] tracking-[-0.03em]">{TARANGINI.title}</h1>
          <p className="mx-auto mt-7 max-w-[42rem] font-display text-[clamp(1.25rem,1rem+0.9vw,1.75rem)] italic leading-snug text-gold-soft">“{TARANGINI.quote}”</p>
        </div>
        {/* Collage of every festival */}
        <ul className={cn(WRAP, "mt-12 grid grid-cols-2 gap-3 md:grid-cols-4")}>
          {COLLAGE.map((f, i) => (
            <li key={f.slug} className={cn(i % 2 === 1 && "md:translate-y-8")}>
              <a href={f.href} className="group relative block overflow-hidden rounded-2xl">
                <Plate name={f.image} sizes="(min-width:768px) 18rem, 45vw" className="aspect-[4/5] w-full transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-12 font-display text-lg leading-tight text-ivory">{f.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section data-tone="#fbf3e4" aria-label="About the festivals" className={cn(X, PAD, "bg-[#fbf3e4] text-[#2a1608]")}>
        <div className="mx-auto max-w-[46rem] space-y-5 text-center">
          {TARANGINI.text.map((t) => (
            <p key={t} className={READ}>{t}</p>
          ))}
        </div>
      </section>
      <section data-tone="#f0c53a" aria-labelledby="ut-wish" className={cn(X, PAD, "bg-[#f0c53a] text-[#2a1608]")}>
        <div className={WRAP}>
          <h2 id="ut-wish" className={cn(H2, "text-center")}>Wish List</h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {WISH_LIST.map((w) => (
              <li key={w.id} id={w.id} className="flex flex-col rounded-[1.5rem] bg-[#fffaf0] p-[clamp(1.5rem,3vw,2.5rem)]">
                <h3 className="font-display text-[clamp(1.5rem,1.2rem+0.9vw,2rem)] leading-tight text-[#7a3413]">{w.name}</h3>
                <div className="mt-4 space-y-3">
                  {w.text.map((t) => (
                    <p key={t} className="leading-[1.75] text-pretty">{t}</p>
                  ))}
                </div>
                <div className="mt-auto pt-7">
                  <a href={`tel:${UTSAVA.phone}`} className={cn(LABEL, "inline-block rounded-full bg-[#2a1608] px-6 py-3 text-[#fffaf0]")}>Register · Call {UTSAVA.phone}</a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ One festival */

function Verse({ f }: { f: FestivalPage }) {
  return (
    <figure className="rounded-[1.75rem] px-[clamp(1.5rem,4vw,3.5rem)] py-[clamp(2rem,5vw,3.25rem)] text-center text-ivory" style={{ background: f.tone.deep }}>
      <blockquote lang="sa" className="whitespace-pre-line text-[clamp(1.25rem,1rem+1vw,1.85rem)] leading-[1.7]" style={{ color: f.tone.accent }}>
        {f.verse.sanskrit}
      </blockquote>
      {f.verse.source && <figcaption className={cn(LABEL, "mt-4 text-ivory/60")}>— {f.verse.source}</figcaption>}
      {f.verse.meaning && <p className="mx-auto mt-5 max-w-[38rem] text-[1.05rem] italic leading-relaxed text-ivory/85">{f.verse.meaning}</p>}
    </figure>
  );
}

export function Festival({ f }: { f: FestivalPage }) {
  const i = FESTIVAL_PAGES.indexOf(f);
  const next = ALL[i + 1];
  return (
    <>
      <section data-tone={f.tone.bg} aria-labelledby="fp-title" className={cn(X, "pt-[clamp(7.5rem,17svh,10rem)] pb-[clamp(3rem,8svh,5rem)]")} style={{ background: f.tone.bg, color: f.tone.deep }}>
        <div className={cn(WRAP, "grid items-center gap-[clamp(2rem,5vw,5rem)] md:grid-cols-[5fr_6fr]")}>
          <div className="relative mx-auto w-full max-w-[26rem] md:order-2 md:max-w-none">
            <Plate name={f.image} priority sizes="(min-width:768px) 40vw, 90vw" className="aspect-[4/5] w-full overflow-hidden rounded-[2rem]" />
          </div>
          <div>
            <Link href="/festivals" className={cn(LABEL, "underline-offset-8 hover:underline")}><span aria-hidden>← </span>Utsava Tarangini</Link>
            <h1 id="fp-title" className="mt-6 font-display text-[clamp(2.8rem,1.6rem+4.6vw,5.8rem)] leading-[0.98] tracking-[-0.03em] text-balance">{f.name}</h1>
            {f.tagline && <p className="mt-5 font-display text-[clamp(1.2rem,1rem+0.8vw,1.7rem)] italic leading-snug" style={{ color: f.tone.accent }}>{f.tagline}</p>}
          </div>
        </div>
      </section>

      <section data-tone={f.tone.bg} aria-labelledby="fp-sig" className={cn(X, PAD, "pt-0")} style={{ background: f.tone.bg, color: f.tone.deep }}>
        <div className={cn(WRAP, "grid gap-[clamp(2rem,5vw,4.5rem)] md:grid-cols-[4fr_7fr]")}>
          <h2 id="fp-sig" className={H2}>{f.significanceTitle ?? "Significance of the Festival"}</h2>
          <div className="space-y-6">
            {f.significance.map((t) => (
              <p key={t} className={READ}>{t}</p>
            ))}
            <Verse f={f} />
            {f.afterVerse.map((t) => (
              <p key={t} className={READ}>{t}</p>
            ))}
          </div>
        </div>
      </section>

      <section data-tone="#fffdf8" aria-labelledby="fp-trad" className={cn(X, PAD, "bg-[#fffdf8]")} style={{ color: f.tone.deep }}>
        <div className={cn(WRAP, "grid gap-[clamp(2rem,5vw,4.5rem)] md:grid-cols-[4fr_7fr]")}>
          <div>
            <h2 id="fp-trad" className={H2}>Ashram Tradition</h2>
            <span aria-hidden className="mt-5 block h-px w-16" style={{ background: f.tone.accent }} />
          </div>
          <div className="space-y-5">
            {f.tradition.map((t) => (
              <p key={t} className={READ}>{t}</p>
            ))}
            {f.rites && (
              <ul className="grid gap-4 pt-3 sm:grid-cols-2">
                {f.rites.map((r) => (
                  <li key={r.name} className="rounded-2xl p-6" style={{ background: f.tone.bg }}>
                    <h3 className="font-display text-xl leading-tight" style={{ color: f.tone.accent }}>{r.name}</h3>
                    <p className="mt-3 leading-[1.7]">{r.text}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {f.special && (
        <section data-tone={f.tone.deep} aria-labelledby="fp-special" className={cn(X, PAD, "text-ivory")} style={{ background: f.tone.deep }}>
          <div className="mx-auto max-w-[48rem]">
            <h2 id="fp-special" className={H2} style={{ color: f.tone.accent }}>{f.special.title}</h2>
            <div className="mt-7 space-y-5 text-ivory/85">
              {f.special.text.map((t) => (
                <p key={t} className={READ}>{t}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      <section data-tone={f.tone.bg} aria-label="Closing" className={cn(X, PAD)} style={{ background: f.tone.bg, color: f.tone.deep }}>
        <div className="mx-auto max-w-[52rem] text-center">
          {f.closing && <p className="font-display text-[clamp(1.5rem,1.1rem+1.6vw,2.5rem)] italic leading-[1.3] text-balance">“{f.closing}”</p>}
          {next && (
            <a href={next.href} className={cn(LABEL, "mt-12 inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-ivory")} style={{ background: f.tone.deep }}>
              Next · {next.name} <span aria-hidden>→</span>
            </a>
          )}
        </div>
      </section>
    </>
  );
}
