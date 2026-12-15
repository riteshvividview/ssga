"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { BufferAttribute, BufferGeometry, ShaderMaterial, Vector3 } from "three";
import { seeded } from "@/three/models/foliage";
import type { Progress } from "@/three/journey/store";

type Seg = { pts: Vector3[]; r: number[]; d: number[]; kind: number };

/** Root systems of three trees, grown downwards and outwards, and fine threads joining them. */
function grow() {
  const rnd = seeded(1967);
  const segs: Seg[] = [];
  const tips: { p: Vector3; d: number; tree: number }[] = [];
  let budget = 0;
  const branch = (p: Vector3, dir: Vector3, r: number, d: number, tree: number, depth: number) => {
    if (--budget < 0) return;
    const pts = [p.clone()];
    const rs = [r];
    const ds = [d];
    const q = p.clone();
    const v = dir.clone();
    const n = 5 + Math.floor(rnd() * 5);
    for (let i = 0; i < n; i++) {
      v.add(new Vector3(rnd() - 0.5, (rnd() - 0.62) * 0.7, (rnd() - 0.5) * 0.6).multiplyScalar(0.55)).normalize();
      const len = 0.22 + rnd() * 0.25;
      q.addScaledVector(v, len);
      d += len;
      r *= 0.93;
      pts.push(q.clone());
      rs.push(r);
      ds.push(d);
      if (depth < 5 && i > 1 && rnd() < 0.3) {
        const side = new Vector3(rnd() - 0.5, -rnd() * 0.6, rnd() - 0.5).normalize();
        branch(q, v.clone().lerp(side, 0.75).normalize(), r * 0.68, d, tree, depth + 1);
      }
    }
    segs.push({ pts, r: rs, d: ds, kind: 0 });
    if (r > 0.012 && depth < 6) {
      branch(q, v.clone().add(new Vector3((rnd() - 0.5) * 0.8, -0.2, 0)).normalize(), r * 0.82, d, tree, depth + 1);
      if (rnd() < 0.6) branch(q, new Vector3(rnd() - 0.5, -0.4, rnd() - 0.5).normalize(), r * 0.6, d, tree, depth + 1);
    } else tips.push({ p: q.clone(), d, tree });
  };
  [-5.6, 0.4, 6.2].forEach((x, tree) => {
    const base = new Vector3(x, 0, (rnd() - 0.5) * 1.5);
    for (let k = 0; k < 7; k++) {
      budget = 34;
      const a = (k / 7) * Math.PI * 2 + rnd();
      branch(base, new Vector3(Math.cos(a) * 0.9, -0.55 - rnd() * 0.5, Math.sin(a) * 0.7).normalize(), 0.09 + rnd() * 0.04, 0, tree, 0);
    }
  });
  // the wood-wide-web: threads between the tips of neighbouring trees
  for (const a of tips)
    for (const b of tips) {
      if (a.tree >= b.tree || a.p.distanceTo(b.p) > 2.4 || rnd() > 0.14) continue;
      const pts: Vector3[] = [];
      const mid = a.p.clone().lerp(b.p, 0.5).add(new Vector3(0, -0.3 - rnd() * 0.5, (rnd() - 0.5) * 0.8));
      for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        pts.push(a.p.clone().multiplyScalar((1 - t) ** 2).addScaledVector(mid, 2 * t * (1 - t)).addScaledVector(b.p, t * t).add(new Vector3((rnd() - 0.5) * 0.02, (rnd() - 0.5) * 0.02, 0)));
      }
      segs.push({ pts, r: pts.map(() => 0.01), d: pts.map((_, i) => a.d + i * 0.25), kind: 1 });
    }
  return segs;
}

