import type { TunedParams } from './TunedParams';

type Range = readonly [min: number, max: number, step: number];
type RangesOf<Group> = { [Key in keyof Group as Group[Key] extends number ? Key : never]: Range };

/** A slider range for every numeric parameter, so adding a parameter without one fails the typecheck. */
export type ParamRanges = {
  [Part in keyof TunedParams]: { [Group in keyof TunedParams[Part]]: RangesOf<TunedParams[Part][Group]> };
};
