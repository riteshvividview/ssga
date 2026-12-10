uniform vec3 uColor;
uniform float uTime;
varying float vAlpha;
varying float vLife;
varying float vSeed;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  // Wispy, non-circular puff: noise erodes the disc.
  float n = snoise(vec3(c * 3.0, vSeed * 10.0 + uTime * 0.2)) * 0.5 + 0.5;
  float d = length(c) + n * 0.25;
  float a = smoothstep(0.5, 0.05, d);
  vec3 col = mix(uColor * 1.15, uColor * 0.8, vLife);
  gl_FragColor = vec4(col, a * vAlpha * 0.16);
  #include <colorspace_fragment>
}
