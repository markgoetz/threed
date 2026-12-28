import { createFbm2D } from '../random/createFbm2D';
import { createNoise2D } from '../random/createNoise2D';
import { createRng } from '../random/createRng';
import { hashSeed } from '../random/hashSeed';
import type { GenerationParams } from '../params/GenerationParams';
import { quantile } from './quantile';

const smoothstep = (from: number, to: number, value: number): number => {
  const t = Math.max(0, Math.min(1, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/**
 * Corner heights for a `size`×`size` world, sea level at 0. The land rises from one edge, chosen
 * by the seed, so there is a coastline with mountains inland and rivers have somewhere to run.
 */
export function generateElevation(seed: string, size: number, relief: GenerationParams['relief']): Float32Array {
  const { hillWidth, rangeWidth, ridgeWidth } = relief;
  // Separate streams, so tuning one field does not reshape the others.
  const stream = (name: string) => createRng(hashSeed(`${seed}:${name}`));
  const field = (name: string) => createFbm2D(createNoise2D(stream(name)));
  const hills = field('hills');
  const ranges = field('ranges');
  const ridges = field('ridges');
  const coastEdge = Math.floor(stream('coast')() * 4);

  const side = size + 1;
  const heights = new Float32Array(side * side);
  for (let y = 0; y < side; y++) {
    for (let x = 0; x < side; x++) {
      const inland = [y, size - x, size - y, x][coastEdge] ?? 0;
      const u = inland / size;
      const range = Math.max(0, ranges(x / rangeWidth, y / rangeWidth) + 0.2) * smoothstep(0.4, 0.85, u);
      const ridge = (1 - Math.abs(ridges(x / ridgeWidth, y / ridgeWidth))) ** relief.ridgeSharpness;
      const hill = hills(x / hillWidth, y / hillWidth) * relief.hillHeight;
      heights[y * side + x] = u * relief.inlandRise + hill + range * ridge * relief.ridgeHeight;
    }
  }

  const seaLevel = quantile(heights, relief.seaShare);
  return heights.map((h) => (h - seaLevel) * relief.heightScale);
}
