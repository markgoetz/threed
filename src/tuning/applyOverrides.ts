import type { Overrides } from './Overrides';
import { toParamPath } from './toParamPath';
import type { TunedParams } from './TunedParams';

const applyTo = <Part extends object>(part: Part, prefix: string, overrides: Overrides): Part => {
  let changed = false;
  const groups = Object.entries(part).map(([group, values]: [string, Record<string, unknown>]) => {
    const next = Object.entries(values).map(([key, value]) => {
      const tuned = overrides[toParamPath(prefix, group, key)];
      if (tuned === undefined || tuned === value || typeof tuned !== typeof value) return [key, value];
      changed = true;
      return [key, tuned];
    });
    return [group, Object.fromEntries(next)];
  });
  return changed ? Object.fromEntries(groups) : part;
};

/**
 * `params` with the overrides in place. A part nothing changed is returned as the same object, so
 * callers can skip regenerating by identity.
 */
export function applyOverrides(params: TunedParams, overrides: Overrides): TunedParams {
  return {
    generation: applyTo(params.generation, 'generation', overrides),
    appearance: applyTo(params.appearance, 'appearance', overrides),
  };
}
