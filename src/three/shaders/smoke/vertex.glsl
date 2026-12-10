// Interactive incense smoke. Each particle's life is analytic; curling comes from noise,
// and the visitor's pointer (uPointer, world space) parts and drags the plume.
uniform float uTime;
uniform float uPixelRatio;
uniform vec3 uEmitter;
uniform vec3 uPointer;
uniform vec3 uPointerVel;
uniform float uStir;
uniform float uHeight;
uniform float uSize;
attribute float aSeed;
varying float vAlpha;
varying float vLife;
varying float vSeed;

void main() {
  float life = fract(uTime * 0.11 + aSeed);
  float rise = life * uHeight;

  // Thin ribbon near the stick that blooms and curls as it climbs.
  float spread = 0.015 + life * life * 0.55;
  vec3 curl = vec3(
    snoise(vec3(aSeed * 7.0, rise * 1.6 - uTime * 0.25, 0.0)),
    0.0,
    snoise(vec3(aSeed * 7.0 + 40.0, rise * 1.6 - uTime * 0.25, 3.0))
  );
  float sway = snoise(vec3(rise * 0.7, uTime * 0.15, 9.0)) * life * 0.35;
  vec3 p = uEmitter + vec3(sway, rise, 0.0) + curl * spread;

  // Pointer interaction: radial parting + drag along the pointer's motion.
  vec3 d = p - uPointer;
  float f = exp(-dot(d, d) / 0.05);
  p += normalize(d + vec3(1e-4)) * f * uStir * 0.28;
  p += uPointerVel * f * 0.9;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * uPixelRatio * (0.25 + life * 2.2) / max(-mv.z, 0.1);

  vAlpha = smoothstep(0.0, 0.06, life) * pow(1.0 - life, 1.6);
  vLife = life;
  vSeed = aSeed;
}
