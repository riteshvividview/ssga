import { BufferAttribute, BufferGeometry } from "three";

/** Small deterministic random generator, so every visit grows the same tree. */
export function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * One leaf, 8 triangles: pointed oval, folded along the midrib and drooping to the tip.
 * Grows along +Y from its stalk at the origin. uv.x runs across, uv.y stalk → tip.
 */
export function leafGeometry(width = 0.42, fold = 0.16, droop = 0.22) {
  const rows = [
    [0, 0.05],
    [0.28, 0.9],
    [0.6, 0.82],
    [0.85, 0.36],
    [1, 0],
  ] as const;
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  rows.forEach(([y, w]) => {
    const z = -droop * y * y;
    const half = (width / 2) * w;
    pos.push(-half, y, z + fold * w * 0.5, 0, y, z, half, y, z + fold * w * 0.5);
    uv.push(0.5 - w / 2, y, 0.5, y, 0.5 + w / 2, y);
  });
  for (let r = 0; r < rows.length - 1; r++) {
    const a = r * 3;
    idx.push(a, a + 1, a + 4, a, a + 4, a + 3, a + 1, a + 2, a + 5, a + 1, a + 5, a + 4);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute("uv", new BufferAttribute(new Float32Array(uv), 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
