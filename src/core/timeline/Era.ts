export type Era = {
  name: string;
  /** The first Snapshot step in the Era. Each Era runs until the next one starts. */
  startStep: number;
};
