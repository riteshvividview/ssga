"use client";

import { useRef } from "react";
import { NOISE, breath, useShaderCanvas } from "./gl";

/* ------------------------------------------------------------------ Tattvam Asi: light and sound */

/* The self perceived as light and sound: a cymatic plate. Golden sand gathers on the still lines of
   a vibrating plate, eight-fold like a mandala; the pattern moves from one mode to the next with the
   breath, and a soft white light swells at its centre. Drawn as premultiplied colour on the page. */
const TATTVAM = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform vec2 res; uniform float t, b;
${NOISE}
float chl(vec2 p, float n, float m) {
  const float PI = 3.14159265;
  return cos(n * PI * p.x) * cos(m * PI * p.y) - cos(m * PI * p.x) * cos(n * PI * p.y);
}
float plate(vec2 p, vec2 nm) {
  vec2 r45 = mat2(0.7071, -0.7071, 0.7071, 0.7071) * p;
  return chl(p, nm.x, nm.y) + chl(r45, nm.x, nm.y);
}
void main() {
  vec2 p = (uv - 0.5) * 2.0;
  float r = length(p);
  vec2 modes[5] = vec2[5](vec2(1.0, 4.0), vec2(3.0, 5.0), vec2(2.0, 7.0), vec2(4.0, 7.0), vec2(3.0, 8.0));
  float k = t * 0.045;
  int i0 = int(mod(floor(k), 5.0)), i1 = int(mod(floor(k) + 1.0, 5.0));
  float f = mix(plate(p, modes[i0]), plate(p, modes[i1]), smoothstep(0.55, 1.0, fract(k)));
  float w = mix(16.0, 26.0, b);
  float line = exp(-abs(f) * w);
  /* sand: grains that settle on the still lines */
  vec2 g = floor(uv * res / 2.0);
  float grain = step(0.45, h(g + floor(t * 0.5) * 0.0));
  float sand = line * (0.55 + 0.45 * grain);
  float disc = smoothstep(0.985, 0.965, r);
  float rim = exp(-abs(r - 0.985) * 160.0) * 0.6 + exp(-abs(r - 0.93) * 260.0) * 0.25;
  float core = exp(-r * r * mix(14.0, 7.0, b));
  vec3 gold = vec3(0.70, 0.48, 0.15);
  float ga = sand * disc * 0.85 + rim;
  float wa = core * 0.9 * disc;
  float plateA = disc * 0.35;
  vec3 c = gold * ga + vec3(1.0, 0.99, 0.96) * (wa + plateA * (1.0 - ga));
  float al = clamp(ga + wa + plateA, 0.0, 1.0);
  o = vec4(c, al);
}`;

export function TattvamLight() {
  const cv = useRef<HTMLCanvasElement>(null);
  const frame = (gl: WebGL2RenderingContext, u: (n: string) => WebGLUniformLocation | null, t: number, w: number, h: number) => {
    gl.uniform2f(u("res"), w, h);
    gl.uniform1f(u("t"), t);
    gl.uniform1f(u("b"), breath(t));
  };
  useShaderCanvas(cv, TATTVAM, frame, 2);
  return <canvas ref={cv} aria-hidden className="absolute inset-0 size-full opacity-0 transition-opacity duration-1000 data-[ready]:opacity-100" />;
}

/* ------------------------------------------------------------------ cloud edges */

/* Where one depth meets the next, the colours part like drifting cloud instead of a hard line:
   three soft layers of billows, slowly moving, the lower colour below and the upper above. */
const CLOUD = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform vec2 res; uniform float t, lightTop, clear; uniform vec3 top, bot;
${NOISE}
void main() {
  vec3 L = lightTop > 0.5 ? top : bot, D = lightTop > 0.5 ? bot : top;
  float yy = lightTop > 0.5 ? 1.0 - uv.y : uv.y; /* 0 on the light side */
  float x = uv.x * res.x / res.y;
  vec3 col = D; float a = 0.0;
  for (int i = 0; i < 3; i++) {
    float k = float(i);
    vec2 p = vec2(x * (1.1 + k * 0.45), 0.0) + vec2(t * (0.012 + k * 0.01), k * 4.1);
    float w = fbm(p + 0.8 * fbm(p * 1.6 + vec2(0.0, t * 0.03)));
    float edge = 0.72 - k * 0.2 + (w - 0.5) * 0.62;
    float m = smoothstep(edge + 0.025, edge - 0.025, yy);
    vec3 c = mix(D, L, 0.76 + k * 0.12);
    c = mix(c, mix(c, vec3(1.0), 0.2), smoothstep(edge - 0.1, edge, yy) * 0.5 * (1.0 - k * 0.5));
    col = mix(col, c, m);
    a = max(a, m);
  }
  /* clear: the dark side is see-through, so the clouds sit straight on what is behind */
  o = clear > 0.5 ? vec4(col * a, a) : vec4(col, 1.0);
}`;

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number];

/** A band of moving cloud between two sections: `from` above, `to` below. */
/** `clearOnPhone`: below 768px the dark side is transparent (no shade over the picture above). */
export function CloudBand({ from, to, className, clearOnPhone }: { from: string; to: string; className?: string; clearOnPhone?: boolean }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const frame = (gl: WebGL2RenderingContext, u: (n: string) => WebGLUniformLocation | null, t: number, w: number, h: number) => {
    gl.uniform2f(u("res"), w, h);
    gl.uniform1f(u("t"), t);
    gl.uniform3f(u("top"), ...rgb(from));
    gl.uniform3f(u("bot"), ...rgb(to));
    const lum = (c: number[]) => c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11;
    gl.uniform1f(u("clear"), clearOnPhone && window.innerWidth < 768 ? 1 : 0);
    gl.uniform1f(u("lightTop"), lum(rgb(from)) > lum(rgb(to)) ? 1 : 0);
  };
  useShaderCanvas(cv, CLOUD, frame, 1);
  return (
    <div aria-hidden data-cloud className={`relative h-[clamp(10rem,34svh,20rem)] ${className ?? ""}`} style={{ background: `linear-gradient(${from}, ${to})` }}>
      <canvas ref={cv} className="absolute inset-0 size-full opacity-0 transition-opacity duration-700 data-[ready]:opacity-100" />
    </div>
  );
}
