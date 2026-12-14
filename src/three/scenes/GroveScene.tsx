"use client";

import { useMemo } from "react";
import { useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import {
  Color,
  Fog,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  LinearFilter,
  LinearMipmapLinearFilter,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  NoColorSpace,
  PlaneGeometry,
  ShaderMaterial,
  Vector2,
} from "three";
import { Sky, makeSkyMaterial, raw } from "@/three/effects/Sky";
import { shaders } from "@/three/shaders";
import { seeded } from "@/three/models/foliage";
import { useScrollCamera, type Key } from "@/three/journey/camera";
import type { Progress } from "@/three/journey/store";
import noise from "@/three/shaders/common/noise.glsl";

/**
 * Sai Geetha Ashram. Bare red earth in the morning; as the reader scrolls, five hundred
 * trees come up out of it, nearest the centre first. Each tree is one quad carrying a
 * render of a real banyan model, so all 500 cost about as much as a single 3D tree.
 */
const COUNT = 500;
const HAZE = "#dfd2b4";
const KEYS: Key[] = [
  { t: 0, pos: [0, 6.5, 30], look: [0, 8.2, 0], fov: 42 },
  { t: 0.5, pos: [-5, 12, 33], look: [0, 7.6, -4], fov: 42 },
  { t: 1, pos: [4, 17, 35], look: [0, 7.6, -8], fov: 42 },
];

const U = { uGrow: { value: 0 }, uTime: { value: 0 } };

/** Evenly scattered spots: a jittered golden-angle spiral, stretched wide, with a clear path. */
function plant() {
  const rnd = seeded(1987);
  const spots: { x: number; z: number; r: number }[] = [];
  for (let i = 0; spots.length < COUNT; i++) {
    const r = 2.1 * Math.sqrt(i + 0.6);
    const a = i * 2.39996 + (rnd() - 0.5) * 0.25;
    const x = Math.cos(a) * r * 1.45 + (rnd() - 0.5) * 1.5;
    const z = Math.sin(a) * r * 0.95 - 10 + (rnd() - 0.5) * 1.5;
    if (z > 18 || Math.abs(x - 2.2 * Math.sin(z * 0.12)) < 1.5) continue;
    spots.push({ x, z, r });
  }
  return { spots: spots.sort((p, q) => p.z - q.z), rnd };
}

function Trees() {
  const map = useTexture("/images/our-master/grove-atlas.webp");
  const { trees, shade } = useMemo(() => {
    map.colorSpace = NoColorSpace;
    map.generateMipmaps = true;
    map.minFilter = LinearMipmapLinearFilter;
    map.magFilter = LinearFilter;
    map.anisotropy = 4;
    map.needsUpdate = true;
    const { spots, rnd } = plant();
    const far = Math.max(...spots.map((s) => s.r));
    const tree = new Float32Array(COUNT * 4);
    const look = new Float32Array(COUNT * 3);
    spots.forEach((s, i) => {
      tree.set([s.x, s.z, 3.0 + rnd() * 1.9, Math.floor(rnd() * 4)], i * 4);
      look.set([(s.r / far) * 0.74 + rnd() * 0.09, 0.82 + rnd() * 0.36, rnd() > 0.5 ? 1 : 0], i * 3);
    });
    const geo = (flat: boolean) => {
      const g = new InstancedBufferGeometry();
      const p = new PlaneGeometry(1, 1);
      g.index = p.index;
      g.setAttribute("position", p.attributes.position!);
      g.setAttribute("uv", p.attributes.uv!);
      g.setAttribute("aTree", new InstancedBufferAttribute(tree, 4));
      g.setAttribute("aLook", new InstancedBufferAttribute(look, 3));
      g.instanceCount = COUNT;
      g.name = flat ? "shade" : "trees";
      return g;
    };
    const trees = new Mesh(
      geo(false),
      new ShaderMaterial({
        vertexShader: shaders.grove.vertex,
        fragmentShader: shaders.grove.fragment,
        toneMapped: false,
        // drawn back to front (plant() sorts by depth), so soft leaf edges blend correctly
        transparent: true,
        uniforms: { uMap: { value: map }, uHaze: { value: raw(HAZE) }, uHazeRange: { value: new Vector2(34, 120) }, ...U },
      }),
    );
    // a soft patch of shade under each tree ties it to the ground
    const shade = new Mesh(
      geo(true),
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        toneMapped: false,
        uniforms: U,
        vertexShader: `attribute vec4 aTree; attribute vec3 aLook; uniform float uGrow; varying vec2 vUv; varying float vG;
          void main(){ vUv = uv * 2.0 - 1.0; float g = clamp((uGrow - aLook.x) / 0.16, 0.0, 1.0); vG = g;
          vec3 p = vec3(aTree.x + 0.5 + position.x * aTree.z * 1.25 * g, 0.02, aTree.y - 0.2 - position.y * aTree.z * 0.85 * g);
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,
        fragmentShader: "varying vec2 vUv; varying float vG; void main(){ float d = length(vUv); gl_FragColor = vec4(0.1, 0.1, 0.05, 0.5 * vG * smoothstep(1.0, 0.25, d)); }",
      }),
    );
    trees.frustumCulled = shade.frustumCulled = false;
    shade.renderOrder = 1;
    trees.renderOrder = 2;
    return { trees, shade };
  }, [map]);
  return (
    <>
      <primitive object={shade} />
      <primitive object={trees} />
    </>
  );
}

function Earth() {
  const material = useMemo(() => {
    const m = new MeshBasicMaterial({ toneMapped: false });
    m.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, U);
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vGround;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvGround = (modelMatrix * vec4(position, 1.0)).xyz;");
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", `#include <common>\n${noise}\nvarying vec3 vGround;\nuniform float uGrow;`)
        .replace(
          "#include <map_fragment>",
          `#include <map_fragment>
          vec2 g = vGround.xz;
          float n = fbm(vec3(g * 0.11, 1.0));
          float fine = snoise(vec3(g * 1.7, 2.0)) * 0.5 + snoise(vec3(g * 6.0, 5.0)) * 0.3;
          vec3 soil = mix(vec3(0.34, 0.2, 0.11), vec3(0.5, 0.33, 0.19), 0.5 + 0.5 * n) * (1.0 + 0.09 * fine);
          vec3 turf = mix(vec3(0.15, 0.17, 0.05), vec3(0.28, 0.27, 0.1), 0.5 + 0.5 * n) * (1.0 + 0.14 * fine);
          float r = length(vec2(g.x / 1.45, (g.y + 10.0) / 0.95)) / 48.0;
          float green = smoothstep(0.0, 0.3, uGrow * 1.2 - r) * smoothstep(-0.45, 0.2, n + 0.3 * fine);
          float path = smoothstep(1.3, 0.7, abs(g.x - 2.2 * sin(g.y * 0.12)) + 0.2 * fine);
          diffuseColor.rgb = mix(soil, turf, green * 0.85 * (1.0 - path));
          diffuseColor.rgb = pow(diffuseColor.rgb, vec3(1.35));`,
        );
    };
    return m;
  }, []);
  return (
    <mesh material={material} rotation-x={-Math.PI / 2}>
      <circleGeometry args={[220, 64]} />
    </mesh>
  );
}

export function GroveScene({ progress }: { progress: Progress }) {
  const fog = useMemo(() => new Fog(new Color(HAZE), 34, 130), []);
  const tall = useThree((s) => s.size.width < s.size.height);
  const sky = useMemo(() => {
    const m = makeSkyMaterial();
    const u = m.uniforms;
    u.uTop!.value = raw("#9db9b5");
    u.uMid!.value = raw("#cfd0b8");
    u.uHorizon!.value = raw(HAZE);
    u.uHill!.value = raw("#5d6f55");
    u.uSunColor!.value = raw("#ffdc9a");
    u.uSunDir!.value.set(-0.6, 0.22, -0.9);
    u.uSun!.value = 0.35;
    u.uCloud!.value = 0.4;
    return m;
  }, []);
  const keys = useMemo(() => (tall ? KEYS.map((k) => ({ ...k, fov: 54 })) : KEYS), [tall]);
  useScrollCamera(progress, keys, {
    parallax: 0.5,
    onFrame: (t, time) => {
      sky.uniforms.uTime!.value = time;
      U.uTime.value = time;
      U.uGrow.value = MathUtils.clamp((t - 0.1) / 0.68, 0, 1);
    },
  });
  return (
    <>
      <primitive object={fog} attach="fog" />
      <Sky material={sky} />
      <Earth />
      <Trees />
    </>
  );
}
