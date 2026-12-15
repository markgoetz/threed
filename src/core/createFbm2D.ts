import type { Noise2D } from './Noise2D';

/** Layers octaves of noise for natural-looking terrain. Output stays within [-1, 1]. */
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
