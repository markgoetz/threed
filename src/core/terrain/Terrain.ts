export type Terrain = {
  /** Cells along each side. */
  size: number;
  /** Heights at Cell corners, row-major, (size + 1)² long. Sea level is 0. */
  heights: Float32Array;
  /** A Terrain type code per Cell, row-major, size² long. */
  types: Uint8Array;
  /** 1 where a Cell starts out forested, row-major, size² long. */
  forest: Uint8Array;
};
