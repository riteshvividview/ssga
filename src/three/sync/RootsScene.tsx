"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, ShaderMaterial, Vector3 } from "three";
import { seeded } from "@/three/models/foliage";
import type { Progress } from "@/three/journey/store";

type Root = { pts: Vector3[]; r0: number; r1: number; d0: number; len: number; kind: number };
type Plan = { seed: number; trees: [number, number][]; mains: number; budget: number; threads: number; spread: number };

/**
 * Roots grown as smooth curves: each one bends a little at every step, thins steadily towards
 * its tip and gives off side roots that start from its own surface. Optional fine threads
 * (the wood-wide-web) join the tips of neighbouring trees.
 */
function grow(plan: Plan) {
  const rnd = seeded(plan.seed);
  const roots: Root[] = [];
  const tips: { p: Vector3; d: number; tree: number }[] = [];
  let budget = 0;
  const branch = (p: Vector3, dir: Vector3, r: number, d: number, tree: number, depth: number) => {
    if (--budget < 0 || r < 0.006) return;
    const pts = [p.clone()];
    const q = p.clone();
    const v = dir.clone();
    const steps = 7 + Math.floor(rnd() * 6);
    const step = 0.16 + r * 1.4;
    const r1 = r * (0.42 + rnd() * 0.12);
    const children: [Vector3, Vector3, number, number][] = [];
    for (let i = 1; i <= steps; i++) {
      // gentle bends; roots sink and spread
      v.add(new Vector3((rnd() - 0.5) * 0.36, (rnd() - 0.66) * 0.26, (rnd() - 0.5) * 0.3)).normalize();
      q.addScaledVector(v, step);
      pts.push(q.clone());
      const t = i / steps;
      if (depth < 4 && i > 2 && i < steps - 1 && rnd() < 0.24) {
        const side = new Vector3().crossVectors(v, new Vector3(0, 1, 0)).normalize().multiplyScalar(rnd() < 0.5 ? -1 : 1);
        children.push([q.clone(), v.clone().lerp(side, 0.6).add(new Vector3(0, -0.25, 0)).normalize(), (r + (r1 - r) * t) * 0.62, d + step * i]);
      }
    }
    const len = step * steps;
    roots.push({ pts, r0: r, r1, d0: d, len, kind: 0 });
    for (const [cp, cv, cr, cd] of children) branch(cp, cv, cr, cd, tree, depth + 1);
    if (depth < 5 && r1 > 0.012) {
      branch(q, v.clone().add(new Vector3((rnd() - 0.5) * 0.5, -0.12, (rnd() - 0.5) * 0.4)).normalize(), r1, d + len, tree, depth + 1);
      if (rnd() < 0.45) branch(q, v.clone().add(new Vector3((rnd() - 0.5) * 1.1, -0.1, (rnd() - 0.5) * 0.8)).normalize(), r1 * 0.75, d + len, tree, depth + 1);
    } else tips.push({ p: q.clone(), d: d + len, tree });
  };
  plan.trees.forEach(([x, z], tree) => {
    const base = new Vector3(x, 0, z);
    for (let k = 0; k < plan.mains; k++) {
      budget = plan.budget;
      const a = (k / plan.mains) * Math.PI * 2 + rnd() * 0.5;
      branch(base.clone().add(new Vector3(Math.cos(a) * 0.18, 0, Math.sin(a) * 0.18)), new Vector3(Math.cos(a) * plan.spread, -0.75 - rnd() * 0.3, Math.sin(a) * plan.spread * 0.8).normalize(), 0.1 + rnd() * 0.03, 0, tree, 0);
    }
  });
  // the wood-wide-web: a fine thread sagging between tips of two trees
  let made = 0;
  for (const a of tips)
    for (const b of tips) {
      if (made >= plan.threads || a.tree >= b.tree || a.p.distanceTo(b.p) > 2.6 || rnd() > 0.3) continue;
      made++;
      const mid = a.p.clone().lerp(b.p, 0.5).add(new Vector3(0, -0.35 - rnd() * 0.4, (rnd() - 0.5) * 0.6));
      roots.push({ pts: [a.p.clone(), a.p.clone().lerp(mid, 0.55), mid, b.p.clone().lerp(mid, 0.55), b.p.clone()], r0: 0.008, r1: 0.008, d0: a.d, len: a.p.distanceTo(b.p) * 1.2, kind: 1 });
    }
  return roots;
}

