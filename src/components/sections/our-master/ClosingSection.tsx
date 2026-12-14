"use client";

import { useRef } from "react";
import Image from "next/image";
import { useParallax } from "@/animations/scroll/useChapter";
import { MASTER_TONES } from "@/constants/ourMaster";
import { SacredDrawing } from "@/components/ui/svg/SacredDrawing";
import { SITE } from "@/constants/site";

/** Contact lines as published on the Ashram's own page. */
const CONTACTS = [
  ["General Enquiry", "040-27500127"],
  ["Utsavas / SDNMY", "9095383940"],
  ["Contributions", "9095383940"],
  ["Health and wellness", "9491720099"],
  ["Shwasa Dhyana Kriya", "9095777879"],
  ["Hamsa Mandala Kriya", "9095777879"],
  ["Yoga", "9095777879"],
] as const;

/** Sadguruji under the banyan, and how to reach the Ashram. */
export function ClosingSection() {
  const ref = useRef<HTMLElement>(null);
  useParallax(ref);
  return (
    <section ref={ref} id="contact" data-tone={MASTER_TONES.close} data-tone-early aria-label="Contact" className="relative overflow-hidden text-ivory">
      <SacredDrawing variant="bodhi" className="absolute -right-[18rem] -bottom-[14rem] w-[46rem] text-gold opacity-25 max-md:-right-[16rem] max-md:w-[34rem]" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-[var(--space-gutter)] py-[14svh] md:grid-cols-12 md:items-center">
        <div className="relative aspect-[9/10] overflow-hidden md:col-span-6">
          <div data-speed="-4" className="absolute inset-[-6%_0]">
            <Image src="/images/our-master/under-the-banyan.jpg" alt="Sadguruji with arms raised under the banyan in morning light" fill sizes="(min-width: 768px) 40rem, 92vw" className="object-cover" />
          </div>
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <h2 className="text-[length:var(--text-h2)] leading-tight">{SITE.name}</h2>
          <address className="mt-4 max-w-sm leading-relaxed text-ivory/75 not-italic">{SITE.address}</address>
          <dl className="mt-9 divide-y divide-gold/20 border-y border-gold/20">
            {CONTACTS.map(([label, phone]) => (
              <div key={label} className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-sm text-ivory/70">{label}</dt>
                <dd>
                  <a href={`tel:${phone.replace("-", "")}`} className="tabular-nums transition-colors hover:text-gold-soft">{phone}</a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <footer className="border-t border-gold/15 px-[var(--space-gutter)] py-8 text-xs text-ivory/60">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4">
          <span>© {SITE.name}</span>
          <span className="max-w-2xl">
            3D models from Sketchfab (CC BY 4.0): Skeleton Old Tree and Big Banyan Tree by iGauravRajput, Chinese Banyan by Valery.Li, Peepal Leaf by Model Wala, Blowing Shankh by het0.
          </span>
        </div>
      </footer>
    </section>
  );
}
