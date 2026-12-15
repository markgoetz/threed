export type ResolvedSeed = {
  /** The seed text to generate from. */
  seed: string;
  /** True when the URL hash carried no seed and a new one was generated, so the hash needs writing. */
  generated: boolean;
};
