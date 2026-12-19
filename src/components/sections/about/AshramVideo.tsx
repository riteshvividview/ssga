"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * "A day at Sai Geetha Ashram", the Ashram's own film, looping. It downloads and plays only while on
 * screen; with reduced motion it waits for the visitor to press play. Browsers allow a film to
 * start by itself only without sound, so the sound has its own button.
 */
const BUTTON = "flex h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-[#1B140E]/60 text-[#F2EBDD] transition-colors hover:bg-[#1B140E]/85";

export function AshramVideo({ className }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false); // the visitor paused it: do not start again by itself
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    const v = ref.current!;
    stopped.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e!.isIntersecting) v.pause();
        else if (!stopped.current) v.play().catch(() => {});
      },
      { threshold: 0.15 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current!;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const toggleSound = () => {
    const v = ref.current!;
    v.muted = sound;
    setSound(!sound);
    // asking for sound on a paused film means: play it
    if (!sound && v.paused) {
      stopped.current = false;
      v.play().catch(() => {});
    }
  };

  return (
    <div className={cn("relative overflow-hidden rounded-[0.4rem]", className)}>
      <video
        ref={ref}
        src="/videos/a-day-at-the-ashram.mp4"
        poster="/images/about-us/a-day-at-the-ashram.jpg"
        width={720}
        height={1280}
        muted={!sound}
        loop
        playsInline
        preload="none"
        aria-label="A day at Sai Geetha Ashram: walking among the trees, the Divine Clock, the fire kund and feeding the cows"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute right-4 bottom-4 flex gap-2">
        <button type="button" onClick={toggleSound} aria-label={sound ? "Turn the sound off" : "Turn the sound on"} className={cn(BUTTON, !sound && "px-4")}>
          <svg viewBox="0 0 24 24" aria-hidden className="size-[1.1rem]" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" />
            {sound ? <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.5a7.8 7.8 0 0 1 0 11" /> : <path d="M16 9.5l5 5M21 9.5l-5 5" />}
          </svg>
          {!sound && <span aria-hidden className="text-sm">Sound</span>}
        </button>
        <button type="button" onClick={toggle} aria-label={playing ? "Pause the video" : "Play the video"} className={BUTTON}>
          <svg viewBox="0 0 24 24" aria-hidden className="size-4" fill="currentColor">
            {playing ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 4l13 8-13 8z" />}
          </svg>
        </button>
      </div>
    </div>
  );
}
