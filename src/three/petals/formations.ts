import { seeded } from "@/three/models/foliage";

/**
 * Every shape the petals of the Uttaradhikari page can take. A formation is laid out once,
 * relative to a DOM element (its anchor), so it sits exactly on the page content and scrolls
 * with it. Positions: anchor centre + a * half size of the anchor + o * unit (px).
 */
export type Formation = {
  /** x, y in half sizes of the anchor; ox, oy in units; z in px (draw order) */
  a: Float32Array;
  o: Float32Array;
  z: Float32Array;
  /** orientation quaternions */
  q: Float32Array;
  /** petal length in units (0 hides it) */
  s: Float32Array;
  /** brightness, standing in for the shade petals cast on each other */
  shade: Float32Array;
  /** how the petals live in this shape */
  move?: "pour" | "bloom" | "mandala";
  /** 1 for petals that take part in `move`, 0 for those that lie still */
  free: Float32Array;
  /** no petals: the previous shape dissolves where it is, the next one grows in its own place */
  hide?: boolean;
  /** true: the anchor is the screen itself */
  screen?: boolean;
  /** petals turn earth brown (the sunflower's disc) */
  brown?: Float32Array;
};

/** 0 rose, 1 marigold orange, 2 marigold yellow, 3 jasmine white (cells of petals.webp) */
export type Kind = 0 | 1 | 2 | 3;
const SHARE = [0.25, 0.36, 0.25, 0.14];
const TAU = Math.PI * 2;
const GOLDEN = 2.399963;

export function kindsOf(n: number): Uint8Array {
  const rnd = seeded(31);
  return Uint8Array.from({ length: n }, () => {
    const r = rnd();
    return r < SHARE[0]! ? 0 : r < SHARE[0]! + SHARE[1]! ? 1 : r < SHARE[0]! + SHARE[1]! + SHARE[2]! ? 2 : 3;
  });
}

export type FormationName = "none" | "carpet" | "arch" | "bloom" | "swag" | "pour" | "mandala" | "sunflower" | "heap";

