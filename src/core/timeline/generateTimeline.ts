import { generateTerrain } from '../terrain/generateTerrain';
import { growForest } from '../terrain/growForest';
import { copySnapshot } from './copySnapshot';
import { SNAPSHOT_COUNT } from './SNAPSHOT_COUNT';
import type { Snapshot } from './Snapshot';
import type { Timeline } from './Timeline';
import { YEARS_PER_SNAPSHOT } from './YEARS_PER_SNAPSHOT';

/** The whole history for a seed. Nothing is built yet, so only the year changes. */
export function generateTimeline(seed: string): Timeline {
  const terrain = generateTerrain(seed);
  const cells = terrain.size * terrain.size;
  const state: Snapshot = {
    year: 0,
    landCover: growForest(seed, terrain.types, terrain.size),
    structure: new Uint8Array(cells),
    material: new Uint8Array(cells),
    road: new Uint8Array(cells),
    rail: new Uint8Array(cells),
    population: new Uint32Array(0),
    joinedTo: new Uint16Array(0),
  };
  const snapshots = Array.from({ length: SNAPSHOT_COUNT }, (_, i) =>
    copySnapshot(state, i * YEARS_PER_SNAPSHOT),
  );
  return { terrain, settlements: [], snapshots };
}
