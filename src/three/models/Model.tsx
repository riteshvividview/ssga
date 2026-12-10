"use client";

import { forwardRef, useEffect, useMemo } from "react";
import { useAnimations, useGLTF } from "@react-three/drei";
import type { Group, Material, Mesh } from "three";
import type { ModelConfig } from "@/types/three";

type ModelProps = {
  config: ModelConfig;
  /** Optional per-mesh material override (e.g. a custom ShaderMaterial). Return undefined to keep the original. */
  material?: (mesh: Mesh) => Material | undefined;
  /** Clip name to play from config.animations */
  play?: string;
};

/**
 * Generic GLB/GLTF loader for every supplied asset.
 * Transform comes from the registry (constants/models.ts); GSAP timelines can drive
 * the forwarded Group ref for scroll-synchronised motion.
 */
export const Model = forwardRef<Group, ModelProps>(function Model({ config, material, play }, ref) {
  const { scene, animations } = useGLTF(config.src, "/draco/");
  // Clone so the same asset can appear in several scenes safely.
  const root = useMemo(() => scene.clone(true), [scene]);
  const { actions } = useAnimations(animations, root);

  useEffect(() => {
    if (!material) return;
    root.traverse((obj) => {
      const mesh = obj as Mesh;
      if (mesh.isMesh) {
        const m = material(mesh);
        if (m) mesh.material = m;
      }
    });
  }, [root, material]);

  useEffect(() => {
    if (!play) return;
    const action = actions[play];
    action?.reset().fadeIn(0.6).play();
    return () => {
      action?.fadeOut(0.6);
    };
  }, [actions, play]);

  return (
    <group ref={ref} position={config.position} rotation={config.rotation} scale={config.scale}>
      <primitive object={root} />
    </group>
  );
});

/** Warm the cache before a section scrolls into view. */
export const preloadModel = (config: ModelConfig) => useGLTF.preload(config.src, "/draco/");
