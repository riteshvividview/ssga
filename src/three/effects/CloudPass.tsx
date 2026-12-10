"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Color, ShaderMaterial, type Mesh } from "three";

/**
 * Fly-through clouds: a full-screen quad drawn in clip space (independent of the camera). Its cover
 * (0 → 1) is driven by scroll; soft sunlit billows drift down past the lens as the camera
 * rises, thicken, and finally resolve into one flat tone (the next chapter's colour), so
 * the hand-off to the page is seamless.
 */
const vertex = /* glsl */ `
  varying vec2 vUv;
  // drawn straight in clip space: always exactly fills the frame, whatever the camera does
  void main() { vUv = uv; gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }
`;

const fragment = /* glsl */ `
  uniform float uCover; uniform float uTime; uniform float uAspect; uniform float uRise;
  uniform vec3 uLight; uniform vec3 uShade; uniform vec3 uEnd;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
    for (int i = 0; i < 6; i++) { v += a * noise(p); p = r * p * 2.03 + 1.7; a *= 0.5; }
    return v;
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
    // billows stream downward past the lens as we climb, with a slow lateral drift
    vec2 q = p * 2.2 + vec2(uTime * 0.015, -uRise * 2.6 - uTime * 0.03);
    // gentle warp only: strong domain warping made blotchy, uneven clouds
    vec2 warp = vec2(fbm(q * 0.5 + 3.1), fbm(q * 0.5 - 1.7));
    float n = fbm(q * 0.8 + warp * 0.6);
    // radial bias: clouds close in from the edges first, the centre (the light) last
    float edge = smoothstep(0.15, 0.95, length(p));
    float c = uCover * 1.35 + edge * 0.35 * uCover;
    float d = smoothstep(1.0 - c, 1.45 - c, n + 0.08);
    // white tops / barely-cool undersides: low contrast keeps the cover even
    float lit = smoothstep(0.3, 0.85, fbm(q * 0.8 + warp * 0.6 + vec2(0.0, 0.06)));
    vec3 col = mix(uShade, uLight, lit);
    // resolve to a flat tone at full cover
    float settle = smoothstep(0.86, 1.0, uCover);
    col = mix(col, uEnd, settle);
    d = mix(d, 1.0, settle);
    gl_FragColor = vec4(col, d);
  }
`;

export function CloudPass({ cover, end = "#F8F6F1" }: { cover: { value: number }; end?: string }) {
  const mesh = useRef<Mesh>(null);
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: vertex,
        fragmentShader: fragment,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        toneMapped: false,
        uniforms: {
          uCover: { value: 0 },
          uTime: { value: 0 },
          uAspect: { value: 1 },
          uRise: { value: 0 },
          uLight: { value: new Color("#ffffff") },
          uShade: { value: new Color("#e3e7eb") },
          uEnd: { value: new Color(end) },
        },
      }),
    [end],
  );

  useFrame(({ clock, size }) => {
    const m = mesh.current;
    if (!m) return;
    const u = material.uniforms;
    u.uCover!.value = cover.value;
    u.uRise!.value = cover.value;
    u.uTime!.value = clock.elapsedTime;
    u.uAspect!.value = size.width / size.height;
    m.visible = cover.value > 0.001;
  });

  return (
    <mesh ref={mesh} material={material} renderOrder={999} frustumCulled={false} visible={false}>
      <planeGeometry />
    </mesh>
  );
}
