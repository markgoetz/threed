import { expect, it } from 'vitest';
import { pruneOverrides } from './pruneOverrides';

it('drops overrides that match the source, have lost their parameter or changed type', () => {
  const original = { kept: 5, tuned: 5, colour: '#000000' };
  expect(pruneOverrides(original, { kept: 5, tuned: 6, gone: 7, colour: 8 })).toEqual({ tuned: 6 });
});
