"use client";

import { useRef } from "react";
import Image from "next/image";
import { Stage } from "@/components/layout/Stage";
import { CONTACTS, SITE } from "@/constants/site";
import { PLUG_IN, SYNC_CONTACT, SYNC_TONES, VSK, type SyncPhotos } from "@/constants/syncWithNature";
import { cn } from "@/lib/cn";
import { RootsScene } from "@/three/sync/RootsScene";
import { GUTTER, H2, READ, Slot, useIntro } from "./Light";

/** Practice under trees: grounding, the way down to the roots. */
export function PracticeSection({ photos }: { photos: SyncPhotos }) {
  return (
    <section data-tone={SYNC_TONES.leaf} aria-labelledby="practice" className={cn("relative text-[#eef1df]", GUTTER)}>
      <div className="mx-auto grid max-w-[96rem] gap-12 pb-[22svh] md:grid-cols-12 md:items-end">
        <div className="md:col-span-6">
          <h2 id="practice" className={H2}>{VSK.practice.title}</h2>
          <p className={cn(READ, "mt-8 text-[#eef1df]/85")}>{VSK.practice.text[0]}</p>
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <Image src="/images/nature/aerial-roots.webp" alt="Aerial roots of a banyan reaching down to the earth" width={900} height={1125} sizes="(min-width: 768px) 36vw, 92vw" className="w-full rounded-[0.5rem]" />
          <p className={cn(READ, "mt-8 text-[#eef1df]/85")}>{VSK.practice.text[1]}</p>
          <Slot slot="earthing" photos={photos} sizes="(min-width: 768px) 36vw, 92vw" className="mt-10 aspect-[3/2]" />
        </div>
      </div>
    </section>
  );
}

/** Under the ground: the wood-wide-web, and a day of Plug-in. */
export function RootsSection({ photos }: { photos: SyncPhotos }) {
  return (
    <Stage id="plug-in" label="Plug-in" flow tone={SYNC_TONES.earth} edges="both" Scene={RootsScene} fallback={<Image src="/images/sync-with-nature/still-roots.webp" alt="" fill sizes="100vw" unoptimized className="object-cover" />}>
      <PlugOpening photos={photos} />
      <div className="mx-auto max-w-[96rem] text-[#f1e6cf]">
        <div className="pt-[30svh]">
          <h2 data-no-split className={cn(H2, "max-w-[36rem]")}>
            {PLUG_IN.heading[0]}
            <span className="block font-serif text-[#f2c98a] italic">{PLUG_IN.heading[1]}</span>
          </h2>
          <div className="mt-[10svh] grid max-w-[36rem] gap-[16svh]">
            {PLUG_IN.parts.map(([title, text]) => (
              <article key={title} className="rounded-[0.6rem] bg-[rgb(18_13_9/0.55)] p-1 backdrop-blur-[3px]">
                <h3 className="text-[clamp(1.6rem,1.2rem+1.4vw,2.6rem)] leading-[1.06]! tracking-[-0.025em]">{title}</h3>
                {text.map((t) => (
                  <p key={t} className={cn(READ, "mt-5 text-[#f1e6cf]/85")}>{t}</p>
                ))}
              </article>
            ))}
          </div>
        </div>
        <DayInPlugIn />
      </div>
    </Stage>
  );
}

function PlugOpening({ photos }: { photos: SyncPhotos }) {
  const ref = useRef<HTMLDivElement>(null);
  useIntro(ref);
  return (
    <div ref={ref} className="mx-auto flex min-h-svh max-w-[96rem] flex-col justify-end pb-[12svh] text-[#f1e6cf]">
      <h1 data-no-split className="text-[clamp(3.2rem,1.6rem+6.4vw,9rem)] leading-[0.92]! tracking-[-0.05em]">
        <span className="block">{PLUG_IN.title}</span>
      </h1>
      <div data-sub className="mt-8 max-w-[36rem]">
        <p className="font-label text-sm tracking-[0.3em] text-[#f2b45c] uppercase">{PLUG_IN.science}</p>
        <p className={cn(READ, "mt-4")}>{PLUG_IN.walks}</p>
        <p className="mt-8 font-serif text-[clamp(1.2rem,1rem+0.8vw,1.8rem)] text-[#f2c98a] italic">{PLUG_IN.date}</p>
        <Slot slot="walk" photos={photos} sizes="(min-width: 768px) 36rem, 92vw" className="mt-10 aspect-[3/2]" />
      </div>
    </div>
  );
}

