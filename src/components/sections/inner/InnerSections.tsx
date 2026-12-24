import { cn } from "@/lib/cn";

/*
 * Pieces shared by the Inner Balance page and its sub-pages. The page itself is in InnerBalance.tsx.
 */
export const LABEL = "font-label text-xs tracking-[0.34em] uppercase";
export const PAD = "py-[clamp(3rem,9svh,7rem)] max-md:py-12";

export const Button = ({ href, children, dark, newTab }: { href: string; children: React.ReactNode; dark?: boolean; newTab?: boolean }) => (
  <a
    href={href}
    {...(newTab ? { target: "_blank", rel: "noopener" } : {})}
    className={cn(
      "inline-flex items-center gap-3 rounded-full border px-7 py-3 font-label text-xs tracking-[0.24em] uppercase transition-colors duration-300",
      dark ? "border-[#e8c27a]/70 text-[#f3dca8] hover:bg-[#e8c27a] hover:text-[#08161c]" : "border-[#0f2b33]/40 text-[#0f2b33] hover:bg-[#0f2b33] hover:text-[#eef0ea]",
    )}
  >
    {children}
    <span aria-hidden>→</span>
  </a>
);

/** Every "you" on the page in leaf green: the reader is the one diving within. */
export const You = ({ text, light }: { text: string; light?: boolean }) =>
  text.split(/\b(you)\b/i).map((part, i) =>
    i % 2 ? (
      <span key={i} className={light ? "text-[#4f7f4a]" : "text-[#b9dcb0]"}>
        {part}
      </span>
    ) : (
      part
    ),
  );

/* ---------------------------------------------------------------- the mandala */

const f1 = (n: number) => n.toFixed(1);
/** A pointed lotus petal from radius r0 to r1, w wide, pointing up. */
const petal = (r0: number, r1: number, w: number) => {
  const l = r1 - r0;
  return `M0 ${f1(-r0)} C ${f1(w)} ${f1(-r0 - l * 0.28)} ${f1(w * 0.85)} ${f1(-r0 - l * 0.72)} 0 ${f1(-r1)} C ${f1(-w * 0.85)} ${f1(-r0 - l * 0.72)} ${f1(-w)} ${f1(-r0 - l * 0.28)} 0 ${f1(-r0)} Z`;
};
const ring = (n: number) => Array.from({ length: n }, (_, i) => i);
const tri = (r: number, rot: number) =>
  ring(3)
    .map((i) => {
      const a = ((i * 120 + rot - 90) * Math.PI) / 180;
      return `${f1(Math.cos(a) * r)},${f1(Math.sin(a) * r)}`;
    })
    .join(" ");

/**
 * The Mandala of the eighteen steps. Layers from the rim inward: a scalloped border, a ring of
 * ticks, eighteen great petals (each topic draws six), eighteen inner petals between them, a
 * hexagram, a small eight-petalled lotus and the bindu.
 */
export function Mandala() {
  return (
    <svg aria-hidden viewBox="-250 -250 500 500" className="mx-auto w-full max-w-[36rem] text-[#a8741f]">
      <g data-layer fill="none" stroke="currentColor">
        <circle r="238" strokeWidth="0.7" opacity="0.5" />
        <circle r="231" strokeWidth="0.5" opacity="0.35" />
        {ring(36).map((i) => (
          <path key={i} transform={`rotate(${i * 10})`} d="M-20 -231 A 20.2 20.2 0 0 1 20 -231" strokeWidth="0.6" opacity="0.45" />
        ))}
        {ring(72).map((i) => (
          <line key={i} transform={`rotate(${i * 5})`} y1="-200" y2={i % 4 ? "-205" : "-211"} strokeWidth="0.6" opacity="0.5" />
        ))}
        <circle r="198" strokeWidth="0.6" opacity="0.4" strokeDasharray="1 4" />
      </g>
      <g data-spin-a>
        {ring(18).map((i) => (
          <g key={i} transform={`rotate(${i * 20})`}>
            <path data-petal d={petal(96, 192, 26)} pathLength={1} fill="currentColor" fillOpacity="0.07" stroke="currentColor" strokeWidth="1.1" />
            <path data-petal-in d={petal(112, 176, 15)} fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.6" />
            <line data-petal-in y1="-104" y2="-184" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
            <circle data-seed cy="-218" r="3" fill="currentColor" />
          </g>
        ))}
      </g>
      <g data-spin-b>
        {ring(18).map((i) => (
          <path key={i} data-inner transform={`rotate(${i * 20 + 10})`} d={petal(84, 140, 14)} fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="0.7" />
        ))}
      </g>
      <g data-layer fill="none" stroke="currentColor">
        <circle r="88" fill="#fbf7ee" strokeWidth="1" />
        <circle r="80" strokeWidth="0.5" opacity="0.6" />
        <polygon data-draw pathLength={1} points={tri(76, 0)} strokeWidth="0.9" />
        <polygon data-draw pathLength={1} points={tri(76, 180)} strokeWidth="0.9" />
        <circle r="38" strokeWidth="0.7" />
        {ring(8).map((i) => (
          <path key={i} transform={`rotate(${i * 45})`} d={petal(8, 34, 9)} fill="currentColor" fillOpacity="0.14" strokeWidth="0.7" />
        ))}
        {ring(6).map((i) => (
          <circle key={i} transform={`rotate(${i * 60 + 30})`} cy="-62" r="2.2" fill="currentColor" stroke="none" />
        ))}
      </g>
      <circle data-bindu r="6" fill="currentColor" />
    </svg>
  );
}
