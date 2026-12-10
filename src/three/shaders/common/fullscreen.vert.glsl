// Clip-space quad: a 2x2 plane covers the screen regardless of camera.
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
