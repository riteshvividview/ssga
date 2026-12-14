"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/animations/gsap";
import { cn } from "@/lib/cn";

/**
 * Three line drawings for the sections that have no photograph. One per section, each about
 * its text. `[data-line]` paths draw themselves, `[data-late]` parts follow one by one.
 * Parts that must hide what is behind them are filled with `currentColor`, which
 * BackgroundFlow keeps equal to the page colour (`data-page-fill`).
 */
function Drawing({ viewBox, tone, className, children }: { viewBox: string; tone: string; className?: string; children: React.ReactNode }) {
  const ref = useRef<SVGSVGElement>(null);
  useGSAP(
    () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap
        .timeline({ scrollTrigger: { trigger: ref.current, start: "top 78%", once: true } })
        .fromTo("[data-line]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.5, ease: "power2.inOut", stagger: { amount: 1.1 } }, 0)
        .fromTo("[data-late]", { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: "power2.out", stagger: { amount: 1.2 } }, 1.2);
    },
    { scope: ref },
  );
  return (
    <svg ref={ref} aria-hidden data-page-fill viewBox={viewBox} fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ color: tone }} className={cn("pointer-events-none", className)}>
      {children}
    </svg>
  );
}

const f = (n: number) => n.toFixed(1);
const L = ({ d, w = 1.5, fill, o }: { d: string; w?: number; fill?: string; o?: number }) => <path data-line d={d} pathLength={1} strokeDasharray="1 1" strokeWidth={w} fill={fill} opacity={o} />;

/** A pointed petal from (x, y), `deg` from upright, with a centre vein. */
function petal(x: number, y: number, deg: number, len: number, w: number) {
  const a = (deg * Math.PI) / 180;
  const p = (along: number, side: number) => `${f(x + along * Math.sin(a) + side * Math.cos(a))} ${f(y - along * Math.cos(a) + side * Math.sin(a))}`;
  return {
    edge: `M${p(0, 0)}C${p(len * 0.22, w)} ${p(len * 0.72, w * 0.95)} ${p(len, 0)}C${p(len * 0.72, -w * 0.95)} ${p(len * 0.22, -w)} ${p(0, 0)}Z`,
    vein: `M${p(len * 0.2, 0)}L${p(len * 0.74, 0)}`,
  };
}
const OPEN = [[0, 190, 44], [-21, 186, 43], [21, 186, 43], [-42, 180, 41], [42, 180, 41], [-63, 172, 37], [63, 172, 37], [-11, 158, 42], [11, 158, 42], [-32, 156, 40], [32, 156, 40], [-53, 150, 36], [53, 150, 36], [-77, 150, 28], [77, 150, 28], [0, 122, 40], [-24, 118, 36], [24, 118, 36]] as const;
const BUD = [[-13, 92, 22], [13, 92, 22], [0, 98, 25], [-22, 58, 15], [22, 58, 15]] as const;

/** The Guru and the daughter: an open lotus and a bud from the same root. */
export function TwoLotuses({ tone, className }: { tone: string; className?: string }) {
  const flower = (list: readonly (readonly [number, number, number])[], x: number, y: number, tilt: number) =>
    list.map(([deg, len, w]) => {
      const p = petal(x, y, deg + tilt, len, w);
      return (
        <g key={deg + "-" + len}>
          <L d={p.edge} fill="currentColor" />
          <L d={p.vein} w={0.9} o={0.5} />
        </g>
      );
    });
  return (
    <Drawing viewBox="0 0 620 500" tone={tone} className={className}>
      <g stroke="#9a1a22">
        <L d="M246 232C250 320 300 372 322 446" w={1.8} />
        <L d="M470 226C468 316 372 360 330 446" w={1.8} />
        {flower(OPEN, 246, 236, -3)}
        {flower(BUD, 470, 230, 9)}
      </g>
      <g stroke="#c98a2b">
        {/* the still water they share */}
        <L d="M120 446C200 434 260 456 326 446S470 436 540 447" />
        <L d="M186 464C240 456 290 472 338 464S430 456 470 464" o={0.75} />
        <L d="M258 481C290 476 316 486 344 481S384 477 402 481" o={0.5} />
      </g>
    </Drawing>
  );
}