/** Smooth tapered tubes along Catmull-Rom curves; per vertex: distance along the root and kind. */
function tubes(roots: Root[]) {
  const pos: number[] = [];
  const nor: number[] = [];
  const dist: number[] = [];
  const kind: number[] = [];
  const grid: number[] = [];
  const idx: number[] = [];
  const S = 6;
  const n1 = new Vector3();
  const n2 = new Vector3();
  const ref = new Vector3();
  for (const root of roots) {
    const curve = new CatmullRomCurve3(root.pts, false, "centripetal");
    const segs = Math.max(5, Math.round(root.pts.length * (root.r0 > 0.03 ? 2.5 : 1.5)));
    const frames = curve.computeFrenetFrames(segs, false);
    const start = pos.length / 3;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const p = curve.getPointAt(t);
      // the tip closes to a point; the start swells a little where it leaves its parent
      const r = (root.r0 + (root.r1 - root.r0) * t) * (i === segs && root.kind === 0 ? 0.25 : 1) * (1 + 0.25 * Math.max(0, 1 - t * 6));
      n1.copy(frames.normals[i]!);
      n2.copy(frames.binormals[i]!);
      // S + 1 points round each ring: the seam is doubled so the wire grid does not smear across it
      for (let k = 0; k <= S; k++) {
        const a = (k / S) * Math.PI * 2;
        ref.copy(n1).multiplyScalar(Math.cos(a)).addScaledVector(n2, Math.sin(a));
        pos.push(p.x + ref.x * r, p.y + ref.y * r, p.z + ref.z * r);
        nor.push(ref.x, ref.y, ref.z);
        dist.push(root.d0 + root.len * t);
        kind.push(root.kind);
        grid.push(k, i);
      }
      if (i)
        for (let k = 0; k < S; k++) {
          const a = start + (i - 1) * (S + 1) + k;
          const b = a + 1;
          idx.push(a, a + S + 1, b, b, a + S + 1, b + S + 1);
        }
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute("normal", new BufferAttribute(new Float32Array(nor), 3));
  g.setAttribute("aDist", new BufferAttribute(new Float32Array(dist), 1));
  g.setAttribute("aKind", new BufferAttribute(new Float32Array(kind), 1));
  g.setAttribute("aGrid", new BufferAttribute(new Float32Array(grid), 2));
  g.setIndex(idx);
  return g;
}

const VERT = /* glsl */ `
attribute float aDist, aKind;
attribute vec2 aGrid;
varying float vDist, vKind, vRim, vDepth, vUp;
varying vec2 vGrid;
void main() {
  vGrid = aGrid;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vec3 n = normalize(normalMatrix * normal);
  vRim = 1.0 - abs(dot(n, normalize(-mv.xyz)));
  vUp = normal.y * 0.5 + 0.5;
  vDist = aDist; vKind = aKind; vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`;
/* Display colours. uDay = 1: dark wood on the light page; 0: lit roots in the dark earth. */
const FRAG = /* glsl */ `
precision highp float;
varying float vDist, vKind, vRim, vDepth, vUp;
varying vec2 vGrid;
uniform float uTime, uDay, uFar;
uniform vec3 uBg;
uniform float uH, uEdge;
void main() {
  /* the picture melts into the page at its bottom edge (and top, for the day roots) */
  float y = gl_FragCoord.y / uH;
  float edge = uEdge > 0.5 ? smoothstep(0.0, 0.22, y) * smoothstep(1.0, 0.86, y) : 1.0;
  float pulse = pow(smoothstep(0.84, 1.0, fract(vDist * 0.3 - uTime * 0.2)), 1.5);
  float fog = clamp(1.0 - (vDepth - 7.0) / uFar, 0.0, 1.0);
  vec3 night = vec3(0.5, 0.33, 0.2) * (0.3 + 1.0 * pow(vRim, 1.3)) + vec3(1.0, 0.72, 0.32) * pulse * 2.2;
  vec3 day = mix(vec3(0.24, 0.15, 0.09), vec3(0.52, 0.38, 0.25), vUp * 0.7 + vRim * 0.3) + vec3(0.95, 0.66, 0.22) * pulse * 0.9;
  vec3 wood = mix(night, day, uDay);
  vec3 thread = mix(vec3(0.95, 0.88, 0.66) * (0.3 + pulse * 2.2), vec3(0.75, 0.55, 0.2) * (0.6 + pulse), uDay);
  /* wireframe: the tube's own rings and seams drawn as fine lines, anti-aliased by screen-space width */
  vec2 g = abs(fract(vGrid - 0.5) - 0.5) / max(fwidth(vGrid), 1e-4);
  float wire = 1.0 - smoothstep(0.0, 1.2, min(g.x, g.y));
  vec3 col = mix(wood, thread, vKind);
  vec3 lineCol = mix(vec3(1.0, 0.78, 0.42) * (0.55 + 0.9 * vRim) + vec3(1.0, 0.85, 0.5) * pulse * 2.0, vec3(0.42, 0.27, 0.14) + vec3(0.9, 0.6, 0.2) * pulse, uDay);
  vec3 face = mix(uBg, col, mix(0.22, 0.35, uDay));
  col = mix(face, lineCol, wire * (1.0 - vKind * 0.3));
  /* threads are already thin: keep them as glowing lines */
  col = mix(col, mix(wood, thread, vKind), vKind * 0.6);
  /* at night the roots sit back behind the words: a quiet presence, the pulses a little brighter */
  float amt = mix(0.38 + 0.3 * pulse, 1.0, uDay);
  gl_FragColor = vec4(mix(uBg, col, fog * edge * amt), 1.0);
}`;

function Roots({ progress, plan, day, bg, frame }: { progress: Progress; plan: Plan; day: boolean; bg: string; frame: (p: number, tall: boolean) => { pos: [number, number, number]; look: [number, number, number] } }) {
  const size = useThree((s) => s.size);
  const reduced = useMemo(() => matchMedia("(prefers-reduced-motion: reduce)").matches, []);
  const t = useRef(progress.value);
  const { geo, mat } = useMemo(() => {
    const geo = tubes(grow(plan));
    const mat = new ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, toneMapped: false, uniforms: { uTime: { value: 0 }, uDay: { value: day ? 1 : 0 }, uFar: { value: 14 }, uBg: { value: new Color(bg) }, uH: { value: 1 }, uEdge: { value: day ? 1 : 0 } } });
    return { geo, mat };
  }, [plan, day, bg]);
  useEffect(() => () => (geo.dispose(), mat.dispose()), [geo, mat]);
  useFrame(({ camera, clock, gl }, dt) => {
    mat.uniforms.uH.value = gl.domElement.height;
    t.current += (progress.value - t.current) * (reduced ? 1 : 1 - Math.exp(-Math.min(dt, 0.05) * 3));
    mat.uniforms.uTime.value = reduced ? 30 : clock.elapsedTime;
    const f = frame(t.current + (reduced ? 0 : Math.sin(clock.elapsedTime * 0.1) * 0.01), size.width < size.height);
    camera.position.set(...f.pos);
    camera.lookAt(...f.look);
  });
  return <mesh geometry={geo} material={mat} frustumCulled={false} />;
}

