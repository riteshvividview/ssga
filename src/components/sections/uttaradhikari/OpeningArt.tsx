import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const DIR = "/images/uttaradhikari/";
const GOLD = "#b98a2c";

/** An arch from x0 to x1: half circle on top, straight down to y. */
const arch = (x0: number, x1: number, top: number, y: number) => {
  const r = (x1 - x0) / 2;
  return `M${x0} ${y}V${top + r}A${r} ${r} 0 0 1 ${x1} ${top + r}V${y}`;
};

/** Temple finial (kalasha) standing on (0, 0). */
const Kalasha = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-15 0h30M-11-4h22M-8-4c-9-5-12-17-4-24h24c8 7 5 19-4 24M-14-28h28M-7-28c1-6 3-8 7-10 4 2 6 4 7 10M0-38c-5-6-4-11 0-18 4 7 5 12 0 18z" />
  </g>
);

/** Hanging oil lamp on a chain from the top edge. */
const HangingLamp = ({ x, drop }: { x: number; drop: number }) => (
  <g transform={`translate(${x} 0)`}>
    <path d={`M0 0V${drop}`} strokeDasharray="5 3" />
    <g transform={`translate(0 ${drop})`}>
      <path d="M0 0l-25 33M0 0l25 33M-31 33h62c-2 12-13 19-31 19s-29-7-31-19zM-7 52h14M0 52v8" />
      <circle cy="63" r="3" />
      <path d="M0 32c-6-6-5-12 0-19 5 7 6 13 0 19z" fill="#f0a63a" fillOpacity="0.75" stroke="#d98518" />
    </g>
  </g>
);

const PHOTOS = [
  // left, top, width, height in the 720 x 600 drawing
  { box: [30, 262, 165, 270], src: "shower-first.jpg", alt: "Flower petals are showered over Ma Srikeerthi", at: "object-[55%_50%]" },
  { box: [225, 92, 270, 440], src: "havan.jpg", alt: "Ma Srikeerthi makes an offering into the homa fire", at: "object-[62%_0%]" },
  { box: [525, 262, 165, 270], src: "offering.jpg", alt: "Ma Srikeerthi and Sadguruji make offerings into the fire", at: "object-[88%_0%]" },
] as const;

/** A small temple front drawn in gold line, her photographs standing in its three arches. */
export function TempleFront({ className }: { className?: string }) {
  return (
    <div className={cn("relative aspect-[720/600]", className)}>
      {PHOTOS.map(({ box: [x, y, w, h], src, alt, at }) => (
        <div key={src} className="absolute overflow-hidden rounded-t-full" style={{ left: `${x / 7.2}%`, top: `${y / 6}%`, width: `${w / 7.2}%`, height: `${h / 6}%` }}>
          <Image src={DIR + src} alt={alt} fill priority sizes={w > 200 ? "(min-width: 768px) 20rem, 40vw" : "(min-width: 768px) 24rem, 60vw"} className={cn("object-cover", at)} />
        </div>
      ))}
      <svg viewBox="0 0 720 600" aria-hidden className="absolute inset-0 size-full" fill="none" stroke={GOLD} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        {/* light standing round the middle arch */}
        {Array.from({ length: 37 }, (_, i) => {
          const deg = 180 + i * 5;
          if (Math.abs(deg - 270) < 12) return null;
          const a = (deg * Math.PI) / 180;
          const at = (r: number) => `${(360 + Math.cos(a) * r).toFixed(1)} ${(227 + Math.sin(a) * r).toFixed(1)}`;
          const long = i % 2 === 0;
          const [cx, cy] = at(206).split(" ");
          return (
            <g key={deg} strokeOpacity="0.75">
              <path d={`M${at(164)}L${at(long ? 197 : 182)}`} />
              {long && <circle cx={cx} cy={cy} r="1.9" fill={GOLD} stroke="none" />}
            </g>
          );
        })}
        <path d={arch(215, 505, 82, 540)} />
        <path d={arch(208, 512, 75, 540)} strokeOpacity="0.55" />
        <path d={arch(20, 205, 252, 540)} />
        <path d={arch(515, 700, 252, 540)} />
        <path d={arch(13, 208, 245, 540)} strokeOpacity="0.55" />
        <path d={arch(512, 707, 245, 540)} strokeOpacity="0.55" />
        <Kalasha x={360} y={72} s={1.12} />
        <Kalasha x={110} y={243} s={0.62} />
        <Kalasha x={610} y={243} s={0.62} />
        <HangingLamp x={66} drop={84} />
        <HangingLamp x={654} drop={84} />
        {/* plinth and steps */}
        <path d="M4 540h712v14H4zM18 554v10M702 554v10M0 564h720v16H0z" />
        <path d="M24 572h672" strokeDasharray="1 9" strokeWidth="2.4" />
        <path d="M278 580v10h164v-10M262 590v9h196v-9z" />
      </svg>
    </div>
  );
}

