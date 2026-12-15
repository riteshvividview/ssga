/**
 * Which 3D stages have finished loading their models and drawn their first frames.
 * The page loader waits for all of them, so the site opens fully ready.
 */
export const HOME_STAGES: readonly string[] = ["welcome", "inner-balance", "utsava"];
export const SYNC_STAGES: readonly string[] = ["breathe"];
export const VSK_STAGES: readonly string[] = [];
export const INNER_STAGES: readonly string[] = [];
export const HEALTH_STAGES: readonly string[] = ["mortar"];
export const PLUG_IN_STAGES: readonly string[] = ["plug-in"];
export const ABOUT_STAGES: readonly string[] = ["about", "contact"];
export const UTTARADHIKARI_STAGES: readonly string[] = ["petals"];
export const MASTER_STAGES: readonly string[] = ["master", "unseen-hand", "forest", "grove"];

const ready = new Set<string>();
const listeners = new Set<() => void>();

export function markStageReady(id: string) {
  if (ready.has(id)) return;
  ready.add(id);
  performance.mark(`stage-ready:${id}`);
  listeners.forEach((l) => l());
}

export function readyCount(stages: readonly string[]) {
  return stages.filter((s) => ready.has(s)).length;
}

export function onReadyChange(l: () => void) {
  listeners.add(l);
  return () => void listeners.delete(l);
}

/** A page is opened again: its scenes mount afresh and have to report ready again. */
export function resetStages(stages: readonly string[]) {
  stages.forEach((s) => ready.delete(s));
}
