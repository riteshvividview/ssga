"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { BufferAttribute, BufferGeometry, Color, DoubleSide, DynamicDrawUsage, InstancedBufferAttribute, InstancedMesh, MeshLambertMaterial, SRGBColorSpace } from "three";
import { detectDeviceTier } from "@/lib/webgl";
import { seeded } from "@/three/models/foliage";
import { journey } from "@/three/journey/store";
import { buildFormations, kindsOf, type Formation, type FormationName } from "./formations";

/** One petal, stalk at the origin, 1 long along +Y, cupped and curled at the tip. */
function petalGeometry() {
  const [cols, rows] = [4, 5];
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  for (let r = 0; r <= rows; r++)
    for (let c = 0; c <= cols; c++) {
      const u = c / cols;
      const v = r / rows;
      const x = u - 0.5;
      pos.push(x * (1 - 0.1 * v), v, x * x * 0.75 + 0.2 * v * v - 0.16 * v ** 5 + 0.03 * Math.sin(u * 9) * v);
      uv.push(u, v);
    }
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const a = r * (cols + 1) + c;
      idx.push(a, a + 1, a + cols + 2, a, a + cols + 2, a + cols + 1);
    }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute("uv", new BufferAttribute(new Float32Array(uv), 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Cell of each kind in the 2 × 2 texture (u, v offsets). */
const CELL = [[0, 0.5], [0.5, 0.5], [0, 0], [0.5, 0]] as const;
const BROWN = new Color("#5a2f12");

type Cue = { name: FormationName; el: HTMLElement; anchor: HTMLElement; span: number };
const smooth = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

/**
 * The petals of the whole page. Elements with `data-petals="<formation>"` are cues: as a cue
 * rises from the bottom of the screen the petals fly from the previous formation into this one.
 * `data-petals-on="#id"` places the formation on another element than the cue itself.
 * The camera is orthographic in CSS pixels, so shapes line up with the page.
 */
export function PetalScene() {
  const size = useThree((s) => s.size);
  const tall = size.width < size.height;
  const tier = useMemo(() => detectDeviceTier(), []);
  const n = tall ? 2500 : tier === "low" ? 3000 : 4200;
  const map = useTexture("/images/uttaradhikari/petals.webp");
  const reduced = useMemo(() => matchMedia("(prefers-reduced-motion: reduce)").matches, []);

  const { mesh, forms, rand, point, inner } = useMemo(() => {
    map.colorSpace = SRGBColorSpace;
    map.anisotropy = 4;
    map.needsUpdate = true;
    const kind = kindsOf(n);
    const geometry = petalGeometry();
    const cell = new Float32Array(n * 2);
    kind.forEach((k, i) => cell.set(CELL[k]!, i * 2));
    geometry.setAttribute("aCell", new InstancedBufferAttribute(cell, 2));
    const material = new MeshLambertMaterial({ map, emissive: "#ffffff", emissiveMap: map, emissiveIntensity: 0.3, side: DoubleSide, alphaTest: 0.5, alphaToCoverage: true, premultipliedAlpha: true });
    const inner = { value: 0 }; // how deep the layers of the single marigold shade each other
    const point = { value: 0 }; // how far the yellow petals are drawn out into sunflower rays
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uPoint = point;
      shader.uniforms.uInner = inner;
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nattribute vec2 aCell;\nuniform float uPoint;\nvarying float vAlong;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvAlong = uv.y;\nfloat ray = uPoint * step(aCell.x + aCell.y, 0.1);\ntransformed.x *= 1.0 - ray * (0.36 + 0.56 * smoothstep(0.45, 1.0, uv.y));")
        .replace("#include <uv_vertex>", "#include <uv_vertex>\nvMapUv = uv * 0.5 + aCell;\nvEmissiveMapUv = vMapUv;");
      // light that passes through a petal is tinted like the petal, and shaded like it
      // the stalk end of a petal lies deep in the flower, in shade
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying float vAlong;\nuniform float uInner;")
        .replace("#include <color_fragment>", "#include <color_fragment>\nfloat deep = mix(mix(0.5, 1.06, smoothstep(0.05, 0.85, vAlong)), mix(0.22, 1.16, smoothstep(0.42, 0.98, vAlong)), uInner);\ndiffuseColor.rgb *= deep;")
        .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance *= vColor.rgb * deep;");
    };
    const mesh = new InstancedMesh(geometry, material, n);
    mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    mesh.instanceColor = new InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3);
    mesh.instanceColor.setUsage(DynamicDrawUsage);
    mesh.frustumCulled = false;
    const rnd = seeded(77);
    const rand = Float32Array.from({ length: n * 4 }, rnd);
    return { mesh, forms: buildFormations(n, kind, tall), rand, point, inner };
  }, [map, n, tall]);
  useEffect(() => () => {
    mesh.geometry.dispose();
    mesh.material.dispose();
    mesh.dispose();
  }, [mesh]);

  const cues = useRef<Cue[]>([]);
  useLayoutEffect(() => {
    cues.current = [...document.querySelectorAll<HTMLElement>("[data-petals]")].map((el) => ({
      name: el.dataset.petals as FormationName,
      el,
      anchor: (el.dataset.petalsOn && document.querySelector<HTMLElement>(el.dataset.petalsOn)) || el,
      span: Number(el.dataset.petalsSpan ?? 0.7),
    }));
  }, []);

  const pa = useMemo(() => ({ x: 0, y: 0, z: 0, s: 0, qx: 0, qy: 0, qz: 0, qw: 1 }), []);
  const pb = useMemo(() => ({ ...pa }), [pa]);

  useFrame(({ clock }) => {
    const { width: vw, height: vh } = size;
    const time = reduced ? 40 : clock.elapsedTime;
    const list = cues.current;
    if (!list.length) return;

    // which two formations are we between, and how far?
    let to = 0;
    let mix = 1;
    for (let c = 1; c < list.length; c++) {
      const top = list[c]!.el.getBoundingClientRect().top;
      const p = (vh - top) / (vh * list[c]!.span);
      if (p <= 0) break;
      to = c;
      mix = Math.min(1, p);
    }
    let A: Formation;
    let B = forms[list[to]!.name];
    let anchorA: HTMLElement | null = null;
    const anchorB = list[to]!.anchor;
    if (to === 0) {
      // the opening: the carpet parts and becomes the garland
      A = forms.carpet;
      mix = reduced ? 1 : journey.revealedAt === null ? 0 : Math.min(1, (performance.now() - journey.revealedAt) / 3400);
    } else {
      A = forms[list[to - 1]!.name];
      anchorA = list[to - 1]!.anchor;
      if (mix >= 1) A = B;
    }
    if (mix <= 0) B = A;

    const unit = Math.min(1.15, Math.max(0.62, vw / 1500)) * (vw < vh ? 1 : Math.min(1.1, Math.max(0.8, vh / 800)));
    const cover = Math.sqrt((vw * vh) / n) * 3.5;
    const box = (f: Formation, el: HTMLElement | null) => {
      if (f.screen || !el) return { cx: vw / 2, cy: vh / 2, hx: vw / 2, hy: vh / 2 };
      const r = el.getBoundingClientRect();
      return { cx: r.left + r.width / 2, cy: r.top + r.height / 2, hx: r.width / 2, hy: r.height / 2 };
    };
    const ba = box(A, to === 0 ? null : anchorA);
    const bb = box(B, anchorB);
    if (A === B) Object.assign(ba, bb);

    const place = (f: Formation, b: typeof ba, i: number, out: typeof pa) => {
      const ax = f.a[i * 2]!;
      const ay = f.a[i * 2 + 1]!;
      const r0 = rand[i * 4]!;
      const r1 = rand[i * 4 + 1]!;
      let x = b.cx + ax * b.hx + f.o[i * 2]! * unit;
      let y = b.cy + ay * b.hy + f.o[i * 2 + 1]! * unit;
      const s = f.s[i]!;
      let len = s < 0 ? (f === forms.carpet ? cover * (0.85 + r0 * 0.4) : -s * b.hx) : s * unit;
      out.qx = f.q[i * 4]!;
      out.qy = f.q[i * 4 + 1]!;
      out.qz = f.q[i * 4 + 2]!;
      out.qw = f.q[i * 4 + 3]!;
      let spin = 0;
      if (f.move === "pour" && f.free[i]) {
        const u = (ay + time * (0.2 + r0 * 0.14)) % 1;
        const fall = u * u * 0.75 + u * 0.25;
        x = b.cx + ax * b.hx + Math.sin(time * 2 + r1 * 6.28) * 10;
        y = b.cy - b.hy * 1.12 + fall * b.hy * 2.3;
        spin = time * (1.6 + r1 * 2.6) + r0 * 6.28;
      } else if ((f.move === "bloom" && f.free[i]) || f.move === "mandala") {
        const turn = f.move === "bloom" ? time * 0.05 : time * 0.035;
        const breath = 1 + (f.move === "bloom" ? 0.012 : 0.045) * Math.sin(time * 0.9);
        const c = Math.cos(turn);
        const d = Math.sin(turn);
        const [dx, dy] = [(x - b.cx) * breath, (y - b.cy) * breath];
        x = b.cx + dx * c - dy * d;
        y = b.cy + dx * d + dy * c;
        len *= breath;
        // same turn for the petal (screen y points down, the scene's up)
        const [hs, hc] = [Math.sin(-turn / 2), Math.cos(-turn / 2)];
        const { qx, qy, qz, qw } = out;
        out.qx = hc * qx - hs * qy;
        out.qy = hc * qy + hs * qx;
        out.qz = hc * qz + hs * qw;
        out.qw = hc * qw - hs * qz;
      }
      if (spin) {
        // tumble about the petal's own long axis, tilted a little
        const [hs, hc] = [Math.sin(spin / 2), Math.cos(spin / 2)];
        const [kx, ky] = [hs * 0.45, hs * 0.893];
        const { qx, qy, qz, qw } = out;
        out.qx = qw * kx - qz * ky + qx * hc;
        out.qy = qw * ky + qz * kx + qy * hc;
        out.qz = qx * ky - qy * kx + qz * hc;
        out.qw = qw * hc - qx * kx - qy * ky;
      }
      out.x = x - vw / 2;
      out.y = vh / 2 - y;
      out.z = f.z[i]!;
      out.s = len;
    };

    const m = mesh.instanceMatrix.array as Float32Array;
    const col = mesh.instanceColor!.array as Float32Array;
    const opening = to === 0;
    const part = (f: Formation) => {
      if (A.hide || B.hide) return A === f || B === f ? 1 : 0;
      return (B === f ? smooth(mix) : 0) + (A === f && A !== B ? 1 - smooth(mix) : 0);
    };
    inner.value = part(forms.bloom);
    point.value = part(forms.sunflower);
    for (let i = 0; i < n; i++) {
      const r = rand[i * 4 + 2]!;
      // petals do not leave together: each has its own moment
      let w = A === B ? 1 : smooth((mix * 1.55 - r * 0.55));
      if (opening && A !== B) w = 1 - (1 - w) ** 1.6;
      place(B, bb, i, pb);
      if (w < 1) {
        place(A, ba, i, pa);
        if (B.hide) Object.assign(pb, pa, { s: 0 });
        else if (A.hide) Object.assign(pa, pb, { s: 0 });
      }
      let { x, y, z, s, qx, qy, qz, qw } = pb;
      const [from, into] = [A.hide ? B : A, B.hide ? A : B];
      let shade = into.shade[i]!;
      let brown = into.brown ? into.brown[i]! : 0;
      if (w < 1) {
        const v = 1 - w;
        const arc = A.hide || B.hide ? 0 : Math.sin(Math.PI * w);
        const a = rand[i * 4 + 3]! * 6.283;
        x = pa.x * v + x * w + Math.cos(a) * arc * 90 * unit;
        y = pa.y * v + y * w + Math.sin(a) * arc * 90 * unit;
        z = pa.z * v + z * w;
        s = pa.s * v + s * w;
        const sign = pa.qx * qx + pa.qy * qy + pa.qz * qz + pa.qw * qw < 0 ? -1 : 1;
        qx = pa.qx * v * sign + qx * w;
        qy = pa.qy * v * sign + qy * w;
        qz = pa.qz * v * sign + qz * w;
        qw = pa.qw * v * sign + qw * w;
        const l = Math.hypot(qx, qy, qz, qw) || 1;
        qx /= l;
        qy /= l;
        qz /= l;
        qw /= l;
        shade = from.shade[i]! * v + shade * w;
        brown = (from.brown ? from.brown[i]! : 0) * v + brown * w;
      }
      const o = i * 16;
      const [x2, y2, z2] = [qx + qx, qy + qy, qz + qz];
      const [xx, xy, xz, yy, yz, zz, wx, wy, wz] = [qx * x2, qx * y2, qx * z2, qy * y2, qy * z2, qz * z2, qw * x2, qw * y2, qw * z2];
      m[o] = (1 - yy - zz) * s;
      m[o + 1] = (xy + wz) * s;
      m[o + 2] = (xz - wy) * s;
      m[o + 4] = (xy - wz) * s;
      m[o + 5] = (1 - xx - zz) * s;
      m[o + 6] = (yz + wx) * s;
      m[o + 8] = (xz + wy) * s;
      m[o + 9] = (yz - wx) * s;
      m[o + 10] = (1 - xx - yy) * s;
      m[o + 12] = x;
      m[o + 13] = y;
      m[o + 14] = z;
      const c = i * 3;
      const keep = 1 - brown;
      col[c] = shade * (keep + BROWN.r * brown);
      col[c + 1] = shade * (keep + BROWN.g * brown);
      col[c + 2] = shade * (keep + BROWN.b * brown);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor!.needsUpdate = true;
  });

  return (
    <>
      <ambientLight intensity={1.5} />
      <directionalLight position={[-400, 700, 800]} intensity={2.1} color="#fff3dc" />
      <directionalLight position={[500, -300, 400]} intensity={0.5} color="#ffd9c0" />
      <primitive object={mesh} />
    </>
  );
}
