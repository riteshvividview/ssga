import type { CSSProperties } from "react";
import Image from "next/image";
import { DETOX, DETOX_PAGES, TREE_GUIDE, VSK_GUIDE, WELCOME_LEAD, type DetoxId } from "@/constants/guidelines";
import { cn } from "@/lib/cn";

/*
 * What to know before joining. The three detox programmes share one page in three colours, with who
 * may not join first. VSK is told as a day of sitting; Plug-in as a bag packed for the trees.
 */
const X = "relative px-[var(--space-gutter)]";
const WRAP = "mx-auto max-w-[80rem]";
const TOP = "pt-[clamp(8rem,18svh,10.5rem)]";
const PAD = "py-[clamp(2.5rem,8svh,5rem)]";
const H1 = "text-[clamp(2.5rem,1.5rem+3.8vw,5.2rem)] leading-[1.02]! tracking-[-0.035em] text-balance";
const H2 = "text-[clamp(1.7rem,1.3rem+1.5vw,2.6rem)] leading-[1.12]! tracking-[-0.025em] text-balance";
const PILL = "inline-flex items-center gap-3 rounded-full px-7 py-3 font-label text-sm tracking-[0.18em] uppercase transition hover:opacity-85";

const Back = ({ to, children }: { to: string; children: string }) => (
  <a href={to} className="font-label text-sm tracking-[0.18em] uppercase underline-offset-8 hover:underline">
    <span aria-hidden>← </span>
    {children}
  </a>
);

