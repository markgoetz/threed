import type { Noise2D } from './Noise2D';
import type { Rng } from './Rng';

const GRADIENTS = new Float64Array([
  1, 0, -1, 0, 0, 1, 0, -1,
  Math.SQRT1_2, Math.SQRT1_2, -Math.SQRT1_2, Math.SQRT1_2,
  Math.SQRT1_2, -Math.SQRT1_2, -Math.SQRT1_2, -Math.SQRT1_2,
]);

const fade = (t: number): number => t * t * t * (t * (t * 6 - 15) + 10);
const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

/** Seeded gradient (Perlin) noise. The same Rng sequence gives the same field. */
export function createNoise2D(rng: Rng): Noise2D {
  const shuffled = Uint8Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const held = shuffled[i] ?? 0;
    shuffled[i] = shuffled[j] ?? 0;
    shuffled[j] = held;
  }
  // Doubled so lattice lookups at index 256 need no wrapping.
  const perm = Uint8Array.from({ length: 512 }, (_, i) => shuffled[i & 255] ?? 0);
  const p = (i: number): number => perm[i] ?? 0;

  const dot = (hash: number, x: number, y: number): number => {
    const g = (hash & 7) * 2;
    return (GRADIENTS[g] ?? 0) * x + (GRADIENTS[g + 1] ?? 0) * y;
  };

  return (x, y) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const X = xi & 255;
    const Y = yi & 255;
    const u = fade(xf);
    const v = fade(yf);
    const aa = p(p(X) + Y);
    const ab = p(p(X) + Y + 1);
    const ba = p(p(X + 1) + Y);
    const bb = p(p(X + 1) + Y + 1);
    const value = lerp(
      lerp(dot(aa, xf, yf), dot(ba, xf - 1, yf), u),
      lerp(dot(ab, xf, yf - 1), dot(bb, xf - 1, yf - 1), u),
      v,
    );
    return Math.max(-1, Math.min(1, value * Math.SQRT2));
  };
}
