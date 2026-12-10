import { MathUtils, Vector3, type Camera } from "three";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { journey, type Progress } from "./store";

export type Key = { t: number; pos: [number, number, number]; look: [number, number, number]; fov?: number };

const _p = new Vector3();
const _l = new Vector3();

/** Centripetal-free uniform Catmull-Rom on one axis: C1-continuous through every key. */
const cr = (p0: number, p1: number, p2: number, p3: number, u: number) => {
  const u2 = u * u;
  const u3 = u2 * u;
  return 0.5 * (2 * p1 + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u2 + (-p0 + 3 * p1 - 3 * p2 + p3) * u3);
};

/**
 * Smooth path through camera keyframes: position, look target and fov follow a
 * Catmull-Rom spline, so the camera never stops at a key (no ease-in/out per segment).
 * Only the very start and end ease. Returns the fov.
 */
export function sampleKeys(keys: Key[], t: number, pos: Vector3, look: Vector3) {
  const n = keys.length;
  if (n === 1) {
    pos.fromArray(keys[0]!.pos);
    look.fromArray(keys[0]!.look);
    return keys[0]!.fov ?? 35;
  }
  const tt = MathUtils.clamp(t, keys[0]!.t, keys[n - 1]!.t);
  let i = 0;
  while (i < n - 2 && tt > keys[i + 1]!.t) i++;
  const k0 = keys[Math.max(i - 1, 0)]!;
  const k1 = keys[i]!;
  const k2 = keys[i + 1]!;
  const k3 = keys[Math.min(i + 2, n - 1)]!;
  const u = MathUtils.clamp((tt - k1.t) / Math.max(k2.t - k1.t, 1e-5), 0, 1);
  for (let a = 0; a < 3; a++) {
    pos.setComponent(a, cr(k0.pos[a]!, k1.pos[a]!, k2.pos[a]!, k3.pos[a]!, u));
    look.setComponent(a, cr(k0.look[a]!, k1.look[a]!, k2.look[a]!, k3.look[a]!, u));
  }
  return cr(k0.fov ?? 35, k1.fov ?? 35, k2.fov ?? 35, k3.fov ?? 35, u);
}

/**
 * Scroll-driven camera: progress (0..1) from the section's ScrollTrigger is damped,
 * then mapped through keyframes, with gentle pointer parallax.
 */
export function useScrollCamera(
  progress: Progress,
  keys: Key[],
  opts: {
    parallax?: number;
    onFrame?: (t: number, time: number, dt: number) => void;
    /** Opening move after the page reveal: the camera starts offset by this much (and with
     *  a wider fov) and glides into its first key over `duration` seconds. */
    intro?: { offset: [number, number, number]; look?: [number, number, number]; fov?: number; duration: number };
  } = {},
) {
  const state = useRef({ t: progress.value }).current;
  useFrame(({ camera, clock }, dt) => {
    // critically-damped follow of the scroll value: glides instead of stepping with each wheel tick
    const k = 1 - Math.exp(-Math.min(dt, 0.05) * 2.6);
    state.t += (progress.value - state.t) * k;
    journey.pointerSmooth.lerp(journey.pointer, 1 - Math.exp(-dt * 3));
    let fov = sampleKeys(keys, state.t, _p, _l);
    if (opts.intro) {
      // 1 until the reveal, then eases to 0 (ease-out cubic)
      const since = journey.revealedAt === null ? 0 : (performance.now() - journey.revealedAt) / 1000;
      const k = Math.min(since / opts.intro.duration, 1);
      const w = journey.revealedAt === null ? 1 : Math.pow(1 - k, 3);
      if (w > 0) {
        _p.x += opts.intro.offset[0] * w;
        _p.y += opts.intro.offset[1] * w;
        _p.z += opts.intro.offset[2] * w;
        if (opts.intro.look) {
          _l.x += opts.intro.look[0] * w;
          _l.y += opts.intro.look[1] * w;
          _l.z += opts.intro.look[2] * w;
        }
        fov += (opts.intro.fov ?? 0) * w;
      }
    }
    const par = opts.parallax ?? 0.2;
    _p.x += journey.pointerSmooth.x * par;
    _p.y += journey.pointerSmooth.y * par * 0.5;
    camera.position.copy(_p);
    camera.lookAt(_l);
    const cam = camera as Camera & { fov?: number; updateProjectionMatrix?: () => void };
    if (cam.fov !== undefined && Math.abs(cam.fov - fov) > 0.01) {
      cam.fov = fov;
      cam.updateProjectionMatrix?.();
    }
    opts.onFrame?.(state.t, clock.elapsedTime, dt);
  });
}
