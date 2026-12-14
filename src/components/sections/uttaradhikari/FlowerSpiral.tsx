/**
 * Line illustration behind "Myriads of colorful flowers": many small flowers set on the
 * golden-angle spiral of a real flower head, joined by its two families of spiral arms.
 * `data-arm` and `data-ring` are animated by the section.
 */
const GOLDEN = 2.399963;
const COUNT = 150;
const f = (n: number) => n.toFixed(1);
const at = (i: number) => {
  const r = 82 * Math.sqrt(i);
  return { r, x: r * Math.cos(i * GOLDEN), y: r * Math.sin(i * GOLDEN), a: (i * GOLDEN * 180) / Math.PI };
};

/** n petals of unit length round the centre; `w` is their half width, `tip` how pointed they are. */
function petals(n: number, from: number, to: number, w: number, tip: number, turn = 0) {
  let d = "";
  for (let k = 0; k < n; k++) {
    const a = ((k + turn) / n) * Math.PI * 2;
    const p = (r: number, s: number) => `${(r * Math.cos(a) - s * Math.sin(a)).toFixed(3)} ${(r * Math.sin(a) + s * Math.cos(a)).toFixed(3)}`;
    const mid = from + (to - from) * 0.45;
    d += `M${p(from, 0)}C${p(mid, w)} ${p(to - tip, w)} ${p(to, 0)}C${p(to - tip, -w)} ${p(mid, -w)} ${p(from, 0)}`;
  }
  return d;
}

const FLOWERS = {
  // lotus from above
  padma: petals(8, 0.16, 1, 0.3, 0.22) + petals(8, 0.16, 0.7, 0.2, 0.18, 0.5),
  // marigold
  banthi: petals(16, 0.5, 1, 0.16, 0) + petals(12, 0.28, 0.7, 0.14, 0, 0.5) + petals(7, 0.05, 0.42, 0.12, 0),
  // jasmine
  malle: petals(5, 0.12, 1, 0.36, 0.08) + petals(5, 0.12, 0.5, 0.08, 0.1, 0.5),
} as const;
const KINDS = Object.keys(FLOWERS) as (keyof typeof FLOWERS)[];

/** The spiral arm through every `step`-th flower. */
function arm(start: number, step: number) {
  const pts: ReturnType<typeof at>[] = [];
  for (let i = start; i <= COUNT + step; i += step) pts.push(at(i));
  let d = `M${f(pts[0]!.x)} ${f(pts[0]!.y)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [p, q] = [pts[i]!, pts[i + 1]!];
    d += `Q${f(p.x)} ${f(p.y)} ${f((p.x + q.x) / 2)} ${f((p.y + q.y) / 2)}`;
  }
  return d;
}
const ARMS = [13, 21].flatMap((step) => Array.from({ length: step }, (_, k) => ({ key: `${step}-${k}`, d: arm(k + 4, step), step })));
const RINGS = Array.from({ length: 6 }, (_, g) => {
  const lo = Math.round(4 + (COUNT - 4) * (g / 6) ** 1.4);
  const hi = Math.round(4 + (COUNT - 4) * ((g + 1) / 6) ** 1.4);
  return Array.from({ length: hi - lo }, (_, k) => lo + k);
});

export function FlowerSpiral({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="-1040 -1040 2080 2080" fill="none" className={className}>
      <defs>
        {KINDS.map((k) => (
          <path key={k} id={`spiral-${k}`} d={FLOWERS[k]} vectorEffect="non-scaling-stroke" />
        ))}
      </defs>
      <g stroke="#e9a94f" strokeWidth="1.1">
        {ARMS.map(({ key, d, step }) => (
          <path key={key} data-arm d={d} pathLength={1} strokeDasharray="1 1" opacity={step === 13 ? 0.8 : 0.4} />
        ))}
      </g>
      {RINGS.map((ring, g) => (
        <g key={g} data-ring strokeWidth="1.35" strokeLinejoin="round">
          {ring.map((i) => {
            const p = at(i);
            const kind = KINDS[(i * 7 + (i >> 2)) % 3]!;
            const size = 22 + (p.r / 1000) * 40;
            return (
              <use
                key={i}
                href={`#spiral-${kind}`}
                transform={`translate(${f(p.x)} ${f(p.y)}) rotate(${f(p.a % 360)}) scale(${f(size)})`}
                stroke={kind === "malle" ? "#fff1da" : kind === "padma" ? "#f58ba8" : "#ffc15e"}
                fill="#56090F"
              />
            );
          })}
        </g>
      ))}
    </svg>
  );
}
