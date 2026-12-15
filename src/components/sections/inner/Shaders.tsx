"use client";

import { useEffect, useRef } from "react";
import { NOISE, breath, program, still, useShaderCanvas } from "./gl";

/* ------------------------------------------------------------------ the lake of the mind */

/* Night water seen from above, the moon in it. While the mind is turbulent the reflection is broken
   into glints; as `calm` rises (with scroll) the water stills and then the view lifts: the lake with
   its lilies slides away below, the far bank rises as a horizon and we look up into the sky itself.
   Lilies float on the water, bob, and drift very slightly with the pointer; a touch drops a ripple. */
const LAKE = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform vec2 res, ptr, mp; uniform float t, calm, b, ptrT;
${NOISE}
const vec2 MOON = vec2(0.18, 0.27);
float H(vec2 q) {
  float turb = fbm(q * 2.6 + vec2(t * 0.22, -t * 0.15)) + 0.5 * fbm(q * 6.0 - vec2(t * 0.35, t * 0.1));
  float r = length(q - MOON);
  float ring = sin(r * 22.0 - t * 1.4) * exp(-r * 2.0) * (0.3 + 0.7 * b);
  float pr = length(q - ptr), pt = t - ptrT;
  float pring = sin(pr * 38.0 - pt * 5.0) * exp(-pr * 3.5) * exp(-pt * 0.8) * step(0.0, pt) * smoothstep(0.0, 0.2, pt * 5.0 - pr * 5.0 + 1.0);
  return turb * (1.0 - calm) * 1.1 + ring * 0.05 + pring * 0.06;
}
vec3 stars(vec2 p, float sharp) {
  vec3 c = vec3(0.0);
  for (int i = 0; i < 2; i++) {
    float sc = 22.0 + float(i) * 19.0;
    vec2 cell = floor(p * sc), f = fract(p * sc) - 0.5;
    float hs = h(cell + float(i) * 13.0);
    vec2 off = vec2(h(cell + 3.0), h(cell + 9.0)) - 0.5;
    float st = step(0.9, hs) * smoothstep(mix(0.09, 0.06, sharp), 0.0, length(f - off * 0.6));
    c += vec3(0.8, 0.88, 0.9) * st * (0.35 + 0.35 * sin(t * (1.0 + hs * 3.0) + hs * 40.0));
  }
  return c;
}
vec3 water(vec2 q, vec2 m) {
  float e = 0.003, h0 = H(q);
  vec2 g = vec2(H(q + vec2(e, 0.0)) - h0, H(q + vec2(0.0, e)) - h0) / e;
  vec3 nr = normalize(vec3(-g * 0.05, 1.0));
  vec2 rq = q + nr.xy * (0.12 + 0.4 * (1.0 - calm));
  float d = length(rq - MOON);
  vec3 col = mix(vec3(0.012, 0.045, 0.06), vec3(0.04, 0.13, 0.155), smoothstep(1.1, 0.0, length(q - MOON * 0.5)));
  col += vec3(0.05, 0.12, 0.13) * fbm(q * 1.4 + t * 0.03) * 0.6;
  col += vec3(0.82, 0.88, 0.87) * (smoothstep(0.062, 0.056, d) * (0.2 + 0.6 * calm) + (exp(-d * 4.5) * 0.28 + exp(-d * 14.0) * 0.25) * 0.6 * (0.6 + 0.4 * b));
  float spec = pow(max(0.0, dot(reflect(vec3(0.0, 0.0, -1.0), nr), normalize(vec3(MOON - q, 0.55)))), 90.0);
  col += vec3(1.0, 0.88, 0.62) * spec * (0.7 - 0.45 * calm);
  col += stars(rq, calm) * (0.4 + 0.6 * calm);
  col += vec3(0.5, 0.62, 0.64) * smoothstep(0.55, 0.85, fbm(q * vec2(1.3, 3.2) + vec2(t * 0.025, 0.0))) * 0.07;
  /* lilies: they float, bob a little and drift very slightly after the pointer */
  float sx = min(res.x / res.y / 1.6, 1.0);
  vec4 pads[6] = vec4[6](vec4(-0.78, -0.44, 0.075, 1.0), vec4(-0.56, -0.5, 0.045, 0.0), vec4(0.62, -0.3, 0.1, 1.0),
                         vec4(0.75, -0.1, 0.05, 0.0), vec4(-0.74, 0.2, 0.065, 0.0), vec4(0.52, 0.36, 0.045, 0.0));
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 c = vec2(pads[i].x * sx, pads[i].y) + vec2(sin(t * 0.05 + fi), cos(t * 0.04 + fi * 2.0)) * 0.015;
    vec2 toward = m - c; float md = length(toward);
    c += toward * 0.045 * exp(-md * 2.2);
    float R = pads[i].z * (1.0 + 0.025 * sin(t * 1.1 + fi * 1.9));
    vec2 dv = q - c; float r = length(dv);
    float a = atan(dv.y, dv.x) + 0.06 * exp(-md * 3.0) * sin(t * 0.8 + fi);
    /* rings on the water round each leaf */
    col += vec3(0.5, 0.62, 0.62) * 0.035 * sin(r * 150.0 - t * 2.4 - fi) * smoothstep(R + 0.07, R + 0.01, r) * step(R, r);
    col *= 1.0 - 0.35 * smoothstep(R + 0.03, R, length(dv - vec2(0.006, -0.008)));
    float notch = smoothstep(0.05, 0.16, abs(mod(a - fi * 1.7 + 3.14159, 6.28318) - 3.14159));
    float pad = smoothstep(R, R - 0.004, r) * notch;
    vec3 green = vec3(0.025, 0.075, 0.06) + vec3(0.04, 0.09, 0.07) * smoothstep(R * 0.2, R, r);
    green += vec3(0.05, 0.1, 0.08) * pow(0.5 + 0.5 * cos(a * 9.0 + fi), 30.0) * smoothstep(R * 0.15, R * 0.8, r);
    green += vec3(0.6, 0.7, 0.66) * 0.18 * smoothstep(R - 0.012, R, r) * max(0.0, dot(normalize(dv), normalize(MOON - c)));
    col = mix(col, green, pad);
    if (pads[i].w > 0.5) {
      float la = a + t * 0.04;
      float pr = 0.045 * (0.55 + 0.45 * abs(cos(la * 4.0 + 0.4))) * (0.95 + 0.05 * b);
      float pr2 = 0.03 * (0.5 + 0.5 * abs(cos(la * 4.0 + 1.2)));
      float lotus = max(smoothstep(pr, pr - 0.004, r), smoothstep(pr2, pr2 - 0.004, r));
      vec3 lc = mix(vec3(0.93, 0.76, 0.82), vec3(1.0, 0.95, 0.9), smoothstep(pr, 0.0, r));
      col = mix(col, lc, lotus);
      col += vec3(1.0, 0.85, 0.6) * smoothstep(0.012, 0.0, r) * 0.8 + vec3(0.9, 0.75, 0.8) * exp(-r * 18.0) * 0.12 * (0.6 + 0.4 * b);
    }
  }
  return col;
}
vec3 sky(vec2 p) {
  vec3 col = mix(vec3(0.05, 0.15, 0.17), vec3(0.012, 0.035, 0.05), smoothstep(0.0, 0.9, p.y));
  col += vec3(0.25, 0.32, 0.36) * smoothstep(0.5, 0.9, fbm(p * vec2(1.6, 4.0) + vec2(t * 0.01, 0.0))) * 0.08;
  col += stars(p * 1.2 + 4.0, 1.0) * 1.2;
  vec2 mo = vec2(MOON.x, 0.6);
  float d = length(p - mo);
  col += vec3(0.88, 0.93, 0.92) * (smoothstep(0.062, 0.057, d) * 0.85 + (exp(-d * 4.5) * 0.28 + exp(-d * 14.0) * 0.25) * 0.6 * (0.6 + 0.4 * b));
  return col;
}
void main() {
  vec2 q = (uv - 0.5) * vec2(res.x / res.y, 1.0);
  float lift = smoothstep(0.5, 1.0, calm) * 0.95;
  float hz = 0.62 - lift; /* the horizon: above the frame at first, low in it at the end */
  vec2 wq = q + vec2(0.0, lift);
  float d = q.y - hz;
  float tree = 0.03 + fbm(vec2(q.x * 3.0, 1.0)) * 0.09 + (n(vec2(q.x * 26.0, 2.0)) - 0.5) * 0.03;
  vec3 dark = vec3(0.008, 0.028, 0.034);
  vec3 up = mix(sky(vec2(q.x, d)), dark, smoothstep(tree + 0.004, tree - 0.004, d));
  vec3 dn = mix(water(wq, mp + vec2(0.0, lift)), dark, smoothstep(tree * 0.9 + 0.01, tree * 0.9 - 0.02, -d) * 0.85);
  vec3 col = mix(dn, up, smoothstep(-0.003, 0.003, d));
  col += vec3(0.12, 0.25, 0.27) * exp(-abs(d) * 30.0) * 0.18 * step(0.0, lift - 0.01);
  /* fireflies over it all */
  float sx = min(res.x / res.y / 1.6, 1.0);
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    vec2 fp = vec2(sin(t * 0.13 + fi * 2.3) * 0.7 * sx, cos(t * 0.09 + fi * 1.7) * 0.42);
    float blink = 0.5 + 0.5 * sin(t * (0.8 + fi * 0.2) + fi * 4.0);
    col += vec3(1.0, 0.8, 0.4) * (exp(-length(q - fp) * 160.0) * 1.4 + exp(-length(q - fp) * 30.0) * 0.06) * blink;
  }
  col *= 1.0 - 0.55 * smoothstep(0.35, 1.0, length(q * vec2(0.8, 1.1)));
  o = vec4(col, 1.0);
}`;

export function MindLake({ calm }: { calm: React.RefObject<number> }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const ptr = useRef({ x: 0, y: -2, t: -99 });
  const mouse = useRef({ x: 9, y: 9, tx: 9, ty: 9 });
  useEffect(() => {
    const c = cv.current!;
    let last = 0;
    const at = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      return { x: ((e.clientX - r.left) / r.width - 0.5) * (r.width / r.height), y: 0.5 - (e.clientY - r.top) / r.height };
    };
    const move = (e: PointerEvent) => {
      const p = at(e);
      Object.assign(mouse.current, { tx: p.x, ty: p.y });
      const now = performance.now() / 1000;
      if (e.type === "pointermove" && now - last < 1.1) return;
      last = now;
      ptr.current = { ...p, t: now };
    };
    const leave = () => Object.assign(mouse.current, { tx: 9, ty: 9 });
    const host = c.parentElement!;
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerdown", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerdown", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);
  const frame = (gl: WebGL2RenderingContext, u: (n: string) => WebGLUniformLocation | null, t: number, w: number, h: number) => {
    const m = mouse.current;
    if (m.x > 5 && m.tx < 5) Object.assign(m, { x: m.tx, y: m.ty - 0.4 });
    m.x += (m.tx - m.x) * 0.06;
    m.y += (m.ty - m.y) * 0.06;
    gl.uniform2f(u("res"), w, h);
    gl.uniform1f(u("t"), t);
    gl.uniform1f(u("b"), breath(t));
    gl.uniform1f(u("calm"), calm.current ?? 0);
    gl.uniform2f(u("ptr"), ptr.current.x, ptr.current.y);
    gl.uniform1f(u("ptrT"), ptr.current.t);
    gl.uniform2f(u("mp"), m.x, m.y);
  };
  useShaderCanvas(cv, LAKE, frame, 1.25);
  return <canvas ref={cv} aria-hidden className="absolute inset-0 size-full opacity-0 transition-opacity duration-1000 data-[ready]:opacity-100" />;
}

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

/* ------------------------------------------------------------------ the musk deer */

/* A 3D scan of a Siberian musk deer drawn as moonlit points. The musk glows at the navel and its
   fragrance moves out over the body and rises around it: what the deer looks for, it carries. */
const DEER_V = `#version 300 es
precision highp float;
in vec3 ap; in vec3 an;
uniform vec3 mn, mx, navel; uniform float ang, t, b, asp, reveal, dpr; uniform int count;
out float vI; out float vG; out float vA;
float hh(float k) { return fract(sin(k * 12.9898) * 43758.5453); }
vec3 toGl(vec3 w) { return vec3(-w.y, w.z, w.x); }
void main() {
  vec3 c = (mn + mx) * 0.5;
  vec3 p; vec3 nn = vec3(0.0, 1.0, 0.0);
  float id = float(gl_VertexID);
  vA = 1.0;
  if (gl_VertexID < count) {
    p = toGl(mix(mn, mx, ap) - c);
    nn = toGl(an);
    float dn = distance(p, navel);
    float wave = exp(-pow(dn * 5.0 - fract(t * 0.12) * 6.0, 2.0) * 3.0);
    vG = exp(-dn * 10.0) * (0.7 + 0.3 * b) + wave * 0.5;
    vec3 sc = (vec3(hh(id), hh(id + 3.1), hh(id + 7.7)) - 0.5) * vec3(5.0, 3.0, 3.0);
    p = mix(sc, p, smoothstep(0.0, 1.0, clamp(reveal * 1.6 - hh(id + 1.3) * 0.6, 0.0, 1.0)));
  } else {
    float k = id - float(count);
    float ph = fract(t * 0.06 + hh(k));
    float a = k * 2.39996 + t * 0.25;
    float rr = 0.05 + ph * (0.5 + hh(k + 2.0) * 0.9);
    p = navel + vec3(cos(a) * rr, ph * (0.55 + hh(k + 5.0) * 0.5) - 0.05, sin(a) * rr);
    vG = 1.0; vA = smoothstep(0.0, 0.08, ph) * (1.0 - ph) * reveal;
  }
  float cs = cos(ang), sn = sin(ang);
  p = vec3(cs * p.x + sn * p.z, p.y, -sn * p.x + cs * p.z);
  nn = vec3(cs * nn.x + sn * nn.z, nn.y, -sn * nn.x + cs * nn.z);
  vI = 0.25 + 0.75 * max(0.0, dot(nn, normalize(vec3(-0.35, 0.85, 0.55))));
  float z = p.z * 1.5 - 3.2;
  gl_Position = vec4(p.x * 1.5 * 2.3 / asp, p.y * 1.5 * 2.3 - 0.05, 0.0, -z);
  gl_PointSize = (gl_VertexID < count ? 1.7 : 2.6) * dpr * 3.2 / -z;
}`;

const DEER_F = `#version 300 es
precision mediump float;
in float vI; in float vG; in float vA; out vec4 o;
void main() {
  vec2 d = gl_PointCoord - 0.5;
  float m = smoothstep(0.5, 0.15, length(d));
  vec3 silver = vec3(0.72, 0.82, 0.84) * vI;
  vec3 gold = vec3(1.0, 0.78, 0.4);
  vec3 c = mix(silver, gold, clamp(vG, 0.0, 1.0));
  float a = m * vA * (0.5 + 0.5 * clamp(vG, 0.0, 1.0));
  o = vec4(c * a, a);
}`;

const MOTES = 900;

/** `progress` runs 0 → 1 as the section passes: the deer gathers out of scattered light and turns. */
export function MuskDeer({ progress }: { progress: React.RefObject<number> }) {
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = cv.current!;
    const gl = canvas.getContext("webgl2", { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) return;
    const prog = program(gl, DEER_V, DEER_F);
    if (!prog) return;
    let raf = 0;
    let visible = false;
    let alive = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    fetch("/models/inner-balance/musk-deer.bin")
      .then((r) => r.arrayBuffer())
      .then((buf) => {
        if (!alive) return;
        const head = new DataView(buf);
        const count = head.getUint32(0, true);
        const mn = [1, 2, 3].map((i) => head.getFloat32(i * 4, true));
        const mx = [4, 5, 6].map((i) => head.getFloat32(i * 4, true));
        const total = count + MOTES;
        // records are 3 × uint16 position, 3 × int8 normal (9 bytes); split into two tight arrays
        const pos = new Uint16Array(total * 3), nor = new Int8Array(total * 3);
        const src = new DataView(buf, 28);
        for (let i = 0; i < count; i++) {
          for (let k = 0; k < 3; k++) {
            pos[i * 3 + k] = src.getUint16(i * 9 + k * 2, true);
            nor[i * 3 + k] = src.getInt8(i * 9 + 6 + k);
          }
        }
        gl.useProgram(prog);
        const attr = (name: string, data: Uint16Array | Int8Array, type: number) => {
          gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
          gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
          const loc = gl.getAttribLocation(prog, name);
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(loc, 3, type, true, 0, 0);
        };
        attr("ap", pos, gl.UNSIGNED_SHORT);
        attr("an", nor, gl.BYTE);
        const u = (n: string) => gl.getUniformLocation(prog, n);
        // the navel, read off the scan: under the belly, a little behind the forelegs
        const na = [0.5, 0.6, 0.34].map((f, k) => mn[k] + (mx[k] - mn[k]) * f - (mn[k] + mx[k]) / 2);
        gl.uniform3f(u("mn"), mn[0], mn[1], mn[2]);
        gl.uniform3f(u("mx"), mx[0], mx[1], mx[2]);
        gl.uniform3f(u("navel"), -na[1], na[2], na[0]);
        gl.uniform1i(u("count"), count);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE);
        canvas.dataset.ready = "1";
        let shown = 0;
        const draw = () => {
          const dpr = Math.min(devicePixelRatio, 1.5);
          const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
          if (!w || !h) return;
          if (canvas.width !== w || canvas.height !== h) Object.assign(canvas, { width: w, height: h });
          const t = performance.now() / 1000;
          const p = progress.current ?? 0;
          shown += (p - shown) * 0.08;
          gl.viewport(0, 0, w, h);
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.uniform1f(u("t"), still() ? 20 : t);
          gl.uniform1f(u("b"), still() ? 0.6 : breath(t));
          gl.uniform1f(u("asp"), w / h);
          gl.uniform1f(u("dpr"), dpr * (w < 900 ? 0.8 : 1));
          gl.uniform1f(u("reveal"), still() ? 1 : Math.min(1, shown * 2.2));
          gl.uniform1f(u("ang"), -0.55 + shown * 1.1 + (still() ? 0 : Math.sin(t * 0.12) * 0.06));
          gl.drawArrays(gl.POINTS, 0, total);
        };
        const loop = () => {
          raf = requestAnimationFrame(loop);
          if (visible && !document.hidden) draw();
        };
        raf = requestAnimationFrame(loop);
      })
      .catch(() => {});
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [progress]);
  return <canvas ref={cv} aria-hidden className="absolute inset-0 size-full opacity-0 transition-opacity duration-1000 data-[ready]:opacity-100" />;
}

/* ------------------------------------------------------------------ cloud edges */

/* Where one depth meets the next, the colours part like drifting cloud instead of a hard line:
   three soft layers of billows, slowly moving, the lower colour below and the upper above. */
const CLOUD = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform vec2 res; uniform float t, lightTop; uniform vec3 top, bot;
${NOISE}
void main() {
  vec3 L = lightTop > 0.5 ? top : bot, D = lightTop > 0.5 ? bot : top;
  float yy = lightTop > 0.5 ? 1.0 - uv.y : uv.y; /* 0 on the light side */
  float x = uv.x * res.x / res.y;
  vec3 col = D;
  for (int i = 0; i < 3; i++) {
    float k = float(i);
    vec2 p = vec2(x * (1.1 + k * 0.45), 0.0) + vec2(t * (0.012 + k * 0.01), k * 4.1);
    float w = fbm(p + 0.8 * fbm(p * 1.6 + vec2(0.0, t * 0.03)));
    float edge = 0.72 - k * 0.2 + (w - 0.5) * 0.62;
    float m = smoothstep(edge + 0.025, edge - 0.025, yy);
    vec3 c = mix(D, L, 0.76 + k * 0.12);
    c = mix(c, mix(c, vec3(1.0), 0.2), smoothstep(edge - 0.1, edge, yy) * 0.5 * (1.0 - k * 0.5));
    col = mix(col, c, m);
  }
  o = vec4(col, 1.0);
}`;

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number];

/** A band of moving cloud between two sections: `from` above, `to` below. */
export function CloudBand({ from, to, className }: { from: string; to: string; className?: string }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const frame = (gl: WebGL2RenderingContext, u: (n: string) => WebGLUniformLocation | null, t: number, w: number, h: number) => {
    gl.uniform2f(u("res"), w, h);
    gl.uniform1f(u("t"), t);
    gl.uniform3f(u("top"), ...rgb(from));
    gl.uniform3f(u("bot"), ...rgb(to));
    const lum = (c: number[]) => c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11;
    gl.uniform1f(u("lightTop"), lum(rgb(from)) > lum(rgb(to)) ? 1 : 0);
  };
  useShaderCanvas(cv, CLOUD, frame, 1);
  return (
    <div aria-hidden data-cloud className={`relative h-[clamp(10rem,34svh,20rem)] ${className ?? ""}`} style={{ background: `linear-gradient(${from}, ${to})` }}>
      <canvas ref={cv} className="absolute inset-0 size-full opacity-0 transition-opacity duration-700 data-[ready]:opacity-100" />
    </div>
  );
}
