"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { useLoader, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import {
  Color,
  DirectionalLight,
  DoubleSide,
  FileLoader,
  Fog,
  HemisphereLight,
  IcosahedronGeometry,
  InstancedBufferAttribute,
  InstancedMesh,
  MathUtils,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  Quaternion,
  Vector3,
  type WebGLProgramParametersWithUniforms,
} from "three";
import { Sky, makeSkyMaterial, raw } from "@/three/effects/Sky";
import { DRACO_PATH, MODEL_URLS } from "@/three/models/useFitted";
import { leafGeometry, seeded } from "@/three/models/foliage";
import { useScrollCamera, type Key } from "@/three/journey/camera";
import type { Progress } from "@/three/journey/store";
import noise from "@/three/shaders/common/noise.glsl";

/**
 * The Unseen Hand. One dry tree from a night full of stars to a golden morning. When the
 * story reaches the touch of the yogi, life climbs the bark, leaves open twig by twig and
 * the fruit follows. Driven by the passage being read (journey/story.ts), in sevenths.
 *
 * Tree space: trunk base at the origin, crown to y ≈ 6.5, about 10 wide.
 */
const B = 1 / 7;
const WIDE: Key[] = [
  { t: 0, pos: [3.2, 0.9, 13.5], look: [0.4, 6.6, 0], fov: 52 },
  { t: 1 * B, pos: [1.6, 1.0, 13.2], look: [-5.0, 4.6, 0], fov: 48 },
  { t: 2 * B, pos: [-2.6, 1.3, 12.4], look: [4.6, 3.6, 0], fov: 48 },
  { t: 3 * B, pos: [0.2, 1.5, 11.6], look: [-4.6, 3.6, 0], fov: 48 },
  { t: 3.75 * B, pos: [1.6, 2.0, 11.0], look: [-4.4, 3.7, 0], fov: 48 },
  { t: 5 * B, pos: [-2.4, 2.8, 10.4], look: [5.0, 3.8, 0], fov: 48 },
  { t: 6 * B, pos: [-1.0, 2.2, 12.6], look: [-4.8, 3.9, 0], fov: 48 },
  { t: 1, pos: [0.0, 1.8, 14.5], look: [0.0, 4.6, 0], fov: 48 },
];
/** Phones: the tree stays in the middle, behind the text, and further away. */
const TALL: Key[] = WIDE.map((k) => ({ ...k, pos: [k.pos[0] * 0.5, k.pos[1], k.pos[2] + 5], look: [0, k.look[1] - 0.6, 0], fov: 50 }));

/** Light through the story: night → first light → sun-up → golden morning. */
const LIGHT = [
  { t: 0, top: "#03060d", mid: "#0a1422", hor: "#1b2832", hill: "#05080c", sunC: "#9fb4d8", sun: 0.0, stars: 1.0, cloud: 0.0, key: "#9db8e6", keyI: 1.9, sky: "#4a6184", gr: "#14161a", amb: 1.7 },
  { t: 0.26, top: "#060b16", mid: "#16263a", hor: "#3c4850", hill: "#080c10", sunC: "#d7a271", sun: 0.1, stars: 0.75, cloud: 0.1, key: "#a9bde0", keyI: 1.8, sky: "#5a6f8c", gr: "#1d1a16", amb: 1.7 },
  { t: 0.44, top: "#14222f", mid: "#35464f", hor: "#b08762", hill: "#141a1a", sunC: "#ffb26b", sun: 0.35, stars: 0.1, cloud: 0.5, key: "#ffc48a", keyI: 2.2, sky: "#75879a", gr: "#3a2c1e", amb: 1.8 },
  { t: 0.62, top: "#1c333d", mid: "#4e6768", hor: "#d3ab78", hill: "#263128", sunC: "#ffc27a", sun: 0.4, stars: 0.0, cloud: 0.6, key: "#ffd7a0", keyI: 3.4, sky: "#a9bcc0", gr: "#5c4a2c", amb: 1.9 },
  { t: 1, top: "#23414a", mid: "#62796f", hor: "#dfbd86", hill: "#2f3d2c", sunC: "#ffd08a", sun: 0.38, stars: 0.0, cloud: 0.55, key: "#ffe0ae", keyI: 3.6, sky: "#bccbc4", gr: "#665634", amb: 2.0 },
].map((l) => ({
  ...l,
  top: raw(l.top), mid: raw(l.mid), hor: raw(l.hor), hill: raw(l.hill), sunC: raw(l.sunC),
  fog: new Color(l.hor), key: new Color(l.key), sky: new Color(l.sky), gr: new Color(l.gr),
}));

