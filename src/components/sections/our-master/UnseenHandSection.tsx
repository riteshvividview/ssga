"use client";

import { useRef } from "react";
import Image from "next/image";
import { useBeats } from "@/animations/scroll/useBeats";
import { Stage } from "@/components/layout/Stage";
import { LitText } from "@/components/ui/LitText";
import { SacredDrawing } from "@/components/ui/svg/SacredDrawing";
import { MASTER_TONES, UNSEEN_HAND, type SuppliedPhotos } from "@/constants/ourMaster";
import { storyProgress } from "@/three/journey/story";
import { TreeScene } from "@/three/scenes/TreeScene";
import { Passage, PASSAGE_TEXT } from "./Passage";
import { Photo } from "./Photo";

const Text = ({ lines }: { lines: readonly string[] }) =>
  lines.map((l) => (
    <LitText key={l} className={PASSAGE_TEXT}>
      {l}
    </LitText>
  ));

/** Seven beats, matched by TreeScene's camera and light (journey/story.ts). */
function Story({ photos }: { photos: SuppliedPhotos }) {
  const ref = useRef<HTMLDivElement>(null);
  useBeats(ref, storyProgress);
  return (
    <div ref={ref}>
      <div data-beat className="flex min-h-[92svh] flex-col items-center justify-center text-center">
        <SacredDrawing variant="lotus" className="mb-8 w-[min(24rem,70vw)] text-gold-soft opacity-75" />
        <h2 className="text-[clamp(2.4rem,1.5rem+3.6vw,5rem)] leading-none tracking-[-0.02em] text-ivory">The Unseen Hand</h2>
      </div>
      <Passage side="left">
        <Text lines={UNSEEN_HAND.childhood} />
        <Photo slot="sky" photos={photos} className="aspect-[4/5] w-[min(16rem,60vw)]" sizes="16rem" />
      </Passage>
      <Passage side="right">
        <Text lines={UNSEEN_HAND.following} />
      </Passage>
      <Passage side="left">
        <Text lines={UNSEEN_HAND.tree} />
      </Passage>
      <Passage side="left" wide>
        <div className="grid items-center gap-10 lg:mr-[10vw] lg:grid-cols-12">
          <div className="max-w-[33rem] space-y-7 lg:col-span-5">
            <Text lines={UNSEEN_HAND.test} />
          </div>
          <figure className="lg:col-span-7">
            <Image
              src="/images/our-master/unseen-hand-painting.jpg"
              alt="Painting: the Maha Yogi seated against the fruiting tree, the young Sai Kumar before him with folded hands"
              width={1800}
              height={1328}
              sizes="(min-width: 1024px) 50vw, 92vw"
              className="h-auto w-full border-[10px] border-[#efe6d3] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)]"
            />
          </figure>
        </div>
      </Passage>
      <Passage side="right">
        <Text lines={UNSEEN_HAND.touch} />
      </Passage>
      <Passage side="left">
        <Text lines={UNSEEN_HAND.grace} />
      </Passage>
      <div className="h-[60svh]" />
    </div>
  );
}

export function UnseenHandSection({ photos }: { photos: SuppliedPhotos }) {
  return (
    <Stage
      id="unseen-hand"
      label="The Unseen Hand"
      flow
      navShade
      progress={storyProgress}
      tone={MASTER_TONES.shade}
      edges="none"
      seams={{ top: photos.bharat ? undefined : MASTER_TONES.shade, bottom: MASTER_TONES.forest }}
      Scene={TreeScene}
      fallback={<div className="h-full bg-[linear-gradient(to_bottom,#070c14,#1b2832_60%,#4a3a28)]" />}
    >
      <Story photos={photos} />
    </Stage>
  );
}
