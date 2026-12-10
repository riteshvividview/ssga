"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/**
 * Gatherings backdrop: a hidden fire below the section. Warm smoke rolls upward and a soft lamp-glow follows the pointer.
 * Raw WebGL (no three.js), half resolution, paused off-screen, still under reduced motion.
 * Without WebGL nothing renders and the section's dark tone stands alone.
 */
const VERT = `attribute vec2 p;varying vec2 vUv;void main(){vUv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const FRAG = `precision highp float;
varying vec2 vUv;uniform float uT;uniform vec2 uR;uniform vec2 uM;uniform float uP;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.02+vec2(3.1,1.7);a*=.5;}return v;}
void main(){
 float asp=uR.x/uR.y; vec2 uv=vec2(vUv.x*asp,vUv.y);
 float t=uT;
 // smoke: domain-warped fbm drifting upward, heavier near the bottom
 vec2 q=uv*vec2(1.6,2.2)-vec2(0.,t*.06+uP*.8);
 vec2 w=vec2(fbm(q+t*.03),fbm(q+vec2(4.3,2.1)));
 float s=fbm(q+1.6*w);
 float low=1.-smoothstep(0.,.9,vUv.y);
 vec3 col=vec3(.55,.24,.08)*pow(s,2.2)*(.35+.9*low)*.55;
 // the fire's glow rising from below
 col+=vec3(.9,.38,.1)*pow(low,3.)*.22*(.8+.2*sin(t*1.7));
 // lamp-glow following the pointer
 vec2 m=vec2(uM.x*asp,uM.y);
 col+=vec3(1.,.6,.25)*.12*exp(-dot(uv-m,uv-m)*9.);
 float a=clamp(max(max(col.r,col.g),col.b)*1.4,0.,1.);
 gl_FragColor=vec4(col,a);
}`;

export function EmberField({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvas.current;
    if (!cv) return;
    const gl = cv.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) return;
    const sh = (t: number, s: string) => {
      const o = gl.createShader(t)!;
      gl.shaderSource(o, s);
      gl.compileShader(o);
      return o;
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
    const uT = gl.getUniformLocation(prog, "uT");
    const uR = gl.getUniformLocation(prog, "uR");
    const uM = gl.getUniformLocation(prog, "uM");
    const uP = gl.getUniformLocation(prog, "uP");

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: 0.7, y: 0.6, tx: 0.7, ty: 0.6 };
    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = 1 - (e.clientY - r.top) / r.height;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    let visible = false;
    const t0 = performance.now();
    const draw = () => {
      const w = Math.max(1, Math.round(cv.clientWidth * 0.5));
      const h = Math.max(1, Math.round(cv.clientHeight * 0.5));
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
      }
      gl.viewport(0, 0, w, h);
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      const r = cv.getBoundingClientRect();
      const vh = window.innerHeight;
      gl.uniform1f(uT, still ? 4 : (performance.now() - t0) / 1000);
      gl.uniform2f(uR, w, h);
      gl.uniform2f(uM, mouse.x, mouse.y);
      gl.uniform1f(uP, Math.min(1, Math.max(0, (vh - r.top) / (r.height + vh))));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = () => {
      draw();
      if (visible && !still) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
    });
    io.observe(cv);
    draw();
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={canvas} aria-hidden className={cn("pointer-events-none block", className)} />;
}
