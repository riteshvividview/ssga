/**
 * Lotus-mandala line drawing: concentric rings + 8 and 16 petals. Each element has
 * data-draw so it can be stroked in sync with the 3D lotus bloom.
 */
function petal(cx: number, cy: number, r0: number, r1: number, a: number, w: number) {
  const p = (r: number, ang: number) => [cx + Math.cos(ang) * r, cy + Math.sin(ang) * r].map((v) => v.toFixed(1));
  const [x0, y0] = p(r0, a);
  const [x1, y1] = p(r1, a);
  const [c1x, c1y] = p((r0 + r1) / 2, a - w);
  const [c2x, c2y] = p((r0 + r1) / 2, a + w);
  return `M${x0} ${y0} Q${c1x} ${c1y} ${x1} ${y1} Q${c2x} ${c2y} ${x0} ${y0}`;
}

export function MandalaDrawing({ className }: { className?: string }) {
  const c = 200;
  const inner = Array.from({ length: 8 }, (_, i) => petal(c, c, 40, 110, (i / 8) * Math.PI * 2, 0.32));
  const outer = Array.from({ length: 16 }, (_, i) =>
    petal(c, c, 112, 170, (i / 16) * Math.PI * 2 + Math.PI / 16, 0.16),
  );
  const common = {
    "data-draw": true,
    pathLength: 1,
    stroke: "#C49A52",
    strokeLinecap: "round" as const,
    style: { strokeDasharray: 1, strokeDashoffset: 1 },
  };
  return (
    <svg viewBox="0 0 400 400" fill="none" className={className} aria-hidden>
      {[36, 112, 176, 190].map((r) => (
        <circle key={r} cx={c} cy={c} r={r} strokeWidth={0.6} strokeOpacity={0.6} {...common} />
      ))}
      {inner.map((d, i) => (
        <path key={`i${i}`} d={d} strokeWidth={0.9} strokeOpacity={0.85} {...common} />
      ))}
      {outer.map((d, i) => (
        <path key={`o${i}`} d={d} strokeWidth={0.6} strokeOpacity={0.55} {...common} />
      ))}
    </svg>
  );
}
