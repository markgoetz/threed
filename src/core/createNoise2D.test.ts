import { describe, expect, it } from 'vitest';
import { createNoise2D } from './createNoise2D';
import { createRng } from './createRng';

const sample = (seed: number): number[] => {
  const noise = createNoise2D(createRng(seed));
  return Array.from({ length: 50 }, (_, i) => noise(i * 0.37, i * 0.91));
};

describe('createNoise2D', () => {
  it('is deterministic for a seed', () => {
    expect(sample(5)).toEqual(sample(5));
  });

  it('differs between seeds', () => {
    expect(sample(5)).not.toEqual(sample(6));
  });

  it('stays within [-1, 1] and actually varies', () => {
    const noise = createNoise2D(createRng(3));
    const values: number[] = [];
    for (let x = 0; x < 64; x += 0.5) for (let y = 0; y < 64; y += 0.5) values.push(noise(x, y));
    expect(Math.min(...values)).toBeGreaterThanOrEqual(-1);
    expect(Math.max(...values)).toBeLessThanOrEqual(1);
    expect(Math.max(...values) - Math.min(...values)).toBeGreaterThan(0.5);
  });

  it('is continuous: nearby points have nearby values', () => {
    const noise = createNoise2D(createRng(9));
    for (let i = 0; i < 200; i++) {
      const x = i * 0.173;
      const y = i * 0.311;
      expect(Math.abs(noise(x, y) - noise(x + 0.001, y))).toBeLessThan(0.05);
    }
  });
});
