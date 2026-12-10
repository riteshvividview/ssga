// "Sacred light" filter for the meditating figure: a dark body with a soft gold fresnel
// aura, fine contour lines, and seven chakra points glowing from within. The figure
// dissolves in from the ground once. No moving bands.
uniform float uTime;
uniform float uBreath;          // 0..1 inhale amount
uniform float uReveal;          // 0..1 dissolve-in from below
uniform float uHeight;          // figure height (world)
uniform vec3 uBase;
uniform vec3 uRim;
uniform vec3 uChakraPos[7];
uniform vec3 uChakraCol[7];
uniform float uChakraLevel;     // 0..7: how many chakras are awake
varying vec3 vNormalW;
varying vec3 vWorld;
varying vec3 vViewDir;

void main() {
  vec3 N = normalize(vNormalW);
  float fres = pow(1.0 - abs(dot(N, vViewDir)), 2.4);

  vec3 col = uBase * (0.4 + 0.3 * max(dot(N, normalize(vec3(0.3, 1.0, 0.6))), 0.0));
  col += uRim * fres * (0.55 + uBreath * 0.45);

  // Contour lines, faint and static.
  float lines = smoothstep(0.94, 1.0, abs(sin(vWorld.y * 90.0)));
  col += uRim * lines * 0.06 * (0.3 + fres);

  for (int i = 0; i < 7; i++) {
    float on = clamp(uChakraLevel - float(i), 0.0, 1.0);
    vec3 d = vWorld - uChakraPos[i];
    float g = exp(-dot(d, d) * 70.0) * (1.0 + 0.25 * sin(uTime * 1.2 + float(i)));
    col += uChakraCol[i] * g * on * (0.7 + uBreath * 0.8);
  }

  float n = snoise(vWorld * 6.0) * 0.06;
  float edge = uReveal * (uHeight + 0.3) - 0.1;
  if (vWorld.y + n > edge) discard;
  col += uRim * smoothstep(edge - 0.05, edge, vWorld.y + n) * 1.5 * (1.0 - step(0.999, uReveal));

  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
