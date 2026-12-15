"use client";

import { useEffect, useRef } from "react";

const VERT = `#version 300 es
in vec2 p; out vec2 uv; void main() { uv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;

/* Prana light inside the bar: slow golden currents that brighten on the in-breath (4 s in, 6 s out),
   a soft aura round the edge and a few motes of light. Drawn as premultiplied light over the bar. */
const FRAG = `#version 300 es
precision mediump float;
in vec2 uv; out vec4 o;
uniform vec2 res; uniform float t, b, dark;
float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.0), f.x), f.y); }
void main() {
  vec2 q = vec2(uv.x * res.x / res.y, uv.y);
  float flow = n(q * vec2(0.45, 1.2) + vec2(t * 0.12, t * 0.04)) * 0.75 + n(q * vec2(0.9, 1.6) - vec2(t * 0.18, 0.0)) * 0.25;
  float band = smoothstep(0.5, 0.9, flow) * smoothstep(0.0, 0.5, uv.y) * smoothstep(1.0, 0.5, uv.y);
  /* a light that walks slowly along the bar */
  float walk = exp(-pow((uv.x - fract(t * 0.035)) * 4.5, 2.0));
  /* aura hugging the rounded edge */
  float edge = 1.0 - smoothstep(0.0, 0.45, min(uv.y, 1.0 - uv.y));
  vec2 g = q * vec2(9.0, 3.0) + vec2(t * 0.25, -t * 0.4);
  vec2 id = floor(g), f = fract(g) - 0.5;
  float mote = smoothstep(0.12, 0.0, length(f)) * step(0.9, h(id)) * (0.5 + 0.5 * sin(t * 2.0 + h(id) * 30.0));
  float a = band * (0.14 + 0.2 * b) + walk * 0.14 + edge * (0.1 + 0.12 * b) + mote * 0.45;
  vec3 gold = mix(vec3(0.78, 0.52, 0.16), vec3(1.0, 0.82, 0.48), dark);
  a *= mix(0.4, 1.0, dark);
  o = vec4(gold * a, a);
}`;

const breath = (s: number) => {
  const x = s % 10;
  return x < 4 ? 0.5 - 0.5 * Math.cos((x / 4) * Math.PI) : 0.5 + 0.5 * Math.cos(((x - 4) / 6) * Math.PI);
};

/** The bar's light. `dark` is 1 when the bar is dark (brighter gold), 0 on the light bar. */
export function NavAura({ dark, paused }: { dark: boolean; paused: boolean }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const state = useRef({ dark: dark ? 1 : 0, paused });
  useEffect(() => {
    state.current.dark = dark ? 1 : 0;
    state.current.paused = paused;
  }, [dark, paused]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = cv.current!;
    const gl = canvas.getContext("webgl2", { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) return;
    const sh = (type: number, code: string) => {
      const x = gl.createShader(type)!;
      gl.shaderSource(x, code);
      gl.compileShader(x);
      return x;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = { res: gl.getUniformLocation(prog, "res"), t: gl.getUniformLocation(prog, "t"), b: gl.getUniformLocation(prog, "b"), dark: gl.getUniformLocation(prog, "dark") };
    let raf = 0;
    let shown = state.current.dark;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (state.current.paused || document.hidden) return;
      const w = Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 1.5)), hgt = Math.round(canvas.clientHeight * Math.min(devicePixelRatio, 1.5));
      if (!w || !hgt) return;
      if (canvas.width !== w || canvas.height !== hgt) Object.assign(canvas, { width: w, height: hgt });
      const s = performance.now() / 1000;
      shown += (state.current.dark - shown) * 0.06;
      gl.viewport(0, 0, w, hgt);
      gl.uniform2f(u.res, w, hgt);
      gl.uniform1f(u.t, s);
      gl.uniform1f(u.b, breath(s));
      gl.uniform1f(u.dark, shown);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return <canvas ref={cv} aria-hidden className="pointer-events-none absolute inset-0 size-full rounded-full" />;
}
