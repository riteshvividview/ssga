import type { Vector3Tuple } from "three";

export type ModelCategory = "trees" | "spiritual" | "meditation" | "architecture";

export type ModelStatus = "requested" | "received" | "optimised" | "integrated";

/** One entry per supplied 3D asset. See docs/ASSET_REQUIREMENTS.md. */
export interface ModelConfig {
  id: string;
  /** Path under /public, e.g. "/models/trees/banyan.glb" */
  src: string;
  category: ModelCategory;
  /** Website section the model belongs to (see constants/site.ts) */
  section: string;
  position?: Vector3Tuple;
  rotation?: Vector3Tuple;
  scale?: number | Vector3Tuple;
  camera?: { position: Vector3Tuple; fov?: number; target?: Vector3Tuple };
  /** Draco/Meshopt-compressed — Drei's useGLTF handles both via CDN decoders by default */
  compressed?: boolean;
  /** Names of baked animation clips to play */
  animations?: string[];
  status: ModelStatus;
  source: "blender" | "sketchfab" | "other";
  license?: string;
}
