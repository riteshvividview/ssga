"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF, useTexture } from "@react-three/drei";
import {
  CatmullRomCurve3,
  Color,
  DoubleSide,
  Group,
  InstancedBufferAttribute,
  InstancedMesh,
  MathUtils,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  NoColorSpace,
  ShaderMaterial,
  TubeGeometry,
  Vector2,
  Vector3,
} from "three";
import { shaders } from "@/three/shaders";
import { DRACO_PATH, MODEL_URLS, useFitted } from "@/three/models/useFitted";
import { seeded } from "@/three/models/foliage";
import { journey, type Progress } from "@/three/journey/store";

/**
 * Our Master, opening. Sadguruji's portrait in light that falls through leaves.
 * Scrolling sinks it into shade and a conch turns up out of the dark for the opening verse.
 * Peepal branches hang at both sides and part as the reader scrolls.
 */
const PORTRAIT = "/images/our-master/sadguruji-portrait.jpg";

function Portrait({ progress, shift = 0 }: { progress: Progress; shift?: number }) {
  const map = useTexture(PORTRAIT);
  const size = useThree((s) => s.size);
  const material = useMemo(() => {
    map.colorSpace = NoColorSpace; // drawn as is, untouched by the tone mapping
    map.needsUpdate = true;
    return new ShaderMaterial({
      vertexShader: shaders.portrait.vertex,
      fragmentShader: shaders.portrait.fragment,
      depthWrite: false,
      transparent: true, // fades to nothing, so the drawing behind the canvas shows
      toneMapped: false,
      uniforms: {
        uMap: { value: map },
        uView: { value: new Vector2(1, 1) },
        uFocus: { value: new Vector2(0.5, 0.66) },
        uScale: { value: 1 },
        uTime: { value: 0 },
        uOpen: { value: 0 },
        uFade: { value: 1 },
      },
    });
  }, [map]);
  const open = useRef(0);
  useFrame(({ clock }, dt) => {
    const u = material.uniforms;
    u.uView!.value.set(size.width, size.height);
    const tall = size.width < size.height;
    const t = progress.value;
    // the portrait comes out of the shade once the loader has lifted
    if (journey.revealedAt !== null) open.current = Math.min(1, open.current + Math.min(dt, 0.05) / 2.2);
    const o = open.current;
    u.uOpen!.value = o * o * (3 - 2 * o);
    u.uTime!.value = clock.elapsedTime;
    u.uScale!.value = (tall ? (shift ? 0.8 : 0.86) : 1.16) * (1.05 - 0.05 * o + t * (shift ? 0.45 : 0.22));
    u.uFocus!.value.set(0.5 - (tall ? 0 : shift) + journey.pointerSmooth.x * 0.004, (tall ? (shift ? 0.655 : 0.77) : shift ? 0.56 : 0.665) + t * (shift ? 0.04 : 0.1));
    // Home keeps the portrait to the end: it zooms, then leaves with the section. Our Master sinks it into shade.
    u.uFade!.value = shift ? 1 : 1 - MathUtils.smoothstep(t, 0.2, 0.42);
  });
  return (
    <mesh material={material} frustumCulled={false} renderOrder={-10}>
      <planeGeometry />
    </mesh>
  );
}

type Twig = { points: [number, number, number][]; leaves: number; side: 1 | -1; back?: boolean };
/** Hanging branches at the edges of the frame (camera at z = 6, looking at the origin). */
const TWIGS: Twig[] = [
  { side: -1, leaves: 7, points: [[-4.1, 1.3, 0.4], [-3.2, 1.14, 0.5], [-2.65, 0.68, 0.6], [-2.45, 0.0, 0.6]] },
  { side: -1, leaves: 5, points: [[-4.1, -0.05, 0], [-3.5, -0.18, 0], [-3.15, -0.6, 0], [-3.05, -1.1, 0]] },
  { side: 1, leaves: 7, points: [[4.1, 1.08, 0.4], [3.25, 0.94, 0.5], [2.75, 0.5, 0.6], [2.55, -0.08, 0.6]] },
  { side: 1, leaves: 5, points: [[4.1, -0.25, 0], [3.55, -0.37, 0], [3.2, -0.74, 0], [3.1, -1.2, 0]] },
  // further back, filling the gaps: every leaf at its own opacity
  { back: true, side: -1, leaves: 9, points: [[-5.0, 1.62, -1.4], [-3.9, 1.5, -1.4], [-3.0, 1.05, -1.4], [-2.55, 0.35, -1.4]] },
  { back: true, side: 1, leaves: 9, points: [[5.0, 1.45, -1.4], [3.95, 1.36, -1.4], [3.05, 0.9, -1.4], [2.6, 0.2, -1.4]] },
  { back: true, side: -1, leaves: 8, points: [[-4.9, 0.72, -1], [-4.1, 0.55, -1], [-3.5, 0.05, -1], [-3.2, -0.6, -1]] },
  { back: true, side: 1, leaves: 8, points: [[4.9, 0.6, -1], [4.15, 0.42, -1], [3.6, -0.08, -1], [3.35, -0.75, -1]] },
  { back: true, side: -1, leaves: 7, points: [[-4.9, -0.8, -1.2], [-4.2, -0.92, -1.2], [-3.6, -1.3, -1.2], [-3.3, -1.85, -1.2]] },
  { back: true, side: 1, leaves: 7, points: [[4.9, -0.9, -1.2], [4.25, -1.0, -1.2], [3.7, -1.38, -1.2], [3.4, -1.9, -1.2]] },
];

