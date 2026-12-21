import Image from "next/image";
import { NAVA_UTSAV } from "@/constants/forms";
import { FESTIVALS, UTSAVA } from "@/constants/utsava";
import { cn } from "@/lib/cn";

/*
 * Five festivals with a page of their own. Text word for word from the old pages and their
 * invitations (read 2026-12-20); the past dates are left out. Each page looks like its own night:
 * a recipe, the strings of a veena, a moonlit grove, a bonfire, and the red of the Devi.
 */
const X = "relative px-[var(--space-gutter)]";
const WRAP = "mx-auto max-w-[80rem]";
const TOP = "pt-[clamp(8rem,18svh,10.5rem)]";
const PAD = "py-[clamp(3rem,9svh,6rem)]";
const H1 = "text-[clamp(3rem,1.8rem+5vw,6.6rem)] leading-[0.98]! tracking-[-0.04em]";
const H2 = "text-[clamp(1.8rem,1.3rem+1.8vw,2.9rem)] leading-[1.1]! tracking-[-0.025em] text-balance";
const PILL = "inline-flex items-center gap-3 rounded-full px-7 py-3 font-label text-sm tracking-[0.18em] uppercase transition";

const Back = () => (
  <a href="/utsava" className="font-label text-sm tracking-[0.18em] uppercase underline-offset-8 hover:underline">
    <span aria-hidden>← </span>Utsava
  </a>
);
const text = (id: string) => FESTIVALS.find((f) => f.id === id)!.text;

/* ------------------------------------------------------------------ Rang Panchami: the fire */

const EVENING = [
  "Check-in & Registration",
  "About Holika Dahan by Srikeerthima",
  "Agni Ahwahan",
  "Agni Stuthi & lighting of Holika pyre",
  "Collective Prayers for wellness & Happiness",
  "Parikrama around the Holika pyre (5 times)",
  "Full moon guided meditation by Srikeerthima",
  "Moonlight Dinner",
];

