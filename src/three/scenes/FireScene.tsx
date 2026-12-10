"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { Flame } from "@/three/effects/Flame";
import { Glow } from "@/three/effects/Glow";
import { Smoke } from "@/three/effects/Smoke";
import { MODEL_URLS, useFitted } from "@/three/models/useFitted";
import { flameScaleOf, hideFlameCard, wickOf } from "@/three/models/diya";
import { useScrollCamera, type Key } from "@/three/journey/camera";
import type { Progress } from "@/three/journey/store";
import { makeFadeFloor } from "@/three/materials/fadeFloor";

/**
 * Chapter 4: Sacred Fire. A dark stone altar in macro: the diya's living flame, incense
 * smoke the visitor can part with the cursor, and a temple bell that swings when touched.
 */
const DIYA: [number, number, number] = [-1.1, 0, 0.1];
const INCENSE: [number, number, number] = [0.35, 0, 0.25];
const DIYA_SIZE = 0.55;
const BELL: [number, number, number] = [1.55, 0.55, -0.5];

const KEYS: Key[] = [
  { t: 0.0, pos: [0, 1.1, 5.2], look: [0.1, 0.6, 0], fov: 34 },
  { t: 0.3, pos: [-1.35, 0.55, 1.35], look: [-1.05, 0.32, 0.1], fov: 34 },
  { t: 0.62, pos: [0.2, 1.35, 3.0], look: [0.38, 1.25, 0.25], fov: 36 },
  { t: 1.0, pos: [1.0, 1.45, 2.1], look: [1.5, 1.25, -0.5], fov: 36 },
];

function Bell() {
  const { root, size } = useFitted(MODEL_URLS.bell, 1.5, "height");
  const pivot = useRef<Group>(null);
  const swing = useRef({ angle: 0, vel: 0 });

  useFrame((_, dt) => {
    const s = swing.current;
    // Damped pendulum.
    s.vel += -s.angle * 18 * dt;
    s.vel *= Math.exp(-dt * 0.9);
    s.angle += s.vel * dt;
    if (pivot.current) pivot.current.rotation.z = s.angle;
  });

  const strike = () => {
    swing.current.vel += 1.6 * (swing.current.angle >= 0 ? 1 : -1) || 1.6;
  };

  return (
    // Pivot at the top so the bell swings from its hook.
    <group ref={pivot} position={[BELL[0], BELL[1] + size.y, BELL[2]]}>
      <group position={[0, -size.y, 0]} onPointerEnter={strike} onClick={strike}>
        <primitive object={root} />
      </group>
    </group>
  );
}

const floor = makeFadeFloor({ color: "#2A1D15", roughness: 0.75, metalness: 0.1 }, 2.5, 6.5);

export function FireScene({ progress }: { progress: Progress }) {
  const diya = useFitted(MODEL_URLS.diya, DIYA_SIZE);
  hideFlameCard(diya.root);
  const wick = wickOf(DIYA_SIZE);
  const incense = useFitted(MODEL_URLS.incense, 0.75, "height");
  useScrollCamera(progress, KEYS, { parallax: 0.12 });

  return (
    <>
      <primitive object={diya.root} position={DIYA} />
      <Flame position={[DIYA[0] + wick[0], wick[1], DIYA[2] + wick[2]]} scale={flameScaleOf(DIYA_SIZE) * 1.1} light={3} />
      <Glow color="#FFB060" size={1.4} intensity={0.35} position={[DIYA[0] + wick[0], wick[1] + 0.12, DIYA[2] + wick[2]]} />

      <primitive object={incense.root} position={INCENSE} />
      <Smoke emitter={[INCENSE[0], incense.size.y * 0.98, INCENSE[2]]} height={2.4} />

      <Bell />

      {/* Stone altar slab */}
      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <circleGeometry args={[30, 48]} />
        <primitive object={floor} attach="material" />
      </mesh>
      <hemisphereLight args={["#FFD9A8", "#120B07", 0.35]} />
      <spotLight position={[-2, 4, 3]} angle={0.5} penumbra={0.9} intensity={18} color="#FFCF94" />
    </>
  );
}
