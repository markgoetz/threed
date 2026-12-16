import { describe, expect, it } from 'vitest';
import { cellCorners } from './cellCorners';
import { generateTerrain } from './generateTerrain';
import { neighbours } from './neighbours';
import { TERRAIN_TYPE } from './TERRAIN_TYPE';

const SEEDS = ['alpha', 'bravo', 'charlie', 'delta', 'echo'];

describe.each(SEEDS)('generateTerrain(%s)', (seed) => {
  const { size, heights, types, forest } = generateTerrain(seed);
  const height = (cell: number): number =>
    cellCorners(cell, size).reduce((sum, c) => sum + (heights[c] ?? 0) / 4, 0);
  const cellsOf = (type: number): number[] =>
    Array.from(types.keys()).filter((cell) => types[cell] === type);
  const share = (type: number): number => cellsOf(type).length / types.length;

  it('has finite heights within range', () => {
    expect(heights.every((h) => Number.isFinite(h) && Math.abs(h) < 100)).toBe(true);
  });

  it('has a sea, mountains and rivers', () => {
    expect(share(TERRAIN_TYPE.water)).toBeGreaterThan(0.15);
    expect(share(TERRAIN_TYPE.water)).toBeLessThan(0.3);
    expect(share(TERRAIN_TYPE.mountain)).toBeGreaterThan(0.05);
    expect(share(TERRAIN_TYPE.mountain)).toBeLessThan(0.12);
    expect(cellsOf(TERRAIN_TYPE.river).length).toBeGreaterThan(0);
  });

  it('has water at or below sea level', () => {
    expect(cellsOf(TERRAIN_TYPE.water).every((cell) => height(cell) <= 0)).toBe(true);
  });

  it('lets every river Cell reach the sea without flowing uphill', () => {
    // Walk upstream from the sea, never stepping down.
    const reached = new Set(cellsOf(TERRAIN_TYPE.water));
    const frontier = [...reached];
    for (let i = 0; i < frontier.length; i++) {
      const cell = frontier[i] ?? 0;
      for (const next of neighbours(cell, size)) {
        if (types[next] !== TERRAIN_TYPE.river || reached.has(next)) continue;
        if (height(next) < height(cell) - 0.01) continue;
        reached.add(next);
        frontier.push(next);
      }
    }
    expect(cellsOf(TERRAIN_TYPE.river).filter((cell) => !reached.has(cell))).toEqual([]);
  });

  it('forests only plains and hills', () => {
    const wooded = Array.from(forest.keys()).filter((cell) => forest[cell]);
    expect(wooded.length).toBeGreaterThan(0);
    const allowed: number[] = [TERRAIN_TYPE.plain, TERRAIN_TYPE.hill];
    expect(wooded.every((cell) => allowed.includes(types[cell] ?? -1))).toBe(true);
  });
});

describe('generateTerrain', () => {
  it('is deterministic for a seed and differs between seeds', () => {
    expect(generateTerrain('alpha')).toEqual(generateTerrain('alpha'));
    expect(generateTerrain('alpha').heights).not.toEqual(generateTerrain('bravo').heights);
  });
});
