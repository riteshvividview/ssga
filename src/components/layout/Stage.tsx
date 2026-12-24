"use client";

import { useEffect, useMemo, useRef, useState, type ComponentType, type ReactNode } from "react";
import { ScrollTrigger, useGSAP } from "@/animations/gsap";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import type { Progress } from "@/three/journey/store";
import { markStageReady } from "@/three/readiness";
import { WarmUp } from "@/three/canvas/WarmUp";
import { cn } from "@/lib/cn";

// Imported directly (not lazily): the page loader waits for the 3D anyway, so its code
// should download in parallel with the rest of the page. It only renders on the client.
import SceneCanvas from "@/three/canvas/SceneCanvas";

type StageProps = {
  /** Section id (anchor) */
  id: string;
  label: string;
  /** Scroll length in viewport heights (ignored with `flow`) */
  length?: number;
  /** Children scroll normally over the pinned scene and set the section's height (long reading text) */
  flow?: boolean;
  /** Drive the scene from outside instead of from this section's own scroll position */
  progress?: Progress;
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
  /** Full-bleed scenes (edges="none"): colours the top and bottom of the section fade into.
   *  Give the neighbours' tones, and mark the next section `data-tone-early`. */
  seams?: { top?: string; bottom?: string };
  /** Darken the sky behind the navigation (it blends by difference, so mid-tones hide it) */
  navShade?: boolean;
  /** The page colour reaches this section's tone before it enters (see BackgroundFlow) */
  toneEarly?: boolean;
};

/** Smoothstep fade from a solid page colour to nothing: neither end of it shows as a line. */
const fade = (to: string, c: string) =>
  `linear-gradient(to ${to}, ${[100, 90, 65, 35, 10, 0].map((a, i) => `color-mix(in srgb, ${c} ${a}%, transparent) ${i * 20}%`).join(", ")})`;

/**
 * A pinned 3D section: tall scroll track, sticky full-viewport stage, a transparent
 * canvas whose top and bottom edges are masked so it melts into the page colour
 * (no visible section edge), and a DOM overlay for text.
 */
export function Stage({ id, label, length = 1, flow, progress: driven, Scene, fallback, backdrop, children, className, tone, edges = "both", seams, navShade, toneEarly }: StageProps) {
  const track = useRef<HTMLElement>(null);
  const own = useMemo<Progress>(() => ({ value: 0 }), []);
  const progress = driven ?? own;
  const [visible, setVisible] = useState(false);
  const webgl = useWebGLSupport();

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: track.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => (own.value = self.progress),
    });
  });

  // The canvas is created once, up front (behind the page loader), and never destroyed:
  // re-creating a WebGL context on every visit was slow and could leave the stage blank.
  // Off-screen it simply stops rendering (frameloop "never") and keeps its last frame.
  const [ready, setReady] = useState(false);
  // The browser can take a WebGL context away (little memory, GPU reset). The canvas then turns
  // blank, so show the fallback until the context is restored: the text must stay readable.
  const [lost, setLost] = useState(false);
  useEffect(() => {
    const el = track.current!;
    // Strictly on screen, no margin: frames of a hidden canvas are never presented, so nothing
    // throttles them; they pile up until the GPU driver resets and every canvas goes blank.
    const io = new IntersectionObserver(([e]) => e && setVisible(e.isIntersecting), { rootMargin: "-1px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const render3D = webgl !== "pending" && webgl !== null;
  // keep drawing until the first frames (shaders, shadows, textures) are warmed up
  const active = visible || !ready;

  return (
    <section ref={track} id={id} aria-label={label} data-tone={tone} data-tone-early={toneEarly ? "" : undefined} className="relative" style={flow ? undefined : { height: `${length * 100}svh` }}>
      <div className={cn("sticky top-0 h-svh overflow-hidden max-md:h-lvh", className)}>
        {backdrop && <div className="pointer-events-none absolute inset-0">{backdrop}</div>}
        <div className={cn("absolute inset-0", edges === "both" ? "stage-mask" : edges === "bottom" ? "stage-mask-bottom" : undefined)}>
          {render3D && lost && <div className="absolute inset-0">{fallback}</div>}
          {render3D ? (
            <SceneCanvas
              frameloop={active ? "always" : "never"}
              style={lost ? { visibility: "hidden" } : undefined}
              onCreated={({ gl }) => {
                gl.domElement.addEventListener("webglcontextlost", () => {
                  setLost(true);
                  markStageReady(id); // never hold the page loader for it
                });
                gl.domElement.addEventListener("webglcontextrestored", () => setLost(false));
              }}
            >
              <Scene progress={progress} />
              <WarmUp
                onReady={() => {
                  setReady(true);
                  markStageReady(id);
                }}
              />
            </SceneCanvas>
          ) : (
            fallback
          )}
        </div>
        {navShade && <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[26svh] bg-gradient-to-b from-[rgba(6,10,12,0.72)] via-[rgba(6,10,12,0.4)] to-transparent" />}
        {!flow && (
          <div className="pointer-events-none relative z-10 h-full px-[var(--space-gutter)] [&_a]:pointer-events-auto [&_button]:pointer-events-auto">{children}</div>
        )}
      </div>
      {seams?.top && <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-[45svh]" style={{ background: fade("bottom", seams.top) }} />}
      {seams?.bottom && <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-[60svh]" style={{ background: fade("top", seams.bottom) }} />}
      {flow && <div className="relative z-10 -mt-[100svh] px-[var(--space-gutter)]">{children}</div>}
    </section>
  );
}
