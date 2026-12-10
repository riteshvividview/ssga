"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  AdditiveBlending,
  Box3,
  Color,
  DoubleSide,
  Group,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  ShaderMaterial,
  Object3D,
  Quaternion,
  Vector3,
  type Material,
} from "three";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";
import { MODEL_URLS, useFitted } from "@/three/models/useFitted";
import { flameScaleOf, hideFlameCard, wickOf } from "@/three/models/diya";
import { Flame } from "@/three/effects/Flame";
import { CloudPass } from "@/three/effects/CloudPass";
import { useScrollCamera, type Key } from "@/three/journey/camera";
import type { Progress } from "@/three/journey/store";

/**
 * Hero: inside the yoga hall. Daylight falls through the oculus in the roof as a single
 * hard sun with real shadows; the cone of light is the model's own volumetric mesh drawn
 * as soft additive haze. Two people sit in practice on the ring of mats, breathing.
 * Leaves sway in the shaft of light.
 *
 * Scroll: wide view of the hall → drift past the meditating man → rise along the trunk →
 * look up through the canopy and push the lens into the oculus → fly into clouds, which the page carries
 * into the next (ivory) chapter. The camera never leaves the interior until the light
 * has filled the frame, so no set edge is ever seen.
 *
 * Model space (fitted to 18, group at x = 4): deck y = 4.2, roof y = 9.9,
 * hall x ∈ [-4.6, 12.6], z ∈ [-8.2, 9]. Oculus ≈ (4.2, 9.9, 0.9); sun lands ≈ (4.1, 4.3, -3.4).
 * Ring mats (centres, x,z): (1.7, 5.9) man · (8.2, 4.7) woman.
 */
const KEYS: Key[] = [
  { t: 0.0, pos: [-3.4, 5.9, 7.6], look: [2.4, 7.0, -2.4], fov: 56 },
  // Low and close beside him: his profile in the foreground, the lit tree beyond
  { t: 0.3, pos: [-0.5, 5.3, 8.3], look: [2.6, 5.0, 4.2], fov: 46 },
  // Rising along the trunk
  { t: 0.56, pos: [2.0, 6.2, 3.8], look: [4.0, 9.2, 0.6], fov: 54 },
  // Under the canopy, looking up through the leaves at the oculus
  { t: 0.78, pos: [2.7, 6.6, 3.0], look: [4.2, 10.4, 0.9], fov: 58 },
  // Lens pushes into the circle of daylight: leaves pass as silhouettes, then only light
  { t: 1.0, pos: [3.4, 7.4, 2.1], look: [4.2, 10.6, 0.9], fov: 14 },
];

const TIME = { value: 0 };

/**
 * REVERTIBLE (client request 2026-12-10): the model's own light shaft lands on the floor
 * behind the tree (≈ 4.1, 4.3, -3.4). With this on, the shaft and the sun are swung about
 * the oculus to land on the tree's base instead. Set to false to restore the original aim.
 */
const AIM_SHAFT_AT_TREE = false;
const SHAFT_TARGET = new Vector3(4.0, 4.2, -0.7);

/**
 * Shaft of daylight: additive, brightest where we look straight through the cone and
 * dissolving toward its silhouette, so the mesh never reads as a hard-edged solid.
 * A slow shimmer keeps the air alive.
 */
const SHAFT = new ShaderMaterial({
  transparent: true,
  depthWrite: false,
  blending: AdditiveBlending,
  side: DoubleSide,
  uniforms: {
    uColor: { value: new Color("#dcebff") },
    uStrength: { value: 0.32 },
    uFloor: { value: 4.2 },
    uRoof: { value: 9.9 },
    uTime: TIME,
  },
  vertexShader: /* glsl */ `
    varying vec3 vN; varying vec3 vW;
    void main() {
      vec4 w = modelMatrix * vec4(position, 1.0);
      vW = w.xyz;
      vN = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,
  fragmentShader: /* glsl */ `
    uniform vec3 uColor; uniform float uStrength; uniform float uFloor; uniform float uRoof; uniform float uTime;
    varying vec3 vN; varying vec3 vW;
    void main() {
      vec3 v = normalize(cameraPosition - vW);
      float face = pow(abs(dot(normalize(vN), v)), 1.6);
      float h = smoothstep(uFloor, uFloor + 2.2, vW.y) * (1.0 - smoothstep(uRoof - 0.6, uRoof, vW.y));
      // drifting dust-light: slow bands moving down the shaft
      float shimmer = 0.85 + 0.15 * sin(vW.y * 2.3 - uTime * 0.6 + sin(vW.x * 1.7 + uTime * 0.3));
      gl_FragColor = vec4(uColor * face * h * uStrength * shimmer, 1.0);
    }`,
});

/** Leaves: wind sway in the vertex shader, stronger toward the outer canopy. */
function addSway(mat: Material) {
  if (mat.userData.sway) return;
  mat.userData.sway = true;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = TIME;
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nuniform float uTime;")
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        vec4 swW = modelMatrix * vec4(transformed, 1.0);
        float reach = clamp(length(swW.xz - vec2(4.0, -0.2)) / 3.5, 0.0, 1.0);
        float gust = 0.6 + 0.4 * sin(uTime * 0.35);
        vec3 sway = vec3(
          sin(uTime * 1.4 + swW.x * 1.3 + swW.y * 0.7),
          sin(uTime * 1.9 + swW.z * 1.6) * 0.5,
          cos(uTime * 1.2 + swW.z * 1.1 + swW.x * 0.6)
        ) * 0.035 * gust * (0.35 + reach);
        transformed += (inverse(mat3(modelMatrix)) * sway);`,
      );
  };
  mat.needsUpdate = true;
}

