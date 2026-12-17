import { describe, expect, it } from 'vitest';
import { TERRAIN_TYPE } from '../core/terrain/TERRAIN_TYPE';
import { legendKeys } from './legendKeys';

describe('legendKeys', () => {
  it('lists what is drawn and every Terrain type, even a covered one', () => {
    const terrain = {
      size: 2,
      heights: new Float32Array(9),
      types: new Uint8Array([TERRAIN_TYPE.hill, TERRAIN_TYPE.water, 3, 3]),
    };
    expect(legendKeys(terrain, ['house', 'water', 'rail', 'plain'])).toEqual([
      'water',
      'plain',
      'hill',
      'rail',
      'house',
    ]);
  });
});
