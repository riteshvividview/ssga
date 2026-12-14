"use client";

import { useMemo } from "react";
import { BackSide, Color, LinearSRGBColorSpace, ShaderMaterial, Vector3 } from "three";
import { shaders } from "@/three/shaders";

/** A colour kept as raw sRGB values (the sky writes them straight to the screen). */
export const raw = (hex: string) => new Color().setStyle(hex, LinearSRGBColorSpace);

export function makeSkyMaterial() {
  return new ShaderMaterial({
    vertexShader: shaders.sky.vertex,
    fragmentShader: shaders.sky.fragment,
    side: BackSide,
    depthWrite: false,
    toneMapped: false,
    uniforms: {
      uTop: { value: raw("#05080f") },
      uMid: { value: raw("#0b1420") },
      uHorizon: { value: raw("#18242c") },
      uHill: { value: raw("#070b0f") },
      uSunColor: { value: raw("#ffb765") },
      uSunDir: { value: new Vector3(0, 0.05, -1) },
      uSun: { value: 0 },
      uStars: { value: 0 },
      uCloud: { value: 0 },
      uHills: { value: 1 },
      uTime: { value: 0 },
    },
  });
}

export function Sky({ material }: { material: ShaderMaterial }) {
  const key = useMemo(() => material.uuid, [material]);
  return (
    <mesh key={key} material={material} frustumCulled={false} renderOrder={-10}>
      <sphereGeometry args={[1, 48, 32]} />
    </mesh>
  );
}
