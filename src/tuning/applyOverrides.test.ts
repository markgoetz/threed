import { describe, expect, it } from 'vitest';
import { GENERATION_PARAMS } from '../core/params/GENERATION_PARAMS';
import { APPEARANCE_PARAMS } from '../render/APPEARANCE_PARAMS';
import { applyOverrides } from './applyOverrides';

const params = { generation: GENERATION_PARAMS, appearance: APPEARANCE_PARAMS };

describe('applyOverrides', () => {
  it('changes only the named value and leaves the defaults alone', () => {
    const tuned = applyOverrides(params, { 'generation.rivers.catchment': 123 });
    expect(tuned.generation).toEqual({ ...GENERATION_PARAMS, rivers: { catchment: 123 } });
    expect(GENERATION_PARAMS.rivers.catchment).not.toBe(123);
  });

  it('keeps the identity of a part that did not change', () => {
    const tuned = applyOverrides(params, { 'appearance.house.roof': '#123456' });
    expect(tuned.generation).toBe(params.generation);
    expect(tuned.appearance.house.roof).toBe('#123456');
  });

  it('ignores unknown paths and values of the wrong type', () => {
    const tuned = applyOverrides(params, { 'generation.gone.key': 1, 'appearance.house.width': 'wide' });
    expect(tuned).toEqual(params);
  });
});
