// One photographed-looking tree per quad, always turned to the camera.
attribute vec4 aTree;  // x, z, height, atlas cell
attribute vec3 aLook;  // growth start, brightness, mirrored
uniform float uGrow;
uniform float uTime;
varying vec2 vUv;
varying float vTone;
varying float vDist;
void main() {
  float g = clamp((uGrow - aLook.x) / 0.16, 0.0, 1.0);
  g = 1.0 - pow(1.0 - g, 3.0);
  vec3 base = vec3(aTree.x, 0.0, aTree.y);
  vec3 toCam = cameraPosition - base;
  vec3 right = normalize(vec3(toCam.z, 0.0, -toCam.x));
  vec3 up = normalize(mix(vec3(0.0, 1.0, 0.0), cross(normalize(toCam), right), 0.35));
  float sway = sin(uTime * 0.6 + aTree.x * 0.7 + aTree.y) * 0.012 * uv.y;
  vec3 p = base + right * ((position.x + sway) * aTree.z * mix(0.5, 1.0, g) * step(0.001, g)) + up * (uv.y * aTree.z * g);
  p.y -= 0.02 * aTree.z;
  float cell = aTree.w;
  vec2 u = vec2(mix(uv.x, 1.0 - uv.x, aLook.z), uv.y) * 0.976 + 0.012;
  vUv = (u + vec2(mod(cell, 2.0), 1.0 - floor(cell / 2.0))) * 0.5;
  vTone = aLook.y;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  vDist = -mv.z;
  gl_Position = projectionMatrix * mv;
}
