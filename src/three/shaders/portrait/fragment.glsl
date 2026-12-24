// The portrait under a tree: light reaches it through leaves that stir in a slow breeze.
varying vec2 vUv;
uniform sampler2D uMap;
uniform vec2 uView;    // stage size, px
uniform vec2 uFocus;   // where the face sits on the stage (0..1)
uniform float uScale;  // image height / stage height
uniform float uTime;
uniform float uOpen;   // 0 in shade, 1 in dappled light
uniform float uFade;
const vec2 FACE = vec2(0.508, 0.715);
const float ASPECT = 1584.0 / 1110.0;

mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

// pointed oval leaf (two arcs)
float leaf(vec2 p, float w) {
  float y = abs(p.y);
  return abs(p.x) - w * (1.0 - y * y) * (1.0 - 0.35 * p.y);
}

float canopy(vec2 p, float soft, float seed) {
  float shade = 0.0;
  vec2 id = floor(p);
  for (int j = -1; j <= 1; j++)
    for (int i = -1; i <= 1; i++) {
      vec2 c = id + vec2(float(i), float(j));
      float h = hash12(c + seed);
      float g = hash12(c + seed + 31.7);
      vec2 o = vec2(h, g) * 0.7 + 0.15;
      float sway = 0.22 * sin(uTime * (0.35 + 0.25 * g) + h * 6.28);
      vec2 q = rot(h * 6.28 + sway) * (p - c - o) / (0.62 + 0.3 * g);
      shade = max(shade, (1.0 - smoothstep(-soft, soft, leaf(q, 0.42))) * step(abs(q.y), 1.0 + soft));
    }
  return shade;
}

void main() {
  vec2 px = vec2(uView.x / uView.y, 1.0);
  vec2 q = (vUv - uFocus) * px / uScale;
  vec2 uv = q / vec2(ASPECT, 1.0) + FACE;
  vec3 ground = vec3(5.0 / 255.0); // MASTER_TONES.shade
  vec3 img = texture2D(uMap, clamp(uv, 0.001, 0.999)).rgb;
  // the photo fades to a dark gray (26/255) of its own: bring that down to the same black
  const float GRAY = 27.0 / 255.0;
  img = ground + max(img - GRAY, 0.0) / (1.0 - GRAY) * (1.0 - ground);

  vec2 p = rot(0.5) * (q + vec2(0.012 * sin(uTime * 0.23), 0.0));
  float s = canopy(p * 4.2 + 3.0, 0.3, 1.0) * 0.6;
  s = max(s, canopy(p * 6.1 + vec2(uTime * 0.01, 9.0), 0.22, 5.0) * 0.5);
  s = max(s, canopy(p * 2.6 - 4.0, 0.42, 11.0) * 0.45);
  // the face itself stays readable: shadows thin out around it
  float face = smoothstep(0.26, 0.06, length(q * vec2(1.1, 0.9)));
  float light = 1.0 - s * mix(1.0, 0.42, face);
  vec3 lit = img * mix(vec3(0.62, 0.68, 0.72), vec3(1.1, 1.05, 0.95), light);
  vec3 col = mix(ground + (img - ground) * 0.16, max(lit, ground), uOpen);

  vec2 edge = smoothstep(vec2(0.0), vec2(0.06), uv) * smoothstep(vec2(1.0), vec2(0.94), uv);
  // tall (phone) stages: the photo carries on below its bottom edge instead of ending in black
  float tallView = step(uView.x, uView.y);
  col = mix(ground, col, edge.x * mix(edge.y, 1.0, max(step(0.5, uv.y), tallView)));
  gl_FragColor = vec4(col, uFade);
}
