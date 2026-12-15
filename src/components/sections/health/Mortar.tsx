"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { Box3, Color, DoubleSide, Object3D, Shape, ShapeGeometry, Vector3, type Group, type InstancedMesh, type Mesh, type Points } from "three";
import SceneCanvas from "@/three/canvas/SceneCanvas";
import { WarmUp } from "@/three/canvas/WarmUp";
import { useFitted } from "@/three/models/useFitted";
import { markStageReady } from "@/three/readiness";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { still } from "../inner/gl";

/** "Mortar With Pestle" by MOHMAX1 on Sketchfab, CC Attribution (brass finish set in Blender). */
const MORTAR = "/models/health/mortar.glb";

/*
 * A remedy being made, on a loop of LOOP seconds:
 *   0 – 1.2   the pestle lifts out of the bowl
 *   0.6 – 4   tulsi leaves, peppercorns and turmeric fall in, tumbling
 *   4 – 10    the pestle grinds; the ingredients break down into a heap of green-gold grains, dust puffs at the rim
 *   10 – 12   the pestle rests in the ground herbs, which settles back for the next round
 */
const LOOP = 12;
const LEAVES = 16, PEPPER = 22, ROOTS = 6, DUST = 70, GRAINS = 260;

const rand = (i: number, k: number) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => (x = clamp01(x)) * x * (3 - 2 * x);

/** A tulsi leaf: oval, pointed, slightly serrated. */
function leafGeometry(len: number) {
  const s = new Shape();
  const w = len * 0.42;
  s.moveTo(0, 0);
  s.bezierCurveTo(w, len * 0.15, w * 0.95, len * 0.7, 0, len);
  s.bezierCurveTo(-w * 0.95, len * 0.7, -w, len * 0.15, 0, 0);
  const g = new ShapeGeometry(s, 10);
  g.translate(0, -len / 2, 0);
  // a gentle fold along the midrib
  const p = g.attributes.position!;
  for (let i = 0; i < p.count; i++) p.setZ(i, Math.abs(p.getX(i)) * 0.35);
  g.computeVertexNormals();
  return g;
}

