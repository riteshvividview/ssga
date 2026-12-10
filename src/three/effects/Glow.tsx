"use client";

import { forwardRef, useMemo } from "react";
import { Billboard } from "@react-three/drei";
import { AdditiveBlending, Color, ShaderMaterial, type Mesh } from "three";
import { shaders } from "@/three/shaders";

export function makeGlowMaterial(color: string, intensity = 1) {
  return new ShaderMaterial({
    vertexShader: shaders.glow.vertex,
    fragmentShader: shaders.glow.fragment,
    uniforms: { uColor: { value: new Color(color) }, uIntensity: { value: intensity } },
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    toneMapped: false,
  });
}

/** Camera-facing additive halo. Animate via ref.material.uniforms.uIntensity. */
export const Glow = forwardRef<
  Mesh,
  { color?: string; size?: number; intensity?: number; position?: [number, number, number]; depthTest?: boolean }
>(function Glow({ color = "#F3D9A4", size = 1, intensity = 1, position, depthTest = true }, ref) {
  const material = useMemo(() => {
    const m = makeGlowMaterial(color, intensity);
    m.depthTest = depthTest;
    return m;
  }, [color, intensity, depthTest]);
  return (
    <Billboard position={position}>
      <mesh ref={ref} material={material} scale={size} renderOrder={5}>
        <planeGeometry />
      </mesh>
    </Billboard>
  );
});
