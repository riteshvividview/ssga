"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { Color, CustomBlending, InstancedBufferAttribute, InstancedBufferGeometry, MathUtils, MinEquation, OneFactor, PlaneGeometry, ShaderMaterial, Vector2, Vector3, type Texture } from "three";
import { seeded } from "@/three/models/foliage";
import { journey, type Progress } from "@/three/journey/store";
import { CROWN_FRAG, CROWN_VERT, GROUND_FRAG, GROUND_VERT, SHADOW_FRAG, SHADOW_VERT } from "./shaders";

const IMG = "/images/about-us/";
/** Five double rings of trees, one kind of tree each (cells of crowns.webp), round a single banyan. */
const RINGS = [2.75, 4.45, 6.15, 7.85, 9.55] as const;
const KIND = [4, 0, 1, 2, 5] as const;
const CENTRE = 3;

/** Every tree: x, z, size, own angle | cell, ring (−1 = centre), random, height */
function plant() {
  const rnd = seeded(1987);
  const a: number[] = [];
  const b: number[] = [];
  const add = (r: number, t: number, size: number, cell: number, ring: number, h: number) => {
    a.push(Math.cos(t) * r, Math.sin(t) * r, size, rnd() * 6.283);
    b.push(cell, ring, rnd(), h);
  };
  add(0, 0, 2.5, CENTRE, -1, 1.5);
  RINGS.forEach((mid, ring) => {
    for (const row of [-0.36, 0.36]) {
      const r = mid + row;
      const n = Math.round((r * 6.283) / 0.73);
      for (let i = 0; i < n; i++)
        add(r + (rnd() - 0.5) * 0.24, ((i + (row > 0 ? 0.5 : 0) + (rnd() - 0.5) * 0.4) / n) * 6.283, 0.7 + rnd() ** 2 * 0.62, KIND[ring]!, ring, 0.62 + rnd() * 0.3);
    }
  });
  return { a: new Float32Array(a), b: new Float32Array(b), n: a.length / 4 };
}

/** The day over the garden: sun's bearing (0 = it stands on the left) and height in degrees, colours. */
const DAY = [
  { t: 0, az: 0.1, el: 24, sun: "#ffd9a0", sky: "#b9c3da", tone: "#EBDFC8" },
  { t: 0.3, az: 0.75, el: 44, sun: "#ffefd0", sky: "#c6d3e6", tone: "#F0E6D2" },
  { t: 0.6, az: 1.6, el: 62, sun: "#fffaf0", sky: "#cfdcec", tone: "#F3EBDA" },
  { t: 1, az: 2.55, el: 38, sun: "#ffe6ba", sky: "#c6cfdf", tone: "#EBDFC8" },
].map((k) => ({ ...k, sun: new Color(k.sun), sky: new Color(k.sky), tone: new Color(k.tone).convertLinearToSRGB() }));

const smooth = (a: number, b: number, x: number) => MathUtils.smoothstep(x, a, b);

/** When each kind of tree is read (fractions of the section); AboutGarden uses the same times. */
export const KIND_AT = [0.5, 0.57, 0.64, 0.71, 0.78] as const;
export const WALK_AT = 0.85;

function useGardenMaterials(night: boolean) {
  const [crowns, light, side, ground] = useTexture([`${IMG}crowns.webp`, `${IMG}crowns-light.webp`, `${IMG}crowns-side.webp`, `${IMG}ground.webp`]) as [Texture, Texture, Texture, Texture];
  return useMemo(() => {
    for (const t of [crowns, light, side]) t.anisotropy = 4;
    ground.wrapS = ground.wrapT = 1000;
    ground.anisotropy = 4;
    ground.needsUpdate = true;
    const u = {
      tCrowns: { value: crowns }, tLight: { value: light }, tSide: { value: side }, tGround: { value: ground },
      uTime: { value: 0 }, uRot: { value: 0 }, uGrow: { value: 0 }, uNight: { value: night ? 1 : 0 }, uLamps: { value: 0 },
      uAz: { value: 0 }, uEl: { value: 0.8 }, uSun: { value: new Color() }, uSky: { value: new Color() }, uTone: { value: new Color() },
      uActive: { value: -1 }, uFocus: { value: 0 }, uWalkRing: { value: 0 }, uWalk: { value: 0 }, uCentre: { value: new Vector2() },
    };
    const trees = plant();
    const quad = new PlaneGeometry(1, 1);
    const g = new InstancedBufferGeometry();
    g.index = quad.index;
    g.setAttribute("position", quad.attributes.position!);
    g.setAttribute("uv", quad.attributes.uv!);
    g.setAttribute("a", new InstancedBufferAttribute(trees.a, 4));
    g.setAttribute("b", new InstancedBufferAttribute(trees.b, 4));
    g.instanceCount = trees.n;
    const make = (vertexShader: string, fragmentShader: string, o: object) => new ShaderMaterial({ uniforms: u, vertexShader, fragmentShader, depthTest: false, depthWrite: false, toneMapped: false, ...o });
    return {
      u, g, quad,
      ground: make(GROUND_VERT, GROUND_FRAG, {}),
      // the darkest shadow wins where two overlap, as on real ground
      shadow: make(SHADOW_VERT, SHADOW_FRAG, { transparent: true, blending: CustomBlending, blendEquation: MinEquation, blendSrc: OneFactor, blendDst: OneFactor }),
      crown: make(CROWN_VERT, CROWN_FRAG, { transparent: true, premultipliedAlpha: true }),
    };
  }, [crowns, light, side, ground, night]);
}

