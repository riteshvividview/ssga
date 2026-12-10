"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useProgress } from "@react-three/drei";
import { useLenis } from "@/animations/scroll/SmoothScroll";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { STAGES, onReadyChange, readyCount } from "@/three/readiness";

/**
 * Full-screen loader. The page opens only when every 3D stage has loaded its models and
 * warmed up (shaders compiled, shadows drawn), and the fonts are in. Scroll stays locked
 * until then. Without WebGL it waits for the fonts only. A safety timeout never lets a
 * slow network trap the visitor.
 */
const MAX_WAIT = 25000;

export function PageLoader() {
  const webgl = useWebGLSupport();
  const lenis = useLenis();
  const { progress: assets } = useProgress();
  const [stages, setStages] = useState(readyCount);
  const [fonts, setFonts] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => onReadyChange(() => setStages(readyCount())), []);
  useEffect(() => {
    document.fonts.ready.then(() => setFonts(true));
    const t = setTimeout(() => setTimedOut(true), MAX_WAIT);
    return () => clearTimeout(t);
  }, []);

  const no3D = webgl === null;
  const done = fonts && (no3D || stages >= STAGES.length || timedOut) && webgl !== "pending";
  const pct = no3D ? (fonts ? 100 : 50) : Math.round(assets * 0.7 + (stages / STAGES.length) * 30);

  // lock scrolling while loading; start from the top
  useEffect(() => {
    if (done) {
      lenis?.start();
      document.documentElement.style.overflow = "";
      const t = setTimeout(() => setGone(true), 900);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true });
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
  }, [done, lenis]);

  if (gone) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={done ? "Loaded" : `Loading, ${pct}%`}
      className={`fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#1B140E] text-ivory transition-opacity duration-[900ms] ${done ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      <Image src="/images/brand-emblem.png" alt="" width={72} height={74} priority className="size-16 rounded-full motion-safe:animate-pulse" />
      <p className="mt-6 font-label text-xs uppercase tracking-[0.35em] text-ivory/80">Sai Geetha Ashram</p>
      <div className="mt-6 h-px w-48 overflow-hidden bg-ivory/15">
        <div className="h-full bg-gold-soft transition-[width] duration-500" style={{ width: `${done ? 100 : pct}%` }} />
      </div>
      <p className="mt-3 font-label text-[0.6rem] tracking-[0.3em] text-ivory/40">{done ? 100 : pct}%</p>
    </div>
  );
}
