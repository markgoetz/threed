import { describe, expect, it } from 'vitest';
import { hashSeed } from './hashSeed';

describe('hashSeed', () => {
  it('is stable for the same text', () => {
    expect(hashSeed('river')).toBe(hashSeed('river'));
  });

  it('differs for different text', () => {
    expect(hashSeed('river')).not.toBe(hashSeed('rivet'));
  });

  it('returns an unsigned 32-bit integer', () => {
    const h = hashSeed('anything at all');
    expect(Number.isInteger(h)).toBe(true);
    expect(h).toBeGreaterThanOrEqual(0);
    expect(h).toBeLessThan(2 ** 32);
  });
});
