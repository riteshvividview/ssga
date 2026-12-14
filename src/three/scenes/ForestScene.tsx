"use client";

import { useMemo } from "react";
import { useThree } from "@react-three/fiber";
import {
  AdditiveBlending,
  Color,
  DoubleSide,
  FogExp2,
  InstancedMesh,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  ShaderMaterial,
} from "three";
import { Sky, makeSkyMaterial, raw } from "@/three/effects/Sky";
import { MODEL_URLS, useFitted } from "@/three/models/useFitted";
import { leafGeometry, seeded } from "@/three/models/foliage";
import { useScrollCamera, type Key } from "@/three/journey/camera";
import type { Progress } from "@/three/journey/store";
import noise from "@/three/shaders/common/noise.glsl";

/**
 * The forests of Kerala, by moonlight. The reader walks a narrow path between old
 * banyans; moonlight falls in slow shafts through the mist and, at the end of
 * the path, the first light of morning waits. The path runs from z = 13 to z = -17.
 */
const KEYS: Key[] = [
  { t: 0, pos: [0.5, 1.5, 13], look: [-0.3, 2.9, 0], fov: 50 },
  { t: 0.3, pos: [-0.5, 1.45, 5.5], look: [0.5, 2.5, -6], fov: 50 },
  { t: 0.62, pos: [0.55, 1.5, -3.5], look: [-0.4, 2.4, -14], fov: 50 },
  { t: 1, pos: [0.0, 1.8, -11.5], look: [0.1, 3.6, -26], fov: 52 },
];

/** x, z, height, turn. Whole trees, their hanging roots closing over the path. */
const BANYANS: [number, number, number, number][] = [
  [-4.3, 7.6, 10.5, 0.4], [4.7, 5.4, 11, 2.2], [-4.6, 0.4, 11.5, 1.2], [4.4, -2.0, 10, 3.5], [-4.4, -6.8, 10.5, 5.0],
  [4.9, -9.0, 12, 0.9], [-5.2, -14.5, 11.5, 2.8], [5.0, -17, 11, 4.4], [-11, 3.5, 12, 3.2], [11, 0.5, 12, 1.5], [-11, -9, 12.5, 0.2], [11.5, -13, 12, 2.4], [-1.5, -27, 13, 5.2],
];
const FOG = "#24403f";

function Banyans() {
  const { root } = useFitted(MODEL_URLS.forestBanyan, 1, "height");
  const parts = useMemo(() => {
    root.updateMatrixWorld(true);
    const out: InstancedMesh[] = [];
    const o = new Object3D();
    root.traverse((c) => {
      const m = c as Mesh;
      if (!m.isMesh) return;
      const mat = (m.material as MeshStandardMaterial).clone();
      if (mat.alphaTest > 0 || mat.transparent) {
        mat.transparent = false;
        mat.alphaTest = 0.45;
      }
      mat.color = new Color(/leaves|cap/i.test(mat.name) ? "#8fa37c" : "#cdbfa8");
      mat.normalMap = null; // not visible in mist; keeps the GPU budget small
      const inst = new InstancedMesh(m.geometry.clone().applyMatrix4(m.matrixWorld), mat, BANYANS.length);
      BANYANS.forEach(([x, z, h, r], i) => {
        o.position.set(x, -0.3, z);
        o.rotation.y = r;
        o.scale.setScalar(h);
        o.updateMatrix();
        inst.setMatrixAt(i, o.matrix);
      });
      inst.frustumCulled = false;
      out.push(inst);
    });
    return out;
  }, [root]);
  return (
    <>
      {parts.map((p) => (
        <primitive key={p.uuid} object={p} />
      ))}
    </>
  );
}

/** Low rosettes of leaves along the path, and fallen leaf litter. */
function Undergrowth() {
  const { plants, litter } = useMemo(() => {
    const rnd = seeded(21);
    const o = new Object3D();
    const c = new Color();
    const PLANTS = 900;
    const BLADES = 9;
    const mat = new MeshStandardMaterial({ side: DoubleSide, roughness: 0.55 });
    const plants = new InstancedMesh(leafGeometry(0.2, 0.08, 0.6), mat, PLANTS * BLADES);
    for (let i = 0; i < PLANTS; i++) {
      const z = 13 - rnd() * 34;
      const side = rnd() > 0.5 ? 1 : -1;
      const x = side * (1.35 + Math.pow(rnd(), 1.6) * 8);
      const s = (0.2 + rnd() * 0.36) * (Math.abs(x) < 2 ? 0.7 : 1);
      const hue = 0.27 + rnd() * 0.07;
      for (let k = 0; k < BLADES; k++) {
        o.position.set(x + (rnd() - 0.5) * 0.1, 0, z + (rnd() - 0.5) * 0.1);
        o.rotation.set(0.5 + rnd() * 0.6, (k / BLADES) * Math.PI * 2 + rnd() * 0.5, 0, "YXZ");
        o.scale.setScalar(s * (0.75 + rnd() * 0.5));
        o.updateMatrix();
        const j = i * BLADES + k;
        plants.setMatrixAt(j, o.matrix);
        plants.setColorAt(j, c.setHSL(hue - 0.04, 0.34, 0.1 + rnd() * 0.1));
      }
    }
    plants.frustumCulled = false;
    const LITTER = 1500;
    const litter = new InstancedMesh(leafGeometry(0.5, 0.2, 0.2), new MeshStandardMaterial({ side: DoubleSide, roughness: 0.9 }), LITTER);
    for (let i = 0; i < LITTER; i++) {
      o.position.set((rnd() - 0.5) * 7, 0.015, 13 - rnd() * 32);
      o.rotation.set(Math.PI / 2 + (rnd() - 0.5) * 0.5, 0, rnd() * 6.28);
      o.scale.setScalar(0.07 + rnd() * 0.1);
      o.updateMatrix();
      litter.setMatrixAt(i, o.matrix);
      litter.setColorAt(i, c.setHSL(0.07 + rnd() * 0.04, 0.35, 0.12 + rnd() * 0.12));
    }
    litter.frustumCulled = false;
    return { plants, litter };
  }, []);
  return (
    <>
      <primitive object={plants} />
      <primitive object={litter} />
    </>
  );
}

