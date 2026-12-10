/**
 * Hand-built root network ("wood-wide-web"). Paths carry data-draw so the chapter
 * timeline strokes them in as the camera rises up the trunk.
 */
const ROOTS = [
  "M400 0 C 398 60, 380 110, 330 150 S 220 210, 120 250 S 20 300, 0 330",
  "M400 0 C 404 70, 430 120, 480 160 S 600 220, 700 250 S 780 290, 800 320",
  "M400 0 C 396 90, 392 160, 360 230 S 300 320, 260 360",
  "M400 0 C 406 90, 414 170, 450 240 S 520 320, 560 360",
  "M330 150 C 300 190, 260 260, 250 360",
  "M480 160 C 520 210, 560 270, 610 360",
  "M120 250 C 150 290, 160 330, 150 360",
  "M700 250 C 670 290, 660 330, 670 360",
  "M360 230 C 340 260, 300 290, 250 300 S 170 320, 120 360",
  "M450 240 C 470 270, 510 290, 560 300 S 640 320, 690 360",
];

export function RootsDrawing({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 360" fill="none" className={className} aria-hidden>
      <defs>
        <linearGradient id="root-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EDDCBD" stopOpacity="0.9" />
          <stop offset="1" stopColor="#C49A52" stopOpacity="0" />
        </linearGradient>
      </defs>
      {ROOTS.map((d, i) => (
        <path
          key={i}
          d={d}
          data-draw
          pathLength={1}
          stroke="url(#root-fade)"
          strokeWidth={i < 4 ? 1.4 : 0.8}
          strokeLinecap="round"
          style={{ strokeDasharray: 1, strokeDashoffset: 1 }}
        />
      ))}
    </svg>
  );
}
