"use client";

import { useSyncExternalStore } from "react";
import { SAPTAH_HOMAM, isPast } from "@/constants/forms";

const part = (d: string, o: Intl.DateTimeFormatOptions) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { ...o, timeZone: "UTC" });
const noop = () => () => {};

/** The seven homas before the Maha Yajna, day by day. Goes away by itself once the last one is over. */
export function SaptahDays() {
  const here = useSyncExternalStore(noop, () => true, () => false);
  const days = SAPTAH_HOMAM.items!;
  if (here && days.every(isPast)) return null;
  const month = part(days[0]!.date!, { month: "long", year: "numeric" });
  return (
    <section data-tone="#5d180c" data-no-split aria-labelledby="sd-title" className="relative bg-[#5d180c] px-[var(--space-gutter)] py-[clamp(3rem,8svh,5rem)] text-[#ffe9c9]">
      <div className="mx-auto max-w-[80rem]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-label text-sm tracking-[0.3em] text-[#f3b65c] uppercase">{month}</p>
            <h2 id="sd-title" className="mt-3 text-[clamp(1.8rem,1.3rem+1.8vw,2.9rem)] leading-[1.1]! tracking-[-0.025em]">Saptah Homam and Maha Yajna</h2>
          </div>
          <a href="/register/saptah-homam" className="inline-flex items-center gap-3 rounded-full bg-[#f3b65c] px-7 py-3 font-label text-sm tracking-[0.18em] text-[#5d180c] uppercase transition hover:bg-white">
            Register <span aria-hidden>→</span>
          </a>
        </div>
        <ol className="mt-8 grid gap-px overflow-hidden rounded-[1.5rem] bg-[#ffe9c9]/25 sm:grid-cols-2 lg:grid-cols-7">
          {days.map((d) => {
            const over = here && isPast(d);
            return (
              <li key={d.id} className={`flex gap-5 p-5 transition-opacity lg:block lg:min-h-[14rem] ${over ? "bg-[#5d180c] opacity-45" : "bg-[#74210f]"}`}>
                <span className="w-16 shrink-0">
                  <span className="block text-sm opacity-80">{part(d.date!, { weekday: "short" })}</span>
                  <span className="block text-[2.6rem] leading-none tracking-[-0.03em] text-[#f3b65c] tabular-nums">{part(d.date!, { day: "numeric" })}</span>
                </span>
                <span className="block leading-snug lg:mt-5">{d.name}</span>
              </li>
            );
          })}
        </ol>
        <p className="mt-6 leading-relaxed">The <a href="/sarva-dosha" className="underline underline-offset-4">Sarva Dosha Nivarana Maha Yajna</a> is on Sunday, 27 December 2026, 3 PM.</p>
      </div>
    </section>
  );
}
