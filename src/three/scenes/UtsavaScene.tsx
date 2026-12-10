"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Box3, Quaternion, type Interpolant, Vector3, type Group, type Object3D } from "three";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";
import { Flame } from "@/three/effects/Flame";
import { Glow } from "@/three/effects/Glow";
import { MODEL_URLS, useFitted } from "@/three/models/useFitted";
import { flameScaleOf, hideFlameCard, wickOf } from "@/three/models/diya";
import { useScrollCamera, type Key } from "@/three/journey/camera";
import type { Progress } from "@/three/journey/store";
import { makeFadeFloor } from "@/three/materials/fadeFloor";

/**
 * Chapter 5: Utsava. Dusk over still water: a lotus blooms as the visitor scrolls
 * (its baked animation is scrubbed, not played) while floating diyas drift around it.
 */
const KEYS: Key[] = [
  { t: 0.0, pos: [0, 7, 9], look: [1.2, 0, 0], fov: 36 },
  { t: 0.55, pos: [-1.5, 3.2, 6.5], look: [1.2, 0.8, 0], fov: 36 },
  { t: 1.0, pos: [-0.4, 1.6, 4.2], look: [1.2, 1.0, 0], fov: 38 },
];

const LOTUS_X = 1.2;
const tmpQ = new Quaternion();
const FLOAT_DIYA = 0.32;

function FloatingDiyas() {
  const { root } = useFitted(MODEL_URLS.diya, FLOAT_DIYA);
  hideFlameCard(root);
  const wick = wickOf(FLOAT_DIYA);
  const group = useRef<Group>(null);
  const items = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => {
        const a = (i / 9) * Math.PI * 2 + 0.3;
        const r = 2.4 + (i % 3) * 0.9;
        return { obj: clone(root), x: LOTUS_X + Math.cos(a) * r, z: Math.sin(a) * r * 0.8, phase: i * 1.7 };
      }),
    [root],
  );

  useFrame((s) => {
    const t = s.clock.elapsedTime;
    group.current?.children.forEach((c, i) => {
      const it = items[i]!;
      c.position.y = Math.sin(t * 0.8 + it.phase) * 0.03;
      c.rotation.y = t * 0.05 + it.phase;
    });
  });

  return (
    <group ref={group}>
      {items.map((it, i) => (
        <group key={i} position={[it.x, 0, it.z]}>
          <primitive object={it.obj} />
          <Flame position={wick} scale={flameScaleOf(FLOAT_DIYA) * 1.2} light={i % 3 === 0 ? 1.2 : 0} seed={i * 3.1} />
        </group>
      ))}
    </group>
  );
}


const floor = makeFadeFloor({ color: "#1A0F0A", roughness: 0.08, metalness: 0.85 }, 6, 14);

/** Lotus pads floating around the flower, gently bobbing. */
const LEAVES: { x: number; z: number; s: number; r: number }[] = [
  { x: LOTUS_X - 1.5, z: 0.6, s: 1.5, r: 0.4 },
  { x: LOTUS_X + 1.4, z: 0.9, s: 1.2, r: 2.1 },
  { x: LOTUS_X + 0.4, z: -1.6, s: 1.7, r: 4.0 },
  { x: LOTUS_X - 2.9, z: -1.2, s: 1.1, r: 1.2 },
  { x: LOTUS_X + 3.0, z: -0.6, s: 1.3, r: 5.2 },
  { x: LOTUS_X - 0.6, z: 2.4, s: 1.0, r: 3.3 },
];
function LotusLeaves() {
  const { root } = useFitted(MODEL_URLS.lotusLeaf, 1);
  const items = useMemo(() => LEAVES.map(() => clone(root)), [root]);
  const group = useRef<Group>(null);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    group.current?.children.forEach((c, i) => {
      c.position.y = 0.01 + Math.sin(t * 0.6 + i * 1.3) * 0.012;
      c.rotation.y = LEAVES[i]!.r + Math.sin(t * 0.15 + i) * 0.05;
    });
  });
  return (
    <group ref={group}>
      {LEAVES.map((l, i) => (
        <group key={i} position={[l.x, 0, l.z]} scale={l.s}>
          <primitive object={items[i]!} />
        </group>
      ))}
    </group>
  );
}

