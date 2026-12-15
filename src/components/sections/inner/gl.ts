"use client";

import { useEffect, useRef, type RefObject } from "react";

export const QUAD_VERT = `#version 300 es
in vec2 p; out vec2 uv; void main() { uv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;

export const NOISE = `
float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.0), f.x), f.y); }
float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * n(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }`;

/** 4 s in, 6 s out: the breath used across the site. 0 = empty, 1 = full. */
export const breath = (s: number) => {
  const x = s % 10;
  return x < 4 ? 0.5 - 0.5 * Math.cos((x / 4) * Math.PI) : 0.5 + 0.5 * Math.cos(((x - 4) / 6) * Math.PI);
};

export const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function program(gl: WebGL2RenderingContext, vert: string, frag: string) {
  const sh = (type: number, code: string) => {
    const x = gl.createShader(type)!;
    gl.shaderSource(x, code);
    gl.compileShader(x);
    if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(x));
    return x;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, vert));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, frag));
  gl.linkProgram(prog);
  return gl.getProgramParameter(prog, gl.LINK_STATUS) ? prog : null;
}

type Frame = (gl: WebGL2RenderingContext, u: (name: string) => WebGLUniformLocation | null, t: number, w: number, h: number) => void;

/**
 * A full-screen fragment shader on a canvas, drawn only while it is on screen.
 * Under reduced motion it draws a single still frame.
 */
export function useShaderCanvas(ref: RefObject<HTMLCanvasElement | null>, frag: string, frame: Frame, maxDpr = 1.5) {
  const fr = useRef(frame);
  useEffect(() => {
    fr.current = frame;
  });
  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl2", { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) return;
    const prog = program(gl, QUAD_VERT, frag);
    if (!prog) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const cache = new Map<string, WebGLUniformLocation | null>();
    const u = (name: string) => {
      if (!cache.has(name)) cache.set(name, gl.getUniformLocation(prog, name));
      return cache.get(name)!;
    };
    canvas.dataset.ready = "1";
    let raf = 0;
    let visible = false;
    const draw = () => {
      const dpr = Math.min(devicePixelRatio, maxDpr);
      const w = Math.round(canvas.clientWidth * dpr), hgt = Math.round(canvas.clientHeight * dpr);
      if (!w || !hgt) return;
      if (canvas.width !== w || canvas.height !== hgt) Object.assign(canvas, { width: w, height: hgt });
      gl.viewport(0, 0, w, hgt);
      fr.current(gl, u, performance.now() / 1000, w, hgt);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (visible && !document.hidden) draw();
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && still()) draw();
    });
    io.observe(canvas);
    if (!still()) raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [ref, frag, maxDpr]);
}
