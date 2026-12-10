"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Billboard } from "@react-three/drei";
import { AdditiveBlending, ShaderMaterial, type Mesh, type PointLight } from "three";
import { shaders } from "@/three/shaders";

/** Shader diya flame + a flickering warm point light. */
export function Flame({
  position,
  scale = 0.3,
  light = 2,
  seed = Math.random() * 10,
  boost,
}: {
  position: [number, number, number];
  scale?: number;
  light?: number;
  seed?: number;
  /** Optional live flare 0..1 (read every frame): brightens and lifts the flame. */
  boost?: () => number;
}) {
  const lightRef = useRef<PointLight>(null);
  const flameRef = useRef<Mesh>(null);
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: shaders.flame.vertex,
        fragmentShader: shaders.flame.fragment,
        uniforms: { uTime: { value: 0 }, uSeed: { value: seed }, uIntensity: { value: 1 } },
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        toneMapped: false,
      }),
    [seed],
  );

  useFrame((s) => {
    const t = s.clock.elapsedTime;
    material.uniforms.uTime!.value = t;
    const b = boost ? boost() : 0;
    material.uniforms.uIntensity!.value = 1 + b * 0.8;
    if (flameRef.current) flameRef.current.scale.set(scale * 0.55 * (1 + b * 0.25), scale * (1 + b * 0.6), 1);
    if (lightRef.current) {
      lightRef.current.intensity = light * (1 + b * 1.5) * (0.85 + Math.sin(t * 13 + seed) * 0.06 + Math.sin(t * 7.3) * 0.08);
    }
  });

  return (
    <group position={position}>
      <Billboard>
        <mesh ref={flameRef} material={material} position={[0, scale * 0.5, 0]} scale={[scale * 0.55, scale, 1]}>
          <planeGeometry />
        </mesh>
      </Billboard>
      {light > 0 && (
        <pointLight ref={lightRef} color="#FFB45A" distance={scale * 30} decay={2} position={[0, scale * 0.4, 0]} />
      )}
    </group>
  );
}
