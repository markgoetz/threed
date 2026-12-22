import { describe, expect, it } from 'vitest';
import { ERAS } from './ERAS';
import { eraAt } from './eraAt';
import { SNAPSHOT_COUNT } from './SNAPSHOT_COUNT';

describe('Eras', () => {
  it('start with Founding at step 0 and are in order', () => {
    expect(ERAS[0]).toMatchObject({ name: 'Founding', firstStep: 0 });
    ERAS.slice(1).forEach((era, i) => {
      expect(era.firstStep).toBeGreaterThan(ERAS[i]?.firstStep ?? Infinity);
    });
    expect(ERAS.at(-1)?.firstStep).toBeLessThan(SNAPSHOT_COUNT);
  });

  it('cover every step, changing only at a boundary', () => {
    const names = Array.from({ length: SNAPSHOT_COUNT }, (_, step) => eraAt(step).name);
    expect(names[0]).toBe('Founding');
    expect(names[29]).toBe('Founding');
    expect(names[30]).toBe('Commerce');
    expect(new Set(names).size).toBe(ERAS.length);
  });
});
