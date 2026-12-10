import type { ModelConfig } from "@/types/three";

/**
 * Registry of supplied 3D models. Intentionally EMPTY in Phase 1 —
 * no placeholder or substitute models. Add an entry when an asset arrives,
 * and record it in .claude/project-memory.md (Asset log).
 *
 * Example:
 *   banyan: {
 *     id: "banyan", src: "/models/trees/banyan.glb", category: "trees",
 *     section: "hero", scale: 1, status: "received", source: "blender",
 *   },
 */
export const MODELS = {} satisfies Record<string, ModelConfig>;

export type ModelId = keyof typeof MODELS;
