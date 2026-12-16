import { describe, expect, it } from 'vitest';
import { createFbm2D } from './createFbm2D';
import { createNoise2D } from './createNoise2D';
import { createRng } from './createRng';

describe('createFbm2D', () => {
  it('is deterministic and stays within [-1, 1]', () => {
    const make = () => createFbm2D(createNoise2D(createRng(11)), 5);
    const a = make();
    const b = make();
    for (let i = 0; i < 500; i++) {
      const x = i * 0.29;
      const y = i * 0.53;
      expect(a(x, y)).toBe(b(x, y));
      expect(Math.abs(a(x, y))).toBeLessThanOrEqual(1);
    }
  });

  it('with one octave equals the base noise', () => {
    const noise = createNoise2D(createRng(2));
    expect(createFbm2D(noise, 1)(1.3, 2.7)).toBe(noise(1.3, 2.7));
  });
});
