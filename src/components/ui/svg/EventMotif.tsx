import type { Motif } from "@/constants/events";

/**
 * Large gold line drawings that bloom around the diya for the selected gathering.
 * Every stroke has data-draw (pathLength 1) so it can be drawn in with GSAP.
 * The centre (300,300) is left empty for the lamp.
 */
const C = 300;
const pt = (r: number, a: number) => `${(C + Math.cos(a) * r).toFixed(1)} ${(C + Math.sin(a) * r).toFixed(1)}`;
const circleAt = (x: number, y: number, r: number) =>
  `M${(x - r).toFixed(1)} ${y.toFixed(1)} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;
const circle = (r: number) => `M${C - r} ${C} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;
function petal(r0: number, r1: number, a: number, w: number) {
  return `M${pt(r0, a)} Q${pt((r0 + r1) / 2, a - w)} ${pt(r1, a)} Q${pt((r0 + r1) / 2, a + w)} ${pt(r0, a)}`;
}
const ring = (n: number, f: (i: number, a: number) => string, off = 0) =>
  Array.from({ length: n }, (_, i) => f(i, (i / n) * Math.PI * 2 + off));

function paths(m: Motif): string[] {
  switch (m) {
    case "ripples": // satsang: voices travelling outward, joined in a circle
      return [
        ...[120, 160, 200, 240, 280].map(circle),
        ...ring(24, (_, a) => `M${pt(124, a)} L${pt(150, a)}`),
        ...ring(8, (_, a) => `M${pt(205, a - 0.12)} Q${pt(222, a)} ${pt(205, a + 0.12)}`, Math.PI / 8),
      ];
    case "coconut": // SDNY: a coconut breaking open, rays of release
      return [
        `M${C - 150} ${C + 10} Q${C} ${C + 230} ${C + 150} ${C + 10}`,
        `M${C - 150} ${C + 10} L${C - 110} ${C - 10} L${C - 70} ${C + 15} L${C - 30} ${C - 12} L${C + 10} ${C + 14} L${C + 50} ${C - 10} L${C + 90} ${C + 16} L${C + 150} ${C + 10}`,
        `M${C - 130} ${C - 40} Q${C - 60} ${C - 140} ${C - 10} ${C - 120}`,
        `M${C + 130} ${C - 40} Q${C + 60} ${C - 150} ${C + 20} ${C - 125}`,
        ...ring(16, (_, a) => `M${pt(215, a)} L${pt(i16(a), a)}`, -Math.PI / 2),
        circle(270),
      ];
    case "lotus9": // Navaratri: nine petals for nine nights, nine lamps
      return [
        ...ring(9, (_, a) => petal(110, 245, a, 0.3), -Math.PI / 2),
        ...ring(9, (_, a) => petal(120, 200, a, 0.18), -Math.PI / 2 + Math.PI / 9),
        circle(105),
        circle(262),
        ...ring(9, (_, a) => circleAt(C + Math.cos(a) * 282, C + Math.sin(a) * 282, 7), -Math.PI / 2),
      ];
    case "waves": // Dhwani: sound becoming music
      return [
        ...[0, 1, 2, 3, 4].map((k) => {
          const y = C - 160 + k * 80;
          const amp = 26 - Math.abs(k - 2) * 6;
          return `M40 ${y} C120 ${y - amp} 180 ${y + amp} 260 ${y} S400 ${y - amp} 560 ${y}`;
        }),
        circle(140),
      ];
    case "pot": // Chetna: a clay pot, steam rising as prayer
      return [
        `M${C - 120} ${C + 40} Q${C - 150} ${C + 200} ${C} ${C + 210} Q${C + 150} ${C + 200} ${C + 120} ${C + 40}`,
        `M${C - 120} ${C + 40} Q${C} ${C + 70} ${C + 120} ${C + 40}`,
        `M${C - 135} ${C + 30} Q${C} ${C + 62} ${C + 135} ${C + 30}`,
        `M${C - 100} ${C + 120} Q${C} ${C + 140} ${C + 100} ${C + 120}`,
        `M${C - 60} ${C - 30} C${C - 100} ${C - 100} ${C - 20} ${C - 140} ${C - 60} ${C - 230}`,
        `M${C + 60} ${C - 30} C${C + 20} ${C - 110} ${C + 100} ${C - 150} ${C + 50} ${C - 250}`,
        `M${C + 150} ${C - 10} C${C + 120} ${C - 80} ${C + 190} ${C - 120} ${C + 160} ${C - 200}`,
        `M${C - 150} ${C - 10} C${C - 190} ${C - 70} ${C - 120} ${C - 120} ${C - 165} ${C - 190}`,
      ];
    default: // leaf: The Curing Tree, a leaf with its veins
      return [
        `M${C} ${C + 270} Q${C - 230} ${C} ${C} ${C - 270} Q${C + 230} ${C} ${C} ${C + 270}`,
        `M${C} ${C + 290} L${C} ${C - 250}`,
        ...[-1, 1].flatMap((s) =>
          [0, 1, 2, 3, 4].map((k) => {
            const y = C + 180 - k * 85;
            return `M${C} ${y} Q${C + s * 70} ${y - 30} ${C + s * (150 - Math.abs(k - 1.5) * 25)} ${y - 90}`;
          }),
        ),
      ];
  }
}
// alternating ray length for the coconut
function i16(a: number) {
  return Math.round(((a + Math.PI / 2) / (Math.PI * 2)) * 16) % 2 ? 250 : 285;
}

export function EventMotif({ motif, className, drawn }: { motif: Motif; className?: string; /** show fully drawn, no animation */ drawn?: boolean }) {
  return (
    <svg viewBox="0 0 600 600" fill="none" className={className} aria-hidden>
      {paths(motif).map((d, i) => (
        <path
          key={i}
          d={d}
          data-draw
          pathLength={1}
          stroke="#EDDCBD"
          strokeWidth={1}
          strokeLinecap="round"
          style={{ strokeDasharray: 1, strokeDashoffset: drawn ? 0 : 1 }}
        />
      ))}
    </svg>
  );
}
