"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/animations/gsap";
import { cn } from "@/lib/cn";

/**
 * Fine line drawings for the Our Master page, drawn stroke by stroke as the reader scrolls:
 *  - padma:   lotus rings and spreading sound, behind the conch
 *  - lotus:   an open lotus with rays, over a title
 *  - kolam:   looped threshold drawing around its dots
 *  - bodhi:   a wheel of peepal leaves
 */
export type SacredVariant = "padma" | "lotus" | "kolam" | "bodhi";

type Stroke = { d: string; w?: number; o?: number };
type Dot = [x: number, y: number, r: number];
type Art = { strokes: Stroke[]; dots: Dot[] };

const TAU = Math.PI * 2;
const f = (n: number) => n.toFixed(1);
const at = (r: number, a: number) => `${f(Math.sin(a) * r)} ${f(-Math.cos(a) * r)}`;
const times = <T,>(n: number, make: (i: number) => T) => Array.from({ length: n }, (_, i) => make(i));
const ring = (r: number): string => `M0 ${f(-r)}A${r} ${r} 0 1 1 -0.1 ${f(-r)}`;

/** A lotus petal from radius r0 to r1 with a drawn-in tip; w is its half width as an angle. */
const petal = (r0: number, r1: number, a: number, w: number) => {
  const m = r0 + (r1 - r0) * 0.5;
  const n = r0 + (r1 - r0) * 0.86;
  return `M${at(r0, a - w * 0.55)}C${at(m, a - w * 1.25)} ${at(n, a - w * 0.5)} ${at(r1, a)}C${at(n, a + w * 0.5)} ${at(m, a + w * 1.25)} ${at(r0, a + w * 0.55)}`;
};

/** Closed wave around a circle; two of them in opposite phase make a kolam braid. */
const braid = (r: number, amp: number, n: number, phase: number) =>
  `${times(n * 14, (i) => {
    const a = (i / (n * 14)) * TAU;
    return `${i ? "L" : "M"}${at(r + amp * Math.cos(a * n + phase), a)}`;
  }).join("")}Z`;

/** Peepal leaf: broad heart with a long drawn-out tip, pointing outward. */
const bodhiLeaf = (r: number, size: number, a: number) => {
  const p = (x: number, y: number) => {
    const px = x * size;
    const py = -(r + y * size);
    return `${f(px * Math.cos(a) - py * Math.sin(a))} ${f(px * Math.sin(a) + py * Math.cos(a))}`;
  };
  return [
    `M${p(0, 0)}C${p(-0.14, -0.1)} ${p(-0.42, -0.02)} ${p(-0.4, 0.24)}C${p(-0.38, 0.5)} ${p(-0.1, 0.62)} ${p(0, 1)}C${p(0.1, 0.62)} ${p(0.38, 0.5)} ${p(0.4, 0.24)}C${p(0.42, -0.02)} ${p(0.14, -0.1)} ${p(0, 0)}`,
    `M${p(0, -0.22)}L${p(0, 0.86)}`,
    ...[0.1, 0.24, 0.38].map((y) => `M${p(-0.3 + y * 0.35, y + 0.17)}Q${p(-0.1, y + 0.06)} ${p(0, y)}Q${p(0.1, y + 0.06)} ${p(0.3 - y * 0.35, y + 0.17)}`),
  ];
};

