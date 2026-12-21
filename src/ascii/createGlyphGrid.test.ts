import { describe, expect, it } from 'vitest';
import type { Terrain } from '../core/terrain/Terrain';
import { TERRAIN_TYPE } from '../core/terrain/TERRAIN_TYPE';
import { LAND_COVER } from '../core/timeline/LAND_COVER';
import type { Snapshot } from '../core/timeline/Snapshot';
import { createStructureKinds } from '../core/timeline/createStructureKinds';
import { STRUCTURE_KIND } from '../core/timeline/STRUCTURE_KIND';
import { createGlyphGrid } from './createGlyphGrid';

const terrain: Terrain = {
  size: 3,
  heights: new Float32Array(16),
  types: new Uint8Array(9).fill(TERRAIN_TYPE.plain),
};
terrain.types[0] = TERRAIN_TYPE.water;

const snapshot: Snapshot = {
  year: 0,
  landCover: new Uint8Array(9),
  structure: createStructureKinds(9),
  material: new Uint8Array(9),
  road: new Uint8Array(9),
  rail: new Uint8Array(9),
  population: new Uint32Array(0),
  joinedTo: new Uint16Array(0),
};
snapshot.landCover.fill(LAND_COVER.forest, 1, 6);
snapshot.road.fill(1, 2, 5);
snapshot.rail.fill(1, 3, 5);
snapshot.structure[4] = STRUCTURE_KIND.house;
snapshot.structure[6] = STRUCTURE_KIND.tradingPost;

describe('createGlyphGrid', () => {
  it('shows the Structure, else rail, road, forest, then Terrain type', () => {
    expect(createGlyphGrid(terrain, snapshot)).toEqual([
      'water', 'forest', 'road',
      'rail', 'house', 'forest',
      'tradingPost', 'plain', 'plain',
    ]);
  });
});
