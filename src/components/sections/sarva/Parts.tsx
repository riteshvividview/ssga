import Image from "next/image";
import { SDNY, SDNY_PARTS, SDNY_SPHERES, SDNY_TONES, type Para } from "@/constants/sarvaDosha";
import { cn } from "@/lib/cn";
import { DIR, PILL, Register, SECTION, SOLID, WRAP, href } from "./SarvaDosha";

/*
 * What, Why, Where and How: four pages with four layouts (client, 2026-12-19). The text is the
 * Ashram's own, word for word, from src/constants/sarvaDosha.ts.
 *   What:  a story told down a line of days, with the first coconut.
 *   Why:   a dark, newspaper-style page about what we have done to the earth.
 *   Where: a green page of trees, with photographs between the words.
 *   How:   fire and ember, a stepped path and the six spheres opened one by one.
 */
const part = (id: string) => SDNY_PARTS.find((p) => p.id === id)!;
const str = (p: Para) => (typeof p === "string" ? p : `${p.lead} ${p.text}`);
const Back = ({ className }: { className?: string }) => (
  <a href="/sarva-dosha" className={cn("font-label text-sm tracking-[0.24em] uppercase", className)}>← {SDNY.name}</a>
);

/** The way on: all four parts, the next part, and registration. */
export function Pager({ id }: { id: string }) {
  const i = SDNY_PARTS.findIndex((p) => p.id === id);
  const next = SDNY_PARTS[i + 1];
  return (
    <section data-tone={SDNY_TONES.sand} data-no-split aria-label="Next" className={cn(SECTION, "bg-[#f3e8d5] py-[clamp(3rem,8svh,5rem)] text-center")}>
      <div className={cn(WRAP, "flex flex-wrap justify-center gap-3")}>
        <a href="/sarva-dosha" className={PILL}>All four parts</a>
        {next && (
          <a href={href(next.id)} className={SOLID}>
            {next.title} <span aria-hidden>→</span>
          </a>
        )}
        <Register />
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------------- What */

/** Six moments of one story, down a line: the line is the days, the numbers are the order. */
export function WhatPage() {
  const p = part("what");
  const [doshas, grew, seed, yagna, core, closing] = p.text.map(str);
  const moments = [doshas, grew, seed, yagna, core] as const;
  return (
    <>
      <section data-tone={SDNY_TONES.cream} data-no-split aria-labelledby="part-title" className={cn(SECTION, "bg-[#fdf8ee] pt-[clamp(7.5rem,16svh,9.5rem)] pb-[clamp(3rem,8svh,5rem)]")}>
        <div className={cn(WRAP, "grid items-center gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-8 md:grid-cols-[6fr_6fr]")}>
          <div>
            <Back className="text-[#96661c] hover:text-[#7a3413]" />
            <h1 id="part-title" className="mt-6 text-[clamp(4rem,2rem+9vw,9rem)] leading-[0.92]! tracking-[-0.05em] text-[#7a3413]">{p.title}</h1>
            <p className="mt-6 max-w-[30rem] font-serif text-[clamp(1.2rem,1.05rem+0.7vw,1.6rem)] leading-[1.5] max-md:text-[1.08rem] text-[#5a2c10] italic">{p.summary}</p>
          </div>
          <Image src={`${DIR}what-banner.webp`} alt="" width={703} height={325} priority sizes="(min-width: 768px) 40rem, 92vw" className="aspect-[4/3] w-full rounded-[2.5rem_0.5rem_2.5rem_0.5rem] object-cover object-[62%_50%]" />
        </div>
      </section>

      <section data-tone={SDNY_TONES.sand} aria-label="The story" className={cn(SECTION, "bg-[#f3e8d5] py-[clamp(3.5rem,9svh,6rem)]")}>
        <ol className={cn(WRAP, "relative grid gap-y-[clamp(2.5rem,6svh,4rem)] before:absolute before:top-2 before:bottom-2 before:left-[1.1rem] before:w-px before:bg-[#b07d2a]/50 md:before:left-1/2")}>
          {moments.map((t, i) => (
            <li key={i} className="relative grid gap-x-[clamp(3rem,7vw,7rem)] pl-14 md:grid-cols-2 md:pl-0">
              <span aria-hidden className="absolute top-0 left-0 grid size-[2.2rem] place-items-center rounded-full bg-[#7a3413] font-serif text-lg text-white md:left-1/2 md:-translate-x-1/2">{i + 1}</span>
              <div className={cn("text-[1.05rem] leading-[1.8] text-pretty", i % 2 ? "md:col-start-2" : "md:col-start-1")}>
                <p>{t}</p>
                {i === 2 && <Image src={`${DIR}coconut.webp`} alt="Sadguruji holding a coconut" width={563} height={393} sizes="(min-width: 768px) 24rem, 80vw" className={cn("mt-6 w-full max-w-[24rem] rounded-xl", !(i % 2) && "md:mr-auto")} />}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section data-tone="#24110a" data-no-split aria-label="In brief" className={cn(SECTION, "bg-[#24110a] py-[clamp(4rem,12svh,8rem)] text-center text-[#fff1da]")}>
        <p className="mx-auto max-w-[34rem] font-serif text-[clamp(1.7rem,1.2rem+2.2vw,3.2rem)] leading-[1.25] max-md:text-[1.45rem] text-[#f3dca8] italic text-balance">{closing}</p>
      </section>
      <Pager id="what" />
    </>
  );
}

/* ----------------------------------------------------------------------------------- Why */

export function WhyPage() {
  const p = part("why");
  const [intro, mirror, ...rest] = p.text;
  const m = mirror as { lead: string; text: string };
  const last = str(rest[rest.length - 1]!);
  const columns = [m.text, ...rest.slice(0, -1).map(str)];
  return (
    <>
      <section data-tone="#1c140e" data-no-split aria-labelledby="part-title" className="relative flex h-svh min-h-[36rem] flex-col justify-end overflow-hidden bg-[#1c140e] text-white">
        <Image src={`${DIR}why-banner.webp`} alt="" fill priority sizes="100vw" className="object-cover object-[50%_40%]" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,#1c140e_0%,rgba(28,20,14,0.78)_32%,rgba(28,20,14,0.2)_75%)]" />
        <div className="relative px-[var(--space-gutter)] pb-[clamp(2.5rem,8svh,5rem)]">
          <div className={WRAP}>
            <Back className="text-[#f3dca8] hover:text-white" />
            <h1 id="part-title" className="mt-5 text-[clamp(4.5rem,2rem+11vw,12rem)] leading-[0.9]! tracking-[-0.06em]">{p.title}</h1>
            <p className="mt-5 max-w-[34rem] font-serif text-[clamp(1.2rem,1.05rem+0.7vw,1.6rem)] leading-[1.5] max-md:text-[1.08rem] text-[#f3dca8] italic">{p.summary}</p>
          </div>
        </div>
      </section>

      <section data-tone="#1c140e" aria-label={p.title} className={cn(SECTION, "bg-[#1c140e] pt-[clamp(1rem,4svh,3rem)] pb-[clamp(3.5rem,9svh,6rem)] text-[#f1e6cf]")}>
        <div className={WRAP}>
          <p className="max-w-[52rem] text-[clamp(1.25rem,1.05rem+0.9vw,1.85rem)] leading-[1.5] text-pretty max-md:text-base max-md:leading-[1.65]">{str(intro!)}</p>
          <h2 className="mt-[clamp(3rem,8svh,5rem)] max-w-[40rem] border-t border-[#f3dca8]/30 pt-8 font-serif text-[clamp(1.6rem,1.2rem+1.8vw,2.8rem)] leading-[1.2] max-md:text-[1.4rem] text-[#f3dca8] italic text-balance">{m.lead}</h2>
          <div className="mt-8 gap-x-[clamp(2.5rem,5vw,5rem)] md:columns-2">
            {columns.map((t, i) => (
              <p key={i} className={cn("mb-6 break-inside-avoid text-[1.02rem] leading-[1.8] text-pretty text-[#f1e6cf]/85", i === 0 && "first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-[4.2em] first-letter:leading-[0.8] first-letter:text-[#f3dca8]")}>{t}</p>
            ))}
          </div>
          <p className="mt-[clamp(2rem,6svh,4rem)] rounded-2xl border border-[#f3dca8]/35 p-[clamp(1.25rem,3vw,2.5rem)] text-[clamp(1.1rem,1rem+0.5vw,1.4rem)] leading-[1.6] max-md:text-base text-pretty text-[#f3dca8]">{last}</p>
        </div>
      </section>
      <Pager id="why" />
    </>
  );
}

/* ----------------------------------------------------------------------------------- Where */

export function WherePage() {
  const p = part("where");
  const [quote, together, ashram, t1, t2, t3, yagna] = p.text.map(str);
  const bands = [
    [together, "/images/inner-balance/grove-devotees.webp", "Devotees seated under the trees of the Ashram in the morning haze"],
    [ashram, `${DIR}banyan.webp`, "Sunlight through the banyan roots at the Ashram"],
  ] as const;
  return (
    <>
      <section data-tone="#1f3b2a" data-no-split aria-labelledby="part-title" className={cn(SECTION, "bg-[#1f3b2a] pt-[clamp(7.5rem,16svh,9.5rem)] pb-[clamp(3.5rem,9svh,6rem)] text-center text-[#eef1df]")}>
        <div className={WRAP}>
          <Back className="text-[#f3dca8] hover:text-white" />
          <h1 id="part-title" className="mt-6 text-[clamp(3.4rem,1.6rem+8vw,8rem)] leading-[0.95]! tracking-[-0.05em]">{p.title}</h1>
          <p className="mx-auto mt-5 max-w-[34rem] font-serif text-[clamp(1.15rem,1rem+0.7vw,1.5rem)] leading-[1.5] max-md:text-[1.08rem] text-[#f3dca8] italic">{p.summary}</p>
          <blockquote className="mx-auto mt-[clamp(2.5rem,6svh,4rem)] max-w-[46rem] font-serif text-[clamp(1.25rem,1.05rem+1vw,1.9rem)] leading-[1.5] text-pretty max-md:text-[1.12rem]">{quote}</blockquote>
          <Image src={`${DIR}where-banner.webp`} alt="Sadguruji with his arm around the trunk of a tree" width={703} height={325} priority sizes="(min-width: 768px) 36rem, 92vw" className="mx-auto mt-[clamp(2.5rem,6svh,4rem)] aspect-[2/1] w-full max-w-[36rem] rounded-[999px_999px_1rem_1rem] object-cover" />
        </div>
      </section>

      {bands.map(([t, src, alt], i) => (
        <section key={src} data-tone={i ? "#f4efd8" : "#e9e1c3"} aria-label={p.title} className={cn(SECTION, i ? "bg-[#f4efd8]" : "bg-[#e9e1c3]", "py-[clamp(3rem,8svh,5.5rem)] text-[#17301f]")}>
          <div className={cn(WRAP, "grid items-center gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-8 md:grid-cols-2")}>
            <Image src={src} alt={alt} width={1600} height={900} sizes="(min-width: 768px) 40rem, 92vw" className={cn("aspect-[4/3] w-full rounded-xl object-cover", i && "md:order-2")} />
            <p className="text-[1.08rem] leading-[1.8] text-pretty">{t}</p>
          </div>
        </section>
      ))}

      <section data-tone="#e9e1c3" aria-label="The trees" className={cn(SECTION, "bg-[#e9e1c3] pb-[clamp(3rem,8svh,5.5rem)] text-[#17301f]")}>
        <ul className={cn(WRAP, "grid gap-5 md:grid-cols-3")}>
          {[t1, t2, t3].map((t) => (
            <li key={t} className="rounded-2xl bg-[#f4efd8] p-6 text-[1rem] leading-[1.75] text-pretty">{t}</li>
          ))}
        </ul>
      </section>

      <section data-tone="#1f3b2a" aria-label="Yagna" className={cn(SECTION, "bg-[#1f3b2a] py-[clamp(3.5rem,9svh,6rem)] text-[#eef1df]")}>
        <div className={cn(WRAP, "grid items-center gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-8 md:grid-cols-[5fr_7fr]")}>
          <Image src={`${DIR}where.webp`} alt="A yajna under the trees of the Ashram" width={1600} height={949} sizes="(min-width: 768px) 32rem, 92vw" className="aspect-[4/3] w-full rounded-xl object-cover" />
          <p className="text-[clamp(1.1rem,1rem+0.4vw,1.3rem)] leading-[1.75] max-md:text-base max-md:leading-[1.65] text-pretty">{yagna}</p>
        </div>
      </section>
      <Pager id="where" />
    </>
  );
}

/* ----------------------------------------------------------------------------------- How */

export function HowPage() {
  const p = part("how");
  const steps = p.text.map(str);
  return (
    <>
      <section data-tone="#2a0f08" data-no-split aria-labelledby="part-title" className={cn(SECTION, "overflow-hidden bg-[#2a0f08] pt-[clamp(7.5rem,16svh,9.5rem)] pb-[clamp(3rem,8svh,5rem)] text-[#fff1da]")}>
        <div className={cn(WRAP, "grid items-end gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-10 md:grid-cols-[5fr_7fr]")}>
          <Image src={`${DIR}how-banner.webp`} alt="" width={1170} height={541} priority sizes="(min-width: 768px) 30rem, 80vw" className="aspect-[3/4] w-full max-w-[26rem] rounded-t-[999px] object-cover object-[50%_60%] md:max-w-none" />
          <div className="md:pb-6">
            <Back className="text-[#f2b45c] hover:text-white" />
            <h1 id="part-title" className="mt-6 text-[clamp(4.5rem,2rem+10vw,11rem)] leading-[0.9]! tracking-[-0.06em] text-[#f2b45c]">{p.title}</h1>
            <p className="mt-6 max-w-[32rem] font-serif text-[clamp(1.2rem,1.05rem+0.7vw,1.6rem)] leading-[1.5] max-md:text-[1.08rem] italic">{p.summary}</p>
          </div>
        </div>
      </section>

      <section data-tone="#3a1409" aria-label="The path" className={cn(SECTION, "bg-[#3a1409] py-[clamp(3.5rem,9svh,6rem)] text-[#fff1da]")}>
        <ol className={cn(WRAP, "relative grid gap-5 md:grid-cols-2")}>
          {steps.map((t, i) => (
            <li key={i} className={cn("rounded-2xl border border-[#f2b45c]/25 bg-[#2a0f08] p-[clamp(1.25rem,3vw,2rem)]", i === 0 && "md:col-span-2")}>
              <span aria-hidden className="font-serif text-[2.6rem] leading-none text-[#f2b45c] italic">{String(i + 1).padStart(2, "0")}</span>
              <p className={cn("mt-3 leading-[1.75] text-pretty text-[#fff1da]/90", i === 0 ? "text-[clamp(1.25rem,1.05rem+0.8vw,1.7rem)]" : "text-[1rem]")}>{t}</p>
            </li>
          ))}
        </ol>
      </section>

      <section data-tone="#fdf8ee" aria-labelledby="spheres" className={cn(SECTION, "bg-[#fdf8ee] py-[clamp(3.5rem,9svh,6rem)]")}>
        <div className={WRAP}>
          <h2 id="spheres" className="sr-only">The six spheres of Yajna</h2>
          <ul className="grid items-start gap-4 md:grid-cols-2">
            {SDNY_SPHERES.map((s, i) => (
              <li key={s.name}>
                <details className="group rounded-2xl bg-[#f3e8d5] p-1" {...(i === 0 ? { open: true } : {})}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 text-[1.35rem] text-[#7a3413] [&::-webkit-details-marker]:hidden">
                    {s.name}
                    <span aria-hidden className="text-2xl transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <div className="space-y-3 px-5 pb-5 text-[1rem] leading-[1.75] text-[#2b1a10]">
                    {s.text.map((t) => (
                      <p key={t}>{t}</p>
                    ))}
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Pager id="how" />
    </>
  );
}