export function UtsavaScene({ progress }: { progress: Progress }) {
  const { root, animations } = useFitted(MODEL_URLS.lotus, 1.8);
  // The baked clip runs half-open cup (≈1.75 s) → full bloom (end). On top of it, a petal
  // rig folds every petal up around its own base into a tight bud; scroll releases the
  // fold while moving through the clip, so bud → cup → full bloom.
  // No AnimationMixer: each track is sampled directly for the scroll position, so the
  // pose depends on scroll alone and nothing moves by itself.
  // (Rig tuned in Blender: petals fold toward 86° from horizontal.)
  const rig = useMemo(() => {
    const clip = animations[0];
    if (!clip) return null;
    let start = Infinity;
    clip.tracks.forEach((tr) => (start = Math.min(start, tr.times[0] ?? 0)));
    const end = clip.duration;
    const channels = clip.tracks.flatMap((tr) => {
      const dot = tr.name.lastIndexOf(".");
      const node = root.getObjectByName(tr.name.slice(0, dot));
      const prop = tr.name.slice(dot + 1) as "quaternion" | "position" | "scale";
      if (!node || !(prop in node)) return [];
      return [{ node, prop, interp: (tr as unknown as { createInterpolant(): Interpolant }).createInterpolant() }];
    });
    const pose = (time: number) => {
      for (const c of channels) {
        const v = c.interp.evaluate(time);
        if (c.prop === "quaternion") c.node.quaternion.set(v[0]!, v[1]!, v[2]!, v[3]!);
        else c.node[c.prop].set(v[0]!, v[1]!, v[2]!);
      }
    };
    pose(start);
    root.updateMatrixWorld(true);
    const up = new Vector3(0, 1, 0);
    const box = new Box3();
    const pq = new Quaternion();
    const petals: { node: Object3D; axis: Vector3; angle: number }[] = [];
    new Set(channels.filter((c) => c.prop === "quaternion").map((c) => c.node)).forEach((node) => {
      if (!node.parent) return;
      const pivot = new Vector3().setFromMatrixPosition(node.matrixWorld);
      const tip = box.setFromObject(node).getCenter(new Vector3()).sub(pivot);
      if (tip.lengthSq() < 1e-12) return;
      tip.normalize();
      const elev = Math.asin(Math.min(1, Math.max(-1, tip.dot(up))));
      const axis = new Vector3().crossVectors(up, tip);
      if (axis.lengthSq() < 1e-12) return;
      axis.normalize().applyQuaternion(node.parent.getWorldQuaternion(pq).invert());
      petals.push({ node, axis, angle: Math.max(0, (86 * Math.PI) / 180 - elev) });
    });
    return { start, end, pose, petals };
  }, [animations, root]);
  const baseScale = useMemo(() => root.scale.x, [root]);
  const lastE = useRef(-1);

  useScrollCamera(progress, KEYS, {
    parallax: 0.3,
    onFrame: (t) => {
      if (!rig) return;
      // A closed bud while the section slides in; it opens once on screen (20% → 85%).
      const k = Math.min(Math.max((t - 0.2) / 0.65, 0), 1);
      const e = Math.round(k * k * (3 - 2 * k) * 1000) / 1000;
      if (e === lastE.current) return;
      lastE.current = e;
      rig.pose(rig.start + e * (rig.end - rig.start));
      const fold = Math.pow(1 - Math.min(e / 0.6, 1), 1.4);
      if (fold > 0) {
        for (const p of rig.petals) {
          tmpQ.setFromAxisAngle(p.axis, -p.angle * fold);
          p.node.quaternion.premultiply(tmpQ);
        }
      }
      // the bud also swells as it opens, so the bloom reads from the far camera
      root.scale.setScalar(baseScale * (0.7 + 0.3 * e));
    },
  });

  return (
    <>
      <primitive object={root} position={[LOTUS_X, 0.02, 0]} />
      <Glow color="#F6C77A" size={4} intensity={0.3} position={[LOTUS_X, 0.9, -0.3]} />
      <FloatingDiyas />
      <LotusLeaves />
      {/* Still, dark water */}
      <mesh rotation-x={-Math.PI / 2}>
        <circleGeometry args={[80, 64]} />
        <primitive object={floor} attach="material" />
      </mesh>
      <hemisphereLight args={["#FFC98A", "#140806", 0.7]} />
      <directionalLight position={[-6, 5, 4]} intensity={1.6} color="#FFB870" />
      <pointLight position={[LOTUS_X, 1.6, 1.2]} intensity={6} distance={6} color="#FFD8A0" />
    </>
  );
}
