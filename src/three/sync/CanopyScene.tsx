"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { PlaneGeometry, ShaderMaterial, Vector2, Color } from "three";
import { journey, type Progress } from "@/three/journey/store";

/** One breath: 4 s in, 6 s out (0 → 1 → 0), eased like a real breath. */
export const breathAt = (s: number) => {
  const t = s % 10;
  return t < 4 ? 0.5 - 0.5 * Math.cos((t / 4) * Math.PI) : 0.5 + 0.5 * Math.cos(((t - 4) / 6) * Math.PI);
};

const VERT = /* glsl */ `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

/* Display (sRGB) colours throughout: the sky meets the page colour exactly. */
const FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tCanopy;
uniform vec2 uRes, uSun;
uniform float uTime, uBreath, uRays, uScroll, uMotion, uShade, uExit;
uniform vec3 uMist;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y); }
/* the picture is square: cover the screen with it, a little larger as you breathe in */
vec2 cover(vec2 uv) {
  float a = uRes.x / uRes.y;
  vec2 p = uv - 0.5;
  p *= a > 1.0 ? vec2(1.0, 1.0 / a) : vec2(a, 1.0);
  float c = cos(uScroll * 0.35), s = sin(uScroll * 0.35);
  p = mat2(c, -s, s, c) * p;
  return p / (1.0 + 0.035 * uBreath + uScroll * 0.12) + vec2(0.5, 0.47);
}
vec4 canopy(vec2 uv) {
  vec2 w = vec2(noise(uv * 9.0 + uTime * 0.25), noise(uv * 9.0 - uTime * 0.21 + 7.0)) - 0.5;
  return texture2D(tCanopy, uv + w * 0.0035 * uMotion);
}
void main() {
  vec2 asp = vec2(uRes.x / uRes.y, 1.0);
  vec2 uv = cover(vUv), sun = cover(uSun);
  vec4 leaf = canopy(uv);
  float d = length((vUv - uSun) * asp);
  /* sky: pale at the zenith, warm round the sun */
  vec3 sky = mix(vec3(0.74, 0.86, 0.93), vec3(0.86, 0.92, 0.95), vUv.y);
  sky = mix(sky, vec3(1.0, 0.97, 0.86), exp(-d * 2.6));
  /* leaves: the light shines through those near the sun */
  vec3 lc = leaf.rgb * (1.0 + 0.55 * exp(-d * 2.2) * (1.0 - leaf.a * 0.4));
  vec3 c = mix(sky, lc, leaf.a);
  /* shafts of light through the gaps: march from the pixel towards the sun */
  vec2 st = (sun - uv) / 36.0;
  vec2 p = uv + st * hash(vUv * uRes + uTime);
  float open = 0.0, wgt = 1.0;
  for (int i = 0; i < 36; i++) { open += (1.0 - texture2D(tCanopy, p).a) * wgt; wgt *= 0.955; p += st; }
  open /= 20.0;
  float ray = open * uRays * (0.55 + 0.45 * uBreath) * exp(-d * 1.1);
  c += vec3(1.0, 0.86, 0.55) * ray * 0.5;
  /* motes of dust turning in the light */
  vec2 g = vUv * asp * 26.0 + vec2(uTime * 0.08, -uTime * 0.13);
  vec2 id = floor(g), f = fract(g) - 0.5 - (vec2(hash(id), hash(id + 3.1)) - 0.5) * 0.7;
  float mote = smoothstep(0.06, 0.0, length(f)) * step(0.82, hash(id + 9.0)) * ray * 1.4 * uMotion;
  c += vec3(1.0, 0.95, 0.8) * mote;
  /* the sun itself */
  /* the lower left lies in the shade of the crown, where the words stand */
  c *= 1.0 - uShade * smoothstep(0.75, 0.0, vUv.y) * (1.0 - 0.6 * vUv.x);
  c += vec3(1.0, 0.96, 0.84) * (exp(-d * 60.0) * 1.2 + exp(-d * 9.0) * 0.35) * (1.0 - leaf.a * 0.85);
  /* leaving: a breath of morning mist rises from below and becomes the page.
     Its rim billows (in-breath lifts it, out-breath lets it settle) and glows where light catches it. */
  if (uExit > 0.0) {
    float x = vUv.x * asp.x;
    float billow = noise(vec2(x * 2.2 + uTime * 0.07, uTime * 0.05)) * 0.6 + noise(vec2(x * 5.5 - uTime * 0.11, 3.0 + uTime * 0.09)) * 0.3 + noise(vec2(x * 13.0, uTime * 0.2)) * 0.1;
    float h = 0.14 * smoothstep(0.0, 0.05, uExit) + uExit * 1.3 + (billow - 0.5) * 0.26 * (1.0 - uExit * 0.6) + uBreath * 0.05 * uMotion;
    float mist = smoothstep(h + 0.03, h - 0.24, vUv.y);
    float rim = exp(-pow((vUv.y - h) * 14.0, 2.0)) * (0.5 + 0.5 * uBreath) * (1.0 - uExit);
    c = mix(c, uMist, mist) + vec3(1.0, 0.95, 0.82) * rim * 0.18;
  }
  gl_FragColor = vec4(c, 1.0);
}`;

