import type { Chakra } from "@/constants/chakras";

/**
 * A chakra yantra as fine line art, following the traditional forms:
 * petal ring (4, 6, 10, 12, 16, 2, or a thousand shown as two dense rings), the inner
 * shape (square, crescent, triangle, hexagram, circle) and the bija letter.
 * Strokes carry data-draw (scroll-drawn); the letter carries data-bija (fades in).
 */
function petal(cx: number, cy: number, r0: number, r1: number, a: number, w: number) {
  const p = (r: number, ang: number) => [cx + Math.cos(ang) * r, cy + Math.sin(ang) * r].map((v) => v.toFixed(2));
  const [x0, y0] = p(r0, a);
  const [x1, y1] = p(r1, a);
  const [c1x, c1y] = p((r0 + r1) / 2, a - w);
  const [c2x, c2y] = p((r0 + r1) / 2, a + w);
  return `M${x0} ${y0} Q${c1x} ${c1y} ${x1} ${y1} Q${c2x} ${c2y} ${x0} ${y0}`;
}

const C = 50;
const tri = (r: number, up: boolean) => {
  const pts = [0, 1, 2].map((i) => {
    const a = (i / 3) * Math.PI * 2 + (up ? -Math.PI / 2 : Math.PI / 2);
    return `${(C + Math.cos(a) * r).toFixed(2)} ${(C + Math.sin(a) * r).toFixed(2)}`;
  });
  return `M${pts[0]} L${pts[1]} L${pts[2]} Z`;
};

function inner(name: string): string[] {
  switch (name) {
    case "Muladhara": // square of earth with a downward triangle
      return ["M35 35 H65 V65 H35 Z", tri(12, false)];
    case "Svadhisthana": // crescent moon of water
      return ["M37 44 A15 15 0 0 0 63 44 A12 12 0 0 1 37 44 Z"];
    case "Manipura": // downward triangle of fire
      return [tri(17, false)];
    case "Anahata": // two interlaced triangles of air
      return [tri(17, true), tri(17, false)];
    case "Vishuddha": // downward triangle holding the full moon
      return [tri(18, false), "M50 42 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0"];
    case "Ajna": // single eye-circle
      return ["M50 50 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0"];
    default: // Sahasrara: the bindu at the centre
      return ["M50 50 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0"];
  }
}

function petals(ch: Chakra): string[] {
  if (ch.petals === 2) return [petal(C, C, 22, 46, Math.PI, 0.38), petal(C, C, 22, 46, 0, 0.38)];
  if (ch.petals > 100) {
    const ring = (n: number, r0: number, r1: number, off: number, w: number) =>
      Array.from({ length: n }, (_, i) => petal(C, C, r0, r1, (i / n) * Math.PI * 2 + off, w));
    return [...ring(20, 12, 32, 0, 0.13), ...ring(32, 30, 46, Math.PI / 32, 0.08)];
  }
  const w = Math.min(0.55, 2.2 / ch.petals);
  return Array.from({ length: ch.petals }, (_, i) =>
    petal(C, C, 26, 46, (i / ch.petals) * Math.PI * 2 - Math.PI / 2, w),
  );
}

/** `drawn`: render fully drawn (no scroll animation), e.g. the faint resting outline. */
export function ChakraSymbol({ chakra, className, drawn }: { chakra: Chakra; className?: string; drawn?: boolean }) {
  const draw = {
    "data-draw": drawn ? undefined : true,
    pathLength: 1,
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    style: { strokeDasharray: 1, strokeDashoffset: drawn ? 0 : 1 },
  };
  const ringR = chakra.petals === 2 ? 22 : 26;
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden>
      <circle cx={C} cy={C} r={ringR} strokeWidth={0.9} {...draw} />
      {petals(chakra).map((d, i) => (
        <path key={`p${i}`} d={d} strokeWidth={chakra.petals > 100 ? 0.45 : 0.8} {...draw} />
      ))}
      {inner(chakra.name).map((d, i) => (
        <path key={`i${i}`} d={d} strokeWidth={0.9} {...draw} />
      ))}
      {chakra.bijaDeva && (
        <text
          data-bija={drawn ? undefined : true}
          x={C}
          y={C + (chakra.name === "Svadhisthana" ? 9 : 4)}
          textAnchor="middle"
          fill="currentColor"
          fontSize={chakra.name === "Ajna" ? 13 : 10}
          className="font-sanskrit"
          style={{ opacity: drawn ? 1 : 0 }}
        >
          {chakra.bijaDeva}
        </text>
      )}
    </svg>
  );
}
