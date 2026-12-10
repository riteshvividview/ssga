"use client";

import { useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell, faHandPointer } from "@fortawesome/free-solid-svg-icons";
import { Stage } from "@/components/layout/Stage";
import { Eyebrow, Sanskrit } from "@/components/ui/Type";
import { useChapter } from "@/animations/scroll/useChapter";
import { FireScene } from "@/three/scenes/FireScene";

function FireOverlay() {
  const ref = useRef<HTMLDivElement>(null);
  useChapter(ref, (tl, q) => {
    tl.fromTo(q("[data-a] > *"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, stagger: 0.025, duration: 0.08 }, 0.04)
      .to(q("[data-a]"), { autoAlpha: 0, y: -30, duration: 0.05 }, 0.3)
      .fromTo(q("[data-smoke] > *"), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, stagger: 0.03, duration: 0.06 }, 0.46)
      .to(q("[data-smoke]"), { autoAlpha: 0, duration: 0.04 }, 0.7)
      .fromTo(q("[data-bell] > *"), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, stagger: 0.03, duration: 0.06 }, 0.76);
  });

  return (
    <div ref={ref} className="relative h-full">
      <div data-a className="absolute left-0 top-1/2 max-w-lg -translate-y-1/2">
        <Sanskrit className="-left-4 -top-40 text-[10rem] md:text-[14rem]">अग्नि</Sanskrit>
        <div className="invisible"><Eyebrow className="text-gold-soft">VI · Sacred Fire</Eyebrow></div>
        <h2 className="invisible mt-6 font-display text-[length:var(--text-h1)] font-light leading-[1.02] text-ivory">
          Where the fire <em className="text-gold-soft">never sleeps</em>
        </h2>
        <p className="invisible mt-6 text-ivory/75">
          Lamp, incense, bell: the oldest offerings, tended every day at the Ashram.
        </p>
      </div>

      <div data-smoke className="absolute bottom-[16svh] left-0 max-w-sm">
        <p className="invisible flex items-center gap-3 font-label text-[0.68rem] uppercase tracking-[0.3em] text-gold-soft">
          <FontAwesomeIcon icon={faHandPointer} className="size-3" /> Move your hand through the smoke
        </p>
        <p className="invisible mt-4 font-display text-[length:var(--text-h3)] leading-snug text-ivory">
          Prayer rises like incense, and is moved by the smallest breath.
        </p>
      </div>

      <div data-bell className="absolute bottom-[16svh] left-0 max-w-sm">
        <p className="invisible flex items-center gap-3 font-label text-[0.68rem] uppercase tracking-[0.3em] text-gold-soft">
          <FontAwesomeIcon icon={faBell} className="size-3" /> Touch the bell
        </p>
        <p className="invisible mt-4 font-display text-[length:var(--text-h3)] leading-snug text-ivory">
          At the Divine Clock, every hour a conch sounds and OM resonates five times.
        </p>
      </div>
    </div>
  );
}

export function FireSection() {
  return (
    <Stage id="sacred-fire" label="Sacred fire" length={2.8} tone="#140D09" Scene={FireScene}>
      <FireOverlay />
    </Stage>
  );
}