function Branch({ twig, seed }: { twig: Twig; seed: number }) {
  const gltf = useGLTF(MODEL_URLS.leaf, DRACO_PATH);
  const mesh = useRef<InstancedMesh>(null);
  const { tube, geometry, material, bark, curve } = useMemo(() => {
    const src = gltf.scene.getObjectByProperty("isMesh", true) as Mesh;
    const geometry = src.geometry.clone();
    src.updateWorldMatrix(true, false);
    geometry.applyMatrix4(src.matrixWorld);
    geometry.computeBoundingBox();
    const b = geometry.boundingBox!;
    geometry.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2);
    const h = b.max.y - b.min.y;
    geometry.scale(1 / h, 1 / h, 1 / h);
    // the scanned leaf is flat: bend it along its length and cup it across
    const p = geometry.attributes.position!;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const y = p.getY(i);
      p.setZ(i, -0.22 * y * y + x * x * 0.7);
    }
    geometry.computeVertexNormals();
    const material = (src.material as MeshStandardMaterial).clone();
    material.side = DoubleSide;
    material.roughness = 0.9; // shinier, the warm light streaks across the blades
    material.emissive = new Color("#6d8c3c");
    material.emissiveMap = material.map;
    material.emissiveIntensity = 0.75;
    if (twig.back) {
      material.transparent = true;
      material.depthWrite = false;
      const rnd = seeded(seed + 900);
      const alpha = Float32Array.from({ length: twig.leaves }, () => 0.1 + rnd() ** 1.4 * 0.5);
      geometry.setAttribute("aAlpha", new InstancedBufferAttribute(alpha, 1));
      material.onBeforeCompile = (shader) => {
        shader.vertexShader = shader.vertexShader
          .replace("#include <common>", "#include <common>\nattribute float aAlpha;\nvarying float vAlpha;")
          .replace("#include <begin_vertex>", "#include <begin_vertex>\nvAlpha = aAlpha;");
        shader.fragmentShader = shader.fragmentShader
          .replace("#include <common>", "#include <common>\nvarying float vAlpha;")
          .replace("#include <map_fragment>", "#include <map_fragment>\ndiffuseColor.a *= vAlpha;");
      };
    }
    const curve = new CatmullRomCurve3(twig.points.map((q) => new Vector3(...q)));
    return { geometry, material, curve, tube: new TubeGeometry(curve, 32, 0.013, 6), bark: new MeshStandardMaterial({ color: "#3a2c20", roughness: 1, transparent: twig.back, opacity: twig.back ? 0.35 : 1, depthWrite: !twig.back }) };
  }, [gltf, twig, seed]);

  useLayoutEffect(() => {
    const rnd = seeded(seed);
    const [at, along, out, face, across] = [new Vector3(), new Vector3(), new Vector3(), new Vector3(), new Vector3()];
    const m = new Matrix4();
    for (let i = 0; i < twig.leaves; i++) {
      const t = Math.min(1, 0.2 + (0.8 * i) / (twig.leaves - 1));
      const last = i === twig.leaves - 1;
      curve.getPointAt(t, at);
      curve.getTangentAt(t, along);
      const flip = i % 2 ? 1 : -1;
      // leaves alternate left and right of the twig, spread clear of each other, and hang a little
      if (last) out.copy(along);
      else out.set(-along.y * flip, along.x * flip, 0).multiplyScalar(0.9).addScaledVector(along, 0.55);
      out.y -= 0.25;
      out.z = 0;
      out.normalize();
      // the blade always shows its face to the reader (edge-on it looks like a slab of wood)
      face.set((rnd() - 0.5) * 0.7, 0.15 + rnd() * 0.3, 1);
      across.crossVectors(out, face).normalize();
      face.crossVectors(across, out).normalize();
      const s = (0.62 - 0.16 * t) * (0.92 + rnd() * 0.16);
      at.z += flip * 0.03;
      m.makeBasis(across.multiplyScalar(s), out.multiplyScalar(s), face.multiplyScalar(s)).setPosition(at);
      mesh.current!.setMatrixAt(i, m);
      mesh.current!.setColorAt(i, new Color().setHSL(0.24 + rnd() * 0.04, 0.35, 0.5 + rnd() * 0.22));
    }
    mesh.current!.instanceMatrix.needsUpdate = true;
  }, [curve, twig, seed]);

  return (
    <>
      <mesh geometry={tube} material={bark} />
      <instancedMesh ref={mesh} args={[geometry, material, twig.leaves]} frustumCulled={false} />
    </>
  );
}

