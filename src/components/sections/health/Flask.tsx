"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { Color, Group, InstancedMesh, MeshPhysicalMaterial, Object3D, Vector2 } from "three";
import SceneCanvas from "@/three/canvas/SceneCanvas";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { still } from "../inner/gl";

/*
 * A glass flask of water with pH indicator in it: the liquid takes the colour of the value on the
 * scale, bubbles rise through it and the flask turns slowly in the light.
 */
const cone = (y: number) => 1.0 - (0.65 * (y + 0.95)) / 1.5;
const GLASS = [
  [0, -1], [0.94, -1], [1.0, -0.95], [0.35, 0.55], [0.3, 0.62], [0.3, 1.2], [0.36, 1.24], [0.33, 1.26], [0.27, 1.2], [0.27, 0.62], [0.32, 0.55], [0.97, -0.94], [0.92, -0.97], [0, -0.97],
].map(([x, y]) => new Vector2(x, y));
const TOP = 0.1;
const LIQUID = [[0, -0.955], [0.9, -0.955], [0.95, -0.91], [cone(TOP) - 0.05, TOP], [0, TOP]].map(([x, y]) => new Vector2(x, y));
const BUBBLES = 28;

function Flask({ tint }: { tint: React.RefObject<[number, number, number]> }) {
  const group = useRef<Group>(null);
  const liquid = useRef<MeshPhysicalMaterial>(null);
  const bubbles = useRef<InstancedMesh>(null);
  const seeds = useMemo(() => Array.from({ length: BUBBLES }, (_, i) => [Math.sin(i * 12.9) * 0.5 + 0.5, Math.sin(i * 78.2) * 0.5 + 0.5, Math.sin(i * 39.4) * 0.5 + 0.5]), []);
  const dummy = useMemo(() => new Object3D(), []);
  const target = useMemo(() => new Color(), []);
  const calm = useMemo(() => still(), []);

  useFrame(({ clock }) => {
    const t = calm ? 0 : clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = t * 0.25;
      group.current.position.y = Math.sin(t * 0.8) * 0.04;
    }
    const g = tint.current;
    if (liquid.current && g) {
      target.setRGB(g[0], g[1], g[2]).convertSRGBToLinear();
      liquid.current.color.lerp(target, 0.06);
      liquid.current.attenuationColor.lerp(target, 0.06);
    }
    const b = bubbles.current;
    if (!b) return;
    seeds.forEach(([a, r, s], i) => {
      const k = (t * (0.12 + s * 0.12) + a) % 1;
      const y = -0.9 + k * (TOP + 0.85);
      const rad = (cone(y) - 0.15) * Math.sqrt(r);
      const ang = a * 6.283 + Math.sin(t + i) * 0.3;
      dummy.position.set(Math.cos(ang) * rad, y, Math.sin(ang) * rad);
      dummy.scale.setScalar((0.018 + s * 0.03) * (k < 0.92 ? 1 : (1 - k) / 0.08));
      dummy.updateMatrix();
      b.setMatrixAt(i, dummy.matrix);
    });
    b.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={group}>
      <mesh renderOrder={2}>
        <latheGeometry args={[GLASS, 96]} />
        <meshPhysicalMaterial transmission={1} thickness={0.25} roughness={0.04} ior={1.5} clearcoat={1} color="#ffffff" transparent opacity={1} envMapIntensity={1.4} />
      </mesh>
      <mesh renderOrder={1}>
        <latheGeometry args={[LIQUID, 96]} />
        <meshPhysicalMaterial ref={liquid} transmission={0.75} thickness={1.4} roughness={0.12} ior={1.33} color="#7fc241" attenuationColor="#7fc241" attenuationDistance={0.9} />
      </mesh>
      <instancedMesh ref={bubbles} args={[undefined, undefined, BUBBLES]}>
        <sphereGeometry args={[1, 12, 10]} />
        <meshPhysicalMaterial color="#ffffff" transmission={0.6} roughness={0} transparent opacity={0.8} />
      </instancedMesh>
    </group>
  );
}

export function FlaskCanvas({ tint }: { tint: React.RefObject<[number, number, number]> }) {
  const webgl = useWebGLSupport();
  const [lost, setLost] = useState(false);
  if (webgl === "pending" || webgl === null) return null;
  return (
    <SceneCanvas
      shadows={false}
      camera={{ fov: 30, position: [0, 0.9, 6.2], near: 0.1, far: 50 }}
      onCreated={({ gl, camera }) => {
        camera.lookAt(0, 0.1, 0);
        gl.domElement.addEventListener("webglcontextlost", () => setLost(true));
        gl.domElement.addEventListener("webglcontextrestored", () => setLost(false));
      }}
      style={{ visibility: lost ? "hidden" : undefined }}
    >
      <ambientLight intensity={0.6} color="#fff4dc" />
      <directionalLight position={[3, 4, 3]} intensity={2.2} color="#ffe6b8" />
      <Environment resolution={128}>
        <color attach="background" args={["#f1ead6"]} />
        <Lightformer form="circle" intensity={4} color="#fff1d0" position={[3, 3, 3]} scale={3} />
        <Lightformer form="rect" intensity={2.5} color="#fffaf0" position={[-4, 1, 1]} scale={[3, 7, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#cfe3c2" position={[0, 4, -4]} scale={[8, 2, 1]} />
      </Environment>
      <Flask tint={tint} />
      <ContactShadows position={[0, -1.02, 0]} opacity={0.3} scale={4} blur={2.4} far={2} color="#3b4a2a" />
    </SceneCanvas>
  );
}