const NIGHT: Plan = { seed: 1967, trees: [[-5.6, 0.4], [0.4, -0.6], [6.2, 0.3]], mains: 8, budget: 30, threads: 60, spread: 0.95 };
const DAY: Plan = { seed: 2021, trees: [[0, 0]], mains: 8, budget: 14, threads: 0, spread: 1.25 };

/** Plug-in page: under the ground at night, three trees joined by lit threads. */
export function RootsScene({ progress }: { progress: Progress }) {
  return (
    <Roots
      progress={progress}
      plan={NIGHT}
      day={false}
      bg="#120D09"
      frame={(p, tall) => {
        const a = -0.35 + p * 0.7;
        const d = tall ? 16 : 12.5;
        const x = tall ? 0.4 : -3.4;
        return { pos: [x + Math.sin(a) * d, -1.2 - p * 4.6, Math.cos(a) * d], look: [x + 0.4, -2.2 - p * 4.4, 0] };
      }}
    />
  );
}

/** Sync with Nature: the roots of one tree, drawn dark on the light page, turning slowly. */
export function DayRootsScene({ progress }: { progress: Progress }) {
  return (
    <Roots
      progress={progress}
      plan={DAY}
      day
      bg="#F4EFD8"
      frame={(p, tall) => {
        const a = 0.5 + p * 0.9;
        const d = tall ? 16 : 12;
        const x = tall ? 0 : -3.8;
        return { pos: [Math.sin(a) * d + x * Math.cos(a), 0.4 - p * 1.2, Math.cos(a) * d - x * Math.sin(a)], look: [x * Math.cos(a), -2.2 - p * 0.5, -x * Math.sin(a)] };
      }}
    />
  );
}
