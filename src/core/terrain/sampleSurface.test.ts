import { describe, expect, it } from 'vitest';
import { generateTerrain } from './generateTerrain';
import { sampleSurface } from './sampleSurface';
import { TERRAIN_TYPE } from './TERRAIN_TYPE';

const SEEDS = ['alpha', 'bravo', 'charlie'];

describe.each(SEEDS)('sampleSurface(%s)', (seed) => {
  const terrain = generateTerrain(seed);
  const { size, heights, types } = terrain;
  const points = Array.from({ length: 400 }, (_, n) => [(n * 37.31) % size, (n * 91.17) % size] as const);

  it('is finite and within the range of the heights', () => {
    const max = heights.reduce((m, h) => Math.max(m, h), 0);
    const min = heights.reduce((m, h) => Math.min(m, h), 0);
    for (const [x, y] of points) {
      const h = sampleSurface(terrain, x, y);
      expect(h).toBeGreaterThanOrEqual(min - 1e-4);
      expect(h).toBeLessThanOrEqual(max + 1e-4);
    }
  });

  it('is flat at sea level over the sea', () => {
    for (const [x, y] of points) {
      const cell = Math.floor(y) * size + Math.floor(x);
      if (types[cell] === TERRAIN_TYPE.water) expect(sampleSurface(terrain, x, y)).toBe(0);
    }
  });

  it('equals the corner height at a corner inland', () => {
    const inland = (i: number, j: number): boolean =>
      [j - 1, j].every((r) => [i - 1, i].every((c) => types[r * size + c] !== TERRAIN_TYPE.water));
    let checked = 0;
    for (let j = 1; j < size; j += 7) {
      for (let i = 1; i < size; i += 7) {
        if (!inland(i, j)) continue;
        expect(sampleSurface(terrain, i, j)).toBeCloseTo(heights[j * (size + 1) + i] ?? NaN, 4);
        checked++;
      }
    }
    expect(checked).toBeGreaterThan(0);
  });

  it('is continuous across Cell borders and clamps outside the world', () => {
    for (const [x, y] of points) {
      const edge = Math.round(x);
      const gap = Math.abs(sampleSurface(terrain, edge - 1e-6, y) - sampleSurface(terrain, edge + 1e-6, y));
      expect(gap).toBeLessThan(1e-3);
    }
    expect(sampleSurface(terrain, -50, -50)).toBe(sampleSurface(terrain, 0, 0));
    expect(sampleSurface(terrain, size + 50, size + 50)).toBe(sampleSurface(terrain, size, size));
  });
});
