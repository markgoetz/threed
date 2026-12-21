import { describe, expect, it } from 'vitest';
import { ERAS } from './ERAS';
import { SNAPSHOT_COUNT } from './SNAPSHOT_COUNT';

describe('ERAS', () => {
  it('starts after the wilderness of step 0', () => {
    expect(ERAS[0]?.startStep).toBe(1);
  });

  it('is in order, each Era starting after the one before', () => {
    ERAS.forEach((era, i) => {
      const before = ERAS[i - 1];
      if (before) expect(era.startStep).toBeGreaterThan(before.startStep);
    });
  });

  it('starts every Era within the Timeline', () => {
    for (const era of ERAS) expect(era.startStep).toBeLessThan(SNAPSHOT_COUNT);
  });

  it('gives every Era a distinct name', () => {
    expect(new Set(ERAS.map((era) => era.name)).size).toBe(ERAS.length);
  });
});