const Icon = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 64 64" aria-hidden className="size-11 shrink-0 md:size-12" fill="none" stroke={GOLD} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

/** What the Ashram's text calls her (VOICE, CURING), each with a small drawing. */
const GIFTS: readonly [string, ReactNode][] = [
  [
    "a melodious singer",
    // tanpura
    <g key="i" transform="rotate(38 32 32)">
      <path d="M32 61c-9 0-14-6-14-13 0-8 8-10 10.500-17h7c2.500 7 10.500 9 10.500 17 0 7-5 13-14 13z" />
      <path d="M28.500 31V5c0-2 7-2 7 0v26M30.800 8v42M33.200 8v42M26 50h12" />
      <path d="M28.500 9h-5M28.500 14h-5M35.500 9h5M35.500 14h5M24 40c5 2 11 2 16 0" />
    </g>,
  ],
  [
    "versatile writer",
    // palm-leaf manuscript and stylus
    <g key="i">
      <path d="M6 24l46-7 2 9-46 7zM7 35l46-7 2 9-46 7zM8 46l46-7 2 9-46 7z" />
      <path d="M14 27l30-4.600M15 38l30-4.600M16 49l30-4.600" strokeDasharray="5 3" />
      <path d="M60 6L43 21l-3 6 6-3L62 8z" fill="#fff9ee" />
    </g>,
  ],
  [
    "an eloquent speaker",
    // microphone and voice
    <g key="i">
      <path d="M32 8a9 9 0 0 1 9 9v12a9 9 0 0 1-18 0V17a9 9 0 0 1 9-9zM23 19h18M23 25h18" />
      <path d="M17 28c0 9 6 15 15 15s15-6 15-15M32 43v13M22 56h20M11 16c-4 6-4 13 0 19M53 16c4 6 4 13 0 19" />
    </g>,
  ],
  [
    "an Ayurvedic doctor",
    // mortar, pestle and healing leaves
    <g key="i">
      <path d="M11 33h42c0 10-5 16-13 19v5H24v-5c-8-3-13-9-13-19zM20 57h24M15 40c10 3 24 3 34 0" />
      <path d="M36 33L48 9c1.500-3 6.500-.5 5 2.500L42 33" />
      <path d="M25 33c-1-8-6-12-14-13 0 8 5 13 14 13zM25 33c-2-10 0-17 7-22 4 8 2 16-7 22zM25 33c-3-4-6-7-9-9M25 33c1-6 3-11 6-16" />
    </g>,
  ],
];

export function Gifts({ className }: { className?: string }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-x-6 gap-y-2", className)}>
      {GIFTS.map(([words, drawing]) => (
        <li key={words} className="flex items-center gap-3.5 leading-snug max-sm:flex-col max-sm:items-start max-sm:gap-2">
          <Icon>{drawing}</Icon>
          {words}
        </li>
      ))}
    </ul>
  );
}
