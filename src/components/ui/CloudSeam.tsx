"use client";

import { isShown } from "@/lib/shown";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * A band of soft, slowly moving cloud that hides the seam between two sections.
 * Solid page colour at the top dissolves through fbm cloud into transparency at the
 * bottom, so no straight line is ever visible. The colour follows the live page
 * background (BackgroundFlow), so it always matches the section above.
 * Tiny raw-WebGL canvas (no three.js), rendered at half resolution, paused off-screen.
 * Without WebGL it falls back to a plain gradient; under reduced motion it stays still.
 */
const VERT = `attribute vec2 p;varying vec2 vUv;void main(){vUv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const FRAG = `precision highp float;
varying vec2 vUv;uniform float uT;uniform vec3 uC;uniform float uAspect;uniform float uP;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
void main(){
 vec2 uv=vec2(vUv.x*uAspect,1.-vUv.y); // y: 0 top -> 1 bottom
 // scroll slides and rolls the clouds; time keeps them drifting on their own
 vec2 q=uv*vec2(2.2,3.0)+vec2(uP*2.2,-uP*.8);
 vec2 w=vec2(fbm(q+vec2(uT*.09,0.)),fbm(q+vec2(5.2,1.3)-vec2(0.,uT*.07)));
 float c=fbm(q+1.8*w+vec2(uT*.12+uP*1.2,0.));
 // solid at the top, cloud-edged dissolve below
 // uP (scroll 0..1) pushes the dissolve upward: the clouds part as the section rises
 float edge=uv.y*1.35-0.25+uP*1.6;
 float a=1.-smoothstep(.25,.75,edge+ (c-.5)*.9);
 a*=1.-smoothstep(.85,1.,uv.y);
 // a permanent, irregular cloud lip at the very top so the join is never a straight line
 a=max(a,1.-smoothstep(.05,.35,uv.y*(1.+(c-.5)*3.)));
 // slightly lighter cloud cores
 vec3 col=mix(uC,uC+vec3(.05),smoothstep(.5,.8,c)*(1.-a*.6));
 gl_FragColor=vec4(col*a,a);
}`;

function readPageColor(): [number, number, number] {
  const el = [...document.querySelectorAll<HTMLElement>("[data-page-bg]")].find(isShown);
  const m = el && getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
  return m ? [+m[0]! / 255, +m[1]! / 255, +m[2]! / 255] : [0.97, 0.96, 0.94];
}

export function CloudSeam({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const cv = canvas.current;
    if (!cv) return;
    const gl = cv.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) return setFallback(true);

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
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return setFallback(true);
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uT = gl.getUniformLocation(prog, "uT");
    const uC = gl.getUniformLocation(prog, "uC");
    const uA = gl.getUniformLocation(prog, "uAspect");
    const uP = gl.getUniformLocation(prog, "uP");

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = false;
    const t0 = performance.now();

    const draw = () => {
      const scale = 0.5; // soft clouds don't need full resolution
      const w = Math.max(1, Math.round(cv.clientWidth * scale));
      const h = Math.max(1, Math.round(cv.clientHeight * scale));
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform1f(uT, still ? 0 : (performance.now() - t0) / 1000);
      gl.uniform3fv(uC, readPageColor());
      gl.uniform1f(uA, w / h / 3);
      // scroll progress: 0 while the band's top sits at the bottom of the viewport,
      // 1 once it has risen to ~25% from the top
      const top = cv.getBoundingClientRect().top;
      const vh = window.innerHeight;
      gl.uniform1f(uP, Math.min(1, Math.max(0, (vh - top) / (vh * 0.75))));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = () => {
      draw();
      if (visible) raf = requestAnimationFrame(loop);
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
      // (no loseContext: StrictMode re-runs this effect on the same canvas)
    };
  }, []);

  // Without WebGL the section's own CSS fade still softens the seam.
  if (fallback) return null;
  return <canvas ref={canvas} aria-hidden className={cn("pointer-events-none block", className)} />;
}
