"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * A short film that plays by itself, with sound, while it is on screen. Browsers allow sound only after
 * the visitor has clicked, tapped or pressed a key on the page; until then it plays muted and the sound
 * comes on at that first touch (unless the visitor has turned it off). Under
 * prefers-reduced-motion it does not start by itself and shows the normal controls instead.
 */
/** `controls`: show the browser's own controls (they include the sound), in place of the sound button. `contain`: show the whole frame. */
export function AutoFilm({ src, poster, label, className, controls, contain }: { src: string; poster?: string; label: string; className?: string; controls?: boolean; contain?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const still = useReducedMotion();

  /** The visitor turned the sound off themselves: leave it off */
  const silenced = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || still) return;
    // Changes made here, not by the visitor
    let ours = false;
    const set = (m: boolean) => {
      if (v.muted === m) return;
      ours = true;
      v.muted = m;
    };
    const sync = () => {
      if (!ours) silenced.current = v.muted;
      ours = false;
      setMuted(v.muted);
    };
    // With sound if the browser allows it, otherwise muted
    const start = () => {
      set(silenced.current);
      v.play().catch(() => {
        set(true);
        v.play().catch(() => {});
      });
    };
    // Play while on screen, pause when scrolled away
    const io = new IntersectionObserver(([e]) => (e?.isIntersecting ? start() : v.pause()), { threshold: 0.35 });
    io.observe(v);
    // The first click, tap or key press anywhere lets the sound on
    const wake = () => {
      if (!silenced.current) set(false);
    };
    const events = ["pointerdown", "keydown", "touchend"] as const;
    events.forEach((t) => window.addEventListener(t, wake, { once: true, capture: true }));
    v.addEventListener("volumechange", sync);
    return () => {
      io.disconnect();
      events.forEach((t) => window.removeEventListener(t, wake, { capture: true }));
      v.removeEventListener("volumechange", sync);
    };
  }, [still]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted) v.play().catch(() => {});
  };

  return (
    <div className={cn("relative overflow-hidden rounded-[1.25rem] bg-black", className)}>
      <video ref={ref} aria-label={label} muted loop playsInline preload="metadata" poster={poster} controls={still || controls} className={cn("block h-full w-full", contain ? "object-contain" : "object-cover")}>
        <source src={src} type="video/mp4" />
      </video>
      {!still && !controls && (
        <button
          type="button"
          onClick={toggle}
          aria-pressed={!muted}
          className="absolute right-3 bottom-3 inline-flex items-center gap-2 rounded-full bg-black/55 px-4 py-2 font-label text-[0.65rem] tracking-[0.2em] text-white uppercase backdrop-blur-sm transition-colors hover:bg-black/75"
        >
          <svg viewBox="0 0 24 24" aria-hidden className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 5 6 9H3v6h3l5 4V5Z" />
            {muted ? <path d="m16 9 5 6m0-6-5 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />}
          </svg>
          {muted ? "Sound on" : "Sound off"}
        </button>
      )}
    </div>
  );
}
