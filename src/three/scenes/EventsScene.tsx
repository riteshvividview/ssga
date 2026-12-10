"use client";

import { useMemo, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Vector3 } from "three";
import { Flame } from "@/three/effects/Flame";
import { Glow } from "@/three/effects/Glow";
import { MODEL_URLS, useFitted } from "@/three/models/useFitted";
import { flameScaleOf, hideFlameCard, wickOf } from "@/three/models/diya";
import { useScrollCamera, type Key } from "@/three/journey/camera";
import { flareLamp, journey, type Progress } from "@/three/journey/store";

/**
 * Gatherings: one diya in macro, the lamp every gathering begins with.
 * Click it (or choose a gathering) and the flame flares; the line drawing for the chosen
 * gathering blooms around it (DOM, behind the canvas). The scene publishes the lamp's
 * screen position and size so the drawing stays centred on it.
 */
const SIZE = 0.6;
const KEYS: Key[] = [
  { t: 0, pos: [-0.25, 0.95, 3.1], look: [-0.55, 0.3, 0], fov: 32 },
  { t: 1, pos: [-0.35, 0.7, 2.5], look: [-0.6, 0.28, 0], fov: 32 },
];

export function EventsScene({ progress }: { progress: Progress }) {
  const diya = useFitted(MODEL_URLS.diya, SIZE);
  hideFlameCard(diya.root);
  const wick = wickOf(SIZE);
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const v = useMemo(() => new Vector3(), []);
  const [hover, setHover] = useState(false);

  useScrollCamera(progress, KEYS, { parallax: 0.18 });

  useFrame((s, dt) => {
    journey.flare = Math.max(0, journey.flare - dt * 0.7);
    diya.root.rotation.y = Math.sin(s.clock.elapsedTime * 0.25) * 0.25;
    // publish the flame's screen anchor (centre of the drawing)
    v.set(wick[0], wick[1] + 0.05, wick[2]).project(camera);
    const a = journey.eventAnchor;
    a.x = ((v.x + 1) / 2) * size.width;
    a.y = ((1 - v.y) / 2) * size.height;
    a.r = Math.min(size.height * 0.46, size.width * 0.3);
    a.ok = v.z < 1;
  });

  return (
    <>
      <group
        onClick={(e) => {
          e.stopPropagation();
          flareLamp();
        }}
        onPointerOver={() => {
          setHover(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHover(false);
          document.body.style.cursor = "";
        }}
      >
        <primitive object={diya.root} />
      </group>
      <Flame position={wick} scale={flameScaleOf(SIZE) * 1.15} light={3} boost={() => Math.max(journey.flare, hover ? 0.25 : 0)} />
      <Glow color="#FFB060" size={1.5} intensity={0.35} position={[wick[0], wick[1] + 0.12, wick[2]]} />
      <hemisphereLight args={["#FFD9A8", "#120B07", 0.3]} />
      <spotLight position={[-1.5, 3.5, 2.5]} angle={0.5} penumbra={0.9} intensity={10} color="#FFCF94" />
    </>
  );
}
