import type { Overrides } from './Overrides';

/** The changes as text to paste to an agent: one `path: old → new` line each. */
export function describeChanges(overrides: Overrides, original: Overrides, context: string): string {
  const lines = Object.entries(overrides).map(([path, value]) => `${path}: ${original[path]} → ${value}`);
  return [`Keep these tuned parameters (${context}):`, ...lines].join('\n');
}
