import { createCommerce } from '../commerce/createCommerce';
import { createFounding } from '../founding/createFounding';
import { GENERATION_PARAMS } from '../params/GENERATION_PARAMS';
import type { GenerationParams } from '../params/GenerationParams';
import { generateTerrain } from '../terrain/generateTerrain';
import { growForest } from '../terrain/growForest';
import { copySnapshot } from './copySnapshot';
import { SNAPSHOT_COUNT } from './SNAPSHOT_COUNT';
import type { Snapshot } from './Snapshot';
import { createStructureKinds } from './createStructureKinds';
import type { Timeline } from './Timeline';
import { YEARS_PER_SNAPSHOT } from './YEARS_PER_SNAPSHOT';

/** The whole history for a seed. Year 0 is wilderness. */
export function generateTimeline(seed: string, params: GenerationParams = GENERATION_PARAMS): Timeline {
  const terrain = generateTerrain(seed, params);
  const cells = terrain.size * terrain.size;
  const founding = createFounding(seed, terrain, params);
  const { settlements } = founding;
  const commerce = createCommerce(terrain, settlements, params);
  const state: Snapshot = {
    year: 0,
    landCover: growForest(seed, terrain.types, terrain.size, params.forest),
    structure: createStructureKinds(cells),
    material: new Uint8Array(cells),
    road: new Uint8Array(cells),
    rail: new Uint8Array(cells),
    population: new Uint32Array(settlements.length),
    joinedTo: Uint16Array.from(settlements.keys()),
  };
  const snapshots = Array.from({ length: SNAPSHOT_COUNT }, (_, step) => {
    if (step > 0) {
      founding.advance(state, step);
      commerce.advance(state, step);
    }
    return copySnapshot(state, step * YEARS_PER_SNAPSHOT);
  });
  return { terrain, settlements, snapshots };
}
