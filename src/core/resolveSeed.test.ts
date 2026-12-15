import { describe, expect, it } from 'vitest';
import { resolveSeed } from './resolveSeed';

describe('resolveSeed', () => {
  it('reads the seed from the hash without generating', () => {
    expect(resolveSeed('#seed=abc', () => 'nope')).toEqual({ seed: 'abc', generated: false });
  });

  it('reads the seed alongside other hash params', () => {
    expect(resolveSeed('#view=ascii&seed=abc', () => 'nope').seed).toBe('abc');
  });

  it.each(['', '#', '#seed=', '#other=1'])('generates a seed for hash %j', (hash) => {
    expect(resolveSeed(hash, () => 'fresh')).toEqual({ seed: 'fresh', generated: true });
  });
});
