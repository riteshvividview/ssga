/** Browser-only capability checks. Never call during server render. */
export function detectWebGL(): "webgl2" | "webgl" | null {
  if (typeof window === "undefined") return null;
  try {
    const canvas = document.createElement("canvas");
    if (canvas.getContext("webgl2")) return "webgl2";
    if (canvas.getContext("webgl")) return "webgl";
  } catch {
    /* fall through */
  }
  return null;
}

/** Coarse device tier used to pick DPR, shadow and particle budgets. */
export function detectDeviceTier(): "low" | "mid" | "high" {
  if (typeof navigator === "undefined") return "mid";
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
  const cores = navigator.hardwareConcurrency ?? 4;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  if (mem <= 2 || cores <= 4) return "low";
  if (coarse || mem <= 4) return "mid";
  return "high";
}
