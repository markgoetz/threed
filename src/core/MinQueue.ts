export type MinQueue = {
  push: (item: number, priority: number) => void;
  /** Removes the lowest-priority item, first in first out among equals. */
  pop: () => number | undefined;
};
