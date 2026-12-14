"use client";

import { Suspense, useMemo, type ReactNode } from "react";
import { Canvas, type CanvasProps } from "@react-three/fiber";
import { AdaptiveDpr, PerformanceMonitor } from "@react-three/drei";
import { ACESFilmicToneMapping, SRGBColorSpace } from "three";
import { detectDeviceTier } from "@/lib/webgl";

type SceneCanvasProps = Omit<CanvasProps, "children"> & { children: ReactNode };

const DPR_BY_TIER = { low: [1, 1.25], mid: [1, 1.5], high: [1, 2] } as const;

/**
 * Shared Canvas: transparent (the page colour shows through), filmic tone mapping,
 * tiered DPR, adaptive quality. Client-only — mount through <Stage>.
 */
export default function SceneCanvas({ children, onCreated, ...props }: SceneCanvasProps) {
  const tier = useMemo(() => detectDeviceTier(), []);

  return (
    <Canvas
      dpr={[...DPR_BY_TIER[tier]]}
      gl={{
        antialias: tier !== "low",
        alpha: true,
        powerPreference: "high-performance",
        toneMapping: ACESFilmicToneMapping,
        toneMappingExposure: 1,
        outputColorSpace: SRGBColorSpace,
      }}
      shadows={tier !== "low"}
      camera={{ fov: 35, near: 0.05, far: 200, position: [0, 2, 10] }}
      eventPrefix="client"
      onCreated={(state) => {
        performance.mark("canvas-created");
        onCreated?.(state);
      }}
      {...props}
    >
      <PerformanceMonitor>
        <AdaptiveDpr pixelated={false} />
        <Suspense fallback={null}>{children}</Suspense>
      </PerformanceMonitor>
    </Canvas>
  );
}
