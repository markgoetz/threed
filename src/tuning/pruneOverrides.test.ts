import { expect, it } from 'vitest';
import { GENERATION_PARAMS } from '../core/params/GENERATION_PARAMS';
import { APPEARANCE_PARAMS } from '../render/APPEARANCE_PARAMS';
import { flattenParams } from './flattenParams';
import { pruneOverrides } from './pruneOverrides';

it('drops overrides that match the source, have lost their parameter or changed type', () => {
  const original = flattenParams({ generation: GENERATION_PARAMS, appearance: APPEARANCE_PARAMS });
  const saved = {
    'generation.rivers.catchment': GENERATION_PARAMS.rivers.catchment,
    'generation.sites.count': GENERATION_PARAMS.sites.count + 1,
    'generation.gone.key': 7,
    'appearance.house.roof': 8,
  };
  expect(pruneOverrides(original, saved)).toEqual({ 'generation.sites.count': GENERATION_PARAMS.sites.count + 1 });
});
