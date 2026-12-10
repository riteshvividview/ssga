"use client";

import { useMemo, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { Color, DoubleSide, MeshStandardMaterial, ShaderMaterial, Vector3, type Group, type Mesh } from "three";
import { shaders } from "@/three/shaders";
import { MODEL_URLS, useFitted } from "@/three/models/useFitted";
import { journey } from "@/three/journey/store";
import { useScrollCamera, type Key } from "@/three/journey/camera";
import type { Progress } from "@/three/journey/store";

/**
 * Chapter 3: Inner Balance. A meditating figure rendered through the "sacred light"
 * shader: dissolves in from the ground once, and the seven
 * chakras wake one by one as the visitor scrolls. Press-and-hold (DOM) deepens the breath.
 */
const FIG_X = 1.7;
/** Chakra wake timing, shared with BalanceSection: level 0..7 across [START, START+SPAN]. */
export const CHAKRA_START = 0.16;
export const CHAKRA_SPAN = 0.58;
const FIG_H = 2.2;

const KEYS: Key[] = [
  { t: 0.0, pos: [-0.6, 1.3, 7.5], look: [FIG_X - 1.7, 1.15, 0], fov: 34 },
  { t: 0.5, pos: [0.4, 1.4, 5.0], look: [FIG_X - 1.1, 1.25, 0], fov: 34 },
  { t: 1.0, pos: [FIG_X - 0.3, 2.05, 2.6], look: [FIG_X - 0.55, 1.85, 0], fov: 36 },
];

/** Traditional chakra hues, softened toward the palette. Root → crown. */
const CHAKRA_COLORS = ["#C8553D", "#D9803A", "#E3B54A", "#6FA36B", "#5E9CB5", "#6C6FB3", "#B69AD8"];
/** Heights along the spine as a fraction of figure height (model includes its lotus seat). */
const CHAKRA_FRACTIONS = [0.3, 0.38, 0.47, 0.58, 0.68, 0.8, 0.95];

function useSacredMaterial(chakraPos: Vector3[]) {
  return useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: shaders.sacred.vertex,
        fragmentShader: shaders.sacred.fragment,
        // the scanned model has small holes: draw back faces too so nothing behind shows through
        side: DoubleSide,
        uniforms: {
          uTime: { value: 0 },
          uBreath: { value: 0 },
          uHeight: { value: FIG_H },
          uReveal: { value: 0 },
          uBase: { value: new Color("#183D2B") },
          uRim: { value: new Color("#E2B76A") },
          uChakraPos: { value: chakraPos },
          uChakraCol: { value: CHAKRA_COLORS.map((c) => new Color(c)) },
          uChakraLevel: { value: 0 },
        },
      }),
    [chakraPos],
  );
}


export function BalanceScene({ progress }: { progress: Progress }) {
  const { root } = useFitted(MODEL_URLS.figure, FIG_H, "height");
  const crown = useFitted(MODEL_URLS.sahasrara, 0.55);
  const crownRef = useRef<Group>(null);

  const chakraPos = useMemo(
    () => CHAKRA_FRACTIONS.map((f) => new Vector3(FIG_X, f * FIG_H, -0.05)),
    [],
  );
  const material = useSacredMaterial(chakraPos);
  const camera = useThree((st) => st.camera);
  const size = useThree((st) => st.size);
  const tmp = useMemo(() => new Vector3(), []);

  const figure = useMemo(() => {
    root.traverse((o) => {
      if ((o as Mesh).isMesh) (o as Mesh).material = material;
    });
    return root;
  }, [root, material]);

  const crownObj = useMemo(() => {
    const gold = new MeshStandardMaterial({
      color: "#E8C27A",
      emissive: "#C49A52",
      emissiveIntensity: 1.2,
      metalness: 0.6,
      roughness: 0.3,
      transparent: true,
      opacity: 0,
    });
    crown.root.traverse((o) => {
      if ((o as Mesh).isMesh) (o as Mesh).material = gold;
    });
    return { obj: crown.root, gold };
  }, [crown.root]);

  useScrollCamera(progress, KEYS, {
    parallax: 0.25,
    onFrame: (t, time) => {
      // Gentle autonomous breathing (~8 s cycle) deepened by press-and-hold.
      const auto = 0.5 - 0.5 * Math.cos((time / 8) * Math.PI * 2);
      const breath = Math.max(auto * 0.55, journey.breath);
      const u = material.uniforms;
      u.uTime!.value = time;
      u.uBreath!.value = breath;
      u.uReveal!.value = Math.min(0.35 + t / 0.15, 1);
      const level = Math.min(Math.max((t - CHAKRA_START) / CHAKRA_SPAN, 0), 1) * 7;
      // The body no longer glows per chakra: the drawn symbols (DOM) carry the meaning.
      u.uChakraLevel!.value = 0;

      // Publish each chakra's screen position for the DOM symbols and light lines.
      chakraPos.forEach((p, i) => {
        tmp.copy(p).project(camera);
        const c = journey.chakraScreen[i]!;
        c.x = ((tmp.x + 1) / 2) * size.width;
        c.y = ((1 - tmp.y) / 2) * size.height;
        c.ok = tmp.z < 1;
      });

      const crownOn = Math.min(Math.max(level - 6, 0), 1);
      crownObj.gold.opacity = crownOn;
      if (crownRef.current) {
        crownRef.current.rotation.y = time * 0.25;
        crownRef.current.position.y = FIG_H * 1.04 + Math.sin(time * 0.8) * 0.03 + breath * 0.05;
      }
    },
  });

  return (
    <>
      <group position={[FIG_X, 0, 0]}>
        <primitive object={figure} />
      </group>
      <group ref={crownRef} position={[FIG_X, FIG_H * 1.04, -0.05]}>
        <primitive object={crownObj.obj} position={[0, -0.12, 0]} />
      </group>
      <ambientLight intensity={0.3} />
    </>
  );
}
