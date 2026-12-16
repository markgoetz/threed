export type Hydrology = {
  /** Corner heights with river channels levelled. */
  heights: Float32Array;
  /** 1 where a Cell is sea. */
  sea: Uint8Array;
  /** 1 where a Cell is river. */
  river: Uint8Array;
};
