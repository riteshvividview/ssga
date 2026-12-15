"use client";

import { useRef } from "react";
import { NOISE, breath, still, useShaderCanvas } from "./gl";

/* ---------------------------------------------------------------- the breath */

/*
 * Shwasa: a field of light that breathes, 4 s in and 6 s out. On the in-breath the light gathers and
 * the rings draw inward; on the out-breath it spreads in slow ripples across dark water.
 */
const BREATH = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform vec2 res; uniform float t; uniform float b;
${NOISE}
void main() {
  vec2 p = (uv - vec2(0.68, 0.52)) * vec2(res.x / res.y, 1.0);
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 deep = vec3(0.031, 0.086, 0.110), sea = vec3(0.059, 0.169, 0.200);
  vec3 c = mix(sea, deep, smoothstep(0.0, 1.1, r));
  // the orb: bigger and brighter as the breath fills
  float size = 0.09 + 0.07 * b;
  float wob = (fbm(vec2(a * 2.0, t * 0.2)) - 0.5) * 0.02;
  float core = smoothstep(size + 0.02 + wob, size - 0.05, r);
  float halo = exp(-r * (7.0 - 3.0 * b)) * (0.35 + 0.45 * b);
  vec3 gold = vec3(0.91, 0.76, 0.48);
  c += gold * halo + vec3(1.0, 0.95, 0.85) * core * 0.9;
  // rings: drawn inward on the in-breath, sent out on the out-breath
  for (int i = 0; i < 6; i++) {
    float k = float(i);
    float ph = fract(t * 0.1 + k / 6.0);
    float rr = size + 0.05 + ph * 0.9;
    float ring = smoothstep(0.006, 0.0, abs(r - rr - wob * 3.0)) * (1.0 - ph) * (0.25 + 0.5 * (1.0 - b));
    c += gold * ring * 0.55;
  }
  // a fine dust of light drifting with the breath
  vec2 g = uv * vec2(res.x / res.y, 1.0) * 26.0 + vec2(0.0, t * 0.05);
  vec2 gi = floor(g), gf = fract(g) - 0.5;
  float s = step(0.965, h(gi)) * smoothstep(0.06, 0.0, length(gf)) * (0.4 + 0.6 * b);
  c += vec3(0.85, 0.9, 0.95) * s * 0.5;
  o = vec4(c, 1.0);
}`;

export function BreathField({ onBreath }: { onBreath?: (b: number, inhaling: boolean) => void }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const frame = (gl: WebGL2RenderingContext, u: (n: string) => WebGLUniformLocation | null, t: number, w: number, h: number) => {
    const s = still() ? 4 : t;
    const b = breath(s);
    onBreath?.(b, s % 10 < 4);
    gl.uniform2f(u("res"), w, h);
    gl.uniform1f(u("t"), t);
    gl.uniform1f(u("b"), b);
  };
  useShaderCanvas(cv, BREATH, frame, 1.25);
  return <canvas ref={cv} aria-hidden className="absolute inset-0 size-full opacity-0 transition-opacity duration-1000 data-[ready]:opacity-100" />;
}

/* ---------------------------------------------------------------- the energy column */

/*
 * Hamsa: the central channel as a column of light with seven centres along it, root to crown. A pulse
 * of energy climbs the channel; the nadis around it flow like silk. `rise` (0..1) is how far the reader
 * has scrolled: each centre wakes as the light reaches it.
 */
const COLUMN = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform vec2 res; uniform float t; uniform float rise;
${NOISE}
vec3 hue(float k) { // root to crown, warm to violet-white
  vec3 a = vec3(0.86, 0.32, 0.22), b = vec3(0.95, 0.62, 0.22), c = vec3(0.95, 0.86, 0.38),
       d = vec3(0.40, 0.78, 0.48), e = vec3(0.32, 0.62, 0.90), f = vec3(0.42, 0.40, 0.86), g = vec3(0.86, 0.80, 1.0);
  k *= 6.0;
  return k < 1.0 ? mix(a, b, k) : k < 2.0 ? mix(b, c, k - 1.0) : k < 3.0 ? mix(c, d, k - 2.0) : k < 4.0 ? mix(d, e, k - 3.0) : k < 5.0 ? mix(e, f, k - 4.0) : mix(f, g, k - 5.0);
}
void main() {
  float asp = res.x / res.y;
  vec2 p = vec2((uv.x - 0.5) * asp, uv.y);
  vec3 c = mix(vec3(0.020, 0.040, 0.060), vec3(0.050, 0.090, 0.120), uv.y);
  // nadis: two silk threads weaving around the centre line
  for (int i = 0; i < 2; i++) {
    float s = i == 0 ? 1.0 : -1.0;
    float x = s * sin(uv.y * 21.99 + t * 0.4) * 0.07 * smoothstep(0.02, 0.15, uv.y) * smoothstep(0.98, 0.85, uv.y);
    float d = abs(p.x - x);
    c += (i == 0 ? vec3(0.85, 0.55, 0.4) : vec3(0.45, 0.6, 0.9)) * smoothstep(0.004, 0.0, d) * 0.35;
    c += (i == 0 ? vec3(0.85, 0.55, 0.4) : vec3(0.45, 0.6, 0.9)) * exp(-d * 90.0) * 0.08;
  }
  // the central channel
  float lit = smoothstep(rise + 0.02, rise - 0.08, uv.y);
  float d0 = abs(p.x);
  c += hue(clamp(uv.y, 0.0, 1.0)) * (exp(-d0 * 140.0) * (0.25 + 0.75 * lit) + exp(-d0 * 18.0) * 0.12 * lit);
  // a pulse climbing
  float pulse = fract(t * 0.12);
  c += hue(pulse) * exp(-abs(uv.y - pulse) * 30.0) * exp(-d0 * 40.0) * 0.6;
  // seven centres
  for (int i = 0; i < 7; i++) {
    float k = float(i) / 6.0;
    float y = 0.1 + k * 0.8;
    vec2 q = p - vec2(0.0, y);
    float awake = smoothstep(y - 0.02, y + 0.06, rise);
    float r = length(q);
    float petals = 0.5 + 0.5 * cos(atan(q.y, q.x) * (4.0 + float(i) * 2.0) + t * 0.5);
    float flower = smoothstep(0.045 + petals * 0.012, 0.0, r) * awake;
    float glow = exp(-r * 22.0) * (0.15 + 0.85 * awake) * (0.85 + 0.15 * sin(t * 1.3 + float(i)));
    c += hue(k) * (glow * 0.9 + flower * 0.7);
  }
  o = vec4(c, 1.0);
}`;

export function EnergyColumn({ rise }: { rise: React.RefObject<number> }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const frame = (gl: WebGL2RenderingContext, u: (n: string) => WebGLUniformLocation | null, t: number, w: number, h: number) => {
    gl.uniform2f(u("res"), w, h);
    gl.uniform1f(u("t"), t);
    gl.uniform1f(u("rise"), rise.current ?? 0);
  };
  useShaderCanvas(cv, COLUMN, frame, 1.5);
  return <canvas ref={cv} aria-hidden className="absolute inset-0 size-full opacity-0 transition-opacity duration-1000 data-[ready]:opacity-100" />;
}
