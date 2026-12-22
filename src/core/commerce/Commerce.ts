import type { Snapshot } from '../timeline/Snapshot';

export type Commerce = {
  /** Moves `state` on by one Snapshot step; markets and roads only appear once the Era begins. */
  advance: (state: Snapshot, step: number) => void;
};
