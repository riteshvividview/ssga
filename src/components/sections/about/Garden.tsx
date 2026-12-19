"use client";

import Image from "next/image";
import { Stage } from "@/components/layout/Stage";
import { ABODE, ABOUT_TONES, GARDEN, TREES } from "@/constants/aboutUs";
import { CONTACTS, SITE } from "@/constants/site";
import { cn } from "@/lib/cn";
import { NightGarden } from "@/three/garden/GardenScene";

const LINE = "font-display leading-[1.2]! tracking-[-0.018em] text-balance text-[clamp(1.4rem,1.1rem+1.2vw,2.15rem)] text-[#7a3413]";
const READ = "text-[clamp(1.02rem,0.97rem+0.28vw,1.18rem)] leading-[1.65] text-pretty";
const ROW = "mx-auto grid max-w-[80rem] items-center gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-10 md:grid-cols-2";

/** About us, kept plain on the client's wish: the Ashram's own words and two photographs. */
export function GardenSection() {
  return (
    <section id="about" data-tone={ABOUT_TONES.sand} data-no-split aria-labelledby="about-title" className="relative px-[var(--space-gutter)] pt-[clamp(7.5rem,17svh,10rem)] pb-[8svh] text-[#3a2a1c]">
      <div className={ROW}>
        <div>
          <h1 id="about-title" className="text-[clamp(2.8rem,1.8rem+3.6vw,5rem)] leading-none! tracking-[-0.035em] text-[#7a3413]">About us</h1>
          <p className={cn(READ, "mt-7")}>{ABODE[0]}</p>
          <p className={cn(READ, "mt-4")}>{ABODE[1]}</p>
          <h2 className={cn(LINE, "mt-8")}>{GARDEN.founded}</h2>
        </div>
        <Image src="/images/our-master/under-the-banyan.jpg" alt="Sadguruji standing with raised arms before the banyan trees, in the morning light" width={864} height={955} priority sizes="(min-width: 768px) 45vw, 92vw" className="w-full rounded-[0.4rem] md:max-h-[76svh] md:object-cover md:object-[70%_100%]" />
      </div>

      <div className={cn(ROW, "mt-[clamp(4rem,11svh,7rem)] items-start!")}>
        <p className={LINE}>{GARDEN.purpose}</p>
        <div className="space-y-4">
          <p className={READ}>{GARDEN.custom}</p>
          <p className={READ}>{GARDEN.love}</p>
          <p className={READ}>{GARDEN.land}</p>
        </div>
      </div>

      <div className={cn(ROW, "mt-[clamp(4rem,11svh,7rem)]")}>
        <Image src="/images/nature/banyan-trunk.jpg" alt="" width={1122} height={1402} sizes="(min-width: 768px) 45vw, 92vw" className="w-full rounded-[0.4rem] object-cover max-md:order-last max-md:aspect-[4/3] md:h-full md:max-h-[92svh]" />
        <div>
          <p className={READ}>{TREES.lead}</p>
          <ul className="mt-3 divide-y divide-[#7a3413]/20">
            {TREES.kinds.map(([name, gift]) => (
              <li key={name} className="py-4">
                <h3 className="text-[clamp(1.1rem,1rem+0.5vw,1.4rem)] leading-tight! text-[#7a3413]">{name}</h3>
                <p className={cn(READ, "mt-1")}>{gift}</p>
              </li>
            ))}
          </ul>
          <p className={cn(LINE, "mt-5")}>{TREES.walk}</p>
          <p className={cn(READ, "mt-4")}>{TREES.faith}</p>
        </div>
      </div>
    </section>
  );
}

/** The same garden at night, lamps lit along its paths. */
export function NightSection() {
  return (
    <Stage id="contact" label="Contact" flow tone={ABOUT_TONES.night} edges="both" Scene={NightGarden} fallback={<Image src="/images/about-us/still-night.webp" alt="" fill sizes="100vw" unoptimized className="object-cover object-[78%_50%] max-md:object-[68%_50%]" />}>
      <footer className="mx-auto flex min-h-[170svh] max-w-[96rem] flex-col justify-end pb-14 text-[#f3e6d0] max-md:min-h-[190svh]">
        <div className="max-md:-mx-[var(--space-gutter)] max-md:bg-[linear-gradient(to_bottom,transparent,rgb(11_14_34/0.9)_7rem)] max-md:px-[var(--space-gutter)] max-md:pt-20 md:w-[min(34vw,33rem)]">
          <h2 className="text-[clamp(2rem,1.3rem+2.4vw,3.6rem)]">{SITE.name}</h2>
          <address className="mt-4 max-w-sm leading-relaxed text-[#f3e6d0]/85 not-italic">{SITE.address}</address>
          <dl className="mt-8">
            {CONTACTS.map(([label, phone]) => (
              <div key={label} className="flex items-baseline justify-between gap-4 border-b border-[#f3e6d0]/15 py-2.5">
                <dt className="text-sm text-[#f3e6d0]/85">{label}</dt>
                <dd>
                  <a href={`tel:${phone.replace("-", "")}`} className="tabular-nums transition-colors hover:text-[#ffcf87]">
                    {phone}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-xs text-[#f3e6d0]/70">© {SITE.name}</p>
          <p className="mt-2 text-xs text-[#f3e6d0]/70">Trees rendered from models by Poly Haven (CC0) and from Sketchfab (CC BY 4.0), among them Chinese Banyan by Valery.Li.</p>
        </div>
      </footer>
    </Stage>
  );
}