const ART: Record<SacredVariant, () => Art> = {
  padma: () => ({
    strokes: [
      { d: ring(62), o: 0.7 },
      { d: ring(66), w: 0.5, o: 0.4 },
      ...times(8, (i) => ({ d: petal(66, 116, (i / 8) * TAU, 0.36), w: 0.9, o: 0.85 })),
      ...times(8, (i) => ({ d: petal(74, 100, (i / 8) * TAU, 0.2), w: 0.5, o: 0.5 })),
      ...times(16, (i) => ({ d: petal(112, 152, ((i + 0.5) / 16) * TAU, 0.18), w: 0.8, o: 0.7 })),
      { d: ring(156), w: 0.5, o: 0.5 },
      ...times(32, (i) => ({ d: petal(160, 180, (i / 32) * TAU, 0.085), w: 0.6, o: 0.5 })),
      { d: ring(184), w: 0.5, o: 0.35 },
    ],
    dots: times(32, (i) => [Math.sin(((i + 0.5) / 32) * TAU) * 190, -Math.cos(((i + 0.5) / 32) * TAU) * 190, 1.1]),
  }),
  lotus: () => {
    const up = (a: number, len: number, w: number) => {
      const s = Math.sin(a);
      const c = Math.cos(a);
      const p = (x: number, y: number) => `${f(x * c + y * s)} ${f(60 + x * s - y * c)}`;
      return `M${p(0, 0)}C${p(-w, len * 0.3)} ${p(-w * 0.8, len * 0.75)} ${p(0, len)}C${p(w * 0.8, len * 0.75)} ${p(w, len * 0.3)} ${p(0, 0)}`;
    };
    return {
      strokes: [
        { d: up(0, 112, 34), w: 1.1 },
        ...[0.42, 0.84, 1.2].flatMap((a, i) => [-1, 1].map((s) => ({ d: up(a * s, 112 - i * 5, 32 - i * 4), w: 1, o: 0.9 - i * 0.12 }))),
        ...[0.21, 0.63, 1.02].flatMap((a) => [-1, 1].map((s) => ({ d: up(a * s, 88, 20), w: 0.6, o: 0.45 }))),
        { d: "M-120 74C-70 92 70 92 120 74", w: 0.8, o: 0.6 },
        { d: "M-74 92C-40 102 40 102 74 92", w: 0.6, o: 0.4 },
        ...times(13, (i) => {
          const a = ((i - 6) / 6) * 1.25;
          return { d: `M${f(Math.sin(a) * 128)} ${f(60 - Math.cos(a) * 128)}L${f(Math.sin(a) * (i % 2 ? 144 : 160))} ${f(60 - Math.cos(a) * (i % 2 ? 144 : 160))}`, w: 0.7, o: 0.5 };
        }),
      ],
      dots: times(7, (i) => [Math.sin(((i - 3) / 3) * 1.25) * 170, 60 - Math.cos(((i - 3) / 3) * 1.25) * 170, 1.6]),
    };
  },
  kolam: () => ({
    strokes: [
      ...times(4, (i) => ({ d: petal(4, 46, (i / 4) * TAU, 0.95), w: 1 })),
      ...[0, Math.PI].map((p) => ({ d: braid(70, 17, 8, p), w: 1 })),
      ...[0, Math.PI].map((p) => ({ d: braid(116, 18, 16, p), w: 1, o: 0.85 })),
      ...[0, Math.PI].map((p) => ({ d: braid(158, 14, 24, p), w: 0.8, o: 0.65 })),
      ...times(24, (i) => ({ d: petal(176, 194, (i / 24) * TAU, 0.09), w: 0.7, o: 0.5 })),
    ],
    dots: [
      ...times(16, (i): Dot => [Math.sin((i / 16) * TAU) * 70, -Math.cos((i / 16) * TAU) * 70, 1.9]),
      ...times(32, (i): Dot => [Math.sin((i / 32) * TAU) * 116, -Math.cos((i / 32) * TAU) * 116, 1.6]),
      ...times(48, (i): Dot => [Math.sin((i / 48) * TAU) * 158, -Math.cos((i / 48) * TAU) * 158, 1.1]),
    ],
  }),
  bodhi: () => ({
    strokes: [{ d: ring(34) }, { d: ring(38), w: 0.5, o: 0.5 }, ...times(12, (i) => ({ d: petal(8, 32, (i / 12) * TAU, 0.24), w: 0.6 })),
      ...times(8, (i) => bodhiLeaf(56, 56, (i / 8) * TAU).map((d, n) => ({ d, w: n ? 0.5 : 0.9, o: n ? 0.6 : 1 }))).flat(),
      { d: ring(122), w: 0.5, o: 0.6 },
      ...times(16, (i) => bodhiLeaf(138, 48, (i / 16) * TAU).map((d, n) => ({ d, w: n ? 0.4 : 0.8, o: n ? 0.45 : 0.8 }))).flat(),
    ],
    dots: times(16, (i): Dot => [Math.sin(((i + 0.5) / 16) * TAU) * 130, -Math.cos(((i + 0.5) / 16) * TAU) * 130, 1.4]),
  }),
};

type Props = {
  variant: SacredVariant;
  className?: string;
  /** Draw between these fractions of the enclosing pinned section, instead of on entering the screen */
  chapter?: [from: number, to: number];
};

export function SacredDrawing({ variant, className, chapter }: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const { strokes, dots } = ART[variant]();
  useGSAP(
    () => {
      const el = ref.current!;
      const [from, to] = chapter ?? [0, 1];
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: chapter
          ? { trigger: el.closest("section"), start: "top top", end: "bottom bottom", scrub: 0.9 }
          : { trigger: el, start: "top 92%", end: "center 48%", scrub: 0.9 },
      });
      const span = to - from;
      tl.fromTo(el.querySelectorAll("path"), { strokeDashoffset: 1, autoAlpha: 0 }, { strokeDashoffset: 0, autoAlpha: 1, duration: span * 0.45, stagger: { amount: span * 0.55 } }, from)
        .fromTo(el.querySelectorAll("circle"), { autoAlpha: 0 }, { autoAlpha: 1, duration: span * 0.2, stagger: { amount: span * 0.4 } }, from + span * 0.4)
        .set({}, {}, 1);
    },
    { scope: ref },
  );
  return (
    <svg ref={ref} viewBox={variant === "lotus" ? "-180 -120 360 230" : "-200 -200 400 400"} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className={cn("pointer-events-none", variant !== "lotus" && "motif-turn", className)} aria-hidden>
      {strokes.map(({ d, w = 0.8, o = 1 }) => (
        <path key={d} d={d} pathLength={1} strokeWidth={w} strokeOpacity={o} style={{ strokeDasharray: 1 }} />
      ))}
      <g fill="currentColor" stroke="none">
        {dots.map(([x, y, r], i) => (
          <circle key={i} cx={f(x)} cy={f(y)} r={r} />
        ))}
      </g>
    </svg>
  );
}