export function RangPanchami() {
  return (
    <div className="relative bg-[#0c0a12] text-white md:grid md:grid-cols-2">
      <div>
        <div className="top-0 md:sticky">
        <div className="relative h-[72svh] md:h-svh">
        <Image src="/images/fire/night-fire.jpg" alt="A bonfire under the full moon" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(12,10,18,0.5),rgba(12,10,18,0)_35%,rgba(12,10,18,0)_65%,#0c0a12)] md:bg-[linear-gradient(to_right,rgba(12,10,18,0)_70%,#0c0a12)]" />
        </div>
        </div>
      </div>
      <section data-tone="#0c0a12" data-no-split aria-labelledby="ra-title" className="relative px-[var(--space-gutter)] pb-[clamp(3rem,9svh,6rem)] md:pt-[20svh]">
        <Back />
        <h1 id="ra-title" className={cn(H1, "mt-6")}>Rang Panchami</h1>
        <p className="mt-4 font-serif text-[1.5rem] text-[#ffb45e] italic">A night of togetherness</p>
        <p className="mt-5 max-w-[32rem] text-[1.1rem] leading-[1.75]">Let’s make bonfire of negativity &amp; bring in fresh start of prosperity. Come let’s celebrate, meditate &amp; venerate together</p>

        <h2 className={cn(H2, "mt-14")}>Event schedule</h2>
        <ol className="mt-6 border-l border-[#ff8a3c]/60">
          {EVENING.map((e) => (
            <li key={e} className="relative py-3 pl-7 text-[1.12rem] leading-snug">
              <span aria-hidden className="absolute top-[1.35rem] -left-[5px] size-2.5 rounded-full bg-[#ff8a3c] shadow-[0_0_14px_4px_rgba(255,138,60,0.5)]" />
              {e}
            </li>
          ))}
        </ol>

        <h2 className={cn(H2, "mt-14")}>Guidelines</h2>
        <dl className="mt-6 grid grid-cols-2 gap-4">
          {[["Women", "Sarees / Kurta"], ["Men", "Kurta / Pyjama / Dhoti"]].map(([who, wear]) => (
            <div key={who} className="rounded-2xl bg-white/8 p-5">
              <dt className="text-[#ffb45e]">{who}</dt>
              <dd className="mt-1 text-[1.1rem] leading-snug">{wear}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4">Strictly adhere to the dress code.</p>
        <h3 className="mt-8 text-[1.3rem] leading-tight!">Refund &amp; Cancellation</h3>
        <p className="mt-2 max-w-[34rem] leading-[1.7]">We have a No-Refund policy. Participant may also opt to transfer the booking to an acquaintance, who wishes to participate in the program or can gift it to someone.</p>

        <div className="mt-10 flex flex-wrap items-center gap-5">
          <a href="/register/rang-panchami" className={cn(PILL, "bg-[#ff8a3c] text-[#0c0a12] hover:bg-white")}>Register <span aria-hidden>→</span></a>
          <a href={`tel:${UTSAVA.phone}`} className="underline underline-offset-4">{UTSAVA.phone}</a>
        </div>
        <p className="mt-4 text-white/75">The next date will be announced by the Ashram.</p>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ Shakti Homam: the Devi */

export function ShaktiHomam() {
  return (
    <>
      <section data-tone="#7c0f1d" data-no-split aria-labelledby="sh-title" className={cn(X, TOP, "bg-[#7c0f1d] pb-[clamp(3rem,8svh,5rem)] text-[#ffe9c4]")}>
        <div className={cn(WRAP, "text-center")}>
          <Back />
          <h1 id="sh-title" className={cn(H1, "mt-6")}>Shakti Homam</h1>
          <p className="mx-auto mt-5 max-w-[34rem] font-serif text-[clamp(1.2rem,1.05rem+0.7vw,1.55rem)] leading-snug text-[#f5c15c] italic">Welcome the grace of Devi through</p>
        </div>
        <div className={cn(WRAP, "mt-10 grid items-center gap-x-8 gap-y-8 md:grid-cols-[1fr_auto_1fr]")}>
          <p className="text-center text-[clamp(1.4rem,1.1rem+1.2vw,2.2rem)] leading-tight md:text-right">Sri Chakra Kumkuma Archana</p>
          <Image src="/images/events/navaratri.jpg" alt="A kumkuma archana: red hibiscus, lamps and a brass plate" width={1122} height={1402} priority sizes="(min-width: 768px) 24rem, 80vw" className="mx-auto aspect-square w-[min(80vw,24rem)] rounded-full object-cover ring-1 ring-[#f5c15c] ring-offset-[12px] ring-offset-[#7c0f1d]" />
          <p className="text-center text-[clamp(1.4rem,1.1rem+1.2vw,2.2rem)] leading-tight md:text-left">Nava Shakti Homas<span className="mt-5 block">Kushmanda Seva</span></p>
        </div>
      </section>
      <section data-tone="#fff4df" aria-labelledby="sh-list" className={cn(X, PAD, "bg-[#fff4df] text-[#4a0b13]")}>
        <div className={cn(WRAP, "grid gap-x-16 gap-y-10 lg:grid-cols-[5fr_7fr]")}>
          <div>
            <h2 id="sh-list" className={H2}>Nava-Utsav</h2>
            <p className="mt-5 leading-[1.8]">{text("nava-utsav")[0]}</p>
            <p className="mt-4 leading-[1.8]">{text("nava-utsav")[3]}</p>
            <a href="/register/nava-utsav" className={cn(PILL, "mt-7 bg-[#7c0f1d] text-white hover:bg-[#4a0b13]")}>Register <span aria-hidden>→</span></a>
            <p className="mt-4">The dates of the coming Nava-Utsav will be announced by the Ashram. Contact: <a href={`tel:${UTSAVA.phone}`} className="whitespace-nowrap underline underline-offset-4">{UTSAVA.phone}</a></p>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-[1.5rem] bg-[#7c0f1d]/20 sm:grid-cols-2">
            {NAVA_UTSAV.items!.map((h) => (
              <li key={h.id} className="flex items-center gap-4 bg-[#fffaf0] px-5 py-5 text-[1.12rem] leading-snug">
                <span aria-hidden className="size-3 shrink-0 rotate-45 bg-[#c8202f]" />
                {h.name}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
