"use client";

import { useState } from "react";
import { NoToneMapping } from "three";
import SceneCanvas from "@/three/canvas/SceneCanvas";
import { WarmUp } from "@/three/canvas/WarmUp";
import { PetalScene } from "@/three/petals/PetalScene";
import { markStageReady } from "@/three/readiness";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";

/**
 * One canvas for the whole page, fixed over the photographs (z 20) and under the text (z 30):
 * petals pass in front of pictures, never in front of words.
 */
export function PetalCanvas() {
  const webgl = useWebGLSupport();
  const [lost, setLost] = useState(false);
  if (webgl === "pending" || webgl === null) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-20 h-lvh">
      <SceneCanvas
        orthographic
        camera={{ position: [0, 0, 1000], near: 1, far: 2000, zoom: 1 }}
        shadows={false}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none", visibility: lost ? "hidden" : undefined }}
        onCreated={({ gl }) => {
          gl.toneMapping = NoToneMapping; // flower colours stay pure
          gl.domElement.addEventListener("webglcontextlost", () => {
            setLost(true);
            markStageReady("petals");
          });
          gl.domElement.addEventListener("webglcontextrestored", () => setLost(false));
        }}
      >
        <PetalScene />
        <WarmUp onReady={() => markStageReady("petals")} />
      </SceneCanvas>
    </div>
  );
}
