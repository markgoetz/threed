import { createFounding } from '../founding/createFounding';
import { generateTerrain } from '../terrain/generateTerrain';
import { growForest } from '../terrain/growForest';
import { copySnapshot } from './copySnapshot';
import { SNAPSHOT_COUNT } from './SNAPSHOT_COUNT';
import type { Snapshot } from './Snapshot';
import { createStructureKinds } from './createStructureKinds';
import { findEra } from './findEra';
import type { Stage } from './Stage';
import type { Timeline } from './Timeline';
import { YEARS_PER_SNAPSHOT } from './YEARS_PER_SNAPSHOT';

/** The whole history for a seed. Year 0 is wilderness. */
export function generateTimeline(seed: string): Timeline {
  const terrain = generateTerrain(seed);
  const cells = terrain.size * terrain.size;
  const founding = createFounding(seed, terrain);
  const { settlements } = founding;
  const state: Snapshot = {
    year: 0,
    landCover: growForest(seed, terrain.types, terrain.size),
    structure: createStructureKinds(cells),
    material: new Uint8Array(cells),
    road: new Uint8Array(cells),
    rail: new Uint8Array(cells),
    population: new Uint32Array(settlements.length),
    joinedTo: Uint16Array.from(settlements.keys()),
  };
  // Later Eras append their stages here, in Era order.
  const stages: Stage[] = [{ era: findEra('Founding'), advance: founding.advance }];
  const snapshots = Array.from({ length: SNAPSHOT_COUNT }, (_, step) => {
    for (const stage of stages) if (step >= stage.era.startStep) stage.advance(state, step);
    return copySnapshot(state, step * YEARS_PER_SNAPSHOT);
  });
  return { terrain, settlements, snapshots };
}
