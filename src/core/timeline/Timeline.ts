import type { Terrain } from '../terrain/Terrain';
import type { Settlement } from './Settlement';
import type { Snapshot } from './Snapshot';

export type Timeline = {
  /** Fixed for every Snapshot, so held once. */
  terrain: Terrain;
  settlements: Settlement[];
  /** In year order. */
  snapshots: Snapshot[];
};
