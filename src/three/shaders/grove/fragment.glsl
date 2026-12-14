varying vec2 vUv;
varying float vTone;
varying float vDist;
uniform sampler2D uMap;
uniform vec3 uHaze;
uniform vec2 uHazeRange;
void main() {
  vec4 t = texture2D(uMap, vUv);
  // keep coverage when far away (mip-mapped alpha shrinks)
  float a = (t.a - 0.42) / max(fwidth(t.a), 0.0001) + 0.5;
  if (a < 0.12) discard;
  vec3 col = t.rgb * vTone * vec3(1.06, 1.0, 0.9);
  col = mix(col, uHaze, smoothstep(uHazeRange.x, uHazeRange.y, vDist) * 0.92);
  gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
}
