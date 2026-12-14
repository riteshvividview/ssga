// Sky dome: three-stop gradient, sun glow, stars with a faint milky way, thin cloud and
// two hazy ridges. All colours are raw sRGB, so the horizon matches scene.fog exactly.
varying vec3 vDir;
uniform vec3 uTop;
uniform vec3 uMid;
uniform vec3 uHorizon;
uniform vec3 uHill;
uniform vec3 uSunColor;
uniform vec3 uSunDir;
uniform float uSun;
uniform float uStars;
uniform float uCloud;
uniform float uHills;
uniform float uTime;

vec3 hash33(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.xxy + p.yxx) * p.zyx);
}

float stars(vec3 d, float scale, float amount) {
  vec3 p = d * scale;
  vec3 cell = floor(p);
  vec3 h = hash33(cell);
  if (h.x > amount) return 0.0;
  vec3 c = cell + 0.3 + 0.4 * hash33(cell + 7.0);
  float size = mix(0.05, 0.15, pow(h.y, 6.0));
  float twinkle = 0.86 + 0.14 * sin(uTime * (0.3 + h.z) + h.y * 40.0);
  return smoothstep(size, 0.0, length(p - c)) * mix(0.35, 1.0, h.y) * twinkle;
}

void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.26, h));
  col = mix(col, uTop, smoothstep(0.16, 0.8, h));

  if (uStars > 0.001) {
    float s = 1.3 * stars(d, 34.0, 0.2) + stars(d, 62.0, 0.26) + 0.9 * stars(d, 110.0, 0.26);
    float band = exp(-pow(dot(d, normalize(vec3(0.55, 0.42, 0.72))) * 4.2, 2.0));
    float dust = band * (0.5 + 0.5 * fbm(d * 4.0)) * (0.65 + 0.35 * snoise(d * 11.0));
    s += band * stars(d, 160.0, 0.3);
    col += uStars * smoothstep(0.02, 0.3, h) * (s * vec3(0.95, 0.96, 1.0) + dust * vec3(0.17, 0.18, 0.25));
  }

  if (uCloud > 0.001 && h > 0.0) {
    vec2 q = d.xz / (h + 0.18);
    float c = smoothstep(0.05, 0.75, fbm(vec3(q * vec2(0.5, 1.5), uTime * 0.008)));
    col = mix(col, mix(uMid, uSunColor, 0.55) * 1.08, c * uCloud * smoothstep(0.02, 0.2, h) * smoothstep(0.9, 0.35, h));
  }

  float s = max(dot(d, normalize(uSunDir)), 0.0);
  // fades out at the horizon, where the fogged ground has to match the sky
  col += uSunColor * uSun * smoothstep(-0.01, 0.16, h) * (0.55 * pow(s, 9.0) + 0.5 * pow(s, 90.0));

  if (uHills > 0.001) {
    vec3 a = vec3(normalize(d.xz + 1e-5), 0.0);
    float far = 0.052 + 0.03 * snoise(a * 1.6) + 0.008 * snoise(a * 9.0);
    float near = 0.02 + 0.02 * snoise(a * 2.6 + 9.0) + 0.007 * snoise(a * 26.0) + 0.004 * snoise(a * 70.0);
    col = mix(col, mix(uHill, uHorizon, 0.72), uHills * smoothstep(far + 0.003, far - 0.003, h));
    col = mix(col, mix(uHill, uHorizon, 0.45), uHills * smoothstep(near + 0.002, near - 0.002, h));
    col = mix(col, uHorizon, uHills * smoothstep(0.012, -0.004, h));
  }
  gl_FragColor = vec4(col + (hash12(gl_FragCoord.xy) - 0.5) / 255.0, 1.0);
}