export function buildFormations(n: number, kind: Uint8Array, tall: boolean): Record<FormationName, Formation> {
  const byKind: number[][] = [[], [], [], []];
  kind.forEach((k, i) => byKind[k]!.push(i));

  const blank = (): Formation => ({
    a: new Float32Array(n * 2),
    o: new Float32Array(n * 2),
    z: new Float32Array(n),
    q: new Float32Array(n * 4),
    s: new Float32Array(n),
    shade: new Float32Array(n).fill(1),
    free: new Float32Array(n),
  });

  /** Aim petal i: its length along d, its face toward f (screen axes: y points down). */
  const aim = (f: Formation, i: number, dx: number, dy: number, dz: number, fx: number, fy: number, fz: number) => {
    dy = -dy;
    fy = -fy;
    const l = Math.hypot(dx, dy, dz) || 1;
    const [yx, yy, yz] = [dx / l, dy / l, dz / l];
    let [xx, xy, xz] = [yy * fz - yz * fy, yz * fx - yx * fz, yx * fy - yy * fx];
    const k = Math.hypot(xx, xy, xz) || 1;
    [xx, xy, xz] = [xx / k, xy / k, xz / k];
    const [zx, zy, zz] = [xy * yz - xz * yy, xz * yx - xx * yz, xx * yy - xy * yx];
    // rotation matrix (columns x, y, z) to quaternion
    const t = xx + yy + zz;
    let q: [number, number, number, number];
    if (t > 0) {
      const s = 0.5 / Math.sqrt(t + 1);
      q = [(yz - zy) * s, (zx - xz) * s, (xy - yx) * s, 0.25 / s];
    } else if (xx > yy && xx > zz) {
      const s = 2 * Math.sqrt(1 + xx - yy - zz);
      q = [0.25 * s, (yx + xy) / s, (zx + xz) / s, (yz - zy) / s];
    } else if (yy > zz) {
      const s = 2 * Math.sqrt(1 + yy - xx - zz);
      q = [(yx + xy) / s, 0.25 * s, (zy + yz) / s, (zx - xz) / s];
    } else {
      const s = 2 * Math.sqrt(1 + zz - xx - yy);
      q = [(zx + xz) / s, (zy + yz) / s, 0.25 * s, (xy - yx) / s];
    }
    f.q.set(q, i * 4);
  };
  const tumble = (f: Formation, i: number, rnd: () => number) => {
    const a = rnd() * TAU;
    const b = (rnd() - 0.5) * 1.5;
    aim(f, i, Math.cos(a), Math.sin(a), b, (rnd() - 0.5) * 1.4, (rnd() - 0.5) * 1.4, 1);
  };

  type Bead = { ax: number; ay: number; ox: number; oy: number; r: number; kind: Kind };
  /** Threads marigold heads (balls of petals) on given spots; returns the petals left over. */
  const thread = (f: Formation, beads: Bead[], share: number, rnd: () => number) => {
    const left: number[] = [];
    byKind.forEach((list, k) => {
      const mine = beads.filter((b) => b.kind === k);
      const use = mine.length ? Math.min(Math.floor(list.length * share), mine.length * 46) : 0;
      const per = mine.length ? use / mine.length : 0;
      list.forEach((i, j) => {
        if (j >= use) return void left.push(i);
        const b = mine[Math.min(mine.length - 1, Math.floor(j / per))]!;
        const m = j - Math.floor(Math.floor(j / per) * per);
        // a dome of petals, the outer ones lying flat, the inner ones standing up
        const t = Math.sqrt((m + 0.5) / per);
        const a = m * GOLDEN + b.ox;
        const out = (t * 0.84 - 0.24) * b.r;
        f.a.set([b.ax, b.ay], i * 2);
        f.o.set([b.ox + Math.cos(a) * out, b.oy + Math.sin(a) * out], i * 2);
        f.z[i] = (1 - t) * 22 + rnd() * 2;
        const rise = 0.75 - t * 0.6;
        aim(f, i, Math.cos(a), Math.sin(a), rise, -Math.cos(a) * rise * 0.8, -Math.sin(a) * rise * 0.8, 1);
        f.s[i] = b.r * (0.82 + rnd() * 0.2) * (k === 0 ? 0.8 : 1);
        f.shade[i] = 0.84 + 0.2 * t + (rnd() - 0.5) * 0.22;
      });
    });
    return left;
  };
  const PATTERN: Kind[] = [1, 1, 2, 2, 1, 1, 0, 3, 0];

  // ─── the flower carpet that fills the screen when the page opens
  const carpet = blank();
  {
    const rnd = seeded(5);
    carpet.screen = true;
    for (let i = 0; i < n; i++) {
      // low-discrepancy scatter: even cover without rows
      carpet.a.set([((0.5 + i * 0.7548777) % 1) * 2.16 - 1.08, ((0.5 + i * 0.5698403) % 1) * 2.16 - 1.08], i * 2);
      carpet.z[i] = rnd() * 60;
      tumble(carpet, i, rnd);
      carpet.s[i] = -1; // sized from the screen (see PetalScene)
      carpet.shade[i] = 0.62 + (carpet.z[i]! / 60) * 0.42;
    }
  }

  // ─── a garland around her portrait and flower strings on both sides
  const arch = blank();
  {
    const rnd = seeded(8);
    const beads: Bead[] = [];
    const R = 0.78; // the portrait's width over its height: its top is a half circle
    const side = 2 - R; // straight part, in half heights
    const arc = Math.PI * R;
    const total = side * 2 + arc;
    const count = tall ? 34 : 46;
    for (let b = 0; b <= count; b++) {
      let d = (b / count) * total;
      let ax: number, ay: number;
      if (d < side) [ax, ay] = [-1, 1 - d];
      else if (d < side + arc) {
        d = Math.PI - ((d - side) / arc) * Math.PI;
        [ax, ay] = [Math.cos(d), -1 + R - Math.sin(d) * R];
      } else [ax, ay] = [1, -1 + R + (d - side - arc)];
      beads.push({ ax, ay, ox: 0, oy: 0, r: 21, kind: PATTERN[b % PATTERN.length]! });
    }
    const strings = tall ? [-1.42, 1.42] : [-3.6, -3.0, -2.4, -1.8, 1.8, 2.4, 3.0, 3.6];
    strings.forEach((x, s) => {
      const outer = Math.abs(x) / 3.6;
      const len = tall ? 6 : Math.round(4 + outer * 7 + (s % 2) * 1.5);
      for (let b = 0; b < len; b++) beads.push({ ax: x, ay: -1.08, ox: 0, oy: b * 35, r: 18, kind: b === len - 1 ? 0 : PATTERN[(b + s * 2) % PATTERN.length]! });
    });
    thread(arch, beads, 0.94, rnd).forEach((i) => {
      // the rest lie as fallen petals under the portrait
      const g = (rnd() + rnd() + rnd()) / 1.5 - 1;
      arch.a.set([g * 1.6, 1], i * 2);
      arch.o.set([0, 6 + rnd() * 20], i * 2);
      arch.z[i] = 30 + rnd() * 20;
      tumble(arch, i, rnd);
      arch.s[i] = 18 + rnd() * 10;
      arch.shade[i] = 0.8 + rnd() * 0.25;
    });
  }

  // ─── the one flower the gardener chooses: a full marigold; everything else falls away
  const bloom = blank();
  {
    const rnd = seeded(21);
    bloom.move = "bloom";
    const list = byKind[1]!;
    const m = Math.min(list.length, 190);
    list.slice(0, m).forEach((i, j) => {
      const t = Math.sqrt((j + 0.5) / m); // 0 heart .. 1 rim
      const a = j * GOLDEN;
      const base = -0.18 + t * 0.64;
      const rise = 0.9 * (1 - t) ** 1.1 + 0.08 + (rnd() - 0.5) * 0.5;
      bloom.a.set([Math.cos(a) * base, Math.sin(a) * base], i * 2);
      bloom.z[i] = 150 * (1 - t) + rnd() * 3;
      const roll = (rnd() - 0.5) * 1.1;
      bloom.free[i] = 1;
      aim(bloom, i, Math.cos(a + roll * 0.4), Math.sin(a + roll * 0.4), rise, -Math.cos(a + roll) * (rise + 0.25), -Math.sin(a + roll) * (rise + 0.25), 1);
      bloom.s[i] = -(0.34 + t * 0.2) * (0.88 + rnd() * 0.22); // negative: in half sizes of the anchor
      bloom.shade[i] = 0.92 + 0.14 * t + (rnd() - 0.5) * 0.3;
    });
    const chosen = new Set(list.slice(0, m));
    for (let i = 0; i < n; i++) {
      if (chosen.has(i)) continue;
      bloom.a.set([rnd() * 7 - 3.5, 6 + rnd() * 2], i * 2);
      bloom.z[i] = -200;
      tumble(bloom, i, rnd);
      bloom.s[i] = 16 + rnd() * 14;
      bloom.shade[i] = 0.7;
    }
  }

  // ─── the festoon over the procession: swags between hooks, with a tassel at each hook
  const swag = blank();
  {
    const rnd = seeded(34);
    const beads: Bead[] = [];
    const hooks = 13;
    const per = tall ? 9 : 11;
    for (let h = 0; h < hooks; h++) {
      const x0 = (h / hooks) * 2 - 1;
      for (let b = 0; b < per; b++) {
        const u = b / per;
        const dip = 4 * u * (1 - u);
        beads.push({ ax: x0 + (u * 2) / hooks, ay: -1 + dip * 1.5, ox: 0, oy: 0, r: tall ? 27 : 20, kind: PATTERN[(b + h) % PATTERN.length]! });
      }
      for (let b = 1; b < 5; b++) beads.push({ ax: x0, ay: -1, ox: 0, oy: b * 33, r: 15, kind: b === 4 ? 0 : b % 2 ? 2 : 1 });
    }
    thread(swag, beads, 1, rnd);
  }

  // ─── the outpouring: petals fall on both sides of the photograph and rest along its foot.
  // The photograph itself stays clear (client request): nothing falls in front of it.
  const pour = blank();
  {
    const rnd = seeded(55);
    pour.move = "pour";
    for (let i = 0; i < n; i++) {
      const side = rnd() < 0.5 ? -1 : 1;
      const role = rnd();
      tumble(pour, i, rnd);
      pour.shade[i] = 0.72 + rnd() * 0.35;
      if (role < 0.06) {
        pour.free[i] = 1;
        pour.a.set([side * (1.22 + rnd() ** 1.4 * 0.55), rnd()], i * 2);
        pour.z[i] = rnd() * 260 - 130;
        pour.s[i] = 13 + rnd() ** 2 * 18;
      } else if (role < 0.2) {
        const x = rnd() + rnd() - 1;
        pour.a.set([x * 1.35, 1], i * 2);
        pour.o.set([0, 16 + rnd() * 12 * (1 - Math.abs(x))], i * 2);
        pour.z[i] = 140 + rnd() * 60;
        pour.s[i] = 13 + rnd() * 9;
      } else pour.a.set([side * 1.5, rnd() * 2 - 1], i * 2); // size 0: not seen here
    }
  }

  // ─── a flower mandala (muggu in petals) that breathes
  const mandala = blank();
  {
    const rnd = seeded(89);
    mandala.move = "mandala";
    const rings: { k: Kind; r: number; count: number; len: number; waves?: number }[] = [
      { k: 2, r: 0.0, count: 16, len: 0.13 },
      { k: 1, r: 0.1, count: 24, len: 0.12 },
      { k: 3, r: 0.2, count: 32, len: 0.12 },
      { k: 0, r: 0.29, count: 40, len: 0.14 },
      { k: 2, r: 0.4, count: 52, len: 0.1, waves: 8 },
      { k: 1, r: 0.5, count: 64, len: 0.12, waves: 8 },
      { k: 3, r: 0.6, count: 72, len: 0.11, waves: 8 },
      { k: 0, r: 0.7, count: 84, len: 0.14, waves: 16 },
      { k: 1, r: 0.82, count: 100, len: 0.11, waves: 16 },
      { k: 2, r: 0.91, count: 112, len: 0.09, waves: 16 },
    ];
    byKind.forEach((list, k) => {
      const mine = rings.filter((r) => r.k === k);
      const want = mine.reduce((s, r) => s + r.count, 0);
      let j = 0;
      const times = Math.max(1, Math.min(2, Math.floor(list.length / want)));
      mine.forEach((ring) => {
        const count = Math.min(ring.count * times, Math.floor((list.length * ring.count) / want));
        for (let m = 0; m < count; m++, j++) {
          const i = list[j]!;
          const a = (m / count) * TAU + (m % 2 ? 0 : 0);
          const r = ring.r + (ring.waves ? 0.028 * Math.cos(a * ring.waves) : 0) + (m % times) * 0.022;
          mandala.a.set([Math.cos(a) * r, Math.sin(a) * r], i * 2);
          mandala.z[i] = (1 - ring.r) * 60 + (m % 2) * 2;
          aim(mandala, i, Math.cos(a), Math.sin(a), 0.22 + rnd() * 0.1, (rnd() - 0.5) * 0.3, (rnd() - 0.5) * 0.3, 1);
          mandala.s[i] = -ring.len * (0.95 + rnd() * 0.14);
          mandala.shade[i] = 0.86 + rnd() * 0.16;
        }
      });
      for (; j < list.length; j++) {
        // a loose outer ring of fallen petals
        const i = list[j]!;
        const a = rnd() * TAU;
        const r = 1.06 + rnd() ** 2 * 0.5;
        mandala.a.set([Math.cos(a) * r, Math.sin(a) * r], i * 2);
        tumble(mandala, i, rnd);
        mandala.s[i] = rnd() < 0.35 ? 10 + rnd() * 9 : 0;
        mandala.shade[i] = 0.85 + rnd() * 0.15;
      }
    });
  }

  // ─── the sunflower of the Vedic school
  const sunflower = blank();
  {
    const rnd = seeded(144);
    sunflower.brown = new Float32Array(n);
    const rays = byKind[2]!;
    const m = 72;
    rays.forEach((i, j) => {
      if (j >= m) return;
      const layer = j % 3;
      const a = ((Math.floor(j / 3) + layer / 3) / 24) * TAU + (rnd() - 0.5) * 0.09;
      const base = 0.34 - layer * 0.01;
      sunflower.a.set([Math.cos(a) * base, Math.sin(a) * base], i * 2);
      sunflower.z[i] = 10 + layer * 12 + rnd() * 6;
      aim(sunflower, i, Math.cos(a), Math.sin(a), 0.1 + layer * 0.12 + (rnd() - 0.5) * 0.2, (rnd() - 0.5) * 0.5, (rnd() - 0.5) * 0.5, 1);
      sunflower.s[i] = -(0.66 - layer * 0.07) * (0.92 + rnd() * 0.14);
      sunflower.shade[i] = 0.74 + layer * 0.12 + rnd() * 0.1;
    });
    const disc = byKind[1]!;
    const d = Math.min(disc.length, 900);
    disc.forEach((i, j) => {
      if (j >= d) return;
      const t = Math.sqrt((j + 0.5) / d);
      const a = j * GOLDEN;
      sunflower.a.set([Math.cos(a) * (t * 0.43 - 0.03), Math.sin(a) * (t * 0.43 - 0.03)], i * 2);
      sunflower.z[i] = 70 + Math.sin(t * 2.6) * 30 + rnd() * 2;
      aim(sunflower, i, Math.cos(a), Math.sin(a), 0.9 - t * 0.5, -Math.cos(a) * 0.6, -Math.sin(a) * 0.6, 1);
      sunflower.s[i] = -(0.075 + t * 0.05);
      sunflower.shade[i] = 0.55 + t * 0.5;
      sunflower.brown![i] = 1 - 0.75 * Math.max(0, (t - 0.72) / 0.28);
    });
    const used = new Set([...rays.slice(0, m), ...disc.slice(0, d)]);
    for (let i = 0; i < n; i++) {
      if (used.has(i)) continue;
      const a = rnd() * TAU;
      sunflower.a.set([Math.cos(a) * (1.4 + rnd()), Math.sin(a) * (1.4 + rnd())], i * 2);
      tumble(sunflower, i, rnd);
      sunflower.s[i] = 0;
    }
  }

  // ─── petals resting on the threshold at the end of the page
  const heap = blank();
  {
    const rnd = seeded(233);
    for (let i = 0; i < n; i++) {
      const x = rnd() * 2.1 - 1.05;
      const top = 14 + 46 * Math.abs(x) ** 2.2 + 10 * Math.sin(x * 9);
      const h = rnd() ** 1.4;
      heap.a.set([x, 1], i * 2);
      heap.o.set([0, 8 - h * top], i * 2);
      heap.z[i] = (1 - h) * 80;
      tumble(heap, i, rnd);
      heap.s[i] = 15 + rnd() * 14;
      heap.shade[i] = 0.6 + h * 0.25 + rnd() * 0.15;
    }
  }

  // ─── a clear page: photographs of people are never covered (client request)
  const none = blank();
  none.hide = true;

  return { none, carpet, arch, bloom, swag, pour, mandala, sunflower, heap };
}
