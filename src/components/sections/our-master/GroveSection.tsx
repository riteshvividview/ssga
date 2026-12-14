"use client";

import { useRef } from "react";
import { useChapter } from "@/animations/scroll/useChapter";
import { Stage } from "@/components/layout/Stage";
import { ASHRAMS, MASTER_TONES } from "@/constants/ourMaster";
import { GroveScene } from "@/three/scenes/GroveScene";

function Overlay() {
  const ref = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  useChapter(ref, (tl, q) => {
    const n = { v: 0 };
    const write = () => void (count.current && (count.current.textContent = n.v >= 499.5 ? "500+" : String(Math.round(n.v))));
    // the number keeps pace with the trees in GroveScene
    tl.fromTo(q("[data-in]"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, stagger: 0.03, duration: 0.08 }, 0.02).to(
      n,
      { v: 500, duration: 0.66, ease: "none", onUpdate: write },
      0.12,
    );
    write();
  });
  return (
    <div ref={ref} data-no-split className="flex h-full flex-col pt-[13svh] text-ink lg:px-[3vw]">
      <div className="grid gap-6 md:grid-cols-12">
        <p aria-hidden data-in className="font-display text-[clamp(3.5rem,2rem+6vw,7.5rem)] leading-[0.8] tracking-[-0.04em] text-forest tabular-nums md:col-span-5">
          <span ref={count}>500+</span>
        </p>
        <div className="md:col-span-6 md:col-start-7">
          <h2 data-in className="text-[length:var(--text-h3)] leading-tight">{ASHRAMS.saiGeetha.name}</h2>
          <p data-in className="mt-4 max-w-[34rem] text-[clamp(1rem,0.95rem+0.3vw,1.25rem)] leading-relaxed text-ink/85">{ASHRAMS.saiGeetha.text}</p>
        </div>
      </div>
    </div>
  );
}

/** 1987: five hundred trees come up out of bare earth. */
export function GroveSection() {
  return (
    <Stage
      id="grove"
      label={ASHRAMS.saiGeetha.name}
      length={3.4}
      tone={MASTER_TONES.paper}
      edges="none"
      seams={{ top: MASTER_TONES.paper, bottom: MASTER_TONES.close }}
      Scene={GroveScene}
      fallback={<div className="h-full bg-[linear-gradient(to_bottom,#f3ecdd,#dfd2b4_45%,#5d6f45)]" />}
    >
      <Overlay />
    </Stage>
  );
}
