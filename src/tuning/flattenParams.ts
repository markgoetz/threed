import type { Overrides } from './Overrides';
import type { TunedParams } from './TunedParams';

/** Every parameter by path, in source order. */
export function flattenParams(params: TunedParams): Overrides {
  const flat: Overrides = {};
  for (const [part, groups] of Object.entries(params)) {
    for (const [group, values] of Object.entries<Record<string, number | string>>(groups)) {
      for (const [name, value] of Object.entries(values)) flat[`${part}.${group}.${name}`] = value;
    }
  }
  return flat;
}
