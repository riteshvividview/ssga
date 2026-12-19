"use client";

import { useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Eyebrow } from "@/components/ui/Type";
import { Plate } from "@/components/ui/Plate";
import { useReveal } from "@/animations/gsap/useReveal";

const FESTIVALS = ["Chetna", "Dhwani", "Hara Ratri", "Rang Panchami", "Sri Rama Navami", "Guru Poornima", "Nava-Utsav", "Kartika Deepam"];

/** VI · Utsava: words, one photograph and the festivals of the year. No 3D, no pinning. */
export function UtsavaSection() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  return (
    <section ref={ref} id="utsava" data-tone="#24110A" aria-label="Utsava, the celebration of life" className="relative px-[var(--space-gutter)] pt-[12svh] pb-[6svh] text-ivory">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <div data-reveal><Eyebrow className="text-gold-soft">VI · Utsava</Eyebrow></div>
            <h2 data-reveal className="mt-5 font-display text-[length:var(--text-h2)] font-light leading-[1.05]">
              The celebration <em className="text-gold-soft">of life</em>
            </h2>
            <p data-reveal className="mt-5 max-w-lg text-[length:var(--text-lead)] leading-relaxed text-ivory/75">
              Through Yajnas, Pujas and Sevas, the year at the Ashram turns like a garland of festivals.
            </p>

            <div data-reveal className="mt-9 max-w-lg border-t border-gold/25 pt-8">
              <Eyebrow className="text-gold-soft">Sarva Dosha Nivarana Maha Yajna</Eyebrow>
              <p className="mt-3 font-display text-2xl font-light leading-tight">
                Sunday, 27 December 2026 <span className="whitespace-nowrap text-gold-soft">· 3 PM</span>
              </p>
              <p className="mt-3 leading-relaxed text-ivory/75">
                On the last Sunday of every December, lakhs of devotees gather beneath the divine trees and
                break coconuts together to shatter negativity and honour the five elements and Mother Earth.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
                <a href="/sarva-dosha" className="inline-flex items-center gap-3 border-b border-gold/60 pb-1 font-label text-xs uppercase tracking-[0.28em] text-gold-soft transition-colors hover:text-ivory">
                  Learn more <FontAwesomeIcon icon={faArrowRight} className="size-3" />
                </a>
                <a
                  href="https://saigeethaashram.org/register/sdny_puja_list"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 border-b border-gold/60 pb-1 font-label text-xs uppercase tracking-[0.28em] text-gold-soft transition-colors hover:text-ivory"
                >
                  Register for the Saptah Homam <FontAwesomeIcon icon={faArrowRight} className="size-3" />
                </a>
              </div>
            </div>
          </div>

          <div data-reveal className="md:col-span-6">
            <Plate name="utsavaOffering" className="aspect-[3/2] w-full rounded-sm" sizes="(min-width: 768px) 45vw, 100vw" />
          </div>
        </div>

        <div data-reveal className="mt-12 flex justify-center">
          <a href="/utsava" className="inline-flex items-center gap-3 rounded-full border border-gold-soft/50 px-6 py-3 font-label text-xs uppercase tracking-[0.3em] text-ivory transition-colors hover:bg-gold-soft hover:text-[#1b140e]">
            All the celebrations <span aria-hidden>→</span>
          </a>
        </div>
        <ul data-reveal className="mt-8 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-gold/25 pt-7">
          {FESTIVALS.map((f) => (
            <li key={f} className="font-display text-lg italic text-ivory/70">{f}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
