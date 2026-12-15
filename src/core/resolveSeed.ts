import type { ResolvedSeed } from './ResolvedSeed';

/**
 * Reads the seed from a URL hash such as `#seed=abc`. When absent or empty,
 * falls back to `generate()`. Pure: the caller supplies randomness and writes the hash.
 */
export function resolveSeed(hash: string, generate: () => string): ResolvedSeed {
  const value = new URLSearchParams(hash.replace(/^#/, '')).get('seed');
  if (value) return { seed: value, generated: false };
  return { seed: generate(), generated: true };
}
