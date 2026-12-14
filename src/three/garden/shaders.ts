/** Colours here are display (sRGB) values, so the sand is exactly the page colour around it. */
const COMMON = /* glsl */ `
uniform float uTime, uRot, uGrow, uNight, uLamps, uAz, uEl, uActive, uFocus, uWalk;
uniform vec3 uSun, uSky, uTone;
uniform sampler2D tCrowns, tLight, tSide, tGround;
const float PI = 3.14159265;
vec2 rot(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }
float hash(float n) { return fract(sin(n * 91.345) * 47453.5453); }
/* paths run between the rings of trees; their lamps stand at even steps */
float pathR(float k) { return 1.9 + 1.7 * k; }
float lampGlow(vec2 w, float soft) {
  vec2 q = rot(w, -uRot);
  float r = length(q), g = 0.0;
  float k0 = clamp(floor((r - 1.9) / 1.7), 0.0, 4.0);
  for (int i = 0; i < 2; i++) {
    float k = k0 + float(i), R = pathR(k), n = 10.0 + 8.0 * k;
    float cell = floor(atan(q.y, q.x) / 6.2831853 * n + 0.5), a = cell / n * 6.2831853;
    float id = mod(cell + n, n) + k * 60.0;
    float lit = smoothstep(0.0, 0.08, uLamps * 1.1 - (k * 0.16 + hash(id) * 0.14));
    vec2 d = q - R * vec2(cos(a), sin(a));
    float fl = 0.86 + 0.14 * sin(uTime * (5.0 + 4.0 * hash(id + 3.0)) + id * 7.0);
    g += lit * fl * exp(-dot(d, d) * soft);
  }
  return g;
}
`;

const GROUND = /* glsl */ `
vec3 ground(vec2 w) {
  vec2 q = rot(w, -uRot);
  float r = length(q);
  vec3 s = texture2D(tGround, q * 0.085).rgb - 0.5;
  vec3 f = texture2D(tGround, rot(q, 1.1) * 0.31).rgb - 0.5;
  float inside = 1.0 - smoothstep(10.2, 11.6, r + s.g * 1.6);
  /* sand: fades to the plain page colour away from the garden */
  vec3 c = uTone * (1.0 + (s.r * 0.10 + f.r * 0.09) * mix(0.55, 1.0, inside));
  /* undergrowth under the trees, worn away on the paths */
  float k = (r - 1.9) / 1.7, onPath = abs(fract(k + 0.5) - 0.5) * 1.7;
  if (r > 10.5) onPath = r - 10.4;
  float path = 1.0 - smoothstep(0.1, 0.34, onPath + f.g * 0.22);
  if (r < 1.5) path = 0.0;
  float green = inside * (1.0 - path) * smoothstep(-0.28, 0.2, s.g + f.g * 0.8 + 0.12) * uGrow;
  c = mix(c, uTone * vec3(0.66, 0.70, 0.46) * (1.0 + f.b * 0.5), green * 0.72);
  c = mix(c, uTone * vec3(1.035, 1.015, 0.985) * (1.0 + f.r * 0.07), path * inside * 0.8);
  /* kumkum footprints: the walk round the trees */
  if (uWalk > 0.0 && r > 1.4 && r < 11.0) {
    float kk = clamp(floor(k + 0.5), 0.0, 5.0), R = pathR(kk), n = floor(R * 6.2831853 / 0.3);
    float turn = fract(atan(q.y, q.x) / 6.2831853 + 1.0), cell = floor(turn * n);
    float a = (cell + 0.5) / n * 6.2831853;
    vec2 e = vec2(cos(a), sin(a)), d = q - e * (R + (mod(cell, 2.0) - 0.5) * 0.13);
    vec2 l = vec2(dot(d, vec2(-e.y, e.x)), dot(d, e));
    float foot = min(length(l * vec2(1.0, 1.7)) - 0.062, length((l - vec2(0.062, 0.0)) * vec2(1.0, 1.15)) - 0.04);
    float shown = step(turn, clamp(uWalk * 1.5 - kk * 0.1, 0.0, 1.0));
    c = mix(c, vec3(0.66, 0.16, 0.10), shown * (1.0 - smoothstep(-0.012, 0.014, foot)) * 0.85);
  }
  if (uNight > 0.5) {
    float l = dot(c, vec3(0.333));
    vec3 n = vec3(0.043, 0.055, 0.133) * (0.55 + 0.6 * l) ;
    n = mix(vec3(0.043, 0.055, 0.133), n, inside);
    c = n + c * vec3(0.95, 0.55, 0.22) * (lampGlow(w, 4.0) * 0.42);
    c += vec3(1.0, 0.62, 0.24) * lampGlow(w, 46.0) * 0.55 + vec3(1.0, 0.9, 0.6) * lampGlow(w, 420.0);
  }
  return c;
}
`;

const PLACE = /* glsl */ `
attribute vec4 a, b;
varying vec2 vUv; varying vec4 vB; varying vec2 vW;
vec2 cellUv(vec2 uv, float c) { return (vec2(mod(c, 3.0), 1.0 - floor(c / 3.0)) + uv) / vec2(3.0, 2.0); }
/* trees spring up ring after ring, outwards from the middle */
float grown() {
  float at = (b.y + 1.0) * 0.11 + b.z * 0.14, x = clamp((uGrow - at) / 0.26, 0.0, 1.0), y = x - 1.0;
  return x <= 0.0 ? 0.0 : 1.0 + 2.3 * y * y * y + 1.3 * y * y;
}
`;