/**
 * Breathing: a slow swell of the chest and shoulders along the surface normal, in a band
 * of the figure's height (world space). ~5 s per breath, like quiet pranayama.
 */
function addBreath(mat: Material, y0: number, y1: number, amount: number, phase: number) {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = TIME;
    shader.uniforms.uY0 = { value: y0 };
    shader.uniforms.uY1 = { value: y1 };
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nuniform float uTime; uniform float uY0; uniform float uY1;")
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        vec4 brW = modelMatrix * vec4(transformed, 1.0);
        float hh = (brW.y - uY0) / (uY1 - uY0);
        float chest = smoothstep(0.42, 0.58, hh) * (1.0 - smoothstep(0.74, 0.84, hh));
        float breath = 0.5 + 0.5 * sin(uTime * 1.25 + ${phase.toFixed(2)});
        vec3 nW = normalize(mat3(modelMatrix) * objectNormal);
        vec3 push = nW * chest * breath * ${amount.toFixed(4)} + vec3(0.0, 1.0, 0.0) * smoothstep(0.55, 0.9, hh) * breath * ${(amount * 0.6).toFixed(4)};
        transformed += inverse(mat3(modelMatrix)) * push;`,
      );
  };
  mat.needsUpdate = true;
}

type Layout = {
  sunFrom: Vector3;
  sunTo: Vector3;
  roofY: number;
  holeCenter: Vector3;
  mats: { m: Object3D; p: Vector3 }[];
};

function prepareHall(root: Object3D): Layout {
  root.updateMatrixWorld(true);
  const coneTop: Vector3[] = [];
  const coneBottom: Vector3[] = [];
  let roofY = -Infinity;
  const mats: { m: Object3D; p: Vector3 }[] = [];
  const cones: Object3D[] = [];

  root.traverse((o) => {
    const mesh = o as Mesh;
    if (!mesh.isMesh) return;
    const name = mesh.name;
    if (/^Volumetric/.test(name)) {
      mesh.material = SHAFT;
      cones.push(mesh);
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      mesh.renderOrder = 10;
      // Sample the cone's axis from its vertices (world space) to aim the sun along it
      const pos = mesh.geometry.attributes.position!;
      const pts: Vector3[] = [];
      for (let i = 0; i < pos.count; i++) pts.push(new Vector3().fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld));
      const ys = pts.map((p) => p.y);
      const hi = Math.max(...ys);
      const lo = Math.min(...ys);
      coneTop.push(...pts.filter((p) => p.y > hi - 0.3));
      coneBottom.push(...pts.filter((p) => p.y < lo + 0.6));
      return;
    }
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    const mat = mesh.material as Material & { shadowSide?: number };
    if (/Structures/.test(name)) {
      // Walls/roof are single planes: shadow from both sides so the roof truly blocks the sun
      mat.shadowSide = DoubleSide;
      roofY = Math.max(roofY, new Box3().setFromObject(mesh).max.y);
    }
    if (/Old_tree.*styrofoam/i.test(name)) addSway(mat);
    if (/Yoga_mat/.test(name)) mats.push({ m: mesh, p: new Box3().setFromObject(mesh).getCenter(new Vector3()) });
  });

  const avg = (a: Vector3[]) => a.reduce((s, p) => s.add(p), new Vector3()).divideScalar(Math.max(a.length, 1));
  const holeCenter = avg(coneTop);
  let floorSpot = avg(coneBottom);

  if (AIM_SHAFT_AT_TREE) {
    // Swing the shaft (both cone meshes) about the oculus so it lands on the tree, not the
    // floor behind it; the sun follows the same axis so the tree is truly lit by it.
    const from = floorSpot.clone().sub(holeCenter).normalize();
    const to = SHAFT_TARGET.clone().sub(holeCenter).normalize();
    const R = new Matrix4().makeRotationFromQuaternion(new Quaternion().setFromUnitVectors(from, to));
    const pivot = new Matrix4().makeTranslation(holeCenter.x, holeCenter.y, holeCenter.z)
      .multiply(R)
      .multiply(new Matrix4().makeTranslation(-holeCenter.x, -holeCenter.y, -holeCenter.z));
    for (const cone of cones) {
      const world = pivot.clone().multiply(cone.matrixWorld);
      const local = cone.parent!.matrixWorld.clone().invert().multiply(world);
      local.decompose(cone.position, cone.quaternion, cone.scale);
      cone.updateMatrixWorld(true);
    }
    floorSpot = SHAFT_TARGET.clone();
  }
  const dir = holeCenter.clone().sub(floorSpot).normalize();
  return { sunFrom: holeCenter.clone().addScaledVector(dir, 30), sunTo: floorSpot, roofY, holeCenter, mats };
}

const nearestMat = (mats: Layout["mats"], x: number, z: number) =>
  [...mats].sort((a, b) => Math.hypot(a.p.x - x, a.p.z - z) - Math.hypot(b.p.x - x, b.p.z - z))[0]?.m ?? null;

function Practitioner({
  url,
  height,
  mat,
  tree,
  turn = 0,
  phase,
  restyle,
}: {
  url: string;
  height: number;
  mat: Object3D;
  tree: Vector3;
  turn?: number;
  phase: number;
  restyle?: () => Material;
}) {
  const { root } = useFitted(url, height, "height");
  const group = useRef<Group>(null);
  const place = useMemo(() => {
    const box = new Box3().setFromObject(mat);
    const c = box.getCenter(new Vector3());
    return { pos: [c.x, box.max.y, c.z] as const, rot: Math.atan2(tree.x - c.x, tree.z - c.z) + turn };
  }, [mat, tree, turn]);

  useLayoutEffect(() => {
    const y0 = place.pos[1];
    const shared = restyle?.();
    root.traverse((o) => {
      const m = o as Mesh;
      if (!m.isMesh) return;
      const material = shared ?? (m.material as Material).clone();
      addBreath(material, y0, y0 + height, height * 0.012, phase);
      m.material = material;
      m.castShadow = true;
      m.receiveShadow = true;
    });
  }, [root, place, height, phase, restyle]);

  useLayoutEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      const w = window as unknown as { __people?: Record<string, unknown> };
      w.__people = { ...w.__people, [url]: { group: group.current, base: place.rot } };
    }
  }, [url, place]);

  return (
    <group ref={group} position={[...place.pos]} rotation={[0, place.rot, 0]}>
      <primitive object={root} />
    </group>
  );
}

const DIYA = 0.2;
const DIYA_COUNT = 12; // evenly spaced; every third carries a real light (4 lights)
const PIT = { x: 3.95, z: 0.45, r: 4.35 }; // grass pit around the tree, deck level 4.2

/**
 * Brass diyas evenly spaced in a ring at the edge of the tree's pit. Only every third
 * carries a real light (each point light adds cost to every material in the scene; too
 * many lose the WebGL context on integrated GPUs).
 */
function HallDiyas() {
  const { root } = useFitted(MODEL_URLS.diya, DIYA);
  const wick = wickOf(DIYA);
  const items = useMemo(() => {
    hideFlameCard(root);
    const ring = Array.from({ length: DIYA_COUNT }, (_, i) => {
      const a = (i / DIYA_COUNT) * Math.PI * 2 + 0.2;
      return [PIT.x + Math.cos(a) * PIT.r, PIT.z + Math.sin(a) * PIT.r] as [number, number];
    });
    return ring.map(([x, z], i) => ({ obj: clone(root), x, z, rot: Math.atan2(PIT.x - x, PIT.z - z), i }));
  }, [root]);

  return (
    <>
      {items.map((it) => (
        <group key={it.i} position={[it.x, 4.2, it.z]} rotation={[0, it.rot, 0]}>
          <primitive object={it.obj} />
          <Flame
            position={wick}
            scale={flameScaleOf(DIYA) * 1.25}
            light={it.i % 3 === 0 ? 3.2 : 0}
            seed={it.i * 2.7}
          />
        </group>
      ))}
    </>
  );
}

/**
 * Practitioners around the tree. `at` is the ring mat (x, z) they sit on; `turn` corrects
 * each model's own forward axis so everyone faces the tree. The saree woman is a rigged
 * Mixamo character posed into sukhasana in Blender (pose baked into the mesh).
 */
type Person = { url: string; at: [number, number]; height: number; turn: number; phase: number; cotton?: boolean };
const PEOPLE: Person[] = [
  { url: MODEL_URLS.man, at: [1.7, 5.9], height: 1.0, turn: -Math.PI / 2, phase: 0 },
  { url: MODEL_URLS.sareeWoman, at: [-1.6, 2.9], height: 0.92, turn: 0, phase: 1.3 },
  { url: MODEL_URLS.seated, at: [8.2, 4.7], height: 0.95, turn: 0, phase: 2.1, cotton: true },
];

/** The seated woman ships untextured: undyed cotton, matte, slightly warm. */
const cottonMaterial = () => new MeshStandardMaterial({ color: "#d6ccbb", roughness: 0.93, metalness: 0 });

function HallLights({ layout, sunTarget }: { layout: Layout; sunTarget: Object3D }) {
  const span = 22;
  return (
    <>
      {/* Sky beyond the oculus: high enough that the camera can rise through the opening into it */}
      <mesh position={[layout.holeCenter.x, layout.roofY + 4, layout.holeCenter.z]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[80, 80]} />
        <meshBasicMaterial color="#bfe3f3" side={DoubleSide} toneMapped={false} />
      </mesh>

      {/* Sun through the oculus: the only hard light. Roof and walls block it everywhere else. */}
      <directionalLight
        position={layout.sunFrom.toArray()}
        intensity={4.2}
        color="#fff3e2"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0015}
        shadow-normalBias={0.06}
        shadow-camera-left={-span}
        shadow-camera-right={span}
        shadow-camera-top={span}
        shadow-camera-bottom={-span}
        shadow-camera-near={1}
        shadow-camera-far={80}
        target={sunTarget}
      />
      <primitive object={sunTarget} />

      {/* Cool skylight bounce: soft, shadowless, keeps the hall readable but dim */}
      <hemisphereLight args={["#c3ccd4", "#6e5a44", 1.25]} />
      <ambientLight intensity={0.18} color="#ffe2bf" />
      <pointLight
        position={[layout.holeCenter.x, layout.roofY - 1.5, layout.holeCenter.z]}
        intensity={8}
        distance={14}
        decay={1.6}
        color="#dfeeff"
      />
      {/* Warm low fill near the man, so his face and kurta read in the close pass */}
      <pointLight position={[0.2, 5.6, 7.2]} intensity={1.6} distance={4} decay={2} color="#ffd9ad" />
    </>
  );
}

export function HeroScene({ progress }: { progress: Progress }) {
  const { root } = useFitted(MODEL_URLS.barn, 18);
  const { scene } = useThree();
  const hallRef = useRef<Group>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  useLayoutEffect(() => {
    if (hallRef.current) setLayout(prepareHall(hallRef.current));
  }, [root]);
  const tree = useMemo(() => new Vector3(4, 0, 0), []);
  const sunTarget = useMemo(() => {
    const t = new Object3D();
    if (layout) t.position.copy(layout.sunTo);
    return t;
  }, [layout]);
  // Each practitioner sits on the nearest ring mat, facing the tree
  const seated = useMemo(() => {
    if (!layout) return [];
    return PEOPLE.map((p) => ({ ...p, mat: nearestMat(layout.mats, p.at[0], p.at[1]) }));
  }, [layout]);

  useFrame((_, dt) => {
    TIME.value += Math.min(dt, 0.1);
  });
  // Clouds gather as the lens pushes into the oculus and resolve into the next chapter's ivory
  const cover = useMemo(() => ({ value: 0 }), []);
  useScrollCamera(progress, KEYS, {
    parallax: 0.3,
    // opening: the hall eases in from a little higher and further back, slightly wider
    intro: { offset: [0.6, 0.9, 2.4], look: [0, 0.4, 0], fov: 6, duration: 3.2 },
    onFrame: (t) => {
      const x = Math.min(Math.max((t - 0.7) / 0.28, 0), 1);
      cover.value = x * x * (3 - 2 * x);
    },
  });

  useLayoutEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      (window as unknown as { __hero?: unknown }).__hero = { layout, scene };
    }
  }, [layout, scene]);

  return (
    <>
      <group ref={hallRef} position={[4, 0, 0]}>
        <primitive object={root} />
      </group>
      {layout && <HallLights layout={layout} sunTarget={sunTarget} />}
      {layout && <HallDiyas />}
      <CloudPass cover={cover} />
      {seated.map(
        (p) =>
          p.mat && (
            <Practitioner
              key={p.url}
              url={p.url}
              height={p.height}
              mat={p.mat}
              tree={tree}
              turn={p.turn}
              phase={p.phase}
              restyle={p.cotton ? cottonMaterial : undefined}
            />
          ),
      )}
    </>
  );
}
