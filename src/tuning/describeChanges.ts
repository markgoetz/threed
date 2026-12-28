import type { Overrides } from './Overrides';
import type { ParamPath } from './ParamPath';

/** The changes as text to paste to an agent: one `path: old → new` line each. */
export function describeChanges(
  overrides: Overrides,
  original: Record<ParamPath, number | string>,
  context: string,
): string {
  const before: Record<string, number | string> = original;
  const lines = Object.entries(overrides).map(([path, value]) => `${path}: ${before[path]} → ${value}`);
  return [`Keep these tuned parameters (${context}):`, ...lines].join('\n');
}
