import { cn } from "@/lib/cn";

/* Faint line drawings in the page's green: sacred forms drawn from nature. Static, decorative. */
const LINE = { fill: "none", stroke: "currentColor", strokeWidth: 1, vectorEffect: "non-scaling-stroke" } as const;
const f = (n: number) => n.toFixed(2);

/** A lotus opening: three tiers of petals over still water. */
export function Lotus({ className }: { className?: string }) {
  const petal = (a: number, len: number, w: number) => {
    const r = (a * Math.PI) / 180, x = Math.sin(r) * len, y = -Math.cos(r) * len;
    const nx = Math.cos(r) * w, ny = Math.sin(r) * w;
    return `M0 0 Q${f(x * 0.5 + nx)} ${f(y * 0.5 + ny)} ${f(x)} ${f(y)} Q${f(x * 0.5 - nx)} ${f(y * 0.5 - ny)} 0 0`;
  };
  return (
    <svg aria-hidden viewBox="-120 -110 240 140" className={cn("pointer-events-none absolute", className)}>
      <g {...LINE}>
        {[-60, -30, 0, 30, 60].map((a) => <path key={`a${a}`} d={petal(a, 92, 20)} />)}
        {[-78, -45, 45, 78].map((a) => <path key={`b${a}`} d={petal(a, 70, 17)} />)}
        {[-15, 15].map((a) => <path key={`c${a}`} d={petal(a, 60, 12)} />)}
        {[8, 16, 24].map((y, i) => <path key={y} d={`M${-110 + i * 18} ${y} Q0 ${y + 8} ${110 - i * 18} ${y}`} />)}
      </g>
    </svg>
  );
}

/** The flower of life: nineteen circles, the pattern of growth. */
export function FlowerOfLife({ className }: { className?: string }) {
  const c: [number, number][] = [[0, 0]];
  for (let ring = 1; ring <= 2; ring++)
    for (let k = 0; k < 6 * ring; k++) {
      const side = Math.floor(k / ring), step = k % ring;
      const a = (side * Math.PI) / 3, b = ((side + 2) * Math.PI) / 3;
      c.push([ring * 20 * Math.cos(a) + step * 20 * Math.cos(b), ring * 20 * Math.sin(a) + step * 20 * Math.sin(b)]);
    }
  return (
    <svg aria-hidden viewBox="-64 -64 128 128" className={cn("pointer-events-none absolute", className)}>
      <g {...LINE}>
        {c.map(([x, y], i) => <circle key={i} cx={f(x)} cy={f(y)} r={20} />)}
        <circle r={60} />
        <circle r={62} />
      </g>
    </svg>
  );
}

/** A yantra: interlaced triangles in a ring of sixteen petals, the earth gate around it. */
export function Yantra({ className }: { className?: string }) {
  const tri = (up: boolean, r: number) => {
    const p = [0, 1, 2].map((i) => {
      const a = ((up ? -90 : 90) + i * 120) * (Math.PI / 180);
      return `${f(Math.cos(a) * r)} ${f(Math.sin(a) * r)}`;
    });
    return `M${p.join(" L")} Z`;
  };
  const petals = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2, b = a + Math.PI / 16, c = a - Math.PI / 16;
    return `M${f(Math.cos(c) * 46)} ${f(Math.sin(c) * 46)} Q${f(Math.cos(a) * 60)} ${f(Math.sin(a) * 60)} ${f(Math.cos(b) * 46)} ${f(Math.sin(b) * 46)}`;
  });
  return (
    <svg aria-hidden viewBox="-80 -80 160 160" className={cn("pointer-events-none absolute", className)}>
      <g {...LINE}>
        <path d={tri(true, 40)} />
        <path d={tri(false, 40)} />
        <path d={tri(true, 26)} />
        <path d={tri(false, 26)} />
        <circle r={2} />
        <circle r={44} />
        <circle r={46} />
        {petals.map((d, i) => <path key={i} d={d} />)}
        <path d="M-72 -72 H-14 V-78 H14 V-72 H72 V-14 H78 V14 H72 V72 H14 V78 H-14 V72 H-72 V14 H-78 V-14 H-72 Z" />
        <path d="M-68 -68 H68 V68 H-68 Z" />
      </g>
    </svg>
  );
}
