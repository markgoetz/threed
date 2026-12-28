import type { Overrides } from './Overrides';
import type { ParamPath } from './ParamPath';

/**
 * The entries of `saved` that name a parameter and still change it. Once a tuned value is kept in
 * the source its override is spent, and must not come back when the source changes again.
 */
export function pruneOverrides(
  original: Record<ParamPath, number | string>,
  saved: Record<string, number | string>,
): Overrides {
  const isParamPath = (path: string): path is ParamPath => Object.hasOwn(original, path);
  const overrides: Overrides = {};
  for (const [path, value] of Object.entries(saved)) {
    if (!isParamPath(path) || value === original[path] || typeof value !== typeof original[path]) continue;
    overrides[path] = value;
  }
  return overrides;
}