/** The day as a root: a line from 6:00 A.M. with a node at each part of it. */
function DayInPlugIn() {
  const d = PLUG_IN.day;
  return (
    <div className="max-w-[36rem] pt-[34svh] pb-[24svh]">
      <h2 className="text-[clamp(1.8rem,1.2rem+2vw,3.2rem)] leading-[1.05]! tracking-[-0.03em]">{d.title}</h2>
      <ol className="relative mt-10 border-l border-[#f2b45c]/40 pl-8">
        <li className="relative pb-8 font-display text-[clamp(1.3rem,1.1rem+0.8vw,1.9rem)] text-[#f2c98a]">
          <span aria-hidden className="absolute top-[0.55em] -left-[2.32rem] size-3 rounded-full bg-[#f2b45c] shadow-[0_0_18px_4px_rgba(242,180,92,0.6)]" />
          {d.start}
        </li>
        {d.steps.map((s) => (
          <li key={s} className={cn(READ, "relative pb-7")}>
            <span aria-hidden className="absolute top-[0.6em] -left-[2.2rem] size-2 rounded-full bg-[#f2b45c]/80" />
            {s}
          </li>
        ))}
      </ol>
      <p className={cn(READ, "mt-6 text-[#f1e6cf]/85")}>{d.note}</p>
      <p className={cn(READ, "mt-6 font-semibold")}>{d.groups}</p>
      <p className="mt-2 text-sm text-[#f1e6cf]/75">{d.lunch}</p>
      <a href={`tel:${SYNC_CONTACT.phone}`} className="mt-10 inline-flex items-center gap-4 rounded-full border border-[#f2b45c] px-7 py-4 font-label text-xs tracking-[0.24em] text-[#f2c98a] uppercase transition-colors duration-300 hover:bg-[#f2b45c] hover:text-[#120d09]">
        {d.book}
        <span aria-hidden>→</span>
      </a>
    </div>
  );
}

export function SyncFooter({ tone = SYNC_TONES.earth, lead = true, register, light }: { tone?: string; lead?: boolean; register?: boolean; light?: boolean }) {
  const ink = light ? { "--fi": "#17301f", "--fa": "#2f6a45", "--fh": "#8a5a12", "--fb": "#F4EFD8" } : { "--fi": "#f1e6cf", "--fa": "#f2b45c", "--fh": "#f2c98a", "--fb": "#120d09" };
  return (
    <footer id="contact" data-tone={tone} aria-label="Contact" style={ink as React.CSSProperties} className={cn("relative text-[var(--fi)]", GUTTER)}>
      <div className="mx-auto grid max-w-[96rem] gap-12 py-[clamp(2.5rem,7svh,5rem)] md:grid-cols-12">
        <div className="md:col-span-5">
          {lead && (
            <>
              <p className="font-label text-xs tracking-[0.3em] text-[var(--fa)] uppercase">Contact</p>
              <a href={`tel:${SYNC_CONTACT.phone}`} className="mt-4 block font-display text-[clamp(2rem,1.4rem+2.2vw,3.4rem)] tabular-nums hover:text-[var(--fh)]">{SYNC_CONTACT.phone}</a>
              <a href={`mailto:${SYNC_CONTACT.email}`} className="mt-2 block text-lg underline-offset-4 hover:underline">{SYNC_CONTACT.email}</a>
              {register && (
                <a href={`tel:${SYNC_CONTACT.phone}`} className="mt-8 inline-block rounded-full border border-[var(--fa)] px-7 py-3 font-label text-xs tracking-[0.24em] text-[var(--fh)] uppercase transition-colors hover:bg-[var(--fa)] hover:text-[var(--fb)]">REGISTER</a>
              )}
            </>
          )}
          <h2 className={cn(lead && "mt-14", "text-[length:var(--text-h3)] leading-tight")}>{SITE.name}</h2>
          <address className="mt-3 max-w-sm leading-relaxed text-[var(--fi)]/75 not-italic">{SITE.address}</address>
        </div>
        <dl className="gap-x-12 md:col-span-7 md:columns-2">
          {CONTACTS.map(([label, phone]) => (
            <div key={label} className="flex break-inside-avoid items-baseline justify-between gap-4 border-b border-[var(--fi)]/15 py-3">
              <dt className="text-sm text-[var(--fi)]/75">{label}</dt>
              <dd>
                <a href={`tel:${phone.replace("-", "")}`} className="tabular-nums transition-colors hover:text-[var(--fh)]">{phone}</a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="mx-auto max-w-[96rem] border-t border-[var(--fi)]/15 py-8 text-xs text-[var(--fi)]/60">
        © {SITE.name} · Canopy rendered in Blender from Poly Haven trees (CC0).
      </p>
    </footer>
  );
}
