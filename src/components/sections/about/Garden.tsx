"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, SplitText, useGSAP } from "@/animations/gsap";
import { useChapter } from "@/animations/scroll/useChapter";
import { REVEAL_EVENT, isRevealed } from "@/components/layout/PageLoader";
import { Stage } from "@/components/layout/Stage";
import { ABODE, ABOUT_TONES, GARDEN, TREES } from "@/constants/aboutUs";
import { CONTACTS, SITE } from "@/constants/site";
import { cn } from "@/lib/cn";
import { DayGarden, KIND_AT, NightGarden, WALK_AT } from "@/three/garden/GardenScene";

const LINE = "font-display leading-[1.14]! tracking-[-0.022em] text-balance text-[clamp(1.5rem,1rem+2vw,3rem)]";
const READ = "text-[clamp(1.02rem,0.96rem+0.36vw,1.25rem)] leading-[1.58] text-pretty";

/** Text steps and when each one leaves (fractions of the section). */
const LEAVE = [0.09, 0.19, 0.29, 0.4, 0.49] as const;

const Still = ({ name }: { name: "day" | "night" }) => (
  <Image src={`/images/about-us/still-${name}.webp`} alt="" fill sizes="100vw" unoptimized className="object-cover object-[78%_50%] max-md:object-[68%_50%]" />
);

/** The Ashram seen from straight above: a round garden whose shadows turn with the sun. */
export function GardenSection() {
  return (
    <Stage id="about" label="About us" length={10} tone={ABOUT_TONES.sand} edges="bottom" Scene={DayGarden} fallback={<Still name="day" />}>
      <Words />
    </Stage>
  );
}

function Words() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    (_, contextSafe) => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      let split: SplitText | undefined;
      const start = contextSafe!(() => {
        split = SplitText.create(ref.current!.querySelector("h1"), { type: "chars", mask: "chars" });
        gsap.from(split.chars, { yPercent: 110, duration: 1, ease: "expo.out", stagger: 0.04, delay: 0.3 });
        gsap.from("[data-intro-text]", { autoAlpha: 0, y: 18, duration: 1, ease: "power3.out", stagger: 0.15, delay: 0.9 });
      });
      if (isRevealed()) start();
      else window.addEventListener(REVEAL_EVENT, start, { once: true });
      return () => {
        window.removeEventListener(REVEAL_EVENT, start);
        split?.revert();
      };
    },
    { scope: ref },
  );
  useChapter(ref, (tl, q) => {
    const steps = q("[data-step]");
    const kinds = q("[data-kind]");
    const enter = (el: Element, at: number) => tl.fromTo(el, { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: 0.022, immediateRender: true }, at);
    const leave = (el: Element, at: number) => tl.to(el, { autoAlpha: 0, y: -28, duration: 0.018, ease: "power2.in" }, at - 0.02);
    steps.forEach((el, i) => {
      if (i) enter(el, LEAVE[i - 1]!);
      const out = i < LEAVE.length ? LEAVE[i] : i === LEAVE.length ? WALK_AT : undefined;
      if (out) leave(el, out);
    });
    kinds.forEach((el, i) => {
      if (i) enter(el, KIND_AT[i]!);
      if (i < kinds.length - 1) leave(el, KIND_AT[i + 1]!);
    });
  });
  const step = "absolute inset-x-0 bottom-[5svh] md:inset-x-auto md:bottom-auto md:top-[54%] md:w-[min(37vw,36rem)] md:-translate-y-1/2";
  return (
    <div ref={ref} data-no-split className="relative mx-auto h-full max-w-[96rem] text-[#3a2a1c]">
      {/* the navigation stands on plain sand, not on the trees */}
      <div aria-hidden className="absolute inset-x-[calc(50%-50vw)] top-0 h-[24svh] bg-[linear-gradient(to_bottom,#EEE3CE_30%,rgb(238_227_206/0.6)_58%,transparent)]" />
      {/* on a phone the words stand on plain sand below the garden */}
      <div aria-hidden className="absolute -inset-x-[var(--space-gutter)] bottom-0 h-[54svh] bg-[linear-gradient(to_top,#EBDFC8_72%,transparent)] md:hidden" />
      <div className={step}>
        <div data-step>
          <h1 className="text-[clamp(3rem,1.6rem+5.4vw,7.2rem)] leading-[0.92]! tracking-[-0.045em] whitespace-nowrap text-[#7a3413] uppercase">About us</h1>
          <p data-intro-text className={cn(READ, "mt-6 md:mt-8")}>{ABODE[0]}</p>
          <p data-intro-text className={cn(READ, "mt-3")}>{ABODE[1]}</p>
        </div>
      </div>
      <div className={step}>
        <div data-step>
          <h2 className={cn(LINE, "text-[#7a3413]")}>{GARDEN.founded}</h2>
        </div>
      </div>
      <div className={step}>
        <div data-step>
          <p className={LINE}>{GARDEN.purpose}</p>
        </div>
      </div>
      <div className={step}>
        <div data-step>
          <p className={READ}>{GARDEN.custom}</p>
          <p className={cn(READ, "mt-5")}>{GARDEN.love}</p>
        </div>
      </div>
      <div className={step}>
        <div data-step>
          <p className={LINE}>{GARDEN.land}</p>
        </div>
      </div>
      <div className={step}>
        <div data-step>
          <p className={READ}>{TREES.lead}</p>
          <ul className="mt-4 grid">
            {TREES.kinds.map(([name, gift]) => (
              <li key={name} data-kind className="col-start-1 row-start-1">
                <h3 className="text-[clamp(2.1rem,1.2rem+3vw,4.2rem)] leading-[0.98]! tracking-[-0.035em] text-[#7a3413]">{name}</h3>
                <p className={cn(READ, "mt-4")}>{gift}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className={step}>
        <div data-step>
          <p className={cn(LINE, "text-[#a3271b]")}>{TREES.walk}</p>
          <p className={cn(READ, "mt-6")}>{TREES.faith}</p>
        </div>
      </div>
    </div>
  );
}

/** The same garden at night, lamps lit along its paths. */
export function NightSection() {
  return (
    <Stage id="contact" label="Contact" flow tone={ABOUT_TONES.night} edges="both" Scene={NightGarden} fallback={<Still name="night" />}>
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
