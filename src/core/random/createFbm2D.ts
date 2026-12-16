import type { Noise2D } from './Noise2D';

/**
 * Wraps a base `Noise2D` (from `createNoise2D`) and sums several octaves of it, each at a higher
 * frequency (`lacunarity`) and lower amplitude (`persistence`).
 *
 * `createNoise2D` gives one smooth, featureless layer: broad blobs of a single scale.
 * `createFbm2D` stacks scales so large hills carry finer detail, which reads as natural terrain.
 * Output stays within [-1, 1]; one octave returns the base noise unchanged.
 */
export function createFbm2D(noise: Noise2D, octaves = 4, persistence = 0.5, lacunarity = 2): Noise2D {
  let maxAmplitude = 0;
  for (let o = 0, amp = 1; o < octaves; o++, amp *= persistence) maxAmplitude += amp;

  return (x, y) => {
    let sum = 0;
    let amplitude = 1;
    let frequency = 1;
    for (let o = 0; o < octaves; o++) {
      sum += noise(x * frequency, y * frequency) * amplitude;
      amplitude *= persistence;
      frequency *= lacunarity;
    }
    return sum / maxAmplitude;
  };
}