/** Shared by every material of the scene. */
const U = { uLife: { value: 0 }, uFruit: { value: 0 }, uTime: { value: 0 } };
type Shader = WebGLProgramParametersWithUniforms;

/** Leaves and fruit: each instance grows from its stalk when life reaches it, then stirs. */
function growing(shader: Shader, uniform: "uLife" | "uFruit", sway: number) {
  Object.assign(shader.uniforms, U);
  shader.vertexShader = shader.vertexShader
    .replace("#include <common>", `#include <common>\nattribute float aGrow;\nuniform float ${uniform};\nuniform float uTime;\nvarying vec2 vLeaf;`)
    .replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
      vLeaf = uv;
      float grown = smoothstep(aGrow, aGrow + 0.14, ${uniform});
      transformed *= grown;
      vec3 root = instanceMatrix[3].xyz;
      transformed.x += ${sway.toFixed(3)} * sin(uTime * 1.1 + root.x * 2.0 + root.z) * position.y;
      transformed.z += ${sway.toFixed(3)} * sin(uTime * 0.8 + root.y * 2.4) * position.y;`,
    );
}

function Tree() {
  const gltf = useGLTF(MODEL_URLS.dryTree, DRACO_PATH);
  const data = useLoader(FileLoader, "/models/trees/revival-leaves.bin", (l) => void l.setResponseType("arraybuffer")) as unknown as ArrayBuffer;

  const tree = useMemo(() => {
    const src = gltf.scene.getObjectByProperty("isMesh", true) as Mesh;
    const material = (src.material as MeshStandardMaterial).clone();
    material.roughness = 0.95;
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, U);
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vTree;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvTree = position;");
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", `#include <common>\n${noise}\nvarying vec3 vTree;\nuniform float uLife;`)
        .replace(
          "#include <map_fragment>",
          `#include <map_fragment>
          // dry: bleached and grey. alive: darker, warmer, a little moss low down.
          float reach = length(vTree) / 8.4 + 0.05 * snoise(vTree * 1.4);
          float alive = smoothstep(reach - 0.04, reach + 0.1, uLife * 1.25);
          // the scan bakes its thin twigs nearly black: lift them to weathered wood
          diffuseColor.rgb = max(diffuseColor.rgb, vec3(0.15, 0.115, 0.085) * (0.8 + 0.4 * snoise(vTree * 5.0)));
          float grey = dot(diffuseColor.rgb, vec3(0.3, 0.55, 0.15));
          vec3 dry = mix(diffuseColor.rgb, vec3(grey), 0.62) * 1.25;
          vec3 living = diffuseColor.rgb * vec3(0.86, 0.76, 0.66);
          float moss = smoothstep(0.1, 0.7, snoise(vTree * 2.3)) * smoothstep(3.4, 0.2, vTree.y);
          living = mix(living, vec3(0.085, 0.11, 0.03), moss * 0.45);
          diffuseColor.rgb = mix(dry, living, alive);
          float front = smoothstep(reach - 0.05, reach + 0.03, uLife * 1.25) * (1.0 - smoothstep(reach + 0.03, reach + 0.16, uLife * 1.25));`,
        )
        .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += front * vec3(0.5, 0.27, 0.08) * 0.22;");
    };
    const mesh = new Mesh(src.geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }, [gltf]);

  const { leaves, fruit } = useMemo(() => {
    const q = new Int16Array(data);
    const n = q.length / 6;
    const rnd = seeded(11);
    const o = new Object3D();
    const at = new Vector3();
    const dir = new Vector3();
    const up = new Vector3(0, 1, 0);
    const turn = new Quaternion();
    const color = new Color();
    const PER = 13;

    const leafMat = new MeshStandardMaterial({ side: DoubleSide, roughness: 0.62 });
    leafMat.onBeforeCompile = (shader) => {
      growing(shader, "uLife", 0.07);
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying vec2 vLeaf;")
        .replace(
          "#include <color_fragment>",
          `#include <color_fragment>
          float rib = smoothstep(0.035, 0.0, abs(vLeaf.x - 0.5));
          diffuseColor.rgb *= mix(0.82, 1.12, vLeaf.y);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.42, 0.45, 0.16), rib * 0.45);`,
        )
        // thin leaves glow when the sun is behind them
        .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.24;");
    };
    const leaves = new InstancedMesh(leafGeometry(), leafMat, n * PER);
    const growL = new Float32Array(n * PER);
    const fruitAt: Vector3[] = [];
    for (let i = 0; i < n; i++) {
      at.set(q[i * 6]! / 1000, q[i * 6 + 1]! / 1000, q[i * 6 + 2]! / 1000);
      const reach = Math.min(1, at.length() / 8.4);
      if (i % 5 === 0) fruitAt.push(at.clone());
      for (let k = 0; k < PER; k++) {
        const j = i * PER + k;
        dir.set(rnd() - 0.5, rnd() * 0.55 - 0.12, rnd() - 0.5).normalize();
        o.position.copy(at).addScaledVector(dir, rnd() * 0.2);
        turn.setFromUnitVectors(up, dir);
        o.quaternion.copy(turn);
        o.rotateY(rnd() * Math.PI * 2);
        o.scale.setScalar(0.1 + rnd() * 0.1);
        o.updateMatrix();
        leaves.setMatrixAt(j, o.matrix);
        // sunlit outside, deeper green inside the crown
        const outer = MathUtils.smoothstep(at.y, 2.5, 6.4);
        color.setHSL(0.235 + rnd() * 0.05 - outer * 0.015, 0.46 + rnd() * 0.14, 0.13 + rnd() * 0.08 + outer * 0.07);
        leaves.setColorAt(j, color);
        growL[j] = 0.1 + reach * 0.62 + rnd() * 0.14;
      }
    }
    leaves.geometry.setAttribute("aGrow", new InstancedBufferAttribute(growL, 1));
    leaves.frustumCulled = false;

    const fruitMat = new MeshStandardMaterial({ roughness: 0.38 });
    fruitMat.onBeforeCompile = (shader) => growing(shader, "uFruit", 0);
    const fruit = new InstancedMesh(new IcosahedronGeometry(1, 2), fruitMat, fruitAt.length * 2);
    const growF = new Float32Array(fruitAt.length * 2);
    fruitAt.forEach((p, i) => {
      for (let k = 0; k < 2; k++) {
        const j = i * 2 + k;
        o.rotation.set(0, 0, 0);
        o.position.copy(p).add(at.set((rnd() - 0.5) * 0.2, -0.08 - rnd() * 0.12, (rnd() - 0.5) * 0.2));
        const s = 0.034 + rnd() * 0.013;
        o.scale.set(s, s * 1.15, s);
        o.updateMatrix();
        fruit.setMatrixAt(j, o.matrix);
        const ripe = rnd();
        color.setHSL(ripe > 0.35 ? 0.05 + rnd() * 0.05 : 0.2, 0.75, ripe > 0.35 ? 0.34 : 0.36);
        fruit.setColorAt(j, color);
        growF[j] = rnd() * 0.8;
      }
    });
    fruit.geometry.setAttribute("aGrow", new InstancedBufferAttribute(growF, 1));
    fruit.frustumCulled = false;
    return { leaves, fruit };
  }, [data]);

  return (
    <>
      <primitive object={tree} />
      <primitive object={leaves} />
      <primitive object={fruit} />
    </>
  );
}