function Branches({ progress, home = false }: { progress: Progress; home?: boolean }) {
  const refs = useRef<(Group | null)[]>([]);
  const size = useThree((s) => s.size);
  const eased = useRef(0);
  useFrame(({ clock }, dt) => {
    eased.current += (progress.value - eased.current) * (1 - Math.exp(-Math.min(dt, 0.05) * 3));
    const part = MathUtils.smoothstep(eased.current, 0.02, 0.36);
    // the twigs are placed for a wide frame: on narrower ones they follow its edges
    const inset = Math.max(0, 2.08 - size.width / size.height) * 1.75;
    const tall = size.width < size.height;
    refs.current.forEach((g, i) => {
      if (!g) return;
      const side = TWIGS[i]!.side;
      const k = tall ? 0.42 : 1;
      g.scale.setScalar(k);
      // Home: the right-hand twigs keep clear of the face, and each layer drifts at its own depth
      const clear = home && !tall && side === 1 ? 0.75 : 0;
      const depth = home ? (TWIGS[i]!.back ? 0.5 : 1.25) : 1;
      g.position.set(side * (clear + part * 2.6 * depth - (tall ? -(size.width / size.height) * 1.9 + 3.45 * k : inset)), part * 0.7 * depth - (tall ? (home && side === 1 ? (TWIGS[i]!.back ? -1.25 : 1.75) : 0.42) : 0), part * 1.2 * depth);
      g.rotation.z = Math.sin(clock.elapsedTime * 0.4 + i * 1.9) * 0.012 + side * part * 0.12;
      g.visible = part < 0.999 && !(tall && ![0, 2, 6, 7].includes(i)); // on a phone: one branch and one faint one a side
    });
  });
  return (
    <>
      {TWIGS.map((twig, i) => (
        <group key={i} ref={(g) => void (refs.current[i] = g)}>
          <Branch twig={twig} seed={i * 17 + 3} />
        </group>
      ))}
    </>
  );
}

function Conch({ progress }: { progress: Progress }) {
  const { root } = useFitted(MODEL_URLS.shankha, 2.1);
  const group = useRef<Group>(null);
  const eased = useRef(0);
  const size = useThree((s) => s.size);
  useFrame(({ clock }, dt) => {
    eased.current += (progress.value - eased.current) * (1 - Math.exp(-Math.min(dt, 0.05) * 2.6));
    const t = eased.current;
    const g = group.current!;
    const rise = MathUtils.smoothstep(t, 0.3, 0.56);
    g.visible = rise > 0.001;
    const tall = size.width < size.height;
    g.scale.setScalar(tall ? 0.54 : 1);
    g.position.set(tall ? 0 : -1.55, -3.4 + rise * 2.7 + (tall ? 1.3 : 0) + Math.sin(clock.elapsedTime * 0.5) * 0.03, 0);
    g.rotation.set(0.12, -1.2 + t * 3.1, 0.18);
  });
  return (
    <group ref={group}>
      <primitive object={root} />
    </group>
  );
}

export function MasterScene({ progress, shift = 0, conch = true }: { progress: Progress; /** Moves the portrait to the right on wide screens (Home) */ shift?: number; conch?: boolean }) {
  useFrame(({ camera }, dt) => {
    journey.pointerSmooth.lerp(journey.pointer, 1 - Math.exp(-dt * 3));
    camera.position.set(journey.pointerSmooth.x * 0.14, journey.pointerSmooth.y * 0.08, 6);
    camera.lookAt(0, 0, 0);
  });
  return (
    <>
      <Portrait progress={progress} shift={shift} />
      <hemisphereLight args={["#cfe0d2", "#2c2014", 0.55]} />
      <directionalLight position={[3, 5, 4]} intensity={2.6} color="#ffe2b0" />
      <directionalLight position={[-5, 1, -3]} intensity={2.2} color="#e0a75a" />
      <Branches progress={progress} home={shift !== 0} />
      {conch && <Conch progress={progress} />}
    </>
  );
}

/** Home: the same opening, with the portrait to the right so the welcome reads on the left. */
export const HomeMasterScene = ({ progress }: { progress: Progress }) => <MasterScene progress={progress} shift={-0.2} conch={false} />;
