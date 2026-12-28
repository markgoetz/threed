import { describe, expect, it } from 'vitest';
import { createRng } from '../random/createRng';
import type { Terrain } from '../terrain/Terrain';
import { TERRAIN_TYPE } from '../terrain/TERRAIN_TYPE';
import { landAround } from './landAround';
import { walkableFrom } from './walkableFrom';

const SIZE = 9;
const RIVER_X = 4;
/** Plain everywhere, with a river running down column 4. */
const terrain: Terrain = {
  size: SIZE,
  heights: new Float32Array((SIZE + 1) ** 2),
  types: Uint8Array.from({ length: SIZE * SIZE }, (_, cell) =>
    cell % SIZE === RIVER_X ? TERRAIN_TYPE.river : TERRAIN_TYPE.plain,
  ),
};
const site = 4 * SIZE + 3;

describe('landAround across a river', () => {
  const order = landAround(
    terrain,
    { x: 3, y: 4 },
    { from: 0, to: 20, allowed: [TERRAIN_TYPE.plain] },
    createRng(1),
    walkableFrom(terrain, site),
    { jitter: 4, crossingPenalty: 12 },
  );

  it('fills most of the near bank before the far bank', () => {
    const farBank = (cell: number): boolean => cell % SIZE > RIVER_X;
    expect(order.slice(0, 30).some(farBank)).toBe(false);
  });

  it('still reaches the far bank', () => {
    expect(order.some((cell) => cell % SIZE > RIVER_X)).toBe(true);
  });
});
