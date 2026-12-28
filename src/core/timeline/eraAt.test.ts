import { describe, expect, it } from 'vitest';
import { GENERATION_PARAMS } from '../params/GENERATION_PARAMS';
import { eraAt } from './eraAt';
import { erasOf } from './erasOf';
import { SNAPSHOT_COUNT } from './SNAPSHOT_COUNT';

const ERAS = erasOf(GENERATION_PARAMS);

describe('Eras', () => {
  it('start with Founding at step 0 and are in order', () => {
    expect(ERAS[0]).toMatchObject({ name: 'Founding', firstStep: 0 });
    ERAS.slice(1).forEach((era, i) => {
      expect(era.firstStep).toBeGreaterThan(ERAS[i]?.firstStep ?? Infinity);
    });
    expect(ERAS.at(-1)?.firstStep).toBeLessThan(SNAPSHOT_COUNT);
  });

  it('cover every step, changing only at a boundary', () => {
    const names = Array.from({ length: SNAPSHOT_COUNT }, (_, step) => eraAt(ERAS, step).name);
    expect(names[0]).toBe('Founding');
    expect(names[9]).toBe('Founding');
    expect(names[10]).toBe('Commerce');
    expect(new Set(names).size).toBe(ERAS.length);
  });

  it('move with the Parameters', () => {
    const commerce = { ...GENERATION_PARAMS.commerce, startYear: 102 };
    expect(erasOf({ ...GENERATION_PARAMS, commerce })[1]?.firstStep).toBe(21);
  });
});
