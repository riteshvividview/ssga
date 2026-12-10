"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";

/**
 * Rendered inside the scene's Suspense boundary, so it only mounts once every model of
 * the scene has loaded. It pre-compiles all shaders, lets a few frames draw (shadow maps,
 * texture uploads), then reports the stage ready.
 */
export function WarmUp({ onReady, frames = 3 }: { onReady: () => void; frames?: number }) {
  const { gl, scene, camera } = useThree();
  const count = useRef(0);
  const done = useRef(false);
  const compiled = useRef(false);
  // compile every shader in parallel on the GPU driver (KHR_parallel_shader_compile)
  // instead of one by one on the main thread during the first frames
  useEffect(() => {
    let live = true;
    gl.compileAsync(scene, camera).finally(() => live && (compiled.current = true));
    return () => {
      live = false;
    };
  }, [gl, scene, camera]);
  useFrame(() => {
    if (done.current || !compiled.current) return;
    if (++count.current >= frames) {
      done.current = true;
      onReady();
    }
  });
  return null;
}
