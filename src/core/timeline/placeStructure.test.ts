import { describe, expect, it } from 'vitest';
import { LAND_COVER } from './LAND_COVER';
import { MATERIAL } from './MATERIAL';
import { placeStructure } from './placeStructure';
import type { Snapshot } from './Snapshot';
import { createStructureKinds } from './createStructureKinds';
import { STRUCTURE_KIND } from './STRUCTURE_KIND';

const emptyState = (): Snapshot => ({
  year: 0,
  landCover: new Uint8Array(4).fill(LAND_COVER.forest),
  structure: createStructureKinds(4),
  material: new Uint8Array(4),
  road: new Uint8Array(4),
  rail: new Uint8Array(4),
  population: new Uint32Array(0),
  joinedTo: new Uint16Array(0),
});

describe('placeStructure', () => {
  it('builds on a free Cell and clears its land cover', () => {
    const state = emptyState();
    expect(placeStructure(state, 2, STRUCTURE_KIND.market, MATERIAL.wood)).toBe(true);
    expect(state.structure[2]).toBe(STRUCTURE_KIND.market);
    expect(state.material[2]).toBe(MATERIAL.wood);
    expect(state.landCover[2]).toBe(LAND_COVER.open);
  });

  it('leaves an occupied Cell alone', () => {
    const state = emptyState();
    placeStructure(state, 1, STRUCTURE_KIND.house, MATERIAL.wood);
    expect(placeStructure(state, 1, STRUCTURE_KIND.market, MATERIAL.none)).toBe(false);
    expect(state.structure[1]).toBe(STRUCTURE_KIND.house);
    expect(state.material[1]).toBe(MATERIAL.wood);
  });
});
