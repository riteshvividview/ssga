/**
 * Aura yantra line drawing for Inner Balance: interlocking triangles (Shiva/Shakti),
 * a 12-petal (Anahata) and a 24-petal lotus, rings and fine rays of light.
 * Every stroke carries data-draw so it can be scrubbed in with scroll.
 */
function petal(cx: number, cy: number, r0: number, r1: number, a: number, w: number) {
  const p = (r: number, ang: number) => [cx + Math.cos(ang) * r, cy + Math.sin(ang) * r].map((v) => v.toFixed(1));
  const [x0, y0] = p(r0, a);
  const [x1, y1] = p(r1, a);
  const [c1x, c1y] = p((r0 + r1) / 2, a - w);
  const [c2x, c2y] = p((r0 + r1) / 2, a + w);
  return `M${x0} ${y0} Q${c1x} ${c1y} ${x1} ${y1} Q${c2x} ${c2y} ${x0} ${y0}`;
}

function tri(cx: number, cy: number, r: number, up: boolean) {
  const s = up ? -1 : 1;
  const pts = [0, 1, 2].map((i) => {
    const a = (i / 3) * Math.PI * 2 + (s < 0 ? -Math.PI / 2 : Math.PI / 2);
    return `${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
  });
  return `M${pts[0]} L${pts[1]} L${pts[2]} Z`;
}

export function AuraDrawing({ className }: { className?: string }) {
  const c = 300;
  const common = {
    "data-draw": true,
    pathLength: 1,
    stroke: "#EDDCBD",
    strokeLinecap: "round" as const,
    style: { strokeDasharray: 1, strokeDashoffset: 1 },
  };
  const triangles = [tri(c, c, 70, true), tri(c, c, 70, false), tri(c, c, 46, true), tri(c, c, 46, false)];
  const lotus12 = Array.from({ length: 12 }, (_, i) => petal(c, c, 92, 150, (i / 12) * Math.PI * 2, 0.2));
  const lotus24 = Array.from({ length: 24 }, (_, i) =>
    petal(c, c, 160, 205, (i / 24) * Math.PI * 2 + Math.PI / 24, 0.1),
  );
  const rays = Array.from({ length: 48 }, (_, i) => {
    const a = (i / 48) * Math.PI * 2;
    const r0 = 225;
    const r1 = i % 2 ? 262 : 290;
    return `M${(c + Math.cos(a) * r0).toFixed(1)} ${(c + Math.sin(a) * r0).toFixed(1)} L${(c + Math.cos(a) * r1).toFixed(1)} ${(c + Math.sin(a) * r1).toFixed(1)}`;
  });

  return (
    <svg viewBox="0 0 600 600" fill="none" className={className} aria-hidden>
      {[22, 86, 154, 212, 218].map((r) => (
        <circle key={r} cx={c} cy={c} r={r} strokeWidth={0.6} strokeOpacity={0.55} {...common} />
      ))}
      {triangles.map((d, i) => (
        <path key={`t${i}`} d={d} strokeWidth={0.8} strokeOpacity={0.8} {...common} />
      ))}
      {lotus12.map((d, i) => (
        <path key={`a${i}`} d={d} strokeWidth={0.8} strokeOpacity={0.75} {...common} />
      ))}
      {lotus24.map((d, i) => (
        <path key={`b${i}`} d={d} strokeWidth={0.5} strokeOpacity={0.5} {...common} />
      ))}
      {rays.map((d, i) => (
        <path key={`r${i}`} d={d} strokeWidth={0.4} strokeOpacity={0.35} {...common} />
      ))}
    </svg>
  );
}