/** Tubes with a taper; per vertex: distance along the root (for the pulses) and kind. */
function tubes(segs: Seg[]) {
  const pos: number[] = [];
  const nor: number[] = [];
  const dist: number[] = [];
  const kind: number[] = [];
  const idx: number[] = [];
  const S = 4;
  const up = new Vector3(0, 0, 1);
  for (const s of segs) {
    const start = pos.length / 3;
    s.pts.forEach((p, i) => {
      const tan = s.pts[Math.min(i + 1, s.pts.length - 1)]!.clone().sub(s.pts[Math.max(i - 1, 0)]!).normalize();
      const n1 = new Vector3().crossVectors(tan, Math.abs(tan.z) > 0.9 ? new Vector3(1, 0, 0) : up).normalize();
      const n2 = new Vector3().crossVectors(tan, n1);
      for (let k = 0; k < S; k++) {
        const a = (k / S) * Math.PI * 2;
        const n = n1.clone().multiplyScalar(Math.cos(a)).addScaledVector(n2, Math.sin(a));
        pos.push(p.x + n.x * s.r[i]!, p.y + n.y * s.r[i]!, p.z + n.z * s.r[i]!);
        nor.push(n.x, n.y, n.z);
        dist.push(s.d[i]!);
        kind.push(s.kind);
      }
      if (i)
        for (let k = 0; k < S; k++) {
          const a = start + (i - 1) * S + k;
          const b = start + (i - 1) * S + ((k + 1) % S);
          idx.push(a, a + S, b, b, a + S, b + S);
        }
    });
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute("normal", new BufferAttribute(new Float32Array(nor), 3));
  g.setAttribute("aDist", new BufferAttribute(new Float32Array(dist), 1));
  g.setAttribute("aKind", new BufferAttribute(new Float32Array(kind), 1));
  g.setIndex(idx);
  return g;
}

const VERT = /* glsl */ `
attribute float aDist, aKind;
varying float vDist, vKind, vRim, vDepth;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vec3 n = normalize(normalMatrix * normal);
  vRim = 1.0 - abs(dot(n, normalize(-mv.xyz)));
  vDist = aDist; vKind = aKind; vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`;
const FRAG = /* glsl */ `
precision highp float;
varying float vDist, vKind, vRim, vDepth;
uniform float uTime, uFlow, uFar;
void main() {
  /* signals travel along the roots from tree to tree */
  float pulse = pow(smoothstep(0.82, 1.0, fract(vDist * 0.35 - uTime * 0.22)), 1.5) * uFlow;
  float fog = clamp(1.0 - (vDepth - 6.0) / uFar, 0.0, 1.0);
  vec3 wood = vec3(0.55, 0.36, 0.22) * (0.35 + 1.1 * pow(vRim, 1.3));
  vec3 glow = vec3(1.0, 0.72, 0.32) * pulse * 2.4;
  vec3 thread = vec3(0.95, 0.88, 0.66) * (0.3 + pulse * 2.2);
  vec3 c = mix(wood + glow, thread, vKind);
  gl_FragColor = vec4(mix(vec3(0.071, 0.051, 0.035), c, fog), 1.0);
}`;

/** Under the ground: roots of three trees and the threads between them, lit by travelling signals. */
export function RootsScene({ progress }: { progress: Progress }) {
  const size = useThree((s) => s.size);
  const reduced = useMemo(() => matchMedia("(prefers-reduced-motion: reduce)").matches, []);
  const t = useRef(progress.value);
  const { geo, mat } = useMemo(() => {
    const geo = tubes(grow());
    const mat = new ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: { uTime: { value: 0 }, uFlow: { value: 1 }, uFar: { value: 14 } } });
    return { geo, mat };
  }, []);
  useEffect(() => () => (geo.dispose(), mat.dispose()), [geo, mat]);
  useFrame(({ camera, clock }, dt) => {
    t.current += (progress.value - t.current) * (reduced ? 1 : 1 - Math.exp(-Math.min(dt, 0.05) * 3));
    const p = t.current;
    mat.uniforms.uTime.value = reduced ? 30 : clock.elapsedTime;
    const tall = size.width < size.height;
    // down along the roots, the camera turning slowly round them; the roots stand right of the words
    const a = -0.35 + p * 0.7 + (reduced ? 0 : Math.sin(clock.elapsedTime * 0.1) * 0.03);
    const dist = tall ? 16 : 12.5;
    const x = tall ? 0.4 : -3.4;
    camera.position.set(x + Math.sin(a) * dist, -1.2 - p * 4.6, Math.cos(a) * dist);
    camera.lookAt(x + 0.4, -2.2 - p * 4.4, 0);
  });
  return <mesh geometry={geo} material={mat} frustumCulled={false} />;
}
