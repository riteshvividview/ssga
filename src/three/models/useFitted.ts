"use client";

import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { Box3, Group, Vector3, type AnimationClip, type Object3D } from "three";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";

/** Self-hosted Draco decoder (copied from three/examples/jsm/libs/draco/gltf): no CDN round trip. */
export const DRACO_PATH = "/draco/";

/**
 * Load a GLB and normalise it: cloned (skeleton-safe), scaled so its largest
 * dimension (or height) equals `size`, centred on X/Z and sitting on y = 0.
 * Sketchfab exports arrive at arbitrary scales; this makes every scene predictable.
 */
export function useFitted(url: string, size: number, by: "max" | "height" = "max") {
  const gltf = useGLTF(url, DRACO_PATH);
  return useMemo(() => {
    const inner = clone(gltf.scene) as Object3D;
    const box = new Box3().setFromObject(inner);
    const dim = box.getSize(new Vector3());
    const center = box.getCenter(new Vector3());
    const s = size / (by === "height" ? dim.y : Math.max(dim.x, dim.y, dim.z));
    inner.position.set(-center.x, -box.min.y, -center.z);
    const root = new Group();
    root.add(inner);
    root.scale.setScalar(s);
    return {
      root,
      animations: gltf.animations as AnimationClip[],
      size: dim.multiplyScalar(s),
    };
  }, [gltf, size, by]);
}

export const MODEL_URLS = {
  barn: "/models/architecture/yoga-barn.glb",
  bodhi: "/models/trees/bodhi-tree.glb",
  figure: "/models/meditation/meditating-figure.glb",
  seated: "/models/people/seated-meditation.glb",
  man: "/models/people/meditating-man.glb",
  sareeWoman: "/models/people/meditating-woman-saree.glb",
  sahasrara: "/models/meditation/sahasrara.glb",
  om: "/models/spiritual/om.glb",
  lotus: "/models/spiritual/lotus-bloom.glb",
  /** "Lotus Leaf 3d model free" on Sketchfab (92dcdba1…), CC Attribution: credit required */
  leaf: "/models/trees/leaf.glb",
  lotusLeaf: "/models/spiritual/lotus-leaf.glb",
  diya: "/models/spiritual/diya.glb",
  bell: "/models/spiritual/temple-bell.glb",
  shankha: "/models/spiritual/shankha.glb",
  incense: "/models/spiritual/incense.glb",
  /* Our Master page. All CC Attribution (Sketchfab): credits in docs/MODEL_CREDITS.md */
  dryTree: "/models/trees/dry-tree.glb",
  forestBanyan: "/models/trees/forest-banyan.glb",
} as const;
