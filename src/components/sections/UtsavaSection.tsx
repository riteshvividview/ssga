"use client";

import { useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Stage } from "@/components/layout/Stage";
import { Eyebrow, Sanskrit } from "@/components/ui/Type";
import { Plate } from "@/components/ui/Plate";
import { MandalaDrawing } from "@/components/ui/svg/MandalaDrawing";
import { useChapter } from "@/animations/scroll/useChapter";
import { UtsavaScene } from "@/three/scenes/UtsavaScene";

const FESTIVALS = ["Chetna", "Dhwani", "Hara Ratri", "Rang Panchami", "Sri Rama Navami", "Guru Poornima", "Nava-Utsav", "Kartika Deepam"];

function UtsavaOverlay() {
  const ref = useRef<HTMLDivElement>(null);
  useChapter(ref, (tl, q) => {
    tl.to(q("[data-draw]"), { strokeDashoffset: 0, stagger: 0.006, duration: 0.55, ease: "none" }, 0.02)
      .fromTo(q("[data-a] > *"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, stagger: 0.025, duration: 0.08 }, 0.05)
      .to(q("[data-a]"), { autoAlpha: 0, y: -30, duration: 0.05 }, 0.36)
      .fromTo(q("[data-sdny] > *"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, stagger: 0.025, duration: 0.07 }, 0.42)
      .fromTo(q("[data-sdny-img]"), { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.1 }, 0.44)
      .fromTo(q("[data-garland]"), { yPercent: -100 }, { yPercent: 0, stagger: 0.04, duration: 0.25, ease: "power2.out" }, 0.04)
      .fromTo(q("[data-fest]"), { autoAlpha: 0 }, { autoAlpha: 1, stagger: 0.015, duration: 0.05 }, 0.62)
      .to(q("[data-mandala]"), { rotate: 25, duration: 0.95, ease: "none" }, 0.02);
  });

  return (
    <div ref={ref} className="relative h-full">
      <div data-mandala className="absolute right-[-8vw] top-1/2 w-[min(70vw,46rem)] -translate-y-1/2 opacity-30">
        <MandalaDrawing className="w-full" />
      </div>

      {/* Marigold garlands hanging from the top edge */}
      <div data-garland className="pointer-events-none absolute -top-[6svh] left-[38%] hidden h-[46svh] w-[7vw] md:block">
        <Plate name="marigold" className="h-full w-full" position="center top" sizes="10vw" />
      </div>
      <div data-garland className="pointer-events-none absolute -top-[6svh] right-[6%] h-[34svh] w-[9vw] min-w-16">
        <Plate name="marigold" className="h-full w-full" position="center top" sizes="10vw" />
      </div>

      <div data-sdny-img className="invisible absolute bottom-[18svh] right-0 hidden aspect-[3/2] w-[min(29vw,27rem)] md:block">
        <Plate name="coconuts" className="h-full w-full rounded-sm" sizes="36vw" />
      </div>

      <div data-a className="absolute left-0 top-1/2 max-w-lg -translate-y-1/2">
        <Sanskrit className="-left-4 -top-40 text-[10rem] md:text-[14rem]">उत्सव</Sanskrit>
        <div className="invisible"><Eyebrow className="text-gold-soft">VII · Utsava</Eyebrow></div>
        <h2 className="invisible mt-6 font-display text-[length:var(--text-h2)] font-light leading-[1.05] text-ivory">
          The celebration <em className="text-gold-soft">of life</em>
        </h2>
        <p className="invisible mt-6 text-[length:var(--text-lead)] text-ivory/75">
          Through Yajnas, Pujas and Sevas, the year at the Ashram turns like a garland of festivals.
        </p>
      </div>

      <div data-sdny className="absolute left-0 top-[16svh] max-w-md">
        <div className="invisible"><Eyebrow className="text-gold-soft">Sarva Dosha Nivarana Maha Yajna</Eyebrow></div>
        <p className="invisible mt-4 font-display text-2xl font-light leading-tight md:text-3xl text-ivory">
          Sunday, 27 December 2026 <span className="text-gold-soft">· 3 PM</span>
        </p>
        <p className="invisible mt-4 text-ivory/75">
          On the last Sunday of every December, lakhs of devotees gather beneath the divine trees and
          break coconuts together to shatter negativity and honour the five elements and Mother Earth.
        </p>
        <a
          href="https://saigeethaashram.org/register/sdny_puja_list"
          target="_blank"
          rel="noreferrer"
          className="invisible mt-8 inline-flex items-center gap-3 border-b border-gold/60 pb-1 font-label text-xs uppercase tracking-[0.28em] text-gold-soft transition-colors hover:text-ivory"
        >
          Register for the Saptah Homam <FontAwesomeIcon icon={faArrowRight} className="size-3" />
        </a>
      </div>

      <ul className="absolute inset-x-0 bottom-[9svh] flex flex-wrap gap-x-8 gap-y-2">
        {FESTIVALS.map((f) => (
          <li data-fest key={f} className="invisible font-display text-lg italic text-ivory/70">{f}</li>
        ))}
      </ul>
    </div>
  );
}

export function UtsavaSection() {
  return (
    <Stage id="utsava" label="Utsava, the celebration of life" length={2.6} tone="#24110A" edges="none" Scene={UtsavaScene}>
      <UtsavaOverlay />
    </Stage>
  );
}
