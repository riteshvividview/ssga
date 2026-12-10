// Diya flame: a teardrop shape with noise flicker, a hot core and a soft halo. Additive.
uniform float uTime;
uniform float uSeed;
uniform float uIntensity;
varying vec2 vUv;

void main() {
  vec2 uv = vUv;
  float y = uv.y;
  float flick = snoise(vec3(y * 3.0 - uTime * 3.0, uSeed, uTime * 0.7)) * 0.08 * y;
  float x = (uv.x - 0.5 - flick) * 2.0;

  // Teardrop: wide at the bottom, pointed at the top.
  float width = 0.42 * pow(1.0 - y, 0.75) * smoothstep(0.0, 0.18, y);
  float body = smoothstep(width, width * 0.25, abs(x));
  float core = smoothstep(width * 0.55, 0.0, abs(x)) * smoothstep(0.55, 0.05, y);

  vec3 col = vec3(1.0, 0.55, 0.15) * body + vec3(1.0, 0.92, 0.7) * core * 1.4;
  float halo = exp(-length(vec2(x * 0.6, (y - 0.25) * 1.6)) * 3.2) * 0.35;
  col += vec3(1.0, 0.6, 0.25) * halo;

  float a = clamp(body + halo, 0.0, 1.0) * uIntensity;
  gl_FragColor = vec4(col * uIntensity, a);
  #include <colorspace_fragment>
}
