"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { BufferAttribute, BufferGeometry, Color, ShaderMaterial, Vector3, type Mesh } from "three";
import { shaders } from "@/three/shaders";

/**
 * Interactive incense smoke. An invisible catcher plane at the plume's depth turns the
 * visitor's pointer into a world-space position + velocity that the vertex shader uses
 * to part and drag the smoke.
 */
export function Smoke({
  emitter,
  count = 1400,
  height = 2.2,
  size = 90,
  color = "#D9D2C4",
}: {
  emitter: [number, number, number];
  count?: number;
  height?: number;
  size?: number;
  color?: string;
}) {
  const dpr = useThree((s) => s.viewport.dpr);
  const target = useRef(new Vector3(99, 99, 99));
  const last = useRef(new Vector3(99, 99, 99));
  const stir = useRef(0);
  const catcher = useRef<Mesh>(null);

  const { geometry, material } = useMemo(() => {
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) seeds[i] = i / count + Math.random() / count;
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new BufferAttribute(new Float32Array(count * 3), 3));
    geometry.setAttribute("aSeed", new BufferAttribute(seeds, 1));
    const material = new ShaderMaterial({
      vertexShader: shaders.smoke.vertex,
      fragmentShader: shaders.smoke.fragment,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: 1 },
        uEmitter: { value: new Vector3(...emitter) },
        uPointer: { value: new Vector3(99, 99, 99) },
        uPointerVel: { value: new Vector3() },
        uStir: { value: 0 },
        uHeight: { value: height },
        uSize: { value: size },
        uColor: { value: new Color(color) },
      },
      transparent: true,
      depthWrite: false,
    });
    return { geometry, material };
  }, [count, emitter, height, size, color]);

  useFrame((state, dt) => {
    const u = material.uniforms;
    u.uTime!.value = state.clock.elapsedTime;
    u.uPixelRatio!.value = dpr;
    const p = u.uPointer!.value as Vector3;
    const v = u.uPointerVel!.value as Vector3;
    // Velocity = how fast the pointer moved through the plume (decays when still).
    v.lerp(target.current.clone().sub(last.current).multiplyScalar(dt > 0 ? 0.6 / Math.max(dt * 60, 1) : 0), 0.25);
    v.multiplyScalar(0.92);
    last.current.copy(target.current);
    p.lerp(target.current, 0.3);
    stir.current *= 0.96;
    u.uStir!.value = Math.min(stir.current, 1.2);
  });

  const onMove = (e: ThreeEvent<PointerEvent>) => {
    const d = e.point.distanceTo(target.current);
    target.current.copy(e.point);
    stir.current = Math.min(stir.current + d * 1.6, 1.4);
  };

  return (
    <>
      <points geometry={geometry} material={material} frustumCulled={false} renderOrder={10} />
      <mesh
        ref={catcher}
        position={[emitter[0], emitter[1] + height * 0.5, emitter[2]]}
        onPointerMove={onMove}
        onPointerLeave={() => target.current.set(99, 99, 99)}
      >
        <planeGeometry args={[3, height + 1]} />
        <meshBasicMaterial visible={false} />
      </mesh>
    </>
  );
}
