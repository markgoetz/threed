import type { ResolvedSeed } from './ResolvedSeed';

/**
 * Reads the seed from a URL query string such as `?seed=abc`. When absent or empty,
 * falls back to `generate()`. Pure: the caller supplies randomness and writes the URL.
 */
export function resolveSeed(search: string, generate: () => string): ResolvedSeed {
  const value = new URLSearchParams(search).get('seed');
  if (value) return { seed: value, generated: false };
  return { seed: generate(), generated: true };
}
