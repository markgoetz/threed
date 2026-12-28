import { describe, expect, it } from 'vitest';
import { cellToX } from '../../lib/cellToX';
import { cellToY } from '../../lib/cellToY';
import type { Terrain } from '../terrain/Terrain';
import { findRoadRoute } from './findRoadRoute';

const SIZE = 9;
const at = (x: number, y: number): number => y * SIZE + x;

/** Flat ground, but for a peak at the corner point (x, y) when given. */
const land = (peak?: [number, number]): Terrain => {
  const heights = new Float32Array((SIZE + 1) ** 2);
  if (peak) heights[peak[1] * (SIZE + 1) + peak[0]] = 3;
  return { size: SIZE, heights, types: new Uint8Array(SIZE * SIZE) };
};
const turns = (start: number, route: number[]): number => {
  const moves = route.map((cell, i) => cell - (route[i - 1] ?? start));
  return moves.filter((move, i) => i > 0 && move !== moves[i - 1]).length;
};
const route = (terrain: Terrain, from: number, to: number, terrainFollowing: number): number[] =>
  findRoadRoute(terrain, from, (cell) => cell === to, () => true, terrainFollowing) ?? [];

describe('findRoadRoute', () => {
  it('turns once between diagonal Cells when roads run straight', () => {
    const path = route(land(), at(1, 1), at(7, 6), 0);
    expect(path).toHaveLength(11);
    expect(turns(at(1, 1), path)).toBe(1);
  });

  it('runs straight over a hill when terrain is ignored', () => {
    const path = route(land([4, 4]), at(0, 4), at(8, 4), 0);
    expect(path.every((cell) => cellToY(cell, SIZE) === 4)).toBe(true);
  });

  it('goes round a hill when following the terrain', () => {
    const path = route(land([4, 4]), at(0, 4), at(8, 4), 1);
    const onHill = path.filter((cell) => [3, 4].includes(cellToX(cell, SIZE)) && [3, 4].includes(cellToY(cell, SIZE)));
    expect(path.at(-1)).toBe(at(8, 4));
    expect(onHill).toEqual([]);
  });

  it('is undefined when the goal cannot be reached', () => {
    expect(findRoadRoute(land(), 0, (cell) => cell === 80, (cell) => cell < 9, 0.5)).toBeUndefined();
  });
});
