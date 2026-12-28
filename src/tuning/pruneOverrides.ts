import type { Overrides } from './Overrides';

/**
 * Only the overrides that still change something. Once a tuned value is kept in the source its
 * override is spent, and must not come back when the source changes again.
 */
export function pruneOverrides(original: Overrides, overrides: Overrides): Overrides {
  return Object.fromEntries(
    Object.entries(overrides).filter(
      ([path, value]) => typeof value === typeof original[path] && value !== original[path],
    ),
  );
}
