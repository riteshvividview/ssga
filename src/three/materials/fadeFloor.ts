import { MeshStandardMaterial, type MeshStandardMaterialParameters } from "three";

/**
 * A lit floor that dissolves into transparency with distance from the camera, so the
 * atmosphere shader shows through behind it: no horizon line, no section edge.
 */
export function makeFadeFloor(params: MeshStandardMaterialParameters, near = 8, far = 30) {
  const m = new MeshStandardMaterial({ ...params, transparent: true, depthWrite: false, fog: false });
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uFadeNear = { value: near };
    shader.uniforms.uFadeFar = { value: far };
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vFadeWorld;")
      .replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvFadeWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;",
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        "#include <common>\nvarying vec3 vFadeWorld;\nuniform float uFadeNear;\nuniform float uFadeFar;",
      )
      .replace(
        "#include <dithering_fragment>",
        "#include <dithering_fragment>\ngl_FragColor.a *= 1.0 - smoothstep(uFadeNear, uFadeFar, distance(vFadeWorld.xz, cameraPosition.xz));",
      );
  };
  return m;
}
