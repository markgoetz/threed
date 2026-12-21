import type { Settlement } from '../timeline/Settlement';
import type { Snapshot } from '../timeline/Snapshot';

export type Founding = {
  /** In founding order. */
  settlements: Settlement[];
  /** Moves `state` on by one Snapshot step; `step` is the index being arrived at, from 1. */
  advance: (state: Snapshot, step: number) => void;
};