/** Looking up through a canopy into the sun; light shafts and the whole crown breathe slowly. */
function Canopy({ progress, src, shade, sun, mist }: { progress: Progress; src: string; shade: number; sun: [number, number]; mist?: string }) {
  const tex = useTexture(src);
  const size = useThree((s) => s.size);
  const reduced = useMemo(() => matchMedia("(prefers-reduced-motion: reduce)").matches, []);
  const t = useRef(progress.value);
  const { geo, mat } = useMemo(() => {
    tex.anisotropy = 4;
    const mat = new ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
      uniforms: { tCanopy: { value: tex }, uRes: { value: new Vector2() }, uSun: { value: new Vector2() }, uTime: { value: 0 }, uBreath: { value: 0 }, uRays: { value: 1 }, uScroll: { value: 0 }, uMotion: { value: 1 }, uShade: { value: shade }, uExit: { value: 0 }, uMist: { value: new Color(mist ?? "#000").convertLinearToSRGB() } },
    });
    return { geo: new PlaneGeometry(2, 2), mat };
  }, [tex, shade, mist]);
  useEffect(() => () => (geo.dispose(), mat.dispose()), [geo, mat]);

  useFrame(({ clock, gl }, dt) => {
    t.current += (progress.value - t.current) * (reduced ? 1 : 1 - Math.exp(-Math.min(dt, 0.05) * 3));
    const u = mat.uniforms;
    const since = journey.revealedAt === null ? 0 : (performance.now() - journey.revealedAt) / 1000;
    u.uRes.value.set(size.width, size.height);
    u.uTime.value = reduced ? 0 : clock.elapsedTime;
    u.uMotion.value = reduced ? 0 : 1;
    u.uBreath.value = reduced ? 0.5 : breathAt(clock.elapsedTime);
    u.uRays.value = reduced ? 1 : Math.min(1, since / 2.5);
    u.uScroll.value = t.current;
    // how far the canvas has scrolled off: the mist rises from its lower edge, which is where the next section begins
    if (mist) {
      const e = Math.min(1, Math.max(0, -gl.domElement.getBoundingClientRect().top / size.height));
      u.uExit.value = e;
    }
    // the sun climbs from behind the branches towards the middle of the sky
    const tall = size.width < size.height;
    u.uSun.value.set(tall ? sun[0] - 0.08 - t.current * 0.1 : sun[0] - t.current * 0.16, sun[1] - t.current * 0.06);
  });
  return <mesh geometry={geo} material={mat} frustumCulled={false} />;
}

/** The hub: the crown of a jacaranda overhead. */
export const CanopyScene = ({ progress }: { progress: Progress }) => <Canopy progress={progress} src="/images/sync-with-nature/canopy.webp" shade={0.62} sun={[0.7, 0.78]} mist="#F4EFD8" />;
/** Vriksha Shwasa Kriya: up along the trunk you touch, into the sun. */
export const TrunkScene = ({ progress }: { progress: Progress }) => <Canopy progress={progress} src="/images/sync-with-nature/trunk.webp" shade={0.45} sun={[0.58, 0.86]} />;
