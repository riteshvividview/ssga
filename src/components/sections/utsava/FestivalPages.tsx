import Link from "next/link";
import { Plate } from "@/components/ui/Plate";
import { AutoFilm } from "@/components/ui/AutoFilm";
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
const PAD = "py-[clamp(3.5rem,10svh,6.5rem)] max-md:py-10";
const H2 = "font-display text-[clamp(1.8rem,1.3rem+1.8vw,2.8rem)] leading-[1.1] tracking-[-0.02em] text-balance";
const LABEL = "font-label text-[0.7rem] uppercase tracking-[0.26em]";
const READ = "text-[1.06rem] leading-[1.8] text-pretty max-md:text-base max-md:leading-[1.65]";

const SDNY = { slug: "sarva-dosha", name: "Sarva Dosha Nivarana Mahayajnam", image: "evSdny" as ImageKey, href: "/sarva-dosha" };
const ALL = [...FESTIVAL_PAGES.map((f) => ({ slug: f.slug, name: f.name, image: f.image, href: `/festivals/${f.slug}` })), SDNY];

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
          {ALL.map((f, i) => (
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
      <section data-tone="#2a1206" aria-labelledby="ut-wish" className={cn(X, PAD, "relative overflow-hidden bg-[#2a1206] text-[#fbf3e4]")}>
        {/* Soft lamp glow behind the heading */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,rgba(240,197,58,0.22),transparent_70%)]" />
        <div className={cn(WRAP, "relative")}>
          <div className="text-center">
            <p className={cn(LABEL, "text-[#f0c53a]")}>Offer a puja for the days that matter</p>
            <h2 id="ut-wish" className={cn(H2, "mt-4 text-[#fbf3e4]")}>Wish List</h2>
            <Divider />
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {WISH_LIST.map((w) => (
              <li key={w.id} id={w.id} className="relative flex flex-col rounded-[1.75rem] border border-[#f0c53a]/35 bg-[#fffaf0] p-[clamp(1.75rem,3.4vw,2.75rem)] pt-[clamp(3.25rem,5vw,4rem)] text-[#2a1608] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
                <span aria-hidden className="absolute -top-8 left-[clamp(1.75rem,3.4vw,2.75rem)] grid size-16 place-items-center rounded-full bg-[#f0c53a] text-[#7a3413] ring-[6px] ring-[#2a1206]">
                  {WISH_ICONS[w.id] ?? WISH_ICONS["birthday-anniversary"]}
                </span>
                <h3 className="font-display text-[clamp(1.5rem,1.2rem+0.9vw,2rem)] leading-tight text-[#7a3413]">{w.name}</h3>
                <span aria-hidden className="mt-4 block h-px w-16 bg-[#c8902a]" />
                <div className="mt-5 space-y-3">
                  {w.text.map((t) => (
                    <p key={t} className="leading-[1.75] text-pretty text-[#2a1608]/85">{t}</p>
                  ))}
                </div>
                <div className="mt-auto pt-8">
                  <a href={`tel:${UTSAVA.phone}`} className={cn(LABEL, "inline-flex items-center gap-3 rounded-full bg-[#7a3413] px-6 py-3 text-[#fffaf0] transition-colors hover:bg-[#2a1608]")}>
                    <Phone /> Register · Call {UTSAVA.phone}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ Wish List icons */

const ICON = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const WISH_ICONS: Record<string, React.ReactNode> = {
  // A lit diya, for birthdays and anniversaries
  "birthday-anniversary": (
    <svg viewBox="0 0 32 32" className="size-9" {...ICON}>
      <path d="M16 5c2.2 2.6 3 4.4 3 6a3 3 0 0 1-6 0c0-1.6.8-3.4 3-6Z" />
      <path d="M4 18h24c-1 4.6-5.8 8-12 8S5 22.6 4 18Z" />
      <path d="M27 18c1.4-.4 2-1.2 2-2" />
    </svg>
  ),
  // A tree with roots, for the ancestors (the puja is performed under specific trees)
  "pitru-shanti-puja": (
    <svg viewBox="0 0 32 32" className="size-9" {...ICON}>
      <path d="M16 29V15" />
      <path d="M16 15c-6 0-9-3.4-9-7a5 5 0 0 1 5-5c1.6 0 3 .7 4 2 1-1.3 2.4-2 4-2a5 5 0 0 1 5 5c0 3.6-3 7-9 7Z" />
      <path d="M16 22l-4 3M16 22l4 3M16 26l-6 3M16 26l6 3" />
    </svg>
  ),
};

function Phone() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-4" {...ICON}>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  );
}

function Divider() {
  return (
    <div aria-hidden className="mx-auto mt-6 flex items-center justify-center gap-3 text-[#f0c53a]">
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#f0c53a]/70" />
      <svg viewBox="0 0 24 24" className="size-5" fill="currentColor"><path d="M12 2c1.5 3.5 4 6 7.5 7.5-3.5 1.5-6 4-7.5 7.5-1.5-3.5-4-6-7.5-7.5C8 8 10.5 5.5 12 2Z" /></svg>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#f0c53a]/70" />
    </div>
  );
}

/* ------------------------------------------------------------------ One festival */

function Heading({ f }: { f: FestivalPage }) {
  return (
    <div>
      <h2 id="fp-trad" className={H2}>Ashram Tradition</h2>
      <span aria-hidden className="mt-5 block h-px w-16" style={{ background: f.tone.accent }} />
    </div>
  );
}

function Verse({ f }: { f: FestivalPage }) {
  return (
    <figure className="rounded-[1.75rem] px-[clamp(1.5rem,4vw,3.5rem)] py-[clamp(2rem,5vw,3.25rem)] text-center text-ivory" style={{ background: f.tone.deep }}>
      <blockquote lang="sa" className="whitespace-pre-line text-[clamp(1.25rem,1rem+1vw,1.85rem)] leading-[1.7] max-md:text-[1.1rem]" style={{ color: f.tone.accent }}>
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
  const wide = f.image === "evChetnaHome";
  return (
    <>
      <section data-tone={f.tone.bg} aria-labelledby="fp-title" className={cn(X, "pt-[clamp(7.5rem,17svh,10rem)] pb-[clamp(3rem,8svh,5rem)]")} style={{ background: f.tone.bg, color: f.tone.deep }}>
        <div className={cn(WRAP, "grid items-center gap-[clamp(2rem,5vw,5rem)] md:grid-cols-[5fr_6fr]")}>
          <div className={cn("relative mx-auto w-full md:order-2 md:max-w-none", wide ? "max-w-[40rem]" : "max-w-[26rem]")}>
            <Plate name={f.image} priority sizes={wide ? "(min-width:768px) 50vw, 100vw" : "(min-width:768px) 40vw, 90vw"} className={cn("w-full overflow-hidden rounded-[2rem]", wide ? "aspect-[16/9]" : "aspect-[4/5]")} />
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
        {/* With a film: the words on the left, the vertical film beside them. Without: heading left, words right. */}
        <div className={cn(WRAP, "grid gap-[clamp(2rem,5vw,4.5rem)]", f.film ? "items-center md:grid-cols-[1fr_minmax(15rem,19rem)]" : "md:grid-cols-[4fr_7fr]")}>
          {!f.film && <Heading f={f} />}
          <div className="space-y-5">
            {f.film && (
              <div className="mb-8">
                <Heading f={f} />
              </div>
            )}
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
          {f.film && <AutoFilm src={f.film.src} poster={f.film.poster} label={f.film.label} className="aspect-[9/16] w-full max-md:mx-auto max-md:max-w-[20rem]" />}
        </div>
      </section>

      {f.photos && (
        <section data-tone="#fffdf8" aria-labelledby="fp-photos" className={cn(X, "bg-[#fffdf8] pb-[clamp(3.5rem,9svh,6rem)]")} style={{ color: f.tone.deep }}>
          <div className={WRAP}>
            <h2 id="fp-photos" className={cn(LABEL, "text-center")} style={{ color: f.tone.accent }}>At the Ashram</h2>
            <ul className={cn("mt-6 grid gap-4", f.photos.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-[56rem]")}>
              {f.photos.map((p) => (
                <li key={p}>
                  <Plate name={p} sizes={f.photos!.length > 1 ? "(min-width:768px) 40rem, 92vw" : "(min-width:768px) 56rem, 92vw"} className="aspect-[3/2] w-full overflow-hidden rounded-[1.5rem]" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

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