function Remedy({ spin }: { spin: React.RefObject<number> }) {
  const { root } = useFitted(MORTAR, 2.3);
  const g = useRef<Group>(null);
  const leaves = useRef<InstancedMesh>(null);
  const pepper = useRef<InstancedMesh>(null);
  const roots = useRef<InstancedMesh>(null);
  const paste = useRef<InstancedMesh>(null);
  const dust = useRef<Points>(null);

  // measure the bowl and find the pestle, in the root's own units
  const rig = useMemo(() => {
    root.updateMatrixWorld(true);
    const inv = root.matrixWorld.clone().invert();
    const meshes: Mesh[] = [];
    root.traverse((o) => (o as Mesh).isMesh && meshes.push(o as Mesh));
    const box = (m: Mesh) => new Box3().setFromObject(m).applyMatrix4(inv);
    const sized = meshes.map((m) => ({ m, b: box(m) })).sort((a, b) => b.b.getSize(new Vector3()).x - a.b.getSize(new Vector3()).x);
    const bowl = sized[0]!.b;
    const pestle = sized.find((x) => x !== sized[0])?.m ?? null;
    const size = bowl.getSize(new Vector3());
    const H = size.y, R = Math.min(size.x, size.z) * 0.27;
    const c = bowl.getCenter(new Vector3());
    const rim = bowl.max.y;
    // the pestle hangs from a pivot on the bowl's axis: grinding turns the pivot, so the pestle
    // sweeps round the inside of the bowl, still leaning on the rim, and never passes through the wall
    const pivot = new Object3D();
    pivot.position.set(c.x, 0, c.z);
    root.add(pivot);
    pivot.updateMatrixWorld(true);
    if (pestle) pivot.attach(pestle);
    return { H, R, cx: c.x, cz: c.z, rim, floor: rim - H * 0.22, pivot };
  }, [root]);

  // the pestle is moved every frame through a ref, not through the memoised rig
  const pestle = useRef<Object3D | null>(null);
  useEffect(() => {
    pestle.current = rig.pivot;
  }, [rig]);

  const leafGeo = useMemo(() => leafGeometry(rig.H * 0.16), [rig.H]);
  const dustPos = useMemo(() => new Float32Array(DUST * 3), []);
  const tmp = useMemo(() => new Object3D(), []);
  const pasteRaw = useMemo(() => new Color("#5f7f2f"), []);
  const pasteDone = useMemo(() => new Color("#9a9a3c"), []);
  const tmp2 = useMemo(() => new Color(), []);

  useFrame(({ pointer, clock }, dt) => {
    const o = g.current;
    if (!o) return;
    const calm = still();
    const T = clock.elapsedTime;
    const t = calm ? 3.9 : T % LOOP;
    const { H, R, cx, cz, rim, floor } = rig;

    // the whole vessel: slow turn, cursor tilt, scroll turn
    const turn = (calm ? 0 : T * 0.08) + (spin.current ?? 0) * Math.PI;
    o.rotation.y += (turn + pointer.x * 0.3 - o.rotation.y) * Math.min(1, dt * 3);
    o.rotation.x += ((calm ? 0 : -pointer.y * 0.06) - o.rotation.x) * Math.min(1, dt * 3);

    // the pestle: lift out, wait, come down and grind in circles, rest
    const lift = ease(t / 1.2) * (1 - ease((t - 3.8) / 0.6));
    const grinding = clamp01((t - 4.4) / 0.4) * (1 - clamp01((t - 10) / 0.5));
    if (pestle.current) {
      const p = pestle.current;
      p.position.set(cx - lift * R * 1.5, lift * H * 0.62 - grinding * 0.015 * Math.abs(Math.sin(t * 2.8)) * H, cz);
      // rocks gently to and fro while grinding, and comes to rest where it started
      p.rotation.y = Math.sin((t - 4.4) * 1.4) * 0.45 * grinding;
    }

    // how far each ingredient is ground: 0 whole, 1 gone into the paste
    const crush = (i: number) => ease((t - 4.6 - rand(i, 9) * 3.5) / 1.6);
    const place = (mesh: InstancedMesh | null, n: number, seed: number, scale: (i: number) => number, start: number) => {
      if (!mesh) return;
      for (let i = 0; i < n; i++) {
        const k = i + seed;
        const drop = start + rand(k, 1) * 2.2; // when it is let go
        const f = clamp01((t - drop) / 0.9); // fall progress
        const r = Math.sqrt(rand(k, 2)) * R * 0.85, th = rand(k, 3) * Math.PI * 2;
        const land = floor + H * (0.04 + rand(k, 4) * 0.08) + ease((t - 4) / 6) * H * 0.06;
        const top = rim + H * (0.9 + rand(k, 5) * 0.5);
        const y = f < 1 ? top + (land - top) * f * f : land; // falls with gravity
        const swirl = grinding ? t * 1.6 : 0;
        // still falling: drifts in from above the bowl's centre
        const rr = f < 1 ? r * f : r;
        tmp.position.set(cx + Math.cos(th + swirl) * rr, y, cz + Math.sin(th + swirl) * rr);
        tmp.rotation.set(rand(k, 6) * 6 + (1 - f) * t * 4, rand(k, 7) * 6 + (1 - f) * t * 3, f < 1 ? t * 2 : rand(k, 8) * 6);
        const visible = t >= drop && t < 11.5 ? 1 - crush(k) : 0;
        tmp.scale.setScalar(scale(k) * visible + 1e-4);
        tmp.updateMatrix();
        mesh.setMatrixAt(i, tmp.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    };
    place(leaves.current, LEAVES, 0, (k) => 0.8 + rand(k, 10) * 0.5, 0.6);
    place(pepper.current, PEPPER, 100, (k) => 0.8 + rand(k, 10) * 0.4, 1.2);
    place(roots.current, ROOTS, 200, (k) => 0.8 + rand(k, 10) * 0.4, 1.0);

    // the paste rises as it is ground, greens to gold, settles at the end
    const made = ease((t - 4.6) / 5.5) * (1 - ease((t - 10.6) / 1.2));
    // the ground herbs: grains heaped in the bowl, more of them as the grinding goes on
    if (paste.current) {
      for (let i = 0; i < GRAINS; i++) {
        const on = made > rand(i, 20) ? 1 : 0;
        const r = Math.sqrt(rand(i, 21)) * R * 0.8, th = rand(i, 22) * Math.PI * 2 + (grinding ? t * 1.2 : 0);
        const heap = (1 - r / R) * H * 0.05 * made;
        tmp.position.set(cx + Math.cos(th) * r, floor + H * 0.03 + heap + rand(i, 23) * H * 0.02, cz + Math.sin(th) * r);
        tmp.rotation.set(rand(i, 24) * 6, rand(i, 25) * 6, 0);
        tmp.scale.setScalar(on * (0.6 + rand(i, 26) * 0.8) + 1e-4);
        tmp.updateMatrix();
        paste.current.setMatrixAt(i, tmp.matrix);
        paste.current.setColorAt(i, tmp2.lerpColors(pasteRaw, pasteDone, made * (0.5 + rand(i, 27) * 0.5)));
      }
      paste.current.instanceMatrix.needsUpdate = true;
      if (paste.current.instanceColor) paste.current.instanceColor.needsUpdate = true;
    }

    // dust puffs at the rim while grinding
    if (dust.current) {
      const arr = dust.current.geometry.attributes.position!.array as Float32Array;
      for (let i = 0; i < DUST; i++) {
        const life = ((T * 0.5 + rand(i, 11)) % 1);
        const th = rand(i, 12) * Math.PI * 2;
        const r = R * (0.5 + life * 1.1);
        const on = grinding * (life < 0.95 ? 1 : 0);
        arr[i * 3] = cx + Math.cos(th + life) * r;
        arr[i * 3 + 1] = on ? rim + life * H * 0.45 : -999;
        arr[i * 3 + 2] = cz + Math.sin(th + life) * r;
      }
      dust.current.geometry.attributes.position!.needsUpdate = true;
    }
  });

  const { H } = rig;
  return (
    <group ref={g} position={[0, -1.1, 0]}>
      <primitive object={root} />
      {/* the ingredients and paste live in the root's units, so they scale with it */}
      <group scale={root.scale}>
        <instancedMesh ref={leaves} args={[leafGeo, undefined, LEAVES]} frustumCulled={false}>
          <meshStandardMaterial color="#3f7d2f" roughness={0.55} side={DoubleSide} />
        </instancedMesh>
        <instancedMesh ref={pepper} args={[undefined, undefined, PEPPER]} frustumCulled={false}>
          <sphereGeometry args={[H * 0.018, 10, 8]} />
          <meshStandardMaterial color="#2b1c12" roughness={0.85} />
        </instancedMesh>
        <instancedMesh ref={roots} args={[undefined, undefined, ROOTS]} frustumCulled={false}>
          <capsuleGeometry args={[H * 0.022, H * 0.07, 4, 8]} />
          <meshStandardMaterial color="#d8861a" roughness={0.7} />
        </instancedMesh>
        <instancedMesh ref={paste} args={[undefined, undefined, GRAINS]} frustumCulled={false}>
          <icosahedronGeometry args={[H * 0.014, 0]} />
          <meshStandardMaterial roughness={0.9} flatShading />
        </instancedMesh>
        <points ref={dust} frustumCulled={false}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[dustPos, 3]} />
          </bufferGeometry>
          <pointsMaterial color="#c9c27a" size={H * 0.012} transparent opacity={0.7} depthWrite={false} />
        </points>
      </group>
    </group>
  );
}

export function MortarCanvas({ spin }: { spin: React.RefObject<number> }) {
  const webgl = useWebGLSupport();
  const [lost, setLost] = useState(false);
  if (webgl === "pending") return null;
  if (webgl === null) {
    markStageReady("mortar");
    return null;
  }
  return (
    <SceneCanvas
      shadows={false}
      camera={{ fov: 30, position: [0, 2.3, 6.4], near: 0.1, far: 50 }}
      onCreated={({ gl, camera }) => {
        camera.lookAt(0, 0.1, 0);
        gl.domElement.addEventListener("webglcontextlost", () => {
          setLost(true);
          markStageReady("mortar");
        });
        gl.domElement.addEventListener("webglcontextrestored", () => setLost(false));
      }}
      style={{ visibility: lost ? "hidden" : undefined }}
    >
      <ambientLight intensity={0.55} color="#fff4dc" />
      <directionalLight position={[3, 4, 3]} intensity={2.4} color="#ffe6b8" />
      <directionalLight position={[-3, 1.5, -2]} intensity={0.9} color="#dff0d0" />
      <Environment resolution={128}>
        <color attach="background" args={["#f1ead6"]} />
        <Lightformer form="circle" intensity={4} color="#fff1d0" position={[3, 3, 3]} scale={3} />
        <Lightformer form="rect" intensity={2.2} color="#fffaf0" position={[-4, 1, 1]} scale={[3, 7, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#cfe3c2" position={[0, 4, -4]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={0.6} color="#3b2a14" position={[0, -3, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} />
      </Environment>
      <Remedy spin={spin} />
      <ContactShadows position={[0, -1.11, 0]} opacity={0.35} scale={4.5} blur={2.6} far={2} color="#3b4a2a" />
      <WarmUp onReady={() => markStageReady("mortar")} />
    </SceneCanvas>
  );
}
