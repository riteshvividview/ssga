// Soft radial halo (additive billboard) for chakra points, Om aura, lamp glow.
uniform vec3 uColor;
uniform float uIntensity;
varying vec2 vUv;

void main() {
  float d = length(vUv - 0.5) * 2.0;
  float a = exp(-d * d * 4.0) + exp(-d * 9.0) * 0.6;
  a *= smoothstep(1.0, 0.7, d);
  gl_FragColor = vec4(uColor * a * uIntensity, a * uIntensity);
  #include <colorspace_fragment>
}
