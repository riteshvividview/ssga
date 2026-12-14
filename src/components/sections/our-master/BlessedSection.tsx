"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/animations/gsap";
import { LitText } from "@/components/ui/LitText";
import { BLESSED, MASTER_TONES, type SuppliedPhotos } from "@/constants/ourMaster";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Photo } from "./Photo";

/** How far the picture reaches over the scene before and after it, in svh (as in the margins below). */
const OVER = { top: 50, bottom: 75 };
const SOFT = [0, 3, 10, 22, 35, 50, 65, 78, 90, 97, 100]; // smoothstep, so neither end of a fade shows as a line
const steps = SOFT.length - 1;
const svh = (n: number) => `${n.toFixed(1)}svh`;
/** Fixed to the section, not driven by scroll: the picture is always fully gone where the section ends. */
const MELT = `linear-gradient(to bottom, ${[
  ...SOFT.map((o, i) => `rgb(0 0 0 / ${o}%) ${svh((OVER.top * i) / steps)}`),
  ...[...SOFT].reverse().map((o, i) => `rgb(0 0 0 / ${o}%) calc(100% - ${svh(OVER.bottom * (1 - i / steps))})`),
].join(", ")})`;
/** The fields take on the blue of the night sky they melt into. */
const DUSK = `linear-gradient(to top, ${[...SOFT].reverse().map((o, i) => `rgb(8 17 31 / ${o * 0.92}%) ${svh(38 + i * 8)}`).join(", ")})`;

/**
 * The blessing of the land, lit word by word over the whole panorama. The picture scrolls in,
 * holds while the text is read, and scrolls on: nothing dims. Its top and bottom overlap the
 * neighbouring scenes and melt into them.
 */
export function BlessedSection({ photos }: { photos: SuppliedPhotos }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const photo = photos.bharat;
  useGSAP(
    () => {
      const el = ref.current!;
      const pano = el.querySelector<HTMLElement>("[data-pano]");
      if (!pano) return;
      const strip = pano.firstElementChild as HTMLElement;
      // where the screen is narrower than the picture, it travels along the whole panorama
      if (!reduced) gsap.fromTo(strip, { x: 0 }, { x: () => window.innerWidth - strip.offsetWidth, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true } });
    },
    { scope: ref, dependencies: [reduced, photo] },
  );
  return (
    <section ref={ref} data-tone={MASTER_TONES.shade} aria-label="Bharat" className={photo ? "pointer-events-none relative z-[5] -mt-[50svh] -mb-[75svh]" : "relative"}>
      {photo && (
        <div aria-hidden className="absolute inset-0" style={{ maskImage: MELT, WebkitMaskImage: MELT }}>
          <div className="sticky top-0 h-svh overflow-hidden">
            <div data-pano className="absolute inset-0">
              <div className="absolute inset-y-0 left-0 w-[max(100%,233.4svh)]">
                <Photo slot="bharat" photos={photos} className="h-full w-full" sizes="max(100vw, 234vh)" />
              </div>
              <div className="absolute inset-0 bg-[radial-gradient(75%_65%_at_50%_50%,rgba(8,9,12,0.46),rgba(8,9,12,0.06))]" />
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-[120svh]" style={{ backgroundImage: DUSK }} />
        </div>
      )}
      <div className={photo ? "relative px-[var(--space-gutter)] pt-[80svh] pb-[82svh]" : "px-[var(--space-gutter)] py-[26svh]"}>
        <LitText dim={0.34} className="pointer-events-auto mx-auto max-w-5xl text-center font-display text-[clamp(1.35rem,0.9rem+1.7vw,2.6rem)] leading-[1.38] tracking-[-0.01em] text-ivory">
          {BLESSED}
        </LitText>
      </div>
    </section>
  );
}
