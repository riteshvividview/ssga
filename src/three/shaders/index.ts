/**
 * Shader registry. common/ chunks are prepended in JS (raw-loader → strings).
 *   smoke   interactive incense smoke (Points)
 *   flame   diya flame (billboard)
 *   sacred  meditating-figure light filter with chakra points
 *   glow    additive radial halo
 *   sky       dome with stars, ridges and sun (Our Master)
 *   portrait  portrait lit through moving leaves (Our Master)
 *   grove     500 camera-facing trees (Our Master)
 */
import noise from "./common/noise.glsl";
import uvVertex from "./common/uv.vert.glsl";
import smokeVert from "./smoke/vertex.glsl";
import smokeFrag from "./smoke/fragment.glsl";
import flameFrag from "./flame/fragment.glsl";
import sacredVert from "./sacred/vertex.glsl";
import sacredFrag from "./sacred/fragment.glsl";
import glowFrag from "./glow/fragment.glsl";
import skyVert from "./sky/vertex.glsl";
import skyFrag from "./sky/fragment.glsl";
import portraitVert from "./portrait/vertex.glsl";
import portraitFrag from "./portrait/fragment.glsl";
import groveVert from "./grove/vertex.glsl";
import groveFrag from "./grove/fragment.glsl";

const withNoise = (src: string) => `${noise}\n${src}`;

export const shaders = {
  smoke: { vertex: withNoise(smokeVert), fragment: withNoise(smokeFrag) },
  flame: { vertex: uvVertex, fragment: withNoise(flameFrag) },
  sacred: { vertex: sacredVert, fragment: withNoise(sacredFrag) },
  glow: { vertex: uvVertex, fragment: glowFrag },
  sky: { vertex: skyVert, fragment: withNoise(skyFrag) },
  portrait: { vertex: portraitVert, fragment: withNoise(portraitFrag) },
  grove: { vertex: groveVert, fragment: groveFrag },
} as const;

export { uvVertex };
