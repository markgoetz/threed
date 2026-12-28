import type { ParamPath } from './ParamPath';

/**
 * The path of a parameter found by iterating a `TunedParams`. `Object.entries` widens its keys to
 * `string`, so this is the one place that asserts they still name a parameter.
 */
export function toParamPath(part: string, group: string, name: string): ParamPath {
  return `${part}.${group}.${name}` as ParamPath;
}
