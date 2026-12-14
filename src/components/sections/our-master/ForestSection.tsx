"use client";

import { useRef } from "react";
import { useBeats } from "@/animations/scroll/useBeats";
import { Stage } from "@/components/layout/Stage";
import { LitText } from "@/components/ui/LitText";
import { FOREST, MASTER_TONES, type SuppliedPhotos } from "@/constants/ourMaster";
import { forestProgress } from "@/three/journey/story";
import { ForestScene } from "@/three/scenes/ForestScene";
import { Passage } from "./Passage";
import { Photo } from "./Photo";

const BIG = "font-display text-[clamp(1.3rem,1rem+1.25vw,2.15rem)] leading-[1.42] tracking-[-0.005em] text-ivory";
const PLACES = [["idukki", "Idukki"], ["anamudi", "Anamudi"], ["pamba", "Pamba"]] as const;

function Walk({ photos }: { photos: SuppliedPhotos }) {
  const ref = useRef<HTMLDivElement>(null);
  useBeats(ref, forestProgress);
  const places = PLACES.filter(([slot]) => photos[slot]);
  return (
    <div ref={ref} className="pt-[30svh]">
      {FOREST.map((line, i) => (
        <Passage key={line} side="center" className="max-w-[44rem]">
          <LitText className={BIG}>{line}</LitText>
          {i === 2 && places.length > 0 && (
            <ul className="grid grid-cols-3 gap-3 pt-6 md:gap-6">
              {places.map(([slot, name], n) => (
                <li key={slot} className={n === 1 ? "md:translate-y-10" : undefined}>
                  <Photo slot={slot} photos={photos} className="aspect-[4/5] w-full" sizes="(min-width: 768px) 15rem, 30vw" />
                  <p className="mt-3 font-label text-xs tracking-[0.2em] text-ivory/80">{name}</p>
                </li>
              ))}
            </ul>
          )}
        </Passage>
      ))}
      <div className="h-[70svh]" />
    </div>
  );
}

export function ForestSection({ photos }: { photos: SuppliedPhotos }) {
  return (
    <Stage
      id="forest"
      label="The forests of Kerala"
      flow
      progress={forestProgress}
      tone={MASTER_TONES.forest}
      toneEarly
      edges="none"
      seams={{ top: MASTER_TONES.forest, bottom: MASTER_TONES.paper }}
      Scene={ForestScene}
      fallback={<div className="h-full bg-[linear-gradient(to_bottom,#0b1517,#16292a_70%,#2b352a)]" />}
    >
      <Walk photos={photos} />
    </Stage>
  );
}
