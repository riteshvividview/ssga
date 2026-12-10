"use client";

import { useSyncExternalStore } from "react";
import { detectWebGL } from "@/lib/webgl";

let cached: ReturnType<typeof detectWebGL> | undefined;
const noop = () => () => {};

/**
 * "pending" on the server / first paint, then the detected context or null.
 * Sections render their static (image/typographic) fallback until this is truthy.
 */
export function useWebGLSupport() {
  return useSyncExternalStore(
    noop,
    () => (cached === undefined ? (cached = detectWebGL()) : cached),
    () => "pending" as const,
  );
}
