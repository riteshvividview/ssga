import { ShaderMaterial, type IUniform, type ShaderMaterialParameters } from "three";

export type Uniforms = Record<string, IUniform>;

/**
 * Factory for custom GLSL materials. Each effect lives in src/three/shaders/<effect>/
 * as vertex.glsl + fragment.glsl + uniforms.ts, and is assembled here.
 * Shared GLSL chunks live in src/three/shaders/common/ and are concatenated in JS
 * (keeps the loader simple: raw-loader → string).
 */
export function createShaderMaterial(
  vertexShader: string,
  fragmentShader: string,
  uniforms: Uniforms,
  params: Omit<ShaderMaterialParameters, "vertexShader" | "fragmentShader" | "uniforms"> = {},
) {
  return new ShaderMaterial({ vertexShader, fragmentShader, uniforms, ...params });
}

/** Common uniforms most atmospheric effects need; drive uTime from useFrame, uProgress from GSAP. */
export const baseUniforms = (): Uniforms => ({
  uTime: { value: 0 },
  uProgress: { value: 0 },
  uResolution: { value: [1, 1] },
});
