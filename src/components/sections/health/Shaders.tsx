"use client";

import { useRef } from "react";
import { NOISE, useShaderCanvas } from "../inner/gl";

/* ---------------------------------------------------------------- the cleanse */

/*
 * A vessel of water seen from the side. At first it is clouded with drifting sediment, amber and
 * brown; as the reader scrolls, `clear` rises from 0 to 1: the sediment sinks and dissolves, the
 * water turns clear and green-gold and fine bubbles rise to the light.
 */
const CLEANSE = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform vec2 res; uniform float t; uniform float clear;
${NOISE}
void main() {
  vec2 p = uv * vec2(res.x / res.y, 1.0);
  float k = clear;
  // murk: turbulent clouds that settle downward and thin out
  vec2 q = p * 2.2 + vec2(fbm(p * 1.4 + t * 0.05), fbm(p * 1.4 - t * 0.04)) * 1.4;
  q.y += t * 0.03 + k * 0.8;
  float murk = fbm(q) * fbm(q * 1.9 + 3.0) * 2.4;
  float settle = mix(1.0, smoothstep(0.55, 0.0, uv.y), k);
  murk *= settle * (1.0 - k * 0.92);
  vec3 dirty = mix(vec3(0.62, 0.52, 0.36), vec3(0.42, 0.33, 0.22), murk);
  vec3 clean = mix(vec3(0.86, 0.93, 0.82), vec3(0.98, 0.97, 0.88), uv.y);
  vec3 c = mix(clean, dirty, clamp(murk * 1.3, 0.0, 1.0));
  // particles of sediment, many at first, few at the end
  for (int l = 0; l < 3; l++) {
    float s = 18.0 + float(l) * 14.0;
    vec2 g = p * s + vec2(0.0, t * (0.3 + float(l) * 0.2) * (0.3 + k * 1.6));
    vec2 gi = floor(g), gf = fract(g) - 0.5;
    float r = h(gi + float(l) * 17.0);
    vec2 off = (vec2(h(gi + 2.0), h(gi + 5.0)) - 0.5) * 0.6;
    float d = length(gf - off);
    float on = step(mix(0.55, 0.985, k), r);
    c = mix(c, vec3(0.30, 0.22, 0.14), on * smoothstep(0.12, 0.0, d) * 0.6);
  }
  // rising bubbles once it clears
  vec2 g = p * 9.0 - vec2(0.0, t * 0.9);
  vec2 gi = floor(g), gf = fract(g) - 0.5;
  float r = h(gi + 40.0);
  gf.x += sin(t * 2.0 + r * 20.0) * 0.12;
  float ring = smoothstep(0.03, 0.0, abs(length(gf) - 0.1)) * step(0.82, r) * smoothstep(0.35, 0.9, k);
  c += vec3(1.0) * ring * 0.45;
  // light from above, stronger as the water clears
  float beam = pow(max(0.0, sin(p.x * 3.0 + fbm(p + t * 0.05) * 2.0)), 6.0) * smoothstep(0.0, 1.0, uv.y);
  c += vec3(1.0, 0.95, 0.75) * beam * (0.06 + 0.18 * k);
  o = vec4(c, 1.0);
}`;

export function Cleanse({ clear }: { clear: React.RefObject<number> }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const frame = (gl: WebGL2RenderingContext, u: (n: string) => WebGLUniformLocation | null, t: number, w: number, h: number) => {
    gl.uniform2f(u("res"), w, h);
    gl.uniform1f(u("t"), t);
    gl.uniform1f(u("clear"), clear.current ?? 0);
  };
  useShaderCanvas(cv, CLEANSE, frame, 1);
  return <canvas ref={cv} aria-hidden className="absolute inset-0 size-full opacity-0 transition-opacity duration-1000 data-[ready]:opacity-100" />;
}

/* ---------------------------------------------------------------- canopy edge */

/*
 * The edge into the grove: hanging foliage of the Curing Tree. Three layers of leaves, lit from above,
 * grow denser downward and sway in a slow breeze; flecks of sun catch the top layer.
 */
const CANOPY = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform vec2 res; uniform float t;
${NOISE}
// a field of pointed leaves: distance to the nearest leaf in a jittered grid, each leaf turned its own way
float leaf(vec2 p, float s, float seed, out float id) {
  p *= s;
  vec2 i = floor(p); float best = 9.0; id = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = i + vec2(x, y);
    float r = h(g + seed);
    vec2 c = g + 0.5 + (vec2(h(g + seed + 1.7), h(g + seed + 3.3)) - 0.5) * 0.7;
    float a = r * 6.2831 + sin(t * 0.6 + r * 9.0) * 0.15;
    vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * (p - c);
    q.y *= 0.55;                       // long
    float d = length(q) + abs(q.x) * 0.9 - 0.42; // pointed tips
    if (d < best) { best = d; id = r; }
  }
  return best;
}
void main() {
  vec2 p = uv * vec2(res.x / res.y, 1.0);
  float y = 1.0 - uv.y; // 0 at the top, 1 at the bottom
  vec2 sway = vec2(sin(t * 0.4 + p.y * 3.0) * 0.012, 0.0);
  vec3 cream = vec3(0.957, 0.945, 0.894);
  vec3 grove = vec3(0.114, 0.227, 0.165);
  vec3 c = mix(cream, grove, smoothstep(0.7, 1.0, y));
  float id;
  // back to front: each layer reaches a little higher, with a ragged edge
  for (int l = 0; l < 3; l++) {
    float fl = float(l);
    float edge = 0.78 - fl * 0.2 + (fbm(vec2(p.x * 2.5 + fl * 4.0, fl) + t * 0.03) - 0.5) * 0.25;
    float density = smoothstep(edge - 0.25, edge + 0.15, y);
    float d = leaf(p + sway * (1.0 + fl), 9.0 + fl * 3.0, fl * 13.0, id);
    float m = smoothstep(0.02, -0.02, d) * step(id, density * 1.05);
    vec3 col = mix(vec3(0.20, 0.36, 0.20), vec3(0.42, 0.58, 0.30), 0.35 + 0.65 * fl / 2.0);
    col *= 0.75 + 0.45 * id;                       // each leaf a slightly different green
    col += smoothstep(-0.25, 0.0, d) * 0.06;        // lit edge
    float fleck = step(0.86, id) * (0.5 + 0.5 * sin(t * 1.3 + id * 40.0)) * (2.0 - fl) * 0.06;
    col += vec3(1.0, 0.9, 0.6) * fleck;
    col = mix(col, grove, smoothstep(0.45, 1.0, y) * (1.0 - fl * 0.12)); // deeper into the grove
    c = mix(c, col, m);
  }
  c = mix(c, grove, smoothstep(0.82, 1.0, y));
  o = vec4(c, 1.0);
}`;

export function CanopyEdge() {
  const cv = useRef<HTMLCanvasElement>(null);
  const frame = (gl: WebGL2RenderingContext, u: (n: string) => WebGLUniformLocation | null, t: number, w: number, h: number) => {
    gl.uniform2f(u("res"), w, h);
    gl.uniform1f(u("t"), t);
  };
  useShaderCanvas(cv, CANOPY, frame, 1.5);
  return (
    <div aria-hidden className="relative h-[clamp(12rem,38svh,24rem)] bg-[linear-gradient(#f4f1e4,#f4f1e4_70%,#1d3a2a)]">
      <canvas ref={cv} className="absolute inset-0 size-full opacity-0 transition-opacity duration-700 data-[ready]:opacity-100" />
    </div>
  );
}
