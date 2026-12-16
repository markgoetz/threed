export type ResolvedSeed = {
  /** The seed text to generate from. */
  seed: string;
  /** True when the URL query carried no seed and a new one was generated, so the query needs writing. */
  generated: boolean;
};
