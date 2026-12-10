/**
 * Which 3D stages have finished loading their models and drawn their first frames.
 * The page loader waits for all of them, so the site opens fully ready.
 */
export const STAGES = ["welcome", "inner-balance", "utsava"] as const;

const ready = new Set<string>();
const listeners = new Set<() => void>();

export function markStageReady(id: string) {
  if (ready.has(id)) return;
  ready.add(id);
  performance.mark(`stage-ready:${id}`);
  listeners.forEach((l) => l());
}

export function readyCount() {
  return STAGES.filter((s) => ready.has(s)).length;
}

export function onReadyChange(l: () => void) {
  listeners.add(l);
  return () => void listeners.delete(l);
}
