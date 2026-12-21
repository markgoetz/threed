import type { Era } from './Era';
import type { Snapshot } from './Snapshot';

/** One pipeline stage: the part of Generation that belongs to an Era. */
export type Stage = {
  era: Era;
  /**
   * Moves `state` on by one Snapshot step; `step` is the index being arrived at. Called for every
   * step from the start of its Era to the end of the Timeline, so a stage keeps its Structures
   * growing after later Eras begin.
   */
  advance: (state: Snapshot, step: number) => void;
};
