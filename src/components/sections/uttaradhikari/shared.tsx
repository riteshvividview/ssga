"use client";

import Image from "next/image";
import { UTTARA_SLOTS, type UttaraPhotos, type UttaraSlot } from "@/constants/uttaradhikari";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { cn } from "@/lib/cn";
import type { FormationName } from "@/three/petals/formations";

export const IMG = "/images/uttaradhikari/";
export const GUTTER = "px-[var(--space-gutter)]";
export const BIG = "font-display leading-[1.16]! tracking-[-0.02em] text-balance";
export const BIG_SIZE = "text-[clamp(1.7rem,1.1rem+2.5vw,3.6rem)]";
export const READ = "text-[clamp(1.06rem,0.98rem+0.4vw,1.32rem)] leading-[1.62] text-pretty";

/** A cue for the petals: as it rises into view they fly into this formation (PetalScene). */
export const Cue = ({ to, on, span, className }: { to: FormationName; on?: string; span?: number; className?: string }) => (
  <i aria-hidden data-petals={to} data-petals-on={on} data-petals-span={span} className={cn("pointer-events-none absolute block", className)} />
);

/** Width of each still in widths of its anchor, and its size in px. */
const STILL = { arch: [5.2, 1560, 840], bloom: [1.6, 900, 900], mandala: [1.6, 900, 900], sunflower: [1.4, 900, 900] } as const;

/** Without WebGL: the same flower shape as a still picture, rendered from the same petals. */
export function StillFlower({ name }: { name: keyof typeof STILL }) {
  const webgl = useWebGLSupport();
  if (webgl !== null) return null;
  const [span, w, h] = STILL[name];
  return <Image src={`${IMG}still-${name}.webp`} alt="" width={w} height={h} unoptimized className="absolute top-1/2 left-1/2 z-10 max-w-none -translate-x-1/2 -translate-y-1/2" style={{ width: `${span * 100}%` }} />;
}

/** A picture that is only there once its file has been supplied. */
export const Slot = ({ slot, photos, className, sizes }: { slot: UttaraSlot; photos: UttaraPhotos; className?: string; sizes: string }) =>
  photos[slot] ? (
    <div className={cn("relative overflow-hidden", className)}>
      <Image src={IMG + UTTARA_SLOTS[slot].file} alt={UTTARA_SLOTS[slot].alt} fill sizes={sizes} className="object-cover" />
    </div>
  ) : null;
