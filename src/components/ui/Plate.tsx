import Image from "next/image";
import { IMAGES, type ImageKey, type ImageSlot } from "@/constants/images";
import { cn } from "@/lib/cn";

/**
 * An image slot. Renders the supplied image, or, until it arrives, a quiet tonal
 * neutral frame (dev builds label it with the expected file so you can see where it goes).
 */
export function Plate({
  name,
  className,
  sizes = "100vw",
  priority,
  fit,
  position,
}: {
  name: ImageKey;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Default: contain for transparent cut-outs (never crop them), cover otherwise. */
  fit?: "cover" | "contain";
  /** CSS object-position, e.g. "right top". */
  position?: string;
}) {
  const img: ImageSlot = IMAGES[name];
  if (img.supplied) {
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <Image src={img.src} alt={img.alt} fill sizes={sizes} priority={priority} loading={priority ? undefined : "eager"}
          className={(fit ?? (img.transparent ? "contain" : "cover")) === "contain" ? "object-contain" : "object-cover"}
          style={position ? { objectPosition: position } : undefined}
        />
      </div>
    );
  }
  if (img.transparent) {
    // Transparent layers (mist, roots, leaves) render nothing until supplied.
    return process.env.NODE_ENV === "development" ? (
      <div className={cn("pointer-events-none relative", className)}>
        <span className="absolute left-3 top-3 font-mono text-[10px] text-current opacity-30">{img.src}</span>
      </div>
    ) : null;
  }
  // Not yet supplied: a plain, neutral frame (no coloured glow). In dev it names the file.
  return (
    <div
      role={img.alt ? "img" : undefined}
      aria-label={img.alt || undefined}
      className={cn("relative overflow-hidden bg-current/[0.04] ring-1 ring-current/10 ring-inset", className)}
    >
      {process.env.NODE_ENV === "development" && (
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-1 p-4 text-center font-mono text-[10px] leading-relaxed text-current opacity-45">
          <span>{img.src}</span>
          <span>
            {img.width}×{img.height} · {img.source === "ashram" ? "real Ashram photo" : "see docs/IMAGE_PROMPTS.html"}
          </span>
        </span>
      )}
    </div>
  );
}