const _v = new Vector3();

/** A round garden straight from above. By day it is a sundial; at night lamps burn along its paths. */
function Garden({ progress, night = false }: { progress: Progress; night?: boolean }) {
  const m = useGardenMaterials(night);
  const reduced = useMemo(() => matchMedia("(prefers-reduced-motion: reduce)").matches, []);
  const size = useThree((s) => s.size);
  const t = useRef(progress.value);
  useEffect(() => () => [m.g, m.quad, m.ground, m.shadow, m.crown].forEach((x) => x.dispose()), [m]);

  useFrame(({ camera, clock }, dt) => {
    const step = Math.min(dt, 0.05);
    t.current = reduced ? progress.value : t.current + (progress.value - t.current) * (1 - Math.exp(-step * 3.2));
    const p = t.current;
    const u = m.u;
    u.uTime.value = reduced ? 0 : clock.elapsedTime;
    const since = journey.revealedAt === null ? 0 : (performance.now() - journey.revealedAt) / 1000;
    u.uGrow.value = reduced || night ? 1 : Math.min(1, since / 3.6);

    let i = 0;
    while (i < DAY.length - 2 && p > DAY[i + 1]!.t) i++;
    const [a, b] = [DAY[i]!, DAY[i + 1]!];
    const k = MathUtils.clamp((p - a.t) / (b.t - a.t), 0, 1);
    u.uAz.value = night ? 0.9 : MathUtils.lerp(a.az, b.az, k);
    u.uEl.value = MathUtils.degToRad(night ? 50 : MathUtils.lerp(a.el, b.el, k));
    u.uSun.value.lerpColors(a.sun, b.sun, k);
    u.uSky.value.lerpColors(a.sky, b.sky, k);
    u.uTone.value.lerpColors(a.tone, b.tone, k);

    // the kind of tree being read, and the steps round it
    if (!night) {
      let ring = -1;
      KIND_AT.forEach((at, r) => p >= at - 0.012 && (ring = r));
      const on = ring >= 0 && p < WALK_AT - 0.005;
      const ease = 1 - Math.exp(-step * 4);
      u.uFocus.value += ((on ? 1 : 0) - u.uFocus.value) * ease;
      if (on) u.uActive.value += (ring - u.uActive.value) * (u.uFocus.value < 0.05 ? 1 : ease);
      u.uWalk.value = smooth(WALK_AT - 0.02, 0.97, p);
    } else u.uLamps.value = reduced ? 1 : smooth(0.0, 0.75, p);

    u.uRot.value = (night ? 2.2 : 0) + p * (night ? 0.35 : 1.15) + (reduced ? 0 : clock.elapsedTime * 0.006);

    // straight down; the garden stands right of the words, on a phone above them
    const aspect = size.width / size.height;
    const phone = size.width < 768;
    const cam = camera as typeof camera & { fov: number; updateProjectionMatrix: () => void };
    if (cam.fov !== 30) {
      cam.fov = 30;
      cam.updateProjectionMatrix();
    }
    const close = night ? 0 : smooth(0.02, 0.3, p) * 0.12 - smooth(0.82, 1, p) * 0.1;
    const open = reduced || night ? 0 : Math.pow(1 - Math.min(1, since / 4.2), 3);
    // height of the picture in garden units
    const view = (phone ? 17.5 / aspect : Math.max(18.5, 33 / aspect)) * (1 - close + open * 0.5);
    const h = view / (2 * Math.tan(Math.PI / 12));
    const right = phone ? 0 : Math.max(view * aspect * 0.5 - 9.4, 10.8 - view * aspect * 0.07);
    const up = phone ? view * 0.5 - (night ? 5 : 7.2) : night ? 0 : -0.75;
    const [px, py] = [journey.pointerSmooth.x, journey.pointerSmooth.y];
    journey.pointerSmooth.lerp(journey.pointer, 1 - Math.exp(-step * 3));
    const tilt = reduced ? 0 : 0.02;
    cam.up.set(0, 0, -1);
    cam.position.set(-right + px * h * tilt, h, up - py * h * tilt);
    cam.lookAt(_v.set(-right, 0, up));
  });

  return (
    <group>
      <mesh geometry={m.quad} material={m.ground} frustumCulled={false} renderOrder={0} />
      <mesh geometry={m.g} material={m.shadow} frustumCulled={false} renderOrder={1} />
      <mesh geometry={m.g} material={m.crown} frustumCulled={false} renderOrder={2} />
    </group>
  );
}

export const DayGarden = ({ progress }: { progress: Progress }) => <Garden progress={progress} />;
export const NightGarden = ({ progress }: { progress: Progress }) => <Garden progress={progress} night />;