function Path() {
  const material = useMemo(() => {
    const m = new MeshStandardMaterial({ roughness: 1 });
    m.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vGround;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvGround = (modelMatrix * vec4(position, 1.0)).xyz;");
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", `#include <common>\n${noise}\nvarying vec3 vGround;`)
        .replace(
          "#include <map_fragment>",
          `#include <map_fragment>
          vec2 g = vGround.xz;
          float fine = snoise(vec3(g * 4.0, 1.0)) * 0.5 + snoise(vec3(g * 13.0, 4.0)) * 0.35;
          float off = abs(g.x - 0.45 * sin(g.y * 0.35)) + 0.35 * snoise(vec3(g * 0.9, 2.0));
          vec3 earth = vec3(0.115, 0.08, 0.052) * (1.0 + 0.3 * fine);
          vec3 moss = vec3(0.04, 0.06, 0.026) * (1.0 + 0.4 * fine);
          diffuseColor.rgb = mix(earth, moss, smoothstep(0.7, 1.7, off));`,
        );
    };
    return m;
  }, []);
  return (
    <mesh material={material} rotation-x={-Math.PI / 2}>
      <planeGeometry args={[80, 90]} />
    </mesh>
  );
}

/** Moonlight in the mist: soft leaning shafts, brightest at the top, gone before the ground. */
const SHAFTS: [number, number, number, number][] = [
  [-1.8, 4.5, 1.5, 0.3], [1.9, -0.5, 2.0, 0.34], [-1.4, -6.5, 1.7, 0.28], [2.4, -11, 2.4, 0.36], [-3.2, -15, 2.6, 0.4],
];
function Shafts({ material }: { material: ShaderMaterial }) {
  return (
    <>
      {SHAFTS.map(([x, z, w, lean], i) => (
        <mesh key={i} material={material} position={[x, 4.2, z]} rotation-z={-lean} renderOrder={4}>
          <planeGeometry args={[w, 10]} />
        </mesh>
      ))}
    </>
  );
}

export function ForestScene({ progress }: { progress: Progress }) {
  const fog = useMemo(() => new FogExp2(FOG, 0.05), []);
  const tall = useThree((s) => s.size.width < s.size.height);
  const sky = useMemo(() => {
    const m = makeSkyMaterial();
    const u = m.uniforms;
    u.uTop!.value = raw("#060d12");
    u.uMid!.value = raw("#16292c");
    u.uHorizon!.value = raw(FOG);
    u.uSunColor!.value = raw("#e9d3a4");
    u.uSunDir!.value.set(0.02, 0.24, -1);
    u.uHills!.value = 0;
    u.uStars!.value = 0.5;
    return m;
  }, []);
  const shaft = useMemo(
    () =>
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        side: DoubleSide,
        toneMapped: false,
        uniforms: { uTime: { value: 0 }, uColor: { value: raw("#8fb4b4") }, uStrength: { value: 0.42 } },
        vertexShader: "varying vec2 vUv;\nvarying vec3 vW;\nvoid main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
        fragmentShader: `${noise}
          varying vec2 vUv; varying vec3 vW; uniform float uTime; uniform vec3 uColor; uniform float uStrength;
          void main(){
            float across = smoothstep(0.0, 0.5, vUv.x) * smoothstep(1.0, 0.5, vUv.x);
            float along = smoothstep(0.04, 0.6, vUv.y);
            float mist = 0.65 + 0.35 * snoise(vec3(vW.xy * 0.5, vW.z + uTime * 0.05));
            float rays = 0.75 + 0.25 * snoise(vec3(vUv.x * 5.0, vW.z, uTime * 0.03));
            float close = smoothstep(1.0, 4.0, distance(vW, cameraPosition));
            gl_FragColor = vec4(uColor * across * across * along * mist * rays * close * uStrength, 1.0);
          }`,
      }),
    [],
  );

  useScrollCamera(progress, KEYS, {
    parallax: tall ? 0.05 : 0.16,
    onFrame: (t, time) => {
      sky.uniforms.uTime!.value = time;
      // morning waits at the end of the path
      sky.uniforms.uSun!.value = 0.15 + t * t * 0.8;
      shaft.uniforms.uTime!.value = time;
    },
  });

  return (
    <>
      <primitive object={fog} attach="fog" />
      <Sky material={sky} />
      <hemisphereLight args={["#9fbcb4", "#3a4432", 3.2]} />
      <directionalLight position={[-5, 11, 6]} intensity={4.2} color="#b9d6da" />
      <directionalLight position={[1, 3, -14]} intensity={1.5} color="#e3c48d" />
      <Banyans />
      <Undergrowth />
      <Path />
      <Shafts material={shaft} />
    </>
  );
}