/** Red Telangana earth that fades into the horizon, with dry grass that greens outward from the trunk. */
function Ground() {
  const grass = useRef<InstancedMesh>(null);
  const COUNT = 15000;
  const material = useMemo(() => {
    const m = new MeshStandardMaterial({ color: "#6b5138", roughness: 1 });
    m.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, U);
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vGround;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvGround = (modelMatrix * vec4(position, 1.0)).xyz;");
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", `#include <common>\n${noise}\nvarying vec3 vGround;\nuniform float uLife;`)
        .replace(
          "#include <map_fragment>",
          `#include <map_fragment>
          vec2 g = vGround.xz;
          float n = fbm(vec3(g * 0.35, 1.0));
          float fine = snoise(vec3(g * 5.0, 2.0)) * 0.5 + snoise(vec3(g * 17.0, 5.0)) * 0.3;
          vec3 soil = mix(vec3(0.16, 0.09, 0.05), vec3(0.3, 0.19, 0.1), 0.5 + 0.5 * n) * (1.0 + 0.16 * fine);
          float spread = smoothstep(0.0, 0.35, uLife * 1.5 - length(g) / 26.0);
          vec3 turf = mix(vec3(0.1, 0.12, 0.03), vec3(0.2, 0.2, 0.06), 0.5 + 0.5 * snoise(vec3(g * 0.9, 8.0))) * (1.0 + 0.2 * fine);
          vec3 straw = vec3(0.3, 0.23, 0.12) * (1.0 + 0.2 * fine);
          float patches = smoothstep(-0.25, 0.35, n + 0.35 * snoise(vec3(g * 0.8, 3.0)));
          diffuseColor.rgb = mix(soil, mix(straw, turf, spread), patches * 0.85);
          // soft shade under the crown once it has leaves
          diffuseColor.rgb *= 1.0 - 0.45 * uLife * smoothstep(6.2, 1.0, length(g - vec2(1.0, -0.8)));`,
        );
    };
    return m;
  }, []);

  const { blade, bladeMat } = useMemo(() => {
    const blade = leafGeometry(0.09, 0.015, 0.45);
    const bladeMat = new MeshStandardMaterial({ side: DoubleSide, roughness: 0.9 });
    bladeMat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, U);
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nuniform float uLife;\nuniform float uTime;\nvarying float vGreen;\nvarying float vTip;")
        .replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
          vec3 root = instanceMatrix[3].xyz;
          vGreen = smoothstep(0.0, 0.35, uLife * 1.5 - length(root.xz) / 26.0);
          vTip = uv.y;
          transformed.y *= mix(0.6, 1.0, vGreen);
          transformed.x += 0.22 * position.y * position.y * sin(uTime * 0.9 + root.x * 0.6 + root.z * 0.4);`,
        );
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying float vGreen;\nvarying float vTip;")
        .replace(
          "#include <color_fragment>",
          "#include <color_fragment>\ndiffuseColor.rgb *= mix(vec3(0.42, 0.32, 0.16), vec3(0.2, 0.25, 0.06), vGreen) * mix(0.45, 1.15, vTip);",
        );
    };
    return { blade, bladeMat };
  }, []);

  useLayoutEffect(() => {
    const rnd = seeded(5);
    const o = new Object3D();
    const c = new Color();
    for (let i = 0; i < COUNT; i++) {
      // clumps, thicker away from the trunk, none right under the camera's feet
      const a = rnd() * Math.PI * 2;
      const r = 1.6 + Math.pow(rnd(), 0.7) * 15;
      const cl = Math.floor(rnd() * 5);
      o.position.set(Math.cos(a) * r + Math.sin(cl + r * 3) * 0.2, -0.02, Math.sin(a) * r + Math.cos(cl + a * 9) * 0.2);
      o.rotation.set((rnd() - 0.5) * 0.5, rnd() * 6.28, (rnd() - 0.5) * 0.5);
      o.scale.setScalar(0.1 + rnd() * rnd() * 0.26);
      o.updateMatrix();
      grass.current!.setMatrixAt(i, o.matrix);
      grass.current!.setColorAt(i, c.setScalar(0.75 + rnd() * 0.5));
    }
    grass.current!.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <>
      <mesh material={material} rotation-x={-Math.PI / 2} receiveShadow>
        <circleGeometry args={[120, 64]} />
      </mesh>
      <instancedMesh ref={grass} args={[blade, bladeMat, COUNT]} frustumCulled={false} />
    </>
  );
}

const _c = new Color();

export function TreeScene({ progress }: { progress: Progress }) {
  const sky = useMemo(() => makeSkyMaterial(), []);
  const fog = useMemo(() => new Fog("#1b2832", 14, 75), []);
  const key = useRef<DirectionalLight>(null);
  const hemi = useRef<HemisphereLight>(null);
  const tall = useThree((s) => s.size.width < s.size.height);

  useScrollCamera(progress, tall ? TALL : WIDE, {
    parallax: 0.18,
    onFrame: (t, time) => {
      let i = 0;
      while (i < LIGHT.length - 2 && t > LIGHT[i + 1]!.t) i++;
      const a = LIGHT[i]!;
      const b = LIGHT[i + 1]!;
      const k = MathUtils.smoothstep(t, a.t, b.t);
      const u = sky.uniforms;
      u.uTop!.value.lerpColors(a.top, b.top, k);
      u.uMid!.value.lerpColors(a.mid, b.mid, k);
      u.uHorizon!.value.lerpColors(a.hor, b.hor, k);
      u.uHill!.value.lerpColors(a.hill, b.hill, k);
      u.uSunColor!.value.lerpColors(a.sunC, b.sunC, k);
      u.uSun!.value = MathUtils.lerp(a.sun, b.sun, k);
      u.uStars!.value = MathUtils.lerp(a.stars, b.stars, k);
      u.uCloud!.value = MathUtils.lerp(a.cloud, b.cloud, k);
      u.uTime!.value = time;
      u.uSunDir!.value.set(0.55, 0.05 + t * 0.16, -0.85);
      // the sky writes raw sRGB; fog converts for itself, so it gets the same colour as a hex
      fog.color.copy(_c.setRGB(u.uHorizon!.value.r, u.uHorizon!.value.g, u.uHorizon!.value.b, "srgb"));
      key.current!.color.lerpColors(a.key, b.key, k);
      key.current!.intensity = MathUtils.lerp(a.keyI, b.keyI, k);
      hemi.current!.color.lerpColors(a.sky, b.sky, k);
      hemi.current!.groundColor.lerpColors(a.gr, b.gr, k);
      hemi.current!.intensity = MathUtils.lerp(a.amb, b.amb, k);
      U.uTime.value = time;
      U.uLife.value = MathUtils.smoothstep(t, 3.1 * B, 4.15 * B);
      U.uFruit.value = MathUtils.smoothstep(t, 3.85 * B, 4.7 * B);
    },
  });

  return (
    <>
      <primitive object={fog} attach="fog" />
      <Sky material={sky} />
      <hemisphereLight ref={hemi} />
      <directionalLight
        ref={key}
        position={[7, 9, 6]}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0006}
        shadow-normalBias={0.04}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
        shadow-camera-far={30}
      />
      <Tree />
      <Ground />
    </>
  );
}
