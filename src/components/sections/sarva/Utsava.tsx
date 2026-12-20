"use client";

import { FESTIVALS, UTSAVA, WISH_LIST, type Festival } from "@/constants/utsava";
import { cn } from "@/lib/cn";

/*
 * Utsava, the celebration of life: the festivals of the Ashram's year with the old page's own words.
 * Five festivals have a page of their own; the others ask to call.
 */
const SECTION = "relative px-[var(--space-gutter)] text-[#2b1a10]";
const WRAP = "mx-auto max-w-[80rem]";
const TITLE = "text-[clamp(1.8rem,1.3rem+1.8vw,2.9rem)] leading-[1.12]! tracking-[-0.025em] text-[#7a3413]";
const SOLID = "inline-flex items-center justify-center gap-3 rounded-full bg-[#7a3413] px-7 py-3 font-label text-sm tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#9a4a1e]";
const PILL = "inline-flex items-center rounded-full border border-[#7a3413]/40 px-6 py-2.5 font-label text-sm tracking-[0.18em] text-[#7a3413] uppercase transition-colors hover:bg-[#7a3413] hover:text-white";

const Call = () => (
  <p className="mt-5 text-[0.97rem]">
    To take part, call{" "}
    <a href={`tel:${UTSAVA.phone}`} className="whitespace-nowrap underline decoration-[#b07d2a] underline-offset-4">{UTSAVA.phone}</a>
  </p>
);

const Row = ({ f, last }: { f: Festival; last?: boolean }) => (
  <li id={f.id} className={cn("grid scroll-mt-4 gap-x-[clamp(2rem,5vw,5rem)] gap-y-4 py-[clamp(2rem,5svh,3.25rem)] md:grid-cols-[4fr_8fr]", !last && "border-b border-[#b07d2a]/30")}>
    <div>
      <h2 className={TITLE}>{f.name}</h2>
      {f.sub && <p className="mt-3 font-label text-sm tracking-[0.14em] text-[#96661c] uppercase">{f.sub}</p>}
    </div>
    <div>
      <div className="space-y-4 leading-[1.75] text-pretty">
        {f.text.map((t, i) => (
          <p key={i} className={cn(f.sub && i < 2 && f.id === "kartika-vana-mahotsavam" && "font-serif text-[1.1rem] text-[#5a2c10] italic")}>{t}</p>
        ))}
      </div>
      {f.page ? (
        <a href={f.page} aria-label={`Read more: ${f.name}`} className={cn(SOLID, "mt-6")}>Read more <span aria-hidden>→</span></a>
      ) : (
        <Call />
      )}
    </div>
  </li>
);

export function Utsava() {
  return (
    <>
      <section data-tone="#fdf8ee" data-no-split aria-labelledby="ut-title" className={cn(SECTION, "bg-[#fdf8ee] pt-[clamp(8rem,18svh,10.5rem)] pb-[clamp(2rem,5svh,3.5rem)]")}>
        <div className={cn(WRAP, "text-center")}>
          <p className="font-label text-sm tracking-[0.3em] text-[#96661c] uppercase">Utsava</p>
          <h1 id="ut-title" className="mx-auto mt-4 max-w-[12em] text-[clamp(2.4rem,1.5rem+3.4vw,4.8rem)] leading-[1.04]! tracking-[-0.035em] text-balance text-[#7a3413]">{UTSAVA.title}</h1>
          <p className="mx-auto mt-5 max-w-[34rem] text-[1.1rem] leading-relaxed">{UTSAVA.lead}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href={UTSAVA.sdny.href} className={PILL}>Sarva Dosha Nivarana Maha Yajna</a>
            <a href="/calendar" className={PILL}>Event Calendar</a>
          </div>
        </div>
      </section>

      <section data-tone="#fdf8ee" aria-label="Festivals" className={cn(SECTION, "bg-[#fdf8ee] pb-[clamp(2.5rem,7svh,4.5rem)]")}>
        <ul className={cn(WRAP, "border-t border-[#b07d2a]/30")}>
          {FESTIVALS.map((f) => (
            <Row key={f.id} f={f} />
          ))}
          <li id="sarva-dosha" className="grid scroll-mt-4 gap-x-[clamp(2rem,5vw,5rem)] gap-y-4 border-t border-[#b07d2a]/30 py-[clamp(2rem,5svh,3.25rem)] md:grid-cols-[4fr_8fr]">
            <h2 className={TITLE}>{UTSAVA.sdny.name}</h2>
            <div>
              <p className="leading-[1.75] text-pretty">{UTSAVA.sdny.text}</p>
              <a href={UTSAVA.sdny.href} className={cn(SOLID, "mt-6")}>Read more <span aria-hidden>→</span></a>
            </div>
          </li>
        </ul>
      </section>

      <section data-tone="#f3e8d5" aria-labelledby="wish-title" className={cn(SECTION, "bg-[#f3e8d5] py-[clamp(3rem,8svh,5.5rem)]")}>
        <div className={WRAP}>
          <h2 id="wish-title" className={TITLE}>Wish list</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {WISH_LIST.map((w) => (
              <li key={w.id} id={w.id} className="rounded-2xl bg-[#fdf8ee] p-[clamp(1.25rem,3vw,2rem)]">
                <h3 className="text-[1.5rem] leading-tight text-[#7a3413]">{w.name}</h3>
                <div className="mt-4 space-y-3 leading-[1.7] text-pretty">
                  {w.text.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
                <Call />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