export const GROUND_VERT = /* glsl */ `
varying vec2 vW;
void main() { vec4 w = vec4(position.x * 160.0, 0.0, -position.y * 160.0, 1.0); vW = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }
`;
export const GROUND_FRAG = `precision highp float;\nvarying vec2 vW;\n${COMMON}${GROUND}\nvoid main() { gl_FragColor = vec4(ground(vW), 1.0); }`;

/** A shadow: the tree's side view laid on the ground, away from the sun, as long as the sun is low. */
export const SHADOW_VERT = /* glsl */ `${COMMON}${PLACE}
void main() {
  float g = grown();
  vec2 c = rot(a.xy, uRot), away = vec2(cos(uAz), sin(uAz)), across = vec2(-away.y, away.x);
  float len = b.w * g / tan(uEl) + a.z * 0.36 * g, w = a.z * 1.02 * g;
  vec2 p = c + away * (position.y + 0.5) * len + across * position.x * w;
  vUv = cellUv(uv, b.x); vB = b; vW = p;
  gl_Position = projectionMatrix * viewMatrix * vec4(p.x, 0.0, p.y, 1.0);
}`;
export const SHADOW_FRAG = `precision highp float;\nvarying vec2 vUv; varying vec4 vB; varying vec2 vW;\n${COMMON}${GROUND}
void main() {
  float s = texture2D(tSide, vUv).r * mix(0.95, 0.35, uNight);
  if (s < 0.01) discard;
  gl_FragColor = vec4(ground(vW) * mix(vec3(1.0), vec3(0.36, 0.38, 0.47), s), 1.0);
}`;

export const CROWN_VERT = /* glsl */ `${COMMON}${PLACE}
varying float vA;
void main() {
  float g = grown(), on = uFocus * (1.0 - smoothstep(0.35, 0.65, abs(b.y - uActive)));
  float sway = 0.035 * sin(uTime * (0.7 + b.z * 0.5) + a.x + a.y * 1.7);
  vA = a.w + uRot + sway;
  vec2 c = rot(a.xy, uRot) + 0.012 * vec2(sin(uTime * 0.9 + a.x), cos(uTime * 0.8 + a.y));
  vec2 p = c + rot(position.xy * vec2(1.0, -1.0), vA) * a.z * g * (1.0 + 0.1 * on);
  vUv = cellUv(uv, b.x); vB = b; vW = p;
  gl_Position = projectionMatrix * viewMatrix * vec4(p.x, b.w * g * 0.8, p.y, 1.0);
}`;
export const CROWN_FRAG = `precision highp float;\nvarying vec2 vUv; varying vec4 vB; varying vec2 vW; varying float vA;\n${COMMON}
void main() {
  vec4 t = texture2D(tCrowns, vUv);
  float al = smoothstep(0.12, 0.62, t.a);
  if (al < 0.01) discard;
  vec3 sky = pow(t.rgb, vec3(2.2));
  /* four renders of each crown, lit from its own four sides: blend them for where the sun stands now */
  vec3 l3 = texture2D(tLight, vUv).rgb; float l4 = texture2D(tSide, vUv).g;
  vec4 l = vec4(l3 * l3, l4 * l4) * 4.0;
  float s = uAz + PI - vA; /* bearing of the sun in the crown's own frame (z runs down the picture) */
  vec2 d = vec2(cos(s), -sin(s));
  vec4 w = vec4(max(d.x, 0.0), max(d.y, 0.0), max(-d.x, 0.0), max(-d.y, 0.0)); w *= w;
  float high = smoothstep(0.7, 1.3, uEl) * 0.6;
  float sun = mix(dot(l, w), dot(l, vec4(0.25)), high);
  /* each kind keeps its own leaf colour, each tree a little of its own */
  vec3 tint = vB.y < -0.5 ? vec3(0.95, 1.1, 0.8) : vB.y < 0.5 ? vec3(0.98, 1.12, 0.78) : vB.y < 1.5 ? vec3(0.78, 1.04, 0.62) : vB.y < 2.5 ? vec3(1.02, 1.2, 0.66) : vB.y < 3.5 ? vec3(1.12, 1.16, 0.5) : vec3(0.86, 1.0, 0.5);
  tint *= mix(vec3(0.74, 0.84, 0.84), vec3(1.26, 1.16, 0.92), vB.z);
  vec3 chroma = sky / max(dot(sky, vec3(0.3, 0.59, 0.11)), 0.02);
  vec3 c = sky * uSky * 0.8 + chroma * sun * uSun * 0.24;
  c *= tint;
  float on = 1.0 - smoothstep(0.35, 0.65, abs(vB.y - uActive));
  float grey = dot(c, vec3(0.3, 0.59, 0.11));
  c = mix(c, mix(mix(vec3(grey), c, 0.55) * 0.8, c * 1.45, on), uFocus);
  if (uNight > 0.5) {
    float lamp = lampGlow(vW, 5.5);
    c = sky * vec3(0.05, 0.08, 0.2) + chroma * sun * vec3(0.012, 0.018, 0.04) + sky * tint * vec3(3.4, 1.75, 0.5) * lamp;
  }
  c = c / (1.0 + 0.12 * c);
  gl_FragColor = vec4(pow(max(c, 0.0), vec3(0.4545)) * al, al);
}`;
