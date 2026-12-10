"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState, type ComponentType, type ReactNode } from "react";
import { ScrollTrigger, useGSAP } from "@/animations/gsap";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import type { Progress } from "@/three/journey/store";
import { cn } from "@/lib/cn";

const SceneCanvas = dynamic(() => import("@/three/canvas/SceneCanvas"), { ssr: false });

type StageProps = {
  /** Section id (anchor) */
  id: string;
  label: string;
  /** Scroll length in viewport heights */
  length: number;
  /** R3F scene component; receives the live scroll progress */
  Scene: ComponentType<{ progress: Progress }>;
  /** Shown before mount / without WebGL */
  fallback?: ReactNode;
  /** DOM layer drawn BEHIND the 3D canvas (e.g. line drawings the model should cover) */
  backdrop?: ReactNode;
  /** DOM overlay; receives the same progress for scrubbed text */
  children?: ReactNode;
  className?: string;
  /** Page tone while this section is on screen (see BackgroundFlow) */
  tone: string;
  /** Which canvas edges to dissolve into the page */
  edges?: "both" | "bottom" | "none";
};

/**
 * A pinned 3D section: tall scroll track, sticky full-viewport stage, a transparent
 * canvas whose top and bottom edges are masked so it melts into the page colour
 * (no visible section edge), and a DOM overlay for text.
 */
export function Stage({ id, label, length, Scene, fallback, backdrop, children, className, tone, edges = "both" }: StageProps) {
  const track = useRef<HTMLElement>(null);
  const progress = useMemo<Progress>(() => ({ value: 0 }), []);
  const [near, setNear] = useState(false);
  const webgl = useWebGLSupport();

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: track.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => (progress.value = self.progress),
    });
  });

  useEffect(() => {
    const el = track.current!;
    const io = new IntersectionObserver(([e]) => e && setNear(e.isIntersecting), { rootMargin: "60% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const render3D = near && webgl !== "pending" && webgl !== null;

  return (
    <section ref={track} id={id} aria-label={label} data-tone={tone} className="relative" style={{ height: `${length * 100}svh` }}>
      <div className={cn("sticky top-0 h-svh overflow-hidden", className)}>
        {backdrop && <div className="pointer-events-none absolute inset-0">{backdrop}</div>}
        <div className={cn("absolute inset-0", edges === "both" ? "stage-mask" : edges === "bottom" ? "stage-mask-bottom" : undefined)}>
          {render3D ? (
            <SceneCanvas>
              <Scene progress={progress} />
            </SceneCanvas>
          ) : (
            fallback
          )}
        </div>
        <div className="pointer-events-none relative z-10 h-full px-[var(--space-gutter)] [&_a]:pointer-events-auto [&_button]:pointer-events-auto">{children}</div>
      </div>
    </section>
  );
}