export function DetoxGuidelines({ id }: { id: DetoxId }) {
  const p = DETOX_PAGES[id];
  const not = "extraNot" in p ? [...DETOX.notEligible, p.extraNot] : DETOX.notEligible;
  const refund = "extraRefund" in p ? [p.extraRefund, ...DETOX.refund] : DETOX.refund;
  const programme = `/health-and-wellness/${id}`;
  return (
    <div style={{ "--ink": p.ink, "--accent": p.accent, "--bg": p.bg } as CSSProperties} className="text-(--ink)">
      <section data-tone={p.bg} data-no-split aria-labelledby="dg-title" className={cn(X, TOP, "bg-(--bg) pb-[clamp(2.5rem,7svh,4.5rem)]")}>
        <div className={cn(WRAP, "grid items-center gap-x-14 gap-y-9 md:grid-cols-[7fr_5fr]")}>
          <div>
            <Back to={programme}>{p.name}</Back>
            <h1 id="dg-title" className={cn(H1, "mt-6")}>Guidelines</h1>
            <p className="mt-4 text-[1.2rem] leading-relaxed">{p.welcome}</p>
            <p className="mt-2 font-medium text-(--accent)">{DETOX.read}</p>
          </div>
          <Image src={p.image} alt="" width={900} height={700} priority sizes="(min-width: 768px) 30rem, 92vw" className="aspect-[4/3] w-full rounded-[2rem] object-cover" />
        </div>
      </section>

      <section data-tone={p.ink} data-no-split aria-labelledby="dg-not" className={cn(X, PAD, "bg-(--ink) text-white")}>
        <div className={cn(WRAP, "grid gap-x-14 gap-y-8 lg:grid-cols-[4fr_8fr]")}>
          <div>
            <h2 id="dg-not" className={H2}>You are NOT eligible for the detox program if you have</h2>
            <p className="mt-4 leading-relaxed text-white/80">{DETOX.before}</p>
          </div>
          <div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {not.map((n) => (
                <li key={n} className="flex gap-3 rounded-2xl bg-white/10 px-5 py-4 leading-snug">
                  <span aria-hidden className="text-[#ff9d84]">✕</span>
                  {n}
                </li>
              ))}
            </ul>
            <div className="mt-7 space-y-3 leading-[1.7] text-white/90">
              <p>{DETOX.coordinator} <a href="tel:9491720099" className="whitespace-nowrap underline underline-offset-4">9491720099</a></p>
              <p>{DETOX.age}</p>
              <p>{DETOX.reports}</p>
            </div>
          </div>
        </div>
      </section>

      <section data-tone={p.bg} aria-label="Your stay" className={cn(X, PAD, "bg-(--bg)")}>
        <div className={WRAP}>
          <dl data-no-split className="grid gap-4 sm:grid-cols-2">
            {([["Check-in", DETOX.checkIn], ["Check-out", DETOX.checkOut]] as const).map(([k, [time, note]]) => (
              <div key={k} className="rounded-[1.5rem] bg-white/70 p-[clamp(1.5rem,3vw,2.5rem)]">
                <dt className="text-(--accent)">{k}</dt>
                <dd className="mt-1 text-[clamp(1.6rem,1.2rem+1.6vw,2.6rem)] leading-tight tracking-[-0.02em]">{time}</dd>
                <dd className="mt-3 leading-relaxed">{note}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2">
            <div>
              <h2 className={H2}>Guidelines to follow</h2>
              <ul className="mt-5">
                {DETOX.stay.map((s) => (
                  <li key={s} className="border-b border-(--ink)/15 py-3.5 leading-[1.6] first:border-t">{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={H2}>What to carry?</h2>
              <ul className="mt-5 space-y-4">
                {DETOX.carry.map((s) => (
                  <li key={s} className="flex gap-3 leading-[1.6]">
                    <span aria-hidden className="mt-1 grid size-5 shrink-0 place-items-center rounded border-2 border-(--accent) text-xs text-(--accent)">✓</span>
                    {s}
                  </li>
                ))}
              </ul>
              <h2 className={cn(H2, "mt-12")}>Refund &amp; Cancellation</h2>
              <ul className="mt-5 space-y-3 leading-[1.65]">
                {refund.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-12 rounded-2xl border border-(--accent)/50 bg-white/60 p-5 leading-relaxed"><strong className="font-medium">Important note: </strong>{DETOX.notice}</p>
          <details className="group mt-4 rounded-2xl bg-white/60 px-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
              <span className="text-[1.15rem]">Covid guidelines</span>
              <span aria-hidden className="text-2xl transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-[46rem] leading-relaxed opacity-80">Published during the pandemic. Please ask the coordinator which of these still apply: <a href="tel:9491720099" className="whitespace-nowrap underline underline-offset-4">9491720099</a>.</p>
            <ul className="space-y-3 pt-4 pb-6 leading-[1.6]">
              {DETOX.covid.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </details>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-5">
            <Back to={programme}>{p.name}</Back>
            <a href={`/register/${id}`} className={cn(PILL, "bg-(--ink) text-white")}>Pre-Register <span aria-hidden>→</span></a>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ VSK */

export function VskGuidelines() {
  return (
    <section data-tone="#eaf0dc" data-no-split aria-labelledby="vg-title" className={cn(X, TOP, "bg-[#eaf0dc] pb-[clamp(3rem,9svh,6rem)] text-[#1c2f1a]")}>
      <div className={WRAP}>
        <div className="mx-auto max-w-[50rem] text-center">
          <Back to="/vsk">Vriksha Shwasa Kriya</Back>
          <h1 id="vg-title" className={cn(H1, "mt-6")}>Guidelines</h1>
          <p className="mt-5 leading-[1.75]">{WELCOME_LEAD}</p>
        </div>

        <div className="mt-12 grid overflow-hidden rounded-[2rem] bg-[#2d4a27] text-white md:grid-cols-2">
          <Image src="/images/sync-with-nature/vsk-dawn-tree.webp" alt="A great tree at dawn" width={1000} height={800} priority sizes="(min-width: 768px) 40rem, 92vw" className="h-full min-h-[16rem] w-full object-cover" />
          <div className="p-[clamp(1.5rem,4vw,3.5rem)]">
            <h2 className={H2}>Before you register</h2>
            <ol className="mt-5 space-y-4">
              {VSK_GUIDE.ready.map((r, i) => (
                <li key={r} className="flex gap-4 leading-[1.6]">
                  <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-[#d9e8a8] text-[#2d4a27]">{i + 1}</span>
                  {r}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <h2 className={cn(H2, "mt-14 text-center")}>{VSK_GUIDE.mealsTitle}</h2>
        <ol className="relative mx-auto mt-8 grid max-w-[46rem] grid-cols-3 text-center before:absolute before:inset-x-[16%] before:top-2 before:h-px before:bg-[#1c2f1a]/40">
          {VSK_GUIDE.meals.map(([time, what]) => (
            <li key={time} className="relative pt-8">
              <span aria-hidden className="absolute top-0 left-1/2 size-4 -translate-x-1/2 rounded-full bg-[#7d9b2f]" />
              <span className="block text-[clamp(1.4rem,1rem+1.8vw,2.4rem)] leading-none tracking-[-0.02em]">{time}</span>
              <span className="mt-2 block opacity-75">{what}</span>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid gap-x-16 gap-y-10 md:grid-cols-[5fr_7fr]">
          <div className="rounded-[2rem] border-2 border-dashed border-[#7d9b2f] p-[clamp(1.5rem,3vw,2.5rem)]">
            <h2 className={H2}>Carry with you</h2>
            {VSK_GUIDE.carry.map((c) => (
              <p key={c} className="mt-4 leading-[1.7]">{c}</p>
            ))}
          </div>
          <div>
            <h2 className={H2}>Please note the below</h2>
            <ul className="mt-5">
              {VSK_GUIDE.know.map((k) => (
                <li key={k} className="border-b border-[#1c2f1a]/20 py-3.5 leading-[1.6] first:border-t">{k}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-5">
          <p>To register for Vriksha Shwasa Kriya, call the Ashram.</p>
          <a href="tel:9095777879" className={cn(PILL, "bg-[#2d4a27] text-white")}>Call 9095777879</a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Plug-in */

export function TreeGuidelines() {
  return (
    <section data-tone="#20150e" data-no-split aria-labelledby="tg-title" className={cn(X, TOP, "bg-[#20150e] pb-[clamp(3rem,9svh,6rem)] text-[#f4e8d2]")}>
      <div className={cn(WRAP, "grid items-start gap-x-[clamp(2rem,6vw,6rem)] gap-y-12 lg:grid-cols-2")}>
        <div>
          <Back to="/vsk#plug-in">Plug-in</Back>
          <h1 id="tg-title" className={cn(H1, "mt-6")}>Before your date with a tree</h1>
          <p className="mt-5 max-w-[34rem] leading-[1.75]">{WELCOME_LEAD}</p>
          <details className="group mt-12 border-y border-[#f4e8d2]/25">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
              <h2 className={H2}>Please note the below</h2>
              <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full border border-[#f4e8d2]/40 text-xl transition-transform group-open:rotate-45">+</span>
            </summary>
            <ul className="pb-5">
              {TREE_GUIDE.know.map((k) => (
                <li key={k} className="border-t border-[#f4e8d2]/20 py-3.5 leading-[1.6]">{k}</li>
              ))}
            </ul>
          </details>
          <a href="/register/plug-in" className={cn(PILL, "mt-9 bg-[#e0b15a] text-[#20150e]")}>Register <span aria-hidden>→</span></a>
        </div>
        <div className="overflow-hidden rounded-[2.5rem] bg-[#e0b15a] text-[#20150e] lg:sticky lg:top-28">
          <Image src="/images/nature/hand-on-bark.jpg" alt="A hand resting on the bark of an old banyan" width={1536} height={1024} priority sizes="(min-width: 1024px) 38rem, 92vw" className="aspect-[16/9] w-full object-cover" />
          <details className="group p-[clamp(1.5rem,4vw,3rem)]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
              <h2 className={H2}>In your bag</h2>
              <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full border border-[#20150e]/40 text-xl transition-transform group-open:rotate-45">+</span>
            </summary>
            <ul className="mt-5 space-y-4 text-[1.15rem]">
              {TREE_GUIDE.carry.map((c) => (
                <li key={c} className="flex gap-4 leading-snug">
                  <span aria-hidden className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[#20150e] text-sm text-[#e0b15a]">✓</span>
                  {c}
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </section>
  );
}
