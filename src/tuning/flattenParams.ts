import type { ParamPath } from './ParamPath';
import { toParamPath } from './toParamPath';
import type { TunedParams } from './TunedParams';

/** Every parameter by path, in source order. */
export function flattenParams(params: TunedParams): Record<ParamPath, number | string> {
  const flat: Partial<Record<ParamPath, number | string>> = {};
  for (const [part, groups] of Object.entries(params)) {
    for (const [group, values] of Object.entries<Record<string, number | string>>(groups)) {
      for (const [name, value] of Object.entries(values)) flat[toParamPath(part, group, name)] = value;
    }
  }
  return flat as Record<ParamPath, number | string>;
}
