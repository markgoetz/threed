import type { StructureKinds } from './StructureKinds';

/** Per-Cell arrays are row-major, size² long. Per-Settlement arrays follow `Timeline.settlements`. */
export type Snapshot = {
  year: number;
  /** A land cover code per Cell. */
  landCover: Uint8Array;
  /** A Structure kind code per Cell. */
  structure: StructureKinds;
  /** A material code per Cell, for its Structure. */
  material: Uint8Array;
  /** 1 where a Cell has a road. */
  road: Uint8Array;
  /** 1 where a Cell has rail. */
  rail: Uint8Array;
  /** Population per Settlement, 0 before it is founded. */
  population: Uint32Array;
  /**
   * Per Settlement, the index of the one it has combined with, or its own index while it stands
   * alone. Settlements sharing a value form one city.
   */
  joinedTo: Uint16Array;
};
