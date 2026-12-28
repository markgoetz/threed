import type { TunedParams } from './TunedParams';

type Join<Prefix extends string, Tree> = {
  [Key in keyof Tree & string]: Tree[Key] extends object ? Join<`${Prefix}${Key}.`, Tree[Key]> : `${Prefix}${Key}`;
}[keyof Tree & string];

/** The path of one parameter, such as `generation.rivers.catchment`, derived from the parameters themselves. */
export type ParamPath = Join<'', TunedParams>;