/** A standing temple lamp with one flame for each of the seven virtues. */
export function SevenFlames({ tone, className }: { tone: string; className?: string }) {
  const flames = [-90, -60, -30, 0, 30, 60, 90].map((deg) => {
    const a = (deg * Math.PI) / 180;
    return { x: 260 + 186 * Math.sin(a), y: 262 + 34 * Math.cos(a), s: 0.82 + 0.26 * Math.cos(a) };
  });
  return (
    <Drawing viewBox="0 0 520 720" tone={tone} className={className}>
      <g stroke="#e9a94f">
        {/* finial */}
        <L d="M260 70C246 92 244 106 260 120C276 106 274 92 260 70Z" />
        <L d="M244 128H276M240 138C248 146 272 146 280 138M248 146C252 170 252 190 250 214M272 146C268 170 268 190 270 214" />
        {/* the oil dish */}
        <L d="M64 252C64 232 152 216 260 216S456 232 456 252S368 290 260 290S64 272 64 252Z" w={1.8} fill="currentColor" />
        <L d="M92 252C92 238 168 227 260 227S428 238 428 252S352 278 260 278S92 266 92 252Z" w={1} o={0.6} />
        <L d="M66 260C92 318 176 340 260 340S428 318 454 260" w={1.8} />
        <L d="M112 300C160 320 210 326 260 326S360 320 408 300" w={1} o={0.6} />
        {/* stem */}
        <L d="M232 340C232 356 222 362 222 374C222 390 244 392 246 408C250 450 250 486 244 520M288 340C288 356 298 362 298 374C298 390 276 392 274 408C270 450 270 486 276 520" />
        <L d="M226 366H294M226 384H294M246 410H274M247 456C254 462 266 462 273 456M247 466C254 472 266 472 273 466" w={1} o={0.7} />
        <L d="M244 520C232 526 226 536 232 546H288C294 536 288 526 276 520Z" />
        {/* foot */}
        <L d="M232 546C226 580 176 596 148 622H372C344 596 294 580 288 546" w={1.8} />
        <L d="M148 622C136 628 132 640 136 650H384C388 640 384 628 372 622" w={1.8} />
        <L d="M196 596C232 608 288 608 324 596M172 610C226 624 294 624 348 610" w={1} o={0.6} />
      </g>
      {flames.map(({ x, y, s }) => (
        <g key={x} transform={`translate(${f(x)} ${f(y)}) scale(${s.toFixed(2)})`}>
          <g data-late style={{ transformOrigin: "0px 0px" }}>
            <circle cy="-34" r="58" fill="url(#flame-glow)" />
            <path d="M0 2C-20 -12 -16 -34 0 -66C16 -34 20 -12 0 2Z" stroke="#ffd27a" strokeWidth="1.6" fill="#ffb545" fillOpacity="0.28" />
            <path d="M0 -4C-8 -12 -7 -22 0 -36C7 -22 8 -12 0 -4Z" fill="#ffe3a6" />
          </g>
        </g>
      ))}
      <defs>
        <radialGradient id="flame-glow">
          <stop stopColor="#ffa83c" stopOpacity="0.34" />
          <stop offset="1" stopColor="#ffa83c" stopOpacity="0" />
        </radialGradient>
      </defs>
    </Drawing>
  );
}

/** The tree is grown once, always the same way. */
const TREE = (() => {
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const wood: { d: string; w: number }[] = [];
  const leaves: { x: number; y: number; r: number; s: number }[] = [];
  const grow = (x: number, y: number, a: number, len: number, depth: number) => {
    const bend = a + (rnd() - 0.5) * 0.5;
    const [mx, my] = [x + Math.sin(bend) * len * 0.5, y - Math.cos(bend) * len * 0.5];
    const [ex, ey] = [x + Math.sin(a) * len, y - Math.cos(a) * len];
    wood.push({ d: `M${f(x)} ${f(y)}Q${f(mx)} ${f(my)} ${f(ex)} ${f(ey)}`, w: 0.9 + (6 - depth) * 0.42 });
    if (depth >= 3) leaves.push({ x: ex, y: ey, r: (a * 180) / Math.PI + (rnd() - 0.5) * 60, s: 0.8 + rnd() * 0.45 });
    if (depth === 6) return;
    const n = depth < 2 ? 3 : 2;
    for (let i = 0; i < n; i++) {
      const spread = n === 3 ? (i - 1) * 0.62 : i ? 0.42 : -0.42;
      grow(ex, ey, a * 0.9 + spread + (rnd() - 0.5) * 0.22, len * (0.74 + rnd() * 0.12), depth + 1);
    }
  };
  grow(400, 640, 0.02, 128, 1);
  return { wood, leaves };
})();

/** The Curing Tree. */
export function CuringTree({ tone, className }: { tone: string; className?: string }) {
  return (
    <Drawing viewBox="60 60 680 680" tone={tone} className={className}>
      <g stroke="#2f6b54">
        <L d="M400 640C400 690 388 722 330 738M400 640C400 690 414 722 470 738M400 640C401 680 398 712 384 738M400 660C402 694 410 718 424 738" w={2.2} />
        {TREE.wood.map((b) => (
          <L key={b.d} d={b.d} w={b.w} />
        ))}
        {TREE.leaves.map((l, i) => (
          <g key={i} transform={`translate(${f(l.x)} ${f(l.y)}) rotate(${f(l.r)}) scale(${l.s.toFixed(2)})`}>
            <path data-late d="M0 0C-9 -8 -8 -20 0 -30C8 -20 9 -8 0 0ZM0 0V-21" strokeWidth="1.1" style={{ transformOrigin: "0px 0px" }} />
          </g>
        ))}
      </g>
    </Drawing>
  );
}
