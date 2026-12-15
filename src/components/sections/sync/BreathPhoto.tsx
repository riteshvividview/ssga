"use client";

import { useEffect, useRef } from "react";
import { breathAt } from "@/three/sync/CanopyScene";

const VERT = `#version 300 es
in vec2 p; out vec2 uv; void main() { uv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;

/* The photo breathes. In: the light draws inward to the sun, the beams swell, the wood brightens.
   Out: the beams soften and a slow ripple of light travels outward and leaves. */
const FRAG = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform sampler2D img, depth; uniform vec2 mouse; uniform vec2 res, imgSize, sun; uniform float b, t;
vec2 cover(vec2 q) { float ra = res.x / res.y, ia = imgSize.x / imgSize.y; vec2 s = ra > ia ? vec2(1.0, ia / ra) : vec2(ra / ia, 1.0); return (q - 0.5) * s + 0.5; }
float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
void main() {
  /* depth: near trunks and leaves slide further than the far haze as the cursor moves */
  vec2 q = (uv - 0.5) / 1.05 + 0.5;
  float z = texture(depth, cover(vec2(q.x, 1.0 - q.y))).r;
  q += mouse * (z - 0.35) * 0.022;
  vec2 toSun = sun - q;
  float d = length(toSun * vec2(res.x / res.y, 1.0));
  /* inhale pulls everything a little toward the light */
  q += toSun * (0.035 * b);
  vec2 iq = cover(vec2(q.x, 1.0 - q.y));
  vec3 c = texture(img, iq).rgb;
  /* beams: march toward the sun and gather its brightest light */
  vec3 rays = vec3(0.0);
  vec2 st = (sun - q) / 22.0;
  vec2 s = q;
  float w = 1.0;
  for (int i = 0; i < 22; i++) {
    s += st;
    vec3 k = texture(img, cover(vec2(s.x, 1.0 - s.y))).rgb;
    rays += k * smoothstep(0.62, 0.95, luma(k)) * w;
    w *= 0.93;
  }
  rays /= 22.0;
  c += rays * vec3(1.0, 0.92, 0.74) * (0.35 + 1.3 * b);
  /* exhale: a ring of light leaves the sun and fades outward */
  float wave = exp(-pow((d - (1.0 - b) * 1.1) * 7.0, 2.0)) * (1.0 - b) * smoothstep(0.0, 0.25, 1.0 - b) * 0.22;
  c += vec3(1.0, 0.95, 0.82) * wave;
  /* the glow round the sun breathes */
  c += vec3(1.0, 0.94, 0.8) * exp(-d * (9.0 - 4.0 * b)) * (0.15 + 0.35 * b);
  /* the edges rest in shade on the out-breath */
  float vig = smoothstep(1.15, 0.35, length((uv - 0.5) * vec2(1.1, 1.0)));
  c *= mix(0.78, 1.0, mix(vig, 1.0, b * 0.6));
  o = vec4(c, 1.0);
}`;

/**
 * The forest photo, alive with the breath (4 s in, 6 s out). Writes data-phase="in"|"out" on the
 * frame so the words beside it can follow. Without WebGL or with reduced motion it is the plain photo.
 */
export function BreathPhoto({ src, small, depth: depthSrc, alt, sunX = 0.48, sunY = 0.59 }: { src: string; small: string; depth: string; alt: string; sunX?: number; sunY?: number }) {
  const box = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = box.current!, canvas = cv.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = reduced ? null : canvas.getContext("webgl2", { antialias: false, premultipliedAlpha: false });
    let raf = 0, visible = false, alive = true;
    let mx = 0, my = 0, tx = 0, ty = 0;
    const onMove = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      ty = Math.max(-1, Math.min(1, -((e.clientY - r.top) / r.height - 0.5) * 2));
    };
    if (gl) addEventListener("pointermove", onMove, { passive: true });
    const phaseFrom = (s: number) => {
      const t = s % 10;
      root.dataset.phase = t < 4 ? "in" : "out";
    };
    // the words follow the breath even without the shader
    const tick = () => {
      const s = performance.now() / 1000;
      phaseFrom(s);
      if (gl && prog && visible) draw(s);
      raf = visible || !gl ? requestAnimationFrame(tick) : 0;
    };
    let prog: WebGLProgram | null = null;
    let draw = (s: number) => void s;
    if (gl) {
      const sh = (type: number, code: string) => {
        const x = gl.createShader(type)!;
        gl.shaderSource(x, code);
        gl.compileShader(x);
        return x;
      };
      prog = gl.createProgram()!;
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) prog = null;
    }
    if (gl && prog) {
      const p = prog;
      gl.useProgram(p);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(p, "p");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const u = (n: string) => gl.getUniformLocation(p, n);
      const img = new Image();
      img.decoding = "async";
      img.src = small;
      img.onload = () => {
        if (!alive) return;
        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.uniform2f(u("imgSize"), img.naturalWidth, img.naturalHeight);
        gl.uniform1i(u("img"), 0);
        gl.uniform1i(u("depth"), 1);
        const dimg = new Image();
        dimg.src = depthSrc;
        dimg.onload = () => {
          if (!alive) return;
          gl.activeTexture(gl.TEXTURE1);
          gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, dimg);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.activeTexture(gl.TEXTURE0);
        };
        gl.uniform2f(u("sun"), sunX, sunY);
        draw = (s) => {
          const dpr = Math.min(devicePixelRatio, 1.25);
          const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
          if (canvas.width !== w || canvas.height !== h) Object.assign(canvas, { width: w, height: h });
          gl.viewport(0, 0, w, h);
          gl.uniform2f(u("res"), w, h);
          gl.uniform1f(u("b"), breathAt(s));
          gl.uniform1f(u("t"), s);
          // ease toward the cursor so the scene drifts rather than jumps
          mx += (tx - mx) * 0.06;
          my += (ty - my) * 0.06;
          gl.uniform2f(u("mouse"), mx, my);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        };
        canvas.style.opacity = "1";
      };
    }
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    });
    io.observe(root);
    if (!gl) raf = requestAnimationFrame(tick);
    return () => {
      alive = false;
      removeEventListener("pointermove", onMove);
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [small, depthSrc, sunX, sunY]);

  return (
    <div ref={box} data-phase="in" className="breath-photo absolute inset-0">
      {/* eslint-disable-next-line @next/next/no-img-element -- the same file feeds the shader */}
      <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      <canvas ref={cv} aria-hidden className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700" />
    </div>
  );
}
