import type { Mesh, Object3D } from "three";

/**
 * The diya GLB (Sketchfab "Oil Lamp") ships a static flame card. We hide it and seat
 * our animated shader flame on the wick instead. Measurements taken in Blender:
 * model depth (largest dimension) 1.887, wick tip at y 0.84, z +0.765 from centre.
 */
const DEPTH = 1.887;

export function hideFlameCard(root: Object3D) {
  root.traverse((o) => {
    const m = o as Mesh;
    if (!m.isMesh) return;
    const mat = Array.isArray(m.material) ? m.material[0] : m.material;
    const tris = (m.geometry.index?.count ?? m.geometry.attributes.position!.count) / 3;
    if (mat?.name === "Flame" && tris < 100) m.visible = false;
  });
}

/** Wick position for a diya fitted with useFitted(url, size) ("max" mode). */
export const wickOf = (size: number): [number, number, number] => {
  const s = size / DEPTH;
  return [0, 0.84 * s, 0.765 * s];
};

/** Natural flame height for a diya of this size. */
export const flameScaleOf = (size: number) => (0.69 * size) / DEPTH;
